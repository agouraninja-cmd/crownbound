// FPE 301 — Fire Dynamics. Professor Ruth Wojtasik, the Burn Room (the Beacon
// Hall). How fuels burn (pyrolysis, flash point, flammable limits), heat release
// rate and the t-squared fire, flashover and smoke movement, and compartment
// fires and standard fire tests — how a fire in a room grows and what the
// standard tests measure. Its stations: 0 the demonstration table (the model
// room and its smoke), 1 the burn table (the splint, the sofa test, the wall
// panel on the furnace), 2 the sprinkler rig (not used here: FPE 302's).
// Neighbours: FPE 302 owns detectors and sprinklers, FPE 303 egress, structural
// fire resistance and smoke control. The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "fpe301-1",
    title: "How fuels burn",
    minutes: 13,
    goals: [
      "Explain why flames burn vapors, not solids",
      "Use flash point and flammable limits to judge how easily a fuel ignites",
      "Compare fuels by their heat of combustion",
    ],
    steps: [
      {
        say: "Welcome back to the Burn Room. Goggles on, and I will remind you where the exit is: behind you, left. Today, what actually burns.",
        board: {
          title: "FPE 301 · Lesson 1: How fuels burn",
          lines: [
            "Fire: fast oxidation that gives off heat and light",
            "Flames burn vapors, not solids",
            "Flash point and flammable limits",
            "Heat of combustion: energy per kilogram",
          ],
        },
      },
      { say: "I sifted burned rooms for years. The first question was always the same: what was the fuel, and how did it get hot enough to burn?" },
      {
        say: "You know the fire triangle: heat, fuel and oxygen. Fire engineers add a fourth: the chain reaction inside the flame itself.",
        board: {
          title: "Triangle to tetrahedron",
          lines: [
            "Heat: enough to start and keep it going",
            "Fuel: something that can burn",
            "Oxygen: usually from the air, about 21%",
            "Chain reaction: reactive fragments keep it self-sustaining",
            "Take away any one and the fire stops",
          ],
        },
      },
      { say: "Here is the surprise. A flame does not burn solid wood. It burns gas. Heat breaks the wood down into vapors, and the vapors burn." },
      {
        say: "That breakdown is called pyrolysis. Liquids do something simpler: they evaporate. Either way, the flame feeds on vapor mixed with air.",
        board: {
          title: "What feeds a flame",
          lines: [
            "Solid: heat breaks it down (pyrolysis) into vapors",
            "Liquid: heat evaporates it into vapor",
            "Vapor meets air and burns in the flame",
            "The flame heats the fuel, which makes more vapor",
          ],
        },
      },
      {
        check: {
          ask: "A candle burns. What is the flame actually burning?",
          replies: ["The solid wax", "The wick only", "Wax that melted and then vaporized"],
          right: 2,
          why: "The flame melts wax, the wick draws it up, and heat turns it to vapor. The vapor burns. Solid wax does not burn directly.",
        },
      },
      {
        lab: {
          title: "Vapor, not solid",
          at: 1,
          intro: "Come over to the burn table. Hollis lights a small pilot flame. We will see what really burns when we call something fuel.",
          steps: [
            {
              do: "Hold a pine splint over the pilot flame",
              see: "The splint darkens and pale smoke curls off it. A moment later a flame appears, standing just off the wood, not on the surface.",
            },
            {
              do: "Pull the splint away from the pilot",
              see: "It keeps burning. Its own flame heats the wood, the wood gives off more vapor, and the vapor feeds the flame. That is the loop.",
            },
            {
              do: "Name what is burning",
              ask: "What is the flame on the splint burning?",
              replies: ["Vapors driven off the wood", "The solid wood itself", "Oxygen"],
              right: 0,
              why: "Heat drove vapors off the wood, and those burned in the air just above it. That gap between flame and wood is the sign.",
            },
            {
              do: "Pass the pilot over a dish of diesel",
              see: "Nothing. The pilot sits just over the dish and the liquid does not catch. The diesel is at room temperature, about 70 degrees Fahrenheit.",
            },
            {
              do: "Pass it over a dish of heptane",
              ask: "Heptane, a lab solvent, flashes across at once. Diesel did not. Why?",
              replies: ["Heptane gives off enough vapor at room temperature, diesel does not", "Heptane has oxygen inside it", "Diesel cannot burn"],
              right: 0,
              why: "A liquid burns only when enough vapor sits above it. Heptane makes plenty at 70 degrees. Diesel needs to be warmed well above that first.",
            },
            {
              do: "Set a lid on the burning dish",
              see: "The flame dies in seconds as the air under the lid is used up. You took away oxygen, one side of the triangle.",
            },
          ],
          record: "In your own words: why does diesel not light at room temperature when heptane does?",
          after: "That gap between liquids is what flash point measures. Let us put numbers on it.",
        },
      },
      {
        say: "Flash point is the lowest temperature at which a liquid gives off enough vapor to flash when a flame or spark is near. Lower means easier.",
        board: {
          title: "Flash points (approximate)",
          lines: [
            "Gasoline: about −40°F",
            "Pure ethanol: about 55°F",
            "Ordinary diesel: above about 125°F",
            "Flash point is not the autoignition temperature",
          ],
        },
      },
      { say: "Autoignition is the temperature where the vapor lights with no flame at all. That is far higher. Flash point says how easily a spark finds it." },
      {
        check: {
          ask: "On a 70°F day, which liquid in an open can is ready to flash if a spark comes by?",
          replies: ["Diesel, since it is a heavy fuel", "Gasoline: its flash point is far below 70°F", "Neither without a flame touching it"],
          right: 1,
          why: "Gasoline, at about −40°F, is giving off ignitable vapor even in winter. Diesel at 70°F is below its flash point, so little vapor forms.",
        },
      },
      {
        say: "A second limit: vapor must be mixed with air in the right range. Too lean will not burn. Too rich will not burn either.",
        board: {
          title: "Flammable limits, % in air by volume",
          lines: [
            "Methane (natural gas): about 5% to 15%",
            "Propane: about 2% to 9.5%",
            "Gasoline vapor: about 1.4% to 7.6%",
            "LFL = lower limit, UFL = upper limit",
          ],
        },
      },
      { say: "A gas leak in a closed room starts below the lower limit, then climbs through the burnable range. The kitchen is dangerous long before it is full." },
      {
        solve: {
          title: "How much gas reaches the lower limit",
          prompt: "A kitchen is 4 m × 5 m × 2.5 m. Methane's lower flammable limit is 5% by volume. How many cubic meters of methane, mixed evenly, bring the room to its lower limit?",
          answer: 2.5,
          tolerance: 0.05,
          unit: "m³",
          hints: [
            "First the room's volume: 4 × 5 × 2.5.",
            "The volume is 50 m³. Five percent of it is 0.05 × 50.",
          ],
          solution: "Volume = 4 × 5 × 2.5 = 50 m³. At the lower limit, methane is 5% of it: 0.05 × 50 = 2.5 m³. That is a small leak into a closed room, which is why gas detectors alarm well below it.",
          after: "Two and a half cubic meters. It does not take much, and a spark does the rest.",
        },
      },
      {
        say: "Now what a fuel gives back. The heat of combustion is the energy released per kilogram burned. It is why a pound of plastic is not a pound of wood.",
        board: {
          title: "Heat of combustion (approximate, MJ/kg)",
          lines: [
            "Wood: about 17 to 20",
            "Polyurethane foam: about 25 to 30",
            "Polyethylene plastic: about 43",
            "Gasoline: about 44 · Methane: about 50",
          ],
        },
      },
      { say: "A sofa full of foam and plastic fabric gives more energy per kilogram than a wood chair does, and that energy is released much faster." },
      {
        say: "With plenty of air, a hydrocarbon burns clean to carbon dioxide and water. With too little, you get carbon monoxide and soot: more smoke, more poison.",
      },
      {
        solve: {
          title: "Energy from burning plastic",
          prompt: "A bin of polyethylene plastic, 2 kg, burns completely. Its heat of combustion is about 43 MJ/kg. How much energy is released?",
          answer: 86,
          unit: "MJ",
          hints: [
            "Energy = mass × heat of combustion.",
            "2 kg × 43 MJ/kg = ?",
          ],
          solution: "Energy = 2 kg × 43 MJ/kg = 86 MJ. For scale, that is about 24 kilowatt-hours, close to a day of electricity for a typical U.S. home, released in minutes.",
          after: "Release that over a few minutes and you can see why plastics matter to a fire engineer.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a gasoline puddle burn in winter, but a pool of diesel at the same temperature does not?",
          look: ["flash point", "vapor", "temperature", "ignite"],
          model: "A liquid burns only when enough vapor sits above it. Gasoline's flash point is far below freezing, so it gives off ignitable vapor even in the cold. Diesel's flash point is much higher, so cold diesel makes too little vapor to catch.",
        },
      },
      { pause: PAUSE },
      { say: "So: flames burn vapors. Flash point says how easily vapor forms, the limits how much air it needs, heat of combustion what it gives back." },
    ],
    recap: [
      "A flame burns vapor, not the solid or the liquid. Solids give vapor by pyrolysis, liquids by evaporation.",
      "Flash point is the lowest temperature at which a liquid gives off enough vapor to flash near a flame. Autoignition is much higher.",
      "A vapor burns only between its lower and upper flammable limits in air. Methane's are about 5% and 15%.",
      "Heat of combustion is energy per kilogram. Plastics and foams give far more than wood. Too little air means carbon monoxide and soot.",
    ],
    words: [
      { term: "pyrolysis", means: "heat breaking a solid down into vapors, which then burn" },
      { term: "flash point", means: "the lowest temperature at which a liquid gives off enough vapor to flash near a flame" },
      { term: "autoignition", means: "the temperature at which a vapor lights by itself, with no flame or spark" },
      { term: "flammable limits", means: "the lean and rich edges of the mixture with air that can burn" },
      { term: "heat of combustion", means: "the energy released per kilogram of fuel burned" },
      { term: "incomplete combustion", means: "burning with too little air, making carbon monoxide and soot" },
    ],
    homework: {
      deed: "Find the flash point of three household products",
      how: "Look up the safety data sheet (SDS) for three products at home: rubbing alcohol, lighter fluid or paint thinner, and cooking oil, for example. Section 9 lists the flash point. Write them in order, lowest first. Which would be ready to flash in a cold garage?",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "fpe301-2",
    title: "Heat release rate and fire growth",
    minutes: 14,
    goals: [
      "Compute heat release rate from burning rate and heat of combustion",
      "Use the t-squared model to size a growing fire at a given time",
      "Explain how a fire is measured with oxygen consumption",
    ],
    steps: [
      {
        say: "Last time: what burns. Today: how fast. Fire engineers say the heat release rate is the single most important number about a fire.",
        board: {
          title: "FPE 301 · Lesson 2: Heat release rate",
          lines: [
            "Heat release rate (HRR): energy per second",
            "HRR = burning rate × heat of combustion",
            "Fires grow like t²",
            "Measured by the oxygen they use",
          ],
        },
      },
      {
        say: "HRR is the power of a fire, in kilowatts. One kilowatt is one kilojoule every second. A bigger HRR means hotter, faster, and less time to get out.",
        board: {
          title: "How big is a fire?",
          lines: [
            "A candle: about 0.08 kW (80 watts)",
            "A space heater: about 1.5 kW",
            "A wastebasket fire: on the order of 100 kW",
            "A sofa: roughly 1,000 to 3,000 kW (1 to 3 MW)",
          ],
        },
      },
      { say: "A sofa fire can be a thousand times a space heater. And the sofa numbers vary widely, which is why Amara measures them instead of guessing." },
      {
        say: "Here is the formula. Mass loss rate is how many kilograms per second the fuel gives up. Chi is the share that actually burns completely.",
        board: {
          title: "HRR from the fuel",
          lines: [
            "Q = ṁ × ΔHc × χ",
            "Q: HRR in kW (kJ per second)",
            "ṁ: mass burning rate, kg/s",
            "ΔHc: heat of combustion, kJ/kg",
            "χ: combustion efficiency, 0 to 1",
          ],
        },
      },
      { say: "Worked example. Foam burns at 0.02 kg per second, with 25,000 kJ per kilogram, burning fully. Q = 0.02 × 25,000 = 500 kW." },
      { say: "If only 80% burns completely, because the fire is short of air, Q = 500 × 0.8 = 400 kW. The rest leaves as smoke and carbon monoxide." },
      {
        check: {
          ask: "Fuel A and fuel B both burn at 0.01 kg/s. A gives 44,000 kJ/kg and B gives 18,000. Which fire has the larger HRR?",
          replies: ["A: 440 kW against 180 kW", "B: lighter fuels burn hotter", "They match: the burning rate is equal"],
          right: 0,
          why: "Q = burning rate × heat of combustion, so A is 0.01 × 44,000 = 440 kW and B is 180 kW. Same mass burning, very different power.",
        },
      },
      {
        say: "How do labs measure it? Burning uses oxygen, and for almost any common fuel about 13.1 megajoules are released for each kilogram of oxygen used.",
        board: {
          title: "Oxygen consumption calorimetry",
          lines: [
            "All the smoke goes up a hood and a duct",
            "Measure oxygen drop and flow in the duct",
            "About 13.1 MJ released per kg of oxygen used",
            "Works for plastics, wood, foam, sofas",
          ],
        },
      },
      {
        say: "Now growth. In the early stage a fire's HRR climbs roughly with the square of time. That is the t-squared fire, and codes use it everywhere.",
        board: {
          title: "The t² fire",
          lines: [
            "Q = α t²   (Q in kW, t in seconds)",
            "Slow α = 0.0029 · Medium α = 0.0117",
            "Fast α = 0.0469 · Ultrafast α = 0.1876",
            "Double the time: four times the HRR",
          ],
        },
      },
      { say: "Slow, medium, fast and ultrafast are standard classes. Thick wood grows slowly, ordinary furniture medium to fast, foam and stacked plastic fast." },
      { say: "Take a fast fire. At 60 seconds, Q = 0.0469 × 60² = 169 kW. At 120 seconds, Q = 0.0469 × 14,400 = 675 kW. Twice the time, four times the power." },
      {
        check: {
          ask: "A fire follows Q = α t² and is 40 kW at 30 seconds. About how big is it at 90 seconds?",
          replies: ["About 120 kW", "About 360 kW", "About 1,080 kW"],
          right: 1,
          why: "Tripling the time multiplies Q by 3² = 9. So 40 kW becomes 360 kW. Three times the time is nine times the power, not three times.",
        },
      },
      {
        lab: {
          title: "A sofa on the calorimeter",
          at: 1,
          intro: "Come over to the burn table. Amara has a foam sofa under the hood, hooked to the calorimeter. Watch the curve on the screen.",
          steps: [
            {
              do: "Light the sofa's arm",
              see: "For the first minute almost nothing: a small flame, a plume of smoke. The curve barely lifts off zero.",
            },
            {
              do: "Read the curve at one minute",
              see: "Amara reads it: about 100 kW. The line is already bending upward, steeper every few seconds.",
            },
            {
              do: "Predict two minutes",
              ask: "If the fire follows a t-squared curve, about what is the HRR at 2 minutes?",
              replies: ["About 400 kW", "About 200 kW", "About 100 kW"],
              right: 0,
              why: "Q grows with time squared. Doubling the time multiplies it by 2², which is 4. So 100 kW becomes about 400 kW.",
            },
            {
              do: "Watch to the peak",
              see: "The curve climbs through 1,000 kW and peaks near 2,000 kW at five minutes, then falls as the foam is used up.",
            },
            {
              do: "Name what limits it",
              ask: "This sofa burned in the open, with all the air it wanted. What limited the fire?",
              replies: ["The fuel and its exposed surface", "The air supply", "The size of the hood"],
              right: 0,
              why: "With air to spare, the fire was fuel-controlled: it grew as fast as flame could spread over surface. Inside a closed room, air would start to limit it.",
            },
            {
              do: "Compare with a wooden chair",
              ask: "The chair peaks near 300 kW, and later than the sofa. Which gives people in a room less time to get out?",
              replies: ["The sofa: it climbs faster and higher", "The chair: it burns longer", "They are the same, both are furniture"],
              right: 0,
              why: "Time to escape depends on how fast a fire grows and how big it gets. The foam sofa is faster and bigger, so it leaves much less time.",
            },
          ],
          record: "In your own words: why does a doubling of the time make a t-squared fire four times as big?",
          after: "Good. Remember that curve: slow start, steep middle. Most escapes are won or lost in the slow start.",
        },
      },
      {
        say: "Why does a fire grow? Heat spreads to nearby fuel by conduction, convection and, in a room, mostly by radiation from the flames.",
        board: {
          title: "Heat flux and ignition",
          lines: [
            "Heat flux: power per area, in kW/m²",
            "Midday sun: about 1 kW/m²",
            "Wood ignites with a pilot near 10 to 13 kW/m²",
            "Radiation weakens quickly with distance",
          ],
        },
      },
      { say: "A burning chair can ignite a curtain a meter away from across the gap, with no touching. Distance and clear space slow a fire down." },
      {
        say: "The t-squared curve fits early growth. Later, air or fuel decides: fuel-controlled with air to spare, ventilation-controlled when air is short.",
      },
      {
        solve: {
          title: "HRR of a burning cushion",
          prompt: "Polyurethane foam burns at 0.04 kg/s. Its heat of combustion is 25 MJ/kg (25,000 kJ/kg). Combustion is 80% complete (χ = 0.8). What is the HRR?",
          answer: 800,
          unit: "kW",
          hints: [
            "Q = ṁ × ΔHc × χ. Use kJ/kg so Q comes out in kW.",
            "0.04 × 25,000 = 1,000 kW if burning were complete. Now take 80% of that.",
          ],
          solution: "Q = 0.04 kg/s × 25,000 kJ/kg × 0.8 = 800 kW. Without the efficiency factor it would be 1,000 kW.",
          after: "Eight hundred kilowatts from one cushion. A whole sofa is several times that.",
        },
      },
      {
        solve: {
          title: "A fast fire at 90 seconds",
          prompt: "A fast fire has α = 0.0469 kW/s². Using Q = α t², what is its HRR at 90 seconds?",
          answer: 380,
          tolerance: 1,
          unit: "kW",
          hints: [
            "Square the time first: 90 × 90.",
            "90² = 8,100. Now multiply by 0.0469.",
          ],
          solution: "Q = 0.0469 × 90² = 0.0469 × 8,100 = 379.9, about 380 kW. At 60 seconds it was only 169 kW, so thirty more seconds more than doubled it.",
          after: "Growth like this feels slow, and then it is not. That is the danger.",
        },
      },
      {
        note: {
          prompt: "Write the t² formula and the four growth classes in your own words, and what each one means for a person trying to leave a room.",
          example: "Q = α t². A fast fire gives me roughly 90 seconds before it is a few hundred kW.",
        },
      },
      { pause: PAUSE },
      { say: "Learn that curve, and you can size a fire at any minute. Next, what happens when it grows enough to take a whole room with it." },
    ],
    recap: [
      "Heat release rate is fire power in kW. Q = ṁ × ΔHc × χ: burning rate, heat of combustion and combustion efficiency.",
      "Labs measure HRR from oxygen consumption: about 13.1 MJ released per kilogram of oxygen used.",
      "Early fire growth follows Q = α t². Fast fires have α = 0.0469 kW/s². Doubling the time makes the fire four times bigger.",
      "Fires spread by radiation to nearby fuel. A fire is fuel-controlled with air to spare, and ventilation-controlled when air runs short.",
    ],
    words: [
      { term: "heat release rate", means: "the power of a fire in kilowatts: the energy it gives off each second" },
      { term: "combustion efficiency", means: "the share of the fuel's energy actually released in burning, from 0 to 1" },
      { term: "t-squared fire", means: "a growth model where HRR equals a constant times time squared" },
      { term: "heat flux", means: "heat power falling on a surface, in kilowatts per square meter" },
      { term: "fuel-controlled", means: "a fire with plenty of air, limited only by its fuel" },
      { term: "ventilation-controlled", means: "a fire limited by how much air can reach it" },
    ],
    homework: {
      deed: "Build a t² growth table in a spreadsheet",
      how: "In a spreadsheet, list times from 0 to 600 seconds in steps of 30. Using Q = α t², compute the HRR for slow (0.0029), medium (0.0117), fast (0.0469) and ultrafast (0.1876). Chart them. At about what time does each reach 1,000 kW?",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "fpe301-3",
    title: "Flashover and smoke movement",
    minutes: 14,
    goals: [
      "Describe the plume, ceiling jet and hot layer in a room fire",
      "Estimate the fire size needed for flashover with an opening",
      "Tell flashover from backdraft and explain why smoke travels",
    ],
    steps: [
      {
        say: "Today the moment that decides a room fire. Before it, people can escape. After it, nobody in the room can.",
        board: {
          title: "FPE 301 · Lesson 3: Flashover and smoke",
          lines: [
            "Plume, ceiling jet, hot layer",
            "Flashover: the whole room ignites",
            "How big a fire flashover needs",
            "Smoke: why it travels, and why it kills",
          ],
        },
      },
      {
        say: "Start with what a fire does to the air above it. Hot gas rises in a column, the plume, and pulls room air in as it climbs.",
        board: {
          title: "A fire in a room",
          lines: [
            "Plume: hot gas rising above the fire",
            "Ceiling jet: it spreads out under the ceiling",
            "Hot layer: smoke fills the room from the top down",
            "Cool, clear air stays below, for now",
          ],
        },
      },
      { say: "The hot layer is not passive. It glows with heat and radiates down onto everything below, warming each surface and each person." },
      {
        say: "Flashover is when that radiation gets strong enough to ignite almost every combustible in the room at about the same time.",
        board: {
          title: "Flashover",
          lines: [
            "Hot layer reaches roughly 500 to 600°C",
            "Heat flux at the floor about 20 kW/m²",
            "Everything flammable ignites nearly at once",
            "Not survivable for anyone in the room",
          ],
        },
      },
      {
        check: {
          ask: "Which best describes flashover?",
          replies: ["A fire jumping out of a window", "A sudden shift where radiation from the hot layer ignites the room's contents", "A burst of flame when a door is opened"],
          right: 1,
          why: "Flashover is a transition in the room. The hot layer radiates heat down until nearly everything lights. The burst when a door is opened is a different event: backdraft.",
        },
      },
      {
        lab: {
          title: "Smoke in the model room",
          at: 0,
          intro: "Come to the demonstration table. This glass-fronted model room has a small fire and a smoke generator. Watch where the smoke goes.",
          steps: [
            {
              do: "Light the small fire in the corner",
              see: "A thin column of smoke rises straight up, widening as it climbs, then spreads sideways along the ceiling in every direction.",
            },
            {
              do: "Wait a minute",
              see: "A gray layer builds under the ceiling and thickens downward. Beneath it the air is clear. The edge between them is sharp.",
            },
            {
              do: "Plan a way across the room",
              ask: "You must cross the room. Where do you stay?",
              replies: ["Low, under the smoke layer", "Standing upright", "At the ceiling line"],
              right: 0,
              why: "The layer is hot and holds the toxic gas. Staying below it keeps you in cooler, cleaner air for as long as the layer is still high.",
            },
            {
              do: "Open the door of the model",
              see: "Smoke streams out through the top of the doorway. Clear air flows in along the bottom. At one height between them, nothing moves.",
            },
            {
              do: "Say where the air comes in",
              ask: "Where does fresh air enter the burning room?",
              replies: ["Through the lower part of the opening", "Through the top of the opening", "Evenly all across it"],
              right: 0,
              why: "Hot gas is lighter, so it leaves at the top. Cool air replaces it from below. The still height between is called the neutral plane.",
            },
            {
              do: "Add a second fuel tray",
              see: "The layer drops fast, the glass above grows too hot to touch, and Hollis steps back. The fire is now feeding itself from its own heat.",
            },
          ],
          record: "In your own words: why does smoke leave at the top of an open doorway and air come in at the bottom?",
          after: "That one-way flow through an opening is what sets the fire's size, as you are about to see.",
        },
      },
      {
        say: "An opening in a room feeds a fire air. A rule of thumb from experiments: the heat release rate needed for flashover grows with the opening.",
        board: {
          title: "A rule for flashover (Babrauskas)",
          lines: [
            "Q = 750 × A × √H",
            "Q: HRR needed for flashover, kW",
            "A: area of the opening, m²",
            "H: height of the opening, m",
            "A rough guide, not an exact threshold",
          ],
        },
      },
      { say: "Worked example. A window 1 m wide and 1 m high: A = 1, H = 1, so Q = 750 kW. A small room with a window flashes over with a fairly small fire." },
      { say: "Put that with last lesson. A fast fire reaches 750 kW at t = √(750 ÷ 0.0469) = about 126 seconds, a little over two minutes." },
      { say: "That is why alarms and exits matter so much. From first flame to flashover can be a few minutes in a modern furnished room." },
      {
        say: "Now a look at smoke, the thing that actually kills most people in fires. It blinds, it burns the lungs, and its gases poison.",
        board: {
          title: "What smoke does",
          lines: [
            "Blocks sight: hard to find the exit",
            "Hot gas burns airways and skin",
            "Carbon monoxide binds to blood and crowds out oxygen",
            "A few breaths can leave a person unable to move",
          ],
        },
      },
      {
        say: "What moves smoke through a building? Several forces, and in a tall building they are strong.",
        board: {
          title: "Why smoke travels",
          lines: [
            "Buoyancy: hot gas rises",
            "Expansion: heated gas takes more room",
            "Stack effect: warm air rises in tall shafts",
            "Wind and the ventilation system push it too",
          ],
        },
      },
      { say: "In winter, a tall building acts like a chimney. Warm air rushes up stairwells and elevator shafts, and smoke from a lower fire can follow it." },
      { say: "Backdraft is different. A fire in a sealed room uses up its air. Open the door and fresh air reaches the hot gas, which ignites in a violent burst." },
      {
        check: {
          ask: "A firefighter sees a sealed room with sooty windows, smoke being pulled in and out around the door, and a hot door. What is the danger?",
          replies: ["Flashover, since the room is burning hot", "Backdraft: opening the door may feed the fire a burst of air", "None: the fire has gone out"],
          right: 1,
          why: "Smoke pulsing around a sealed, hot room is the classic backdraft sign. The fire is starved of air, and a new opening can set off a sudden burst of flame.",
        },
      },
      {
        solve: {
          title: "Flashover size for a doorway",
          prompt: "A room has one doorway 0.9 m wide and 2.0 m high. Using Q = 750 × A × √H, with A the opening's area and H its height, what HRR may cause flashover? Round to the nearest kW.",
          answer: 1909,
          tolerance: 5,
          unit: "kW",
          hints: [
            "The area A is 0.9 × 2.0 = 1.8 m². The height H is 2.0 m.",
            "√2.0 = 1.414. Q = 750 × 1.8 × 1.414.",
          ],
          solution: "A = 0.9 × 2.0 = 1.8 m². √H = √2.0 = 1.414. Q = 750 × 1.8 × 1.414 = 1,909 kW, about 1.9 MW.",
          after: "About 1.9 megawatts. Now let us find the time that takes.",
        },
      },
      {
        solve: {
          title: "Time to flashover",
          prompt: "A medium t² fire has α = 0.0117 kW/s². Using t = √(Q ÷ α), how many seconds until it reaches 1,909 kW? Round to the nearest second.",
          answer: 404,
          tolerance: 3,
          unit: "seconds",
          hints: [
            "t = √(1,909 ÷ 0.0117). Divide first.",
            "1,909 ÷ 0.0117 is about 163,000. Take the square root.",
          ],
          solution: "1,909 ÷ 0.0117 = 163,160. √163,160 = 404 s, about 6.7 minutes. A fast fire (α = 0.0469) would take only about 202 s, a little over 3 minutes.",
          after: "Seven minutes for a medium fire, three for a fast one. Know which you are dealing with.",
        },
      },
      {
        explain: {
          ask: "In your own words: what is the difference between flashover and backdraft?",
          look: ["radiation", "ignite", "air", "sealed", "door"],
          model: "Flashover is when heat radiating from the hot layer ignites nearly everything in a room at once. Backdraft is when a starved fire in a sealed room gets fresh air, for example from an opened door, and the hot gas ignites in a violent burst.",
        },
      },
      { pause: PAUSE },
      { say: "Now you know the clock on a room fire: slow start, steep middle, flashover, with smoke ahead all the way. Next, the tests that measure it." },
    ],
    recap: [
      "A fire sends up a plume, a ceiling jet and a growing hot layer that fills the room from the top down.",
      "Flashover is the shift when the hot layer's radiation ignites nearly everything in the room: about 500 to 600°C aloft and about 20 kW/m² at the floor.",
      "Babrauskas's rule, Q = 750 A √H, gives the HRR for flashover from the opening. Pair it with Q = α t² to get a time.",
      "Smoke blinds and poisons. It moves by buoyancy, expansion, stack effect and wind. Backdraft is a different event: fresh air entering a starved room.",
    ],
    words: [
      { term: "plume", means: "the column of hot gas rising above a fire" },
      { term: "hot layer", means: "the smoky, hot gas that collects under a ceiling and deepens downward" },
      { term: "flashover", means: "the transition where nearly all fuel in a room ignites at once" },
      { term: "neutral plane", means: "the height in an opening where air neither enters nor leaves" },
      { term: "stack effect", means: "air rising through tall shafts because it is warmer than outside" },
      { term: "backdraft", means: "a burst of flame when fresh air reaches a hot, air-starved, sealed room" },
    ],
    homework: {
      deed: "Estimate the flashover HRR of your room and map two exits",
      how: "Measure the width and height of the biggest opening in your room, a door or a window. Compute A = width × height, then Q = 750 × A × √height in kW. Then sketch your room and mark two ways out. Could you reach each in the dark?",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "fpe301-4",
    title: "Compartment fires and fire tests",
    minutes: 14,
    goals: [
      "Describe the stages of a compartment fire and what controls the last ones",
      "Read the standard time-temperature curve and a fire-resistance result",
      "Name the tests that rate materials: the room-corner test and the cone calorimeter",
    ],
    steps: [
      {
        say: "Last lesson ended at flashover. Today we follow the whole fire in a room, and then the tests that engineers use to compare materials.",
        board: {
          title: "FPE 301 · Lesson 4: Compartment fires and tests",
          lines: [
            "Stages: growth, flashover, full burn, decay",
            "The standard time-temperature curve",
            "A fire-resistance test, read step by step",
            "Reaction-to-fire tests",
          ],
        },
      },
      {
        say: "A fire in a closed room goes through stages. Each has its own physics, and each one asks something different of a building.",
        board: {
          title: "A compartment fire",
          lines: [
            "Growth: small, t² climb, fuel-controlled",
            "Flashover: the transition, a few minutes in",
            "Fully developed: whole room burning, air-limited",
            "Decay: fuel runs low, temperature falls",
          ],
        },
      },
      { say: "Once the room is fully developed, the air through the openings sets the burning rate. Gas temperatures run near 1,000°C." },
      { say: "In decay the fuel runs low and the temperature falls. But the room stays hot for a long time, and a window breaking can feed it fresh air." },
      { say: "How long it burns depends on the fuel load: the total energy of the contents, per floor area. More fuel and a smaller opening mean a longer fire." },
      {
        check: {
          ask: "A fully developed fire is raging in a room. What mainly sets how fast it burns?",
          replies: ["How much air flows through the openings", "How many people are inside", "The color of the walls"],
          right: 0,
          why: "In a fully developed fire, the fuel is plentiful and air is short. The openings control the burning rate. That is ventilation-controlled burning.",
        },
      },
      {
        say: "Engineers cannot burn every building. So they use standard tests: the same fire every time, so results can be compared.",
        board: {
          title: "The standard fire (ISO 834)",
          lines: [
            "T = 20 + 345 × log₁₀(8t + 1)   (°C, t in minutes)",
            "5 min: 576°C · 30 min: 842°C",
            "60 min: 945°C · 120 min: 1,049°C",
            "ASTM E119 in the U.S. is a very similar curve",
          ],
        },
      },
      { say: "That curve is not a real fire. It is a furnace schedule, hot and steady, that every lab can repeat. A real room fire may be hotter or cooler." },
      {
        lab: {
          title: "A fire-resistance test on a wall panel",
          at: 1,
          intro: "Come over to the burn table. Amara has a wall panel on the test furnace. We will read it the way a lab reads a rating test.",
          steps: [
            {
              do: "Start the furnace on the standard curve",
              see: "The burners follow the standard curve. At 30 minutes the furnace reads about 1,550 degrees Fahrenheit, as the standard requires.",
            },
            {
              do: "Read the cool side",
              see: "Thermocouples on the unexposed face start at 70°F. The average climbs: 150°F at 30 minutes, 250°F at 50 minutes, 330°F at 58 minutes.",
            },
            {
              do: "Find the insulation limit",
              ask: "The standard allows an average rise of 250°F. Starting at 70°F, at what average reading is the limit reached?",
              replies: ["320°F", "250°F", "395°F"],
              right: 0,
              why: "70 + 250 = 320°F. The 250 is the rise, not the reading. A single-point limit of a 325°F rise would be 395°F, but that is a different limit.",
            },
            {
              do: "Check the wall for flames and gaps",
              see: "No flame through the joints. A cotton pad held to a crack on the cool side does not ignite. The wall still carries its load.",
            },
            {
              do: "Decide the rating",
              ask: "The wall held load and integrity but its cool side passed 320°F at 57 minutes. What rating can it earn?",
              replies: ["Less than one hour: it failed the insulation limit at 57 minutes", "One hour", "Two hours"],
              right: 0,
              why: "Ratings are for the time all three criteria hold. It failed at 57 minutes, so it does not earn a one-hour rating, even though it was close.",
            },
            {
              do: "Ask what the rating means",
              ask: "A different wall earns a one-hour rating. Does it survive an hour of any real fire?",
              replies: ["No: it passed an hour of the standard test fire", "Yes, in any building fire", "Yes, as long as sprinklers work"],
              right: 0,
              why: "The rating is how long it passed the standard test, in that furnace. A real fire may be hotter or cooler, so the rating compares walls rather than predicting one.",
            },
          ],
          record: "In your own words: what does a one-hour fire rating really tell you, and what does it not?",
          after: "A rating is a comparison made under fixed conditions. How a structure behaves is a longer story: FPE 303 picks it up.",
        },
      },
      {
        say: "Walls are tested on how long they hold. Materials like carpet, panelling and foam are tested on how they feed a fire.",
        board: {
          title: "Reaction-to-fire tests",
          lines: [
            "Cone calorimeter: a small sample under a heater",
            "   time to ignite, HRR, smoke, from oxygen use",
            "Room-corner test (ISO 9705, NFPA 286)",
            "   lines a room, burns a corner: does it flash over?",
            "Steiner tunnel (ASTM E84): flame spread index",
          ],
        },
      },
      { say: "The room-corner test builds a small room lined with the material, lights a burner in the corner, and watches. Flashover, or not, is the result." },
      { say: "The tunnel test gives a flame spread index: red oak is 100 and cement board is 0. In the U.S. codes, Class A is 0 to 25, the slowest spread." },
      { say: "Amara's rule is mine too. One fire proves little. Ten that agree prove something. Always ask how many tests, on what samples, to which standard." },
      {
        check: {
          ask: "A product has one test report: a single sample passed in one lab. What should a careful engineer ask?",
          replies: ["Nothing: a pass is a pass", "How many samples, which standard, and did repeats agree?", "Which color the sample was"],
          right: 1,
          why: "A single result can be luck or a lucky sample. Good engineers ask the standard, the size of the specimen and whether repeat tests agreed.",
        },
      },
      {
        solve: {
          title: "The standard curve at 30 minutes",
          prompt: "Use the standard curve T = 20 + 345 × log₁₀(8t + 1), with T in °C and t in minutes. What is the furnace temperature at t = 30 minutes? (log₁₀ 241 = 2.382.)",
          answer: 842,
          tolerance: 3,
          unit: "°C",
          hints: [
            "8t + 1 = 8 × 30 + 1 = 241.",
            "log₁₀ 241 = 2.382. Now 345 × 2.382, then add 20.",
          ],
          solution: "8 × 30 + 1 = 241. log₁₀ 241 = 2.382. 345 × 2.382 = 821.8. Add 20: 841.8, about 842°C (1,548°F).",
          after: "About 1,550 degrees Fahrenheit: that matches the furnace reading you saw at the burn table.",
        },
      },
      {
        solve: {
          title: "How long a room fire burns",
          prompt: "A room's contents hold 1,800 MJ of fuel energy. A fully developed fire burns at 3 MW (3 MJ per second). About how many minutes will the fuel last, burning at that rate?",
          answer: 10,
          unit: "minutes",
          hints: [
            "Time = energy ÷ power. 1,800 MJ ÷ 3 MJ/s gives seconds.",
            "1,800 ÷ 3 = 600 seconds. Convert to minutes.",
          ],
          solution: "Time = 1,800 MJ ÷ 3 MJ/s = 600 s = 10 minutes. Real fires rise and fall, but this tells you the order of magnitude of the burn.",
          after: "Ten minutes fully developed. Add the growth before it and the decay after.",
        },
      },
      {
        note: {
          prompt: "Write down the three limits a fire-resistance test checks, and one reason a rating is not the same as how long a wall lasts in a real fire.",
          example: "Load, integrity, insulation. The furnace is a fixed curve, so real fires differ.",
        },
      },
      { pause: PAUSE },
      { say: "You can now follow a fire from the first flame to its decay, and read the tests behind every code. Fire codes are written from exactly this." },
    ],
    recap: [
      "A compartment fire goes through growth, flashover, full burn and decay. In full burn the openings set the rate: it is ventilation-controlled.",
      "The standard fire is a repeatable furnace curve, T = 20 + 345 log₁₀(8t + 1) in °C: 842°C at 30 minutes, 945°C at 60.",
      "A fire-resistance rating is the time a wall passes the standard test. It compares walls and is not a promise for a real fire.",
      "The cone calorimeter and the room-corner test judge how materials feed a fire. One result proves little: ask for the standard and the repeats.",
    ],
    words: [
      { term: "fuel load", means: "the total energy of the combustible contents of a room, per floor area" },
      { term: "fully developed fire", means: "a room fire burning everywhere, with its rate set by the air through its openings" },
      { term: "standard fire curve", means: "a fixed furnace temperature schedule used to compare walls and floors" },
      { term: "fire-resistance rating", means: "the hours a wall or floor passed the standard test" },
      { term: "cone calorimeter", means: "a lab device that burns a small sample under a heater and measures its HRR" },
      { term: "room-corner test", means: "a test that burns a corner of a lined room to see whether it flashes over" },
    ],
    homework: {
      deed: "Find a fire-rated door label and read its rating",
      how: "Look for fire doors in a stairwell or hallway in your building. Most have a metal label on the hinge edge. Write down the rating, such as 20 minutes, 45 minutes or 1 hour, and the lab or standard named. What would the label tell a firefighter?",
    },
  },
];

export const EXAM = [
  {
    ask: "A pool of liquid sits at 60°F. Its flash point is 140°F. A spark falls into the open pool. What is most likely?",
    replies: ["It flashes at once, because a spark ignites any liquid", "It does not ignite: too little vapor forms below the flash point", "It explodes, since the liquid is dense", "It burns only if the room is above 200°F"],
    right: 1,
    why: "Below its flash point a liquid gives off too little vapor to catch. That is why a cold diesel pool shrugs off a spark, while gasoline does not.",
  },
  {
    ask: "Think of a wooden log burning in a fireplace. What are the visible flames burning?",
    replies: ["The solid wood directly", "The carbon dioxide leaving the log", "Vapors that heat drove off the wood", "The ash left behind"],
    right: 2,
    why: "Heat breaks the wood down, pyrolysis, and the vapors burn in the air above it. The glowing char beneath burns differently, but the flames feed on vapor.",
  },
  {
    ask: "A closed room is 60 m³. A gas has a lower flammable limit of 5% by volume. How much gas, mixed evenly, brings the room to that limit?",
    replies: ["0.3 m³", "5 m³", "12 m³", "3 m³"],
    right: 3,
    why: "5% of 60 m³ is 0.05 × 60 = 3 m³. Remember: the limit is a percentage of the air's volume, not a number of cubic meters.",
  },
  {
    ask: "A fuel burns at 0.05 kg/s and its heat of combustion is 20,000 kJ/kg. Burning is complete. What is the HRR?",
    replies: ["400 kW", "1,000 kW", "4,000 kW", "20,000 kW"],
    right: 1,
    why: "Q = ṁ × ΔHc × χ = 0.05 × 20,000 × 1 = 1,000 kW, or 1 MW. Using kJ per kg and kg per second gives kilowatts directly.",
  },
  {
    ask: "A fire follows Q = α t² and is 150 kW at 60 seconds. About how big is it at 120 seconds?",
    replies: ["About 600 kW", "About 300 kW", "About 450 kW", "About 150 kW"],
    right: 0,
    why: "Doubling the time multiplies HRR by 2², which is 4. So 150 kW becomes about 600 kW. A straight line would give 300, but the growth curves up.",
  },
  {
    ask: "A calorimeter finds that a burning couch uses 0.05 kg of oxygen each second. About what is its HRR? (About 13.1 MJ per kg of oxygen.)",
    replies: ["About 65 kW", "About 260 kW", "About 655 kW", "About 13,100 kW"],
    right: 2,
    why: "HRR ≈ 13.1 MJ/kg × 0.05 kg/s = 0.655 MJ/s, about 655 kW. The same value of 13.1 MJ per kg of oxygen works for most common fuels.",
  },
  {
    ask: "In a room fire, which set of conditions matches flashover?",
    replies: ["Slow smoke, cool floor, a candle-size flame", "A small fire with its door closed and nothing burning", "A hot layer of about 500°C only at the window", "A hot layer near 500 to 600°C and about 20 kW/m² at the floor, igniting the contents"],
    right: 3,
    why: "Flashover is the transition when the hot layer radiates strongly enough to ignite the room's contents nearly at once. Those temperature and flux values are the usual markers.",
  },
  {
    ask: "A firefighter finds a sealed, sooty, hot room whose smoke is pulsing at the door gap. Opening the door risks...",
    replies: ["Flashover, since air cools the room", "Backdraft: a violent burst when fresh air reaches the starved fire", "Nothing: smoke only leaves the room", "A stack effect that sucks the fire out"],
    right: 1,
    why: "A starved fire in a sealed room can ignite violently when air arrives. Flashover needs no new air; backdraft needs it.",
  },
  {
    ask: "In winter, why does smoke from a fire on a low floor of a tall building often reach the top floors by the stairs?",
    replies: ["Smoke is heavier than air and falls", "The fire alarm pushes it up", "The stack effect: warm air in the shafts rises like a chimney", "Winter fires always burn hotter"],
    right: 2,
    why: "In a tall building in cold weather, air inside is warmer than outside and rises through stairs and shafts. Smoke from a lower floor is carried up the same path.",
  },
  {
    ask: "A wall earns a two-hour fire-resistance rating. What does that tell you?",
    replies: ["It passed two hours of the standard test fire on its criteria", "It will stand two hours in any real fire", "It cannot burn at all", "It was tested once for two hours at room temperature"],
    right: 0,
    why: "A rating records how long a wall passed the fixed standard test for load, integrity and insulation. It compares walls under the same exposure, not what a real fire will do.",
  },
];
