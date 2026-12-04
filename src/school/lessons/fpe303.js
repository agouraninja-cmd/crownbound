// FPE 303 — Building Fire Safety & Egress. Professor Ruth Wojtasik, the Burn
// Room, in the Beacon Hall. Four lessons and the final test; the shape is
// written at the top of ./index.js. Stations: 0 the demonstration table (the
// model floor plan and the model corridor), 1 the burn table (steel bars under
// the flame), 2 the sprinkler rig (not used here: FPE 302's).

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: "fpe303-1",
    title: "Egress and how people move in a fire",
    minutes: 14,
    goals: [
      "Name the three parts of a means of egress and size exits from the occupant load",
      "Add up the time a building needs to empty: detection, pre-movement, travel and queue",
      "Estimate the time a crowd takes to pass a door",
    ],
    steps: [
      {
        say: "Welcome to the safety class. Detectors and sprinklers help, but in the end a building is safe if people can get out of it. That is egress.",
        board: {
          title: "FPE 303 · Lesson 1",
          lines: [
            "Means of egress: three parts",
            "Occupant load sets the exits",
            "People do not leave at once",
            "Flow through a door: width and time",
          ],
        },
      },
      {
        say: "A means of egress is a continuous path from any point in a building to safety outside. Codes split it into three parts.",
        board: {
          title: "Means of egress",
          lines: [
            "Exit access: the way TO an exit (rooms, aisles, corridors)",
            "Exit: protected path (enclosed stair, exit passage)",
            "Exit discharge: from the exit to the street or public way",
            "No dead ends, no locked doors against the flow",
          ],
        },
      },
      { say: "The exit part is the one that is fire-rated. An enclosed stair is a protected tube, built so that fire and smoke are kept out while you go down." },
      {
        say: "How many people? Codes give each use a floor area per person. Divide the area by it for the load. These are U.S. model-code values; check yours.",
        board: {
          title: "Occupant load factors (IBC, approximate)",
          lines: [
            "Business offices: 150 ft² gross per person",
            "Classrooms: 20 ft² net per person",
            "Assembly, tables and chairs: 15 ft² net per person",
            "Load = area ÷ factor. Round up",
            "Fire code posts the maximum on a sign",
          ],
        },
      },
      {
        say: "Now exits. A space over 49 people usually needs two exits, and over 500 needs three. Then each exit must be wide enough.",
        board: {
          title: "Width and count",
          lines: [
            "Door, corridor, ramp: 0.2 in of width per person",
            "Stairs: 0.3 in per person",
            "Exits: 2 for up to 500 people, 3 for 501–1,000, 4 above",
            "Stairs at least 44 in wide; doors 32 in clear",
            "Loss of one exit must leave at least half the capacity",
          ],
        },
      },
      {
        say: "Worked example. A banquet room, 3,000 ft² net. 3,000 ÷ 15 is 200 people. Doors need 200 × 0.2 = 40 inches in all.",
      },
      {
        check: {
          ask: "A 4,500 ft² net classroom building floor holds only classrooms (20 ft² net per person). The occupant load is:",
          replies: ["90", "225", "150", "22"],
          right: 1,
          why: "4,500 ÷ 20 = 225 people. The number 90 would come from dividing by 50, and 22 from multiplying by 0.005. Always divide area by the factor.",
        },
      },
      {
        say: "Here is what nobody expects. When the alarm sounds, people do not run. They finish a call and ask a neighbor. That delay is pre-movement time.",
      },
      {
        say: "Safety is a race between two clocks. If you can finish before the smoke wins, the design works.",
        board: {
          title: "ASET versus RSET",
          lines: [
            "ASET: available safe egress time (until conditions turn deadly)",
            "RSET: required safe egress time (people actually out)",
            "RSET = detection + alarm + pre-movement + travel/queue",
            "Safe if ASET > RSET, with a margin",
          ],
        },
      },
      { say: "Pre-movement is often the largest part of RSET. Someone asleep takes far longer than someone at a desk. Designers estimate it from studies." },
      { say: "People also follow patterns. They head for the door they came in by, even past a nearer exit. They look for others and wait to believe the alarm." },
      { say: "In 2003, 100 people died in a Rhode Island nightclub fire. Many made for the main door they came in by, and the crowd jammed it." },
      {
        check: {
          ask: "A building has two equal exits. Occupants all head for the main entrance they came in by. What does this mean for design?",
          replies: ["Nothing: people always use the nearest exit", "Exits must be clear, marked, and spread so all can serve", "The main door can be the only exit", "Extra exits are wasteful"],
          right: 1,
          why: "People rely on the familiar way. So alternate exits must be obvious, lit, marked and truly available, and the main entrance must not be the only one.",
        },
      },
      {
        say: "Now how fast a crowd moves. A thin crowd walks freely. As it thickens people slow down, until it flows like a thick liquid.",
        board: {
          title: "Crowd flow (SFPE)",
          lines: [
            "Density D (people per m²); speed S = 1.4 (1 − 0.266 D) m/s",
            "Specific flow Fs = S × D, in people per second per meter",
            "Peak Fs ≈ 1.3 people/s/m, at D ≈ 1.9 per m²",
            "Effective width = clear width − boundary layer at each wall",
            "Time to pass a door: t = P / (Fs × effective width)",
          ],
        },
      },
      {
        say: "Worked example. 200 people, effective width 1.2 m. 1.3 × 1.2 = 1.56 people per second. 200 ÷ 1.56 = 128 seconds.",
      },
      {
        lab: {
          title: "Run the evacuation drill",
          at: 0,
          intro: "Come to the demonstration table. Hollis has the model floor plan out, 120 figures and a stopwatch. You are the drill leader.",
          steps: [
            {
              do: "Sound the alarm, everyone goes at once, one door",
              see: "The first figures are out in seconds. A thick queue forms at the single 36-inch door. The last one is out after roughly 150 seconds.",
            },
            {
              do: "Say what sets the time",
              ask: "What controls how long the drill takes?",
              replies: ["How fast people walk", "The width of the door", "How loud the alarm is"],
              right: 1,
              why: "Walking took a few seconds. The queue is the delay: people must pass the door at a fixed rate per meter of width. Doors set the time.",
            },
            {
              do: "Open a second door of the same width",
              see: "The crowd splits and the queue halves. The last figure is out after roughly 75 seconds. Twice the width, half the time.",
            },
            {
              do: "Make a third of the figures wait one minute to start",
              see: "The queue is smaller because people arrive at the door spread out. But the last figure leaves later, because that figure started late.",
            },
            {
              do: "Block one of the two doors with a chair",
              ask: "One door is blocked. What happens to the drill time?",
              replies: ["About the same", "It doubles, as with one door", "It halves"],
              right: 1,
              why: "A blocked door leaves one door working, so the time doubles. This is why the code says losing one exit must leave at least half the capacity.",
            },
          ],
          record: "In your own words: what is the difference between how long people take to walk and how long they take to pass the door.",
          after: "That is the lesson of every exit design: it is not the walk, it is the doorway.",
        },
      },
      { pause: "Any questions so far? The ASET and RSET idea runs through the whole class, so ask now." },
      {
        solve: {
          title: "Stair width",
          prompt: "A 30,000 ft² gross office floor at 150 ft² per person must empty by stairs at 0.3 in of width per person. What total stair width, in inches, does the capacity rule require?",
          answer: 60,
          unit: "inches",
          hints: [
            "Occupant load = 30,000 ÷ 150.",
            "That is 200 people. Multiply by 0.3 inches each.",
          ],
          solution: "Occupant load = 30,000 / 150 = 200 people. Stair width = 200 × 0.3 = 60 in total. With two stairs that is 30 in each, but each stair must still be at least 44 in wide, so the minimum governs.",
          after: "Sixty on paper, 88 in practice: two 44-inch stairs. The minimum width won.",
        },
      },
      {
        solve: {
          title: "Time through a door",
          prompt: "300 people pass one door with an effective width of 0.9 m. Use the peak specific flow of 1.3 people/s/m. How many seconds does the last person take to get through?",
          answer: 256,
          tolerance: 3,
          unit: "seconds",
          hints: [
            "Flow rate = 1.3 × 0.9 people per second.",
            "t = 300 ÷ 1.17.",
          ],
          solution: "Flow = Fs × width = 1.3 × 0.9 = 1.17 people/s. t = 300 / 1.17 = 256 s, a bit over four minutes. A second equal door would cut this to about 128 s.",
          after: "Four minutes. A designer would add a second door long before accepting that.",
        },
      },
      {
        note: {
          prompt: "In your own words: why can a building with short walks still take a long time to empty?",
          example: "Because people have to pass doors and stairs at a fixed rate per width, a queue forms, and they also wait before they move at all.",
        },
      },
      { say: "Next lesson: while people are leaving, the structure has to stand. We look at what heat does to steel, concrete and wood." },
    ],
    recap: [
      "A means of egress has exit access, exit and exit discharge. Occupant load is area ÷ a factor; width is 0.2 in per person, 0.3 on stairs.",
      "Safe design means ASET > RSET. RSET adds detection, alarm, pre-movement and travel with any queue. Pre-movement is often the biggest piece.",
      "People take the familiar way, look for others and delay. Exits must be obvious, clear and spread apart.",
      "Time through a door is people ÷ (1.3 × effective width). Doors, not walking, usually set the evacuation time.",
    ],
    words: [
      { term: "means of egress", means: "The continuous path from any point in a building to a public way outside" },
      { term: "occupant load", means: "The number of people a space is counted to hold, from area and a use factor" },
      { term: "pre-movement time", means: "The delay between the alarm and when people start to move" },
      { term: "ASET / RSET", means: "Available and required safe egress time" },
      { term: "specific flow", means: "People per second passing each meter of width" },
      { term: "effective width", means: "The clear width of a door or stair less the unused strip at each wall" },
    ],
    homework: {
      deed: "Map the exits of a building you use",
      how: "In a building you use often, find every exit from where you usually sit. Walk to each and count your steps. Check that the door opens without a key and the way outside is clear. Note which one you would naturally use, and which one you did not know about.",
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: "fpe303-2",
    title: "Fire resistance of structures",
    minutes: 14,
    goals: [
      "Say what a fire resistance rating means and what it does not",
      "Explain how steel, concrete and wood respond to fire",
      "Calculate steel expansion and the section left of a charring timber beam",
    ],
    steps: [
      {
        say: "While people leave, and while firefighters work, the building has to stay up. Heat attacks the structure. Today: how, and how we hold it off.",
        board: {
          title: "FPE 303 · Lesson 2",
          lines: [
            "Fire resistance rating: hours in the standard fire",
            "Steel weakens, and expands",
            "Concrete cracks and can spall",
            "Wood chars at a steady rate",
          ],
        },
      },
      { say: "Structure and walls are passive protection. They have no moving parts and no power. They simply stay in place and resist heat for a stated time." },
      {
        say: "The time is a fire resistance rating, such as one hour or two. It comes from a standard test. You met that test in the fire dynamics class.",
        board: {
          title: "Standard fire (ASTM E119 / UL 263)",
          lines: [
            "A furnace follows a fixed time-temperature curve",
            "5 min: 1,000 F    30 min: 1,550 F",
            "1 hr: 1,700 F     2 hr: 1,850 F",
            "Rating = time the assembly passes its criteria",
          ],
        },
      },
      { say: "A two-hour rating does not mean the building survives two hours of any fire. It means the assembly passed a test of a stated fire. Real fires differ." },
      {
        say: "Steel first. It does not burn, but it softens. Its yield strength stays full to about 400 degrees Celsius, then falls fast.",
        board: {
          title: "Steel strength at heat",
          lines: [
            "Up to 400 C (750 F): full yield strength",
            "500 C (930 F): about 78 percent",
            "600 C (1,110 F): about 47 percent",
            "700 C (1,290 F): about 23 percent",
            "Stiffness drops too, so beams sag",
          ],
        },
      },
      { say: "From mechanics of materials: a loaded member fails when its remaining strength falls to the load it carries. Heavier loads fail at lower temperatures." },
      {
        check: {
          ask: "A steel beam carries a load that uses 78 percent of its cold strength. Using the table, at about what temperature does it reach failure?",
          replies: ["400 C", "500 C", "600 C", "700 C"],
          right: 1,
          why: "At 500 C steel keeps about 78 percent of its strength, which is exactly the load it carries. A beam carrying half its capacity would hold on to about 600 C.",
        },
      },
      {
        lab: {
          title: "Heating steel and wood",
          at: 1,
          intro: "Come over to the burn table. Amara has two loaded steel bars over a gas burner, one thin, one thick, each with a thermocouple.",
          steps: [
            {
              do: "Light the burner under both bars",
              see: "The thin bar warms quickly, glowing dull red after a few minutes. The thick bar lags far behind. Thin steel heats faster than heavy steel in the same flame.",
            },
            {
              do: "Watch the loaded bars",
              ask: "Which bar sags first?",
              replies: ["The thick bar, it has more weight", "The thin bar, it reaches the hot range sooner", "Neither, steel does not weaken"],
              right: 1,
              why: "Less mass for the same surface takes the heat quicker. The thin bar reaches its critical temperature first, so it sags first.",
            },
            {
              do: "Coat a third bar with intumescent paint and heat it",
              see: "The paint puffs into a thick foam of char. The thermocouple under it climbs slowly and stays below the other two for many minutes.",
            },
            {
              do: "Say what the coat does",
              ask: "How does the puffed coating protect the steel?",
              replies: ["It gives off flame retardant gas only", "It insulates, slowing the heat reaching the steel", "It makes steel stronger"],
              right: 1,
              why: "The foam is a thick insulating layer. It delays the temperature rise, buying minutes before steel reaches its critical temperature.",
            },
            {
              do: "Put a block of heavy timber in the same flame",
              see: "The surface chars and turns black, but the char layer slows the heat. Under it the wood is cool and sound. The block keeps most of its section.",
            },
          ],
          record: "In your own words: why does a thin steel member need protection sooner than a thick one?",
          after: "Each material fails by its own route: steel by softening, wood by losing section. Protection is chosen to match.",
        },
      },
      {
        say: "Protecting steel is a matter of delaying the temperature rise. There are four usual ways, and the one you choose comes from a tested listing.",
        board: {
          title: "Protecting steel",
          lines: [
            "Spray-applied fire-resistive material (cementitious or fiber)",
            "Intumescent paint: swells when hot",
            "Gypsum board enclosure",
            "Concrete encasement",
            "Thickness depends on member size and the rating",
          ],
        },
      },
      { say: "Size matters. A light, thin section has lots of surface for its weight, so it heats faster and needs more protection. Heavy sections heat slowly." },
      {
        say: "Steel also grows, about 12 millionths of its length per degree Celsius. In a long, restrained beam that growth pushes on walls and columns.",
      },
      { say: "Concrete behaves differently. It is not so much weakened as cracked. Moist concrete can spall: a piece breaks off as trapped water turns to steam." },
      { say: "Concrete cover over the rebar is protection too. Steel bar buried deep stays cool. Lose the cover, and the bar heats up like any steel." },
      {
        say: "Wood chars. A common design rule: heavy timber chars at about 1.5 inches per hour. The char layer insulates, so the wood inside stays strong.",
        board: {
          title: "Timber charring",
          lines: [
            "Char rate ≈ 1.5 in per hour (nominal)",
            "Charred wood carries no load; the core still does",
            "Real designs add ~0.6 in of heat-weakened wood under the char",
            "Reduced section: b − 2c wide, d − c deep (3 sides)",
            "Section modulus S = b d² / 6",
          ],
        },
      },
      {
        check: {
          ask: "A heavy timber post is 12 in by 12 in and chars on all four sides at 1.5 in/h. After one hour its uncharred section is about:",
          replies: ["12 by 12 in, nothing changes", "9 by 9 in", "6 by 6 in", "10.5 by 10.5 in"],
          right: 1,
          why: "Each side loses 1.5 in, so each dimension loses 3 in. 12 − 3 = 9. That gives 9 in × 9 in, about 56 percent of the original area.",
        },
      },
      { pause: "Any questions so far? The idea to keep is that each material loses strength in its own way." },
      {
        solve: {
          title: "A beam that grows",
          prompt: "A steel beam 20 m long is heated from 20 C to 520 C. Steel expands 12 × 10⁻⁶ per C. How many millimeters longer does it get if nothing holds it?",
          answer: 120,
          tolerance: 1,
          unit: "mm",
          hints: [
            "ΔL = α × L × ΔT.",
            "ΔT = 500 C. ΔL = 12e-6 × 20 × 500 = 0.12 m.",
          ],
          solution: "ΔL = α L ΔT = 12 × 10⁻⁶ × 20 m × 500 C = 0.12 m = 120 mm. A beam stopped by walls or columns pushes on them with huge force instead.",
          after: "A hand's width. In a real building that length goes somewhere, often into a wall.",
        },
      },
      {
        solve: {
          title: "Strength left in a timber beam",
          prompt: "A glulam beam is 12 in wide and 24 in deep, exposed on its bottom and two sides. It chars at 1.5 in/h for 1 hour. What section modulus S = b d² / 6 remains, in in³?",
          answer: 759,
          tolerance: 2,
          unit: "in³",
          hints: [
            "Char depth is 1.5 in. Width = 12 − 2(1.5) = 9 in. Depth = 24 − 1.5 = 22.5 in.",
            "S = 9 × 22.5² / 6.",
          ],
          solution: "Width = 12 − 3 = 9 in. Depth = 24 − 1.5 = 22.5 in. S = 9 × 22.5² / 6 = 9 × 506.25 / 6 = 759 in³. The original was 12 × 24² / 6 = 1,152 in³, so about 66 percent remains.",
          after: "Two thirds of the bending strength after an hour of fire. Designers oversize timber to allow for this.",
        },
      },
      {
        explain: {
          ask: "Explain why a thin steel beam and a thick timber beam fail in different ways in fire.",
          look: ["steel", "soften", "temperature", "char", "section"],
          model: "Steel loses strength as its temperature rises, and a thin member heats fast, so it softens and sags. Timber chars from the outside in and the char insulates, so it fails by losing section.",
        },
      },
      { say: "Next: containing the fire and its smoke by compartments, and controlling smoke with fans and pressure." },
    ],
    recap: [
      "A fire resistance rating is the time an assembly passes the standard fire test. It does not predict a real fire, but it ranks assemblies fairly.",
      "Steel keeps full strength to about 400 C and about half at 600 C; thin steel heats fast. Protect it with sprayed material, paint, board or concrete.",
      "Steel expands about 12 millionths per degree: 120 mm over 20 m for 500 C. Restrained expansion pushes on the frame.",
      "Concrete spalls and needs cover over rebar. Heavy timber chars at about 1.5 in/h and the core keeps carrying load.",
    ],
    words: [
      { term: "fire resistance rating", means: "Hours an assembly passes the standard fire test" },
      { term: "passive protection", means: "Fire protection built into the building that works without power or action" },
      { term: "intumescent", means: "A coating that swells into an insulating char when hot" },
      { term: "spalling", means: "Pieces of concrete breaking off in fire as trapped moisture turns to steam" },
      { term: "char rate", means: "How fast wood burns inward, in inches per hour" },
      { term: "critical temperature", means: "The steel temperature at which a loaded member fails" },
    ],
    homework: {
      deed: "Find the fire resistance in a building near you",
      how: "In a building you use, find evidence of passive protection: rated door labels, sprayed material on steel above a ceiling tile (ask facilities), exposed heavy timber, or a rated wall sign. Write down the type of construction you think it is and one rating you can find.",
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: "fpe303-3",
    title: "Smoke control and compartmentation",
    minutes: 14,
    goals: [
      "Explain how fire barriers, doors, dampers and firestopping keep a fire in its compartment",
      "Estimate the pressure the stack effect puts across a tall building",
      "Check a pressurized stair's door force and estimate the smoke a fire plume makes",
    ],
    steps: [
      {
        say: "Two strategies keep a fire from becoming a building fire. Hold it in a box, and keep its smoke out of the places people use to escape.",
        board: {
          title: "FPE 303 · Lesson 3",
          lines: [
            "Compartmentation: rated walls, floors, doors",
            "Dampers and firestopping close the gaps",
            "Pressurize stairs, exhaust atriums",
            "Stack effect, and why it matters",
          ],
        },
      },
      {
        say: "Compartmentation divides a building into cells. A fire stays in its cell for a rated time. Each kind of barrier has a job.",
        board: {
          title: "Barriers",
          lines: [
            "Fire barrier: rated wall, around stairs, shafts, hazards",
            "Fire wall: separates a building into separate buildings",
            "Smoke barrier: stops smoke, e.g. in hospitals",
            "Rated floor: keeps fire from climbing",
          ],
        },
      },
      { say: "A wall is only as good as its weakest hole. A two-hour wall takes a one-and-a-half-hour door, and doors must close on their own." },
      {
        say: "Pipes and cables pass through walls and floors. Every hole must be sealed with a tested firestop system, or fire slips through a tiny gap.",
      },
      {
        say: "Ducts are a gap too. Where a duct crosses a rated wall, a damper is fitted. There are different kinds, and the difference is what closes them.",
        board: {
          title: "Dampers",
          lines: [
            "Fire damper: closes when a fusible link melts (about 165 F)",
            "Smoke damper: closes on a signal from the alarm or a detector",
            "Combination damper: does both",
            "Test and maintain them: a stuck damper is a hole",
          ],
        },
      },
      {
        check: {
          ask: "A building has a 2-hour wall with a duct passing through and no damper. What is the weakness?",
          replies: ["None, ducts are inside the building", "A hole for fire and smoke that the rating does not cover", "The wall is too thick", "The duct is too cold"],
          right: 1,
          why: "A rating applies to the wall as tested, with no openings. An undamped duct is an opening, so fire and smoke pass through the wall around the rating.",
        },
      },
      {
        say: "Now smoke control. Smoke moves by buoyancy and pressure. The biggest push in a tall building is the stack effect: in winter it is a chimney.",
        board: {
          title: "Stack effect",
          lines: [
            "Δp = 3,460 (1/To − 1/Ti) h     pascals",
            "To, Ti: outside and inside temperatures, kelvin",
            "h: height above or below the neutral plane, m",
            "Example: To = 253 K, Ti = 294 K, h = 30 m: Δp = 57 Pa",
          ],
        },
      },
      { say: "Cold air pushes in low and warm air pushes out high. That pressure drives smoke up stairs and shafts. In summer with air conditioning it can reverse." },
      {
        say: "Pressurization fights it. A fan blows air into the stair, so an opened door sends air out into the floor and smoke stays out.",
      },
      {
        lab: {
          title: "The model corridor",
          at: 0,
          intro: "Come to the demonstration table. Hollis has the model corridor with a burn room at one end, a stair door at the other, and a smoke generator.",
          steps: [
            {
              do: "Start the smoke in the burn room and open its door",
              see: "Smoke pours out of the top of the doorway into the corridor and spreads along the ceiling. Fresh air flows in low through the bottom of the same door.",
            },
            {
              do: "Say where the smoke leaves",
              ask: "In the open doorway, where does the smoke go?",
              replies: ["Out the bottom, along the floor", "Out the top, with air coming in below", "Straight through the middle"],
              right: 1,
              why: "Hot smoke is buoyant, so it leaves along the top of the opening. Cooler air comes in underneath. This two-way flow is what you see in a real doorway.",
            },
            {
              do: "Open the stair door, with the stair fan off",
              see: "Smoke drifts down the corridor and into the stair, drawn by the draft. The stair, which should be the safe place, now has smoke in it.",
            },
            {
              do: "Switch on the stair fan and open the door again",
              see: "Air flows from the stair into the corridor, a steady breeze through the open door. The smoke stays in the corridor and the stair stays clear.",
            },
            {
              do: "Predict the airflow direction",
              ask: "With the fan on and the stair door open, which way does air move through the doorway?",
              replies: ["From the corridor into the stair", "From the stair into the corridor", "It does not move"],
              right: 1,
              why: "The stair is at higher pressure. Air flows from high to low pressure, so it moves into the corridor and holds the smoke back.",
            },
          ],
          record: "In your own words: why does making the stair pressure higher keep smoke out of it?",
          after: "That is pressurization in one picture. Now the numbers that make it work in a real stair.",
        },
      },
      {
        say: "There is a limit. The pressure also pushes on the door. Too much and no one can open it. The code caps the force at about 30 pounds.",
        board: {
          title: "Door opening force",
          lines: [
            "F = Fdc + 5.2 W A Δp / (2 (W − d))     lbf",
            "Fdc: closer force; W: door width ft; A: door area ft²",
            "Δp: pressure difference, in. water; d: knob to latch edge, ft",
            "Example: Fdc 10, W 3, A 21, d 0.25, Δp 0.15: F = 18.9 lbf",
            "Keep F at or below 30 lbf",
          ],
        },
      },
      {
        check: {
          ask: "A designer raises a stair's pressure difference to make smoke control safer. What is the risk?",
          replies: ["The stair loses its fire rating", "People may be unable to open the stair door", "The fan will run out of air", "Smoke will move faster"],
          right: 1,
          why: "Door force grows with pressure difference. Past the limit, about 30 lbf, a person cannot open the door against the pressure, and the stair becomes a trap.",
        },
      },
      {
        say: "Large open spaces like atriums use exhaust instead. Fans pull smoke from the top to keep the smoke layer high, with clear air at head height.",
      },
      {
        say: "The exhaust must match what the plume makes. It grows with fire size and with height. Above the flame, this is the standard equation.",
        board: {
          title: "Axisymmetric plume (NFPA 92)",
          lines: [
            "ṁ = 0.071 Qc^(1/3) z^(5/3) + 0.0018 Qc   kg/s",
            "Qc: convective heat release, kW   z: height above fuel, m",
            "Example: Qc = 700 kW, z = 10 m",
            "0.071 × 8.88 × 46.4 + 1.26 = 30.5 kg/s",
          ],
        },
      },
      { pause: "Any questions so far? The stack effect and the door force are the two formulas to be sure of." },
      {
        solve: {
          title: "Stack effect in winter",
          prompt: "Outside it is −10 C (263.15 K) and inside it is 21 C (294.15 K). Use `Δp = 3460 (1/To − 1/Ti) h`. What is the pressure difference, in Pa, at 40 m from the neutral plane?",
          answer: 55.4,
          tolerance: 1,
          unit: "Pa",
          hints: [
            "1/263.15 = 0.0038001 and 1/294.15 = 0.0033996.",
            "The difference is 0.0004005. Multiply by 3,460 and by 40.",
          ],
          solution: "1/To − 1/Ti = 0.0038001 − 0.0033996 = 0.0004005. Δp = 3,460 × 0.0004005 × 40 = 55.4 Pa. Over a door, that is a strong push for smoke to rise up the stair.",
          after: "About 55 pascals, or 0.22 in. of water. A stair needs only about 0.05 in. to hold smoke out, so the stack is a big push.",
        },
      },
      {
        solve: {
          title: "Will the stair door open?",
          prompt: "A stair door is 3.5 ft wide and 7 ft tall (A = 24.5 ft²), d = 0.25 ft, closer force 12 lbf. Pressure difference is 0.20 in. water. Use `F = Fdc + 5.2 W A Δp / (2 (W − d))`. What force, in lbf, opens it?",
          answer: 25.7,
          tolerance: 0.3,
          unit: "lbf",
          hints: [
            "5.2 × 3.5 × 24.5 × 0.20 = 89.2.",
            "Divide by 2 × (3.5 − 0.25) = 6.5, which gives 13.7. Add 12.",
          ],
          solution: "5.2 × 3.5 × 24.5 × 0.20 = 89.2. 2 (W − d) = 2 × 3.25 = 6.5. 89.2 / 6.5 = 13.7. F = 12 + 13.7 = 25.7 lbf. That is under the 30 lbf limit, but not by much.",
          after: "Twenty-five and a half pounds, passing with little room. A higher pressure would trap people.",
        },
      },
      {
        note: {
          prompt: "In your own words: the three ways a design stops smoke from reaching the stairs and halls people use to escape.",
          example: "Rated barriers with dampers and firestopping keep the fire and smoke in its compartment. Pressurizing the stairs keeps smoke out of them. Atrium exhaust holds the smoke layer high.",
        },
      },
      { say: "Last lesson: what if your design does not follow the rulebook exactly, and you must convince the person who approves it?" },
    ],
    recap: [
      "Compartments are rated barriers with self-closing doors, dampers where ducts cross, and firestopping at every pipe and cable.",
      "Stack effect Δp = 3,460 (1/To − 1/Ti) h. A 40 m height in winter gives about 55 Pa and drives smoke up shafts.",
      "Stair pressurization makes air flow out of the stair. Door force F = Fdc + 5.2 W A Δp / (2 (W − d)) must stay at or below about 30 lbf.",
      "Atriums exhaust the plume's smoke. The plume flow grows as Qc^(1/3) z^(5/3): bigger fire and more height mean more smoke.",
    ],
    words: [
      { term: "compartmentation", means: "Dividing a building into cells with rated barriers to hold fire and smoke" },
      { term: "firestop", means: "A tested seal that fills the gap where a pipe or cable passes through a rated wall or floor" },
      { term: "damper", means: "A flap in a duct that closes to stop fire or smoke passing through" },
      { term: "stack effect", means: "Pressure from the density difference between warm indoor and cold outdoor air in a tall building" },
      { term: "pressurization", means: "Fans holding a stair at higher pressure so smoke stays out" },
      { term: "neutral plane", means: "The height where indoor and outdoor pressures are equal" },
    ],
    homework: {
      deed: "Inspect the fire doors in your building",
      how: "Find three fire doors on stairs or corridors in your building. Check that each has a rating label on the edge, closes fully by itself, latches, and is not propped open. Note any that fail. If one does, tell the building manager.",
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: "fpe303-4",
    title: "Performance-based design and the code official",
    minutes: 13,
    goals: [
      "Explain the difference between prescriptive and performance-based design",
      "Set goals, criteria and design fires for a performance-based analysis",
      "Compare ASET and RSET and present the result to a code official",
    ],
    steps: [
      {
        say: "So far we followed rules: this many exits, this wide, this rated. That is prescriptive design. When a building does not fit, we prove it is safe.",
        board: {
          title: "FPE 303 · Lesson 4",
          lines: [
            "Prescriptive: follow the listed rules",
            "Performance-based: show the goals are met",
            "Goals, criteria, scenarios, analysis",
            "Convincing the official",
          ],
        },
      },
      { say: "A stadium, an airport, a tall atrium or an old building reused may not fit a code written for ordinary buildings." },
      {
        say: "Performance-based design starts from what we want, not from the rule. The steps are in order, and each one feeds the next.",
        board: {
          title: "The performance-based process",
          lines: [
            "1 Goals: life safety, property, continuity of use",
            "2 Criteria: measurable limits (visibility, heat, gas)",
            "3 Design fires: scenarios that stress the building",
            "4 Trial design and analysis (hand, zone, CFD, egress model)",
            "5 Compare, document, review, approve",
          ],
        },
      },
      { say: "Goals are plain. Nobody dies, and nobody is hurt, beyond the room of origin. A criterion turns this into a number you can test." },
      {
        say: "Tenability criteria are the limits for people to survive and move. These typical values are agreed with the official, not a law.",
        board: {
          title: "Tenability (typical choices)",
          lines: [
            "Smoke layer kept above about 2 m (head height)",
            "Visibility of 10 m or more in large spaces",
            "Hot layer below about 60 C at head height",
            "Toxic gas below limits set by a recognized method",
          ],
        },
      },
      {
        check: {
          ask: "Which of these is a performance criterion rather than a goal?",
          replies: ["Occupants survive", "The smoke layer stays above 2 m for the whole evacuation", "The building is safe", "People are not hurt"],
          right: 1,
          why: "A criterion is measurable. The 2 m layer height can be checked with a calculation. The other choices are goals: statements of intent, with no number to test.",
        },
      },
      {
        say: "Design fires are the scenarios. Skip the average fire. Test the ones that hurt: a fast fire in the busiest room, or one with sprinklers off.",
      },
      { say: "Then analysis. Simple cases go by hand. Large spaces use computer models: zone models, CFD for complex flows, egress models for crowds." },
      { say: "Whatever the tool, check the model against tests or known results, and state every assumption. Hidden assumptions fail reviews." },
      {
        say: "The decision comes down to two clocks again. Compare how long people need with how long they have, with a margin for what the model cannot see.",
        board: {
          title: "ASET versus RSET, with margin",
          lines: [
            "RSET = detection + alarm + pre-movement + travel/queue",
            "ASET: time until a criterion is exceeded",
            "Margin = ASET − RSET",
            "Safety factor = ASET / RSET; designers want clearly above 1",
          ],
        },
      },
      { say: "How big a margin? No single number. A sprinkler could fail, a door could jam, people could be slow. More uncertainty, more margin." },
      {
        say: "Now the person who says yes. The authority having jurisdiction, the AHJ, has the power and the duty to protect the public. Not your opponent.",
      },
      {
        say: "Meet early. Agree goals, criteria, design fires and tools in a short design brief before any analysis. Surprises at the end cause rejections.",
      },
      {
        say: "The burden is on you to show it is safe. Be clear, give your assumptions, and show sensitivity: what happens if a value changes.",
      },
      {
        check: {
          ask: "An engineer finds her design fails when the sprinklers are off. What should she do before meeting the official?",
          replies: ["Leave that case out of the report", "Add a measure such as a smoke exhaust, and report the case", "Assume sprinklers always work", "Ask the official to ignore it"],
          right: 1,
          why: "Hiding a weak case destroys trust and can kill people. Show it, add redundancy, and rerun. Officials approve engineers who find their own weak points.",
        },
      },
      {
        lab: {
          title: "Defend a design to the official",
          at: 0,
          intro: "Come to the demonstration table. Hollis plays the fire marshal. You propose an atrium with fewer exits than the rule. Answer his questions.",
          steps: [
            {
              do: "Present your result",
              see: "Your analysis says everyone is out in 280 seconds. The smoke layer stays above 2 m for 400 seconds. Hollis nods slowly and reaches for his notes.",
            },
            {
              do: "Hollis asks about the margin",
              ask: "Hollis: your RSET is 280 and your ASET is 400. How should you describe this?",
              replies: ["A margin of 120 s (ratio 1.4), subject to checking assumptions", "Perfectly safe, no further question", "A failure, since 400 is not 280"],
              right: 0,
              why: "Margin = 400 − 280 = 120 s, and the ratio is 1.43. Say so, then show what changes it. 'Perfectly safe' is not an engineering statement.",
            },
            {
              do: "Hollis asks: what if the sprinklers fail?",
              see: "You rerun with sprinklers off. ASET drops to 260 s, below your RSET of 280. Hollis raises an eyebrow. The design does not hold without sprinklers.",
            },
            {
              do: "Choose your response",
              ask: "What is the right response to this finding?",
              replies: ["Hide it, since sprinklers will work", "Report it, and add a measure such as a smoke exhaust or another exit", "Argue that sprinklers never fail"],
              right: 1,
              why: "Honest analysis shows the weakness. Add redundancy, like a smoke exhaust or an exit, then document it. An official trusts engineers who show their failures.",
            },
            {
              do: "Agree the conditions of approval",
              see: "Hollis writes: sprinklers, smoke exhaust and a posted occupant limit must be kept as designed. The approval is tied to the assumptions you made.",
            },
          ],
          record: "In your own words: why does the engineer have to tell the official about a weakness in the design?",
          after: "Trust is your real asset. A design is only as safe as the conditions that keep it that way.",
        },
      },
      { pause: "Any questions so far? This is the part where the engineering meets the person, so ask freely." },
      {
        solve: {
          title: "The margin",
          prompt: "A design has detection 30 s, alarm and pre-movement 150 s, and travel plus queue 105 s. The smoke layer falls below 2 m at 360 s. What is the margin, ASET − RSET, in seconds?",
          answer: 75,
          unit: "seconds",
          hints: [
            "RSET = 30 + 150 + 105.",
            "RSET is 285 s. Subtract it from 360.",
          ],
          solution: "RSET = 30 + 150 + 105 = 285 s. ASET = 360 s. Margin = 360 − 285 = 75 s. The ratio ASET / RSET is 1.26. Whether that is enough depends on how uncertain the inputs are.",
          after: "Seventy-five seconds, a ratio of 1.26. Then comes the argument about whether that is enough.",
        },
      },
      {
        code: {
          title: "Write to the code official",
          kind: "write",
          prompt: "Write a short note to the code official asking to use a performance-based design for an atrium. Say what you compared, the result, and the margin.",
          starter: "",
          tests: [
            { name: "40 to 160 words", words: [40, 160] },
            { name: "Mentions ASET or available time", uses: "ASET|available safe egress|available time", flags: "i" },
            { name: "Mentions RSET or required time", uses: "RSET|required safe egress|required time", flags: "i" },
            { name: "States a margin or safety factor", uses: "margin|safety factor|ratio", flags: "i" },
            { name: "Addresses the official or authority", uses: "official|authority|AHJ|marshal|reviewer", flags: "i" },
          ],
          hints: [
            "Open by addressing the official and saying what you are asking for.",
            "Give the two times, the available time and the required time, and the margin between them.",
          ],
          solution: "Dear Code Official: We ask your approval of a performance-based design for the atrium. Our analysis compares the available safe egress time (ASET), 400 seconds, with the required safe egress time (RSET), 280 seconds. The margin is 120 seconds, a ratio of 1.4. We also tested a sprinkler failure and added a smoke exhaust. We welcome your review of our assumptions.",
          review: "Look for a clear request, both times with numbers, a stated margin, and an honest mention of the assumptions or the failure case tested.",
          after: "Short, specific and honest. That is what an official wants to read.",
        },
      },
      {
        explain: {
          ask: "Explain in your own words when a performance-based design is used, and how you would show the official that it is safe.",
          look: ["prescriptive", "goals", "criteria", "ASET", "margin"],
          model: "It is used when a building does not fit the prescriptive rules. You set goals and measurable criteria, test design fires, compare ASET with RSET with a margin, document the assumptions, and agree it with the official.",
        },
      },
      { say: "That ends the class. You can size exits, resist heat, control smoke and make the case to the person who signs. That is the job." },
    ],
    recap: [
      "Prescriptive design follows the rules. Performance-based design proves goals are met with measurable criteria, design fires and analysis.",
      "Tenability criteria such as a 2 m smoke layer and 10 m visibility are agreed with the official, not assumed.",
      "Compare ASET and RSET. Margin = ASET − RSET, and the ratio shows how much room there is for uncertainty.",
      "Meet the official early, agree a design brief, show your assumptions and your failure cases, and tie approval to conditions that must be kept.",
    ],
    words: [
      { term: "prescriptive", means: "A design that follows the code's listed rules" },
      { term: "performance-based", means: "A design shown by analysis to meet stated goals, not the listed rules" },
      { term: "tenability", means: "Whether conditions let a person survive and move" },
      { term: "design fire", means: "A chosen fire scenario used to test a design" },
      { term: "design brief", means: "A short agreement with the official on goals, criteria, scenarios and methods" },
      { term: "conditions of approval", means: "What must stay true for the approval to hold, such as keeping sprinklers working" },
    ],
    homework: {
      deed: "Sketch an evacuation timeline for a place you use",
      how: "Pick a building you know. Estimate detection, alarm and pre-movement, walking, and queue times for the people in it, and add them up as the RSET. Write down what could make each part longer. Then write one sentence on what you would ask the building manager to change.",
    },
  },
];

export const EXAM = [
  {
    ask: "A banquet hall has 4,500 ft² of net floor with tables and chairs (15 ft² net per person). The occupant load is:",
    replies: ["225", "450", "150", "300"],
    right: 3,
    why: "4,500 ÷ 15 = 300 people. Divide the area by the factor. 150 would come from dividing by 30.",
  },
  {
    ask: "A door has an effective width of 1.0 m and 260 people must pass at 1.3 people/s/m. About how long does the last take?",
    replies: ["60 s", "130 s", "200 s", "340 s"],
    right: 2,
    why: "Flow = 1.3 × 1.0 = 1.3 people/s. t = 260 / 1.3 = 200 s. Walking time is extra, but the queue is what sets it.",
  },
  {
    ask: "At the sound of the alarm, what usually takes the largest part of the required safe egress time in an office?",
    replies: ["Walking at top speed", "Waiting for the fire department", "Pre-movement: people finishing tasks and checking", "Opening the exit doors"],
    right: 2,
    why: "People rarely move at once. Studies show the delay before moving is often the biggest piece of RSET, much more than the walk itself.",
  },
  {
    ask: "A steel beam is loaded to half its cold strength. Roughly when does it fail?",
    replies: ["About 600 C, when it keeps about half its strength", "About 400 C, when steel first softens", "About 800 C, when it glows", "It never fails below melting"],
    right: 0,
    why: "A member fails when its remaining strength equals the load. Steel keeps about 47 percent of yield at 600 C, which matches a load of about half.",
  },
  {
    ask: "A steel beam 10 m long is heated by 400 C (α = 12 × 10⁻⁶ per C) and is free to move. How much longer does it become?",
    replies: ["4.8 mm", "48 mm", "480 mm", "12 mm"],
    right: 1,
    why: "ΔL = 12 × 10⁻⁶ × 10 × 400 = 0.048 m = 48 mm. It looks small, but a restrained beam pushes on its supports with a great force.",
  },
  {
    ask: "A 10 in wide, 20 in deep timber beam chars 1.5 in/h on its bottom and two sides for one hour. The uncharred section is about:",
    replies: ["7 in by 18.5 in", "10 in by 20 in", "8.5 in by 18.5 in", "7 in by 20 in"],
    right: 0,
    why: "Width: 10 − 2(1.5) = 7 in. Depth: 20 − 1.5 = 18.5 in, the top is not exposed. So 7 by 18.5 in.",
  },
  {
    ask: "A duct passes through a 2-hour fire barrier. What closes the opening in a fire?",
    replies: ["The wall's rating", "A larger duct", "The sprinkler system alone", "A damper, closed by a fusible link or a signal"],
    right: 3,
    why: "A damper is the closure. Fire dampers shut when a link melts, and smoke dampers shut on a signal. A rating covers the wall as tested, not an open duct.",
  },
  {
    ask: "In a tall building in winter, air flows into the building at the bottom and out at the top. This is called:",
    replies: ["Backdraft", "Flashover", "Stack effect", "Pressurization"],
    right: 2,
    why: "The warm indoor air is less dense than the cold outdoor air, so the building behaves like a chimney. This is the stack effect, and it can carry smoke upward.",
  },
  {
    ask: "A pressurized stair gives a door force of 40 lbf. What must the designer do?",
    replies: ["Nothing, the stair is working", "Lower the pressure so that force is 30 lbf or less", "Add more fan flow", "Remove the door closer only"],
    right: 1,
    why: "People must be able to open the door. Door force grows with pressure difference, so lower it until the force is within the limit of about 30 lbf.",
  },
  {
    ask: "A performance-based design has an RSET of 300 s and an ASET of 330 s. How should the engineer present it?",
    replies: ["As clearly safe, because ASET is larger", "As a margin of 30 s, a small one, so test the uncertainty before claiming safety", "As a failure, since the times differ", "As unneeded, since it is in the code"],
    right: 1,
    why: "A 30 s margin (ratio 1.1) is thin. Rerun with slower pre-movement or a failed system. Show what changes, and add a safety measure if the margin disappears.",
  },
];
