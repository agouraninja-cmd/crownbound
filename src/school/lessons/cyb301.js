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
];
