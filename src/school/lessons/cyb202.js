// CYB 202 — Network Security. Professor Ilse Brandvold, the Watch Room (the
// Slate Vault, Coppercrown). Reading traffic with Wireshark, firewalls and
// segmentation (the DMZ), protecting data in transit (TLS, VPNs, Wi-Fi), and
// catching intruders (IDS, logs, zero trust): the daily work of a security
// operations center. Its stations: 0 the demonstration table, 1 the network
// bench (Anneke: the practice firewall, the practice access points), 2 the
// watch wall (Zeke: the capture, the logs). The shape of a lesson is in
// ./index.js.
//
// Inside machines use the private range 192.168.x.x; machines "on the
// internet" use the addresses reserved for documentation (203.0.113.0/24,
// 198.51.100.0/24) and example.com / example.net, never a real address.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cyb202-1',
    title: 'Reading Packets with Wireshark',
    minutes: 13,
    goals: [
      'Capture traffic and find the packets you want with a display filter',
      'Read the TCP handshake and a simple conversation in a capture',
      'Tell what an eavesdropper can read in plain HTTP and what stays hidden in HTTPS',
    ],
    steps: [
      {
        say: 'Welcome back to the Watch Room. You know what a packet is from Networking. Today you learn to read them one at a time, the way an analyst does.',
        board: {
          title: 'CYB 202 · Lesson 1: Reading packets',
          lines: [
            'Wireshark: see every packet on the wire',
            'Filters: find the few packets that matter',
            'The handshake and a conversation',
            'What an eavesdropper can and cannot read',
          ],
        },
      },
      { say: 'Wireshark is a free, open-source packet analyzer. Engineers, analysts and students all use it. It shows what your machine can see on a network.' },
      { say: 'One rule first. Capture only on networks you own or have written permission to watch. Recording other people’s traffic can break wiretap laws.' },
      {
        say: 'You pick an interface, press start, and packets pour in. The window has three panes, top to bottom. Learn them and you can read any capture.',
        board: {
          title: 'The Wireshark window',
          lines: [
            'Packet list: one line a packet (number, time, from, to)',
            'Packet details: the layers, opened one by one',
            'Packet bytes: the raw data, in hex',
            'Save it as a .pcapng file to study or hand over',
          ],
        },
      },
      { say: 'A busy network makes thousands of packets a minute. You cannot read them all. So you filter.' },
      {
        say: 'There are two kinds. A capture filter decides what to record. A display filter hides lines you have already recorded, and it is the one you use most.',
        board: {
          title: 'Display filters',
          lines: [
            'dns          only DNS lookups',
            'ip.addr == 192.168.1.20      to or from this host',
            'tcp.port == 443      web traffic over TLS',
            'ip.src == 192.168.1.20 && dns       combine with &&',
            '!arp          not (hide) ARP',
          ],
        },
      },
      {
        check: {
          ask: 'Which display filter shows only DNS packets sent from the host 192.168.1.20?',
          replies: ['dns && ip.src == 192.168.1.20', 'tcp.port == 53', 'ip.src == dns', 'http && ip.dst == 192.168.1.20'],
          right: 0,
          why: 'dns picks the protocol and ip.src picks the sender; && means both must be true. DNS mostly uses UDP, so tcp.port == 53 would miss most of it.',
        },
      },
      {
        say: 'Now a conversation. Before two machines talk over TCP they agree to talk, in three packets. This is the handshake, and it is easy to spot.',
        board: {
          title: 'A web visit, as a capture',
          lines: [
            '1  0.000  192.168.1.20 -> 203.0.113.10   TCP   SYN',
            '2  0.042  203.0.113.10 -> 192.168.1.20   TCP   SYN, ACK',
            '3  0.043  192.168.1.20 -> 203.0.113.10   TCP   ACK',
            '4  0.044  192.168.1.20 -> 203.0.113.10   HTTP  GET /',
          ],
        },
      },
      { say: 'Your machine says SYN: “I’d like to talk.” The server says SYN and ACK: “Fine, I’m ready.” Yours says ACK: “Good.” Then the real request, packet four.' },
      {
        solve: {
          title: 'How far away is that server?',
          prompt: 'In the capture on the board, your SYN left at 0.000 seconds and the server’s SYN/ACK came back at 0.042 seconds. How many milliseconds is the round trip?',
          answer: 42,
          unit: 'milliseconds',
          hints: [
            'The round trip is the time from sending to getting the reply.',
            '0.042 seconds, in thousandths of a second.',
          ],
          solution: 'The SYN left at 0.000 s and the SYN/ACK arrived at 0.042 s. The round trip took 0.042 s × 1,000 = 42 milliseconds.',
          after: 'This is what ping measures too. Analysts use capture timestamps to find slow links.',
        },
      },
      {
        say: 'The ports tell you the service. Memorize these. You will see them on every firewall, scan and alert for the rest of your career.',
        board: {
          title: 'Ports worth knowing',
          lines: [
            '21 FTP · 22 SSH · 23 Telnet · 25 email (SMTP)',
            '53 DNS · 80 HTTP · 443 HTTPS',
            '445 Windows file sharing · 3389 Remote Desktop',
            'Telnet, HTTP, FTP: plain text, no encryption',
          ],
        },
      },
      { say: 'That last line matters for security. Plain-text protocols send everything as readable words. Anyone who can capture the packets can read them.' },
      {
        check: {
          ask: 'A capture shows a login to a server over Telnet, port 23. What can an analyst see in the packets?',
          replies: ['Nothing: logins are always encrypted', 'The username and password, readable', 'Only that a login happened'],
          right: 1,
          why: 'Telnet sends text as typed with no encryption. That is why it was replaced by SSH, which encrypts everything.',
        },
      },
      {
        lab: {
          title: 'Reading a capture: plain and encrypted',
          at: 2,
          intro: 'Over to the watch wall. Zeke has a morning capture open. Follow one machine from lookup to login.',
          steps: [
            {
              do: 'Apply the filter: dns',
              see: 'The list shrinks to a few lines. Host 192.168.1.20 asks “shop.example.com?” and the answer, 203.0.113.10, comes back in about 20 milliseconds.',
            },
            {
              do: 'Follow the first TCP conversation',
              ask: 'You see a SYN, then a SYN/ACK. What is the third packet that finishes the handshake?',
              replies: ['FIN', 'RST', 'ACK'],
              right: 2,
              why: 'SYN, SYN/ACK, ACK. After that ACK both sides know the other is ready, and data can flow.',
            },
            {
              do: 'Open the HTTP login, packet 31',
              see: 'Packet 31 is POST /login over plain http. In the details pane, as readable as print: user=dana&pass=Spring-Rain-42.',
            },
            {
              do: 'Think like an eavesdropper',
              ask: 'Who on the same Wi-Fi could have read that password?',
              replies: ['Only the shop’s server', 'Anyone capturing on that network', 'No one: passwords are hidden'],
              right: 1,
              why: 'Plain HTTP is not encrypted. Anyone who can capture the packets, on shared Wi-Fi or a tapped cable, reads the login as easily as you just did.',
            },
            {
              do: 'Open the same login over HTTPS',
              see: 'You see Client Hello, Server Hello, then lines of “Application Data”. The bytes are scrambled. You can still see who talked to whom, when, and how much.',
            },
          ],
          record: 'In your own words: what did an HTTPS capture hide, and what did it still show?',
          after: 'Hidden content, visible conversation. Keep that distinction. You will use it all class.',
        },
      },
      {
        say: 'So what does an analyst hunt for in a capture? Patterns that do not belong. Here are the common ones.',
        board: {
          title: 'What looks wrong',
          lines: [
            'A host talking to an address nobody has seen before',
            'Many SYNs, few ACKs: someone is scanning',
            'Large uploads at 3 a.m.',
            'Dozens of odd DNS names a minute from one machine',
          ],
        },
      },
      { say: 'Remember Zeke’s rule: most of it is noise. Wireshark finds the one thing, and the capture file then becomes evidence you can hand over.' },
      {
        explain: {
          ask: 'In your own words: why can you read a password in a capture of plain HTTP but not of HTTPS?',
          look: ['encrypt', 'plain', 'key', 'readable'],
          model: 'Plain HTTP sends the words as text, so a capture shows them. HTTPS wraps the same data in TLS, which encrypts it with a key only the two ends have, so a capture shows only scrambled bytes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: instead of just watching traffic, we start deciding which traffic is allowed at all. Firewalls.' },
    ],
    recap: [
      'Wireshark shows every packet your machine can see. Capture only on networks you own or may watch.',
      'Use display filters (dns, ip.addr == …, tcp.port == 443, combined with &&) to find the few packets that matter.',
      'TCP opens with SYN, SYN/ACK, ACK. The gap between the first two is the round-trip time.',
      'Plain-text protocols (HTTP, Telnet) can be read in a capture. HTTPS hides the content but not who, when or how much.',
    ],
    words: [
      { term: 'packet capture', means: 'a recording of the packets on a network, saved as a file such as .pcapng' },
      { term: 'display filter', means: 'a rule that hides packets you do not want to see in Wireshark' },
      { term: 'handshake', means: 'the three packets (SYN, SYN/ACK, ACK) that open a TCP connection' },
      { term: 'plain text', means: 'data sent without encryption, readable by anyone who captures it' },
      { term: 'round-trip time', means: 'how long a packet takes to go out and its reply to come back' },
      { term: 'eavesdropper', means: 'someone who listens to traffic they are not part of' },
    ],
    homework: {
      deed: 'Capture your own web visit in Wireshark and read it',
      how: 'Install Wireshark (wireshark.org, free) on your own computer. Start a capture on your Wi-Fi or Ethernet, visit one website, then stop. Apply the filters dns and tcp.port == 443. Find the handshake and one DNS lookup, and write down the address that came back. Only capture on your own network.',
      link: 'https://www.wireshark.org/download.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cyb202-2',
    title: 'Firewalls, Segments and the DMZ',
    minutes: 13,
    goals: [
      'Read a firewall rule list and say what happens to a packet',
      'Explain why the rule order and a default deny matter',
      'Describe how segments and a DMZ limit the damage of a break-in',
    ],
    steps: [
      {
        say: 'Welcome back. Wireshark watches traffic. A firewall decides which traffic is allowed through. Think of a guard at the gate with a list.',
        board: {
          title: 'CYB 202 · Lesson 2: Firewalls and segments',
          lines: [
            'Firewall: rules that allow or block traffic',
            'Rule order and default deny',
            'Segments: smaller networks, smaller disasters',
            'The DMZ: a safe place for public servers',
          ],
        },
      },
      {
        say: 'There are a few kinds, and a real network uses several. They differ in how much of each packet they look at.',
        board: {
          title: 'Kinds of firewall',
          lines: [
            'Packet filter: addresses and ports only, no memory',
            'Stateful: remembers connections, allows the replies',
            'Next-generation: also sees the application and the user',
            'Web app firewall (WAF): guards one website',
            'Host firewall: the one on your own computer',
          ],
        },
      },
      { say: 'Your home router is stateful. If you start a connection from inside, the reply is let back in. Strangers starting one from outside are blocked.' },
      {
        say: 'A rule is a short sentence: what to do, for which protocol, from where, to where, on which port. The firewall reads the list from the top.',
        board: {
          title: 'The practice firewall’s rules',
          lines: [
            '1  allow  tcp  internet -> web server (DMZ)    443',
            '2  allow  tcp  staff LAN -> internet, DMZ      80, 443',
            '3  deny   any  DMZ -> staff LAN                all',
            '4  deny   any  any -> any                      (default)',
          ],
        },
      },
      { say: 'First match wins. Once a packet matches a rule, the firewall stops reading. So order matters: a broad rule high up swallows the narrow ones below.' },
      { say: 'Rule four is the most important one. Anything not allowed on purpose is denied. That is called default deny.' },
      {
        check: {
          ask: 'A firewall’s first rule is “deny any any” and the second is “allow tcp any to the web server, port 443.” What reaches the web server?',
          replies: ['Port 443 traffic only', 'Everything', 'Nothing: rule 1 matches first and stops the reading'],
          right: 2,
          why: 'First match wins, and “deny any any” matches every packet. The allow rule below it is never reached. Specific rules go first, default deny goes last.',
        },
      },
      {
        solve: {
          title: 'How wide is that rule?',
          prompt: 'A careless rule says: allow traffic from source 10.0.4.0/22 into the finance server. How many addresses does that source range cover?',
          answer: 1024,
          unit: 'addresses',
          hints: [
            'A /22 leaves 32 − 22 = 10 bits for hosts.',
            '2 to the power 10.',
          ],
          solution: 'A /22 leaves 32 − 22 = 10 host bits. 2¹⁰ = 1,024 addresses, from 10.0.4.0 to 10.0.7.255. That is a lot of machines trusted by one line.',
          after: 'Wide rules are how breaches spread. Allow the narrowest range that does the job.',
        },
      },
      { say: 'Firewalls watch outbound traffic too. Malware that gets in has to call home. A rule that only allows the web and mail out makes that harder.' },
      {
        say: 'Now segments. A flat network, where every machine can reach every other, is a gift to attackers. One infected laptop and they walk anywhere.',
        board: {
          title: 'Why segment',
          lines: [
            'Split the network into zones: staff, servers, guests, cameras',
            'Traffic between zones goes through a firewall',
            'A break-in stays in its zone: smaller blast radius',
            'Guests and smart gadgets never share a zone with payroll',
          ],
        },
      },
      {
        say: 'The classic pattern is a DMZ, a middle zone for the servers the whole world must reach: your web server, your mail relay.',
        board: {
          title: 'The DMZ',
          lines: [
            'Internet -> DMZ (web, mail): allowed',
            'Internet -> staff LAN: blocked',
            'Staff LAN -> DMZ: allowed',
            'DMZ -> staff LAN: blocked',
            'Assume a DMZ server will be hacked one day',
          ],
        },
      },
      { say: 'That last line is the point. Public servers are the most attacked machines you have. Put them where, if they fall, the attacker still faces a wall.' },
      {
        check: {
          ask: 'The mail relay in the DMZ must accept email (SMTP, port 25) from the internet and nothing else. Which rule says that?',
          replies: ['allow any  internet -> mail relay (DMZ)   all ports', 'allow tcp  internet -> staff LAN   25', 'allow tcp  internet -> mail relay (DMZ)   25', 'deny tcp   internet -> mail relay (DMZ)   25'],
          right: 2,
          why: 'It gives the action, protocol, source, destination and port, and nothing wider. The first opens every port, the second reaches the staff LAN, the last blocks the mail.',
        },
      },
      {
        lab: {
          title: 'Four packets at the practice firewall',
          at: 1,
          intro: 'Come to the network bench. Anneke has the practice firewall up. Four packets arrive. Say what the rules do to each.',
          steps: [
            {
              do: 'Read the rule list on the board',
              see: 'Rule 1 allows the internet to the web server on 443. Rule 2 lets staff reach the internet and DMZ on 80 and 443. Rule 3 blocks the DMZ from the LAN. Rule 4 denies the rest. It is stateful.',
            },
            {
              do: 'Packet A arrives',
              ask: 'A customer on the internet connects to the web server on port 443. What happens?',
              replies: ['Allowed by rule 1', 'Denied by rule 4', 'Denied by rule 3'],
              right: 0,
              why: 'It matches rule 1 exactly: TCP, from the internet, to the web server, port 443. The firewall stops reading and lets it through.',
            },
            {
              do: 'Packet B arrives',
              ask: 'Someone on the internet tries Remote Desktop (port 3389) to a staff laptop. What happens?',
              replies: ['Allowed by rule 2', 'Allowed because it is TCP', 'Denied by rule 4, the default'],
              right: 2,
              why: 'No allow rule matches it, so it falls to default deny. Nothing allowed on purpose means nothing allowed.',
            },
            {
              do: 'Packet C arrives',
              ask: 'The web server in the DMZ has been hacked. It tries to connect to a file server on the LAN. What happens?',
              replies: ['Denied by rule 3', 'Allowed by rule 1', 'Denied by rule 4 only'],
              right: 0,
              why: 'Rule 3 matches first and blocks it. Both rule 3 and 4 deny it, but this is exactly the job of the DMZ: a break-in stays in its zone.',
            },
            {
              do: 'Packet D arrives',
              ask: 'A staff laptop opens a news site on 443. The site’s reply comes back in. Does the reply need its own rule?',
              replies: ['Yes, internet to LAN', 'No: stateful firewalls let replies back in', 'No: replies are never checked'],
              right: 1,
              why: 'A stateful firewall remembers the connection started from inside and passes its replies. A stranger starting a new connection inward would still be denied.',
            },
            {
              do: 'Ask Anneke what she would test',
              see: 'Anneke: “I try the doors that should be shut, from outside and from inside the DMZ. A rule that was never tested is a hope, not a control.”',
            },
          ],
          record: 'In your own words: why did the hacked web server fail to reach the file server?',
          after: 'The wall between zones did its job. That is the whole idea of a DMZ.',
        },
      },
      {
        code: {
          title: 'First Match Wins',
          kind: 'js',
          prompt: "Write the firewall's own decision. Each rule has an `action` ('allow' or 'deny'), a `from` zone, a `to` zone and a `port`. In a rule, the word 'any' in `from`, `to` or `port` matches anything. The `rules` list in the editor is the practice firewall from the board, with each port written as its own rule (we leave out the protocol). Keep it: the tests use it.\n\nWrite `decide(packet, rules)`. A packet looks like `{ from: 'internet', to: 'dmz', port: 443 }`. Read the rules from the top. The FIRST rule whose from, to and port all match decides: return its action. If no rule matches, return 'deny' (default deny).",
          starter: [
            "const rules = [",
            "  { action: 'allow', from: 'internet', to: 'dmz', port: 443 },",
            "  { action: 'allow', from: 'lan', to: 'internet', port: 80 },",
            "  { action: 'allow', from: 'lan', to: 'internet', port: 443 },",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 80 },",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 443 },",
            "  { action: 'deny', from: 'dmz', to: 'lan', port: 'any' },",
            "];",
            "",
            "function decide(packet, rules) {",
            "  // Read the rules from the top. The first one that",
            "  // matches decides. No match at all: deny.",
            "  return 'allow';",
            "}",
            "",
            "console.log(decide({ from: 'internet', to: 'dmz', port: 443 }, rules));",
            "console.log(decide({ from: 'internet', to: 'lan', port: 3389 }, rules));",
          ].join('\n'),
          tests: [
            { name: 'a customer reaches the web server on 443', run: "decide({ from: 'internet', to: 'dmz', port: 443 }, rules)", expect: 'allow' },
            { name: 'Remote Desktop from the internet falls to default deny', run: "decide({ from: 'internet', to: 'lan', port: 3389 }, rules)", expect: 'deny' },
            { name: 'a hacked DMZ server cannot reach the LAN', run: "decide({ from: 'dmz', to: 'lan', port: 445 }, rules)", expect: 'deny' },
            { name: 'SSH to the web server is not allowed', run: "decide({ from: 'internet', to: 'dmz', port: 22 }, rules)", expect: 'deny' },
            { name: 'staff reach the DMZ on 443', run: "decide({ from: 'lan', to: 'dmz', port: 443 }, rules)", expect: 'allow' },
            { name: 'staff browse the web on port 80', run: "decide({ from: 'lan', to: 'internet', port: 80 }, rules)", expect: 'allow' },
            { name: "'any' in a rule matches every port", run: "decide({ from: 'lan', to: 'internet', port: 80 }, [{ action: 'allow', from: 'lan', to: 'internet', port: 'any' }])", expect: 'allow' },
            { name: 'a deny-everything rule on top blocks the allow below it', run: "decide({ from: 'internet', to: 'dmz', port: 443 }, [{ action: 'deny', from: 'any', to: 'any', port: 'any' }, { action: 'allow', from: 'internet', to: 'dmz', port: 443 }])", expect: 'deny' },
          ],
          hints: [
            "Loop over the rules in order with `for (const rule of rules)`. The first match should `return` at once, so the loop stops there.",
            "A field matches when the rule says 'any' or the rule's value equals the packet's: `rule.port === 'any' || rule.port === packet.port`. Do the same for from and to.",
            "Write a helper, `function fits(ruleValue, packetValue) { return ruleValue === 'any' || ruleValue === packetValue; }`. Inside the loop: `if (fits(rule.from, packet.from) && fits(rule.to, packet.to) && fits(rule.port, packet.port)) return rule.action;`. After the loop: `return 'deny';`",
          ],
          solution: [
            "const rules = [",
            "  { action: 'allow', from: 'internet', to: 'dmz', port: 443 },",
            "  { action: 'allow', from: 'lan', to: 'internet', port: 80 },",
            "  { action: 'allow', from: 'lan', to: 'internet', port: 443 },",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 80 },",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 443 },",
            "  { action: 'deny', from: 'dmz', to: 'lan', port: 'any' },",
            "];",
            "",
            "function fits(ruleValue, packetValue) {",
            "  return ruleValue === 'any' || ruleValue === packetValue;",
            "}",
            "",
            "function decide(packet, rules) {",
            "  for (const rule of rules) {",
            "    if (fits(rule.from, packet.from) && fits(rule.to, packet.to) && fits(rule.port, packet.port)) {",
            "      return rule.action;",
            "    }",
            "  }",
            "  return 'deny';",
            "}",
            "",
            "console.log(decide({ from: 'internet', to: 'dmz', port: 443 }, rules));",
            "console.log(decide({ from: 'internet', to: 'lan', port: 3389 }, rules));",
          ].join('\n'),
          after: 'That loop is the heart of most packet filters, from a router’s access list to your home router: top to bottom, first match wins, and the last word is deny.',
        },
      },
      { say: 'Real networks drift. Someone adds a temporary “allow any any” on a Friday and it stays for five years. Review the rules on a schedule.' },
      { say: 'Another classic mistake: forwarding Remote Desktop straight from the internet to a desktop. Ransomware crews scan for exactly that open door all day.' },
      {
        check: {
          ask: 'A company runs its public web server on the same network as its payroll computers. Which change helps most?',
          replies: ['A longer password on the web server', 'Move the web server to a DMZ behind its own rules', 'Turn off the firewall logs', 'Move payroll to the DMZ'],
          right: 1,
          why: 'A DMZ keeps the most attacked machine apart from the most valuable ones, so a takeover of the web server does not reach payroll.',
        },
      },
      {
        note: {
          prompt: 'Sketch your home network in words: what devices are on it? Which should be kept apart from the others, and why?',
          example: 'Laptop and phone on the main network; smart TV and a guest’s phone on the guest network.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the traffic that is allowed still has to cross networks you do not control. How do you keep it private there? TLS, VPNs and Wi-Fi.' },
    ],
    recap: [
      'A firewall allows or denies packets by rules. Stateful firewalls remember connections and let replies back in.',
      'The list is read from the top and the first match wins, so put specific rules first and default deny last.',
      'Segments split a network into zones with firewalls between, so a break-in has a small blast radius.',
      'A DMZ holds the public servers. The internet may reach it, the DMZ may not reach the inside.',
    ],
    words: [
      { term: 'firewall', means: 'a device or program that allows or blocks traffic by rules' },
      { term: 'stateful', means: 'a firewall that tracks connections and lets replies to allowed ones back in' },
      { term: 'default deny', means: 'the last rule: anything not allowed on purpose is blocked' },
      { term: 'segmentation', means: 'splitting a network into zones, so trouble in one does not reach the rest' },
      { term: 'DMZ', means: 'a middle zone for public-facing servers, walled off from the inside network' },
      { term: 'blast radius', means: 'how much a single break-in can damage' },
    ],
    homework: {
      deed: 'Check your own firewall and your router’s settings',
      how: 'On your computer, find the built-in firewall (Windows Security, or System Settings on a Mac) and confirm it is on. Then log in to your home router (its address is often on a sticker) and check three things: the admin password is not the default, the firmware is current, and port forwarding has no rule you do not recognize. Write what you found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cyb202-3',
    title: 'Protecting Data in Transit: TLS, VPNs and Wi-Fi',
    minutes: 14,
    goals: [
      'Describe what TLS does in a connection and what it leaves visible',
      'Say what a VPN does and what it does not',
      'Pick safe Wi-Fi settings and recognize an evil twin',
    ],
    steps: [
      {
        say: 'Welcome back. A firewall guards your network’s edge. But data also crosses networks you do not own: cafe Wi-Fi, an ISP, the internet. Protect it how?',
        board: {
          title: 'CYB 202 · Lesson 3: Data in transit',
          lines: [
            'Three dangers: reading, changing, impersonating',
            'TLS: what it does, what it leaves visible',
            'VPNs: an encrypted tunnel',
            'Wi-Fi: safe settings, evil twins',
          ],
        },
      },
      { say: 'Anyone in the path can read your traffic, change it, or pose as the site you want. Doing that to both ends at once is a man-in-the-middle attack.' },
      {
        say: 'The answer for the web is TLS, Transport Layer Security. HTTPS is just HTTP carried inside TLS. Here is what happens in the first moments of a visit.',
        board: {
          title: 'A TLS connection in five steps',
          lines: [
            '1  Browser: Client Hello (versions, ciphers it knows)',
            '2  Server: sends its certificate',
            '3  Browser checks it: trusted issuer, right name, in date',
            '4  Both agree a fresh secret key for this visit',
            '5  Everything after is encrypted with that key',
          ],
        },
      },
      { say: 'You met this in Fundamentals. Public-key math proves who the server is and agrees on a key. Then fast symmetric encryption carries the data.' },
      { say: 'The current version is TLS 1.3, from 2018. TLS 1.2 is still acceptable. The older SSL, TLS 1.0 and TLS 1.1 are retired and should be turned off.' },
      {
        say: 'Now, honesty. TLS is strong, but it does not hide everything. Know exactly where its protection ends.',
        board: {
          title: 'What TLS hides and shows',
          lines: [
            'Hidden: the pages, the form data, the passwords',
            'Visible: the server’s IP address, and often its name',
            'Visible: when you connected and about how much data',
            'Not protected: what happens at either end of the line',
          ],
        },
      },
      { say: 'That last line matters. TLS protects the road, not the buildings. A virus on your laptop sees everything before it is encrypted.' },
      { say: 'A man-in-the-middle needs the browser to accept a bad certificate. Expired, wrong name or unknown issuer bring a warning page. Never click through.' },
      {
        check: {
          ask: 'On cafe Wi-Fi you visit an HTTPS banking site. What can someone capturing the Wi-Fi traffic still learn?',
          replies: ['Your password', 'Your account balance', 'That you connected to the bank’s server, and how much data moved', 'Nothing at all'],
          right: 2,
          why: 'TLS hides the content, the passwords and the balance. It does not hide which server you reached, when, or roughly how much data went back and forth.',
        },
      },
      {
        say: 'A VPN, a virtual private network, builds an encrypted tunnel from your device to a VPN server. Everything you send goes inside the tunnel.',
        board: {
          title: 'VPNs',
          lines: [
            'Remote access: an employee tunnels into the office',
            'Site to site: two offices joined over the internet',
            'Common protocols: IPsec, OpenVPN, WireGuard',
            'Traffic is unwrapped at the VPN server, not at the site',
          ],
        },
      },
      { say: 'Companies use VPNs so staff can reach internal systems from home. The tunnel makes the internet act like a private cable to the office.' },
      { say: 'A consumer VPN moves trust from the cafe to the VPN company, which sees where you go. It is not anonymity, and it will not stop phishing or malware.' },
      {
        check: {
          ask: 'An ad promises “a VPN makes you completely safe online.” Which reply is most accurate?',
          replies: ['True: nothing can hurt you in a tunnel', 'Partly: it hides traffic from the local network, not from the VPN firm or malware', 'False: VPNs do nothing', 'True, as long as you pay'],
          right: 1,
          why: 'A VPN encrypts the part between you and the VPN server. It does not protect you from a fake login page, a bad download, or from the provider itself.',
        },
      },
      {
        say: 'Wi-Fi has its own security ladder. Each rung up fixed a flaw in the one below. The name is the label on the router’s setting.',
        board: {
          title: 'Wi-Fi security, worst to best',
          lines: [
            'Open: no encryption on the air at all',
            'WEP: 1990s, broken, cracked in minutes. Never use',
            'WPA: old, retired',
            'WPA2 (AES): sound with a long passphrase',
            'WPA3: best; resists offline password guessing',
          ],
        },
      },
      { say: 'At home, WPA2 or WPA3 with a long passphrase is right. Offices use the enterprise kind: each person has their own login, not one shared password.' },
      { say: 'One more trap: the evil twin. An attacker sets up an access point named like the cafe’s. Phones that remember the name join it on their own.' },
      {
        solve: {
          title: 'Why WPS was a bad idea',
          prompt: 'Wi-Fi Protected Setup (WPS) used an 8-digit PIN whose last digit is a checksum. It confirms the first 4 digits and the next 3 separately. Worst case, how many guesses is that?',
          answer: 11000,
          unit: 'guesses',
          hints: [
            'The first 4 digits have 10⁴ possibilities and are checked on their own.',
            'The next 3 digits have 10³ possibilities. Add the two, not multiply.',
          ],
          solution: 'If the two halves were checked together it would be 10⁷ = 10,000,000 guesses. Checked separately: 10⁴ + 10³ = 10,000 + 1,000 = 11,000. Hours, not years.',
          after: 'That flaw is why you should turn WPS off on your router.',
        },
      },
      {
        lab: {
          title: 'Choosing a network at the cafe',
          at: 1,
          intro: 'Come to the network bench. Anneke has set up a practice cafe. Let’s see what a careful person does here.',
          steps: [
            {
              do: 'Scan for networks',
              see: 'The list shows “CafeGuest” twice: one with a modest signal, one much stronger. Both are open, with no lock. A third, “CafeStaff”, has a lock.',
            },
            {
              do: 'Think about the two CafeGuests',
              ask: 'Two open networks share one name, and one is unusually strong. What might the strong one be?',
              replies: ['A faster router', 'An evil twin set up by an attacker', 'A guest network for the staff'],
              right: 1,
              why: 'An attacker with a laptop can copy the name and shout louder. If you join, everything you send passes through their machine. Ask the cafe for the exact network.',
            },
            {
              do: 'Join one and open an http:// page',
              ask: 'On an open network you visit a plain http:// page. Who nearby can read it?',
              replies: ['No one: it is private', 'Anyone listening on that network', 'Only the cafe owner'],
              right: 1,
              why: 'Open Wi-Fi has no encryption, and plain HTTP adds none. Anyone with Wireshark in range can read it.',
            },
            {
              do: 'Repeat with an https:// page',
              see: 'The capture now shows a Client Hello, a certificate and unreadable Application Data. The listener sees the site’s address and the amount of data, not the pages or the password.',
            },
            {
              do: 'Set up the practice home router',
              ask: 'Which setup is best for a home router?',
              replies: ['WEP, because it is the oldest and best tested', 'Open, so guests can join easily', 'WPA3 or WPA2, a long passphrase, WPS off, a new admin password'],
              right: 2,
              why: 'Strong encryption, a long passphrase, no WPS and no default admin login close the common doors. WEP and open networks offer no real protection.',
            },
          ],
          record: 'In your own words: write your rule for using Wi-Fi away from home.',
          after: 'Join the right network, use HTTPS, and be careful of what you do on any network you do not control.',
        },
      },
      { say: 'At home: change the router’s admin password, install updates, turn off WPS, and put smart gadgets on a guest network, as you learned last lesson.' },
      {
        explain: {
          ask: 'In your own words: what does TLS protect, and what does it leave visible to someone watching the network?',
          look: ['encrypt', 'content', 'address', 'visible'],
          model: 'TLS encrypts the content, such as pages and passwords, so a watcher cannot read or change it. It still leaves visible which server I connected to, when, and about how much data moved.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson: even with walls and tunnels, attackers get in. So the real skill is catching them. Alerts, logs and a new idea called zero trust.' },
    ],
    recap: [
      'TLS proves the server’s identity with a certificate, agrees a fresh key and encrypts the rest. Use TLS 1.2 or 1.3.',
      'TLS hides content but shows the server, the timing and roughly the size. It protects the road, not the ends.',
      'A VPN tunnels your traffic to the VPN server. It helps on untrusted networks but is not anonymity or antivirus.',
      'Use WPA2 or WPA3 with a long passphrase, turn off WPS, never use WEP, and beware an evil twin.',
    ],
    words: [
      { term: 'TLS', means: 'Transport Layer Security: the encryption that protects HTTPS and much else' },
      { term: 'man-in-the-middle', means: 'an attack where someone sits between two parties, reading or changing what passes' },
      { term: 'VPN', means: 'virtual private network: an encrypted tunnel from your device to a VPN server' },
      { term: 'WPA3', means: 'the newest Wi-Fi security standard, the best choice' },
      { term: 'WPS', means: 'Wi-Fi Protected Setup: a PIN shortcut with a design flaw; turn it off' },
      { term: 'evil twin', means: 'a rogue access point that copies the name of a real one' },
    ],
    homework: {
      deed: 'Audit your Wi-Fi and a site’s certificate',
      how: 'Log in to your router and write down the Wi-Fi security type. If it is not WPA2 or WPA3, change it, and make sure WPS is off. Then open a site you use, click the padlock, and read who the certificate was issued to and when it expires. Note whether the site uses TLS 1.3 (the padlock’s connection details or your browser’s developer tools show it).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cyb202-4',
    title: 'Catching Intruders: IDS, Logs and Zero Trust',
    minutes: 14,
    goals: [
      'Say what an intrusion detection system and a SIEM do',
      'Read log lines and tell noise from trouble',
      'Explain zero trust and why “inside the network” is no longer enough',
    ],
    steps: [
      {
        say: 'Welcome back, last lesson of Network Security. Walls and tunnels will fail someday. So the other half of defense is noticing quickly when they do.',
        board: {
          title: 'CYB 202 · Lesson 4: Catching intruders',
          lines: [
            'IDS and IPS: sensors that watch traffic',
            'Logs and the SIEM: the written record',
            'Noise or trouble? A triage routine',
            'Zero trust: never assume, always verify',
          ],
        },
      },
      { say: 'Zeke says most alerts are noise. He is right, and the great danger is the opposite mistake: one real alert lost in a thousand false ones.' },
      {
        say: 'An intrusion detection system, an IDS, watches traffic or activity and raises an alert. An IPS sits inline and can block as well.',
        board: {
          title: 'Kinds of IDS',
          lines: [
            'IDS: watches and alerts. IPS: also blocks',
            'Network-based: sits on the wire (Suricata, Snort)',
            'Host-based: sits on one machine',
            'Signature: matches known bad patterns',
            'Anomaly: flags what is unusual for this network',
          ],
        },
      },
      { say: 'Signatures are precise but only know yesterday’s attacks. Anomaly detection can catch new ones, but it flags a lot of harmless oddities as well.' },
      { say: 'A network sensor cannot read inside TLS: it sees who and how much. That is why endpoint tools on each computer matter too.' },
      {
        say: 'Every alert is one of four things. Two are the system being right, two are it being wrong. Learn the names and the costs.',
        board: {
          title: 'Four outcomes',
          lines: [
            'True positive: alert, real attack. Good',
            'True negative: quiet, nothing there. Good',
            'False positive: alert, but harmless. Wastes time',
            'False negative: quiet, but real attack. The dangerous one',
          ],
        },
      },
      {
        solve: {
          title: 'How many alerts are real?',
          prompt: 'A sensor sees 100,000 harmless events a day and wrongly flags 1% of them. It also sees 20 real attacks and catches all 20. What percent of its alerts are real?',
          answer: 2,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'False alerts: 1% of 100,000 harmless events.',
            '1,000 false plus 20 real is 1,020 alerts. What share of 1,020 is 20?',
          ],
          solution: 'False alerts = 0.01 × 100,000 = 1,000. Real alerts = 20. Total = 1,020. Real share = 20 ÷ 1,020 = 1.96%, about 2%.',
          after: 'A sensor that is 99% right still buries you: 98 of every 100 alerts are noise. That is why tuning matters.',
        },
      },
      { say: 'Alerts are only a starting point. The proof lives in logs: the firewall’s, each server’s sign-in records, the DNS server’s, the web server’s.' },
      { say: 'A SIEM (security information and event management) collects all those logs in one place, lines them up by time and alerts when they add up.' },
      { say: 'Clocks matter. If two machines disagree by five minutes, your timeline is wrong. That is why every device syncs its time. And no log means no case.' },
      {
        say: 'Here is what a few lines look like. Read them top to bottom as a story. One line in here is the one that matters.',
        board: {
          title: 'A sign-in log for the VPN',
          lines: [
            'Dec 03 03:12:41 vpn  FAIL user=admin src=203.0.113.50',
            'Dec 03 03:12:43 vpn  FAIL user=admin src=203.0.113.50',
            '  ... 48 more FAIL lines, two seconds apart ...',
            'Dec 03 03:14:21 vpn  OK   user=admin src=203.0.113.50',
            'Dec 03 03:14:40 fs01 READ user=admin 4,200 files',
          ],
        },
      },
      { say: 'Fifty failures are normal noise on the internet. A success right after, at 3 a.m., from a stranger’s address, then a mass file read: a break-in.' },
      {
        check: {
          ask: 'In the log on the board, which line is the one that should make you act?',
          replies: ['The first FAIL line', 'The OK line after the failures', 'Any single FAIL line', 'None: failures are all normal'],
          right: 1,
          why: 'Failures by themselves are routine. The success that follows them, from the same outside address, means the guessing worked.',
        },
      },
      {
        code: {
          title: 'Failures, Then a Success',
          kind: 'js',
          prompt: "A SIEM rule is a few lines of code. Write one. The sign-in log is a list of entries like `{ at: '03:12:41', result: 'FAIL', user: 'admin', src: '203.0.113.50' }`, oldest first. `result` is 'FAIL' or 'OK'.\n\nWrite `suspects(log, limit)`. Read down the log, counting each address's (`src`'s) FAILs so far. When an OK comes from an address that already has at least `limit` FAILs, that address is a suspect. Return an array of the suspects' addresses, each once, in the order their OK appeared. Failures with no success after them are not suspects. Keep the `log` list in the editor: the tests use it.",
          starter: [
            "const log = [",
            "  { at: '03:12:41', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:43', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:44', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:45', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:46', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:47', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:48', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:49', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:14:21', result: 'OK', user: 'admin', src: '203.0.113.50' },",
            "  { at: '09:01:10', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:01:25', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:01:40', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:02:03', result: 'OK', user: 'dana', src: '192.168.1.40' },",
            "];",
            "",
            "function suspects(log, limit) {",
            "  const found = [];",
            "  // Count each src's FAILs as you go. An OK from a src",
            "  // with at least `limit` FAILs: add it (once).",
            "  return found;",
            "}",
            "",
            "console.log(suspects(log, 5));",
          ].join('\n'),
          tests: [
            { name: 'five failures, then a success: the attacker is caught', run: 'suspects(log, 5)', expect: ['203.0.113.50'] },
            { name: 'with a limit of 3, Dana’s typos count too, in order', run: 'suspects(log, 3)', expect: ['203.0.113.50', '192.168.1.40'] },
            { name: 'failures with no success are not suspects', run: 'suspects(log, 3).includes(\'198.51.100.7\')', expect: false },
            { name: 'an empty log has no suspects', run: 'suspects([], 5)', expect: [] },
            { name: 'a success BEFORE the failures does not count', run: "suspects([{ at: '1', result: 'OK', src: '10.0.0.5' }, { at: '2', result: 'FAIL', src: '10.0.0.5' }, { at: '3', result: 'FAIL', src: '10.0.0.5' }], 2)", expect: [] },
            { name: 'each address is listed once', run: "suspects([{ at: '1', result: 'FAIL', src: '10.0.0.9' }, { at: '2', result: 'OK', src: '10.0.0.9' }, { at: '3', result: 'OK', src: '10.0.0.9' }], 1)", expect: ['10.0.0.9'] },
          ],
          hints: [
            "Keep the counts in an object: `const fails = {};`. Loop over the log with `for (const entry of log)`.",
            "On a FAIL: `fails[entry.src] = (fails[entry.src] || 0) + 1;`. The `|| 0` gives 0 for an address not seen yet (its count is still undefined). On an OK, look up `fails[entry.src] || 0` and compare it with `limit`.",
            "`found.includes(x)` is true when x is already in the list. On an OK: `if ((fails[entry.src] || 0) >= limit && !found.includes(entry.src)) found.push(entry.src);`. After the loop, return found.",
          ],
          solution: [
            "const log = [",
            "  { at: '03:12:41', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:43', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:44', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:45', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:46', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:47', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:12:48', result: 'FAIL', user: 'root', src: '198.51.100.7' },",
            "  { at: '03:12:49', result: 'FAIL', user: 'admin', src: '203.0.113.50' },",
            "  { at: '03:14:21', result: 'OK', user: 'admin', src: '203.0.113.50' },",
            "  { at: '09:01:10', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:01:25', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:01:40', result: 'FAIL', user: 'dana', src: '192.168.1.40' },",
            "  { at: '09:02:03', result: 'OK', user: 'dana', src: '192.168.1.40' },",
            "];",
            "",
            "function suspects(log, limit) {",
            "  const found = [];",
            "  const fails = {};",
            "  for (const entry of log) {",
            "    if (entry.result === 'FAIL') {",
            "      fails[entry.src] = (fails[entry.src] || 0) + 1;",
            "    } else if ((fails[entry.src] || 0) >= limit && !found.includes(entry.src)) {",
            "      found.push(entry.src);",
            "    }",
            "  }",
            "  return found;",
            "}",
            "",
            "console.log(suspects(log, 5));",
          ].join('\n'),
          after: 'Real SIEMs ship a rule like this one, often called “brute force followed by success.” The limit is the tuning: too low and Dana’s typos page Zeke at night, too high and a careful attacker slips under it.',
        },
      },
      {
        lab: {
          title: 'Three alerts: noise or trouble?',
          at: 2,
          intro: 'Back to the watch wall. Zeke has three alerts waiting for his call. Decide each one, then we will see the routine.',
          steps: [
            {
              do: 'Read alert 1',
              ask: 'Dana, who works days, logs in at 9:02 a.m. from the office address after 3 typos. Alert: “3 failed logins.” Noise or trouble?',
              replies: ['Trouble: any failed login is an attack', 'Noise: a known user, normal hours, normal place', 'Trouble: she must be locked out for good'],
              right: 1,
              why: 'Context says it is normal: a known person, the usual place and time, and a success after three typos. Stay alert, but do not chase it.',
            },
            {
              do: 'Read alert 2',
              ask: 'A shared “admin” login succeeds at 3:14 a.m. from 203.0.113.50 after fifty failures, then reads 4,200 files. Noise or trouble?',
              replies: ['Noise: failed logins are common', 'Trouble: it looks like a guessed password and data theft', 'Noise: it is probably a scheduled backup'],
              right: 1,
              why: 'Failures then success, an unusual hour, an unknown address and a mass read are four red flags together. Escalate now.',
            },
            {
              do: 'Read alert 3',
              ask: 'One office PC asks for 300 random-looking domain names a minute, such as xkqpzv.example. The user says it was idle. What is the best step?',
              replies: ['Ignore it: DNS is harmless', 'Reboot the PC and close the alert', 'Investigate the PC: it may be infected and calling out'],
              right: 2,
              why: 'A machine making hundreds of odd lookups on its own often has malware looking for its controller. Isolate and look, but do not wipe it yet.',
            },
            {
              do: 'Ask Zeke for his routine',
              see: 'Zeke: “First validate: is it real? Then scope: what else did it touch? Then escalate or contain. Then write it all down with times. Same four steps every time.”',
            },
          ],
          record: 'In your own words: what made alert 2 trouble when alert 1 was not?',
          after: 'Context decides. The same log line can be nothing, or the whole case.',
        },
      },
      {
        say: 'Now a bigger idea. The old model was a castle: a tough wall, and trust for anyone inside. Attackers learned one stolen login is the drawbridge.',
        board: {
          title: 'Zero trust',
          lines: [
            'Old idea: inside the network means trusted',
            'Zero trust: never trust, always verify',
            'Check the user, the device and the request, every time',
            'Give access to one app at a time, least privilege',
            'Assume a breach: log everything, segment small',
          ],
        },
      },
      { say: 'A classic VPN puts you on the whole office network. Zero trust gives you only the one app you need, if your laptop is healthy and you passed MFA.' },
      { say: 'The U.S. standards body NIST wrote it up as Special Publication 800-207. It is not a product you buy. It is a way of designing, with no default trust.' },
      {
        check: {
          ask: 'A user inside the office tries to open the payroll system from a laptop that has not been updated in a year. A zero-trust design should...',
          replies: ['Allow it: they are inside the building', 'Verify the user and the device’s health, then decide, and block the old laptop', 'Allow it because they used a VPN', 'Ignore the request'],
          right: 1,
          why: 'Zero trust does not care where you sit. Every request is checked for who, what device and how healthy, and an unpatched laptop fails.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do defenders rely on logs and alerts as well as firewalls, and what does zero trust change?',
          look: ['detect', 'inside', 'verify', 'breach'],
          model: 'Firewalls try to keep attackers out, but some get in anyway, so logs and alerts let defenders detect them quickly. Zero trust stops assuming that anything inside the network is safe and verifies every request.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Network Security: read the traffic, wall the zones, protect the road, catch what slips by, trust nothing by default. Ethical Hacking is next.' },
    ],
    recap: [
      'An IDS watches and alerts, an IPS also blocks. Signature detection knows known attacks. Anomaly detection finds the unusual but is noisier.',
      'Even a 99% accurate sensor can be mostly noise when attacks are rare. False negatives are the dangerous errors.',
      'Logs hold the story. A SIEM gathers and correlates them, and clocks must agree. Triage: validate, scope, escalate or contain, document.',
      'Zero trust means never trust and always verify the user, the device and the request, with least privilege for each app.',
    ],
    words: [
      { term: 'IDS', means: 'intrusion detection system: watches traffic or hosts and raises alerts' },
      { term: 'IPS', means: 'intrusion prevention system: an IDS that sits inline and can block' },
      { term: 'false positive', means: 'an alert about something harmless' },
      { term: 'false negative', means: 'a real attack that raised no alert' },
      { term: 'SIEM', means: 'a system that gathers logs from everywhere, correlates them and raises alerts' },
      { term: 'triage', means: 'sorting alerts quickly: validate, scope, then escalate or contain' },
      { term: 'zero trust', means: 'a design with no trust by default: verify every user, device and request' },
    ],
    homework: {
      deed: 'Read your own computer’s sign-in log for odd entries',
      how: 'On Windows open Event Viewer, then Windows Logs, Security, and look for Event ID 4625 (failed sign-ins) and 4624 (successful ones). On a Mac or Linux open Console or run the last command. Note the times and any sign-in you do not recognize. Then write a four-line triage note for one entry: what it is, what else it touched, whether to act, and your time.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which Wireshark display filter shows only packets to or from port 443?',
    replies: ['http.443', 'ip.addr == 443', 'tcp.port == 443', 'port == secure'],
    right: 2,
    why: 'tcp.port == 443 matches either end of a TCP connection on that port. The other forms are not valid filters, or they mean something else.',
  },
  {
    ask: 'A capture shows three packets: SYN, then SYN/ACK, then one more. What does the third packet complete?',
    replies: ['The TCP handshake', 'A DNS lookup', 'A TLS certificate check', 'A firewall rule'],
    right: 0,
    why: 'SYN, SYN/ACK, ACK is the TCP three-way handshake. After the final ACK both sides are ready to send data.',
  },
  {
    ask: 'A capture shows “user=ana&pass=blue-fox” as readable text in a login request. What does that tell you?',
    replies: ['The site uses a strong firewall', 'The login travelled in plain text, with no TLS', 'The password was salted', 'The capture is corrupt'],
    right: 1,
    why: 'Anyone who can capture the packets can read that login. Encrypted TLS would show only scrambled bytes.',
  },
  {
    ask: 'A firewall’s rules are: 1 “deny any any,” 2 “allow tcp any to the web server on 443.” A visitor tries the web server on 443. What happens?',
    replies: ['It is allowed by rule 2', 'It is allowed because it is TCP', 'The firewall asks the user', 'It is denied by rule 1, which matches first'],
    right: 3,
    why: 'First match wins. “deny any any” matches every packet, so rule 2 is never reached. The default deny belongs last.',
  },
  {
    ask: 'Which machine belongs in a DMZ?',
    replies: ['The payroll database', 'The public web server', 'The staff laptops', 'The backup drive'],
    right: 1,
    why: 'The DMZ holds machines the internet must reach. They are the most attacked, so they sit apart from internal systems.',
  },
  {
    ask: 'A staff laptop opens a site on port 443 and the reply comes back through a stateful firewall with no inbound rule. Why is it allowed?',
    replies: ['The firewall remembers the connection started from inside', 'Replies are never filtered', 'Port 443 is always open from outside', 'The laptop turned off the firewall'],
    right: 0,
    why: 'A stateful firewall tracks connections and lets the replies to ones started from inside. A new connection from outside would still be denied.',
  },
  {
    ask: 'Someone on a cafe’s Wi-Fi watches your traffic while you use an HTTPS site. What can they NOT see?',
    replies: ['That you connected to the site’s server', 'When you connected', 'Roughly how much data moved', 'The password you typed'],
    right: 3,
    why: 'TLS encrypts the content, including passwords. The server’s address, the timing and the size stay visible.',
  },
  {
    ask: 'Which statement about a consumer VPN is most accurate?',
    replies: ['It makes you anonymous', 'It stops phishing and malware', 'It encrypts traffic to the VPN server, and the provider can still see where it goes', 'It replaces HTTPS'],
    right: 2,
    why: 'A VPN moves trust from the local network to the VPN company. It does not stop a fake login page or a bad download.',
  },
  {
    ask: 'A sensor watches 50,000 harmless events a day and wrongly flags 1%. About how many false alerts is that each day?',
    replies: ['5', '50', '5,000', '500'],
    right: 3,
    why: '1% of 50,000 is 500. Even a very accurate sensor produces many false alerts when most traffic is harmless.',
  },
  {
    ask: 'Which best describes zero trust?',
    replies: ['Never trust by default: verify every user, device and request', 'Trust anything inside the office network', 'Block all traffic forever', 'Use a VPN for everyone'],
    right: 0,
    why: 'Zero trust drops the idea that the inside is safe. Every request is checked and each person gets only the access they need.',
  },
];
