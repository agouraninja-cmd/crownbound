// ENGR 205 — Fluid Mechanics. Professor Naledi Dlamini, the Flow Lab, in the
// Forge Hall at Ironhold. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr205-1',
    title: 'Pressure, buoyancy and fluid statics',
    minutes: 13,
    goals: [
      'Compute the pressure at a depth in a fluid, gauge and absolute',
      'Use Pascal’s law to find the force a hydraulic jack can lift',
      'Find the buoyant force on a body and decide whether it floats',
    ],
    steps: [
      {
        say: 'Welcome to the Flow Lab. Dive to the bottom of a deep pool and your ears know it first: water pushes, and harder the deeper you go.',
        board: {
          title: 'Fluid Statics',
          lines: [
            'Pressure: force spread over an area',
            'Pressure grows with depth, and only with depth',
            'Pascal’s law: a fluid passes pressure along',
            'Buoyancy: the weight of the fluid pushed aside',
          ],
        },
      },
      { say: 'A fluid is anything that flows: water, oil, air.' },
      { say: 'At rest a fluid cannot hold a sideways, or shear, force. So it pushes straight into every surface it touches. We measure that push as pressure.' },
      {
        say: 'Pressure is force divided by the area it acts on. Copy these down, including the difference between gauge and absolute pressure.',
        board: {
          title: 'Pressure',
          lines: [
            'P = F / A        1 pascal (Pa) = 1 N per m²',
            'One atmosphere: 101,325 Pa = 101.3 kPa = 14.7 psi',
            'Gauge pressure: measured above the atmosphere',
            'Absolute = gauge + atmospheric',
          ],
        },
      },
      {
        check: {
          ask: 'A tire gauge reads 32 psi at sea level. What is the absolute pressure in the tire?',
          replies: ['32 psi', 'About 46.7 psi', 'About 17.3 psi', 'About 14.7 psi'],
          right: 1,
          why: 'Gauge pressure is measured above the air outside, so absolute = gauge + atmospheric = 32 + 14.7 = 46.7 psi. Subtracting is the mix-up, and 14.7 is just the atmosphere.',
        },
      },
      { say: 'Why does pressure grow with depth? Picture a column of water above one square meter of the bottom.' },
      { say: 'The deeper you go, the more water sits on that square.' },
      {
        say: 'The column’s weight is density times gravity times volume. Divide by the area and the area drops out. That leaves a very useful line.',
        board: {
          title: 'Hydrostatic pressure',
          lines: [
            'P = P₀ + ρ g h',
            'Water: ρ = 1000 kg/m³, g = 9.81 m/s²',
            'Each 10 m of water adds about 98 kPa, nearly 1 atm',
            'Example: 10 m down is 98.1 kPa gauge,',
            'so about 199 kPa absolute (101.3 + 98.1)',
          ],
        },
      },
      { say: 'Look at what is missing from the formula: width and shape.' },
      { say: 'A narrow tube of water ten meters tall gives the same pressure at its base as a lake ten meters deep.' },
      {
        solve: {
          title: 'Pressure at the bottom of a dam’s face',
          prompt: 'A dam holds water 30 m deep. What is the gauge pressure at the bottom of the wall? Use ρ = 1000 kg/m³ and g = 9.81 m/s². Give it in kilopascals.',
          answer: 294.3,
          tolerance: 1,
          unit: 'kPa',
          hints: [
            'Gauge pressure is ρ g h with no atmosphere added.',
            '1000 × 9.81 × 30 = 294,300 Pa. Divide by 1000 to get kPa.',
          ],
          solution: 'Gauge pressure = ρ g h = 1000 × 9.81 × 30 = 294,300 Pa = 294.3 kPa, about 3 atmospheres. That is why dams are thickest at the bottom.',
          after: 'About three atmospheres of push on every square meter. Dams are built thick at the base for exactly this reason.',
        },
      },
      {
        say: 'Now Pascal’s law. A pressure applied to a confined fluid shows up unchanged everywhere in it. A hydraulic jack is that idea turned into a machine.',
        board: {
          title: 'Hydraulic jack',
          lines: [
            'Same P everywhere:  F₁ / A₁ = F₂ / A₂',
            'F₂ = F₁ × (A₂ / A₁)',
            'Pistons 2 cm and 20 cm across: area ratio (20/2)² = 100',
            '100 N pushed in gives 10,000 N out',
            'The price: push 100 times farther. Work is conserved.',
          ],
        },
      },
      {
        check: {
          ask: 'A jack has a 4 cm² small piston and a 400 cm² large one. You push the small piston with 50 N. What can the large one lift?',
          replies: ['500 N', '5,000 N', '50 N', '200,000 N'],
          right: 1,
          why: 'The area ratio is 400 / 4 = 100, so the force is 50 × 100 = 5,000 N. Multiplying by 10 would be the ratio of diameters, not of areas.',
        },
      },
      {
        say: 'Buoyancy next. Press a beach ball under water and it shoves back up. Archimedes found the size: the weight of the fluid it pushes aside.',
        board: {
          title: 'Buoyancy',
          lines: [
            'F_B = ρ_fluid × g × V_displaced',
            'Fully under: V_displaced = the object’s whole volume',
            'Floats when weight = F_B (and ρ_object < ρ_fluid)',
            'Fraction under water = ρ_object / ρ_fluid',
            'Ice (917) in fresh water (1000): 92% under',
          ],
        },
      },
      { say: 'Notice that the buoyant force depends on the fluid’s density and the displaced volume, never on what the object is made of.' },
      { say: 'A steel ball and a foam ball of equal size feel the same lift.' },
      { say: 'So why does a steel ship float? Its hull is mostly air. Steel is 7,850 kg/m³, but the whole ship, hull and air together, averages less than water.' },
      { say: 'It sinks until the water it displaces weighs as much as the ship.' },
      {
        lab: {
          title: 'The tank and the floating blocks',
          at: 0,
          intro: 'Come to the demonstration table. Priya has set out a tank with pressure sensors, a jug with side holes, and balls and blocks to try.',
          steps: [
            {
              do: 'Read the three pressure sensors',
              see: 'The sensors at 0.1, 0.2 and 0.3 m read 1.0, 2.0 and 2.9 kPa above the surface pressure. Each extra 10 cm adds about 1 kPa, just as ρ g h says.',
            },
            {
              do: 'Open the jug with three side holes',
              ask: 'Water jets out of holes at three heights. Which jet leaves with the greatest speed?',
              replies: ['The top hole', 'The lowest hole', 'All three the same'],
              right: 1,
              why: 'The deepest hole has the highest pressure behind it, so the water leaves fastest. Next lesson’s Torricelli law makes that exact.',
            },
            {
              do: 'Push a foam ball and a steel ball of equal size under',
              ask: 'Both are fully submerged and the same size. Which feels the larger buoyant force?',
              replies: ['The steel ball', 'The foam ball', 'Both the same'],
              right: 2,
              why: 'Buoyancy is ρ g V of the displaced water, and both displace the same volume. The foam only feels more lifted because it weighs so little.',
            },
            {
              do: 'Float the wooden block, then switch to salt water',
              ask: 'The block floats in fresh water. In salt water, density 1025 kg/m³, how does it ride?',
              replies: ['Lower', 'Higher', 'The same'],
              right: 1,
              why: 'The block’s weight is fixed, so it needs a fixed weight of water displaced. Denser water gives that with less volume, so it rides higher. Ships sit higher in the sea than in a river.',
            },
          ],
          record: 'In your own words: what sets the buoyant force on an object, and what does not?',
          after: 'Buoyancy follows the fluid and the volume, not the material. That one fact explains hulls, submarines and hot-air balloons.',
        },
      },
      {
        solve: {
          title: 'Holding a barrel under water',
          prompt: 'A sealed empty barrel has volume 0.05 m³ and mass 10 kg. How much downward force holds it fully under fresh water? Use ρ = 1000 and g = 9.81. Give newtons.',
          answer: 392.4,
          tolerance: 2,
          unit: 'N',
          hints: [
            'Buoyant force = ρ g V = 1000 × 9.81 × 0.05. Weight = m g.',
            'F_B = 490.5 N and weight = 98.1 N. The hand supplies the difference.',
          ],
          solution: 'F_B = 1000 × 9.81 × 0.05 = 490.5 N up. Weight = 10 × 9.81 = 98.1 N down. Hold-down force = 490.5 − 98.1 = 392.4 N. Under water, a light object wants badly to rise.',
        },
      },
      {
        explain: {
          ask: 'Explain why a steel ship floats while a steel ball sinks, using density and displaced water.',
          look: ['density', 'displace', 'hull', 'air', 'weight'],
          model: 'A ship’s hull encloses a lot of air, so its average density is below water’s. It sinks until the water it displaces weighs as much as the ship. A solid steel ball is denser than water, so even fully under it cannot displace enough.',
        },
      },
      { pause: 'Questions? Gauge versus absolute and the area ratio in a jack are where most people slip. Ask now.' },
      { say: 'Pressure, depth and displaced volume: that is statics. Next time the fluid moves, and pressure starts trading with speed.' },
    ],
    recap: [
      'Pressure is force per area. Gauge pressure is measured above the atmosphere: absolute = gauge + 101.3 kPa.',
      'In a fluid at rest, pressure grows with depth only: P = P₀ + ρ g h. Shape and width do not matter.',
      'Pascal’s law: pressure passes through a confined fluid, so a jack gives F₂ = F₁ (A₂ / A₁), paid for in distance.',
      'Buoyant force = ρ_fluid g V_displaced. An object floats when it displaces its own weight of fluid.',
    ],
    words: [
      { term: 'pascal', means: 'the unit of pressure: one newton of force on one square meter' },
      { term: 'gauge pressure', means: 'pressure measured above the surrounding atmosphere' },
      { term: 'absolute pressure', means: 'gauge pressure plus atmospheric pressure' },
      { term: 'hydrostatic pressure', means: 'the pressure in a fluid at rest, ρ g h below the surface' },
      { term: 'Pascal’s law', means: 'pressure applied to a confined fluid reaches every part of it equally' },
      { term: 'buoyancy', means: 'the upward force of a fluid, equal to the weight of the fluid displaced' },
    ],
    homework: {
      deed: 'Measure how much of a floating object sits under water',
      how: 'Float a cork, an ice cube or a piece of wood in a glass of water. Mark the waterline with a pen or measure heights with a ruler to estimate the fraction under. For an ice cube it should be near 92%. Then try salt water and note the change.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr205-2',
    title: 'Conservation of mass and Bernoulli’s equation',
    minutes: 14,
    goals: [
      'Use continuity, A₁v₁ = A₂v₂, to find a speed or a flow rate',
      'Apply Bernoulli’s equation to a pipe, a tank and a Pitot tube',
      'Say when Bernoulli’s equation is allowed and when it is not',
    ],
    steps: [
      {
        say: 'Thumb over a garden hose, and the water jets out farther. Same water, smaller opening, faster stream. That is conservation of mass.',
        board: {
          title: 'Fluids in Motion',
          lines: [
            'Continuity: what flows in must flow out',
            'Bernoulli: pressure, speed and height trade off',
            'Both assume steady, incompressible flow',
            'Bernoulli also assumes no friction',
          ],
        },
      },
      { say: 'Flow rate Q is the volume passing a point each second, in cubic meters per second. If a fluid moves at speed v through an area A, then Q = A v.' },
      {
        say: 'Water is almost incompressible, so the same volume passes every section of a pipe each second. That gives continuity. Copy the example.',
        board: {
          title: 'Continuity',
          lines: [
            'Q = A v        A₁ v₁ = A₂ v₂',
            'Pipe narrows from 10 cm to 5 cm across: area ÷ 4',
            'So speed × 4: 2 m/s becomes 8 m/s',
            'Q = π(0.05)²(2) = 0.0157 m³/s = 15.7 L/s',
            'Check: π(0.025)²(8) = 0.0157 m³/s  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'A river 20 m wide and 2 m deep flows at 1 m/s. It narrows to 10 m wide, still 2 m deep. How fast does it flow there?',
          replies: ['0.5 m/s', '1 m/s', '2 m/s', '4 m/s'],
          right: 2,
          why: 'The cross-section area halves, so the speed doubles: 40 m² × 1 = 20 m² × 2 = 40 m³/s. Same flow, a narrower channel, a faster current.',
        },
      },
      { say: 'Now energy. A bucket of water at the top of a hill can fall, or it can be pushed by pressure, or it can be moving.' },
      { say: 'Bernoulli says those three kinds add up to a constant.' },
      {
        say: 'Here is the equation, per unit volume. Each term is an energy per cubic meter, which is the same as a pressure.',
        board: {
          title: 'Bernoulli’s equation',
          lines: [
            'P + ½ ρ v² + ρ g z = constant',
            'pressure + kinetic + height, along a streamline',
            'Allowed: steady, incompressible, no friction, no pump',
            'Same height: faster flow means lower pressure',
            'Same speed: higher up means lower pressure',
          ],
        },
      },
      { say: 'That second line is the surprising one. In a horizontal pipe, where the water speeds up the pressure falls.' },
      { say: 'The fluid’s push is spent on making it go faster.' },
      {
        say: 'Here it is on a real section, a Venturi: a pipe that narrows and then widens, with a pressure tap at each place.',
        board: {
          title: 'Example: a Venturi',
          lines: [
            'Water, horizontal. v₁ = 2 m/s (wide), v₂ = 8 m/s (narrow)',
            'P₁ − P₂ = ½ ρ (v₂² − v₁²)',
            '= ½ (1000)(64 − 4) = 30,000 Pa',
            'The narrow throat reads 30 kPa lower',
          ],
        },
      },
      {
        check: {
          ask: 'In that horizontal Venturi the wide section reads 200 kPa at 2 m/s. What does the throat read at 8 m/s?',
          replies: ['230 kPa', '200 kPa', '170 kPa', '140 kPa'],
          right: 2,
          why: 'The drop is ½ρ(v₂² − v₁²) = 30 kPa, and it is a drop, not a gain: 200 − 30 = 170 kPa. Faster water carries less pressure.',
        },
      },
      {
        lab: {
          title: 'Squeezing the airstream',
          at: 1,
          intro: 'Come to the wind tunnel. Priya has fitted a narrowed test section and smoke streams, with a manometer joining a wide tap and a narrow one.',
          steps: [
            {
              do: 'Start the fan and watch the smoke',
              see: 'The streams run in parallel lines. Where the tunnel narrows they crowd closer together, which is how you see the flow squeezed into less area.',
            },
            {
              do: 'Compare the speed in the narrow part',
              ask: 'The narrow section has half the area of the wide one. How fast is the air there?',
              replies: ['Half as fast', 'The same speed', 'Twice as fast'],
              right: 2,
              why: 'Continuity: A₁v₁ = A₂v₂. Half the area means double the speed. The crowded smoke lines are the picture of it.',
            },
            {
              do: 'Read the manometer across the two taps',
              ask: 'Its liquid climbs higher on the narrow-section side. What does that say about the pressure there?',
              replies: ['It is lower than in the wide part', 'It is higher than in the wide part', 'It is the same'],
              right: 0,
              why: 'Liquid is pushed up the side with less pressure on it. Faster air carries lower pressure, so the narrow tap reads low. That is Bernoulli measured, not just drawn.',
            },
            {
              do: 'Put in the Pitot tube: it reads 600 Pa',
              ask: 'A Pitot tube measures ½ρv². Air density is 1.2 kg/m³. About how fast is the air?',
              replies: ['22.4 m/s', '31.6 m/s', '500 m/s'],
              right: 1,
              why: 'v = √(2 × 600 / 1.2) = √1000 = 31.6 m/s. Leaving out the 2 gives 22.4, and 500 forgets the square root. Aircraft airspeed indicators work this way.',
            },
          ],
          record: 'In your own words: how did the smoke, the manometer and the Pitot tube each show a different side of the same flow?',
          after: 'Smoke showed the speed, the manometer showed the pressure, and the Pitot tube turned pressure back into speed. Same law, three views.',
        },
      },
      {
        say: 'One more standard case: a tank draining through a hole. The surface barely moves and sits at atmospheric pressure. So does the jet.',
        board: {
          title: 'Torricelli’s law',
          lines: [
            'Surface and jet both at atmospheric pressure',
            'So  ½ ρ v² = ρ g h',
            'v = √(2 g h)      the speed of a free fall of height h',
            'Hole 2 m below the surface: v = √(2 × 9.81 × 2) = 6.26 m/s',
          ],
        },
      },
      {
        solve: {
          title: 'A draining tank',
          prompt: 'A hole opens in a tank wall 5 m below the water surface. How fast does the water leave the hole? Use `v = √(2 g h)` with g = 9.81 m/s².',
          answer: 9.9,
          tolerance: 0.1,
          unit: 'm/s',
          hints: [
            'Multiply: 2 × 9.81 × 5 = 98.1.',
            'Take the square root of 98.1.',
          ],
          solution: 'v = √(2 g h) = √(2 × 9.81 × 5) = √98.1 = 9.9 m/s, about 22 mph. Notice that the density cancelled: oil would leave at the same speed.',
        },
      },
      {
        solve: {
          title: 'Pressure at a narrow throat',
          prompt: 'Water flows horizontally and speeds up from 3 m/s to 9 m/s. How much does the pressure drop between the two points? Use ρ = 1000 kg/m³. Give kilopascals.',
          answer: 36,
          tolerance: 0.2,
          unit: 'kPa',
          hints: [
            'ΔP = ½ ρ (v₂² − v₁²), with the speeds squared first.',
            '81 − 9 = 72. Then ½ × 1000 × 72 = 36,000 Pa.',
          ],
          solution: 'ΔP = ½ ρ (v₂² − v₁²) = ½ × 1000 × (81 − 9) = ½ × 1000 × 72 = 36,000 Pa = 36 kPa.',
          after: 'Speed is squared in the energy: triple the speed and the ½ρv² term grows ninefold.',
        },
      },
      { say: 'Be careful where you use this. Bernoulli ignores friction, so it is poor for long pipes.' },
      { say: 'It does not hold across a pump. And for air near the speed of sound it fails too.' },
      {
        note: {
          prompt: 'In your own words: what are the conditions for Bernoulli’s equation, and what trade does it describe?',
          example: 'Steady, incompressible flow along a streamline with no friction and no pump. Where the speed rises, the pressure falls (at the same height), because the energy per volume stays constant.',
        },
      },
      { pause: 'Questions? Anyone who has ever said that a wing works “because Bernoulli” should ask now. We will fix that story in lesson four.' },
      { say: 'Continuity tells you the speeds, Bernoulli tells you the pressures.' },
      { say: 'Next, real pipes, where friction ruins the tidy constant, and pumps put the energy back.' },
    ],
    recap: [
      'Continuity: Q = A v is the same at every section, so A₁v₁ = A₂v₂. Half the area means double the speed.',
      'Bernoulli: P + ½ρv² + ρgz is constant along a streamline in steady, incompressible, frictionless flow.',
      'At the same height, faster flow means lower pressure. A Pitot tube turns ½ρv² into an airspeed.',
      'Torricelli: a hole a depth h below the surface lets water out at v = √(2gh). Friction, pumps and near-sonic air break the rules.',
    ],
    words: [
      { term: 'flow rate', means: 'the volume of fluid passing a point each second, Q = A v' },
      { term: 'continuity', means: 'the rule that mass in equals mass out, so A₁v₁ = A₂v₂ for water' },
      { term: 'streamline', means: 'the path a small bit of fluid follows in steady flow' },
      { term: 'Bernoulli’s equation', means: 'energy per volume stays constant along a streamline: P + ½ρv² + ρgz' },
      { term: 'Venturi', means: 'a pipe that narrows to speed up the flow and lower the pressure' },
      { term: 'Pitot tube', means: 'a probe that senses the pressure of the moving fluid to find its speed' },
    ],
    homework: {
      deed: 'Time a faucet to find its flow rate, then its jet speed',
      how: 'Run a tap into a measuring cup or a one-liter bottle for 10 seconds with a timer. Divide the volume by the seconds for Q. Measure the opening’s diameter with a ruler and compute v = Q / A. Then pinch the flow and see how it changes.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr205-3',
    title: 'Pipe flow, friction and pumps',
    minutes: 14,
    goals: [
      'Tell laminar from turbulent flow with the Reynolds number',
      'Find the pressure lost to friction in a pipe with Darcy–Weisbach',
      'Size a pipe and compute the power a pump needs',
    ],
    steps: [
      {
        say: 'Water leaves a reservoir and runs a mile through a pipe. Bernoulli says it keeps its pressure. It never does: rubbing on the wall costs energy.',
        board: {
          title: 'Real Pipes',
          lines: [
            'Friction costs pressure along every pipe',
            'Laminar or turbulent? The Reynolds number says',
            'Darcy–Weisbach: how much pressure is lost',
            'A pump puts the energy back',
          ],
        },
      },
      { say: 'First, what kind of flow is it? The Reynolds number compares the fluid’s momentum to its stickiness. Big means momentum wins and the flow churns.' },
      {
        say: 'Copy the number and the ranges. Water at room temperature has a kinematic viscosity of about one millionth of a square meter per second.',
        board: {
          title: 'Reynolds number',
          lines: [
            'Re = ρ v D / μ = v D / ν',
            'Water near 20 °C: ν ≈ 1.0 × 10⁻⁶ m²/s',
            'Laminar: Re below about 2,300',
            'Turbulent: Re above about 4,000',
            '2 m/s in a 5 cm pipe: Re = 2 × 0.05 / 10⁻⁶ = 100,000',
          ],
        },
      },
      {
        check: {
          ask: 'An oil with 100 times water’s kinematic viscosity runs through the same pipe at the same speed. What happens to Re?',
          replies: ['It rises 100 times', 'It falls to one hundredth', 'It stays the same', 'It falls to one tenth'],
          right: 1,
          why: 'Re = v D / ν. A 100 times larger ν with the same v and D divides Re by 100. Thick fluids tend to stay smooth and layered.',
        },
      },
      { say: 'Laminar flow slides in neat layers. Turbulent flow is full of eddies that mix and drag. Almost every water and air pipe you will design is turbulent.' },
      {
        say: 'Darcy and Weisbach found the pressure lost to friction. It grows with length and speed squared, and shrinks with a wider pipe.',
        board: {
          title: 'Darcy–Weisbach',
          lines: [
            'ΔP = f (L / D)(ρ v² / 2)      h_f = f (L / D)(v² / 2g)',
            'f: friction factor. Laminar f = 64 / Re',
            'Turbulent f is about 0.01 to 0.04 (Moody chart)',
            'f = 0.02, L = 100 m, D = 0.1 m, v = 2 m/s, water:',
            'ΔP = 0.02 × 1000 × 2000 = 40,000 Pa = 40 kPa (4.1 m of head)',
          ],
        },
      },
      { say: 'Here is the engineer’s lever. At a fixed flow, a pipe twice as wide has one quarter of the speed. Friction goes with speed squared over diameter.' },
      {
        check: {
          ask: 'A pipeline carries the same flow, but you double its diameter. Assume f barely changes. How does the friction loss change?',
          replies: ['Halves', 'Falls by 4 times', 'Falls by 16 times', 'Falls by about 32 times'],
          right: 3,
          why: 'Speed drops 4 times, so v² drops 16 times, and the 1/D factor halves it again: a 32-fold cut. Pipe diameter is the strongest dial a designer has.',
        },
      },
      {
        solve: {
          title: 'Friction in a supply line',
          prompt: 'Water flows at 1 m/s through a 250 m pipe of diameter 0.05 m. Take f = 0.025 and ρ = 1000 kg/m³. What is the friction pressure loss in kilopascals?',
          answer: 62.5,
          tolerance: 0.5,
          unit: 'kPa',
          hints: [
            'ΔP = f (L / D)(ρ v² / 2). L / D = 250 / 0.05 = 5000.',
            'ρ v² / 2 = 500 Pa. Then 0.025 × 5000 × 500 = 62,500 Pa.',
          ],
          solution: 'L / D = 5000. ρ v² / 2 = 1000 × 1 / 2 = 500 Pa. ΔP = 0.025 × 5000 × 500 = 62,500 Pa = 62.5 kPa.',
        },
      },
      {
        lab: {
          title: 'The pressure gauges along a pipe',
          at: 0,
          intro: 'Come to the demonstration table. The flow bench has a long pipe with gauges at equal spacing. Priya will start the pump.',
          steps: [
            {
              do: 'Start the pump and read the gauges',
              see: 'With water running, the gauges read 300, 250 and 200 kPa at equal distances along the same pipe. The pressure falls in even steps as the water rubs the wall.',
            },
            {
              do: 'Predict the next gauge in the same pipe',
              ask: 'A fourth gauge sits another equal step down the same pipe. What will it read?',
              replies: ['150 kPa', '175 kPa', '225 kPa'],
              right: 0,
              why: 'In a uniform pipe the friction loss per length is constant, so each equal step costs 50 kPa: 300, 250, 200, 150.',
            },
            {
              do: 'Close the valve at the end halfway',
              ask: 'The flow slows. What do the gauges do?',
              replies: ['All readings fall', 'The steps between gauges grow', 'The upstream readings rise'],
              right: 2,
              why: 'The valve now takes pressure at the far end. With less flow the friction in the pipe shrinks, so the line sits closer to the pump’s pressure: readings rise and the steps shrink.',
            },
            {
              do: 'Switch the pump off',
              see: 'The needles sink and meet, the water stops, and every gauge shows the same small number: the height of the supply tank’s water.',
            },
          ],
          record: 'In your own words: why does pressure fall in even steps along a uniform pipe, and what would make it fall faster?',
          after: 'Even steps in a uniform pipe, steeper ones in a narrower pipe. That slope is what pumps have to overcome.',
        },
      },
      {
        say: 'Fittings cost pressure too. A valve, an elbow or a sudden narrowing each adds a loss of K times v² over 2g. Engineers add them to the pipe’s own loss.',
      },
      {
        say: 'Now the pump. It adds head: energy per weight, in meters of water. The head must lift the water and beat the friction. Copy the formulas.',
        board: {
          title: 'Pump head and power',
          lines: [
            'Head needed: H = Δz + h_f   (lift plus friction)',
            'Power into the water: P = ρ g Q H',
            'Shaft power: P_shaft = ρ g Q H / η',
            '0.02 m³/s at 30 m head: 1000 × 9.81 × 0.02 × 30 = 5.9 kW',
            'At η = 70%, the motor must give 8.4 kW',
          ],
        },
      },
      { say: 'Where does a pump actually run? Its head drops as flow rises, while the pipe’s needed head climbs with flow, since friction grows as flow squared.' },
      { say: 'They cross at the operating point.' },
      {
        solve: {
          title: 'The pump’s motor',
          prompt: 'A pump lifts 0.01 m³/s of water against a total head of 20 m. Its efficiency is 65%. What shaft power does it need, in watts? Use ρ = 1000 and g = 9.81.',
          answer: 3018,
          tolerance: 10,
          unit: 'W',
          hints: [
            'Power into the water is ρ g Q H = 1000 × 9.81 × 0.01 × 20.',
            'That is 1,962 W. Divide by the efficiency, 0.65.',
          ],
          solution: 'P = ρ g Q H = 1000 × 9.81 × 0.01 × 20 = 1,962 W into the water. Shaft power = 1,962 / 0.65 = 3,018 W, about 3 kW.',
          after: 'Three kilowatts to lift a bucket of water per second twenty meters. Pumps are real energy bills.',
        },
      },
      { say: 'Sizing a pipe for a given flow starts with a target speed, usually 1 to 3 m/s for water.' },
      { say: 'Then D = √(4Q / (π v)). For 20 L/s at 2 m/s that is 0.113 m, so pick a size near it.' },
      {
        explain: {
          ask: 'Explain why a very long pipeline needs pumps along its route, even on level ground.',
          look: ['friction', 'pressure', 'drop', 'pump', 'length'],
          model: 'Friction with the wall steadily drops the pressure along the pipe, in proportion to its length. On level ground there is no lift, but the pressure still falls, so pumps at intervals add the energy back to keep the water moving.',
        },
      },
      { pause: 'Questions? Keep the two formulas close: friction loss with f, L, D, v, and pump power with ρ g Q H over efficiency.' },
      { say: 'You can now size a pipe and a pump. Last lesson: what a fluid does to something moving through it, and why a wing holds a plane up.' },
    ],
    recap: [
      'The Reynolds number Re = vD/ν tells the regime: laminar below about 2,300, turbulent above about 4,000.',
      'Friction loss: ΔP = f (L/D)(ρv²/2). For a fixed flow, doubling the diameter cuts the loss about 32 times.',
      'A pump must supply head H = Δz + h_f, and its shaft power is ρ g Q H / η.',
      'The pump curve falls with flow, the system curve rises, and they cross at the operating point.',
    ],
    words: [
      { term: 'Reynolds number', means: 'a ratio of inertia to viscosity that predicts laminar or turbulent flow' },
      { term: 'laminar flow', means: 'smooth flow in neat layers, at low Reynolds numbers' },
      { term: 'turbulent flow', means: 'churning, eddying flow, at high Reynolds numbers' },
      { term: 'friction factor', means: 'the dimensionless number f in the Darcy–Weisbach equation' },
      { term: 'head', means: 'energy per unit weight of fluid, measured as a height in meters' },
      { term: 'operating point', means: 'the flow and head where the pump curve crosses the system curve' },
    ],
    homework: {
      deed: 'Find the pump’s hidden work in a real water system',
      how: 'Look up your home’s water pressure (a typical U.S. house is 40 to 80 psi) or read your sump pump or fountain pump label for watts and flow. Then use ρ g Q H to estimate the power the water actually receives, and compare it to the label.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr205-4',
    title: 'Drag, lift and boundary layers',
    minutes: 14,
    goals: [
      'Estimate drag and lift with ½ρv²CA and see how they scale with speed',
      'Explain a boundary layer and why a flow separates',
      'Say why a wing stalls and compute a stall speed',
    ],
    steps: [
      {
        say: 'Hold your hand out of a moving car’s window. Flat to the wind, it is shoved back. Tilt it up, and it rises. Drag and lift, no equipment.',
        board: {
          title: 'Forces from Moving Fluid',
          lines: [
            'Drag: the push along the flow, against the motion',
            'Lift: the push across the flow',
            'Both: ½ ρ v² × coefficient × area',
            'Boundary layer: where the trouble starts',
          ],
        },
      },
      {
        say: 'Engineers write both forces in one pattern. The coefficients come from wind tunnels and hold steady over a wide range of speeds.',
        board: {
          title: 'Drag and lift',
          lines: [
            'F_D = ½ ρ v² C_D A       F_L = ½ ρ v² C_L S',
            'Air at sea level: ρ ≈ 1.2 kg/m³',
            'A = frontal area, S = wing area',
            'Speed squared: double v, forces ×4, power ×8',
          ],
        },
      },
      { say: 'The power to overcome drag is force times speed. Since force goes with v², power goes with v³.' },
      { say: 'That is why a headwind and highway speeds feel so costly.' },
      {
        say: 'A concrete case. A car with a drag coefficient of 0.30 and a frontal area of 2.2 m², cruising at 30 m/s, about 67 miles an hour.',
        board: {
          title: 'Example: a car',
          lines: [
            'F = ½ (1.2)(30²)(0.30)(2.2) = 356 N',
            'Power = F v = 356 × 30 = 10.7 kW',
            'At 60 m/s: force 1,426 N, power about 86 kW',
            'Twice the speed, eight times the power',
          ],
        },
      },
      {
        check: {
          ask: 'You pedal a bike at 5 m/s, then at 10 m/s on a calm day. About how much more power goes into fighting the air?',
          replies: ['2 times', '4 times', '8 times', '16 times'],
          right: 2,
          why: 'Drag force quadruples, and you cover the ground twice as fast, so the power to push through the air goes up eight times. That is v³.',
        },
      },
      {
        solve: {
          title: 'A cyclist’s drag',
          prompt: 'A road cyclist has C_D A = 0.35 m² (the product of the drag coefficient and frontal area). How big is the air drag at 10 m/s, with ρ = 1.2 kg/m³? Give newtons.',
          answer: 21,
          tolerance: 0.2,
          unit: 'N',
          hints: [
            'F = ½ ρ v² (C_D A). Compute v² first: 100.',
            '0.5 × 1.2 × 100 = 60, then × 0.35.',
          ],
          solution: 'F = ½ × 1.2 × 10² × 0.35 = 60 × 0.35 = 21 N. The power is 21 × 10 = 210 W, which is a hard but steady effort for a strong rider.',
        },
      },
      { say: 'Where does the drag come from? Two places. Skin friction is the rubbing on the surface.' },
      { say: 'Pressure drag comes from the wake: low pressure behind a blunt body, high in front.' },
      { say: 'Streamlining shrinks the wake. Typical C_D: flat plate facing the flow 1.2, sphere 0.5, car 0.25 to 0.35, teardrop strut under 0.1.' },
      { say: 'Why is the wake worse behind a blunt body? Start at the surface. Fluid touching a wall does not slip.' },
      { say: 'It is stuck there, at speed zero, and the speed climbs across a thin layer.' },
      {
        say: 'That thin layer is the boundary layer. If pressure rises downstream, the slow fluid at the wall runs out of energy and peels away: separation.',
        board: {
          title: 'The boundary layer',
          lines: [
            'No-slip: speed is zero at the surface',
            'It reaches the free-stream speed over a thin layer',
            'Rising pressure downstream can stall the layer',
            'Separation: flow leaves the surface and a wake forms',
          ],
        },
      },
      {
        check: {
          ask: 'A golf ball’s dimples make its boundary layer turbulent. Why does that cut its drag at high speed?',
          replies: [
            'Dimples reduce the ball’s weight',
            'A turbulent layer hugs the ball longer, so the wake is smaller',
            'Dimples make the surface smoother',
            'A turbulent layer has no skin friction',
          ],
          right: 1,
          why: 'A turbulent layer has more energy near the wall, so it stays attached farther around the ball. A smaller wake means far less pressure drag. Skin friction actually rises a little.',
        },
      },
      {
        say: 'Now lift. A wing meets the air at a slight tilt, its angle of attack. It turns the air downward, so the air pushes the wing up. Newton’s third law.',
      },
      {
        say: 'The same fact seen as pressure: air moves faster over the top, so the pressure there is lower than underneath. Beware one popular myth.',
        board: {
          title: 'How a wing lifts',
          lines: [
            'The wing deflects air downward, so air pushes it up',
            'Lower pressure above, higher below: the same fact',
            'MYTH: “the two airstreams meet at the back at the same time”',
            'They don’t. The top air gets there first.',
            'C_L grows with angle of attack, until stall',
          ],
        },
      },
      {
        lab: {
          title: 'Tilting the wing',
          at: 1,
          intro: 'Come to the wind tunnel. Priya has mounted the model wing on a balance that reads lift, with smoke streams running past it.',
          steps: [
            {
              do: 'Set the wing level and start the fan',
              see: 'The smoke streams slide smoothly along both sides of the wing and rejoin behind it with only a thin wake. The balance reads a small lift.',
            },
            {
              do: 'Tilt to about 8 degrees',
              ask: 'The smoke behind the wing bends downward and the lift reading rises. What does that bend show?',
              replies: ['The wing is throwing air downward', 'The fan is slowing down', 'The wing is getting heavier'],
              right: 0,
              why: 'The air leaves the wing heading downward, so the wing was pushed upward. A downward turn of the flow and an upward lift are the same thing.',
            },
            {
              do: 'Keep tilting past 15 degrees',
              see: 'Suddenly the smoke breaks away from the top surface in swirls. The wake becomes wide and messy. The lift reading falls sharply and the drag reading jumps. The wing has stalled.',
            },
            {
              do: 'Predict the cause of the drop',
              ask: 'Why did the lift collapse when the smoke let go of the top surface?',
              replies: ['The air got faster', 'The boundary layer separated', 'The air got denser'],
              right: 1,
              why: 'At a steep angle the boundary layer on top can no longer stay attached. It separates, the low pressure over the wing disappears, and lift falls. The fan did not change at all.',
            },
            {
              do: 'Swap in a flat disk and then a teardrop of the same width',
              ask: 'Both have the same frontal area. Which one reads the smaller drag?',
              replies: ['The disk', 'The teardrop', 'They match'],
              right: 1,
              why: 'The teardrop’s tapered tail keeps the flow attached and leaves a small wake. The disk leaves a huge wake. Same frontal area, many times the drag for the disk.',
            },
          ],
          record: 'In your own words: what happened to the smoke at stall, and why did it cost the wing its lift?',
          after: 'A stall is about angle, not speed. Pilots recover by lowering the nose and reattaching the flow.',
        },
      },
      {
        say: 'Lift holds a plane up only if it equals the weight. Set L = W and solve for speed: the slowest a wing can fly, the stall speed.',
        board: {
          title: 'Stall speed',
          lines: [
            'Level flight: lift = weight, ½ ρ v² C_L S = W',
            'v = √( 2 W / (ρ S C_L) )',
            'Use C_L,max: the wing’s best lift before it stalls',
            'Example: L = ½(1.2)(50²)(0.5)(16) = 12,000 N',
            'That lifts a mass of about 1,220 kg',
          ],
        },
      },
      {
        solve: {
          title: 'How slowly can it fly?',
          prompt: 'A light plane weighs 10,000 N with wing area 16 m² and C_L,max = 1.6. Using ρ = 1.2 kg/m³, find its stall speed in level flight. Use `v = √(2W / (ρ S C_L))`.',
          answer: 25.5,
          tolerance: 0.3,
          unit: 'm/s',
          hints: [
            'The bottom is ρ S C_L = 1.2 × 16 × 1.6 = 30.72.',
            '2W / 30.72 = 20,000 / 30.72 = 651. Take the square root.',
          ],
          solution: 'v = √(2W / (ρ S C_L)) = √(20,000 / (1.2 × 16 × 1.6)) = √(20,000 / 30.72) = √651 = 25.5 m/s, about 57 mph.',
          after: 'About 57 miles an hour. Flaps raise C_L,max, which is why planes land slowly with them down.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell skin friction and pressure drag apart, and why does a stall happen?',
          example: 'Skin friction is rubbing on the surface. Pressure drag is from the wake behind a blunt body. A wing stalls when the boundary layer separates at a steep angle of attack and the lift collapses.',
        },
      },
      { pause: 'Questions? That is the whole course in miniature: statics, flow, friction, and forces on a body. Ask about anything that is still blurry.' },
      { say: 'Wings, ships, pipes and dams all obey those four lessons.' },
      { say: 'Go out and watch water drain or a bird bank into the wind. You now know what you are looking at.' },
    ],
    recap: [
      'Drag and lift are ½ ρ v² times a coefficient and an area. Doubling speed multiplies the force by 4 and the power by 8.',
      'A boundary layer is the thin zone where speed climbs from zero at the wall. Separation makes a wake, and the wake makes pressure drag.',
      'A wing turns air downward and runs at lower pressure on top. The equal-transit-time story is a myth.',
      'A wing stalls when its flow separates at too steep an angle, and the stall speed is √(2W / (ρ S C_L,max)).',
    ],
    words: [
      { term: 'drag', means: 'the force on a body along the flow, opposing its motion through the fluid' },
      { term: 'lift', means: 'the force on a body across the flow, such as a wing holding up a plane' },
      { term: 'boundary layer', means: 'the thin layer of fluid next to a surface where speed rises from zero' },
      { term: 'separation', means: 'the flow peeling away from a surface and leaving a wake behind a body' },
      { term: 'angle of attack', means: 'the angle between a wing and the oncoming air' },
      { term: 'stall', means: 'the sudden loss of lift when flow separates at a high angle of attack' },
    ],
    homework: {
      deed: 'Estimate the air drag on your own bike or car',
      how: 'Look up the drag coefficient for your car (usually 0.25 to 0.35) and estimate its frontal area (about 2 to 2.5 m² for a car). Compute ½ρv²C_DA at 15 m/s and at 30 m/s. Notice the factor of four, and multiply by speed for the power.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A swimming pool is 4 m deep. What is the gauge pressure at the bottom? Use ρ = 1000 kg/m³ and g = 9.81 m/s².',
    replies: ['4.0 kPa', '39.2 kPa', '140.5 kPa', '392 kPa'],
    right: 1,
    why: 'Gauge pressure = ρ g h = 1000 × 9.81 × 4 = 39,240 Pa = 39.2 kPa. Adding the atmosphere (101.3) gives 140.5 kPa, which is the absolute pressure.',
  },
  {
    ask: 'A hydraulic press has a 5 cm² input piston and a 250 cm² output piston. You push the input with 20 N. What force does the output give?',
    replies: ['20 N', '400 N', '1,000 N', '5,000 N'],
    right: 2,
    why: 'The area ratio is 250 / 5 = 50, so the force is 20 × 50 = 1,000 N. Pascal’s law moves the same pressure, and area decides the force.',
  },
  {
    ask: 'A 0.01 m³ block is fully submerged in oil of density 800 kg/m³. What buoyant force acts on it? Use g = 9.81 m/s².',
    replies: ['98.1 N', '8.0 N', '785 N', '78.5 N'],
    right: 3,
    why: 'F_B = ρ g V = 800 × 9.81 × 0.01 = 78.5 N. Using water’s density would give 98.1 N. The force is set by the fluid it is in.',
  },
  {
    ask: 'Water at 1.5 m/s runs in a pipe 8 cm across. It then enters a section 4 cm across. How fast does it flow there?',
    replies: ['6 m/s', '3 m/s', '12 m/s', '0.75 m/s'],
    right: 0,
    why: 'Area goes with the diameter squared, so halving the diameter divides the area by 4 and multiplies the speed by 4: 1.5 × 4 = 6 m/s.',
  },
  {
    ask: 'Water flows horizontally at 5 m/s and 150 kPa. Further on it slows to 3 m/s. What is the pressure there? Use ρ = 1000 kg/m³.',
    replies: ['142 kPa', '158 kPa', '150 kPa', '166 kPa'],
    right: 1,
    why: 'ΔP = ½ ρ (v₁² − v₂²) = ½ × 1000 × (25 − 9) = 8,000 Pa. Slower flow regains pressure: 150 + 8 = 158 kPa.',
  },
  {
    ask: 'Syrup (ν = 1.0 × 10⁻³ m²/s) flows at 0.2 m/s through a 1 cm tube. Which description fits?',
    replies: [
      'Turbulent, because syrup is thick',
      'Turbulent, because Re is below 2,300',
      'Cannot tell without the pipe length',
      'Laminar, because Re is about 2',
    ],
    right: 3,
    why: 'Re = v D / ν = 0.2 × 0.01 / 0.001 = 2, far below 2,300, so the flow is laminar. Length does not enter the Reynolds number.',
  },
  {
    ask: 'In a long turbulent pipe you double the flow speed, keeping everything else (including f) the same. What happens to the friction pressure loss?',
    replies: ['It doubles', 'It rises 3 times', 'It rises 4 times', 'It rises 8 times'],
    right: 2,
    why: 'Friction loss goes with v², so doubling the speed makes it four times as large. That is why fast flows in small pipes cost so much energy.',
  },
  {
    ask: 'A pump moves 0.05 m³/s of water against a head of 10 m at 80% efficiency. What shaft power does it need? Use ρ = 1000 and g = 9.81.',
    replies: ['About 6.1 kW', 'About 3.9 kW', 'About 4.9 kW', 'About 9.8 kW'],
    right: 0,
    why: 'Power into the water = ρ g Q H = 1000 × 9.81 × 0.05 × 10 = 4,905 W. Dividing by 0.80 gives 6,131 W. Forgetting the efficiency gives 4.9 kW.',
  },
  {
    ask: 'A truck has C_D = 0.6 and frontal area 8 m². At 25 m/s in air of density 1.2 kg/m³, what is the drag force?',
    replies: ['900 N', '3,600 N', '1,800 N', '45,000 N'],
    right: 2,
    why: 'F = ½ ρ v² C_D A = 0.5 × 1.2 × 625 × 0.6 × 8 = 1,800 N. Dropping the ½ would double it to 3,600 N.',
  },
  {
    ask: 'A pilot raises the nose and the lift suddenly collapses though the speed is unchanged. What has happened?',
    replies: [
      'The wing has become heavier',
      'The angle of attack passed the stall angle, so the flow separated',
      'The air has become less dense',
      'The wing’s area has shrunk',
    ],
    right: 1,
    why: 'Past a critical angle the boundary layer on top separates, the low pressure there vanishes and lift drops. The speed, weight and area have not changed.',
  },
];
