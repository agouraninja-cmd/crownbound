// Coppercrown, the Tech Campus — the College of Computing & Technology: the
// peak's newer majors. (tech.js holds Computer Science and Software
// Engineering, as they were before the Ten Peaks, in the hall `cs`.)
//
// Four halls, two classrooms each, every one a lab:
//   vault     the Slate Vault   Information Technology · Cybersecurity
//   lattice   the Lattice       Data Science · Artificial Intelligence
//   coil      the Coilworks     Electrical Engineering · Computer Engineering
//   foundry   the Foundry       Semiconductor Engineering (the clean room) ·
//                               Mechanical Engineering (the machine shop)
// Eight majors, 44 classes. Mechanical, Electrical, Computer and Semiconductor
// Engineering are engineering degrees taught here, so Ironhold's counselor
// lists them too (`also`), and their degrees begin on the shared foundations:
// the Commons' math and physics (commons-sciences.js) and Ironhold's ENGR core
// (engineering-a.js), named by id. `mechanical` is also what an old save's
// "engineering" major becomes (MAJOR_ALIASES, university.js).
//
// SHARED CLASSES whose home is this file — other peaks' degrees name them by
// id, so each keeps exactly this id, code and title (REGISTRY,
// scripts/catalogue-check.mjs):
//   it101 IT Fundamentals · it102 Networking · ds201 Data Analysis with Python ·
//   ai201 Intro to Artificial Intelligence · cpe201 Digital Logic ·
//   ee201 Circuits I · ee202 Electronics · ee203 Signals & Systems
// Because another peak's degree may hold one of these and little else of this
// file, what each NEEDS is kept to what any such degree is sure to have: five
// need nothing at all (DS 201 teaches its own Python, AI 201 is a survey), EE
// 201 needs Calculus I, EE 202 needs EE 201, and EE 203 needs Calculus II.
//
// Three fields beyond the catalogue's first format (the Ten Peaks' classrooms
// have things to walk up to, and people at them):
//   a class's  outline: ['…', '…', '…', '…']   the titles of its four lessons, in teaching
//              order (each ≤ 60 letters) — what its lesson writer is to write. No two classes
//              cover the same ground: where two meet, the later builds on the earlier
//              (IT 203 on CS 202's SQL; AI 302 and 304 go past CS 302; DS 301 past MATH 103).
//   a room's   exhibits: [{ name, text }]       things displayed in the room that a student can
//              walk up to and read about (name ≤ 28, lower-case, beginning "the "; text ≤ 260)
//   a room's   people: [{ name, title, woman, at, lines }]   who else is in the room: `at` is
//              the station they stand at (an index into `stations`), `lines` two or three
//              things they say when spoken to (each ≤ 140) — what they are doing, and why
//
// A minor here is the heart of its subject in five classes; wherever five
// allow it, each one's classes-to-take-first are in the minor too.
//
// The shape of a data file, and the rules every one keeps to, are written at
// the top of ../catalogue.js; `node scripts/catalogue-check.mjs tech-more`
// checks this file.

export const CAMPUS = 'tech';

export const HALLS = {
  vault: { name: 'the Slate Vault', short: 'the Vault', subject: 'Information Technology & Cybersecurity',
    tab: 'IT & Cybersecurity',
    look: 'Cut into the rock of the peak behind a round copper door like a strongbox’s: cool blue light spills from racks of humming slates inside, and bundles of cable run out along the cliff like vines.' },
  lattice: { name: 'the Lattice', short: 'the Lattice', subject: 'Artificial Intelligence & Data Science',
    tab: 'AI & Data Science',
    look: 'A dome of glass and copper over a thinking engine: tier on tier of crystal lattices that pulse with light as it works, cooled by a channel of mountain water and seen from every walkway on the peak.' },
  coil: { name: 'the Coilworks', short: 'the Coilworks', subject: 'Electrical & Computer Engineering',
    look: 'Brick and copper under a spark tower: a tall coil that throws harmless violet arcs at dusk, glass insulators along the roofline, and bright wires running down to the benches inside.' },
  foundry: { name: 'the Foundry', short: 'the Foundry', subject: 'Semiconductor & Mechanical Engineering',
    look: 'A long works in two halves: a machine shop with tall doors, turning belts and a brick chimney, and beside it a clean room glowing amber behind a wall of glass, white-suited figures moving inside.' },
};

