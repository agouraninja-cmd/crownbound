// CYB 301 — Ethical Hacking & Penetration Testing. Professor Ilse Brandvold,
// the Watch Room (the Slate Vault, Coppercrown). Permission, scope and the law;
// reconnaissance and scanning; the two web flaws every tester meets (injection
// and broken access control); and passwords, privilege and the written report.
// Everything is taught at an introductory level against the class's own
// practice systems, under signed permission: the point of the class is that
// the same acts are a career with permission and a crime without it. Its
// stations: 0 the demonstration table (the engagement letter, the practice
// shop), 1 the network bench (Anneke: the practice network), 2 the watch wall
// (Zeke: the findings board). The shape of a lesson is in ./index.js.
//
// Addresses are fictional or reserved: 203.0.113.0/24 (documentation) for the
// "client" and 10.10.10.0/24 for the practice network, example.com for names.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cyb301-1',
    title: 'Permission First: Scope, Law and Rules of Engagement',
    minutes: 13,
    goals: [
      'Say why a test needs written permission, and what the law says in the U.S.',
      'Read a scope and rules of engagement and tell what you may and may not touch',
      'Name the phases of a penetration test',
    ],
    steps: [
      {
        say: 'Welcome to Ethical Hacking. I’m Professor Brandvold. The first lesson has no hacking in it. It is about the paper that makes the rest legal.',
        board: {
          title: 'CYB 301 · Lesson 1: Permission first',
          lines: [
            'The same act: a job with permission, a crime without',
            'What the law says',
            'The papers: scope and rules of engagement',
            'The phases of a penetration test',
          ],
        },
      },
      { say: 'Here is the most important sentence of the class. Breaking into a system is a career if the owner agreed in writing, and a crime if they did not.' },
      {
        say: 'People use four terms loosely. They are different jobs, and a client should know which one they are buying.',
        board: {
          title: 'Four ways to test security',
          lines: [
            'Vulnerability scan: automatic list of possible weaknesses',
            'Penetration test: a person tries to prove they can get in',
            'Red team: a longer, quieter test that includes the defenders',
            'Bug bounty: a company invites the public, under posted rules',
          ],
        },
      },
      { say: 'In the U.S., the Computer Fraud and Abuse Act makes it a federal crime to access a computer without authorization or beyond the access given.' },
      { say: 'Remember the first worm on the shelf? Its author was the first person convicted under that law. States have laws too, and so do other countries.' },
      { say: 'Good intentions are not a defense. “I was only trying to help” does not make a test legal if the owner never agreed to it.' },
      {
        check: {
          ask: 'A friend runs a small shop’s website, hosted by a big company. She says, “Sure, test it!” by text. Is that enough to start?',
          replies: ['Yes: the owner agreed', 'No: you need written, scoped permission, and the host’s rules may apply too', 'Yes, if you are gentle', 'Yes, if you tell no one'],
          right: 1,
          why: 'A text is thin. You want written, signed authorization that lists what you may test. The host also owns its servers and may have its own testing rules.',
        },
      },
      {
        say: 'A real engagement comes with a few documents. Some testers jokingly call the signed letter their get-out-of-jail card. Keep a copy on you.',
        board: {
          title: 'The papers',
          lines: [
            'Contract and statement of work: what is bought, how long',
            'Scope: exactly which systems may be tested, and which not',
            'Rules of engagement: when, how hard, who to call',
            'Authorization letter: signed by someone with the authority',
            'Confidentiality: what you find stays with the client',
          ],
        },
      },
      { say: 'Scope is a list of addresses and names. Anything not on it is out. A server next door that “looks weak” is still out. Scope creep gets testers sued.' },
      { say: 'Be careful with third parties. A card processor, an email host or a cloud provider may be part of the client’s setup but belong to someone else.' },
      { say: 'The rules of engagement say when you may test, what you may not do, such as knocking a server over, and who you call at 3 a.m. if something breaks.' },
      {
        say: 'They also say when to stop. Some things you do not carry on with, however far in you are.',
        board: {
          title: 'Stop and call the contact if you find...',
          lines: [
            'Signs that a real attacker is already inside',
            'Real customer or patient data you did not expect',
            'Anything illegal, such as stolen data or abuse material',
            'A system that is slowing down or failing because of you',
          ],
        },
      },
      {
        solve: {
          title: 'How many machines may you test?',
          prompt: 'The scope is 203.0.113.0/28, but one address, 203.0.113.5, belongs to a third party and is excluded. Counting only usable host addresses (not the network or broadcast address), how many hosts may you test?',
          answer: 13,
          unit: 'hosts',
          hints: [
            'A /28 leaves 4 host bits: 2⁴ = 16 addresses in all.',
            'Subtract the network and broadcast addresses (14 usable), then the excluded one.',
          ],
          solution: '2⁴ = 16 addresses. Minus the network address and the broadcast address leaves 14 usable hosts. Minus the excluded 203.0.113.5 leaves 13.',
          after: 'Count it before you start. “I thought it was in range” is not a defense.',
        },
      },
      {
        lab: {
          title: 'Reading an engagement letter',
          at: 0,
          intro: 'Come to the demonstration table. A client’s engagement letter is under the lamp. Read it the way a tester must, before one packet is sent.',
          steps: [
            {
              do: 'Read the scope section',
              see: 'In scope: web servers at 203.0.113.0/28 and the site shop.example.com. Out of scope: the card processor at 203.0.113.40, run by another company. No denial-of-service tests.',
            },
            {
              do: 'Check an address',
              ask: 'You find a server at 203.0.113.40 that looks weak. May you test it?',
              replies: ['Yes: it is near the in-scope range', 'No: it is out of scope and another company owns it', 'Yes, but only gently'],
              right: 1,
              why: 'It is not on the list, and it belongs to someone who never agreed. Report that it looked weak, but do not touch it.',
            },
            {
              do: 'Read the testing window',
              see: 'Testing is allowed Saturday night, 10 p.m. to 5 a.m. The emergency contact is the client’s IT manager, whose phone is answered all night.',
            },
            {
              do: 'Check the clock',
              ask: 'It is 5:20 a.m. and a scan of an in-scope server is still running. What do you do?',
              replies: ['Stop it now and note the time in your log', 'Let it finish: it is almost done', 'Have a coworker finish it from home'],
              right: 0,
              why: 'The window is part of the permission. After 5 a.m. you have none, even for a scan that is nearly done. Stop, and log it honestly.',
            },
            {
              do: 'Meet a surprise',
              ask: 'In an in-scope server’s files you find a spreadsheet of real customers’ card numbers. The rules say stop on sensitive data. What next?',
              replies: ['Copy it to your laptop as proof', 'Email a sample to your team', 'Stop, note where it is without copying it, and call the contact'],
              right: 2,
              why: 'Copying real card numbers makes you a holder of data you should not have. Note the path, stop, and call the client. They decide what happens next.',
            },
          ],
          record: 'In your own words: write the three things you need in writing before you test any system.',
          after: 'Scope, window and contact. If any are missing, you do not have permission yet.',
        },
      },
      {
        say: 'Once the papers are signed, the work follows a path. Standards like PTES and NIST SP 800-115 describe it in more detail. In short, five phases.',
        board: {
          title: 'The five phases',
          lines: [
            '1  Plan: scope, rules, dates, contacts',
            '2  Recon: learn the target from public sources',
            '3  Scan and analyze: find open doors and weak spots',
            '4  Exploit: prove a flaw is real, with the least harm',
            '5  Report and retest: tell them, then check the fix',
          ],
        },
      },
      { say: 'Tests are also named by what you are told first. Black box: nothing. Grey box: some, like a normal user login. White box: everything, even the code.' },
      {
        check: {
          ask: 'A client gives you only a company name and a signed scope and says, “Find a way in.” What kind of test is this?',
          replies: ['White box', 'Black box', 'A bug bounty', 'A vulnerability scan'],
          right: 1,
          why: 'You know nothing about the inside, like an outsider. Grey box gives you some access, and white box gives you full documents or code.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is “scope” as important to a tester as skill? Give an example of going out of scope by accident.',
          example: 'I scanned a server by typing one digit wrong, and it belonged to someone else.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we finally start work: recon, the quiet part, and scanning, the loud part. Both stay inside the lines you just drew.' },
    ],
    recap: [
      'The same act is a profession with written permission and a crime without it. In the U.S., the Computer Fraud and Abuse Act covers it.',
      'A scan lists possible weaknesses, a penetration test proves them, a red team also tests defenders, and a bounty runs by posted rules.',
      'Scope says which systems, the rules of engagement say when and how and who to call. Third-party systems need their own permission.',
      'The phases: plan, recon, scan and analyze, exploit with least harm, report and retest. Stop and call if you find a real intruder or sensitive data.',
    ],
    words: [
      { term: 'penetration test', means: 'an authorized attempt to break into a system to show its weaknesses' },
      { term: 'scope', means: 'the list of systems a tester may and may not touch' },
      { term: 'rules of engagement', means: 'the agreed rules: when, how, what is banned, who to call' },
      { term: 'authorization', means: 'written permission, signed by someone with the power to give it' },
      { term: 'black box', means: 'a test where the tester is told nothing about the target' },
      { term: 'white box', means: 'a test where the tester is given full documentation or source code' },
    ],
    homework: {
      deed: 'Write a one-page rules-of-engagement draft for a pretend test',
      how: 'Pretend a small business asks you to test its website. On one page, write: which names and addresses are in scope, which are out (a payment provider, a cloud host), the testing hours, three banned actions, an emergency phone contact, and the signature line. Keep it. You will use it in the next lessons.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cyb301-2',
    title: 'Reconnaissance and Scanning: Finding the Open Doors',
    minutes: 14,
    goals: [
      'Tell passive from active reconnaissance and name what each can reveal',
      'Read an nmap scan and say what open, closed and filtered mean',
      'Turn a service and a version into a lead, and rank leads by CVSS',
    ],
    steps: [
      {
        say: 'Welcome back. A tester spends far more time learning than attacking. Same as a burglar casing a street before trying a single door.',
        board: {
          title: 'CYB 301 · Lesson 2: Recon and scanning',
          lines: [
            'Passive recon: public facts, no contact',
            'Active scanning: sending packets to the target',
            'Reading nmap: open, closed, filtered',
            'From a version number to a known flaw',
          ],
        },
      },
      {
        say: 'Recon comes in two kinds, and the dividing line is simple: did you send anything to the target?',
        board: {
          title: 'Passive and active',
          lines: [
            'Passive: you never touch the target',
            '  WHOIS, DNS records, search engines, job ads, public code',
            'Active: you send packets and they can see you',
            '  ping sweeps, port scans, version probes',
            'Active work must be inside the signed scope and window',
          ],
        },
      },
      { say: 'Passive is richer than you expect. A job ad saying “must know Apache 2.4” tells you what their servers run. Public code sites may hold leaked keys.' },
      { say: 'Certificate logs list the names a company has certificates for. DNS records show mail and name servers. This is open-source intelligence, OSINT.' },
      {
        check: {
          ask: 'Which of these is passive reconnaissance?',
          replies: ['Running a ping sweep of the client’s range', 'Reading the client’s job postings and DNS records', 'Scanning the client’s web server’s ports', 'Trying common passwords on the login'],
          right: 1,
          why: 'Job ads and public DNS records are public facts and the client never sees you looking. A ping sweep, port scan or login attempt sends traffic to them.',
        },
      },
      { say: 'Now active. A machine offers services through numbered ports. A port scan knocks on them to see which are listening. The standard free tool is nmap.' },
      {
        say: 'Here are the four commands you will use most. Run them only on systems in your signed scope.',
        board: {
          title: 'nmap, the basics',
          lines: [
            'nmap -sn 10.10.10.0/24     who is up (no port scan)',
            'nmap 10.10.10.5            the 1,000 most common ports',
            'nmap -p- 10.10.10.5        all 65,535 TCP ports',
            'nmap -sV 10.10.10.5        ask each open port its software',
          ],
        },
      },
      { say: 'Remember the handshake from Network Security. nmap sends a SYN. If a service answers SYN/ACK the port is open. If it answers RST, it is closed.' },
      { say: 'If no answer comes back at all, a firewall is probably dropping the packet. nmap calls that filtered: you cannot tell what, if anything, is behind it.' },
      {
        say: 'Here is what a scan of one practice server looks like. Read it one row at a time.',
        board: {
          title: 'A scan result',
          lines: [
            'PORT      STATE     SERVICE       VERSION',
            '22/tcp    open      ssh           OpenSSH 6.6.1p1',
            '23/tcp    open      telnet',
            '80/tcp    open      http          Apache httpd 2.4.7',
            '3389/tcp  filtered  ms-wbt-server',
          ],
        },
      },
      {
        check: {
          ask: 'nmap reports port 3389 as “filtered.” What does that tell you?',
          replies: ['A service is open and answering slowly', 'Nothing is listening there', 'Something, probably a firewall, is dropping the probes, so you cannot tell', 'The port is closed with a reset'],
          right: 2,
          why: 'Open means a service answered, closed means a reset came back, filtered means silence. Silence usually means a firewall, and it hides what is behind it.',
        },
      },
      {
        say: 'A version number is a lead. Known flaws get CVE numbers in public databases such as the NVD. Look the software up and see what it has.',
        board: {
          title: 'How bad? CVSS scores',
          lines: [
            'CVSS rates a flaw from 0 to 10',
            '0.1 – 3.9   low',
            '4.0 – 6.9   medium',
            '7.0 – 8.9   high',
            '9.0 – 10.0  critical',
          ],
        },
      },
      { say: 'Scanners such as Nessus and OpenVAS do that matching across a whole network. They also make mistakes. Verify a finding before you report it.' },
      { say: 'And scanning is noisy. A detector like the ones in Network Security sees a flood of SYNs at once. Rules of engagement may ask you to scan slowly.' },
      {
        solve: {
          title: 'How long will the scan take?',
          prompt: 'Your scope has 14 usable hosts. You scan all 65,535 TCP ports on each, at 1,000 probes per second. About how many minutes does the full scan take?',
          answer: 15.3,
          tolerance: 0.2,
          unit: 'minutes',
          hints: [
            'Total probes: 14 hosts × 65,535 ports.',
            '917,490 probes ÷ 1,000 per second is the seconds. Then divide by 60.',
          ],
          solution: '14 × 65,535 = 917,490 probes. ÷ 1,000 per second = 917.5 seconds. ÷ 60 = about 15.3 minutes.',
          after: 'Plan around it. A quieter scan at a tenth of the speed would take about two and a half hours.',
        },
      },
      {
        lab: {
          title: 'Mapping the practice network',
          at: 1,
          intro: 'Come to the network bench. Anneke’s practice network is in scope, signed and filed. We map it the way a tester does.',
          steps: [
            {
              do: 'Find who is up: nmap -sn 10.10.10.0/24',
              see: 'Four hosts answer: 10.10.10.1 (the router), .5 (a web server), .8 (a file server) and .20 (a printer). The rest of the range is empty.',
            },
            {
              do: 'Scan the web server’s common ports',
              see: 'Port 22 is open (ssh), 23 open (telnet), 80 open (http), 3389 filtered. The hundreds of closed ports, 8080 among them, are only summarized.',
            },
            {
              do: 'Read port 3389',
              ask: 'What does “filtered” tell you about port 3389?',
              replies: ['A firewall is probably dropping the probes, so you cannot see behind it', 'The service is open but slow', 'Nothing is listening there'],
              right: 0,
              why: 'Filtered means no answer at all, which is what a dropping firewall does. A closed port would have answered with a reset.',
            },
            {
              do: 'Add -sV to ask for versions',
              see: 'Port 22 answers “OpenSSH 6.6.1p1” and port 80 answers “Apache httpd 2.4.7”. Both are many years old. The banners name the software and its version.',
            },
            {
              do: 'Choose the first thing to look into',
              ask: 'Which finding deserves the closest look first?',
              replies: ['Port 8080, because it is closed', 'Port 23: Telnet is open and sends passwords in plain text', 'Port 3389, because it is filtered'],
              right: 1,
              why: 'Telnet is an open, unencrypted way to log in, and anyone on the path can read what is typed. A closed or filtered port gives you less to go on.',
            },
            {
              do: 'Write it down',
              see: 'Anneke: “Time, command, result. If I cannot show what I ran and when, I cannot defend the finding. And I never scan outside my window.”',
            },
          ],
          record: 'In your own words: what are the differences between open, closed and filtered?',
          after: 'Map first, and take notes as you go. The map decides what you test next.',
        },
      },
      { say: 'On a real network a scan prints hundreds of rows. Testers do not read them all by eye. They write a few lines to pull out what matters.' },
      {
        code: {
          title: 'Pick the open ports out of a scan',
          kind: 'js',
          prompt: 'Testers often do this with grep or a few lines of Python; the slate runs JavaScript, and the idea is the same. The scan from the board is below, one string a row. Write `openPorts(lines)`: it returns an array of the port NUMBERS (numbers, not text) whose state is exactly `open`, in the order they appear.\n\nSkip the header row. Skip `closed` and `filtered` ports, and also `open|filtered`, which nmap prints when it could not tell. For the board\'s scan the answer is `[22, 23, 80]`.\n\nTwo tools: the columns are padded with runs of spaces, so a plain `split(\' \')` leaves empty strings, but `row.split(/\\s+/)` splits on any run of spaces. And `parseInt("22/tcp")` reads the number at the front: 22.',
          starter: 'const scan = [\n  \'PORT      STATE     SERVICE       VERSION\',\n  \'22/tcp    open      ssh           OpenSSH 6.6.1p1\',\n  \'23/tcp    open      telnet\',\n  \'80/tcp    open      http          Apache httpd 2.4.7\',\n  \'3389/tcp  filtered  ms-wbt-server\',\n];\n\nfunction openPorts(lines) {\n  const ports = [];\n  // For each row: split it into words, and keep\n  // the port number if the state is "open".\n  return ports;\n}\n\nconsole.log(openPorts(scan));\n',
          tests: [
            { name: 'The board\'s scan gives 22, 23 and 80', run: 'openPorts(scan)', expect: [22, 23, 80] },
            { name: 'The ports are numbers, not text', run: 'typeof openPorts(scan)[0]', expect: 'number' },
            { name: 'Closed, filtered and open|filtered ports are left out', run: 'openPorts(["PORT STATE SERVICE", "21/tcp closed ftp", "443/tcp open https", "161/udp open|filtered snmp", "8443/tcp open https-alt"])', expect: [443, 8443] },
            { name: 'A scan with nothing open gives an empty list', run: 'openPorts(["PORT STATE SERVICE", "25/tcp filtered smtp"])', expect: [] },
          ],
          hints: [
            'Loop over the rows with `for (const row of lines)`. `const words = row.split(/\\s+/);` gives, for the first port, `["22/tcp", "open", "ssh", …]`: the port is `words[0]`, the state `words[1]`.',
            'Keep the row only when `words[1]` is exactly "open". Checking whether the row merely includes "open" would let `open|filtered` in. The header\'s second word is "STATE", so it drops out by itself.',
            'For a row you keep, `parseInt(words[0])` turns "22/tcp" into 22. Push that: `if (words[1] === "open") ports.push(parseInt(words[0]));`',
          ],
          solution: 'const scan = [\n  \'PORT      STATE     SERVICE       VERSION\',\n  \'22/tcp    open      ssh           OpenSSH 6.6.1p1\',\n  \'23/tcp    open      telnet\',\n  \'80/tcp    open      http          Apache httpd 2.4.7\',\n  \'3389/tcp  filtered  ms-wbt-server\',\n];\n\nfunction openPorts(lines) {\n  const ports = [];\n  for (const row of lines) {\n    const words = row.split(/\\s+/);\n    if (words[1] === \'open\') ports.push(parseInt(words[0]));\n  }\n  return ports;\n}\n\nconsole.log(openPorts(scan));\n',
          after: 'Testers do this every week. nmap can also write its results as XML (-oX) or a grep-friendly format (-oG), made to be read by code like yours.',
        },
      },
      { say: 'The scan gives leads, not conclusions. Old versions, services that should not be public, default logins: write each down with its time and command.' },
      {
        explain: {
          ask: 'In your own words: what is the difference between passive and active reconnaissance, and why does it matter for permission?',
          look: ['passive', 'active', 'scope', 'touch'],
          model: 'Passive recon uses public information and never contacts the target. Active recon sends packets to it, so it can be seen and must stay inside the signed scope and testing window.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the place most real tests end up: the web application. Two flaws that show up everywhere.' },
    ],
    recap: [
      'Passive recon never touches the target (WHOIS, DNS, job ads, public code). Active recon sends packets, so it needs scope and a window.',
      'nmap: open means a service answered, closed means a reset came back, filtered means silence, usually a firewall.',
      'A service and a version lead to known flaws (CVE numbers). CVSS scores run 0–10: low, medium, high, critical.',
      'Scanners give leads that must be verified. Scanning is loud, so plan the speed and log the time and command.',
    ],
    words: [
      { term: 'reconnaissance', means: 'learning about a target before testing it' },
      { term: 'OSINT', means: 'open-source intelligence: facts gathered from public sources' },
      { term: 'port scan', means: 'probing a machine’s ports to see which services are listening' },
      { term: 'filtered', means: 'a port that gives no answer, usually because a firewall drops the probes' },
      { term: 'CVE', means: 'a catalogue number for one publicly known vulnerability' },
      { term: 'CVSS', means: 'a 0 to 10 score of how severe a vulnerability is' },
    ],
    homework: {
      deed: 'Scan your own computer with nmap and read the result',
      how: 'Install nmap (nmap.org, free). Scan only your own machine: nmap -sV 127.0.0.1. Write down each open port, its service and version. Search the NVD (nvd.nist.gov) for one version you found, and note its worst CVSS score. If nothing is open, say what that tells you. Never scan a machine you do not own.',
      link: 'https://nmap.org/download.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cyb301-3',
    title: 'Web App Attacks: Injection and Broken Access Control',
    minutes: 14,
    goals: [
      'Explain how SQL injection works and fix it with a parameterized query',
      'Spot broken access control in a web address',
      'Prove a flaw with the least harm',
    ],
    steps: [
      {
        say: 'Welcome back. Most tests end in a web app: many hands built it, the world can reach it, and it holds data. Two flaws today, proved safely.',
        board: {
          title: 'CYB 301 · Lesson 3: Web app attacks',
          lines: [
            'A web app: browser, server, database',
            'Injection: your input becomes a command',
            'Broken access control: you see what is not yours',
            'Prove it, do not plunder it',
          ],
        },
      },
      { say: 'OWASP publishes a free Top 10 of web risks. In its 2021 edition, broken access control was number one and injection was third. Both are still listed.' },
      { say: 'Both come from the same mistake: trusting the browser. Form fields, addresses, cookies and headers can all be changed by the person at the keyboard.' },
      {
        say: 'First, injection. Suppose a site checks a login by pasting what you type straight into its database query. Watch what the typed text can do.',
        board: {
          title: 'SQL injection',
          code: 'sql = "SELECT * FROM users WHERE name = \'"\n      + name + "\' AND pass = \'" + pass + "\'"\n\nname = dana  gives:\n  ... WHERE name = \'dana\' AND ...\nname = x\' OR \'1\'=\'1\' --  gives:\n  ... WHERE name = \'x\' OR \'1\'=\'1\' --\' AND ...',
        },
      },
      { say: 'The typed quote closes the text early. 1=1 is always true, so every row matches. Two dashes start a SQL comment, so the password check is dropped.' },
      { say: 'The result: the database returns the first user in the table, often the administrator. No password was known. The code mixed data with commands.' },
      {
        say: 'The real fix is to never mix them. A parameterized query sends the command and the data separately, so typed text can never become a command.',
        board: {
          title: 'The fix',
          lines: [
            'Parameterized (prepared) queries: the main defense',
            '  SELECT * FROM users WHERE name = ?   params: [name]',
            'The database account gets only the rights it needs',
            'Errors never show the query to the visitor',
            'A web app firewall is a seatbelt, not a fix',
          ],
        },
      },
      {
        check: {
          ask: 'A developer fixes SQL injection by deleting the word OR from everything users type. Is that a good fix?',
          replies: ['Yes: no OR, no attack', 'No: attackers have other forms, so use parameterized queries', 'Yes, if “AND” is removed too', 'No: the database should be switched off'],
          right: 1,
          why: 'Blocklists get bypassed with other spellings and other tricks. Parameterized queries remove the cause: typed text is only ever data.',
        },
      },
      {
        code: {
          title: 'Fix the login query',
          kind: 'js',
          prompt: 'This function builds a login query by pasting the typed text in. Change it to use `?` placeholders and return the typed values in `params`, in order, so the text never becomes part of the command.\n\n(Real sites compare password hashes, as you learned. This keeps the example short.)',
          starter: 'function loginQuery(name, pass) {\n  // Pasting the text in is the bug. Fix it.\n  return {\n    sql: "SELECT * FROM users WHERE name = \'" + name + "\' AND pass = \'" + pass + "\'",\n    params: [],\n  };\n}\n\nconsole.log(loginQuery("dana", "pw1").sql);\n',
          tests: [
            { name: 'The typed values travel in params, in order', run: 'loginQuery("dana", "pw1").params', expect: ['dana', 'pw1'] },
            { name: 'The query text has two ? placeholders', run: '(loginQuery("dana", "pw1").sql.match(/\\?/g) || []).length', expect: 2 },
            { name: 'An attack string never enters the query text', run: 'loginQuery("admin\' --", "x").sql.includes("--")', expect: false },
            { name: 'The attack string is carried as plain data', run: 'loginQuery("admin\' --", "x").params[0]', expect: "admin' --" },
          ],
          hints: [
            'Replace each pasted value in the SQL text with a ?.',
            'The sql text becomes "SELECT * FROM users WHERE name = ? AND pass = ?".',
            'Then give params: [name, pass].',
          ],
          solution: 'function loginQuery(name, pass) {\n  return {\n    sql: "SELECT * FROM users WHERE name = ? AND pass = ?",\n    params: [name, pass],\n  };\n}\n\nconsole.log(loginQuery("dana", "pw1").sql);\n',
          after: 'That is the whole fix. The database driver does the rest, treating params as data only. Every language has a form of it.',
        },
      },
      { say: 'A cousin: cross-site scripting. A script left in a comment runs in other visitors’ browsers. The fix is to encode output, so < is shown, not run.' },
      {
        say: 'Now broken access control. Authentication asks who you are. Authorization asks what you may see. This flaw is a site that forgets the second one.',
        board: {
          title: 'Broken access control',
          lines: [
            '/orders?id=1042 is mine. What if I ask for id=1043?',
            'The app checks I am logged in, not that it is my order',
            'Also: guessing /admin, or changing a role in a form',
            'Fix: the server checks ownership on every request',
            'Deny by default. Hard-to-guess IDs are not a fix',
          ],
        },
      },
      { say: 'Hiding a button does not protect anything. If the page’s address works for anyone who types it, the page is open.' },
      {
        check: {
          ask: 'A user changes /invoice?id=77 to id=78 and sees a stranger’s invoice. Which flaw is this?',
          replies: ['SQL injection', 'Cross-site scripting', 'Broken access control', 'A weak password'],
          right: 2,
          why: 'The user was logged in, but the app never checked that invoice 78 belonged to them. Missing ownership checks are broken access control.',
        },
      },
      {
        say: 'Last rule of the lesson: prove it, do not plunder it. Show the flaw is real with the smallest sample. A tester is not a thief with a permission slip.',
        board: {
          title: 'Prove it with least harm',
          lines: [
            'Use your own test account whenever you can',
            'One example record is enough: do not collect them all',
            'Save the request, the response and a screenshot',
            'Never change or delete real data',
            'If real personal data appears, stop and tell the client',
          ],
        },
      },
      {
        lab: {
          title: 'The practice shop',
          at: 0,
          intro: 'Come to the demonstration table. This is the class’s own practice shop, built to be broken. Same rules: scope, and the smallest proof.',
          steps: [
            {
              do: 'Log in as dana with her real password',
              see: 'Welcome, Dana. The address bar reads /orders?id=1042 and shows her order: two notebooks, paid, shipping to her own address.',
            },
            {
              do: 'Try the username x\' OR \'1\'=\'1\' -- and any password',
              ask: 'The shop pastes your text into its query. What do you expect to happen?',
              replies: ['An error: the app strips quotes', 'Nothing: the password is wrong', 'It logs you in as the first user in the table'],
              right: 2,
              why: 'The always-true test matches every row, the dashes cut off the password check, and the first row comes back, often the administrator.',
            },
            {
              do: 'See the result',
              see: 'The page says “Welcome, admin.” The password check was skipped completely. That is a critical finding: anyone can sign in as the administrator.',
            },
            {
              do: 'Change 1042 to 1043 in the address bar',
              see: 'The page now shows another customer’s name, address and order. Dana is logged in, but the order is not hers, and the shop never checked.',
            },
            {
              do: 'Name the second flaw',
              ask: 'What flaw is the order page showing?',
              replies: ['SQL injection', 'Broken access control: it checks who you are, not whether the order is yours', 'A weak password'],
              right: 1,
              why: 'Authentication passed. Authorization was never asked. Every order page needs a check that the order belongs to the person asking.',
            },
            {
              do: 'Decide how much to prove',
              ask: 'You have seen one other customer’s order. What next?',
              replies: ['Stop, save the screenshot and request, and report it', 'Loop through every order number to count the customers', 'Download the whole table to show how big it is'],
              right: 0,
              why: 'One record proves the flaw. Pulling more is collecting real people’s data for no reason, and goes beyond the least harm the rules call for.',
            },
          ],
          record: 'In your own words: what does the fix look like for each of the two flaws?',
          after: 'Two flaws, two fixes: parameterized queries, and an ownership check on every request.',
        },
      },
      { say: 'Testers use a proxy such as Burp Suite to see and change what a browser sends. Free practice sites like PortSwigger’s Web Security Academy are legal.' },
      {
        explain: {
          ask: 'In your own words: how does SQL injection work, and why do parameterized queries stop it?',
          look: ['input', 'command', 'data', 'parameter'],
          model: 'The site pastes what I type into its database command, so my text can change the command. A parameterized query sends the command and my text separately, so my text is only ever data and cannot change the command.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson: passwords and privilege, how an attacker goes from one foothold to everything, and the part that earns the fee: the report.' },
    ],
    recap: [
      'Both flaws come from trusting what the browser sends. OWASP’s Top 10 lists them; broken access control led its 2021 list.',
      'SQL injection mixes typed text into a database command. The main fix is parameterized queries, with least-rights database accounts.',
      'Broken access control: the app checks who you are, not what you may see. The server must check ownership on every request.',
      'Prove a flaw with the least harm: your own account, one example, saved evidence, and stop if real personal data appears.',
    ],
    words: [
      { term: 'SQL injection', means: 'typed text that changes a database command because the app pasted it in' },
      { term: 'parameterized query', means: 'a database command with placeholders, sent apart from the data' },
      { term: 'cross-site scripting', means: 'an attacker’s script running in other visitors’ browsers' },
      { term: 'broken access control', means: 'a flaw where users can reach data or actions they should not' },
      { term: 'OWASP', means: 'a nonprofit that publishes free guides, including the Top 10 web risks' },
      { term: 'proof of concept', means: 'the smallest demonstration that a flaw is real' },
    ],
    homework: {
      deed: 'Complete one free web-security lab, in a practice site',
      how: 'Open PortSwigger’s free Web Security Academy and make an account. Work through the SQL injection lab “SQL injection vulnerability in WHERE clause allowing retrieval of hidden data”, or the first lab of the access control topic. Write down the request you changed, what it returned and the fix. Practice only on sites built for it.',
      link: 'https://portswigger.net/web-security',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cyb301-4',
    title: 'Passwords, Privilege and the Pentest Report',
    minutes: 14,
    goals: [
      'Explain online and offline password attacks and why slow hashes help',
      'Tell vertical from horizontal privilege escalation and name common causes',
      'Write a finding a client can act on, ranked by risk',
    ],
    steps: [
      {
        say: 'Last lesson. Anneke says it is housekeeping nobody did. Today the oldest housekeeping failure, passwords, then the report that earns the fee.',
        board: {
          title: 'CYB 301 · Lesson 4: Passwords, privilege, the report',
          lines: [
            'Online and offline password attacks',
            'Climbing: from one foothold to more',
            'The report: the real product',
            'Ranking findings by risk',
          ],
        },
      },
      { say: 'Weak, reused and default passwords still open more doors than any clever trick. Printers and cameras often keep the factory password for years.' },
      { say: 'Password attacks have two settings. Online means guessing against the live login: slow and noisy, and lockouts can stop it. Check the rules first.' },
      { say: 'Offline means you hold stolen hashes. No lockouts, no alerts, no one watching. You guess as fast as your hardware allows. That is the dangerous case.' },
      {
        say: 'Offline cracking is simple: take a guess, hash it, compare it to the stolen hash. Tools like hashcat and John the Ripper do it with wordlists.',
        board: {
          title: 'Why the kind of hash matters',
          lines: [
            'Fast, unsalted hash (MD5, NTLM): a graphics card can try',
            '  billions of guesses a second',
            'Slow, salted hash (bcrypt, Argon2): a few thousand a second',
            '  or fewer, and one stolen hash at a time',
            'Same password, a very different time to crack',
          ],
        },
      },
      {
        solve: {
          title: 'How long to crack 8 lowercase letters?',
          prompt: 'There are 26⁸ = 208,827,064,576 passwords of 8 lowercase letters. An attacker tries 10 billion guesses per second against fast, unsalted hashes. Worst case, how many seconds?',
          answer: 20.9,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            'Divide the number of possible passwords by the guesses per second.',
            '208,827,064,576 ÷ 10,000,000,000.',
          ],
          solution: '208,827,064,576 ÷ 10,000,000,000 = about 20.9 seconds. Against a slow hash at roughly 2,000 guesses a second, the same list would take about 3 years.',
          after: 'Twenty-one seconds against a fast hash. That is why a site’s choice of hash matters as much as your choice of password.',
        },
      },
      {
        check: {
          ask: 'Why does a site that stores passwords with a slow, salted hash resist cracking after a breach?',
          replies: ['The hashes cannot be stolen', 'Each guess takes much longer, and every account must be attacked separately', 'The passwords are encrypted with a key the attacker lacks', 'Slow hashes make passwords longer'],
          right: 1,
          why: 'A slow hash cuts the guesses per second a thousandfold or more, and the salt means one stolen hash cannot be checked against a table of precomputed ones.',
        },
      },
      { say: 'Let’s do what hashcat does, at a tiny size: take a word from a list, hash it, compare. A real cracker is that loop, run billions of times.' },
      {
        code: {
          title: 'A dictionary attack on a stolen hash',
          kind: 'js',
          prompt: 'Real crackers such as hashcat are written in C and run on graphics cards; the slate runs JavaScript, and the loop is the same. From the practice shop you have a stolen, unsalted password hash, `stolen`, and a short list of common passwords, `wordlist`. The `hash` function is a toy stand-in for MD5; leave it as it is.\n\nWrite `crack(target, words)`: hash each word in turn and return the first word whose hash equals `target`. If no word matches, return `null`.',
          starter: '// A toy hash for practice. Real ones are MD5, NTLM or bcrypt.\nfunction hash(text) {\n  let h = 7;\n  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 1000000007;\n  return h.toString(16);\n}\n\nconst stolen = \'af3429b\';\nconst wordlist = [\'123456\', \'password\', \'qwerty\', \'dragon\', \'sunshine\', \'letmein\'];\n\nfunction crack(target, words) {\n  // Guess, hash, compare.\n  return null;\n}\n\nconsole.log(crack(stolen, wordlist));\n',
          tests: [
            { name: 'The stolen hash is cracked from the wordlist', run: 'crack(stolen, wordlist)', expect: 'dragon' },
            { name: 'It finds any word on the list, by its hash', run: 'crack(hash("sunshine"), wordlist)', expect: 'sunshine' },
            { name: 'A password not on the list gives null', run: 'crack(hash("correct horse battery staple"), wordlist)', expect: null },
            { name: 'An empty wordlist gives null', run: 'crack(stolen, [])', expect: null },
          ],
          hints: [
            'Loop over `words` with `for (const word of words)`.',
            'Inside the loop, compare `hash(word)` with `target`. When they are equal you have found the password.',
            'In the loop: `if (hash(word) === target) return word;` and after the loop: `return null;`',
          ],
          solution: '// A toy hash for practice. Real ones are MD5, NTLM or bcrypt.\nfunction hash(text) {\n  let h = 7;\n  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 1000000007;\n  return h.toString(16);\n}\n\nconst stolen = \'af3429b\';\nconst wordlist = [\'123456\', \'password\', \'qwerty\', \'dragon\', \'sunshine\', \'letmein\'];\n\nfunction crack(target, words) {\n  for (const word of words) {\n    if (hash(word) === target) return word;\n  }\n  return null;\n}\n\nconsole.log(crack(stolen, wordlist));\n',
          after: '“dragon” fell at the fourth guess. A long passphrase was not on the list at all. A slow hash makes every turn of that loop cost far more, and a salt means running the whole loop again for every account.',
        },
      },
      {
        say: 'Once you have a foothold, the next question is what you can reach from it. Climbing to more power is called privilege escalation. Two directions.',
        board: {
          title: 'Privilege escalation',
          lines: [
            'Vertical: a normal user becomes an administrator',
            'Horizontal: one user reaches another user’s data',
            'Lateral movement: hopping from machine to machine',
            'Each step turns a small foothold into a bigger problem',
          ],
        },
      },
      {
        say: 'Causes are mostly boring, which is the point. A defender who reads this list can fix most of it in a week.',
        board: {
          title: 'Common causes',
          lines: [
            'Software not patched',
            'Passwords left in files, scripts or notes',
            'One local admin password shared by every PC',
            'Services or users with far more rights than needed',
            'Easy-to-guess default accounts left on',
          ],
        },
      },
      { say: 'In a test, prove the climb with least harm: show you reached the level, then stop. Touch no real data, log every action, remove what you added.' },
      {
        check: {
          ask: 'A tester logs in as an ordinary employee and finds a way to read another employee’s payroll file. What is this?',
          replies: ['Vertical privilege escalation', 'Horizontal privilege escalation', 'A denial of service', 'Social engineering'],
          right: 1,
          why: 'The tester stayed at the same level but reached another user’s data. Becoming an administrator would be vertical.',
        },
      },
      {
        lab: {
          title: 'Ranking the findings',
          at: 2,
          intro: 'Over to the watch wall. Zeke has three findings from a test on the board. Rank them, and pick the words for the client.',
          steps: [
            {
              do: 'Read the findings on the wall',
              see: 'A: SQL injection on the public login; it exposes the customer table. B: a marketing page lacks one optional security header. C: an old back-office print server still offers TLS 1.0.',
            },
            {
              do: 'Rank them',
              ask: 'Which should be fixed first?',
              replies: ['B, because it is the easiest', 'A: it is public, easy to use and exposes customers', 'C, because it is the oldest'],
              right: 1,
              why: 'Rank by likelihood times impact. A is reachable by anyone and the impact is a customer data breach. B is minor and C sits inside the network.',
            },
            {
              do: 'Pick the executive summary line',
              ask: 'Which sentence belongs in the executive summary for the manager?',
              replies: ['Parameter id lacks server-side validation in handler v3', 'The developers should have known better', 'An outsider can read every customer’s records through the login page; fix this week'],
              right: 2,
              why: 'The summary speaks in business terms: who can do what, with what effect, and when to act. Technical detail goes in the findings, and blame helps no one.',
            },
            {
              do: 'Pick the fix note',
              ask: 'Which fix note is most useful?',
              replies: ['Use parameterized queries in the login code, then we will retest', 'Improve security', 'Rewrite the whole site'],
              right: 0,
              why: 'A good fix is specific, possible and checkable. “Improve security” cannot be done or tested, and a full rewrite is not proportionate.',
            },
            {
              do: 'Hand over the report',
              see: 'Zeke: “It goes by encrypted mail or a portal. A report that lists every hole is a map. Treat it like one, and delete your copies when the contract says to.”',
            },
          ],
          record: 'In your own words: why is the executive summary written differently from the findings?',
          after: 'The manager decides what to fund. Write the page they will actually read.',
        },
      },
      {
        say: 'Everything you did only counts if the client can use it. The report is the product. A good one has a fixed shape.',
        board: {
          title: 'A report',
          lines: [
            'Executive summary: one page, for the boss',
            'Scope and method: what you tested, when, how',
            'Findings: one each, worst first',
            'Appendix: raw scan output, screenshots, tool versions',
            'Each finding: title, severity, where, steps, impact, fix',
          ],
        },
      },
      { say: 'Severity is not just the CVSS number. A medium flaw on the payroll server may deserve more urgency than a high on a test machine. Context decides.' },
      { say: 'Write facts, not blame. Give steps someone else can repeat. Say what to do. Offer a retest after the fix, because a fix not checked is only a hope.' },
      {
        code: {
          title: 'Write a finding',
          kind: 'write',
          prompt: 'In the practice shop you logged in as the administrator using SQL injection. Write the finding for the report: what it is, what an attacker could do, and how to fix it. Use at least 50 words.',
          starter: 'The login is bad and needs fixing.',
          tests: [
            { name: 'At least 50 words, at most 130', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Names the flaw: SQL injection', uses: 'sql[ -]?injection', flags: 'i' },
            { name: 'Says what an attacker could do (impact)', uses: '\\b(attacker|someone|anyone|outsider)\\b', flags: 'i' },
            { name: 'Says how to fix it (recommend, should, parameterized)', uses: '\\b(recommend|should|parameteri[sz]ed)\\b', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(stupid|idiot|careless|lazy|obviously|incompetent)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the name of the flaw and where it is.',
            'Then the impact in plain words: who could do what, and what it exposes.',
            'End with a specific fix and an offer to retest.',
          ],
          solution: 'Finding: SQL injection in the login form. The form builds its database query by pasting in what the user types. An attacker who enters a crafted username can skip the password check and sign in as the first account, which in our test was an administrator. From there anyone could read customer records. We recommend changing the code to use parameterized queries and giving the web app’s database account only the rights it needs. We will retest after the fix.',
          review: 'Looks for: the flaw named and located; the impact in terms the owner cares about; a specific, checkable fix; calm, factual tone with no blame.',
          after: 'That is a finding a manager can read in half a minute and a developer can act on the same day.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the report the real product of a penetration test, and what makes one good?',
          look: ['client', 'fix', 'risk', 'evidence'],
          model: 'The client cannot fix what they cannot understand, so the report is what they pay for. A good one ranks findings by risk, shows evidence they can repeat, says in plain words what to fix, and is kept secure.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Ethical Hacking: permission, learning, proving, telling. If you want the other side, CYB 302 reads the crime scene after an attack.' },
    ],
    recap: [
      'Online guessing is slow and noisy. Offline cracking of stolen hashes has no limits, and a slow, salted hash is the best defense.',
      'Escalation is vertical (to admin) or horizontal (to another user). Causes are boring: missed patches, passwords in files, shared admin passwords.',
      'In a test, prove the climb with least harm, log everything, and remove anything you added.',
      'The report is the product: an executive summary, scope and method, findings ranked by risk with steps and fixes, kept secure.',
    ],
    words: [
      { term: 'offline cracking', means: 'guessing passwords against stolen hashes on your own machine, with no lockout' },
      { term: 'privilege escalation', means: 'gaining more rights than you were given' },
      { term: 'lateral movement', means: 'moving from one machine to another inside a network' },
      { term: 'executive summary', means: 'a one-page, plain-words summary of a report for decision makers' },
      { term: 'finding', means: 'one weakness in a report, with its evidence, impact and fix' },
      { term: 'retest', means: 'checking after a fix that the weakness is really gone' },
    ],
    homework: {
      deed: 'Write a one-page mock pentest report',
      how: 'Using what you found in the practice lessons or a free lab (such as the PortSwigger one), write one page: a three-sentence executive summary, then two findings. Each finding gets a title, severity, where, steps to repeat it, the impact in plain words, and a specific fix. Ask a friend who is not technical to read the summary and tell you what to do first.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cyb301-5',
    title: 'Practice: Mapping a Whole Network',
    minutes: 13,
    goals: [
      'Plan a scan of a whole range in stages, from who is up to what each port runs',
      'Turn a pile of scan rows into a table of hosts and their open ports',
      'Catch the common scanning mistakes: wrong target, too fast, trusting banners',
    ],
    steps: [
      {
        say: 'Unit 1 taught you the tools. This unit is practice: harder material, more doing, and checking your own work. Today, a whole network, not one server.',
        board: {
          title: 'CYB 301 · Lesson 5: Mapping a whole network',
          lines: [
            'Scan in stages, not all at once',
            'From rows to a host table',
            'The mistakes testers really make',
            'Checking your own scan',
          ],
        },
      },
      { say: 'A beginner points nmap at the whole range with every option and waits an hour. A professional scans in stages, each one narrowing the next.' },
      {
        say: 'Here is a staged plan for the practice range, 10.10.10.0/24. Each stage feeds the next, and each one is saved to a file.',
        board: {
          title: 'Four stages',
          lines: [
            '1  nmap -sn 10.10.10.0/24 -oA live       who is up',
            '2  nmap --top-ports 100 -iL live.txt     quick look',
            '3  nmap -p- <host>                       every port, key hosts',
            '4  nmap -sV -sC -p 22,80,445 <host>      what runs there',
          ],
        },
      },
      { say: 'The -oA flag writes all three output formats at once. Copy the live addresses into live.txt; -iL reads targets from a file like that.' },
      { say: 'Saving every scan is not tidiness. It is your evidence.' },
      { say: 'A host that ignores pings is not always down. Firewalls often drop them.' },
      { say: 'If a host in scope should exist, scan it anyway with -Pn, which skips the ping and checks its ports directly.' },
      {
        check: {
          ask: 'A ping sweep finds 12 hosts, but the client says the range has 15 servers. What is the best next step?',
          replies: ['Report that 3 servers are offline', 'Scan the missing addresses with -Pn, since they may block pings', 'Scan a bigger range to find them', 'Stop the test'],
          right: 1,
          why: 'Many firewalls drop pings, so silence is not proof a host is down. -Pn treats every address as up and checks its ports directly, inside the same scope.',
        },
      },
      {
        say: 'Now the mistakes. Every one of these has cost a real tester a client, or worse.',
        board: {
          title: 'Scanning mistakes',
          lines: [
            'A typo in the range: someone else’s network',
            'Too fast: an old device falls over (-T5 on a printer)',
            'Trusting a banner: the version string can be wrong',
            'No log: you cannot prove what you did, or when',
            'UDP forgotten: DNS, SNMP and VPNs live there',
          ],
        },
      },
      { say: 'Banners mislead. Linux distributions often patch a flaw but keep the old version number.' },
      { say: 'So a scanner sees “OpenSSH 7.4” and cries wolf. Check the installed package, or test the flaw safely, before you report it.' },
      {
        say: 'Before every active scan, read the range aloud against the scope sheet. It takes ten seconds. A typo can put you on a hospital’s network.',
        board: {
          title: 'Before you press Enter',
          lines: [
            'Range read aloud against the scope sheet',
            'Inside the testing window?',
            'Timing gentle: -T3, or slower for old devices',
            'Output saved: -oA with a clear name',
          ],
        },
      },
      {
        lab: {
          title: 'Mapping the practice range',
          at: 1,
          intro: 'Come to the network bench. Anneke has the practice range running: five machines behind one switch. Map it in stages.',
          steps: [
            {
              do: 'Run the ping sweep',
              see: 'nmap -sn reports four hosts up: 10.10.10.1, .5, .12 and .30. The bench has five link lights blinking.',
            },
            {
              do: 'Count the lights again',
              ask: 'Five machines, four answered. What is most likely?',
              replies: ['One machine is broken', 'One machine drops pings; scan its address with -Pn', 'The switch is lying'],
              right: 1,
              why: 'A host firewall that drops ping is common, especially on Windows. Anneke’s list says the fifth machine is 10.10.10.44.',
            },
            {
              do: 'Scan 10.10.10.44 with -Pn',
              see: 'It answers on 3389/tcp (remote desktop) and 445/tcp (file sharing). It was there all along, just quiet.',
            },
            {
              do: 'Version-scan 10.10.10.12',
              see: 'Port 22 reports OpenSSH 7.4. The scanner lists six CVEs. Anneke shows you the server’s package list: the distribution patched all six.',
            },
            {
              do: 'Decide what to report',
              ask: 'What goes in your notes for 10.10.10.12’s SSH?',
              replies: ['Six critical CVEs, as the scanner said', 'Version banner old, but the package is patched: not a finding', 'Nothing at all'],
              right: 1,
              why: 'Write what you checked and why it is not a finding. A false alarm in a report costs the client time and costs you trust.',
            },
          ],
          record: 'In your own words: why did the scan miss one machine, and how did you find it?',
          after: 'Five hosts, mapped and checked. That is a real recon log, not a guess.',
        },
      },
      { say: 'Your stages leave you with hundreds of rows across many hosts. The next job is a table: each host and its open ports. Let’s write that.' },
      {
        code: {
          title: 'Build a host table from scan rows',
          kind: 'js',
          prompt: 'Your notes hold scan rows from several hosts, one string a row: the address, the port, the state and the service, separated by spaces. Write `hostTable(rows)`: it returns an object whose keys are the addresses and whose values are arrays of the OPEN port numbers (numbers) for that host, in the order they appear.\n\nA host with no open ports should not appear at all. Skip `closed`, `filtered` and `open|filtered` rows.',
          starter: 'const rows = [\n  \'10.10.10.5 22/tcp open ssh\',\n  \'10.10.10.5 80/tcp open http\',\n  \'10.10.10.12 22/tcp open ssh\',\n  \'10.10.10.12 3306/tcp filtered mysql\',\n  \'10.10.10.30 23/tcp closed telnet\',\n  \'10.10.10.44 445/tcp open microsoft-ds\',\n  \'10.10.10.44 3389/tcp open ms-wbt-server\',\n];\n\nfunction hostTable(rows) {\n  const table = {};\n  // For each row: split it, keep it if the state is "open",\n  // and push the port number onto that host\'s list.\n  return table;\n}\n\nconsole.log(hostTable(rows));\n',
          tests: [
            { name: 'The practice range gives three hosts with their open ports', run: 'hostTable(rows)', expect: { '10.10.10.5': [22, 80], '10.10.10.12': [22], '10.10.10.44': [445, 3389] } },
            { name: 'A host with nothing open is left out', run: '"10.10.10.30" in hostTable(rows)', expect: false },
            { name: 'open|filtered is not open', run: 'hostTable(["10.0.0.1 161/udp open|filtered snmp", "10.0.0.2 53/udp open domain"])', expect: { '10.0.0.2': [53] } },
            { name: 'No rows give an empty table', run: 'hostTable([])', expect: {} },
          ],
          hints: [
            'Loop with `for (const row of rows)` and split: `const [ip, port, state] = row.split(/\\s+/);`',
            'Skip the row unless `state === "open"`. Then make sure the host has a list: `if (!table[ip]) table[ip] = [];`',
            'Push the number: `table[ip].push(parseInt(port));` Because you only create a list for an open row, closed-only hosts never appear.',
          ],
          solution: 'const rows = [\n  \'10.10.10.5 22/tcp open ssh\',\n  \'10.10.10.5 80/tcp open http\',\n  \'10.10.10.12 22/tcp open ssh\',\n  \'10.10.10.12 3306/tcp filtered mysql\',\n  \'10.10.10.30 23/tcp closed telnet\',\n  \'10.10.10.44 445/tcp open microsoft-ds\',\n  \'10.10.10.44 3389/tcp open ms-wbt-server\',\n];\n\nfunction hostTable(rows) {\n  const table = {};\n  for (const row of rows) {\n    const [ip, port, state] = row.split(/\\s+/);\n    if (state !== \'open\') continue;\n    if (!table[ip]) table[ip] = [];\n    table[ip].push(parseInt(port));\n  }\n  return table;\n}\n\nconsole.log(hostTable(rows));\n',
          after: 'That table is the map the rest of the test is planned from. Real testers build it the same way from nmap’s XML or grepable output.',
        },
      },
      {
        solve: {
          title: 'How many leads are real?',
          prompt: 'A vulnerability scanner reports 40 findings across the range. You check a random 10 of them by hand, and 3 turn out to be false alarms, like the patched SSH. If the rest behave the same way, about how many of the 40 are real?',
          answer: 28,
          unit: 'findings',
          hints: [
            '3 of 10 were false, so 7 of 10 were real: 70%.',
            '70% of 40 is 0.7 × 40.',
          ],
          solution: '3 of the 10 checked were false alarms, so 7 in 10 were real. 0.7 × 40 = 28. Expect about 28 real findings, and still check each one before it goes in the report.',
          after: 'A sample tells you how much checking is ahead. It never replaces checking the ones you report.',
        },
      },
      {
        check: {
          ask: 'A scan lists OpenSSH 7.4 with six CVEs. What should you do before reporting them?',
          replies: ['Report all six: the scanner is reliable', 'Confirm whether the installed package is actually patched', 'Delete the scan', 'Run the scan faster'],
          right: 1,
          why: 'Distributions backport fixes without changing the version string. Check the real package or test the flaw safely before calling it a finding.',
        },
      },
      {
        note: {
          prompt: 'Write your own pre-scan checklist: four things you check every time before you press Enter on an active scan.',
          example: 'Range read against the scope sheet, window open, timing set gently, output saved with -oA.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the web again, deeper: a proxy between your browser and the site, and every request laid open.' },
    ],
    recap: [
      'Scan in stages: who is up, a quick look, every port on key hosts, then versions. Save each stage with -oA.',
      'No ping reply does not mean down. Use -Pn on in-scope addresses that should exist.',
      'Banners can lie: distributions patch without changing the version. Verify before you report.',
      'Read the range against the scope before every active scan, and keep the timing gentle on old devices.',
    ],
    words: [
      { term: 'ping sweep', means: 'checking which addresses in a range answer, before scanning their ports' },
      { term: '-Pn', means: 'nmap’s option to skip the ping and scan an address as if it were up' },
      { term: 'banner', means: 'the name and version a service announces about itself' },
      { term: 'backporting', means: 'fixing a flaw in old software without changing its version number' },
      { term: 'false positive', means: 'a reported weakness that turns out not to be real' },
    ],
    homework: {
      deed: 'Map your own home network in stages and write a host table',
      how: 'On your own home network only (your router and your own devices), run nmap -sn on your home range (often 192.168.1.0/24: check your computer’s address). Write a table: each address, what device it is, and its open ports from nmap --top-ports 100. If a device you know is missing, try -Pn. If anyone else shares the network, ask them first.',
      link: 'https://nmap.org/book/man-host-discovery.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cyb301-6',
    title: 'Practice: Reading Requests Through a Proxy',
    minutes: 14,
    goals: [
      'Set up an intercepting proxy and read a web request line by line',
      'Test access control with two accounts and prove a flaw with least harm',
      'Tell a real finding from a page that only looks wrong',
    ],
    steps: [
      {
        say: 'Last unit you met injection and broken access control. Today you practice finding them the way testers do: through a proxy that shows every request.',
        board: {
          title: 'CYB 301 · Lesson 6: Through the proxy',
          lines: [
            'An intercepting proxy: Burp Suite or ZAP',
            'Reading a request',
            'Two accounts for access control',
            'Proving it, and checking it is real',
          ],
        },
      },
      { say: 'An intercepting proxy sits between your browser and the site. Every request stops there, and you may read it, change it and send it on.' },
      { say: 'You point your browser at the proxy, or use the browser the tool opens for you. Then you use the site normally and watch the traffic go by.' },
      { say: 'The two common ones are Burp Suite, whose Community Edition is free, and ZAP, which is free and open source. Both run on your own computer.' },
      {
        say: 'Here is a request the practice shop sends when you open your order. Read it top to bottom.',
        board: {
          title: 'One request',
          code: 'GET /api/orders/1042 HTTP/1.1\nHost: shop.example.com\nCookie: session=7f3a...e91\nAccept: application/json\n\nHTTP/1.1 200 OK\n{"id":1042,"owner":"maya",\n "total":38.50,"address":"..."}',
        },
      },
      { say: 'The method and path say what you asked for. The cookie says who you are. The number 1042 is the thing a tester’s eye goes to first.' },
      {
        check: {
          ask: 'In that request, which part tells the server who you are?',
          replies: ['The path /api/orders/1042', 'The session cookie', 'The Accept header', 'The HTTP version'],
          right: 1,
          why: 'The session cookie identifies the logged-in user. The path names the object. Access control is the server matching the two.',
        },
      },
      {
        say: 'The method for access control is simple and careful. You need two accounts of your own, both given to you by the client.',
        board: {
          title: 'The two-account test',
          lines: [
            'Make order A as user Maya, order B as user Theo',
            'As Theo, request Maya’s order A',
            '200 with her data: broken access control',
            '403 or 404: the check works',
            'Use only test accounts; never real customers',
          ],
        },
      },
      { say: 'Why two accounts you control? Because then the data you reach is your own test data. You prove the flaw without reading a real person’s order.' },
      { say: 'Check more than reading. Can Theo change Maya’s order with PUT, or delete it with DELETE? Often reads are guarded and writes are forgotten.' },
      {
        lab: {
          title: 'The two-account test',
          at: 0,
          intro: 'At the demonstration table the practice shop is open in two browsers: Maya on the left, Theo on the right, both test accounts, the proxy running.',
          steps: [
            {
              do: 'As Maya, open her order',
              see: 'The proxy shows GET /api/orders/1042 with Maya’s cookie. The reply: 200, owner maya.',
            },
            {
              do: 'Send it again with Theo’s cookie',
              see: 'The proxy sends the same path with Theo’s session. The reply: 403 Forbidden. Reading is guarded.',
            },
            {
              do: 'Try a change as Theo',
              see: 'PUT /api/orders/1042 with a new address, Theo’s cookie. The reply: 200 OK, and Maya’s order now shows Theo’s address.',
            },
            {
              do: 'Judge it',
              ask: 'What have you found?',
              replies: ['Nothing: reading was blocked', 'Broken access control on writing: any user can change any order', 'SQL injection'],
              right: 1,
              why: 'The server checks ownership when you read but not when you write. An attacker could redirect other people’s parcels.',
            },
            {
              do: 'Clean up',
              see: 'You put Maya’s address back, note both times in your log and save the two requests as evidence. No real customer was touched.',
            },
          ],
          record: 'In your own words: why do you test with two accounts you control, and not with a real customer’s order?',
          after: 'Read guarded, write open. That pattern is one of the most common real findings in web tests.',
        },
      },
      { say: 'Now the other half of practice: checking yourself. Many things that look like flaws are not, and reporting them hurts your name.' },
      {
        say: 'A few classic look-alikes, and what to check before you write a word.',
        board: {
          title: 'Looks wrong, may be fine',
          lines: [
            'Another ID returns 404: the check may be working',
            'An error page names the framework: low, not critical',
            'A 200 reply with an empty body: no data, no flaw',
            'Your test account is an admin: re-test as a normal user',
            'Cached page: clear it and try again',
          ],
        },
      },
      {
        check: {
          ask: 'As Theo you request /api/orders/1042 and get 200 OK, but the body is just {}. What do you conclude?',
          replies: ['Broken access control: the status was 200', 'Look closer: no data came back, so the check may be working', 'SQL injection', 'The site is down'],
          right: 1,
          why: 'The status code alone is not the finding. What matters is whether data or actions you should not have reached you. Here, nothing did.',
        },
      },
      {
        code: {
          title: 'Write the access-control finding',
          kind: 'write',
          prompt: 'Write the finding from the lab for the report: the flaw, where it is, how you proved it with your two test accounts, the impact, and the fix. 60 to 140 words.',
          starter: 'Users can mess with other orders. Fix it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names the flaw: broken access control', uses: 'access control', flags: 'i' },
            { name: 'Names where: the order endpoint or PUT', uses: '/api/orders|\\bPUT\\b', flags: 'i' },
            { name: 'Says it was proved with test accounts', uses: 'test account', flags: 'i' },
            { name: 'Says the fix: check ownership on the server', uses: 'server', flags: 'i' },
            { name: 'Says the fix is checked: retest', uses: 'retest', flags: 'i' },
          ],
          hints: [
            'Open with the flaw and the endpoint: PUT /api/orders/{id}.',
            'Then how you proved it (two test accounts, one changing the other’s order), the impact, and a fix: the server must check the order belongs to the user on every method. Offer a retest.',
          ],
          solution: 'Finding: broken access control on order updates. The endpoint PUT /api/orders/{id} does not check that the order belongs to the signed-in user. Using two test accounts given to us, we changed the delivery address of one account’s order while signed in as the other. Reading another user’s order was correctly refused. An attacker could redirect any customer’s parcel. We recommend that the server check ownership on every method, not only GET. We will retest after the fix.',
          review: 'Looks for: the endpoint and method named; proof with the client’s test accounts only; the impact in the owner’s terms; a server-side fix covering every method; a retest offered.',
          after: 'Clear, repeatable and fair. A developer can fix that before lunch.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you test access control safely, and why is a 200 status not proof by itself?',
          look: ['two accounts', 'test', 'data', 'ownership'],
          model: 'Use two test accounts you were given and try to reach one’s data or actions from the other. A 200 status only says the request worked; the finding is whether data or changes you should not have actually got through.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, passwords and privilege again, on real operating systems: the checks a tester runs the moment they land on a Linux or Windows box.' },
    ],
    recap: [
      'An intercepting proxy (Burp Suite Community or ZAP) lets you read, change and resend every request.',
      'Test access control with two client-given test accounts: one tries to read, change and delete the other’s things.',
      'Reads are often guarded while writes are forgotten. Try every method.',
      'Check before you report: a 200 with no data, a 404, or an admin test account are not findings by themselves.',
    ],
    words: [
      { term: 'intercepting proxy', means: 'a tool between browser and site that lets you read and change each request' },
      { term: 'Burp Suite', means: 'a widely used web-testing proxy; its Community Edition is free' },
      { term: 'ZAP', means: 'a free, open-source web-testing proxy' },
      { term: 'IDOR', means: 'insecure direct object reference: reaching an object just by changing its ID' },
      { term: 'endpoint', means: 'one address of an API, such as /api/orders/{id}' },
    ],
    homework: {
      deed: 'Solve one access-control lab with Burp Suite or ZAP on a practice site',
      how: 'Install Burp Suite Community or ZAP. In PortSwigger’s free Web Security Academy, open the access control topic and solve one lab (for example “User ID controlled by request parameter”) with the proxy. Save a screenshot of the request you changed and write three lines: what you changed, what came back, and the fix. Only practice sites made for it.',
      link: 'https://portswigger.net/web-security/access-control',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cyb301-7',
    title: 'Practice: Reviewing Accounts, Rights and Lockouts',
    minutes: 13,
    goals: [
      'Review who holds admin rights on a system against the list of who should',
      'Judge a password and lockout policy against current NIST guidance',
      'Plan any password testing so no real user is ever locked out',
    ],
    steps: [
      {
        say: 'Lesson 4 said most privilege problems are boring: too many admins, old accounts, weak policy. Today you find them in a client’s setup.',
        board: {
          title: 'CYB 301 · Lesson 7: Accounts and rights',
          lines: [
            'Who holds admin, and who should',
            'Stale and shared accounts',
            'Password policy against NIST',
            'Lockouts: never harm a real user',
          ],
        },
      },
      { say: 'Many clients give a grey-box tester a read-only view of their accounts. You compare what is with what should be. The gap is the finding.' },
      {
        say: 'These are the account problems found on almost every test. None needs a clever attack; each needs only a careful look.',
        board: {
          title: 'The usual account findings',
          lines: [
            'More admins than the job needs',
            'Accounts of people who left months ago',
            'Shared logins: no one knows who did what',
            'Service accounts with admin rights and old passwords',
            'No MFA on remote access or admin sign-in',
          ],
        },
      },
      { say: 'The rule behind all of them is least privilege: every person and program gets the rights its job needs, and no more, for no longer than needed.' },
      {
        check: {
          ask: 'An intern who left in March still has an enabled account in June, with access to the file server. What is the finding?',
          replies: ['Not a problem: they left', 'A stale account: offboarding missed it, and anyone with that password could use it', 'SQL injection', 'A filtered port'],
          right: 1,
          why: 'Leavers’ accounts are a favorite way in, because no one notices them being used. The fix is a leaver process that disables access on the last day.',
        },
      },
      {
        say: 'Next, the written password policy. NIST SP 800-63B is the U.S. standard most policies are measured against. Its current advice surprises people.',
        board: {
          title: 'NIST SP 800-63B, in short',
          lines: [
            'Length matters most: at least 15 if it is the only factor',
            'At least 8 when it is used with MFA',
            'No forced mixes of symbols, no forced yearly changes',
            'Block passwords found in breaches and common lists',
            'Limit failed attempts; offer MFA',
          ],
        },
      },
      { say: 'Forced changes every 90 days lead to Spring2025!, then Summer2025!. Length and a breached-password check do more.' },
      { say: 'So change a password when there is a reason, such as signs it leaked, not because the calendar says so.' },
      {
        lab: {
          title: 'The account review',
          at: 2,
          intro: 'Come to the watch wall. Zeke has put up the practice company’s user list, its admin group and its approved-admins list from HR.',
          steps: [
            {
              do: 'Compare the admin group to the approved list',
              see: 'Approved admins: 3. Admin group: 7. The four extra are a developer, a former IT contractor, a service account named backup_svc, and an account called admin2.',
            },
            {
              do: 'Look at last sign-in dates',
              see: 'The former contractor last signed in 211 days ago. admin2 has never signed in. backup_svc signs in nightly; its password was last set four years ago.',
            },
            {
              do: 'Rank them',
              ask: 'Which should lead the finding?',
              replies: ['The developer: they are new', 'The former contractor: an outsider still holds admin rights', 'admin2, because the name is odd'],
              right: 1,
              why: 'Someone outside the company holding admin rights is the most dangerous gap. The others go in the same finding, each with its own fix.',
            },
            {
              do: 'Read the lockout setting',
              see: 'Accounts lock after 5 failed sign-ins in 30 minutes, then unlock after 30 minutes. Admin sign-in has no MFA.',
            },
          ],
          record: 'In your own words: why is an extra admin a finding even if nobody has misused it yet?',
          after: 'Four extra admins, one of them an outsider, and no MFA. That is a high finding with no exploit at all.',
        },
      },
      { say: 'Some engagements also ask you to test password strength with real sign-in attempts. Then the lockout policy is a rule you must never break.' },
      { say: 'Lock out the finance team on payroll day and your test has done the harm an attacker would.' },
      {
        say: 'So plan your attempts under the limit, and agree them in the rules of engagement before you start.',
        board: {
          title: 'Testing sign-ins safely',
          lines: [
            'Read the lockout policy first',
            'Agree a limit per account per period, in writing',
            'Use test accounts where you can',
            'Watch the clock; stop if anyone is locked out',
            'Tell the help desk the test is running',
          ],
        },
      },
      {
        solve: {
          title: 'Staying under the lockout',
          prompt: 'Accounts lock after 5 failures in 30 minutes. The rules of engagement allow at most 2 attempts per account in any 30-minute period, to leave room for the user’s own typos. The testing window is 6 hours. At most how many attempts may you make per account?',
          answer: 24,
          unit: 'attempts',
          hints: [
            '6 hours holds how many 30-minute periods?',
            '12 periods × 2 attempts each.',
          ],
          solution: '6 hours = 360 minutes = 12 periods of 30 minutes. 12 × 2 = 24 attempts per account, never more than 2 in any half hour.',
          after: 'Agree that number in writing before you start, and watch the clock as you go.',
        },
      },
      { say: 'Reviews like today’s are a lot of comparing lists. On a real company’s thousands of accounts, a few lines of code do it in a second.' },
      {
        code: {
          title: 'Flag accounts that should not be admins',
          kind: 'js',
          prompt: 'You have the admin group, `admins` (account names), and HR’s approved list, `approved`. You also have `lastSeen`, an object giving each account’s days since its last sign-in.\n\nWrite `reviewAdmins(admins, approved, lastSeen)`: it returns an array of objects `{ name, reason }` for every admin NOT on the approved list, in the order of `admins`. The reason is `"stale"` if the account was last seen more than 90 days ago, otherwise `"not approved"`. Approved admins are never listed.',
          starter: 'const admins = [\'ana\', \'dev_raj\', \'kwame\', \'contractor_li\', \'backup_svc\', \'sofia\'];\nconst approved = [\'ana\', \'kwame\', \'sofia\'];\nconst lastSeen = { ana: 1, dev_raj: 3, kwame: 0, contractor_li: 211, backup_svc: 1, sofia: 5 };\n\nfunction reviewAdmins(admins, approved, lastSeen) {\n  const flags = [];\n  // For each admin not on the approved list,\n  // push { name, reason }.\n  return flags;\n}\n\nconsole.log(reviewAdmins(admins, approved, lastSeen));\n',
          tests: [
            { name: 'The practice company gives three flags', run: 'reviewAdmins(admins, approved, lastSeen)', expect: [{ name: 'dev_raj', reason: 'not approved' }, { name: 'contractor_li', reason: 'stale' }, { name: 'backup_svc', reason: 'not approved' }] },
            { name: 'Approved admins are never listed', run: 'reviewAdmins(["ana"], ["ana"], { ana: 400 })', expect: [] },
            { name: 'Exactly 90 days is not yet stale', run: 'reviewAdmins(["x", "y"], [], { x: 90, y: 91 })', expect: [{ name: 'x', reason: 'not approved' }, { name: 'y', reason: 'stale' }] },
          ],
          hints: [
            'Loop with `for (const name of admins)` and skip names where `approved.includes(name)`.',
            'For the rest, choose the reason: `lastSeen[name] > 90 ? "stale" : "not approved"`.',
            'Push `{ name, reason }` and return the array after the loop.',
          ],
          solution: 'const admins = [\'ana\', \'dev_raj\', \'kwame\', \'contractor_li\', \'backup_svc\', \'sofia\'];\nconst approved = [\'ana\', \'kwame\', \'sofia\'];\nconst lastSeen = { ana: 1, dev_raj: 3, kwame: 0, contractor_li: 211, backup_svc: 1, sofia: 5 };\n\nfunction reviewAdmins(admins, approved, lastSeen) {\n  const flags = [];\n  for (const name of admins) {\n    if (approved.includes(name)) continue;\n    const reason = lastSeen[name] > 90 ? \'stale\' : \'not approved\';\n    flags.push({ name, reason });\n  }\n  return flags;\n}\n\nconsole.log(reviewAdmins(admins, approved, lastSeen));\n',
          after: 'Auditors and testers run this comparison on every engagement. The hard part is getting an approved list at all.',
        },
      },
      {
        check: {
          ask: 'Which password policy best matches current NIST guidance?',
          replies: ['8 characters, a symbol, changed every 90 days', 'At least 15 characters (or 8 with MFA), breached passwords blocked, no forced changes', 'Any length, changed monthly', 'Exactly 12 characters with no spaces'],
          right: 1,
          why: 'NIST puts length first, blocks known-breached passwords, drops forced composition and scheduled changes, and asks for MFA. Change on evidence of compromise.',
        },
      },
      {
        note: {
          prompt: 'List the account findings you would look for on any system, in the order you would check them, and one fix for each.',
          example: 'Extra admins: remove them. Leavers: disable on the last day. No MFA on admin sign-in: turn it on.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson ends the practice unit: your notes, your evidence, and scoring your own findings honestly.' },
    ],
    recap: [
      'Compare who has admin rights with who should. Extra, stale, shared and service accounts are the usual gaps.',
      'Least privilege: only the rights a job needs, for only as long as it needs them.',
      'NIST SP 800-63B: length first, block breached passwords, no forced symbols or scheduled changes, add MFA.',
      'Any password testing stays under the lockout limit, agreed in writing, so no real user is locked out.',
    ],
    words: [
      { term: 'least privilege', means: 'giving each person or program only the rights its job needs' },
      { term: 'stale account', means: 'an account still enabled after its owner stopped needing it' },
      { term: 'service account', means: 'an account a program uses rather than a person' },
      { term: 'account lockout', means: 'blocking sign-in after too many failed attempts' },
      { term: 'NIST SP 800-63B', means: 'the U.S. standard for passwords and other ways of proving identity' },
    ],
    homework: {
      deed: 'Review the accounts and admin rights on your own computer',
      how: 'On your own computer, list its user accounts (Windows: Settings > Accounts > Other users; Mac: System Settings > Users & Groups). Note which are administrators, which are unused, and whether you sign in day to day as an admin. Write three lines: what you found, what you changed or would change, and why. Do not touch accounts on a computer that is not yours.',
      link: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cyb301-8',
    title: 'Practice: Evidence, Notes and Scoring Your Findings',
    minutes: 13,
    goals: [
      'Keep test notes and evidence another tester could follow',
      'Read a CVSS vector and say what each part means',
      'Score your own findings honestly, with the client’s context',
    ],
    steps: [
      {
        say: 'The last practice lesson is the one beginners skip: notes, evidence and honest scores. It is what makes your work believable.',
        board: {
          title: 'CYB 301 · Lesson 8: Evidence and scoring',
          lines: [
            'Notes as you go, not after',
            'What counts as evidence',
            'Reading a CVSS vector',
            'Context: the same flaw, two scores',
          ],
        },
      },
      { say: 'Write notes as you work, with times. At 3 a.m. you will not remember which command found what.' },
      { say: 'Any tool works: Obsidian, CherryTree, or a plain text file. What matters is that every entry is written at the time.' },
      {
        say: 'A good log line answers five questions. If the client asks “who hit our server at 2:14?”, your log answers in seconds.',
        board: {
          title: 'One log line',
          lines: [
            'When: date and time, with time zone',
            'From: your machine and its address',
            'To: the target, in scope',
            'What: the exact command or request',
            'Result: what came back, and the file it is saved in',
          ],
        },
      },
      {
        say: 'Evidence is what lets someone else see it too. Never take more real data than the proof needs.',
        board: {
          title: 'Good evidence',
          lines: [
            'The saved request and reply',
            'A screenshot with the address and the time showing',
            'The scan file the log points to',
            'Proof, not plunder: one record, not the table',
          ],
        },
      },
      { say: 'Store it encrypted and only as long as the contract says. A tester’s laptop full of client data is itself a juicy target.' },
      { say: 'When the contract ends, delete it as agreed and say so in writing. Clients ask, and a good tester can answer.' },
      {
        check: {
          ask: 'Which is the best evidence for a SQL injection finding?',
          replies: ['A note saying “login was injectable”', 'The saved request with the payload, the reply, and a timed screenshot', 'A copy of the whole customer table', 'The scanner’s summary page'],
          right: 1,
          why: 'Evidence must let someone repeat and see it. A copy of all the customer data is far more than proof needs and creates new risk.',
        },
      },
      {
        say: 'Now scores. A CVSS score comes from a vector: short codes for how the flaw is reached and what it hurts. Here is a common one.',
        board: {
          title: 'A CVSS 3.1 vector',
          lines: [
            'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
            'AV attack vector: N network, A adjacent, L local, P physical',
            'AC complexity · PR privileges needed · UI user must act',
            'S scope changed? · C, I, A: harm to each, N L or H',
            'This one scores 9.8, critical',
          ],
        },
      },
      { say: 'CVSS 4.0 came out in 2023 and adds more detail. Many tools still show 3.1, so read both. Either way, the vector matters more than the number.' },
      { say: 'Use the FIRST.org calculator to turn a vector into a score. Do not guess the number; pick each metric honestly and let the calculator add it up.' },
      {
        code: {
          title: 'Read a CVSS vector',
          kind: 'js',
          prompt: 'Write `readVector(v)`: it takes a CVSS vector string like the one on the board and returns an object of its metrics, each code to its value, for example `{ AV: "N", AC: "L", … }`. Leave out the first part, `CVSS:3.1`.\n\nThen write `remote(v)`: it returns `true` if the attack vector `AV` is `N` (network), otherwise `false`.',
          starter: 'const board = \'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\';\n\nfunction readVector(v) {\n  const metrics = {};\n  // Split on "/", skip the first part,\n  // and split each "AV:N" on ":".\n  return metrics;\n}\n\nfunction remote(v) {\n  return false;\n}\n\nconsole.log(readVector(board), remote(board));\n',
          tests: [
            { name: 'The board’s vector is read in full', run: 'readVector(board)', expect: { AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'H', I: 'H', A: 'H' } },
            { name: 'The version part is left out', run: '"CVSS" in readVector(board)', expect: false },
            { name: 'A network attack is remote', run: 'remote(board)', expect: true },
            { name: 'A local attack is not', run: 'remote("CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H")', expect: false },
          ],
          hints: [
            '`v.split("/")` gives `["CVSS:3.1", "AV:N", …]`; `.slice(1)` drops the first.',
            'For each part, `const [code, value] = part.split(":");` then `metrics[code] = value;`',
            '`remote` can reuse it: `return readVector(v).AV === "N";`',
          ],
          solution: 'const board = \'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\';\n\nfunction readVector(v) {\n  const metrics = {};\n  for (const part of v.split(\'/\').slice(1)) {\n    const [code, value] = part.split(\':\');\n    metrics[code] = value;\n  }\n  return metrics;\n}\n\nfunction remote(v) {\n  return readVector(v).AV === \'N\';\n}\n\nconsole.log(readVector(board), remote(board));\n',
          after: 'Vulnerability tools parse vectors exactly like this to sort thousands of findings: remote ones first.',
        },
      },
      { say: 'Context changes urgency. A high flaw on a test server with fake data may matter less than a medium one on the system that holds every patient record.' },
      {
        lab: {
          title: 'Scoring the findings board',
          at: 2,
          intro: 'Over to the watch wall. Zeke has three findings from the practice test on the board. Score and rank them with the client’s context.',
          steps: [
            {
              do: 'Read finding A',
              see: 'Outdated web server on a staging machine with only fake data, reachable from inside the office only. Base CVSS 7.5.',
            },
            {
              do: 'Read finding B',
              see: 'Any signed-in customer can change another customer’s order. Production shop, real customers. Base CVSS 6.5.',
            },
            {
              do: 'Read finding C',
              see: 'An error page names the web framework and its version. No data exposed. Base CVSS 5.3.',
            },
            {
              do: 'Rank them for the client',
              ask: 'Which should come first in the report?',
              replies: ['A: it has the highest base score', 'B: it hits real customers on the live shop', 'C: it is easiest to fix'],
              right: 1,
              why: 'The base score is a start, not the answer. B is reachable by any customer and harms real people. Say in the report why you ranked it above its number.',
            },
          ],
          record: 'In your own words: why might a 6.5 come before a 7.5 in a report?',
          after: 'Explain your ranking in one line each. Clients trust a score they can follow.',
        },
      },
      {
        check: {
          ask: 'In a CVSS 3.1 vector, what does PR:N mean?',
          replies: ['No privileges are needed: an attacker need not be signed in', 'The flaw is not real', 'Physical access is required', 'No harm to privacy'],
          right: 0,
          why: 'PR is Privileges Required: N none, L low, H high. A flaw with PR:N can be used by anyone who can reach it, which pushes the score up.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes test notes and evidence trustworthy, and how should context change a score?',
          look: ['time', 'command', 'evidence', 'context'],
          model: 'Notes need the time, source, target, exact command and result, saved as you go, with evidence that lets another person repeat it and no more real data than proof needs. The base score is a start; what the system holds and who can reach it can raise or lower its urgency.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit we go on the job: a real client, a scoping call, and a contract with a price.' },
    ],
    recap: [
      'Log as you go: when, from, to, what, result. Save the files the log points to.',
      'Evidence lets another person repeat and see it. Take no more real data than proof needs, and store it encrypted.',
      'A CVSS vector says how a flaw is reached and what it harms. Use the FIRST.org calculator for the number.',
      'Rank by risk in the client’s context, and say in one line why you ranked a finding above or below its base score.',
    ],
    words: [
      { term: 'evidence', means: 'saved requests, replies, files and screenshots that let someone else see a finding' },
      { term: 'CVSS vector', means: 'the short codes behind a CVSS score, such as AV:N/AC:L' },
      { term: 'attack vector', means: 'how an attacker reaches the flaw: network, adjacent, local or physical' },
      { term: 'base score', means: 'the CVSS score from the flaw alone, before the client’s context' },
      { term: 'chain of custody', means: 'a record of who handled evidence, when, and how it was kept' },
    ],
    homework: {
      deed: 'Score two real CVEs with the FIRST.org calculator and explain them',
      how: 'Pick two CVEs from the NVD (nvd.nist.gov), for example one you found in your lesson 2 or 5 scan. Copy each one’s CVSS 3.1 vector, enter it in the FIRST.org calculator, and write one line per metric saying what it means for that flaw. Then write one sentence on how the risk would change on a laptop that never leaves your home.',
      link: 'https://www.first.org/cvss/calculator/3.1',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cyb301-9',
    title: 'On the Job: The Scoping Call and the Statement of Work',
    minutes: 13,
    goals: [
      'Run a scoping call with a real client and ask the questions that set the test',
      'Estimate the days a test needs and turn them into a statement of work',
      'Spot the legal and data issues a client’s industry brings',
    ],
    steps: [
      {
        say: 'This unit is the job as it is done for pay, a client a lesson. Today’s: Harbor Dental, a clinic with twelve staff, two offices and patient records.',
        board: {
          title: 'CYB 301 · Lesson 9: The scoping call',
          lines: [
            'The client: Harbor Dental, 12 staff, 2 offices',
            'Questions that set the scope',
            'Days, price and the statement of work',
            'Patient data and the law',
          ],
        },
      },
      { say: 'The office manager emails: “Our insurer says we need a penetration test. What does that cost?”' },
      { say: 'Most tests start like this, with a requirement, not a plan. Your first job is to turn the requirement into a scope.' },
      { say: 'You do not quote a price from that email. You book a 30-minute scoping call, because the price depends on exactly what is tested.' },
      {
        say: 'These are the questions a scoping call must answer. Write the answers down; they become the statement of work.',
        board: {
          title: 'Scoping questions',
          lines: [
            'Why now? An insurer, an audit, a worry, a breach?',
            'What: public addresses, the website, Wi-Fi, inside network?',
            'Who owns each piece? Hosted? Third parties?',
            'When may we test, and who do we call?',
            'Who signs, and do they have the authority?',
          ],
        },
      },
      { say: 'The “why” matters. An insurer may require a test of internet-facing systems only. A worry about a former employee points inside instead.' },
      {
        check: {
          ask: 'The office manager wants the test, but the clinic is owned by two dentists. Who should sign the authorization?',
          replies: ['The office manager, since she asked', 'An owner, or someone the owners have given that authority in writing', 'You, as the tester', 'The insurer'],
          right: 1,
          why: 'Authorization must come from someone with the power to give it. If the manager signs, get written proof the owners gave her that power.',
        },
      },
      {
        say: 'A dental clinic holds patient health records, so U.S. HIPAA rules apply. That changes how you handle anything you might see.',
        board: {
          title: 'Health data on a test',
          lines: [
            'HIPAA covers patient health information in the U.S.',
            'A tester who may see it often signs a BAA',
            'Plan to prove access without opening records',
            'Stop and call if patient data turns up where it should not',
          ],
        },
      },
      { say: 'Other industries bring their own rules: card data brings PCI DSS, which itself requires regular penetration tests. Ask what rules apply on every call.' },
      { say: 'The practice management software is hosted by its vendor. That system is out of scope unless the vendor agrees in writing.' },
      { say: 'BAA means business associate agreement: a contract that binds you to protect any patient data you meet, as the clinic must.' },
      {
        lab: {
          title: 'The scoping call',
          at: 0,
          intro: 'Sit at the demonstration table. The phone is on speaker: the Harbor Dental office manager is on the line. Ask your questions.',
          steps: [
            {
              do: 'Ask why now',
              see: '“Our cyber insurance renews in two months. The form asks if we have had an external penetration test this year.”',
            },
            {
              do: 'Ask what is on the internet',
              see: '“Our website, hosted by a web company. Remote access for the dentists to work from home. Email is Microsoft 365.” She reads you six public IP addresses from the IT provider’s sheet.',
            },
            {
              do: 'Decide the scope',
              ask: 'What should the proposal put in scope?',
              replies: ['The six public addresses and remote access, with permission for the website from its host', 'Everything, including Microsoft’s servers', 'Only the website'],
              right: 0,
              why: 'That meets the insurer’s need. The hosted website needs its host’s rules checked. Microsoft 365 is Microsoft’s, tested only under Microsoft’s published rules.',
            },
            {
              do: 'Ask about the window and contacts',
              see: '“After 6 p.m. on weekdays. Call our IT provider, Dana, at any hour. The owners are Dr. Lee and Dr. Ortiz; Dr. Lee will sign.”',
            },
          ],
          record: 'In your own words: write the scope you would propose for Harbor Dental in three lines.',
          after: 'Twenty minutes on the phone, and you can write a proposal they can say yes to.',
        },
      },
      {
        say: 'Now the price. Testers estimate in days: testing days for each part, plus days for the report. The day rate times the days is the quote.',
        board: {
          title: 'Building the quote',
          lines: [
            'Testing days for each part in scope',
            'Report and readout days: often a third',
            'Day rate × days = the price',
            'A retest priced separately, or included',
            'Write the assumptions down',
          ],
        },
      },
      {
        solve: {
          title: 'How many days to quote?',
          prompt: 'Your firm estimates half a day for each public IP address, 2 days for the remote access portal, and 1.5 days for the report and readout. Harbor Dental has 6 public addresses. How many days should the statement of work quote in all?',
          answer: 6.5,
          tolerance: 0.01,
          unit: 'days',
          hints: [
            'Six addresses at half a day each is 3 days.',
            '3 + 2 for the portal + 1.5 for the report.',
          ],
          solution: '6 × 0.5 = 3 days for the addresses. 3 + 2 (remote access) + 1.5 (report and readout) = 6.5 days.',
          after: 'Never leave out the report days. Writing is often a third of the work.',
        },
      },
      {
        check: {
          ask: 'Which belongs in a statement of work?',
          replies: ['The passwords you hope to crack', 'The scope, dates, days, price, deliverables and what is out of scope', 'A promise that you will find something critical', 'The names of tools you will not use'],
          right: 1,
          why: 'A statement of work sets out what is bought: scope, timing, effort, price and the report. Never promise results; a clean test is a good outcome too.',
        },
      },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write the email to the office manager after the call: what you will test, what is out of scope and why, the window, the days and what she needs to send back before you start. 90 to 180 words, in paragraphs.',
          starter: 'Hi, thanks for the call. We can do the test. Let me know.',
          tests: [
            { name: 'Between 90 and 180 words', words: [90, 180] },
            { name: 'At least two paragraphs', paragraphs: [2, null] },
            { name: 'Says what is in scope', uses: 'scope', flags: 'i' },
            { name: 'Names something out of scope', uses: 'out of scope|not (be )?(included|tested)', flags: 'i' },
            { name: 'Gives the number of days', uses: '\\b\\d+(\\.\\d+)? days\\b', flags: 'i' },
            { name: 'Asks for signed authorization', uses: 'sign', flags: 'i' },
            { name: 'No promise to find problems', lacks: 'guarantee|we will find|definitely find', flags: 'i' },
          ],
          hints: [
            'Thank her, then say in one paragraph what is in scope, what is out and why, and the window.',
            'In a second paragraph: the days, the deliverable (a report and a readout), and what she must send back: the signed authorization from Dr. Lee and the host’s permission for the website.',
          ],
          solution: 'Hi Maria,\n\nThank you for your time today. As discussed, we will test Harbor Dental’s six public IP addresses and the remote access portal, after 6 p.m. on weekdays, with Dana as our contact. The practice software and Microsoft 365 are out of scope, because other companies own them. The website is included only once its host confirms its testing rules.\n\nWe estimate 6.5 days in all, including a written report and a one-hour readout. Before we start, please send back the authorization signed by Dr. Lee and the host’s permission for the website. I will then send the final statement of work and dates.\n\nBest regards,\nSam',
          review: 'Looks for: scope in and out with reasons; the window and contact; days and deliverables; the signed authorization asked for; no promises of results; a friendly, plain tone.',
          after: 'Clear enough to forward to the owners as it is. That is the test of a good client email.',
        },
      },
      {
        note: {
          prompt: 'List scoping questions for a client in an industry you know (a school, a shop, a gym). What rules or third parties would you ask about?',
          example: 'A gym: card payments (PCI DSS), the booking app’s vendor, the door entry system.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson the papers are signed, and the test begins: an external test of a credit union’s internet edge.' },
    ],
    recap: [
      'A test starts with a scoping call: why now, what, who owns it, when, who to call, and who signs.',
      'Authorization comes from someone with the power to give it. Third-party and hosted systems need their owner’s permission.',
      'Industries bring rules: HIPAA for patient data, PCI DSS for cards. Plan to prove access without opening sensitive records.',
      'Quote in days, report included. The statement of work lists scope, dates, price and deliverables, and promises no results.',
    ],
    words: [
      { term: 'scoping call', means: 'the first meeting where the client and tester agree what will be tested' },
      { term: 'statement of work', means: 'the document setting out a job’s scope, schedule, price and deliverables' },
      { term: 'HIPAA', means: 'the U.S. law protecting patients’ health information' },
      { term: 'business associate agreement', means: 'a HIPAA contract with an outside party who may handle health data' },
      { term: 'PCI DSS', means: 'the card industry’s security standard for anyone who handles card data' },
      { term: 'external test', means: 'a test of what an organization exposes to the internet' },
    ],
    homework: {
      deed: 'Write a scoping questionnaire and a sample statement of work',
      how: 'Pick a pretend client in a field you know. Write a one-page questionnaire you would send before a scoping call (ten questions), then a half-page statement of work: scope in and out, window, contact, days with your estimate shown, deliverables and the signature line. Keep both for your portfolio.',
      link: 'https://csrc.nist.gov/pubs/sp/800/115/final',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cyb301-10',
    title: 'On the Job: An External Test for a Credit Union',
    minutes: 14,
    goals: [
      'Work an external test from scan to verified findings, inside the rules',
      'Name the internet-facing exposures found most often today',
      'Know when to stop testing and call the client at once',
    ],
    steps: [
      {
        say: 'Today’s client: Northgate Credit Union. Authorization signed, sixteen public addresses in scope, testing Saturday night. Priya in IT is on call.',
        board: {
          title: 'CYB 301 · Lesson 10: An external test',
          lines: [
            'Client: Northgate Credit Union, 16 addresses',
            'Scan, scanner, verify',
            'What is usually found on the internet edge',
            'When to stop and call',
          ],
        },
      },
      { say: 'You begin as you practiced: the ping sweep, quick ports, all ports on what answers, then versions. Every scan saved, every line logged.' },
      {
        say: 'Then a vulnerability scanner, such as Nessus or the free OpenVAS. It checks thousands of known flaws. Its list is leads to verify, not a report.',
        board: {
          title: 'The night’s plan',
          lines: [
            'Ping sweep, quick ports, all ports, versions',
            'Vulnerability scanner over what answers',
            'Verify every lead by hand',
            'Phone in the agreed criticals',
            'Log every step, with times',
          ],
        },
      },
      {
        say: 'On an external test the same handful of problems turn up again and again. Look for these first.',
        board: {
          title: 'Common external findings',
          lines: [
            'Remote desktop (3389) or SMB (445) open to the internet',
            'A VPN or firewall appliance missing security updates',
            'Admin login pages exposed, with no MFA',
            'Old TLS versions and expired certificates',
            'Forgotten servers: a test site, an old mail server',
          ],
        },
      },
      { say: 'VPN and firewall appliances matter most of all. Flaws in them have been among the most exploited of recent years.' },
      { say: 'CISA’s Known Exploited Vulnerabilities catalog lists flaws attackers are using right now. A finding on that list jumps the queue whatever its score.' },
      {
        check: {
          ask: 'The scanner finds a missing update on the VPN appliance, and the CVE is in CISA’s Known Exploited Vulnerabilities catalog. How should it be ranked?',
          replies: ['Low: it is only a missing update', 'Near the top: attackers are known to be using it', 'Leave it out: the scanner may be wrong', 'Medium, by default'],
          right: 1,
          why: 'Verify the version first. If it holds, active exploitation in the wild makes it urgent, and many clients will want to hear about it before the report.',
        },
      },
      { say: 'Some findings cannot wait for the report. Agree in the rules of engagement which ones you phone in at once. A critical exposure is usually one.' },
      { say: 'When you call, give the facts: the address, what you found, how sure you are, and what you advise. Then log the call and the time.' },
      {
        say: 'And sometimes you find that someone got there first. That changes everything.',
        board: {
          title: 'Signs someone is already in',
          lines: [
            'A file on the web server that nobody at the client made',
            'An admin account no one recognizes',
            'Outbound traffic to strange addresses',
            'Stop. Touch nothing. Call the contact now.',
            'It is now an incident, not a test',
          ],
        },
      },
      {
        lab: {
          title: 'Saturday night at the watch wall',
          at: 2,
          intro: 'Come to the watch wall. It is 11 p.m. on test night. Zeke has the scan results and the scanner’s list up for Northgate.',
          steps: [
            {
              do: 'Read the open ports',
              see: 'Sixteen addresses: 11 answer. Port 443 on the VPN, 443 and 80 on the website, 25 on mail, and 3389 open on 203.0.113.9, a server named FS02.',
            },
            {
              do: 'Check the VPN version',
              see: 'The login page and the scanner agree: the appliance is several updates behind, on a version with a CVE in the Known Exploited catalog.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'The rules say to phone in criticals. What now?',
              replies: ['Try the exploit to be sure, then call', 'Call Priya now with the version and the CVE; log the call', 'Wait for the report next week'],
              right: 1,
              why: 'The version is confirmed and the flaw is being used in the wild. Proving it further adds risk; telling the client tonight lets them patch.',
            },
            {
              do: 'Browse the website’s uploads folder',
              see: 'Directory listing is on. A file named cmd.aspx sits there, dated three weeks ago. Priya says no one at Northgate made it.',
            },
            {
              do: 'Choose your next step',
              ask: 'What do you do about cmd.aspx?',
              replies: ['Open it to see what it does', 'Stop testing that server, touch nothing, and tell Priya it may be an intruder’s', 'Delete it to help them'],
              right: 1,
              why: 'It may be an attacker’s web shell. Opening or deleting it alters evidence. Stop, log the time, and hand it to the client’s incident response.',
            },
          ],
          record: 'In your own words: why is deleting a suspicious file the wrong way to help?',
          after: 'Two phone calls tonight may matter more than the whole report. That is the job.',
        },
      },
      { say: 'Next morning you write up the night: each call, each finding verified, each lead set aside with the reason.' },
      { say: 'Back to the scan rows. On sixteen addresses you can spot risky services by eye. On a thousand, you write a few lines.' },
      {
        code: {
          title: 'Flag services that should not face the internet',
          kind: 'js',
          prompt: 'Write `exposed(table, risky)`. `table` is a host table like the one you built in lesson 5: each address to its array of open port numbers. `risky` maps a port number to a name, for ports that should not be open to the internet.\n\nReturn an array of strings, one for each risky open port, written `address port name` (for example `"203.0.113.9 3389 remote desktop"`), host by host in the table’s order and port by port in each host’s order.',
          starter: 'const table = {\n  \'203.0.113.2\': [443],\n  \'203.0.113.4\': [25, 443],\n  \'203.0.113.9\': [80, 3389],\n  \'203.0.113.12\': [445, 22],\n};\nconst risky = { 23: \'telnet\', 445: \'SMB\', 3306: \'MySQL\', 3389: \'remote desktop\' };\n\nfunction exposed(table, risky) {\n  const out = [];\n  // For each host, for each port: is it risky?\n  return out;\n}\n\nconsole.log(exposed(table, risky));\n',
          tests: [
            { name: 'Northgate’s table gives two risky services', run: 'exposed(table, risky)', expect: ['203.0.113.9 3389 remote desktop', '203.0.113.12 445 SMB'] },
            { name: 'A safe table gives none', run: 'exposed({ "198.51.100.1": [443] }, risky)', expect: [] },
            { name: 'Several on one host, in order', run: 'exposed({ "198.51.100.7": [3306, 80, 23] }, risky)', expect: ['198.51.100.7 3306 MySQL', '198.51.100.7 23 telnet'] },
          ],
          hints: [
            'Loop over hosts with `for (const [ip, ports] of Object.entries(table))`, then `for (const port of ports)`.',
            'A port is risky when `risky[port]` is set.',
            'Then `out.push(`${ip} ${port} ${risky[port]}`);`',
          ],
          solution: 'const table = {\n  \'203.0.113.2\': [443],\n  \'203.0.113.4\': [25, 443],\n  \'203.0.113.9\': [80, 3389],\n  \'203.0.113.12\': [445, 22],\n};\nconst risky = { 23: \'telnet\', 445: \'SMB\', 3306: \'MySQL\', 3389: \'remote desktop\' };\n\nfunction exposed(table, risky) {\n  const out = [];\n  for (const [ip, ports] of Object.entries(table)) {\n    for (const port of ports) {\n      if (risky[port]) out.push(`${ip} ${port} ${risky[port]}`);\n    }\n  }\n  return out;\n}\n\nconsole.log(exposed(table, risky));\n',
          after: 'Remote desktop and file sharing on the open internet are two of the most common ways ransomware gangs get in. Finding them is a real service.',
        },
      },
      {
        check: {
          ask: 'You find a file on the client’s server that looks like an attacker’s tool. What is right?',
          replies: ['Delete it so the client is safe', 'Run it to see what it does', 'Stop, change nothing, log the time and call the contact', 'Finish your other scans first'],
          right: 2,
          why: 'Signs of a real intruder turn a test into an incident. Changing anything can destroy evidence the responders need. The rules of engagement say stop and call.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do with a scanner’s list on an external test, and which findings do you phone in at once?',
          look: ['verify', 'scanner', 'critical', 'call'],
          model: 'The scanner’s list is leads: I verify each one before it goes in the report. Criticals agreed in the rules, flaws known to be exploited, and any sign of a real intruder I phone in to the contact straight away, and log the call.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, a different client and a different kind of test: a startup’s web application, tested with its own accounts and roles.' },
    ],
    recap: [
      'An external test follows the practiced stages, then a vulnerability scanner, then verification of every lead.',
      'Common finds: remote desktop or SMB open to the internet, unpatched VPN or firewall appliances, exposed admin pages, old TLS.',
      'Flaws in CISA’s Known Exploited Vulnerabilities catalog jump the queue. Agree which findings you phone in at once.',
      'Signs of a real intruder end the test on that system: touch nothing, log the time, call the contact.',
    ],
    words: [
      { term: 'vulnerability scanner', means: 'a tool, such as Nessus or OpenVAS, that checks systems for known flaws' },
      { term: 'KEV catalog', means: 'CISA’s list of Known Exploited Vulnerabilities, flaws attackers are using' },
      { term: 'web shell', means: 'a file an attacker puts on a web server to run commands through it' },
      { term: 'attack surface', means: 'everything an organization exposes that an attacker could try' },
      { term: 'incident', means: 'a real security event that needs a response, not a test' },
    ],
    homework: {
      deed: 'Check three of your own internet-facing exposures and read the KEV catalog',
      how: 'Open CISA’s Known Exploited Vulnerabilities catalog and find one entry for a product you or your family use (a router, a browser, a phone). Write what it is and whether your device is updated. Then check your own router’s admin page: is remote management off, and is its firmware current? Note what you found and changed. Only your own devices.',
      link: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cyb301-11',
    title: 'On the Job: Testing a Startup’s Web Application',
    minutes: 14,
    goals: [
      'Plan a web application test with roles, test accounts and a checklist',
      'Use the OWASP testing guide to cover the app, not just the parts you like',
      'Tell a developer about a serious finding mid-test, clearly and calmly',
    ],
    steps: [
      {
        say: 'Today’s client: Lumen, a twelve-person startup whose app lets schools book tutors. Before a big school district signs, they want a web app test.',
        board: {
          title: 'CYB 301 · Lesson 11: A web app test',
          lines: [
            'Client: Lumen, a tutoring app',
            'Staging, roles and test accounts',
            'A checklist: the OWASP testing guide',
            'Telling a developer mid-test',
          ],
        },
      },
      { say: 'A web app test is usually grey box. The client gives you accounts for each role, and you test from each seat as a real user would.' },
      {
        say: 'Ask for these before day one. A test that waits for accounts on day two loses a day the client paid for.',
        board: {
          title: 'What to ask the client for',
          lines: [
            'Which environment: staging, or production with care?',
            'Two test accounts per role: student, tutor, school admin',
            'Any API documentation',
            'Which actions send real email, texts or payments',
            'A developer to contact during the test',
          ],
        },
      },
      { say: 'Staging is a copy of the app for testing. It is safer, but it must truly match production, or your findings may not hold.' },
      {
        check: {
          ask: 'Why ask which actions send real emails or payments?',
          replies: ['To skip testing them entirely', 'So your test does not message real people or move real money by accident', 'To make the test faster', 'Because the law forbids testing email'],
          right: 1,
          why: 'A test that sends a thousand password-reset emails to real schools does real harm. You test such features carefully, often with the client’s help.',
        },
      },
      { say: 'Testers do not trust memory to cover an app. They work from a checklist. The common free one is the OWASP Web Security Testing Guide.' },
      {
        say: 'Its main areas, in roughly the order a tester walks them. Each has numbered tests you tick off in your notes.',
        board: {
          title: 'OWASP WSTG areas (some)',
          lines: [
            'Information gathering and configuration',
            'Identity, sign-in and sessions',
            'Authorization: who may do what',
            'Input handling: injection, cross-site scripting',
            'Business logic: the app’s own rules',
          ],
        },
      },
      {
        say: 'Business logic flaws are where people beat scanners. No tool knows a student should not book a tutor for a negative number of hours.',
        board: {
          title: 'Business logic: ask “should this be allowed?”',
          lines: [
            'A negative number of hours',
            'A booking in the past',
            'A student approving their own refund',
            'Skipping a step in a sign-up flow',
          ],
        },
      },
      { say: 'For setting a bar rather than testing, OWASP also publishes the ASVS, a list of requirements. Mature clients ask you to test against a level of it.' },
      {
        lab: {
          title: 'Three roles, one app',
          at: 0,
          intro: 'At the demonstration table Lumen’s staging site is open in three browsers: a student, a tutor and a school admin, all test accounts.',
          steps: [
            {
              do: 'As the student, open your bookings',
              see: 'GET /api/bookings?school=17 returns your school’s bookings: yours, with tutor names and times.',
            },
            {
              do: 'As the student, try another school',
              see: 'GET /api/bookings?school=18 returns another school’s bookings: children’s first names, tutors, times. Both schools are test data in staging.',
            },
            {
              do: 'Weigh it',
              ask: 'In production this would expose real children’s bookings. How serious is it?',
              replies: ['Low: only first names', 'High or critical: any user can read every school’s data about minors', 'Not a finding: it is staging'],
              right: 1,
              why: 'It is broken access control across schools, and the data is about children. Staging proves it; the same code runs in production.',
            },
            {
              do: 'Check production is the same code',
              see: 'The developer, Omar, confirms staging runs this week’s production release.',
            },
          ],
          record: 'In your own words: how did you prove this without touching any real child’s data?',
          after: 'Test data, test accounts, staging, and confirmation it matches production. Clean proof.',
        },
      },
      { say: 'A flaw this serious is phoned in, not saved for the report. You message Omar the same hour: what, where, how to repeat it, and that you will retest.' },
      { say: 'Keep it calm and factual. Developers are not the enemy. Most are glad to hear it from you rather than from a news story.' },
      { say: 'Long tests have logs of thousands of requests. A few lines of code can sweep them for the pattern you just found by hand.' },
      {
        code: {
          title: 'Sweep the log for cross-school reads',
          kind: 'js',
          prompt: 'Each entry in `log` is an object: `{ user, userSchool, school, status }` — who asked, their own school, the school whose bookings they asked for, and the reply’s status.\n\nWrite `crossReads(log)`: it returns the entries where the user asked for a school that is not their own AND the reply status was 200. Keep the log’s order.',
          starter: 'const log = [\n  { user: \'stu1\', userSchool: 17, school: 17, status: 200 },\n  { user: \'stu1\', userSchool: 17, school: 18, status: 200 },\n  { user: \'tut4\', userSchool: 18, school: 17, status: 403 },\n  { user: \'adm2\', userSchool: 18, school: 18, status: 200 },\n  { user: \'stu9\', userSchool: 19, school: 17, status: 200 },\n];\n\nfunction crossReads(log) {\n  return [];\n}\n\nconsole.log(crossReads(log));\n',
          tests: [
            { name: 'Two cross-school reads in the sample', run: 'crossReads(log).map((e) => e.user)', expect: ['stu1', 'stu9'] },
            { name: 'Whole entries are returned', run: 'crossReads(log)[0]', expect: { user: 'stu1', userSchool: 17, school: 18, status: 200 } },
            { name: 'Refused requests are not findings', run: 'crossReads([{ user: "a", userSchool: 1, school: 2, status: 403 }])', expect: [] },
            { name: 'Own-school reads are fine', run: 'crossReads([{ user: "a", userSchool: 1, school: 1, status: 200 }])', expect: [] },
          ],
          hints: [
            'Arrays have `filter`: `log.filter((e) => …)` keeps the entries for which the test is true.',
            'Two conditions: `e.school !== e.userSchool` and `e.status === 200`.',
            '`return log.filter((e) => e.school !== e.userSchool && e.status === 200);`',
          ],
          solution: 'const log = [\n  { user: \'stu1\', userSchool: 17, school: 17, status: 200 },\n  { user: \'stu1\', userSchool: 17, school: 18, status: 200 },\n  { user: \'tut4\', userSchool: 18, school: 17, status: 403 },\n  { user: \'adm2\', userSchool: 18, school: 18, status: 200 },\n  { user: \'stu9\', userSchool: 19, school: 17, status: 200 },\n];\n\nfunction crossReads(log) {\n  return log.filter((e) => e.school !== e.userSchool && e.status === 200);\n}\n\nconsole.log(crossReads(log));\n',
          after: 'Give the client this filter too. Run on their production logs, it tells them whether anyone used the flaw before you found it.',
        },
      },
      {
        check: {
          ask: 'What is the main value of working from the OWASP Web Security Testing Guide?',
          replies: ['It finds every flaw automatically', 'It makes sure you cover every area of the app, not only the ones you enjoy', 'It replaces the rules of engagement', 'It is required by law'],
          right: 1,
          why: 'A checklist gives coverage and lets the client see what was tested. It is a guide for a person, not a scanner, and it adds to the rules, never replaces them.',
        },
      },
      {
        note: {
          prompt: 'Write the short message you would send Omar about the cross-school flaw: what, where, how to repeat it, and the next step.',
          example: 'Omar, high-severity finding: GET /api/bookings?school= returns any school’s bookings to any student. Steps attached. Can we retest after the fix?',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson ends the unit: the readout meeting, the retest, and what to do when you find a flaw in something nobody hired you to test.' },
    ],
    recap: [
      'Web app tests are usually grey box: test accounts for each role, ideally on a staging copy that matches production.',
      'Ask early about real emails, texts and payments, and for a developer to contact.',
      'Work from the OWASP Web Security Testing Guide for coverage. Business logic flaws need a person, not a scanner.',
      'Phone in serious findings the same day, calmly and with steps to repeat them.',
    ],
    words: [
      { term: 'staging', means: 'a copy of an application kept for testing, separate from the live one' },
      { term: 'production', means: 'the live system real users use' },
      { term: 'WSTG', means: 'the OWASP Web Security Testing Guide, a free checklist for web tests' },
      { term: 'ASVS', means: 'OWASP’s Application Security Verification Standard, a list of security requirements' },
      { term: 'business logic flaw', means: 'a flaw in the app’s own rules, such as a negative price being allowed' },
    ],
    homework: {
      deed: 'Walk one OWASP WSTG section against a practice app and log it',
      how: 'Run OWASP Juice Shop on your own computer (it is built to be attacked; see its page for one Docker or Node command, and keep it local). Read one section of the OWASP Web Security Testing Guide, such as session management. Try three of its tests on Juice Shop and log each: test ID, what you did, what happened. Only Juice Shop.',
      link: 'https://owasp.org/www-project-web-security-testing-guide/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cyb301-12',
    title: 'On the Job: The Readout, the Retest and Disclosure',
    minutes: 13,
    goals: [
      'Lead a readout meeting with a client’s managers and technical staff',
      'Run a retest and report what is fixed and what is not',
      'Report a flaw you find outside a contract the right way: coordinated disclosure',
    ],
    steps: [
      {
        say: 'The test is done and the report is written. Now the part clients remember: the readout, where you tell them face to face what you found.',
        board: {
          title: 'CYB 301 · Lesson 12: Readout and disclosure',
          lines: [
            'The readout meeting',
            'The retest letter',
            'Ethics after the contract',
            'Coordinated disclosure and bug bounties',
          ],
        },
      },
      { say: 'At Northgate the room holds the CEO, the head of operations and Priya from IT. They want three different things from the same hour.' },
      {
        say: 'A good readout is in this order. Leaders first, then the technical detail for those who will fix it.',
        board: {
          title: 'A readout in one hour',
          lines: [
            '5 min: scope and what we did',
            '10 min: overall picture, in business words',
            '20 min: top findings, why they matter, the fix',
            '15 min: questions, and who fixes what by when',
            '10 min: retest plan',
          ],
        },
      },
      { say: 'Use business words. Not “CVE with CVSS 9.8 on the edge device”, but “criminals are using this flaw right now; patch it this week.”' },
      { say: 'Say what went well too. “Priya answered our 11 p.m. call in two minutes and patched by Monday” tells them what to keep doing.' },
      {
        check: {
          ask: 'The CEO asks, “So are we secure now?” What is the honest answer?',
          replies: ['Yes, completely', 'No test can promise that; here is what we tested and found, and what the fixes will change', 'No, you will surely be breached', 'That is confidential'],
          right: 1,
          why: 'A test is a snapshot of a scope at a time. Be honest about its limits, and point to the fixes and a regular testing rhythm.',
        },
      },
      { say: 'After the fixes, the retest. You repeat each finding’s steps exactly and mark it fixed, partly fixed or not fixed, with fresh evidence.' },
      { say: 'Clients often need a short retest letter for an insurer. It says what was retested, when, and the result, and claims nothing beyond that.' },
      {
        lab: {
          title: 'The retest',
          at: 1,
          intro: 'Come to the network bench. Anneke has set up Northgate’s fixed systems in the practice range. Repeat three findings and mark each one.',
          steps: [
            {
              do: 'Retest the VPN version',
              see: 'The login page now shows the current release. The scanner no longer flags the KEV-listed CVE.',
            },
            {
              do: 'Retest remote desktop on FS02',
              see: 'Port 3389 is now filtered from the internet. Priya says staff use it only through the VPN with MFA.',
            },
            {
              do: 'Retest the website’s old TLS',
              see: 'TLS 1.0 is turned off on the main site. The old test site, test.example.com, still offers it.',
            },
            {
              do: 'Mark the last one',
              ask: 'How do you mark the TLS finding?',
              replies: ['Fixed: the main site is done', 'Partly fixed: the main site is fixed, the test site still offers TLS 1.0', 'Not fixed'],
              right: 1,
              why: 'Report exactly what you saw. “Partly fixed” with the remaining host named lets them finish the job.',
            },
          ],
          record: 'In your own words: why should a retest letter claim nothing beyond what was retested?',
          after: 'Two fixed, one partly. Precise, and fair to the people who did the work.',
        },
      },
      {
        say: 'The contract ends, but your duties do not. These hold after every job.',
        board: {
          title: 'After the contract',
          lines: [
            'Client findings stay confidential, for good',
            'Delete or return their data as agreed, and say so',
            'Never reuse access, accounts or knowledge for yourself',
            'No “war stories” that identify a client',
          ],
        },
      },
      { say: 'Now a different case. While booking concert tickets you notice the site shows other people’s orders. Nobody hired you. What now?' },
      { say: 'Stop. Do not dig further to “confirm”: you have no permission. Write down what you saw, and report it to the company through the right door.' },
      {
        say: 'The right door is coordinated vulnerability disclosure: you tell the owner privately, give them time to fix it, and only then is it made public.',
        board: {
          title: 'Coordinated disclosure',
          lines: [
            'Look for a security.txt file or a disclosure policy',
            'Report privately: what, where, how you came across it',
            'Allow time to fix; 90 days is a common norm',
            'Bug bounty programs: follow their posted rules exactly',
            'No policy? A national CERT can help pass it on',
          ],
        },
      },
      { say: 'A security.txt file sits at /.well-known/security.txt on many sites and says where to report.' },
      { say: 'Bug bounty platforms such as HackerOne and Bugcrowd post each program’s rules: what you may test, how, and what they pay.' },
      { say: 'In 2022 the U.S. Justice Department said it would not charge good-faith security research under the federal hacking law.' },
      { say: 'That is not a shield from everything. State laws, other countries’ laws and lawsuits remain. Stay inside written rules.' },
      {
        check: {
          ask: 'You notice by accident that a shop’s site shows other people’s orders. What is right?',
          replies: ['Download a few orders as proof', 'Post it on social media to warn people', 'Stop, note what you saw, and report it privately through the company’s disclosure channel', 'Test the rest of the site to see how bad it is'],
          right: 2,
          why: 'Without permission, every further step is risky for you and for the people in those orders. Private, coordinated disclosure gets it fixed.',
        },
      },
      {
        code: {
          title: 'The executive summary email',
          kind: 'write',
          prompt: 'Write the email to Northgate’s CEO that goes with the report: the overall picture in plain words, the top two findings and what fixing them changes, what went well, and the retest. 100 to 200 words, no jargon.',
          starter: 'Attached is the report. There were several CVEs with high CVSS on the edge and an RDP exposure. Please remediate.',
          tests: [
            { name: 'Between 100 and 200 words', words: [100, 200] },
            { name: 'At least three paragraphs', paragraphs: [3, null] },
            { name: 'Mentions the retest', uses: 'retest', flags: 'i' },
            { name: 'Says something that went well', uses: 'well|good|strong|quickly|credit', flags: 'i' },
            { name: 'No jargon: CVE, CVSS, RDP or remediate', lacks: '\\b(CVE|CVSS|RDP|remediate)\\b' },
            { name: 'No promise of total safety', lacks: 'completely secure|fully secure|totally safe|guarantee', flags: 'i' },
          ],
          hints: [
            'Open with one paragraph on the overall picture: what was tested, and the headline.',
            'Then the top two findings in business words and the fix for each, a line on what went well, and the date of the retest.',
          ],
          solution: 'Dear Ms. Grant,\n\nThank you for having us test Northgate’s internet-facing systems last weekend. Overall, your defenses are in reasonable shape, with two serious gaps that should be closed this month.\n\nFirst, your VPN device was missing an update for a flaw criminals are actively using. Installing it closes the most likely way in. Second, one file server could be reached from the internet by remote control. Limiting it to staff on the VPN, with a second sign-in step, removes that door.\n\nYour IT team responded quickly when we called on the night of the test, and your email system held up well. We will retest after the fixes and send a short letter you can share with your insurer.\n\nKind regards,\nSam Rivera',
          review: 'Looks for: a plain-words headline; each top finding as business risk with its fix; credit where due; the retest; no jargon and no promise of total security.',
          after: 'A CEO can read that in a minute and know exactly what to approve.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is coordinated disclosure, and why not post a flaw publicly straight away?',
          look: ['privately', 'owner', 'time', 'fix'],
          model: 'Coordinated disclosure means telling the owner privately, giving them time to fix it, and going public only after. Posting at once hands the flaw to attackers before anyone can fix it, and puts the affected people at risk.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, a test of a lab you build and own, carried from plan to portfolio.' },
    ],
    recap: [
      'A readout puts the business picture first, then the top findings with fixes, owners and dates, then the retest plan.',
      'A retest repeats each finding’s steps and marks it fixed, partly fixed or not fixed, with fresh evidence.',
      'After the contract: confidentiality, data returned or deleted as agreed, and no reuse of access.',
      'A flaw found outside a contract: stop, note it, report privately (security.txt, a bug bounty’s rules), and give time to fix.',
    ],
    words: [
      { term: 'readout', means: 'the meeting where a tester presents findings to the client' },
      { term: 'retest letter', means: 'a short letter confirming which findings were fixed when retested' },
      { term: 'coordinated disclosure', means: 'telling an owner of a flaw privately and giving time to fix it before going public' },
      { term: 'security.txt', means: 'a file at /.well-known/security.txt saying where to report security issues' },
      { term: 'bug bounty', means: 'a program that pays outsiders for reporting flaws, under posted rules' },
    ],
    homework: {
      deed: 'Read a real bug bounty policy and summarize its rules in one page',
      how: 'Pick a public bug bounty or disclosure program on HackerOne or Bugcrowd, or a company’s own policy. Write one page: what is in scope, what is out, banned testing methods, how to report, how long they ask you to wait before disclosing, and any safe-harbor promise. Then find one site’s /.well-known/security.txt and note what it says. Reading only; test nothing.',
      link: 'https://securitytxt.org/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One project through four lessons: a scoped test of OWASP Juice Shop in his
  // own lab, bound to 127.0.0.1 — plan it, test it, check it, show it.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cyb301-13',
    title: 'Your Project, Step 1: Plan a Test of Your Own Lab',
    minutes: 13,
    goals: [
      'Choose a practice target you own and set it up so it touches no one else',
      'Write rules of engagement and a test plan for your own lab',
      'Set a timebox and what “done” means for the project',
    ],
    steps: [
      {
        say: 'For four lessons you carry one real project: a full penetration test of a practice lab you build and own, from plan to a report you can show.',
        board: {
          title: 'CYB 301 · Lesson 13: Plan the project',
          lines: [
            'The project: test your own practice lab',
            'Step 1 plan · 2 test · 3 check and improve · 4 show',
            'The target: OWASP Juice Shop, on your machine',
            'Your rules, your scope, your test plan',
          ],
        },
      },
      { say: 'You need a target that is yours and built to be attacked. The best start is OWASP Juice Shop: a deliberately insecure web shop, free and open source.' },
      { say: 'It runs on your own computer in Docker, free for personal use. It is full of this class’s flaws: injection, broken access control, weak passwords.' },
      { say: 'Other good targets exist, such as DVWA or PortSwigger’s labs. Juice Shop is best here because it is modern, free and runs in one command.' },
      {
        say: 'The first rule of a home lab: it must touch no one else. Set it up so it is reachable only from your own machine.',
        board: {
          title: 'Keep the lab to yourself',
          lines: [
            'Run it on your own computer, nowhere else',
            'Bind it to 127.0.0.1, so only your machine can reach it',
            'Never put a vulnerable app on the open internet',
            'Virtual machines: host-only networking',
            'Shut it down when you are done',
          ],
        },
      },
      { say: 'With Docker, “-p 127.0.0.1:3000:3000” in the run command keeps it local. Its page shows the full command. Then it is at localhost:3000.' },
      {
        check: {
          ask: 'Why bind Juice Shop to 127.0.0.1 instead of every network address?',
          replies: ['It runs faster', 'Only your own machine can reach it, so no one else on your network can attack it', 'Docker needs it', 'It hides it from your browser'],
          right: 1,
          why: 'A deliberately vulnerable app open to your network is a gift to anyone on it. Bound to 127.0.0.1, only your own computer can reach it.',
        },
      },
      { say: 'Even for your own lab, write rules of engagement. It is practice for the real thing, and it makes your report look like a professional’s.' },
      {
        say: 'Your plan has five parts. Keep it to one page.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Scope: http://localhost:3000 only',
            'Rules: no other hosts, no internet-facing setup',
            'Method: the OWASP WSTG areas you will cover',
            'Tools: browser, Burp Suite or ZAP, nmap, notes file',
            'Timebox and done: dates, and what the report holds',
          ],
        },
      },
      { say: 'Choose four WSTG areas, not all of them. Information gathering, authentication, authorization and input handling make a strong first project.' },
      {
        check: {
          ask: 'Which is a good definition of “done” for this project?',
          replies: ['“When I have hacked it”', '“A report with at least three verified findings, each with evidence, a score and a fix”', '“When I get bored”', '“When every challenge is solved”'],
          right: 1,
          why: 'Done must be something you can check. A report with a set number of verified findings is; “hacked it” never ends, and every challenge would take months.',
        },
      },
      {
        say: 'Set a timebox. Real tests are timeboxed, and so is yours.',
        board: {
          title: 'Four sittings',
          lines: [
            'This lesson: build the lab, write the plan',
            'Next: two testing sittings of about 20 minutes',
            'Then: one sitting to check and improve',
            'Last: one sitting to finish and show',
          ],
        },
      },
      {
        lab: {
          title: 'Build the lab safely',
          at: 1,
          intro: 'Come to the network bench. Anneke has a laptop ready to host the lab. Make the choices that keep it to itself.',
          steps: [
            {
              do: 'Read the two run commands',
              see: 'One maps the port as -p 3000:3000. The other as -p 127.0.0.1:3000:3000.',
            },
            {
              do: 'Pick the safe one',
              ask: 'The laptop is on the café’s shared Wi-Fi. Which command?',
              replies: ['-p 3000:3000', '-p 127.0.0.1:3000:3000', 'Either; it is only a game'],
              right: 1,
              why: 'Without the 127.0.0.1, anyone on the café Wi-Fi could reach a deliberately vulnerable shop on this laptop.',
            },
            {
              do: 'Start it and open the page',
              see: 'localhost:3000 shows the Juice Shop’s front page. From Anneke’s phone on the same Wi-Fi, the address does not load. Good.',
            },
            {
              do: 'Point the proxy at it',
              see: 'Burp Suite’s browser opens localhost:3000, and the requests appear in the proxy history. Notes file open, first line timed.',
            },
          ],
          record: 'In your own words: how did you prove the lab could be reached only from the laptop itself?',
          after: 'A lab you can trust. Every finding from here on is yours to make.',
        },
      },
      { say: 'Now write the plan itself, at your writing desk. Make “done” something you could check, not “hack it”.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your one-page plan as a short document: scope, rules, the four WSTG areas you will test, your tools, the timebox and what “done” means. 90 to 200 words.',
          starter: 'I will hack Juice Shop and see what I find.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'States the scope: localhost', uses: 'localhost|127\\.0\\.0\\.1', flags: 'i' },
            { name: 'Says what is out of scope', uses: 'out of scope|no other|nothing else', flags: 'i' },
            { name: 'Names the test areas (WSTG or the areas)', uses: 'WSTG|authori[sz]ation|authentication', flags: 'i' },
            { name: 'Names a proxy tool', uses: 'Burp|ZAP', flags: 'i' },
            { name: 'Gives a timebox', uses: '\\b(minutes|hours|sittings)\\b', flags: 'i' },
            { name: 'Says what done means: a report', uses: 'report', flags: 'i' },
          ],
          hints: [
            'Start with scope and rules: localhost:3000 only, bound to 127.0.0.1, nothing else touched.',
            'Then the four WSTG areas, your tools (Burp Suite or ZAP, nmap, a notes file), two 20-minute testing sittings, and “done”: a report of at least three verified findings.',
          ],
          solution: 'Project plan: a penetration test of OWASP Juice Shop in my own lab.\n\nScope: http://localhost:3000 only, run in Docker and bound to 127.0.0.1. Nothing else is in scope: no other devices, no other sites, and the lab is never exposed to the internet.\n\nMethod: four areas of the OWASP WSTG: information gathering, authentication, authorization and input handling. Tools: my browser, Burp Suite Community, nmap against my own machine, and a timed notes file.\n\nTimebox: two testing sittings of 20 minutes this week, one sitting to check findings and one to finish. Done means a report with an executive summary and at least three verified findings, each with evidence, a CVSS score and a fix.',
          review: 'Looks for: a local-only scope and rules; named test areas; tools; a timebox; a checkable definition of done.',
          after: 'That plan would not look out of place in a real engagement folder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do rules of engagement still matter when the only target is your own lab?',
          look: ['practice', 'scope', 'safe', 'report'],
          model: 'They keep the lab safe by stating that only localhost is in scope, they build the habit I will need with real clients, and they let my report show exactly what was tested and how.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step, done in real life: build the lab and write the plan. Next lesson, the test itself.' },
    ],
    recap: [
      'The project: a full test of OWASP Juice Shop, a deliberately insecure app, running on your own computer.',
      'Keep the lab to yourself: bind it to 127.0.0.1, never expose it, shut it down after.',
      'Write a one-page plan: scope, rules, four WSTG areas, tools, timebox, and what done means.',
      'Prove the lab is local before you start: it should not load from another device.',
    ],
    words: [
      { term: 'OWASP Juice Shop', means: 'a free, deliberately insecure web shop made for practicing security testing' },
      { term: 'home lab', means: 'practice systems you own and run yourself, set up to harm no one' },
      { term: 'localhost', means: 'your own computer, reached at the address 127.0.0.1' },
      { term: 'timebox', means: 'a fixed amount of time set aside for a piece of work' },
      { term: 'Docker', means: 'a tool that runs an app in a container, separate from the rest of your system' },
    ],
    homework: {
      deed: 'Build your Juice Shop lab bound to 127.0.0.1 and write your test plan',
      how: 'Install Docker Desktop and start OWASP Juice Shop with the command on its page, mapping the port to 127.0.0.1 only. Open localhost:3000 and check it does NOT load from your phone on the same Wi-Fi. Then write your one-page plan from today: scope, rules, four WSTG areas, tools, timebox, done. Save both a screenshot and the plan.',
      link: 'https://owasp.org/www-project-juice-shop/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cyb301-14',
    title: 'Your Project, Step 2: Run the Test and Keep the Log',
    minutes: 13,
    goals: [
      'Work through your plan’s areas in order, in timed sittings',
      'Keep a log and evidence a stranger could follow',
      'Track coverage so no planned area is left untested',
    ],
    steps: [
      {
        say: 'Today you test. You have the lab, the plan and the timebox. The work is the same as on the job: learn, find, prove with least harm, write down.',
        board: {
          title: 'CYB 301 · Lesson 14: Run the test',
          lines: [
            'Sitting 1: map the app, then sign-in',
            'Sitting 2: access control, then input',
            'Log every step; save the evidence',
            'Track coverage against the plan',
          ],
        },
      },
      { say: 'Start by mapping, as in recon. Use the shop like a customer for ten minutes with the proxy running. Every page and API call lands in its history.' },
      {
        say: 'Read the history like a map. Which paths take an ID? Which need you signed in? Which look like admin? Note each as a lead.',
        board: {
          title: 'Reading the proxy history',
          lines: [
            'Paths with an ID: /rest/basket/6',
            'Paths that need a sign-in',
            'Paths that look like admin pages',
            'Error replies that say too much',
            'Each one: a line in the leads list',
          ],
        },
      },
      {
        say: 'Juice Shop has a hidden score board that tracks its challenges. Finding it is the first challenge. Here is how to use it well.',
        board: {
          title: 'Using the score board',
          lines: [
            'Challenges have categories and star levels',
            'Start with one- and two-star ones',
            'Pick those that match your four WSTG areas',
            'A solved challenge is a lead; your finding is the write-up',
          ],
        },
      },
      { say: 'Stay with your plan. Juice Shop has over a hundred challenges. A professional finishes the planned areas before chasing the fun ones.' },
      { say: 'If you are stuck on one area for ten minutes, note what you tried and move on. Coming back later often cracks it.' },
      {
        check: {
          ask: 'Halfway through sitting 1, you find a fun challenge outside your four planned areas. What should you do?',
          replies: ['Drop the plan and chase it', 'Note it as a lead for later, and finish the planned areas first', 'Start the plan over', 'Stop the project'],
          right: 1,
          why: 'On a real job the client paid for the planned coverage. Note the lead, finish what you promised, and use spare time for it.',
        },
      },
      {
        say: 'For each thing you find, capture the same five things. You will thank yourself in step 3.',
        board: {
          title: 'For every finding, capture',
          lines: [
            'The time, and the WSTG area',
            'The request you changed, saved from the proxy',
            'The reply that proves it',
            'A screenshot with the address bar',
            'One line: what it means',
          ],
        },
      },
      { say: 'Prove with least harm even here. Show you can reach another account’s basket; you need not empty it. It is the habit that counts.' },
      { say: 'Take a short break between sittings. Fresh eyes find more, and a tired tester skips the log.' },
      {
        lab: {
          title: 'One sitting, logged',
          at: 0,
          intro: 'At the demonstration table, Juice Shop is open with the proxy. Run the first ten minutes of a sitting the way you will at home.',
          steps: [
            {
              do: 'Browse as a customer',
              see: 'The proxy history fills: /rest/products/search, /api/BasketItems, /rest/basket/6. You note the basket number as a lead.',
            },
            {
              do: 'Make a second account',
              see: 'You register two test customers of your own. Each gets a basket with its own number.',
            },
            {
              do: 'Request the other basket',
              see: 'Signed in as the first customer, you resend the basket request with the second customer’s number. Its contents come back.',
            },
            {
              do: 'Log it',
              ask: 'Which log line is best?',
              replies: ['“Baskets broken lol”', '“21:14 · Authorization · GET /rest/basket/7 as user A gave B’s basket · req_014.txt”', '“Found a bug, will remember”'],
              right: 1,
              why: 'Time, area, the exact request, the result and the evidence file. Anyone, including you next week, can repeat it.',
            },
          ],
          record: 'In your own words: write the log line for the first thing you find at home, in the same shape.',
          after: 'Ten minutes, one lead, one finding, one clean log line. That is the rhythm.',
        },
      },
      { say: 'At the end of each sitting, look at coverage: which planned areas have log entries, and which have none yet?' },
      { say: 'The gap is next sitting’s work. A few lines of code can tell you, from the log itself.' },
      {
        code: {
          title: 'Which planned areas are untested?',
          kind: 'js',
          prompt: 'Your plan lists `areas`. Your log is an array of entries `{ time, area, note }`. Write `untested(areas, log)`: it returns the planned areas with NO log entry, in the plan’s order.\n\nThen write `coverage(areas, log)`: the percentage of planned areas with at least one entry, as a whole number (use `Math.round`). Entries for areas not in the plan do not count.',
          starter: 'const areas = [\'information gathering\', \'authentication\', \'authorization\', \'input handling\'];\nconst log = [\n  { time: \'20:02\', area: \'information gathering\', note: \'mapped the API\' },\n  { time: \'20:31\', area: \'authorization\', note: \'basket of user B readable\' },\n  { time: \'20:40\', area: \'authorization\', note: \'admin page reachable?\' },\n  { time: \'20:44\', area: \'error handling\', note: \'stack trace shown\' },\n];\n\nfunction untested(areas, log) {\n  return [];\n}\n\nfunction coverage(areas, log) {\n  return 0;\n}\n\nconsole.log(untested(areas, log), coverage(areas, log));\n',
          tests: [
            { name: 'Two planned areas are still untested', run: 'untested(areas, log)', expect: ['authentication', 'input handling'] },
            { name: 'Coverage so far is 50%', run: 'coverage(areas, log)', expect: 50 },
            { name: 'An area outside the plan does not count', run: 'coverage(["a", "b", "c"], [{ area: "z" }, { area: "a" }])', expect: 33 },
            { name: 'An empty log leaves everything untested', run: 'untested(["a", "b"], [])', expect: ['a', 'b'] },
          ],
          hints: [
            'Make a list of the areas the log mentions: `const seen = log.map((e) => e.area);`',
            '`untested` is `areas.filter((a) => !seen.includes(a))`.',
            'Coverage: `Math.round(100 * (areas.length - untested(areas, log).length) / areas.length)`.',
          ],
          solution: 'const areas = [\'information gathering\', \'authentication\', \'authorization\', \'input handling\'];\nconst log = [\n  { time: \'20:02\', area: \'information gathering\', note: \'mapped the API\' },\n  { time: \'20:31\', area: \'authorization\', note: \'basket of user B readable\' },\n  { time: \'20:40\', area: \'authorization\', note: \'admin page reachable?\' },\n  { time: \'20:44\', area: \'error handling\', note: \'stack trace shown\' },\n];\n\nfunction untested(areas, log) {\n  const seen = log.map((e) => e.area);\n  return areas.filter((a) => !seen.includes(a));\n}\n\nfunction coverage(areas, log) {\n  const done = areas.length - untested(areas, log).length;\n  return Math.round((100 * done) / areas.length);\n}\n\nconsole.log(untested(areas, log), coverage(areas, log));\n',
          after: 'Run it on your own log after each sitting. Fifty percent tells you exactly where the next sitting starts.',
        },
      },
      {
        check: {
          ask: 'Why make two test accounts of your own in Juice Shop rather than using one?',
          replies: ['Juice Shop needs two to start', 'To test whether one account can reach the other’s data', 'To double the score', 'To slow the app down'],
          right: 1,
          why: 'Access control is about one user reaching another’s things. Two accounts you made are the safe way to prove it, as with the client’s test accounts.',
        },
      },
      {
        note: {
          prompt: 'After your first sitting at home: which planned area was hardest to test, and what will you try in the next sitting?',
          example: 'Authentication: I found the login but not yet a weakness. Next: test password reset and account lockout.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the two testing sittings, in real life, with the log. Next lesson you check every finding as hard as a client would.' },
    ],
    recap: [
      'Map the app first with the proxy running; every path with an ID is a lead.',
      'Keep to your planned areas and the timebox; note side leads for later.',
      'For each finding: time, area, the changed request, the reply, a screenshot, one line of meaning.',
      'After each sitting, check coverage against the plan and start the next sitting at the gap.',
    ],
    words: [
      { term: 'proxy history', means: 'the list of every request and reply the proxy has seen' },
      { term: 'coverage', means: 'how much of the planned testing has actually been done' },
      { term: 'lead', means: 'something worth testing further, not yet a proven finding' },
      { term: 'least harm', means: 'proving a flaw with the smallest action that shows it is real' },
    ],
    homework: {
      deed: 'Run two timed testing sittings on your Juice Shop lab and keep the log',
      how: 'Two sittings of about 20 minutes, with a short break between, on your own local Juice Shop, following your plan’s four areas. Keep a timed log in the shape from class, save requests and screenshots in a folder, and note your coverage at the end of each sitting. Aim for at least three findings. Only localhost:3000; shut the lab down afterwards.',
      link: 'https://pwning.owasp-juice.shop/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cyb301-15',
    title: 'Your Project, Step 3: Verify, Score and Improve',
    minutes: 13,
    goals: [
      'Reproduce every finding from a clean start, and drop what does not hold',
      'Score each finding with a CVSS vector and a line of context',
      'Improve the draft report from a reviewer’s comments',
    ],
    steps: [
      {
        say: 'You have a log and some findings. Step 3 is the one that separates a hobby from a profession: check every finding as hard as a client would.',
        board: {
          title: 'CYB 301 · Lesson 15: Check and improve',
          lines: [
            'Reproduce each finding from a clean start',
            'Drop or downgrade what does not hold',
            'Score: a CVSS vector and a line of context',
            'Peer review, then improve the draft',
          ],
        },
      },
      { say: 'Reset the lab. Juice Shop starts fresh when its container restarts. Then follow each finding’s steps exactly as written, from a fresh account.' },
      { say: 'If you cannot repeat it from your own notes, neither can the client’s developer. Fix the steps until they work cold.' },
      { say: 'Take fresh evidence as you repeat each one. Screenshots from the reset lab replace the ones from the first, messier run.' },
      {
        say: 'Each finding ends step 3 in one of three states.',
        board: {
          title: 'After reproducing',
          lines: [
            'Confirmed: repeats from clean, evidence fresh',
            'Downgraded: real, but smaller than you thought',
            'Dropped: did not repeat, or was not a flaw',
            'Write down why, for each',
          ],
        },
      },
      {
        check: {
          ask: 'A finding worked last week but not after a fresh reset. You followed your notes exactly. What do you do?',
          replies: ['Keep it: it worked once', 'Find out why; if it truly does not repeat, drop it or note it as unconfirmed', 'Raise its severity', 'Report it as critical to be safe'],
          right: 1,
          why: 'Maybe a step is missing from your notes, maybe it depended on old state. Either fix the steps or drop it. Unrepeatable findings cost trust.',
        },
      },
      {
        say: 'Now scores. For each confirmed finding, build its CVSS 3.1 vector in the FIRST.org calculator, as in lesson 8. Write the vector beside the score.',
        board: {
          title: 'Scoring each finding',
          lines: [
            'Build the vector metric by metric',
            'Let the FIRST.org calculator give the number',
            'Write the vector beside the score',
            'Add one line of real-world context',
          ],
        },
      },
      { say: 'Then one line of context. In a real shop holding real customers, reading another basket shows what people buy and where they live. Say so.' },
      { say: 'Next, a second pair of eyes. Ask a classmate or friend to read your draft and try one finding’s steps. Where they get lost, you fix it.' },
      {
        lab: {
          title: 'A peer review at the watch wall',
          at: 2,
          intro: 'Bring your draft to the watch wall. Zeke reviews reports for a living. He has read a classmate’s draft and marked it up.',
          steps: [
            {
              do: 'Read Zeke’s first comment',
              see: '“Finding 2: steps say ‘change the ID’. Which ID, in which request? I could not repeat it.”',
            },
            {
              do: 'Read the second',
              see: '“Finding 3 is scored 9.8 critical, but it needs an admin login first. Check PR in the vector.”',
            },
            {
              do: 'Decide the fix for finding 3',
              ask: 'What should change?',
              replies: ['Nothing: critical sounds more impressive', 'Set PR to High in the vector and let the calculator give the new score', 'Remove the finding'],
              right: 1,
              why: 'If an attacker must already be an admin, Privileges Required is High. Honest scores are what make the rest of the report believable.',
            },
            {
              do: 'Read the third',
              see: '“The executive summary uses the words ‘IDOR’ and ‘JWT’. The manager reading it will not know them.”',
            },
          ],
          record: 'In your own words: which of Zeke’s three comments would most improve your own draft, and why?',
          after: 'Every professional report is reviewed before it goes out. Ask someone to review yours.',
        },
      },
      {
        solve: {
          title: 'How much held up?',
          prompt: 'Your log had 8 leads you thought were findings. After reproducing from a clean start, 5 are confirmed, 1 is downgraded but still real, and 2 are dropped. What percentage of the 8 survived as real findings (confirmed or downgraded)?',
          answer: 75,
          unit: '%',
          hints: [
            'Real findings: 5 confirmed + 1 downgraded.',
            '6 out of 8, as a percentage: 6 ÷ 8 × 100.',
          ],
          solution: '5 confirmed + 1 downgraded = 6 real findings. 6 ÷ 8 = 0.75, so 75% survived; 25% were dropped before the client ever saw them.',
          after: 'Dropping two before the client sees them is a good day, not a bad one.',
        },
      },
      { say: 'Improve does not only mean the report. Pick one finding and learn its fix in depth.' },
      { say: 'Read the OWASP Cheat Sheet for it, and write the fix as a developer would: what changes in the code, and how to check it worked.' },
      {
        say: 'The OWASP Cheat Sheet Series has a short page for most flaws. Here is where to look for the ones you are likely to have.',
        board: {
          title: 'OWASP Cheat Sheets for your fixes',
          lines: [
            'SQL injection: Query Parameterization',
            'Access control: Authorization',
            'Cross-site scripting: XSS Prevention',
            'Weak sign-in: Authentication, Password Storage',
          ],
        },
      },
      {
        check: {
          ask: 'A finding needs the attacker already signed in as an ordinary customer. Which CVSS 3.1 privileges value fits?',
          replies: ['PR:N, none', 'PR:L, low', 'PR:H, high', 'PR does not apply'],
          right: 1,
          why: 'An ordinary account is low privilege. None is for anyone at all, high for an admin. Getting this right moves the score a lot.',
        },
      },
      {
        code: {
          title: 'Rewrite a weak finding',
          kind: 'write',
          prompt: 'Rewrite this draft finding so a developer could repeat and fix it: name the flaw and the exact request, the steps from a fresh start with two test accounts, the CVSS vector, the impact in context, and the fix. 70 to 170 words.',
          starter: 'Baskets are broken. Change the ID and you can see other baskets. Critical!',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Names the request path', uses: '/rest/basket', flags: 'i' },
            { name: 'Has numbered or ordered steps', uses: '\\b(1\\.|first|step)', flags: 'i' },
            { name: 'Uses two test accounts', uses: 'two (test )?accounts|second (test )?account|account B|user B', flags: 'i' },
            { name: 'Gives a CVSS vector', uses: 'AV:[NALP]/AC:[LH]/PR:[NLH]' },
            { name: 'Gives a fix on the server', uses: 'server', flags: 'i' },
            { name: 'Drops the shouting', lacks: 'Critical!|broken\\.', flags: 'i' },
          ],
          hints: [
            'Title it: broken access control on GET /rest/basket/{id}. Then steps: 1. register two test accounts, A and B; 2. as A, request B’s basket number.',
            'Add the vector (network, low complexity, low privileges, confidentiality impact), the context line, and the fix: the server checks the basket belongs to the signed-in user.',
          ],
          solution: 'Finding: broken access control on GET /rest/basket/{id}.\n\nSteps: 1. Reset the lab and register two test accounts, A and B. 2. Sign in as B and note B’s basket number. 3. Sign in as A and request /rest/basket/ with B’s number. B’s basket is returned.\n\nCVSS 3.1: AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N (4.3, medium). In a real shop this would show any customer what others buy, so we would rank it above its number.\n\nFix: the server should check that the basket belongs to the signed-in user before returning it, on every method. Retest after the fix.',
          review: 'Looks for: the exact request; repeatable steps from a clean start with two test accounts; an honest vector; context; a server-side fix and a retest.',
          after: 'Same flaw, and now it is a finding a developer can repeat in two minutes and fix in ten.',
        },
      },
      {
        note: {
          prompt: 'List your findings after today, each marked confirmed, downgraded or dropped, with its vector and one line on why.',
          example: '1. Basket access: confirmed, AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N, any customer can read others’ baskets.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step: reset, reproduce, score, get one review, and improve. Next lesson you finish the report and learn to show it.' },
    ],
    recap: [
      'Reproduce every finding from a clean reset using only your notes. Confirm, downgrade or drop each, and say why.',
      'Score each confirmed finding with an honest CVSS vector, then a line of real-world context.',
      'Learn the fix for at least one finding from the OWASP Cheat Sheet Series.',
      'Have someone review the draft, and fix what they could not follow.',
    ],
    words: [
      { term: 'reproduce', means: 'make a finding happen again from a clean start, following written steps' },
      { term: 'peer review', means: 'another professional reading your work before it goes out' },
      { term: 'OWASP Cheat Sheet Series', means: 'free short guides on how to prevent each kind of flaw' },
      { term: 'downgrade', means: 'lowering a finding’s severity after checking it more closely' },
    ],
    homework: {
      deed: 'Reproduce, score and peer-review your Juice Shop findings',
      how: 'Restart your local Juice Shop so it is fresh. Repeat each finding from your notes alone; mark it confirmed, downgraded or dropped. Score each confirmed one in the FIRST.org CVSS 3.1 calculator and save the vector. Read the OWASP Cheat Sheet for one finding and write its fix. Ask a friend or classmate to try to follow one finding’s steps, and fix what confused them.',
      link: 'https://cheatsheetseries.owasp.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cyb301-16',
    title: 'Your Project, Step 4: Finish the Report and Show It',
    minutes: 13,
    goals: [
      'Finish a professional report of your lab test, ready to show',
      'Present the project on a résumé, in a portfolio and in an interview',
      'Choose your next step in practice, study and certification',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You finish the report, put it where an employer can see it, and learn to tell its story in two minutes.',
        board: {
          title: 'CYB 301 · Lesson 16: Finish and show',
          lines: [
            'The finished report',
            'Your portfolio: what to publish, what never to',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Your report has the same shape as a client’s, from lesson 4. Use this list as the final check.',
        board: {
          title: 'The finished report',
          lines: [
            'Cover: title, date, tester, “practice lab” clearly stated',
            'Executive summary: half a page, no jargon',
            'Scope, rules, method (WSTG areas), tools, dates',
            'Findings by risk: vector, steps, evidence, fix',
            'Appendix: what was tested and found clean',
          ],
        },
      },
      { say: 'Say on the cover that this was a test of a deliberately vulnerable practice app in your own lab. It is honest, and employers respect it.' },
      { say: 'The appendix of what you tested and found clean matters too. It shows coverage, the thing clients actually pay for.' },
      {
        check: {
          ask: 'Why state clearly on the report that it is a test of a practice lab?',
          replies: ['It is not needed', 'Honesty: it shows exactly what you did, without implying you tested a real company', 'To make it look less serious', 'Because Juice Shop requires it'],
          right: 1,
          why: 'Employers value real practice honestly described. Anything that hints you tested a real company without permission would worry them, rightly.',
        },
      },
      {
        say: 'Now the portfolio. A public GitHub repository or a simple page works. Choose carefully what goes in it.',
        board: {
          title: 'Publish, and never publish',
          lines: [
            'Yes: your report on your own lab, your notes and scripts',
            'Yes: a short write-up of your method and what you learned',
            'Never: a real client’s or employer’s findings or data',
            'Never: flaws in real sites not yet fixed and disclosed',
            'Never: passwords, keys or tokens, even fake-looking ones',
          ],
        },
      },
      { say: 'Next, one line for your résumé. Lead with a verb, name the method and tools, and give a number.' },
      { say: 'For example: “Performed a web app penetration test of OWASP Juice Shop in a home lab using Burp Suite and the OWASP WSTG.”' },
      { say: 'Then the number: “…reported 6 verified findings with CVSS scores and fixes.” Numbers make a line believable.' },
      { say: 'In an interview, tell it as a story in four beats: the situation, the task, what you did, and the result. Interviewers call it STAR.' },
      {
        lab: {
          title: 'A two-minute mock interview',
          at: 0,
          intro: 'Sit at the demonstration table. I will play the hiring manager. Tell me about your project.',
          steps: [
            {
              do: 'Hear the question',
              see: '“Tell me about a time you found a security problem. What did you do?”',
            },
            {
              do: 'Choose your opening',
              ask: 'Which opening is strongest?',
              replies: ['“I hacked a shop.”', '“I built a home lab with OWASP Juice Shop and ran a scoped web test against it.”', '“I don’t have real experience yet.”'],
              right: 1,
              why: 'It is honest, specific and shows you work inside a scope. Practice in your own lab is real experience; say so plainly.',
            },
            {
              do: 'Tell what you did and found',
              see: 'You describe your plan, the four areas, the proxy, two test accounts, and your top finding: any customer could read others’ baskets.',
            },
            {
              do: 'Hear the follow-up',
              ask: '“What would you do if you found that on a real site you were not hired to test?”',
              replies: ['Prove it by downloading some baskets', 'Stop, note it, and report it privately through their disclosure channel', 'Post it to warn people'],
              right: 1,
              why: 'This question is common, and it is about ethics, not skill. Coordinated disclosure, from lesson 12, is the answer they hope to hear.',
            },
          ],
          record: 'In your own words: write your project as a four-beat STAR story, in four sentences.',
          after: 'Specific, honest and ethical. That answer gets second interviews.',
        },
      },
      {
        say: 'And what next? Practice, study and, if you want the job, a certificate. Here are the common steps, all real and current.',
        board: {
          title: 'Next steps',
          lines: [
            'Practice: PortSwigger Web Security Academy (free)',
            'Practice: TryHackMe and Hack The Box (free tiers)',
            'Certificates: CompTIA PenTest+, eJPT, then OSCP',
            'Write-ups of practice labs, kept in your portfolio',
          ],
        },
      },
      { say: 'Every one of those platforms gives you machines made to be attacked, with permission built in. Keep your skills there, and on clients who have signed.' },
      {
        check: {
          ask: 'Which belongs in a public portfolio?',
          replies: ['A finding from your internship’s client, with names removed', 'Your report on your own Juice Shop lab', 'A flaw in a real site you have not reported yet', 'Your test accounts’ passwords'],
          right: 1,
          why: 'Your own lab’s report is yours to share. Client work belongs to the client even without names, unreported flaws endanger people, and secrets never go public.',
        },
      },
      {
        code: {
          title: 'Your project summary and résumé line',
          kind: 'write',
          prompt: 'Write the summary for the top of your portfolio page: what you built, how you tested it, what you found, and what you learned. Then, as its own paragraph, one résumé line beginning with a verb. 80 to 170 words in all.',
          starter: 'I did some hacking on a website.',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'At least two paragraphs', paragraphs: [2, null] },
            { name: 'Says it was a practice lab you own', uses: 'lab|practice|deliberately', flags: 'i' },
            { name: 'Names the target or the method', uses: 'Juice Shop|WSTG', flags: 'i' },
            { name: 'Names a tool', uses: 'Burp|ZAP|nmap', flags: 'i' },
            { name: 'Gives a number of findings', uses: '\\b\\d+\\b[^.]*finding', flags: 'i' },
            { name: 'Says what you learned', uses: 'learn', flags: 'i' },
          ],
          hints: [
            'First paragraph: built a local lab running OWASP Juice Shop, tested four WSTG areas with Burp Suite, found N verified findings, and what you learned.',
            'Second paragraph, the résumé line: start with a verb such as “Performed”, then the method, the tools and the number of findings.',
          ],
          solution: 'I built a home lab running OWASP Juice Shop, a deliberately insecure web shop, bound to my own machine only. I wrote rules of engagement and a test plan covering four areas of the OWASP WSTG, then tested it in timed sittings with Burp Suite Community. I reported 6 verified findings, including broken access control on customer baskets, each with steps, evidence, a CVSS score and a fix. I learned that checking and clearly writing up a finding takes longer than finding it.\n\nPerformed a scoped web application penetration test of OWASP Juice Shop in a home lab using Burp Suite and the OWASP WSTG; reported 6 verified findings with CVSS scores and fixes.',
          review: 'Looks for: an honest description of a practice lab; method and tools; a number; a real lesson learned; a résumé line led by a verb.',
          after: 'Put that at the top of your portfolio. It says exactly what you can do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: looking back at the whole class, what makes the difference between a hacker and a penetration tester?',
          look: ['permission', 'scope', 'report', 'ethics'],
          model: 'The skills can be the same. A penetration tester works only with written permission inside an agreed scope, proves flaws with least harm, keeps findings confidential, and writes a report that helps the owner fix them.',
        },
      },
      { pause: PAUSE },
      { say: 'That is CYB 301. Keep testing only what is yours or what you are paid and permitted to test. Your final test waits whenever you are ready. Well done.' },
    ],
    recap: [
      'The finished report: cover (marked as a practice lab), executive summary, scope and method, findings by risk, and what was found clean.',
      'Publish your own lab’s work; never a client’s, an unfixed real flaw, or any secret.',
      'A résumé line leads with a verb and a number; an interview story follows situation, task, action, result.',
      'Next: PortSwigger’s Academy, TryHackMe or Hack The Box, and certificates such as PenTest+, eJPT and OSCP.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that an employer can see, such as a GitHub page' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'CompTIA PenTest+', means: 'a vendor-neutral, intermediate penetration testing certificate' },
      { term: 'OSCP', means: 'OffSec Certified Professional: a respected hands-on penetration testing certificate' },
      { term: 'write-up', means: 'a published account of how a practice challenge or lab was tested' },
    ],
    homework: {
      deed: 'Finish your lab report and publish your portfolio page',
      how: 'Finish your Juice Shop report with the checklist from class, marked as a practice lab on the cover. Make a GitHub repository or a simple page with the summary you wrote, the report as a PDF and your notes, with no passwords or tokens in any file. Add the résumé line to your résumé, and say your STAR story out loud twice, timing it at two minutes.',
      link: 'https://docs.github.com/en/get-started/start-your-journey/creating-a-repository',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company’s IT manager emails a freelancer, “Go ahead and try to break into our site.” What does the freelancer still need before testing?',
    replies: ['Nothing: the owner agreed', 'A hacking tool license', 'Written authorization from someone with the power to give it, and a defined scope', 'The system’s admin password'],
    right: 2,
    why: 'A casual email does not set limits. A signed authorization from someone who has authority, with scope and rules, is what makes the test legal and safe.',
  },
  {
    ask: 'The scope is 203.0.113.0/28. During testing you find a weak server at 203.0.113.40. What do you do?',
    replies: ['Report it as noticed but do not test it', 'Test it carefully', 'Test it only after midnight', 'Scan it quietly for open ports'],
    right: 0,
    why: '203.0.113.40 is outside the /28 range. It is not in scope, and may belong to someone else. Mention what you noticed and leave it alone.',
  },
  {
    ask: 'Which activity is passive reconnaissance?',
    replies: ['Sending a ping sweep to the client’s range', 'Scanning the client’s web server’s ports', 'Trying logins on the client’s VPN', 'Reading the client’s public DNS records and job ads'],
    right: 3,
    why: 'Passive recon uses public information and sends nothing to the target. The other three all send packets to the client’s systems.',
  },
  {
    ask: 'An nmap scan shows port 445 as “filtered.” What is the best reading?',
    replies: ['A service is answering normally', 'Probes get no reply, so probably a firewall is dropping them', 'The port is closed and answered with a reset', 'The host is switched off'],
    right: 1,
    why: 'Open means a service answered. Closed means a reset came back. Filtered means silence, which usually points to a firewall dropping the probes.',
  },
  {
    ask: 'Which change best fixes SQL injection in a login form?',
    replies: ['Making the login page harder to find', 'Removing the word OR from user input', 'Using parameterized queries', 'Asking for longer passwords'],
    right: 2,
    why: 'Parameterized queries keep typed text as data and never part of the command. Hiding the page, filtering words or longer passwords do not remove the cause.',
  },
  {
    ask: 'A logged-in customer changes the number in /account?id=501 to 502 and sees another customer’s account. What is the flaw?',
    replies: ['Broken access control', 'SQL injection', 'Cross-site scripting', 'Weak encryption'],
    right: 0,
    why: 'The site checked that the user was logged in but not that the account was theirs. Missing ownership checks are broken access control.',
  },
  {
    ask: 'A vulnerability has a CVSS score of 9.8. What severity band is that?',
    replies: ['Low', 'Medium', 'High', 'Critical'],
    right: 3,
    why: 'Bands: 0.1–3.9 low, 4.0–6.9 medium, 7.0–8.9 high, 9.0–10.0 critical. Remember that context can still change how urgent it is for a given client.',
  },
  {
    ask: 'Two sites store the same weak password. One uses fast unsalted MD5, the other a slow salted hash. After a breach, which is easier to crack offline?',
    replies: ['The slow salted hash', 'The fast unsalted MD5', 'Both take the same time', 'Neither can be cracked'],
    right: 1,
    why: 'A fast, unsalted hash lets an attacker try billions of guesses a second against many accounts at once. A slow, salted hash costs far more per guess.',
  },
  {
    ask: 'A tester starts as an ordinary user and gains administrator rights on the same server. What is this called?',
    replies: ['Vertical privilege escalation', 'Horizontal privilege escalation', 'Passive reconnaissance', 'A denial of service'],
    right: 0,
    why: 'Moving up to a higher level of rights, such as administrator, is vertical escalation. Reaching another user at the same level is horizontal.',
  },
  {
    ask: 'Which finding should usually be listed first in a penetration test report?',
    replies: ['The easiest one to fix', 'The oldest software found', 'The one with the highest risk: likely and damaging', 'The one that took the longest to find'],
    right: 2,
    why: 'Rank by risk, likelihood times impact, so the client fixes the most dangerous problem first. Effort and age are not the measure.',
  },
  {
    ask: 'A ping sweep of an in-scope range finds 12 hosts, but the client lists 15 servers there. What is the best next step?',
    replies: ['Report the 3 as switched off', 'Scan a wider range to look for them', 'Scan the missing in-scope addresses with -Pn, since they may simply drop pings', 'Ask the client to unplug their firewall'],
    right: 2,
    why: 'Many firewalls drop pings, so silence does not mean a host is down. -Pn skips the ping and checks the ports of those in-scope addresses directly.',
  },
  {
    ask: 'A scanner flags six CVEs because a server announces an old OpenSSH version, but the Linux distribution has patched them. What are they?',
    replies: ['Critical findings', 'False positives, once you have confirmed the package is patched', 'Proof the server was breached', 'Out of scope'],
    right: 1,
    why: 'Distributions often backport fixes without changing the version string. Check the installed package; a flaw that is patched is not a finding.',
  },
  {
    ask: 'Testing with two client-given test accounts, user B can change user A’s order with PUT, though reading it with GET is refused. What is it?',
    replies: ['Not a finding, since reading was blocked', 'SQL injection', 'A false positive', 'Broken access control on writing'],
    right: 3,
    why: 'The server checks ownership for reads but not for changes. Every method must check that the object belongs to the signed-in user.',
  },
  {
    ask: 'Which password policy best matches NIST SP 800-63B today?',
    replies: ['Long passwords, breached ones blocked, no forced symbols or scheduled changes, and MFA', '8 characters with a symbol, changed every 90 days', 'Any password, changed monthly', 'Exactly 10 characters, no spaces'],
    right: 0,
    why: 'NIST puts length first, blocks known-breached passwords, drops forced composition and calendar changes, and asks for MFA. Change on evidence of compromise.',
  },
  {
    ask: 'In the CVSS 3.1 vector AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H, what does AV:N mean?',
    replies: ['No attack is possible', 'It can be attacked over the network, from afar', 'Physical access is needed', 'No user action is needed'],
    right: 1,
    why: 'AV is the attack vector: N network, A adjacent, L local, P physical. UI:N is the part that says no user action is needed.',
  },
  {
    ask: 'On an external test, a firewall appliance lacks an update for a flaw in CISA’s Known Exploited Vulnerabilities catalog. You have confirmed the version. How do you rank it?',
    replies: ['Below every finding with a higher base score', 'Leave it out: scanners are often wrong', 'Medium, as it is only a missing update', 'Near the top, and phone it in if the rules say so: attackers use it now'],
    right: 3,
    why: 'A confirmed flaw that criminals are exploiting in the wild is urgent whatever its base score. Many rules of engagement ask you to call it in at once.',
  },
  {
    ask: 'During an external test you find a file on the client’s web server that no one there made, and it looks like an attacker’s tool. What do you do?',
    replies: ['Stop, change nothing, log the time and call the contact', 'Delete it to protect the client', 'Open it to see what it does', 'Finish the test and mention it in the report'],
    right: 0,
    why: 'Signs of a real intruder turn a test into an incident. Changing or running anything can destroy the evidence responders need.',
  },
  {
    ask: 'Why do testers use a checklist such as the OWASP Web Security Testing Guide on a web app test?',
    replies: ['It finds every flaw automatically', 'The law requires it', 'It gives coverage of every area and shows the client what was tested', 'It replaces the rules of engagement'],
    right: 2,
    why: 'A checklist makes sure no area is skipped and documents coverage. It guides a person; it does not scan, and it never replaces the signed rules.',
  },
  {
    ask: 'Buying tickets, you notice by accident that a site shows other people’s orders. Nobody hired you. What is right?',
    replies: ['Download a few orders as proof', 'Stop, note what you saw, and report it privately through the company’s disclosure channel', 'Post about it to warn the public', 'Keep testing to see how bad it is'],
    right: 1,
    why: 'Without permission every further step is risky. Coordinated disclosure, through security.txt or a published policy, gets it fixed without harming anyone.',
  },
  {
    ask: 'You want practice targets for a home lab. Which setup is safe and legal?',
    replies: ['A friend’s website, with a verbal OK', 'A deliberately vulnerable app on your own machine, reachable only from 127.0.0.1', 'Your school’s Wi-Fi, after hours', 'Any site with a bug bounty, ignoring its rules'],
    right: 1,
    why: 'A deliberately insecure app you run yourself, bound to your own machine, harms no one. Other systems need written permission or a program’s posted rules.',
  },
];
