// ENGR 203 — Thermodynamics. Professor Naledi Dlamini, the Flow Lab, in the
// Forge Hall. Four lessons and the final test; the shape is written at the top
// of ./index.js. Conventions throughout: SI units, temperatures in kelvin
// wherever a ratio is taken (K = °C + 273.15, rounded to 273 in the head),
// work by the system is positive, heat into the system is positive. Property
// values are the standard textbook steam and R-134a table values, rounded.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr203-1',
    title: 'Energy, heat, work and the first law',
    minutes: 14,
    goals: [
      'Apply the first law to a closed system: ΔU = Q − W',
      'Compute heat with Q = m c ΔT and boundary work with W = P ΔV',
      'Write a steady-flow energy balance for an open system',
    ],
    steps: [
      {
        say: 'Welcome to Thermodynamics: how energy moves and what it can do. A power plant, a refrigerator and a car engine all obey the same two laws.',
        board: {
          title: 'Thermodynamics: energy accounting',
          lines: [
            'Energy is conserved: it moves or changes form',
            'Heat Q and work W: energy crossing a boundary',
            'Internal energy U: energy stored inside',
            'The first law is the bookkeeping',
          ],
        },
      },
      { say: 'First draw a boundary around the thing you study. Inside is the system, outside the surroundings. You choose the line, so choose it well.' },
      { say: 'A closed system has fixed mass, like gas in a sealed piston. An open system lets mass flow through: a turbine, a pump, a nozzle.' },
      { say: 'Heat is energy moving because of a temperature difference. Work is energy moving by a force over a distance. Neither is stored. Both are in transit.' },
      {
        say: 'Here is the first law for a closed system. Heat in raises the energy. Work done by the system lowers it. Keep the signs straight and it is easy.',
        board: {
          title: 'First law, closed system',
          lines: [
            'ΔU = Q − W',
            'Q > 0: heat INTO the system',
            'W > 0: work done BY the system',
            'Example: Q = 500 kJ in, W = 200 kJ out: ΔU = +300 kJ',
          ],
        },
      },
      { say: 'Watch the sign of work. A piston pushing IN on the gas makes W negative. A gas pushing OUT makes W positive.' },
      {
        check: {
          ask: 'A gas loses 50 kJ of heat while 30 kJ of work is done on it by a piston pushing in. What is ΔU?',
          replies: ['−80 kJ', '+20 kJ', '−20 kJ', '+80 kJ'],
          right: 2,
          why: 'Q = −50 kJ (heat out). Work done ON the gas means W = −30 kJ. ΔU = Q − W = −50 − (−30) = −20 kJ. The gas lost more heat than the work gave back.',
        },
      },
      { say: 'Heat raises temperature, with a price set by the material. The specific heat c is the heat needed to warm one kilogram by one kelvin.' },
      {
        say: 'Water is unusually hard to warm: about 4.18 kJ per kilogram per kelvin. Air is about 1.0. Water stores a lot of energy for a small temperature rise.',
        board: {
          title: 'Heating a substance',
          lines: [
            'Q = m c ΔT',
            'Water: c ≈ 4.18 kJ/(kg·K).  Air: cₚ ≈ 1.005',
            'Example: 2 kg water, 20 °C to 80 °C',
            'Q = 2 × 4.18 × 60 = 501.6 kJ',
          ],
        },
      },
      {
        solve: {
          title: 'Heating a tank of water',
          prompt: 'How much heat, in kJ, warms 3 kg of water from 15 °C to 65 °C? Use `Q = m c ΔT` with c = 4.18 kJ/(kg·K).',
          answer: 627,
          tolerance: 2,
          unit: 'kJ',
          hints: [
            'The temperature change is 65 − 15 = 50 K, the same size as 50 °C.',
            'Q = 3 × 4.18 × 50.',
          ],
          solution: 'ΔT = 65 − 15 = 50 K (a change in °C equals a change in K). Q = m c ΔT = 3 × 4.18 × 50 = 627 kJ. A typical home electric kettle delivers about 1.8 kJ per second, so this would take about 6 minutes.',
        },
      },
      {
        lab: {
          title: 'Mixing hot and cold water',
          at: 0,
          intro: 'Come to the demonstration table. Two foam cups, a digital thermometer and a scale. We will use the first law to predict a final temperature.',
          steps: [
            {
              do: 'Weigh 200 g of water at 80 °C and 200 g at 20 °C',
              see: 'The hot cup steams a little. The cold one is room temperature. Both are weighed on the scale, 0.200 kg each.',
            },
            {
              do: 'Pour the hot into the cold and stir',
              ask: 'Same mass of the same stuff. Ignoring losses, what temperature will it settle at?',
              replies: ['50 °C', '60 °C', '100 °C'],
              right: 0,
              why: 'Heat lost by the hot water equals heat gained by the cold: m c (80 − T) = m c (T − 20). Mass and c cancel, so T = 50 °C, the average.',
            },
            {
              do: 'Read the thermometer',
              see: 'It settles at 49 °C. A degree is lost: the foam cup and the thermometer soaked up a little heat, and a little escaped into the air.',
            },
            {
              do: 'Repeat with 100 g hot and 300 g cold',
              ask: 'The same hot water but a bigger cold bath: 100 g at 80 °C into 300 g at 20 °C. Final temperature?',
              replies: ['50 °C', '35 °C', '65 °C'],
              right: 1,
              why: '100 (80 − T) = 300 (T − 20). So 8000 − 100T = 300T − 6000, giving 400T = 14,000 and T = 35 °C. The larger mass moves the result toward its own temperature.',
            },
          ],
          record: 'In your own words: where did the heat the hot water lost go?',
          after: 'Energy is conserved. What the hot water lost, the cold gained, plus a bit to the cup.',
        },
      },
      {
        say: 'Gas can also do work. When a gas expands against a constant pressure, the work is the pressure times the volume change.',
        board: {
          title: 'Boundary work at constant pressure',
          lines: [
            'W = P ΔV   (kPa × m³ = kJ)',
            'P = 200 kPa, V from 0.1 to 0.3 m³',
            'W = 200 × 0.2 = 40 kJ  (by the gas)',
            'Pressure here is absolute, not gauge',
          ],
        },
      },
      { say: 'One more check on units: kPa times cubic meters is kilojoules. Pressure 500 kPa and a volume change of 0.02 m³ is 10 kJ, with no conversion at all.' },
      {
        solve: {
          title: 'Heating a gas in a piston',
          prompt: 'A gas in a piston expands at a constant 150 kPa from 0.2 m³ to 0.6 m³ while taking in 100 kJ of heat. What is its change in internal energy, in kJ?',
          answer: 40,
          unit: 'kJ',
          hints: [
            'First the work: W = P ΔV = 150 × (0.6 − 0.2) kJ.',
            'W = 60 kJ by the gas. Then ΔU = Q − W = 100 − 60.',
          ],
          solution: 'W = P ΔV = 150 kPa × 0.4 m³ = 60 kJ (done by the gas). ΔU = Q − W = 100 − 60 = +40 kJ. Of the 100 kJ of heat, 60 kJ left as work and 40 kJ stayed as stored energy.',
        },
      },
      { say: 'Open systems differ. Flowing fluid carries energy and must also push its way in. We fold both into one property: enthalpy.' },
      {
        say: 'Enthalpy is h = u + P v. For a steady flow, the heat in minus the work out equals the mass flow rate times the enthalpy change.',
        board: {
          title: 'Steady-flow energy balance',
          lines: [
            'h = u + P v   (kJ/kg)',
            'Q̇ − Ẇ = ṁ (h₂ − h₁)   (ignoring speed and height)',
            'Air heater: ṁ = 0.5 kg/s, cₚ = 1.005, ΔT = 30 K',
            'Q̇ = 0.5 × 1.005 × 30 = 15.1 kW',
          ],
        },
      },
      { say: 'A turbine, pump or compressor trades work with the fluid. A nozzle or heater does none. The balance simplifies once you name what the device does.' },
      {
        check: {
          ask: 'Steam flows through an insulated turbine at 2 kg/s. Enthalpy falls from 3200 to 2200 kJ/kg. How much power does it produce?',
          replies: ['2,000 kW', '1,000 kW', '5,400 kW', '500 kW'],
          right: 0,
          why: 'Insulated means Q̇ = 0. Ẇ = ṁ (h₁ − h₂) = 2 × (3200 − 2200) = 2,000 kW. That is about the average use of 1,500 U.S. homes.',
        },
      },
      {
        explain: {
          ask: 'Explain why heat and work are not “stored” in a system, but internal energy is.',
          look: ['boundary', 'transit', 'cross', 'internal', 'energy'],
          model: 'Heat and work are ways energy crosses the boundary. Once inside, the energy is just internal energy. A system holds internal energy, not heat or work.',
        },
      },
      { pause: 'Questions? The first law is simple, but you have to keep your signs and your boundary clear. Ask if the sign convention feels slippery.' },
    ],
    recap: [
      'For a closed system, ΔU = Q − W: heat in is positive and work done by the system is positive.',
      'Heating a substance takes Q = m c ΔT. Water needs about 4.18 kJ per kilogram per kelvin.',
      'Boundary work at constant pressure is W = P ΔV, with absolute pressure.',
      'For steady flow, Q̇ − Ẇ = ṁ Δh, where enthalpy h = u + Pv includes the energy to push the fluid along.',
    ],
    words: [
      { term: 'system', means: 'the part of the world inside the boundary you chose to study' },
      { term: 'internal energy', means: 'energy stored inside a substance by its molecules, U' },
      { term: 'first law', means: 'energy is conserved: ΔU = Q − W for a closed system' },
      { term: 'specific heat', means: 'heat needed to raise 1 kg of a substance by 1 K' },
      { term: 'enthalpy', means: 'u + Pv, the energy a flowing fluid carries' },
    ],
    homework: {
      deed: 'Predict and measure a hot and cold water mix',
      how: 'Use a kitchen scale and a thermometer. Mix, say, 200 g of hot tap water and 400 g of cold. Predict the final temperature with m c ΔT bookkeeping, then stir and measure. Explain the gap, which is usually a degree or two.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr203-2',
    title: 'Properties of steam, air and refrigerants',
    minutes: 14,
    goals: [
      'Read a saturated steam table and tell the phase from T and P',
      'Find the enthalpy of a mixture using its quality',
      'Use the ideal gas law for air and a refrigerant table',
    ],
    steps: [
      {
        say: 'To use the first law you need enthalpy and volume. Water and refrigerants have no simple formula, so engineers read tables. Let’s learn to.',
        board: {
          title: 'Properties come from tables',
          lines: [
            'Steam and refrigerants: look them up',
            'Air at ordinary conditions: ideal gas, Pv = RT',
            'Two independent properties fix a pure fluid’s state',
            'Always use ABSOLUTE pressure and kelvin',
          ],
        },
      },
      { say: 'At a given pressure, water boils at one temperature only: the saturation temperature. At 100 kPa it is 99.6 °C, and it falls as the pressure falls.' },
      {
        say: 'This is a piece of the saturated steam table. Subscript f means saturated liquid, g means saturated vapor, and fg is the difference: the latent heat.',
        board: {
          title: 'Saturated water (rounded)',
          lines: [
            'P (kPa)   Tsat °C   hf     hfg     hg   (kJ/kg)',
            '   10       45.8    191.8  2392.1  2583.9',
            '  100       99.6    417.5  2257.5  2675.0',
            ' 1000      179.9    762.5  2014.6  2777.1',
          ],
        },
      },
      { say: 'Notice hfg shrinks as pressure rises. At high pressure liquid and vapor grow more alike, so less heat is needed to turn one into the other.' },
      { say: 'Always use absolute pressure in the tables. A gauge reads pressure above the atmosphere, which is about 101 kPa, so add it to get absolute.' },
      {
        say: 'Compare the actual temperature with Tsat at that pressure. Colder: compressed liquid. Hotter: superheated vapor. Exactly at Tsat: maybe a mix.',
      },
      {
        check: {
          ask: 'Water at 100 kPa has a temperature of 150 °C. Tsat at 100 kPa is 99.6 °C. What phase is it?',
          replies: ['Compressed liquid', 'Saturated mixture', 'Superheated vapor', 'Saturated liquid'],
          right: 2,
          why: 'It is hotter than the boiling temperature for that pressure, so it is all vapor and has been heated past saturation: superheated vapor.',
        },
      },
      {
        say: 'Between saturated liquid and saturated vapor, under the vapor dome, water is part liquid, part vapor. Quality x is the mass fraction that is vapor.',
        board: {
          title: 'Quality of a mixture',
          lines: [
            'x = m_vapor / m_total  (0 to 1)',
            'h = hf + x · hfg',
            'Example: 100 kPa, x = 0.90',
            'h = 417.5 + 0.90 × 2257.5 = 2449 kJ/kg',
          ],
        },
      },
      {
        solve: {
          title: 'Enthalpy of a wet mixture',
          prompt: 'Water at 1000 kPa is a saturated mixture with quality x = 0.5. Using hf = 762.5 and hfg = 2014.6 kJ/kg, what is its enthalpy in kJ/kg?',
          answer: 1769.8,
          tolerance: 1,
          unit: 'kJ/kg',
          hints: [
            'Use h = hf + x · hfg.',
            'x · hfg = 0.5 × 2014.6 = 1007.3. Add hf.',
          ],
          solution: 'h = hf + x hfg = 762.5 + 0.5 × 2014.6 = 762.5 + 1007.3 = 1769.8 kJ/kg. Half the mass is vapor, so it sits halfway between the liquid value 762.5 and the vapor value 2777.1.',
        },
      },
      { say: 'Inside the dome, temperature does not rise as you add heat. All the heat goes into turning liquid to vapor. That is why a boiling pot holds steady.' },
      { say: 'A mixture’s temperature tells you nothing about its quality. Both liquid and vapor sit at Tsat, so you need a second property, like x.' },
      {
        lab: {
          title: 'Boiling under different pressures',
          at: 0,
          intro: 'Come to the demonstration table. A kettle with a thermometer, and a bell jar on a vacuum pump. We will watch Tsat move.',
          steps: [
            {
              do: 'Heat the kettle with the thermometer in it',
              see: 'The temperature climbs steadily at first, then levels at about 100 °C when the water begins to boil, although the burner stays on full.',
            },
            {
              do: 'Think about the plateau',
              ask: 'The burner is still adding heat. Where does that heat go during the plateau?',
              replies: ['Into turning liquid into vapor', 'It is lost to the air', 'Into raising the pressure'],
              right: 0,
              why: 'That is the latent heat, hfg. Each kilogram that boils takes about 2257 kJ at atmospheric pressure while the temperature stays at Tsat.',
            },
            {
              do: 'Warm water at 50 °C goes under the bell jar; start the pump',
              see: 'As the pressure falls, small bubbles appear, then the whole surface bubbles. The water is boiling at 50 °C. A gauge shows the jar at about 12 kPa absolute.',
            },
            {
              do: 'Consider a pressure cooker at about 200 kPa absolute',
              ask: 'The steam table gives Tsat of 120 °C at 200 kPa. What does that mean for the cooking?',
              replies: ['Water boils at 120 °C, hotter than an open pot, so food cooks faster', 'Water boils at 80 °C, so food cooks slower', 'Water cannot boil at all'],
              right: 0,
              why: 'Higher pressure raises Tsat. The food sits in water at 120 °C instead of 100 °C, which is why a pressure cooker is quick. Low pressure does the opposite, at altitude too.',
            },
          ],
          record: 'In your own words: how does pressure change the boiling temperature, and why did the bell jar water boil at 50 °C?',
          after: 'Boiling is not a temperature. It is a temperature at a particular pressure.',
        },
      },
      {
        say: 'Hotter than Tsat, superheated steam has its own table with two inputs. At 1000 kPa and 300 °C the enthalpy is about 3052 kJ/kg.',
        board: {
          title: 'Superheated steam, 1000 kPa',
          lines: [
            'Saturated vapor: 179.9 °C, hg = 2777 kJ/kg',
            'At 300 °C: h ≈ 3052 kJ/kg',
            'Heat to superheat 1 kg from sat. vapor to 300 °C:',
            'q = 3052 − 2777 ≈ 275 kJ/kg',
          ],
        },
      },
      {
        say: 'Air at ordinary conditions is simpler. It behaves as an ideal gas: Pv = RT, with R = 0.287 kJ/(kg·K) for air, P in kPa, and T in kelvin.',
        board: {
          title: 'Ideal gas: air',
          lines: [
            'P v = R T,   R = 0.287 kJ/(kg·K)',
            'Example: 100 kPa, 27 °C = 300 K',
            'v = 0.287 × 300 / 100 = 0.861 m³/kg',
            'Density = 1/v = 1.16 kg/m³',
          ],
        },
      },
      {
        solve: {
          title: 'Specific volume of air',
          prompt: 'Air is at 200 kPa absolute and 27 °C (take 300 K). What is its specific volume v, in m³/kg? Use `P v = R T` with R = 0.287 kJ/(kg·K).',
          answer: 0.4305,
          tolerance: 0.005,
          unit: 'm³/kg',
          hints: [
            'Solve for v: v = R T / P.',
            'v = 0.287 × 300 / 200.',
          ],
          solution: 'v = R T / P = 0.287 × 300 / 200 = 86.1 / 200 = 0.4305 m³/kg. Double the pressure of the 100 kPa example and the volume per kilogram halves.',
        },
      },
      {
        check: {
          ask: 'You heat 1 kg of air at constant pressure by 100 K. With cₚ = 1.005 kJ/(kg·K), how much heat does it take?',
          replies: ['About 71.8 kJ', 'About 287 kJ', 'About 28.7 kJ', 'About 100.5 kJ'],
          right: 3,
          why: 'At constant pressure the heat goes to Δh = cₚ ΔT = 1.005 × 100 = 100.5 kJ. The 71.8 would use cv, the constant-volume value, which applies in a rigid tank.',
        },
      },
      { say: 'For big swings cₚ creeps up, so engineers read an air table of h against T: 300.19 kJ/kg at 300 K, 1046.04 at 1000 K. A gap of 746, not 704.' },
      {
        say: 'Refrigerants like R-134a have their own tables, read just like steam. The difference is the temperatures: they boil far below zero at low pressure.',
        board: {
          title: 'R-134a saturated (rounded)',
          lines: [
            '140 kPa:  Tsat −18.8 °C,  hg = 239.2 kJ/kg',
            '800 kPa:  Tsat +31.3 °C,  hf = 95.5, hg = 267.3',
            'Low pressure: boils cold, absorbs heat',
            'High pressure: condenses warm, gives heat away',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps to find the phase of water from T and P, and what x means.',
          example: 'Look up Tsat at the pressure. If T is below, liquid. If above, vapor. If equal, it is a mix, and x is the vapor fraction by mass.',
        },
      },
      { pause: 'Questions? Tables are slow at first. Between rows we interpolate in a straight line. The NIST website has a free steam table calculator as well.' },
    ],
    recap: [
      'Water boils at the saturation temperature for its pressure: about 99.6 °C at 100 kPa, lower at lower pressure.',
      'Compare T with Tsat: below is compressed liquid, above is superheated vapor. In between, a mixture with quality x.',
      'For a mixture, h = hf + x hfg. Temperature stays at Tsat while heat is added in the dome.',
      'Air is an ideal gas: Pv = RT with R = 0.287 kJ/(kg·K), absolute P and T. Refrigerants are read from tables like steam.',
    ],
    words: [
      { term: 'saturation temperature', means: 'the boiling temperature at a given pressure' },
      { term: 'quality', means: 'the fraction of a mixture’s mass that is vapor, x' },
      { term: 'superheated vapor', means: 'vapor hotter than its saturation temperature' },
      { term: 'latent heat', means: 'heat absorbed in changing phase at constant temperature, hfg' },
      { term: 'ideal gas', means: 'a gas that follows Pv = RT, such as air at ordinary conditions' },
      { term: 'refrigerant', means: 'a fluid used to carry heat in a refrigeration cycle, such as R-134a' },
    ],
    homework: {
      deed: 'Look up a steam table and find three saturation values',
      how: 'Open the NIST Chemistry WebBook fluid properties page, choose water, pick saturation properties and set the units to kJ/kg. At 100 kPa write down Tsat, hf and hg. Check that hg − hf matches hfg ≈ 2257 kJ/kg and that Tsat is about 99.6 °C.',
      link: 'https://webbook.nist.gov/chemistry/fluid/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr203-3',
    title: 'The second law and entropy',
    minutes: 14,
    goals: [
      'State the second law and what it forbids',
      'Find the Carnot limit for an engine or a refrigerator',
      'Compute entropy change and use it to test a process',
    ],
    steps: [
      {
        say: 'The first law allows things nature never does. Coffee never heats itself by cooling the room. The second law explains why: it sets direction.',
        board: {
          title: 'What the second law says',
          lines: [
            'Processes have a direction',
            'Kelvin-Planck: an engine must reject some heat to a cold sink',
            'Clausius: heat will not flow cold to hot by itself',
            'Both say the same thing, in two ways',
          ],
        },
      },
      { say: 'A heat engine takes heat Q_H from a hot source, turns part of it into work W, and must dump the rest Q_L into a cold sink. It cannot dump zero.' },
      { say: 'A reversible process is ideal: no friction, no waste. Real ones are irreversible: friction, mixing, heat flowing across a temperature gap.' },
      {
        say: 'Sadi Carnot found the best any engine can do between two temperatures. It depends only on those temperatures, in kelvin, and not on the fluid.',
        board: {
          title: 'Carnot efficiency',
          lines: [
            'η_max = 1 − T_C / T_H   (kelvin!)',
            'T_H = 600 K, T_C = 300 K',
            'η_max = 1 − 300/600 = 50%',
            'Every real engine is below this',
          ],
        },
      },
      { say: 'Why kelvin? Efficiency depends on a ratio of true temperatures, and zero kelvin is the true bottom of the temperature scale.' },
      {
        check: {
          ask: 'An engine runs between a hot source at 327 °C and a cold sink at 27 °C. What is the Carnot efficiency?',
          replies: ['91.7%', '8.3%', '50%', '10%'],
          right: 2,
          why: 'Use kelvin: 327 °C = 600 K, 27 °C = 300 K. η = 1 − 300/600 = 50%. Using Celsius gives 91.7%, a classic and dangerous mistake.',
        },
      },
      { say: 'Run it backward and you get a refrigerator. Its best COP, heat moved per unit of work, is the cold temperature over the gap: T_C / (T_H − T_C).' },
      {
        say: 'Now entropy, the property that tracks direction. When heat Q enters at a steady temperature T, the entropy of that body changes by Q over T.',
        board: {
          title: 'Entropy',
          lines: [
            'ΔS = Q / T   (heat at constant T, kJ/K)',
            'Hot body losing heat: ΔS negative',
            'Cold body gaining heat: ΔS positive',
            'Universe: ΔS_total ≥ 0, never negative',
          ],
        },
      },
      { say: 'The second law in one line: total entropy only stays the same or grows. Equal means perfectly reversible. Real processes make it grow.' },
      {
        say: 'Example. 1000 kJ of heat flows from an 800 K source to a 300 K sink. The source loses entropy. The sink gains more, because the temperature is lower.',
        board: {
          title: 'Heat flowing hot to cold',
          lines: [
            'ΔS_hot = −1000 / 800 = −1.25 kJ/K',
            'ΔS_cold = +1000 / 300 = +3.33 kJ/K',
            'ΔS_total = +2.08 kJ/K  (positive: allowed)',
            'Flow the other way: −2.08, impossible',
          ],
        },
      },
      {
        solve: {
          title: 'Entropy of a heat flow',
          prompt: 'Heat of 1500 kJ flows from a reservoir at 600 K to one at 300 K. What is the total entropy change of the two reservoirs, in kJ/K?',
          answer: 2.5,
          tolerance: 0.02,
          unit: 'kJ/K',
          hints: [
            'The hot one loses 1500 kJ: ΔS = −1500 / 600. The cold one gains it: ΔS = +1500 / 300.',
            '−2.5 + 5.0.',
          ],
          solution: 'ΔS_hot = −1500/600 = −2.5 kJ/K. ΔS_cold = +1500/300 = +5.0 kJ/K. Total = +2.5 kJ/K. Positive, so the flow is possible, as hot-to-cold flow always is.',
        },
      },
      {
        check: {
          ask: 'A device moves heat from a cold room to a hot one with no work input. Total entropy would fall. What does the second law say?',
          replies: ['Allowed if it is well insulated', 'Allowed if it is very small', 'Impossible, since total entropy would drop', 'Allowed, since energy is conserved'],
          right: 2,
          why: 'A negative total entropy change is what the second law forbids. Energy conservation alone would permit it, which is exactly why we need a second law.',
        },
      },
      {
        say: 'Phase change adds entropy too. Boiling is heat in at constant temperature, so ΔS is hfg over Tsat. Water at 100 kPa has Tsat of 372.8 K.',
        board: {
          title: 'Boiling raises entropy',
          lines: [
            'ΔS = m h_fg / T_sat',
            '1 kg water at 100 kPa: 2257.5 / 372.8',
            'ΔS = 6.06 kJ/K',
            'Vapor molecules have far more ways to be arranged',
          ],
        },
      },
      { say: 'Entropy is sometimes called disorder. Better to think of it as how spread out the energy is. Spread-out energy is hard to turn into work.' },
      {
        lab: {
          title: 'How good can this engine be?',
          at: 2,
          intro: 'Come over to the heat engine. Kofi has it running between a hot plate and a cold one. Let’s find its limit, and what it actually does.',
          steps: [
            {
              do: 'Read the two plates: hot 90 °C, cold 20 °C',
              ask: 'In kelvin the plates are 363 K and 293 K. What is the Carnot limit?',
              replies: ['About 19%', 'About 78%', 'About 70%'],
              right: 0,
              why: 'η = 1 − 293/363 = 0.193, about 19%. Using Celsius, 1 − 20/90, would give 78%, which is wildly wrong. A small temperature gap means a small limit.',
            },
            {
              do: 'Watch the engine run',
              see: 'The little flywheel turns, slowly and steadily. Kofi counts the heat going in: 600 J through the hot plate over a minute, and 36 J of work coming out at the flywheel.',
            },
            {
              do: 'Work out the efficiency: 36 J out of 600 J',
              ask: 'Efficiency is W / Q_H. Where does it land, compared with the 19% limit?',
              replies: ['6%, well under the limit', '19%, right at the limit', '36%, above the limit'],
              right: 0,
              why: 'η = 36/600 = 6%. A third of the limit, as Kofi said. Friction, heat leaking directly from hot plate to cold, and other irreversibilities eat the rest.',
            },
            {
              do: 'Kofi says another group claims 25% from this setup',
              ask: 'Should you believe a 25% efficiency between those two plates?',
              replies: ['Yes, with a better design', 'No, it breaks the second law', 'Yes, if it runs slowly'],
              right: 1,
              why: 'The Carnot limit for 363 K and 293 K is 19%. Nothing can beat it between those temperatures. Someone mis-measured, or the numbers are wrong.',
            },
          ],
          record: 'In your own words: what limits this engine, and what would raise the limit?',
          after: 'Raise the hot side or lower the cold side and the limit grows. That is why turbines run so hot.',
        },
      },
      { say: 'Your car’s engine is far from the Carnot limit. A typical gasoline engine turns only about 20 to 35 percent of the fuel’s energy into useful work.' },
      {
        explain: {
          ask: 'Explain in your own words what entropy and the second law tell you about which processes can happen.',
          look: ['entropy', 'increase', 'direction', 'reversible', 'universe'],
          model: 'The total entropy of everything involved can never decrease. A process is possible only if it keeps total entropy the same or raises it. That is what gives processes a direction.',
        },
      },
      { pause: 'Questions? Entropy is the hardest idea of the course. If it feels slippery, ask for another example of a total entropy check.' },
    ],
    recap: [
      'The second law gives processes a direction: no engine running in a cycle converts all its heat to work, and heat will not flow cold to hot by itself.',
      'The Carnot limit for an engine is 1 − T_C/T_H, in kelvin. No real engine does better, and real ones do worse.',
      'Entropy changes by Q/T for heat at constant temperature. The total entropy of everything involved never decreases.',
      'Use entropy to test a claim: if total ΔS would be negative, the process cannot happen.',
    ],
    words: [
      { term: 'second law', means: 'total entropy never decreases, which gives processes a direction' },
      { term: 'entropy', means: 'a property S that tracks the direction of processes; heat Q entering at temperature T adds Q/T' },
      { term: 'reversible process', means: 'an ideal process with no friction or waste, producing no entropy' },
      { term: 'Carnot efficiency', means: 'the highest possible efficiency between two temperatures, 1 − T_C/T_H' },
      { term: 'heat engine', means: 'a device that takes heat from a hot source and turns part of it into work' },
    ],
    homework: {
      deed: 'Find the Carnot limit for your own air conditioner',
      how: 'For a summer day, say 35 °C outside and 24 °C inside, find the Carnot COP = T_C / (T_H − T_C) in kelvin (about 27). Then find the efficiency rating on a real AC. In the U.S. it is an EER, and EER ÷ 3.412 is its COP. Real units achieve about 3 to 5, a small fraction of the limit.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr203-4',
    title: 'Engines, refrigerators and power cycles',
    minutes: 14,
    goals: [
      'Compute thermal efficiency and COP from heat and work',
      'Trace the four steps of a simple steam power cycle',
      'Analyze a refrigeration cycle with property values',
    ],
    steps: [
      {
        say: 'A cycle is a loop that returns to where it started. A machine that keeps running works in a cycle: the fluid goes round and always comes back.',
        board: {
          title: 'Cycles',
          lines: [
            'Back to the start: ΔU = 0 over a full cycle',
            'So W_net = Q_H − Q_L',
            'Engine: heat in, work out, heat rejected',
            'Efficiency: η = W_net / Q_H = 1 − Q_L / Q_H',
          ],
        },
      },
      { say: 'Example. An engine takes 500 kJ from the hot side and makes 150 kJ of work. Then η = 150/500 = 30%, and 350 kJ goes to the cold sink.' },
      {
        check: {
          ask: 'An engine takes in 800 kJ of heat and rejects 600 kJ to the surroundings each cycle. What is its thermal efficiency?',
          replies: ['75%', '25%', '33%', '60%'],
          right: 1,
          why: 'W_net = 800 − 600 = 200 kJ. η = 200/800 = 25%. The 75% is the fraction rejected, the very opposite of the useful part.',
        },
      },
      { say: 'Run it backward and you have a refrigerator or heat pump. Work moves heat from cold to hot. We rate it by COP, which can exceed 1.' },
      {
        say: 'A refrigerator’s job is the cold heat Q_L it removes. A heat pump’s job is the hot heat Q_H it delivers. Both must pay in work.',
        board: {
          title: 'Coefficient of performance',
          lines: [
            'Refrigerator: COP = Q_L / W_in',
            'Heat pump: COP = Q_H / W_in = COP_R + 1',
            'Fridge removes 300 kJ for 100 kJ of work',
            'COP = 3, and 400 kJ goes out into the room',
          ],
        },
      },
      { say: 'The Carnot COP for a heat pump is T_H / (T_H − T_C). The smaller the temperature lift, the better the pump works.' },
      {
        check: {
          ask: 'A heat pump with a COP of 3 uses 2 kW of electricity. How much heat does it deliver to the house?',
          replies: ['2 kW', '3 kW', '1 kW', '6 kW'],
          right: 3,
          why: 'COP = Q_H / W_in, so Q_H = 3 × 2 = 6 kW. Two thirds of it was pulled from outside air. That is why heat pumps beat plain electric heaters, which give 1 kW for 1 kW.',
        },
      },
      {
        lab: {
          title: 'A refrigeration loop on the table',
          at: 0,
          intro: 'Come to the demonstration table. A small refrigeration loop: compressor, two coils, a valve. Priya has put thermometers on each part.',
          steps: [
            {
              do: 'Run the loop and wait two minutes',
              see: 'The compressor hums. One coil frosts over and reads about −10 °C. The other coil, on the far side, feels warm and reads about 45 °C.',
            },
            {
              do: 'Identify the two coils',
              ask: 'Which coil gives heat out to the room?',
              replies: ['The cold, frosted coil', 'The warm coil, the condenser', 'The valve'],
              right: 1,
              why: 'The warm coil is the condenser: hot, compressed vapor condenses there and gives its heat to the room. The frosted one is the evaporator, soaking heat in.',
            },
            {
              do: 'Measure the power: 100 W in, 300 W absorbed',
              ask: 'Electricity in is 100 W and the cold coil absorbs 300 W. How much heat does the warm coil give off?',
              replies: ['300 W', '400 W', '200 W'],
              right: 1,
              why: 'Energy balance on the whole loop: Q_H = Q_L + W = 300 + 100 = 400 W. The work you pay for also ends up as heat.',
            },
            {
              do: 'Think about a fridge door left open',
              ask: 'You run a refrigerator with its door open in a sealed room. What happens to the room’s temperature?',
              replies: ['It drops steadily', 'It rises a little', 'It stays the same'],
              right: 1,
              why: 'The room is the system. The fridge adds its electrical work as heat, with nothing leaving, so the room warms. A refrigerator only moves heat; it never destroys it.',
            },
          ],
          record: 'In your own words: where does the heat from the food go, and how much extra heat comes with it?',
          after: 'Heat out is always heat in plus the work. A kitchen with a fridge is slightly warmer for it.',
        },
      },
      { say: 'Now the power plant. A simple steam cycle has four steps: a pump, a boiler, a turbine and a condenser. We follow one kilogram of water around.' },
      {
        say: 'The pump raises the pressure of the liquid. The boiler makes steam. The turbine lets it expand and makes the work. The condenser makes liquid again.',
        board: {
          title: 'An ideal Rankine cycle (rounded values)',
          lines: [
            '1: sat. liquid, 10 kPa        h₁ = 192 kJ/kg',
            '2: after pump, 5 MPa          h₂ = 197',
            '3: steam, 5 MPa, 400 °C       h₃ = 3196',
            '4: wet steam, ideal turbine   h₄ = 2105',
          ],
        },
      },
      { say: 'The pump work is tiny because liquid water is almost incompressible: v ΔP is about 0.001 × 4990, which is 5 kJ/kg, against a turbine making over 1000.' },
      { say: 'Notice what the pump costs. Pumping liquid is cheap; compressing gas is costly. That is why steam plants do well, and why condensing first matters.' },
      {
        solve: {
          title: 'Efficiency of a steam plant',
          prompt: 'Use h₁ = 192, h₂ = 197, h₃ = 3196 and h₄ = 2105 kJ/kg. Thermal efficiency = net work ÷ heat added in the boiler. Give it as a percent.',
          answer: 36.2,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Turbine work = h₃ − h₄. Pump work = h₂ − h₁. Boiler heat = h₃ − h₂.',
            'Net work = 1091 − 5 = 1086. Heat in = 3196 − 197 = 2999.',
          ],
          solution: 'w_turbine = 3196 − 2105 = 1091. w_pump = 197 − 192 = 5. w_net = 1086 kJ/kg. q_in = h₃ − h₂ = 2999 kJ/kg. η = 1086/2999 = 0.362, about 36%.',
        },
      },
      { say: 'Real plants run hotter and higher in pressure, lower the condenser pressure and reheat. Many reach 40 percent. Combined-cycle gas plants pass 50.' },
      {
        say: 'A refrigerator runs a loop of its own: compressor, condenser, expansion valve, evaporator. These R-134a table values are standard.',
        board: {
          title: 'Refrigeration cycle, R-134a',
          lines: [
            '1: sat. vapor, 140 kPa             h₁ = 239.16 kJ/kg',
            '2: ideal compressor, 800 kPa       h₂ = 275.39',
            '3: sat. liquid, 800 kPa            h₃ = 95.47',
            '4: valve throttles, h₄ = h₃, back to 140 kPa',
          ],
        },
      },
      {
        solve: {
          title: 'COP of a refrigerator',
          prompt: 'Using h₁ = 239.16, h₂ = 275.39 and h₃ = h₄ = 95.47 kJ/kg, find the COP = (heat absorbed in the evaporator) ÷ (compressor work).',
          answer: 3.97,
          tolerance: 0.03,
          hints: [
            'Heat absorbed in the evaporator: q_L = h₁ − h₄. Compressor work: w = h₂ − h₁.',
            'q_L = 239.16 − 95.47 = 143.69. w = 275.39 − 239.16 = 36.23.',
          ],
          solution: 'q_L = h₁ − h₄ = 239.16 − 95.47 = 143.69 kJ/kg. w_in = h₂ − h₁ = 275.39 − 239.16 = 36.23 kJ/kg. COP = 143.69 / 36.23 = 3.97, about four units of cooling per unit of electricity.',
        },
      },
      { say: 'Both cycles obey the first law’s balance around the loop. The second law decides how much work the loop costs, or how little it returns.' },
      {
        explain: {
          ask: 'Explain why no engine can reach 100% efficiency, and what a refrigerator needs that an engine does not.',
          look: ['second law', 'reject', 'heat', 'cold', 'work'],
          model: 'The second law says a cycle must reject some heat to a cold sink, so not all heat becomes work. A refrigerator needs work input to move heat from cold to hot, which does not happen alone.',
        },
      },
      { pause: 'Questions? That is the course. Every power plant, air conditioner and jet engine you meet is a variation on what you just did. Ask about any of them.' },
    ],
    recap: [
      'Over a cycle ΔU = 0, so W_net = Q_H − Q_L. Engine efficiency is η = W_net / Q_H.',
      'Refrigerators and heat pumps use work to move heat. COP_R = Q_L / W_in and COP_HP = Q_H / W_in = COP_R + 1.',
      'A steam power cycle is pump, boiler, turbine, condenser. The pump work is tiny and the turbine makes nearly all the work.',
      'A refrigeration cycle is compressor, condenser, valve and evaporator. Its COP is (h₁ − h₄)/(h₂ − h₁).',
    ],
    words: [
      { term: 'thermal efficiency', means: 'net work out divided by heat put in, W_net / Q_H' },
      { term: 'COP', means: 'coefficient of performance: desired heat moved per unit of work paid' },
      { term: 'Rankine cycle', means: 'the basic steam power cycle: pump, boiler, turbine, condenser' },
      { term: 'condenser', means: 'a heat exchanger where vapor gives up heat and becomes liquid' },
      { term: 'evaporator', means: 'a heat exchanger where liquid absorbs heat and becomes vapor' },
      { term: 'throttling valve', means: 'a restriction that drops a fluid’s pressure with no work and no change in enthalpy' },
    ],
    homework: {
      deed: 'Turn a refrigerator’s energy label into average watts',
      how: 'Find the U.S. EnergyGuide label on a refrigerator or an appliance (or look up its model online). Take its kWh per year, multiply by 1000 and divide by 8760 hours. For 400 kWh/yr that is about 46 W average. Then guess where those watts end up in your kitchen.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A gas receives 800 kJ of heat and does 300 kJ of work on a piston. What is its change in internal energy?',
    replies: ['+1,100 kJ', '+500 kJ', '−500 kJ', '+800 kJ'],
    right: 1,
    why: 'ΔU = Q − W = 800 − 300 = +500 kJ. Adding the two gives 1,100, which treats the work as another heat input.',
  },
  {
    ask: 'How much heat warms 5 kg of water from 10 °C to 30 °C? Use c = 4.18 kJ/(kg·K).',
    replies: ['20.9 kJ', '209 kJ', '83.6 kJ', '418 kJ'],
    right: 3,
    why: 'Q = m c ΔT = 5 × 4.18 × 20 = 418 kJ. A 20 °C change is a 20 K change.',
  },
  {
    ask: 'Water is at 100 kPa and 80 °C. Tsat at 100 kPa is 99.6 °C. What is its phase?',
    replies: ['Compressed liquid', 'Saturated mixture', 'Superheated vapor', 'Saturated vapor'],
    right: 0,
    why: 'At 80 °C it is colder than the boiling temperature for that pressure, so it is still liquid: compressed (subcooled) liquid.',
  },
  {
    ask: 'Water at 100 kPa is a mixture with quality 0.5. Using hf = 417.5 and hfg = 2257.5 kJ/kg, find its enthalpy.',
    replies: ['417.5 kJ/kg', '2,257.5 kJ/kg', '1,546 kJ/kg', '2,675 kJ/kg'],
    right: 2,
    why: 'h = hf + x hfg = 417.5 + 0.5 × 2257.5 = 1,546 kJ/kg. Half the mass is vapor, so it sits halfway between hf and hg = 2,675.',
  },
  {
    ask: 'Air at 250 kPa and 300 K behaves as an ideal gas with R = 0.287 kJ/(kg·K). What is its specific volume?',
    replies: ['2.90 m³/kg', '0.344 m³/kg', '86.1 m³/kg', '1.0 m³/kg'],
    right: 1,
    why: 'v = R T / P = 0.287 × 300 / 250 = 0.344 m³/kg. The 2.90 is the density in kg/m³, not a volume per kilogram. The 86.1 forgets to divide by P.',
  },
  {
    ask: 'An engine runs between a hot source at 427 °C and a cold sink at 27 °C. What is its Carnot efficiency?',
    replies: ['93.7%', '50%', '43%', '57%'],
    right: 3,
    why: 'In kelvin the temperatures are 700 K and 300 K: η = 1 − 300/700 = 57%. Celsius gives 93.7%, which is wrong.',
  },
  {
    ask: 'Heat of 1200 kJ flows from a reservoir at 600 K to one at 300 K. What is the total entropy change?',
    replies: ['+2 kJ/K', '0 kJ/K', '−2 kJ/K', '+6 kJ/K'],
    right: 0,
    why: 'ΔS = −1200/600 + 1200/300 = −2 + 4 = +2 kJ/K. A positive total means the process is possible.',
  },
  {
    ask: 'An inventor’s engine takes 100 kJ from a source at 500 K and rejects 40 kJ to a sink at 300 K. Is this possible?',
    replies: [
      'Yes, it rejects less heat than it takes',
      'Yes, its efficiency is below 100%',
      'No, 60% is above the Carnot limit of 40%',
      'No, an engine cannot reject any heat',
    ],
    right: 2,
    why: 'W = 60 kJ, so η = 60%. The Carnot limit is 1 − 300/500 = 40%. Nothing can beat that between those temperatures, so the claim is impossible.',
  },
  {
    ask: 'A refrigerator removes 300 kJ from its cold space using 100 kJ of work. How much heat does it reject to the room?',
    replies: ['300 kJ', '400 kJ', '200 kJ', '100 kJ'],
    right: 1,
    why: 'Energy balance: Q_H = Q_L + W = 300 + 100 = 400 kJ. The COP is 3, and the room gets more heat than the fridge removed.',
  },
  {
    ask: 'In a steam cycle the turbine makes 900 kJ/kg, the pump uses 20 kJ/kg and the boiler adds 2500 kJ/kg. What is the thermal efficiency?',
    replies: ['36.0%', '36.8%', '38.5%', '35.2%'],
    right: 3,
    why: 'Net work is 900 − 20 = 880 kJ/kg. η = 880/2500 = 35.2%. Ignoring the pump gives 36.0%, and adding its work instead of subtracting it gives 36.8%.',
  },
];
