// Keystone, the Real Estate & Construction Campus — the College of Real Estate
// & the Built Environment: land, and everything that gets built on it. Seven
// majors in three halls:
//   the Land Office        real estate and property management — a brick storefront, the
//                          brokerage on the ground floor and a model apartment over it
//   the Builders' Yard     construction management and civil engineering — a shed open to
//                          a working yard: the site, and the strong floor where things are
//                          broken on purpose
//   the Sawtooth Studios   architecture, urban planning and architectural engineering — one
//                          long hall under a saw-tooth roof of north-facing glass
// Every one of its seven rooms is a lab: a lesson can send the student to a closing table,
// a house frame, a testing machine, a model city.
//
// The owner's family is in real estate, so Real Estate and Property Management are written
// to be used: how listings, loans, contracts, leases, valuations and investments really
// work in the United States, in the order a working agent, manager or investor needs them.
//
// SHARED CLASSES whose home is this file — other peaks' degrees name them by id, so an id,
// a code or a title is not changed (scripts/catalogue-check.mjs, REGISTRY):
//   re101 Real Estate Principles · cm101 Construction Materials & Methods ·
//   arch101 Design Studio I · ce201 Surveying
// None of the four asks for a class first, so any degree on any peak can take them up.
//
// Classes this file names from other peaks' files (all in the shared registry):
//   Goldmark      econ101 acct101 fin201 mkt201 mgt201
//   the Commons   math102 math103 math201 math202 phys101 phys102 envs101 · pols101 · art101
//   Ironhold      engr101 engr201 engr203 engr204 engr205
//
// Civil Engineering and Architectural Engineering are engineering degrees taught here:
// Ironhold's counselor lists them too (`also`). A degree begins with a class taught on this
// peak, so that a new student of it is sent to a hall here and not to another mountain.
//
// The shape of a data file, and the rules every one keeps to, are written at the top of
// ../catalogue.js; `node scripts/catalogue-check.mjs construction` checks this one against
// them. Three fields here are newer than that comment (the Ten Peaks, 2026-12-03):
//   a class's `outline`   the titles of its four lessons, in teaching order (each ≤ 60 letters)
//   a room's `exhibits`   things displayed in the room that can be walked up to and read:
//                         { name (≤ 28, lower-case, "the …"), text (two or three true sentences, ≤ 260) }
//   a room's `people`     who else is in the room, and at which station (an index into
//                         `stations`): { name, title ("the …"), woman, at, lines (2–3, each ≤ 140) }

export const CAMPUS = 'construction';

export const HALLS = {
  landoffice: {
    name: 'the Land Office',
    short: 'the Land Office',
    subject: 'Real Estate & Property Management',
    also: 'the Hall of Real Estate',
    look: 'A two-story brick storefront on the square: tall shop windows papered with listings, a hanging sign of a key and a deed over the door, and a model apartment with flower boxes upstairs.',
  },
  builders: {
    name: 'the Builders’ Yard',
    short: 'the Yard',
    subject: 'Construction Management & Civil Engineering',
    also: 'the Hall of Construction & Civil Engineering',
    look: 'A great timber-and-iron shed, open along one side to a working yard: stacked lumber, a house frame half raised, a testing gantry, and survey stakes flagged in orange.',
  },
  sawtooth: {
    name: 'the Sawtooth Studios',
    short: 'the Sawtooth',
    subject: 'Architecture & Urban Planning',
    also: 'the Hall of Architecture & Planning',
    look: 'A long, low hall of brick and pale stone under a saw-tooth roof, each tooth a slope of north-facing glass that glows at night over the drafting tables.',
  },
};

