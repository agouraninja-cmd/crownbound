// CE 305 — Concrete & Steel Design. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Four lessons and the final test; the shape is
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
];
