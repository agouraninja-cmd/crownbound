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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce302-5',
    title: 'Naming a soil from real test data',
    minutes: 14,
    goals: [
      'Classify a soil from a lab sheet, in a fixed order, including borderline cases',
      'Compute liquidity index and relative compaction from field numbers',
      'Catch the four slips that most often give a wrong soil name',
    ],
    steps: [
      {
        say: 'Welcome back. In Unit 1 you learned the rules for naming a soil. Real lab sheets are messier, so today you practice until the steps feel automatic.',
        board: {
          title: 'Naming Soils From Real Data',
          lines: [
            'Unit 1 gave you the rules. Now you use them.',
            'The data: percent passing, LL, PL, moisture',
            'Work in the same order every time',
            'Check your own work before you hand it in',
          ],
        },
      },
      { say: 'A lab sheet is a column of numbers with a sample label. The engineer who reads it needs a symbol for each sample, and needs to trust it.' },
      {
        say: 'Same order every time means fewer slips. Here is the order. Copy it onto a card and keep it in your notebook.',
        board: {
          title: 'Classification, In Order',
          lines: [
            '1. 50% or more passing the #200: fine soil. Else coarse.',
            '2. Coarse: over half of it held on the #4 is gravel',
            '3. Under 5% fines: Cu and Cc give W or P',
            '4. Over 12% fines: LL and PI of the fines give M or C',
            '5. From 5% to 12% fines: a dual symbol, like SP-SM',
          ],
        },
      },
      {
        say: 'Now a worked case from a real-looking sheet. A sample from a building pad has these numbers. Follow each line.',
        board: {
          title: 'Worked: A Sand With Fines',
          lines: [
            'Passing #4 = 88%. Passing #200 = 18%. Coarse part = 82%.',
            'Held on the #4: 12% of the sample, or 15% of the coarse part',
            'Under half of the coarse part is gravel: it is a sand',
            'Fines are 18%, over 12%. LL = 30, PL = 22, so PI = 8',
            'A-line at LL 30 is 7.3. PI is above it and over 7: SC',
          ],
        },
      },
      { say: 'Notice the trap. You compare the #4 with the coarse part, not the whole sample. Twelve percent of the whole is 15% of the coarse part.' },
      {
        check: {
          ask: 'A sample has 10% passing the #200 and 40% passing the #4. What is it?',
          replies: [
            'A gravel, and it needs a dual symbol',
            'A sand, and it needs a dual symbol',
            'A gravel, GW or GP only',
            'A fine soil, ML or CL',
          ],
          right: 0,
          why: 'Coarse part is 90%. Held on the #4 is 60% of the sample, two thirds of the coarse part, so gravel. Fines of 10% fall between 5% and 12%, so a dual symbol such as GP-GM.',
        },
      },
      {
        say: 'Fines can sit on the line. If PI is 4 to 7 and plots just above the A-line, it is neither clay nor silt. It is CL-ML, a silty clay.',
        board: {
          title: 'Four Slips to Catch',
          lines: [
            'Comparing the #4 with the whole sample, not the coarse part',
            'Using Cu ≥ 4 for sand. Sand needs 6. Gravel needs 4.',
            'Forgetting the dual symbol between 5% and 12% fines',
            'Calling a PI of 4 to 7 a clay. Near the A-line: CL-ML',
          ],
        },
      },
      { say: 'One more number the lab gives you: the natural water content w, measured on the sample as it came out of the ground. Compare it with the limits.' },
      { say: 'Liquidity index is LI = (w − PL) ÷ PI. Near 0 the clay is stiff. Near 1 it is soft, close to its liquid limit. Above 1 it can flow.' },
      {
        solve: {
          title: 'Liquidity index',
          prompt: 'A clay from a boring has a natural water content of 31%, a liquid limit of 38 and a plastic limit of 20. What is its liquidity index? Give it as a decimal.',
          answer: 0.61,
          tolerance: 0.01,
          hints: [
            'First find the plasticity index: PI = LL − PL = 38 − 20 = 18.',
            'LI = (w − PL) ÷ PI = (31 − 20) ÷ 18.',
          ],
          solution: 'PI = 38 − 20 = 18. LI = (31 − 20) ÷ 18 = 11 ÷ 18 = 0.61. This clay is more than halfway from stiff to liquid: a soft clay that deserves a careful look.',
          after: 'An LI of 0.61 says the clay holds more water than a stiff one. Settlement checks matter on that kind of ground.',
        },
      },
      { say: 'Let’s see where those limits come from. Both are measured with water and a small amount of clay, and both take real care at the bench.' },
      {
        lab: {
          title: 'Liquid limit and plastic limit',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has a Casagrande cup and a pat of clay paste. Let’s find the limits that name a fine soil.',
          steps: [
            {
              do: 'Cut a groove in the paste and drop the cup',
              see: 'The brass cup lifts and drops 10 mm on its crank. After each drop the two halves of the paste slump toward each other. You count the drops until the groove closes along 13 mm.',
            },
            {
              do: 'Run three pastes of different wetness',
              see: 'The wettest paste closes in 15 drops (water content 43%). The next closes in 25 drops (40%). The driest takes 35 drops (37%). Each is weighed wet, dried in an oven, and weighed again.',
            },
            {
              do: 'Read the liquid limit off the three points',
              ask: 'The liquid limit is the water content at 25 drops. Which is it?',
              replies: ['37%', '40%', '43%'],
              right: 1,
              why: 'By definition, LL is the water content at which the groove closes in 25 drops. Here that is the middle paste, 40%. A wetter soil closes faster, a drier one slower.',
            },
            {
              do: 'Roll a thread and let it crumble',
              see: 'Nadia rolls clay between her palm and the glass plate. At 3 mm (1/8 inch) the thread cracks and crumbles. Those crumbles are weighed and dried: the plastic limit is 22%.',
            },
            {
              do: 'Name the soil',
              ask: 'LL = 40, PL = 22. The A-line at LL 40 is PI = 14.6. What is the symbol?',
              replies: ['CL', 'ML', 'CH'],
              right: 0,
              why: 'PI = 40 − 22 = 18, above the A-line value of 14.6, so it is a clay. LL is under 50, so low plasticity: CL, a lean clay.',
            },
          ],
          record: 'In your own words: how the two limits are found, and why one is a count of drops and the other a thread.',
          after: 'Those two numbers cost an afternoon of lab work, and they name the soil. Every geotechnical firm runs them daily.',
        },
      },
      { say: 'Now compaction, where the common mistake is the water. A field gauge reports wet density. The spec talks about dry density.' },
      {
        say: 'Always take the water out first. Then compare with the lab maximum.',
        board: {
          title: 'Wet Density to Dry Density',
          lines: [
            'A field gauge reads wet density: soil plus its water',
            'Dry density = wet density ÷ (1 + w), w as a decimal',
            'Example: 125 pcf wet, w = 13.5%: 125 ÷ 1.135 = 110.1 pcf',
            'Lab maximum 121.5 pcf: 110.1 ÷ 121.5 = 90.6%',
            'Skipping the water step gives 103%, a false pass',
          ],
        },
      },
      {
        check: {
          ask: 'A field test reads 130 pcf wet at a water content of 20%. What is the dry density?',
          replies: ['156 pcf', '104 pcf', '108 pcf', '130 pcf'],
          right: 2,
          why: 'Dry density = 130 ÷ 1.20 = 108.3 pcf. Multiplying by 1.20 gives 156. Subtracting 20% gives 104, a common slip: the water is a share of the dry weight, not of the wet.',
        },
      },
      {
        solve: {
          title: 'Does the fill pass?',
          prompt: 'A test on a fill reads 128 pcf wet at 12% water content. The lab maximum dry density is 118 pcf. What is the relative compaction, in percent?',
          answer: 96.8,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'First dry density: 128 ÷ 1.12.',
            'Then divide that by 118 and multiply by 100.',
          ],
          solution: 'Dry density = 128 ÷ 1.12 = 114.3 pcf. Relative compaction = 114.3 ÷ 118 = 0.9685, about 96.8%. Against a 95% spec, that passes.',
          after: 'Passing by two points is a fair pass. It is the habit that counts: dry density first, then the ratio.',
        },
      },
      { pause: 'Any questions so far? The order of the steps is the part to memorize, so ask for any step again.' },
      {
        note: {
          prompt: 'In your own words: write the five steps for naming a soil, and the one slip you are most likely to make.',
          example: 'Fine or coarse by the #200; gravel or sand by the coarse part; fines under 5% use Cu and Cc; over 12% use LL and PI; between, a dual symbol. I might forget the dual symbol.',
        },
      },
      { say: 'Next lesson is water in the ground: layers, a falling water table and flow. Same habit: set up the same way, then check the answer.' },
    ],
    recap: [
      'Name a soil in order: #200, gravel or sand from the coarse part, then Cu and Cc or LL and PI; 5% to 12% fines takes a dual symbol.',
      'A PI of 4 to 7 just above the A-line is CL-ML, and liquidity index LI = (w − PL) ÷ PI shows how close a clay is to flowing.',
      'Dry density = wet density ÷ (1 + w); relative compaction is dry density ÷ lab maximum.',
      'Check your own work in the same order every time; most wrong names come from one skipped step.',
    ],
    words: [
      { term: 'coarse part', means: 'the portion of a soil held on the #200 sieve, which is the base for splitting gravel from sand' },
      { term: 'dual symbol', means: 'a two-part soil name, like SP-SM, for fines between 5% and 12%' },
      { term: 'liquidity index', means: '(w − PL) ÷ PI: how close a natural soil is to flowing' },
      { term: 'wet density', means: 'the weight of soil with its water, per volume' },
      { term: 'dry density', means: 'the weight of the solids alone, per volume of soil' },
    ],
    homework: {
      deed: 'Run a kitchen compaction test and graph the result',
      how: '1. Dry a few cups of garden soil in a sunny window for a day, break up the clumps and pick out stones. 2. Make five batches of 2 level cups of soil and stir in 0, 1, 2, 3 and 4 tablespoons of water. 3. Use a cup with straight sides and weigh it empty. Fill it in three layers, tamping each layer 25 times with the same spoon handle dropped from the same height. 4. Level the top and weigh it full. Subtract the cup. 5. Graph soil weight against water added. The peak is your kitchen version of optimum moisture. Photograph the graph with the numbers beside it.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce302-6',
    title: 'Stress and seepage in layered ground',
    minutes: 14,
    goals: [
      'Compute effective stress through several layers, with the water table anywhere',
      'Predict how pumping the water table changes stress and settlement',
      'Use Darcy’s law with consistent units, and read a permeability test',
    ],
    steps: [
      {
        say: 'Real ground comes in layers: fill over clay over sand. Today you do stress sums layer by layer, then move water without a unit slip.',
        board: {
          title: 'Stress and Seepage in Layers',
          lines: [
            'Unit 1: σ′ = σ − u, and Darcy’s law',
            'Today: three layers and a moving water table',
            'Today: flow with units that agree',
            'Check every answer a second way',
          ],
        },
      },
      { say: 'Water has two jobs in this lesson. It pushes up on the soil through pore pressure, and it flows through the soil from high head to low head.' },
      {
        say: 'The method never changes. Only the number of layers does. Draw the profile first, with depths, unit weights and the water table marked.',
        board: {
          title: 'Stress in Layers: The Method',
          lines: [
            'Draw the profile: depth, layer, weight, water table',
            'σ: add thickness × unit weight, layer by layer',
            'u: 62.4 × depth below the water table, only',
            'σ′ = σ − u. Or add thickness × (γ − 62.4) below the table',
            'Check: σ′ is less than σ, and never negative',
          ],
        },
      },
      { say: 'Take a minute with the profile. Mark where the layers change and where the water table sits. Most errors come from a missing mark, not the arithmetic.' },
      {
        say: 'Here is a three-layer profile with a stop at 30 ft. Do each line on your own paper first.',
        board: {
          title: 'Worked: Three Layers',
          lines: [
            '0 to 8 ft: moist sand, 110 pcf. Water table at 8 ft.',
            '8 to 20 ft: saturated sand, 125 pcf.',
            '20 to 35 ft: clay, 118 pcf. Find σ′ at 30 ft.',
            'σ = 880 + 1,500 + 1,180 = 3,560. u = 22 × 62.4 = 1,373',
            'σ′ = 2,187 psf. Check: 880 + 751 + 556 = 2,187',
          ],
        },
      },
      { say: 'Notice the unit weight changes at the water table. Above it the soil is moist, below it saturated, so the table is a layer boundary even in one soil.' },
      { say: 'The check line is the submerged-weight shortcut. Two different roads to the same number is the best proof you can give yourself.' },
      {
        check: {
          ask: 'A water table is at 6 ft. A student finds pore pressure at 18 ft as 62.4 × 18. What is wrong?',
          replies: [
            'Pore pressure should use 12 ft, the depth below the water table',
            'Pore pressure should use 6 ft',
            'The unit weight of water should be 120 pcf',
            'Nothing, pore pressure uses the full depth',
          ],
          right: 0,
          why: 'Water pressure starts at the water table, not at the ground surface. From 6 ft down to 18 ft is 12 ft of water, so u = 62.4 × 12 = 749 psf.',
        },
      },
      { say: 'In fine soils capillary action holds water above the table. We ignore it in practice problems, and a real report states what it assumed.' },
      {
        say: 'Now a job that goes wrong in real life. A contractor pumps a deep pit dry, and the water table drops well beyond the fence.',
        board: {
          title: 'When the Water Table Falls',
          lines: [
            'Pumping a pit lowers the water table around it',
            'Pore pressure drops, so effective stress rises',
            'Clay under neighboring buildings compresses',
            'The neighbors settle, though nothing touched their lot',
            'So engineers watch nearby buildings during pumping',
          ],
        },
      },
      {
        check: {
          ask: 'A pit is pumped dry and the water table falls 10 ft across the neighborhood. Why can a house 200 ft away settle?',
          replies: [
            'Effective stress in the clay under it rises, so the clay consolidates',
            'Pore pressure under it rises, so the soil is heavier',
            'The pumped water carries soil grains away from under it',
            'It cannot: pumping only affects the pit itself',
          ],
          right: 0,
          why: 'Lower water means lower pore pressure at every depth below, and σ′ = σ − u rises. The extra effective stress compresses clay, just like a new load, even far from the pit.',
        },
      },
      { say: 'Real contractors pump wellpoints or deep wells ahead of the dig. The engineer predicts the drawdown, then watches the neighbors.' },
      {
        solve: {
          title: 'Effective stress at 18 ft',
          prompt: 'A soil weighs 105 pcf above the water table and 120 pcf saturated below it. The water table is 6 ft deep. What is the effective stress at 18 ft deep, in psf?',
          answer: 1321,
          tolerance: 3,
          unit: 'psf',
          hints: [
            'Total stress: 6 ft at 105 plus 12 ft at 120. Pore pressure: 62.4 times 12.',
            'σ = 630 + 1,440 = 2,070 and u = 748.8. Subtract.',
          ],
          solution: 'σ = 6(105) + 12(120) = 630 + 1,440 = 2,070 psf. u = 12 × 62.4 = 749 psf. σ′ = 2,070 − 749 = 1,321 psf. Check: 630 + 12 × 57.6 = 1,321.',
          after: 'Both roads gave 1,321. When they do not agree, one of them has a slip, and now you know to look.',
        },
      },
      {
        solve: {
          title: 'The cost of pumping',
          prompt: 'Same soil: 105 pcf above the water table, 120 pcf saturated. Pumping drops the water table from 6 ft to 14 ft deep. By how many psf does the effective stress at 18 ft rise?',
          answer: 379,
          tolerance: 3,
          unit: 'psf',
          hints: [
            'The old σ′ at 18 ft is 1,321 psf. Find the new one with the water table at 14 ft.',
            'New σ = 14(105) + 4(120) = 1,950. New u = 4 × 62.4 = 249.6.',
          ],
          solution: 'New σ = 1,470 + 480 = 1,950 psf. New u = 4 × 62.4 = 250 psf. New σ′ = 1,700 psf, against 1,321 before: a rise of 379 psf, about the weight of 3 ft of soil added on top.',
          after: 'That is like three feet of new fill on every neighbor’s lot. A clay layer below would feel it.',
        },
      },
      { say: 'Now water flowing instead of standing. Flow is driven by head, which is elevation plus pressure, and it always runs from high head to low.' },
      {
        say: 'Now moving water. The sums are easy. The danger is units. Darcy’s law works only when k, i and A use the same length and time units.',
        board: {
          title: 'Darcy’s Law: Units',
          lines: [
            'Q = k × i × A, with i = head lost ÷ flow path length',
            '1 cm/s is about 2,835 ft/day',
            'So clean sand, k = 0.01 cm/s, is about 28 ft/day',
            'A 3 ft thick layer, 1 ft wide, has A = 3 ft²',
            'Same units in, same units out: ft³/day',
          ],
        },
      },
      {
        lab: {
          title: 'A constant-head permeability test',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has a clear tube of packed sand, 15 cm long and 10 cm across, with water held at a steady level above it.',
          steps: [
            {
              do: 'Pack the sand and saturate it',
              see: 'Water rises through the sand from the bottom until every gap is full. Nadia taps out the last air bubbles. The sand is saturated and the test can start.',
            },
            {
              do: 'Hold the water 15 cm above the outlet',
              ask: 'The sand is 15 cm long and the head difference is 15 cm. What is the gradient?',
              replies: ['1.0', '15', '0.5'],
              right: 0,
              why: 'i = head lost ÷ length of flow path = 15 cm ÷ 15 cm = 1.0. Flow here is downward, which adds to effective stress, so the sand cannot boil.',
            },
            {
              do: 'Collect the water for two minutes',
              see: 'A graduated cylinder under the outlet fills to 120 mL in 120 seconds. That is a flow Q of 1 mL per second, which is 1 cm³ per second.',
            },
            {
              do: 'Work out the permeability',
              ask: 'The area is 78.5 cm² and i = 1.0. What is k = Q ÷ (i × A)?',
              replies: ['0.013 cm/s', '0.13 cm/s', '1.0 cm/s'],
              right: 0,
              why: 'k = 1 cm³/s ÷ (1.0 × 78.5 cm²) = 0.0127 cm/s. That is a clean sand. Forgetting to divide by the area leaves 1.0, which is not a permeability.',
            },
            {
              do: 'Try a clay sample under the same head',
              see: 'Only about 2 mL passes in a whole day. That works out to k near 3 × 10⁻⁷ cm/s, some forty thousand times lower than the sand. Clay barely lets water move.',
            },
          ],
          record: 'In your own words: how you would know from a permeability number whether a layer drains or holds water.',
          after: 'Permeability is the number a dewatering plan is built on. A hundred-fold error in k is a hundred-fold error in the pumps.',
        },
      },
      {
        solve: {
          title: 'Seepage under a levee',
          prompt: 'A sand layer 3 ft thick carries water under a levee. k = 28 ft/day, the head difference is 8 ft over a flow path of 100 ft. What is the flow per foot of levee length, in ft³/day?',
          answer: 6.72,
          tolerance: 0.05,
          unit: 'ft³/day',
          hints: [
            'Gradient i = 8 ÷ 100 = 0.08. Area per foot of levee: 3 ft × 1 ft = 3 ft².',
            'Q = k × i × A = 28 × 0.08 × 3.',
          ],
          solution: 'i = 8 ÷ 100 = 0.08. A = 3 ft × 1 ft = 3 ft². Q = 28 × 0.08 × 3 = 6.72 ft³/day for every foot of levee. A 1,000 ft levee passes 6,720 ft³ a day.',
          after: 'The flow itself is small. What matters is where it comes out, and how hard it pushes there.',
        },
      },
      { pause: 'Any questions so far? Unit slips are the most common reason a seepage answer is off by a hundred, so ask for any conversion again.' },
      {
        note: {
          prompt: 'In your own words: the steps for effective stress in layers, and the two checks you will run on any seepage answer.',
          example: 'Draw the profile, add each layer’s weight, take u from the depth below the table, subtract. Check with submerged weights. For seepage, check the units, and ask if the size is plausible.',
        },
      },
      { say: 'You can now carry water and stress through any layered profile. Next you turn those stresses into settlement, and then into a check you can trust.' },
    ],
    recap: [
      'In layers, add thickness × unit weight, take pore pressure from the depth below the water table only, and check with submerged weights.',
      'Lowering the water table raises effective stress, which can settle buildings far outside the pit that was pumped.',
      'Darcy’s law needs matching units: 1 cm/s is about 2,835 ft/day.',
      'A permeability test turns flow, length, head and area into k; sand is near 0.01 cm/s and clay far lower.',
    ],
    words: [
      { term: 'drawdown', means: 'how far pumping lowers the water table' },
      { term: 'dewatering', means: 'pumping or draining groundwater so an excavation stays dry' },
      { term: 'hydraulic gradient', means: 'head lost per length of flow path' },
      { term: 'permeameter', means: 'the apparatus that measures how fast water passes through a soil sample' },
      { term: 'saturated', means: 'with every gap between grains full of water' },
    ],
    homework: {
      deed: 'Time the flow through two soils and compute a rough k',
      how: '1. Cut the bottoms off two plastic bottles of the same size and turn them neck down. Plug each neck with a coffee filter held by a rubber band. 2. Fill one bottle 4 inches deep with dry sand (play sand or sand from a hardware store) and the other with the same depth of garden soil. 3. Pour 1 cup of water into each, at the same height above the surface, and time how long until it has all passed, or measure what dripped out in 10 minutes. 4. Compute the volume per minute for each and the ratio between them. Write which soil is more permeable and by how many times, and photograph the setup.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce302-7',
    title: 'Settlement by the numbers, and checking it',
    minutes: 14,
    goals: [
      'Work a clay settlement problem from stress to inches, and judge if it is plausible',
      'Compute the time a clay layer takes to settle, with one-way and two-way drainage',
      'Read settlement monument data and compute differential settlement',
    ],
    steps: [
      {
        say: 'Settlement answers are easy to get wrong and hard to notice. Today you work a full case, check it, and read real data from a building.',
        board: {
          title: 'Settlement: Practice',
          lines: [
            'Unit 1: S = Cc·H ÷ (1 + e0) × log10(σ′f ÷ σ′0)',
            'Today: a full case, then checks on size',
            'Time to settle, and which way water drains',
            'Reading settlement data from a building',
          ],
        },
      },
      { say: 'We use the same Cc formula as Unit 1. What is new is the habit: set it up in order, test the size, then ask how long it takes.' },
      {
        say: 'Work the steps in this order. Skipping one is how a settlement ends up wrong by a factor of two or more.',
        board: {
          title: 'Settlement: Steps in Order',
          lines: [
            '1. σ′0 at the middle of the clay layer',
            '2. Δσ at the same depth (2:1 method, or given)',
            '3. Cc, e0 and H from the report. H in feet.',
            '4. S = Cc·H ÷ (1 + e0) × log10[(σ′0 + Δσ) ÷ σ′0]',
            '5. Convert to inches. Ask: is that plausible?',
          ],
        },
      },
      {
        say: 'One worked case. The layer is soft clay under a new floor slab. The numbers come from the engineer’s report.',
        board: {
          title: 'Worked: 8 ft of Clay',
          lines: [
            'Cc = 0.30, e0 = 1.1, H = 8 ft',
            'σ′0 at mid-layer = 1,200 psf. Δσ = 1,500 psf.',
            'S = 0.30 × 8 ÷ 2.1 × log10(2,700 ÷ 1,200)',
            'S = 1.143 × log10(2.25) = 1.143 × 0.352 = 0.402 ft',
            'S = 4.8 inches',
          ],
        },
      },
      { say: 'Is 4.8 inches plausible? It is 5% of the layer’s 96 inches. A few percent is common for soft clay. If you ever get 50%, there is a slip.' },
      { say: 'Check yourself a second way. If Δσ is small next to σ′0, the log is small. If Δσ is twice σ′0, the log is 0.48, and the settlement grows with it.' },
      {
        check: {
          ask: 'A clay layer’s preconsolidation pressure is 3,000 psf. Its σ′0 is 1,000 psf and the load adds 1,200 psf. What happens?',
          replies: [
            'Settlement is small: the clay recompresses, since 2,200 stays under 3,000',
            'Settlement is large and uses the normal Cc',
            'There is no settlement at all',
            'The settlement is the same as a clay with no history',
          ],
          right: 0,
          why: 'A clay remembers the largest stress it has felt. Below that, it recompresses along a much flatter line, often a fifth of Cc or less. Past it, the full Cc applies.',
        },
      },
      {
        solve: {
          title: 'Settlement of a 12 ft clay',
          prompt: 'A clay layer is 12 ft thick. Cc = 0.35, e0 = 0.95, σ′0 at mid-layer = 2,000 psf and the load adds Δσ = 1,000 psf there. What is the settlement, in inches?',
          answer: 4.55,
          tolerance: 0.1,
          unit: 'inches',
          hints: [
            'Cc·H ÷ (1 + e0) = 0.35 × 12 ÷ 1.95 = 2.154 ft.',
            'log10(3,000 ÷ 2,000) = 0.176. Multiply, then convert feet to inches.',
          ],
          solution: 'S = 0.35 × 12 ÷ 1.95 × log10(3,000 ÷ 2,000) = 2.154 × 0.1761 = 0.379 ft = 4.55 inches. That is 3% of the layer’s thickness: plausible.',
          after: 'And 4.55 inches is more than most buildings can take unnoticed. That is a note for the structural engineer.',
        },
      },
      { say: 'Settlement happens as water leaves, so the amount and the time are separate questions. A good report answers both.' },
      {
        say: 'Now time. A soil that will settle 4.5 inches matters less if it takes forty years than if it takes one. It depends on how far the water has to go.',
        board: {
          title: 'Time to Settle',
          lines: [
            't = T × Hdr² ÷ cv, with T = 0.848 for 90% settled',
            '12 ft layer, drains both ways: Hdr = 6 ft',
            'cv = 0.02 ft²/day: t = 0.848 × 36 ÷ 0.02 = 1,526 days',
            'That is about 4.2 years',
            'Drained one way only: Hdr = 12, four times as long',
          ],
        },
      },
      {
        check: {
          ask: 'A clay layer drains only at the top and takes 8 years. Sand drains are added so it also drains at the bottom. About how long now?',
          replies: ['16 years', '4 years', '2 years', '8 years'],
          right: 2,
          why: 'Two-way drainage halves the longest path. Time goes with the path squared, so it falls to a quarter: 8 ÷ 4 = 2 years.',
        },
      },
      {
        solve: {
          title: 'How long to settle',
          prompt: 'A clay layer 20 ft thick drains upward only. cv = 0.05 ft²/day. Using t = 0.848 × Hdr² ÷ cv for 90% settlement, how many years does it take?',
          answer: 18.6,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'One-way drainage: Hdr is the whole thickness, 20 ft.',
            't = 0.848 × 400 ÷ 0.05 = 6,784 days. Divide by 365.',
          ],
          solution: 'Hdr = 20 ft. t = 0.848 × 20² ÷ 0.05 = 6,784 days ÷ 365 = 18.6 years. Add drains at the bottom and the path is 10 ft: a quarter of the time, about 4.6 years.',
          after: 'Nineteen years is a house’s whole first mortgage. That is why preloading and wick drains exist.',
        },
      },
      { say: 'Real clays vary. A silty clay may finish in months, while a thick marine clay takes decades. The lab’s consolidation test supplies cv.' },
      {
        say: 'Once a building is up, the proof is in measurements. Monuments let you watch the ground, and a trend says more than one reading.',
        board: {
          title: 'Monitoring Settlement',
          lines: [
            'Monuments: bolts set in the foundation, one at each corner',
            'Level to a benchmark off the building, same method each time',
            'Read at set dates: weekly at first, then monthly',
            'A curve that flattens: consolidation is ending',
            'A curve that steepens: stop and call the engineer',
          ],
        },
      },
      { say: 'A monument is read to a hundredth of a foot. The skill is repeating the same method each time, not owning fancy equipment.' },
      {
        lab: {
          title: 'Reading settlement monuments',
          at: 2,
          intro: 'Come to the survey line. Ezra has been leveling four bolts on a new building for six months. Let’s turn his rod readings into settlement.',
          steps: [
            {
              do: 'Read the first-day rods',
              see: 'On day one the rod reads 4.52 ft on all four corner bolts, A to D. Each reading is the rod’s distance from the level’s line of sight down to the bolt.',
            },
            {
              do: 'Read them again after six months',
              see: 'Now the rods read A 4.53, B 4.55, C 4.59 and D 4.54 ft. A bigger reading means the bolt is lower, since the line of sight is the same.',
            },
            {
              do: 'Find how far corner C has settled',
              ask: 'Corner C reads 4.59 now and 4.52 at first. How far has it settled?',
              replies: ['0.84 in', '0.07 in', '7 in'],
              right: 0,
              why: 'The change is 4.59 − 4.52 = 0.07 ft. Surveyors read feet, so convert: 0.07 × 12 = 0.84 inches. Corner A moved 0.12 inches.',
            },
            {
              do: 'Compute the tilt between A and C',
              ask: 'A is 30 ft from C. C sank 0.84 in, A sank 0.12 in. What is the slope of the difference?',
              replies: ['1 in 500', '1 in 50', '1 in 5,000'],
              right: 0,
              why: 'The difference is 0.72 in over 30 ft = 360 in, so 0.72 ÷ 360 = 0.002, or 1 in 500. Rules of thumb flag trouble in that neighborhood: cracks in plaster or brick.',
            },
          ],
          record: 'In your own words: how rod readings become settlement, and why the difference between corners matters more than the average.',
          after: 'Tell the structural engineer both numbers: how much, and how uneven. A slow, even sinking is a nuisance. An uneven one cracks walls.',
        },
      },
      { pause: 'Any questions so far? The mix-ups to watch are feet and inches, and one-way against two-way drainage.' },
      {
        explain: {
          ask: 'In your own words: why does settlement need both a number in inches and a number for time?',
          look: ['time', 'drain', 'damage', 'uneven'],
          model: 'The amount tells you how far the building will sink. The time tells you whether it happens before or after the finishes go on, and the water’s path decides how long. Uneven sinking is what cracks walls.',
        },
      },
      { say: 'Codes do not set one limit. A rule of thumb for houses is about an inch in all, and the structural engineer decides what a building can take.' },
      { say: 'You can now estimate, time and monitor settlement. Next: bearing capacity and walls, with real safety factors.' },
    ],
    recap: [
      'Work settlement in order: mid-layer σ′0, Δσ, Cc, e0 and H, the log formula, then inches, then a plausibility check against the layer’s thickness.',
      'A clay recompresses along a flat line until the load passes its preconsolidation pressure, so its history changes the answer.',
      'Time to settle goes with the drainage path squared: two-way drainage takes a quarter of the time of one-way.',
      'Monuments turn rod readings into settlement; report both the amount and the difference between corners.',
    ],
    words: [
      { term: 'preconsolidation pressure', means: 'the largest effective stress a clay has ever felt; below it, the clay recompresses stiffly' },
      { term: 'monument', means: 'a fixed bolt or mark leveled again and again to detect movement' },
      { term: 'benchmark', means: 'a stable point of known elevation that surveys are tied to' },
      { term: 'differential settlement', means: 'the difference in settlement between two points of a structure' },
      { term: 'wick drain', means: 'a strip drain pushed into clay to shorten the path water must travel' },
    ],
    homework: {
      deed: 'Track a real crack or sidewalk joint for two weeks',
      how: '1. Find a crack on a wall, sidewalk, driveway or step at your home or school (with permission if it is not yours). 2. Measure its width with a ruler or a printed crack-width card, and photograph it beside a coin. 3. Mark each end with a pencil line and the date, and measure the width at the same spot. 4. Measure again after one week and after two. 5. Write a table: date, width, notes on weather. Say whether it grew, shrank with the seasons or stayed put, and what you would want an engineer to check. Do not climb or enter anything unsafe.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce302-8',
    title: 'Sizing footings and checking walls',
    minutes: 14,
    goals: [
      'Size a square footing from a column load and an allowable pressure',
      'Check a retaining wall for overturning and for sliding',
      'Say what to change when one check passes and the other fails',
    ],
    steps: [
      {
        say: 'Soil strength is only useful if it ends in a decision: how wide is the footing, and does the wall stay up. Today you make both decisions with numbers.',
        board: {
          title: 'Footings and Walls: Practice',
          lines: [
            'Unit 1: bearing capacity and active pressure',
            'Today: footing width from a column load',
            'Today: overturning and sliding checks',
            'A wall must pass all checks, not just one',
          ],
        },
      },
      { say: 'In real work a footing’s size is a decision the structural and geotechnical engineers make together, and write down.' },
      {
        say: 'A footing spreads a column’s load over enough soil. Divide the load by the allowable pressure, add a little for its own weight, then take the root.',
        board: {
          title: 'Sizing a Square Footing',
          lines: [
            'Required area = load ÷ allowable pressure',
            'Add about 10% for the footing’s own weight',
            'Width B = square root of the area',
            'Round up to a size the crew can form, like 6 in steps',
            'The report says whether the pressure is gross or net',
          ],
        },
      },
      { say: 'Safety factors are not arbitrary. They cover soil that varies, tests that miss, and loads that run higher than planned.' },
      { say: 'The allowable pressure comes from the geotechnical report, and it has already been cut by a safety factor, usually about 3. You do not divide again.' },
      {
        check: {
          ask: 'The report gives an allowable bearing pressure of 3,000 psf. A designer divides it by 3 again. What happens?',
          replies: [
            'The footing is far larger than needed, and more costly',
            'The footing is too small and may fail',
            'Nothing: the safety factor is applied twice on purpose',
            'The footing is the same size',
          ],
          right: 0,
          why: 'The allowable number already holds the safety factor. Dividing again demands three times the area. Safe, but a waste of concrete, so read what the number means before using it.',
        },
      },
      { say: 'Gross pressure includes the footing’s own weight, and net pressure leaves it out. Ask which one the report means.' },
      {
        solve: {
          title: 'Footing width',
          prompt: 'A column carries 60 kips (60,000 lb). The allowable bearing pressure is 3,000 psf. Add 10% for the footing’s weight. What square width B is needed, in feet?',
          answer: 4.69,
          tolerance: 0.03,
          unit: 'ft',
          hints: [
            'Total load is 60,000 × 1.10 = 66,000 lb.',
            'Area = 66,000 ÷ 3,000 = 22 ft². B is the square root of 22.',
          ],
          solution: 'Load with footing weight = 66,000 lb. Area = 66,000 ÷ 3,000 = 22 ft². B = √22 = 4.69 ft. A crew would form 4 ft 9 in square, or round up to 5 ft.',
          after: 'Rounding up is always safe. Rounding down turns a safe pressure into an unsafe one.',
        },
      },
      {
        say: 'Now a wall. Soil pushes, the wall’s weight resists, and you check three ways it could fail.',
        board: {
          title: 'Three Wall Checks',
          lines: [
            'Overturning: resisting moment ÷ overturning moment, ≥ 2',
            'Sliding: base friction ÷ pushing force, ≥ 1.5',
            'Bearing: pressure under the base ≤ allowable',
            'Moments are taken about the toe, the front corner of the base',
            'The push acts H/3 above the base, as in Unit 1',
          ],
        },
      },
      {
        say: 'A concrete wall 10 ft high holds dry sand. Unit 1 gave the push: 2,000 lb per foot, 3.33 ft above the base. The wall weighs 5,500 lb per foot.',
        board: {
          title: 'Worked: Overturning',
          lines: [
            'Pa = 2,000 lb/ft, at 3.33 ft above the base',
            'Overturning moment = 2,000 × 3.33 = 6,667 ft·lb/ft',
            'W = 5,500 lb/ft, acting 3 ft from the toe',
            'Resisting moment = 5,500 × 3 = 16,500 ft·lb/ft',
            'FS = 16,500 ÷ 6,667 = 2.5, which passes (needs 2)',
          ],
        },
      },
      { say: 'Notice the wall’s weight acts through its middle. A wider base puts that weight farther from the toe and raises the resisting moment at once.' },
      {
        solve: {
          title: 'Sliding check',
          prompt: 'The same wall: Pa = 2,000 lb/ft pushes it, and W = 5,500 lb/ft. Base friction is 0.45 times the weight. What is the safety factor against sliding?',
          answer: 1.24,
          tolerance: 0.01,
          hints: [
            'Resisting force = 0.45 × 5,500 lb/ft.',
            'FS = resisting force ÷ Pa.',
          ],
          solution: 'Friction = 0.45 × 5,500 = 2,475 lb/ft. FS = 2,475 ÷ 2,000 = 1.24. That is below 1.5, so the wall fails the sliding check even though it passed overturning.',
          after: 'This is the usual story. A wall that passes one check and fails another is common, and the fix is not to ignore it.',
        },
      },
      { say: 'Passive resistance of the soil in front of the base helps too. Engineers count only part of it, since that soil may be dug away later.' },
      {
        check: {
          ask: 'A wall has an overturning factor of 2.5 and a sliding factor of 1.24. The needs are 2.0 and 1.5. What should the designer do?',
          replies: [
            'Widen the base or add a shear key under it, then recheck',
            'Nothing: one good factor is enough',
            'Make the wall taller',
            'Take out the weep holes',
          ],
          right: 0,
          why: 'Sliding is short. A wider base adds weight and friction; a shear key digs into the soil below. A taller wall catches more soil and makes sliding worse. And weep holes cut the push.',
        },
      },
      { say: 'Let’s see soil fail on a small scale. Plate load tests are real: engineers run them on site, with bigger plates and a jack.' },
      {
        lab: {
          title: 'A plate load test',
          at: 1,
          intro: 'Come over to the testing machine. Nadia has a 2 inch square plate on a tray of compacted sand, loaded in steps while a dial gauge reads the sinking.',
          steps: [
            {
              do: 'Set the plate and zero the dial gauge',
              see: 'The plate is 2 in by 2 in, so its area is 4 in². The gauge arm rests on the plate and reads zero. Weights hang on a hanger above.',
            },
            {
              do: 'Add load in steps and read the gauge',
              see: 'At 50 lb the plate sinks 0.02 in, at 100 lb 0.05 in, at 150 lb 0.10 in, at 200 lb 0.19 in. The sinking grows faster than the load. The soil is nearing its limit.',
            },
            {
              do: 'Add the next 60 lb',
              see: 'At about 260 lb the plate plunges 1.5 inches in seconds, and sand heaves up around its edges. The soil has failed in shear. That is the ultimate load.',
            },
            {
              do: 'Turn the ultimate load into a pressure',
              ask: 'The plate failed at 260 lb on an area of 4 in². What is the ultimate pressure?',
              replies: ['1,040 psi', '65 psi', '260 psi'],
              right: 1,
              why: 'Pressure = load ÷ area = 260 lb ÷ 4 in² = 65 psi. Multiplying by the area, 1,040, gets the units wrong. Always divide load by area.',
            },
            {
              do: 'Apply a safety factor of 3',
              ask: 'What is the allowable pressure for this sand?',
              replies: ['195 psi', '65 psi', '22 psi'],
              right: 2,
              why: 'q_all = 65 ÷ 3 = 21.7, about 22 psi. A plate this small does not behave like a wide footing, so real design never relies on one small plate alone.',
            },
          ],
          record: 'In your own words: what you saw that told you the soil had failed, and why the allowable pressure is lower than the failure load.',
          after: 'Plate load tests are real, but on real jobs a bigger plate is used. The idea is exactly what you just did.',
        },
      },
      { pause: 'Any questions so far? The usual stumbling points are which number already holds the safety factor, and which way a fix pushes the check.' },
      {
        note: {
          prompt: 'In your own words: the steps to size a footing, and what you do when a wall passes one check and fails another.',
          example: 'Footing: load plus 10%, divide by allowable pressure, root, round up. Wall: check overturning, sliding and bearing. If one fails, change the design and recheck all three.',
        },
      },
      { say: 'Unit 2 ends here. You can name soils, move water and stress through layers, predict settlement, and size footings and walls.' },
    ],
    recap: [
      'Footing width: load plus about 10% for its weight, divided by the allowable pressure, then the square root, rounded up.',
      'An allowable pressure already holds its safety factor; do not divide again.',
      'A wall needs overturning of at least 2, sliding of at least 1.5, and an acceptable pressure under its base.',
      'When a wall passes one check and fails another, change the design (a wider base or shear key) and check all three again.',
    ],
    words: [
      { term: 'allowable bearing pressure', means: 'the pressure a footing may put on the soil, after the safety factor' },
      { term: 'overturning', means: 'the failure of a wall rotating about its toe' },
      { term: 'sliding', means: 'the failure of a wall sliding forward along its base' },
      { term: 'toe', means: 'the front corner of a wall’s base, about which it would tip' },
      { term: 'shear key', means: 'a block under a wall’s base that digs into the soil to resist sliding' },
    ],
    homework: {
      deed: 'Size a footing for a fence post or a mailbox post',
      how: '1. Pick a real post at home or a real sign near you, and measure how tall it is above the ground and how wide its face is. 2. Use a wind force of 15 lb for every square foot of face area as a simple rule. Multiply by the post’s face area, and by the height of the face’s middle above the bottom of the footing (ground height plus the footing depth you are trying), to get an overturning moment. 3. For a round concrete footing 1 ft across, find the weight (concrete is 150 lb per cubic foot) and the moment it gives about its edge for depths of 2, 3 and 4 ft. 4. Find the shallowest depth where resisting moment is at least twice the overturning moment. Write the result in a table and say this is a paper exercise and a real fence or sign follows its local code.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce302-9',
    title: 'Reading a boring log and a geotechnical report',
    minutes: 14,
    goals: [
      'Read a boring log: depth, blow counts, N value, soil name and water level',
      'Turn N values into words like stiff clay or medium dense sand',
      'Explain a boring log to a client in a short, plain email',
    ],
    steps: [
      {
        say: 'Welcome to the job. A client has a lot and one question: can I build here? The answer starts with a boring log, and ends with you explaining it.',
        board: {
          title: 'Boring Logs and Reports',
          lines: [
            'A client asks: can I build here?',
            'The answer starts with a boring log',
            'Then the engineer’s report: findings and advice',
            'Then you tell the client, in plain words',
          ],
        },
      },
      { say: 'The case: a homeowner wants a one-story addition on her house. A crew bored one hole in the yard, and a lab tested the samples.' },
      {
        say: 'A boring log is the record of that hole. Every geotechnical job starts with one, and every column has a meaning.',
        board: {
          title: 'A Boring Log, Column by Column',
          lines: [
            'Depth: feet below the ground surface',
            'Sample: where a split spoon was driven, with blows per 6 in',
            'N: blows for the last 12 inches of an 18 inch drive',
            'Soil: name and USCS symbol, color, moisture',
            'Water: level seen while drilling, and after it settles',
          ],
        },
      },
      { say: 'The standard penetration test drops a 140 pound hammer 30 inches onto a rod, and counts blows for each six inches of drive.' },
      { say: 'The first six inches only seat the spoon in disturbed ground. So N adds the second and third sets of blows. It is a rough strength gauge.' },
      {
        solve: {
          title: 'Find N',
          prompt: 'The blows for the three 6 inch sets of a test are 6, 9 and 12. What is the N value?',
          answer: 21,
          hints: [
            'The first 6 inches do not count. Use the second and third sets.',
            'N = 9 + 12.',
          ],
          solution: 'The first set (6) only seats the spoon. N = 9 + 12 = 21 blows per foot.',
          after: 'A twenty-one is a firm number. In clay it is a very stiff soil, in sand a medium dense one.',
        },
      },
      {
        say: 'N has no units, but it has meaning. Engineers read it with these rough guides. Different hammers and soils make them approximate, never exact.',
        board: {
          title: 'From N to Words',
          lines: [
            'Clay: under 4 soft, 4–8 medium stiff, 8–15 stiff',
            'Clay: 15–30 very stiff, over 30 hard',
            'Sand: under 4 very loose, 4–10 loose, 10–30 medium dense',
            'Sand: 30–50 dense, over 50 very dense',
            'Rough guides. Hammers and soils vary.',
          ],
        },
      },
      {
        check: {
          ask: 'A boring finds N = 21 in a clay. How would a log describe it?',
          replies: ['Very stiff', 'Soft', 'Medium stiff', 'Hard'],
          right: 0,
          why: 'For clay, N from 15 to 30 is very stiff. Soft is under 4, medium stiff is 4 to 8, and hard begins above 30.',
        },
      },
      {
        say: 'Now our homeowner’s log. Read it top to bottom and say it in words as you go.',
        board: {
          title: 'Worked: The Boring at the Yard',
          lines: [
            '0 to 1 ft: topsoil',
            '1 to 5 ft: fat clay (CH), brown, N = 5, medium stiff',
            '5 to 12 ft: lean clay (CL), gray-brown, N = 12, stiff',
            '12 to 25 ft: silty sand (SM), N = 24, medium dense',
            'Water seen at 9 ft while drilling',
          ],
        },
      },
      { say: 'In words: topsoil, medium stiff fat clay, stiffer lean clay, then sand. Strength grows with depth, and the water is below a shallow footing.' },
      {
        say: 'The engineer’s report builds on the log. Every report has these parts, and the client usually reads only the third one.',
        board: {
          title: 'The Report’s Parts',
          lines: [
            'Project and site description',
            'Subsurface conditions: logs, lab results, water',
            'Recommendations: footing type, depth, allowable pressure',
            'Earthwork: compaction, drainage, excavation',
            'Limitations: one boring is a sample, not a promise',
          ],
        },
      },
      {
        check: {
          ask: 'The log shows water at 9 ft. The report puts the footing 2 ft below grade. Is the water a worry for the footing?',
          replies: [
            'Not for the footing, but it matters for a basement or deep digs',
            'Yes, the water will flood the footing',
            'No, water never matters to a foundation',
            'Only if the clay is stiff',
          ],
          right: 0,
          why: 'The footing sits well above the water table. But water at 9 ft would matter for a basement, a deep utility trench or a deep pile. Match the water to the work.',
        },
      },
      { say: 'Read the limitations too. One boring tells you about one spot, and soil changes in a few feet. Good reports say how many borings were drilled.' },
      { say: 'Your job is not to repeat the report. It is to say what it means for this client, in words she can use to decide, and say what you do not know.' },
      { pause: 'Any questions so far? The N value and the words that go with it are what you will use most, so ask about any of them again.' },
      {
        code: {
          title: 'An email to the homeowner',
          kind: 'write',
          prompt: 'Write an email of 90 to 150 words to the homeowner. Say what the soil is, what the water level means, one worry about the clay near the surface, and that the full report is coming.',
          starter: 'Hi, the soil is fine and you can build.',
          tests: [
            { name: 'Between 90 and 150 words', words: [90, 150] },
            { name: 'In three to six paragraphs', paragraphs: [3, 6] },
            { name: 'Names the clay', uses: 'clay', flags: 'i' },
            { name: 'Says where the water is: 9 ft', uses: '9 ft|9 feet|nine feet|nine ft', flags: 'i' },
            { name: 'Says the full report is coming', uses: 'report', flags: 'i' },
            { name: 'Makes no promise or guarantee', lacks: 'guarantee|always|never|promise', flags: 'i' },
          ],
          hints: [
            'Start with what the crew found: topsoil, then clay, then sand.',
            'Give the water depth in feet and say what it does or does not affect.',
            'Close by saying the engineer’s report will give footing depth and width.',
          ],
          solution: 'Hi Maria,\n\nThe drilling crew found about a foot of topsoil, then soft to medium clay down to 5 feet, stiffer clay to 12 feet, and sandy soil below that. Water showed up at 9 feet, which is deeper than a normal footing, so it should not touch your new walls.\n\nMy main worry is the clay near the surface. It is softer than the layer below it, so a footing could settle if we ignore it. The engineer’s full report will say how deep to dig and how wide to make the footings.\n\nOne boring tells us about one spot, so please hold off on ordering materials. I will send the report as soon as it arrives.\n\nThanks,\nAlex',
          review: 'Look for plain words, the actual soil and water numbers, one honest worry, and no promise. A client should know what comes next.',
          after: 'That is an email a client can use. It says what was found, what it means, and what is still unknown.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you read a boring log, and the one thing you would never tell a client from a single boring.',
          example: 'Depth, blows, N, soil name and water. I would never tell her the whole lot is fine, since one boring is one spot.',
        },
      },
      { say: 'Next you go to the site. The report says how to compact the fill, and someone has to test that it was done.' },
    ],
    recap: [
      'A boring log lists depth, blows per 6 inches, N, the soil’s name and symbol, and the water level seen.',
      'N adds the second and third 6 inch sets of blows; clay at 8–15 is stiff and sand at 10–30 is medium dense.',
      'A report has findings, recommendations, earthwork notes and limitations; one boring is a sample, not a promise.',
      'To a client, give what was found, what it means, and what is unknown, in plain words and never as a guarantee.',
    ],
    words: [
      { term: 'boring log', means: 'the written record of a drilled hole: depths, samples, soils and water' },
      { term: 'N value', means: 'blows for the last foot of a standard penetration test, a rough gauge of strength' },
      { term: 'split spoon', means: 'the steel tube driven into the ground to take a sample' },
      { term: 'geotechnical report', means: 'the engineer’s findings and advice on soil, foundations and earthwork for a site' },
      { term: 'stiff and dense', means: 'the words for clay and sand strength, tied to N values' },
    ],
    homework: {
      deed: 'Write a one-page plain summary of a real boring log',
      how: '1. Find a real boring log. Many state transportation departments and cities post them in bridge or road project documents: search "boring log" and your state’s transportation department. If you cannot find one, use the boring from this lesson. 2. List each layer: depth, soil name, N value and its word (stiff, medium dense), and the water depth. 3. Write one page for a client who knows nothing: what is down there, what the water means, one worry, and what the full report must say. 4. Keep the log and your page together in one file to show.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce302-10',
    title: 'Earthwork day: compaction tests in the field',
    minutes: 14,
    goals: [
      'Read a compaction spec: maximum density, percent, moisture window',
      'Turn a field test into dry density, relative compaction and pass or fail',
      'Report a failing test honestly, with the action that follows',
    ],
    steps: [
      {
        say: 'Today you are the field technician on a parking-lot pad. A contractor is placing fill, and your numbers decide whether the next layer goes on.',
        board: {
          title: 'Earthwork Day',
          lines: [
            'Case: fill for a parking-lot pad, placed in layers',
            'Spec: 95% of the lab maximum, moisture near optimum',
            'Test, calculate, decide, report',
            'A failing number is written down as it is',
          ],
        },
      },
      { say: 'Fill goes down in layers called lifts, about eight inches loose, then rolled. Each lift is tested before the next goes on. A fail is reworked.' },
      { say: 'Before the work, the lab ran a Proctor test on the borrow soil. Its results sit in the spec, and everything you do is measured against them.' },
      { say: 'Your tools are simple: a gauge or a sand cone, a scale, a notebook and a calculator. The skill is doing the same steps the same way every time.' },
      {
        say: 'Read the spec first, every time. It tells you the target density, the moisture window and the test methods.',
        board: {
          title: 'Reading the Spec',
          lines: [
            'Maximum dry density 126.0 pcf at optimum moisture 10.0%',
            'Spec: 95% or more, so 119.7 pcf dry',
            'Moisture: within 2 points of optimum, 8% to 12%',
            'Field tests: nuclear gauge (D6938) or sand cone (D1556)',
            'Lab maximum: modified Proctor, ASTM D1557',
          ],
        },
      },
      {
        say: 'Three tests came in on the first afternoon. Work each from its two field numbers, wet density and water content.',
        board: {
          title: 'Worked: Three Field Tests',
          lines: [
            'Test 1: 134.2 wet, w 11.5%. Dry 120.4, 95.5%. Passes.',
            'Test 2: 131.0 wet, w 15.0%. Dry 113.9, 90.4%. Fails.',
            'Test 3: 128.0 wet, w 6.0%. Dry 120.8, 95.8%.',
            'Test 3 is 4 points dry of optimum. Spec allows 2: a fail.',
            'Test 2 is also 5 points wet. Too wet to roll to density.',
          ],
        },
      },
      {
        check: {
          ask: 'Test 3 reaches 95.8% density but is 4 points dry of optimum, and the spec allows 2. What does the report say?',
          replies: [
            'Fails on moisture: note it and retest after the area is conditioned',
            'Passes: density is the only number that matters',
            'Passes after rounding the moisture up to 8%',
            'Ignore moisture, since density passed',
          ],
          right: 0,
          why: 'Both numbers are in the spec. Fill that is too dry may meet density today but swell or collapse when it later gets wet. You report the miss and retest after wetting.',
        },
      },
      { say: 'Too-wet fill pumps: it rolls like a waterbed, and more rolling worsens it. Disc it to dry in sun and wind, or mix in drier soil, then roll again.' },
      {
        solve: {
          title: 'Another gauge test',
          prompt: 'A nuclear gauge reads 133.0 pcf wet at a water content of 9.0%. The lab maximum is 126.0 pcf. What is the relative compaction, in percent?',
          answer: 96.8,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Dry density first: 133.0 ÷ 1.09.',
            'Then divide that by 126.0 and multiply by 100.',
          ],
          solution: 'Dry density = 133.0 ÷ 1.09 = 122.0 pcf. Relative compaction = 122.0 ÷ 126.0 = 0.968, or 96.8%. Moisture of 9% is in the window. It passes.',
          after: 'A pass on both counts. You write it down just as carefully as a fail.',
        },
      },
      { say: 'The nuclear gauge is quick but holds a small radioactive source. Only trained, certified staff carry it. The sand cone needs no source.' },
      { say: 'The sand cone idea: dig a hole, weigh the soil, fill the hole with sand of known density, and use the sand’s weight to find the hole’s volume.' },
      {
        lab: {
          title: 'A sand cone density test',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has a sand cone kit set up on a pad of compacted fill. Let’s find its density the old-fashioned way.',
          steps: [
            {
              do: 'Dig the hole and save every crumb',
              see: 'Nadia levels a spot and digs a hole about 6 inches deep with a small tool, putting every crumb in a bag. The soil weighs 4.80 lb wet.',
            },
            {
              do: 'Fill the hole with calibrated sand',
              see: 'She sets the cone over the hole and opens the valve. Sand runs until it stops. The sand in the hole, not counting the cone, weighs 4.02 lb. This sand weighs 96.0 pounds per cubic foot.',
            },
            {
              do: 'Find the hole’s volume',
              ask: 'The hole took 4.02 lb of sand at 96.0 pcf. What is its volume?',
              replies: ['0.042 ft³', '0.24 ft³', '4.02 ft³'],
              right: 0,
              why: 'Volume = weight ÷ density = 4.02 ÷ 96.0 = 0.0419 ft³. Multiplying the two by mistake gives 386, so check that the size makes sense for a small hole.',
            },
            {
              do: 'Dry the soil and weigh it again',
              ask: 'The 4.80 lb of soil weighs 4.29 lb after drying. What is its water content?',
              replies: ['10.6%', '11.9%', '0.51%'],
              right: 1,
              why: 'Water = 4.80 − 4.29 = 0.51 lb. Water content is water ÷ DRY weight = 0.51 ÷ 4.29 = 11.9%. Dividing by the wet weight gives the common slip, 10.6%.',
            },
            {
              do: 'Work out the densities',
              see: 'Wet density = 4.80 ÷ 0.0419 = 114.6 pcf. Dry density = 114.6 ÷ 1.119 = 102.4 pcf. This fill’s lab maximum is 108.0 pcf at 12.5%, and its spec is 95%.',
            },
          ],
          record: 'In your own words: why the hole’s volume is found from sand, and which weight water content is divided by.',
          after: 'The sand cone is slow, but it needs no license and no source. Many small jobs still use it.',
        },
      },
      {
        solve: {
          title: 'Does the sand cone test pass?',
          prompt: 'The sand cone test gave a dry density of 102.4 pcf. The lab maximum for this fill is 108.0 pcf and the spec is 95%. What is the relative compaction, in percent?',
          answer: 94.8,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Relative compaction = 102.4 ÷ 108.0.',
            'Multiply by 100 and compare with the spec of 95.',
          ],
          solution: 'Relative compaction = 102.4 ÷ 108.0 = 0.948, or 94.8%. The spec is 95%. This test fails by two tenths of a point.',
          after: 'Two tenths short. This is exactly where your honesty is tested.',
        },
      },
      { say: '94.8% against a 95% spec is a fail. You do not round it up. You report 94.8%, mark it failed, and let the engineer decide what to do.' },
      {
        check: {
          ask: 'The test is 94.8%. The contractor says the crew is waiting and asks you to call it a pass. What do you do?',
          replies: [
            'Report 94.8% as a fail; only the engineer can accept an exception',
            'Round to 95% and pass it',
            'Skip the test and move on',
            'Delete it and retest elsewhere without saying so',
          ],
          right: 0,
          why: 'Your numbers are the record. Rounding up, hiding a test or retesting in a better spot ruins trust and can put a building on bad fill. Report it, and let the engineer rule.',
        },
      },
      {
        say: 'Your numbers end up in the daily field report. It is short and exact, so the engineer and contractor can both act on it.',
        board: {
          title: 'The Daily Field Report',
          lines: [
            'Date, weather, project, area and lift',
            'Each test: place, method, wet density, w, dry, % compaction',
            'Pass or fail against the spec, in plain words',
            'What was told to the contractor, and by whom',
            'The retest: when and where, after the rework',
          ],
        },
      },
      { pause: 'Any questions so far? Wet to dry density is the step people skip, and a fail called a pass is the mistake that costs the most.' },
      {
        note: {
          prompt: 'In your own words: write the report line for the failed sand cone test, with the numbers and what happens next.',
          example: 'Test 4, sand cone, west bay lift 2: wet 114.6 pcf, w 11.9%, dry 102.4 pcf, 94.8% of 108.0. Fails the 95% spec. Contractor told to reroll; retest to follow.',
        },
      },
      { say: 'Fill is tested one lift at a time because what is buried stays buried. Next: the digging itself, and what protects the people in it.' },
    ],
    recap: [
      'Read the spec first: lab maximum and optimum moisture, the percent required, the moisture window and the test methods.',
      'A field test gives wet density and water content; dry density is wet ÷ (1 + w), and relative compaction is dry ÷ lab maximum.',
      'Water content divides by the dry weight of the soil, and a sand cone finds a hole’s volume from the sand that fills it.',
      'Report a near miss as the fail it is; only the engineer can accept an exception.',
    ],
    words: [
      { term: 'lift', means: 'one layer of fill, spread loose and compacted before the next goes on' },
      { term: 'nuclear gauge', means: 'a field instrument that reads density and moisture, held only by trained staff' },
      { term: 'sand cone', means: 'a field density test that finds a hole’s volume by filling it with sand of known density' },
      { term: 'field report', means: 'the daily record of tests, results, instructions and weather' },
      { term: 'borrow soil', means: 'fill brought from another place for use at the site' },
    ],
    homework: {
      deed: 'Measure the density and moisture of soil in a hole at home',
      how: '1. Dig a hole about 4 inches across and 4 inches deep in a pot of soil, or in your own yard after an 811 call (it is free), saving every bit in a bag. Skip this if the ground may be contaminated, such as next to an old painted house. 2. Line the hole with a thin plastic bag and fill it with water from a measuring cup. The water’s volume is the hole’s volume (1 cup is about 237 mL). 3. Weigh the soil in grams on a kitchen scale. Wet density in g/mL times 62.4 gives pounds per cubic foot. 4. Spread the soil on an old tray to dry in a sunny window for a few days until the weight stops dropping. 5. Compute water content (water ÷ dry weight) and dry density. Write all numbers in a table.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce302-11',
    title: 'Trenches, slopes and keeping water out',
    minutes: 14,
    goals: [
      'State the OSHA trench rules: depth, protective systems, ladders, spoil and 811',
      'Find a trench’s slope, top width and soil volume for each soil type',
      'Say what to do about water in a trench and after a rain',
    ],
    steps: [
      {
        say: 'Trench day. A crew will dig an eight-foot trench for a sewer pipe, and the foreman wants your answer before the machine starts.',
        board: {
          title: 'Trench Day',
          lines: [
            'A crew will dig an 8 ft trench for a sewer pipe',
            'The foreman asks: can we leave it open?',
            'Soil type sets the slope or the system',
            'Cave-ins are among the deadliest construction hazards',
          ],
        },
      },
      { say: 'The foreman radios from the site: eight feet deep, clay, three feet wide, one day of work. Nobody wants to haul in a trench box. Can they just dig it?' },
      {
        say: 'The answer is in the federal rules, written down in OSHA’s standard for excavations. Know these cold.',
        board: {
          title: 'The OSHA Rules in Brief',
          lines: [
            '5 ft deep or more: a protective system, unless in stable rock',
            'A competent person inspects before work, daily, after rain',
            '4 ft or deeper: a ladder or ramp within 25 ft of workers',
            'Spoil and tools at least 2 ft from the edge',
            'Call 811 first: utilities may be buried where you dig',
          ],
        },
      },
      { say: 'A protective system is one of three things: slope the sides back, shore them with supports, or shield the workers inside a trench box.' },
      { say: 'A competent person is not just a title. It is someone trained to spot the hazards, with the authority to stop the work. The authority is the point.' },
      {
        say: 'Which fits depends on the soil. OSHA sorts every soil into one of three types, and the competent person tests it on site.',
        board: {
          title: 'OSHA Soil Types',
          lines: [
            'Type A: cohesive, 1.5 tsf or more. The stiffest.',
            'Type B: cohesive, 0.5 to 1.5 tsf, and some silts and gravels',
            'Type C: under 0.5 tsf, sand, and soil with seeping water',
            'Fissured, vibrated or dug-before soil is never Type A',
            'tsf means tons per square foot of unconfined strength',
          ],
        },
      },
      {
        check: {
          ask: 'Water is seeping out of a clay trench wall. What soil type must the competent person assume?',
          replies: ['Type A', 'Type B', 'Type C', 'Stable rock'],
          right: 2,
          why: 'Soil with water freely seeping out of it is Type C, the weakest class. A clay that would be Type A or B when dry takes the most cautious slope or system when it seeps.',
        },
      },
      {
        say: 'Sloping is the cheapest system if there is room. The steepest slope allowed depends on the type, and it is written as horizontal to vertical.',
        board: {
          title: 'Maximum Slopes (Horizontal : Vertical)',
          lines: [
            'Type A: 3/4 : 1, about 53 degrees',
            'Type B: 1 : 1, 45 degrees',
            'Type C: 1½ : 1, about 34 degrees',
            'These hold for excavations up to 20 ft deep',
            'Deeper than 20 ft: an engineer designs it',
          ],
        },
      },
      {
        solve: {
          title: 'Top width of a sloped trench',
          prompt: 'A trench is 6 ft deep in Type C soil. The sides are sloped 1½ : 1, and the bottom is 3 ft wide. How wide is the trench at the top, in feet?',
          answer: 21,
          unit: 'ft',
          hints: [
            'Each side runs back 1.5 ft for every foot of depth: 1.5 × 6 ft.',
            'Add the two sides to the bottom: 3 + 9 + 9.',
          ],
          solution: 'Each side runs back 1.5 × 6 = 9 ft. Top width = 3 + 9 + 9 = 21 ft. A 3 ft pipe trench needs a 21 ft wide cut at the top.',
          after: '21 feet for a 3 foot trench. That is why slopes need space, and why some jobs choose a box.',
        },
      },
      {
        solve: {
          title: 'How much soil comes out',
          prompt: 'A trench is 8 ft deep in Type B soil, sloped 1 : 1 each side, with a 3 ft bottom. How many cubic yards come out of 100 ft of trench?',
          answer: 326,
          tolerance: 1,
          unit: 'cubic yards',
          hints: [
            'Top width = 3 + 8 + 8 = 19 ft. Cross-section area = average width × depth.',
            'Area = (3 + 19) ÷ 2 × 8 = 88 ft². Multiply by 100 ft, then divide by 27.',
          ],
          solution: 'Top width = 19 ft. Area = (3 + 19) ÷ 2 × 8 = 88 ft². Volume = 88 × 100 = 8,800 ft³, and 8,800 ÷ 27 = 326 cubic yards.',
          after: 'That is about thirty truckloads, to dig and then refill. Now compare a box.',
        },
      },
      { say: 'A trench box lets you dig near three feet wide: 24 ft² of cross-section, or 89 cubic yards per 100 feet. The slope moves nearly four times the soil.' },
      { say: 'That is the real tradeoff. A slope needs room and hauling. A box needs a rented box and an excavator that can set it, but moves far less soil.' },
      { say: 'Water is the other half. Unit 1 showed upward seepage can push soil out of a pit bottom, and a trench deep in wet sand can do the same.' },
      {
        say: 'There are a few standard ways to keep a trench workable. The competent person picks the one that fits the soil and the flow.',
        board: {
          title: 'Keeping Water Out',
          lines: [
            'Sump pump: a pit in the trench, fine for small seepage',
            'Wellpoints: small wells along the trench lower the table',
            'Berms: divert rain so it does not run into the cut',
            'No one works in standing water without an inspection',
            'A soft, bubbling bottom in sand means the gradient is near 1',
          ],
        },
      },
      {
        check: {
          ask: 'After a heavy rain, a trench that was fine yesterday shows cracks along its edge. What happens next?',
          replies: [
            'Everyone climbs out, and the competent person inspects before anyone returns',
            'The crew works faster to finish before it collapses',
            'The crew adds a ladder and keeps going',
            'Nothing: cracks are normal after rain',
          ],
          right: 0,
          why: 'Rain and cracks are the signs of a cave-in to come. OSHA requires inspection after rain, and no one goes back in until the competent person has checked and made it safe.',
        },
      },
      { pause: 'Any questions so far? The soil types and the slope numbers are worth drilling until they are automatic.' },
      {
        code: {
          title: 'A toolbox talk for the crew',
          kind: 'write',
          prompt: 'Write a 70 to 140 word talk to the crew about the 8 ft Type B trench. Mention the slope or system, the ladder, the spoil pile, the competent person and rain.',
          starter: 'Be careful out there.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Names the competent person', uses: 'competent person', flags: 'i' },
            { name: 'Mentions the ladder', uses: 'ladder', flags: 'i' },
            { name: 'Gives the 2 ft spoil distance', uses: '2 ft|2 feet|two feet|two ft', flags: 'i' },
            { name: 'Mentions rain', uses: 'rain', flags: 'i' },
            { name: 'Says how to protect the trench: slope, box or shoring', uses: 'slope|box|shor', flags: 'i' },
          ],
          hints: [
            'Say the depth, the soil type and what protects the sides.',
            'Give the ladder rule and the 2 ft rule for the spoil pile.',
            'End with who inspects, and when: before work and after rain.',
          ],
          solution: 'Crew, today’s trench is 8 feet deep in Type B soil, so it needs a protective system before anyone goes in. We will slope the sides one to one. Keep every spoil pile and tool at least 2 feet from the edge. A ladder must be within 25 feet of anyone working in the trench. The competent person inspects it before we start and again after any rain, and if you see cracks, bulging or water, climb out and tell me. Call 811 before we dig any new section. Nobody works in the trench until it has been checked. Ask questions now, not in the hole.',
          review: 'Look for the depth and soil type, the protective system, the ladder, the 2 ft rule, and the inspection after rain. It should sound like a person talking to a crew.',
          after: 'Short, specific and easy to repeat. That is what a crew will actually remember.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the answer you give the foreman who asks to leave an 8 ft trench open for a day.',
          example: 'No. At 5 ft or deeper it needs a protective system. For this soil we slope it or use a box, and the competent person inspects it first.',
        },
      },
      { say: 'Rules get updated. Read the current OSHA standard before a real job, and check whether your state runs its own program.' },
    ],
    recap: [
      'At 5 ft deep a trench needs protection; a competent person inspects daily and after rain; a ladder within 25 ft; spoil 2 ft back; call 811.',
      'Soil types: A is the stiffest, B in between, C the weakest, and soil with seeping water is treated as C.',
      'Maximum slopes to 20 ft deep: A is 3/4:1, B is 1:1 and C is 1½:1; slopes need room and move much more soil than a box.',
      'Keep water out with sumps, wellpoints and berms, and after rain or cracks everyone out until inspected.',
    ],
    words: [
      { term: 'competent person', means: 'the person on site trained and authorized to inspect an excavation and fix hazards' },
      { term: 'protective system', means: 'sloping, shoring or a trench box that keeps a trench from caving in' },
      { term: 'spoil', means: 'the soil dug out of a trench and piled nearby' },
      { term: 'wellpoint', means: 'a small pumped well used to lower the water table along an excavation' },
      { term: '811', means: 'the number to call before digging so buried utilities can be marked' },
    ],
    homework: {
      deed: 'Make a one-page trench safety card and share it',
      how: '1. Read OSHA’s trenching and excavation page and write down the five rules from the board in your own words. 2. Make a table for Type A, B and C soil with the maximum slope and the top width of a 6 ft deep trench with a 3 ft bottom. 3. Add the number to call before digging in your area: 811. 4. Print or send the card to one person who digs, such as a parent, a landscaper or a plumber, and ask whether anything is missing. Do not enter or dig any trench yourself.',
      link: 'https://www.osha.gov/trenching-excavation',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce302-12',
    title: 'Foundation advice for a house addition',
    minutes: 14,
    goals: [
      'Turn a report’s allowable pressure into a footing width and depth',
      'Explain frost depth, clay and drainage to a homeowner in plain words',
      'Say where a junior engineer’s authority ends and what ethics require',
    ],
    steps: [
      {
        say: 'Your last case on the job. A homeowner is adding a room, the geotechnical report exists, and you turn it into advice a person can act on.',
        board: {
          title: 'A Foundation Recommendation',
          lines: [
            'Client: a homeowner adding a 20 × 24 ft room',
            'Report: stiff clay, 2,000 psf allowed at 30 in down',
            'Your job: footing width, depth and a plain letter',
            'Know where your authority ends',
          ],
        },
      },
      { say: 'The addition is one story, wood frame, on a strip footing under each wall. You are the junior engineer, and a licensed engineer will sign the letter.' },
      {
        say: 'First list what the report gave you. The recommendation can use only what it found.',
        board: {
          title: 'What the Report Gave Us',
          lines: [
            'Soil: stiff lean clay (CL), PI = 18, N = 10 to 14',
            'Allowable bearing pressure: 2,000 psf at 30 in below grade',
            'Frost depth in this area: 30 inches',
            'Water table: below 20 ft',
            'Watch: surface clay swells when wet, shrinks when dry',
          ],
        },
      },
      { say: 'Frost first. Water in soil expands as it freezes and can lift a footing. So footings go below the frost depth, set by the local building department.' },
      { say: 'In a warm climate frost depth is a foot or less, and in a cold one four feet or more. Never assume: ask the building department.' },
      {
        check: {
          ask: 'The clay is just as stiff at 12 inches deep as at 30. Why is the footing still put 30 inches down?',
          replies: [
            'Frost can lift a shallower footing, so it goes below the 30 in frost depth',
            'The clay is weaker at 12 inches',
            'A shallow footing costs more to build',
            'Building codes forbid concrete above 24 inches',
          ],
          right: 0,
          why: 'Freezing soil heaves and lifts whatever sits in it. Putting the base of the footing below the frost depth keeps it in ground that does not freeze. Soil strength is a separate question.',
        },
      },
      {
        say: 'Now the width. Take the weight on each foot of wall, add a little for the footing itself, and divide by the allowable pressure.',
        board: {
          title: 'Strip Footing Width',
          lines: [
            'Wall load: 2,400 lb per foot of wall (roof, wall, floor)',
            'Add 10% for the footing’s weight: 2,640 lb/ft',
            'Width = load per foot ÷ allowable pressure',
            'b = 2,640 ÷ 2,000 = 1.32 ft, about 15.8 inches',
            'Round up to a form size, like 16 inches',
          ],
        },
      },
      {
        solve: {
          title: 'Footing width for another wall',
          prompt: 'A heavier wall carries 2,500 lb per foot. Add 10% for the footing’s weight. The allowable pressure is 2,000 psf. What strip width is needed, in inches?',
          answer: 16.5,
          tolerance: 0.1,
          unit: 'inches',
          hints: [
            'Load with the footing: 2,500 × 1.10 = 2,750 lb per foot.',
            'Width = 2,750 ÷ 2,000 ft, then multiply by 12 for inches.',
          ],
          solution: 'Load = 2,500 × 1.10 = 2,750 lb/ft. Width = 2,750 ÷ 2,000 = 1.375 ft, which is 16.5 inches. A crew would form 18 inches.',
          after: 'Round up to the next form width. A footing a half inch short is a footing overloaded.',
        },
      },
      {
        say: 'This is clay country, so water around the house matters as much as the footing. Clay swells and shrinks with moisture, and that moves a house.',
        board: {
          title: 'Clay and Water Around the House',
          lines: [
            'Slope the ground away: about 6 in of fall in the first 10 ft',
            'Gutters and downspouts empty well away from the wall',
            'Keep large trees back: roots dry out clay and it shrinks',
            'Never let water pond beside the foundation',
            'Seasonal hairline cracks open and close with the weather',
          ],
        },
      },
      { say: 'A crack that opens in dry months and closes in wet ones is usually clay. A growing crack, a stuck door or a sloping floor means call an engineer.' },
      {
        solve: {
          title: 'Slope between two corners',
          prompt: 'Two corners of a wall 24 ft apart have settled 0.6 in apart. The slope is 1 in n. What is n? (24 ft is 288 in.)',
          answer: 480,
          tolerance: 5,
          hints: [
            'The difference is 0.6 in over a length of 288 in.',
            'n = 288 ÷ 0.6.',
          ],
          solution: 'The slope is 0.6 ÷ 288 = 0.00208, which is 1 in 480. Rules of thumb flag cracks in that range, so you would watch it with monuments.',
          after: 'One in 480 is right in the zone where plaster and brick start to crack. It earns a watch, not alarm.',
        },
      },
      { say: 'Now the part no calculation shows. Your footing width is a calculation. The advice reaches the client under a licensed engineer’s signature and seal.' },
      {
        say: 'That signature carries a duty. Here is how it shapes what you write to a client.',
        board: {
          title: 'Ethics and Limits',
          lines: [
            'Give the numbers the report supports, no more',
            'Say what you do not know: one boring, one spot',
            'Never promise or guarantee that nothing will crack',
            'A licensed engineer signs and seals the work',
            'If you find a mistake, say so, even your own',
          ],
        },
      },
      {
        check: {
          ask: 'The client asks you to write that the foundation will never crack. What do you do?',
          replies: [
            'Write it to keep the client happy',
            'Decline; offer a design that follows the report, and say cracks can still happen',
            'Say yes out loud but write nothing',
            'Pass the question to the builder',
          ],
          right: 1,
          why: 'No engineer can promise that. Good practice states what the design does, and what the limits are. An honest answer protects the client, and it protects you.',
        },
      },
      { say: 'A good letter has four parts: what we found, what we recommend, what to watch, and what comes next. Short words, numbers with units, and no promises.' },
      { pause: 'Any questions so far? Where the signature belongs is a real concern in the field, so ask anything about what you can and cannot write.' },
      {
        explain: {
          ask: 'In your own words: tell the homeowner why the footing goes 30 inches down and about 16 inches wide.',
          look: ['frost', 'heave', 'pressure', 'width', 'soil'],
          model: 'The footing goes below the frost depth so freezing ground cannot lift it. It is 16 inches wide so the weight of the wall is spread over enough clay that the pressure stays under what the soil can safely carry.',
        },
      },
      { say: 'That is the whole chain, from a boring to a footing to a letter. Now you build a smaller version of it yourself, on your own ground.' },
    ],
    recap: [
      'A footing goes below the local frost depth; its width is wall load plus about 10%, divided by the allowable pressure.',
      'Round a footing up to a form size; a width a little short means an overloaded soil.',
      'Clay swells and shrinks: slope the ground away, send roof water away, and keep large trees back.',
      'The signature carries the duty: give what the report supports, say what is unknown, and never guarantee anything.',
    ],
    words: [
      { term: 'frost depth', means: 'how deep the ground freezes in a place, which sets the minimum depth of a footing' },
      { term: 'strip footing', means: 'a continuous concrete footing under a wall' },
      { term: 'heave', means: 'the lifting of ground or a footing by freezing or swelling' },
      { term: 'swell and shrink', means: 'the volume change of clay as it gains and loses water' },
      { term: 'professional engineer', means: 'a licensed engineer who may sign and seal engineering work' },
    ],
    homework: {
      deed: 'Write a one-page foundation letter for an imagined addition',
      how: '1. Find your area’s frost depth: search the website of your county or city building department for "frost depth" or call them. 2. Use the numbers from this lesson (allowable 2,000 psf, wall load 2,400 lb per foot, 10% for the footing) and your area’s frost depth. 3. Write a letter to an imagined homeowner with four parts: what we found, what we recommend (depth and width), what to watch, what comes next. 4. End by saying a licensed engineer must sign any real design. Send it to one person for comment and keep their reply.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce302-13',
    title: 'Project: plan a soil survey of your own lot',
    minutes: 14,
    goals: [
      'Choose a site and a question, and do a desk study of it',
      'Plan two test holes, what to record and the safety rules that go with them',
      'Draw a site sketch to scale from paced distances',
    ],
    steps: [
      {
        say: 'Now the project that is yours to keep. Over four lessons you will study the soil of one place you can reach, and finish with a two-page report.',
        board: {
          title: 'Your Project',
          lines: [
            'A two-page soil report for a place you know',
            'Four lessons: plan, do, check, finish',
            'You keep it, and you can show it',
            'It is a study, not a design',
          ],
        },
      },
      { say: 'Pick a place: your yard, a family garden, a school plot or a park corner, with permission. A site you can revisit makes the best project.' },
      { say: 'Choose something you care about: where a garden bed, a shed or a tree might go. A real question keeps you going when the work gets slow.' },
      { say: 'A junior geotechnical engineer starts every job like this: a desk study, a site walk and a plan for test holes. You do it small, with a shovel.' },
      {
        say: 'First, the rules. They are not optional, and they come before any digging.',
        board: {
          title: 'Safe and Legal Rules',
          lines: [
            'Only on ground you own or have permission to dig',
            'Call 811 first, even for a small hole. It is free.',
            'Dig by hand, no deeper than 2 ft. Never enter a trench.',
            'Keep away from slopes, walls, fences, trees, utilities',
            'Wear gloves and wash up. Skip oven drying on suspect soil.',
          ],
        },
      },
      { say: 'Call 811 a few days before you dig. Utility companies mark buried lines for free. In most states the call is required, even for a hand-dug hole.' },
      {
        say: 'Next, the desk study. Find out what is already known. The USDA Web Soil Survey maps most of the U.S. and describes the upper few feet of soil.',
        board: {
          title: 'The Desk Study',
          lines: [
            'Open the USDA Web Soil Survey and mark your lot',
            'Read the map unit: soil name, texture, drainage class',
            'Note the depth to the water table, shrink-swell rating',
            'Look at old aerial photos for fill, ponds and creeks',
            'Ask the owner: ponding, cracks, tree roots, old buildings',
          ],
        },
      },
      {
        check: {
          ask: 'You will dig two test holes in a yard. Where do you put them?',
          replies: [
            'Both in the same spot, so they agree',
            'One where you plan to build or plant, and one in a different-looking spot',
            'Next to the buried utility marks, to be safe',
            'Only in the best-looking soil',
          ],
          right: 1,
          why: 'Two holes in different spots tell you whether the soil varies. Two in one spot tell you the same thing twice. Stay away from utility marks and do not pick only the best soil.',
        },
      },
      { say: 'Write the plan before you dig. A plan is a promise to yourself about what you will do and how safely, and it makes the fieldwork go faster.' },
      {
        say: 'Your plan is one page. It names the question, the desk study, where the holes go, what you will record, and when you will dig.',
        board: {
          title: 'What You Will Record',
          lines: [
            'Depth of each layer, in inches',
            'Color, and moisture: dry, moist or wet',
            'Feel: gritty is sand, smooth is silt, sticky is clay',
            'Roots, stones, bricks, glass or other trash (fill)',
            'Water: the depth it seeped in at, if it did',
          ],
        },
      },
      {
        check: {
          ask: 'A friend offers to dig a 5 ft hole with you using his spade. What does your plan say?',
          replies: [
            'Go deeper: more data is always better',
            'Stay at 2 ft by hand; deeper holes need shoring and professionals',
            'Go to 5 ft, but only with a ladder',
            'Dig it, but fill it fast',
          ],
          right: 1,
          why: 'Holes deeper than a couple of feet can cave in, and a 5 ft hole is a trench by OSHA’s rules. You can learn plenty from the top 2 ft. Deeper study is a drilling firm’s job.',
        },
      },
      { say: 'A pace count is good to a few percent once you calibrate it. For a sketch that is plenty, and your report will say the sketch is paced, not surveyed.' },
      { say: 'A site sketch goes with the plan: the lot from above, the house, trees, slope arrows, a north arrow, and the holes marked. It needs a scale.' },
      {
        lab: {
          title: 'Pacing off a lot for the sketch',
          at: 2,
          intro: 'Come to the survey line. Ezra will show you how to measure a lot with nothing but a tape and your own feet.',
          steps: [
            {
              do: 'Measure 100 feet and walk it',
              see: 'Ezra stretches a tape 100 ft along flat ground and walks it at his natural pace, counting every step: 38 paces. He does it twice more and gets the same.',
            },
            {
              do: 'Find the length of one pace',
              ask: '100 ft took 38 paces. About how long is one pace?',
              replies: ['2.6 ft', '3.8 ft', '0.38 ft'],
              right: 0,
              why: 'Pace length = 100 ÷ 38 = 2.63 ft. Dividing the other way round, 38 ÷ 100, gives 0.38, so check that the size makes sense for a stride.',
            },
            {
              do: 'Pace the lot’s front edge and side',
              see: 'Ezra paces the front edge of the lot: 46 paces. The side edge is 30 paces. He writes both down on a sketch at once, with the date.',
            },
            {
              do: 'Convert the front edge to feet',
              ask: 'The front edge is 46 paces at 2.63 ft a pace. How long is it?',
              replies: ['17.5 ft', '121 ft', '46 ft'],
              right: 1,
              why: 'Length = 46 × 2.63 = 121 ft. Dividing by the pace, 17.5, is the common slip. Paced distances are good to a few percent, enough for a sketch.',
            },
            {
              do: 'Pick a scale that fits the page',
              see: 'The front is about 121 ft and the paper has 9 inches free, so Ezra picks 1 in = 15 ft. The front becomes 8 in on paper, and the side 5.3 in.',
            },
          ],
          record: 'In your own words: how you would measure your own lot with your feet, and how accurate you think it is.',
          after: 'Surveyors do this when they only need to be roughly right. Your report will say the sketch is paced, not surveyed.',
        },
      },
      {
        solve: {
          title: 'A scale for your own sketch',
          prompt: 'Your lot is 120 ft long and 60 ft wide. You have 10 inches of paper for the long side. What scale fits: 1 inch equals how many feet?',
          answer: 12,
          unit: 'ft per inch',
          hints: [
            'Scale = real length ÷ length on paper.',
            '120 ft ÷ 10 inches.',
          ],
          solution: '120 ft ÷ 10 in = 12 ft per inch. The short side, 60 ft, is then 5 inches on paper. 1 in = 12 ft is not a common scale on rulers, so many people use 1 in = 15 ft or 20 ft.',
          after: 'Write the scale on the sketch itself, and add a bar scale. A copier can shrink a page and spoil a number.',
        },
      },
      { pause: 'Any questions so far? The safety rules are the part to be sure of. Ask about any of them.' },
      {
        code: {
          title: 'Your one-page plan',
          kind: 'write',
          prompt: 'Write a plan of 80 to 150 words for your own project. Name the site, the 811 call, the Web Soil Survey, the two holes with their depth limit, and what you will record.',
          starter: 'I will dig.',
          tests: [
            { name: 'Between 80 and 150 words', words: [80, 150] },
            { name: 'Mentions 811', uses: '811' },
            { name: 'Mentions the Web Soil Survey', uses: 'Web Soil Survey', flags: 'i' },
            { name: 'Says two holes', uses: 'two (test )?holes|2 (test )?holes|two small holes', flags: 'i' },
            { name: 'Sets a depth limit of 2 feet', uses: '2 ft|2 feet|two feet|two ft', flags: 'i' },
            { name: 'Says what will be recorded', uses: 'record', flags: 'i' },
          ],
          hints: [
            'Name the site first, then the safety call and the desk study.',
            'Say where each hole goes and why, with its depth limit.',
            'End with the list of what you will write down at each hole.',
          ],
          solution: 'My project is a soil report for the back yard of my family’s house. First I will call 811 and study the lot in the USDA Web Soil Survey. Then I will dig two small holes by hand, none deeper than 2 feet: one near where the garden bed will go and one in the low corner where water collects. At each hole I will record the layers, color, moisture, feel, roots and any water. I will do a jar test and a ribbon test, and sketch the lot to scale. Next week I will compare my results with the survey and write a two-page report that lists what I do not know.',
          review: 'Look for a real site, the 811 call, the desk study, two holes in different spots, the 2 ft limit and a list of what will be recorded.',
          after: 'That is a plan someone else could follow. Print it and put it in your project folder.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where your two holes will go, and why you chose those two spots.',
          example: 'One by the garden bed because I might build there, one in the low corner because water collects there and I expect the soil to be different.',
        },
      },
      { say: 'Next lesson you dig. Do not skip the 811 call, and do not dig until you have the marks or the all-clear.' },
    ],
    recap: [
      'A project that is safe: your own ground or permission, 811 first, hand digging to 2 ft, never entering a trench.',
      'Do a desk study before digging: the USDA Web Soil Survey, old photos and what the owner knows.',
      'Plan two holes in different spots and decide what to record: layers, color, moisture, feel, trash and water.',
      'A sketch needs a scale: calibrate your pace over 100 ft, then pace the lot and convert.',
    ],
    words: [
      { term: 'desk study', means: 'the research on a site done before any fieldwork' },
      { term: 'map unit', means: 'an area on a soil map with one named kind of soil, such as a silt loam' },
      { term: 'test hole', means: 'a small hole dug to see and sample the soil layers' },
      { term: 'scale', means: 'the ratio between a length on paper and the real length it stands for' },
      { term: 'pace count', means: 'a way to measure distance by counting steps, after calibrating your stride' },
    ],
    homework: {
      deed: 'Plan your soil survey: 811, desk study, sketch and plan',
      how: '1. Choose your site and get permission if it is not yours. 2. Look up how to reach 811 where you live, and schedule the call for before you dig. 3. Open the USDA Web Soil Survey, mark your lot with the Area of Interest tool and read its map unit: soil name, texture, drainage and depth to water table. 4. Pace your lot as in the lab and draw a sketch to scale with a north arrow, the house, trees and your two hole locations. 5. Write your one-page plan and keep the sketch, the plan and a screenshot of the map unit together.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce302-14',
    title: 'Project: dig, test and record',
    minutes: 14,
    goals: [
      'Identify a soil by feel using the squeeze, ribbon and thread tests',
      'Describe each layer of a hole the way a boring log would',
      'Measure water content by weighing, and record the whole day safely',
    ],
    steps: [
      {
        say: 'Fieldwork day. Today your hands do the testing. You will dig your two small holes, name each layer, and write it all down like a boring log.',
        board: {
          title: 'Doing the Field Work',
          lines: [
            'Today your hands tell you what the soil is',
            'Squeeze, ribbon and thread tests, and the jar test',
            'Record each layer like a boring log',
            'Small, shallow, careful: safety first',
          ],
        },
      },
      { say: 'A firm would send a drill rig. You use hand tests used for a century. They are good at one thing: telling sand from silt from clay.' },
      {
        say: 'Here are the tests. Work with soil that is moist, like putty. Too dry will crumble, and too wet gives wrong answers.',
        board: {
          title: 'Hand Tests',
          lines: [
            'Squeeze: does it hold a shape when you open your hand?',
            'Ribbon: press a thumb-thick roll out into a ribbon',
            'Under 1 in: sandy or silty. 1 to 2 in: clay loam. Over 2: clay',
            'Thread: roll to 1/8 in. Holds together: plastic clay',
            'Gritty is sand. Smooth and floury is silt. Sticky is clay.',
          ],
        },
      },
      { say: 'Dig safely. Mark the spot, wait for your 811 marks, and dig a hole about a foot across. Lay the soil on a tarp in the order it comes out.' },
      { say: 'Soil laid in order shows you each layer, and each can be tested. Dig no deeper than two feet, and fill the hole when you are done.' },
      {
        say: 'Now write each layer down as an engineer would, with the same few facts every time.',
        board: {
          title: 'Describe a Layer',
          lines: [
            'Depth: 0 to 5 in, 5 to 14 in, 14 to 24 in',
            'Name by feel: sandy clay, silty clay, clayey sand',
            'Color and moisture: dark brown, moist',
            'Roots, stones, trash. Orange and gray mottles: seasonal water.',
            'Water: depth it seeped in at, if it did',
          ],
        },
      },
      {
        check: {
          ask: 'A layer feels gritty, falls apart when squeezed and makes no ribbon. What is it most likely?',
          replies: ['Clay', 'Sand', 'Silt', 'Organic soil'],
          right: 1,
          why: 'Grit and no ribbon mean few fines. Clay is sticky and ribbons, and silt feels smooth like flour. A gritty, crumbling soil is mostly sand.',
        },
      },
      {
        check: {
          ask: 'A layer makes a 2.5 in sticky ribbon and rolls into a 1/8 in thread without cracking. What is it?',
          replies: ['A clay', 'A sand', 'A silt', 'A gravel'],
          right: 0,
          why: 'A long ribbon and a plastic thread that holds together are the marks of clay. Sand cannot hold a ribbon and silt breaks short. Gravel is not tested by hand this way.',
        },
      },
      { say: 'The jar test from Unit 1 adds numbers: sand settles in a minute, silt in a couple of hours, clay by the next day. Measure each layer’s thickness.' },
      { say: 'Treat the jar test as a rough class, not a lab result. Clay can stay suspended and organic bits float, so the clay layer often reads a little off.' },
      {
        say: 'Moisture is the fourth fact. Weigh a cup of soil, dry it, and weigh again. The difference is the water. Do it the same way for every layer.',
        board: {
          title: 'Moisture by Weighing',
          lines: [
            'Weigh the soil as dug: the wet weight',
            'Dry it in the sun, or in an old tray in a 230°F oven',
            'Ask whoever owns the oven. Skip it on suspect soil.',
            'Weigh again until the weight stops falling',
            'w = (wet − dry) ÷ dry, as a percent of the dry weight',
          ],
        },
      },
      {
        solve: {
          title: 'Water content from a scale',
          prompt: 'A soil sample weighs 148 g as dug and 131 g after drying. What is its water content, in percent?',
          answer: 13.0,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The water weighs 148 − 131 = 17 g.',
            'Divide by the DRY weight: 17 ÷ 131.',
          ],
          solution: 'Water = 148 − 131 = 17 g. w = 17 ÷ 131 = 0.130, or 13.0%. Divide by the dry weight, as in the sand cone lab. Dividing by 148 would give 11.5%.',
          after: 'The same arithmetic as the field technician’s. The only difference is a kitchen scale.',
        },
      },
      {
        lab: {
          title: 'Identifying a soil by hand',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has a bowl of moist soil from a test pit. Let’s identify it the way you will in the yard.',
          steps: [
            {
              do: 'Squeeze a handful of the moist soil',
              see: 'The soil holds together when Nadia opens her hand, and crumbles at a light poke. It feels smooth and a little sticky, with a bit of grit.',
            },
            {
              do: 'Roll a ribbon',
              ask: 'The ribbon breaks off at 1.5 inches. By the rule of thumb, what is the soil?',
              replies: ['Sand', 'Clay loam', 'Heavy clay'],
              right: 1,
              why: 'A ribbon of 1 to 2 inches is a clay loam. Under 1 inch is sandy or silty, and over 2 inches is a heavy clay. This soil has some clay but is not mostly clay.',
            },
            {
              do: 'Roll a thread to 1/8 inch',
              see: 'The thread rolls out to 1/8 inch, cracks, and can still be pressed back into a lump. The soil is plastic: it has clay in it, though not a lot.',
            },
            {
              do: 'Read a jar test left for a day',
              see: 'The jar shows 1.2 inches of sand, 0.9 inches of silt and 0.9 inches of clay, 3.0 inches in all. That is about 40% sand, 30% silt and 30% clay.',
            },
            {
              do: 'Name the layer',
              ask: 'With 40% sand, 30% silt and 30% clay, and a 1.5 in ribbon, what is its best plain name?',
              replies: ['Clay loam', 'Pure sand', 'Silty gravel'],
              right: 0,
              why: 'Soil scientists call a mix with about 30% clay and a good share of sand and silt a clay loam. That matches the ribbon. Two tests agreeing is the best confirmation.',
            },
          ],
          record: 'In your own words: which tests agreed, and which one you would trust least.',
          after: 'Hand tests and a jar are cheap, and when they agree they are surprisingly good. When they disagree, run another.',
        },
      },
      { say: 'Photograph everything. One picture of the whole wall of the hole with a tape or a coin for scale, and one of the soil laid out in order on the tarp.' },
      { say: 'Then fill the hole, deepest soil first, and leave the lawn as you found it. Wash your hands. Label each bag or jar with hole, depth and date.' },
      { pause: 'Any questions so far? If any test is hard to read, ask now, since you are about to do it in the yard alone.' },
      {
        explain: {
          ask: 'In your own words: how can you tell a layer is clay and not silt, using two of the hand tests?',
          look: ['ribbon', 'sticky', 'thread', 'smooth', 'plastic'],
          model: 'Clay makes a long ribbon, over an inch or two, and feels sticky. Its thread rolls to 1/8 inch and holds together. Silt feels smooth like flour and breaks into a short ribbon.',
        },
      },
      { say: 'Your field notes are the data of the whole project. Keep them neat, dated and in ink, and never change a number, only add a note beside it.' },
    ],
    recap: [
      'Squeeze, ribbon and thread tests sort sand from silt from clay: under 1 in sandy or silty, 1 to 2 in clay loam, over 2 in clay.',
      'Describe each layer with depth, name by feel, color and moisture, roots or trash, and any water.',
      'Water content is water weight divided by DRY weight; dry the soil until its weight stops falling.',
      'Safe fieldwork: 811 first, 2 ft deep by hand, photograph with a scale, fill the hole, label samples and wash up.',
    ],
    words: [
      { term: 'ribbon test', means: 'pressing moist soil out into a ribbon; its length hints at how much clay there is' },
      { term: 'thread test', means: 'rolling moist soil to 1/8 inch; a thread that holds together means plastic clay' },
      { term: 'loam', means: 'a soil with a balance of sand, silt and clay' },
      { term: 'mottles', means: 'orange and gray patches in soil that often show seasonal water' },
      { term: 'field notes', means: 'the dated written record of what you saw and measured at the site' },
    ],
    homework: {
      deed: 'Dig two small test holes and log every layer',
      how: '1. After your 811 marks or all-clear, dig two holes by hand about a foot across and no deeper than 2 ft, in the two spots you planned. Lay the soil on a tarp in the order it comes out. 2. For each layer write depth, color, moisture, roots or trash, and any water, then do the squeeze, ribbon and thread tests. 3. Start a jar test for each hole and measure the layers the next day. 4. Weigh a sample of each layer as dug and after drying in the sun, and compute the water content. 5. Photograph each hole wall with a coin for scale, fill the holes and wash up. Keep the notes, photos and numbers in one folder.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce302-15',
    title: 'Project: check your results and improve them',
    minutes: 14,
    goals: [
      'Check results by their own numbers, by a second method and against a published map',
      'Report disagreement between two holes honestly, as a range',
      'Write a limitations paragraph that says what the study cannot tell you',
    ],
    steps: [
      {
        say: 'The digging is done. Now the question every engineer asks next: is it right? A result you have not checked is only a guess with a number on it.',
        board: {
          title: 'Check Your Work',
          lines: [
            'The fieldwork is done. Is it right?',
            'Check the numbers, the methods and the neighbors',
            'Compare with the Web Soil Survey',
            'Say what you do not know',
          ],
        },
      },
      { say: 'A good check is a second way to the same answer: numbers against numbers, results against a map, one hole against another.' },
      {
        say: 'Five checks, from easy to hard. Do them in this order and fix what you find before you write anything up.',
        board: {
          title: 'Five Checks',
          lines: [
            'Numbers: the jar percents must add to 100',
            'Methods: jar, ribbon and feel should agree',
            'Others: compare with the Web Soil Survey unit',
            'Place: a second hole. Soil changes in a few feet.',
            'Time: moisture changes with season. Note the date.',
          ],
        },
      },
      { say: 'Start with the jar test. Add the three layers, divide each by the total, and the percents must add to 100. If they do not, something was misread.' },
      {
        solve: {
          title: 'Percent clay in the jar',
          prompt: 'A jar test shows 1.2 in of sand, 0.9 in of silt and 0.9 in of clay. What percent of the soil is clay?',
          answer: 30.0,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Total thickness = 1.2 + 0.9 + 0.9 = 3.0 in.',
            'Clay share = 0.9 ÷ 3.0.',
          ],
          solution: 'Total = 3.0 in. Clay = 0.9 ÷ 3.0 = 0.300, or 30.0%. Sand is 40.0% and silt 30.0%. The three sum to 100%, which is the first check passed.',
          after: 'The percents add to 100. That check will not find a wrong layer, but it will find a misread one.',
        },
      },
      { say: 'Remember the jar is a rough class. Clay stays cloudy for days and organic bits float, so call the result a class, like clay loam, not a lab number.' },
      {
        check: {
          ask: 'A student’s jar percents come out 43, 30 and 35. What should the student do?',
          replies: [
            'Recheck the layer thicknesses: they add up to 108%',
            'Report them as they are',
            'Drop the sand figure',
            'Average the three numbers',
          ],
          right: 0,
          why: 'Three shares of one sample must total 100. A total of 108 means a layer was misread or a thickness added twice. Go back to the jar before going on.',
        },
      },
      { say: 'Now compare with the survey. Say your map unit is a silt loam and your hands say clay loam. That is not an error to hide. It is a finding.' },
      {
        say: 'There are many honest reasons a hole and a map can differ. Think through each one before you decide which to trust.',
        board: {
          title: 'When Hands and the Map Disagree',
          lines: [
            'A map unit covers many acres; a lot can differ from it',
            'The survey describes about 5 ft; your holes reach 2 ft',
            'Fill, grading and old gardens change the top layers',
            'Dig another hole elsewhere and compare',
            'Report both, and say which you trust more and why',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart are the holes?',
          prompt: 'Hole A’s jar: clay 0.9 in of 3.0 in. Hole B’s jar: clay 1.3 in of 3.1 in. How many percentage points apart are the two clay shares?',
          answer: 12,
          tolerance: 0.5,
          unit: 'points',
          hints: [
            'Hole A: 0.9 ÷ 3.0 = 30.0%. Hole B: 1.3 ÷ 3.1 = ?',
            'Hole B is 41.9%. Subtract 30.0.',
          ],
          solution: 'A is 0.9 ÷ 3.0 = 30.0% clay. B is 1.3 ÷ 3.1 = 41.9%. The difference is about 12 percentage points. A is a clay loam and B is at the edge of clay: one is much clayier.',
          after: 'Twelve points is a real difference over a short distance. Soil varies like this everywhere.',
        },
      },
      {
        check: {
          ask: 'Your two holes differ by 12 points in clay. What is the honest way to report that?',
          replies: [
            'Report only the hole that matches the map',
            'Throw out the clayier hole as a mistake',
            'Report both holes, say the soil varies, and give a range',
            'Average them and hide the difference',
          ],
          right: 2,
          why: 'Variation is a result. Giving both holes and a range tells the reader what the site is really like. Discarding or averaging away data to look neat is how bad reports are made.',
        },
      },
      {
        say: 'Improve the study where it is cheap to. These are the improvements a student can really make.',
        board: {
          title: 'Making It Better',
          lines: [
            'Add a third hole where the soil looked different',
            'Repeat the jar test and see if it agrees',
            'Test moisture again after a dry week or a rain',
            'Photograph with a scale and label every picture',
            'List what a professional would add: borings and lab tests',
          ],
        },
      },
      { say: 'What a professional would add is the key line of the report: borings to 20 feet or more, lab tests for the limits and consolidation, and a seal.' },
      { say: 'That line separates a student’s study from advice. Yours says it covers the top two feet at two spots, for learning, not for design or construction.' },
      { say: 'Write down what you did differently from the plan. Real jobs change in the field, and the report should say so plainly.' },
      { pause: 'Any questions so far? The limits of your study are worth stating well, so ask if you are not sure what to say.' },
      {
        code: {
          title: 'What this study does not tell you',
          kind: 'write',
          prompt: 'Write a limitations paragraph of 70 to 140 words. Say how deep and how many holes, that it is not for design, what a professional should add, and one thing you could not settle.',
          starter: 'This is good enough.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Says how many holes', uses: 'two holes|2 holes|two test holes|two small holes', flags: 'i' },
            { name: 'Says it is not for design', uses: 'not for (design|construction)', flags: 'i' },
            { name: 'Names an engineer or professional', uses: 'engineer|professional', flags: 'i' },
            { name: 'Says what to add: borings or lab tests', uses: 'boring|lab test|laboratory', flags: 'i' },
          ],
          hints: [
            'Say what the study covers: two holes, two feet down, one yard.',
            'State clearly that it is for learning and not for design or construction.',
            'End with what an engineer would add before anyone builds.',
          ],
          solution: 'This study describes the top two feet of soil at two spots in one yard. It is for learning, and it is not for design or construction. Two holes cannot show how the soil changes across the whole lot, or what lies deeper, where a footing’s settlement would come from. My jar and hand tests give a rough class, not the exact percents a lab would measure. The soil survey and my holes disagree in one place, and I could not settle why. Before anyone builds, a professional engineer should drill borings and run lab tests such as the Atterberg limits.',
          review: 'Look for honest limits: depth, number of holes, rough methods, one unresolved question, and a clear statement that a professional should do the real work.',
          after: 'A paragraph like that makes the rest of your report more believable, not less.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what surprised you in your results, and what check caught something you would have missed.',
          example: 'The two holes differed by 12 points of clay, and the survey said silt loam where I found clay loam. The percent check caught a misread layer.',
        },
      },
      { say: 'One lesson to go. You have the data, the checks and the limits. Next you turn them into a document you can hand to someone.' },
    ],
    recap: [
      'Check results five ways: the numbers add up, the methods agree, the map agrees, a second hole agrees, and the date and season are noted.',
      'When hands and the map disagree, that is a finding; there are many honest reasons, and you report both and say which you trust more.',
      'When two holes differ, report both and give a range rather than discarding or averaging away the difference.',
      'A limitations paragraph says how deep, how many holes, that it is not for design, and what a professional should add.',
    ],
    words: [
      { term: 'cross-check', means: 'confirming a result by a second, independent method or source' },
      { term: 'variability', means: 'how much a property changes from place to place or time to time' },
      { term: 'limitations', means: 'the honest statement of what a study cannot show' },
      { term: 'range', means: 'the span from the lowest to the highest result, reported instead of one number' },
      { term: 'unresolved question', means: 'something you found that you could not explain, and say so' },
    ],
    homework: {
      deed: 'Check your results and write your limitations paragraph',
      how: '1. Compute the percents for each jar test and make sure they add to 100. 2. Put each layer’s ribbon, thread and jar results side by side and note where they disagree. 3. Compare each hole with the Web Soil Survey map unit you saved: texture, drainage and depth to water. Write two sentences on each match or mismatch. 4. If you can, dig a third hole in a different-looking spot under the same safety rules, or repeat a jar test. 5. Write your limitations paragraph in the form of the lesson’s exercise and keep it with your numbers.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce302-16',
    title: 'Project: finish the report and show it',
    minutes: 14,
    goals: [
      'Assemble a clear two-page report with the answer first',
      'Describe the project in a résumé line and a portfolio entry without overclaiming',
      'Choose the next steps toward geotechnical work',
    ],
    steps: [
      {
        say: 'Last lesson of the course. A report nobody reads is just notes. A clean two-page report is something you can hand to a teacher or an employer.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Assemble a two-page report',
            'Make it readable at a glance',
            'Résumé, portfolio and interview',
            'Choose what to learn next',
          ],
        },
      },
      {
        say: 'Two pages is enough, and it forces you to decide what matters. Here is the layout, from the top.',
        board: {
          title: 'The Two-Page Report',
          lines: [
            'Title, your name, the date, the site in general terms',
            'Summary: three sentences, answer first',
            'Site sketch with scale, north arrow and holes',
            'Table of layers: depth, name, color, moisture, water',
            'Findings, the map comparison, and limitations',
          ],
        },
      },
      { say: 'Put the answer first. A reader gives your summary ten seconds. Say in three sentences what is under the site, what it means, and what you do not know.' },
      { say: 'Use a table for the layers and one clear photo with a coin for scale. Number the figures, put a unit on every measurement and a date on every note.' },
      {
        check: {
          ask: 'Which is the best opening sentence for a report’s summary?',
          replies: [
            'Both holes found 5 to 8 inches of dark topsoil over stiff clay, so water drains slowly.',
            'I dug two holes on Saturday and it was a lot of fun.',
            'Soil is made of sand, silt and clay.',
            'The soil in my yard is bad.',
          ],
          right: 0,
          why: 'A good summary opens with a specific finding and what it means. The others are a diary line, a textbook line and a judgment with no evidence.',
        },
      },
      {
        say: 'Now tell people about it. The same project goes three places, and each wants a different amount.',
        board: {
          title: 'Telling It to Others',
          lines: [
            'Résumé: one line, a verb first, a number, a result',
            'Portfolio: the PDF, the sketch and two photos',
            'Interview: 30 seconds: question, what I did, what I found',
            'Say what it is not: a study, not a design',
            'Never claim a license or a title you do not hold',
          ],
        },
      },
      { say: 'A résumé bullet reads like this: Classified soil in two hand-dug test holes using ribbon, thread and jar tests. It has a verb, a number and a method.' },
      {
        code: {
          title: 'Two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, each on its own line starting with a dash. Start each with a verb and include a number. Together 30 to 90 words.',
          starter: 'I did a soil project.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two or three bullets, each starting with a dash', count: '^\\s*-\\s', min: 2, max: 3, flags: 'm' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Makes no claim of a license', lacks: 'licensed|certified|expert|professional engineer', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a verb like Classified, Compared, Wrote or Measured.',
            'Give a number: how many holes, how deep, how many pages.',
            'Say the method, and do not claim a license you do not have.',
          ],
          solution: '- Classified the soil in two hand-dug test holes using ribbon, thread and jar tests, and recorded the layers to 2 ft in a boring-log format.\n- Compared field results with the USDA Web Soil Survey, and wrote a two-page report that lists what a lab would still need to test.',
          review: 'Look for strong verbs, a number, a method and honesty about what the project was. No claim of a license.',
          after: 'Two bullets like that tell a reader exactly what you can do, and nothing you cannot.',
        },
      },
      { say: 'Be exact about your role. Say you studied the soil, not that you designed a foundation. Honesty here is what makes the rest believable.' },
      {
        check: {
          ask: 'An interviewer asks what you did in the project. Which is the best answer?',
          replies: [
            'A ten-minute account of every step',
            'I designed a foundation for my house',
            'Thirty seconds: the question, what I did, what I found, and what I would add',
            'I am a geotechnical engineer',
          ],
          right: 2,
          why: 'A short, honest answer with the question, the method, the finding and the next step shows you can think and communicate. The others overclaim or ramble.',
        },
      },
      { say: 'In the U.S., civil engineers usually take the FE exam near graduation, work years under a licensed engineer, then take the PE exam.' },
      {
        say: 'And if you want to keep going, these are the real next steps, from cheap to larger.',
        board: {
          title: 'What to Learn Next',
          lines: [
            'Soil labs: Atterberg limits, Proctor, direct shear',
            'Foundation engineering: piles, mats, deep foundations',
            'Slope stability, earthquakes and liquefaction',
            'Join the ASCE Geo-Institute or a student chapter',
            'Shadow a geotechnical firm or testing lab for a day',
          ],
        },
      },
      { say: 'Send the report to someone who would know: a teacher, a local engineer or a builder. A real reader’s comment is worth ten of your own.' },
      { say: 'Keep everything dated and in one folder. In a year you can add a new entry and show how the ground changed, which most reports never do.' },
      { pause: 'Any questions so far? This is the last lesson, so ask anything about the project, the report or where the course can take you.' },
      {
        explain: {
          ask: 'In your own words: explain your project to an interviewer in about four sentences.',
          look: ['question', 'tested', 'found', 'not for design'],
          model: 'I wanted to know what soil is under my yard. I dug two small holes and tested them by feel, with a jar and by weighing. I found clay loam over clay, and the two spots differed. It is a study for learning, not for design.',
        },
      },
      { say: 'You came to learn how the ground behaves. You leave with a method and a document with your name on it. Next year, call 811 and dig again.' },
    ],
    recap: [
      'A two-page report has a title, a three-sentence summary with the answer first, a scaled sketch, a table of layers, findings and limitations.',
      'A résumé line starts with a verb and carries a number and a method; the portfolio holds the report, the sketch and two photos.',
      'In an interview give thirty seconds: the question, what you did, what you found, and what you would add.',
      'Never claim a license or a design; say it was a study, then name the next steps, from soil labs to the FE exam.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work you can show to others' },
      { term: 'summary', means: 'the short opening of a report that gives the answer first' },
      { term: 'overclaim', means: 'to say your work shows more than it does' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward an engineering license in the U.S.' },
      { term: 'Geo-Institute', means: 'the geotechnical branch of the American Society of Civil Engineers' },
    ],
    homework: {
      deed: 'Assemble the two-page report and send it to one reader',
      how: '1. Make a two-page document: title, name and date, a three-sentence summary, your scaled sketch, a table of layers for both holes, one photo, your map comparison and your limitations paragraph. 2. Save it as a PDF. 3. Write two résumé bullets for it using the lesson’s form. 4. Send the PDF to one person who might know, such as a teacher, a builder or a local engineer, and ask for one comment. 5. Keep the PDF, the bullets and their reply together as your project portfolio.',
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
  {
    ask: 'A soil has 70% passing the #4 sieve and 20% passing the #200. Its fines have LL = 28 and PL = 18. The A-line at LL 28 is PI = 5.8. What is its USCS symbol?',
    replies: ['SM', 'SC', 'GC', 'CL'],
    right: 1,
    why: 'Coarse part is 80%. Held on the #4 is 30%, which is 37.5% of the coarse part, so sand. Fines of 20% need LL and PI: PI = 10, above the A-line and over 7, so clayey: SC.',
  },
  {
    ask: 'A fill test reads 126 pcf wet at 12% water content. The lab maximum dry density is 120 pcf and the spec is 95%. What is the result?',
    replies: [
      'It passes at 105%',
      'It fails at 92.4%',
      'It passes at 100%',
      'It fails at 93.8%',
    ],
    right: 3,
    why: 'Dry density = 126 ÷ 1.12 = 112.5 pcf, and 112.5 ÷ 120 = 93.8%, below 95%. Skipping the water step gives 105%. Subtracting 12% from the wet density gives 92.4%, which is the wrong way to remove water.',
  },
  {
    ask: 'The water table is at 4 ft. Soil weighs 110 pcf above it and 125 pcf saturated below. What is the effective stress at 14 ft?',
    replies: ['1,066 psf', '1,690 psf', '816 psf', '2,314 psf'],
    right: 0,
    why: 'σ = 4(110) + 10(125) = 1,690 psf. u = 10 × 62.4 = 624 psf. σ′ = 1,066. Using the full 14 ft for u gives 816, and adding u instead of subtracting gives 2,314.',
  },
  {
    ask: 'A sand layer has k = 20 ft/day, a gradient of 0.05 and a flow area of 10 ft². What is the flow?',
    replies: ['1 ft³/day', '100 ft³/day', '10 ft³/day', '0.5 ft³/day'],
    right: 2,
    why: 'Q = k × i × A = 20 × 0.05 × 10 = 10 ft³/day. The 100 comes from dropping the gradient, and the 1 from forgetting the area.',
  },
  {
    ask: 'A clay layer drains only at the top and takes 8 years to settle. Wick drains are added so it drains top and bottom. About how long will it take now?',
    replies: ['4 years', '2 years', '16 years', '8 years'],
    right: 1,
    why: 'Drainage on both faces halves the longest path. Time goes with the path squared, so it falls to a quarter: 8 ÷ 4 = 2 years. Halving the time to 4 years forgets the square.',
  },
  {
    ask: 'A standard penetration test records 3, 4 and 6 blows for the three 6 inch sets in a clay. What is N, and how is the clay described?',
    replies: [
      'N = 10, stiff',
      'N = 13, stiff',
      'N = 10, soft',
      'N = 6, medium stiff',
    ],
    right: 0,
    why: 'The first set only seats the spoon, so N = 4 + 6 = 10. For clay, N of 8 to 15 is stiff. Adding all three gives 13, and under 4 would be soft.',
  },
  {
    ask: 'A wall has an overturning factor of 2.6 and a sliding factor of 1.3. The needs are 2.0 and 1.5. What should be done?',
    replies: [
      'Widen the base or add a shear key, then recheck every check',
      'Nothing, since 2.6 is plenty',
      'Make the wall taller',
      'Remove the weep holes',
    ],
    right: 0,
    why: 'Sliding is short of 1.5. A wider base adds weight and friction, and a key digs in. Both checks must pass. A taller wall catches more soil and weep holes reduce the push.',
  },
  {
    ask: 'A trench is 7 ft deep in Type B soil, sloped 1:1 on both sides, with a 4 ft bottom. How wide is it at the top?',
    replies: ['11 ft', '25 ft', '18 ft', '14 ft'],
    right: 2,
    why: 'Type B slopes 1:1, so each side runs back 7 ft. Top width = 4 + 7 + 7 = 18 ft. The 25 comes from using 1½:1, which is Type C, and 11 from counting one side only.',
  },
  {
    ask: 'Which statement about trenches matches the OSHA rules?',
    replies: [
      'Only trenches over 15 ft need protection',
      'Spoil may be piled right at the edge',
      'Wet sand is Type A soil',
      'A trench 5 ft deep needs a protective system unless it is in stable rock',
    ],
    right: 3,
    why: 'At 5 ft or more a protective system is required, unless in stable rock. Spoil goes at least 2 ft back, and soil with seeping water or sand is Type C, not A.',
  },
  {
    ask: 'Your hand tests found clay loam, but the Web Soil Survey says sandy loam for your lot. What is the best next step?',
    replies: [
      'Dig a second hole elsewhere, then report both, noting the mismatch',
      'Change your notes to match the survey',
      'Delete the survey screenshot',
      'Say the survey is always wrong',
    ],
    right: 0,
    why: 'A mismatch is a finding. A second hole shows whether the soil varies. Changing notes or hiding the survey is bad practice, and surveys are not always wrong, only coarser than a lot.',
  },
];
