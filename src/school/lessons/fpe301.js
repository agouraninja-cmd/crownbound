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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "fpe301-5",
    title: "Practice: classifying and mixing fuels",
    minutes: 13,
    goals: [
      "Classify a liquid by its flash point under NFPA 30",
      "Find the lower limit of a gas mixture with Le Chatelier's rule",
      "Estimate how long a leak takes to reach the lower limit, and say what that leaves out",
    ],
    steps: [
      {
        say: "Welcome to the practice unit. Unit one gave you flash point and flammable limits. Today you use them on real fuels, as a safety review does.",
        board: {
          title: "FPE 301 · Lesson 5: Practice with fuels",
          lines: [
            "Classes of liquids by flash point (NFPA 30)",
            "Gas mixtures: Le Chatelier's rule",
            "How long a leak takes to reach the lower limit",
            "The mistakes people make, and checking your work",
          ],
        },
      },
      {
        say: "In the U.S., NFPA 30 sorts liquids by flash point. The class decides how much may be stored, where, and in what containers.",
        board: {
          title: "NFPA 30 classes, by flash point",
          lines: [
            "Class I, flammable: below 100°F (IA, IB, IC)",
            "Class II, combustible: 100°F to below 140°F",
            "Class IIIA: 140°F to below 200°F",
            "Class IIIB: 200°F and above",
          ],
        },
      },
      { say: "Class I is split further. IA and IB flash below 73°F and are told apart by boiling point. IC flashes from 73°F up to just under 100°F." },
      { say: "Worked example. Acetone flashes near 0°F, so it is Class I. Kerosene usually flashes a little above 100°F, so it is Class II." },
      {
        check: {
          ask: "A paint thinner's safety data sheet gives a flash point of 105°F. Which NFPA 30 class is it?",
          replies: ["Class I, flammable", "Class II, combustible", "Class IIIB"],
          right: 1,
          why: "105°F is at least 100°F and below 140°F, so it is Class II. It is still a fuel: in a hot garage it can pass its flash point and give off vapor that flashes.",
        },
      },
      {
        lab: {
          title: "A closed-cup flash point test",
          at: 0,
          intro: "Come to the demonstration table. Amara has a closed-cup tester, the kind labs use to find the flash points printed on safety data sheets.",
          steps: [
            {
              do: "Fill the cup with kerosene and close the lid",
              see: "A brass cup with a stirrer and a lid. A small test flame waits over a shutter in the lid. The sample starts at 70°F.",
            },
            {
              do: "Heat it slowly while stirring",
              see: "Every few degrees Amara opens the shutter and dips the flame in. At 100°F and at 110°F, nothing. The vapor over the liquid is still too lean.",
            },
            {
              do: "Keep heating",
              see: "At 122°F a blue flash runs across the vapor inside the cup and goes out at once. The liquid itself never catches.",
            },
            {
              do: "Classify the sample",
              ask: "The flash came at 122°F. Which NFPA 30 class is this kerosene?",
              replies: ["Class I", "Class II", "Class IIIA"],
              right: 1,
              why: "122°F lies between 100°F and 140°F, so it is Class II, combustible. One test is one sample: the lab repeats it to be sure.",
            },
          ],
          record: "Why does the test use a closed cup and a slow, steady heating rate?",
          after: "That is ASTM D93, the Pensky-Martens test. When a data sheet gives a flash point, a test like this one made it.",
        },
      },
      {
        say: "Now mixtures. Natural gas is mostly methane, but not all. For a mix of fuel gases, Le Chatelier's rule gives the lower limit.",
        board: {
          title: "Le Chatelier's rule",
          lines: [
            "1 / LFLmix = y₁/LFL₁ + y₂/LFL₂ + …",
            "y: each gas's share of the FUEL, adding to 1",
            "LFLs in percent by volume in air",
            "Methane 5.0% · Propane 2.1%",
          ],
        },
      },
      { say: "Worked example. Half methane, half propane: 0.5/5.0 + 0.5/2.1 = 0.100 + 0.238 = 0.338. One over that is 2.96%." },
      {
        solve: {
          title: "Lower limit of a gas mixture",
          prompt: "A fuel gas is 80% methane (LFL 5.0%) and 20% propane (LFL 2.1%), by volume of the fuel. Using Le Chatelier's rule, what is the mixture's lower flammable limit, in percent? Round to two decimals.",
          answer: 3.92,
          tolerance: 0.03,
          unit: "%",
          hints: [
            "Add y ÷ LFL for each gas: 0.8 ÷ 5.0 and 0.2 ÷ 2.1.",
            "0.160 + 0.095 = 0.255. Now take one over it.",
          ],
          solution: "0.8 ÷ 5.0 = 0.160. 0.2 ÷ 2.1 = 0.095. Sum = 0.255. LFL = 1 ÷ 0.255 = 3.92%. A little propane pulls the limit well below methane's own 5%.",
          after: "3.92 percent. A mixture sits between its parts, nearer the more dangerous one than you might guess.",
        },
      },
      {
        say: "Now a leak. How long until a room reaches the lower limit? Divide the gas needed by the leak rate. Then ask what that leaves out.",
        board: {
          title: "Time to reach the LFL",
          lines: [
            "Gas needed = room volume × LFL",
            "Time = gas needed ÷ leak rate",
            "Ignores ventilation, which slows it",
            "Ignores layering: it can be worse near the source",
          ],
        },
      },
      { say: "Methane is lighter than air and pools at the ceiling. Propane is heavier and pools at the floor. A layer can reach the limit before the average." },
      { say: "That is why propane in basements is a classic danger. A water heater's pilot light near the floor can meet the layer first." },
      {
        solve: {
          title: "A leak in a closed garage",
          prompt: "A closed garage is 6 m × 6 m × 2.5 m. Methane leaks into it at 0.5 m³ per hour. Mixed evenly, with no ventilation, how many hours until it reaches 5%, the LFL?",
          answer: 9,
          unit: "hours",
          hints: [
            "Volume = 6 × 6 × 2.5 = 90 m³. Gas needed = 0.05 × 90.",
            "4.5 m³ ÷ 0.5 m³ per hour = ?",
          ],
          solution: "Volume = 90 m³. Gas needed = 0.05 × 90 = 4.5 m³. Time = 4.5 ÷ 0.5 = 9 hours, if it mixes evenly. Under the ceiling the layer gets there much sooner.",
          after: "Nine hours on average, far less in the layer. That is why gas detectors go where the gas collects.",
        },
      },
      {
        say: "Here are the mistakes I see most in this work. Check for each one before you hand anything in.",
        board: {
          title: "Common mistakes",
          lines: [
            "Mixing up flash point and autoignition",
            "Using % of the FUEL where % in AIR is meant",
            "Reading °C on a data sheet as °F",
            "Trusting an even mix when gas layers",
          ],
        },
      },
      {
        check: {
          ask: "A data sheet lists a flash point of 38°C. A coworker reads it as 38°F and calls the liquid Class I. What is right?",
          replies: ["Class I: 38 is below 100", "38°C is 100.4°F, so it is Class II", "Flash point does not set the class"],
          right: 1,
          why: "°F = °C × 9/5 + 32, so 38°C is 100.4°F, just into Class II. Read the unit on the data sheet before you classify anything.",
        },
      },
      { say: "Check your own work three ways. Is the unit right? Does a mixture's answer lie between its parts? Does a bigger room move the answer the right way?" },
      {
        explain: {
          ask: "In your own words: why can a gas leak be dangerous near the ceiling long before the whole room reaches the lower limit?",
          look: ["layer", "lighter", "ceiling", "mix"],
          model: "Methane is lighter than air, so it collects in a layer under the ceiling instead of mixing evenly. That layer can reach 5% while the room's average is still far below it, and a spark there can ignite it.",
        },
      },
      { pause: PAUSE },
      { say: "So: classify by flash point, combine limits with Le Chatelier, time a leak, and question the even mix. Next, reading heat release rate curves." },
    ],
    recap: [
      "NFPA 30 sorts liquids by flash point: Class I below 100°F, Class II from 100°F to below 140°F, Class III above that.",
      "Le Chatelier's rule gives a mixture's lower limit: one over the sum of each gas's share divided by its own limit.",
      "Time to the LFL is the gas needed over the leak rate. It ignores ventilation and layering, and layering can make it worse.",
      "Check units (°C or °F, % of fuel or % in air) and whether an answer lies between its parts.",
    ],
    words: [
      { term: "flammable liquid", means: "in NFPA 30, a Class I liquid: flash point below 100°F" },
      { term: "combustible liquid", means: "in NFPA 30, a liquid with a flash point of 100°F or more (Classes II and III)" },
      { term: "Le Chatelier's rule", means: "a way to find the flammable limit of a mixture of fuel gases from each gas's own limit" },
      { term: "closed-cup test", means: "a flash point test with the liquid heated in a covered cup, as in ASTM D93" },
      { term: "layering", means: "a gas collecting near the ceiling or floor instead of mixing evenly through a room" },
    ],
    homework: {
      deed: "Classify three home products by their NFPA 30 class",
      how: "1. Find the safety data sheets (SDS) for three liquids you already own, such as rubbing alcohol, paint thinner and lamp oil. The maker's website has them.\n2. Read section 9 for the flash point, and note whether it is in °C or °F.\n3. Convert to °F if needed (°F = °C × 9/5 + 32) and give each its NFPA 30 class.\n4. Read section 7, Handling and storage, and copy one storage rule for each.\n5. Do not open, heat or test any of them. Keep your table as a page or a file.",
      link: "https://www.osha.gov/hazcom",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "fpe301-6",
    title: "Practice: reading a heat release rate curve",
    minutes: 14,
    goals: [
      "Read peak HRR, time to peak and total heat from an HRR curve",
      "Fit a t² growth constant to a measured point",
      "Catch the unit mistakes between kW, MW, kJ and MJ",
    ],
    steps: [
      {
        say: "Today you read real HRR curves, the way Amara does after every test. A curve tells you much more than its peak.",
        board: {
          title: "FPE 301 · Lesson 6: Reading HRR curves",
          lines: [
            "Peak HRR and time to peak",
            "Fitting a growth class: α = Q ÷ t²",
            "Total heat released: the area under the curve",
            "Units: kW, MW, kJ, MJ",
          ],
        },
      },
      {
        say: "Read four things off any HRR curve. Write them down before you do anything else with it.",
        board: {
          title: "What to read off a curve",
          lines: [
            "When it ignites, and when steady growth begins",
            "Peak HRR, and when it comes",
            "How fast it grows: its α",
            "Total heat released: the area under it",
          ],
        },
      },
      { say: "Worked example. A chair reaches 400 kW 120 seconds after steady growth begins. α = 400 ÷ 120² = 400 ÷ 14,400 = 0.028 kW/s²." },
      { say: "That lies between medium, 0.0117, and fast, 0.0469. A careful engineer designs for the faster class and says why." },
      { say: "Two fits from one curve can differ. Fit where growth is steady: after ignition, and before the curve bends over toward its peak." },
      {
        check: {
          ask: "A curve reads 300 kW at 80 seconds of steady growth. Which growth class does it come nearest?",
          replies: ["Slow", "Medium", "Fast"],
          right: 2,
          why: "α = 300 ÷ 80² = 300 ÷ 6,400 = 0.047, the fast class. Square the time before you divide, or you will be off by a factor of eighty.",
        },
      },
      {
        lab: {
          title: "Two samples in the cone calorimeter",
          at: 1,
          intro: "Come to the burn table. The cone calorimeter is warm: a coiled heater over a 10 cm square sample, with a hood that measures oxygen.",
          steps: [
            {
              do: "Load the pine sample under 50 kW/m²",
              see: "It darkens and smokes, then ignites at 32 seconds. The curve rises to about 180 kW/m², dips as a char layer forms, then rises again near the end.",
            },
            {
              do: "Load the foam sample",
              see: "It ignites in 4 seconds. The curve spikes to about 600 kW/m² and falls to almost nothing within a minute. The foam is gone.",
            },
            {
              do: "Compare the peaks",
              ask: "Which material would make a room fire grow faster?",
              replies: ["The pine: it burns longer", "The foam: it ignites sooner and peaks far higher", "Neither: the samples are the same size"],
              right: 1,
              why: "Quick ignition and a high peak per square meter mean fast flame spread and fast growth. The pine gives its heat more slowly, over a longer time.",
            },
            {
              do: "Read the units on the screen",
              see: "The screen says kW/m², not kW. Times the sample's area, 0.01 m², the foam's peak of 600 kW/m² is 6 kW from this small square.",
            },
          ],
          record: "Write the two peaks per square meter, and one sentence on why the cone reports per area.",
          after: "That is ASTM E1354, the cone calorimeter. Most material HRR data you will ever read came from one.",
        },
      },
      {
        say: "Total heat released is the area under the curve. For a rough shape, use triangles and rectangles. Kilowatts times seconds gives kilojoules.",
        board: {
          title: "Area under the curve",
          lines: [
            "Energy = HRR × time, summed over the curve",
            "Triangle: ½ × base × height",
            "kW × s = kJ · 1,000 kJ = 1 MJ",
            "Check: total ≈ mass burned × heat of combustion",
          ],
        },
      },
      { say: "Worked example. A fire climbs to 1,000 kW at 200 s and falls back to zero at 600 s. Area = ½ × 600 × 1,000 = 300,000 kJ, or 300 MJ." },
      {
        solve: {
          title: "Total heat from a sofa curve",
          prompt: "A sofa's HRR rises in a straight line from 0 to 2,000 kW over 300 seconds, then falls in a straight line to 0 at 900 seconds. Treat it as a triangle. How many megajoules does it release?",
          answer: 900,
          unit: "MJ",
          hints: [
            "The triangle's base is 900 s and its height 2,000 kW.",
            "½ × 900 × 2,000 = 900,000 kJ. Convert to MJ.",
          ],
          solution: "Area = ½ × 900 s × 2,000 kW = 900,000 kJ = 900 MJ. Check it: at about 25 MJ/kg for foam, that is about 36 kg of fuel, a believable sofa.",
          after: "900 megajoules, and a mass check that says the number is sane.",
        },
      },
      { say: "Always run that check. If your area says a sofa released 9,000 MJ, it would need 360 kg of foam. You slipped a zero somewhere." },
      { say: "And one curve is one sample. Amara burns three of each item and reports the spread, because no two sofas burn quite alike." },
      {
        solve: {
          title: "Fit the growth class",
          prompt: "A test fire's HRR is 500 kW at 150 seconds after steady growth began. Using α = Q ÷ t², what is α in kW/s²? Give your answer to four decimal places.",
          answer: 0.0222,
          tolerance: 0.0005,
          unit: "kW/s²",
          hints: [
            "Square the time first: 150² = 22,500.",
            "500 ÷ 22,500 = ?",
          ],
          solution: "α = 500 ÷ 150² = 500 ÷ 22,500 = 0.0222 kW/s². That is between medium (0.0117) and fast (0.0469), so design for fast unless you can justify medium.",
          after: "About 0.022: a medium-to-fast fire. When in doubt, the faster class.",
        },
      },
      {
        say: "Here are the unit mistakes that ruin reports. Write the unit beside every number and you will catch most of them.",
        board: {
          title: "Unit traps",
          lines: [
            "kW is power: kJ every second",
            "MW = 1,000 kW · MJ = 1,000 kJ",
            "The cone's kW/m² is not the kW of a sofa",
            "t in α t² is seconds, never minutes",
          ],
        },
      },
      {
        check: {
          ask: "A student puts t = 3 minutes into Q = 0.0469 t² and gets 0.42 kW for a fast fire. What is the right HRR?",
          replies: ["0.42 kW: the formula is right", "About 1,520 kW: t must be 180 seconds", "About 8.4 kW: multiply by 20"],
          right: 1,
          why: "t is in seconds. 180² = 32,400, and 0.0469 × 32,400 = 1,520 kW. Minutes gave an answer 3,600 times too small.",
        },
      },
      { say: "Notice the student's number was absurd. A fast fire at three minutes is not a candle. Always ask: is this the size I expected?" },
      {
        note: {
          prompt: "Write the four things you read off an HRR curve, and the mass check you run on a total heat number.",
          example: "Ignition and steady growth, the peak and when, α, total heat. Check: total MJ ÷ heat of combustion should be a believable mass.",
        },
      },
      { pause: PAUSE },
      { say: "You can now read a curve, fit its class, size its energy and catch the slips. Next, flashover estimates in practice." },
    ],
    recap: [
      "From any HRR curve read the start of steady growth, the peak and its time, the growth constant α, and the total heat.",
      "α = Q ÷ t², fitted on the steady rise. Between two classes, design for the faster one.",
      "Total heat is the area under the curve: kW × s = kJ. Check it against mass × heat of combustion.",
      "The cone reports kW per square meter, and t is always in seconds. Ask whether every number is the size you expect.",
    ],
    words: [
      { term: "peak HRR", means: "the highest heat release rate a burning item reaches" },
      { term: "total heat released", means: "all the energy a fire gives off, the area under its HRR curve" },
      { term: "growth constant", means: "α in Q = α t²: how fast a fire's HRR climbs" },
      { term: "cone calorimeter", means: "a bench test (ASTM E1354) that burns a 10 cm sample under a heater and measures HRR per area" },
      { term: "time to ignition", means: "how long a sample takes to catch fire under a set heat flux" },
    ],
    homework: {
      deed: "Build an HRR curve and its total heat in a spreadsheet",
      how: "1. In a spreadsheet, make a column of time from 0 to 900 s in 30 s steps.\n2. Make a sample sofa curve: Q = 0.0469 t² until it reaches 2,000 kW, hold 2,000 kW until 400 s, then fall in a straight line to 0 at 900 s.\n3. Add a column of energy per step: the average Q of the step × 30 s, in kJ. Sum it and convert to MJ.\n4. Chart Q against time, and mark the peak and the growth class.\n5. Run the mass check at 25 MJ/kg and write one line on whether the total is believable. Save the file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "fpe301-7",
    title: "Practice: estimating flashover two ways",
    minutes: 14,
    goals: [
      "Use Thomas's flashover correlation alongside Babrauskas's rule",
      "Handle a room with more than one opening",
      "Turn a flashover size into a time, and report the range",
    ],
    steps: [
      {
        say: "Unit one gave you one flashover rule. Today a second, from Philip Thomas, and you compare the two on real rooms.",
        board: {
          title: "FPE 301 · Lesson 7: Flashover two ways",
          lines: [
            "Babrauskas: Q = 750 A √H",
            "Thomas: Q = 7.8 A_T + 378 A √H",
            "More than one opening",
            "From size to time, and the spread",
          ],
        },
      },
      {
        say: "Thomas's rule adds the room's own surfaces, which soak up heat. A bigger room needs a bigger fire to flash over.",
        board: {
          title: "Thomas's correlation",
          lines: [
            "Q_fo = 7.8 A_T + 378 A √H   (kW)",
            "A_T: walls, ceiling and floor, m², less openings",
            "A, H: the opening's area (m²) and height (m)",
            "Both rules are rough fits to experiments",
          ],
        },
      },
      { say: "Thomas published it in 1981 from a set of room burns. Both rules appear in fire engineering texts and are used for first estimates." },
      { say: "Worked example. A room 4 m × 3 m × 2.5 m. Floor and ceiling make 24 m². The walls make 2 × 10 + 2 × 7.5 = 35 m². Total, 59 m²." },
      { say: "Take away its door, 0.9 m × 2.0 m = 1.8 m², so A_T = 57.2 m². Then 7.8 × 57.2 = 446, plus 378 × 1.8 × 1.414 = 962. About 1,408 kW." },
      { say: "Babrauskas gave this same doorway 1,909 kW in lesson three. Two honest rules, about a quarter apart. That spread is normal in fire science." },
      {
        check: {
          ask: "Two rules give 1,408 kW and 1,909 kW for the same room. Which should a life-safety estimate use?",
          replies: ["The larger, so the room seems safer", "The smaller: a growing fire reaches it sooner, the cautious choice", "Their average, always"],
          right: 1,
          why: "A smaller flashover size is reached sooner, so it leaves less time. For life safety, assume the earlier flashover and say which rule gave it.",
        },
      },
      {
        say: "More than one opening? Work out A √H for each and add them. Do not add the areas and then take one height.",
        board: {
          title: "Several openings",
          lines: [
            "Sum A √H over every open opening",
            "A door and a window: A₁√H₁ + A₂√H₂",
            "Shut doors and closed windows do not count",
            "Glass may break and add an opening later",
          ],
        },
      },
      {
        solve: {
          title: "A door and a window",
          prompt: "A room has an open door 0.9 m × 2.0 m and an open window 1.2 m wide × 1.0 m high. Using Babrauskas, Q = 750 × Σ(A √H), what HRR may cause flashover? Round to the nearest kW.",
          answer: 2809,
          tolerance: 5,
          unit: "kW",
          hints: [
            "Door: 1.8 × √2.0 = 2.546. Window: 1.2 × √1.0 = 1.2.",
            "The sum is 3.746. Multiply by 750.",
          ],
          solution: "Door: A = 1.8 m², √H = 1.414, so 2.546. Window: 1.2 × 1.0 = 1.2. Sum = 3.746. Q = 750 × 3.746 = 2,809 kW. More opening means a bigger fire is needed before flashover.",
          after: "About 2.8 megawatts. The open window raised the bar by nearly half.",
        },
      },
      {
        lab: {
          title: "The model room with a second opening",
          at: 0,
          intro: "Come to the demonstration table. The model room has a small door, a window we can open, and thermocouples down one corner.",
          steps: [
            {
              do: "Light the tray burner with the window shut",
              see: "The hot layer drops to about halfway down the door. The top thermocouple climbs steadily, and smoke leaves through the top of the door.",
            },
            {
              do: "Open the window",
              see: "A second stream of smoke leaves from the window's top. The hot layer lifts a little, and the top reading levels off lower than before.",
            },
            {
              do: "Predict the flashover size",
              ask: "With the window open as well as the door, does the room need a bigger or a smaller fire to flash over?",
              replies: ["Bigger: more opening lets heat out and air in", "Smaller: more air feeds the flames", "The same: openings do not matter"],
              right: 0,
              why: "Both rules grow with Σ A √H. More opening vents heat and cools the layer, so it takes a bigger fire to reach flashover, though the fire can then grow larger.",
            },
            {
              do: "Shut off the burner",
              see: "The layer drains out of both openings in under a minute, and the thermocouples fall back toward room temperature.",
            },
          ],
          record: "Sketch where the smoke left and the air came in, with the window shut and with it open.",
          after: "A window that breaks partway through a fire changes the room. Investigators look for exactly that.",
        },
      },
      { say: "Now turn a size into a time with t = √(Q ÷ α). Do it for more than one growth class, because you rarely know the class for sure." },
      {
        solve: {
          title: "Time to flashover, fast fire",
          prompt: "Using the Thomas size for the room, 1,408 kW, and a fast fire (α = 0.0469 kW/s²), how many seconds until flashover, by t = √(Q ÷ α)? Round to the nearest second.",
          answer: 173,
          tolerance: 2,
          unit: "seconds",
          hints: [
            "Divide first: 1,408 ÷ 0.0469.",
            "That is about 30,000. Take the square root.",
          ],
          solution: "1,408 ÷ 0.0469 = 30,021. √30,021 = 173 s, under three minutes. With Babrauskas's 1,909 kW it is 202 s.",
          after: "Under three minutes from steady growth. Add the time before steady growth and you still have very little.",
        },
      },
      {
        say: "Report a range, not one number. Fire science gives an honest spread, and whoever decides needs to see it.",
        board: {
          title: "Report a range",
          lines: [
            "Size: 1,408 to 1,909 kW (two rules)",
            "Time, fast fire: 173 to 202 s",
            "Time, medium fire: 347 to 404 s",
            "Design for the earliest: about 3 minutes",
          ],
        },
      },
      { say: "Whoever decides needs the cautious end most. A door closer or an earlier alarm must work against the earliest time, not the average." },
      {
        check: {
          ask: "A student adds a door's and a window's areas, 3.0 m², and uses the door's height of 2.0 m for both. What is wrong?",
          replies: ["Nothing: that is the method", "Each opening needs its own A √H; then add them", "He should have used the window's height"],
          right: 1,
          why: "A √H is worked out for each opening and then summed. Lumping the areas under one height overstates the window's airflow.",
        },
      },
      { say: "Other mistakes I see: the floor area used for A, the opening's width used for H, and openings counted that were really shut. Ask what was open." },
      {
        explain: {
          ask: "In your own words: why can two flashover rules disagree, and how should you report their answers?",
          look: ["rough", "experiments", "range", "earliest", "safe"],
          model: "Both rules are fitted to different experiments, and Thomas's includes the wall area while Babrauskas's does not. Neither is exact. Report both as a range, and design for the smaller size and the earlier time, since that leaves the least time to escape.",
        },
      },
      { pause: PAUSE },
      { say: "You can now size flashover two ways, handle several openings and report the range honestly. Next, the fully developed fire in practice." },
    ],
    recap: [
      "Thomas's correlation, Q = 7.8 A_T + 378 A √H, adds the room's surfaces. Babrauskas's, Q = 750 A √H, uses the opening alone.",
      "With several openings, add each one's A √H. Count only what is really open.",
      "Turn a size into a time with t = √(Q ÷ α), for more than one growth class.",
      "Report the range, and design for the smaller size and earlier time.",
    ],
    words: [
      { term: "Thomas's correlation", means: "a flashover rule that adds the room's surface area to its opening: Q = 7.8 A_T + 378 A √H" },
      { term: "ventilation factor", means: "A √H, an opening's area times the square root of its height, which sets how much air flows through it" },
      { term: "enclosure surface area", means: "A_T: the area of walls, floor and ceiling, less the openings" },
      { term: "range estimate", means: "an answer given as a low and high value from more than one method" },
    ],
    homework: {
      deed: "Estimate flashover for one room two ways and report the range",
      how: "1. Measure a room you use: length, width, height, and every opening that is usually open.\n2. Work out A √H for each opening and add them.\n3. Find Q by Babrauskas (750 × Σ A √H) and by Thomas (7.8 × A_T + 378 × Σ A √H).\n4. Turn each into a time for a medium and a fast fire with t = √(Q ÷ α).\n5. Write a four-line range table like the board's, and one line on which time you would design for and why.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "fpe301-8",
    title: "Practice: the fully developed fire",
    minutes: 13,
    goals: [
      "Estimate a ventilation-controlled fire's HRR from its openings",
      "Compute a room's fuel energy from a fuel load density",
      "Estimate how long full burning lasts, and check the answer",
    ],
    steps: [
      {
        say: "Today, the fire after flashover. Once every surface burns, the openings, not the fuel, decide how big the fire is.",
        board: {
          title: "FPE 301 · Lesson 8: The fully developed fire",
          lines: [
            "Ventilation control: the air sets the rate",
            "Q ≈ 1,500 A √H  (kW)",
            "Fuel load density, MJ/m²",
            "Duration = fuel energy ÷ HRR",
          ],
        },
      },
      {
        say: "Air flows in through an opening at about 0.5 A √H kilograms a second. Each kilogram of air used in burning releases about 3 MJ.",
        board: {
          title: "The air sets the size",
          lines: [
            "Air in ≈ 0.5 A √H  kg/s",
            "About 3,000 kJ per kg of air used",
            "Q_max ≈ 1,500 A √H  kW",
            "An upper bound: real fires often burn a little less",
          ],
        },
      },
      { say: "Worked example. One door, 0.9 m × 2.0 m. A √H = 1.8 × 1.414 = 2.55. Q ≈ 1,500 × 2.55 = 3,820 kW, about 3.8 MW." },
      { say: "That is a lot. One sofa can make 2 MW, so a furnished room past flashover easily reaches the limit its openings set." },
      { say: "Fuel gas the room cannot burn inside goes out of the doorway unburned and burns there, in the air. That is the flame you see roll out of a door." },
      {
        check: {
          ask: "A fully developed room fire has one open door. Then a window breaks. What happens to its HRR?",
          replies: ["It falls: the window cools the room", "It rises: more air means more burning inside", "It stays the same: the fuel sets it"],
          right: 1,
          why: "In a ventilation-controlled fire, air is the limit. A new opening raises Σ A √H, so the fire inside can burn harder.",
        },
      },
      {
        solve: {
          title: "Ventilation-controlled HRR",
          prompt: "A room's only opening is a door 0.8 m wide × 2.1 m high. Using Q ≈ 1,500 × A × √H, what is its fully developed HRR, in kW? Round to the nearest 10 kW.",
          answer: 3650,
          tolerance: 10,
          unit: "kW",
          hints: [
            "A = 0.8 × 2.1 = 1.68 m². √2.1 = 1.449.",
            "1.68 × 1.449 = 2.435. Multiply by 1,500.",
          ],
          solution: "A = 1.68 m², √H = 1.449, so A √H = 2.435. Q ≈ 1,500 × 2.435 = 3,650 kW, about 3.7 MW.",
          after: "About 3.7 megawatts. The doorway, not the sofa, now sets the size.",
        },
      },
      {
        say: "How much is there to burn? Surveys give a fuel load density: energy per square meter of floor. Multiply it by the floor area.",
        board: {
          title: "Fuel load density, typical averages",
          lines: [
            "Dwelling: about 780 MJ/m²",
            "Office: about 420 MJ/m²",
            "Library: about 1,500 MJ/m²",
            "Shopping center: about 600 MJ/m² (Eurocode 1)",
          ],
        },
      },
      { say: "Worked example. A 12 m² bedroom at 780 MJ/m² holds 9,360 MJ. Burning at 3.8 MW, 3.8 MJ a second, it lasts about 2,460 s, roughly 41 minutes." },
      { say: "Real rooms vary widely around these averages. A bedroom full of books and clothes can hold twice as much." },
      {
        lab: {
          title: "Wood cribs behind two openings",
          at: 1,
          intro: "Come to the burn table. Hollis has two identical wood cribs in two steel boxes, each on a scale. One box has a narrow slot, the other a wide one.",
          steps: [
            {
              do: "Light both cribs at once",
              see: "Both catch and grow alike for the first minute. Then the narrow-slot box fills with smoke, and flames lean out of its slot.",
            },
            {
              do: "Read the scales under each box",
              see: "The wide-slot crib loses mass about twice as fast. Flame curls out of the narrow slot: fuel gas burning outside, where the air is.",
            },
            {
              do: "Predict which burns out first",
              ask: "The wide slot has about twice the A √H. Which box burns out first?",
              replies: ["The narrow slot: it is hotter inside", "The wide slot: more air, faster burning", "Both together: it is the same wood"],
              right: 1,
              why: "With air the limit, the burning rate follows A √H. Twice the air, about twice the rate, half the time. Same fuel, same total energy.",
            },
            {
              do: "Watch both burn down",
              see: "The wide box burns out in about 12 minutes, the narrow one in about 25. The ash left on each scale is nearly the same.",
            },
          ],
          record: "Why did flames come out of the narrow slot but not the wide one?",
          after: "That is ventilation control. The fuel waits for air, and the openings set the pace.",
        },
      },
      {
        solve: {
          title: "How long a library room burns",
          prompt: "A reading room of 50 m² has a fuel load density of 1,500 MJ/m². Its openings give a fully developed HRR of 15 MW. About how many minutes will full burning last at that rate?",
          answer: 83,
          tolerance: 1,
          unit: "minutes",
          hints: [
            "Fuel = 50 × 1,500 = 75,000 MJ. 15 MW is 15 MJ every second.",
            "75,000 ÷ 15 = 5,000 seconds. Convert to minutes.",
          ],
          solution: "Fuel = 50 m² × 1,500 MJ/m² = 75,000 MJ. Time = 75,000 ÷ 15 = 5,000 s, about 83 minutes.",
          after: "Over an hour of full burning. Heavy fuel loads ask more of the walls and floors around them.",
        },
      },
      { say: "A long burn like that is why codes ask more of the walls and floors around archives, stacks and storage rooms than around offices." },
      {
        say: "Here are the mistakes in this work, and the checks that catch them.",
        board: {
          title: "Checks",
          lines: [
            "Use only openings that are open, or will be",
            "1,500 A √H is a ceiling, not a promise",
            "Fuel load densities are averages: some rooms hold more",
            "MJ ÷ MW gives seconds, not minutes",
          ],
        },
      },
      {
        check: {
          ask: "A student divides 9,360 MJ by 3.8 MW and reports 2,463 minutes of burning. What is the slip?",
          replies: ["MJ ÷ MW gives seconds: about 41 minutes", "He should have multiplied, not divided", "Nothing: rooms burn for days"],
          right: 0,
          why: "1 MW is 1 MJ per second, so MJ ÷ MW gives seconds. 2,463 s is about 41 minutes. Always ask whether a time is believable.",
        },
      },
      { say: "And remember the decay. Once roughly 70 percent of the fuel is gone, the fire falls off. The simple duration is a guide, not a timetable." },
      {
        note: {
          prompt: "Write the rule for a ventilation-controlled fire's HRR, and how you find how long it burns, with the units.",
          example: "Q ≈ 1,500 A √H kW. Duration = floor area × fuel load density (MJ) ÷ Q (MW) = seconds.",
        },
      },
      { pause: PAUSE },
      { say: "That closes the practice unit. You can size fuels, growth, flashover and the full fire. Next unit, the people who are paid to do it." },
    ],
    recap: [
      "After flashover the fire is ventilation-controlled: Q ≈ 1,500 A √H kW, an upper bound set by the openings.",
      "Fuel energy = floor area × fuel load density. A dwelling averages about 780 MJ/m², a library about 1,500.",
      "Duration ≈ fuel energy ÷ HRR. MJ ÷ MW gives seconds; the fire decays once most of the fuel is gone.",
      "A new opening, like a broken window, lets a ventilation-controlled fire burn harder.",
    ],
    words: [
      { term: "ventilation-controlled", means: "a fire whose rate is set by the air reaching it, not by its fuel" },
      { term: "fuel-controlled", means: "a fire whose rate is set by its fuel, with air to spare" },
      { term: "fuel load density", means: "the energy of a room's burnable contents per square meter of floor, in MJ/m²" },
      { term: "decay phase", means: "the last stage of a fire, when the fuel runs low and the HRR falls" },
      { term: "external flaming", means: "fuel gas burning outside an opening because the room has too little air" },
    ],
    homework: {
      deed: "Estimate how long a fully developed fire would burn in one room",
      how: "1. Pick a room you know. Measure its floor area and its usual open openings.\n2. Choose a fuel load density from the board, or make your own by listing the main contents.\n3. Work out the fuel energy in MJ and Q ≈ 1,500 × Σ A √H in kW.\n4. Divide to get the burning time in seconds, then minutes.\n5. Write three lines: the result, the biggest guess in it, and one thing in the room that would make it longer.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "fpe301-9",
    title: "On the job: an investigator's first look",
    minutes: 14,
    goals: [
      "Read burn patterns to narrow down a fire's area of origin",
      "Check a witness's timeline against how fast a fire grows",
      "Write findings to a client without claiming more than the evidence shows",
    ],
    steps: [
      {
        say: "Welcome to the work unit. Each lesson is one real job. Today an insurance adjuster asks you to help a licensed investigator with a kitchen fire.",
        board: {
          title: "FPE 301 · Lesson 9: The investigator's case",
          lines: [
            "The job: a kitchen fire, its origin and timeline",
            "NFPA 921: the method",
            "Burn patterns and what they mean",
            "Writing to the adjuster",
          ],
        },
      },
      { say: "The client is Priya, an adjuster. The family left the kitchen for a few minutes. She wants to know where it started and whether their story fits." },
      { say: "Adjusters hire fire engineers to make sense of a scene. A clear, honest answer settles a claim fairly, whichever way it goes." },
      {
        say: "In the U.S. the guide investigators work to is NFPA 921. It asks for the scientific method, not a hunch.",
        board: {
          title: "NFPA 921's method",
          lines: [
            "Collect data: the scene, photos, witnesses",
            "Form hypotheses from the data",
            "Test each one against all the facts",
            "Keep only what survives, or say undetermined",
          ],
        },
      },
      { say: "Investigators qualify under NFPA 1033, and many states license them. You support the licensed lead. Never enter a scene without permission and gear." },
      {
        say: "Burn patterns are your first data. Heat rises and spreads, so patterns point back toward where the fire burned hottest and longest.",
        board: {
          title: "Reading burn patterns",
          lines: [
            "V pattern on a wall: its narrow point near the base",
            "Char depth: deeper where it burned longer",
            "Heat and smoke horizon: the hot layer's lowest line",
            "Clean burn: soot burned off by intense heat",
          ],
        },
      },
      { say: "But be careful. After flashover the whole room burns, and the openings drive the damage. Late burning can hide where the fire began." },
      {
        check: {
          ask: "The kitchen has deep char by the window, far from the stove, and a clear V pattern rising from the stove. What do you think first?",
          replies: ["The fire began at the window, where the char is deepest", "The V points to the stove; window char may be late burning fed by air", "Nothing can be said, so stop"],
          right: 1,
          why: "Deep char near an opening is common after flashover, when air feeds burning there. The V over the stove records the early fire. Test both ideas against the rest.",
        },
      },
      {
        lab: {
          title: "A burned model kitchen",
          at: 0,
          intro: "Come to the demonstration table. Hollis burned a model kitchen last week and left it as found. Read it with me before you guess anything.",
          steps: [
            {
              do: "Photograph the room from all four sides",
              see: "Soot coats the ceiling evenly. A horizon line runs across every wall about a third of the way down. Below it the paint is barely touched.",
            },
            {
              do: "Look at the wall behind the stove",
              see: "A V pattern rises from the stove top, its point near one burner, spreading wide at the ceiling. The cabinet above is charred deepest on its underside.",
            },
            {
              do: "Look at the window",
              see: "The frame is heavily charred and the glass has fallen in. A second, wider burn runs up the wall beside it.",
            },
            {
              do: "Form the first hypothesis",
              ask: "Which hypothesis fits the most data so far?",
              replies: ["Origin at the stove top, spreading to the cabinet", "Origin at the window", "Origin at the ceiling light"],
              right: 0,
              why: "The V's point, the cabinet charred from below and the low burn at the stove all agree. The window damage fits later burning once the glass broke and let air in.",
            },
          ],
          record: "List each piece of evidence, and whether it supports or argues against the stove-top hypothesis.",
          after: "We did not decide first and then look for proof. We let the patterns suggest it, and then we tested it.",
        },
      },
      { say: "Now the timeline. The family says they smelled smoke, came back in about two minutes, and saw flames at the cabinet. Does that fit?" },
      {
        solve: {
          title: "Does the story fit?",
          prompt: "Assume the stove-top fire grew as a fast t² fire, α = 0.0469 kW/s². What is its HRR 90 seconds after steady growth begins? Round to the nearest kW.",
          answer: 380,
          tolerance: 2,
          unit: "kW",
          hints: [
            "Q = α t². Square the time first: 90² = 8,100.",
            "0.0469 × 8,100 = ?",
          ],
          solution: "Q = 0.0469 × 8,100 = 380 kW. A fire of a few hundred kilowatts has flames well over a meter tall, enough to reach a cabinet above a stove. The story fits so far.",
          after: "About 380 kW at ninety seconds. Flames at the cabinet in two minutes are believable.",
        },
      },
      { say: "Fitting is not proof. The timeline is consistent with a stove-top fire. You write consistent with, not proves. Words matter in this work." },
      {
        say: "Expectation bias is an investigator's worst enemy: deciding early, then seeing only what agrees. NFPA 921 names it directly.",
        board: {
          title: "Ethics and care",
          lines: [
            "Do not decide the cause before the data",
            "Write what you saw, then what it suggests",
            "Say undetermined when the data cannot decide",
            "Never call a fire set on purpose without proof",
          ],
        },
      },
      {
        check: {
          ask: "Which sentence belongs in your note to Priya?",
          replies: ["The family clearly started this fire", "The burn patterns are consistent with an origin at the stove top", "The fire was definitely electrical"],
          right: 1,
          why: "It says what the evidence supports, with no blame and no certainty it does not have. Cause and responsibility are for the licensed lead, with all the data.",
        },
      },
      { say: "Your note to Priya goes through the lead investigator. It says what you looked at, what it suggests, and what still needs checking." },
      {
        code: {
          title: "Note to the adjuster",
          kind: "write",
          prompt: "Write 70 to 160 words to Priya: where the burn patterns point, whether the family's timeline fits a fast fire (with a number), and what is still not determined.",
          starter: "Priya, the fire started at the stove. The family clearly did it.",
          tests: [
            { name: "70 to 160 words", words: [70, 160] },
            { name: "Two to five paragraphs", paragraphs: [2, 5] },
            { name: "Uses \"consistent with\"", uses: "consistent with", flags: "i" },
            { name: "Names the stove", uses: "stove", flags: "i" },
            { name: "Uses a number", uses: "\\d" },
            { name: "Says what is not yet determined", uses: "not (yet )?(confirmed|determined)|still need", flags: "i" },
            { name: "No claims of certainty", lacks: "\\b(definitely|clearly|proves?)\\b", flags: "i" },
          ],
          hints: [
            "Start with what you looked at and where the patterns point, using \"consistent with\".",
            "Give the fast fire's size at 90 seconds and say the account fits.",
            "End with what is not yet determined and what still needs checking.",
          ],
          solution: "Hi Priya,\n\nWith the lead investigator, I reviewed the kitchen and the photos. A V pattern rises from the stove top, and the cabinet above it is charred most deeply on its underside. These patterns are consistent with an origin at the stove top. The heavy damage at the window is consistent with later burning after the glass broke.\n\nThe family's account also fits. A fast fire reaches about 380 kW at 90 seconds, enough to reach the cabinet within two minutes. The cause is not yet determined, and we still need to examine the stove's controls and the pan.\n\nBest regards,\nSam",
          review: "The professor looks for careful words (consistent with, not proves), evidence before conclusions, a number for the timeline, and what is still open.",
          after: "That is a note an adjuster can rely on. It says what is known and what is not.",
        },
      },
      {
        note: {
          prompt: "Write the four steps of NFPA 921's method, and one way you will guard against expectation bias.",
          example: "Collect data, form hypotheses, test them against all the facts, keep what survives. I will write down every piece of evidence before I name an origin.",
        },
      },
      { pause: PAUSE },
      { say: "So: patterns first, a timeline that fits, careful words. Next lesson, a design fire for an architect." },
    ],
    recap: [
      "NFPA 921 asks for the scientific method: collect data, form hypotheses, test them all, or say undetermined.",
      "V patterns, char depth and the smoke horizon point to the origin, but burning after flashover can mislead.",
      "Check a witness timeline with t² growth: consistent with is not the same as proves.",
      "Support the licensed lead, enter no scene without permission, and never blame without evidence.",
    ],
    words: [
      { term: "NFPA 921", means: "the U.S. guide for fire and explosion investigations, built on the scientific method" },
      { term: "area of origin", means: "the place where a fire began" },
      { term: "V pattern", means: "a burn mark on a wall, narrow at its base near the fire and wide above" },
      { term: "expectation bias", means: "deciding on an answer early and seeing only the evidence that agrees" },
      { term: "undetermined", means: "the honest finding when the evidence cannot settle a fire's origin or cause" },
    ],
    homework: {
      deed: "Write an evidence-first timeline of a published fire test",
      how: "1. Watch a published furniture or room fire test video from UL's Fire Safety Research Institute or NIST (both post them free online).\n2. Every 30 seconds, write what you see: the flame, the smoke layer's height, any window breaking.\n3. Note when the fire seems to reach flashover.\n4. Write four sentences in the careful style of the lesson: what you saw first, then what it suggests, using \"consistent with\".\n5. Save the page. Do not visit any real fire scene.",
      link: "https://fsri.org",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "fpe301-10",
    title: "On the job: a design fire for an architect",
    minutes: 14,
    goals: [
      "Choose a design fire with a first item, a growth class and a peak",
      "Know the free tools engineers model fires with: CFAST and FDS",
      "Write a design-fire memo an architect can use",
    ],
    steps: [
      {
        say: "Today's client is Marcus, an architect. His new library has a reading room open to a mezzanine. He asks: what fire should we design for?",
        board: {
          title: "FPE 301 · Lesson 10: The design fire",
          lines: [
            "The job: a design fire for a library",
            "Growth class, peak and duration",
            "The tools: CFAST and FDS",
            "The memo to the architect",
          ],
        },
      },
      {
        say: "A design fire is a stated HRR curve the whole team designs against. It is a choice, and you must be able to defend it.",
        board: {
          title: "A design fire states",
          lines: [
            "The first item to burn, and why",
            "Its growth: slow, medium, fast or ultrafast",
            "Its peak, and what caps it",
            "How long it lasts, and its decay",
          ],
        },
      },
      { say: "Start from what is really there. Library stacks are dense paper, slow to grow at first. Upholstered chairs in a study pod grow fast." },
      { say: "Pick the worst credible first item, not the worst imaginable. Credible means the room's real contents could make it." },
      {
        check: {
          ask: "Which first item is the best basis for the reading room's design fire?",
          replies: ["A single book on a table", "The foam armchairs in the study pod, beside the stacks", "A tanker truck in the lobby"],
          right: 1,
          why: "It is credible, it grows fast and it sits beside more fuel. A single book is too small to matter, and a tanker is not credible inside a library.",
        },
      },
      {
        lab: {
          title: "Choosing the first item",
          at: 1,
          intro: "Come to the burn table. Amara burned two chairs under the hood this morning, and their curves are on the screen. Which one is our design fire?",
          steps: [
            {
              do: "Read the wooden chair's curve",
              see: "It reaches 150 kW at about 4 minutes and peaks near 250 kW. Its growth fits α ≈ 0.003, the slow class.",
            },
            {
              do: "Read the foam armchair's curve",
              see: "It reaches 500 kW in about 100 seconds and peaks near 1,100 kW at 3 minutes. Its growth fits α ≈ 0.05, fast.",
            },
            {
              do: "Choose the design fire",
              ask: "The pod holds two foam armchairs side by side. Which design fire do you start from?",
              replies: ["The wooden chair: it is more common", "The foam armchair, fast, allowing for the second chair", "An average of the two curves"],
              right: 1,
              why: "Design for the credible worst case. The foam chair grows fast, and the chair beside it can ignite and push the peak higher. An average hides the danger.",
            },
          ],
          record: "Write the two α values, the two peaks, and which you would design for, with one reason.",
          after: "That is how a design fire is chosen: from test data on the real contents, not a guess.",
        },
      },
      { say: "Now the peak. Something caps it: the fuel runs out, the room runs out of air, or sprinklers hold it. FPE 302 covers sprinklers; here we cap by fuel." },
      {
        solve: {
          title: "Time to the design peak",
          prompt: "Marcus's design fire grows as a fast fire, α = 0.0469 kW/s², to a peak of 2,500 kW. Using t = √(Q ÷ α), how many seconds does it take to reach the peak? Round to the nearest second.",
          answer: 231,
          tolerance: 2,
          unit: "seconds",
          hints: [
            "Divide first: 2,500 ÷ 0.0469.",
            "That is about 53,300. Take the square root.",
          ],
          solution: "2,500 ÷ 0.0469 = 53,305. √53,305 = 231 s, just under four minutes, then the fire holds near 2.5 MW until the fuel runs low.",
          after: "231 seconds. That number goes straight into the memo and the model.",
        },
      },
      {
        say: "Then a model. Engineers turn the design fire into smoke layers and temperatures with software. Two free programs from NIST are standard.",
        board: {
          title: "The tools of the trade",
          lines: [
            "CFAST: a zone model, each room as two layers, fast",
            "FDS: computational fluid dynamics, detailed, slow",
            "Smokeview: shows FDS results in 3D",
            "All free from NIST; only as good as their inputs",
          ],
        },
      },
      { say: "A zone model like CFAST runs in seconds and suits simple rooms. FDS splits space into millions of cells and can run for days." },
      {
        check: {
          ask: "Marcus asks for a quick check of the smoke layer's height in a plain, boxy room. Which tool is the sensible first choice?",
          replies: ["CFAST, a zone model: fast and fit for a simple room", "FDS at its finest grid, for days", "No model: guess from experience"],
          right: 0,
          why: "A zone model answers simple-room questions in seconds. Save FDS for complex shapes like the open mezzanine, where the flow matters in detail.",
        },
      },
      { say: "Whatever the tool, garbage in, garbage out. Write down every input and where it came from, so a reviewer can check it." },
      {
        say: "Your memo to Marcus is short and plain. An architect needs the decision, the reasons and what it means for the drawings.",
        board: {
          title: "The design-fire memo",
          lines: [
            "The fire: first item, growth, peak, duration",
            "Why: the contents and the test data",
            "What it means: smoke, exits, materials",
            "What is assumed, and who must accept it",
          ],
        },
      },
      { say: "Who accepts it? In a performance-based design, the authority having jurisdiction, usually the local building or fire official, must agree to it." },
      { say: "Expect questions. A good reviewer will ask why fast and not ultrafast. Have the test data ready to show." },
      {
        code: {
          title: "Design-fire memo",
          kind: "write",
          prompt: "Write 80 to 170 words to Marcus: the design fire (its first item, growth class and peak with a number), one reason for it, and who must accept it.",
          starter: "Marcus, just design for a big fire.",
          tests: [
            { name: "80 to 170 words", words: [80, 170] },
            { name: "Two to five paragraphs", paragraphs: [2, 5] },
            { name: "Names the growth class", uses: "\\b(slow|medium|fast|ultrafast)\\b", flags: "i" },
            { name: "Gives the peak in kW or MW", uses: "\\d[\\d,.]*\\s?(kW|MW)" },
            { name: "Names the first item", uses: "armchair|sofa|chair", flags: "i" },
            { name: "Says who must accept it", uses: "authority|official|AHJ", flags: "i" },
          ],
          hints: [
            "Open with the fire itself: the first item, the growth class, the peak and how long to reach it.",
            "Give one reason from the burn tests.",
            "Close with the tools you will use and that the official must accept the design fire.",
          ],
          solution: "Hi Marcus,\n\nFor the reading room, I recommend a design fire that starts at the foam armchairs in the study pod. It grows as a fast t-squared fire and peaks at 2,500 kW after about 231 seconds, holding there until most of the fuel is used.\n\nWhy this fire: our burn tests showed the foam armchair reaching 500 kW in about 100 seconds, far faster than the wooden chairs, and the second chair beside it can join in. The paper in the stacks grows slowly and is not the controlling case.\n\nWe will run it in CFAST for the reading room and in FDS for the open mezzanine. The local building official, as the authority having jurisdiction, must accept this design fire before we rely on it.\n\nBest,\nSam",
          review: "The professor looks for a fire stated in numbers, a reason from data, the tools named, and a clear word on who accepts the design.",
          after: "An architect can design from that. Every number has a source.",
        },
      },
      {
        explain: {
          ask: "In your own words: what makes a design fire defensible?",
          look: ["credible", "data", "growth", "peak", "inputs"],
          model: "It starts from a credible first item that the room really holds, uses test data for its growth and peak, says what caps it, and lists every input with its source, so a reviewer can check each one.",
        },
      },
      { pause: PAUSE },
      { say: "So: a credible first item, growth from data, a cap you can defend, a model fit for the question, and a clear memo. Next, a workshop's solvents." },
    ],
    recap: [
      "A design fire states its first item, growth class, peak, what caps it, and its duration.",
      "Choose the worst credible first item from test data on the real contents. Do not average away danger.",
      "NIST's free CFAST (a zone model) and FDS (detailed flow) turn the design fire into smoke and heat. Record every input.",
      "The authority having jurisdiction must accept a performance-based design fire.",
    ],
    words: [
      { term: "design fire", means: "the stated HRR curve a building's fire safety is designed against" },
      { term: "credible worst case", means: "the most severe fire the space's real contents could plausibly make" },
      { term: "zone model", means: "a fire model that treats each room as a hot upper layer and a cool lower one, like CFAST" },
      { term: "FDS", means: "Fire Dynamics Simulator, NIST's free computational fluid dynamics model of fire and smoke" },
      { term: "authority having jurisdiction", means: "the official or office that approves a design, often the local building or fire official" },
    ],
    homework: {
      deed: "Write a one-page design-fire memo for a room you know",
      how: "1. Pick a public room you use: a classroom, a library corner, a waiting room.\n2. List its main burnable contents, without touching or moving anything.\n3. Choose the worst credible first item, a growth class and a peak, and find the time to the peak with t = √(Q ÷ α).\n4. Write a memo of 100 to 200 words in the lesson's shape: the fire, why, what it means, who must accept it.\n5. Save it. If you like, download CFAST from NIST and read its quick-start guide.",
      link: "https://pages.nist.gov/cfast/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "fpe301-11",
    title: "On the job: solvents in a workshop",
    minutes: 14,
    goals: [
      "Read a safety data sheet for flash point, limits and storage",
      "Size ventilation to keep vapor under 25% of the lower limit",
      "Read a combustible gas meter's %LEL, and know its limits",
    ],
    steps: [
      {
        say: "Today's client is Lena. She refinishes furniture in a small shop, using lacquer thinner and acetone. She asks whether her setup is safe.",
        board: {
          title: "FPE 301 · Lesson 11: Solvents in a workshop",
          lines: [
            "The job: a flammable-liquids review",
            "The safety data sheet",
            "Storage: safety cans and cabinets",
            "Ventilation: below 25% of the LFL",
          ],
        },
      },
      {
        say: "Start with each product's safety data sheet. In the U.S., OSHA requires one for every hazardous chemical at work, in 16 set sections.",
        board: {
          title: "The SDS sections you need",
          lines: [
            "Section 2: hazards, and the flammable category",
            "Section 7: handling and storage",
            "Section 8: exposure limits and ventilation",
            "Section 9: flash point and flammable limits",
          ],
        },
      },
      { say: "Acetone flashes near 0°F with an LFL of about 2.5%. Lacquer thinner is a blend, and its sheet gives a flash point well below room temperature." },
      { say: "Both are Class I liquids. At room temperature they are always giving off vapor that a spark can light." },
      { say: "Flammable liquids belong in approved safety cans and a flammable storage cabinet, away from heat, sparks and exits." },
      { say: "Codes limit how much may sit outside a cabinet in a work area. Read the fire code your city adopted, often the IFC, and NFPA 30, for the amounts." },
      {
        check: {
          ask: "Lena keeps three open gallon cans of lacquer thinner on a shelf by her space heater. What is the first thing to fix?",
          replies: ["Nothing: the cans are labeled", "Close them, store them in a cabinet, away from the heater", "Buy a bigger space heater"],
          right: 1,
          why: "Open cans give off vapor all the time, and a heater is an ignition source. Closed safety cans in a flammable cabinet, away from heat, remove both problems.",
        },
      },
      {
        say: "Then ventilation. A common design rule keeps vapor below 25% of the LFL, a safety factor of four. OSHA uses that limit for spray areas.",
        board: {
          title: "Ventilation to 25% of the LFL",
          lines: [
            "Q_vent = G ÷ (0.25 × LFL)",
            "G: vapor released, m³ per hour",
            "LFL as a fraction: 2.5% = 0.025",
            "Assumes perfect mixing; real rooms need margin",
          ],
        },
      },
      { say: "Worked example. Wiping releases 0.05 m³ of acetone vapor an hour. Q = 0.05 ÷ (0.25 × 0.025) = 0.05 ÷ 0.00625 = 8 m³ of air an hour." },
      { say: "Real exhaust is sized well above that, because mixing is never perfect. Ventilation guides multiply by a mixing factor, often 3 to 10." },
      { say: "These solvent vapors are heavier than air, too. Exhaust pickups go low, near the floor, where the vapor flows." },
      {
        solve: {
          title: "Exhaust for spraying",
          prompt: "Spraying releases 0.3 m³ of lacquer vapor an hour. Take its LFL as 1.2%. What airflow, in m³ per hour, keeps the vapor at 25% of the LFL, assuming perfect mixing?",
          answer: 100,
          unit: "m³ per hour",
          hints: [
            "0.25 × 0.012 = 0.003.",
            "0.3 ÷ 0.003 = ?",
          ],
          solution: "Q = G ÷ (0.25 × LFL) = 0.3 ÷ (0.25 × 0.012) = 0.3 ÷ 0.003 = 100 m³ an hour, with perfect mixing. A real booth multiplies that by a mixing factor.",
          after: "100 cubic meters an hour, before the mixing factor. A professional designs the real booth.",
        },
      },
      {
        lab: {
          title: "A gas meter reads %LEL",
          at: 0,
          intro: "Come to the demonstration table. Hollis has a combustible gas meter, the kind firefighters and safety officers carry, and a sealed test box.",
          steps: [
            {
              do: "Zero the meter in clean air",
              see: "The screen reads 0% LEL. Hollis says it must always be zeroed in clean air, never inside the space you are testing.",
            },
            {
              do: "Read the box after a little vapor is let in",
              see: "The reading climbs to 18% LEL and the meter beeps its first alarm, set at 10%.",
            },
            {
              do: "Convert the reading",
              ask: "The meter reads 18% LEL for a vapor whose LFL is 2.5%. How much vapor is in the air?",
              replies: ["About 0.45% by volume", "18% by volume", "2.5% by volume"],
              right: 0,
              why: "%LEL is a share of the lower limit. 18% of 2.5% is 0.45% by volume. The air cannot burn yet, but it is past the meter's alarm.",
            },
            {
              do: "Turn on the box's vent fan",
              see: "The reading falls to 3% LEL in a minute. Hollis notes that a meter calibrated on one gas reads others only approximately.",
            },
          ],
          record: "Write what %LEL means, and why a meter is zeroed in clean air.",
          after: "When a rule says 10% of the LFL, this is the reading it means.",
        },
      },
      {
        check: {
          ask: "A meter calibrated for methane reads 30% LEL in Lena's shop, which is full of acetone vapor. What do you say?",
          replies: ["Exactly 30% of acetone's limit: safe to keep working", "A real alarm: get out and ventilate; the reading is approximate", "Nothing: meters cannot sense acetone"],
          right: 1,
          why: "A reading for a gas other than the calibration gas is approximate, but 30% LEL is well past alarm levels. Get people out, ventilate, and find the source.",
        },
      },
      {
        say: "Then the report to Lena: what to change, in order of risk, and where a professional must take over.",
        board: {
          title: "Your recommendations",
          lines: [
            "Close the cans; store them in a flammable cabinet",
            "Remove the space heater and other ignition sources",
            "Exhaust ventilation, designed by a professional",
            "A gas detector, and a written routine",
          ],
        },
      },
      { say: "Know your limit. Electrical gear in a spray area must be rated for a hazardous location. That is for a licensed electrician and the fire official." },
      {
        explain: {
          ask: "In your own words: why do safety rules keep vapor at 25% of the LFL, not just anywhere below it?",
          look: ["margin", "mixing", "pockets", "factor"],
          model: "Vapor never mixes evenly. Near the source there are pockets much richer than the average. Keeping the average at a quarter of the lower limit leaves a safety factor of four, so those pockets stay below the point where they could burn.",
        },
      },
      { pause: PAUSE },
      { say: "So: the data sheet first, then storage, ventilation to a quarter of the LFL, a meter you understand, and a clear list. Next, choosing materials." },
    ],
    recap: [
      "Start every flammable-liquids review with each product's safety data sheet: sections 2, 7, 8 and 9.",
      "Keep flammable liquids closed, in safety cans and a flammable cabinet, away from heat and sparks.",
      "Ventilate to keep vapor under 25% of the LFL: Q = G ÷ (0.25 × LFL), times a mixing factor.",
      "%LEL is a share of the lower limit. Zero meters in clean air; readings for other gases are approximate.",
    ],
    words: [
      { term: "safety data sheet", means: "the 16-section sheet that comes with a hazardous chemical, giving its hazards and safe handling" },
      { term: "%LEL", means: "a gas meter's reading: how much of the lower explosive limit the air has reached" },
      { term: "flammable storage cabinet", means: "a double-walled metal cabinet made to keep flammable liquids away from a fire" },
      { term: "safety can", means: "an approved metal or plastic can with a spring-closing lid and a flame arrester" },
      { term: "mixing factor", means: "a multiplier on ventilation airflow to allow for vapor that does not mix evenly" },
    ],
    homework: {
      deed: "List the flammable liquids at home and where each is kept",
      how: "1. Without opening anything, list every flammable liquid in your home, garage or shed: fuels, solvents, aerosols, alcohol.\n2. For each, read the label and note the flash point or the flammable warning, and where it is kept.\n3. Mark any kept near a heater, a water heater, a furnace or a pilot light, or anywhere that is in the way out.\n4. Write one change for each mark, such as moving it to a cool shelf in a closed container.\n5. Keep the list. Never pour, mix or heat anything to test it.",
      link: "https://www.osha.gov/flammable-liquids",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "fpe301-12",
    title: "On the job: test reports for a restaurant",
    minutes: 14,
    goals: [
      "Read an ASTM E84 result and give its class",
      "Say what the NFPA 286 room-corner test shows",
      "Recommend a product without claiming more than its listing says",
    ],
    steps: [
      {
        say: "Today's client is Jo, an interior designer finishing a restaurant. She has two wall panels and a bench sofa, and asks which are safe to use.",
        board: {
          title: "FPE 301 · Lesson 12: Test reports for a client",
          lines: [
            "The job: materials for a restaurant",
            "ASTM E84 and its classes",
            "NFPA 286, for finishes that need more",
            "Furniture: TB 117-2013",
            "The email to the designer",
          ],
        },
      },
      {
        say: "You met the tunnel test, ASTM E84, in lesson four. It is the most common U.S. test for interior finish. Now read its full scale, as a report gives it.",
        board: {
          title: "ASTM E84 classes (flame spread index)",
          lines: [
            "Class A: 0 to 25",
            "Class B: 26 to 75",
            "Class C: 76 to 200",
            "Smoke-developed index: usually 450 or less",
          ],
        },
      },
      { say: "The building code says which class each space needs, by its use and whether it has sprinklers. Check the code your city adopted, usually the IBC." },
      { say: "A restaurant for 50 or more people is an assembly occupancy, A-2, and the rules are strict there because many people share one room." },
      { say: "Jo's panel A reports a flame spread of 20 and smoke of 350. Panel B reports 90 and 300. A is Class A. B is Class C." },
      {
        check: {
          ask: "A third panel reports flame spread 70 and smoke 500. How do you read it?",
          replies: ["Class B, and fine everywhere", "Class B for flame spread, but smoke over 450 usually rules it out", "Class A, since 70 is low"],
          right: 1,
          why: "70 is Class B, but a smoke-developed index of 500 is above the usual limit of 450 for interior finish. A report has two numbers, and both count.",
        },
      },
      {
        say: "Some materials, like foam plastics and textile wall coverings, need a bigger test. NFPA 286 lines a room's corner and burns a gas burner in it.",
        board: {
          title: "NFPA 286, the room-corner test",
          lines: [
            "A burner at 40 kW for 5 minutes, then 160 kW for 10",
            "Pass: no flashover during the test",
            "Peak HRR no more than 800 kW",
            "Total smoke within its limit",
          ],
        },
      },
      {
        solve: {
          title: "The burner's own energy",
          prompt: "In NFPA 286 the burner runs at 40 kW for 5 minutes, then at 160 kW for 10 minutes. How many megajoules does the burner alone release over the test?",
          answer: 108,
          unit: "MJ",
          hints: [
            "Energy = power × time in seconds: 40 kW × 300 s, and 160 kW × 600 s.",
            "12,000 kJ + 96,000 kJ = 108,000 kJ. Convert to MJ.",
          ],
          solution: "40 × 300 = 12,000 kJ. 160 × 600 = 96,000 kJ. Total 108,000 kJ = 108 MJ. If the room releases far more than that, the lining is feeding the fire.",
          after: "108 megajoules. That is the exposure; anything more came from the wall.",
        },
      },
      {
        lab: {
          title: "A small corner test",
          at: 1,
          intro: "Come to the burn table. Amara has a small corner rig lined with Jo's two panels. It is not a listing test, but it shows the difference.",
          steps: [
            {
              do: "Light the corner burner against panel A",
              see: "The flame stands in the corner and chars a narrow strip. It does not spread across the ceiling, and the panel stops burning when the burner shuts off.",
            },
            {
              do: "Repeat with panel B",
              see: "Within a minute flame climbs the corner, runs along the ceiling and starts down the far wall. Amara shuts the burner, and Hollis puts it out.",
            },
            {
              do: "Compare the two",
              ask: "What does this suggest you recommend?",
              replies: ["Panel A: Class A, and it stayed in the corner", "Either: both burned", "Panel B: it costs less"],
              right: 0,
              why: "Panel A behaved as its Class A rating suggests, and B spread fast. But a demonstration is not a listing: the advice rests on the reports and the class the code requires.",
            },
            {
              do: "Read the label on panel A's box",
              see: "It names the test, ASTM E84, the lab, the class and the thickness tested. Amara points out that the rating holds for that thickness, on that backing.",
            },
          ],
          record: "Why does a rating hold only for the product as it was tested?",
          after: "That label detail catches more designers than anything else.",
        },
      },
      { say: "A listing covers the product as tested: its thickness, its backing, its glue. Change one and the rating may not hold." },
      {
        say: "For upholstered furniture in the U.S., the federal rule is California's TB 117-2013. It tests for smoldering, like a cigarette.",
        board: {
          title: "Upholstered furniture",
          lines: [
            "TB 117-2013: a smolder test of cover and filling",
            "Look for its label on the furniture",
            "It does not test an open flame",
            "Some public spaces ask more: check local code",
          ],
        },
      },
      {
        check: {
          ask: "Jo's bench sofa has a TB 117-2013 label. What can you tell her?",
          replies: ["It resists a smoldering cigarette as tested, not an open flame", "It is fireproof", "It meets every code for a restaurant"],
          right: 0,
          why: "The label says it passed a smolder test. It says nothing about a lighter or a candle, and a restaurant's local rules may ask for more.",
        },
      },
      {
        say: "Now the email. Jo needs a clear choice, the reason in one line, and what to check before she orders.",
        board: {
          title: "The email to Jo",
          lines: [
            "Use panel A: Class A, smoke 350",
            "Do not use panel B in the dining room",
            "The bench: smolder-tested only",
            "Confirm the thickness and backing match the listing",
          ],
        },
      },
      { say: "Be honest about who decides. The code official approves interior finishes. You advise from the reports; you do not certify the room." },
      { say: "And never write fireproof. Nothing in a building is. Say what it was tested to, and how it did." },
      {
        code: {
          title: "Email to the designer",
          kind: "write",
          prompt: "Write 80 to 170 words to Jo: which panel to use and why (its class and a number), why not the other, what the bench's label means, and one thing to check before ordering.",
          starter: "Jo, panel A is fireproof, so use it.",
          tests: [
            { name: "80 to 170 words", words: [80, 170] },
            { name: "Two to five paragraphs", paragraphs: [2, 5] },
            { name: "Names the class", uses: "Class A" },
            { name: "Uses a number", uses: "\\d" },
            { name: "Explains the bench's label", uses: "TB 117|smolder", flags: "i" },
            { name: "Says what to check", uses: "thickness|backing|as tested", flags: "i" },
            { name: "Never says fireproof", lacks: "fire-?proof", flags: "i" },
          ],
          hints: [
            "Open with your recommendation and the report's numbers.",
            "Say what the TB 117-2013 label means, and what it does not.",
            "End with the thickness and backing check, and who approves.",
          ],
          solution: "Hi Jo,\n\nI recommend panel A for the dining room walls. Its ASTM E84 report gives a flame spread index of 20 and a smoke index of 350, which is Class A. Panel B scored 90, only Class C, so I would not use it there.\n\nThe bench sofa carries a TB 117-2013 label. That means it passed a smolder test, like a dropped cigarette. It was not tested against an open flame, so keep table candles away from it.\n\nBefore ordering, please confirm the panel's thickness and backing match the tested listing. The code official approves the finishes, so the final word is theirs.\n\nBest,\nSam",
          review: "The professor looks for a clear choice backed by the report's numbers, honest limits on the furniture label, the listing check, and no word like fireproof.",
          after: "Clear, honest, and something Jo can order from.",
        },
      },
      {
        note: {
          prompt: "Write the three ASTM E84 classes with their ranges, and one reason a listing may not cover what is installed.",
          example: "A 0–25, B 26–75, C 76–200, smoke usually 450 or less. A different thickness or backing was not tested.",
        },
      },
      { pause: PAUSE },
      { say: "You have now worked four real jobs. Next unit you carry one project of your own from start to finish, in your own home." },
    ],
    recap: [
      "ASTM E84 scores flame spread: Class A 0–25, B 26–75, C 76–200, with smoke usually limited to 450.",
      "NFPA 286 burns a room's corner at 40 then 160 kW: no flashover and a peak of 800 kW or less to pass.",
      "TB 117-2013 is a smolder test for U.S. upholstered furniture, not an open-flame test.",
      "A listing covers the product as tested. Advise from reports; the code official approves. Never write fireproof.",
    ],
    words: [
      { term: "ASTM E84", means: "the tunnel test that scores how fast flame spreads along an interior finish" },
      { term: "flame spread index", means: "the E84 score for flame spread: lower is better" },
      { term: "smoke-developed index", means: "the E84 score for how much smoke a finish gives off" },
      { term: "NFPA 286", means: "a room-corner fire test for wall and ceiling finishes" },
      { term: "TB 117-2013", means: "the smolder-resistance standard for upholstered furniture in the U.S." },
      { term: "listing", means: "a lab's record that a product, exactly as tested, met a standard" },
    ],
    homework: {
      deed: "Read the fire labels on furniture and finishes at home",
      how: "1. Find the law label on an upholstered chair, sofa or mattress at home. Note any standard it names, such as TB 117-2013 or 16 CFR 1633.\n2. Look up one wall panel, ceiling tile or rug sold at a home store, online, and find its fire rating (often an ASTM E84 class).\n3. For each, write what it was tested to and what it does not promise.\n4. Write a three-sentence email to a friend recommending one of them, with a number and no word like fireproof.\n5. Save the notes. Do not test anything with a flame.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "fpe301-13",
    title: "Project: plan your room's fire review",
    minutes: 13,
    goals: [
      "Choose one room you can measure, and frame a clear question about it",
      "Set criteria with numbers you can compute and check",
      "Write a project brief and a measurement plan",
    ],
    steps: [
      {
        say: "Welcome to the project unit. For four lessons you carry one real job: a fire dynamics review of one room in your own home.",
        board: {
          title: "FPE 301 · Lesson 13: Plan your project",
          lines: [
            "One room, one real question",
            "What you will measure and estimate",
            "Criteria with numbers",
            "Safety: nothing is burned, ever",
          ],
        },
      },
      { say: "You will use everything from this class: fuels, HRR, the t-squared fire, flashover two ways, the fully developed fire. All on your own room." },
      { say: "It is safe, it costs nothing, and at the end you have a real piece of engineering work to show." },
      {
        say: "Your review answers four questions about the room. Write them at the top of your brief.",
        board: {
          title: "Your four questions",
          lines: [
            "What is in it to burn, in MJ?",
            "Which item is largest, and how fast could it grow?",
            "How big a fire flashes it over, and how soon?",
            "What one change would buy the most time?",
          ],
        },
      },
      { say: "Choose a room you use and can measure freely: a bedroom, a living room, a dorm room. If you rent, you change nothing without asking." },
      {
        check: {
          ask: "Which project question is best?",
          replies: ["Is my house safe?", "How many seconds to flashover in my bedroom for a fast fire, door open?", "What is fire?"],
          right: 1,
          why: "It is specific, and it names a number you can compute. The others are too broad to answer with a calculation.",
        },
      },
      {
        say: "Then your criteria: what you will compare the room against at the end.",
        board: {
          title: "Example criteria",
          lines: [
            "Time to flashover, fast fire: over 3 minutes",
            "A working smoke alarm in or by the room",
            "Two ways out of the room",
            "No heater or open flame within 3 ft of anything that burns",
          ],
        },
      },
      { say: "Some criteria are numbers you compute. Some are checks you make by looking. A good review has both." },
      {
        say: "Then the measurement plan. Write what you will record before you start, so you do not forget a door at the end.",
        board: {
          title: "What you will record",
          lines: [
            "The room: length, width, height, in meters",
            "Each opening: width, height, and if it is usually open",
            "The big items: material and rough mass",
            "Smoke alarms, and ignition sources",
          ],
        },
      },
      { say: "Estimate masses honestly. A mattress is 20 to 35 kg, a wooden dresser 40 to 70, a foam armchair 15 to 30. Write a range if you are unsure." },
      {
        lab: {
          title: "A practice survey of the model room",
          at: 0,
          intro: "Come to the demonstration table. Before your own room, practice on the model room, built at a tenth of real size. Record it as you will at home.",
          steps: [
            {
              do: "Measure the model room",
              see: "The model is 0.40 m by 0.30 m by 0.24 m. At full scale that is 4.0 by 3.0 by 2.4 meters.",
            },
            {
              do: "Measure its door",
              see: "The door is 0.08 m wide and 0.20 m high: 0.8 by 2.0 meters at full scale.",
            },
            {
              do: "Find the flashover size",
              ask: "At full scale, what does Babrauskas's rule give, Q = 750 A √H?",
              replies: ["About 1,700 kW", "About 1,200 kW", "About 2,400 kW"],
              right: 0,
              why: "A = 0.8 × 2.0 = 1.6 m² and √2.0 = 1.414, so Q = 750 × 1.6 × 1.414 = 1,697 kW. Scale up first; never use the model's own sizes in the rule.",
            },
            {
              do: "List the model's contents",
              see: "A foam bed, a small wooden desk, a shelf of card books. You note each one with its material and its mass at full scale.",
            },
          ],
          record: "Write the full-scale sizes you recorded, and one item you would weigh or estimate differently at home.",
          after: "Your home survey is the same, at full size. Now the safety rules.",
        },
      },
      {
        say: "Safety is part of the project. You measure and estimate. You never light, heat or test anything.",
        board: {
          title: "Project safety rules",
          lines: [
            "Never burn, heat or test anything",
            "Do not move heavy furniture alone",
            "No ladders on your own; measure what you can reach",
            "Ask before measuring a room that is not yours",
          ],
        },
      },
      {
        check: {
          ask: "You want to know how fast your armchair's foam burns. What do you do?",
          replies: ["Cut off a piece and light it outside", "Look up published test data for similar foam, and cite it", "Hold a lighter to the chair's corner briefly"],
          right: 1,
          why: "Published cone and furniture tests give the data safely. Never burn anything for this project: real tests need a hood, a calorimeter and trained people.",
        },
      },
      {
        solve: {
          title: "Thomas's size for the model room",
          prompt: "At full scale the model room is 4.0 × 3.0 × 2.4 m with one door, 0.8 m × 2.0 m. Using Thomas, Q = 7.8 A_T + 378 A √H, with A_T the walls, floor and ceiling less the door, what is the flashover size? Round to the nearest kW.",
          answer: 1292,
          tolerance: 5,
          unit: "kW",
          hints: [
            "Floor and ceiling: 2 × 12 = 24 m². Walls: 2 × 9.6 + 2 × 7.2 = 33.6 m². Less the door's 1.6: A_T = 56.0 m².",
            "7.8 × 56.0 = 436.8. 378 × 1.6 × 1.414 = 855.3. Add them.",
          ],
          solution: "A_T = 24 + 33.6 − 1.6 = 56.0 m². 7.8 × 56.0 = 437 kW. 378 × 1.6 × 1.414 = 855 kW. Q = 1,292 kW.",
          after: "1,292 kW by Thomas against 1,697 by Babrauskas. Your plan already gives a range.",
        },
      },
      { say: "Your own room's numbers come next lesson. Today, the plan: the question, the criteria, what you will record, and the rules you will keep." },
      {
        code: {
          title: "Your project brief",
          kind: "write",
          prompt: "Write 60 to 150 words: the room, your question, two or more criteria with numbers, what you will record, and one safety rule.",
          starter: "I will look at my room.",
          tests: [
            { name: "60 to 150 words", words: [60, 150] },
            { name: "Four to twelve sentences", sentences: [4, 12] },
            { name: "Asks about flashover", uses: "flashover", flags: "i" },
            { name: "Names your criteria", uses: "criteri", flags: "i" },
            { name: "Uses numbers", count: "\\d+", min: 2 },
            { name: "States a safety rule", uses: "never|not (burn|light|heat)", flags: "i" },
          ],
          hints: [
            "Name the room and its rough size, then ask your question with a number in it.",
            "List two criteria with numbers, then what you will record.",
            "End with a safety rule: you will never burn or heat anything.",
          ],
          solution: "My project is a fire dynamics review of my bedroom, which is about 3.5 by 3 meters. My question is how many seconds a fast fire would take to reach flashover with the door open. My criteria are a time to flashover over 3 minutes, a working smoke alarm by the room, and no heater within 3 feet of the bed. I will record the room's size, each opening, the main items with their materials and masses, and the alarms. I will never burn or heat anything; all fire data will come from published tests.",
          review: "The professor looks for a testable question, criteria with numbers, a clear list of what will be recorded, and a safety rule.",
          after: "That is a real brief. It says what you will do and how you will know.",
        },
      },
      {
        note: {
          prompt: "Write your four project questions in your own words, as they apply to the room you chose.",
          example: "What burns in my bedroom, in MJ? Is the armchair the biggest first item? How many kW and seconds to flashover? Would closing the door help most?",
        },
      },
      { pause: PAUSE },
      { say: "Next lesson you do the survey and the numbers. Bring a tape measure, your notebook and your brief." },
    ],
    recap: [
      "Your project: a fire dynamics review of one room you can measure, with a question you can answer in numbers.",
      "Set criteria before you measure: some computed, like time to flashover, some checked by eye, like a working alarm.",
      "Plan what to record: sizes, openings, big items with materials and masses, alarms, ignition sources.",
      "Nothing is burned, heated or tested. Fire data comes from published tests.",
    ],
    words: [
      { term: "project brief", means: "a short page giving the project's place, question, criteria and plan" },
      { term: "criterion", means: "a standard you can check, such as a time to flashover over 3 minutes" },
      { term: "survey", means: "a careful record of a room: its sizes, openings and contents" },
      { term: "ignition source", means: "anything that could start a fire: a heater, a candle, a damaged cord" },
    ],
    homework: {
      deed: "Choose your room and write your project brief",
      how: "1. Choose the room: your bedroom, living room or dorm room. If you rent, plan to change nothing without asking.\n2. Write your brief of 60 to 150 words: the room, your question, two criteria with numbers, what you will record, one safety rule.\n3. Make a blank recording table: room sizes, openings, items (material, mass), alarms, ignition sources.\n4. Find a tape measure and a way to weigh or look up masses (a bathroom scale for small items, the maker's listing for furniture).\n5. Save the brief and the table as a document.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "fpe301-14",
    title: "Project: survey the room and run the numbers",
    minutes: 14,
    goals: [
      "Turn a room survey into a fuel load in MJ",
      "Size the largest item's fire from published data",
      "Compute flashover size and time two ways",
    ],
    steps: [
      {
        say: "Today is the work itself. You survey your room and turn it into numbers, step by step, with every input written down.",
        board: {
          title: "FPE 301 · Lesson 14: Do the review",
          lines: [
            "Survey: sizes, openings, contents",
            "Fuel load: mass × heat of combustion",
            "The largest item: its peak and growth",
            "Flashover: size and time, two ways",
          ],
        },
      },
      {
        say: "Fuel load first. For each item, its mass times its heat of combustion. Use round values, and say where they came from.",
        board: {
          title: "Heats of combustion to use (MJ/kg)",
          lines: [
            "Wood: 18 · Paper and cotton: 16",
            "Polyurethane foam: 25",
            "Polyester fabric: 22",
            "Polyethylene and polypropylene: about 43",
          ],
        },
      },
      { say: "Worked example, a bedroom: a mattress with 25 kg of foam, a 40 kg wooden bed frame, 30 kg of cotton clothes, 20 kg of books, a 25 kg wooden desk." },
      {
        solve: {
          title: "Fuel load of a bedroom",
          prompt: "Using those masses and the board's values (foam 25, wood 18, cotton and paper 16 MJ/kg; the desk is wood), what is the room's total fuel energy, in MJ?",
          answer: 2595,
          tolerance: 10,
          unit: "MJ",
          hints: [
            "Mattress 25 × 25 = 625. Frame 40 × 18 = 720. Clothes 30 × 16 = 480.",
            "Books 20 × 16 = 320. Desk 25 × 18 = 450. Add all five.",
          ],
          solution: "625 + 720 + 480 + 320 + 450 = 2,595 MJ. Over a floor of 10.5 m², that is about 247 MJ/m².",
          after: "About 2,600 MJ. Now ask whether that is believable.",
        },
      },
      { say: "Divide by the floor area to compare: 2,595 ÷ 10.5 = 247 MJ/m². Lesson eight's dwelling average was 780. Far lower often means you missed things." },
      {
        check: {
          ask: "Your survey gives 120 MJ/m², far under the 780 average for homes. What do you do first?",
          replies: ["Celebrate: the room is very safe", "Recount: carpet, curtains, closets and boxes are easy to miss", "Throw out your survey and use 780"],
          right: 1,
          why: "A result far below typical surveys usually means items were missed. Check closets, floor coverings and storage, and say in your report how you checked.",
        },
      },
      {
        say: "Next, the largest single item. It sets the early fire. Find published test data for something like it; NIST's fire calorimetry database is free.",
        board: {
          title: "Sizing the first item",
          lines: [
            "Find a tested item like yours",
            "Note its peak HRR and its growth",
            "Fit α = Q ÷ t² on the steady rise",
            "Cite the source; say how yours differs",
          ],
        },
      },
      { say: "Watch the date. Since 2007, U.S. mattresses must pass an open-flame test, 16 CFR 1633: a peak of no more than 200 kW in its first 30 minutes." },
      { say: "Most homes still hold older upholstered furniture, and its foam can grow fast. That is often your real first item, not the bed." },
      {
        lab: {
          title: "A mattress under the open-flame test",
          at: 1,
          intro: "Come to the burn table. Amara is running a mattress the way 16 CFR 1633 asks: two gas burners on its top and side, the hood measuring HRR.",
          steps: [
            {
              do: "Start the burners",
              see: "Two T-shaped burners play on the top and the side for about a minute, then shut off. The cover chars, and a small flame lingers.",
            },
            {
              do: "Read the curve at 10 minutes",
              see: "The HRR peaked near 90 kW and is falling. The total heat so far is about 9 MJ.",
            },
            {
              do: "Judge the result",
              ask: "The limits are 200 kW at peak over 30 minutes, and 15 MJ in the first 10. Does this mattress pass?",
              replies: ["Yes: 90 kW and 9 MJ are under both limits", "No: it burned at all", "It cannot be judged without a sofa"],
              right: 0,
              why: "Both numbers are under the limits, so it passes. Passing does not mean it cannot burn: it means it resists this exposure long enough to give people time.",
            },
            {
              do: "Compare an old foam armchair",
              see: "Amara pulls up a test of a 1990s foam armchair: 500 kW at 100 seconds, and a peak near 1,100 kW. A far bigger first item.",
            },
          ],
          record: "Write which item in your own room would likely make the biggest early fire, and why.",
          after: "Know when an item was made and under what rules. It changes your design fire.",
        },
      },
      { say: "Now flashover. Use your room's sizes in both rules from lesson seven, and turn each into a time for a medium and a fast fire." },
      {
        solve: {
          title: "Flashover time for the bedroom",
          prompt: "A bedroom 3.5 × 3.0 × 2.4 m has one door, 0.8 m × 2.0 m. Babrauskas gives Q = 750 A √H. For a fast fire, α = 0.0469 kW/s², how many seconds to flashover? Round to the nearest second.",
          answer: 190,
          tolerance: 2,
          unit: "seconds",
          hints: [
            "Q = 750 × 1.6 × 1.414 = 1,697 kW.",
            "t = √(1,697 ÷ 0.0469) = √36,185.",
          ],
          solution: "Q = 750 × 1.6 × 1.414 = 1,697 kW. t = √(1,697 ÷ 0.0469) = √36,185 = 190 s, just over three minutes.",
          after: "190 seconds by Babrauskas. Thomas's smaller size gives you even less.",
        },
      },
      { say: "Do Thomas's rule the same way, with your room's own walls, floor and ceiling. For this bedroom it gives about 1,250 kW, below Babrauskas's size." },
      {
        say: "Lay it out in a table so the range is plain. This table is the heart of your review.",
        board: {
          title: "Your results table",
          lines: [
            "Fuel load: total MJ, and MJ/m²",
            "First item: peak kW and α, with its source",
            "Flashover: Babrauskas and Thomas, in kW",
            "Time: medium and fast, in seconds",
          ],
        },
      },
      {
        check: {
          ask: "Your two rules give 1,250 and 1,697 kW. For a fast fire, which time goes in your summary as the design time?",
          replies: ["The time to 1,250 kW, the earlier one", "The time to 1,697 kW", "The average of the two"],
          right: 0,
          why: "The smaller size is reached first and leaves less time. For life safety, the earliest credible flashover is the one to design around.",
        },
      },
      { say: "Keep a list of every assumption beside the table: the masses you guessed, the growth class you chose, the door open. A reviewer will ask." },
      {
        explain: {
          ask: "In your own words: why can an old foam armchair matter more to your review than a new mattress of the same size?",
          look: ["1633", "peak", "growth", "foam", "standard"],
          model: "A new mattress has passed the open-flame test, so its early peak is held to 200 kW. An old foam armchair was made under no such rule, and tests show it can grow fast past a megawatt. The first item sets how soon the room flashes over.",
        },
      },
      { pause: PAUSE },
      { say: "Next lesson you check every number, then make one real improvement and see how much time it buys." },
    ],
    recap: [
      "Fuel load = the sum of mass × heat of combustion. Compare its MJ/m² with typical surveys, and recount if it is far off.",
      "Size the first item from published tests, and know the rules it was made under, like 16 CFR 1633 for mattresses.",
      "Find flashover by Babrauskas and Thomas, and the time for medium and fast growth.",
      "Put it all in one table, with every assumption listed beside it.",
    ],
    words: [
      { term: "fuel load", means: "the total energy of a room's burnable contents, in MJ" },
      { term: "16 CFR 1633", means: "the U.S. open-flame standard every mattress sold since 2007 must pass" },
      { term: "first item ignited", means: "the item a fire starts on, which sets the early growth" },
      { term: "assumption", means: "a value you chose or guessed, written down so others can check it" },
    ],
    homework: {
      deed: "Survey your room and fill in your results table",
      how: "1. Measure your room and every opening in meters. Note which are usually open.\n2. List the main items with material and mass (weigh small things, look up furniture). Do not move heavy furniture alone.\n3. Work out the fuel load in MJ and MJ/m².\n4. Find a published test of an item like your largest one and note its peak and α.\n5. Work out flashover by both rules and the time for medium and fast fires. Fill in the table, with an assumptions list beside it.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "fpe301-15",
    title: "Project: check the numbers and make one change",
    minutes: 13,
    goals: [
      "Check a review with unit, size and direction tests",
      "Find which guess your answer depends on most",
      "Make one safe improvement, and record before and after",
    ],
    steps: [
      {
        say: "Welcome back. Your numbers are done. Today you check them as a reviewer would, then make the room better and count the gain.",
        board: {
          title: "FPE 301 · Lesson 15: Check and improve",
          lines: [
            "Checks: units, size, direction, a second method",
            "Sensitivity: which guess matters most",
            "One real improvement",
            "Before and after",
          ],
        },
      },
      {
        say: "Run four checks on every number in your table. Most errors fall out in the first two.",
        board: {
          title: "Four checks",
          lines: [
            "Units: kW, MJ, seconds, meters, all labeled",
            "Size: is it the size you expected?",
            "Direction: does a bigger door give a bigger Q?",
            "Second method: does another rule roughly agree?",
          ],
        },
      },
      { say: "A bedroom fuel load of 25,000 MJ fails the size check: ten times typical. A flashover time of 4 seconds fails it too. Find the slip." },
      { say: "Then the direction check. Make the door wider in your sheet: the flashover size should go up. If it goes down, a formula is wrong." },
      {
        check: {
          ask: "Your table says a fast fire flashes the room over in 3,000 seconds. What is the likely error?",
          replies: ["None: fast fires are slow", "A unit or square-root slip: a fast fire takes minutes", "The room must be very large"],
          right: 1,
          why: "A fast fire reaches 1 to 2 MW in roughly two and a half to three and a half minutes. 3,000 s is fifty minutes, so look for a missing square root or minutes used as seconds.",
        },
      },
      {
        say: "Sensitivity: change one guess at a time and see how far the answer moves. The biggest mover is where your effort should go.",
        board: {
          title: "One guess at a time",
          lines: [
            "Growth: medium against fast",
            "The first item's peak: ±50%",
            "The door: open against shut",
            "Masses: ±30%",
          ],
        },
      },
      { say: "Growth class moves time to flashover by about two: medium against fast is √(0.0469 ÷ 0.0117), about 2. That one choice dominates." },
      {
        solve: {
          title: "Medium against fast",
          prompt: "For the bedroom's flashover size of 1,697 kW, how many seconds does a medium fire, α = 0.0117 kW/s², take? Round to the nearest second.",
          answer: 381,
          tolerance: 2,
          unit: "seconds",
          hints: [
            "t = √(Q ÷ α). Divide first: 1,697 ÷ 0.0117.",
            "That is about 145,000. Take the square root.",
          ],
          solution: "1,697 ÷ 0.0117 = 145,043. √145,043 = 381 s, about six and a half minutes, twice the fast fire's 190 s.",
          after: "381 against 190. Your summary must say which you used, and why.",
        },
      },
      { say: "For foam furniture, fast is the cautious choice. Say so in your review, and show the medium result beside it." },
      {
        say: "Now the improvement. The biggest gain at home costs nothing: close the door. UL's research shows a shut door holds back fire and smoke.",
        board: {
          title: "Close before you doze",
          lines: [
            "A shut door keeps hot gas and smoke out",
            "UL tests: closed bedrooms stayed far cooler",
            "Smoke alarms: test monthly, replace at 10 years",
            "Heaters and candles 3 ft from anything that burns",
          ],
        },
      },
      {
        lab: {
          title: "The model house, door open and shut",
          at: 0,
          intro: "Come to the demonstration table. Two identical model houses, a small burner in each hallway. In one the bedroom door is open, in the other shut.",
          steps: [
            {
              do: "Light both hallway burners",
              see: "Smoke fills both hallways. In the open-door model the hot layer pours through the doorway into the bedroom within a minute.",
            },
            {
              do: "Read the bedroom thermocouples at 3 minutes",
              see: "Open door: 230°C near the ceiling and climbing. Shut door: 31°C, barely above where it started.",
            },
            {
              do: "Explain the gap",
              ask: "Why is the shut-door bedroom so much cooler?",
              replies: ["The door keeps the hot gas and smoke out", "Its hallway fire is smaller", "Its thermocouple is broken"],
              right: 0,
              why: "The two fires are the same. The door is a barrier: hot gas and smoke stay out, and the room stays survivable far longer.",
            },
            {
              do: "Put both burners out",
              see: "Hollis lifts the shut-door bedroom's roof. The air inside is clear. The open-door bedroom is black with soot.",
            },
          ],
          record: "Write the two bedroom temperatures at 3 minutes, and what they mean for your own door at night.",
          after: "A door costs nothing and buys minutes. It is often the best finding a review like yours makes.",
        },
      },
      { say: "Pick one change you can make yourself, safely, today: close the door at night, move a heater, test an alarm, clear a cord from under a rug." },
      {
        check: {
          ask: "Which improvement is safe and within the project's rules?",
          replies: ["Rewire the outlet behind the bed", "Move the space heater 3 ft from the bed and test the alarm", "Take the battery out of a noisy alarm"],
          right: 1,
          why: "Moving a heater and testing an alarm are safe and take minutes. Electrical work is for a licensed electrician, and an alarm must never be disabled.",
        },
      },
      { say: "Then redo the numbers that change, and write before and after side by side. A check, like a working alarm, is written pass or fail." },
      {
        say: "Some things you find but cannot fix. The review says who to tell, and you tell them.",
        board: {
          title: "What you report, not fix",
          lines: [
            "A missing or dead smoke alarm in a rental: the owner",
            "Damaged wiring or outlets: an electrician",
            "Blocked exits in a shared building: the manager",
            "A gas smell: leave, then call the gas company or 911",
          ],
        },
      },
      {
        note: {
          prompt: "Write your one improvement, with before and after. Then write the guess your answer depends on most.",
          example: "Moved the heater from 1 ft to 4 ft from the bed. Alarm: failed the test, new battery, passed. Most sensitive: growth class, about 2× in time.",
        },
      },
      { pause: PAUSE },
      { say: "Next lesson you finish the review, write it up, and learn how to talk about it in an interview." },
    ],
    recap: [
      "Check every number: units, size, direction, and a second method.",
      "Change one guess at a time. Growth class moves time to flashover by about two, more than anything else.",
      "Closing the door is the cheapest big gain: a shut door keeps hot gas and smoke out of a room.",
      "Make one safe change yourself and record before and after. Report what you cannot fix to the person who can.",
    ],
    words: [
      { term: "sensitivity", means: "how much an answer changes when one input changes" },
      { term: "sanity check", means: "a quick test of whether a number is the size and direction you expect" },
      { term: "close before you doze", means: "UL's advice to sleep with the bedroom door shut, to hold back fire and smoke" },
      { term: "before and after", means: "the same measure taken before and after a change, to show what it did" },
    ],
    homework: {
      deed: "Check your numbers, make one safe change, and record it",
      how: "1. Run the four checks on every number in your table and fix any slip.\n2. Change one guess at a time (growth class, the first item's peak, masses) and note how far the time to flashover moves.\n3. Make one safe change: close the door at night, move a heater 3 ft from anything that burns, or test your smoke alarm.\n4. Write before and after side by side.\n5. Note anything you found but cannot fix, and tell the right person. No electrical work, no ladders alone.",
      link: "https://closeyourdoor.org",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "fpe301-16",
    title: "Project: finish and show your review",
    minutes: 13,
    goals: [
      "Write a one-page fire dynamics review with results and limits",
      "Describe the project on a résumé and in an interview",
      "Choose what to learn next in fire protection",
    ],
    steps: [
      {
        say: "Last lesson. You turn your work into a one-page review someone else can read, and you learn to talk about it.",
        board: {
          title: "FPE 301 · Lesson 16: Finish and show",
          lines: [
            "The one-page review",
            "Limits, said plainly",
            "Your résumé line and interview story",
            "What to learn next",
          ],
        },
      },
      {
        say: "A review page has five parts, and a reader should get the answer from its first two lines.",
        board: {
          title: "The one-page review",
          lines: [
            "Summary: the question and the answer",
            "Room and method: survey, rules, data sources",
            "Results table: fuel, first item, flashover, times",
            "Improvement: before and after",
            "Limits and next steps",
          ],
        },
      },
      { say: "Write the summary last, though it goes first. For example: a fast fire could flash my bedroom over in about three minutes with the door open." },
      { say: "The limits section is where you show you are an engineer. Say what the rules ignore, which guess matters most, and that nothing was tested." },
      {
        check: {
          ask: "Which limit statement belongs in your review?",
          replies: ["My results are exact", "The flashover rules are rough fits; the times could be off by tens of percent", "There are no limits, since I used formulas"],
          right: 1,
          why: "Honest limits make a review trustworthy. The rules are estimates and the masses are guesses, and a reader needs to know how far to trust the numbers.",
        },
      },
      {
        solve: {
          title: "The earliest flashover",
          prompt: "Your bedroom's Thomas size is 1,250 kW. For a fast fire, α = 0.0469 kW/s², how many seconds to flashover by t = √(Q ÷ α)? Round to the nearest second.",
          answer: 163,
          tolerance: 2,
          unit: "seconds",
          hints: [
            "Divide first: 1,250 ÷ 0.0469.",
            "That is about 26,650. Take the square root.",
          ],
          solution: "1,250 ÷ 0.0469 = 26,652. √26,652 = 163 s. That is under a three-minute criterion, the earliest credible flashover in the review.",
          after: "163 seconds. Short of three minutes, and your review must say so plainly.",
        },
      },
      { say: "So this bedroom fails the three-minute criterion with its door open. That is a real finding. Do not hide it; it is why the door matters." },
      {
        say: "On a résumé, name the work, the method and the result, in one line with a number.",
        board: {
          title: "Your résumé line",
          lines: [
            "Fire dynamics review of a residential room",
            "Fuel survey, t² growth, two flashover rules",
            "Found about 3 min to flashover; door closure advised",
            "Tools: a spreadsheet and published NIST data",
          ],
        },
      },
      { say: "In an interview, tell it as a short story: the question, what you did, what you found, what you changed, what you would do with more time." },
      { say: "Keep it under two minutes. End with the result and the change, not the formulas. People remember a door closed." },
      {
        check: {
          ask: "An interviewer asks what you would do with more time. Which answer shows the most?",
          replies: ["Nothing: it was finished", "Model the room in CFAST or FDS and compare with my hand estimates", "Burn a chair to check"],
          right: 1,
          why: "Checking hand estimates against a model is how engineers check themselves. It names a real tool and shows judgment. Burning anything at home is never the answer.",
        },
      },
      {
        code: {
          title: "Your review's summary and limits",
          kind: "write",
          prompt: "Write 90 to 180 words: the room, your question, the main result with numbers, your improvement, and two limits.",
          starter: "My room is fine.",
          tests: [
            { name: "90 to 180 words", words: [90, 180] },
            { name: "Two to four paragraphs", paragraphs: [2, 4] },
            { name: "Gives the flashover result", uses: "flashover", flags: "i" },
            { name: "At least three numbers", count: "\\d+", min: 3 },
            { name: "Names your improvement", uses: "door|alarm|heater", flags: "i" },
            { name: "States limits", uses: "limit|estimate|assum", flags: "i" },
            { name: "Claims nothing exact", lacks: "\\bexact(ly)?\\b", flags: "i" },
          ],
          hints: [
            "Open with the room, the question and the result as a range in seconds.",
            "Give your improvement with before and after.",
            "End with two limits: the rules are rough, and the masses are estimates.",
          ],
          solution: "Summary. I reviewed the fire dynamics of my bedroom, 3.5 by 3.0 by 2.4 meters, to ask how soon a fire could flash it over. With the door open, two flashover rules give 1,250 to 1,697 kW, which a fast fire reaches in about 163 to 190 seconds. That is under my three-minute criterion. The fuel load is about 2,600 MJ, and the largest early fuel is an older foam armchair.\n\nImprovement. I now close the door at night, moved the space heater 4 feet from the bed, and tested the smoke alarm, which passed.\n\nLimits. The flashover rules are rough fits to experiments, and the masses are my estimates. Nothing was burned or tested; growth rates come from published data, and the answer depends most on the growth class I assumed.",
          review: "The professor looks for the answer first, numbers with units, the improvement with before and after, and honest limits.",
          after: "That is a review someone else can read and trust.",
        },
      },
      {
        say: "What next? This class leads straight on, and the field has a clear road into it.",
        board: {
          title: "What to learn next",
          lines: [
            "FPE 302: detection and sprinklers",
            "FPE 303: egress, structure and smoke control",
            "Free: NIST's CFAST and FDS, and their guides",
            "SFPE, the society; the PE exam in fire protection",
          ],
        },
      },
      { say: "In the U.S., fire protection engineers can be licensed through NCEES's PE exam in fire protection, after a degree and years under a licensed engineer." },
      { say: "Fire departments, insurers, test labs like UL, and code offices all hire people who understand how fires grow. You now speak their language." },
      {
        explain: {
          ask: "In your own words: tell the story of your project in four sentences, as you would in an interview.",
          look: ["question", "measured", "found", "changed"],
          model: "I wanted to know how soon a fire could flash over my bedroom. I surveyed the room, estimated its fuel load and used two flashover rules with t-squared growth. I found about three minutes with the door open, so I now close it at night and moved a heater. With more time I would model it in CFAST to check my hand numbers.",
        },
      },
      { pause: PAUSE },
      { say: "That is FPE 301. You can follow a fire from its first vapor to a burning room, put numbers on it and explain it plainly. Well done." },
    ],
    recap: [
      "A one-page review leads with the answer, then the method, a results table, the improvement, and its limits.",
      "Report a finding that fails a criterion plainly. Honest limits make the review trustworthy.",
      "On a résumé: the work, the method, a result with a number. In an interview: a two-minute story.",
      "Next: FPE 302 and 303, NIST's CFAST and FDS, SFPE, and in time the PE exam in fire protection.",
    ],
    words: [
      { term: "executive summary", means: "the opening lines of a report that give the question and the answer" },
      { term: "limitations", means: "a report's honest account of what its method ignores and how far to trust it" },
      { term: "SFPE", means: "the Society of Fire Protection Engineers, the field's professional society" },
      { term: "PE license", means: "a professional engineer's license, earned by exam and experience, needed to sign designs" },
    ],
    homework: {
      deed: "Finish your one-page review, résumé line and interview story",
      how: "1. Write your one-page review in five parts: summary, room and method, results table, improvement, limits.\n2. Read it aloud once, and cut any sentence that does not help a reader.\n3. Write your résumé line: the work, the method and a result with a number.\n4. Record yourself telling the project's story in under two minutes on your phone.\n5. Save all three together. If you like, share the review with someone you live with and ask one question it raises.",
      link: "https://www.sfpe.org",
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
  {
    ask: "A safety data sheet gives a liquid's flash point as 120°F. Under NFPA 30, which class is it?",
    replies: ["Class IA, flammable", "Class IC, flammable", "Class II, combustible", "Class IIIB"],
    right: 2,
    why: "NFPA 30's Class II covers flash points from 100°F up to just below 140°F. 120°F falls there: a combustible liquid, still able to flash if warmed.",
  },
  {
    ask: "A fuel gas is half methane (LFL 5.0%) and half propane (LFL 2.1%). By Le Chatelier's rule, about what is its lower flammable limit?",
    replies: ["About 2.96%", "About 3.55%", "About 7.1%", "About 5.0%"],
    right: 0,
    why: "1 ÷ (0.5/5.0 + 0.5/2.1) = 1 ÷ 0.338 = 2.96%. The mixture's limit lies between its parts, nearer the more dangerous propane.",
  },
  {
    ask: "A test fire reaches 450 kW 100 seconds after steady growth begins. Which t² growth class does it fit best?",
    replies: ["Slow", "Medium", "Ultrafast", "Fast"],
    right: 3,
    why: "α = Q ÷ t² = 450 ÷ 10,000 = 0.045 kW/s², close to the fast class's 0.0469.",
  },
  {
    ask: "An HRR curve rises in a straight line to 1,500 kW and falls back to zero 600 seconds after it began. About how much heat did it release?",
    replies: ["900 MJ", "450 MJ", "45 MJ", "4,500 MJ"],
    right: 1,
    why: "The area of the triangle is ½ × 600 s × 1,500 kW = 450,000 kJ, or 450 MJ. Kilowatts times seconds gives kilojoules.",
  },
  {
    ask: "Two flashover rules give 1,300 kW and 1,800 kW for the same room. Which should a life-safety estimate use?",
    replies: ["1,300 kW: a growing fire reaches it sooner, leaving less time", "1,800 kW: the larger number is more cautious", "Neither, until the room is burned in a test", "1,550 kW, their average"],
    right: 0,
    why: "A smaller flashover size is reached sooner by a growing fire, so it gives the least time to escape. Report both and design for the earlier one.",
  },
  {
    ask: "After flashover, a room's only opening is a window 1.0 m wide and 1.0 m high. Using Q ≈ 1,500 A √H, about what is its fully developed HRR?",
    replies: ["750 kW", "3,000 kW", "15,000 kW", "1,500 kW"],
    right: 3,
    why: "A √H = 1.0 × 1.0 = 1.0, so Q ≈ 1,500 kW. Past flashover the air through the openings, not the fuel, sets the fire's size.",
  },
  {
    ask: "Which approach best follows NFPA 921, the guide for fire investigations?",
    replies: ["Decide the cause early, then gather the evidence that supports it", "Treat the deepest char as the origin, always", "Test each hypothesis against all the data, and say undetermined if none survives", "Call any fire with heavy damage deliberately set"],
    right: 2,
    why: "NFPA 921 asks for the scientific method: collect data, form hypotheses, test them against every fact. Deciding first invites expectation bias.",
  },
  {
    ask: "A process releases 0.2 m³ of vapor an hour. Its LFL is 2.0%. With perfect mixing, what airflow keeps it at 25% of the LFL?",
    replies: ["10 m³ an hour", "40 m³ an hour", "400 m³ an hour", "4 m³ an hour"],
    right: 1,
    why: "Q = G ÷ (0.25 × LFL) = 0.2 ÷ (0.25 × 0.02) = 0.2 ÷ 0.005 = 40 m³ an hour. A real system adds a mixing factor on top.",
  },
  {
    ask: "A combustible gas meter reads 20% LEL for a vapor whose LFL is 2.5%. What is the vapor's concentration in the air?",
    replies: ["0.5% by volume", "20% by volume", "2.5% by volume", "12.5% by volume"],
    right: 0,
    why: "%LEL is a share of the lower limit: 20% of 2.5% is 0.5% by volume. Too lean to burn, but past a typical first alarm of 10% LEL.",
  },
  {
    ask: "A wall panel's ASTM E84 report gives a flame spread index of 30 and a smoke-developed index of 400. How do you read it?",
    replies: ["Class A, since 30 is low", "Class C, and never allowed indoors", "Class B, but a smoke index of 400 rules it out", "Class B, with smoke within the usual 450 limit"],
    right: 3,
    why: "Flame spread 26 to 75 is Class B, and 400 is under the usual smoke limit of 450. Whether Class B is allowed depends on the space and the code.",
  },
];