// The classrooms and who teaches in each. `subject` is what the professor
// teaches (the AI professor's charge follows it: src/ai/teacher.js).
export const ROOMS = {
  // ---- the Land Office ----
  quintanilla: {
    name: 'the Closing Room',
    hall: 'landoffice',
    floor: 0,
    lab: 'closing',
    labNote: 'A long oak closing table laid with pens, a deed and a stack of loan papers, an escrow officer at its head; one wall is all listing sheets with sketches of houses, a buyer reading them.',
    stations: ['the demonstration table', 'the closing table', 'the wall of listings'],
    teacher: { name: 'Professor Marisol Quintanilla', short: 'Professor Quintanilla', woman: true, subject: 'Real Estate',
      about: 'Teaches the first real estate classes, finance, contracts, appraisal and brokerage. Grew up answering the phone at her family’s brokerage, and has sat at more than two thousand closings since.',
      hello: 'I’ve sold homes for thirty years, and I teach how a deal really works. I still get a lump in my throat when I hand a family their keys.' },
    exhibits: [
      { name: 'the framed deed', text: 'A deed is the signed paper that passes ownership of land. It takes effect when it is delivered to the new owner and accepted; recording it at the county office then tells the whole world who owns the land.' },
      { name: 'the township grid', text: 'Much of the land of the American Midwest and West was surveyed into a grid before it was sold. A township is six miles square: 36 sections of one square mile, 640 acres each. A “forty” is a quarter of a quarter section.' },
      { name: 'the bundle of sticks', text: 'Owning land is pictured as a bundle of sticks: the right to use it, to rent it out, to sell it, to keep others off, to leave it to your children. An owner can hand over one stick — a lease, an easement — and keep the rest.' },
    ],
    people: [
      { name: 'Gloria', title: 'the escrow officer', woman: true, at: 1, lines: [
        'I’m the neutral one at this table. I hold the buyer’s money and the seller’s deed, and nothing moves until every condition is met.',
        'A title search hunts for old liens and claims before closing. Title insurance covers what the search could not find.',
        'On most home loans, federal law gives the borrower the Closing Disclosure three business days before signing. Read every line.',
      ] },
      { name: 'Dev', title: 'the first-time buyer', woman: false, at: 2, lines: [
        'I got pre-approved for a loan before I looked at a single house. Now I know my ceiling, and sellers take my offer seriously.',
        'Photos flatter. I check the days on market, the price per square foot, and what the houses nearby really sold for.',
      ] },
    ],
  },
  oyelaran: {
    name: 'the Model Apartment',
    hall: 'landoffice',
    floor: 1,
    lab: 'apartment',
    labNote: 'A leasing desk and key board by the door, then a real small apartment: kitchen, bath and a cutaway utility closet with a water heater and breaker panel; a leasing agent and a maintenance tech.',
    stations: ['the demonstration table', 'the leasing desk', 'the model unit'],
    teacher: { name: 'Professor Bayo Oyelaran', short: 'Professor Oyelaran', woman: false, subject: 'Property Management & Real Estate Investment',
      about: 'Teaches property management, investment analysis and development. Started as the night maintenance man in a forty-unit building, and twenty years later he bought it.',
      hello: 'I teach how to run a building and how to buy one. I started out fixing leaks at midnight, so you’ll unclog a drain before you open a spreadsheet.' },
    exhibits: [
      { name: 'the fair housing poster', text: 'Federal rules call for this poster in the offices of those who sell, rent or finance homes. The Fair Housing Act bars discrimination by race, color, religion, national origin, sex, disability or family status. Many states protect more groups.' },
      { name: 'the water heater', text: 'The brass valve on this tank is its safety: if heat or pressure climbs too high it opens, so the tank cannot burst. Never cap it. A tank heater lasts about ten years, and a slow drip at its base means it is nearly done.' },
      { name: 'the smoke alarm', text: 'A smoke alarm wears out. Test it every month and replace the whole unit ten years after the date on its back. In about three of every five deaths in American home fires, there was no smoke alarm or it did not work.' },
    ],
    people: [
      { name: 'Rosa', title: 'the leasing agent', woman: true, at: 1, lines: [
        'Every applicant is checked against the same written criteria: income, credit, rental history. Same rules for everyone.',
        'I answer every inquiry the same day. An empty unit costs the owner money every single night it sits.',
        'I never say who would “fit in” here. I describe the home, not the neighbors. That keeps me inside fair housing law.',
      ] },
      { name: 'Hector', title: 'the maintenance tech', woman: false, at: 2, lines: [
        'Water first, always. A drip under this sink today is a ceiling repair downstairs next month.',
        'I change furnace filters on a schedule, not when someone complains. Planned work is the cheapest work there is.',
        'I knock, I call out, and I’ve given notice before I come in. It’s their home, even if we own the building.',
      ] },
    ],
  },

  // ---- the Builders' Yard ----
  thibodeaux: {
    name: 'the Site',
    hall: 'builders',
    floor: 0,
    lab: 'site',
    labNote: 'One corner of a wood-framed house going up on its slab — studs, joists, rafters — beside a bench of lumber, block, rebar and a slump cone; a superintendent on the frame, an apprentice at the bench.',
    stations: ['the demonstration table', 'the house frame', 'the materials bench'],
    teacher: { name: 'Professor Remy Thibodeaux', short: 'Professor Thibodeaux', woman: false, subject: 'Construction Management',
      about: 'Teaches construction from the first shovel of dirt to the final punch list. Ran job sites as a superintendent for thirty years, and still keeps a tape measure on his belt and a pencil behind his ear.',
      hello: 'I ran job sites for thirty years. Now I teach how buildings get built: on time, on budget, and with everybody home for supper.' },
    exhibits: [
      { name: 'the two-by-four', text: 'A two-by-four is not two inches by four. It is sawn close to that, then dried and planed smooth to 1½ by 3½ inches. Plans use the nominal name; a builder who forgets the real size frames a wall that does not fit.' },
      { name: 'the hard hats', text: 'The first hard hat, sold in 1919, was canvas stiffened with glue and painted black. In the 1930s the builders of the Golden Gate Bridge made hard hats a rule of the job, among the first sites to do so. Now the law requires them wherever something could fall.' },
      { name: 'the rebar rack', text: 'Concrete is strong when squeezed and weak when pulled, so steel bars are cast inside it to take the pull. The ridges help the concrete grip. A bar’s number is its width in eighths of an inch: a #4 bar is half an inch across.' },
    ],
    people: [
      { name: 'Renata', title: 'the site superintendent', woman: true, at: 1, lines: [
        'Studs go 16 inches apart, center to center, so the edge of a 4-by-8 sheet always lands on one. The whole house keeps that beat.',
        'Nobody works six feet up without fall protection. That’s OSHA’s rule for construction, and it’s mine.',
        'First thing every morning I walk the whole site. Ten minutes of looking saves ten days of fixing.',
      ] },
      { name: 'Amos', title: 'the apprentice carpenter', woman: false, at: 2, lines: [
        'Measure twice, cut once. I learned that the expensive way, on a stack of oak trim.',
        'I’m in year two of a four-year apprenticeship: paid work on site by day, classes two nights a week.',
      ] },
    ],
  },
  yellowhorse: {
    name: 'the Strong Floor',
    hall: 'builders',
    floor: 0,
    lab: 'testing',
    labNote: 'A bare concrete strong floor under a gantry crane: a testing machine behind a shield, shelves of crushed cylinders, and a level on a tripod sighted down a marked line; a technician and a student.',
    stations: ['the demonstration table', 'the testing machine', 'the survey line'],
    teacher: { name: 'Professor Dana Yellowhorse', short: 'Professor Yellowhorse', woman: true, subject: 'Civil Engineering',
      about: 'Teaches surveying, structures, soils, roads and water. Spent twenty years designing bridges and bringing water lines to small towns, and says the best engineering is the kind nobody has to think about.',
      hello: 'I teach civil engineering: land, structures, soil, roads and water. We break things in here on purpose, so nothing you design breaks by accident.' },
    exhibits: [
      { name: 'the broken cylinders', text: 'On a job site, samples of fresh concrete are cast into cylinders like these. They cure for 28 days and are then crushed, to prove the mix reached the strength the engineer called for — commonly 3,000 to 5,000 pounds per square inch.' },
      { name: 'the fallen walkway', text: 'In 1981 two walkways in a Kansas City hotel fell onto a crowded lobby and killed 114 people. A change to how their hanger rods connected had doubled the load on one joint, and no one checked the new detail. Engineers study it to this day.' },
      { name: 'the surveyor’s chain', text: 'For some three hundred years land was measured with a chain like this: 66 feet long, in 100 links. Eighty chains make a mile and ten square chains make an acre, which is why an acre is the odd figure of 43,560 square feet.' },
    ],
    people: [
      { name: 'Nadia', title: 'the lab technician', woman: true, at: 1, lines: [
        'Stand behind the shield. This six-inch cylinder should hold about 85,000 pounds before it breaks, and it goes with a bang.',
        'We break cylinders at 7 days and at 28. The 7-day number is an early warning; the 28-day number is the one the contract names.',
      ] },
      { name: 'Ezra', title: 'the survey student', woman: false, at: 2, lines: [
        'I’m running a level loop: out to the far mark and back to where I began. If the heights don’t close, I run it again.',
        'The rod reads feet in tenths and hundredths, not inches. Decimals add up faster, and surveyors add all day.',
      ] },
    ],
  },

  // ---- the Sawtooth Studios ----
  daneshvar: {
    name: 'the Drafting Room',
    hall: 'sawtooth',
    floor: 0,
    lab: 'drafting',
    labNote: 'Rows of tilted drafting tables under north-facing glass, T-squares and rolls of trace, a long cork wall pinned with drawings, cardboard models on every sill; a student drawing, a model maker.',
    stations: ['the demonstration table', 'the drafting tables', 'the pin-up wall'],
    teacher: { name: 'Professor Shirin Daneshvar', short: 'Professor Daneshvar', woman: true, subject: 'Architecture',
      about: 'Teaches the design studios, history, construction drawings and professional practice. A practicing architect of schools and libraries, she sketches on whatever is nearest — napkins included.',
      hello: 'I’m an architect. I teach studio, history, drawings and practice. Bring a soft pencil and a thick skin: we draw, we pin up, we make it better.' },
    exhibits: [
      { name: 'the architect’s scale', text: 'This three-sided ruler lets a whole building fit on one sheet. At a quarter inch to the foot, a wall 40 feet long is drawn 10 inches long. Check the scale printed on a drawing before you measure it, and never measure from a photocopy.' },
      { name: 'the blueprint', text: 'Until the middle of the 1900s, drawings were copied by a chemical process that turned the paper deep blue and left the lines white. Prints are black on white now, and most plans live on screens, but builders still call them blueprints.' },
      { name: 'the motto over the door', text: 'Strength, usefulness, beauty: a building should stand up, serve its purpose and please the eye. The Roman architect Vitruvius set down those three tests about two thousand years ago, and architects still argue by them.' },
    ],
    people: [
      { name: 'Imani', title: 'the thesis student', woman: true, at: 1, lines: [
        'This is my ninth try at this floor plan. The first eight taught me what the building wants to be.',
        'My critique is at four. You pin up, you explain, and people you respect tell you what isn’t working. You get used to it. Mostly.',
      ] },
      { name: 'Otto', title: 'the model maker', woman: false, at: 0, lines: [
        'I build at an eighth of an inch to the foot, so a whole house fits on a tray. Drawings can fool you. A model can’t.',
        'If a room looks cramped at this size, it will feel cramped at full size. Better to learn that in cardboard than in concrete.',
      ] },
    ],
  },
  seshadri: {
    name: 'the Cutaway Room',
    hall: 'sawtooth',
    floor: 0,
    lab: 'cutaway',
    labNote: 'A full-size slice of a building: a wall cut open layer by layer, and a frame carrying an air handler, ducts, a breaker panel and lights; a sun lamp on an arc over the table; two testers at work.',
    stations: ['the demonstration table', 'the wall section', 'the mechanical bay'],
    teacher: { name: 'Professor Meena Seshadri', short: 'Professor Seshadri', woman: true, subject: 'Building Technology & Architectural Engineering',
      about: 'Teaches how buildings stand up, stay dry and stay comfortable: technology, structures, and mechanical and electrical systems. An engineer who carries a pocket thermometer and points it at every wall she meets.',
      hello: 'I teach what’s inside the walls: structure, heat, air, power and light. I can’t enter a room without looking up at the ceiling. Soon you won’t either.' },
    exhibits: [
      { name: 'the heliodon', text: 'A heliodon is a sun machine: set its lamp to any hour, date and latitude, and true shadows fall across a model. North of the tropics the noon sun stands high in summer and low in winter, so one overhang can shade June and welcome December.' },
      { name: 'the insulation samples', text: 'R-value measures resistance to heat flow: higher is better. An inch of fiberglass batt is about R-3; an inch of wood, about R-1; a single pane of glass, about R-1. Gaps and metal studs can waste much of what the label promises.' },
      { name: 'the breaker panel', text: 'A breaker protects the wire, not the appliance. Ordinary copper house wiring pairs a 15-amp breaker with 14-gauge wire and a 20-amp breaker with thicker 12-gauge. Put a bigger breaker on a thin wire and the wire becomes the fuse.' },
    ],
    people: [
      { name: 'Soren', title: 'the envelope inspector', woman: false, at: 1, lines: [
        'Water gets behind every siding sooner or later. What matters is the layer behind it, lapped like shingles to send it back out.',
        'I trace the air barrier with one finger, sill to roof. Wherever my finger has to lift, the building leaks.',
      ] },
      { name: 'Pilar', title: 'the commissioning agent', woman: true, at: 2, lines: [
        'I test a new building’s systems before anyone moves in. You’d be surprised how often a damper is wired backward.',
        'People indoors need outside air. This unit brings it in, filters it, then heats or cools it. That’s the V in HVAC.',
      ] },
    ],
  },
  hoekstra: {
    name: 'the Model City',
    hall: 'sawtooth',
    floor: 0,
    lab: 'planning',
    labNote: 'A model city of wood blocks, big enough to walk around and rearrange, and a glowing map table that stacks layers of maps; a city planner at the maps, a neighbor studying her own block.',
    stations: ['the demonstration table', 'the model city', 'the map table'],
    teacher: { name: 'Professor Linus Hoekstra', short: 'Professor Hoekstra', woman: false, subject: 'Urban Planning',
      about: 'Teaches how cities are planned, mapped, moved through and housed. Was a city planner for many years, has not owned a car in fifteen, and knows the bus timetable by heart.',
      hello: 'I planned cities for a living, and now I teach how it’s done. I bike here in every kind of weather, so ask me about bike lanes at your own risk.' },
    exhibits: [
      { name: 'the zoning map', text: 'Zoning divides a city into districts and says what may be built in each: its use, height, yards and parking. The Supreme Court upheld the idea in 1926, in a case from Euclid, Ohio, and plain district zoning has been called Euclidean ever since.' },
      { name: 'the redlining map', text: 'In the 1930s a federal agency graded city neighborhoods for lending risk and colored the lowest grade red, often because Black or immigrant families lived there. Loans dried up inside the red lines. The practice was outlawed in 1968.' },
      { name: 'the street photograph', text: 'A famous 1991 poster from Münster, Germany, shows one street three times: filled by the cars of 72 people, then by the one bus that could carry them, then by their bicycles. How people travel decides how much street a city needs.' },
    ],
    people: [
      { name: 'Delphine', title: 'the neighborhood advocate', woman: true, at: 1, lines: [
        'I come to every hearing. Tell me early what you plan for my street and I can help. Surprise me at the end and I will fight you.',
        'On your map our lost grocery is one small square. For us it is a forty-minute bus ride to buy milk.',
      ] },
      { name: 'Marco', title: 'the city planner', woman: false, at: 2, lines: [
        'This layer is flood risk, this one bus lines, this one household income. Stack them, and you see who is in harm’s way.',
        'My staff report is due Friday: what the applicant wants, what the code says, what I recommend. I advise; the commission decides.',
      ] },
    ],
  },
};

