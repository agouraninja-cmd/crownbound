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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem102-5',
    title: 'Practice: rates, orders and half-lives',
    minutes: 13,
    goals: [
      'Find an average rate from a table of concentrations',
      'Work out orders and k from runs, and check them',
      'Use the half-life and the log to time a first-order reaction',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Less new theory, more doing. Today you use rates, orders and half-lives on data, the way you would in a lab.',
        board: {
          title: 'CHEM 102 · Lesson 5: Rate practice',
          lines: [
            'Rate from a table of concentrations',
            'Orders from runs that change one thing',
            'First order: the half-life and the log',
            'Check: the units of k give the order',
          ],
        },
      },
      { say: 'In unit one you learned what a rate is. Now you get one from raw numbers. A good chemist trusts the table, not the equation.' },
      {
        say: 'A worked case. Between two readings, the average rate is the drop in concentration divided by the time between them.',
        board: {
          title: 'Rate from a table',
          lines: [
            'time (s):    0      40     80',
            '[A] (M):     0.80   0.50   0.31',
            '0 to 40 s:  (0.80 − 0.50) ÷ 40 = 0.0075 M/s',
            '40 to 80 s: (0.50 − 0.31) ÷ 40 = 0.0048 M/s',
            'The rate falls as A is used up',
          ],
        },
      },
      { say: 'The rate got smaller. That is normal. As A is used up there are fewer collisions, so a reaction has no single rate. It changes as it runs.' },
      {
        check: {
          ask: 'A is used up: 1.00 M at 0 s and 0.70 M at 30 s. What is the average rate over those 30 seconds?',
          replies: ['0.010 M/s', '0.030 M/s', '0.30 M/s', '0.0033 M/s'],
          right: 0,
          why: 'The drop is 0.30 M over 30 s, which is 0.010 M/s. Always divide the change by the time, and keep the rate positive for a reactant.',
        },
      },
      {
        say: 'Now orders. Compare two runs where only one concentration changed, and see what the rate did. Watch for the trap in run 3.',
        board: {
          title: 'Orders from runs',
          lines: [
            'Run 1: [A] 0.20  [B] 0.10  rate 3.0 × 10⁻³ M/s',
            'Run 2: [A] 0.40  [B] 0.10  rate 1.2 × 10⁻² M/s',
            'Run 3: [A] 0.20  [B] 0.30  rate 3.0 × 10⁻³ M/s',
            '1 to 2: A ×2, rate ×4, so m = 2',
            '1 to 3: B ×3, rate ×1, so n = 0',
          ],
        },
      },
      { say: 'B tripled and nothing happened, so B is zero order. It is in the flask but out of the rate law. The law is rate = k[A]².' },
      { say: 'Put run 1 in: k = 3.0 × 10⁻³ ÷ (0.20)² = 0.075. The units are M⁻¹s⁻¹, because M/s divided by M² leaves 1 ÷ (M·s).' },
      {
        solve: {
          title: 'Find k from three runs',
          prompt: 'Rate = k[X]ᵐ[Y]ⁿ. Run 1: [X] 0.10 M, [Y] 0.10 M, rate 4.0 × 10⁻⁴ M/s. Run 2: [X] 0.10, [Y] 0.30, rate 3.6 × 10⁻³. Run 3: [X] 0.20, [Y] 0.10, rate 8.0 × 10⁻⁴. Find k in M⁻²s⁻¹.',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'M⁻²s⁻¹',
          hints: [
            'Run 1 to run 2: only [Y] changed, by a factor of 3. By what factor did the rate change? Run 1 to run 3: only [X] doubled.',
            'Y ×3 gives rate ×9, so n = 2. X ×2 gives rate ×2, so m = 1. Now put run 1 into rate = k[X][Y]².',
          ],
          solution: 'Run 1 to 2: Y ×3, rate ×9, so n = 2. Run 1 to 3: X ×2, rate ×2, so m = 1. Rate = k[X][Y]². Run 1: k = 4.0 × 10⁻⁴ ÷ (0.10 × 0.010) = 0.40 M⁻²s⁻¹. Run 3 check: 0.40 × 0.20 × 0.010 = 8.0 × 10⁻⁴. ✓',
          after: 'Notice the last step in the solution. Testing k on a run you did not use is the best check there is.',
        },
      },
      { say: 'Come to the demonstration table. Tobias has set up a catalyst demo, and you will watch a rate change as a reaction runs.' },
      {
        lab: {
          title: 'Peroxide, yeast and a falling rate',
          at: 0,
          intro: 'Come to the demonstration table. Tobias has 3% hydrogen peroxide with dish soap in a tall cylinder, and a pinch of yeast.',
          steps: [
            {
              do: 'Pour the peroxide and soap into the cylinder',
              see: 'Almost nothing happens. A few bubbles creep up the glass. Peroxide does break down by itself, but so slowly that it keeps for months in the bottle.',
            },
            {
              do: 'Stir in a pinch of yeast',
              see: 'Within seconds a column of foam climbs the cylinder, and it feels a little warm. Yeast holds catalase, an enzyme that makes oxygen from peroxide. The soap catches the oxygen as foam.',
            },
            {
              do: 'Mark the foam height every 10 seconds',
              see: 'It rises 6 cm in the first interval, then 3 cm, then 1 cm. Soon it stops rising. The foam is a picture of how fast oxygen forms.',
            },
            {
              do: 'Explain the slowing foam',
              ask: 'Why does the foam rise more slowly as time goes on?',
              replies: ['The yeast is used up in the first minute', 'The peroxide is used up, so the rate falls with its concentration', 'The room is too cold for the reaction'],
              right: 1,
              why: 'Yeast is a catalyst, so it is not used up. What falls is the peroxide. The rate of a reaction falls as its reactant is used up, and a first-order one does so in step with the concentration.',
            },
            {
              do: 'Name what the yeast changed',
              ask: 'What did the catalyst change?',
              replies: ['The rate, by giving an easier path', 'How much oxygen the peroxide can make in the end', 'The equation of the reaction'],
              right: 0,
              why: 'A catalyst lowers the hill, so the reaction is faster. It changes neither the products nor the amount made. The same peroxide would give the same oxygen, just slowly.',
            },
          ],
          record: 'In your own words: how do you know the yeast sped up the reaction without being used up?',
          after: 'A rate that falls with the reactant is the heart of first-order kinetics. Now we put a clock and a log on it.',
        },
      },
      {
        say: 'For a first-order reaction with a whole number of half-lives, count them. For anything else, the log handles every number.',
        board: {
          title: 'First order, any time',
          lines: [
            'ln([A]ₜ ÷ [A]₀) = −k t',
            't½ = 0.693 ÷ k',
            'k = 0.0462 s⁻¹ gives t½ = 15 s',
            '0.800 → 0.400 → 0.200 → 0.100 M: three halvings',
            'Time = 3 × 15 s = 45 s',
          ],
        },
      },
      { say: 'An example with the log. k = 0.0100 per second, start 0.500 M, wait 120 s. The ln ratio is −0.0100 × 120 = −1.20, and e to that is 0.30.' },
      { say: 'So 0.500 × 0.30 leaves 0.15 M. One rule: k and t must use the same unit of time. A k per second needs seconds, never minutes.' },
      {
        solve: {
          title: 'Time a first-order reaction',
          prompt: 'A first-order reaction has k = 0.0462 s⁻¹. How long does it take for 0.800 M to fall to 0.100 M?',
          answer: 45,
          tolerance: 1,
          unit: 's',
          hints: [
            'Count the halvings: 0.800 to 0.400 to 0.200 to 0.100. How many is that?',
            'Each half-life is 0.693 ÷ 0.0462 = 15 s. Three halvings is 45 s. The log gives the same: ln 8 ÷ 0.0462.',
          ],
          solution: 'Three halvings. t½ = 0.693 ÷ 0.0462 = 15 s, so the time is 3 × 15 = 45 s. With the log: t = ln(0.800 ÷ 0.100) ÷ k = 2.079 ÷ 0.0462 = 45 s.',
          after: 'Two routes, one answer. That is how you know it is right.',
        },
      },
      {
        check: {
          ask: 'A rate law has k in s⁻¹. What is the overall order of the reaction?',
          replies: ['Zero order', 'First order', 'Second order', 'Third order'],
          right: 1,
          why: 'M/s = k × [A]¹ means k is M/s ÷ M = s⁻¹. Zero order has k in M/s, second order in M⁻¹s⁻¹, third order in M⁻²s⁻¹.',
        },
      },
      {
        check: {
          ask: 'A student reads 2 H₂ + O₂ → 2 H₂O and writes rate = k[H₂]²[O₂]. What is wrong?',
          replies: ['Orders come from experiments, not from coefficients', 'Nothing, the coefficients are the orders', 'Water must be in the law', 'The orders must add up to 2'],
          right: 0,
          why: 'The equation says what is made, not how the steps go. Only runs that change one concentration at a time tell you the orders.',
        },
      },
      { say: 'Three errors cost the most marks. Reading orders from the equation, mixing minutes with seconds, and comparing runs where two things changed.' },
      { say: 'One rough rule for later: near room temperature, many reactions go about two to three times faster for each 10 °C rise. Rough, never exact.' },
      {
        explain: {
          ask: 'In your own words: how can you tell from a table of concentration against time that a reaction is first order?',
          look: ['half-life', 'same', 'halves', 'time'],
          model: 'Find how long it takes for the concentration to fall by half, starting from different points. If every halving takes the same time, wherever you start, the reaction is first order.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice the finish line: equilibrium, with ICE tables. Bring a pencil. These problems are done on paper.' },
    ],
    recap: [
      'Average rate = change in concentration ÷ time. It falls as the reactant is used up.',
      'Compare runs that change one concentration at a time. A factor of 1 means zero order, and the equation’s coefficients prove nothing.',
      'Check k by putting it into a run you did not use. The units of k tell you the overall order.',
      'First order: count half-lives when you can, use ln([A]ₜ ÷ [A]₀) = −kt when you cannot. Keep one unit of time.',
    ],
    words: [
      { term: 'average rate', means: 'the change in concentration divided by the time between two readings' },
      { term: 'initial rate', means: 'the rate at the very start of a run, before the reactants fall much' },
      { term: 'zero order', means: 'a reactant that does not appear in the rate law: changing it changes nothing' },
      { term: 'integrated rate law', means: 'the equation that gives concentration at any time; for first order, ln([A]ₜ ÷ [A]₀) = −kt' },
      { term: 'catalase', means: 'an enzyme that breaks down hydrogen peroxide into water and oxygen' },
    ],
    homework: {
      deed: 'Plot your own caffeine half-life curve',
      how: '1) Pick a drink you really had, such as a 200 mg cup of coffee at 8 AM (check the label or the maker’s site for mg). 2) Assume a half-life of 5 hours; in healthy adults it is often around that, but it varies a lot between people. 3) In a notebook or spreadsheet, work out how much is left at 1 PM, 6 PM and 11 PM using halving, and once with ln([A]ₜ ÷ [A]₀) = −kt where k = 0.693 ÷ 5. 4) Draw the curve. Keep the page. This is a math exercise, not health advice.',
      link: 'https://phet.colorado.edu/en/simulations/reactions-and-rates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem102-6',
    title: 'Practice: equilibrium tables and shifts',
    minutes: 14,
    goals: [
      'Calculate K from measured equilibrium amounts',
      'Build an ICE table and solve for the equilibrium amounts',
      'Predict a shift with Q, K and Le Chatelier’s principle',
    ],
    steps: [
      {
        say: 'Equilibrium problems look scary and follow one routine. Today you learn the routine: an ICE table. I is initial, C is change, E is equilibrium.',
        board: {
          title: 'CHEM 102 · Lesson 6: Equilibrium practice',
          lines: [
            'K from measured equilibrium amounts',
            'ICE tables: initial, change, equilibrium',
            'Q against K: which way next',
            'Shifts: the disturbed system answers back',
          ],
        },
      },
      { say: 'Start with the easy direction. You measure an equilibrium mixture and want K. Put the equilibrium concentrations into the K expression. That is all.' },
      {
        say: 'Worked case. Square the NO₂, because its coefficient is 2. The commonest slip is multiplying by 2 instead of squaring.',
        board: {
          title: 'K from data',
          lines: [
            '2 NO₂ ⇌ N₂O₄',
            'At equilibrium: [NO₂] 0.050 M, [N₂O₄] 0.0090 M',
            'K = [N₂O₄] ÷ [NO₂]²',
            'K = 0.0090 ÷ (0.050)² = 0.0090 ÷ 0.0025 = 3.6',
            'K is written with no units',
          ],
        },
      },
      {
        solve: {
          title: 'Find K',
          prompt: '2 SO₂ + O₂ ⇌ 2 SO₃. At equilibrium [SO₂] = 0.20 M, [O₂] = 0.10 M and [SO₃] = 0.40 M. Find K.',
          answer: 40,
          tolerance: 1,
          hints: [
            'Products over reactants, each to its coefficient: K = [SO₃]² ÷ ([SO₂]²[O₂]).',
            'Top: 0.40² = 0.16. Bottom: 0.20² × 0.10 = 0.0040. Divide.',
          ],
          solution: 'K = [SO₃]² ÷ ([SO₂]²[O₂]) = (0.40)² ÷ ((0.20)² × 0.10) = 0.16 ÷ 0.0040 = 40.',
          after: 'K of 40 favors products. This is the step that makes sulfuric acid in industry.',
        },
      },
      { say: 'The harder direction: you know K and the starting amounts, and want the amounts at equilibrium. That is where the ICE table earns its name.' },
      {
        say: 'Worked case. One H₂ and one I₂ vanish for every two HI made, so the changes are −x, −x and +2x.',
        board: {
          title: 'ICE table',
          lines: [
            'H₂ + I₂ ⇌ 2 HI,  K = 50.  Start: 1.00 M H₂ and I₂',
            'I:   H₂ 1.00     I₂ 1.00     HI 0',
            'C:   −x          −x          +2x',
            'E:   1.00 − x    1.00 − x    2x',
            '(2x)² ÷ (1.00 − x)² = 50, so 2x ÷ (1.00 − x) = 7.07',
          ],
        },
      },
      { say: 'Both sides are perfect squares, so take the square root of both. Then 2x = 7.07 − 7.07x, and x = 0.78. Now HI is 2x = 1.56 M, and H₂ is 0.22 M.' },
      { say: 'Always plug back in. 1.56² ÷ 0.22² comes to about 50. If it does not return K, there is an error in the table.' },
      {
        solve: {
          title: 'Equilibrium amounts',
          prompt: 'H₂ + I₂ ⇌ 2 HI, K = 50. Start with 0.50 M H₂ and 0.50 M I₂ and no HI. Find [HI] at equilibrium, in M.',
          answer: 0.78,
          tolerance: 0.01,
          unit: 'M',
          hints: [
            'Build the table like the worked case: changes −x, −x, +2x. Then 2x ÷ (0.50 − x) = √50 = 7.07.',
            '2x = 3.54 − 7.07x, so x = 3.54 ÷ 9.07 = 0.390. HI is 2x.',
          ],
          solution: '2x ÷ (0.50 − x) = 7.07, so 2x = 3.54 − 7.07x and x = 3.54 ÷ 9.07 = 0.390. [HI] = 2x = 0.78 M, and [H₂] = 0.11 M. Check: 0.78² ÷ 0.11² = 50. ✓',
          after: 'Half the start gave half the HI. That makes sense here, because the gas moles are the same on both sides.',
        },
      },
      {
        check: {
          ask: 'For 2 NO₂ ⇌ N₂O₄, K = 3.6. A mixture has [NO₂] = 0.10 M and [N₂O₄] = 0.10 M. Which way will it move?',
          replies: ['Toward N₂O₄, because Q is small', 'Toward NO₂, because Q is above K', 'Nowhere, it is at equilibrium', 'Toward N₂O₄, because Q is above K'],
          right: 1,
          why: 'Q = 0.10 ÷ (0.10)² = 10, which is above K = 3.6. Too much product, so the reaction runs backward and makes NO₂.',
        },
      },
      { say: 'Now a shift you can see. Come to the fume hood. Tobias keeps a flask of a red equilibrium in there, and we will push it three ways.' },
      {
        lab: {
          title: 'Pushing the iron and thiocyanate balance',
          at: 1,
          intro: 'Come to the fume hood. This flask holds pale iron(III) nitrate and potassium thiocyanate, which form a blood-red complex.',
          steps: [
            {
              do: 'Look at the mixed flask',
              see: 'An orange-red solution. Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ is at equilibrium, with the red complex, the iron and the thiocyanate all present together.',
            },
            {
              do: 'Add a few drops of iron(III) nitrate',
              ask: 'What will the color do, if more Fe³⁺ pushes the balance?',
              replies: ['Deepen as more FeSCN²⁺ forms', 'Fade as FeSCN²⁺ breaks apart', 'Stay exactly the same'],
              right: 0,
              why: 'More of a reactant pushes the reaction toward products to use some of it up. More FeSCN²⁺ means a deeper red.',
            },
            {
              do: 'Add a few drops of sodium hydroxide',
              see: 'A rust-brown cloud forms and the red fades. The hydroxide locks up Fe³⁺ as solid iron(III) hydroxide, so there is less Fe³⁺ left.',
            },
            {
              do: 'Explain the fading',
              ask: 'Why did the red fade when Fe³⁺ was removed?',
              replies: ['The system shifted left to replace Fe³⁺, using up FeSCN²⁺', 'K got smaller', 'The thiocyanate was destroyed'],
              right: 0,
              why: 'Taking away a reactant shifts the balance back toward reactants. FeSCN²⁺ breaks apart to refill Fe³⁺, so the red fades. K did not change, because the temperature did not.',
            },
          ],
          record: 'In your own words: one thing that added to the flask and one thing that took away, and which way each moved the balance.',
          after: 'Add a reactant and it shifts right. Remove one and it shifts left. Same rule every time.',
        },
      },
      {
        check: {
          ask: 'N₂O₄ ⇌ 2 NO₂ is endothermic. You heat a sealed flask of it. What happens?',
          replies: ['More NO₂ forms, and K rises', 'More N₂O₄ forms, and K falls', 'More NO₂ forms, but K stays the same', 'Nothing, heat is not in the K expression'],
          right: 0,
          why: 'Treat heat as a reactant of an endothermic reaction. Adding it favors products. And temperature is the one change that alters K itself: it rises here.',
        },
      },
      {
        say: 'Four slips to catch. Each one has cost students marks, so check for them on every problem.',
        board: {
          title: 'Four slips in equilibrium problems',
          lines: [
            '1. Not raising to the power of the coefficient',
            '2. Leaving a solid or pure liquid in K',
            '3. Using starting amounts where equilibrium ones belong',
            '4. Never plugging back in to see if K comes out',
          ],
        },
      },
      { say: 'The last one is the cheapest cure. Ten seconds with a calculator tells you whether the whole table was right.' },
      { say: 'Solids and pure liquids do not appear in K. For CaCO₃(s) ⇌ CaO(s) + CO₂(g), K is just [CO₂]. Only gases and dissolved things count.' },
      {
        check: {
          ask: 'What is K for CaCO₃(s) ⇌ CaO(s) + CO₂(g)?',
          replies: ['[CO₂]', '[CaO][CO₂] ÷ [CaCO₃]', '[CaO] ÷ [CaCO₃]', '1'],
          right: 0,
          why: 'Pure solids have a fixed concentration, so they are left out. Only the gas shows up in the expression.',
        },
      },
      {
        note: {
          prompt: 'Write the routine for an equilibrium problem in four or five short steps, as a checklist you could tape inside a notebook.',
          example: '1. Write K. 2. Fill I, C and E. 3. Put the E row into K. 4. Solve for x. 5. Plug back in and check.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A tiny K means a tiny x. If K is far below 10⁻⁴ for a start near 0.1 M, you may drop x from a subtraction, then check it is under 5%.' },
      { say: 'Next time: weak acids and buffers on paper, with the 5% check, a buffer designed on purpose, and what a spill does to it.' },
    ],
    recap: [
      'K = products over reactants, each raised to its coefficient. Solids and pure liquids are left out.',
      'An ICE table gives the equilibrium amounts: changes follow the coefficients, then solve for x and plug back in.',
      'If Q is below K the reaction runs forward. If Q is above K it runs backward.',
      'Adding a reactant shifts right and taking one away shifts left. Only a temperature change alters K.',
    ],
    words: [
      { term: 'ICE table', means: 'a table of initial amounts, the changes, and the equilibrium amounts, used to solve for x' },
      { term: 'reaction quotient (Q)', means: 'the K expression calculated for the mixture as it is now; compare it with K to see which way it will go' },
      { term: 'complex ion', means: 'a metal ion held together with other ions or molecules, often colored, such as FeSCN²⁺' },
      { term: 'endothermic', means: 'taking in heat; heating an endothermic equilibrium shifts it toward products' },
    ],
    homework: {
      deed: 'Find a saturated solution at two temperatures',
      how: '1) Use two clear cups, 100 mL of cold tap water in one and 100 mL of warm tap water (comfortably warm to the touch, not hot) in the other. 2) Stir in sugar a level teaspoon at a time until some stays undissolved at the bottom; count the teaspoons for each cup. 3) Write which cup took more and why: dissolved and undissolved sugar trade places at equal rates, and warmth moves that balance. 4) Pour it down the sink. Keep your counts as the page you show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem102-7',
    title: 'Practice: weak acids, buffers and a pH meter',
    minutes: 14,
    goals: [
      'Find the pH of a weak acid and run the 5% check',
      'Design a buffer and find what a spill does to it',
      'Calibrate a pH meter the way a lab does',
    ],
    steps: [
      {
        say: 'Three calculations cover most acid work: the pH of a weak acid, the pH of a buffer, and what a buffer does when acid or base is added.',
        board: {
          title: 'CHEM 102 · Lesson 7: Acid practice',
          lines: [
            'Weak acid: x = √(Ka × C), then pH = −log x',
            'Buffer: pH = pKa + log(base ÷ acid)',
            'Add acid: base falls, acid rises, redo the ratio',
            'Check x against 5% of the starting C',
          ],
        },
      },
      { say: 'Weak acid first. Worked: 0.10 M acetic acid with Ka = 1.8 × 10⁻⁵. The square root of Ka × C gives x = 1.3 × 10⁻³ M, so the pH is 2.87.' },
      {
        say: 'Always run the 5% check. The shortcut treats the acid as unchanged. When x is a big part of C, that is false and the pH is off.',
        board: {
          title: 'The 5% check',
          lines: [
            'x = √(1.8 × 10⁻⁵ × 0.10) = 1.34 × 10⁻³ M',
            'pH = −log(1.34 × 10⁻³) = 2.87',
            'x ÷ C = 0.00134 ÷ 0.10 = 1.3%',
            'Under 5%: the shortcut is allowed',
            'Over 5%: use the quadratic formula instead',
          ],
        },
      },
      {
        solve: {
          title: 'pH of a weaker solution',
          prompt: 'Find the pH of 0.010 M acetic acid, Ka = 1.8 × 10⁻⁵. Use x = √(Ka × C) and give the pH to two decimals.',
          answer: 3.37,
          tolerance: 0.02,
          hints: [
            'x = √(1.8 × 10⁻⁵ × 0.010) = √(1.8 × 10⁻⁷). Take the square root, then −log.',
            'x is about 4.2 × 10⁻⁴ M. The pH is −log(4.2 × 10⁻⁴), a bit over 3.',
          ],
          solution: 'x = √(1.8 × 10⁻⁷) = 4.2 × 10⁻⁴ M. pH = −log(4.2 × 10⁻⁴) = 3.37. Check: 4.2 × 10⁻⁴ ÷ 0.010 = 4.2%, under 5%, so it is fine.',
          after: 'Ten times more dilute and the pH rose by only half a unit. Weak acids ionize more as they thin out.',
        },
      },
      {
        check: {
          ask: 'A student finds the pH of 0.10 M acetic acid as −log(0.10) = 1.00. What went wrong?',
          replies: ['Acetic acid is weak, so [H₃O⁺] is far below 0.10 M', 'He should have used pOH', 'The formula needs a plus sign', 'Nothing, 1.00 is right'],
          right: 0,
          why: 'Only strong acids ionize fully. A weak acid gives a small [H₃O⁺], about 0.0013 M for acetic acid here, so the pH is 2.87, not 1.00.',
        },
      },
      { say: 'Buffers. Two jobs: find a buffer’s pH, and design one. To design one for pH 5.00 from acetic acid, pKa 4.74, find the ratio of acetate to acid.' },
      {
        say: 'The ratio is 10 to the power of the gap between the target and the pKa. That gives 1.8 parts acetate to 1 part acid.',
        board: {
          title: 'Design a buffer',
          lines: [
            'Target pH 5.00, acetic acid pKa 4.74',
            'log(A⁻ ÷ HA) = 5.00 − 4.74 = 0.26',
            'A⁻ ÷ HA = 10^0.26 = 1.8',
            'About 1.8 parts acetate to 1 part acetic acid',
            'Pick an acid with pKa within 1 of the target',
          ],
        },
      },
      { say: 'The ratio sets the pH. The total amount sets the capacity, how much acid or base it can soak up. Two knobs, two jobs.' },
      { say: 'Before we do the spill, a practical skill. A buffer is how a lab calibrates the meter. Come to the balance table where Amara has a pH meter.' },
      {
        lab: {
          title: 'Calibrating a pH meter',
          at: 2,
          intro: 'Come to the balance table. Amara’s pH meter is only as good as its last calibration, so we do it before every use.',
          steps: [
            {
              do: 'Rinse the probe and blot it gently',
              see: 'Distilled water from a wash bottle, then a dab with lab tissue. Rubbing would build static and make the reading drift. The glass bulb is thin and delicate.',
            },
            {
              do: 'Dip it in the pH 7.00 buffer',
              see: 'The reading drifts, then settles at 7.02. You tell the meter this is 7.00 and it sets its zero. The probe has to sit until the number stops moving.',
            },
            {
              do: 'Rinse, then dip it in the pH 4.01 buffer',
              see: 'It settles at 4.05 before adjusting. The meter now sets its slope between the two buffers, and tells you the slope is 98%.',
            },
            {
              do: 'Choose the second buffer',
              ask: 'Your sample is a soft drink near pH 3. Which second buffer is best?',
              replies: ['pH 4.01, which is close to the sample', 'pH 10.01, to cover the full range', 'None, one buffer is enough'],
              right: 0,
              why: 'Calibrate with buffers that bracket your sample. A sample near pH 3 is best served by pH 7.00 and 4.01. A pH 10 buffer is too far to help.',
            },
            {
              do: 'Store the probe',
              ask: 'When you finish, where does the probe go?',
              replies: ['Dry in a drawer', 'In its storage solution, never in distilled water', 'In the pH 10 buffer'],
              right: 1,
              why: 'The glass bulb needs to stay wet in the maker’s storage solution. Distilled water draws ions out of the glass and shortens its life, and a dry probe responds slowly.',
            },
          ],
          record: 'In your own words: why do you calibrate with two buffers instead of one, and why before every use?',
          after: 'Hospital and food labs log that calibration every day. The log is part of the result.',
        },
      },
      {
        say: 'Now the spill. A liter of buffer holds 0.10 mol each of acid and base. Pour in 0.010 mol of HCl. The base partner takes it.',
        board: {
          title: 'A spill on a buffer',
          lines: [
            '1.0 L: 0.10 mol HA and 0.10 mol A⁻   (pH 4.74)',
            'Add 0.010 mol HCl: A⁻ + H⁺ → HA',
            'Now A⁻ = 0.090 mol, HA = 0.110 mol',
            'pH = 4.74 + log(0.090 ÷ 0.110) = 4.65',
            'Plain water given that HCl falls to pH 2.0',
          ],
        },
      },
      { say: 'Acid added: the base partner goes down and the acid partner up, by the same moles. Then use the ratio again. Ignore the small volume change.' },
      {
        solve: {
          title: 'A base spill on the buffer',
          prompt: 'The same liter: 0.10 mol acetic acid and 0.10 mol acetate (pKa 4.74). Add 0.020 mol of NaOH. What is the new pH, to two decimals?',
          answer: 4.92,
          tolerance: 0.02,
          hints: [
            'Base reacts with the acid partner: HA + OH⁻ → A⁻ + H₂O. So HA falls by 0.020 mol and A⁻ rises by 0.020 mol.',
            'HA = 0.080 mol, A⁻ = 0.120 mol. pH = 4.74 + log(0.120 ÷ 0.080) = 4.74 + log 1.5.',
          ],
          solution: 'NaOH uses up acid: HA = 0.10 − 0.020 = 0.080 mol and A⁻ = 0.10 + 0.020 = 0.120 mol. pH = 4.74 + log(0.120 ÷ 0.080) = 4.74 + 0.18 = 4.92.',
          after: 'Twice the spill, and the pH moved less than one fifth of a unit. That is a buffer doing its job.',
        },
      },
      {
        check: {
          ask: 'A buffer holds 0.010 mol each of HA and A⁻. You add 0.020 mol of strong acid. What happens?',
          replies: ['The pH stays nearly the same', 'The pH rises a little', 'The buffer is used up and the pH falls sharply', 'The pH is exactly the pKa'],
          right: 2,
          why: 'The base partner can take only 0.010 mol of acid. The other 0.010 mol is left over as free H⁺. A buffer has a limit, and capacity is what you ran out of.',
        },
      },
      { say: 'The buffer’s pH moved from 4.74 to 4.65. A strong acid that size would have moved plain water by five units.' },
      { say: 'Three slips to catch. Flipping the ratio, forgetting the strong acid used up some base, and using a buffer more than one unit from its pKa.' },
      {
        explain: {
          ask: 'In your own words: you add a spoon of vinegar to plain water and to a buffer. Why does the buffer’s pH barely move?',
          look: ['conjugate base', 'weak acid', 'neutralize', 'ratio'],
          model: 'The buffer holds a conjugate base that reacts with the added acid and turns into weak acid. Because the ratio of base to acid changes only a little, the pH changes only a little. Plain water has nothing to absorb the acid.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time is the last practice lesson: free energy and cells, where unit mix-ups cost the most.' },
    ],
    recap: [
      'For a weak acid, x = √(Ka × C) and pH = −log x. Check that x is under 5% of C.',
      'To design a buffer, set A⁻ ÷ HA = 10^(target pH − pKa), with a pKa within 1 of the target.',
      'A spill moves moles from one partner to the other. Then recompute the ratio.',
      'Calibrate a pH meter with two buffers that bracket the sample, and store the probe wet in its solution.',
    ],
    words: [
      { term: '5% check', means: 'confirming that x is under 5% of the starting concentration, so that the shortcut is allowed' },
      { term: 'buffer capacity', means: 'how much acid or base a buffer can absorb before its pH changes sharply' },
      { term: 'calibration', means: 'setting an instrument against standards of known value, such as buffers of pH 7.00 and 4.01' },
      { term: 'conjugate base', means: 'what an acid becomes after it gives up H⁺; it is the part of a buffer that takes added acid' },
    ],
    homework: {
      deed: 'Make a small buffer and test it with strips',
      how: '1) Get pH test strips (a pool store or online; narrow-range strips are best). 2) Fill two cups with 100 mL of tap water each. In one, stir 1 teaspoon of white vinegar, then baking soda in pinches until the fizzing stops, then add a little more vinegar so it ends slightly sour. 3) Add a quarter teaspoon of vinegar to each cup and test both with strips before and after. 4) Write both readings and which cup held its pH better. Pour both down the sink; do not mix with cleaners.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem102-8',
    title: 'Practice: free energy, cells and charge',
    minutes: 13,
    goals: [
      'Use ΔG = ΔH − TΔS without unit errors',
      'Calculate a cell’s voltage and its ΔG°',
      'Turn grams of metal into hours of current',
    ],
    steps: [
      {
        say: 'Last practice lesson. Two kinds of problem: does a reaction go at this temperature, and how much voltage and current does a cell give?',
        board: {
          title: 'CHEM 102 · Lesson 8: Energy practice',
          lines: [
            'ΔG = ΔH − TΔS: keep kJ and J straight',
            'Crossover temperature: T = ΔH ÷ ΔS',
            'E°cell = E°cathode − E°anode',
            'Charge = moles of e⁻ × 96,485 C',
          ],
        },
      },
      { say: 'Free energy first. The classic slip is units. ΔH comes in kilojoules and ΔS in joules per kelvin. Convert before you subtract.' },
      {
        say: 'Worked case: ice melting. At 298 K, ΔG is negative, so ice melts. At the crossover temperature, ΔG is zero.',
        board: {
          title: 'Ice melting',
          lines: [
            'ΔH = +6.01 kJ/mol,  ΔS = +22.0 J/(mol·K)',
            'Convert: ΔH = 6010 J/mol',
            'At 298 K: ΔG = 6010 − 298 × 22.0 = −546 J/mol',
            'Negative: it melts',
            'Crossover: T = 6010 ÷ 22.0 = 273 K = 0 °C',
          ],
        },
      },
      {
        solve: {
          title: 'Does ice melt at −10 °C?',
          prompt: 'Use ΔH = +6.01 kJ/mol and ΔS = +22.0 J/(mol·K) for melting ice. Find ΔG in kJ/mol at 263 K (−10 °C). Keep the sign.',
          answer: 0.22,
          tolerance: 0.02,
          unit: 'kJ/mol',
          hints: [
            'Put ΔH in joules: 6010 J/mol. Then TΔS = 263 × 22.0 in joules.',
            '263 × 22.0 = 5786 J. ΔG = 6010 − 5786 = +224 J, which is 0.22 kJ.',
          ],
          solution: 'ΔG = ΔH − TΔS = 6010 − 263 × 22.0 = 6010 − 5786 = +224 J/mol = +0.22 kJ/mol. Positive, so ice does not melt at −10 °C. It stays solid.',
          after: 'Positive just below zero and negative just above. The crossover is real, and it is where the thermometer says 0 °C.',
        },
      },
      {
        check: {
          ask: 'N₂ + 3 H₂ → 2 NH₃ has ΔH = −92 kJ and ΔS = −199 J/K. At which temperatures is it favored?',
          replies: ['Low temperatures, where −TΔS is small', 'High temperatures, where disorder grows', 'Every temperature', 'No temperature'],
          right: 0,
          why: 'Both terms are negative. The heat given off helps, but the loss of freedom, −TΔS, grows with T. Past the crossover temperature, ΔG turns positive.',
        },
      },
      {
        solve: {
          title: 'The crossover temperature',
          prompt: 'For N₂ + 3 H₂ → 2 NH₃, ΔH = −92 kJ and ΔS = −199 J/K. Find the temperature where ΔG = 0, in kelvin.',
          answer: 462,
          tolerance: 5,
          unit: 'K',
          hints: [
            'Set ΔG = 0 so that ΔH = TΔS, giving T = ΔH ÷ ΔS. Convert ΔH to joules first.',
            'T = −92,000 J ÷ −199 J/K. The two minus signs cancel.',
          ],
          solution: 'T = ΔH ÷ ΔS = −92,000 J ÷ −199 J/K = 462 K, or about 189 °C. Below it ΔG is negative and ammonia is favored. Above it, not.',
          after: 'Keep this number in mind. In lesson twelve it explains an ammonia plant’s temperature.',
        },
      },
      { say: 'Notice that the sign of ΔS tells you which way the temperature pushes. A positive ΔS likes heat, and a negative one likes the cold.' },
      { say: 'Spontaneous is not the same as fast. At room temperature this reaction is spontaneous and almost nothing happens. That is why plants use a catalyst.' },
      { say: 'On to cells. For a cell, find the cathode first: it is the half-reaction with the larger E°. Then subtract.' },
      {
        say: 'Silver against copper. Do not double silver’s potential for two silver ions. Voltage is a push per electron, so it does not scale with coefficients.',
        board: {
          title: 'A silver and copper cell',
          lines: [
            'Ag⁺ + e⁻ → Ag    E° = +0.80 V  (cathode)',
            'Cu²⁺ + 2 e⁻ → Cu  E° = +0.34 V  (anode)',
            'E°cell = 0.80 − 0.34 = 0.46 V',
            'n = 2 electrons move per Cu atom',
            'ΔG° = −2 × 96,485 × 0.46 = −88.8 kJ',
          ],
        },
      },
      {
        check: {
          ask: 'A cell pairs Fe²⁺/Fe (E° −0.44 V) with Zn²⁺/Zn (E° −0.76 V). What is E°cell?',
          replies: ['1.20 V', '0.32 V', '−0.32 V', '−1.20 V'],
          right: 1,
          why: 'The larger E° (−0.44) is the cathode, so iron is reduced and zinc is the anode. E°cell = −0.44 − (−0.76) = +0.32 V. A working cell is always positive.',
        },
      },
      { say: 'Now charge. One mole of electrons carries 96,485 coulombs, and a coulomb is an amp-second. That turns grams of metal into hours of current.' },
      {
        say: 'Zinc gives up two electrons per atom. Count moles of zinc, double for electrons, multiply by 96,485 and divide by the current.',
        board: {
          title: 'How long a cell lasts',
          lines: [
            'Zn → Zn²⁺ + 2 e⁻     (65.38 g/mol)',
            '1.00 g Zn = 0.0153 mol, so 0.0306 mol e⁻',
            'Charge = 0.0306 × 96,485 = 2,951 C',
            'At 0.100 A: 2,951 ÷ 0.100 = 29,510 s',
            '29,510 s ÷ 3600 = 8.20 hours',
          ],
        },
      },
      {
        solve: {
          title: 'Zinc and a bigger current',
          prompt: 'The same 1.00 g of zinc (65.38 g/mol, 2 electrons each) is used up while delivering a steady 0.250 A. How many hours does it last?',
          answer: 3.28,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'The charge available is the same as in the worked case, 2,951 C. A bigger current uses it faster.',
            'Time = charge ÷ current = 2,951 ÷ 0.250 s. Divide by 3600 to get hours.',
          ],
          solution: 'Charge = (1.00 ÷ 65.38) × 2 × 96,485 = 2,951 C. Time = 2,951 ÷ 0.250 = 11,804 s = 3.28 hours. Two and a half times the current, 2.5 times faster.',
          after: 'This is how a battery maker turns the chemistry into a capacity rating.',
        },
      },
      { say: 'Cells in a row add their voltages. Two zinc and copper cells in series give 2.20 V, with the same current. In parallel, the voltage stays at 1.10 V.' },
      { say: 'Real batteries never reach that number, because some of the metal is not reachable and the voltage sags. It is a ceiling, not a promise.' },
      {
        note: {
          prompt: 'Write three unit checks you will make on every problem in this class, such as kelvin, kJ against J, or the units of k.',
          example: '1. Temperatures in kelvin. 2. ΔH in kJ, ΔS in J: convert. 3. Does the unit of my answer match what was asked?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That ends practice. Next is unit three, On the Job: how people who are paid for this work actually do it, starting at a swimming pool.' },
    ],
    recap: [
      'ΔG = ΔH − TΔS. Put ΔH in joules, or ΔS in kilojoules, before you subtract. The crossover temperature is ΔH ÷ ΔS.',
      'In a cell the larger E° is the cathode. E°cell = E°cathode − E°anode, and it does not scale with coefficients.',
      'ΔG° = −nFE°. A working cell has positive E° and negative ΔG°.',
      'Charge = moles of electrons × 96,485 C. Charge divided by current is time.',
    ],
    words: [
      { term: 'crossover temperature', means: 'the temperature where ΔG = 0, so a reaction switches between favored and not; T = ΔH ÷ ΔS' },
      { term: 'coulomb', means: 'the unit of electric charge: one amp for one second' },
      { term: 'Faraday constant', means: 'F = 96,485 C: the charge carried by one mole of electrons' },
      { term: 'capacity', means: 'the total charge a battery can deliver, often given in amp-hours' },
    ],
    homework: {
      deed: 'Read your own battery label and do the math',
      how: '1) Take the phone, laptop or any device battery you own and find its label (do not open the battery or case). 2) Write the voltage and capacity (mAh or Wh). 3) Work out the energy in watt-hours (V × Ah; for mAh divide by 1000 first) and the charge in coulombs (mAh × 3.6). 4) Write how many hours it would run a device that draws 2 W. Keep the page and a photo of the label.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem102-9',
    title: 'On the job: a pool service call',
    minutes: 14,
    goals: [
      'Test pool water and say what the numbers mean',
      'Explain why pH decides how well chlorine works',
      'Write a plain service note and handle the chemicals safely',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now the chemistry is a paid job. Your client’s pool is cloudy and her eyes sting after a swim. You are the technician.',
        board: {
          title: 'CHEM 102 · Lesson 9: A pool service call',
          lines: [
            'The case: cloudy water, stinging eyes',
            'Tools: test kit, log sheet, safety data sheet',
            'Chemistry: pH decides how much chlorine works',
            'Result: a service note the customer can read',
          ],
        },
      },
      { say: 'A pool technician tests first and adds chemicals second. Guessing is how pools turn green, and how people get hurt.' },
      {
        say: 'Here is today’s test. Take the sample from elbow depth, away from the jets, because the surface and the jets give odd numbers.',
        board: {
          title: 'Test results, Maria’s pool',
          lines: [
            'pH 8.0                        (aim 7.2 to 7.8)',
            'Free chlorine 1.0 ppm         (at least 1 ppm)',
            'Combined chlorine 0.8 ppm     (aim near 0)',
            'Total alkalinity 160 ppm      (usual aim 80 to 120)',
            'Guides differ a little: follow your employer’s',
          ],
        },
      },
      { say: 'Total alkalinity is the pool’s buffer, mostly bicarbonate, like blood’s. High alkalinity makes the pH drift upward and hard to bring down.' },
      {
        say: 'Chlorine in water has two forms. One is hypochlorous acid, HOCl, a weak acid. Henderson–Hasselbalch from lesson three tells you how much.',
        board: {
          title: 'Chlorine and pH',
          lines: [
            'HOCl ⇌ H⁺ + OCl⁻     pKa ≈ 7.5',
            'HOCl kills germs fast. OCl⁻ is far weaker.',
            'pH 7.2: about 67% is HOCl',
            'pH 8.0: about 24% is HOCl',
            'The same 1 ppm works far better at 7.2',
          ],
        },
      },
      { say: 'At pH 8.0 about three quarters of the chlorine is the weak form. So 1 ppm of chlorine is not doing 1 ppm of work. Fix the pH, and the chlorine works.' },
      {
        solve: {
          title: 'How much chlorine is HOCl?',
          prompt: 'HOCl ⇌ H⁺ + OCl⁻ with pKa 7.5. At pH 7.8, what percent of the free chlorine is HOCl, the strong form?',
          answer: 33,
          tolerance: 1,
          unit: '%',
          hints: [
            'pH = pKa + log([OCl⁻] ÷ [HOCl]). The gap is 7.8 − 7.5 = 0.3, so [OCl⁻] ÷ [HOCl] = 10^0.3 = 2.0.',
            'For every 1 part HOCl there are 2 parts OCl⁻. HOCl is 1 ÷ (1 + 2.0) of the total.',
          ],
          solution: 'log([OCl⁻] ÷ [HOCl]) = 7.8 − 7.5 = 0.3, so the ratio is 2.0. HOCl = 1 ÷ (1 + 2.0) = 0.33, which is 33%. Compare 67% at pH 7.2.',
          after: 'A third of the chlorine at 7.8 and two thirds at 7.2. That is why pool techs adjust pH before adding more.',
        },
      },
      { say: 'Time to do it hands-on. Come to the demonstration table, where Tobias has a bucket of pool water and a drop test kit.' },
      {
        lab: {
          title: 'Testing the pool water',
          at: 0,
          intro: 'Come to the demonstration table. Tobias has a bucket of pool water, a drop test kit and a log sheet. Test it the way a technician does.',
          steps: [
            {
              do: 'Rinse the vial with sample, then fill it to the line',
              see: 'Rinsing with the water you are testing keeps clean tap water or old chemicals from skewing the reading. A dirty vial is a common cause of bad numbers.',
            },
            {
              do: 'Add the pH indicator and compare the color',
              ask: 'The vial matches the pH 8.0 block. What does that say?',
              replies: ['The pH is high, so the chlorine works poorly', 'The pH is low, so the water is acidic', 'The pH is just right for a pool'],
              right: 0,
              why: 'A pool wants about 7.2 to 7.8. At 8.0 more of the chlorine is the weak OCl⁻ form, and the water tends toward scale and cloudiness.',
            },
            {
              do: 'Add the chlorine reagent drops',
              see: 'The sample turns pale pink, matching 1.0 ppm free chlorine. A second reagent measures combined chlorine, which reads 0.8 ppm.',
            },
            {
              do: 'Write every number in the log',
              see: 'Pool, date, time, pH 8.0, free chlorine 1.0, combined 0.8, alkalinity 160, weather, your initials. If it is not written down, it did not happen.',
            },
            {
              do: 'Decide what to do first',
              ask: 'What is the right first move?',
              replies: ['Lower the pH, then retest before adding more chlorine', 'Pour in extra chlorine right away', 'Add acid and chlorine at the same time to save a trip'],
              right: 0,
              why: 'Fix the pH so the chlorine works, then retest. More chlorine at pH 8.0 wastes product. Acid and chlorine are never added together at the same place.',
            },
          ],
          record: 'In your own words: what three numbers did you test, and what did you do first, and why?',
          after: 'That log sheet is a legal record in many places. Keep it neat and keep it honest.',
        },
      },
      { say: 'Safety is half of this job. Acid and chlorine products must never touch each other. Mixed, they give off chlorine gas. Keep them apart.' },
      {
        say: 'Here is the rule list every pool company teaches in the first week. Learn it before you carry a single bucket.',
        board: {
          title: 'Pool chemical safety',
          lines: [
            'Read the label and the safety data sheet first',
            'Goggles and gloves; add chemical to water, never water to it',
            'Never mix acid with chlorine, or two chlorine products',
            'Store apart, dry and shut; keep children and pets away',
            'A spill or fumes: leave, ventilate, call your supervisor',
          ],
        },
      },
      { say: 'The safety data sheet, or SDS, has sixteen sections. Section 4 is first aid, 7 is storage, and 10 says what the product must not touch.' },
      {
        check: {
          ask: 'A swimmer’s eyes sting in a pool that smells strongly of chlorine. What is the usual cause?',
          replies: ['Chloramines, formed when chlorine reacts with sweat and oils', 'Far too much free chlorine alone', 'Water that is too cold', 'A pH that is too low'],
          right: 0,
          why: 'The sharp smell and the sting are usually chloramines, used-up chlorine bound to what swimmers bring in. A technician treats it with a label-dose shock, not just more everyday chlorine.',
        },
      },
      {
        check: {
          ask: 'The pool’s total alkalinity is 160 ppm. In chemical terms, what does alkalinity do?',
          replies: ['It holds the water’s pH steady, as a buffer', 'It measures the chlorine', 'It counts the germs', 'It sets the water temperature'],
          right: 0,
          why: 'Alkalinity is the water’s bicarbonate buffer. Too little and the pH swings wildly. Too much and the pH is stubborn and keeps drifting upward.',
        },
      },
      { say: 'Doses come from the label’s chart for your pool’s volume. Never guess: a scoop that is fine in a big pool is too much in a small one.' },
      { say: 'Last, tell the customer in plain words. She does not want a lecture on pKa. She wants to know what was wrong and what happens next.' },
      {
        code: {
          title: 'The service note',
          kind: 'write',
          prompt: 'Write the note to Maria in three to six sentences: the pH you found (8.0) and why it caused trouble, what you will do first, and that you will retest. Plain words.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the pH you found', uses: 'pH' },
            { name: 'Says what chlorine does or did', uses: 'chlorine' },
            { name: 'Promises a retest', uses: 'retest|test again|test the water again', flags: 'i' },
            { name: 'Makes no guarantees', lacks: 'guarantee', flags: 'i' },
          ],
          hints: [
            'Open with the number: today the pH tested at 8.0, which is too high. Then say what that did to the chlorine in plain words.',
            'Add one sentence for what you will do first (lower the pH, following the label chart) and one for when you will retest.',
          ],
          solution: 'Hi Maria, today the pH tested at 8.0, which is too high. At that pH most of the chlorine is in a weak form, so the pool was not cleaning itself well, and used-up chlorine, called chloramine, built up and stings the eyes. I will lower the pH with acid, following the label chart, and then retest before adding more chlorine. Please keep swimmers out until I have retested the water. I will call you with the new numbers.',
          review: 'The professor looks for the actual number, a cause in plain words, one clear next step, and a retest, with no jargon she cannot follow and no promises he cannot keep.',
          after: 'A customer who understands what you did calls you again. Clear notes are a skill employers notice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the pH of a pool decide how well its chlorine works?',
          look: ['HOCl', 'OCl⁻', 'pKa', 'pH'],
          model: 'Chlorine sits in two forms, HOCl and OCl⁻, and HOCl is the one that kills germs fast. The balance depends on pH against a pKa of about 7.5. A higher pH means more of the weak form, so the same chlorine works worse.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: a hospital laboratory, where a buffer you already know keeps a person alive and a number has to be exactly right.' },
    ],
    recap: [
      'A technician tests first, logs every number, and adds chemicals second, by the label’s chart.',
      'HOCl ⇌ H⁺ + OCl⁻ has a pKa near 7.5. Higher pH means less of the strong HOCl, so adjust pH before adding chlorine.',
      'Total alkalinity is the pool’s buffer. Stinging eyes and a sharp smell usually mean chloramines.',
      'Never mix acid with chlorine. Read the safety data sheet, and tell the customer in plain words what you found and will do.',
    ],
    words: [
      { term: 'free chlorine', means: 'chlorine in the water that is still available to kill germs: HOCl and OCl⁻' },
      { term: 'hypochlorous acid', means: 'HOCl: the form of chlorine that disinfects fastest; more of it exists at lower pH' },
      { term: 'total alkalinity', means: 'the water’s buffer, mostly bicarbonate; it resists changes in pH' },
      { term: 'chloramine', means: 'used-up chlorine bound to nitrogen from sweat or oils; it smells sharp and stings eyes' },
      { term: 'safety data sheet', means: 'SDS: a standard 16-section form on a chemical’s hazards, first aid, storage and handling' },
      { term: 'ppm', means: 'parts per million: roughly milligrams per liter of water' },
    ],
    homework: {
      deed: 'Test tap water and write a short service note',
      how: '1) Buy pH test strips (a pool or aquarium store carries them) and test a glass of your tap water, following the pack. 2) Write the pH and compare it with 7.2 to 7.8. 3) Pretend the water held chlorine with pKa 7.5, and work out what percent would be HOCl at your pH. 4) Write a four-sentence service note to a pretend customer saying what you found and what you would do. Keep the page. If you own a pool or tank, test that too, and follow the pack’s safety lines. Never mix chemicals.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem102-10',
    title: 'On the job: reading a blood gas report',
    minutes: 14,
    goals: [
      'Use the bicarbonate buffer equation on blood numbers',
      'Say what a lab technician does and does not do with a result',
      'Run quality control and a critical-value call correctly',
    ],
    steps: [
      {
        say: 'Today you are a hospital laboratory technician. A blood sample has just arrived from an artery, and the care team is waiting on the numbers.',
        board: {
          title: 'CHEM 102 · Lesson 10: A blood gas report',
          lines: [
            'The case: one syringe, three numbers, a waiting team',
            'Tools: blood gas analyzer, lab computer, QC log',
            'Chemistry: the carbonic acid and bicarbonate buffer',
            'Result: a correct report, and a call if critical',
          ],
        },
      },
      { say: 'Blood is a buffer, as lesson three said. The pair is carbonic acid, from dissolved CO₂, and bicarbonate. Lungs and kidneys adjust each side.' },
      {
        say: 'The Henderson–Hasselbalch equation works on blood too, with pKa 6.1. Dissolved CO₂ is 0.03 times its pressure in mmHg.',
        board: {
          title: 'The blood buffer',
          lines: [
            'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻',
            'pH = 6.1 + log( HCO₃⁻ ÷ (0.03 × pCO₂) )',
            'HCO₃⁻ in mmol/L, pCO₂ in mmHg',
            'Typical: HCO₃⁻ 24, pCO₂ 40: 24 ÷ 1.2 = 20',
            'log 20 = 1.30, so pH = 7.40',
          ],
        },
      },
      { say: 'The analyzer measures pH and pCO₂ directly, and then calculates the bicarbonate with this very equation. You are about to do what the machine does.' },
      {
        solve: {
          title: 'More carbon dioxide',
          prompt: 'Use `pH = 6.1 + log(HCO₃⁻ ÷ (0.03 × pCO₂))`. A sample has HCO₃⁻ 24 mmol/L and pCO₂ 60 mmHg. Find the pH to two decimals.',
          answer: 7.22,
          tolerance: 0.02,
          hints: [
            '0.03 × 60 = 1.8. Then the ratio 24 ÷ 1.8 is about 13.3.',
            'log 13.3 is about 1.125. Add 6.1.',
          ],
          solution: '0.03 × 60 = 1.8. Ratio = 24 ÷ 1.8 = 13.3. log 13.3 = 1.125. pH = 6.1 + 1.125 = 7.22. More CO₂ with the same bicarbonate means a lower pH.',
          after: 'Same bicarbonate, more CO₂, lower pH. That is Le Chatelier at work in a living body.',
        },
      },
      { say: 'Now the other direction, the one the analyzer actually performs. It knows pH and pCO₂ and wants the bicarbonate.' },
      {
        solve: {
          title: 'What the report calculates',
          prompt: 'The analyzer measures pH 7.30 and pCO₂ 50 mmHg. What bicarbonate does the report calculate, in mmol/L?',
          answer: 24,
          tolerance: 1,
          unit: 'mmol/L',
          hints: [
            'Rearrange: log(HCO₃⁻ ÷ (0.03 × pCO₂)) = pH − 6.1 = 1.20. And 0.03 × 50 = 1.5.',
            'HCO₃⁻ ÷ 1.5 = 10^1.20 = 15.85, so HCO₃⁻ = 1.5 × 15.85.',
          ],
          solution: 'pH − 6.1 = 1.20, so HCO₃⁻ ÷ (0.03 × 50) = 10^1.20 = 15.85. HCO₃⁻ = 1.5 × 15.85 = 23.8, about 24 mmol/L.',
          after: 'Round it as the report does. A technician does not make up digits the instrument did not measure.',
        },
      },
      {
        check: {
          ask: 'The blood’s pCO₂ rises while bicarbonate holds steady. What happens to the pH?',
          replies: ['It falls', 'It rises', 'It stays exactly the same', 'It becomes equal to the pKa'],
          right: 0,
          why: 'More CO₂ means more carbonic acid on the acid side of the ratio. A smaller HCO₃⁻ ÷ CO₂ ratio gives a lower pH.',
        },
      },
      { say: 'Lungs change pCO₂ within minutes. Kidneys change bicarbonate over hours and days. That is why a report gives both numbers and not just the pH.' },
      {
        say: 'A technician’s lane is narrow on purpose. You run the sample, check its quality and report exactly. The care team decides what it means.',
        board: {
          title: 'Who does what',
          lines: [
            'Technician: runs, checks quality, reports exactly',
            'Doctor, nurse, therapist: decide what it means',
            'Never guess a diagnosis from a single number',
            'Typical: pH 7.35–7.45, pCO₂ 35–45, HCO₃⁻ 22–26',
            'Every lab prints its own reference ranges',
          ],
        },
      },
      { say: 'A good result starts before the analyzer. An air bubble in the syringe, a long wait before testing, or a clotted sample can ruin the numbers.' },
      {
        check: {
          ask: 'A blood gas syringe has sat on a counter for an hour. What does the technician do?',
          replies: ['Run it and report it as normal', 'Add a drop of acid to restore the pH', 'Follow lab policy: flag or reject it and ask for a fresh sample', 'Average it with the last patient'],
          right: 2,
          why: 'Blood cells keep using oxygen and making acid in a standing sample, so the numbers drift. A fresh sample is the honest fix. Never adjust or fudge a result.',
        },
      },
      { say: 'Before any patient sample, the lab proves the machine is right. Come to the balance table, where Amara has the control samples and the log.' },
      {
        lab: {
          title: 'Running quality control',
          at: 2,
          intro: 'Come to the balance table. Before patient samples, a lab runs control samples whose true values are printed on the vial.',
          steps: [
            {
              do: 'Run the normal control',
              see: 'The vial says pH 7.42, plus or minus 0.04. The analyzer reads 7.43. That is inside the range, and so it passes.',
            },
            {
              do: 'Run the low control',
              see: 'This vial says pH 7.15, plus or minus 0.04. The analyzer reads 7.25. That is 0.10 off, well outside the range, and the screen flags it red.',
            },
            {
              do: 'Decide what to do next',
              ask: 'The low control failed. What is the next step?',
              replies: ['Stop patient testing, troubleshoot, rerun, and tell your supervisor', 'Report the patients anyway and add a note', 'Relabel the control to 7.25'],
              right: 0,
              why: 'A failed control means the analyzer cannot be trusted for any patient until it is fixed and passes. Patient results are held, not reported.',
            },
            {
              do: 'Record the failure in the QC log',
              ask: 'Why log a control that failed?',
              replies: ['The log shows the run, the problem and the fix, so anyone can check later', 'To make the lab look good', 'The log is optional for failures'],
              right: 0,
              why: 'Auditors and doctors rely on the log. It shows what you ran, the lot, the time, the action taken and your initials. A hidden failure is how patients get wrong results.',
            },
          ],
          record: 'In your own words: why does the lab test a control before it tests a patient?',
          after: 'Quality control is the habit that makes a number trustworthy. It is most of the job.',
        },
      },
      {
        say: 'Some results are so far out they cannot wait for the normal report. The lab calls them in by phone. These are called critical values.',
        board: {
          title: 'A critical value',
          lines: [
            'Some results are phoned, not just filed',
            'For example pH under 7.20 or over 7.60 (labs set their own)',
            'Call the nurse or doctor with the patient’s name and number',
            'Read-back: they repeat it, you confirm it',
            'Write who, when and what in the log',
          ],
        },
      },
      { say: 'In the U.S., the HIPAA law protects patient data. Check two identifiers on every tube, such as name and birth date, and tell only the care team.' },
      {
        check: {
          ask: 'You phone a critical result, and the nurse says, “Got it, thanks,” and hangs up. What step was missing?',
          replies: ['Nothing, she heard you', 'A written note signed by the patient', 'The read-back: she repeats the value and you confirm it', 'A guess at the diagnosis'],
          right: 2,
          why: 'A phone call can lose a digit. Reading the value back catches a 7.12 heard as 7.21. Then you log the name, time and value.',
        },
      },
      { say: 'Last rule: report exactly what the instrument printed, with units, and never round or tidy it up. If something looks wrong, say so. Never hide it.' },
      {
        note: {
          prompt: 'Write the exact words you would say on a critical-value call, including the read-back. Use an invented patient and number.',
          example: 'This is the lab. Critical pH 7.12 on Patient A, DOB 3 May 1980. Please read that back to me. Thank you, that is correct. Time 2:14 PM.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: a battery test bench. A small company wants to know whether its battery pack really lasts as long as its label says.' },
    ],
    recap: [
      'Blood is buffered by CO₂ and bicarbonate: pH = 6.1 + log(HCO₃⁻ ÷ (0.03 × pCO₂)). More CO₂ lowers the pH.',
      'A technician runs, checks and reports exactly. The care team interprets. Never diagnose from a number.',
      'Run controls first. A failed control stops patient testing until it is fixed and logged.',
      'A critical value is phoned with two identifiers and a read-back, and written in the log. Patient data stays private.',
    ],
    words: [
      { term: 'blood gas', means: 'a test of pH and dissolved gases in a blood sample, often from an artery' },
      { term: 'pCO₂', means: 'the partial pressure of carbon dioxide, in mmHg' },
      { term: 'bicarbonate', means: 'HCO₃⁻: the base half of the blood’s main buffer' },
      { term: 'quality control', means: 'QC: running samples of known value to prove an instrument is right before using it' },
      { term: 'critical value', means: 'a result so far from normal that the lab phones it at once; each lab sets its own limits' },
      { term: 'read-back', means: 'the person who takes a phoned result repeats it, and the caller confirms it' },
    ],
    homework: {
      deed: 'Do five blood-gas calculations and a read-back drill',
      how: '1) Copy the equation pH = 6.1 + log(HCO₃⁻ ÷ (0.03 × pCO₂)) onto a page. 2) Invent five pairs of values and work out each pH; include one with a high pCO₂ and one with a low one. 3) Write a made-up critical-value note for “Patient A”, then read it aloud to a friend or family member and have them read it back; correct any digit they got wrong. 4) Keep the page. Use only invented numbers, and never try to interpret anyone’s real results.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem102-11',
    title: 'On the job: testing a battery pack',
    minutes: 14,
    goals: [
      'Work out a pack’s voltage, capacity and energy from its cells',
      'Run a discharge test and report capacity as a percent of rating',
      'Handle lithium-ion cells with the right safety rules',
    ],
    steps: [
      {
        say: 'Today you are a test technician at a small electronics firm. Its designers built a battery pack and want to know if it lasts as long as labeled.',
        board: {
          title: 'CHEM 102 · Lesson 11: A battery test',
          lines: [
            'The case: a pack rated 5.0 Ah, and a manager who asks',
            'Tools: multimeter, datasheet, spreadsheet, test report',
            'Chemistry: cells in series and in parallel',
            'Result: a short report with one clear number',
          ],
        },
      },
      { say: 'A pack is cells wired together. Read the datasheet first: chemistry, nominal voltage, capacity and the maker’s limits. Limits are rules, not hints.' },
      {
        say: 'Series adds voltage and parallel adds capacity. This pack is called 3S2P: three cells in series, two such strings in parallel.',
        board: {
          title: 'Series and parallel',
          lines: [
            'One cell: 3.6 V nominal, 2.5 Ah',
            'Series: voltages add, capacity stays',
            'Parallel: capacity adds, voltage stays',
            '3S2P: 3 × 3.6 = 10.8 V;  2 × 2.5 = 5.0 Ah',
            'Energy = V × Ah = 10.8 × 5.0 = 54 Wh',
          ],
        },
      },
      { say: 'Why 3.6 V when zinc and copper gave 1.1 V? Different chemistry. A lithium-ion cell moves lithium ions between two electrodes, a much bigger push.' },
      {
        check: {
          ask: 'You wire four cells (3.6 V, 2.0 Ah each) in series. What does the pack read?',
          replies: ['14.4 V and 2.0 Ah', '3.6 V and 8.0 Ah', '14.4 V and 8.0 Ah', '7.2 V and 4.0 Ah'],
          right: 0,
          why: 'Series adds the voltages: 4 × 3.6 = 14.4 V. Capacity stays at one cell’s 2.0 Ah, because the same current runs through every cell.',
        },
      },
      { say: 'Before you trust the datasheet, see it with the lab’s cells. Come to the demonstration table. The voltaic cells are set up in a row.' },
      {
        lab: {
          title: 'Cells in series and parallel',
          at: 0,
          intro: 'Come to the demonstration table. The zinc and copper cells from lesson four are set out with a multimeter and leads.',
          steps: [
            {
              do: 'Measure one cell',
              see: 'The multimeter reads 1.08 V. That is a little under the 1.10 V standard value, as real cells run.',
            },
            {
              do: 'Connect two cells in series and measure',
              ask: 'What will the meter show?',
              replies: ['About 2.2 V', 'About 1.1 V', 'About 0.55 V'],
              right: 0,
              why: 'In series the same current passes through both cells and their voltages add: 1.08 + 1.08 is 2.16 V, close to 2.2.',
            },
            {
              do: 'Connect two cells in parallel and measure',
              see: 'About 1.08 V again. The voltage does not add. Each cell supplies half the current, so the pair would last about twice as long.',
            },
            {
              do: 'Write what you set up and read',
              see: 'You write: cell type, number, wiring, voltage and the date. A test with no record of the setup cannot be repeated or trusted.',
            },
          ],
          record: 'In your own words: which wiring adds voltage, and which adds running time?',
          after: 'That is the whole logic of a battery pack. It is the same with 6 cells or 6,000.',
        },
      },
      {
        say: 'Now the real test, a discharge test. Run the pack down at a steady current and time it. Capacity is current times time.',
        board: {
          title: 'The discharge test',
          lines: [
            'Charge fully, rest 1 hour, note the room temperature',
            'Discharge at a steady 1.0 A to the cutoff voltage',
            'Log time and voltage every minute in a spreadsheet',
            'Capacity = 1.0 A × 4.6 h = 4.6 Ah',
            'Retention = 4.6 ÷ 5.0 = 92% of its rating',
          ],
        },
      },
      { say: 'A spreadsheet does the bookkeeping: minutes in column A, volts in column B, and a chart. A healthy cell shows a flat run, then a steep drop.' },
      {
        solve: {
          title: 'Percent of rating',
          prompt: 'A pack is rated 5.0 Ah. At a steady 1.0 A it runs for 4.6 hours before it hits the cutoff voltage. What percent of its rating did it deliver?',
          answer: 92,
          tolerance: 1,
          unit: '%',
          hints: [
            'Capacity delivered = current × time = 1.0 A × 4.6 h.',
            '4.6 Ah ÷ 5.0 Ah × 100.',
          ],
          solution: 'Capacity = 1.0 A × 4.6 h = 4.6 Ah. Retention = 4.6 ÷ 5.0 = 0.92, which is 92% of the rating.',
          after: 'A manager hears one number: 92%. The chart and the log are the proof behind it.',
        },
      },
      {
        check: {
          ask: 'The pack stores 54 Wh, and the device draws 15 W. About how long can it run, at the very best?',
          replies: ['3.6 hours', '0.28 hours', '810 hours', '5.4 hours'],
          right: 0,
          why: 'Watt-hours divided by watts gives hours: 54 ÷ 15 = 3.6. Real packs deliver a little less, so a designer promises less than this ceiling.',
        },
      },
      {
        say: 'Lithium-ion cells pack a lot of energy in a small case, and that is what makes them useful and what makes them hazardous. Respect the rules.',
        board: {
          title: 'Lithium-ion safety',
          lines: [
            'Cells can overheat and burn if shorted, crushed or abused',
            'Test only inside the maker’s voltage and current limits',
            'Swollen, dented or hot cell: stop, keep clear, call a supervisor',
            'Charge on a nonflammable surface, in sight, with protection',
            'Spare lithium batteries go in carry-on bags, never checked',
          ],
        },
      },
      { say: 'In the U.S., the FAA and Department of Transportation regulate batteries on planes. Under 100 Wh is the usual carry-on limit, and 54 Wh fits.' },
      {
        check: {
          ask: 'During a test a cell becomes swollen and warm. What is the right response?',
          replies: ['Let it cool, then keep testing', 'Poke it to let the gas out', 'Stop the test, keep clear and tell your supervisor', 'Seal it in a drawer and carry on'],
          right: 2,
          why: 'A swelling, warm cell can be an early sign of failure and may burn. Stop, stay clear and report. Never puncture it, and never keep testing it.',
        },
      },
      { say: 'Real test benches also log the room temperature, since a cold pack gives less capacity. Write it down so the next test can be compared fairly.' },
      { say: 'The last step is the report. Managers rarely read past the top, so the result goes in the first sentence, and the evidence goes below it.' },
      {
        code: {
          title: 'The report email',
          kind: 'write',
          prompt: 'Spec: the pack must deliver at least 90% of its 5.0 Ah rating. It ran 4.6 hours at 1.0 A at 22 °C. Write the email to Dev, the product manager, in three to six sentences.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the delivered capacity, 4.6', uses: '4\\.6' },
            { name: 'Gives the percent, 92', uses: '92' },
            { name: 'Says plainly whether it passes', uses: 'pass', flags: 'i' },
            { name: 'Names the test conditions (1.0 A or 22)', uses: '1\\.0 A|22', flags: 'i' },
          ],
          hints: [
            'Lead with the verdict: the pack passed the capacity test. Then give the numbers behind it.',
            'Say 4.6 Ah is 92% of the 5.0 Ah rating, above the 90% requirement, and state the current and the room temperature.',
          ],
          solution: 'Hi Dev, the pack passed the capacity test. At a steady 1.0 A it ran for 4.6 hours, so it delivered 4.6 Ah, which is 92% of its 5.0 Ah rating and above the 90% requirement. The room was 22 °C and the test stopped at the cutoff voltage. The graph and the raw data are in the shared spreadsheet. I suggest repeating the test on two more packs before sign-off.',
          review: 'The professor looks for the verdict first, the right numbers, the conditions of the test, and a sensible next step, in plain sentences a busy manager could read in ten seconds.',
          after: 'Verdict first, evidence after. A test is only worth what its report tells someone.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would put at the top of a test report, for a manager who reads nothing else. Use invented numbers.',
          example: 'Pack 7 delivered 4.6 Ah, 92% of its 5.0 Ah rating at 1 A and 22 °C, so it passes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: a plant that makes ammonia, where the manager asks you for something that sounds simple and is not.' },
    ],
    recap: [
      'Series adds voltage and keeps capacity. Parallel adds capacity and keeps voltage. Energy in Wh = V × Ah.',
      'Capacity = current × time. Report the delivered capacity as a percent of the rating, with the test conditions.',
      'Lithium-ion cells need limits, supervision and care. A swollen, dented or hot cell means stop and report.',
      'A good report has the verdict first, the numbers next, and the conditions that make the test repeatable.',
    ],
    words: [
      { term: 'nominal voltage', means: 'the typical working voltage a maker lists for a cell, such as 3.6 V for lithium-ion' },
      { term: 'amp-hour', means: 'Ah: the charge a battery can deliver: current in amps times time in hours' },
      { term: 'watt-hour', means: 'Wh: energy stored, equal to volts times amp-hours' },
      { term: 'cutoff voltage', means: 'the lowest voltage at which a discharge test stops, set by the maker' },
      { term: 'protection circuit', means: 'electronics inside a pack that stops over-charge, over-discharge and short circuits' },
    ],
    homework: {
      deed: 'Measure three batteries with a multimeter and log them',
      how: '1) Borrow or buy a basic multimeter. Set it to DC volts. 2) Take three AA or AAA batteries you own: a new alkaline, an old alkaline and, if you have one, a rechargeable. Touch the red probe to the plus end and the black to the minus end, and write each voltage. Measure only; never join the ends together or open a battery. 3) In a table, write the voltages and compare them with the 1.5 V on the alkaline label (a rechargeable one is rated about 1.2 V, so it should read lower). 4) Write two sentences on what your numbers say about each battery. Keep the table.',
      link: 'https://phet.colorado.edu/en/simulations/battery-voltage',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem102-12',
    title: 'On the job: the process chemist’s hotter request',
    minutes: 14,
    goals: [
      'Say how temperature and pressure change both speed and yield',
      'Read a safety data sheet and handle a batch record honestly',
      'Calculate a percent yield and write a clear reply to a manager',
    ],
    steps: [
      {
        say: 'Today you are a process chemist at an ammonia plant. The manager comes in and says: our reactor is slow, can we just run it hotter?',
        board: {
          title: 'CHEM 102 · Lesson 12: The process chemist',
          lines: [
            'The case: “Can we just run it hotter?”',
            'Chemistry: rate against equilibrium, and a catalyst',
            'Documents: SDS, batch record, change request',
            'Result: a short reply the manager can act on',
          ],
        },
      },
      { say: 'A chemist splits that request in two. Does hotter make it faster? Yes. Does hotter change where it stops? That is the part that needs thought.' },
      {
        say: 'Ammonia formation gives off heat, so heating it pushes the balance back toward the reactants. Speed and yield pull against each other.',
        board: {
          title: 'Hotter: two effects',
          lines: [
            'N₂ + 3 H₂ ⇌ 2 NH₃    ΔH = −92 kJ  (exothermic)',
            'Rate: hotter is faster (more energetic collisions)',
            'Equilibrium: hotter shifts left, so K falls',
            'Cold: a good yield, but far too slow without help',
            'Hot: fast, but less ammonia at equilibrium',
          ],
        },
      },
      { say: 'Lesson eight’s crossover said the same: at standard conditions the reaction stops being favored past about 460 K. Heat helps speed, hurts yield.' },
      {
        say: 'So plants compromise with three tools. A catalyst, a moderate temperature, and pressure, and they recycle what has not reacted.',
        board: {
          title: 'How plants settle it',
          lines: [
            'Iron catalyst: speed without extra heat',
            'About 400 to 500 °C: a compromise',
            'About 150 to 300 atm: favors 2 mol over 4 mol of gas',
            'Cool the gas, take out liquid NH₃, recycle the rest',
            'Each pass converts only part; the recycle catches the rest',
          ],
        },
      },
      {
        check: {
          ask: 'Which single change raises both the rate and the equilibrium yield of ammonia?',
          replies: ['Raising the temperature', 'Adding more catalyst', 'Raising the pressure', 'Lowering the pressure'],
          right: 2,
          why: 'Higher pressure packs the gases closer, so collisions are more frequent, and it favors the side with fewer gas moles. A catalyst speeds things only. Heat lowers yield.',
        },
      },
      {
        check: {
          ask: 'A fresh catalyst is added to the reactor. What does it do to K?',
          replies: ['Nothing, it speeds both directions equally', 'It raises K', 'It lowers K', 'It doubles K'],
          right: 0,
          why: 'A catalyst lowers the hill both ways, so the balance point is the same. It only gets there sooner. K changes with temperature alone.',
        },
      },
      { say: 'So the honest answer to the manager is neither yes nor no. Hotter is faster but gives less. Here is what the plant should look at instead.' },
      { say: 'Before anyone touches a bottle of ammonia, the chemist reads the safety data sheet. Come to the fume hood and do it the way the plant requires.' },
      {
        lab: {
          title: 'Before you open the bottle',
          at: 1,
          intro: 'Come to the fume hood. Tobias has a bottle of ammonia solution for a bench test. Nobody opens it until the checks are done.',
          steps: [
            {
              do: 'Read section 2 of the safety data sheet',
              see: 'Hazard identification. The solution is corrosive to skin and eyes, harmful to breathe, and harmful to water life. The label’s signal word is Danger.',
            },
            {
              do: 'Check the hood’s sash and airflow',
              see: 'The airflow monitor shows green and the sash is at its marked height. Tobias says: if the alarm sounds, cap the bottle and step back.',
            },
            {
              do: 'Label the transfer bottle',
              see: 'Name, strength, date, your initials and the hazard symbol. An unlabeled bottle is thrown out, because nobody can tell what it holds.',
            },
            {
              do: 'Read section 4 for a splash in the eye',
              ask: 'What does first aid call for after a splash in the eye?',
              replies: ['Rinse at the eyewash for at least 15 minutes and get medical help', 'Wipe it with a dry tissue', 'Add drops of vinegar to cancel it', 'Wait to see if it stings'],
              right: 0,
              why: 'Flood with water for at least 15 minutes and get medical help. Never try to neutralize a chemical in the eye. The extra reaction can do more harm.',
            },
          ],
          record: 'In your own words: three things you check before you open a hazardous bottle.',
          after: 'The checks take two minutes. They have prevented a lot of accidents.',
        },
      },
      {
        say: 'Every batch a plant makes has a written record. It is the proof of what was done, and it is what an auditor reads when something goes wrong.',
        board: {
          title: 'The batch record',
          lines: [
            'Each step: amount, time, temperature',
            'The operator initials each line as it is done',
            'A deviation is written down, never quietly fixed',
            'Percent yield = actual ÷ theoretical × 100',
            'Someone else must be able to repeat the batch exactly',
          ],
        },
      },
      { say: 'Percent yield is how plants judge a batch. Theoretical is what the equation promises from the limiting reactant. Actual is what you weigh.' },
      { say: 'For example, 28.0 g of nitrogen is 1.00 mol. The equation gives up to 2.00 mol of NH₃ from it, which is 34.1 g. That is the theoretical yield.' },
      {
        solve: {
          title: 'Percent yield',
          prompt: 'A batch starts with 56.0 g N₂ (28.0 g/mol) and plenty of H₂. NH₃ is 17.03 g/mol. You weigh 54.5 g of ammonia at the end. What is the percent yield?',
          answer: 80,
          tolerance: 1,
          unit: '%',
          hints: [
            '56.0 g N₂ is 2.00 mol. The equation gives 2 NH₃ for every N₂, so up to 4.00 mol of NH₃.',
            'Theoretical = 4.00 × 17.03 = 68.1 g. Percent yield = 54.5 ÷ 68.1 × 100.',
          ],
          solution: '56.0 g ÷ 28.0 g/mol = 2.00 mol N₂, which can make 4.00 mol NH₃ = 4.00 × 17.03 = 68.1 g. Percent yield = 54.5 ÷ 68.1 × 100 = 80%.',
          after: '80% is a sensible number for a bench batch, since some stays unreacted or is lost in handling. A plant that recycles its gas does far better overall.',
        },
      },
      {
        check: {
          ask: 'While filling in a batch record you notice a reagent went in five minutes late. What do you do?',
          replies: ['Change the time written to match the plan', 'Leave it out, since the batch came out fine', 'Throw the batch away and say nothing', 'Write the deviation in the record and tell the supervisor'],
          right: 3,
          why: 'A record is only worth anything if it is true. A late step is usually harmless if it is written down and reviewed. A hidden change wrecks trust in every record.',
        },
      },
      { say: 'A plant never changes a process because one person asked. A change request records what, why, risks and who approved. You write the technical part.' },
      {
        code: {
          title: 'The reply to the manager',
          kind: 'write',
          prompt: 'Reply to the plant manager in four to eight sentences. Say that running hotter speeds up this exothermic reaction but lowers the yield, what to do instead, and what you recommend.',
          starter: '',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Mentions the yield', uses: 'yield', flags: 'i' },
            { name: 'Mentions temperature or heat', uses: 'temperature|hotter|heat', flags: 'i' },
            { name: 'Mentions the catalyst', uses: 'catalyst', flags: 'i' },
            { name: 'Mentions pressure', uses: 'pressure', flags: 'i' },
          ],
          hints: [
            'Say the two effects in plain words: hotter makes the reaction faster, but ammonia formation gives off heat, so hotter lowers the yield.',
            'Then give the alternatives (a better catalyst, higher pressure if the equipment allows) and say you will write a change request before anything changes.',
          ],
          solution: 'Hi Dana, running hotter would make the reaction faster, but it would also lower the yield. Ammonia formation gives off heat, so a higher temperature pushes the balance back toward nitrogen and hydrogen, and less ammonia is made per pass. I recommend we keep the temperature where it is and look at the catalyst bed, which may be tired, because a better catalyst speeds the reaction without hurting the yield. Higher pressure also helps both speed and yield, if the equipment allows it. I will put this in a change request with the numbers before we change anything.',
          review: 'The professor looks for both effects of heat, an alternative that helps, a clear recommendation, and the habit of writing the change down before acting, in plain words a manager can follow.',
          after: 'Notice that you said no to heat without saying no to the manager. That skill is worth a lot.',
        },
      },
      {
        note: {
          prompt: 'Write the two effects of raising the temperature on an exothermic reaction, one line each, in your own words.',
          example: 'Faster: more collisions are energetic enough. Lower yield: heat is a product, so the balance shifts back toward the reactants.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is unit three. Next you start a project of your own, one you can really do at home and keep.' },
    ],
    recap: [
      'Heating an exothermic reaction speeds it up but lowers its equilibrium yield. A catalyst gives speed without changing K.',
      'Higher pressure raises both rate and yield when the product side has fewer gas moles.',
      'Read the safety data sheet and run the hood checks before opening a bottle. Label every container.',
      'A batch record is true or it is worthless. Write deviations down. Percent yield = actual ÷ theoretical × 100.',
    ],
    words: [
      { term: 'exothermic', means: 'giving off heat; heating an exothermic equilibrium shifts it toward the reactants' },
      { term: 'percent yield', means: 'actual product divided by the theoretical product, times 100' },
      { term: 'batch record', means: 'the written record of every step, amount, time and temperature of one batch' },
      { term: 'deviation', means: 'anything done differently from the written procedure; it must be recorded' },
      { term: 'change request', means: 'a written proposal to alter a process, with the reason, the risks and the approvals' },
      { term: 'theoretical yield', means: 'the most product the equation allows from the limiting reactant' },
    ],
    homework: {
      deed: 'Fill in a batch record for something you cook',
      how: '1) Choose something you will really make, such as pancakes, bread or soup. 2) On one page, write a batch record: each ingredient with its amount, each step with the time and temperature, and a space for your initials. 3) Fill it in as you cook. Write down one deviation honestly, such as an ingredient added late. 4) At the end write the expected portions or weight against what you got, and the percent yield. Keep the page and a photo of the food. Be careful with hot pans and knives.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem102-13',
    title: 'Project: plan your fizz study',
    minutes: 13,
    goals: [
      'Turn a curiosity into a testable question and a prediction',
      'Name what you change, measure and keep fixed',
      'Plan a safe, repeatable data table of twelve trials',
    ],
    steps: [
      {
        say: 'Welcome to your project. You will run a real experiment at home, write it up and keep it. Today is the plan, and a good plan is half the work.',
        board: {
          title: 'CHEM 102 · Lesson 13: Plan your fizz study',
          lines: [
            'The project: temperature against a fizz tablet’s rate',
            'Lesson 13: plan it',
            'Lesson 14: run it',
            'Lesson 15: check and improve it',
            'Lesson 16: write it up and show it',
          ],
        },
      },
      { say: 'The question: how much does water temperature change how fast an effervescent tablet stops fizzing? It is cheap, safe, and uses units one and two.' },
      { say: 'A good question names one thing you change and one you measure. You change the water temperature. You measure the seconds until the fizzing stops.' },
      {
        say: 'Scientists give each of those a name. The thing you change is the independent variable, and the thing you measure is the dependent one.',
        board: {
          title: 'Variables',
          lines: [
            'Change (independent): water temperature, four settings',
            'Measure (dependent): seconds until fizzing stops',
            'Keep fixed (controls): tablet, 200 mL of water, same cup',
            'Same stop rule, same person, same stopwatch',
            'Repeat each setting three times: 12 trials',
          ],
        },
      },
      { say: 'Controls are everything you keep the same. If the tablet changed too, you could not say which change mattered. That is the rule of a fair test.' },
      {
        check: {
          ask: 'You time a whole tablet in warm water and a crushed tablet in cold water. What is the flaw?',
          replies: ['Two things changed, so you cannot tell which one caused the difference', 'Nothing: crushing is a control', 'Cold water is unsafe', 'You need more tablets'],
          right: 0,
          why: 'Temperature and surface both changed. Any difference in time could come from either. Change one thing at a time and hold the rest fixed.',
        },
      },
      { say: 'Now a hypothesis: a prediction that could be wrong. Use collision theory: warmer water means harder, faster collisions, so the time should drop.' },
      {
        say: 'Choose four temperatures that spread across a useful range. Use a thermometer in the cup, and never trust the tap.',
        board: {
          title: 'Four settings',
          lines: [
            'About 5 °C: cold water, ice taken out before the test',
            'About 20 °C: cool tap water',
            'About 35 °C: warm tap water',
            'About 45 °C: warm tap water, never hot',
            'Mix tap water to temperature; do not use a boiling kettle',
          ],
        },
      },
      { say: 'Safety first. Glasses on. Kettle water can scald, so use only warm tap water. Do not drink the test water, and keep tablets from children and pets.' },
      { say: 'Decide your stop rule now, in writing. Whatever it is, use the same rule every trial, or your times will not be comparable.' },
      {
        check: {
          ask: 'Which stop rule is best for the timer?',
          replies: ['When it feels mostly done', 'The moment the last bubble rises and the tablet is gone', 'When the water looks clear', 'After a fixed 60 seconds'],
          right: 1,
          why: 'A clear, visible event is repeatable. “Mostly done” and “looks clear” depend on mood. A fixed 60 seconds would measure nothing at all.',
        },
      },
      { say: 'Before the table, set up a bench the way a lab would. Come to the balance table, where Amara has cups, a measuring cylinder and a tube of tablets.' },
      {
        lab: {
          title: 'Setting up a fair test',
          at: 2,
          intro: 'Come to the balance table. Amara has four cups, a measuring cylinder, a stopwatch and a tube of effervescent tablets.',
          steps: [
            {
              do: 'Weigh each tablet on the balance',
              see: 'The four tablets weigh 4.02 g, 4.01 g, 4.05 g and 3.99 g. The spread is small, so tablets from one tube make a fair control.',
            },
            {
              do: 'Check why you weighed them',
              ask: 'Why weigh the tablets?',
              replies: ['To check that the controls match, so the test is fair', 'To make the tablets dissolve faster', 'To measure the temperature', 'There is no reason'],
              right: 0,
              why: 'If one tablet were twice as heavy, it would take longer for reasons unrelated to temperature. Similar tablets keep the comparison fair.',
            },
            {
              do: 'Measure 200 mL of water',
              see: 'Read the volume at the bottom of the curve of the water, with your eye level with the mark. Reading from above gives a wrong number.',
            },
            {
              do: 'Label the cups and the data sheet',
              see: 'Each cup is marked with its target temperature. The data sheet has a row for each temperature and three columns for the trials.',
            },
          ],
          record: 'In your own words: three things you kept the same, and why each one matters.',
          after: 'Fair tests are built before the first tablet is dropped. That is what you just did.',
        },
      },
      {
        say: 'Here is the data table you will fill in. One row for each temperature, three trials in each row, then the average and the rate.',
        board: {
          title: 'Your data table',
          lines: [
            'Temp (°C) | Trial 1 | Trial 2 | Trial 3 | Mean (s)',
            ' about 5  |  ___    |  ___    |  ___    |  ___',
            ' about 20 |  ___    |  ___    |  ___    |  ___',
            ' about 35 |  ___    |  ___    |  ___    |  ___',
            ' about 45 |  ___    |  ___    |  ___    |  ___',
          ],
        },
      },
      { say: 'Write the temperature you actually measure in each cup, not the one you aimed for. In a spreadsheet, that is a column of its own.' },
      {
        code: {
          title: 'Question and hypothesis',
          kind: 'write',
          prompt: 'Write the opening of your plan in two to five sentences: your question, what you change, what you measure, and a prediction with a reason.',
          starter: '',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Names temperature', uses: 'temperature', flags: 'i' },
            { name: 'Names the tablet', uses: 'tablet|fizz|effervescent', flags: 'i' },
            { name: 'Makes a prediction', uses: 'predict|expect|hypothesis', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|collid|energy|faster', flags: 'i' },
          ],
          hints: [
            'Start with the question: how does the temperature of the water change how long a fizz tablet takes to stop fizzing?',
            'Then say what you change and measure, and make a prediction that uses the word because and a reason from collision theory.',
          ],
          solution: 'My question is how the temperature of the water changes how long an effervescent tablet takes to stop fizzing. I will change the water temperature across four settings and measure the seconds until the last bubble rises. I predict the time will shrink as the water warms, because faster molecules collide harder and more often. I will keep the tablet, the 200 mL of water and the cup the same.',
          review: 'The professor looks for one clear question, what changes and what is measured, a prediction that could be wrong, and a reason for it, with the fixed things named.',
          after: 'If your result disagrees with your prediction, that is not failure. It is how real science finds something new.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must everything except the temperature stay the same?',
          look: ['fair', 'one thing', 'control', 'cause'],
          model: 'If more than one thing changes, you cannot tell which one caused the difference in time. Keeping the tablet, water volume and cup the same means any change in time is due to temperature alone.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time is run day. Your plan page, your table and your materials should be ready.' },
    ],
    recap: [
      'A good question names the one thing you change and the one thing you measure.',
      'Controls are the things you keep the same. A fair test changes only one variable at a time.',
      'Write a prediction with a reason, a safe set of settings, a stop rule and a table before you start.',
      'Record the temperature you measure, not the one you aimed for. Repeat each setting three times.',
    ],
    words: [
      { term: 'independent variable', means: 'the one thing you deliberately change in an experiment' },
      { term: 'dependent variable', means: 'the thing you measure to see the effect of the change' },
      { term: 'control', means: 'a condition you hold the same in every trial so the test is fair' },
      { term: 'hypothesis', means: 'a testable prediction, with a reason, that could turn out wrong' },
      { term: 'trial', means: 'one run of the experiment; repeat trials show how much results scatter' },
    ],
    homework: {
      deed: 'Write a one-page plan for your fizz study',
      how: '1) Get what you need: a tube of effervescent tablets (a vitamin or electrolyte tablet from a pharmacy; one brand only, and the water is never drunk), a thermometer (kitchen or aquarium), a phone stopwatch, four identical cups, a measuring jug, safety glasses. 2) On one page write your question, your prediction with a reason, what you change, measure and keep fixed, your stop rule, your four target temperatures and your safety notes. 3) Draw the data table, on paper or in a spreadsheet. 4) Ask one person to read it and say what is unclear. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem102-14',
    title: 'Project: run your trials',
    minutes: 13,
    goals: [
      'Run a trial the same careful way every time',
      'Record data honestly, as measured, the moment you see it',
      'Handle odd trials without hiding them',
    ],
    steps: [
      {
        say: 'Today is run day. You collect data. Careful beats fast: twelve clean trials are worth more than twenty rushed ones.',
        board: {
          title: 'CHEM 102 · Lesson 14: Run your trials',
          lines: [
            'Set up first: cups, thermometer, timer, glasses',
            'Bring the water to temperature, read it, then drop',
            'Start the clock as the tablet touches the water',
            'Stop at the last bubble; write the time at once',
            'Mix up the order of the temperatures',
          ],
        },
      },
      { say: 'Randomize the order. If you did all the cold ones first, a warming room or a tiring timer finger could look like a temperature effect. Mix them up.' },
      { say: 'Write each number the moment you see it. Memory is the worst instrument in the room. Include the units, and write anything odd beside it.' },
      {
        say: 'A trial has five steps, and the order does not change. Rehearse them once without a tablet before you start in real life.',
        board: {
          title: 'One trial, step by step',
          lines: [
            '1. Pour 200 mL of water into a cup',
            '2. Adjust the temperature; read the thermometer',
            '3. Glasses on; stopwatch ready',
            '4. Drop the tablet in and start the clock together',
            '5. Stop at the last bubble; write the time and temperature',
          ],
        },
      },
      { say: 'Keep the room and the cups steady. Do the runs in one sitting, if you can, so the tablets and the room are in the same state for every trial.' },
      { say: 'Safety pause. Glasses on, warm tap water only, wipe up spills so nobody slips, and pour the fizzy water down the sink. Do not drink it.' },
      { say: 'Do one practice trial now, at the demonstration table. Watch how Tobias runs it, and what he writes down.' },
      {
        lab: {
          title: 'Running one trial',
          at: 0,
          intro: 'Come to the demonstration table. Tobias has a cup, a thermometer, a stopwatch and a tablet. Watch one trial from start to finish.',
          steps: [
            {
              do: 'Pour 200 mL and read the thermometer',
              see: 'The thermometer reads 36 °C. The target was 35. A degree off is fine, but he writes down 36, the number he actually read.',
            },
            {
              do: 'Drop the tablet and start the clock together',
              see: 'A thick stream of bubbles rises. The tablet shrinks, the stream thins, and the last bubble breaks at 33 seconds. He stops the clock at once.',
            },
            {
              do: 'Record the result',
              ask: 'What goes in the data table?',
              replies: ['36 °C and 33 s', '35 °C and about half a minute', '33', '“Fast”'],
              right: 0,
              why: 'Record the real temperature, the real time and the units. A target, a guess or one word cannot be calculated with.',
            },
            {
              do: 'Run trial two at the same setting',
              see: 'This time the last bubble is at 35 seconds, and the water read 35 °C. Real trials never match exactly. Three of them show how big the scatter is.',
            },
          ],
          record: 'In your own words: the five steps of a trial, in order, and one reason the order matters.',
          after: 'Different times for the same setting are normal. Hiding them would be the mistake.',
        },
      },
      {
        say: 'Set up your sheet before you start. One row per setting, and the spreadsheet does the arithmetic as you type.',
        board: {
          title: 'Your sheet',
          lines: [
            'A: temperature (°C)    B, C, D: trials 1 to 3 (s)',
            'E: mean time  =AVERAGE(B2:D2)',
            'F: rate  =1/E2   (per second)',
            'One row per temperature setting',
            'G: notes, for anything odd',
          ],
        },
      },
      {
        check: {
          ask: 'The thermometer reads 38 °C, but your target setting was 35 °C. What do you write down?',
          replies: ['38 °C, because that is what was measured', '35 °C, the target', 'Nothing, you redo it until it is exactly 35', 'The average, 36.5 °C'],
          right: 0,
          why: 'Data is what you observed, not what you intended. A 38 °C trial is useful data. You can note it and keep going.',
        },
      },
      {
        check: {
          ask: 'On a trial the tablet snaps in two as it falls in. What do you do?',
          replies: ['Use the time anyway and say nothing', 'Note what happened and repeat the trial with a whole tablet', 'Delete it and tell no one', 'Count it twice'],
          right: 1,
          why: 'A trial that broke the plan is marked, with the reason, and redone. The note keeps your record honest, and the redo keeps the data fair.',
        },
      },
      {
        check: {
          ask: 'Why do you mix up the order of the temperatures instead of going cold to hot?',
          replies: ['It makes the data look random', 'It makes tablets fizz faster', 'So slow changes, like a warming room, do not look like a temperature effect', 'There is no reason'],
          right: 2,
          why: 'A drifting room, a tired thumb or a thinning tube of tablets could change times through the day. Mixing the order spreads those effects across all temperatures.',
        },
      },
      {
        say: 'A set of data is trustworthy when it follows a few habits. Check your own against this list while you work.',
        board: {
          title: 'What good data looks like',
          lines: [
            'Three trials per setting; none thrown away silently',
            'Temperatures as measured, not as planned',
            'Odd trials marked, with the reason',
            'Times in seconds, to the nearest second',
            'Units in every column heading',
          ],
        },
      },
      { say: 'Take one photo of your whole setup with the thermometer in view. It shows the next person exactly how you did it, and it goes in your portfolio.' },
      {
        solve: {
          title: 'The mean of three trials',
          prompt: 'Your three trials at 20 °C took 58 s, 62 s and 66 s. What is the mean time?',
          answer: 62,
          tolerance: 0.5,
          unit: 's',
          hints: [
            'Add the three times, then divide by 3.',
            '58 + 62 + 66 = 186. Divide by 3.',
          ],
          solution: '(58 + 62 + 66) ÷ 3 = 186 ÷ 3 = 62 s. The trials sit four seconds either side of the mean, which is a believable amount of scatter.',
          after: 'In a spreadsheet, =AVERAGE(B2:D2) does this for you. Do it by hand once so you know what it means.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will write down on every trial, and the one habit that will keep your data honest.',
          example: 'Temperature read, time to last bubble, anything odd. I write each number as soon as I see it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'If the numbers surprise you, do not fix them. A surprise is the most useful thing an experiment can give you. Write it down and check it next time.' },
      { say: 'When your twelve trials are in, next time you turn them into rates, find the weak spots and make the study better.' },
    ],
    recap: [
      'Do each trial the same five steps, with the real temperature read and the clock started as the tablet touches the water.',
      'Randomize the order of settings so slow changes do not pose as a temperature effect.',
      'Record what you measured, the moment you see it, with units, and mark odd trials with the reason. Never hide one.',
      'A spreadsheet takes the mean for you; know what it is doing.',
    ],
    words: [
      { term: 'randomize', means: 'mix up the order of trials so slow changes do not line up with one setting' },
      { term: 'mean', means: 'the average: the sum of the values divided by how many there are' },
      { term: 'scatter', means: 'how much repeated trials differ from one another' },
      { term: 'data', means: 'the numbers and notes you record while you work' },
    ],
    homework: {
      deed: 'Run your twelve trials and fill in the sheet',
      how: '1) Set out the cups, thermometer, stopwatch, tablets and glasses on a table that can get wet. 2) Rehearse one trial without a tablet. 3) Run the twelve trials in mixed order. For each, read the thermometer, drop the tablet, start the clock, stop at the last bubble, and write the temperature and time at once. Use warm tap water, never hot, and do not drink it. 4) Type the numbers into a spreadsheet with a notes column, and take one photo of your setup. Keep both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem102-15',
    title: 'Project: check your numbers and improve it',
    minutes: 14,
    goals: [
      'Average, check the scatter and turn times into rates',
      'Chart rate against temperature and read the trend',
      'Name the biggest errors and fix one',
    ],
    steps: [
      {
        say: 'Now you have numbers, and numbers can mislead. Today you check them, turn them into rates, find the weak spots and make the study better.',
        board: {
          title: 'CHEM 102 · Lesson 15: Check and improve',
          lines: [
            'Average the trials; look at the scatter',
            'Rate = 1 ÷ time, so bigger means faster',
            'Chart rate against temperature',
            'Name the errors and fix the biggest one',
          ],
        },
      },
      { say: 'Start with the scatter. Three trials within a few seconds of each other are trustworthy. One far from the others needs a look before you average it.' },
      {
        say: 'Here are sample data, made up for this lesson. Yours will differ, and that is fine. Check the means yourself.',
        board: {
          title: 'Example data (made up)',
          lines: [
            '5 °C:  120, 118, 116  →  mean 118 s',
            '20 °C:  60,  62,  64  →  mean 62 s',
            '35 °C:  31,  33,  35  →  mean 33 s',
            '45 °C:  21,  24,  27  →  mean 24 s',
            'Rate = 1 ÷ mean:  0.0085, 0.016, 0.030, 0.042 per s',
          ],
        },
      },
      { say: 'Why rate and not time? Time falls as things speed up, which feels backward. Rate, 1 divided by time, rises with temperature, as rates do.' },
      {
        solve: {
          title: 'From times to a rate',
          prompt: 'Your three trials at 35 °C took 31 s, 33 s and 35 s. What is the rate, 1 divided by the mean time, in per second?',
          answer: 0.0303,
          tolerance: 0.0005,
          unit: 'per s',
          hints: [
            'Find the mean time first: 31 + 33 + 35 = 99, and 99 ÷ 3 is the mean.',
            'The mean is 33 s. Now divide 1 by 33.',
          ],
          solution: 'Mean = 99 ÷ 3 = 33 s. Rate = 1 ÷ 33 = 0.0303 per second. It means about 3% of the tablet’s fizzing is done each second.',
          after: 'In your sheet, the formula =1/E2 does this for every row at once.',
        },
      },
      {
        check: {
          ask: 'Your three trials at one temperature took 60 s, 62 s and 95 s. What is the best next step?',
          replies: ['Average all three and move on', 'Look into what happened in the 95 s trial, and repeat it', 'Delete it and say nothing', 'Replace it with 61 s'],
          right: 1,
          why: 'An odd value is a clue, not an inconvenience. Maybe the tablet stuck to the cup. Check, repeat and note it. Removing it silently, or changing it, would be dishonest.',
        },
      },
      {
        say: 'Chart it. Temperature goes on the horizontal axis and rate on the vertical, both labeled with units. Plot the means.',
        board: {
          title: 'The chart',
          lines: [
            'x-axis: temperature (°C). y-axis: rate (per s)',
            'Plot the four means. Title it plainly.',
            'A smooth curve, not a ruler line through every dot',
            'Rate climbs faster at higher temperature',
            'Per 10 °C: (0.042 ÷ 0.0085)^(10/40) is about 1.5',
          ],
        },
      },
      { say: 'Do not draw the curve through your dots exactly. The line shows the trend the dots suggest, and each dot has its own small scatter.' },
      { say: 'From lesson five: many reactions go two to three times faster for each 10 °C. Compare your number with that honestly. If yours is lower, ask why.' },
      {
        solve: {
          title: 'The factor per 10 °C',
          prompt: 'The rate rose from 0.0085 per s at 5 °C to 0.042 per s at 45 °C. By what factor did it rise for each 10 °C step? Give it to two decimals.',
          answer: 1.49,
          tolerance: 0.03,
          hints: [
            'The whole rise is 0.042 ÷ 0.0085, about 4.94 times. How many 10 °C steps go from 5 to 45 °C?',
            'There are four steps, so each multiplies the rate by the fourth root of 4.94. That is a square root taken twice.',
          ],
          solution: 'Overall rise = 0.042 ÷ 0.0085 = 4.94. From 5 to 45 °C is four steps of 10 °C. Each step is 4.94^(1/4) = 1.49 times.',
          after: 'About 1.5 times per 10 °C. A bit gentler than the rough rule, which is only a rule of thumb.',
        },
      },
      {
        say: 'Every real measurement has errors. Your job is to name the big ones and say which way they push.',
        board: {
          title: 'Sources of error',
          lines: [
            'Water temperature drifts while the tablet dissolves',
            'Timer start and stop: about a quarter of a second each',
            'Tablets differ a little; the cup changes the mixing',
            'Stirring or swirling: keep it the same, or none',
            'Systematic error shifts all results; random scatters them',
          ],
        },
      },
      {
        check: {
          ask: 'Your thermometer reads 2 °C too low in every measurement. What kind of error is it?',
          replies: ['A random error that averages out', 'A systematic error: it shifts every reading the same way', 'A mistake in the equation', 'Not an error, because it is consistent'],
          right: 1,
          why: 'A systematic error shifts everything the same direction, so more trials will not fix it. A better or checked thermometer would. Random errors scatter and do average out.',
        },
      },
      { say: 'You do not remove every error. You name the big ones, fix the biggest cheaply, and test whether it helped. One setting rerun is enough.' },
      { say: 'Try that now at the balance table. Amara will rerun one setting after a fix, and you compare the scatter.' },
      {
        lab: {
          title: 'Testing a fix',
          at: 2,
          intro: 'Come to the balance table. Amara noticed that her times at one setting scattered widely. She will test one fix and compare.',
          steps: [
            {
              do: 'Run three trials in a dry cup',
              see: 'The times are 61 s, 66 s and 58 s. That is a spread of 8 seconds, wider than the other settings.',
            },
            {
              do: 'Rinse the cup in water at the target temperature, then rerun',
              see: 'This time the times are 60 s, 61 s and 62 s. The spread is only 2 seconds. Her fix was a small, cheap change.',
            },
            {
              do: 'Explain the smaller spread',
              ask: 'What does the smaller spread tell you?',
              replies: ['The fix removed an error source: the cup was changing the water temperature', 'The tablets got faster', 'The thermometer was wrong'],
              right: 0,
              why: 'A cup at room temperature warms or cools the water a little before the tablet goes in. Rinsing it first removes that effect, so the trials agree.',
            },
            {
              do: 'Write down what you changed and why',
              see: 'She notes the change, the reason and the new spread. A study that explains how it improved is more believable than one that hides its first try.',
            },
          ],
          record: 'In your own words: one error in your own study, which way it pushes, and one cheap way to reduce it.',
          after: 'Improving a measurement is the real work of experimental science.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether an odd trial may be dropped from the average?',
          look: ['reason', 'record', 'repeat', 'explain'],
          model: 'Find out why it was odd. If something clearly went wrong, like a broken tablet, mark the trial with the reason and repeat it. Say so in the report. Never drop a number only because it is inconvenient.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep your first version of the sheet. When you change something, save a copy and note what changed. Nobody trusts data with no history.' },
      { say: 'Next time you finish: a one-page report, a line for your résumé, and a thirty-second way to tell the story.' },
    ],
    recap: [
      'Average the trials, look at the scatter, and investigate any odd one honestly before deciding.',
      'Use rate = 1 ÷ time. Chart rate against temperature with labeled axes and a smooth curve.',
      'The factor per 10 °C is the overall ratio raised to the power 10 over the temperature span. Compare it with the rough rule.',
      'Name the biggest errors, say which way they push, fix one cheaply and rerun a setting to see if it helped.',
    ],
    words: [
      { term: 'outlier', means: 'a result far from the others; look for the cause before deciding what to do with it' },
      { term: 'systematic error', means: 'an error that pushes every measurement the same way, such as a miscalibrated thermometer' },
      { term: 'random error', means: 'scatter that goes both ways and averages out over repeated trials' },
      { term: 'trend', means: 'the overall direction the data takes, such as rate rising with temperature' },
    ],
    homework: {
      deed: 'Turn your data into rates, a chart and a fix',
      how: '1) In your spreadsheet, take the mean of each setting and the rate 1 ÷ mean. Mark any odd trial with the reason. 2) Make a chart of rate against temperature with labeled axes and a title. 3) Work out the factor per 10 °C from your lowest and highest settings. 4) Write down your three biggest sources of error and which way each pushes. 5) Make one cheap fix and rerun one setting three times, in warm tap water only, and note whether the scatter shrank. Keep the sheet and the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem102-16',
    title: 'Project: write it up and show it',
    minutes: 14,
    goals: [
      'Write a one-page report with a conclusion your data supports',
      'Name the project on a résumé and in a portfolio',
      'Tell the story in thirty seconds, and know what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. You finish the study and show it. A result nobody can read is a result nobody can use, so today you write it up on one page.',
        board: {
          title: 'CHEM 102 · Lesson 16: Write it up and show it',
          lines: [
            'One page: question, method, data, result, limits',
            'A chart that stands on its own',
            'A résumé line and a thirty-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'A lab report has a standard shape because readers skim. They want the question, how you did it, what you found, and how far to trust it.' },
      {
        say: 'Here is the page, top to bottom. Keep each part short. If a part grows long, the reader stops reading.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: plain words for what you studied',
            'Question and hypothesis: two sentences',
            'Method: what you changed, measured and kept fixed',
            'Results: table of means, a chart, one sentence of trend',
            'Conclusion and limits: what you found, what could be off',
          ],
        },
      },
      { say: 'The conclusion answers the question with a number and a limit. Say only what your data supports, and say it the way your own numbers read.' },
      {
        check: {
          ask: 'Which conclusion do four temperatures and twelve trials best support?',
          replies: ['Heat always makes every reaction faster by exactly 1.5 times per 10 °C', 'Tablets fizz faster in summer', 'Between 5 and 45 °C, my trials showed the fizz rate rising about 1.5 times per 10 °C', 'Temperature does not matter'],
          right: 2,
          why: 'It says what was measured, over what range, in these trials. The others claim far more than the data can show, or contradict it.',
        },
      },
      { say: 'Be honest about limits. Four temperatures and one brand of tablet say nothing about every reaction. Naming limits makes readers trust the rest.' },
      {
        solve: {
          title: 'How big is the scatter?',
          prompt: 'Three trials at 35 °C took 31 s, 33 s and 35 s. Their mean is 33 s. The scatter is half the range, 2 s. What is the scatter as a percent of the mean?',
          answer: 6.1,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The range is 35 − 31 = 4 s, and half of that is 2 s.',
            '2 ÷ 33 × 100.',
          ],
          solution: 'Range = 35 − 31 = 4 s, half is 2 s. 2 ÷ 33 = 0.0606, so the scatter is about 6% of the mean. The report says: 33 s, give or take 2 s.',
          after: 'A number with its scatter beside it is a number a reader can trust.',
        },
      },
      {
        say: 'Now to show it. A project is only worth something on a résumé if it sounds like work. A strong line starts with a verb and has a number.',
        board: {
          title: 'Show it',
          lines: [
            'Résumé: a strong verb, what you did, a number',
            'Designed and ran a 12-trial experiment on temperature and rate',
            'Charted rate against temperature in a spreadsheet',
            'Portfolio: the one-page PDF and the sheet, with your name',
            'Interview: question, what you did, result, what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['Responsible for a science project', 'Did chemistry stuff', 'Interested in science', 'Designed and ran a 12-trial experiment on temperature and rate in a spreadsheet'],
          right: 3,
          why: 'It starts with a strong verb, says what was done, and gives a number and a tool. The others tell the reader nothing they can picture.',
        },
      },
      { say: 'In an interview, tell it in thirty seconds. The question, what you changed and kept fixed, the result with a number, and one thing you would improve.' },
      {
        check: {
          ask: 'An interviewer asks, “What would you change next time?” What is the best answer?',
          replies: ['Nothing, it was perfect', 'It was someone else’s fault', 'I do not remember', 'A specific limit and its fix, such as a digital thermometer and more temperature settings'],
          right: 3,
          why: 'A named limit and a fix show that you can judge your own work. That is exactly what an employer wants from a scientist or a technician.',
        },
      },
      { say: 'Practice makes it easy. Say it aloud to a mirror or a friend once, and cut any sentence that you stumble over.' },
      { say: 'Write your story now. Plain words, in the first person. It is the answer you will actually give when someone asks about your project.' },
      {
        code: {
          title: 'Your thirty-second answer',
          kind: 'write',
          prompt: 'Write what you would say in an interview in four to seven sentences: your question, what you changed and kept fixed, a result, and one thing you would improve.',
          starter: '',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names temperature', uses: 'temperature', flags: 'i' },
            { name: 'Gives a result', uses: 'found|result|rate', flags: 'i' },
            { name: 'Names something to improve', uses: 'improve|next time|would', flags: 'i' },
            { name: 'Names what was kept the same', uses: 'same|fixed|control', flags: 'i' },
          ],
          hints: [
            'Open with the question in one sentence, then what you changed and what you held the same.',
            'Give one result with a number from your own data, then close with the one thing you would do better next time.',
          ],
          solution: 'I wanted to know how water temperature changes how fast a fizz tablet dissolves. I changed the temperature across four settings from about 5 to 45 °C and kept the tablet, the water volume and the cup the same. I ran three trials at each setting and timed the last bubble. I found the rate rose about 1.5 times for every 10 degrees. Next time I would use a digital thermometer and more settings, because mine only read to the nearest degree.',
          review: 'The professor looks for a clear question, the controls named, a result with a number, and an honest improvement, told in plain, first-person sentences that fit in thirty seconds.',
          after: 'Say it out loud once or twice. Spoken, it should take about thirty seconds.',
        },
      },
      {
        say: 'Where next? CHEM 201 is organic chemistry. CHEM 302, analytical chemistry, is measurement and error: the very skills of this project.',
        board: {
          title: 'What to learn next',
          lines: [
            'CHEM 201: organic chemistry, the chemistry of carbon',
            'CHEM 302: analytical chemistry, measurement and error',
            'A spreadsheet course: charts and formulas',
            'A school science fair, or a lab job or internship',
          ],
        },
      },
      { say: 'The design is portable. Change concentration, surface area or a catalyst instead of temperature. A new question is a new project, built the same way.' },
      {
        note: {
          prompt: 'Write one résumé bullet for your project. Start with a strong verb and include a number from your own study.',
          example: 'Designed and ran a 12-trial experiment on temperature and reaction rate; analyzed the data in a spreadsheet.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is your project, and unit four. You have planned, run, checked and shown real chemistry. Next in this room: carbon, the chemistry of life.' },
    ],
    recap: [
      'A one-page report: title, question, method, results with a table and chart, a conclusion, and limits.',
      'Conclude only what the data supports, with the range and the scatter, and name the limits honestly.',
      'A strong résumé line has a verb, what you did and a number. Keep the page and the sheet in a portfolio.',
      'Tell the story in thirty seconds, including one thing you would improve. Ask a real person to read the page.',
    ],
    words: [
      { term: 'conclusion', means: 'the answer to your question, with a number and a limit, supported only by your data' },
      { term: 'limitation', means: 'a reason the result may be off or may not apply more widely' },
      { term: 'portfolio', means: 'a collection of your work, such as reports and charts, that you can show to others' },
      { term: 'résumé bullet', means: 'one line of a résumé that starts with a verb and says what you did, with a number' },
    ],
    homework: {
      deed: 'Write the one-page report and show it to a person',
      how: '1) Write your one-page report with a title, your question and prediction, your method, a table of means, your chart, a conclusion with a number and the scatter, and your limits. 2) Save it as a PDF with your name and the date. 3) Write one résumé bullet and a thirty-second spoken answer for your project. 4) Send the PDF to a real person, such as a teacher, a friend or a family member, and ask what is unclear. Keep the PDF, the sheet and their reply as your portfolio piece.',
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
  {
    ask: 'Doubling [X] doubles the rate, and tripling [Y] makes the rate nine times larger. What is the overall order of the reaction?',
    replies: ['1', '2', '3', '6'],
    right: 2,
    why: 'Doubling X gives ×2, so m = 1. Tripling Y gives ×9, so 3ⁿ = 9 and n = 2. The overall order is 1 + 2 = 3.',
  },
  {
    ask: 'A first-order reaction has a half-life of 10 minutes. How long does it take for 0.80 M to fall to 0.10 M?',
    replies: ['30 minutes', '20 minutes', '40 minutes', '80 minutes'],
    right: 0,
    why: 'From 0.80 to 0.10 is three halvings: 0.80, 0.40, 0.20, 0.10. Three half-lives of 10 minutes is 30 minutes.',
  },
  {
    ask: 'What is the equilibrium constant expression for C(s) + CO₂(g) ⇌ 2 CO(g)?',
    replies: ['[CO] ÷ [CO₂]', '[CO]² ÷ ([C][CO₂])', '[CO]² ÷ [C]', '[CO]² ÷ [CO₂]'],
    right: 3,
    why: 'Pure solids are left out, and CO is squared for its coefficient. That leaves [CO]² over [CO₂].',
  },
  {
    ask: 'What is the pH of 0.10 M of a weak acid with Ka = 1.0 × 10⁻⁶? Use x = √(Ka × C).',
    replies: ['1.00', '3.50', '5.00', '6.00'],
    right: 1,
    why: 'x = √(1.0 × 10⁻⁶ × 0.10) = √(1.0 × 10⁻⁷) = 3.2 × 10⁻⁴ M. pH = −log(3.2 × 10⁻⁴) = 3.50. It is a weak acid, so not 1.00.',
  },
  {
    ask: 'A 1.0 L buffer has 0.20 mol HA and 0.20 mol A⁻, with pKa 6.00. You add 0.040 mol of NaOH. What is the new pH?',
    replies: ['5.82', '6.00', '6.18', '6.40'],
    right: 2,
    why: 'NaOH turns HA into A⁻: HA = 0.16 mol, A⁻ = 0.24 mol. pH = 6.00 + log(0.24 ÷ 0.16) = 6.00 + 0.18 = 6.18.',
  },
  {
    ask: 'In a pool, HOCl ⇌ H⁺ + OCl⁻ has a pKa of about 7.5. At pH 7.5, what fraction of the free chlorine is HOCl?',
    replies: ['50%', '10%', '90%', '25%'],
    right: 0,
    why: 'When pH equals pKa, the log is zero and acid and base are equal. Half is HOCl, the strong disinfecting form.',
  },
  {
    ask: 'A reaction has ΔH = +40 kJ and ΔS = +100 J/K. At about what temperature does it become spontaneous?',
    replies: ['0.4 K', '40 K', '400 K', '4000 K'],
    right: 2,
    why: 'The crossover is T = ΔH ÷ ΔS. In joules, 40,000 ÷ 100 = 400 K. Above that, −TΔS wins and ΔG is negative.',
  },
  {
    ask: 'In a hospital lab, the control sample for a blood gas analyzer reads outside its allowed range. What should the technician do?',
    replies: ['Report patient results with a note', 'Hold patient results, fix the problem, rerun the control and log it', 'Change the control’s printed value to match', 'Run the patient samples faster'],
    right: 1,
    why: 'A failed control means the analyzer cannot be trusted. Patient results wait until it is fixed and passes, and the whole event goes in the log.',
  },
  {
    ask: 'A batch should make 40.0 g of product in theory. You weigh 30.0 g at the end. What is the percent yield?',
    replies: ['25%', '33%', '133%', '75%'],
    right: 3,
    why: 'Percent yield = actual ÷ theoretical × 100 = 30.0 ÷ 40.0 × 100 = 75%. Dividing the other way gives 133%, which is impossible here.',
  },
  {
    ask: 'In a fizz-tablet study, why do you change only the water temperature and keep the tablet, water volume and cup the same?',
    replies: ['To make the experiment look neat', 'So any change in the time can be blamed on temperature alone', 'Because tablets only work in 200 mL', 'To make the tablets fizz longer'],
    right: 1,
    why: 'If several things changed at once, you could not tell which one caused the difference. Fixing the rest isolates the effect of temperature.',
  },
];
