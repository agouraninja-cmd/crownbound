// OCE 303 — Marine Hydrodynamics & Propulsion. Professor Yusuf Tarhan, the Wing &
// Wave Room, in the Survey Hall. Four lessons and the final test; the shape is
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
];