export const CLASSES = [
  // ---- Real Estate (the Closing Room; investment and development upstairs) ----
  {
    id: 're101', code: 'RE 101', title: 'Real Estate Principles', level: 'basic', room: 'quintanilla', needs: [],
    blurb: 'Your first real estate class: what it means to own land, how property is described and recorded, who does what in a sale, and how a deal moves from listing to closing.',
    learn: ['Explain the rights that come with owning real property', 'Read a listing sheet and a property’s legal description', 'Say what agents, brokers, lenders, escrow and title companies each do', 'Follow a home sale from offer to closing, step by step'],
    world: 'A home is the biggest purchase most people ever make. This is how the whole business fits together, and it covers the ground of the first licensing course in most states.',
    outline: ['What you own: land, fixtures and the bundle of rights', 'Describing and recording land: lots, deeds, the county', 'Who does what: agents, brokers, lenders, escrow, title', 'A sale from listing to closing, step by step'],
  },
  {
    id: 're201', code: 'RE 201', title: 'Real Estate Finance', level: 'intermediate', room: 'quintanilla', needs: ['re101'],
    blurb: 'How real estate is paid for: how a mortgage works month by month, how a lender decides who qualifies, the main kinds of home loan, and the true cost of borrowing.',
    learn: ['Compute a monthly payment and read an amortization schedule', 'Qualify a buyer using loan-to-value and debt-to-income ratios', 'Compare conventional, FHA, VA and adjustable-rate loans', 'Read a Loan Estimate and a Closing Disclosure line by line'],
    world: 'Most sales depend on a loan. Agents, investors and buyers who understand the financing spot trouble early, close on time, and save real money.',
    outline: ['How a mortgage works: principal, interest, amortization', 'Qualifying a buyer: down payment, LTV, DTI and credit', 'Loan types: conventional, FHA, VA and adjustable', 'Points, APR and reading the Closing Disclosure'],
  },
  {
    id: 're202', code: 'RE 202', title: 'Real Estate Law & Contracts', level: 'intermediate', room: 'quintanilla', needs: ['re101'],
    blurb: 'The law under every deal: how title is held and passed, what can cloud it, what makes a purchase contract binding, and what an agent owes a client and must disclose.',
    learn: ['Tell the ways to hold title apart and read a deed', 'Spot liens, easements and other clouds on a title', 'Fill in a purchase agreement with its contingencies and deadlines', 'Explain an agent’s fiduciary duties and required disclosures'],
    world: 'A handshake does not sell a house: by law, a contract for real estate must be in writing. Knowing what you are signing protects you, your clients and your license.',
    outline: ['Holding title: deeds and the ways to own', 'Liens, easements and title insurance', 'The purchase agreement: offer, acceptance, contingencies', 'Agency, fiduciary duties and disclosures'],
  },
  {
    id: 're203', code: 'RE 203', title: 'Appraisal & Valuation', level: 'intermediate', room: 'quintanilla', needs: ['re101'],
    blurb: 'What a property is worth, and how to prove it: the three approaches to value, choosing comparable sales and adjusting them, and reconciling the answers into one opinion.',
    learn: ['Define market value and name the forces that move it', 'Choose comparable sales and adjust them to the subject property', 'Estimate value by the cost approach, with depreciation', 'Use rent multipliers and reconcile three answers into one value'],
    world: 'Every loan, listing price, tax bill and insurance policy rests on an opinion of value. Appraisers are licensed in every state, and pricing well is a skill clients pay for.',
    outline: ['Market value and what moves it', 'Sales comparison: choosing and adjusting comps', 'The cost approach and depreciation', 'Income, rent multipliers and reconciling to one value'],
  },
  {
    id: 're204', code: 'RE 204', title: 'Brokerage & Sales Practice', level: 'intermediate', room: 'quintanilla', needs: ['re101', 're202'],
    blurb: 'The working life of an agent: winning and pricing a listing, marketing it, representing a buyer, writing and negotiating offers, and building a business on trust.',
    learn: ['Price a listing and show a seller their net proceeds', 'Write a listing that sells and market it on the MLS', 'Take a buyer from a written agreement to a winning offer', 'Negotiate fairly and keep a deal on track to closing'],
    world: 'This is the job itself. The agents who last share a few habits: honest pricing, fast follow-up, careful paperwork, and a steady stream of people who trust them.',
    outline: ['The listing appointment: pricing and the seller’s net', 'Marketing a home: the MLS, photos and open houses', 'Working with buyers: agreements, showings and offers', 'Negotiation, fair dealing and building a client base'],
  },
  {
    id: 're301', code: 'RE 301', title: 'Real Estate Investment Analysis', level: 'advanced', room: 'oyelaran', needs: ['re201'],
    blurb: 'Judge a rental property the way investors do: read its leases, build its income statement, measure the return with and without a loan, and decide what it is worth to you.',
    learn: ['Tell gross, net and triple-net leases apart on a rent roll', 'Build a pro forma down to net operating income (NOI)', 'Value a property with a cap rate and test a loan with DSCR', 'Measure a deal by cash-on-cash return, NPV and IRR'],
    world: 'A duplex and an office tower run on the same math. It tells you what to pay, how much to borrow — and when to walk away.',
    outline: ['Leases and the rent roll: gross, net and triple-net', 'NOI and cap rates: what a building is worth', 'Leverage: debt service, DSCR and cash-on-cash', 'Cash flows over time: NPV, IRR and taxes'],
  },
  {
    id: 're302', code: 'RE 302', title: 'Real Estate Development', level: 'advanced', room: 'oyelaran', needs: ['re301'],
    blurb: 'How a new building comes to be: finding a site, testing whether the project pencils out, winning approvals, raising the money, building it and filling it.',
    learn: ['Size up a site: market, zoning, access and utilities', 'Build a development budget of land, hard costs and soft costs', 'Work backward from finished value to what the land is worth', 'Lay out the capital stack: construction loan, equity, permanent loan'],
    world: 'Development is where real estate, planning, design and construction meet. A backyard cottage and a forty-story tower follow the same steps.',
    outline: ['The idea and the site: market, zoning, due diligence', 'Does it pencil? The development budget and pro forma', 'Entitlements: approvals, neighbors and the city', 'The capital stack, construction and lease-up'],
  },

  // ---- Property Management (the Model Apartment) ----
  {
    id: 'pm201', code: 'PM 201', title: 'Property Management & Leasing', level: 'intermediate', room: 'oyelaran', needs: ['re101'],
    blurb: 'What a property manager does, and the heart of the job: filling homes with good residents. Setting rent, marketing a vacancy, showing, screening by the rules, and the lease.',
    learn: ['Explain what a manager owes the owner under a management agreement', 'Set a rent from market comparables and market a vacancy', 'Screen every applicant against the same written criteria', 'Walk a resident through the lease, move-in and renewal'],
    world: 'About a third of American households rent their homes. Every one of those homes needs someone who can lease it fairly and keep it full.',
    outline: ['The manager, the owner and the management agreement', 'Pricing rent and marketing a vacancy', 'Showings, applications and lawful screening', 'The lease, move-in day and renewals'],
  },
  {
    id: 'pm202', code: 'PM 202', title: 'Maintenance & Building Operations', level: 'intermediate', room: 'oyelaran', needs: ['pm201'],
    blurb: 'Keeping a building safe, working and worth more each year: how its systems work, sorting repair requests, planned upkeep, turning a vacant unit, and hiring contractors.',
    learn: ['Explain how a building’s plumbing, wiring, heating and roof work', 'Sort work orders into emergency, urgent and routine', 'Build a preventive maintenance calendar for a property', 'Turn a vacant unit and manage outside contractors'],
    world: 'Repairs and upkeep are among the biggest costs a manager controls, and a top reason residents stay or leave. A leak caught today is a ceiling saved next month.',
    outline: ['How a building works: water, power, air and roof', 'Work orders and emergencies: what gets fixed first', 'Preventive maintenance and inspections', 'Unit turns, vendors and big repairs'],
  },
  {
    id: 'pm301', code: 'PM 301', title: 'Fair Housing & Landlord-Tenant Law', level: 'advanced', room: 'oyelaran', needs: ['pm201'],
    blurb: 'The law of renting, learned well enough to follow on a busy day: the Fair Housing Act, disability accommodations, deposits, repairs, entry, and ending a tenancy lawfully.',
    learn: ['Name the federally protected classes and spot discrimination', 'Handle a request for an accommodation or an assistance animal', 'Follow the rules on deposits, habitability and entry', 'Take an eviction through the legal steps, never by self-help'],
    world: 'One careless sentence at a showing can break federal law. Managers who know the rules protect residents, owners and their own careers. Details differ by state, so check yours.',
    outline: ['The Fair Housing Act and the protected classes', 'Disability: accommodations and assistance animals', 'Deposits, repairs and the right to quiet enjoyment', 'Notices and eviction: ending a tenancy lawfully'],
  },
  {
    id: 'pm302', code: 'PM 302', title: 'Property Budgets & Owner Reporting', level: 'advanced', room: 'oyelaran', needs: ['pm201', 'acct101'],
    blurb: 'The money side of managing: collecting rent, building next year’s budget, explaining this month’s numbers to the owner, and saving for the roof before it leaks.',
    learn: ['Track rent, late fees and delinquency on a resident ledger', 'Build an annual operating budget line by line', 'Write a monthly owner report that explains each variance', 'Plan capital reserves and keep trust money separate'],
    world: 'Owners hire managers to protect an investment. The manager who can explain the numbers, and beat the budget, is the one who is handed the next building.',
    outline: ['Collecting rent: ledgers, late fees and delinquency', 'Building the annual operating budget', 'The monthly owner report and variances', 'Reserves, capital plans and trust accounts'],
  },

  // ---- Construction Management (the Site; plans and specifications at the drafting tables) ----
  {
    id: 'cm101', code: 'CM 101', title: 'Construction Materials & Methods', level: 'basic', room: 'thibodeaux', needs: [],
    blurb: 'How buildings are really put together, from the hole in the ground to the roof: wood, concrete, steel and masonry, what each is good at, and the order the work happens in.',
    learn: ['Name the parts of a building from footing to ridge', 'Explain how wood, concrete, steel and masonry each carry load', 'Put the trades in order, from excavation to final paint', 'Tell sound work from poor work on a site walk'],
    world: 'You cannot estimate, schedule, design, sell or inspect a building you do not understand. Nearly everyone on this peak starts here.',
    outline: ['Site work and foundations: starting below ground', 'Wood framing: floors, walls and roofs', 'Concrete, steel and masonry', 'Closing in: roofing, rough-ins and finishes'],
  },
  {
    id: 'cm102', code: 'CM 102', title: 'Plans & Specifications', level: 'basic', room: 'daneshvar', needs: [],
    blurb: 'Read a set of construction drawings the way builders do: plans, elevations, sections and details, their symbols and scales, and the written specifications that go with them.',
    learn: ['Find your way around a drawing set by its sheet numbers', 'Measure off a plan with an architect’s scale', 'Read symbols, sections, details and schedules', 'Look up a material in the specifications by its division'],
    world: 'Drawings and specifications are part of the contract: what they show is what gets built and paid for. Every trade, estimator, inspector and owner reads them.',
    outline: ['The drawing set: sheets, title blocks and scale', 'Plans, elevations and sections: three views of a building', 'Symbols, details and schedules', 'The specifications and how they tie to the drawings'],
  },
  {
    id: 'cm201', code: 'CM 201', title: 'Construction Estimating', level: 'intermediate', room: 'thibodeaux', needs: ['cm101', 'cm102'],
    blurb: 'Work out what a job will cost before anyone builds it: measuring quantities off the plans, pricing labor, material and equipment, and adding overhead, profit and risk.',
    learn: ['Take off quantities of concrete, lumber and drywall from plans', 'Price labor from crew size and productivity rates', 'Compare subcontractor quotes on an equal footing', 'Add overhead, contingency and profit to reach a bid'],
    world: 'Bid too high and you lose the job; bid too low and you win it and lose money. Every builder, from a remodeler to a highway contractor, lives by the estimate.',
    outline: ['The quantity takeoff: counting what the plans show', 'Pricing labor, material and equipment', 'Subcontractor quotes, overhead and profit', 'Bid day: assembling and checking the number'],
  },
  {
    id: 'cm202', code: 'CM 202', title: 'Construction Scheduling', level: 'intermediate', room: 'thibodeaux', needs: ['cm101'],
    blurb: 'Plan the order and timing of a whole project: breaking the job into activities, linking them, finding the critical path, and keeping the schedule honest as things change.',
    learn: ['Break a project into activities and estimate their durations', 'Draw the network and run a forward and a backward pass', 'Find the critical path and each activity’s float', 'Update a schedule and write a three-week look-ahead'],
    world: 'Every late day costs the builder and the owner money. The critical path method taught here is the standard way large projects are planned everywhere.',
    outline: ['Activities, durations and the work breakdown', 'Logic and the network: what must come first', 'The critical path: forward pass, backward pass, float', 'Bar charts, look-aheads and updating the schedule'],
  },
  {
    id: 'cm203', code: 'CM 203', title: 'Construction Safety (OSHA)', level: 'intermediate', room: 'thibodeaux', needs: ['cm101'],
    blurb: 'How people get hurt on job sites and how to stop it: OSHA’s rules for construction, the four hazards behind most deaths, and running a site where everyone goes home.',
    learn: ['Name OSHA’s Focus Four hazards and a control for each', 'Know when fall protection and trench protection are required', 'Write a job hazard analysis and lead a toolbox talk', 'Explain workers’ rights and employers’ duties under OSHA'],
    world: 'More workers die in construction than in any other U.S. industry, and falls are the leading cause. This is the groundwork for the OSHA 10- and 30-hour cards job sites ask for.',
    outline: ['OSHA, your rights and the Focus Four', 'Falls: ladders, scaffolds, edges and harnesses', 'Trenches, struck-by, caught-between and electricity', 'Running a safe site: hazard analysis and toolbox talks'],
  },
  {
    id: 'cm301', code: 'CM 301', title: 'Construction Contracts & Law', level: 'advanced', room: 'thibodeaux', needs: ['cm201'],
    blurb: 'Who promises what to whom on a project: the ways a job is delivered, the kinds of contract, changes and claims, getting paid, and the liens, bonds and insurance behind it all.',
    learn: ['Compare design-bid-build, design-build and CM at risk', 'Tell lump-sum, cost-plus and unit-price contracts apart', 'Price and document a change order', 'Explain pay applications, retainage, liens and bonds'],
    world: 'Most construction disputes are about money, time and changes, and the contract decides who bears them. Reading it before you sign is the cheapest insurance there is.',
    outline: ['Delivery methods: who hires whom', 'Contract types and the general conditions', 'Changes, delays and claims', 'Getting paid: pay apps, retainage, liens and bonds'],
  },
  {
    id: 'cm302', code: 'CM 302', title: 'Construction Project Management', level: 'advanced', room: 'thibodeaux', needs: ['cm201', 'cm202'],
    blurb: 'Run a job from award to handover: buying out the subcontracts, handling submittals and questions, tracking cost and progress, and closing out so the owner hires you again.',
    learn: ['Write a clear scope of work and buy out a subcontract', 'Manage submittals, RFIs and a change log', 'Track cost and schedule together with earned value', 'Close out a job: punch list, manuals, warranties, final payment'],
    world: 'The project manager answers for time, cost, quality and safety all at once. It is the job most construction graduates grow into.',
    outline: ['Preconstruction and buyout: setting the job up to win', 'Paper that builds: submittals, RFIs and meetings', 'Cost control and earned value', 'Quality, the punch list and closeout'],
  },

  // ---- Civil Engineering (the Strong Floor) ----
  {
    id: 'ce201', code: 'CE 201', title: 'Surveying', level: 'intermediate', room: 'yellowhorse', needs: [],
    blurb: 'Measure the land: heights with a level, angles and distances with a total station, the right-triangle math that turns them into coordinates (taught as you go), and how corners are set.',
    learn: ['Run a level loop and reduce the notes to elevations', 'Measure angles and distances and compute coordinates', 'Close a traverse and judge whether its error is acceptable', 'Read a boundary survey and stake out a building corner'],
    world: 'Nothing is designed, sold or built until someone has measured the ground. Every property line, road and foundation starts with a survey.',
    outline: ['Leveling: finding elevations with a level and rod', 'Angles, distances and the total station', 'Traverses and coordinates: closing the loop', 'Boundaries, stakeout and GPS'],
  },
  {
    id: 'ce301', code: 'CE 301', title: 'Structural Analysis', level: 'advanced', room: 'yellowhorse', needs: ['engr201', 'engr204'],
    blurb: 'Find the forces inside a structure before it is built: how loads travel to the ground, the forces in truss members, shear and bending in beams, and how far things deflect.',
    learn: ['Trace a load path from the roof to the foundation', 'Solve a truss by the method of joints and the method of sections', 'Draw shear and moment diagrams for a beam', 'Estimate a beam’s deflection and check it against a limit'],
    world: 'Every bridge, tower and parking deck was analyzed this way before it was built. It is the heart of structural engineering, and it is on the FE exam.',
    outline: ['Loads and load paths: dead, live, wind and snow', 'Trusses: joints, sections and zero-force members', 'Beams: shear and moment diagrams', 'Deflection, and a first look at indeterminate frames'],
  },
  {
    id: 'ce302', code: 'CE 302', title: 'Geotechnical Engineering', level: 'advanced', room: 'yellowhorse', needs: ['engr204'],
    blurb: 'The engineering of the ground itself: classifying soil, how water moves through it, how much it settles and when it fails — so that what is built on it stays put.',
    learn: ['Classify a soil from a sieve test and its plasticity', 'Compute effective stress above and below the water table', 'Estimate how much a clay layer will settle under a load', 'Size a simple footing from the soil’s bearing capacity'],
    world: 'Everything built sits on soil or rock. The Leaning Tower of Pisa is a soil problem, not a tower problem — and so are most cracked foundations.',
    outline: ['What soil is: grain size, classification, compaction', 'Water in the ground: effective stress and seepage', 'Settlement: why buildings sink, and how much', 'Shear strength, bearing capacity and retaining walls'],
  },
  {
    id: 'ce303', code: 'CE 303', title: 'Transportation Engineering', level: 'advanced', room: 'yellowhorse', needs: ['ce201'],
    blurb: 'Design roads people can use safely: how traffic flows, how far a driver needs to stop, laying out curves and grades, timing a signal, and building pavement that lasts.',
    learn: ['Relate traffic flow, speed and density', 'Compute stopping sight distance and lay out a curve', 'Time a simple traffic signal and judge its level of service', 'Explain what makes a street safer for people walking and biking'],
    world: 'You use this work every day without noticing, which is the point. About 40,000 people die on U.S. roads each year, and better design saves lives.',
    outline: ['Traffic flow: speed, volume and density', 'Sight distance, curves and grades', 'Intersections, signals and level of service', 'Pavement, and streets that are safe for everyone'],
  },
  {
    id: 'ce304', code: 'CE 304', title: 'Water Resources Engineering', level: 'advanced', room: 'yellowhorse', needs: ['engr205'],
    blurb: 'Move water to where it is wanted and away from where it is not: how much rain becomes runoff, flow in channels and pipes, pumps, and sizing storm drains and ponds.',
    learn: ['Estimate peak runoff from a storm with the rational method', 'Size an open channel with Manning’s equation', 'Compute head loss in a pipe and choose a pump', 'Size a detention pond for a new development'],
    world: 'Clean water in, used water out, and floods kept off the streets: no city works without it. Every new subdivision needs a drainage design before it gets a permit.',
    outline: ['Rain to runoff: watersheds and the rational method', 'Open channels and Manning’s equation', 'Pipes under pressure: head loss and pumps', 'Stormwater: inlets, detention and clean water'],
  },
  {
    id: 'ce305', code: 'CE 305', title: 'Concrete & Steel Design', level: 'advanced', room: 'yellowhorse', needs: ['ce301'],
    blurb: 'Turn analysis into real members: the idea of load and resistance factors, sizing a reinforced concrete beam and column, and choosing steel beams, columns and connections.',
    learn: ['Apply load factors and strength reduction factors (LRFD)', 'Design a reinforced concrete beam for bending and shear', 'Select a steel beam and check a column for buckling', 'Detail a simple bolted or welded connection'],
    world: 'This is the work structural engineers put their seal on. The ACI concrete code and the AISC steel specification met here govern buildings across the U.S.',
    outline: ['Factored loads and design strength (LRFD)', 'Reinforced concrete beams: bending and shear', 'Steel beams and columns: yielding and buckling', 'Concrete columns and steel connections'],
  },

  // ---- Urban Planning (the Model City) ----
  {
    id: 'up101', code: 'UP 101', title: 'Intro to Urban Planning & Zoning', level: 'basic', room: 'hoekstra', needs: [],
    blurb: 'Why cities look the way they do, and who decides: the comprehensive plan, the zoning map and code, and how a project gets approved — or stopped.',
    learn: ['Explain what a comprehensive plan and a zoning code each do', 'Read a zoning map and look up what a lot allows', 'Work out setbacks, height and floor area ratio for a site', 'Tell a by-right project from one that needs a variance or rezoning'],
    world: 'Zoning decides what your neighbor can build, how far you commute and what a home costs. Reading it makes you useful in real estate, design and local politics.',
    outline: ['How cities grow, and what planners do', 'The comprehensive plan: a city’s promise to itself', 'Reading the zoning map and the code', 'Getting to yes: permits, variances and hearings'],
  },
  {
    id: 'up201', code: 'UP 201', title: 'Geographic Information Systems (GIS)', level: 'intermediate', room: 'hoekstra', needs: [],
    blurb: 'Make maps that answer questions: layers of points, lines and areas, the data tables behind them, joining census numbers to places, and analysis with buffers and overlays.',
    learn: ['Tell vector from raster data and choose a map projection', 'Join a table of census data to a map of neighborhoods', 'Answer a question with a query, a buffer or an overlay', 'Design a clear map with an honest legend'],
    world: 'Cities, utilities, delivery companies and emergency crews all run on GIS. It is a skill employers ask for by name, and the free program QGIS runs on any computer.',
    outline: ['Layers, features and attribute tables', 'Coordinates and projections: why maps disagree', 'Joining data to places: census tracts and tables', 'Buffers, overlays and maps that tell the truth'],
  },
  {
    id: 'up202', code: 'UP 202', title: 'Transportation Planning', level: 'intermediate', room: 'hoekstra', needs: ['up101'],
    blurb: 'How people get around, and how a city chooses among cars, transit, bikes and feet: why trips happen, street design, transit service, parking, and the tie to land use.',
    learn: ['Explain why people make the trips and choose the modes they do', 'Lay out a street cross-section that serves every user', 'Judge a transit route by its frequency, span and coverage', 'Explain induced demand and what parking rules do to a city'],
    world: 'Transportation is the second-biggest expense for the average U.S. household, after housing. Where the bus runs and how wide the road is shape daily life for decades.',
    outline: ['Why we travel: trips, modes and land use', 'Streets for everyone: lanes, sidewalks and safety', 'Transit that works: frequency, span and coverage', 'Parking, induced demand and paying for it all'],
  },
  {
    id: 'up203', code: 'UP 203', title: 'Housing & Community Development', level: 'intermediate', room: 'hoekstra', needs: ['up101'],
    blurb: 'Why housing costs what it does and what cities can do about it: affordability, supply and zoning, the main subsidy programs, and the history that shaped today’s neighborhoods.',
    learn: ['Measure affordability with area median income and cost burden', 'Explain how zoning and supply affect rents and prices', 'Describe how tax credits and vouchers pay for affordable homes', 'Trace redlining and exclusion to patterns still on the map'],
    world: 'Half of U.S. renter households spend more than 30% of their income on housing. Whoever works on that — at city hall, a nonprofit or a developer — needs these tools.',
    outline: ['Affordability: AMI, cost burden and who is priced out', 'Supply, zoning and the missing middle', 'Paying for affordable homes: tax credits and vouchers', 'Redlining, renewal and community development today'],
  },
  {
    id: 'up301', code: 'UP 301', title: 'Community Engagement & Public Process', level: 'advanced', room: 'hoekstra', needs: ['up101'],
    blurb: 'Planning is done with people, in public: finding who is affected, running a meeting that is fair and useful, listening well, and writing the report decision-makers act on.',
    learn: ['Map a project’s stakeholders, including the ones who stay quiet', 'Tell real participation from the token kind', 'Plan and facilitate a public workshop', 'Write a staff report and present it at a hearing'],
    world: 'The best plan fails if the people it affects had no part in it. Running a calm, fair meeting is a skill for any job that deals with the public.',
    outline: ['Who is at the table? Stakeholders and power', 'The ladder of participation: from telling to sharing', 'Running a workshop: formats, facilitation, hard rooms', 'The staff report and the public hearing'],
  },
  {
    id: 'up302', code: 'UP 302', title: 'Sustainable Cities', level: 'advanced', room: 'hoekstra', needs: ['up101'],
    blurb: 'Plan cities that waste less and weather more: compact growth, cleaner energy and travel, trees and water that cool and drain a city, and getting ready for heat, flood and fire.',
    learn: ['Explain how a city’s shape drives its energy use and emissions', 'Use trees, rain gardens and open ground to handle heat and storms', 'Assess a neighborhood’s climate risks and who bears them', 'Draft a climate action a city council could actually adopt'],
    world: 'Cities hold more than half the world’s people and produce most of its carbon emissions. The fixes are local, practical, and already being built.',
    outline: ['City form and carbon: density, travel and buildings', 'Green infrastructure: trees, rain gardens and shade', 'Climate risk: heat, flood, fire and who is exposed', 'From plan to action: codes, budgets and measuring'],
  },

  // ---- Architecture (the Drafting Room; how buildings work, in the Cutaway Room) ----
  {
    id: 'arch101', code: 'ARCH 101', title: 'Design Studio I', level: 'basic', room: 'daneshvar', needs: [],
    blurb: 'Learn to think and draw like a designer: plan, section and elevation, drawing to scale, building study models, and making a design better through critique.',
    learn: ['Draw a plan, a section and an elevation to scale', 'Build a study model from paper and cardboard', 'Carry one idea through several versions', 'Present your work and put criticism to use'],
    world: 'Studio teaches a way of working — try, test, show, revise — that designers of buildings, products and software all share. You leave with the start of a portfolio.',
    outline: ['Seeing and drawing: line, scale and proportion', 'Plan, section and elevation', 'Models and space: designing in three dimensions', 'The design process and the critique'],
  },
  {
    id: 'arch102', code: 'ARCH 102', title: 'Architectural History & Theory', level: 'basic', room: 'daneshvar', needs: [],
    blurb: 'Thousands of years of building, read for what they still teach: how structure, climate, belief and technology shaped architecture around the world, and the ideas behind modern design.',
    learn: ['Recognize major building traditions and what drove them', 'Explain how the arch, the dome and the steel frame changed building', 'Analyze a famous building from its plan and section', 'Connect a building of today to the ideas behind it'],
    world: 'Every design problem has been faced before. Knowing how others solved it gives you a library to draw on, and makes every city you visit more interesting.',
    outline: ['Stone on stone: post, beam, arch and dome', 'Building traditions around the world', 'Iron, steel, glass and the modern movement', 'After modernism: the ideas in today’s buildings'],
  },
  {
    id: 'arch201', code: 'ARCH 201', title: 'Design Studio II', level: 'intermediate', room: 'daneshvar', needs: ['arch101'],
    blurb: 'Design a small building for a real site: study the place, arrange the rooms and the movement between them, give it a structure, and present it on boards.',
    learn: ['Analyze a site: sun, wind, slope, views and neighbors', 'Turn a client’s list of needs into a workable plan', 'Lay out stairs, exits and accessible routes that meet code', 'Present a project with drawings, a model and a clear story'],
    world: 'This is the core skill of the profession: turning a need and a place into a building. The same steps design a house addition or a public library.',
    outline: ['Site analysis: reading the place', 'Program and plan: arranging rooms and movement', 'Structure, stairs and exits: making it real and legal', 'The final boards: telling a project’s story'],
  },
  {
    id: 'arch202', code: 'ARCH 202', title: 'Building Technology', level: 'intermediate', room: 'seshadri', needs: ['cm101'],
    blurb: 'Building on Materials & Methods, detail the skin of a building: the layers that keep out water, air, vapor and heat, how assemblies are rated for fire, and drawing a wall section.',
    learn: ['Name the four control layers and trace each through a wall', 'Draw a wall section from the footing to the roof edge', 'Detail a window opening so that water drains out, not in', 'Find a building’s construction type and fire ratings in the code'],
    world: 'Buildings fail far more often by leaking than by falling. The designer or builder who can detail a dry, tight wall saves owners a fortune in repairs.',
    outline: ['The four control layers: water, air, vapor, heat', 'The wall section: drawing how it is built', 'Openings and flashing: where buildings leak', 'Fire, construction types and the building code'],
  },
  {
    id: 'arch203', code: 'ARCH 203', title: 'Structures for Architects & Builders', level: 'intermediate', room: 'seshadri', needs: ['math102'],
    blurb: 'How buildings stand up, without calculus: forces and balance, how beams, columns, trusses and arches work, sizing simple members, and resisting wind and earthquakes.',
    learn: ['Trace loads to the ground and find the reactions on a beam', 'Explain tension, compression, bending and buckling', 'Size a wood joist or beam from a span table', 'Choose a structural system and a way to brace it'],
    world: 'Designers and builders who understand structure propose things that can be built, talk sensibly with engineers, and catch mistakes before the concrete is poured.',
    outline: ['Forces, equilibrium and reactions', 'Beams and columns: bending, shear and buckling', 'Trusses, arches and cables: shape as structure', 'Span tables, systems and bracing for wind and quakes'],
  },
  {
    id: 'arch301', code: 'ARCH 301', title: 'Environmental Systems', level: 'advanced', room: 'seshadri', needs: ['arch202'],
    blurb: 'Keep people comfortable with as little energy as possible: read a climate, shape a building for sun, daylight and breeze, then choose the heating, cooling and lighting it still needs.',
    learn: ['Read a climate summary and a sun-path diagram for a site', 'Design shading and daylighting for a room', 'Estimate heat loss through a wall from its R-values', 'Compare heating, cooling and ventilation systems for a building'],
    world: 'Buildings use well over a third of the energy consumed in the U.S. A design that works with its climate costs less to run for as long as it stands.',
    outline: ['Climate and comfort: what the body needs', 'Sun and daylight: orientation, shading and windows', 'Heat flow: insulation, R-values and airtightness', 'Active systems: heating, cooling, air and light'],
  },
  {
    id: 'arch302', code: 'ARCH 302', title: 'Professional Practice', level: 'advanced', room: 'daneshvar', needs: ['arch201'],
    blurb: 'How architecture works as a job: the phases of a project, contracts and fees, codes and liability, working with engineers and builders, and the road to your license.',
    learn: ['Name the phases of a project, from first sketch to construction', 'Read an owner–architect agreement and estimate a fee', 'Run a basic code check: occupancy, exits and accessibility', 'Plan your own path through AXP hours and the ARE'],
    world: 'Talent wins the job; practice keeps the firm alive. This is the business and law you are expected to know on your first day, and on the licensing exam.',
    outline: ['The phases of a project: sketch to ribbon-cutting', 'Clients, contracts and fees', 'Codes, accessibility and the standard of care', 'The firm, ethics and the road to a license'],
  },

  // ---- Architectural Engineering (the Cutaway Room) ----
  {
    id: 'ae301', code: 'AE 301', title: 'Building Mechanical Systems (HVAC)', level: 'advanced', room: 'seshadri', needs: ['engr203'],
    blurb: 'Engineer the air and water inside a building: computing heating and cooling loads, using the psychrometric chart, sizing ducts and equipment, and bringing in enough fresh air.',
    learn: ['Calculate a room’s heating and cooling loads', 'Plot an air-conditioning process on the psychrometric chart', 'Size a duct run and select a fan or air handler', 'Set ventilation rates and compare systems for efficiency'],
    world: 'Heating, cooling and ventilation use more energy than anything else in most buildings. Engineers who design them well are needed in every city and every climate.',
    outline: ['Heating and cooling loads: where the heat comes from', 'Psychrometrics: air, moisture and comfort', 'Air systems: ducts, fans and air handlers', 'Chillers, boilers, heat pumps and fresh air'],
  },
  {
    id: 'ae302', code: 'AE 302', title: 'Building Electrical & Lighting Systems', level: 'advanced', room: 'seshadri', needs: ['phys102'],
    blurb: 'Bring power and light into a building safely: from the utility service through the panels to the outlet, sizing wires and breakers, and designing light people can work under.',
    learn: ['Read a one-line diagram from the service to a branch circuit', 'Size a circuit’s wire and breaker for its load', 'Lay out lighting to a target level with the lumen method', 'Plan controls, emergency power and room for solar'],
    world: 'Every building’s power and light must meet the National Electrical Code. The same skills now wire in solar panels, batteries and car chargers.',
    outline: ['From the utility to the outlet: service and panels', 'Circuits, wire sizes and breakers', 'Lighting design: lumens, footcandles and fixtures', 'Controls, emergency power and solar'],
  },
];

