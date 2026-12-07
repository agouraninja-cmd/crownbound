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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arch302-5',
    title: `Practice: billing a project phase by phase`,
    minutes: 13,
    goals: [
      `Work out an invoice from the percent of each phase that is done`,
      `Price an additional service and its reimbursable expenses`,
      `Catch the billing mistakes that quietly cost a firm money`,
    ],
    steps: [
      {
        say: `Unit 2 is practice. You learned the phases and the fee split. Today you bill a real project month by month, the way a project architect does.`,
        board: {
          title: `ARCH 302 · Lesson 5: Billing by phase`,
          lines: [
            `Most firms bill monthly, by percent complete`,
            `Earned to date − billed before = this invoice`,
            `Extra work is billed apart, once it is signed`,
            `Today: two invoices, and the mistakes to catch`,
          ],
        },
      },
      { say: `Billing is not paperwork after the real work. A firm that bills late or loosely runs out of cash while its drawings are beautiful.` },
      {
        say: `Here is the method. For each phase, take its share of the fee, times how far along it is. Add them up. Subtract what you already billed.`,
        board: {
          title: `Worked case: a $200,000 fee, end of month 4`,
          lines: [
            `SD 15% = $30,000 · 100% done → $30,000`,
            `DD 20% = $40,000 · 25% done → $10,000`,
            `Earned to date: $40,000`,
            `Billed before: $30,000 → this invoice: $10,000`,
          ],
        },
      },
      { say: `Percent complete is a judgment, so base it on something you can show: sheets drawn against sheets planned, or hours spent against hours budgeted.` },
      {
        check: {
          ask: `On the $200,000 fee, DD is now 60% done and SD is finished. Billed before: $40,000. What is this month's invoice?`,
          replies: [`$24,000`, `$14,000`, `$54,000`, `$40,000`],
          right: 1,
          why: `SD $30,000 + DD 60% of $40,000 = $24,000. Earned to date is $54,000. Less the $40,000 already billed leaves $14,000.`,
        },
      },
      { say: `Send the invoice with a one-line progress note per phase. A client who sees what was done pays faster and argues less.` },
      { say: `Now you do one. Take your time, write each phase on its own line, and check the subtraction last.` },
      {
        solve: {
          title: `This month's invoice`,
          prompt: `A fee of $180,000 is split SD 15%, DD 20%, CD 40%, Bidding 5%, CA 20%. SD and DD are finished and CD is 30% done. $63,000 was billed before. What is this month's invoice?`,
          answer: 21600,
          unit: `dollars`,
          hints: [
            `SD = $27,000 and DD = $36,000, both earned in full. CD is 40% of $180,000 = $72,000.`,
            `30% of $72,000 = $21,600. Earned to date = $84,600. Subtract $63,000.`,
          ],
          solution: `SD 0.15 × 180,000 = $27,000. DD 0.20 × 180,000 = $36,000. CD 0.40 × 180,000 = $72,000, 30% done = $21,600. Earned = $84,600. Less $63,000 billed = $21,600.`,
          after: `Right. Notice SD and DD were billed already, so this invoice is only the CD progress. Earned to date, minus billed before.`,
        },
      },
      {
        say: `Now the mistakes. I have made two of these myself, and I have watched good firms make the rest.`,
        board: {
          title: `Billing mistakes to catch`,
          lines: [
            `Billing a phase 100% before the client approved it`,
            `Doing extra work before the change is signed`,
            `Forgetting reimbursables until the project is over`,
            `Guessing percent complete with nothing to show for it`,
            `Sending invoices late: cash is a month behind already`,
          ],
        },
      },
      { say: `Extra work is the big one. A request that sounds small, like one more scheme, is a week of a designer's time. Price it before you start it.` },
      {
        lab: {
          title: `A month's billing packet`,
          at: 0,
          intro: `Come to the demonstration table. Here is one month's billing packet for a clinic. Let's check it before it goes to the client.`,
          steps: [
            {
              do: `Read the progress report`,
              see: `The report says CD is 50% done. The sheet list shows 22 of 60 planned sheets drawn, and the hours log shows 45% of the CD hours spent.`,
            },
            {
              do: `Judge the percent complete`,
              ask: `What percent complete for CD can you best back up?`,
              replies: [`50%: the report says so`, `About 40%: between the sheets and the hours`, `100%: the client is waiting`],
              right: 1,
              why: `22 of 60 sheets is about 37% and the hours say 45%. Something near 40% can be shown. Claiming 50% invites a dispute you cannot win.`,
            },
            {
              do: `Read the extra items`,
              see: `The designer spent 16 hours on a second lobby scheme the client asked for by phone. There is no signed change authorization in the file.`,
            },
            {
              do: `Decide about the 16 hours`,
              ask: `What should the project architect do before billing those 16 hours?`,
              replies: [`Bill them now and explain later`, `Send a written authorization for the client to sign`, `Hide them inside CD progress`],
              right: 1,
              why: `Additional services need written authorization. Send it now, describe the work and the fee, and bill it once it is signed.`,
            },
            {
              do: `Check the reimbursables`,
              see: `A print shop receipt for $250 and a site trip of 120 miles. The agreement says reimbursables are billed at cost plus 10 percent.`,
            },
          ],
          record: `Write the three checks you would run on every invoice before it leaves the office.`,
          after: `Ten minutes of checking saves a month of arguing. Clients pay invoices they understand.`,
        },
      },
      { say: `Now one on your own: an additional service and its expenses, billed together on one invoice.` },
      {
        solve: {
          title: `An additional service, with expenses`,
          prompt: `A signed authorization adds 30 hours at a billing rate of $120 an hour. The firm also spent $400 on printing, billed at cost plus 10%. What is the total for these items?`,
          answer: 4040,
          unit: `dollars`,
          hints: [
            `The service: 30 × $120.`,
            `$3,600 for the service. Printing: $400 × 1.10 = $440. Add them.`,
          ],
          solution: `Service: 30 × $120 = $3,600. Printing: $400 × 1.10 = $440. Total = $3,600 + $440 = $4,040.`,
          after: `Good. Keep each item on its own line so the client sees exactly what was added and why.`,
        },
      },
      {
        say: `Before any invoice leaves, check your own work. These four checks take five minutes.`,
        board: {
          title: `Check your invoice`,
          lines: [
            `Each phase's percent matches sheets or hours`,
            `Earned to date never passes the phase's share`,
            `Extra work has a signed authorization on file`,
            `Total billed so far stays under the whole fee`,
          ],
        },
      },
      {
        check: {
          ask: `Your invoice shows $95,000 earned on DD, but DD's share of the fee is only $80,000. What does that tell you?`,
          replies: [`DD is going well`, `Something is wrong: a phase can't earn more than its share`, `The client owes a bonus`],
          right: 1,
          why: `A phase earns at most its own share. If the math passes it, a percent or a share is wrong, or extra work slipped into the wrong line.`,
        },
      },
      { say: `If a phase runs over its hours, that is not billable. It is a lesson for the next fee. Write it down so the next proposal is better.` },
      {
        note: {
          prompt: `In your own words: write the rule for one month's invoice, and one check you will always run.`,
          example: `Invoice = earned to date minus billed before. I always check that no phase earns past its share.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time you build a fee from the ground up, from the hours, and see whether it is enough.` },
    ],
    recap: [
      `This month's invoice is fee earned to date, phase by phase, minus what was billed before.`,
      `Back percent complete with something you can show: sheets drawn or hours spent.`,
      `Additional services are billed only once authorized in writing. Reimbursables go on their own lines.`,
      `No phase can earn more than its share. If it does, find the mistake before the client does.`,
    ],
    words: [
      { term: `percent complete`, means: `how far along a phase is, used to bill a share of its fee` },
      { term: `earned to date`, means: `the total fee earned so far across all phases` },
      { term: `progress billing`, means: `invoicing each month for the work done that month` },
      { term: `change authorization`, means: `a signed paper that approves extra work and its fee before it starts` },
      { term: `cash flow`, means: `the timing of money coming in and going out of a firm` },
    ],
    homework: {
      deed: `Build a phase-by-phase billing sheet in a spreadsheet`,
      how: `Open a free spreadsheet (Google Sheets or Excel). Make columns: phase, share of fee (%), fee for the phase, percent complete, earned to date. Use a made-up $150,000 fee and the split from class. Add rows for three months, a "billed before" cell and a "this invoice" cell with formulas. Add one line for an additional service. Save the file and check it with the four checks on the board.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arch302-6',
    title: `Practice: building a fee from the hours up`,
    minutes: 13,
    goals: [
      `Build a fee from a staffing plan of tasks, people and hours`,
      `Find the multiplier a firm needs just to break even`,
      `Compare an hours fee with a percentage fee and decide`,
    ],
    steps: [
      {
        say: `Last time you billed a fee. Today you build one. A fee that is too low is a promise to work for free, so we check it two ways.`,
        board: {
          title: `ARCH 302 · Lesson 6: A fee from the hours up`,
          lines: [
            `1. List the tasks, phase by phase`,
            `2. Put people and hours on each task`,
            `3. Direct pay × multiplier = the hours fee`,
            `4. Compare with a percentage fee, then decide`,
          ],
        },
      },
      { say: `The list of tasks and hours is called a staffing plan, or a work plan. Senior people take fewer hours at higher pay. Juniors do most of the drawing.` },
      {
        say: `Here is a worked case, a small clinic renovation.`,
        board: {
          title: `Worked case: staffing plan`,
          lines: [
            `Principal: 40 h × $70 = $2,800`,
            `Project architect: 160 h × $45 = $7,200`,
            `Designer: 300 h × $32 = $9,600`,
            `Direct pay: $19,600 · × 3.0 = $58,800`,
          ],
        },
      },
      { say: `Those dollars are what each person is paid, not their billing rate. The multiplier turns pay into price. Mixing the two is the classic slip.` },
      {
        check: {
          ask: `A staffing plan lists a designer at 100 hours and $35 an hour, with a 3.0 multiplier. What does her work add to the fee?`,
          replies: [`$3,500`, `$10,500`, `$13,500`, `$1,050`],
          right: 1,
          why: `100 × $35 = $3,500 of direct pay, times 3.0 = $10,500. Leaving off the multiplier prices her hour at only what she is paid.`,
        },
      },
      {
        say: `Where does the multiplier come from? Overhead. Divide a year's overhead by a year's direct project pay and you get the overhead rate.`,
        board: {
          title: `The break-even multiplier`,
          lines: [
            `Overhead rate = overhead ÷ direct project pay`,
            `Overhead: rent, software, insurance, benefits, unbilled time`,
            `Break-even multiplier = 1 + overhead rate`,
            `Anything above it is profit`,
          ],
        },
      },
      { say: `If overhead equals one and a half times direct pay, the overhead rate is 1.5. Then 1 plus 1.5 is 2.5, and that only breaks even.` },
      {
        solve: {
          title: `The multiplier that breaks even`,
          prompt: `A firm paid $400,000 of direct project pay last year and had $640,000 of overhead. What multiplier would just break even?`,
          answer: 2.6,
          tolerance: 0.01,
          hints: [
            `Overhead rate = $640,000 ÷ $400,000.`,
            `The rate is 1.6. Break-even multiplier = 1 + 1.6.`,
          ],
          solution: `Overhead rate = 640,000 ÷ 400,000 = 1.6. Break-even multiplier = 1 + 1.6 = 2.6. A multiplier of 3.0 leaves 0.4 of each direct dollar as profit.`,
          after: `So a firm that bids at 2.5 is losing money on every hour, however busy it looks.`,
        },
      },
      { say: `Now compare. The same clinic, a $900,000 construction budget, at a typical 7% for this kind of work, is $63,000. The hours said $58,800.` },
      { say: `Close enough to trust. When the two methods disagree by a lot, one of them is wrong. Find out which before you send the proposal.` },
      { say: `Percentages for a building type come from experience and from published fee surveys. They are a check, not a law.` },
      {
        solve: {
          title: `Your own staffing plan`,
          prompt: `A house addition needs: principal 24 h at $75, project architect 90 h at $48, designer 150 h at $30. The multiplier is 2.8. What is the hours fee?`,
          answer: 29736,
          unit: `dollars`,
          hints: [
            `Direct pay: 24 × 75 = $1,800; 90 × 48 = $4,320; 150 × 30 = $4,500.`,
            `Total direct pay = $10,620. Multiply by 2.8.`,
          ],
          solution: `24 × $75 = $1,800. 90 × $48 = $4,320. 150 × $30 = $4,500. Direct pay = $10,620. × 2.8 = $29,736.`,
          after: `Most firms would round that to a clean number, like $30,000, and say what it covers.`,
        },
      },
      {
        say: `Mistakes in a fee hide in what you forget, not in the math.`,
        board: {
          title: `What fees forget`,
          lines: [
            `Meetings, coordination and redlines take real hours`,
            `Engineers' fees, if you hire them as consultants`,
            `Construction Administration on a long schedule`,
            `Permit rounds: plan check comments to answer`,
            `Reimbursables, and a small contingency`,
          ],
        },
      },
      {
        lab: {
          title: `Checking Imani's staffing plan`,
          at: 1,
          intro: `Come to the drafting tables. Imani built a fee for a small library branch. Let's check it against the list on the board.`,
          steps: [
            {
              do: `Read her task list`,
              see: `Hours for SD, DD and CD drawings, with a line of 20 hours for Construction Administration on a 14-month build. No lines for meetings or permit comments.`,
            },
            {
              do: `Judge the CA hours`,
              ask: `Is 20 hours enough for 14 months of construction?`,
              replies: [`Yes, CA is light work`, `No: site visits, RFIs and submittals alone run far past that`, `CA is never priced`],
              right: 1,
              why: `Even a visit and a few RFIs a month add up to well over a hundred hours in 14 months. CA underpriced is the most common fee mistake.`,
            },
            {
              do: `Look at her rates`,
              see: `She multiplied each person's pay by 3.0, except the engineers' fees, which she copied in at cost with no markup for managing them.`,
            },
            {
              do: `Decide on the consultants`,
              ask: `What do many firms add when they carry an engineer's fee in their own?`,
              replies: [`Nothing at all`, `A modest markup to cover managing and coordinating them`, `The full 3.0 multiplier`],
              right: 1,
              why: `Coordinating consultants takes time and carries risk. A modest markup, often around 10%, is common. The full multiplier would overprice them.`,
            },
          ],
          record: `Write two lines Imani should add to her staffing plan, with a rough number of hours for each.`,
          after: `She is adding them now. A fee built honestly from hours is hard to argue with.`,
        },
      },
      {
        check: {
          ask: `The hours fee is $40,000 and a percentage fee says $70,000. What should you do first?`,
          replies: [`Send $70,000: it is higher`, `Send $40,000: it is cheaper`, `Find why they differ: a task may be missing or the percentage may not fit`],
          right: 2,
          why: `A big gap means one estimate is wrong. Check the task list for missing work and check whether the percentage fits this project.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why does a firm need a multiplier, and what happens if it bills at its break-even multiplier?`,
          look: [`overhead`, `pay`, `profit`, `break even`, `rent`],
          model: `Every hour of staff time also has to pay rent, software, insurance and unbilled time. The multiplier covers that overhead. At break-even the firm pays its bills but makes no profit to save or grow.`,
        },
      },
      { pause: PAUSE },
      { say: `Last, the fee you send is a business decision. You may take a job near cost to win a client, but know that you are doing it.` },
      { say: `Next time we leave money and go back to the code: a full code check on a small building, from occupants to parking.` },
    ],
    recap: [
      `A staffing plan lists tasks, people and hours. Direct pay × multiplier gives the hours fee.`,
      `Overhead rate = overhead ÷ direct pay. Break-even multiplier = 1 + overhead rate.`,
      `Check an hours fee against a percentage fee. A big gap means something is missing or wrong.`,
      `Fees go wrong in what they forget: meetings, CA, permit rounds, consultants and reimbursables.`,
    ],
    words: [
      { term: `staffing plan`, means: `a list of tasks with the people and hours each one needs` },
      { term: `direct pay`, means: `what staff are paid for hours worked on a project, before any multiplier` },
      { term: `overhead`, means: `costs not billed to a project: rent, software, insurance, benefits, unbilled time` },
      { term: `overhead rate`, means: `overhead divided by direct project pay` },
      { term: `break-even multiplier`, means: `1 plus the overhead rate: the multiplier that covers costs with no profit` },
      { term: `consultant`, means: `an engineer or specialist hired by the architect for part of the work` },
    ],
    homework: {
      deed: `Build a staffing plan and fee for a made-up project`,
      how: `In a spreadsheet, make a staffing plan for an imaginary 1,500-square-foot house remodel: rows for each phase's tasks (include meetings, permit comments and CA visits), columns for person, hours, pay rate, direct pay. Apply a multiplier of 3.0. Then compute a percentage fee at 10% of a $300,000 budget. Write two sentences on why they differ. Save the file.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arch302-7',
    title: `Practice: a full code check on a small building`,
    minutes: 14,
    goals: [
      `Find the occupant load of a building with more than one use`,
      `Size the egress width and count the exits it needs`,
      `Check accessible parking and an accessible route`,
    ],
    steps: [
      {
        say: `In lesson 3 you checked one room. Real buildings mix uses. Today you check a small community center from its rooms to its parking lot.`,
        board: {
          title: `ARCH 302 · Lesson 7: A full code check`,
          lines: [
            `1. Each space: its use and its load factor`,
            `2. Add up the occupant load`,
            `3. Exits: how many, how far apart, how wide`,
            `4. Accessibility: route, doors, parking, restrooms`,
          ],
        },
      },
      { say: `We use IBC numbers, as most U.S. towns do. Your own town may have amended them, so the first line of any real check names the code edition.` },
      {
        say: `Worked case first. The community center has three spaces, each with its own load factor.`,
        board: {
          title: `Worked case: the community center`,
          lines: [
            `Meeting room, chairs only: 1,400 net ÷ 7 = 200`,
            `Offices: 1,500 gross ÷ 150 = 10`,
            `Kitchen (commercial): 400 gross ÷ 200 = 2`,
            `Total occupant load: 212`,
          ],
        },
      },
      { say: `Round each space up to a whole person, then add. Never run the whole building at one factor: a meeting room is far more crowded than an office.` },
      {
        check: {
          ask: `The meeting room is rearranged with tables and chairs, at 15 net square feet a person. What is its new load?`,
          replies: [`About 93 people`, `About 200 people`, `About 21 people`, `About 1,400 people`],
          right: 0,
          why: `1,400 ÷ 15 = 93.3, so 94 when rounded up. Tables take room, so fewer people fit. The design must work for the crowded layout if it might be used.`,
        },
      },
      { say: `Now the exits. With 200 people in the meeting room, it needs two exits by itself. The building's total sets the egress width.` },
      {
        say: `Egress width is the load times a factor: 0.2 inch a person for doors and level paths, 0.3 for stairs. Sprinklers can lower these in some cases.`,
        board: {
          title: `Egress width (IBC, typical)`,
          lines: [
            `Doors and corridors: 0.2 inch × occupants`,
            `Stairs: 0.3 inch × occupants`,
            `Each door: at least 32 inches clear`,
            `Lose one exit: at least half the width must remain`,
          ],
        },
      },
      {
        solve: {
          title: `Egress width for the meeting room`,
          prompt: `The meeting room's occupant load is 200. At 0.2 inch per person, what total clear door width do its exits need, in inches?`,
          answer: 40,
          unit: `inches`,
          hints: [
            `Width = occupants × 0.2.`,
            `200 × 0.2 = ?`,
          ],
          solution: `200 × 0.2 = 40 inches of total clear width. Two doors of 32 inches clear give 64, and losing one still leaves 32, which is more than half of 40.`,
          after: `In practice the 32-inch minimum door governs small rooms. The math matters for big ones.`,
        },
      },
      { say: `Inside the building, the route must also work: 36 inches wide, doors 32 inches clear, and a 60-inch circle to turn in each restroom.` },
      { say: `Here is a mistake I see in every studio: two exits placed side by side. Check the separation, half the diagonal, a third with sprinklers.` },
      {
        say: `Accessibility on the site starts in the parking lot. The ADA Standards set how many accessible spaces a lot needs.`,
        board: {
          title: `Accessible parking (2010 ADA Standards)`,
          lines: [
            `1–25 spaces: 1 accessible · 26–50: 2`,
            `51–75: 3 · 76–100: 4`,
            `At least 1 in 6 accessible spaces is van-accessible`,
            `Nearest the accessible entrance, on an accessible route`,
          ],
        },
      },
      {
        lab: {
          title: `The community center's site and restroom`,
          at: 1,
          intro: `Come to the drafting tables. Imani drew the site plan and the restrooms. Check them with me, line by line.`,
          steps: [
            {
              do: `Count the parking`,
              ask: `The lot has 60 spaces. How many must be accessible?`,
              replies: [`1`, `2`, `3`, `6`],
              right: 2,
              why: `51 to 75 spaces needs 3 accessible spaces, and at least one of them van-accessible.`,
            },
            {
              do: `Check where they are`,
              see: `The three accessible spaces are at the far end of the lot, 300 feet from the entrance, across a drive with a curb and no curb ramp.`,
            },
            {
              do: `Fix the location`,
              ask: `What's the right fix?`,
              replies: [`Leave them: the count is right`, `Move them to the shortest accessible route to the entrance`, `Add a sign at the far end`],
              right: 1,
              why: `The count is only half the rule. Accessible spaces belong on the shortest accessible route to an accessible entrance, with curb ramps where needed.`,
            },
            {
              do: `Measure the restroom`,
              see: `The single-user restroom is 5 feet by 7 feet. The door swings in over the clear floor space, and the grab bars are drawn at 40 inches high.`,
            },
            {
              do: `Check the grab bars`,
              ask: `The ADA sets grab bar height at 33 to 36 inches. Are hers right?`,
              replies: [`Yes`, `No, they're too high and must come down`],
              right: 1,
              why: `40 inches is above the 33–36 inch range. A bar too high gives no leverage to someone moving from a wheelchair.`,
            },
          ],
          record: `List every fix you found today on the community center, in the order you'd make them.`,
          after: `A clean code check is a list, not a feeling. Write it, date it, and keep it with the project file.`,
        },
      },
      {
        say: `Check your own code check. These are the slips that real plan reviewers catch.`,
        board: {
          title: `Catch these before the city does`,
          lines: [
            `One factor for a building of many uses`,
            `Net and gross mixed up`,
            `Two exits too close together`,
            `Parking counted right, but placed wrong`,
            `No code edition named on the sheet`,
          ],
        },
      },
      {
        check: {
          ask: `A sheet's code summary lists an occupant load but no code edition. Why does that matter?`,
          replies: [`It doesn't`, `Numbers and rules change between editions, and towns amend them`, `Only engineers need the edition`],
          right: 1,
          why: `Factors and rules change from edition to edition, and towns amend the model code. The reviewer needs to know which book you used.`,
        },
      },
      {
        note: {
          prompt: `Write the order of your own code check as a short checklist you could tape above your desk.`,
          example: `Edition and amendments · use of each space · load per space · total · exits: number, spacing, width · route, doors, parking, restrooms.`,
        },
      },
      { pause: PAUSE },
      { say: `When the code is unclear, ask the building department early. A short written answer from the city beats a guess you defend later.` },
      { say: `A code check is a habit. Do it at every phase, not just before the permit. Next time: ethics and records in hard cases.` },
    ],
    recap: [
      `Find each space's load with its own factor, round up, then add for the building's total.`,
      `Egress width is the load times 0.2 inch for doors and 0.3 for stairs, with 32-inch doors at least.`,
      `Accessible parking is counted from the lot size and placed on the shortest accessible route to the entrance.`,
      `Name the code edition, check net against gross, and check exit spacing every time.`,
    ],
    words: [
      { term: `mixed use`, means: `a building with spaces of different occupancy uses, each checked with its own factor` },
      { term: `egress width`, means: `the total clear width of exits needed, from the occupant load times a factor` },
      { term: `van-accessible`, means: `an accessible parking space with a wider aisle and enough height for a lift-equipped van` },
      { term: `accessible route`, means: `a continuous path a wheelchair user can travel: firm, wide enough and free of steps` },
      { term: `grab bar`, means: `a fixed bar beside a toilet, mounted 33 to 36 inches high under the ADA Standards` },
    ],
    homework: {
      deed: `Run a code and parking check of a real building you use`,
      how: `Choose a public building near you, like a library, clinic or store. Count its parking spaces and its accessible spaces, and see whether they're on the shortest route to the entrance. Pace off one main room and work out its occupant load. Count its exits and judge their spacing. Write a one-page checklist with what you found. Look only; ask staff before measuring inside.`,
      link: `https://www.access-board.gov/ada/`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arch302-8',
    title: `Practice: ethics and the written record`,
    minutes: 13,
    goals: [
      `Judge common ethical problems by the duty that comes first`,
      `Write a short confirming email after a decision made by phone`,
      `Keep the records that protect you and the client`,
    ],
    steps: [
      {
        say: `Last practice lesson. Ethics and records belong together: the right choice, and proof that you made it.`,
        board: {
          title: `ARCH 302 · Lesson 8: Ethics and the record`,
          lines: [
            `Public safety first, then the client, then the firm`,
            `Tell the truth, disclose conflicts, keep promises`,
            `If it isn't written down, it didn't happen`,
            `Today: hard cases, and a confirming email`,
          ],
        },
      },
      { say: `Most ethical problems in practice are small and quiet. A favor, a shortcut, a phone call nobody writes down. That's where careers go wrong.` },
      {
        say: `Here are the cases I see most. Each has a clear duty behind it.`,
        board: {
          title: `Common cases`,
          lines: [
            `A supplier offers a gift while you choose products`,
            `Your cousin bids on your client's project`,
            `A client asks you to stamp drawings you didn't supervise`,
            `A colleague's design shows up in your portfolio`,
          ],
        },
      },
      { say: `The gift: decline anything that could sway your judgment. The cousin: tell the client in writing and let them decide. Both are about trust.` },
      { say: `The stamp: seal only work done under your responsible control. Sealing someone else's drawings is plan stamping, and boards revoke licenses for it.` },
      {
        check: {
          ask: `A portfolio shows a building designed by a team you were on. What is the honest way to show it?`,
          replies: [`As your own design`, `Credit the firm and say exactly what your role was`, `Leave out the firm's name`],
          right: 1,
          why: `Credit the firm and the team, and name your part: "designed the entry and drew the CD set." Taking credit for others' work breaks the code and is easy to discover.`,
        },
      },
      {
        say: `Now records. The decisions on a project are often made by phone or on site. Each one needs a line of writing the same day.`,
        board: {
          title: `Records that protect everyone`,
          lines: [
            `Meeting minutes: who, what was decided, by when`,
            `Confirming emails after a phone decision`,
            `Field reports with date, weather, photos`,
            `Logs: RFIs, submittals, changes, with dates`,
          ],
        },
      },
      { say: `A confirming email is short. It states the decision, who made it, what it changes, and asks the reader to reply if they understood it differently.` },
      {
        say: `Write facts, not feelings. Never write blame in a project email. Emails are read later by people who were not there, sometimes by lawyers.`,
        board: {
          title: `A confirming email`,
          lines: [
            `Subject: project, topic, date`,
            `What was decided, and by whom`,
            `What it changes: drawings, cost, schedule`,
            `"If you understood this differently, reply by Friday"`,
          ],
        },
      },
      {
        code: {
          title: `Confirm a decision made by phone`,
          kind: 'write',
          prompt: `This morning the owner, Ms. Ortiz, told you by phone to change the lobby floor from tile to sealed concrete to save money. Write the confirming email: decision, who made it, what it changes, and a request to reply if anything is wrong.`,
          starter: `hey, like we said on the phone you want the concrete thing. hopefully thats ok and the builder doesnt mess it up again.`,
          tests: [
            { name: `Between 50 and 150 words`, words: [50, 150] },
            { name: `Names the owner`, uses: 'Ortiz' },
            { name: `States the change: tile to sealed concrete`, uses: 'tile[\\s\\S]*concrete|concrete[\\s\\S]*tile', flags: 'i' },
            { name: `Says what it affects (drawings, cost or schedule)`, uses: 'drawing|cost|schedule|price|sheet', flags: 'i' },
            { name: `Asks for a reply if understood differently`, uses: 'reply|let me know|respond', flags: 'i' },
            { name: `No blame or slang`, lacks: '\\bmess|\\bhey\\b|hopefully|\\bthing\\b', flags: 'i' },
          ],
          hints: [
            `Start with a subject line: the project, "Lobby floor", and today's date.`,
            `One sentence each: the decision and who made it, what it changes (the finish schedule, the cost), and "If you understood this differently, please reply by Friday."`,
          ],
          solution: `Subject: Clinic renovation, lobby floor change, May 6

Ms. Ortiz,

This confirms our phone call this morning. You decided to change the lobby floor from porcelain tile to sealed concrete to reduce cost. I will revise the finish schedule on sheet A-601 and ask the contractor to price the change. We expect a credit, and no change to the schedule.

If you understood this differently, please reply by Friday.

Thank you,
Dana Reyes`,
          review: `A good confirming email is factual, short, names who decided, states the change and its effect on drawings, cost or schedule, and invites a correction. No blame.`,
          after: `That email took three minutes. In a dispute a year from now, it is worth a week of argument.`,
        },
      },
      {
        check: {
          ask: `Which line does NOT belong in a project email?`,
          replies: [`"The revised sheet will be issued Monday."`, `"The contractor clearly doesn't read drawings."`, `"Please reply if you understood this differently."`],
          right: 1,
          why: `It is blame, not fact, and it may be read by people who were not there. State what happened and what will be done.`,
        },
      },
      { say: `Send it the same day, while everyone remembers. A confirming email a month late is a memory, not a record.` },
      { say: `Keep your records where the team can find them: one project folder, one RFI log, one submittal log. A record nobody can find protects no one.` },
      {
        explain: {
          ask: `In your own words: when a client and public safety pull in different directions, what do you do, and how do you record it?`,
          look: [`safety`, `public`, `explain`, `writing`, `alternatives`],
          model: `Public safety comes first. I explain the risk to the client, offer other ways to meet their goal, and confirm the decision in writing so there is a record of what was advised and decided.`,
        },
      },
      { pause: PAUSE },
      { say: `And if you made a mistake, say so early and in writing, with the fix. Hiding an error is how a small problem becomes a claim.` },
      { say: `That's Unit 2. Next unit we go on the job: real clients, real permits, real construction, and what to do when things go wrong.` },
    ],
    recap: [
      `Public safety first. Disclose conflicts in writing, decline gifts that could sway you, and credit others' work.`,
      `Seal only work done under your responsible control. Plan stamping costs licenses.`,
      `Confirm every phone or site decision in writing the same day: the decision, who made it, what it changes.`,
      `Write facts, never blame, and keep records in one place the team can find.`,
    ],
    words: [
      { term: `conflict of interest`, means: `a personal interest that could sway your judgment for a client; disclose it in writing` },
      { term: `responsible control`, means: `the direct supervision a licensed architect must have over work they seal` },
      { term: `plan stamping`, means: `sealing drawings you did not prepare or supervise; forbidden and grounds for discipline` },
      { term: `confirming email`, means: `a short written record of a decision made in person or by phone` },
      { term: `meeting minutes`, means: `a written record of who attended, what was decided and what happens next` },
    ],
    homework: {
      deed: `Send a real confirming email after a decision`,
      how: `This week, after any real decision made by talking (a club meeting, a group project, a plan with family), send a short confirming email or message: what was decided, who decided it, what it changes, and "reply if you understood this differently." Keep a copy. Note whether anyone replied with a correction.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arch302-9',
    title: `On the job: the first client meeting and the proposal`,
    minutes: 13,
    goals: [
      `Run a first meeting that finds the client's needs, budget and timeline`,
      `Turn the meeting into a scope, an exclusions list and a fee`,
      `Write the short cover email that sends a proposal`,
    ],
    steps: [
      {
        say: `Unit 3 is the job as it's really done. Our first client: a food pantry that has bought a 2,400-square-foot storefront and wants it renovated.`,
        board: {
          title: `ARCH 302 · Lesson 9: The first meeting`,
          lines: [
            `Client: a nonprofit food pantry`,
            `Site: a 2,400 sq ft storefront it already owns`,
            `Goal: a pantry, a small office, an accessible restroom`,
            `Today: the meeting, the proposal and its email`,
          ],
        },
      },
      { say: `The pantry's director, Mr. Okoye, calls because a board member knows me. That is how most work comes: someone trusts someone.` },
      {
        say: `A first meeting has one job: understand the project well enough to propose. Listen far more than you talk, and take notes.`,
        board: {
          title: `Questions for a first meeting`,
          lines: [
            `What happens in the space, and who uses it?`,
            `What is the budget for construction, and its source?`,
            `When must it open? Any grant deadlines?`,
            `Who decides, and who signs?`,
            `Any drawings, surveys or past permits?`,
          ],
        },
      },
      { say: `Ask about money directly. A grant may pay for the work, and grants often have their own rules and deadlines. Better to hear that today.` },
      { say: `Ask who decides. A nonprofit may have a director who talks to you and a board that votes. Your proposal must reach the people who sign.` },
      {
        check: {
          ask: `Mr. Okoye says the board approves anything over $10,000. Who should your proposal be addressed to and approved by?`,
          replies: [`Mr. Okoye alone`, `The board, through Mr. Okoye`, `The building department`, `The contractor`],
          right: 1,
          why: `The fee will pass $10,000, so the board must approve it. Address it to Mr. Okoye, who will take it to the board, and say who signs.`,
        },
      },
      {
        say: `After the meeting, write the proposal. It is short, and every line answers a question the client will ask.`,
        board: {
          title: `A proposal's parts`,
          lines: [
            `Understanding: the project in the client's words`,
            `Scope: services by phase · Exclusions: what is not in it`,
            `Assumptions: budget, schedule, drawings provided`,
            `Fee, billing and reimbursables`,
            `Next step: sign the agreement, often an AIA form`,
          ],
        },
      },
      {
        say: `Exclusions protect both sides. For a storefront: a structural engineer if walls are moved, a survey, hazardous material testing, and furniture.`,
        board: {
          title: `Pantry exclusions (examples)`,
          lines: [
            `A land or boundary survey`,
            `Structural engineering, if walls are moved`,
            `Asbestos and lead paint testing (licensed specialists)`,
            `Furniture, shelving and equipment selection`,
          ],
        },
      },
      { say: `Older buildings may hold asbestos or lead paint. Testing is done by licensed specialists, never by you. Write it as an exclusion and a recommendation.` },
      {
        solve: {
          title: `A first fee for the pantry`,
          prompt: `The pantry's construction budget is $480,000. For a renovation like this, your firm's experience suggests a fee of 10% of construction cost. What fee do you start from?`,
          answer: 48000,
          unit: `dollars`,
          hints: [
            `10% as a decimal is 0.10.`,
            `0.10 × 480,000 = ?`,
          ],
          solution: `0.10 × $480,000 = $48,000. Check it next against a staffing plan, as in lesson 6, before you send it.`,
          after: `Renovations often run a higher percentage than new work: existing conditions take time to measure and surprise you.`,
        },
      },
      { say: `For a nonprofit, you may choose to discount. If you do, show the full fee and the discount, so the board knows the real value of the work.` },
      {
        check: {
          ask: `Which item belongs under exclusions in the pantry proposal?`,
          replies: [`Construction Documents`, `Testing for asbestos and lead paint`, `Coordinating the permit`, `Answering RFIs`],
          right: 1,
          why: `Hazardous material testing is done by licensed specialists and priced separately. The other three are normal architectural services.`,
        },
      },
      { say: `Send the proposal within a few days of the meeting, while the client is still excited. A week of silence reads as a lack of interest.` },
      { say: `The proposal goes with a short cover email. It does not repeat the proposal. It thanks, summarizes, and asks for the next step.` },
      {
        code: {
          title: `The cover email for the pantry proposal`,
          kind: 'write',
          prompt: `Write the email that sends your proposal to Mr. Okoye. In three to five short paragraphs: thank him, sum up the scope, give the fee and what is not included, and name the next step.`,
          starter: `Here is the proposal. Let me know.`,
          tests: [
            { name: `Between 90 and 200 words`, words: [90, 200] },
            { name: `A greeting, three to five paragraphs, a sign-off`, paragraphs: [4, 7] },
            { name: `Addresses Mr. Okoye`, uses: 'Okoye' },
            { name: `Gives the fee in dollars`, uses: '\\$\\s?\\d' },
            { name: `Says what is not included`, uses: 'not include|exclud', flags: 'i' },
            { name: `Names the next step`, uses: 'next step|sign|board', flags: 'i' },
          ],
          hints: [
            `Paragraph 1: thanks for the meeting. Paragraph 2: the scope in a sentence or two. Paragraph 3: the fee and the main exclusions.`,
            `Last paragraph: "The next step is for the board to review and sign the agreement. I'm glad to attend the meeting to answer questions."`,
          ],
          solution: `Dear Mr. Okoye,

Thank you for showing me the storefront on Tuesday. It was good to learn how the pantry serves families each week.

Attached is our proposal. It covers design through construction for the new pantry room, the office and an accessible restroom, including the permit and site visits during construction.

Our fee is $48,000, billed monthly. The proposal does not include a survey, a structural engineer if walls are moved, or testing for asbestos and lead paint, which a licensed specialist should do before work begins.

The next step is for the board to review and sign the agreement. I would be glad to attend the board meeting to answer questions.

Sincerely,
Dana Reyes`,
          review: `A good cover email is short and warm, sums up the scope without repeating the proposal, states the fee and the key exclusions, and asks for one clear next step.`,
          after: `Short and clear. A board member can read it in a minute and know what they are voting on.`,
        },
      },
      {
        note: {
          prompt: `Write the five questions you will always ask in a first meeting, in your own order.`,
          example: `What happens here? What is the budget and where is it from? When must it open? Who decides and signs? What drawings exist?`,
        },
      },
      { pause: PAUSE },
      { say: `If the board signs, we draw. Next time the drawings go to the city: the permit, plan review and answering comments.` },
    ],
    recap: [
      `A first meeting finds the use, the budget and its source, the deadline, who decides, and what drawings exist.`,
      `A proposal states the understanding, scope, exclusions, assumptions, fee and the next step.`,
      `Hazardous materials testing and engineering beyond your scope are exclusions, done by licensed specialists.`,
      `The cover email is short: thanks, scope in a sentence, fee and exclusions, the next step.`,
    ],
    words: [
      { term: `proposal`, means: `a short document offering services: scope, exclusions, assumptions and fee` },
      { term: `exclusions`, means: `services or costs a proposal clearly leaves out` },
      { term: `assumptions`, means: `the facts a proposal is based on, such as the budget and schedule` },
      { term: `decision-maker`, means: `the person or board with the authority to approve and sign` },
      { term: `existing conditions`, means: `what is already built on a site, measured and drawn before a renovation` },
    ],
    homework: {
      deed: `Interview someone about a space they want to change`,
      how: `Ask a friend, relative or club leader about a room they'd like to improve (a bedroom, a club room, a shop). Ask the five first-meeting questions and take notes. Then write a half-page summary: their goal in their words, the budget, the deadline, who decides, and three things you'd exclude. You are practicing listening, not offering real services.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arch302-10',
    title: `On the job: the permit and plan review`,
    minutes: 13,
    goals: [
      `Describe how a permit application moves through plan review`,
      `Read plan check comments and decide how to answer each one`,
      `Write a clear response to a plan check comment`,
    ],
    steps: [
      {
        say: `The pantry's board signed. The drawings are done. Today they go to the city for a building permit, and the city answers with comments.`,
        board: {
          title: `ARCH 302 · Lesson 10: Permit and plan review`,
          lines: [
            `Apply: drawings, forms, fees, often online`,
            `Plan review: building, fire, zoning and more`,
            `Comments come back: answer every one`,
            `Resubmit until approved, then the permit is issued`,
          ],
        },
      },
      { say: `Every city runs this a little differently, so start at the building department's website. Many now take drawings only as PDFs through a portal.` },
      {
        say: `Reviewers check the set against the codes. On a storefront like this, several people may each read it.`,
        board: {
          title: `Who reviews a typical set`,
          lines: [
            `Building: occupancy, exits, accessibility, construction type`,
            `Fire: alarms, sprinklers, extinguishers, fire lanes`,
            `Zoning: use allowed, parking, signs`,
            `Others as needed: health, energy, public works`,
          ],
        },
      },
      { say: `Review takes weeks, sometimes months. Put it in the schedule from the start and tell the client: a pantry with a grant deadline needs that warning.` },
      {
        check: {
          ask: `Which reviewer most likely writes: "Show the number of required parking spaces for the new use"?`,
          replies: [`Fire`, `Zoning`, `Health`, `Energy`],
          right: 1,
          why: `Parking requirements for a use are set by the zoning code. A change of use, such as a store becoming a pantry, can change them.`,
        },
      },
      {
        say: `Fees are set by the city's fee schedule, often based on the project's value. Many cities charge a plan review fee as a share of the permit fee.`,
        board: {
          title: `Reading a fee schedule (an example)`,
          lines: [
            `Permit fee from a table by project valuation`,
            `Plan review fee: a share of the permit fee (often 65%)`,
            `Fees vary widely: always read your city's schedule`,
            `Reimbursable to the owner, if your agreement says so`,
          ],
        },
      },
      {
        solve: {
          title: `The plan review fee`,
          prompt: `The city's table sets the pantry's permit fee at $3,200. Its plan review fee is 65% of the permit fee. How much is the plan review fee?`,
          answer: 2080,
          unit: `dollars`,
          hints: [
            `65% as a decimal is 0.65.`,
            `0.65 × 3,200 = ?`,
          ],
          solution: `0.65 × $3,200 = $2,080. Together the city's fees are $5,280. Tell the owner early so it is in their budget.`,
          after: `Small next to construction, but owners hate surprises. Put permit fees in your first budget conversation.`,
        },
      },
      { say: `Before you submit, run your own code check from lesson 7 one last time. Every comment you prevent saves a round of review.` },
      { say: `Now the comments. A response letter answers each one by its number. Each answer says what you changed and where, or why no change is needed.` },
      {
        lab: {
          title: `Answering plan check comments`,
          at: 0,
          intro: `Come to the demonstration table. The city's first comments on the pantry just arrived. Let's decide how to answer each one.`,
          steps: [
            {
              do: `Read comment 1`,
              see: `"Restroom: show 60-inch turning circle and grab bars at 33–36 inches. Sheet A-401." Imani's sheet shows the circle, but the grab bars aren't dimensioned.`,
            },
            {
              do: `Decide on comment 1`,
              ask: `What's the right response?`,
              replies: [`Ignore it: the circle is shown`, `Add the grab bar heights to A-401 and cite the sheet`, `Ask the reviewer to come look`],
              right: 1,
              why: `The reviewer can only approve what is shown. Dimension the bars, cloud the change, and say "Grab bars dimensioned at 34 inches, sheet A-401."`,
            },
            {
              do: `Read comment 2`,
              see: `"Provide two exits from the pantry room." The pantry room's occupant load is 32, and a single exit is allowed by the code section you used.`,
            },
            {
              do: `Decide on comment 2`,
              ask: `How do you answer a comment you believe is wrong?`,
              replies: [`Add an exit anyway, quietly`, `Politely explain, citing the occupant load and code section`, `Leave it unanswered`],
              right: 1,
              why: `Answer every comment. If no change is needed, explain why with the numbers and the code section. Reviewers accept a clear, polite answer.`,
            },
            {
              do: `Read comment 3`,
              see: `"Zoning: confirm a food pantry is permitted in this district." You find the use in the zoning table, allowed as a community service use.`,
            },
          ],
          record: `Write the response to comment 3, citing the zoning table you found.`,
          after: `Every comment answered, every change clouded on the sheet. That is how a second review goes quickly.`,
        },
      },
      {
        say: `The response package has its own rules.`,
        board: {
          title: `A good resubmittal`,
          lines: [
            `A letter: each comment, its number, your answer`,
            `Changes clouded on the sheets, with a revision mark`,
            `Revision dates updated in the title blocks`,
            `Nothing changed that the letter doesn't mention`,
          ],
        },
      },
      { say: `That last line matters. Slip an unrelated change into a resubmittal and the reviewer may find it later, or never. Either way, the trust is gone.` },
      {
        check: {
          ask: `Why are revisions clouded on the resubmitted sheets?`,
          replies: [`It looks professional`, `So the reviewer can find each change without rereading the whole set`, `The code requires a cloud shape`],
          right: 1,
          why: `Clouds and revision marks show exactly what changed. The reviewer checks those spots instead of reading every sheet again.`,
        },
      },
      { say: `Be polite to reviewers. They protect the public, and you will see them again on your next project. A quick phone call often clears up a comment.` },
      { say: `When the permit is issued, the job site must keep it posted and a set of approved drawings on hand for inspections.` },
      {
        explain: {
          ask: `In your own words: how do you answer a plan check comment you think is wrong?`,
          look: [`answer`, `explain`, `code`, `section`, `polite`],
          model: `I still answer it, by its number. I explain politely why no change is needed, with the numbers and the code section, and offer to talk. A clear answer usually settles it.`,
        },
      },
      { pause: PAUSE },
      { say: `Permit in hand, the builder starts. Next time: a week of Construction Administration, and a pay application.` },
    ],
    recap: [
      `A permit set is reviewed for building, fire, zoning and more. Plan review takes time, so put it in the schedule.`,
      `Read your city's fee schedule. A plan review fee is often a share of the permit fee.`,
      `Answer every comment by number: what changed and where, or why no change is needed, with the code section.`,
      `Cloud each change on the sheets, update revision dates, and change nothing the letter doesn't mention.`,
    ],
    words: [
      { term: `building permit`, means: `the city's approval to build, issued after plan review` },
      { term: `plan review`, means: `the city's check of the drawings against the codes before a permit is issued` },
      { term: `plan check comments`, means: `the reviewer's list of corrections or questions about the drawings` },
      { term: `resubmittal`, means: `the revised drawings and response letter sent back after comments` },
      { term: `revision cloud`, means: `a scalloped outline drawn around a change on a sheet, with a revision mark` },
      { term: `zoning`, means: `local rules on what uses are allowed where, parking, height and signs` },
    ],
    homework: {
      deed: `Map your city's permit process from its website`,
      how: `Go to your city or county building department's website. Find: how to apply for a commercial permit (online portal or counter), the fee schedule, typical review times, and which code editions are adopted. Write a one-page step-by-step guide with links, as if for a new client. Note one thing that surprised you.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arch302-11',
    title: `On the job: a week of Construction Administration`,
    minutes: 14,
    goals: [
      `Review a submittal and choose the right action stamp`,
      `Tell an RFI, an ASI, a change order and a directive apart`,
      `Check a contractor's pay application with retainage`,
    ],
    steps: [
      {
        say: `The pantry is under construction. Today is one real week of Construction Administration: a submittal, an RFI, a change and a pay application.`,
        board: {
          title: `ARCH 302 · Lesson 11: A week of CA`,
          lines: [
            `Monday: a handrail shop drawing to review`,
            `Tuesday: an RFI from the site`,
            `Wednesday: a change in price`,
            `Friday: the monthly pay application`,
          ],
        },
      },
      { say: `Most CA work follows the general conditions of the construction contract. In the U.S. that is often AIA A201, which sets each party's role.` },
      {
        say: `Submittals come first. You review them for general conformance with the design. The contractor stays responsible for quantities, fit and methods.`,
        board: {
          title: `Submittal review stamps (common wording)`,
          lines: [
            `No exceptions taken`,
            `Make corrections noted`,
            `Revise and resubmit`,
            `Rejected`,
          ],
        },
      },
      {
        lab: {
          title: `Reviewing the handrail shop drawing`,
          at: 1,
          intro: `Come to the drafting tables. The fabricator's shop drawing for the entry ramp's handrails just came in. Let's review it.`,
          steps: [
            {
              do: `Check the rail height`,
              see: `Handrails at 36 inches above the ramp surface, on both sides, continuous along the run. The ADA range is 34 to 38 inches.`,
            },
            {
              do: `Check the extensions`,
              see: `The drawing stops the rails exactly at the top and bottom of the ramp. The ADA asks for 12-inch horizontal extensions at both ends.`,
            },
            {
              do: `Choose the stamp`,
              ask: `The height is right, but the extensions are missing. Which stamp?`,
              replies: [`No exceptions taken`, `Make corrections noted: add 12-inch extensions`, `Rejected`],
              right: 1,
              why: `One clear fix that you can write on the drawing: make corrections noted. Rejected is for a submittal that misses the design entirely.`,
            },
            {
              do: `Check the finish`,
              see: `The finish is listed as galvanized steel, but the specification calls for a black powder coat over galvanizing.`,
            },
            {
              do: `Add the second note`,
              ask: `What do you write about the finish?`,
              replies: [`Nothing: the contractor chooses`, `Provide the black powder-coat finish as specified`, `Accept it to save time`],
              right: 1,
              why: `The specification sets the finish. Note it, so the shop drawing matches the contract documents.`,
            },
          ],
          record: `Write the two review notes exactly as you'd stamp them on the shop drawing.`,
          after: `Return it within the time the contract allows. A slow review can delay the job, and that delay can become your problem.`,
        },
      },
      { say: `Log every submittal: when it came, when it went back, and the stamp. The log shows the team is keeping up, and protects you if it isn't.` },
      { say: `Tuesday's RFI: the drawings show the new restroom wall landing on an old floor drain. The contractor asks where to move the wall.` },
      {
        say: `RFIs and changes each have their own paper. Learn the names: they mean different things about money and time.`,
        board: {
          title: `The papers of change (AIA names)`,
          lines: [
            `RFI: a question; its answer alone changes no price`,
            `ASI: architect's instruction for a minor change, no cost`,
            `Change order: agreed change to price or time, all sign`,
            `Construction change directive: go ahead, price later`,
          ],
        },
      },
      {
        check: {
          ask: `Moving the restroom wall 6 inches clears the drain at no cost or time. Which paper do you issue?`,
          replies: [`A change order`, `An ASI or an RFI answer`, `A construction change directive`, `A new permit`],
          right: 1,
          why: `A minor change with no cost or time is an RFI answer or an ASI. A change order is needed only when price or time changes.`,
        },
      },
      { say: `You answer in writing with a sketch: move the wall 6 inches north. It costs nothing and takes no time, so it is not a change order.` },
      { say: `Wednesday: the owner wants a second sink in the pantry room. The contractor prices it at $1,800 and two days. That one is a change order.` },
      { say: `A change order is signed by the owner, the contractor and usually the architect. Never let work go ahead on a handshake: price first, or a directive.` },
      {
        say: `Friday is the pay application. The contractor bills for work done and materials stored, and the owner keeps back retainage until the end.`,
        board: {
          title: `Pay application (AIA G702 lines)`,
          lines: [
            `Work completed + materials stored = total to date`,
            `Less retainage (often 5–10%; contracts and states vary)`,
            `Less previous certificates for payment`,
            `= current payment due`,
          ],
        },
      },
      {
        solve: {
          title: `The pantry's pay application`,
          prompt: `Contract sum $600,000. Work completed to date $240,000, materials stored $20,000. Retainage 10%. Previous certificates for payment total $150,000. What is the current payment due?`,
          answer: 84000,
          unit: `dollars`,
          hints: [
            `Total to date = $240,000 + $20,000 = $260,000. Retainage = 10% of that.`,
            `$260,000 − $26,000 = $234,000 earned less retainage. Now subtract the $150,000 already certified.`,
          ],
          solution: `Total completed and stored = $260,000. Retainage 10% = $26,000. Earned less retainage = $234,000. Less previous certificates $150,000 = $84,000 due.`,
          after: `Your signature on that certificate says the work looks to be there, as far as your site visits show. Walk the site before you sign.`,
        },
      },
      { say: `Before you certify, compare the claim with your last site visit. If drywall is claimed 80% done and you saw 40%, certify less and say why.` },
      {
        check: {
          ask: `What is retainage for?`,
          replies: [`It is the architect's fee`, `Money held back to make sure the work gets finished and fixed`, `A penalty for late work`],
          right: 1,
          why: `Retainage gives the owner leverage to see the job and its punch list finished. It is released near completion, per the contract.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what is the difference between an RFI answer and a change order?`,
          look: [`question`, `cost`, `time`, `price`, `sign`],
          model: `An RFI answer clears up a question and changes no cost or time. A change order changes the contract's price or time, and the owner and contractor sign it.`,
        },
      },
      { pause: PAUSE },
      { say: `That is a normal week. Next time, a week that is not normal: something goes wrong, and you handle it properly.` },
    ],
    recap: [
      `Review submittals for general conformance and stamp them clearly. The contractor keeps responsibility for fit and methods.`,
      `An RFI or ASI makes no change in cost or time. A change order does, and is signed. A directive says go ahead, price later.`,
      `Payment due = completed and stored work, less retainage, less previous certificates.`,
      `Check the claimed progress against your own site visits before you certify.`,
    ],
    words: [
      { term: `shop drawing`, means: `a fabricator's detailed drawing of how a part will be made, sent as a submittal` },
      { term: `ASI`, means: `architect's supplemental instructions: a minor change with no change in cost or time` },
      { term: `change order`, means: `a signed change to the contract's price or time` },
      { term: `construction change directive`, means: `an order to proceed with a change before its price is agreed` },
      { term: `pay application`, means: `the contractor's monthly request for payment, checked and certified by the architect` },
      { term: `retainage`, means: `a share of each payment held back until the work is finished` },
    ],
    homework: {
      deed: `Build a pay application checker in a spreadsheet`,
      how: `In a free spreadsheet, set up the G702 lines from class: contract sum, work completed, materials stored, total, retainage percent, retainage, earned less retainage, previous certificates, current payment due. Use formulas. Test it with the pantry numbers (it should give $84,000), then a second month you make up. Save the file.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arch302-12',
    title: `On the job: when something goes wrong`,
    minutes: 13,
    goals: [
      `Take the right first steps when a client reports a problem`,
      `Work out what an omission really costs, net of betterment`,
      `Write a calm, factual email to a client about a problem`,
    ],
    steps: [
      {
        say: `Six months after the pantry opened, Mr. Okoye calls. Water is coming in at the new storefront window in heavy rain. Today we handle it properly.`,
        board: {
          title: `ARCH 302 · Lesson 12: When it goes wrong`,
          lines: [
            `Listen, look, and write it down`,
            `Tell your insurer promptly`,
            `Facts, not fault, in writing`,
            `Fix the problem; let the contract sort the cost`,
          ],
        },
      },
      { say: `First, listen and go look. Take dated photos. A leak is a building problem before it is a legal one, and the client needs it stopped.` },
      { say: `Then pull your records: the window detail, the submittal, your field reports, any RFIs. Your file tells you what was drawn, approved and seen.` },
      {
        say: `Liability policies are usually claims-made: the policy in force when the claim is made responds, and you must report it promptly.`,
        board: {
          title: `Claims-made insurance, in brief`,
          lines: [
            `Covers claims made while the policy is in force`,
            `Report a claim, or a likely claim, promptly`,
            `Read your policy: its notice rules govern`,
            `Retiring? Ask about an extended reporting "tail"`,
          ],
        },
      },
      {
        check: {
          ask: `You suspect the leak may become a claim against you, but no one has said so. What should you do?`,
          replies: [`Wait until there's a lawsuit`, `Tell your insurer as the policy requires`, `Promise the client you'll pay for everything`],
          right: 1,
          why: `Most policies ask you to report claims, and often likely claims, promptly. Late notice can put coverage at risk. Read the policy's own rules.`,
        },
      },
      {
        say: `Don't admit fault, and don't blame anyone either. You don't know the cause yet. It may be the design, the install, or a broken seal.`,
        board: {
          title: `In the first days`,
          lines: [
            `Do: stop the damage, photograph, keep records`,
            `Do: report to the insurer as the policy requires`,
            `Don't: admit fault or promise to pay`,
            `Don't: blame the builder, the client or a supplier`,
          ],
        },
      },
      { say: `Keep talking with the client. Silence feels like hiding. A short update every few days, even when nothing is new, keeps trust.` },
      { say: `Work with the contractor to stop the leak, under the warranty if it's a workmanship issue. A fast fix keeps a client's trust better than any argument.` },
      {
        say: `Suppose your drawings left out a flashing the window needed. The owner would have paid for it anyway, had it been drawn. That is betterment.`,
        board: {
          title: `Betterment`,
          lines: [
            `An item left out would have been paid for if drawn`,
            `The owner pays what it would have cost in the bid`,
            `The extra cost of adding it late may fall on the designer`,
            `Plus any damage the omission caused`,
          ],
        },
      },
      {
        solve: {
          title: `The cost of the missing flashing`,
          prompt: `In the original bid, the missing flashing would have cost $6,000. Added now, with the window taken out and reset, it costs $9,500. Under the idea of betterment, how much of that is the extra cost of the omission?`,
          answer: 3500,
          unit: `dollars`,
          hints: [
            `The owner would have paid the bid price anyway.`,
            `Extra cost = $9,500 − $6,000.`,
          ],
          solution: `The owner would have paid $6,000 for the flashing if it had been drawn. The extra caused by adding it late is $9,500 − $6,000 = $3,500, plus any damage the leak caused.`,
          after: `Insurers and lawyers settle such questions, not you alone. But knowing the idea keeps a client conversation calm and fair.`,
        },
      },
      {
        lab: {
          title: `Rebuilding the timeline from the file`,
          at: 2,
          intro: `Come to the pin-up wall. Imani has pinned every record about that window. Let's put them in order and see what they tell us.`,
          steps: [
            {
              do: `Read the window detail`,
              see: `Sheet A-501, detail 4: the window head is drawn with a sealant joint but no flashing above it. The specification calls for head flashing.`,
            },
            {
              do: `Read the submittal`,
              see: `The window maker's shop drawing shows a head flashing, stamped "Make corrections noted" by our office, with a note about color only.`,
            },
            {
              do: `Read the field report`,
              see: `A field report dated during construction, with a photo of the window installed: no flashing visible at the head. No comment was written about it.`,
            },
            {
              do: `Judge the record`,
              ask: `What does the file suggest?`,
              replies: [`Only the contractor erred`, `The detail, the install and the site visit each missed it`, `Nobody can know anything`],
              right: 1,
              why: `The spec and submittal showed flashing, but the detail didn't, the installer left it out, and the photo wasn't caught. Shared causes are common.`,
            },
          ],
          record: `Write the timeline in four dated lines, facts only.`,
          after: `This is why we keep records. The file tells the story better than anyone's memory, and it's fair to everyone.`,
        },
      },
      { say: `Now write to the client. The first email after a visit sets the tone for everything that follows, so keep it calm and specific.` },
      {
        code: {
          title: `A calm email about the leak`,
          kind: 'write',
          prompt: `Write to Mr. Okoye after your site visit. Say what you saw, what happens next and when, and that you'll keep him informed. Don't admit fault and don't blame anyone.`,
          starter: `Sorry, this is totally the window installer's fault, they clearly messed up.`,
          tests: [
            { name: `Between 60 and 160 words`, words: [60, 160] },
            { name: `Addresses Mr. Okoye`, uses: 'Okoye' },
            { name: `Says what was seen`, uses: 'saw|observed|found|visit', flags: 'i' },
            { name: `Names a next step`, uses: 'next|will|plan', flags: 'i' },
            { name: `No blame or admission of fault`, lacks: 'fault|blame|messed|their mistake|our mistake', flags: 'i' },
          ],
          hints: [
            `Start with thanks for the call, then one or two sentences on what you saw at the visit, with the date.`,
            `Then the next step: "The contractor will open the window head on Thursday so we can see the cause. I will send you an update by Friday."`,
          ],
          solution: `Dear Mr. Okoye,

Thank you for calling about the storefront window. I visited the pantry this morning and saw water stains below the window head and damp drywall on the inside.

The contractor will remove the trim at the window head on Thursday so we can see the cause. Until then, please keep the area dry with a tarp and keep stored food away from the wall.

I will send you a written update with the findings and a plan by Friday.

Sincerely,
Dana Reyes`,
          review: `A good email is calm and factual: what was seen and when, what happens next, a date for the next update. It neither admits fault nor blames anyone before the cause is known.`,
          after: `Calm, specific and dated. It helps the client today and stays fair to everyone later.`,
        },
      },
      {
        check: {
          ask: `Which sentence fits a first email about a problem whose cause is unknown?`,
          replies: [`"We clearly made an error."`, `"The installer is to blame."`, `"We will open the window head Thursday and report by Friday."`],
          right: 2,
          why: `Before the cause is known, state facts and next steps with dates. Admitting fault or blaming others is premature and can harm everyone.`,
        },
      },
      { say: `Afterward, learn from it. Add the missed flashing to your office's detail checklist, so no one draws that head again without it.` },
      { say: `For a real claim, a lawyer and your insurer guide what you say. This lesson is about the first days, so they go well.` },
      {
        note: {
          prompt: `Write your own four first steps for the day a client calls about a problem.`,
          example: `Listen and visit with a camera. Pull the file. Tell the insurer if a claim is possible. Send a factual email with the next step and a date.`,
        },
      },
      { pause: PAUSE },
      { say: `That's Unit 3. In Unit 4 you start a project of your own, and you'll use every skill from the last eleven lessons.` },
    ],
    recap: [
      `When a problem is reported: listen, visit, photograph, pull the file, and stop the damage first.`,
      `Professional liability is usually claims-made: report claims, and likely claims, as the policy requires.`,
      `Betterment: the owner pays what an omitted item would have cost; the extra from adding it late may fall on the designer.`,
      `Write facts and next steps with dates. Don't admit fault or blame before the cause is known.`,
    ],
    words: [
      { term: `claims-made policy`, means: `insurance that covers claims made while the policy is in force` },
      { term: `tail coverage`, means: `an extended reporting period for claims made after a policy ends` },
      { term: `betterment`, means: `the value an owner would have paid anyway for an item left out of the drawings` },
      { term: `omission`, means: `something the documents should have shown but didn't` },
      { term: `warranty`, means: `the contractor's promise to fix defects in work for a set time` },
    ],
    homework: {
      deed: `Write a factual problem report about something real`,
      how: `Pick a real problem in a building you use: a leak, a door that sticks, a broken light. Visit it, take dated photos, and write a half-page report to whoever looks after it (a landlord, a facilities office): what you saw, when, and a requested next step. Facts only, no blame. Send it, or keep it if no one needs it. Don't try to fix anything yourself.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arch302-13',
    title: `Your project: plan a pre-design study for a real space`,
    minutes: 13,
    goals: [
      `Choose a real space and a real person to study it for`,
      `Lay out the study packet, its schedule and its hours`,
      `Set honest limits: a student study, not a licensed service`,
    ],
    steps: [
      {
        say: `Unit 4 is one project, yours, carried through four lessons and kept. You will do a pre-design study for a real space, for a real person.`,
        board: {
          title: `Your Project: Plan It`,
          lines: [
            `A pre-design study and proposal for a real small space`,
            `Lesson 13: plan it · 14: do it`,
            `15: check and improve it · 16: finish and show it`,
            `Each lesson's homework is that step, done in real life`,
          ],
        },
      },
      { say: `Pre-design is the first phase from lesson 1, and the most underrated. Here you'll do it properly: listen, measure, check, and propose.` },
      {
        say: `The finished packet has five parts. Each one uses a skill from this class.`,
        board: {
          title: `The study packet`,
          lines: [
            `1. The client and their program: needs, budget, timeline`,
            `2. A measured plan of the existing space, to scale`,
            `3. A code and accessibility check of the space`,
            `4. A scope-and-fee proposal, as practice`,
            `5. Next steps and limits`,
          ],
        },
      },
      { say: `Choose a space small enough to finish: one room. A club's meeting room, a relative's spare room, a classroom corner, or your own room.` },
      { say: `Choose a real client too: the person or group who uses the room. A study made for someone gets real answers. One made for no one stays a drawing.` },
      {
        check: {
          ask: `Which is the best choice for a four-lesson study?`,
          replies: [`A whole school campus`, `Your aunt's spare room she wants as a home office`, `A skyscraper downtown`, `A building you can't get into`],
          right: 1,
          why: `One room, a real person who wants a change, and a place you can get into and measure. The others are too big, or out of reach.`,
        },
      },
      {
        say: `Now the limits, written down today. This is a student study. You are not offering licensed architectural services, and you will not build anything.`,
        board: {
          title: `Safe and legal limits`,
          lines: [
            `Mark it: "Student study, not professional services"`,
            `Ask permission before you measure or photograph`,
            `Look only: no walls opened, no attics, roofs or panels`,
            `Any real work needs a permit and licensed professionals`,
            `Don't call yourself an architect: the title is protected`,
          ],
        },
      },
      { say: `Write the limits as the first paragraph of your packet. Your client reads them before anything else.` },
      { say: `The title matters. In every U.S. state, "architect" is reserved for licensed people. Call yourself an architecture student or a designer.` },
      {
        check: {
          ask: `Your client asks you to draw plans so they can knock out a wall this weekend. What do you say?`,
          replies: [`Sure, here's the plan`, `It may need a permit and an engineer; the study can say what to ask them`, `Just knock it out and see`],
          right: 1,
          why: `A wall may carry load, and work may need a permit. The study can name the question and who answers it: the building department and a licensed professional.`,
        },
      },
      {
        say: `Budget your own time, the way you would on a real job. Here is a typical staffing plan for one person.`,
        board: {
          title: `Your staffing plan (an example)`,
          lines: [
            `Interview and program: 2 h · Measure: 3 h`,
            `Draw the plan: 5 h · Code check: 2 h`,
            `Proposal and packet: 3 h`,
            `Total: 15 hours over four weeks`,
          ],
        },
      },
      {
        solve: {
          title: `What your study would be worth`,
          prompt: `Your plan is 15 hours. A firm might bill a junior designer at $85 an hour. What would a firm charge for this study?`,
          answer: 1275,
          unit: `dollars`,
          hints: [
            `Hours × billing rate.`,
            `15 × 85 = ?`,
          ],
          solution: `15 hours × $85 = $1,275. You won't charge your client, but knowing its value helps you take the work seriously and describe it later.`,
          after: `A real number gives the project weight. You can say on a résumé what you did and how long it took.`,
        },
      },
      {
        lab: {
          title: `Imani's study outline`,
          at: 2,
          intro: `Come to the pin-up wall. Imani did a study like this for her church's youth room. Her outline is pinned up. Let's see what works.`,
          steps: [
            {
              do: `Read her schedule`,
              see: `Four dated sittings on a calendar: interview the youth leader, measure on a Saturday, check and revise, then show it at the committee meeting.`,
            },
            {
              do: `Read her limits`,
              see: `At the top: "Student study for discussion, not professional architectural services. Any construction requires a permit and licensed professionals."`,
            },
            {
              do: `Judge her first draft`,
              ask: `Her first draft said "Architect: Imani." Why did she change it?`,
              replies: [`It looked crowded`, `The title is legally protected: she isn't licensed yet`, `Her client asked her to`],
              right: 1,
              why: `Only a licensed person may use the title "architect." She changed it to "Prepared by Imani, architecture student."`,
            },
          ],
          record: `Write your own limits paragraph, the one that will sit at the top of your packet.`,
          after: `Clear limits make clients trust you more, not less. It shows you know where your work ends.`,
        },
      },
      { say: `Notice her outline matches ours: client, program, plan, code check, proposal. Good studies all have the same bones.` },
      { say: `Put the next three sittings on a calendar today, with your client's meeting time if you can. A plan with dates gets done.` },
      {
        note: {
          prompt: `Write the space you chose, your client, the question your study will answer, and how you'll know it's finished.`,
          example: `My aunt's spare room. Can it become a home office for two people, and what would that take? Done when I show her the packet and she says what she'll do next.`,
        },
      },
      { pause: `Any questions? Choosing the space and setting the limits are the parts to get right today. Ask about either.` },
      { say: `Your homework is the plan: the space, the client's okay, the limits and the dates. Next time you go and do it.` },
    ],
    recap: [
      `Your project is a pre-design study of one real room for a real client: program, measured plan, code check, proposal, next steps.`,
      `Choose a space small enough to finish and a client who really wants a change.`,
      `Write limits first: a student study, permission to measure, look only, and never the title "architect" until licensed.`,
      `Budget your hours and put the next three sittings on a calendar.`,
    ],
    words: [
      { term: `pre-design`, means: `the work before design starts: needs, budget, site and existing conditions` },
      { term: `program`, means: `the list of spaces, sizes and needs a design must meet` },
      { term: `study`, means: `a short report that explores a question before design or construction` },
      { term: `protected title`, means: `a job title the law reserves for licensed people, such as "architect"` },
      { term: `limits`, means: `a written statement of what a piece of work does and doesn't cover` },
    ],
    homework: {
      deed: `Choose a space and client and write your study plan`,
      how: `1. Choose one real room and the person or group who uses it. 2. Ask them if you may do a student study of it, and when you can measure. 3. Write one page: the space, the client, the question, the five parts of the packet, your hours, and your limits paragraph. 4. Put three dated sittings on a calendar. Keep the page for the next lesson.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arch302-14',
    title: `Your project: interview, program and measure`,
    minutes: 14,
    goals: [
      `Interview your client and write their program`,
      `Measure the room and record it in a field sketch`,
      `Turn the field sketch into a plan drawn to scale`,
    ],
    steps: [
      {
        say: `Today you do the work. First the client, then the tape measure, then the drafting table. All three in one sitting if you can.`,
        board: {
          title: `Your Project: Do It`,
          lines: [
            `Interview: needs, budget, timeline, who decides`,
            `Program: each space, its size and its must-haves`,
            `Measure: a field sketch with every dimension`,
            `Draw: a plan to scale, from your sketch`,
          ],
        },
      },
      { say: `Use your first-meeting questions from lesson 9. Ask what happens in the room on a normal day, and on its busiest day.` },
      { say: `Ask for the budget, even a rough one, and the date they'd like it done. A program without money or time is a wish list.` },
      { say: `Ask what bothers them most about the room now. The answer is often the real project, and it's often not what they first asked for.` },
      {
        say: `Write the program as a list. Each line: a use or a thing, how big, and what it must have.`,
        board: {
          title: `A program (example: home office for two)`,
          lines: [
            `Two desks, each 30 × 60 in, with a chair's clearance`,
            `Shared storage: 6 feet of shelving`,
            `Quiet: a door that closes · Daylight at each desk`,
            `Budget: about $3,000 · Done by: March`,
          ],
        },
      },
      {
        check: {
          ask: `Your client says "I want it to feel bigger." How do you write that in the program?`,
          replies: [`Leave it out: it's not measurable`, `As a goal, with what it might mean: light, fewer things, a clear path`, `Make the room larger`],
          right: 1,
          why: `Feelings are real needs. Write them as goals, and note what might produce them. Solutions, like moving a wall, come later.`,
        },
      },
      { say: `Programs often add a share for circulation and walls, called a grossing factor. It turns the space people use into the space you need.` },
      {
        solve: {
          title: `Program area with a grossing factor`,
          prompt: `Your program lists 480 square feet of usable space. Add a grossing factor of 15% for paths and walls. How many square feet do you need in all?`,
          answer: 552,
          unit: `square feet`,
          hints: [
            `Multiply by 1 + 0.15.`,
            `480 × 1.15 = ?`,
          ],
          solution: `480 × 1.15 = 552 square feet. Compare it with the room you measure: if the room is smaller, the program must shrink or the plan must be clever.`,
          after: `Now you know whether the program fits before you draw a single line.`,
        },
      },
      {
        say: `Now measure. Draw a quick sketch of the room first, not to scale, then fill in dimensions as you measure.`,
        board: {
          title: `Measuring a room`,
          lines: [
            `Sketch first, then measure, wall by wall`,
            `Overall length of each wall, and each piece along it`,
            `Doors, windows, sills and heads, outlets, radiators`,
            `Ceiling height, and photos of every wall`,
            `Check: the pieces must add up to the overall`,
          ],
        },
      },
      { say: `Measure with a partner if you can: one holds the tape, one writes. Measure the overall last and check that the pieces add up to it.` },
      {
        lab: {
          title: `Checking a field sketch`,
          at: 1,
          intro: `Come to the drafting tables. Here's a field sketch of a club room, just measured. Let's check it before we draw it.`,
          steps: [
            {
              do: `Read the north wall`,
              see: `Overall 24'-0". Along it: 9'-6" of wall, a 3'-0" door, then 11'-6" of wall.`,
            },
            {
              do: `Check the north wall`,
              ask: `Do the pieces add up to the overall?`,
              replies: [`Yes: 9'-6" + 3'-0" + 11'-6" = 24'-0"`, `No, they're a foot short`],
              right: 0,
              why: `9.5 + 3 + 11.5 = 24 feet. The north wall checks out.`,
            },
            {
              do: `Read the south wall`,
              see: `Overall 24'-0". Along it: 4'-0" of wall, a 6'-0" window, 4'-0" of wall, a 6'-0" window, then 4'-6" of wall.`,
            },
            {
              do: `Check the south wall`,
              ask: `What do the pieces add up to, and what should you do?`,
              replies: [`24'-0": draw it`, `24'-6": remeasure one piece before you leave`, `23'-6": the overall is wrong`],
              right: 1,
              why: `4 + 6 + 4 + 6 + 4.5 = 24.5 feet, half a foot over. One piece is wrong. Remeasure while you're still in the room.`,
            },
            {
              do: `Draw it to scale`,
              see: `At a quarter inch to the foot, the 24-foot wall is drawn 6 inches long on the sheet. The plan starts to look like the room.`,
            },
          ],
          record: `List three things you'll measure in your own room that a first-timer might forget.`,
          after: `Checking the sum in the room saves a second trip. Every measured drawing I trust has been checked that way.`,
        },
      },
      {
        say: `Draw at a quarter inch to the foot on paper, or in any free drawing program. Put a north arrow, a scale, your name and the date on the sheet.`,
        board: {
          title: `Every sheet needs`,
          lines: [
            `A title: "Club room, as found"`,
            `A scale: 1/4" = 1'-0" · a north arrow`,
            `Your name, the date, "student study"`,
            `Notes for anything not verified`,
          ],
        },
      },
      { say: `Mark what you couldn't see or measure with a note: "outlet location assumed." Honest notes are part of a professional drawing.` },
      {
        check: {
          ask: `You couldn't measure behind a heavy cabinet. What do you draw?`,
          replies: [`Guess and draw it as if measured`, `Draw your best estimate and note "not verified"`, `Leave the wall off the plan`],
          right: 1,
          why: `Show your best estimate and say it isn't verified. A drawing that hides its guesses misleads whoever uses it next.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why do you check that the pieces of a wall add up to its overall length before you leave the room?`,
          look: [`add up`, `overall`, `mistake`, `remeasure`, `trip`],
          model: `If the pieces don't add up, one of them is wrong. Checking in the room lets me remeasure it right away, instead of drawing a wrong plan or making a second trip.`,
        },
      },
      { pause: PAUSE },
      { say: `Keep your field sketch with the drawing. If anyone questions a number, the sketch shows where it came from.` },
      { say: `Bring your program, field sketch and drawn plan next time. We'll check it all and make it better.` },
    ],
    recap: [
      `Interview with your first-meeting questions, and ask what bothers the client most.`,
      `Write the program as lines of use, size and must-haves, and add a grossing factor to see if it fits.`,
      `Measure from a sketch, wall by wall, and check that the pieces add up to the overall before you leave.`,
      `Draw to scale with a north arrow, scale, name and date, and note anything not verified.`,
    ],
    words: [
      { term: `field sketch`, means: `a quick drawing made on site, not to scale, with measured dimensions written on it` },
      { term: `grossing factor`, means: `a percentage added to usable area for walls and paths` },
      { term: `overall dimension`, means: `the full length of a wall, used to check the pieces along it` },
      { term: `as-found drawing`, means: `a drawing of a space as it exists now, before any changes` },
      { term: `not verified`, means: `a note marking a dimension or item that was estimated, not measured` },
    ],
    homework: {
      deed: `Interview your client, measure the room and draw it`,
      how: `1. Interview your client with the first-meeting questions and write the program as a list. 2. Measure the room from a sketch, wall by wall, with photos; check each wall's pieces add up. 3. Draw the plan at a quarter inch to the foot (or in a free drawing program) with a north arrow, scale, name and date. Note anything not verified. Look only: don't move heavy furniture alone or open anything.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arch302-15',
    title: `Your project: check it and make it better`,
    minutes: 14,
    goals: [
      `Run a code and access check on your own measured room`,
      `Check your proposal's fee two ways and fix what's off`,
      `Take a critique and keep a revision log`,
    ],
    steps: [
      {
        say: `Today you check your own work, as a plan reviewer would, then let someone else check it too. Then you make it better.`,
        board: {
          title: `Your Project: Check and Improve`,
          lines: [
            `A code and access check of your room`,
            `Your proposal: scope, exclusions, fee two ways`,
            `A critique from someone you trust`,
            `A revision log: what changed and why`,
          ],
        },
      },
      { say: `Start with the code check from lesson 7, sized to one room: its use, its occupant load, its exits, and the route and doors.` },
      {
        say: `Here is a worked case for a club room.`,
        board: {
          title: `Worked case: the club room`,
          lines: [
            `Used for meetings with tables and chairs: 15 net per person`,
            `Room: 20 × 24 ft = 480 sq ft → 480 ÷ 15 = 32`,
            `Under 50: one exit may be allowed (check the limits)`,
            `Door 32 in clear? Route 36 in wide?`,
          ],
        },
      },
      {
        solve: {
          title: `Your room's occupant load`,
          prompt: `A classroom-style club room measures 22 by 28 feet. Using 20 net square feet per person, what is its occupant load? Round up to a whole person.`,
          answer: 31,
          unit: `people`,
          hints: [
            `Area: 22 × 28 = 616 square feet.`,
            `616 ÷ 20 = 30.8. Round up.`,
          ],
          solution: `22 × 28 = 616 sq ft. 616 ÷ 20 = 30.8, rounded up to 31 people. Under 50, so one exit may be allowed if the other limits are met.`,
          after: `Now do the same for your own room, and write the numbers on your sheet.`,
        },
      },
      { say: `Count the exits from the room and look at the path out of the building: is it clear, lit and free of steps?` },
      { say: `Measure the door's clear width with it open 90 degrees, from the face of the door to the stop on the other side. 32 inches is the target.` },
      { say: `If the room is a home, the ADA may not apply, but its numbers are still a good guide for anyone who uses a wheelchair or a walker.` },
      {
        check: {
          ask: `Your client's home office door measures 28 inches clear. What do you write in the study?`,
          replies: [`Nothing: homes are exempt`, `That it's below 32 inches, and wider doors help anyone with a wheelchair or walker`, `That it must be torn out`],
          right: 1,
          why: `A private home is mostly outside the ADA, but the number still tells your client something useful. State it, explain it, and let them decide.`,
        },
      },
      {
        say: `Now your proposal. Read it as the client would, line by line, and check the fee two ways.`,
        board: {
          title: `Checking your proposal`,
          lines: [
            `Scope by phase, in plain words`,
            `Exclusions: survey, engineering, hazmat testing`,
            `Fee: hours × rate, and a percentage of a budget`,
            `Marked: a student exercise, not an offer`,
          ],
        },
      },
      { say: `Read it aloud. Anything you stumble on, your client will too. Rewrite it in plainer words.` },
      { say: `If the hours fee and the percentage fee disagree by a lot, look for the missing task. It's almost always meetings or construction visits.` },
      {
        lab: {
          title: `The critique`,
          at: 2,
          intro: `Come to the pin-up wall. Pin up your plan, your code check and your proposal. Imani will crit them, as she would in studio.`,
          steps: [
            {
              do: `Explain the project in a minute`,
              see: `You name the room, the client, the question and what you found. Imani listens and writes three words on a sticky note: "Who decides? Budget?"`,
            },
            {
              do: `Hear her first comment`,
              see: `"Your plan is clear, but there's no north arrow and no date. And your code check doesn't name the code edition."`,
            },
            {
              do: `Decide what to do with it`,
              ask: `How do you take a comment you didn't expect?`,
              replies: [`Defend the drawing`, `Write it down, ask a question if unclear, decide later`, `Ignore it`],
              right: 1,
              why: `In a crit, listen and write. Ask to understand, not to argue. You decide afterward which comments to act on, and log why.`,
            },
            {
              do: `Hear her second comment`,
              see: `"Your proposal's fee is half what your staffing plan says. Did you forget the client meeting and the presentation?"`,
            },
            {
              do: `Log the changes`,
              see: `You write a revision log: date, what changed, why. "Added north arrow and date. Named code edition. Added 3 hours for meetings; fee updated."`,
            },
          ],
          record: `Write the top three comments you got and what you'll change for each.`,
          after: `Good work survives a crit and gets better from it. A revision log shows you can take feedback, which every firm looks for.`,
        },
      },
      {
        check: {
          ask: `Why keep a revision log on a project?`,
          replies: [`To make the packet longer`, `To show what changed, when and why, so anyone can follow the decisions`, `Because the client asks for it`],
          right: 1,
          why: `It is the same habit as clouding revisions on a permit set: a clear record of each change and its reason.`,
        },
      },
      {
        say: `In a crit, your job is to listen. Write every comment down, ask questions to understand, and decide later what to change.`,
        board: {
          title: `Taking a critique`,
          lines: [
            `Explain the project in one minute`,
            `Listen and write: don't defend yet`,
            `Ask questions to understand`,
            `Decide later, and log each change and why`,
          ],
        },
      },
      { say: `If you can, show the draft to your client now, briefly. Ask: did I understand your needs? It is far easier to fix the program now than at the end.` },
      {
        note: {
          prompt: `Write your revision log so far: each change, its date and its reason.`,
          example: `May 12: added north arrow and date. May 12: named the code edition. May 13: added 3 hours of meetings to the fee.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time is the last: assemble the packet, show it to your client, and learn to talk about it in an interview.` },
    ],
    recap: [
      `Check your room's use, occupant load (area ÷ factor, round up), exits, door width and route.`,
      `Read your proposal as the client would and check its fee two ways. A big gap means a missing task.`,
      `In a crit, listen and write; decide later. Keep a revision log of each change and why.`,
      `Show a draft to your client early, while the program is easy to fix.`,
    ],
    words: [
      { term: `critique`, means: `a review of work by others, usually pinned up and discussed` },
      { term: `revision log`, means: `a list of each change to a project, its date and its reason` },
      { term: `clear width`, means: `the open width of a doorway, from the face of the open door to the stop` },
      { term: `self-check`, means: `reviewing your own work against a checklist before anyone else sees it` },
    ],
    homework: {
      deed: `Code-check your room, check your fee and get a critique`,
      how: `1. Write a code and access check of your room: use, factor, occupant load, exits, door clear width, route. Name the code edition your town uses. 2. Check your proposal's fee two ways. 3. Show the whole draft to one person you trust (a teacher, friend or designer) for 15 minutes and write down their comments. 4. Revise, and keep a dated revision log.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arch302-16',
    title: `Your project: finish, show and describe it`,
    minutes: 14,
    goals: [
      `Assemble the finished study packet and present it to your client`,
      `Write a résumé entry and an interview answer about the project`,
      `Plan your next steps: internship, NCARB record, AXP hours`,
    ],
    steps: [
      {
        say: `Last lesson of the class. Today you finish the packet, show it to the person you made it for, and learn to talk about it.`,
        board: {
          title: `Your Project: Finish and Show`,
          lines: [
            `Assemble the packet: five parts, one cover`,
            `Present it to your client in ten minutes`,
            `Ask what they'll do next, and write it down`,
            `Describe it: a résumé line and an interview answer`,
          ],
        },
      },
      {
        say: `The packet is short. A cover sheet, then the five parts in order, then your revision log at the back.`,
        board: {
          title: `The finished packet`,
          lines: [
            `Cover: title, client, date, "student study"`,
            `Program · Measured plan · Code and access check`,
            `Proposal: scope, exclusions, fee`,
            `Next steps and limits · Revision log`,
          ],
        },
      },
      { say: `Present it in ten minutes. Start with their question, then what you found, then what they could do next. Leave the details for questions.` },
      { say: `Bring a printed copy to leave with them. A packet on paper gets read and passed on; a link gets lost.` },
      { say: `End with the next steps in plain words: who to call, what to ask. For real work, that may be the building department and a licensed professional.` },
      {
        check: {
          ask: `What's the best way to open a ten-minute presentation to your client?`,
          replies: [`With the code tables`, `With their question, and the short answer`, `With your hours and fee`, `With an apology for the drawing`],
          right: 1,
          why: `Start where the client cares: their question and your answer. The tables and fee are there when they ask.`,
        },
      },
      { say: `Afterward, ask two things: was it useful, and what will you do next? Write their answers. That's the project's result, and your proof it mattered.` },
      {
        say: `Now describe it. A résumé entry names what you did with strong verbs and a number. Keep the title honest.`,
        board: {
          title: `A résumé entry`,
          lines: [
            `Pre-design study, home office · Student project, 2026`,
            `Interviewed client and wrote a program for two users`,
            `Measured and drew the room to scale; ran a code check`,
            `Wrote a scope-and-fee proposal; presented to client`,
          ],
        },
      },
      { say: `In an interview, tell it as a short story: the situation, what you did, and the result. Interviewers call that a STAR answer.` },
      {
        code: {
          title: `A résumé entry and an interview answer`,
          kind: 'write',
          prompt: `Write a résumé entry for your study (a title line and three bullet lines starting with a verb), then a blank line, then a 3–5 sentence interview answer to "Tell me about a project you're proud of."`,
          starter: `I am an architect and I did a room.`,
          tests: [
            { name: `Between 80 and 200 words`, words: [80, 200] },
            { name: `Two parts, split by a blank line`, paragraphs: [2, 4] },
            { name: `Says what you did: interviewed, measured, drew, presented`, count: '\\b(interviewed|measured|drew|drafted|presented|wrote|checked|ran)\\b', min: 3, flags: 'i' },
            { name: `Includes a number`, uses: '\\d' },
            { name: `Doesn't claim the title "architect"`, lacks: '\\bI am an architect\\b|\\bI\'m an architect\\b|^Architect\\b', flags: 'im' },
            { name: `Names the result for the client`, uses: 'result|decided|client|plan to|will', flags: 'i' },
          ],
          hints: [
            `Résumé lines: "Interviewed the client and wrote a program for two users," "Measured and drew the 12 × 14 ft room to scale," "Presented the study to the client."`,
            `Interview: "My aunt wanted a home office in a spare room. I interviewed her, measured the room and checked it against the code. I presented a short study, and she decided to move the door and add shelving."`,
          ],
          solution: `Pre-design study, home office (student project, 2026)
- Interviewed the client and wrote a program for two users
- Measured and drew the 12 x 14 ft room to scale and ran a code check
- Presented a scope-and-fee proposal and next steps to the client

My aunt wanted to turn a spare room into an office for two. I interviewed her, measured the room in one afternoon and drew it to scale. A code check showed the 28-inch door was narrow, and my fee estimate missed meetings until a critique caught it. I presented a short study in 10 minutes. As a result, she decided to widen the door with a contractor and add shelving.`,
          review: `A good entry uses strong verbs and a number, and never claims a title not yet earned. A good interview answer tells the situation, the actions and the result in a few sentences.`,
          after: `That is a project you can talk about for five minutes in any interview. And it is true.`,
        },
      },
      {
        say: `Last, your next steps toward practice. The road from lesson 4, made concrete.`,
        board: {
          title: `What to do next`,
          lines: [
            `Open your NCARB Record; AXP hours can start early`,
            `Look for an internship or a summer job in a firm`,
            `Log hours in all six practice areas as you go`,
            `Keep this packet in your portfolio`,
          ],
        },
      },
      {
        solve: {
          title: `Hours left in two practice areas`,
          prompt: `AXP asks 160 hours in Practice Management and 360 in Construction & Evaluation. You've logged 90 and 210. How many hours are left in those two areas together?`,
          answer: 220,
          unit: `hours`,
          hints: [
            `Practice Management: 160 − 90. Construction & Evaluation: 360 − 210.`,
            `70 + 150 = ?`,
          ],
          solution: `Practice Management: 160 − 90 = 70. Construction & Evaluation: 360 − 210 = 150. Together: 220 hours. Ask your supervisor for site visits and office tasks to fill them.`,
          after: `Office and site work rarely come to a junior by chance. Ask your supervisor for it early.`,
        },
      },
      {
        check: {
          ask: `Where do you check the current AXP and ARE rules before you plan around them?`,
          replies: [`A friend's old notes`, `NCARB and your state's licensing board`, `Any architecture blog`],
          right: 1,
          why: `NCARB runs AXP and the ARE, and your state board issues the license. Rules change, so check the current ones there.`,
        },
      },
      { say: `The ARE's six divisions follow the same six areas. The work you log now is the work the exam will ask about.` },
      { say: `This class gave you the job behind the drawings: phases, fees, codes, contracts, records and ethics. Use them on your first day at a firm.` },
      {
        note: {
          prompt: `Write what your client said when you showed the study, and the one next step you'll take toward practice this month.`,
          example: `She said it helped her decide to widen the door. This month I'll open my NCARB Record and apply to two firms for a summer job.`,
        },
      },
      { pause: PAUSE },
      { say: `Thank you for a good term. Keep drawing, keep counting your hours, and always put the public's safety first.` },
    ],
    recap: [
      `Finish the packet: cover, program, measured plan, code check, proposal, next steps, revision log.`,
      `Present in ten minutes: their question, what you found, what they can do next. Write down the result.`,
      `Describe the project with strong verbs, a number and an honest title, and tell it in interviews as situation, action, result.`,
      `Open your NCARB Record, seek firm experience, and log AXP hours in all six areas.`,
    ],
    words: [
      { term: `portfolio`, means: `a collection of your best work, shown to schools and employers` },
      { term: `STAR answer`, means: `an interview story told as situation, task, action and result` },
      { term: `NCARB Record`, means: `the account where AXP hours and exam progress are tracked` },
      { term: `cover sheet`, means: `the first page of a packet: title, client, date and preparer` },
      { term: `next steps`, means: `the clear actions a client can take after a study` },
    ],
    homework: {
      deed: `Present your study to your client and add it to your résumé`,
      how: `1. Assemble the packet with its cover sheet and revision log (paper or one PDF). 2. Present it to your client in ten minutes and write down what they said and what they'll do next. 3. Add the résumé entry from class to your résumé, and practice your interview answer aloud once. 4. Visit ncarb.org and read how to start an NCARB Record.`,
      link: `https://www.ncarb.org/gain-experience-axp`,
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
  {
    ask: `A $240,000 fee: SD (15%) is finished and DD (20%) is 50% done. $45,000 was billed before. What is this month's invoice?`,
    replies: [`$60,000`, `$24,000`, `$15,000`, `$39,000`],
    right: 2,
    why: `Earned to date: $36,000 for SD + 50% of $48,000 for DD = $60,000. Less the $45,000 already billed leaves $15,000.`,
  },
  {
    ask: `A firm's overhead is 1.5 times its direct project pay. What multiplier just breaks even?`,
    replies: [`1.5`, `2.5`, `3.0`, `0.5`],
    right: 1,
    why: `Break-even multiplier = 1 + overhead rate = 1 + 1.5 = 2.5. Anything above it is profit.`,
  },
  {
    ask: `A meeting room seats people in chairs only, at 7 net square feet a person. It is 1,050 net square feet. What is its occupant load?`,
    replies: [`150 people`, `70 people`, `105 people`, `1,050 people`],
    right: 0,
    why: `1,050 ÷ 7 = 150. With more than 49 occupants it needs at least two exits.`,
  },
  {
    ask: `Under the 2010 ADA Standards, how many accessible spaces does a parking lot of 60 spaces need?`,
    replies: [`1`, `2`, `3`, `6`],
    right: 2,
    why: `Lots of 51 to 75 spaces need 3 accessible spaces, at least one of them van-accessible, on the shortest accessible route to the entrance.`,
  },
  {
    ask: `The owner changes a finish by phone. What should the architect do the same day?`,
    replies: [`Nothing until the next meeting`, `Tell the contractor to start at once`, `Wait for the owner to write it up`, `Send a short confirming email stating the decision and asking for corrections`],
    right: 3,
    why: `A confirming email records who decided what, what it changes, and invites a correction. A decision not written down is easily disputed later.`,
  },
  {
    ask: `A plan reviewer's comment seems wrong to you. What is the professional response?`,
    replies: [`Leave it unanswered`, `Answer it by number, explaining politely why no change is needed, with the code section`, `Make the change quietly and say nothing`, `Complain to the reviewer's manager`],
    right: 1,
    why: `Every comment gets an answer. If no change is needed, explain with the numbers and the code section. Reviewers usually accept a clear answer.`,
  },
  {
    ask: `Work completed and stored is $320,000, retainage is 5%, and previous certificates total $200,000. What payment is due?`,
    replies: [`$120,000`, `$104,000`, `$304,000`, `$16,000`],
    right: 1,
    why: `$320,000 − $16,000 retainage = $304,000. Less $200,000 already certified = $104,000.`,
  },
  {
    ask: `Which paper changes a construction contract's price or time, signed by the owner and contractor?`,
    replies: [`A change order`, `An RFI answer`, `A submittal`, `A field report`],
    right: 0,
    why: `A change order changes the price or time. An RFI answer or an ASI makes no change in cost or time.`,
  },
  {
    ask: `A railing left off the drawings would have cost $4,000 in the bid. Added later it costs $7,200. Under betterment, what is the extra cost of the omission?`,
    replies: [`$7,200`, `$4,000`, `$11,200`, `$3,200`],
    right: 3,
    why: `The owner would have paid $4,000 anyway. The extra from adding it late is $7,200 − $4,000 = $3,200, plus any damage it caused.`,
  },
  {
    ask: `A student has done a careful pre-design study but has no license. How should the packet name its author?`,
    replies: [`"Architect"`, `"Prepared by [name], architecture student," marked as a student study`, `"Licensed designer"`, `"Architect in training, licensed"`],
    right: 1,
    why: `"Architect" is a title the law reserves for licensed people in every U.S. state. Name yourself honestly and mark the work as a student study.`,
  },
];
