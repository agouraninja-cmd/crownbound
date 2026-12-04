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
            "Example: 1,500 ft³, C = 8, S = 0.163: W = 800 lb",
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
          prompt: "A server room is 2,000 ft³. The design concentration of the clean agent is 7 percent and its specific vapor volume S is 0.163 ft³/lb. Use `W = (V / S) × C / (100 − C)`. How many pounds of agent?",
          answer: 924,
          tolerance: 5,
          unit: "pounds",
          hints: [
            "First V / S = 2,000 / 0.163 = 12,270 lb.",
            "Then multiply by C / (100 − C) = 7 / 93 = 0.0753.",
          ],
          solution: "V / S = 2,000 / 0.163 = 12,270. C / (100 − C) = 7 / 93 = 0.0753. W = 12,270 × 0.0753 = 924 lb. Real designs also add for temperature, altitude and leakage; check NFPA 2001.",
          after: "Nearly half a ton of gas for one room. That is why the quantity must be computed, not guessed.",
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
];