// Seven degrees, each modeled on what accredited U.S. programs ask and boiled down to its
// most important classes. Real Estate carries the business core a real estate degree has
// (economics, accounting, finance, marketing) and, as at schools that teach real estate
// beside construction, a first class in how buildings are built. Property Management is its
// own four classes on the same real estate foundations. Civil Engineering is the plan's
// thirteen. A minor is five classes that hang together: where one of them asks for a class
// of this peak first, that class is in the minor too.
export const MAJORS = [
  { id: 'realestate', name: 'Real Estate', hallId: 'landoffice', open: true,
    about: 'How land and buildings are bought, sold, financed, valued and developed — and how to make an honest living at it.',
    likes: ['money', 'people', 'lead', 'earth'],
    degree: ['re101', 'econ101', 'acct101', 're201', 're202', 're203', 're204', 'fin201', 'cm101', 'mkt201', 'pm201', 're301', 're302'],
    minor: ['re101', 're201', 're202', 're203', 're301'],
    careers: ['Real estate agent', 'Real estate broker', 'Appraiser', 'Mortgage loan officer', 'Real estate investment analyst'] },
  { id: 'propertymgmt', name: 'Property Management', hallId: 'landoffice', open: true,
    about: 'Running buildings well for the people who live in them and the people who own them: leasing, upkeep, the law and the money.',
    likes: ['people', 'lead', 'money'],
    degree: ['re101', 'acct101', 'pm201', 'cm101', 'pm202', 're202', 'pm301', 're201', 'pm302', 'mgt201', 're301', 'mkt201'],
    minor: ['re101', 'pm201', 'pm202', 'pm301', 'pm302'],
    careers: ['Leasing consultant', 'Property manager', 'Community manager', 'Asset manager', 'Facilities manager'] },
  { id: 'constructionmgmt', name: 'Construction Management', hallId: 'builders', open: true,
    about: 'Turning drawings into buildings, on time, on budget and with everyone safe: materials, estimating, scheduling, contracts and running the job.',
    likes: ['build', 'lead', 'hands', 'earth'],
    degree: ['cm101', 'cm102', 'math102', 'ce201', 'acct101', 'cm201', 'cm202', 'cm203', 'arch203', 'mgt201', 'cm301', 'cm302'],
    minor: ['cm101', 'cm102', 'cm201', 'cm202', 'cm203'],
    careers: ['Project engineer', 'Estimator', 'Site superintendent', 'Construction project manager', 'Safety manager'] },
  { id: 'civil', name: 'Civil Engineering', hallId: 'builders', open: true,
    about: 'The engineering a city stands on — structures, soil, roads and water — built on a core of math, physics and mechanics.',
    likes: ['build', 'earth', 'numbers', 'puzzle'],
    degree: ['ce201', 'engr101', 'math201', 'phys101', 'math202', 'engr201', 'engr204', 'engr205', 'ce301', 'ce302', 'ce303', 'ce304', 'ce305'],
    minor: ['engr201', 'engr204', 'ce201', 'ce301', 'ce302'],
    careers: ['Civil engineer', 'Structural engineer', 'Geotechnical engineer', 'Transportation engineer', 'Water resources engineer'],
    also: ['engineering'] },
  { id: 'urbanplanning', name: 'Urban Planning', hallId: 'sawtooth', open: true,
    about: 'How cities decide what gets built where: land use and zoning, maps, streets and transit, housing, and working with the public.',
    likes: ['people', 'justice', 'design', 'earth'],
    degree: ['up101', 'pols101', 'econ101', 'math103', 'envs101', 'up201', 'arch101', 'up202', 'up203', 're101', 'up301', 'up302'],
    minor: ['up101', 'up201', 'up202', 'up203', 'up302'],
    careers: ['City planner', 'Transportation planner', 'GIS analyst', 'Housing policy analyst', 'Community development specialist'] },
  { id: 'architecture', name: 'Architecture', hallId: 'sawtooth', open: true,
    about: 'Designing buildings people want to be in: studio, history, how buildings are made, stand up and stay comfortable, and running a practice.',
    likes: ['design', 'create', 'build', 'hands'],
    degree: ['arch101', 'art101', 'arch102', 'math102', 'cm101', 'cm102', 'arch201', 'arch202', 'arch203', 'up101', 'arch301', 'arch302'],
    minor: ['arch101', 'arch102', 'arch201', 'cm101', 'arch202'],
    careers: ['Architectural designer', 'Licensed architect', 'BIM coordinator', 'Urban designer'] },
  { id: 'archeng', name: 'Architectural Engineering', hallId: 'sawtooth', open: true,
    about: 'The engineering inside buildings: the structure that holds them up, and the heating, cooling, power and light that make them work.',
    likes: ['build', 'design', 'numbers', 'tech'],
    degree: ['arch101', 'cm101', 'math201', 'phys101', 'math202', 'phys102', 'engr201', 'engr203', 'engr204', 'ce301', 'ae301', 'ae302', 'ce305'],
    minor: ['cm101', 'engr203', 'phys102', 'ae301', 'ae302'],
    careers: ['Structural engineer (buildings)', 'HVAC design engineer', 'Electrical and lighting designer', 'Building energy analyst', 'Commissioning engineer'],
    also: ['engineering'] },
];

