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
          solution: 'v = √(2 g h) = √(2 × 9.81 × 5) = √98.1 = 9.9 m/s, about 22 mph. Notice that the density canceled: oil would leave at the same speed.',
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr205-5',
    title: 'Manometers and the force on a flat gate',
    minutes: 13,
    goals: [
      'Read a U-tube manometer and turn the height difference into a pressure',
      'Find the force on a flat vertical gate with F = ρ g h_c A',
      'Say where that force acts and catch the usual mistakes',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the tools. Now you use them until they are yours, on the kind of cases engineers really get.',
        board: {
          title: 'Statics, practiced',
          lines: [
            'Pressure at depth: P = ρ g h (gauge)',
            'Manometer: pressure read from a height of liquid',
            'Flat wall: F = P_avg × area = ρ g h_c A',
            'h_c = depth of the middle (the centroid)',
            'The force acts BELOW the middle',
          ],
        },
      },
      { say: 'Two jobs today. First, reading a manometer. Second, finding the force of water on a gate. Both are just P = ρ g h, used carefully.' },
      { say: 'A manometer is a U-shaped tube holding a liquid. Technicians use them to read small air pressures in ducts and gas lines, with no electronics.' },
      {
        say: 'Here are the rules for reading one. Copy them down. They never change, whatever the liquid.',
        board: {
          title: 'Reading a manometer',
          lines: [
            'Same liquid, same level: same pressure',
            'Pressure is higher on the side where the liquid is LOWER',
            'P_gauge = ρ g Δh, with Δh the height difference',
            'Mercury: ρ = 13,600 kg/m³.  Water: 1000 kg/m³',
            '1 mm of mercury = 133 Pa',
          ],
        },
      },
      { say: 'Example. One leg of a mercury U-tube is open to the air. The other is on a gas tank. The mercury stands 12 cm higher in the open leg.' },
      {
        say: 'The tank pushes its own leg down, so the tank is above atmospheric. How much? ρ g Δh = 13,600 × 9.81 × 0.12 = 16.0 kPa gauge.',
      },
      {
        check: {
          ask: 'A U-tube has one leg open to the air. The other leg is on a duct. The liquid is higher in the duct’s leg. What does that say about the duct?',
          replies: [
            'Its pressure is above the atmosphere',
            'Its pressure is below the atmosphere',
            'Its pressure equals the atmosphere',
            'Nothing, you need the liquid’s name first',
          ],
          right: 1,
          why: 'The higher-pressure side pushes its liquid down. Here the duct’s liquid is pulled UP, so the duct is below atmospheric, like a fan pulling suction. The liquid’s name only sets the number.',
        },
      },
      {
        solve: {
          title: 'A ventilation duct on a water manometer',
          prompt: 'A U-tube holds water. One leg is open to the air, the other is on a ventilation duct. The water stands 4.0 cm higher on the open side. What is the duct’s gauge pressure? Use ρ = 1000 kg/m³ and g = 9.81 m/s². Give pascals.',
          answer: 392.4,
          tolerance: 3,
          unit: 'Pa',
          hints: [
            'Gauge pressure is ρ g Δh. Change 4.0 cm into meters first.',
            '1000 × 9.81 × 0.04 = 392.4. The open side is higher, so the duct is above atmospheric.',
          ],
          solution: 'Δh = 0.04 m. P = ρ g Δh = 1000 × 9.81 × 0.04 = 392.4 Pa gauge. That is about 1.6 inches of water column, a normal size for ductwork.',
          after: 'About 1.6 inches of water column. Heating and cooling technicians read numbers that small every day.',
        },
      },
      {
        say: 'Now a gate. Picture a flat vertical gate in a canal wall, water on one side and air on the other. How hard does the water push on it?',
        board: {
          title: 'Force on a flat gate',
          lines: [
            'Pressure is 0 at the surface, ρ g H at the bottom',
            'It grows in a straight line, so the AVERAGE is at the middle',
            'F = ρ g h_c A    (h_c = depth of the gate’s middle)',
            'Top at the surface, height H: acts at 2/3 H deep',
          ],
        },
      },
      { say: 'Use gauge pressure for a gate. The air presses on the dry side too, so the atmosphere cancels out.' },
      {
        say: 'Worked case. A gate 2 m wide and 3 m tall, top edge at the surface. The middle is 1.5 m down, the area is 6 m². F = 1000 × 9.81 × 1.5 × 6 = 88.3 kN.',
        board: {
          title: 'Example: canal gate, 2 m × 3 m',
          lines: [
            'h_c = 1.5 m      A = 2 × 3 = 6 m²',
            'F = 1000 × 9.81 × 1.5 × 6 = 88,290 N',
            'Acts at 2/3 × 3 = 2.0 m below the surface',
            'That is 0.5 m BELOW the middle of the gate',
          ],
        },
      },
      {
        check: {
          ask: 'A 4 m² gate has its top at the surface. The pressure at its bottom is 60 kPa gauge. What is the force on it?',
          replies: ['240 kN', '120 kN', '60 kN', '30 kN'],
          right: 1,
          why: 'The pressure runs from 0 at the top to 60 at the bottom, so the average is 30 kPa. 30 kPa × 4 m² = 120 kN. Using the bottom pressure for the whole gate gives 240 kN, double the truth.',
        },
      },
      { say: 'That was the most common mistake: using the bottom pressure over the whole area.' },
      { say: 'Two more slips. Forgetting to turn centimeters into meters, and using a tilted gate’s length instead of its vertical depth.' },
      { say: 'A habit that catches all three: before you finish, ask whether the answer is about the right size. A canal gate should push with tens of kilonewtons.' },
      {
        check: {
          ask: 'The gate is 3 m tall and its top edge is at the surface. Where does the single resultant force act?',
          replies: ['At the middle, 1.5 m down', 'At 2 m down', 'At the bottom, 3 m down', 'At the surface'],
          right: 1,
          why: 'There is more pressure low on the gate, so the force sits lower than the middle. For a top at the surface it acts 2/3 of the way down: 2 m. That matters when you size the hinges.',
        },
      },
      {
        solve: {
          title: 'A sluice gate below the surface',
          prompt: 'A vertical gate is 1.2 m wide and 2.0 m tall. Its top edge is 1.0 m below the water surface. Find the force of the water on it in kilonewtons. Use ρ = 1000 and g = 9.81.',
          answer: 47.1,
          tolerance: 0.5,
          unit: 'kN',
          hints: [
            'The middle is 1.0 + 1.0 = 2.0 m below the surface. The area is 1.2 × 2.0.',
            'F = 1000 × 9.81 × 2.0 × 2.4 = 47,088 N.',
          ],
          solution: 'h_c = 1.0 + 2.0/2 = 2.0 m. A = 1.2 × 2.0 = 2.4 m². F = ρ g h_c A = 1000 × 9.81 × 2.0 × 2.4 = 47,088 N = 47.1 kN. The top is not at the surface, so the 2/3 rule does not apply.',
          after: 'Good. Notice you did not need the 2/3 rule here. That rule is only for a top edge at the surface.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you will follow every time you find the force on a flat gate, in your own words.',
          example: 'Find the depth to the middle, find the pressure there, multiply by the area, then mark the force below the middle.',
        },
      },
      { pause: 'Questions? If the center-of-pressure idea still feels slippery, ask now. Next time we practice moving water.' },
      { say: 'Next time, Bernoulli with height changes, and the little tube that tells a pilot how fast the plane is going.' },
    ],
    recap: [
      'A manometer reads P = ρ g Δh. The liquid stands lower on the side with the higher pressure.',
      'The force on a flat gate is F = ρ g h_c A, with h_c the depth of the gate’s middle. Use gauge pressure.',
      'The force acts below the middle. With the top at the surface it acts 2/3 of the way down.',
      'Common slips: bottom pressure over the whole area, centimeters left in the sum, a tilted gate’s length used as depth.',
    ],
    words: [
      { term: 'manometer', means: 'a U-shaped tube of liquid that measures pressure from a height difference' },
      { term: 'centroid', means: 'the geometric middle of a shape' },
      { term: 'resultant force', means: 'the one force that has the same effect as the whole spread of pressure' },
      { term: 'center of pressure', means: 'the point where the resultant of a fluid’s pressure acts' },
      { term: 'inches of water column', means: 'a pressure unit used for air: about 249 pascals' },
    ],
    homework: {
      deed: 'Find the water force on your bathtub or sink plug',
      how: '1. Plug a tub or a sink and fill it to a depth you can measure. Measure the depth h with a ruler, in meters. 2. Measure the plug’s diameter D and find its area A = π D² / 4. 3. Compute F = ρ g h A. Use 1000 and 9.81. 4. Compare it with something you know: a gallon of milk weighs about 37 N. 5. Write the numbers on a page or in a note and keep it.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr205-6',
    title: 'Bernoulli with height, and the pitot tube',
    minutes: 14,
    goals: [
      'Solve a pipe problem that mixes continuity, speed, height and pressure',
      'Find airspeed from a pitot tube reading',
      'Know when Bernoulli is the wrong tool',
    ],
    steps: [
      {
        say: 'Last unit, Bernoulli was a new idea. Today it is a routine. We solve in the same four steps every time, so you never lose your place.',
        board: {
          title: 'A routine for Bernoulli problems',
          lines: [
            '1  Pick two points. Know most numbers at each.',
            '2  Continuity gives the speeds: A₁v₁ = A₂v₂',
            '3  P₁ + ½ρv₁² + ρgz₁ = P₂ + ½ρv₂² + ρgz₂',
            '4  Work in pascals, meters and m/s. Solve for P₂.',
          ],
        },
      },
      { say: 'Step one matters most. Choose two points where you know the speed, the pressure or the height, so only one thing is left unknown.' },
      { say: 'Step four is where marks are lost. If a pressure is in kPa or psi, change it to pascals before you add it to ½ρv².' },
      { say: 'A common error: using the pipe diameters, not the areas, in continuity. We will see that in the worked case.' },
      {
        say: 'Worked case. Water flows up a pipe. At point 1 it is 10 cm across, 2 m/s and 200 kPa gauge. Point 2 is 5 cm across and 3 m higher.',
        board: {
          title: 'Worked case: a reducer going uphill',
          lines: [
            'v₂ = 2 × (10/5)² = 8 m/s      (areas, so squared)',
            'P₂ = P₁ + ½ρ(v₁² − v₂²) − ρ g Δz',
            '= 200,000 + 500 × (4 − 64) − 9810 × 3',
            '= 200,000 − 30,000 − 29,430',
            '= 140,570 Pa ≈ 140.6 kPa gauge',
          ],
        },
      },
      { say: 'Read the answer as a story. The water gave up 30 kPa to speed up and 29 kPa to climb, so the pressure fell from 200 to about 141.' },
      { say: 'Every term has a physical meaning. If you cannot say what a term means, you probably put it in with the wrong sign.' },
      {
        check: {
          ask: 'In that worked case the diameter halves. By what factor does the water speed up?',
          replies: ['2', '4', '8', '1/4'],
          right: 1,
          why: 'Continuity uses area, and area goes with the diameter squared. Half the diameter is a quarter of the area, so the water is four times as fast: 2 m/s becomes 8 m/s.',
        },
      },
      {
        solve: {
          title: 'A reducer going uphill, your turn',
          prompt: 'Water flows up a pipe. Point 1: 12 cm across, speed 2.5 m/s, 220 kPa gauge. Point 2: 6 cm across and 4 m higher. Find the gauge pressure at point 2 in kPa. Use ρ = 1000 and g = 9.81.',
          answer: 133.9,
          tolerance: 0.8,
          unit: 'kPa',
          hints: [
            'Halving the diameter makes the speed four times as great: v₂ = 10 m/s.',
            'P₂ = 220,000 + 500 × (6.25 − 100) − 9810 × 4.',
          ],
          solution: 'v₂ = 2.5 × 4 = 10 m/s. P₂ = 220,000 + ½ × 1000 × (2.5² − 10²) − 1000 × 9.81 × 4 = 220,000 − 46,875 − 39,240 = 133,885 Pa ≈ 133.9 kPa.',
          after: 'Right. The two drops, 46.9 for speed and 39.2 for height, add up to the loss from 220.',
        },
      },
      { say: 'A way to check your own work: pressure should fall when the pipe narrows or climbs.' },
      { say: 'It should rise when the pipe widens or drops. If it does the opposite, look for a sign error.' },
      {
        say: 'Now the pitot tube. Air hits a small opening head-on and stops there. All its ½ρv² turns into extra pressure, called the stagnation pressure.',
        board: {
          title: 'The pitot tube',
          lines: [
            'Stagnation: P₀ = P_static + ½ρv²',
            'Measure the difference: ΔP = P₀ − P_static',
            'Then  v = √( 2 ΔP / ρ )',
            'Air near sea level: ρ ≈ 1.2 kg/m³',
          ],
        },
      },
      { say: 'Every airliner has them on its nose, and so do many race cars and weather instruments. A slow, simple measurement of speed, with no moving parts.' },
      {
        check: {
          ask: 'A pitot tube in a wind tunnel reads ΔP = 540 Pa in air (ρ = 1.2). Which speed is right?',
          replies: ['30 m/s', '21 m/s', '45 m/s', '900 m/s'],
          right: 0,
          why: 'v = √(2 × 540 / 1.2) = √900 = 30 m/s. Forgetting the 2 gives 21 m/s, and forgetting the square root gives 900.',
        },
      },
      {
        solve: {
          title: 'Airspeed from a pitot tube',
          prompt: 'A small drone’s pitot tube reads a pressure difference of 300 Pa. The air density is 1.2 kg/m³. How fast is the drone flying? Give meters per second.',
          answer: 22.4,
          tolerance: 0.3,
          unit: 'm/s',
          hints: [
            'Use v = √(2 ΔP / ρ).',
            '2 × 300 / 1.2 = 500. Take the square root.',
          ],
          solution: 'v = √(2 ΔP / ρ) = √(2 × 300 / 1.2) = √500 = 22.4 m/s, about 50 mph.',
        },
      },
      {
        say: 'Know when Bernoulli is the wrong tool. It leaves out friction, so it fails over long pipes. It breaks across a pump, and near the speed of sound.',
        board: {
          title: 'When Bernoulli fails',
          lines: [
            'Long pipes: friction loss matters (Lesson 3)',
            'Across a pump or turbine: energy is added or taken',
            'Fast gas flow near the speed of sound: density changes',
            'Honest use: short, smooth, steady, one stream',
          ],
        },
      },
      {
        explain: {
          ask: 'A friend says “the pressure in a pipe always rises when the water slows down.” When is that right, and what else matters?',
          look: ['height', 'friction', 'pressure', 'speed', 'Bernoulli'],
          model: 'In a level pipe with little friction it is right: slower water means higher pressure, because the kinetic energy turns back into pressure. If the pipe also climbs, the height takes some, and friction takes pressure away as well.',
        },
      },
      { pause: 'Questions? If any step of the routine feels shaky, say so now. Nothing here is hard once the order is automatic.' },
      { say: 'Next time we put friction and pumps through the same treatment: a whole system, start to finish.' },
    ],
    recap: [
      'Bernoulli routine: pick two points, use continuity for speeds, write the equation in pascals, solve for the one unknown.',
      'Halving a pipe’s diameter makes the speed four times as great, because speed follows area, and area follows diameter squared.',
      'A pitot tube gives v = √(2 ΔP / ρ). Air is about 1.2 kg/m³ near sea level.',
      'Bernoulli ignores friction and pumps, so it suits short, smooth, steady flows only.',
    ],
    words: [
      { term: 'stagnation pressure', means: 'the pressure where moving fluid is brought to rest: static plus ½ρv²' },
      { term: 'pitot tube', means: 'a tube facing the flow that measures stagnation pressure, used to find speed' },
      { term: 'static pressure', means: 'the pressure of a fluid measured without moving with or against the flow' },
      { term: 'reducer', means: 'a pipe fitting that narrows the pipe' },
    ],
    homework: {
      deed: 'Time a hose or tap, then compute its speed and pressure drop',
      how: '1. Fill a 1-liter bottle or jug from a tap or hose and time it with your phone. That gives Q in liters per second: 1 liter is 0.001 m³. 2. Measure the opening’s diameter with a ruler or the width of a coin. 3. Find the speed v = Q / A, with A = π D² / 4. 4. Work out ½ρv² in pascals. 5. Write what you got and one sentence on whether Bernoulli is a good tool for the whole house plumbing.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr205-7',
    title: 'A whole pumping system, start to finish',
    minutes: 14,
    goals: [
      'Carry a pipe-and-pump problem from flow rate to motor power',
      'Count fittings and valves with loss coefficients',
      'Spot the pipe size that wastes the most energy',
    ],
    steps: [
      {
        say: 'Today is a full system, the way a pump designer does it. One flow, one pipe, some fittings and a lift. We want the motor power at the end.',
        board: {
          title: 'The six steps of a pump problem',
          lines: [
            '1  Q (m³/s) → speed v = Q / A',
            '2  Re = v D / ν: is it turbulent?   3  f from a chart',
            '4  h_f = f (L / D) v² / 2g',
            '5  H = Δz + h_f + fitting losses',
            '6  P_shaft = ρ g Q H / η',
          ],
        },
      },
      { say: 'Notice step four. It is the friction loss from Lesson 3 divided by ρ g, so it comes out in meters of water, which we call head.' },
      { say: 'Head is the pump designer’s favorite unit. A pump that gives 30 m of head lifts water 30 m, whatever the flow is.' },
      {
        say: 'Worked case. We pump 4 liters a second through 200 m of 5 cm pipe and lift the water 15 m. Take f = 0.025.',
        board: {
          title: 'Worked case: 4 L/s through 200 m of 5 cm pipe',
          lines: [
            'A = π(0.025)² = 0.001963 m²     v = 0.004/A = 2.04 m/s',
            'Re = 2.04 × 0.05 / 1.0×10⁻⁶ ≈ 100,000: turbulent',
            'v²/2g = 0.2115 m',
            'h_f = 0.025 × (200/0.05) × 0.2115 = 21.2 m',
            'H = 15 + 21.2 = 36.2 m',
          ],
        },
      },
      {
        say: 'Look at that. The lift is 15 m, but friction adds 21 m more. A long thin pipe costs more than the climb.',
      },
      {
        say: 'Finish it. Power into the water is ρ g Q H = 1000 × 9.81 × 0.004 × 36.2 = 1.42 kW. At 60 percent efficiency the shaft needs 2.37 kW.',
        board: {
          title: 'Power for that system',
          lines: [
            'Power into the water = ρ g Q H',
            '= 1000 × 9.81 × 0.004 × 36.2 = 1,420 W',
            'Shaft power = 1,420 / 0.60 = 2,370 W',
            'Pipe loss is paid for in electricity, every hour',
          ],
        },
      },
      {
        check: {
          ask: 'The same flow now runs through a pipe of twice the diameter, with the same f. About how does the friction loss h_f change?',
          replies: ['Falls to half', 'Falls to a quarter', 'Falls to 1/32', 'Does not change'],
          right: 2,
          why: 'At a fixed flow, v falls to a quarter, so v² falls to 1/16, and the extra diameter in L/D halves it again. 1/16 × 1/2 = 1/32. Bigger pipe costs more, but it saves a lot of pumping.',
        },
      },
      {
        solve: {
          title: 'The same job in a wider pipe',
          prompt: 'Redo the worked case with a 7.5 cm pipe. Same 4 L/s, same 200 m, same 15 m lift, but f = 0.022. What total head H is needed? Use g = 9.81. Give meters.',
          answer: 17.45,
          tolerance: 0.2,
          unit: 'm',
          hints: [
            'A = π(0.0375)² = 0.004418 m², so v = 0.004 / A ≈ 0.905 m/s.',
            'h_f = 0.022 × (200/0.075) × v²/2g, with v²/2g ≈ 0.0418 m. Then add the 15 m.',
          ],
          solution: 'A = 0.004418 m². v = 0.905 m/s, v²/2g = 0.0418 m. h_f = 0.022 × 2667 × 0.0418 = 2.45 m. H = 15 + 2.45 = 17.45 m. The wider pipe cuts the friction from 21.2 m to 2.5 m.',
          after: 'The head fell from 36 m to 17 m. That is why designers do not choose the smallest pipe that works.',
        },
      },
      {
        say: 'Now fittings. Elbows, valves and bends each cost a little head. We give each a number K and write the loss as K v²/2g.',
        board: {
          title: 'Minor losses',
          lines: [
            'Loss for each fitting: h = K × v² / 2g',
            '90° elbow: K ≈ 0.9 (a middle value; 0.3 to 1.5 by type)',
            'Fully open gate valve: K ≈ 0.2',
            'Fully open globe valve: K ≈ 10',
            'Add the K values, then multiply by v²/2g',
          ],
        },
      },
      {
        say: 'Add them. Two elbows and a globe valve make K = 0.9 + 0.9 + 10 = 11.8. At 2.04 m/s that is 11.8 × 0.2115 = 2.5 m of head.',
      },
      { say: 'A way to feel that size: how much straight pipe would cost the same head? Set f (L/D) = K, so L = K D / f.' },
      { say: 'For 5 cm pipe at f = 0.025: L = 11.8 × 0.05 / 0.025 = 23.6 m. Two elbows and one globe valve cost as much as 24 m of pipe.' },
      {
        check: {
          ask: 'A fully open globe valve has K = 10. A fully open gate valve has K = 0.2. At the same speed, how do their losses compare?',
          replies: [
            'They are about the same',
            'The gate valve loses 5 times as much',
            'The globe valve loses 50 times as much',
            'The globe valve loses 2 times as much',
          ],
          right: 2,
          why: 'The loss is K v²/2g with the same v, so the ratio is the ratio of K: 10 / 0.2 = 50. A globe valve makes the water turn, which is why you choose a gate or ball valve when you want the flow to run free.',
        },
      },
      { say: 'Time to see it on a real bench. A bench shows what a formula only states, so watch the pressure numbers as the flow changes.' },
      {
        lab: {
          title: 'The pump and pipe flow bench',
          at: 0,
          intro: 'Come over to the flow bench. Priya has a pump pushing water through a pipe with pressure taps, a flow meter and a valve at the end.',
          steps: [
            {
              do: 'Run at a low flow and read the pressure taps',
              see: 'Water runs at 1 L/s. The taps along the pipe read 120, 114 and 108 kPa: a steady drop of 6 kPa for each section of pipe.',
            },
            {
              do: 'Double the flow to 2 L/s and read them again',
              ask: 'The pipe is rough and the flow is turbulent. About how big is the drop for each section now?',
              replies: ['12 kPa', '24 kPa', '6 kPa'],
              right: 1,
              why: 'In turbulent flow with f roughly fixed, the loss goes with v², so doubling the flow quadruples the drop: 6 × 4 = 24 kPa. A bench shows it far better than a formula does.',
            },
            {
              do: 'Close the end valve halfway at 2 L/s',
              ask: 'What happens to the flow, and where does the pressure go?',
              replies: [
                'The flow falls, and the pressure drop across the valve rises',
                'The flow rises, and the pressure drop falls',
                'Nothing changes, since the pump is unchanged',
              ],
              right: 0,
              why: 'A partly closed valve adds a large K to the system. The pump now works against more resistance, so the flow falls and a big share of the pressure is lost across the valve.',
            },
          ],
          record: 'In your own words: why does doubling the flow cost four times the pressure drop?',
          after: 'That is the system’s own curve, and the next lesson’s pump has to meet it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a thin pipe make a pump work harder than the height it lifts the water?',
          look: ['friction', 'speed', 'diameter', 'head', 'square'],
          model: 'In a thin pipe the water must move fast, and friction grows with the square of the speed and falls with a bigger diameter. So friction can add more head than the lift, and the pump pays for it in power every hour.',
        },
      },
      { pause: 'Questions? The six steps and the K values are worth copying out twice. Ask about any one that blurs.' },
      { say: 'Next, how people paid to do this get it right on a real job. First up: reading a pump curve for a client.' },
    ],
    recap: [
      'A pump problem has six steps: Q to speed, Re, f, friction head, total head, shaft power ρ g Q H / η.',
      'In a long thin pipe friction can cost more than the lift. Doubling the diameter cuts h_f by about 32 times.',
      'Fittings cost K v²/2g each. A globe valve (K ≈ 10) costs about 50 times what an open gate valve does.',
      'In turbulent flow the pressure drop follows v², so doubling the flow quadruples it.',
    ],
    words: [
      { term: 'head', means: 'energy per unit weight of water, written as a height in meters or feet' },
      { term: 'friction head', means: 'the head lost to rubbing in a pipe, h_f = f (L / D) v² / 2g' },
      { term: 'minor loss', means: 'the loss at a fitting, written K v² / 2g' },
      { term: 'loss coefficient', means: 'the K that sets how much head a fitting costs' },
      { term: 'system curve', means: 'the head a piping system needs at each flow' },
    ],
    homework: {
      deed: 'Size the friction head of a real hose or pipe you can measure',
      how: '1. Pick a garden hose, or any run of pipe or tubing you can measure. Measure its length L and its inside diameter D, and estimate how many liters per second come out of it by timing a bucket. 2. Compute v = Q / A and v²/2g. 3. Use f = 0.03 for a hose and compute h_f = f (L/D) v²/2g in meters. 4. Write down how big the loss is compared with one meter of height.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr205-8',
    title: 'Drag, lift and the units that trip people up',
    minutes: 13,
    goals: [
      'Convert miles per hour to meters per second before using a formula',
      'Find the power an object spends fighting drag',
      'Balance weight against drag to find a terminal speed',
    ],
    steps: [
      {
        say: 'Forces on bodies are where unit mistakes cost the most. A formula with v² turns a ten percent error into twenty. Today we build habits to stop it.',
        board: {
          title: 'Drag and lift, practiced',
          lines: [
            'F_D = ½ ρ v² C_D A       Power = F_D × v',
            'Convert first: 1 mph = 0.447 m/s, 1 km/h = 0.278 m/s',
            'Doubling speed: force × 4, power × 8',
            'Terminal speed: weight = drag',
          ],
        },
      },
      { say: 'The habit: write every speed in meters per second before you put it into a formula.' },
      { say: 'Do the conversion on its own line, so you can find it later when something looks wrong.' },
      {
        say: 'Worked case. A car, C_D = 0.30, frontal area 2.2 m², goes 60 mph. First, 60 × 0.447 = 26.8 m/s.',
        board: {
          title: 'Worked case: a car at 60 mph',
          lines: [
            'v = 60 × 0.44704 = 26.8 m/s',
            'F_D = ½ × 1.2 × 26.8² × 0.30 × 2.2',
            '= 0.6 × 719 × 0.66 = 285 N',
            'Power = 285 × 26.8 = 7.6 kW',
          ],
        },
      },
      { say: 'That 7.6 kW is the engine power spent only on pushing the air aside, about ten horsepower.' },
      { say: 'Every horsepower you spend on drag comes out of the gas tank. That is why highway speed limits show up in a car’s fuel economy.' },
      {
        check: {
          ask: 'A car’s speed goes from 40 mph to 60 mph, a factor of 1.5. By what factor does the drag force rise, with C_D the same?',
          replies: ['1.5', '2.25', '3.4', '9'],
          right: 1,
          why: 'Drag follows v², so 1.5² = 2.25. The power follows v³, so it would rise by 1.5³ = 3.4. Reading the question carefully tells you which one is asked for.',
        },
      },
      {
        solve: {
          title: 'A cyclist’s power against the wind',
          prompt: 'A cyclist’s drag area is C_D A = 0.35 m². She rides at 10 m/s in still air with ρ = 1.2. How much power does she spend on air drag alone, in watts?',
          answer: 210,
          tolerance: 3,
          unit: 'W',
          hints: [
            'C_D A is already given together, so F = ½ ρ v² (C_D A).',
            'F = 0.5 × 1.2 × 100 × 0.35 = 21 N. Power is F × v.',
          ],
          solution: 'F = ½ × 1.2 × 10² × 0.35 = 21 N. Power = F v = 21 × 10 = 210 W. A fit rider can hold about 200 watts for a long ride, so 10 m/s is near the limit.',
          after: 'About 36 km/h. That is why cyclists tuck down and wear tight clothes: they lower C_D A.',
        },
      },
      {
        say: 'Terminal speed is a fine use of the same formula. A falling body speeds up until drag equals weight. Then the net force is zero.',
        board: {
          title: 'Terminal speed',
          lines: [
            'At terminal speed: drag = weight',
            '½ ρ v² C_D A = m g',
            'v = √( 2 m g / (ρ C_D A) )',
            'Smaller C_D A, or more mass: faster',
          ],
        },
      },
      {
        check: {
          ask: 'A skydiver pulls her arms and legs in so that her C_D A gets smaller. What happens to her terminal speed?',
          replies: ['It gets lower', 'It gets higher', 'It stays the same', 'She stops falling'],
          right: 1,
          why: 'C_D A sits under the square root. A smaller value means less drag at any speed, so she must fall faster before drag equals her weight. Skydivers dive head-down on purpose to go faster.',
        },
      },
      {
        solve: {
          title: 'A skydiver’s terminal speed',
          prompt: 'A skydiver of mass 80 kg falls with C_D = 1.0 and a frontal area of 0.7 m². Air density is 1.2 kg/m³. Find the terminal speed in meters per second. Use g = 9.81.',
          answer: 43.2,
          tolerance: 0.5,
          unit: 'm/s',
          hints: [
            'Use v = √( 2 m g / (ρ C_D A) ).',
            '2 × 80 × 9.81 = 1569.6 and ρ C_D A = 1.2 × 1.0 × 0.7 = 0.84.',
          ],
          solution: 'v = √(2 × 80 × 9.81 / (1.2 × 1.0 × 0.7)) = √(1569.6 / 0.84) = √1868.6 = 43.2 m/s, about 97 mph. A real skydiver lying flat falls near 55 m/s, so these inputs are a rough estimate.',
        },
      },
      {
        say: 'Lift gets the same care. A wing flying level needs lift equal to weight. The slowest speed it can fly is the stall speed, set by C_L,max.',
        board: {
          title: 'Stall speed',
          lines: [
            'Level flight: ½ ρ v² C_L S = W',
            'v_stall = √( 2 W / (ρ S C_L,max) )',
            'Heavier plane: stall speed is higher',
            'High altitude: ρ is lower, so stall speed is higher',
          ],
        },
      },
      { say: 'Example. A light plane weighs 8000 N, has 10 m² of wing and C_L,max = 1.6.' },
      { say: 'Then v = √(16,000 / (1.2 × 10 × 1.6)) = √833 = 28.9 m/s, about 65 mph.' },
      {
        check: {
          ask: 'The same plane flies from sea level to a high airport, where the air is thinner. What happens to its stall speed in true airspeed?',
          replies: ['It falls', 'It rises', 'It stays the same', 'It becomes zero'],
          right: 1,
          why: 'Density ρ is in the bottom of the formula, so less dense air means a higher stall speed. That is why pilots take extra care on hot days at high airports.',
        },
      },
      { say: 'Before the last question, one honest note: these are estimates. Real C_D values come from tests, and they shift with speed and shape.' },
      {
        explain: {
          ask: 'In your own words: why does a mistake in converting mph to m/s matter more than most unit slips?',
          look: ['square', 'v²', 'force', 'power', 'convert'],
          model: 'Speed is squared in drag and lift and cubed in power, so any error in speed is magnified. Converting mph to m/s on its own line, before the formula, stops a wrong unit from sneaking in.',
        },
      },
      { pause: 'Questions? Check that you can do the conversion and the square root without a hint before we move on.' },
      { say: 'Unit 2 ends here. In Unit 3 we leave the classroom: real clients, real data sheets and the standards that govern the work.' },
    ],
    recap: [
      'Convert every speed to m/s first: 1 mph = 0.447 m/s. Speed enters drag squared and power cubed.',
      'Drag power is F_D × v. For a car at 60 mph with C_D A = 0.66 m² it is about 7.6 kW.',
      'Terminal speed comes from weight = drag: v = √(2 m g / (ρ C_D A)). Less C_D A means a higher terminal speed.',
      'Stall speed is √(2 W / (ρ S C_L,max)). It rises with weight and with altitude.',
    ],
    words: [
      { term: 'drag area', means: 'the product C_D × A, which sets how much drag a body makes' },
      { term: 'terminal speed', means: 'the steady speed of a falling body when drag equals its weight' },
      { term: 'stall speed', means: 'the lowest speed at which a wing can still hold up the plane' },
      { term: 'dynamic pressure', means: 'the quantity ½ρv², the pressure scale of a moving fluid' },
    ],
    homework: {
      deed: 'Estimate the air drag on a bike ride or a car trip you take',
      how: '1. Pick a speed you really ride or drive, from a bike computer, a speedometer or a map app. Change it to m/s with 1 mph = 0.447. Read the speed afterward, never while driving or riding. 2. Use C_D A ≈ 0.4 m² for a cyclist or look up the car’s C_D and estimate A = 2.2 m². 3. Compute F_D = ½ ρ v² C_D A with ρ = 1.2, then power = F_D × v. 4. Do it again for 1.5 times the speed. Write both results and the ratio of the powers.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr205-9',
    title: 'Choosing a pump from a data sheet for a client',
    minutes: 14,
    goals: [
      'Turn pressure into feet of head and back, as pump makers do in the U.S.',
      'Pick a pump from a data sheet by checking flow and head together',
      'Write a short recommendation a client can act on',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Each lesson is one real case, with the real documents of the trade. Today a client needs a pump.',
        board: {
          title: 'The case: Ana’s farm stand',
          lines: [
            'Ana wants to move pond water to a tank on a hill',
            'She needs 20 gallons a minute (gpm)',
            'Total dynamic head: 90 feet (60 lift + 30 friction)',
            'Your job: pick a pump and tell her why',
          ],
        },
      },
      { say: 'Ana is not an engineer. She will not read your calculations. She wants a pump name, a price range and a reason she can trust.' },
      { say: 'You work from two documents. The first is the maker’s data sheet, or pump curve. The second is your own number for the system: flow and head.' },
      {
        say: 'Pump makers in the U.S. speak gallons per minute and feet of head. Here are the conversions you will use all day.',
        board: {
          title: 'Units of the pump trade',
          lines: [
            '1 psi of water = 2.31 feet of head',
            '1 gpm = 0.0631 L/s = 3.785 L/min',
            '1 horsepower = 746 W',
            'Water horsepower = gpm × ft / 3960',
          ],
        },
      },
      { say: 'Why feet of head, and not pressure? A given pump lifts any thin liquid to the same height. Pressure changes with the liquid’s density, head does not.' },
      {
        check: {
          ask: 'A pump’s data sheet says it gives 100 feet of head on water. About what pressure is that, using 2.31 ft per psi?',
          replies: ['43 psi', '231 psi', '100 psi', '2.3 psi'],
          right: 0,
          why: 'Divide by 2.31: 100 / 2.31 ≈ 43 psi. Multiplying by 2.31 would give 231, which is a very common slip. It helps to remember that 10 psi is about 23 feet.',
        },
      },
      {
        say: 'Here is a simple data sheet, as a table. Two pumps, each listed at two flows. Read across: at this flow, how much head can it give?',
        board: {
          title: 'Data sheet (head the pump can give)',
          lines: [
            '           20 gpm       30 gpm',
            'Pump A     70 ft        55 ft',
            'Pump B     110 ft       90 ft',
            'Ana needs: 20 gpm at 90 ft or more',
          ],
        },
      },
      { say: 'Notice the curve falls. A pump gives less head as you ask it for more flow. That is true of every centrifugal pump, so always read head at your flow.' },
      {
        check: {
          ask: 'Ana needs 20 gpm at 90 ft. Using the table, which pump do you pick, and why?',
          replies: [
            'Pump A: it uses less power',
            'Pump A: 70 ft is close enough',
            'Pump B: 110 ft at 20 gpm covers the 90 ft she needs',
            'Neither: only a pump at 30 gpm will do',
          ],
          right: 2,
          why: 'Pump A gives only 70 ft at 20 gpm, 20 ft short, and the water would not reach the tank. Pump B gives 110 ft, so it has about 20 ft to spare. You compare head at the flow you need.',
        },
      },
      { say: 'Why not a much bigger pump? Extra head gets burned off in a valve, wasting electricity. A margin of 10 to 25 percent is typical.' },
      {
        say: 'Here is why the pump’s real flow is not what the sheet’s two points show. The pump and the pipe meet at one place, called the operating point.',
        board: {
          title: 'The operating point',
          lines: [
            'Pump curve: head falls as flow rises',
            'System curve: lift + friction, rises with flow squared',
            'The pump runs where the two curves cross',
            'Close a valve: system curve steeper, flow falls',
          ],
        },
      },
      {
        lab: {
          title: 'Finding the operating point on the bench',
          at: 0,
          intro: 'Come over to the flow bench. Priya has a pump with a gauge on its outlet and a throttle valve she can close in steps.',
          steps: [
            {
              do: 'Close the throttle valve fully and read the outlet gauge',
              see: 'No water flows. The gauge reads 25 psi, the highest it will ever show. That is the pump’s shutoff head, about 58 ft.',
            },
            {
              do: 'Open the valve a quarter, then half',
              ask: 'As the valve opens and the flow goes up, what does the outlet gauge do?',
              replies: ['It falls', 'It rises', 'It stays at 25 psi'],
              right: 0,
              why: 'Head falls as flow rises along the pump curve. At full flow the gauge shows far less than at shutoff. That is the downward slope you read in the data sheet.',
            },
            {
              do: 'Open the valve fully and add a long hose to the outlet',
              ask: 'The hose adds friction, so the system curve climbs steeper. What happens to the flow?',
              replies: ['It falls', 'It rises', 'It is unchanged'],
              right: 0,
              why: 'A steeper system curve crosses the pump curve further left, at a lower flow. If Ana’s pipe is longer than she thinks, she gets less water than she was promised.',
            },
          ],
          record: 'In your own words: where does a pump really run, and what moves that place?',
          after: 'Where the curves cross is where the pump runs. Every sizing job is about putting that crossing where the client needs it.',
        },
      },
      { say: 'One more check on every job: suction. A pump can only pull water up a short way, roughly 20 to 25 feet at best. The data sheet says exactly how far.' },
      { say: 'Pull water too far and it boils into bubbles inside the pump. That is cavitation: a gravel noise, pitted metal and a broken pump.' },
      { say: 'If the water is for drinking, look for a listing as safe for drinking-water contact. In the U.S. the standard is NSF/ANSI 61.' },
      {
        solve: {
          title: 'Water horsepower for Ana’s pump',
          prompt: 'Suppose Ana’s Pump B runs at 30 gpm. By the data sheet it gives 90 ft there. Find the water horsepower, using hp = gpm × ft / 3960. Give horsepower to two decimals.',
          answer: 0.68,
          tolerance: 0.02,
          unit: 'hp',
          hints: [
            'Multiply the flow by the head: 30 × 90.',
            '30 × 90 = 2700. Divide by 3960.',
          ],
          solution: 'Water hp = gpm × ft / 3960 = 30 × 90 / 3960 = 0.68 hp. A real pump is perhaps 50 to 60 percent efficient, so the motor needs about 1.2 to 1.4 hp, and the next standard size up is 1.5 hp.',
          after: 'That is the power the water gets. Divide by the pump’s efficiency to size the motor.',
        },
      },
      {
        say: 'Now the part clients remember: the message. Lead with the answer, then the reason, then what you assumed. Keep it to a few lines.',
        board: {
          title: 'A recommendation, in four parts',
          lines: [
            '1  The answer: “I recommend Pump B.”',
            '2  The reason: “At 20 gpm it gives 110 ft; you need 90.”',
            '3  Your assumptions: pipe length, lift, pond level',
            '4  What to check: suction lift, power supply',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences of your email to Ana: your recommendation and the reason, with no jargon.',
          example: 'I recommend Pump B. At your flow of 20 gallons a minute it can push water 110 feet up, and your tank needs 90.',
        },
      },
      { pause: 'Questions? Units and the habit of reading head at YOUR flow are what separate careful sizing from guesswork. Ask now.' },
    ],
    recap: [
      'Pump makers use gpm and feet of head: 1 psi of water is 2.31 ft. Water horsepower is gpm × ft / 3960.',
      'Read the data sheet at your own flow. A pump gives less head as the flow rises, so check head at 20 gpm, not at shutoff.',
      'A pump runs where its curve crosses the system curve. A longer or closed pipe moves the crossing to a lower flow.',
      'Tell the client the answer first, then the reason, the assumptions and what to check. Check suction lift and drinking-water listing too.',
    ],
    words: [
      { term: 'data sheet', means: 'the maker’s page that gives a pump’s curve, power and limits' },
      { term: 'total dynamic head', means: 'the full head a pump must give: lift plus friction plus fittings' },
      { term: 'operating point', means: 'the flow and head where the pump curve crosses the system curve' },
      { term: 'shutoff head', means: 'the head a pump gives with the valve closed and no flow' },
      { term: 'cavitation', means: 'bubbles forming and collapsing in a pump when the water is pulled too hard' },
    ],
    homework: {
      deed: 'Pick a pump from a real data sheet for a made-up job',
      how: '1. Invent a job: for example, 10 gallons a minute lifted 25 ft to a rain barrel, through 50 ft of hose. 2. Estimate the total head (lift plus a little for friction). 3. Look up two real utility or transfer pumps on a hardware store or maker website and find each one’s head at 10 gpm. 4. Pick one and write four lines: the answer, the reason, your assumptions and what to check. Save the page with the two data sheet links.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr205-10',
    title: 'Hydrant flow tests and what the street can supply',
    minutes: 14,
    goals: [
      'Read a flow test: static pressure, residual pressure and flow',
      'Estimate the flow available at a lower pressure with the 0.54 rule',
      'Report whether the water supply meets a stated need, and say what you assumed',
    ],
    steps: [
      {
        say: 'The case: a bakery owner is adding fire sprinklers. The contractor asks whether the street can supply 250 gpm at 40 psi. You read the hydrant test.',
        board: {
          title: 'The case: the bakery’s sprinklers',
          lines: [
            'Need: 250 gpm at 40 psi (from the contractor)',
            'Test: static 80 psi, residual 70 psi, flow 1,200 gpm',
            'Question: can the street supply it?',
            'Standard: NFPA 291 describes how the test is run',
          ],
        },
      },
      { say: 'You do not run the test. You read it, and say what it means in plain words to the person who asked.' },
      { say: 'A safety point first. Only the water utility or the fire department opens a hydrant for a test. You never do: it can burst pipes and hurt people.' },
      { say: 'Two numbers come from a test. Static pressure is read with no water moving. Residual pressure is read at the same hydrant while others flow.' },
      {
        say: 'A third number is the flow, read at the open outlets with a pitot gauge. Each outlet is a nozzle, so flow follows the pressure at its mouth.',
        board: {
          title: 'Flow from one hydrant outlet',
          lines: [
            'Q (gpm) = 29.83 × c × d² × √P',
            'd = outlet diameter in inches, P = pitot psi',
            'c ≈ 0.90 for a smooth, rounded outlet',
            'd = 2.5 in, P = 16 psi: Q = 26.85 × 6.25 × 4 ≈ 671 gpm',
          ],
        },
      },
      {
        check: {
          ask: 'A pitot gauge reads the same outlet at 36 psi instead of 16 psi. By what factor does the flow go up?',
          replies: ['2.25', '1.5', '4.5', '0.67'],
          right: 1,
          why: 'Flow goes with the square root of pressure: √36 / √16 = 6 / 4 = 1.5. Pressure rose 2.25 times, but the flow only 1.5 times. That square root is the same idea as Bernoulli’s v = √(2ΔP/ρ).',
        },
      },
      {
        solve: {
          title: 'Flow from one outlet',
          prompt: 'A hydrant outlet is 2.5 inches across, with c = 0.90. The pitot gauge reads 25 psi. Use Q = 29.83 × c × d² × √P. What is the flow in gallons per minute?',
          answer: 839,
          tolerance: 6,
          unit: 'gpm',
          hints: [
            'd² = 6.25 and √25 = 5.',
            '29.83 × 0.90 × 6.25 × 5 = 839.',
          ],
          solution: 'Q = 29.83 × 0.90 × 2.5² × √25 = 29.83 × 0.90 × 6.25 × 5 = 839 gpm. Add the flow from every outlet that was open to get the test’s total.',
          after: 'Good. The total flow of the test is the sum over every open outlet.',
        },
      },
      {
        say: 'Now the key idea. The street cannot supply the test flow at the same pressure forever. The more water you take, the lower the pressure falls.',
      },
      {
        say: 'We want the flow at a pressure other than the test’s. A rule from the standard practice scales the flow with the pressure drop.',
        board: {
          title: 'The flow at another pressure',
          lines: [
            'Q_wanted = Q_test × ((P_s − P_wanted) / (P_s − P_r))^0.54',
            'P_s: static   P_r: residual   (all gauge psi)',
            'Why 0.54? Pipe friction goes as Q^1.85, so Q goes as ΔP^(1/1.85)',
            'Fire-flow ratings use P_wanted = 20 psi',
          ],
        },
      },
      {
        say: 'Worked case. Static 70 psi, residual 60 psi, flow 1,000 gpm. At 20 psi: 1000 × ((70 − 20) / (70 − 60))^0.54 = 1000 × 5^0.54 = 2,385 gpm.',
      },
      { say: 'Read that result. At the lower pressure of 20 psi the street could give about 2.4 times the flow that was tested.' },
      {
        check: {
          ask: 'In a test, the residual pressure is almost equal to the static pressure. What does that tell you about the water system?',
          replies: [
            'It is weak: the pressure barely moved',
            'It is strong: the flow hardly dented the pressure',
            'The test was done wrongly',
            'Nothing, since only the flow matters',
          ],
          right: 1,
          why: 'A small drop means the mains can carry a lot more water before the pressure gets low. A big drop would mean small, old or clogged pipes. The drop is the whole story.',
        },
      },
      {
        solve: {
          title: 'Flow available at the bakery’s pressure',
          prompt: 'Bakery test: static 80 psi, residual 70 psi, total flow 1,200 gpm. Use the 0.54 rule to find the flow available at 40 psi. Give gallons per minute.',
          answer: 2536,
          tolerance: 30,
          unit: 'gpm',
          hints: [
            'Static minus wanted is 80 − 40 = 40. Static minus residual is 80 − 70 = 10.',
            '1200 × 4^0.54 = 1200 × 2.11.',
          ],
          solution: 'Q = 1200 × ((80 − 40) / (80 − 70))^0.54 = 1200 × 4^0.54 = 1200 × 2.11 = 2,536 gpm. The street can give about ten times the 250 gpm the contractor needs.',
          after: 'About ten times the need. Still, a calculation is only as good as the test behind it.',
        },
      },
      {
        say: 'A good report is honest about limits. The test is one afternoon. Pressure shifts with the season, the hour and new buildings on the same main.',
      },
      {
        say: 'The result goes to the contractor in a short message. Say what the test showed, what you calculated, the margin, and what could change it.',
        board: {
          title: 'The report to the contractor',
          lines: [
            'Test: date, hydrant, static, residual and flow',
            'Result: about 2,500 gpm at 40 psi vs. 250 needed',
            'Margin: about ten times the demand',
            'Caution: one test, one day; ask how recent it must be',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the residual pressure, not the static pressure, what tells you how strong the supply is?',
          look: ['static', 'residual', 'flow', 'drop', 'pressure'],
          model: 'Static pressure is read with no flow, so it says nothing about how the pipes cope with demand. Residual pressure is read while water is flowing, and the drop from static shows how much the flow costs. A small drop means a strong supply.',
        },
      },
      { say: 'Last, who signs. The sprinkler design belongs to a licensed contractor or fire protection engineer, and the local authority approves it.' },
      { say: 'Your numbers are an input to that design, never a replacement for it.' },
      { pause: 'Questions? The 0.54 rule and the idea of residual pressure are the hardest part. Ask about either one now.' },
    ],
    recap: [
      'A flow test gives static pressure (no flow), residual pressure (flowing) and the flow, read with a pitot gauge: Q = 29.83 c d² √P.',
      'The flow at another pressure is Q_test × ((P_s − P_wanted)/(P_s − P_r))^0.54. The exponent comes from friction going as Q^1.85.',
      'A small drop from static to residual means a strong supply. A big drop means the mains are small, old or busy.',
      'Report the result with its margin and its limits. Only the utility opens hydrants, and a licensed professional signs the design.',
    ],
    words: [
      { term: 'static pressure', means: 'the pressure in a water main with no water flowing' },
      { term: 'residual pressure', means: 'the pressure left in the main while water is flowing' },
      { term: 'pitot gauge', means: 'a gauge held in a jet that reads its pressure, used to find the flow' },
      { term: 'fire flow', means: 'the flow a water system can give for firefighting, usually rated at 20 psi' },
      { term: 'NFPA', means: 'the National Fire Protection Association, which writes fire-safety standards' },
    ],
    homework: {
      deed: 'Report the pressure and flow of your own tap in a short message',
      how: '1. Optional: a hose-spigot pressure gauge costs a few dollars. Screw it onto an outdoor spigot, open that spigot (the gauge is a dead end, so nothing flows) and read the static pressure. 2. Then run water at another spigot or a tub tap and read the gauge again: that is your residual pressure. No gauge? Skip steps 1 and 2. 3. Time how long a bucket takes to fill at a tap, and compute gpm. 4. Write a four-line message to a friend: your static pressure, your residual pressure, the flow and what you think the drop means. Keep the page. Do not touch hydrants.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr205-11',
    title: 'Wind tunnel testing for a fuel-saving question',
    minutes: 14,
    goals: [
      'Turn a tunnel force reading into a drag coefficient, removing the stand’s drag',
      'Explain why test speed and scale matter, and what a Reynolds-number match means',
      'Report a before-and-after result honestly, with its limits',
    ],
    steps: [
      {
        say: 'The case. A fleet manager asks: will a roof fairing save fuel? You have a 1:5 scale model of a truck and a small wind tunnel. Answer with data.',
        board: {
          title: 'The case: a fairing for a truck fleet',
          lines: [
            'Question: does the fairing cut drag, and by how much?',
            'Tool: a 1:5 model in the wind tunnel',
            'Measure: force on the model at several speeds',
            'Deliver: a short report the manager can use',
          ],
        },
      },
      { say: 'The tunnel has a force balance under the floor. It measures the force on the model and also on the stand that holds it, which we do not want.' },
      {
        say: 'So every test begins with a tare run: stand only, no model. You subtract that force from every reading. Then you convert force to a coefficient.',
        board: {
          title: 'From a reading to a coefficient',
          lines: [
            'F_model = F_total − F_stand   (the tare)',
            'q = ½ ρ v²        (dynamic pressure)',
            'C_D = F_model / (q × A)',
            'A: the model’s frontal area, measured from the front',
          ],
        },
      },
      { say: 'Example. At 20 m/s, A = 0.04 m², ρ = 1.2. The total reads 4.6 N and the stand alone 0.6 N, so F = 4.0 N.' },
      { say: 'Then q = 240 Pa, so C_D = 4.0 / (240 × 0.04) = 0.42.' },
      {
        solve: {
          title: 'A drag coefficient with the tare removed',
          prompt: 'Model frontal area 0.04 m², tunnel speed 20 m/s, air density 1.2. The balance reads 5.3 N with the model on its stand, and 0.5 N for the stand alone. Find the model’s drag coefficient.',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'The model’s force is 5.3 − 0.5 = 4.8 N. Next, q = ½ × 1.2 × 20² = 240 Pa.',
            'C_D = 4.8 / (240 × 0.04) = 4.8 / 9.6.',
          ],
          solution: 'F = 5.3 − 0.5 = 4.8 N. q = 0.5 × 1.2 × 400 = 240 Pa. C_D = F / (q A) = 4.8 / (240 × 0.04) = 4.8 / 9.6 = 0.50.',
          after: 'If you had forgotten the tare you would have gotten 0.55. A tenth of the answer from a stand!',
        },
      },
      {
        check: {
          ask: 'A tester forgets to subtract the stand’s tare force. What happens to the C_D she reports?',
          replies: ['It is too low', 'It is too high', 'It is right', 'It becomes negative'],
          right: 1,
          why: 'The reading includes the stand’s drag, so the force she divides is too large and C_D is too high. Because the stand’s drag is the same for both tests, a before-and-after comparison is also thrown off.',
        },
      },
      { say: 'Now the part that surprises beginners. A 1:5 model is five times shorter, so the Reynolds number is five times smaller at the same speed.' },
      {
        say: 'The Reynolds number is ρ v L / μ. Match it and the flow looks like the truck’s. In the same air the model’s speed must go up five times.',
        board: {
          title: 'Scale and speed',
          lines: [
            'Re = ρ v L / μ',
            'Same air, 1:5 model: v_model = 5 × v_truck',
            'Truck at 25 m/s needs 125 m/s in the tunnel',
            'Above about 100 m/s (0.3 of sound speed) air starts to squeeze',
          ],
        },
      },
      {
        check: {
          ask: 'A model is 1:4. The real truck drives at 25 m/s in the same air. What speed matches the Reynolds number in the tunnel?',
          replies: ['6 m/s', '25 m/s', '100 m/s', '400 m/s'],
          right: 2,
          why: 'Re ∝ v L. A model a quarter as long needs four times the speed: 25 × 4 = 100 m/s. That is already near the limit of a simple low-speed tunnel.',
        },
      },
      {
        say: 'So testers cannot always match Re. For a blunt truck the flow separates at sharp edges, and its C_D barely changes once the Re is high.',
      },
      {
        say: 'To be honest about it, run a speed sweep. If C_D stays flat over a range of speeds, you can trust it. If it keeps changing, say so in your report.',
      },
      {
        lab: {
          title: 'Testing the truck model, with and without the fairing',
          at: 1,
          intro: 'Come over to the wind tunnel. Priya has the truck model on its stand and a smoke wand to show the flow.',
          steps: [
            {
              do: 'Run the stand alone at 20 m/s',
              see: 'The balance reads 0.4 N. That is the tare. Write it down; it comes off every later reading.',
            },
            {
              do: 'Run the plain truck at 10, then 20 m/s',
              ask: 'The net force at 10 m/s is 0.75 N. About what should it be at 20 m/s?',
              replies: ['1.5 N', '3.0 N', '6.0 N'],
              right: 1,
              why: 'Drag follows v², so doubling the speed gives four times the force: 0.75 × 4 = 3.0 N. A reading far from that would mean a mistake or a change in C_D.',
            },
            {
              do: 'Bring the smoke wand to the gap behind the cab',
              see: 'Smoke stalls and swirls in the gap between the cab and the trailer, a big wake. That is where the fairing will help.',
            },
            {
              do: 'Fit the roof fairing and run 20 m/s again',
              ask: 'The net force falls from 3.0 N to 2.4 N. By what fraction did the drag fall?',
              replies: ['2 percent', '20 percent', '80 percent'],
              right: 1,
              why: 'The drop is 0.6 out of 3.0, which is 0.2, or 20 percent. The frontal area and speed did not change, so the C_D fell by 20 percent too.',
            },
          ],
          record: 'In your own words: why does every wind tunnel test start by running the stand alone?',
          after: 'Smoke, a tare and a speed sweep: the three things that make a tunnel number worth believing.',
        },
      },
      {
        solve: {
          title: 'The size of the improvement',
          prompt: 'The plain truck model had C_D = 0.80 at the same speed and frontal area; with the fairing it measured C_D = 0.65. By what percent did the drag fall? Give a percent.',
          answer: 18.75,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'The drag force changes in proportion to C_D when area and speed are the same.',
            '(0.80 − 0.65) / 0.80 = 0.1875.',
          ],
          solution: 'Percent fall = (0.80 − 0.65) / 0.80 = 0.15 / 0.80 = 0.1875 = 18.75 percent. Drag is about 19 percent lower.',
          after: 'That is the drag. The fuel is a different question, as the manager will ask.',
        },
      },
      { say: 'A tunnel is a controlled room and the road is not. Gusts, wet roads and real trailers differ, so say what the test cannot tell her.' },
      { say: 'The manager will ask about fuel. Be careful.' },
      {
        say: 'If drag takes 40 percent of a truck’s fuel at highway speed, 19 percent less drag is only about 7 to 8 percent less fuel.',
        board: {
          title: 'The report to the fleet manager',
          lines: [
            'Result: drag down about 19 percent at 20 m/s (model)',
            'Fuel: depends on how much of the fuel drag takes',
            'Limits: model scale, tunnel speed, no crosswind',
            'Next: a road test on one truck before buying for all',
          ],
        },
      },
      {
        note: {
          prompt: 'Write two honest sentences for the manager: what the test showed, and what it cannot tell her.',
          example: 'In the tunnel the fairing cut the model’s drag by about 19 percent. A real road test would tell us the actual fuel saved.',
        },
      },
      { pause: 'Questions? Tare, speed squared, and the limits of a scale model are the three things that every tunnel report must get right.' },
    ],
    recap: [
      'Subtract the stand’s tare force, then C_D = F_model / (½ ρ v² A). Forgetting the tare makes C_D too high.',
      'Matching Reynolds number needs speed ∝ 1 / scale. A 1:4 model needs four times the speed, which a tunnel often cannot give.',
      'For a blunt body C_D flattens at high Re. Run a speed sweep to show it, and state the limits.',
      'Report drag change honestly. The fuel saved depends on how much of the fuel drag takes, so check with a road test.',
    ],
    words: [
      { term: 'tare', means: 'the reading of the stand alone, subtracted from every test' },
      { term: 'force balance', means: 'the instrument under a tunnel floor that measures force on the model' },
      { term: 'scale model', means: 'a smaller copy of the real thing, built for testing' },
      { term: 'speed sweep', means: 'a series of runs at different speeds to see whether a result holds' },
      { term: 'wake', means: 'the swirling, slow region of air behind a body' },
    ],
    homework: {
      deed: 'Run a before-and-after drag test with a box fan and a hanging box',
      how: '1. Weigh a light cardboard box on a kitchen scale (mass m in kg) and hang it from a doorframe on a string about 1 m long (length L). Set a box fan about 1 m away, blowing sideways at it; keep fingers clear of the fan. 2. Run the fan and measure how far the box swings sideways (x, in meters). The sideways force is F = m g tan θ, where sin θ = x / L. Do this three times and use the average. 3. Paste a paper cone on the front of the box, keeping the mass about the same, and repeat. 4. Compute the percent change in F. 5. Write two sentences: what you found and what you could not control (the fan’s gusts, for one).',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr205-12',
    title: 'Water hammer, relief valves and signing your work',
    minutes: 14,
    goals: [
      'Estimate the pressure spike from a fast valve closing',
      'Explain why a relief valve is never removed or plugged',
      'Say what an engineer’s signature, and a professional license, mean in the U.S.',
    ],
    steps: [
      {
        say: 'The case. A plant manager wants the relief valve on a pump line taken off because it drips. First, know what that valve guards against.',
        board: {
          title: 'The case: a dripping relief valve',
          lines: [
            'A pump line at 120 psi, relief valve set at 150 psi',
            'The valve weeps a little every day',
            'The manager: “Take it off. It makes a mess.”',
            'Your answer must be safe, clear and in writing',
          ],
        },
      },
      {
        say: 'First, what can make pressure jump? One big cause is a valve that closes fast. Moving water has momentum, and it cannot stop without a shock.',
      },
      {
        say: 'That shock is water hammer. A pressure wave runs through the pipe at nearly the speed of sound in water.',
        board: {
          title: 'Water hammer',
          lines: [
            'Sudden stop: Δp = ρ a Δv   (Joukowsky)',
            'a: pressure-wave speed, about 1,000–1,400 m/s in steel pipe',
            'Plastic pipe is softer: a is only a few hundred m/s',
            'Sudden means closing in less than 2 L / a',
          ],
        },
      },
      {
        check: {
          ask: 'Water moving at 2 m/s in steel pipe (a = 1,200 m/s) is stopped suddenly. What is the pressure rise?',
          replies: ['2.4 kPa', '24 kPa', '240 kPa', '2,400 kPa'],
          right: 3,
          why: 'Δp = ρ a Δv = 1000 × 1200 × 2 = 2,400,000 Pa = 2,400 kPa, about 350 psi. That is far above ordinary line pressure, from a flow of only walking pace.',
        },
      },
      {
        solve: {
          title: 'A plastic pipe stopped suddenly',
          prompt: 'Water at 1.5 m/s is stopped suddenly in plastic pipe, where the wave speed is a = 400 m/s. Find the pressure rise Δp = ρ a Δv in kilopascals. Use ρ = 1000.',
          answer: 600,
          tolerance: 5,
          unit: 'kPa',
          hints: [
            'Multiply ρ, a and Δv in SI units: pascals.',
            '1000 × 400 × 1.5 = 600,000 Pa.',
          ],
          solution: 'Δp = ρ a Δv = 1000 × 400 × 1.5 = 600,000 Pa = 600 kPa, about 87 psi, added on top of the normal pressure. Plastic gives a smaller spike than steel, but it is still large.',
        },
      },
      { say: 'How fast is sudden? The wave runs to the end of the pipe and back in 2L / a seconds. Close the valve slower than that and the spike is smaller.' },
      {
        solve: {
          title: 'How slow is slow enough',
          prompt: 'A steel pipe is 300 m long and the wave speed is 1,200 m/s. What is the critical time 2L / a, in seconds? A valve closing faster than this gives the full spike.',
          answer: 0.5,
          tolerance: 0.01,
          unit: 's',
          hints: [
            'The wave goes to the far end and back: a distance of 2 L.',
            '2 × 300 / 1200 = 0.5.',
          ],
          solution: '2 L / a = 2 × 300 / 1200 = 0.5 s. A valve that shuts in under half a second gives the full Joukowsky spike; closing over many seconds softens it a great deal.',
          after: 'That is why quarter-turn ball valves can be dangerous on long lines, and why slow-closing valves are used.',
        },
      },
      {
        say: 'Now the relief valve. It opens at a set pressure and lets the extra out. It is the last thing between a spike and a burst pipe.',
        board: {
          title: 'Why a relief valve stays',
          lines: [
            'It protects pipe, pump and the people nearby',
            'A weep may mean line pressure runs near the set point',
            'Check: is the pressure creeping up, or is the valve worn?',
            'Never plug it, gag it or remove it',
          ],
        },
      },
      { say: 'A weep at 120 psi on a 150 psi setting tells you something. Either spikes run higher than you think, or the valve seat is worn.' },
      {
        check: {
          ask: 'A relief valve weeps. What is the right first move?',
          replies: [
            'Remove it, since the pipe is rated high enough',
            'Screw down its spring to make it stop',
            'Find out why: log the line pressure, then service or replace the valve',
            'Cap the outlet so nothing leaks out',
          ],
          right: 2,
          why: 'A relief valve is a safety device. Removing, capping or over-tightening one is how pipes burst and people get hurt. Log the pressure to find the cause, then repair or replace it.',
        },
      },
      {
        say: 'A safety fact: a pinhole leak, even at a few hundred psi, can spray a jet that pierces skin. It looks like a small cut but is an emergency.',
      },
      {
        say: 'Never hunt for a leak with your hand. Shut off and depressurize first. If anything is injected under the skin, get to an emergency room at once.',
      },
      {
        say: 'Now the signature. In the U.S., an engineer who offers designs to the public is licensed by the state: a Professional Engineer, or PE.',
        board: {
          title: 'The road to a PE license (U.S.)',
          lines: [
            'A four-year engineering degree',
            'The FE exam (Fundamentals of Engineering)',
            'About four years of supervised work',
            'The PE exam; check your own state’s rules',
          ],
        },
      },
      { say: 'A PE stamps and signs the work, and the stamp means that engineer answers for it.' },
      { say: 'The engineering societies’ codes put it first: protect the public’s safety, health and welfare.' },
      { say: 'Never judge a safety device by how annoying it is. Judge it by what it prevents.' },
      {
        code: {
          title: 'The memo to the plant manager',
          kind: 'write',
          prompt: 'Write a short memo (60 to 160 words) to the plant manager. Say the relief valve must stay, why it weeps, and what you will do next. Use plain language, with a pressure number.',
          starter: '',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Says the relief valve stays or should not be removed', uses: 'relief valve' },
            { name: 'Gives a pressure number in psi or kPa', uses: '\\d+\\s*(psi|kPa)', flags: 'i' },
            { name: 'Names a next step (check, log, replace, service)', uses: '\\b(check|log|test|replace|service|inspect)', flags: 'i' },
            { name: 'Uses no all-caps shouting', lacks: '\\b[A-Z]{5,}\\b' },
          ],
          hints: [
            'Lead with the answer: the valve stays. Then the reason: it protects the pipe from a pressure spike.',
            'Give a number, such as the 150 psi setting against 120 psi line pressure, and a next step like logging the pressure for a week.',
          ],
          solution: 'The relief valve on the pump line needs to stay in place. It is set to open at 150 psi and it is the last protection against a pressure spike, such as water hammer from a fast valve closing. The weep tells us something is off: either the line pressure of about 120 psi is spiking higher than we think, or the valve seat is worn. This week I will log the line pressure and check the valve for dirt. If the valve is worn I will replace it with one of the same rating. Please do not plug or remove it.',
          review: 'The professor looks for: the answer first, the reason in plain words, a number, a next step, and no pressure to cut corners.',
          after: 'Clear, polite and firm. A memo like that is how an engineer keeps people safe without a fight.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a weeping relief valve a warning, and not just a mess to clean up?',
          look: ['pressure', 'spike', 'safety', 'worn', 'protect'],
          model: 'A weep means the valve is opening or leaking near its set pressure, so the line is running close to its limit, or the seat is worn. Either way the valve may not protect the pipe when a spike comes, so you find the cause.',
        },
      },
      { pause: 'Questions? Water hammer, relief valves and licensure are things that come up in real jobs. Ask about any of it.' },
    ],
    recap: [
      'A fast-closing valve makes water hammer: Δp = ρ a Δv. Moving at only 2 m/s in steel, that is about 2,400 kPa.',
      'A closure is sudden if it is faster than 2L / a. Slower closing, and slow-closing valves, soften the spike.',
      'A relief valve is a safety device. Find out why it weeps. Never remove, plug or tighten it down.',
      'In the U.S., a PE license lets an engineer sign designs for the public. A signature means you answer for public safety first.',
    ],
    words: [
      { term: 'water hammer', means: 'the pressure shock from stopping moving water suddenly' },
      { term: 'relief valve', means: 'a valve that opens at a set pressure to let extra pressure out' },
      { term: 'Professional Engineer', means: 'a U.S. engineer licensed by a state to sign work for the public' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a PE license' },
      { term: 'depressurize', means: 'to let the pressure out of a line before working on it' },
    ],
    homework: {
      deed: 'Find the relief valve at home and write what it protects',
      how: '1. Find the temperature and pressure relief valve on your water heater, usually a brass valve with a lever and a drain pipe, or on a pressure cooker. Look only; do not lift the lever or touch it while hot. 2. Read what is stamped on it: the pressure or temperature rating. 3. Write three sentences: what it protects, what happens if it were removed, and who to call if it drips (a licensed plumber). 4. Keep the page or a photo.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr205-13',
    title: 'Project: plan a bottle drain test',
    minutes: 13,
    goals: [
      'Turn a curiosity into a question you can test with a prediction',
      'Predict a drain time from Torricelli’s law before you measure anything',
      'Plan the trials, the table and the safety, and say what counts as success',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons: plan it, do it, check it, show it. It is yours to keep. You will do it at home with a bottle.',
        board: {
          title: 'Your project: the bottle drain test',
          lines: [
            'Question: how long does a bottle take to drain?',
            'Predict it from physics, then measure it',
            'Explain the gap. Improve one thing.',
            'Show it as a one-page report',
          ],
        },
      },
      { say: 'Why this one? It is a real experiment from fluid labs, it costs nothing, and it forces the habit employers want: predict first, then measure.' },
      { say: 'Use Unit 1. Water leaves a small hole at the speed of a falling drop: v = √(2 g h). That is Torricelli’s law.' },
      { say: 'And use continuity. As the level drops, the water leaving the hole equals the volume lost from the bottle’s surface.' },
      {
        say: 'Put the two together and you can integrate. The result is a clean formula for the time to drain down to the hole.',
        board: {
          title: 'The model',
          lines: [
            'Leaving the hole: speed v = Cd √(2 g h)',
            'Drain time to the hole: t = (A / a) √(2 h₀ / g) / Cd',
            'A: bottle area   a: hole area   h₀: starting depth',
            'Cd = 1 for the ideal; a real sharp hole is near 0.6',
          ],
        },
      },
      { say: 'The ratio A / a is the same as (D / d)², with D the bottle’s width and d the hole’s. So the hole size matters enormously.' },
      {
        check: {
          ask: 'You make the hole half as wide, with everything else the same. By what factor does the drain time change?',
          replies: ['Doubles', 'Quadruples', 'Halves', 'No change'],
          right: 1,
          why: 'Time goes with A / a, and a goes with d². Half the width is a quarter the area, so the water leaves four times slower and the bottle takes four times as long.',
        },
      },
      {
        solve: {
          title: 'Predict the ideal drain time',
          prompt: 'A bottle is 10 cm across. The hole is 3 mm across. The water starts 20 cm above the hole’s center. Using Cd = 1, what is the ideal time to drain down to the hole? Use t = (D/d)² × √(2 h₀ / g), g = 9.81. Give seconds.',
          answer: 224,
          tolerance: 3,
          unit: 's',
          hints: [
            '(D/d)² = (100 mm / 3 mm)² = 1111. Then √(2 × 0.20 / 9.81) = 0.2019 s.',
            '1111 × 0.2019 = 224.',
          ],
          solution: '(D/d)² = (100/3)² = 1,111. √(2 h₀ / g) = √(0.4 / 9.81) = 0.202 s. So t = 1,111 × 0.202 = 224 s, about 3.7 minutes. A real hole will be slower, since Cd is below 1.',
          after: 'Write that number down before you measure. A prediction made after the fact is not a prediction.',
        },
      },
      { say: 'The hard part is measuring the hole. Half a millimeter off on a 3 mm hole is 17 percent in width and about 40 percent in time.' },
      { say: 'So write an uncertainty with every prediction: “about 224 seconds, give or take a third.” An honest number carries its doubt.' },
      { say: 'A trick: the hole is about the size of the pin that made it, though the plastic may spring back a little smaller.' },
      { say: 'Measure the pin’s shaft against a ruler in bright light, or use a drill bit, whose size is printed on it. Springback is part of your uncertainty.' },
      { say: 'Choose a bottle with straight sides. If it tapers, its area changes as the level falls, and the simple model no longer fits.' },
      {
        say: 'Plan the table now, before you start. A clean table is half the project. Each trial gets one row, and the conditions go at the top.',
        board: {
          title: 'The data table',
          lines: [
            'Top: bottle D, hole d, h₀, water temperature, date',
            'Columns: trial, time 20→15, 15→10, 10→5, 5→0 cm, total',
            'Five trials, same setup, no changes between them',
            'A notes column for anything odd',
          ],
        },
      },
      {
        say: 'Safety first. Sharp tools and spilled water are the two real hazards of this project.',
        board: {
          title: 'Safety and setup',
          lines: [
            'Push the pin away from your hand, on a board',
            'Ask an adult to help with any sharp tool',
            'Work at a sink; wipe spills at once',
            'An empty clear bottle with straight sides',
          ],
        },
      },
      {
        solve: {
          title: 'If the hole is smaller than you thought',
          prompt: 'You measure the pin and find the hole is 2.5 mm across, not 3.0 mm. Same bottle (10 cm) and same 20 cm start. What is the new ideal drain time, with Cd = 1? Give seconds.',
          answer: 323,
          tolerance: 4,
          unit: 's',
          hints: [
            'Time goes as 1 / d². Scale 224 s by (3.0 / 2.5)².',
            '224 × 1.44 = 323.',
          ],
          solution: 't = (100 / 2.5)² × 0.202 = 1,600 × 0.202 = 323 s. A half millimeter changed the prediction by 99 seconds, so measure the hole as carefully as you can.',
        },
      },
      {
        check: {
          ask: 'Which of these is the best statement of what counts as success for this project?',
          replies: [
            'The measured time matches the model exactly',
            'I run it once and write down the time',
            'My prediction is within 20 percent, and I can explain any gap',
            'I make a very big hole so it is quick',
          ],
          right: 2,
          why: 'Real measurements never match a simple model exactly. A target you can meet, and the habit of explaining the gap, is what makes a good project. Running once tells you nothing about spread.',
        },
      },
      {
        note: {
          prompt: 'Write your question, your predicted time, and what you will count as success, in two or three lines.',
          example: 'How long will my bottle take to drain? I predict 224 s ideal. Success: within 20 percent of my corrected prediction.',
        },
      },
      { pause: 'Questions? Anything about the model, the hole, or the table? Ask now, before you start building.' },
    ],
    recap: [
      'The drain time to the hole is t = (A / a) √(2 h₀ / g) / Cd, with A / a = (D / d)². Predict it before you measure.',
      'Halving the hole’s width quadruples the time, so the hole’s diameter is the biggest uncertainty. Measure it with care.',
      'Plan the table first: conditions at the top, one row a trial, five trials, no changes between them, and a notes column.',
      'Decide what success means in advance: for example, a prediction within 20 percent and an honest explanation of the gap.',
    ],
    words: [
      { term: 'prediction', means: 'a number you work out from a model before you measure' },
      { term: 'discharge coefficient', means: 'the Cd that says how much less a real jet flows than the ideal one' },
      { term: 'trial', means: 'one run of an experiment under the same conditions' },
      { term: 'uncertainty', means: 'how far a measured number might be from the truth' },
    ],
    homework: {
      deed: 'Plan the bottle drain test and write the prediction down',
      how: '1. Choose a clear plastic bottle with straight sides. Measure its inside width D with a ruler. 2. Choose your pin or small nail, and measure its shaft as well as you can: that is d. 3. Decide your starting depth h₀ above the hole’s center, such as 20 cm. 4. Compute the ideal time (D/d)² √(2 h₀ / g). 5. Draw the data table from the lesson on paper. 6. Write the question, the prediction and your success rule at the top. Do not make the hole yet if you would rather wait for the next lesson.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr205-14',
    title: 'Project: build the rig and take clean data',
    minutes: 13,
    goals: [
      'Build the test rig and run repeated trials the same way',
      'Record data, timing and conditions so someone else could repeat them',
      'Find the average and the discharge coefficient from your own trials',
    ],
    steps: [
      {
        say: 'Today you do it. The skill is not fancy: it is doing the same thing five times, carefully, and writing down what happened.',
        board: {
          title: 'Doing it: the rig',
          lines: [
            'Bottle upright, cap OFF, a hole near the bottom',
            'Tape marks at 5, 10, 15 and 20 cm above the hole',
            'Tape the hole shut, fill to 20 cm, then release',
            'Phone video to catch the times',
          ],
        },
      },
      { say: 'Make the hole with the pin pushed through the wall near the bottom, on a board and away from your hand. Press, do not twist, to keep the hole round.' },
      { say: 'Put the hole a few centimeters above the bottle’s rounded foot, where the sides are straight.' },
      { say: 'If a pin splits the plastic, a drill bit turned slowly by hand makes a cleaner hole. Keep the bottle steady and your hand clear.' },
      { say: 'The end is fuzzy: the jet sputters and breaks into drops. Stop the clock when it stops being a clear stream; note it.' },
      { say: 'Leave the cap off. If the cap is on, no air can get in to replace the water, a partial vacuum forms and the flow slows or stops.' },
      { say: 'Measure the heights from the CENTER of the hole, not from the bottom of the bottle. The model measures head to the hole.' },
      { say: 'To time it, film the bottle beside the tape marks with a timer in view. You can step through the video frame by frame later.' },
      { say: 'Peel the tape the same way each trial, fast and straight. A slow peel is a different experiment.' },
      {
        say: 'Here is what one row of a good table might look like, with times for each 5 cm, then the total.',
        board: {
          title: 'One row of the table',
          lines: [
            'Trial 1:  20→15: 48 s    15→10: 57 s',
            '          10→5: 74 s     5→0: 179 s',
            'Total: 358 s     Note: clear stream, no bubbles',
            'Water 19 °C, hole 3.0 mm, bottle 10.0 cm',
          ],
        },
      },
      {
        say: 'Repeat the trial at least five times, filling to the same mark and releasing the same way. The spread tells you how far to trust any one number.',
        board: {
          title: 'Rules for clean data',
          lines: [
            'Change nothing between trials',
            'Write down every trial, even bad ones',
            'Record conditions: temperature, hole, date',
            'Never erase. Cross out and give a reason.',
          ],
        },
      },
      {
        check: {
          ask: 'Four trials give 352, 361, 358 and 410 seconds. The 410 s trial had a bubble caught at the hole. What is the honest move?',
          replies: [
            'Delete it so the data look neat',
            'Keep it in the table, note the reason, and report the result with and without it',
            'Average only the trials you like',
            'Stop and call the experiment a failure',
          ],
          right: 1,
          why: 'Data you drop quietly are data you cannot defend. Keep every trial in the table, say what you think went wrong, and show the result both ways. The reader can then judge.',
        },
      },
      {
        solve: {
          title: 'The average time',
          prompt: 'Your five trials of the full drain were 352, 361, 358, 349 and 365 seconds. What is the average time, in seconds?',
          answer: 357,
          tolerance: 0.5,
          unit: 's',
          hints: [
            'Add all five times first.',
            '352 + 361 + 358 + 349 + 365 = 1785. Divide by 5.',
          ],
          solution: 'The sum is 352 + 361 + 358 + 349 + 365 = 1,785. Divided by 5, that is 357 s. The spread, largest minus smallest, is 365 − 349 = 16 s, about 4.5 percent of the average.',
          after: 'And the spread of 16 seconds is as important as the average: it is your sense of how repeatable the experiment is.',
        },
      },
      {
        say: 'Now turn your average into something you can compare with the model. The discharge coefficient is the ideal time divided by the measured time.',
        board: {
          title: 'Finding Cd from your data',
          lines: [
            'The real jet is slower, so the real time is longer',
            'Cd = t_ideal / t_measured',
            'With 224 s ideal and 357 s measured: 0.63',
            'A sharp round hole is usually near 0.6',
          ],
        },
      },
      {
        solve: {
          title: 'The discharge coefficient',
          prompt: 'The ideal drain time (Cd = 1) is 224.4 s and your average measured time is 357 s. Find the discharge coefficient Cd = t_ideal / t_measured, to two decimals.',
          answer: 0.63,
          tolerance: 0.01,
          hints: [
            'Divide the ideal time by the measured one.',
            '224.4 / 357.',
          ],
          solution: 'Cd = 224.4 / 357 = 0.6286, about 0.63. That agrees with the 0.6 or so expected of a sharp-edged round hole.',
          after: 'That is a strong result. If yours comes out near 0.6, your experiment is behaving like the real thing.',
        },
      },
      { say: 'Why is it below one? Water streams in toward the hole from all sides, so the jet narrows just outside it.' },
      { say: 'That narrowest part is the vena contracta, and it is smaller than the hole. Less area means less flow.' },
      {
        check: {
          ask: 'Your measured time is shorter than the ideal time, so Cd comes out above 1. What is the most likely cause?',
          replies: [
            'The model is wrong and water flows faster than gravity allows',
            'The hole is larger than you measured, or the start depth was higher than recorded',
            'Cd really is above 1 for small holes',
            'The bottle’s cap was on',
          ],
          right: 1,
          why: 'No real hole passes more than the ideal flow. Time shorter than the ideal means your inputs are off: usually the hole’s size or the starting depth. Cap on would slow the flow, not speed it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you repeat a trial five times, and why do you write down the conditions?',
          look: ['spread', 'repeat', 'average', 'conditions', 'trust'],
          model: 'Repeating shows how much the result changes by chance, so you know how far to trust the average. Writing the conditions lets anyone, including you later, repeat the test and understand why numbers differ.',
        },
      },
      { say: 'Keep your video and your table. Those are your evidence. If anyone doubts your result, you can show where it came from.' },
      { pause: 'Questions? About the rig, the timing, or the numbers you are getting? Ask now.' },
      { say: 'Next lesson you will check how the data behave, find where the model and the bottle disagree, and improve one thing.' },
    ],
    recap: [
      'Cap off, hole near the bottom, heights measured from the hole’s center, same release every trial, five or more trials.',
      'Write down every trial, record the conditions, and never erase a result: cross it out and give the reason.',
      'The average and the spread of the trials tell you the result and how far to trust it.',
      'Cd = t_ideal / t_measured. A sharp round hole gives about 0.6. A Cd above 1 points to a mistake in your inputs.',
    ],
    words: [
      { term: 'vena contracta', means: 'the narrowest part of a jet just outside a hole, smaller than the hole itself' },
      { term: 'spread', means: 'the gap between the largest and smallest of repeated measurements' },
      { term: 'average', means: 'the sum of the trials divided by how many there were' },
      { term: 'conditions', means: 'the details of a test, like the temperature and the hole, that you record' },
    ],
    homework: {
      deed: 'Build the rig and record at least five drain trials',
      how: '1. Make the hole with a pin pushed away from your hand, on a board, near the bottom of the bottle. 2. Stick tape marks at 5, 10, 15 and 20 cm above the hole’s center. 3. Seal the hole with tape, fill to 20 cm, set the phone to video, and release the tape. 4. Record the time for each 5 cm and the total, five or more times. 5. Photograph the table or save it in a spreadsheet, and keep the video. Work at a sink and wipe up spills.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr205-15',
    title: 'Project: check, explain the gap, improve one thing',
    minutes: 14,
    goals: [
      'Test whether your data follow the √h pattern the model predicts',
      'Find where the model and the bottle disagree and name the likeliest reasons',
      'Change one thing, rerun, and say what you learned',
    ],
    steps: [
      {
        say: 'You have data. Now be your own harshest reviewer. Does the bottle behave the way the model says, and where does it not?',
        board: {
          title: 'Checking the data',
          lines: [
            'Model: √h falls in a straight line with time, so h is a curve',
            'Plot √h against time: it should be a straight line',
            'The first 5 cm go fast, the last 5 cm go slow',
            'A line that bends means something is off',
          ],
        },
      },
      { say: 'You will use each trial’s own numbers in this lesson: the times for each 5 cm and the total, from your table.' },
      { say: 'This is a classic trick: if you expect a curve of a certain kind, find a way to plot it as a straight line. A straight line is easy to judge by eye.' },
      {
        say: 'The model says the time to go from depth h₁ to h₂ is proportional to √h₁ − √h₂. So equal drops in level do not take equal times.',
        board: {
          title: 'How long each 5 cm takes',
          lines: [
            'Share of total time = (√h₁ − √h₂) / √h₀',
            '20 → 15 cm: (4.47 − 3.87) / 4.47 = 13%',
            '5 → 0 cm: 2.24 / 4.47 = 50%',
            'The last 5 cm takes almost four times the first',
          ],
        },
      },
      {
        check: {
          ask: 'From 20 cm down to the hole, which 5 cm of drop takes the longest?',
          replies: [
            'The first 5 cm, since the most water leaves',
            'They all take the same time',
            'The last 5 cm, since the pressure at the hole is lowest',
            'It depends on the bottle’s shape only',
          ],
          right: 2,
          why: 'The jet speed is √(2 g h), so it is slowest near the end, when the head is smallest. Equal drops in level take longer as the level falls, exactly as the √h model says.',
        },
      },
      {
        solve: {
          title: 'The first 5 cm of the drain',
          prompt: 'Your whole drain took 357 s from a 20 cm start. By the √h model, how many seconds did the first 5 cm (20 cm to 15 cm) take? Use share = (√20 − √15) / √20.',
          answer: 47.8,
          tolerance: 1,
          unit: 's',
          hints: [
            '√20 = 4.472 and √15 = 3.873, so the share is 0.599 / 4.472 = 0.134.',
            '0.134 × 357 = 47.8.',
          ],
          solution: 'Share = (4.472 − 3.873) / 4.472 = 0.134. Time = 0.134 × 357 = 47.8 s. The last 5 cm takes about half of the 357 s.',
          after: 'Compare 47.8 with your own first-5-cm time. If they are close, your data follow the model.',
        },
      },
      { say: 'Before you rerun anything at home, watch the same test on the bench. Priya has it set up just as yours is.' },
      {
        lab: {
          title: 'Watching a bottle drain, with a stopwatch',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a clear bottle with a small side hole, tape marks and a stopwatch, set up as yours is.',
          steps: [
            {
              do: 'Release the hole and time the first 5 cm',
              see: 'The level drops from the 20 cm mark to the 15 cm mark in 48 seconds on the stopwatch.',
            },
            {
              do: 'Time the last 5 cm, from 5 cm to the hole',
              ask: 'The whole drain takes 357 s. About how long should the last 5 cm have taken?',
              replies: ['About 180 s', 'About 48 s', 'About 360 s'],
              right: 0,
              why: 'The last 5 cm takes about half the total: 357 × 0.50 is roughly 180 s. If the bench had shown 48 s again, the flow would not follow Torricelli.',
            },
            {
              do: 'Put the cap on tight and release again',
              ask: 'What does the stream do with the cap on?',
              replies: [
                'It slows, sputters or stops, as air cannot get in',
                'It speeds up',
                'No change',
              ],
              right: 0,
              why: 'With the cap on, water leaving lowers the pressure inside. Air can only come in through the hole, so the flow glugs and slows. That is why the cap stays off.',
            },
          ],
          record: 'In your own words: which 5 cm takes the longest, and what does that tell you about the jet?',
          after: 'The √h pattern and the cap are two of the main things that fool a first attempt.',
        },
      },
      { say: 'Now compare your measured time with a corrected prediction. A sharp round hole passes about 0.62 of the ideal flow, so use Cd = 0.62.' },
      { say: 'The corrected prediction is the ideal time divided by 0.62. For our bottle, 224.4 / 0.62 is about 362 seconds.' },
      {
        solve: {
          title: 'How far apart are model and bottle?',
          prompt: 'The model with Cd = 0.62 predicts 361.9 s. Your average measured time is 357 s. By what percent does the prediction differ from your measurement? Use (predicted − measured) / measured, as a percent.',
          answer: 1.4,
          tolerance: 0.15,
          unit: '%',
          hints: [
            'Subtract: 361.9 − 357 = 4.9 s.',
            '4.9 / 357 = 0.0137.',
          ],
          solution: '(361.9 − 357) / 357 = 4.9 / 357 = 0.0137, about 1.4 percent. Inside a 20 percent goal by a wide margin.',
          after: 'A gap that small is excellent. Do not trust it too much: a lucky hole measurement could hide two errors that cancel.',
        },
      },
      { say: 'Do not worry if your gap is 10 percent. Many careful students see that. What matters is that you can explain it.' },
      {
        say: 'Look for the usual suspects in order: the hole’s size first, since time goes as 1 / d², then the start depth, then bubbles and the cap.',
        board: {
          title: 'Where the gap usually comes from',
          lines: [
            'Hole size: a 0.5 mm error is about 40% in time',
            'Hole shape: burrs, or a hole that is not round',
            'Start depth, measured from the wrong spot',
            'Cap on, a bubble in the hole, bottle walls squeezed',
            'Where you stop the clock: the jet breaks up at the end',
          ],
        },
      },
      {
        check: {
          ask: 'You want to improve the experiment. Which plan is best?',
          replies: [
            'Change the hole, the bottle and the depth together, to be fast',
            'Change one thing, such as a bigger hole, and keep everything else the same',
            'Change nothing and run it a sixth time',
            'Throw out the results that disagree',
          ],
          right: 1,
          why: 'Changing one thing at a time is the only way to know what caused a change. A bigger hole, measured carefully, also shrinks the relative error in d and speeds up the trials.',
        },
      },
      {
        say: 'Pick one improvement and write your prediction first. For example, a hole twice as wide should drain in about a quarter of the time.',
        board: {
          title: 'Good one-change improvements',
          lines: [
            'A wider hole: faster, and d is easier to measure',
            'A caliper or drill gauge to measure d',
            'A straight-sided bottle so A stays the same',
            'A taller start depth: a faster jet',
          ],
        },
      },
      { say: 'Write the prediction before you open the hole. If you see the result first, you will find a reason why it was obvious.' },
      {
        note: {
          prompt: 'Write the one thing you will change, the new prediction, and what result would make you think the model is wrong.',
          example: 'I will use a hole twice as wide. I predict about a quarter of the time, 90 s. If it is under 60 or over 130 s, I will recheck my measurements.',
        },
      },
      { say: 'Real engineers do the same thing: model, test, find the gap, change one thing. The loop is what you are learning.' },
      { pause: 'Questions? Plots, percent gaps, or what to change? Ask now.' },
    ],
    recap: [
      'The jet speed follows √h, so equal drops in level take longer as the level falls: the last 5 cm takes about half the total time.',
      'Plot √h against time. A straight line says the data follow the model, and a bend means something is off.',
      'Check the gap in order: hole size first, then start depth, then bubbles and the cap. Cap off lets air in.',
      'Improve by changing one thing, predicting the result first, and rerunning. Report what you learned either way.',
    ],
    words: [
      { term: 'linearize', means: 'to plot data so that a curve becomes a straight line you can judge' },
      { term: 'percent difference', means: 'the gap between two numbers as a share of the measured one' },
      { term: 'one variable at a time', means: 'changing a single thing in a test so you know what caused the effect' },
      { term: 'sanity check', means: 'a quick test of whether an answer is the right size' },
    ],
    homework: {
      deed: 'Check your data, find the gap, and rerun with one change',
      how: '1. From your table, work out each trial’s total and the average. 2. Compute the model time with Cd = 0.62 and the percent gap from your average. 3. On paper or in a spreadsheet, plot √h (cm) against time for one trial. Is it a straight line? 4. Write down the likeliest cause of any gap. 5. Change ONE thing (a bigger hole, say, in a second bottle or after your first set is done), write the prediction first, and run three trials. 6. Record the result and whether the prediction held.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr205-16',
    title: 'Project: report it, put it on a résumé, and what next',
    minutes: 14,
    goals: [
      'Write a one-page report with a question, method, result and honest limits',
      'Turn the project into a résumé line and an interview story',
      'Choose what to study next in fluid mechanics and engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You have a prediction, data, a gap and an improvement. Now you make it something another person can read in two minutes.',
        board: {
          title: 'A one-page technical report',
          lines: [
            'Title and question, in one line',
            'Method: the bottle, the hole, the model, five trials',
            'Results: a table, one plot, the average and spread',
            'Discussion: the gap and the likely causes',
            'Next: one change you would make',
          ],
        },
      },
      { say: 'Lead with the finding. A busy reader should learn in the first two lines what you asked and what you found.' },
      { say: 'Put one number in the title line. “Bottle drains in 357 s, within 1.4 percent of the model” says more than “Fluid Experiment”.' },
      { say: 'Those numbers are the example’s. Use your own.' },
      { say: 'Use only numbers you really measured. A résumé line with invented numbers falls apart at the first interview question.' },
      { say: 'One plot is worth a paragraph. Label both axes with units and give the plot a title that says what it shows.' },
      {
        check: {
          ask: 'Which opening line for your report is best?',
          replies: [
            'In this report I will discuss fluids.',
            'We did an experiment about water in a bottle.',
            'A bottle with a 3 mm hole drained in 357 s, within 1.4 percent of the model’s prediction.',
            'Torricelli was a famous scientist.',
          ],
          right: 2,
          why: 'It states what was done, the result, and how it compared with the prediction, in one line. The others tell the reader nothing they can use.',
        },
      },
      { say: 'Be honest about limits. Say how many trials you ran, the spread, and what you could not control.' },
      { say: 'Honesty is what makes a number worth trusting. A report that admits its limits is believed more, not less.' },
      {
        say: 'Now the résumé. A good line has a strong verb, what you did, a number and a result. Keep it to one or two lines.',
        board: {
          title: 'Résumé lines that work',
          lines: [
            'Verb + what + number + result',
            'Predicted a bottle’s drain time with Torricelli’s law',
            'Ran five trials; measured Cd = 0.63, gap under 2%',
            'Not: “Did a fluids project for fun.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé line for this project?',
          replies: [
            'Interested in fluid mechanics',
            'Did a drain experiment with a bottle',
            'Ran a drain test: predicted 362 s, measured 357 s, explained the gap',
            'Used Torricelli’s law very well',
          ],
          right: 2,
          why: 'It names what you built, gives the numbers and shows you explained the gap. An interviewer can ask about every part of it. “Very well” and “interested in” are claims; numbers are evidence.',
        },
      },
      {
        say: 'For an interview, tell it as a story with four beats: the situation, the task, what you did, and the result. Practice it out loud for one minute.',
        board: {
          title: 'The one-minute interview story',
          lines: [
            'Situation: I wanted to test if I could predict a flow',
            'Task: predict, measure and explain a drain time',
            'Action: modeled, ran five trials, changed one thing',
            'Result: within 1.4%, and I learned what moves Cd',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and project summary',
          kind: 'write',
          prompt: 'Write a project summary of 40 to 110 words for your résumé or portfolio. Say what you predicted, what you measured (with numbers) and what you learned about the gap.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what you predicted', uses: 'predict', flags: 'i' },
            { name: 'Says what you measured', uses: 'measur', flags: 'i' },
            { name: 'Includes at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
            { name: 'Avoids empty words like very or really', lacks: '\\b(very|really|stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Predicted, Built, Measured. Then what you did.',
            'Add your numbers: the prediction, the measurement, the percent gap. End with what you learned about why they differed.',
          ],
          solution: 'Predicted the drain time of a plastic bottle with Torricelli’s law and measured it in five trials at home. The model gave 362 seconds with a discharge coefficient of 0.62, and the average measured time was 357 seconds, a gap of 1.4 percent. I plotted the square root of the water depth against time to check the pattern. Along the way I learned that the size of the hole matters most, because time grows as one over its diameter squared.',
          review: 'The professor looks for strong verbs, real numbers from the project, an honest explanation of the gap and no filler.',
          after: 'That is a paragraph you can paste into a portfolio and speak from in an interview.',
        },
      },
      {
        say: 'What next? Here is a short list for this subject and for an engineering path.',
        board: {
          title: 'What to learn next',
          lines: [
            'The Moody chart: finding f for any pipe',
            'Boundary layers and turbulence, in more depth',
            'ENGR 301: costs and planning a project',
            'The FE exam, then work toward a PE license (U.S.)',
          ],
        },
      },
      { say: 'The FE exam includes fluid mechanics. It is the first step toward a PE license in the U.S., so this class counts toward it.' },
      { say: 'Put the project where it can be found: a folder, a portfolio page, or a project entry on your résumé site.' },
      {
        note: {
          prompt: 'Write the one thing you would do differently in this project, and the next fluid question you would like to test.',
          example: 'I would measure the hole with a drill gauge. Next I want to test how pipe length changes the flow from a tank.',
        },
      },
      { pause: 'Questions? About the report, the résumé line, the interview story, or what to study next? Ask now.' },
      { say: 'You predicted, measured, checked, improved and explained. That is the whole loop of engineering, and you did it with a bottle and a pin.' },
    ],
    recap: [
      'A one-page report leads with the finding: question, method, a table and one labeled plot, the gap and its likely causes, and one next step.',
      'Résumé lines use verb + what + number + result. Numbers are evidence; words like “very” are only claims.',
      'Tell the project as a one-minute story: situation, task, action, result. Practice it aloud.',
      'Next steps: friction factors and the Moody chart, boundary layers, then the FE exam if you want to become a Professional Engineer in the U.S.',
    ],
    words: [
      { term: 'technical report', means: 'a short, factual write-up of a question, a method, a result and its limits' },
      { term: 'portfolio', means: 'a collection of your work you can show to a school or an employer' },
      { term: 'résumé line', means: 'a short, number-backed statement of something you did' },
      { term: 'Moody chart', means: 'a chart that gives the pipe friction factor from Reynolds number and roughness' },
    ],
    homework: {
      deed: 'Finish your one-page report and send it to one person',
      how: '1. Write the one-page report: a title with a number in it, the question, the method, a table, one labeled plot (√h against time, or the improvement), the gap and its likely causes, and one next step. 2. Write your résumé line and a one-minute interview story. 3. Send the page to one person you trust (a friend, a teacher, a relative) and ask what was unclear. 4. Save the report, the data and the video in one folder.',
      link: 'https://ncees.org/engineering/fe/',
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
  {
    ask: 'A vertical gate is 1 m wide and 2 m tall, with its top edge at the water surface. What force does the water put on it? Use ρ = 1000 kg/m³ and g = 9.81 m/s².',
    replies: ['9.8 kN', '39.2 kN', '19.6 kN', '4.9 kN'],
    right: 2,
    why: 'The middle is 1 m down and the area is 2 m², so F = ρ g h_c A = 1000 × 9.81 × 1 × 2 = 19.6 kN. Using the bottom pressure for the whole gate would give 39.2 kN, double.',
  },
  {
    ask: 'Water at 2 m/s flows through a fully open globe valve (K = 10). What head does the valve cost? Use h = K v² / 2g with g = 9.81.',
    replies: ['0.20 m', '1.02 m', '20 m', '2.04 m'],
    right: 3,
    why: 'h = K v² / 2g = 10 × 4 / 19.62 = 2.04 m. Leaving out the g gives 20 m, and forgetting to square the speed gives 1.02 m.',
  },
  {
    ask: 'A car travels at 45 mph. Which speed do you put into the drag formula in SI units? (1 mph = 0.447 m/s.)',
    replies: ['45 m/s', '20.1 m/s', '72 m/s', '10.1 m/s'],
    right: 1,
    why: '45 × 0.447 = 20.1 m/s. Using 45 directly overstates the speed by more than twice, and since drag follows v², the force would be five times too big.',
  },
  {
    ask: 'A client needs 25 gpm at 60 ft of head for a transfer line. Which pump, by its data sheet, is the best choice?',
    replies: [
      '25 gpm at 72 ft',
      '25 gpm at 45 ft',
      '25 gpm at 58 ft',
      '25 gpm at 140 ft',
    ],
    right: 0,
    why: 'It must give at least 60 ft at 25 gpm. The 72 ft pump has a modest margin. The 45 and 58 ft pumps fall short, and the 140 ft pump would have to be throttled, wasting energy.',
  },
  {
    ask: 'A hydrant test at 800 gpm shows static 60 psi and residual 50 psi. What flow does the 0.54 rule give at 20 psi? (4^0.54 ≈ 2.11)',
    replies: ['800 gpm', '1,130 gpm', '1,690 gpm', '3,200 gpm'],
    right: 2,
    why: 'Q = 800 × ((60 − 20) / (60 − 50))^0.54 = 800 × 4^0.54 = 800 × 2.11 ≈ 1,690 gpm. Simply multiplying by 4 gives 3,200, which ignores the exponent.',
  },
  {
    ask: 'A wind tunnel balance reads 2.9 N with the model and 0.5 N for the stand alone. At 15 m/s in air of 1.2 kg/m³ with a frontal area of 0.02 m², what is C_D?',
    replies: ['0.89', '1.07', '0.74', '0.53'],
    right: 0,
    why: 'Remove the tare: F = 2.9 − 0.5 = 2.4 N. q = ½ × 1.2 × 15² = 135 Pa, so C_D = 2.4 / (135 × 0.02) = 0.89. Skipping the tare gives 1.07.',
  },
  {
    ask: 'Water at 1 m/s is stopped suddenly in a pipe with wave speed a = 1,000 m/s. A valve closing in which time gives the full pressure spike for a 150 m pipe? (Sudden means less than 2L / a.)',
    replies: ['10 s', '0.1 s', '3 s', '1 s'],
    right: 1,
    why: '2L / a = 2 × 150 / 1000 = 0.3 s. Only a closure faster than that, such as 0.1 s, gives the full Joukowsky spike. Closing in 3 s or more softens it a lot.',
  },
  {
    ask: 'A manager says a relief valve weeps and should be removed. What is the right response?',
    replies: [
      'Remove it, since the pipe is strong',
      'Screw down its spring until it stops',
      'Cap its outlet so nothing leaks',
      'Log the line pressure, find the cause, then service or replace it',
    ],
    right: 3,
    why: 'A relief valve is a safety device, the last guard against a spike. Removing, capping or over-tightening one is how pipes burst. Find out why it weeps and repair or replace it.',
  },
  {
    ask: 'In the bottle project, you make the hole half as wide and keep everything else the same. By what factor does the drain time change?',
    replies: ['×1/2', '×4', '×2', 'No change'],
    right: 1,
    why: 'Time goes as A / a, and the hole’s area a goes as d². Half the width is a quarter of the area, so the bottle takes four times as long to drain.',
  },
  {
    ask: 'In the bottle project, you plot √h against time for one drain. If the model holds, what should the plot look like?',
    replies: [
      'A curve that bends sharply upward',
      'A flat line',
      'A straight line sloping downward',
      'A circle',
    ],
    right: 2,
    why: 'The model says √h falls steadily with time, so the plot is a straight line. A bend means the flow is not following Torricelli’s law, for example with a bubble or the cap on.',
  },
];
