// CE 302 — Geotechnical Engineering. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders’ Yard. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce302-1',
    title: 'What soil is: grain size, classification, compaction',
    minutes: 14,
    goals: [
      'Run a sieve analysis and read D10, D30 and D60 from it',
      'Classify a soil by the Unified Soil Classification System',
      'Explain compaction and compute relative compaction',
    ],
    steps: [
      {
        say: 'Welcome to Geotechnical Engineering. Everything built sits on soil or rock. Before you can predict what the ground will do, you must say what it is.',
        board: {
          title: 'What Soil Is',
          lines: [
            'Soil: grains, water and air',
            'Grain size: gravel, sand, silt, clay',
            'Classification: one name everyone understands',
            'Compaction: making fill strong',
          ],
        },
      },
      { say: 'Soil is a pile of grains with water and air in the gaps. We name it by how big its grains are, and by how its smallest grains behave when wet.' },
      {
        say: 'The standard system is the Unified Soil Classification System, USCS. It starts with grain size and the sieve.',
        board: {
          title: 'Grain Sizes (USCS)',
          lines: [
            'Gravel: larger than 4.75 mm (held on the #4 sieve)',
            'Sand: 4.75 mm down to 0.075 mm (#4 to #200)',
            'Fines: smaller than 0.075 mm, silt and clay',
            'The #200 sieve has openings of 0.075 mm',
          ],
        },
      },
      { say: 'A sieve analysis shakes dry soil through stacked screens, coarsest on top. You weigh what each holds and work out the percent passing each size.' },
      {
        say: 'Plot percent passing against grain size and read off three sizes. D10 is the size that 10% of the soil is finer than. D30 and D60 are the same idea.',
        board: {
          title: 'Reading the Curve',
          lines: [
            'D10, D30, D60: sizes with 10%, 30%, 60% finer',
            'Uniformity: Cu = D60 ÷ D10',
            'Curvature: Cc = D30² ÷ (D10 × D60)',
            'Example: D10 = 0.15, D30 = 0.45, D60 = 1.2 mm',
            'Cu = 8.  Cc = 0.2025 ÷ 0.18 = 1.1',
          ],
        },
      },
      { say: 'Cu says how wide the range of sizes is. A beach is nearly one size, Cu about 2. A mix from pebbles to dust has a big Cu. Wide mixes pack tightly.' },
      {
        say: 'Soils with more than half retained on the #200 are coarse. Gravel or sand, and well graded or poorly graded, give the symbol.',
        board: {
          title: 'Coarse Soils: Well or Poorly Graded',
          lines: [
            'W (well graded): Cc from 1 to 3, and Cu ≥ 4 gravel, ≥ 6 sand',
            'P (poorly graded): fails either test',
            'Fines under 5%: GW, GP, SW, SP',
            'Fines over 12%: GM, GC, SM, SC (silty or clayey)',
            'Between 5% and 12%: dual symbols, like SP-SM',
          ],
        },
      },
      {
        check: {
          ask: 'A sand has less than 5% fines, with D10 = 0.2 mm, D30 = 0.5 mm and D60 = 1.0 mm. What is its USCS symbol?',
          replies: ['SW', 'SP', 'SM', 'GP'],
          right: 1,
          why: 'Cu = 1.0 ÷ 0.2 = 5, below the 6 a sand needs. Cc = 0.5² ÷ (0.2 × 1.0) = 1.25, which is fine, but one failure is enough. Poorly graded sand: SP.',
        },
      },
      {
        say: 'Sieves cannot tell silt from clay. Both pass the #200. Clay is sticky and plastic when wet. The Atterberg limits measure that with water content.',
        board: {
          title: 'Fine Soils: Atterberg Limits',
          lines: [
            'Liquid limit LL: water content where soil starts to flow',
            'Plastic limit PL: where it crumbles as a rolled thread',
            'Plasticity index PI = LL − PL',
            'A-line: PI = 0.73 (LL − 20). Above is clay, below is silt',
            'LL under 50: low plasticity (L). 50 or more: high (H)',
          ],
        },
      },
      {
        check: {
          ask: 'A fine soil has LL = 52 and PL = 24. The A-line at LL 52 is PI = 23.4. What is its symbol?',
          replies: ['ML', 'CL', 'CH', 'MH'],
          right: 2,
          why: 'PI = 52 − 24 = 28, above the A-line value of 23.4, so it is a clay. LL is 50 or more, so high plasticity: CH, a fat clay.',
        },
      },
      { say: 'How do we know what is down there? A rig takes samples and counts blows of a 140 pound hammer to drive a tube a foot: the standard penetration test.' },
      {
        say: 'Fill must be compacted, or it will settle later. The Proctor test finds the best water content for a soil.',
        board: {
          title: 'Compaction: The Proctor Test',
          lines: [
            'Same soil, same effort, different water contents',
            'Too dry: friction holds grains apart',
            'Too wet: water fills the gaps instead of grains',
            'Peak: maximum dry density at optimum moisture',
            'Field spec often 95% of the lab maximum',
          ],
        },
      },
      { say: 'Dry density is the weight of solids per volume of soil. Relative compaction is field dry density divided by the same soil’s lab maximum, as a percent.' },
      { pause: 'Any questions so far? Classification is a lot of symbols, and it is fair to ask for the pattern again.' },
      {
        lab: {
          title: 'A sieve analysis of sand',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has a stack of sieves and 500 grams of dry sand. Let’s see what it is.',
          steps: [
            {
              do: 'Stack the sieves, coarse on top, and shake',
              see: 'Sieves #4, #10, #40, #100 and #200 sit above a pan. Ten minutes on the shaker, and the sand has sorted itself by size.',
            },
            {
              do: 'Weigh what each sieve holds',
              see: 'Retained: #4 holds 5 g, #10 holds 25 g, #40 holds 170 g, #100 holds 225 g, #200 holds 55 g, and the pan holds 20 g. Total 500 g.',
            },
            {
              do: 'Find the percent passing the #200',
              ask: 'The pan holds 20 g of the 500 g. What percent passes the #200 sieve?',
              replies: ['4%', '20%', '11%'],
              right: 0,
              why: 'The pan has everything finer than 0.075 mm: 20 ÷ 500 = 4%. The 11% option is what the #200 sieve held back, 55 ÷ 500.',
            },
            {
              do: 'Plot the curve and read the sizes',
              see: 'Percent passing: #4 99%, #10 94%, #40 60%, #100 15%, #200 4%. The curve gives D10 near 0.11 mm, D30 near 0.21 mm and D60 near 0.43 mm: a fine, even sand.',
            },
            {
              do: 'Classify it',
              ask: 'Cu = 0.43 ÷ 0.11, about 3.9, and Cc is a bit under 1. Fines are 4%. What is the symbol?',
              replies: ['SW', 'SP', 'SM'],
              right: 1,
              why: 'Under 5% fines, so it is SW or SP. A sand needs Cu of at least 6 and Cc from 1 to 3 to be well graded. This one is too uniform: poorly graded sand, SP.',
            },
          ],
          record: 'In your own words: what a sieve test tells you about a soil, and what it cannot tell you about fines.',
          after: 'The sieve stack is one of the oldest tools in soil testing, and still the first test on most jobs.',
        },
      },
      { say: 'Now compaction in the field. Specs often say 95%. Run the numbers on a real-looking test.' },
      {
        solve: {
          title: 'Relative compaction',
          prompt: 'The lab’s maximum dry density for a soil is 114 pcf. A field test on the new fill measures 108 pcf. What is the relative compaction, in percent?',
          answer: 94.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Relative compaction = field dry density ÷ lab maximum.',
            '108 ÷ 114 = 0.947, then multiply by 100.',
          ],
          solution: 'Relative compaction = 108 ÷ 114 = 0.947, or 94.7%. If the spec is 95%, this test fails by a hair, and the contractor must roll the area again and retest.',
          after: '94.7% against a 95% spec: so close and still a fail. The line is the line.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a soil is named (coarse or fine, graded or plastic), and what compaction does for a fill.',
          example: 'Coarse soils are named by sieve and gradation, fines by Atterberg limits. Compaction squeezes out air so the fill is dense and stiff and does not settle later.',
        },
      },
      { say: 'A name like SP or CH says a great deal to another engineer. It is the shared language of the ground.' },
    ],
    recap: [
      'Gravel is above 4.75 mm, sand is 4.75 to 0.075 mm, and fines (silt and clay) pass the #200 sieve.',
      'Cu = D60 ÷ D10 and Cc = D30² ÷ (D10 × D60); a sand is well graded if Cu ≥ 6 and Cc is 1 to 3.',
      'Fine soils are named from LL and PI against the A-line: above is clay (C), below is silt (M); LL of 50 or more is high (H).',
      'Compaction peaks at an optimum water content; relative compaction is field dry density ÷ lab maximum.',
    ],
    words: [
      { term: 'sieve analysis', means: 'shaking soil through stacked screens to find its grain-size distribution' },
      { term: 'percent passing', means: 'the share of the soil by weight finer than a given size' },
      { term: 'well graded', means: 'a wide, smooth range of grain sizes, with Cc from 1 to 3' },
      { term: 'liquid limit and plastic limit', means: 'the water contents where a soil begins to flow and where it stops being moldable' },
      { term: 'plasticity index (PI)', means: 'the liquid limit minus the plastic limit' },
      { term: 'optimum moisture content', means: 'the water content at which a soil compacts to its greatest dry density' },
      { term: 'relative compaction', means: 'field dry density divided by the lab maximum, as a percent' },
    ],
    homework: {
      deed: 'Run a jar test on a soil sample from your yard',
      how: 'Fill a tall clear jar a third full with soil from your yard (remove roots and stones), add water almost to the top and a teaspoon of dish soap, and shake well for a minute. Set it down and mark the layers at one minute (sand), two hours (silt) and the next day (clay). Measure each layer’s thickness and estimate the percent sand, silt and clay of the sample.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce302-2',
    title: 'Water in the ground: effective stress and seepage',
    minutes: 14,
    goals: [
      'Compute total stress, pore pressure and effective stress at a depth',
      'Use Darcy’s law to find flow through a soil',
      'Explain why upward seepage can make sand lose its strength',
    ],
    steps: [
      {
        say: 'Soil without water is easy. Most soil has water in it, and the water changes how strong the ground is. Today: why, and how to count it.',
        board: {
          title: 'Water in the Ground',
          lines: [
            'Total stress, pore pressure, effective stress',
            'Terzaghi: σ′ = σ − u',
            'Seepage: Darcy’s law',
            'When upward flow lifts the ground',
          ],
        },
      },
      { say: 'Below the water table the gaps between grains are full of water. The water pushes in every direction, and its pressure grows with depth.' },
      {
        say: 'Three stresses matter. The grains feel only the last one, and that is the one that makes soil strong.',
        board: {
          title: 'Three Stresses',
          lines: [
            'Total stress σ: weight of everything above, per area',
            'Pore pressure u = γw × depth below the water table',
            'γw = 62.4 lb/ft³ for water',
            'Effective stress σ′ = σ − u',
            'The grains feel σ′. That is what holds the soil up.',
          ],
        },
      },
      { say: 'Karl Terzaghi, the father of soil mechanics, showed in the 1920s that strength and squeezing follow effective stress. Water has no friction.' },
      {
        say: 'Here is one with numbers. Take your time with each line.',
        board: {
          title: 'Worked: Stress at 25 ft',
          lines: [
            'Water table at 10 ft. Moist soil above: 115 lb/ft³',
            'Saturated soil below: 125 lb/ft³. Find σ′ at 25 ft.',
            'σ = 10(115) + 15(125) = 1,150 + 1,875 = 3,025 psf',
            'u = 15 × 62.4 = 936 psf',
            'σ′ = 3,025 − 936 = 2,089 psf',
          ],
        },
      },
      { say: 'A shortcut: below the water table use the submerged weight, γsat − γw. Here 125 − 62.4 = 62.6. Then 1,150 + 15 × 62.6 = 2,089, with no u needed.' },
      {
        check: {
          ask: 'The water table rises from 20 ft deep to 5 ft deep. What happens to the effective stress at 30 ft deep?',
          replies: [
            'It rises, because wet soil is heavier',
            'It drops, because pore pressure rises more than total stress',
            'It stays the same',
          ],
          right: 1,
          why: 'Total stress rises a little (saturated soil weighs more). But u rises by 62.4 × 15 = 936 psf, far more. Net effective stress falls. A rising water table weakens ground.',
        },
      },
      {
        say: 'Water also moves through soil. It flows from high head to low head. Head is energy: elevation plus pressure. Darcy found in 1856 how fast.',
        board: {
          title: 'Darcy’s Law',
          lines: [
            'Hydraulic gradient i = Δh ÷ L (head lost per length)',
            'Velocity v = k × i.  Flow Q = k × i × A',
            'k: permeability. Clean sand about 10⁻² cm/s',
            'Clay: below 10⁻⁷ cm/s, 100,000 times slower or more',
            'Same units for k, v and the area, or the answer is junk',
          ],
        },
      },
      {
        check: {
          ask: 'Two same-sized samples carry the same head difference. One is sand, k = 10⁻² cm/s. One is clay, k = 10⁻⁷ cm/s. Which passes more water?',
          replies: ['The same: head decides the flow', 'The sand, by about 100,000 times', 'The clay, since it holds water'],
          right: 1,
          why: 'Flow is proportional to k. 10⁻² ÷ 10⁻⁷ = 10⁵. Clay holds water, but barely lets it move. A clay layer acts almost like a lid.',
        },
      },
      { say: 'Why care? Water seeps into excavations, under dams, and behind walls. Seepage drives pumps, drains and leaks, and a lot of failures.' },
      {
        say: 'Quicksand is not a special sand. Any sand loses all its strength when upward seepage pushes up as hard as the sand’s submerged weight pushes down.',
        board: {
          title: 'When the Flow Goes Up',
          lines: [
            'Water seeps up through sand at the bottom of a pit',
            'Upward flow lowers effective stress',
            'Critical gradient i_cr = γ′ ÷ γw, about 1',
            'At i_cr: σ′ = 0. The sand boils. It has no strength.',
            'Fix: dewater, seal with sheet piles, lengthen the path',
          ],
        },
      },
      { say: 'A gradient near 1 means the head lost equals the length of soil crossed. A boil under a levee can start a failure called piping.' },
      { pause: 'Any questions so far? Effective stress is the idea the rest of the course leans on, so spend the time.' },
      {
        lab: {
          title: 'Making sand boil',
          at: 0,
          intro: 'Come over to the demonstration table. A clear tube of sand sits above a water reservoir that you can raise. Watch the sand.',
          steps: [
            {
              do: 'Fill the tube with sand, water level with the reservoir',
              see: 'The sand packs at the bottom of the tube, saturated. The water in the tube is at the same level as the reservoir, so nothing flows. The sand is at rest.',
            },
            {
              do: 'Raise the reservoir 2 inches',
              ask: 'The sand column is 12 inches long. The reservoir is now 2 inches higher. What is the hydraulic gradient?',
              replies: ['0.17', '6', '2'],
              right: 0,
              why: 'i = Δh ÷ L = 2 in ÷ 12 in = 0.17. Water seeps up through the sand slowly, a dye line creeping up the tube, and the sand stays put.',
            },
            {
              do: 'Raise it to 8 inches',
              see: 'The dye climbs faster and a few grains shiver at the surface. The gradient is 8 ÷ 12, about 0.67. The sand is lighter now, but it still holds.',
            },
            {
              do: 'Raise it to 12 inches',
              ask: 'The gradient is now 12 ÷ 12 = 1.0. What does the sand do?',
              replies: ['It boils and loses its strength', 'It packs tighter', 'Nothing. It holds until i is 2'],
              right: 0,
              why: 'At i near 1 the water pressure at the bottom equals the weight of sand above, so effective stress is zero. The grains float apart and the sand boils up like a liquid.',
            },
            {
              do: 'Lower the reservoir again',
              see: 'The boil stops and the sand settles, a little looser than before. No trick of the grains: just water pressure, taken away and given back.',
            },
          ],
          record: 'In your own words: why does upward seepage make sand lose its strength?',
          after: 'That is what happens at the bottom of a flooded excavation. Real jobs dewater before they dig deep.',
        },
      },
      { say: 'Two problems. The first is effective stress with new numbers, the second is Darcy flow.' },
      {
        solve: {
          title: 'Effective stress at 20 ft',
          prompt: 'The water table is 6 ft below the surface. Soil above it weighs 110 pcf, saturated soil below weighs 120 pcf. Use γw = 62.4 pcf. What is the effective stress at 20 ft depth, in psf?',
          answer: 1466,
          tolerance: 3,
          unit: 'psf',
          hints: [
            'σ = 6(110) + 14(120) = 660 + 1,680. Then u = 14 × 62.4.',
            'σ = 2,340 psf and u = 873.6 psf. Subtract.',
          ],
          solution: 'σ = 6(110) + 14(120) = 2,340 psf. u = 14 × 62.4 = 873.6 psf. σ′ = 2,340 − 873.6 = 1,466 psf. Shortcut: 660 + 14(120 − 62.4) = 660 + 806 = 1,466 psf.',
          after: '1,466 psf. Only the 14 ft below the water table counts for pore pressure.',
        },
      },
      {
        solve: {
          title: 'Flow through a soil sample',
          prompt: 'A sand sample has a cross-section of 100 cm² and is 20 cm long. The head is 5 cm higher at one end. Its k is 0.01 cm/s. What flow does Darcy’s law give, in cm³/s?',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'cm³/s',
          hints: [
            'The gradient is i = Δh ÷ L = 5 ÷ 20.',
            'Q = k × i × A = 0.01 × 0.25 × 100.',
          ],
          solution: 'i = 5 ÷ 20 = 0.25. Q = k × i × A = 0.01 cm/s × 0.25 × 100 cm² = 0.25 cm³/s, about a quarter of a milliliter every second.',
          after: 'A quarter of a cubic centimeter each second. Slow, but the same law governs a dam.',
        },
      },
      {
        explain: {
          ask: 'Explain effective stress in your own words, and why a rising water table weakens the ground.',
          look: ['total', 'pore', 'water', 'effective', 'grains'],
          model: 'Effective stress is the total stress minus the pore water pressure. The grains feel only that, so when water pressure rises, effective stress falls, and the soil loses strength.',
        },
      },
      { say: 'Whenever a soil problem surprises you, check the water. It is almost always the reason.' },
    ],
    recap: [
      'Effective stress σ′ = total stress σ − pore pressure u; pore pressure is 62.4 × depth below the water table, in psf.',
      'Soil strength and compression follow effective stress, so a rising water table weakens the ground.',
      'Darcy’s law: v = k × i and Q = k × i × A, with i = Δh ÷ L; clay’s k is a hundred thousand times lower than sand’s.',
      'Upward seepage at a gradient near 1 cancels effective stress: the sand boils and has no strength.',
    ],
    words: [
      { term: 'water table', means: 'the level below which the soil’s gaps are full of water' },
      { term: 'pore water pressure (u)', means: 'the pressure of the water in the soil’s gaps' },
      { term: 'effective stress (σ′)', means: 'total stress minus pore pressure; the stress the grains carry' },
      { term: 'hydraulic gradient (i)', means: 'head lost per length of flow path' },
      { term: 'permeability (k)', means: 'how easily water moves through a soil' },
      { term: 'piping', means: 'erosion by seepage that opens a channel through or under an earth structure' },
    ],
    homework: {
      deed: 'Compare how fast water passes through sand and clayey soil',
      how: 'Take two paper cups with a few small holes poked in the bottom. Fill one with 2 inches of clean sand and the other with 2 inches of ordinary garden soil, and hold each over a measuring cup. Pour 100 mL of water over each and time how long until the dripping slows to a trickle. Compute roughly the volume per minute through each, and explain the difference using Darcy’s law.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce302-3',
    title: 'Settlement: why buildings sink, and how much',
    minutes: 14,
    goals: [
      'Say the three kinds of settlement and which soils cause the trouble',
      'Spread a load down through the soil and estimate the added stress',
      'Estimate consolidation settlement of a clay layer and how long it takes',
    ],
    steps: [
      {
        say: 'Every building settles a little. The questions are how much, how fast, and whether it settles evenly. Today we estimate all three.',
        board: {
          title: 'Settlement',
          lines: [
            'Load squeezes the soil, and the building sinks',
            'Immediate, consolidation and secondary',
            'Stress under a footing',
            'Consolidation settlement of a clay layer',
          ],
        },
      },
      { say: 'There are three kinds. Immediate: soil squeezes as the load goes on. Consolidation: water slowly leaves clay. Secondary: a slow creep after that.' },
      { say: 'Sand settles almost at once, while the building goes up. Clay has tiny pores and low permeability, so its water leaves slowly. That is the problem.' },
      { say: 'Pisa’s tower was begun in 1173 on soft clay. One side squeezed more than the other, and the lean started while it was still being built.' },
      { say: 'Around the year 2000, engineers took soil out from under the high side and eased the tower back by about half a degree. A soil fix for a soil problem.' },
      {
        say: 'To estimate settlement we need the stress the new load adds in the clay. A simple way is the 2:1 method: the load spreads 2 down for every 1 sideways.',
        board: {
          title: 'Stress Under a Footing: The 2:1 Method',
          lines: [
            'At depth z the loaded area is (B + z) × (L + z)',
            'Δσ = Q ÷ [(B + z)(L + z)]',
            'Q = 100 kips on a 5 ft × 5 ft footing, at z = 5 ft',
            'Δσ = 100,000 ÷ (10 × 10) = 1,000 psf',
            'It spreads out and weakens as it goes deeper',
          ],
        },
      },
      {
        say: 'Now the settlement itself, for clay that is carrying about all it has ever carried, called normally consolidated clay. Memorize this.',
        board: {
          title: 'Consolidation Settlement',
          lines: [
            'S = [Cc H ÷ (1 + e0)] × log10[(σ′0 + Δσ) ÷ σ′0]',
            'Cc: compression index, from a lab test',
            'e0: starting void ratio.  H: layer thickness',
            'σ′0: effective stress at mid-layer before loading',
            'Δσ: stress the new load adds at mid-layer',
          ],
        },
      },
      {
        say: 'A full worked example. Convert the answer from feet to inches at the end, because buildings are judged in inches.',
        board: {
          title: 'Worked: A 10 ft Clay Layer',
          lines: [
            'Cc = 0.27, e0 = 0.90, H = 10 ft',
            'σ′0 = 1,500 psf at mid-layer. Δσ = 1,000 psf.',
            'S = (0.27 × 10 ÷ 1.90) × log10(2,500 ÷ 1,500)',
            'S = 1.421 × 0.2218 = 0.315 ft',
            'S ≈ 3.8 inches',
          ],
        },
      },
      { say: 'Notice the log. Doubling the added stress does not double the settlement. And a soft clay, with a big Cc, sinks more than a stiff one.' },
      {
        check: {
          ask: 'Two clay layers are the same in every way, but the second has a compression index Cc twice as large. How do their settlements compare?',
          replies: ['The same', 'The second settles twice as much', 'The second settles four times as much'],
          right: 1,
          why: 'In the formula, S is proportional to Cc, and everything else is the same. Twice the compression index means twice the settlement.',
        },
      },
      {
        say: 'Time matters too. Water must leave the clay, and the farther it has to travel, the longer it takes.',
        board: {
          title: 'Consolidation Time',
          lines: [
            't = T × H_dr² ÷ c_v',
            'H_dr: longest path the water travels to escape',
            'Drains top and bottom: H_dr = H ÷ 2. One way: H',
            'T = 0.848 for 90% consolidation',
            'Twice the path means four times the time',
          ],
        },
      },
      { say: 'A thick clay layer can take years. If water escapes at top and bottom, the path is halved, and it settles in a quarter of the time.' },
      {
        check: {
          ask: 'A clay layer drains only upward. A second layer of the same clay is 3 times as thick, and also drains only upward. How do their times compare?',
          replies: ['3 times as long', '9 times as long', '27 times as long'],
          right: 1,
          why: 'Time goes with the square of the drainage path. Three times the path means 3² = 9 times the time. Thick clay takes years.',
        },
      },
      { say: 'Uneven settlement matters most. A building sinking 2 inches evenly is fine. One corner sinking 2 inches more than the rest cracks walls.' },
      {
        say: 'If the estimate is too big, you change something. All of these work on the same formulas.',
        board: {
          title: 'Fixing Settlement Before It Happens',
          lines: [
            'Spread the load: a bigger footing or a mat',
            'Preload: pile soil on the site first, then remove it',
            'Wick drains: short drainage paths through the clay',
            'Deep foundations: piles to firm layers below',
            'Remove and replace the soft soil',
          ],
        },
      },
      { pause: 'Any questions so far? The log term and the time rule are the two things people mix up most.' },
      {
        lab: {
          title: 'Spring, piston and water',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia built the classic model of clay under load: a water cylinder, a spring, and a piston with a tiny hole.',
          steps: [
            {
              do: 'Set the piston on the spring in the water-filled cylinder',
              see: 'The spring holds the piston up. A pressure gauge on the water reads zero extra pressure. The hole in the piston is plugged for now.',
            },
            {
              do: 'Drop a weight on the piston with the hole plugged',
              ask: 'The water cannot escape through the plug. What carries the new load?',
              replies: ['The water, nearly all of it', 'The spring, all of it', 'Half and half'],
              right: 0,
              why: 'Water barely compresses, and the plug keeps it from leaving, so the water pressure jumps by the whole load. The spring has not moved yet. That is excess pore pressure.',
            },
            {
              do: 'Unplug the hole',
              see: 'Water squirts out slowly. The piston sinks, the spring compresses, and the gauge falls. The slower the hole, the slower the sinking.',
            },
            {
              do: 'Wait until the gauge reads zero',
              ask: 'The piston has stopped moving. What carries the load now?',
              replies: ['The spring', 'The water', 'The cylinder wall'],
              right: 0,
              why: 'All the load has moved to the spring, the soil’s skeleton. Effective stress rose, water pressure is back to normal, and consolidation is finished.',
            },
            {
              do: 'Repeat with a smaller hole',
              see: 'It ends at the same depth, but it takes far longer. A small hole is a clay with low permeability: the amount of sinking is the same, the time is not.',
            },
          ],
          record: 'In your own words: what the spring, the water and the hole stand for in a real clay layer.',
          after: 'The spring is the grains, the water is the pore water, and the hole is the clay’s permeability. That is consolidation.',
        },
      },
      { say: 'Now two problems: the stress under a footing, then the settlement it causes.' },
      {
        solve: {
          title: 'Stress by the 2:1 method',
          prompt: 'A 6 ft × 6 ft footing carries a load Q of 180 kips. Using the 2:1 method, what stress does it add at a depth of 6 ft below the footing, in psf?',
          answer: 1250,
          tolerance: 5,
          unit: 'psf',
          hints: [
            'At z = 6 ft the loaded area is (6 + 6) × (6 + 6) = 12 × 12 = 144 ft².',
            'Δσ = 180,000 lb ÷ 144 ft².',
          ],
          solution: 'The area at depth is (B + z)(L + z) = 12 × 12 = 144 ft². Δσ = 180,000 lb ÷ 144 ft² = 1,250 psf.',
          after: 'The footing’s own pressure is 5,000 psf (180,000 ÷ 36). By 6 ft down it has spread to a quarter of that.',
        },
      },
      {
        solve: {
          title: 'Consolidation settlement',
          prompt: 'A clay layer is 8 ft thick with Cc = 0.30 and e0 = 1.00. At mid-layer σ′0 = 2,000 psf and the new building adds Δσ = 2,000 psf. Use log10(2) = 0.301. Settlement in inches?',
          answer: 4.3,
          tolerance: 0.1,
          unit: 'in',
          hints: [
            'S = [0.30 × 8 ÷ (1 + 1.00)] × log10[(2,000 + 2,000) ÷ 2,000].',
            'The first factor is 1.2 ft and the log is 0.301, so S = 0.361 ft. Convert to inches.',
          ],
          solution: 'S = (0.30 × 8 ÷ 2.00) × log10(4,000 ÷ 2,000) = 1.2 × 0.301 = 0.361 ft. Times 12 gives 4.3 inches.',
          after: 'Over 4 inches is a lot for a building. This clay needs preloading or a deep foundation.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why clay settles for years but sand settles quickly, and why uneven settlement is the real danger.',
          example: 'Clay is slow to let water out, so it keeps squeezing for years. Sand drains right away. An even drop is harmless, but uneven drops crack walls.',
        },
      },
      { say: 'Settlement is a prediction, and predictions get checked. Many jobs install settlement markers and measure them for years.' },
    ],
    recap: [
      'Settlement comes in immediate, consolidation and secondary parts; clay under load is the slow, large one.',
      'The 2:1 method spreads a load Q over (B + z)(L + z) at depth z to get the added stress Δσ.',
      'Consolidation settlement S = [Cc H ÷ (1 + e0)] × log10[(σ′0 + Δσ) ÷ σ′0]; S is proportional to Cc and to H.',
      'Consolidation time goes with the square of the drainage path; uneven settlement does more harm than even.',
    ],
    words: [
      { term: 'settlement', means: 'the downward movement of a structure as the soil beneath it compresses' },
      { term: 'consolidation', means: 'the slow squeezing of water out of clay under load' },
      { term: 'compression index (Cc)', means: 'how much a clay’s void ratio drops for each tenfold rise in effective stress' },
      { term: 'void ratio (e)', means: 'the volume of the gaps divided by the volume of the solids' },
      { term: 'differential settlement', means: 'uneven settlement from one part of a structure to another' },
      { term: 'preloading', means: 'loading a site beforehand so the settlement happens before building' },
    ],
    homework: {
      deed: 'Look up your area’s soils in the free Web Soil Survey',
      how: 'Open the USDA Web Soil Survey, zoom to your home or campus, and mark a small area of interest. Under Soil Data Explorer, look up the soil names, the depth to water table, the shrink-swell potential, and the engineering ratings for dwellings with basements. Write down which soil your site sits on, and what you think those ratings mean for a foundation.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce302-4',
    title: 'Shear strength, bearing capacity and retaining walls',
    minutes: 14,
    goals: [
      'Apply the Mohr–Coulomb strength equation',
      'Estimate the bearing capacity of a strip footing and size its width',
      'Compute the lateral force on a retaining wall, with and without water',
    ],
    steps: [
      {
        say: 'Soil rarely fails by crushing. It fails by one mass sliding past another. Understanding sliding gives us bearing capacity and wall loads.',
        board: {
          title: 'Shear Strength, Bearing and Walls',
          lines: [
            'Soil fails by sliding along a surface',
            'Mohr–Coulomb: τ = c′ + σ′ tan φ′',
            'Bearing capacity of a footing',
            'Lateral pressure on retaining walls',
          ],
        },
      },
      { say: 'Pile dry sand and it stops steepening at a certain angle. That is friction at work. Clay adds something extra: stickiness, called cohesion.' },
      {
        say: 'The Coulomb idea, refined by Mohr, is simple. Strength is some cohesion plus friction that grows with the effective stress pressing grains together.',
        board: {
          title: 'Shear Strength',
          lines: [
            'τ_f = c′ + σ′ tan φ′',
            'φ′: friction angle (sands about 28° to 40°)',
            'c′: cohesion (clean sand: 0)',
            'Clay loaded quickly: τ_f = s_u (φ = 0)',
            'More effective stress gives more strength',
          ],
        },
      },
      { say: 'Notice effective stress again. Water pressure pushes grains apart, so it cuts the normal stress and the friction. It is the same reason sand boils.' },
      {
        check: {
          ask: 'A clean sand has φ′ = 35°. The effective normal stress on a plane is 2,000 psf. What is the shear strength?',
          replies: ['700 psf', '1,400 psf', '2,000 psf'],
          right: 1,
          why: 'τ = c′ + σ′ tan φ′ = 0 + 2,000 × tan 35° = 2,000 × 0.70 = 1,400 psf. Clean sand has no cohesion, so c′ is zero.',
        },
      },
      {
        say: 'Now a footing. How much load can the ground take before it shears? Terzaghi’s equation gives it for a long strip footing. Here it is, worked.',
        board: {
          title: 'Bearing Capacity: Strip on Clay',
          lines: [
            'q_ult = c·Nc + γ·Df·Nq + ½·γ·B·Nγ (Terzaghi)',
            'Quick loading in clay: Nc = 5.7, Nq = 1, Nγ = 0',
            'B = 4 ft, Df = 3 ft, s_u = 1,500 psf, γ = 120 pcf',
            'q_ult = 8,550 + 360 = 8,910 psf; q_all = ÷ 3 = 2,970 psf',
            'Per foot of wall: 2,970 × 4 = 11,880 lb/ft',
          ],
        },
      },
      { say: 'The factors Nc, Nq and Nγ climb fast with friction angle. A safety factor of about 3 is typical. In sand, settlement often governs first.' },
      {
        check: {
          ask: 'A footing sits on sand. The water table rises from far below to the base of the footing. What happens to its bearing capacity?',
          replies: ['It drops, because the sand’s effective weight falls', 'It rises, because wet sand is heavier', 'It stays the same'],
          right: 0,
          why: 'Below the water table the soil’s effective unit weight is only γsat − γw, about half. The width term of the equation drops, so capacity falls.',
        },
      },
      { say: 'Now walls. A retaining wall holds back soil that wants to slide. How hard the soil pushes depends on whether the wall moves.' },
      {
        say: 'Lateral pressure is a fraction K of the vertical effective stress. K depends on whether the wall holds still, gives a little, or is pushed in.',
        board: {
          title: 'Lateral Earth Pressure',
          lines: [
            'σh = K × σv′',
            'At rest: K0 ≈ 1 − sin φ′ (wall cannot move)',
            'Active: Ka = (1 − sin φ′) ÷ (1 + sin φ′)',
            'Passive: Kp = 1 ÷ Ka (wall pushed into the soil)',
            'φ′ = 30°: K0 = 0.5, Ka = 1/3, Kp = 3',
          ],
        },
      },
      {
        say: 'Most walls give a little, so we use the active case. The pressure is zero at the top and grows linearly, so the force is the area of a triangle.',
        board: {
          title: 'Active Force on a Wall',
          lines: [
            'Pa = ½ Ka γ H², acting H/3 above the base',
            'H = 10 ft, γ = 120 pcf, φ′ = 30° (Ka = 1/3)',
            'Pa = ½ (1/3)(120)(10²) = 2,000 lb per foot of wall',
            'Pressure at the base: (1/3)(120)(10) = 400 psf',
            'The force acts 3.33 ft up from the base',
          ],
        },
      },
      {
        say: 'Now water. Let the same soil be saturated at 120 pcf, with no drainage. The wall feels soil’s push plus water’s push, and water is the bigger part.',
        board: {
          title: 'Water Behind the Wall',
          lines: [
            'Water adds Pw = ½ γw H² = ½ (62.4)(10²) = 3,120 lb/ft',
            'Soil below water uses γ′ = 120 − 62.4 = 57.6 pcf',
            'Soil part: ½ (1/3)(57.6)(10²) = 960 lb/ft',
            'Total = 960 + 3,120 = 4,080 lb/ft',
            'More than double the dry 2,000. Weep holes matter.',
          ],
        },
      },
      {
        check: {
          ask: 'Why do retaining walls have weep holes and a layer of gravel behind them?',
          replies: [
            'They let water drain so the wall never carries water pressure',
            'They make the wall lighter to build',
            'They let soil escape so the pressure falls',
          ],
          right: 0,
          why: 'Draining the backfill removes the water load, which can double or triple the force on the wall. Most wall failures involve water that could not get out.',
        },
      },
      { say: 'A designer also checks overturning, sliding and the bearing pressure under the base. Common safety factors: about 2 for overturning, 1.5 for sliding.' },
      { pause: 'Any questions so far? We covered a lot. The two cases to remember are the clay footing and the dry wall.' },
      {
        lab: {
          title: 'A direct shear test',
          at: 1,
          intro: 'Come over to the testing machine. Nadia has a direct shear box set up with dry sand: a split box, weights on top, and a motor to push one half.',
          steps: [
            {
              do: 'Load the sand with 2 ksf of normal stress and shear it',
              see: 'The top half of the box is pushed sideways. The force climbs, peaks, and levels off. At the peak, the shear stress reads 1.15 ksf.',
            },
            {
              do: 'Repeat the test at 4 ksf of normal stress',
              ask: 'Same sand, normal stress doubled to 4 ksf. About what peak shear stress now?',
              replies: ['About 2.3 ksf', 'About 1.15 ksf', 'About 4.0 ksf'],
              right: 0,
              why: 'For clean sand, strength is proportional to normal stress. Doubling σ′ doubles τ: 2 × 1.15 = 2.3 ksf. The line passes through zero because c′ = 0.',
            },
            {
              do: 'Plot the three tests on one graph',
              see: 'Nadia has also run a test at 1 ksf. The points (1, 0.58), (2, 1.15) and (4, 2.31) fall on a straight line through the origin: the failure envelope.',
            },
            {
              do: 'Read the friction angle from the slope',
              ask: 'The line rises 1.15 for every 2.0 across, so tan φ′ is 0.575. What is the friction angle?',
              replies: ['About 30°', 'About 57°', 'About 15°'],
              right: 0,
              why: 'φ′ = arctan(0.575) ≈ 30°, since tan 30° = 0.577. That is typical of a medium dense sand.',
            },
          ],
          record: 'In your own words: how a line through three shear tests gives you the friction angle.',
          after: 'That straight line is the Mohr–Coulomb envelope. Every foundation, slope and wall design starts from one.',
        },
      },
      { say: 'Two problems. First size a footing, then find a wall’s force.' },
      {
        solve: {
          title: 'Footing width',
          prompt: 'Use the board’s soil: s_u = 1,500 psf, γ = 120 pcf, footing depth 3 ft, factor of safety 3, so q_all = 2,970 psf. A wall carries 15,000 lb per foot. How wide must the strip footing be, in feet?',
          answer: 5.05,
          tolerance: 0.05,
          unit: 'ft',
          hints: [
            'Load per foot = q_all × B. So B = load per foot ÷ q_all.',
            'B = 15,000 ÷ 2,970.',
          ],
          solution: 'The load per foot of wall is q_all × B, so B = 15,000 ÷ 2,970 = 5.05 ft. In practice you round up, for instance to 5 ft 6 in.',
          after: '5.05 feet, so a 5.5 ft footing. Remember the bearing check is only half the job; settlement is the other half.',
        },
      },
      {
        solve: {
          title: 'Force on a wall',
          prompt: 'A dry, free-draining backfill weighs 125 pcf and has φ′ = 30°, so Ka = 1/3. The wall is 8 ft high. What is the active force Pa, in pounds per foot of wall?',
          answer: 1333,
          tolerance: 5,
          unit: 'lb/ft',
          hints: [
            'Pa = ½ Ka γ H².',
            '½ × (1/3) × 125 × 64.',
          ],
          solution: 'Pa = ½ Ka γ H² = ½ × (1/3) × 125 × 8² = ½ × 0.3333 × 125 × 64 = 1,333 lb per foot of wall, acting 8 ÷ 3 = 2.67 ft above the base.',
          after: 'About 1,333 pounds per foot. Let the drains clog and that number would more than double.',
        },
      },
      {
        explain: {
          ask: 'Explain how drainage behind a retaining wall changes the force on it, and why.',
          look: ['water', 'pressure', 'drain', 'force', 'saturated'],
          model: 'Water adds hydrostatic pressure on top of the soil’s push, which can more than double the force. Drains let water out so the wall only carries the soil’s lateral pressure.',
        },
      },
      { say: 'Soil strength, footing sizes and wall forces: you now have the first tools of a geotechnical engineer. The rest is judgment, and field experience.' },
    ],
    recap: [
      'Shear strength: τ = c′ + σ′ tan φ′; clean sand has c′ = 0, and quick loading of clay uses s_u with φ = 0.',
      'Strip footing on clay: q_ult = 5.7 s_u + γ Df; divide by a safety factor of about 3, then width = load per foot ÷ q_all.',
      'Active pressure: Ka = (1 − sin φ′) ÷ (1 + sin φ′) and Pa = ½ Ka γ H², acting H/3 above the base.',
      'Water behind a wall can more than double its force, so drainage is part of the design.',
    ],
    words: [
      { term: 'shear strength', means: 'the greatest shear stress a soil can carry before it slides' },
      { term: 'friction angle (φ′)', means: 'the angle that measures how much friction a soil has' },
      { term: 'cohesion (c′)', means: 'the part of a soil’s strength that does not depend on pressure' },
      { term: 'bearing capacity', means: 'the pressure a footing can put on the ground before the ground fails' },
      { term: 'active pressure', means: 'the lateral push on a wall that is free to move outward a little' },
      { term: 'weep hole', means: 'an opening that lets water drain through a retaining wall' },
    ],
    homework: {
      deed: 'Inspect a retaining wall and estimate the force on it',
      how: 'Find a retaining wall near you, such as a garden wall, a parking lot wall or an embankment. Note whether it has weep holes or a drain at the base, any bulges, leaning, or cracks, and whether water stains show where water is coming through. Measure or estimate its height H. Then compute Pa = ½ × (1/3) × 120 × H² for a dry sandy backfill and write what drainage you see.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A fine soil has 85% passing the #200 sieve, LL = 55 and PL = 25. The A-line at LL 55 is PI = 25.6. What is its USCS symbol?',
    replies: ['MH', 'SM', 'CH', 'CL'],
    right: 2,
    why: 'Most of it is fines, so it is a fine soil. PI = 55 − 25 = 30, above the A-line, so it is a clay. LL is above 50, so high plasticity: CH.',
  },
  {
    ask: 'The lab’s maximum dry density is 118 pcf and the spec asks for 95% relative compaction. A field test reads 109 pcf. What is the result?',
    replies: [
      'It fails: 92.4% is below 95%, so it needs more compaction',
      'It passes: 109 is within 10 pcf of 118',
      'It fails: the field value must equal 118 pcf',
      'It passes: 92% is above 90%',
    ],
    right: 0,
    why: 'Relative compaction = 109 ÷ 118 = 92.4%, below the 95% spec. The area must be recompacted and retested.',
  },
  {
    ask: 'The water table is at the ground surface. Saturated soil weighs 120 pcf. What is the effective stress at 15 ft depth? (γw = 62.4 pcf)',
    replies: ['1,800 psf', '936 psf', '2,736 psf', '864 psf'],
    right: 3,
    why: 'σ = 15 × 120 = 1,800 psf and u = 15 × 62.4 = 936 psf. σ′ = 1,800 − 936 = 864 psf. Forgetting to subtract u gives the 1,800.',
  },
  {
    ask: 'Water seeps upward through a clean sand with γ′ about 62 pcf. At about what gradient does the sand lose all its effective stress and boil?',
    replies: ['0.1', '1.0', '10', '62'],
    right: 1,
    why: 'The critical gradient is i_cr = γ′ ÷ γw = 62 ÷ 62.4, about 1. At that gradient the water’s upward push equals the sand’s submerged weight.',
  },
  {
    ask: 'Two soils see the same gradient and area. A silty sand has k = 10⁻⁴ cm/s and a clay has k = 10⁻⁷ cm/s. How much more water passes through the silty sand?',
    replies: ['10 times', '100 times', '1,000 times', '10,000 times'],
    right: 2,
    why: 'By Darcy’s law, flow is proportional to k. 10⁻⁴ ÷ 10⁻⁷ = 10³, or 1,000 times.',
  },
  {
    ask: 'A clay layer drains only upward. A second layer of the same clay is twice as thick and also drains only upward. How do the consolidation times compare?',
    replies: ['Four times as long', 'Twice as long', 'The same', 'Half as long'],
    right: 0,
    why: 'Time is proportional to the square of the drainage path. Twice the thickness means 2² = 4 times as long.',
  },
  {
    ask: 'A 5 ft clay layer has Cc = 0.4, e0 = 1.0, σ′0 = 1,000 psf and Δσ = 1,000 psf at mid-layer. Using log10(2) = 0.301, what is the settlement?',
    replies: ['0.3 in', '3.6 in', '7.2 in', '1.8 in'],
    right: 1,
    why: 'S = (0.4 × 5 ÷ 2.0) × 0.301 = 1.0 × 0.301 = 0.301 ft, which is 3.6 in. The 0.3 comes from forgetting that the answer was in feet.',
  },
  {
    ask: 'A clean sand has φ′ = 30° and c′ = 0. What is its shear strength on a plane with 3,000 psf of effective normal stress?',
    replies: ['900 psf', '1,500 psf', '3,000 psf', '1,730 psf'],
    right: 3,
    why: 'τ = σ′ tan φ′ = 3,000 × tan 30° = 3,000 × 0.577 = 1,730 psf. Using sine instead of tangent gives the 1,500.',
  },
  {
    ask: 'A strip footing sits at the ground surface on clay with s_u = 1,000 psf. Using q_ult = 5.7 s_u and a safety factor of 3, what is the allowable bearing pressure?',
    replies: ['1,900 psf', '5,700 psf', '333 psf', '3,000 psf'],
    right: 0,
    why: 'q_ult = 5.7 × 1,000 = 5,700 psf. With a safety factor of 3, q_all = 1,900 psf. The footing’s depth is zero, so no surcharge term is added.',
  },
  {
    ask: 'A dry sand backfill weighs 120 pcf with Ka = 1/3. What is the active force on a 6 ft wall, per foot of wall?',
    replies: ['240 lb/ft', '1,440 lb/ft', '720 lb/ft', '4,320 lb/ft'],
    right: 2,
    why: 'Pa = ½ Ka γ H² = ½ × (1/3) × 120 × 36 = 720 lb per foot. The 240 is only the pressure at the base, not the force.',
  },
];
