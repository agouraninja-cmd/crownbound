// FPE 302 — Fire Detection & Suppression Systems. Professor Ruth Wojtasik, the
// Burn Room, in the Beacon Hall. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: "fpe302-1",
    title: "Detectors, alarms and notification",
    minutes: 13,
    goals: [
      "Say how smoke, heat and flame detectors sense a fire, and where each belongs",
      "Use the spacing rule to place detectors on a ceiling",
      "Describe the chain from detector to panel to horn, and how loud it must be",
    ],
    steps: [
      {
        say: "Welcome to the systems class. Today is the first half of the job: knowing there is a fire, and telling everyone. Detection comes before suppression.",
        board: {
          title: "FPE 302 · Lesson 1",
          lines: [
            "Sense a product of fire: smoke, heat, light, gas",
            "Place detectors with a spacing rule",
            "Panel, initiating devices, notification",
            "Make the alarm loud enough to wake people",
          ],
        },
      },
      { say: "Hollis, our fire marshal, says most fire deaths come from smoke, not flame. So the goal is simple: sense the fire early and get people moving." },
      { say: "A detector senses something a fire produces: smoke particles, heat, the light of a flame, or a gas such as carbon monoxide." },
      {
        say: "Smoke detectors come in two main kinds. Copy down how each one works and what it likes.",
        board: {
          title: "Two kinds of smoke detector",
          lines: [
            "Ionization: weak radioactive source, current in air",
            "  Smoke disturbs the current. Best: flaming, small particles",
            "Photoelectric: light beam, sensor off to the side",
            "  Smoke scatters light onto the sensor. Best: smoldering",
            "Many alarms combine both, or use heat as well",
          ],
        },
      },
      { say: "Neither is best for every fire. A smoldering couch makes big, slow particles. A burning wastebasket makes small, fast ones. You do not pick the fire." },
      {
        check: {
          ask: "A cigarette smolders in a sofa cushion for an hour before it flames. Which detector would you expect to respond first?",
          replies: ["Ionization, because it is the older design", "Photoelectric, because smolder makes large particles", "A heat detector, because the cushion is hot", "Neither, smolder makes no smoke"],
          right: 1,
          why: "Smoldering makes thick, large smoke particles that scatter light well, so a photoelectric unit usually responds first. A heat detector waits for flames.",
        },
      },
      {
        lab: {
          title: "Smolder and flame, side by side",
          at: 1,
          intro: "Come over to the burn table. Amara has an ionization alarm and a photoelectric alarm in a test box, with a hood to carry the smoke away.",
          steps: [
            {
              do: "Start a smoldering cotton wick on the hot plate",
              see: "Thick, pale smoke rises slowly and no flame appears. Minutes pass. The photoelectric alarm sounds first. The ionization alarm lags or stays quiet.",
            },
            {
              do: "Name the pattern",
              ask: "Why did the photoelectric alarm win the smoldering test?",
              replies: ["It sensed heat before the other one", "Large smoldering particles scatter its light beam", "The ionization unit was broken"],
              right: 1,
              why: "Smolder gives large particles, which scatter light well. Ionization alarms respond better to the tiny particles of a flaming fire.",
            },
            {
              do: "Light a small paper basket instead",
              see: "Flame leaps up and the smoke is thin and fast. The ionization alarm sounds almost at once. The photoelectric alarm follows a bit later.",
            },
            {
              do: "Hang a heat detector rated 135 F over the table",
              see: "It stays silent through the smolder, then clicks only when the hot gas from the basket fire reaches it. It acts long after both smoke alarms did.",
            },
            {
              do: "Decide how to protect a bedroom",
              ask: "A bedroom could have a smolder fire or a flaming fire. What is the sensible choice?",
              replies: ["Ionization only, it is the cheapest", "Heat only, smoke is unreliable", "Smoke detection that responds to both kinds of fire"],
              right: 2,
              why: "You cannot predict the fire. Use photoelectric plus ionization, or a combination alarm. Heat alone is far too slow to give a sleeping person time.",
            },
          ],
          record: "In your own words: which detector senses which fire, and why you need both kinds of response.",
          after: "That is why the standards talk about the fire's behavior, not a favorite gadget.",
        },
      },
      { say: "Heat detectors are slower, but tougher. They go where smoke would cause false alarms: kitchens, garages, boiler rooms, dusty shops." },
      { say: "A fixed-temperature heat detector trips at a set temperature, such as 135 degrees Fahrenheit. A rate-of-rise one trips when the air warms fast." },
      { say: "Flame detectors watch for the ultraviolet or infrared light of a flame. They react fast and suit hangars and fuel areas, but they need a clear view." },
      {
        say: "Now placement. NFPA 72 is the National Fire Alarm and Signaling Code. Its basic spacing rule for smoke detectors is on the board.",
        board: {
          title: "Spacing (smooth flat ceiling)",
          lines: [
            "Listed spacing S: 30 ft for a typical smoke detector",
            "Rule: every point on the ceiling within 0.7 S of one",
            "0.7 × 30 ft = 21 ft",
            "One detector covers about a 30 ft square (half diagonal 21 ft)",
            "Keep detectors a few inches off walls; check the listing",
          ],
        },
      },
      { say: "Why 0.7? The worst point in a square cell is its corner, and the corner is 0.7 of the spacing from the center. It is geometry, not magic." },
      {
        say: "Spacing is only the start. Beams, high ceilings, air vents and sloped roofs all change where smoke goes, and the code has an adjustment for each.",
      },
      {
        check: {
          ask: "A detector has a listed spacing of 30 ft. What is the farthest any ceiling point may be from a detector?",
          replies: ["30 ft", "15 ft", "21 ft", "42 ft"],
          right: 2,
          why: "The rule is 0.7 times the listed spacing: 0.7 × 30 = 21 ft. Thirty feet is the spacing between detectors, not the reach from one.",
        },
      },
      {
        say: "A system is more than detectors. The panel is its brain, and everything on the loop is either an input or an output.",
        board: {
          title: "The chain",
          lines: [
            "Initiating: smoke, heat, pull station, waterflow switch",
            "Control panel: reads inputs, decides, logs, supervises wiring",
            "Notification: horns, speakers, strobes",
            "Output: call the fire department, release doors, fans",
            "A broken wire shows as a trouble signal, not silence",
          ],
        },
      },
      {
        say: "Sprinklers join in here. When a sprinkler flows water, a waterflow switch on the pipe signals the panel, and the building's horns sound.",
      },
      {
        say: "Now notification. An alarm no one hears is no alarm. The loudness rule has a simple form, and the sleeping rooms get extra care.",
        board: {
          title: "Notification basics",
          lines: [
            "Public areas: 15 dB above the average ambient sound",
            "Sleeping rooms: 75 dBA at the pillow, 520 Hz tone",
            "Evacuation tone: temporal-3 (beep beep beep, pause)",
            "Strobes for people who cannot hear the horn",
          ],
        },
      },
      { pause: "Any questions so far? Detector choice and spacing are worth getting straight before we work numbers." },
      {
        solve: {
          title: "How many detectors?",
          prompt: "A storage room is 50 ft long and 20 ft wide with a smooth flat ceiling. Smoke detectors have a listed spacing of 30 ft. Placed along the centerline, what is the fewest number needed so no point is over 21 ft from one?",
          answer: 2,
          unit: "detectors",
          hints: [
            "One detector on the centerline reaches the corners it can: sqrt(dx² + 10²) must stay at or under 21 ft, where 10 ft is half the width.",
            "That gives dx up to about 18.5 ft, so one detector covers about 37 ft of the length. Fifty feet is more than that.",
          ],
          solution: "The room is 20 ft wide, so a centerline detector is 10 ft from each side wall. The farthest allowed point along the length is sqrt(21² − 10²) = 18.5 ft either way, or 37 ft total. 50 ft > 37 ft, so one is not enough. Two at 12.5 ft and 37.5 ft work and are 25 ft apart, inside 30 ft.",
          after: "Two. A simple rule, but you had to check the corners to be sure.",
        },
      },
      {
        solve: {
          title: "Time to alarm",
          prompt: "A fast fire grows as Q = α t² with α = 0.0469 kW/s². Suppose an alarm sounds when the fire reaches 50 kW (a made-up threshold, real alarms depend on the room). How many seconds is that?",
          answer: 32.7,
          tolerance: 0.5,
          unit: "seconds",
          hints: [
            "Solve Q = α t² for t: t = sqrt(Q / α).",
            "t = sqrt(50 / 0.0469) = sqrt(1066).",
          ],
          solution: "t = sqrt(Q / α) = sqrt(50 / 0.0469) = sqrt(1066) = 32.7 s. Real detectors depend on ceiling height, smoke production and airflow, but the fire's growth class still sets how short your time is.",
          after: "About half a minute. Notice how little room there is for a slow alarm.",
        },
      },
      {
        explain: {
          ask: "Explain how a smoke alarm in a hallway sounds a horn in a bedroom, step by step, in your own words.",
          look: ["panel", "detector", "notification", "signal", "horn"],
          model: "The detector senses smoke and sends a signal to the control panel. The panel decides it is an alarm and drives the notification devices, so horns and strobes go off, including in the bedroom.",
        },
      },
      { say: "Next lesson we follow a different signal: the water. Detection tells people. Sprinklers fight the fire while they leave." },
    ],
    recap: [
      "Photoelectric detectors respond better to smolder, ionization to flame. Plan for both. Heat detectors are slower and suit dirty or smoky places.",
      "Place smoke detectors so every ceiling point is within 0.7 of the listed spacing, 21 ft for a 30 ft listing. Obstructions change this.",
      "Inputs go to a panel; outputs include horns and strobes. A sprinkler waterflow switch is an input, and wire faults show as trouble signals.",
      "Alarms must be 15 dB over ambient, and 75 dBA with a 520 Hz tone at the pillow in sleeping rooms.",
    ],
    words: [
      { term: "initiating device", means: "A device that signals a fire: smoke or heat detector, pull station, waterflow switch" },
      { term: "notification appliance", means: "A horn, speaker or strobe that warns the occupants" },
      { term: "photoelectric", means: "A smoke detector that senses light scattered by smoke" },
      { term: "ionization", means: "A smoke detector that senses smoke disturbing a small electric current in air" },
      { term: "rate-of-rise", means: "A heat detector that trips when the air warms quickly" },
      { term: "NFPA 72", means: "The National Fire Alarm and Signaling Code" },
    ],
    homework: {
      deed: "Check every smoke alarm where you live",
      how: "Walk your home or dorm. Is there an alarm in every sleeping room, outside each sleeping area, and on each level? Press each test button. Read the date on the back; alarms should be replaced after 10 years. Write down anything missing.",
      link: "https://www.nfpa.org/education-and-research/home-fire-safety/smoke-alarms",
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: "fpe302-2",
    title: "Sprinkler systems and their hydraulics",
    minutes: 14,
    goals: [
      "Name the four main sprinkler system types and where each is used",
      "Find the flow and pressure at a sprinkler head with Q = K√P",
      "Add friction and elevation to find the pressure a pipe run needs",
    ],
    steps: [
      {
        say: "Sprinklers save more buildings than anything else we study. Today we make them work on paper: how much water, at what pressure, through what pipe.",
        board: {
          title: "FPE 302 · Lesson 2",
          lines: [
            "Four system types",
            "Hazard decides how much water per square foot",
            "Head flow: Q = K √P",
            "Pipe friction and elevation add up to the demand",
          ],
        },
      },
      { say: "A sprinkler head is an outlet held shut by a heat-sensitive link. Heat opens only the heads over the fire. Water waits in the pipes above." },
      {
        say: "How the pipes wait is what separates the system types. Copy the four down.",
        board: {
          title: "Four systems",
          lines: [
            "Wet: pipes full of water. Simplest, most common",
            "Dry: pipes full of air, valve holds water. Unheated spaces",
            "Preaction: needs a detector signal first. Data, museums",
            "Deluge: open heads, valve opens on detection. Extra hazards",
          ],
        },
      },
      { say: "A wet system is fastest and cheapest, but it freezes. So an unheated parking garage uses a dry system: air in the pipes, water behind a valve." },
      {
        check: {
          ask: "A museum wants sprinklers, but a pipe leak would ruin the art. Which system fits best?",
          replies: ["Wet, because it is fastest", "Preaction, which needs a detector signal before water enters", "Dry, because it is the cheapest", "No system, since water damages art"],
          right: 1,
          why: "A preaction system keeps the pipes dry until a detector signals a fire (a double-interlock type also needs a head to open). A broken pipe alone lets no water in.",
        },
      },
      {
        say: "How much water? That depends on the hazard, in gallons per minute for every square foot. This is the design density, applied over a design area.",
        board: {
          title: "Density / area (NFPA 13 design points)",
          lines: [
            "Light hazard: 0.10 gpm/ft² over 1,500 ft²",
            "Ordinary 1: 0.15 over 1,500    Ordinary 2: 0.20 over 1,500",
            "Extra 1: 0.30 over 2,500       Extra 2: 0.40 over 2,500",
            "Max area per head: light 225, ordinary 130, extra 100 ft²",
          ],
        },
      },
      { say: "Light hazard means an office or hotel room. Ordinary means shops and workshops. Extra hazard means flammable liquids or plastics: much more water." },
      {
        say: "Each head must deliver enough to cover its own patch of floor. Its flow follows the square root of the pressure. K is the head's own number.",
        board: {
          title: "Flow from a head",
          lines: [
            "Q = K √P      Q in gpm, P in psi",
            "K = 5.6 for a standard 1/2-inch head",
            "Q = 5.6 √P",
            "Double the pressure: flow rises only 1.41×",
          ],
        },
      },
      {
        say: "Worked example. Ordinary hazard 1, a head covering 12 by 12 feet. Area 144 square feet times 0.15 is 21.6 gpm.",
        board: {
          title: "Pressure at the head",
          lines: [
            "Q = 0.15 × 144 = 21.6 gpm",
            "P = (Q / K)² = (21.6 / 5.6)²",
            "P = 3.857² = 14.9 psi",
            "Check: 5.6 √14.9 = 5.6 × 3.86 = 21.6  ✓",
          ],
        },
      },
      {
        lab: {
          title: "Open a head on the rig",
          at: 2,
          intro: "Come over to the sprinkler rig. Hollis has charged the line, and there are gauges at the heads and a flow meter. Watch them while we open heads.",
          steps: [
            {
              do: "Read the gauge with every head closed",
              see: "The gauge reads 60 psi and the meter reads 0 gpm. This is static pressure: water pushing, nothing moving.",
            },
            {
              do: "Open one head fully",
              see: "The flow meter climbs to about 40 gpm. The gauge dips to about 51 psi. That lower number is the residual pressure while water is flowing.",
            },
            {
              do: "Explain the dip",
              ask: "Why did the pressure drop when the head opened?",
              replies: ["The pipe leaked", "Moving water loses pressure to friction on its way to the head", "The gauge was set wrong"],
              right: 1,
              why: "Flow costs pressure. Friction in the pipe and fittings uses some of the supply pressure, so the gauge reads less while water moves. More flow means more loss.",
            },
            {
              do: "Open a second head on the same branch",
              see: "Total flow rises to about 67 gpm, but each head flows less than before, about 34 gpm. The gauge falls again, to about 36 psi. The two heads share a limited supply.",
            },
            {
              do: "Predict a head at 20 psi",
              ask: "A K = 5.6 head has 20 psi at its inlet. About what flow does it give?",
              replies: ["About 25 gpm", "About 112 gpm", "About 5.6 gpm"],
              right: 0,
              why: "Q = 5.6 √20 = 5.6 × 4.47 = 25 gpm. The square root matters: 112 comes from forgetting it.",
            },
          ],
          record: "In your own words: why does opening more heads lower the pressure at each of them?",
          after: "That is the whole difficulty of sprinkler design: more heads open, less water each, so the supply must be sized for the worst case.",
        },
      },
      {
        say: "Now the pipe. Friction loss is found with the Hazen-Williams formula. Your fluid mechanics class gave you the idea. Here is the sprinkler form.",
        board: {
          title: "Hazen-Williams (pressure per foot)",
          lines: [
            "p = 4.52 Q^1.85 / (C^1.85 d^4.87)   psi per ft",
            "Q in gpm, d = actual inside diameter in inches",
            "C = 120 for steel in a wet system, 100 for dry",
            "2-in Schedule 40: d = 2.067 in",
            "Example: Q = 100 gpm, C = 120: p = 0.094 psi/ft",
          ],
        },
      },
      { say: "Notice the exponent 1.85. Friction loss rises faster than flow: double the flow and the loss nearly quadruples. A small pipe costs a lot of pressure." },
      { say: "Then elevation. Water needs 0.433 psi for every foot it rises, and gains that going down. A head on the roof is harder to feed than one at the floor." },
      {
        check: {
          ask: "Two heads on a branch. The far head has 15 psi. Friction between them is 1 psi. The near head, compared with the far head, flows:",
          replies: ["The same amount, they are the same head", "Less, since it is closer to the supply", "More, since it sees 16 psi", "Nothing, the pipe stops it"],
          right: 2,
          why: "Pressure builds toward the supply: 15 + 1 = 16 psi. At 16 psi it flows 5.6 √16 = 22.4 gpm against 21.7 gpm at 15. Nearer heads flow slightly more.",
        },
      },
      { say: "A real calculation starts at the farthest head and works back toward the supply. At each pipe it adds friction, elevation and each head's flow." },
      { say: "At the end you have a flow and pressure at the base of the riser. That is the demand. The supply must beat it, plus a fire department hose allowance." },
      { pause: "Any questions so far? Before the numbers, make sure the Q = K√P step feels solid." },
      {
        solve: {
          title: "Pressure at a head",
          prompt: "Ordinary hazard 2 needs 0.20 gpm/ft². A K = 5.6 head covers 130 ft². What pressure, in psi, must the head have?",
          answer: 21.6,
          tolerance: 0.2,
          unit: "psi",
          hints: [
            "Flow first: Q = density × area = 0.20 × 130.",
            "Q = 26 gpm. Then P = (Q / K)² = (26 / 5.6)².",
          ],
          solution: "Q = 0.20 × 130 = 26 gpm. P = (Q / K)² = (26 / 5.6)² = 4.643² = 21.6 psi. Check: 5.6 × √21.6 = 5.6 × 4.65 = 26 gpm.",
          after: "Twenty-one point six. A higher hazard needs more pressure at the same head.",
        },
      },
      {
        solve: {
          title: "Friction plus elevation",
          prompt: "A 2.5-inch steel pipe (inside diameter 2.469 in, C = 120) carries 150 gpm for 80 ft and rises 15 ft. Total pressure lost, friction plus elevation, in psi?",
          answer: 13.2,
          tolerance: 0.3,
          unit: "psi",
          hints: [
            "Friction: p = 4.52 × 150^1.85 / (120^1.85 × 2.469^4.87) gives psi per foot. Use a calculator.",
            "About 0.0837 psi/ft × 80 ft = 6.70 psi. Elevation: 15 ft × 0.433 = 6.50 psi.",
          ],
          solution: "p = 4.52 × 150^1.85 / (120^1.85 × 2.469^4.87) = 0.0837 psi/ft. Over 80 ft: 6.70 psi. Elevation: 15 × 0.433 = 6.50 psi. Total = 13.2 psi.",
          after: "Thirteen psi spent just getting water there. Half of it was friction and half was height.",
        },
      },
      {
        note: {
          prompt: "In your own words: the steps for finding the pressure a sprinkler system needs, starting at the remote head.",
          example: "Start at the farthest head, find its pressure from density times area and Q = K√P. Move back toward the supply adding friction and elevation, and each head's flow.",
        },
      },
      { say: "Next lesson: what to do when water is the wrong answer. Oil fires, computer rooms, gas and fine mist." },
    ],
    recap: [
      "Wet, dry, preaction and deluge differ in whether pipes hold water or air and what opens the valve. Choose by freezing, water damage and hazard.",
      "Design density times head area gives the head's flow. Then P = (Q/K)² gives its pressure. A K = 5.6 head needs 14.9 psi for 21.6 gpm.",
      "Friction by Hazen-Williams grows as flow^1.85. Elevation adds 0.433 psi per foot of rise.",
      "Calculate from the remote head back to the supply, then check supply against demand, including hose allowance.",
    ],
    words: [
      { term: "K-factor", means: "A head's constant in Q = K√P, flow in gpm and pressure in psi" },
      { term: "density", means: "Design water flow per square foot of floor, in gpm per ft²" },
      { term: "remote area", means: "The part of the building hardest for the water to reach; the design is calculated for it" },
      { term: "Hazen-Williams", means: "The empirical formula for friction loss of water in pipe" },
      { term: "residual pressure", means: "The pressure that remains while water is flowing" },
      { term: "NFPA 13", means: "The standard for installation of sprinkler systems" },
    ],
    homework: {
      deed: "Find the sprinklers in a building and read one head",
      how: "In a school, store, hotel or apartment lobby, look up at the ceiling and find a sprinkler head. Note the type (pendent or upright), the color of the glass bulb if any, and whether the room is tidy under it. Write down what hazard class the room is likely to be.",
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: "fpe302-3",
    title: "Special hazards: foam, gas and water mist",
    minutes: 14,
    goals: [
      "Match a hazard to a suppressant: foam, clean agent, CO2, water mist or wet chemical",
      "Size foam concentrate and a clean-agent charge with a formula",
      "Explain why gas systems need warnings and delays before they discharge",
    ],
    steps: [
      {
        say: "Water is a great suppressant, and sometimes the wrong one. Floating fuel, electronics, a kitchen fryer, an archive: each needs something else.",
        board: {
          title: "FPE 302 · Lesson 3",
          lines: [
            "Fire classes: A, B, C, D, K",
            "Foam for flammable liquids",
            "Gas: clean agents, inert gas, CO2",
            "Water mist, and a way to choose",
          ],
        },
      },
      {
        say: "First the classes of fire, which tell you what burns. The letters are the U.S. system.",
        board: {
          title: "Classes of fire (U.S.)",
          lines: [
            "A: ordinary solids: wood, paper, cloth",
            "B: flammable liquids and gases",
            "C: energized electrical equipment",
            "D: combustible metals (magnesium, sodium)",
            "K: cooking oils and fats",
          ],
        },
      },
      { say: "Water on a Class B fire is a mistake. Gasoline and heptane are lighter than water. A stream slides under the fuel and the burning layer spreads." },
      {
        lab: {
          title: "Water, foam and gas on a liquid fire",
          at: 1,
          intro: "Come over to the burn table. Amara has a shallow pan of heptane under the hood. We will try three ways to stop it, with Hollis standing by.",
          steps: [
            {
              do: "Light the pan and apply a water stream",
              see: "The burning heptane floats on the water and spreads toward the pan's edge. The flame gets bigger. The fire has been pushed around, not stopped.",
            },
            {
              do: "Explain what happened",
              ask: "Why did water make this fire worse?",
              replies: ["Water is hotter than heptane", "Heptane is lighter than water and floats on it, still burning", "Water feeds the flame with oxygen"],
              right: 1,
              why: "Heptane's density is about 0.68 of water. It floats, so a stream just spreads the burning layer. Water works on solids, not on a liquid that floats.",
            },
            {
              do: "Relight and apply a foam blanket",
              see: "A white layer spreads across the surface. The flame knocks down in seconds, and the vapor stops rising. The foam stays on the fuel and keeps sealing it.",
            },
            {
              do: "Say what the foam does",
              ask: "Which statement best says how the foam stopped the fire?",
              replies: ["It froze the fuel", "It blanketed the surface, blocking vapor and air and cooling it", "It diluted the heptane"],
              right: 1,
              why: "Foam floats on the fuel as a film. It keeps vapor from escaping to the flame, keeps air away, and cools. Fuel and flame are separated.",
            },
            {
              do: "Close the hood and flood it with CO2",
              see: "An oxygen reading on the panel falls from 20.9 percent toward the teens as CO2 fills the box. The flame shrinks and goes out.",
            },
          ],
          record: "In your own words: why is water wrong for a pool of burning liquid, and what does foam do instead?",
          after: "Water only pushed the fire around. Foam sealed the fuel and CO2 starved the flame. Now we size them.",
        },
      },
      {
        say: "Foam is mixed with water at 1, 3 or 6 percent, then expanded with air. Expansion ratio is volume of finished foam over volume of solution.",
        board: {
          title: "Foam facts",
          lines: [
            "Low expansion: under 20:1, wet foam for liquid pools",
            "Medium: 20 to 200:1    High: 200 to 1,000:1",
            "Mixed at 1%, 3% or 6% concentrate in water",
            "AFFF has PFAS; fluorine-free foams are replacing it",
            "Standards: NFPA 11 (foam), NFPA 16 (foam-water sprinklers)",
          ],
        },
      },
      { say: "Foam must go on at a minimum rate for a minimum time, set by the standard. Here we use a round number: 0.10 gpm per square foot of surface." },
      {
        say: "Here is a worked example. A tank 20 feet across holds fuel. How much 3 percent concentrate for 20 minutes at 0.10 gpm per square foot?",
        board: {
          title: "Foam concentrate",
          lines: [
            "Area = π (10)² = 314.2 ft²",
            "Solution flow = 0.10 × 314.2 = 31.4 gpm",
            "Concentrate flow = 3% × 31.4 = 0.94 gpm",
            "For 20 min: 0.94 × 20 = 18.8 gallons",
          ],
        },
      },
      {
        check: {
          ask: "A pool fire of gasoline in an open pan. Which suppressant is the best match?",
          replies: ["A straight stream of water", "A foam blanket on the surface", "A wet-chemical kitchen system", "A dry powder for magnesium"],
          right: 1,
          why: "Foam seals the surface of a flammable liquid. Wet chemical is for cooking oils, and powder for metal fires. Water spreads a floating liquid.",
        },
      },
      { say: "Kitchens use wet chemical: a potassium-based solution that cools the hot oil and turns it to a soapy seal. Metal fires need dry powder, never water." },
      {
        say: "Gas now, for computer rooms, telecom closets and archives. A total flooding system fills the whole room with agent until the flame cannot survive.",
        board: {
          title: "Gaseous agents",
          lines: [
            "Clean agents (NFPA 2001): HFC-227ea, FK-5-1-12",
            "Inert gases: IG-541 (nitrogen, argon, CO2)",
            "CO2 (NFPA 12): strong, but deadly to people",
            "Halon 1301 was phased out; it harmed the ozone layer",
          ],
        },
      },
      { say: "Clean agents leave no residue. They disrupt the flame or, for inert gas, lower the oxygen from 20.9 percent to roughly 12 to 14 percent." },
      { say: "People matter here. CO2 at a fire-stopping concentration can kill. So CO2 systems have a pre-discharge alarm, a delay and lockouts." },
      {
        say: "Quantity of clean agent depends on room volume, the design concentration and the agent's specific vapor volume S, in cubic feet per pound.",
        board: {
          title: "Total flooding weight",
          lines: [
            "W = (V / S) × C / (100 − C)",
            "W: pounds of agent   V: room volume, ft³",
            "C: design concentration, percent by volume",
            "S: specific vapor volume of the agent at room temperature",
            "Example: 1,500 ft³, C = 8, S = 2.2: W = 59 lb",
          ],
        },
      },
      {
        check: {
          ask: "Adding inert gas until it is 40 percent of the room's volume leaves the oxygen at about:",
          replies: ["20.9 percent, it stays the same", "12.5 percent", "40 percent", "6 percent"],
          right: 1,
          why: "The remaining air is 60 percent of the room, so oxygen is 0.60 × 20.9 = 12.5 percent. Flames fail there, and people must leave quickly. That is why a delay and a warning matter.",
        },
      },
      {
        say: "Water mist uses very fine drops, under 200 microns across in the finest class. They evaporate fast, soaking up heat and making steam.",
      },
      { say: "Water becomes steam at about 1,700 times its volume, which helps push air away. Mist suits ships, tunnels and old buildings." },
      { pause: "Any questions so far? Which suppressant goes where is the part to be sure of." },
      {
        solve: {
          title: "Foam concentrate",
          prompt: "A fuel tank is 30 ft across. Foam is applied at 0.10 gpm per ft² of surface for 20 minutes, mixed at 3 percent. How many gallons of foam concentrate are needed?",
          answer: 42.4,
          tolerance: 0.5,
          unit: "gallons",
          hints: [
            "Area of a circle: π × radius². The radius is 15 ft.",
            "Solution flow = 0.10 × 706.9 = 70.7 gpm. Concentrate is 3 percent of it, for 20 minutes.",
          ],
          solution: "Area = π × 15² = 706.9 ft². Solution flow = 0.10 × 706.9 = 70.7 gpm. Concentrate flow = 0.03 × 70.7 = 2.12 gpm. Over 20 min: 42.4 gallons.",
          after: "About forty-two gallons. The water supply is far larger, because the foam is only 3 percent concentrate.",
        },
      },
      {
        solve: {
          title: "A clean-agent charge",
          prompt: "A server room is 2,000 ft³. The design concentration of the clean agent is 7 percent and its specific vapor volume S is 2.2 ft³/lb (close to HFC-227ea at room temperature). Use `W = (V / S) × C / (100 − C)`. How many pounds of agent?",
          answer: 68.4,
          tolerance: 0.7,
          unit: "pounds",
          hints: [
            "First V / S = 2,000 / 2.2 = 909 lb.",
            "Then multiply by C / (100 − C) = 7 / 93 = 0.0753.",
          ],
          solution: "V / S = 2,000 / 2.2 = 909. C / (100 − C) = 7 / 93 = 0.0753. W = 909 × 0.0753 = 68.4 lb. Real designs also add for temperature, altitude and leakage; check NFPA 2001.",
          after: "About 68 pounds of gas for one room, released in seconds. The quantity must be computed, not guessed.",
        },
      },
      {
        solve: {
          title: "Heat to make steam",
          prompt: "How much heat does 1 kg of mist take to go from 20 C to steam at 100 C? Water's specific heat is 4.18 kJ/kg·K and its latent heat of vaporization is 2,260 kJ/kg.",
          answer: 2594,
          tolerance: 5,
          unit: "kJ",
          hints: [
            "Warm it first: 4.18 × (100 − 20) = 334 kJ.",
            "Then boil it: add 2,260 kJ. The boiling dominates.",
          ],
          solution: "Warming: 1 × 4.18 × 80 = 334 kJ. Evaporating: 1 × 2,260 = 2,260 kJ. Total = 2,594 kJ. About 87 percent of it is the evaporation, which is why fine droplets that fully boil are so effective.",
          after: "About 2.6 megajoules a kilogram. That is the mist's real strength.",
        },
      },
      {
        note: {
          prompt: "In your own words: pick a hazard (a fryer, a server room, a fuel tank) and say which suppressant you would use, and why not plain water.",
          example: "A server room: a clean agent, since water ruins electronics and the agent leaves no residue, with a delay so people can leave.",
        },
      },
      { say: "Last lesson: the rulebook. Who writes it, who enforces it, and how a design gets approved." },
    ],
    recap: [
      "Water fits Class A. Foam fits flammable liquids, wet chemical fits cooking oil, powder fits metal, and gas fits electronics and archives.",
      "Foam needs concentrate sized by area × application rate × time × the mix percent. Fluorine-free foams are replacing AFFF.",
      "Clean-agent weight W = (V/S) × C/(100 − C). Inert gas lowers oxygen to roughly 12 to 14 percent. CO2 can kill, so alarms and delays are required.",
      "Water mist works by evaporating: heating a kilogram to steam takes about 2.6 megajoules, and steam displaces oxygen.",
    ],
    words: [
      { term: "Class B", means: "Fires of flammable liquids and gases" },
      { term: "clean agent", means: "A gas that puts out fire and leaves no residue, such as HFC-227ea" },
      { term: "total flooding", means: "Filling a whole enclosed room with agent to put out a fire" },
      { term: "expansion ratio", means: "The volume of finished foam divided by the volume of solution" },
      { term: "water mist", means: "A spray of very fine water droplets that cools by evaporating" },
      { term: "pre-discharge alarm", means: "A warning and delay before a gas system releases, so people can leave" },
    ],
    homework: {
      deed: "Match five real hazards to a suppressant",
      how: "Pick five places you know: a kitchen, a garage, a server closet, a library, a gas station. For each, write the likely fire class, the best suppressant, and one thing that would go wrong with plain water. Check one against the NFPA 10 portable extinguisher guide.",
      link: "https://www.nfpa.org/education-and-research/home-fire-safety/fire-extinguishers",
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: "fpe302-4",
    title: "Codes, standards and design review",
    minutes: 13,
    goals: [
      "Explain how an NFPA standard becomes law and who the authority having jurisdiction is",
      "Read a standard: what 'shall', 'should' and an annex mean",
      "Check a water supply by a hydrant flow test and review a design submittal",
    ],
    steps: [
      {
        say: "You can calculate a good system and still not build it until someone approves it. This lesson is about the rulebook and the person who holds it.",
        board: {
          title: "FPE 302 · Lesson 4",
          lines: [
            "Codes say when a system is required",
            "Standards say how to design it",
            "The authority having jurisdiction decides",
            "Review: supply, drawings, calculations, tests",
          ],
        },
      },
      {
        say: "Two kinds of document matter. Copy down the difference, because people mix them up.",
        board: {
          title: "Code versus standard",
          lines: [
            "Code (IBC, IFC): WHEN a system is required, for which use",
            "Standard (NFPA 13, 72): HOW to design, install and test it",
            "A code refers to the standards it needs",
            "A standard has force only where a code or law adopts it",
          ],
        },
      },
      { say: "NFPA is a nonprofit that writes standards by committee, often revised every three years. The International Code Council writes the building codes." },
      { say: "Neither is law by itself. A state or city adopts a code, often a set edition, with local changes. Always ask which edition your place uses." },
      { say: "Whoever enforces the adopted code is the authority having jurisdiction, the AHJ: a fire marshal, a building official, sometimes an insurer." },
      {
        check: {
          ask: "NFPA publishes a new edition of NFPA 13. Is it automatically required on your next project?",
          replies: ["Yes, the newest edition applies everywhere", "No, only the edition your jurisdiction has adopted applies", "Yes, but only for sprinklers", "No, since NFPA standards never apply"],
          right: 1,
          why: "A standard binds only through adoption. The AHJ's adopted edition, with any local amendments, is the rule on the project, even if a newer one exists.",
        },
      },
      {
        say: "Now how to read one. In an NFPA document, 'shall' is a requirement. 'Should' is advice.",
        board: {
          title: "Reading a standard",
          lines: [
            "shall: mandatory",
            "should: recommended, not required",
            "Annex: informational, explains but does not require",
            "Definitions chapter: words mean what it says",
            "Exceptions follow the rule they modify",
          ],
        },
      },
      {
        say: "People miss the definitions chapter. A word like 'sprinklered' or 'remote area' has a meaning in the standard that may not be the one in your head.",
      },
      {
        say: "Now to the water supply. A sprinkler system needs to know what the street main can deliver. We find out with a hydrant flow test.",
        board: {
          title: "Hydrant flow test",
          lines: [
            "Static: pressure at a hydrant, nothing flowing",
            "Residual: pressure at the same hydrant while another flows",
            "Flow: gpm out of the flowing hydrant",
            "Q at 20 psi = Q_test × ((Ps − 20) / (Ps − Pr))^0.54",
            "Example: Ps 80, Pr 60, Q 1,000: 1,000 × 3^0.54 = 1,810 gpm",
          ],
        },
      },
      { say: "Why 20 psi? A fire pumper needs it left on the main, so the main never nears vacuum. The exponent 0.54 is the inverse of 1.85." },
      {
        check: {
          ask: "Test A: static 70 psi, residual 60 psi at 1,200 gpm. Test B: static 70, residual 30 at the same flow. Which main is stronger?",
          replies: ["B, since it dropped more", "A, since it lost less pressure for the same flow", "They are equal, the static is the same", "B, because a lower residual shows more water in reserve"],
          right: 1,
          why: "Losing 10 psi while flowing 1,200 gpm means plenty in reserve. Losing 40 psi at the same flow means a weak main, with little left at higher flows.",
        },
      },
      {
        lab: {
          title: "Review a sprinkler submittal",
          at: 0,
          intro: "Come to the demonstration table. Hollis has a submittal on it: drawings, calculations and a test report. You are the reviewer for the AHJ.",
          steps: [
            {
              do: "Open the water supply sheet",
              see: "It shows a flow test dated four years ago on a street that has since had a large new building built on it.",
            },
            {
              do: "Decide what to do about the test",
              ask: "What is your comment?",
              replies: ["Accept it, tests never change", "Ask for a new test, since the supply may have changed", "Reject the whole job"],
              right: 1,
              why: "Mains change with new demand. Most AHJs want a recent test, often within a year. A comment asking for a new one is routine and fair.",
            },
            {
              do: "Check the hydraulic calculation",
              see: "The sheet shows a density of 0.10 gpm/ft² over 1,500 ft² for a room the drawings label a workshop with stored plastic pallets.",
            },
            {
              do: "Check the hazard class",
              ask: "What is wrong with the design basis?",
              replies: ["Nothing, light hazard is fine", "A workshop with plastic storage is ordinary or extra hazard, which needs more water", "The area should be smaller"],
              right: 1,
              why: "Light hazard is for offices and the like. Plastic pallets and a workshop push the occupancy to ordinary or extra hazard, with a higher density.",
            },
            {
              do: "Look at the acceptance test line",
              see: "It lists a hydrostatic test at 200 psi held for 2 hours with no leaks, signed by the contractor. That is the standard's usual test.",
            },
          ],
          record: "In your own words: three things you would check first in a sprinkler submittal.",
          after: "Good review is mostly asking whether the assumptions match the building. Arithmetic errors are the easy part.",
        },
      },
      { say: "A submittal usually has four parts: shop drawings, hydraulic calculations, manufacturer data sheets, and the water supply information." },
      { say: "After install, the system is tested before approval. Then it needs inspection and maintenance for life under NFPA 25. Unserviced systems fail." },
      {
        say: "The systems must also talk to each other. Sprinkler flow starts the alarm, which may release door holders or start a smoke fan. Check those links.",
      },
      { pause: "Any questions before the last calculation? This is the lesson where the paperwork meets the physics." },
      {
        solve: {
          title: "Flow available at 20 psi",
          prompt: "A hydrant test gives static 80 psi, and residual 60 psi at a flow of 1,000 gpm. Use `Q = Q_test × ((Ps − 20)/(Ps − Pr))^0.54`. What flow is available at 20 psi residual?",
          answer: 1810,
          tolerance: 15,
          unit: "gpm",
          hints: [
            "Ps − 20 = 60 and Ps − Pr = 20. The ratio is 3.",
            "3^0.54 = 1.81. Multiply by 1,000.",
          ],
          solution: "(Ps − 20) / (Ps − Pr) = (80 − 20) / (80 − 60) = 60 / 20 = 3. Q = 1,000 × 3^0.54 = 1,000 × 1.81 = 1,810 gpm available at 20 psi residual. Compare that with the system demand plus hose allowance.",
          after: "About 1,800 gpm. If your system plus hose allowance asks for 700, you pass with room to spare.",
        },
      },
      {
        explain: {
          ask: "Explain who decides whether your sprinkler design is acceptable, and what documents they ask for.",
          look: ["AHJ", "adopted", "calculations", "drawings", "test"],
          model: "The authority having jurisdiction decides, using the codes and standards the jurisdiction has adopted. They review shop drawings, hydraulic calculations, data sheets and the water supply, then witness the tests.",
        },
      },
      { say: "That is the end of the class. You can now detect, suppress and defend a design. Next in this series: how people leave a building safely." },
    ],
    recap: [
      "Codes say when a system is needed; standards say how to design it. A standard has force only where a jurisdiction adopts it, in its adopted edition.",
      "In NFPA documents 'shall' is mandatory, 'should' is advice, and annexes are informational. Read the definitions chapter.",
      "A hydrant flow test gives static, residual and flow. Use Q at 20 psi = Q × ((Ps − 20)/(Ps − Pr))^0.54 to compare it with demand.",
      "A good review checks that the design basis fits the building, the supply is recent and tests are done. NFPA 25 then governs upkeep.",
    ],
    words: [
      { term: "AHJ", means: "Authority having jurisdiction: the official who enforces the adopted codes" },
      { term: "adopted edition", means: "The version of a code or standard a jurisdiction has made law" },
      { term: "submittal", means: "The package of drawings, calculations and data sent for approval" },
      { term: "static pressure", means: "Pressure in a main with no flow" },
      { term: "hydrostatic test", means: "Filling the pipe and holding it at high pressure to prove it does not leak" },
      { term: "NFPA 25", means: "The standard for inspecting, testing and maintaining water-based systems" },
    ],
    homework: {
      deed: "Find which fire code your city or state has adopted",
      how: "Search for your state or city's adopted fire code and building code. Write down the code name, edition year and one local amendment if you find one. Then find the contact page for your fire marshal or building department.",
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: "fpe302-5",
    title: "Laying out detectors and timing the alarm",
    minutes: 12,
    goals: [
      "Lay out detectors in an even grid and prove every ceiling point is covered",
      "Spot the layout mistakes an inspector finds first",
      "Compare time to alarm with time to escape for a growing fire",
    ],
    steps: [
      {
        say: "Welcome to unit two. No new theory today. You already have the spacing rule, so we make it a habit, and then we put a clock on it.",
        board: {
          title: "FPE 302 · Lesson 5",
          lines: [
            "Lay out a grid and check the corners",
            "The mistakes inspectors find first",
            "The race: time to alarm against time to escape",
            "Check your own work before anyone else does",
          ],
        },
      },
      { say: "Remember the rule from lesson one. Every ceiling point must be within 0.7 times the listed spacing of a detector. For 30 ft spacing, that is 21 ft." },
      {
        say: "To check a layout, imagine the room cut into equal cells with a detector in the middle of each. The worst point in a cell is its corner.",
        board: {
          title: "Grid layout rule",
          lines: [
            "Each point within 0.7 × S of a detector (21 ft for S = 30)",
            "Detectors no more than S apart (30 ft)",
            "Cell a × b, detector at center: reach = √((a/2)² + (b/2)²)",
            "Reach must be 21 ft or less",
            "Try the fewest detectors first, then add one at a time",
          ],
        },
      },
      {
        say: "Worked example. A room is 40 ft long and 20 ft wide. Start with one detector in the middle, then add until the corners are safe.",
        board: {
          title: "Worked: 40 ft × 20 ft room",
          lines: [
            "One detector: √(20² + 10²) = 22.4 ft. Over 21. Fails.",
            "Two, cells 20 × 20: √(10² + 10²) = 14.1 ft. Passes.",
            "Spacing between the two: 20 ft, under 30 ft. Passes.",
            "Answer: 2 detectors, centered at 10 ft and 30 ft.",
          ],
        },
      },
      { say: "Notice what failed. One detector missed by only 1.4 ft, and that still counts as a failure. The rule is a limit, not a suggestion." },
      {
        check: {
          ask: "A 36 ft by 20 ft storage room has one smoke detector at its center. Listed spacing is 30 ft. Does it meet the 0.7 S rule?",
          replies: ["No, the room is longer than 30 ft", "Yes, the farthest corner is 20.6 ft away", "No, the farthest corner is 25 ft away", "Yes, a single detector covers 900 ft²"],
          right: 1,
          why: "The corner is √(18² + 10²) = 20.6 ft, under 21 ft. The room's length alone does not decide it. Only the farthest point does.",
        },
      },
      {
        say: "Now the mistakes. A perfect grid can still fail on site. These are the ones inspectors write up most often.",
        board: {
          title: "Layout mistakes inspectors find",
          lines: [
            "Detector against a wall or in the corner's dead air space",
            "Detector in the stream of a supply air diffuser",
            "Smoke detector over a stove or in a steamy bathroom",
            "No detector in a room behind a full-height wall",
            "Dust cover still on a detector after construction",
          ],
        },
      },
      { say: "Dead air matters: smoke does not flow into a wall-ceiling corner, so detectors stay a few inches out. A supply diffuser blows smoke past the sensor." },
      {
        check: {
          ask: "Nuisance alarms keep sounding from a smoke detector 3 ft from a cooking range. What is the best fix?",
          replies: ["Remove its battery to stop the noise", "Cover it with tape while cooking", "Swap it for a louder horn", "Move it away from the range, or use a heat detector there"],
          right: 3,
          why: "Cooking smoke is a known false-alarm source, so the answer is the right device in the right place. Disabling or covering a detector leaves people unprotected.",
        },
      },
      {
        say: "Now the clock. Fire protection engineers compare two times. One is how long the building stays safe. The other is how long people need to get out.",
        board: {
          title: "The race: ASET against RSET",
          lines: [
            "ASET: time until conditions become unsafe to occupants",
            "RSET: detect + alarm + pre-movement + travel",
            "Pre-movement: the pause before people start to leave",
            "Safe design: ASET is longer than RSET, with a margin",
          ],
        },
      },
      { say: "Pre-movement is the surprise. People finish a call, look around or wait to see what others do. In drills it is often the biggest term." },
      {
        say: "To find time to alarm, we model the fire as a t-squared fire. The heat release rate grows with the square of time, and the growth class sets how fast.",
        board: {
          title: "t² fires: Q = α t²  (kW)",
          lines: [
            "Slow α = 0.00293    Medium α = 0.01172",
            "Fast α = 0.0469    Ultrafast α = 0.1876   (kW/s²)",
            "Time to reach a given Q: t = √(Q / α)",
            "Medium fire to 50 kW: √(50 / 0.01172) = 65 s",
            "50 kW is a made-up alarm threshold, as in lesson 1",
          ],
        },
      },
      { say: "Compare lesson one: a fast fire hit 50 kilowatts in 33 seconds. Medium takes 65. Ultrafast, like burning foam furniture, takes about 16." },
      {
        check: {
          ask: "RSET: 40 s to alarm, 60 s of pre-movement and 20 s of travel. ASET is 100 s. What is the verdict?",
          replies: ["Safe: 100 s is more than the 60 s of pre-movement", "Safe: the alarm time is the biggest term", "Unsafe: RSET is 120 s, which is 20 s over ASET", "Unsafe: ASET should always be 300 s"],
          right: 2,
          why: "RSET is 40 + 60 + 20 = 120 s, longer than the 100 s ASET. People would still be inside when conditions turn unsafe. Shorten RSET or lengthen ASET.",
        },
      },
      { pause: "Any questions so far? Corners, dead air and the two clocks are the three things to be sure of before we work numbers." },
      {
        solve: {
          title: "A 60 ft by 40 ft office",
          prompt: "A 60 ft by 40 ft office has a smooth flat ceiling. Detectors are listed at 30 ft spacing. Use an even grid of equal cells with a detector at the center of each. What is the fewest detectors that meets the 0.7 S rule and keeps neighbors within 30 ft?",
          answer: 4,
          unit: "detectors",
          hints: [
            "Test each grid in turn with reach = √((a/2)² + (b/2)²), where a and b are the cell sides.",
            "Two detectors across the length make cells 30 × 40: reach 25 ft. Three in a row make cells 20 × 40: reach 22.4 ft. Both are over 21 ft.",
          ],
          solution: "Two in a row (cells 30 × 40): √(15² + 20²) = 25 ft, fails. Three in a row (cells 20 × 40): √(10² + 20²) = 22.4 ft, fails. A 2 × 2 grid has cells 30 × 20: √(15² + 10²) = 18.0 ft, passes, and neighbors are 30 and 20 ft apart. Answer: 4.",
          after: "Four. Notice that three looked tempting and failed by just over a foot.",
        },
      },
      {
        solve: {
          title: "Over by how much?",
          prompt: "In a hotel corridor fire the alarm sounds at 40 s. Guests take 90 s to start moving. The farthest guest walks 150 ft at 3 ft/s. ASET is 150 s. By how many seconds does RSET go over ASET?",
          answer: 30,
          unit: "seconds",
          hints: [
            "Travel time is distance divided by speed: 150 ÷ 3.",
            "RSET = 40 + 90 + 50 = 180 s. Compare it with ASET.",
          ],
          solution: "Travel = 150 / 3 = 50 s. RSET = 40 + 90 + 50 = 180 s. ASET is 150 s, so RSET is 30 s over. Faster alarm, shorter pre-movement (a voice message helps), or a closer exit would each cut it.",
          after: "Thirty seconds short. In a real design you would fix that before the building opens.",
        },
      },
      {
        explain: {
          ask: "In your own words, why do we check detector coverage by the farthest point from a detector, not by counting detectors per room?",
          look: ["farthest", "corner", "distance", "coverage", "0.7"],
          model: "A room can have plenty of detectors and still leave one far corner uncovered. The rule limits how far smoke has to travel to reach a detector, so we check the worst point, usually a corner.",
        },
      },
      { say: "Good. Next lesson we do the same for sprinklers: start at the farthest head and work back to the supply, with the slips to watch for." },
    ],
    recap: [
      "Check a grid by its corners: reach = √((a/2)² + (b/2)²) must be 21 ft or less for 30 ft spacing, and neighbors must be within 30 ft.",
      "Inspectors find dead-air placement, supply diffusers, detectors over stoves, rooms with no detector and dust covers left on.",
      "ASET is how long the space stays safe; RSET is detection plus alarm plus pre-movement plus travel. Design so ASET is longer.",
      "For a t² fire, time to a given heat release is t = √(Q / α), and the growth class sets how little time you have.",
    ],
    words: [
      { term: "ASET", means: "Available safe egress time: how long conditions stay survivable" },
      { term: "RSET", means: "Required safe egress time: how long people need to get out" },
      { term: "pre-movement time", means: "The delay before people start to leave after an alarm" },
      { term: "t² fire", means: "A fire model where heat release grows with the square of time" },
      { term: "reach", means: "The farthest a ceiling point can be from its detector" },
      { term: "growth class", means: "Slow, medium, fast or ultrafast: how quickly a fire grows" },
    ],
    homework: {
      deed: "Sketch a detector layout for one room and check its corners",
      how: "1. Measure the length and width of a room at home, or a hall, with a tape or a phone measuring app. 2. Sketch it on paper with the sizes. 3. For ceiling detectors with 30 ft spacing, find the fewest in an even grid, and write the reach number for each grid you tried. 4. Homes follow household alarm rules (inside each sleeping room, outside sleeping areas, on each level), so mark where your real alarms are too. 5. Photograph your sketch.",
      link: "https://www.nfpa.org/education-and-research/home-fire-safety/smoke-alarms",
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: "fpe302-6",
    title: "Branch line hydraulics, remote head first",
    minutes: 14,
    goals: [
      "Work a branch line from the remote head back toward the supply",
      "Add friction, elevation and each head's flow in the right order",
      "Catch the usual slips by checking that your numbers make sense",
    ],
    steps: [
      {
        say: "Today you do what sprinkler designers do all day: a hydraulic calculation. We use two heads, because the method does not change as it grows.",
        board: {
          title: "FPE 302 · Lesson 6",
          lines: [
            "Start at the remote head",
            "Add friction, elevation, then the next head",
            "Check the numbers for sense",
            "Work two branches yourself",
          ],
        },
      },
      { say: "A real job has dozens of heads, so designers use software such as HydraCALC or AutoSPRINK. A reviewer still checks the first few lines by hand." },
      { say: "Why start at the far end? Because that is the only head whose needs you know. Density times area gives its flow, and its flow gives its pressure." },
      {
        say: "Here is the order of work. Follow it every time, and the arithmetic stays tidy.",
        board: {
          title: "Method, in order",
          lines: [
            "1. Remote head: Q = density × area, then P = (Q / K)²",
            "2. Friction to the next point: p × pipe length",
            "3. Elevation: 0.433 psi per foot of rise (add going up)",
            "4. Next head: Q = K √P. Add its flow to the pipe's flow",
            "5. Repeat until you reach the cross main",
          ],
        },
      },
      { say: "Worked example. The remote head covers 144 ft² at 0.15 gpm per ft², so it flows 21.6 gpm at 14.9 psi. A second head is 12 ft away on 1-inch pipe." },
      {
        say: "Friction for 21.6 gpm in 1-inch Schedule 40 pipe, inside diameter 1.049 in, C = 120, is 0.150 psi per foot. Twelve feet loses 1.80 psi.",
        board: {
          title: "Worked: two heads",
          lines: [
            "Head 1: 21.6 gpm at 14.9 psi",
            "Friction: 0.150 psi/ft × 12 ft = 1.8 psi",
            "Head 2: 14.9 + 1.8 = 16.7 psi, so Q = 5.6 √16.7 = 22.9 gpm",
            "Next pipe carries 21.6 + 22.9 = 44.5 gpm (1¼ in, 10 ft)",
            "Loss 1.5 psi, so 18.2 psi at the cross main",
          ],
        },
      },
      { say: "Watch the units. Flow is in gpm, pressure in psi, length in feet and diameter in inches. A mixed unit is slip number one." },
      { say: "See the pattern. Each head nearer the supply sees a little more pressure, so it flows a little more than the one before. The pipe carries the sum." },
      {
        check: {
          ask: "Two heads flow on a branch. The pipe just upstream of the second head carries what flow?",
          replies: ["Only the second head's flow", "Only the remote head's flow", "Both heads' flows added together", "The average of the two"],
          right: 2,
          why: "Water for every head beyond that point passes through the pipe. Flows add as you work toward the supply, and so friction grows.",
        },
      },
      {
        say: "Now the slips. Every one of these has appeared in a real review letter.",
        board: {
          title: "Common slips",
          lines: [
            "Nominal size used for diameter. Use the true inside diameter",
            "Upstream flow forgotten: the pipe carries every head beyond it",
            "Elevation added when it should be subtracted, or the reverse",
            "Pipe length in the wrong unit, or a fitting's length left out",
            "C = 120 used for a dry system, where the book says 100",
          ],
        },
      },
      { say: "A good habit: after each step, ask if it makes sense. Pressure rises toward the supply, and a nearer head flows at least as much as a farther one." },
      {
        check: {
          ask: "A hand calculation has the near head flowing 20 gpm and the remote head 21.6 gpm. Both are K = 5.6, on one level. What does that tell you?",
          replies: ["It is fine, a closer head flows less", "The calculation has an error: the near head sees more pressure", "The near head must have a smaller K", "Friction has gone negative on purpose"],
          right: 1,
          why: "The near head sees the remote head's pressure plus friction, so it must flow more. A reverse result is a sure sign of a slip: check the arithmetic.",
        },
      },
      { say: "Now see it in water. The rig has two heads on one branch, so you can set the arithmetic against the gauges." },
      {
        lab: {
          title: "Two heads, one branch",
          at: 2,
          intro: "Come back to the sprinkler rig. Hollis has two heads on one branch, a gauge at each, and a flow meter. Let's see if the method matches the water.",
          steps: [
            {
              do: "Open the remote head only",
              see: "The gauge at the remote head reads 15 psi and the meter reads 21.7 gpm. That is Q = 5.6 √15, as the formula says.",
            },
            {
              do: "Open the near head as well",
              see: "The remote head's gauge falls to about 13 psi, and its flow slips to about 20 gpm. The near head runs a little stronger, and the pipe carries both.",
            },
            {
              do: "Read the remote head's new flow",
              ask: "At 13 psi, about what flow should a K = 5.6 head give?",
              replies: ["About 20 gpm", "About 25 gpm", "About 13 gpm"],
              right: 0,
              why: "Q = 5.6 √13 = 5.6 × 3.61 = 20.2 gpm. Opening more heads drops pressure everywhere, so each flows a little less.",
            },
            {
              do: "Swap the branch for pipe one size smaller",
              see: "With both heads open the remote gauge falls to about 9 psi, and its flow drops below 17 gpm. It no longer covers its area.",
            },
            {
              do: "Choose a fix",
              ask: "What would restore the remote head's flow?",
              replies: ["Larger pipe or more supply pressure", "A third head on the branch", "A head with a smaller K"],
              right: 0,
              why: "Less friction or more pressure at the start puts more at the far head. An extra head only takes more water, and a smaller K cuts flow.",
            },
          ],
          record: "In your own words: what happens to the remote head as more heads open, and why the calculation starts there.",
          after: "That is why designers prove the farthest head first. If it passes, the nearer ones will.",
        },
      },
      {
        check: {
          ask: "A designer used 1.0 in for a 1-in Schedule 40 pipe, whose true inside diameter is 1.049 in. The loss per foot comes out:",
          replies: ["About 26 percent too low, which is unsafe", "Exactly right, nominal is close enough", "About 5 percent too low", "About 26 percent too high, which is wrong but errs safe"],
          right: 3,
          why: "Loss goes as d to the power 4.87, and 1.049^4.87 is about 1.26. A smaller diameter overstates friction. It errs on the safe side, but a review will still reject it.",
        },
      },
      { pause: "Any questions so far? The order of steps and the sense checks are what to hold on to." },
      {
        solve: {
          title: "Second head's flow",
          prompt: "The remote head runs at 15 psi, K = 5.6. Friction in the pipe to the next head is 2.0 psi, and both heads are at the same height. What flow does the second head give?",
          answer: 23.1,
          tolerance: 0.2,
          unit: "gpm",
          hints: [
            "The second head sees the remote head's pressure plus the friction.",
            "P = 15 + 2.0 = 17 psi. Then Q = 5.6 √17.",
          ],
          solution: "P2 = 15 + 2.0 = 17 psi. Q2 = 5.6 × √17 = 5.6 × 4.123 = 23.1 gpm. A little more than the remote head's 21.7 gpm, as expected.",
          after: "23.1. It flows more than the remote head, which is the sense check passing.",
        },
      },
      {
        solve: {
          title: "Pressure at the cross main",
          prompt: "A remote head must flow 20 gpm. K = 5.6. Friction in the pipe to the cross main is 1.4 psi, and the head is 8 ft above the main. What pressure is needed at the cross main?",
          answer: 17.6,
          tolerance: 0.2,
          unit: "psi",
          hints: [
            "First the head: P = (Q / K)² = (20 / 5.6)².",
            "Water climbs 8 ft, so add 8 × 0.433 psi, plus the friction.",
          ],
          solution: "Head: (20 / 5.6)² = 12.76 psi. Elevation: 8 × 0.433 = 3.46 psi. Friction: 1.4 psi. Total at the main = 12.76 + 3.46 + 1.4 = 17.6 psi.",
          after: "17.6 psi. Elevation added up, because the water must climb to the head.",
        },
      },
      {
        note: {
          prompt: "Write the five steps of the hydraulic method in your notebook, in your own words, with one slip you would watch for.",
          example: "Start at the far head, find its flow and pressure, add friction and rise, find the next head's flow, add the flows, repeat. I would watch for forgetting the upstream flow.",
        },
      },
      { say: "Both solves used the same habit: head first, then friction, then elevation. Design software does exactly that, thousands of times over." },
      { say: "Next lesson we close the loop: does the water supply cover what you just calculated, once the fire department's hoses are added?" },
    ],
    recap: [
      "Work from the remote head: density × area gives flow, P = (Q/K)² gives pressure, and each step toward the supply adds friction and elevation.",
      "Pipe carries the sum of every head beyond it; each nearer head sees more pressure, so it flows a little more.",
      "Add 0.433 psi per foot of rise. Use the true inside diameter, since loss goes as d^4.87.",
      "Sense-check as you go: pressure rises toward the supply, and a nearer head never flows less than a farther one on the same level.",
    ],
    words: [
      { term: "remote head", means: "The sprinkler farthest, hydraulically, from the water supply" },
      { term: "branch line", means: "A pipe that carries water to a row of sprinkler heads" },
      { term: "cross main", means: "The pipe that feeds several branch lines" },
      { term: "K-factor", means: "A head's own number in Q = K √P" },
      { term: "Hazen-Williams", means: "The formula for friction loss in sprinkler pipe" },
    ],
    homework: {
      deed: "Build a two-head hydraulics sheet in a spreadsheet",
      how: "1. In Excel or Google Sheets make columns: node, flow (gpm), pressure (psi), pipe length (ft), inside diameter (in), loss (psi). 2. Enter the remote head at 21.6 gpm, K = 5.6, and compute its pressure with a formula. 3. Add a second head on 12 ft of 1.049 in pipe, using p = 4.52 Q^1.85 / (120^1.85 d^4.87). 4. Change the pipe diameter and watch the cross-main pressure move. 5. Write two sentences on what you saw, and save the file.",
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: "fpe302-7",
    title: "Demand against supply, and the hose allowance",
    minutes: 14,
    goals: [
      "Find the water supply pressure available at a given flow",
      "Add the hose stream allowance to the sprinkler demand",
      "Judge pass or fail, and say how large the margin is",
    ],
    steps: [
      {
        say: "You have a demand: the flow and pressure your sprinklers need. Now we ask if the city's water can give it. This check decides if a system works.",
        board: {
          title: "FPE 302 · Lesson 7",
          lines: [
            "Demand: what the system needs at the base of the riser",
            "Supply: what the water source can give",
            "Hose allowance: water for firefighters, added on top",
            "Pass when supply is above demand, with margin",
          ],
        },
      },
      { say: "Remember the hydrant test from lesson four? It gave a static pressure, a residual pressure and a flow. From those we can draw the supply curve." },
      {
        say: "Water mains lose pressure by friction too, so the curve uses the same 1.85 power as pipe. The more you draw, the lower the pressure left.",
        board: {
          title: "The supply curve",
          lines: [
            "P = Ps − (Ps − Pr) × (Q / Qt)^1.85",
            "Test: static 80 psi, residual 60 psi at 1,000 gpm",
            "At 1,000 gpm: 80 − 20 × 1 = 60 psi",
            "At 1,500 gpm: 80 − 20 × 1.5^1.85 = 80 − 42 = 38 psi",
            "At zero flow: 80 psi, the static",
          ],
        },
      },
      { say: "The curve falls faster as the flow rises. A main that looks strong at 500 gpm can be weak at 1,500. That is why we compare at the design flow." },
      { say: "Notice the curve needs only two readings, static and residual at one flow. That is why the test records both." },
      {
        say: "Firefighters will connect to the same water. So the code adds a hose stream allowance on top of what the sprinklers use.",
        board: {
          title: "Hose stream allowance (NFPA 13)",
          lines: [
            "Light hazard: 100 gpm",
            "Ordinary hazard: 250 gpm",
            "Extra hazard: 500 gpm",
            "These are combined inside and outside hose",
            "Total demand flow = sprinklers + hose",
          ],
        },
      },
      {
        say: "Worked example. Ordinary hazard. The sprinklers need 600 gpm at 55 psi at the riser base. Add 250 for hose, and the supply must deliver 850.",
        board: {
          title: "Worked: ordinary hazard",
          lines: [
            "Total flow = 600 + 250 = 850 gpm",
            "Supply at 850: 80 − 20 × (0.85)^1.85 = 80 − 14.8 = 65.2 psi",
            "Demand pressure: 55 psi",
            "Margin: 65.2 − 55 = 10.2 psi. Pass.",
          ],
        },
      },
      { say: "Look at what we did. The demand pressure is 55 psi, but we check at 850 gpm, not 600. The hose water weakens the supply where it matters." },
      {
        check: {
          ask: "The supply gives 48 psi at the total demand flow. The demand needs 50 psi. What is the verdict?",
          replies: ["It fails, the supply is 2 psi short", "It passes, 48 is close enough", "It passes, because the static pressure is higher", "It fails only if the building is tall"],
          right: 0,
          why: "Supply must meet or beat demand at the same flow. Two psi short is a fail, however small. The fix is a larger main, a pump or a lighter demand.",
        },
      },
      {
        say: "When supply is short you have options. A pump adds pressure, a tank stores water on site, and larger pipe or a smaller design area cuts the demand.",
      },
      {
        say: "Pumps have rules of their own. A fire pump is rated at a flow and pressure, and the standard keeps its curve from collapsing at high flow.",
        board: {
          title: "Fire pump (NFPA 20)",
          lines: [
            "Rated: for example 750 gpm at 100 psi",
            "At 150% of rated flow it must still give 65% of rated pressure",
            "Needs reliable power: utility, generator or diesel",
            "Flow tested every year under NFPA 25",
          ],
        },
      },
      {
        check: {
          ask: "A fire pump is rated 750 gpm at 100 psi. What is the least pressure it may give at 1,125 gpm?",
          replies: ["100 psi", "75 psi", "50 psi", "65 psi"],
          right: 3,
          why: "1,125 gpm is 150 percent of rated flow, and the standard requires at least 65 percent of rated pressure there: 0.65 × 100 = 65 psi.",
        },
      },
      { say: "One more habit. Reviewers like a cushion, because mains age and neighbors build. Many want about 10 percent, or 5 to 10 psi. Ask your AHJ." },
      {
        lab: {
          title: "Plot supply and demand",
          at: 0,
          intro: "Come to the demonstration table. Hollis has pinned a graph of pressure against flow, with the supply curve drawn through the test point.",
          steps: [
            {
              do: "Find the test point on the curve",
              see: "The curve passes through 60 psi at 1,000 gpm, the residual from the hydrant test. It starts at 80 psi at zero flow.",
            },
            {
              do: "Plot the demand: 850 gpm at 55 psi",
              see: "The mark lands below the curve. At 850 gpm the curve reads about 65 psi, so there is room to spare.",
            },
            {
              do: "Read what the picture says",
              ask: "A demand point below the supply curve means:",
              replies: ["The supply can meet it, with the gap as margin", "The supply cannot meet it", "The pipe is too small"],
              right: 0,
              why: "Anywhere under the curve is a pressure the main can still provide at that flow. The gap between the point and the curve is your margin.",
            },
            {
              do: "Move the demand to 1,300 gpm at 55 psi",
              see: "Now the curve has sagged to about 47 psi at that flow, below your 55 psi mark. The point sits above it.",
            },
            {
              do: "Pick the remedy",
              ask: "Which change could bring the point back under the curve?",
              replies: ["A fire pump or tank, or a lower demand", "A louder alarm", "A different color of pipe"],
              right: 0,
              why: "The supply must rise (a pump or tank) or the demand must fall (a smaller area, larger pipe). Nothing else moves the point.",
            },
          ],
          record: "In your own words: how you tell from a graph whether a supply meets a demand.",
          after: "A picture like this is what a reviewer sketches in the margin before writing a comment.",
        },
      },
      {
        check: {
          ask: "A designer compares 600 gpm of sprinkler demand with the supply, and forgets the hose allowance. Which is true?",
          replies: ["The result is safe, because less flow is easier to supply", "The result is correct if the supply is strong", "The pump will fix it automatically", "The supply pressure is overstated, since the real flow is higher"],
          right: 3,
          why: "At a higher real flow the supply curve is lower. Checking at 600 gpm reads a pressure the main will not hold once hoses are in use.",
        },
      },
      { pause: "Any questions so far? The key idea is comparing demand and supply at the same total flow." },
      {
        solve: {
          title: "Supply at the design flow",
          prompt: "A hydrant test gave static 70 psi and residual 55 psi at 1,200 gpm. Use `P = Ps − (Ps − Pr)(Q / Qt)^1.85`. What pressure can the main give at 900 gpm?",
          answer: 61.2,
          tolerance: 0.3,
          unit: "psi",
          hints: [
            "Q / Qt = 900 / 1,200 = 0.75. Raise it to the 1.85 power.",
            "0.75^1.85 is about 0.587. The drop is 15 × 0.587 = 8.8 psi.",
          ],
          solution: "(Ps − Pr) = 15. (900 / 1,200)^1.85 = 0.75^1.85 = 0.587. Drop = 15 × 0.587 = 8.8 psi. P = 70 − 8.8 = 61.2 psi.",
          after: "61.2 psi. At 900 the main gives up less than it would at 1,200.",
        },
      },
      {
        solve: {
          title: "How far short?",
          prompt: "Extra hazard sprinklers need 700 gpm at 62 psi at the riser base. Add the 500 gpm hose allowance. The hydrant test gave static 75 psi and residual 55 psi at 1,000 gpm. By how many psi is the supply short at the total flow?",
          answer: 15,
          tolerance: 0.3,
          unit: "psi",
          hints: [
            "Total flow = 700 + 500 = 1,200 gpm. Use P = Ps − (Ps − Pr)(Q / Qt)^1.85.",
            "1.2^1.85 is about 1.40, so the main gives 75 − 20 × 1.40 = 47 psi.",
          ],
          solution: "Total flow = 1,200 gpm. Supply = 75 − 20 × (1.2)^1.85 = 75 − 20 × 1.40 = 47.0 psi. Demand is 62 psi, so the supply is short by 62 − 47 = 15 psi. A fire pump or a tank is the likely fix.",
          after: "Short by 15 psi. This design does not pass as drawn.",
        },
      },
      {
        explain: {
          ask: "Explain in your own words why the hose allowance is added to the sprinkler flow before checking the supply.",
          look: ["hose", "firefighters", "same water", "total flow", "supply"],
          model: "Firefighters draw from the same water supply as the sprinklers. So the supply must give the sprinkler flow plus the hose flow together, and the supply pressure must be checked at that higher total flow.",
        },
      },
      { say: "Next lesson we leave water for the cases where it is the wrong answer: foam, gas and the checks that keep people safe around them." },
    ],
    recap: [
      "A hydrant test gives a supply curve: P = Ps − (Ps − Pr)(Q/Qt)^1.85. Pressure available falls as the flow rises.",
      "Add the hose stream allowance (light 100, ordinary 250, extra 500 gpm) to the sprinkler flow, then check the supply at that total.",
      "Supply must meet or beat demand at the same flow. The gap is the margin, and many reviewers want a cushion.",
      "If supply is short, add a pump or tank, or cut demand. A pump must give 65 percent of rated pressure at 150 percent of rated flow.",
    ],
    words: [
      { term: "demand", means: "The flow and pressure a system needs at its supply point" },
      { term: "supply curve", means: "The pressure a water source can give at each flow" },
      { term: "hose stream allowance", means: "Extra flow added for firefighters' hoses" },
      { term: "margin", means: "How far supply sits above demand" },
      { term: "fire pump", means: "A pump that boosts water pressure for a fire system" },
    ],
    homework: {
      deed: "Walk your block and read its hydrants",
      how: "1. Walk a few blocks near home and note each hydrant you see: where it is and how far apart they are. 2. Write down the color of each bonnet or cap. Some towns use NFPA 291's colors (blue for 1,500 gpm or more, green 1,000 to 1,499, orange 500 to 999, red under 500) and many do not. 3. Photograph them from the sidewalk. Never open, touch or hang anything on a hydrant: that is illegal and can damage the main. 4. Note any blocked by cars, snow or bushes. 5. Write one sentence on what would worry you if there were a fire here.",
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: "fpe302-8",
    title: "Special hazards: choose, size and keep people safe",
    minutes: 14,
    goals: [
      "Match a hazard to a suppressant and say why the wrong one would fail",
      "Size foam concentrate and a clean-agent charge",
      "Apply the life-safety checks that go with gas systems",
    ],
    steps: [
      {
        say: "Water is wrong for some fires, and a wrong choice is dangerous. Today you choose, then size, then check that the people nearby are safe.",
        board: {
          title: "FPE 302 · Lesson 8",
          lines: [
            "Choose the agent for the hazard",
            "Size foam and clean agent",
            "Life safety: limits, delay, alarms",
            "Seal the room, or the gas leaks out",
          ],
        },
      },
      { say: "Always choose first. A perfectly sized system with the wrong agent is worse than none, because it lets people think they are safe." },
      {
        say: "Here is the match table. Copy it, and notice the reason behind each row.",
        board: {
          title: "Hazard and agent",
          lines: [
            "Cooking oil fryer: wet chemical (class K)",
            "Gasoline or oil tank: foam",
            "Server room, archive: clean agent or pre-action sprinklers",
            "Combustible metals (magnesium): dry powder, never water",
            "Offices, stores, warehouses: ordinary sprinklers",
          ],
        },
      },
      { say: "Wet chemical turns hot oil into a soapy crust that seals and cools it. Water would sink under the oil and flash to steam, throwing burning oil." },
      { say: "Burning magnesium splits water into hydrogen and oxygen, so water makes a metal fire worse. Dry powders made for metals are the answer." },
      {
        check: {
          ask: "A machine shop cuts magnesium and wants fire protection at the cutting tables. Which agent suits the metal chips?",
          replies: ["Water mist, because it cools fastest", "Foam, because it is light", "Carbon dioxide total flooding", "A dry powder agent made for metal fires"],
          right: 3,
          why: "Burning magnesium reacts with water and can burn in CO2. Only dry powders made for metal fires are suited. Ordinary sprinklers still protect the building overall.",
        },
      },
      {
        say: "Now sizing foam. The formula is the same as in lesson three. Worked example: a dike around a tank, 40 ft by 25 ft, in a gasoline farm.",
        board: {
          title: "Worked: foam for a dike",
          lines: [
            "Area = 40 × 25 = 1,000 ft²",
            "Solution flow = 0.10 × 1,000 = 100 gpm",
            "Concentrate at 3% = 0.03 × 100 = 3 gpm",
            "For 20 min: 3 × 20 = 60 gallons of concentrate",
          ],
        },
      },
      {
        say: "Clean agent sizing works the same way. Worked example: a 1,200 ft³ network closet, 7 percent design concentration, S = 2.2 ft³/lb.",
        board: {
          title: "Worked: clean agent",
          lines: [
            "W = (V / S) × C / (100 − C)",
            "V / S = 1,200 / 2.2 = 545 lb",
            "C / (100 − C) = 7 / 93 = 0.0753",
            "W = 545 × 0.0753 = 41 lb",
          ],
        },
      },
      { say: "Now the people. Every agent has a level below which healthy people show no effect, and a level where effects start. Design under the first." },
      {
        say: "For HFC-227ea the no-effect level is 9 percent and effects start at 10.5. Typical designs sit near 7. A design at 12 percent would be a hazard.",
      },
      {
        check: {
          ask: "A room is designed to 12 percent of an agent whose no-effect level is 9 percent. What is the problem?",
          replies: ["The design exceeds the limit for people, so exposure must be limited", "Nothing, higher is always safer", "The agent will not put out the fire", "The room is too small for any agent"],
          right: 0,
          why: "A concentration above the no-effect level can harm people who stay. The design must stay below it, or the standard's exposure-time limits apply. Never choose higher just for safety margin.",
        },
      },
      { say: "Then the human systems: a pre-discharge alarm, a delay to leave, signs at each door and a way to hold the release. CO2 adds a maintenance lockout." },
      {
        say: "Last, the room. Halocarbon agents are heavy and escape through gaps. A door fan test checks it; the standard wants it held 10 minutes.",
      },
      {
        lab: {
          title: "Foam and gas on the burn table",
          at: 1,
          intro: "Come to the burn table. Amara has a small oil pan under the hood, a foam sprayer, and a sealed test box. Hollis watches with an extinguisher.",
          steps: [
            {
              do: "Spray water onto the burning oil pan",
              see: "The water sinks, flashes to steam and throws burning oil. The flames flare and the fire gets bigger. Amara shuts it off at once.",
            },
            {
              do: "Relight and cover the pan with foam",
              see: "A white blanket spreads across the surface and the flames die. A torch held near cannot relight it, because the vapors are sealed in.",
            },
            {
              do: "Explain the foam",
              ask: "Why does foam work on a fuel fire when water does not?",
              replies: ["It floats on the fuel and seals the vapors in", "It burns away the fuel", "It is heavier than the fuel and sinks"],
              right: 0,
              why: "Foam is lighter than most fuels, so it floats and blankets the surface. That cuts off both vapors and oxygen, and the water in it cools.",
            },
            {
              do: "Discharge carbon dioxide into the sealed box",
              see: "A white cloud fills the box and the pan fire goes out in seconds. The oxygen meter inside reads about 14 percent.",
            },
            {
              do: "Think about people",
              ask: "Why is a CO2 total flooding discharge never safe to stand in?",
              replies: ["It drops oxygen and adds CO2 to levels that can kill", "It is hot enough to burn skin", "It makes the floor slippery"],
              right: 0,
              why: "A fire-stopping CO2 level is far above what people can survive, and the gas also acts as a poison. That is why delays, alarms and lockouts exist.",
            },
          ],
          record: "In your own words: one fire where foam works, one where it does not, and why.",
          after: "Same demonstration, two lessons: pick the agent by the fire, and respect what it does to people.",
        },
      },
      {
        check: {
          ask: "A door fan test on a gas-protected room shows the agent would leak out in 3 minutes. The standard asks for 10. What is the right response?",
          replies: ["Accept it, 3 minutes is enough", "Add more agent without sealing", "Raise the design concentration to 12 percent", "Seal the leaks, then retest the room"],
          right: 3,
          why: "Extra agent does not fix a leaky room, and a higher concentration can exceed the people limit. Sealing the openings and retesting is the real fix.",
        },
      },
      { pause: "Any questions so far? Choosing the agent, and why it can hurt people, matter more than the arithmetic." },
      {
        solve: {
          title: "Foam for a bund",
          prompt: "A solvent store has a bund (a low wall around tanks) of 60 ft by 30 ft. The alcohol-resistant foam's listing says 0.10 gpm per ft², mixed at 6 percent, for 20 minutes. How many gallons of concentrate?",
          answer: 216,
          tolerance: 2,
          unit: "gallons",
          hints: [
            "Area = 60 × 30 = 1,800 ft². Solution flow = 0.10 × area.",
            "Concentrate flow is 6 percent of that, then multiply by 20 minutes.",
          ],
          solution: "Area = 1,800 ft². Solution = 0.10 × 1,800 = 180 gpm. Concentrate = 0.06 × 180 = 10.8 gpm. For 20 min: 10.8 × 20 = 216 gallons.",
          after: "216 gallons. Real jobs add a reserve; the standard says how much.",
        },
      },
      {
        solve: {
          title: "A data-room charge",
          prompt: "A data room is 3,000 ft³. The clean agent is designed to 8 percent, with S = 2.2 ft³/lb. Use `W = (V / S) × C / (100 − C)`. How many pounds of agent?",
          answer: 118.6,
          tolerance: 1,
          unit: "pounds",
          hints: [
            "V / S = 3,000 / 2.2 = 1,364 lb.",
            "Multiply by C / (100 − C) = 8 / 92 = 0.0870.",
          ],
          solution: "V / S = 3,000 / 2.2 = 1,363.6. C / (100 − C) = 8 / 92 = 0.08696. W = 1,363.6 × 0.08696 = 118.6 lb. Real designs also adjust for room temperature and altitude, so check NFPA 2001.",
          after: "About 119 pounds. Note the 8 percent: still under the 9 percent no-effect level.",
        },
      },
      {
        note: {
          prompt: "List three rooms you know, the suppressant you would pick for each, and one reason why.",
          example: "A kitchen fryer: wet chemical, since it seals hot oil. A server closet: clean agent, since it leaves no residue. A library stack: water mist or sprinklers, since paper needs cooling.",
        },
      },
      { say: "That finishes unit two. Next comes the work itself: how people paid to do this handle a real case, from the drawing to the email." },
    ],
    recap: [
      "Choose the agent first: wet chemical for cooking oil, foam for fuel, clean agent for electronics, dry powder for metals, water for ordinary fires.",
      "Foam concentrate = area × application rate × mix percent × minutes. Clean agent W = (V/S) × C/(100 − C).",
      "Keep the design below the agent's no-effect level for people, and add alarms, a delay, signs and a way to hold the release.",
      "A gas room must be sealed: a door fan test checks that the agent stays at its design concentration for about 10 minutes.",
    ],
    words: [
      { term: "wet chemical", means: "A liquid agent that turns hot cooking oil into a sealing soapy crust" },
      { term: "no-effect level", means: "The highest concentration with no harm seen in people" },
      { term: "pre-discharge alarm", means: "A warning sounded before gas is released" },
      { term: "door fan test", means: "A fan test of how leaky a room is, to check agent hold time" },
      { term: "bund", means: "A low wall that holds a spill around tanks" },
      { term: "dry powder", means: "An agent for metal fires, which water would make worse" },
    ],
    homework: {
      deed: "Read your fire extinguisher label and match it to your hazards",
      how: "1. Find an extinguisher at home, school or work. Photograph its label. 2. Write its classes (A, B, C or K), its size, and whether the gauge is in the green, the pin and seal are in place, and the date on the tag. 3. List five hazards in your home (cooking, heater, electronics, workshop, garage) and the class each is. 4. Note what you would use for each, and where the extinguisher is. 5. Do not discharge it to test. Learn PASS: pull, aim, squeeze, sweep.",
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: "fpe302-9",
    title: "On the job: a fire alarm submittal for a small office",
    minutes: 14,
    goals: [
      "Build a device schedule that matches the drawings",
      "Size a standby battery for the alarm panel",
      "Send the plan reviewer a cover email they can act on",
    ],
    steps: [
      {
        say: "Unit three is the real work. You are a junior designer at a small fire protection firm, and a client needs a fire alarm drawing approved.",
        board: {
          title: "FPE 302 · Lesson 9",
          lines: [
            "The case: a law office moves into a suite",
            "Device schedule in a spreadsheet",
            "Battery calculation for the panel",
            "A cover email the plan reviewer can act on",
          ],
        },
      },
      { say: "The case. A law office rents a 3,000 square foot suite on the second floor of a sprinklered building. The building has a panel. Your job is the suite." },
      { say: "You start from three documents: the architect's floor plan as a PDF, the code's list of required devices, and the building's panel data sheet." },
      { say: "Notice who decides what is required. Not you. The adopted code and the AHJ do. You read their list, and then you design to it." },
      {
        say: "Next comes the device schedule, and it is a spreadsheet, usually Excel or Google Sheets. Every device on the drawing gets a row.",
        board: {
          title: "Device schedule (suite 210)",
          lines: [
            "Smoke detectors: office, copy room, corridors: 12",
            "Heat detector: kitchenette: 1",
            "Horn/strobes: office, conference, corridor: 6",
            "Pull station: at the suite's exit door: 1",
            "Relay module: releases the lobby door holder: 1",
          ],
        },
      },
      { say: "Each device also gets an address, a label and its current draw. A schedule that disagrees with the drawing invites a comment letter." },
      {
        check: {
          ask: "The schedule says 12 smoke detectors, but you count 11 symbols on the drawing. What do you do?",
          replies: ["Trust the schedule and send both", "Delete one row so they match", "Find the discrepancy, correct whichever is wrong, and note the change", "Leave it for the plan reviewer to catch"],
          right: 2,
          why: "A mismatch means one document is wrong. Find which, fix it and record the revision. Sending both as they are shows the reviewer you did not check.",
        },
      },
      {
        say: "Now the battery. If power fails, the panel must keep running. The standard asks for 24 hours of standby, then 5 minutes of full alarm.",
        board: {
          title: "Standby battery",
          lines: [
            "Ah = (I standby × 24 h + I alarm × 5/60 h) × 1.2",
            "I standby: panel and devices quiet, amps",
            "I alarm: horns, strobes and relays on, amps",
            "1.2: a common design margin for aging batteries",
            "Round up to the next standard size (7, 12, 18 Ah)",
          ],
        },
      },
      { say: "Worked example. Standby draw is 0.20 amps and alarm draw is 1.60. That is 4.8 amp-hours of standby plus 0.13 for alarm, which is 4.93 in all." },
      { say: "Add 20 percent and you get 5.9 amp-hours. The next standard size up is a 7 Ah battery, so that is what goes on the drawing." },
      {
        check: {
          ask: "A panel draws 0.30 A in standby and 2.0 A in alarm. Which part sets the size of the battery?",
          replies: ["The 5 minutes of alarm, because 2.0 A is larger", "The 24 hours of standby: 7.2 Ah against 0.17 Ah", "They are about equal", "Neither, the margin sets it"],
          right: 1,
          why: "0.30 A for 24 hours is 7.2 Ah, but 2.0 A for 5 minutes is only 0.17 Ah. Long, quiet standby dominates. Cutting standby draw saves the most battery.",
        },
      },
      { say: "You also write a sequence of operations. It says in plain words what each input causes, so reviewer and installer agree before anything is built." },
      {
        say: "Here is how a line of it reads. Short sentences, one cause, a list of effects.",
        board: {
          title: "Sequence of operations (example)",
          lines: [
            "Any smoke detector in alarm:",
            "  Sound all horns and flash all strobes in the suite",
            "  Release the lobby door holder",
            "  Send the alarm signal to the building panel",
          ],
        },
      },
      { say: "Then the package goes to the AHJ's plan reviewer: drawings, device schedule, battery calculation, sequence of operations and data sheets." },
      { say: "After install comes an acceptance test the AHJ may witness, and a record of completion naming every device tested. Keep copies." },
      {
        lab: {
          title: "Check a submittal package",
          at: 0,
          intro: "Come to the demonstration table. Hollis has laid out a submittal: drawing, schedule, battery sheet and data sheets. Review it before it goes out.",
          steps: [
            {
              do: "Compare the schedule with the drawing",
              see: "The schedule lists 6 horn/strobes. On the drawing you count 6 in the office and corridor, but the conference room's symbol is missing a label.",
            },
            {
              do: "Decide what to note",
              ask: "What is the right comment on the drawing?",
              replies: ["Label the conference room device so the schedule and drawing match", "Delete the conference room device", "Ignore it, the count matches"],
              right: 0,
              why: "Counts agreeing is not enough: each device needs a label that matches the schedule, so the installer and the reviewer can find it.",
            },
            {
              do: "Read the battery sheet",
              see: "Standby 0.35 A, alarm 2.4 A. The sheet proposes a 7 Ah battery and shows no margin.",
            },
            {
              do: "Check the proposal",
              ask: "Is a 7 Ah battery enough?",
              replies: ["No: the need is about 10.3 Ah, so 12 Ah is the next size", "Yes, 7 Ah is the standard size", "Yes, standby is only 0.35 A"],
              right: 0,
              why: "(0.35 × 24 + 2.4 × 5/60) × 1.2 = 10.3 Ah. A 7 Ah battery would run out, so 12 Ah is the next standard size.",
            },
            {
              do: "Check the sequence of operations",
              see: "It says the smoke detectors sound the horns but does not mention the door holder release shown on the drawing.",
            },
          ],
          record: "In your own words: three things you check before a submittal leaves your desk.",
          after: "Good reviewers check that the documents agree with each other before they check any number.",
        },
      },
      { pause: "Any questions so far? Next you will size the battery yourself, then write the email that goes with the package." },
      {
        solve: {
          title: "Size the battery",
          prompt: "The suite's panel draws 0.35 A in standby and 2.4 A in alarm. Use `Ah = (I standby × 24 + I alarm × 5/60) × 1.2`. How many amp-hours does the battery need to supply?",
          answer: 10.3,
          tolerance: 0.1,
          unit: "Ah",
          hints: [
            "Standby: 0.35 × 24 = 8.4 Ah. Alarm: 2.4 × 5/60 = 0.2 Ah.",
            "Add them to get 8.6, then multiply by 1.2.",
          ],
          solution: "Standby = 0.35 × 24 = 8.4 Ah. Alarm = 2.4 × (5/60) = 0.2 Ah. Sum = 8.6 Ah. With the 20 percent margin: 8.6 × 1.2 = 10.3 Ah. The next standard size up is 12 Ah.",
          after: "10.3 amp-hours, so a 12 Ah battery goes on the drawing.",
        },
      },
      {
        code: {
          title: "The cover email",
          kind: "write",
          prompt: "Write the email that goes with the submittal to the plan reviewer at the fire marshal's office. Name the suite, say what is attached, and ask for a review by a date.",
          starter: "Hi,\n\nHere is the stuff for the suite.",
          tests: [
            { name: "Between 60 and 150 words", words: [60, 150] },
            { name: "Says what is attached", uses: "attached|enclosed", flags: "i" },
            { name: "Mentions the battery calculation", uses: "battery", flags: "i" },
            { name: "Asks for a review by a date", uses: "(by|before|within) ", flags: "i" },
            { name: "Polite close", uses: "thank", flags: "i" },
          ],
          hints: [
            "Open with the suite and what the package is for.",
            "List what is attached in a sentence: drawing, schedule, battery calculation, sequence of operations, data sheets.",
          ],
          solution: "Subject: Fire alarm submittal, Suite 210\n\nHello Ms. Reyes,\n\nAttached is the fire alarm submittal for Suite 210 at 400 Oak Street. It holds the floor plan showing 12 smoke detectors, 1 heat detector, 6 horn/strobes and 1 pull station, the device schedule, the battery calculation (10.3 Ah, with a 12 Ah battery proposed), the sequence of operations and the data sheets. Could you review it by Friday, March 7? We would like to start work the following Monday. Please tell me if anything is missing.\n\nThank you,\nSam Ortiz\nOakfield Fire Protection",
          review: "Look for the suite named, a list of what is attached, the battery calculation, a clear date for the review and a short polite tone. A reviewer should be able to act without a reply.",
          after: "That is an email a busy reviewer will open, understand and answer.",
        },
      },
      {
        note: {
          prompt: "Write your own checklist of what a small fire alarm submittal must contain.",
          example: "Drawing, device schedule, battery calculation, sequence of operations, data sheets, a cover email with a date.",
        },
      },
      { say: "Next lesson we follow what happens after the system is built: the inspection that keeps it working for the next fifty years." },
    ],
    recap: [
      "A submittal holds drawings, a device schedule, battery calculations, a sequence of operations and data sheets. They must agree with each other.",
      "Battery Ah = (standby A × 24 + alarm A × 5/60) × 1.2, rounded up to the next standard size. Standby usually sets it.",
      "The adopted code and the AHJ decide what is required. You design to their list and cite it.",
      "A good cover email names the project, lists what is attached, and asks for something by a date.",
    ],
    words: [
      { term: "submittal", means: "The package of documents sent for approval" },
      { term: "device schedule", means: "A table of every device with its place, address and current draw" },
      { term: "sequence of operations", means: "Plain-words list of what each input causes" },
      { term: "standby battery", means: "The battery that powers the panel if the mains fail" },
      { term: "record of completion", means: "The form naming every device that was installed and tested" },
    ],
    homework: {
      deed: "Write a device schedule and battery sum for a real room",
      how: "1. Pick a floor plan you know (your home or a classroom) and sketch it. 2. In a spreadsheet make a device schedule: smoke detectors, a horn/strobe per room and one pull station by the exit, each with a label. 3. Give each device a made-up current draw (smoke 0.0003 A standby, horn/strobe 0.075 A alarm) and total standby and alarm current. 4. Use the battery formula and round up to a standard size. 5. Save the spreadsheet and the sketch together.",
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: "fpe302-10",
    title: "On the job: inspecting and testing a sprinkler system",
    minutes: 14,
    goals: [
      "Name what NFPA 25 asks to be inspected and tested, and how often",
      "Run a main drain test and judge it against last time",
      "Write an inspection report that puts the critical finding first",
    ],
    steps: [
      {
        say: "A sprinkler system that is built and approved is not finished. It works only if someone keeps it working. Today you are on a quarterly visit.",
        board: {
          title: "FPE 302 · Lesson 10",
          lines: [
            "The case: a four-story apartment building",
            "NFPA 25: inspect, test, maintain",
            "Main drain test against last time",
            "A report that leads with what matters",
          ],
        },
      },
      { say: "The case. A four-story apartment building with a wet sprinkler system and an alarm. The building manager wants a quarterly visit and a written report." },
      { say: "The standard is NFPA 25: inspection, testing and maintenance of water-based systems. The owner is responsible, and the AHJ can ask for the records." },
      {
        say: "Three words matter and people mix them up. Inspect means look. Test means operate and measure. Maintain means repair and keep it ready.",
      },
      {
        say: "Here are the common rhythms. Check your adopted edition, because the details move between editions.",
        board: {
          title: "Common NFPA 25 rhythms",
          lines: [
            "Control valves: weekly if sealed, monthly if locked or watched",
            "Gauges on a wet system: monthly",
            "Waterflow alarm devices: tested quarterly",
            "Main drain test: yearly",
            "Heads: replace or test fast-response at 20 years, others at 50",
          ],
        },
      },
      { say: "Control valves come first. A shut valve is the most common reason a sprinkler system fails, and with it shut no water reaches any head." },
      {
        check: {
          ask: "On a walk-through you find the main riser's control valve indicator reads SHUT. What is the first priority?",
          replies: ["Log it and mention it at the next visit", "Tell the owner now, get the valve open and secured, and log it as a critical finding", "Replace the gauge", "Test the alarm"],
          right: 1,
          why: "A shut valve leaves the whole building unprotected. It is an emergency finding: reopen and secure the valve, tell the owner and the AHJ as required, and find out why it was shut.",
        },
      },
      {
        say: "Now the main drain test. You open the main drain and let water flow, and the gauge shows how well the supply holds up. The number is a trend.",
        board: {
          title: "Main drain test",
          lines: [
            "Read the static pressure with the drain shut",
            "Open the drain fully and wait for the gauge to settle",
            "Read the residual (full-flow) pressure",
            "Compare with the last test or the acceptance test",
            "Drop of 10% or more: find the cause and fix it",
          ],
        },
      },
      { say: "A falling residual can mean a partly closed valve, a blocked pipe, a failed check valve or a weaker main. It tells you something changed, not what." },
      {
        check: {
          ask: "Last year's main drain residual was 70 psi. This year it is 62 psi at the same static pressure. What is the right response?",
          replies: ["Nothing, 8 psi is small", "Replace all heads", "Report it as a trend and find the cause, since the drop is over 10 percent", "Close the drain valve and call it done"],
          right: 2,
          why: "The drop is 8 of 70, about 11 percent, past the usual 10 percent trigger. Report it and trace the cause (valves, check valve, blockage, the main).",
        },
      },
      { say: "Shutting a system down is an impairment. You tag it, tell the owner and, where required, the AHJ and insurer, and arrange a fire watch if needed." },
      {
        say: "Last, the report. It is what the manager keeps, what the AHJ may read and what protects both of you if something goes wrong.",
        board: {
          title: "A good inspection report",
          lines: [
            "Summary first: critical findings and what must be decided",
            "What was inspected and tested, with dates and readings",
            "Deficiencies, each with a priority and a fix",
            "Compared with the last report",
            "Signed, with the technician's credentials",
          ],
        },
      },
      { say: "Technicians often hold NICET certification for water-based systems, and log work in an app or on a paper checklist. The report matters either way." },
      {
        lab: {
          title: "Quarterly visit at the riser",
          at: 2,
          intro: "Come to the sprinkler rig. Hollis has set it up as the building's riser room, with last year's report clipped to the wall.",
          steps: [
            {
              do: "Read the supply and system gauges",
              see: "Both read 80 psi. A wet system's gauge normally matches the supply side, so nothing is trapped or leaking down.",
            },
            {
              do: "Open the main drain fully for the test",
              see: "The pressure falls from 80 static to a steady 54 residual. Last year's report on the wall says the residual was 62.",
            },
            {
              do: "Judge the trend",
              ask: "By about what percent has the residual fallen since last year?",
              replies: ["About 13 percent, so find the cause", "About 1 percent, so no action", "About 54 percent, an emergency"],
              right: 0,
              why: "(62 − 54) / 62 is about 13 percent. That is past the 10 percent trigger, so you report it and look for a partly closed valve, a blockage or a weaker main.",
            },
            {
              do: "Open the alarm test connection",
              see: "After a short delay the water motor gong rings outside and the panel shows a waterflow signal. The alarm path works.",
            },
            {
              do: "Choose the top line of the report",
              ask: "What belongs at the top of the report?",
              replies: ["A summary: the 13 percent drop and the action needed", "A list of every pipe you saw", "The weather"],
              right: 0,
              why: "A busy manager reads the first lines. Lead with what changed and what must be decided, then give the detail below.",
            },
          ],
          record: "In your own words: what the main drain test tells you and what it does not.",
          after: "A good technician reports trends, not just pass and fail.",
        },
      },
      { pause: "Any questions so far? Next you work the drain test percentage yourself, then write the manager's report." },
      {
        solve: {
          title: "How far has it fallen?",
          prompt: "At acceptance the main drain residual was 62 psi. Today it is 54 psi at the same static pressure. By what percent has the full-flow pressure fallen from 62?",
          answer: 12.9,
          tolerance: 0.2,
          unit: "percent",
          hints: [
            "The drop is 62 − 54 = 8 psi.",
            "Divide the drop by the old value: 8 / 62, then multiply by 100.",
          ],
          solution: "Drop = 62 − 54 = 8 psi. 8 / 62 = 0.129, or 12.9 percent. That is over the usual 10 percent, so the cause must be found and corrected.",
          after: "12.9 percent. That goes in the report as a finding, with the likely causes listed.",
        },
      },
      {
        code: {
          title: "The report to the manager",
          kind: "write",
          prompt: "Write the short report to the building manager. Put the riser valve and the drain test first, say what you recommend and by when.",
          starter: "Everything is fine.",
          tests: [
            { name: "Between 70 and 150 words", words: [70, 150] },
            { name: "Names the main drain test", uses: "main drain", flags: "i" },
            { name: "Mentions the valve", uses: "valve", flags: "i" },
            { name: "Gives a recommendation", uses: "recommend|please", flags: "i" },
            { name: "Gives a time frame", uses: "within|by |before ", flags: "i" },
          ],
          hints: [
            "Lead with the finding that matters most, then what it means.",
            "Give a number for the drain test and say what you want done, with a deadline.",
          ],
          solution: "Summary: the system is in service, but I recommend action on one finding.\n\nDuring today's visit I found the riser control valve open, locked and tagged. The main drain test gave a residual of 54 psi, down from 62 psi at acceptance. That is a 13 percent drop, over the 10 percent level that calls for a cause to be found. I tested the waterflow alarm and it sounded as it should. Please let me inspect the check valve and the underground connection within two weeks. Until then, check the riser valve weekly and tell me at once if it is ever found closed.\n\nSigned, Maya Chen, Oakfield Fire Protection",
          review: "Look for the summary first, the drain test numbers, the valve, a clear recommendation and a deadline. The tone should be calm, plain and specific.",
          after: "That report tells the manager what is wrong, how much and what to do next.",
        },
      },
      {
        note: {
          prompt: "Write down one rule of thumb that would help a new technician in the first month on the job.",
          example: "Check the control valves first, because a shut valve means nothing else matters.",
        },
      },
      { say: "Next lesson the system is special: a room full of servers, where water itself is the risk and the client must choose." },
    ],
    recap: [
      "NFPA 25 covers inspecting (look), testing (operate and measure) and maintaining (repair) water-based systems. The owner is responsible.",
      "Control valves are checked weekly or monthly. A shut valve is a critical finding, because no water reaches any head.",
      "A main drain test gives static and residual pressure. A drop of 10 percent or more from last time means find the cause.",
      "Tag impairments and tell the right people. A good report leads with the critical findings and compares with the last visit.",
    ],
    words: [
      { term: "NFPA 25", means: "The standard for inspecting, testing and maintaining water-based systems" },
      { term: "main drain test", means: "Flowing the system's main drain to see how well the supply holds up" },
      { term: "impairment", means: "Any time a fire protection system is out of service" },
      { term: "fire watch", means: "A person who patrols a building while its system is impaired" },
      { term: "deficiency", means: "A fault found during an inspection that must be corrected" },
      { term: "trend", means: "How a reading changes from one test to the next" },
    ],
    homework: {
      deed: "Do a monthly check of one extinguisher and keep a log",
      how: "1. Find an extinguisher at home, school or work (ask permission if it is not yours). 2. Check: it is in its place and easy to reach, the pin and tamper seal are in, the gauge is in the green, no dents, leaks or corrosion, and the label faces out. 3. Read the service tag date. 4. Make a one-page log with the date, the location and what you found. 5. Also press the test button on one standalone smoke alarm in your own home, and note it (not one wired to a building system). Do not discharge the extinguisher.",
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: "fpe302-11",
    title: "On the job: protecting a small data room",
    minutes: 14,
    goals: [
      "Compare the real options for protecting a data room",
      "Size the agent and the number of cylinders",
      "Write a recommendation a client can say yes to",
    ],
    steps: [
      {
        say: "Now a case where water is itself the problem. A client has a room of servers and asks what protects it. Your answer must be a choice, not a lecture.",
        board: {
          title: "FPE 302 · Lesson 11",
          lines: [
            "The case: eight racks in a 14 × 20 × 9 ft room",
            "Options: pre-action sprinklers, clean agent, mist",
            "Size the charge, check the room",
            "Recommend one, in a client's words",
          ],
        },
      },
      { say: "The case. A small company keeps eight server racks in a room 14 ft wide, 20 ft long and 9 ft high. The owner asks what NFPA wants and what it costs." },
      {
        say: "First, the volume: 14 × 20 × 9 is 2,520 cubic feet. Everything else is built on that. It also goes into a clean agent calculation later.",
      },
      {
        say: "There are three real options. Copy their strengths and weak points, because the client will ask for exactly those.",
        board: {
          title: "Three options",
          lines: [
            "Pre-action sprinklers: dry pipe, water only after detection",
            "  Cheap to run, but water can still reach the racks",
            "Clean agent (NFPA 2001): gas that leaves no residue",
            "  Needs a tight room and a pre-discharge alarm",
            "Water mist (NFPA 750): fine drops, less water, higher cost",
          ],
        },
      },
      { say: "Pre-action pipes stay dry. Water enters only after a detector confirms fire, and double interlock needs a head open too. A leak will not flood." },
      { say: "Cost shapes the choice. Pre-action piping is the cheapest to install, gas costs more up front and mist usually the most. Downtime costs more than any." },
      { say: "Most data rooms also have early warning: an aspirating smoke detector that samples air through pipes and can catch the first hint of overheated cable." },
      {
        check: {
          ask: "Why do many data rooms use pre-action instead of a wet system?",
          replies: ["Wet systems cannot put out electrical fires", "Pre-action costs nothing to install", "Pre-action needs no detection", "The pipes stay dry, so a leak or a knocked head does not flood the room"],
          right: 3,
          why: "A wet pipe is always full, so damage to a head or pipe releases water at once. A pre-action pipe holds air until detection fires the valve.",
        },
      },
      {
        say: "If the client picks a gas, the room becomes part of the system. The standard wants it tested for leaks, with the agent held for ten minutes.",
        board: {
          title: "If the client wants gas",
          lines: [
            "Door fan test: hold time of 10 minutes",
            "Seal gaps at floor level, pipe sleeves and ducts",
            "Pre-discharge alarm and a time delay",
            "Low-noise nozzles: loud discharge can damage hard drives",
            "Shut down air handling and power as the design says",
          ],
        },
      },
      {
        check: {
          ask: "The client says: skip the pre-discharge alarm, since nobody is usually in the room. What do you say?",
          replies: ["Fine, it saves money", "Make it an option for later", "Keep it: someone could be in the room, and the standard requires warning", "Replace it with a sign on the door only"],
          right: 2,
          why: "Gas systems must protect the people who might be inside, so a pre-discharge alarm and delay are not optional. Cost never overrides life safety.",
        },
      },
      {
        say: "Size the gas. Use the formula from lesson eight. For 2,520 ft³ at 7 percent with S = 2.2, that is about 86 pounds of agent.",
        board: {
          title: "Size the charge",
          lines: [
            "W = (V / S) × C / (100 − C)",
            "V = 14 × 20 × 9 = 2,520 ft³",
            "V / S = 2,520 / 2.2 = 1,145 lb",
            "W = 1,145 × 7 / 93 = 86 lb",
          ],
        },
      },
      { say: "Cylinders come in set sizes. You cannot buy 86 pounds in one, so you round up the number of cylinders and spread the agent evenly." },
      { say: "Environment counts too. Some halocarbons trap heat in the air, so low-impact choices like FK-5-1-12 matter to many firms. Ask the client's policy." },
      {
        lab: {
          title: "Is the room tight enough?",
          at: 1,
          intro: "Come to the burn table. Amara has a model data room with a door fan in its doorway and a smoke pencil in her hand.",
          steps: [
            {
              do: "Run the door fan and watch the smoke pencil",
              see: "Amara pushes air out and the pencil's smoke streams into a gap under the door and around a pipe sleeve low on the wall.",
            },
            {
              do: "Say where the gas would go",
              ask: "Where would a halocarbon clean agent leak out first?",
              replies: ["Through the ceiling", "Through low gaps: under the door and the pipe sleeve", "Through the middle of the wall"],
              right: 1,
              why: "Halocarbon clean agents are heavier than air, so gaps near the floor let the gas drain out first. Low gaps matter most.",
            },
            {
              do: "Seal the gaps and retest",
              see: "The predicted hold time rises from 4 minutes to over 10 minutes. The room now meets the standard.",
            },
            {
              do: "Explain the hold time",
              ask: "Why must the agent stay at concentration for about 10 minutes?",
              replies: ["So the fire stays out until it cools and help arrives", "So the alarm has time to sound", "So the cylinders can be refilled"],
              right: 0,
              why: "Hot surfaces can reignite a fire after the agent thins out. The hold time keeps it down while things cool and firefighters arrive.",
            },
          ],
          record: "In your own words: why the room's tightness is as important as the amount of agent.",
          after: "A perfect charge in a leaky room is a failed system. The test is part of the design.",
        },
      },
      { pause: "Any questions so far? Next you size the cylinders, then write the recommendation to the client." },
      {
        solve: {
          title: "How many cylinders?",
          prompt: "The data room is 2,520 ft³. The design is 7 percent clean agent, S = 2.2 ft³/lb, using `W = (V / S) × C / (100 − C)`. In this model each cylinder is filled with at most 40 lb. How many cylinders are needed?",
          answer: 3,
          unit: "cylinders",
          hints: [
            "V / S = 2,520 / 2.2 = 1,145 lb. Multiply by 7 / 93.",
            "W is about 86 lb. Divide by 40 and round up, since you cannot buy part of a cylinder.",
          ],
          solution: "V / S = 2,520 / 2.2 = 1,145.5. C / (100 − C) = 7 / 93 = 0.0753. W = 1,145.5 × 0.0753 = 86.2 lb. 86.2 / 40 = 2.2 cylinders, so round up to 3, each filled with about 29 lb.",
          after: "Three. You round up, then spread the agent over the cylinders.",
        },
      },
      {
        code: {
          title: "The recommendation",
          kind: "write",
          prompt: "Write a short email to the client. Recommend one option for the data room, give two reasons, and say what you need from them to go ahead.",
          starter: "You should get gas.",
          tests: [
            { name: "Between 70 and 160 words", words: [70, 160] },
            { name: "Recommends one option", uses: "recommend", flags: "i" },
            { name: "Gives a reason", uses: "because|since", flags: "i" },
            { name: "Mentions the room's tightness or test", uses: "seal|tight|fan test|hold", flags: "i" },
            { name: "Asks for a decision", uses: "please|let me know|approve", flags: "i" },
          ],
          hints: [
            "Say which option you recommend in the first two sentences.",
            "Give two reasons in the client's terms: downtime, cost, water, safety.",
          ],
          solution: "Subject: Protecting the server room\n\nHi Dana,\n\nI recommend a clean agent system for the server room. It leaves no residue, so a fire does not mean days of cleanup, and it does not put water near the racks. The cost is higher than pre-action sprinklers, but one lost day of work would cost more. Because the gas must stay in the room, I recommend we seal the gaps at floor level and run a fan test before the final inspection. It also needs a pre-discharge alarm and a short delay so anyone inside can leave. Please let me know if you approve, and I will send the drawings to the fire marshal.\n\nThanks,\nSam",
          review: "Look for one clear recommendation, two reasons in the client's terms, the room test, and a clear ask. Plain language, no jargon without a word to explain it.",
          after: "That email gives the client a choice, a reason and a next step.",
        },
      },
      {
        note: {
          prompt: "Write what each of the three options protects best, in one line each.",
          example: "Pre-action: low cost and good against water leaks. Clean agent: no residue and quick recovery. Mist: less water for a mixed room.",
        },
      },
      { say: "Next lesson is about the numbers you gather in the field and the pressure you sometimes get to change them." },
    ],
    recap: [
      "A data room can use pre-action sprinklers, a clean agent or water mist. Each trades cost, residue, water and room needs.",
      "Pre-action keeps pipes dry until detection, so a leak or a knocked head does not flood the racks.",
      "A gas needs a tight room: a door fan test and about 10 minutes of hold time, plus a pre-discharge alarm and a delay for people.",
      "Round up cylinders after computing W = (V/S) × C/(100 − C). Recommend one option, with reasons, in the client's terms.",
    ],
    words: [
      { term: "pre-action system", means: "A dry-pipe sprinkler system that fills only after detection" },
      { term: "double interlock", means: "A pre-action type that needs detection and a head opening" },
      { term: "aspirating smoke detector", means: "A detector that samples air through pipes to catch early smoke" },
      { term: "hold time", means: "How long the agent stays at design concentration in the room" },
      { term: "water mist", means: "Very fine drops of water that cool and make steam" },
    ],
    homework: {
      deed: "Spot the sprinkler heads in a public room and write what you see",
      how: "1. In a store, school, library or lobby, look up and find sprinkler heads. Look only; never touch one. 2. For three heads note: pendent (hanging down) or upright, the color of the glass bulb or the metal link (orange 135 F, red 155 F, yellow 175 F, green 200 F, blue 286 F), and what is under it. 3. Note anything stored close under a head. 4. Write which of the lesson's three options you think suits a computer room in that building and why, in five sentences. 5. Keep the note and a photo from a distance.",
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: "fpe302-12",
    title: "On the job: field data, the memo and saying no",
    minutes: 14,
    goals: [
      "Turn pitot readings from a hydrant test into a flow",
      "Write a memo that leads with the result and what it means",
      "Explain what an engineer does when a client asks for less safety",
    ],
    steps: [
      {
        say: "The last lesson here joins the field, the page and the person. You gather supply numbers, write them up, and then someone asks you to change them.",
        board: {
          title: "FPE 302 · Lesson 12",
          lines: [
            "A hydrant flow test in the field",
            "Pitot reading to a flow in gpm",
            "The memo: result first, then meaning",
            "When the owner wants less: the engineer's duty",
          ],
        },
      },
      { say: "The case. A developer is building a warehouse and has hired your firm. You need the water supply numbers, so you arrange a hydrant flow test." },
      { say: "Safety first, and manners. You never open a hydrant yourself. You call the water utility and schedule the test, and they may send their own crew." },
      { say: "The test uses two hydrants. At the test hydrant you read static and residual pressure. At the flow hydrant, opened fully, you read the stream." },
      {
        say: "The stream is measured with a pitot gauge held in the middle of the flow, a short distance from the nozzle. The gauge reads pressure in psi.",
        board: {
          title: "Pitot to flow",
          lines: [
            "Q = 29.83 × c × d² × √p",
            "Q in gpm, d = outlet diameter in inches, p = pitot psi",
            "c: 0.90 smooth rounded, 0.80 square and sharp, 0.70 projecting",
            "Example: d = 2.5, c = 0.90, p = 36: Q = 1,007 gpm",
          ],
        },
      },
      { say: "Look at the pieces. The flow rises with the square root of pressure, and with the square of the opening. A small difference in the nozzle matters." },
      {
        check: {
          ask: "Before opening any hydrant for a flow test, what must you do?",
          replies: ["Open it and tell the utility afterward", "Schedule the test with the water utility and follow their rules", "Wait for a fire to test it", "Ask the property owner only"],
          right: 1,
          why: "A hydrant is part of the public water system. Opening one without the utility's approval can cause damage, discolored water or a violation. Always coordinate first.",
        },
      },
      {
        say: "Back at the office the flow is combined with the static and residual numbers, and you find what the main can give at 20 psi, as in lesson four.",
        board: {
          title: "From test to result",
          lines: [
            "Static, residual and flow: all from the test",
            "Q at 20 psi = Q × ((Ps − 20) / (Ps − Pr))^0.54",
            "Record the date, time, hydrant addresses and who was there",
            "A test is a snapshot. It ages, so many AHJs want it recent",
          ],
        },
      },
      {
        say: "Then the memo. People read the top of a memo and sometimes nothing else. So the top has to carry the result and what it means.",
        board: {
          title: "A memo that gets read",
          lines: [
            "Line 1: the result, in a sentence",
            "Line 2: what it means for the project",
            "Then: the data, the method, the date",
            "End with what you recommend and by when",
            "Attach the raw data sheet",
          ],
        },
      },
      {
        check: {
          ask: "Which is the best first sentence of a hydrant test memo?",
          replies: ["On a sunny morning we met at the corner of Elm Street", "We used a pitot gauge with a 2.5 in outlet", "The main supplies about 2,270 gpm at 20 psi, enough for the planned demand", "Attached are the data sheets"],
          right: 2,
          why: "The reader wants the result and what it means. Method, weather and attachments follow. A first sentence that answers the client's question makes the memo useful.",
        },
      },
      { say: "Now the hard part. Sooner or later a client wants to save money by cutting something that protects people. How you answer is part of the job." },
      {
        say: "Engineers have a code of ethics. The NSPE's first rule is to hold paramount the safety, health and welfare of the public.",
        board: {
          title: "When the owner wants less",
          lines: [
            "Hold paramount the safety of the public",
            "Do not seal drawings that do not meet the code",
            "Put your concerns in writing, calmly and plainly",
            "Offer alternatives that meet the code and cut cost",
            "If danger is real, tell the AHJ",
          ],
        },
      },
      { say: "Saying no is not the end of the talk. The best engineers say no to the unsafe thing, and yes to cheaper ways to meet the same requirement." },
      {
        lab: {
          title: "The owner's request",
          at: 0,
          intro: "Come to the demonstration table. Hollis has an email from the developer on a clipboard. You will read it and decide what to do.",
          steps: [
            {
              do: "Read the owner's email",
              see: "The developer writes: remove the fire pump from the drawings, it costs $90,000, and the city will never notice. The test shows the main is short of the design demand.",
            },
            {
              do: "Choose your first move",
              ask: "What is the best first response?",
              replies: ["Delete the pump and send the drawings", "Reply in writing: the demand needs the pump, and offer options", "Ignore the email"],
              right: 1,
              why: "A written, calm reply keeps a record and keeps the door open. You explain the shortfall and offer ways to meet the demand, not just a refusal.",
            },
            {
              do: "List the options you can offer",
              see: "Your list: a lower storage height (which can mean a smaller design area), larger pipe, a storage tank with a smaller pump, or a different hazard class for the stored goods.",
            },
            {
              do: "Decide about your seal",
              ask: "If the owner still insists, what do you do about the engineer's seal?",
              replies: ["Seal it anyway, the client pays", "Decline to seal drawings that do not meet the code, and tell your firm", "Seal it and add a note"],
              right: 1,
              why: "Your seal says the design meets the code. If it does not, sealing it is false, and you are personally responsible. Decline, and involve your supervisor.",
            },
          ],
          record: "In your own words: how you would say no to a client and still keep them.",
          after: "A calm no with three alternatives builds a career. A quiet yes to an unsafe design ends one.",
        },
      },
      { pause: "Any questions so far? Next the field arithmetic, then the reply to the developer." },
      {
        solve: {
          title: "Pitot to flow",
          prompt: "At the flow hydrant the outlet is 2.5 in, smooth and rounded (c = 0.90), and the pitot reads 36 psi. Use `Q = 29.83 × c × d² × √p`. What is the flow in gpm?",
          answer: 1007,
          tolerance: 10,
          unit: "gpm",
          hints: [
            "d² = 2.5² = 6.25, and √36 = 6.",
            "29.83 × 0.90 × 6.25 × 6.",
          ],
          solution: "Q = 29.83 × 0.90 × 6.25 × √36 = 29.83 × 0.90 × 6.25 × 6 = 1,007 gpm.",
          after: "About 1,007 gpm. That flow goes straight into the memo's numbers.",
        },
      },
      {
        solve: {
          title: "Flow at 20 psi",
          prompt: "At the test hydrant the static pressure was 74 psi and the residual 62 psi, with 1,007 gpm flowing. Use `Q = Qt × ((Ps − 20)/(Ps − Pr))^0.54`. What flow does the main give at 20 psi?",
          answer: 2269,
          tolerance: 25,
          unit: "gpm",
          hints: [
            "Ps − 20 = 54 and Ps − Pr = 12. The ratio is 4.5.",
            "4.5^0.54 is about 2.25. Multiply by 1,007.",
          ],
          solution: "(74 − 20) / (74 − 62) = 54 / 12 = 4.5. 4.5^0.54 = 2.253. Q = 1,007 × 2.253 = 2,269 gpm available at 20 psi residual.",
          after: "About 2,270 gpm. Now you have a headline for the memo.",
        },
      },
      {
        code: {
          title: "Reply to the developer",
          kind: "write",
          prompt: "Write the reply to the developer who wants the fire pump removed. Explain why it is needed, offer two other ways to meet the demand, and say what you will do next.",
          starter: "No.",
          tests: [
            { name: "Between 70 and 160 words", words: [70, 160] },
            { name: "Explains the pump or the shortfall", uses: "pump|demand|shortfall|supply", flags: "i" },
            { name: "Offers alternatives", uses: "option|alternative|instead|or ", flags: "i" },
            { name: "Mentions the code or safety", uses: "code|safety|seal", flags: "i" },
            { name: "Says what happens next", uses: "next|I will|we will", flags: "i" },
          ],
          hints: [
            "Be calm and specific: the demand is higher than the supply, and the pump closes the gap.",
            "Give two real options, such as a tank or a smaller design area, and say what you will send.",
          ],
          solution: "Hi Alex,\n\nI understand the cost, but I cannot remove the fire pump. Our flow test shows the main cannot deliver the demand for this building, and the pump closes that gap. Without it the design does not meet the code, and I cannot seal it. Here are two alternatives that may cost less. A storage tank with a smaller pump would cut the size of the pump. A smaller design area, with a lower storage height, would cut the demand. I will price both this week and send you a short comparison. Could we talk Thursday? Our goal is the same: a building the city will approve and a system that works.\n\nBest,\nSam",
          review: "Look for a calm tone, a plain reason (demand against supply), two real alternatives, mention of the code and the seal, and a next step. No scolding.",
          after: "A clear no with options. That is a reply a client can work with.",
        },
      },
      {
        note: {
          prompt: "Write one sentence you could say to a client who asks you to cut something that protects people.",
          example: "I can't do that, because it would leave people at risk, but here are two ways to meet the same requirement for less.",
        },
      },
      { say: "That finishes unit three. Next comes your own project: a real fire safety survey, done in a building you know, and kept to show." },
    ],
    recap: [
      "Get the utility's approval before any hydrant test. Pitot flow is Q = 29.83 × c × d² × √p, and the main's flow at 20 psi follows from the test.",
      "A memo leads with the result and what it means for the project, then the data, the method and a recommendation.",
      "An engineer holds the public's safety paramount. Do not seal drawings that fail the code, and put concerns in writing.",
      "Say no to the unsafe thing and yes to alternatives that meet the same requirement for less.",
    ],
    words: [
      { term: "pitot gauge", means: "A gauge held in a water stream to measure its pressure for flow" },
      { term: "flow hydrant", means: "The hydrant opened during a test so its flow can be measured" },
      { term: "memo", means: "A short written note that leads with the result" },
      { term: "NSPE code of ethics", means: "The rules professional engineers follow, with public safety first" },
      { term: "seal", means: "The stamp by which an engineer takes responsibility for a design" },
    ],
    homework: {
      deed: "Write the one-page memo for a hydrant test, using given numbers",
      how: "1. Use these numbers: static 74 psi, residual 62 psi, pitot 36 psi at a 2.5 in outlet with c = 0.90. 2. Work out the flow (1,007 gpm) and the flow at 20 psi (about 2,270 gpm). 3. Write a memo of one page: result in the first sentence, what it means, the method and data, a recommendation. 4. Add a line about who must approve a test and why a test ages. 5. Save it as a PDF or document to keep.",
      link: "https://www.nspe.org/resources/ethics/code-ethics",
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: "fpe302-13",
    title: "Project: plan a fire safety survey",
    minutes: 12,
    goals: [
      "Choose a building you can survey and get permission to look",
      "Write a scope sheet: what you will check, where and when",
      "Rank findings by likelihood times consequence",
    ],
    steps: [
      {
        say: "This unit is one project carried through four lessons: a fire safety survey of a building you know, finished and kept to show. Today is the plan.",
        board: {
          title: "FPE 302 · Lesson 13",
          lines: [
            "The project: a fire safety survey",
            "Lesson 13 plan · 14 survey · 15 check · 16 finish",
            "Ends with a two-page report and a marked-up plan",
            "A ranked list of fixes, done in real life",
          ],
        },
      },
      { say: "You will end with a floor plan marked up with alarms and exits, a short report and a ranked list of fixes. Some of the fixes you will make yourself." },
      { say: "Pick a place small enough to survey in one sitting: your home, your apartment, or a floor of your dorm. A friend's shop works too, with permission." },
      { say: "Ask permission first, even of a roommate or a landlord. A text message is enough. Never survey a place you have no right to walk through." },
      {
        say: "Now decide what the survey covers. Copy these five areas. Each becomes a handful of plain questions you can answer by looking.",
        board: {
          title: "What the survey covers",
          lines: [
            "Detection: alarms, where, how many, how old",
            "Alarm: does it sound, is it heard in bedrooms",
            "Escape: two ways out, clear paths, windows that open",
            "Fire fighting: extinguisher, sprinklers if the building has them",
            "Hazards and outside: cooking, heaters, cords, address, hydrant",
          ],
        },
      },
      { say: "Good questions have a yes or no and room for a note. Is there a working alarm in each bedroom? Yes or no. How old is it? A date." },
      {
        say: "Put it all on a scope sheet. It is one page, and it is a promise to yourself about what you will do and when.",
        board: {
          title: "The scope sheet",
          lines: [
            "Building and who said yes",
            "Rooms to be covered",
            "The five areas and your questions",
            "Four sittings with dates",
            "Product: report, marked-up plan, fix list",
          ],
        },
      },
      {
        check: {
          ask: "Which is the best choice for a first fire safety survey?",
          replies: ["A hospital wing, since it is the most interesting", "A building you can only see from outside", "Your own apartment, with your roommate's okay", "A factory you walked past once"],
          right: 2,
          why: "Choose a place you can reach, finish in a sitting and have permission to look at. Small and real beats large and out of reach.",
        },
      },
      { say: "Be honest about what this is: a safety survey, not a code inspection. Inspectors are trained and licensed, and you are not. Say so in your report." },
      {
        say: "To rank what you find, use a risk score. How likely is the problem, from 1 to 5, times how bad the result would be, from 1 to 5.",
        board: {
          title: "Risk score",
          lines: [
            "Likelihood 1 to 5 × consequence 1 to 5 = score",
            "Missing bedroom alarm: 3 × 5 = 15",
            "Overloaded power strip: 4 × 3 = 12",
            "Worn rug by the stairs: 2 × 2 = 4",
            "Fix from the top of the list down",
          ],
        },
      },
      { say: "Notice a missing alarm scores high even though a fire is unlikely on any one night. The consequence is severe. That is why the matrix has two sides." },
      {
        check: {
          ask: "A survey finds a missing bedroom alarm (3 × 5) and a frayed rug edge (2 × 2). Which goes at the top of the fix list?",
          replies: ["The rug, because it is easy to fix", "The alarm, because its score is much higher", "Neither, they score the same", "The rug, because it is more likely"],
          right: 1,
          why: "The alarm scores 15 against 4. High consequence matters more than ease. After the top items, cheap and quick fixes come next.",
        },
      },
      { say: "Plan four sittings of 30 to 45 minutes: plan, survey, check and finish. Put them in your calendar now. A project with dates gets done." },
      {
        lab: {
          title: "Scope and rank a survey",
          at: 0,
          intro: "Come to the demonstration table. Hollis has pinned a project choice, a blank scope sheet and the risk matrix. Work through them in order.",
          steps: [
            {
              do: "Read the three possible projects",
              see: "Hollis has pinned three: his own apartment, a friend's small bakery where the owner agrees, and a hospital wing he has never visited.",
            },
            {
              do: "Choose the project",
              ask: "Which fits a first survey?",
              replies: ["The hospital wing", "The apartment or the bakery, with permission", "A building seen from the street"],
              right: 1,
              why: "A small place you can enter with permission, and finish in a sitting, is the right size. A hospital is far beyond a first survey.",
            },
            {
              do: "Fill in the scope sheet",
              see: "You write: apartment, 5 rooms, roommate's text as permission, four dates on Saturdays, product is a two-page report and a marked-up plan.",
            },
            {
              do: "Score three imagined findings",
              see: "Blocked bedroom window: 2 × 5 = 10. Missing hall alarm: 3 × 5 = 15. Overloaded outlet strip: 4 × 3 = 12.",
            },
            {
              do: "Put them in order",
              ask: "Which goes first on the fix list?",
              replies: ["The missing hall alarm, score 15", "The outlet strip, score 12", "The blocked window, score 10"],
              right: 0,
              why: "Highest score first. In practice the blocked window, a lost way out, would be fixed at once as well, because it costs nothing to clear.",
            },
          ],
          record: "In your own words: why a survey needs a scope and a score before the walk-through.",
          after: "A plan and a score turn a walk-around into a project you can finish and show.",
        },
      },
      { pause: "Any questions about the project? Choose carefully. You will live with this building for four sittings." },
      {
        solve: {
          title: "Add the top two scores",
          prompt: "A survey finds: A, exit blocked by boxes (likelihood 3, consequence 5); B, 11-year-old alarm (2 × 4); C, frayed cord (3 × 4); D, no meeting spot (4 × 2). What is the sum of the two highest scores?",
          answer: 27,
          unit: "points",
          hints: [
            "Score each: multiply likelihood by consequence for A, B, C and D.",
            "A = 15, B = 8, C = 12, D = 8. Add the two largest.",
          ],
          solution: "A = 3 × 5 = 15. B = 2 × 4 = 8. C = 3 × 4 = 12. D = 4 × 2 = 8. The two highest are A and C: 15 + 12 = 27.",
          after: "Twenty-seven. The blocked exit and the frayed cord lead the list.",
        },
      },
      {
        code: {
          title: "Your scope, in words",
          kind: "write",
          prompt: "Write your survey scope in a short paragraph: the building, who gave permission, the rooms, when you will do each sitting and what you will produce.",
          starter: "I will check my house.",
          tests: [
            { name: "Between 60 and 140 words", words: [60, 140] },
            { name: "Names who gave permission", uses: "permission|agreed|okay|said yes", flags: "i" },
            { name: "Lists rooms", uses: "kitchen|bedroom|hall|living|room", flags: "i" },
            { name: "Gives dates or days", uses: "Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|weekend|week", flags: "i" },
            { name: "Names the product", uses: "report", flags: "i" },
          ],
          hints: [
            "Start with the building and who said yes.",
            "Give four sittings with days, and end with what you will hand in.",
          ],
          solution: "I will survey the apartment I share with my roommate Jo, who agreed by text on Monday. It has a kitchen, two bedrooms, a hall, a bathroom and a living room. I will plan on Saturday, walk through and measure the next Saturday, check my work with a practice drill the Saturday after, and finish on the fourth. I will look at alarms, escape routes, extinguishers and hazards such as the stove and the heater. I will produce a marked-up floor plan, a two-page report and a ranked list of fixes. This is a safety survey, not a code inspection.",
          review: "Look for the building, a named person who gave permission, the rooms, four dated sittings, the areas covered and the product. A sentence of honesty about the limits is a plus.",
          after: "Good. That paragraph is the top of your scope sheet.",
        },
      },
      {
        explain: {
          ask: "In your own words, why is your project a safety survey and not a code inspection?",
          look: ["licensed", "inspector", "student", "limits", "code"],
          model: "A code inspection is done by a trained, licensed official who enforces the adopted code. I am a student looking for hazards. My survey can find problems, but it does not certify that a building meets the code.",
        },
      },
      { say: "Next lesson you do the work: walk the building, measure, test and record, and put it all on a marked-up plan." },
    ],
    recap: [
      "Choose a building small enough to survey in a sitting and get permission first. A text is enough.",
      "Cover five areas: detection, alarm, escape, fire fighting, hazards and outside. Turn each into plain yes-or-no questions.",
      "Write a one-page scope sheet with the building, rooms, questions, four dated sittings and the product.",
      "Score each finding as likelihood times consequence (1 to 5 each), fix from the top, and say honestly this is not a code inspection.",
    ],
    words: [
      { term: "scope", means: "What a project will cover and what it will not" },
      { term: "safety survey", means: "A look at a place for fire hazards, which is not a code inspection" },
      { term: "likelihood", means: "How probable a problem is, scored 1 to 5" },
      { term: "consequence", means: "How bad the result would be, scored 1 to 5" },
      { term: "risk score", means: "Likelihood times consequence, used to rank problems" },
    ],
    homework: {
      deed: "Choose your building and write your survey scope sheet",
      how: "1. Pick a building you can survey in one sitting: your home, apartment, a dorm floor, or a friend's small shop. 2. Get a yes, by text if you like, from whoever lives or works there. 3. Write a one-page scope sheet: the building, the rooms, the five survey areas with two or three questions each, four dated sittings, and what you will produce. 4. Sketch a rough outline of the floor plan. 5. Save the sheet and the sketch together.",
      link: "https://www.nfpa.org/education-and-research/home-fire-safety",
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: "fpe302-14",
    title: "Project: walk the building and record it",
    minutes: 12,
    goals: [
      "Draw a marked-up floor plan with alarms, extinguishers and exits",
      "Measure distances by tape or by your own pace",
      "Test alarms safely and record what you find",
    ],
    steps: [
      {
        say: "Today you do the work. You walk the building, look at everything on your scope sheet, and write facts down as you go, not later from memory.",
        board: {
          title: "FPE 302 · Lesson 14",
          lines: [
            "Draw the plan with symbols",
            "Measure with a tape or with your pace",
            "Test only standalone alarms, with their button",
            "Look, do not touch: stay safe",
          ],
        },
      },
      { say: "Start with the floor plan. Graph paper or a phone drawing app both work. Draw the walls, doors and windows, and label each room." },
      {
        say: "Use a few simple symbols so your plan reads at a glance. Keep a key in a corner of the page.",
        board: {
          title: "Plan symbols",
          lines: [
            "S = smoke alarm    H = heat alarm    E = extinguisher",
            "Arrow = a door or window you could use to leave",
            "X = something blocking a way out",
            "Dashed line = the walk you timed",
          ],
        },
      },
      { say: "If you have a tape, measure the rooms. If not, pace them out. Walk a known 30 feet, count your steps, and you have your own ruler." },
      {
        say: "Here is how pacing works. One calibration, and then every hallway is a multiplication.",
        board: {
          title: "Pacing",
          lines: [
            "Walk a measured 30 ft: count 12 paces",
            "One pace = 30 / 12 = 2.5 ft",
            "A hall of 44 paces: 44 × 2.5 = 110 ft",
            "Check once against a tape",
          ],
        },
      },
      {
        check: {
          ask: "Your plan is drawn at 1/4 inch to the foot. A hallway measures 6.5 inches on the plan. How long is it?",
          replies: ["13 ft", "26 ft", "6.5 ft", "1.6 ft"],
          right: 1,
          why: "Each quarter inch is one foot, so 6.5 ÷ 0.25 = 26 ft. Mixing up which way to divide is the common slip, so check that the answer is sensible for a hall.",
        },
      },
      { say: "Test each standalone alarm with its button: hold until it sounds. Then read the date on the back. Alarms are replaced after ten years." },
      { say: "Warning: in a dorm or apartment, alarms are often wired to the building. Pressing one can start a real alarm and a fire call. Ask first." },
      { say: "If a standalone alarm is silent, change the battery. Still silent, or over ten years old, it goes on the fix list. Wired ones go to the landlord." },
      {
        say: "Write findings in a table as you go. One row a room is plenty, and the columns follow your five areas.",
        board: {
          title: "Findings table",
          lines: [
            "Room | Alarm? | Age | Two ways out? | Blocked? | Notes",
            "Bedroom 1 | yes | 2021 | door + window | no | window sticks",
            "Hall | no | none | n/a | boxes | needs alarm",
            "Kitchen | yes | 2012 | one door | no | alarm over 10 years",
          ],
        },
      },
      { say: "Time the walk from each bedroom to the outside door at a normal pace with a stopwatch. Never run, and never test with real smoke, flame or candles." },
      { say: "Windows count as exits. A sleeping room needs one that opens wide enough to climb through. Many codes say about 5.7 square feet; check yours." },
      {
        check: {
          ask: "You press an alarm's test button and nothing sounds. The date on the back says 2012. What goes on the fix list?",
          replies: ["Nothing, it just needs a louder button", "Replace the battery and ignore the date", "Paint the cover so it looks new", "Replace the alarm: it is over 10 years old and silent"],
          right: 3,
          why: "Smoke alarms wear out, and ten years is the usual limit. A silent alarm is a failed one: it goes at the top of the list, and a new battery will not fix an old unit.",
        },
      },
      {
        say: "Now the safety rules for the survey itself. They protect you and the people whose place it is.",
        board: {
          title: "Look, do not touch",
          lines: [
            "Never touch a panel or wiring, or use a ladder or roof hatch",
            "Test only standalone alarms; never a building system",
            "No real smoke, flame or candles for any test",
            "Photograph exits and equipment, not people",
            "Keep the plan private: share it only with the owner",
          ],
        },
      },
      {
        check: {
          ask: "You want a photo of your friend's shop for your portfolio. What is the right way?",
          replies: ["Post a full set of photos online right away", "Ask first, blur private details, and keep people out of shots", "Photograph the cash register and safe", "Skip permission, since it is only a plan"],
          right: 1,
          why: "A floor plan shows where people sleep and where things are kept. Ask the owner, leave out people and valuables, and share only what they agree to.",
        },
      },
      { pause: "Any questions before you head out? Remember: look, do not touch, and write it down as you go." },
      {
        solve: {
          title: "Calibrate your pace",
          prompt: "You walk a measured 30 ft in 12 paces. A hallway takes you 44 paces. How long is the hallway?",
          answer: 110,
          unit: "feet",
          hints: [
            "One pace is 30 divided by 12 feet.",
            "Multiply that pace length by 44.",
          ],
          solution: "One pace = 30 / 12 = 2.5 ft. The hall is 44 × 2.5 = 110 ft.",
          after: "A hundred and ten feet. That is a long hall: write it on the plan.",
        },
      },
      {
        solve: {
          title: "Walking time",
          prompt: "From the far bedroom to the front door is 110 ft. At a normal walk of 3 ft/s, how many seconds does the walk take, to the nearest second?",
          answer: 37,
          tolerance: 1,
          unit: "seconds",
          hints: [
            "Time = distance divided by speed.",
            "110 ÷ 3 is about 36.7 seconds.",
          ],
          solution: "Time = 110 / 3 = 36.7 s, about 37 s. That is only the walk. The delay before you start moving comes on top.",
          after: "About 37 seconds of walking. Next lesson we add the delay.",
        },
      },
      {
        code: {
          title: "One finding, well written",
          kind: "write",
          prompt: "Write up one finding from a room in three short parts: what you saw, why it matters, and what to do about it.",
          starter: "The alarm is bad.",
          tests: [
            { name: "Between 40 and 110 words", words: [40, 110] },
            { name: "Says what you saw", uses: "saw|found|noticed|observed", flags: "i" },
            { name: "Says why it matters", uses: "because|matters|risk|means", flags: "i" },
            { name: "Says what to do", uses: "replace|move|clear|add|install|change", flags: "i" },
          ],
          hints: [
            "Start with a fact, with a number or a date if you have one.",
            "Say why it matters in one sentence, then one action, who does it and by when.",
          ],
          solution: "I found a smoke alarm in the hall outside both bedrooms, and the date on its back reads 2012. It also stayed silent when I pressed the test button. This matters because the hall is where smoke would reach the bedrooms first, so a dead alarm gives no warning at night. I recommend we replace it with a new photoelectric alarm this weekend, and test it with the button when it is up. I will do it on Saturday.",
          review: "Look for a fact stated plainly (with a date or number), a reason that links to people's safety, and one specific action with a person and a time.",
          after: "A finding like that is something a landlord or parent can act on today.",
        },
      },
      {
        note: {
          prompt: "List three things you will bring on your walk-through, and one thing you will not do.",
          example: "Plan paper, a pencil and a phone with a stopwatch. I will not touch any wiring or use a ladder.",
        },
      },
      { say: "Next lesson we put your data to the test: a practice drill, a ranked fix list, and a few fixes you make yourself." },
    ],
    recap: [
      "Draw the plan with a key: alarms, extinguishers, exits, blocked paths and the walk you timed.",
      "Calibrate your pace once, then measure halls as paces × pace length. Check against a tape once.",
      "Test standalone alarms with the test button (never a building-wide system), and read the date: replace any over ten years old or any that are silent.",
      "Look, do not touch. Never use real smoke or flame, never touch wiring, and keep photos and plans private.",
    ],
    words: [
      { term: "marked-up plan", means: "A floor plan with alarms, exits and hazards drawn on it" },
      { term: "pace length", means: "The distance of one of your normal steps" },
      { term: "test button", means: "The button on an alarm that checks its horn and circuit" },
      { term: "finding", means: "A fact you recorded that matters for safety" },
      { term: "egress window", means: "A window big enough to climb out of in an emergency" },
    ],
    homework: {
      deed: "Walk your building: draw the plan and fill the findings table",
      how: "1. Draw the floor plan with doors and windows, and add the symbol key. 2. Mark every alarm, extinguisher and exit. 3. Calibrate your pace on 30 ft, then measure the halls. 4. Press the test button on each standalone alarm you may touch and read the dates on all alarms; if your building's alarms are wired to a building system, do not press them, and ask the landlord or RA. 5. Fill in a findings table, one row a room, and time the walk from each bedroom to the door at a normal pace. 6. Take photos of equipment and exits, not people. Do not touch wiring or use ladders.",
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: "fpe302-15",
    title: "Project: test your survey, rank and fix",
    minutes: 13,
    goals: [
      "Test your own work with a practice drill and a second pair of eyes",
      "Rank findings and write fixes that say what, who and when",
      "Make a safe, cheap fix and check that it worked",
    ],
    steps: [
      {
        say: "You have data. Now you try to break your own work. Check that every question is answered, then ask someone else to test your plan.",
        board: {
          title: "FPE 302 · Lesson 15",
          lines: [
            "Find the gaps in your survey",
            "A practice drill with a stopwatch",
            "Rank the fixes, write each as what, who, when",
            "Make one cheap, safe fix and re-check",
          ],
        },
      },
      { say: "First pass. Read your checklist and find the blanks: an alarm with no age, a room not measured, a path you assumed was clear without looking." },
      {
        say: "Second pass is a review. Use this list on your own report, the way a reviewer would.",
        board: {
          title: "Review checklist",
          lines: [
            "Is every question on the scope sheet answered?",
            "Does each finding have a photo, a date or a number?",
            "Does each fix say what, who and when?",
            "Did someone else test the plan?",
            "Is anything claimed that you did not check?",
          ],
        },
      },
      { say: "Be your own skeptic. For every finding, ask how you know. If the answer is I think so, go back and look." },
      { say: "Third pass is a drill. Ask a family member or roommate to follow your escape plan without help, and watch where they hesitate." },
      {
        say: "Run it like a test, with the same steps every time, so you can compare drills later.",
        board: {
          title: "The practice drill",
          lines: [
            "Sound a standalone alarm, or play an alarm sound on a phone",
            "Start the stopwatch when it sounds",
            "Stop it when the person is outside",
            "Walk, never run. No smoke, no flame",
            "Note where they hesitated and why",
          ],
        },
      },
      { say: "Do not coach anyone during the drill. If you help, you are measuring yourself, not your plan." },
      { say: "Fire safety groups warn that a home fire can leave only a few minutes to get out. Two minutes is a common target for a practiced drill." },
      {
        check: {
          ask: "During your drill the stopwatch reads 3 minutes 10 seconds. A common target is 2 minutes. What is the right conclusion?",
          replies: ["The plan is fine, 3 minutes is close", "The plan needs work: find where the time went and fix it", "Run the drill again until it passes by luck", "Skip the target, it is only advice"],
          right: 1,
          why: "A drill that is over target is information. Look for the slow step, often a stuck door, a dark hall or people waiting for each other, and fix that.",
        },
      },
      {
        say: "Now rank. Give each finding a risk score, sort from high to low, and write each fix as an action. Vague advice does not get done.",
        board: {
          title: "A fix worth writing",
          lines: [
            "What: replace the 2012 hall alarm with a new one",
            "Who: Sam, who lives here",
            "When: by Sunday night",
            "Check: press the test button and photograph the date",
            "Not: be more careful with the stove",
          ],
        },
      },
      { say: "Cheap fixes come early when they are safe and yours: a battery, a clear path. Never touch wiring, and never alter what you rent without asking." },
      {
        check: {
          ask: "Which of these is a fix, not just advice?",
          replies: ["Be more careful about fire", "Move the boxes out of the hall by Saturday and photograph it", "Think about alarms sometime", "Try to remember the exit"],
          right: 1,
          why: "A fix names a specific action, a time and a way to check it. The others are wishes. If you cannot check it, it is not a fix.",
        },
      },
      { say: "After each fix, test it. Press the button on the new alarm, photograph the date and write it down. A fix nobody checked is only a hope." },
      {
        lab: {
          title: "Review a sample survey",
          at: 0,
          intro: "Come to the demonstration table. Hollis has a student's sample survey with gaps in it. You play the reviewer and mark it up.",
          steps: [
            {
              do: "Read the sample's alarm table",
              see: "It lists three alarms in good order, with a check mark each. None has an age. The kitchen one looks yellowed.",
            },
            {
              do: "Say what to add",
              ask: "What must the table also show for each alarm?",
              replies: ["The date on the back, to see if it is over ten years old", "The alarm's color", "The room's wall color"],
              right: 0,
              why: "Age is the key fact for an alarm: a working-looking alarm over ten years old still needs replacing. A check mark alone hides it.",
            },
            {
              do: "Read the escape section",
              see: "It says every bedroom has two ways out. The student's own sketch shows one bedroom whose only window is painted shut.",
            },
            {
              do: "Judge the finding",
              ask: "What should the reviewer write?",
              replies: ["Fine, the door counts as one way out", "That bedroom lacks a second way out: rate it high and free the window", "Remove the bedroom from the plan"],
              right: 1,
              why: "A window painted shut is not an exit. The report disagrees with its own sketch, which is exactly what a reviewer must catch. Rate it high, and fix it.",
            },
            {
              do: "Read the fix list",
              see: "Fix 1 says be more careful with the stove. Fix 2 says buy a new alarm. Neither has a person, a date or a way to check.",
            },
          ],
          record: "In your own words: three things a reviewer finds first in a survey, and how you would fix each.",
          after: "Reviewing another person's work is the fastest way to see your own.",
        },
      },
      { pause: "Any questions? Next you work two numbers from a drill and a fix list, and then write your own fixes." },
      {
        solve: {
          title: "Margin in a drill",
          prompt: "In your drill the alarm sounded, you began moving 20 s later, then walked 66 ft to the front door at 3 ft/s. The target for the whole escape is 120 s. How many seconds of margin do you have?",
          answer: 78,
          unit: "seconds",
          hints: [
            "Walking time = 66 ÷ 3. Add the 20 s delay.",
            "Total is 20 + 22 = 42 s. Subtract it from 120.",
          ],
          solution: "Walk = 66 / 3 = 22 s. Total = 20 + 22 = 42 s. Margin = 120 − 42 = 78 s. Real drills run longer, since people hesitate, so the margin is a guide, not a promise.",
          after: "78 seconds on paper. Your own drill with a real person will tell you more.",
        },
      },
      {
        solve: {
          title: "What the fixes cost",
          prompt: "Your fix list is: three smoke alarms at $19 each, one extinguisher at $38 and a door stop at $9. Prices vary by store. What is the total cost?",
          answer: 104,
          unit: "dollars",
          hints: [
            "Three alarms: 3 × 19.",
            "Add the extinguisher and the door stop to that.",
          ],
          solution: "Alarms: 3 × $19 = $57. Extinguisher: $38. Door stop: $9. Total = 57 + 38 + 9 = $104.",
          after: "About a hundred dollars. Compare that with the risk you are fixing.",
        },
      },
      {
        code: {
          title: "Your top three fixes",
          kind: "write",
          prompt: "Write your top three fixes in one short list. Each one must say what to do, who does it and by when.",
          starter: "Fix things.",
          tests: [
            { name: "Between 50 and 130 words", words: [50, 130] },
            { name: "Three numbered items", count: "^\\s*[123][.)]", min: 3, flags: "m" },
            { name: "Says who", uses: "who|I will|Sam|roommate|landlord|owner|will", flags: "i" },
            { name: "Gives dates or days", uses: "by |Saturday|Sunday|Monday|Friday|week", flags: "i" },
          ],
          hints: [
            "Number them 1, 2, 3. Put the highest score first.",
            "Write each as: do this, who does it, by when, and how you will check.",
          ],
          solution: "1. Replace the 2012 hall alarm with a new photoelectric one. I will do it by Sunday night and press the test button to check it.\n2. Clear the boxes from the hall. My roommate and I will do it by Saturday, and I will photograph the clear floor.\n3. Free the painted-shut bedroom window. The landlord will be asked by Friday, and I will test that it opens before we sleep there again.",
          review: "Look for three numbered fixes in score order, each with an action, a person, a date and a check. No vague advice.",
          after: "That list could go straight onto a fridge door and get done.",
        },
      },
      {
        note: {
          prompt: "Write down what you learned from your drill that you could not have learned from the floor plan alone.",
          example: "The hall light was off and the door stuck. A plan does not show that.",
        },
      },
      { say: "Next lesson you finish the project: the two-page report, how to describe it on a résumé, and what to learn next." },
    ],
    recap: [
      "Review your own work: answer every scope question, back each finding with a fact, and let someone else test the plan with a timed drill.",
      "A drill is a test: same steps each time, stopwatch, walk not run, and write down where people hesitated.",
      "Score findings, sort them, and write every fix as an action with a person, a date and a way to check it.",
      "Do cheap, safe fixes first and re-check them. Never touch wiring or change what you rent without asking.",
    ],
    words: [
      { term: "practice drill", means: "A timed run through an escape plan, without smoke or flame" },
      { term: "review", means: "A check of work by someone looking for gaps and mistakes" },
      { term: "margin", means: "How much time or room is left after the requirement is met" },
      { term: "fix", means: "A specific action with a person, a date and a check" },
      { term: "re-check", means: "Testing that a fix really solved the problem" },
    ],
    homework: {
      deed: "Run a practice drill, rank your fixes and make one safe fix",
      how: "1. Review your findings table for blanks and fill them. 2. Ask someone at home to follow your escape plan while you time it, starting with a standalone alarm's test button or an alarm sound on a phone (never a building alarm). Walk, never run, and use no smoke or flame. 3. Score each finding as likelihood times consequence and sort them. 4. Write the top three fixes as what, who and when. 5. Make one cheap fix that is safe and yours, such as a new battery or a cleared path, and photograph the before and after. If the fix changed your escape route, run the drill again and note the new time.",
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: "fpe302-16",
    title: "Project: finish it, show it, and what comes next",
    minutes: 12,
    goals: [
      "Assemble a two-page report that a busy person will read",
      "Describe the project honestly on a résumé and in an interview",
      "Name the next steps for learning fire protection",
    ],
    steps: [
      {
        say: "The last step is making the work easy for someone else to read, and honest about what it is. A survey nobody reads protects nobody.",
        board: {
          title: "FPE 302 · Lesson 16",
          lines: [
            "Assemble the two-page report",
            "A résumé line and a portfolio page",
            "A 90-second interview story",
            "What to learn next",
          ],
        },
      },
      {
        say: "Here is the shape of the report. Two pages, and the first one does the work.",
        board: {
          title: "The two-page report",
          lines: [
            "Page 1: summary and your top three fixes",
            "Page 2: the marked-up plan and a findings table",
            "Evidence: photos and your drill times",
            "Limits: a safety survey, not a code inspection",
            "Your name and the date",
          ],
        },
      },
      { say: "Page one is for busy people. A landlord or a parent may read only that. Put the three fixes there, in order, with who does what and by when." },
      { say: "Page two is for anyone who wants proof: the plan with its key, the table of findings and the drill times before and after your fix." },
      { say: "State the limits in one plain sentence: a student's safety survey, not a code inspection. Honesty protects your credibility, which you will need." },
      {
        say: "Now to describe it. A résumé line has an action verb, what you did, a number and a result. Keep it short and true.",
        board: {
          title: "A résumé line",
          lines: [
            "Verb + what + a number + the result",
            "Surveyed a six-room apartment for fire safety",
            "Mapped alarms and exits, ranked 8 findings by risk",
            "Replaced 2 expired alarms; cleared a blocked exit",
            "Never claim a license or code compliance you do not have",
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line is both strong and honest for this project?",
          replies: ["Certified fire inspector for apartment buildings", "Did some fire stuff for school", "Surveyed a six-room apartment, ranked 8 findings by risk and replaced 2 expired alarms", "Guaranteed my building meets code"],
          right: 2,
          why: "It names an action, a size, a number and a result, and claims nothing beyond what you did. Titles and guarantees you have not earned can end an interview.",
        },
      },
      { say: "For a portfolio, keep it simple: a title, one sentence of purpose, the marked-up plan with private details blurred, and a note on what you learned." },
      {
        say: "In an interview you tell it as a story. The usual shape is called STAR. Keep it to about ninety seconds and lead with the result.",
        board: {
          title: "Tell it with STAR",
          lines: [
            "Situation: the place and why it mattered",
            "Task: what you set out to do",
            "Action: what you did, step by step",
            "Result: what changed, with a number",
            "About 90 seconds. Lead with the result",
          ],
        },
      },
      { say: "Say it out loud once before the interview. The first time always sounds longer in your head than on the clock." },
      {
        check: {
          ask: "An interviewer asks: Could you inspect buildings for the city? What is the honest answer?",
          replies: ["Yes, I did a survey so I am qualified", "Not yet: inspectors are trained and licensed, and I have done one student survey", "No, I do not know anything about fire safety", "I could start tomorrow with no training"],
          right: 1,
          why: "Honesty and ambition together: say what you did, say what the licensed job needs, and say you want to learn it. That is more convincing than overreaching.",
        },
      },
      { say: "Where next? NFPA offers free online access to many standards, and the Society of Fire Protection Engineers publishes guides and runs student chapters." },
      {
        say: "Here is a map of the road ahead for someone who wants to do this for a living.",
        board: {
          title: "What to learn next",
          lines: [
            "Read the scope and definitions of NFPA 13, 72 and 101",
            "Take the next classes: fire dynamics, egress, risk analysis",
            "NICET certification for alarm or water-based systems",
            "The FE exam, then the PE exam in Fire Protection",
            "Join a student chapter of SFPE",
          ],
        },
      },
      {
        lab: {
          title: "A mock interview",
          at: 0,
          intro: "Come to the demonstration table. Hollis will play the interviewer. You have your report in front of you and the clock on the wall.",
          steps: [
            {
              do: "Hollis asks: tell me about a project you did",
              see: "Hollis folds his hands and waits. The clock on the wall starts to run, and you have about ninety seconds.",
            },
            {
              do: "Choose your opening",
              ask: "Which opening is strongest?",
              replies: ["I surveyed a six-room apartment, found a missing bedroom alarm and got it fixed", "It was a project for class once", "It was boring, honestly"],
              right: 0,
              why: "It leads with the result: what you did, what you found and what changed. It also invites the next question, which is what you want.",
            },
            {
              do: "Hollis asks: what would you do differently?",
              see: "You think back over the four sittings. You note that you ran the drill late and could have timed one before the survey.",
            },
            {
              do: "Give a good answer",
              ask: "Which answer helps you most?",
              replies: ["Nothing, it was perfect", "I would time a drill earlier, because it showed me problems the plan did not", "I would never do it again"],
              right: 1,
              why: "A specific, honest improvement shows you learned and you can judge your own work. That is what an interviewer is looking for.",
            },
          ],
          record: "In your own words: the one sentence you want an interviewer to remember about your project.",
          after: "A clear result, an honest limit and one thing you would improve is a strong answer.",
        },
      },
      { pause: "Any questions about finishing? You are almost done. Write the lines you will actually use." },
      {
        code: {
          title: "Your résumé line and your story",
          kind: "write",
          prompt: "Write one résumé line for your project, then a three-sentence interview answer that leads with the result.",
          starter: "I did a fire thing.",
          tests: [
            { name: "Between 50 and 130 words", words: [50, 130] },
            { name: "Begins a line with an action verb", uses: "surveyed|assessed|mapped|reviewed|ranked|timed", flags: "i" },
            { name: "Includes a number", uses: "[0-9]" },
            { name: "Does not claim a license", lacks: "licensed|certified inspector|guarantee", flags: "i" },
            { name: "Names a result", uses: "replaced|fixed|cleared|installed|cut|reduced|changed", flags: "i" },
          ],
          hints: [
            "Résumé line: verb, what, a number, a result.",
            "Interview: result first, then what you did, then what you learned.",
          ],
          solution: "Resume: Surveyed a six-room apartment for fire safety, mapped alarms and exits on a floor plan, ranked 8 findings by risk and replaced 2 expired smoke alarms.\n\nInterview: I made my apartment safer. I found a bedroom with no working alarm and a blocked hall, so I replaced two alarms and cleared the path, and my practice drill dropped from 3 minutes to under 2. I learned that a drill shows problems a floor plan hides.",
          review: "Look for a strong action verb, a number, a real result and an honest tone. The interview answer should lead with the result and name one lesson.",
          after: "Those are lines you can use on a résumé and in the room.",
        },
      },
      {
        explain: {
          ask: "Explain in your own words why the first page of your report holds the summary and top fixes, and why you state the limits.",
          look: ["busy", "first page", "fixes", "limits", "honest"],
          model: "Many readers only see the first page, so it must carry the summary and the top fixes in order. Stating the limits, that this is a student survey and not a code inspection, keeps the report honest and credible.",
        },
      },
      { say: "That is your project, and your class. You can detect, suppress, defend a design and show your work. Next in this series: how people leave a building." },
    ],
    recap: [
      "A two-page report: page one holds the summary and top three fixes, page two the marked-up plan, findings table, evidence and limits.",
      "A résumé line is a verb, what you did, a number and a result, and it never claims a license or code compliance you do not have.",
      "Tell the project as a STAR story in about ninety seconds, leading with the result and naming one thing you would improve.",
      "Next steps: read NFPA 13, 72 and 101, take more classes, consider NICET certification, and work toward the FE and PE exams.",
    ],
    words: [
      { term: "portfolio", means: "A small collection of your work to show a reader" },
      { term: "STAR", means: "Situation, task, action, result: a shape for telling a story" },
      { term: "NICET", means: "An organization that certifies technicians in fire alarm and water-based systems" },
      { term: "FE exam", means: "The Fundamentals of Engineering exam, the first step to an engineering license" },
      { term: "PE license", means: "The license that lets an engineer sign and seal designs" },
    ],
    homework: {
      deed: "Assemble your two-page report, a résumé line and a 90-second story",
      how: "1. Make page one: a summary, your top three fixes with who and when, and a sentence on the limits of the survey. 2. Make page two: the marked-up plan with its key, the findings table and the drill times. 3. Write one résumé line (verb, what, number, result). 4. Write and say aloud a 90-second STAR story, and time it. 5. Show the report to someone, ask for one improvement, make it, and save the final as a PDF.",
      link: "https://www.sfpe.org/",
    },
  },
];

export const EXAM = [
  {
    ask: "A smoke detector has a listed spacing of 30 ft on a flat smooth ceiling. By the basic rule, a ceiling point may be no farther than what from a detector?",
    replies: ["10.5 ft", "15 ft", "30 ft", "21 ft"],
    right: 3,
    why: "The rule is 0.7 times the listed spacing: 0.7 × 30 = 21 ft. That is about half the diagonal of a 30 ft square cell.",
  },
  {
    ask: "A slow smolder in a sofa, then flames. Which statement about detector response is most reliable?",
    replies: ["Photoelectric units tend to respond first to smolder, and ionization to flame", "Ionization always responds first", "Heat detectors respond first in smolder", "All detectors respond at the same moment"],
    right: 0,
    why: "Photoelectric units like large smolder particles; ionization units like the small particles of a flaming fire. Heat detectors need real heat.",
  },
  {
    ask: "A wet sprinkler system is planned for an unheated storage building in a cold climate. What is the likely problem and fix?",
    replies: ["Pipes may freeze; use a dry system", "Pipes may corrode; use deluge", "Nothing, wet systems suit cold buildings", "Pipes are too small; use K = 8.0"],
    right: 0,
    why: "Water in unheated pipe freezes and bursts it. A dry system keeps air in the pipes with the water held back by a valve.",
  },
  {
    ask: "A K = 8.0 head flows 20 gpm. About what pressure does it need? Use Q = K√P.",
    replies: ["2.5 psi", "6.3 psi", "160 psi", "25 psi"],
    right: 1,
    why: "P = (Q/K)² = (20/8)² = 2.5² = 6.25 psi. Many designs require a higher minimum head pressure than that, so check the standard.",
  },
  {
    ask: "In the Hazen-Williams formula, if the flow in a pipe doubles, the friction loss per foot becomes about:",
    replies: ["The same", "Twice as much", "Four times as much", "Eight times as much"],
    right: 2,
    why: "Loss varies as Q to the 1.85 power: 2^1.85 = 3.6, which is close to four times. The pipe must be sized for the flow it carries.",
  },
  {
    ask: "A pool of burning gasoline in an open tank. Which choice is most suitable?",
    replies: ["A solid stream of water from a hose", "A wet-chemical kitchen system", "Foam applied to the surface", "A dry sand pile for sodium"],
    right: 2,
    why: "Foam blankets the surface, blocking vapor and air. Water spreads a floating fuel, and the others fit cooking oil and metal.",
  },
  {
    ask: "A clean-agent system floods a room until inert gas is 40 percent of its volume. What is the room's oxygen then, about?",
    replies: ["40 percent", "20.9 percent", "8 percent", "12.5 percent"],
    right: 3,
    why: "Air is 60 percent of the mix: 0.6 × 20.9 = 12.5 percent oxygen. That is why a person must leave first, with a warning and a delay.",
  },
  {
    ask: "Fine water mist is effective mostly because its droplets:",
    replies: ["Evaporate quickly, absorbing great heat and producing steam", "Are chemically a foam", "Pass through the flame without cooling", "Are heavier than water"],
    right: 0,
    why: "Tiny drops have a large surface for their volume, so they boil off fast. Evaporation soaks up heat, and the steam helps displace oxygen.",
  },
  {
    ask: "Your city has adopted the 2018 edition of NFPA 13, but NFPA has since published a 2022 edition. Which applies to your project?",
    replies: ["The 2022 edition, since it is newest", "Whichever the designer prefers", "Neither, standards are not enforceable", "The 2018 edition the jurisdiction adopted"],
    right: 3,
    why: "A standard binds only through adoption. The adopted edition, plus any local amendments, governs unless the AHJ agrees to another.",
  },
  {
    ask: "A hydrant test: static 90 psi, residual 70 psi at 800 gpm. The flow available at 20 psi residual is closest to:",
    replies: ["800 gpm", "1,600 gpm", "1,000 gpm", "2,000 gpm"],
    right: 1,
    why: "(90 − 20)/(90 − 70) = 3.5. 3.5^0.54 = 1.97. 800 × 1.97 = about 1,580 gpm. That is close to 1,600, the nearest choice.",
  },
  {
    ask: "Smoke detectors are listed at 30 ft spacing. A 40 ft by 40 ft room has a smooth flat ceiling. What is the fewest detectors in an even grid that meets the 0.7 S rule?",
    replies: ["1", "2", "3", "4"],
    right: 3,
    why: "One reaches 28.3 ft to the corners. Two, in cells 20 by 40 ft, reach 22.4 ft. A 2 by 2 grid has 20 by 20 ft cells, with a reach of 14.1 ft, under 21 ft.",
  },
  {
    ask: "A fire alarm sounds at 30 s. People start moving after 75 s, then walk 120 ft at 4 ft/s. What is RSET?",
    replies: ["135 s", "105 s", "225 s", "75 s"],
    right: 0,
    why: "RSET = alarm time + pre-movement + travel = 30 + 75 + (120 / 4 = 30) = 135 s. It must be shorter than the available safe egress time, with a margin.",
  },
  {
    ask: "On a branch line the remote head runs at 16 psi, K = 5.6, and friction to the next head is 1 psi on the same level. About how much does the next head flow?",
    replies: ["22.4 gpm", "21.0 gpm", "23.1 gpm", "24.5 gpm"],
    right: 2,
    why: "The next head sees 16 + 1 = 17 psi, so Q = 5.6 √17 = 5.6 × 4.12 = 23.1 gpm. It flows a little more than the remote head, which flows 22.4 gpm.",
  },
  {
    ask: "Light hazard sprinklers need 300 gpm. The light hazard hose allowance is 100 gpm. At what flow must the supply pressure be checked?",
    replies: ["300 gpm", "400 gpm", "100 gpm", "200 gpm"],
    right: 1,
    why: "Firefighters use the same supply, so the sprinkler flow and the hose allowance add: 300 + 100 = 400 gpm. The supply's pressure falls as the flow rises, so check at the total.",
  },
  {
    ask: "A solvent dike of 800 ft² needs 0.10 gpm/ft² of foam solution at 3 percent for 20 minutes. How many gallons of concentrate?",
    replies: ["80 gallons", "24 gallons", "60 gallons", "48 gallons"],
    right: 3,
    why: "Solution flow is 0.10 × 800 = 80 gpm. Concentrate is 3 percent of that, 2.4 gpm. For 20 minutes: 2.4 × 20 = 48 gallons.",
  },
  {
    ask: "A door fan test of a gas-protected room shows the agent would leak below design concentration in 3 minutes. The standard asks for 10. What should you do?",
    replies: ["Seal the leaks and retest", "Accept it, since 3 minutes is enough", "Raise the design concentration to 12 percent", "Add more cylinders without sealing"],
    right: 0,
    why: "A leaky room cannot hold the agent. More agent does not fix leaks, and too high a concentration is a risk to people. Seal the gaps, especially low ones, and test again.",
  },
  {
    ask: "At acceptance a main drain test residual was 70 psi. Today it is 61 psi at the same static. What should the inspector do?",
    replies: ["Nothing: a 9 psi change is small", "Replace all the sprinkler heads", "Report a 13 percent drop and look for the cause", "Close the main drain for good"],
    right: 2,
    why: "The drop is 9 of 70, about 13 percent, more than the usual 10 percent trigger. The cause might be a partly closed valve, a blockage or a weaker main, and it must be found.",
  },
  {
    ask: "A panel draws 0.20 A in standby and 1.5 A in alarm. Use Ah = (standby × 24 + alarm × 5/60) × 1.2. Which is the smallest standard battery that works?",
    replies: ["4 Ah", "12 Ah", "18 Ah", "7 Ah"],
    right: 3,
    why: "Standby is 0.20 × 24 = 4.8 Ah, alarm is 1.5 × 5/60 = 0.125 Ah. The sum, 4.925, times 1.2 is 5.9 Ah. The next standard size up is 7 Ah.",
  },
  {
    ask: "A developer asks you to delete a fire pump that your calculation shows is needed, to save money. What is the right response?",
    replies: ["Delete it and seal the drawings", "Explain the shortfall in writing, offer alternatives, and decline to seal a design that fails the code", "Ignore the request", "Reduce the hose allowance to make the numbers work"],
    right: 1,
    why: "The engineer holds public safety first. A calm written reply with other ways to meet the demand keeps the relationship, and sealing a noncompliant design would be false.",
  },
  {
    ask: "You finish a student fire safety survey of your apartment. Which résumé line is honest and strong?",
    replies: ["Licensed fire inspector for residential buildings", "Surveyed a six-room apartment and ranked 8 findings by risk; replaced 2 expired smoke alarms", "Made sure my building meets code", "Did a fire project in school"],
    right: 1,
    why: "It names the action, the size, a number and a result, and claims nothing you did not do. A survey by a student is not a license or a code inspection.",
  },
];