// The roads to a licensed profession that begin on this peak, as they are in the United
// States. Each state licenses its own agents, architects and contractors, so the steps say
// where to check. (The engineer's license — the FE exam, then the PE — is Ironhold's.)
export const PATHS = [
  { id: 'realtor', title: 'How to become a real estate agent, then a broker', steps: [
    'Start with your state’s real estate commission: each state licenses its own agents. Most ask that you be 18 (19 in a few), and many want a high school diploma.',
    'Take your state’s pre-licensing course. The hours differ widely: 40 in Massachusetts, 63 in Florida, 77 in New York, 135 in California, 180 in Texas.',
    'Apply to the state, pass its background check, and pass the license exam. In most states it has two parts: national principles and your state’s own law.',
    'Choose a sponsoring broker: a new agent may work only under one. Compare training, fees and the commission split. Most agents are paid only when a sale closes.',
    'Join the local association and its MLS, the shared database of listings. Only members of the National Association of REALTORS® may call themselves Realtors.',
    'Know the newest rules: since August 2024, agents on a Realtor MLS sign a written agreement with a buyer before touring a home, stating how the agent is paid.',
    'Keep the license: renew every one to four years with continuing education. Many states add extra “post-licensing” classes before your first renewal.',
    'To become a broker: usually two to four years as an active agent, more courses and a harder exam. Then you may open your own firm and sponsor agents.',
  ] },
  { id: 'architect', title: 'How to become a licensed architect', steps: [
    'Earn a professional degree from a NAAB-accredited program: a five-year Bachelor of Architecture, or a Master of Architecture after another bachelor’s degree.',
    'Open an NCARB Record early; a student may. It tracks your experience and exams and sends them to the state board when you apply for a license.',
    'Complete the AXP, the Architectural Experience Program: 3,740 hours of real work across six practice areas, approved by a supervising architect.',
    'Pass the ARE 5.0, the Architect Registration Examination: six divisions, from running a practice to construction, taken in any order.',
    'Apply to your state’s architecture board. Some states accept extra years of experience in place of the degree, and some add a step, like California’s own exam.',
    'Only now may you call yourself an architect: the title is protected by law in every state. Until then you are a designer working under an architect.',
    'Keep it: renew on your state’s schedule with continuing education in health, safety and welfare. An NCARB Certificate eases licensing in other states.',
  ] },
  { id: 'contractor', title: 'How to become a licensed contractor', steps: [
    'Learn the trade on real jobs first. Licensing boards want proven experience: California, for one, asks four years at journey level within the last ten.',
    'Check who licenses you. Rules differ widely: many states license general contractors statewide; in others, such as Texas, cities do it. Check your state.',
    'Pick the license class that fits your work: general building, general engineering (roads and utilities), or a specialty trade like electrical or roofing.',
    'Pass the exams: usually one on your trade and one on business and law. A number of states accept the NASCLA commercial building exam in place of their own.',
    'Show you can stand behind your work. Most boards ask for a license bond and proof of insurance: general liability, and workers’ compensation for employees.',
    'Register the business and put your license number on every bid, contract and ad. Pull a building permit for each job that needs one.',
    'Stay current: renew on time, take continuing education where your state requires it, and keep your crews’ OSHA 10- and 30-hour training up to date.',
  ] },
];