// The classrooms and who teaches in each — all eight are labs. A room's first
// station is its demonstration table; the other two are named for what stands
// there, and a lesson's lab sends the student to one of them.
export const ROOMS = {
  // ---- the Slate Vault (one floor, cut into the rock) ----
  gebremariam: {
    name: 'the Rack Room',
    hall: 'vault',
    floor: 0,
    lab: 'servers',
    labNote: 'Rows of slate-racks blinking behind cage doors, a cold aisle and a warm one; a table with an opened slate and its parts laid out; a help desk counter where a technician takes tickets.',
    stations: ['the demonstration table', 'the slate-racks', 'the help desk'],
    teacher: { name: 'Professor Desta Gebremariam', short: 'Professor Gebremariam', woman: false, subject: 'Information Technology',
      about: 'Teaches IT from the first support call to servers, databases and the cloud. Started at a help desk and ended up running a hospital’s systems, where “down for an hour” was never allowed.',
      hello: 'I teach IT, from your first support call to the cloud. I started at a help desk and ran a hospital’s systems. Rule one: have a backup. Rule two: test it.' },
    exhibits: [
      { name: 'the ladder of storage', text: 'A punched card held 80 characters. A floppy disk held 1.44 megabytes — less than one phone photo. A memory card the size of a fingernail now holds a terabyte: about 700,000 of those floppies.' },
      { name: 'the 3-2-1 rule', text: 'Keep 3 copies of anything that matters, on 2 different kinds of storage, with 1 copy somewhere else. And a backup you have never tried to restore is only a hope — test it.' },
      { name: 'the chart of nines', text: '“Five nines” means a service is up 99.999 percent of the time: about five minutes of downtime in a whole year. “Three nines,” 99.9 percent, allows almost nine hours.' },
    ],
    people: [
      { name: 'Marisol', title: 'the help desk technician', woman: true, at: 2, lines: [
        'My first question is always: what changed? Most problems start right after something was installed, moved or updated.',
        'I write every fix into the ticket. The next person with this problem — probably me — will be glad I did.',
        'Yes, I really do ask if it’s plugged in. Kindly. You would be surprised how often that’s the answer.',
      ] },
      { name: 'Dev', title: 'the night administrator', woman: false, at: 1, lines: [
        'I’m patching these servers one at a time, so the service never goes down. Slow is smooth, and smooth is fast.',
        'Before I change anything, I take a backup and make sure I know how to undo it. That habit has saved my job twice.',
      ] },
    ],
  },
  brandvold: {
    name: 'the Watch Room',
    hall: 'vault',
    floor: 0,
    lab: 'network',
    labNote: 'A network bench of switches, routers and patch cables with blinking link lights; a watch wall of screens showing live traffic and alerts; a locked evidence cabinet; an analyst on shift watching the wall.',
    stations: ['the demonstration table', 'the network bench', 'the watch wall'],
    teacher: { name: 'Professor Ilse Brandvold', short: 'Professor Brandvold', woman: true, subject: 'Cybersecurity',
      about: 'Teaches networking and security: defense, ethical hacking, forensics and risk. Broke into banks for a living — with signed permission — and now locks her bicycle with three different locks.',
      hello: 'I teach networks and how to defend them. I used to break into banks for a living, with permission in writing. Yes, my bicycle has three locks.' },
    exhibits: [
      { name: 'the cipher wheel', text: 'A Caesar cipher shifts every letter the same number of places. With only 25 possible shifts, anyone can break it in minutes. A modern 256-bit key has more possible values than there are atoms in our galaxy.' },
      { name: 'the first worm', text: 'In 1988 a student’s program, the Morris worm, spread across the young internet and slowed thousands of computers to a crawl. It led to the first conviction under the U.S. Computer Fraud and Abuse Act, and to the first emergency response team.' },
      { name: 'the password board', text: 'Eight lower-case letters make about 200 billion possible passwords: minutes of work for a cracking machine. Four random words make thousands of times more, and are easier to remember. Length beats cleverness.' },
    ],
    people: [
      { name: 'Zeke', title: 'the analyst on watch', woman: false, at: 2, lines: [
        'Most of these alerts are noise. The skill is spotting the one that isn’t — like a login at 3 a.m. from somewhere we have no staff.',
        'When a machine is infected I cut it off from the network, but I don’t switch it off. What’s in its memory is evidence.',
        'I write down the time of everything I do. In an investigation, my own notes are evidence too.',
      ] },
      { name: 'Anneke', title: 'the penetration tester', woman: true, at: 1, lines: [
        'I’m scanning this practice network for open doors. I have permission in writing. Without it, this would be a crime.',
        'Nine times in ten I get in through an old password or a missed update. It isn’t movie hacking. It’s housekeeping nobody did.',
      ] },
    ],
  },

  // ---- the Lattice (data downstairs, the engine under the dome) ----
  kahananui: {
    name: 'the Chart Room',
    hall: 'lattice',
    floor: 0,
    lab: 'data',
    labNote: 'A round room walled with great charts, one a scatter plot of brass pins from floor to ceiling; a long notebook slate where code runs a line at a time; an analyst pinning up a chart and a student at the slate.',
    stations: ['the demonstration table', 'the notebook slate', 'the chart wall'],
    teacher: { name: 'Professor Leilani Kahananui', short: 'Professor Kahananui', woman: true, subject: 'Data Science',
      about: 'Teaches data analysis, visualization, statistical modeling, data engineering and the capstone. As a girl she logged every catch of her family’s fishing boat in a notebook, and has looked for patterns ever since.',
      hello: 'I teach how to get answers out of data. As a girl I logged every fish my family’s boat caught. I still have the notebooks, and I still chart everything.' },
    exhibits: [
      { name: 'the cholera map', text: 'In 1854 Dr. John Snow marked each cholera death in one London neighborhood on a map. The marks crowded around a single water pump on Broad Street. The pump’s handle was taken off — and a map became evidence.' },
      { name: 'the rose diagram', text: 'Florence Nightingale drew this chart in 1858 to show that far more soldiers in the Crimean War died of preventable disease than of wounds. It helped win reforms in army hospitals. A good chart can change policy.' },
      { name: 'the four look-alikes', text: 'These four sets of numbers share the same averages, the same spread and the same trend line. Plotted, one is a line, one a curve, and two hinge on a single odd point. Francis Anscombe made them in 1973 to say: always plot your data.' },
    ],
    people: [
      { name: 'Odalys', title: 'the data analyst', woman: true, at: 2, lines: [
        'I’m redrawing this chart for the third time. If it takes you more than a few seconds to see the point, I’m not done.',
        'Most of my week is cleaning: dates in five formats, one city spelled three ways. The clever math is the easy part.',
        'Before I believe a surprising number, I check how it was counted. Usually the surprise is a mistake in the data.',
      ] },
      { name: 'Kofi', title: 'the first-year student', woman: false, at: 1, lines: [
        'I run one line at a time and look at what comes back. When something breaks, I know exactly which line did it.',
        'My first table had 40,000 rows. I looked at the first five and the last five before I did anything else. Always look.',
      ] },
    ],
  },
  vaidyanathan: {
    name: 'the Thinking Engine',
    hall: 'lattice',
    floor: 1,
    lab: 'ai',
    labNote: 'Under the dome, tiers of crystal lattices light up layer by layer as the engine thinks; a training bench with dials for a model’s settings and two curves drawn live; an engineer watching them fall.',
    stations: ['the demonstration table', 'the training bench', 'the crystal lattice'],
    teacher: { name: 'Professor Ishaan Vaidyanathan', short: 'Professor Vaidyanathan', woman: false, subject: 'Artificial Intelligence',
      about: 'Teaches artificial intelligence, from the first ideas to machine learning, deep networks, language models, safety and products. Studied philosophy before engineering, and still asks what it means for a machine to “know” a thing.',
      hello: 'I teach AI: how machines learn, and how to build with them safely. I studied philosophy first, so expect one question often: how do we know it’s right?' },
    exhibits: [
      { name: 'the perceptron', text: 'In 1958 Frank Rosenblatt showed the Perceptron, a machine that learned to tell shapes apart by turning its own dials after every mistake. It could learn only simple patterns — but stacked in many layers, the same idea runs today’s AI.' },
      { name: 'the two game boards', text: 'In 1997 the chess computer Deep Blue beat champion Garry Kasparov by searching 200 million positions a second. Go has too many positions to search; in 2016 AlphaGo beat Lee Sedol by learning from games, millions of them against itself.' },
      { name: 'the attention paper', text: '“Attention Is All You Need,” a 2017 paper by eight researchers at Google, described the transformer: a network that weighs every word against every other word. It is the T in GPT, and the design behind modern language models.' },
    ],
    people: [
      { name: 'Tavita', title: 'the research engineer', woman: false, at: 1, lines: [
        'See that curve falling? That’s the model’s error on its training data. I’m watching the other one — data it has never seen.',
        'When the two curves pull apart, the model has stopped learning and started memorizing. That’s when I stop the training.',
        'I spend more time checking the data than tuning the model. Garbage in, garbage out is still the first law.',
      ] },
      { name: 'Linh', title: 'the evaluator', woman: true, at: 2, lines: [
        'I’m asking the model 500 questions I already know the answers to. You can’t improve what you don’t measure.',
        'It got this one wrong and sounded completely sure. That’s why a person checks anything that matters.',
      ] },
    ],
  },

  // ---- the Coilworks (the benches under the spark tower, the logic loft above) ----
  oyelaran: {
    name: 'the Spark Room',
    hall: 'coil',
    floor: 0,
    lab: 'circuits',
    labNote: 'Long benches of breadboards, brass meters, oscilloscopes glowing green and power supplies; the foot of the spark tower rises through the middle of the room; an assistant soldering, and a keeper at the tower.',
    stations: ['the demonstration table', 'the circuit bench', 'the spark tower'],
    teacher: { name: 'Professor Folake Oyelaran', short: 'Professor Oyelaran', woman: true, subject: 'Electrical Engineering',
      about: 'Teaches circuits, electronics, signals, fields, power and control. Kept a city’s lights on as a power engineer for fifteen years, and still counts the seconds between lightning and thunder.',
      hello: 'I teach circuits, signals and power. I kept a city’s lights on for fifteen years, and I still count the seconds between lightning and thunder.' },
    exhibits: [
      { name: 'the resistor color code', text: 'Resistors are too small to print numbers on, so colored bands give the value: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9. Two bands are digits; the third says how many zeros follow.' },
      { name: 'the voltaic pile', text: 'In 1800 Alessandro Volta stacked discs of zinc and copper between cloth soaked in salt water and got the first steady electric current. The volt is named for him, and every battery since is a descendant of this stack.' },
      { name: 'the first transistor', text: 'A copy of the first transistor, made at Bell Labs in 1947 from a sliver of germanium, a plastic wedge and a strip of gold foil. It did the work of a hot, fragile vacuum tube. A modern chip holds billions of its descendants.' },
    ],
    people: [
      { name: 'Imani', title: 'the lab assistant', woman: true, at: 1, lines: [
        'I’m soldering a header onto this board. Heat the pad and the pin together, then feed in the solder. A good joint is shiny and cone-shaped.',
        'Before I power anything up, I check it with the meter. A meter is cheaper than a burned chip.',
        'Set the dial before you touch the probes. Half the wrong readings in this room are a meter on the wrong setting.',
      ] },
      { name: 'Teodor', title: 'the tower keeper', woman: false, at: 2, lines: [
        'The grid uses alternating current because a transformer can raise its voltage, and high voltage loses far less power over long lines.',
        'Near high voltage I keep one hand in my pocket. Current that crosses your chest is the kind that stops a heart.',
        'Those sparks are hundreds of thousands of volts at very little current, and I still don’t touch them. Respect is how you get old in this trade.',
      ] },
    ],
  },
  wieczorek: {
    name: 'the Logic Loft',
    hall: 'coil',
    floor: 1,
    lab: 'logic',
    labNote: 'Benches of logic trainers with rows of switches and lamps, FPGA boards and microcontroller kits; one wall is a glass processor whose registers light up a step at a time; a student debugs a small robot cart.',
    stations: ['the demonstration table', 'the logic bench', 'the glass processor'],
    teacher: { name: 'Professor Tomasz Wieczorek', short: 'Professor Wieczorek', woman: false, subject: 'Computer Engineering',
      about: 'Teaches digital logic, hardware design, computer architecture, embedded systems and operating systems. Soldered his first computer together from a kit at twelve; it sits on his desk, and it still boots.',
      hello: 'I teach how computers are built, from logic gates up to operating systems. My first computer was a kit I soldered at twelve. It still boots.' },
    exhibits: [
      { name: 'the moth in the logbook', text: 'In 1947 operators of the Harvard Mark II computer found a moth jammed in a relay and taped it into the logbook: “First actual case of bug being found.” Engineers already called faults bugs — the moth made the joke famous.' },
      { name: 'the woven memory', text: 'Before memory chips, memory was threaded by hand: each tiny iron ring on these wires holds one bit as a direction of magnetism. The computer that guided Apollo to the Moon ran on memory like this.' },
      { name: 'the first microprocessor', text: 'The Intel 4004 of 1971 put a whole processor on one chip for the first time: 2,300 transistors, built for a desk calculator. A phone chip today holds more than ten billion.' },
    ],
    people: [
      { name: 'Dalia', title: 'the embedded student', woman: true, at: 1, lines: [
        'My cart drives in circles. The code looks right, so now I’m checking the wiring. With hardware, the bug can be a loose wire.',
        'I always blink one light first. If it blinks, the board, the cable and the tools all work. Then I add the hard part.',
        'This chip has less memory than one photo on your phone. You learn to count every byte.',
      ] },
      { name: 'Henryk', title: 'the engine operator', woman: false, at: 2, lines: [
        'Each pull of this lever is one tick of the clock. Fetch an instruction, decode it, carry it out — your laptop does that billions of times a second.',
        'Watch that row of lamps: the program counter. It only says which instruction comes next. That is all “running a program” is.',
      ] },
    ],
  },

  // ---- the Foundry (the clean room and the machine shop, side by side) ----
  verhoeven: {
    name: 'the Clean Room',
    hall: 'foundry',
    floor: 0,
    lab: 'cleanroom',
    labNote: 'A clean room behind a wall of glass, lit amber: a gowning bench at the airlock, a spin coater, a mask aligner and a furnace tube in the lithography bay, a probe station, and two workers in white bunny suits.',
    stations: ['the demonstration table', 'the lithography bay', 'the probe station'],
    teacher: { name: 'Professor Maarten Verhoeven', short: 'Professor Verhoeven', woman: false, subject: 'Semiconductor Engineering',
      about: 'Teaches how chips are made, from the physics of silicon to packaging and test. Worked the night shift in chip plants for twenty years, and can still get into a clean-room suit in ninety seconds.',
      hello: 'I teach how chips are made. I spent twenty years on the night shift in chip plants, and I can still suit up in ninety seconds. Soon you will, too.' },
    exhibits: [
      { name: 'the silicon ingot', text: 'This gray cylinder is a single crystal of silicon, pulled slowly out of a melt at about 1,400 °C. It is 99.9999999 percent pure. Sliced thin and polished, it becomes the wafers that chips are built on.' },
      { name: 'the dust chart', text: 'Ordinary room air holds about a million dust specks in every cubic foot. A Class 100 clean room allows no more than 100 of half a micron or larger — and one speck that size is wider than ten of a modern chip’s wires laid side by side.' },
      { name: 'the amber lamps', text: 'The light in the lithography bay is yellow on purpose. Photoresist, the coating that patterns a chip, reacts to blue and ultraviolet light, so those colors are filtered out — like the red lamp in a photographer’s darkroom.' },
    ],
    people: [
      { name: 'Mireille', title: 'the process technician', woman: true, at: 1, lines: [
        'I’m spinning photoresist onto this wafer. At 3,000 turns a minute it spreads into an even film about a micron thick.',
        'Hood, suit, boots, gloves. The suit isn’t there to protect me — it protects the wafer from me. People are the dirtiest thing in here.',
        'One wafer goes through hundreds of steps over two or three months. Drop it on the last day and you have lost all of them.',
      ] },
      { name: 'Jun-ho', title: 'the test engineer', woman: false, at: 2, lines: [
        'Each needle lands on a pad thinner than a hair. I’m sorting the good dies from the bad before anyone pays to package them.',
        'Yield is the number that runs this business: good chips out of all the chips on the wafer. One point of yield can be worth millions.',
      ] },
    ],
  },
  demirtas: {
    name: 'the Machine Shop',
    hall: 'foundry',
    floor: 0,
    lab: 'workshop',
    labNote: 'A machine shop of belts and brass: a lathe, a milling machine, a drill press and a 3D printer along one wall, a test bench that pulls steel bars until they snap, and a machinist in safety glasses at the lathe.',
    stations: ['the demonstration table', 'the lathe', 'the test bench'],
    teacher: { name: 'Professor Aylin Demirtas', short: 'Professor Demirtas', woman: true, subject: 'Mechanical Engineering',
      about: 'Teaches machine design, heat transfer, manufacturing, mechatronics and the capstone. Grew up sweeping the floor of her father’s machine shop, and keeps his micrometer in her coat pocket.',
      hello: 'I teach how machines are designed and made. I grew up sweeping my father’s machine shop — that is his micrometer in my pocket. We measure everything.' },
    exhibits: [
      { name: 'the gear wall', text: 'Spur gears are simple and noisy. Helical teeth mesh gradually and run quiet. Bevel gears turn a corner. A worm gear trades a lot of speed for a lot of force, and most cannot be driven backward.' },
      { name: 'the stress-strain curve', text: 'Pull on a steel bar and at first it stretches like a spring. Past the yield point it stays bent; then it necks and snaps. This one curve gives a designer a metal’s stiffness, its yield strength and its ultimate strength.' },
      { name: 'the broken axle', text: 'This axle did not snap from one great load. A tiny crack grew a little with every turn; the ripples on the break are its growth rings. Most machine parts that fail in service fail by fatigue, like this.' },
    ],
    people: [
      { name: 'Hollis', title: 'the machinist', woman: false, at: 1, lines: [
        'I’m turning this shaft to within a thousandth of an inch. Measure twice, cut once — metal doesn’t grow back.',
        'Sleeves up, hair tied, no gloves near a spinning chuck. The lathe doesn’t care how clever you are.',
        'A tight tolerance costs money. Good designers ask for exactly what the part needs, and not one bit more.',
      ] },
      { name: 'Priyanka', title: 'the capstone student', woman: true, at: 2, lines: [
        'We’re pulling our bracket until it breaks. The math said 900 pounds. If it lets go early, the math missed something.',
        'Our first design had twelve parts. This one has five. Every part you remove is a part that can’t fail.',
      ] },
    ],
  },
};

