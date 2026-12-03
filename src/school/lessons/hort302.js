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
          title: 'Four turf plugs on the table',
          at: 0,
          intro: "Come to the demonstration table. Marisol set out four turf plugs with their cards face down. Let's work out who each one is.",
          steps: [
            { do: 'Look at the coarse, clumping plug', see: 'Wide, upright blades grow in a tight clump with no runners. Pulled apart, its roots are far longer than any other plug here. This is tall fescue, a deep-rooted bunch grass.' },
            { do: 'Pull the second plug apart', see: 'Pale underground stems, rhizomes, run sideways and knit the plug together. The blade tips are shaped like the prow of a canoe. This is Kentucky bluegrass.' },
            { do: 'Compare the bare patch in each plug', ask: 'A dog wore a bare patch in each plug. Which will fill in without reseeding?', replies: ['The tall fescue clump', 'The bluegrass, spreading by rhizomes', 'Neither; all turf needs reseeding'], right: 1, why: 'Rhizomes creep sideways and fill gaps. A bunch grass mostly stays where it is, so it needs overseeding to patch a bare spot.' },
            { do: 'Look at the tray of bermudagrass under the cool lamp', ask: 'It has turned straw-tan in this cold room. What is happening?', replies: ['It is dormant and will green again when warm', 'It is dead and needs replacing', 'It has a fungal disease'], right: 0, why: 'Warm-season grass goes dormant when it is cold. The crowns are alive, and the plant greens up again when the soil warms.' },
          ],
          record: 'In your own words: which of these four would you plant on a sunny, heavily used field in your own town, and why?',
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
      { say: "Thick turf is the best weed control. Crabgrass preventer goes on in spring, before the soil reaches about 55°F: it stops seeds, not plants." },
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
          accept: ['53.3', '53.33'],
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
      { say: "Mulch is a doughnut, not a volcano. Two to three inches of wood chips out to the drip line, pulled back a hand's width from the trunk." },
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
];
