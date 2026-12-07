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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: "fpe303-5",
    title: "Occupant load and exits on a real floor",
    minutes: 12,
    goals: [
      "Find the occupant load of a floor that mixes several uses",
      "Count and space the exits, and check widths against the minimums",
      "Catch the usual mistakes: gross against net, rounding and minimum widths",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the formulas. Today you use them on a messy, real floor, the way a plan reviewer does.",
        board: {
          title: "FPE 303 · Lesson 5",
          lines: [
            "Mixed uses on one floor",
            "Gross or net: use the right area",
            "Count the exits, then size them",
            "Catch the usual mistakes",
          ],
        },
      },
      { say: "First list every space on the plan and write its use beside it. A space with no label is your first question for the owner." },
      { say: "A real floor is rarely one use. A café has a dining room, a kitchen and a retail corner. Each space gets its own factor, and then you add up." },
      {
        say: "Today's factors are approximate U.S. model-code values, and your local code may differ. Office space stays 150 gross, from unit one.",
        board: {
          title: "Factors for today (IBC, approximate)",
          lines: [
            "Assembly, tables and chairs: 15 ft² net per person",
            "Assembly, chairs only: 7 ft² net per person",
            "Standing room: 5 ft² net per person",
            "Commercial kitchen: 200 ft² gross per person",
            "Retail, ground floor: 30 ft² gross per person",
          ],
        },
      },
      { say: "Gross means all the area inside the outer walls, including walls, corridors and closets. Net means only the floor people can actually stand on." },
      {
        say: "Worked example, a café. Work space by space, round each load up, and then add the loads together.",
        board: {
          title: "Worked example: a café",
          lines: [
            "Dining 1,800 ft² net ÷ 15 = 120",
            "Kitchen 500 ft² gross ÷ 200 = 2.5, up to 3",
            "Retail corner 600 ft² gross ÷ 30 = 20",
            "Floor load: 120 + 3 + 20 = 143",
            "More than 49 people: two exits",
          ],
        },
      },
      {
        check: {
          ask: "A meeting room is 600 ft² gross, but walls and a closet take 40 ft². It has chairs only (7 ft² net). Which area do you divide by 7?",
          replies: ["The gross area, 600", "The net area, 560", "The area of the walls, 40", "Either one, they are the same"],
          right: 1,
          why: "The factor is per square foot of net floor that people can use, so you use 560. 560 ÷ 7 = 80 people. Using the gross area would give 86 and over-count.",
        },
      },
      { say: "Notice that the kitchen came to only three people. Small loads do not decide the exits. The dining room does." },
      { say: "Now the exits. The code sets how many from the load, and the exits must also be spread apart, so that one fire cannot block every way out." },
      {
        say: "Spacing matters as much as the count. Two doors side by side in one corner are really one exit.",
        board: {
          title: "Exit count and separation",
          lines: [
            "Up to 500 people: at least two exits",
            "501 to 1,000: three exits. Over 1,000: four",
            "Spread apart by half the room's diagonal",
            "One third of the diagonal if the building is sprinklered",
            "Check the answer against the posted sign",
          ],
        },
      },
      {
        check: {
          ask: "An assembly hall has an occupant load of 620. How many exits does the table call for?",
          replies: ["Two", "Three", "Four", "Five"],
          right: 1,
          why: "The range 501 to 1,000 calls for three exits. Two would do only up to 500 people, and four only above 1,000.",
        },
      },
      { say: "Then capacity. Doors and corridors need 0.2 inch a person, stairs 0.3 inch. But minimum widths apply too: 32 inches for a door, 44 for most stairs." },
      { say: "On a small floor the minimum often governs. If the formula gives 36 inches and the minimum is 44, the answer is 44. Never report less." },
      {
        check: {
          ask: "A stair serves 180 people. Two stairs are each 36 in wide. The formula needs 54 in in total. What do you report?",
          replies: [
            "Pass: 72 in is more than 54 in",
            "Fail: capacity is short",
            "Fail: each stair is under the 44 in minimum",
            "Pass: any two stairs will do",
          ],
          right: 2,
          why: "Total width is fine, but a stair serving 50 people or more must be at least 44 in wide. Capacity and minimum width are separate checks, and both must pass.",
        },
      },
      { say: "One more habit: compare your total with the sign posted by the door. If they are far apart, find out why before you move on." },
      {
        note: {
          prompt: "In your own words: the steps you follow to get from a floor plan to an occupant load, an exit count and the widths.",
          example: "Sort each space by use, pick its factor, divide by gross or net as the factor says, round up, add. Then count exits, space them, size them, and compare with the minimums.",
        },
      },
      { pause: "Any questions so far? Gross against net trips up beginners most, so ask now if it is not settled." },
      {
        solve: {
          title: "A mixed floor",
          prompt: "An office floor has 9,000 ft² gross at 150 ft² per person, and two meeting rooms of 420 ft² net each, chairs only at 7 ft² net per person. What is the floor's occupant load?",
          answer: 180,
          unit: "people",
          hints: [
            "Office: 9,000 ÷ 150 is the first number. Each meeting room is 420 ÷ 7.",
            "Office 60, plus 60 for each of the two rooms.",
          ],
          solution: "Office: 9,000 / 150 = 60. Each meeting room: 420 / 7 = 60, so 120 for two. Total 60 + 120 = 180 people.",
          after: "180 people. Two exits at least, and the meeting rooms are most of the load.",
        },
      },
      {
        solve: {
          title: "Doors for that floor",
          prompt: "That floor's 180 people leave through doors at 0.2 inch per person. How many inches of door width does the formula call for in total?",
          answer: 36,
          unit: "inches",
          hints: [
            "Occupant load times the width factor.",
            "180 × 0.2.",
          ],
          solution: "180 x 0.2 = 36 in of total door width. Two doors at the 32 in minimum give 64 in, so the minimum governs, not the formula.",
          after: "The formula asks for 36 inches, but two doors give you 64. Minimums usually win on small floors.",
        },
      },
      { say: "Next unit-two lesson, we put time on all of this. Loads and doors are only half of egress. The other half is the clock." },
    ],
    recap: [
      "A real floor mixes uses: find each space's load with its own factor, round up, and add.",
      "Gross and net areas are different. Use the one the factor names.",
      "Exits are counted from the load and spread apart, by half the diagonal or a third if sprinklered.",
      "Check capacity and the minimum widths separately. The minimum often governs.",
    ],
    words: [
      { term: "gross area", means: "All the area inside the outer walls, walls and corridors included." },
      { term: "net area", means: "Only the floor that people can occupy, without walls, closets or fixed equipment." },
      { term: "exit separation", means: "The distance kept between exits so one fire cannot block both." },
      { term: "minimum width", means: "The narrowest door or stair the code allows, whatever the formula says." },
    ],
    homework: {
      deed: "Work out the occupant load of one floor you know",
      how: "1. Pick a floor of a place you use: a library level, a gym, a classroom building, a restaurant. Stay in public areas.\n2. Pace its length and width. One adult pace is about 2.5 ft. Multiply to get a rough area.\n3. Choose the use and its factor from today's board (tables 15, chairs 7, office 150, classroom 20). Divide and round up.\n4. Count the exits you can see, and note whether they are spread apart.\n5. Put the area, factor, load and exit count in a small table, and add one sentence on whether the exits seem enough.",
    },
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    id: "fpe303-6",
    title: "Putting numbers on the evacuation clock",
    minutes: 13,
    goals: [
      "Add up the four parts of the required safe egress time with real numbers",
      "Find which part is the biggest and test a change to it",
      "Compare it with the time available and say how much margin is left",
    ],
    steps: [
      {
        say: "Unit one gave you the four parts of the clock. Today you put real numbers on each, find the biggest, and see what would shrink it.",
        board: {
          title: "FPE 303 · Lesson 6",
          lines: [
            "RSET: four parts with numbers",
            "Which part is biggest?",
            "A change, and what it buys",
            "Margin against ASET",
          ],
        },
      },
      {
        say: "Each part has its own source. You do not guess them. You take them from a detector's data, from studies, or from a simple formula.",
        board: {
          title: "Where each part comes from",
          lines: [
            "Detection and alarm: detector response, from FPE 302",
            "Pre-movement: studies, by use and alarm type",
            "Travel: distance ÷ walking speed",
            "Queue: people ÷ (flow × effective width)",
          ],
        },
      },
      { say: "Detection and alarm are short in an alarmed, sprinklered building. Designers still count them, since a slow alarm quietly adds to every other part." },
      { say: "For travel, a planning speed for able adults is about 1.2 meters a second in an uncrowded corridor. It is much slower on stairs and in a crowd." },
      {
        say: "Worked example, an open office. Walk through it line by line and keep the units straight: meters and seconds all the way.",
        board: {
          title: "Worked example: open office",
          lines: [
            "Detection and alarm: 30 s",
            "Pre-movement: 90 s (awake, voice alarm)",
            "Travel: 48 m ÷ 1.2 m/s = 40 s",
            "Queue: 150 ÷ (1.3 × 1.5 m) = 77 s",
            "RSET = 30 + 90 + 40 + 77 = 237 s",
          ],
        },
      },
      { say: "Look at the result. Of 237 seconds, 90 are pre-movement. That is the first place a designer looks for savings." },
      { say: "Adding travel and queue is conservative. In life they overlap: the first queue while the last still walk. Models capture that, hand sums do not." },
      {
        check: {
          ask: "Why is adding walking time and queue time a conservative hand method?",
          replies: [
            "The two overlap in real life, so the real total is usually shorter",
            "It leaves out the alarm",
            "It always gives a time shorter than reality",
            "Queues do not exist in real buildings",
          ],
          right: 0,
          why: "People at the front are queuing while those at the back are still walking, so the true total is usually less than the sum. Overestimating the time is the safe side to err on.",
        },
      },
      { say: "Three habits make bad egress clocks: leaving out pre-movement, using a door's nominal width and not its effective width, or mixing meters with feet." },
      {
        say: "Here is a short checklist to run on your own numbers before you show them to anyone.",
        board: {
          title: "Check your own work",
          lines: [
            "Units: all meters, all seconds",
            "Effective width, not the nominal door",
            "Is pre-movement the biggest piece? Often it is",
            "Does the total look like a real drill?",
            "Round times up, never down",
          ],
        },
      },
      {
        check: {
          ask: "A door is 0.91 m wide. A student puts 0.91 m in the flow formula as the width. What is wrong?",
          replies: [
            "Nothing, the nominal width is right",
            "The effective width is smaller: take off a boundary layer at each side",
            "The width should be doubled",
            "Flow does not depend on width",
          ],
          right: 1,
          why: "People keep away from the door frame, so the useful width is smaller than the opening. Using the full width makes the queue look shorter than it will be.",
        },
      },
      { say: "One more question to ask: would the answer change if the crowd were asleep, or visitors who do not know the building? Pre-movement is what would." },
      { say: "Now the demonstration table. We will run the model drill and look at the pieces of the clock, one at a time." },
      {
        lab: {
          title: "Cut the clock",
          at: 0,
          intro: "Come to the demonstration table. Hollis has the model floor with 120 figures, a stopwatch and a pad of timings for each part.",
          steps: [
            {
              do: "Run the baseline drill with a plain bell",
              see: "The pad shows each part. A short wait for the alarm, then a long wait while figures finish what they are doing, then a queue at the door.",
            },
            {
              do: "Pick the part to shorten first",
              ask: "Pre-movement is the longest part. Which change most likely shortens it?",
              replies: [
                "Carpet that is easier to walk on",
                "A voice message that says to leave now, and why",
                "A shorter walk to the nearest chair",
              ],
              right: 1,
              why: "Studies find people move sooner when the alarm tells them clearly what to do. Carpet and chairs change walking, and walking was never the biggest part.",
            },
            {
              do: "Switch the bell to a voice message and run again",
              see: "The long wait shrinks sharply. The queue at the door is the same, since the door has not changed.",
            },
            {
              do: "Widen the door and run a third time",
              see: "Now the queue halves. The total is lower again, but it is the voice message that gave the larger saving.",
            },
          ],
          record: "In your own words: which part of the clock was biggest in the model, and what cut it.",
          after: "Always attack the biggest piece first. Often it is the wait before people move, not the door.",
        },
      },
      { say: "Notice what you did in the lab. You changed one thing at a time and watched the result. That is how any sound design study is run." },
      { pause: "Any questions so far? The next two problems use the same four parts." },
      {
        solve: {
          title: "Add up RSET",
          prompt: "A shop floor: detection 20 s, alarm 10 s, pre-movement 90 s, travel 30 s, queue 60 s. What is the required safe egress time in seconds, by the simple sum?",
          answer: 210,
          unit: "seconds",
          hints: [
            "Add all five numbers. Detection and alarm are two parts here.",
            "20 + 10 + 90 + 30 + 60.",
          ],
          solution: "RSET = 20 + 10 + 90 + 30 + 60 = 210 s. That is 3.5 minutes, and pre-movement alone is 43 percent of it.",
          after: "210 seconds. And the biggest piece is the 90 seconds before anyone moves.",
        },
      },
      {
        solve: {
          title: "The queue at two doors",
          prompt: "250 people must pass two doors with a combined effective width of 1.8 m. Flow is 1.3 people per second per meter. How many seconds does the last person take to get through?",
          answer: 107,
          tolerance: 1,
          unit: "seconds",
          hints: [
            "Flow through both doors: 1.3 × 1.8 people per second.",
            "That is 2.34 people per second. Divide 250 by it.",
          ],
          solution: "Flow = 1.3 x 1.8 = 2.34 people per second. Time = 250 / 2.34 = 106.8, about 107 s.",
          after: "About 107 seconds, so just under two minutes at the doors.",
        },
      },
      {
        check: {
          ask: "Design A has ASET 300 s and RSET 250 s. Design B has ASET 300 s and RSET 290 s. Which is safer, and why?",
          replies: [
            "B, it needs fewer exits",
            "They are equal, both are under 300",
            "A, its margin of 50 s is larger than B's 10 s",
            "B, a small margin means a well-tested design",
          ],
          right: 2,
          why: "Both pass, but A has five times the margin. A small margin leaves no room for a jammed door or a slow crowd, which the model cannot see.",
        },
      },
      { say: "Margin is the answer a reviewer asks for first. In the next lessons you will see it written into real reports." },
      {
        explain: {
          ask: "Explain in your own words why pre-movement can matter more than the width of the door.",
          look: ["pre-movement", "wait", "alarm", "queue", "door"],
          model: "People do not leave at once. They finish what they are doing and look for others, and that wait is often the longest part of the clock. A wider door only shortens the queue, which may be a small part of the total.",
        },
      },
    ],
    recap: [
      "RSET is detection and alarm, pre-movement, travel and queue. Give each a real number from its source.",
      "Adding travel and queue is a conservative hand method. Models let them overlap.",
      "Check units and use effective width. Always find the biggest part and attack it first.",
      "Margin is ASET minus RSET. A bigger margin leaves room for what the model cannot see.",
    ],
    words: [
      { term: "pre-movement time", means: "The delay after an alarm before people start moving toward the exit." },
      { term: "effective width", means: "The usable width of a door or corridor once the edge of each wall is taken off." },
      { term: "conservative", means: "Leaning toward the safe side, so errors make the design look worse, not better." },
      { term: "margin", means: "How much longer the available time is than the required time." },
    ],
    homework: {
      deed: "Time your own walk out of a building and build a clock for it",
      how: "1. Choose a building you know, such as your home, a library or a gym. Stay in public areas.\n2. Start from the farthest room you use and walk to the outside at a normal pace. Time it with your phone.\n3. Make a small table in Excel or Google Sheets with rows: detection and alarm, pre-movement, travel, queue. For travel use your measured time. For the others use the numbers from today's example and say they are assumed.\n4. Add them up with a formula.\n5. Write one sentence saying which part is biggest and what you would change first.",
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: "fpe303-7",
    title: "Fire resistance by the numbers",
    minutes: 13,
    goals: [
      "Find the temperature at which a loaded steel member fails from its load ratio",
      "Work out the section left in a charring timber member",
      "Spot the usual mistakes in fire resistance calculations",
    ],
    steps: [
      {
        say: "Unit one explained why steel softens and timber chars. Today you calculate, until the numbers feel as sure as the ideas.",
        board: {
          title: "FPE 303 · Lesson 7",
          lines: [
            "Steel: load ratio sets the failure temperature",
            "Interpolating between table rows",
            "Timber: char on every exposed side",
            "Checking your own work",
          ],
        },
      },
      {
        say: "Steel first. The key number is the load ratio: the load a member carries divided by its cold strength. It says how much strength it can lose.",
        board: {
          title: "Steel at temperature (from lesson 2)",
          lines: [
            "400 C: full strength, ratio 1.00",
            "500 C: 78 percent, ratio 0.78",
            "600 C: 47 percent, ratio 0.47",
            "700 C: 23 percent, ratio 0.23",
            "Fails when strength left = load ratio",
          ],
        },
      },
      { say: "If the load ratio is 0.47, the member fails at about 600 C. If it is 0.60, that falls between the 500 and 600 rows, so you interpolate." },
      {
        say: "Interpolating is simple. Find how far down the strength gap your ratio sits, then go that far along the temperature gap.",
        board: {
          title: "Worked example: ratio 0.60",
          lines: [
            "Between 500 C (0.78) and 600 C (0.47)",
            "Strength gap: 0.78 − 0.47 = 0.31",
            "Your drop from 0.78: 0.78 − 0.60 = 0.18",
            "Fraction: 0.18 ÷ 0.31 = 0.58",
            "T = 500 + 0.58 × 100 = 558 C",
          ],
        },
      },
      {
        check: {
          ask: "A column carries 30 percent of its cold strength (ratio 0.30). Using the table, where does it fail?",
          replies: [
            "Below 400 C",
            "Between 500 and 600 C",
            "Between 600 and 700 C",
            "Above 700 C",
          ],
          right: 2,
          why: "0.30 lies between 0.47 at 600 C and 0.23 at 700 C. The lighter the load, the hotter the steel can get before it fails.",
        },
      },
      { say: "Work down the table in order: find the two rows that hold your ratio, find the fraction, then go that fraction along the temperature gap." },
      { say: "A common mistake is to treat the table as a threshold: safe to 500, failed at 501. It is a curve. A ratio between rows needs an interpolated answer." },
      { say: "Remember too that a real fire is not the standard furnace curve. The table says when steel fails at a temperature, not when a building fails." },
      { say: "Another mistake is Celsius against Fahrenheit. Our tables here are in Celsius. If a report gives 1,100 F, convert before you compare." },
      {
        say: "Now timber. Heavy timber chars at about 1.5 inch an hour on each exposed face, and the char carries no load. Count which faces are exposed.",
        board: {
          title: "Timber: exposed faces decide",
          lines: [
            "Char depth = rate × time",
            "Column, all four sides: lose 2 × depth each way",
            "Beam, bottom and two sides: width − 2c, depth − c",
            "Beam, bottom only: depth − c",
            "Remaining area or S = b d² ÷ 6 on the new size",
          ],
        },
      },
      { say: "For a beam under a floor slab, the top is shielded, so only the bottom and sides char. Sketch the section and mark the exposed faces first." },
      {
        check: {
          ask: "A timber beam chars on its bottom and two sides for one hour at 1.5 in/h. What happens to its depth?",
          replies: [
            "It loses 3 in",
            "It loses 1.5 in",
            "It loses nothing",
            "It loses 4.5 in",
          ],
          right: 1,
          why: "Only the bottom face loses depth, 1.5 in. The two sides take 1.5 in each off the width, a total of 3 in. Count each face once, and only the exposed ones.",
        },
      },
      { say: "Now to the burn table. Predict first, then watch. Prediction is how you learn whether you truly understand the numbers." },
      {
        lab: {
          title: "Predict, then burn",
          at: 1,
          intro: "Come to the burn table. Amara has loaded steel bars and a timber stick under the hood. Make a prediction before each test.",
          steps: [
            {
              do: "Load bar A to 78 percent, bar B to 30, and heat both",
              ask: "Which bar sags first?",
              replies: [
                "Bar A, its load ratio is higher",
                "Bar B, it is the lighter bar",
                "They sag together",
              ],
              right: 0,
              why: "A heavier load ratio means less lost strength brings failure. Bar A reaches its failure temperature of about 500 C well before bar B reaches about 670 C.",
            },
            {
              do: "Watch the thermocouples as bar A sags",
              see: "Bar A bends near 500 C. Bar B is still firm at the same time, as the table predicts.",
            },
            {
              do: "Burn a timber stick for some minutes, then saw it open",
              see: "A black layer of char covers the outside. Inside, the wood is pale and unharmed, with a thin band of discolored wood between.",
            },
            {
              do: "Say what the char does",
              ask: "What does the char layer do for the wood inside?",
              replies: [
                "It insulates, slowing the heat",
                "It adds strength",
                "It feeds the fire",
              ],
              right: 0,
              why: "Char is a poor conductor of heat, so it shields the core. That is why heavy timber can last longer in a fire than unprotected steel.",
            },
          ],
          record: "In your own words: why does the load ratio change the failure temperature of steel?",
          after: "Steel's failure temperature is not a fixed number. It depends on how hard the member is working.",
        },
      },
      { say: "Notice that both tests showed the same thing. What protects a member is mass, a light load, or a layer that slows the heat." },
      { pause: "Any questions so far? The next three problems are the practice." },
      {
        solve: {
          title: "Failure temperature, interpolated",
          prompt: "A steel beam has a load ratio of 0.60. Using the table (500 C: 0.78, 600 C: 0.47) interpolate straight between the two rows. At what temperature, in C, does it fail?",
          answer: 558,
          tolerance: 3,
          unit: "C",
          hints: [
            "The strength gap between the rows is 0.31, and your ratio is 0.18 below the upper row.",
            "0.18 ÷ 0.31 = 0.58. Add 58 C to 500.",
          ],
          solution: "Strength drops 0.78 - 0.47 = 0.31 between 500 and 600 C. Your ratio is 0.78 - 0.60 = 0.18 down, so 0.18 / 0.31 = 0.58 of the 100 C gap. T = 500 + 58 = 558 C.",
          after: "About 558 C. A lighter beam would last longer, a heavier one would fail sooner.",
        },
      },
      {
        solve: {
          title: "A timber post after two hours",
          prompt: "A 10 in by 10 in timber post is exposed to fire on all four sides and chars at 1.5 in/h for 2 hours. What area, in square inches, is left uncharred?",
          answer: 16,
          unit: "in²",
          hints: [
            "Char depth is 1.5 × 2 = 3 in on each side.",
            "Each dimension loses 2 × 3 = 6 in, leaving 4 in by 4 in.",
          ],
          solution: "Char depth = 1.5 x 2 = 3 in. Each side loses 3 in, so each dimension loses 6 in: 10 - 6 = 4 in. Area = 4 x 4 = 16 in², only 16 percent of the original 100.",
          after: "Only 16 square inches. Two hours takes most of a 10 inch post.",
        },
      },
      {
        solve: {
          title: "How much longer does a beam get",
          prompt: "A steel beam 8 m long is heated by 300 C and is free to expand. Steel grows 12 × 10⁻⁶ per C. How many millimeters longer does it get?",
          answer: 28.8,
          tolerance: 0.3,
          unit: "mm",
          hints: [
            "ΔL = α × L × ΔT, with L in meters.",
            "12e-6 × 8 × 300 = 0.0288 m. Change to millimeters.",
          ],
          solution: "dL = 12e-6 x 8 m x 300 C = 0.0288 m = 28.8 mm. A restrained beam would push on its supports instead.",
          after: "About a finger's width. In a restrained beam that growth becomes force.",
        },
      },
      {
        note: {
          prompt: "In your own words: the three mistakes people make most often in fire resistance calculations, and how you would catch each.",
          example: "Treating the steel table as a threshold when it is a curve, mixing C with F, and counting faces that are not exposed. I would check units first and sketch which faces face the fire.",
        },
      },
    ],
    recap: [
      "A loaded steel member fails when its strength left equals its load ratio. Interpolate between table rows.",
      "A lighter load lets steel get hotter before it fails.",
      "Timber chars on exposed faces only. Subtract char depth for each exposed side.",
      "Check units, which faces are exposed, and whether your answer is a sensible size.",
    ],
    words: [
      { term: "load ratio", means: "The load a member carries divided by its strength when cold." },
      { term: "interpolate", means: "Find a value between two table rows in proportion to where yours falls." },
      { term: "char depth", means: "How far the burned layer has gone into the wood: rate times time." },
      { term: "exposed face", means: "A side of a member that fire can reach and burn." },
    ],
    homework: {
      deed: "Survey the fire labels and rated doors in one building you use",
      how: "1. Choose a building you live in or visit often. Stay in hallways and public areas, and touch nothing.\n2. Look for a metal label on the edge of a door or frame that shows a rating in minutes, such as 20 or 90.\n3. Make a list of at least five things you see: doors with labels, stairwell doors that close by themselves, posted fire ratings, signs.\n4. Note any door that was propped open, and what you think that does to its job.\n5. Take photos of what you can and put the list in a document.",
    },
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    id: "fpe303-8",
    title: "Smoke control: pressure, force and plume",
    minutes: 14,
    goals: [
      "Calculate stack effect pressure in kelvin and decide whether it matters",
      "Check whether a pressurized stair door can still be opened",
      "Estimate the smoke a plume makes at a given height",
    ],
    steps: [
      {
        say: "Unit one introduced three smoke-control ideas: barriers, pressure and exhaust. Today is practice with the three formulas behind them.",
        board: {
          title: "FPE 303 · Lesson 8",
          lines: [
            "Stack effect, in kelvin",
            "Door opening force, in pounds",
            "Plume mass flow, in kg/s",
            "The mistakes that fail reviews",
          ],
        },
      },
      {
        say: "Stack effect first. The formula uses absolute temperature, so every number goes in as kelvin. This is where most errors begin.",
        board: {
          title: "Stack effect",
          lines: [
            "Δp = 3,460 (1/To − 1/Ti) h   in pascals",
            "Kelvin = Celsius + 273.15",
            "h: meters from the neutral plane",
            "Example: −5 C and 21 C at 25 m",
            "To = 268.15 K, Ti = 294.15 K: Δp = 28.5 Pa",
          ],
        },
      },
      {
        check: {
          ask: "An engineer puts −10 and 21 straight into the stack formula as To and Ti. What is wrong?",
          replies: [
            "Nothing, Celsius is fine",
            "The formula needs kelvin, and a negative To would give nonsense",
            "She should use Fahrenheit",
            "She should use the height in feet",
          ],
          right: 1,
          why: "The formula uses absolute temperature. Adding 273.15 to each gives kelvin. Using Celsius directly, a temperature of zero would blow up the 1/T terms.",
        },
      },
      {
        say: "In a sprinklered building a stair needs only about 0.05 inch of water (12 pascals) to keep smoke out. Stack effect can be bigger than that.",
      },
      { say: "Pressure is only one half of a stair design. The other half is the door, because a stair people cannot open protects nobody." },
      { say: "A relief damper or a variable-speed fan keeps the stair near its target pressure as doors open and close." },
      { say: "Now the door. Pressurization holds smoke out, but it pushes on the door too. Past about 30 pounds, a person may not be able to open it." },
      {
        say: "Here is the force formula again. Check units: feet, square feet and inches of water, all as the formula states.",
        board: {
          title: "Door opening force",
          lines: [
            "F = Fdc + 5.2 W A Δp ÷ (2 (W − d))   lbf",
            "Fdc: closer force. W: width, ft. A: area, ft²",
            "Δp: inches of water. d: knob to latch edge, ft",
            "Example: Fdc 10, W 3, A 21, d 0.25, Δp 0.25",
            "5.2 × 3 × 21 × 0.25 ÷ 5.5 = 14.9, so F = 24.9 lbf",
          ],
        },
      },
      {
        check: {
          ask: "A stair door tests at 34 lbf against a limit of about 30. What is the right fix?",
          replies: [
            "Raise the fan speed",
            "Remove the door closer entirely",
            "Ignore it, 34 is close enough",
            "Lower the stair pressure or add relief, then test again",
          ],
          right: 3,
          why: "Force comes from the closer plus pressure. Lower the pressure difference or add a relief damper, and retest. Raising pressure makes the force worse.",
        },
      },
      {
        say: "Last, the plume. Above a fire, hot gas rises and pulls in air, so the smoke mass grows with height. An atrium exhaust must match it.",
        board: {
          title: "Axisymmetric plume (NFPA 92)",
          lines: [
            "ṁ = 0.071 Qc^(1/3) z^(5/3) + 0.0018 Qc   kg/s",
            "Qc in kW, z in m above the fuel and the flames",
            "Example: Qc = 1,000 kW, z = 6 m",
            "0.071 × 10 × 19.8 = 14.1, and 0.0018 × 1,000 = 1.8",
            "ṁ = 15.9 kg/s",
          ],
        },
      },
      { say: "Height matters more than fire size. Doubling the height makes the first term about three times larger. Doubling the fire raises it by a quarter." },
      { say: "Before any of these numbers go in a report, check every unit against the board. Most failed reviews are a unit slip, not a bad idea." },
      { say: "A designer then turns mass flow into volume, using the smoke's density, so a fan can be chosen in cubic meters per second." },
      { say: "Remember what each result is for. Stack says what pushes the smoke, door force what people can do, and plume what the fans must do." },
      {
        explain: {
          ask: "Explain in your own words why raising stair pressure past a point makes a stair less safe.",
          look: ["pressure", "door", "force", "open", "trap"],
          model: "More pressure holds smoke out, but it also pushes the door shut. Past about 30 pounds of force a person may not be able to open it, and the stair becomes a trap instead of an escape route.",
        },
      },
      { pause: "Any questions so far? The next three problems use the three formulas, one each." },
      {
        solve: {
          title: "Stack effect at 25 m",
          prompt: "It is −5 C outside (268.15 K) and 21 C inside (294.15 K). Use `Δp = 3460 (1/To − 1/Ti) h`. What is the pressure difference, in Pa, at 25 m from the neutral plane?",
          answer: 28.5,
          tolerance: 0.5,
          unit: "Pa",
          hints: [
            "1/268.15 = 0.0037293 and 1/294.15 = 0.0033996.",
            "Difference 0.0003297. Multiply by 3,460 and by 25.",
          ],
          solution: "1/To - 1/Ti = 0.0037293 - 0.0033996 = 0.0003297. dp = 3,460 x 0.0003297 x 25 = 28.5 Pa.",
          after: "About 28 pascals. Enough to push smoke if nothing holds it.",
        },
      },
      {
        solve: {
          title: "Will this door open?",
          prompt: "A door is 3 ft wide and 7 ft tall (A = 21 ft²), d = 0.25 ft, closer force 10 lbf, pressure difference 0.25 in. water. Use `F = Fdc + 5.2 W A Δp / (2 (W − d))`. What force, in lbf?",
          answer: 24.9,
          tolerance: 0.3,
          unit: "lbf",
          hints: [
            "5.2 × 3 × 21 × 0.25 = 81.9.",
            "Divide by 2 × 2.75 = 5.5, which gives 14.9. Add 10.",
          ],
          solution: "5.2 x 3 x 21 x 0.25 = 81.9. 2 (W - d) = 5.5. 81.9 / 5.5 = 14.9. F = 10 + 14.9 = 24.9 lbf, under the 30 lbf limit.",
          after: "About 25 pounds. It passes, with a little room to spare.",
        },
      },
      {
        solve: {
          title: "Smoke from a plume",
          prompt: "Use `ṁ = 0.071 Qc^(1/3) z^(5/3) + 0.0018 Qc`. For Qc = 1,000 kW and z = 6 m (6^(5/3) = 19.81), what mass flow, in kg/s?",
          answer: 15.9,
          tolerance: 0.2,
          unit: "kg/s",
          hints: [
            "Qc^(1/3) is the cube root of 1,000, which is 10.",
            "0.071 × 10 × 19.81 = 14.06, then add 0.0018 × 1,000.",
          ],
          solution: "Qc^(1/3) = 10. First term 0.071 x 10 x 19.81 = 14.06. Second term 0.0018 x 1,000 = 1.8. Total 15.9 kg/s.",
          after: "About sixteen kilograms a second for a fire of one megawatt.",
        },
      },
    ],
    recap: [
      "Stack effect uses kelvin. Add 273.15 to Celsius before you start.",
      "Door force is the closer plus the pressure's push. Over about 30 lbf, lower the pressure or add relief.",
      "A plume's smoke mass grows with fire size and height. Size the exhaust for it.",
      "Always check units and sense of scale before you trust a result.",
    ],
    words: [
      { term: "neutral plane", means: "The height in a building where inside and outside pressure are equal." },
      { term: "kelvin", means: "The absolute temperature scale: Celsius plus 273.15." },
      { term: "relief damper", means: "A vent that opens to let pressure out so a pressurized stair does not get too high." },
      { term: "mass flow", means: "The mass of smoke or air moving each second, in kilograms per second." },
    ],
    homework: {
      deed: "Build a door force spreadsheet with a pass line at 30 lbf",
      how: "1. Open Excel or Google Sheets.\n2. Make columns for closer force, door width, door height, d (use 0.25 ft), pressure difference, and force.\n3. Put the force formula in the last column. Area is width times height.\n4. Fill in five rows with pressures from 0.10 to 0.40 inches of water, using a 3 ft by 7 ft door and a 10 lbf closer.\n5. Add a column that says PASS when force is 30 or less and FAIL when it is more. Find the highest pressure that passes, and write it at the top of the sheet.",
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: "fpe303-9",
    title: "Walking a café's exits with the plan in hand",
    minutes: 14,
    goals: [
      "Walk a space against its plan and check doors, signs and travel distance",
      "Write a finding as what you saw, what the code says and what to do",
      "Say what a consultant can and cannot sign off",
    ],
    steps: [
      {
        say: "Welcome to the work unit. Each lesson is one real job. Today: a café owner is opening in an old shopfront, and you are asked to check its exits.",
        board: {
          title: "FPE 303 · Lesson 9",
          lines: [
            "The job: a café life-safety walk",
            "Documents and tools you carry",
            "Doors, travel distance, signs",
            "Writing the findings to the owner",
          ],
        },
      },
      { say: "Dana, the owner, has a floor plan and a code summary. The café has 1,800 ft² of dining, one story, sprinklers, and a load near 143 (lesson five)." },
      {
        say: "Before you go, know what you carry. The paper or the PDF is only half the job. The other half is checking the plan against the real room.",
        board: {
          title: "What you bring",
          lines: [
            "Floor plan and the code analysis sheet",
            "Occupancy, area, load, exits required",
            "A checklist for doors, signs and paths",
            "A tape or laser measure, and a phone camera",
          ],
        },
      },
      { say: "Walk it the way a customer would. Start at the seat farthest from the door, and walk to the exit you would use. Then try every door yourself." },
      {
        say: "Doors cause most findings on a walk like this. These are the checks, in U.S. model-code terms. Your local code may differ slightly.",
        board: {
          title: "Egress door checks",
          lines: [
            "Opens without a key, tool or special knowledge",
            "Usually swings with the exit travel at 50 people or more",
            "32 in clear width, and nothing blocking the swing",
            "Panic hardware usually for assembly rooms of 50 or more",
            "No chains, no deadbolt that needs a key",
          ],
        },
      },
      {
        check: {
          ask: "Dana's back door is her second exit, but it has a deadbolt that needs a key from inside. What do you report?",
          replies: [
            "Nothing, the door is fine once it is unlocked",
            "A finding: egress doors must open without a key or special knowledge",
            "Only that the door should be painted",
            "That she should post a sign saying keep locked",
          ],
          right: 1,
          why: "A door that needs a key to leave is not an exit when you need it. Egress doors must open from the inside without a key, tool or special knowledge.",
        },
      },
      { say: "Next, how far a person walks to an exit. That is travel distance, measured along the path you would walk, and not in a straight line through tables." },
      {
        say: "The limit depends on the use and on sprinklers. Always read your own code's table, and never trust a number from memory alone.",
        board: {
          title: "Travel distance, examples (IBC, check yours)",
          lines: [
            "Business: 200 ft, or 300 ft sprinklered",
            "Assembly, restaurant: 200 ft, or 250 ft sprinklered",
            "Measured along the walking path, from the farthest point",
            "Dead-end corridors are limited too, often to 20 ft",
          ],
        },
      },
      {
        check: {
          ask: "A café is sprinklered, with a 250 ft limit. A seat has a walking path of 240 ft to the nearest exit. What do you note?",
          replies: [
            "It fails, 240 is close to 250",
            "It passes, but the margin is only 10 ft, so recheck the measure",
            "It fails, the limit is 200 ft",
            "Nothing, since paths do not matter",
          ],
          right: 1,
          why: "240 is under 250, so it passes. But a 10 ft margin is within measuring error, so a careful reviewer remeasures along the real path and says how close it is.",
        },
      },
      { say: "Then signs and lights. An exit sign must be lit, show the direction, and work in a power cut, usually on a battery for at least ninety minutes." },
      {
        say: "Now how you write it up. Each finding has three parts. Say what you saw, say what the code requires, and say what to do.",
        board: {
          title: "A finding, in three parts",
          lines: [
            "Saw: the back door has a deadbolt needing a key",
            "Code: egress doors open without a key or special knowledge",
            "Do: replace it with a lever handle or panic bar",
            "Add where, and a photo number",
          ],
        },
      },
      { say: "Keep the tone plain and calm. You are helping Dana open on time. You are not telling her off. A clear fix is more useful than a long list of faults." },
      { say: "Know your role's limit. In the U.S. a licensed engineer signs and seals drawings, and the code official approves the plan. You do neither." },
      {
        say: "If you are not licensed, you work under someone who is. Never say something passes unless you checked it, and never sign for work you did not check.",
      },
      {
        check: {
          ask: "Which line is the best finding to put in your email to Dana?",
          replies: [
            "Your exits are bad and must be fixed immediately",
            "No exit sign over the back door. Code requires a lit sign with backup, so add one",
            "Everything passes",
            "The door situation is not great",
          ],
          right: 1,
          why: "It says what is missing, what the code requires and what to do. The others are vague, alarming, or claim approval you cannot give.",
        },
      },
      {
        note: {
          prompt: "In your own words: the three parts of a good finding, and why you never claim a plan is approved.",
          example: "What I saw, what the code requires, and what to do about it. Only the code official approves a plan, and I might be wrong if I did not check.",
        },
      },
      { pause: "Any questions so far? Next is a problem on travel distance, and then you write the email to Dana." },
      {
        solve: {
          title: "Travel distance margin",
          prompt: "Dana's café is sprinklered and its travel limit is 250 ft. The farthest seat is 128 ft from the back-room doorway, and then 97 ft more to the exit door. How many feet of margin remain?",
          answer: 25,
          unit: "feet",
          hints: [
            "Add the two parts of the walking path first.",
            "128 + 97 = 225. Subtract that from 250.",
          ],
          solution: "Path = 128 + 97 = 225 ft. Margin = 250 - 225 = 25 ft. The path passes, and 25 ft is enough to say so, but it is worth noting.",
          after: "25 feet of margin. It passes, and the note should say how close it is.",
        },
      },
      {
        code: {
          title: "Write to the café owner",
          kind: "write",
          prompt: "Write an email of 80 to 170 words to Dana. Report the back door's deadbolt and the missing exit sign, say what to do, and say you cannot approve the plan.",
          starter: "Dana, your cafe has problems with its exits. Please fix them.",
          tests: [
            { name: "80 to 170 words", words: [80, 170] },
            { name: "Two to four paragraphs", paragraphs: [2, 4] },
            { name: "Names the deadbolt or key problem", uses: "dead ?bolt|key" },
            { name: "Names the missing exit sign", uses: "exit sign" },
            { name: "Says what to do", uses: "replace|add|install" },
            { name: "Uses a number", uses: "\\d" },
            { name: "Does not claim approval", lacks: "\\bI approve\\b|\\bapproved\\b" },
          ],
          hints: [
            "Open by thanking her, and say the café needs two exits and has them.",
            "Give each finding what you saw, what the code requires, and what to do.",
            "End by saying you are not the code official and cannot approve the plan.",
          ],
          solution: "Hi Dana,\n\nThank you for walking the café with me today. With about 143 people, the space needs two exits, and you have two doors, which is good. Two items need fixing before opening.\n\nFirst, the back door has a deadbolt that needs a key from inside. Exit doors must open without a key, tool or special knowledge, so please replace it with a lever handle or panic bar. Second, there is no exit sign over that door, and a lit sign with battery backup should be added.\n\nI am not the code official, so I cannot approve the plan. Please send me the revised drawing and I will review it before you submit it to the city.\nBest, Alex",
          review: "The professor looks for a calm, plain tone, each finding with what was seen, the code rule and the fix, and a clear statement that only the code official approves.",
          after: "That is an email an owner can act on. Calm, specific, and honest about your role.",
        },
      },
    ],
    recap: [
      "A site walk checks the plan against the real room: doors, travel distance, signs.",
      "Egress doors open without a key. Travel distance is measured along the walking path, against the table for the use.",
      "A finding says what you saw, what the code requires and what to do.",
      "A consultant does not approve plans. The code official does, and a licensed engineer signs the drawings.",
    ],
    words: [
      { term: "travel distance", means: "How far a person must walk along the path to reach an exit." },
      { term: "code analysis sheet", means: "A page on the plans giving the occupancy, area, load and exits the code requires." },
      { term: "panic hardware", means: "A push bar on an exit door that opens it with a single push." },
      { term: "finding", means: "One problem noted in a review, with its code basis and a fix." },
    ],
    homework: {
      deed: "Walk a public café or shop and write three findings about its exits",
      how: "1. Choose a café, shop or restaurant you visit anyway. Do not go behind counters or into staff areas.\n2. From a seat or the entrance, find every exit door you can see and whether each has a lit exit sign.\n3. Pace the path from the farthest seat to the nearest exit. One adult pace is about 2.5 ft. Compare with 200 ft.\n4. Write three short notes, each with what you saw, what a code usually requires, and what you would suggest.\n5. Do not tell the staff it fails anything. Just keep the notes, and keep them as practice.",
    },
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    id: "fpe303-10",
    title: "Rated walls, doors and firestopping on a renovation",
    minutes: 14,
    goals: [
      "Spot the common ways a rated wall or door fails in the field",
      "Explain why firestopping must be a listed system for the exact situation",
      "Write a field note that a contractor can fix from",
    ],
    steps: [
      {
        say: "Today's job is a renovation. An old warehouse is becoming apartments, and you are the fire protection engineer visiting the site as the walls go up.",
        board: {
          title: "FPE 303 · Lesson 10",
          lines: [
            "The job: a warehouse becomes apartments",
            "Rated walls and where they stop",
            "Fire doors and their labels",
            "Firestopping: listed systems only",
          ],
        },
      },
      { say: "On drawings, a rated wall carries a tag, often a lab's design number. The drawing says what the wall must be. The site shows what it is." },
      {
        say: "Rated corridor walls are the first thing to check. The usual failure is a wall that looks finished but stops at the ceiling tiles.",
        board: {
          title: "Rated walls in the field",
          lines: [
            "Wall runs to the deck above, not just the ceiling",
            "Sealed tight at the deck, and at the outer wall",
            "Every pipe, duct and cable hole is firestopped",
            "Same wall type as the drawing, tested as built",
          ],
        },
      },
      {
        check: {
          ask: "A corridor wall is 1-hour rated on the drawing. In the field it stops at the ceiling tile, with open space above to the deck. What do you note?",
          replies: [
            "It passes, the ceiling is a barrier",
            "It fails: the rated wall must continue to the deck above",
            "It passes if the tile is fire rated paint",
            "It passes if the wall is thick",
          ],
          right: 1,
          why: "Fire and smoke travel over the top through the open space. A rated wall is only as good as its weakest path, so it must continue to the deck or the floor above.",
        },
      },
      { say: "Penetrations come next. Plumbers, electricians and air-conditioning crews each cut holes. Each hole must be sealed to the wall's rating." },
      {
        say: "The seal is a firestop. It is not just foam or caulk. It is a listed system, tested with a particular wall, pipe or cable, and a particular product.",
        board: {
          title: "Firestopping",
          lines: [
            "Tested by a lab, listed with the wall type",
            "Matches pipe material, size and wall",
            "F rating: flames stay out for the time rated",
            "Installed as listed, and recorded in a log",
            "Many codes require a special inspection",
          ],
        },
      },
      {
        say: "Fire doors are third. A rated door works only as an assembly: door, frame, hinges, closer and latch, all labeled. A wedge defeats it.",
      },
      {
        say: "Check the label on the door edge and frame, then that it closes and latches itself. Gaps matter too, and NFPA 80, the fire door standard, sets them.",
        board: {
          title: "Fire door quick checks",
          lines: [
            "Label on the door and the frame, legible",
            "Self-closing, and latches every time",
            "No wedge, no hold-open without a release device",
            "Gap under the door: about 3/4 in at most",
            "Gap at the sides and top: about 1/8 in",
          ],
        },
      },
      {
        check: {
          ask: "A fire door's bottom gap is measured at 1 1/4 in. What is the usual finding?",
          replies: [
            "It passes, small gaps do not matter",
            "It is larger than the usual 3/4 in limit, so it needs adjusting",
            "It passes if the door is painted",
            "It fails only if the gap is over two feet",
          ],
          right: 1,
          why: "Fire doors are tested with small clearances. A large gap lets hot gas and smoke through, so the door must be adjusted or fitted with the right bottom seal.",
        },
      },
      { say: "Let us see why listed systems matter. Go to the burn table, where Amara has a rated board with a pipe through it." },
      {
        lab: {
          title: "Test the firestop",
          at: 1,
          intro: "Come to the burn table. Amara has two rated boards with a pipe through each, one with the hole left open, one with a listed firestop.",
          steps: [
            {
              do: "Heat the board with the unsealed pipe",
              see: "Within minutes, flame and hot gas pour through the gap round the pipe. The far side of the board blackens and begins to smoke.",
            },
            {
              do: "Heat the board with the listed firestop",
              see: "The sealant swells and chars on the hot side. The far side stays quiet and cool for the whole test time.",
            },
            {
              do: "Ask: can the installer use a hardware-store foam instead?",
              ask: "The installer wants to use foam from a store because it is cheaper. What do you say?",
              replies: [
                "Fine, foam fills any gap",
                "No, only the tested system for that pipe and wall counts",
                "Fine, if it is the same color",
              ],
              right: 1,
              why: "The listing covers only the product, pipe, size and wall that were tested. Store foam was never tested in that wall, so no one can say how long it holds.",
            },
            {
              do: "Read the listing for a 2 in steel pipe",
              ask: "The site has a 4 in plastic pipe in the same wall type. Does that listing cover it?",
              replies: [
                "Yes, any pipe in that wall",
                "No, a different pipe needs its own listed system",
                "Yes, if the hole is sealed tightly",
              ],
              right: 1,
              why: "Plastic pipe melts in fire and leaves a hole that steel pipe does not. It needs a system tested for plastic pipe of that size.",
            },
          ],
          record: "In your own words: why is a listed firestop different from a good seal made with any material.",
          after: "Rated walls rarely fail on paper. They fail in the gaps nobody listed.",
        },
      },
      { say: "Now how you tell the contractor. A field note is short and specific: where, what is wrong, the standard, and what is needed, with a photo number." },
      {
        say: "Here is the shape of one line of a report. A contractor should be able to fix it without calling you.",
        board: {
          title: "One line of a field report",
          lines: [
            "Level 2, corridor 204, east wall, above ceiling",
            "Plumbing pipe through 1-hr wall, gap unsealed (photo 14)",
            "Requires a listed firestop system for the pipe and wall",
            "Install it, record it in the firestop log, and notify us",
          ],
        },
      },
      { say: "Be fair. Note what was done right too. Contractors listen better to a report that is honest in both directions." },
      {
        note: {
          prompt: "In your own words: the three places a rated wall most often fails on a real job even when it was designed right.",
          example: "It stops at the ceiling and not the deck, the penetrations are not firestopped with a listed system, and the doors are wedged open or have big gaps.",
        },
      },
      { say: "Last, the paper trail. Submittals, requests for information, inspection reports and the punch list show who knew what, and when." },
      { pause: "Any questions so far? The last problem is a quick count from a site walk." },
      {
        solve: {
          title: "Penetrations on the punch list",
          prompt: "On a walk of a 1-hour wall you find 14 penetrations. 11 have a listed firestop with a label in the log, and 3 do not. What percent of the penetrations go on the punch list?",
          answer: 21.4,
          tolerance: 0.1,
          unit: "percent",
          hints: [
            "The punch list holds the ones that failed: 3 of 14.",
            "3 ÷ 14 = 0.214.",
          ],
          solution: "3 / 14 = 0.2143, or 21.4 percent of the penetrations need a listed firestop.",
          after: "About a fifth. That is a normal number on a first visit.",
        },
      },
    ],
    recap: [
      "A rated wall must run to the deck, with every hole firestopped, to do its job.",
      "Firestopping is a listed system matched to the pipe, the size and the wall. Store foam does not count.",
      "A rated door is an assembly: label, closer, latch and small gaps. A wedge defeats it.",
      "A field note says where, what is wrong, the standard and what is needed, with a photo.",
    ],
    words: [
      { term: "firestop", means: "A tested seal that stops fire and smoke passing through a hole in a rated wall or floor." },
      { term: "listed system", means: "A product and installation tested by a lab for one exact situation and published." },
      { term: "penetration", means: "A pipe, duct or cable that passes through a wall or floor." },
      { term: "punch list", means: "The list of items a contractor still has to fix before the work is accepted." },
    ],
    homework: {
      deed: "Make a rated wall and door checklist and use it in one hallway",
      how: "1. Write a checklist of at least ten items from today's boards: wall to the deck, penetrations sealed, door labeled, door closes and latches, no wedges, gaps small, and others you add.\n2. Use it in one hallway or stairwell of a building you live in or visit. Observe only. Do not touch, open or tamper with anything.\n3. For each item write seen, not seen, or cannot tell.\n4. Photograph anything you would flag, from where you stand.\n5. Write two lines in the shape of a field report line, and save the checklist as a document.",
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: "fpe303-11",
    title: "Smoke control on commissioning day",
    minutes: 14,
    goals: [
      "Explain what a commissioning test for smoke control measures",
      "Judge a reading against the pass criteria and log a deficiency",
      "Say who does what on test day and what gets handed over",
    ],
    steps: [
      {
        say: "Today's job is the day a new stair pressurization system is tested. The design is done and the fans are in. Now the building must prove it works.",
        board: {
          title: "FPE 303 · Lesson 11",
          lines: [
            "The job: test a pressurized stair",
            "Who is on site and what they bring",
            "Pass criteria and the readings",
            "The deficiency log and the sign-off",
          ],
        },
      },
      { say: "This is commissioning, or an acceptance test. The design numbers are a promise. The test is how anyone finds out whether the promise was kept." },
      {
        say: "Several people are involved. Each has a part, and the code official often watches.",
        board: {
          title: "Who does what",
          lines: [
            "Commissioning agent: runs the test plan",
            "Balancing contractor: sets fans and dampers",
            "Fire alarm contractor: triggers the system",
            "You: the fire protection engineer, who reads results",
            "The code official: often watches and signs",
          ],
        },
      },
      { say: "Everyone works from the sequence of operations: a page saying what happens on an alarm, which fans start, which dampers move, and in what order." },
      {
        say: "The tools are simple. A manometer reads the pressure across a door. A force gauge pulls the door. Theatrical smoke shows where air really goes.",
        board: {
          title: "The instruments",
          lines: [
            "Manometer: pressure difference, in. of water",
            "Force gauge: pull on the door handle, lbf",
            "Smoke pencil or theatrical smoke: airflow",
            "Stopwatch: how long the fans take to start",
          ],
        },
      },
      {
        say: "The pass criteria come from the design and the code. For a sprinklered building, a common minimum across a closed stair door is 0.05 inch of water.",
      },
      {
        say: "There is a top limit as well: the force to open the door stays at or under about 30 pounds. Both limits go on the test sheet.",
      },
      {
        check: {
          ask: "The test sheet says the minimum is 0.05 in. of water. A floor reads 0.03. What goes on the sheet?",
          replies: [
            "Pass, it is close enough",
            "Fail: below the minimum, so adjust and test again",
            "Pass, since smoke did not show",
            "Fail only if the code official is watching",
          ],
          right: 1,
          why: "The instrument decides, not the design number or a hunch. A reading under the minimum is a deficiency until the system is adjusted and the floor passes a retest.",
        },
      },
      { say: "Let us try this at the model corridor. You will read a gauge, pull a door and decide what to log." },
      {
        lab: {
          title: "Test the pressurized stair",
          at: 0,
          intro: "Come to the demonstration table. The model corridor has a stair door, a gauge, a force scale and a smoke source. Hollis will log what you find.",
          steps: [
            {
              do: "Release smoke in the corridor, stair fan off",
              see: "The door is opened by a figure. Smoke drifts straight through the doorway into the stair.",
            },
            {
              do: "Start the stair fan and read the gauge",
              ask: "The minimum is 0.05 in. The gauge reads 0.02. What goes in the log?",
              replies: [
                "Pass, there is some pressure",
                "A deficiency: below the minimum, adjust the fan and retest",
                "Pass if no smoke shows",
              ],
              right: 1,
              why: "The reading is below the stated minimum, so it is a deficiency whatever the smoke does. Adjust, retest and then record the passing reading.",
            },
            {
              do: "Raise the fan, read again, and open the door",
              see: "The gauge now reads 0.06 inch. When the door opens, air flows out into the corridor and the smoke stays on its side.",
            },
            {
              do: "Pull the door with the force scale",
              ask: "The scale reads 36 lbf, and the limit is about 30. What is the result?",
              replies: [
                "Pass, the door opened",
                "Fail: lower the pressure or add relief, then retest",
                "Fail: remove the door closer",
              ],
              right: 1,
              why: "A door a person cannot open is a trap. Lower the pressure or add a relief damper, and test again. Removing the closer is not a fix.",
            },
          ],
          record: "In your own words: why one reading can pass while another reading on the same stair fails.",
          after: "A system has to pass every floor and every door, with the real instruments, not once on paper.",
        },
      },
      { say: "Test it the way people use it. Open the door on the fire floor and one other, then check again. A pass with every door shut proves little." },
      { say: "An integrated test checks the links too. The alarm signal should start the fan, move the dampers and recall the elevators, in the sequence's order." },
      {
        say: "Record every deficiency in a log: the floor, what you read, what was required, who fixes it and the retest date. The log becomes part of the handoff.",
        board: {
          title: "A deficiency log line",
          lines: [
            "Floor 6 stair, closed door",
            "Read 0.03 in. against 0.05 in. minimum",
            "Balancing contractor to adjust the fan damper",
            "Retest by Friday, with the code official present",
          ],
        },
      },
      {
        check: {
          ask: "The fan is meant to start within 30 s of the alarm. The stopwatch shows 90 s. What is the right entry?",
          replies: [
            "Pass, fans always start eventually",
            "A deficiency: the start time is far over the design value",
            "Not worth logging",
            "Pass if the pressure is fine later",
          ],
          right: 1,
          why: "Smoke moves in the first minute. A fan that starts at 90 s leaves stairs unprotected for the time people need them most, so the delay is a finding.",
        },
      },
      { say: "Before you leave, ask who owns each open item and when the retest is. A test day that ends with no owners is a wasted day." },
      {
        explain: {
          ask: "Explain why a commissioning test uses instruments instead of trusting the design numbers.",
          look: ["design", "built", "instrument", "reading", "prove"],
          model: "A design is a promise made on paper. Fans, dampers and doors are installed by people and can be wrong. The instruments show what the system actually does, and a reading is the only proof that the promise was kept.",
        },
      },
      { pause: "Any questions so far? The last problem is a quick read of a day's results." },
      {
        solve: {
          title: "Read the day's results",
          prompt: "Six floors read these pressures across the stair door, in inches of water: 0.04, 0.06, 0.07, 0.09, 0.05, 0.03. The minimum is 0.05, and 0.05 passes. How many floors fail?",
          answer: 2,
          unit: "floors",
          hints: [
            "Compare each number with 0.05. Equal to it passes.",
            "0.04 and 0.03 are below it.",
          ],
          solution: "Pass: 0.06, 0.07, 0.09, 0.05. Fail: 0.04 and 0.03. Two floors go on the deficiency log for adjustment and retest.",
          after: "Two floors fail. They go on the log, get adjusted and are tested again.",
        },
      },
    ],
    recap: [
      "Commissioning proves the system works. The instruments decide, not the design numbers.",
      "A pressurized stair has a minimum pressure and a top limit on the door's opening force.",
      "Test with doors opened the way people use them, and check the links from alarm to fan.",
      "Log each deficiency with the floor, the reading, the requirement and who fixes it.",
    ],
    words: [
      { term: "commissioning", means: "Testing a new system in the finished building to prove it works as designed." },
      { term: "sequence of operations", means: "The written order of what each fan, damper and door does on an alarm." },
      { term: "manometer", means: "An instrument that reads the small pressure difference across a door." },
      { term: "deficiency", means: "A test result that does not meet the requirement and needs fixing." },
    ],
    homework: {
      deed: "Build a test sheet for a pressurized stair with pass and fail formulas",
      how: "1. Open Excel or Google Sheets.\n2. Make columns for floor, closed-door pressure, door force, fan start time, and result.\n3. Fill in eight made-up floors. Include two that fail one test each.\n4. Write a formula in the result column that says PASS only if pressure is at least 0.05 in., force is 30 lbf or less, and the start time is 30 s or less.\n5. Color the FAIL cells red, and write two deficiency log lines for the failures.",
    },
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    id: "fpe303-12",
    title: "Taking a performance-based design to the code official",
    minutes: 14,
    goals: [
      "List what goes in a performance-based design package",
      "Report a safety factor and test the weak case",
      "Write a short summary a code official can act on",
    ],
    steps: [
      {
        say: "Today's job is the one the whole class leads to. An old warehouse will hold a market hall, and its exits do not fit the prescriptive rules.",
        board: {
          title: "FPE 303 · Lesson 12",
          lines: [
            "The job: a market hall in an old warehouse",
            "The package the official reviews",
            "Tools, checks and the weak case",
            "The summary you write",
          ],
        },
      },
      { say: "The travel distances are too long for the code table, and you cannot change the building. So you propose to prove it is safe: the performance route." },
      {
        say: "Start with the design brief, before any analysis. It is a short document you agree on with the code official, so that nobody is surprised at the end.",
        board: {
          title: "The design brief",
          lines: [
            "Goals: what must be true for people",
            "Criteria: the numbers that prove it",
            "Design fires: the scenarios you will test",
            "Tools and assumptions you plan to use",
          ],
        },
      },
      {
        say: "Then analysis. A spreadsheet handles simple cases. Larger ones use models such as CFAST or FDS, from the U.S. lab NIST, or a crowd-movement model.",
      },
      { say: "Whatever the tool, say why it is right for the job, and check it against a known result. A model nobody can check is only a picture." },
      {
        check: {
          ask: "When should the design brief be agreed with the code official?",
          replies: [
            "After the analysis, along with the results",
            "Before the analysis, so goals, criteria and fires are settled",
            "Never, it is private to the engineer",
            "Only if the design fails",
          ],
          right: 1,
          why: "Agreeing the rules first stops a rejection at the end. If the official does not accept your criteria, it is better to find out before you do months of work.",
        },
      },
      {
        say: "The report gathers it all. A reviewer reads the front, so put the answer there: what was proposed, how it was tested, and the margin that came out.",
        board: {
          title: "The package",
          lines: [
            "Summary: the answer in one page",
            "Brief, scenarios, tools and assumptions",
            "Results: ASET, RSET, margin, safety factor",
            "Sensitivity: what if a value changes",
            "Conditions you propose, and the reviewer's checks",
          ],
        },
      },
      {
        say: "The safety factor is ASET divided by RSET. A factor of 1.33 means the time available is a third longer than needed. Report the factor and the margin.",
        board: {
          title: "Safety factor and margin",
          lines: [
            "Margin = ASET − RSET",
            "Safety factor = ASET ÷ RSET",
            "Example: 255 s needed, 340 s available",
            "Margin 85 s, safety factor 1.33",
            "Report both numbers",
          ],
        },
      },
      { say: "Then the weak case. Change what worries you: slower pre-movement, a jammed door, a failed sprinkler. If it still passes, say so. If not, fix it." },
      {
        check: {
          ask: "Your design passes in the normal case, but fails when pre-movement is 60 s longer. What do you do?",
          replies: [
            "Leave the weak case out of the report",
            "Report it, and add a measure such as more exit width or a smoke exhaust",
            "Tell the owner the city is being unreasonable",
            "Raise the ASET number to match",
          ],
          right: 1,
          why: "Reviewers trust engineers who find their own weak points. Show the case, add a measure that fixes it, and rerun. Hiding it could cost lives and ends your credibility.",
        },
      },
      { say: "A third party may review your work. A peer review by another engineer is common for big projects. It is a help, not an insult." },
      { say: "Keep a log of every change you make after review, so each number in the report can be traced back to where it came from." },
      { say: "Finally, the meeting. Bring the summary and the key numbers. Listen to the questions, write down each one, and answer in writing afterward." },
      {
        check: {
          ask: "Who has the authority to approve a performance-based design?",
          replies: [
            "The design engineer, by signing the report",
            "The building owner",
            "The authority having jurisdiction, such as the code official",
            "The contractor",
          ],
          right: 2,
          why: "The authority having jurisdiction approves, and the engineer proves. Signing a report does not give approval, and neither does the owner's wish to open.",
        },
      },
      {
        note: {
          prompt: "In your own words: what a code official needs to see on the first page of your report, and why.",
          example: "What I propose, how I tested it, and the margin and safety factor. The official reads the front first and needs to know quickly whether to look closer.",
        },
      },
      { say: "In the meeting, stay calm. The official protects the public, as you do, and a calm question gets a clear answer." },
      { pause: "Any questions so far? Two problems, and then you write the summary the official reads first." },
      {
        solve: {
          title: "Safety factor",
          prompt: "The market hall's analysis gives ASET = 340 s and RSET = 255 s. What is the safety factor ASET divided by RSET, to two decimal places?",
          answer: 1.33,
          tolerance: 0.01,
          hints: [
            "Divide ASET by RSET, not the other way round.",
            "340 ÷ 255.",
          ],
          solution: "Safety factor = 340 / 255 = 1.333, about 1.33. The margin is 340 - 255 = 85 s.",
          after: "1.33, with a margin of 85 seconds. Both numbers go in the report.",
        },
      },
      {
        solve: {
          title: "The weak case",
          prompt: "In the weak case pre-movement is 60 s longer, so RSET rises from 255 s to 315 s. ASET stays at 340 s. How many seconds of margin remain?",
          answer: 25,
          unit: "seconds",
          hints: [
            "Margin is ASET minus RSET.",
            "340 − 315.",
          ],
          solution: "New margin = 340 - 315 = 25 s. The design still passes, but with a much smaller margin, which the report should say.",
          after: "25 seconds. Still positive, and the report says plainly that it is thin.",
        },
      },
      {
        code: {
          title: "The summary the official reads first",
          kind: "write",
          prompt: "Write a summary of 80 to 170 words for the code official. State the goal, the criterion, ASET, RSET, the weak case, and ask for review and approval.",
          starter: "The building is safe, trust me.",
          tests: [
            { name: "80 to 170 words", words: [80, 170] },
            { name: "One to three paragraphs", paragraphs: [1, 3] },
            { name: "Names ASET", uses: "ASET" },
            { name: "Names RSET", uses: "RSET" },
            { name: "Gives at least two three-digit numbers", count: "\\b\\d{3}\\b", min: 2 },
            { name: "Mentions the weak case or assumptions", uses: "weak case|assum|sensitiv" },
            { name: "Asks for review or approval", uses: "approv|review" },
            { name: "No empty reassurance", lacks: "trust me|obviously|clearly safe" },
          ],
          hints: [
            "Lead with what you propose and why: the prescriptive rule is not met.",
            "Give ASET, RSET, the margin and the weak case, each with a number.",
            "Close by asking the code official to review and approve with your conditions.",
          ],
          solution: "The reuse of the old warehouse as a 600-seat market hall does not meet the prescriptive travel distance, so we propose a performance-based design. The goal is that everyone reaches a safe place before conditions become dangerous. Our criterion is a smoke layer above 2 m. With a fast fire and the sprinklers working, ASET is 340 s and RSET is 255 s, a margin of 85 s and a safety factor of 1.33. We tested the weak case, where pre-movement rises by 60 s, and ASET still exceeds RSET by 25 s. Our assumptions are listed in section 3. We ask the code official to review this design and approve it with the conditions we propose.",
          review: "The professor looks for the answer in the first lines, numbers rather than reassurance, an honest weak case, and a clear request.",
          after: "That is a summary an official can act on: the answer, the numbers and the weak case, all up front.",
        },
      },
    ],
    recap: [
      "A performance package starts with a design brief agreed with the code official before any analysis.",
      "Report ASET, RSET, the margin and the safety factor, and test the weak case honestly.",
      "Tools are checked against known results, and assumptions are stated.",
      "The authority having jurisdiction approves. The engineer shows the evidence.",
    ],
    words: [
      { term: "design brief", means: "A short document agreed with the code official before analysis: goals, criteria, fires and tools." },
      { term: "safety factor", means: "ASET divided by RSET. Above 1 means more time is available than needed." },
      { term: "sensitivity check", means: "Rerunning the analysis with a worse value to see if the design still holds." },
      { term: "peer review", means: "A review of the analysis by a second, independent engineer." },
    ],
    homework: {
      deed: "Write a one-page design brief for a made-up performance-based case",
      how: "1. Pick a made-up building that might not fit a prescriptive rule: an old barn turned into a venue, a tall atrium, a stadium concourse.\n2. Write one page with four headings: goals, criteria, design fires, and tools and assumptions.\n3. Give each criterion a number, such as a smoke layer above 2 m or visibility of 10 m.\n4. List two weak cases you would test.\n5. Save it as a document, and end it with the sentence you would say to the code official to ask for a meeting.",
      link: "https://pages.nist.gov/fds-smv/",
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: "fpe303-13",
    title: "Project: plan your home escape review",
    minutes: 13,
    goals: [
      "Choose a place you can really measure and set a clear project question",
      "Set criteria with numbers that you can test",
      "Write a one-paragraph project brief",
    ],
    steps: [
      {
        say: "Welcome to the project unit. For four lessons you do one real job, and you keep it: an escape plan and a timed drill for the place where you live.",
        board: {
          title: "FPE 303 · Lesson 13",
          lines: [
            "Your project: a home escape plan and timed drill",
            "This lesson: plan it",
            "Choose the place and the question",
            "Set criteria with numbers",
          ],
        },
      },
      { say: "You are the fire protection engineer, and your household is the client. The same steps you learned for a café or a warehouse work for a home." },
      {
        say: "Here are the four steps. Each lesson's homework is that step of the project, done in real life, so by lesson sixteen you have something finished.",
        board: {
          title: "The four steps",
          lines: [
            "13 Plan it: question, criteria, brief",
            "14 Do it: draw the plan, run a timed drill",
            "15 Check and improve: change one thing, drill again",
            "16 Finish and show: one-page report",
          ],
        },
      },
      { say: "Why a home? Most fire deaths in the U.S. happen in homes, so a home is where this skill matters most." },
      { say: "Write your answers down as you go. A project with notes is easy to finish, and one kept in your head is not." },
      { say: "Choose a place you can really measure: your home, apartment, or your room and its way out. If you rent, change nothing without asking your landlord." },
      {
        say: "Safety comes first. This project uses no real fire or smoke. Drills are walked briskly, never run, and everyone is told that it is a drill beforehand.",
        board: {
          title: "Project safety rules",
          lines: [
            "No real fire, smoke or burning, ever",
            "Walk the drill briskly. Nobody runs on stairs",
            "Nobody jumps or climbs out of an upper window",
            "Tell everyone it is a drill, in advance",
            "No tests on anything that is not yours",
          ],
        },
      },
      {
        say: "Now the question. A good one is short and testable. Can everyone who lives here get out quickly and safely if the smoke alarm sounds at night?",
        board: {
          title: "Question and criteria",
          lines: [
            "Question: can everyone get out fast and safely?",
            "Two ways out of every bedroom",
            "Smoke alarm in each bedroom, outside them, each level",
            "A meeting place outside that everyone knows",
            "A drill time under a target you set",
          ],
        },
      },
      { say: "Fire services often say you may have as little as two minutes from the alarm to get out. So your target is a drill time well under two minutes." },
      {
        check: {
          ask: "Which is the best project question for a home escape review?",
          replies: [
            "Is my home safe?",
            "Can everyone here get from bed to the meeting place in under 90 seconds?",
            "How do I fireproof a house?",
            "Why do fires start?",
          ],
          right: 1,
          why: "It names who, what and a number you can time. The others are too broad to measure, or are about something different from your project.",
        },
      },
      {
        say: "Next, what you will measure. A few measures are enough. Each one should be easy to collect and tied to a criterion.",
        board: {
          title: "What to measure",
          lines: [
            "Rooms and doors: sizes, and which way they swing",
            "Each alarm: where it is, the test button, the date on it",
            "Windows: do they open, and what is outside",
            "Routes: length of each, and what blocks it",
            "People: who needs help to get out",
          ],
        },
      },
      { say: "Think about who needs help. A young child or an older relative may need an adult to come to them. The plan must say who helps whom." },
      {
        check: {
          ask: "Where do home smoke alarms usually belong?",
          replies: [
            "Only in the kitchen",
            "In each bedroom, outside the sleeping areas, and on every level",
            "Only in the garage",
            "One in the middle of the house is enough",
          ],
          right: 1,
          why: "That is the common fire service advice. Bedrooms are where you are asleep, the hall protects the way out, and each level needs its own alarm.",
        },
      },
      { say: "A scaled drawing makes measuring easy. A common scale is a quarter inch to a foot on graph paper. A drawing tool or spreadsheet grid works too." },
      {
        solve: {
          title: "Scale a room",
          prompt: "A bedroom is 13 ft long. Your plan uses a scale of 1/4 inch to 1 foot. How many inches long is the bedroom on paper?",
          answer: 3.25,
          tolerance: 0.01,
          unit: "inches",
          hints: [
            "Each foot is a quarter of an inch on paper.",
            "13 × 0.25.",
          ],
          solution: "13 ft x 1/4 in per ft = 13/4 = 3.25 in on the plan.",
          after: "3.25 inches. A normal sheet of graph paper will hold a whole apartment at that scale.",
        },
      },
      {
        note: {
          prompt: "In your own words: your project question and one criterion with a number.",
          example: "Can everyone in my apartment get from bed to the meeting place in under 90 seconds? One criterion: two ways out of each bedroom.",
        },
      },
      { pause: "Any questions so far? Next, write your project brief. It is the first thing you will hand in." },
      {
        code: {
          title: "Write your project brief",
          kind: "write",
          prompt: "Write a brief of 60 to 150 words about your own place. Name the place, your question, two criteria with numbers, and what you will measure.",
          starter: "My place: ___\nMy question: ___",
          tests: [
            { name: "60 to 150 words", words: [60, 150] },
            { name: "Mentions ways out or exits", uses: "two ways out|two exits|ways out" },
            { name: "Mentions smoke alarms", uses: "smoke alarm" },
            { name: "Gives a time target", uses: "second|minute" },
            { name: "Uses a number", uses: "\\d" },
            { name: "No blanks left", lacks: "___|TBD" },
          ],
          hints: [
            "Start with the place and the question in one sentence each.",
            "Give two criteria with numbers: ways out and a drill time.",
            "Finish with what you will measure and who will help you time it.",
          ],
          solution: "My project is the fire escape plan for my two-bedroom apartment. My question is whether everyone who lives here can get out quickly and safely if the smoke alarm sounds at night. My criteria are two ways out of each bedroom, a smoke alarm in each bedroom and in the hall, and a timed drill under 90 seconds from bed to the meeting place by the mailbox. I will measure the rooms and doors, test each alarm, walk each route, and time three drills with my roommate, starting from bed.",
          review: "The professor looks for a question that can be tested, criteria with numbers, and a plan to measure, all in plain words.",
          after: "That is a real brief. It says what you will do and how you will know it worked.",
        },
      },
    ],
    recap: [
      "A good project question is short and testable, with a number you can time.",
      "Criteria turn the question into checks: ways out, alarms, a meeting place, a drill time.",
      "Plan what to measure before you measure, and who needs help to get out.",
      "Keep it safe: no real fire or smoke, walk the drill, and never jump or climb out of an upper window.",
    ],
    words: [
      { term: "project brief", means: "A short page saying what you will do, the question, the criteria and what you will measure." },
      { term: "criterion", means: "A checkable standard, such as a drill time under 90 seconds." },
      { term: "meeting place", means: "A fixed spot outside, a safe distance away, where everyone gathers after getting out." },
      { term: "scale", means: "The ratio between drawing and real size, such as 1/4 inch to 1 foot." },
    ],
    homework: {
      deed: "Choose your place and write your project brief",
      how: "1. Choose the place: your home, apartment or room. If you rent, plan to change nothing.\n2. Tell the people you live with that you are doing a fire safety class project, and ask if they will help with a short drill later.\n3. Write your brief of 60 to 150 words: the place, your question, two criteria with numbers, and what you will measure.\n4. Make a list of what to measure: rooms, doors, windows, alarms, routes, and anyone who needs help.\n5. Save the brief as a document, and keep the list beside it.",
      link: "https://www.usfa.fema.gov",
    },
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    id: "fpe303-14",
    title: "Project: draw the plan and run the drill",
    minutes: 14,
    goals: [
      "Draw an escape plan with two routes from each bedroom and the alarms marked",
      "Run and time a safe drill from bed to the meeting place",
      "Record the drill times in a table",
    ],
    steps: [
      {
        say: "Step two of the project: do it. You draw the plan, test the alarms, and run a timed drill with the people you live with.",
        board: {
          title: "FPE 303 · Lesson 14",
          lines: [
            "Draw the plan with two routes",
            "Mark alarms and the meeting place",
            "Run and time a safe drill",
            "Record the times",
          ],
        },
      },
      { say: "Draw the floor plan first. Show walls, doors, windows, stairs and bedrooms. It need not be pretty, but it must be right about doors and windows." },
      {
        say: "Then mark what a reviewer wants to see. Anyone should be able to read the plan in ten seconds.",
        board: {
          title: "What goes on the plan",
          lines: [
            "Route one from each bedroom: a solid line",
            "Route two from each bedroom: a dashed line",
            "Smoke alarms: a small circle with an A",
            "Door swings and windows that open",
            "The meeting place, outside and marked",
          ],
        },
      },
      { say: "A second way out is a door, or a window with a safe way down. Never plan to jump. On an upper floor, ask the fire department about escape ladders." },
      { say: "Test every alarm with its test button. The date made is printed on the back, and alarms are usually replaced about ten years after it." },
      {
        check: {
          ask: "What makes a good meeting place?",
          replies: [
            "Inside the garage",
            "A fixed spot outside, a safe distance from the building, that everyone knows",
            "Wherever each person decides on the day",
            "The bedroom window",
          ],
          right: 1,
          why: "A fixed place lets anyone count heads. If everyone chooses their own, you cannot tell who is out, and people may go back in to look for someone.",
        },
      },
      {
        say: "Now the drill rules. Everyone is told it is a drill. Start from bed or the sofa. Walk briskly and use the handrail on stairs.",
        board: {
          title: "Drill rules",
          lines: [
            "Tell everyone first. Start from bed or the sofa",
            "Signal: press the alarm's test button",
            "Walk briskly. No running on stairs",
            "Real fire: get out, stay out, call 911 from outside",
            "In real smoke stay low and close doors behind you",
          ],
        },
      },
      { say: "Do it with the people who live with you. A plan only one person knows is not a plan." },
      { say: "Time it from the moment the alarm sounds to the moment the last person reaches the meeting place. A phone stopwatch is enough." },
      { say: "Run it up to three ways: first route, second route, and a pretend blocked door. Say the door is blocked. Never actually block an exit." },
      { say: "Count heads at the meeting place. Everyone out is the real finish line, not the first person to arrive." },
      {
        check: {
          ask: "In your drill, how should people go down the stairs?",
          replies: [
            "Running, to save time",
            "Sliding down the rail",
            "Walking briskly and holding the handrail",
            "One at a time, with a long wait between",
          ],
          right: 2,
          why: "Falls on stairs hurt people in drills and in real fires. A brisk walk with a hand on the rail is nearly as quick, and it is safe to practice.",
        },
      },
      { say: "Let us try the whole thing at the demonstration table, on the model floor plan. Mark it as you would your own." },
      {
        lab: {
          title: "Mark the model plan",
          at: 0,
          intro: "Come to the demonstration table. The model floor plan of a small house lies flat, with markers, a pad and a stopwatch.",
          steps: [
            {
              do: "Draw both routes from the main bedroom",
              see: "Route one runs through the hall and out the front door. Route two crosses the kitchen to the back door.",
            },
            {
              do: "Check the second route",
              ask: "The second route passes the kitchen, where a fire may start. What do you write on the plan?",
              replies: [
                "Nothing",
                "Which route to use first, and to switch if a fire is in the kitchen",
                "Cross out the second route",
              ],
              right: 1,
              why: "A route is only as good as the room it passes. The plan should say when to prefer the other way, so that nobody has to decide it in the smoke.",
            },
            {
              do: "Place the alarms",
              ask: "The plan shows one alarm in the hall and none in the bedrooms. What is missing?",
              replies: [
                "An alarm in each bedroom",
                "A second alarm in the hall",
                "Nothing, the hall is enough",
              ],
              right: 0,
              why: "Bedrooms are where you sleep, so the sound must reach you there. An alarm outside the door alone may not wake a sleeping person.",
            },
            {
              do: "Pick and mark the meeting place",
              see: "You mark the mailbox at the front gate, well clear of the house and easy to find in the dark.",
            },
          ],
          record: "In your own words: what makes a plan useful to someone who has never seen it.",
          after: "A good plan can be read in seconds. That matters when it is dark and you are half asleep.",
        },
      },
      {
        say: "Write each drill's time in a small table. You will need it in the next lesson.",
        board: {
          title: "The drill log",
          lines: [
            "Date and time of day",
            "Which route, and who took part",
            "Time from alarm to the last person out",
            "Anything that slowed you down",
          ],
        },
      },
      { pause: "Any questions so far? Two quick problems on drill times." },
      {
        solve: {
          title: "Average drill time",
          prompt: "You run three drills and time them at 96 s, 84 s and 72 s. What is the average time, in seconds?",
          answer: 84,
          unit: "seconds",
          hints: [
            "Add the three times, then divide by three.",
            "96 + 84 + 72 = 252.",
          ],
          solution: "Sum = 96 + 84 + 72 = 252 s. Average = 252 / 3 = 84 s.",
          after: "84 seconds on average, and each drill got faster.",
        },
      },
      {
        solve: {
          title: "Margin against two minutes",
          prompt: "Your slowest drill took 96 s. Fire services warn you may have as little as 120 s. How many seconds of margin do you have?",
          answer: 24,
          unit: "seconds",
          hints: [
            "Margin is time available minus time needed.",
            "120 − 96.",
          ],
          solution: "Margin = 120 - 96 = 24 s. It passes, but a small margin leaves little room for a slow start or a sticking door.",
          after: "24 seconds. It passes, but thin, which is the question for next lesson.",
        },
      },
      {
        note: {
          prompt: "In your own words: what you noticed while drawing or running the drill that you had not noticed before.",
          example: "The second route from my room goes through the kitchen, and the hall alarm is old. I had never timed how long I take to get out of bed.",
        },
      },
    ],
    recap: [
      "Draw both routes from each bedroom, mark alarms and windows, and pick one meeting place outside.",
      "Test every alarm with its test button, and check the date on the back.",
      "Run a safe drill: tell everyone, walk briskly, and time from alarm to the last person at the meeting place.",
      "Record the time of each drill so the next lesson has something to improve.",
    ],
    words: [
      { term: "escape plan", means: "A drawing of the home showing two ways out of each bedroom and where to meet." },
      { term: "drill", means: "A practice of the escape, told in advance, walked safely and timed." },
      { term: "route", means: "One path from a room to the outside." },
      { term: "test button", means: "The button on a smoke alarm that sounds it, to check it works." },
    ],
    homework: {
      deed: "Draw your escape plan and run a timed drill with your household",
      how: "1. Draw your floor plan on graph paper or in a drawing tool. Mark doors, windows, stairs and bedrooms.\n2. Draw two routes from each bedroom, one solid and one dashed. Mark the smoke alarms and the meeting place outside.\n3. Press each alarm's test button (use a broom handle or a stable step stool with someone steadying it, and warn children first, since it is loud), and write down its location and the date made, if you can read it from the floor.\n4. Tell everyone it is a drill. Run one drill in daytime from bed or the sofa, walking briskly, and time it with your phone. Anyone who needs help goes at their own pace and is helped, not rushed. Use no real fire or smoke.\n5. Write the date, route, who took part and time in a table, and keep the plan and the table.",
      link: "https://www.usfa.fema.gov",
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: "fpe303-15",
    title: "Project: check it and improve it",
    minutes: 13,
    goals: [
      "Compare your results with your criteria and mark each pass or fail",
      "Change one thing at a time and drill again",
      "Report the improvement as a number",
    ],
    steps: [
      {
        say: "Step three: check and improve. Be your own plan reviewer. Compare what you measured with what you promised in your brief.",
        board: {
          title: "FPE 303 · Lesson 15",
          lines: [
            "Review against your criteria",
            "Find what slowed you down",
            "Change one thing, drill again",
            "Report the change as a number",
          ],
        },
      },
      {
        say: "Build a small review table. Each row is one criterion from your brief, what you found, and a pass or a fail. No row is skipped.",
        board: {
          title: "A review table",
          lines: [
            "Two ways out of each bedroom: 2 of 2, pass",
            "Alarm in each bedroom: 1 of 2, fail",
            "Meeting place known to all: yes, pass",
            "Drill under 90 s: 96 s, fail",
          ],
        },
      },
      { say: "A fail is not bad news. It is the point of the project. Every fail is something you now know, and can fix before it matters." },
      { say: "Now look at the time. Where did it go? Waiting before moving, a sticking door, clutter, a dark hallway, or no one knowing where to meet." },
      {
        check: {
          ask: "In your drill, most of the time went on people waiting to start moving. Which fix best fits?",
          replies: [
            "A longer hallway",
            "A plan everyone knows, and practice so the first move is automatic",
            "A smaller meeting place",
            "A quieter alarm",
          ],
          right: 1,
          why: "The delay before moving is mostly about not knowing what to do. A known plan and a little practice make people start at once.",
        },
      },
      { say: "Keep your honest first numbers. A first drill that failed is worth more in your report than a perfect one you made up." },
      { say: "Change one thing at a time. If you change three things at once and the time drops, you will not know which one helped." },
      {
        say: "Start with the cheap fixes. They cost little and often save the most time.",
        board: {
          title: "Cheap fixes first",
          lines: [
            "Clear the hall and the door of clutter",
            "Add a night light along the route",
            "Keep shoes and a phone by the bed",
            "Replace an alarm that is old or does not sound",
            "Agree the meeting place, and say it aloud",
          ],
        },
      },
      { say: "When you drill again, keep everything else the same: same route, same people, same start. Otherwise the times cannot be compared." },
      { say: "Some problems are not yours to fix. A window that is painted shut in a rented place, or a broken alarm circuit. Tell the landlord in writing." },
      {
        check: {
          ask: "A wired smoke alarm in your rental chirps, and the hall alarm will not sound on test. What do you do?",
          replies: [
            "Open it up and rewire it yourself",
            "Take it off the ceiling and leave it off",
            "Tell the landlord in writing, and ask for it to be fixed or replaced",
            "Ignore it, one chirp is fine",
          ],
          right: 2,
          why: "Alarm wiring is not a job to do yourself, and a missing alarm is dangerous. Write to the landlord, keep a copy, and ask for a date.",
        },
      },
      { say: "Share your findings with the household and ask what they noticed. The person who sleeps farthest away often sees what you missed." },
      {
        say: "To decide what to fix first, use a risk matrix, like the one on the Burn Room's wall. Rank each problem by how likely it is and how bad it would be.",
      },
      {
        say: "Report change as a percentage. The formula is the old time minus the new time, divided by the old time. Say what you changed to get it.",
        board: {
          title: "Percent change",
          lines: [
            "Faster by = (old − new) ÷ old × 100",
            "Example: 120 s to 90 s",
            "(120 − 90) ÷ 120 = 0.25",
            "25 percent faster",
            "Say what you changed, one thing",
          ],
        },
      },
      {
        note: {
          prompt: "In your own words: the one change you will try first, and the number you expect it to move.",
          example: "Clear the hall of shoes and a laundry basket. I expect the drill to be about 10 seconds quicker.",
        },
      },
      { pause: "Any questions so far? Two problems on the improvement, then your homework is the real drill." },
      {
        solve: {
          title: "How much faster",
          prompt: "Your first drill took 120 s. After you cleared the hall, the second took 90 s. By what percent was the second drill faster?",
          answer: 25,
          unit: "percent",
          hints: [
            "Percent change is the saving divided by the old time.",
            "(120 − 90) ÷ 120.",
          ],
          solution: "Saving = 120 - 90 = 30 s. 30 / 120 = 0.25, so 25 percent faster.",
          after: "25 percent faster, from one change. That is a good result to report.",
        },
      },
      {
        solve: {
          title: "From the first drill to the third",
          prompt: "After a second change your third drill took 72 s, against the first drill of 120 s. By what percent is the third drill faster than the first?",
          answer: 40,
          unit: "percent",
          hints: [
            "Use the first time as the old time.",
            "(120 − 72) ÷ 120.",
          ],
          solution: "Saving = 120 - 72 = 48 s. 48 / 120 = 0.40, so 40 percent faster.",
          after: "40 percent faster across two changes. Report each change with its own result.",
        },
      },
    ],
    recap: [
      "Review your results against each criterion, and mark each pass or fail honestly.",
      "Find what slowed you down, and change one thing at a time before drilling again.",
      "Fix cheap things first, and tell a landlord in writing about what you cannot fix.",
      "Report improvement as a percent: old minus new, divided by old.",
    ],
    words: [
      { term: "review table", means: "A table listing each criterion, what was found, and pass or fail." },
      { term: "risk matrix", means: "A grid ranking problems by how likely and how bad they are." },
      { term: "percent change", means: "The saving divided by the old value, times 100." },
      { term: "one change at a time", means: "Altering only one thing between tests so you can tell what helped." },
    ],
    homework: {
      deed: "Fix one thing, run a second drill, and write the before and after",
      how: "1. Fill in a review table from your brief: each criterion, what you found, pass or fail.\n2. Pick one cheap fix from the board, such as clearing a hallway, adding a night light or agreeing the meeting place. Change nothing else.\n3. Tell everyone it is a drill and run it again the same way, timing it. Use no real fire or smoke.\n4. Work out the percent change from your first drill.\n5. Write two or three sentences: what you changed, the two times, and the percent. If something needs the landlord, send a short message and keep a copy.",
    },
  },
  // ───────────────────────── 16 ─────────────────────────
  {
    id: "fpe303-16",
    title: "Project: finish it, show it, and what to learn next",
    minutes: 13,
    goals: [
      "Put the project on one page with the result first",
      "Name the project on a résumé and tell it in an interview",
      "Say what to study next in fire protection engineering",
    ],
    steps: [
      {
        say: "Final step: finish and show it. A project is finished when someone else can understand it in one page, and you can say it in one minute.",
        board: {
          title: "FPE 303 · Lesson 16",
          lines: [
            "A one-page report",
            "A résumé line with a number",
            "A one-minute interview story",
            "What to learn next",
          ],
        },
      },
      {
        say: "Put the report on one sheet. A reader should see the answer in the first line, and the evidence under it.",
        board: {
          title: "The one-page report",
          lines: [
            "Result first: drill time before and after",
            "The question and the place, in two lines",
            "The plan drawing",
            "The review table, with changes and results",
            "What is left to do",
          ],
        },
      },
      { say: "Lead with the result. Drill time fell from 120 to 72 seconds tells a reader much more than we practiced a fire drill." },
      {
        check: {
          ask: "Which is the best first line for your report?",
          replies: [
            "This report is about fire safety at my home.",
            "Our home drill time fell from 120 s to 72 s after two small changes.",
            "I learned a lot in this class.",
            "Fire is dangerous and plans are important.",
          ],
          right: 1,
          why: "It gives the result, with numbers and what caused it. The others say what the report is about, or say nothing a reader can check.",
        },
      },
      { say: "Before you share it, take out private details: your address, children's names and where people sleep. Share the report, not your home's security." },
      { say: "At home, keep the plan where everyone sees it, such as the fridge. Practice twice a year, and again when the household or the layout changes." },
      {
        say: "Now to work. On a résumé, one line is enough. Start with an action verb, say what you did, and give a number.",
        board: {
          title: "A résumé line",
          lines: [
            "Verb + what you did + how + a number",
            "Reduced a household fire drill from 120 to 72 s",
            "by mapping exits, testing alarms and clearing routes",
            "Not: I was responsible for fire safety",
            "Not: Helped with a project",
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line is the stronger one?",
          replies: [
            "Responsible for home safety planning",
            "Helped with a fire safety project",
            "Cut a household's timed fire drill by 40 percent by surveying exits and clearing routes",
            "Interested in fire protection",
          ],
          right: 2,
          why: "It starts with a verb, says what was done and how, and has a number. The others describe a duty or a wish, and give an employer nothing to check.",
        },
      },
      { say: "In a portfolio, show the plan, the table and a short paragraph on what you learned. Leave out anything private, and use a blank plan if you prefer." },
      {
        say: "In an interview, tell it in four beats: the problem, what you measured, what you changed, and what happened. It should take under a minute.",
        board: {
          title: "The one-minute story",
          lines: [
            "Problem: did our home pass my own test?",
            "Measured: alarms, routes and a timed drill",
            "Changed: one thing at a time",
            "Result: 120 s down to 72 s",
          ],
        },
      },
      { say: "Next? Read NFPA 101, the Life Safety Code, and the building code's egress chapter. Student membership in SFPE, the fire engineers' society, helps." },
      { say: "A fire protection degree leads on. In the U.S. the license path is a degree, the FE exam, years of supervised work, then the PE exam." },
      { say: "Keep a copy of everything in one folder: the report, the plan, the table and your résumé line. In a year you will want it for an application." },
      { say: "Internships help too: a fire protection consulting firm, a fire marshal's office, or a building department. You now have a real project to talk about." },
      {
        note: {
          prompt: "In your own words: your one-minute story, in four sentences: problem, measured, changed, result.",
          example: "I wanted to know if my home could pass my own test. I mapped the exits, tested the alarms and timed a drill. I cleared the hall and added a night light. The drill fell from 120 to 72 seconds.",
        },
      },
      { pause: "Any questions about the project, or about where to go next in this field?" },
      {
        code: {
          title: "Write your résumé line",
          kind: "write",
          prompt: "Write one résumé line of 18 to 45 words about the project. Start with an action verb, say what you did and how, and give a number.",
          starter: "I did a fire drill at home.",
          tests: [
            { name: "18 to 45 words", words: [18, 45] },
            { name: "One or two sentences", sentences: [1, 2] },
            { name: "Starts with an action verb", uses: "^\\s*(Reduced|Cut|Mapped|Designed|Surveyed|Timed|Built|Created|Planned|Improved|Led|Tested)\\b" },
            { name: "Contains a number", uses: "\\d" },
            { name: "No first person", lacks: "\\bI\\b|\\bmy\\b" },
            { name: "No empty phrase", lacks: "responsible for|helped with", flags: "i" },
          ],
          hints: [
            "Begin with a verb such as Reduced, Cut, Mapped or Timed.",
            "Say how: surveying exits, testing alarms, clearing routes.",
            "Put in your real before and after times, or the percent.",
          ],
          solution: "Reduced a household's timed fire drill from 120 to 72 seconds by drawing a scaled escape plan, surveying exits and alarms, and clearing two blocked routes.",
          review: "The professor looks for a strong verb, a specific method, and a number an employer could ask about.",
          after: "That line works. Every part can be backed up in a minute, because you did it.",
        },
      },
    ],
    recap: [
      "A finished project is one page with the result first, then the plan, the table and what is left.",
      "A résumé line is a verb, what you did, how, and a number. A portfolio shows the plan and the table.",
      "Tell the project in four beats in under a minute: problem, measured, changed, result.",
      "Next: NFPA 101 and the building code, SFPE, a fire protection degree, internships, and later the PE license.",
    ],
    words: [
      { term: "one-page report", means: "A single sheet with the result first, the evidence under it and what remains." },
      { term: "portfolio", means: "A collection of your work that you show to an employer or school." },
      { term: "NFPA 101", means: "The Life Safety Code, a standard for egress and fire protection of buildings." },
      { term: "SFPE", means: "The Society of Fire Protection Engineers, the professional body of the field." },
    ],
    homework: {
      deed: "Finish your report, your résumé line and your one-minute story",
      how: "1. Write the one-page report: the result first, then the question, the plan drawing, the review table and what is left to do.\n2. Take out your address, children's names and where people sleep before sharing it with anyone outside the household.\n3. Write your résumé line with a verb, what you did, how, and a number.\n4. Say your one-minute story aloud to a friend or family member, or record it on your phone, and time it.\n5. Put the plan on the fridge, and set a reminder to drill again in six months.",
      link: "https://www.sfpe.org",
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
  {
    ask: "A lecture room has 540 ft² of net floor with chairs only (7 ft² net per person). What is its occupant load, rounded up?",
    replies: ["78", "77", "540", "3,780"],
    right: 0,
    why: "540 ÷ 7 = 77.1, and you round up to 78 people. Dividing by the wrong factor, or multiplying, gives the other numbers.",
  },
  {
    ask: "Detection and alarm take 25 s, pre-movement 75 s, travel 20 s and the queue 40 s. What is RSET by the simple sum?",
    replies: ["75 s", "140 s", "160 s", "200 s"],
    right: 2,
    why: "25 + 75 + 20 + 40 = 160 s. Each part counts, and pre-movement is the largest piece.",
  },
  {
    ask: "A design has ASET = 270 s and RSET = 180 s. What are the margin and the safety factor?",
    replies: ["90 s and 0.67", "90 s and 1.5", "450 s and 1.5", "90 s and 15"],
    right: 1,
    why: "Margin is 270 − 180 = 90 s. The safety factor is ASET ÷ RSET = 270 ÷ 180 = 1.5. Inverting the ratio gives 0.67, which is wrong.",
  },
  {
    ask: "A steel beam carries 23 percent of its cold strength. Using the table from lesson two, about what temperature does it reach failure?",
    replies: ["400 C", "500 C", "600 C", "700 C"],
    right: 3,
    why: "Steel keeps about 23 percent of its strength at 700 C. A lightly loaded beam can get hotter before it fails than a heavily loaded one.",
  },
  {
    ask: "An 8 in by 8 in timber post chars on all four sides at 1.5 in/h for one hour. What is the uncharred section?",
    replies: ["8 by 8 in", "6.5 by 6.5 in", "5 by 5 in", "3.5 by 3.5 in"],
    right: 2,
    why: "Each side loses 1.5 in, so each dimension loses 3 in. 8 − 3 = 5, giving 5 in by 5 in.",
  },
  {
    ask: "To use the stack effect formula with 0 C outside and 20 C inside, which temperatures do you put in?",
    replies: ["273.15 K and 293.15 K", "0 and 20", "32 and 68", "273.15 and 20"],
    right: 0,
    why: "The formula needs absolute temperature, so add 273.15 to each Celsius value. Both must be in kelvin, never mixed.",
  },
  {
    ask: "A pressurized stair door needs 36 lbf to open, against a limit of about 30. What is the right response?",
    replies: [
      "Pass, since the door did open",
      "Raise the pressure further",
      "Remove the door closer",
      "Lower the pressure or add relief, then retest",
    ],
    right: 3,
    why: "Force over the limit means a person may not open the door. Lowering the pressure or adding a relief damper and retesting is the fix. More pressure makes it worse.",
  },
  {
    ask: "On a site walk you find an exit door with a chain and padlock fitted by a tenant. What do you report?",
    replies: [
      "Nothing, it is the tenant's choice",
      "A finding: exit doors must open without a key, tool or special knowledge, so remove it",
      "Only that the chain is rusty",
      "That the chain should be longer",
    ],
    right: 1,
    why: "A locked exit is not an exit when you need it. Say what you saw, what the code requires, and what to do, and tell the owner.",
  },
  {
    ask: "A plumber sealed a pipe through a 1-hour wall with hardware-store foam. What is the correct finding?",
    replies: [
      "It is not a listed system, so replace it with one for that pipe and wall",
      "It passes, since the hole is filled",
      "It passes if the foam is fire-colored",
      "It passes if the pipe is small",
    ],
    right: 0,
    why: "A firestop must be a listed system, tested for that product, that pipe and that wall. Store foam was never tested in that wall, so its performance is unknown.",
  },
  {
    ask: "Your home drill fell from 150 s to 100 s after you cleared a hallway. How do you report it?",
    replies: [
      "50 percent faster, because of a new alarm",
      "33 percent slower",
      "33 percent faster, after one change: clearing the hallway",
      "Fell by 100 s",
    ],
    right: 2,
    why: "(150 − 100) ÷ 150 = 0.33, so 33 percent faster, and the report names the single change that caused it.",
  },
];
