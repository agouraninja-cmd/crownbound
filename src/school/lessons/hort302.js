// HORT 302 — Landscape & Turf Management. Professor Lucia Valdivieso, the Potting Gallery
// (the Glasshouse, Greenmantle). Turfgrass types and lawn care; landscape design principles
// and plant choice; planting, pruning and tree care; irrigation, drainage and landscape
// budgets. Its stations: 0 the demonstration table (turf plugs, the model yard), 1 the
// grafting bench (Marisol: the graft union, the branch collar, the three-cut method), 2 the
// mist bed (Finn: the catch-can test). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hort302-1',
    title: 'Turfgrass types and lawn care',
    minutes: 13,
    goals: [
      'Choose a turfgrass for a climate, a sun level and a use',
      'Mow, water and feed a lawn on a sound schedule',
      'Work out how much fertilizer a lawn needs from the bag label',
    ],
    steps: [
      {
        say: "Welcome to the last of my plant classes, and the one you will use the most. Every park, school and yard has turf, and someone has to keep it alive.",
        board: {
          title: 'HORT 302 · Lesson 1: Turfgrass and lawn care',
          lines: [
            'Cool-season and warm-season grasses',
            'Matching a grass to a place and a use',
            'Mowing, watering, feeding',
            'Fertilizer math from the bag',
          ],
        },
      },
      { say: 'A lawn is a crop you never harvest, only mow. Each plant is a bundle of leaves that keeps growing from its base, which is why mowing does not kill it.' },
      {
        say: 'Turfgrasses come in two families, and the family decides everything else. It comes down to the temperature each one likes.',
        board: {
          title: 'Two families of turfgrass',
          lines: [
            'Cool-season: best at 60–75°F air. Peak growth spring and fall',
            '  Kentucky bluegrass, ryegrass, tall fescue, fine fescue',
            'Warm-season: best at 80–95°F. Brown and dormant after frost',
            '  bermudagrass, zoysia, St. Augustine, centipede',
          ],
        },
      },
      { say: 'Dormant is not dead. A warm-season lawn that turns straw-tan in winter is asleep, and it greens up again when the soil warms.' },
      { say: "Where you live picks the family: cool-season up north, warm-season in the south, and a transition zone between where both struggle." },
      {
        check: {
          ask: 'A homeowner in Minnesota wants a lawn that survives hard winters and is green in May. Which should she plant?',
          replies: ['Bermudagrass', 'Kentucky bluegrass or a fescue blend', 'St. Augustine'],
          right: 1,
          why: 'Cool-season grasses handle long cold winters and green up early. Bermudagrass and St. Augustine are warm-season grasses, and Minnesota winters injure them.',
        },
      },
      {
        say: 'Species differ in how they grow, and that tells you what they are good for.',
        board: {
          title: 'A few species and what they are good for',
          lines: [
            'Kentucky bluegrass: rhizomes, repairs itself, wants sun',
            'Tall fescue: deep roots, bunch type, handles heat and drought',
            'Fine fescues: shade and poor soil, low fertility',
            'Bermudagrass: full sun, tough, stolons and rhizomes',
          ],
        },
      },
      { say: "Rhizomes are underground runners and stolons are runners above ground. Either lets a grass spread into a bare patch. A bunch grass stays put." },
      { say: "Then ask the site three questions: how much sun, how much foot traffic, and how much work will the owner really do? The third matters most." },
      {
        lab: {
          title: 'Turf samples on the table',
          at: 0,
          intro: "Come to the demonstration table. Marisol set out two turf plugs and a tray, cards face down. Let's work out who each one is.",
          steps: [
            { do: 'Look at the coarse, clumping plug', see: 'Wide, upright blades grow in a tight clump with no runners. Pulled apart, its roots are far longer than any other plug here. This is tall fescue, a deep-rooted bunch grass.' },
            { do: 'Pull the second plug apart', see: 'Pale underground stems, rhizomes, run sideways and knit the plug together. The blade tips are shaped like the prow of a canoe. This is Kentucky bluegrass.' },
            { do: 'Compare the bare patch in each plug', ask: 'A dog wore a bare patch in each plug. Which will fill in without reseeding?', replies: ['The tall fescue clump', 'The bluegrass, spreading by rhizomes', 'Neither; all turf needs reseeding'], right: 1, why: 'Rhizomes creep sideways and fill gaps. A bunch grass mostly stays where it is, so it needs overseeding to patch a bare spot.' },
            { do: 'Look at the tray of bermudagrass under the cool lamp', ask: 'It has turned straw-tan in this cold room. What is happening?', replies: ['It is dormant and will green again when warm', 'It is dead and needs replacing', 'It has a fungal disease'], right: 0, why: 'Warm-season grass goes dormant when it is cold. The crowns are alive, and the plant greens up again when the soil warms.' },
          ],
          record: 'In your own words: which of these three would you plant on a sunny, heavily used field in your own town, and why?',
          after: 'Plugs like these are how you tell grasses apart when the seed packet is long gone. Keep looking at the blades.',
        },
      },
      {
        say: 'Now care. Mowing first, because it is the job done most. The rule is simple.',
        board: {
          title: 'The one-third rule',
          lines: [
            'Never cut more than 1/3 of the blade at one mowing',
            'Mow high: bluegrass 2.5–3.5 in · tall fescue 3–4 in',
            'Warm-season: bermuda 1–2 in · St. Augustine 2.5–4 in',
            'Keep the mower blade sharp: dull blades tear and brown the tips',
            'Leave the clippings: they feed the lawn',
          ],
        },
      },
      { say: "Tall grass shades the soil, roots deeper and crowds out weeds. Scalping does the opposite. Clippings break down fast and return nutrients." },
      {
        say: 'Water and food. Water deeply and rarely, about an inch a week in the growing season, rain included. Early morning is best, so the blades dry fast.',
        board: {
          title: 'Fertilizer labels and the math',
          lines: [
            'N-P-K = % nitrogen, phosphorus, potash by weight',
            'A 50 lb bag of 20-5-10 holds 0.20 × 50 = 10 lb of N',
            'Target: about 1 lb N per 1,000 sq ft per feeding',
            'Product per 1,000 sq ft = 1 ÷ (% N as a decimal)',
            '20% N: 1 ÷ 0.20 = 5 lb per 1,000 sq ft',
          ],
        },
      },
      { say: 'Worked once: a 3,000 square foot lawn with a 20-5-10 bag. Five pounds per thousand, three thousands, so 15 pounds. Now you do one.' },
      {
        solve: {
          title: 'How much fertilizer',
          prompt: 'Your lawn is 4,000 sq ft. The bag says 25-0-10. You want 1 lb of nitrogen per 1,000 sq ft. How many pounds of fertilizer in all?',
          answer: 16,
          unit: 'lb',
          hints: [
            'Nitrogen is the first number, 25, so the bag is 25% N. As a decimal that is 0.25.',
            'Pounds of product for 1,000 sq ft = 1 ÷ 0.25 = 4. Then count how many thousands are in the lawn.',
            '4 lb for each 1,000 sq ft, and the lawn has 4 thousands.',
          ],
          solution: '1 lb N ÷ 0.25 = 4 lb of product per 1,000 sq ft. The lawn is 4,000 sq ft, which is 4 thousands, so 4 × 4 = 16 lb.',
          after: 'That is the calculation behind every fertilizer spreader setting. Always read the label for the rate, too.',
        },
      },
      {
        check: {
          ask: 'The grass is 6 inches tall after a rainy vacation. You want it at 3 inches. What is the best way?',
          replies: ['Scalp it to 3 inches today', 'Cut to 4 inches, then to 3 inches in a few days', 'Leave it; tall grass is fine'],
          right: 1,
          why: 'Cutting 6 to 4 takes one third. A few days later 4 to 3 is under a third again. Scalping at once shocks the grass and thins it.',
        },
      },
      { say: "Feed cool-season grass mostly in the fall and warm-season grass in late spring and summer. A soil test shows what the lawn truly lacks." },
      { say: "Thick turf is the best weed control. Crabgrass preventer goes on just before the soil warms to about 55°F in spring. It stops seeds, not plants." },
      {
        note: {
          prompt: 'Describe a lawn you know: its grass, its sun and who uses it. What would you change in how it is cared for?',
          example: 'The school field looks like bluegrass, in full sun, played on every day. It is mowed short and I would let it grow taller.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cool-season grasses grow best at 60–75°F and green early; warm-season grasses grow best at 80–95°F and go dormant after frost.',
      'Match the grass to the climate, the sun, the traffic and the work the owner will do.',
      'Mow high, never cut more than a third of the blade, and water deeply, about an inch a week.',
      'Product per 1,000 sq ft = 1 ÷ the nitrogen percent as a decimal, for 1 lb of N.',
    ],
    words: [
      { term: 'cool-season grass', means: 'Grass that grows best at 60–75°F and peaks in spring and fall' },
      { term: 'warm-season grass', means: 'Grass that grows best at 80–95°F and goes dormant after frost' },
      { term: 'rhizome', means: 'An underground runner that lets a grass spread sideways' },
      { term: 'stolon', means: 'A runner that creeps along the soil surface' },
      { term: 'dormancy', means: 'A resting state, not death, that a grass enters in cold or drought' },
      { term: 'N-P-K', means: 'The nitrogen, phosphorus and potash percentages on a fertilizer bag' },
    ],
    homework: {
      deed: 'Measure a lawn and work out how much fertilizer it needs',
      how: 'Pick a lawn (yours, a relative\'s, or a small park patch). Pace it off or use a map app to get its length and width, and multiply for square feet. Note the grass and the mowing height. Then pick any fertilizer label, from a store shelf or a website, and calculate pounds of product for 1 lb of nitrogen per 1,000 sq ft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hort302-2',
    title: 'Landscape design principles and plant choice',
    minutes: 13,
    goals: [
      'Do a simple site analysis before drawing anything',
      'Name the principles of design and see them in a yard',
      'Choose plants by sun, hardiness zone and mature size, and count how many fill a bed',
    ],
    steps: [
      {
        say: "Design begins with looking, not drawing. A good designer spends the first hour walking the site and the second listening to the people who live there.",
        board: {
          title: 'HORT 302 · Lesson 2: Design and plant choice',
          lines: [
            'Site analysis: sun, soil, slope, utilities',
            'The principles of design',
            'Right plant, right place: zones and size',
            'How many plants fill a bed',
          ],
        },
      },
      {
        say: 'Start with a site analysis. Write down what is fixed before you decide what to add.',
        board: {
          title: 'Site analysis checklist',
          lines: [
            'Sun: hours of direct light, and where',
            'Soil and drainage: sand, clay, wet spots',
            'Slope, wind, and views worth keeping or hiding',
            'Utilities: call 811 before any digging',
            'The people: how they use the space',
          ],
        },
      },
      { say: "In the U.S., you call 811 a few days before you dig. Utility companies come and mark buried lines with paint and flags for free." },
      { say: "Hitting a gas line is not a rough day. It is an emergency." },
      {
        say: 'Sun is the first filter on plants, and the plant tag uses plain words for it.',
        board: {
          title: 'Sun and your house',
          lines: [
            'Full sun: 6 or more hours of direct sun',
            'Part sun or part shade: about 3 to 6 hours',
            'Shade: under 3 hours',
            'South side of a house: most sun · north side: least',
            'West side: hot afternoon sun',
          ],
        },
      },
      {
        check: {
          ask: 'A bed on the north side of a house wall gets about 2 hours of direct sun. Which plant tag fits?',
          replies: ['Full sun, 8 hours', 'Shade, under 3 hours', 'Full sun, drought tolerant'],
          right: 1,
          why: 'Two hours of direct sun is shade by the usual measure. A full-sun plant there will stretch toward the light, bloom poorly and often die.',
        },
      },
      {
        lab: {
          title: 'The model yard and the lamp',
          at: 0,
          intro: 'Come to the demonstration table. Marisol built a scale model of a house and yard, and the lamp stands in for the sun.',
          steps: [
            { do: 'Set the lamp high in the south, like noon', see: 'The house throws a short shadow to the north. The north side stays shaded most of the day, and the south side is bright.' },
            { do: 'Swing the lamp low to the west, like late afternoon', see: 'The shadows stretch east. The west wall and everything planted against it bakes in low, hot sun, and the wall itself gives off heat.' },
            { do: 'Plan two beds beside the house', ask: 'You want a bed of ferns and a bed of tomatoes. Which sides of the house?', replies: ['Ferns north, tomatoes south', 'Ferns south, tomatoes north', 'Either; the sun is the same all round'], right: 0, why: 'Ferns want shade, which the north side gives. Tomatoes want at least 6 hours of sun, which the south side gives.' },
            { do: 'Look at the yellow flag in the model lawn', ask: 'In the U.S. utility color code, what does a yellow flag mark?', replies: ['Electric lines', 'Gas or oil lines', 'Water lines'], right: 1, why: 'Yellow is gas, oil and steam. Red is electric, blue is water, orange is communications and green is sewer. White marks where you plan to dig.' },
          ],
          record: 'Sketch your own yard or a nearby park and mark its sunniest spot, its shadiest spot and its utilities, if you can see them.',
          after: 'That is a site analysis in miniature. Do it on the ground before you draw a single plant.',
        },
      },
      { say: "Next, how people use the land." },
      { say: "Most yards divide into three areas: the public front, the private back, and the service area for bins, compost and tools." },
      { say: "Place plants to hide the third." },
      {
        say: 'Now the principles of design, which are how a designer makes a yard feel right instead of random.',
        board: {
          title: 'Principles of landscape design',
          lines: [
            'Unity: the parts look like they belong together',
            'Balance: equal weight, same on both sides or different',
            'Proportion: sizes that fit the house and each other',
            'Repetition: a shape or color used again to build rhythm',
            'Emphasis: one focal point the eye lands on',
          ],
        },
      },
      { say: 'Simplicity helps all of them. Fewer kinds of plants, repeated in groups of three or five, look calmer than one of everything.' },
      {
        check: {
          ask: 'One red Japanese maple stands alone against a wall of green shrubs, and it is the first thing you see. Which principle is at work?',
          replies: ['Repetition', 'Proportion', 'Emphasis'],
          right: 2,
          why: 'A single contrasting plant draws the eye, which makes it a focal point. Repetition would be the same plant used again and again.',
        },
      },
      {
        say: 'Now plant choice. The rule is right plant, right place. Pick for the site you have, not the site you wish you had.',
        board: {
          title: 'USDA plant hardiness zones',
          lines: [
            'Based on the average coldest winter night in a place',
            'Zone 5: −20 to −10°F · Zone 6: −10 to 0°F',
            'Zone 7: 0 to 10°F · Zone 8: 10 to 20°F',
            'A plant hardy to zone 6 should survive winters to about −10°F',
          ],
        },
      },
      { say: "Zones measure cold only. A plant also needs the right sun, soil and water, and it needs to survive summer." },
      { say: "A few feet near a warm wall can act like a zone warmer. That is a microclimate." },
      {
        check: {
          ask: 'You garden in zone 7. Which plant tag says it will survive your winters and not just somebody else\'s?',
          replies: ['Hardy in zones 5 to 9', 'Hardy in zones 8 to 11', 'Hardy in zones 3 to 5'],
          right: 0,
          why: 'Zone 7 sits inside 5 to 9. A plant listed for 8 to 11 is not rated for your cold, and one listed for 3 to 5 may not cope with your warm climate.',
        },
      },
      { say: "Always read the mature size on the tag. A tiny shrub that grows eight feet wide will be a pruning chore against the window for years." },
      { say: "Favor native plants. And check your state for invasive species." },
      {
        say: 'Last, counting. To fill a bed, divide its area by the area each plant needs. Spacing is on center: middle of one plant to middle of the next.',
        board: {
          title: 'How many plants',
          lines: [
            'Area of the bed = length × width',
            'Area per plant = spacing × spacing (square grid)',
            'Plants = bed area ÷ area per plant, rounded UP',
            'Example: 96 sq ft at 2 ft → 96 ÷ 4 = 24 plants',
          ],
        },
      },
      {
        solve: {
          title: 'Ground cover for a bed',
          prompt: 'A bed is 12 ft by 10 ft. You will plant ground cover spaced 18 inches on center in a square grid. How many plants? Round up to a whole plant.',
          answer: 54,
          hints: [
            'Bed area: 12 × 10 = 120 sq ft. Change 18 inches into feet before you multiply.',
            '18 inches is 1.5 ft, so each plant takes 1.5 × 1.5 = 2.25 sq ft.',
            '120 ÷ 2.25 = 53.3, and you cannot buy a third of a plant.',
          ],
          solution: 'Spacing 18 in = 1.5 ft. Area per plant = 1.5 × 1.5 = 2.25 sq ft. Bed area = 12 × 10 = 120 sq ft. 120 ÷ 2.25 = 53.3, so buy 54 plants.',
          after: 'Most nurseries sell a few extras, so many designers round up and add a few for the ones that fail.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a good designer walks the site before drawing anything. Give two things you would look for.',
          look: ['sun', 'drainage', 'utilities', 'slope', 'soil', 'people'],
          model: 'Because a plan has to fit what is already there. I would check how many hours of sun each area gets and where the water drains, and I would call 811 so I know where the buried lines run.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A site analysis comes first: sun, soil and drainage, slope and utilities. In the U.S., call 811 before digging.',
      'Design principles: unity, balance, proportion, repetition and emphasis. Simplicity makes them work.',
      'Choose plants by sun, hardiness zone and mature size, and favor natives. Zones measure winter cold only.',
      'Plants for a bed = bed area ÷ (spacing × spacing), rounded up.',
    ],
    words: [
      { term: 'site analysis', means: 'A survey of sun, soil, slope, utilities and use before designing' },
      { term: 'focal point', means: 'The one feature that draws the eye first' },
      { term: 'hardiness zone', means: 'A USDA band based on a place\'s average coldest winter night' },
      { term: 'microclimate', means: 'A small spot that is warmer, colder or wetter than its surroundings' },
      { term: 'on center', means: 'Spacing measured from the middle of one plant to the middle of the next' },
      { term: '811', means: 'The U.S. number to call before digging so buried utilities are marked' },
    ],
    homework: {
      deed: 'Make a one-page site analysis and sketch plan of a small space',
      how: 'Choose a small space, such as a corner of a yard, a patio or a school courtyard. Check the sun at morning, noon and late afternoon. Draw it from above on paper, mark sun, shade, wet spots and anything fixed, and circle one focal point. Name two plants that would suit it by sun and hardiness zone. Look up your zone by ZIP code on the USDA map.',
      link: 'https://planthardiness.ars.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hort302-3',
    title: 'Planting, pruning and tree care',
    minutes: 14,
    goals: [
      'Plant a tree at the right depth and width and mulch it properly',
      'Prune with the right cut, in the right place, at the right time',
      'Work out how much mulch a bed needs',
    ],
    steps: [
      {
        say: "Most young trees that die are killed by a planting mistake, not by bad luck. Fortunately, the mistakes are few, and you can learn them in a day.",
        board: {
          title: 'HORT 302 · Lesson 3: Planting and pruning',
          lines: [
            'The hole: wide, not deep',
            'The root flare and the graft union',
            'Mulch, water, stakes',
            'Pruning: the right cut at the right time',
          ],
        },
      },
      {
        say: 'Here is the planting method, in order.',
        board: {
          title: 'Planting a tree',
          lines: [
            '1. Call 811, then find the root flare: where the trunk widens',
            '2. Dig 2–3 times as wide as the root ball, NO deeper',
            '3. Set it on firm soil so the flare sits at ground level',
            '4. Cut twine and wire, peel back burlap; slice circling roots',
            '5. Backfill with the same soil, water well, mulch 2–3 in',
          ],
        },
      },
      { say: "The flare must show above the soil." },
      { say: "A trunk buried in wet soil rots, and roots that start above the real roots can wrap the trunk and slowly strangle it." },
      { say: 'Nursery trees often have roots that circle the pot. Cut or tease them outward, or they keep circling for life and choke the tree years later.' },
      {
        check: {
          ask: 'A tree arrives with a root ball 18 inches wide and 16 inches tall. How should you dig the hole?',
          replies: ['24 inches wide and 30 inches deep', '45 inches wide and about 16 inches deep', '18 inches wide and 16 inches deep'],
          right: 1,
          why: 'Wide loosens the soil roots must grow into. Deep sets the tree too low and buries the flare. About 2 to 3 times wide, and no deeper than the ball, is the rule.',
        },
      },
      { say: "Plant in fall or early spring, when the weather is cool and the tree has time to root before heat." },
      { say: "Water deeply, about weekly the first season, and check the soil with a finger rather than a calendar." },
      { say: "Mulch is a doughnut, not a volcano. Spread 2 to 3 inches out to the drip line, under the branch tips, and pull it a hand's width from the trunk." },
      { say: "Piled against bark, it holds moisture and invites rot and pests." },
      {
        lab: {
          title: 'The graft union and the cut',
          at: 1,
          intro: 'Come over to the grafting bench. Marisol has a grafted flowering tree in a pot, a pair of loppers and a limb on a stand.',
          steps: [
            { do: 'Find the graft union on the potted tree', see: 'A swollen scar a few inches above the soil: the point where the named variety, the scion, was joined to its rootstock. Above is the variety. Below is the root system.' },
            { do: 'Pot it at the right depth', ask: 'Where should the graft union end up relative to the soil?', replies: ['Buried 4 inches for support', 'Just above the soil line', 'It does not matter'], right: 1, why: 'A buried union can send out roots from the scion, which loses the rootstock\'s dwarfing or disease resistance. Keep it a few inches above the soil.' },
            { do: 'Find the branch collar on the limb', see: 'A slightly swollen ring where the branch joins the trunk, with a ridge of bark above it. The tree seals wounds from here, so you cut just outside it.' },
            { do: 'Choose where to cut', ask: 'Where does the saw go to remove the limb?', replies: ['Flush with the trunk', 'Just outside the branch collar, leaving it on', 'A foot from the trunk, to be safe'], right: 1, why: 'A flush cut removes the collar that heals the wound. A long stub cannot seal over and rots.' },
            { do: 'Make the three cuts on the heavy limb', see: 'First cut: undercut a third of the way through, a foot or so out. Second: cut from the top, a little further out, and the limb drops. Third: a clean cut at the collar. No bark strips down the trunk.' },
          ],
          record: 'In your own words: why do we make three cuts on a heavy limb instead of one?',
          after: 'The undercut stops the bark ripping down the trunk as the limb falls. Three cuts is slower and it saves the tree.',
        },
      },
      {
        say: 'Now why and when to prune. Each cut is a wound, so there should be a reason for it. Always start with the three Ds.',
        board: {
          title: 'Pruning: why and when',
          lines: [
            'The 3 Ds first: dead, diseased, damaged',
            'Then crossing or rubbing branches, and weak forks',
            'Thin: remove a branch at its base. Do not top the tree',
            'Take no more than about 25% of the living crown a year',
            'Most trees: dormant season. Spring bloomers: after bloom',
          ],
        },
      },
      { say: "Spring bloomers like lilac and forsythia set next year's flower buds right after they bloom. Prune in winter and you cut off the flowers." },
      { say: "Wait until the blooms fade, then prune." },
      {
        check: {
          ask: 'A lilac blooms every May. When should you cut it back to keep its shape?',
          replies: ['Right after the flowers fade', 'In February', 'In September, after the heat'],
          right: 0,
          why: 'Lilac sets next year\'s buds on the new growth soon after flowering. Winter or fall pruning removes those buds and costs you the bloom.',
        },
      },
      { say: "Topping, cutting a tree's main branches back to stubs, is the worst thing you can do." },
      { say: "It leaves large wounds and the tree sends up weak, fast shoots. If a tree is too big, the mistake was the planting choice." },
      {
        check: {
          ask: 'A homeowner lops the top off a 20-foot maple because it is getting tall. What is wrong with that?',
          replies: ['Nothing; it is how you reduce a tree\'s size', 'It should have been done in summer', 'Topping leaves big wounds and weak shoots; thin it or choose a smaller tree'],
          right: 2,
          why: 'Topping wounds the tree where it cannot seal, and the sprouts that follow are weakly attached. Selective thinning or a smaller species solves the real problem.',
        },
      },
      { say: "Trees near power lines, or limbs you cannot reach from the ground, are jobs for a certified arborist. Not a ladder, not a chainsaw." },
      { say: "In the U.S., look for the ISA Certified Arborist credential." },
      {
        say: 'One last number, mulch. Garden centers sell it by the cubic yard, which is 27 cubic feet. You work out the volume as area times depth.',
        board: {
          title: 'How much mulch',
          lines: [
            'Volume (cu ft) = area (sq ft) × depth (ft)',
            '3 inches deep = 0.25 ft',
            '1 cubic yard = 27 cubic feet',
            'Example: 100 sq ft × 0.25 ft = 25 cu ft = 0.93 cu yd',
          ],
        },
      },
      {
        solve: {
          title: 'Mulching a bed',
          prompt: 'A planting bed is 120 sq ft. You want 3 inches of mulch. How many cubic yards do you order? Give your answer to two decimal places.',
          answer: 1.11,
          tolerance: 0.05,
          unit: 'cubic yards',
          hints: [
            'Convert 3 inches to feet first. That is 0.25 ft.',
            'Volume = 120 × 0.25 = 30 cubic feet. Then convert with 27 cubic feet per cubic yard.',
            '30 ÷ 27 is a little more than 1.',
          ],
          solution: '3 in = 0.25 ft. Volume = 120 × 0.25 = 30 cu ft. 30 ÷ 27 = 1.11 cubic yards. Many suppliers sell by the half yard, so you would likely order 1.5 yards, or 1 yard plus a few bags.',
          after: 'Order a little extra. Mulch settles and you will always find one more bare spot.',
        },
      },
      {
        note: {
          prompt: 'Write the three-cut method, step by step, in your own words, as if you were teaching a neighbor.',
          example: 'First cut from the bottom a third through, a foot out. Second cut from the top beyond it. Third cut just outside the collar.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Dig wide, not deep: 2 to 3 times the ball\'s width, no deeper, with the root flare at ground level and circling roots cut.',
      'Mulch 2 to 3 inches in a doughnut, away from the trunk. Water deeply, and plant in fall or early spring.',
      'Cut just outside the branch collar, use three cuts for a heavy limb, and never top a tree.',
      'Prune dead, diseased and damaged wood first; prune spring bloomers after they flower.',
    ],
    words: [
      { term: 'root flare', means: 'The widening where trunk becomes roots; it should show above the soil' },
      { term: 'graft union', means: 'The swollen joint where the variety was joined to the rootstock' },
      { term: 'branch collar', means: 'The swollen ring at a branch\'s base; cut just outside it' },
      { term: 'topping', means: 'Cutting main branches to stubs, which harms the tree' },
      { term: 'drip line', means: 'The ground under the edge of the tree\'s outer branches' },
      { term: 'arborist', means: 'A trained professional in tree care' },
    ],
    homework: {
      deed: 'Inspect three trees for planting and pruning mistakes',
      how: 'Walk a street or a park and look at three trees. For each, note whether you can see the root flare, whether mulch is piled against the trunk, and whether there are stubs, flush cuts or topping. Photograph one good example and one problem. Write one sentence each saying what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hort302-4',
    title: 'Irrigation, drainage and landscape budgets',
    minutes: 14,
    goals: [
      'Work out how long to run a sprinkler from its measured rate',
      'Say how to fix a drainage problem',
      'Price a basic maintenance visit from its costs and a margin',
    ],
    steps: [
      {
        say: "Too much water kills as many plants as too little. Today: water in the right amount, in the right place, and then being paid fairly for the work.",
        board: {
          title: 'HORT 302 · Lesson 4: Water and money',
          lines: [
            'Sprinkler types and the catch-can test',
            'Run times from a measured rate',
            'Drainage: grading and where the water goes',
            'Pricing a maintenance job',
          ],
        },
      },
      {
        say: 'Start with the hardware. The type of head sets how fast water lands, and that matters more than most people expect.',
        board: {
          title: 'Irrigation types',
          lines: [
            'Spray heads: fast, about 1.5–2 in/hr, short throw',
            'Rotors: slow, about 0.5 in/hr, long throw',
            'Drip: slow, right at the roots, for beds and shrubs',
            'Never mix spray and rotor heads on one zone',
          ],
        },
      },
      { say: "The reason you never mix them is the rate. A spray gives an inch in forty minutes, a rotor in two hours." },
      { say: "Run both and one area floods while the other stays dry." },
      {
        lab: {
          title: 'The catch-can test',
          at: 2,
          intro: 'Come over to the mist bed. Finn has set out straight-sided cans under a sprinkler. This is how pros measure how much a zone really delivers.',
          steps: [
            { do: 'Set the cans out in a line from the head', see: 'Six cans, tuna cans work well, sit at even spaces across the spray pattern. Finn notes the time the sprinkler starts.' },
            { do: 'Run the sprinkler for 15 minutes, then read each can', see: 'Cans near the head hold more. The six depths: 0.35, 0.30, 0.25, 0.25, 0.20 and 0.15 inch. The far cans are the driest spots on the lawn.' },
            { do: 'Work out the average', ask: 'What is the average depth caught in the six cans?', replies: ['0.25 in', '0.35 in', '1.50 in'], right: 0, why: 'Add them: 1.50. Divide by six cans: 0.25 in. The total, 1.50, is not an average.' },
            { do: 'Turn it into a rate', ask: 'That is 0.25 inch in 15 minutes. What is the rate in inches per hour?', replies: ['0.25 in/hr', '1.0 in/hr', '4.0 in/hr'], right: 1, why: 'There are four 15-minute blocks in an hour, so multiply by 4: 0.25 × 4 = 1.0 inch per hour.' },
            { do: 'Plan one watering', ask: 'You want to apply 0.75 inch in one watering at this rate. How long?', replies: ['11 minutes', '45 minutes', '75 minutes'], right: 1, why: 'Minutes = depth ÷ rate × 60 = 0.75 ÷ 1.0 × 60 = 45 minutes.' },
          ],
          record: 'In your own words: why is the lawn\'s driest spot the one to fix first, not the average?',
          after: 'Now you know what the zone actually delivers, not what the box said. That is real irrigation scheduling.',
        },
      },
      {
        say: 'The formula you just used, with a worked case.',
        board: {
          title: 'Run time from a rate',
          lines: [
            'Minutes = depth wanted ÷ rate (in/hr) × 60',
            'Example: 0.5 in at 1.5 in/hr',
            '0.5 ÷ 1.5 = 0.333 hr × 60 = 20 min',
            'Water early in the morning; use a rain sensor',
          ],
        },
      },
      {
        check: {
          ask: 'A spray zone puts out 1.5 inches per hour. You want 0.5 inch per cycle. How long should it run?',
          replies: ['10 minutes', '45 minutes', '20 minutes'],
          right: 2,
          why: '0.5 ÷ 1.5 × 60 = 20 minutes. Forty-five minutes would put on over an inch, which runs off or soaks beyond the roots.',
        },
      },
      { say: "Two safeguards. A rain sensor or smart controller stops watering after a storm, and many cities have watering rules you must follow." },
      { say: "And most codes require a backflow preventer, so yard water cannot flow back into drinking water." },
      {
        say: 'Now the opposite problem: water that will not leave. Water should run away from the house, and soil should drain, or roots suffocate.',
        board: {
          title: 'Drainage',
          lines: [
            'Grade: slope away from the house, about 6 in over 10 ft',
            'Test: dig a 12-inch hole, fill it, time how fast it drains',
            'Extend downspouts away from the foundation',
            'Fixes: regrade, French drain, dry well, rain garden',
          ],
        },
      },
      { say: "A French drain is a trench with perforated pipe in gravel that carries water to a better place." },
      { say: "A rain garden is a shallow planted dip that holds a storm's runoff for a day or so while it soaks in." },
      {
        check: {
          ask: 'A low corner of the yard stays a puddle for two days after storms, and a downspout empties right beside it. What is the best first fix?',
          replies: ['Extend the downspout and regrade, or route it to a rain garden', 'Water the lawn less often', 'Plant a bigger tree there'],
          right: 0,
          why: 'Start with the source: the downspout feeds the puddle. Move the water away or capture it. Watering less does not help, because the water is coming from the roof.',
        },
      },
      { say: 'Now money. A maintenance contract is a promise of repeated visits, so you price each visit from what it costs you, and then add what you need to keep.' },
      {
        say: 'Costs first, then margin. People mix these up, and that is how businesses lose money.',
        board: {
          title: 'Pricing a visit',
          lines: [
            'Cost = labor hours × loaded rate + fuel/equipment + overhead',
            'Margin = (price − cost) ÷ price',
            'Price = cost ÷ (1 − margin)',
            'Example: cost $60, margin 20% → 60 ÷ 0.80 = $75',
            'That $75 is a 25% markup on cost, but only a 20% margin',
          ],
        },
      },
      { say: "\"Loaded\" means the wage plus the employer's extra costs, such as payroll taxes and insurance." },
      { say: "Overhead is the truck, the insurance, the office and your time on the phone." },
      {
        solve: {
          title: 'Price a mowing visit',
          prompt: 'A route stop takes 2 workers 0.75 hour each, at a loaded rate of $24 an hour each. Fuel and equipment cost $9, and overhead is $6. What is the price for a 30% margin?',
          answer: 72.86,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Labor hours: 2 workers × 0.75 hr = 1.5 hr. Then cost labor at $24 an hour.',
            'Total cost = labor + fuel/equipment + overhead = 36 + 9 + 6 = $51.',
            'Price = cost ÷ (1 − 0.30) = 51 ÷ 0.70.',
          ],
          solution: 'Labor 1.5 hr × $24 = $36. Total cost = 36 + 9 + 6 = $51. Price = 51 ÷ (1 − 0.30) = 51 ÷ 0.70 = $72.86. Multiplying cost by 1.30 would give $66.30, which is only a 23% margin.',
          after: 'Round to a clean number like $73. Then check it against what neighbors charge, since price must also fit the market.',
        },
      },
      {
        check: {
          ask: 'A job costs you $80 and you charge $100. What is your margin?',
          replies: ['20%', '25%', '80%'],
          right: 0,
          why: 'Margin is profit divided by PRICE: 20 ÷ 100 = 20%. A 25% figure is the markup on cost (20 ÷ 80). Mixing them up leads to underpricing.',
        },
      },
      {
        say: 'For an installation, add plants, soil, mulch, parts, equipment and labor, plus about ten percent for surprises. Show the owner the upkeep cost, too.',
      },
      {
        explain: {
          ask: 'Explain to a neighbor why you water the lawn for a long time once or twice a week instead of a little every day.',
          look: ['deep', 'roots', 'inch', 'shallow', 'evaporation', 'rain'],
          model: 'Long, infrequent watering soaks deep, so roots grow deep and the grass tolerates dry spells. Short daily sprinkling wets only the top, so roots stay shallow and weak.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Run time in minutes = depth wanted ÷ rate in inches per hour × 60. Measure the rate with a catch-can test.',
      'Never mix spray and rotor heads on one zone, and use a rain sensor and a backflow preventer.',
      'Fix drainage at the source: grade away from the house, extend downspouts, then a French drain or rain garden.',
      'Price = cost ÷ (1 − margin). Margin is a share of price, not of cost.',
    ],
    words: [
      { term: 'catch-can test', means: 'Measuring a sprinkler zone\'s output with cans set out on the lawn' },
      { term: 'precipitation rate', means: 'How many inches of water a sprinkler applies per hour' },
      { term: 'French drain', means: 'A gravel trench with perforated pipe that carries water away' },
      { term: 'backflow preventer', means: 'A device that keeps irrigation water out of the drinking supply' },
      { term: 'margin', means: 'Profit as a share of the price' },
      { term: 'loaded rate', means: 'Wage plus the employer\'s extra costs per hour' },
    ],
    homework: {
      deed: 'Run a catch-can test on a real sprinkler and write the schedule',
      how: 'Set out 4 to 6 straight-sided cans, like tuna or cat-food cans, on a lawn with a sprinkler. Run it 15 minutes and measure each can with a ruler. Average the depths and multiply by 4 to get inches per hour, then work out the minutes for half an inch. If you have no sprinkler, do the same with a hose and write the schedule on paper.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hort302-5',
    title: 'Diagnosing a failing lawn',
    minutes: 13,
    goals: [
      'Match a lawn symptom to its likely cause and a test that proves it',
      'Choose the fix: aeration, lime or overseeding',
      'Work out lime and seed amounts for a real lawn size',
    ],
    steps: [
      {
        say: "Unit two is practice. Today a lawn is failing, and you will work out why before you spend a dollar on it.",
        board: {
          title: 'HORT 302 · Lesson 5: Lawn diagnosis',
          lines: [
            'Read the symptom, then test before treating',
            'Grubs, compaction, thatch, fungus',
            'Soil test, pH and lime',
            'Overseeding: how much seed',
          ],
        },
      },
      { say: "Beginners buy a product first. A pro asks what is wrong, tests the guess, and only then treats. A wrong guess wastes money and can hurt the grass." },
      {
        say: "Here is the table to copy. Each symptom has a likely cause and a quick test that tells it apart from the others.",
        board: {
          title: 'Symptom, cause, quick test',
          lines: [
            'Turf lifts like carpet → grubs · tug it, dig under it',
            'Hard ground, thin turf → compaction · screwdriver test',
            'Spongy underfoot → thatch over 1/2 in · cut a wedge',
            'Tan circles in hot, humid weather → fungus · look at dawn',
            'Dead center, green ring → pet urine · look for the pet',
          ],
        },
      },
      { say: "Do the tug test: pull a handful of dead turf. If it peels back like a carpet, the roots are gone. Dig under it and count the white, C-shaped grubs." },
      { say: "A few grubs are normal. Extension offices set a threshold, often several per square foot, before treatment pays. Look up your own state's number." },
      {
        check: {
          ask: 'A brown patch lifts like a rolled carpet. Under it are 12 white, C-shaped larvae in one square foot. What is the likely cause?',
          replies: ['Pet urine', 'Grubs eating the roots', 'Too much nitrogen'],
          right: 1,
          why: 'Roots chewed through let turf lift like a carpet, and the larvae are the proof. Pet spots have a green ring and no larvae, and their roots stay attached.',
        },
      },
      { say: "Treat nothing until the test comes back. Dig first, then decide, even when the cause looks obvious from the road." },
      { say: "Compaction is next. Push a screwdriver into the soil a day after rain. If it stops at an inch or two, roots cannot get down either." },
      {
        say: "The fix for compaction is core aeration: a machine pulls out plugs of soil so air and water reach the roots. Do it when the grass grows fast.",
        board: {
          title: 'Aeration and thatch',
          lines: [
            'Core aerate in the growing season',
            'Cool-season: early fall · warm-season: late spring',
            'Over 1/2 in of thatch: aerate, and dethatch if thick',
            'Leave the plugs: they break down in weeks',
          ],
        },
      },
      { say: "One mistake sits behind many failing lawns: mowing too short in summer. Short grass has short roots, and a dry week or a grub finishes the job." },
      {
        check: {
          ask: 'When is the best time to core aerate a Kentucky bluegrass lawn?',
          replies: ['Early fall, while it is growing fast', 'Midwinter, on frozen ground', 'Mid-July, in a drought'],
          right: 0,
          why: 'Cool-season grass recovers fastest in the cool, moist days of early fall, and the holes help new seed too. Frozen ground cannot be cored, and drought adds injury.',
        },
      },
      {
        say: "Before you feed a struggling lawn, test the soil. Your state's extension office offers a mail-in test, and the report says what to add.",
        board: {
          title: 'Soil test and pH',
          lines: [
            'Cool-season turf likes a pH of about 6.0 to 7.0',
            'Lime raises pH · sulfur lowers it',
            'The report gives pounds per 1,000 sq ft',
            'Re-test every 2 to 3 years',
          ],
        },
      },
      {
        say: "Now a worked case. A 2,400 square foot lawn needs overseeding, and the bag says 3 pounds of seed per 1,000 square feet.",
        board: {
          title: 'Worked case: overseeding',
          lines: [
            'Lawn: 2,400 sq ft = 2.4 thousands',
            'Rate: 3 lb per 1,000 sq ft',
            'Seed: 2.4 × 3 = 7.2 lb',
            'Do not round 2.4 up to 3 before multiplying',
            'Buy the next whole bag after you multiply',
          ],
        },
      },
      {
        solve: {
          title: 'Lime for a low pH',
          prompt: 'Your soil test says to add 40 lb of ground limestone per 1,000 sq ft. The lawn is 3,500 sq ft. How many pounds of lime in all?',
          answer: 140,
          unit: 'lb',
          hints: [
            'Count the thousands: 3,500 sq ft is 3.5 thousands.',
            'Multiply the rate by the number of thousands: 40 × 3.5.',
          ],
          solution: '3,500 sq ft is 3.5 thousands. 40 lb × 3.5 = 140 lb of limestone.',
          after: 'Same skill as seed: rate per thousand, times the number of thousands.',
        },
      },
      {
        solve: {
          title: 'How many bags of seed',
          prompt: 'A bare 5,200 sq ft lawn will be seeded new at 6 lb per 1,000 sq ft. Seed comes in 25 lb bags. What is the smallest number of whole bags you must buy?',
          answer: 2,
          unit: 'bags',
          hints: [
            'First find the pounds: 5.2 thousands × 6 lb.',
            '5.2 × 6 = 31.2 lb. A bag holds 25 lb, so one bag is not enough.',
          ],
          solution: '5.2 × 6 = 31.2 lb of seed. One 25 lb bag is short, so you need 2 bags. You cannot buy part of a bag.',
          after: 'Always round up at the end. Rounding up early gives wrong numbers.',
        },
      },
      {
        lab: {
          title: 'Four sick samples',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has set out four sick turf samples, each with a card. Diagnose them the way you would on a job.',
          steps: [
            { do: 'Tug sample A', see: 'The turf peels up with no resistance. The roots are chewed short, and four white, curled grubs lie in the soil beneath.' },
            { do: 'Push a screwdriver into sample B', ask: 'It stops at one inch in pale, packed soil. What is the best fix?', replies: ['Core aerate in the growing season', 'Add more nitrogen', 'Mow it shorter'], right: 0, why: 'Packed soil starves roots of air and water. Aeration opens it up. Nitrogen on compacted soil only feeds weak turf, and shorter mowing makes roots shorter.' },
            { do: 'Cut a wedge from sample C and measure', ask: 'A brown, spongy layer 1 inch thick lies between green blades and soil. What is it?', replies: ['Thatch, over the half-inch limit', 'Healthy topsoil', 'Mulch'], right: 0, why: 'Thatch is a mat of dead and living stems and roots. A little is normal, but over half an inch it holds water at the top and keeps it from the roots.' },
            { do: 'Read the report beside the soil jar', ask: 'The report says pH 5.2. What does cool-season turf need?', replies: ['Lime, to raise the pH toward 6 to 7', 'Sulfur, to lower the pH', 'Nothing; 5.2 is ideal'], right: 0, why: 'Below about 6 is too acid for most cool-season turf. Lime raises pH. The amount comes from the lab report, not a guess.' },
          ],
          record: 'In your own words: why is testing before treating cheaper than guessing?',
          after: 'Four samples, four different causes. Looking the same from the road does not mean the same problem.',
        },
      },
      {
        note: {
          prompt: 'Describe a lawn problem you have seen. Which test would you run first, and what would each result mean?',
          example: 'A dead patch by the walk. I would look for a pet, then tug the turf. Green ring: urine. Carpet lifts: grubs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Symptom, guess, test, then treat, and do the math with the whole lawn size. Next time we draw a plan to scale and count plants." },
    ],
    recap: [
      'Match the symptom to a cause and run a quick test first: tug for grubs, screwdriver for compaction, a wedge for thatch.',
      'Core aerate in the growing season, and lime only as the soil test report says; cool-season turf likes a pH of about 6.0 to 7.0.',
      'Amount = rate per 1,000 sq ft × the number of thousands in the lawn. Round up only at the end, to whole bags.',
    ],
    words: [
      { term: 'core aeration', means: 'Pulling plugs of soil out of a lawn so air and water reach the roots' },
      { term: 'thatch', means: 'A mat of dead and living stems and roots between the green blades and the soil' },
      { term: 'grub', means: 'A white, C-shaped beetle larva that eats grass roots' },
      { term: 'pH', means: 'A measure of how acid or alkaline soil is' },
      { term: 'lime', means: 'Ground limestone, spread to raise soil pH' },
    ],
    homework: {
      deed: 'Run three diagnostic tests on a lawn and log what you find',
      how: "1. Pick a lawn you have permission to look at, and photograph three trouble spots.\n2. At each, run the tests: tug the turf, push a screwdriver in, and cut a small wedge with a trowel to measure thatch.\n3. Make a table: spot, symptom, test, result, likely cause.\n4. For one spot, write the fix and when you would do it.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hort302-6',
    title: 'Drawing to scale and counting plants',
    minutes: 14,
    goals: [
      'Convert a measurement on a scaled plan into real feet and square feet',
      'Find the area of an odd-shaped bed and count plants at a spacing',
      'Check a plant against its mature size before it goes on the plan',
    ],
    steps: [
      {
        say: "A landscape plan is a promise on paper. If it is not to scale, you cannot count plants, order mulch or price the job.",
        board: {
          title: 'HORT 302 · Lesson 6: Plans to scale',
          lines: [
            'Scale: what one inch on paper means',
            'Area of a bed, even an L-shaped one',
            'Plant spacing: square and triangular',
            'Is the plant the right size for the space?',
          ],
        },
      },
      {
        say: "Start with the scale. It is written on every plan, and everything else is counted from it.",
        board: {
          title: 'Reading a scale',
          lines: [
            '1 in = 4 ft: one inch on paper is four feet outdoors',
            'Length: paper inches × 4 = real feet',
            'Area: paper sq in × 4 × 4 = real sq ft',
            'On graph paper, let each square be 1 ft or 2 ft',
            'Write the scale and a north arrow on the plan',
          ],
        },
      },
      { say: "The classic slip is area. A bed drawn 3 inches by 2 inches is 6 square inches, and each square inch stands for 16 square feet. That is 96 square feet." },
      { say: "Do not multiply 6 by 4. Length scales by 4, but area scales by 4 times 4. Safest: turn each side into real feet first, 12 by 8, then multiply." },
      {
        check: {
          ask: 'On a plan at 1 inch = 5 ft, a bed is drawn 2 inches by 1 inch. How big is the real bed?',
          replies: ['10 ft by 5 ft, 50 sq ft', '2 ft by 1 ft', '10 sq ft'],
          right: 0,
          why: 'Multiply each length by 5: 10 ft by 5 ft, which is 50 sq ft. Multiplying the paper area, 2 sq in, by 5 gives a wrong 10.',
        },
      },
      {
        say: "Real beds are rarely rectangles. Break any odd shape into pieces you can measure, and subtract what is not planted.",
        board: {
          title: 'Odd shapes',
          lines: [
            'Split an L into two rectangles and add the areas',
            'Circle: area = 3.14 × radius × radius',
            'Subtract a boulder, a tree ring or a path',
            'Round the plant count up, then trim at the edges',
          ],
        },
      },
      { say: "Worked case. An L-bed is 10 by 4 feet plus an arm 5 by 4: 40 plus 20, or 60 square feet. A 3-foot round tree ring inside takes away about 7." },
      {
        say: "Now plant counts. Spacing is given on center, from the middle of one plant to the middle of the next.",
        board: {
          title: 'Spacing and counts',
          lines: [
            'On center (o.c.): center of one plant to the next',
            'Square grid: area per plant = spacing × spacing',
            'Triangular: area per plant = 0.866 × spacing × spacing',
            'Triangular fits about 15% more plants in the same bed',
          ],
        },
      },
      { say: "Take perennials 18 inches on center in a 120 sq ft bed. Spacing is 1.5 ft, so a square grid gives 120 ÷ 2.25, about 53. Triangular gives about 62." },
      { say: "Why use triangles? As the plants grow together, no straight rows of gaps show, and the bed looks natural and full sooner." },
      {
        solve: {
          title: 'Ground cover with a boulder',
          prompt: 'A ground-cover bed is 14 ft by 5 ft, plus an arm 6 ft by 5 ft. A 2 ft by 2 ft boulder sits in it. Plants go on a 1 ft square grid, one per square foot. How many plants?',
          answer: 96,
          unit: 'plants',
          hints: [
            'Find the two rectangles: 14 × 5 and 6 × 5. Add them.',
            '70 + 30 = 100 sq ft. Now take away the boulder, 2 × 2 = 4 sq ft.',
          ],
          solution: '14 × 5 = 70 and 6 × 5 = 30, so 100 sq ft. The boulder covers 4 sq ft, leaving 96 sq ft. At one plant per sq ft, that is 96 plants.',
          after: 'Total area minus the unplanted spots is the habit to keep.',
        },
      },
      { say: "Before the next step, hold on to this: a count that ignores what the plants will become is a count you will redo." },
      { say: "A count is only good if the plants fit. Every plant tag gives a mature width and height. Draw each plant as a circle at its full grown size." },
      {
        check: {
          ask: 'A shrub tag says 8 ft wide at maturity. You plan it 2 ft from the house wall. What is wrong?',
          replies: ['Nothing; shrubs can be pruned small', 'It will crowd the wall; its center needs about 5 ft or more', 'It needs more sun there'],
          right: 1,
          why: 'The center should sit about half the mature width from the wall, 4 ft, plus a little more for air. At 2 ft it will rub the siding and trap moisture. Shearing it to fit ruins its shape.',
        },
      },
      {
        solve: {
          title: 'Triangular spacing',
          prompt: 'Perennials go 2 ft on center in a triangular pattern in a 100 sq ft bed. Area per plant is 0.866 × spacing × spacing. How many plants, to the nearest whole plant?',
          answer: 29,
          unit: 'plants',
          hints: [
            'Spacing is 2 ft, so area per plant is 0.866 × 2 × 2.',
            '0.866 × 4 = 3.464 sq ft per plant. Divide 100 by 3.464.',
          ],
          solution: '0.866 × 2 × 2 = 3.464 sq ft per plant. 100 ÷ 3.464 = 28.9, so 29 plants. A square grid would give 100 ÷ 4 = 25.',
          after: 'Four more plants than the square grid, in the same bed. That adds up on a big job.',
        },
      },
      {
        lab: {
          title: 'Measuring the model yard',
          at: 0,
          intro: 'Come to the demonstration table. The model yard is built at 1 inch = 2 feet. Marisol gave you a ruler and some paper circles.',
          steps: [
            { do: 'Measure the model house wall with the ruler', ask: 'The wall measures 12 inches on the model. How long is the real wall?', replies: ['24 ft', '12 ft', '6 ft'], right: 0, why: 'The scale is 1 inch = 2 ft, so 12 inches × 2 = 24 ft.' },
            { do: 'Measure the model bed beside the path', ask: 'The bed is 9 in by 3 in on the model. What is its real area?', replies: ['108 sq ft', '27 sq ft', '54 sq ft'], right: 0, why: 'Real sides are 18 ft by 6 ft, and 18 × 6 = 108 sq ft. The paper area, 27 sq in, is worth 4 sq ft per sq in. Using 2 instead gives the wrong 54.' },
            { do: 'Set a 4-inch paper circle for an 8-ft shrub by the wall', see: 'The circle stands for the shrub at its full width. Pushed against the wall, it overlaps the siding by 2 model inches.' },
            { do: 'Slide it out until the circle just touches the wall', ask: 'How far from the wall, in real feet, is the shrub center?', replies: ['4 ft', '2 ft', '8 ft'], right: 0, why: 'The circle radius is 2 model inches, which is 4 real feet. That is the half-the-mature-width rule, as a minimum.' },
          ],
          record: 'In your own words: how do you turn a paper measurement into a real area without making the square-inch mistake?',
          after: 'A model, a ruler and a scale answer the same questions as a full plan. Do it small first.',
        },
      },
      {
        note: {
          prompt: 'Sketch a small bed you know. Write its scale, its real size and how many plants of one kind would fill it.',
          example: 'A 12 by 4 ft bed by the porch, 1 in = 4 ft. 48 sq ft. Hostas 18 in o.c., square grid: about 21.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Scale first, real feet second, area last, and check each plant's mature size. Next time we look at planting and pruning mistakes." },
    ],
    recap: [
      'Length scales by the scale number, but area scales by its square. Convert each side to real feet first, then multiply.',
      'Split an odd bed into rectangles and circles, and subtract rocks, tree rings and paths.',
      'Plants on center: square grid area = spacing²; triangular = 0.866 × spacing², which fits about 15% more.',
      'Draw plants at mature width so a plan does not crowd a wall or a neighbor.',
    ],
    words: [
      { term: 'scale', means: 'The rule that says how much real distance one unit on a plan stands for' },
      { term: 'on center', means: 'The distance from the middle of one plant to the middle of the next' },
      { term: 'square grid', means: 'Plants set in straight rows and columns, one every spacing × spacing' },
      { term: 'triangular spacing', means: 'Plants staggered in rows, packing about 15% more in a bed' },
      { term: 'mature width', means: 'How wide a plant grows when it is fully grown' },
    ],
    homework: {
      deed: 'Draw a real bed to scale and count the plants it needs',
      how: "1. Measure a real garden bed, a patch of ground, or a corner of a yard with a tape measure or a long piece of string.\n2. Draw it on graph paper with a scale (say 1 square = 1 ft). Write the scale and a north arrow.\n3. Work out the area, subtracting anything that is not planted.\n4. Choose a plant and its spacing. Count the plants for a square grid and a triangular pattern, and note the difference.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hort302-7',
    title: 'Planting and pruning mistakes, and the fixes',
    minutes: 14,
    goals: [
      'Spot the common planting mistakes and say how to fix each',
      'Water a new tree on a schedule you can calculate',
      'Prune with the right cuts, the right limit and the right season',
    ],
    steps: [
      {
        say: "Most tree deaths I saw in twenty years began in the first week. A tree in the wrong hole rarely shows it until the third summer.",
        board: {
          title: 'HORT 302 · Lesson 7: Planting and pruning',
          lines: [
            'Five planting mistakes and their fixes',
            'Watering a new tree',
            'Pruning: three cuts, the 25% limit, the season',
            'Renewal pruning for shrubs',
          ],
        },
      },
      {
        say: "Here are the five mistakes I fix most often. You will see all of them on any street.",
        board: {
          title: 'Five planting mistakes',
          lines: [
            'Planted too deep: the root flare is buried',
            'A mulch volcano piled against the trunk',
            'Wire basket and plastic wrap left on',
            'Circling roots never loosened',
            'Stakes and ties left on for years',
          ],
        },
      },
      { say: "Each has a fix. Set the root flare at ground level or a touch above. Mulch 2 to 3 inches deep, pulled back from the trunk like a donut, not a volcano." },
      { say: "Remove plastic and synthetic burlap, and cut the wire basket back from the top. Tease circling roots outward, or cut them, so they grow out." },
      { say: "Stake only a tree that cannot stand alone. Use wide, flexible ties, and take them off after about a year so the trunk learns to take the wind." },
      {
        check: {
          ask: 'A new tree has mulch heaped 8 inches deep against its trunk. What do you do?',
          replies: ['Add more mulch for winter', 'Pull it back from the trunk and leave 2 to 3 inches, like a donut', 'Leave it; mulch is always good'],
          right: 1,
          why: 'Mulch against bark holds moisture on the trunk and invites rot and pests. Keep it thin, wide and a few inches from the trunk.',
        },
      },
      {
        say: "Water next. Roots in a new tree sit in the root ball, so it dries faster than the soil around it.",
        board: {
          title: 'Water for a new tree',
          lines: [
            'Starting rule: about 10 gal per inch of trunk width, weekly',
            'Soak slowly: a trickling hose, or a bucket with a pin hole',
            'Water less after rain, more in heat or sand',
            'Check: finger 3 in down at the root ball edge, damp is enough',
            'Keep it up for the first one to two growing seasons',
          ],
        },
      },
      { say: "A tree is a long bet. Plant it right once, because you cannot lift a ten-year-old tree out and try again." },
      { say: "That rule is a starting point, not a law. Clay holds water for days and sand lets it go. Feel the soil before you water again." },
      {
        solve: {
          title: 'Buckets for a new tree',
          prompt: 'A newly planted tree has a trunk 3 inches across. Using 10 gallons per inch of trunk width each week, and a 5-gallon bucket, how many full buckets a week?',
          answer: 6,
          unit: 'buckets',
          hints: [
            'First find the weekly gallons: 3 inches × 10 gallons.',
            '30 gallons a week. How many 5-gallon buckets make 30?',
          ],
          solution: '3 × 10 = 30 gallons a week. 30 ÷ 5 = 6 full buckets.',
          after: 'Skip a week if it rained an inch or more. The tree does not know what the calendar says.',
        },
      },
      {
        say: "Now pruning. These rules keep a tree safe, and keep your client from calling you back in two years.",
        board: {
          title: 'Pruning rules that protect a tree',
          lines: [
            'Never top a tree: stubs sprout weak and rot enters',
            'Remove no more than 25% of the live crown a year',
            'Dead, diseased, crossing and rubbing first',
            'Spring bloomers (lilac, forsythia): prune after bloom',
            'Oaks: dormant season in oak wilt areas; check your state',
          ],
        },
      },
      {
        say: "For a limb too heavy to hold, use the three cut method, and look at the picture before you try it.",
        board: {
          title: 'The three cut method',
          lines: [
            'Cut 1: undercut about 1 ft out, 1/3 of the way through',
            'Cut 2: cut from the top a few inches farther out. The limb drops',
            'Cut 3: remove the stub just outside the branch collar',
            'Never cut flush, and never leave a stub',
            'Hand saw and loppers, from the ground only',
          ],
        },
      },
      {
        check: {
          ask: 'A lilac blooms in May on last year\'s wood. When should you prune it?',
          replies: ['Right after it blooms', 'In February', 'In September'],
          right: 0,
          why: 'Spring bloomers set next year\'s buds on old wood during the summer. Cutting in winter removes the flower buds, so prune right after the blooms fade.',
        },
      },
      {
        lab: {
          title: 'Practice limb at the bench',
          at: 1,
          intro: 'Come to the grafting bench. Marisol clamped a practice limb to a trunk section and laid out the hand saw and tape. Make the cuts in order.',
          steps: [
            { do: 'Find the branch collar on the practice limb', see: 'A swollen ring circles the base of the limb, and a raised ridge of bark runs up the trunk beside it. Marisol says to cut outside both.' },
            { do: 'Make the undercut', ask: 'Where does the first cut go?', replies: ['A foot or so out, on the underside, a third through', 'At the collar, from above', 'Halfway through on top'], right: 0, why: 'The undercut stops the falling limb from peeling a long strip of bark down the trunk. It sits well away from the collar so the final cut is clean.' },
            { do: 'Compare a collar cut with a flush cut', ask: 'Which wound closes faster?', replies: ['The cut just outside the collar', 'The flush cut', 'A stub left long'], right: 0, why: 'The collar holds the tissue that seals wounds. Cut outside it and the tree closes over. A flush cut removes it, and a stub dies back and rots.' },
            { do: 'Count what you took', ask: 'You took 4 limbs of equal size from a tree that had 20. What share of the crown is that?', replies: ['20%, within the limit', '4%', '40%, over the limit'], right: 0, why: '4 of 20 is 20%, under the 25% yearly limit. More than that stresses the tree, so spread big jobs over seasons.' },
          ],
          record: 'In your own words: why is a flush cut worse than a cut just outside the collar?',
          after: 'Three cuts, one clean wound. You will do this the same way on a branch the thickness of your thumb.',
        },
      },
      { say: "Shrubs with many stems, like dogwood and lilac, get renewal pruning: the oldest third of the stems cut to the ground each year." },
      {
        solve: {
          title: 'Renewal pruning count',
          prompt: 'A red twig dogwood has 24 stems. Renewal pruning removes the oldest third of the stems, cut to the ground. How many stems come out this year?',
          answer: 8,
          unit: 'stems',
          hints: [
            'A third of the stems is the total divided by 3.',
            '24 ÷ 3.',
          ],
          solution: '24 ÷ 3 = 8 stems. In three years every old stem has been replaced, and the shrub never gets bare and leggy.',
          after: 'Doing it a third at a time keeps the shrub full while it renews.',
        },
      },
      {
        note: {
          prompt: 'Think of a tree or shrub you pass often. Which mistake from the board might it have, and what is the fix?',
          example: 'A maple at school has mulch piled up its trunk. I would pull it back and rake it into a donut.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next time we leave the classroom and go to work, starting with a lawn-care client and an estimate you could really send." },
    ],
    recap: [
      'Plant with the root flare at ground level, mulch 2 to 3 inches and pulled back from the trunk, and remove plastic, wire and circling roots.',
      'A new tree needs about 10 gallons per inch of trunk width each week as a starting rule; adjust for rain, heat and soil.',
      'Never top a tree, and take off no more than 25% of the live crown in one year; make the final cut just outside the collar.',
      'Prune spring bloomers after they flower, and renew multi-stem shrubs by cutting the oldest third to the ground.',
    ],
    words: [
      { term: 'root flare', means: 'The widening where the trunk meets the roots, which must stay above the soil' },
      { term: 'mulch volcano', means: 'Mulch piled high against a trunk, which holds moisture on the bark' },
      { term: 'topping', means: 'Cutting main branches to stubs, which harms the tree' },
      { term: 'three cut method', means: 'An undercut, a top cut and a final cut that removes a heavy limb cleanly' },
      { term: 'renewal pruning', means: 'Cutting the oldest third of a shrub\'s stems to the ground each year' },
    ],
    homework: {
      deed: 'Audit three trees or shrubs for planting and pruning mistakes',
      how: "1. Pick three trees or shrubs you can safely look at from the ground, in your yard, a park or along a street. Stay away from any power line.\n2. Photograph each one, including the base of the trunk.\n3. Use the mistakes list to check for buried flares, mulch volcanoes, left-on ties and bad cuts.\n4. Write a short note for each: what you see, and the fix you would make.",
      link: 'https://www.arborday.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hort302-8',
    title: 'Water volumes, run times and break-even',
    minutes: 13,
    goals: [
      'Turn inches of water on a lawn into gallons and a water bill',
      'Split a watering into cycles when the ground cannot take it at once',
      'Work out how many jobs it takes to cover fixed costs',
    ],
    steps: [
      {
        say: "Last unit you timed a zone. Now we ask how much water that really is, and what it costs. A water bill is where a client first notices a landscape.",
        board: {
          title: 'HORT 302 · Lesson 8: Water and money',
          lines: [
            'Gallons from inches and square feet',
            'Cycle and soak on slopes and clay',
            'Controllers: weekly totals, not daily minutes',
            'Break-even: how many jobs pay the fixed costs',
          ],
        },
      },
      {
        say: "There is one number to remember, and it comes from a cubic foot of water.",
        board: {
          title: 'The number to remember',
          lines: [
            '1 inch of water on 1 sq ft = 0.623 gallons',
            '1 inch on 1,000 sq ft = about 623 gallons',
            'Gallons = sq ft × inches × 0.623',
            'Bills use 1,000 gallons or CCF (1 CCF = 748 gallons)',
          ],
        },
      },
      { say: "Here is why. A cubic foot of water is 7.48 gallons, and an inch is a twelfth of a foot. So 7.48 ÷ 12 is 0.623 gallons on each square foot." },
      { say: "Worked case. A 4,000 sq ft lawn gets 1 inch a week: 4,000 × 0.623 is 2,492 gallons. At $5 per 1,000 gallons, that is about $12.46 a week." },
      {
        solve: {
          title: 'Gallons for a lawn',
          prompt: 'A lawn is 3,000 sq ft. You apply 1 inch of water. Using 0.623 gallons per sq ft per inch, how many gallons is that?',
          answer: 1869,
          tolerance: 5,
          unit: 'gallons',
          hints: [
            'Gallons = sq ft × inches × 0.623.',
            '3,000 × 1 × 0.623.',
          ],
          solution: '3,000 sq ft × 1 inch × 0.623 = 1,869 gallons. At $5 per 1,000 gallons, that is about $9.35.',
          after: 'Run it for a week or a season and the numbers get serious fast.',
        },
      },
      {
        say: "Now two zones. A has spray heads at 1.5 in/hr, B has rotors at 0.5 in/hr. Each has its own valve and needs its own run time.",
        board: {
          title: 'Two zones, one lawn',
          lines: [
            'Zone A: spray heads, 1.5 in/hr',
            'Zone B: rotors, 0.5 in/hr',
            'Minutes = inches wanted ÷ rate × 60',
            'For 0.5 inch: A runs 20 minutes, B runs 60',
          ],
        },
      },
      { say: "Never judge a zone by its minutes. Twenty minutes on A and twenty on B are very different amounts of water." },
      {
        check: {
          ask: 'Zone B puts out 0.5 in/hr. How long should it run to apply 0.5 inch?',
          replies: ['30 minutes', '60 minutes', '15 minutes'],
          right: 1,
          why: '0.5 ÷ 0.5 = 1 hour, or 60 minutes. Thirty minutes would apply only a quarter inch.',
        },
      },
      {
        say: "Some ground cannot take water that fast. Clay and slopes puddle and run off. The fix is the same water, applied in pieces.",
        board: {
          title: 'Cycle and soak',
          lines: [
            'Clay and slopes take water slowly: puddles, then runoff',
            'Split one run into two or three short cycles',
            'Wait 30 to 60 minutes between cycles',
            'The total is the same, but the soil takes more of it',
            'Runoff in the gutter is money you paid for',
          ],
        },
      },
      { say: "For example, a sloped zone needs 21 minutes but runs off after 8. Run it as three cycles of 7 minutes with an hour between, and the water soaks in." },
      {
        check: {
          ask: 'A slope runs off after 6 minutes, and it needs 18 minutes of water. What is the best plan?',
          replies: ['Run 18 minutes straight', 'Three cycles of 6 minutes, with a wait between', 'Cut the water in half'],
          right: 1,
          why: 'Three 6-minute cycles apply the full 18 minutes, but each stops before runoff starts. Running it straight wastes water, and halving it starves the lawn.',
        },
      },
      {
        lab: {
          title: 'Reading a controller',
          at: 2,
          intro: 'Come to the mist bed. Finn has an irrigation controller on the bench, with last month\'s schedule on the screen, and wants a second opinion.',
          steps: [
            { do: 'Read the schedule for zone 3', see: 'Zone 3 has spray heads at 1.0 in/hr. It runs 30 minutes every day, seven days a week. Finn says it came this way from the installer.' },
            { do: 'Work out the weekly water', ask: 'How many inches does zone 3 apply in a week?', replies: ['3.5 inches', '0.5 inches', '7 inches'], right: 0, why: '30 minutes at 1.0 in/hr is 0.5 inch a day. Seven days is 3.5 inches a week, more than three times the inch a lawn usually needs.' },
            { do: 'Look at the lawn in zone 3', see: 'The turf is soft and pale, with mushrooms along the edges and moss on the walk. Finn says this is what overwatering looks like.' },
            { do: 'Choose the fix', ask: 'What should you change?', replies: ['3 days a week, 20 minutes each', 'Every day for 5 minutes', 'Nothing; the installer set it'], right: 0, why: '20 minutes at 1.0 in/hr is a third of an inch. Three days gives about an inch a week, deep and less often, which grows deeper roots.' },
            { do: 'Check the rain sensor on the roof of the bench', see: 'The sensor cap is missing, so rain would not shut the system off. Finn writes a repair note and tapes it to the controller.' },
          ],
          record: 'In your own words: why is the weekly total the number to check, not the minutes on one day?',
          after: 'A controller does what it is told. Checking the weekly total is how a pro catches a bad schedule.',
        },
      },
      { say: "Water saved is money kept, for the client and for you." },
      { say: "Now the business side. Fixed costs are what you pay each month if you never mow a lawn: the truck payment, insurance, phone and software." },
      { say: "Each job leaves money after its labor, fuel and supplies. Call that the contribution. Break-even is fixed costs divided by it." },
      {
        solve: {
          title: 'Break-even jobs',
          prompt: 'Your mowing business has fixed costs of $1,800 a month for the truck, insurance and phone. Each job leaves $45 after labor, fuel and supplies. How many jobs a month to break even?',
          answer: 40,
          unit: 'jobs',
          hints: [
            'Break-even jobs = fixed costs ÷ money left per job.',
            '$1,800 ÷ $45.',
          ],
          solution: '$1,800 ÷ $45 = 40 jobs. At 40 jobs the business covers its fixed costs. Job 41 is where profit begins.',
          after: 'Ten lawns a week for four weeks is forty. That is a business with no profit yet.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence a client could understand that explains why watering less often can be better for a lawn.',
          example: 'Deep, less frequent watering sends roots down looking for it, so the grass can handle a dry week.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That is unit two. Next we go on the job, starting with a client, a walk around a lawn, and an estimate you could really send." },
    ],
    recap: [
      'Gallons = square feet × inches × 0.623, so 1 inch on 1,000 sq ft is about 623 gallons; bills are in 1,000 gallons or CCF (748 gallons).',
      'On slopes and clay, split a run into short cycles with a wait between, so the same water soaks in and does not run off.',
      'Check a controller by its weekly total in inches, not by the minutes shown for one day.',
      'Break-even jobs = fixed monthly costs ÷ the money one job leaves after direct costs.',
    ],
    words: [
      { term: 'cycle and soak', means: 'Splitting one watering into short cycles with waits so water soaks in and does not run off' },
      { term: 'CCF', means: 'One hundred cubic feet of water, which is 748 gallons' },
      { term: 'fixed cost', means: 'A cost paid every month whether or not any job is done' },
      { term: 'break-even', means: 'The number of jobs at which income just covers fixed costs' },
    ],
    homework: {
      deed: 'Find a water rate and price an inch of water on a lawn',
      how: "1. Find a water rate sheet for your city or water company online, or read the rate on a bill if you pay one. Note the price per 1,000 gallons or per CCF.\n2. Measure or estimate a lawn's square footage.\n3. Work out gallons for 1 inch of water, then the cost for one inch and for a 12-week season at 1 inch a week.\n4. Write the three numbers on one page.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hort302-9',
    title: 'The lawn-care client: walk-through and estimate',
    minutes: 14,
    goals: [
      'Walk a property with a client and note what changes the price',
      'Price a weekly mowing visit from time, cost and margin',
      'Write the estimate email that a client can say yes to',
    ],
    steps: [
      {
        say: "Unit three is the job itself. Today you have a new client, Ms. Rivera. She wants her lawn mowed every week and asks what it costs.",
        board: {
          title: 'HORT 302 · Lesson 9: The lawn-care client',
          lines: [
            'The walk-through: ask before you quote',
            'Measuring a lawn from a map',
            'The estimate: time, cost and margin',
            'The email that wins the job',
          ],
        },
      },
      { say: "Never quote from the curb. Walk the property with the client. Ask what the lawn is for, who plays on it, and what bothers her most." },
      {
        say: "On the walk, you are looking for what costs time or hurts someone. Write each one down before you name a price.",
        board: {
          title: 'On the walk-through',
          lines: [
            'Gates, dogs, steep slopes, low branches',
            'Sprinkler heads and edging a mower can hit',
            'What she wants done, and how often',
            'Hazards: holes, rocks, wasp nests, wires',
            'Photos, with the client\'s OK',
          ],
        },
      },
      { say: "Then measure. Use a measuring wheel, or a free map tool like Google Earth or the county parcel map. Trace the lawn only, not the house or beds." },
      { say: "Say the lawn comes out at 6,200 square feet. With trimming and blowing, a crew of two with a 21-inch walk-behind mower does it in about 45 minutes." },
      {
        say: "Here is one visit priced the way a business does it: labor, fuel and wear, then a margin on the price.",
        board: {
          title: 'Pricing one visit',
          lines: [
            'Labor: 2 workers × 0.75 hr × $24 loaded = $36',
            'Fuel and equipment wear: $6',
            'Cost per visit: $42',
            'Price at 30% margin: 42 ÷ 0.70 = $60',
            'Check: (60 − 42) ÷ 60 = 30%',
          ],
        },
      },
      { say: "Loaded rate means the wage plus the employer's payroll taxes and insurance. It is what an hour truly costs you, not what the worker takes home." },
      {
        check: {
          ask: 'A visit costs you $50. You want a 20% margin on the price. What do you quote?',
          replies: ['$60.00', '$62.50', '$70.00'],
          right: 1,
          why: 'Price = cost ÷ (1 − margin) = 50 ÷ 0.80 = $62.50. Charging $60 is a 20% markup, which is only a 16.7% margin.',
        },
      },
      { say: "Do not forget drive time. The half hour in the truck is a cost too. Pros build it into the price, or group clients on the same street." },
      {
        solve: {
          title: 'Quote a second client',
          prompt: 'A crew of two spends 1 hour on site. The loaded rate is $24 per worker hour. Fuel and equipment cost $8 a visit. You want a 20% margin on the price. What is the price?',
          answer: 70,
          unit: 'dollars',
          hints: [
            'Labor: 2 workers × 1 hour × $24. Then add the $8.',
            'Cost = $48 + $8 = $56. Price = cost ÷ (1 − 0.20).',
          ],
          solution: 'Labor is 2 × 1 × 24 = $48. Cost = 48 + 8 = $56. Price = 56 ÷ 0.80 = $70.',
          after: 'If it takes longer than you planned, the loss is yours. Time the first few visits.',
        },
      },
      {
        say: "Safety sits next to price, because an injury costs more than any margin. These rules apply to every lawn.",
        board: {
          title: 'Safety on every lawn',
          lines: [
            'Eye and hearing protection, long pants, closed boots',
            'Walk the lawn first: pick up sticks, rocks, toys',
            'Walk-behind mower: across a slope. Riding: up and down',
            'Never fuel a hot engine',
            'Stop the blade before you clear the deck',
          ],
        },
      },
      { say: "A mower can throw a stone like a bullet. Clear the lawn first, and shut off the engine and wait for the blade to stop before you unclog the deck." },
      { say: "Next is what you promise in writing. A scope of work says what is included, how often, the price and how you are paid. Vague is how arguments start." },
      {
        say: "A good estimate fits on one page, and it is as clear about what is left out as what is in.",
        board: {
          title: 'A good estimate says',
          lines: [
            'Services: mow, trim edges, blow hard surfaces',
            'Frequency: weekly, April to October',
            'Price per visit, and how and when to pay',
            'Not included: leaf cleanup, fertilizing, repairs',
            'Your name, contact and insurance details',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in a written lawn-care estimate?',
          replies: ['A promise that the lawn will look perfect', 'What is included, how often, the price and what is not included', 'Only your hourly rate'],
          right: 1,
          why: 'The client needs to know what she gets and what it costs. Naming what is not included stops an argument later. A promise of perfect cannot be kept.',
        },
      },
      {
        code: {
          title: 'The estimate email',
          kind: 'write',
          prompt: 'Write the email to Ms. Rivera: weekly mowing, trimming and blowing for $60 a visit, April through October, with leaf cleanup not included. Ask her to reply to confirm and say how she will pay.',
          starter: 'Hi, here is the price.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'States the $60 price', uses: '\\$60' },
            { name: 'Says it is weekly', uses: 'weekly|every week', flags: 'i' },
            { name: 'Mentions trimming', uses: 'trim', flags: 'i' },
            { name: 'Says what is not included (leaf cleanup)', uses: 'leaf', flags: 'i' },
            { name: 'Asks her to reply or confirm', uses: 'reply|confirm', flags: 'i' },
            { name: 'Says how she will pay', uses: 'pay', flags: 'i' },
          ],
          hints: [
            'Open by thanking her for the walk-through. Then list what you will do and how often, in a sentence or two.',
            'Give the price, say what is not included, and end by asking her to reply to confirm and to tell you how she would like to pay.',
          ],
          solution: 'Dear Ms. Rivera,\n\nThank you for walking the property with me today. I can mow, trim the edges and blow the walks and driveway every week from April through October for $60 a visit. Fall leaf cleanup is not included, but I am glad to quote it separately.\n\nPlease reply to confirm that you would like to go ahead, and tell me whether you would rather pay by check or online after each visit. I can start next Tuesday.\n\nBest regards,\nSam Lee',
          review: 'Is it clear, short and polite? Does it state the services, the frequency, the price, what is left out and how to say yes? Is there any promise that cannot be kept?',
          after: 'A client can say yes to that email in one reply. That is the goal.',
        },
      },
      {
        explain: {
          ask: 'Explain to a client why you walked the property before giving her a price.',
          look: ['gate', 'slope', 'time', 'price', 'accurate'],
          model: 'The walk shows what changes the time: slopes, gates, dogs, edging. Time sets the cost, so walking first lets me give an accurate price I can keep.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next we handle the question every client asks: can you just spray the weeds? That is a lesson on labels, rules and safe choices." },
    ],
    recap: [
      'Walk the property first and measure from a map; slopes, gates, dogs and edging change the time, and time sets the cost.',
      'Price = cost ÷ (1 − margin), where cost includes loaded labor, fuel, wear and drive time.',
      'Clear lawn debris, wear eye and hearing protection, cross slopes with a walk-behind mower and stop the blade before clearing it.',
      'A good estimate states the services, how often, the price, how to pay and what is not included.',
    ],
    words: [
      { term: 'walk-through', means: 'Walking a property with the client before you quote a price' },
      { term: 'scope of work', means: 'A written list of what a job includes, how often and for how much' },
      { term: 'loaded rate', means: 'A worker\'s hourly wage plus the employer\'s taxes and insurance' },
      { term: 'margin', means: 'The part of the price that is profit' },
      { term: 'estimate', means: 'A written price for a job, before the work is done' },
    ],
    homework: {
      deed: 'Measure a real lawn and write a one-page estimate email for it',
      how: "1. Pick a lawn you may look at, such as a relative's or the school's, and measure it from a map tool such as Google Earth or your county parcel map.\n2. Guess the crew time: start from your own mowing speed and adjust. Use a $24 loaded rate for each worker and add fuel and wear.\n3. Work out the price at a 30% margin.\n4. Write the estimate email with services, frequency, price, how to pay and what is not included. Show it to the owner, but only send it if they ask.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hort302-10',
    title: 'Labels, rules and the IPM habit',
    minutes: 14,
    goals: [
      'Choose a plan for a weed problem with the IPM steps',
      'Read a product label and a safety data sheet for what matters',
      'Work out how much concentrate to mix for a spot treatment',
    ],
    steps: [
      {
        say: "Your client Mr. Brooks has dandelions, a toddler and a dog. He says, just spray it. A pro slows down first, and today you learn how.",
        board: {
          title: 'HORT 302 · Lesson 10: Labels, rules and IPM',
          lines: [
            'The client who wants every weed gone',
            'Integrated pest management in four steps',
            'The label is the law, and the safety data sheet',
            'Fertilizer rules: check your state',
          ],
        },
      },
      {
        say: "The habit is called IPM, integrated pest management. It puts spraying last, and it keeps the client's yard from becoming a chemical habit.",
        board: {
          title: 'IPM in four steps',
          lines: [
            'Identify the weed or pest. Do not guess',
            'Set a threshold: how much is too much?',
            'Fix the cause first: mowing height, seed, feeding',
            'Treat the least toxic way that works, in spots only',
          ],
        },
      },
      { say: "Dandelions thrive in thin turf. Mow tall, overseed in fall and feed on time, and the grass crowds them out. Pull a few by hand, root and all." },
      { say: "If you do treat, match the product to the weed. A broadleaf herbicide kills dandelions and clover, spares grass, and does nothing to crabgrass." },
      {
        check: {
          ask: 'A selective broadleaf herbicide is sprayed on a lawn with dandelions and crabgrass. What happens?',
          replies: ['It kills the dandelions and leaves the crabgrass', 'It kills both', 'It kills the lawn grass too'],
          right: 0,
          why: 'Selective means it hits one group of plants. Crabgrass is a grass, so a broadleaf herbicide does nothing to it. That is why you identify the weed first.',
        },
      },
      { say: "Now the rule above all rules. Every pesticide label says that using the product in a way the label does not allow is a violation of federal law." },
      {
        say: "Read the label before you buy, and again before you mix. These are the parts that matter most.",
        board: {
          title: 'Reading a label',
          lines: [
            'Signal word: Caution, Warning or Danger (Danger is most toxic)',
            'Directions: rate, mixing, when and where to apply',
            'PPE: the gloves, eyewear and clothing it requires',
            'Keep-off time for people and pets: read what it says',
            'Storage, disposal and an emergency number',
          ],
        },
      },
      { say: "Wind matters. Drift carries spray onto a neighbor's garden or a pond. If the label bans spraying above 10 mph and the wind is higher, you wait." },
      { say: "Every hazardous chemical a company uses needs a safety data sheet, or SDS, with sixteen sections: hazards, first aid, spills, gear. Keep them handy." },
      {
        check: {
          ask: 'The label says do not apply when wind exceeds 10 mph. The wind is 15 mph and the client is waiting. What do you do?',
          replies: ['Spray low and fast', 'Reschedule for a calmer day', 'Mix it stronger'],
          right: 1,
          why: 'The label is the law, and drift hurts neighbors and waterways. A calm day costs you a trip. A violation costs far more.',
        },
      },
      { say: "Who may spray? In the U.S., many states license anyone who sprays for hire, and restricted-use products need a certified applicator. Check your state." },
      { say: "Fertilizer has rules too. Some places limit phosphorus without a soil test, or ban spreading on frozen ground. Check what applies where you work." },
      { say: "And sweep up. Granules left on a driveway wash into the storm drain and carry nutrients to streams. Sweep them back onto the lawn." },
      {
        say: "Now the math. A label gives a rate per 1,000 square feet, and you convert it to the area you are treating. Here is a made-up label for practice.",
        board: {
          title: 'Mixing from a label (practice)',
          lines: [
            'Label: 3 fl oz per gallon of water covers 1,000 sq ft',
            'Spots to treat: 2,500 sq ft = 2.5 thousands',
            'Water: 2.5 gal · concentrate: 2.5 × 3 = 7.5 fl oz',
            'Measure with a marked cup. Never guess by eye',
            'Mix only what you will use today',
          ],
        },
      },
      {
        solve: {
          title: 'Spot treatment mix',
          prompt: 'A made-up label says to mix 2 fl oz of concentrate per gallon of water, and one gallon covers 1,000 sq ft. You spot-treat 4,500 sq ft. How many fl oz of concentrate in all?',
          answer: 9,
          unit: 'fl oz',
          hints: [
            'Count the thousands: 4,500 sq ft is 4.5 thousands, so 4.5 gallons of mix.',
            'Each gallon takes 2 fl oz, so multiply 4.5 by 2.',
          ],
          solution: '4,500 sq ft is 4.5 thousands, so 4.5 gallons. 4.5 × 2 fl oz = 9 fl oz of concentrate, mixed into 4.5 gallons of water.',
          after: 'Too strong does not work better. It burns the lawn and breaks the law.',
        },
      },
      {
        lab: {
          title: 'A label and a data sheet',
          at: 0,
          intro: 'Come to the demonstration table. Marisol made a practice label and a mock data sheet for a made-up weed product. Read them like an applicator.',
          steps: [
            { do: 'Read the signal word at the top of the label', see: 'It says CAUTION in a box. Marisol says that is the lowest of the three signal words, and it still requires the gloves and eye protection listed below.' },
            { do: 'Find the mixing rate', ask: 'The label says 2 fl oz per gallon. How much concentrate for 3 gallons of mix?', replies: ['6 fl oz', '2 fl oz', '3 fl oz'], right: 0, why: 'Each gallon takes 2 fl oz, so three gallons take 3 × 2 = 6 fl oz.' },
            { do: 'Find the first aid section on the mock SDS', see: 'Section 4 gives first aid: rinse eyes with water, wash skin with soap and water, and call Poison Control in the U.S. at 1-800-222-1222.' },
            { do: 'Check the label\'s keep-off line', ask: 'The label says keep people and pets off until the spray is dry. A toddler is on the lawn. What do you tell Mr. Brooks?', replies: ['Keep them off until it is dry, as the label says', 'It is safe right away', 'Keep them off for a month'], right: 0, why: 'You follow the label\'s own words, not a guess either way. If a client is still worried, offer a non-chemical option such as hand weeding.' },
          ],
          record: 'In your own words: what are the first three things you check on a label before mixing anything?',
          after: 'Label, data sheet, wind, rate. Do those four every time and you are working like a licensed applicator.',
        },
      },
      {
        note: {
          prompt: 'Mr. Brooks says, just spray it. Write two sentences you would say to him about what you will do first.',
          example: 'Let me see which weeds you have and how thin the lawn is. Often the best fix is taller mowing and seed, and a small spot spray only if needed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next we leave the lawn for the trees. Trees are where a small mistake can hurt people, so you will learn what to do and what to hand off." },
    ],
    recap: [
      'IPM: identify, set a threshold, fix the cause first, then treat the least toxic way that works and only the spots that need it.',
      'The label is the law. Check the signal word, the rate, the personal protective equipment, the keep-off time and the wind limit before you mix.',
      'The safety data sheet has hazards, first aid and spill steps; in the U.S., call Poison Control at 1-800-222-1222 in an emergency.',
      'Rate per 1,000 sq ft × the number of thousands treated gives the concentrate; check your state for licenses and fertilizer rules.',
    ],
    words: [
      { term: 'IPM', means: 'Integrated pest management: identify, set a threshold, fix causes, then treat gently' },
      { term: 'selective herbicide', means: 'A weed killer that harms one group of plants and not the grass' },
      { term: 'signal word', means: 'Caution, Warning or Danger on a label, showing how toxic the product is' },
      { term: 'SDS', means: 'Safety data sheet: a sixteen-section sheet on a chemical\'s hazards and first aid' },
      { term: 'drift', means: 'Spray carried by wind onto places it was never meant to reach' },
    ],
    homework: {
      deed: 'Summarize a real lawn product label on one page, without using it',
      how: "1. Find a label for a lawn weed killer or fertilizer, on a store shelf or on the maker's website. Do not buy it or use it.\n2. Write down the signal word, the active ingredient, the rate per 1,000 sq ft, the protective gear, the keep-off time and any wind or weather limit.\n3. Work out how much product a 3,000 sq ft lawn would need.\n4. Add one line on what you would try first, before spraying.",
      link: 'https://www.epa.gov/pesticides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hort302-11',
    title: 'Trees on the job: inventory, hazards, handoff',
    minutes: 14,
    goals: [
      'Fill in a tree inventory row, including DBH from a tape',
      'Spot the warning signs in a tree and judge the risk by what is under it',
      'Say which tree jobs you do and which go to a certified arborist',
    ],
    steps: [
      {
        say: "Your crew chief hands you a clipboard. Thirty trees in Riverside Park need an inventory before the budget meeting. Let's do it properly.",
        board: {
          title: 'HORT 302 · Lesson 11: Trees on the job',
          lines: [
            'A park needs a tree inventory',
            'What to measure and write down',
            'Warning signs, and the target under them',
            'What you do, and what needs an arborist',
          ],
        },
      },
      {
        say: "Each tree gets one row in a spreadsheet or a free app. These are the columns a manager will expect.",
        board: {
          title: 'Tree inventory columns',
          lines: [
            'ID number and location (a map pin or a landmark)',
            'Species, and DBH: trunk width at 4.5 ft above ground',
            'Condition: good, fair, poor or dead',
            'Defects seen, and what is under the tree',
            'Action and priority: none, prune, watch, call arborist',
          ],
        },
      },
      { say: "DBH means diameter at breast height. Measure 4.5 feet above the ground, on the uphill side. A diameter tape reads it directly." },
      { say: "With a plain tape, wrap it around the trunk to get the circumference, and divide by 3.14 to get the diameter." },
      {
        solve: {
          title: 'DBH from a tape',
          prompt: 'A tape wrapped around a maple at 4.5 ft reads 47 inches. Using diameter = circumference ÷ 3.14, what is the DBH in inches, to the nearest inch?',
          answer: 15,
          tolerance: 0.5,
          unit: 'inches',
          hints: [
            'The tape gives the distance around the trunk, which is the circumference.',
            'Divide 47 by 3.14.',
          ],
          solution: '47 ÷ 3.14 = 14.97, so the DBH is about 15 inches.',
          after: 'DBH is how foresters compare trees. It turns up in every inventory and every removal permit.',
        },
      },
      {
        say: "Now the eyes. These are the warning signs you walk around each tree looking for.",
        board: {
          title: 'Warning signs in a tree',
          lines: [
            'Dead or hanging branches, especially over a path',
            'Cracks or splits in the trunk or at a union',
            'A tight V union with bark squeezed inside',
            'Mushrooms at the base, or a hollow',
            'Leaning, with soil heaved up on one side',
          ],
        },
      },
      { say: "A defect is a warning. Whether it is an emergency depends on the target, which is what or who is under the tree." },
      {
        check: {
          ask: 'Two trees have the same split limb. One is over an empty field and one is over the school playground. Which gets fixed first?',
          replies: ['The one over the field', 'The one over the playground', 'Neither; both are fine'],
          right: 1,
          why: 'Risk is the defect plus what could be hit. The playground has people under it, so it comes first, and you keep children away until it is fixed.',
        },
      },
      { say: "Now your part. A landscape tech with a ground-level hand saw can do small jobs. Big, high or dangerous tree work belongs to a certified arborist." },
      {
        say: "Here is the line. Keep this list in your head, and say it to a client or a manager when they ask for more than you should do.",
        board: {
          title: 'Your job, or an arborist\'s?',
          lines: [
            'You: small branches you can reach from the ground',
            'You: hand pruners, loppers or a hand saw only',
            'Arborist: climbing, chainsaws, big limbs, removals',
            'Arborist: anything near a power line',
            'Look for an ISA Certified Arborist with insurance',
          ],
        },
      },
      { say: "Power lines come first. Treat every line as live. Stay at least 10 feet away, and call the utility if a branch touches a line." },
      {
        check: {
          ask: 'A branch you want to cut is 4 feet from a power line. Who should do it?',
          replies: ['You, from a ladder, carefully', 'A qualified line-clearance tree worker, arranged with the utility', 'Anyone, if the power is switched off'],
          right: 1,
          why: 'Work near lines is for qualified line-clearance workers. Never assume a line is dead, and never use a ladder or a metal pole near one.',
        },
      },
      { say: "Standards back this up. In the U.S., the ANSI A300 standards say how to prune properly, and ANSI Z133 is the safety standard for tree work." },
      { say: "Write for the person who reads your sheet. One clear row tells a manager what to do, without a second site visit." },
      {
        lab: {
          title: 'Unions, defects and a decision',
          at: 1,
          intro: 'Come to the grafting bench. Marisol mounted two trunk sections side by side and made inventory cards for a pretend park.',
          steps: [
            { do: 'Look at the first union', see: 'Two stems meet in a tight V. Inside the V a dark line of bark is squeezed between them, and no wood joins the stems. This is included bark.' },
            { do: 'Compare the second union', ask: 'The second union is a wide U with a raised ridge of bark. Which union is stronger?', replies: ['The wide U with the ridge', 'The tight V with included bark', 'They are the same'], right: 0, why: 'Included bark is a weak point because the stems never grow wood together. A wide union with a bark ridge is well attached.' },
            { do: 'Read the card for tree 7', see: 'Tree 7: honey locust, 11 in DBH, fair. A long crack runs along a limb that hangs over the picnic table, about 20 feet up.' },
            { do: 'Pick the action for tree 7', ask: 'What do you write in the action column?', replies: ['Call an arborist and keep people from the table', 'Prune it yourself with loppers', 'Nothing; the tree is fair'], right: 0, why: 'The limb is high, large and over people, which is arborist work. Mark the spot and keep people out from under it until it is done.' },
          ],
          record: 'In your own words: what makes a defect an emergency, and not only a note?',
          after: 'A clear card, a clear action and the right hand-off. That is what a manager wants from you.',
        },
      },
      {
        note: {
          prompt: 'Write one inventory row for a tree you know, using all the columns. Say what is under it.',
          example: 'Tree 1, oak by the gym door. DBH about 20 in. Fair. Dead twig tips, nothing else. Over the entrance. Watch.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next, a bigger client: a neighborhood association that wants a plan for the whole season, with a budget the board can vote on." },
    ],
    recap: [
      'An inventory row holds an ID, species, DBH, condition, defects, what is under the tree, and an action with a priority.',
      'DBH is the diameter 4.5 ft above ground; with a plain tape, circumference ÷ 3.14 gives it.',
      'Risk is the defect plus the target: the same crack over a playground is urgent, and over an empty field is not.',
      'Hand-tool work from the ground is yours; climbing, chainsaws, big limbs and anything near power lines go to a certified arborist.',
    ],
    words: [
      { term: 'DBH', means: 'Diameter at breast height: trunk width measured 4.5 feet above the ground' },
      { term: 'tree inventory', means: 'A list with one row for each tree: its species, size, condition and action' },
      { term: 'included bark', means: 'Bark squeezed between two stems in a tight V, making a weak union' },
      { term: 'target', means: 'The people or property that a failing tree could hit' },
      { term: 'ISA Certified Arborist', means: 'A tree professional certified by the International Society of Arboriculture' },
    ],
    homework: {
      deed: 'Make a five-tree inventory from the ground, with no climbing',
      how: "1. Pick five trees you may look at from the ground: your yard, a park or a school. Stay away from power lines and off private land unless you have permission.\n2. Wrap string around each trunk at 4.5 ft, measure it with a ruler or tape, and divide by 3.14 for DBH.\n3. Name each tree with a field guide from the library or a free app such as Seek by iNaturalist.\n4. Make a table of ID, species, DBH, condition, defects, what is under it and an action.",
      link: 'https://www.inaturalist.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hort302-12',
    title: 'A season plan and budget for a property',
    minutes: 14,
    goals: [
      'Run a spring irrigation start-up and write down what you find',
      'Lay out a season plan by month for a property',
      'Build a budget with a contingency and present it in a page',
    ],
    steps: [
      {
        say: "The Maple Ridge neighborhood board wants a one-page plan for the season and a number they can vote on. They are volunteers who read quickly.",
        board: {
          title: 'HORT 302 · Lesson 12: A season plan',
          lines: [
            'The client: a small neighborhood association',
            'Start-up and audit of the irrigation system',
            'The season by month',
            'The budget and the one-page summary',
          ],
        },
      },
      {
        say: "Begin with water, because a broken system wastes money all summer. This is the spring start-up routine.",
        board: {
          title: 'Spring irrigation start-up',
          lines: [
            'Check the backflow preventer; many places test it yearly',
            'Open the main valve slowly, not all at once',
            'Run each zone and walk it, looking for trouble',
            'Fix heads, set the controller, add a rain sensor',
            'Write down what you found and what you did',
          ],
        },
      },
      { say: "Walk each zone while it runs. Look for geysers from broken heads, heads sunk below the grass, heads blocked by shrubs, and dry or soggy spots." },
      { say: "Write it down by zone, so the next visit starts with a list. Zone 4, head 3 broken, replace. Zone 6, head blocked by hedge, raise it." },
      {
        check: {
          ask: 'During a start-up run, a head in zone 5 shoots a tall jet of water straight up. What is it?',
          replies: ['A broken or missing head or nozzle, to repair', 'Normal pressure', 'A sign of drought'],
          right: 0,
          why: 'A tall jet means the nozzle is gone or the head is broken, and it wastes water and floods the spot. Replace the head and note it in your audit.',
        },
      },
      { say: "Controllers have a percent setting. The base schedule is peak summer, 100 percent. In spring and fall you turn it down, and in a heat wave up." },
      {
        solve: {
          title: 'Seasonal adjustment',
          prompt: 'Zone 2 has a base time of 25 minutes at 100% in midsummer. In April the controller is set to 60%. How many minutes does zone 2 run?',
          answer: 15,
          unit: 'minutes',
          hints: [
            'Sixty percent is 0.60 as a decimal.',
            '25 × 0.60.',
          ],
          solution: '25 minutes × 0.60 = 15 minutes. The percent setting scales every zone at once, so you do not reprogram each one.',
          after: 'One setting changes the whole system. That is why pros use it.',
        },
      },
      {
        say: "Now the calendar. A season plan is a month-by-month list, written for the client's climate and grass.",
        board: {
          title: 'The season by month',
          lines: [
            'Mar–Apr: irrigation start-up, mulch, crabgrass preventer',
            'May–Aug: weekly mowing, spot weeding, water checks',
            'Sept: aerate and overseed cool-season lawns',
            'Oct–Nov: leaf cleanup, fall feeding, irrigation winterized',
            'Dec–Feb: dormant pruning, planning, equipment service',
          ],
        },
      },
      { say: "Dates shift with climate. A pro builds the calendar from local frost dates and the extension office's advice, not from a template." },
      {
        check: {
          ask: 'In a climate with hard freezes, what happens to the irrigation system in late fall?',
          replies: ['It is winterized: drained or blown out so pipes do not freeze and crack', 'It is left full to keep the pipes warm', 'It runs all winter on a low setting'],
          right: 0,
          why: 'Water left in pipes freezes, expands and splits them. Winterizing, usually with compressed air by a trained person, removes the water first.',
        },
      },
      { say: "Good plans save the client money twice: in the water they do not waste, and in the repairs they catch early." },
      { say: "Now the budget. A board votes on a total, but it trusts a plan that shows where each dollar goes, with a cushion for surprises." },
      {
        say: "These are the lines I put in every property budget. Each one is a count times a price, so the board can see how it was made.",
        board: {
          title: 'Budget lines',
          lines: [
            'Mowing: visits × price per visit',
            'Fertilizing and weed control: applications × price',
            'Irrigation start-up and winterizing: a set fee',
            'Materials: mulch, plants, repair parts',
            'Contingency: 10% for storm cleanup and surprises',
          ],
        },
      },
      {
        solve: {
          title: 'The yearly budget',
          prompt: 'Mowing is 30 visits at $180. Fertilizing is 4 applications at $350. Irrigation start-up and winterizing is $450. Add a 10% contingency on the total. What is the annual budget?',
          answer: 7975,
          unit: 'dollars',
          hints: [
            'Mowing: 30 × 180. Fertilizing: 4 × 350. Then add the $450.',
            '5,400 + 1,400 + 450 = 7,250. Now add 10% of that.',
          ],
          solution: '30 × 180 = 5,400. 4 × 350 = 1,400. With 450, the total is 7,250. A 10% contingency adds 725, so the budget is $7,975.',
          after: 'Put it in a spreadsheet and the formulas do this for every line, every year.',
        },
      },
      { say: "Use Excel or Google Sheets for the table and let formulas add it up. Then write a few plain sentences on top, so the board can decide at a glance." },
      {
        lab: {
          title: 'Audit pictures from the field',
          at: 2,
          intro: 'Come to the mist bed. Finn drew a zone map of the pretend Maple Ridge system and set out pictures of what you might find on a start-up walk.',
          steps: [
            { do: 'Look at picture 1: a head tipped over, spraying the road', ask: 'What is the fix?', replies: ['Straighten and re-aim the head so water lands on turf', 'Turn the zone off', 'Add a second head beside it'], right: 0, why: 'A tilted head wastes water on pavement. Straighten it, re-aim it and check the spray pattern. Adding more heads makes it worse.' },
            { do: 'Look at picture 2: a head half hidden by a grown hedge', see: 'The spray hits the hedge leaves and never reaches the grass. The lawn behind it is brown in a fan shape.' },
            { do: 'Choose the fix for picture 2', ask: 'What is the best fix?', replies: ['Trim the hedge, or raise or move the head so spray clears it', 'Run the zone twice as long', 'Reseed the brown fan'], right: 0, why: 'The water cannot reach the turf. Clear the path first. Running longer waters the hedge, and reseeding fails for the same reason.' },
            { do: 'Look at picture 3: a soggy spot around one head', ask: 'What does a constant wet spot around one head usually mean?', replies: ['A leak, or a head or valve that is stuck on', 'The grass loves it there', 'Not enough water'], right: 0, why: 'Soil that stays wet when the zone is off means water is leaking from a broken line, head or valve. It needs repair before it floods or sinks.' },
            { do: 'Write the audit note on Finn\'s clipboard', see: 'Finn writes a row for each problem: zone, head number, problem, fix. The next visit begins with this list, not with memory.' },
          ],
          record: 'In your own words: why does a start-up audit save money over the season?',
          after: 'A page of rows like that is something a manager or a board can act on. That is a real work product.',
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences of the summary you would give the Maple Ridge board.',
          example: 'This plan keeps 1.5 acres healthy from March to November for about $7,975. It covers weekly mowing, four feedings and the irrigation system.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That is unit three. Next unit is yours: one real project, a landscape plan for a real space, built across four lessons." },
    ],
    recap: [
      'A start-up walk runs each zone, finds broken, blocked and leaking heads, and writes them down by zone.',
      'A controller percent setting scales every zone at once: base minutes × the percent as a decimal.',
      'A season plan is a month-by-month list built from local dates, and winterizing keeps pipes from freezing and splitting.',
      'A budget is counts × prices with a 10% contingency, in a spreadsheet, topped by a plain summary of what, how much and what could change.',
    ],
    words: [
      { term: 'start-up', means: 'The spring routine of turning on and checking an irrigation system' },
      { term: 'audit', means: 'A walk-through that finds and records what is wrong, zone by zone' },
      { term: 'winterize', means: 'Remove water from irrigation pipes so they do not freeze and crack' },
      { term: 'contingency', means: 'Money added to a budget to cover surprises' },
      { term: 'seasonal adjustment', means: 'A controller setting that scales all watering times by a percent' },
    ],
    homework: {
      deed: 'Write a one-page season plan and budget for a small property',
      how: "1. Pick a small property you know, such as your yard, a relative's or a school's grounds. Note its lawn area and any beds.\n2. List what it needs month by month, using the season board for your climate.\n3. Make a table in a spreadsheet: each service, how many times, a price you estimate, and the total. Add a 10% contingency.\n4. Write a four-sentence summary at the top: what, how much, and what could change the cost.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hort302-13',
    title: 'Project: plan it, survey the space and write the brief',
    minutes: 14,
    goals: [
      'Choose a small real space and a client, and say what each needs',
      'Survey the space: size, sun, soil, water and what is above or below ground',
      'Write a project brief with clear goals and a budget',
    ],
    steps: [
      {
        say: "Unit four is your project. For four lessons you will do what a landscape pro does for a paying client, for one real small space.",
        board: {
          title: 'HORT 302 · Lesson 13: Plan your project',
          lines: [
            'Your project: a plan and a year of care for one real space',
            'Choose a small space and a client (it can be you)',
            'Survey: measure, sun log, soil, water, wires',
            'The brief: goals, limits, budget',
          ],
        },
      },
      {
        say: "By the end you will have a plan you can show to anyone. Here are the four steps, one for each lesson.",
        board: {
          title: 'The project in four steps',
          lines: [
            '13 Plan it: pick the space, survey it, write the brief',
            '14 Do it: draw to scale, list the plants, cost it',
            '15 Check it: use a checklist, fix it, try one small piece',
            '16 Show it: care calendar, one-page sheet, résumé line',
          ],
        },
      },
      { say: "Pick the space. Small is good: a front bed, a strip by a fence, a patch of yard, a school or community spot, or even a balcony of containers." },
      { say: "If the space is not yours, get permission first. Pick a client too. It can be you, a parent or a neighbor, as long as they will answer your questions." },
      { say: "Ask three questions: what is this space for, what bothers you about it now, and how much work and money will you give it? Write the answers down." },
      {
        say: "Now the survey. It is what separates a plan from a wish, and these are the things I always check.",
        board: {
          title: 'The survey',
          lines: [
            'Measure the space and anything fixed in it',
            'Sun log: sun or shade at 9, 12, 3 and 6?',
            'Soil: feel, drainage after rain, a pH test',
            'Water: where is the nearest faucet?',
            'Underground and overhead: call 811, look up for wires',
          ],
        },
      },
      { say: "For the sun log, go out at several times on one clear day and note whether the space is in sun or shade. Count the hours of direct sun." },
      {
        solve: {
          title: 'Count the sun',
          prompt: 'A bed was in direct sun at the 9, 10, 11, 12 and 1 o\'clock readings and in shade at 2, 3, 4 and 5. Each sunny reading counts as one hour. How many hours of direct sun?',
          answer: 5,
          unit: 'hours',
          hints: [
            'Count only the readings in sun: 9, 10, 11, 12 and 1.',
            'Five readings, one hour each.',
          ],
          solution: 'Five sunny readings is 5 hours of direct sun. That is part sun, which is 3 to 6 hours.',
          after: 'This is the plant tag filter, found by looking and counting.',
        },
      },
      {
        check: {
          ask: 'The bed gets about 5 hours of direct sun. Which plant tag fits best?',
          replies: ['Full sun, 6 hours or more', 'Part sun, 3 to 6 hours', 'Deep shade'],
          right: 1,
          why: 'Five hours falls in the 3 to 6 hour range of part sun. A full-sun plant will stretch and bloom poorly, and a shade plant may scorch.',
        },
      },
      { say: "Squeeze a handful of moist soil. If it falls apart, it is sandy. A ball that crumbles when poked is loam. A slick ribbon means clay." },
      { say: "For real numbers, send a sample to your state's extension soil lab, or use a home pH kit. Take a few trowels of soil from the top 6 inches." },
      { say: "In the U.S., call 811 a few days before you dig, even for one shrub or a post. It is free. Shallow hand planting rules vary by state, so ask 811." },
      { say: "Last, take photos from the same spot. A before photo is the proof of what you did, and you will want it for your page in lesson sixteen." },
      {
        say: "Now write the brief. It is a short page the client could sign, and it protects you from goals that change quietly.",
        board: {
          title: 'The project brief',
          lines: [
            'The space and who it is for',
            'Three goals, each one you can check',
            'Limits: sun, soil, water, time to maintain',
            'A budget you will not pass',
            'What success looks like in one year',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal in a brief is clear enough to design for?',
          replies: ['Make it look pretty', 'Color from April to October with no more than an hour of care a week', 'Something low maintenance, maybe'],
          right: 1,
          why: 'It names months and a time limit, which you can check. Pretty and maybe cannot be measured, so nobody can say whether the plan worked.',
        },
      },
      {
        code: {
          title: 'The project brief',
          kind: 'write',
          prompt: 'Write your brief in one paragraph: the space and who it is for, three goals, the sun and the budget, and what success looks like in one year.',
          starter: 'I want a nice yard.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the goals', uses: 'goal', flags: 'i' },
            { name: 'Says how much sun it gets', uses: 'sun', flags: 'i' },
            { name: 'Gives the budget', uses: 'budget', flags: 'i' },
            { name: 'Uses at least one number', uses: '\\d' },
            { name: 'Says what success looks like in a year', uses: 'year', flags: 'i' },
          ],
          hints: [
            'Start with the space and its size, and who it is for. Then give your three goals in a sentence.',
            'Add the sun hours from your log, the budget in dollars, and one sentence on what success looks like in a year.',
          ],
          solution: 'This project is a front bed beside my porch, about 12 feet by 5 feet, for my family. Our goals are three: color from spring to fall, a neat look all year, and no more than one hour of care a week. The bed gets about 5 hours of direct sun, so it is part sun, and the soil is clay that drains slowly after rain. The faucet is 10 feet away. My budget is $150 in total, and I will not go over it. In one year, success is a full, tidy bed with something in bloom in at least three seasons, and a care calendar I can follow.',
          review: 'Does it name the space and the client? Are the goals checkable? Does it give the sun and the budget as numbers, and say what success looks like?',
          after: 'That paragraph is the standard you will check your plan against in lesson fifteen.',
        },
      },
      {
        explain: {
          ask: 'Explain why you survey a site and write a brief before choosing a single plant.',
          look: ['sun', 'soil', 'goal', 'budget', 'client'],
          model: 'The survey shows what the site can support, such as sun, soil and water, and the brief says what the client wants and can spend. Plants chosen first often fail or miss the goal.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next time you turn the survey into a drawing and a plant list. Do the homework carefully, because the plan stands on it." },
    ],
    recap: [
      'Choose a small real space and a client, ask what the space is for and what bothers them, and get permission if it is not yours.',
      'A survey records the size, hours of direct sun, soil, water source and what is above or below ground; in the U.S. call 811 before you dig.',
      'Direct sun hours set the plant category: full sun is 6 or more, part sun about 3 to 6, shade under 3.',
      'A brief names the space, three checkable goals, the limits, a budget and what success looks like in a year.',
    ],
    words: [
      { term: 'survey', means: 'A record of a site\'s size, sun, soil, water and fixed features' },
      { term: 'sun log', means: 'Notes on whether a space is in sun or shade at several times of day' },
      { term: 'brief', means: 'A short page stating a project\'s goals, limits and budget' },
      { term: '811', means: 'The U.S. number to call before digging, so buried utility lines get marked for free' },
    ],
    homework: {
      deed: 'Survey a real space and write your project brief',
      how: "1. Pick a small space you may work on and tell its owner what you are doing. Take a dated before photo from one spot.\n2. Measure it. Do a sun log with 4 or more readings on one clear day. Squeeze-test the soil, and see where the nearest faucet is. Check for wires overhead, and know that you will call 811 before any real digging.\n3. Ask the owner the three questions: what it is for, what bothers them, and how much work and money.\n4. Write your brief paragraph with three checkable goals, the sun and the budget.",
      link: 'https://www.call811.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hort302-14',
    title: 'Project: draw the plan and specify the plants',
    minutes: 14,
    goals: [
      'Draw your space to scale with beds, a path and a focal point',
      'Choose plants that fit your zone, sun and space, and avoid invasive ones',
      'Write the plant list and total the cost',
    ],
    steps: [
      {
        say: "This is the doing step. Your survey becomes a drawing, and your drawing becomes a list a nursery could fill.",
        board: {
          title: 'HORT 302 · Lesson 14: Draw and specify',
          lines: [
            'A base map of what is already there',
            'Beds, a path and a focal point',
            'Plants that fit, counted and priced',
            'The cost, in one table',
          ],
        },
      },
      {
        say: "Use graph paper. Draw what exists first, then design on top of it. Here is the order I work in.",
        board: {
          title: 'Drawing the plan',
          lines: [
            'Graph paper: let each square be 1 ft (or 2 ft)',
            'First draw what exists: house, fence, trees, faucet',
            'Then lay out the bed shape, a path and a focal point',
            'Draw each plant as a circle at its mature width',
            'Scale, north arrow, title and date',
          ],
        },
      },
      { say: "Keep a path at least 3 feet wide, so you can walk it with a wheelbarrow. Use gentle curves for an informal house, straight lines for a formal one." },
      { say: "Put tall plants at the back or middle and short ones in front. Place one plant or object where the eye should land, and repeat a few plants for unity." },
      {
        say: "Now the plants. Each one has to pass five tests, so check the tag against your survey for every plant.",
        board: {
          title: 'Choosing plants',
          lines: [
            'Zone: hardy to your USDA hardiness zone',
            'Sun: matches your sun log',
            'Mature size: fits without shearing',
            'Water: group plants with the same needs',
            'Check your state\'s invasive plant list',
          ],
        },
      },
      { say: "Your county extension office or a native plant society often has a free list of plants that do well locally. Start there, then see what is stocked." },
      { say: "A few popular garden plants are on state invasive lists, because they escape into wild land. Look up your state's list before you buy anything." },
      {
        check: {
          ask: 'You love a shrub, but your state lists it as invasive. What do you do?',
          replies: ['Plant it; the nursery sells it', 'Choose a native or non-invasive substitute', 'Plant it far from the house'],
          right: 1,
          why: 'Invasive plants spread by seed or runners into wild land, no matter where you plant them. A native or non-invasive plant with a similar look does the same job.',
        },
      },
      {
        say: "Write the plant list as a table. A client or a nursery reads it, so make every row complete.",
        board: {
          title: 'The plant list',
          lines: [
            'Name: common and botanical',
            'Zone, sun, mature width and height',
            'How many, and the price each',
            'Where you priced it, and on what date',
          ],
        },
      },
      {
        check: {
          ask: 'A bed is 4 ft deep against a wall, with a path on the other side. Where do the tall plants go?',
          replies: ['At the back, against the wall', 'At the front edge, by the path', 'In a row along the path'],
          right: 0,
          why: 'Tall plants in front hide the shorter ones behind them. Tall at the back, medium in the middle and short at the front lets every plant be seen.',
        },
      },
      { say: "A plant in a one-gallon pot is small. Draw it at the size it will reach, or the bed looks empty on paper and crowded in real life." },
      { say: "Count your plants from the drawing, not from memory, using the spacing from lesson six. Then price them from a local nursery's website." },
      { say: "Add what is not a plant: mulch, edging, a few stepping stones. People forget these, and then the budget is short." },
      {
        solve: {
          title: 'Total the plant bill',
          prompt: 'Your plan has 6 shrubs at $28 each and 15 perennials at $8 each. Sales tax is 7% on the whole purchase. What is the total, to the nearest cent?',
          answer: 308.16,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Find each line first: 6 × 28 and 15 × 8. Then add them.',
            '168 + 120 = 288. Add 7%: multiply by 1.07.',
          ],
          solution: '6 × 28 = 168 and 15 × 8 = 120, so 288. With tax, 288 × 1.07 = 308.16.',
          after: 'Use a spreadsheet with a column for each line, and the formulas do the adding for you.',
        },
      },
      {
        lab: {
          title: 'Checking a draft plan',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid a draft plan beside the model yard and wants it checked before anyone buys a plant.',
          steps: [
            { do: 'Measure the path on the draft', ask: 'The path is drawn 1 inch wide at 1 inch = 2 feet. Is it wide enough for a wheelbarrow?', replies: ['No; 2 ft is too narrow, so widen it to 3 ft or more', 'Yes; 2 ft is plenty', 'Yes; wheelbarrows are narrow'], right: 0, why: 'One inch at 1 in = 2 ft is 2 ft in the yard. A wheelbarrow and a person need about 3 ft, so the path must be widened.' },
            { do: 'Check the tall grass against the window', see: 'A circle for a 6 ft tall grass sits right under a window that is 3 ft above the ground. Marisol says it would block the view and the light.' },
            { do: 'Choose the fix for the window', ask: 'What is the best fix?', replies: ['Use a lower plant there, or move the tall grass to the side', 'Prune the grass every week', 'Leave it as drawn'], right: 0, why: 'A plant should fit its place at full size. Weekly pruning to hold it down costs labor and harms the plant. Move it or swap it.' },
            { do: 'Count the shrub circles against the list', ask: 'The draft shows 9 shrub circles, but the list says 6. What do you do?', replies: ['Recount, then fix the list or the drawing so they agree', 'Buy 9 anyway', 'Buy 6 and hope'], right: 0, why: 'The drawing and the list must match or you order the wrong number. Measure the bed and the spacing to find out which one is wrong.' },
            { do: 'Read the zone on the plant card', ask: 'The yard is in zone 5. The card says hardy in zones 7 to 10. What do you say?', replies: ['Choose a plant rated for zone 5; this one will likely die in winter', 'It will be fine with mulch', 'Zone does not matter'], right: 0, why: 'A hardiness zone is the coldest winter a plant survives. Zone 5 is colder than zone 7, so a plant rated 7 to 10 is not hardy there.' },
          ],
          record: 'In your own words: which of the five checks on a draft plan would you do first, and why?',
          after: 'Five checks, five fixes. Do the same to your own plan before you show it to anyone.',
        },
      },
      {
        note: {
          prompt: 'Describe the focal point of your own plan, and which plants you will repeat for unity.',
          example: 'A small red maple in the corner is the focal point. I repeat purple coneflower three times along the front.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next time you check your plan like an inspector would, ask a real person to look at it, and try one small piece in real life." },
    ],
    recap: [
      'Draw what exists first, then the bed, path and focal point; keep a path 3 feet wide and draw plants at mature width.',
      'A plant passes five tests: zone, sun, mature size, water group, and not on your state\'s invasive list.',
      'The plant list gives names, zone, sun, size, count and price, with where and when you priced it; count from the drawing.',
      'Include mulch, edging and tax in the cost, and make the drawing and the list agree.',
    ],
    words: [
      { term: 'focal point', means: 'The one plant or object a design uses to draw the eye' },
      { term: 'hardiness zone', means: 'A number for the coldest winter a plant survives; lower numbers are colder' },
      { term: 'invasive plant', means: 'A plant that escapes gardens and spreads into wild land' },
      { term: 'plant list', means: 'A table of each plant\'s name, size, needs, count and price' },
      { term: 'botanical name', means: 'A plant\'s Latin name, the same everywhere in the world' },
    ],
    homework: {
      deed: 'Draw your project plan to scale and write the priced plant list',
      how: "1. On graph paper, draw your space to scale with the scale, a north arrow, the existing features, the bed, a path at least 3 ft wide, and a focal point.\n2. Choose plants that pass the five tests, using your extension office's list and your state's invasive list. Check your zone on the USDA map.\n3. Draw each plant as a circle at its mature width, and count them from the drawing.\n4. Make a plant list in a spreadsheet with the price of each from a local nursery's website, plus mulch and tax, and total it.",
      link: 'https://planthardiness.ars.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hort302-15',
    title: 'Project: check it, improve it and try one piece',
    minutes: 14,
    goals: [
      'Check a plan against a design checklist and fix what fails',
      'Get feedback from a real person and use it',
      'Try one small, safe piece of the plan in real life',
    ],
    steps: [
      {
        say: "A plan is a draft until someone has tried to break it. Today you play the inspector on your own work, then ask another person to do the same.",
        board: {
          title: 'HORT 302 · Lesson 15: Check and improve',
          lines: [
            'Check the plan against a checklist',
            'Get one real person\'s feedback',
            'Estimate the mulch and the care time',
            'Try one small piece in real life',
          ],
        },
      },
      {
        say: "Here is the checklist I use. A plan that passes all five is ready for a client.",
        board: {
          title: 'The design checklist',
          lines: [
            'Right plant, right place: sun, zone and size all match',
            'Plants grouped by water need',
            'Something of interest in every season',
            'Path wide enough, with nothing blocking a door or hose',
            'Drawing and list agree, and cost fits the budget',
          ],
        },
      },
      { say: "Group plants by water need. Thirsty ones go together, drought-tolerant ones go together, so one watering does not drown half and starve the rest." },
      {
        check: {
          ask: 'A bed puts lavender, which likes dry soil, and hostas, which like steady moisture, on one drip line. What will happen?',
          replies: ['One of them will suffer; regroup them by water need', 'Both will thrive', 'Nothing; they are both plants'],
          right: 0,
          why: 'Watering for the hostas drowns the lavender, and watering for the lavender dries out the hostas. Grouping by water need solves it.',
        },
      },
      {
        say: "Now seasons. A bed with only summer bloom looks empty half the year, so ask what each season has to offer.",
        board: {
          title: 'Interest in every season',
          lines: [
            'Spring: bulbs and flowering shrubs',
            'Summer: perennials and long bloomers',
            'Fall: leaf color, seed heads, grasses',
            'Winter: evergreens, bark, structure',
          ],
        },
      },
      { say: "Be your own toughest critic first. Ask of every plant why it is there, and if you cannot answer, take it off the list." },
      { say: "Now show it to a real person: the client, a neighbor or a teacher. Ask three things: what is unclear, what would you change, and what worries you?" },
      { say: "Listen without defending, and write the feedback down. When someone finds a mistake you missed, the plan is saved, not attacked." },
      {
        say: "Next is mulch and time, the two numbers a client always asks about. Mulch is probably your first real purchase.",
        board: {
          title: 'Mulch and time',
          lines: [
            'Mulch depth 2 to 3 in, kept off trunks and stems',
            'Cubic feet = area × depth in feet',
            'Cubic yards = cubic feet ÷ 27',
            'Care time: ask what the client will really do each week',
          ],
        },
      },
      {
        solve: {
          title: 'Mulch for the bed',
          prompt: 'A bed is 150 sq ft and gets 2 inches of mulch. How many cubic yards, to the nearest tenth? There are 27 cubic feet in a cubic yard.',
          answer: 0.9,
          tolerance: 0.05,
          unit: 'cubic yards',
          hints: [
            'Two inches is 2 ÷ 12 of a foot. Multiply the area by that to get cubic feet.',
            '150 × 2/12 = 25 cubic feet. Divide by 27.',
          ],
          solution: '2 inches = 1/6 foot. 150 × 1/6 = 25 cubic feet. 25 ÷ 27 = 0.93, so about 0.9 cubic yard.',
          after: 'Bagged mulch is cheaper for small beds, and bulk is cheaper for big ones.',
        },
      },
      { say: "Now try one small piece in real life. Mulch a bed, edge a border, pot one container, or hand-weed and prune one shrub from the ground." },
      { say: "Pick the piece that tests your plan. A container with your sun and water choices tests your plant list. Take a photo before and another after." },
      {
        check: {
          ask: 'Which small piece is the safest and most useful to try first?',
          replies: ['Plant one container as planned, with before and after photos', 'Rent a trencher and dig the whole bed', 'Spray a weed killer without reading the label'],
          right: 0,
          why: 'A container tests your plant and water choices with hand tools. A trencher is dangerous and may cut buried lines, and an unread label is the law broken.',
        },
      },
      { say: "Skip anything with power tools, digging near utilities, ladders or chemicals. Your piece uses hands, a trowel and a watering can." },
      {
        lab: {
          title: 'Three trays by water need',
          at: 2,
          intro: 'Come to the mist bed. Finn set out three trays marked dry, medium and moist, and a card of plants to place in them.',
          steps: [
            { do: 'Read the plant cards', see: 'Lavender and sedum want dry soil between waterings. Hosta wants steady moisture. Coneflower is happy with medium water once established.' },
            { do: 'Place the lavender', ask: 'Which tray does the lavender go in?', replies: ['Dry', 'Moist', 'Medium'], right: 0, why: 'Lavender comes from dry, sunny places and rots in wet soil. It belongs with the dry group.' },
            { do: 'Place the hosta', ask: 'Which tray does the hosta go in?', replies: ['Dry', 'Medium', 'Moist'], right: 2, why: 'Hostas want steady moisture and wilt when the soil dries out. They go with the moist group.' },
            { do: 'Run the mist for the day', see: 'The moist tray stays damp. The dry tray is left alone. Water goes only where the plants can use it.' },
            { do: 'Look at the mixed tray Finn watered every day', ask: 'What happens to the lavender in the mixed tray?', replies: ['Its roots rot from too much water', 'It grows faster', 'Nothing happens'], right: 0, why: 'Daily watering suits the hosta but keeps the lavender soaked. Its roots rot, and the plant yellows and dies.' },
          ],
          record: 'In your own words: how does grouping plants by water need show up in your own plan?',
          after: 'Three trays, one rule. It is the cheapest fix a plan can have, and it costs nothing to draw.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check your plan before spending any money on plants.',
          look: ['sun', 'zone', 'size', 'water', 'budget'],
          model: 'I would check each plant against the sun log, the zone and the mature size, group plants by water need, make sure the drawing and list agree, and compare the total to the budget. Then I would ask another person to look at it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next time you finish the project: a care calendar, a one-page sheet, and the words to say it on a résumé and in an interview." },
    ],
    recap: [
      'Check five items: right plant in the right place, water groups, seasonal interest, a usable path, and a drawing, list and budget that agree.',
      'Show the plan to a real person, ask what is unclear, what to change and what worries them, and write the answers down.',
      'Cubic feet = area × depth in feet; cubic yards = cubic feet ÷ 27; mulch 2 to 3 inches deep, kept off trunks.',
      'Try one small, safe piece with hand tools, and photograph it before and after.',
    ],
    words: [
      { term: 'hydrozone', means: 'A group of plants with the same water needs, watered together' },
      { term: 'seasonal interest', means: 'Something worth looking at in a landscape in each season' },
      { term: 'cubic yard', means: 'A volume of 27 cubic feet, the usual unit for buying bulk mulch' },
      { term: 'feedback', means: 'What another person tells you about your work so you can improve it' },
    ],
    homework: {
      deed: 'Review your plan, get feedback, revise it and try one small real piece',
      how: "1. Check your plan against the five-point checklist and mark each item pass or fix.\n2. Show it to one real person and ask the three questions: what is unclear, what would you change, what worries you. Write down their answers.\n3. Revise the drawing and plant list. Work out the mulch you need in cubic yards.\n4. Do one small safe piece with hand tools, such as potting one container or mulching a small bed, with a before and an after photo. Do not dig near utilities, use power tools or use chemicals.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hort302-16',
    title: 'Project: finish it, show it and say it',
    minutes: 14,
    goals: [
      'Write a 12-month care calendar that fits the client\'s time',
      'Make a one-page project sheet with photos and numbers',
      'Say the project in a résumé line and in a 30-second interview story',
    ],
    steps: [
      {
        say: "You have a plan, a survey and a piece you tried. Now you finish it so someone else can use it, and so you can tell people what you did.",
        board: {
          title: 'HORT 302 · Lesson 16: Show your work',
          lines: [
            'A 12-month care calendar',
            'A one-page project sheet',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: "A plan without care is a bed that fails by August. The care calendar is how your plan lives on after you draw it.",
        board: {
          title: 'The care calendar',
          lines: [
            'One row for each month: the jobs, in plain words',
            'Watering, feeding, pruning, mulching, cleanup',
            'Who does each job, and about how long',
            'Mark the jobs that need a pro: big trees, chemicals',
            'Keep it on one page',
          ],
        },
      },
      { say: "Keep the calendar honest. A job that nobody does is worse than a job left off, so mark each one as yours, the client's or a pro's." },
      { say: "Time matters. If your client said one hour a week, add it up. A calendar that needs eight hours a week for a one-hour client is a failed plan." },
      { say: "Cost per square foot is the pro's way to compare jobs. Total cost divided by the area tells you whether your plan is lean or lavish." },
      {
        solve: {
          title: 'Cost per square foot',
          prompt: 'Your plan costs $308.16 for a 96 sq ft bed. What is the cost per square foot, to the nearest cent?',
          answer: 3.21,
          tolerance: 0.01,
          unit: 'dollars per sq ft',
          hints: [
            'Divide the total cost by the area.',
            '308.16 ÷ 96.',
          ],
          solution: '308.16 ÷ 96 = 3.21 dollars per square foot.',
          after: 'Now you can set your bed beside any other plan or nursery price list.',
        },
      },
      {
        say: "Now the one-page sheet. It is what you hand someone to show your work, so it needs to read in a minute.",
        board: {
          title: 'One-page project sheet',
          lines: [
            'Title, place, date and your name',
            'Before photo and the plan drawing',
            'Goals from your brief, and how the plan meets them',
            'Plant list summary and total cost',
            'What you learned and what you would change',
          ],
        },
      },
      { say: "Photos tell more than words. Take the before and the after from the same spot, at the same angle, in good light, and write the date on each." },
      {
        check: {
          ask: 'Which pair of photos best shows your work?',
          replies: ['Same spot and angle, before and after, dated', 'Two different beds', 'One close-up of a flower'],
          right: 0,
          why: 'Matching photos let the viewer see the change at a glance. Different spots or a single close-up prove nothing about the project.',
        },
      },
      { say: "Next, say it on a résumé. Start with a strong verb, say what you made, and add numbers. Numbers make a line believable." },
      {
        say: "Here is the difference between a weak line and a strong one.",
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Helped with a yard project',
            'Strong: Designed a 96 sq ft front bed to scale',
            'Add the numbers: 6 shrubs and 15 perennials',
            'Add the result: held to a $320 budget',
            'Start with a verb, skip "I", one or two lines',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project. Start with a verb, say what you made, and include at least two numbers.',
          starter: 'Helped with a yard project',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Planned|Created|Drew|Developed|Planted|Surveyed|Measured|Researched|Built)', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Names the work (plan, bed, garden, yard, plants)', uses: 'plan|bed|garden|yard|landscape|plant', flags: 'i' },
            { name: 'Does not use "I"', lacks: '\\bI\\b' },
          ],
          hints: [
            'Begin with a verb such as Designed, Planned or Surveyed.',
            'Say what you made, then add numbers: the area, how many plants, or the budget.',
          ],
          solution: 'Designed and drew to scale a 96 sq ft front bed, choosing 6 shrubs and 15 perennials suited to part sun, and held the total cost to $308.',
          review: 'Does it start with a verb, say what was made, and give numbers? Is it one or two lines with no "I"?',
          after: 'That one line, with real numbers, beats a paragraph of adjectives.',
        },
      },
      { say: "In an interview, tell it as a story: the situation, your task, what you did and the result. Keep it to thirty seconds, with one number." },
      {
        check: {
          ask: 'In an interview, which answer about your project is strongest?',
          replies: ['It was fun and I learned a lot', 'A bed had too much shade for its plants, so I measured the sun and chose shade plants', 'I just followed a lesson'],
          right: 1,
          why: 'It names a problem, a thing you did and a reason, in a few words. The other answers say nothing an employer can picture.',
        },
      },
      {
        note: {
          prompt: 'Write your project as a 30-second interview story: the situation, your task, what you did and the result.',
          example: 'My neighbor\'s porch bed was bare and always dry. I surveyed the sun, drew a plan to scale and chose six hardy shrubs. It came in under budget.',
        },
      },
      {
        say: "Last, where to go next. If you like the plants, there are real paths to learn more and to be paid for it.",
        board: {
          title: 'What to learn next',
          lines: [
            'Extension Master Gardener volunteer programs',
            'A state pesticide applicator license, before spraying for hire',
            'ISA Certified Arborist, for tree work',
            'Landscape Industry Certified technician (NALP)',
            'Community college horticulture or turf classes',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That finishes HORT 302. You can pick a grass, draw a plan, plant and prune a tree, water well and price a job. Keep the project." },
    ],
    recap: [
      'A care calendar lists the jobs for each month, who does them and how long; its hours must fit the client\'s time.',
      'Cost per square foot is total cost ÷ area, and it lets you compare your plan with any other.',
      'A one-page sheet holds the title, before and after photos from the same spot, goals, plant list, cost and what you learned.',
      'A résumé line starts with a verb and carries numbers; an interview story has the situation, task, action and result in 30 seconds.',
    ],
    words: [
      { term: 'care calendar', means: 'A month-by-month list of the jobs a landscape needs and who does them' },
      { term: 'portfolio', means: 'A collection of your finished work that you can show to others' },
      { term: 'cost per square foot', means: 'Total cost divided by area, used to compare landscape jobs' },
      { term: 'STAR story', means: 'An answer told as situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish your project: calendar, one-page sheet, résumé line and story',
      how: "1. Write a 12-month care calendar for your space: jobs by month, who does them and how long. Check the hours against your client's time.\n2. Make a one-page project sheet with dated before and after photos, the plan, goals, plant list, total cost and cost per square foot, and what you learned.\n3. Write one résumé bullet that starts with a verb and has two numbers.\n4. Tell your 30-second story out loud to one real person and show them the sheet.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A school in Georgia wants a sunny sports field that stays green in July. Which group of grasses fits best?',
    replies: ['Kentucky bluegrass alone', 'Fine fescue, for shade', 'Bermudagrass, a warm-season grass', 'Annual ryegrass only'],
    right: 2,
    why: 'Georgia summers are hot and bermudagrass thrives at 80–95°F, takes wear and likes full sun. Cool-season grasses struggle in a Georgia summer.',
  },
  {
    ask: 'The grass is 4.5 inches tall and you want to mow to 3 inches. What does the one-third rule say?',
    replies: ['Do it now; that is exactly one third', 'Mow it to 1.5 inches first', 'Mow in two stages over a week', 'Wait until it is 6 inches'],
    right: 0,
    why: 'One third of 4.5 is 1.5, and 4.5 − 1.5 = 3. Cutting to 3 inches takes exactly a third, which the rule allows.',
  },
  {
    ask: 'A 40 lb bag says 10-10-10. How many pounds of nitrogen are in it?',
    replies: ['10 lb', '4 lb', '30 lb', '40 lb'],
    right: 1,
    why: 'The first number is percent nitrogen by weight: 10% of 40 lb is 4 lb of N.',
  },
  {
    ask: 'A yard gets about 4 hours of direct sun in the morning, and none after noon. Which sun category is it?',
    replies: ['Full sun', 'Full shade', 'Part sun or part shade', 'It depends on the hardiness zone'],
    right: 2,
    why: 'Three to six hours of direct sun counts as part sun or part shade. Hardiness zone measures winter cold and has nothing to do with it.',
  },
  {
    ask: 'A red tree stands alone in a green hedge and draws your eye first. Which design principle is that?',
    replies: ['Repetition', 'Unity', 'Proportion', 'Emphasis'],
    right: 3,
    why: 'A single contrasting plant creates a focal point, which is emphasis. Repetition would be the same element used again and again.',
  },
  {
    ask: 'A bed of 80 sq ft will hold shrubs spaced 2 ft on center in a square grid. How many shrubs?',
    replies: ['20', '40', '10', '16'],
    right: 0,
    why: 'Each shrub takes 2 × 2 = 4 sq ft. 80 ÷ 4 = 20 shrubs.',
  },
  {
    ask: 'You are planting a tree whose root ball is 20 inches wide and 18 inches tall. Which hole is right?',
    replies: ['20 inches wide, 30 inches deep', '50 inches wide, 18 inches deep', '20 inches wide, 18 inches deep', '50 inches wide, 36 inches deep'],
    right: 1,
    why: 'Dig 2 to 3 times as wide as the ball, no deeper, so the root flare sits at ground level. A deep hole settles and buries the trunk.',
  },
  {
    ask: 'Where do you make the final cut when you remove a branch?',
    replies: ['Flush with the trunk', 'Six inches out, to leave a handle', 'Just outside the branch collar', 'Through the middle of the collar'],
    right: 2,
    why: 'The collar is the tissue that seals the wound. Cutting just outside it preserves it. A flush cut removes it and a stub cannot seal.',
  },
  {
    ask: 'A rotor zone puts out 0.5 inch per hour. How long must it run to apply 0.75 inch?',
    replies: ['30 minutes', '45 minutes', '60 minutes', '90 minutes'],
    right: 3,
    why: 'Minutes = 0.75 ÷ 0.5 × 60 = 90 minutes. Rotors are slow, which is why spray heads and rotors cannot share a zone.',
  },
  {
    ask: 'A visit costs you $90. You want a 25% margin on the price. What do you charge?',
    replies: ['$112.50', '$120.00', '$100.00', '$90.25'],
    right: 1,
    why: 'Price = cost ÷ (1 − margin) = 90 ÷ 0.75 = $120. Multiplying 90 by 1.25 gives $112.50, which is a 25% markup but only a 20% margin.',
  },
  {
    ask: 'A patch of lawn peels back like a carpet. Under it you count several white, C-shaped larvae in each square foot. What is the likely cause?',
    replies: ['Pet urine', 'Compacted soil', 'Grubs eating the roots', 'Low soil pH'],
    right: 2,
    why: 'Roots chewed through let turf lift like a carpet, and the larvae confirm it. Pet urine leaves a green ring, and compaction does not loosen the roots.',
  },
  {
    ask: 'A 2,000 sq ft lawn is overseeded at 4 lb of seed per 1,000 sq ft. How many pounds of seed do you need?',
    replies: ['8 lb', '4 lb', '2 lb', '80 lb'],
    right: 0,
    why: '2,000 sq ft is 2 thousands, and 2 × 4 = 8 lb. Four is the rate for one thousand, not for the whole lawn.',
  },
  {
    ask: 'A plan at 1 inch = 4 ft shows a bed 3 inches by 2 inches. What is the real area of the bed?',
    replies: ['6 sq ft', '24 sq ft', '48 sq ft', '96 sq ft'],
    right: 3,
    why: '3 inches is 12 ft and 2 inches is 8 ft, so the bed is 12 × 8 = 96 sq ft. Area scales by 4 × 4, not by 4.',
  },
  {
    ask: 'A new tree has mulch heaped high against its trunk in a cone. What should you do?',
    replies: ['Add more mulch for insulation', 'Pull it back from the trunk and spread it 2 to 3 inches deep', 'Cover the cone with plastic', 'Leave it; mulch protects the bark'],
    right: 1,
    why: 'Mulch against the bark holds moisture and invites rot and pests. A thin, wide ring kept a few inches from the trunk protects the roots without harming the trunk.',
  },
  {
    ask: 'A starting rule gives a new tree 10 gallons a week for each inch of trunk width. A tree has a 2-inch trunk and you carry 5-gallon buckets. How many buckets a week?',
    replies: ['2', '10', '4', '20'],
    right: 2,
    why: '2 inches × 10 gallons = 20 gallons a week, and 20 ÷ 5 = 4 buckets. Skip a week if it rained well.',
  },
  {
    ask: 'The label says do not spray when the wind is over 10 mph. The wind is 15 mph. What do you do?',
    replies: ['Reschedule for a calmer day', 'Spray close to the ground', 'Use a stronger mix', 'Spray only the middle of the lawn'],
    right: 0,
    why: 'The label is the law, and drift carries spray to neighbors and water. Waiting costs a trip. A violation costs far more.',
  },
  {
    ask: 'A tape around a trunk at 4.5 ft reads 31.4 inches. What is the DBH, using circumference ÷ 3.14?',
    replies: ['31.4 in', '10 in', '5 in', '98.6 in'],
    right: 1,
    why: '31.4 ÷ 3.14 = 10 inches. The tape measures the distance around the trunk, not across it.',
  },
  {
    ask: 'A limb that must come off is 5 feet from a power line and 25 feet up. Who should do the work?',
    replies: ['A landscape tech with a ladder and a pole saw', 'The homeowner, after switching off the house breaker', 'A tech with a small chainsaw, working carefully', 'A certified arborist qualified for work near lines'],
    right: 3,
    why: 'Work near power lines, high up, or with a chainsaw is for a trained, qualified tree worker. Turning off a breaker does not turn off the line.',
  },
  {
    ask: 'A drip zone waters lavender, which likes dry soil, together with hostas, which like steady moisture. What is the best fix?',
    replies: ['Water twice as long', 'Mulch deeper around the lavender', 'Group plants with similar water needs together', 'Add a rain sensor'],
    right: 2,
    why: 'One schedule cannot suit both. Grouping plants by water need lets each group get what it wants. Longer watering drowns the lavender.',
  },
  {
    ask: 'Which résumé line about a landscape plan project is strongest?',
    replies: ['Helped with a yard project', 'Designed a 96 sq ft bed to scale with a 21-plant list, under a $320 budget', 'Good at gardens and plants', 'Worked hard on landscaping'],
    right: 1,
    why: 'It starts with a verb and carries real numbers an employer can picture. The other lines are vague and prove nothing.',
  },
];