export const CLASSES = [
  // ---- Information Technology: the work of keeping computers running (IT 102 is taught next door, at the network bench) ----
  {
    id: 'it101', code: 'IT 101', title: 'IT Fundamentals', level: 'basic', room: 'gebremariam', needs: [],
    blurb: 'How computers really work, for the people who fix and run them: the parts inside the case, operating systems, software and updates, and a method for troubleshooting anything.',
    learn: ['Name the parts of a computer and what each one does', 'Install and set up an operating system', 'Manage files, software and updates', 'Troubleshoot a problem step by step'],
    world: 'This is the ground floor of every IT career and the heart of the CompTIA A+ exam. It also makes you the person your family calls.',
    outline: ['Inside the Case: Processor, Memory, Storage and Ports', 'Operating Systems: Windows, macOS and Linux', 'Software, Updates and Keeping a Machine Healthy', 'Troubleshooting: A Method That Works on Anything'],
  },
  {
    id: 'it102', code: 'IT 102', title: 'Networking', level: 'basic', room: 'brandvold', needs: [],
    blurb: 'How computers find and talk to each other: cables and Wi-Fi, switches and routers, IP addresses, and the quiet services — DNS and DHCP — that make a network just work.',
    learn: ['Explain how data crosses a network in packets and layers', 'Plan IP addresses and subnets for a small office', 'Set up a switch, a router and Wi-Fi', 'Find a network fault with ping, traceroute and nslookup'],
    world: 'Nothing in IT works without the network. This is the ground the CompTIA Network+ exam covers, and the base of every cloud and security job.',
    outline: ['Packets and Layers: How Data Crosses a Network', 'IP Addresses, Subnets and Routers', 'Switches, Wi-Fi, DNS and DHCP', 'Finding the Fault: ping, traceroute and nslookup'],
  },
  {
    id: 'it103', code: 'IT 103', title: 'Help Desk & User Support', level: 'basic', room: 'gebremariam', needs: ['it101'],
    blurb: 'The first job in IT, done well: taking a ticket, asking the right questions, fixing the common problems, writing the fix down, and keeping a frustrated person calm.',
    learn: ['Run a support call from hello to solved', 'Work a ticket queue by priority and deadline', 'Fix the most common user problems quickly', 'Write a knowledge-base article someone else can follow'],
    world: 'Most IT careers start at a help desk. People who solve problems kindly and write down how they did it get promoted out of it fast.',
    outline: ['The Support Call: Listen, Ask, Confirm', 'Tickets, Priorities and Service Levels', 'The Usual Suspects: Passwords, Printers, Email, Wi-Fi', 'Writing It Down: Knowledge Bases and Escalation'],
  },
  {
    id: 'it201', code: 'IT 201', title: 'Systems Administration', level: 'intermediate', room: 'gebremariam', needs: ['it101', 'it102'],
    blurb: 'Running the computers everyone else depends on: accounts and permissions, Windows and Linux servers and the services on them, updates, and backups you have actually tested.',
    learn: ['Create users and groups and set their permissions', 'Run a Linux server from the command line', 'Manage a whole organization’s logins with a directory', 'Patch, monitor and back up a server — and restore it'],
    world: 'Every organization with more than a few computers needs someone doing this. Systems administrators keep the email, the files and the logins working.',
    outline: ['Users, Groups and Permissions', 'Running a Linux Server from the Command Line', 'Directories: One Login for a Whole Organization', 'Patching, Monitoring and Backups That Restore'],
  },
  {
    id: 'it202', code: 'IT 202', title: 'Scripting & Automation', level: 'intermediate', room: 'gebremariam', needs: ['cs101', 'it201'],
    blurb: 'Never do the same task by hand twice. Write Bash and PowerShell scripts that create accounts, move files, check on servers, and run by themselves on a schedule.',
    learn: ['Write a Bash script with variables, loops and tests', 'Write a PowerShell script that passes objects down a pipeline', 'Schedule a script and log what it did', 'Automate a real task from start to finish'],
    world: 'An administrator who can script does in a minute what takes others a day. It is the skill that moves people from the help desk to engineering.',
    outline: ['Bash: Your First Script', 'PowerShell: Objects in the Pipeline', 'Scheduling, Logging and Handling Errors', 'Automating a Real Job: Accounts from a Spreadsheet'],
  },
  {
    id: 'it203', code: 'IT 203', title: 'Database Administration', level: 'intermediate', room: 'gebremariam', needs: ['cs202', 'it201'],
    blurb: 'Keeping an organization’s data safe, fast and there when needed: running a database server, deciding who may see what, backing up and restoring, and finding out why a query is slow.',
    learn: ['Install and configure a database server', 'Give each user only the access the job needs', 'Back up a database and restore it to a point in time', 'Find a slow query and fix it with an index'],
    world: 'Every business runs on a database: customers, orders, payroll. The person who keeps it running and recoverable is one of the most trusted people in IT.',
    outline: ['Installing and Running a Database Server', 'Users, Roles and Least Privilege', 'Backups, Restores and Point-in-Time Recovery', 'Indexes and Finding the Slow Query'],
  },
  {
    id: 'it301', code: 'IT 301', title: 'Cloud Computing', level: 'advanced', room: 'gebremariam', needs: ['it102', 'it201'],
    blurb: 'Renting computers instead of buying them: virtual machines, storage and networks from a cloud provider, who is allowed to do what, what it costs, and building it all from a file.',
    learn: ['Launch and secure a virtual server in the cloud', 'Choose the right storage, database and compute service', 'Control access with identities, roles and policies', 'Estimate a monthly bill and define infrastructure as code'],
    world: 'Most new systems are built on AWS, Azure or Google Cloud. Cloud skills, and the certificates that prove them, are among the most asked-for in IT.',
    outline: ['What the Cloud Is: Regions, Virtual Machines, Storage', 'Cloud Networks and the Shared Responsibility Model', 'Identity and Access: Roles, Policies, Least Privilege', 'Cost, Scaling and Infrastructure as Code'],
  },

  // ---- Cybersecurity: how attacks work, how to stop them, and what to do when one gets through ----
  {
    id: 'cyb201', code: 'CYB 201', title: 'Cybersecurity Fundamentals', level: 'intermediate', room: 'brandvold', needs: ['it102'],
    blurb: 'How attacks happen and how defenders stop them: what security is protecting, the tricks attackers play on people and machines, proving who you are, and encryption in plain words.',
    learn: ['Weigh a risk by confidentiality, integrity and availability', 'Spot phishing and the common kinds of malware', 'Set up strong sign-in: a password manager and MFA', 'Explain hashing, encryption and certificates'],
    world: 'This is the ground the CompTIA Security+ exam covers, the usual first certificate for a security job. It will also keep your own accounts from being stolen.',
    outline: ['Thinking Like a Defender: The CIA Triad and Risk', 'How Attacks Start: Phishing, Passwords and Malware', 'Proving Who You Are: Authentication and Access', 'Encryption in Plain Words: Hashes, Keys, Certificates'],
  },
  {
    id: 'cyb202', code: 'CYB 202', title: 'Network Security', level: 'intermediate', room: 'brandvold', needs: ['it102', 'cyb201'],
    blurb: 'Defending the network itself: reading traffic packet by packet, walling parts of it off with firewalls, protecting data on the move, and catching the intruder who gets in anyway.',
    learn: ['Capture and read network traffic with Wireshark', 'Write firewall rules and split a network into segments', 'Explain how TLS and a VPN protect data in transit', 'Read intrusion alerts and logs, and tell noise from trouble'],
    world: 'This is the daily work of a security operations center. Analysts have these tools open all day.',
    outline: ['Reading Packets with Wireshark', 'Firewalls, Segments and the DMZ', 'Protecting Data in Transit: TLS, VPNs and Wi-Fi', 'Catching Intruders: IDS, Logs and Zero Trust'],
  },
  {
    id: 'cyb301', code: 'CYB 301', title: 'Ethical Hacking & Penetration Testing', level: 'advanced', room: 'brandvold', needs: ['cyb202'],
    blurb: 'Attack a system to make it safer — legally, with permission in writing. Plan a test, map the target, find and prove its weak points, and write a report the owner can act on.',
    learn: ['Scope a test and get it authorized in writing', 'Map a network and find its open services', 'Find and prove common web flaws: injection, broken access', 'Write a findings report with fixes ranked by risk'],
    world: 'Companies pay penetration testers to find the holes before criminals do. Without permission the very same acts are crimes, which is where this class begins.',
    outline: ['Permission First: Scope, Law and Rules of Engagement', 'Reconnaissance and Scanning: Finding the Open Doors', 'Web App Attacks: Injection and Broken Access Control', 'Passwords, Privilege and the Pentest Report'],
  },
  {
    id: 'cyb302', code: 'CYB 302', title: 'Digital Forensics & Incident Response', level: 'advanced', room: 'brandvold', needs: ['cyb201'],
    blurb: 'What to do when the alarm is real: contain the attack, preserve the evidence, work out exactly what happened from disks and logs, recover, and report it.',
    learn: ['Run the incident response steps in order, under pressure', 'Image a drive and keep a chain of custody', 'Build a timeline of an attack from logs', 'Write an incident report and the lessons learned'],
    world: 'Every organization gets hit sooner or later. The ones with trained responders recover in days, not months — and the same skills serve police and law firms.',
    outline: ['The Incident Response Lifecycle', 'Evidence: Imaging a Drive and Chain of Custody', 'Reading the Logs: Building a Timeline', 'Contain, Recover and Write the Report'],
  },
  {
    id: 'cyb303', code: 'CYB 303', title: 'Security Risk, Governance & Compliance', level: 'advanced', room: 'brandvold', needs: ['cyb201'],
    blurb: 'The management side of security: deciding which risks matter most, building a program on a standard framework, meeting the laws and standards that protect people’s data, and passing an audit.',
    learn: ['Score risks and keep a risk register', 'Map a security program to the NIST Cybersecurity Framework', 'Say what HIPAA, PCI DSS and GDPR each require', 'Write a clear security policy and get ready for an audit'],
    world: 'Half of security work is not technical. It is deciding what to protect first, and proving to customers and regulators that you did.',
    outline: ['Measuring Risk: Likelihood, Impact and a Risk Register', 'Frameworks: NIST CSF, CIS Controls and ISO 27001', 'The Rules: HIPAA, PCI DSS, GDPR and Breach Notices', 'Policies, Audits and Building a Security Program'],
  },

  // ---- Data Science: from a messy table to an answer people can act on ----
  {
    id: 'ds201', code: 'DS 201', title: 'Data Analysis with Python', level: 'intermediate', room: 'kahananui', needs: [],
    blurb: 'Answer real questions with real data. Learn enough Python to load a table, clean it, summarize it and chart it with pandas. No programming is needed to start.',
    learn: ['Write and run Python in a notebook', 'Load a table and find what is wrong with it', 'Filter, group and summarize with pandas', 'Draw a chart that answers a question'],
    world: 'Python and pandas are the everyday tools of analysts in business, science, sports and government. A spreadsheet stops at about a million rows; this does not.',
    outline: ['Python in a Notebook: Values, Lists and Tables', 'Loading a Table and Cleaning What Is Wrong with It', 'Asking Questions: Filter, Group and Summarize', 'First Charts and an Honest Conclusion'],
  },
  {
    id: 'ds202', code: 'DS 202', title: 'Data Visualization & Storytelling', level: 'intermediate', room: 'kahananui', needs: ['ds201'],
    blurb: 'Charts that tell the truth and get read. Pick the right chart for the question, strip out the clutter, avoid the tricks that mislead, and present a finding to people who must decide.',
    learn: ['Choose the right chart for the question', 'Redesign a cluttered chart so the point is obvious', 'Spot a misleading chart, and never make one', 'Build a dashboard and present one clear finding'],
    world: 'An analysis nobody understands changes nothing. People who can show data clearly get their work in front of the people who decide.',
    outline: ['The Right Chart for the Question', 'Decluttering: Color, Labels and Where the Eye Goes', 'Charts That Mislead: Axes, Scales and Cherry-Picking', 'Dashboards and Telling the Story'],
  },
  {
    id: 'ds301', code: 'DS 301', title: 'Statistical Modeling & Inference', level: 'advanced', room: 'kahananui', needs: ['ds201', 'math103'],
    blurb: 'From a sample to a conclusion you can defend: how sure you can be of an estimate, experiments that compare two versions fairly, and regression models that measure how one thing moves with another.',
    learn: ['Put honest error bars on an estimate', 'Design and read an A/B test', 'Fit and interpret a linear regression', 'Model a yes-or-no outcome, and tell correlation from cause'],
    world: 'This is how a company decides whether the new design really sold more, and how a study decides whether a treatment worked.',
    outline: ['Uncertainty by Simulation: The Bootstrap', 'A/B Tests: Designing and Reading an Experiment', 'Linear Regression: Fitting and Reading a Model', 'Logistic Regression, Confounding and Causation'],
  },
  {
    id: 'ds302', code: 'DS 302', title: 'Big Data & Data Engineering', level: 'advanced', room: 'kahananui', needs: ['ds201', 'cs202'],
    blurb: 'Getting data from where it is made to where it can be used: pipelines that extract, clean and load it, warehouses that hold it, and tools that spread a big job across many machines.',
    learn: ['Design a pipeline that extracts, transforms and loads data', 'Model a warehouse with fact and dimension tables', 'Explain how Spark splits one job across many machines', 'Schedule a pipeline and test the quality of its data'],
    world: 'Analysts and AI models are only as good as the data that reaches them. Data engineers build that plumbing, and are hired as fast as data scientists.',
    outline: ['Pipelines: Extract, Transform, Load', 'Warehouses: Facts, Dimensions and Star Schemas', 'Big Data: Splitting Work Across Many Machines', 'Scheduling, Data Quality and Trust'],
  },
  {
    id: 'ds303', code: 'DS 303', title: 'Capstone: A Data Science Project', level: 'advanced', room: 'kahananui', needs: ['ds202', 'ds301'],
    blurb: 'One project from start to finish, on data you choose: frame a question worth answering, get and clean the data, analyze and model it, handle it responsibly, and present what you found.',
    learn: ['Frame a question that data can actually answer', 'Handle people’s data responsibly: privacy and consent', 'Make an analysis that someone else can rerun', 'Publish a report and present the finding in five minutes'],
    world: 'A finished, public project is what gets a data job. Employers ask to see one far more often than they ask about grades.',
    outline: ['Framing the Question and Finding the Data', 'Handling Data Responsibly: Privacy and Consent', 'Reproducible Work: Notebooks, Versions and Checks', 'The Report and the Five-Minute Presentation'],
  },

  // ---- Artificial Intelligence: how machines learn, and how to build with them well ----
  {
    id: 'ai201', code: 'AI 201', title: 'Intro to Artificial Intelligence', level: 'intermediate', room: 'vaidyanathan', needs: [],
    blurb: 'What AI is and how it works, without the hype: machines that search for a good move, machines that learn from examples, and the neural networks and language models behind today’s tools.',
    learn: ['Tell rule-based AI, machine learning and generative AI apart', 'Explain how a program searches for a good move or route', 'Train and test a simple model by hand', 'Judge what an AI system can and cannot be trusted to do'],
    world: 'AI is being built into every kind of job. This class lets you use it with clear eyes, and it is the first step toward building it.',
    outline: ['What Counts as AI: Rules, Learning and Generation', 'Search: How a Machine Plans Its Moves', 'Learning from Examples: Training and Testing', 'Neural Networks and the Limits of Today’s AI'],
  },
  {
    id: 'ai202', code: 'AI 202', title: 'Machine Learning', level: 'intermediate', room: 'vaidyanathan', needs: ['ds201', 'math103'],
    blurb: 'Teach a computer from data instead of rules. Train models that predict a number or a category, measure them honestly on data they have never seen, and find groups nobody labeled.',
    learn: ['Train a model with scikit-learn and explain how it learned', 'Measure a classifier with accuracy, precision and recall', 'Spot overfitting and fix it', 'Use decision trees, random forests and clustering'],
    world: 'Spam filters, credit scores, price estimates and medical screening tools are machine learning models like the ones you train here.',
    outline: ['How a Model Learns: Loss and Gradient Descent', 'Classifiers and Honest Scores: Precision and Recall', 'Overfitting, Validation and Choosing a Model', 'Trees, Forests and Clustering'],
  },
  {
    id: 'ai301', code: 'AI 301', title: 'Deep Learning', level: 'advanced', room: 'vaidyanathan', needs: ['ai202', 'math204'],
    blurb: 'Neural networks with many layers, and how they learn: neurons and backpropagation, networks that see images, networks that read sequences, and the practical craft of training one.',
    learn: ['Build and train a neural network in PyTorch', 'Explain backpropagation in plain words', 'Train a convolutional network to recognize images', 'Start from a pretrained model and fine-tune it'],
    world: 'Image recognition, speech-to-text, translation and self-driving research all run on deep networks, and PyTorch is the tool most labs build them with.',
    outline: ['Neurons, Layers and Backpropagation', 'Training in Practice: Batches, Learning Rates, GPUs', 'Convolutional Networks: Teaching a Machine to See', 'Sequence Models and Transfer Learning'],
  },
  {
    id: 'ai302', code: 'AI 302', title: 'Language Models & Prompting', level: 'advanced', room: 'vaidyanathan', needs: ['ai202'],
    blurb: 'How large language models work, and how to get reliable work out of them: tokens and embeddings, attention, how a model is trained and tuned, and prompting as an engineering skill.',
    learn: ['Explain tokens, embeddings and attention in plain words', 'Say how training, fine-tuning and sampling shape an answer', 'Write prompts with examples and step-by-step reasoning, and test them', 'Ground a model in your own documents with retrieval'],
    world: 'Language models are now a tool in almost every office job. Knowing how they work lets you trust them where they are strong and catch them where they are not.',
    outline: ['Tokens and Embeddings: Meaning as Numbers', 'Attention and the Transformer', 'How Models Are Trained, Tuned and Sampled', 'Prompt Engineering, Retrieval and Testing Prompts'],
  },
  {
    id: 'ai303', code: 'AI 303', title: 'AI Ethics & Safety', level: 'advanced', room: 'vaidyanathan', needs: ['ai201'],
    blurb: 'What can go wrong when machines make decisions, and how to prevent it: biased data, privacy, models nobody can explain, misuse, and the laws and safety practices now taking shape.',
    learn: ['Find and measure bias in a dataset and a model', 'Weigh privacy, consent and copyright in training data', 'Stress-test a model for misuse before release (red teaming)', 'Apply the NIST AI Risk Management Framework to a project'],
    world: 'Employers, regulators and customers now ask how an AI system was tested and who answers for it. Every AI team needs people who can say.',
    outline: ['Bias and Fairness: When the Data Is the Problem', 'Privacy, Consent and Who Owns the Training Data', 'Safety: Misuse, Red Teaming and Guardrails', 'Rules and Responsibility: Laws, Standards, Audits'],
  },
  {
    id: 'ai304', code: 'AI 304', title: 'Building AI Products', level: 'advanced', room: 'vaidyanathan', needs: ['ai302'],
    blurb: 'Turn a model into something people can rely on: choose a problem AI is actually good for, measure quality with evaluations, design for the times it is wrong, and watch cost and behavior after launch.',
    learn: ['Decide whether a problem needs AI at all', 'Build an evaluation set and track quality with it', 'Design so that a person can catch and correct mistakes', 'Estimate cost and speed, and monitor a live AI feature'],
    world: 'Most AI projects die between the demo and the product. The people who can carry one across that gap are the ones companies are hiring.',
    outline: ['Choosing a Problem AI Is Actually Good For', 'Evals: Measuring Quality Before You Ship', 'Designing for Mistakes: People in the Loop', 'Launch: Cost, Speed, Monitoring and Feedback'],
  },

  // ---- Computer Engineering: where hardware meets software ----
  {
    id: 'cpe201', code: 'CPE 201', title: 'Digital Logic', level: 'intermediate', room: 'wieczorek', needs: [],
    blurb: 'How a computer is built out of ones and zeros: binary numbers, logic gates, circuits that add and choose, and flip-flops that remember.',
    learn: ['Count and add in binary and hexadecimal', 'Build any truth table out of AND, OR and NOT gates', 'Simplify logic with Boolean algebra and Karnaugh maps', 'Design a counter from flip-flops'],
    world: 'Every processor, memory chip and phone is made of these gates. Understanding them takes the mystery out of what a computer is.',
    outline: ['Binary, Hexadecimal and Logic Gates', 'Boolean Algebra and Karnaugh Maps', 'Building Blocks: Adders, Multiplexers and Decoders', 'Memory: Flip-Flops, Counters and State Machines'],
  },
  {
    id: 'cpe202', code: 'CPE 202', title: 'Digital Design with Verilog & FPGAs', level: 'intermediate', room: 'wieczorek', needs: ['cpe201'],
    blurb: 'Describe hardware in code. Write Verilog, prove it works in simulation, and load your design onto an FPGA — a chip you can rewire as often as you like.',
    learn: ['Write combinational and clocked logic in Verilog', 'Prove a design works with a testbench and waveforms', 'Design a state machine that meets its timing', 'Run your own design on an FPGA board'],
    world: 'Chips are designed this way, and FPGAs run inside network gear, medical scanners and satellites. Verilog is a skill job postings ask for by name.',
    outline: ['Hardware in Code: Your First Verilog Module', 'Testbenches: Simulating Before You Build', 'Clocks, Registers and Sequential Logic', 'State Machines and Timing on a Real FPGA'],
  },
  {
    id: 'cpe301', code: 'CPE 301', title: 'Computer Architecture', level: 'advanced', room: 'wieczorek', needs: ['cpe201', 'cs101'],
    blurb: 'What happens inside a processor: the machine instructions your code becomes, the datapath that carries them out, pipelining to run them faster, and the caches that keep it fed.',
    learn: ['Read and write simple RISC-V assembly', 'Trace one instruction through a processor’s datapath', 'Explain pipelining and what can stall it', 'Predict how a cache changes a program’s speed'],
    world: 'Knowing the machine under your code separates the programmer who guesses about speed from the one who knows. It is also where chip design begins.',
    outline: ['Instructions: How Code Becomes Machine Language', 'The Datapath: Building a Simple Processor', 'Pipelining: Five Instructions at Once', 'Caches and Why Memory Decides Speed'],
  },
  {
    id: 'cpe302', code: 'CPE 302', title: 'Embedded Systems', level: 'advanced', room: 'wieczorek', needs: ['cpe201', 'cs101'],
    blurb: 'The computers hidden inside things. Program a microcontroller in C to read buttons and sensors, drive lights and motors, keep time, and talk to other chips.',
    learn: ['Program a microcontroller in C', 'Read buttons and sensors, digital and analog', 'Use timers, PWM and interrupts', 'Connect chips over UART, I2C and SPI'],
    world: 'Tens of billions of microcontrollers are made every year, for cars, appliances, toys and medical devices. Every industry that makes a product hires embedded engineers.',
    outline: ['Microcontrollers and C: Blinking a Light', 'Inputs: Buttons, Sensors and the ADC', 'Timers, PWM and Interrupts', 'Talking to Other Chips: UART, I2C and SPI'],
  },
  {
    id: 'cpe303', code: 'CPE 303', title: 'Operating Systems', level: 'advanced', room: 'wieczorek', needs: ['cpe301'],
    blurb: 'The program that runs all the other programs. How an operating system shares one processor among many tasks, hands out memory, stores files, and keeps programs from trampling each other.',
    learn: ['Explain processes, threads and scheduling', 'Find a race condition and fix it with a lock', 'Describe virtual memory and paging', 'Explain how a file system stores and finds data'],
    world: 'Windows, Linux, macOS, Android and iOS all solve these same four problems. Knowing how makes you better at debugging anything that runs on them.',
    outline: ['Processes and Scheduling: Sharing One Processor', 'Threads, Race Conditions and Locks', 'Virtual Memory: Every Program’s Private World', 'File Systems: Where Data Lives'],
  },

  // ---- Electrical Engineering: circuits, signals, fields, power and control ----
  {
    id: 'ee201', code: 'EE 201', title: 'Circuits I', level: 'intermediate', room: 'oyelaran', needs: ['math201'],
    blurb: 'The first circuits class. Voltage, current and resistance, the two laws that solve any circuit, and how capacitors and inductors store energy — built on a breadboard and checked with a meter.',
    learn: ['Use Ohm’s law and the power law on a real circuit', 'Solve series and parallel circuits with Kirchhoff’s laws', 'Simplify a circuit to its Thévenin equivalent', 'Predict how fast a capacitor charges through a resistor'],
    world: 'Every phone charger, car and power grid obeys these laws. This is the class that lets you read a schematic and trust a multimeter.',
    outline: ['Voltage, Current, Resistance and Ohm’s Law', 'Kirchhoff’s Laws: Series, Parallel and Dividers', 'Node Voltages and the Thévenin Equivalent', 'Capacitors, Inductors and the RC Time Constant'],
  },
  {
    id: 'ee202', code: 'EE 202', title: 'Electronics', level: 'intermediate', room: 'oyelaran', needs: ['ee201'],
    blurb: 'Circuits that do things: diodes that steer current, transistors that switch and amplify, and op-amps — the building block of almost every analog circuit.',
    learn: ['Turn AC into steady DC with diodes and a regulator', 'Use a transistor as a switch', 'Bias a transistor to amplify a small signal', 'Build amplifiers and filters from op-amps'],
    world: 'Every sensor, speaker, charger and radio is made of these parts. After this class you can design a small working circuit of your own.',
    outline: ['Diodes: One-Way Streets and Power Supplies', 'The Transistor as a Switch', 'The Transistor as an Amplifier', 'Op-Amps: Gain, Buffers and Filters'],
  },
  {
    id: 'ee203', code: 'EE 203', title: 'Signals & Systems', level: 'intermediate', room: 'oyelaran', needs: ['math202'],
    blurb: 'The math of anything that changes over time: a sound, a radio wave, a heartbeat. See a signal as a sum of pure tones, and a system as something that reshapes them.',
    learn: ['Describe a signal in time and in frequency', 'Find a system’s output from its impulse response', 'Read a spectrum and a frequency response', 'Sample a signal without aliasing'],
    world: 'Music streaming, phone calls, medical scans and Wi-Fi are all signal processing. This is the language they are written in.',
    outline: ['Signals in Time: Sinusoids, Steps and Impulses', 'Systems: Linearity and Convolution', 'The Frequency View: Fourier Series and Spectra', 'Filters, Sampling and Aliasing'],
  },
  {
    id: 'ee301', code: 'EE 301', title: 'Electromagnetics', level: 'advanced', room: 'oyelaran', needs: ['phys102', 'math202'],
    blurb: 'The fields behind every circuit: electric and magnetic fields, Maxwell’s four equations, and how a changing field becomes a wave that carries power and information through space.',
    learn: ['Find the fields around charges and currents', 'Explain induction with Faraday’s law', 'Read Maxwell’s equations in plain words', 'Describe how a wave travels down a line and leaves an antenna'],
    world: 'Motors, transformers, antennas, fiber optics and every wireless link are electromagnetics at work. So are the interference problems on fast circuit boards.',
    outline: ['Fields as Vectors: Gauss’s Law and Capacitance', 'Magnetic Fields, Inductance and Faraday’s Law', 'Maxwell’s Equations and Electromagnetic Waves', 'Transmission Lines and Antennas'],
  },
  {
    id: 'ee302', code: 'EE 302', title: 'Power Systems', level: 'advanced', room: 'oyelaran', needs: ['ee201'],
    blurb: 'How electricity gets from a generator to your wall: AC power, three-phase systems, transformers, transmission lines, and keeping a whole grid balanced and safe.',
    learn: ['Calculate real, reactive and apparent power', 'Explain why the grid uses three phases and high voltage', 'Size a transformer and read a one-line diagram', 'Describe how a grid stays balanced and clears a fault'],
    world: 'Solar farms, electric cars and data centers are rebuilding the grid right now, and experienced power engineers are retiring. It is steady, well-paid work.',
    outline: ['AC Power: Real, Reactive and Power Factor', 'Three-Phase Power and Why the Grid Uses It', 'Transformers and Transmission Lines', 'Running a Grid: Balance, Faults and Protection'],
  },
  {
    id: 'ee303', code: 'EE 303', title: 'Control Systems', level: 'advanced', room: 'oyelaran', needs: ['ee203'],
    blurb: 'How machines steer themselves: feedback. Model a system, measure the gap between what you want and what you have, and tune a controller that closes it fast without overshooting.',
    learn: ['Draw a feedback loop as a block diagram', 'Model a system with a transfer function', 'Judge stability and response from the poles', 'Tune a PID controller'],
    world: 'Cruise control, thermostats, drones, robot arms and chemical plants all run on feedback loops, and PID is the most-used control method in industry.',
    outline: ['Feedback: Open Loop versus Closed Loop', 'Transfer Functions and Block Diagrams', 'Stability, Poles and Step Response', 'PID Control: Tuning a Real Loop'],
  },

  // ---- Semiconductor Engineering: how chips are made, in the clean room ----
  {
    id: 'semi201', code: 'SEMI 201', title: 'Semiconductor Physics', level: 'intermediate', room: 'verhoeven', needs: ['phys102', 'chem101'],
    blurb: 'Why silicon can be made to conduct, or not, on command. Crystals and energy bands, electrons and holes, doping, and the p-n junction at the heart of every chip, LED and solar cell.',
    learn: ['Explain energy bands and why silicon is a semiconductor', 'Predict how doping changes how well silicon conducts', 'Describe how electrons and holes drift and diffuse', 'Explain how a p-n junction makes a diode'],
    world: 'Every chip, LED and solar panel works because of what you learn here. It is the first thing a chip plant expects a new engineer to understand.',
    outline: ['Crystals, Bonds and Energy Bands', 'Electrons, Holes and Doping', 'How Charge Moves: Drift and Diffusion', 'The P-N Junction: Diodes, LEDs and Solar Cells'],
  },
  {
    id: 'semi202', code: 'SEMI 202', title: 'Chip Fabrication', level: 'intermediate', room: 'verhoeven', needs: ['semi201'],
    blurb: 'How a chip is made, layer by layer, in a clean room: growing oxide, printing patterns with light, etching, adding dopants and laying down metal — hundreds of steps on one wafer.',
    learn: ['Work safely and cleanly in a clean room', 'Pattern a wafer with photolithography', 'Choose between wet etching and plasma etching', 'Follow a CMOS process flow from bare wafer to transistor'],
    world: 'New chip plants are being built across the U.S., and they need process engineers and technicians. This class is the daily work of those jobs.',
    outline: ['The Clean Room: Wafers, Gowning and Contamination', 'Photolithography: Printing with Light', 'Etching, Deposition and Doping', 'The Process Flow: A Transistor, Layer by Layer'],
  },
  {
    id: 'semi301', code: 'SEMI 301', title: 'Semiconductor Device Design', level: 'advanced', room: 'verhoeven', needs: ['semi201', 'ee202'],
    blurb: 'How a transistor works, and how engineers design a better one: the MOS capacitor, the MOSFET and its curves, what goes wrong as it shrinks, and the FinFET and gate-all-around shapes in today’s chips.',
    learn: ['Explain how a gate voltage turns a MOSFET on', 'Read a transistor’s I-V curves and pull out its key numbers', 'Describe short-channel effects and leakage', 'Compare planar, FinFET and gate-all-around transistors'],
    world: 'Device engineers decide how the next generation of chips will be built. The same knowledge lets a circuit designer get the most out of every transistor.',
    outline: ['The MOS Capacitor: Gate, Oxide and Channel', 'The MOSFET: Threshold, Current and I-V Curves', 'Scaling Down: Short Channels and Leakage', 'FinFETs, Gate-All-Around and Device Simulation'],
  },
  {
    id: 'semi302', code: 'SEMI 302', title: 'VLSI: Digital Chip Design', level: 'advanced', room: 'verhoeven', needs: ['ee202', 'semi301'],
    blurb: 'From transistors to a finished chip design: CMOS logic gates, drawing their layout, making them fast and low-power, and the design flow that turns code into the masks a chip plant prints.',
    learn: ['Build logic gates out of CMOS transistors', 'Draw a gate’s layout and pass the design rules', 'Estimate a circuit’s delay and power', 'Follow the flow from hardware code to tapeout'],
    world: 'Phones, cars and AI data centers all run on custom chips, and the companies that design them hire VLSI engineers every year.',
    outline: ['CMOS Gates: Logic from Two Kinds of Transistor', 'Layout: Drawing a Gate and Passing Design Rules', 'Speed and Power: Delay, Sizing and Heat', 'The Design Flow: From Code to Tapeout'],
  },
  {
    id: 'semi303', code: 'SEMI 303', title: 'Chip Packaging & Test', level: 'advanced', room: 'verhoeven', needs: ['semi202'],
    blurb: 'The last third of making a chip: testing every die on the wafer, cutting them apart, wiring each one into a package that protects and cools it, and proving it will last for years.',
    learn: ['Explain wafer probe, final test and yield', 'Work out dies per wafer and the cost of a good chip', 'Compare wire bonding, flip chip and 3D packages', 'Plan a reliability test and trace a failure to its cause'],
    world: 'Much of today’s progress in chips is in packaging: stacking and joining them in new ways. Every chip company hires test and packaging engineers.',
    outline: ['Wafer Test: Probing, Sorting and Yield', 'From Wafer to Package: Dicing, Bonding and Molding', 'Advanced Packaging: Flip Chip, Chiplets and 3D Stacks', 'Reliability Testing and Failure Analysis'],
  },

  // ---- Mechanical Engineering: its own five, in the machine shop (the ENGR core is Ironhold's) ----
  {
    id: 'me301', code: 'ME 301', title: 'Machine Design', level: 'advanced', room: 'demirtas', needs: ['engr204'],
    blurb: 'How to design parts that do not break: stress and safety factors, fatigue from loads repeated a million times, and choosing the shafts, bearings, gears and bolts of a real machine.',
    learn: ['Size a part with a factor of safety', 'Design a part to survive repeated loads (fatigue)', 'Design a shaft and select its bearings', 'Design a gear pair and a bolted joint'],
    world: 'Every machine with moving parts — a car, a bike, a robot, a wind turbine — was sized this way. It is the core skill of a mechanical design engineer.',
    outline: ['Stress, Strength and the Factor of Safety', 'Fatigue: Why Parts Break After a Million Cycles', 'Shafts and Bearings', 'Gears and Bolted Joints'],
  },
  {
    id: 'me302', code: 'ME 302', title: 'Heat Transfer', level: 'advanced', room: 'demirtas', needs: ['engr203', 'engr205'],
    blurb: 'How heat moves, and how to make it move faster or slower: conduction through solids, convection into a moving fluid, radiation, and the fins and heat exchangers that put them to work.',
    learn: ['Calculate heat flow through a wall with thermal resistances', 'Estimate convection with a heat transfer coefficient', 'Calculate the heat a surface radiates', 'Size a simple heat exchanger'],
    world: 'Cooling a laptop or an engine, insulating a house, designing a furnace or an air conditioner: all heat transfer. It is why computer chips do not melt.',
    outline: ['Conduction and Thermal Resistance', 'Convection: Heat Carried by a Moving Fluid', 'Radiation: Heat as Light', 'Fins and Heat Exchangers'],
  },
  {
    id: 'me303', code: 'ME 303', title: 'Manufacturing Processes', level: 'advanced', room: 'demirtas', needs: ['engr204'],
    blurb: 'How things are actually made: casting and molding, forming, machining on a lathe and a mill, welding and 3D printing — and how to design a part so it is easy and cheap to make.',
    learn: ['Choose a process for a part: cast, form, machine or print', 'Read a tolerance and measure a part against it', 'Plan the steps to machine a simple part', 'Redesign a part so it costs less to make'],
    world: 'A design that cannot be built at a fair price is only a drawing. Engineers who understand the shop floor are trusted, and promoted.',
    outline: ['Casting, Molding and Forming', 'Machining: The Lathe, the Mill and Tolerances', 'Welding, Fastening and 3D Printing', 'Design for Manufacturing: Cost, Quality and Volume'],
  },
  {
    id: 'me304', code: 'ME 304', title: 'Mechatronics', level: 'advanced', room: 'demirtas', needs: ['engr202'],
    blurb: 'Where machines meet electronics and code: sensors that measure, motors that move, a small computer that decides, and the feedback loop that makes a machine hold its speed or position.',
    learn: ['Wire a sensor and read it with a microcontroller', 'Drive a DC motor, a servo and a stepper motor', 'Write a control loop that holds a speed', 'Combine them into a small working machine'],
    world: 'Nearly every modern product — a car, a printer, a drone, a washing machine — is mechatronic. Mechanical engineers who can also wire and code are in demand.',
    outline: ['Sensors: Turning Motion into a Signal', 'Actuators: Motors, Servos and Drivers', 'The Controller: Reading, Deciding, Driving', 'Closing the Loop: A Machine That Holds Its Speed'],
  },
  {
    id: 'me305', code: 'ME 305', title: 'Capstone Design', level: 'advanced', room: 'demirtas', needs: ['me301', 'me303'],
    blurb: 'Design a real machine from start to finish, the way a team does: pin down what the customer needs, choose a concept, model and analyze it, build a prototype, test it, and present it.',
    learn: ['Turn a need into requirements you can measure', 'Compare concepts and choose one with a decision matrix', 'Model a design in CAD and make drawings a shop can use', 'Build, test and present a working prototype'],
    world: 'This is the project you will talk about in every job interview: proof that you can take a design from a blank page to a working thing.',
    outline: ['From a Need to Requirements and Concepts', 'Modeling It: CAD, Drawings and Tolerances', 'What Could Go Wrong: Analysis, FMEA and Safety', 'Prototype, Test and the Design Review'],
  },
];

