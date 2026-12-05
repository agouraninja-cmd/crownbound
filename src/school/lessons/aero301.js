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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "aero301-5",
    title: "Reading a polar and finding the best L/D",
    minutes: 13,
    goals: [
      "Turn a table of C_L and C_D into L/D and pick the best angle",
      "Find the glide distance from a height and an L/D",
      "Find the speed that goes with a chosen lift coefficient",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the ideas. Now we practice, on messier numbers, until reading a polar is as easy as reading a map.",
        board: {
          title: "AERO 301 · Lesson 5: Reading a polar",
          lines: [
            "A table of C_L and C_D, line by line",
            "The best L/D and the angle that gives it",
            "L/D is also the glide ratio",
            "The speed that goes with a C_L",
          ],
        },
      },
      { say: "Remember the polar from lesson four: lift and drag coefficients for one wing at each angle. Real data never comes as one neat formula." },
      { say: "It comes as a table, with a few rows you can trust and a few you must check. Your job is to find the row that matters." },
      {
        say: "The method has four moves, and you will use it all through this unit. Do them in order and the mistakes mostly vanish.",
        board: {
          title: "Reading a polar, four moves",
          lines: [
            "1. Divide C_L by C_D in every row",
            "2. Circle the biggest L/D: that is the best angle",
            "3. Look at C_L max: the stall sits just past it",
            "4. Ask: does the best row sit safely below the stall?",
          ],
        },
      },
      { say: "Let me show you one before you try. Say a wing has C_L 0.60 and C_D 0.020 at one angle. L/D is 0.60 divided by 0.020, which is 30." },
      { say: "Another: C_L 0.84 over C_D 0.018 gives 46.7. See how a small drag number on the bottom makes a big ratio? Small drags matter most." },
      {
        check: {
          ask: "A row of a polar reads C_L = 0.80 and C_D = 0.016. What is L/D?",
          replies: ["0.02", "50", "0.0128", "5"],
          right: 1,
          why: "L/D = C_L ÷ C_D = 0.80 ÷ 0.016 = 50. Multiplying the two gives 0.0128, and dividing the other way gives 0.02: both common slips.",
        },
      },
      {
        lab: {
          title: "Finding the best row of a polar",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has a printout for a cambered wing at Reynolds number 500,000. Let's work it together.",
          steps: [
            {
              do: "Read the printout",
              see: "α 0°: C_L 0.20, C_D 0.011 · 2°: 0.42, 0.012 · 4°: 0.63, 0.014 · 6°: 0.84, 0.018 · 8°: 1.02, 0.027 · 10°: 1.15, 0.045 · 12°: 1.10, 0.085.",
            },
            {
              do: "Divide C_L by C_D at 4°",
              ask: "What is L/D at 4°?",
              replies: ["45", "0.022", "8.8"],
              right: 0,
              why: "0.63 ÷ 0.014 = 45. The other rows are worked the same way: 18.2, 35, 45, 46.7, 37.8, 25.6 and 12.9 from 0° to 12°.",
            },
            {
              do: "Find the best row",
              ask: "Which angle gives the highest L/D in the whole table?",
              replies: ["4°", "6°", "10°"],
              right: 1,
              why: "At 6° L/D is 0.84 ÷ 0.018 = 46.7, a hair above the 45 at 4°. Beyond 6° drag climbs faster than lift.",
            },
            {
              do: "Find the maximum lift",
              ask: "Where is C_L highest, and what does the drop after it mean?",
              replies: [
                "At 10°. The fall at 12° is the stall",
                "At 12°. The wing is still climbing",
                "At 0°. Lift only falls as angle grows",
              ],
              right: 0,
              why: "C_L peaks at 1.15 at 10° and falls to 1.10 at 12°. That drop, with drag doubling, shows the flow separating.",
            },
            {
              do: "Check the margin",
              see: "The best L/D row is 6°, with C_L 0.84. The stall comes at about 10°, where C_L is 1.15. You cruise well short of the edge.",
            },
          ],
          record: "In your own words: why is the best-L/D angle not the angle of maximum lift?",
          after: "That table is the whole job in miniature: divide, circle, check the margin.",
        },
      },
      {
        say: "Why bother with the best L/D? For a glider with no engine, L/D is also the glide ratio: how far it goes forward for each unit of height it loses.",
        board: {
          title: "L/D is the glide ratio",
          lines: [
            "distance = height × (L/D)   (still air)",
            "L/D 40: 1 m of height buys 40 m of travel",
            "a wind aloft changes the distance over the ground",
            "an engine, if there is one, changes everything",
          ],
        },
      },
      {
        solve: {
          title: "How far does it glide?",
          prompt: "A sailplane at 450 m above the ground, in still air, glides at its best L/D of 38. How far does it travel before it lands, in meters? Use `distance = height × L/D`.",
          answer: 17100,
          tolerance: 50,
          unit: "m",
          hints: [
            "Each meter of height buys 38 meters of travel.",
            "Multiply 450 × 38.",
          ],
          solution: "distance = 450 × 38 = 17,100 m, about 17 km. That assumes still air and a steady glide at the best L/D.",
          after: "Seventeen kilometers from less than half a kilometer up. That is a high-aspect-ratio wing at work.",
        },
      },
      {
        check: {
          ask: "Two gliders start at the same height. One has L/D 25 and the other L/D 40. In still air, the second goes:",
          replies: [
            "The same distance, since both have wings",
            "About 60% farther",
            "About 15 meters farther per meter of height only",
            "Twice as far",
          ],
          right: 1,
          why: "Distance goes straight with L/D. 40 ÷ 25 = 1.6, so 60% farther. The 15 meters is the gain per meter of height, not the ratio.",
        },
      },
      { say: "A glider pilot lives by that number. Ask one for her L/D and she will tell you in a breath, like a driver quoting miles per gallon." },
      {
        say: "One more skill: which speed goes with the best row? In steady level flight lift equals weight, so the C_L you picked sets your speed.",
        board: {
          title: "Speed for a chosen C_L",
          lines: [
            "level flight: L = W",
            "W = ½ρV² S C_L",
            "V = √( 2 (W/S) / (ρ C_L) )",
            "W/S is the wing loading, in N/m²",
          ],
        },
      },
      {
        solve: {
          title: "Best-glide speed",
          prompt: "The wing above flies at its best-L/D point, C_L = 0.63, at sea level (ρ = 1.225 kg/m³). Its wing loading is W/S = 765 N/m². Find the speed in m/s with `V = √(2(W/S)/(ρ·C_L))`.",
          answer: 44.5,
          tolerance: 0.4,
          unit: "m/s",
          hints: [
            "2 × 765 = 1,530. The bottom is 1.225 × 0.63 = 0.772.",
            "1,530 ÷ 0.772 = 1,982. Now take the square root.",
          ],
          solution: "2(W/S) = 1,530. ρ·C_L = 1.225 × 0.63 = 0.772. 1,530 ÷ 0.772 = 1,982. √1,982 = 44.5 m/s, about 160 km/h.",
          after: "About 160 kilometers an hour. Slower than that and you need more C_L, so you creep toward the stall.",
        },
      },
      {
        say: "Now the mistakes, because every one of them is common. Learn their faces and you will catch them in your own work.",
        board: {
          title: "Mistakes that fool people",
          lines: [
            "Picking the biggest C_L, not the biggest L/D",
            "Dividing C_D by C_L (the answer comes out tiny)",
            "Using weight in kilograms where newtons are needed",
            "Trusting a row after the stall: the data gets noisy",
          ],
        },
      },
      { say: "A quick check on any L/D: it should land between about 4 and 70 for real aircraft. A 0.02 or a 400 means you flipped a ratio or dropped a decimal." },
      {
        check: {
          ask: "A student finds an L/D of 0.03 for a wing and announces a record. What most likely went wrong?",
          replies: [
            "He divided C_D by C_L instead of C_L by C_D",
            "The wing was in a stall",
            "He forgot the air density",
            "He used degrees for C_L",
          ],
          right: 0,
          why: "A flipped ratio gives the reciprocal. The real L/D is 1 ÷ 0.03, about 33, which is a good wing, not a record. Always sanity-check the size of an answer.",
        },
      },
      { say: "Notice what you did not need: the airfoil's shape. The table already carries it, so a polar lets you work from data without any theory." },
      {
        explain: {
          ask: "In your own words: how do you pick the best operating angle from a polar table, and how do you know it is safe?",
          look: ["divide", "L/D", "stall", "margin"],
          model: "Divide C_L by C_D in every row and pick the biggest L/D. Then check the stall: the best row should sit well below the angle where C_L stops rising, so there is a margin.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Divide C_L by C_D in every row of a polar, then circle the biggest L/D. That row sets the best angle.",
      "For a glider, distance = height × L/D in still air. It is the glide ratio.",
      "In level flight L = W, so V = √(2(W/S)/(ρ·C_L)). A chosen C_L fixes the speed.",
      "Sanity-check every answer: a real L/D lies between about 4 and 70, and the best angle sits below the stall.",
    ],
    words: [
      { term: "polar", means: "a table or plot of a wing's C_L and C_D at each angle of attack" },
      { term: "L/D", means: "lift divided by drag, or C_L divided by C_D: how efficient a wing is" },
      { term: "glide ratio", means: "the forward distance covered per unit of height lost, equal to L/D in still air" },
      { term: "wing loading", means: "the weight carried per unit of wing area, W/S, in newtons per square meter" },
      { term: "C_L max", means: "the highest lift coefficient a wing reaches before it stalls" },
    ],
    homework: {
      deed: "Read a real airfoil polar and find its best L/D and stall",
      how: "1. Open airfoiltools.com and search for the NACA 4412 airfoil. 2. Open its polar for Re = 500,000. 3. Copy five rows of angle, C_L and C_D into a notebook or spreadsheet. 4. Divide C_L by C_D in each row and circle the best L/D. 5. Write the angle where C_L stops rising and the margin between the best row and that angle. Keep the page.",
      link: "https://airfoiltools.com",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "aero301-6",
    title: "Wing loading, stall speed and flaps",
    minutes: 13,
    goals: [
      "Find the stall speed from weight, area and C_L max",
      "Show how flaps lower the stall speed",
      "Explain why a steep turn raises the stall speed",
    ],
    steps: [
      {
        say: "Today's question is the one every pilot lives by: how slow can this wing go before it stops flying?",
        board: {
          title: "AERO 301 · Lesson 6: Stall speed",
          lines: [
            "Stall speed from W, S and C_L max",
            "Flaps: more C_L max, lower stall speed",
            "Turns: why the stall speed rises",
            "Mistakes that give the wrong speed",
          ],
        },
      },
      { say: "Weight matters because in steady flight lift must equal it. A heavier plane needs more lift, so it flies faster, or at a higher angle of attack." },
      { say: "Last lesson you found V from a chosen C_L. The stall is the same idea with C_L at its ceiling. At C_L max you are flying as slowly as that wing can." },
      {
        say: "Put C_L max into the level-flight equation and solve for V. That speed is the stall speed. Nothing new, just one number swapped.",
        board: {
          title: "Stall speed",
          lines: [
            "V_s = √( 2W / (ρ S C_L,max) )",
            "heavier plane: higher V_s",
            "bigger wing or higher C_L max: lower V_s",
            "weight W in newtons, not kilograms",
          ],
        },
      },
      { say: "Notice the square root. Double the weight and the stall speed does not double. It rises by about 41%, the square root of two." },
      {
        solve: {
          title: "Stall speed of a trainer",
          prompt: "A trainer weighs W = 10,000 N, has a wing area S = 16 m², and a clean C_L max of 1.4. At sea level (ρ = 1.225 kg/m³), find its stall speed in m/s with `V_s = √(2W/(ρ·S·C_L,max))`.",
          answer: 27.0,
          tolerance: 0.3,
          unit: "m/s",
          hints: [
            "2W = 20,000. The bottom is 1.225 × 16 × 1.4 = 27.44.",
            "20,000 ÷ 27.44 = 728.9. Take its square root.",
          ],
          solution: "2W = 20,000. ρ·S·C_L,max = 1.225 × 16 × 1.4 = 27.44. 20,000 ÷ 27.44 = 728.9. √728.9 = 27.0 m/s, about 97 km/h.",
          after: "About 97 kilometers an hour. A real trainer stalls in that neighborhood.",
        },
      },
      { say: "That 27 meters a second is true only at that weight and at sea level. Change either one and the stall speed moves." },
      {
        check: {
          ask: "A plane's weight rises by 20% after loading, everything else the same. Its stall speed rises by about:",
          replies: ["20%", "10%", "44%", "4%"],
          right: 1,
          why: "V_s goes with the square root of W. √1.2 = 1.095, so about 10% higher. Using 20% forgets the square root; 44% squares instead of rooting.",
        },
      },
      {
        say: "Now flaps. A flap is a hinged piece at the back of the wing. Lowered, it adds camber and area, and it lifts C_L max a lot.",
        board: {
          title: "What flaps do",
          lines: [
            "more camber: more lift at the same angle",
            "higher C_L max: lower stall speed",
            "more drag too: good for a steep, slow landing",
            "typical: clean 1.4, landing flaps about 2.0",
          ],
        },
      },
      {
        solve: {
          title: "Stall speed with flaps",
          prompt: "The same trainer (W = 10,000 N, S = 16 m², sea level) lowers its landing flaps and C_L max rises to 2.0. Find the new stall speed in m/s. Use `V_s = √(2W/(ρ·S·C_L,max))`.",
          answer: 22.6,
          tolerance: 0.3,
          unit: "m/s",
          hints: [
            "The bottom is now 1.225 × 16 × 2.0 = 39.2.",
            "20,000 ÷ 39.2 = 510.2. Take the square root.",
          ],
          solution: "ρ·S·C_L,max = 1.225 × 16 × 2.0 = 39.2. 20,000 ÷ 39.2 = 510.2. √510.2 = 22.6 m/s, about 81 km/h. Flaps cut the stall speed by roughly 16%.",
          after: "From 97 down to 81 kilometers an hour. That is the margin a pilot buys on landing.",
        },
      },
      { say: "Pilots land well above the stall, not at it. A common rule is an approach speed of about 1.3 times the stall speed with flaps down." },
      { say: "That margin leaves room for a gust. A pilot who flies right at the stall speed has nothing left for the unexpected." },
      {
        lab: {
          title: "A flap on the wing model",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has a wing with a hinged flap and yarn along its top. Watch what the flap does to the stall.",
          steps: [
            {
              do: "Raise the angle with the flap up",
              see: "The yarn on top tangles near 14°, and the balance shows lift falling. The clean wing has stalled.",
            },
            {
              do: "Lower the flap and return to 8°",
              see: "The yarn still streams along the top, but it bends down more sharply at the trailing edge. Lift at 8° is clearly higher than before.",
            },
            {
              do: "Raise the angle with the flap down",
              ask: "Where does this wing stall with the flap down?",
              replies: [
                "At a smaller angle, but a higher peak lift",
                "At the same angle and the same lift",
                "At a much larger angle than before",
              ],
              right: 0,
              why: "A flap shifts the whole lift curve up, but the stall comes a few degrees earlier. The peak C_L is bigger, so the plane flies slower at the same weight.",
            },
            {
              do: "Compare the drag readings",
              ask: "At the same lift, how does the flapped wing's drag compare?",
              replies: [
                "It is lower, since the flap helps",
                "It is higher, since the flap adds camber and a bluff trailing edge",
                "It is the same",
              ],
              right: 1,
              why: "A lowered flap makes a lot of drag. That is useful for landing, because the plane can descend steeply without speeding up.",
            },
          ],
          record: "In your own words: what does a flap buy you, and what does it cost?",
          after: "Lift for slow flight, paid for with drag. Pilots use that trade on every landing.",
        },
      },
      {
        say: "One more effect. In a banked turn the wing must carry more than the weight. The ratio of lift to weight is the load factor n.",
        board: {
          title: "Turns raise the stall speed",
          lines: [
            "level turn at bank angle φ: n = 1 / cos φ",
            "V_s in the turn = V_s level × √n",
            "60° of bank: n = 2, stall speed up 41%",
            "30° of bank: n = 1.15, stall speed up 7%",
          ],
        },
      },
      {
        check: {
          ask: "A plane stalls at 27 m/s in level flight. About what is its stall speed in a steady 60° banked turn at the same weight?",
          replies: ["27 m/s", "30 m/s", "38 m/s", "54 m/s"],
          right: 2,
          why: "At 60° the load factor is 2, so V_s rises by √2 = 1.41: 27 × 1.41 is about 38 m/s. Pilots who forget this stall in tight turns near the ground.",
        },
      },
      {
        say: "Mistakes to watch for: using kilograms in W, forgetting the root, and using the clean C_L max when the flaps are down. Check the units each time.",
      },
      { say: "Fuel burns off during a flight, so the stall speed drifts down as the plane gets lighter. Pilots read the number for their actual weight." },
      {
        explain: {
          ask: "In your own words: why do flaps lower the stall speed, and why does a steep turn raise it?",
          look: ["C_L", "weight", "load", "lift"],
          model: "Flaps raise C_L max, so the wing makes the needed lift at a lower speed. In a steep turn the wing must make more lift than the weight, which is the load factor, so it needs more speed.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "V_s = √(2W/(ρ·S·C_L,max)). Weight in newtons; the stall speed rises with the square root of weight.",
      "Flaps raise C_L max and lower the stall speed, and they cost drag. Approach is often flown near 1.3 times V_s.",
      "In a level turn the load factor is n = 1/cos φ, and the stall speed rises by √n: 41% at 60° of bank.",
      "Use the right C_L max for the flap setting, and check that W is in newtons and the answer is a believable speed.",
    ],
    words: [
      { term: "stall speed", means: "the slowest steady speed at which a wing can still make enough lift for the weight" },
      { term: "flap", means: "a hinged surface at the rear of a wing that adds lift and drag when lowered" },
      { term: "load factor", means: "n, the lift a wing makes divided by the plane's weight" },
      { term: "bank angle", means: "how far a plane is tilted sideways in a turn" },
      { term: "approach speed", means: "the speed flown on the way down to land, kept safely above the stall" },
    ],
    homework: {
      deed: "Compute a real plane's stall speed from its published numbers",
      how: "1. Pick a light plane, such as a Cessna 172. 2. Look up its weight, wing area, and published stall speed (an encyclopedia page or the maker's data sheet). 3. Use C_L max = 1.5 and V_s = √(2W/(ρ S C_L,max)) at sea level to compute a stall speed. 4. Compare it with the published number and write two sentences on why they differ. Keep the page.",
      link: "https://www.grc.nasa.gov/www/k-12/airplane/index.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "aero301-7",
    title: "The drag polar and flying at best L/D",
    minutes: 14,
    goals: [
      "Write the whole drag as parasite plus induced",
      "Find the best L/D and the C_L that gives it",
      "Explain why best L/D happens where the two drags match",
    ],
    steps: [
      {
        say: "Lesson two gave you induced drag, and lesson one drag from friction and shape. Today we put them into one equation for a whole aircraft.",
        board: {
          title: "AERO 301 · Lesson 7: The drag polar",
          lines: [
            "Parasite plus induced drag",
            "The parabola C_D = C_D0 + K·C_L²",
            "The C_L and L/D of the best point",
            "Checking it with a straight-line plot",
          ],
        },
      },
      { say: "Parasite drag comes from skin friction and the shape's wake. It barely cares about lift, so we call it C_D0, the drag at zero lift." },
      { say: "Lower a plane's landing gear and parasite drag jumps, though the lift has not changed at all. That is the C_D0 part of the story." },
      {
        say: "Induced drag is C_L² over π e AR. Wrap everything except C_L² into one constant K and the total drag becomes a clean parabola.",
        board: {
          title: "The drag polar",
          lines: [
            "C_D = C_D0 + K·C_L²",
            "K = 1 / (π · e · AR)",
            "C_D0: parasite drag, set by shape and skin",
            "K·C_L²: induced drag, set by lift and aspect ratio",
          ],
        },
      },
      { say: "The lowest C_D sits at zero lift, but nobody flies there. The best flying point is where a straight line from the origin just touches the curve." },
      { say: "Now the neat part. L/D is C_L over C_D. Chase its maximum with a little calculus and one result falls out: induced drag equals parasite drag." },
      {
        say: "From that, the best C_L and the best L/D come out in closed form. Memorize the pattern, not just the symbols.",
        board: {
          title: "Best L/D, closed form",
          lines: [
            "C_L at best L/D = √( C_D0 / K )",
            "(L/D)max = 1 / ( 2 √( C_D0 · K ) )",
            "at that point C_Di = C_D0",
            "total drag there is twice the parasite drag",
          ],
        },
      },
      { say: "Notice the formula never mentions speed or weight. Best L/D belongs to the shape, and weight only changes the speed you fly it at." },
      {
        check: {
          ask: "At a plane's best-L/D point, its induced drag coefficient is 0.021. What is its parasite drag coefficient?",
          replies: ["0.0105", "0.021", "0.042", "0.441"],
          right: 1,
          why: "At best L/D the two are equal. The total is 0.042, double the parasite drag, but the parasite part alone is 0.021.",
        },
      },
      {
        solve: {
          title: "A glider's best L/D",
          prompt: "A sailplane has C_D0 = 0.012, aspect ratio 25 and span efficiency e = 0.9. Find the best L/D. First K = 1/(π·e·AR). Then `(L/D)max = 1/(2√(C_D0·K))`.",
          answer: 38.4,
          tolerance: 0.4,
          hints: [
            "K = 1 ÷ (3.1416 × 0.9 × 25) = 1 ÷ 70.69 = 0.01415.",
            "C_D0 × K = 0.012 × 0.01415 = 0.0001698. Its square root is 0.01303. Then 1 ÷ (2 × 0.01303).",
          ],
          solution: "K = 1/(π × 0.9 × 25) = 0.01415. C_D0·K = 0.0001698, and its root is 0.01303. (L/D)max = 1/(2 × 0.01303) = 38.4.",
          after: "A bit over 38. That is what a clean wing of high aspect ratio gives.",
        },
      },
      {
        solve: {
          title: "A light plane's best C_L",
          prompt: "A light plane has C_D0 = 0.025, aspect ratio 8 and e = 0.85, so K = 0.0468. Find the C_L at its best L/D with `C_L = √(C_D0/K)`.",
          answer: 0.73,
          tolerance: 0.01,
          hints: [
            "C_D0 ÷ K = 0.025 ÷ 0.0468 = 0.534.",
            "Take the square root of 0.534.",
          ],
          solution: "C_D0 ÷ K = 0.025 ÷ 0.0468 = 0.534. √0.534 = 0.73. At this C_L the light plane's L/D peaks near 14.6.",
          after: "A C_L of 0.73: comfortably below the stall, and where the plane glides farthest.",
        },
      },
      {
        say: "Which design choices matter? Cleaning up the shape lowers C_D0. Raising the span lowers K. Each one raises the best L/D, and a glider does both.",
      },
      { say: "Real designers do this on a laptop before cutting any metal. A few lines of arithmetic can rule out a bad idea in minutes." },
      {
        lab: {
          title: "Finding K from tunnel data",
          at: 0,
          intro: "Come over to the demonstration table. A model sits on the balance, and we will find its K from three runs.",
          steps: [
            {
              do: "Take three runs",
              see: "Run 1: C_L 0.2, C_D 0.0269 · Run 2: C_L 0.6, C_D 0.0419 · Run 3: C_L 1.0, C_D 0.0718.",
            },
            {
              do: "Plot C_D against C_L²",
              ask: "If the drag polar is true, what shape will C_D against C_L² make?",
              replies: ["A straight line", "A parabola", "A flat horizontal line"],
              right: 0,
              why: "C_D = C_D0 + K·C_L² is a straight line in the variable C_L². The intercept is C_D0 and the slope is K.",
            },
            {
              do: "Read the intercept",
              ask: "Using the 0.2 and 1.0 runs, what is C_D0, the line's value at C_L² = 0?",
              replies: ["About 0.025", "About 0.07", "About 0.0468"],
              right: 0,
              why: "The slope is (0.0718 − 0.0269) ÷ (1.0 − 0.04) = 0.0468. Then C_D0 = 0.0269 − 0.0468 × 0.04 = 0.025.",
            },
            {
              do: "Read the slope",
              see: "The slope between the end points is 0.0468. The middle run, at C_L² = 0.36, falls on the same line. The model obeys a clean polar.",
            },
          ],
          record: "In your own words: why does plotting C_D against C_L² turn a curve into a straight line?",
          after: "Plot a curve so it becomes a line, and you can read its constants straight off the paper.",
        },
      },
      {
        say: "The same trick works on any data. If the points do not fall on a line, something is off: a bad run, a stall, or compressibility creeping in.",
        board: {
          title: "Checking your polar",
          lines: [
            "plot C_D against C_L²: a straight line is good",
            "intercept: C_D0, slope: K",
            "a bend upward at high C_L: the stall is near",
            "a lone point off the line: repeat that run",
          ],
        },
      },
      {
        check: {
          ask: "On a plot of C_D against C_L², one point lies far above the line while the others fit it well. What should you do first?",
          replies: [
            "Throw the point away silently",
            "Repeat the run and check for a stall or a bad reading",
            "Move the line up to meet it",
            "Assume the polar law is false",
          ],
          right: 1,
          why: "One stray point is usually a bad run or a stall. Repeat it before you decide. Deleting or bending the line to fit hides the problem.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does the best L/D happen where induced drag equals parasite drag?",
          look: ["parasite", "induced", "lift", "balance"],
          model: "Parasite drag is flat while induced drag rises with C_L². At low lift the parasite drag dominates and at high lift the induced drag does. The best ratio of lift to drag sits where the two are equal.",
        },
      },
      { pause: PAUSE },
      { say: "Next lesson we move to fast flight. Hold on to this one: it is the first thing a performance engineer fits to a new aircraft." },
    ],
    recap: [
      "The drag polar is C_D = C_D0 + K·C_L², with K = 1/(π e AR). It adds parasite drag and induced drag.",
      "The best L/D is 1/(2√(C_D0·K)), at C_L = √(C_D0/K). There the induced drag equals the parasite drag.",
      "To get a high best L/D, lower C_D0 with a clean shape and lower K with a long, narrow wing.",
      "Plotting C_D against C_L² should give a straight line. Its intercept is C_D0 and its slope is K.",
    ],
    words: [
      { term: "drag polar", means: "the equation C_D = C_D0 + K·C_L² that gives a whole aircraft's drag" },
      { term: "parasite drag", means: "the drag from skin friction and shape that does not depend much on lift" },
      { term: "zero-lift drag", means: "C_D0, the drag coefficient when the wing makes no lift" },
      { term: "best L/D", means: "the highest ratio of lift to drag, found where induced and parasite drag are equal" },
      { term: "span efficiency", means: "e, how close the lift across the span is to the ideal, which sets K" },
    ],
    homework: {
      deed: "Fit a drag polar to real data and find the best L/D",
      how: "1. On airfoiltools.com open the polar for NACA 2412 at Re = 500,000, and copy the C_L and C_D at five angles into a spreadsheet. 2. Add a column of C_L². 3. Check by plot or by hand that C_D against C_L² is close to a straight line at low angles. This is a 2D section, so it has no induced drag: the slope is a section effect, not the K of a wing. 4. Take C_D0 from the lowest drag in your rows, and for a wing of aspect ratio 8 with e = 0.85 use K = 1/(π·e·AR). 5. Write the best C_L and best L/D this wing would have, and note that it is optimistic because only the section's drag is in it. Keep the sheet.",
      link: "https://airfoiltools.com",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "aero301-8",
    title: "Mach, Reynolds and sweep on real cases",
    minutes: 13,
    goals: [
      "Find true speed, Mach number and Reynolds number for a real case",
      "Use sweep to find the effective Mach number a wing feels",
      "Catch the unit and altitude mistakes in these calculations",
    ],
    steps: [
      {
        say: "The first unit gave you two numbers that decide how air behaves: Mach and Reynolds. Today you use them on real cases, and learn where people slip.",
        board: {
          title: "AERO 301 · Lesson 8: Mach and Reynolds",
          lines: [
            "Airspeed, ground speed and the wind",
            "Mach number at altitude",
            "Reynolds number from a drone to an airliner",
            "Sweep and the Mach a wing really feels",
          ],
        },
      },
      { say: "Start with a trap. The air cares about your speed through it, not over the ground. A tailwind changes the second, not the first." },
      {
        say: "So if a jet shows 900 kilometers an hour over the ground with a 100 km/h tailwind, its speed through the air is 800. Subtract a tailwind.",
        board: {
          title: "Airspeed, not ground speed",
          lines: [
            "airspeed = ground speed − tailwind",
            "airspeed = ground speed + headwind",
            "1 km/h = 0.2778 m/s: divide by 3.6",
            "use a from the temperature at that altitude",
          ],
        },
      },
      { say: "Try the arithmetic yourself in the next problem. Keep the units straight: kilometers per hour first become meters per second." },
      {
        solve: {
          title: "Mach number from a ground speed",
          prompt: "A jet at 11 km (air at 216.65 K, speed of sound 295.1 m/s) has a ground speed of 900 km/h and a 100 km/h tailwind. Find its Mach number. Convert its airspeed to m/s first.",
          answer: 0.753,
          tolerance: 0.005,
          hints: [
            "Airspeed = 900 − 100 = 800 km/h. Divide by 3.6 to get 222.2 m/s.",
            "Mach = 222.2 ÷ 295.1.",
          ],
          solution: "Airspeed = 800 km/h = 222.2 m/s. M = 222.2 ÷ 295.1 = 0.753. Using the ground speed would have given 0.847, a wrong answer.",
          after: "Mach 0.75, not 0.85. The wind never touches the wing.",
        },
      },
      { say: "That trap bites real people. Flight crews watch Mach, not ground speed, when they are near their airframe's limits." },
      {
        check: {
          ask: "A student uses the speed of sound at sea level (340 m/s) for a jet at 11 km. His Mach number comes out:",
          replies: [
            "Too high, because the real a is higher",
            "Too low, because the real a at altitude is lower",
            "Exactly right, since a is the same everywhere",
            "Zero, since the air is thin there",
          ],
          right: 1,
          why: "At 11 km the standard air is colder, so a is about 295 m/s. Dividing by 340 instead makes Mach too low, and the jet is closer to its drag rise than he thinks.",
        },
      },
      {
        say: "Now Reynolds: ρ times V times chord, over viscosity. A drone and an airliner differ a hundredfold or more, and their wings behave differently.",
        board: {
          title: "Reynolds number, range of cases",
          lines: [
            "Re = ρ V c / μ   (μ = 1.81 × 10⁻⁵ Pa·s)",
            "paper glider: about 2 × 10⁴",
            "small drone: about 2 × 10⁵",
            "airliner wing: about 10⁷",
          ],
        },
      },
      { say: "Notice Re grows with size and speed. A drone is small and slow, so it lives in a thicker, stickier world than an airliner does." },
      {
        solve: {
          title: "Reynolds number of a drone wing",
          prompt: "A drone wing has chord c = 0.2 m and flies at 15 m/s at sea level (ρ = 1.225 kg/m³, μ = 1.81 × 10⁻⁵ Pa·s). Find its Reynolds number, `Re = ρVc/μ`.",
          answer: 203000,
          tolerance: 2000,
          hints: [
            "ρ × V × c = 1.225 × 15 × 0.2 = 3.675.",
            "Divide 3.675 by 0.0000181.",
          ],
          solution: "ρVc = 1.225 × 15 × 0.2 = 3.675. Re = 3.675 ÷ 1.81 × 10⁻⁵ = 203,000.",
          after: "About 200,000. Airfoil data for a drone has to be chosen at about this Reynolds number.",
        },
      },
      {
        check: {
          ask: "A designer picks drone airfoil data measured at Re = 3,000,000 for a wing flying at Re = 200,000. What is the risk?",
          replies: [
            "None, since coefficients are universal",
            "The real wing may stall earlier and make more drag than the data says",
            "The real wing will behave better in every way",
            "The Mach number will be wrong",
          ],
          right: 1,
          why: "At low Reynolds numbers the boundary layer is weaker and separates easily. Data at the wrong Re can promise performance the wing will not deliver.",
        },
      },
      {
        say: "Sweep works by geometry. The wing feels only the part of the flow that crosses its leading edge squarely, which is V times cos Λ.",
        board: {
          title: "Why sweep helps",
          lines: [
            "swept back by Λ: the flow across the edge is V·cos Λ",
            "M_eff = M · cos Λ",
            "30° of sweep: cos Λ = 0.866",
            "the cost: lower lift slope, more weight",
          ],
        },
      },
      {
        lab: {
          title: "Sweep and the drag rise",
          at: 0,
          intro: "Come over to the demonstration table. the small tunnel here has a swept model whose drag-rise Mach we can read off a plot.",
          steps: [
            {
              do: "Run the unswept wing",
              see: "The drag stays flat until about Mach 0.72, then rises steeply. That is the drag-rise Mach for this section.",
            },
            {
              do: "Sweep the wing back 30°",
              see: "The wing now feels only part of the speed, V × cos 30° = 0.87 V. The drag rise slides to a higher flight Mach.",
            },
            {
              do: "Estimate the new drag-rise Mach",
              ask: "If the drag rise comes when the part of the speed across the wing hits 0.72, about where does it start swept 30°?",
              replies: ["About Mach 0.83", "About Mach 0.62", "About Mach 0.72 still"],
              right: 0,
              why: "M cos 30° = 0.72 gives M = 0.72 ÷ 0.866 = 0.83. Sweep buys about eleven hundredths of a Mach, which is a lot at cruise.",
            },
            {
              do: "Look at the cost",
              ask: "What does sweep cost the designer?",
              replies: [
                "A lower lift slope and more structure weight",
                "A hotter engine",
                "A thinner atmosphere",
              ],
              right: 0,
              why: "A swept wing makes less lift per degree, so it needs more angle or flaps for landing. The longer, bent wing is also heavier to build.",
            },
          ],
          record: "In your own words: why does sweeping a wing back delay the drag rise?",
          after: "Sweep is a trade: a faster cruise in return for a heavier, less handy wing. Nearly every airliner makes it.",
        },
      },
      {
        solve: {
          title: "The Mach a swept wing feels",
          prompt: "An airliner cruises at Mach 0.80 with its wing swept back 30°. What Mach number does the flow across the wing feel? Use `M_eff = M·cos Λ`.",
          answer: 0.693,
          tolerance: 0.005,
          hints: [
            "cos 30° = 0.866.",
            "Multiply 0.80 × 0.866.",
          ],
          solution: "cos 30° = 0.866. M_eff = 0.80 × 0.866 = 0.693. The wing sees well under its drag-rise Mach even at 0.80.",
          after: "A wing that feels Mach 0.69 stays out of trouble while the plane flies at 0.80.",
        },
      },
      { say: "A real wing's drag rise also depends on how thick it is. Thinner sections delay the shock further, so designers use both tricks." },
      { say: "Last, a sanity pass. Speeds in meters per second, T in kelvin, and a Mach number of 0.3 to 1.5 for ordinary flight. Look at every answer's size." },
      { say: "Low Reynolds is why a paper glider cannot borrow a textbook airfoil. A thin, gently curved wing often does better there." },
      {
        explain: {
          ask: "In your own words: name two mistakes in Mach or Reynolds work and how you would catch each.",
          look: ["airspeed", "kelvin", "units", "altitude"],
          model: "One mistake is using ground speed instead of airspeed, which I catch by subtracting the wind. Another is using sea-level a at altitude or Celsius for T. I catch it by checking the units and that the answer is a believable size.",
        },
      },
      { pause: PAUSE },
      { say: "All of this runs in a spreadsheet in seconds. You will build one in the job unit, so keep these formulas handy." },
    ],
    recap: [
      "Aerodynamics uses speed through the air, so correct a ground speed for the wind, and put speeds in meters per second.",
      "Mach = V/a, where a comes from the temperature at that altitude, in kelvin. Using sea-level a at altitude gives the wrong Mach.",
      "Reynolds number Re = ρVc/μ runs from about 20,000 for a paper glider to about 10 million for an airliner. Use data at the right Re.",
      "A swept wing feels M·cos Λ, which delays the drag rise but costs lift slope and weight.",
    ],
    words: [
      { term: "airspeed", means: "a plane's speed relative to the air around it, not to the ground" },
      { term: "ground speed", means: "a plane's speed over the ground, which includes the wind's effect" },
      { term: "drag-rise Mach number", means: "the Mach at which shock waves start to make drag climb steeply" },
      { term: "swept wing", means: "a wing angled back, which delays the drag rise" },
      { term: "effective Mach number", means: "M·cos Λ, the part of the flow across a swept wing that sets its behavior" },
    ],
    homework: {
      deed: "Work out the Mach and Reynolds numbers of a real flight",
      how: "1. Pick an airliner flight and look up its cruise altitude and speed (an airline page or an encyclopedia). 2. Find the air temperature for that altitude, in kelvin, from a standard-atmosphere table. 3. Compute a = √(1.4 × 287 × T) and the Mach number. 4. Look up the average wing chord and estimate Re = ρVc/μ, taking ρ from the same table and μ ≈ 1.4 × 10⁻⁵ Pa·s at that cold temperature. Write both numbers and one sentence on what each tells you. Keep the page.",
      link: "https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "aero301-9",
    title: "A cyclist's drag: CdA, power and the helmet",
    minutes: 13,
    goals: [
      "Turn a drag area (CdA) and a speed into the power needed to ride",
      "Show why power grows with the cube of speed",
      "Tell a coach what a change in CdA is worth, in watts",
    ],
    steps: [
      {
        say: "Now we leave the classroom case and go to work. Aerodynamicists are paid for far more than airplanes. Today a cycling coach is our client.",
        board: {
          title: "AERO 301 · Lesson 9: A cyclist's drag",
          lines: [
            "The client's question",
            "Drag area: C_D times frontal area",
            "Power: why speed counts so much",
            "Reporting the result in watts",
          ],
        },
      },
      { say: "The coach writes: our time-trial rider wants to go faster on a flat road. A new helmet is on offer. Is it worth the money?" },
      {
        say: "On a bike nobody quotes C_D and S separately. They are hard to split for a rider, so we lump them into one number, the drag area.",
        board: {
          title: "Drag area, CdA",
          lines: [
            "CdA = C_D × A   (A = frontal area, in m²)",
            "units: square meters",
            "tucked time-trial rider: roughly 0.20 to 0.30 m²",
            "upright on a road bike: roughly 0.35 to 0.45 m²",
          ],
        },
      },
      { say: "Where does a CdA come from? Usually a wind tunnel or a coast-down test on a road. Either way it is measured, not guessed." },
      { say: "Drag force is the old equation, half rho V squared times CdA. A rider also pays rolling resistance, but at speed the air is most of the bill." },
      {
        say: "Power is force times speed. Multiply the drag by V and the speed goes from squared to cubed. That is the key fact of the whole job.",
        board: {
          title: "Power to beat the air",
          lines: [
            "F = ½ ρ V² · CdA",
            "P = F × V = ½ ρ V³ · CdA",
            "V in m/s (divide km/h by 3.6)",
            "10% more speed needs 33% more power",
          ],
        },
      },
      {
        check: {
          ask: "A rider wants to go 20% faster on a flat road with no wind. About how much more power does the air demand?",
          replies: ["20% more", "44% more", "73% more", "8 times more"],
          right: 2,
          why: "Power goes with V³ and 1.2³ = 1.728, about 73% more. 44% is the square, which would be the drag force, not the power.",
        },
      },
      {
        solve: {
          title: "Power to ride at 11 m/s",
          prompt: "A time-trial rider has CdA = 0.28 m² and rides 11 m/s (about 40 km/h) in still air at sea level (ρ = 1.225 kg/m³). What power goes to the air? Use `P = ½ρV³·CdA`, in watts.",
          answer: 228.3,
          tolerance: 2,
          unit: "W",
          hints: [
            "11³ = 1,331.",
            "0.5 × 1.225 × 1,331 × 0.28.",
          ],
          solution: "V³ = 1,331. P = 0.5 × 1.225 × 1,331 × 0.28 = 228.3 W. That is the power spent on air alone; rolling resistance and the drivetrain come on top.",
          after: "About 230 watts, a hard effort for most amateurs. That is why drag matters so much.",
        },
      },
      { say: "Divide that power by the speed and you get the drag force: about 21 newtons, roughly the weight of a two-kilogram bag of flour." },
      {
        say: "Your tool for this is a spreadsheet, Excel or Google Sheets. Put the inputs in cells, write the formula once, and test any case in a second.",
        board: {
          title: "In a spreadsheet",
          lines: [
            "A2: rho  1.225     B2: CdA  0.28",
            "C2: speed in km/h",
            "D2: = C2 / 3.6   (m/s)",
            "E2: = 0.5 * A2 * B2 * D2^3   (watts)",
          ],
        },
      },
      {
        solve: {
          title: "What the helmet is worth",
          prompt: "A tunnel test says the new helmet lowers the rider's CdA by 0.010 m². At 11 m/s and sea level, how many watts does it save? Use `ΔP = ½ρV³·ΔCdA`.",
          answer: 8.15,
          tolerance: 0.1,
          unit: "W",
          hints: [
            "Only the change in CdA matters: 0.010 m².",
            "0.5 × 1.225 × 1,331 × 0.010.",
          ],
          solution: "ΔP = 0.5 × 1.225 × 1,331 × 0.010 = 8.15 W. That is about 3.6% of the 228 W the air takes at this speed.",
          after: "About 8 watts. Not nothing, and a cheap way to be faster, but not magic.",
        },
      },
      { say: "Notice what you did: you did not argue about whether helmets work. You put a number on it, in a unit the coach already understands." },
      {
        check: {
          ask: "A rider's bike computer says 36 km/h on a day with a 5 m/s headwind. For the drag equation, which speed do you use?",
          replies: [
            "36 km/h, since that is the ground speed",
            "10 m/s, the speed over the ground",
            "15 m/s, since the headwind adds to it",
            "5 m/s, the headwind alone",
          ],
          right: 2,
          why: "The air sees ground speed plus headwind: 10 + 5 = 15 m/s. Using ground speed alone hides the wind, and the power that the headwind forces on the rider.",
        },
      },
      {
        say: "Be honest about limits. Rolling resistance, the drivetrain, hills and wind all change the real number. Your answer covers the air only.",
      },
      {
        say: "The same math works for a car. Drive 120 km/h instead of 100 and the air's share of the power rises by 73%. That is why fuel use jumps on highways.",
        board: {
          title: "The reply to the coach",
          lines: [
            "Answer first: about 8 W saved at 40 km/h",
            "How: tunnel CdA change × ½ρV³",
            "Limit: air only; it ignores rolling and wind",
            "Next step: confirm with repeat tunnel runs",
          ],
        },
      },
      {
        note: {
          prompt: "Write the one-paragraph answer you would send the coach, with the number of watts and one limit.",
          example: "The helmet saves about 8 W at 40 km/h in still air. That is a 3.6% cut in air power. It ignores rolling resistance and wind.",
        },
      },
      { pause: PAUSE },
      { say: "Next time a client brings you a report, we read it as a professional does: with an eye for what could be wrong with it." },
    ],
    recap: [
      "CdA, the drag coefficient times the frontal area, lumps shape and size into one number in square meters.",
      "Air power is P = ½ρV³·CdA. Speed counts as a cube: 10% faster needs 33% more power, 20% faster needs 73% more.",
      "Use airspeed in m/s: add a headwind to the ground speed and divide km/h by 3.6.",
      "Report the answer first, as a number in watts, with its limit: it covers the air and nothing else.",
    ],
    words: [
      { term: "CdA", means: "the drag coefficient times frontal area, a single drag number in square meters" },
      { term: "frontal area", means: "the size of the shadow a body casts on a wall straight ahead of it" },
      { term: "rolling resistance", means: "the drag from tires deforming on the road, not from the air" },
      { term: "airspeed", means: "speed relative to the air, which adds a headwind to the ground speed" },
      { term: "watt", means: "a unit of power: one joule of energy each second" },
    ],
    homework: {
      deed: "Work out the air power of your own bike ride or drive",
      how: "1. Pick a ride or drive you do, and its speed in km/h or mph. 2. Convert to m/s. 3. Use CdA 0.35 m² for an upright cyclist, or look up your car's drag coefficient and frontal area. 4. In a spreadsheet compute P = 0.5 × 1.225 × CdA × V³. 5. Change the speed by 20% and see what happens to P. Save the sheet.",
      link: "https://www.grc.nasa.gov/www/k-12/airplane/drageq.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "aero301-10",
    title: "Reading a test report and writing the email",
    minutes: 14,
    goals: [
      "Find a mean and a spread in repeated test runs",
      "Say whether a difference between two designs is real or noise",
      "Report the result to a client in a short, honest email",
    ],
    steps: [
      {
        say: "A client has sent you wind-tunnel results for two helmets and asks which is better. This is a normal day for a test engineer.",
        board: {
          title: "AERO 301 · Lesson 10: Test report to email",
          lines: [
            "What a good report holds",
            "Repeat runs: mean and spread",
            "Is the gap real, or just noise?",
            "The short, honest email",
          ],
        },
      },
      { say: "Raw numbers alone are not an answer. A single run can be off by a few percent from a draft, a dirty sensor or a shifted model." },
      { say: "Picture throwing a dart ten times. Each one lands a little differently. Repeated runs show you that scatter, so you can measure it." },
      {
        say: "So test engineers repeat every run and report a mean and a spread. A report you can trust has these parts.",
        board: {
          title: "A trustworthy test report",
          lines: [
            "what was tested, and how it was mounted",
            "the tunnel speed, air temperature and pressure",
            "several runs of each case, not one",
            "corrections applied (blockage, for example)",
            "a plain statement of what the numbers do and do not show",
          ],
        },
      },
      { say: "Here are the numbers: three runs of baseline helmet A and three of new helmet B. What matters is whether the gap beats the scatter." },
      {
        say: "The mean is the sum over the count. The spread is the largest minus the smallest. A gap smaller than the spread calls for care.",
        board: {
          title: "Mean, spread and the gap",
          lines: [
            "mean = sum of runs ÷ number of runs",
            "spread (range) = largest − smallest",
            "gap = mean A − mean B",
            "gap larger than the spread: probably real",
            "gap about the size of the spread: not clear yet",
          ],
        },
      },
      {
        solve: {
          title: "The mean of helmet A",
          prompt: "Helmet A's three tunnel runs gave CdA of 0.301, 0.296 and 0.305 m². What is the mean CdA, in square meters?",
          answer: 0.3007,
          tolerance: 0.0005,
          unit: "m²",
          hints: [
            "Add the three runs: 0.301 + 0.296 + 0.305 = 0.902.",
            "Divide by 3.",
          ],
          solution: "0.301 + 0.296 + 0.305 = 0.902. 0.902 ÷ 3 = 0.3007 m². The spread is 0.305 − 0.296 = 0.009 m².",
          after: "A mean of 0.3007 with a spread of 0.009. That spread is the noise you must beat.",
        },
      },
      { say: "So the question is never only which number is smaller. It is whether the gap would survive another round of testing." },
      {
        check: {
          ask: "Helmet B's runs average 0.293 m² and A's average 0.301 m². Both sets scatter by about 0.008 m². What can you honestly say?",
          replies: [
            "B is proven better than A",
            "B looks slightly better, but the gap is the size of the scatter, so run more",
            "A is better, because its number is bigger",
            "The two are identical",
          ],
          right: 1,
          why: "The gap is 0.008, about equal to the scatter. That is suggestive, not proof. Say so, and ask for more runs rather than claiming a win.",
        },
      },
      {
        say: "One more trap sits in the report: blockage. A big model in a small test section speeds up the air around it and the readings come out too high.",
      },
      {
        lab: {
          title: "Checking a client's report",
          at: 0,
          intro: "Come over to the demonstration table. The client's report is on the table. Let's check it the way a tester would.",
          steps: [
            {
              do: "Read the repeat runs",
              see: "Helmet A: 0.301, 0.296, 0.305 m². Helmet B: 0.292, 0.297, 0.290 m². The spread is 0.009 for A and 0.007 for B.",
            },
            {
              do: "Find the means and the gap",
              ask: "The means are 0.3007 and 0.2930. How big is the gap?",
              replies: ["About 0.008 m²", "About 0.08 m²", "About 0.0008 m²"],
              right: 0,
              why: "0.3007 − 0.2930 = 0.0077, about 0.008 m². That is a bit over 2.5% of A's value, and about the size of the spread.",
            },
            {
              do: "Judge the claim",
              ask: "The client writes 'B cuts drag by 2.6%'. Is that sound on three runs?",
              replies: [
                "Yes, the number is exact",
                "It is a fair estimate, but the claim needs a caveat and more runs",
                "No, B is certainly worse",
              ],
              right: 1,
              why: "2.6% is the right arithmetic, but the gap is about the size of the scatter. A good report gives the number and says how sure it is.",
            },
            {
              do: "Check the blockage",
              see: "The model's frontal area is 0.5 m² in a 12 m² test section: about 4%. Small enough to correct, but it is worth writing down.",
            },
            {
              do: "Run ten of each",
              see: "With ten runs each the means hold at 0.300 and 0.292, and the means are now known much better. The gap is clearly larger than the noise in them.",
            },
          ],
          record: "In your own words: why do test engineers repeat runs instead of trusting a single number?",
          after: "More runs do not change the answer much, but they let you say how sure you are of it.",
        },
      },
      { say: "The lab showed the pattern: find the gap, compare it with the spread, then choose your words to match what you know." },
      {
        solve: {
          title: "The size of the saving",
          prompt: "Using the means 0.3007 m² for helmet A and 0.2930 m² for helmet B, by what percent does B lower the CdA? Use `(A − B) ÷ A × 100`.",
          answer: 2.56,
          tolerance: 0.1,
          unit: "%",
          hints: [
            "The gap is 0.3007 − 0.2930 = 0.0077.",
            "Divide 0.0077 by 0.3007, then multiply by 100.",
          ],
          solution: "(0.3007 − 0.2930) ÷ 0.3007 = 0.0077 ÷ 0.3007 = 0.0256, or 2.56%. Round it to 2.6% in the report.",
          after: "About 2.6%. The number is the easy part; the wording around it is the skill.",
        },
      },
      {
        check: {
          ask: "Three baseline runs give 0.30, 0.31 and 0.29. A new design averages 0.285. Which is the best claim?",
          replies: [
            "The new design is proven better",
            "The new design is worse",
            "About 5% lower, but the gap is below the 0.02 scatter, so run more",
            "No comparison is possible with three runs",
          ],
          right: 2,
          why: "The baseline mean is 0.30, so the gap is 0.015, about 5%. The scatter of the baseline is 0.02, larger than the gap. Report it with that caution.",
        },
      },
      {
        say: "Now write it. The reader is busy and not an aerodynamicist. Give the answer first, then the evidence, then what you suggest next.",
        board: {
          title: "The short, honest email",
          lines: [
            "line 1: the answer, with its number",
            "line 2: what the evidence is (runs, means, spread)",
            "line 3: how sure you are, and why",
            "line 4: what you recommend next",
            "no jargon, no 'proves', no 'guarantee'",
          ],
        },
      },
      { say: "Keep the tone friendly. A client does not need a lecture on drag. They need a decision they can make today." },
      {
        code: {
          title: "Email to the coach",
          kind: "write",
          prompt: "Write a short email to the coach, 40 to 110 words. Say that helmet B has about 2.6 percent lower CdA, that each was run three times and the runs varied by about 0.008, and what you recommend next.",
          starter: "Hi Coach, helmet B is the best one. Buy it.",
          tests: [
            { name: "Between 40 and 110 words", words: [40, 110] },
            { name: "Names helmet B", uses: "helmet b", flags: "i" },
            { name: "Gives the size in percent", uses: "percent|%", flags: "i" },
            { name: "Mentions the runs or the spread", uses: "runs|spread|varied|scatter", flags: "i" },
            { name: "Does not overclaim", lacks: "guarantee|definitely|certainly|for sure", flags: "i" },
            { name: "Three to seven sentences", sentences: [3, 7] },
          ],
          hints: [
            "Open with the answer: helmet B looks about 2.6 percent better than A.",
            "Give the evidence: each ran three times, and the runs varied by about 0.008, close to the gap. Then recommend more runs.",
          ],
          solution: "Hi Coach, helmet B had a mean CdA of 0.293 m² against 0.301 m² for helmet A, which is about 2.6 percent lower. Each helmet was run three times, and the runs varied by about 0.008, close to the size of the gap. So B looks slightly better, but I would not call it settled. I recommend ten more runs of each before you spend money. Tell me if you want me to book them.",
          review: "A good answer leads with the number, shows the evidence, says plainly how sure the writer is, and recommends a next step. It does not overclaim.",
          after: "That is an email an employer would be glad to receive: short, honest and ready to act on.",
        },
      },
      { say: "Notice what you left out: no formulas, no tunnel jargon. The details live in the attached report, for anyone who asks." },
      {
        explain: {
          ask: "In your own words: when is a difference between two test results big enough to report as real?",
          look: ["gap", "spread", "runs", "scatter"],
          model: "When the gap between the means is clearly larger than the spread of the repeated runs. If it is about the same size as the scatter, it may be noise, so I would say so and recommend more runs.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A good test report states what was tested, the conditions, several runs of each case, the corrections and a plain limit.",
      "Mean is the sum over the count; spread is the largest minus the smallest. A gap near the size of the spread is not yet proof.",
      "Blockage from a big model in a small section raises readings. Check the area ratio and correct for it.",
      "Email the answer first with its number, then the evidence, how sure you are, and the next step. Never overclaim.",
    ],
    words: [
      { term: "mean", means: "the sum of several readings divided by how many there are" },
      { term: "spread", means: "the largest reading minus the smallest, a simple measure of scatter" },
      { term: "repeatability", means: "how closely repeated runs of the same test agree" },
      { term: "blockage ratio", means: "the model's frontal area divided by the test section's area" },
      { term: "uncertainty", means: "how far a reported number could be from the truth" },
    ],
    homework: {
      deed: "Repeat a measurement and report it honestly in an email",
      how: "1. Time how long a paper plane or a small ball takes to fall from the same height (a stairwell or a table), ten times. 2. Write the ten times in a spreadsheet. 3. Compute the mean and the spread. 4. Write a four-sentence email to a friend giving the mean, the spread and how sure you are. 5. Save the sheet and the email draft.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "aero301-11",
    title: "Sizing a drone wing in a spreadsheet",
    minutes: 14,
    goals: [
      "Turn a stall-speed requirement into a wing area",
      "Find the cruise lift coefficient and check its margin",
      "Hand a client a one-row sizing sheet with its assumptions",
    ],
    steps: [
      {
        say: "A startup wants a small fixed-wing drone to map fields. They give you three requirements. Your job: a wing that meets them.",
        board: {
          title: "AERO 301 · Lesson 11: Sizing a drone wing",
          lines: [
            "The client's requirements",
            "Area from the stall-speed limit",
            "Cruise C_L and the margin to the stall",
            "The one-row sheet you hand over",
          ],
        },
      },
      {
        say: "Their email reads: mass 2 kilograms, stall no faster than 11 meters a second so it lands in a field, cruise at 18 meters a second.",
        board: {
          title: "The brief",
          lines: [
            "mass 2 kg, so W = 2 × 9.81 = 19.62 N",
            "stall speed at most 11 m/s",
            "cruise speed 18 m/s, sea level",
            "assume C_L max = 1.2 (low Reynolds number)",
          ],
        },
      },
      { say: "Notice the brief gives limits, not a design. Turning limits into numbers is the heart of engineering work." },
      { say: "Why 1.2 and not the 1.4 or more of a bigger plane? A small, slow wing flies at a low Reynolds number, and its boundary layer is weak." },
      { say: "The lesson from unit two: choose data that match the Reynolds number you really fly at, and write the assumption down so the client can challenge it." },
      {
        say: "Now the sizing. The stall requirement fixes the area. Turn the stall-speed formula around and solve for S.",
        board: {
          title: "Wing area from the stall limit",
          lines: [
            "V_s = √( 2W / (ρ S C_L,max) )",
            "S = 2W / (ρ · V_s² · C_L,max)",
            "then cruise: C_L = 2W / (ρ V² S)",
            "then span from aspect ratio: b = √(AR · S)",
          ],
        },
      },
      {
        solve: {
          title: "Wing area for the drone",
          prompt: "Find the wing area S the drone needs: W = 19.62 N, stall speed 11 m/s, C_L max = 1.2, ρ = 1.225 kg/m³. Use `S = 2W / (ρ·V_s²·C_L,max)`, in square meters.",
          answer: 0.2206,
          tolerance: 0.003,
          unit: "m²",
          hints: [
            "2W = 39.24. The bottom is 1.225 × 11² × 1.2 = 1.225 × 121 × 1.2.",
            "That is 177.87. Divide 39.24 by 177.87.",
          ],
          solution: "2W = 39.24. ρ·V_s²·C_L,max = 1.225 × 121 × 1.2 = 177.87. S = 39.24 ÷ 177.87 = 0.2206 m², a wing about the size of a large cutting board.",
          after: "About a fifth of a square meter. That is the smallest wing that meets the stall limit.",
        },
      },
      {
        check: {
          ask: "The client then asks for a gentler stall speed of 9 m/s instead of 11, same weight and C_L max. The wing area must:",
          replies: [
            "Grow by about 22%",
            "Grow by about 49%",
            "Shrink by about 18%",
            "Stay the same",
          ],
          right: 1,
          why: "S goes with 1/V_s². (11 ÷ 9)² = 1.49, so the wing must be about 49% bigger. A slower landing costs a lot of wing.",
        },
      },
      {
        solve: {
          title: "Cruise lift coefficient",
          prompt: "With S = 0.2206 m², W = 19.62 N and cruise at 18 m/s at sea level (ρ = 1.225 kg/m³), find the cruise C_L. Use `C_L = 2W / (ρ·V²·S)`.",
          answer: 0.448,
          tolerance: 0.01,
          hints: [
            "2W = 39.24. The bottom is 1.225 × 18² × 0.2206 = 1.225 × 324 × 0.2206.",
            "That is 87.56. Divide 39.24 by it.",
          ],
          solution: "2W = 39.24. ρ·V²·S = 1.225 × 324 × 0.2206 = 87.56. C_L = 39.24 ÷ 87.56 = 0.448. That is well below the C_L max of 1.2: a safe margin.",
          after: "A cruise C_L of 0.45 against a stall at 1.2. The drone cruises far from the edge.",
        },
      },
      {
        say: "Now the shape. The client wants a span of at most 1.4 meters so it fits a car. Pick an aspect ratio of 8, a sensible figure for a small drone.",
      },
      {
        solve: {
          title: "Span of the wing",
          prompt: "With S = 0.2206 m² and aspect ratio 8, find the wingspan `b = √(AR·S)`, in meters.",
          answer: 1.33,
          tolerance: 0.02,
          unit: "m",
          hints: [
            "AR × S = 8 × 0.2206 = 1.765.",
            "Take the square root of 1.765.",
          ],
          solution: "AR × S = 8 × 0.2206 = 1.765. b = √1.765 = 1.33 m. The chord is S ÷ b = 0.166 m. It fits within the client's 1.4 m.",
          after: "A span of 1.33 meters and a chord near 17 centimeters. It fits the car, and the spreadsheet says so.",
        },
      },
      {
        say: "Check the Reynolds number before handing over. At 18 m/s and a 0.166 m chord it is about 200,000: low, but near your assumption.",
        board: {
          title: "The one-row sizing sheet",
          lines: [
            "inputs: mass, V_s, V_cruise, C_L max, AR, ρ",
            "outputs: S, cruise C_L, span, chord, Re",
            "check: cruise C_L well below C_L max",
            "note every assumption in a column next to it",
          ],
        },
      },
      {
        say: "In Excel or Google Sheets you would name each input and write each formula once. Change the stall speed and every output updates. That is the point.",
      },
      {
        check: {
          ask: "The sheet shows a cruise C_L of 1.1 against a C_L max of 1.2. What do you tell the client?",
          replies: [
            "It is fine, since 1.1 is below 1.2",
            "The drone cruises too close to the stall, so the wing is too small or too slow",
            "The drone will be extra efficient",
            "The wing is too large",
          ],
          right: 1,
          why: "A cruise C_L that close to C_L max leaves no margin for a gust or a turn. Flag it and enlarge the wing or raise the cruise speed.",
        },
      },
      { say: "A sizing sheet is a starting point. Tests, a prototype and a model flight all come before anything carries a camera." },
      {
        explain: {
          ask: "In your own words: how do you go from a stall-speed requirement to a wing area, and how do you know the cruise is safe?",
          look: ["stall", "area", "C_L", "margin"],
          model: "I solve the stall speed formula for S using the weight and C_L max. Then I find the cruise C_L at the cruise speed with that area and check it sits well below C_L max, so there is a margin.",
        },
      },
      { say: "Keep it simple at first: one wing, one weight, one speed. Tail, fuselage and battery can be added later." },
      { pause: PAUSE },
      { say: "A word on the real world: flying drones is regulated, and rules differ by country. A real builder checks them first. You only designed on paper." },
    ],
    recap: [
      "A stall-speed limit fixes the wing area: S = 2W/(ρ·V_s²·C_L,max). A slower stall costs area in proportion to 1/V_s².",
      "Cruise C_L = 2W/(ρ·V²·S) must sit well below C_L max, or the plane has no margin for gusts and turns.",
      "Span from aspect ratio is b = √(AR·S), and the chord is S ÷ b. Check them against any size limit.",
      "Hand the client a sheet with the inputs, outputs and every assumption written beside them, so they can change one and see the rest.",
    ],
    words: [
      { term: "requirement", means: "a stated limit or goal a design must meet, like a stall speed" },
      { term: "assumption", means: "a number you chose and wrote down so others can check or change it" },
      { term: "margin", means: "the gap between the working value and the limit, like cruise C_L against C_L max" },
      { term: "span", means: "the distance from one wingtip to the other" },
      { term: "chord", means: "the front-to-back width of a wing, the area divided by the span" },
    ],
    homework: {
      deed: "Build a wing-sizing spreadsheet for an imaginary 1 kg model",
      how: "1. Open a spreadsheet and make a column of inputs: mass 1 kg, stall speed 9 m/s, cruise 15 m/s, C_L max 1.2, aspect ratio 7, air density 1.225. 2. Compute W, wing area S, cruise C_L, span and chord with formulas. 3. Add a column of assumptions. 4. Change the stall speed to 8 m/s and note what changes. 5. Save the file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "aero301-12",
    title: "Density altitude, ice and wake: a safety briefing",
    minutes: 13,
    goals: [
      "Explain how thin air changes lift and stall speed",
      "Describe how ice and wake turbulence harm a wing",
      "Write a short safety briefing for a flying club",
    ],
    steps: [
      {
        say: "Aerodynamics is also a safety job. A flying club asks you for a short briefing before summer, when hot days and mountain airfields mean thin air.",
        board: {
          title: "AERO 301 · Lesson 12: A safety briefing",
          lines: [
            "Thin air: density altitude",
            "Ice and frost on a wing",
            "Wake turbulence behind big planes",
            "Writing the briefing",
          ],
        },
      },
      { say: "Our whole unit rests on one thing, the density rho. Lift, drag and the stall all carry it. When rho drops, every number we worked out shifts." },
      {
        say: "Air gets thinner with height and also when it is hot. Pilots fold both into one number, the density altitude.",
        board: {
          title: "Density altitude",
          lines: [
            "the altitude in a standard atmosphere with your actual density",
            "hot day or high field: density altitude is higher",
            "standard air at 2,000 m: ρ = 1.007 kg/m³",
            "sea level: ρ = 1.225 kg/m³",
          ],
        },
      },
      { say: "Nothing here needs new equations. It is the same lift and stall formulas, fed with the conditions of a bad day." },
      {
        solve: {
          title: "How much lift is lost",
          prompt: "At the same true airspeed and angle, lift goes with ρ. By what percent does lift fall going from sea level (ρ = 1.225) to a high field where ρ = 1.007 kg/m³?",
          answer: 17.8,
          tolerance: 0.3,
          unit: "%",
          hints: [
            "Find the ratio 1.007 ÷ 1.225 first.",
            "The loss is 1 minus that ratio, as a percent.",
          ],
          solution: "1.007 ÷ 1.225 = 0.822. The loss is 1 − 0.822 = 0.178, or 17.8%. At the same speed and angle the wing makes 17.8% less lift.",
          after: "Nearly a fifth of the lift, gone with no change to the wing at all.",
        },
      },
      { say: "The plane must fly faster through the air: its true stall speed rises, though the dial barely shows it. Ground speeds and runs grow." },
      {
        solve: {
          title: "Stall speed at a high field",
          prompt: "The trainer of lesson six (W = 10,000 N, S = 16 m², C_L max 1.4) stalled at 27.0 m/s at sea level. Find its stall speed through the air (true airspeed) at the field where ρ = 1.007 kg/m³. Use `V_s = √(2W/(ρ·S·C_L,max))`.",
          answer: 29.8,
          tolerance: 0.3,
          unit: "m/s",
          hints: [
            "The bottom is 1.007 × 16 × 1.4 = 22.56.",
            "20,000 ÷ 22.56 = 886.6. Take its square root.",
          ],
          solution: "ρ·S·C_L,max = 1.007 × 16 × 1.4 = 22.56. 20,000 ÷ 22.56 = 886.6. √886.6 = 29.8 m/s: about 10% higher than at sea level.",
          after: "From 27 to nearly 30 meters a second. The plane needs more speed to fly, and more runway to get it.",
        },
      },
      {
        check: {
          ask: "A hot afternoon at a mountain strip raises the density altitude well above the field's height. What should a pilot expect?",
          replies: [
            "A shorter takeoff run, since hot air is lighter",
            "A longer takeoff run and a slower climb",
            "No change, since the field's height is the same",
            "A lower stall speed",
          ],
          right: 1,
          why: "Thin air means less lift and less engine power. The takeoff run is longer and the climb slower, so pilots plan from the handbook's charts for that day's conditions.",
        },
      },
      {
        say: "Now ice. Frost, ice or even a rough layer of snow on a wing changes its surface and the shape of its leading edge.",
        board: {
          title: "Ice on a wing",
          lines: [
            "roughens the surface and thickens the boundary layer",
            "lowers C_L max: the stall comes earlier",
            "raises drag and adds weight",
            "clear the wing before takeoff, always",
          ],
        },
      },
      { say: "Even a thin layer counts. Pilots clear all frost and ice before takeoff, because the stall can come at a lower angle than expected." },
      {
        say: "Last, wake turbulence. Every lifting wing leaves tip vortices, and heavy planes leave strong ones. Lesson two taught you where they come from.",
        board: {
          title: "Wake turbulence",
          lines: [
            "strongest behind heavy, slow, clean aircraft",
            "the two vortices sink and drift with the wind",
            "stay above the heavy plane's flight path",
            "after a heavy takeoff, wait: commonly about two minutes",
          ],
        },
      },
      { say: "The vortices of a heavy plane can be strong enough to roll a light plane, and near the ground there is no height to recover." },
      {
        check: {
          ask: "A small plane is about to take off right after a large airliner left the same runway. What is the safest choice?",
          replies: [
            "Go at once, since the runway is clear",
            "Wait, and avoid the airliner's path, because its vortices linger",
            "Fly low behind the airliner for a smoother ride",
            "Take off with the nose as low as possible",
          ],
          right: 1,
          why: "The big plane's vortices sink and drift over the runway for a minute or two. Waiting, and planning to stay above its path, is the standard defense.",
        },
      },
      {
        say: "A good briefing is short. It tells the club three things to do differently, and why, in words a pilot remembers.",
      },
      {
        note: {
          prompt: "Write three bullet rules for the club, one each for thin air, ice and wake turbulence.",
          example: "Check density altitude and plan a longer takeoff. Clear all ice before flying. Wait two minutes behind heavies and stay above their path.",
        },
      },
      { pause: PAUSE },
      { say: "None of this is meant to scare anyone. It turns a known danger into a habit: check the numbers, clear the wing, wait your turn." },
      { say: "Where do real pilots learn this? The FAA's Pilot's Handbook of Aeronautical Knowledge covers it free, and an instructor adds what a book cannot." },
    ],
    recap: [
      "Thin air from heat or height cuts lift at a given speed: going from ρ 1.225 to 1.007 loses 17.8% of the lift.",
      "To make up for it the plane needs a higher stall speed and a longer takeoff run, so plan from the handbook for that day.",
      "Ice or frost roughens a wing and lowers C_L max, so the stall comes earlier. Clear every bit before takeoff.",
      "Wake turbulence comes from tip vortices behind heavy planes. Wait, and stay above their path.",
    ],
    words: [
      { term: "density altitude", means: "the height in a standard atmosphere that has the air density you actually have" },
      { term: "true airspeed", means: "a plane's real speed through the air, as against what its instrument reads" },
      { term: "wake turbulence", means: "the swirling air left behind a plane, strongest behind heavy ones" },
      { term: "icing", means: "ice forming on a wing, which roughens it and lowers its lift" },
      { term: "briefing", means: "a short spoken or written summary that tells people what to do and why" },
    ],
    homework: {
      deed: "Write a one-page safety briefing for thin air, ice and wake",
      how: "1. Read the chapter on density altitude in the FAA's Pilot's Handbook of Aeronautical Knowledge, or a summary of it. 2. Compute ρ ratio and lift loss for one high-altitude airport you pick. 3. Write one page with three headings: thin air, ice, wake. 4. Under each give one number or fact and one rule. 5. Save it to show.",
      link: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "aero301-13",
    title: "Your project: plan a paper-glider test",
    minutes: 13,
    goals: [
      "Turn a curiosity into a fair test with one question",
      "Make a prediction from aspect ratio before you fly anything",
      "Write a test plan you could hand to someone else",
    ],
    steps: [
      {
        say: "You have practiced and you have seen the job. Now you do a whole project of your own, start to finish, and keep it. It takes four lessons.",
        board: {
          title: "AERO 301 · Lesson 13: Plan the project",
          lines: [
            "The project in one sentence",
            "A fair test: change one thing only",
            "A prediction from lesson two",
            "The test plan and its safety",
          ],
        },
      },
      { say: "The project: build two paper gliders with the same wing area but different aspect ratios, fly each ten times, and report which glides farther." },
      { say: "Why paper? It costs nothing, it is safe indoors, and it tests the very idea from lesson two. A wing is a wing, whatever it is made of." },
      { say: "Notice the project is small on purpose. A finished small project beats a grand one you never complete." },
      {
        say: "Every good test starts with one question you can answer with a number. Ours is about distance flown from a fixed height.",
        board: {
          title: "The question",
          lines: [
            "Does a longer, narrower wing of the same area",
            "glide farther than a shorter, wider one?",
            "measure: distance flown ÷ launch height",
            "it compares the wings (a hand launch adds distance)",
          ],
        },
      },
      {
        say: "A fair test changes one thing and holds everything else still. That is how you know the one thing caused the difference.",
        board: {
          title: "Rules of a fair test",
          lines: [
            "change one thing: the wing's shape (aspect ratio)",
            "keep the same: area, card, weight, tail, launch",
            "same launcher, same height, same gentle push",
            "alternate the gliders so luck is shared",
          ],
        },
      },
      {
        check: {
          ask: "Glider B has a longer wing than glider A, and you also use heavier card for B. What is wrong with this test?",
          replies: [
            "Nothing, heavier card never matters",
            "Two things changed, so you cannot tell which caused any difference",
            "Longer wings cannot be tested",
            "The test is too cheap to count",
          ],
          right: 1,
          why: "A fair test changes one thing only. If shape and weight both change, any gap could come from either, and you have learned nothing.",
        },
      },
      {
        say: "Here are the two wings. Both are cut from the same card, both 200 square centimeters. A is 16 by 12.5 centimeters. B is 25 by 8.",
        board: {
          title: "The two wings",
          lines: [
            "wing A: span 16 cm, chord 12.5 cm, area 200 cm²",
            "wing B: span 25 cm, chord 8 cm, area 200 cm²",
            "same fuselage, same tail, same nose weight",
            "AR = span² ÷ area",
          ],
        },
      },
      {
        solve: {
          title: "Aspect ratio of wing B",
          prompt: "Wing B has a span of 25 cm and an area of 200 cm². What is its aspect ratio? Use `AR = b² / S` (both in centimeters).",
          answer: 3.125,
          tolerance: 0.02,
          hints: [
            "Square the span: 25² = 625.",
            "Divide 625 by 200.",
          ],
          solution: "b² = 625 cm². AR = 625 ÷ 200 = 3.125. Wing A, with a span of 16 cm, has AR = 256 ÷ 200 = 1.28.",
          after: "Wing A is 1.28 and wing B is 3.1: more than double. That is a big enough change to see.",
        },
      },
      { say: "Now a prediction, made before you fly. Lesson two says induced drag falls as aspect ratio rises, so at the same lift B should waste less energy." },
      {
        solve: {
          title: "Predicting the drag ratio",
          prompt: "At the same C_L and e, the induced drag coefficient goes as 1/AR. How many times larger is A's induced drag coefficient than B's, with AR 1.28 and 3.125? Divide AR_B by AR_A.",
          answer: 2.44,
          tolerance: 0.03,
          hints: [
            "C_Di = C_L²/(π·e·AR), so the ratio A to B is AR_B ÷ AR_A.",
            "3.125 ÷ 1.28.",
          ],
          solution: "C_Di,A ÷ C_Di,B = AR_B ÷ AR_A = 3.125 ÷ 1.28 = 2.44. So the theory predicts wing A has about 2.4 times the induced drag.",
          after: "About 2.4 times. If theory is right, B should glide clearly farther. Your test will tell.",
        },
      },
      {
        check: {
          ask: "Which is the best way to word your prediction before flying?",
          replies: [
            "B will win, because I like it",
            "I predict wing B glides farther, because its higher aspect ratio gives less induced drag",
            "Both will fly the same",
            "I will decide after seeing the data",
          ],
          right: 1,
          why: "A good prediction names the outcome and the reason. If the test disagrees, the reason is what you then investigate.",
        },
      },
      {
        say: "The plan is short. Launch from 1.5 meters with a gentle level push. Fly each glider ten times, alternating, indoors with no drafts.",
        board: {
          title: "The test plan",
          lines: [
            "launch height 1.5 m, gentle level push",
            "10 flights each, alternating A, B, A, B",
            "measure from the launch line to first touchdown",
            "write down every flight, even a bad one",
          ],
        },
      },
      { say: "Safety is part of the plan. Fly in a clear room, never aimed at a person or a pet, and cut cards with scissors carefully, away from your fingers." },
      { say: "Writing the plan first feels slow. It saves you from flying twenty flights and finding you measured nothing useful." },
      {
        code: {
          title: "Your question and prediction",
          kind: "write",
          prompt: "Write two to four sentences: your question, your prediction and why. Name aspect ratio and say which wing you expect to glide farther.",
          starter: "I will make some gliders.",
          tests: [
            { name: "Between 30 and 90 words", words: [30, 90] },
            { name: "Names aspect ratio", uses: "aspect ratio", flags: "i" },
            { name: "Makes a prediction", uses: "predict|expect", flags: "i" },
            { name: "Gives a reason with because", uses: "because", flags: "i" },
            { name: "Two to four sentences", sentences: [2, 4] },
          ],
          hints: [
            "Start with the question: does a long, narrow wing glide farther than a short, wide one of the same area?",
            "Then predict, with a reason: B's higher aspect ratio means less induced drag.",
          ],
          solution: "My question is whether a long, narrow wing glides farther than a short, wide one of the same area. I predict that wing B, with aspect ratio 3.1, will glide farther than wing A, with aspect ratio 1.3. I expect this because a higher aspect ratio makes less induced drag at the same lift.",
          review: "A good answer states a testable question, names a clear prediction and gives the aerodynamic reason, in plain words.",
          after: "A clear question and a reason you can test: that is the heart of a good project.",
        },
      },
      {
        note: {
          prompt: "Draw your data table: the columns you will fill in for the ten flights of A and the ten of B.",
          example: "Flight number | A distance (m) | B distance (m) | notes",
        },
      },
      { pause: PAUSE },
      { say: "Next time we build and fly. Gather your card, scissors, tape, a ruler, a few paper clips and a tape measure." },
    ],
    recap: [
      "Start with one question you can answer with a number: here, glide ratio of a long, narrow wing against a short, wide one.",
      "A fair test changes one thing only (aspect ratio) and keeps area, weight, card, tail and launch the same.",
      "Predict before you fly, with a reason: at the same lift, C_Di goes as 1/AR, so wing B should waste less drag.",
      "Write the plan: launch height, flights each, alternating order, what to measure and the safety rules.",
    ],
    words: [
      { term: "fair test", means: "a test in which only one thing changes, so the cause of a difference is clear" },
      { term: "variable", means: "a quantity that can change in a test, like wing shape or launch height" },
      { term: "prediction", means: "what you expect to happen and why, written before the test" },
      { term: "glide ratio", means: "the distance flown divided by the height lost" },
      { term: "test plan", means: "a written list of what you will do, measure and record" },
    ],
    homework: {
      deed: "Project step 1: write your paper-glider test plan",
      how: "1. On one page write your question and your prediction with its reason. 2. Draw wings A (16 × 12.5 cm) and B (25 × 8 cm) with their sizes, and compute both aspect ratios. 3. List what stays the same. 4. Write the launch height (1.5 m), the number of flights (10 each) and what you measure. 5. Draw the data table and add a safety line. Keep the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "aero301-14",
    title: "Your project: build, trim and fly it",
    minutes: 14,
    goals: [
      "Build two gliders that differ in one thing only",
      "Trim a glider so it flies a smooth, repeatable line",
      "Record every flight honestly and find glide ratios",
    ],
    steps: [
      {
        say: "Plan in hand, now you build. Today is for cutting, taping, trimming and flying, with a table filling up as you go.",
        board: {
          title: "AERO 301 · Lesson 14: Build and fly",
          lines: [
            "Build both gliders, same in every way but one",
            "Trim: make each fly a smooth line",
            "Fly ten each, alternating, and record all",
            "Turn the distances into glide ratios",
          ],
        },
      },
      {
        say: "Build in this order. Cut the two wings. Make an identical fuselage for each from a drinking straw or a folded card strip about 20 centimeters long.",
        board: {
          title: "Building the gliders",
          lines: [
            "cut wing A: 16 × 12.5 cm; wing B: 25 × 8 cm",
            "fuselage: straw or folded card strip, 20 cm",
            "tape the wing a third of the way back",
            "tail: a 5 × 4 cm card taped at the rear",
            "a paper clip on the nose",
          ],
        },
      },
      { say: "Cut straight and tape neatly. A crooked wing flies crooked, and no clever testing will hide that." },
      { say: "Keep the gliders alike in everything but the wing: same card, tape and clip. A kitchen scale helps. Without one, add tape to the lighter glider." },
      { say: "Before you test, trim each glider. A glider that stalls or dives wastes your flights, and no wing can fix a bad balance." },
      {
        lab: {
          title: "Trimming a paper glider",
          at: 0,
          intro: "Come over to the demonstration table. I have a sample glider and a few paper clips. Watch how balance and the tail shape its flight.",
          steps: [
            {
              do: "Launch with no nose weight",
              see: "The nose rears up, the glider stalls, flops over and dives. It cannot keep a steady line.",
            },
            {
              do: "Decide the fix",
              ask: "The glider rears up and stalls. What do you try first?",
              replies: [
                "Add a paper clip at the nose",
                "Add a clip at the tail",
                "Cut the wing smaller",
              ],
              right: 0,
              why: "Weight at the nose moves the balance point forward, which steadies the glider. Why it works belongs to the stability lessons in AERO 303.",
            },
            {
              do: "Add one clip to the nose",
              see: "The glider now flies a smooth, shallow line and lands flat on its belly. That is a good trim.",
            },
            {
              do: "Add two more clips",
              see: "Now the nose drops. The glider dives steeply and hits nose first. Too much weight forward, and the wing cannot hold it.",
            },
            {
              do: "Bend the tail's rear edge up a little",
              ask: "What does bending the tail's rear edge up do?",
              replies: [
                "It raises the nose and flattens the glide",
                "It drops the nose",
                "Nothing at all",
              ],
              right: 0,
              why: "The raised edge pushes the tail down, so the nose comes up. A tiny bend is a fine adjustment for the glide.",
            },
          ],
          record: "In your own words: how did you know when your glider was well trimmed?",
          after: "Trim is the quiet half of a good glide. Spend ten minutes on it and the data will thank you.",
        },
      },
      { say: "Throw a few practice flights now. They do not count, and they teach you your own launch before the real data start." },
      {
        say: "Now the test. Mark a launch line on the floor and a spot on the wall at 1.5 meters. Fly A, then B, then A, and so on for ten each.",
        board: {
          title: "Flying the test",
          lines: [
            "same launcher, same height, same gentle push",
            "alternate A, B, A, B for ten each",
            "measure from the launch line to first touchdown",
            "write the distance, and any note, at once",
          ],
        },
      },
      { say: "Record every flight. If a glider clips a chair, note it and fly again, but keep the first entry. Never discard flights you dislike." },
      {
        check: {
          ask: "Glider B's fourth flight hits a table leg after one meter. What is the honest thing to do?",
          replies: [
            "Delete it and hope no one asks",
            "Record it with a note, then fly B again and record that",
            "Change it to the average of the others",
            "Stop the test",
          ],
          right: 1,
          why: "Keep the record and its cause. A flight cut short by an obstacle is not a fair measure, so repeat it. Never invent or quietly edit data.",
        },
      },
      {
        solve: {
          title: "Glide ratio of wing A",
          prompt: "Wing A flew 3.1, 2.8, 3.4, 2.5 and 3.0 meters from 1.5 m. What is its mean glide ratio, `mean distance ÷ height`?",
          answer: 1.97,
          tolerance: 0.03,
          hints: [
            "Mean distance: add the five and divide by 5. They sum to 14.8.",
            "14.8 ÷ 5 = 2.96. Now divide by the height 1.5.",
          ],
          solution: "Sum = 3.1 + 2.8 + 3.4 + 2.5 + 3.0 = 14.8. Mean = 14.8 ÷ 5 = 2.96 m. Glide ratio = 2.96 ÷ 1.5 = 1.97.",
          after: "About two to one: it travels two meters for every meter of drop. Now wing B.",
        },
      },
      {
        solve: {
          title: "Glide ratio of wing B",
          prompt: "Wing B flew 4.2, 3.8, 4.5, 3.9 and 4.1 meters from the same 1.5 m. What is its mean glide ratio?",
          answer: 2.73,
          tolerance: 0.03,
          hints: [
            "The five distances sum to 20.5, so the mean is 4.1 m.",
            "Divide 4.1 by 1.5.",
          ],
          solution: "Sum = 4.2 + 3.8 + 4.5 + 3.9 + 4.1 = 20.5. Mean = 4.1 m. Glide ratio = 4.1 ÷ 1.5 = 2.73.",
          after: "About 2.7, against 2.0 for A. That agrees with the prediction, but the next lesson tests it.",
        },
      },
      { say: "Notice we used only the averages. Next lesson we add the scatter, since two averages alone can fool you." },
      {
        say: "Your own numbers will differ from these. Paper gliders vary a lot, and that is fine. What matters is that you recorded them honestly.",
        board: {
          title: "Your data table",
          lines: [
            "flight 1 to 10 in rows",
            "columns: A distance, B distance, notes",
            "write the order flown (A, B, A, B)",
            "keep the first entry of any repeated flight",
          ],
        },
      },
      {
        check: {
          ask: "Why should you alternate flights A, B, A, B and not fly all of A first?",
          replies: [
            "It looks neater",
            "So that your arm tiring or the room changing affects both equally",
            "Because the gliders need to rest",
            "It makes B fly farther",
          ],
          right: 1,
          why: "Alternating spreads any drift, like a tiring arm or a draft that starts, over both gliders. It makes the comparison fair.",
        },
      },
      { say: "A phone helps: photograph the table every five flights, so a spilled drink cannot erase your work." },
      {
        note: {
          prompt: "Write down anything odd you notice while flying, such as a glider that veers, a launch that felt off or a draft.",
          example: "B veered left on flights 3 and 7. I bent the tail slightly right after flight 7.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we check the data for trouble, and use what we find to improve the design." },
    ],
    recap: [
      "Build two gliders alike in everything except the wing: same card, tape, fuselage, tail and nose clip.",
      "Trim each one first, with a nose clip and a small tail bend, so it flies a smooth, repeatable line.",
      "Fly ten each, alternating, from a fixed height with a gentle push. Record every flight and note anything odd.",
      "Glide ratio = mean distance ÷ launch height. Compute it for each wing from your table.",
    ],
    words: [
      { term: "trim", means: "adjusting weight and tail so a glider flies a smooth, steady line" },
      { term: "nose weight", means: "a small weight, like a paper clip, at the front that steadies a glider" },
      { term: "launch line", means: "a mark on the floor that distances are measured from" },
      { term: "data table", means: "a grid where each test result is written down as it happens" },
      { term: "mean glide ratio", means: "the average distance flown divided by the launch height" },
    ],
    homework: {
      deed: "Project step 2: build, trim and fly both gliders ten times",
      how: "1. Cut wings A (16 × 12.5 cm) and B (25 × 8 cm) from the same card. 2. Build identical fuselages and tails and put one paper clip on each nose. 3. Trim each so it flies a smooth line. 4. Mark a launch line, and fly A, B, A, B for ten each from 1.5 m, recording every distance and note. 5. Take a photo of the gliders and keep your table. Fly indoors and not at people.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "aero301-15",
    title: "Your project: check, explain and improve",
    minutes: 13,
    goals: [
      "Judge whether your result is bigger than the scatter",
      "List the likely errors and a reason the theory may not fit",
      "Make one improvement and retest it fairly",
    ],
    steps: [
      {
        say: "You have a table of twenty flights. Now comes the part that makes it a project and not a toy: checking how far to trust it.",
        board: {
          title: "AERO 301 · Lesson 15: Check and improve",
          lines: [
            "Means, spread and the gap",
            "What could have gone wrong",
            "Why theory may not match a paper wing",
            "One improvement, tested fairly",
          ],
        },
      },
      { say: "You met this in the job unit. A result is only as good as the gap between two means compared with the scatter in each." },
      {
        say: "Work through your table in four short moves. Do them in order and write each answer on the page.",
        board: {
          title: "Checking your results",
          lines: [
            "1. Mean distance of A and of B",
            "2. Spread of each: largest minus smallest",
            "3. The gap between the means",
            "4. Gap bigger than the spreads? Then probably real",
          ],
        },
      },
      { say: "Write each answer on your page as you go. Numbers kept in your head are numbers you will change without noticing." },
      {
        solve: {
          title: "How much farther did B go?",
          prompt: "The mean distances were 2.96 m for wing A and 4.1 m for wing B. By what percent did B go farther than A? Use `(B − A) ÷ A × 100`.",
          answer: 38.5,
          tolerance: 0.5,
          unit: "%",
          hints: [
            "The gap is 4.1 − 2.96 = 1.14.",
            "Divide 1.14 by 2.96 and multiply by 100.",
          ],
          solution: "(4.1 − 2.96) ÷ 2.96 = 1.14 ÷ 2.96 = 0.385, or 38.5%.",
          after: "About 38% farther. But a number with no scatter beside it is only half a result.",
        },
      },
      {
        check: {
          ask: "A's flights ranged from 2.5 to 3.4 m, a spread of 0.9. B's ranged from 3.8 to 4.5, a spread of 0.7. The means differ by 1.14. What do you conclude?",
          replies: [
            "The gap is smaller than the scatter, so it is noise",
            "The gap is larger than either spread, so B really did go farther in this test",
            "Nothing can be said from ten flights",
            "A is the better wing",
          ],
          right: 1,
          why: "The ranges do not even overlap: B's shortest flight (3.8) beat A's longest (3.4). A gap bigger than the scatter is a real difference in this test.",
        },
      },
      {
        say: "Even a real difference can come from the wrong cause. Ask what else changed besides the wing, and write the likely errors down.",
        board: {
          title: "Likely sources of error",
          lines: [
            "launch speed and angle not the same each time",
            "a draft or the air conditioning moving the glider",
            "one glider trimmed better than the other",
            "a measuring slip, or distance counted to the slide",
          ],
        },
      },
      { say: "A hand launch adds distance, so your ratio only compares the wings. Trim is the usual big error: B may just be balanced better." },
      {
        say: "Now the deeper honesty. Lesson two's theory suits large wings in fast air. A paper glider flies at a tiny Reynolds number.",
      },
      {
        solve: {
          title: "Reynolds number of the glider",
          prompt: "Wing B has a chord of 0.08 m and flies at about 3 m/s at sea level (ρ = 1.225 kg/m³, μ = 1.81 × 10⁻⁵ Pa·s). Find `Re = ρVc/μ`.",
          answer: 16200,
          tolerance: 300,
          hints: [
            "ρ × V × c = 1.225 × 3 × 0.08 = 0.294.",
            "Divide 0.294 by 0.0000181.",
          ],
          solution: "ρVc = 1.225 × 3 × 0.08 = 0.294. Re = 0.294 ÷ 1.81 × 10⁻⁵ = 16,200.",
          after: "About 16,000. About twelve times lower than the drone, and some six hundred times lower than an airliner.",
        },
      },
      {
        check: {
          ask: "Your result agrees with the theory, but a friend says paper wings are different. How should you word the conclusion?",
          replies: [
            "The theory is proven for all wings",
            "In my test the high-AR wing glided farther, as theory predicts, at very low Re",
            "The theory is wrong for paper",
            "Theory never applies to small wings",
          ],
          right: 1,
          why: "State exactly what you tested and where. The result fits the theory in this range, and a careful report does not claim more than it measured.",
        },
      },
      {
        say: "If your result went the other way, you would not hide it. A surprise means trim or Reynolds number needs a closer look.",
      },
      {
        say: "Now improve it. Pick one change that might help, like a slightly larger tail or a different clip position, and test it against the old design.",
        board: {
          title: "The second test",
          lines: [
            "change one thing only, on one glider",
            "write your new prediction first",
            "fly five times each, alternating, same way",
            "compare with the old result honestly",
          ],
        },
      },
      { say: "Keep the improvement small and the test fair. If it helps, keep it. If not, you learned something, and you write that down too." },
      { say: "A small improvement tested fairly is worth more than a big redesign you never measured." },
      {
        explain: {
          ask: "In your own words: how do you decide whether your glider result is real, and what could still make it wrong?",
          look: ["gap", "spread", "trim", "Reynolds"],
          model: "I compare the gap between the means with the spread of each set of flights. If the gap is bigger, it is probably real. It could still be wrong because of launch differences, drafts, trim, or because paper wings fly at a very low Reynolds number.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we finish: a one-page report, a line for your résumé and a short story you can tell in an interview." },
    ],
    recap: [
      "Find the mean and the spread of each glider, then compare the gap between means with the scatter.",
      "A gap bigger than the spreads, or with non-overlapping ranges, is a real difference in this test.",
      "List errors: launch, drafts, trim and measuring. A paper glider flies at Re near 16,000, so say where your result applies.",
      "Improve one thing, predict first, retest fairly, and report what you found whether it helped or not.",
    ],
    words: [
      { term: "scatter", means: "how much repeated results differ from one another" },
      { term: "source of error", means: "something in a test that could push the result away from the truth" },
      { term: "conclusion", means: "what the test shows, stated no more strongly than the data allow" },
      { term: "retest", means: "repeating a test after a change to see whether it made a difference" },
      { term: "range", means: "the span from the smallest to the largest value in a set of results" },
    ],
    homework: {
      deed: "Project step 3: analyze your flights and retest one improvement",
      how: "1. From your table compute the mean and range of A and B and the glide ratio of each. 2. Write whether the gap beats the spread. 3. List three likely sources of error. 4. Change one thing on one glider, write your prediction, and fly it and the old one five times each. 5. Write two sentences on what happened. Keep the sheet.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "aero301-16",
    title: "Your project: report it, show it, say it",
    minutes: 13,
    goals: [
      "Write a one-page report that a stranger could follow",
      "Turn the project into a strong résumé line",
      "Tell the story in a minute and choose what to learn next",
    ],
    steps: [
      {
        say: "You planned, built, flew and checked. Today you finish the job, because a project nobody can see does not help you.",
        board: {
          title: "AERO 301 · Lesson 16: Finish and show it",
          lines: [
            "The one-page report",
            "A résumé line and a portfolio page",
            "The sixty-second interview story",
            "What to learn next",
          ],
        },
      },
      {
        say: "A one-page report has the same bones as the ones you read in the job unit. Keep each part to a few lines.",
        board: {
          title: "The one-page report",
          lines: [
            "question and prediction: two sentences",
            "method: designs, launch, number of flights",
            "results: a small table or bar chart",
            "conclusion: what you found, and how sure",
            "limits and next step",
          ],
        },
      },
      { say: "For the chart, draw two bars, the mean distance of A and of B, and mark each one's smallest and largest flight. Label the axes and the units." },
      { say: "Think of the report as a letter to a smart stranger who never saw your room. Everything they need must be on the page." },
      {
        check: {
          ask: "Which sentence belongs in your conclusion?",
          replies: [
            "Aspect ratio is the most important thing in all of aviation",
            "In ten flights each, wing B glided farther, but a trim difference may have helped",
            "My gliders prove all the textbooks right",
            "Wing A is useless",
          ],
          right: 1,
          why: "A good conclusion claims only what you measured and admits what could confuse it. Sweeping words hurt your credibility.",
        },
      },
      { say: "Keep your original data in the report. A reader who can check your table has a reason to trust you." },
      { say: "End with limits and a next step: tested at a low Reynolds number, indoors, by hand. Next, try a third wing or build a launcher." },
      {
        say: "Now the résumé. An employer scans a line for three seconds. Give it a strong verb, what you did, and a number.",
        board: {
          title: "A résumé bullet",
          lines: [
            "action verb + what you did + result with a number",
            "Designed and tested two glider wings of equal area;",
            "the long, narrow wing glided 38% farther on average",
            "no 'I' or 'my'; keep it to one or two lines",
          ],
        },
      },
      {
        code: {
          title: "Your résumé bullet",
          kind: "write",
          prompt: "Write one résumé bullet, in one or two sentences, about your glider project. Start with an action verb, include a number, and leave out I, me and my.",
          starter: "I made a paper plane and it was good.",
          tests: [
            { name: "Between 12 and 45 words", words: [12, 45] },
            { name: "Includes a number", uses: "\\d" },
            { name: "Mentions the project", uses: "glider|wing|aerodynamic", flags: "i" },
            { name: "Leaves out I, me and my", lacks: "\\b(i|my|me)\\b", flags: "i" },
            { name: "One or two sentences", sentences: [1, 2] },
          ],
          hints: [
            "Begin with a verb like Designed, Built or Tested.",
            "Then say what and the result: for example, the long, narrow wing glided 38% farther on average.",
          ],
          solution: "Designed and tested two paper glider wings of equal area, flying each ten times; the long, narrow wing glided 38% farther on average, with results reported in a one-page write-up.",
          review: "A good bullet opens with an action verb, says what was done, gives a measured result as a number, and avoids I, me and my.",
          after: "That is a line a hiring manager can read in three seconds and still remember.",
        },
      },
      {
        check: {
          ask: "Which résumé bullet is strongest?",
          replies: [
            "Interested in aerodynamics and good at science",
            "Responsible for gliders in a school project",
            "Tested two glider wings in 20 flights and found a 38% longer glide for the narrower one",
            "Worked hard on a glider thing",
          ],
          right: 2,
          why: "It has a verb, a concrete action, a number and a result. The others are vague claims or lists of duties with nothing measured.",
        },
      },
      {
        say: "A portfolio is the same story with proof. Save the report as a PDF with a photo and your chart in one folder you can share.",
      },
      {
        say: "In an interview you will be asked about a project. Have a sixty-second story ready, in four parts, and rehearse it out loud.",
        board: {
          title: "The sixty-second story",
          lines: [
            "the question I asked, and why",
            "what I built and how I kept the test fair",
            "what I found, with the number",
            "what I would change next time",
          ],
        },
      },
      {
        note: {
          prompt: "Write your sixty-second story in four short sentences, one for each part.",
          example: "I asked whether a narrow wing glides farther. I built two wings with equal area. The narrow one went 38% farther. Next I would control the trim better.",
        },
      },
      { say: "Say the story out loud, with a timer, once or twice. Spoken, it sounds different from how it reads in your head." },
      {
        say: "What next? Keep going in this room: AERO 302 covers the structures that hold a wing together, and AERO 303 the stability and engines that fly it.",
        board: {
          title: "What to learn next",
          lines: [
            "AERO 302: structures and materials",
            "AERO 303: stability, control, propulsion",
            "free tools: Airfoil Tools, and NASA's OpenVSP",
            "a model aircraft club to test real designs",
          ],
        },
      },
      { pause: PAUSE },
      { say: "You started with a wing and a question, and you finished with a tested result you can show anyone. That is how engineers work. Well done." },
    ],
    recap: [
      "A one-page report states the question, method, results, conclusion and limits, with a simple chart of the two means and their range.",
      "A résumé bullet is an action verb, what you did and a measured result, with no I or my.",
      "A portfolio holds the report as a PDF, a photo and a chart. An interview story has four parts: question, build, finding, next change.",
      "To go on, take AERO 302 and 303, try Airfoil Tools and OpenVSP, and test designs with a model aircraft club.",
    ],
    words: [
      { term: "report", means: "a short written account of what you did, found and concluded" },
      { term: "portfolio", means: "a folder or page of your best work, shown to employers and schools" },
      { term: "action verb", means: "a strong opening word on a résumé line, like designed, built or tested" },
      { term: "OpenVSP", means: "a free aircraft-shape tool released by NASA for early design studies" },
      { term: "limitation", means: "a stated reason the result may not hold everywhere" },
    ],
    homework: {
      deed: "Project step 4: finish and share your one-page glider report",
      how: "1. Write a one-page report: question, prediction, method, results chart, conclusion with its caution, limits and next step. 2. Add a photo of the two gliders. 3. Write one résumé bullet and your four-sentence sixty-second story. 4. Save the report as a PDF in a folder with your table and photo. 5. Show it to one real person and ask for one comment.",
      link: "https://openvsp.org",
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
  {
    ask: "A polar lists three rows: 3°, C_L 0.50, C_D 0.012; 6°, C_L 0.85, C_D 0.020; 9°, C_L 1.10, C_D 0.040. Which angle gives the best lift-to-drag ratio?",
    replies: ["3°", "9°", "6°", "All three are equal"],
    right: 2,
    why: "L/D is 41.7, 42.5 and 27.5. The 6° row wins by a little. The 9° row has the most lift, but its drag has jumped.",
  },
  {
    ask: "A glider sits 600 m above the ground in still air and flies at its best L/D of 30. How far can it go before landing?",
    replies: ["18 km", "20 m", "180 m", "1.8 km"],
    right: 0,
    why: "Distance = height × L/D = 600 × 30 = 18,000 m. Each meter of height buys 30 meters of travel.",
  },
  {
    ask: "A plane's weight rises by 30%, with the same wing, C_L max and air. About how much does its stall speed rise?",
    replies: ["30%", "9%", "69%", "14%"],
    right: 3,
    why: "Stall speed goes with the square root of weight. √1.3 = 1.14, so about 14% higher. Using 30% forgets the square root.",
  },
  {
    ask: "An airliner cruises at Mach 0.85 with its wings swept back 35°. What Mach number does the flow across the wing feel? Use M·cos Λ.",
    replies: ["0.85", "0.70", "1.04", "0.43"],
    right: 1,
    why: "cos 35° = 0.819, and 0.85 × 0.819 = 0.70. Sweep lowers the effective Mach, which delays the drag rise.",
  },
  {
    ask: "A glider's drag polar has a parasite drag coefficient C_D0 = 0.015. At its best L/D point, what is its total drag coefficient?",
    replies: ["0.015", "0.0075", "0.0225", "0.030"],
    right: 3,
    why: "At best L/D the induced drag equals the parasite drag, so the total is twice C_D0: 0.030.",
  },
  {
    ask: "A jet shows 850 km/h over the ground with a 50 km/h headwind, where the speed of sound is 300 m/s. What is its Mach number?",
    replies: ["0.83", "0.79", "0.87", "0.74"],
    right: 0,
    why: "Airspeed = 850 + 50 = 900 km/h = 250 m/s. Mach = 250 ÷ 300 = 0.83. Using the ground speed alone gives 0.79.",
  },
  {
    ask: "A cyclist keeps the same CdA and rides 10% faster in still air. About how much more power does the air demand?",
    replies: ["10%", "33%", "21%", "100%"],
    right: 1,
    why: "Power goes with V³, and 1.1³ = 1.331: about 33% more. The 21% is the square, which is the drag force.",
  },
  {
    ask: "Two helmet designs each have four tunnel runs that scatter by about 0.010 m². Their means differ by only 0.002 m². What should you tell the client?",
    replies: [
      "Helmet B is clearly better",
      "Helmet A is clearly better",
      "The gap is far smaller than the scatter, so this test cannot tell them apart",
      "The gap proves the two helmets are exactly equal",
    ],
    right: 2,
    why: "A gap well inside the scatter is noise. Report it plainly and suggest more runs rather than claiming a winner.",
  },
  {
    ask: "A plane flies from a sea-level airfield to a hot, high strip. Compared with sea level, its stall speed (true airspeed) there is:",
    replies: [
      "Lower, since the air is lighter",
      "The same, since the wing is the same",
      "Slightly lower, since there is less drag",
      "Higher, since thin air makes less lift at a given speed",
    ],
    right: 3,
    why: "Lift goes with density. In thinner air the wing needs more speed to make the same lift, so the stall speed rises. Ice does the same by lowering C_L max.",
  },
  {
    ask: "In a paper-glider test, wing A is also heavier than wing B because of extra tape. Why does that spoil the test?",
    replies: [
      "It does not, since tape weighs very little",
      "It changes two things at once, so the cause of any difference is unclear",
      "It makes the glider unsafe to fly",
      "It cancels out when you average the flights",
    ],
    right: 1,
    why: "A fair test changes one thing only. With weight and shape both different, you cannot say which one caused the result.",
  },
];
