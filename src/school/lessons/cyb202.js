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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cyb202-5',
    title: 'Following a Conversation in a Capture',
    minutes: 13,
    goals: [
      'Follow one TCP stream and read what the two machines said',
      'Use flag and conversation views to spot a port scan',
      'Check a capture for a story you can back with packet numbers',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned to find packets. Now you practice reading them until a capture tells you a story you can prove.',
        board: {
          title: 'CYB 202 · Lesson 5: Following a conversation',
          lines: [
            'Follow a stream: read one conversation whole',
            'Flags: SYN, ACK and RST tell you who is knocking',
            'Conversations: who talked most, to whom',
            'Back every claim with packet numbers',
          ],
        },
      },
      { say: 'A packet list is like a stack of torn pages. Wireshark can tape one conversation back together for you. That is Follow TCP Stream.' },
      { say: 'Right-click a packet, choose Follow, then TCP Stream. A window shows both sides in order, the client in one color and the server in another.' },
      { say: 'Say the stream is plain HTTP. You read the request, the reply and any form data like a printed page. Say it is TLS. You see scrambled bytes.' },
      {
        say: 'Flags are the next skill. Every TCP packet carries small switches. Learn four of them and half of every capture starts to make sense.',
        board: {
          title: 'TCP flags you will read all career',
          lines: [
            'SYN   "I want to open a connection"',
            'ACK   "I got your data"',
            'FIN   "I am done, closing politely"',
            'RST   "No. Reset. Nothing is listening here"',
          ],
        },
      },
      { say: 'Here is the case. A machine asks to connect and gets an RST back. That is a closed door. A SYN/ACK back means the door is open and someone answers.' },
      {
        say: 'A port scan is someone trying many doors fast. In a capture it has a clear look. The filter on the board finds every first knock, the bare SYN.',
        board: {
          title: 'Finding the knocks',
          lines: [
            'tcp.flags.syn == 1 && tcp.flags.ack == 0      bare SYNs',
            'tcp.flags.reset == 1                          resets',
            'Statistics > Conversations                    who talks to whom',
            'Sort by Packets: the loudest pair rises to the top',
          ],
        },
      },
      {
        check: {
          ask: 'One host sends 400 bare SYNs in ten seconds, each to a different port on one server. Most come back RST. What is this most likely?',
          replies: ['A port scan looking for open doors', 'A busy web page loading', 'A file download', 'A normal TLS handshake'],
          right: 0,
          why: 'Many bare SYNs to many different ports, mostly refused, is the fingerprint of a scan. A real web page would use a few connections to one port.',
        },
      },
      { say: 'Scans are not always an attack. Your own security team scans on purpose, with permission. So you ask: do I know this source? Is it on the schedule?' },
      {
        solve: {
          title: 'Count the knocks per second',
          prompt: 'In a capture, host 192.168.1.77 sent 600 bare SYN packets to 192.168.1.5 between 14:00:00 and 14:00:12, a span of 12 seconds. How many SYNs per second is that?',
          answer: 50,
          unit: 'SYNs per second',
          hints: [
            'Divide the packet count by the number of seconds.',
            '600 divided by 12.',
          ],
          solution: '600 SYNs ÷ 12 seconds = 50 SYNs per second. A person browsing makes a handful of connections a second at most, so 50 a second to one machine stands out.',
          after: 'A rate turns a feeling into a fact. Always write the number down.',
        },
      },
      { say: 'The Conversations window helps when the capture is huge. It lists each pair of addresses with packets and bytes. The top rows are the loud ones.' },
      { say: 'Loud is not the same as bad. A backup job is loud. A video call is loud. Ask the same question every time: is this expected for this machine?' },
      {
        lab: {
          title: 'Follow a stream, then read a scan',
          at: 2,
          intro: 'Zeke has two captures on the watch wall. One is a login, one is a puzzle. Read them with the tools we just met.',
          steps: [
            {
              do: 'Follow the TCP stream of packet 31',
              see: 'A page of text opens. The client side shows POST /login. The server side shows a reply and a session cookie. Every line is readable because it is plain HTTP.',
            },
            {
              do: 'Check the stream length',
              ask: 'The stream window says 3 packets out and 5 packets back, 2,400 bytes total. What does that tell you?',
              replies: ['It was a tiny exchange, a login and a reply', 'It is a huge file transfer', 'It is an attack'],
              right: 0,
              why: 'Eight packets and 2,400 bytes is small. Size and count tell you the kind of conversation before you read a word.',
            },
            {
              do: 'Apply the bare SYN filter to the second capture',
              see: 'The list shows 60 lines. All come from 192.168.1.77, to 192.168.1.5, and every destination port is different: 21, 22, 23, 25, 53, 80 and on.',
            },
            {
              do: 'Count the resets',
              ask: 'Of the 60 SYNs, 57 get an RST and 3 get a SYN/ACK (ports 22, 80 and 443). What does that tell you?',
              replies: ['The scanner found three open services on that machine', 'The machine is broken', 'The scan failed completely'],
              right: 0,
              why: 'Resets mean closed. A SYN/ACK means open. The three answers are the services the machine really offers, which is exactly what the scanner wanted to learn.',
            },
          ],
          record: 'In your own words: which two numbers would you put in a report about this scan?',
          after: 'Source, count, rate, open ports. That is the core of an analyst’s note.',
        },
      },
      {
        say: 'Now you write the detector. Real tools do this in code. Count the distinct ports each source tried, and flag the ones past a limit.',
        board: {
          title: 'A scan detector, in words',
          lines: [
            'For each bare SYN, note the source and the port',
            'Keep a set of distinct ports per source',
            'If a source passes the limit, call it a scanner',
          ],
        },
      },
      {
        code: {
          title: 'Spot the scanner',
          kind: 'js',
          prompt: 'Write `scanners(packets, limit)`. Each packet is `{ src, port }`, one bare SYN. Return an array of the sources that tried MORE than `limit` different ports, in the order they first passed it. A source that hits the same port again and again is not scanning, so count each port once.',
          starter: [
            "const packets = [",
            "  { src: '192.168.1.77', port: 21 },",
            "  { src: '192.168.1.20', port: 443 },",
            "  { src: '192.168.1.77', port: 22 },",
            "  { src: '192.168.1.20', port: 443 },",
            "  { src: '192.168.1.77', port: 23 },",
            "  { src: '192.168.1.77', port: 80 },",
            "];",
            "",
            "function scanners(packets, limit) {",
            "  // keep the distinct ports of each source; flag a source past the limit",
            "  return [];",
            "}",
            "",
            "console.log(scanners(packets, 3));",
          ].join('\n'),
          tests: [
            { name: 'flags the source that tried four ports', run: 'scanners(packets, 3)', expect: ['192.168.1.77'] },
            { name: 'a lower limit still flags only the scanner', run: 'scanners(packets, 1)', expect: ['192.168.1.77'] },
            { name: 'repeat visits to one port are not a scan', run: "scanners([{ src: 'a', port: 80 }, { src: 'a', port: 80 }, { src: 'a', port: 80 }], 1)", expect: [] },
            { name: 'a source is listed once', run: "scanners([{ src: 'a', port: 1 }, { src: 'a', port: 2 }, { src: 'a', port: 3 }, { src: 'a', port: 4 }], 2)", expect: ['a'] },
            { name: 'two scanners come in the order they passed the limit', run: "scanners([{ src: 'b', port: 1 }, { src: 'a', port: 1 }, { src: 'a', port: 2 }, { src: 'b', port: 2 }], 1)", expect: ['a', 'b'] },
            { name: 'no packets, no scanners', run: 'scanners([], 3)', expect: [] },
          ],
          hints: [
            'Use an object that maps each source to a Set of ports: `seen[p.src] = seen[p.src] || new Set()`.',
            'Add the port with `.add(p.port)`. A Set keeps each value once. Its size is `.size`.',
            'After adding, if `seen[p.src].size > limit` and the source is not in `found` yet, push it.',
          ],
          solution: [
            "const packets = [",
            "  { src: '192.168.1.77', port: 21 },",
            "  { src: '192.168.1.20', port: 443 },",
            "  { src: '192.168.1.77', port: 22 },",
            "  { src: '192.168.1.20', port: 443 },",
            "  { src: '192.168.1.77', port: 23 },",
            "  { src: '192.168.1.77', port: 80 },",
            "];",
            "",
            "function scanners(packets, limit) {",
            "  const seen = {};",
            "  const found = [];",
            "  for (const p of packets) {",
            "    seen[p.src] = seen[p.src] || new Set();",
            "    seen[p.src].add(p.port);",
            "    if (seen[p.src].size > limit && !found.includes(p.src)) found.push(p.src);",
            "  }",
            "  return found;",
            "}",
            "",
            "console.log(scanners(packets, 3));",
          ].join('\n'),
          after: 'An intrusion detection system does this at scale. The limit is a tuning choice, just as in the log rule from Unit 1.',
        },
      },
      {
        check: {
          ask: 'You write “a scan happened” in a report. What makes that claim solid enough for another analyst to check?',
          replies: ['A feeling that the traffic looked odd', 'The source address, the packet numbers, the count and the time span', 'A screenshot of the whole screen', 'The name of the user, guessed from the address'],
          right: 1,
          why: 'Another analyst should be able to open the same capture, jump to your packet numbers and see the same thing. Facts you can point to beat impressions.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the flags tell an open port from a closed one, and why does a scan look different from a web page?',
          look: ['SYN', 'RST', 'ports', 'open'],
          model: 'An open port answers a SYN with a SYN/ACK. A closed one answers with an RST. A scan sends bare SYNs to many different ports in a short time, while a web page uses a few connections to one or two ports.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the target is the rule list itself. You will read a messy firewall and find where it lies to you.' },
    ],
    recap: [
      'Follow TCP Stream tapes one conversation back together. Plain text reads like a page, and TLS shows scrambled bytes.',
      'Flags tell the story: SYN opens, ACK confirms, FIN closes politely and RST refuses. SYN/ACK means open, RST means closed.',
      'A scan is many bare SYNs to many ports, mostly refused, from one source. Count the ports and work out the rate.',
      'Back every finding with source, packet numbers, count and time, so another analyst can check it.',
    ],
    words: [
      { term: 'TCP stream', means: 'all the packets of one conversation, put back in order' },
      { term: 'flag', means: 'a small switch in a TCP packet, such as SYN, ACK, FIN or RST' },
      { term: 'RST', means: 'a reset: the machine refuses the connection' },
      { term: 'port scan', means: 'trying many ports on a machine to learn which are open' },
      { term: 'conversation', means: 'the traffic between one pair of addresses, as Wireshark totals it' },
    ],
    homework: {
      deed: 'Capture a visit and follow its stream in Wireshark',
      how: '1) On your own computer, start a Wireshark capture. 2) Visit http://example.com (plain HTTP) in a browser, then stop the capture. Newer browsers may switch to https on their own; if you see a padlock and no readable page, run `curl http://example.com` in a terminal instead. 3) Filter with http, right-click the GET packet, choose Follow, TCP Stream, and read the page. 4) Open Statistics, then Conversations, and note the top pair by packets. 5) Save a screenshot and two lines on what you saw. Capture only your own traffic.',
      link: 'https://www.wireshark.org/docs/wsug_html_chunked/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cyb202-6',
    title: 'Reading a Messy Rule List',
    minutes: 13,
    goals: [
      'Work out how many addresses a rule covers from its slash number',
      'Find a rule that can never fire because an earlier one shadows it',
      'Fix a rule list so it is narrow, ordered and ends in default deny',
    ],
    steps: [
      {
        say: 'Real rule lists are not clean. They grow for years. Today you inherit a messy one and fix it the way a careful engineer does.',
        board: {
          title: 'CYB 202 · Lesson 6: A messy rule list',
          lines: [
            'The slash number: how wide is a range?',
            'Shadowed rules: written but never reached',
            'Too wide, too old, too many',
            'Fix it: narrow, order, default deny',
          ],
        },
      },
      { say: 'Start with width. A range like 10.0.4.0/24 is written with a slash number. The slash says how many bits are fixed. The rest are free to vary.' },
      {
        say: 'An address has 32 bits. Take the slash number away from 32. That many bits are free, and the range holds two to that power addresses.',
        board: {
          title: 'How wide is the range?',
          lines: [
            '/32  1 address (one machine)',
            '/24  256 addresses (2 to the 8th)',
            '/16  65,536 addresses',
            '/8   16.7 million addresses',
          ],
        },
      },
      { say: 'A smaller slash number means a bigger range. People mix this up. A /16 is far wider than a /24, even though 16 is the smaller number.' },
      {
        solve: {
          title: 'Size a range',
          prompt: 'A rule allows the source range 192.168.10.0/26 into the file server. A /26 leaves 6 bits free. How many addresses does the range cover?',
          answer: 64,
          unit: 'addresses',
          hints: [
            '32 minus 26 is the number of free bits.',
            'Two to the 6th power: 2 × 2 × 2 × 2 × 2 × 2.',
          ],
          solution: '32 − 26 = 6 free bits. 2 to the 6th power is 64, so the /26 range covers 64 addresses (two of them are the network and broadcast addresses, so 62 hosts).',
          after: 'Ask this every time you read a rule. Does it need 64 addresses or just 3 machines?',
        },
      },
      {
        say: 'Now shadowing. A rule is shadowed when an earlier rule already catches everything it would. It is dead text, and it can hide a mistake.',
        board: {
          title: 'A shadowed rule',
          lines: [
            '1  allow  lan -> dmz    any port',
            '2  deny   lan -> dmz    port 23 (Telnet)',
            'Rule 2 is never reached. Telnet is allowed.',
            'The author meant to block it and never did',
          ],
        },
      },
      { say: 'Here the writer thought rule 2 blocks Telnet. But rule 1 matches every port first. The deny is shadowed, and the protection is imaginary.' },
      {
        check: {
          ask: 'Rule 1 allows tcp from any to the web server, port 443. Rule 2 denies tcp from the internet to the web server, port 443. What is true of rule 2?',
          replies: ['It blocks the internet from the web server', 'It is shadowed: rule 1 already allows that traffic', 'It is the default deny', 'It applies only to replies'],
          right: 1,
          why: 'Rule 1 matches every source, including the internet, so rule 2 can never fire. If you want that deny to count, it must come first.',
        },
      },
      { say: 'The fix for shadowing is order. Put the narrow, specific rules above the broad ones. Then check that each rule can still be reached.' },
      {
        code: {
          title: 'Find the shadowed rules',
          kind: 'js',
          prompt: 'A rule is shadowed when an EARLIER rule with the same `from`, `to` and `port` (or one with `any` where it is specific) already catches it. Write `shadowed(rules)`. Return the 0-based positions of the rules that can never fire. A field covers another when it is `any` or equal. Rule A covers rule B when A covers B in all three fields.',
          starter: [
            "const rules = [",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 'any' },",
            "  { action: 'allow', from: 'internet', to: 'dmz', port: 443 },",
            "  { action: 'deny', from: 'lan', to: 'dmz', port: 23 },",
            "  { action: 'deny', from: 'any', to: 'any', port: 'any' },",
            "];",
            "",
            "function covers(a, b) {",
            "  // does a catch everything b would?",
            "  return false;",
            "}",
            "",
            "function shadowed(rules) {",
            "  // positions of rules an earlier rule covers",
            "  return [];",
            "}",
            "",
            "console.log(shadowed(rules));",
          ].join('\n'),
          tests: [
            { name: 'finds the Telnet deny hidden behind the allow-any-port', run: 'shadowed(rules)', expect: [2] },
            { name: 'a rule that is narrower than the one above is covered', run: "covers({ from: 'lan', to: 'dmz', port: 'any' }, { from: 'lan', to: 'dmz', port: 23 })", expect: true },
            { name: 'a narrower rule does not cover a wider one', run: "covers({ from: 'lan', to: 'dmz', port: 23 }, { from: 'lan', to: 'dmz', port: 'any' })", expect: false },
            { name: 'a different zone is not covered', run: "covers({ from: 'lan', to: 'dmz', port: 'any' }, { from: 'internet', to: 'dmz', port: 443 })", expect: false },
            { name: 'a clean list has none', run: "shadowed([{ action: 'allow', from: 'internet', to: 'dmz', port: 443 }, { action: 'deny', from: 'any', to: 'any', port: 'any' }])", expect: [] },
            { name: 'two copies of one rule: the second is dead', run: "shadowed([{ action: 'allow', from: 'a', to: 'b', port: 1 }, { action: 'allow', from: 'a', to: 'b', port: 1 }])", expect: [1] },
          ],
          hints: [
            'Write a tiny helper: `const cov = (x, y) => x === \'any\' || x === y;`. Then `covers` is three `cov` calls joined with &&.',
            'For each position i, look at every earlier position j < i. If `covers(rules[j], rules[i])` is true, rule i is shadowed.',
            'Use two loops and push i once, then `break` out of the inner loop so a rule is not listed twice.',
          ],
          solution: [
            "const rules = [",
            "  { action: 'allow', from: 'lan', to: 'dmz', port: 'any' },",
            "  { action: 'allow', from: 'internet', to: 'dmz', port: 443 },",
            "  { action: 'deny', from: 'lan', to: 'dmz', port: 23 },",
            "  { action: 'deny', from: 'any', to: 'any', port: 'any' },",
            "];",
            "",
            "const cov = (x, y) => x === 'any' || x === y;",
            "",
            "function covers(a, b) {",
            "  return cov(a.from, b.from) && cov(a.to, b.to) && cov(a.port, b.port);",
            "}",
            "",
            "function shadowed(rules) {",
            "  const dead = [];",
            "  for (let i = 1; i < rules.length; i++) {",
            "    for (let j = 0; j < i; j++) {",
            "      if (covers(rules[j], rules[i])) {",
            "        dead.push(i);",
            "        break;",
            "      }",
            "    }",
            "  }",
            "  return dead;",
            "}",
            "",
            "console.log(shadowed(rules));",
          ].join('\n'),
          after: 'Rule 4 is not flagged. Nothing above it covers “any to any”. That is correct: the default deny at the end is supposed to catch the leftovers.',
        },
      },
      {
        say: 'Here is a checklist for any list you inherit. Run it top to bottom before you touch a single rule, and write down what you find.',
        board: {
          title: 'Checklist for an inherited rule list',
          lines: [
            'Any rule with any source and any port?',
            'Any allow above a deny on the same traffic?',
            'Any rule with no owner, reason or date?',
            'Does the list end in default deny?',
          ],
        },
      },
      { say: 'Do not edit a live firewall in a hurry. Copy the list, change the copy, test it, and keep the old one so you can go back in a minute.' },
      { say: 'A second habit is cleaning old rules. Every rule should have an owner, a reason and a date. A rule with none of these is a rule nobody dares remove.' },
      { say: 'Many teams add a comment on each rule, like “Ticket 4821, web team, review in June.” When June comes, someone asks if it is still needed.' },
      {
        lab: {
          title: 'Tidy the practice firewall',
          at: 1,
          intro: 'Anneke has a rule list she inherited and does not trust. Come to the bench and clean it up with her.',
          steps: [
            {
              do: 'Read the list from the top',
              see: 'Rule 1 allows any to any on port 3389. Rule 2 allows lan to dmz on 80 and 443. Rule 3 denies dmz to lan. Rule 4 allows internet to dmz on 443. The last line is “allow any any”.',
            },
            {
              do: 'Find the most dangerous rule',
              ask: 'Which rule is the worst, if the firewall faces the internet?',
              replies: ['Rule 2, staff to the DMZ', 'Rule 1, Remote Desktop open to any source', 'Rule 4, internet to the web server on 443'],
              right: 1,
              why: 'Rule 1 lets the whole internet knock on Remote Desktop, the door ransomware crews scan for all day. Rule 4 is the one that is meant to be open.',
            },
            {
              do: 'Judge the last line, allow any any',
              ask: 'What should be done with the final “allow any any”?',
              replies: ['Keep it: it makes sure nothing breaks', 'Replace it with deny any any, then add allows for what breaks on purpose', 'Move it to the top'],
              right: 1,
              why: 'It turns the firewall into an open door. Default deny first, then allow what a ticket asks for, one rule at a time.',
            },
            {
              do: 'Test the cleaned list from outside',
              see: 'Anneke tries port 3389 from outside: dropped. Port 443 to the web server: allowed. A new port she makes up: dropped. “A rule untested is a hope,” she says again.',
            },
          ],
          record: 'In your own words: what three changes made the list safer?',
          after: 'Narrow the sources, put the specific rules first and end with default deny. Three habits fix most lists.',
        },
      },
      {
        check: {
          ask: 'A rule reads “allow any to 192.168.5.0/24 on all ports,” added “just for testing” two years ago. What is the best step?',
          replies: ['Leave it: it has worked fine so far', 'Find its owner and its reason; if there is none, plan to remove it with a rollback ready', 'Add another allow above it', 'Move the whole network to a /16'],
          right: 1,
          why: 'Old, wide rules with no owner are a classic breach path. Ask who needs it, then narrow or remove it, with a way to put it back if something breaks.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask about any firewall rule before you trusted it.',
          example: 'Who asked for it? How wide is the source? Is anything above it already covering it?',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the road itself. You will inspect a real TLS certificate and read what it tells you about a site.' },
    ],
    recap: [
      'The slash number says how many bits are fixed. A /24 covers 256 addresses and a /16 covers 65,536. A smaller number is a wider range.',
      'A rule is shadowed when an earlier rule already catches all its traffic. Put the specific rules first.',
      'Give every rule an owner, a reason and a review date, and remove rules nobody can explain.',
      'End every list with default deny, and test the doors that should be shut from outside.',
    ],
    words: [
      { term: 'CIDR', means: 'the slash notation for a range of addresses, as in 10.0.4.0/24' },
      { term: 'shadowed rule', means: 'a rule that never fires because an earlier rule catches all of its traffic' },
      { term: 'rule review', means: 'a scheduled check that every rule still has an owner and a reason' },
      { term: 'least privilege', means: 'giving only the access a job needs, and no more' },
    ],
    homework: {
      deed: 'Write a clean five-rule firewall for a small office on paper',
      how: '1) Pick a made-up office with a staff network, a public web server and the internet. 2) Write five rules on paper, one per line: action, from, to, port. 3) Put specific rules first and end with default deny. 4) For each rule, add one line: who asked for it and why. 5) Swap one rule for a too-wide version and write how an attacker could use it. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cyb202-7',
    title: 'Inspecting a Certificate and a Connection',
    minutes: 13,
    goals: [
      'Read a certificate: who it names, who issued it and when it expires',
      'Work out how many days a certificate has left',
      'Tell a certificate warning that matters from one that does not',
    ],
    steps: [
      {
        say: 'You know TLS hides the content. Today you check whether to believe the site on the other end. That check is the certificate.',
        board: {
          title: 'CYB 202 · Lesson 7: Certificates in practice',
          lines: [
            'Subject: the name the certificate vouches for',
            'Issuer: the authority that signed it',
            'Valid from, valid to: the dates it works',
            'A mismatch or an expiry is a warning to read',
          ],
        },
      },
      { say: 'In your browser, click the padlock or site-info icon by the address and open the certificate. It is a small document with a few fixed fields.' },
      {
        say: 'Four fields do most of the work. Learn to find them and you can answer the question every user asks: is this site really the one I meant?',
        board: {
          title: 'The fields to read',
          lines: [
            'Subject / SAN: the names it is valid for',
            'Issuer: who vouched for it',
            'Not before / Not after: the valid dates',
            'Chain: your computer trusts the issuer’s issuer',
          ],
        },
      },
      { say: 'The names matter most. A certificate for shop.example.com is wrong for pay.example.net, even if it is real and unexpired. The name must match.' },
      { say: 'Your computer ships with a list of trusted authorities. A certificate is trusted when its chain of signatures leads back to one of them.' },
      {
        solve: {
          title: 'Days left on a certificate',
          prompt: 'A certificate says Not After: 30 June. Today is 1 June, and June has 30 days. How many days are left before it expires?',
          answer: 29,
          unit: 'days',
          hints: [
            'Count from 1 June to 30 June.',
            '30 minus 1.',
          ],
          solution: 'From 1 June to 30 June is 30 − 1 = 29 days. Teams often alert at 30, 14 and 7 days left, so nobody is caught by a sudden expiry.',
          after: 'Expired certificates take real sites down every year. A calendar reminder is a real security control.',
        },
      },
      {
        check: {
          ask: 'A browser warns that a site’s certificate is valid, but for a different name than the one in the address bar. What should you do?',
          replies: ['Click through: the certificate is real', 'Stop and treat it as suspect until the name is explained', 'Reload until the warning goes away', 'Switch off the browser’s security'],
          right: 1,
          why: 'A real certificate for the wrong name is exactly what an impostor or a misconfigured server presents. The name check is the whole point.',
        },
      },
      { say: 'Versions matter too. TLS 1.2 and TLS 1.3 are the ones to use. Older SSL, TLS 1.0 and 1.1 have known weaknesses and have been retired from the web.' },
      {
        say: 'A tool called openssl can show a connection from the command line. The board shows a few lines of what it prints for a practice site.',
        board: {
          title: 'A connection, as a tool prints it',
          lines: [
            'subject=CN = shop.example.com',
            'issuer=O = Example Trust CA',
            'notBefore=Mar  1 00:00:00 2026 GMT',
            'notAfter=May 30 23:59:59 2026 GMT',
            'Protocol: TLSv1.3',
          ],
        },
      },
      {
        lab: {
          title: 'Read a certificate at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have the certificate of our practice shop on the screen. Read it like an analyst.',
          steps: [
            {
              do: 'Read the subject and the names',
              see: 'Subject: shop.example.com. The alternative names list shop.example.com and www.shop.example.com. Nothing else.',
            },
            {
              do: 'Compare with the address',
              ask: 'A customer opens https://pay.shop.example.com. Does this certificate cover that name?',
              replies: ['Yes: it begins with shop', 'No: pay.shop.example.com is not on the list of names', 'Yes: any name under example.com is covered'],
              right: 1,
              why: 'Only the listed names are covered. A wildcard certificate would say *.shop.example.com, and this one does not.',
            },
            {
              do: 'Read the dates against today (June 2, 2026)',
              ask: 'The certificate says valid until May 30, 2026. What is its state today?',
              replies: ['Valid for a few more days', 'Expired: browsers will warn', 'Not yet valid'],
              right: 1,
              why: 'May 30 has passed. Browsers will show a full-page warning, and some customers will leave.',
            },
            {
              do: 'Check the protocol line',
              see: 'The connection used TLSv1.3. That is current. If it had said TLSv1.0, you would put “upgrade the server” in your report.',
            },
          ],
          record: 'In your own words: which two checks would you do first on any certificate?',
          after: 'Name and dates catch most real-world certificate problems.',
        },
      },
      { say: 'Not every warning is an attack. A self-signed certificate on your own test server is normal. On a bank login it is a red flag. Context decides.' },
      {
        say: 'Here is how I rank certificate problems when a report lands on my desk. The top ones need action today, and the bottom ones go on a list.',
        board: {
          title: 'Certificate problems, worst first',
          lines: [
            'Wrong name on a public login page: act today',
            'Expired on a live site: fix now',
            'Weak version (TLS 1.0, 1.1): schedule it',
            'Self-signed on an internal device: plan a fix',
          ],
        },
      },
      { say: 'Never teach users to click through warnings. A habit of clicking through is how a real interception hides among false alarms.' },
      {
        check: {
          ask: 'You find a self-signed certificate on an internal printer’s web page. What is the most reasonable response?',
          replies: ['Declare a breach', 'Note it, plan to install a proper certificate, and restrict who can reach the page', 'Ignore it forever', 'Disable TLS on the printer'],
          right: 1,
          why: 'Self-signed on an internal device is common and low risk, but still worth fixing and limiting. Panic and neglect are both the wrong size.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a padlock in the browser promise, and what does it not promise?',
          example: 'It promises the connection is encrypted to the named site. It does not promise the site is honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: a padlock means the line is private. It does not mean the person at the other end is trustworthy. Phishing sites have padlocks too.' },
      { say: 'Next, you go back to the watch wall for the daily work: reading logs and building a timeline of what happened.' },
    ],
    recap: [
      'A certificate names the sites it covers, who issued it and when it is valid. The name must match the address.',
      'Count the days left to the Not After date, and set reminders so a certificate never expires on you.',
      'Use TLS 1.2 or 1.3. Older versions and SSL are retired.',
      'A padlock means an encrypted line, not an honest site. Judge a warning in context, and never click through by habit.',
    ],
    words: [
      { term: 'certificate', means: 'a signed document that ties a site’s name to its key' },
      { term: 'SAN', means: 'subject alternative name: one of the names a certificate is valid for' },
      { term: 'issuer', means: 'the authority that signed the certificate' },
      { term: 'expiry', means: 'the date after which a certificate is no longer valid' },
      { term: 'self-signed', means: 'a certificate signed by its own owner, not by a trusted authority' },
    ],
    homework: {
      deed: 'Read the certificates of three sites you use',
      how: '1) Open three sites you use in a browser. 2) Click the padlock or site-info icon beside the address, then the certificate details. 3) For each, write the subject, the issuer and the Not After date in a small table. 4) Work out the days left for each. 5) Note which one expires soonest. Do not change any settings.',
      link: 'https://letsencrypt.org/how-it-works/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cyb202-8',
    title: 'Logs, Timelines and False Alarms',
    minutes: 14,
    goals: [
      'Put log entries from different machines into one timeline',
      'Count events by source to find the loud machine',
      'Work out how many alerts are real when attacks are rare',
    ],
    steps: [
      {
        say: 'Back to the watch wall. An alert is only a pointer. The real work is a log search and a timeline. Today you practice both on a small case.',
        board: {
          title: 'CYB 202 · Lesson 8: Logs and timelines',
          lines: [
            'Normalize the clocks first',
            'Sort every source into one timeline',
            'Count by source, user and hour',
            'Rare attacks make most alerts false',
          ],
        },
      },
      { say: 'Logs from different machines are in different formats and sometimes different time zones. The first job is to make them comparable.' },
      {
        say: 'Zeke’s habit is to convert everything to UTC before reading a single line. Then a firewall line and a login line sit on one clock.',
        board: {
          title: 'One clock, one list',
          lines: [
            '08:58 UTC  firewall  allow  203.0.113.50 -> web 443',
            '09:01 UTC  web       GET /admin 403 from 203.0.113.50',
            '09:03 UTC  auth      50 failed logins for admin',
            '09:04 UTC  auth      login OK for admin',
          ],
        },
      },
      { say: 'Read it as a story. A visitor reached the web server, was refused at /admin, then guessed the admin password until one worked. That is an incident.' },
      {
        check: {
          ask: 'A server log is in local time (UTC−5) and a firewall log is in UTC. A line in the server log says 04:00. What UTC time is that?',
          replies: ['23:00 the day before', '04:00', '09:00', '05:00'],
          right: 2,
          why: 'UTC−5 means local time is five hours behind UTC, so add five hours to local time: 04:00 + 5 = 09:00 UTC.',
        },
      },
      {
        say: 'Before you search, ask four questions of any alert. They keep you from chasing the first shiny thing and missing the real one.',
        board: {
          title: 'Four questions for any alert',
          lines: [
            'Who or what is it about? (user, machine, address)',
            'When, in UTC, and for how long?',
            'What else did the same source touch?',
            'Is this normal for this user or machine?',
          ],
        },
      },
      { say: 'In a SIEM, those questions become searches. You type a source address and a time window, and the tool pulls every line from every machine at once.' },
      { say: 'Next, counting. When a log has ten thousand lines, a count by source shows you the loud machines in seconds. Most real searches are a count.' },
      {
        code: {
          title: 'Count failures by source',
          kind: 'js',
          prompt: 'Write `topFailers(log)`. Each entry is `{ src, result }`. Count the entries whose result is \'FAIL\' for each source. Return an array of `[src, count]` pairs, the biggest count first. Ties keep the order the sources first failed.',
          starter: [
            "const log = [",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "  { src: '192.168.1.20', result: 'OK' },",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "  { src: '198.51.100.7', result: 'FAIL' },",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "];",
            "",
            "function topFailers(log) {",
            "  // count FAIL entries for each source, biggest first",
            "  return [];",
            "}",
            "",
            "console.log(topFailers(log));",
          ].join('\n'),
          tests: [
            { name: 'lists each failing source with its count, biggest first', run: 'topFailers(log)', expect: [['203.0.113.50', 3], ['198.51.100.7', 1]] },
            { name: 'a source with only successes is left out', run: "topFailers([{ src: 'a', result: 'OK' }])", expect: [] },
            { name: 'ties keep the order of first failure', run: "topFailers([{ src: 'b', result: 'FAIL' }, { src: 'a', result: 'FAIL' }])", expect: [['b', 1], ['a', 1]] },
            { name: 'a later bigger count moves ahead', run: "topFailers([{ src: 'a', result: 'FAIL' }, { src: 'b', result: 'FAIL' }, { src: 'b', result: 'FAIL' }])", expect: [['b', 2], ['a', 1]] },
            { name: 'an empty log gives an empty list', run: 'topFailers([])', expect: [] },
          ],
          hints: [
            'Keep an object `counts` and add one for each FAIL: `counts[e.src] = (counts[e.src] || 0) + 1`.',
            '`Object.entries(counts)` gives `[src, count]` pairs in the order the sources were first added.',
            'Sort with `.sort((x, y) => y[1] - x[1])`. Modern JavaScript keeps equal items in their old order.',
          ],
          solution: [
            "const log = [",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "  { src: '192.168.1.20', result: 'OK' },",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "  { src: '198.51.100.7', result: 'FAIL' },",
            "  { src: '203.0.113.50', result: 'FAIL' },",
            "];",
            "",
            "function topFailers(log) {",
            "  const counts = {};",
            "  for (const e of log) {",
            "    if (e.result === 'FAIL') counts[e.src] = (counts[e.src] || 0) + 1;",
            "  }",
            "  return Object.entries(counts).sort((x, y) => y[1] - x[1]);",
            "}",
            "",
            "console.log(topFailers(log));",
          ].join('\n'),
          after: 'That is a one-line search in a real log tool. Knowing what it does inside means you can trust the answer.',
        },
      },
      { say: 'A hard truth about alerts: when attacks are rare, even an accurate sensor raises mostly false alarms. You met it in Unit 1. Now do the sums.' },
      {
        solve: {
          title: 'How many alerts are real?',
          prompt: 'A sensor watches 100,000 events a day. 10 are real attacks and it catches all 10. It also wrongly flags 1% of the 99,990 harmless events (round to 1,000). About what share of its alerts are real attacks? Give a percentage, rounded to the nearest whole number.',
          answer: 1,
          unit: 'percent',
          accept: ['1%', '1 percent'],
          hints: [
            'Total alerts: the 10 real ones plus about 1,000 false ones.',
            '10 divided by 1,010, as a percent.',
          ],
          solution: 'Alerts = 10 real + about 1,000 false = 1,010. Real share = 10 ÷ 1,010 ≈ 0.99%, about 1%. So about 99 in 100 alerts are noise.',
          after: 'This is why teams tune rules and add context instead of just adding more sensors.',
        },
      },
      {
        lab: {
          title: 'Build the timeline of a break-in',
          at: 2,
          intro: 'Zeke has three logs and an hour to explain them. Put the story in order with him on the watch wall.',
          steps: [
            {
              do: 'Convert the clocks',
              ask: 'The web log says 09:01 UTC, the VPN log says 04:02 in UTC−5, the file server log says 09:03 UTC. Which happened first?',
              replies: ['The web log, 09:01 UTC', 'The VPN log: 04:02 comes before 09:01', 'The file server log'],
              right: 0,
              why: 'The VPN line is 04:02 + 5 hours = 09:02 UTC. So the order is web 09:01, VPN 09:02, file server 09:03. Always convert before comparing.',
            },
            {
              do: 'Read the first event',
              see: 'At 09:01 a stranger at 203.0.113.50 requests /admin on the web server and is refused with a 403.',
            },
            {
              do: 'Read the next two',
              see: 'At 09:02 the same address logs in to the VPN as “dana”, and at 09:03 the file server logs a large copy of files under her name. But dana is on holiday, and her phone is in a different time zone.',
            },
            {
              do: 'Decide the next step',
              ask: 'What is the best next step for Zeke?',
              replies: ['Close the alert as a false positive', 'Disable dana’s account and VPN session, then keep the logs', 'Delete the VPN logs to save space'],
              right: 1,
              why: 'A holiday user, a stranger’s address and a file copy fit a stolen login. Cut off the account and the session, and keep every log as evidence.',
            },
          ],
          record: 'In your own words: which two clues made the case against dana’s login?',
          after: 'The timeline turned three separate lines into one clear story. That is the analyst’s craft.',
        },
      },
      {
        say: 'Alert math matters to people. Fifty false alerts a shift wears an analyst down, and a tired analyst misses the real one.',
        board: {
          title: 'The math of noise',
          lines: [
            '100,000 events a day, 10 real attacks',
            '1% false alarm rate: about 1,000 false alerts',
            'Real share of alerts: about 1 in 100',
            'Fix: tune, add context, group alerts together',
          ],
        },
      },
      { say: 'Good teams also group alerts. Fifty alerts from one source in one minute become one ticket that says fifty, not fifty tickets.' },
      { say: 'Keep your own notes in UTC with the time you did each step. Your notes become part of the evidence, as Zeke told you in the first week.' },
      {
        check: {
          ask: 'A rule fires 200 times a day and never finds a real attack. What is the best response?',
          replies: ['Leave it: more alerts are always safer', 'Tune it or add context, so analysts are not buried in noise', 'Delete all rules', 'Turn off the sensor'],
          right: 1,
          why: 'Noise hides the real thing. Tune the rule, raise the limit or add context, but test the change so you do not blind yourself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you convert log times to one clock, and why can most alerts be false even from a good sensor?',
          look: ['UTC', 'order', 'rare', 'false'],
          model: 'Different machines keep different clocks and zones, so you convert them to one clock to put events in the true order. Real attacks are rare, so even a small false-alarm rate buries the few real ones in noise.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes Unit 2. Next unit goes on the job: a real alert ticket, a change request, a small client and a handoff.' },
    ],
    recap: [
      'Convert every log to one clock, UTC, before reading, then sort all sources into one timeline.',
      'A count by source, user or hour finds the loud machine fast. Know what your search tool does inside.',
      'When attacks are rare, most alerts are false even from a good sensor. Tune the rules and add context.',
      'Keep your own timestamped notes. They are part of the evidence.',
    ],
    words: [
      { term: 'UTC', means: 'the world’s common clock, used so that logs from many places line up' },
      { term: 'timeline', means: 'events from every source put in the true order' },
      { term: 'normalize', means: 'to bring logs into one format and one clock so they can be compared' },
      { term: 'tuning', means: 'adjusting a detection rule to cut false alarms without missing attacks' },
      { term: 'noise', means: 'harmless alerts that bury the real ones' },
    ],
    homework: {
      deed: 'Build a one-page timeline from your own computer’s logs',
      how: '1) Pick one hour from yesterday. 2) On Windows open Event Viewer, Windows Logs, System and Security; on a Mac open Console; on Linux use the journal. 3) Write down five events from that hour with their times. 4) Convert every time to UTC. 5) Sort them into one list and write two lines saying what the machine was doing. Do not change any settings.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cyb202-9',
    title: 'The Alert Ticket',
    minutes: 13,
    goals: [
      'Work an alert from the SIEM queue to a decision',
      'Write a ticket another analyst can act on without asking you anything',
      'Use a runbook, and know when to escalate past it',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Today you are the analyst on the morning shift. An alert waits in the queue, and your work must be readable by others.',
        board: {
          title: 'CYB 202 · Lesson 9: The alert ticket',
          lines: [
            'The SIEM queue: alerts waiting for a person',
            'The runbook: the team’s steps for this kind of alert',
            'The ticket: what you found, what you did, what next',
            'Escalate when it is bigger than the runbook',
          ],
        },
      },
      { say: 'Most security teams work from a queue. A SIEM raises alerts, each one lands as a ticket in a tool such as Jira, ServiceNow or a simple shared board.' },
      { say: 'Here is today’s alert, as it appears on the screen. Read it like a story with a missing ending.' },
      {
        say: 'The alert is titled “Multiple failed logins followed by success.” Here are its details. Notice what is there and what you still have to look up.',
        board: {
          title: 'Alert 5521',
          lines: [
            'Account: ana.reyes (accounting)',
            'Source: 203.0.113.50, not seen before',
            '40 failed logins, then 1 success, 02:14 UTC',
            'Ana’s normal hours: 14:00 to 22:00 UTC',
          ],
        },
      },
      { say: 'Your first move is the runbook: the team’s written steps for this exact alert. It saves time and keeps every analyst doing the same checks.' },
      {
        say: 'The runbook for this alert has four steps. Follow them in order and write down the answer to each as you go.',
        board: {
          title: 'Runbook: failures then success',
          lines: [
            '1 Is the source known? (office, VPN, travel)',
            '2 Is the time normal for this user?',
            '3 What did the account do after the success?',
            '4 Contact the user by a second route',
          ],
        },
      },
      { say: 'Step one: the source is new. Step two: the login came at 02:14, twelve hours before Ana usually starts. Two flags, and you have not left your desk.' },
      { say: 'Step three needs the logs. You search the SIEM for the account after 02:14. It opened the payroll folder and downloaded 300 files in four minutes.' },
      {
        check: {
          ask: 'Which finding turns this from “suspicious” into “escalate now”?',
          replies: ['The login was at night', 'The account downloaded 300 payroll files right after the success', 'The address was new', 'The login had 40 failures'],
          right: 1,
          why: 'Everything else is a sign. The mass download is the harm. Data may be leaving, so you escalate and contain at once, not after a long review.',
        },
      },
      { say: 'Step four: reach the user by a second route, not by replying to the account. Phone her or ask her manager. Ana was asleep and did not log in.' },
      {
        say: 'Now the ticket. A good ticket answers five questions in order, so the next person can read it in thirty seconds and act. Memorize them.',
        board: {
          title: 'The five answers in a good ticket',
          lines: [
            'What happened (one sentence, with times in UTC)',
            'What you checked and what it showed',
            'What you did (contained, reset, escalated)',
            'What is still unknown',
            'What you recommend, and who should act',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the ticket?',
          replies: ['Weird login, please check', 'At 02:14 UTC ana.reyes logged in from 203.0.113.50 after 40 failures, copied 300 files', 'Ana might have been hacked, not sure', 'See attached screenshots'],
          right: 1,
          why: 'It says who, when, from where and what, in plain facts and in UTC. Vague lines make the next analyst start over.',
        },
      },
      {
        code: {
          title: 'Write the ticket',
          kind: 'write',
          prompt: 'Write the ticket for Alert 5521 in 70 to 160 words. Give the facts with the time in UTC, say what you did, say what is still unknown, and end with a recommendation. Mention the address 203.0.113.50.',
          starter: 'Something weird happened on Ana\'s account. Please look into it when you can.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'gives the time in UTC', uses: '\\bUTC\\b' },
            { name: 'names the source address', uses: '203\\.0\\.113\\.50' },
            { name: 'says what was done', uses: '\\b(disabled|reset|contained|locked|isolated|escalated|blocked)\\b', flags: 'i' },
            { name: 'says what is still unknown', uses: '\\b(unknown|not yet|unclear|still need|have not|has not)\\b', flags: 'i' },
            { name: 'ends with a recommendation', uses: '\\brecommend', flags: 'i' },
          ],
          hints: [
            'Start with one sentence of fact: the time in UTC, the account, the address, the 40 failures, the 300 files.',
            'Then what you did: for example disabled the account, reset the password and escalated to the incident lead.',
            'Then what is unknown (what else the login touched) and a line that starts “I recommend”.',
          ],
          solution: 'At 02:14 UTC the account ana.reyes logged in successfully from 203.0.113.50, an address not seen before, after 40 failed attempts. The account then downloaded about 300 files from the payroll folder in four minutes. Ana’s normal hours are 14:00 to 22:00 UTC, and she says she did not sign in. I disabled the account, reset the password and escalated to the incident lead at 02:40 UTC. Still unknown: whether any other system was reached and what is in the downloaded files. I recommend blocking 203.0.113.50 at the firewall, checking the payroll folder’s access log for other accounts and starting the incident process.',
          review: 'Look for facts with UTC times, the actions taken, honest unknowns and a clear recommendation, in a form a stranger could act on.',
          after: 'That is a ticket I would be glad to inherit. Facts first, honest about gaps, and a clear next step.',
        },
      },
      { say: 'Notice the word unknown. Never guess to fill a gap. A guess in a ticket becomes a fact by the third person who reads it.' },
      {
        lab: {
          title: 'Triage a second alert on the watch wall',
          at: 2,
          intro: 'Zeke has another alert in the queue. Work it with the runbook, the same four checks, and decide.',
          steps: [
            {
              do: 'Read alert 5524',
              see: 'Account: omar.k (sales). 3 failed logins, then success at 14:20 UTC from the office address. Omar works 13:00 to 21:00 UTC.',
            },
            {
              do: 'Run the runbook checks',
              ask: 'Source known, time normal, three typos then success. What is the call?',
              replies: ['Escalate to the incident lead', 'Close it as a false positive, with a one-line reason', 'Disable Omar’s account'],
              right: 1,
              why: 'All four checks are normal. Close it, but write one line saying why, so the next analyst sees the reasoning and not just a closed ticket.',
            },
            {
              do: 'Write the closing note',
              see: 'Zeke types: “14:20 UTC. Known office address, normal hours, 3 typos then success, no unusual access afterward. Closed as false positive.”',
            },
            {
              do: 'Ask Zeke about the first ticket',
              ask: 'Why was it right to escalate Alert 5521 rather than keep digging alone?',
              replies: ['Escalation means you failed', 'Possible data theft is bigger than one analyst’s runbook', 'Because it was night'],
              right: 1,
              why: 'Runbooks cover the routine. When data may be leaving, other people must decide, notify and contain. Escalating early is part of the job.',
            },
          ],
          record: 'In your own words: what makes a closing note useful to the next analyst?',
          after: 'Closing quickly and writing why is as important as escalating well.',
        },
      },
      { say: 'One more rule from the job. Touch only what the runbook and your role allow. Disabling a stranger’s account without authority is its own incident.' },
      {
        note: {
          prompt: 'Write the five answers a good ticket gives, from memory, in your own words.',
          example: 'What happened, what I checked, what I did, what is unknown, what I recommend.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the other side of the desk: someone asks you to change the firewall, and you have to do it without breaking the company.' },
    ],
    recap: [
      'Work an alert with the runbook: is the source known, is the time normal, what did the account do, and can you reach the user by a second route.',
      'A good ticket answers five things: what happened, what you checked, what you did, what is unknown and what you recommend, with times in UTC.',
      'Never guess to fill a gap. Write unknown, and say what would find out.',
      'Escalate when data may be leaving or the runbook runs out, and close routine alerts with a one-line reason.',
    ],
    words: [
      { term: 'runbook', means: 'the team’s written steps for handling one kind of alert' },
      { term: 'ticket', means: 'a record of an alert or task, what was found and what was done' },
      { term: 'escalate', means: 'to pass a problem to someone with more authority or skill' },
      { term: 'false positive', means: 'an alert about something harmless' },
      { term: 'second route', means: 'reaching a person by a different channel than the one in question' },
    ],
    homework: {
      deed: 'Write a ticket for a made-up alert using the five answers',
      how: '1) Invent an alert: an account, an address from 203.0.113.0/24, a time in UTC and one odd action. 2) Write the ticket in about 100 words using the five answers. 3) Include one honest unknown. 4) Hand it to a friend and ask what question they still have. 5) Rewrite it to answer that question. Keep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cyb202-10',
    title: 'The Firewall Change Request',
    minutes: 13,
    goals: [
      'Review a change request for scope, risk and a way back',
      'Plan a change inside a maintenance window with time to spare',
      'Reply to the requester so they know what was done and what was refused',
    ],
    steps: [
      {
        say: 'A manager sends you a request: open a port on the firewall so a vendor can reach a server. Today you handle it the way professionals do.',
        board: {
          title: 'CYB 202 · Lesson 10: The firewall change request',
          lines: [
            'Ask: who, what, from where, to where, why, how long',
            'Judge: how wide is it, what could go wrong',
            'Plan: test, window, rollback',
            'Tell the requester, in writing',
          ],
        },
      },
      { say: 'In a company nobody edits the firewall on a whim. A change goes through change management: a request, a review, a plan, a window and a record.' },
      {
        say: 'Here is the request as it arrives. Read it twice. What is missing? A good reviewer finds the gaps before anything is touched.',
        board: {
          title: 'Change request 1187',
          lines: [
            '“Please open the firewall for our vendor, Brightline.”',
            '“They need to reach the file server. It is urgent.”',
            'Requested by: Priya, operations',
            'No port, no address, no end date',
          ],
        },
      },
      { say: 'It has no port, no address and no end date. If you open “the firewall for the vendor,” you may open every port to a whole company.' },
      {
        say: 'So you ask five questions. They fit on one hand, and they work for almost any request to open something up.',
        board: {
          title: 'The five questions',
          lines: [
            'Who exactly? (one address or a range)',
            'To what? (one server, not the network)',
            'Which port and protocol?',
            'Why, and who approved it?',
            'Until when? (every opening gets an end date)',
          ],
        },
      },
      {
        check: {
          ask: 'The vendor says its range is 198.51.100.0/24 and it needs one server on port 443 for two weeks. Which rule is the best?',
          replies: ['allow 198.51.100.0/24 to the whole LAN, all ports, no end', 'allow 198.51.100.0/24 to the file server, tcp 443, remove in two weeks', 'allow any to the file server, port 443', 'allow 198.51.100.0/24 to the DMZ, all ports'],
          right: 1,
          why: 'It names the source, the one server, the one port and an end date. Every other choice is wider than what was asked for.',
        },
      },
      { say: 'Next, risk. Ask what happens if this goes wrong. If the vendor is breached, can the intruder walk through your new door to something important?' },
      { say: 'Always write down the business reason too. In a year, the reason is the only thing that tells a reviewer whether the door can close.' },
      { say: 'A file server on 443 is a small door. Add multi-factor authentication for the vendor’s logins and the door gets stronger. Say so in the plan.' },
      {
        solve: {
          title: 'Will the change fit the window?',
          prompt: 'The maintenance window runs 02:00 to 04:00, which is 120 minutes. The change takes 20 minutes to apply, 15 to test and 25 for peer checks. You also reserve 30 minutes to roll back if it fails. How many spare minutes remain?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Add the four blocks of time: 20, 15, 25 and 30.',
            'Subtract that total from 120.',
          ],
          solution: '20 + 15 + 25 + 30 = 90 minutes planned. 120 − 90 = 30 spare minutes. A plan with no spare time and no rollback is a plan to be late.',
          after: 'The reserve for rollback is what makes a change safe. Always plan the way back first.',
        },
      },
      {
        say: 'A change plan is short. It is what you would want in your hands at 02:00 with a cold coffee, when the person who wrote it has gone home.',
        board: {
          title: 'A change plan on one page',
          lines: [
            'The rule, exactly as it will be typed',
            'The window and who is on call',
            'The test: what proves it works',
            'The rollback: how to undo it, in minutes',
            'The review: a second person read it',
          ],
        },
      },
      { say: 'The second person matters. A peer review catches a wrong digit in an address that would have opened the wrong server. Never be the only pair of eyes.' },
      {
        lab: {
          title: 'Review the request at the network bench',
          at: 1,
          intro: 'Come to the bench. Anneke has the practice firewall up with the request next to it. Walk the change through, step by step.',
          steps: [
            {
              do: 'Read the draft rule',
              see: 'The draft says: allow tcp, source 198.51.100.0/24, destination file server 192.168.20.15, port 443, expires in 14 days. Ticket 1187. Reviewed by Anneke.',
            },
            {
              do: 'Check the rule against the request',
              ask: 'The vendor needed only one server on 443. Does the draft ask for anything more?',
              replies: ['Yes: it opens the whole LAN', 'No: it is one source range, one server, one port', 'Yes: it has no end date'],
              right: 1,
              why: 'The source range is the vendor’s, the destination is the one server, the port is 443, and it expires. That is the narrowest rule that does the job.',
            },
            {
              do: 'Put the rule above default deny and apply it',
              see: 'The rule lands at position 5, above the final deny. The firewall log shows “ticket 1187” in the rule’s comment field.',
            },
            {
              do: 'Test from outside, then try a wrong port',
              ask: 'The test to 192.168.20.15 on 443 works. The test on 3389 is dropped. What does that prove?',
              replies: ['The rule opens only what it should', 'The firewall is broken', 'The vendor is blocked'],
              right: 0,
              why: 'A test must show both sides: the wanted traffic gets through, and the unwanted traffic still does not.',
            },
          ],
          record: 'In your own words: what are the two tests, and what does each prove?',
          after: 'Allowed traffic works and everything else is still blocked. That is a finished test.',
        },
      },
      {
        say: 'Last, the reply. Priya does not want a lecture. She wants to know what changed, what she must do and when it ends. Keep it short and plain.',
        board: {
          title: 'A reply to the requester',
          lines: [
            'What was done, in one sentence',
            'What is limited (one server, port 443, 14 days)',
            'What they must do (turn on multi-factor sign-in)',
            'What happens next (it closes on its end date)',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you plan the rollback and the end date before you make a change?',
          look: ['rollback', 'end date', 'risk', 'undo'],
          model: 'Any change can fail, so you plan how to undo it before you start. An end date stops a temporary door from becoming a permanent hole that nobody remembers.',
        },
      },
      {
        check: {
          ask: 'A request says “open port 22 to everyone, we need it today.” What is your best first reply?',
          replies: ['Done, it is open', 'Ask who needs it, to which server and until when, and offer a narrow rule', 'Refuse and say nothing more', 'Open it and tell no one'],
          right: 1,
          why: 'Most urgent requests have a narrow answer. Asking the five questions is quick and keeps the door small.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a small client with a cheap router and a worry about their Wi-Fi. A different case, with the same care.' },
    ],
    recap: [
      'Never open anything on a vague request. Ask who, to what, which port, why, and until when.',
      'Judge the width and the risk, then plan the change: the exact rule, the window, the test and the rollback.',
      'Plan time for the rollback, and have a second person review. Every temporary opening gets an end date.',
      'Test both ways: wanted traffic works and unwanted traffic is still blocked. Then reply to the requester in plain words.',
    ],
    words: [
      { term: 'change management', means: 'the process of requesting, reviewing, planning and recording a change' },
      { term: 'maintenance window', means: 'a set time when changes may be made' },
      { term: 'rollback', means: 'undoing a change to return to the state before it' },
      { term: 'peer review', means: 'a second person checks the work before it goes live' },
      { term: 'expiry date', means: 'the day a temporary rule must be removed' },
    ],
    homework: {
      deed: 'Write a change plan for a made-up request',
      how: '1) Invent a request: a vendor needs one port on one server. 2) Answer the five questions in writing. 3) Write the exact rule, using a 198.51.100.x address for the vendor. 4) Write the test, the rollback and the end date. 5) Write the reply to the requester in four lines. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cyb202-11',
    title: 'Securing a Small Office’s Wi-Fi',
    minutes: 14,
    goals: [
      'Audit a small office’s router and Wi-Fi against a short checklist',
      'Explain a passphrase’s strength in numbers a client understands',
      'Write findings for an owner who is not technical',
    ],
    steps: [
      {
        say: 'Not every client has a security team. A dentist’s office calls and says, “Our Wi-Fi password is on the wall. Is that bad?” Today you answer.',
        board: {
          title: 'CYB 202 · Lesson 11: A small office’s Wi-Fi',
          lines: [
            'Walk the site: router, Wi-Fi, devices',
            'Check each item on a short list',
            'Explain the risk in plain numbers',
            'Report in order of what to fix first',
          ],
        },
      },
      { say: 'A small office usually has one box from the internet company that is router, firewall and Wi-Fi in one. You log in to it with the owner’s permission.' },
      {
        say: 'Here is the checklist I carry. It is short on purpose. Each line is a thing that gets small offices into real trouble.',
        board: {
          title: 'The small-office checklist',
          lines: [
            'Router admin password changed from the default?',
            'Firmware up to date, automatic updates on?',
            'Wi-Fi uses WPA3 or WPA2 with a long passphrase?',
            'Guests and the till on separate networks?',
            'Remote administration and WPS turned off?',
          ],
        },
      },
      { say: 'Start with the admin page. Many routers still ship with a login like admin and admin, printed in a manual anyone can find online.' },
      { say: 'Next, Wi-Fi. WPA3 is the best choice, and WPA2 with AES is still acceptable. Open networks, WEP and the first WPA are not.' },
      {
        check: {
          ask: 'The router offers Open, WEP, WPA2-AES and WPA3. New laptops support WPA3, but one old card reader supports only WPA2. What is a sensible setting?',
          replies: ['Open, so nothing fails', 'WEP for the card reader', 'WPA2/WPA3 mixed mode, or WPA3 and move the reader to a separate WPA2 network', 'Turn encryption off during opening hours'],
          right: 2,
          why: 'Use the strongest mode everything can handle, and fence off the one old device rather than weaken the whole network.',
        },
      },
      { say: 'The owner asks, “Is the passphrase strong enough?” Give a number, not a feeling. A number is something she can compare to the cost of changing it.' },
      {
        solve: {
          title: 'How long would four random words last?',
          prompt: 'A passphrase is four words, each picked at random from a list of 7,776 words. That is 7,776 × 7,776 × 7,776 × 7,776 possible passphrases. Assume an attacker tries 1 billion guesses a second. About how many days to try them all? Round to the nearest whole day.',
          answer: 42,
          tolerance: 1,
          unit: 'days',
          hints: [
            '7,776 to the fourth power is about 3.66 million billion (3.66 × 10 to the 15th).',
            'Divide by 1 billion for seconds, then by 86,400 seconds in a day.',
          ],
          solution: '7,776⁴ ≈ 3.66 × 10¹⁵ guesses. At 10⁹ a second that is 3.66 × 10⁶ seconds. Divide by 86,400 seconds a day: about 42 days to try them all, and on average half that. Real attacks are usually slower, so this is a cautious number.',
          after: 'Eight random lowercase letters is about 209 billion guesses: minutes at that speed. Four random words are stronger and easier to remember.',
        },
      },
      {
        say: 'Here is how I put it to a client. These four lines are the whole argument, and they fit on a sticky note on the router.',
        board: {
          title: 'What makes a passphrase strong',
          lines: [
            'Long beats clever: use four or more random words',
            'Random means dice or a manager, not a song or a quote',
            'One passphrase per network, never reused',
            'Change it when someone who knew it leaves',
          ],
        },
      },
      { say: 'The key word is random. A famous quote or a song title is not random. People guess those. Use dice, a password manager or a word list.' },
      {
        say: 'Now separation. The till, the office computers and customers’ phones should not share a network. A guest network is one setting on most routers.',
        board: {
          title: 'Three networks for a small office',
          lines: [
            'Staff: office computers and printer',
            'Till: the card reader, nothing else',
            'Guest: customers, internet only, no access to the others',
            'Each with its own passphrase',
          ],
        },
      },
      {
        lab: {
          title: 'Audit the practice office router',
          at: 1,
          intro: 'Anneke has set up a deliberately weak office router on the bench. Run the checklist and find what is wrong.',
          steps: [
            {
              do: 'Open the admin page and check the login',
              see: 'It accepts admin and admin. The firmware date reads March 2022, and automatic updates are off.',
            },
            {
              do: 'Read the Wi-Fi settings',
              ask: 'The office SSID uses WPA2-AES and the passphrase “dentist123”. What is the biggest concern?',
              replies: ['The encryption mode, because WPA2 is retired', 'The passphrase is short and guessable', 'The SSID is visible'],
              right: 1,
              why: 'WPA2-AES is fine. The passphrase is the weak link, because it is short, a word plus numbers, and likely on every cracking list.',
            },
            {
              do: 'Look for guest and remote settings',
              see: 'There is no guest network, and customers share the office Wi-Fi. Remote administration is ON, and WPS is ON.',
            },
            {
              do: 'Rank the fixes',
              ask: 'Which fix comes first?',
              replies: ['Rename the SSID', 'Change the admin password and turn remote administration off', 'Change the router’s color'],
              right: 1,
              why: 'Anyone on the internet could reach a login page that accepts admin and admin. That is the quickest way for a stranger to take over the router.',
            },
          ],
          record: 'In your own words: which three findings go at the top of the report, and why?',
          after: 'Fix the way in first, then the passphrase, then the layout. Order matters as much as the list.',
        },
      },
      { say: 'Get permission in writing before you touch a client’s router. Logging in to a network you were not asked to look at can be a crime.' },
      { say: 'Write for the owner, not for engineers. “Anyone on the internet can log in to your router” lands harder than “remote administration is enabled.”' },
      {
        check: {
          ask: 'Which finding line is best for a dentist, in a report?',
          replies: ['WAN-side management exposed', 'Anyone online can try your router’s login. It takes the factory password. Fix it today.', 'Issues found with router', 'Replace the router'],
          right: 1,
          why: 'It says the risk in plain words, what to do and how long it takes. The owner can act on it without a translator.',
        },
      },
      {
        note: {
          prompt: 'List the five lines of the small-office checklist from memory, in your own words.',
          example: 'Admin password, updates, strong Wi-Fi, separate networks, remote admin and WPS off.',
        },
      },
      { pause: PAUSE },
      { say: 'The work is the same at any size: look, check, rank, and tell the owner plainly. Next, the handoff when a shift ends mid-incident.' },
    ],
    recap: [
      'Audit a small office with a short list: admin password, firmware, Wi-Fi mode and passphrase, separate networks, remote admin and WPS off.',
      'Use WPA3, or WPA2 with AES. Fence an old device into its own network rather than weaken everything.',
      'Give strength in numbers: four random words from a 7,776-word list is about 3.7 quadrillion possibilities.',
      'Write findings in plain words for the owner, with the risk, the fix and the time it takes, the most urgent first.',
    ],
    words: [
      { term: 'WPA3', means: 'the newest Wi-Fi security standard' },
      { term: 'passphrase', means: 'a long password made of several words' },
      { term: 'guest network', means: 'a separate Wi-Fi network for visitors, with no access to the office' },
      { term: 'WPS', means: 'a button and PIN shortcut for joining Wi-Fi that has known weaknesses' },
      { term: 'firmware', means: 'the built-in software of a device such as a router' },
    ],
    homework: {
      deed: 'Audit your own home Wi-Fi with the five-line checklist',
      how: '1) Log in to your home router (its address is often on a sticker) with the owner’s permission. 2) Check the five lines: admin password, firmware date, Wi-Fi mode, guest network, remote administration and WPS. 3) Write one plain sentence per finding. 4) Fix one thing. 5) Save the page. Change nothing you do not understand, and write down the old setting first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cyb202-12',
    title: 'The Shift Handoff and the Evidence',
    minutes: 13,
    goals: [
      'Write a handoff note so the next shift can pick up an open case',
      'Keep evidence in a way that proves it was not changed',
      'Contain a machine without destroying what is on it',
    ],
    steps: [
      {
        say: 'Your shift ends at 06:00 with an incident still open. The analyst arriving must carry on without calling you at home. Today you learn the handoff.',
        board: {
          title: 'CYB 202 · Lesson 12: Handoff and evidence',
          lines: [
            'Handoff: tell the next shift all they need',
            'Evidence: save it so it cannot be doubted',
            'Contain: cut off the machine, keep its memory',
            'Notify: the right people, in the right order',
          ],
        },
      },
      { say: 'Security runs all night. Cases cross shifts, and the weakest moment of any case is the handoff. Facts get lost when they live only in your head.' },
      {
        say: 'A handoff note has a fixed shape. It is short, and it is for someone who has never seen the case and has five minutes before the first coffee.',
        board: {
          title: 'The handoff note',
          lines: [
            'Case and status (open, contained, waiting on whom)',
            'Timeline in UTC, five lines at most',
            'What has been done and by whom',
            'What is next, and what is waiting on others',
            'Where the evidence is kept',
          ],
        },
      },
      { say: 'Write times in UTC, as in every case. The next shift may sit in a different time zone, and “this morning” means nothing across the world.' },
      { say: 'Say “waiting on” plainly. If the case waits on the user’s manager to call back, write the name and the time you asked. Silence is not a status.' },
      { say: 'A good handoff is also kind. Whoever takes over may be tired and new, so write as if explaining to a friend who was not there.' },
      { say: 'Now evidence. Zeke’s rule from the first week: his own notes are evidence. So is the capture file you saved from the watch wall.' },
      {
        say: 'To show evidence was not changed, you take a hash of it. A hash is a short fingerprint of a file. Change one byte and the fingerprint changes.',
        board: {
          title: 'Fingerprinting a capture',
          lines: [
            'Windows: Get-FileHash capture.pcapng',
            'Mac: shasum -a 256 capture.pcapng',
            'Linux: sha256sum capture.pcapng',
            'Write the hash, the time and your name in the log',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you record the hash of a saved capture right away?',
          replies: ['So the file takes less space', 'So anyone can later show the file has not been altered', 'So the capture opens faster', 'So the file is encrypted'],
          right: 1,
          why: 'If the hash you wrote down matches the hash later, the file is the same. If it differs, the file changed. It is how evidence is trusted.',
        },
      },
      { say: 'Keep the original read-only, and work on a copy. Write a short log line each time someone handles it: who, when, why. This is the chain of custody.' },
      { say: 'Now containment. A machine is infected. Your instinct says pull the plug. Resist it. Switching off wipes its memory, and the memory holds evidence.' },
      {
        say: 'The standard move is to isolate: cut the machine from the network but leave it running. Here is the order that many teams follow.',
        board: {
          title: 'Contain without destroying',
          lines: [
            'Disconnect the network (cable or isolate in the tool)',
            'Leave the power on, do not log in or run things',
            'Note what is on the screen, with the time',
            'Hand it to the incident lead before anything else',
          ],
        },
      },
      {
        check: {
          ask: 'A workstation shows signs of ransomware. What do you do first?',
          replies: ['Switch it off at once and unplug it from the wall', 'Isolate it from the network, leave it on, and tell the incident lead', 'Reinstall Windows', 'Delete the odd files'],
          right: 1,
          why: 'Isolation stops the spread to other machines and keeps the memory and files intact for the investigation. The lead then decides the rest.',
        },
      },
      {
        lab: {
          title: 'Hand off a case at the watch wall',
          at: 2,
          intro: 'Zeke is leaving at 06:00 with a case open. Help him get the evidence safe and the handoff ready before he goes.',
          steps: [
            {
              do: 'Save the capture and fingerprint it',
              see: 'Zeke saves capture-5521.pcapng, runs sha256sum, and writes the first 12 characters of the hash and the time, 05:41 UTC, in the case log.',
            },
            {
              do: 'Isolate the laptop',
              ask: 'The laptop at 192.168.5.31 is still copying files out. What does Zeke do?',
              replies: ['Isolate it in the tool and leave it on', 'Power it off', 'Ask the user to restart it'],
              right: 0,
              why: 'Cutting the network stops the theft. Leaving it on keeps what is in memory. Restarting would lose it.',
            },
            {
              do: 'Note who is waiting on whom',
              see: 'The log reads: “05:50 UTC called Ana’s manager, no answer, will retry 07:00. Waiting on: manager callback; incident lead decision on firewall block.”',
            },
            {
              do: 'Check the handoff for a gap',
              ask: 'The draft handoff says “Laptop isolated, cap file saved.” What does the next analyst still not know?',
              replies: ['Nothing: it is complete', 'The path of the file, its hash and what the case is waiting on', 'Zeke’s phone number only'],
              right: 1,
              why: 'Without the location, the hash and the open items, the next person must ask Zeke or start over. Short does not mean thin.',
            },
          ],
          record: 'In your own words: what three things must a handoff note always state?',
          after: 'Status, what is waiting, and where the evidence is. Those three save the most time.',
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write the handoff note for Case 5521 in 70 to 150 words. State the status, a short timeline with UTC times, what you have done, what is waiting and on whom, and where the evidence is kept and its hash.',
          starter: 'Case 5521 is open. The laptop has been isolated. The next shift should look at it.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'gives times in UTC', count: '\\bUTC\\b', min: 2 },
            { name: 'states the status', uses: '\\b(open|contained|isolated|escalated)\\b', flags: 'i' },
            { name: 'says what is waiting and on whom', uses: '\\bwaiting on\\b', flags: 'i' },
            { name: 'says where the evidence is', uses: '\\b(evidence|capture|pcapng)\\b', flags: 'i' },
            { name: 'mentions the hash', uses: '\\b(hash|sha-?256)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the status in a few words, then two or three timeline lines with UTC times.',
            'Then what was done: isolated the laptop, saved the capture, called the manager.',
            'End with “Waiting on” and the evidence location with the first part of the hash.',
          ],
          solution: 'Case 5521: open, contained, escalated to the incident lead. Timeline: 02:14 UTC login from 203.0.113.50 to ana.reyes after 40 failures; 02:18 UTC about 300 payroll files copied; 05:30 UTC laptop 192.168.5.31 isolated from the network and left running. Done: account disabled, password reset, firewall block proposed. Waiting on: Ana’s manager to call back (asked 05:50 UTC, retry 07:00) and the incident lead to approve the block. Evidence: capture-5521.pcapng in the case folder, read-only, SHA-256 starts 9f3a1c07be41, saved 05:41 UTC.',
          review: 'Look for status, a UTC timeline, actions taken, open items with names, and the evidence location and hash.',
          after: 'The next analyst can walk in and carry on in five minutes. That is the whole job of a handoff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why isolate an infected machine instead of switching it off, and why record a hash?',
          look: ['memory', 'evidence', 'hash', 'changed'],
          model: 'Switching off erases the machine’s memory, which may hold the attacker’s traces, so you cut the network and leave it on. A hash is a fingerprint that later shows a saved file has not been changed, so the evidence can be trusted.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 is done. You can work a ticket, run a change, audit a small office and hand off a case. In Unit 4 you build a real project of your own.' },
    ],
    recap: [
      'A handoff note gives status, a short UTC timeline, what was done, what is waiting on whom and where the evidence is.',
      'A hash fingerprints a file. Record it with the time when you save a capture, and keep the original read-only.',
      'Chain of custody is a log of who handled the evidence, when and why.',
      'Isolate an infected machine from the network but leave it on, so its memory is kept. Then tell the incident lead.',
    ],
    words: [
      { term: 'handoff', means: 'passing an open case to the next shift with everything they need' },
      { term: 'hash', means: 'a short fingerprint of a file that changes if the file changes' },
      { term: 'chain of custody', means: 'a record of who handled evidence, when and why' },
      { term: 'isolate', means: 'cut a machine off from the network without switching it off' },
      { term: 'incident lead', means: 'the person in charge of a security incident' },
    ],
    homework: {
      deed: 'Fingerprint a file and write a handoff note for a made-up case',
      how: '1) Save a short capture of your own traffic, or any small file you made. 2) Take its SHA-256 hash with the command for your system and write it down with the time. 3) Copy the file, change one character in the copy, and hash it again. 4) Write what you saw. 5) Write a 100-word handoff note for an invented case. Keep it all.',
      link: 'https://www.wireshark.org/docs/wsug_html_chunked/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cyb202-13',
    title: 'Project: Plan Your Home Network Audit',
    minutes: 13,
    goals: [
      'Set the scope and the rules of a security review of your own network',
      'Build an inventory of what is on the network',
      'Write the plan that the next three lessons will follow',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. Over four lessons you do one real project and keep it: a security audit of your own home network, ending in a one-page report.',
        board: {
          title: 'CYB 202 · Lesson 13: Plan the audit',
          lines: [
            'The project: audit your own home network',
            'Lesson 13 plan · 14 do · 15 check · 16 show',
            'The result: a one-page report you can show',
            'Scope first: only what is yours, with permission',
          ],
        },
      },
      { say: 'Why this project? Every skill in this class fits in it. You will read traffic, check a router, look at certificates and write findings for someone.' },
      { say: 'Scope comes first. Scope is the written list of what you may look at and what you may not. Professionals never start without one.' },
      {
        say: 'Here is your scope in plain words. If a line does not fit your home, change the line, never the rule behind it.',
        board: {
          title: 'The rules of this project',
          lines: [
            'Only networks and devices you own or manage',
            'Ask the other people who live there first',
            'Look and listen; never attack, crack or guess logins',
            'No scanning of anyone else’s network, ever',
            'Write down every setting before you change it',
          ],
        },
      },
      { say: 'Shared homes need care. If a flatmate’s laptop is on the router, ask before looking at it. Their device is theirs, even on your Wi-Fi.' },
      {
        say: 'Next, the questions the audit must answer. Four are enough. Every task in lessons 14 and 15 will serve one of them.',
        board: {
          title: 'Four questions for the audit',
          lines: [
            'What is on my network? (the inventory)',
            'Is the router set up safely? (the checklist)',
            'What can someone nearby see of my traffic? (capture)',
            'Do the sites I use prove who they are? (certificates)',
          ],
        },
      },
      {
        check: {
          ask: 'Your neighbor’s Wi-Fi is open and you are curious how secure the router is. What does the scope of this project say?',
          replies: ['Scan it, since it is open', 'Leave it alone: it is not yours and you have no permission', 'Capture its traffic for practice', 'Try the default password'],
          right: 1,
          why: 'Scope is about permission, not about whether a door is open. Practice only on what is yours, or on sites built for it.',
        },
      },
      { say: 'The inventory is the heart of a plan. You cannot protect what you do not know is there. Most people find at least one device they forgot.' },
      {
        solve: {
          title: 'How many addresses can a home hold?',
          prompt: 'Your router gives out addresses in 192.168.1.0/24. A /24 has 256 addresses, but the first (network) and last (broadcast) are not given to devices, and the router itself uses one. How many addresses are left for your devices?',
          answer: 253,
          unit: 'addresses',
          hints: [
            'Start from 256 and take away the two special addresses.',
            'Then take away one more for the router.',
          ],
          solution: '256 − 2 = 254 usable addresses. The router takes one, which leaves 253 for devices. Most homes use far fewer, so a list of 30 devices is easy to check by hand.',
          after: 'A short list is a gift. Every device on it needs a name and a reason to be there.',
        },
      },
      {
        say: 'The inventory is a simple table. You will fill it from the router’s device list. Here are the columns, and one row as an example.',
        board: {
          title: 'The inventory table',
          lines: [
            'Name · Type · Address · Whose · Keep?',
            'Laptop · computer · 192.168.1.20 · mine · yes',
            'TV · media · 192.168.1.31 · family · yes',
            '? · unknown · 192.168.1.44 · ? · find out',
          ],
        },
      },
      { say: 'An unknown row is not a crisis. It is a task. Often it is a printer, a speaker or a phone with a private address setting. Find it before you judge it.' },
      {
        code: {
          title: 'Write your scope and plan',
          kind: 'write',
          prompt: 'Write the plan for your audit in 70 to 160 words. Say whose network it is and that you have permission, list the four questions or tasks, and say what you will NOT do. Use the words “scope” and “permission”.',
          starter: 'I will look at my network and see what is there.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'uses the word scope', uses: '\\bscope\\b', flags: 'i' },
            { name: 'mentions permission', uses: '\\bpermission\\b', flags: 'i' },
            { name: 'mentions the router', uses: '\\brouter\\b', flags: 'i' },
            { name: 'says what is out of scope', uses: '\\b(will not|won’t|won\'t|never|not touch|out of scope)\\b', flags: 'i' },
            { name: 'mentions the inventory', uses: '\\b(inventory|list of devices|device list)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one sentence: whose network, and who agreed that you may review it.',
            'Then name the four parts: inventory, router checklist, capture of your own computer, certificates.',
            'End with what you will not do, for example no scanning of other people’s devices and no guessing logins.',
          ],
          solution: 'The scope of this audit is my family’s home network, which I help run. I have permission from everyone who lives here, and I told them what I will look at. I will build an inventory of every device on the router’s device list, check the router’s settings against a short checklist, capture ten minutes of my own laptop’s traffic with Wireshark, and read the certificates of three sites I use. I will write down every setting before I change it. I will not scan other people’s devices, guess any password, or touch anything outside my home.',
          review: 'Look for ownership and permission, a clear list of tasks and an explicit statement of what is out of scope.',
          after: 'That paragraph is the most professional page in the whole project. Keep it at the top of your report.',
        },
      },
      { say: 'Next, a timetable. A project of four sittings of homework needs each sitting to have its own task. Here is how I split it.' },
      {
        say: 'Each sitting has one job and one thing to show at the end. If a sitting runs short, move the leftover to the next, never skip the check.',
        board: {
          title: 'Four sittings',
          lines: [
            '13: plan, scope and the first inventory',
            '14: collect: router, capture, certificates',
            '15: check each finding, rank, fix one',
            '16: one-page report and how to show it',
          ],
        },
      },
      {
        check: {
          ask: 'Which should you do before changing a router setting during the audit?',
          replies: ['Change it quickly, then write it down', 'Write down the current value first, so you can put it back', 'Reset the router to factory settings', 'Ask no one'],
          right: 1,
          why: 'Writing the old value first gives you a way back. A change you cannot undo is a change you should not make.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does an audit begin with scope and an inventory?',
          example: 'Because I need permission, and I cannot check what I have not listed.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan and the first inventory. Next lesson you collect the real evidence.' },
    ],
    recap: [
      'The project is a security audit of your own home network, finished as a one-page report.',
      'Scope comes first: only what you own or manage, with the permission of the people who live there, and no attacking or guessing logins.',
      'Four questions guide the work: what is on the network, is the router safe, what can be seen of the traffic and do the sites prove who they are.',
      'Build an inventory table, find every unknown device, and write down any setting before changing it.',
    ],
    words: [
      { term: 'scope', means: 'the written list of what you may look at and what you may not' },
      { term: 'inventory', means: 'a list of every device on a network, with its owner and purpose' },
      { term: 'audit', means: 'a careful, written check of something against a standard' },
      { term: 'permission', means: 'agreement from the owner, ideally in writing, to look' },
    ],
    homework: {
      deed: 'Write your audit plan and your first device inventory',
      how: '1) Tell the people you live with that you are reviewing the home network, and get their okay. 2) Write your plan: scope, permission, four tasks, what you will not do. 3) Log in to your router and open its device list (if someone else owns the router, ask them to sit with you). 4) Copy each device into a table: name, type, address, whose, keep. 5) Mark any unknown device “find out”. Save the plan and the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cyb202-14',
    title: 'Project: Collect the Evidence',
    minutes: 14,
    goals: [
      'Capture a short sample of your own computer’s traffic and read it',
      'Review your router against the checklist and record what you find',
      'Keep evidence in a form that you can check later',
    ],
    steps: [
      {
        say: 'Today the project moves from plan to doing. You collect evidence for each of the four questions. Collect first. Judge in the next lesson.',
        board: {
          title: 'CYB 202 · Lesson 14: Collect the evidence',
          lines: [
            'Router: the five-line checklist, with old values noted',
            'Capture: ten minutes of your own laptop’s traffic',
            'Certificates: three sites you use',
            'Fingerprint and log everything you save',
          ],
        },
      },
      { say: 'A rule of every audit: collecting and judging are separate steps. If you judge as you go, you stop looking when you find the first problem.' },
      {
        say: 'Start with the router. Use the checklist from the small office lesson. For each line, write what you found, not what you hope.',
        board: {
          title: 'Router record',
          lines: [
            'Admin password: changed / still default',
            'Firmware date and automatic updates: on / off',
            'Wi-Fi mode and passphrase length',
            'Guest network: yes / no',
            'Remote administration and WPS: on / off',
          ],
        },
      },
      { say: 'If you cannot find a setting, write “not found.” That is a finding too. Many routers hide settings under names like Advanced or Administration.' },
      {
        say: 'Next, the capture. Close your browser tabs, start Wireshark on your own computer and visit three sites you use. Stop after about ten minutes.',
        board: {
          title: 'The ten-minute capture',
          lines: [
            'Start Wireshark on your own Wi-Fi or Ethernet',
            'Visit three sites, then stop the capture',
            'Filter: dns, then tcp.port == 443',
            'Save as home-capture.pcapng, then hash it',
          ],
        },
      },
      { say: 'No dns lines? Your browser may use encrypted DNS. Try udp.port == 443 too (QUIC). Own traffic only. Do not hunt other devices.' },
      {
        solve: {
          title: 'What share of the capture is DNS?',
          prompt: 'Your capture holds 1,500 packets. The filter dns shows 120 of them. What percentage of the capture is DNS?',
          answer: 8,
          unit: 'percent',
          accept: ['8%', '8 percent'],
          hints: [
            'Divide the DNS packets by the total packets.',
            '120 divided by 1,500, times 100.',
          ],
          solution: '120 ÷ 1,500 = 0.08, which is 8%. DNS is small but telling: it names every site your machine looks up, even when the page itself is encrypted.',
          after: 'Writing a percentage like this is how you turn a capture into a finding.',
        },
      },
      {
        check: {
          ask: 'In your capture a login page to a site loads over plain http, not https. What do you record?',
          replies: ['Nothing: it loaded fine', 'The site, the time and that its login is sent unencrypted', 'That your Wi-Fi is broken', 'That the router is hacked'],
          right: 1,
          why: 'A login in plain text is a finding, whatever the site is. Record the site, the time and the packet number so you can point to it.',
        },
      },
      { say: 'Do not rush the router step. Take a photo or screenshot of each settings page before you touch anything. A picture is the best record of an old value.' },
      { say: 'Now certificates. Open the padlock or site-info icon on three sites and write the name, the issuer and the Not After date, as in lesson 7.' },
      {
        lab: {
          title: 'Practice collecting on a sample home',
          at: 1,
          intro: 'Anneke has built a sample home network on the bench. Collect its evidence the way you will collect your own.',
          steps: [
            {
              do: 'Read the sample router’s device list',
              see: 'Eleven devices. Ten have names such as laptop-ana, tv-livingroom and printer. One is listed as “unknown” at 192.168.1.44.',
            },
            {
              do: 'Decide how to handle the unknown device',
              ask: 'The unknown device is at 192.168.1.44. What is the right move for the audit?',
              replies: ['Attack it to see what it is', 'Check the router’s vendor and name hints, ask the household, and mark “find out”', 'Block it at once and say nothing'],
              right: 1,
              why: 'Collect first and ask. A vendor name in the router list or a question to the household usually names it. Blocking without knowing may cut off a family member’s device.',
            },
            {
              do: 'Open the sample capture and filter dns',
              see: 'Fifteen different names looked up. Fourteen are for sites on the family’s list. One is for a name that looks like random letters, repeated every minute.',
            },
            {
              do: 'Decide what to write down',
              ask: 'What goes in the evidence log for the odd repeated name?',
              replies: ['Nothing: it is only DNS', 'The name, the host that asked, the first time and the count', 'A guess that it is a virus'],
              right: 1,
              why: 'Facts only: what name, who asked, when and how often. Judging what it means is for the next lesson, with a second source.',
            },
          ],
          record: 'In your own words: why is collecting kept apart from judging?',
          after: 'You wrote facts, not conclusions. That is what makes an audit trustworthy.',
        },
      },
      { say: 'A word on time. Note the real time you did each step. Later you will want to say what the network looked like at 19:02 and not guess.' },
      { say: 'Everything you save gets a fingerprint and a log line. Take the SHA-256 hash of the capture and write the time. You learned this at the watch wall.' },
      {
        say: 'Keep your evidence in one folder, with one file for the router record, one for the inventory, the capture and a log. Here is the log shape.',
        board: {
          title: 'The evidence log',
          lines: [
            'Time (UTC) · What I did · File · Hash',
            '19:02 UTC · captured 10 min · home-capture.pcapng · 9f3a…',
            '19:20 UTC · router checklist · router.txt · b72d…',
            '19:35 UTC · three certificates · certs.txt · e08a…',
          ],
        },
      },
      {
        check: {
          ask: 'Should your Wi-Fi passphrase and your devices’ hardware addresses go into a report you will share?',
          replies: ['Yes, for completeness', 'No: leave them out or hide them before anyone else sees the report', 'Only the passphrase', 'Only if the report is long'],
          right: 1,
          why: 'Passphrases and hardware addresses identify and unlock your network. Keep them in your private evidence, and hide them in anything you share.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the four pieces of evidence you collect, and what question does each one answer?',
          look: ['inventory', 'router', 'capture', 'certificate'],
          model: 'The inventory shows what is on the network, the router record shows whether it is set up safely, the capture shows what someone nearby could see of my traffic, and the certificates show whether the sites prove who they are.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is the careful part: check each finding with a second source, rank them and fix one thing.' },
    ],
    recap: [
      'Collect first, judge later. Facts go in the log, conclusions come in the next step.',
      'Record the router against the five-line checklist and write “not found” where a setting is hidden.',
      'Capture ten minutes of your own traffic, filter dns and tcp.port == 443, save it and hash it.',
      'Keep evidence in one folder with a log, and keep passphrases and hardware addresses out of anything you share.',
    ],
    words: [
      { term: 'evidence log', means: 'a list of what you collected, when, in which file and its hash' },
      { term: 'finding', means: 'one fact the audit turned up, with where it came from' },
      { term: 'baseline', means: 'what is normal for a network, to compare later changes with' },
      { term: 'redact', means: 'to hide private details in something before sharing it' },
    ],
    homework: {
      deed: 'Collect your router record, a ten-minute capture and three certificates',
      how: '1) Fill in the router record, writing the old value of every setting (for a password write only “default” or “custom”, never the password itself). 2) Start Wireshark on your own machine (on Windows it needs Npcap, which its installer offers), visit three sites, stop after ten minutes, save home-capture.pcapng. 3) Take its SHA-256 hash and log the time. 4) Read the certificates of the three sites: name, issuer, Not After. 5) Put it all in one folder with the evidence log. Do not change a setting yet.',
      link: 'https://www.wireshark.org/docs/wsug_html_chunked/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cyb202-15',
    title: 'Project: Check, Rank and Fix',
    minutes: 13,
    goals: [
      'Check a finding with a second source before you believe it',
      'Rank findings by likelihood and impact',
      'Fix one finding and prove that it worked',
    ],
    steps: [
      {
        say: 'You have evidence. Now comes the part that separates a careful audit from a scary list: checking each finding, ranking them and fixing one.',
        board: {
          title: 'CYB 202 · Lesson 15: Check, rank, fix',
          lines: [
            'Check: a second source for every finding',
            'Rank: likelihood times impact',
            'Fix: one change, with the old value noted',
            'Retest: prove the fix did what you meant',
          ],
        },
      },
      { say: 'A finding from one source is a hunch. A router page says the firmware is old, but the router’s own update page may say it is current. Check both.' },
      { say: 'Say your capture shows a repeated odd name. A second source could be a search for the name, the router’s device list, or the device itself.' },
      {
        say: 'Here is the check, in plain steps. Run it for each finding and write down the answer. Some findings will vanish, and that is a good result.',
        board: {
          title: 'Checking a finding',
          lines: [
            'Can I see it a second way?',
            'Is there an innocent explanation?',
            'Which device or setting does it come from?',
            'Write: confirmed, explained or not confirmed',
          ],
        },
      },
      {
        check: {
          ask: 'The router page says remote administration is on. The router’s status page shows it is only reachable from inside the home. What is the finding?',
          replies: ['Confirmed: it is open to the internet', 'Not confirmed as an internet exposure; keep it on the list to turn off anyway', 'The router is hacked', 'Nothing at all'],
          right: 1,
          why: 'A second source changed the picture. Still, a setting nobody needs is better off, so note it as low risk and plan to turn it off.',
        },
      },
      { say: 'Be honest with yourself about findings that are only interesting. A router that is a little old may be fine. A password that is the default is not.' },
      { say: 'Next, ranking. You cannot fix everything on one evening, and a list of ten items with no order is easy to ignore.' },
      {
        say: 'Give each finding two scores from one to three. Likelihood is how likely it is to be used against you. Impact is how bad it would be.',
        board: {
          title: 'Scoring a finding',
          lines: [
            'Likelihood: 1 unlikely · 2 possible · 3 likely',
            'Impact: 1 small · 2 serious · 3 severe',
            'Score = likelihood × impact (1 to 9)',
            '6 to 9: fix first · 3 to 4: soon · 1 to 2: note',
          ],
        },
      },
      {
        solve: {
          title: 'Score a finding',
          prompt: 'A router still uses the factory admin password. It could be tried from a guest’s phone on the same Wi-Fi, so likelihood is 3. A takeover would expose everything, so impact is 3. What is the score?',
          answer: 9,
          hints: [
            'Multiply likelihood by impact.',
            '3 times 3.',
          ],
          solution: 'Score = 3 × 3 = 9, the top of the scale. It goes first on the list.',
          after: 'Scores are a conversation starter, not a law. If you disagree, change the score and say why.',
        },
      },
      {
        code: {
          title: 'Rank your findings',
          kind: 'js',
          prompt: 'Write `rank(findings)`. Each finding is `{ name, likelihood, impact }`. Return the names as an array, the highest score (likelihood × impact) first. For equal scores keep the order they were given in.',
          starter: [
            "const findings = [",
            "  { name: 'old firmware', likelihood: 2, impact: 2 },",
            "  { name: 'default admin password', likelihood: 3, impact: 3 },",
            "  { name: 'no guest network', likelihood: 2, impact: 1 },",
            "  { name: 'login page over http', likelihood: 2, impact: 2 },",
            "];",
            "",
            "function rank(findings) {",
            "  // highest likelihood × impact first; ties keep their order",
            "  return [];",
            "}",
            "",
            "console.log(rank(findings));",
          ].join('\n'),
          tests: [
            { name: 'ranks the default password first and ties in order', run: 'rank(findings)', expect: ['default admin password', 'old firmware', 'login page over http', 'no guest network'] },
            { name: 'one finding is returned as it is', run: "rank([{ name: 'a', likelihood: 1, impact: 1 }])", expect: ['a'] },
            { name: 'a higher impact beats a higher likelihood when the product is bigger', run: "rank([{ name: 'x', likelihood: 3, impact: 1 }, { name: 'y', likelihood: 2, impact: 3 }])", expect: ['y', 'x'] },
            { name: 'no findings gives an empty list', run: 'rank([])', expect: [] },
            { name: 'the original list is left alone', run: "(rank(findings), findings[0].name)", expect: 'old firmware' },
          ],
          hints: [
            'Make a copy first with `[...findings]`, so the original order stays.',
            'Sort the copy with `(a, b) => b.likelihood * b.impact - a.likelihood * a.impact`.',
            'Finish with `.map((f) => f.name)`. Sort keeps equal items in their old order.',
          ],
          solution: [
            "const findings = [",
            "  { name: 'old firmware', likelihood: 2, impact: 2 },",
            "  { name: 'default admin password', likelihood: 3, impact: 3 },",
            "  { name: 'no guest network', likelihood: 2, impact: 1 },",
            "  { name: 'login page over http', likelihood: 2, impact: 2 },",
            "];",
            "",
            "function rank(findings) {",
            "  return [...findings]",
            "    .sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact)",
            "    .map((f) => f.name);",
            "}",
            "",
            "console.log(rank(findings));",
          ].join('\n'),
          after: 'Security teams keep exactly this kind of list, called a risk register. Yours is the small, honest version.',
        },
      },
      {
        say: 'Fixing has its own small discipline. These four habits are what make a change safe enough to do at home on a weeknight.',
        board: {
          title: 'The safe fix',
          lines: [
            'Pick one change, not five',
            'Write the old value, never the new password',
            'Change it, then test the thing you meant to protect',
            'Test that everything else still works',
          ],
        },
      },
      { say: 'One change at a time matters. If you change three settings and something breaks, you will not know which one did it.' },
      { say: 'Do the fix at a calm time, not just before a video call or a deadline. If something breaks, you want the time and patience to undo it.' },
      { say: 'Now fix one thing. Choose the top finding you are able to fix safely. Write down the old value, make the change and then test it.' },
      {
        lab: {
          title: 'Fix and retest on the sample router',
          at: 1,
          intro: 'Back to Anneke’s sample home. The top finding is the default admin password. Fix it, then prove it.',
          steps: [
            {
              do: 'Write down the old setting',
              see: 'Anneke notes: “Admin password: factory default. Changed on this date, by me.” She does not write the new password on the sheet.',
            },
            {
              do: 'Change the admin password',
              ask: 'What makes a good new admin password?',
              replies: ['The Wi-Fi name plus 123', 'A long random passphrase kept in a password manager', 'The same password as email'],
              right: 1,
              why: 'Long, random and unique. Reusing the email password means one breach opens both.',
            },
            {
              do: 'Retest the old password',
              see: 'The old factory login now fails. The new one works. The Wi-Fi and every device keep working.',
            },
            {
              do: 'Record the result',
              ask: 'What goes in the log for this fix?',
              replies: ['“Fixed.”', 'Time, finding, what changed, and the retest result, without the password', 'The new password itself'],
              right: 1,
              why: 'The log proves the fix and the test without leaking the secret.',
            },
          ],
          record: 'In your own words: why is retesting part of a fix?',
          after: 'A fix with no retest is a hope. A retest turns it into a fact.',
        },
      },
      {
        check: {
          ask: 'After a change, a device in the house cannot join the Wi-Fi. What is the right step?',
          replies: ['Leave it and hope', 'Use your noted old value to undo the change, then work out the cause', 'Reset the router to factory defaults', 'Turn off security'],
          right: 1,
          why: 'This is why you note the old value first. Undo, restore service, then look for the cause with calm.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check findings, rank them and retest a fix, instead of just fixing everything you see?',
          look: ['second source', 'rank', 'retest', 'one change'],
          model: 'A second source stops you chasing false findings, ranking puts the worst first, and one change with a retest proves the fix and shows what broke if something does. Changing everything at once hides the cause of any problem.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish: one page of report, and how to say what you did to an employer.' },
    ],
    recap: [
      'Check every finding with a second source and mark it confirmed, explained or not confirmed.',
      'Score each finding by likelihood times impact, one to three each, and fix the highest scores first.',
      'Fix one thing safely: note the old value, change it, retest it and record the result without secrets.',
      'If a change breaks something, go back to the old value and look for the cause.',
    ],
    words: [
      { term: 'risk register', means: 'a list of risks with their likelihood, impact and what is being done' },
      { term: 'likelihood', means: 'how probable it is that something will happen' },
      { term: 'impact', means: 'how much damage it would do' },
      { term: 'retest', means: 'testing again after a fix to prove it worked' },
      { term: 'confirmed', means: 'a finding seen through a second source' },
    ],
    homework: {
      deed: 'Check, rank and fix one finding of your home audit',
      how: '1) For each finding, find a second source and mark it confirmed, explained or not confirmed. 2) Give each confirmed finding likelihood and impact scores and multiply. 3) Sort the list. 4) Fix the top one you can do safely, writing the old value first (never write the password). 5) Retest and log the result. Keep the ranked list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cyb202-16',
    title: 'Project: Report It and Show It',
    minutes: 13,
    goals: [
      'Write a one-page report that a non-technical person can act on',
      'Hide private details before you share your work',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'You have a plan, evidence, a ranked list and one real fix. Today you turn it into a one-page report, and into words an employer would understand.',
        board: {
          title: 'CYB 202 · Lesson 16: Report it and show it',
          lines: [
            'One page: summary, findings, fix, next steps',
            'Hide private details before sharing',
            'A résumé line with an action and a result',
            'A short story for an interview',
          ],
        },
      },
      { say: 'Hold this in mind all lesson: you are not proving you are clever. You are showing that you are careful, honest and useful. Employers hire that.' },
      { say: 'Reports are why security work gets done. A true finding that nobody can read changes nothing. Think of one reader: someone who lives in the house.' },
      {
        say: 'Here is the shape. Put the answer first. A reader who stops after the first three lines should still know what to do.',
        board: {
          title: 'The one-page report',
          lines: [
            'Summary: three sentences, the verdict and the top fix',
            'Scope: what I looked at, with permission',
            'Findings: ranked, each with what, why it matters, fix',
            'Done so far, and next steps with dates',
          ],
        },
      },
      { say: 'Use plain words. “The router accepts the factory password, so anyone on the Wi-Fi could take it over” beats “default credentials observed.”' },
      {
        check: {
          ask: 'Which is the best opening sentence for the summary?',
          replies: ['This report presents findings of a network review.', 'Mostly safe, but the router’s factory password was open to anyone on Wi-Fi; I fixed it.', 'Many things were found.', 'I used Wireshark and many tools.'],
          right: 1,
          why: 'It gives the verdict, the top problem, the fix and the rest in one breath. A reader can stop there and still act.',
        },
      },
      { say: 'Before you share, redact. Wi-Fi names, passphrases, hardware addresses, your street and the names of family members all come out or get hidden.' },
      {
        say: 'A few simple rules for what leaves your folder. Take them seriously, because a security report is exactly what an attacker would love to read.',
        board: {
          title: 'Before you share',
          lines: [
            'Remove passphrases and passwords, always',
            'Hide hardware addresses and the Wi-Fi name',
            'Say “a laptop,” not a person’s name',
            'Share the method, not the map of your home',
          ],
        },
      },
      {
        code: {
          title: 'Write the summary',
          kind: 'write',
          prompt: 'Write the summary of your report in 60 to 130 words. Give the verdict, the top finding and the fix you made, and say what comes next. Use the words “router” and “recommend”.',
          starter: 'I did a security audit and found some stuff. It went okay.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'mentions the router', uses: '\\brouter\\b', flags: 'i' },
            { name: 'says what was fixed', uses: '\\b(changed|fixed|turned off|updated|replaced|disabled)\\b', flags: 'i' },
            { name: 'makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'gives a number', uses: '\\d' },
            { name: 'is three or more sentences', sentences: [3, null] },
          ],
          hints: [
            'Sentence one: the verdict and the top finding.',
            'Sentence two: what you fixed and how you proved it with a retest.',
            'Last: how many findings remain, and what you recommend doing next, with a date.',
          ],
          solution: 'My home network is mostly in good shape, but the router accepted its factory admin password, so anyone on the Wi-Fi could have taken it over. I changed it to a long random passphrase, wrote the old setting in my log and confirmed that the old password now fails. The audit found 11 devices and 5 findings; 3 are confirmed and low risk. I recommend turning on automatic updates and setting up a guest network this month, then repeating the audit in six months and after any new device joins.',
          review: 'Look for verdict first, the top finding, the fix and its retest, a count and a clear recommendation with timing.',
          after: 'A reader could stop after that paragraph and still know what to do. That is a good summary.',
        },
      },
      { say: 'Now the employer. A résumé line has an action, a thing and a result. List it as a personal project, never a job. Honest numbers beat big words.' },
      {
        say: 'An interview story has four parts. People call it the STAR shape: the situation, the task, the action and the result. Practice it out loud once.',
        board: {
          title: 'A short interview story',
          lines: [
            'Situation: a home network nobody had checked',
            'Task: find what was unsafe, with permission',
            'Action: inventory, capture, router review, ranked fix',
            'Result: fixed the top risk and wrote it up',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Hacked home networks', 'Audited a home network: reviewed the router, analyzed a capture, fixed the top risk', 'Network security expert', 'Used many security tools daily'],
          right: 1,
          why: 'It says what you did, how big it was and the result, without claiming more than you did. “Hacked” and “expert” invite hard questions you cannot answer.',
        },
      },
      {
        lab: {
          title: 'Rehearse your project at the watch wall',
          at: 2,
          intro: 'Zeke is the interviewer today. He asks three questions about a project like yours. Answer in your head, then compare.',
          steps: [
            {
              do: 'Hear his first question: “Tell me about this project.”',
              ask: 'Which answer is best?',
              replies: ['“It was easy and nothing was wrong.”', 'A thirty-second STAR story with one number and the top fix', 'A list of every tool you opened'],
              right: 1,
              why: 'A short story with a result is easy to remember. Tools are a means, not the point.',
            },
            {
              do: 'Hear his second: “What would you do differently?”',
              see: 'Zeke wants honesty. A good answer: “I would take a baseline capture first, so I could compare after the fix, and check my devices’ firmware earlier.”',
            },
            {
              do: 'Hear his third: “How did you stay safe and legal?”',
              ask: 'What is the answer that shows judgment?',
              replies: ['“I scanned the neighbors for practice.”', '“Only my own network, with permission, noting every change.”', '“I turned off the firewall to see more.”'],
              right: 1,
              why: 'Scope and permission are the first thing a security employer wants to hear. It shows you can be trusted with real access.',
            },
          ],
          record: 'In your own words: how do you describe this project in thirty seconds?',
          after: 'You can now tell it plainly, with a result and a limit. That is what hiring teams look for in a beginner.',
        },
      },
      { say: 'What next? Your project fits a path many people take after a class like this. None is required. Practice sites have free levels; exams cost money.' },
      {
        say: 'Pick one next step and put a date on it. Learning drifts without a date, so write the date on the page.',
        board: {
          title: 'Where to go from here',
          lines: [
            'CompTIA Network+ and Security+: common first exams',
            'Free practice: TryHackMe and Blue Team Labs',
            'Next class here: CYB 301, Ethical Hacking',
            'Repeat your audit in six months',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes your audit trustworthy to someone who was not there?',
          look: ['scope', 'permission', 'evidence', 'retest'],
          model: 'I stayed in scope with permission, collected evidence before judging, checked findings with a second source, ranked by risk, retested my fix and wrote everything down with the private details hidden.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes CYB 202. You read packets, walled networks, protected data and caught intruders, and now you have a real project to prove it.' },
    ],
    recap: [
      'A one-page report puts the verdict and the top fix first, then scope, ranked findings, what is done and the next steps with dates.',
      'Redact passphrases, hardware addresses, the Wi-Fi name and personal names before sharing, and share the method rather than the map of your home.',
      'A résumé line gives an action, a size and a result, and claims only what you did.',
      'Tell the project as a short story, and say plainly that you stayed in scope with permission.',
    ],
    words: [
      { term: 'executive summary', means: 'the first few lines of a report that give the verdict and the top action' },
      { term: 'redaction', means: 'hiding private details in a document before sharing it' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a work story' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
    ],
    homework: {
      deed: 'Write your one-page audit report and your résumé line',
      how: '1) Write the one-page report: summary, scope, ranked findings, what you fixed, next steps with dates. 2) Redact passphrases, hardware addresses, the Wi-Fi name and personal names. 3) Write one résumé line with an action, a number and a result. 4) Say your thirty-second STAR story aloud once and note anything that was unclear. 5) Pick one next step and put a date on it. Keep the report in a folder you can show.',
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
    replies: ['The site uses a strong firewall', 'The login traveled in plain text, with no TLS', 'The password was salted', 'The capture is corrupt'],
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
  {
    ask: 'A capture shows one host sending 600 bare SYN packets to many different ports on a server in 12 seconds, most answered by RST. What does it most likely show?',
    replies: ['A normal page load', 'A port scan, at about 50 SYNs a second', 'A TLS handshake', 'A video call'],
    right: 1,
    why: 'Many bare SYNs to many ports, mostly refused with RST, is the pattern of a scan. 600 ÷ 12 is 50 a second, far above a person browsing.',
  },
  {
    ask: 'A rule allows source 10.0.0.0/16 into the file server. Another rule allows 10.0.4.0/24. How many addresses does the first rule cover?',
    replies: ['65,536', '256', '16', '1,024'],
    right: 0,
    why: 'A /16 leaves 16 bits free, and 2 to the 16th is 65,536. A smaller slash number is a wider range.',
  },
  {
    ask: 'Rule 1 allows tcp from the LAN to the DMZ on any port. Rule 2 denies tcp from the LAN to the DMZ on port 23. What is true of rule 2?',
    replies: ['It blocks Telnet', 'It is the default deny', 'It is shadowed by rule 1 and never fires', 'It only applies to replies'],
    right: 2,
    why: 'Rule 1 already matches every port from the LAN to the DMZ, so rule 2 can never be reached. Put the deny above the allow.',
  },
  {
    ask: 'A browser says a certificate is valid but covers shop.example.com while you opened pay.example.com. What is the right response?',
    replies: ['Click through: the certificate is real', 'Disable TLS in the browser', 'Stop: the name does not match, so treat the site as suspect', 'Reload until it works'],
    right: 2,
    why: 'A real certificate for the wrong name is what an impostor or a mistake presents. The name match is the whole point of the check.',
  },
  {
    ask: 'A server log is in UTC−5 and says 03:00. A firewall log is in UTC. What UTC time is the server’s line?',
    replies: ['22:00 the day before', '03:00', '04:00', '08:00'],
    right: 3,
    why: 'UTC−5 is five hours behind UTC, so add five: 03:00 + 5 = 08:00 UTC. Convert before you compare logs.',
  },
  {
    ask: 'A change request says “open the firewall for our vendor.” What is the best first step?',
    replies: ['Open it, then ask questions', 'Ask who, to which server, which port, why and until when', 'Refuse without a reply', 'Open all ports to the vendor’s company'],
    right: 1,
    why: 'A vague request gets a narrow rule only after you ask the questions. Every opening needs a source, a target, a port, a reason and an end date.',
  },
  {
    ask: 'A maintenance window is 120 minutes. A change needs 20 minutes to apply, 15 to test, 25 for review and 30 reserved for rollback. How many minutes are spare?',
    replies: ['20', '45', '90', '30'],
    right: 3,
    why: '20 + 15 + 25 + 30 = 90 minutes, so 120 − 90 = 30 are spare. A plan always reserves time for the way back.',
  },
  {
    ask: 'A workstation shows signs of ransomware. What do you do first?',
    replies: ['Isolate it from the network, leave it on, and tell the incident lead', 'Switch it off and unplug it from the wall', 'Reinstall the system', 'Delete the odd files'],
    right: 0,
    why: 'Isolation stops the spread, and leaving the machine on keeps the memory as evidence. The incident lead decides the rest.',
  },
  {
    ask: 'In a home audit, one finding has likelihood 2 and impact 3, another has likelihood 3 and impact 1. Which comes first?',
    replies: ['The second, because its likelihood is higher', 'Neither: they are equal', 'The first, with a score of 6 against 3', 'Whichever was found first'],
    right: 2,
    why: 'The score is likelihood × impact: 2 × 3 = 6 against 3 × 1 = 3. The higher score goes first.',
  },
  {
    ask: 'You are about to share your home audit report with a friend. What must you do first?',
    replies: ['Add the Wi-Fi passphrase for completeness', 'Post it publicly with a map of the house', 'Nothing: a report is harmless', 'Redact passphrases, hardware addresses and personal names'],
    right: 3,
    why: 'A security report is exactly what an attacker would like to read. Share the method and the lessons, not the keys or the map.',
  },
];
