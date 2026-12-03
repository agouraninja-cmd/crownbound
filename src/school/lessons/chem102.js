// CHEM 102 — General Chemistry II. Professor Sigrid Lindqvist, the Crucible Room
// (the Hall of Natural Sciences). How fast reactions go, where they stop, acids and
// buffers, and the push behind a reaction — free energy and the battery. The second
// term of general chemistry as it is taught today. Its stations: 0 the demonstration
// table (effervescent tablets; the voltaic cell), 1 the fume hood (the cobalt
// equilibrium), 2 the balance table (Amara's pH meter and the buffer). It leans on
// CHEM 101 (moles, molarity, kelvin, ΔH) and leaves rate-law and free-energy depth
// to CHEM 303 and titration to CHEM 302. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem102-1',
    title: 'Reaction rates and how they are measured',
    minutes: 14,
    goals: [
      'Calculate a rate from a change in concentration over time',
      'Find a reaction’s order and rate constant from experiments',
      'Explain why heat, surface and a catalyst change a rate',
    ],
    steps: [
      {
        say: 'Welcome back. Goggles on. Last term was what reactions make. This term is how fast, and how far. Today: how fast.',
        board: {
          title: 'CHEM 102 · Lesson 1: Reaction rates',
          lines: [
            'Rate: how fast concentration changes',
            'Collisions: why heat and surface matter',
            'Rate laws: found by experiment',
            'Half-life: the clock of a first-order reaction',
          ],
        },
      },
      { say: 'Iron rusts over years. A match flares in a second. Both are reactions. In flavor work, speed decided whether a recipe was usable.' },
      {
        say: 'A rate is a change in concentration divided by the time it took. Concentration in molarity, time in seconds, so rate is in M/s.',
        board: {
          title: 'Rate',
          lines: [
            'rate = −Δ[A] ÷ Δt  (reactant: it falls, so the minus)',
            'A falls from 1.00 M to 0.80 M in 20 s',
            'rate = −(0.80 − 1.00) ÷ 20 = 0.010 M/s',
            '[ ] means molarity, moles per liter',
          ],
        },
      },
      { say: 'The minus sign is only there to keep the rate positive. A reactant is used up, so its change is negative. A product grows.' },
      {
        say: 'The equation matters. In 2 H₂O₂ → 2 H₂O + O₂, oxygen forms at half the speed peroxide goes, because one O₂ comes from two H₂O₂.',
        board: {
          title: 'Rate and the equation',
          lines: [
            '2 H₂O₂ → 2 H₂O + O₂',
            'peroxide falls 0.040 M/s  →  O₂ rises 0.020 M/s',
            'Divide each by its coefficient: they match',
          ],
        },
      },
      {
        check: {
          ask: 'In N₂ + 3 H₂ → 2 NH₃, hydrogen is used up at 0.030 M/s. How fast does ammonia form?',
          replies: ['0.020 M/s', '0.030 M/s', '0.045 M/s', '0.090 M/s'],
          right: 0,
          why: 'Three H₂ go for every two NH₃ made. So ammonia forms at 2/3 of the hydrogen rate: 0.030 × 2/3 = 0.020 M/s.',
        },
      },
      {
        say: 'Why do reactions take time at all? Molecules must collide. And a collision only works if it has enough energy and the right angle.',
        board: {
          title: 'Collision theory',
          lines: [
            '1. Particles must collide',
            '2. With at least the activation energy, Eₐ',
            '3. Pointing the right way',
            'Most collisions fail one of these tests',
          ],
        },
      },
      { say: 'Think of a hill between reactants and products. Eₐ is the height of the hill. Only collisions that climb it make product.' },
      { say: 'That explains the four levers. More concentration or more surface means more collisions. Heat means harder ones. A catalyst lowers the hill.' },
      {
        lab: {
          title: 'Fizz tablets and the clock',
          at: 0,
          intro: 'Come to the demonstration table. Amara has effervescent tablets, three cups and a stopwatch. We are timing the fizz.',
          steps: [
            {
              do: 'Drop a whole tablet in cold water',
              see: 'The cup is at about 8 °C. The tablet fizzes steadily, and it takes just over a minute to vanish. The bubbles are carbon dioxide.',
            },
            {
              do: 'Drop a whole tablet in warm water',
              see: 'Same size of tablet, same amount of water, about 40 °C. The fizzing is fierce and the tablet is gone in roughly a third of the time.',
            },
            {
              do: 'Explain the warm cup',
              ask: 'Why did warmth speed it up?',
              replies: ['Warm molecules collide more often, and more collisions clear the hill', 'Warm water holds more tablet', 'Heat lowers the activation energy'],
              right: 0,
              why: 'Heat does not lower the hill. It makes particles move faster, so they collide more and far more of the collisions have energy of at least Eₐ.',
            },
            {
              do: 'Crush a tablet into cold water',
              see: 'Back to the cold cup, but the tablet is a powder this time. It dissolves in a rush, faster than the whole tablet did in warm water.',
            },
            {
              do: 'Explain the powder',
              ask: 'Same mass, same cold water. Why did crushing speed it up?',
              replies: ['Crushing raises the temperature', 'More surface is exposed, so more collisions can happen at once', 'Crushing adds a catalyst'],
              right: 1,
              why: 'Only the surface of a solid can meet the water. Crush it and the same mass shows far more surface. Grain dust explosions work the same way.',
            },
          ],
          record: 'In your own words: which of the three cups was fastest, and what did each change do to the collisions?',
          after: 'Concentration, temperature, surface and catalysts. Those are the levers of every industrial plant and every kitchen.',
        },
      },
      {
        say: 'Now the math of how concentration controls speed. A rate law is an equation with a rate constant and the concentrations, each to a power.',
        board: {
          title: 'Rate law',
          lines: [
            'rate = k [A]ᵐ [B]ⁿ',
            'm and n are the orders; k is the rate constant',
            'Orders come from experiment, NOT from the coefficients',
            'Double [A]: rate ×1 → zero order, ×2 → first, ×4 → second',
          ],
        },
      },
      { say: 'The method is called initial rates. Run the reaction several times, change one concentration at a time, and see what happens to the rate.' },
      {
        check: {
          ask: 'With B held steady, doubling [A] makes the rate go up eight times. What is the order in A?',
          replies: ['Second order', 'Third order', 'First order', 'Zero order'],
          right: 1,
          why: 'Rate ∝ [A]ᵐ, so 2ᵐ = 8 and m = 3. Rare, but it happens. Compare the factors: ×2 is first order, ×4 second, ×8 third.',
        },
      },
      {
        solve: {
          title: 'Find the rate constant',
          prompt: 'A + B → products, run three times. Run 1: [A] = 0.10 M, [B] = 0.10 M, rate 0.0020 M/s. Run 2: [A] = 0.20 M, [B] = 0.10 M, rate 0.0040. Run 3: [A] = 0.10 M, [B] = 0.20 M, rate 0.0080. Find k in `rate = k[A]ᵐ[B]ⁿ`, in M⁻²s⁻¹.',
          answer: 2.0,
          tolerance: 0.05,
          unit: 'M⁻²s⁻¹',
          hints: [
            'Run 1 to run 2: only [A] doubled, and the rate doubled. Run 1 to run 3: only [B] doubled. By how much did the rate grow?',
            'Rate ×4 for [B] ×2, so n = 2, and m = 1. Put run 1 in: 0.0020 = k × 0.10 × (0.10)².',
          ],
          solution: 'Run 2: [A] ×2, rate ×2, so m = 1. Run 3: [B] ×2, rate ×4, so n = 2. Rate = k[A][B]². Run 1: k = 0.0020 ÷ (0.10 × 0.010) = 2.0 M⁻²s⁻¹. Check with run 3: 2.0 × 0.10 × 0.040 = 0.0080. ✓',
          after: 'Total order 3, and the units of k tell you so. Always check k against a second run.',
        },
      },
      {
        say: 'First-order reactions have a neat property: a half-life. The time for half of what is left to go does not depend on how much you started with.',
        board: {
          title: 'Half-life, first order',
          lines: [
            't½ = 0.693 ÷ k',
            'Every t½, half of what remains is gone',
            'Ibuprofen in the body: t½ about 2 hours',
            '80 mg → 40 → 20 → 10 after three half-lives',
          ],
        },
      },
      {
        check: {
          ask: 'A drug is cleared by a first-order process with a half-life of 6 hours. You take 80 mg. How much is left after 18 hours?',
          replies: ['40 mg', '10 mg', '20 mg', '0 mg'],
          right: 1,
          why: '18 hours is three half-lives: 80 → 40 → 20 → 10 mg. It never quite reaches zero. That is why doctors space doses by half-life.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does crushing a solid speed up a reaction, but a catalyst speeds it up in a different way?',
          look: ['surface', 'collisions', 'activation energy', 'catalyst'],
          model: 'Crushing exposes more surface, so more collisions can happen at once. A catalyst gives the reaction an easier path with a lower activation energy, so more collisions are energetic enough. The catalyst is not used up.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: reactions that go partway and stop, and why that is not the end of the story.' },
    ],
    recap: [
      'A rate is a change in concentration per second. Divide by the coefficient to compare reactants and products.',
      'A reaction needs collisions with at least the activation energy. Heat, concentration, surface and catalysts all change the rate.',
      'Orders and k come from experiments (initial rates), not from the equation’s coefficients.',
      'A first-order reaction has a constant half-life: t½ = 0.693 ÷ k.',
    ],
    words: [
      { term: 'reaction rate', means: 'how fast a reactant is used up or a product forms: change in concentration per unit time' },
      { term: 'activation energy', means: 'the minimum energy a collision needs to turn reactants into products (Eₐ)' },
      { term: 'catalyst', means: 'a substance that speeds a reaction by giving it an easier path, and is not used up' },
      { term: 'rate law', means: 'the equation that gives the rate from the concentrations: rate = k[A]ᵐ[B]ⁿ' },
      { term: 'order', means: 'the power of one concentration in the rate law; found by experiment' },
      { term: 'rate constant', means: 'the k in a rate law; it changes with temperature but not with concentration' },
      { term: 'half-life', means: 'the time for half of a reactant to be used up; for first order, 0.693 ÷ k' },
    ],
    homework: {
      deed: 'Race an effervescent tablet in three cups',
      how: 'Use a fizz tablet (a vitamin C or Alka-Seltzer type), three identical cups of 200 mL, and a phone stopwatch. Time a whole tablet in cold water from the fridge, a whole one in warm tap water (no hotter than the tap), and a crushed one in cold water. Write the three times and which factor mattered most. Put on safety glasses, and do not swallow the fizz water.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem102-2',
    title: 'Chemical equilibrium and Le Chatelier’s principle',
    minutes: 14,
    goals: [
      'Write an equilibrium expression and calculate K from data',
      'Use Q and K to say which way a reaction will go',
      'Predict how a system shifts when it is disturbed',
    ],
    steps: [
      {
        say: 'Last time was speed. Now the finish line. Many reactions do not run to the end. They settle at a balance, and that balance is the topic today.',
        board: {
          title: 'CHEM 102 · Lesson 2: Equilibrium',
          lines: [
            'Dynamic equilibrium: two rates, equal',
            'K: the number that says where it settles',
            'Q: a check on where it is now',
            "Le Chatelier: how it answers a push",
          ],
        },
      },
      { say: 'Open a soda: carbon dioxide leaves the liquid. Capped, the gas above and the gas in the drink trade places forever, with no net change.' },
      {
        say: 'That is dynamic equilibrium. The forward reaction and the reverse reaction go on at the same rate. Nothing looks different, but nothing is stopped.',
        board: {
          title: 'Equilibrium',
          lines: [
            'N₂ + 3 H₂ ⇌ 2 NH₃   (the double arrow)',
            'At equilibrium: rate forward = rate reverse',
            'Concentrations are constant, not equal',
            'Reached from either side',
          ],
        },
      },
      {
        say: 'We describe the balance with K: products over reactants, each raised to its coefficient. Pure solids and pure liquids are left out.',
        board: {
          title: 'The equilibrium constant',
          lines: [
            'aA + bB ⇌ cC + dD',
            'K = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ)',
            'N₂ + 3 H₂ ⇌ 2 NH₃:  K = [NH₃]² ÷ ([N₂][H₂]³)',
            'K changes with temperature only',
          ],
        },
      },
      { say: 'Big K, much greater than 1, means the balance sits toward products. Tiny K means toward reactants. K says nothing about speed.' },
      {
        check: {
          ask: 'For N₂ + O₂ ⇌ 2 NO at room temperature, K is about 10⁻³¹. What does that say about the air in this room?',
          replies: ['Almost none of it exists as NO at equilibrium', 'It is mostly NO', 'The reaction is very fast', 'Half is NO and half is N₂ and O₂'],
          right: 0,
          why: 'A tiny K puts the balance far toward reactants. N₂ and O₂ sit side by side in air, and almost no NO forms. Only lightning or an engine makes it.',
        },
      },
      {
        solve: {
          title: 'Calculate K',
          prompt: 'In a flask at equilibrium, [N₂] = 0.50 M, [H₂] = 0.20 M and [NH₃] = 0.040 M for `N₂ + 3 H₂ ⇌ 2 NH₃`. What is K?',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'Write K first: [NH₃]² ÷ ([N₂][H₂]³). Remember the cube for hydrogen, and the square for ammonia.',
            '0.040² = 0.0016, and 0.50 × 0.20³ = 0.50 × 0.0080 = 0.0040. Now divide.',
          ],
          solution: 'K = [NH₃]² ÷ ([N₂][H₂]³) = (0.040)² ÷ (0.50 × 0.20³) = 0.0016 ÷ 0.0040 = 0.40. K has no unit in this course; the concentrations are written as numbers.',
          after: 'K is under 1, so at equilibrium these reactants outweigh the product.',
        },
      },
      {
        say: 'You can also ask whether a mixture is at equilibrium yet. Plug its concentrations into the same expression. That number is Q, the reaction quotient.',
        board: {
          title: 'Q versus K',
          lines: [
            'Q < K: too many reactants, shifts toward products',
            'Q = K: at equilibrium, no net change',
            'Q > K: too many products, shifts toward reactants',
            'Q uses the same formula as K, any concentrations',
          ],
        },
      },
      {
        check: {
          ask: 'K = 0.40. A mixture has Q = 2.0. Which way does the reaction go?',
          replies: ['Toward the products', 'Toward the reactants', 'It does not move', 'It runs until K becomes 2.0'],
          right: 1,
          why: 'Q > K means there are too many products for this temperature. The reverse reaction wins until Q falls to 0.40. K itself never moves; only a temperature change moves it.',
        },
      },
      {
        say: 'In 1884 Le Chatelier gave a rule of thumb. Push on a system at equilibrium and it shifts to partly undo the push.',
        board: {
          title: "Le Chatelier's principle",
          lines: [
            'Add reactant or remove product → shifts toward products',
            'Add product or remove reactant → shifts toward reactants',
            'More pressure → toward fewer moles of gas',
            'Heat → toward the endothermic direction',
            'A catalyst changes speed, never the balance',
          ],
        },
      },
      { say: 'Heat counts as a reactant in an endothermic reaction, and as a product in an exothermic one. Add heat and it shifts to use it up.' },
      {
        lab: {
          title: 'Pink and blue cobalt',
          at: 1,
          intro: 'Come to the fume hood. Tobias has a cobalt chloride equilibrium in test tubes. Concentrated acid is involved, so sash down, gloves on.',
          steps: [
            {
              do: 'Look at the starting tube',
              see: 'A pink solution. Pink is the hydrated cobalt ion. Its partner is the blue [CoCl₄]²⁻: [Co(H₂O)₆]²⁺ + 4 Cl⁻ ⇌ [CoCl₄]²⁻ + 6 H₂O.',
            },
            {
              do: 'Add concentrated HCl a drop at a time',
              ask: 'The solution turns purple, then blue. Why?',
              replies: ['The added chloride pushes the balance toward the blue complex', 'The acid destroys the cobalt', 'The acid cools the tube'],
              right: 0,
              why: 'Chloride is a reactant in the forward step. Adding it drops Q below K, so the reaction shifts right and makes more of the blue complex.',
            },
            {
              do: 'Add water drop by drop',
              see: 'The blue fades through purple and back to pink. Extra water dilutes the chloride, and water is a product here, so the balance shifts left.',
            },
            {
              do: 'Heat a purple tube in a hot-water bath',
              see: 'The tube turns blue as it warms.',
            },
            {
              do: 'Cool the same tube in ice',
              ask: 'Heating made it blue, cooling made it pink. Is the blue-forming direction exothermic or endothermic?',
              replies: ['Exothermic', 'Endothermic', 'It has no heat effect'],
              right: 1,
              why: 'Heat pushed the balance toward blue, so heat is acting as a reactant of the forward step. That makes the forward reaction endothermic.',
            },
          ],
          record: 'In your own words: name three ways you pushed this equilibrium, and which way it moved each time.',
          after: 'Cobalt chloride paper does the same with air: pink when damp, blue when dry. Old weather toys and humidity cards used it.',
        },
      },
      {
        say: 'This is why the Haber process, which makes ammonia for fertilizer, runs at very high pressure. Four moles of gas become two, so pressure favors NH₃.',
      },
      { say: 'The reaction is exothermic, so cold would favor ammonia too. But cold is too slow, so plants use heat and an iron catalyst as a compromise.' },
      { say: 'Often you know where you start, not where you finish. So track what changes: initial amounts, the change x, and the amounts at equilibrium.' },
      {
        solve: {
          title: 'How much product at equilibrium',
          prompt: 'H₂ + I₂ ⇌ 2 HI. Start with 1.00 M H₂, 1.00 M I₂ and no HI. Assume K = 49. At equilibrium, [H₂] = [I₂] = 1.00 − x and [HI] = 2x. Find [HI] in M.',
          answer: 1.56,
          tolerance: 0.02,
          unit: 'M',
          hints: [
            'K = (2x)² ÷ (1.00 − x)² = 49. Both sides are perfect squares, so take the square root: 2x ÷ (1.00 − x) = 7.',
            '2x = 7 − 7x, so 9x = 7 and x = 0.778. Then [HI] = 2x.',
          ],
          solution: 'Take the square root of K = (2x)² ÷ (1 − x)² = 49: 2x ÷ (1 − x) = 7. So 2x = 7 − 7x, 9x = 7, x = 0.778 M. [HI] = 2x = 1.56 M, and [H₂] = [I₂] = 0.22 M.',
          after: 'That setup, initial, change, equilibrium, is the ICE table. It works for any K, though not every one is a perfect square.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a catalyst makes a reaction faster. So why does it not change K or the amount of product at equilibrium?',
          look: ['faster', 'forward', 'reverse', 'both', 'K'],
          model: 'A catalyst lowers the hill in both directions equally, so the forward and reverse rates both rise. The system reaches equilibrium sooner, but the balance point, and so K, stays the same.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we use equilibrium on something you swallowed this morning: acids, bases and the buffers in your blood.' },
    ],
    recap: [
      'At dynamic equilibrium the forward and reverse rates are equal; concentrations stay constant.',
      'K = products over reactants, each to its coefficient (solids and pure liquids left out). Only temperature changes K.',
      'Compare Q to K: Q < K goes forward, Q > K goes backward.',
      'A disturbed equilibrium shifts to partly undo the change. A catalyst speeds both ways and moves nothing.',
    ],
    words: [
      { term: 'dynamic equilibrium', means: 'a state in which forward and reverse reactions run at the same rate, so nothing changes overall' },
      { term: 'equilibrium constant', means: 'K: the ratio of products to reactants, each to the power of its coefficient, at equilibrium' },
      { term: 'reaction quotient', means: 'Q: the same expression as K, worked out for any mixture; compared with K it shows which way the reaction goes' },
      { term: "Le Chatelier's principle", means: 'a system at equilibrium that is disturbed shifts to partly undo the disturbance' },
      { term: 'ICE table', means: 'initial, change, equilibrium: a table for finding concentrations at equilibrium' },
      { term: 'Haber process', means: 'the industrial synthesis of ammonia from nitrogen and hydrogen, under high pressure with an iron catalyst' },
    ],
    homework: {
      deed: 'Shift an equilibrium with a simulation',
      how: 'Open the free PhET simulation Reversible Reactions. Set up a reaction, let it settle, then add reactant, remove some, and change the temperature. For each change write down which way it shifted. Then compute Q for one of your mixtures, using the concentration counts, and compare it with K.',
      link: 'https://phet.colorado.edu/en/simulations/reversible-reactions',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem102-3',
    title: 'Acids, bases and buffers',
    minutes: 14,
    goals: [
      'Calculate the pH of a strong base or a weak acid',
      'Say what makes a buffer and use the Henderson–Hasselbalch equation',
      'Explain why blood pH is held in a narrow range',
    ],
    steps: [
      {
        say: 'Lemon juice, soap, stomach acid, blood. Today you meet the chemistry of all four, and a number every chemist reads without thinking: pH.',
        board: {
          title: 'CHEM 102 · Lesson 3: Acids, bases, buffers',
          lines: [
            'Acids give H⁺; bases take it',
            'pH: a log scale of H₃O⁺',
            'Strong and weak: how far they ionize',
            'Buffers: the chemistry that holds pH steady',
          ],
        },
      },
      {
        say: 'An acid gives away a hydrogen ion, H⁺. A base takes one. In water, a free H⁺ latches onto a water molecule, so we write H₃O⁺.',
        board: {
          title: 'Brønsted–Lowry acids and bases',
          lines: [
            'Acid: donates H⁺.  Base: accepts H⁺',
            'HCl + H₂O → H₃O⁺ + Cl⁻',
            'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',
            'An acid and its leftover base: a conjugate pair',
          ],
        },
      },
      { say: 'Water does both. A tiny fraction of it splits into H₃O⁺ and OH⁻. Their product is always the same at 25 °C: 1.0 × 10⁻¹⁴.' },
      {
        say: 'So concentrations are tiny and span many powers of ten. pH is a way to say them in one small number.',
        board: {
          title: 'pH',
          lines: [
            'pH = −log [H₃O⁺]       pOH = −log [OH⁻]',
            'Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C',
            'pH + pOH = 14',
            'pH 7 neutral · below 7 acidic · above 7 basic',
          ],
        },
      },
      { say: 'Each pH unit is a factor of ten. Stomach acid at pH 2 has a thousand times more H₃O⁺ than black coffee at pH 5.' },
      {
        check: {
          ask: 'What is the pH of 0.0010 M HCl, a strong acid that ionizes completely?',
          replies: ['3.0', '11.0', '1.0', '0.0010'],
          right: 0,
          why: 'HCl gives one H₃O⁺ each, so [H₃O⁺] = 1.0 × 10⁻³ M and pH = −log(10⁻³) = 3.0. If you got 11 you used pOH.',
        },
      },
      { say: 'A strong acid or base ionizes completely: HCl, HNO₃, NaOH. A weak one only partly. In 0.10 M acetic acid, from vinegar, about 1% splits.' },
      { say: 'A strong base is as direct. In 0.010 M NaOH, [OH⁻] = 0.010 M, so pOH = 2.0 and pH = 14 − 2.0 = 12.0. Find pOH first, then subtract from 14.' },
      {
        say: 'For a weak acid, the equilibrium constant is called Ka. A small Ka means a weak acid.',
        board: {
          title: 'Weak acids',
          lines: [
            'HA + H₂O ⇌ H₃O⁺ + A⁻',
            'Ka = [H₃O⁺][A⁻] ÷ [HA]',
            'Acetic acid: Ka = 1.8 × 10⁻⁵, pKa = 4.74',
            'If x = [H₃O⁺], Ka ≈ x² ÷ (starting [HA])',
          ],
        },
      },
      {
        solve: {
          title: 'pH of vinegar acid',
          prompt: 'What is the pH of 0.10 M acetic acid? Ka = 1.8 × 10⁻⁵. Let x = [H₃O⁺] = [A⁻], and treat [HA] as still 0.10 M, since very little ionizes.',
          answer: 2.87,
          tolerance: 0.02,
          hints: [
            'Ka = x² ÷ 0.10 = 1.8 × 10⁻⁵. So x² = 1.8 × 10⁻⁶. Take the square root.',
            'x = 1.34 × 10⁻³ M. Now pH = −log x.',
          ],
          solution: 'x² = 1.8 × 10⁻⁵ × 0.10 = 1.8 × 10⁻⁶, so x = 1.34 × 10⁻³ M. pH = −log(1.34 × 10⁻³) = 2.87. Check: x is 1.3% of 0.10, so ignoring it in the denominator was fair.',
          after: 'A strong acid at the same 0.10 M would sit at pH 1.0. Weak means only partly ionized.',
        },
      },
      {
        say: 'Now a buffer. Mix a weak acid with its conjugate base, say acetic acid and acetate. Added acid meets the acetate. Added base meets the acetic acid.',
        board: {
          title: 'A buffer',
          lines: [
            'A weak acid HA plus its conjugate base A⁻',
            'Added H⁺ + A⁻ → HA (the base soaks it up)',
            'Added OH⁻ + HA → A⁻ + H₂O (the acid soaks it up)',
            'pH = pKa + log([A⁻] ÷ [HA])',
          ],
        },
      },
      { say: 'The last line is the Henderson–Hasselbalch equation. Equal acid and base gives pH = pKa. It buffers best within one unit of pKa.' },
      {
        lab: {
          title: 'The pH meter and the buffer',
          at: 2,
          intro: 'Come to the balance table. Amara has a pH meter, a salt solution, and an acetic acid and acetate buffer. We are adding acid to each.',
          steps: [
            {
              do: 'Calibrate the meter',
              see: 'Amara rinses the probe and sets it in the pH 4 standard, then the pH 7 standard. The meter gives a slope near its ideal, so it can be trusted.',
            },
            {
              do: 'Read a neutral salt solution',
              see: 'A 50 mL sodium chloride solution reads 7.0. (Plain distilled water drifts a little acidic in open air as it picks up carbon dioxide.)',
            },
            {
              do: 'Add 1.0 mL of 0.10 M HCl to the salt solution',
              ask: 'What does the meter read now? (Hint: 1.0 × 10⁻⁴ mol of acid in about 51 mL.)',
              replies: ['About 2.7', 'About 6.9', 'About 4.0', 'About 1.0'],
              right: 0,
              why: '1.0 × 10⁻⁴ mol ÷ 0.051 L = 0.0020 M H₃O⁺, so pH = 2.7. Nothing in salt water fights back, and the pH dropped by about four units.',
            },
            {
              do: 'Read the buffer',
              see: 'A 50 mL mix of 0.10 M acetic acid and 0.10 M sodium acetate. The meter settles at 4.74: equal acid and base, so pH = pKa.',
            },
            {
              do: 'Add the same 1.0 mL of acid to the buffer',
              ask: 'The buffer holds 5.0 × 10⁻³ mol each of HA and A⁻. What happens to its pH?',
              replies: ['It falls to about 2.7 too', 'It barely moves, to about 4.72', 'It rises above 7'],
              right: 1,
              why: 'The acetate soaks up the acid: A⁻ drops to 4.9 × 10⁻³ mol and HA rises to 5.1 × 10⁻³. pH = 4.74 + log(4.9 ÷ 5.1) = 4.72.',
            },
          ],
          record: 'In your own words: the same acid hit both liquids. Why did one pH crash and the other barely move?',
          after: 'A buffer is a reservoir of base and a reservoir of acid, side by side. Both wait for the push.',
        },
      },
      {
        solve: {
          title: 'The pH of a buffer',
          prompt: 'A buffer holds 0.20 M sodium acetate and 0.10 M acetic acid (pKa 4.74). Use `pH = pKa + log([A⁻] ÷ [HA])`. What is its pH?',
          answer: 5.04,
          tolerance: 0.02,
          hints: [
            'The base is A⁻, the acetate: 0.20 M. The acid is HA: 0.10 M. What is the ratio?',
            'log(0.20 ÷ 0.10) = log 2 = 0.30. Add it to 4.74.',
          ],
          solution: 'The ratio [A⁻] ÷ [HA] = 0.20 ÷ 0.10 = 2.0. log 2.0 = 0.301. pH = 4.74 + 0.30 = 5.04. More base than acid pushes the pH above pKa.',
          after: 'To aim a buffer at a pH, choose an acid whose pKa is within one unit of it, then tune the ratio.',
        },
      },
      {
        say: 'Your blood is a buffer. Carbonic acid and bicarbonate hold its pH near 7.4. Normal is 7.35 to 7.45, and a few tenths outside can be life-threatening.',
      },
      { say: 'Lungs breathe out CO₂ and the kidneys remove or keep bicarbonate. Both quietly shift that buffer, so the pH holds while you run or sleep.' },
      {
        check: {
          ask: 'A buffer has pH 5.0. Which acid is the best choice for it? Acetic acid has pKa 4.74. HCN has pKa 9.2.',
          replies: ['Acetic acid, with a pKa near 5', 'HCN, because its pKa is bigger', 'Either: pKa does not matter', 'Neither can buffer'],
          right: 0,
          why: 'A buffer works best within one unit of pKa, where acid and base are both plentiful. Acetic acid at pKa 4.74 fits pH 5.0. HCN would hold pH 9 and is a poison besides.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a buffer keep the pH steady when you add a little acid? Say what in the buffer takes the acid.',
          look: ['conjugate base', 'weak acid', 'neutralize', 'pH'],
          model: 'A buffer holds both a weak acid and its conjugate base. Added H⁺ reacts with the conjugate base and turns into weak acid, so free H⁺ barely rises. Added OH⁻ reacts with the weak acid. Both leave pH nearly unchanged.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we finish the term with the push behind reactions, and a battery that turns that push into current.' },
    ],
    recap: [
      'An acid donates H⁺ and a base accepts it. pH = −log[H₃O⁺], and pH + pOH = 14 at 25 °C.',
      'Strong acids ionize completely. For a weak acid, use Ka: [H₃O⁺] ≈ √(Ka × starting concentration).',
      'A buffer is a weak acid plus its conjugate base. pH = pKa + log([A⁻] ÷ [HA]).',
      'Blood is held at pH 7.35–7.45 by a carbonic acid and bicarbonate buffer.',
    ],
    words: [
      { term: 'pH', means: 'minus the log of the hydronium concentration: a scale where 7 is neutral at 25 °C' },
      { term: 'Brønsted–Lowry acid', means: 'a substance that donates a hydrogen ion; a base accepts one' },
      { term: 'conjugate pair', means: 'an acid and the base it becomes after giving up H⁺' },
      { term: 'Ka', means: 'the equilibrium constant of an acid’s ionization; small Ka means a weak acid' },
      { term: 'strong acid', means: 'an acid that ionizes completely in water, like HCl' },
      { term: 'buffer', means: 'a weak acid and its conjugate base together, which resists changes in pH' },
      { term: 'Henderson–Hasselbalch equation', means: 'pH = pKa + log([A⁻] ÷ [HA]): the pH of a buffer' },
    ],
    homework: {
      deed: 'Test the pH of five things in your kitchen',
      how: 'Buy pH test strips or a pH meter (cheap strips from a pool store are fine), or boil red cabbage and use its juice as an indicator. Test lemon juice, vinegar, tap water, baking soda in water and a mild dish soap. Write each pH and rank them. Then add a teaspoon of baking soda to the vinegar and watch what happens to the pH. Wear gloves, and never mix cleaning products.',
      link: 'https://phet.colorado.edu/en/simulations/ph-scale',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem102-4',
    title: 'Thermodynamics and electrochemistry',
    minutes: 14,
    goals: [
      'Use ΔG = ΔH − TΔS to say whether a change can happen',
      'Name the anode, cathode and electron flow of a cell',
      'Calculate a cell’s voltage from standard potentials',
    ],
    steps: [
      {
        say: 'Last lesson of the term. Two questions: why do things happen at all, and how do we harness a reaction to run a phone?',
        board: {
          title: 'CHEM 102 · Lesson 4: Energy and electrons',
          lines: [
            'Entropy: the pull toward disorder',
            'ΔG = ΔH − TΔS: does it go?',
            'Redox: moving electrons',
            'A cell: electrons forced to take the long way',
          ],
        },
      },
      { say: 'Ice melts on your hand, though melting takes in heat. The cold pack from CHEM 101 dissolved on its own while cooling. Energy alone is not the story.' },
      {
        say: 'The other push is entropy, S: the number of ways matter and energy can be spread out. Gas beats liquid beats solid. More freedom, more entropy.',
        board: {
          title: 'Free energy',
          lines: [
            'ΔG = ΔH − TΔS   (T in kelvin)',
            'ΔG < 0: spontaneous (it will go)',
            'ΔG > 0: not spontaneous as written',
            'ΔG = 0: at equilibrium',
            'Spontaneous does NOT mean fast',
          ],
        },
      },
      { say: 'Two pushes, one verdict. Gives off heat and frees things up: always goes. Neither: never. The rest depend on temperature.' },
      {
        check: {
          ask: 'Dissolving ammonium nitrate in water is endothermic, yet it happens on its own. What must be true?',
          replies: ['ΔS is positive, large enough to win', 'ΔS is negative', 'ΔG is positive', 'ΔH is negative after all'],
          right: 0,
          why: 'ΔH is positive, so only −TΔS can make ΔG negative. That needs ΔS > 0: the ions spread through the water, a gain in entropy.',
        },
      },
      {
        solve: {
          title: 'Does ice melt at 25 °C?',
          prompt: 'Melting ice has ΔH = +6010 J/mol and ΔS = +22.0 J/(mol·K). Find ΔG at 25 °C, in J/mol. Use `ΔG = ΔH − TΔS`, with T in kelvin.',
          answer: -549,
          tolerance: 5,
          unit: 'J/mol',
          hints: [
            'T = 25 + 273.15 = 298.15 K. Then TΔS = 298.15 × 22.0.',
            'TΔS = 6559 J/mol. ΔG = 6010 − 6559.',
          ],
          solution: 'T = 298.15 K. TΔS = 298.15 × 22.0 = 6559 J/mol. ΔG = 6010 − 6559 = −549 J/mol. Negative, so melting goes. At 0 °C (273 K), TΔS = 6010 and ΔG = 0: the melting point.',
          after: 'Set ΔG = 0 and you get T = ΔH ÷ ΔS, the temperature where a change flips. For ice that is 273 K.',
        },
      },
      { say: 'One link back to equilibrium: the more negative ΔG° is, the bigger K. The full story is in CHEM 303.' },
      {
        say: 'Now electrons. Oxidation is losing them. Reduction is gaining them. Zinc dropped into copper sulfate is the classic.',
        board: {
          title: 'Redox in a cell',
          lines: [
            'Zn → Zn²⁺ + 2 e⁻   oxidation, at the ANODE',
            'Cu²⁺ + 2 e⁻ → Cu   reduction, at the CATHODE',
            'Oxidation at the anode, reduction at the cathode',
            'Electrons flow anode → wire → cathode',
          ],
        },
      },
      { say: 'In one beaker, zinc hands electrons straight over. Split the halves into two beakers joined by a wire, and the electrons take the long way.' },
      { say: 'A salt bridge joins the beakers so ions can move and keep each side neutral. Without it the current stops after an instant.' },
      {
        lab: {
          title: 'A zinc and copper cell',
          at: 0,
          intro: 'Back to the demonstration table. A zinc strip, a copper strip, two beakers, a salt bridge and a voltmeter.',
          steps: [
            {
              do: 'Build the cell',
              see: 'Zinc strip in 1 M zinc sulfate, copper strip in 1 M copper sulfate, a paper salt bridge soaked in potassium nitrate between them. The meter jumps to about 1.1 V.',
            },
            {
              do: 'Check the electron flow',
              ask: 'Electrons run through the wire from the zinc strip to the copper strip. Which electrode is the anode?',
              replies: ['Copper', 'Zinc, where electrons are released', 'Neither: a cell has no anode'],
              right: 1,
              why: 'Zinc is oxidized, so it is the anode: it releases electrons that run through the wire to the copper cathode.',
            },
            {
              do: 'Lift out the salt bridge',
              see: 'The voltmeter drops to zero. With no path for ions, charge builds up on each side and the flow stops.',
            },
            {
              do: 'Put it back and leave it running',
              see: 'After a long run, the zinc strip is thinner. The copper strip is thicker, plated with fresh copper, and the blue of the copper sulfate has faded a little.',
            },
            {
              do: 'Work out what changed',
              ask: 'Which half-reaction thickened the copper strip?',
              replies: ['Zn → Zn²⁺ + 2 e⁻', 'Cu → Cu²⁺ + 2 e⁻', 'Cu²⁺ + 2 e⁻ → Cu'],
              right: 2,
              why: 'Copper ions pick up electrons and plate out as solid copper. The zinc, on the other side, lost mass as zinc ions.',
            },
          ],
          record: 'In your own words: trace one electron from the zinc strip to the copper strip, and say what the salt bridge does.',
          after: 'You have built a Daniell cell, from 1836. Stack the idea up, shrink it, and you have a battery.',
        },
      },
      {
        say: 'The voltage comes from how strongly each metal holds electrons. Chemists table each half-reaction against hydrogen, which is set to zero.',
        board: {
          title: 'Standard reduction potentials, E° (volts)',
          lines: [
            'Ag⁺ + e⁻ → Ag        +0.80',
            'Cu²⁺ + 2 e⁻ → Cu     +0.34',
            'Fe²⁺ + 2 e⁻ → Fe     −0.44',
            'Zn²⁺ + 2 e⁻ → Zn     −0.76',
            'E°cell = E°cathode − E°anode',
          ],
        },
      },
      {
        check: {
          ask: 'A cell pairs silver (E° +0.80 V) with zinc (E° −0.76 V). What is E°cell?',
          replies: ['0.04 V', '1.56 V', '−1.56 V', '0.80 V'],
          right: 1,
          why: 'Silver is the cathode and zinc the anode. E°cell = 0.80 − (−0.76) = 1.56 V. Subtract the anode, never add it blindly.',
        },
      },
      {
        solve: {
          title: 'The free energy of a cell',
          prompt: 'The zinc and copper cell has E°cell = 1.10 V and moves n = 2 electrons. Find ΔG° in kJ with `ΔG° = −n F E°`, F = 96,485 C/mol.',
          answer: -212,
          tolerance: 1,
          unit: 'kJ',
          hints: [
            'ΔG° = −2 × 96,485 × 1.10. The units come out in joules, since 1 V·C = 1 J.',
            '2 × 96,485 × 1.10 = 212,267 J. Convert to kilojoules, with the minus sign.',
          ],
          solution: 'ΔG° = −n F E° = −2 × 96,485 C/mol × 1.10 V = −212,267 J/mol ≈ −212 kJ/mol. Negative ΔG° and positive E° say the same thing: the cell works.',
          after: 'A positive voltage and a negative ΔG° are one fact told two ways.',
        },
      },
      {
        say: 'Real batteries are cells in a case. An alkaline cell uses zinc and manganese dioxide. A lithium-ion cell shuttles lithium ions between two electrodes.',
      },
      { say: 'Recharging forces the reaction backward with outside power. The same redox ideas explain rust: iron gives up electrons to oxygen and water.' },
      {
        check: {
          ask: 'A zinc block is bolted to a steel ship’s hull. Zinc is E° −0.76 V and iron is −0.44 V. Why does the zinc corrode instead of the hull?',
          replies: ['Zinc is more easily oxidized than iron', 'Zinc is heavier', 'Iron is more easily oxidized than zinc', 'Zinc blocks water from touching the hull'],
          right: 0,
          why: 'A more negative E° means a metal loses electrons more readily. Zinc becomes the anode and is eaten away, while iron is spared. It is called a sacrificial anode.',
        },
      },
      {
        note: {
          prompt: 'Write one real device or process that runs on redox (a battery, rust, bleach) and name what is oxidized and what is reduced.',
          example: 'A rusting nail: iron is oxidized (loses electrons) and oxygen is reduced (gains them), with water helping.',
        },
      },
      { pause: PAUSE },
      { say: 'That is General Chemistry II: how fast, how far, why it goes, and what a battery is. Next in this room: carbon, the chemistry of life.' },
    ],
    recap: [
      'ΔG = ΔH − TΔS. Negative ΔG means spontaneous, which says nothing about speed. Use kelvin.',
      'Oxidation (losing electrons) happens at the anode, reduction at the cathode. Electrons run from anode to cathode through the wire.',
      'E°cell = E°cathode − E°anode. ΔG° = −nFE°, so a positive voltage is a negative ΔG°.',
      'Batteries are cells; rust is a cell; a sacrificial anode of zinc protects steel.',
    ],
    words: [
      { term: 'entropy', means: 'S: a measure of how spread out matter and energy are; gases have more than liquids, liquids more than solids' },
      { term: 'free energy', means: 'ΔG = ΔH − TΔS: negative means a change can happen by itself' },
      { term: 'spontaneous', means: 'able to happen without outside help; it says nothing about how fast' },
      { term: 'oxidation', means: 'losing electrons' },
      { term: 'reduction', means: 'gaining electrons' },
      { term: 'galvanic cell', means: 'a cell in which a spontaneous redox reaction makes an electric current' },
      { term: 'standard potential', means: 'E°: the voltage of a half-reaction against hydrogen at standard conditions' },
      { term: 'salt bridge', means: 'a link that lets ions move between a cell’s two halves to keep each neutral' },
    ],
    homework: {
      deed: 'Build a lemon battery and measure it',
      how: 'Push a zinc-coated (galvanized) nail and a copper coin or wire into a lemon, apart from each other. Touch a multimeter’s probes to them and set it to DC volts: expect roughly 0.7 to 1 V. Then join two or three lemons in a row and see the voltage add. Write which metal is the anode and why. Do not eat the lemon.',
    },
  },
];

export const EXAM = [
  {
    ask: 'In 2 SO₂ + O₂ → 2 SO₃, oxygen is used up at 0.010 M/s. How fast does SO₃ form?',
    replies: ['0.005 M/s', '0.010 M/s', '0.020 M/s', '0.030 M/s'],
    right: 2,
    why: 'Two SO₃ form for each O₂ used, so SO₃ appears at twice the oxygen rate: 0.020 M/s.',
  },
  {
    ask: 'A rate law is rate = k[A]ᵐ[B]. Doubling [A] and tripling [B] together makes the rate 12 times larger. What is m?',
    replies: ['1', '2', '3', '4'],
    right: 1,
    why: 'Tripling [B] gives ×3 on its own. That leaves ×4 for doubling [A]: 2ᵐ = 4, so m = 2.',
  },
  {
    ask: 'A first-order reaction has a rate constant of 0.0231 per second. What is its half-life?',
    replies: ['30 s', '0.0231 s', '60 s', '15 s'],
    right: 0,
    why: 't½ = 0.693 ÷ k = 0.693 ÷ 0.0231 = 30 s.',
  },
  {
    ask: 'For 2 NO₂ ⇌ N₂O₄, a mixture has Q below K. What happens next?',
    replies: ['More NO₂ forms', 'It stays put', 'K rises until it equals Q', 'More N₂O₄ forms'],
    right: 3,
    why: 'Q < K means too little product for this temperature, so the forward reaction runs and N₂O₄ builds until Q reaches K.',
  },
  {
    ask: 'N₂ + 3 H₂ ⇌ 2 NH₃ is at equilibrium in a sealed cylinder. You squeeze the cylinder to half its volume. What happens?',
    replies: ['It shifts toward more NH₃', 'It shifts toward more N₂ and H₂', 'It does not shift', 'K doubles'],
    right: 0,
    why: 'More pressure favors the side with fewer gas moles. Four moles of reactant gas become two of product, so NH₃ is favored. K itself does not change.',
  },
  {
    ask: 'What is the pH of 0.020 M NaOH at 25 °C? NaOH is a strong base.',
    replies: ['1.70', '12.30', '2.00', '13.70'],
    right: 1,
    why: '[OH⁻] = 0.020 M, so pOH = −log(0.020) = 1.70, and pH = 14.00 − 1.70 = 12.30.',
  },
  {
    ask: 'Which mixture is a buffer?',
    replies: ['HCl and NaCl', 'NaOH and NaCl', 'Acetic acid and sodium acetate', 'HNO₃ and KNO₃'],
    right: 2,
    why: 'A buffer needs a weak acid and its conjugate base. Acetic acid and acetate are one. HCl and HNO₃ are strong acids, and their salts are not bases.',
  },
  {
    ask: 'A buffer has [A⁻] = [HA]. What is its pH?',
    replies: ['7.00', 'pKa − 1', 'pKa', '14 − pKa'],
    right: 2,
    why: 'log(1) = 0, so pH = pKa + 0 = pKa. This is where a buffer is strongest.',
  },
  {
    ask: 'A reaction has ΔH > 0 and ΔS > 0. When is it spontaneous?',
    replies: ['At every temperature', 'At no temperature', 'Only at low temperature', 'Only at high temperature'],
    right: 3,
    why: 'ΔG = ΔH − TΔS. With both positive, the −TΔS term only wins once T is large. That is why ice melts when it warms up.',
  },
  {
    ask: 'A cell pairs Cu²⁺/Cu (E° +0.34 V) and Fe²⁺/Fe (E° −0.44 V). Which metal is the anode, and what is E°cell?',
    replies: ['Cu, 0.78 V', 'Fe, 0.10 V', 'Cu, 0.10 V', 'Fe, 0.78 V'],
    right: 3,
    why: 'The more negative E° is the anode, and iron is oxidized. E°cell = 0.34 − (−0.44) = 0.78 V.',
  },
];
