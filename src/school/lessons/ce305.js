// CE 305 — Concrete & Steel Design. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce305-1',
    title: 'Factored loads and design strength (LRFD)',
    minutes: 13,
    goals: [
      'Build the factored load combinations a member must resist',
      'Explain why loads are factored up and strengths are factored down',
      'Check a design with the rule φ Rn ≥ Σ γ Q',
    ],
    steps: [
      {
        say: 'Analysis told you the forces. Design decides what to build to carry them. Today we learn the rule that every U.S. building design is checked against.',
        board: {
          title: 'Design = Resistance ≥ Load',
          lines: [
            'Member must be stronger than the load on it',
            'But loads are uncertain, and so is strength',
            'LRFD: Load and Resistance Factor Design',
            'φ Rn ≥ Σ γ Q',
          ],
        },
      },
      { say: 'Nobody knows exactly what a building will carry. People move furniture in, snow piles up, steel comes out a little weak. Design needs a margin.' },
      { say: 'The old method, allowable stress design, put one safety factor on the strength. LRFD splits the margin in two: one on loads, one on strength.' },
      {
        say: 'Here is the rule. Rn is the nominal strength you calculate. φ is a strength reduction factor. Q is a load, γ is its load factor, and Σ means add them.',
        board: {
          title: 'The LRFD rule',
          lines: [
            'φ Rn  ≥  Σ γ Q  =  required strength (Ru)',
            'φ < 1:  cuts the strength, for uncertainty',
            'γ > 1 (usually):  raises the loads',
            'Loads D (dead), L (live), S (snow), W (wind), E (quake)',
          ],
        },
      },
      {
        say: 'Load combinations come from ASCE 7, the national loading standard. Dead load is well known, so its factor is small. Live load varies, so it gets more.',
        board: {
          title: 'Basic combinations (ASCE 7, strength)',
          lines: [
            '1.4 D',
            '1.2 D + 1.6 L + 0.5 (Lr or S or R)',
            '1.2 D + 1.0 W + L + 0.5 (Lr or S or R)',
            '0.9 D + 1.0 E   (and more)',
            'Design for the one that gives the biggest Ru',
          ],
        },
      },
      {
        say: 'Try it. A column carries 40 kips of dead load and 60 of live. Check two combinations: 1.4D is 56. And 1.2D plus 1.6L is 48 plus 96, which is 144.',
        board: {
          title: 'Example: D = 40 kips, L = 60 kips',
          lines: [
            '1.4 D = 1.4 × 40 = 56 kips',
            '1.2 D + 1.6 L = 48 + 96 = 144 kips',
            'Governing: Pu = 144 kips',
            'Service load D + L = 100 kips; factored is 44% more',
          ],
        },
      },
      { say: 'Notice that 144 kips is well above the plain 100. Loads raised, strength cut: together they are why a structure carries more than anyone expects.' },
      {
        check: {
          ask: 'Why is the live-load factor, 1.6, larger than the dead-load factor, 1.2?',
          replies: ['Live load is harder to predict than dead load', 'Live load is always heavier', 'Dead load is not real', 'Because live load is measured in kips'],
          right: 0,
          why: 'The weight of the structure is known fairly well. How many people, how much storage, and how much snow are not. More uncertainty, bigger factor.',
        },
      },
      { say: 'Now the strength side. φ is below 1 and depends on how the member fails. A ductile failure that gives warning gets a higher φ than a sudden one.' },
      {
        say: 'Here are the common values. Concrete comes from ACI 318, the concrete code, and steel from AISC 360, the steel specification. They are not identical.',
        board: {
          title: 'Strength reduction factors φ',
          lines: [
            'Concrete beam, bending (tension-controlled): 0.90',
            'Concrete, shear: 0.75',
            'Concrete tied column, compression: 0.65',
            'Steel: bending 0.90, column 0.90, tension yielding 0.90',
            'Steel: bolts and welds 0.75',
          ],
        },
      },
      { pause: 'Any questions? The pattern to hold on to: the more sudden and uncertain the failure, the lower the φ.' },
      {
        say: 'Come over to the testing machine. Nadia has a #5 rebar in the grips: area 0.31 square inches, Grade 60, which means a yield stress of 60 ksi.',
      },
      {
        lab: {
          title: 'Pulling a steel bar apart',
          at: 1,
          intro: 'We will pull this bar until it breaks and watch the load. Stay behind the shield with Nadia. She calls the load in kips.',
          steps: [
            { do: 'Load the bar to 10 kips', see: 'The stress is 10 ÷ 0.31 = 32 ksi. An 8-inch gauge stretches only about 0.009 inch. When the load is let off, the bar returns to its exact length. It is elastic.' },
            {
              do: 'Keep loading until the needle stalls',
              ask: 'At what load does the bar yield, with area 0.31 in² and fy = 60 ksi?',
              replies: ['18.6 kips', '27.9 kips', '60 kips'],
              right: 0,
              why: 'Load = stress × area = 60 ksi × 0.31 in² = 18.6 kips. Yielding is where the bar starts to stretch without taking more load.',
            },
            { do: 'Hold at yield and watch the gauge', see: 'The bar stretches a percent or two while the load barely changes. This plateau is ductility: a steel member bends and sags before it breaks, and warns you.' },
            { do: 'Keep loading to the break', see: 'The bar hardens and carries more, up to about 28 kips (a minimum of 90 ksi). It then necks down and snaps in a cup-and-cone shape. The load falls.' },
            {
              do: 'Apply the LRFD idea to the yield load',
              ask: 'With φ = 0.90 for tension yielding, what load may the design count on?',
              replies: ['16.7 kips', '18.6 kips', '27.9 kips'],
              right: 0,
              why: 'φ times the yield load: 0.90 × 18.6 = 16.7 kips. We use the yield, not the break, because yielding is where the member starts to fail us.',
            },
          ],
          record: 'In your own words: why do we design to the yield load of steel and not the load at which it breaks?',
          after: 'Yield, then reduce by φ. The bar showed you why: it gives a long warning at yield and breaks only much later.',
        },
      },
      {
        solve: {
          title: 'Required strength of a column',
          prompt: 'A column carries `D = 25 kips` of dead load and `L = 35 kips` of live load. Check `1.4D` and `1.2D + 1.6L`. What is the governing factored load Pu, in kips?',
          answer: 86,
          tolerance: 0.5,
          unit: 'kips',
          hints: [
            '1.4D = 1.4 × 25 = 35 kips.',
            '1.2D + 1.6L = 30 + 56. The bigger one governs.',
          ],
          solution: '1.4D = 35 kips. 1.2D + 1.6L = 1.2(25) + 1.6(35) = 30 + 56 = 86 kips. The second is larger, so Pu = 86 kips. The service load D + L is only 60.',
          after: 'Pu is 86 kips. The column must have φPn of at least that.',
        },
      },
      {
        say: 'The same factors work on beams. Factor the load per foot first, then find the moment. Our beam: 20 feet, 0.8 kip/ft dead, 1.0 live.',
        board: {
          title: 'Factored moment',
          lines: [
            'wu = 1.2 (0.8) + 1.6 (1.0) = 2.56 kip/ft',
            'Mu = wu × L² ÷ 8   (simple span)',
            'Mu = 2.56 × 20² ÷ 8 = 128 kip-ft',
            'Beam needs φ Mn ≥ 128 kip-ft',
            'We use this beam again in Lessons 2 and 3',
          ],
        },
      },
      {
        check: {
          ask: 'A beam has nominal strength Mn = 200 kip-ft and φ = 0.90. The factored moment is Mu = 175 kip-ft. Does it pass?',
          replies: ['No: φMn is 180, which is below 175', 'No: Mn must exceed Mu by 25%', 'Yes: φMn is 180, which is at least 175', 'Yes: Mn is 200, which is bigger than 175 by itself'],
          right: 2,
          why: 'Check φ Mn ≥ Mu: 0.90 × 200 = 180 kip-ft, and 180 ≥ 175, so it passes. The comparison always uses the reduced strength, not Mn alone.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do load factors and the strength factor φ each do?',
          example: 'Load factors raise the loads to cover uncertainty in what the structure carries. The φ factor lowers the calculated strength to cover uncertainty in the member. The design is okay when φRn is at least the factored load.',
        },
      },
      { say: 'Look at any building today and picture the two margins stacked: loads raised, strength cut. That is what stands between you and a surprise.' },
    ],
    recap: [
      'LRFD requires φ Rn ≥ Σ γ Q: nominal strength times φ must be at least the factored loads.',
      'ASCE 7 combinations such as 1.4D and 1.2D + 1.6L + 0.5S give the required strength. Design for the largest one.',
      'φ is lower where failure is sudden or uncertain: 0.90 for steel bending and concrete beams, 0.75 for concrete shear, 0.65 for tied columns.',
      'Steel gives warning by yielding. We design to yield, then apply φ, not to the break load.',
    ],
    words: [
      { term: 'LRFD', means: 'Load and Resistance Factor Design: factor up the loads, factor down the strength.' },
      { term: 'nominal strength (Rn)', means: 'The strength you calculate before applying φ.' },
      { term: 'φ', means: 'A strength reduction factor, below 1, for uncertainty in the member.' },
      { term: 'load factor (γ)', means: 'A multiplier on a load, such as 1.2 for dead and 1.6 for live load.' },
      { term: 'kip', means: 'A thousand pounds.' },
      { term: 'yield', means: 'Where steel starts to stretch without taking more load.' },
    ],
    homework: {
      deed: 'Factor the loads on one real beam or shelf near you',
      how: 'Pick a shelf, a deck beam, or a door header. Estimate its dead load (its own weight and what is fixed to it) and live load (what it holds), per foot. Compute 1.2D + 1.6L and 1.4D. Which governs, and how much bigger is it than D + L?',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce305-2',
    title: 'Reinforced concrete beams: bending and shear',
    minutes: 14,
    goals: [
      'Explain why concrete beams need steel on the tension side',
      'Compute the design bending strength φMn of a rectangular beam',
      'Estimate shear strength from the concrete and the stirrups',
    ],
    steps: [
      {
        say: 'Concrete is strong when squeezed and weak when pulled. A beam does both, so steel goes where it is pulled and concrete takes the squeeze.',
        board: {
          title: 'Reinforced Concrete Beams',
          lines: [
            'Concrete: strong in compression (3–5 ksi typical)',
            'Concrete in tension: only about 10% as much',
            'Steel bars carry the tension (fy = 60 ksi)',
            'Together they make a beam',
          ],
        },
      },
      { say: 'Bend a simple beam, supported at each end. The top squeezes and the bottom stretches. So the steel goes near the bottom, under some cover.' },
      { say: 'Rebar sizes are easy: a #5 is five-eighths of an inch across, a #8 is one inch. Areas: #5 is 0.31 in², #8 is 0.79, and #9 is 1.00.' },
      {
        say: 'At failure, the beam’s top carries a block of compression and the steel carries a pull. They must balance. Whitney’s stress block makes it simple.',
        board: {
          title: 'Bending strength (rectangular)',
          lines: [
            'Pull in steel:  T = As × fy',
            'Push in concrete: C = 0.85 f′c × b × a',
            'T = C  →  a = As fy ÷ (0.85 f′c b)',
            'Mn = As fy (d − a/2)',
            'd: from top of beam to center of the steel',
          ],
        },
      },
      {
        say: 'Example: 12-inch wide, d is 20 inches, three #9 bars so As is 3.0. Concrete f′c is 4 ksi. First a is 3 × 60 ÷ (0.85 × 4 × 12), which is 4.41 inches.',
        board: {
          title: 'Example: b = 12, d = 20, As = 3.0 in²',
          lines: [
            'f′c = 4 ksi, fy = 60 ksi',
            'a = 180 ÷ 40.8 = 4.41 in',
            'Mn = 180 × (20 − 2.21) = 3,203 kip-in = 267 kip-ft',
            'φ Mn = 0.90 × 267 = 240 kip-ft',
            'Our 128 kip-ft beam would need far less steel',
          ],
        },
      },
      { say: 'But φ is 0.90 only if the steel yields before the concrete crushes. We check the steel’s strain: at least 0.005 means tension-controlled.' },
      {
        check: {
          ask: 'Why do codes want the steel to yield before the concrete crushes?',
          replies: ['Steel is cheaper than concrete', 'Yielding steel gives visible cracks and sag first, warning before collapse', 'Concrete crushing is slower', 'It makes the beam lighter'],
          right: 1,
          why: 'An under-reinforced beam cracks, sags and warns. Over-reinforced beams crush the concrete suddenly, with little warning. The code’s strain limit keeps beams on the warning side.',
        },
      },
      { say: 'Cover matters too. Usually 1.5 to 2 inches of concrete over the steel, and 3 against soil, keeps rust and fire away from the bars.' },
      { say: 'Come over to the testing machine. Nadia has set a reinforced concrete beam on two supports under the loading head. We will take it to failure.' },
      {
        lab: {
          title: 'Loading a concrete beam to failure',
          at: 1,
          intro: 'This beam has bars near the bottom and stirrups along its length. The head pushes down at midspan, and Nadia reads the load.',
          steps: [
            { do: 'Raise the load slowly', see: 'Hairline cracks appear at the bottom at midspan, vertical, as the stretched concrete lets go. The beam does not fail. The steel has picked up the pull.' },
            {
              do: 'Look near the supports',
              ask: 'Cracks near the ends slant about 45 degrees. What force causes them?',
              replies: ['Bending moment', 'Shear', 'Thermal shrinkage'],
              right: 1,
              why: 'Shear is greatest near the supports and makes diagonal tension. Those slanting cracks are why beams carry stirrups, loops of steel across them.',
            },
            { do: 'Keep loading', see: 'The midspan cracks widen and climb toward the top. The beam sags visibly. The bars have yielded, and the beam is stretching like the steel bar.' },
            { do: 'Load until the end', see: 'The concrete on the top finally crushes in a patch, and the beam gives way. It took a long, visible, noisy stretch to get there. A warning.' },
            {
              do: 'Compare with an unreinforced beam of the same size',
              ask: 'Plain concrete beams snap at their first crack. What does the steel add?',
              replies: ['More weight', 'Tension strength and ductility', 'Color'],
              right: 1,
              why: 'Steel takes the tension after the concrete cracks, and its yielding gives ductility. Together they behave very differently from either alone.',
            },
          ],
          record: 'In your own words: where did the first cracks appear, and why there?',
          after: 'Bottom cracks from bending, slanting cracks from shear. Your design has to answer both.',
        },
      },
      {
        solve: {
          title: 'Design moment strength',
          prompt: 'A beam has `b = 10 in`, `d = 18 in`, `As = 2.0 in²`, `f′c = 4 ksi`, `fy = 60 ksi`. First find `a = As fy ÷ (0.85 f′c b)`, then `Mn = As fy (d − a/2)`. What is `φMn` in kip-ft, with `φ = 0.90`?',
          answer: 146,
          tolerance: 1.5,
          unit: 'kip-ft',
          hints: [
            'a = 2.0 × 60 ÷ (0.85 × 4 × 10) = 120 ÷ 34 = 3.53 in.',
            'Mn = 120 × (18 − 1.76) = 1,948 kip-in. Divide by 12 for kip-ft, then times 0.90.',
          ],
          solution: 'a = 120 ÷ 34 = 3.53 in. Mn = 120 × (18 − 3.53/2) = 120 × 16.24 = 1,948 kip-in = 162.4 kip-ft. φMn = 0.90 × 162.4 = 146 kip-ft. The strain check gives about 0.010, tension-controlled.',
          after: '146 kip-ft. Notice that most of the answer is the steel times the lever arm.',
        },
      },
      { pause: 'Any questions on bending? A deeper beam raises d and lengthens the lever arm, the cheapest way to add bending strength.' },
      { say: 'Bending is half the story. Shear is the other half, and the cracks you just watched near the supports were its signature.' },
      {
        say: 'Now shear. The concrete itself resists some. Stirrups, loops of steel around the main bars, add the rest. Nominal shear is Vc plus Vs.',
        board: {
          title: 'Shear strength',
          lines: [
            'Vc = 2 √f′c × bw × d   (psi, lb; normal-weight concrete)',
            'Vs = Av × fyt × d ÷ s',
            'φ Vn = 0.75 (Vc + Vs)',
            'Stirrups no farther apart than d/2',
            'b = 12, d = 20, f′c = 4,000 psi: Vc = 30.4 kips',
          ],
        },
      },
      {
        check: {
          ask: 'Two beams are alike, but beam B is 2 inches deeper, so its steel sits lower and its d is 2 inches larger. Which has more bending strength?',
          replies: ['Beam A, the higher steel', 'Beam B, the longer lever arm', 'They are exactly equal', 'Neither has any'],
          right: 1,
          why: 'Mn = As fy (d − a/2): a larger d gives a longer lever arm between the pull and the push, so more moment for the same steel.',
        },
      },
      { say: 'The beam above has #3 stirrups with two legs, so Av is 0.22 square inches, spaced at 10 inches. Vs is 0.22 × 60 × 20 ÷ 10, which is 26.4 kips.' },
      {
        solve: {
          title: 'Design shear strength',
          prompt: 'A beam has `bw = 10 in`, `d = 18 in`, `f′c = 4,000 psi`, #3 two-leg stirrups (`Av = 0.22 in²`, `fyt = 60 ksi`) at `s = 9 in`. Use `Vc = 2√f′c bw d`. What is `φVn`, in kips?',
          answer: 36.9,
          tolerance: 0.4,
          unit: 'kips',
          hints: [
            'Vc = 2 × √4000 × 10 × 18 = 22,770 lb = 22.8 kips.',
            'Vs = 0.22 × 60 × 18 ÷ 9 = 26.4 kips. Add them and multiply by 0.75.',
          ],
          solution: 'Vc = 2 × 63.25 × 10 × 18 = 22,770 lb = 22.8 kips. Vs = 0.22 × 60 × 18 ÷ 9 = 26.4 kips. φVn = 0.75 × (22.8 + 26.4) = 36.9 kips.',
          after: 'About 37 kips. If the shear is larger near the supports, the stirrups go closer together there.',
        },
      },
      { say: 'Stirrups also hold the main bars in place while the concrete is poured, so the code asks for them even where shear is small.' },
      {
        explain: {
          ask: 'Explain in your own words where the steel goes in a simply supported concrete beam and why.',
          look: ['bottom', 'tension', 'concrete', 'weak', 'stretch'],
          model: 'The bottom of a simply supported beam stretches, and concrete is weak in tension, so the main bars go near the bottom. The top is squeezed and the concrete handles that. Stirrups across the beam handle shear.',
        },
      },
    ],
    recap: [
      'Concrete takes the squeeze and steel takes the pull: put the main bars on the tension side, near the bottom of a simple beam.',
      'a = As fy ÷ (0.85 f′c b) and Mn = As fy (d − a/2). With the steel yielding, φ is 0.90.',
      'Shear is carried by the concrete, Vc = 2√f′c bw d, plus stirrups, Vs = Av fyt d ÷ s. φ is 0.75.',
      'An under-reinforced beam cracks and sags before it fails. That warning is what the code protects.',
    ],
    words: [
      { term: 'f′c', means: 'The specified compressive strength of the concrete, such as 4 ksi.' },
      { term: 'reinforcement (rebar)', means: 'Steel bars set in concrete to carry tension.' },
      { term: 'effective depth (d)', means: 'From the top of the beam to the center of the tension steel.' },
      { term: 'stress block', means: 'The simplified shape of compression in the concrete at failure.' },
      { term: 'stirrup', means: 'A loop of steel around the main bars that carries shear.' },
      { term: 'tension-controlled', means: 'A beam where the steel yields first, giving warning.' },
    ],
    homework: {
      deed: 'Find the rebar in a concrete beam, slab or step, or a photo of one',
      how: 'Look at a concrete structure with exposed reinforcement, like a broken curb, a bridge underside, or a construction site, or search for photos of a reinforced beam. Note which side the bars are on and whether you see stirrups. Write two sentences on whether it fits the tension-side rule.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce305-3',
    title: 'Steel beams and columns: yielding and buckling',
    minutes: 14,
    goals: [
      'Choose a steel beam from its required plastic section modulus',
      'Explain why a long, slender steel column buckles before it yields',
      'Compute the design compressive strength of a simple column',
    ],
    steps: [
      {
        say: 'Steel is easy to analyze: uniform, equally strong in both directions, and it yields predictably. Beams fail by bending, columns by buckling.',
        board: {
          title: 'Steel Beams and Columns',
          lines: [
            'Common structural steel: A992, Fy = 50 ksi',
            'Beams: bending strength φ Mn = φ Fy Zx',
            'Columns: buckling controls when slender',
            'Check: Mu ≤ φ Mn and Pu ≤ φ Pn',
          ],
        },
      },
      { say: 'Rolled steel shapes are named by letter, depth and weight. A W18×35 is a wide-flange shape about 18 inches deep, weighing 35 pounds per foot.' },
      {
        say: 'A steel beam bending to failure yields all the way through. That strength is the plastic moment: yield stress times the plastic section modulus, Zx.',
        board: {
          title: 'Steel beam bending',
          lines: [
            'Mp = Fy × Zx',
            'φ Mn = 0.90 × Fy × Zx    (compact, braced)',
            'Required Zx = Mu × 12 ÷ (0.90 × 50) for A992',
            'Zx in in³, Mu in kip-ft; ×12 gives kip-in',
            'Zx is listed in the AISC Manual for every shape',
          ],
        },
      },
      {
        say: 'Back to our 128 kip-ft beam. Required Zx is 128 × 12 ÷ 45, about 34.1 cubic inches. A W12×26 has Zx of 37.2, so it works. Its φMn is about 140 kip-ft.',
        board: {
          title: 'Choosing the beam: Mu = 128 kip-ft',
          lines: [
            'Zx required = 128 × 12 ÷ (0.90 × 50) = 34.1 in³',
            'Try W12×26:  Zx = 37.2 in³ ≥ 34.1  ✓',
            'φ Mn = 0.90 × 50 × 37.2 ÷ 12 = 139.5 kip-ft',
            'Pick the lightest shape that works',
          ],
        },
      },
      { say: 'This assumed the compression flange cannot twist sideways, called lateral bracing. A floor deck usually gives it. A long unbraced beam can fail early.' },
      {
        solve: {
          title: 'Required section modulus',
          prompt: 'A steel beam (A992, `Fy = 50 ksi`) must resist `Mu = 150 kip-ft` and is fully braced. Use `φ Mn = 0.90 Fy Zx`. What plastic section modulus Zx is required, in cubic inches?',
          answer: 40,
          tolerance: 0.3,
          unit: 'in³',
          hints: [
            'Convert the moment: 150 kip-ft × 12 = 1,800 kip-in.',
            'Zx = 1,800 ÷ (0.90 × 50) = 1,800 ÷ 45.',
          ],
          solution: 'Mu = 150 × 12 = 1,800 kip-in. Zx = Mu ÷ (0.90 Fy) = 1,800 ÷ 45 = 40.0 in³. Then pick the lightest shape from the Manual with Zx of at least 40.',
          after: '40 cubic inches. The Manual’s tables turn that into a name and a weight.',
        },
      },
      {
        check: {
          ask: 'A beam is not braced against sideways twisting along its length. What can happen?',
          replies: ['Nothing; bracing is only decorative', 'Lateral-torsional buckling at less than the plastic moment', 'It becomes stronger', 'The steel turns into concrete'],
          right: 1,
          why: 'An unbraced compression flange can buckle sideways and twist, and the beam fails below Mp. More bracing keeps the full strength.',
        },
      },
      { say: 'Zx is a bit bigger than the elastic section modulus of the same shape, because at failure the whole depth yields, not just the outer edge.' },
      { say: 'Now columns. A short, stocky steel column crushes by yielding. A long, thin one bows sideways and buckles at far less. Slenderness decides.' },
      { say: 'Come over to the testing machine. Nadia has three round steel bars, all the same half inch thick, but different lengths. We will push them.' },
      {
        lab: {
          title: 'Short bar, long bar, longer bar',
          at: 1,
          intro: 'The bars are A36 steel, half an inch in diameter, pinned at both ends. A short stub first, then 30 inches, then 60.',
          steps: [
            { do: 'Compress the short stub', see: 'It squashes at about 7 kips: yield stress 36 ksi times an area of 0.196 in². It does not bend. It simply yields.' },
            {
              do: 'Compress the 30-inch bar',
              ask: 'The long bar bows out sideways. Roughly at what load, as Euler predicts?',
              replies: ['About 1 kip', 'About 7 kips', 'About 20 kips'],
              right: 0,
              why: 'Euler’s load is π² E I ÷ L². With I = 0.00307 in⁴ and L = 30 in it is about 0.98 kip. The long bar fails at a seventh of what the stub carries.',
            },
            { do: 'Unload and look at the bar', see: 'Let off soon after it bows, it springs back straight. It never yielded. It buckled elastically, which is a failure of stiffness and geometry, not of material strength.' },
            {
              do: 'Compress the 60-inch bar',
              ask: 'Its length is doubled. How does the buckling load change?',
              replies: ['It is halved', 'It drops to a quarter', 'It stays the same'],
              right: 1,
              why: 'Euler’s load goes as 1 ÷ L². Double the length and it falls to a quarter: about 0.24 kip. Length is expensive.',
            },
          ],
          record: 'In your own words: why did the long bar fail at a tiny fraction of the stub’s load?',
          after: 'Slenderness is the killer. Real columns stay well under KL/r of 200 and are wide, hollow or boxy so they are not slender.',
        },
      },
      { say: 'The ends matter. A column fixed at both ends buckles at a higher load than a pinned one. A flagpole, fixed only at its base, is the worst case.' },
      {
        say: 'Slenderness is KL over r. L is length, K depends on the ends, and r is the radius of gyration. Higher KL/r means a weaker column.',
        board: {
          title: 'Column slenderness',
          lines: [
            'KL/r:  length factor × length ÷ radius of gyration',
            'K = 1.0 pinned ends;  0.65 fixed ends;  2.0 free top',
            'Fe = π² E ÷ (KL/r)²,   E = 29,000 ksi',
            'KL/r ≤ 113 (for Fy = 50): Fcr = [0.658^(Fy/Fe)] Fy',
            'KL/r > 113: Fcr = 0.877 Fe.   φ Pn = 0.90 Fcr Ag',
          ],
        },
      },
      {
        say: 'Example: a W10×49, 14.4 in², weak-axis r of 2.54 in, 12 ft, pinned. KL/r is 144 ÷ 2.54, about 57. Fe is 89 ksi and Fcr about 39.5 ksi.',
        board: {
          title: 'Example: W10×49, L = 12 ft, K = 1.0',
          lines: [
            'KL/r = 144 ÷ 2.54 = 56.7',
            'Fe = π² × 29,000 ÷ 56.7² = 89 ksi',
            'Fcr = 0.658^(50/89) × 50 = 39.5 ksi',
            'φ Pn = 0.90 × 39.5 × 14.4 = 512 kips',
            'Yield alone would give 0.90 × 50 × 14.4 = 648',
          ],
        },
      },
      { pause: 'Any questions on columns? Notice the buckling answer, 512, is below the yield answer, 648. Buckling took off about a fifth.' },
      {
        solve: {
          title: 'Column strength',
          prompt: 'A pinned column (`K = 1.0`) is 10 ft long with `Ag = 12.0 in²` and weak-axis `r = 2.0 in`, in A992 steel (`Fy = 50 ksi`). Find `KL/r`, then `Fe`, then `Fcr`, and finally `φPn = 0.90 Fcr Ag`, in kips.',
          answer: 415,
          tolerance: 3,
          unit: 'kips',
          hints: [
            'KL/r = 120 ÷ 2.0 = 60, below 113. Fe = π² × 29,000 ÷ 60² = 79.5 ksi, so Fcr = 0.658^(50/79.5) × 50.',
            'Fcr = 38.4 ksi. φPn = 0.90 × 38.4 × 12.0.',
          ],
          solution: 'KL/r = 120 in ÷ 2.0 in = 60. Fe = π² × 29,000 ÷ 3,600 = 79.5 ksi. Fy/Fe = 0.629 so Fcr = 0.658^0.629 × 50 = 38.4 ksi. φPn = 0.90 × 38.4 × 12.0 = 415 kips.',
          after: '415 kips. A column that holds 415 kips carries the 86-kip load from Lesson 1 with plenty to spare.',
        },
      },
      {
        check: {
          ask: 'Which change makes a pinned steel column carry the most extra load, other things equal?',
          replies: ['Painting it', 'Making it twice as long', 'Bracing it at mid-height so L is halved', 'Using longer bolts'],
          right: 2,
          why: 'Halving the unbraced length raises the Euler load fourfold. Bracing is the cheapest way to strengthen a slender column. Doubling the length does the opposite.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do beams and columns fail in different ways, and what does Zx or KL/r measure?',
          example: 'A beam fails by bending and yielding, and Zx measures its strength in bending. A column fails by buckling if it is slender, and KL/r measures how slender it is.',
        },
      },
      { say: 'Look at the steel in a building and see which pieces are short and stocky and which are bracing long ones. Now you know why.' },
    ],
    recap: [
      'A braced steel beam has φ Mn = 0.90 Fy Zx. Required Zx = Mu × 12 ÷ (0.90 Fy). Then pick the lightest shape that has enough.',
      'An unbraced beam can twist and fail early. Lateral bracing keeps its full plastic strength.',
      'A slender column buckles before it yields. Slenderness is KL/r, and Euler’s load goes as 1 ÷ L².',
      'AISC column strength is φ Pn = 0.90 Fcr Ag, with Fcr found from KL/r and Fy. Bracing a column is a cheap way to strengthen it.',
    ],
    words: [
      { term: 'wide-flange (W) shape', means: 'A rolled steel I-shape, named by depth and weight, like W18×35.' },
      { term: 'plastic section modulus (Zx)', means: 'A shape property: moment strength equals Fy times Zx.' },
      { term: 'lateral-torsional buckling', means: 'A beam twisting sideways when its compression flange is unbraced.' },
      { term: 'slenderness (KL/r)', means: 'Effective length over radius of gyration; higher means weaker.' },
      { term: 'buckling', means: 'A column bowing sideways under compression at less than its yield load.' },
      { term: 'radius of gyration (r)', means: 'A shape property showing how well it resists buckling.' },
    ],
    homework: {
      deed: 'Find three steel members near you and read their sizes',
      how: 'Walk around a building, bridge or parking structure. Find three steel beams or columns with visible markings or sizes, or note their shapes. Which look braced? Which look slender? Check the AISC shapes database online for the depth and weight of one.',
      link: 'https://www.aisc.org/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce305-4',
    title: 'Concrete columns and steel connections',
    minutes: 14,
    goals: [
      'Compute the design axial strength of a tied concrete column',
      'Explain what ties and limits on steel area do',
      'Size a bolted or welded connection for a given load',
    ],
    steps: [
      {
        say: 'A column holds up everything above it, and a connection joins columns and beams. Both are places where small mistakes become disasters.',
        board: {
          title: 'Columns and Connections',
          lines: [
            'Concrete column: concrete squeeze + steel bars',
            'Ties: keep the bars from bowing out',
            'Bolts and welds: carry load across a joint',
            'A joint can be the weak link if no one checks it',
          ],
        },
      },
      { say: 'A reinforced concrete column works by teamwork. The concrete takes most of the squeeze. The vertical bars take part, and add toughness.' },
      {
        say: 'Add the two contributions to get the pure axial strength, Po. Then the code cuts it, because a real column is never perfectly centered.',
        board: {
          title: 'Tied column strength (ACI 318)',
          lines: [
            'Po = 0.85 f′c (Ag − Ast) + fy Ast',
            'Pn,max = 0.80 Po    (tied column)',
            'φ = 0.65 for tied columns',
            'Steel ratio Ast ÷ Ag between 1% and 8%',
            'Ties hold the bars, and at least 4 bars in a rectangle',
          ],
        },
      },
      {
        say: 'Example: 16 inches square, f′c 4 ksi, eight #9 bars, so Ast is 8.0. Po is 1,323 kips. Then the 0.80 and the 0.65 take it down to 688.',
        board: {
          title: 'Example: 16 × 16 in, 8 #9 bars',
          lines: [
            'Ag = 256 in²,  Ast = 8.0 in²  (3.1%, within 1–8%)',
            'Po = 0.85 × 4 × (256 − 8) + 60 × 8 = 1,323 kips',
            'Pn,max = 0.80 × 1,323 = 1,059 kips',
            'φ Pn,max = 0.65 × 1,059 = 688 kips',
          ],
        },
      },
      { say: 'In that column, concrete carries about two-thirds of Po and the bars the rest. The bars add strength, and also toughness once the cover cracks.' },
      {
        check: {
          ask: 'Why are the bars in a concrete column held by closely spaced ties?',
          replies: ['For color', 'To keep the bars from buckling outward under load', 'To make the concrete weaker', 'To count the bars'],
          right: 1,
          why: 'A bar in compression behaves like a slender column and wants to bow out and break the cover. Ties around the bars hold them in place and also confine the concrete.',
        },
      },
      { say: 'A spiral column wraps its bars in a continuous coil, not separate ties. It stays tougher after crushing begins, so the code gives it a φ of 0.75.' },
      { say: 'Come over to the testing machine. Nadia has a six-inch concrete cylinder from the 28-day shelf. It is a column in miniature.' },
      {
        lab: {
          title: 'Crushing a concrete cylinder',
          at: 1,
          intro: 'This cylinder is 6 inches across, which gives an area of 28.3 square inches. Stand behind the shield. Nadia calls the load in pounds.',
          steps: [
            { do: 'Start the machine', see: 'The load climbs steadily. Nothing seems to happen: the concrete is stiff, and the cylinder looks untouched until near the end.' },
            {
              do: 'Watch for the break at about 85,000 lb',
              ask: 'It breaks at 85,000 pounds over 28.3 square inches. What is the concrete’s strength?',
              replies: ['About 3,000 psi', 'About 300 psi', 'About 30,000 psi'],
              right: 0,
              why: 'Stress is load over area: 85,000 ÷ 28.3 = 3,004 psi. That is a 3,000 psi concrete, or f′c of 3 ksi, a common mix.',
            },
            { do: 'Look at the broken cylinder', see: 'It fails in a double cone with an angled crack through it. Shear, not pure crushing, finishes the job. The concrete cracks and splits.' },
            { do: 'Compare with a splitting test of another cylinder', see: 'Squeezed sideways until it splits, it fails at only about one-tenth of the crushing stress. That is why concrete gets steel for tension.' },
          ],
          record: 'In your own words: how did Nadia turn the load on the cylinder into the concrete’s strength?',
          after: 'Load over area. Every f′c on a drawing came from a test like this one, 28 days after the pour.',
        },
      },
      {
        solve: {
          title: 'Concrete column strength',
          prompt: 'A 12 × 12 in tied column has `f′c = 4 ksi` and four #8 bars (`Ast = 3.16 in²`, `fy = 60 ksi`). Find `Po = 0.85 f′c (Ag − Ast) + fy Ast`, then `φPn,max = 0.65 × 0.80 × Po`. Answer in kips.',
          answer: 347.6,
          tolerance: 3,
          unit: 'kips',
          hints: [
            'Ag = 144 in². Concrete part: 0.85 × 4 × (144 − 3.16) = 479 kips. Steel part: 60 × 3.16 = 190 kips.',
            'Po = 668 kips. Then 0.65 × 0.80 × 668.',
          ],
          solution: 'Concrete: 3.4 × 140.84 = 478.9 kips. Steel: 60 × 3.16 = 189.6 kips. Po = 668.5 kips. φPn,max = 0.65 × 0.80 × 668.5 = 347.6 kips. The steel ratio is 3.16 ÷ 144 = 2.2%, within the limits.',
          after: 'About 348 kips. If the load is more, make the column bigger or the concrete stronger.',
        },
      },
      { pause: 'Any questions on columns? Next, connections: how steel pieces are joined, where we get one more lesson from a real failure.' },
      { say: 'In 1981 two walkways fell in a Kansas City hotel lobby, killing 114 people. A change in how the hanger rods connected doubled one joint’s load.' },
      {
        say: 'No one checked the new detail. So a connection is checked on its own, every time. Bolts first: the common A325 bolt’s strength is in shear.',
        board: {
          title: 'Bolt shear (AISC)',
          lines: [
            'φ Rn = 0.75 × Fnv × Ab   per shear plane',
            'A325, threads in the shear plane: Fnv = 54 ksi',
            '3/4-in bolt: Ab = 0.442 in²',
            'φ Rn = 0.75 × 54 × 0.442 = 17.9 kips',
            'Bolts needed = Pu ÷ φ Rn, rounded up',
          ],
        },
      },
      { say: 'Most beam ends are shear connections: they let the beam turn and pass only its end reaction. A moment connection also passes bending, and costs more.' },
      {
        say: 'Welds next. A fillet weld is a triangle, and it fails across its throat, 0.707 times its leg. Its strength per inch of length is simple to find.',
        board: {
          title: 'Fillet weld (E70 electrode)',
          lines: [
            'φ Rn = 0.75 × 0.60 × 70 ksi × 0.707 × w   per inch',
            '1/4-in fillet: 0.75 × 42 × 0.707 × 0.25 = 5.57 kips/in',
            'Length needed = Pu ÷ 5.57',
            'Pu = 40 kips: 40 ÷ 5.57 = 7.2 in, say 8 in',
          ],
        },
      },
      {
        check: {
          ask: 'A fillet weld’s leg is doubled, from 1/4 inch to 1/2 inch. What happens to its strength per inch of length?',
          replies: ['It stays the same', 'It doubles', 'It quadruples', 'It halves'],
          right: 1,
          why: 'Strength per inch is proportional to the leg size w, because the throat is 0.707 w. Twice the leg gives twice the throat area and twice the strength.',
        },
      },
      {
        solve: {
          title: 'Bolts for a connection',
          prompt: 'A connection carries a factored load of `Pu = 80 kips` in single shear. Each 3/4-in A325 bolt (threads in the shear plane) has `φRn = 17.9 kips`. How many bolts are needed?',
          answer: 5,
          hints: [
            'Divide: 80 ÷ 17.9.',
            'That is 4.47. You cannot use part of a bolt, so round up.',
          ],
          solution: '80 ÷ 17.9 = 4.47. Round up to 5 bolts. Real designs also check the bearing on the plate, the tear-out, and the strength of the plates themselves.',
          after: 'Five bolts. A full check also looks at the plates and the edge distances, but shear is where you start.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a connection must be checked separately from the beam and the column it joins.',
          look: ['connection', 'load', 'fail', 'weak', 'check'],
          model: 'The beam and column can be strong enough while the joint between them is not. Loads must pass through the bolts or welds, and a detail change can double the load there, as the walkway collapse showed. So each connection is checked on its own.',
        },
      },
      { say: 'That is the course. You can now read a drawing and ask the right questions: what is the load, what is the strength, and where does the force go?' },
    ],
    recap: [
      'A tied concrete column has Po = 0.85 f′c (Ag − Ast) + fy Ast, and design strength φPn,max = 0.65 × 0.80 × Po. Steel is 1 to 8 percent of the area.',
      'Ties keep the bars from buckling outward and hold the concrete in. A cylinder test gives f′c: load divided by area.',
      'A 3/4-inch A325 bolt carries about 17.9 kips in single shear. Divide the load by that and round up.',
      'A 1/4-inch fillet weld of E70 carries about 5.57 kips per inch. Always check connections: a joint can be the weak link.',
    ],
    words: [
      { term: 'tied column', means: 'A concrete column with bars held by separate ties.' },
      { term: 'steel ratio', means: 'Steel area divided by gross area; codes allow 1% to 8%.' },
      { term: 'ties', means: 'Small loops of steel that hold the main bars in a column.' },
      { term: 'A325 bolt', means: 'A common high-strength structural bolt.' },
      { term: 'fillet weld', means: 'A triangular weld joining two pieces at an angle.' },
      { term: 'throat', means: 'The shortest path through a weld, 0.707 times its leg for a fillet.' },
    ],
    homework: {
      deed: 'Find a bolted or welded steel connection and describe its load path',
      how: 'Look at a steel connection on a bridge, a building frame, or a playground, or find photos. Count the bolts or note the weld length. Sketch the two members and trace how the load travels through the joint. Write two sentences on which part you think is the weakest.',
    },
  },

  // ═════════════════════ Unit 2 · Practice ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce305-5',
    title: 'Practice: tributary areas and the governing combination',
    minutes: 14,
    goals: [
      'Turn floor loads in psf into a beam load in kip/ft by tributary width',
      'Find the governing load on a column that carries several floors',
      'Catch the case where wind uplift, not gravity, controls a roof member',
    ],
    steps: [
      {
        say: 'In Lesson 1 the loads were handed to you. On a real job they come in pounds per square foot, and you gather them onto each member yourself.',
        board: {
          title: 'Practice: Gathering the Loads',
          lines: [
            'Codes give loads in psf (pounds per square foot)',
            'A beam collects the floor halfway to its neighbors',
            'A column collects the area halfway to its neighbors',
            'Then factor, and design for the worst combination',
          ],
        },
      },
      { say: 'Dead load is what is built: slab, deck, finishes, ceiling, ducts. Live load comes from the ASCE 7 table by use: 50 psf for offices, 40 for homes.' },
      {
        say: 'Tributary width is the strip of floor a beam carries. With beams evenly spaced, it is simply the spacing: half the gap on each side.',
        board: {
          title: 'Tributary width',
          lines: [
            'Beams at 8 ft on center → tributary width 8 ft',
            'w (kip/ft) = load (psf) × width (ft) ÷ 1,000',
            'D = 80 psf × 8 ft = 640 lb/ft = 0.64 kip/ft',
            'L = 50 psf × 8 ft = 400 lb/ft = 0.40 kip/ft',
          ],
        },
      },
      {
        say: 'Worked example: those beams span 24 feet. wu is 1.2 × 0.64 plus 1.6 × 0.40, which is 1.408 kip/ft. Mu is wu L² ÷ 8, about 101 kip-ft.',
        board: {
          title: 'Example: 24-ft beam, 8 ft on center',
          lines: [
            'wu = 1.2 (0.64) + 1.6 (0.40) = 1.408 kip/ft',
            '1.4 D = 1.4 (0.64) = 0.90 kip/ft  (does not govern)',
            'Mu = 1.408 × 24² ÷ 8 = 101.4 kip-ft',
            'Vu = wu L ÷ 2 = 1.408 × 24 ÷ 2 = 16.9 kips',
          ],
        },
      },
      { say: 'Keep the shear too: Vu = 16.9 kips at each support. A beam is designed for both its moment and its shear, and Lesson 7 comes back for it.' },
      { say: 'The most common slip is units. Psf times feet is pounds per foot; divide by 1,000 for kips. A moment in kip-ft is times 12 before it meets Zx.' },
      {
        solve: {
          title: 'Beam load from a floor',
          prompt: 'Floor beams span `20 ft` at `10 ft` on center. Dead load is `70 psf` and live load is `40 psf`. Find `wu = 1.2D + 1.6L` in kip/ft, then `Mu = wu L² ÷ 8`. What is Mu, in kip-ft?',
          answer: 74,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'D = 70 × 10 = 700 lb/ft = 0.70 kip/ft. L = 40 × 10 = 400 lb/ft = 0.40 kip/ft.',
            'wu = 0.84 + 0.64 = 1.48 kip/ft. Mu = 1.48 × 20² ÷ 8.',
          ],
          solution: 'D = 0.70 kip/ft and L = 0.40 kip/ft. wu = 1.2(0.70) + 1.6(0.40) = 1.48 kip/ft; 1.4D = 0.98 is smaller. Mu = 1.48 × 400 ÷ 8 = 74.0 kip-ft.',
          after: '74 kip-ft. Now you have done the whole chain yourself, from psf on a drawing to a moment a beam must carry.',
        },
      },
      {
        check: {
          ask: 'Beams are 8 ft on center and the floor live load is 50 psf. Someone writes the beam live load as 50 × 8 = 400 kip/ft. What went wrong?',
          replies: ['Nothing; that is right', 'It is 400 lb/ft, which is 0.40 kip/ft', 'It should be 50 ÷ 8 = 6.25 kip/ft', 'Live load does not go on beams'],
          right: 1,
          why: 'Psf times feet gives pounds per foot. 400 lb/ft is 0.40 kip/ft. Writing kips where you mean pounds makes a load a thousand times too big, and good checkers hunt for it.',
        },
      },
      { pause: 'Any questions on beams? Next, a column, which gathers from every floor above it.' },
      {
        say: 'An interior column carries the rectangle halfway to the next column each way. Columns at 20 by 25 feet give it 500 square feet a floor.',
        board: {
          title: 'Column: 3 floors, 20 × 25 ft bays',
          lines: [
            'Tributary area = 20 × 25 = 500 ft² a floor',
            'D = 3 × 80 psf × 500 = 120 kips',
            'L = 3 × 50 psf × 500 = 75 kips',
            '1.2 D + 1.6 L = 144 + 120 = 264 kips  ← governs',
            '1.4 D = 168 kips',
          ],
        },
      },
      { say: 'An edge column carries about half that area, and a corner column about a quarter. Draw the grid and shade each one’s area before you add.' },
      { say: 'ASCE 7 lets large areas use a reduced live load, since every square foot is rarely full at once. Leaving it out, as here, is conservative.' },
      { say: 'Now the trap. A light roof in high wind can be lifted. For uplift, ASCE 7 uses 0.9D plus 1.0W, because a little less dead load is the worse case.' },
      {
        say: 'A light metal roof: dead 12 psf, wind uplift 30 psf. 0.9 × 12 is 10.8 down, against 30 up. The net is 19.2 psf UP. The roof wants to fly.',
        board: {
          title: 'Uplift: 0.9 D + 1.0 W',
          lines: [
            'D = 12 psf down, W = 30 psf up (uplift)',
            '0.9 (12) − 1.0 (30) = −19.2 psf  →  net upward',
            'The bottom flange is now in compression',
            'It needs bracing, and the anchors need to hold down',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the uplift check use 0.9D and not 1.2D?',
          replies: ['Dead load is lighter at night', 'Dead load helps resist uplift, so assuming a little less of it is the safe side', 'It is a typo in the code', 'Wind makes the roof heavier'],
          right: 1,
          why: 'When dead load works against the failure, overestimating it would be unsafe. 0.9 assumes the roof is 10% lighter than drawn, which is the cautious guess for uplift.',
        },
      },
      {
        solve: {
          title: 'Net uplift on a canopy',
          prompt: 'A steel canopy roof has `D = 8 psf` and a wind uplift of `W = 25 psf`. Using `0.9D + 1.0W` with uplift as negative, what is the net factored pressure in psf? (Give a negative number for upward.)',
          answer: -17.8,
          tolerance: 0.1,
          unit: 'psf',
          hints: [
            '0.9 × 8 = 7.2 psf down.',
            '7.2 − 25 = −17.8 psf.',
          ],
          solution: '0.9D = 0.9 × 8 = 7.2 psf down. 1.0W = 25 psf up. Net = 7.2 − 25 = −17.8 psf, upward. The roof members and their anchors must hold it down.',
          after: 'Upward 17.8 psf. Canopies at gas stations are lifted off in storms when this is forgotten.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for gathering loads onto a beam or column, in four or five short steps.',
          example: '1. List dead and live loads in psf. 2. Find the tributary width or area. 3. Convert to kip/ft or kips. 4. Try every combination, including 0.9D + W. 5. Design for the biggest.',
        },
      },
      { say: 'Snow is gathered the same way. The ground snow load for any U.S. address is looked up in the ASCE Hazard Tool, then turned into a roof load.' },
      { say: 'Gather, convert, factor, compare. Every member in every building you will ever design starts with those four steps done right.' },
    ],
    recap: [
      'A beam’s load is psf times its tributary width; divide by 1,000 for kip/ft.',
      'An interior column carries the area halfway to its neighbors, from every floor above.',
      'Uplift uses 0.9D + 1.0W: less dead load is the unsafe side when it holds a roof down.',
      'Check units at every step. Pounds written as kips is the classic thousandfold error.',
    ],
    words: [
      { term: 'tributary width', means: 'The strip of floor or roof a beam carries, usually its spacing.' },
      { term: 'tributary area', means: 'The area of floor a column carries, halfway to each neighbor.' },
      { term: 'psf', means: 'Pounds per square foot, the unit codes use for area loads.' },
      { term: 'uplift', means: 'Wind suction that pulls a roof upward.' },
      { term: 'live load reduction', means: 'ASCE 7’s allowance to lower live load on large areas.' },
    ],
    homework: {
      deed: 'Gather the loads onto one floor beam of a room you know',
      how: 'Pick a room in your home or school. Pace or tape its width and guess where the joists or beams run. Use 15 psf dead and 40 psf live for a home floor (50 for an office). Find w for one beam or joist from its spacing, then wu = 1.2D + 1.6L and Mu = wu L² ÷ 8. Write it on one page with every unit shown.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce305-6',
    title: 'Practice: designing a concrete beam from scratch',
    minutes: 14,
    goals: [
      'Size a concrete beam’s depth and find the steel area it needs',
      'Choose bars and check minimum steel and the steel strain',
      'Check your own design by working it backward',
    ],
    steps: [
      {
        say: 'In Lesson 2 you checked a beam someone else drew. Today you design one: pick the size, find the steel, choose bars, and prove it works.',
        board: {
          title: 'Practice: Design a Concrete Beam',
          lines: [
            '1. Pick a depth: minimum thickness rule',
            '2. Find the steel area As for Mu',
            '3. Choose bars that fit',
            '4. Check: As,min, strain ≥ 0.005, φMn ≥ Mu',
          ],
        },
      },
      {
        say: 'Start with depth. ACI 318 gives minimum thicknesses that keep deflection in check without a calculation. Use them as your first guess.',
        board: {
          title: 'Minimum beam depth h (ACI 318, Grade 60)',
          lines: [
            'Simply supported:      L / 16',
            'One end continuous:    L / 18.5',
            'Both ends continuous:  L / 21',
            'Cantilever:            L / 8',
            'L = 24 ft = 288 in, simple: h ≥ 18 in',
          ],
        },
      },
      { say: 'Our beam from Lesson 1: 20 feet, simply supported, Mu = 128 kip-ft. L/16 is 15 inches, so try 12 inches wide, 22 deep, with d about 20.' },
      {
        say: 'Now the steel. Guess the stress block depth a, find As, then recompute a and repeat once. Two rounds is almost always enough.',
        board: {
          title: 'Finding As (b = 12, d = 20, f′c = 4, fy = 60)',
          lines: [
            'As = Mu ÷ [φ fy (d − a/2)],  Mu in kip-in',
            'Guess a = 2 in: As = 1,536 ÷ (54 × 19) = 1.50 in²',
            'a = 1.50 × 60 ÷ (0.85 × 4 × 12) = 2.2 in',
            'Again: As = 1,536 ÷ (54 × 18.9) = 1.51 in²',
          ],
        },
      },
      {
        say: 'Choose bars: two #8 give 1.58 square inches, a little more than 1.51. Two #8 bars fit easily in a 12-inch beam with room for concrete between.',
        board: {
          title: 'Check the choice: 2 #8, As = 1.58 in²',
          lines: [
            'a = 1.58 × 60 ÷ 40.8 = 2.32 in',
            'φ Mn = 0.90 × 1.58 × 60 × (20 − 1.16) ÷ 12 = 134 kip-ft',
            '134 ≥ 128  ✓',
            'c = a ÷ 0.85 = 2.73 in;  εt = 0.003 (d − c) ÷ c = 0.019',
            '0.019 ≥ 0.005: tension-controlled, φ = 0.90 ✓',
          ],
        },
      },
      { say: 'Notice how far past 0.005 the strain is. A beam with this little steel is very ductile. Only heavily reinforced beams come near the limit.' },
      { say: 'Now you. Work one on paper, the same way. Write every unit as you go.' },
      {
        solve: {
          title: 'Steel area for a beam',
          prompt: 'A beam has `d = 22 in` and must carry `Mu = 200 kip-ft`, with `fy = 60 ksi` and `φ = 0.90`. Assume `a = 3 in`. Find `As = Mu ÷ [φ fy (d − a/2)]`, in square inches. (Remember kip-ft × 12.)',
          answer: 2.17,
          tolerance: 0.02,
          unit: 'in²',
          hints: [
            'Mu = 200 × 12 = 2,400 kip-in. d − a/2 = 22 − 1.5 = 20.5 in.',
            'As = 2,400 ÷ (0.90 × 60 × 20.5) = 2,400 ÷ 1,107.',
          ],
          solution: 'Mu = 2,400 kip-in. As = 2,400 ÷ (0.90 × 60 × 20.5) = 2,400 ÷ 1,107 = 2.17 in². Then recompute a with the bars you choose and check φMn again.',
          after: '2.17 square inches. Three #8 bars give 2.37, or two #9 and a #8 give 2.79: pick the one that fits and is simplest.',
        },
      },
      { say: 'Not too little steel either. A beam with very little steel cracks and breaks at once. ACI sets a minimum, and it often governs light beams.' },
      {
        say: 'For f′c up to 4,500 psi and Grade 60, the minimum is 200 bw d ÷ fy. For our beam that is 200 × 12 × 20 ÷ 60,000 = 0.80 square inches.',
        board: {
          title: 'Minimum steel (ACI 318), psi units',
          lines: [
            'As,min = larger of  3 √f′c bw d ÷ fy  and  200 bw d ÷ fy',
            'f′c = 4,000: 3 × 63.2 = 190 < 200, so 200 governs',
            'As,min = 200 × 12 × 20 ÷ 60,000 = 0.80 in²',
            'Our 1.58 in² ≥ 0.80  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'Your calculation says a light beam needs only 0.4 in² of steel, but As,min is 0.8 in². What do you provide?',
          replies: ['0.4 in², since that is what the moment needs', '0.8 in² at least, since the minimum governs', '0.6 in², the average of the two', 'No steel; it is light'],
          right: 1,
          why: 'The minimum governs. Below it, the beam’s steel could snap the moment the concrete cracks, with no warning. Provide at least As,min.',
        },
      },
      { pause: 'Any questions? The design always ends with a check that you would accept if someone else handed it to you.' },
      { say: 'Come over to the demonstration table. Ezra has a full-size bar cage for a beam like ours: two bottom bars, two small top bars and stirrups.' },
      {
        lab: {
          title: 'Checking a beam’s bar cage',
          at: 0,
          intro: 'Bring a tape. Before any concrete is poured, someone checks a cage against the drawing. Today that someone is you.',
          steps: [
            { do: 'Read the bars’ marks', see: 'Rolled into each bottom bar is a mark: the mill’s letter, the size 8, an S for the steel type and a 60 or one line for Grade 60. The drawing called for 2 #8, Grade 60. It matches.' },
            {
              do: 'Measure the clear space between the bars',
              ask: 'Two #8 bars in a 12-in beam leave about 6 in of clear space. ACI wants at least 1 in, a bar’s width, or 4/3 the largest stone. Is 6 in enough?',
              replies: ['Yes, it is far more than any of those', 'No, it must be at least 12 in', 'Only if the stone is pea gravel'],
              right: 0,
              why: 'The minimum is the largest of 1 in, one bar diameter (1 in for a #8) and 4/3 of the coarse aggregate (1 in for 3/4-in stone). Six inches leaves plenty of room for concrete to flow.',
            },
            { do: 'Measure the cover under the bars', see: 'The cage sits on plastic chairs 1.5 in tall, so the stirrups have 1.5 in of cover below. The main bars sit on the stirrups, a little higher. That is the usual interior beam cover.' },
            {
              do: 'Work out d from the cage',
              ask: 'The beam is 22 in deep, with 1.5 in cover, a #3 stirrup (0.375 in) and #8 bars (1.0 in). What is d, to the center of the bars?',
              replies: ['19.6 in', '20.5 in', '22 in'],
              right: 0,
              why: 'd = 22 − 1.5 − 0.375 − 1.0 ÷ 2 = 19.6 in. Very close to the 20 we assumed. Had it been far off, the design would be redone with the real d.',
            },
          ],
          record: 'In your own words: what did you check on the cage, and why must it be checked before the pour?',
          after: 'A cage is cheap to fix and a cured beam is not. Inspectors check cages like this every working day.',
        },
      },
      {
        check: {
          ask: 'With the real d of 19.6 in instead of 20, does the 2 #8 design still pass Mu = 128 kip-ft?',
          replies: ['No; it fails badly', 'Yes: φMn drops only to about 131 kip-ft', 'You cannot tell without testing it', 'Yes, because d does not matter'],
          right: 1,
          why: 'φMn = 0.90 × 1.58 × 60 × (19.6 − 1.16) ÷ 12 ≈ 131 kip-ft, still above 128. Small changes in d move the strength a little, so always recheck with the real figure.',
        },
      },
      { say: 'When the real d is smaller than you assumed, do not argue with it. Recompute. Most design errors are an old number carried forward.' },
      {
        explain: {
          ask: 'Explain how you would check your own concrete beam design before handing it in.',
          look: ['minimum', 'strain', 'φMn', 'Mu', 'units'],
          model: 'I would recompute a with the bars I actually chose, then φMn, and confirm it is at least Mu. I would check the steel is above the minimum and the strain is at least 0.005, check the bars fit, and reread every unit.',
        },
      },
      { say: 'Depth, steel, bars, checks. Do it in that order every time and you will rarely be surprised.' },
    ],
    recap: [
      'Start with ACI’s minimum depth (L/16 for a simple span), then find As by guessing a and repeating once.',
      'Choose real bars with at least the area needed, and make sure they fit with clear space for concrete.',
      'Check As ≥ As,min, the steel strain ≥ 0.005 so φ = 0.90, and φMn ≥ Mu with the bars you chose.',
      'Recheck with the real d from cover, stirrup and bar size. A cage is checked before the pour.',
    ],
    words: [
      { term: 'minimum thickness', means: 'ACI’s span-to-depth limit that keeps beam deflection in check.' },
      { term: 'minimum steel (As,min)', means: 'The least steel a beam may have, so it does not snap when it cracks.' },
      { term: 'bar cage', means: 'The tied assembly of bars and stirrups placed in a form before the pour.' },
      { term: 'cover', means: 'The concrete between the steel and the outside face.' },
      { term: 'chair', means: 'A small support that holds bars at the right height in the form.' },
      { term: 'tension-controlled', means: 'A section whose steel strain is at least 0.005, so φ = 0.90.' },
    ],
    homework: {
      deed: 'Design one concrete beam on paper, start to finish',
      how: 'Take a 24-ft simple-span beam with wu = 2.0 kip/ft, f′c = 4 ksi and fy = 60 ksi. Pick h from L/16 and b = 12 in, take d = h − 2.5 in, find As in two rounds, choose bars, then check As,min, the strain and φMn ≥ Mu. Show every unit on one page and circle the final answer.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce305-7',
    title: 'Practice: stirrups for shear',
    minutes: 13,
    goals: [
      'Decide whether a concrete beam needs stirrups',
      'Compute the stirrup spacing a factored shear requires',
      'Apply the maximum spacing limits and lay stirrups out along the beam',
    ],
    steps: [
      {
        say: 'Bending gets the attention, but shear failures are the sudden ones. Today you lay out the stirrups in a beam, the way a designer really does.',
        board: {
          title: 'Practice: Stirrups',
          lines: [
            'φ Vn = φ (Vc + Vs) ≥ Vu,   φ = 0.75',
            'Vc = 2 λ √f′c bw d   (psi, lb; λ = 1 normal concrete)',
            'Vs = Av fy d ÷ s',
            'Solve for s:  s = Av fy d ÷ Vs',
          ],
        },
      },
      { say: 'This is the simple form of the concrete term in ACI 318, used when the beam has at least the minimum stirrups. Most beams do.' },
      {
        say: 'Our 12 by 20 beam with 4,000 psi concrete: Vc is 2 × 63.2 × 12 × 20, about 30,400 pounds. So φVc is 0.75 × 30.4, or 22.8 kips.',
        board: {
          title: 'Concrete’s share: bw = 12, d = 20, f′c = 4,000',
          lines: [
            '√4,000 = 63.2 psi',
            'Vc = 2 × 63.2 × 12 × 20 = 30,360 lb = 30.4 kips',
            'φ Vc = 0.75 × 30.4 = 22.8 kips',
            'Vu ≤ φVc ÷ 2 (11.4 kips): no stirrups needed by code',
            'Above that: at least the minimum stirrups',
          ],
        },
      },
      { say: 'Watch the units. √f′c must be in psi, so the answer comes out in pounds. Using f′c in ksi under the root is a mistake that hides well.' },
      {
        check: {
          ask: 'Someone computes Vc with √4 instead of √4,000 for 4,000 psi concrete. What happens?',
          replies: ['Nothing; the units cancel', 'Vc comes out far too small, about 32 times too low', 'Vc comes out far too big', 'The beam gets stronger'],
          right: 1,
          why: '√4,000 is 63.2 and √4 is 2, so Vc is about 32 times too small. The formula is written for psi. On the safe side, but a sign of a mistake that might go the other way elsewhere.',
        },
      },
      {
        say: 'Worked example: Vu = 50 kips at the critical section, a distance d from the support. Stirrups must carry what concrete cannot.',
        board: {
          title: 'Example: Vu = 50 kips, #3 two-leg stirrups',
          lines: [
            'Vs needed = (Vu − φVc) ÷ φ = (50 − 22.8) ÷ 0.75 = 36.3 kips',
            'Av = 2 legs × 0.11 = 0.22 in²',
            's = 0.22 × 60 × 20 ÷ 36.3 = 7.27 in',
            'Use 7 in (round DOWN, toward closer stirrups)',
          ],
        },
      },
      { say: 'Round spacing down, never up. A wider spacing than computed means less steel than needed. Most designers use whole inches.' },
      {
        say: 'There is also a maximum spacing, so a crack cannot slip between two stirrups. It is d/2, and d/4 when the stirrups carry a lot.',
        board: {
          title: 'Maximum stirrup spacing',
          lines: [
            'Vs ≤ 4 √f′c bw d:  s ≤ d/2 and ≤ 24 in',
            'Vs > 4 √f′c bw d:  s ≤ d/4 and ≤ 12 in',
            'Vs > 8 √f′c bw d:  the section is too small. Resize.',
            'Here 4 √f′c bw d = 60.7 kips; Vs = 36.3, so s ≤ 10 in',
          ],
        },
      },
      { say: 'So 7 inches passes both: it is under the 7.27 strength needs and under the 10 inch maximum. The tighter rule always wins.' },
      {
        solve: {
          title: 'Stirrup spacing',
          prompt: 'A beam has `bw = 14 in`, `d = 24 in`, `f′c = 4,000 psi` and `Vu = 60 kips`. With #3 two-leg stirrups (`Av = 0.22 in²`, `fy = 60 ksi`), find `φVc = 0.75 × 2√f′c bw d`, then `Vs = (Vu − φVc) ÷ 0.75`, then `s = Av fy d ÷ Vs`, in inches.',
          answer: 8.45,
          tolerance: 0.1,
          unit: 'in',
          hints: [
            'Vc = 2 × 63.25 × 14 × 24 = 42,500 lb = 42.5 kips, so φVc = 31.9 kips.',
            'Vs = (60 − 31.9) ÷ 0.75 = 37.5 kips. s = 0.22 × 60 × 24 ÷ 37.5.',
          ],
          solution: 'Vc = 2 × 63.25 × 14 × 24 = 42,500 lb, so φVc = 31.9 kips. Vs = (60 − 31.9) ÷ 0.75 = 37.5 kips. s = 316.8 ÷ 37.5 = 8.45 in. The maximum is d/2 = 12 in, so use #3 stirrups at 8 in.',
          after: '8.45, so 8 inches. You found the strength limit and then checked it against the code’s maximum.',
        },
      },
      {
        check: {
          ask: 'Strength needs stirrups at 14 in, and d/2 is 10 in. What spacing do you use?',
          replies: ['14 in, what strength needs', '12 in, splitting the difference', '10 in, because the tighter rule governs', '24 in, the absolute limit'],
          right: 2,
          why: 'Both rules must be met, so the smaller spacing wins: 10 in. Strength alone would let a diagonal crack slip between stirrups 14 in apart.',
        },
      },
      { pause: 'Any questions on spacing? Next, how stirrups are laid out along a real beam, where the shear changes.' },
      { say: 'Shear is highest at the supports and falls to zero at midspan of a uniformly loaded beam. So stirrups are closest near the ends and spread out.' },
      { say: 'A common layout: the first stirrup 2 inches from the support face, a tight zone at the ends, then the maximum spacing through the middle.' },
      {
        say: 'Find where Vu falls to a level the maximum spacing can carry. For a uniform load, shear drops by wu for every foot from the support.',
        board: {
          title: 'Laying out stirrups (uniform load)',
          lines: [
            'Vu at distance x from support = Vu,end − wu × x',
            'Close spacing where Vu is high',
            'Switch to d/2 where Vu ≤ φVc + φ × (Vs at d/2)',
            'Shown on drawings as: 1 @ 2", 10 @ 7", rest @ 10"',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the steps for designing stirrups, from Vu to a layout, in your own words.',
          example: 'Find Vu at d from the support. Find φVc. If Vu is above φVc/2, stirrups are needed. Find Vs, then s, round down, check d/2 or d/4, and widen the spacing where shear falls off.',
        },
      },
      { say: 'Write the result as a drawing does: “#3 stirrups: 1 at 2 in, 10 at 7 in, rest at 10 in, each end.” Anyone on the site can build that.' },
    ],
    recap: [
      'φVn = 0.75 (Vc + Vs) must be at least Vu. Vc = 2√f′c bw d with f′c in psi gives pounds.',
      'Stirrup spacing s = Av fy d ÷ Vs, rounded down. Two-leg #3 stirrups have Av = 0.22 in².',
      'Maximum spacing is d/2 (or d/4 for heavy shear). The tighter of strength and maximum governs.',
      'Shear falls toward midspan, so stirrups are close at the ends and wider in the middle.',
    ],
    words: [
      { term: 'stirrup', means: 'A U- or closed loop of small bar around the main bars that resists shear.' },
      { term: 'Vc', means: 'The shear strength the concrete itself provides.' },
      { term: 'Vs', means: 'The shear strength the stirrups provide.' },
      { term: 'Av', means: 'The area of all the legs of one stirrup.' },
      { term: 'critical section', means: 'Where shear is checked, usually a distance d from the support face.' },
    ],
    homework: {
      deed: 'Lay out the stirrups for one beam on paper',
      how: 'Use a 20-ft simple beam with wu = 6.0 kip/ft, bw = 12 in, d = 20 in and f′c = 4,000 psi. Find Vu at d from the support, φVc, and the spacing for #3 two-leg stirrups. Check d/2, then find how far from the support the d/2 spacing is enough. Sketch the beam with the stirrup callout written as a drawing would show it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce305-8',
    title: 'Practice: a steel beam checked for strength and stiffness',
    minutes: 14,
    goals: [
      'Check whether a steel beam is braced closely enough for its full strength',
      'Compute a beam’s live-load deflection and compare it with L/360',
      'Find the usual mistakes in a steel beam calculation',
    ],
    steps: [
      {
        say: 'A steel beam that is strong enough can still be wrong: unbraced so it twists, or so flexible it bounces. Today you check all three.',
        board: {
          title: 'Practice: The Full Steel Beam Check',
          lines: [
            '1. Strength: φ Mn ≥ Mu  (Lesson 3)',
            '2. Bracing: unbraced length Lb ≤ Lp for full Mp',
            '3. Shear: φ Vn ≥ Vu  (rarely governs rolled shapes)',
            '4. Stiffness: deflection ≤ the limit',
          ],
        },
      },
      { say: 'Lp is the longest unbraced length at which a beam still reaches its plastic moment. It depends on the shape’s weak-axis radius of gyration.' },
      {
        say: 'For our W12×26, ry is 1.51 inches. Lp comes out to 5.33 feet. The AISC Manual lists it for every shape, so you rarely compute it yourself.',
        board: {
          title: 'Bracing: Lp',
          lines: [
            'Lp = 1.76 ry √(E ÷ Fy)',
            'W12×26: ry = 1.51 in',
            'Lp = 1.76 × 1.51 × √(29,000 ÷ 50) = 64 in = 5.33 ft',
            'Lb ≤ Lp: full φ Mp.   Lb > Lp: strength drops',
          ],
        },
      },
      { say: 'Floor deck welded or screwed to the top flange braces it continuously, so Lb is nearly zero. A beam with no deck, like a crane rail, is not.' },
      {
        check: {
          ask: 'A W12×26 spans 20 ft with no deck, braced only at its ends. Lp is 5.33 ft. What follows?',
          replies: ['It has its full plastic strength', 'Lb is far past Lp, so its strength is much lower; read it from the Manual’s charts', 'Bracing does not matter for steel', 'It must be made of concrete'],
          right: 1,
          why: 'With Lb well past Lp the beam can buckle sideways and twist below Mp. The Manual’s beam charts give φMn for each unbraced length. Adding braces is often cheaper than a heavier beam.',
        },
      },
      { say: 'Shear first, quickly. A W12×26 has φVn = 1.0 × 0.6 × 50 × 2.81 in² of web, about 84 kips. Our beam needs 25.6. Rolled beams rarely fail in shear.' },
      { say: 'Now stiffness. A beam can be strong and still sag enough to crack a ceiling or bounce underfoot. We check deflection under service loads, unfactored.' },
      {
        say: 'For a simple span with a uniform load, the midspan deflection is 5 w L⁴ over 384 E I. Keep the units in inches and kips.',
        board: {
          title: 'Deflection: simple span, uniform load',
          lines: [
            'Δ = 5 w L⁴ ÷ (384 E I)    (service load, not factored)',
            'w in kip/in (kip/ft ÷ 12), L in inches',
            'E = 29,000 ksi;  I = Ix from the Manual (in⁴)',
            'Typical limits: live load L/360, total L/240',
          ],
        },
      },
      {
        say: 'Our W12×26 has Ix of 204. With 1.0 kip/ft live load on 20 feet, Δ is 0.61 inch, and L/360 is 0.67. It passes, but only just.',
        board: {
          title: 'Example: W12×26, 20 ft, live 1.0 kip/ft',
          lines: [
            'w = 1.0 ÷ 12 = 0.0833 kip/in;  L = 240 in',
            'Δ = 5 × 0.0833 × 240⁴ ÷ (384 × 29,000 × 204)',
            'Δ = 0.61 in',
            'L/360 = 240 ÷ 360 = 0.67 in   ✓ (just)',
          ],
        },
      },
      { say: 'Why L/360? Ceilings and drywall start to crack past about that. Floors under tile or stone are often held stiffer, to L/480 or more.' },
      {
        solve: {
          title: 'Live-load deflection',
          prompt: 'A W16×26 (`Ix = 301 in⁴`) spans `24 ft` with a service live load of `0.8 kip/ft`. Find `Δ = 5wL⁴ ÷ (384EI)` with `E = 29,000 ksi`, in inches. Remember w in kip/in and L in inches.',
          answer: 0.68,
          tolerance: 0.02,
          unit: 'in',
          hints: [
            'w = 0.8 ÷ 12 = 0.0667 kip/in. L = 24 × 12 = 288 in.',
            '288⁴ = 6.88 × 10⁹. Δ = 5 × 0.0667 × 6.88 × 10⁹ ÷ (384 × 29,000 × 301).',
          ],
          solution: 'w = 0.0667 kip/in, L = 288 in. Numerator: 5 × 0.0667 × 6.88 × 10⁹ = 2.29 × 10⁹. Denominator: 384 × 29,000 × 301 = 3.35 × 10⁹. Δ = 0.68 in. L/360 = 0.80 in, so it passes.',
          after: '0.68 inch against 0.80 allowed. Stiffness passes. Long spans are often picked for stiffness, not strength.',
        },
      },
      { pause: 'Any questions? Next, we prove the formula on a real beam.' },
      { say: 'Come to the testing machine. Nadia has a short W8×10 on two supports, 10 feet apart, with a dial gauge under its middle.' },
      {
        lab: {
          title: 'Measuring a steel beam’s deflection',
          at: 1,
          intro: 'We push at midspan, well below yield, and read the dial. For a point load at midspan, Δ = P L³ ÷ (48 E I). This beam has I = 30.8 in⁴.',
          steps: [
            {
              do: 'Predict the deflection at 5 kips',
              ask: 'P = 5 kips, L = 120 in, E = 29,000 ksi, I = 30.8 in⁴. About how much should it deflect?',
              replies: ['0.20 in', '2.0 in', '0.02 in'],
              right: 0,
              why: 'Δ = 5 × 120³ ÷ (48 × 29,000 × 30.8) = 8,640,000 ÷ 42,873,600 = 0.20 in. A quick order-of-magnitude check catches a misplaced decimal.',
            },
            { do: 'Load to 5 kips and read the dial', see: 'The dial reads 0.21 in. Within about 5% of the prediction: supports that give a little and a section a hair off its listed size account for the rest.' },
            { do: 'Unload and read again', see: 'The dial returns to zero. The beam was elastic, so the deflection formula applies. Service-load deflection is always checked in this elastic range.' },
            {
              do: 'Predict the effect of doubling the span',
              ask: 'If the same beam spanned 20 ft with the same 5 kips, how would the deflection change?',
              replies: ['Double', 'Four times', 'Eight times'],
              right: 2,
              why: 'Δ goes as L³ for a point load, so twice the span gives 2³ = 8 times the deflection: about 1.6 in. For a uniform load it goes as L⁴, sixteen times.',
            },
          ],
          record: 'In your own words: why does span matter so much more for deflection than for strength?',
          after: 'Measured agrees with predicted. That is how the formulas earned their trust, and why stiffness so often picks long-span beams.',
        },
      },
      {
        check: {
          ask: 'A checker finds Mu = 128 kip-ft divided straight by 0.90 × 50 to give Zx = 2.84 in³. What is wrong?',
          replies: ['Nothing', 'The moment was not converted to kip-in: ×12 gives 34.1 in³', 'φ should be 1.0', 'Fy should be 36'],
          right: 1,
          why: 'Zx in cubic inches needs the moment in kip-in. Leaving out the 12 makes the beam twelve times too small, a mistake that a sense of size catches at once.',
        },
      },
      { say: 'Make it a habit to ask whether each number is a sensible size. A floor beam needing 2.8 cubic inches of Zx would be a bar of steel, not a beam.' },
      {
        explain: {
          ask: 'Explain the three things, other than bending strength, you check on a steel floor beam, and why each matters.',
          look: ['bracing', 'shear', 'deflection', 'service', 'Lp'],
          model: 'I check bracing, because an unbraced beam can twist and fail below its plastic moment. I check shear, though it rarely governs. And I check deflection under service live load against L/360, so ceilings do not crack and floors do not bounce.',
        },
      },
      { say: 'Strength, bracing, shear, stiffness. That is the whole check, and you have now done every piece of it yourself.' },
    ],
    recap: [
      'Full plastic strength needs the unbraced length Lb ≤ Lp. A deck braces a beam; beams without one need checking.',
      'Deflection uses service loads: Δ = 5wL⁴ ÷ (384EI), w in kip/in, L in inches. Live-load limit is commonly L/360.',
      'Span drives deflection hard: L³ for a point load, L⁴ for a uniform load.',
      'The classic slips: kip-ft not turned to kip-in, factored loads in a deflection check, psf written as kips.',
    ],
    words: [
      { term: 'unbraced length (Lb)', means: 'The distance between points where the compression flange is held sideways.' },
      { term: 'Lp', means: 'The longest unbraced length at which a beam still reaches its plastic moment.' },
      { term: 'deflection', means: 'How far a beam sags under load.' },
      { term: 'serviceability', means: 'How a structure behaves in normal use: sag, bounce, cracking.' },
      { term: 'moment of inertia (Ix)', means: 'A shape property that sets a beam’s stiffness in bending.' },
      { term: 'dial gauge', means: 'An instrument that reads small movements, often to 0.001 in.' },
    ],
    homework: {
      deed: 'Check one steel beam for strength, bracing and deflection',
      how: 'Use a 22-ft simple-span floor beam at 8 ft on center, D = 70 psf and L = 50 psf, A992 steel, deck on top. Find wu and Mu, the required Zx, and pick a W shape from the free AISC shapes database. Then check its live-load deflection against L/360 with its Ix. One page, every unit shown.',
      link: 'https://www.aisc.org/publications/steel-construction-manual-resources/',
    },
  },

  // ═════════════════════ Unit 3 · On the Job ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce305-9',
    title: 'On the job: drawings, schedules and an RFI',
    minutes: 14,
    goals: [
      'Find the design information in a set of structural drawings',
      'Check a contractor’s proposed substitution against the design',
      'Answer a request for information clearly and in writing',
    ],
    steps: [
      {
        say: 'Your designs reach the world as drawings. Today you are a junior engineer at a structural firm, and a contractor has sent a question about one.',
        board: {
          title: 'The Structural Drawings (S-sheets)',
          lines: [
            'S-001 General notes: codes, loads, materials',
            'S-101… Framing plans: every beam and column, sized',
            'Schedules: columns, footings, beams, rebar',
            'S-501… Details: connections, sections, typical bars',
            'Specifications: the written rules that go with them',
          ],
        },
      },
      { say: 'Start every set at the general notes. They say which codes were used, the design loads, f′c, the rebar grade, the steel grade and the bolt type.' },
      { say: 'The specifications, a separate book, cover the rest: testing, tolerances, submittals, and who inspects what. Drawings and specs are read together.' },
      {
        say: 'Here is what a typical general notes block says. If a number on a plan seems strange, the notes usually explain it.',
        board: {
          title: 'Typical general notes',
          lines: [
            'Code: IBC 2021, ASCE 7-16, ACI 318-19, AISC 360-16',
            'Floor live load 50 psf; partitions 15 psf; roof 20 psf',
            'Concrete f′c = 4,000 psi at 28 days; rebar ASTM A615 Gr 60',
            'Wide-flange steel ASTM A992; bolts ASTM F3125 Gr A325',
            'Welding: AWS D1.1, E70XX electrodes',
          ],
        },
      },
      { say: 'Which code edition applies is set by the state or city that issues the permit, not by the engineer’s preference. Always check the local adoption.' },
      {
        say: 'On a framing plan, a beam is a line with its size written along it. A number in brackets is often the count of shear studs; a c= is a camber.',
        board: {
          title: 'Reading a framing plan callout',
          lines: [
            'W12×26 [12]  c=3/4"',
            'W12×26: the shape',
            '[12]: twelve shear studs to the slab (composite)',
            'c=3/4": camber, a built-in upward curve',
            'Grid lines A, B, C… and 1, 2, 3… locate everything',
          ],
        },
      },
      {
        check: {
          ask: 'A framing plan shows a beam without its own note on the concrete strength. Where do you look?',
          replies: ['Guess 3,000 psi', 'The general notes on S-001', 'Call the concrete supplier', 'The architect’s floor plan'],
          right: 1,
          why: 'Materials, codes and loads that apply to the whole job are in the general notes. A plan only shows what differs from them.',
        },
      },
      { say: 'Now the case. A request for information, an RFI, arrives from the steel contractor. RFIs are how a builder asks the designer a formal question.' },
      {
        say: 'The RFI: “W12×26 beams on grid line 4 are back-ordered. May we use W14×22, which we have in stock? It is deeper and lighter, and the depth fits.”',
        board: {
          title: 'RFI 017: substitution',
          lines: [
            'Designed: W12×26, Mu = 128 kip-ft, braced by deck',
            'Proposed: W14×22 (Zx = 33.2 in³, Ix = 199 in⁴)',
            'W12×26: Zx = 37.2 in³, Ix = 204 in⁴',
            'Question: is φ Mn ≥ 128 kip-ft?',
          ],
        },
      },
      {
        solve: {
          title: 'Checking the substitution',
          prompt: 'The proposed W14×22 has `Zx = 33.2 in³` and is A992 (`Fy = 50 ksi`), fully braced. Find `φMn = 0.90 Fy Zx ÷ 12` in kip-ft, and compare it with `Mu = 128 kip-ft`.',
          answer: 124.5,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            '0.90 × 50 × 33.2 = 1,494 kip-in.',
            'Divide by 12 for kip-ft.',
          ],
          solution: 'φMn = 0.90 × 50 × 33.2 = 1,494 kip-in ÷ 12 = 124.5 kip-ft. That is below Mu = 128, so the W14×22 does not work. Lighter is not the same as strong enough.',
          after: '124.5 against 128 needed. It fails by about 3%, and close is not enough. The answer to the RFI is no, with a way forward.',
        },
      },
      { say: 'Why was it tempting? The W14×22 is deeper and lighter, but its flanges are narrow. Bending strength lives in the flanges, so Zx came out smaller.' },
      { say: 'A good RFI answer does not stop at no. Offer what would work: a W16×26 has Zx of 44.2, φMn of 166, and is likely in stock. Check its depth fits.' },
      {
        check: {
          ask: 'The W14×22 fails by only 3%. The contractor says “it’s close enough.” What do you do?',
          replies: ['Approve it; 3% is small', 'Decline it, explain why, and offer a shape that works', 'Ignore the RFI', 'Approve it if they promise to be careful'],
          right: 1,
          why: 'The load factors and φ are already the margin. Approving a member below the required strength eats into safety that was never yours to give away. Say no, and help them with a yes.',
        },
      },
      { pause: 'Any questions so far? Next you write the reply. The writing matters as much as the arithmetic.' },
      { say: 'Write the reply plainly: the answer, the reason with numbers, the alternative, and what the contractor must check. File a copy.' },
      {
        code: {
          title: 'Your reply to RFI 017',
          kind: 'write',
          prompt: 'Write a reply of 70 to 140 words to the contractor. Say the W14×22 is not accepted, give the numbers (124.5 against 128 kip-ft), and offer the W16×26 as an alternative, subject to a depth check.',
          starter: 'Sure, go ahead with the W14×22.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Names the W14×22', uses: 'W14\\s*[×x]\\s*22', flags: 'i' },
            { name: 'Gives the strength it has (124.5)', uses: '124\\.5' },
            { name: 'Gives the strength needed (128)', uses: '128' },
            { name: 'Offers the W16×26', uses: 'W16\\s*[×x]\\s*26', flags: 'i' },
            { name: 'Mentions checking the depth', uses: 'depth', flags: 'i' },
            { name: 'Does not approve it', lacks: 'go ahead|approved as proposed', flags: 'i' },
          ],
          hints: [
            'Open with the answer: the substitution is not accepted.',
            'Give both numbers so anyone reading can check you: 124.5 kip-ft available, 128 required.',
            'End with the alternative and what the contractor must confirm before using it.',
          ],
          solution: 'RFI 017 response: The proposed W14×22 is not accepted for the beams on grid line 4. With Zx = 33.2 in³, its design strength is φMn = 124.5 kip-ft, below the required Mu = 128 kip-ft. A W16×26 is acceptable in its place: φMn = 166 kip-ft, and it is stiffer, so deflection is also satisfied. Before ordering, please confirm the 15.7 in depth clears the ductwork shown on M-201 and adjust the connection detail on S-501 to suit. Submit revised shop drawings for review. Please call me with any questions.',
          review: 'Look for the answer first, the two numbers, a workable alternative, and the conditions on it, in a professional tone.',
          after: 'Clear, short and checkable. That is a reply a contractor can act on and a reviewer can follow a year later.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes a good RFI answer?',
          example: 'It answers first, gives the reason with numbers anyone can check, offers what would work, says what the builder must confirm, and is filed in writing.',
        },
      },
      { say: 'Drawings, notes, schedules, RFIs: that is the daily language between a design office and a site. You now speak a little of it.' },
    ],
    recap: [
      'Start at the general notes: codes, loads, f′c, rebar and steel grades, bolts and welding.',
      'A framing plan callout gives the shape, the stud count in brackets and any camber.',
      'Check a substitution like any design: the W14×22 gives 124.5 kip-ft against 128 needed, so it fails.',
      'Answer an RFI in writing: the answer, the numbers, an alternative and its conditions.',
    ],
    words: [
      { term: 'RFI', means: 'Request for information: a builder’s formal written question to the designer.' },
      { term: 'general notes', means: 'The sheet listing codes, loads and materials for the whole job.' },
      { term: 'framing plan', means: 'A drawing from above showing every beam and column and its size.' },
      { term: 'camber', means: 'An upward curve built into a beam to offset its sag.' },
      { term: 'shear stud', means: 'A steel stud welded to a beam that ties it to the concrete slab.' },
      { term: 'shop drawings', means: 'The fabricator’s detailed drawings, reviewed by the engineer before fabrication.' },
    ],
    homework: {
      deed: 'Read the general notes of a real public structural drawing set',
      how: 'Many cities, schools and states post bid documents online. Search for a public project’s structural drawings (look for sheet S-001). From its general notes, list the code editions, the floor live load, f′c, the rebar grade, the steel grade and the bolt type. Then find one beam on a framing plan and write its callout and what each part means.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce305-10',
    title: 'On the job: design software and the hand check',
    minutes: 13,
    goals: [
      'Name the software structural engineers use and what each is for',
      'Hand-check a program’s result with a quick calculation',
      'Read demand-to-capacity ratios and spot a model that is wrong',
    ],
    steps: [
      {
        say: 'Almost no building today is designed by hand alone. But every program’s answer is only as good as the model fed to it, and you sign the result.',
        board: {
          title: 'The Tools of the Trade',
          lines: [
            'Frame analysis: RISA-3D, SAP2000, ETABS',
            'Buildings: RAM Structural System, Tekla Structural Designer',
            'Members: spColumn (concrete columns), Enercalc',
            'Spreadsheets (Excel) and Mathcad for checks',
            'Drawings: Revit and Tekla Structures (BIM)',
          ],
        },
      },
      { say: 'Each has its job. A frame program finds the forces, a design module sizes members to the code, and the BIM model becomes the drawings.' },
      { say: 'The engineer of record is the licensed engineer who seals the drawings. The seal says: I answer for this design, software and all.' },
      { say: 'So a firm never trusts a printout blindly. A second engineer checks the work, and key numbers are confirmed with a quick calculation by hand.' },
      {
        say: 'Programs report each member as a ratio: demand over capacity, often called the unity check or D/C. Below 1.0 passes. Above 1.0 fails.',
        board: {
          title: 'Demand-to-capacity ratio',
          lines: [
            'D/C = what the member must carry ÷ what it can carry',
            'Column: Pu ÷ φPn.   Beam: Mu ÷ φMn',
            'D/C ≤ 1.00: passes',
            'Very low (under 0.3): maybe oversized, or a load missing',
            'Very high on a few: maybe a modeling error',
          ],
        },
      },
      {
        solve: {
          title: 'A quick unity check',
          prompt: 'The program reports the W10×49 column from Lesson 3 (`φPn = 512 kips`) carrying the 3-floor load from Lesson 5 (`Pu = 264 kips`). Compute the demand-to-capacity ratio `Pu ÷ φPn`.',
          answer: 0.516,
          tolerance: 0.005,
          accept: ['0.52'],
          hints: [
            'D/C = demand ÷ capacity.',
            '264 ÷ 512.',
          ],
          solution: 'D/C = 264 ÷ 512 = 0.516. The column passes with room: it is working at about half its design strength. A program printing 0.52 for this column agrees with you.',
          after: 'About 0.52. When your quick number and the program agree within a few percent, you can trust the model a little more.',
        },
      },
      { say: 'Many firms aim for ratios around 0.8 to 0.95 on typical members: efficient, with a little room for the changes every job brings.' },
      { say: 'A hand check is not a second full design. It is one or two numbers you can find in five minutes: a total load, a midspan moment, a column’s Pu.' },
      {
        say: 'The best quick check is the sum of loads. Add the building’s floor areas times their loads by hand. The program’s base reactions must match.',
        board: {
          title: 'Statics check',
          lines: [
            'By hand: Σ (area × psf) for every floor and the roof',
            'Program: sum of all column base reactions',
            'They must agree within a few percent',
            'If not: a load case, a floor or a factor is missing',
          ],
        },
      },
      {
        check: {
          ask: 'By hand the building weighs 2,400 kips of dead load. The program’s base reactions add up to 1,600 kips. What is most likely?',
          replies: ['The program is right; hand checks are rough', 'A floor’s load or a load case is missing from the model', 'The building got lighter', 'The columns are too strong'],
          right: 1,
          why: 'A third of the weight is gone, which no rounding explains. Usually a load was never assigned to a floor or a case was left out. Find it before trusting any member size.',
        },
      },
      { pause: 'Any questions? The program does arithmetic perfectly. It cannot know you meant something different from what you typed.' },
      { say: 'The usual model errors: wrong units, supports pinned that should be fixed or the reverse, a load in the wrong direction, a joint released by accident.' },
      {
        say: 'A classic: a beam modeled fixed at both ends shows a midspan moment of wL²/24. Pinned, it is wL²/8, three times more. Which is the real connection?',
        board: {
          title: 'Supports change the answer',
          lines: [
            'Fixed–fixed, uniform load: midspan M = wL² ÷ 24',
            'Pinned–pinned: midspan M = wL² ÷ 8   (3× larger)',
            'Most beam-to-column shear tabs are pinned',
            'Model what you will really build',
          ],
        },
      },
      {
        check: {
          ask: 'A model treats simple shear-tab beam connections as fully fixed. What is the danger?',
          replies: ['None; fixed is always conservative', 'Midspan moments are underestimated, so beams may be undersized', 'The beams get heavier', 'The columns disappear'],
          right: 1,
          why: 'A fixed end takes moment that a shear tab cannot. The program then shows a midspan moment a third of the real one, and the beam chosen from it is too small.',
        },
      },
      {
        solve: {
          title: 'The midspan moment, two ways',
          prompt: 'A beam spans `30 ft` with `wu = 2.0 kip/ft`. Its real connections are simple shear tabs (pinned). What midspan moment, in kip-ft, should the design use?',
          answer: 225,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'Pinned ends: M = wu L² ÷ 8.',
            '2.0 × 900 ÷ 8.',
          ],
          solution: 'With pinned ends, M = wu L² ÷ 8 = 2.0 × 30² ÷ 8 = 225 kip-ft. A model with fixed ends would show 2.0 × 900 ÷ 24 = 75 kip-ft at midspan, a third of the truth.',
          after: '225 kip-ft. If the program had said 75, your hand check would have caught it in a minute.',
        },
      },
      { say: 'When the model and your hand check disagree, believe neither until you know why. The answer usually teaches you something about the structure.' },
      {
        explain: {
          ask: 'Explain why an engineer hand-checks software results, and name two checks you would do.',
          look: ['model', 'responsible', 'seal', 'reactions', 'moment'],
          model: 'The program only solves the model it is given, and the engineer who seals the drawings is responsible for the result. I would add up the loads by hand and compare them with the base reactions, and check one beam’s moment with wL²/8.',
        },
      },
      { say: 'Use the software. Then prove it to yourself with numbers you can find on a single sheet of paper. That habit is what makes an engineer trustworthy.' },
    ],
    recap: [
      'Firms design with RISA, SAP2000, ETABS, RAM and spColumn, and draw in Revit or Tekla, but the engineer of record answers for the result.',
      'A member passes when demand ÷ capacity is at most 1.00. Very low or very high ratios are worth a second look.',
      'Check the sum of loads against the base reactions; a big gap means a missing load.',
      'Model what will be built: a pinned beam has three times the midspan moment of a fixed one.',
    ],
    words: [
      { term: 'engineer of record', means: 'The licensed engineer who seals the design and answers for it.' },
      { term: 'unity check (D/C)', means: 'Demand divided by capacity; 1.00 or less passes.' },
      { term: 'base reactions', means: 'The forces at a model’s supports; together they equal the total load.' },
      { term: 'hand check', means: 'A short calculation that confirms a program’s key result.' },
      { term: 'BIM', means: 'Building information modeling: a 3D model the drawings come from.' },
    ],
    homework: {
      deed: 'Build a beam-check spreadsheet and hand-check it',
      how: 'In Excel or Google Sheets, make columns for span, D, L, spacing, wu, Mu, required Zx and φMn of a chosen shape, and D/C. Enter the Lesson 5 beam. Then work the same beam by hand on paper and confirm the sheet matches to three figures. Save the file and the paper check together.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce305-11',
    title: 'On the job: inspection and testing on site',
    minutes: 14,
    goals: [
      'Describe what is inspected before and during a concrete pour',
      'Judge a set of cylinder tests against ACI’s acceptance rules',
      'Name how steel bolts and welds are inspected, and write a field note',
    ],
    steps: [
      {
        say: 'A design is a promise on paper. Inspection is how the promise is kept on site. Today you go out as the engineer on a site visit.',
        board: {
          title: 'Who Checks What on Site',
          lines: [
            'Special inspections: IBC Chapter 17',
            'Done by an approved agency, hired by the owner',
            'Concrete: rebar before the pour, testing during it',
            'Steel: bolts and welds, by trained inspectors',
            'Engineer of record: site visits, reviews reports',
          ],
        },
      },
      { say: 'The special inspector works for the owner, not the contractor, so the checker is not the one being checked. Reports go to the building official too.' },
      {
        say: 'Before any pour the rebar is checked against the drawings: sizes, count, spacing, cover, laps, stirrups, and that the cage is tied and clean.',
        board: {
          title: 'Rebar inspection before the pour',
          lines: [
            'Bar size, number and grade marks',
            'Spacing, and cover on chairs (1.5 in typical, 3 in on soil)',
            'Lap splices as long as the drawings require',
            'Tied firmly; free of mud, oil and loose rust',
            'Embeds and openings in the right place',
          ],
        },
      },
      {
        check: {
          ask: 'At a footing, the bars lie straight on the dirt with no chairs. The drawing calls for 3 in of cover. What do you do?',
          replies: ['Let them pour; concrete flows under the bars', 'Stop the pour until the bars are raised on chairs to 3 in', 'Ask them to add more concrete on top', 'Paint the bars'],
          right: 1,
          why: 'Bars on the dirt end up with no cover underneath, and rust in contact with damp soil. Cover is cheap before the pour and nearly impossible to fix after it. Stop and fix it.',
        },
      },
      { say: 'During the pour, a technician samples concrete from the truck and runs quick tests: slump, temperature, and air content if it will freeze.' },
      { say: 'Fresh concrete changes by the minute. ASTM C94 commonly allows about 90 minutes from batching to discharge, and the truck’s ticket records the time.' },
      { say: 'Come over to the demonstration table. Ezra has a fresh batch of concrete, a slump cone, a rod and three cylinder molds. You run the tests.' },
      {
        lab: {
          title: 'Slump test and casting cylinders',
          at: 0,
          intro: 'This is ASTM C143, the slump test, and C31, making test cylinders. The spec for this pour says 4 in slump, plus or minus 1 in.',
          steps: [
            { do: 'Fill the cone in three layers, rodding each', see: 'You fill the dampened cone a third at a time and rod each layer 25 times, then strike the top off flat. Rodding settles out the air pockets.' },
            {
              do: 'Lift the cone and measure the drop',
              ask: 'The concrete sags 6.5 in below the cone’s top. The spec is 4 in ± 1 in. What do you report?',
              replies: ['Out of spec: too wet', 'In spec', 'Out of spec: too stiff'],
              right: 0,
              why: 'The limit is 5 in. A 6.5 in slump is too wet, often because water was added. Extra water weakens concrete. Report it, and the load may be rejected.',
            },
            { do: 'Read the truck’s ticket', see: 'The ticket shows the mix, the time batched, and a handwritten note: “10 gal water added on site.” Added water must stay within the mix’s allowed water-cement ratio. That is why the slump is high.' },
            { do: 'Cast a set of cylinders from the next truck', see: 'Its slump is 4.5 in, in spec. You fill 6 × 12 in molds in layers, rod and tap them, label each with the date, truck and location, and leave them to cure on site a day before the lab.' },
            {
              do: 'Decide when they are tested',
              ask: 'The design f′c is specified at 28 days. When must the acceptance cylinders be broken?',
              replies: ['At 28 days', 'After 1 day', 'After a year'],
              right: 0,
              why: 'Acceptance is judged at the age the engineer specified, usually 28 days. Many jobs also break one at 7 days as an early warning.',
            },
          ],
          record: 'In your own words: why does added water on site worry an engineer?',
          after: 'More water makes concrete easier to place and weaker once hard. The slump cone catches it in two minutes.',
        },
      },
      {
        say: 'A strength test is the average of two 6 × 12 cylinders at 28 days. ACI 318 accepts the concrete when two rules are met.',
        board: {
          title: 'Acceptance (ACI 318, f′c ≤ 5,000 psi)',
          lines: [
            'Every average of 3 consecutive tests ≥ f′c',
            'No single test below f′c − 500 psi',
            'f′c = 4,000: average ≥ 4,000 and none below 3,500',
            'Fail: investigate, often by drilling cores',
          ],
        },
      },
      {
        solve: {
          title: 'Judging the cylinders',
          prompt: 'Specified `f′c = 4,000 psi`. Three consecutive strength tests come back `3,900`, `4,150` and `4,250 psi`. What is their average, in psi? (Then decide whether both acceptance rules are met.)',
          answer: 4100,
          tolerance: 1,
          unit: 'psi',
          hints: [
            'Add the three and divide by three.',
            '(3,900 + 4,150 + 4,250) ÷ 3 = 12,300 ÷ 3.',
          ],
          solution: 'Average = 12,300 ÷ 3 = 4,100 psi, at least 4,000. The lowest single test, 3,900, is above 3,500. Both rules are met, so the concrete is accepted, even though one test was under 4,000.',
          after: '4,100 psi, accepted. A single test a little under f′c is expected now and then. The rules are about averages and the floor.',
        },
      },
      {
        check: {
          ask: 'One test comes back at 3,350 psi on a 4,000 psi job. What happens?',
          replies: ['Nothing; one test does not matter', 'It is below 3,500, so the concrete in that pour is investigated, often by coring', 'The building is demolished at once', 'The test is thrown out'],
          right: 1,
          why: 'A test under f′c − 500 breaks the rule. The engineer investigates: cores drilled from the structure and tested, and a check of whether the lower strength still works for the design.',
        },
      },
      { say: 'Cores are judged more gently, since drilling hurts them: three cores averaging at least 85% of f′c, none under 75%, are acceptable under ACI 318.' },
      { pause: 'Any questions on concrete? Steel next, which is checked bolt by bolt and weld by weld.' },
      {
        say: 'Bolts are snug-tight or pretensioned. Pretension comes by turn-of-nut, a calibrated wrench, twist-off bolts or load-indicating washers.',
        board: {
          title: 'Steel on site',
          lines: [
            'Bolts: RCSC Specification; snug-tight or pretensioned',
            'Pretension checked: turn-of-nut, twist-off, DTI washers',
            'Welds: AWS D1.1; visual by a certified inspector (CWI)',
            'Full-penetration welds: also ultrasonic testing (UT)',
          ],
        },
      },
      { say: 'A twist-off bolt snaps off its end spline when it reaches tension, so an inspector sees at a glance which bolts were tightened and which were not.' },
      { say: 'Every visit ends with a field report: date, weather, where you looked, what you saw, what does not match the drawings, and what must happen next.' },
      {
        note: {
          prompt: 'Write a three-sentence field note for the visit where the footing bars lay on the dirt.',
          example: 'On May 4 at 9 AM, at footing F3 on grid B-2, the bottom bars rested on the soil with no chairs; 3 in of cover is required. I told the foreman the pour must wait. Re-inspection is needed before concrete is placed.',
        },
      },
      { say: 'Inspection is where engineering meets the real world. Be polite on site, precise on paper, and never sign off on what you did not see.' },
    ],
    recap: [
      'Special inspections (IBC Chapter 17) are done by an agency the owner hires, so the checker is not the builder.',
      'Rebar is checked before the pour: size, spacing, cover on chairs, laps and cleanliness.',
      'Concrete is accepted when every three-test average is at least f′c and no test is under f′c − 500 psi (for f′c ≤ 5,000).',
      'Bolts follow the RCSC Specification and welds AWS D1.1. Every visit ends with a written field report.',
    ],
    words: [
      { term: 'special inspection', means: 'Required third-party checks of key structural work, under IBC Chapter 17.' },
      { term: 'slump test', means: 'ASTM C143: how far fresh concrete sags from a cone, a measure of its wetness.' },
      { term: 'test cylinder', means: 'A sample of fresh concrete, cured and crushed to prove its strength.' },
      { term: 'core', means: 'A cylinder drilled from hardened concrete to test it in place.' },
      { term: 'pretensioned bolt', means: 'A bolt tightened to a set tension so the plates clamp hard together.' },
      { term: 'CWI', means: 'Certified Welding Inspector, an AWS credential.' },
      { term: 'field report', means: 'A written record of a site visit: what was seen and what must be done.' },
    ],
    homework: {
      deed: 'Watch a site from the sidewalk and write a field-style report',
      how: 'From a public sidewalk only (never enter a site or cross a fence), watch a building or roadwork site for 15 minutes. Note the date, weather, what work was going on, any concrete trucks, testing, rebar or steel you could see, and the safety gear in use. Write it as a half-page field report with the headings Observed, Questions and Next.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce305-12',
    title: 'On the job: ethics, failures and telling the client',
    minutes: 14,
    goals: [
      'State the engineer’s first duty and what a license and seal mean',
      'Learn from three real failures where warnings or checks were missed',
      'Tell a client no, in writing, with the numbers and a safe next step',
    ],
    steps: [
      {
        say: 'The math is the easy part. The hard part is saying no to a client who is paying you, a boss in a hurry, or a contractor on schedule.',
        board: {
          title: 'The Engineer’s First Duty',
          lines: [
            'NSPE Code: hold paramount the safety, health',
            '  and welfare of the public',
            'Practice only in your areas of competence',
            'Seal only work you prepared or directly supervised',
            'Act for the client faithfully, but never against safety',
          ],
        },
      },
      { say: 'State licensing boards have rules much like these, and they can take away a license for breaking them. The code is not decoration.' },
      { say: 'Each state grants the PE license. Only a licensed engineer may seal structural drawings, and some states require an SE license for major buildings.' },
      { say: 'As a graduate you will work under a licensed engineer as an engineer intern, after passing the FE exam. You will check and design, but not seal.' },
      {
        say: 'Three failures every structural engineer studies. Each one had a moment when someone could have stopped it.',
        board: {
          title: 'Lessons paid for in lives',
          lines: [
            '1981 Hyatt Regency walkways: 114 dead',
            '   A connection change no one checked',
            '2018 FIU pedestrian bridge, Miami: 6 dead',
            '   Growing cracks judged not a safety concern',
            '2021 Champlain Towers South, Surfside: 98 dead',
          ],
        },
      },
      { say: 'At the Hyatt, the fabricator proposed a change to the hanger rods, and it was accepted without a calculation. One joint got twice its design load.' },
      { say: 'At FIU, cracks in a concrete joint grew for weeks. The bridge stayed open to the road beneath while crews worked on it. It fell during the work.' },
      {
        say: 'At Surfside, an engineer’s 2018 report had warned of major damage to the pool deck and garage slab. Repairs had not begun when the building collapsed.',
        board: {
          title: 'What each one teaches',
          lines: [
            'Hyatt: check every change to a connection',
            'FIU: growing cracks are a warning; close the road',
            'Surfside: a warning report needs action, not a file',
            'All three: someone had to say stop',
          ],
        },
      },
      {
        check: {
          ask: 'What do these three failures have in common?',
          replies: ['They were all caused by earthquakes', 'Warning signs or a needed check were missed, and no one acted in time', 'They all used steel', 'Each was designed by a student'],
          right: 1,
          why: 'Each had a moment: a detail change, cracks that grew, a report that warned. The engineering lesson is the same every time. Check the change, take the warning seriously, and act.',
        },
      },
      { pause: 'Any questions? These are hard stories. They are why the rules you have learned are not optional.' },
      { say: 'Now the case. A restaurant owner, your firm’s client, wants a hot tub on the flat roof of her two-story building for a rooftop lounge.' },
      {
        say: 'The roof was designed for 20 psf of live load, the code’s minimum for an ordinary roof. A filled hot tub with people in it is far heavier.',
        board: {
          title: 'The hot tub: 6 × 7 ft footprint',
          lines: [
            'Water: 400 gal × 8.34 lb/gal = 3,336 lb',
            'Empty tub 500 lb + four people 700 lb = 1,200 lb',
            'Total 4,536 lb ÷ 42 ft² = 108 psf',
            'Roof live load 20 psf. Assembly use: 100 psf',
          ],
        },
      },
      {
        solve: {
          title: 'The load of a hot tub',
          prompt: 'A spa holds `350 gal` of water (`8.34 lb/gal`), weighs `450 lb` empty and seats three people (`525 lb`). Its footprint is `6 ft × 6 ft`. What pressure does it put on the roof, in psf?',
          answer: 108.2,
          tolerance: 0.5,
          unit: 'psf',
          hints: [
            'Water: 350 × 8.34 = 2,919 lb. Add 450 and 525.',
            'Total 3,894 lb ÷ 36 ft².',
          ],
          solution: 'Water 350 × 8.34 = 2,919 lb. Total = 2,919 + 450 + 525 = 3,894 lb. Area = 36 ft². Pressure = 3,894 ÷ 36 = 108.2 psf, more than five times a 20 psf roof live load.',
          after: 'About 108 psf. Smaller tub, same answer: water is heavy, and a roof built for 20 psf is not built for it.',
        },
      },
      {
        check: {
          ask: 'The owner says, “Just tell me yes. Lots of people put tubs on roofs.” What is the right answer?',
          replies: ['Yes, since others have done it', 'Not on this roof as built; it could only go up with a reinforcement design and a permit', 'Yes, if the tub is kept half full', 'No reply; ignore her'],
          right: 1,
          why: 'A rooftop lounge is also a change of use, and its live load jumps to 100 psf. You serve her best by saying what it would take: a design to strengthen the roof, a permit and inspection.',
        },
      },
      { say: 'Saying no well means three things: the plain answer first, the reason in numbers she can follow, and a path to yes if one exists.' },
      {
        code: {
          title: 'Email to the client',
          kind: 'write',
          prompt: 'Write an email of 80 to 160 words to the owner. Say the roof cannot carry the hot tub as built, give the numbers (about 108 psf against a 20 psf design), and explain the next step: a strengthening design, a permit and inspection.',
          starter: 'Hi, it should be fine. Go for it.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Gives the tub’s load (108 psf)', uses: '108' },
            { name: 'Gives the roof’s design load (20 psf)', uses: '\\b20 psf' },
            { name: 'Mentions a permit', uses: 'permit', flags: 'i' },
            { name: 'Mentions strengthening or reinforcing', uses: 'strengthen|reinforc', flags: 'i' },
            { name: 'Does not say it is fine', lacks: 'should be fine|go for it', flags: 'i' },
            { name: 'In paragraphs', paragraphs: [2, null] },
          ],
          hints: [
            'Lead with the answer: not on the roof as it is built today.',
            'Give the numbers simply: a filled tub with people is about 108 psf; the roof was designed for 20 psf.',
            'End with the path to yes: a strengthening design, a permit, inspection, and a rough idea of what it involves.',
          ],
          solution: 'Hi Ms. Alvarez,\n\nThank you for asking before buying the tub. The roof cannot safely carry it as built. A filled hot tub with four people weighs about 4,500 lb, which is about 108 psf over its footprint. The roof was designed for 20 psf of live load, and a rooftop lounge would be required to carry 100 psf.\n\nIt can likely be done with a strengthening design: new beams or posts under the tub area, carried down to the foundation. That work needs our drawings, a building permit and inspection. If you would like, we can visit next week, measure the framing, and give you a scope and fee.\n\nBest regards,\nJordan Lee, P.E.',
          review: 'Look for the answer first, the two numbers, a path to yes through design, permit and inspection, and a respectful tone.',
          after: 'That is a no that keeps a client. She knows why, and she knows what to do next.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what will you do the first time someone asks you to approve something you have not checked?',
          example: 'I will say I need to check it before I answer, do the calculation or ask a senior engineer, and put my answer in writing. I will not approve anything because of schedule or pressure.',
        },
      },
      { say: 'Safety first, in numbers, in writing, with a way forward. Do that and you will be the engineer people trust with their buildings.' },
    ],
    recap: [
      'The NSPE Code puts public safety, health and welfare first. Only a licensed engineer may seal a design.',
      'Hyatt Regency, FIU and Surfside each had a missed check or an unheeded warning.',
      'A filled hot tub is about 100 psf or more, five times an ordinary roof’s 20 psf live load.',
      'Tell a client no with the answer first, the numbers, and a path to yes: design, permit, inspection.',
    ],
    words: [
      { term: 'PE', means: 'Professional Engineer: a state license to practice engineering and seal work.' },
      { term: 'SE', means: 'Structural Engineer: a license some states require for major structures.' },
      { term: 'seal', means: 'The engineer’s stamp and signature that takes responsibility for a design.' },
      { term: 'engineer intern (EI or EIT)', means: 'A graduate who has passed the FE exam and works under a PE.' },
      { term: 'change of use', means: 'A new use of a space that can bring new code loads and a permit.' },
      { term: 'NSPE Code of Ethics', means: 'The National Society of Professional Engineers’ rules of conduct.' },
    ],
    homework: {
      deed: 'Read the NSPE Code and one failure report, then write what you learned',
      how: 'Read the NSPE Code of Ethics (its six Fundamental Canons are on the first page). Then read a summary of the NTSB report on the FIU bridge collapse or of the NIST investigation of Surfside. Write one paragraph: what warning was there, who could have acted, and which canon applies. Keep it in your notes.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ═════════════════════ Unit 4 · Your Project ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce305-13',
    title: 'Project: plan a design check of a real canopy',
    minutes: 14,
    goals: [
      'Choose a small real steel structure you can study from a public place',
      'Measure its layout safely, by pacing or by scaling a photo',
      'Write a design basis: codes, loads, materials and limits',
    ],
    steps: [
      {
        say: 'Now a project that is yours to keep. Over four lessons you will check one bay of a real steel structure, and finish with a short calculation package.',
        board: {
          title: 'Your Project',
          lines: [
            'A design check of one bay of a real steel structure',
            'Plan → do → check and improve → finish and show',
            'A student study: not for construction',
            'You keep it, and you can show it in an interview',
          ],
        },
      },
      { say: 'Pick something small you can see from a public place: a covered walkway, a bus or bike shelter, a gas station or drive-through canopy, a carport.' },
      { say: 'You will not design anything to be built. You will ask: if I designed this, what would I pick, and does what was built make sense? A real skill.' },
      {
        say: 'The rules first. They come before any measuring or photo.',
        board: {
          title: 'Safe and Legal Rules',
          lines: [
            'Public places only: sidewalks, open parking areas',
            'Never climb, never cross a fence, never touch the structure',
            'Ask a manager before photographing on private property',
            'Never step into traffic to pace or photograph',
            'Write on every page: Student study, not for construction',
          ],
        },
      },
      { say: 'If you ever notice real damage, like a cracked weld or a column hit by a car, tell the owner or manager. Fixing it is a job for a licensed engineer.' },
      {
        say: 'Your first job is the layout: column spacing, beam spans, height. You can pace it, or scale it from a photo using something whose size you know.',
        board: {
          title: 'Things of known size',
          lines: [
            'A parking stall: commonly about 9 ft wide (check local)',
            'A concrete block course: 8 in tall',
            'A standard door: 6 ft 8 in tall',
            'Your own pace, calibrated over 100 ft',
          ],
        },
      },
      { say: 'A photo shrinks what is farther away. Stand square to the structure and use a known object about as far from the camera as what you measure.' },
      { say: 'Come to the survey line. Ezra has a photo of a canopy printed on the table, and a tape. You will measure a span without going near the structure.' },
      {
        lab: {
          title: 'Scaling a span from a photo',
          at: 2,
          intro: 'Scaling works when the thing you know and the thing you want are about the same distance from the camera. Ezra took this photo straight on.',
          steps: [
            { do: 'Find something of known size', see: 'Under the canopy are painted parking stalls. The stall lines are clear, and the photo is taken square to them, so the stalls are not foreshortened.' },
            {
              do: 'Measure one stall on the print',
              ask: 'One 9-ft stall measures 3.6 cm on the print. What is the scale?',
              replies: ['1 cm = 2.5 ft', '1 cm = 0.4 ft', '1 cm = 9 ft'],
              right: 0,
              why: 'Scale = 9 ft ÷ 3.6 cm = 2.5 ft per cm. Dividing the other way, 3.6 ÷ 9, gives 0.4, which would make the canopy tiny.',
            },
            {
              do: 'Measure the column spacing on the print',
              ask: 'Two columns are 11.2 cm apart on the print. About how far apart are they?',
              replies: ['28 ft', '4.5 ft', '11.2 ft'],
              right: 0,
              why: '11.2 cm × 2.5 ft per cm = 28 ft. Three stalls, 27 ft, fit between them with a little to spare, which agrees.',
            },
            { do: 'Check it by pacing from the sidewalk', see: 'Ezra’s pace count along the sidewalk in front gives 27 to 29 ft. Photo and pace agree within a few percent: good enough for a study.' },
          ],
          record: 'In your own words: how will you measure your structure’s spans, and how will you check that the measurement is right?',
          after: 'Two ways that agree are better than one way to three decimals. Your package will say how each number was found.',
        },
      },
      {
        solve: {
          title: 'A span from a photo',
          prompt: 'In your photo, a standard door (`6 ft 8 in`, or `6.67 ft`, tall) measures `2.0 cm`. A canopy beam spans `7.5 cm` on the same print, at the same distance. How long is the span, in feet?',
          answer: 25,
          tolerance: 0.2,
          unit: 'ft',
          hints: [
            'Scale = 6.67 ft ÷ 2.0 cm = 3.33 ft per cm.',
            'Span = 7.5 cm × 3.33 ft per cm.',
          ],
          solution: 'Scale = 6.67 ÷ 2.0 = 3.33 ft per cm. Span = 7.5 × 3.33 = 25.0 ft. Note it as “scaled from a photo, ±5%.”',
          after: '25 feet. That is the span we use in the worked example through the next three lessons.',
        },
      },
      {
        check: {
          ask: 'A friend suggests climbing onto the canopy roof to measure the beam with a tape. What does your plan say?',
          replies: ['Do it quickly at night', 'No: measure from the ground, by pacing or a photo; never climb', 'Only with a ladder from home', 'Ask the friend to climb instead'],
          right: 1,
          why: 'Climbing is dangerous, likely trespassing, and unnecessary. Pacing and photo scaling give spans good to a few percent, which is plenty for a design study.',
        },
      },
      { pause: 'Any questions so far? The safety rules are the part to be sure of.' },
      {
        say: 'Next, the design basis: the page that says what you assumed. Every real calculation package opens with one, so a checker knows the starting point.',
        board: {
          title: 'Design basis (our worked example)',
          lines: [
            'Steel walkway canopy: beams 25 ft at 10 ft, columns 12 ft',
            'Codes: ASCE 7 loads, AISC 360 steel (LRFD)',
            'Dead 15 psf (deck, roofing, beams); roof live Lr 20 psf',
            'Ground snow from the ASCE Hazard Tool: here 30 psf on roof',
            'A992 steel, Fy = 50 ksi; roof deflection limit L/240',
          ],
        },
      },
      { say: 'Roof live load, 20 psf, is for workers and repairs. Snow is a separate load, and ASCE 7 combines them so that the bigger one leads.' },
      { say: 'Your snow load comes from your own address. The ASCE Hazard Tool gives the ground snow load free; the roof value follows from ASCE 7’s rules.' },
      {
        check: {
          ask: 'Why write the design basis before any calculation?',
          replies: ['It makes the package longer', 'So you and any checker know exactly what was assumed, and can change it if it is wrong', 'The code forbids starting with numbers', 'It is only for the client'],
          right: 1,
          why: 'Every result rests on these assumptions. Written first, a wrong one is caught in a minute. Buried in the math, it can hide for the whole job.',
        },
      },
      {
        code: {
          title: 'Your design basis',
          kind: 'write',
          prompt: 'Write a design basis of 70 to 140 words for your own structure: what and where it is, its spans and how you measured them, the codes, the loads in psf, the steel, and that it is a student study.',
          starter: 'It is a canopy.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Names ASCE 7', uses: 'ASCE 7', flags: 'i' },
            { name: 'Names AISC', uses: 'AISC', flags: 'i' },
            { name: 'Gives loads in psf', count: 'psf', min: 2 },
            { name: 'Says how spans were measured', uses: 'pac|photo|scal|tape', flags: 'i' },
            { name: 'Says it is a student study, not for construction', uses: 'not for construction', flags: 'i' },
          ],
          hints: [
            'Start with what and where: a steel canopy over the drive-through at a store near your home.',
            'Then the layout and how you measured it, then the codes, the loads in psf, and the steel grade.',
            'End with the line every page carries: student study, not for construction.',
          ],
          solution: 'Design basis. The structure is a steel walkway canopy outside a public library near my home, seen from the sidewalk. Its beams span about 25 ft at 10 ft on center, on columns about 12 ft tall, measured by pacing and checked by scaling a photo (±5%). Loads follow ASCE 7: dead 15 psf, roof live 20 psf, and roof snow 30 psf from the ASCE Hazard Tool for this address. Members are checked by AISC 360 (LRFD) as A992 steel, Fy = 50 ksi, with a roof deflection limit of L/240. This is a student study, not for construction.',
          review: 'Look for the structure and how it was measured, ASCE 7 and AISC, loads in psf, the steel grade and the not-for-construction line.',
          after: 'That is a page a checker could start from. Put it first in your project folder.',
        },
      },
      {
        note: {
          prompt: 'Write which structure you will study, where you can see it from, and why you chose it.',
          example: 'The steel canopy over the walkway at the public library on Elm Street. I can see it from the sidewalk, it has simple beams on four columns, and I walk under it every week.',
        },
      },
      { say: 'Next lesson you run the numbers: the beam, the column and one connection, laid out so anyone can follow them.' },
    ],
    recap: [
      'The project: a design check of one bay of a small real steel structure, as a student study, not for construction.',
      'Public places only: never climb, never touch, never step into traffic; ask before photographing private property.',
      'Measure spans by pacing or by scaling a photo against something of known size, and check one way with the other.',
      'Write the design basis first: structure, spans, codes, loads in psf, steel and limits.',
    ],
    words: [
      { term: 'design basis', means: 'The written assumptions a calculation rests on: codes, loads, materials, limits.' },
      { term: 'bay', means: 'The space between two adjacent lines of columns.' },
      { term: 'photo scaling', means: 'Measuring a photo against something of known size to find real lengths.' },
      { term: 'ASCE Hazard Tool', means: 'ASCE’s online tool for the wind, snow and seismic loads at an address.' },
      { term: 'calculation package', means: 'An engineer’s organized set of calculations for a design.' },
    ],
    homework: {
      deed: 'Choose your structure, measure it safely and write its design basis',
      how: '1. Choose a small steel canopy, shelter or carport you can see from a public place. 2. From the sidewalk, photograph it straight on with something of known size, and pace its spans. 3. Scale the photo and compare. 4. Look up your ground snow load in the ASCE Hazard Tool. 5. Sketch the bay from above with spans and spacing, and write your design basis page. Keep the photo, sketch and page together.',
      link: 'https://ascehazardtool.org/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce305-14',
    title: 'Project: run the numbers for beam, column and bolts',
    minutes: 14,
    goals: [
      'Find the governing factored load on your structure from ASCE 7',
      'Choose a steel beam and check the column and one connection',
      'Lay the calculation out in a spreadsheet anyone can follow',
    ],
    steps: [
      {
        say: 'Today you do the work. We go through the worked canopy step by step, and you do the same for yours, in a spreadsheet, with every unit written.',
        board: {
          title: 'The Calculation, in Order',
          lines: [
            '1. Loads: combinations, governing wu',
            '2. Beam: Mu, Zx required, choose a shape',
            '3. Column: Pu, φPn',
            '4. Connection: Vu, bolts',
            '5. A summary table of D/C ratios',
          ],
        },
      },
      { say: 'Keep two columns in your sheet: the worked canopy and your own structure. When yours looks odd, the example is right beside it to compare.' },
      { say: 'Set the spreadsheet up as inputs at the top, in one color, and results below. Anyone, including you in a month, can then see what was assumed.' },
      {
        say: 'Loads first. A roof has dead load, roof live load and snow. Try each combination. For our canopy, 1.2D plus 1.6S leads.',
        board: {
          title: 'Step 1: roof loads (D 15, Lr 20, S 30 psf)',
          lines: [
            '1.4 D = 21 psf',
            '1.2 D + 1.6 Lr = 18 + 32 = 50 psf',
            '1.2 D + 1.6 S = 18 + 48 = 66 psf  ← governs',
            'wu = 66 psf × 10 ft = 660 lb/ft = 0.66 kip/ft',
          ],
        },
      },
      { say: 'ASCE 7 puts roof live load and snow in the same slot: one or the other leads, never both at 1.6. That is why snow and roof live are tried in turn.' },
      {
        solve: {
          title: 'The canopy beam’s moment',
          prompt: 'The canopy beam spans `25 ft` with `wu = 0.66 kip/ft`. Find `Mu = wu L² ÷ 8`, in kip-ft.',
          answer: 51.6,
          tolerance: 0.2,
          unit: 'kip-ft',
          hints: [
            '25² = 625.',
            '0.66 × 625 ÷ 8.',
          ],
          solution: 'Mu = 0.66 × 625 ÷ 8 = 412.5 ÷ 8 = 51.6 kip-ft.',
          after: '51.6 kip-ft. Now find the steel shape that carries it.',
        },
      },
      {
        say: 'Required Zx is 51.6 × 12 ÷ 45, or 13.8 cubic inches. One light shape just misses; two work. The lightest that works is usually the cheapest.',
        board: {
          title: 'Step 2: choosing the beam (Zx ≥ 13.8 in³)',
          lines: [
            'W8×15: Zx = 13.6  ✗ (just short)',
            'W10×15: Zx = 16.0  ✓',
            'W12×14: Zx = 17.4  ✓  lightest → choose',
            'φMn = 0.90 × 50 × 17.4 ÷ 12 = 65.3 kip-ft',
            'D/C = 51.6 ÷ 65.3 = 0.79',
          ],
        },
      },
      {
        check: {
          ask: 'The W12×14 is deeper than the W10×15 yet lighter. Why might an engineer still pick the W10×15?',
          replies: ['Lighter steel is always wrong', 'Headroom or a fascia depth limit may rule out the deeper beam', 'W10 shapes are stronger per pound', 'There is no reason ever'],
          right: 1,
          why: 'Weight is cost, but depth affects headroom, the look of the fascia and connections. Real choices weigh both. The calculation shows which are allowed; judgment picks one.',
        },
      },
      { say: 'Its roof deck braces the top flange, so the full plastic moment counts. Write that assumption down: Lb taken as 0, deck attached at every rib.' },
      {
        say: 'The column: an interior canopy column carries one beam end from each side, 25 by 10 feet of roof. Pu is 66 psf times 250, or 16.5 kips.',
        board: {
          title: 'Step 3: the column (trial W8×31, 12 ft)',
          lines: [
            'Pu = 66 psf × 250 ft² = 16.5 kips',
            'W8×31: Ag = 9.13 in², ry = 2.02 in',
            'K = 1.0 (for now): KL/r = 144 ÷ 2.02 = 71',
            'Fe = 56.3 ksi, Fcr = 34.5 ksi',
            'φPn = 0.90 × 34.5 × 9.13 = 283 kips.  D/C = 0.06',
          ],
        },
      },
      { say: 'A ratio of 0.06 is suspiciously low. Remember Lesson 10: a very low ratio can mean a load is missing. Flag it now; next lesson we find out.' },
      { say: 'Stiffness waits for the next lesson. Strength first, then deflection, just as in Lesson 8. Note the beam’s Ix now: 88.6 for the W12×14.' },
      { pause: 'Any questions so far? Keep your flags. A flagged doubt is worth more than a confident mistake.' },
      {
        say: 'Last, a connection. The beam’s end reaction is wu L ÷ 2, 8.25 kips. One 3/4-in bolt carries 17.9. Strength needs one; practice uses at least two.',
        board: {
          title: 'Step 4: beam-end connection',
          lines: [
            'Vu = 0.66 × 25 ÷ 2 = 8.25 kips',
            '3/4-in A325 bolt, single shear: φRn = 17.9 kips',
            '8.25 ÷ 17.9 = 0.46 → 1 by strength',
            'Use 2 bolts: one bolt lets the joint swivel',
          ],
        },
      },
      {
        solve: {
          title: 'Bolts for your beam',
          prompt: 'A heavier canopy beam spans `30 ft` with `wu = 1.4 kip/ft`. Find the end reaction `Vu = wu L ÷ 2`, then the number of 3/4-in A325 bolts (`φRn = 17.9 kips` each), rounded up, with at least two.',
          answer: 2,
          hints: [
            'Vu = 1.4 × 30 ÷ 2 = 21 kips.',
            '21 ÷ 17.9 = 1.17, which rounds up to 2.',
          ],
          solution: 'Vu = 1.4 × 30 ÷ 2 = 21 kips. 21 ÷ 17.9 = 1.17, rounded up to 2 bolts, which also meets the two-bolt minimum.',
          after: 'Two bolts. Here strength and practice agree.',
        },
      },
      {
        check: {
          ask: 'Your spreadsheet shows Mu = 619 kip-ft for a 25-ft canopy beam. What should you suspect first?',
          replies: ['The canopy is unusually strong', 'A units mistake, such as kip-in shown as kip-ft or psf left unconverted', 'Snow is heavier this year', 'Nothing; trust the sheet'],
          right: 1,
          why: 'A light canopy beam with a moment of hundreds of kip-ft makes no sense. 619 is close to 51.6 × 12, a kip-in figure labeled kip-ft. A sense of size catches what formulas hide.',
        },
      },
      {
        note: {
          prompt: 'Write your structure’s own numbers so far: wu, Mu, the beam you chose, Pu, and anything you flagged.',
          example: 'wu = 0.66 kip/ft, Mu = 51.6 kip-ft, W12×14 at D/C 0.79, column Pu = 16.5 kips at D/C 0.06 (flagged: too low?), two bolts at each beam end.',
        },
      },
      { say: 'Numbers done, each with its unit and its source. Next lesson we check them as a stranger would, and improve what we find.' },
    ],
    recap: [
      'Try every ASCE 7 combination; on a roof, Lr and S take turns at 1.6. Here 1.2D + 1.6S = 66 psf leads.',
      'Beam: Mu = 51.6 kip-ft needs Zx ≥ 13.8 in³; a W12×14 gives φMn = 65.3 kip-ft, D/C 0.79.',
      'Column and connection: compute Pu and Vu, check them, and flag any ratio that looks too low or too high.',
      'Inputs at the top, results below, units everywhere: a spreadsheet anyone can follow.',
    ],
    words: [
      { term: 'governing combination', means: 'The load combination that gives the largest demand on a member.' },
      { term: 'roof live load (Lr)', means: 'The load from workers, equipment and repairs on a roof.' },
      { term: 'end reaction', means: 'The force a beam puts on its support; for a uniform load, wL ÷ 2.' },
      { term: 'summary table', means: 'A table of each member, its size and its D/C ratio.' },
      { term: 'flag', means: 'A written note on a number that looks wrong and needs checking.' },
    ],
    homework: {
      deed: 'Run the beam, column and bolt numbers for your own structure',
      how: 'In a spreadsheet, enter your design basis as inputs. Compute each load combination, wu, Mu and the required Zx; pick the lightest W shape from the free AISC shapes database. Compute Pu for a column and check a trial shape, and the bolts at a beam end. End with a summary table of D/C ratios, and flag anything that looks odd.',
      link: 'https://www.aisc.org/publications/steel-construction-manual-resources/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce305-15',
    title: 'Project: check it, find what is missing, improve it',
    minutes: 14,
    goals: [
      'Check your own calculation with a written checklist',
      'Find a missing load or a wrong assumption and fix it',
      'Compare your design with what was built and explain the difference',
    ],
    steps: [
      {
        say: 'Today you check your own work as if a stranger had done it. Every firm has a checker. On this project, the checker is you, and then a friend.',
        board: {
          title: 'The Checker’s List',
          lines: [
            'Units on every line? kip-ft vs kip-in? psf vs kips?',
            'Every combination tried, including 0.9D + W?',
            'Strength, bracing, shear and deflection all checked?',
            'Supports modeled as they are built?',
            'Every flag answered?',
          ],
        },
      },
      { say: 'The worked canopy goes first, so you can see the method. Then you run the same list down your own sheet.' },
      { say: 'Check with a fresh eye, a day later if you can. Read each line aloud. Put a tick by what is right and a circle round what is not.' },
      {
        say: 'Start with what we skipped: deflection. Under snow, service load 0.30 kip/ft, the W12×14 sags about 1.03 inches. The roof limit is L/240.',
        board: {
          title: 'Deflection: W12×14, 25 ft, snow 0.30 kip/ft',
          lines: [
            'w = 30 psf × 10 ft = 0.30 kip/ft = 0.025 kip/in',
            'Δ = 5 × 0.025 × 300⁴ ÷ (384 × 29,000 × 88.6)',
            'Δ = 1.03 in',
            'L/240 = 300 ÷ 240 = 1.25 in   ✓',
          ],
        },
      },
      {
        solve: {
          title: 'Deflection of the canopy beam',
          prompt: 'Check the same beam under roof live load instead: `Lr = 20 psf` on a `10 ft` spacing, span `25 ft`, `Ix = 88.6 in⁴`, `E = 29,000 ksi`. Find `Δ = 5wL⁴ ÷ (384EI)` in inches.',
          answer: 0.68,
          tolerance: 0.02,
          unit: 'in',
          hints: [
            'w = 20 × 10 = 200 lb/ft = 0.2 kip/ft = 0.0167 kip/in. L = 300 in.',
            'It is two-thirds of the snow case, since 20 is two-thirds of 30.',
          ],
          solution: 'w = 0.0167 kip/in, L = 300 in. Δ = 5 × 0.0167 × 8.1 × 10⁹ ÷ (384 × 29,000 × 88.6) = 0.68 in, under the 1.25 in limit.',
          after: '0.68 inch. Snow governs the stiffness too, and the beam passes both.',
        },
      },
      { say: 'Now the flag: the column at a ratio of 0.06. Look at the structure again. A canopy column stands alone, nothing bracing its top. It is a flagpole.' },
      {
        say: 'A flagpole column has K = 2.0, not 1.0, and wind on the roof pushes it sideways, bending it at its base. Both were missing from Lesson 14.',
        board: {
          title: 'The flag answered: a cantilever column',
          lines: [
            'Free top, fixed base: K = 2.0',
            'KL/r = 2.0 × 144 ÷ 2.02 = 143  (over 113)',
            'Fe = 14.1 ksi;  Fcr = 0.877 × 14.1 = 12.3 ksi',
            'φPn = 0.90 × 12.3 × 9.13 = 101 kips',
            'Plus wind moment at the base: check combined (AISC H1)',
          ],
        },
      },
      {
        solve: {
          title: 'The column as a flagpole',
          prompt: 'A cantilever column (`K = 2.0`) is `10 ft` tall, with `Ag = 9.13 in²` and `ry = 2.02 in`. Find `KL/r`, then `Fe = π²E ÷ (KL/r)²` with `E = 29,000`, then (KL/r is over 113) `Fcr = 0.877 Fe`, then `φPn = 0.90 Fcr Ag`, in kips.',
          answer: 146,
          tolerance: 2,
          unit: 'kips',
          hints: [
            'KL/r = 2.0 × 120 ÷ 2.02 = 118.8. Fe = π² × 29,000 ÷ 118.8² = 20.3 ksi.',
            'Fcr = 0.877 × 20.3 = 17.8 ksi. φPn = 0.90 × 17.8 × 9.13.',
          ],
          solution: 'KL/r = 240 ÷ 2.02 = 118.8. Fe = 286,220 ÷ 14,114 = 20.3 ksi. Fcr = 0.877 × 20.3 = 17.8 ksi. φPn = 0.90 × 17.8 × 9.13 = 146 kips.',
          after: 'About 146 kips for the shorter column. Free at the top costs a lot: the same shape braced at both ends would carry far more.',
        },
      },
      { say: 'The axial ratio is still small, but the wind moment at the base is the real design case. That is beyond this course: list it as a limit of your study.' },
      {
        check: {
          ask: 'Your check finds a missing load. What goes in the package?',
          replies: ['Nothing; fix it quietly', 'The correction, what changed, and why, so a reader sees the reasoning', 'Only the final numbers', 'A note blaming the code'],
          right: 1,
          why: 'A revision log is honest and useful. Real packages show what changed and why. An interviewer will be more impressed by a mistake you caught than by numbers with no story.',
        },
      },
      { say: 'Next, uplift, from Lesson 5. With D of 15 and wind uplift of 25 psf, 0.9D + 1.0W is 11.5 psf up, and the beam bends the other way.' },
      {
        check: {
          ask: 'Under 0.9D + W the canopy beam bends upward. Which flange is now in compression?',
          replies: ['The top flange, as always', 'The bottom flange, which the deck does not brace', 'Neither flange', 'Both equally'],
          right: 1,
          why: 'Upward bending puts the bottom flange in compression. The deck braces only the top, so the bottom can buckle sideways at a low moment unless it is braced.',
        },
      },
      { say: 'The fix is often cheap: a few small braces from the roof framing to the bottom flange. Write it as an improvement, noting you did not size them.' },
      { pause: 'Any questions so far? Next, we test one of our assumptions about bolts with the machine.' },
      { say: 'Come to the testing machine. Nadia has a lap joint: two plates and a single 3/4-inch A325 bolt in single shear, threads in the shear plane.' },
      {
        lab: {
          title: 'Breaking a bolted joint',
          at: 1,
          intro: 'We pull the plates apart until the bolt shears. Our design used φRn = 17.9 kips. Let us see what the bolt really holds.',
          steps: [
            {
              do: 'Predict the nominal strength',
              ask: 'Rn = Fnv × Ab = 54 ksi × 0.442 in². What is the nominal shear strength?',
              replies: ['23.9 kips', '17.9 kips', '54 kips'],
              right: 0,
              why: 'Rn = 54 × 0.442 = 23.9 kips. The 17.9 is φRn, after the 0.75. The nominal strength is the least a sound bolt is expected to hold; real bolts usually beat it.',
            },
            { do: 'Pull until the bolt breaks', see: 'The load climbs, the plates slip a little as the bolt bears in its holes, and at about 30 kips the bolt shears with a bang. The two halves show a clean, flat cut across the threads.' },
            {
              do: 'Compare with the design value',
              ask: 'It broke at 30 kips. How many times the design value of 17.9 is that?',
              replies: ['About 1.7 times', 'About 3 times', 'Exactly the same'],
              right: 0,
              why: '30 ÷ 17.9 = 1.68. That margin, from φ and from real bolts beating their nominal strength, is the safety the code keeps, not spare capacity to spend.',
            },
            { do: 'Look at the plates’ holes', see: 'The holes are slightly egg-shaped where the bolt bore on them. With thin plates or a bolt near an edge, the plate could tear first. That is why bearing and edge distance are checked too.' },
          ],
          record: 'In your own words: what did the test show about the bolt’s design value, and what else in a connection must be checked?',
          after: 'The design value held with margin, and the plates showed you the next check. Your package should list bearing as a check not done.',
        },
      },
      {
        say: 'Finally, compare with what was built. If the real beam is bigger than yours, list the honest reasons it might be. Here are the usual ones.',
        board: {
          title: 'Mine vs. built: honest reasons',
          lines: [
            'Drifted snow against a taller wall',
            'Ponding: water collecting on a flat roof',
            'Wind uplift, bottom flange unbraced',
            'A stiffer limit for a glass or sign fascia',
            'One size used throughout, for simpler fabrication',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain what your own check found and how you changed your design or your list of limits.',
          look: ['checked', 'missing', 'changed', 'limit', 'because'],
          model: 'I checked deflection, which passed. I found the column had been treated as braced when it is a cantilever, so I changed K to 2.0 and noted that the wind moment at its base is beyond my study. I added uplift and bolt bearing to the list of limits.',
        },
      },
      { say: 'Checked, corrected and honest about its limits. That is what makes a calculation trustworthy, whether it is yours or a senior engineer’s.' },
    ],
    recap: [
      'Check with a written list: units, every combination, every limit state, supports as built, every flag.',
      'The canopy beam passes deflection: 1.03 in under snow against L/240 = 1.25 in.',
      'A free-standing canopy column is a flagpole: K = 2.0, and wind bends it at its base.',
      'Record what changed and why, and list honestly what your study did not check.',
    ],
    words: [
      { term: 'checker', means: 'An engineer who reviews a design independently of the one who made it.' },
      { term: 'cantilever column', means: 'A column fixed at its base and free at its top, like a flagpole.' },
      { term: 'ponding', means: 'Water collecting on a flat roof, adding load as the roof sags.' },
      { term: 'snow drift', means: 'Snow piled deeper against a wall or a step in the roof.' },
      { term: 'revision log', means: 'A record of what changed in a design, when and why.' },
      { term: 'bearing', means: 'A bolt pressing on the side of its hole; a separate connection check.' },
    ],
    homework: {
      deed: 'Check your calculation with the list, then have a friend check it',
      how: 'Go through your spreadsheet with the checker’s list and mark each line. Add the deflection check, try 0.9D + W, and decide the column’s real K. Then hand a printout to a classmate or friend and ask them to find one thing they cannot follow. Fix what you find, and write a short revision log and a list of what your study did not check.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce305-16',
    title: 'Project: finish the package and show your work',
    minutes: 13,
    goals: [
      'Assemble a short, clear calculation package with a summary',
      'Describe the project on a résumé and in an interview',
      'Plan the next steps toward the FE exam and a structural career',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the package, and you learn to tell someone about it in a way that makes them want to hire you.',
        board: {
          title: 'The Calculation Package',
          lines: [
            '1. Cover: title, your name, date, “not for construction”',
            '2. Design basis (Lesson 13)',
            '3. Summary table: each member, size, D/C',
            '4. Calculations, in order, units on every line',
            '5. Revision log and limits of the study',
          ],
        },
      },
      { say: 'The summary table goes near the front. A busy reader, a senior engineer or an interviewer, reads it first, and the math only if it raises a doubt.' },
      {
        say: 'Our canopy’s summary. Each line names what governs. A reader sees at a glance what passed and what the study left open.',
        board: {
          title: 'Summary: steel walkway canopy (student study)',
          lines: [
            'Beam W12×14: bending D/C 0.79; deflection 1.03 / 1.25 in',
            'Column W8×31 (K = 2.0): axial D/C 0.16; wind moment not checked',
            'Connection: 2 × 3/4-in A325; shear D/C 0.23',
            'Uplift: bottom-flange bracing needed (not sized)',
          ],
        },
      },
      { say: 'Make the open items as easy to see as the passes. An honest “not checked” is worth more than one that is hidden.' },
      {
        solve: {
          title: 'The column’s ratio, corrected',
          prompt: 'The canopy column carries `Pu = 16.5 kips`. As a cantilever its design strength is `φPn = 101 kips`. What is the corrected D/C ratio?',
          answer: 0.163,
          tolerance: 0.003,
          accept: ['0.16'],
          hints: [
            'D/C = Pu ÷ φPn.',
            '16.5 ÷ 101.',
          ],
          solution: 'D/C = 16.5 ÷ 101 = 0.163. Higher than the 0.06 before the correction, and still low, because the real design case is the wind moment at the base.',
          after: 'About 0.16. Write it in the summary with the note about the wind moment.',
        },
      },
      {
        check: {
          ask: 'Where should “Student study — not for construction” appear?',
          replies: ['Nowhere; it looks unprofessional', 'On the cover and on every page', 'Only in the last line', 'Only if someone asks'],
          right: 1,
          why: 'Only a licensed engineer may seal a design to be built. Marking every page keeps a page that gets separated from the rest from being mistaken for a real design.',
        },
      },
      { say: 'Make it a PDF: a cover, your sketch and photo, the design basis, the summary, the spreadsheet printed neatly and the revision log. Ten pages at most.' },
      { pause: 'Any questions on the package? Next, how to talk about it.' },
      {
        say: 'On a résumé, a project line says what you did, with what, and a number. Use the words an engineer would search for.',
        board: {
          title: 'On a résumé',
          lines: [
            'Steel canopy design check (independent project)',
            'Checked beam, column and bolted connections per',
            '  ASCE 7 and AISC 360 (LRFD); spreadsheet calcs',
            'Found a cantilever column modeled as braced;',
            '  corrected K and documented the change',
          ],
        },
      },
      { say: 'Keep every claim true. You checked a design as a study; you did not design something that was built. Say exactly that, and it is still impressive.' },
      { say: 'In an interview, tell it as a story: the situation, what you had to do, what you did, and the result. The mistake you caught is your best moment.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write a summary of 80 to 150 words for the front of your package or a portfolio: what you checked, the codes, the key results with numbers, one thing your check corrected, and what the study did not cover.',
          starter: 'I did a project on a canopy.',
          tests: [
            { name: 'Between 80 and 150 words', words: [80, 150] },
            { name: 'Names ASCE 7 or AISC', uses: 'ASCE 7|AISC', flags: 'i' },
            { name: 'Gives a D/C ratio or a strength', uses: 'D/C|kip', flags: 'i' },
            { name: 'Says what was corrected', uses: 'correct|found|changed|revis', flags: 'i' },
            { name: 'Says what was not covered', uses: 'not (check|cover|include|size)', flags: 'i' },
            { name: 'Says it is not for construction', uses: 'not for construction', flags: 'i' },
            { name: 'At least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Start with what and where: one bay of a steel walkway canopy near your home.',
            'Then the codes, the members you checked and their D/C ratios.',
            'Then what your own check corrected, and the limits: what you did not check, and that it is not for construction.',
          ],
          solution: 'This package checks one bay of a steel walkway canopy outside a public library, measured from the sidewalk by pacing and photo scaling. Loads follow ASCE 7 and members AISC 360 (LRFD). The W12×14 beam works at a bending D/C of 0.79 and sags 1.03 in under snow, within L/240. My own check found that I had treated the free-standing column as braced; as a cantilever (K = 2.0) its strength is 101 kips, a D/C of 0.16. The study did not check the wind moment at the column base, uplift bracing or bolt bearing. It is a student study, not for construction.',
          review: 'Look for the structure, the codes, results with numbers, an honest correction, the limits, and the not-for-construction line.',
          after: 'Clear, specific and honest. That paragraph can open your package and stand on a portfolio page.',
        },
      },
      {
        say: 'What next? In the U.S., most structural engineers pass the FE exam, work under a PE, then pass the PE exam. Some states then require the SE.',
        board: {
          title: 'The road from here',
          lines: [
            'FE Civil exam (NCEES): near or after graduation',
            'Engineer intern: about four years under a PE',
            'PE Civil (Structural) exam, then licensure by your state',
            'SE exam for major structures in some states',
            'Next courses: prestressed concrete, connections, seismic',
          ],
        },
      },
      {
        check: {
          ask: 'You want to practice as a structural engineer in the U.S. What usually comes first?',
          replies: ['The SE exam', 'The FE exam, then supervised experience, then the PE exam', 'Sealing your first building', 'Buying design software'],
          right: 1,
          why: 'The usual path is the FE exam, about four years of experience under a licensed engineer, then the PE exam. Rules vary by state, so check your state board.',
        },
      },
      { say: 'Join the student chapters of ASCE and AISC if your school has them. There is a student steel bridge contest, and both offer free student resources.' },
      { say: 'Ask for an internship at a structural firm or a contractor, and bring this package. Few students arrive with a real calculation, checked and fixed.' },
      {
        note: {
          prompt: 'Write your next three steps: one this month, one this year, and one in the next few years.',
          example: 'This month: finish the package and show it to a professor. This year: apply for a summer internship at a structural firm. In a few years: pass the FE exam and start toward the PE.',
        },
      },
      { say: 'Loads, strength, checks and honesty. You have used all four on something real. Go build things that nobody ever has to think about.' },
    ],
    recap: [
      'A package: cover, design basis, summary table, calculations with units, revision log and limits, every page marked not for construction.',
      'The summary table goes first: each member, its size, its D/C, and what was not checked.',
      'On a résumé, say what you did, with which codes and tools, and the problem you caught and fixed.',
      'The usual U.S. path: FE exam, supervised experience, PE exam, and in some states the SE.',
    ],
    words: [
      { term: 'FE exam', means: 'Fundamentals of Engineering exam, given by NCEES, the first step toward a license.' },
      { term: 'PE exam', means: 'Principles and Practice of Engineering exam, taken after supervised experience.' },
      { term: 'NCEES', means: 'The national council that writes the FE, PE and SE exams.' },
      { term: 'portfolio', means: 'A collection of your work, shown to employers.' },
      { term: 'STAR story', means: 'Situation, task, action, result: a way to tell a project in an interview.' },
    ],
    homework: {
      deed: 'Finish your calculation package as a PDF and show it to someone',
      how: 'Put your cover, sketch and photo, design basis, summary table, calculations and revision log into one PDF of ten pages or fewer, each page marked "Student study, not for construction." Add the project line to your résumé. Then show it to a teacher, mentor or engineer you know and ask for one piece of feedback. Write down what they said and your next step.',
      link: 'https://ncees.org/exams/fe-exam/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A beam carries D = 30 kips of dead load and L = 50 kips of live load. Which factored combination governs, and what is it?',
    replies: ['1.4D = 42 kips', '1.2D + 1.6L = 116 kips', '1.2D + 1.6L = 80 kips', 'D + L = 80 kips'],
    right: 1,
    why: '1.4D = 42. 1.2D + 1.6L = 36 + 80 = 116 kips, which is larger, so it governs. Service load D + L is only 80.',
  },
  {
    ask: 'Why is the strength reduction factor φ always less than 1 in LRFD?',
    replies: [
      'To cover uncertainty in the member’s real strength and how it fails',
      'To make the beam lighter',
      'Because loads are overestimated',
      'To cancel the load factors',
    ],
    right: 0,
    why: 'Real materials and workmanship vary, and some failures are sudden. φ builds in a margin by cutting the calculated strength.',
  },
  {
    ask: 'A #5 bar of Grade 60 steel (area 0.31 in²) is used in tension. What is its yield load, and its design strength with φ = 0.90?',
    replies: [
      '18.6 kips and 16.7 kips',
      '27.9 kips and 25.1 kips',
      '60 kips and 54 kips',
      '18.6 kips and 18.6 kips',
    ],
    right: 0,
    why: 'Yield load = 60 ksi × 0.31 in² = 18.6 kips. The design strength is 0.90 × 18.6 = 16.7 kips.',
  },
  {
    ask: 'A rectangular concrete beam has b = 12 in, As = 3.0 in², f′c = 4 ksi, fy = 60 ksi. What is the depth a of the stress block?',
    replies: ['1.5 in', '0.9 in', '4.4 in', '7.4 in'],
    right: 2,
    why: 'a = As fy ÷ (0.85 f′c b) = 180 ÷ (0.85 × 4 × 12) = 180 ÷ 40.8 = 4.4 in.',
  },
  {
    ask: 'Where do diagonal cracks appear in a loaded concrete beam, and what do the stirrups do about them?',
    replies: [
      'At midspan, and they carry the bending',
      'At the top, and they hold the concrete up',
      'Nowhere; stirrups are optional',
      'Near the supports, where shear is greatest; stirrups carry the shear across them',
    ],
    right: 3,
    why: 'Shear is greatest near the supports and makes slanting tension cracks. Stirrups cross them and carry that force.',
  },
  {
    ask: 'A beam of A992 steel (Fy = 50 ksi) must resist Mu = 90 kip-ft and is fully braced. What plastic section modulus Zx is required?',
    replies: ['12 in³', '60 in³', '24 in³', '30 in³'],
    right: 2,
    why: 'Zx = Mu × 12 ÷ (0.90 Fy) = 1,080 ÷ 45 = 24 in³. Remember to turn kip-ft into kip-in first.',
  },
  {
    ask: 'A pinned steel column has its unbraced length doubled, with everything else the same. By what factor does its Euler buckling load change?',
    replies: ['It is doubled', 'It is halved', 'It does not change', 'It falls to a quarter'],
    right: 3,
    why: 'Euler’s load is π²EI ÷ (KL)². Doubling L multiplies the denominator by four, so the load drops to a quarter.',
  },
  {
    ask: 'A steel column has KL/r = 60, Fcr = 38.4 ksi and Ag = 12.0 in². What is its design strength φPn, with φ = 0.90?',
    replies: ['415 kips', '540 kips', '461 kips', '345 kips'],
    right: 0,
    why: 'φPn = 0.90 × 38.4 × 12.0 = 414.7 kips. The 540 would be the yield strength with no buckling, and 461 would leave out φ.',
  },
  {
    ask: 'In the formula for a tied concrete column, why is Po multiplied by 0.80 and by φ = 0.65?',
    replies: [
      'To make it heavier',
      'To allow for accidental load eccentricity and for sudden compression failure',
      'To convert kips to pounds',
      'To account for the ties’ weight',
    ],
    right: 1,
    why: 'No column is perfectly centered, so the code takes 80% of pure axial strength. The φ of 0.65 reflects that a column fails suddenly, with little warning.',
  },
  {
    ask: 'A connection carries Pu = 60 kips, and each bolt has φRn = 17.9 kips in single shear. How many bolts are needed?',
    replies: ['3 bolts', '5 bolts', '4 bolts', '6 bolts'],
    right: 2,
    why: '60 ÷ 17.9 = 3.35, and you cannot use part of a bolt, so round up to 4. Rounding down would leave the joint short of load.',
  },
  {
    ask: 'Floor beams are 10 ft on center with D = 60 psf and L = 40 psf. What is the factored line load wu = 1.2D + 1.6L on one beam?',
    replies: ['0.96 kip/ft', '1.04 kip/ft', '136 kip/ft', '1.36 kip/ft'],
    right: 3,
    why: 'D = 0.60 kip/ft and L = 0.40 kip/ft on a 10-ft width. wu = 0.72 + 0.64 = 1.36 kip/ft. Writing 1,360 lb/ft as kips is the thousandfold slip.',
  },
  {
    ask: 'Why does the wind uplift check on a light roof use 0.9D + 1.0W instead of 1.2D?',
    replies: [
      'Dead load is heavier in wind',
      'Dead load resists uplift, so assuming a little less of it is the safe side',
      'Wind never acts with dead load',
      'It is only used for concrete',
    ],
    right: 1,
    why: 'When dead load holds the roof down, overestimating it is unsafe. The 0.9 factor assumes the roof is a bit lighter than drawn.',
  },
  {
    ask: 'A light concrete beam needs As = 0.5 in² for its moment, but As,min = 0.8 in². What do you provide?',
    replies: [
      'At least 0.8 in², because the minimum governs',
      '0.5 in², what the moment needs',
      '0.65 in², the average',
      'No steel at all',
    ],
    right: 0,
    why: 'Below the minimum, the steel could snap the moment the concrete cracks, with no warning. The minimum always governs when it is larger.',
  },
  {
    ask: 'Strength alone would allow stirrups at 12 in, and the maximum spacing d/2 is 9 in. What spacing do you use?',
    replies: ['12 in', '10.5 in', '9 in', '24 in'],
    right: 2,
    why: 'Both rules must be met, so the tighter one governs: 9 in. A wider spacing could let a diagonal crack pass between two stirrups.',
  },
  {
    ask: 'Which loads are used to check a steel beam’s deflection against L/360?',
    replies: [
      'Factored loads, 1.2D + 1.6L',
      'Only the dead load times 1.4',
      'Loads doubled for safety',
      'Service (unfactored) live load',
    ],
    right: 3,
    why: 'Deflection is about how the floor behaves in everyday use, so it uses service loads. Factored loads are for strength checks.',
  },
  {
    ask: 'A contractor’s RFI proposes a lighter W shape whose φMn is 124.5 kip-ft for a beam with Mu = 128 kip-ft. What is the right reply?',
    replies: [
      'Approve it, since it is within 3%',
      'Decline it in writing with the numbers, and offer a shape that works',
      'Approve it if the contractor is careful',
      'Do not reply; let them decide',
    ],
    right: 1,
    why: 'φMn must be at least Mu. The factors are already the margin, so a member that falls short is not accepted. A good reply also gives a way forward.',
  },
  {
    ask: 'Design software reports a beam’s demand-to-capacity ratio as 1.08. What does that mean?',
    replies: [
      'The beam has 8% to spare',
      'The beam is exactly right',
      'The beam is overloaded by about 8% and must be changed',
      'The software has failed',
    ],
    right: 2,
    why: 'D/C is demand over capacity. Above 1.00 means the demand exceeds the design strength: choose a bigger member, brace it, or reduce the load.',
  },
  {
    ask: 'For f′c = 4,000 psi, three consecutive strength tests read 4,200, 3,450 and 4,500 psi. Is the concrete accepted under ACI 318?',
    replies: [
      'No: one test is below 3,500 psi, so it is investigated',
      'Yes: the average is over 4,000 psi',
      'Yes: two of three tests passed',
      'No: every test must be over 4,000 psi',
    ],
    right: 0,
    why: 'The average, 4,050, passes, but no single test may fall more than 500 psi below f′c. 3,450 does, so the concrete is investigated, often by coring.',
  },
  {
    ask: 'A free-standing canopy column is fixed at its base with nothing bracing its top. What effective length factor K applies?',
    replies: ['0.65', '1.0', '0.5', '2.0'],
    right: 3,
    why: 'A column free at the top is a flagpole: K = 2.0. It buckles at a quarter of the load of the same column pinned at both ends.',
  },
  {
    ask: 'Why does a student’s design check of a real canopy carry “not for construction” on every page?',
    replies: [
      'To make the package look official',
      'Only a licensed engineer may seal a design to be built, and a loose page must not be mistaken for one',
      'Because the code forbids students from doing math',
      'So the canopy’s owner will pay for it',
    ],
    right: 1,
    why: 'A design for construction must be prepared or supervised and sealed by a licensed PE. Marking every page keeps a study from being used as a real design.',
  },
];
