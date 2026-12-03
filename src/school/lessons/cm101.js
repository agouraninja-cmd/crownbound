// CM 101 — Construction Materials & Methods. Professor Remy Thibodeaux, the
// Site, in the Builders’ Yard at Keystone. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm101-1',
    title: 'Site work and foundations: starting below ground',
    minutes: 13,
    goals: [
      'Say what a footing does and why it goes below the frost line',
      'Tell the three common foundation types apart',
      'Put the steps of a foundation in order, from stakes to backfill',
    ],
    steps: [
      {
        say: "Welcome to the Site. I ran job sites for thirty years, and I'll tell you where I start: below ground, where nobody takes pictures.",
        board: {
          title: 'From the Hole in the Ground',
          lines: [
            'Survey, clear and dig',
            'Footings spread the load',
            'Three kinds of foundation',
            'Water: drain it, or fight it forever',
          ],
        },
      },
      { say: 'Every building is a stack of weight, and all of it ends up in the soil. Nobody orders the soil, and you cannot return it.' },
      { say: 'Before a shovel goes in, someone calls 811. In the U.S. that free line gets utilities to mark buried pipes and wires. Skip it and you may hit gas.' },
      { say: 'A surveyor stakes the corners. Carpenters then build batter boards behind them, with strings between, so the corners can be found after the digging.' },
      {
        say: 'Soil is the first material you deal with. Some soils carry far more than others, and the plans have to know which one is under the house.',
        board: {
          title: 'What soil can carry',
          lines: [
            'Pounds per square foot (psf), code default values:',
            'Bedrock 4,000 to 12,000   Sandy gravel 3,000',
            'Sand 2,000   Clay 1,500',
            'Topsoil, fill, organic soil: not counted. Dig through it.',
            'A soils engineer can test your actual site.',
          ],
        },
      },
      { say: 'Topsoil is full of roots and rotting leaves. It squeezes and settles. A building on it will tilt, so you dig down to firm soil.' },
      {
        say: 'A footing is a wide pad of concrete under the wall. It works like a snowshoe: it spreads the weight over more ground so you do not sink.',
        board: {
          title: 'The footing',
          lines: [
            'Area needed = load ÷ soil capacity',
            'Column load 24,000 lb, soil 2,000 psf',
            '24,000 ÷ 2,000 = 12 square feet',
            'Square footing: the square root of 12 is about 3.5 ft',
            'Weaker soil, or more load: a bigger footing',
          ],
        },
      },
      {
        check: {
          ask: 'The same wall is built on four different soils. Which one needs the widest footing?',
          replies: ['Sandy gravel', 'Sand', 'Clay', 'Bedrock'],
          right: 2,
          why: 'Clay carries the least of the four, about 1,500 psf by the code table. Weaker soil means the load must be spread over more area, so the footing gets wider.',
        },
      },
      { say: 'Depth matters too. Water in soil freezes and swells, and can lift a footing like a jack. So footings go below the frost line, where soil freezes.' },
      { say: 'It runs from about zero in south Florida to four feet or more in the far north. Your building department gives the number. Never guess it.' },
      {
        say: 'Foundations come in three common shapes. Which one you get depends on climate, the lot, and the money.',
        board: {
          title: 'Three foundations',
          lines: [
            'Slab on grade: floor and footing in one pour. Cheapest.',
            '  Thick edge; in cold places below frost, or insulated.',
            'Crawlspace: footing, short wall, a gap under the floor.',
            'Basement: deep walls, room to live in. Costs the most.',
          ],
        },
      },
      { pause: 'Any questions so far? The footing idea comes back in the load path next lesson, so ask now if the load and the soil are not clear.' },
      {
        say: 'Here is the order of a foundation. Copy it. A mistake anywhere in this list gets buried, and fixing it costs ten times as much.',
        board: {
          title: 'Foundation sequence',
          lines: [
            '1 Stakes and batter boards; dig to firm soil; inspection',
            '2 Footing forms, rebar, concrete',
            '3 Wall: poured in forms, or block laid up',
            '4 Anchor bolts set in the wet top of the wall',
            '5 Waterproof, drain, then backfill',
          ],
        },
      },
      { say: 'Anchor bolts tie the wood to the concrete: typically half-inch, about every six feet, so wind cannot lift the house. The wood is the sill plate.' },
      {
        check: {
          ask: 'A crew is pouring a footing and finds a patch of dark, soft topsoil in the trench. What should happen?',
          replies: ['Dig it out to firm soil, then pour', 'Pour on top; concrete is strong', 'Pack it down with a shovel handle', 'Pour thicker there to make up for it'],
          right: 0,
          why: 'Topsoil and organic soil compress and rot, so the footing would settle unevenly. The fix is to dig down to firm, undisturbed soil. A thicker pour over soft ground just sinks with it.',
        },
      },
      {
        say: 'Water is the enemy of everything below ground. The ground around the house must slope away: code asks for six inches of drop in the first ten feet.',
      },
      { say: 'A basement also gets a footing drain: perforated pipe in gravel beside the footing, sloped to carry water off. The outside wall is waterproofed too.' },
      { say: 'One more rule: no backfill against a basement wall until the floor framing is on. With nothing holding its top, the wall can crack or cave in.' },
      {
        lab: {
          title: 'Walking the edge of the slab',
          at: 1,
          intro: 'Come over to the house frame. Renata has it on a slab, and the foundation is still in plain sight. Walk the edge with me.',
          steps: [
            {
              do: 'Find the anchor bolts',
              see: 'Threaded bolts stick up through the wood bottom plate, a washer and nut on each, about every six feet, with one near each end of every piece of plate.',
            },
            {
              do: 'Look at the edge of the slab',
              ask: 'The slab edge is thicker than the middle. Why?',
              replies: ['The edge carries the wall’s load, like a built-in footing', 'It makes the slab look neater', 'The pipes run through it'],
              right: 0,
              why: 'A thin slab can carry a floor, but a wall is a heavy line of load. The thickened edge, with rebar in it, acts as the footing for the wall above.',
            },
            {
              do: 'Sight along the ground away from the wall',
              see: 'The soil falls away from the slab. Renata lays a level on a board: about six inches of drop over the first ten feet. Rain will run away from the house.',
            },
            {
              do: 'Look at the board under the wall',
              ask: 'The bottom plate is greenish. It is pressure-treated wood. Why use it here?',
              replies: ['Wood on concrete picks up moisture; treatment resists rot and insects', 'Green wood is stronger', 'It is only there for color coding'],
              right: 0,
              why: 'Concrete wicks moisture from the ground. Untreated wood sitting on it would rot. Code requires treated wood, or a barrier, wherever wood meets concrete.',
            },
          ],
          record: 'In your own words: how does the weight of the wall travel from the top plate into the soil?',
          after: 'Plate, bolts, slab edge, soil. Keep that path in your head. Every floor above is built on it.',
        },
      },
      {
        solve: {
          title: 'Sizing a footing',
          prompt: 'A column carries 21,000 lb. The soil under it is clay with a bearing capacity of 1,500 psf. How many square feet of footing does it need?',
          answer: 14,
          unit: 'square feet',
          hints: [
            'Area = load ÷ soil capacity.',
            '21,000 ÷ 1,500. A square footing that size would be about 3.7 feet on a side.',
          ],
          solution: 'Area = 21,000 lb ÷ 1,500 psf = 14 square feet. A square footing 3.75 ft on a side covers 14.06 square feet, so it works. On soil rated 3,000 psf the same column needs only 7.',
          after: 'Fourteen. The soil sets the size. A soils report is cheap beside a cracked house.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a footing is for, and why it goes below the frost line.',
          example: 'A footing spreads the building’s weight over enough soil that it will not sink. It sits below the frost line so freezing, swelling soil cannot lift it.',
        },
      },
    ],
    recap: [
      'A footing spreads load over enough firm soil: area equals load divided by what the soil can carry.',
      'Footings go on firm soil, not topsoil, and below the local frost line, which the building department sets.',
      'Slab, crawlspace and basement all sit on footings. Anchor bolts tie the wood frame to the concrete.',
      'Keep water away: grade the ground to slope away, drain the footing, and brace a basement wall before backfilling.',
    ],
    words: [
      { term: 'footing', means: 'a wide pad of concrete that spreads a wall’s or column’s load over the soil' },
      { term: 'frost line', means: 'the depth the ground freezes to; footings go below it' },
      { term: 'bearing capacity', means: 'the load a soil can carry, in pounds per square foot' },
      { term: 'slab on grade', means: 'a foundation where the floor and the footing are one concrete pour' },
      { term: 'crawlspace', means: 'a short foundation wall with a low gap under the floor' },
      { term: 'anchor bolt', means: 'a bolt set in wet concrete that fastens the wood sill plate down' },
      { term: 'sill plate', means: 'the wood board bolted on top of the foundation; the frame starts on it' },
      { term: 'backfill', means: 'soil put back against a foundation wall after it is built' },
    ],
    homework: {
      deed: 'Find your local frost depth and walk a building’s foundation',
      how: 'Search for the frost depth requirement for your city or county (the building department’s site often lists it). Then walk around any house or building near you. Note which foundation type it has, which way the ground slopes at the walls, and where the downspouts drain. Write three sentences about what you found.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm101-2',
    title: 'Wood framing: floors, walls and roofs',
    minutes: 13,
    goals: [
      'Name the parts of a floor, a wall and a roof frame',
      'Trace a load from the ridge down to the foundation',
      'Find the length of a rafter from the span and the pitch',
    ],
    steps: [
      {
        say: 'Now we go up. Most American houses are framed in wood, and by the end of today you will be able to read a frame like a page.',
        board: {
          title: 'Wood Framing',
          lines: [
            'Lumber: nominal vs actual size',
            'Floors, walls, roofs, bottom to top',
            'The load path',
            'Roof pitch and rafter length',
          ],
        },
      },
      { say: 'Wood is light, cheap, quick to cut and strong along its grain. Across the grain it is much weaker. Good framers work with the grain.' },
      {
        say: 'Remember the two-by-four on the table? Names are nominal: the size before the board was dried and planed. The actual size is smaller. Copy this.',
        board: {
          title: 'Nominal and actual',
          lines: [
            '2x4   =  1½ x 3½ inches',
            '2x6   =  1½ x 5½',
            '2x8   =  1½ x 7¼',
            '2x10  =  1½ x 9¼',
            '2x12  =  1½ x 11¼',
          ],
        },
      },
      { say: 'Studs stand on end, so the grain runs up with the load. Joists lie on edge. A deep board on edge bends far less than the same board laid flat.' },
      {
        say: 'A house is built in layers, each a platform for the next. That is platform framing, the common method in this country.',
        board: {
          title: 'Platform framing',
          lines: [
            'Sill plate bolted to the foundation',
            'Floor joists, 16 in apart, with a rim joist at the ends',
            'Subfloor: ¾ in plywood or OSB, glued and nailed',
            'Walls built flat on the deck, then tilted up',
            'Next floor, or the roof, goes on top',
          ],
        },
      },
      { say: 'Subfloor sheets are 4 by 8 feet, long edge across the joists, joints staggered like brickwork. Glue plus nails or screws stops squeaks.' },
      {
        check: {
          ask: 'A long floor span needs the stiffest joist. Which is best?',
          replies: ['2x6 on edge', '2x8 on edge', '2x10 on edge', '2x10 laid flat'],
          right: 2,
          why: 'Depth is what stiffens a joist. A 2x10 on edge is deeper than a 2x8 or 2x6. Laid flat it is only 1½ inches deep and would sag badly.',
        },
      },
      {
        say: 'Here is a wall. Every piece has a name, and Renata will quiz you on them at the frame.',
        board: {
          title: 'Anatomy of a wall',
          lines: [
            'Bottom plate and double top plate',
            'Studs, 16 in on center',
            'Header: the beam over a door or window',
            'King stud beside, jack stud under the header',
            'Cripples above the header, below a window sill',
          ],
        },
      },
      { say: 'A header carries load across an opening. The jack studs under its ends carry it down. The full-height king stud beside them keeps it straight.' },
      { say: 'The second top plate laps the first at corners and joints, tying walls together. Then sheathing goes on: plywood or OSB sheets nailed over the studs.' },
      { say: 'Sheathing is more than a skin. A bare stud wall wants to fold sideways like a pushed box. Nailed sheathing keeps it square against wind and quakes.' },
      { pause: 'Questions about the parts of a wall? Next we put them together and follow a load, so this is the time.' },
      {
        say: 'A load is weight. Following where it goes is the most useful habit a builder has.',
        board: {
          title: 'The load path',
          lines: [
            'Roof: snow, shingles, the roof frame itself',
            '→ rafters or trusses → top plates → studs',
            '→ headers → jack studs',
            '→ floor frame → sill → foundation → footing → soil',
            'One broken link, and the building fails there.',
          ],
        },
      },
      {
        check: {
          ask: 'Load sits on a header over a window. Where does it go next?',
          replies: ['Into the king studs only, which hold it in place', 'Down through the jack studs under each end', 'Out sideways into the sheathing', 'Straight down through the window glass'],
          right: 1,
          why: 'A header is a short beam. Its ends bear on the jack studs, which pass the load down to the sill and floor. The king stud keeps things straight but is not the main load carrier.',
        },
      },
      { say: 'Roofs are framed two ways. Rafters are cut on site and meet at the ridge, the peak. Trusses are factory-built triangles, usually 24 inches apart.' },
      { say: 'Never cut or notch a truss on site without an engineer’s okay. Every member in it is carrying a calculated load.' },
      {
        say: 'Roof steepness is called pitch: inches of rise for every 12 inches of run. A 6-in-12 roof climbs 6 inches for each foot you go across.',
        board: {
          title: 'Pitch and rafter length',
          lines: [
            'Run = half the span. Rise = (pitch ÷ 12) × run',
            'Rafter length = square root of (run² + rise²)',
            'Span 20 ft, pitch 6 in 12: run = 10 ft',
            'Rise = 6/12 × 10 = 5 ft',
            'Rafter = √(100 + 25) = √125 = 11.2 ft',
          ],
        },
      },
      {
        lab: {
          title: 'Tracing a load through the frame',
          at: 1,
          intro: 'Come to the house frame. Renata has one corner framed up to the roof. We are going to follow a load with our hands, top to bottom.',
          steps: [
            {
              do: 'Start at the rafters and press down on one',
              see: 'The rafter pushes down on the double top plate, which spreads the push along the wall to the studs under it.',
            },
            {
              do: 'Find the window opening',
              ask: 'Renata points at the pair of 2x10s standing on edge over the opening. What is this member called?',
              replies: ['A header', 'A sill plate', 'A king stud'],
              right: 0,
              why: 'The header spans the opening and carries the load that the missing studs would have carried. Beams over openings are always headers.',
            },
            {
              do: 'Follow the header down to its ends',
              see: 'Each end rests on a short stud nailed to a king stud: the jack stud. They carry the load down to the bottom plate and the floor.',
            },
            {
              do: 'Take your hand to the bottom of the wall',
              ask: 'Where does the load go from the bottom plate?',
              replies: ['Into the floor frame, then the sill, foundation and soil', 'Into the roof', 'Nowhere; the plate absorbs it'],
              right: 0,
              why: 'The bottom plate sits on the floor deck, which sits on joists, which bear on the foundation. The whole path ends at the soil.',
            },
            {
              do: 'Count the studs between the corner and the window',
              see: 'They stand 16 inches center to center. Renata measures from center to center with her tape and nods: each one lands on the beat.',
            },
          ],
          record: 'In your own words: trace the path of a snowfall’s weight from the roof to the ground.',
          after: 'That is the load path. Now you can look at any building and ask where its weight goes.',
        },
      },
      {
        solve: {
          title: 'Rafter length',
          prompt: 'A garage is 24 feet wide with a 6-in-12 roof pitch. Using run = half the span, how long is each rafter in feet, not counting any overhang?',
          answer: 13.4,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'Run = 24 ÷ 2 = 12 ft. Rise = 6/12 × 12 = 6 ft.',
            'Length = √(12² + 6²) = √(144 + 36) = √180.',
          ],
          solution: 'Run = 24 ÷ 2 = 12 ft. Rise = (6 ÷ 12) × 12 = 6 ft. Length = √(12² + 6²) = √180 = 13.4 ft. A framer cuts the overhang on top of that, so the board bought is longer.',
          after: 'About 13.4 feet. Notice it is longer than the run, because the roof is a slope.',
        },
      },
      {
        explain: {
          ask: 'Explain why a header is needed over a window, and where its load goes.',
          look: ['header', 'load', 'jack', 'studs', 'opening'],
          model: 'A window removes the studs that would carry the load. A header spans the opening and carries it across. Its ends rest on jack studs, which pass the load down to the floor and foundation.',
        },
      },
    ],
    recap: [
      'Lumber is named nominally and is smaller in fact: a 2x4 is 1½ by 3½ inches, and a 2x10 is 9¼ inches deep.',
      'Platform framing: sill, floor joists, subfloor, then walls built flat and tilted up, then the next floor or the roof.',
      'A wall has plates, studs 16 inches on center, headers over openings, and jack and king studs at each side.',
      'Loads travel down: roof, top plate, studs, headers and jack studs, floor frame, foundation, soil. Rafter length is √(run² + rise²).',
    ],
    words: [
      { term: 'stud', means: 'a vertical framing member in a wall, usually 16 inches on center' },
      { term: 'joist', means: 'a horizontal member that carries a floor or ceiling, set on edge' },
      { term: 'header', means: 'a beam over a door or window that carries load across the opening' },
      { term: 'jack stud', means: 'a short stud under each end of a header that carries its load down' },
      { term: 'sheathing', means: 'sheets of plywood or OSB nailed over a frame; they brace it' },
      { term: 'truss', means: 'a factory-built triangle of boards that does the work of rafters' },
      { term: 'pitch', means: 'roof steepness: inches of rise for every 12 inches of run' },
      { term: 'load path', means: 'the route a weight takes, member by member, to the ground' },
    ],
    homework: {
      deed: 'Find a wall’s studs and measure their spacing',
      how: 'In a home, use a stud finder or knock along a wall until the sound changes. Find three studs and measure the distance from the center of one to the center of the next. Most are 16 inches, some 24. Then look at a door frame in the wall and name each piece you can imagine inside it: header, jack, king.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm101-3',
    title: 'Concrete, steel and masonry',
    minutes: 14,
    goals: [
      'Say what concrete is made of and why water matters to its strength',
      'Explain why concrete needs steel reinforcing and where it goes',
      'Describe how steel and masonry each carry load',
    ],
    steps: [
      {
        say: 'Wood does the framing. But the foundation, the big buildings and the bridges rely on three other materials. Today we meet them.',
        board: {
          title: 'Concrete, Steel, Masonry',
          lines: [
            'Squeezing and pulling: compression and tension',
            'Concrete: a recipe, and the water rule',
            'Reinforcing: steel inside concrete',
            'Structural steel and masonry',
          ],
        },
      },
      { say: 'A load can squeeze a material (compression) or stretch it (tension). A beam does both: the top squeezes while the bottom stretches.' },
      {
        say: 'First, a word people mix up. Cement is not concrete. Cement is the gray powder, the glue. Concrete is the glued-together rock.',
        board: {
          title: 'Concrete',
          lines: [
            'Concrete = cement + water + sand + gravel',
            'Cement and water react: hydration',
            'It cures; it does not just dry',
            'Design strength at 28 days',
            'Houses: about 3,000 to 4,000 psi',
          ],
        },
      },
      { say: 'The reaction is hydration, and it even works under water. It needs moisture and warmth. Let it dry out or freeze early and it never gets its strength.' },
      { say: 'So crews keep it damp the first days: wet burlap, curing compound or plastic sheet. Cured well, it reaches its design strength around 28 days.' },
      {
        say: 'Now the water rule. More water makes concrete easy to pour and weaker, and it shrinks and cracks more as it cures.',
        board: {
          title: 'The slump test',
          lines: [
            'Cone 12 in tall; fill in 3 layers',
            'Rod each layer 25 times',
            'Lift the cone straight up',
            'Slump = how far the pile sags, in inches',
            'Wet mix: high slump. Stiff mix: low.',
          ],
        },
      },
      {
        check: {
          ask: 'A truck driver offers to add a bucket of water on site to make the pour easier. What is the right answer?',
          replies: ['Yes, it only makes it easier to place', 'No: extra water lowers the strength', 'Yes, but only if it is warm', 'No: water makes it set too fast'],
          right: 1,
          why: 'Strength comes from a low ratio of water to cement. Extra water on site weakens the concrete for good. If it must flow better, the supplier adds a plasticizer, not a bucket of water.',
        },
      },
      { say: 'Now the weakness. Concrete is strong when squeezed, but weak when pulled: roughly a tenth as strong in tension. A beam bottom would crack.' },
      {
        say: 'Remember the rebar rack. Steel is strong in tension, so we cast bars in the concrete where it will stretch. The two work as one.',
        board: {
          title: 'Reinforced concrete',
          lines: [
            'Concrete takes the squeeze; steel takes the pull',
            'Beam: bars near the bottom, where it stretches',
            'Bar size = eighths of an inch: #4 = ½ in, #8 = 1 in',
            'Ridges on the bar help the concrete grip',
            'Cover: concrete over the bar, to stop rust',
          ],
        },
      },
      { say: 'Bars are held up on little supports called chairs. Rebar lying in the dirt does nothing, because the concrete cannot flow under and around it.' },
      { say: 'Concrete shrinks as it cures, so it cracks. Control joints, saw cuts made early, steer cracks into lines: about 10 feet apart in a 4-inch slab.' },
      { pause: 'Questions on concrete? The rest of the class uses it in every building, so it is worth being sure.' },
      {
        say: 'Next, structural steel. Strong in tension and compression, so it can be a beam, a column or a cable. It comes in standard shapes.',
        board: {
          title: 'Structural steel',
          lines: [
            'Shapes: W (wide flange), angle, channel, tube',
            'W12x26: about 12 in deep, 26 pounds per foot',
            'Joined by bolts or welds',
            'Needs paint against rust and fireproofing against heat',
            'Hot steel softens quickly; a fire can bring a frame down',
          ],
        },
      },
      {
        check: {
          ask: 'A 20-foot beam is a W12x26. About how much does it weigh?',
          replies: ['26 pounds', '312 pounds', '520 pounds', '2,600 pounds'],
          right: 2,
          why: 'The second number in a W shape is its weight per foot. 26 pounds a foot times 20 feet is 520 pounds. The size name is a built-in weight formula.',
        },
      },
      {
        say: 'Masonry is brick, concrete block or stone laid in mortar. Concrete block is the CMU, concrete masonry unit. Strong squeezed, weak pulled.',
        board: {
          title: 'Masonry',
          lines: [
            'CMU: nominal 8 x 8 x 16 in; actual 7⅝ x 7⅝ x 15⅝',
            'Mortar joint: ⅜ in, so a block course is exactly 8 in',
            'Mortar bonds units; grout fills cores with rebar',
            'Brick on a house is usually a veneer, not structure',
            'Veneer hangs on wall ties, with weep holes at the base',
          ],
        },
      },
      { say: 'Weep holes let water that gets behind the brick drain back out. Brick veneer does not stop all the water, but it lets the water leave.' },
      {
        lab: {
          title: 'Slump cone and the rebar rack',
          at: 2,
          intro: 'Come to the materials bench. Amos has a bucket of fresh mix, a steel cone and a tamping rod. We are going to test it the way a field tech does.',
          steps: [
            {
              do: 'Fill the cone in three layers, rodding each one 25 times',
              see: 'The wet gray mix packs down as the rod pokes it. By the third layer, it is heaped over the top of the 12-inch cone.',
            },
            {
              do: 'Strike off the top, then lift the cone straight up',
              see: 'You lift in a steady count of about five seconds. The mix holds a rough shape for a moment, then sags, the top slumping down and the sides bulging out.',
            },
            {
              do: 'Lay the rod across the cone and measure down to the pile',
              ask: 'The rod is at 12 inches. The top of the slumped pile is at 8 inches. What is the slump?',
              replies: ['8 inches', '4 inches', '12 inches'],
              right: 1,
              why: 'Slump is how far the top dropped: 12 − 8 = 4 inches. That is a common slump for a slab.',
            },
            {
              do: 'Judge two trucks',
              ask: 'The slab spec calls for about 4 inches. Truck B tests at 9 inches. What does that most likely mean?',
              replies: ['Too much water, so reject it or get it approved', 'It is extra strong', 'The cone was cold'],
              right: 0,
              why: 'A far wetter mix usually means a high water-to-cement ratio, and so weaker, shrinkier concrete. The field tech flags it before it goes into the forms.',
            },
            {
              do: 'Pick up a #6 bar from the rack',
              ask: 'How wide is a #6 bar?',
              replies: ['6 inches', '3/4 inch', '1/6 inch'],
              right: 1,
              why: 'The number is eighths of an inch. Six eighths is three quarters of an inch.',
            },
          ],
          record: 'In your own words: how would you check a load of concrete before it goes in the forms?',
          after: 'Slump on arrival, strength tested later. That is what keeps wet gray soup from turning into a bad foundation.',
        },
      },
      {
        solve: {
          title: 'Testing a cylinder',
          prompt: 'To check strength, a sample is cast in a cylinder 6 inches across and crushed in a press at 28 days. It fails at 84,800 pounds. What is the strength in psi? Area of a circle = π × radius². Use π = 3.1416.',
          answer: 3000,
          tolerance: 25,
          unit: 'psi',
          hints: [
            'Radius = 3 in. Area = 3.1416 × 3 × 3 = 28.27 square inches.',
            'Strength = load ÷ area = 84,800 ÷ 28.27.',
          ],
          solution: 'Area = π × 3² = 28.27 in². Strength = 84,800 lb ÷ 28.27 in² = about 3,000 psi. That is typical house concrete, right at a 3,000 psi spec.',
          after: '3,000 psi: three thousand pounds on every square inch. Concrete is stronger than it looks.',
        },
      },
      {
        explain: {
          ask: 'Explain why concrete needs steel bars inside, and where in a beam they go.',
          look: ['tension', 'weak', 'bottom', 'steel', 'stretch'],
          model: 'Concrete is strong squeezed but weak pulled. In a beam the bottom stretches, so the steel bars go near the bottom and take that pull while the concrete takes the squeeze.',
        },
      },
    ],
    recap: [
      'Concrete is cement, water, sand and gravel. It cures by a reaction, not by drying, and reaches design strength near 28 days.',
      'Extra water weakens concrete. The slump test checks that the mix is neither too wet nor too stiff.',
      'Concrete is strong in compression and weak in tension, so steel bars take the pull. A bar’s number is its width in eighths of an inch.',
      'Structural steel carries tension and compression and needs fireproofing; masonry is strong squeezed, and needs reinforcing against pull.',
    ],
    words: [
      { term: 'compression', means: 'squeezing a material together' },
      { term: 'tension', means: 'pulling a material apart' },
      { term: 'hydration', means: 'the chemical reaction of cement and water that makes concrete harden' },
      { term: 'slump', means: 'how far a cone of fresh concrete sags, a measure of its wetness' },
      { term: 'rebar', means: 'reinforcing bar: ridged steel cast in concrete to carry tension' },
      { term: 'psi', means: 'pounds per square inch, the unit for concrete strength' },
      { term: 'CMU', means: 'concrete masonry unit: a concrete block' },
      { term: 'veneer', means: 'a thin outer layer, such as brick on a house, that carries no building load' },
    ],
    homework: {
      deed: 'Find concrete, steel and masonry on a walk and say how each carries load',
      how: 'Take a 20-minute walk. Find a concrete sidewalk with control joints, a steel beam or column on a building, and a brick or block wall. For each, write one line: what is it, and is it being squeezed, stretched, or both? Look for weep holes in the brick and count how far apart the sidewalk joints are.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm101-4',
    title: 'Closing in: roofing, rough-ins and finishes',
    minutes: 14,
    goals: [
      'Explain how roofing and wall layers keep water out',
      'Put the trades in order from rough-ins to final paint',
      'Spot sound work from poor work on a site walk',
    ],
    steps: [
      {
        say: 'The frame is up. Now the building must keep out rain, take on its wiring and pipes, and get dressed. That is called closing in.',
        board: {
          title: 'Closing In',
          lines: [
            'Dry-in: roof, walls and windows',
            'Rough-ins: pipes, wires and ducts',
            'Inspection, insulation, drywall',
            'Finishes, and the whole order',
          ],
        },
      },
      { say: 'A building is dried in when its roof and walls are watertight. Then the trades can work inside, rain or shine. A good super pushes to get there early.' },
      {
        say: 'Here is a wall in layers, outside to in. Every layer has a job, and water gets stopped in more than one place.',
        board: {
          title: 'A wall, outside to inside',
          lines: [
            'Siding or brick',
            'Water-resistive barrier: house wrap',
            'Sheathing',
            'Studs, with insulation between',
            'Drywall, then paint',
          ],
        },
      },
      { say: 'The rule behind every layer: lap it like shingles. The upper piece goes over the lower one, so water running downhill never gets behind it.' },
      { say: 'Flashing is thin metal or tape that applies that rule at weak spots: windows, chimneys, valleys, roof-to-wall joints. Most leaks start at those.' },
      {
        say: 'A roof goes on from the bottom up, each course overlapping the one below it.',
        board: {
          title: 'A roof, bottom to top',
          lines: [
            'Sheathing nailed over rafters or trusses',
            'Drip edge: metal at the roof’s edge',
            'Underlayment: felt or synthetic, lapped',
            'Shingles, starting low and working up the slope',
            'Vents at the eaves and ridge so the attic can breathe',
          ],
        },
      },
      {
        check: {
          ask: 'Which way should wall wrap or roofing felt overlap on a slope?',
          replies: ['The upper layer over the lower one', 'The lower layer over the upper one', 'Either way, if it is nailed', 'Edge to edge, with no overlap'],
          right: 0,
          why: 'Water runs downhill. An upper layer lapped over the lower one sheds water down and out. A lower layer over the upper one would funnel water in behind it.',
        },
      },
      { say: 'Roofing is sold by the square: 100 square feet. Shingles come in bundles, usually three to a square. Remember that for the problem in a minute.' },
      { say: 'Next, the rough-ins: plumbing, electrical and HVAC. They go into the open frame before any wall is closed. Different trades share the same walls.' },
      {
        say: 'A rule of thumb for sharing the walls, though every job differs: what cannot bend goes first.',
        board: {
          title: 'Rough-in order',
          lines: [
            '1 Ducts: the biggest, they need straight runs',
            '2 Drain and vent pipes: they must slope (¼ in per foot)',
            '3 Supply pipes: they can turn',
            '4 Electrical cable: it bends anywhere',
            'What cannot bend moves first.',
          ],
        },
      },
      { say: 'Then comes inspection. Most places inspect framing and each rough-in before walls are covered. Drywall hung early comes off again. Check local rules.' },
      {
        check: {
          ask: 'The drywall crew arrives Monday, but the rough electrical inspection has not happened. What does the super do?',
          replies: ['Let them hang it; the inspector can poke holes', 'Hold the drywall until the rough-in passes', 'Hang only the ceiling', 'Skip the inspection if the electrician signs off'],
          right: 1,
          why: 'Work cannot be hidden before it is inspected. Drywall crews waiting a day is cheap; tearing out finished drywall for the inspector is not. An electrician cannot sign off in the city’s place.',
        },
      },
      {
        say: 'After inspection, insulation fills the wall cavities. Its job is to slow heat. R-value measures that: higher means better.',
        board: {
          title: 'Insulation and drywall',
          lines: [
            'R-value: resistance to heat flow. Higher is better.',
            'The right R depends on your climate zone.',
            'Gaps and air leaks waste much of what you paid for.',
            'Drywall: 4 x 8 or 4 x 12 sheets; ½ in on walls',
            '⅝ in where a fire rating is needed. Tape, mud, sand, prime.',
          ],
        },
      },
      { pause: 'Questions about the order so far? The next board puts the whole job in one place, so ask now about anything that seems out of sequence.' },
      {
        say: 'Here is the whole order of a house, in five lines. Copy it. Everything we do later, estimating and scheduling, is built on it.',
        board: {
          title: 'The whole order',
          lines: [
            'Site work → footings → foundation → slab or floor',
            'Framing → roof and windows: dry-in',
            'Rough plumbing, electrical, HVAC → inspections',
            'Insulation → drywall → paint, trim, cabinets, floors',
            'Fixtures, final inspection, punch list, move-in',
          ],
        },
      },
      { say: 'Messy, wet work goes before delicate work: drywall dust and paint before the nice floor. Fixtures and outlet covers go last.' },
      { say: 'At the end, owner and super walk the house with a list of small defects: the punch list. Then the city issues a certificate of occupancy.' },
      { say: 'Renata walks the site each morning. She checks plumb and level, nailing, staggered sheathing joints, and water draining away.' },
      {
        lab: {
          title: 'A site walk with Renata',
          at: 1,
          intro: 'Come over to the house frame. Renata is doing her morning walk, and she wants a second pair of eyes. Look hard.',
          steps: [
            {
              do: 'Look at the nailing of the wall sheathing',
              see: 'Most nail heads sit flush with the face. A few have been driven through the surface layer, leaving the sheet torn and the nail useless.',
            },
            {
              do: 'Sight along a long wall from its end',
              ask: 'The studs line up, but one in the middle bows out about an inch. What do you do?',
              replies: ['Flag it; a bowed stud will show through the drywall', 'Nothing; drywall hides everything', 'Hit it with a hammer until it straightens'],
              right: 0,
              why: 'A bowed stud makes a visible wave in the finished wall. It is easy to replace now, and nearly impossible once the drywall is up.',
            },
            {
              do: 'Look at where a plumber crossed a stud',
              ask: 'A plumber notched a stud to pass a drain pipe. The notch is cut half way across the stud. Is that sound work?',
              replies: ['Yes; studs are cheap', 'No; a notch that deep badly weakens the stud', 'Yes, if it is painted'],
              right: 1,
              why: 'Code limits how much you may notch or bore a stud, and cutting half of it away is over the limit. A weakened stud has to be fixed or reinforced before it is covered.',
            },
            {
              do: 'Look at the grade by the corner of the slab',
              see: 'A puddle stands against the slab where the soil dips. It has been there since the last rain. Renata writes a note: regrade, so the water runs away.',
            },
          ],
          record: 'In your own words: three things you would look for on a site walk, and why each one matters.',
          after: 'Ten minutes of looking, like Renata says. You just did what a good super does every morning.',
        },
      },
      {
        solve: {
          title: 'Bundles for a roof',
          prompt: 'A gable roof has two sloped planes, each 40 feet long and 15 feet up the slope. One square is 100 sq ft and takes 3 bundles of shingles. How many bundles, ignoring waste?',
          answer: 36,
          unit: 'bundles',
          hints: [
            'Area = 2 × 40 × 15 = 1,200 square feet.',
            '1,200 ÷ 100 = 12 squares. Then 12 × 3 bundles.',
          ],
          solution: 'Two planes, each 40 × 15 = 600 sq ft, so 1,200 sq ft. At 100 sq ft a square, that is 12 squares. Three bundles a square: 12 × 3 = 36 bundles. A real order adds waste, which a later class covers.',
          after: 'Thirty-six. Later you will add waste and price it. For now the idea is: area, squares, bundles.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why the rough-ins are inspected before the drywall goes up, and what the order is.',
          example: 'Once drywall covers the pipes and wires, nobody can check them. So the inspector looks first, then insulation, drywall, and the finishes follow in that order.',
        },
      },
    ],
    recap: [
      'A building is dried in when the roof, walls and windows keep the rain out. Layers lap from the top down, with flashing at weak spots.',
      'Rough-ins share the open frame. As a rule of thumb: ducts, drains and vents, supply pipes, then wire. What cannot bend goes first.',
      'Inspections come before cover: framing and rough-ins are checked before insulation and drywall go up.',
      'The order: foundation, frame, dry-in, rough-ins, insulation, drywall, finishes, fixtures, punch list and certificate of occupancy.',
    ],
    words: [
      { term: 'dry-in', means: 'the point when a building’s roof and walls are watertight' },
      { term: 'flashing', means: 'thin metal or tape that sheds water at joints and openings' },
      { term: 'underlayment', means: 'the water-resistant layer laid on the roof deck under the shingles' },
      { term: 'square (roofing)', means: '100 square feet of roof area' },
      { term: 'rough-in', means: 'the pipes, wires and ducts put in the open frame before the walls close' },
      { term: 'R-value', means: 'how well insulation resists heat flow; higher is better' },
      { term: 'punch list', means: 'the final list of small defects to fix before a job is done' },
      { term: 'certificate of occupancy', means: 'the city’s paper saying a building is safe to move into' },
    ],
    homework: {
      deed: 'Find a house under construction and read where it is in the order',
      how: 'Walk or drive past a building under construction (look from the street; do not go onto the site). Decide which stage it is at: foundation, framing, dry-in, rough-in, drywall, or finishes. Write down three details that tell you so, and what trade would come next. If nothing is being built nearby, look at photos of a house build from a builder’s website.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A footing is designed for soil that can carry 2,000 psf. The same column load is moved to a lot with soil rated at 1,000 psf. What happens to the footing?',
    replies: ['It must be about twice as large', 'It can stay the same size', 'It can be half as large', 'It only needs to go deeper'],
    right: 0,
    why: 'Area = load ÷ soil capacity. Halving the capacity doubles the area needed. Depth, which depends on frost, is a different question.',
  },
  {
    ask: 'Why do footings in a cold climate sit below the frost line?',
    replies: ['Concrete cures better when it is deep', 'Freezing soil can swell and lift a shallow footing', 'Deep footings carry more load per square foot', 'Utilities are buried that deep'],
    right: 1,
    why: 'Water in soil expands as it freezes and can heave a footing upward. Below the frost line the soil does not freeze, so the footing stays put.',
  },
  {
    ask: 'A framer lays a 2x10 flat on the foundation, as a floor joist, instead of on edge. What is the problem?',
    replies: ['Nothing; wood is the same either way', 'The board is too heavy', 'It is far less stiff and will sag under load', 'The grain will run the wrong way'],
    right: 2,
    why: 'A board’s stiffness depends mostly on its depth. A 2x10 on edge is 9¼ inches deep; laid flat it is only 1½ inches deep, and it sags.',
  },
  {
    ask: 'A new window is cut into a bearing wall. What must go over it to carry the load across?',
    replies: ['A sill plate', 'A cripple stud', 'A king stud', 'A header'],
    right: 3,
    why: 'A header spans the opening and passes the load to the jack studs at each end. A king stud keeps things straight; a sill plate sits on the foundation.',
  },
  {
    ask: 'A garage is 20 feet wide with a 6-in-12 roof. What is the rise, from the wall to the ridge?',
    replies: ['5 feet', '6 feet', '10 feet', '3 feet'],
    right: 0,
    why: 'Run is half the span, 10 feet. Rise = 6/12 × 10 = 5 feet. Using the whole span as the run would give 10, a common slip.',
  },
  {
    ask: 'A concrete test shows a mix much wetter than the specification. What is the likely effect on the finished slab?',
    replies: ['It will be stronger and last longer', 'It will cure faster but have the same strength', 'It will be weaker and more likely to crack', 'Nothing; water evaporates out'],
    right: 2,
    why: 'Extra water raises the water-to-cement ratio. The result is weaker, more porous concrete that shrinks and cracks more as it cures.',
  },
  {
    ask: 'Where in a simply supported concrete beam do the steel bars belong?',
    replies: ['Near the top, where it is squeezed', 'In the exact middle', 'Spread evenly, top to bottom', 'Near the bottom, where it stretches'],
    right: 3,
    why: 'A beam sags: the bottom is stretched, which is tension. Concrete is weak in tension, so the steel goes where the stretch is.',
  },
  {
    ask: 'A steel beam is labeled W16x40. What does the 40 tell you?',
    replies: ['It weighs 40 pounds per foot', 'It is 40 inches long', 'It is 40 inches deep', 'Its strength is 40 ksi'],
    right: 0,
    why: 'In a W shape, the first number is the nominal depth in inches (16) and the second is the weight in pounds per foot (40).',
  },
  {
    ask: 'Wall wrap is being applied to a house, working upward from the foundation. How should each new strip lap?',
    replies: ['Under the strip below it', 'Over the strip below it, so water sheds down', 'Edge to edge with tape on the outside', 'It does not matter; the siding keeps water out'],
    right: 1,
    why: 'Water flows downhill. Each higher strip must lap over the one below so the water runs out over the seam and never behind it.',
  },
  {
    ask: 'In a wall, a plumber needs to run a drain pipe, and the electrician needs to run cable. Which is roughed in first, and why?',
    replies: ['Cable; it is cheaper to move', 'Neither; they go in after drywall', 'The cable, because the inspector wants to see it first', 'The drain pipe; it must slope and cannot bend around things'],
    right: 3,
    why: 'What cannot bend goes first. A drain pipe needs a steady slope of about ¼ inch per foot, while cable bends around anything.',
  },
];
