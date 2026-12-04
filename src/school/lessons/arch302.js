// ARCH 302 — Professional Practice. Professor Shirin Daneshvar, the Drafting Room
// (the Sawtooth Studios). The phases of a project, the owner–architect agreement
// and how a fee is made, the code check (occupancy, exits, accessibility) and the
// standard of care, and the firm, ethics and the road to a license — the business
// and law of the profession as it is practiced in the U.S. Its stations: 0 the
// demonstration table (reading an agreement), 1 the drafting tables (Imani's
// café plan, a code check), 2 the pin-up wall (the phases' drawings; Imani's
// license record). The shape of a lesson is in ./index.js.

const PAUSE = `Any questions so far? Ask me anything — hold V to talk, or type it.`;

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arch302-1',
    title: `The phases of a project: sketch to ribbon-cutting`,
    minutes: 12,
    goals: [
      `Name the phases of a project and what each one delivers`,
      `Tell which phase a drawing belongs to by what it shows`,
      `Work out how much of a fee has been earned at the end of a phase`,
    ],
    steps: [
      {
        say: `Welcome back to the Drafting Room. Studio taught you to design a building. This class teaches you to deliver one, and get paid for it.`,
        board: {
          title: `ARCH 302 · Lesson 1: The phases of a project`,
          lines: [
            `A building is designed in stages, not all at once`,
            `Each stage ends with something the client approves`,
            `Each stage is more detailed, and costlier to change`,
            `Today: the phases, and what each one delivers`,
          ],
        },
      },
      { say: `Talent wins the job. Practice keeps the firm alive. Most of what I know about practice, I learned by getting it wrong once.` },
      {
        say: `In the U.S., the traditional breakdown is five phases, often with a short stretch of pre-design before them.`,
        board: {
          title: `The phases (the common U.S. breakdown)`,
          lines: [
            `Pre-design: needs, budget, site (sometimes billed apart)`,
            `1. Schematic Design (SD)`,
            `2. Design Development (DD)`,
            `3. Construction Documents (CD)`,
            `4. Bidding or Negotiation · 5. Construction Administration`,
          ],
        },
      },
      { say: `Pre-design is listening. What does the client need, what can they spend, how big is the site? A design built on a wrong answer here is wasted.` },
      {
        say: `Schematic Design is the big idea. You test two or three ways the building could sit and work, and the client chooses a direction.`,
        board: {
          title: `Schematic Design (SD)`,
          lines: [
            `Sketches, bubble diagrams, a site plan, rough floor plans`,
            `A massing model, a few sections and views`,
            `A first cost estimate`,
            `Client picks a direction. Cheapest time to change.`,
          ],
        },
      },
      { say: `Design Development makes the chosen idea real. Walls get thicknesses and materials, the structure gets sizes, and the engineers fit in their systems.` },
      {
        say: `Construction Documents are the set a city permits and a crew builds from. They are the most work of the design phases, and earn the biggest fee share.`,
        board: {
          title: `Construction Documents (CD)`,
          lines: [
            `Dimensioned plans, sections, details, schedules`,
            `The specifications: the written side`,
            `Engineers' sheets joined into one set`,
            `Submitted for the building permit`,
          ],
        },
      },
      {
        check: {
          ask: `A sheet shows the structural grid, wall types, a roof drainage plan and an outline of the mechanical shafts. Which phase is this most likely from?`,
          replies: [`Schematic Design`, `Design Development`, `Bidding`, `Pre-design`],
          right: 1,
          why: `Sizes, materials and systems being fitted together is Design Development. SD shows the idea, and the CD set adds every dimension and detail.`,
        },
      },
      { say: `Then bidding. Contractors price the documents, and you answer questions and issue addenda. Sometimes the owner just negotiates with one builder.` },
      { say: `Delivery methods vary. In design-build, the architect often works for the builder. Here we assume the classic case: you work for the owner.` },
      {
        say: `Construction Administration starts when building does. You are the owner's eyes and the answer desk, and you protect the design.`,
        board: {
          title: `Construction Administration (CA)`,
          lines: [
            `Review submittals: shop drawings, product samples`,
            `Answer RFIs (requests for information) in writing`,
            `Visit the site, write field reports`,
            `Review pay applications; certify substantial completion`,
          ],
        },
      },
      { say: `One thing to say loudly: on a standard contract, the builder controls means and methods and site safety. You observe the work. You do not run the job.` },
      {
        check: {
          ask: `A contractor wants to substitute a cheaper door. During which phase is it formally reviewed, and by what paper?`,
          replies: [`Construction Administration, as a submittal`, `Schematic Design, as a sketch`, `Bidding, as a field report`],
          right: 0,
          why: `Once building starts, a product change comes in writing, as a submittal or substitution request, for the architect to review against the documents.`,
        },
      },
      {
        say: `Why does the order matter? Because change gets pricier. A wall moved in SD costs an eraser. Moved after the concrete is poured, it costs a jackhammer.`,
        board: {
          title: `A typical split of the architect's fee`,
          lines: [
            `SD 15% · DD 20% · CD 40%`,
            `Bidding 5% · Construction Administration 20%`,
            `Splits vary by firm and project: this is one common one`,
            `Fee earned = fee × the percent of phases finished`,
          ],
        },
      },
      {
        solve: {
          title: `Fee earned through CD`,
          prompt: `A project's architectural fee is $240,000, split SD 15%, DD 20%, CD 40%, Bidding 5%, CA 20%. How much of the fee has been earned once CD is finished?`,
          answer: 180000,
          unit: `dollars`,
          hints: [
            `Finished phases: SD, DD and CD. Add their percentages first.`,
            `15% + 20% + 40% = 75%. Now find 75% of $240,000.`,
          ],
          solution: `SD + DD + CD = 15% + 20% + 40% = 75%. 0.75 × $240,000 = $180,000. The last 25% ($60,000) is for bidding and construction administration.`,
          after: `Notice the lesson inside the math: a quarter of the fee is still ahead when the drawings are done. Don't give that work away.`,
        },
      },
      {
        lab: {
          title: `Which phase is this sheet?`,
          at: 2,
          intro: `Come over to the pin-up wall. Imani has three items pinned up with no labels, and she is arguing with herself about which phase each is.`,
          steps: [
            {
              do: `Look at the napkin sketch`,
              see: `A loose bubble diagram on a napkin: a lobby bubble, a classroom wing, an arrow marked sun. No dimensions at all, only a note: three options?`,
            },
            {
              do: `Name the napkin's phase`,
              ask: `Which phase is a bubble diagram with three options from?`,
              replies: [`Construction Documents`, `Schematic Design`, `Construction Administration`],
              right: 1,
              why: `Testing a few big ideas, with no commitments yet, is Schematic Design. Imani is at her best here.`,
            },
            {
              do: `Look at the big set of sheets`,
              see: `A door schedule, flashing details, dimension strings on every wall, and a stamped title block. Beside it is a thick bound book of specifications.`,
            },
            {
              do: `Name that set's phase`,
              ask: `This set is what the city reviews and a builder prices. Which phase?`,
              replies: [`Design Development`, `Pre-design`, `Construction Documents`, `Schematic Design`],
              right: 2,
              why: `Dimensioned drawings, schedules and specifications are Construction Documents. The stamp means a licensed architect stands behind them.`,
            },
            {
              do: `Read the last pinned page`,
              see: `A form titled Request for Information, sent in by the contractor for her bricklayer: Drawing A-301 and the spec disagree on the brick color. Which governs? It is dated three weeks into construction.`,
            },
            {
              do: `Place the RFI`,
              ask: `Who answers this RFI, and in which phase?`,
              replies: [`The architect, in Construction Administration`, `The owner, in Bidding`, `The architect, in Design Development`],
              right: 0,
              why: `Questions from the field come to the architect during Construction Administration, and the answer goes back in writing.`,
            },
          ],
          record: `In your own words: why is the same change cheap in one phase and expensive in another?`,
          after: `Imani is quiet. The napkin and the RFI are the same project, a year apart. Good.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why is the best time to make a big design change during Schematic Design?`,
          look: [`cheap`, `paper`, `drawings`, `built`, `cost`],
          model: `In SD only sketches exist, so a change costs a few hours of drawing. Each later phase adds drawings, engineering and finally construction, so the same change redoes more work and costs more.`,
        },
      },
      { pause: PAUSE },
      { say: `So hold the order in your head: SD, DD, CD, bid, build. Next time, the money that pays for all of it: clients, contracts and fees.` },
    ],
    recap: [
      `The traditional phases are SD, DD, CD, Bidding or Negotiation, then Construction Administration, often after some pre-design.`,
      `Each phase ends in a deliverable the client approves, and each makes change more expensive.`,
      `The CD set and specifications are what the city permits and the builder prices and builds.`,
      `In CA you review submittals, answer RFIs and observe. The contractor controls means, methods and site safety.`,
    ],
    words: [
      { term: `Schematic Design`, means: `the first phase: the big idea tested in sketches, rough plans and a massing model` },
      { term: `Design Development`, means: `the phase that fixes materials, structure and systems for the chosen design` },
      { term: `Construction Documents`, means: `the drawings and specifications used to permit, price and build` },
      { term: `Construction Administration`, means: `the architect's role during building: submittals, RFIs, site visits and pay applications` },
      { term: `RFI`, means: `request for information: a written question from the field that the architect answers` },
      { term: `submittal`, means: `a product sample or shop drawing sent for the architect's review` },
    ],
    homework: {
      deed: `Find a building under construction and name its phase`,
      how: `Find a project near you that has a permit sign out front or a site fence. Photograph it. Write four lines: what you see, which phase of design came before it, what the architect would be doing this week (submittals, RFIs, a site visit), and one question you'd ask the architect. Many cities post permits online, so look up the project's drawings or description if you can.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arch302-2',
    title: `Clients, contracts and fees`,
    minutes: 12,
    goals: [
      `Say what an owner–architect agreement covers and what it leaves out`,
      `Tell basic services from additional services`,
      `Estimate a fee by percentage and by hourly rate with a multiplier`,
    ],
    steps: [
      {
        say: `Every project starts with a handshake and needs a contract before the work does. This lesson is about the paper that keeps a handshake honest.`,
        board: {
          title: `ARCH 302 · Lesson 2: Clients, contracts, fees`,
          lines: [
            `The owner–architect agreement`,
            `Basic services, additional services, reimbursables`,
            `Ways to set a fee`,
            `Today: reading a contract and estimating a fee`,
          ],
        },
      },
      { say: `Early on I drew an extra scheme for a friendly client on a handshake. Nobody remembered agreeing to it, and I wasn't paid. I read contracts now.` },
      {
        say: `In the U.S., many firms use the AIA's standard forms. The owner–architect agreement is one of them, and it has a clear skeleton.`,
        board: {
          title: `What an agreement covers`,
          lines: [
            `Parties, project, and the owner's program and budget`,
            `Scope: the basic services, phase by phase`,
            `Additional services: what is NOT included`,
            `Fee, how it's billed, and reimbursable expenses`,
            `Ownership of drawings, insurance, how disputes are settled`,
          ],
        },
      },
      { say: `Basic services are what the fee already buys. Typically that is the five phases, including coordinating the engineers you hired.` },
      { say: `Additional services are anything else: a redesign after approval, extra site visits, a new building added. They cost extra, with a written okay.` },
      { say: `Reimbursable expenses are real costs, like printing, travel and permit fees, billed to the owner on top of the fee, often with a small markup.` },
      {
        check: {
          ask: `The owner approves SD, then asks for a completely different layout. Under a standard agreement, redoing SD is...`,
          replies: [`An additional service, agreed in writing`, `Part of the basic fee`, `A reimbursable expense`],
          right: 0,
          why: `The basic fee covers one design through its phases. Redesign after approval is new work, so it is an additional service. Get the okay on paper first.`,
        },
      },
      { say: `Ownership matters too. In the standard forms the architect owns the drawings, the instruments of service, and the owner is licensed to use them.` },
      {
        say: `Now the fee. There are four common ways to set it, and the right one depends on how well the project is defined.`,
        board: {
          title: `Four ways to set a fee`,
          lines: [
            `Percentage of construction cost: fee = % × cost`,
            `Fixed (stipulated) sum: set price for defined scope`,
            `Hourly, often "not to exceed": hours × rate`,
            `Per square foot: area × a unit price`,
            `Percentages vary a lot with building type and complexity`,
          ],
        },
      },
      { say: `A percentage fee grows with the building. A fixed fee protects the client but puts the risk on you. Hourly suits the vague early work.` },
      {
        solve: {
          title: `A percentage fee`,
          prompt: `A library will cost $2,500,000 to build. The agreement sets the fee at 8% of construction cost. What is the fee?`,
          answer: 200000,
          unit: `dollars`,
          hints: [
            `8% as a decimal is 0.08.`,
            `0.08 × 2,500,000 = ?`,
          ],
          solution: `Fee = 8% × $2,500,000 = 0.08 × 2,500,000 = $200,000.`,
          after: `Easy to compute, and easy to lose money on if the work is mostly drawing. Percentages are a starting point for judgment.`,
        },
      },
      { say: `Hourly rates hide a lesson. What you bill is not what you pay the person. Salary is only one slice of what an hour of staff costs the firm.` },
      {
        say: `Rent, software, insurance, the person's benefits, and the principal's unbilled time all have to be paid out of billings. A multiplier covers it.`,
        board: {
          title: `Billing rate = direct pay × multiplier`,
          lines: [
            `Direct pay: the person's hourly salary`,
            `Multiplier covers overhead and profit`,
            `Often in the range of 2.5 to 3.5 (it depends on the firm)`,
            `Example: $32 per hour × 3.0 = $96 per hour billed`,
          ],
        },
      },
      {
        check: {
          ask: `A designer earns $30 an hour, and her firm uses a multiplier of 3.0. What does the firm bill for her hour?`,
          replies: [`$33`, `$60`, `$90`, `$300`],
          right: 2,
          why: `30 × 3.0 = $90. That covers her pay, the firm's overhead and a profit. Billing $30 would mean the firm loses money on every hour.`,
        },
      },
      {
        lab: {
          title: `Reading an agreement`,
          at: 0,
          intro: `Come to the demonstration table. I've laid out a mock agreement between an owner and our firm. Let's read it the way a lawyer would.`,
          steps: [
            {
              do: `Read the basic services clause`,
              see: `It lists Schematic Design, Design Development, Construction Documents, Bidding and Construction Administration, and says design includes coordinating the engineers listed in the agreement.`,
            },
            {
              do: `Read the additional services clause`,
              see: `A list: a redesign after approval, more than four site visits during construction, a building addition, and an environmental certification. Next to it: only with the owner's written authorization.`,
            },
            {
              do: `Judge a request`,
              ask: `At month 8 the owner asks you to visit the site every week until the end. Basic or additional?`,
              replies: [`Basic: visits are part of CA`, `Additional: it goes beyond the visits listed`, `A reimbursable expense`],
              right: 1,
              why: `The agreement counts the visits the fee pays for, and weekly visits for months go well past four. That is additional: ask for written authorization and a fee.`,
            },
            {
              do: `Read the fee clause`,
              see: `A fixed fee of $95,000, billed monthly by percent of work done, plus reimbursable expenses at cost plus 10 percent, and a late fee after 30 days.`,
            },
            {
              do: `Check who owns the drawings`,
              ask: `The agreement says the architect retains ownership of the instruments of service. What does the owner get?`,
              replies: [`A license to use them for this project`, `Full ownership after the final payment`, `Nothing: the drawings stay in the firm's files`],
              right: 0,
              why: `The standard approach is a license: the owner can build and maintain this project from them, but may not reuse the design somewhere else without the architect.`,
            },
          ],
          record: `In your own words: what two things should you put on paper before doing work that's outside the contract?`,
          after: `Read the contract before you sign it and again before you cross its edge. It is the cheapest insurance in the firm.`,
        },
      },
      {
        solve: {
          title: `Pricing the work in hours`,
          prompt: `A project needs 120 hours from a $40-per-hour designer and 60 hours from a $55-per-hour project architect. The multiplier is 3.0. What is the total hourly fee?`,
          answer: 24300,
          unit: `dollars`,
          hints: [
            `Direct pay first: 120 × 40, and 60 × 55.`,
            `$4,800 + $3,300 = $8,100 in direct pay. Multiply by 3.0.`,
          ],
          solution: `Designer: 120 × $40 = $4,800. Project architect: 60 × $55 = $3,300. Direct pay = $8,100. × 3.0 = $24,300.`,
          after: `That is a real way to check a fixed fee: build it from hours, then see whether the percentage fee agrees.`,
        },
      },
      {
        note: {
          prompt: `Write your own rule for scope creep: what do you say to a friendly client who asks for one more thing?`,
          example: `"Happy to. I'll send a one-paragraph change authorization with the fee, and we start when you sign it."`,
        },
      },
      { pause: PAUSE },
      { say: `Next: the rules a building must obey, and the standard you are held to. Codes, accessibility and the standard of care.` },
    ],
    recap: [
      `An owner–architect agreement sets scope, fee, ownership of drawings and how problems are handled.`,
      `Basic services are what the fee buys. Anything beyond them is an additional service, agreed in writing before the work.`,
      `A fee can be a percentage of cost, a fixed sum, hourly, or per square foot. Each puts the risk in a different place.`,
      `A billing rate is direct pay times a multiplier that pays for overhead and profit.`,
    ],
    words: [
      { term: `basic services`, means: `the work the base fee covers, usually the standard phases` },
      { term: `additional services`, means: `work beyond the basic services, done only with written authorization and an added fee` },
      { term: `reimbursable expenses`, means: `real costs such as printing, travel and permit fees, billed to the owner on top of the fee` },
      { term: `instruments of service`, means: `the drawings, specs and models the architect prepares; the owner is licensed to use them` },
      { term: `multiplier`, means: `the factor applied to direct pay to get a billing rate that covers overhead and profit` },
      { term: `fixed fee`, means: `a set price for a defined scope, with the risk of overruns on the firm` },
    ],
    homework: {
      deed: `Draft a one-page scope-and-fee letter for an imaginary job`,
      how: `Pick a small made-up project, such as a 600-square-foot backyard studio for a friend. Write one page: the services you'd provide (by phase), what's NOT included, how you'd set the fee (choose one method and show the math), and what a request outside the scope would trigger. Ask a person who has hired a professional to read it, and note what confused them.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arch302-3',
    title: `Codes, accessibility and the standard of care`,
    minutes: 14,
    goals: [
      `Run a basic code check: occupancy group, occupant load and exits`,
      `Apply the main accessibility numbers for ramps and doors`,
      `Explain the standard of care and what negligence means`,
    ],
    steps: [
      {
        say: `A building can be beautiful and still illegal. The code is how a community says what it will accept: safe to exit, safe to enter, safe for everyone.`,
        board: {
          title: `ARCH 302 · Lesson 3: Codes and care`,
          lines: [
            `Which code applies? Check your local building department`,
            `Occupancy, occupant load, exits`,
            `Accessibility: ramps, doors, routes`,
            `The standard of care and liability`,
          ],
        },
      },
      { say: `In the U.S., most places adopt a model code, the International Building Code, then add changes of their own. Check which edition your town uses.` },
      {
        say: `A code check starts with one question: what is this room used for? The answer is the occupancy group, and a letter names it.`,
        board: {
          title: `Occupancy groups (IBC), the main letters`,
          lines: [
            `A assembly (restaurants, theaters) · B business (offices)`,
            `E educational (K–12) · M mercantile (shops)`,
            `R residential · S storage · I institutional · F factory`,
            `Every group brings its own rules for exits and fire`,
          ],
        },
      },
      { say: `Occupant load is next: the number of people a room must be designed to hold. It is floor area divided by a number the code assigns to the use.` },
      {
        say: `The code lists those numbers, called occupant load factors, as square feet per person. Crowded uses have small numbers.`,
        board: {
          title: `Occupant load = area ÷ factor (IBC examples)`,
          lines: [
            `Business offices: 150 gross sq ft per person`,
            `Classrooms: 20 net sq ft per person`,
            `Assembly with tables and chairs: 15 net`,
            `Assembly with chairs only: 7 net`,
            `Standing space: 5 net`,
          ],
        },
      },
      { say: `Gross means the whole floor area inside the walls. Net is the area people actually use, leaving out corridors, restrooms, closets and the like.` },
      {
        check: {
          ask: `An office floor is 4,500 gross square feet at 150 gross sq ft per person. What is its occupant load?`,
          replies: [`3 people`, `30 people`, `300 people`],
          right: 1,
          why: `4,500 ÷ 150 = 30. Area divided by the factor gives people. 3 and 300 are each a slip of one zero, so check your zeros.`,
        },
      },
      {
        say: `Occupant load drives exits. A space with 50 or more occupants generally needs at least two exits. More people means more exits and wider doors.`,
        board: {
          title: `Exits, in brief (IBC)`,
          lines: [
            `Under 50 occupants: one exit often allowed (limits apply)`,
            `50 to 500: two exits · 501 to 1,000: three`,
            `Exits must be spread apart: half the longest diagonal`,
            `(one-third if the building is sprinklered)`,
            `Width: 0.2 inch per person for doors, 0.3 for stairs`,
          ],
        },
      },
      { say: `Why spread them apart? If a fire blocks one door, the people must not all be next to it. Two doors side by side are really one door.` },
      {
        say: `Accessibility is law too. In the U.S., the Americans with Disabilities Act covers places open to the public, and its standards set these numbers.`,
        board: {
          title: `Accessibility numbers (ADA Standards)`,
          lines: [
            `Ramp slope: 1:12 at the steepest (1 inch of rise, 12 of run)`,
            `Ramp: at most 30 inches of rise before a flat landing`,
            `Landings at least 60 inches long, handrails 34–38 in high`,
            `Door: at least 32 inches clear · route: 36 inches wide`,
            `Turning space: a 60-inch circle`,
          ],
        },
      },
      { say: `These are minimums, not goals. A good architect plans access from the first sketch, so the ramp is part of the entry, not bolted on.` },
      {
        lab: {
          title: `A code check on Imani's café`,
          at: 1,
          intro: `Come to the drafting tables. Imani's drawn a corner café with a 24-by-50-foot dining room. Let's check it together.`,
          steps: [
            {
              do: `Choose the occupancy group`,
              ask: `A restaurant dining room is usually which group?`,
              replies: [`B, business`, `A-2, assembly for food and drink`, `M, mercantile`],
              right: 1,
              why: `Places people gather to eat and drink are assembly, Group A-2. Business is for offices, and mercantile is for shops.`,
            },
            {
              do: `Count the occupants`,
              ask: `The room has tables and chairs: 15 net sq ft per person. At 1,200 net sq ft, what's the load?`,
              replies: [`18 people`, `1,800 people`, `80 people`],
              right: 2,
              why: `1,200 ÷ 15 = 80. Eighty is more than 49, so the room needs at least two exits.`,
            },
            {
              do: `Place the two exits`,
              see: `The room is 24 feet by 50 feet, so its longest diagonal is about 55 feet. Imani has drawn two doors both near the south corner.`,
            },
            {
              do: `Check their separation`,
              ask: `The building is not sprinklered. About how far apart must the exits be, at minimum?`,
              replies: [`About 28 feet`, `About 18 feet`, `About 55 feet`],
              right: 0,
              why: `Half the diagonal: 55 ÷ 2 is about 28 feet (one-third, about 18, applies with sprinklers). Imani has to move a door.`,
            },
            {
              do: `Look at the front door`,
              see: `The sidewalk is 21 inches below the café's floor, and Imani drew three steps. A person in a wheelchair cannot get in.`,
            },
            {
              do: `Size a ramp`,
              ask: `An accessible ramp slopes no more than 1:12. For a 21-inch rise, what's its minimum length?`,
              replies: [`7 feet`, `21 feet`, `42 feet`],
              right: 1,
              why: `One inch of rise needs 12 inches of run, so 21 inches of rise needs 252 inches, or 21 feet. A short ramp would be too steep to climb.`,
            },
          ],
          record: `In your own words: what would you change on Imani's plan, and in what order?`,
          after: `Two fixes so far: move a door and add a ramp. Next you would check the door and route widths. A code check takes ten minutes with a pencil.`,
        },
      },
      {
        solve: {
          title: `A ramp to the porch`,
          prompt: `A porch floor is 27 inches above the walk. What's the shortest 1:12 ramp, in feet? (The rise is under 30 inches, so one run is enough.)`,
          answer: 27,
          unit: `feet`,
          hints: [
            `Run = rise × 12.`,
            `27 inches × 12 = 324 inches. Divide by 12 to get feet.`,
          ],
          solution: `Run = 27 in × 12 = 324 in = 27 ft. Add landings at the top and bottom, each at least 60 inches long.`,
          after: `Twenty-seven feet of ramp for under two and a half feet of rise. That is why access must be planned early.`,
        },
      },
      {
        say: `Now the legal question: what are you held to? Not perfection. The law asks what a reasonably careful architect would have done in the same situation.`,
        board: {
          title: `Negligence and the standard of care`,
          lines: [
            `Standard of care: what a reasonably careful architect would do`,
            `Negligence: a duty, a breach, causation, and damages`,
            `Experts usually testify to what is normal practice`,
            `Insurance: professional liability, usually claims-made`,
            `Time limits vary by state: check yours`,
          ],
        },
      },
      { say: `That is why records matter. A written RFI answer, a signed change authorization and a dated field report show what you knew and when.` },
      {
        check: {
          ask: `A roof leaks because the architect specified a roofing system the manufacturer's own guide forbids on that slope. Standard of care?`,
          replies: [`Probably met: the architect isn't a guarantor`, `Probably breached: a careful architect would have checked`, `Irrelevant: only the builder can be negligent`],
          right: 1,
          why: `Checking a product's limits is basic care. The standard isn't perfection, but ignoring the manufacturer's own limits is what a careful architect avoids.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what is the standard of care, and why is it not the same as perfection?`,
          look: [`reasonably`, `careful`, `architect`, `same`, `perfect`],
          model: `The standard of care is what a reasonably careful architect would do in the same situation. The law doesn't demand a flawless building, only that you didn't fall short of normal careful practice.`,
        },
      },
      { pause: PAUSE },
      { say: `Finally, a word about the stamp. When you seal a drawing you say this is mine. Every code number in it is yours to stand behind.` },
    ],
    recap: [
      `A code check runs: occupancy group, occupant load (area ÷ factor), number and spacing of exits, then accessibility.`,
      `Fifty or more occupants generally means two exits, spaced at least half the longest diagonal apart (a third if sprinklered).`,
      `A 1:12 ramp needs a foot of run for each inch of rise, with 60-inch landings and handrails.`,
      `The standard of care is what a reasonably careful architect would do. Written records are your best protection.`,
    ],
    words: [
      { term: `occupancy group`, means: `the code's letter for how a space is used: A assembly, B business, E educational and so on` },
      { term: `occupant load`, means: `the number of people a space must be designed for: area divided by a code factor` },
      { term: `egress`, means: `the way out of a building in an emergency` },
      { term: `ADA`, means: `the Americans with Disabilities Act, the U.S. civil rights law requiring access to public places` },
      { term: `standard of care`, means: `the level of skill a reasonably careful architect would use in the same situation` },
      { term: `negligence`, means: `failing to meet the standard of care, and causing harm` },
    ],
    homework: {
      deed: `Do a ten-minute code and access walk of a public room`,
      how: `Pick a room in a building you use, like a cafeteria, lecture hall or library. Estimate its area by pacing, divide by a plausible factor (15 for tables and chairs, 20 for classrooms), and count its exits. Check one entry for ramp slope and door width using a tape measure. Write down what you found. Check your town's building department site to find which code edition it has adopted.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arch302-4',
    title: `The firm, ethics and the road to a license`,
    minutes: 13,
    goals: [
      `Describe how a firm earns and spends money and measures utilization`,
      `Name the duties in the AIA code of ethics and why a license exists`,
      `Plan your own path through education, AXP hours and the ARE`,
    ],
    steps: [
      {
        say: `The last practice lesson is about you. Who you work for, what you owe, and what has to happen before you can legally call yourself an architect.`,
        board: {
          title: `ARCH 302 · Lesson 4: Firm, ethics, license`,
          lines: [
            `How a firm makes (and loses) money`,
            `Ethics and the public's safety`,
            `The three E's: education, experience, examination`,
            `Today: your own path`,
          ],
        },
      },
      { say: `Most architecture firms are small. Even a famous name has a business to run behind the drawings.` },
      {
        say: `A firm lives on fees. Each hour of staff time is either billable to a project or it is not, and the not-billable hours still cost money.`,
        board: {
          title: `Firm money in brief`,
          lines: [
            `Income: fees and billable hours`,
            `Costs: salaries, rent, software, insurance, marketing`,
            `Utilization = billable hours ÷ paid hours`,
            `Projects can lose money even in a busy firm`,
          ],
        },
      },
      { say: `Targets depend on the role. Design staff bill most of their hours. Principals bill far less: they run the firm and find the next job.` },
      {
        check: {
          ask: `A designer was paid for 2,080 hours this year and billed 1,560 of them to projects. What is the utilization?`,
          replies: [`33%`, `67%`, `75%`, `100%`],
          right: 2,
          why: `1,560 ÷ 2,080 = 0.75, or 75%. The other 520 hours were paid but not billed: holidays, vacation, training and marketing.`,
        },
      },
      {
        say: `Firms are set up in a few ways, and the choice matters for liability and for taxes. Most states want licensed architects in charge.`,
        board: {
          title: `How a firm can be organized`,
          lines: [
            `Sole proprietor: you and the firm are one`,
            `Partnership: shared ownership, shared risk`,
            `LLC or professional corporation: some liability protection`,
            `States set rules on ownership and naming: check yours`,
          ],
        },
      },
      { say: `A company structure never shields you from your own negligence. That is why firms carry professional liability insurance.` },
      { say: `Ethics next. Licensing exists for the public's health, safety and welfare. People can't judge a building's safety, so the state vouches for you.` },
      {
        say: `The AIA's Code of Ethics has six canons, running from general obligations to your duty to the environment.`,
        board: {
          title: `AIA Code of Ethics: six canons`,
          lines: [
            `I General obligations · II Obligations to the public`,
            `III Obligations to the client`,
            `IV Obligations to the profession`,
            `V Obligations to colleagues · VI Obligations to the environment`,
          ],
        },
      },
      { say: `When duties collide, public safety wins. A client may ask you to cut an exit. The answer is no, however much you like them.` },
      {
        check: {
          ask: `A client wants to delete a required second exit to save money. What should the architect do?`,
          replies: [`Delete it if the client signs a waiver`, `Quietly keep it in the drawings`, `Refuse, explain the safety reason, and offer other savings`],
          right: 2,
          why: `Life safety can't be waived by a client. You stay honest with the client, explain, and look for savings that don't put people at risk.`,
        },
      },
      { say: `Now the license. In every U.S. state it rests on three legs, and NCARB, the national council of the state licensing boards, tracks them.` },
      {
        say: `Education means a degree, traditionally from a NAAB-accredited program. Experience is logged hours. Examination is a set of tests.`,
        board: {
          title: `The three E's`,
          lines: [
            `Education: a professional degree (NAAB-accredited path)`,
            `Experience: AXP, 3,740 hours in six practice areas`,
            `Examination: the ARE, six divisions`,
            `Then apply to your state's board for a license`,
          ],
        },
      },
      { say: `The six AXP areas run from practice management to construction and evaluation. The ARE's six divisions follow them. Together they test the whole job.` },
      { say: `Rules change and states differ. Some now allow routes besides the accredited degree. Check NCARB.org and your state board for the current rules.` },
      {
        lab: {
          title: `Imani's license record`,
          at: 2,
          intro: `Come to the pin-up wall. Imani has pinned a printout of her NCARB record next to her thesis boards. Let's plan her road with her.`,
          steps: [
            {
              do: `Read her education line`,
              see: `A Master of Architecture from a NAAB-accredited program, complete. The education leg is done.`,
            },
            {
              do: `Read her experience line`,
              see: `AXP: 2,600 of 3,740 hours logged, spread over the six practice areas, with a note: still light in construction and evaluation.`,
            },
            {
              do: `Work out the hours left`,
              ask: `How many AXP hours does Imani still need?`,
              replies: [`2,600 hours`, `1,140 hours`, `6,340 hours`],
              right: 1,
              why: `3,740 − 2,600 = 1,140 hours. At about 40 hours a week that is a bit more than half a year of full-time work.`,
            },
            {
              do: `Read her exam line`,
              see: `ARE 5.0: four of six divisions passed. Each division is a separate test. NCARB has set time limits for finishing the whole set, and the rule has changed before, so check its current one.`,
            },
            {
              do: `Plan the next step`,
              ask: `What should Imani do about the weak areas in her hours?`,
              replies: [`Wait: they fill in by themselves`, `Ask her employer for tasks in construction and evaluation`, `Skip them and take the exam`],
              right: 1,
              why: `Hours must be earned in each practice area. A project architect can often get her on site visits and submittal review, which fills those areas.`,
            },
          ],
          record: `In your own words: draw your own timeline, from now to your license, with a year on each step.`,
          after: `Many people take longer than they expect. The ones who plan it finish sooner.`,
        },
      },
      {
        solve: {
          title: `Weeks to finish your hours`,
          prompt: `You still need 1,500 AXP hours. Your job lets you log 30 hours a week. How many weeks will it take?`,
          answer: 50,
          unit: `weeks`,
          hints: [
            `Hours needed divided by hours per week.`,
            `1,500 ÷ 30 = ?`,
          ],
          solution: `1,500 hours ÷ 30 hours per week = 50 weeks, about a year. Counting it turns a vague worry into a date.`,
          after: `People get lost in licensure because they never count. Count yours.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why does the public need a license for architects, and what does it protect?`,
          look: [`safety`, `public`, `health`, `welfare`, `cannot`],
          model: `A building's safety is hard for the public to judge. A license, backed by education, experience and exams, tells people the designer is qualified, to protect the health, safety and welfare of everyone who uses the building.`,
        },
      },
      { pause: PAUSE },
      { say: `That is Professional Practice. Know the phases, read the contract, check the code, protect the public, and count your hours.` },
    ],
    recap: [
      `A firm earns from billable hours. Utilization is billable hours divided by paid hours, and unbilled time still costs money.`,
      `Licensing exists to protect public health, safety and welfare, and the AIA code puts the public first.`,
      `The three E's are education, experience (AXP, 3,740 hours) and examination (the ARE).`,
      `States set the final rules. Check NCARB and your state board for the current requirements.`,
    ],
    words: [
      { term: `utilization`, means: `billable hours divided by paid hours, as a percent` },
      { term: `health, safety and welfare`, means: `the public interest that licensing laws are written to protect` },
      { term: `NCARB`, means: `the National Council of Architectural Registration Boards, which tracks the path to a license` },
      { term: `AXP`, means: `the Architectural Experience Program: logged, supervised work hours toward a license` },
      { term: `ARE`, means: `the Architect Registration Examination, taken in divisions` },
      { term: `NAAB`, means: `the National Architectural Accrediting Board, which accredits professional degree programs` },
    ],
    homework: {
      deed: `Write a one-page licensure plan for yourself`,
      how: `Go to ncarb.org and read the pages on education, experience and exams. Then look up your own state board's page. Write one page: your degree path, how you will earn AXP hours (the jobs you'd seek), a rough year-by-year timeline, and three questions you still have. Show it to an architect or a professor.`,
      link: `https://www.ncarb.org`,
    },
  },
];