// Each degree is the real one boiled down to at most thirteen classes, in the
// order best taken. Where a degree rests on another peak's classes they are
// named by id: the Commons' math, physics and chemistry, Ironhold's ENGR core,
// and Computer Science next door (tech.js).
// - Mechanical: its own five ask for all five of the engineering sciences
//   (statics, dynamics, thermodynamics, mechanics of materials, fluids), so with
//   two calculus classes and physics there is no room left for ENGR 101 and
//   102; drawing and CAD are taught where they are used, in ME 305.
// - Semiconductors: SEMI 302 builds its logic gates from the transistor up,
//   so the degree does not ask for Digital Logic first.
// - Data Science takes its machine learning in the Thinking Engine (AI 202).
export const MAJORS = [
  { id: 'computereng', name: 'Computer Engineering', hallId: 'coil', open: true,
    about: 'Where hardware meets software: digital logic, processors, embedded systems, and the circuits and code that make a chip a computer.',
    likes: ['build', 'tech', 'puzzle'],
    degree: ['cs101', 'math201', 'cpe201', 'phys101', 'math202', 'cs201', 'phys102', 'ee201', 'cpe202', 'ee202', 'cpe301', 'cpe302', 'cpe303'],
    minor: ['cs101', 'cpe201', 'cpe202', 'cpe301', 'cpe302'],
    careers: ['Embedded systems engineer', 'Hardware design engineer', 'FPGA engineer', 'Firmware engineer', 'Computer architect'],
    also: ['engineering'] },
  { id: 'ai', name: 'Artificial Intelligence', hallId: 'lattice', open: true,
    about: 'How machines learn and reason: machine learning, deep networks, language models, and building AI that is useful and safe.',
    likes: ['tech', 'puzzle', 'why', 'numbers'],
    degree: ['cs101', 'math103', 'ai201', 'cs102', 'math201', 'ds201', 'math204', 'ai202', 'ai301', 'ai302', 'ai303', 'ai304'],
    minor: ['ai201', 'ds201', 'ai202', 'ai302', 'ai303'],
    careers: ['Machine learning engineer', 'AI engineer', 'Applied scientist', 'AI product manager'] },
  { id: 'electrical', name: 'Electrical Engineering', hallId: 'coil', open: true,
    about: 'Electricity put to work: circuits and electronics, signals, electromagnetic fields, the power grid, and machines that control themselves.',
    likes: ['build', 'tech', 'numbers', 'why'],
    degree: ['engr101', 'math201', 'phys101', 'math202', 'phys102', 'cpe201', 'ee201', 'math301', 'ee202', 'ee203', 'ee301', 'ee302', 'ee303'],
    minor: ['ee201', 'ee202', 'ee203', 'ee302', 'ee303'],
    careers: ['Electrical engineer', 'Power systems engineer', 'Controls engineer', 'Electronics design engineer', 'Test engineer'],
    also: ['engineering'] },
  { id: 'mechanical', name: 'Mechanical Engineering', hallId: 'foundry', open: true,
    about: 'Designing and building machines: forces and motion, heat and fluids, how parts are made, and a capstone you build yourself.',
    likes: ['build', 'hands', 'design', 'tech'],
    degree: ['math201', 'phys101', 'math202', 'engr201', 'engr202', 'engr203', 'engr204', 'engr205', 'me301', 'me302', 'me303', 'me304', 'me305'],
    minor: ['engr201', 'engr202', 'engr203', 'engr204', 'me301'],
    careers: ['Mechanical design engineer', 'Manufacturing engineer', 'HVAC engineer', 'Automotive engineer', 'Product development engineer'],
    also: ['engineering'] },
  { id: 'it', name: 'Information Technology', hallId: 'vault', open: true,
    about: 'Keeping an organization’s computers, networks and data running: support, servers, the cloud, databases and automation.',
    likes: ['tech', 'people', 'puzzle'],
    degree: ['it101', 'it102', 'it103', 'cs101', 'cs104', 'it201', 'it202', 'cs202', 'it203', 'cyb201', 'it301'],
    minor: ['it101', 'it102', 'it103', 'it201', 'it301'],
    careers: ['IT support specialist', 'Systems administrator', 'Network administrator', 'Cloud engineer', 'Database administrator'] },
  { id: 'semiconductors', name: 'Semiconductor Engineering', hallId: 'foundry', open: true,
    about: 'How computer chips are made: the physics of silicon, the clean-room steps that build a transistor, chip design, packaging and test.',
    likes: ['tech', 'build', 'hands', 'why'],
    degree: ['math201', 'chem101', 'phys101', 'math202', 'phys102', 'ee201', 'engr206', 'ee202', 'semi201', 'semi202', 'semi301', 'semi302', 'semi303'],
    minor: ['semi201', 'semi202', 'semi301', 'semi302', 'semi303'],
    careers: ['Process engineer', 'Device engineer', 'Yield engineer', 'Equipment engineer', 'Test engineer'],
    also: ['engineering'] },
  { id: 'cybersecurity', name: 'Cybersecurity', hallId: 'vault', open: true,
    about: 'Defending computers, networks and people’s data: how attacks work, how to stop them, and what to do when one gets through.',
    likes: ['tech', 'puzzle', 'justice'],
    degree: ['it101', 'it102', 'cs101', 'cs102', 'it201', 'cyb201', 'it202', 'cyb202', 'cyb301', 'cyb302', 'cyb303'],
    minor: ['it102', 'cyb201', 'cyb202', 'cyb301', 'cyb302'],
    careers: ['Security analyst', 'Penetration tester', 'Incident responder', 'Security engineer', 'Compliance analyst'] },
  { id: 'datascience', name: 'Data Science', hallId: 'lattice', open: true,
    about: 'Turning raw data into answers: Python, statistics, charts people can read, models that predict, and the pipelines behind them.',
    likes: ['numbers', 'puzzle', 'tech', 'why'],
    degree: ['cs101', 'math103', 'ds201', 'ds202', 'math201', 'cs202', 'math204', 'ds301', 'ai202', 'ds302', 'ds303'],
    minor: ['math103', 'ds201', 'ds202', 'ds301', 'ai202'],
    careers: ['Data scientist', 'Data analyst', 'Data engineer', 'Business intelligence analyst', 'Machine learning engineer'] },
];

