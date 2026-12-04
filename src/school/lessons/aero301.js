// AERO 301 — Aerodynamics. Professor Yusuf Tarhan, the Wing & Wave Room (the
// Survey Hall, Ironhold). Lift, drag and the airfoil; finite wings and induced
// drag; compressible flow and shock waves; wind tunnels and using their data.
// Its stations: 0 the demonstration table (the small wind tunnel), 1 the wing
// models (Ibrahim's yarn-tufted wings), 2 the wave tank (Dana: the water's
// "sound barrier"). The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "aero301-1",
    title: "Lift, drag and the shape of an airfoil",
    minutes: 13,
    goals: [
      "Name the parts of an airfoil and explain how a wing makes lift",
      "Use the lift equation to find the lift of a wing",
      "Describe a stall and where drag comes from",
    ],
    steps: [
      {
        say: "Welcome to the Wing & Wave Room. I'm Professor Tarhan. Today we find out what a wing really does to the air.",
        board: {
          title: "AERO 301 · Lesson 1: Lift, drag, the airfoil",
          lines: [
            "The airfoil and its words",
            "Lift and drag: the two forces",
            "Why a wing lifts",
            "The lift equation, and the stall",
          ],
        },
      },
      { say: "I flew kites off the harbor wall as a boy. A kite is a wing on a string, and it taught me more than my first textbook did." },
      {
        say: "Slice a wing across and you see an airfoil. Learn its words first. Everything else hangs on them.",
        board: {
          title: "The airfoil",
          lines: [
            "leading edge: the rounded front",
            "trailing edge: the sharp rear",
            "chord c: the straight line from front to rear",
            "camber: how much the middle line curves",
            "angle of attack α: angle between chord and oncoming air",
          ],
        },
      },
      { say: "Angle of attack is measured to the oncoming air, not to the horizon. A plane can fly level with a big α or climb steeply with a small one." },
      {
        say: "The air pushes on every inch of the wing. Add it all up. The part across the oncoming air is lift. The part along it is drag.",
        board: {
          title: "The two forces",
          lines: [
            "lift L: perpendicular to the oncoming air",
            "drag D: parallel to it, pointing downstream",
            "weight W: straight down, always",
            "Lift is not always 'up'. It is 'across the flow'.",
          ],
        },
      },
      {
        check: {
          ask: "A glider is in a steep dive with its wings level. Which way does its lift point?",
          replies: [
            "Straight up, against gravity",
            "Across the flight path, tilted forward of straight up",
            "Along the flight path, forward",
            "Across the flight path, tilted back of straight up",
          ],
          right: 1,
          why: "Lift is perpendicular to the flight path. In a dive the path points down and forward, so the perpendicular on the wing's upper side tilts forward of vertical.",
        },
      },
      { say: "Why does a wing lift? Look at pressure. Air speeds up over the curved top, and where air speeds up its pressure drops." },
      { say: "Lower pressure on top and higher pressure below push the wing up. Newton says the same thing: the wing turns air downward, and the air pushes back up." },
      { say: "One myth to drop today. Air over the top does not have to 'meet up' with air below at the trailing edge. The air on top actually arrives first." },
      {
        check: {
          ask: "A flat board tilted at 5° to the wind lifts, though its top and bottom match. Which idea explains it?",
          replies: [
            "Air on top must travel farther, so it goes faster",
            "The board turns the air downward, and the top pressure drops",
            "A flat board makes no lift at any angle",
            "Warm air under the board rises and pushes it",
          ],
          right: 1,
          why: "Tilt turns the air downward and lowers the pressure on top. A flat board has no extra distance on top, so the equal-transit-time story fails here.",
        },
      },
      {
        lab: {
          title: "Yarn on a wing: lift, camber and the stall",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has wings on a stand with yarn taped along the top, so you can watch the air.",
          steps: [
            {
              do: "Set the flat plate at 0°",
              see: "The yarn lies flat along both faces. On the balance, the plate shows no lift at all.",
            },
            {
              do: "Tilt the plate to 6°",
              see: "The yarn on top streams smoothly and bends down behind the trailing edge. The balance now shows steady lift.",
            },
            {
              do: "Swap in the cambered wing at 0°",
              ask: "The curved wing sits at zero angle of attack. Will it make lift?",
              replies: [
                "No, zero angle means zero lift",
                "Yes, a little: its curve alone turns the air down",
                "Yes, as much as the plate made at 6°",
              ],
              right: 1,
              why: "Camber turns the air downward even at zero angle. A typical cambered section only makes zero lift when tilted a couple of degrees nose-down.",
            },
            {
              do: "Raise the angle to 20°",
              see: "The yarn on top flicks forward and tangles. The wake thickens, the lift reading drops, and the wing shudders. That is a stall.",
            },
            {
              do: "Ask Ibrahim how to recover",
              ask: "The wing is stalled. What is the fix?",
              replies: [
                "Raise the angle even more",
                "Lower the angle of attack",
                "Only add speed and keep the angle",
              ],
              right: 1,
              why: "A stall happens when the angle of attack is too big. Lower it and the flow reattaches. Extra speed alone does not help if the angle is still too big.",
            },
          ],
          record: "In your own words: what did the yarn do as the angle grew, and why did the lift fall at the end?",
          after: "That is the whole story of lift: it grows with angle until the air can no longer follow the surface.",
        },
      },
      {
        say: "Engineers compare wings with one equation. The dynamic pressure at speed V is q, and lift is q times area times a coefficient.",
        board: {
          title: "The lift and drag equations",
          lines: [
            "q = ½ρV²  (dynamic pressure)",
            "L = q S C_L        D = q S C_D",
            "ρ = 1.225 kg/m³ at sea level (standard day)",
            "S = wing area; C_L, C_D set by shape and angle",
          ],
        },
      },
      { say: "Double the speed and q grows fourfold, so lift does too. That is why a plane needs a long run at takeoff: at low speed, lift is small." },
      {
        say: "The coefficient C_L packs the shape and angle into a single number. For a thin airfoil it grows about 0.11 per degree, until the stall.",
        board: {
          title: "Lift coefficient of a thin airfoil",
          lines: [
            "C_L ≈ 0.11 × (α − α₀) with α in degrees",
            "α₀: angle of zero lift",
            "symmetric airfoil: α₀ = 0°",
            "typical cambered airfoil: α₀ about −2°",
          ],
        },
      },
      {
        solve: {
          title: "Lift of a light airplane",
          prompt: "A wing has area S = 16 m². It flies at 50 m/s at sea level (ρ = 1.225 kg/m³) with C_L = 0.5. How much lift does it make? Use `L = ½ρV²S·C_L`.",
          answer: 12250,
          tolerance: 50,
          unit: "N",
          hints: [
            "First find the dynamic pressure q = ½ρV² = 0.5 × 1.225 × 50².",
            "q = 1,531.25 Pa. Now multiply by S and C_L: 1,531.25 × 16 × 0.5.",
          ],
          solution: "q = ½ρV² = 0.5 × 1.225 × 2,500 = 1,531.25 Pa. L = q S C_L = 1,531.25 × 16 × 0.5 = 12,250 N.",
          after: "About 12,250 newtons holds up roughly 1,250 kilograms: the weight of a small airplane.",
        },
      },
      {
        say: "Past the stall angle, which is often between 12° and 18° depending on the shape, the flow separates from the top. Lift falls and drag jumps.",
      },
      {
        say: "Drag comes from two main places. Skin friction is air rubbing the surface. Pressure drag is the low-pressure wake behind a blunt shape.",
        board: {
          title: "Where drag comes from",
          lines: [
            "skin friction: air dragging on the surface (boundary layer)",
            "pressure drag: a wide wake behind a blunt shape",
            "streamlining shrinks the wake and so cuts pressure drag",
            "induced drag: the price of lift (next lesson)",
          ],
        },
      },
      {
        check: {
          ask: "Same wing, same angle of attack, but the speed doubles. What happens to the drag force?",
          replies: [
            "It doubles",
            "It stays the same",
            "It grows about fourfold",
            "It grows about eightfold",
          ],
          right: 2,
          why: "D = q S C_D, and q goes with V². With C_D about the same, doubling the speed makes four times the drag. Lift grows fourfold in the same way.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a wing stall at a certain angle of attack, and what do you do about it?",
          look: ["angle", "separate", "flow", "lower"],
          model: "Past a certain angle the air can no longer follow the top surface. It separates, lift falls and drag jumps. The cure is to lower the angle of attack so the flow reattaches.",
        },
      },
      { pause: PAUSE },
      { say: "That is the core. A wing is a shape that turns air, and every number we use is a way of counting that turn." },
    ],
    recap: [
      "Chord, camber and angle of attack describe an airfoil. Lift is across the oncoming air and drag is along it.",
      "A wing lifts by turning air downward, which also lowers the pressure on top.",
      "L = ½ρV²·S·C_L. Lift and drag both grow with the square of speed.",
      "Past a stall angle the flow separates: lift falls and drag jumps. You cure it by lowering the angle.",
    ],
    words: [
      { term: "airfoil", means: "the cross-section shape of a wing, built to make lift with low drag" },
      { term: "chord", means: "the straight-line distance from an airfoil's front edge to its rear edge" },
      { term: "camber", means: "the curvature of an airfoil's middle line" },
      { term: "angle of attack", means: "the angle between the chord and the oncoming air" },
      { term: "lift coefficient", means: "C_L: a number that sets how much lift a wing makes at a given q and area" },
      { term: "stall", means: "the loss of lift when the flow separates from the top at too big an angle" },
      { term: "boundary layer", means: "the thin layer of air next to a surface that is slowed by friction" },
    ],
    homework: {
      deed: "Find the lift coefficient of a real airplane in cruise",
      how: "Pick a light plane such as the Cessna 172 and look up its wing area, weight and cruise speed (its manual or encyclopedia page). Find q at sea level, then C_L = W ÷ (q × S), since in level flight lift equals weight. Expect a number between about 0.2 and 0.6. Write one sentence on why that is below the stall value.",
      link: "https://www.grc.nasa.gov/www/k-12/airplane/index.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "aero301-2",
    title: "Finite wings and induced drag",
    minutes: 13,
    goals: [
      "Compute the aspect ratio of a wing",
      "Explain where tip vortices and induced drag come from",
      "Estimate the induced drag coefficient of a finite wing",
    ],
    steps: [
      {
        say: "Last time the wing went on forever, like a plank across a tunnel. Real wings end, and the ends change everything.",
        board: {
          title: "AERO 301 · Lesson 2: Finite wings",
          lines: [
            "Wingtips and their vortices",
            "Downwash and induced drag",
            "Aspect ratio",
            "The price of lift",
          ],
        },
      },
      { say: "Under a lifting wing the pressure is higher than above it. At the tip, air spills around from underneath to the top." },
      { say: "That spill curls into a spinning rope of air, a tip vortex. Every lifting wing leaves two behind it." },
      { say: "Heavy airliners leave strong ones that can roll a small plane following too close. That is why controllers space landings by aircraft size." },
      {
        say: "The vortices also drag air downward around the wing, which is downwash. The wing now meets air that slopes down, so its lift tilts backward.",
        board: {
          title: "Induced drag",
          lines: [
            "tip vortices cause downwash across the wing",
            "downwash tilts the lift vector back by α_i",
            "the backward part of the lift is induced drag",
            "no lift on a finite wing, no escape from it",
          ],
        },
      },
      {
        say: "Long, narrow wings spill less air over the tips. We measure that shape with aspect ratio: span squared over area.",
        board: {
          title: "Aspect ratio",
          lines: [
            "AR = b² / S   (b = wingspan, S = wing area)",
            "rectangular wing: AR = b / c",
            "sailplane: about 20 to 40",
            "airliner: about 8 to 11 · small airplane: about 6 to 8",
            "fighter jet: about 2 to 4",
          ],
        },
      },
      {
        check: {
          ask: "A wing has a span of 12 m and an area of 18 m². What is its aspect ratio?",
          replies: ["1.5", "0.67", "8", "4"],
          right: 2,
          why: "AR = b²/S = 144 ÷ 18 = 8. The other numbers come from dividing the wrong things: 18 ÷ 12 is 1.5, and 12 ÷ 18 is 0.67.",
        },
      },
      {
        say: "The induced-drag coefficient has a clean form. It grows with the square of C_L and shrinks as aspect ratio grows.",
        board: {
          title: "Induced drag coefficient",
          lines: [
            "C_Di = C_L² / (π · e · AR)",
            "e: span efficiency, at most 1",
            "elliptical lift across the span: e = 1",
            "real wings: e about 0.7 to 0.95",
            "total drag: C_D = C_D0 + C_Di",
          ],
        },
      },
      { say: "Because C_Di grows with C_L squared, induced drag is biggest when the plane is slow and heavy: climbing out after takeoff, or flying near the stall." },
      {
        check: {
          ask: "A plane flies at the same speed, but passengers add 10% to its weight. By how much does induced drag change?",
          replies: ["No change", "About 10% more", "About 21% more", "About 100% more"],
          right: 2,
          why: "Lift must rise 10%, so C_L rises 10%. Induced drag follows C_L², and 1.1² = 1.21: about 21% more.",
        },
      },
      {
        lab: {
          title: "Tip vortices and aspect ratio",
          at: 1,
          intro: "Back to the wing models. Ibrahim has two wings of the same area, one long and thin, one short and wide, with yarn at the tips.",
          steps: [
            {
              do: "Watch the long wing's tip",
              see: "The tufts near the tip curl up and around in a small spiral. You are watching air spill from the high-pressure side to the low.",
            },
            {
              do: "Watch the short wing's tip",
              see: "The curl is bigger, and it reaches a larger share of the span. More of this wing feels the spill.",
            },
            {
              do: "Set both to the same lift",
              ask: "Both wings must make the same lift at the same speed. Which needs the bigger angle of attack?",
              replies: [
                "The long, narrow wing",
                "The short, wide wing",
                "They need the same angle",
              ],
              right: 1,
              why: "A low-aspect-ratio wing has a flatter lift slope because more of it is spoiled by downwash. It must tilt more, and tilting more costs more induced drag.",
            },
            {
              do: "Fit a small winglet to the short wing",
              see: "The tip curl tightens and shrinks. The balance shows slightly less drag at the same lift. A winglet blocks some of the spill.",
            },
            {
              do: "Choose a wing for a sailplane",
              ask: "A sailplane has no engine and flies at high C_L. Which wing would you pick?",
              replies: ["The long, narrow wing", "The short, wide wing"],
              right: 0,
              why: "A sailplane lives at high lift coefficient with no thrust to waste. Induced drag is a large part of its drag, so it wants the highest aspect ratio it can build.",
            },
          ],
          record: "In your own words: where did the air curling at the wingtip come from, and what did it cost the wing?",
          after: "You saw induced drag with your own eyes. That curl at the tip is lift being paid for.",
        },
      },
      {
        say: "Aspect ratio also changes how a wing responds to angle. A finite wing's lift slope is lower than the infinite wing's.",
        board: {
          title: "Lift slope of a finite wing",
          lines: [
            "a = a₀ / (1 + a₀ / (π e AR))",
            "a₀ = 2π per radian = 0.11 per degree (thin airfoil)",
            "AR = 8, e = 0.9: a = 4.9 per rad, about 0.086 per degree",
            "low AR: flatter slope, bigger angle for the same lift",
          ],
        },
      },
      {
        say: "So why not make every wing very long and thin? It gets heavy, flexes, and will not fit in a hangar. Structures, the next class, shows the weight cost.",
      },
      { say: "Pick the shape by the job. A sailplane wants the longest, thinnest wing it can build. A fighter, built for speed and sharp turns, wants a short one." },
      { say: "Winglets are the compromise: they act like extra span without the full structural cost. Airliner makers quote a few percent in fuel saved." },
      {
        solve: {
          title: "Induced drag coefficient",
          prompt: "A wing of aspect ratio 8 and span efficiency e = 0.85 flies at C_L = 0.5. Find the induced-drag coefficient `C_Di = C_L² / (π·e·AR)`.",
          answer: 0.0117,
          tolerance: 0.0003,
          hints: [
            "Square the lift coefficient first: 0.5² = 0.25.",
            "The bottom is π × 0.85 × 8 = 21.36. Now divide 0.25 by it.",
          ],
          solution: "C_L² = 0.25. π·e·AR = 3.1416 × 0.85 × 8 = 21.36. C_Di = 0.25 ÷ 21.36 = 0.0117.",
          after: "A bit more than one hundredth. It looks small, but it will be a big share of this wing's drag.",
        },
      },
      {
        solve: {
          title: "Induced drag as a force",
          prompt: "The same wing has S = 16 m² and flies at 50 m/s at sea level (ρ = 1.225 kg/m³), with C_Di = 0.0117. What is the induced drag force? Use `D_i = ½ρV²·S·C_Di`.",
          answer: 286.7,
          tolerance: 3,
          unit: "N",
          hints: [
            "q = ½ρV² = 0.5 × 1.225 × 50² = 1,531.25 Pa.",
            "q × S = 1,531.25 × 16 = 24,500. Multiply by 0.0117.",
          ],
          solution: "q = 1,531.25 Pa. q S = 24,500 N. D_i = 24,500 × 0.0117 = 286.7 N. Compare with the lift of 12,250 N: about 43 to 1 for this one part of the drag.",
          after: "About 290 newtons of induced drag against 12,250 of lift. Long wings keep that ratio small.",
        },
      },
      {
        check: {
          ask: "Which flight has the biggest share of its drag from induced drag?",
          replies: [
            "A heavy plane climbing slowly just after takeoff",
            "The same plane at high-speed cruise",
            "A plane in a fast, shallow dive",
            "They all have the same share",
          ],
          right: 0,
          why: "Slow and heavy means high C_L, and C_Di grows with C_L². At cruise C_L is low, so induced drag is a smaller share and the other drag dominates.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a long, narrow wing make less induced drag than a short, wide one?",
          look: ["tip", "vortex", "downwash", "aspect ratio"],
          model: "Less of a long wing is near a tip, so less air spills around it. The tip vortices and the downwash they cause are weaker, so the lift tilts back less and the induced drag is smaller.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A finite wing sheds tip vortices. Their downwash tilts the lift back, and that backward part is induced drag.",
      "Aspect ratio AR = b²/S. Long, narrow wings have a high AR and make less induced drag.",
      "C_Di = C_L² / (π e AR). It is largest at high C_L: slow and heavy.",
      "Low-AR wings need more angle for the same lift. Winglets cut the spill without the full weight of a longer span.",
    ],
    words: [
      { term: "tip vortex", means: "the spinning rope of air a lifting wing sheds from each tip" },
      { term: "downwash", means: "air pushed downward behind and around a lifting wing" },
      { term: "induced drag", means: "the drag that comes with making lift on a finite wing" },
      { term: "aspect ratio", means: "AR = b²/S, the span squared divided by the wing area" },
      { term: "span efficiency", means: "e, how close a wing's lift across its span is to the best possible, at most 1" },
      { term: "winglet", means: "a small upturned tip surface that weakens the tip vortex" },
    ],
    homework: {
      deed: "Compare the aspect ratio of three aircraft",
      how: "Look up the wingspan and wing area of a sailplane, a light airplane such as a Cessna 172, and an airliner such as an A320 or a 737. Work out AR = b²/S for each. Write which should have the least induced drag at the same C_L and why. It is fine to use an encyclopedia page for the numbers.",
      link: "https://en.wikipedia.org/wiki/Lift-induced_drag",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "aero301-3",
    title: "Compressible flow and shock waves",
    minutes: 14,
    goals: [
      "Compute the speed of sound and a Mach number",
      "Explain why supersonic flight makes a Mach cone and shock waves",
      "Use a normal-shock relation and the sweep idea",
    ],
    steps: [
      {
        say: "Until now, air was a fluid that does not squeeze. At high speed it does. Let us see what changes when the air has to compress.",
        board: {
          title: "AERO 301 · Lesson 3: Compressible flow",
          lines: [
            "The speed of sound and Mach number",
            "Mach waves and the Mach cone",
            "Shocks: pressure jumps, speed drops",
            "Transonic drag and swept wings",
          ],
        },
      },
      { say: "Below about Mach 0.3, air changes density by less than 5% around a body, so we treat it as incompressible. Above that, the squeeze counts." },
      {
        say: "The speed of sound is how fast a small pressure change travels. It depends on temperature, not pressure.",
        board: {
          title: "Speed of sound and Mach number",
          lines: [
            "a = √(γ R T)   air: γ = 1.4, R = 287 J/(kg·K)",
            "sea level, 288 K: a = 340 m/s",
            "11 km altitude, 217 K: a = 295 m/s",
            "Mach number M = V / a",
          ],
        },
      },
      {
        check: {
          ask: "Why is the speed of sound lower at an airliner's cruise altitude than at sea level?",
          replies: [
            "The air is much thinner there",
            "The air is colder there",
            "The air pressure is lower there",
            "The plane's speed lowers it",
          ],
          right: 1,
          why: "a = √(γRT) depends only on temperature. At 11 km the standard air is about 217 K, colder than at the ground, so sound is slower.",
        },
      },
      {
        say: "Engineers sort flight into regimes by Mach number. Each one needs different tools.",
        board: {
          title: "Flow regimes",
          lines: [
            "M < 0.3: incompressible",
            "0.3 to about 0.8: subsonic, compressible",
            "about 0.8 to 1.2: transonic",
            "1.2 to 5: supersonic",
            "M > 5: hypersonic",
          ],
        },
      },
      { say: "Below Mach 1, air ahead of a wing 'hears' it coming through pressure waves and moves aside. Above Mach 1 the wing outruns its own warning." },
      {
        say: "A source moving faster than sound leaves its waves behind it. They line up along a cone: the Mach cone.",
        board: {
          title: "The Mach cone",
          lines: [
            "sin μ = 1 / M   (μ = Mach angle)",
            "M = 2: μ = 30°",
            "M = 3: μ = 19.5°",
            "A sonic boom is that cone sweeping across the ground.",
          ],
        },
      },
      {
        lab: {
          title: "A wave tank for the Mach cone",
          at: 2,
          intro: "Come over to the wave tank. Dana has it shallow, where water waves behave a lot like sound. We will tow a paddle faster and faster.",
          steps: [
            {
              do: "Fill the tank shallow",
              see: "Dana sets the water about 2 cm deep. In water this shallow all waves travel at one speed, c = √(g·h), about 0.44 m/s. Like sound in air.",
            },
            {
              do: "Tow the paddle slowly",
              see: "Each ripple spreads in a circle, and the circles are nested: closer together ahead of the paddle than behind it. Waves still run out ahead.",
            },
            {
              do: "Tow at exactly the wave speed",
              see: "The circles all touch at the paddle's nose and pile into one tall ridge directly ahead. Dana calls it the water's sound barrier.",
            },
            {
              do: "Tow at twice the wave speed",
              ask: "What does the wake look like now?",
              replies: [
                "A V-shaped wedge trailing behind the paddle",
                "Circles spreading ahead of the paddle",
                "No wake at all",
              ],
              right: 0,
              why: "The paddle outruns its waves. Every ripple ends up inside a V that runs back from the paddle, the same Mach cone an aircraft draws in air.",
            },
            {
              do: "Measure the wedge angle",
              ask: "Using sin μ = c/v for a paddle at twice wave speed, what is the half-angle?",
              replies: ["30°", "45°", "60°"],
              right: 0,
              why: "sin μ = c/v = 1/2, so μ = 30°. In this shallow tank a faster paddle leaves a narrower wedge, and so does a faster airplane.",
            },
          ],
          record: "In your own words: why does the wake become a wedge once the paddle outruns the waves?",
          after: "The water is only an analogy, but its math is the same. A jet at Mach 2 draws that 30 degree wedge in air.",
        },
      },
      {
        say: "Flow that must slow down suddenly forms a shock: a very thin sheet where pressure, density and temperature jump up and speed drops.",
        board: {
          title: "Normal shock, γ = 1.4",
          lines: [
            "p₂/p₁ = 1 + (2γ/(γ+1))·(M₁² − 1)",
            "M₁ = 2:  p₂/p₁ = 4.5",
            "ρ₂/ρ₁ = 2.67 · T₂/T₁ = 1.69",
            "M₂ = 0.577: always below 1 behind it",
          ],
        },
      },
      { say: "The shock makes the air hotter and slower. Some of the energy is lost for good, and you feel it as wave drag. A shock is expensive." },
      {
        check: {
          ask: "Air hits a normal shock at Mach 2. Right behind the shock, the air is:",
          replies: [
            "Supersonic, cooler and lower pressure",
            "Supersonic, hotter and lower pressure",
            "Subsonic, hotter and higher pressure",
            "Subsonic, cooler and higher pressure",
          ],
          right: 2,
          why: "Across a normal shock pressure, density and temperature jump up, and the flow drops below Mach 1 (0.577 here).",
        },
      },
      { say: "Let us put numbers on it. A speed in Mach is only half an answer until you know the temperature, since a changes with it." },
      {
        solve: {
          title: "Speed of an airliner at Mach 0.85",
          prompt: "An airliner cruises at Mach 0.85 where the air is 216.65 K. Use `a = √(1.4 × 287 × T)`. What is its speed through the air, in m/s?",
          answer: 250.8,
          tolerance: 1,
          unit: "m/s",
          hints: [
            "First the speed of sound: a = √(1.4 × 287 × 216.65). Start with 1.4 × 287 = 401.8.",
            "401.8 × 216.65 = 87,050, and its square root is 295.0 m/s. Multiply by 0.85.",
          ],
          solution: "a = √(1.4 × 287 × 216.65) = √87,050 = 295.0 m/s. V = M × a = 0.85 × 295.0 = 250.8 m/s, about 903 km/h.",
          after: "Close to 900 km an hour. That is the speed an airliner is designed around.",
        },
      },
      {
        say: "Wings feel trouble before Mach 1. Over a wing, air speeds up. At a flight Mach near 0.8, a pocket on top can reach Mach 1, and a shock appears.",
      },
      {
        say: "That shock makes drag climb steeply. The speed where it starts is the drag-rise Mach number. Airliners cruise just under it, at M 0.78 to 0.85.",
        board: {
          title: "Transonic flight and sweep",
          lines: [
            "shock pocket on the wing starts the drag rise",
            "drag rises steeply near M = 1",
            "sweeping the wing back by Λ: the wing 'feels' V·cos Λ",
            "so a swept wing delays the drag rise",
          ],
        },
      },
      {
        say: "Below the drag rise, compressibility boosts lift: C_L = C_L0/√(1 − M²), the Prandtl-Glauert rule. At Mach 0.6 that is 1.25 times the low-speed value.",
      },
      {
        solve: {
          title: "Pressure jump across a shock",
          prompt: "A normal shock forms in air at Mach 3. Use `p₂/p₁ = 1 + (2γ/(γ+1))(M₁² − 1)` with γ = 1.4. How many times is the pressure behind the shock higher than ahead of it?",
          answer: 10.33,
          tolerance: 0.05,
          hints: [
            "2γ/(γ+1) = 2.8 ÷ 2.4 = 1.1667.",
            "M₁² − 1 = 8. Multiply 1.1667 × 8 = 9.333, then add 1.",
          ],
          solution: "2γ/(γ+1) = 1.1667. M₁² − 1 = 9 − 1 = 8. p₂/p₁ = 1 + 1.1667 × 8 = 10.33.",
          after: "Ten times in a blink. That sudden squeeze is why shocks load a structure so hard.",
        },
      },
      {
        check: {
          ask: "A jet flies at Mach 1.25. What is the half-angle of its Mach cone, from sin μ = 1/M?",
          replies: ["37°", "45°", "81°", "53°"],
          right: 3,
          why: "sin μ = 1/1.25 = 0.8, so μ = 53°. Close to Mach 1 the cone is wide; the faster the jet, the narrower it becomes.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a plane at Mach 2 make a shock instead of the smooth flow it makes at Mach 0.5?",
          look: ["warning", "pressure", "sound", "shock"],
          model: "At Mach 0.5 the pressure waves outrun the plane and tell the air to move aside, so the flow bends smoothly. At Mach 2 the plane outruns its own waves. The air gets no warning and is squeezed suddenly in a shock.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "The speed of sound a = √(γRT) depends on temperature. Mach number is V ÷ a.",
      "Above Mach 1 a body outruns its own pressure waves. They form a cone with sin μ = 1/M.",
      "A normal shock raises pressure, density and temperature and drops the flow below Mach 1. It costs energy as wave drag.",
      "Transonic drag rises where local shocks form. Sweeping the wing back delays the rise.",
    ],
    words: [
      { term: "Mach number", means: "the speed of a body divided by the local speed of sound" },
      { term: "compressible flow", means: "flow in which the density of the air changes noticeably" },
      { term: "Mach cone", means: "the cone of waves behind a body moving faster than sound" },
      { term: "shock wave", means: "a very thin surface where air pressure, density and temperature jump up" },
      { term: "transonic", means: "flight near the speed of sound, where some of the flow is supersonic and some is not" },
      { term: "wave drag", means: "drag caused by shock waves, which waste the flow's energy" },
      { term: "sweep", means: "angling a wing back, which delays the drag rise" },
    ],
    homework: {
      deed: "Compute the speed of sound where you are today",
      how: "Look up today's temperature, turn it into kelvin (°C + 273.15), and use a = √(1.4 × 287 × T), about 20.05 × √T in m/s. At 20°C you get about 343 m/s. Then find the Mach number of a car at 65 mph (29 m/s). At the next thunderstorm, count seconds from flash to thunder and multiply by a to estimate the distance.",
      link: "https://en.wikipedia.org/wiki/Speed_of_sound",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "aero301-4",
    title: "Wind tunnels and testing a design",
    minutes: 13,
    goals: [
      "Turn wind-tunnel readings into lift and drag coefficients",
      "Explain Reynolds number and why a model test needs care",
      "Use test data to pick an angle and size a wing",
    ],
    steps: [
      {
        say: "Before a new airplane flies, models of it spend thousands of hours in wind tunnels. Today you learn to read what they report.",
        board: {
          title: "AERO 301 · Lesson 4: Wind tunnels",
          lines: [
            "How a tunnel works",
            "From balance readings to coefficients",
            "Reynolds number and scaling",
            "Using the data in a design",
          ],
        },
      },
      { say: "The Wright brothers built their own tunnel in 1901 because the published wing data had failed them. They tested their own shapes with a box and a fan." },
      {
        say: "A tunnel is a controlled breeze. Straight, smooth air matters more than strong air.",
        board: {
          title: "Parts of a tunnel",
          lines: [
            "fan: drives the air round the circuit",
            "settling chamber: screens smooth the flow",
            "contraction: speeds and straightens the flow",
            "test section: the model sits here",
            "diffuser: slows the air and recovers pressure",
          ],
        },
      },
      { say: "Air is pushed through at a speed you set. The tunnel does not care which moves, the plane or the air. The flow around the model is the same." },
      { say: "The model rides on a balance, a force-measuring stand, often held from behind on a thin sting. It reads lift, drag and the pitching moment." },
      {
        say: "Raw forces only fit one size and speed. So divide by q S and get coefficients that describe the shape itself.",
        board: {
          title: "From readings to coefficients",
          lines: [
            "q = p_total − p_static  (Pitot-static tube)",
            "C_L = L / (q S)",
            "C_D = D / (q S)",
            "L/D = C_L / C_D: how efficient the wing is",
          ],
        },
      },
      {
        check: {
          ask: "In a test, the tunnel speed is doubled and the lift reading goes from 40 N to 160 N. What happened to C_L?",
          replies: ["It quadrupled", "It doubled", "It halved", "It stayed the same"],
          right: 3,
          why: "q grew fourfold when speed doubled, and lift grew fourfold too. C_L = L/(qS) therefore did not change. That is why coefficients are useful.",
        },
      },
      {
        say: "Now scale. Air behaves the same around two shapes only if their Reynolds number matches. It compares inertia to viscosity.",
        board: {
          title: "Reynolds number",
          lines: [
            "Re = ρ V c / μ   (μ = 1.81 × 10⁻⁵ Pa·s at 15 °C)",
            "model: c = 0.25 m, V = 40 m/s: Re = 6.8 × 10⁵",
            "full size: c = 1.5 m, V = 60 m/s: Re = 6.1 × 10⁶",
            "ten times apart: near the stall, results can differ",
          ],
        },
      },
      { say: "To match Reynolds on a quarter-size model you would need four times the speed. That pushes the Mach number too high. So tunnels use tricks." },
      { say: "Some tunnels are pressurized. Some use cold gas, which is denser and less viscous. Others just correct the data by theory and flight tests." },
      { say: "The tunnel walls also lie to you. They squeeze the flow around the model and speed it up, so forces read high. Engineers apply blockage corrections." },
      {
        lab: {
          title: "Reading a wind-tunnel run",
          at: 0,
          intro: "Come over to the demonstration table. A small tunnel is set up with a wing model on the balance. Let us read a real run, step by step.",
          steps: [
            {
              do: "Start the tunnel at 40 m/s",
              see: "The fan hums up. The Pitot-static tube in the test section reads a pressure difference of 980 pascals. That is q.",
            },
            {
              do: "Sweep the angle of attack from 0° to 8°",
              see: "α 0°: C_L 0.25, C_D 0.012 · 2°: 0.45, 0.014 · 4°: 0.65, 0.019 · 6°: 0.85, 0.027 · 8°: 1.05, 0.040.",
            },
            {
              do: "Work out L/D at each angle",
              ask: "Which angle gives the best lift-to-drag ratio?",
              replies: ["0°", "4°", "8°"],
              right: 1,
              why: "L/D = 20.8, 32.1, 34.2, 31.5 and 26.3 at 0° to 8°. The best is at 4°. Beyond it, drag grows faster than lift.",
            },
            {
              do: "Halve the speed to 20 m/s",
              ask: "At the same 4° angle, what happens to the lift force?",
              replies: ["It halves", "It falls to a quarter", "It stays the same"],
              right: 1,
              why: "Lift goes with q = ½ρV². Half the speed means a quarter of q, so a quarter of the lift. C_L stays about the same.",
            },
            {
              do: "Check the walls",
              ask: "The model nearly fills the test section. Its raw readings will be:",
              replies: [
                "Too high, because the walls speed up the flow around it",
                "Too low, because the walls slow it down",
                "Exactly right, because the wall is smooth",
              ],
              right: 0,
              why: "A model that blocks the tunnel squeezes the flow into less room, so the air passes it faster than the tunnel speed. Blockage corrections remove that.",
            },
          ],
          record: "In your own words: in this run, which angle would you cruise at, and what gave it away?",
          after: "A table like that is what a tunnel gives a designer: coefficients, and the angle to fly at for the best efficiency.",
        },
      },
      {
        say: "Flying near the best L/D gets about the most distance from the fuel. Range grows with L/D, so the designer wants that peak.",
        board: {
          title: "From data to design",
          lines: [
            "pick the cruise C_L from the polar (best L/D)",
            "in level flight: L = W",
            "so  S = W / (q · C_L)",
            "check the stall: need C_L max well above cruise C_L",
          ],
        },
      },
      {
        solve: {
          title: "A coefficient from a tunnel reading",
          prompt: "A model of area 0.3 m² sits in the 40 m/s tunnel from the lab, where q = 980 Pa. The balance reads a lift of 147 N. What is C_L? Use `C_L = L / (q·S)`.",
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            "q × S = 980 × 0.3 = 294 N for a C_L of 1.",
            "Divide the lift reading 147 N by 294 N.",
          ],
          solution: "q·S = 980 × 0.3 = 294 N. C_L = L ÷ (q·S) = 147 ÷ 294 = 0.5.",
          after: "A coefficient of 0.5 tells you what any size of this wing would do at this angle.",
        },
      },
      {
        solve: {
          title: "Sizing a wing from the data",
          prompt: "A plane weighs 9,800 N. It cruises at 50 m/s at sea level (ρ = 1.225 kg/m³) with C_L = 0.5. What wing area holds it up? Use `S = W / (q·C_L)`.",
          answer: 12.8,
          tolerance: 0.1,
          unit: "m²",
          hints: [
            "q = ½ρV² = 0.5 × 1.225 × 50² = 1,531.25 Pa.",
            "S = 9,800 ÷ (1,531.25 × 0.5) = 9,800 ÷ 765.6.",
          ],
          solution: "q = 1,531.25 Pa. In level flight L = W, so S = W ÷ (q·C_L) = 9,800 ÷ (1,531.25 × 0.5) = 12.8 m².",
          after: "About thirteen square meters: the size of a small airplane's wing. A tunnel's table became a drawing.",
        },
      },
      {
        check: {
          ask: "A half-size model is tested in the same tunnel at the same speed and air. Compared with the full-size wing, its Reynolds number is:",
          replies: ["Half as big", "The same", "Twice as big", "A quarter as big"],
          right: 0,
          why: "Re = ρVc/μ. Everything is the same except the chord c, which is halved. So Re is half. To restore it you'd need twice the speed or denser, colder air.",
        },
      },
      {
        note: {
          prompt: "Write the steps from a raw balance reading to the wing area of a new plane, in your own words.",
          example: "Read lift → divide by q·S → pick the best C_L → size S = W/(q·C_L).",
        },
      },
      { pause: PAUSE },
      { say: "Tunnels are not the last word. Computer simulation and flight tests check them. But the tunnel's table is still where many designs start." },
    ],
    recap: [
      "A balance in the tunnel reads forces. Dividing by q·S turns them into coefficients that describe the shape.",
      "Reynolds number Re = ρVc/μ must match for the flow to match. Small models and walls both need care.",
      "A polar of C_L against C_D shows the best L/D, and so the angle to cruise at.",
      "In level flight, S = W/(q·C_L) sizes the wing from the cruise C_L the data gives.",
    ],
    words: [
      { term: "wind tunnel", means: "a facility that blows controlled air past a model to measure its forces" },
      { term: "balance", means: "the stand that measures the forces and moments on a tunnel model" },
      { term: "dynamic pressure", means: "q = ½ρV², the pressure that sets how big aerodynamic forces are" },
      { term: "Reynolds number", means: "Re = ρVc/μ, the ratio of inertia to viscosity that governs similarity" },
      { term: "polar", means: "a plot of lift coefficient against drag coefficient for a wing" },
      { term: "blockage", means: "the tunnel walls squeezing the flow around a large model, which raises readings" },
    ],
    homework: {
      deed: "Find the best L/D of a real airfoil on Airfoil Tools",
      how: "Open airfoiltools.com and search for the NACA 2412 airfoil. Open its polar for Re = 500,000. Read C_L and C_D at several angles and divide to get L/D. Note the angle with the best L/D and the angle at which C_L stops rising, which is the stall. Write both down.",
      link: "https://airfoiltools.com",
    },
  },
];

export const EXAM = [
  {
    ask: "A wing makes 3,000 N of lift at a given angle and 60 m/s. The same wing and angle, at sea level, now flies at 120 m/s. About how much lift does it make?",
    replies: ["6,000 N", "9,000 N", "3,000 N", "12,000 N"],
    right: 3,
    why: "Lift goes with q = ½ρV². Twice the speed gives four times the q, so four times the lift: 12,000 N.",
  },
  {
    ask: "A plane stalls in a hard turn at high speed, even though it is faster than its level-flight stall speed. What is the cause?",
    replies: [
      "The air is too thin at high speed",
      "The angle of attack went past the stall angle",
      "The engine lost thrust",
      "The wing's camber disappeared",
    ],
    right: 1,
    why: "A wing stalls when its angle of attack passes a critical value, at any speed. Pulling hard in a turn raises the angle even when the plane is fast.",
  },
  {
    ask: "A glider has a span of 20 m and a wing area of 25 m². What is its aspect ratio?",
    replies: ["16", "0.8", "1.25", "500"],
    right: 0,
    why: "AR = b²/S = 400 ÷ 25 = 16. A high aspect ratio is typical of gliders, which want low induced drag.",
  },
  {
    ask: "Two planes carry the same weight at the same speed and altitude. Plane B has twice the span of plane A and the same efficiency e. How does B's induced drag compare?",
    replies: ["The same", "Half as large", "A quarter as large", "Four times as large"],
    right: 2,
    why: "Induced drag D_i = L² / (π e q b²). Doubling the span b makes b² four times as big, so the induced drag falls to a quarter.",
  },
  {
    ask: "Air at 250 K (about −23 °C) is how fast for sound? Use a = √(1.4 × 287 × T).",
    replies: ["340 m/s", "317 m/s", "295 m/s", "400 m/s"],
    right: 1,
    why: "a = √(401.8 × 250) = √100,450 ≈ 317 m/s. 340 is for 288 K, 295 for 217 K. Colder air means slower sound.",
  },
  {
    ask: "A jet flies at Mach 1.5. What is the half-angle of its Mach cone, from sin μ = 1/M?",
    replies: ["30°", "45°", "48°", "42°"],
    right: 3,
    why: "sin μ = 1/1.5 = 0.667, so μ = 42°. The 48° is the complement. Faster flight narrows the cone: at Mach 2 it is 30°.",
  },
  {
    ask: "A supersonic jet's inlet forms a normal shock. How is the flow just behind that shock?",
    replies: [
      "Subsonic, hotter and at higher pressure",
      "Supersonic and at lower pressure",
      "Supersonic, hotter and at higher pressure",
      "Subsonic and at lower pressure",
    ],
    right: 0,
    why: "Across a normal shock the speed drops below Mach 1 while pressure, density and temperature rise. That is how an inlet slows air for the engine.",
  },
  {
    ask: "At Mach 0.6, the Prandtl-Glauert rule says a thin airfoil's lift coefficient at a given angle is how much larger than the low-speed value?",
    replies: ["It is the same", "6% larger", "25% larger", "60% larger"],
    right: 2,
    why: "C_L = C_L0 / √(1 − M²) = C_L0 / 0.8 = 1.25 C_L0. Compressibility raises lift by 25% at Mach 0.6.",
  },
  {
    ask: "A model is one-tenth the size of the real wing. In the same air, what speed would give it the same Reynolds number as the real wing?",
    replies: ["The same speed", "One tenth the speed", "Ten times the speed", "A hundred times the speed"],
    right: 2,
    why: "Re = ρVc/μ. With ρ and μ fixed, a chord ten times smaller needs a speed ten times larger. That would be too fast for the Mach number, so tunnels use pressure or cold gas.",
  },
  {
    ask: "In a tunnel test the balance reads a lift of 240 N and a drag of 12 N at an angle. What is the wing's lift-to-drag ratio there?",
    replies: ["20", "0.05", "252", "228"],
    right: 0,
    why: "L/D = 240 ÷ 12 = 20. The ratio of the forces is the same as C_L ÷ C_D, since q·S cancels.",
  },
];