export const EXAM = [
  {
    ask: `A set of dimensioned drawings, door schedules and a spec book is delivered for a permit and for builders to price. Which phase is this?`,
    replies: [`Schematic Design`, `Design Development`, `Construction Documents`, `Pre-design`],
    right: 2,
    why: `The drawings and specifications that a city permits and a builder prices and builds from are the Construction Documents.`,
  },
  {
    ask: `After the owner approves the design, she asks for a second, different scheme. Under a standard agreement, that is...`,
    replies: [`An additional service, agreed in writing`, `A basic service`, `A reimbursable expense`, `A submittal`],
    right: 0,
    why: `The base fee buys one design through the phases. A new scheme is new work, so get it in writing as an additional service.`,
  },
  {
    ask: `A school will cost $3,000,000 to build. The agreement sets the fee at 7% of construction cost. What is the fee?`,
    replies: [`$21,000`, `$2,100,000`, `$420,000`, `$210,000`],
    right: 3,
    why: `0.07 × $3,000,000 = $210,000. A misplaced decimal point is the usual mistake: check the answer against 10% (that would be $300,000).`,
  },
  {
    ask: `A designer earns $40 an hour and the firm's multiplier is 3.0. What hourly rate does the firm bill for her?`,
    replies: [`$43`, `$120`, `$80`, `$400`],
    right: 1,
    why: `40 × 3.0 = $120. The multiplier turns direct pay into a rate that also covers overhead and profit.`,
  },
  {
    ask: `A 6,000 gross sq ft floor of offices uses a factor of 150 gross sq ft per person. How many occupants must it be designed for?`,
    replies: [`4`, `400`, `40`, `900,000`],
    right: 2,
    why: `6,000 ÷ 150 = 40. Occupant load is area divided by the factor, never multiplied by it.`,
  },
  {
    ask: `A porch is 15 inches above the ground. What is the shortest accessible ramp at the steepest allowed slope of 1:12?`,
    replies: [`15 feet`, `15 inches`, `7.5 feet`, `30 feet`],
    right: 0,
    why: `Run = 15 in × 12 = 180 in, or 15 feet. A shorter ramp would be too steep, and landings add length.`,
  },
  {
    ask: `In a negligence claim against an architect, the question the law asks about the design is...`,
    replies: [`Was it the cheapest?`, `Did the client like it?`, `Was it perfect?`, `Did it meet what a reasonably careful architect would do?`],
    right: 3,
    why: `That is the standard of care. It isn't perfection, and it is usually shown through expert testimony about normal practice.`,
  },
  {
    ask: `On a standard contract, who controls construction means and methods and site safety?`,
    replies: [`The architect`, `The contractor`, `The owner`, `The engineer of record`],
    right: 1,
    why: `The contractor controls how the work is done and keeps the site safe. The architect observes and reviews against the documents, but doesn't run the job.`,
  },
  {
    ask: `A client wants to remove a code-required exit to save money. What is the ethical response?`,
    replies: [`Refuse, explain the safety reason and offer other savings`, `Agree if the client signs a waiver`, `Draw it, but quietly leave it out of the permit set`, `Agree, but add a charge`],
    right: 0,
    why: `Public health, safety and welfare outrank a client's wishes. You can't sign away life safety, but you can help find another way to save.`,
  },
  {
    ask: `Which list names the three requirements for an architect's license?`,
    replies: [`Insurance, a firm and a stamp`, `A portfolio, an interview and a fee`, `Education, experience and examination`, `Ethics, equity and engineering`],
    right: 2,
    why: `Education, experience (AXP) and examination (the ARE). Your state board then issues the license.`,
  },
];
