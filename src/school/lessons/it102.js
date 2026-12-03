// IT 102 — Networking. Professor Ilse Brandvold, the Watch Room (the Slate
// Vault, Coppercrown). Packets and layers, IP addresses and subnets, switches,
// Wi-Fi, DNS and DHCP, and finding a fault with ping, traceroute and nslookup:
// the ground the CompTIA Network+ exam covers. Stations: 0 the demonstration
// table, 1 the network bench (Anneke, scanning the practice network),
// 2 the watch wall (Zeke, the analyst on watch). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it102-1',
    title: 'Packets and Layers: How Data Crosses a Network',
    minutes: 13,
    goals: [
      'Explain why data is sent in packets, and what a header and a payload are',
      'Name the four layers of the TCP/IP model and what each one adds',
      'Tell a MAC address, an IP address and a port apart',
    ],
    steps: [
      {
        say: "Welcome to the Watch Room. I'm Professor Brandvold. Every screen on that wall is a network doing its job. Today you learn how it does it.",
        board: {
          title: 'IT 102 · Lesson 1: Packets and Layers',
          lines: [
            'A network: devices linked so they can swap data',
            'Data travels in small pieces called packets',
            'Layers: each does one job and hands on',
            'Three kinds of address: MAC, IP and port',
          ],
        },
      },
      { say: 'Picture mailing a long book to a friend. You would not send it as one giant sheet. You would mail it chapter by chapter, numbered, in envelopes.' },
      { say: 'A network does the same. Your file is cut into small pieces, and each piece goes in its own envelope. That piece with its envelope is a packet.' },
      {
        say: 'The envelope part is the header. It holds the addresses and a sequence number. The data inside is the payload.',
        board: {
          title: 'A packet',
          lines: [
            'header: who it is from, who it is for, its number',
            'payload: a piece of your data',
            'On Ethernet, a packet is at most about 1,500 bytes',
            'A 4,000-byte file: 3 packets, each with its own header',
          ],
        },
      },
      { say: 'Why pieces? Many people share one cable. Small packets take turns, so nobody waits for someone else’s giant file. A lost piece is just sent again.' },
      { say: 'The pieces may even take different routes. At the far end, the sequence numbers put them back in order.' },
      {
        check: {
          ask: 'A file download loses one packet out of thousands. What does a packet-based network let the sender do?',
          replies: ['Resend only that packet', 'Restart the whole call from the beginning', 'Nothing; the file is ruined'],
          right: 0,
          why: 'Each packet is numbered and travels on its own. The missing number is noticed, and only that one piece is sent again.',
        },
      },
      { say: 'Sending data takes many jobs: wires, addresses, order, delivery, the app itself. So we split them into layers. Each layer talks only to its neighbors.' },
      {
        say: 'The model used on the real internet has four layers. Memorize them top to bottom.',
        board: {
          title: 'The TCP/IP model',
          lines: [
            '4 Application: web, email, DNS (the data itself)',
            '3 Transport: TCP or UDP, and the port number',
            '2 Internet: IP addresses, routing between networks',
            '1 Link: MAC addresses, cables, Wi-Fi, in one network',
          ],
        },
      },
      { say: 'You will also hear of the older seven-layer OSI model: Application, Presentation, Session, Transport, Network, Data Link, Physical.' },
      { say: 'Exams love OSI. People say "layer 2" for switches and "layer 3" for routers, and those are OSI numbers. Learn both models.' },
      {
        say: 'As data goes down the layers, each one wraps it in its own header. That wrapping is called encapsulation. At the far end it is unwrapped in reverse.',
        board: {
          title: 'Encapsulation',
          lines: [
            'Application: "GET /index.html"',
            'Transport adds a port: 443',
            'Internet adds IP addresses: from you to the server',
            'Link adds MAC addresses: to the next device only',
          ],
        },
      },
      {
        lab: {
          title: 'Wrap a web request in layers',
          at: 1,
          intro: 'Come over to the network bench. Anneke has a practice laptop here. We will build one web request, layer by layer.',
          steps: [
            {
              do: 'Start at the application layer',
              see: 'The browser writes a request: GET /index.html. That is the application layer, and it knows nothing about cables or addresses.',
            },
            {
              do: 'Add the transport header',
              ask: 'The page is secure (https). Which destination port does the transport layer write?',
              replies: ['80', '443', '25'],
              right: 1,
              why: 'HTTPS uses port 443. Plain HTTP is 80 and email sending is 25. The port tells the server which program should get this packet.',
            },
            {
              do: 'Add the IP header',
              see: 'Your laptop’s IP address goes in as the source and the server’s as the destination. Routers do not change them. (One exception, NAT, comes in lesson 2.)',
            },
            {
              do: 'Add the Ethernet frame',
              see: 'The link layer writes the MAC address of your laptop and of the router next to it. Not of the far-away server. A MAC address only matters on this one cable.',
            },
            {
              do: 'Follow it over the router',
              ask: 'The packet crosses the router to the next network. What changes?',
              replies: ['The IP addresses', 'The MAC addresses in the frame', 'Nothing at all'],
              right: 1,
              why: 'The router strips the old frame and builds a new one for the next hop, with new MAC addresses. The IP source and destination stay the same.',
            },
          ],
          record: 'In your own words: which address changes at every hop, and which stays the same from end to end?',
          after: 'That is the whole trick of the internet: IP addresses for the long trip, MAC addresses for each step of it.',
        },
      },
      { say: 'So three kinds of address. A MAC address names a network card. An IP address names a place on a network. A port names a program.' },
      {
        say: 'At the transport layer there are two choices. TCP is careful. UDP is fast.',
        board: {
          title: 'TCP and UDP',
          lines: [
            'TCP: handshake first (SYN, SYN-ACK, ACK)',
            'TCP: numbers, checks and resends: web, email, files',
            'UDP: just sends, no resends: video calls, DNS, games',
            'Ports: 80 web · 443 secure web · 22 SSH · 53 DNS',
          ],
        },
      },
      {
        check: {
          ask: 'A live game sends your position 60 times a second. Why is UDP a good fit?',
          replies: ['An old position is useless, so resending it wastes time', 'UDP is encrypted', 'TCP cannot carry game data'],
          right: 0,
          why: 'By the time TCP resent a lost position, a newer one would already be here. For live data, speed beats perfect delivery. UDP is not encrypted on its own.',
        },
      },
      {
        solve: {
          title: 'Bits and bytes',
          prompt: 'A 150-megabyte (MB) file crosses a link rated at 100 megabits per second (Mbps). Ignoring headers and delays, how many seconds does it take?',
          answer: 12,
          tolerance: 0.1,
          unit: 'seconds',
          hints: [
            'Link speeds are quoted in bits, file sizes in bytes. There are 8 bits in a byte. Convert first.',
            '150 MB × 8 = 1,200 megabits. Now divide by the speed.',
          ],
          solution: '150 MB × 8 bits per byte = 1,200 megabits. 1,200 Mb ÷ 100 Mb per second = 12 seconds. Confusing the two units is off by a factor of 8.',
          after: 'Lowercase b is a bit and capital B is a byte. Providers sell in bits. Your downloads show bytes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the internet cut data into packets instead of sending a file whole?',
          look: ['packet', 'share', 'resend', 'header'],
          model: 'Cutting data into small numbered packets lets many people share the same links by taking turns. If one packet is lost, only it is sent again, and the numbers in the headers put them back in order.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how a device is found by its IP address, and how we carve one big range of addresses into smaller networks.' },
    ],
    recap: [
      'Data travels in numbered packets: a header with addresses, and a payload with a piece of the data.',
      'The TCP/IP model has four layers: application, transport, internet, link. Each wraps the data in its own header.',
      'MAC addresses work on one link, IP addresses work end to end, and ports pick the program.',
      'TCP checks and resends; UDP is fast and does not. File sizes are in bytes and link speeds in bits.',
    ],
    words: [
      { term: 'packet', means: 'a small piece of data with a header (addresses, number) and a payload' },
      { term: 'encapsulation', means: 'each layer wrapping the data in its own header on the way down' },
      { term: 'MAC address', means: 'the hardware address of a network card, used on one local link' },
      { term: 'IP address', means: 'the address of a device on a network, used from end to end' },
      { term: 'port', means: 'a number that says which program on a device should get the packet' },
      { term: 'TCP', means: 'transport protocol that sets up a connection and resends lost data' },
      { term: 'UDP', means: 'transport protocol that sends without checking; fast, used for live data' },
    ],
    homework: {
      deed: 'Find your own IP and MAC address, and name the layer of each',
      how: 'On Windows, open Command Prompt and type ipconfig /all. On a Mac, open Terminal and type ifconfig (or look in Network settings). Write down your IPv4 address and your physical (MAC) address, and note which layer of the TCP/IP model each belongs to. Then open any web page: if its address starts with https, it uses port 443.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it102-2',
    title: 'IP Addresses, Subnets and Routers',
    minutes: 14,
    goals: [
      'Read an IPv4 address and a subnet mask, and say how many hosts a subnet holds',
      'Find the network address of any address given its prefix',
      'Say what a router, a default gateway and a private address do',
    ],
    steps: [
      {
        say: 'Last time you saw addresses in packets. Now we learn how they are built, and how to carve one range into small, tidy networks.',
        board: {
          title: 'IT 102 · Lesson 2: IP addresses and subnets',
          lines: [
            'An IPv4 address is 32 bits, in four parts',
            'The mask splits it: network part, host part',
            '/24, /26 and friends',
            'A router joins networks',
          ],
        },
      },
      { say: 'An IPv4 address is 32 bits long. We write it as four numbers from 0 to 255, separated by dots. Each number is eight bits, called an octet.' },
      {
        say: 'Each octet is a byte. The bit values from left to right are 128, 64, 32, 16, 8, 4, 2, 1. Add up the ones that are switched on.',
        board: {
          title: 'Octets in binary',
          lines: [
            'bit values: 128 64 32 16 8 4 2 1',
            '192 = 11000000',
            '168 = 10101000',
            '255 = 11111111',
          ],
        },
      },
      { say: 'Check one yourself. 192 is 128 plus 64, so the first two bits are on and the rest are off. That is 11000000.' },
      {
        say: 'Every address has two parts. The front names the network, like a street. The rest names the host, like a house number. The mask marks the split.',
        board: {
          title: 'Network part and host part',
          lines: [
            '192.168.1.37 with mask 255.255.255.0',
            'mask in bits: 24 ones, then 8 zeros',
            'Shorthand: 192.168.1.37/24 (the prefix length)',
            'network 192.168.1.0 · hosts .1 to .254',
          ],
        },
      },
      { say: 'The /24 means the first 24 bits are the network. That leaves 8 bits for hosts, which is 2 to the 8th, or 256 addresses.' },
      { say: 'Two are reserved. All host bits zero is the network address, its name. All host bits one is the broadcast address, which means "everyone here".' },
      {
        say: 'So the number of usable hosts in a subnet is two to the power of the host bits, minus two.',
        board: {
          title: 'Usable hosts',
          lines: [
            'host bits = 32 − prefix',
            'usable = 2^(host bits) − 2',
            '/24: 256 − 2 = 254 · /25: 126 · /26: 62',
            '/27: 30 · /28: 14 · /29: 6 · /30: 2',
          ],
        },
      },
      {
        check: {
          ask: 'A small branch office has 40 devices and may grow a little. Which subnet is the smallest that fits them?',
          replies: ['/27, which holds 30', '/26, which holds 62', '/25, which holds 126', '/28, which holds 14'],
          right: 1,
          why: '/27 gives only 30 usable addresses, too few. /26 gives 62, enough with room to grow. /25 works but wastes more than it needs.',
        },
      },
      {
        solve: {
          title: 'Hosts in a subnet',
          prompt: 'The network `192.168.5.0/27` is set up for the accounting team. How many usable host addresses does it have?',
          answer: 30,
          hints: [
            'A /27 uses 27 bits for the network. How many bits are left for hosts?',
            '5 host bits means 2^5 = 32 addresses. Take away the network and broadcast addresses.',
          ],
          solution: '32 − 27 = 5 host bits. 2^5 = 32 addresses. Subtract the network address and the broadcast address: 32 − 2 = 30 usable hosts.',
          after: 'Thirty it is. Lose two, always.',
        },
      },
      {
        say: 'Where does a subnet start? With a /26, each block is 64 addresses. The mask’s last octet is 192, and 256 minus 192 is the block size, 64.',
        board: {
          title: '192.168.1.0/24 cut into four /26 networks',
          lines: [
            '192.168.1.0/26 · hosts .1 to .62 · broadcast .63',
            '192.168.1.64/26 · hosts .65 to .126 · broadcast .127',
            '192.168.1.128/26 · hosts .129 to .190 · broadcast .191',
            '192.168.1.192/26 · hosts .193 to .254 · broadcast .255',
          ],
        },
      },
      {
        solve: {
          title: 'Which network is this host on?',
          prompt: 'A laptop has the address `10.4.3.77/26`. What is its network address? Type it like 10.0.0.0.',
          answer: '10.4.3.64',
          hints: [
            'A /26 splits the last octet into blocks of 64: 0, 64, 128, 192.',
            '77 falls between 64 and 128. The network address is where its block begins.',
          ],
          solution: 'Blocks of 64 start at 0, 64, 128, 192. The number 77 is in the block that starts at 64 (64 to 127). The network address is 10.4.3.64.',
          after: 'That is subnet math with no calculator. Practice makes it quick.',
        },
      },
      { say: 'Now the router, which connects networks. Same-subnet devices talk directly. For another subnet, a device hands the packet to its default gateway.' },
      {
        lab: {
          title: 'Two subnets and a router',
          at: 1,
          intro: 'Back to the network bench. Anneke has cabled two small networks together with one router. We will see who can reach whom.',
          steps: [
            {
              do: 'Check laptop A: 192.168.1.20/24',
              see: 'Laptop A lives on 192.168.1.0/24. Its default gateway is 192.168.1.1, which is the router’s port facing this network.',
            },
            {
              do: 'Ping printer 192.168.1.50 from laptop A',
              see: 'It answers at once. Same subnet, so laptop A sends straight to the printer’s MAC address without bothering the router.',
            },
            {
              do: 'Ping server 192.168.2.10 from laptop A',
              ask: 'The server is on 192.168.2.0/24. Where does laptop A send the packet first?',
              replies: ['Straight to 192.168.2.10', 'To the default gateway, 192.168.1.1', 'To every device by broadcast'],
              right: 1,
              why: 'The server is on another network. A device never tries to reach it directly. It hands the packet to the default gateway, and the router carries it on.',
            },
            {
              do: 'Clear the gateway setting and try again',
              see: 'Laptop A still reaches the printer, but pings to the server fail at once with an unreachable error. Without a gateway, nothing outside its own subnet can be reached.',
            },
            {
              do: 'Change laptop A’s mask to /25',
              ask: 'With /25, is the printer at 192.168.1.50 still on the same subnet?',
              replies: ['Yes: .0 to .127 is one network', 'No: it moves to the other subnet', 'Impossible to tell'],
              right: 0,
              why: 'A /25 covers 192.168.1.0 to 192.168.1.127. Both .20 and .50 sit inside it, so they still talk directly.',
            },
          ],
          record: 'In your own words: what does a device do with a packet for an address outside its own subnet?',
          after: 'A wrong gateway or mask is one of the most common faults you will ever fix.',
        },
      },
      { say: 'Some ranges are private and never routed on the internet: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Your home network uses one.' },
      { say: 'How do private addresses reach the internet? Your router does NAT: it swaps your private address for its public one and keeps a table for replies.' },
      {
        check: {
          ask: 'Which of these is a private address?',
          replies: ['172.15.4.9', '172.20.4.9', '192.169.4.9', '11.168.4.9'],
          right: 1,
          why: 'The private 172 range is 172.16.0.0 to 172.31.255.255, so 172.20 is inside it. 172.15 and 192.169 each just miss their private ranges.',
        },
      },
      { note: { prompt: 'Write the three private ranges in your notebook, and the prefix of each.', example: '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16' } },
      { pause: PAUSE },
    ],
    recap: [
      'An IPv4 address is 32 bits as four octets; the mask or prefix says how many bits are the network.',
      'Usable hosts = 2^(host bits) − 2, because the network and broadcast addresses are reserved.',
      'To find a network address, find which block of its size the address falls in.',
      'A router joins subnets; a device sends anything off-subnet to its default gateway. Private ranges use NAT to reach the internet.',
    ],
    words: [
      { term: 'subnet mask', means: 'the pattern that says which bits of an address are the network part' },
      { term: 'prefix length', means: 'the number after the slash: how many bits belong to the network' },
      { term: 'network address', means: 'the first address in a subnet, all host bits zero; it names the network' },
      { term: 'broadcast address', means: 'the last address in a subnet, all host bits one; it reaches every host' },
      { term: 'default gateway', means: 'the router address a device uses for anything outside its subnet' },
      { term: 'private address', means: 'an address from a reserved range that is not routed on the internet' },
      { term: 'NAT', means: 'a router swapping private addresses for its public one and back' },
    ],
    homework: {
      deed: 'Plan the subnets for a pretend 3-department office',
      how: 'Say an office has 25 laptops in Sales, 50 in Engineering and 10 in Finance, and has been given 192.168.10.0/24. On paper choose a prefix for each department that fits it with room to grow, write each network address and its usable range, and make sure none overlap. Start the largest group at 192.168.10.0.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it102-3',
    title: 'Switches, Wi-Fi, DNS and DHCP',
    minutes: 14,
    goals: [
      'Explain how a switch learns where devices are, and why it beats a hub',
      'Set up a Wi-Fi network sensibly, with the right band, channel and security',
      'Walk through what DHCP and DNS each do when a device joins a network',
    ],
    steps: [
      {
        say: 'You have addresses and routers. Now the quiet machinery inside one network: switches, Wi-Fi, and the two services that make everything just work.',
        board: {
          title: 'IT 102 · Lesson 3: Switches, Wi-Fi, DNS, DHCP',
          lines: [
            'A switch learns MAC addresses and forwards smartly',
            'Wi-Fi: an access point, a band, a channel, a key',
            'DHCP hands out addresses',
            'DNS turns names into addresses',
          ],
        },
      },
      { say: 'A switch connects devices on one network. Each port goes to one device. It keeps a MAC address table: this MAC is on port 3, that one on port 5.' },
      { say: 'It builds the table itself. Each frame that arrives, it notes the source MAC and the port it came in on.' },
      { say: 'If a frame’s destination is not in the table yet, the switch floods it out every other port. The right device answers, and the switch learns.' },
      {
        say: 'Compare an old hub. A hub repeated every frame out every port, so everybody heard everybody. A switch sends a frame only where it needs to go.',
        board: {
          title: 'Switch vs hub vs router',
          lines: [
            'Hub: repeats to every port (old, avoid)',
            'Switch: layer 2, forwards by MAC address',
            'Router: layer 3, forwards by IP address, joins networks',
            'A switch keeps one network; a router connects networks',
          ],
        },
      },
      {
        lab: {
          title: 'Watch a switch learn',
          at: 1,
          intro: 'Come to the network bench. Anneke just plugged a fresh switch in. Its MAC table is empty. Watch it learn.',
          steps: [
            {
              do: 'Look at the empty MAC table',
              see: 'No entries at all. The switch has seen nothing yet, so it does not know which device is on which port.',
            },
            {
              do: 'Send a frame from laptop A (port 1) to laptop B',
              see: 'The switch records A’s MAC on port 1. It does not know B yet, so it floods the frame out every other port. B answers.',
            },
            {
              do: 'Read the table after B replies',
              ask: 'B’s reply arrived on port 2. What does the switch now know?',
              replies: ['B is on port 2', 'B is on port 1', 'Nothing new until it is rebooted'],
              right: 0,
              why: 'The switch notes the source MAC of every frame with the port it arrived on. Now it knows A is on port 1 and B is on port 2.',
            },
            {
              do: 'Send another frame from A to B',
              see: 'This time the frame goes out of port 2 only. The printer on port 3 sees nothing. That is why switches are faster and a little more private than hubs.',
            },
          ],
          record: 'In your own words: how does a switch find out which device is on which port?',
          after: 'No one configured that table. It teaches itself from the traffic.',
        },
      },
      { say: 'But frames need a MAC, and you only know an IP address. That is ARP, the Address Resolution Protocol.' },
      { say: 'A device shouts to its whole network: who has 192.168.1.1?' },
      { say: 'The owner answers with its MAC address, and the asker keeps the answer in a cache. That is how IP and MAC meet on a local network.' },
      {
        say: 'Now Wi-Fi. An access point is a switch with radio. Your device finds it by its network name, the SSID, joins on a band, and encrypts with a key.',
        board: {
          title: 'Wi-Fi choices',
          lines: [
            '2.4 GHz: longer range, slower, crowded (microwaves!)',
            '5 GHz: faster, shorter range, many more channels',
            '2.4 GHz channels 1, 6, 11 do not overlap (U.S.)',
            'Security: WPA3, or WPA2 with a long passphrase',
            'Never WEP or an open network for real work',
          ],
        },
      },
      { say: 'Offices keep a separate guest network, so a visitor’s phone never sits beside the file server. Change the router’s default admin password on day one.' },
      {
        check: {
          ask: 'Your neighbors’ Wi-Fi all uses channels 1 and 6 on 2.4 GHz. For the least interference, which do you pick?',
          replies: ['Channel 3, halfway between', 'Channel 11', 'Channel 1, the same as the strongest'],
          right: 1,
          why: 'In the U.S. channels 1, 6 and 11 are the ones that do not overlap. With 1 and 6 taken, 11 keeps clear of both. Channel 3 would overlap them both.',
        },
      },
      {
        say: 'A new phone joins your Wi-Fi with no address. DHCP gives it one. The server holds a pool of addresses and lends them out on a lease.',
        board: {
          title: 'DHCP: DORA',
          lines: [
            'Discover: "Is there a DHCP server out there?"',
            'Offer: "Yes. You could have 192.168.1.101."',
            'Request: "I will take that one, please."',
            'Acknowledge: "It is yours for the lease time."',
            'It also sends the mask, gateway and DNS server',
          ],
        },
      },
      {
        say: 'DNS, the Domain Name System, is the phone book. You type a name; your device asks a DNS resolver; the resolver goes looking and returns an IP address.',
        board: {
          title: 'DNS records you will meet',
          lines: [
            'A: name to IPv4 address · AAAA: name to IPv6 address',
            'CNAME: an alias for another name',
            'MX: where the domain’s email goes',
            'The answer is cached for its TTL (seconds)',
          ],
        },
      },
      { say: 'Behind the resolver lies a chain: a root server points to the .com servers, which point to the domain’s own servers. Those give the final answer.' },
      {
        lab: {
          title: 'A phone joins the network',
          at: 2,
          intro: 'Over to the watch wall. Zeke has a log on screen of one phone joining the guest Wi-Fi. Let’s read it in order.',
          steps: [
            {
              do: 'Read the first line: the phone joins Wi-Fi',
              see: 'The phone finds the SSID "Guest", the passphrase checks out, and the link is up. It has a MAC address on the Wi-Fi, but no IP address yet.',
            },
            {
              do: 'Read the DHCP exchange',
              see: 'Discover, offer, request, acknowledge. The phone leaves with 192.168.20.43, a mask of /24, the gateway 192.168.20.1 and a DNS server, all on a 24-hour lease.',
            },
            {
              do: 'The user opens a web page',
              ask: 'The phone knows the name of the site but not its address. What does it do first?',
              replies: ['Send the page request to the gateway at once', 'Ask the DNS server for the site’s IP address', 'Run a new DHCP exchange'],
              right: 1,
              why: 'Packets need an IP address, and a name gives you none. The phone asks DNS first. Only then can it send the web request.',
            },
            {
              do: 'Read the DNS answer',
              see: 'The log shows a DNS reply: an A record with an address and a TTL of 300. The phone will not ask again for five minutes. Then the page request goes to the gateway.',
            },
          ],
          record: 'In your own words: list in order what a phone needs before it can load a web page.',
          after: 'Link, address, name, page. Whenever a phone is online, those four things went right in that order.',
        },
      },
      {
        solve: {
          title: 'Size a DHCP pool',
          prompt: 'The router hands out addresses from 192.168.1.100 to 192.168.1.199, both included. How many devices can hold a lease at one time?',
          answer: 100,
          hints: [
            'Count the addresses from 100 up to 199, counting both ends.',
            '199 − 100 = 99, but both ends count, so add one.',
          ],
          solution: '199 − 100 = 99. Both ends are included, so there are 99 + 1 = 100 addresses in the pool, and 100 devices at a time.',
          after: 'The classic off-by-one. Count both ends.',
        },
      },
      {
        check: {
          ask: 'A laptop can load a site by typing its IP address but not by its name. Which service is the likely culprit?',
          replies: ['The switch’s MAC table', 'DHCP', 'DNS', 'The Wi-Fi channel'],
          right: 2,
          why: 'Reaching the IP address proves the link, address and routing all work. Only the name lookup fails, so DNS is the place to look.',
        },
      },
      { note: { prompt: 'In your own words, write what DHCP and DNS each do, in one line apiece.', example: 'DHCP lends my device an address. DNS turns a name into an address.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A switch learns each device’s MAC from the frames it sees and forwards frames only to the right port; a router connects networks.',
      'ARP finds the MAC for an IP on the local network.',
      'For Wi-Fi, choose the band and a clear channel, use WPA3 or WPA2 with a long passphrase, and keep a guest network.',
      'DHCP leases an address, mask, gateway and DNS server (DORA). DNS turns names into IP addresses and caches answers for the TTL.',
    ],
    words: [
      { term: 'switch', means: 'a layer 2 device that forwards frames by MAC address to the right port' },
      { term: 'ARP', means: 'the request that finds the MAC address belonging to an IP address on the local network' },
      { term: 'SSID', means: 'the name of a Wi-Fi network' },
      { term: 'DHCP', means: 'the service that leases an IP address and settings to a device' },
      { term: 'lease', means: 'the time a DHCP-assigned address is yours before it must be renewed' },
      { term: 'DNS', means: 'the service that turns names into IP addresses' },
      { term: 'TTL (DNS)', means: 'how long, in seconds, a DNS answer may be cached' },
    ],
    homework: {
      deed: 'Look at your home Wi-Fi and DNS settings and write them down',
      how: 'Log in to your router (the address is often on a sticker, such as 192.168.1.1) or open your device’s Wi-Fi details. Write down the band (2.4 or 5 GHz), the channel if it is shown, the security type, the DHCP range, and the DNS server your network hands out. If you see WEP or no security, tell whoever owns the network. Do not change anything that is not yours.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it102-4',
    title: 'Finding the Fault: ping, traceroute and nslookup',
    minutes: 14,
    goals: [
      'Work up from the bottom, testing one layer at a time with ping',
      'Read a ping and a traceroute, and say what a timeout or a star means',
      'Use nslookup and ipconfig to tell a DNS problem from a connection problem',
    ],
    steps: [
      {
        say: 'Someone says the internet is down. They almost never mean the internet. Today you learn to find out what they do mean, in about two minutes.',
        board: {
          title: 'IT 102 · Lesson 4: Finding the fault',
          lines: [
            'Test from the inside out, one step at a time',
            'ping: is it alive, and how fast?',
            'traceroute: where does the path stop?',
            'nslookup: does the name resolve?',
          ],
        },
      },
      { say: 'Ping sends a small echo request and waits for an echo reply. It uses ICMP, a helper protocol of the internet layer. It asks one thing: are you there?' },
      {
        say: 'Here is a ping output. It tells you more than "yes". Read the loss and the time.',
        board: {
          title: 'ping 8.8.8.8',
          lines: [
            'Reply from 8.8.8.8: bytes=32 time=14ms TTL=117',
            'Reply from 8.8.8.8: bytes=32 time=15ms TTL=117',
            'Request timed out.',
            'Reply from 8.8.8.8: bytes=32 time=14ms TTL=117',
            'Sent = 4, Received = 3, Lost = 1 (25% loss)',
          ],
        },
      },
      { say: 'The time is the round trip in milliseconds. "Request timed out" means no reply came back.' },
      { say: 'Some loss is a warning: a bad cable, a weak signal or a busy link.' },
      {
        solve: {
          title: 'Packet loss',
          prompt: 'You run a ping that sends 20 packets and gets 17 replies. What percentage of packets was lost?',
          answer: 15,
          unit: '%',
          hints: [
            'First find how many packets got no reply.',
            '3 lost out of 20 sent. Divide, then multiply by 100.',
          ],
          solution: '20 − 17 = 3 packets lost. 3 ÷ 20 = 0.15, which is 15% loss. Even a few percent makes a video call stutter.',
          after: 'Fifteen percent loss is bad. Under one percent is what you want.',
        },
      },
      { say: 'Now the method. Start at your own machine and work outward. Each ping tests one more layer. The first one that fails tells you where the trouble is.' },
      {
        say: 'Memorize this ladder. It is how a technician thinks.',
        board: {
          title: 'The ping ladder',
          lines: [
            '1. ping 127.0.0.1: is my own network software OK?',
            '2. ping my own IP: is my network card OK?',
            '3. ping the default gateway: can I reach my router?',
            '4. ping 8.8.8.8: can I reach the internet?',
            '5. ping a name: does DNS work?',
          ],
        },
      },
      { say: '127.0.0.1 is the loopback address. A packet sent to it never leaves your machine. If that fails, the software on your own computer is broken.' },
      {
        check: {
          ask: 'Ping to the gateway works. Ping to 8.8.8.8 times out. Where does the trouble most likely sit?',
          replies: ['In the laptop’s network card', 'Beyond the router: the router’s link to the provider', 'In DNS'],
          right: 1,
          why: 'The laptop reaches its own router, so its card and the local network work. The break lies past the router. DNS is not involved yet, because you pinged an address, not a name.',
        },
      },
      {
        say: 'Traceroute shows the path hop by hop. Its packets carry a small TTL, time to live, that each router lowers by one.',
        board: {
          title: 'tracert example.com (Windows)',
          lines: [
            '1   1 ms   192.168.1.1   (your router)',
            '2   9 ms   10.20.0.1     (your provider)',
            '3   * * *  Request timed out',
            '4  12 ms   203.0.113.9',
            'On Mac and Linux the command is traceroute',
          ],
        },
      },
      { say: 'A router that lowers it to zero drops the packet and reports back. That is how each hop is found. A star means no reply.' },
      { say: 'A lone star means little: many routers are set not to answer. Worry when the trace dies at one hop for good.' },
      { say: 'And nslookup asks DNS directly. Give it a name and it shows the resolver it used and the addresses it got back. Try another resolver to compare.' },
      {
        check: {
          ask: 'A traceroute shows one hop of * * * and the trace then continues normally. What is the best reading?',
          replies: ['That router is broken', 'It probably just does not answer these packets; the path works', 'Your DNS is down'],
          right: 1,
          why: 'The traffic got past it: later hops answered. Plenty of routers ignore probes. Worry only when everything after a hop is silent too.',
        },
      },
      {
        lab: {
          title: 'Three complaints, one ladder',
          at: 2,
          intro: 'Come to the watch wall. Zeke has three tickets open. For each, we run the ladder and say where the break is.',
          steps: [
            {
              do: 'Ticket 1: ping the gateway',
              see: 'Ping 127.0.0.1 works. Ping the machine’s own IP works. Ping the gateway: "Destination host unreachable". The machine’s own address starts with 169.254.',
            },
            {
              do: 'Read what 169.254 means',
              ask: 'An address starting 169.254 is a machine that never got a DHCP lease. What is the fix?',
              replies: ['Renew the lease and check the DHCP server or cable', 'Change the DNS server', 'Replace the website'],
              right: 0,
              why: 'A 169.254 address is one the machine gave itself when DHCP did not answer. Check the cable or Wi-Fi and the DHCP server, then ipconfig /renew.',
            },
            {
              do: 'Ticket 2: ping 8.8.8.8, then google.com',
              see: 'Ping 8.8.8.8 works, 14 ms. Ping google.com says "could not find host". The connection is fine. Only names fail.',
            },
            {
              do: 'Use nslookup to confirm',
              ask: 'nslookup google.com says "request timed out". Which setting do you check next?',
              replies: ['The default gateway', 'The DNS server address the machine is using', 'The switch port'],
              right: 1,
              why: 'The path to the internet works, so the DNS server, or the address the machine uses for it, is at fault. Try another resolver, such as 1.1.1.1, to prove it.',
            },
            {
              do: 'Ticket 3: run traceroute to a slow site',
              see: 'tracert shows hop 1 at 1 ms, hop 2 at 8 ms, hop 3 at 11 ms, and hop 6 jumps to 240 ms. Hops after it stay slow. The delay starts at hop 6.',
            },
          ],
          record: 'In your own words: how did the ladder tell a cable problem from a DNS problem?',
          after: 'Three tickets, three layers, no guessing. That is troubleshooting.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a user says "the internet is down". What would you check first, and what does each result tell you?',
          look: ['ping', 'gateway', 'DNS', 'address'],
          model: 'Ping my own address, then the gateway, then an outside IP like 8.8.8.8, then a name. The first step that fails shows the layer: card or cable, router, provider link, or DNS.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the bottom of the network stack for now. Everything you learn about security rests on this: you cannot defend a network you cannot read.' },
    ],
    recap: [
      'Ping uses ICMP to test reachability and round-trip time; loss shows trouble even when replies arrive.',
      'Work up the ladder: loopback, own IP, gateway, an outside IP, then a name. The first failure shows the layer.',
      'A 169.254 address means DHCP failed. A working IP ping with a failing name ping means DNS.',
      'Traceroute shows the hops; one star is usually harmless, but silence from a hop onward marks where to look.',
    ],
    words: [
      { term: 'ping', means: 'a test that sends an echo request and waits for a reply, showing reachability and delay' },
      { term: 'ICMP', means: 'the helper protocol that carries ping and error messages' },
      { term: 'loopback', means: 'the address 127.0.0.1, which always points to your own machine' },
      { term: 'traceroute', means: 'a tool that lists the routers a packet crosses to reach a destination' },
      { term: 'hop', means: 'one router along a path' },
      { term: 'nslookup', means: 'a tool that asks a DNS server what address a name has' },
      { term: 'TTL (packet)', means: 'a counter in a packet that drops by one at each router, so lost packets die out' },
    ],
    homework: {
      deed: 'Run the ping ladder on your own connection and write the results',
      how: 'On Windows open Command Prompt (on a Mac, Terminal). Run: ping 127.0.0.1, then ping your gateway (see ipconfig or Network settings), then ping 8.8.8.8, then ping example.com. Then run tracert example.com (traceroute on Mac) and nslookup example.com. Write down the average time and any loss, and say what each step proved.',
    },
  },
];

export const EXAM = [
  {
    ask: "Your laptop sends a web request across the internet, through three routers. Which address stays the same from end to end?",
    replies: ["The destination IP address", "The source MAC address", "The destination MAC address", "The Ethernet frame"],
    right: 0,
    why: "The destination IP address stays for the whole trip. The MAC addresses and the frame are rebuilt at each router for the next hop.",
  },
  {
    ask: "A technician says \"a layer 3 device\". Which device does she mean?",
    replies: ["A switch", "A hub", "A router", "A network cable"],
    right: 2,
    why: "Layer 3 is the network (internet) layer, where IP addresses live, and routers forward by IP. A switch is layer 2 and a cable is layer 1.",
  },
  {
    ask: "Which pairing of a transport protocol and a job is the best fit?",
    replies: ["UDP for downloading a tax form", "TCP for a live video call", "UDP for sending a bank transfer", "TCP for loading a web page"],
    right: 3,
    why: "A page must arrive complete and in order, so TCP checks and resends. A live call prefers speed. Money and documents need TCP’s reliability.",
  },
  {
    ask: "How many usable host addresses does 10.1.4.0/28 provide?",
    replies: ["16", "14", "30", "12"],
    right: 1,
    why: "32 − 28 = 4 host bits, so 2^4 = 16 addresses. Subtract the network and broadcast addresses and 14 can be used.",
  },
  {
    ask: "A host is 172.16.9.200/26. What is its network address?",
    replies: ["172.16.9.192", "172.16.9.128", "172.16.9.0", "172.16.9.64"],
    right: 0,
    why: "A /26 uses blocks of 64 in the last octet: 0, 64, 128, 192. The number 200 falls in the block that starts at 192.",
  },
  {
    ask: "A device wants to reach 192.168.7.5 but its own address is 192.168.6.40/24. Where does it send the packet?",
    replies: ["Directly to 192.168.7.5", "To the DNS server", "To the default gateway", "To the DHCP server"],
    right: 2,
    why: "The destination is on a different subnet, so the device hands the packet to the default gateway. The router takes it from there.",
  },
  {
    ask: "A switch receives a frame for a MAC address that is not in its table. What does it do?",
    replies: ["Drops the frame", "Sends it back to the sender", "Asks the DHCP server", "Floods it out every other port"],
    right: 3,
    why: "With no entry for the destination, the switch floods the frame out every port except the one it came in on, and learns the reply’s port.",
  },
  {
    ask: "A new laptop joins the network and can get online, though the user never typed an address. Which service gave it one?",
    replies: ["DNS", "DHCP", "ARP", "ICMP"],
    right: 1,
    why: "DHCP leases an address, mask, gateway and DNS server to a device that joins. DNS turns names into addresses, and ARP finds a MAC.",
  },
  {
    ask: "Ping 127.0.0.1 works. Ping the gateway fails and the PC’s address begins 169.254. What is the likely problem?",
    replies: ["The website is down", "DNS is misconfigured", "The PC never got an address from DHCP", "The router has no internet"],
    right: 2,
    why: "A 169.254.x.x address is self-assigned when no DHCP server answers. The machine has no valid address for its network.",
  },
  {
    ask: "ping 8.8.8.8 replies, but ping example.com says it could not find the host. Which fix is most likely?",
    replies: ["Fix the DNS server setting", "Replace the network cable", "Change the default gateway", "Change the Wi-Fi channel"],
    right: 0,
    why: "Reaching an address proves the connection works. Only name lookup fails, so check the DNS server the machine is using.",
  },
];