// The roads into this peak's trades, as they are walked in the United States
// today. None of them needs a state license: what counts is proof — a
// portfolio, a certificate, hours in a clean room. (The engineer's license,
// the FE and the PE, is Ironhold's road map.)
export const PATHS = [
  { id: 'developer', title: 'How to become a software developer', steps: [
    'Learn one language well, plus the basics under it: data structures, a database, git, and how the web works. A degree helps; self-study can work too.',
    'Build two or three real projects that someone can use, not tutorials. Put each on GitHub with a clear README, and put at least one on a live link.',
    'Write a one-page résumé that leads with your projects and skills. Link your GitHub and LinkedIn — recruiters do look.',
    'Go after internships early: large companies open summer applications as early as August of the year before. An internship is the most common way in.',
    'Practice coding interviews out loud: arrays, strings, hash maps, trees and Big-O. Explain your thinking as you go — that is half the score.',
    'Prepare true stories as well: a bug you chased down, a disagreement you settled, a project you finished. Tell each as situation, action, result.',
    'Apply widely and ask for referrals. A merged pull request on an open-source project is public proof that you can work in someone else’s code.',
    'No license is needed to work as a software developer in the U.S. The first job is the hardest to get, and the field expects you to keep learning.',
  ] },
  { id: 'itcerts', title: 'How to become a certified IT professional', steps: [
    'Start with CompTIA A+: two exams, Core 1 and Core 2, on hardware, operating systems, basic networking and troubleshooting. It is the help desk standard.',
    'Get a first job while you study: a help desk, desktop support, or a school’s IT office. Certificates open the door; experience moves you up.',
    'Next, CompTIA Network+ (one exam) on addressing, switching, routing and wireless — or Cisco’s CCNA, which goes deeper into routers and switches.',
    'Then CompTIA Security+ (one exam). It is on the U.S. Department of Defense’s approved list, so many government and contractor jobs require it.',
    'Pick a direction. For cloud: AWS Cloud Practitioner, then Solutions Architect – Associate; or Azure Fundamentals (AZ-900), then Azure Administrator (AZ-104).',
    'For networks: Cisco CCNA, then CCNP. For security: CompTIA CySA+ or PenTest+, and later the CISSP, which asks for five years of paid security work.',
    'Keep them current. CompTIA, Cisco and AWS certificates last three years; renew with continuing-education credits where offered, or by passing a current exam.',
    'No state license is needed for IT work, and many support jobs ask for no degree. A degree helps most for management and government positions.',
  ] },
  { id: 'chips', title: 'How to become a chip engineer or technician', steps: [
    'Choose a door. Technicians run and repair the tools, usually with a two-year degree or a certificate. Engineers own a process, a device or a design.',
    'For a technician job: an associate degree or certificate in semiconductor manufacturing, electronics or mechatronics, often at a college near a chip plant.',
    'For an engineer job: a bachelor’s in electrical, chemical, materials or mechanical engineering, or in semiconductors, with device and fabrication classes.',
    'Get clean-room hours: a university fabrication lab, a research group, or an internship or co-op at a chip plant. Hiring managers ask about hands-on time.',
    'Learn the industry’s second language, statistics: process control charts, designed experiments and yield analysis are a process engineer’s daily tools.',
    'Apply to chipmakers and to the companies that build their tools and supply their materials. New U.S. plants are rising in Arizona, Texas, New York, Ohio and Idaho.',
    'Expect shift work at first: chip plants run day and night, often in 12-hour shifts. No state license is required, and a PE license is rarely asked for.',
    'For chip design or device research, plan on graduate school: those teams hire mostly people with a master’s degree or a Ph.D.',
  ] },
];
