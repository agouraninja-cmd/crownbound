// OCE 303 — Marine Hydrodynamics & Propulsion. Professor Yusuf Tarhan, the Wing &
// Wave Room, in the Survey Hall. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'oce303-1',
    title: 'Resistance of a hull: friction and waves',
    minutes: 14,
    goals: [
      'Estimate the friction resistance of a hull from its speed, size and wetted area',
      'Use the Froude number to say where wave-making takes over',
      'Explain why a model is towed at a scaled speed, and what it tells you',
    ],
    steps: [
      {
        say: "Welcome to Marine Hydrodynamics. I grew up in a port city, so this is the class I wanted to take. Today: what slows a ship down.",
        board: {
          title: 'Resistance of a Hull',
          lines: [
            'Two big causes: friction and waves',
            'Friction: Reynolds number, then Cf',
            'Waves: the Froude number',
            'Models: tested small, scaled up',
          ],
        },
      },
      { say: "Tow a hull at steady speed and the water pushes back. That push is resistance R. At constant speed, the pull on the tow rope must equal it exactly." },
      { say: "Most of it comes from two causes. Friction from water sliding along the skin, and waves, which carry energy away from the ship." },
      { say: "Friction first. Water sticks to the hull, so a thin layer of slowed water, the boundary layer, drags along beside it. Shearing that layer costs force." },
      {
        say: "We predict it with a friction coefficient that depends on the Reynolds number. Copy this down.",
        board: {
          title: 'Friction resistance',
          lines: [
            'Re = V L / ν   (ν = 1.19e-6 m²/s, seawater about 15 C)',
            'Cf = 0.075 / (log10(Re) - 2)²     ITTC-1957 line',
            'Rf = ½ ρ S V² Cf',
            'S = wetted surface area, ρ = 1025 kg/m³ for seawater',
          ],
        },
      },
      {
        say: "Try a ship 100 m long, wetted area 2500 m², at 10 knots. That is 5.14 m/s. Re = 5.14 × 100 ÷ 1.19e-6 = 4.3e8.",
        board: {
          title: 'A 100 m ship at 10 knots',
          lines: [
            'Re = 4.3e8,   log10(Re) = 8.635',
            'Cf = 0.075 / (6.635)² = 0.075 / 44.0 = 0.0017',
            'Rf = ½ (1025)(2500)(5.14)²(0.0017)',
            'Rf = 57,500 N = 57.5 kN',
            'Power to overcome it: Rf × V = 57.5 × 5.14 = 296 kW',
          ],
        },
      },
      { say: "Force times speed is power. Engineers call this the effective power. The engine must supply more than this; lesson two shows why." },
      {
        check: {
          ask: 'The same ship doubles its speed. Friction resistance goes up by roughly:',
          replies: ['Twice, because speed doubled', 'A bit under four times', 'Eight times', 'It stays about the same'],
          right: 1,
          why: 'Rf has V² in it, so four times. But Cf falls a little as Re grows, so the real factor is slightly under four. Power, force times speed, rises by a bit over seven.',
        },
      },
      { say: "Now waves. A hull pushes water aside and creates a wave system, bow wave, stern wave, and a train of waves behind. That energy never comes back." },
      {
        say: "Waves are about gravity, so the number that matters is the Froude number. It compares speed with the speed a wave of the ship's length would travel.",
        board: {
          title: 'The Froude number',
          lines: [
            'Fn = V / sqrt(g L)      g = 9.81 m/s²',
            'Fn is a pure number: same Fn, same wave pattern',
            'Wave length made by the hull: λ = 2π V² / g',
            'At Fn = 0.4:  λ is about L, one wave per ship length',
            'Hull speed (ft, knots):  V = 1.34 sqrt(L)',
          ],
        },
      },
      { say: "At Fn about 0.4 the bow wave crest sits at the bow and the next crest at the stern. The hull sits in the trough between them, its middle sunk low." },
      { say: "Push past that and the stern sinks, the bow rises, and the hull climbs its own bow wave. Wave resistance climbs far faster than V squared: the hump." },
      {
        check: {
          ask: 'A sailboat has a waterline length of 36 feet. Its hull speed, 1.34 √L, is about:',
          replies: ['6 knots', '8 knots', '12 knots', '48 knots'],
          right: 1,
          why: 'The square root of 36 is 6, and 1.34 × 6 = 8.04 knots. That is Fn about 0.4. A long hull makes longer waves, so a long boat can go faster before the wave hump hits.',
        },
      },
      { say: "Come over to the wave tank. Dana has a model hull on the tow rig. Let's watch friction turn into waves as the carriage speeds up." },
      {
        lab: {
          title: 'Towing a model hull',
          at: 2,
          intro: 'Come over to the wave tank. Dana has a 4 meter model hull on the tow carriage, and the water is dead still.',
          steps: [
            { do: 'Tow slowly, Fn = 0.1', see: 'The model glides. A thin sheen of ripples, almost no waves. The force gauge reads a small, steady number. Almost all of it is skin friction.' },
            { do: 'Speed up to Fn = 0.25', see: 'A neat bow wave and a faint wave behind the stern. The gauge rises faster than before. Wave-making is now a real share of the total.' },
            {
              do: 'Run at Fn = 0.4',
              ask: 'Looking along the tank, what is the wave pattern?',
              replies: ['A crest at the bow and at the stern, a trough between', 'Flat water, no waves at all', 'Dozens of tiny waves, none large'],
              right: 0,
              why: 'At Fn 0.4 the wave the hull makes is about one hull length long, so the crests land at the bow and the stern. The model squats and the gauge climbs steeply.',
            },
            { do: 'Push to Fn = 0.55', see: 'The bow lifts and the hull seems to climb its own wave. The gauge reading jumps. Dana: "That is why we do not drive heavy ships past the hump."' },
            {
              do: 'Scale the speed to the ship',
              ask: 'The ship is 100 m, the model 4 m, a scale of 1:25. The ship does 12.5 m/s. What tow speed matches?',
              replies: ['0.5 m/s', '2.5 m/s', '12.5 m/s'],
              right: 1,
              why: 'Equal Fn means V scales with the square root of length. The square root of 25 is 5, so 12.5 ÷ 5 = 2.5 m/s. Check: 2.5 ÷ sqrt(9.81 × 4) = 0.40, the same Fn as the ship.',
            },
          ],
          record: 'In your own words: why does a model tank test have to match the Froude number, and not just the speed?',
          after: 'That is how every hull in the world is tried before steel is cut. A mistake costs a few hours in the tank, not a ship.',
        },
      },
      {
        say: "Here is the full recipe. Total coefficient is friction plus residual, and residual, mostly waves, scales with Fn. Friction scales with Re.",
        board: {
          title: 'From model to ship',
          lines: [
            'Same Fn: V_model = V_ship / sqrt(scale)',
            'Measure model total resistance, get CT',
            'Subtract the model friction CF (from the line) to get CR',
            'CR is the same for the ship at that Fn',
            'Ship CT = CR + CF(ship Re) + a small roughness allowance',
          ],
        },
      },
      {
        solve: {
          title: 'Where is the wave hump?',
          prompt: 'A 100 m ship travels at 12.5 m/s. What is its Froude number, `V / sqrt(g L)`, with g = 9.81 m/s²? Give a number to two decimals.',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'Compute g × L = 9.81 × 100 = 981.',
            'The square root of 981 is about 31.3. Then divide 12.5 by that.',
          ],
          solution: 'sqrt(9.81 × 100) = sqrt(981) = 31.32 m/s. Fn = 12.5 ÷ 31.32 = 0.399, about 0.40. That is right at the wave-making hump.',
          after: 'Fn 0.40: 24 knots. A ship that long loads its engine hard there, so designers look hard at the bow.',
        },
      },
      {
        solve: {
          title: 'Friction on a ferry hull',
          prompt: 'A hull has wetted area S = 2500 m² and moves at V = 5.14 m/s through seawater (ρ = 1025). Its friction coefficient is Cf = 0.0017. Find Rf = ½ ρ S V² Cf, in kilonewtons.',
          answer: 57.5,
          tolerance: 0.5,
          unit: 'kN',
          hints: [
            'Compute ½ × 1025 × 2500 = 1,281,250.',
            'Multiply by 5.14² = 26.42, then by 0.0017. Divide the newtons by 1000.',
          ],
          solution: '½ρS = 1,281,250. × V² (26.42) = 33.85 million. × 0.0017 = 57,545 N = 57.5 kN. That times 5.14 m/s is about 296 kW of effective power.',
          after: 'Fifty-seven and a half kilonewtons: about the weight of six tonnes hanging off the bow. That is what the engine fights.',
        },
      },
      { pause: 'Any questions so far? Friction versus waves is the idea the rest of the class hangs on.' },
      {
        note: {
          prompt: 'In your own words: what are the two main parts of a ship\'s resistance, and which number governs each?',
          example: 'Friction comes from water sliding on the skin and depends on Reynolds number. Waves carry energy away and depend on the Froude number.',
        },
      },
      { say: "Remember the two numbers. Reynolds tells you about friction, Froude tells you about waves. Next time: what turns that resistance into forward push." },
    ],
    recap: [
      'Resistance is mostly friction (Rf = ½ρSV²Cf, with Cf from the Reynolds number) plus waves.',
      'Fn = V / sqrt(gL). Wave resistance climbs steeply around Fn 0.4 to 0.5, the hull speed for a displacement hull.',
      'Models are towed at the same Froude number, V_model = V_ship / sqrt(scale), so the wave pattern matches.',
      'Effective power is resistance times speed: PE = R × V.',
    ],
    words: [
      { term: 'resistance', means: 'the force of the water pushing back on a hull moving at steady speed' },
      { term: 'boundary layer', means: 'the thin layer of water next to the hull that is slowed by friction' },
      { term: 'Reynolds number', means: 'V L / ν (ν the kinematic viscosity): the ratio that governs friction and whether flow is smooth or turbulent' },
      { term: 'Froude number', means: 'V / sqrt(g L): the ratio that governs wave-making; same Fn gives the same wave pattern' },
      { term: 'wetted surface', means: 'the area of hull under water; friction acts over all of it' },
      { term: 'effective power', means: 'resistance times speed: the power needed just to tow the hull' },
    ],
    homework: {
      deed: 'Compute the Froude number of three real boats you can look up',
      how: 'Find the waterline length and cruising speed of a rowing shell, a ferry and a cargo ship (a shipping company page lists length and service speed). Convert speed to m/s (1 knot = 0.5144 m/s), then compute Fn = V / sqrt(9.81 L). Which one is near 0.4? Which is far below?',
      link: 'https://www.sname.org',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'oce303-2',
    title: 'Propellers: thrust, torque and efficiency',
    minutes: 14,
    goals: [
      'Read a propeller\'s advance coefficient, thrust coefficient and torque coefficient',
      'Compute thrust and open-water efficiency from them',
      'Explain why larger, slower propellers are more efficient, and what cavitation does',
    ],
    steps: [
      {
        say: "The hull needs a push equal to its resistance. The propeller makes it. Today: how a spinning screw turns shaft power into thrust.",
        board: {
          title: 'Propellers',
          lines: [
            'A propeller is a spinning wing',
            'J, KT, KQ: the three coefficients',
            'Efficiency, and why bigger is better',
            'Wake, thrust deduction, cavitation',
          ],
        },
      },
      { say: "Think of Ibrahim's wing models. A propeller blade is a wing too. It meets the water at an angle and makes lift, and that lift points mostly forward." },
      { say: "Each blade sees two motions. The ship's forward speed through the water, called Va, the speed of advance, and the blade's own turning speed." },
      { say: "A blade slice at radius r turns at 2π n r, with n in revolutions per second. Put the two together and you get the angle the water hits it." },
      {
        say: "Engineers pack all of that into one dimensionless number, the advance coefficient J. Then thrust and torque get coefficients too.",
        board: {
          title: 'The three coefficients',
          lines: [
            'J  = Va / (n D)               D = propeller diameter',
            'KT = T / (ρ n² D⁴)            thrust coefficient',
            'KQ = Q / (ρ n² D⁵)            torque coefficient',
            'η0 = J KT / (2π KQ)           open-water efficiency',
            'n in rev/s, Q in N·m, T in N',
          ],
        },
      },
      { say: "Why dimensionless? A model propeller and the real one give nearly the same KT and KQ at the same J. One chart serves every size." },
      {
        check: {
          ask: 'A propeller turns at 3 rev/s, diameter 2 m, in water advancing at 3 m/s. J is:',
          replies: ['0.25', '0.50', '1.00', '2.00'],
          right: 1,
          why: 'J = Va / (n D) = 3 ÷ (3 × 2) = 0.5. It is how far the propeller advances per turn, as a fraction of its diameter.',
        },
      },
      {
        say: "Here are open-water numbers for one example propeller, typical in shape. Copy the row at J = 0.6; we use it all lesson.",
        board: {
          title: 'Open-water chart (one propeller)',
          lines: [
            'J      KT      KQ       η0',
            '0.2    0.34    0.040    0.27',
            '0.4    0.28    0.036    0.50',
            '0.6    0.20    0.030    0.64   <- best row',
            '0.8    0.12    0.025    0.61',
          ],
        },
      },
      {
        say: "As J rises the water already moves with the blade, so it works less. Thrust and torque fall. Efficiency peaks, then collapses.",
      },
      { say: "Let's see this on the demonstration table. I have a small propeller in a flow cell, with a thrust gauge and a torque meter." },
      {
        lab: {
          title: 'An open-water test',
          at: 0,
          intro: 'Come to the demonstration table. A model propeller is in a flow cell, with a thrust gauge and a torque meter.',
          steps: [
            { do: 'Hold rpm, flow at zero', see: 'The propeller spins in still water. Thrust is highest, torque is high, but efficiency is zero: it makes thrust, and goes nowhere.' },
            { do: 'Raise the flow speed a little', see: 'Thrust and torque both ease off. Now the machine delivers push and advance at once. Efficiency climbs from zero.' },
            {
              do: 'Read the chart row at J = 0.6',
              ask: 'KT = 0.20 and KQ = 0.030. What is η0 = J KT / (2π KQ)?',
              replies: ['0.64', '0.12', '1.00'],
              right: 0,
              why: '0.6 × 0.20 = 0.12. 2π × 0.030 = 0.1885. 0.12 ÷ 0.1885 = 0.64. About two-thirds of the shaft power turns into useful thrust power.',
            },
            { do: 'Keep raising the flow', see: 'Thrust drops toward zero near J about 1.05. Torque is still needed to spin the blades, so efficiency falls sharply. You have passed the best J.' },
          ],
          record: 'In your own words: why does efficiency start at zero, peak in the middle, and fall to zero again?',
          after: 'That curve is on every propeller drawing. Matching the propeller to the ship puts you on the high part of it.',
        },
      },
      {
        say: "Now put the numbers to work. n = 2 rev/s, D = 3 m, J = 0.6, seawater. Water advances at Va = 0.6 × 2 × 3 = 3.6 m/s.",
        board: {
          title: 'Thrust and torque at J = 0.6',
          lines: [
            'T = KT ρ n² D⁴ = 0.20 (1025)(2²)(3⁴) = 66,400 N',
            'Q = KQ ρ n² D⁵ = 0.030 (1025)(4)(243) = 29,900 N·m',
            'Power to shaft: PD = 2π n Q = 2π (2)(29,900) = 376 kW',
            'Thrust power: T × Va = 66.4 × 3.6 = 239 kW',
            '239 / 376 = 0.64 = η0   ✓',
          ],
        },
      },
      {
        say: "Why does bigger and slower win? Picture a disc throwing water back. For the same thrust, more water at a smaller speed change wastes less energy.",
        board: {
          title: 'Ideal efficiency (actuator disc)',
          lines: [
            'CT = T / (½ ρ A Va²)      A = π D² / 4',
            'ηi = 2 / (1 + sqrt(1 + CT))',
            'Here: CT = 1.41, ηi = 0.78',
            'Real η0 = 0.64: blade friction and swirl take the rest',
            'Bigger D means lower CT means higher ηi',
          ],
        },
      },
      {
        check: {
          ask: 'Two ships need the same thrust at the same speed. Which propeller is the more efficient?',
          replies: ['A small one spinning fast', 'A large one turning slowly', 'Efficiency does not depend on size', 'The one with the most blades'],
          right: 1,
          why: 'A larger disc handles the same thrust with a smaller speed change in the water, which wastes less energy. That is why big ships turn huge screws at roughly 60 to 120 rpm.',
        },
      },
      {
        say: "The propeller does not work in clean water. The hull drags a wake behind it, so water arrives slower than the ship. Wake fraction w: Va = V (1 - w).",
        board: {
          title: 'The hull changes the flow',
          lines: [
            'Va = Vs (1 - w)          wake fraction w, often 0.2 to 0.4',
            'Thrust must beat R plus the suction it makes on the hull:',
            'R = T (1 - t)            thrust deduction t, 0.1 to 0.2',
            'ηH = (1 - t) / (1 - w)   hull efficiency',
            'ηD = η0 × ηR × ηH        propulsive efficiency, ηR about 1',
          ],
        },
      },
      { say: "Take w = 0.25 and t = 0.15. Va = 3.6 means the ship does 4.8 m/s. Hull efficiency is 0.85 ÷ 0.75 = 1.13. Over one is allowed: it is a wake credit." },
      { say: "The chain: PE = R × Vs is tow power. PD = PE ÷ ηD reaches the propeller. The engine adds a few percent more for gearbox and bearings." },
      { say: "Last, cavitation. Pressure drops on a blade's back. At vapor pressure, bubbles form and collapse on the metal: pitting, noise, lost thrust." },
      { pause: 'Any questions so far? Wake, thrust deduction and cavitation each deserve a second look if they feel new.' },
      {
        solve: {
          title: 'Thrust of a ship propeller',
          prompt: 'A propeller has KT = 0.20, runs at n = 2 rev/s, D = 3 m, in seawater (ρ = 1025 kg/m³). Find the thrust T = KT ρ n² D⁴, in kilonewtons.',
          answer: 66.4,
          tolerance: 0.5,
          unit: 'kN',
          hints: [
            'n² = 4 and D⁴ = 81. Multiply 1025 × 4 × 81.',
            '1025 × 4 × 81 = 332,100. Multiply by 0.20, then divide by 1000.',
          ],
          solution: 'ρ n² D⁴ = 1025 × 4 × 81 = 332,100. × KT 0.20 = 66,420 N = 66.4 kN.',
          after: 'Sixty-six kilonewtons from one screw. Now the whole propulsion train.',
        },
      },
      {
        solve: {
          title: 'Propulsive efficiency',
          prompt: 'The same propeller has η0 = 0.64. The hull has w = 0.25 and t = 0.15, and ηR = 1.0. Find ηD = η0 × ηR × ηH, where ηH = (1 - t) / (1 - w). Two decimals.',
          answer: 0.725,
          tolerance: 0.01,
          hints: [
            'First ηH = 0.85 ÷ 0.75 = 1.133.',
            'Now multiply 0.64 × 1.0 × 1.133.',
          ],
          solution: 'ηH = 0.85 / 0.75 = 1.133. ηD = 0.64 × 1.0 × 1.133 = 0.725, so 0.72 or 0.73 (with η0 unrounded, 0.637, it is 0.72). The ship gets about 72 percent of shaft power back as tow power.',
          after: 'Check: R = T(1 - t) = 66.4 × 0.85 = 56.5 kN; × 4.8 m/s = 271 kW tow power. 271 ÷ 376 kW at the shaft = 0.72.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do J, KT and KQ let one chart serve every propeller size?',
          example: 'They remove units, so a model and a full-size propeller at the same J have the same KT and KQ, and I can read thrust and torque for any size.',
        },
      },
      { say: "So the resistance from lesson one sets the thrust. The propeller, the wake and the hull set how much shaft power that costs." },
    ],
    recap: [
      'J = Va/(nD); thrust T = KT ρ n² D⁴; torque Q = KQ ρ n² D⁵; open-water efficiency η0 = J KT / (2π KQ).',
      'Efficiency is zero at J = 0, peaks in the middle, and falls to zero where thrust vanishes. Pick the propeller to sit near the peak.',
      'A larger, slower propeller is more efficient because it accelerates more water by less.',
      'The wake (w), thrust deduction (t) and cavitation change what the hull sees; ηD = η0 ηR ηH.',
    ],
    words: [
      { term: 'advance coefficient', means: 'J = Va / (n D): how far the propeller advances per turn, relative to its diameter' },
      { term: 'thrust coefficient', means: 'KT = T / (ρ n² D⁴), the dimensionless thrust' },
      { term: 'torque coefficient', means: 'KQ = Q / (ρ n² D⁵), the dimensionless torque' },
      { term: 'open-water efficiency', means: 'η0 = J KT / (2π KQ): thrust power over shaft power for a propeller in clean water' },
      { term: 'wake fraction', means: 'w: how much the hull slows the water arriving at the propeller, Va = Vs(1 - w)' },
      { term: 'thrust deduction', means: 't: the share of thrust lost to the suction the propeller creates on the hull' },
      { term: 'cavitation', means: 'vapor bubbles that form where blade pressure drops to vapor pressure, then collapse and damage the blade' },
    ],
    homework: {
      deed: 'Read an open-water chart and find the best J for a propeller',
      how: 'Search for a "Wageningen B-series open-water diagram" (or any propeller KT-KQ-J chart). Choose one curve set and read KT, KQ and J at five points. Compute η0 = J KT / (2π KQ) for each. Which J gives the peak? Write one sentence on how far the peak is from J = 0 and from thrust = 0.',
      link: 'https://www.sname.org',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'oce303-3',
    title: 'Ship motions and seakeeping',
    minutes: 14,
    goals: [
      'Name the six motions of a ship and say what drives each',
      'Compute a natural roll period and a wave encounter period',
      'Explain resonance, and why a stiff ship can ride harder than a soft one',
    ],
    steps: [
      {
        say: "A ship in calm water is a problem of resistance. A ship at sea is a problem of motion. Today we cover how it moves, and why that matters.",
        board: {
          title: 'Ship Motions and Seakeeping',
          lines: [
            'Six degrees of freedom',
            'Natural periods: roll and heave',
            'Encounter frequency and resonance',
            'RAOs, and what crews feel',
          ],
        },
      },
      {
        say: "A rigid ship has six ways to move. Three are translations, three are rotations. Memorize these, the whole field uses the names.",
        board: {
          title: 'Six degrees of freedom',
          lines: [
            'Surge: forward and back        Roll: about the long axis',
            'Sway: side to side             Pitch: bow up, bow down',
            'Heave: up and down             Yaw: turning about vertical',
            'Roll, pitch and heave are restored by buoyancy',
            'Surge, sway and yaw have no restoring force',
          ],
        },
      },
      { say: "Restoring forces matter. Push a ship down and extra buoyancy pushes it back up. Tilt it and the righting moment from OCE 301 swings it back." },
      { say: "Anything with a restoring force and some mass oscillates. It has a natural period, like a pendulum or a spring. Ships have one per motion." },
      {
        say: "For roll, the stiffness is the metacentric height GM. A larger GM means a stronger restoring moment and a quicker roll.",
        board: {
          title: 'Natural roll period',
          lines: [
            'Tφ = 2π k / sqrt(g GM)',
            'k = radius of gyration, about 0.35 to 0.45 of beam B',
            'Take k = 0.4 B',
            'B = 20 m, GM = 1.5 m:  k = 8 m',
            'Tφ = 2π (8) / sqrt(9.81 × 1.5) = 50.3 / 3.84 = 13.1 s',
          ],
        },
      },
      { say: "Notice the trade. High GM is safe but gives a short, jerky roll. Low GM rolls slowly and gently, with less safety margin. Designers balance both." },
      {
        check: {
          ask: 'A crew moves cargo down into the hold, lowering the center of gravity. The roll period:',
          replies: ['Gets longer', 'Gets shorter', 'Stays exactly the same', 'Becomes zero'],
          right: 1,
          why: 'Lowering KG raises GM. The restoring moment is bigger, so the ship rolls faster: Tφ ∝ 1 / sqrt(GM). Safer, but harsher on the people aboard.',
        },
      },
      { say: "Now the waves. In deep water a wave of period T has length λ = g T² / 2π, about 1.56 T² meters. An 8 second wave is about 100 m long." },
      {
        say: "A moving ship does not feel the wave's period. It feels how often crests pass it, the encounter period. Heading matters.",
        board: {
          title: 'Encounter frequency',
          lines: [
            'ω = 2π / T          wave frequency (rad/s)',
            'Head seas (waves on the bow):',
            '   ωe = ω + ω² V / g',
            'Following seas (waves from astern):',
            '   ωe = ω - ω² V / g      Te = 2π / ωe',
          ],
        },
      },
      { say: "Run into the waves and you meet crests more often, so the encounter period is shorter. Run with them and it is longer. Same sea, different ride." },
      {
        say: "Worked case: T = 8 s, ship at 10 m/s, head seas. ω = 0.785. ωe = 0.785 + 0.785² × 10 ÷ 9.81 = 1.413 rad/s, so Te = 4.4 s.",
      },
      { say: "Now the danger word: resonance. Push a swing at its natural period and it goes higher and higher. If Te matches the roll period, the ship rolls hard." },
      {
        check: {
          ask: 'A ship has a roll period of 13 s. For the worst rolling, the encounter period should be near:',
          replies: ['2 s', '6 s', '13 s', '40 s'],
          right: 2,
          why: 'Resonance happens when the forcing period equals the natural period. 13 s is the roll period. The captain changes course or speed to move Te away from it.',
        },
      },
      { say: "A related danger is parametric roll. Waves about a ship length long change the waterline as they pass, and with it GM." },
      { say: "In head or following seas, if the encounter period is near half the roll period, that pumping can build a big roll." },
      { say: "Come to the wave tank. Dana has a floating model with its roll period marked. We will sweep the waves through it." },
      {
        lab: {
          title: 'Sweeping waves through a model',
          at: 2,
          intro: 'Come to the wave tank. A model hull floats at one end, a paddle at the other. Dana will change the wave period.',
          steps: [
            { do: 'Make very short waves', see: 'The waves are much shorter than the hull. The hull barely moves; the ripples average out along its length. Little heave, little pitch, little roll.' },
            {
              do: 'Make very long, gentle waves',
              ask: 'When the waves are much longer than the model, how does it move?',
              replies: ['It follows the surface up and down like a cork', 'It stays still', 'It rolls over'],
              right: 0,
              why: 'In waves much longer than the hull, it simply rides the surface, so its heave is about equal to the wave height. The response ratio tends to one.',
            },
            { do: 'Turn it side-on, set the waves to its roll period', see: 'The roll grows with each wave: 2 degrees, 5, 9, 14. The crest-to-crest rhythm matches the model\'s own swing. The tank wall marks show it is resonating.' },
            {
              do: 'Dana lowers the ballast and repeats',
              ask: 'Lower ballast means higher GM. What happens to the roll period and the resonance?',
              replies: ['The period gets shorter and the resonance moves to shorter waves', 'The period gets longer', 'Nothing changes'],
              right: 0,
              why: 'Higher GM gives Tφ shorter. The resonance peak slides to shorter-period waves. The model is stiffer, and it is now out of step with the long waves it was rolling in.',
            },
          ],
          record: 'In your own words: how would you move a ship out of resonance in a real storm?',
          after: 'That is a response curve, built by hand. Engineers draw it for every hull, and call it the RAO.',
        },
      },
      {
        say: "The curve you just saw is the Response Amplitude Operator, or RAO: the ratio of the ship's motion to the wave's height, at each wave frequency.",
        board: {
          title: 'The RAO',
          lines: [
            'RAO(ω) = motion amplitude / wave amplitude',
            'Short waves: RAO near 0. Long waves: heave RAO near 1.',
            'Peak near the natural frequency (resonance)',
            'Response spectrum = RAO² × wave spectrum',
            'Significant peak-to-trough = 4 sqrt(m0), m0 = area under it',
          ],
        },
      },
      { say: "Pitch and heave are worst in head seas when the wave length is near the ship length. That is why captains slow down or change heading." },
      { say: "Seakeeping limits protect people and cargo: seasickness, bow slamming, water on deck, the propeller leaving the water." },
      { pause: 'Any questions so far? The sign in the encounter formula is the most common slip.' },
      {
        explain: {
          ask: 'Explain in your own words why a ship can roll hard in a gentle sea, and what a captain can do about it.',
          look: ['period', 'resonance', 'natural', 'encounter', 'course', 'speed'],
          model: 'If the period at which waves meet the ship matches its natural roll period, each wave adds to the last, so the roll builds. The captain changes course or speed to shift the encounter period away from it.',
        },
      },
      {
        solve: {
          title: 'Natural roll period',
          prompt: 'A ship has beam B = 20 m, GM = 1.5 m, and radius of gyration k = 0.4 B. Find the roll period Tφ = 2π k / sqrt(g GM), with g = 9.81, in seconds.',
          answer: 13.1,
          tolerance: 0.2,
          unit: 's',
          hints: [
            'k = 0.4 × 20 = 8 m. g × GM = 9.81 × 1.5 = 14.7.',
            'sqrt(14.7) = 3.84. Then 2π × 8 = 50.3, divided by 3.84.',
          ],
          solution: 'k = 8 m. 2π k = 50.27. sqrt(9.81 × 1.5) = sqrt(14.715) = 3.836. Tφ = 50.27 ÷ 3.836 = 13.1 s.',
          after: '13 seconds: a slow, comfortable roll, and a number a captain watches against the sea state.',
        },
      },
      {
        solve: {
          title: 'Encounter period in head seas',
          prompt: 'Waves have period T = 8 s. A ship steams head into them at V = 10 m/s. Use `ωe = ω + ω² V / g`, with ω = 2π/T and g = 9.81. Find the encounter period Te in seconds.',
          answer: 4.44,
          tolerance: 0.1,
          unit: 's',
          hints: [
            'ω = 2π / 8 = 0.785 rad/s. ω² V / g = 0.617 × 10 / 9.81 = 0.628.',
            'ωe = 0.785 + 0.628 = 1.413. Te = 2π / 1.413.',
          ],
          solution: 'ω = 0.7854. ω²V/g = 0.6169 × 10 ÷ 9.81 = 0.629. ωe = 1.414 rad/s. Te = 2π ÷ 1.414 = 4.44 s. The wave period was 8 s, but the ship feels 4.4 s.',
          after: 'A bit over half. The ship runs into the crests, so they arrive sooner, and every motion is judged at the encounter period.',
        },
      },
      { say: "Next time we put resistance, propulsion and motions together and design a small boat, and an underwater vehicle." },
    ],
    recap: [
      'A ship has six motions: surge, sway, heave, roll, pitch and yaw. Heave, roll and pitch have restoring forces and natural periods.',
      'Roll period Tφ = 2πk / sqrt(g GM): a bigger GM makes a quicker, harsher roll.',
      'The ship feels the encounter period, not the wave period. Head seas shorten it; following seas lengthen it.',
      'Resonance (Te near the natural period) gives big motions. The RAO shows the response at each wave frequency.',
    ],
    words: [
      { term: 'heave', means: 'up and down motion of the whole ship' },
      { term: 'roll', means: 'rotation about the ship\'s long axis, side to side' },
      { term: 'pitch', means: 'rotation bow up, bow down' },
      { term: 'encounter period', means: 'the time between crests passing a moving ship' },
      { term: 'resonance', means: 'large response when the forcing period matches the natural period' },
      { term: 'RAO', means: 'response amplitude operator: ratio of ship motion to wave height at each frequency' },
      { term: 'seakeeping', means: 'how well a vessel behaves in waves for crew, cargo and equipment' },
    ],
    homework: {
      deed: 'Time a real roll or bob and compare it with theory',
      how: 'Float a plastic container with a weight in a bathtub or bucket. Tap it so it rolls, count 10 full rolls with a phone timer, divide by 10 for the period. Move the weight lower and repeat. Write which period is shorter, and say why in terms of GM.',
      link: 'https://www.sname.org',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'oce303-4',
    title: 'Designing a boat or underwater vehicle',
    minutes: 14,
    goals: [
      'Follow the design spiral from a mission to a first sized vessel',
      'Estimate the power and endurance of a small underwater vehicle',
      'Say what changes between a surface boat and a submerged one',
    ],
    steps: [
      {
        say: "Now we put it together. A boat is never designed in one pass. You guess, size, check, and come around again. That loop is called the design spiral.",
        board: {
          title: 'Designing a Vessel',
          lines: [
            'Start from the mission',
            'Size it by weight and buoyancy',
            'Resistance, then propulsion',
            'Stability, seakeeping, and around again',
          ],
        },
      },
      { say: "Start with what it must do. How far, how fast, carrying what, in what water? A good mission fits on one line, and every number in it matters." },
      {
        say: "Then follow the spiral. Each step feeds the next, and the last sends you back to the first. Copy it down.",
        board: {
          title: 'The design spiral',
          lines: [
            '1 Mission: payload, speed, range, conditions',
            '2 Weight and volume: Archimedes sets the size',
            '3 Hull form and resistance (lesson 1)',
            '4 Propeller, power, energy (lesson 2)',
            '5 Stability and motions (OCE 301 and lesson 3), then repeat',
          ],
        },
      },
      { say: "Step two is old Archimedes. The vessel's weight must equal the weight of the water it displaces. Weight sets the volume; volume sets the size." },
      {
        say: "Speed is the next big decision, because it sets the hull type. The Froude number tells you which regime you are in.",
        board: {
          title: 'Hull type by Froude number (Fn on length)',
          lines: [
            'Fn below 0.4:   displacement hull, long and slender',
            'Fn 0.4 to 1.0:  semi-displacement, the hump zone',
            'Fn above 1.0:   planing, the hull rides on the water',
            'Planing needs lots of power per tonne',
            'Cube law: doubling speed needs about 8 times the power',
          ],
        },
      },
      { say: "Where does the cube law come from? Resistance goes about as V², and power is force times speed, so power goes as V³. Near the wave hump it is worse." },
      {
        check: {
          ask: 'A small displacement boat wants to go 20 percent faster without the engine growing much. Which helps most?',
          replies: ['Make the hull longer and finer', 'Add a heavier engine', 'Paint it a lighter color', 'Make the hull shorter and wider'],
          right: 0,
          why: 'A longer hull has more speed to use before the wave hump at Fn 0.4, and a finer hull makes smaller waves. A shorter, wider hull does the opposite.',
        },
      },
      { say: "Now an underwater vehicle, an AUV. Deep down it makes no surface waves, so wave resistance drops out. Friction and form drag remain." },
      {
        say: "For a smooth, streamlined body we write drag with a drag coefficient on the frontal area A. A length-to-diameter ratio of about 4 to 8 keeps drag low.",
        board: {
          title: 'AUV power and endurance',
          lines: [
            'D = ½ ρ Cd A V²        Cd about 0.25 on frontal area',
            'Pthrust = D × V',
            'Pelectric = Pthrust / ηo      motor, shaft, propeller',
            'Ptotal = Pelectric + Photel   (computers, sensors)',
            'Endurance = battery energy / Ptotal',
          ],
        },
      },
      {
        say: "Take a 0.2 m diameter, 1.5 m long vehicle. A = π (0.1)², about 0.03 m². V = 1.5 m/s, ηo = 0.5, hotel load 15 W, battery 1000 Wh.",
        board: {
          title: 'AUV at 1.5 m/s',
          lines: [
            'D = ½ (1025)(0.25)(0.03)(1.5²) = 8.6 N',
            'Pthrust = 8.6 × 1.5 = 13.0 W',
            'Pelectric = 13.0 / 0.5 = 25.9 W',
            'Ptotal = 25.9 + 15 = 40.9 W',
            'Endurance = 1000 / 40.9 = 24.4 hours',
          ],
        },
      },
      { say: "Now speed up to 3 m/s. Drag is four times and power eight times: 208 W electric. Add 15 W of hotel and you have 223 W. Endurance falls to 4.5 hours." },
      { say: "Slower is not always better: the hotel load burns while you creep. Best range comes where propulsion power is half the hotel power: here about 1 m/s." },
      {
        check: {
          ask: 'An AUV must cover the longest possible distance on one battery. Compared with a very slow crawl, the best speed is:',
          replies: ['As slow as possible', 'Fast enough that propulsion power is about half the hotel load', 'The top speed', 'It makes no difference'],
          right: 1,
          why: 'Energy per meter is power divided by speed. Crawling spends hotel energy for almost no distance. Going fast spends propulsion energy per meter as V squared. The best speed sits between.',
        },
      },
      { say: "Back at the room, the demonstration table has an AUV hull on a stand. Let's work out the weight, because a submarine must be nearly neutral." },
      {
        lab: {
          title: 'Trimming a vehicle to neutral buoyancy',
          at: 0,
          intro: 'Come to the demonstration table. A model AUV hull sits in a small tank, with trim weights beside it.',
          steps: [
            { do: 'Release it with no ballast', see: 'The hull floats up and breaks the surface. Its weight is less than the water it displaces: buoyant, as the model\'s foam makes it.' },
            { do: 'Clip on trim weights one at a time', see: 'It rises more slowly, stops, hangs level in mid-water. It stays neither up nor down. At neutral buoyancy, weight equals displaced water.' },
            {
              do: 'Push the nose down and let go',
              ask: 'The hull slowly levels itself. What is helping it?',
              replies: ['Its center of gravity is below its center of buoyancy', 'Magnets in the tank floor', 'The water current'],
              right: 0,
              why: 'With G below B the hull has a righting moment, as in OCE 301. A submerged vehicle gets its stability this way, and gains it by putting weight low.',
            },
            { do: 'Run the propeller at half speed', see: 'The hull moves steadily and stays level. Dana: "Neutral buoyancy means the thruster never has to carry weight, only fight drag."' },
          ],
          record: 'In your own words: why does a submerged vehicle need its weight below its buoyancy center, and a surface ship needs GM?',
          after: 'A neutral vehicle spends its battery only on pushing, not holding itself up. That is what the careful weighing buys.',
        },
      },
      { pause: 'Any questions so far? This is the place to push on any step of the spiral.' },
      {
        solve: {
          title: 'Trim the AUV',
          prompt: 'An AUV hull is a cylinder 0.20 m in diameter and 1.5 m long (ignore the ends). It has a mass of 44 kg and sits in seawater (1025 kg/m³). How many kilograms of ballast make it neutrally buoyant?',
          answer: 4.3,
          tolerance: 0.1,
          unit: 'kg',
          hints: [
            'Volume = π r² L = π (0.1)² (1.5) = 0.0471 m³.',
            'Displaced mass = 1025 × 0.0471 = 48.3 kg. Subtract the vehicle\'s 44 kg.',
          ],
          solution: 'V = π (0.1)² (1.5) = 0.04712 m³. Displaced seawater = 1025 × 0.04712 = 48.3 kg. Ballast = 48.3 - 44 = 4.3 kg to be neutral.',
          after: 'Four and a third kilograms. Real teams do this weighing on the dock before every dive.',
        },
      },
      {
        solve: {
          title: 'How long will it run?',
          prompt: 'An AUV has Cd = 0.25, A = 0.03 m², ηo = 0.5, a hotel load of 15 W and a 1000 Wh battery. At V = 1.5 m/s in seawater, how many hours can it run? Use D = ½ρCdA V², P = DV/ηo + hotel.',
          answer: 24.4,
          tolerance: 0.3,
          unit: 'hours',
          hints: [
            'D = 0.5 × 1025 × 0.25 × 0.03 × 2.25 = 8.65 N. Thrust power = D × 1.5.',
            'Electric = 13.0 / 0.5 = 25.9 W. Add 15 W hotel = 40.9 W. Then 1000 ÷ 40.9.',
          ],
          solution: 'D = 8.65 N. Thrust power = 12.97 W. Electric = 25.9 W. Total = 40.9 W. Endurance = 1000 Wh ÷ 40.9 W = 24.4 hours.',
          after: 'A full day. Now you know where each watt goes, and which speed wastes the most of them.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does the design spiral go from a mission to a sized vessel, and why does it loop?',
          example: 'Mission sets size by weight and buoyancy, then resistance and power, then stability and motions. Each answer changes the earlier ones, so I go around again.',
        },
      },
      { say: "You now have the whole kit: friction and waves, propellers, motions, and the loop that ties them. Real naval architects spend careers refining it." },
    ],
    recap: [
      'Design runs on a spiral: mission, weight and volume, resistance, propulsion, stability and motions, then around again.',
      'Froude number picks the hull type; displacement below 0.4, planing above about 1.0. Power rises roughly with V cubed.',
      'A submerged vehicle has no wave drag: D = ½ρCdAV², power = DV/ηo plus hotel load, and endurance = energy / power.',
      'Best range comes where propulsion power is about half the hotel load, not at the slowest speed.',
    ],
    words: [
      { term: 'design spiral', means: 'the repeating loop of design steps, each refining the last' },
      { term: 'displacement', means: 'the weight of water a floating or submerged vessel pushes aside, equal to its own weight' },
      { term: 'planing hull', means: 'a hull that rises and skims on the water at high speed (Fn above about 1)' },
      { term: 'AUV', means: 'autonomous underwater vehicle, a robot submarine with no crew or cable' },
      { term: 'neutral buoyancy', means: 'weight equals displaced water, so the vehicle neither rises nor sinks' },
      { term: 'hotel load', means: 'the power a vessel\'s computers and sensors use apart from propulsion' },
      { term: 'endurance', means: 'how long a vessel can run on its energy supply' },
    ],
    homework: {
      deed: 'Size a small vehicle with a one-page design sheet',
      how: 'Pick a mission, such as a 3 m rowing skiff or a small ROV. Write the mission in one line. Estimate weight and the water volume it must displace (fresh water 1000 kg/m³). Compute hull Froude number at your design speed. List one thing that would change if you doubled the speed.',
      link: 'https://www.sname.org',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'oce303-5',
    title: 'Practice: from a model test to a ship prediction',
    minutes: 14,
    goals: [
      'Turn a measured model resistance into a full-size resistance, step by step',
      'Use the right water, the right area and the right speed at each scale',
      'Catch the classic mistake of scaling the whole resistance by the cube of the scale',
    ],
    steps: [
      {
        say: "Welcome to unit two, Practice. Same tools as unit one, harder cases, and you doing more of the work. Today: a full model-to-ship prediction.",
        board: {
          title: 'Unit 2 · Practice',
          lines: [
            '5  Model test to ship resistance',
            '6  Matching a propeller to a hull',
            '7  Motions: following seas, model to ship',
            '8  Power, fuel and a check on your numbers',
          ],
        },
      },
      { say: "Lesson one gave you the recipe. Today we run it on real-looking numbers, the way a towing tank engineer does at the end of a test day." },
      {
        say: "Here is the case. Copy it down. Every number on this board gets used.",
        board: {
          title: 'The case',
          lines: [
            'Ship: L = 120 m, S = 3000 m², 14 knots = 7.2 m/s, seawater',
            'Model: scale 1:30, in fresh water (ρ 1000, ν 1.14e-6)',
            'Model L = 4 m, S = 3000 / 30² = 3.33 m²',
            'Model speed = 7.2 / sqrt(30) = 1.31 m/s (same Fn)',
            'Measured model resistance RTm = 20.0 N',
          ],
        },
      },
      { say: "Notice the area. Lengths scale by 30, so areas scale by 30 squared, 900. A wrong area is the first mistake people make, and it hides well." },
      { say: "Step one: the model's total coefficient. CTm = RTm ÷ (½ ρ S V²), with fresh water, because that is what the tank holds." },
      {
        say: "Step two, the model's friction from the ITTC line. Step three, subtract to get the residual. Watch the worked numbers.",
        board: {
          title: 'Model side',
          lines: [
            'CTm = 20.0 / (½ × 1000 × 3.333 × 1.3145²) = 0.00694',
            'Rem = 1.31 × 4 / 1.14e-6 = 4.6e6',
            'CFm = 0.075 / (6.664 - 2)² = 0.00345',
            'CR = 0.00694 - 0.00345 = 0.00350',
          ],
        },
      },
      {
        check: {
          ask: 'The residual coefficient CR found on the model is used for the ship because both run at the same:',
          replies: ['Reynolds number', 'Froude number', 'Water density', 'Wetted area'],
          right: 1,
          why: 'CR is mostly wave-making, and waves are governed by Fn. The model was towed at the same Fn as the ship, so its CR carries straight over.',
        },
      },
      {
        say: "Now the ship side. New Reynolds number, seawater viscosity, its own friction line value, and a small roughness allowance, CA.",
        board: {
          title: 'Ship side',
          lines: [
            'Res = 7.2 × 120 / 1.19e-6 = 7.3e8',
            'CFs = 0.075 / (8.861 - 2)² = 0.00159',
            'CT = CR + CFs + CA = 0.00350 + 0.00159 + 0.0002',
            'CT = 0.00529',
            'RT = CT × ½ × 1025 × 3000 × 7.2²',
          ],
        },
      },
      { say: "The ship's friction coefficient is less than half the model's. At a huge Reynolds number the boundary layer is thinner in proportion." },
      { say: "That gap between model and ship friction is the whole reason for this method." },
      { say: "Your turn. Work the model side first, then the ship. Paper and a calculator; write each line so you can find a slip later." },
      {
        solve: {
          title: 'The model total coefficient',
          prompt: 'A 1:30 model has wetted area 3.333 m² and is towed at 1.3145 m/s in fresh water (ρ = 1000 kg/m³). The gauge reads 20.0 N. Find CTm = RTm / (½ ρ S V²). Give your answer times 1000 (so 0.005 would be 5).',
          answer: 6.94,
          tolerance: 0.06,
          hints: [
            '½ × 1000 × 3.333 = 1666.5. And 1.3145² = 1.728.',
            '1666.5 × 1.728 = 2880. Then 20.0 ÷ 2880, and multiply by 1000.',
          ],
          solution: '½ρSV² = 0.5 × 1000 × 3.333 × 1.3145² = 1666.5 × 1.728 = 2880 N. CTm = 20.0 ÷ 2880 = 0.00694, which is 6.94 × 10⁻³. Keep the unrounded speed: rounding 1.3145 to 1.31 moves the answer by almost 1 percent.',
          after: 'Good. A tank engineer writes that number in the test log before anything else.',
        },
      },
      {
        solve: {
          title: 'The ship resistance',
          prompt: 'From the model, CR = 0.00350. The ship has CFs = 0.00159 and CA = 0.0002. It is 3000 m² wetted, at 7.2 m/s in seawater (ρ = 1025). Find RT = (CR + CFs + CA) × ½ ρ S V², in kilonewtons.',
          answer: 422,
          tolerance: 3,
          unit: 'kN',
          hints: [
            'CT = 0.00350 + 0.00159 + 0.0002 = 0.00529.',
            '½ × 1025 × 3000 × 7.2² = 79,700,000 N. Multiply by 0.00529 and divide by 1000.',
          ],
          solution: 'CT = 0.00529. ½ρSV² = 0.5 × 1025 × 3000 × 51.84 = 79.70 MN. RT = 0.00529 × 79.70 MN = 421,600 N, about 422 kN. Effective power PE = 422 × 7.2 = 3040 kW.',
          after: 'About 422 kilonewtons and 3 megawatts of tow power. Hold on to that 3040 kW; lesson eight turns it into fuel.',
        },
      },
      { say: "Now the trap. Someone in a hurry says: forces scale with the cube of the scale. 20 N × 30³ × 1.025 for salt water is 554 kN. That is 31 percent high." },
      {
        check: {
          ask: 'Why does scaling the whole model resistance by the cube of the scale overpredict the ship?',
          replies: [
            'The model friction coefficient is much higher than the ship\'s, and it gets scaled up too',
            'Seawater is lighter than fresh water',
            'The model was towed too fast',
            'Wave resistance does not scale at all',
          ],
          right: 0,
          why: 'Cube scaling is right for the wave part only. Friction follows Reynolds number, and the model\'s Cf (0.00345) is over twice the ship\'s (0.00159). Scale it whole and you carry the extra friction along.',
        },
      },
      { say: "Come over to the wave tank. Dana has the 1:30 model on the carriage. You will log a run and catch a bad reading before it reaches the report." },
      {
        lab: {
          title: 'Logging a resistance run',
          at: 2,
          intro: 'Come to the wave tank. The 1:30 model is rigged and the water has settled for ten minutes. Dana hands you the run sheet.',
          steps: [
            { do: 'Check the water temperature', see: 'The probe reads 15.2 C. Dana writes it on the sheet: viscosity changes with temperature, so the friction line depends on it.' },
            { do: 'Run the carriage at 1.31 m/s', see: 'The model settles after a few meters. The gauge trace wobbles, then holds steady around 20 N for the middle of the run. You average only that steady stretch.' },
            {
              do: 'Run again right away',
              ask: 'The second run reads 21.4 N, 7 percent higher. The water is still rippling from run one. What do you do?',
              replies: ['Wait for the tank to settle and repeat', 'Average the two and move on', 'Keep the higher one, to be safe'],
              right: 0,
              why: 'Leftover waves change the model\'s resistance. Tanks wait between runs for the water to calm. A reading taken in disturbed water is thrown out, not averaged in.',
            },
            { do: 'Wait ten minutes, run again', see: 'The third run reads 20.1 N. It agrees with the first within half a percent. Dana nods: "Repeat runs that agree are what make a number trustworthy."' },
          ],
          record: 'In your own words: what made the second reading untrustworthy, and how did you prove the first one?',
          after: 'Temperature, steady stretch, settled water, a repeat run. Every professional tank log records those four things.',
        },
      },
      { pause: 'Any questions so far? This is the moment to ask about any line of the prediction.' },
      {
        note: {
          prompt: 'Write the model-to-ship recipe in your own words as a numbered list, and mark the step where people most often go wrong.',
          example: '1 CTm from the gauge. 2 CFm from the ITTC line. 3 CR = CTm - CFm. 4 CFs at ship Re. 5 CT = CR + CFs + CA. Watch the area: it scales by the square.',
        },
      },
      { say: "Next lesson: you have the resistance. Now pick a propeller that can deliver it, at a sensible rpm." },
    ],
    recap: [
      'Model CT from the gauge, minus model CF from the ITTC line, gives CR. CR carries to the ship at the same Froude number.',
      'Ship CT = CR + CF at the ship\'s Reynolds number + a roughness allowance CA. Use fresh water for the model, seawater for the ship.',
      'Areas scale by the scale squared, speeds by its square root.',
      'Scaling the whole model resistance by the cube of the scale overpredicts, because model friction is too high.',
    ],
    words: [
      { term: 'residual resistance coefficient', means: 'CR: what is left of the model\'s total coefficient after friction is taken off, mostly wave-making' },
      { term: 'correlation allowance', means: 'CA: a small added coefficient for hull roughness and other full-scale effects' },
      { term: 'towing tank', means: 'a long basin where models are towed by a carriage to measure resistance' },
      { term: 'repeat run', means: 'a second test at the same condition, used to show that a reading can be trusted' },
    ],
    homework: {
      deed: 'Build a model-to-ship resistance sheet in a spreadsheet',
      how: 'Open a free spreadsheet (Google Sheets or LibreOffice Calc). Make one column of inputs (lengths, scale, speeds, ρ and ν for fresh and salt water, RTm) and one column of results (CTm, Rem, CFm, CR, Res, CFs, CT, RT, PE). Use the formulas from this lesson. Enter today\'s case and check you get about 422 kN. Then change the scale to 1:25 and see which numbers move. Save the file.',
      link: 'https://ittc.info',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'oce303-6',
    title: 'Practice: matching a propeller to a hull',
    minutes: 13,
    goals: [
      'Find a propeller\'s operating point from the thrust it must give',
      'Work out the rpm and shaft power from the open-water chart',
      'Catch the unit slips that wreck propeller numbers',
    ],
    steps: [
      {
        say: "Last time you found the resistance. Today the other half: which operating point on the propeller chart gives that thrust, and at what rpm?",
        board: {
          title: 'Matching a propeller',
          lines: [
            'Known: thrust needed T, speed of advance Va, diameter D',
            'Unknown: rpm. So n cannot be in our first number',
            'Trick: KT / J² has no n in it',
            'Find J on the chart, then n = Va / (J D)',
          ],
        },
      },
      { say: "Why the trick? KT has n² on the bottom, and so does J². Divide one by the other and n cancels. What is left you know already." },
      {
        say: "Copy the formula and the chart column we add today. The chart is lesson two's propeller.",
        board: {
          title: 'KT / J² = T / (ρ D² Va²)',
          lines: [
            'J      KT      KT/J²     η0',
            '0.4    0.28    1.75      0.50',
            '0.6    0.20    0.556     0.64',
            '0.8    0.12    0.188     0.61',
            'Compute T / (ρ D² Va²), find the matching row',
          ],
        },
      },
      {
        say: "Worked example. A ship needs T = 123 kN. Va = 4.2 m/s, D = 3.5 m. Then ρ D² Va² = 1025 × 12.25 × 17.64 = 221,500.",
        board: {
          title: 'Worked: T = 123 kN, Va 4.2, D 3.5',
          lines: [
            'KT/J² = 123,000 / 221,500 = 0.556',
            'Chart: J = 0.6, η0 = 0.64',
            'n = Va / (J D) = 4.2 / (0.6 × 3.5) = 2.0 rev/s',
            'rpm = 2.0 × 60 = 120 rpm',
          ],
        },
      },
      { say: "Notice that J = 0.6 sits near the top of the efficiency curve. Good luck, or good design. Real designers pick D so the match lands near the peak." },
      {
        check: {
          ask: 'You compute KT / J² and get 1.75 for a heavily loaded tug. On this chart, the propeller works at:',
          replies: ['J = 0.8, near its best efficiency', 'J = 0.6', 'J = 0.4, with efficiency about 0.50', 'It cannot make that thrust at all'],
          right: 2,
          why: 'KT / J² = 1.75 is the J = 0.4 row. A tug pulls hard at low speed, so its propeller works heavily loaded, at low J, and lower efficiency. That is normal for tugs.',
        },
      },
      { say: "Where does the 123 kN come from? Lesson two: thrust must cover resistance plus thrust deduction, T = R ÷ (1 - t)." },
      { say: "And Va comes from the wake: Va = Vs (1 - w). Get those two from the hull before you ever touch the propeller chart." },
      { say: "Now you do one. A harbor tug pulls a barge. It needs 41.3 kN of thrust with water arriving at 2.0 m/s, on a 2.4 m propeller." },
      {
        solve: {
          title: 'The tug\'s operating point',
          prompt: 'The tug needs T = 41,330 N. Va = 2.0 m/s, D = 2.4 m, seawater ρ = 1025 kg/m³. Compute `KT / J² = T / (ρ D² Va²)`. Give it to two decimals.',
          answer: 1.75,
          tolerance: 0.02,
          hints: [
            'D² = 5.76 and Va² = 4. So ρ D² Va² = 1025 × 5.76 × 4.',
            '1025 × 5.76 × 4 = 23,616. Now divide 41,330 by it.',
          ],
          solution: 'ρ D² Va² = 1025 × 5.76 × 4 = 23,616. KT/J² = 41,330 ÷ 23,616 = 1.75. That is the J = 0.4 row: KT = 0.28, η0 = 0.50.',
          after: 'Right on the J = 0.4 row. Now the rpm.',
        },
      },
      {
        solve: {
          title: 'The tug\'s rpm',
          prompt: 'The tug\'s propeller works at J = 0.4, with Va = 2.0 m/s and D = 2.4 m. Find n = Va / (J D) and give the answer in revolutions per minute.',
          answer: 125,
          tolerance: 1,
          unit: 'rpm',
          hints: [
            'J × D = 0.4 × 2.4 = 0.96.',
            'n = 2.0 ÷ 0.96 rev/s. Multiply by 60 for rpm.',
          ],
          solution: 'n = 2.0 ÷ (0.4 × 2.4) = 2.083 rev/s. × 60 = 125 rpm. Check: shaft power PD = T × Va ÷ η0 = 41,330 × 2.0 ÷ 0.495 = 167 kW.',
          after: '125 rpm and about 167 kW at the shaft: a harbor tug easing a barge along, far below its full power.',
        },
      },
      {
        say: "Now the slips. These are the ones I see on real student sheets, and on some professional ones. Copy the list; it is your checklist.",
        board: {
          title: 'Propeller slips to catch',
          lines: [
            'n in rpm, not rev/s: KT off by 3600',
            'D⁴ for thrust, D⁵ for torque: easy to swap',
            'Ship speed Vs instead of Va = Vs (1 - w)',
            'Fresh-water ρ for a ship at sea',
            'An η0 over 0.75 for a ship: look again',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate gets KT = 0.00006 for a ship propeller. Which slip is most likely?',
          replies: ['Seawater instead of fresh water', 'n in rpm instead of rev/s', 'D⁵ instead of D⁴', 'Ship speed instead of Va'],
          right: 1,
          why: 'KT has n² below. Use rpm and n² is 3600 times too big, so KT comes out 3600 times too small: 0.2 becomes 0.00006. Ship KT values sit around 0.1 to 0.4.',
        },
      },
      { say: "A good habit: after any propeller sum, check that KT is between about 0.1 and 0.5, J between 0.3 and 1.0, and η0 below 0.75 for a ship." },
      { say: "If a number falls outside, do not trust it. Go back line by line and check units first. Nine times in ten that is where the slip is." },
      { pause: 'Any questions so far? Ask now if the KT over J squared trick still feels like a magic trick.' },
      {
        explain: {
          ask: 'Explain in your own words why we divide KT by J squared when we know the thrust but not the rpm.',
          look: ['rpm', 'cancel', 'n', 'thrust', 'chart', 'J'],
          model: 'Both KT and J squared have n squared in them, so dividing makes n cancel. What is left uses only thrust, density, diameter and Va, which I know. I find that value on the chart, read J, then get n.',
        },
      },
      { say: "Next time we go back to the waves: following seas, and how a small model's roll tells you about a big ship." },
    ],
    recap: [
      'When thrust is known and rpm is not, use KT / J² = T / (ρ D² Va²); n cancels out.',
      'Find that value on the chart, read J and η0, then n = Va / (J D) and rpm = 60 n.',
      'Heavily loaded propellers, like a towing tug\'s, work at low J and lower efficiency.',
      'Sanity check every answer: KT 0.1 to 0.5, J 0.3 to 1.0, η0 under 0.75. Check units first.',
    ],
    words: [
      { term: 'operating point', means: 'the J, KT, KQ and efficiency at which a propeller actually works on a given ship' },
      { term: 'propeller loading', means: 'how much thrust a propeller makes for its size and inflow; heavy loading means low J' },
      { term: 'bollard pull', means: 'the pull a tug can make while held still, at zero speed' },
      { term: 'sanity check', means: 'a quick test that an answer falls in a believable range' },
    ],
    homework: {
      deed: 'Match a propeller for a real tug or boat and sanity-check it',
      how: 'Look up a real harbor tug or workboat with a published propeller diameter and bollard pull or speed (builders such as Damen list them). Pick a towing case: thrust, Va and D. In a spreadsheet, compute KT / J², find J on the lesson\'s chart (interpolate if you must), then rpm and shaft power. Write two lines: does the answer pass the sanity checks, and what would you ask the builder?',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'oce303-7',
    title: 'Practice: following seas and model roll tests',
    minutes: 14,
    goals: [
      'Work out the encounter period in following seas, and spot when it breaks down',
      'Measure a roll period and damping from a model decay test',
      'Scale a model\'s roll period up to the full ship',
    ],
    steps: [
      {
        say: "Back to the waves. In lesson three you did head seas. Today, following seas, where the sign flips and people slip, and a real roll test.",
        board: {
          title: 'Motions in practice',
          lines: [
            'Following seas: ωe = ω - ω² V / g',
            'Head seas Te shorter than T; following seas longer',
            'A roll decay test: period and damping',
            'Model to ship: time scales by sqrt(scale)',
          ],
        },
      },
      { say: "Waves come from behind and the ship runs the same way. Crests catch up with it more slowly, so the ship meets them less often. Te grows." },
      {
        say: "Worked case. Wave period 10 s, ship at 6 m/s, waves from astern. Copy each line; the arithmetic is where it goes wrong.",
        board: {
          title: 'Following seas: T = 10 s, V = 6 m/s',
          lines: [
            'ω = 2π / 10 = 0.628 rad/s',
            'ω² V / g = 0.395 × 6 / 9.81 = 0.242',
            'ωe = 0.628 - 0.242 = 0.387 rad/s',
            'Te = 2π / 0.387 = 16.2 s     (longer than 10 s ✓)',
          ],
        },
      },
      { say: "Always end with the check on that board: head seas give a shorter period than the wave, following seas a longer one. If not, the sign is wrong." },
      { say: "There is a limit. Deep-water crests travel at c = g T ÷ 2π. A 10 s wave runs at 15.6 m/s, about 30 knots." },
      { say: "If the ship's speed equals c, it rides one spot on the wave and ωe is zero. A fast boat in big following seas can surf, then broach." },
      {
        check: {
          ask: 'Your following-seas answer gives Te = 6 s for waves of period 10 s and a slow ship. What does that tell you?',
          replies: ['The ship is surfing', 'You used the head-seas sign by mistake', 'The waves are shallow-water waves', 'Nothing; it is a normal answer'],
          right: 1,
          why: 'In following seas, below the wave speed, the encounter period must be longer than the wave period. A shorter one means the plus sign from the head-seas formula crept in.',
        },
      },
      {
        solve: {
          title: 'Encounter period in following seas',
          prompt: 'Waves of period T = 10 s come from astern. The ship runs with them at V = 6 m/s. Use `ωe = ω - ω² V / g`, with ω = 2π/T and g = 9.81. Find the encounter period Te, in seconds.',
          answer: 16.2,
          tolerance: 0.2,
          unit: 's',
          hints: [
            'ω = 0.6283 rad/s, so ω² = 0.3948. Then ω² × 6 ÷ 9.81.',
            'ωe = 0.6283 - 0.2415 = 0.3869. Te = 2π ÷ 0.3869.',
          ],
          solution: 'ω = 2π/10 = 0.6283. ω²V/g = 0.3948 × 6 ÷ 9.81 = 0.2415. ωe = 0.3869 rad/s. Te = 6.2832 ÷ 0.3869 = 16.2 s, longer than 10 s, as it should be.',
          after: 'Sixteen seconds. If this ship rolls naturally near 16 s, the captain has a problem from behind.',
        },
      },
      { say: "Now the ship's side of the story: its own roll period and how fast a roll dies away. The way to find both is a roll decay test." },
      { say: "Come to the wave tank. The water is calm. Dana has a 1:50 model of a 60 meter supply vessel, with a little angle gauge on the deck." },
      {
        lab: {
          title: 'A roll decay test',
          at: 2,
          intro: 'Come to the wave tank. A 1:50 model floats in calm water with a roll gauge on deck. Dana hands you a stopwatch.',
          steps: [
            { do: 'Heel the model to 10 degrees and let go', see: 'It swings back past upright and over to the other side, back and forth. Each swing is a little smaller than the last.' },
            { do: 'Time ten full rolls', see: 'Ten full cycles, port to port, take 12.4 seconds on your stopwatch. One roll period is 1.24 s.' },
            {
              do: 'Read the peaks on one side',
              ask: 'The peaks read 10, 8.0 and 6.4 degrees. What fraction is kept each cycle?',
              replies: ['0.8, the same every cycle', '0.5', 'It changes randomly'],
              right: 0,
              why: '8.0 ÷ 10 = 0.8 and 6.4 ÷ 8.0 = 0.8. A steady ratio means steady linear damping. The log of 1 ÷ 0.8 is 0.223, the log decrement; divide by 2π for a damping ratio near 0.036.',
            },
            { do: 'Fit bilge keels and repeat', see: 'With two thin strips along the bilges, the peaks read 10, 6.5, 4.2 degrees. The period hardly changes, but the roll dies much faster.' },
          ],
          record: 'In your own words: what did the bilge keels change, and what did they leave alone?',
          after: 'Period from the timing, damping from the peaks. Every new hull gets this test, and bilge keels are the cheapest roll fix there is.',
        },
      },
      {
        say: "Now scale it. Froude scaling says times go with the square root of the scale. So a 1:50 model's 1.24 s becomes the ship's period.",
        board: {
          title: 'Model to ship, Froude scaling',
          lines: [
            'length × λ        speed × sqrt(λ)',
            'time × sqrt(λ)    force × λ³ (same water)',
            'Roll: T_ship = T_model × sqrt(λ)',
            'Damping ratio: the same at both scales (roughly)',
          ],
        },
      },
      {
        solve: {
          title: 'The ship\'s roll period',
          prompt: 'A 1:50 model has a roll period of 1.24 s in the tank. Using Froude scaling, what is the full-size ship\'s roll period, in seconds?',
          answer: 8.77,
          tolerance: 0.05,
          unit: 's',
          hints: [
            'Time scales with the square root of the scale.',
            'sqrt(50) = 7.07. Multiply 1.24 by it.',
          ],
          solution: 'T_ship = 1.24 × sqrt(50) = 1.24 × 7.071 = 8.77 s.',
          after: 'Under nine seconds: a stiff supply vessel. Now compare it with the seas where it will work.',
        },
      },
      {
        check: {
          ask: 'The ship rolls at 8.8 s. It will work in a sea where wave periods of 8 to 10 s are common, beam on. What is the honest warning?',
          replies: ['Roll resonance is likely; check damping and headings', 'There is no risk, the periods differ', 'Only pitch matters in beam seas', 'The model was too small to trust'],
          right: 0,
          why: 'Beam on, the encounter period equals the wave period. 8 to 10 s brackets the 8.8 s roll period, so resonance is likely. Bilge keels and heading choice are the usual answers.',
        },
      },
      {
        say: "Last practice point. Motion in waves is the RAO times the wave. Read the RAO at the encounter frequency, not the wave frequency.",
        board: {
          title: 'Motion = RAO × wave',
          lines: [
            'Heave RAO 0.8 at this ωe, wave amplitude 1.5 m',
            'Heave amplitude = 0.8 × 1.5 = 1.2 m',
            'Roll RAO is in degrees per meter of wave',
            'Read RAO at ωe, not ω: a common slip',
          ],
        },
      },
      { say: "One more habit: put the wave period, the encounter period and the natural period side by side. Where two are close, look harder." },
      { pause: 'Any questions so far? The sign in following seas and the square root in scaling are the two to be sure of.' },
      {
        note: {
          prompt: 'Write a three-line checklist you will use every time you compute an encounter period or scale a motion from a model.',
          example: 'Head seas: Te shorter than T. Following seas: Te longer, unless the ship is near wave speed. Model times scale by the square root of the scale.',
        },
      },
      { say: "Next lesson: we take the tow power from lesson five all the way to tonnes of fuel a day, and check it like a professional would." },
    ],
    recap: [
      'Following seas: ωe = ω - ω²V/g. Te must come out longer than the wave period; if not, the sign is wrong.',
      'Near the wave speed c = gT/2π the encounter frequency goes to zero: a fast boat can surf and broach.',
      'A roll decay test gives the period (time ten rolls) and damping (the steady ratio of peaks).',
      'Froude scaling: times go with the square root of the scale. Bilge keels add damping, not stiffness.',
    ],
    words: [
      { term: 'following seas', means: 'waves coming from behind the ship, moving the same way it goes' },
      { term: 'roll decay test', means: 'heeling a model or ship and letting it roll freely to measure its period and damping' },
      { term: 'log decrement', means: 'the natural log of the ratio of one peak to the next; divided by 2π it gives the damping ratio' },
      { term: 'bilge keel', means: 'a long thin fin along the turn of the bilge that damps roll' },
      { term: 'broaching', means: 'a sudden, uncontrolled turn side-on to the waves, often after surfing in following seas' },
    ],
    homework: {
      deed: 'Compute encounter periods for a real ferry route from buoy data',
      how: 'On the NOAA National Data Buoy Center site, open a buoy near a U.S. ferry route and note the dominant wave period and its direction. Look up the ferry\'s service speed. Work out the encounter period for the trip in each direction (head seas one way, following seas the other). Write the two numbers and one line on which direction will feel rougher, and why.',
      link: 'https://www.ndbc.noaa.gov',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'oce303-8',
    title: 'Practice: from tow power to fuel, and checking it',
    minutes: 14,
    goals: [
      'Carry effective power through the propulsion chain to the engine, with margins',
      'Turn engine power into fuel and CO₂ per day and per voyage',
      'Check a power answer three independent ways before you trust it',
    ],
    steps: [
      {
        say: "Last practice lesson. We follow lesson five's ship from 3040 kW of tow power all the way to tonnes of fuel. Then we check every step.",
        board: {
          title: 'The power chain',
          lines: [
            'PE = R × V                  tow power',
            'PD = PE / ηD                at the propeller',
            'PB = PD / ηS                at the engine (ηS about 0.98)',
            'Service: PB × (1 + sea margin), margin often 15%',
            'Engine sized so service power is 85-90% of MCR',
          ],
        },
      },
      { say: "Why a sea margin? Trials are run in calm water with a clean hull. In service the ship meets wind, waves and a fouled hull." },
      { say: "Fifteen percent is a common sea margin. A ship on a stormy route, like the North Atlantic in winter, may be given more." },
      { say: "And why not run the engine flat out? Engines last longer and burn less per kilowatt below their maximum continuous rating, MCR." },
      {
        say: "Worked chain for our ship. Take ηD = 0.70, a typical value from lesson two's kind of sum, and ηS = 0.98.",
        board: {
          title: 'Lesson 5 ship at 14 knots',
          lines: [
            'PE = 3036 kW',
            'PB calm = 3036 / (0.70 × 0.98) = 4426 kW',
            'PB service = 4426 × 1.15 = 5090 kW',
            'MCR for 90% at service = 5090 / 0.9 = 5660 kW',
          ],
        },
      },
      {
        solve: {
          title: 'Service power at the engine',
          prompt: 'A ship needs PE = 3036 kW at 14 knots. ηD = 0.70, shaft efficiency ηS = 0.98, and the sea margin is 15%. Find the service brake power PB = PE / (ηD ηS) × 1.15, in kilowatts.',
          answer: 5090,
          tolerance: 20,
          unit: 'kW',
          hints: [
            'ηD × ηS = 0.70 × 0.98 = 0.686.',
            '3036 ÷ 0.686 = 4426. Then multiply by 1.15.',
          ],
          solution: '0.70 × 0.98 = 0.686. PB calm = 3036 ÷ 0.686 = 4426 kW. With the 15% sea margin: 4426 × 1.15 = 5090 kW.',
          after: 'About 5.1 megawatts at the engine in service. Now fuel.',
        },
      },
      {
        say: "Fuel is power × hours × specific fuel oil consumption, SFOC. A modern large two-stroke diesel burns roughly 165 to 185 grams per kilowatt-hour.",
        board: {
          title: 'Fuel and CO₂',
          lines: [
            'Fuel per day = PB × 24 h × SFOC',
            '= 5090 × 24 × 175 g/kWh = 21.4 tonnes a day',
            'CO₂ = fuel × 3.114 for heavy fuel oil (IMO factor)',
            '= 21.4 × 3.114 = 66.6 tonnes of CO₂ a day',
          ],
        },
      },
      {
        check: {
          ask: 'The ship slows from 14 to 12 knots. Roughly, how does its fuel per day change?',
          replies: ['It drops by about 14 percent', 'It drops by about 37 percent', 'It stays the same', 'It drops by half exactly'],
          right: 1,
          why: 'Power goes roughly with V cubed. (12/14)³ = 0.63, so fuel per day falls about 37 percent. Per mile it goes with V squared: (12/14)² = 0.73, a 27 percent saving.',
        },
      },
      { say: "Notice the two different laws. Per day, fuel goes as V cubed. Per mile, as V squared, because a slower trip takes more days." },
      { say: "That is slow steaming. Shipping lines used it hard after 2008 to save fuel, and it is one tool under today's IMO carbon rules." },
      { say: "Since 2023, IMO gives most cargo and passenger ships of 5000 gross tonnage and up a yearly carbon intensity rating, A to E. It is called the CII." },
      {
        solve: {
          title: 'Fuel for a voyage at 12 knots',
          prompt: 'At 14 knots the ship burns 21.4 t of fuel a day. Fuel per day scales with V³. How many tonnes does a 3000 nautical-mile voyage take at 12 knots? (Days = 3000 ÷ (knots × 24).)',
          answer: 140,
          tolerance: 1.5,
          unit: 'tonnes',
          hints: [
            'Fuel a day at 12 knots = 21.4 × (12/14)³ = 21.4 × 0.630 = 13.5 t.',
            'Days at 12 knots = 3000 ÷ 288 = 10.42. Multiply.',
          ],
          solution: 'Fuel a day = 21.4 × 0.6297 = 13.47 t. Days = 3000 ÷ (12 × 24) = 10.42. Voyage fuel = 13.47 × 10.42 = 140 t. At 14 knots it was 21.4 × 8.93 = 191 t: slow steaming saves about 51 t, at the cost of 1.5 days.',
          after: 'Fifty tonnes saved, and about 160 tonnes of CO₂ not made. The cost is a day and a half, which is a business decision, not an engineering one.',
        },
      },
      {
        say: "Now check your own work, three ways, before anyone else sees it. Copy this; it is how a careful engineer works.",
        board: {
          title: 'Check a power answer three ways',
          lines: [
            '1 Units: kW × h × g/kWh = g. Divide by a million for t',
            '2 Size: a 120 m cargo ship at 14 kn, about 4-8 MW',
            '3 Cube law: rerun at another speed; does it scale?',
            'And: does every efficiency sit between 0 and 1?',
          ],
        },
      },
      { say: "Check two is the one people skip. Find a similar real ship and its installed power." },
      { say: "If your answer is ten times off a real sister ship, something is wrong, however neat the spreadsheet looks." },
      {
        check: {
          ask: 'A classmate gets 21,400 tonnes of fuel a day for this ship. What most likely went wrong?',
          replies: ['The sea margin was left out', 'The SFOC is too low', 'Grams were divided by a thousand, not a million', 'The cube law was used'],
          right: 2,
          why: 'kW × h × g/kWh gives grams. 21.4 million grams is 21.4 tonnes; divide by 1000 and you get kilograms, which then read as 21,400 tonnes. The size check catches it at once.',
        },
      },
      { say: "Unit two is done. You can predict a ship's resistance, pick a propeller, size an engine and its fuel, and check it all. Next unit: the job itself." },
      { pause: 'Any questions so far? This is the end of Practice, so ask about anything from lessons five to eight.' },
      {
        explain: {
          ask: 'Explain in your own words how you would check a fuel estimate before sending it to a shipowner.',
          look: ['units', 'similar', 'ship', 'cube', 'speed', 'efficiency'],
          model: 'I check the units come out in tonnes, I compare the power with a similar real ship, and I rerun at another speed to see it scale roughly with V cubed. Every efficiency must be under one.',
        },
      },
    ],
    recap: [
      'PE → PD = PE/ηD → PB = PD/ηS, then add a sea margin (often 15%) and size the engine so service power is 85–90% of MCR.',
      'Fuel = PB × hours × SFOC (about 165–185 g/kWh for a big diesel). CO₂ = fuel × 3.114 for heavy fuel oil.',
      'Power goes about as V³; fuel per mile as V². Slow steaming saves fuel at the cost of time.',
      'Check every answer: units, size against a real ship, and scaling with speed.',
    ],
    words: [
      { term: 'brake power', means: 'PB: the power the engine delivers at its output shaft' },
      { term: 'sea margin', means: 'extra power allowed for wind, waves and fouling in service, often 15%' },
      { term: 'MCR', means: 'maximum continuous rating: the most power an engine is rated to give continuously, with no time limit' },
      { term: 'SFOC', means: 'specific fuel oil consumption: grams of fuel burned per kilowatt-hour' },
      { term: 'slow steaming', means: 'running a ship below its design speed to save fuel' },
      { term: 'CII', means: 'Carbon Intensity Indicator: IMO\'s yearly A-to-E carbon rating for larger ships, in force since 2023' },
    ],
    homework: {
      deed: 'Estimate a real ship\'s fuel and CO₂ per day, and check it',
      how: 'Pick a real cargo ship or ferry with a published installed power and service speed (the builder or owner page, or Wikipedia). Assume it runs at 85% MCR and an SFOC of 175 g/kWh. Work out fuel per day and CO₂ per day (× 3.114 for heavy fuel oil, × 3.206 for marine diesel). Then redo it 2 knots slower with the cube law. Write the three checks from the lesson beside your answer.',
      link: 'https://www.imo.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'oce303-9',
    title: 'On the job: a speed and power promise for a client',
    minutes: 14,
    goals: [
      'Follow how a design office turns a tank report into a speed and power prediction',
      'Check whether an installed engine meets a contract speed, with margins',
      'Write the result to a client clearly and honestly',
    ],
    steps: [
      {
        say: "Unit three is On the Job: real cases from a design office or a ship operator. First, a client asks: will my ferry make its speed?",
        board: {
          title: 'Unit 3 · On the Job',
          lines: [
            '9   A speed and power prediction for a client',
            '10  A ship that lost speed: fouling and cavitation',
            '11  Can the crew boat get to work? Operability',
            '12  Planning an underwater survey',
          ],
        },
      },
      { say: "The client is a small ferry line. They have ordered a 60 meter ferry. The contract says 14 knots in service. The builder fits two 1200 kW engines." },
      { say: "You work for the design office. The towing tank has sent its report. The operations manager, Ms. Ortiz, wants a plain answer by Friday." },
      {
        say: "Here is what is on your desk. Every real job starts by listing the documents and what each one gives you.",
        board: {
          title: 'On your desk',
          lines: [
            'Tank report: PE = 900 kW at 14 knots, trial condition',
            'Propulsion estimate: ηD = 0.62 (twin screw)',
            'Shafting and gearbox: ηS = 0.97',
            'Contract: 14 knots, 15% sea margin, at most 85% MCR',
            'Installed: 2 × 1200 kW = 2400 kW MCR',
          ],
        },
      },
      { say: "Tanks around the world follow the ITTC procedures, including its 1978 performance prediction method. That lets owners compare tanks." },
      {
        say: "Now the chain from lesson eight, on the ferry's numbers.",
        board: {
          title: 'Does the ferry make 14 knots?',
          lines: [
            'PB calm = 900 / (0.62 × 0.97) = 1497 kW',
            'PB service = 1497 × 1.15 = 1721 kW',
            'Allowed: 85% of 2400 = 2040 kW',
            'Service uses 1721 / 2400 = 72% of MCR',
          ],
        },
      },
      {
        solve: {
          title: 'How hard do the engines work?',
          prompt: 'The ferry needs PE = 900 kW at 14 knots. ηD = 0.62, ηS = 0.97 and the sea margin is 15%. Installed MCR is 2400 kW. What percent of MCR does service at 14 knots use?',
          answer: 71.7,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'PB calm = 900 ÷ (0.62 × 0.97) = 900 ÷ 0.6014.',
            'That is 1497 kW. × 1.15 = 1721 kW. Divide by 2400 and multiply by 100.',
          ],
          solution: '0.62 × 0.97 = 0.6014. PB calm = 900 ÷ 0.6014 = 1497 kW. Service = 1497 × 1.15 = 1721 kW. 1721 ÷ 2400 = 0.717, so 71.7% of MCR, inside the 85% limit.',
          after: 'Seventy-two percent. The ferry has room, and you can say so with a number.',
        },
      },
      {
        check: {
          ask: 'The answer is 72% of MCR, inside the 85% limit. What should the email to the client say about certainty?',
          replies: [
            'That 14 knots is guaranteed',
            'That the prediction meets the contract, and sea trials will confirm it',
            'Nothing about certainty; clients dislike doubt',
            'That the tank may be wrong, so nothing can be said',
          ],
          right: 1,
          why: 'A tank prediction carries a few percent of uncertainty. The honest message is the number, the margin, and that sea trials are the final proof. Never promise what a test cannot.',
        },
      },
      {
        check: {
          ask: 'Ms. Ortiz asks why the sea margin is there at all, if the tank says 1497 kW is enough. The best answer:',
          replies: [
            'The tank tests a clean hull in calm water; service adds wind, waves and fouling',
            'Tanks always overestimate power',
            'It is a tax the builder adds',
            'It covers the passengers\' weight',
          ],
          right: 0,
          why: 'The tank prediction is for trial conditions: calm water and a new, clean hull. In service the ferry meets weather and its hull fouls. The margin keeps 14 knots possible on an ordinary day.',
        },
      },
      { say: "How is it proven? At sea trials. The ship runs measured double runs, and the results are corrected for wind, waves and current." },
      { say: "Trials follow a written standard, ISO 15016 or the ITTC trials procedure. Then the corrected speed is compared with the contract." },
      { say: "Ethics here are plain. Report the number you found. Do not shade it to please a client or a boss. People will build, sail and pay on it." },
      { say: "In the U.S., engineers who sign off public work hold a Professional Engineer license. There is a PE exam in naval architecture and marine engineering." },
      {
        say: "Now the email. Short, the answer first, the number and the margin, what will confirm it, and an offer to talk. Copy this shape.",
        board: {
          title: 'An email a client can use',
          lines: [
            'The answer in the first sentence',
            'The key number and its margin, in kW and percent',
            'What will confirm it (sea trials, standard)',
            'What you attach, and an offer to talk',
          ],
        },
      },
      {
        code: {
          title: 'Email the ferry line',
          kind: 'write',
          prompt: 'Write a short email to Ms. Ortiz giving your answer: will the ferry make 14 knots in service? Give the service power in kW, the margin, and what will confirm it. Do not promise a guarantee.',
          starter: 'Dear Ms. Ortiz,\n\n',
          tests: [
            { name: 'between 70 and 160 words', words: [70, 160] },
            { name: 'four to ten sentences', sentences: [4, 10] },
            { name: 'names the speed: 14 knots', uses: '14 knots' },
            { name: 'gives a power in kW', uses: '\\d[\\d,]*\\s?kW' },
            { name: 'mentions the margin', uses: 'margin', flags: 'i' },
            { name: 'says what will confirm it (trials)', uses: 'trial', flags: 'i' },
            { name: 'promises no guarantee', lacks: 'guarantee', flags: 'i' },
          ],
          hints: [
            'Start with the answer: "Yes, our prediction shows the ferry makes 14 knots in service."',
            'Then the numbers: about 1,720 kW in service, 72 percent of the 2,400 kW installed, inside the 85 percent limit. End with sea trials and an offer to talk.',
          ],
          solution: 'Dear Ms. Ortiz,\n\nYes, our prediction shows the ferry will make 14 knots in service. From the tank report, it needs about 1,500 kW at the engines in calm water. With the 15 percent sea margin, service power is about 1,720 kW, or 72 percent of the 2,400 kW installed. That sits inside the 85 percent limit in the contract, with room to spare. Final proof comes at sea trials, run to ISO 15016 and corrected for wind and waves. I attach the full sheet and am glad to talk it through.\n\nBest regards,\nSam',
          review: 'The answer first; a power in kW with the margin; the honest limit (trials will confirm); plain, short sentences; no promise beyond what a tank test supports.',
          after: 'That is an email a manager can forward to her board as it stands. Answer, number, margin, proof.',
        },
      },
      { pause: 'Any questions so far? Ask about the documents, the margins or the email.' },
      {
        note: {
          prompt: 'In your own words: what goes into a speed and power promise, and what is the one thing you must never do when you report it?',
          example: 'Tank PE, propulsion and shaft efficiencies, sea margin and an MCR limit. Never shade the number to please the client; report it with its uncertainty.',
        },
      },
      { say: "Next case: a ship that used to make its speed and no longer does. Something has changed under the waterline. We will find it." },
    ],
    recap: [
      'A speed promise runs: tank PE → ηD and ηS → sea margin → percent of MCR, against the contract limit.',
      'Tanks follow ITTC procedures; sea trials (ISO 15016 or ITTC) prove the speed, corrected for wind and waves.',
      'Report the number you found with its uncertainty. Never shade it or promise a guarantee a test cannot back.',
      'A client email: answer first, the number and margin, what confirms it, an offer to talk.',
    ],
    words: [
      { term: 'contract speed', means: 'the speed a builder promises the owner, at a stated power and condition' },
      { term: 'sea trials', means: 'measured runs of a new ship at sea to prove its speed and power before delivery' },
      { term: 'ITTC', means: 'the International Towing Tank Conference, which publishes the shared test and prediction procedures' },
      { term: 'ISO 15016', means: 'the international standard for running and correcting ship speed trials' },
      { term: 'uncertainty', means: 'the honest range around a measured or predicted number' },
    ],
    homework: {
      deed: 'Write a speed-and-power email for a real boat',
      how: 'Pick a real ferry, tug or workboat with a published installed power and service speed. Assume ηD = 0.6, ηS = 0.97 and a 15% sea margin, and work backward: what tow power PE would make it run at 85% MCR? Write a 100-word email to an imagined owner giving the answer first, the numbers and what sea trials would confirm. Save it as a document.',
      link: 'https://ittc.info',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'oce303-10',
    title: 'On the job: a ship that lost speed',
    minutes: 14,
    goals: [
      'Use performance data to tell fouling from other causes of lost speed',
      'Compute a cavitation number and say when cavitation gets worse',
      'Price the cost of fouling and write a clear recommendation',
    ],
    steps: [
      {
        say: "A bulk carrier's superintendent emails you. Same speed, same load, but 8 percent more power than a year ago. Why, and what will it cost?",
        board: {
          title: 'The case: 8% more power',
          lines: [
            'Same speed, same draft, calm-water days only',
            'Power up 8% in twelve months',
            'Some vibration at the stern in ballast',
            'Question: cause, cost and what to do',
          ],
        },
      },
      { say: "First, the data. Ships send daily noon reports, and many now log power and speed all the time." },
      { say: "ISO 19030 is the standard that sets out how to measure hull and propeller performance from that kind of data." },
      { say: "The trick is to compare like with like: same speed, same draft, fair weather. Only then is the trend the ship, not the sea." },
      {
        say: "Here are the usual suspects. A good engineer lists them before choosing one.",
        board: {
          title: 'Why a ship loses speed',
          lines: [
            'Hull fouling: slime, weed, barnacles. Friction up',
            'Propeller roughness or a damaged blade',
            'Cavitation erosion on the blades',
            'Bad data: a drifting speed log or power meter',
          ],
        },
      },
      {
        check: {
          ask: 'The power rose slowly and steadily over the year. Which cause fits a slow, steady rise best?',
          replies: ['A blade broken off in one night', 'Fouling growing on the hull and propeller', 'A storm last week', 'A new crew'],
          right: 1,
          why: 'Fouling builds week by week, so it shows as a steady upward trend. A broken blade shows as a sudden step, often with new vibration.',
        },
      },
      { say: "Fouling raises skin friction, which from lesson one is most of a slow ship's resistance. Even slime alone can add several percent." },
      { say: "Now the vibration in ballast. In ballast the ship floats high, the propeller sits closer to the surface, and the pressure on it is lower." },
      {
        say: "Lower pressure means cavitation starts sooner. We measure the risk with the cavitation number, σ. Smaller σ means more cavitation.",
        board: {
          title: 'Cavitation number at 0.7 R',
          lines: [
            'σ = (p_atm + ρ g h - p_v) / (½ ρ V²)',
            'h = depth of the shaft line, p_v about 1.7 kPa',
            'V² = Va² + (0.7 π n D)²   blade section speed',
            'Loaded, h = 4 m:  σ = 1.46',
            'Ballast, h = 2 m: σ = ?',
          ],
        },
      },
      {
        solve: {
          title: 'Cavitation number in ballast',
          prompt: 'In ballast the shaft line is h = 2 m deep. p_atm = 101,325 Pa, ρ = 1025, g = 9.81, p_v = 1700 Pa. The blade section at 0.7R meets water at V = 13.68 m/s. Find σ = (p_atm + ρgh - p_v) / (½ρV²). Two decimals.',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'Top: 101,325 + 1025 × 9.81 × 2 - 1700 = 101,325 + 20,111 - 1700.',
            'Top = 119,736. Bottom: 0.5 × 1025 × 13.68² = 95,910. Divide.',
          ],
          solution: 'Top = 101,325 + 20,111 - 1700 = 119,736 Pa. Bottom = 0.5 × 1025 × 187.1 = 95,910 Pa. σ = 119,736 ÷ 95,910 = 1.25, down from 1.46 loaded. Less margin against cavitation, which fits the vibration in ballast.',
          after: 'From 1.46 to 1.25. That drop is why the stern shakes in ballast and not when loaded.',
        },
      },
      { say: "Come to the demonstration table. There is a small cavitation loop: a propeller in a clear sealed tube, and a pump that lowers the pressure." },
      {
        lab: {
          title: 'Watching cavitation start',
          at: 0,
          intro: 'Come to the demonstration table. A small propeller spins in a clear, sealed water loop. A pump can lower the pressure inside.',
          steps: [
            { do: 'Run at full pressure', see: 'The propeller turns in clear water. No bubbles. The only sound is the motor\'s hum.' },
            { do: 'Lower the pressure a little', see: 'Thin threads of vapor appear at the blade tips and trail behind in a spiral. These are tip vortices: the lowest pressure is in their cores.' },
            {
              do: 'Lower it further',
              ask: 'A crackling noise starts and patches of foam cover the blade backs. What is happening to σ?',
              replies: ['It is falling, so cavitation spreads', 'It is rising', 'It does not change with pressure'],
              right: 0,
              why: 'σ has the pressure on top. Lower the pressure and σ falls, so more of the blade drops to vapor pressure. The crackle is bubbles collapsing; on metal that erodes the blade.',
            },
            { do: 'Restore the pressure', see: 'The foam vanishes in a second and the crackle stops. Dana points at an old bronze blade on the table, its back pitted like a sponge: months of the same thing.' },
          ],
          record: 'In your own words: why does a ship in ballast cavitate more than the same ship loaded?',
          after: 'Real cavitation tunnels do this with full models of the stern flow. The idea is exactly what you just saw.',
        },
      },
      {
        check: {
          ask: 'The tip-vortex threads appeared first, before the blade backs foamed. Where near a blade is the pressure lowest?',
          replies: ['At the hub', 'In the core of the tip vortex', 'On the face, the side toward the stern', 'Evenly everywhere'],
          right: 1,
          why: 'The swirling tip vortex has very low pressure in its core, so vapor forms there first. Designers unload the tips a little to delay it, trading a touch of efficiency for quiet.',
        },
      },
      { say: "Back to the main cause, fouling. Before you recommend, price it. Owners decide on money and on rules, so give them both." },
      {
        solve: {
          title: 'The cost of fouling',
          prompt: 'Clean, the ship burns 21.4 t of fuel a day at service speed. Fouling adds 8% to the power, and fuel follows power. The ship spends 250 days a year at sea. How many extra tonnes of fuel a year does the fouling cost?',
          answer: 428,
          tolerance: 3,
          unit: 'tonnes',
          hints: [
            'Extra fuel a day = 21.4 × 0.08.',
            '1.712 t a day × 250 days.',
          ],
          solution: 'Extra a day = 21.4 × 0.08 = 1.712 t. A year = 1.712 × 250 = 428 t. At a price of say $600 a tonne, that is about $257,000, plus about 1330 t of CO₂ (× 3.114).',
          after: 'A quarter of a million dollars a year. A hull clean and a propeller polish cost far less.',
        },
      },
      { say: "Rules matter here. Tin-based antifouling paint, TBT, has been banned under an IMO convention since 2008, and IMO has guidelines on biofouling." },
      { say: "Cleaning a hull in the water is restricted in many ports, because it can spread invasive species. Check the port's rules before you plan it." },
      {
        say: "Now put it in a reply the superintendent can act on. Copy this shape; it is the same for almost any findings memo.",
        board: {
          title: 'A findings memo',
          lines: [
            'Finding: power up 8% in a year, steady trend',
            'Likely cause: fouling; ballast vibration from cavitation',
            'Cost: about 430 t of fuel, about $257,000 a year',
            'Next: diver inspection with video, then clean and polish',
            'Check: compare power for a month after cleaning',
          ],
        },
      },
      { pause: 'Any questions so far? Ask about the data, cavitation, or the money.' },
      {
        explain: {
          ask: 'Explain in your own words what you would tell the superintendent: the likely cause, the cost, and what to do next.',
          look: ['fouling', 'trend', 'diver', 'clean', 'cavitation', 'ballast'],
          model: 'The steady 8 percent rise points to fouling, costing about 430 tonnes of fuel a year. I would send a diver to inspect and film the hull and propeller, then clean and polish where the port allows. The ballast vibration is cavitation from the shallow propeller; watch the blades for erosion.',
        },
      },
    ],
    recap: [
      'Compare like with like: same speed, draft and fair weather. ISO 19030 sets out how to track hull and propeller performance.',
      'A slow steady power rise points to fouling; a sudden step points to damage.',
      'σ = (p_atm + ρgh - p_v)/(½ρV²): shallower propeller or faster blades mean lower σ and more cavitation.',
      'Price the problem in fuel, money and CO₂, and check the rules: TBT is banned, and in-water cleaning is restricted in many ports.',
    ],
    words: [
      { term: 'fouling', means: 'slime, weed and shells growing on a hull or propeller, adding friction' },
      { term: 'noon report', means: 'a ship\'s daily report of position, speed, fuel and weather' },
      { term: 'cavitation number', means: 'σ: the pressure margin above vapor pressure, divided by the dynamic pressure; low σ means more cavitation' },
      { term: 'tip vortex', means: 'the swirl that trails from a blade tip, where cavitation often starts first' },
      { term: 'antifouling', means: 'a hull coating that slows the growth of marine life' },
      { term: 'propeller polishing', means: 'smoothing a propeller\'s blades, often by divers, to cut roughness and fuel use' },
    ],
    homework: {
      deed: 'Make a hull and propeller inspection checklist from real photos',
      how: 'Find three or four real photos of ship or boat hulls in dry dock or out of the water (a boatyard\'s website, a coating maker\'s case study, or a marina from the public dock). Make a one-page checklist an inspector could use: fouling type and extent, paint condition, propeller blade edges, signs of cavitation pitting. Fill it in for one photo. Save the page.',
      link: 'https://www.imo.org',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'oce303-11',
    title: 'On the job: can the crew boat get to work?',
    minutes: 14,
    goals: [
      'Turn a wave scatter table into a vessel\'s operability',
      'Compare two vessels by their wave limits and say what it means in days',
      'Report a recommendation that respects the skipper\'s safety call',
    ],
    steps: [
      {
        say: "An offshore wind farm's marine coordinator calls. Technicians ride crew transfer vessels out to the turbines. Which of two boats should she charter?",
        board: {
          title: 'The case: two crew boats',
          lines: [
            'Boat A: monohull, safe transfers up to Hs 1.0 m',
            'Boat B: catamaran, safe transfers up to Hs 1.5 m',
            'B costs more per day',
            'Question: how many working days does each give?',
          ],
        },
      },
      { say: "A crew transfer vessel, a CTV, pushes its bow fenders against a ladder on the turbine. The technician steps across. The boat must not slip." },
      { say: "That is a seakeeping limit. Too much heave or pitch at the bow and the fender slides." },
      { say: "Each boat's limit comes from tank tests, sea experience and its builder. The owner states it; you use it." },
      { say: "In the U.S., offshore wind leases are granted by BOEM, and the Coast Guard oversees the safety of the vessels. Rules differ elsewhere." },
      {
        say: "The sea side comes from a wave scatter table: how often each wave height happens at the site. This one is from years of buoy and model data.",
        board: {
          title: 'Site wave scatter (all year)',
          lines: [
            'Hs below 0.5 m     22%',
            'Hs 0.5 to 1.0 m    31%',
            'Hs 1.0 to 1.5 m    21%',
            'Hs 1.5 to 2.0 m    13%',
            'Hs 2.0 m and up    13%',
          ],
        },
      },
      { say: "Operability is the share of time the sea is within the boat's limit. Add up the rows below the limit. That is all it is." },
      {
        check: {
          ask: 'Boat A works up to Hs 1.0 m. Using the table, its operability is:',
          replies: ['22%', '31%', '53%', '74%'],
          right: 2,
          why: 'Add the rows below 1.0 m: 22 + 31 = 53 percent. Boat A can work about half the time at this site.',
        },
      },
      {
        solve: {
          title: 'Boat B\'s working days',
          prompt: 'Boat B works up to Hs 1.5 m. Using the scatter table (22%, 31%, 21% for the rows up to 1.5 m), how many working days does it give in a 30-day month, on average?',
          answer: 22.2,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Operability = 22 + 31 + 21 percent.',
            '74 percent of 30 days.',
          ],
          solution: 'Operability = 22 + 31 + 21 = 74%. 0.74 × 30 = 22.2 days a month. Boat A gives 0.53 × 30 = 15.9 days.',
          after: 'Over six more working days a month. Now set that against B\'s higher day rate.',
        },
      },
      {
        say: "Now the honest caveats. A whole-year table hides the seasons. Winter is rougher, so check a monthly table before you promise.",
        board: {
          title: 'Before you trust the answer',
          lines: [
            'Seasons: use monthly scatter, not just the year',
            'Weather windows: a 2 hour calm is no use for a 10 hour shift',
            'Period matters too, not only Hs',
            'Limits are for planning; the skipper decides on the day',
          ],
        },
      },
      { say: "Weather windows matter. Technicians need to go out, work a shift and come back. Several calm hours in a row, not just a calm moment." },
      { say: "Wave period matters too. A short, steep sea moves a small boat more than a long swell of the same height. Good limits use both." },
      { say: "Comfort and safety have standards. A common set, NORDFORSK 1987, uses limits like 6 degrees of RMS roll for crew work." },
      {
        check: {
          ask: 'The numbers say Boat B can transfer today. The skipper looks at the swell and says no. What happens?',
          replies: ['The skipper\'s call stands', 'The numbers win, since they are calculated', 'The technician decides', 'The engineer is phoned to overrule'],
          right: 0,
          why: 'Operability numbers are for planning and chartering. On the day, the skipper is responsible for the vessel and the people. A no from the skipper is final, and a good engineer says so in the report.',
        },
      },
      {
        say: "Last, the money. Show the coordinator the cost per working day, not per day, so she compares like with like.",
        board: {
          title: 'Cost per working day',
          lines: [
            'Boat A: $3,000 a day ÷ 0.53 = $5,660 per working day',
            'Boat B: $4,000 a day ÷ 0.74 = $5,410 per working day',
            'B costs more a day but less per day of work',
            'And idle technicians cost money too',
          ],
        },
      },
      { say: "Those day rates are made-up round numbers for the case. Real charter rates change with the market. The method is what you keep." },
      { pause: 'Any questions so far? Ask about the scatter table, the windows or the skipper\'s call.' },
      {
        note: {
          prompt: 'Write the three-sentence recommendation you would send the coordinator: which boat, the numbers behind it, and one caveat.',
          example: 'I recommend Boat B. It can work about 74 percent of the time, 22 days a month, against 16 for Boat A, and costs less per working day. Check the winter months, and the skipper\'s call on the day is final.',
        },
      },
      { say: "Next time: a harbor wants its seabed surveyed by a robot. You will plan the mission, the battery and the safety." },
    ],
    recap: [
      'Operability = the share of time the sea is within a vessel\'s limit: add the scatter table rows below it.',
      'Turn it into working days and cost per working day, so a client compares like with like.',
      'Check seasons, weather windows and wave period, not just a yearly Hs.',
      'Numbers plan the work; the skipper decides on the day, and the report says so.',
    ],
    words: [
      { term: 'crew transfer vessel', means: 'CTV: a fast small boat that carries technicians to offshore turbines and lets them step across' },
      { term: 'significant wave height', means: 'Hs: about the average height of the highest third of the waves, the usual measure of a sea' },
      { term: 'wave scatter table', means: 'a table of how often each wave height (and period) happens at a site' },
      { term: 'operability', means: 'the share of time a vessel can do its job safely at a given site' },
      { term: 'weather window', means: 'a stretch of time long enough, and calm enough, to do a whole job' },
    ],
    homework: {
      deed: 'Work out a crew boat\'s operability from real buoy data',
      how: 'On the NOAA National Data Buoy Center site, pick a buoy off the U.S. East Coast near an offshore wind area. Download one month of its historical wave data (WVHT column is Hs). In a spreadsheet, count the share of readings below 1.0 m and below 1.5 m. Write a two-line result: working days for Boat A and Boat B that month.',
      link: 'https://www.ndbc.noaa.gov',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'oce303-12',
    title: 'On the job: planning an underwater survey',
    minutes: 14,
    goals: [
      'Lay out survey lines and work out the time an AUV needs',
      'Check the battery budget with a sensible reserve',
      'Write a mission brief that covers safety, permissions and the handoff',
    ],
    steps: [
      {
        say: "A harbor authority wants the seabed of a new anchorage surveyed with side-scan sonar. Your team has the AUV from lesson four. Plan the mission.",
        board: {
          title: 'The case: survey an anchorage',
          lines: [
            'Area: 2 km by 1 km',
            'Side-scan sonar: 50 m range each side',
            'AUV: 1.5 m/s, 1000 Wh battery, 15 W hotel',
            'Sonar adds 30 W',
          ],
        },
      },
      { say: "Before any numbers, ask what the client needs to find. Here: anything that could foul an anchor, down to about a meter across." },
      { say: "Side-scan sonar sends sound out to each side and draws a picture of the seabed from the echoes. Wrecks, rocks, debris and pipelines all show up." },
      { say: "With 50 m range each side the swath is 100 m wide. But we space the lines 50 m apart, so every spot is seen twice, from two directions." },
      { say: "That is called 200 percent coverage. NOAA asks for it in many of its charting surveys, because one pass can miss a small object in a shadow." },
      {
        say: "Lay out the lines. Long lines along the 2 km side waste fewer turns. Copy it.",
        board: {
          title: 'The lines',
          lines: [
            'Lines 50 m apart across 1 km: 1000 / 50 = 20 lines',
            'Each line 2000 m: 20 × 2000 = 40,000 m',
            'Turns between lines: 19 × 50 m = 950 m',
            'Total run: 40,950 m',
          ],
        },
      },
      {
        solve: {
          title: 'Survey time',
          prompt: 'The AUV must run 40,950 m at 1.5 m/s. How many hours does the survey take? Two decimals is fine.',
          answer: 7.58,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Time in seconds = distance ÷ speed.',
            '40,950 ÷ 1.5 = 27,300 s. Divide by 3600.',
          ],
          solution: 't = 40,950 ÷ 1.5 = 27,300 s = 27,300 ÷ 3600 = 7.58 hours.',
          after: 'About seven and a half hours. A real plan adds one edge line so the outer strips are seen twice too. Now, the battery.',
        },
      },
      {
        say: "From lesson four, propulsion at 1.5 m/s takes 25.9 W. Add 15 W hotel and 30 W of sonar.",
        board: {
          title: 'Battery budget',
          lines: [
            'Power = 25.9 + 15 + 30 = 70.9 W',
            'Energy = 70.9 W × 7.58 h = 538 Wh',
            'Battery 1000 Wh: 54% used',
            'Plan to use no more than about three quarters',
          ],
        },
      },
      {
        solve: {
          title: 'Share of the battery used',
          prompt: 'The AUV draws 70.9 W in total for 7.58 hours. Its battery holds 1000 Wh. What percent of the battery does the survey use?',
          answer: 53.7,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Energy = power × time, in watt-hours.',
            '70.9 × 7.58 = 537 Wh. Divide by 1000 and multiply by 100.',
          ],
          solution: 'Energy = 70.9 × 7.58 = 537 Wh. 537 ÷ 1000 = 0.537, so about 54% of the battery. That leaves a healthy reserve.',
          after: 'Fifty-four percent. Room for a current against you, a re-run line or a slow recovery.',
        },
      },
      {
        check: {
          ask: 'Why keep a reserve instead of planning to use the whole battery?',
          replies: [
            'Batteries weigh less when full',
            'Currents, extra lines, cold water and an aging battery can all eat the margin',
            'Sonar works only on a full battery',
            'The law forbids using more than half',
          ],
          right: 1,
          why: 'Real missions meet currents, re-runs and cold water that cuts battery capacity. A vehicle that runs flat cannot drive home. Teams plan a reserve, and set the AUV to surface if it falls too low.',
        },
      },
      {
        say: "Now safety and permissions. On a real job these take more of your week than the arithmetic. Copy the list.",
        board: {
          title: 'Before you launch',
          lines: [
            'Permission from the harbor master; tell other traffic',
            'Lithium packs: charge safely, ship as dangerous goods',
            'Launch and recovery plan, life jackets, a chase boat',
            'Abort rules: low battery, lost tracking, traffic',
          ],
        },
      },
      { say: "Lithium battery packs can catch fire if damaged or badly charged. Teams follow the maker's rules, and they ship them under dangerous-goods rules." },
      { say: "In the U.S., the Coast Guard can publish your work in a Local Notice to Mariners, so ships know a survey is on. The harbor master tells you how." },
      {
        check: {
          ask: 'Your sonar picture shows what looks like an old shipwreck in the anchorage. What do you do?',
          replies: ['Send a diver to bring up a souvenir', 'Report it to the client, with its position, and leave it untouched', 'Delete it so the job is not delayed', 'Post it online first'],
          right: 1,
          why: 'Report it to the client with the position and images. Wrecks can be graves, historic sites or hazards, and some are protected by law, like sunken military craft in the U.S. Do not disturb them.',
        },
      },
      { say: "The handoff matters too. The client gets the data, the line plan, the coverage map and a short report of anything found and anything missed." },
      { pause: 'Any questions so far? Ask about coverage, the battery or the paperwork.' },
      {
        note: {
          prompt: 'Write the first paragraph of the mission brief: area, line plan, time, battery use and reserve, and the two biggest safety points.',
          example: '2 by 1 km, 20 lines at 50 m for 200% coverage, 7.6 hours, 54% of the battery. Harbor master permission and a chase boat; abort if the battery falls under 25%.',
        },
      },
      { say: "That ends On the Job. Next unit is yours: a real project, from a plan on paper to a test you run yourself and a report you can show." },
    ],
    recap: [
      'Survey lines: spacing sets coverage. Spacing at half the swath gives 200% coverage, every spot seen twice.',
      'Time = total run ÷ speed; energy = total power × time. Plan a healthy battery reserve.',
      'Permissions, battery safety, launch and recovery, and abort rules are part of the plan, not an extra.',
      'Report finds like wrecks to the client and leave them alone; hand off data, plan, coverage and a short report.',
    ],
    words: [
      { term: 'side-scan sonar', means: 'a sonar that images the seabed to each side of its track from the echoes of sound' },
      { term: 'swath', means: 'the width of seabed a sensor covers on one pass' },
      { term: 'line spacing', means: 'the distance between neighboring survey lines' },
      { term: 'coverage', means: 'how many times each part of the area is seen; 200% means twice' },
      { term: 'mission brief', means: 'a short written plan of a survey: area, lines, time, energy, safety and handoff' },
      { term: 'Local Notice to Mariners', means: 'a U.S. Coast Guard bulletin telling mariners about work, hazards and changes in an area' },
    ],
    homework: {
      deed: 'Plan an AUV survey of a real harbor area on a free chart',
      how: 'Open the NOAA chart viewer and pick a small area of a real U.S. harbor (about 1 by 0.5 km). Measure it on the chart. Choose a line spacing for 200% coverage with a 50 m sonar range, then work out the total run, time at 1.5 m/s and battery use for the lesson\'s AUV. Write a half-page mission brief with your safety and permission points. Save it.',
      link: 'https://nauticalcharts.noaa.gov',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'oce303-13',
    title: 'Your project: plan a home towing tank test',
    minutes: 13,
    goals: [
      'Set measurable goals for a resistance test you will run at home',
      'Size a model hull and predict its draft and Froude number',
      'Plan a safe, cheap falling-weight towing rig',
    ],
    steps: [
      {
        say: "Unit four is your project. Over four lessons you will build two small model hulls, tow them in your own small tank, and show which one is better.",
        board: {
          title: 'Unit 4 · Your Project',
          lines: [
            '13 plan it · 14 build and tow it',
            '15 check and improve it · 16 finish and show it',
            'Today: goals, the hull, the rig, and safety',
          ],
        },
      },
      { say: "Why this project? It is lesson one, done by your own hands: a hull, a steady tow, a force and a speed. Real tanks started exactly like this." },
      {
        say: "It costs almost nothing. Most of it is already in your home. Copy the list.",
        board: {
          title: 'What you need',
          lines: [
            'A bathtub, or a long storage bin of water',
            'Two matching plastic food containers (or foam)',
            'String, tape, a pencil and an empty thread spool',
            'A paper cup, pennies, a ruler, a phone that films',
          ],
        },
      },
      {
        say: "Here is the rig. A weight falling outside the tub pulls the string, and the string pulls the hull along the water.",
        board: {
          title: 'A falling-weight towing rig',
          lines: [
            'String tied to the bow, run along the tub',
            'Over a thread spool on a pencil taped across the rim',
            'Down to a paper cup of coins outside the tub',
            'At steady speed: resistance = weight of cup + coins',
            'Tape marks 40 cm apart; film the run with a phone',
          ],
        },
      },
      { say: "Why does it work? Once the hull stops speeding up, the forces balance. The string pull equals the water's resistance. That is lesson one's tow rope." },
      { say: "A U.S. penny made since 1983 weighs 2.5 grams, so pennies make neat weights. Weigh the cup on a kitchen scale if you have one." },
      {
        say: "Now goals you can measure. Write them before you cut anything.",
        board: {
          title: 'Goals you can measure',
          lines: [
            'Hull A: a plain box bow. Hull B: the same with a pointed bow',
            'Tow each at three weights, three runs each',
            'Repeat runs agree within 10%',
            'Show which hull needs less force at the same speed, by how much',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a goal you can actually check?',
          replies: ['Hull B should be better', 'Hull B needs at least 15% less force than A at 0.45 m/s', 'Make a fast boat', 'Learn about resistance'],
          right: 1,
          why: 'A testable goal has a number, a condition and a way to measure it. "Better" cannot be checked. A force difference at a stated speed can.',
        },
      },
      { say: "Next, predict the hull before you build. Weight equals the water displaced, so mass, length and beam give you the draft." },
      {
        solve: {
          title: 'Predict the draft',
          prompt: 'Your box hull is 0.30 m long and 0.10 m wide, with flat sides and bottom. With ballast it has a mass of 0.40 kg. In fresh water (1000 kg/m³), how deep does it float? Give the draft in millimeters.',
          answer: 13.3,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            'Displaced volume = mass ÷ density = 0.40 ÷ 1000 m³.',
            'Draft = volume ÷ (length × beam) = 0.0004 ÷ 0.03 m. Then turn meters into millimeters.',
          ],
          solution: 'Volume = 0.40 ÷ 1000 = 0.0004 m³. Waterplane = 0.30 × 0.10 = 0.03 m². Draft = 0.0004 ÷ 0.03 = 0.0133 m = 13.3 mm.',
          after: 'Thirteen millimeters. Draw that waterline on the side with a marker before the first float test.',
        },
      },
      {
        solve: {
          title: 'Where on the Froude scale?',
          prompt: 'The 0.30 m hull will be towed at up to 0.5 m/s. What is its Froude number, `V / sqrt(g L)`, with g = 9.81? Two decimals.',
          answer: 0.29,
          tolerance: 0.01,
          hints: [
            'g × L = 9.81 × 0.30 = 2.943.',
            'sqrt(2.943) = 1.716. Divide 0.5 by it.',
          ],
          solution: 'sqrt(9.81 × 0.30) = 1.716 m/s. Fn = 0.5 ÷ 1.716 = 0.29. Below the hump at 0.4, so waves will grow with speed but not explode.',
          after: 'Fn 0.29: the same regime as a ferry or a fast cargo ship. Good. Your results will mean something.',
        },
      },
      {
        check: {
          ask: 'You plan to time the hull right from where it starts. Why is that a mistake?',
          replies: ['The phone cannot film that early', 'The hull is still speeding up there, so the force does not equal the resistance', 'Water is deeper at the start', 'It is not a mistake'],
          right: 1,
          why: 'While the hull accelerates, part of the falling weight goes into speeding it up. Only at steady speed does pull equal resistance. Put the timing marks near the end of the run.',
        },
      },
      { say: "Safety, because water and homes need care. Wipe spills at once; a wet bathroom floor is a real fall risk." },
      { say: "Keep phone chargers and anything plugged in well away from the water." },
      { say: "Never leave a filled tub where a small child could reach it, and empty it when you are done." },
      { say: "One more planning habit: write down what you expect before you test. Then the test can surprise you, and surprises are where you learn." },
      {
        note: {
          prompt: 'Write your project plan: goals with numbers, hull sizes and mass, predicted draft and Froude number, the rig, and your safety rules.',
          example: 'Goal: B needs 15% less force than A at 0.45 m/s. Hulls 30 × 10 cm, 0.40 kg, draft 13 mm, Fn up to 0.29. Spool pulley, penny cup. Wipe spills; no chargers near water.',
        },
      },
      { pause: 'Any questions so far? Ask now about the rig or the goals, before you build.' },
    ],
    recap: [
      'Your project: two model hulls towed in a home tank by a falling weight, compared at the same speed.',
      'At steady speed, the string pull (cup + coins × g) equals the hull\'s resistance. Time only the steady part.',
      'Predict before you build: draft = mass ÷ (ρ × L × B), and Fn = V/sqrt(gL).',
      'Safety: wipe spills, keep electricity away, never leave water where a small child can reach it.',
    ],
    words: [
      { term: 'falling-weight tow', means: 'a test rig where a hanging weight pulls a model through the water at a steady speed' },
      { term: 'steady speed', means: 'the speed reached when the pull equals the resistance and the model stops speeding up' },
      { term: 'draft', means: 'how deep a hull floats: the distance from the waterline to the bottom' },
      { term: 'test plan', means: 'a written list of goals, setup, runs and checks made before a test starts' },
    ],
    homework: {
      deed: 'Write your towing-tank plan: goals, hulls, rig and safety',
      how: '1. Choose two matching plastic food containers (or foam blocks) for Hull A and Hull B. 2. Measure length and beam; pick a target mass and work out the draft and Froude number. 3. Sketch the rig with sizes: tub length, spool pulley, cup, tape marks. 4. Write your measurable goals and safety rules. Keep the page: it opens your project file.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'oce303-14',
    title: 'Your project: build the hulls and tow them',
    minutes: 14,
    goals: [
      'Build and ballast two model hulls to the same mass and trim',
      'Run the falling-weight tow and time the steady part from a video',
      'Turn your raw runs into speeds and forces in a clean data table',
    ],
    steps: [
      {
        say: "Today you build and tow. By the end you should have a table of runs for Hull A, the plain box. Hull B gets its turn next lesson.",
        board: {
          title: 'Lesson 14: build and tow',
          lines: [
            'Build: two hulls, same mass, level trim',
            'Zero run: find the friction in the rig',
            'Tow Hull A at three weights, three runs each',
            'Speed from video frames; force from mass',
          ],
        },
      },
      {
        say: "Build first. Ballast both hulls with coins or washers taped flat on the bottom, centered.",
        board: {
          title: 'Building the hulls',
          lines: [
            'Ballast low and centered: coins taped flat',
            'Same mass for A and B, checked on a scale',
            'Float each: level on the waterline mark',
            'B: pointed card or foam bow, sealed with tape',
          ],
        },
      },
      { say: "Add ballast until each hull weighs the same and floats level on the waterline mark you drew last time." },
      { say: "Level trim matters. A hull sitting bow-down makes more waves at the bow, and then you are testing the trim, not the shape." },
      { say: "For Hull B, tape a pointed bow of folded card or foam onto one end. Seal it with tape so water stays out. Add ballast so both hulls match in mass." },
      {
        say: "Before the real runs, do a zero run. It tells you how much of the weight goes into the rig, not the water.",
        board: {
          title: 'The zero run',
          lines: [
            'Hull floating at the start mark, cup empty',
            'Add pennies one at a time until the hull just creeps',
            'Still water has no grip at zero speed, so',
            'that mass is the rig friction',
            'Subtract it from every run\'s mass',
          ],
        },
      },
      { say: "Come to the wave tank. Dana has built a small version of your rig on the side of the tank, so you can see a good run before you try it at home." },
      {
        lab: {
          title: 'A falling-weight run',
          at: 2,
          intro: 'Come to the wave tank. Dana has a 30 cm box hull on a string, a spool pulley, and a cup of pennies over the tank edge.',
          steps: [
            { do: 'Let go of the hull', see: 'The cup drops and the hull jumps forward, then settles. For the first 30 cm it is clearly speeding up. After that it moves at an even pace.' },
            {
              do: 'Watch the tape marks',
              ask: 'Where should the two timing marks go?',
              replies: ['In the last stretch, after the speed is steady', 'Right at the start', 'One at the start, one at the end'],
              right: 0,
              why: 'Only at steady speed does the pull equal the resistance. Put both marks in the steady stretch, and leave room after them for the cup to land.',
            },
            { do: 'Film it with a phone at 30 frames a second', see: 'Stepping through the video, the bow crosses the first mark at frame 112 and the second at frame 139. That is 27 frames.' },
            { do: 'Run it twice more', see: 'The other runs take 26 and 28 frames. Dana: "Three runs within a frame or two of each other. That is a number you can trust."' },
          ],
          record: 'Write how you will make sure your home runs reach steady speed before the timing marks.',
          after: 'That is your method. Same marks, same release, three runs a weight, every time.',
        },
      },
      {
        say: "Now turn frames into speed and pennies into force. Copy the two lines; they are your whole data sheet.",
        board: {
          title: 'From raw runs to numbers',
          lines: [
            'time = frames ÷ frame rate        27 ÷ 30 = 0.90 s',
            'speed = mark gap ÷ time           0.40 ÷ 0.90 = 0.44 m/s',
            'mass = cup + pennies - zero run   (kg)',
            'resistance R = mass × 9.81        (N)',
          ],
        },
      },
      {
        solve: {
          title: 'Speed from the video',
          prompt: 'Your marks are 0.40 m apart. On a 30 frames-per-second video, the bow takes 27 frames to go from one mark to the other. What is the hull\'s speed, in m/s? Two decimals.',
          answer: 0.44,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'Time = 27 ÷ 30 seconds.',
            'That is 0.90 s. Speed = 0.40 ÷ 0.90.',
          ],
          solution: 'Time = 27 ÷ 30 = 0.90 s. Speed = 0.40 ÷ 0.90 = 0.444 m/s, about 0.44 m/s.',
          after: 'A frame is a thirtieth of a second, so one frame either way moves the speed about 4 percent. That is why you run three times.',
        },
      },
      {
        solve: {
          title: 'Force from the pennies',
          prompt: 'The cup weighs 2.5 g and holds 8 pennies of 2.5 g each. Your zero run needed 2.5 g. What is the hull\'s resistance R = mass × 9.81, in newtons? (Use mass in kg.)',
          answer: 0.196,
          tolerance: 0.002,
          unit: 'N',
          hints: [
            'Total mass = 2.5 + 8 × 2.5 = 22.5 g. Subtract the 2.5 g zero run.',
            '20 g = 0.020 kg. Multiply by 9.81.',
          ],
          solution: 'Cup + pennies = 2.5 + 20 = 22.5 g. Minus the zero run 2.5 g = 20 g = 0.020 kg. R = 0.020 × 9.81 = 0.196 N.',
          after: 'A fifth of a newton: about the weight of four nickels. Small, but you measured it.',
        },
      },
      {
        check: {
          ask: 'Your three runs at one weight take 27, 27 and 35 frames. What do you do with the 35?',
          replies: ['Average all three anyway', 'Look for a cause, and rerun; drop it only if you find one', 'Keep only the 35', 'Delete it without a word'],
          right: 1,
          why: 'An odd run is a clue. Did the string snag, or the water still move? Rerun it. If you find a cause, note it and leave that run out. Never drop data silently.',
        },
      },
      { say: "Let the water settle between runs, just like the big tank. A minute or two is enough in a bathtub; leftover ripples push the hull about." },
      { say: "Keep the release the same every time: hold the hull at the same start mark, string just tight, and let go without a push." },
      { say: "Write every run in a table as you go: hull, cup mass, frames, time, speed, force, and a notes column. The notes column will save you next week." },
      {
        check: {
          ask: 'Why use three different weights rather than one?',
          replies: ['To see how resistance grows with speed', 'Because one weight would sink the hull', 'To use up the pennies', 'It makes no difference'],
          right: 0,
          why: 'Each weight gives one steady speed. Three weights give three points on the resistance curve, so you can see whether R grows about as V² and compare hulls at the same speed.',
        },
      },
      { pause: 'Any questions so far? Ask about building, ballasting or timing before you start your runs.' },
      {
        note: {
          prompt: 'Draw the empty data table you will fill tonight, with every column, and note your zero-run mass.',
          example: 'Hull | cup mass (g) | run | frames | time (s) | V (m/s) | mass - zero (g) | R (N) | notes. Zero run: 2.5 g.',
        },
      },
      { say: "Tonight: build both hulls, do the zero run, and tow Hull A at three weights, three runs each. Bring the table next time." },
    ],
    recap: [
      'Build both hulls to the same mass and a level trim; ballast low and centered.',
      'A zero run measures the rig friction; subtract it from every run.',
      'Time only the steady stretch: speed = mark gap ÷ (frames ÷ frame rate). Force R = (mass in kg) × 9.81.',
      'Three runs per weight, settled water between runs, and a notes column for anything odd.',
    ],
    words: [
      { term: 'zero run', means: 'a test with no load from the water, to measure the friction in the rig itself' },
      { term: 'trim', means: 'how level a hull floats from bow to stern' },
      { term: 'frame rate', means: 'how many pictures a video takes each second, often 30 or 60' },
      { term: 'outlier', means: 'a reading far from the others, which needs a reason before it is left out' },
    ],
    homework: {
      deed: 'Build two hulls and log nine towing runs of Hull A',
      how: 'Build Hull A and Hull B to the same mass and level trim. Set up the rig in a bathtub or long bin, with tape marks 40 cm apart near the end of the run. Do the zero run. Tow Hull A at three cup weights (for example 10, 20 and 40 g), three runs each, filming each run. Fill your data table with frames, speed and force. Wipe up and empty the water when you finish.',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'oce303-15',
    title: 'Your project: check the data and improve the hull',
    minutes: 14,
    goals: [
      'Check your runs for repeatability and for the V² trend',
      'Compute your hull\'s resistance coefficient and see what dominates it',
      'Test the pointed bow and state the improvement with a number',
    ],
    steps: [
      {
        say: "You have a table of runs for Hull A. Today we check it hard, find what it is really telling you, and then test Hull B against it.",
        board: {
          title: 'Lesson 15: check and improve',
          lines: [
            'Do repeat runs agree?',
            'Does R grow about as V²?',
            'What is CT, and what dominates it?',
            'Hull B: how much better, at the same speed?',
          ],
        },
      },
      { say: "First check: repeats. For each weight, are your three speeds within about 10 percent of each other? If not, find out why before going on." },
      {
        say: "Here is a typical Hull A table, averaged over three runs at each weight, with the zero run already taken off. Compare yours.",
        board: {
          title: 'Hull A, averaged',
          lines: [
            'mass 10 g   R 0.098 N   V 0.32 m/s   R/V² 0.96',
            'mass 20 g   R 0.196 N   V 0.44 m/s   R/V² 1.01',
            'mass 40 g   R 0.392 N   V 0.62 m/s   R/V² 1.02',
            'R/V² nearly constant: R grows about as V²',
          ],
        },
      },
      { say: "Second check: the trend. Divide R by V² for each weight. If the number stays about the same, your hull follows the V² law from lesson one." },
      {
        check: {
          ask: 'Your R/V² values come out 0.96, 1.01 and 1.02. What does the slight rise with speed suggest?',
          replies: ['The scale is broken', 'Wave-making is starting to add as speed rises', 'Water got colder', 'Nothing can be said'],
          right: 1,
          why: 'Pure friction would make R/V² fall a little with speed. A rise means another part is growing faster than V²: wave-making, as Fn heads from 0.19 toward 0.36.',
        },
      },
      {
        say: "Now the resistance coefficient, just as the tank engineer did in lesson five. You need the wetted area of the hull.",
        board: {
          title: 'Hull A coefficient',
          lines: [
            'S = bottom + 2 sides + 2 ends',
            '= 0.30×0.10 + 2×0.30×0.0133 + 2×0.10×0.0133',
            '= 0.0407 m²',
            'CT = R / (½ ρ S V²),  fresh water ρ = 1000',
          ],
        },
      },
      {
        solve: {
          title: 'Your hull\'s CT',
          prompt: 'Hull A has wetted area S = 0.0407 m². At V = 0.44 m/s in fresh water (ρ = 1000) its resistance is R = 0.196 N. Find CT = R / (½ ρ S V²). Give the answer times 1000.',
          answer: 49.7,
          tolerance: 0.5,
          hints: [
            '½ × 1000 × 0.0407 = 20.35. And 0.44² = 0.1936.',
            '20.35 × 0.1936 = 3.940. Then 0.196 ÷ 3.940, times 1000.',
          ],
          solution: '½ρS = 20.35. × V² (0.1936) = 3.940 N. CT = 0.196 ÷ 3.940 = 0.0497, so 49.7 × 10⁻³.',
          after: 'About 0.050. Now compare it with the friction line, and you will see why the bow matters.',
        },
      },
      { say: "The ITTC friction line at this Reynolds number, about 1.3 × 10⁵, gives CF near 0.0077. Friction is only about a sixth of your total." },
      { say: "The rest is the box bow: water piling up, eddies, and waves. That is the good news. The part you can change with shape is the big part." },
      { say: "A note of honesty for your report. Small, slow models often have smooth, laminar flow along much of the hull." },
      { say: "Real tanks fit a trip wire or small studs near the bow to make the flow turbulent, like a ship's. Yours has none, so say so." },
      {
        say: "Now list your error sources before you test Hull B. A report that names its limits is trusted more, not less.",
        board: {
          title: 'Error sources to name',
          lines: [
            'Timing: one frame is about 4% of the speed',
            'Rig friction: the zero run, plus string drag',
            'Tub walls and shallow water raise resistance',
            'Ripples left from the last run',
          ],
        },
      },
      { say: "Shallow water is worth a line too. Fill the tub as deep as is safe; a hull close to the bottom pushes harder against the water." },
      { say: "Now Hull B. Same mass, same trim, same rig, same marks. Change one thing only, the bow. That is what makes the comparison fair." },
      {
        solve: {
          title: 'How much better is the pointed bow?',
          prompt: 'For Hull A, R/V² is about 1.00 (N per (m/s)²). Hull B, with 20 g net in the cup (R = 0.196 N), runs at 0.51 m/s. Find Hull B\'s R/V², then the percent reduction from Hull A\'s 1.00 at the same speed.',
          answer: 24.6,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Hull B: R/V² = 0.196 ÷ 0.51² = 0.196 ÷ 0.2601.',
            'That is 0.754. Reduction = (1.00 - 0.754) ÷ 1.00 × 100.',
          ],
          solution: 'Hull B R/V² = 0.196 ÷ 0.2601 = 0.754. At the same speed its resistance is 0.754 of Hull A\'s, a reduction of 24.6%, about a quarter.',
          after: 'About a quarter less force from a piece of card. Shipyards fight for one percent; you found twenty-five.',
        },
      },
      {
        check: {
          ask: 'For Hull B you also moved the ballast forward. Why is that a problem for your result?',
          replies: ['It is not a problem', 'Two things changed, so you cannot say the bow did it', 'Ballast cannot move', 'It makes the boat lighter'],
          right: 1,
          why: 'Change one thing at a time. With both the bow and the trim changed, the 25 percent could come from either. Put the ballast back and rerun, or test each change alone.',
        },
      },
      { pause: 'Any questions so far? Ask about your own numbers if they look odd: that is what this lesson is for.' },
      {
        explain: {
          ask: 'Explain in your own words why the pointed bow helped so much, using what your CT told you.',
          look: ['friction', 'bow', 'waves', 'eddies', 'CT', 'shape'],
          model: 'Friction was only about a sixth of the total CT. Most of the resistance came from the blunt bow piling up water, making eddies and waves. A pointed bow parts the water gently, so that big part shrank.',
        },
      },
    ],
    recap: [
      'Check repeats first (within about 10%), then the trend: R/V² nearly constant means R grows about as V².',
      'CT = R/(½ρSV²). For a small box hull it is far above the friction line: the bow shape is most of the resistance.',
      'Name your error sources: timing, rig friction, tub walls and shallow water, leftover ripples.',
      'Change one thing at a time; state the improvement at the same speed, with a number.',
    ],
    words: [
      { term: 'repeatability', means: 'how closely repeat runs of the same test agree' },
      { term: 'form drag', means: 'resistance from the hull\'s shape: water piling up and eddies, apart from skin friction and waves' },
      { term: 'turbulence stimulator', means: 'a trip wire or small studs near a model\'s bow that make its flow turbulent like a ship\'s' },
      { term: 'fair comparison', means: 'a test where only the one thing being studied is changed' },
    ],
    homework: {
      deed: 'Tow Hull B, compare it with Hull A, and list your errors',
      how: 'Tow Hull B at the same three weights, three runs each, with the same marks and release. For both hulls, compute speed, R and R/V² for each weight, and Hull A\'s CT at your middle weight. Work out the percent reduction for Hull B at the same speed. Write your error-sources list beside the table. Wipe up and empty the water when you finish.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'oce303-16',
    title: 'Your project: the report, the résumé and what next',
    minutes: 14,
    goals: [
      'Write a short test report that someone else could repeat',
      'Name the project on a résumé and tell it in an interview',
      'Choose a next step in marine hydrodynamics',
    ],
    steps: [
      {
        say: "Last lesson. You planned, built, towed, checked and improved. Now you finish it so someone else can read it, trust it and repeat it.",
        board: {
          title: 'Lesson 16: finish and show',
          lines: [
            'The report: one to two pages',
            'One table, one plot, one clear finding',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: "A test report has a shape that engineers everywhere expect. Use it and your reader finds things at once. Copy it.",
        board: {
          title: 'Test report shape',
          lines: [
            '1 Aim: what you set out to show, with the number',
            '2 Setup: hulls, rig, sizes, a photo or sketch',
            '3 Method: zero run, marks, three runs a weight',
            '4 Results: table and plot of R against V',
            '5 Findings, errors, and what you would do next',
          ],
        },
      },
      { say: "The plot: speed along the bottom, resistance up the side, Hull A and Hull B as two sets of points. The gap between them is your finding, drawn." },
      { say: "Write the finding in one sentence with a number: at 0.44 m/s, the pointed bow needed about 25 percent less force than the box bow." },
      {
        check: {
          ask: 'Which belongs in the Method section, so that a stranger could repeat the test?',
          replies: ['How the bow looked better', 'The mark spacing, frame rate, weights and number of runs', 'Your opinion of the result', 'A list of ships you like'],
          right: 1,
          why: 'Method is the recipe: what you measured, with what, how often. With the mark spacing, frame rate, weights and runs, anyone can redo it and check your numbers.',
        },
      },
      {
        say: "Now link it back to real ships. Froude scaling tells you what full-size boat your model speaks for.",
        board: {
          title: 'What boat is your model?',
          lines: [
            'Model 0.30 m at 1:30 is a 9 m boat',
            'Same Fn: V_ship = V_model × sqrt(30)',
            '0.44 m/s × 5.48 = 2.41 m/s',
            '1 knot = 0.5144 m/s',
          ],
        },
      },
      {
        solve: {
          title: 'Your model as a real boat',
          prompt: 'Your 0.30 m model, towed at 0.44 m/s, stands for a 9 m boat at a scale of 1:30. At the same Froude number, how fast is the boat, in knots? (1 knot = 0.5144 m/s.)',
          answer: 4.68,
          tolerance: 0.05,
          unit: 'knots',
          hints: [
            'V_ship = 0.44 × sqrt(30) = 0.44 × 5.477.',
            'That is 2.41 m/s. Divide by 0.5144.',
          ],
          solution: 'V_ship = 0.44 × 5.477 = 2.410 m/s. 2.410 ÷ 0.5144 = 4.68 knots: a 9 m workboat or barge idling along.',
          after: 'A slow 9 m boat. Remember lesson five, though: the wave part scales this way, the friction part does not.',
        },
      },
      { say: "Put that caveat in your report too. Your model can tell you which bow is better." },
      { say: "It cannot tell you the real boat's power without the friction correction from lesson five." },
      {
        say: "Now the résumé. One line, starting with a verb, with a number in it. Here is the shape.",
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: built, designed, tested, measured',
            'What: a home towing-tank test of two model hulls',
            'How: three speeds, repeat runs, error analysis',
            'Result: a number, like 25% less resistance',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your towing-tank project. Start with a verb, say what you did and how, and give your result as a number.',
          starter: 'Did a boat project.',
          tests: [
            { name: 'between 15 and 45 words', words: [15, 45] },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'starts with a verb, not "I"', lacks: '^\\s*I\\b' },
            { name: 'names resistance', uses: 'resistance', flags: 'i' },
            { name: 'gives a result in percent', uses: '\\d+\\s?(%|percent)' },
            { name: 'says what was tested (hull or model)', uses: 'hull|model', flags: 'i' },
          ],
          hints: [
            'Begin with "Built and ran" or "Designed and tested".',
            'Then: a home towing-tank test of two model hulls at three speeds with repeat runs; a pointed bow cut resistance by about 25% at the same speed.',
          ],
          solution: 'Built and ran a home towing-tank test of two model hulls, measuring resistance at three speeds with repeat runs; a pointed bow cut resistance by about 25% at the same speed.',
          review: 'Starts with an action verb, names the test and the method, and ends on a measured result with a number. No filler words.',
          after: 'That line will start a conversation in any interview for an engineering job.',
        },
      },
      { say: "Put the report and a photo of your rig in a portfolio, on paper or online. A picture of a real test is worth a page of claims." },
      { say: "In an interview, tell it as a story: the question you asked, what you built, the problem you hit and fixed, and the number you found." },
      { say: "The problem you fixed is the best part. Maybe the odd run that turned out to be a snag, or the trim you had to put back. Interviewers listen for that." },
      {
        say: "What next? Here are real, free or cheap steps, depending on where you want to go.",
        board: {
          title: 'What to learn next',
          lines: [
            'MIT OpenCourseWare: 2.20 Marine Hydrodynamics, free',
            'SNAME: student membership, papers, local sections',
            'ITTC Recommended Procedures: how the pros test',
            'CFD: OpenFOAM, free, for flow around hulls',
            'A sailing or rowing club: feel the hull speed',
          ],
        },
      },
      {
        check: {
          ask: 'You want a career designing ship hulls in the U.S. Which is a real later step for engineers who sign off work?',
          replies: ['A captain\'s license', 'The PE exam in naval architecture and marine engineering', 'A pilot\'s license', 'None exists'],
          right: 1,
          why: 'NCEES offers a PE exam in naval architecture and marine engineering. Most take it after an accredited degree, the FE exam and years of work under a PE. Check your state\'s rules.',
        },
      },
      { pause: 'Any questions so far? This is the last chance in this class, so ask anything at all.' },
      {
        note: {
          prompt: 'Write your one-sentence finding and the one thing you would change if you ran the project again.',
          example: 'At 0.44 m/s the pointed bow needed about 25% less force than the box bow. Next time I would use longer marks and a 60 fps video to cut the timing error.',
        },
      },
      { say: "You have done what naval architects do: predict, test, check, improve, report. Thank you for a fine term. Go and build something that floats better." },
    ],
    recap: [
      'A test report: aim, setup, method, results (a table and a plot), findings with errors and next steps.',
      'State the finding with a number at a stated condition; say what the model can and cannot tell you about a real boat.',
      'A résumé line starts with a verb and ends on a measured result; an interview story includes the problem you fixed.',
      'Next steps: MIT OpenCourseWare 2.20, SNAME, ITTC procedures, OpenFOAM, and in the U.S. the PE path.',
    ],
    words: [
      { term: 'test report', means: 'a written record of a test that lets someone else trust it and repeat it' },
      { term: 'method section', means: 'the part of a report that gives the recipe: equipment, steps and how often' },
      { term: 'finding', means: 'the main result, stated plainly with a number and a condition' },
      { term: 'CFD', means: 'computational fluid dynamics: solving the flow around a hull on a computer' },
      { term: 'PE license', means: 'the U.S. Professional Engineer license, granted by each state after exams and experience' },
    ],
    homework: {
      deed: 'Finish your towing-tank report and show it to someone',
      how: 'Write your report in a document, one to two pages: aim, setup with a photo or sketch, method, the results table, a plot of R against V for both hulls, your finding, error sources and next steps. Add your résumé line at the end. Show it to a friend, teacher or family member, and ask them to repeat back your finding. Save the file in your portfolio.',
      link: 'https://ocw.mit.edu',
    },
  },
];

// ───────────────────────── the final test ─────────────────────────
export const EXAM = [
  {
    ask: 'A 25 m boat runs at 5 m/s (g = 9.81). Its Froude number V / sqrt(gL) is closest to:',
    replies: ['0.10', '0.32', '0.64', '1.00'],
    right: 1,
    why: 'sqrt(9.81 × 25) = sqrt(245) = 15.7 m/s. 5 ÷ 15.7 = 0.32. Below 0.4, so it is a displacement hull before the big wave hump.',
  },
  {
    ask: 'A slow, heavy ship moves at low Froude number. Which part of its resistance is largest?',
    replies: ['Wave resistance', 'Air resistance', 'Propeller cavitation', 'Friction along the wetted hull'],
    right: 3,
    why: 'Waves only grow large as the Froude number nears 0.4 and beyond. At low speed, skin friction over the wetted surface is the bulk of the resistance.',
  },
  {
    ask: 'A ship goes faster so its Reynolds number rises. What happens to the friction coefficient Cf in the ITTC line?',
    replies: ['It falls slightly as Re rises', 'It rises with Re', 'It does not depend on Re at all', 'It becomes zero'],
    right: 0,
    why: 'Cf = 0.075 / (log10 Re - 2)². A bigger Re makes the denominator larger, so Cf falls slowly. That is why friction resistance grows a bit less than V².',
  },
  {
    ask: 'A 1:16 scale model matches a ship that does 8 m/s. At what speed should the model be towed to match the Froude number?',
    replies: ['0.5 m/s', '32 m/s', '2 m/s', '8 m/s'],
    right: 2,
    why: 'V scales with the square root of length. The square root of 16 is 4, so the model goes 8 ÷ 4 = 2 m/s. Then the wave pattern is the same as the ship\'s.',
  },
  {
    ask: 'A propeller turns at 3 rev/s, D = 2 m, advancing at 3 m/s. If KT = 0.2 and KQ = 0.03, what is J?',
    replies: ['0.25', '0.50', '0.64', '1.5'],
    right: 1,
    why: 'J = Va / (n D) = 3 ÷ (3 × 2) = 0.5. KT and KQ are read at that J. 0.64 would be an efficiency, not an advance coefficient.',
  },
  {
    ask: 'Why do large ships use big propellers turning slowly?',
    replies: ['A large disc gives the same thrust by speeding more water by less, wasting less energy', 'It is cheaper to build', 'It avoids all wake effects', 'It lowers the ship\'s resistance directly'],
    right: 0,
    why: 'Actuator-disc theory: for the same thrust, a larger area means a smaller speed increase in the slipstream and higher ideal efficiency.',
  },
  {
    ask: 'Bubbles appear on the back of a propeller blade and then collapse, pitting the metal. This is called:',
    replies: ['Slip', 'Wake', 'Cavitation', 'Thrust deduction'],
    right: 2,
    why: 'When blade pressure falls to the vapor pressure of water, vapor bubbles form. They collapse violently on the surface. It erodes the blade, makes noise and drops thrust.',
  },
  {
    ask: 'A ship takes on ballast low in the hull, raising its GM. Its roll period will:',
    replies: ['Get longer', 'Stay the same', 'Double', 'Get shorter'],
    right: 3,
    why: 'Roll period is 2πk / sqrt(g GM), so a larger GM gives a shorter period. A stiff ship rolls quickly, which is safer but harsher for people.',
  },
  {
    ask: 'A ship steams straight into oncoming waves. Compared with the wave period, the period at which it meets crests is:',
    replies: ['Shorter', 'The same', 'Longer', 'Impossible to say'],
    right: 0,
    why: 'Heading into waves, you meet each crest sooner: ωe = ω + ω²V/g, larger than ω. The encounter period is shorter. In following seas it is longer.',
  },
  {
    ask: 'An AUV at 1.5 m/s uses 25.9 W of electric propulsion power. At 3 m/s, and the same Cd and efficiency, propulsion power is about:',
    replies: ['52 W', '104 W', '207 W', '415 W'],
    right: 2,
    why: 'Drag goes with V², power is drag times speed, so power goes with V³. Doubling speed multiplies power by 8: 25.9 × 8 = 207 W.',
  },
  // ── units 2–4 ──
  {
    ask: 'A 1:30 model is tested in a towing tank. Why is its total resistance not simply scaled up by 30³ to get the ship\'s?',
    replies: ['Seawater is lighter than fresh water', 'Wave resistance does not scale', 'The model is towed too slowly', 'The model\'s friction coefficient is much higher than the ship\'s'],
    right: 3,
    why: 'Cube scaling holds for the wave part at equal Froude number. Friction follows Reynolds number, and the small model\'s Cf is over twice the ship\'s, so scaling it whole overpredicts.',
  },
  {
    ask: 'You know the thrust a propeller must give, its diameter and Va, but not its rpm. Which quantity do you compute to find J on the chart?',
    replies: ['KQ / J', 'KT / J² = T / (ρ D² Va²)', 'J × KT', 'η0 × KQ'],
    right: 1,
    why: 'KT and J² both carry n², so KT / J² has no rpm in it. Compute it from T, ρ, D and Va, find the matching J on the chart, then n = Va / (J D).',
  },
  {
    ask: 'Waves of period 10 s come from astern and a slow ship runs with them. Compared with 10 s, the encounter period is:',
    replies: ['Longer', 'Shorter', 'Exactly the same', 'Always zero'],
    right: 0,
    why: 'In following seas, below wave speed, crests catch the ship slowly: ωe = ω - ω²V/g is smaller than ω, so Te is longer. If you get a shorter one, the head-seas sign crept in.',
  },
  {
    ask: 'A 1:50 model has a roll period of 1.24 s. By Froude scaling, the full-size ship\'s roll period is about:',
    replies: ['1.24 s', '62 s', '8.8 s', '0.18 s'],
    right: 2,
    why: 'Times scale with the square root of the scale: 1.24 × sqrt(50) = 1.24 × 7.07 = 8.8 s.',
  },
  {
    ask: 'A ship slows from 14 to 12 knots on a long voyage. Roughly how does the fuel for the whole voyage change?',
    replies: ['It falls about 14%', 'It falls about 37%', 'It does not change', 'It falls about 27%'],
    right: 3,
    why: 'Fuel per day goes about as V³, but the voyage takes longer, so fuel per mile goes as V². (12/14)² = 0.73, a saving of about 27%.',
  },
  {
    ask: 'A tank predicts a ferry needs 1497 kW at the engines in calm water. Why does the design add a sea margin, often 15%?',
    replies: ['To pay the tank', 'Service adds wind, waves and a fouled hull that the tank test did not have', 'Tanks always overpredict', 'To cover the passengers\' luggage'],
    right: 1,
    why: 'The tank and sea trials are for calm water and a clean hull. In service the ship meets weather and its hull fouls. The margin keeps the contract speed possible on an ordinary day.',
  },
  {
    ask: 'A ship\'s power at the same speed has risen slowly and steadily by 8% over a year. The most likely cause is:',
    replies: ['A blade broken off last night', 'A change of crew', 'Fouling on the hull and propeller', 'A faulty clock'],
    right: 2,
    why: 'Fouling builds week by week, so it shows as a steady upward trend in power at the same speed and draft. Sudden damage shows as a step, often with new vibration.',
  },
  {
    ask: 'A crew boat can transfer technicians up to Hs 1.5 m. The site has Hs below 0.5 m 22%, 0.5–1.0 m 31%, 1.0–1.5 m 21% of the time. Its operability is:',
    replies: ['74%', '53%', '21%', '100%'],
    right: 0,
    why: 'Operability is the share of time the sea is within the limit: 22 + 31 + 21 = 74%, about 22 working days in a 30-day month.',
  },
  {
    ask: 'An AUV survey uses side-scan sonar with 50 m range each side. Lines are spaced 50 m apart. What coverage does that give?',
    replies: ['50%', '100%', '400%', '200%: every spot seen twice'],
    right: 3,
    why: 'The swath is 100 m wide. Lines 50 m apart overlap by half, so each spot is seen twice, from two directions. Many hydrographic surveys ask for this 200% coverage.',
  },
  {
    ask: 'In a home falling-weight tow, when does the weight of the cup and coins equal the hull\'s resistance?',
    replies: ['At the moment of release', 'Once the hull moves at steady speed', 'Only when the hull stops', 'Never'],
    right: 1,
    why: 'While the hull speeds up, part of the pull goes into accelerating it. At steady speed the forces balance, so the pull equals the resistance. Time only that steady stretch.',
  },
];
