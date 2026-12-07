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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it102-5',
    title: 'Subnetting by Hand: Unequal Networks Without Overlap',
    minutes: 14,
    goals: [
      'Cut one address range into subnets of different sizes, largest first',
      'Place every subnet on a start address that fits its block size',
      'Check a finished plan for overlaps, waste and missing addresses',
    ],
    steps: [
      {
        say: 'Welcome back to the Watch Room. Unit one gave you the formulas. Now you use them on a plan a real company could follow.',
        board: {
          title: 'IT 102 · Lesson 5: Unequal subnets',
          lines: [
            'Real offices need networks of different sizes',
            'Method: biggest first, each on its own block',
            'Then check: fits, aligned, no overlap',
            'This is called VLSM: variable-length subnet masks',
          ],
        },
      },
      { say: 'Real offices do not need four equal networks. The sales floor is big, the server closet tiny, and a router link needs only two addresses.' },
      {
        say: 'Here is the block size for each prefix, in the last octet. Keep this table in your notebook. You will use it for the rest of the course.',
        board: {
          title: 'Block sizes in the last octet',
          lines: [
            '/25 = 128 addresses · 126 usable',
            '/26 = 64 addresses · 62 usable',
            '/27 = 32 addresses · 30 usable',
            '/28 = 16 · 14 usable   /29 = 8 · 6 usable',
            '/30 = 4 addresses · 2 usable (router links)',
          ],
        },
      },
      { say: 'Our case. A small company has been given 172.16.0.0/24. It needs four networks. Let’s write what each one needs.' },
      {
        say: 'Add up the devices, then leave room to grow. Planners often add a quarter or a third. Now pick the smallest block that fits each need.',
        board: {
          title: 'What the company needs',
          lines: [
            'Office: 100 devices → needs a block of 128 (/25)',
            'Warehouse: 45 devices → needs a block of 64 (/26)',
            'Guest Wi-Fi: 20 devices → needs a block of 32 (/27)',
            'Link between two routers: 2 → needs a block of 4 (/30)',
          ],
        },
      },
      { say: 'Rule one: place the largest block first. A block starts at a multiple of its own size. A /25 starts at 0 or 128, and a /26 at 0, 64, 128 or 192.' },
      { say: 'If you place small blocks first, you can strand a gap too small for the big one. Largest first leaves the tidy leftovers at the end.' },
      {
        say: 'Lay them end to end. Each new block begins right where the last one stopped, as long as that spot is a multiple of its size.',
        board: {
          title: 'The plan for 172.16.0.0/24',
          lines: [
            'Office 172.16.0.0/25 · .1–.126 · broadcast .127',
            'Warehouse 172.16.0.128/26 · .129–.190 · broadcast .191',
            'Guest 172.16.0.192/27 · .193–.222 · broadcast .223',
            'Link 172.16.0.224/30 · .225–.226 · broadcast .227',
            'Left over: .228 to .255, kept for later',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is NOT a valid start address for a /27 network in the last octet?',
          replies: ['.96', '.128', '.144', '.160'],
          right: 2,
          why: 'A /27 block is 32 long, so a /27 starts at a multiple of 32: 0, 32, 64, 96, 128, 160, 192, 224. The number 144 is not one.',
        },
      },
      {
        solve: {
          title: 'The last usable host',
          prompt: 'The warehouse network is `172.16.0.128/26`. What is the LAST usable host address, the one you would give the printer at the far end of the range?',
          answer: '172.16.0.190',
          hints: [
            'A /26 block is 64 long. This one starts at .128, so it runs to .191.',
            '.191 is the broadcast address. The last host is the address just before it.',
          ],
          solution: 'The block starts at 128 and holds 64 addresses, so it ends at 191. The broadcast address is 172.16.0.191, so the last usable host is 172.16.0.190.',
          after: 'Network first, broadcast last, hosts between. Say it until it is boring.',
        },
      },
      { say: 'Now the mistakes people really make. You will make some yourself. The trick is to catch them before the router does.' },
      {
        say: 'Four mistakes, from the most common down. Check every plan against this list.',
        board: {
          title: 'Four classic mistakes',
          lines: [
            '1. A block that starts off its boundary (a /26 at .100)',
            '2. Two blocks that overlap',
            '3. Forgetting to subtract network and broadcast',
            '4. No room to grow, or no address for router links',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair of subnets overlaps?',
          replies: ['10.0.0.0/25 and 10.0.0.128/25', '10.0.0.0/26 and 10.0.0.64/26', '10.0.0.0/25 and 10.0.0.64/26', '10.0.0.0/27 and 10.0.0.32/27'],
          right: 2,
          why: 'The /25 covers 0 to 127. A /26 starting at 64 covers 64 to 127, which sits inside it. The other pairs sit side by side with no shared address.',
        },
      },
      {
        lab: {
          title: 'The router that refuses a plan',
          at: 1,
          intro: 'Come to the network bench. Anneke typed a plan into the bench router and it complained. Let’s find out why and fix it.',
          steps: [
            {
              do: 'Read the plan she typed',
              see: 'Office: 172.16.0.0/25. Warehouse: 172.16.0.64/26. Both were typed into the router’s two interfaces.',
            },
            {
              do: 'Enter the warehouse interface',
              see: 'The router answers with an overlap message and refuses. Real routers do this. Two interfaces may not share an address range.',
            },
            {
              do: 'Choose a new warehouse subnet',
              ask: 'The office stays 172.16.0.0/25. Which warehouse subnet fits the rest of the /24 with no overlap?',
              replies: ['172.16.0.128/26', '172.16.0.96/26', '172.16.0.64/27', '172.16.0.100/26'],
              right: 0,
              why: 'The office uses 0 to 127. A /26 at .128 is on a 64 boundary and begins after it. A /26 at .96 or .100 is off its boundary, and .64/27 is still inside the office.',
            },
            {
              do: 'Save it and ping across',
              see: 'The router accepts the new interface. A laptop in the office pings a laptop in the warehouse through the router, and both answer.',
            },
          ],
          record: 'In your own words: how can you tell that two subnets overlap before you type them in?',
          after: 'The router is a good referee, but you want to be right before it speaks.',
        },
      },
      { say: 'Here is how to check your own work, in three passes. Never trust a plan until it passes all three.' },
      { say: 'Pass one: does each block hold its need? Pass two: does each start on a multiple of its size? Pass three: does each block end before the next begins?' },
      {
        explain: {
          ask: 'In your own words: why do you place the largest subnet first, and how do you check a plan afterward?',
          look: ['largest', 'boundary', 'overlap', 'fits'],
          model: 'Big blocks must start on a boundary equal to their size, so placing them first avoids stranded gaps. Then check that each block holds its need, starts on a boundary and does not overlap the next.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put a computer to work checking our math. A calculator checks your head, and your head checks the calculator.' },
    ],
    recap: [
      'VLSM gives each network the smallest block that fits it, with some room to grow.',
      'Place the biggest block first; every block starts at a multiple of its own size.',
      'The last usable host sits just before the broadcast address.',
      'Check every plan three ways: each block fits, starts on a boundary, and does not overlap.',
    ],
    words: [
      { term: 'VLSM', means: 'cutting one range into subnets of different sizes so little space is wasted' },
      { term: 'block size', means: 'how many addresses a prefix covers, such as 64 for a /26' },
      { term: 'boundary', means: 'a start address that is a multiple of the block size' },
      { term: 'overlap', means: 'two subnets sharing some addresses; a router will refuse it' },
      { term: 'room to grow', means: 'extra addresses planned for devices added later' },
    ],
    homework: {
      deed: 'Subnet a pretend company range with four different-sized networks',
      how: '1. Pretend you have 10.20.0.0/24. 2. Invent four networks: one of 90 devices, one of 40, one of 12 and a router link of 2. 3. Choose the smallest prefix for each and place the largest first. 4. Write each network address, usable range and broadcast address. 5. Run the three passes (fits, starts on a boundary, no overlap) and mark each as checked. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it102-6',
    title: 'Checking Subnet Math with a Calculator and Code',
    minutes: 14,
    goals: [
      'Find a network address with a binary AND, by hand',
      'Turn a prefix into a subnet mask and back',
      'Write a short program that checks your hand math',
    ],
    steps: [
      {
        say: 'Last time you cut a range by eye. Today you learn the rule underneath, so you can check yourself with a calculator or a few lines of code.',
        board: {
          title: 'IT 102 · Lesson 6: Checking your math',
          lines: [
            'Network address = IP address AND mask',
            'AND keeps a bit only where both are 1',
            'Prefix ↔ mask: count the ones',
            'Tools check you. You check the tools.',
          ],
        },
      },
      { say: 'Routers find the network address with a bitwise AND. Line up address and mask in binary. Where both bits are 1, the answer is 1. Anywhere else, 0.' },
      {
        say: 'Take 10.4.3.77 with a /26 mask. Only the last octet matters here, because the first three are all ones in the mask.',
        board: {
          title: '77 AND 192, the last octet of 10.4.3.77/26',
          lines: [
            '77  = 0 1 0 0 1 1 0 1',
            '192 = 1 1 0 0 0 0 0 0   (the mask’s last octet)',
            'AND = 0 1 0 0 0 0 0 0   = 64',
            'Network address: 10.4.3.64',
          ],
        },
      },
      { say: 'The mask wipes the host bits to zero and keeps the network bits. What is left is the network address. That is all the router does.' },
      { say: 'You can also skip the binary. Find the block size, then find the multiple of it that sits just under the address. Both ways give the same answer.' },
      {
        say: 'To turn a prefix into a mask, write that many ones and then zeros. In the last octet, the values are easy to memorize.',
        board: {
          title: 'Prefix to mask, last octet',
          lines: [
            '/25 → 128 · /26 → 192 · /27 → 224',
            '/28 → 240 · /29 → 248 · /30 → 252',
            '/24 → 255.255.255.0 · /16 → 255.255.0.0',
            'The mask’s last octet = 256 − block size',
          ],
        },
      },
      {
        check: {
          ask: 'A host is 10.1.1.200 with mask 255.255.255.224. What is its network address?',
          replies: ['10.1.1.128', '10.1.1.192', '10.1.1.200', '10.1.1.224'],
          right: 1,
          why: 'The mask 224 means a /27, with blocks of 32. The multiples of 32 are 160, 192, 224. The number 200 falls in the block that starts at 192.',
        },
      },
      {
        solve: {
          title: 'AND it by hand',
          prompt: 'A laptop has `172.16.9.213/28`. What is its network address? Type it like 10.0.0.0.',
          answer: '172.16.9.208',
          hints: [
            'A /28 has blocks of 16 in the last octet: 0, 16, 32 and so on.',
            '16 × 13 = 208 and 16 × 14 = 224. The number 213 is in the block that starts at 208.',
          ],
          solution: 'A /28 mask’s last octet is 240. 213 is 11010101 in binary and 240 is 11110000. ANDed they give 11010000, which is 208. The network address is 172.16.9.208.',
          after: 'Binary or blocks, you get the same answer. Having two ways is how you check yourself.',
        },
      },
      { say: 'Now tools. Linux has ipcalc, and every router vendor has a subnet calculator. Dozens of free ones sit on the web. Use them to confirm your work.' },
      { say: 'Do the math by hand first. If you only use the calculator, you will not notice when its answer is wrong.' },
      { say: 'A quick sanity check for any answer: the network address must be a multiple of the block size, and the broadcast is one less than the next network.' },
      {
        say: 'And a calculator is only as good as what you type in. Most wrong answers in real offices come from a wrong input.',
        board: {
          title: 'Garbage in, garbage out',
          lines: [
            'Read the mask from the device, not from memory',
            'ipconfig /all (Windows) · ifconfig or ip addr (Mac, Linux)',
            'Typing /24 when the router says /26 is common',
            'Then redo the sums with the real prefix',
          ],
        },
      },
      {
        lab: {
          title: 'The calculator that was right and wrong',
          at: 0,
          intro: 'Come to the demonstration table. A subnet calculator is open on a laptop. Let’s see how a correct tool can still give a wrong plan.',
          steps: [
            {
              do: 'Type 192.168.1.37 with /24',
              see: 'The calculator says network 192.168.1.0, broadcast 192.168.1.255, 254 usable hosts. Everything looks fine and the answer is correct for a /24.',
            },
            {
              do: 'Read the router’s real mask',
              see: 'The router’s interface says 255.255.255.192. The calculator was never told that. It is working on the wrong prefix.',
            },
            {
              do: 'Turn that mask into a prefix',
              ask: 'Which prefix length is 255.255.255.192?',
              replies: ['/24', '/25', '/26', '/27'],
              right: 2,
              why: 'The last octet 192 is 11000000: two ones. Add them to the 24 ones of the first three octets and you get /26.',
            },
            {
              do: 'Run it again with /26',
              see: 'Now: network 192.168.1.0, broadcast 192.168.1.63, 62 usable hosts. A device at .100 is on a different network than this one.',
            },
          ],
          record: 'In your own words: where did the wrong answer come from, and how could you have caught it?',
          after: 'The tool did its job. The input was the mistake.',
        },
      },
      { say: 'Now let your slate do the AND. The slate can run JavaScript, so a few lines will check any address you give it.' },
      {
        code: {
          title: 'Write networkOf',
          kind: 'js',
          prompt: 'Finish `networkOf(ip, prefix)`. It must return the network address as text. The helpers `toNumber` and `toText` are done for you. Build the mask from the prefix, AND it with the address, and turn the result back into text.',
          starter: `function toNumber(ip) {
  const [a, b, c, d] = ip.split('.').map(Number);
  return ((a << 24) | (b << 16) | (c << 8) | d) >>> 0;
}

function toText(n) {
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

function networkOf(ip, prefix) {
  // build the mask, AND it with the address, return text
}
`,
          tests: [
            { name: '192.168.1.37 with /26 is 192.168.1.0', run: "networkOf('192.168.1.37', 26)", expect: '192.168.1.0' },
            { name: '10.4.3.77 with /26 is 10.4.3.64', run: "networkOf('10.4.3.77', 26)", expect: '10.4.3.64' },
            { name: '172.16.9.213 with /28 is 172.16.9.208', run: "networkOf('172.16.9.213', 28)", expect: '172.16.9.208' },
            { name: '10.20.30.40 with /8 is 10.0.0.0', run: "networkOf('10.20.30.40', 8)", expect: '10.0.0.0' },
          ],
          hints: [
            'The mask is a 1 in each of the first `prefix` bits. `(~0 << (32 - prefix))` makes that, but it can come out negative.',
            'Add `>>> 0` after a bit operation to turn the result back into a positive number.',
            'const mask = (~0 << (32 - prefix)) >>> 0; then return toText((toNumber(ip) & mask) >>> 0);',
          ],
          solution: `function toNumber(ip) {
  const [a, b, c, d] = ip.split('.').map(Number);
  return ((a << 24) | (b << 16) | (c << 8) | d) >>> 0;
}

function toText(n) {
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

function networkOf(ip, prefix) {
  const mask = (~0 << (32 - prefix)) >>> 0;
  return toText((toNumber(ip) & mask) >>> 0);
}
`,
          after: 'That is a real subnet checker. Network engineers write scripts like this all the time to test a big plan in seconds.',
        },
      },
      {
        check: {
          ask: 'Your hand math says a host is on 10.0.0.64/26, but the code says 10.0.0.0/26. What do you do?',
          replies: ['Trust the code and stop', 'Trust your hand math and stop', 'Find where they differ: redo the AND, and check the inputs', 'Take the average of the two'],
          right: 2,
          why: 'Two methods that disagree mean one of them has a mistake, perhaps in the input. Hunt for it. Never pick the answer you like better.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps of the AND method in your own words, so you can use it on paper.',
          example: 'Write the mask in binary. AND it with the address. The result is the network address.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we leave addresses and look at ports: what is listening on a computer, and why that matters.' },
    ],
    recap: [
      'The network address is the IP address ANDed with the mask: host bits become zero.',
      'A prefix is a count of ones. The last octet of /25 to /30 is 128, 192, 224, 240, 248 and 252.',
      'Check hand math with a calculator or code, and check the inputs, since most errors start there.',
      'When two methods disagree, find the cause. Do not just choose one.',
    ],
    words: [
      { term: 'bitwise AND', means: 'combining two numbers bit by bit, keeping a 1 only where both have a 1' },
      { term: 'subnet mask', means: 'the pattern of ones and zeros that marks the network part of an address' },
      { term: 'prefix', means: 'the count of ones in the mask, written after a slash' },
      { term: 'ipcalc', means: 'a command-line subnet calculator common on Linux' },
      { term: 'input error', means: 'a wrong value typed into a tool, the cause of many wrong answers' },
    ],
    homework: {
      deed: 'Check three subnets by hand, then by calculator, and write both',
      how: '1. Find your own computer’s IP address and mask (ipconfig /all on Windows; Network settings or ifconfig on a Mac). 2. By hand, turn the mask into a prefix and find your network address with the AND method. 3. Do the same for two made-up addresses, such as 10.5.6.99/27 and 192.168.4.130/25. 4. Check all three with a free subnet calculator and note any difference. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it102-7',
    title: 'Ports and Sockets: What Is Listening on Your Machine',
    minutes: 13,
    goals: [
      'Read a netstat listing: local and foreign addresses, and the state',
      'Match common ports to the services that use them',
      'Find which program is behind a listening port on your own machine',
    ],
    steps: [
      {
        say: 'You can reach a machine by address. But which program answers? Today you learn to see every door a computer has open, and what is behind each one.',
        board: {
          title: 'IT 102 · Lesson 7: Ports and sockets',
          lines: [
            'A socket is an IP address plus a port',
            'Listening: waiting for someone to connect',
            'Established: a conversation is going on',
            'Every open listener is a door worth knowing',
          ],
        },
      },
      { say: 'A server program listens on a port. That means it waits for a connection. A client program connects to that port from a high temporary one.' },
      { say: 'The pair of an IP address and a port is a socket. A connection is two sockets talking: yours and the server’s.' },
      {
        say: 'The command netstat lists them. Here is a trimmed output from a Windows PC. Read it one line at a time.',
        board: {
          title: 'netstat -an (trimmed)',
          code: `Local Address    Foreign Address    State
0.0.0.0:445      0.0.0.0:0          LISTENING
10.0.0.20:50412  142.250.80.46:443  ESTABLISHED
10.0.0.20:50433  151.101.1.69:443   ESTABLISHED
10.0.0.20:50501  10.0.0.50:9100     TIME_WAIT`,
        },
      },
      { say: 'Local address is your side, foreign address is theirs. 0.0.0.0 means every address this machine has. The state says what the connection is doing.' },
      { say: 'Your side of an outgoing connection uses a temporary port, picked from a high range. The server’s side keeps its well-known port, like 443.' },
      {
        say: 'Learn the common ports the way you know phone numbers for family. You will see them in every log you ever read.',
        board: {
          title: 'Ports to know',
          lines: [
            '22 SSH · 23 Telnet · 25 email sending (SMTP)',
            '53 DNS · 67/68 DHCP · 80 web · 443 secure web',
            '123 time (NTP) · 143 and 993 email reading (IMAP)',
            '445 Windows file sharing · 3389 Windows remote desktop',
            '161 monitoring (SNMP) · 9100 network printing',
          ],
        },
      },
      {
        check: {
          ask: 'A netstat line shows 0.0.0.0:3389 in the LISTENING state. What does it tell you?',
          replies: ['Some program is waiting for remote desktop connections on every address', 'Someone is connected to your PC right now', 'Remote desktop is blocked by the firewall', 'A web server is running'],
          right: 0,
          why: 'LISTENING means a program is waiting. Port 3389 is Windows remote desktop. It does not say anyone has connected, or whether a firewall lets them in.',
        },
      },
      { say: 'Listening on 127.0.0.1 means only this machine can reach it. Listening on 0.0.0.0 means the whole network can try. That difference matters.' },
      { say: 'Port numbers are not unique across protocols. TCP port 53 and UDP port 53 are two doors. DNS uses both: UDP for quick answers, TCP for big ones.' },
      {
        lab: {
          title: 'Read the watch wall’s listening report',
          at: 2,
          intro: 'Over to the watch wall. Zeke has a weekly report of what is listening on the office’s machines. Let’s read it like an analyst.',
          steps: [
            {
              do: 'Read the print server’s line',
              see: 'It listens on 9100, 515 and 80. Port 9100 takes print jobs, and 80 is its small web page for settings. Nothing odd for a print server.',
            },
            {
              do: 'Read the old switch’s line',
              ask: 'The switch is listening on port 23. Why does Zeke flag it?',
              replies: ['Telnet sends passwords in plain text', 'Port 23 is for email', 'The switch is out of date'],
              right: 0,
              why: 'Port 23 is Telnet, which sends everything, passwords included, as readable text. SSH on port 22 does the same job encrypted.',
            },
            {
              do: 'Read the accounting PC’s line',
              ask: 'It listens on 3389 for the whole network, and the user works in the office only. What is the best fix?',
              replies: ['Leave it, everything is fine', 'Turn remote desktop off, or limit who can reach it', 'Move it to port 80'],
              right: 1,
              why: 'A door nobody uses is a door for an attacker. Turn it off if it is not needed, or limit it to the few machines that should use it.',
            },
            {
              do: 'Zeke writes the ticket',
              see: 'He records the machine, the port, why it matters, the fix and the time. Your notes should read the same way: short, specific and dated.',
            },
          ],
          record: 'In your own words: why is a listening port you do not need a problem?',
          after: 'Closing unused doors is the cheapest security you will ever do.',
        },
      },
      { say: 'To see which program owns a port, ask for the process. On Windows, run netstat -ano. The last column is the program’s ID number.' },
      {
        say: 'Then look that ID up in Task Manager. On a Mac or Linux the commands differ, but the idea is the same.',
        board: {
          title: 'Which program owns the port?',
          lines: [
            'Windows: netstat -ano, then match the PID in Task Manager',
            'Linux: ss -tulpn (add sudo to see the programs)',
            'Mac: lsof -iTCP -sTCP:LISTEN -n -P',
            'Only look at your own machines',
          ],
        },
      },
      {
        solve: {
          title: 'Which port is the server’s?',
          prompt: 'A line reads: local `10.0.0.20:50412`, foreign `142.250.80.46:443`, ESTABLISHED. Your PC started the connection. Which number is the port of the server you connected to?',
          answer: 443,
          hints: [
            'Your computer picks a high temporary port for itself.',
            'The server keeps a well-known port. One of the two numbers is that.',
          ],
          solution: 'The local side, 50412, is a temporary port your PC chose. The foreign side, 443, is the server’s well-known port: secure web.',
          after: 'It is a web connection over HTTPS. Easy to spot once you know the ports.',
        },
      },
      {
        solve: {
          title: 'How many temporary ports?',
          prompt: 'Many systems pick a temporary port from 49152 to 65535, both ends included. How many ports is that?',
          answer: 16384,
          hints: [
            'Subtract the first port from the last.',
            '65535 − 49152 = 16383. Both ends are in the range, so add one.',
          ],
          solution: '65535 − 49152 = 16383. Both ends count, so there are 16383 + 1 = 16,384 ports.',
          after: 'The off-by-one again. You will meet it in every job.',
        },
      },
      {
        check: {
          ask: 'You must manage a server remotely over the internet. Which service do you choose?',
          replies: ['SSH on port 22, encrypted', 'Telnet on port 23', 'An open port 445', 'Plain HTTP on port 80'],
          right: 0,
          why: 'SSH encrypts the session, so passwords and commands cannot be read on the way. Telnet and plain HTTP send them in the clear, and port 445 should never face the internet.',
        },
      },
      {
        note: {
          prompt: 'Write five ports and their services from memory, then check them against your notes.',
          example: '22 SSH · 53 DNS · 80 web · 443 secure web · 3389 remote desktop',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put it together: harder trouble tickets, where more than one thing is wrong at once.' },
    ],
    recap: [
      'A socket is an IP address plus a port. A server listens on a well-known port; a client uses a temporary one.',
      'In netstat, local is your side, foreign is theirs, and the state says whether it is listening or established.',
      'Know the common ports: 22, 23, 25, 53, 67/68, 80, 123, 143/993, 443, 445, 3389.',
      'Every listener you do not need is an open door. Find its program with netstat -ano, ss or lsof, and close or limit it.',
    ],
    words: [
      { term: 'socket', means: 'an IP address and a port together: one end of a connection' },
      { term: 'listening', means: 'a program waiting for others to connect to its port' },
      { term: 'established', means: 'a connection that is open and carrying data' },
      { term: 'well-known port', means: 'a low port number reserved for a standard service, like 443' },
      { term: 'ephemeral port', means: 'a temporary high port a client picks for one connection' },
      { term: 'PID', means: 'a process ID: the number a computer gives each running program' },
    ],
    homework: {
      deed: 'List what is listening on your own computer and name each program',
      how: '1. On Windows open Command Prompt as administrator and run netstat -ano. On Linux run ss -tulpn. On a Mac run lsof -iTCP -sTCP:LISTEN -n -P. 2. Pick three LISTENING lines. For each write the port, the program (look up the PID in Task Manager on Windows) and whether it listens on every address or only 127.0.0.1. 3. Write five ESTABLISHED connections and the service each foreign port suggests. Keep your page. This is your own machine only.',
      link: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it102-8',
    title: 'Fault-Hunting Drills: Harder Tickets, One Change at a Time',
    minutes: 14,
    goals: [
      'Handle a ticket where the symptom does not match the cause',
      'Change one thing at a time, and test after each change',
      'Prove a fix by repeating the original failing test',
    ],
    steps: [
      {
        say: 'In lesson four each ticket had one clear fault. Real tickets are messier. Today you practice on harder ones, and on proving you fixed them.',
        board: {
          title: 'IT 102 · Lesson 8: Harder tickets',
          lines: [
            'Describe the symptom exactly, with times and numbers',
            'Make one guess, change one thing, test',
            'If it did not help, put it back',
            'Repeat the original test before you close the ticket',
          ],
        },
      },
      { say: 'The ping ladder shows which layer fails. These drills find why. Start with questions: who, what changed, since when, and is it everywhere?' },
      {
        say: 'Here are four faults you will meet again and again. Learn what each looks like from the outside.',
        board: {
          title: 'Four common faults',
          lines: [
            'Address conflict: two devices with one IP, drops come and go',
            'Wrong mask or gateway: local works, other networks fail',
            'DHCP pool full: new devices show 169.254.x.x',
            'Stale DNS cache: old address used after a site moved',
          ],
        },
      },
      { say: 'For an address conflict, ask the network. arp -a lists the IP-to-MAC pairs your machine has learned. An IP whose MAC keeps changing has two claimants.' },
      {
        check: {
          ask: 'Two machines share 10.0.0.30 and the user’s connection drops every few minutes. What usually causes it?',
          replies: ['One machine was set by hand to an address inside the DHCP pool', 'The ISP changed the DNS', 'The Wi-Fi password expired', 'The switch is out of ports'],
          right: 0,
          why: 'DHCP lends out that address while a device with a hand-typed copy of it also uses it. Keep static addresses outside the pool, or use reservations.',
        },
      },
      {
        say: 'For a stale DNS answer, the cure is cheap. On Windows run ipconfig /flushdns and try again. That empties the machine’s own cache of answers.',
        board: {
          title: 'Fix it, then prove it',
          lines: [
            'Windows: ipconfig /flushdns, ipconfig /renew',
            'Mac: restart the DNS cache (the command varies by version)',
            'Linux: depends on the system; a reboot always works',
            'Then run the same test that failed at the start',
          ],
        },
      },
      {
        solve: {
          title: 'Is the pool full?',
          prompt: 'The DHCP pool runs from 192.168.1.100 to 192.168.1.199, both included. Twelve addresses in it are reserved, and 81 leases are active. How many addresses are free?',
          answer: 7,
          hints: [
            'First count the addresses in the pool, both ends included.',
            '100 addresses in the pool. Subtract the reserved ones and the active leases.',
          ],
          solution: 'The pool holds 199 − 100 + 1 = 100 addresses. 100 − 12 reserved − 81 leased = 7 free. Eight new devices would not all get one.',
          after: 'Seven free. A busy week and the help desk gets calls. Widen the pool or shorten the lease.',
        },
      },
      {
        say: 'Now the discipline that makes you good: change one thing at a time. Flip three settings and it works, and you do not know which one fixed it.',
        board: {
          title: 'The one-change loop',
          lines: [
            '1. Say what you expect this change to fix',
            '2. Make ONE change and note the time',
            '3. Run the same test as before',
            '4. Better: keep it. No better: undo it.',
          ],
        },
      },
      { say: 'A wrong gateway or mask is the quiet one. Local machines answer, and everything past the router fails. Compare the settings with a machine that works.' },
      { say: 'Write each change down with the time. If a change does not help, undo it before you try the next. That way you never leave new problems behind.' },
      {
        lab: {
          title: 'Ticket drill: video calls that freeze',
          at: 2,
          intro: 'To the watch wall. Zeke has a ticket: a user in the back office says video calls freeze every few minutes. Let’s work it.',
          steps: [
            {
              do: 'Ping the gateway 100 times over Wi-Fi',
              see: 'Replies average 6 ms, but 8 of 100 are lost. Zeke repeats it on a cable in the same room: 0 lost.',
            },
            {
              do: 'Compare the two results',
              ask: 'Cable shows no loss, and Wi-Fi shows 8%. What does that point to?',
              replies: ['The Wi-Fi link in that room', 'The internet provider', 'The DNS server'],
              right: 0,
              why: 'The same router and the same room give clean results on a cable. Only the radio link loses packets, so look at signal and interference.',
            },
            {
              do: 'Check the signal strength',
              see: 'The laptop reports −78 dBm. Around −67 dBm or better is a good target for video calls, and more negative means weaker. This room is weak.',
            },
            {
              do: 'Pick the first change',
              ask: 'Which single change should Zeke try first?',
              replies: ['Move the access point or add one nearer the room', 'Reinstall the laptop’s system', 'Change the DNS server'],
              right: 0,
              why: 'The evidence says weak radio signal. A closer access point attacks that cause. The others have no link to the evidence.',
            },
            {
              do: 'Test again the same way',
              see: 'After the access point is moved to the hall, the same 100-ping test shows −61 dBm and 0 lost. The user makes a call to prove it.',
            },
          ],
          record: 'In your own words: which two tests did the evidence come from, and what did you change?',
          after: 'Evidence first, one change, the same test again. That is the whole method.',
        },
      },
      { say: 'Before you close any ticket, repeat the exact thing that failed, and ask the user to confirm. A fix you did not test is a guess.' },
      { say: 'Then write what was wrong and what fixed it, in two lines. The next person with the same symptom will thank you.' },
      { say: 'One more habit: ask what changed. A new device, a moved cable, an update or a power cut often sits right before a fault begins.' },
      {
        check: {
          ask: 'You changed a gateway setting, a DNS server and a Wi-Fi channel. The problem is gone. What is the weakness in your work?',
          replies: ['You do not know which change fixed it', 'You should have changed more', 'DNS cannot fix Wi-Fi', 'Nothing; it is fixed'],
          right: 0,
          why: 'With three changes at once, you cannot say which mattered or whether the other two caused new trouble. One change, then test.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line checklist for any "it is broken" ticket, using what you learned today and in lesson 4.',
          example: '1. Ask exactly what fails. 2. Ping ladder. 3. One change. 4. Same test. 5. Write it down.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next you go on the job: a client asks you to design the network for a small office.' },
    ],
    recap: [
      'Describe a fault with numbers and times; ask what changed and who it affects.',
      'Common faults look like this: address conflict (drops), wrong mask or gateway (local only), full DHCP pool (169.254), stale DNS cache.',
      'Change one thing at a time, write it down, and undo what does not help.',
      'Repeat the original failing test and get the user to confirm before you close the ticket.',
    ],
    words: [
      { term: 'address conflict', means: 'two devices using the same IP address on one network' },
      { term: 'arp -a', means: 'a command that lists the IP-to-MAC pairs this machine has learned' },
      { term: 'DHCP reservation', means: 'a setting that always gives one device the same address' },
      { term: 'DNS cache', means: 'a short-term memory of DNS answers kept on a device' },
      { term: 'dBm', means: 'a unit of signal strength; closer to zero is stronger, such as −55 over −80' },
    ],
    homework: {
      deed: 'Run three tests on your own Wi-Fi in two rooms and compare them',
      how: '1. Open Command Prompt or Terminal. 2. In the room nearest your router, run ping -n 50 followed by your gateway address (on a Mac or Linux use ping -c 50). Write the average time and the number lost. 3. Repeat in the room farthest away. 4. If you can, plug a cable in and repeat. 5. Write which result was worst and one change you might try. Do not change anything that is not yours.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it102-9',
    title: 'The Client Brief: Designing a Small Office Network',
    minutes: 14,
    goals: [
      'Ask a client the questions that shape a network design',
      'Turn a device list into an IP plan with separate staff, guest and phone networks',
      'Explain the plan to a client in words that skip the jargon',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the job. From now on every lesson is a case a paid network technician could really get. Today a new client calls.',
        board: {
          title: 'IT 102 · Lesson 9: The client brief',
          lines: [
            'Ask before you design',
            'List every device: the inventory',
            'Separate networks: staff, guest, phones',
            'Tell the client the plan in plain words',
          ],
        },
      },
      { say: 'The client is Hartley & Pine, a bookkeeping office of twelve people. They are moving into a new space next month. They want it "just to work".' },
      {
        say: 'Their request has a few lines. Behind each line is something you must find out. Do not start designing until you can answer them.',
        board: {
          title: 'What the client says, and what you ask',
          lines: [
            '"Never go down" → what must keep working, and for how long?',
            '"Visitors need Wi-Fi" → how many, and what may they reach?',
            '"We will hire more" → how many people in two years?',
            '"Keep it cheap" → what is the budget?',
          ],
        },
      },
      { say: 'Good technicians ask first. A design that fits the wrong office is expensive to fix. Five minutes of questions can save a weekend of rework.' },
      {
        check: {
          ask: 'Before you draw anything, which question is the most useful to ask Hartley & Pine?',
          replies: ['Which router brand do you like?', 'What must keep working, and what does a day offline cost you?', 'What color are the cables?', 'Do you play games on the network?'],
          right: 1,
          why: 'It tells you what to protect and how much to spend on it. Brand and color can come later. Needs come first.',
        },
      },
      { say: 'Next, an inventory: a list of every device that will connect. A spreadsheet in Excel or Google Sheets is the usual tool. One row per device.' },
      {
        say: 'Columns you will almost always want. The last two make the sheet useful after installation, when someone must find a device in a hurry.',
        board: {
          title: 'The inventory sheet',
          lines: [
            'Device · type · who uses it · where it sits',
            'Wired or Wi-Fi',
            'Address: static, reserved or automatic',
            'MAC address · notes',
          ],
        },
      },
      { say: 'Hartley & Pine’s list: 14 laptops, 6 desk phones, 3 printers, 1 file server (a NAS), 2 Wi-Fi access points. Plus the router and the switch.' },
      { say: 'Now separate the traffic. Staff laptops and the file server belong together. Visitors’ phones do not. Desk phones want a quiet lane of their own.' },
      { say: 'A VLAN is a virtual network inside a switch. One managed switch can act as several. Each gets its own subnet and so its own rules.' },
      {
        say: 'A tidy plan uses one /24 per network. It is easy to read, and a small office rarely runs out. Use 10.x addresses; the third number names the network.',
        board: {
          title: 'IP plan for Hartley & Pine',
          lines: [
            'Staff   10.10.10.0/24 · gateway 10.10.10.1',
            'Guest   10.10.20.0/24 · gateway 10.10.20.1',
            'Phones  10.10.30.0/24 · gateway 10.10.30.1',
            'Each network gets its own DHCP range',
            'Guest: internet only. It never reaches staff.',
          ],
        },
      },
      {
        say: 'Inside the staff network, give each kind of device its own stretch. Anyone reading an address then knows what it is.',
        board: {
          title: 'Inside 10.10.10.0/24',
          lines: [
            '.1 router (the gateway)',
            '.2 to .9 switches and access points',
            '.10 to .49 printers and the file server, reserved',
            '.100 to .199 laptops, handed out by DHCP',
            '.50 to .99 and .200 to .254 spare for growth',
          ],
        },
      },
      {
        solve: {
          title: 'How big a staff network?',
          prompt: 'The staff network will hold 14 laptops, 3 printers, 1 file server, 2 access points, 1 switch and the router: 22 devices. (The desk phones have their own network.) Add 50% for growth. What is the smallest prefix length that fits? Type just the number, like 24.',
          answer: 26,
          hints: [
            '22 plus half of 22 is 33 addresses to plan for. Find the smallest block with at least 33 usable hosts.',
            'A /27 holds 30 usable, too few. A /26 holds 62.',
          ],
          solution: '22 × 1.5 = 33 devices. A /27 has 30 usable hosts, too few. A /26 has 62 usable hosts, so /26 is the smallest that fits. Real offices still use a /24 for ease of reading.',
          after: 'A /26 fits on paper. A /24 costs nothing and is easier to read. Both are fine; explain which you chose.',
        },
      },
      {
        lab: {
          title: 'Build the IP plan from the inventory',
          at: 0,
          intro: 'Come to the demonstration table. The inventory for Hartley & Pine is on the laptop. Anneke and I will turn it into a plan.',
          steps: [
            {
              do: 'Open the inventory sheet',
              see: 'Twenty-eight rows: laptops, phones, printers, the file server, two access points, a switch and the router. Each has its place and whether it is wired.',
            },
            {
              do: 'Place the three printers',
              ask: 'Where should the printers’ addresses come from?',
              replies: ['Reserved addresses outside the DHCP range', 'The DHCP pool, any address', 'The guest network'],
              right: 0,
              why: 'If a printer’s address changes, everyone’s printer setup breaks. A reservation gives it the same address every time.',
            },
            {
              do: 'Place the visitors’ phones',
              ask: 'Which network do visitors join?',
              replies: ['Guest: internet only', 'Staff, so they can print', 'Phones, with the desk phones'],
              right: 0,
              why: 'A visitor’s phone is not under your control. Keep it away from the file server and the staff laptops.',
            },
            {
              do: 'Draw the diagram',
              see: 'Anneke sketches it in diagrams.net: provider, router, switch, then access points, printers, the file server and the desk phones, each in its network.',
            },
          ],
          record: 'In your own words: why are printers and servers given reserved addresses, but laptops are left to DHCP?',
          after: 'An inventory, a plan and a drawing. That is a design a client can sign.',
        },
      },
      { say: 'Now you must tell the client. They do not read subnets. They read: what it does for them, what they must do, and what it costs. Keep it short.' },
      {
        code: {
          title: 'Write the plan to the client',
          kind: 'write',
          prompt: 'Write a short email (about 80 to 150 words) to Hartley & Pine’s office manager. Say the office will have three separate networks: staff, guest and phones. Explain why guests are kept apart, and name one next step. Do not use technical terms.',
          starter: 'Hello,\n\n',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Names the guest network', uses: '\\bguest' },
            { name: 'Names the staff network', uses: '\\bstaff' },
            { name: 'Gives a reason (because, so that, keeps)', uses: '\\b(because|so that|so no|keeps?|protect)' },
            { name: 'Names a next step (a day, a visit or a question)', uses: '\\b(next|Monday|Tuesday|Wednesday|Thursday|Friday|visit|confirm|reply|send)\\b' },
            { name: 'No jargon (no VLAN, subnet, DHCP or /24)', lacks: '\\b(VLAN|subnet|DHCP)\\b|/24' },
          ],
          hints: [
            'Start with the good news: the office gets three separate networks, so one cannot disturb the others.',
            'Say why: a visitor’s phone cannot reach your files.',
            'End with one thing you need from them, such as confirming the number of desks by Friday.',
          ],
          solution: 'Hello,\n\nThanks for sending the list. Here is the plan for the new office. We will set up three separate networks: one for your staff, one for guests and one for the desk phones. Your staff network will hold the laptops, printers and the shared files.\n\nGuests will get internet only, because a visitor’s phone should never be able to reach your files. The phones will have a quiet network of their own, so calls stay clear when someone starts a big download.\n\nTo finish the plan I need one thing: please confirm the number of desks you expect in two years. Could you reply by Friday?\n\nThank you,\nSam',
          review: 'Look for plain words, a reason for the guest network, and one clear next step. A client should understand it without a glossary.',
          after: 'That is an email a client will answer. It says what, why and what next.',
        },
      },
      {
        check: {
          ask: 'A visitor asks to print from a phone on the guest network. What is the best answer?',
          replies: ['Move the visitor to the staff network', 'Email the file to staff to print; keep guests off the printers', 'Turn off guest isolation', 'Give out the staff password'],
          right: 1,
          why: 'Guest separation only works if you keep it. A visitor can send a file by email, or staff can print it. Opening the guest network to the printers weakens the whole plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you ask questions and build an inventory before you design a network?',
          look: ['ask', 'inventory', 'needs', 'devices'],
          model: 'The design must fit what the client really needs. Questions show what must keep working, and an inventory shows every device to be placed. Without them you guess, and a wrong design is costly to change.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask first: what must keep working, how many people and devices, how much growth, what budget.',
      'An inventory sheet with one row per device is the base of every design.',
      'Give staff, guests and phones their own networks, and keep printers and servers on reserved addresses.',
      'Tell the client what, why and what next, in plain words with no jargon.',
    ],
    words: [
      { term: 'inventory', means: 'a list of every device on a network: where it is, how it connects, its address' },
      { term: 'VLAN', means: 'a virtual network inside a managed switch, with its own subnet and rules' },
      { term: 'guest network', means: 'a separate network that gives visitors internet only' },
      { term: 'static or reserved address', means: 'an address that stays fixed for one device' },
      { term: 'network diagram', means: 'a drawing of devices and the links between them' },
    ],
    homework: {
      deed: 'Make an inventory, an IP plan and a diagram for a pretend 10-person office',
      how: '1. In Google Sheets or Excel, list 15 to 25 devices for a pretend office: type, where, wired or Wi-Fi. 2. Choose three networks (staff, guest, phones) with a /24 each from the 10.x range. 3. Give printers and servers reserved addresses outside a DHCP range, and say what the range is. 4. Draw it in diagrams.net or on paper. 5. Write the client email from today’s exercise. Keep the sheet and the drawing.',
      link: 'https://app.diagrams.net',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it102-10',
    title: 'Install Day: Cabling, Racks, PoE and Labels',
    minutes: 14,
    goals: [
      'State the length limit for Ethernet copper cable, and what counts toward it',
      'Work out a Power over Ethernet budget for a switch',
      'Label and document a cable run so the next person can find it',
    ],
    steps: [
      {
        say: 'The plan is signed. Now install day: cables in the wall, a switch in a rack, and a lot of small details that decide whether the network works.',
        board: {
          title: 'IT 102 · Lesson 10: Install day',
          lines: [
            'Copper Ethernet: about 100 meters at most',
            'Switches can power phones and access points (PoE)',
            'Label both ends of every cable',
            'Test, then document what you built',
          ],
        },
      },
      {
        say: 'Almost every office run is twisted-pair copper. The category on the jacket tells you what it can do. Fiber is for long runs and between buildings.',
        board: {
          title: 'Cable types',
          lines: [
            'Cat5e: 1 Gbps to 100 m · still common',
            'Cat6: 1 Gbps to 100 m, 10 Gbps to about 55 m',
            'Cat6a: 10 Gbps to 100 m',
            'Fiber: long runs, between buildings, no electrical noise',
          ],
        },
      },
      { say: 'The 100-meter limit is for the whole channel. The fixed cable in the wall may be 90 meters at most. The two patch cords may add up to 10 more.' },
      { say: 'Past that, signals fade and errors climb. The fix is a closer closet, or a switch between, or fiber. Never just a longer cable.' },
      {
        check: {
          ask: 'A cable run from the patch panel to a wall jack measures 96 meters. What is the problem?',
          replies: ['It is over the 90 meter limit for the fixed cable', 'Nothing: it is under 100 meters', 'It must be fiber', 'It needs to be thicker'],
          right: 0,
          why: 'The 100 meter channel includes patch cords at both ends, so the fixed cable may be 90 meters at most. A 96 meter run fails the standard and may give errors or slow speeds.',
        },
      },
      {
        solve: {
          title: 'How much length is left?',
          prompt: 'A wall run is 88 meters. A 3 meter patch cord joins each end. What is the total channel length, and how many meters are left under 100? Type the meters left.',
          answer: 6,
          unit: 'meters',
          hints: [
            'Add the wall run and both patch cords: the channel.',
            '88 + 3 + 3 = 94. Subtract that from 100.',
          ],
          solution: '88 + 3 + 3 = 94 meters in the channel. 100 − 94 = 6 meters left. It is allowed, but there is little spare.',
          after: 'It passes, barely. Experienced installers keep a margin.',
        },
      },
      { say: 'At both ends, the wires are punched into a jack or a patch panel in a set order, called a wiring standard. T568B is the usual one in the U.S.' },
      { say: 'Use the same standard at both ends. That makes a straight-through cable. It joins a computer to a switch. You will almost never need a crossover.' },
      {
        say: 'Now labels. The most useful skill on install day is not fancy. A label on both ends, with the same name, and a sheet that matches.',
        board: {
          title: 'Label everything',
          lines: [
            'Wall jack B-14 ↔ patch panel port 14, same label both ends',
            'Switch port written next to the panel port',
            'Cable test result kept with the sheet',
            'Photo of the rack when you finish',
          ],
        },
      },
      { say: 'Many switches can power phones and access points through the network cable. That is PoE, Power over Ethernet. No adapter, no outlet in the ceiling.' },
      { say: 'PoE per port, at the switch: 802.3af 15.4 watts, 802.3at 30, 802.3bt 60 or even 90. The switch also has a total budget.' },
      {
        solve: {
          title: 'Check the PoE budget',
          prompt: 'A switch has a PoE budget of 120 watts in total. It will power 3 access points at 15 watts each and 8 desk phones at 6 watts each. How many watts of the budget are left over?',
          answer: 27,
          unit: 'watts',
          hints: [
            'Find the power the devices draw: 3 × 15 and 8 × 6.',
            '45 + 48 = 93 watts. Subtract from the budget.',
          ],
          solution: '3 × 15 = 45 watts for the access points. 8 × 6 = 48 watts for the phones. 45 + 48 = 93 watts. 120 − 93 = 27 watts left over.',
          after: 'Twenty-seven spare. Add a camera later and you will still be fine.',
        },
      },
      { say: 'Safety, too. Cable in a ceiling space often must be fire-rated plenum type. Rules vary, and some states license low-voltage cabling. Check yours.' },
      {
        say: 'Work at height with a ladder and a partner. Keep data cable apart from power cable. Wiring that carries mains power is a job for an electrician.',
        board: {
          title: 'Safe install',
          lines: [
            'Ladder: a partner holds it and you do not overreach',
            'Do not run data cable beside mains cable',
            'Mains power work belongs to an electrician',
            'Check local rules on ceiling cable and licensing',
          ],
        },
      },
      {
        lab: {
          title: 'The wall jack with no link light',
          at: 1,
          intro: 'To the network bench. A user at desk B-14 plugged in and sees nothing. Anneke has the labeled panel and a cable tester. Let’s trace it.',
          steps: [
            {
              do: 'Find the port in the sheet',
              see: 'The sheet says jack B-14 goes to patch panel port 14, then to switch port 14. The label on the wall matches the label on the panel.',
            },
            {
              do: 'Run the tester from the panel end',
              see: 'The tester shows one wire pair open at the far end. The other three pairs pass. A gigabit link needs all four, so the link light stays off.',
            },
            {
              do: 'Decide where the fault sits',
              ask: 'Where is the break most likely?',
              replies: ['A badly punched-down wire at the jack', 'The user’s laptop', 'The provider’s line'],
              right: 0,
              why: 'The tester measured the cable itself, so the laptop and provider are ruled out. An open pair is most often a loose wire at a jack or panel.',
            },
            {
              do: 'Re-punch the jack and test again',
              see: 'All four pairs pass. The switch port shows a gigabit link, and the laptop gets an address. Anneke ticks B-14 in the sheet.',
            },
          ],
          record: 'In your own words: how did the labels and the sheet make that fault quick to find?',
          after: 'Without labels you would have followed cable through the ceiling. A good sheet turns an hour into five minutes.',
        },
      },
      {
        check: {
          ask: 'You need a cable from a laptop to a switch. Which one do you take?',
          replies: ['A straight-through cable, the same standard at both ends', 'A crossover cable', 'A phone cord', 'A cable wired differently at each end'],
          right: 0,
          why: 'A computer to a switch is the normal case, a straight-through cable. Most modern ports adjust by themselves, so crossovers are almost never needed.',
        },
      },
      { say: 'Last, hand over. Give the client a one-page map of jacks, panel and switch ports, the test results and a photo of the rack. That is your work, shown.' },
      {
        note: {
          prompt: 'Write the four things you give the client at the end of an install, in your own words.',
          example: 'Port map, test results, rack photo, and a labeled diagram.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Copper Ethernet reaches 100 meters per channel: at most 90 in the wall plus 10 of patch cords.',
      'Use one wiring standard, such as T568B, at both ends; a computer to a switch is a straight-through cable.',
      'PoE powers phones and access points from the switch, and the total watts must fit the switch’s budget.',
      'Label both ends, test every run, keep a port map and rack photo, and follow safe-work and local cabling rules.',
    ],
    words: [
      { term: 'channel', means: 'the full run of cable from device to switch, patch cords included' },
      { term: 'patch panel', means: 'a board in the rack where wall cables end in numbered ports' },
      { term: 'PoE', means: 'Power over Ethernet: power sent to a device through its network cable' },
      { term: 'T568B', means: 'a standard order for the eight wires in a jack or plug' },
      { term: 'plenum', means: 'a fire-rated cable type for ceiling and duct spaces' },
      { term: 'port map', means: 'a sheet that pairs each wall jack with its panel port and switch port' },
    ],
    homework: {
      deed: 'Make a labeled port map of every cable and device in your home',
      how: '1. List every device that connects to your router or switch: wired and Wi-Fi. 2. For each wired one, write where the cable runs and read the category printed on the cable jacket (Cat5e, Cat6 and so on). 3. Put a small paper or masking-tape label on each end of any cable you can reach. 4. Draw or type the map: device, room, cable, port. 5. Take one photo of your router or switch. Do not open walls or ceilings or touch power wiring.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it102-11',
    title: 'Router and Wi-Fi Setup: A Change You Can Undo',
    minutes: 14,
    goals: [
      'Write a short change plan with a backup and a way back',
      'Set up a router and two Wi-Fi networks in a safe order',
      'Test the result the way the client will use it',
    ],
    steps: [
      {
        say: 'Saturday morning, the new router comes out of its box. The risk is not the hardware. The risk is changing a working network without a way back.',
        board: {
          title: 'IT 102 · Lesson 11: Router and Wi-Fi setup',
          lines: [
            'Plan the change before you touch it',
            'Back up first; update; secure; configure; test',
            'Two Wi-Fi networks: staff and guest',
            'Back up again and write it down',
          ],
        },
      },
      { say: 'Professionals call this change management. Even in a small office you write a short change plan. It stops panics and it protects you.' },
      {
        say: 'A change plan fits on half a page. Put the time somewhere the office is closed, so nobody loses work if something goes wrong.',
        board: {
          title: 'A small change plan',
          lines: [
            'What: replace the router and set up Wi-Fi',
            'When: Saturday 8 AM, office closed',
            'Backup: export the old settings first',
            'Test: staff laptop, guest phone, printers, NAS',
            'Way back: put the old router back (about 10 minutes)',
          ],
        },
      },
      {
        check: {
          ask: 'You are about to change a router that currently works. What is the first step?',
          replies: ['Change the Wi-Fi password', 'Save a backup of its current settings and write down what you will change', 'Update the firmware', 'Reset it to defaults'],
          right: 1,
          why: 'If anything goes wrong you need the old settings to go back. A backup costs a minute. Resetting or updating first can destroy what you needed to save.',
        },
      },
      { say: 'Firmware is the router’s own software. New routers often ship with old firmware that has known holes. Get the update from the maker’s site.' },
      { say: 'Never switch the power off in the middle of an update. A router that loses power then can be left unusable.' },
      {
        say: 'Then secure it before you do anything fancy. Many break-ins to home and small-office routers use a default password or a feature nobody needed.',
        board: {
          title: 'Secure the router first',
          lines: [
            'Change the admin password: long and unique',
            'Store it in a password manager, not on a sticky note',
            'Turn off remote management from the internet',
            'Turn off WPS (the push-button and PIN pairing)',
            'Turn off UPnP unless something needs it',
          ],
        },
      },
      { say: 'WPS has a known weakness in its PIN method. A password manager keeps the admin login safe and findable. Remote management is an open invitation.' },
      { say: 'Then the network settings: the router’s address, the DHCP range and DNS. Follow lesson nine’s plan. A reservation ties a printer’s MAC to one address.' },
      { say: 'Now Wi-Fi. Make two networks: one for staff, and a guest network with client isolation, so guests cannot see each other or the staff devices.' },
      {
        say: 'Choose WPA3 if every device supports it, otherwise WPA2 with AES. Hiding the network name adds no real security.',
        board: {
          title: 'Wi-Fi settings for the office',
          lines: [
            'Staff: WPA3 or WPA2-AES, passphrase of 12+ characters',
            'Guest: its own name and passphrase, client isolation on',
            'Guest reaches the internet only',
            'Do not hide the SSID: it does not help',
          ],
        },
      },
      {
        check: {
          ask: 'Someone suggests hiding the SSID so attackers cannot find the Wi-Fi. What is the best response?',
          replies: ['Good idea: that makes it secure', 'It adds little real security; use WPA3 or WPA2 and a long passphrase instead', 'Hiding the SSID turns encryption on', 'Hiding the SSID makes it faster'],
          right: 1,
          why: 'A hidden name is still announced in the radio traffic of connected devices, and tools find it. Strong encryption and a long passphrase are what protect a network.',
        },
      },
      {
        lab: {
          title: 'Set up the new router, in order',
          at: 1,
          intro: 'Come to the network bench. A new router is on the table with the old one beside it. We will follow the plan step by step.',
          steps: [
            {
              do: 'Export the old router’s settings',
              see: 'A file is saved: hartley-router-before.cfg. If the new router fails, this and the old router are your way back.',
            },
            {
              do: 'Update the new router’s firmware',
              see: 'Anneke loads the maker’s update file, internet cable unplugged. Version 2.1 becomes 2.3 in about three minutes. She does not touch the power, and the lights settle.',
            },
            {
              do: 'Change the default login',
              ask: 'The router still accepts admin and admin. What do you do before anything else?',
              replies: ['Set a long, unique admin password', 'Rename the Wi-Fi', 'Turn on remote management'],
              right: 0,
              why: 'Defaults are published on the internet. The admin password is the first thing to change, before the router is joined to the internet.',
            },
            {
              do: 'Create the guest network',
              see: 'SSID Hartley-Guest, WPA2/WPA3, client isolation on, internet only. The staff network gets its own name and passphrase.',
            },
            {
              do: 'Test from a phone on the guest network',
              ask: 'The phone loads a web page but cannot reach the file server. Pass or fail?',
              replies: ['Pass: that is exactly what a guest should get', 'Fail: guests must reach the file server', 'Too soon to tell'],
              right: 0,
              why: 'Guests get internet and nothing else. If the phone could open the file server, that would be the bug.',
            },
            {
              do: 'Export the new settings',
              see: 'A second file is saved: hartley-router-after.cfg. Now there is a before and an after, and the change is written in the plan.',
            },
          ],
          record: 'In your own words: which three steps happen before you configure the Wi-Fi, and why?',
          after: 'Backup, update, password. Do those first and everything after is safer.',
        },
      },
      { say: 'Test the way the client will use it. A staff laptop opens a file. A printer prints. A guest phone loads a page. Do not just look at the lights.' },
      {
        solve: {
          title: 'Reserved addresses left',
          prompt: 'The plan reserves 10.10.10.10 to 10.10.10.49 for printers and servers, both ends included. 18 of them are in use. How many reserved addresses are still free?',
          answer: 22,
          hints: [
            'Count the reserved range, both ends included: 49 − 10 + 1.',
            '40 addresses in the range. Subtract the 18 in use.',
          ],
          solution: '49 − 10 + 1 = 40 reserved addresses. 40 − 18 = 22 still free.',
          after: 'Plenty of room. Write the number in the handoff sheet.',
        },
      },
      { say: 'Last, record it. Save the settings file, update the inventory sheet and note what changed. Keep passwords in the manager, not in the document.' },
      {
        explain: {
          ask: 'In your own words: why do you back up and write a plan before you change a router that works?',
          look: ['backup', 'plan', 'way back', 'test'],
          model: 'If a change goes wrong, the backup and the plan let you return to a working network quickly. Writing the plan makes you think of what to test and when the office is closed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write a short change plan: what, when, backup, tests and a way back.',
      'Order matters: back up, update the firmware, change the admin password, then configure.',
      'Turn off remote management and WPS; use WPA3 or WPA2 with a long passphrase and a guest network with isolation.',
      'Test the way the client will use the network, then export the new settings and record the change.',
    ],
    words: [
      { term: 'change plan', means: 'a short written plan for a change: what, when, backup, tests and the way back' },
      { term: 'firmware', means: 'the built-in software of a router or switch' },
      { term: 'WPS', means: 'a push-button and PIN way to join Wi-Fi, best turned off' },
      { term: 'client isolation', means: 'a guest setting that stops devices on it from seeing each other' },
      { term: 'remote management', means: 'logging in to the router’s settings from outside the network' },
      { term: 'password manager', means: 'a program that stores long unique passwords safely' },
    ],
    homework: {
      deed: 'Audit your own router against an 8-point checklist and write the result',
      how: '1. Log in to your own router (or one you have permission to check). 2. Write yes or no for each: admin password changed from the default; firmware up to date; remote management off; WPS off; WPA2 or WPA3 in use; passphrase 12 or more characters; guest network on; a reservation for any printer or server. 3. Before changing anything, save a backup of the settings if the router offers one. 4. Fix only what is yours and what you understand. Keep the checklist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it102-12',
    title: 'The Outage Report: Find It, Fix It, Tell the Manager',
    minutes: 14,
    goals: [
      'Work an outage in order: tell the users, find it, fix it, confirm',
      'Write a short report a manager can use, without blame',
      'Work out what an uptime promise means in minutes',
    ],
    steps: [
      {
        say: 'Monday, 8:55 AM. The phone rings: nobody in the office can reach the internet. Today you handle the outage, then write it up for the boss.',
        board: {
          title: 'IT 102 · Lesson 12: The outage report',
          lines: [
            'Tell users what you know and when you will update',
            'Use the ladder to find the break',
            'Confirm the fix with the users',
            'Report: what, who, how long, cause, prevention',
          ],
        },
      },
      { say: 'First, the people. Send one short message: we know, we are on it, next update at nine thirty. It stops twenty phone calls and buys you time.' },
      { say: 'Next, ask what changed. Power, a delivery, an update, a moved cable. Most outages follow a change, and a quick question to the office may name it.' },
      {
        say: 'Then the ladder from lesson four. Zeke has the logs from this very outage on the watch wall. We will read the timeline together.',
        board: {
          title: 'Timeline of the outage',
          lines: [
            '08:41 power blip in the building; the modem restarts',
            '08:55 first call: no internet',
            '09:05 laptops reach the router, but nothing past it',
            '09:12 router restarted; it asks the modem for an address',
            '09:15 internet back; users confirm',
          ],
        },
      },
      {
        check: {
          ask: 'You message the office at the start of an outage. Which message is best?',
          replies: ['We are looking into it. Next update at 9:30.', 'Everything is fine on our side.', 'Please stop calling us.', 'The router is broken, we think.'],
          right: 0,
          why: 'Say you know, say you are working, and promise a time you will check back. Do not guess at the cause, and never blame callers.',
        },
      },
      { say: 'At 9:05 the ladder gave the answer. Laptops reached the router but not the internet. So the fault was past the router: the link to the provider.' },
      { say: 'The modem restarted in the blip. The router stayed up but never asked it for a fresh connection. Restarting the router made it ask for a new address.' },
      { say: 'The root cause was simpler: no battery backup, so even a blip restarted the modem. Ask "why" until you reach something you can change.' },
      {
        check: {
          ask: 'Which sentence belongs in a professional outage report?',
          replies: ['Dave knocked the plug out again.', 'Power to the internet modem was interrupted during a building power blip.', 'Whoever cleaned last night caused this.', 'Nothing could have been done.'],
          right: 1,
          why: 'Report what happened, not who to blame. A report about people makes them hide mistakes. A report about causes lets you prevent the next one.',
        },
      },
      {
        say: 'A manager reads your report in thirty seconds. Give them five things, in this order. Put the outcome first.',
        board: {
          title: 'Parts of an outage report',
          lines: [
            'Summary: what happened and that it is fixed',
            'Impact: who, and for how long',
            'Cause: in plain words, no blame',
            'Fix: what you did',
            'Prevention: what will stop it happening again',
          ],
        },
      },
      {
        solve: {
          title: 'What does 99.9% mean?',
          prompt: 'An internet provider promises 99.9% uptime. In a 30-day month, how many minutes of downtime does that allow? A day has 1,440 minutes.',
          answer: 43.2,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'First find the minutes in the whole month: 30 × 1,440.',
            '43,200 minutes in the month. Downtime allowed is 0.1% of that.',
          ],
          solution: '30 × 1,440 = 43,200 minutes in the month. 0.1% of that is 43,200 × 0.001 = 43.2 minutes of downtime allowed.',
          after: 'About 43 minutes. Ours was 33 minutes. Within the promise, but it still cost the office.',
        },
      },
      {
        lab: {
          title: 'Read the logs and build the timeline',
          at: 2,
          intro: 'At the watch wall, Zeke has three sources up: the router’s log, the monitoring alerts and the ticket. Let’s put the outage in order.',
          steps: [
            {
              do: 'Read the monitoring alerts',
              see: 'An uptime monitor pings the router every minute. Its first alert is at 08:42: no reply. It cleared at 09:15. Alerts like this give you exact times, so use them.',
            },
            {
              do: 'Work out how long it was down',
              ask: 'From the first alert at 08:42 to the fix at 09:15, how long was the office offline?',
              replies: ['33 minutes', '43 minutes', '13 minutes'],
              right: 0,
              why: 'From 08:42 to 09:15 is 33 minutes. Take the time from the monitor, not from memory, because memory is wrong.',
            },
            {
              do: 'Read the router’s own log',
              see: 'The log shows the link going down at 08:41 and asking for an address at 09:12. Zeke writes both times into the report’s timeline.',
            },
            {
              do: 'Decide the prevention',
              ask: 'Which one change would have stopped this outage?',
              replies: ['A battery backup (UPS) for the modem, router and switch', 'A faster internet plan', 'A new laptop for each user'],
              right: 0,
              why: 'The outage began with a power blip. A UPS rides through short cuts and gives the equipment time to restart cleanly.',
            },
          ],
          record: 'In your own words: why do you take times from the monitoring tool and the logs and not from memory?',
          after: 'Evidence makes a report believable. Memory makes it a story.',
        },
      },
      { say: 'Two tools of the trade: a ticket system for notes as you work, and a monitor that watches devices and alerts you. Zabbix, Nagios and PRTG are common.' },
      {
        say: 'Write your ticket notes while you work, with times. The ticket becomes the record, and the report is mostly copied from it.',
        board: {
          title: 'Good ticket notes',
          lines: [
            '08:55 Call from the office manager: no internet',
            '09:05 Ladder: laptops reach the router, not beyond',
            '09:12 Restarted the router',
            '09:15 Internet back; two users confirmed',
          ],
        },
      },
      { say: 'Notice what the notes leave out: opinions and blame. Facts, times, what you did and what you saw. Anyone can pick up that ticket tomorrow.' },
      {
        code: {
          title: 'Write the outage summary',
          kind: 'write',
          prompt: 'Write a short report (about 80 to 140 words) for the office manager about Monday’s outage: it lasted about 33 minutes, it began with a power blip, and a battery backup will prevent it. No technical terms, no blame.',
          starter: 'Summary:\n\n',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Says how long it lasted (minutes)', uses: '\\bminutes?\\b' },
            { name: 'Gives the cause (power, blip or cut)', uses: '\\b(power|blip|electric)' },
            { name: 'Says how to prevent it (battery or UPS)', uses: '\\b(battery|UPS|backup power)' },
            { name: 'Says it is fixed or working again', uses: '\\b(fixed|restored|working again|back online|resolved)\\b' },
            { name: 'No jargon (no DHCP, WAN, ICMP or router logs)', lacks: '\\b(DHCP|WAN|ICMP|SNMP)\\b' },
            { name: 'No blame', lacks: '\\b(blame|fault of|careless|stupid)\\b' },
          ],
          hints: [
            'Start with the outcome: the internet is working again after about 33 minutes.',
            'Then the cause in plain words, who was affected, and what fixed it.',
            'End with the one change that prevents it: a battery backup for the modem and router.',
          ],
          solution: 'Summary: The office internet was down for about 33 minutes on Monday morning. It is working again.\n\nWhat happened: A short power blip in the building at 8:41 restarted our internet box. The router stayed on but did not reconnect on its own, so all twelve people lost the internet until 9:15, when I restarted it and everyone confirmed they were back online.\n\nCause: The equipment has no battery backup, so even a brief power cut disturbs it.\n\nPrevention: I recommend a small battery backup (UPS) for the modem, router and switch. It costs less than a day of lost work, and I can install it this week.',
          review: 'Look for the outcome first, plain words, a clear cause with no blame, and one concrete prevention.',
          after: 'The manager now knows what happened, what it cost and what to approve. That is a good report.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of an outage report in order, and one sentence about why the outcome goes first.',
          example: 'Summary, impact, cause, fix, prevention. A busy manager may read only the first line.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, the project: you will map and tune a real network, your own, and finish with something you can show an employer.' },
    ],
    recap: [
      'In an outage, tell users what you know and when you will update; then use the ladder to find where it breaks.',
      'Confirm the fix with the users before you close the ticket.',
      'An outage report: summary, impact, cause, fix, prevention. Outcome first, plain words, no blame.',
      'Take times from monitoring and logs; 99.9% uptime still allows about 43 minutes of downtime in 30 days.',
    ],
    words: [
      { term: 'outage', means: 'a period when a service is down and users cannot use it' },
      { term: 'uptime', means: 'the share of time a service is working, such as 99.9%' },
      { term: 'monitoring', means: 'a tool that checks devices all the time and alerts you when one stops answering' },
      { term: 'ticket', means: 'the written record of a problem and the work done on it' },
      { term: 'UPS', means: 'an uninterruptible power supply: a battery that keeps equipment running through a power cut' },
      { term: 'prevention', means: 'the change that stops a fault from happening again' },
    ],
    homework: {
      deed: 'Write a one-page outage report about a real or pretend internet outage',
      how: '1. Think of the last time your internet or Wi-Fi stopped, or invent one for a small office. 2. Write a timeline with times (even approximate): when it started, when it was noticed, what was tried, when it came back. 3. Write the five parts: summary, impact, cause, fix, prevention. 4. Keep it under one page, with no blame and no jargon. 5. Ask a friend or family member to read it and say whether it makes sense. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it102-13',
    title: 'Your Project: Plan a Home Network Report',
    minutes: 13,
    goals: [
      'Choose a project question you can answer with your own measurements',
      'Plan what to collect, with tools you already have',
      'Set a fair way to measure and one number to improve',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you build one real thing and keep it: a Network Report on your own home network, with numbers.',
        board: {
          title: 'IT 102 · Lesson 13: Plan the project',
          lines: [
            'Project: map, measure and tune your home network',
            'Result: a one-page Network Report you can show',
            'Four sittings: plan, measure, improve, finish',
            'Today: plan it',
          ],
        },
      },
      {
        say: 'Employers like proof that you can do the work. A report with a map, real numbers and one fix is proof. Here are the four sittings.',
        board: {
          title: 'The four lessons',
          lines: [
            '13 Plan: question, scope, what to measure',
            '14 Do: inventory and measure',
            '15 Check and improve: one change, measure again',
            '16 Finish: the report, and how to show it',
          ],
        },
      },
      { say: 'Scope first. The network is yours: your home, router and devices. A family home is fine if the owner agrees. Never scan or test anyone else’s network.' },
      {
        say: 'A good project has a question you can answer with data. Here is how to tell a good one from a vague one.',
        board: {
          title: 'A good project question',
          lines: [
            'Specific: one network, one problem',
            'Measurable: numbers can answer it',
            'Ends in a change you can test',
            'Yours to test: your own network only',
          ],
        },
      },
      { say: 'For example: "Where is my Wi-Fi weakest, and can one change fix it?" That is a good one. "Learn everything about networks" is not.' },
      {
        check: {
          ask: 'Which project question is best for a home network report?',
          replies: ['Why is the internet bad?', 'Which room has the slowest Wi-Fi, and can one change speed it up?', 'How can I hack my neighbor’s Wi-Fi?', 'What is the best router in the world?'],
          right: 1,
          why: 'It is specific, it can be measured by room, and it ends in a change you can test. The first is too vague, the third is illegal, and the last has no answer from your own data.',
        },
      },
      {
        say: 'Now decide what to collect. This list is enough for a strong report. All of it can be gathered with free tools.',
        board: {
          title: 'What to collect',
          lines: [
            'Every device: name, how it connects, IP address',
            'Router settings: Wi-Fi band, channel, DHCP range, DNS',
            'Speed in 3 rooms: the router room, your desk, the farthest room',
            'Ping time and loss to the router and to the internet',
            'Wi-Fi signal strength in the same rooms',
          ],
        },
      },
      { say: 'Keep your promises small. Two or three rooms and one change, done well, beat a huge study that never gets finished.' },
      { say: 'Why a report and not just a fix? Because a report shows your thinking: what you saw, what you tried and what happened. That is what an employer reads.' },
      { say: 'The tools you already know: ipconfig or ifconfig, arp -a, ping, tracert. Add a free speed test such as fast.com, and your router’s own device list.' },
      { say: 'Measure the same way every time. Same time of day, same spot, nothing else downloading. Three runs per room, and write all three down.' },
      {
        solve: {
          title: 'Is the target reasonable?',
          prompt: 'Your plan is to check that a 1.8 GB game update (1,800 megabytes) downloads in about a minute. Your speed test shows 240 megabits per second. How many seconds will 1,800 MB take at that speed?',
          answer: 60,
          tolerance: 1,
          unit: 'seconds',
          hints: [
            'Convert the file to megabits first: there are 8 bits in a byte.',
            '1,800 × 8 = 14,400 megabits. Divide by 240 megabits per second.',
          ],
          solution: '1,800 MB × 8 = 14,400 megabits. 14,400 ÷ 240 = 60 seconds. Real downloads run a bit slower, so call it a minute and a bit.',
          after: 'Bits against bytes, lesson one again. It still trips up experts.',
        },
      },
      {
        check: {
          ask: 'Which plan gives the fairest comparison between rooms?',
          replies: ['One test per room at whatever time you pass by', 'Three tests per room at the same time of day, with other downloads paused', 'The best result in each room', 'Test the near room in the morning and the far room at night'],
          right: 1,
          why: 'Repeated runs under the same conditions let you compare rooms and spot an odd result. A single test, or different times, mixes the room with other causes.',
        },
      },
      {
        lab: {
          title: 'Design the measurement table',
          at: 0,
          intro: 'Come to the demonstration table. Anneke has a blank sheet for a home network. Let’s lay out the table before any tests are run.',
          steps: [
            {
              do: 'List the columns',
              see: 'Room · run 1, 2, 3 download speed (Mbps) · ping to router (ms) · loss to router (%) · signal strength · notes. Units are in the headings.',
            },
            {
              do: 'Pick the rooms',
              ask: 'Which three rooms give the most useful comparison?',
              replies: ['Router room, where you work, the farthest room', 'Three rooms right next to each other', 'Only the room with the router'],
              right: 0,
              why: 'You want a best case, a case you care about and a worst case. Three rooms by the router would all give the same answer.',
            },
            {
              do: 'Choose the one number to improve',
              ask: 'Which is the best target to put in the plan?',
              replies: ['"Make the Wi-Fi better"', 'Raise evening download speed at my desk from 40 to 80 Mbps', 'Feel happier about the router'],
              right: 1,
              why: 'A target has a place, a time and two numbers: before and after. You can tell whether you reached it.',
            },
            {
              do: 'Fill in the first row',
              see: 'Anneke writes the router room: 310, 305, 312 Mbps; ping 2 ms; loss 0%. The best-case row is ready as a baseline.',
            },
          ],
          record: 'In your own words: what is your project question, and which number will tell you whether it worked?',
          after: 'A question, a table and a target. The rest of the project is filling it in.',
        },
      },
      { say: 'Set dates. Four sittings of 30 to 45 minutes, spread over a week or two. Put them on your calendar now. A project with no dates never finishes.' },
      {
        note: {
          prompt: 'Write your project question and the one number you want to improve, with a place and a time.',
          example: 'Question: why is my desk Wi-Fi slow in the evening? Target: from 40 to 80 Mbps.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you collect the data. A map of your devices, and your three rooms measured.' },
    ],
    recap: [
      'Your project: a one-page Network Report on your own home network, with a map, numbers and one fix.',
      'Scope it to your own network, and write a question you can answer by measuring.',
      'Collect devices, router settings, speed, ping and signal in three rooms, measured the same way each time.',
      'Choose one number to improve, with a place, a time, a before and an after, and put four sittings on your calendar.',
    ],
    words: [
      { term: 'scope', means: 'what is included in a project and what is not' },
      { term: 'baseline', means: 'the first measurement, before any change, to compare against' },
      { term: 'Mbps', means: 'megabits per second: the usual unit of network speed' },
      { term: 'target', means: 'the number you aim for, with a before and an after' },
      { term: 'repeatable test', means: 'a test run the same way each time so results can be compared' },
    ],
    homework: {
      deed: 'Write your project plan and set up the measurement table',
      how: '1. On your own home network (or a family one with the owner’s OK), write a half-page plan: your question, the three rooms you will test, the tools you will use, the one number to improve and your four dates. 2. In a spreadsheet, make the measurement table from today’s lab with your room names. 3. Write a first list of every device you know about. Do not test any network that is not yours.',
      link: 'https://fast.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it102-14',
    title: 'Your Project: Map and Measure',
    minutes: 14,
    goals: [
      'Build a device table from your router and your own computer',
      'Take speed, ping, loss and signal measurements the same way each time',
      'Record results honestly, and keep private details private',
    ],
    steps: [
      {
        say: 'Today you collect the data. First a map of what is on the network, then the numbers. Take your time. Careful measuring is the whole skill.',
        board: {
          title: 'IT 102 · Lesson 14: Map and measure',
          lines: [
            'Device table: name, connection, IP, MAC',
            'Measurements: speed, ping, loss, signal',
            'Same test, same way, three runs',
            'Record exactly what you saw',
          ],
        },
      },
      { say: 'Your router knows its devices. Log in and find its client list. It shows each name, IP address and MAC address. This is where the map starts.' },
      { say: 'Your computer helps too. ipconfig /all shows your address, mask, gateway and DNS. arp -a lists devices it has recently talked to.' },
      {
        say: 'Copy it into a table. One row per device. Add what the router cannot know: which room it is in, and whether it is wired.',
        board: {
          title: 'The device table',
          lines: [
            'Name · room · wired or Wi-Fi',
            'IP address · MAC address',
            'Fixed (reserved) or automatic',
            'Notes: what it is, who uses it',
          ],
        },
      },
      { say: 'Some devices have odd names. Phones often use a private MAC address that differs on each network, so a phone may look like a stranger. That is normal.' },
      {
        check: {
          ask: 'An unknown device appears in your router’s client list. What is the best first step?',
          replies: ['Assume you have been hacked and reset everything', 'Match it to your list, think of phones with private MACs, and turn devices off one by one', 'Scan the whole street', 'Ignore it'],
          right: 1,
          why: 'Most unknown names are a phone, a TV or a smart plug. Matching by turning devices off finds it. If it still cannot be explained, change the Wi-Fi password.',
        },
      },
      {
        say: 'Now the measurements. Repeat each test three times in each room. These are the commands to use.',
        board: {
          title: 'Measuring, step by step',
          lines: [
            'Speed: fast.com or a speed test, three runs',
            'ping -n 50 gateway (Mac, Linux: ping -c 50)',
            'ping -n 50 8.8.8.8 for the internet',
            'Windows signal: netsh wlan show interfaces (a percent)',
            'Mac: hold Option, click the Wi-Fi icon (dBm)',
          ],
        },
      },
      { say: 'Read the ping summary: average time and percent lost. Keep one signal unit all project; Windows percent is roughly dBm = percent ÷ 2 − 100.' },
      { say: 'Write down what you see, not what you expect. If a result looks odd, repeat it. Do not erase it. An odd result can be the finding.' },
      {
        solve: {
          title: 'Average ping',
          prompt: 'Five ping times to the router in the far room were 21, 19, 25, 19 and 31 milliseconds. What is the average?',
          answer: 23,
          unit: 'ms',
          hints: [
            'Add the five times, then divide by five.',
            '21 + 19 + 25 + 19 + 31 = 115.',
          ],
          solution: '21 + 19 + 25 + 19 + 31 = 115. 115 ÷ 5 = 23 milliseconds average.',
          after: 'Twenty-three. Worth noting that one outlier of 31 lifts the average, and the middle value is 21.',
        },
      },
      {
        check: {
          ask: 'Three speed runs in one room give 38, 41 and 92 Mbps. What do you record?',
          replies: ['92, the best', 'All three, and repeat the test to see which is normal', 'Only 38, the worst', 'The average, 57, and delete the rest'],
          right: 1,
          why: 'One run far from the others is a warning. Keep all three and run it again. The goal is to learn the typical result, not the best one.',
        },
      },
      {
        lab: {
          title: 'Read a finished table',
          at: 1,
          intro: 'Come to the network bench. Anneke measured her own flat in three rooms and put the numbers in a table. Let’s read it like a reviewer.',
          steps: [
            {
              do: 'Read the router room row',
              see: 'Download 310, 305, 312 Mbps. Ping 2 ms, loss 0%. Signal −45 dBm. This is the best case and the baseline.',
            },
            {
              do: 'Read the study row',
              see: 'Download 41, 38, 44 Mbps. Ping 9 ms, loss 6%. Signal −76 dBm. Much lower than the router room, with packet loss.',
            },
            {
              do: 'Find the weakest room',
              ask: 'Which room has the weakest connection, and what is the evidence?',
              replies: ['The study: lowest speed, 6% loss and the weakest signal', 'The router room: it has the lowest ping', 'Impossible to say'],
              right: 0,
              why: 'Three numbers agree: speed is lowest, loss is highest and the signal is weakest. Several measures pointing the same way is strong evidence.',
            },
            {
              do: 'Test the same spot on a cable',
              ask: 'Why does Anneke also test the study by cable?',
              replies: ['To see whether the provider or the Wi-Fi is the limit', 'Cables are always faster', 'To measure signal strength'],
              right: 0,
              why: 'If the cable is fast in the same room, the internet service is fine and the Wi-Fi is the weak link. If it is slow too, the problem is upstream.',
            },
          ],
          record: 'In your own words: what in your own table will tell you which room to improve?',
          after: 'The table points at the weak spot. That is what makes it worth building.',
        },
      },
      {
        say: 'Mistakes that spoil a measurement. Check yourself against this list before you trust a number.',
        board: {
          title: 'What spoils a test',
          lines: [
            'Another device downloading or streaming',
            'A VPN switched on',
            'Testing at different times of day',
            'Moving between runs, or a phone in your pocket',
          ],
        },
      },
      { say: 'Label every file with the date and the test. A table with no dates is a table you cannot trust two weeks later.' },
      { say: 'Privacy, too. Your table holds MAC addresses and your home layout. Do not post it online as it is. When you share it, take out MACs and passwords.' },
      {
        explain: {
          ask: 'In your own words: why do you repeat each test and measure the same way, and what do you do with an odd result?',
          look: ['repeat', 'same', 'odd', 'compare'],
          model: 'Repeating shows what is normal, and measuring the same way means differences come from the room, not from the test. An odd result is repeated and kept, because it can be the finding.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you read your own table, find the weakest spot and fix it with one change.' },
    ],
    recap: [
      'The router’s client list and your computer’s ipconfig and arp -a give you the device table.',
      'Measure speed, ping, loss and signal three times in each room, the same way each time.',
      'Record what you saw; keep odd results and repeat them; several measures that agree make good evidence.',
      'Keep MAC addresses and passwords out of anything you share.',
    ],
    words: [
      { term: 'client list', means: 'the router’s list of connected devices with names and addresses' },
      { term: 'average', means: 'the sum of the results divided by how many there are' },
      { term: 'packet loss', means: 'the share of packets that never get a reply' },
      { term: 'outlier', means: 'a result far from the others, worth repeating' },
      { term: 'private MAC address', means: 'a made-up MAC a phone uses for one network instead of its real one' },
    ],
    homework: {
      deed: 'Collect your device table and measure three rooms three times each',
      how: '1. Log in to your own router and copy its client list into your spreadsheet, adding the room and whether each device is wired. 2. In each of your three rooms, run a speed test three times, ping -n 50 to your gateway and to 8.8.8.8 (Mac: ping -c 50), and read the Wi-Fi signal (a percent on Windows, dBm on a Mac or in a phone app). 3. Write every result in your table, with units. 4. Mark any odd result and repeat it. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it102-15',
    title: 'Your Project: Improve One Thing and Prove It',
    minutes: 14,
    goals: [
      'Pick the most promising fix from your own data',
      'Change one thing, measure again the same way, and compare',
      'Tell a real improvement from ordinary noise',
    ],
    steps: [
      {
        say: 'You have a table. Now you use it. Find the weakest number, make one change, measure again, and see whether it worked.',
        board: {
          title: 'IT 102 · Lesson 15: Improve and prove',
          lines: [
            'Read the table: find the weakest spot',
            'Choose one safe change',
            'Measure again the same way',
            'Compare before and after, honestly',
          ],
        },
      },
      { say: 'Change only what is yours, in a way you can undo. A router you rent from your provider may be locked, and some settings are theirs to change.' },
      { say: 'Read your table for the biggest gap between rooms, or between Wi-Fi and cable. The gap tells you where to look, and what kind of fix to try.' },
      {
        say: 'A short menu of safe changes for a home network. You can do all of these without special tools. Pick the one that matches your evidence.',
        board: {
          title: 'Safe improvements',
          lines: [
            'Weak signal: move the router higher and more central',
            'Crowded channel: pick a clear channel, or 5 GHz',
            'Fixed devices (TV, desktop): use a cable',
            'Old firmware: update it, after a backup',
            'Printer address changing: make a reservation',
          ],
        },
      },
      {
        check: {
          ask: 'The study shows −76 dBm, 6% loss and slow speeds, while a cable there is fast. What is the best first change?',
          replies: ['Buy a faster internet plan', 'Move the router, or add an access point, closer to the study', 'Reinstall the laptop', 'Change the DNS server'],
          right: 1,
          why: 'The cable is fast, so the internet is fine. The weak, lossy radio link in that room is the cause. Bringing the router closer attacks that cause.',
        },
      },
      {
        say: 'Write each idea on a list in order of how likely it is to help, and how easy it is. Try the likely and easy one first.',
        board: {
          title: 'Rank your ideas',
          lines: [
            'Likely to help? Check it against your evidence',
            'Easy to undo? Prefer changes you can reverse',
            'Free or cheap? Start there',
            'Write the order down before you begin',
          ],
        },
      },
      { say: 'Remember lesson eight. Change ONE thing, write down the time, and test again the same way. Two changes at once and you will not know which one helped.' },
      { say: 'Before you change a setting on the router, save a backup of its settings if it can. If it makes things worse, put it back.' },
      { say: 'Real measurements wobble. The same test run twice can differ by ten percent or more. A small change inside that wobble is not proof.' },
      {
        solve: {
          title: 'How much better?',
          prompt: 'In the study, the median download before your change was 62 Mbps. After moving the router, the median of three new runs is 93 Mbps. By what percent did the speed rise?',
          answer: 50,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First find the increase: after minus before.',
            '93 − 62 = 31. Divide by the starting value, 62, and multiply by 100.',
          ],
          solution: '93 − 62 = 31 Mbps more. 31 ÷ 62 = 0.5, which is 50%. Always divide by the BEFORE value.',
          after: 'Fifty percent. That is outside the wobble. A fair claim.',
        },
      },
      {
        check: {
          ask: 'After a change, one new run gives 65 Mbps where the old median was 62. What can you honestly say?',
          replies: ['Speed rose 5%, so the change worked', 'It is inside normal wobble; run it three times before you claim anything', 'The router is broken', 'Speed halved'],
          right: 1,
          why: 'A 3 Mbps difference is well within the variation you saw in your own repeated runs. Repeat the test, and only claim a result that clearly beats the wobble.',
        },
      },
      {
        say: 'Record it in a before-and-after table. Same rooms, same tests, one change written beside it. This table is the heart of your report.',
        board: {
          title: 'Before and after',
          lines: [
            'Change made: router moved to the hall, one meter higher',
            'Study speed (median of 3): 62 → 93 Mbps (+50%)',
            'Study loss: 6% → 0%',
            'Study signal: −76 → −61 dBm',
            'Other rooms: unchanged within the wobble',
          ],
        },
      },
      {
        lab: {
          title: 'Is the improvement real?',
          at: 2,
          intro: 'To the watch wall. Zeke has two tables from a home network: before and after one change. Let’s judge whether the claim holds.',
          steps: [
            {
              do: 'Read the claim',
              see: 'The owner says: "I moved the router and the Wi-Fi is twice as fast." The tables show three runs before and three after, in the bedroom.',
            },
            {
              do: 'Read the numbers',
              see: 'Before: 22, 25, 24 Mbps. After: 48, 51, 47 Mbps. Ping and loss are also lower after. The runs inside each set are close together.',
            },
            {
              do: 'Judge the claim',
              ask: 'Is "twice as fast" a fair claim for the bedroom?',
              replies: ['Yes: the median went from 24 to 48, far beyond the wobble', 'No: you need ten runs', 'No: speed tests are never valid'],
              right: 0,
              why: 'The runs in each set vary by 3 Mbps or so, while the change is about 24 Mbps. 24 to 48 is double, and the claim fits the data.',
            },
            {
              do: 'Check the other rooms',
              ask: 'The living room went from 150 to 148 Mbps. What do you say about it?',
              replies: ['No real change; the move did not hurt it', 'The living room got worse', 'The test failed'],
              right: 0,
              why: 'Two Mbps in a number this size is inside the wobble. Checking the other rooms shows that the fix did not break anything else.',
            },
          ],
          record: 'In your own words: how will you show that your change really made a difference?',
          after: 'Numbers before, numbers after, and an honest word about the wobble. That is how an engineer proves a fix.',
        },
      },
      { say: 'If the change did not help, that is still a result. Put the setting back, write what you learned, and try the next idea on your list.' },
      { say: 'Know when to stop. Drilling, a landlord’s permission or mains wiring is no homework job. If a cable is slow too, show your numbers to your provider.' },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a change really improved your network?',
          look: ['before', 'after', 'same', 'wobble'],
          model: 'Measure before, change one thing, measure after the same way, and compare the medians. If the difference is bigger than the normal variation between runs, it is real. Otherwise repeat the test.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish the report, and learn to show it to an employer.' },
    ],
    recap: [
      'Read your table for the weakest spot, then pick one safe change that matches the evidence.',
      'Back up settings, change ONE thing, and measure again exactly as before.',
      'Compare medians, divide the change by the before value, and ignore differences inside the normal wobble.',
      'A change that did not help is still a result: undo it, note it and try the next idea.',
    ],
    words: [
      { term: 'median', means: 'the middle result when runs are put in order; steadier than the average' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
      { term: 'variation', means: 'how much repeated tests of the same thing differ' },
      { term: 'access point', means: 'a device that sends Wi-Fi, which may be added to reach a far room' },
      { term: 'evidence', means: 'measurements that support a claim' },
    ],
    homework: {
      deed: 'Make one change to your network and show before and after numbers',
      how: '1. From your table, choose your weakest room and one safe change (moving the router, a cable for a fixed device, a clearer Wi-Fi channel or a firmware update). 2. Save a backup of your router settings first, if it offers one. 3. Make the one change and write the time. 4. Run the same three speed tests, the pings and the signal reading in the same rooms. 5. Build the before-and-after table with percent change. If it did not help, undo it and say so.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it102-16',
    title: 'Your Project: The Report, the Résumé Line and What Next',
    minutes: 14,
    goals: [
      'Put your project on one clear page that a stranger can follow',
      'Write an honest résumé line and a short interview answer about it',
      'Choose what to learn next in networking',
    ],
    steps: [
      {
        say: 'You have the data and a fix. Today you finish: one page, a résumé line, and a two-minute story. Then a map of where to go next.',
        board: {
          title: 'IT 102 · Lesson 16: Finish and show',
          lines: [
            'The one-page Network Report',
            'A résumé line with a number',
            'A two-minute interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'One page is a discipline. A reader should find your question, the map, the numbers, the change and the result in under a minute.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-sentence question',
            'Diagram of the network, with the rooms tested',
            'Device table, shortened to the main devices',
            'Before and after table, with the change made',
            'Result in two sentences, and what you would try next',
          ],
        },
      },
      { say: 'Use plain words and put units on every number. Mbps, ms, percent, dBm. Make the diagram in diagrams.net or on paper and photograph it.' },
      { say: 'Test your page on a real person. Give it to a friend or family member and ask them one thing: what did you do, and what happened?' },
      {
        check: {
          ask: 'You want to put your report online as a portfolio piece. Which must you remove first?',
          replies: ['The Wi-Fi passphrase, the router password and any MAC or public IP addresses', 'The title', 'The before and after numbers', 'The diagram'],
          right: 0,
          why: 'Anyone could use a passphrase, a router password or addresses to attack your home network. Keep results and the story; remove anything that is a key or a target.',
        },
      },
      { say: 'Save it as a PDF and put it somewhere you can share with a link: Google Drive, or a GitHub page. Keep the link short and test it from another device.' },
      {
        say: 'Now the résumé. Use one line: an action, what you worked on, and a number. Use your own numbers, and only claim what you did.',
        board: {
          title: 'A résumé line: action + work + number',
          lines: [
            'Mapped and tuned a 14-device home network: documented the',
            'IP plan, tested three rooms, and raised Wi-Fi speed in the',
            'weakest room from 62 to 93 Mbps (+50%).',
            'Plain, specific and true. No "expert", no "enterprise".',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: ['Expert in all enterprise networking', 'Built a huge network', 'Measured Wi-Fi in 3 rooms, moved the router, and cut packet loss from 6% to 0%', 'Good with computers'],
          right: 2,
          why: 'It says what you did, how you measured it and what changed, with numbers. The others are vague or claim more than a home project shows.',
        },
      },
      {
        code: {
          title: 'Write the line and the story',
          kind: 'write',
          prompt: 'Write your résumé line, then a 3 to 4 sentence interview answer to "Tell me about a project you did". Use your real numbers, or make up believable ones for practice. Name the problem, what you did and the result.',
          starter: 'Résumé line:\n\n\nInterview answer:\n\n',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Uses a unit (Mbps, ms, %, devices, rooms)', uses: '\\b(Mbps|ms|dBm|devices?|rooms?)\\b|%' },
            { name: 'Names something you did (measured, mapped, tested, moved, changed)', uses: '\\b(measured|mapped|tested|moved|changed|documented|updated)' },
            { name: 'No overclaiming (expert, guru, world-class, enterprise)', lacks: '\\b(expert|guru|world-class|enterprise)\\b' },
          ],
          hints: [
            'Start the résumé line with a verb: Measured, Mapped, Documented, Tuned.',
            'In the story say the problem first (the study had slow Wi-Fi), then what you did, then the number.',
            'End with the result and one thing you learned.',
          ],
          solution: 'Résumé line:\nMapped and tuned a 14-device home network: tested three rooms, moved the router, and raised Wi-Fi speed in the weakest room from 62 to 93 Mbps.\n\nInterview answer:\nMy study had slow, choppy Wi-Fi, so I decided to measure it. I mapped all 14 devices, tested speed, ping and signal in three rooms, and found the study had 6% packet loss. I moved the router to the hall and tested again, and speed in the study rose by 50% with no loss. I learned to change one thing at a time.',
          review: 'Look for a verb, a real number and unit, a clear problem-action-result order, and no overclaiming.',
          after: 'Problem, action, result. Interviewers remember that shape.',
        },
      },
      { say: 'Practice out loud, alone, twice. The words you can say smoothly are the words you will remember in a real room.' },
      { say: 'In an interview, tell it as problem, action, result. Keep it to about two minutes, and be ready to say what you would do differently.' },
      {
        say: 'Now what next. The ground you have covered is the base of IT and security. These are the usual next steps, from easiest to hardest.',
        board: {
          title: 'Learn next',
          lines: [
            'Practice labs: Cisco Packet Tracer (free, Networking Academy)',
            'CompTIA Network+: the standard first networking certificate',
            'Cisco CCNA: deeper routing and switching',
            'Here in the hall: IT 103 Help Desk, IT 201 Systems, CYB 202',
          ],
        },
      },
      {
        lab: {
          title: 'Give your two-minute talk',
          at: 0,
          intro: 'Come to the demonstration table. Anneke will play the interviewer, and we will tighten your story. Say it out loud, as you will say it in real life.',
          steps: [
            {
              do: 'Open with the problem',
              ask: 'Which opening does Anneke want to hear?',
              replies: ['"The study Wi-Fi kept dropping, so I measured it."', '"I know everything about networks."', '"I did a project."'],
              right: 0,
              why: 'A specific problem draws the listener in. Vague openings leave them guessing what you actually did.',
            },
            {
              do: 'Give one number',
              see: 'Anneke likes "from 62 to 93 Mbps" much better than "much faster". One number the listener can remember beats a paragraph of adjectives.',
            },
            {
              do: 'Meet the hard question',
              ask: 'She asks: "What would you do differently?" What is a good answer?',
              replies: ['"I would test at two different times of day to be surer."', '"Nothing. It was perfect."', '"I do not know."'],
              right: 0,
              why: 'A thoughtful improvement shows you reviewed your own work. Saying "nothing" sounds careless and "I do not know" ends the talk.',
            },
            {
              do: 'Close with what you learned',
              see: 'One sentence: change one thing at a time and measure the same way. It ties your story to a skill an employer wants.',
            },
          ],
          record: 'In your own words: your problem, your action and your result in three sentences.',
          after: 'You now have the project, the proof and the words for it. Say it plainly and it will land.',
        },
      },
      { say: 'Keep the report. Add to it as you learn: a second project, a new measurement, a firmware change. A living page shows a person who keeps going.' },
      { say: 'Be honest about its size. This was a home network, not a company’s. That is fine. A small real project, done carefully, beats a big claim.' },
      {
        note: {
          prompt: 'Write the one certificate or lab you will start next, and the date you will begin.',
          example: 'Packet Tracer, a first lab on the 15th. Network+ book from the library after that.',
        },
      },
      { pause: PAUSE },
      { say: 'That is IT 102. Everything in security rests on what you have learned here: you cannot defend a network you cannot read. Well done.' },
    ],
    recap: [
      'A one-page report: question, diagram, device table, before and after, result and next step, with units on every number.',
      'Remove passphrases, router passwords, MAC and public IP addresses before sharing it. Save it as a PDF with a link.',
      'A résumé line is action + work + number, and it claims only what you did.',
      'Tell the story as problem, action, result; then plan your next step, such as Packet Tracer, Network+ or CCNA.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your own work you can show to an employer' },
      { term: 'résumé line', means: 'one sentence of a résumé: action, work done and a number' },
      { term: 'Network+', means: 'a CompTIA certificate that covers the networking basics of this class' },
      { term: 'CCNA', means: 'a Cisco certificate on routing and switching, a step beyond Network+' },
      { term: 'Packet Tracer', means: 'a free Cisco program for building practice networks on screen' },
    ],
    homework: {
      deed: 'Finish your one-page Network Report, show it to one person, and save the PDF',
      how: '1. Put your question, diagram, shortened device table, before-and-after table and a two-sentence result on one page. 2. Remove the Wi-Fi passphrase, router password, MAC addresses and public IP address. 3. Save it as a PDF. 4. Show it to one friend or family member and ask them what you did and what happened; fix anything unclear. 5. Write your résumé line and a short interview story from today’s exercise, and keep them with the PDF.',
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
  {
    ask: 'A company has 172.20.0.0/24 to split for 60 devices, 100 devices and 20 devices. In what order do you place the subnets?',
    replies: ['20, then 60, then 100', '100, then 60, then 20', 'Any order; it does not matter', 'Alphabetical by department name'],
    right: 1,
    why: 'Biggest first. A large block must start on a boundary equal to its size, and placing it first avoids stranded gaps that a small block would leave.',
  },
  {
    ask: 'A laptop is 10.9.8.150 with the mask 255.255.255.240. What is its network address?',
    replies: ['10.9.8.144', '10.9.8.128', '10.9.8.150', '10.9.8.160'],
    right: 0,
    why: 'The mask 240 makes a /28 with blocks of 16. The multiples of 16 around 150 are 144 and 160, and 150 falls in the block that starts at 144.',
  },
  {
    ask: 'A listening report shows 0.0.0.0:23 as LISTENING on an old office switch. What is the best response?',
    replies: ['Leave it: port 23 is for web pages', 'Block port 80 instead', 'Move Telnet to port 24', 'Turn off Telnet and use SSH, which is encrypted'],
    right: 3,
    why: 'Port 23 is Telnet, which sends passwords as readable text. SSH on port 22 does the same job with encryption. Closing a door you do not need is the cheapest security.',
  },
  {
    ask: 'You restart a user’s router and the user says it seems fine now. What should you do before closing the ticket?',
    replies: ['Close it, since the user is happy', 'Change one more setting to be safe', 'Repeat the test that originally failed, and ask the user to confirm', 'Wait a week and then close it'],
    right: 2,
    why: 'A fix you have not tested is a guess. Repeat the original failing test, get the user’s confirmation, and write down what was wrong and what fixed it.',
  },
  {
    ask: 'A fixed cable from a patch panel to a wall jack measures 96 meters, with a 3 meter patch cord at each end. What is the problem?',
    replies: ['Nothing: the fixed cable alone is under 100 meters', 'The fixed cable is over 90 meters and the whole channel is 102', 'It must be Cat5', 'Patch cords may not be used'],
    right: 1,
    why: 'The 100 meter limit is for the whole channel, but the fixed part may be at most 90 meters. Here the channel totals 102 meters, so the run is out of standard and may show errors.',
  },
  {
    ask: 'A switch has a 90 watt PoE budget. It will power 4 access points at 15 watts and 5 phones at 7 watts. What happens?',
    replies: ['The devices need 95 watts, 5 over budget, so some may not power up', 'It works with 10 watts spare', 'PoE has no budget', 'Only phones are affected, not the access points'],
    right: 0,
    why: '4 × 15 = 60 watts and 5 × 7 = 35 watts, a total of 95 watts. The budget is 90, so the switch cannot power everything. Choose a bigger switch or drop a device.',
  },
  {
    ask: 'You are about to replace a router that works, on a Saturday. Which belongs in your change plan?',
    replies: ['Change the Wi-Fi name only', 'Skip testing to save time', 'Do it during the office’s busiest hour', 'Back up the old settings and keep a way back, such as the old router'],
    right: 3,
    why: 'A backup and a way back let you recover fast if the change goes wrong. Choose a quiet time, and plan what you will test afterwards.',
  },
  {
    ask: 'An office lost internet for 33 minutes after a power blip. Which opening line is best in the report to the manager?',
    replies: ['Dave knocked the plug out again.', 'We had some problems this week.', 'The internet was down for 33 minutes after a power blip and is working again.', 'Technical details follow.'],
    right: 2,
    why: 'Outcome first: what happened, how long, and that it is fixed. A manager may read only the first line. Do not blame a person, and do not hide the news.',
  },
  {
    ask: 'In a home Wi-Fi project, which test plan lets you compare rooms fairly?',
    replies: ['Test each room once, whenever you walk past', 'Three runs per room at the same time of day with other downloads paused', 'Use the best run from each room', 'Test the far room at night and the near room in the morning'],
    right: 1,
    why: 'Same conditions and repeated runs mean that differences come from the rooms, not from the test. Best runs and mixed times hide the real picture.',
  },
  {
    ask: 'Before posting your home network report online as a portfolio piece, what must you remove?',
    replies: ['The Wi-Fi passphrase, router password, and MAC and public IP addresses', 'The measurements', 'The title and your name', 'The diagram of the rooms'],
    right: 0,
    why: 'Passphrases, passwords and addresses could be used against your network. Results and your story are what an employer wants to see, and they are safe to share.',
  },
];
