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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm101-5',
    title: 'Footing math: two shapes, three loads, no shortcuts',
    minutes: 13,
    goals: [
      'Size a spread footing and a strip footing from the load and the soil',
      'Count every load, including the footing’s own weight',
      'Catch the unit and rounding mistakes that ruin footing math',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Unit two is reps. I want the math in your hands, because a site does not forgive a wrong number.',
        board: {
          title: 'Unit 2: Practice',
          lines: [
            'Same ideas, harder cases',
            'Units written next to every number',
            'Check each answer before you trust it',
            'Footings, framing, concrete, then defects',
          ],
        },
      },
      { say: 'We start where we began, at the footing. Last time one column sat on one pad. Real buildings use two shapes, and you will meet both.' },
      {
        say: 'A spread footing is a pad under one column. A strip footing is a long band under a wall. The math is the same idea with different units.',
        board: {
          title: 'Two footing shapes',
          lines: [
            'Spread footing: a pad under one column',
            '  Area = total load ÷ soil capacity',
            'Strip footing: a band under a wall',
            '  Width = load per foot of wall ÷ soil capacity',
            'Soil capacity is in psf; keep the units visible',
          ],
        },
      },
      { say: 'A strip footing is figured one foot of wall at a time. Say a foot of wall delivers 3,000 pounds and the soil takes 1,500 psf: you need 2 feet.' },
      { say: 'Now a full case, before you try one. A column holds up 8,000 pounds of roof and 10,000 pounds of floor. The soil takes 2,000 psf.' },
      {
        say: 'Here is the order I work in. Add every load first. Then divide. Then turn the area into something a crew can form.',
        board: {
          title: 'Worked case: one column',
          lines: [
            'Roof 8,000 lb + floor 10,000 lb',
            'Footing’s own weight: say 2,000 lb',
            'Total = 20,000 lb',
            'Area = 20,000 ÷ 2,000 = 10 square feet',
            'Square footing: √10 = 3.16 ft, so form 3 ft 3 in',
          ],
        },
      },
      { say: 'See the footing’s own weight in there? Concrete weighs about 150 pounds a cubic foot, and the soil carries that too. Beginners leave it out.' },
      {
        check: {
          ask: 'A strip footing carries 4,000 lb for each foot of wall on soil rated 2,000 psf. How wide should it be?',
          replies: ['1 foot', '2 feet', '4 feet', '6 feet'],
          right: 1,
          why: 'Width = 4,000 lb per foot ÷ 2,000 psf = 2 feet. Each foot of wall needs 2 square feet of soil under it, and a band one foot long and 2 feet wide is exactly that.',
        },
      },
      { say: 'Now the mistakes. Three of them cause most bad footing math: mixing units, leaving a load out, and handing the crew an area when they need a width.' },
      {
        say: 'Write these on a card and keep it in your pocket. Every one of them has cost a real contractor real money.',
        board: {
          title: 'Where footing math goes wrong',
          lines: [
            'psf is per square FOOT; psi is per square INCH',
            'A missing load: roof, floors, the footing itself',
            'Area is not a side: take the square root',
            'Round UP to a size a crew can form',
            'Write the units next to every number',
          ],
        },
      },
      { say: 'Psi and psf differ by 144, since a square foot holds 144 square inches. Concrete strength is quoted in psi. Soil capacity is in psf. Never mix them.' },
      {
        check: {
          ask: 'A beginner divides a column’s load by the concrete’s 3,000 psi and gets a tiny footing. What went wrong?',
          replies: ['Footings are sized to the soil’s psf, not the concrete’s psi', 'Nothing; the stronger number is safer', 'The load should be divided by both numbers', 'Concrete strength never matters at all'],
          right: 0,
          why: 'A footing fails when the soil gives way, so the soil’s capacity sets its size. Concrete strength matters for the footing’s own thickness and steel, but it is a different question.',
        },
      },
      { say: 'The best check on a footing is to multiply back. Area times soil capacity must come out at least as big as the load.' },
      { say: 'Rounding goes up, always. If the math says 3.16 feet, the crew forms 3 feet 3 inches, or 3½ feet. Nobody pours a footing 3.16 feet wide.' },
      { pause: 'Questions on spread against strip, or on the units? Next you do two of these yourself, then we look at a trench, so ask now.' },
      {
        solve: {
          title: 'A square pad for a column',
          prompt: 'A column carries 30,000 lb in all, footing weight included. The soil is sand rated 2,000 psf. How long is each side of a square footing, to the nearest tenth of a foot?',
          answer: 3.9,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'Area = 30,000 ÷ 2,000 square feet.',
            'Area is 15 square feet. A square’s side is the square root of its area.',
          ],
          solution: 'Area = 30,000 ÷ 2,000 = 15 sq ft. Side = √15 = 3.87 ft, so 3.9 ft to the nearest tenth. A crew would form it 4 ft square, which is 16 sq ft and safely more than 15.',
          after: 'About 3.9, so the crew forms 4 feet. That is the whole routine: add, divide, root, round up.',
        },
      },
      {
        solve: {
          title: 'A strip under a wall',
          prompt: 'Each foot of a wall delivers 2,700 lb to its footing. The soil is clay rated 1,500 psf. How wide must the strip footing be, in inches?',
          answer: 21.6,
          tolerance: 0.5,
          unit: 'inches',
          hints: [
            'Width in feet = 2,700 ÷ 1,500.',
            'That is 1.8 feet. Multiply by 12 to get inches.',
          ],
          solution: 'Width = 2,700 lb per foot ÷ 1,500 psf = 1.8 ft. Times 12 is 21.6 in. In practice you round up to 22 in, and most crews would form 24 in to match the lumber they own.',
          after: 'Twenty-one point six, so a 24-inch strip. Always see whether you can check it by multiplying back.',
        },
      },
      {
        lab: {
          title: 'Inspecting a footing trench',
          at: 0,
          intro: 'Come to the demonstration table. Amos has built a footing trench in model, and you are the inspector today.',
          steps: [
            {
              do: 'Measure the width of the trench',
              ask: 'The plan calls for 24 inches. The trench measures 20. What happens next?',
              replies: ['Widen it before anyone pours', 'Pour it; close enough', 'Pour extra concrete in the middle'],
              right: 0,
              why: 'The width came from the soil math. A narrow footing puts more pounds on each square foot of soil than the soil was checked for. The fix is to dig it to width first.',
            },
            {
              do: 'Look at the bottom of the trench',
              ask: 'A soft puddle of dark mud stands in one corner. What do you do?',
              replies: ['Pour right over it', 'Drain it and dig to firm soil', 'Throw in a shovel of gravel and pour'],
              right: 1,
              why: 'Soft, wet or organic soil compresses and does not hold. The crew digs down to firm, undisturbed soil. A little gravel over mud only hides the problem.',
            },
            {
              do: 'Check the reinforcing bars',
              see: 'Two #4 bars run the length of the trench, lifted off the dirt on small concrete blocks so the concrete can wrap all the way around them.',
            },
            {
              do: 'Sight along the top of the forms',
              see: 'The tops are level within an eighth of an inch, with stakes holding them from spreading when the heavy concrete arrives.',
            },
          ],
          record: 'In your own words: which two things did you check first at the trench, and what would each failure have caused?',
          after: 'Width from the math, firm soil under it. Those two are the whole inspection.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three footing mistakes, and one way you will catch each before it reaches a crew.',
          example: 'Mixing psi and psf: write the unit after every number. Missing a load: list roof, floor and footing weight before dividing. Area for width: take the square root.',
        },
      },
    ],
    recap: [
      'A spread footing needs area (load ÷ soil capacity); a strip footing needs width (load per foot ÷ soil capacity).',
      'Add every load first, including the footing’s own weight, and write the units beside every number.',
      'Keep psi (concrete) and psf (soil) apart, take the square root for a side, and round up to a size a crew can form.',
      'At the trench, check width against the plan and the bottom for firm soil before any concrete is poured.',
    ],
    words: [
      { term: 'spread footing', means: 'a pad of concrete that spreads one column’s load over the soil' },
      { term: 'strip footing', means: 'a continuous band of concrete under a wall, sized per foot of wall' },
      { term: 'psf', means: 'pounds per square foot; how soil capacity is stated' },
      { term: 'psi', means: 'pounds per square inch; how concrete strength is stated' },
      { term: 'self-weight', means: 'what a member weighs by itself, such as the footing’s own concrete' },
    ],
    homework: {
      deed: 'Size a footing and a strip on paper, then check by multiplying back',
      how: '1. On one sheet of paper invent a column load between 10,000 and 40,000 lb and pick a soil from the table in lesson one.\n2. Find the footing area, then its square side, and round up to a size a crew could form.\n3. Invent a wall load per foot between 1,500 and 4,000 lb and find the strip width in inches.\n4. Check each: multiply your footing’s area or width back by the soil capacity. The answer must be at least the load.\n5. Look up your own address on the Web Soil Survey and write down the soil name it shows. It is general information, not a soil test, so never size a real footing from it.\n6. Photograph the page.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm101-6',
    title: 'Framing counts: studs, sheets and rafters',
    minutes: 13,
    goals: [
      'Count the studs in a wall without missing the extra one',
      'Work out how many sheets cover a wall, with waste',
      'Find a rafter’s true length with an overhang',
    ],
    steps: [
      {
        say: 'Practice number two: counting wood. Every board on a house gets bought, cut and nailed, so every board is a number. Let us get them right.',
        board: {
          title: 'Counting the Frame',
          lines: [
            'Studs: length × 3/4, plus 1',
            'Sheets: area ÷ 32, then add waste',
            'Rafters: run, rise, overhang, slope',
            'The off-by-one trap',
          ],
        },
      },
      { say: 'Studs first, 16 inches on center. Length divided by 16 inches is nearly right, and nearly right buys a short wall.' },
      {
        say: 'A fence has one more post than it has gaps. Walls are the same. Count the gaps, then add the stud at the far end.',
        board: {
          title: 'Studs in a wall',
          lines: [
            'Gaps = length in feet × 12 ÷ 16 = length × 3/4',
            'Studs = gaps + 1',
            '24 ft wall: 24 × 3/4 = 18 gaps, so 19 studs',
            'Then add extras: corners and every opening',
          ],
        },
      },
      { say: 'Extras are on the drawings: more studs at every corner to nail drywall to, and a king and a jack each side of every window or door.' },
      {
        check: {
          ask: 'A wall is 16 feet long, studs 16 inches on center. How many studs in the plain run, before corners and openings?',
          replies: ['12', '13', '16', '17'],
          right: 1,
          why: '16 ft × 3/4 = 12 gaps, plus the stud at the end makes 13. Stopping at 12 is the off-by-one slip that leaves the last bay open.',
        },
      },
      { say: 'A typical corner takes two or three studs, depending on how the framer builds it. Read the drawings for the exact detail.' },
      { say: 'Sheets next. Plywood and OSB come in 4 by 8 feet, which is 32 square feet. Walls are measured in square feet, so you divide by 32.' },
      {
        say: 'Then comes waste. Every sheet gets cut around windows and at ends, and some get dropped in mud. Estimators add about ten percent, and round up.',
        board: {
          title: 'Sheets for a wall',
          lines: [
            'Wall 8 ft high × 36 ft long = 288 sq ft',
            '288 ÷ 32 = 9 sheets, with no waste at all',
            'Add 10%: 9 × 1.10 = 9.9',
            'Round UP: order 10 sheets',
            'Small windows: do not subtract; waste covers them',
          ],
        },
      },
      { say: 'That ten percent is a habit, not a law. A plain box may need five; a house full of angles may need fifteen. Your supplier will advise you.' },
      { say: 'Now rafters. You know run, rise and pitch from unit one. The step people forget is the overhang, the part that sticks out past the wall to shed water.' },
      {
        say: 'An overhang is measured sideways, not along the slope. So it gets stretched by the same slope factor as the rest of the rafter.',
        board: {
          title: 'Rafter with overhang',
          lines: [
            'Slope factor = √(12² + rise²) ÷ 12 per 12 of run',
            '6-in-12: √180 ÷ 12 = 1.118',
            'Span 24 ft: run 12 ft; overhang 1 ft sideways',
            'Total run = 12 + 1 = 13 ft',
            'Length = 13 × 1.118 = 14.5 ft; buy a 16-footer',
          ],
        },
      },
      { say: 'That slope factor is the same square root you used for rafter length in unit one, just divided by 12 so it works for any run.' },
      { say: 'You buy lumber in even lengths, 8, 10, 12, 14, 16 feet. So the number on your page is never the number on the order. You round up to the next board.' },
      {
        check: {
          ask: 'A rafter works out to 14.5 feet. Which board do you buy?',
          replies: ['14 foot', '15 foot', '16 foot', '20 foot'],
          right: 2,
          why: 'Lumber is stocked in even lengths. A 14-footer is half a foot short, and 15 is not stocked. A 16-footer is the next board up. Twenty would waste money.',
        },
      },
      { pause: 'Questions on the off-by-one or on how the overhang stretches? Next you count a frame at the house yourself, so ask now.' },
      {
        solve: {
          title: 'Studs in a long wall',
          prompt: 'A wall is 20 feet long with studs 16 inches on center. How many studs in the plain run, before any corners or openings?',
          answer: 16,
          unit: 'studs',
          hints: [
            'Gaps = 20 × 12 ÷ 16, or 20 × 3/4.',
            '20 × 3/4 = 15 gaps. Studs are gaps plus one.',
          ],
          solution: '20 ft × 12 = 240 in. 240 ÷ 16 = 15 gaps. Studs = 15 + 1 = 16. Corners and openings would add more, but the plain run is 16.',
          after: 'Sixteen. Gaps plus one. If you ever get a stud count that equals the gaps, check again.',
        },
      },
      {
        solve: {
          title: 'Rafter with an overhang',
          prompt: 'A shed is 16 feet wide with a 6-in-12 roof and a 1-foot overhang measured sideways. Total run is half the span plus the overhang. What is the rafter’s length along the slope, to the nearest tenth of a foot?',
          answer: 10.1,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'Half the span is 8 ft. Add the 1-ft overhang to get the total run.',
            'Total run is 9 ft. Multiply by the 6-in-12 slope factor, 1.118.',
          ],
          solution: 'Run = 16 ÷ 2 = 8 ft, plus 1 ft of overhang = 9 ft. Length = 9 × 1.118 = 10.06 ft, or 10.1. You would buy 12-foot boards and cut off the extra.',
          after: 'About ten feet, so a 12-footer. The slope factor is a shortcut every framer keeps on a card.',
        },
      },
      {
        lab: {
          title: 'Counting the frame with Renata',
          at: 1,
          intro: 'Come to the house frame. Renata wants the numbers for the next wall, and she wants them from you before she lets you touch a hammer.',
          steps: [
            {
              do: 'Lay the tape along the wall’s bottom plate',
              see: 'The plate reads 12 feet. That is 12 × 3/4 = 9 gaps, so Renata marks every 16 inches along it with a pencil.',
            },
            {
              do: 'Count the studs standing in the plain run',
              ask: 'You count ten studs standing from end to end. What do you tell Renata?',
              replies: ['That is right: 9 gaps plus 1', 'One is missing; it should be 12', 'Two too many; it should be 8'],
              right: 0,
              why: '12 ft × 3/4 is 9 gaps, plus the last stud is 10. If you counted nine, a bay would be open. Ten is right.',
            },
            {
              do: 'Check how the plywood edge lands',
              ask: 'A sheet of 4-by-8 plywood runs vertically along the wall. Where does its 48-inch edge land?',
              replies: ['In the middle of a stud, because 48 is 3 × 16', 'Between two studs', 'On the very edge of a stud'],
              right: 0,
              why: 'Studs are on 16-inch centers and 48 is three of those. The sheet edge lands exactly on a stud’s center, so two sheets meeting there share a nailing surface.',
            },
            {
              do: 'Look at how the joists lie',
              ask: 'Each joist bows a little along its length. Which way does the high side, the crown, go?',
              replies: ['Crown up, so the load flattens it', 'Crown down', 'It does not matter'],
              right: 0,
              why: 'Floors carry weight downward. Set crown up, the load pushes the bow flat instead of making a sag worse. A crown-down joist is a floor that will feel springy.',
            },
          ],
          record: 'In your own words: how you count the studs in a wall, and where the extra one comes from.',
          after: 'Gaps plus one. And crown up. That alone separates a trained eye from a lucky guess.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three steps you would take from a wall’s length to the number of boards or sheets to buy.',
          example: 'Find the count by the rule, add extras from the drawings, add waste if it is sheet goods, then round up to a stocked size.',
        },
      },
    ],
    recap: [
      'Studs in a wall: length in feet × 3/4 gives gaps, add one stud, then extras at corners and openings from the drawings.',
      'Sheets: wall area ÷ 32 square feet, add about 10% for waste, and round up. Small openings are not subtracted.',
      'A rafter’s overhang is measured sideways, then stretched by the slope factor with the rest of the run; a 6-in-12 roof’s factor is 1.118.',
      'Lumber comes in even lengths, so the answer on your page is always rounded up to the next board you can buy.',
    ],
    words: [
      { term: 'on center', means: 'spacing measured from the middle of one member to the middle of the next' },
      { term: 'overhang', means: 'the part of a roof that sticks out past the wall to shed water' },
      { term: 'slope factor', means: 'the number you multiply a roof’s run by to get its length along the slope' },
      { term: 'waste factor', means: 'the extra percentage added to an order for cutting and breakage' },
      { term: 'crown', means: 'the slight bow along a board; joists go in crown up' },
    ],
    homework: {
      deed: 'Count the framing of a real wall, a shed, or a deck on paper',
      how: '1. Choose a wall you can measure safely from the ground: a garage wall, a fence, or a wall of a room at home.\n2. Measure its length and height with a tape.\n3. Write the studs you would need by the rule (length × 3/4, plus one), the sheets of 4×8 plywood to cover it, and a 10% waste figure, rounded up.\n4. Write the board lengths you would buy.\n5. Photograph the wall with your page beside it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm101-7',
    title: 'Concrete and block quantities: yards, bags and units',
    minutes: 14,
    goals: [
      'Turn a slab’s length, width and thickness into cubic yards',
      'Count the blocks in a masonry wall from its area',
      'Explain why a crew orders a truck, not bags, for a big pour',
    ],
    steps: [
      {
        say: 'Practice number three: how much. A concrete truck is not cheap, and being short on a pour is a very bad day. Let us do the arithmetic properly.',
        board: {
          title: 'How Much Concrete',
          lines: [
            'Volume = length × width × thickness',
            'Inches become feet before you multiply',
            '27 cubic feet make one cubic yard',
            'Blocks: 1.125 for every square foot of wall',
          ],
        },
      },
      { say: 'Concrete is sold by the cubic yard. A cubic yard is a cube three feet each way, so it holds 27 cubic feet. That one number runs the whole lesson.' },
      {
        say: 'A slab is a very flat box. Multiply length, width and thickness, but make sure all three are in feet before you start.',
        board: {
          title: 'Worked case: a garage slab',
          lines: [
            '20 ft × 24 ft, 4 inches thick',
            '4 in = 4 ÷ 12 = 0.333 ft',
            '20 × 24 × 0.333 = 160 cubic feet',
            '160 ÷ 27 = 5.93 cubic yards',
            'Add 10% waste: 6.5; order 6½ yards',
          ],
        },
      },
      { say: 'Think about the garage again. Four inches over 480 square feet sounds thin, yet it weighs about 24,000 pounds. That is what the footings carry.' },
      { say: 'The usual mistake is to leave the thickness in inches. Four inches multiplied in as a four is twelve times too much, and the supplier is delighted.' },
      {
        check: {
          ask: 'A patio is 10 ft by 12 ft and 4 inches thick. Which sum gives the cubic feet?',
          replies: ['10 × 12 × 4', '10 × 12 × 4 ÷ 12', '10 × 12 ÷ 4', '10 + 12 + 4'],
          right: 1,
          why: 'Thickness must be in feet, so 4 inches becomes 4 ÷ 12. Multiplying by plain 4 gives a number twelve times too big. The result, 40 cubic feet, is about 1.5 cubic yards.',
        },
      },
      { say: 'Why add waste? Forms are never perfectly level and the ground has low spots. Five to ten percent is normal. Short is far worse than over.' },
      {
        say: 'Now bags. You can buy concrete mix in 80-pound bags at a hardware store. Each makes roughly 0.6 cubic feet. Watch what happens to the garage slab.',
        board: {
          title: 'Why you order a truck',
          lines: [
            '80 lb bag ≈ 0.6 cubic feet of concrete',
            'Garage slab: 160 cubic feet',
            '160 ÷ 0.6 = 267 bags',
            '267 × 80 lb = 21,400 lb of bags to mix by hand',
            'A truck delivers it in a single pour',
          ],
        },
      },
      { say: 'Concrete begins to set when water meets cement. A crew cannot hand-mix 267 bags before the first batch stiffens, so big jobs get a truck.' },
      { say: 'Trucks carry about ten cubic yards, and many plants have a minimum load, so a very small order can cost more per yard than a big one.' },
      { say: 'Bags make sense for small jobs: a fence post, a stoop, a patch. Under about a cubic yard, mixing yourself can be sensible. Over that, call the plant.' },
      {
        say: 'Masonry counts differently. A block called 8 by 8 by 16 is a nominal size; with a 3/8-inch joint around it, it fills an 8 by 16 face.',
        board: {
          title: 'Counting block',
          lines: [
            'Face = 8 in × 16 in = 128 sq in',
            'A square foot = 144 sq in',
            '144 ÷ 128 = 1.125 blocks per sq ft',
            'Wall 20 ft × 8 ft = 160 sq ft',
            '160 × 1.125 = 180 blocks, plus 5% waste',
          ],
        },
      },
      {
        check: {
          ask: 'A wall of block covers 200 square feet. About how many blocks does it take, before waste?',
          replies: ['180', '225', '250', '1,600'],
          right: 1,
          why: 'Each square foot takes 1.125 blocks, so 200 × 1.125 = 225. Dividing by 1.125 instead gives 178, a common slip. Multiplying by 8 gives 1,600, which confuses inches with feet.',
        },
      },
      { say: 'Mortar, and the rebar that goes in block cells, are on the plans. For now we count the blocks and leave those for later classes.' },
      { pause: 'Questions about cubic yards or the block count? You are about to run the numbers yourself, then test a mix at the bench, so ask now.' },
      {
        solve: {
          title: 'A patio in cubic yards',
          prompt: 'A patio is 12 ft by 15 ft and 4 inches thick. How many cubic yards of concrete, before waste, to two decimal places?',
          answer: 2.22,
          tolerance: 0.03,
          unit: 'cubic yards',
          hints: [
            'Area is 12 × 15 = 180 square feet. Thickness is 4 ÷ 12 of a foot.',
            '180 × (4 ÷ 12) = 60 cubic feet. Divide by 27.',
          ],
          solution: 'Area = 12 × 15 = 180 sq ft. Volume = 180 × 4/12 = 60 cu ft. 60 ÷ 27 = 2.22 cubic yards. With 10% waste you would order about 2.5.',
          after: 'Two point two two. Some suppliers have a minimum load, so the real order may be bigger.',
        },
      },
      {
        solve: {
          title: 'Blocks in a garden wall',
          prompt: 'A block wall is 24 feet long and 6 feet high. At 1.125 blocks per square foot, how many blocks, before waste?',
          answer: 162,
          unit: 'blocks',
          hints: [
            'Wall area = length × height.',
            '24 × 6 = 144 sq ft. Multiply by 1.125.',
          ],
          solution: 'Area = 24 × 6 = 144 sq ft. Blocks = 144 × 1.125 = 162. A real order would add about 5% for breakage, which is 170 blocks.',
          after: 'A hundred and sixty-two. Add a few for breakage, and you can price the wall.',
        },
      },
      {
        lab: {
          title: 'At the materials bench',
          at: 2,
          intro: 'Come to the materials bench. Amos has a block, a bar and the slump cone set out. We are going to check three numbers you just used.',
          steps: [
            {
              do: 'Measure a real block with the tape',
              see: 'Amos’s block measures 7⅝ by 7⅝ by 15⅝ inches. Add a 3/8-inch mortar joint on each dimension and it fills an exact 8 by 8 by 16 module.',
            },
            {
              do: 'Read the number stamped on a rebar',
              ask: 'The bar is stamped with a 5. What is its approximate diameter?',
              replies: ['5/8 inch', '5 inches', '1/2 inch'],
              right: 0,
              why: 'Bar numbers are the diameter in eighths of an inch. A #5 is 5/8 inch; a #4 is 4/8, or half an inch.',
            },
            {
              do: 'Run the slump cone on the day’s mix',
              see: 'Amos fills the cone in layers, rods each layer, and lifts it straight up. The concrete slumps about 8 inches, a soupy pile.',
            },
            {
              do: 'Decide what to do with that mix',
              ask: 'The slab spec calls for a slump of about 4 inches. The mix slumps 8. What do you do?',
              replies: ['Do not place it; call the supplier and the inspector', 'Pour it; wetter pours easier', 'Add dry cement to the truck and pour'],
              right: 0,
              why: 'An 8-inch slump is far wetter than specified, and wet concrete cures weaker. Adding cement on site is not a fix a crew can make. The supplier and inspector decide.',
            },
          ],
          record: 'In your own words: why a crew orders a truck for a big slab, and what the slump test tells you.',
          after: 'Block, bar, slump. Three numbers, and each one answers a question the plans ask.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps from a slab’s size to the cubic yards you would order.',
          example: 'Convert the thickness to feet, multiply length by width by thickness, divide by 27, then add about 10% for waste.',
        },
      },
    ],
    recap: [
      'Concrete volume is length × width × thickness, with every dimension in feet; divide cubic feet by 27 to get cubic yards.',
      'Add 5 to 10% for waste and uneven ground. Being short on a pour is far worse than having a little left.',
      'An 80-pound bag makes about 0.6 cubic feet, so a big slab is a truck; bags suit jobs under a cubic yard.',
      'Block walls take 1.125 blocks per square foot, and the slump cone checks that a mix is no wetter than the spec.',
    ],
    words: [
      { term: 'cubic yard', means: 'a cube three feet on each side; 27 cubic feet of concrete' },
      { term: 'nominal size', means: 'the stated size of a block or board before the joint or planing' },
      { term: 'mortar joint', means: 'the layer of mortar between masonry units, usually 3/8 inch' },
      { term: 'rebar number', means: 'the diameter of a steel bar in eighths of an inch' },
      { term: 'ready-mix', means: 'concrete batched at a plant and delivered by truck, ready to place' },
    ],
    homework: {
      deed: 'Work out the concrete in something real, and what it would weigh',
      how: '1. Pick a slab you can measure from outside: a driveway apron, a patio, a garage or porch floor, or a sidewalk panel.\n2. Measure its length and width with a tape, and guess its thickness (4 inches for most).\n3. Work out the cubic feet and cubic yards. Add 10% for waste.\n4. Work out how many 80-pound bags that would be, at 0.6 cubic feet a bag.\n5. Photograph the slab and write your numbers on it or beside it.',
      link: 'https://www.cement.org',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm101-8',
    title: 'Checking your own work, and catching defects early',
    minutes: 13,
    goals: [
      'Run a quick sanity check on any quantity before you trust it',
      'Spot the common defects in framing, concrete and masonry',
      'Say what to do about a defect: stop, flag and fix before cover',
    ],
    steps: [
      {
        say: 'The last practice lesson is the one I care about most. It is not a new skill. It is how to know that the skills you already have are right.',
        board: {
          title: 'Check Before You Trust',
          lines: [
            'Round it and estimate first',
            'Units: say them out loud',
            'Work it backward',
            'Look for the defect before it is covered',
          ],
        },
      },
      { say: 'On a site, a wrong number does not stay on the page. It gets cut, poured or bought. So builders check, and they check in a particular order.' },
      {
        say: 'First comes the rough guess. Round everything to friendly numbers and estimate the answer in your head. Then compare it with the exact one.',
        board: {
          title: 'The rough check',
          lines: [
            'Slab 20 × 24 × 4 in: round to 20 × 25 × 1/3',
            '25 × 20 = 500; one third of that is about 167',
            'Exact answer was 160 cubic feet',
            'Close enough: the exact work is probably right',
            'If they differ by a lot, find out why',
          ],
        },
      },
      { say: 'Second, units. Say them out loud as you work. Feet times feet times feet is cubic feet. If an inch got in with the feet, the units give it away.' },
      {
        check: {
          ask: 'A student gets 1,920 cubic feet for a 20 × 24 ft slab that is 4 inches thick. Which check catches this error fastest?',
          replies: ['A rough estimate: about 160, not 1,920', 'Asking a friend to guess', 'Rounding up to the next board', 'Looking at the slump'],
          right: 0,
          why: 'Rounding to 20 × 25 × 1/3 gives about 167 in a few seconds. 1,920 is twelve times that, which is exactly what you get by leaving 4 inches as 4.',
        },
      },
      { say: 'Third, work it backward. If 5.93 yards is the answer, multiply by 27 and see whether you land back on 160 cubic feet. It takes ten seconds.' },
      { say: 'Fourth, and best on a site: have someone else check the number. A second pair of eyes catches what yours slide over.',
        board: {
          title: 'Checking a quantity',
          lines: [
            '1 Round and estimate it in your head',
            '2 Say the units out loud',
            '3 Work it backward',
            '4 Have someone else check it',
            'Then, and only then, buy it',
          ],
        },
      },
      { say: 'Every trade has its own version. Plumbers pressure-test pipes before the walls close, and electricians test circuits before the drywall goes up.' },
      {
        say: 'Now for defects. Numbers get checked at a desk. Work gets checked on the site, and the rule is the same one Renata gave you: before it is covered.',
        board: {
          title: 'Defects to look for',
          lines: [
            'Framing: bowed studs, deep notches, crown down',
            'Framing: sheathing not nailed to studs',
            'Concrete: honeycomb, standing water, soft edges',
            'Masonry: gaps in mortar, a wall out of plumb',
            'All: anything that will be hidden next week',
          ],
        },
      },
      { say: 'Honeycomb is stony pockets where the mix did not fill around the gravel. It usually means the concrete was not consolidated.' },
      {
        check: {
          ask: 'You find a stud with a deep notch where a pipe crossed it, and drywall is due tomorrow. What is the right move?',
          replies: ['Flag it now; it must be fixed before drywall hides it', 'Say nothing; the plumber will cover it', 'Paint it so it is visible later', 'Wait until after the drywall goes up'],
          right: 0,
          why: 'Fixing a notched stud takes minutes while the wall is open and is nearly impossible after. The rule on every site is to stop it, flag it, and fix it before cover.',
        },
      },
      { say: 'Notice the order. Stop the work, flag it where everyone can see it, and tell the person who decides. A defect found and spoken about is cheap.' },
      { say: 'On a big job the superintendent also keeps a log of what was found and fixed, so nobody has to remember. You will write one in unit three.' },
      { say: 'A defect hidden is the opposite. It shows up as a crack, a stain or a call from the owner a year later. That is why inspections come before cover.' },
      { pause: 'Questions on the sanity checks, or on how to flag a defect? You will hunt for defects on the frame next, so ask now.' },
      {
        solve: {
          title: 'The friend’s stud count',
          prompt: 'A friend says a 28-foot wall with studs 16 inches on center needs 28 studs, one for every foot. By the rule of length × 3/4 plus one, how many studs does the plain run need?',
          answer: 22,
          unit: 'studs',
          hints: [
            '28 × 3/4 gives the gaps between studs.',
            '28 × 3/4 = 21 gaps. Studs are gaps plus one.',
          ],
          solution: '28 ft × 3/4 = 21 gaps, so 21 + 1 = 22 studs. One stud a foot would buy 28, which is six too many. The rough check is that a stud every 16 inches is a bit more than one every foot would be.',
          after: 'Twenty-two. Your friend’s number was off by six, and an order of six too many studs is exactly the kind of drift a check catches.',
        },
      },
      {
        lab: {
          title: 'The defect hunt',
          at: 1,
          intro: 'Come to the house frame. Renata has hidden some problems in this wall for you. You find them, you tell me what to do with each one.',
          steps: [
            {
              do: 'Look at the sheathing along the lower wall',
              ask: 'Several nails miss the studs and stand in the air between them. What does that mean?',
              replies: ['The sheathing is not fastened there and needs renailing', 'It is fine; nails are decorative', 'The studs are too far apart'],
              right: 0,
              why: 'Sheathing braces the wall only when it is nailed into the studs. Nails that miss do nothing, so the sheet is loose along that line and must be renailed.',
            },
            {
              do: 'Run your eye along the top plate',
              see: 'Amos’s level shows the plate dipping an inch over six feet. A sag like that will show through the ceiling as a visible wave.',
            },
            {
              do: 'Look at a concrete sample on the bench',
              ask: 'A chunk of slab shows rough gravel pockets on its face. What is that?',
              replies: ['Honeycomb, from concrete that was not consolidated', 'Normal texture', 'Paint'],
              right: 0,
              why: 'Honeycomb is where the paste did not fill around the stones. It is a weak, porous surface, and an engineer may have to decide whether to patch it.',
            },
            {
              do: 'Write up what you found',
              see: 'Renata hands you a tag. You write the location, what is wrong, and today’s date, then tie it on the stud. A flagged defect cannot be hidden by accident.',
            },
          ],
          record: 'In your own words: the three steps you take with a defect, in order.',
          after: 'Stop, flag, fix. If every crew did it, a lot of buildings would last longer.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check a concrete quantity you just calculated, and why a rough check comes first.',
          look: ['round', 'estimate', 'units', 'backward', 'twelve'],
          model: 'I round the numbers and estimate the answer in my head first, because it is quick and catches big errors, like leaving inches as inches. Then I check the units and work the answer backward.',
        },
      },
    ],
    recap: [
      'Check numbers four ways: round and estimate first, say the units aloud, work it backward, and have someone else look.',
      'Common defects: bowed studs, deep notches, crown-down joists, sheathing not nailed to studs, honeycomb in concrete, gaps in mortar.',
      'With a defect: stop the work, flag it where everyone sees it, and tell the person who decides, before it is covered.',
      'A found defect is cheap to fix; a hidden one comes back as a crack, a stain or an angry call.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick rough estimate to see whether an exact answer is sensible' },
      { term: 'honeycomb', means: 'rough, stony pockets in concrete where the mix did not fill around the aggregate' },
      { term: 'plumb', means: 'perfectly vertical, as a plumb bob hangs' },
      { term: 'consolidate', means: 'to work concrete into the forms so that it fills every gap' },
      { term: 'flag', means: 'to mark a problem visibly so that nobody covers it by accident' },
    ],
    homework: {
      deed: 'Find three flaws or fine details in a building you can see',
      how: '1. Choose a building you can walk past safely, such as your home, a store or a school. Stay on the sidewalk or in the parts you may enter.\n2. Photograph three things that look like possible defects: a stained wall, a crack, a sagging line, a gap in the mortar, a bowed trim board.\n3. Beside each photo write what you see (not what you think caused it) and what you would want a professional to look at.\n4. Check one number from earlier this unit by rounding first.\n5. Save the page or photos together.',
      link: 'https://www.osha.gov/construction',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm101-9',
    title: 'The pre-pour check and the delivery ticket',
    minutes: 14,
    goals: [
      'Walk a slab through a pre-pour checklist and say go or no-go',
      'Read a concrete delivery ticket and catch a problem on it',
      'Write a short go or no-go message to the person who decides',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Each lesson is one real case, the paper that goes with it, and the message you send at the end. Today: a slab pour.',
        board: {
          title: 'Unit 3: On the Job',
          lines: [
            'One real case a lesson',
            'The real forms and tools of the trade',
            'Safety and standards, always',
            'Then you tell someone the result',
          ],
        },
      },
      { say: 'Here is the case. A homeowner is having a 24 by 24 foot garage slab poured on Friday morning. Thursday afternoon, you are the one walking it.' },
      { say: 'Your job is to say go or no-go. Once the truck starts to discharge, nothing about the ground or the forms can be changed. So you look before it comes.' },
      {
        say: 'Everyone who does this uses a checklist, because a tired person forgets one item and a list does not. Here is mine.',
        board: {
          title: 'Pre-pour checklist',
          lines: [
            'Subgrade: firm, compacted, no mud or standing water',
            'Forms: straight, braced, at the right height',
            'Plastic sheet laid down; rebar or mesh up on chairs',
            'Inspection passed, if the city requires it',
            'Truck path, crew, tools and washout spot ready',
          ],
        },
      },
      { say: 'The plastic sheet is a vapor retarder. It slows ground moisture rising into the slab. The plans give its thickness; you check that it is there.' },
      { say: 'Steel goes in the middle of the slab thickness, not on the dirt. It rides on small plastic or wire supports called chairs, so concrete flows under it.' },
      {
        check: {
          ask: 'The rebar mesh lies flat on the dirt under the plastic. Is this ready for the pour?',
          replies: ['Yes; steel is steel', 'No; it must be lifted on chairs into the slab', 'Yes, if the crew walks it into the concrete', 'No; the mesh should be on top of the forms'],
          right: 1,
          why: 'Steel on the dirt is below the concrete, not in it, so it does little work. Chairs hold it near the middle. Crews who “hook” it up in wet concrete are gambling it ends up in the right place.',
        },
      },
      { say: 'Weather is on the list. Concrete must not go on frozen ground, and in hot sun it sets fast and cracks. The forecast is part of the call.' },
      { say: 'Safety is on the list too. Wet concrete is caustic and burns skin and eyes, so crews wear waterproof gloves, boots and eye protection.' },
      {
        say: 'On pour day the work goes in a fixed order. Everybody on the crew should be able to say it from memory.',
        board: {
          title: 'Pour day, in order',
          lines: [
            '1 Read the ticket; test the slump',
            '2 Place and spread the concrete',
            '3 Screed the top level with a straight board',
            '4 Float and finish the surface',
            '5 Cure it damp for several days',
          ],
        },
      },
      { say: 'Screeding drags a straight board across the forms to level the top. Curing starts when finishing ends, and it gives the slab its strength.' },
      {
        say: 'Friday, the truck arrives with a ticket. The ticket is the truck’s birth certificate: what is in the drum, when it was made, and who made it.',
        board: {
          title: 'A delivery ticket',
          lines: [
            'Supplier, truck number, project, date',
            'Mix: strength, like 3,500 psi, and the slump',
            'Time loaded at the plant',
            'Cubic yards on this load',
            'Water added, if any, and who said so',
          ],
        },
      },
      { say: 'Time loaded matters most. Many specs follow a standard, ASTM C94, and allow about 90 minutes from loading to discharge. Your spec says what yours is.' },
      {
        check: {
          ask: 'The ticket reads loaded 9:05, and the spec limit is 90 minutes. The truck is on site at 9:50. What is true?',
          replies: ['Fine: 45 minutes are left before 10:35', 'Too late; the clock started at 9:50', 'Fine, because time never matters', 'Too late; 90 minutes ended at 9:05'],
          right: 0,
          why: 'The clock runs from loading, not arrival. 9:05 plus 90 minutes is 10:35, so at 9:50 there are 45 minutes left. The crew has to place and finish within that window.',
        },
      },
      { pause: 'Questions about the checklist or the ticket? In a moment you walk a slab and decide go or no-go, so now is the time.' },
      {
        lab: {
          title: 'Walking the slab on Thursday',
          at: 0,
          intro: 'Come to the demonstration table. Amos has the slab laid out in model. Walk it with the checklist, and tell me at the end: go or no-go.',
          steps: [
            {
              do: 'Check the subgrade',
              see: 'The gravel is flat and tamped; no mud, no standing water. A heel print is barely visible when you stamp.',
            },
            {
              do: 'Look at the forms',
              ask: 'One side form has a bow in it, an inch out at the middle, and no stakes. What do you say?',
              replies: ['Not ready; straighten and brace it first', 'Ready; concrete will straighten it', 'Ready; trim the slab later'],
              right: 0,
              why: 'The form shapes the slab’s edge, and heavy concrete will push an unbraced form outward. Fix it before the truck. Afterward the edge cannot be un-poured.',
            },
            {
              do: 'Look at the steel',
              see: 'The mesh sits on chairs about two inches off the plastic, lapped at the joints and tied. It is where the plans say.',
            },
            {
              do: 'Read the weather note on the board',
              ask: 'The note says 28 degrees Fahrenheit at dawn, warming by noon. What does that mean for a morning pour?',
              replies: ['Concrete must not be placed on frozen ground; hold or protect it', 'Nothing; cold helps the cure', 'Add more water to keep it moving'],
              right: 0,
              why: 'Frozen subgrade and early freezing both ruin concrete. A crew either waits, warms the ground, or uses protection. Adding water only weakens it.',
            },
            {
              do: 'Give your call',
              see: 'Renata asks for it in a sentence. You say no-go until the form is braced and the dawn temperature is dealt with, and she writes it in the log.',
            },
          ],
          record: 'In your own words: what makes this a no-go, and what would turn it into a go?',
          after: 'No-go with reasons. That is a sentence an owner can use. It also tells the crew what to fix by morning.',
        },
      },
      {
        solve: {
          title: 'How much to order',
          prompt: 'The slab is 24 ft by 24 ft and 5 inches thick. You add 5% for waste. How many cubic yards do you order, to the nearest tenth?',
          answer: 9.3,
          tolerance: 0.1,
          unit: 'cubic yards',
          hints: [
            'Volume = 24 × 24 × (5 ÷ 12) cubic feet.',
            '24 × 24 = 576 sq ft; × 5/12 = 240 cu ft. Divide by 27, then × 1.05.',
          ],
          solution: '576 sq ft × 5/12 ft = 240 cu ft. 240 ÷ 27 = 8.89 cu yd. With 5% waste: 8.89 × 1.05 = 9.33, so about 9.3 yards. A real order may round to 9.5 or 10 to suit the truck.',
          after: 'About nine and a third. Notice how a thicker slab, five inches, moves the order by a lot.',
        },
      },
      {
        explain: {
          ask: 'Tell me what you check the day before a pour, and why the truck’s ticket needs a time on it.',
          look: ['subgrade', 'forms', 'steel', 'ticket', 'time', 'weather'],
          model: 'I check the subgrade, the forms, the steel on chairs, the weather and the truck path. The ticket needs the loading time because concrete starts to set, and a spec limits how long it can ride before it is placed.',
        },
      },
    ],
    recap: [
      'Before a pour, walk a checklist: firm subgrade, braced forms, plastic sheet, steel on chairs, inspection, weather, and a clear path for the truck.',
      'A delivery ticket shows the mix, the loading time, the volume and any water added; many specs allow about 90 minutes from loading to discharge.',
      'Wet concrete is caustic: gloves, boots and eye protection, and rinse any splash at once.',
      'Report go or no-go in one sentence with the reasons, so the owner and crew know what to fix.',
    ],
    words: [
      { term: 'subgrade', means: 'the prepared soil or gravel a slab is poured on' },
      { term: 'vapor retarder', means: 'a plastic sheet under a slab that slows ground moisture' },
      { term: 'chair', means: 'a small support that holds rebar or mesh up inside the slab' },
      { term: 'delivery ticket', means: 'the paper from a concrete truck: mix, time, volume and water added' },
      { term: 'discharge', means: 'the unloading of concrete from the truck' },
      { term: 'go or no-go', means: 'the decision on whether work is ready to proceed' },
    ],
    homework: {
      deed: 'Write a pre-pour checklist and a go or no-go note for an imaginary slab',
      how: '1. Open a document or notebook page.\n2. Write the eight things you would check before a slab pour, from today’s lesson, in your own words.\n3. Invent a slab (size and thickness) and work out the cubic yards with 5% waste.\n4. Write a three-sentence message, as if to a homeowner, giving your go or no-go and one reason.\n5. Keep it: this is the first page of your work file.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm101-10',
    title: 'The takeoff spreadsheet and the order',
    minutes: 13,
    goals: [
      'Build a simple materials list in a spreadsheet, with waste and rounding',
      'Write an order that a supplier can fill without calling back',
      'Check a delivery against the list, and refuse what is wrong',
    ],
    steps: [
      {
        say: 'Case two. A client wants a shed, 12 by 16 feet. Before anyone cuts a board, somebody makes a list of every board. That somebody is you.',
        board: {
          title: 'The Takeoff and the Order',
          lines: [
            'A takeoff counts what the plans show',
            'A spreadsheet does the arithmetic',
            'An order a supplier can read',
            'A delivery you check before you sign',
          ],
        },
      },
      { say: 'This list is a takeoff, because you take quantities off the plans. CM 201 teaches the long version. Today is the small, honest one.' },
      { say: 'Real contractors do this in Excel or Google Sheets. Either works. A spreadsheet never gets tired, and it changes every number when you change one.' },
      {
        say: 'Set it up as a table, one row for each material. Keep the columns plain, because the supplier and your boss will both read it.',
        board: {
          title: 'The takeoff table',
          lines: [
            'A: Item    B: Size    C: Qty    D: Waste %',
            'E: Order qty    F: Unit    G: Note',
            'Order qty = ROUNDUP(C × (1 + D), 0)',
            'In a sheet:  =ROUNDUP(C2*(1+D2),0)',
            'ROUNDUP always goes to the next whole number',
          ],
        },
      },
      { say: 'Now the shed’s walls. Two walls are 16 feet and two are 12 feet, studs 16 inches on center, and two extra studs at every corner.' },
      {
        say: 'Work it in steps. Each wall’s plain run, then the corners, then the waste. Write each step in a cell, so anyone can follow your work.',
        board: {
          title: 'Studs for the shed',
          lines: [
            '16 ft wall: 16 × 3/4 + 1 = 13   (two walls = 26)',
            '12 ft wall: 12 × 3/4 + 1 = 10   (two walls = 20)',
            'Corners: 4 × 2 extra = 8',
            'Total = 26 + 20 + 8 = 54',
            '10% waste: 54 × 1.10 = 59.4, so order 60',
          ],
        },
      },
      {
        check: {
          ask: 'A takeoff says 54 studs and 10% waste. In the sheet, the order cell is =ROUNDUP(54*1.1,0). What does it return?',
          replies: ['59', '59.4', '60', '64'],
          right: 2,
          why: '54 × 1.1 is 59.4. ROUNDUP with 0 decimals always goes up to the next whole number, so it returns 60. Plain ROUND would give 59, which is short.',
        },
      },
      { say: 'Write size and unit in every row. “Studs” is not an order. “2x4x92-5/8 precut studs, each” is, and suppliers sell exactly that.' },
      { say: 'A precut stud is cut to leave room for the plates in an 8-foot wall, at 92⅝ inches. If you order 8-foot boards instead, someone must cut each one.' },
      { say: 'Keep your assumptions in a note column: studs 16 in on center, 10% waste. Then the next person can change them and see the totals move.' },
      { say: 'Prices are left out on purpose. Pricing the list is what CM 201 teaches. A takeoff with quantities alone is already useful.' },
      {
        say: 'Next, the order. This is the message that goes to the supplier. It is short, clear and complete, so nobody has to ring you with questions.',
        board: {
          title: 'A good order',
          lines: [
            'Who you are, the job and its address',
            'Delivery date and a time window',
            'The list: item, size, quantity, unit',
            'Where to put it, and who will sign',
            'Your phone number',
          ],
        },
      },
      { say: 'Then comes the delivery. The driver hands you a packing slip. Your job is to compare it with your order before you sign anything.' },
      {
        check: {
          ask: 'You count a delivery: the slip says 60 studs, but you count 54. What do you do?',
          replies: ['Sign; the supplier is surely right', 'Note the shortage on the slip before signing, and tell the supplier', 'Refuse the whole truck', 'Sign now and count again tomorrow'],
          right: 1,
          why: 'A signature says everything arrived. Write the shortage on the slip, so the supplier’s own paper records it, and call them. Refusing the whole load is for damage or wrong goods, not a short count.',
        },
      },
      { pause: 'Questions about the spreadsheet or the order message? You are about to receive a delivery at the bench, so ask now.' },
      {
        lab: {
          title: 'Receiving the lumber',
          at: 2,
          intro: 'Come to the materials bench. A lumber delivery has just landed, and the driver wants your signature. You check first.',
          steps: [
            {
              do: 'Read the grade stamp on a board',
              see: 'Each stud has a stamp: the mill, the species group, and a grade mark. The slip and the plans both call for the same grade.',
            },
            {
              do: 'Sight down the first stud',
              ask: 'One stud bows nearly an inch along its length. What do you do?',
              replies: ['Set it aside as rejected; a bowed stud shows in the wall', 'Use it in the longest wall', 'Nail it flat and hope'],
              right: 0,
              why: 'A bowed stud shows through the drywall as a wave. It goes in the reject pile, and the supplier is told. A few culls in a bundle are normal.',
            },
            {
              do: 'Check how the stack was left',
              ask: 'The driver has dumped the bundle on the grass, no cover, and rain is due. What matters here?',
              replies: ['Get it off the ground and under cover', 'Nothing; wood is meant to be outside', 'Stack it tight against the wall'],
              right: 0,
              why: 'Wet lumber twists and shrinks after it is nailed up. Good crews stack lumber on blocks off the ground, flat, and cover it with a tarp.',
            },
            {
              do: 'Count the bundle',
              see: 'You count 54 studs against the 60 on the slip. You write “54 received, 6 short” on the slip before signing.',
            },
          ],
          record: 'In your own words: three things you check when lumber arrives, before you sign.',
          after: 'Grade, straightness, storage, count. That is a receiving check. Cheap to do and expensive to skip.',
        },
      },
      {
        solve: {
          title: 'Sheathing for the shed',
          prompt: 'The shed’s walls are 8 ft high. The four walls make a perimeter of 56 feet. Plywood sheets cover 32 sq ft each, and you add 10% waste. How many sheets do you order, rounding up?',
          answer: 16,
          unit: 'sheets',
          hints: [
            'Wall area = perimeter × height.',
            '56 × 8 = 448 sq ft. Divide by 32, multiply by 1.10, then round up.',
          ],
          solution: '56 ft × 8 ft = 448 sq ft. 448 ÷ 32 = 14 sheets. With 10% waste: 14 × 1.10 = 15.4, rounded up to 16 sheets.',
          after: 'Sixteen. In the sheet that is =ROUNDUP(448/32*1.1,0).',
        },
      },
      {
        note: {
          prompt: 'In your own words: why a takeoff goes in a spreadsheet, and why the order lists size and unit in every row.',
          example: 'A spreadsheet redoes every total when one number changes and shows how I got each figure. Size and unit make an order clear enough that the supplier cannot guess wrong.',
        },
      },
    ],
    recap: [
      'A takeoff counts what the plans show; a spreadsheet with item, size, quantity, waste and order columns does the arithmetic and shows the steps.',
      'ROUNDUP(quantity × (1 + waste), 0) gives the whole number to order, and a stud count is length × 3/4 plus 1, plus corners and openings.',
      'A good order names the job, delivery time, full list with sizes and units, where to put it, and a phone number.',
      'On delivery, check grade, straightness, storage and count against the slip; write any shortage on it before you sign.',
    ],
    words: [
      { term: 'takeoff', means: 'the list of material quantities taken off the plans' },
      { term: 'ROUNDUP', means: 'the spreadsheet function that rounds a number up to a set number of places' },
      { term: 'precut stud', means: 'a stud cut to leave room for plates in an 8-foot wall, about 92⅝ inches' },
      { term: 'packing slip', means: 'the paper with a delivery that lists what the supplier says it brought' },
      { term: 'cull', means: 'a board too bowed, split or damaged to use' },
    ],
    homework: {
      deed: 'Build a takeoff in a spreadsheet for a small shed or a fence',
      how: '1. Open Google Sheets (free with a Google account) or any spreadsheet.\n2. Make columns for Item, Size, Qty, Waste %, Order qty, Unit.\n3. Take off a small project of your choice on paper: a 12×16 shed’s studs and sheathing as in class, or a 40 ft fence’s posts and rails.\n4. Use ROUNDUP for the order column.\n5. Write a six-line order message to a supplier under the table.\n6. Save or screenshot the sheet.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm101-11',
    title: 'The daily report and the safe site',
    minutes: 13,
    goals: [
      'Spot the common site hazards and the standard fix for each',
      'Set a ladder safely and say why the rule is what it is',
      'Write a daily report a project manager would trust',
    ],
    steps: [
      {
        say: 'Case three. It is Tuesday on the house job. You are the apprentice who gets asked: what happened on site today? Answer with a daily report.',
        board: {
          title: 'The Daily Report and Safety',
          lines: [
            'Hazards first: look, then fix',
            'Ladders and edges',
            'Wet concrete, dust and noise',
            'The daily report: facts, in order',
          ],
        },
      },
      { say: 'Safety comes first, because nothing else matters if someone is hurt. In the U.S., OSHA writes the construction rules, called Part 1926.' },
      { say: 'Fall protection is the big one. On a construction site, a worker six feet or more above a lower level needs a guardrail, a net or a harness. Six feet.' },
      { say: 'Do not hear these rules as chores. Each exists because someone was once hurt. Skipping one bets a body against ten minutes.' },
      {
        say: 'Falls are the leading cause of death in construction. So the first thing a good super does in the morning is look up and out, at edges and ladders.',
        board: {
          title: 'Hazards to spot',
          lines: [
            'Open edge or hole: guardrail or cover',
            'Ladder: set at 4 to 1, top 3 ft above the landing',
            'Damaged cord or tool: tag it and take it out',
            'Wet concrete: gloves, boots, eye protection',
            'Everyone: hard hat, boots, eye protection',
          ],
        },
      },
      { say: 'The ladder rule is simple: one foot out for every four feet up. And the top reaches three feet past the edge you step onto.' },
      {
        check: {
          ask: 'A ladder leans on a wall at a point 12 feet up. How far from the wall should its foot be?',
          replies: ['1 foot', '3 feet', '6 feet', '12 feet'],
          right: 1,
          why: 'The 4-to-1 rule: one foot out for every four feet up. 12 ÷ 4 is 3 feet. Too close and it tips backward; too far and the feet slide out.',
        },
      },
      { say: 'Dust, noise and chemicals matter as well. Every product on a site has a safety data sheet, an SDS, in 16 sections, and you can ask for it.' },
      {
        say: 'The SDS for portland cement tells a worker what to wear and what to do after a splash. Read its first-aid and protection sections.',
        board: {
          title: 'Wet concrete safety',
          lines: [
            'Waterproof gloves and boots',
            'Eye protection, always',
            'Rinse a splash at once with clean water',
            'Wash skin before eating; change soaked clothes',
            'Read the SDS for the product in use',
          ],
        },
      },
      { say: 'Many sites hold a toolbox talk: a five-minute huddle at the start of a shift about one hazard. The whole crew gets a reminder daily.' },
      {
        check: {
          ask: 'A worker splashes wet concrete in an eye. What is the right first step?',
          replies: ['Rub it clean with a sleeve', 'Rinse with plenty of clean water right away and get medical help', 'Wait to see if it stings', 'Wipe it with a dry cloth'],
          right: 1,
          why: 'Wet concrete is highly alkaline and keeps burning until it is flushed out. Rinsing at once with clean water, and getting medical help, is the standard first aid. Rubbing makes it worse.',
        },
      },
      {
        say: 'Now the report itself. A daily report is a short factual record of one day. If a dispute comes up months later, it may be the best evidence there is.',
        board: {
          title: 'A daily report',
          lines: [
            'Date, weather, who was on site',
            'Work done, by area, in order',
            'Deliveries and inspections',
            'Problems, delays, safety notes',
            'Plan for tomorrow',
          ],
        },
      },
      { say: 'Dates and times matter in a report. “Concrete delivered 10:15, placed by 11:40” is the kind of line that settles an argument a year later.' },
      { say: 'Write facts, not feelings. “Framed north wall, crew of 4” is good. “Crew was slow” is an opinion. A reader should be able to check each line.' },
      { pause: 'Questions on the hazards, the ladder rule or the report? You will do a safety walk next, so ask now.' },
      {
        lab: {
          title: 'A morning safety walk',
          at: 1,
          intro: 'Come to the house frame. Renata is doing her morning walk, and she wants you to find the hazards. There are four of them.',
          steps: [
            {
              do: 'Look at the second-floor edge',
              ask: 'The edge has no guardrail and sits at ten feet. What is your call?',
              replies: ['Stop work there until a guardrail goes up', 'Carry on; the crew is careful', 'Put a sign up and keep working'],
              right: 0,
              why: 'Six feet or more with no fall protection is a violation, and it is also how people die. Work stops until the guardrail, net or harness is in place.',
            },
            {
              do: 'Look at the ladder',
              ask: 'A ladder leans on that edge with its foot at 1 foot from the wall, and the top reaches exactly to the edge. What is wrong?',
              replies: ['Too steep to be stable; foot is too close and it must extend 3 ft', 'Nothing; it is a ladder', 'It should be flat on the ground'],
              right: 0,
              why: 'At 10 feet the foot should be 2½ feet out, not 1. The top must extend 3 feet above the edge so a worker can step on and off safely.',
            },
            {
              do: 'Look at the cord on the saw',
              see: 'The extension cord has a gash through its insulation, and bare copper shows. You tag it, set it aside, and Renata gets a new one.',
            },
            {
              do: 'Look at who is wearing what',
              ask: 'One worker is cutting boards with no eye protection. What do you do?',
              replies: ['Stop it and hand over safety glasses', 'Note it for the report tomorrow', 'Ignore it; he is experienced'],
              right: 0,
              why: 'Eye injuries happen in an instant and stay for life. Stopping the cut and putting on glasses costs ten seconds. The report can mention it after.',
            },
          ],
          record: 'In your own words: the four hazards and what you did about each, in the order you found them.',
          after: 'Four hazards, four fixes. Good crews find them before OSHA does.',
        },
      },
      {
        solve: {
          title: 'Setting a ladder',
          prompt: 'The top of a ladder will touch a wall 16 feet above the ground. By the 4-to-1 rule, how far from the wall, in feet, should the ladder’s foot be?',
          answer: 4,
          unit: 'feet',
          hints: [
            'One foot out for every four feet up.',
            '16 ÷ 4.',
          ],
          solution: 'The 4-to-1 rule says the base sits one foot out for every four feet of height. 16 ÷ 4 = 4 feet. A ladder to a roof edge must also extend 3 feet above it.',
          after: 'Four feet. A ladder at a good angle is steady; one too steep or too shallow is how people get hurt.',
        },
      },
      {
        note: {
          prompt: 'Write the first four lines of your own daily report for a day on a build, using only facts.',
          example: 'Tuesday, clear, 55 degrees. Crew of 4. Framed north wall, set 9 studs. Concrete delivered at 10:15, 6 yards. No injuries.',
        },
      },
    ],
    recap: [
      'OSHA’s construction rules call for fall protection at six feet or more above a lower level; check edges, holes and ladders before work starts.',
      'A ladder sits one foot out for every four feet up, and its top reaches three feet above the landing.',
      'Wet concrete burns and a splash is rinsed at once; every product has an SDS, and many crews open the day with a toolbox talk.',
      'A daily report records date, weather, crew, work, deliveries, problems and tomorrow’s plan, in facts a reader can check.',
    ],
    words: [
      { term: 'OSHA', means: 'the U.S. agency that sets and enforces workplace safety rules' },
      { term: 'fall protection', means: 'guardrails, nets or harnesses that stop a worker falling from a height' },
      { term: 'SDS', means: 'safety data sheet: the 16-section paper that comes with a product and lists its hazards' },
      { term: 'toolbox talk', means: 'a short crew meeting on one safety topic at the start of a shift' },
      { term: 'daily report', means: 'a short factual record of one day’s work on a site' },
      { term: 'PPE', means: 'personal protective equipment, such as a hard hat, glasses and gloves' },
    ],
    homework: {
      deed: 'Write a one-page daily report for a day of your own work or a project',
      how: '1. Think of a day when you built, fixed or cleaned something, or simply watched a build from the sidewalk.\n2. Write a daily report with these headings: date, weather, who was there, work done, deliveries, problems, safety notes, plan for tomorrow.\n3. Keep every line a fact you could check. If you did not see it, leave it out.\n4. Read the OSHA construction page and add one safety rule you did not know.\n5. Save the page.',
      link: 'https://www.osha.gov/construction',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm101-12',
    title: 'Inspections, the punch list and the handoff',
    minutes: 13,
    goals: [
      'Say what inspectors check and when, and what to do after a fail',
      'Build a punch list and work it to done',
      'Write a short handoff message to an owner or inspector',
    ],
    steps: [
      {
        say: 'Case four, the last of the job. A framing inspection has failed, and then comes the final walk. Here is how a good builder handles both.',
        board: {
          title: 'Inspection to Handoff',
          lines: [
            'Inspections happen before cover',
            'A fail is a list, not a disaster',
            'The punch list: final small fixes',
            'The handoff message and the paperwork',
          ],
        },
      },
      { say: 'Inspections are the city’s check. A building must pass at stages, and each one has to be passed before the next layer covers the work.' },
      {
        say: 'The stages follow the order you learned in unit one. Each is a hold point: nothing is covered until the inspector has seen it.',
        board: {
          title: 'The inspection sequence',
          lines: [
            'Footing, before concrete is poured',
            'Foundation and slab steel',
            'Framing and rough-ins, before insulation',
            'Insulation, before drywall',
            'Final, before anyone moves in',
          ],
        },
      },
      { say: 'The inspector’s rules come from a building code. For houses, most of the U.S. uses a version of the International Residential Code, the IRC.' },
      { say: 'Local governments adopt and change it. Check your own city’s version, and ask the building department when unsure. They like being asked.' },
      {
        check: {
          ask: 'A crew wants to hang drywall tomorrow, but the framing inspection has not happened. What should the superintendent do?',
          replies: ['Hang it; the inspector will understand', 'Hold the drywall until framing and rough-ins pass', 'Hang half and inspect the rest', 'Ask the inspector to look after the drywall'],
          right: 1,
          why: 'Inspections exist to see work before it is hidden. Covering uninspected work can force the crew to tear the drywall back out, and some cities fine for it.',
        },
      },
      { say: 'Now the fail. The inspector finds a notched stud and missing nails in a wall panel, and leaves a correction notice. Breathe: this is routine.' },
      {
        say: 'Here is the road from a failed inspection back to a pass. Follow it in order and nobody is left guessing what happened.',
        board: {
          title: 'Fail to reinspection',
          lines: [
            '1 Read the correction notice slowly',
            '2 Fix each item the notice lists',
            '3 Photograph each fix, before and after',
            '4 Call or write for a reinspection',
            '5 Keep the notice and the pass on file',
          ],
        },
      },
      { say: 'A correction notice is a list. Fix each item, photograph it, and call for a reinspection. Argue only if you honestly think the list is wrong.' },
      {
        say: 'A tidy way to track that is a punch list: every small item to finish or fix, who owns it, and when it is done. Final walks use the same tool.',
        board: {
          title: 'A punch list',
          lines: [
            'Item and exact location',
            'What is wrong, in a few words',
            'Who will fix it',
            'Date done, and who checked',
            'A photo before and a photo after',
          ],
        },
      },
      { say: 'Write each item so a stranger can act: “Bath, north wall, stud 4: notch too deep, nail a full board beside it.” Not “check bathroom.”' },
      {
        check: {
          ask: 'Which punch-list item is written so a stranger could act on it?',
          replies: ['Fix the kitchen', 'Kitchen: cabinet door 3 left of the sink does not close, adjust the hinge', 'Doors off, check them', 'Customer complained about the room'],
          right: 1,
          why: 'It names the place, the problem and the fix. The others are vague, so somebody has to come and ask what is meant. A good item needs no questions.',
        },
      },
      { say: 'At the end comes the handoff: the final inspection, the certificate of occupancy, warranty papers and a walk with the owner.' },
      { say: 'Be honest at the handoff about anything still open. An owner who is told on day one forgives a lot; one who finds it later forgives nothing.' },
      { pause: 'Questions on the inspections or the punch list? You are about to write the message that closes out a failed inspection, so ask now.' },
      {
        code: {
          title: 'The message after the fix',
          kind: 'write',
          prompt: 'Write an email (50 to 130 words) to the building inspector: you have fixed the notched stud and the nailing, the framing is ready for reinspection, and you ask for a time.',
          starter: 'Hi,',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names the notched stud', uses: 'stud', flags: 'i' },
            { name: 'Mentions the nailing', uses: 'nail', flags: 'i' },
            { name: 'Asks for a reinspection', uses: 're-?inspect', flags: 'i' },
            { name: 'Gives the job or address', uses: 'address|job|lot|street|house', flags: 'i' },
            { name: 'Thanks the inspector', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Say who you are and which job it is, with its address or lot, in the first line.',
            'Say what was on the correction notice, say each fix is done, then ask when the reinspection can happen. Thank them at the end.',
          ],
          solution: 'Hello, this is Sam Rivera, the builder on the Maple Street house job, lot 14. Your correction notice listed a notched stud in the north wall and loose nailing on the shear panel. The stud has been sistered with a full-length board, and the panel is now nailed on the edge spacing the plans call for. Photos are attached. The framing is ready for reinspection. Could you let me know the earliest time you can come by? Thank you for your help.',
          review: 'The professor looks for: who and which job in the opening, each fix named, a clear request for a time, a polite close, and no excuses.',
          after: 'That is an email an inspector wants to get: clear, short, and ready to act on.',
        },
      },
      {
        solve: {
          title: 'The punch list pace',
          prompt: 'A punch list has 36 items. By noon the crew has finished 12 items in 3 working hours. At the same pace, how many more hours will the rest take?',
          answer: 6,
          unit: 'hours',
          hints: [
            'First find how many items are left.',
            '24 items are left. The crew does 4 items an hour (12 ÷ 3).',
          ],
          solution: 'Items left: 36 − 12 = 24. Pace: 12 items ÷ 3 hours = 4 an hour. Time left: 24 ÷ 4 = 6 hours.',
          after: 'Six hours. Notice that a real list always has surprises, so an honest builder says “about a day.”',
        },
      },
      {
        explain: {
          ask: 'Explain what an inspection hold point is, and what you do when work fails one.',
          look: ['inspection', 'before', 'cover', 'fix', 'list', 'reinspect'],
          model: 'A hold point is a stage where work must be inspected before it is covered. If it fails, I take the correction notice as a list, fix each item, photograph the fixes and call for a reinspection.',
        },
      },
    ],
    recap: [
      'Inspections come at hold points, before footings are poured and before framing, insulation and drywall are covered, ending in a final.',
      'The inspector uses your city’s adopted building code, usually a version of the IRC for houses; ask the building department when unsure.',
      'A failed inspection is a correction list: fix each item, photograph it and request a reinspection.',
      'A punch list names item, place, problem, owner and date, and the handoff message is short, honest and clear about what is left.',
    ],
    words: [
      { term: 'hold point', means: 'a stage of work that must be inspected before it is covered' },
      { term: 'correction notice', means: 'an inspector’s list of items that must be fixed before work goes on' },
      { term: 'reinspection', means: 'a second visit by the inspector to check that the fixes were made' },
      { term: 'IRC', means: 'the International Residential Code, the model building code for houses in much of the U.S.' },
      { term: 'punch list', means: 'the list of small defects and unfinished items to close out at the end' },
      { term: 'handoff', means: 'the final delivery of a finished job to the owner, with its papers' },
    ],
    homework: {
      deed: 'Make a punch list of ten real items in a room or building',
      how: '1. Choose a room you live in or a space you are allowed to be in.\n2. Walk it slowly and find ten small things to fix or finish: a loose cover plate, a sticking door, a crack, a stain.\n3. Write each as a punch-list item with place, problem and proposed fix.\n4. Photograph each item.\n5. Fix at least one that is safe and easy (nothing electrical, gas or structural), and photograph the after.\n6. Look up your city’s building department page and note one inspection it lists.',
      link: 'https://codes.iccsafe.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm101-13',
    title: 'Your project: plan a building survey',
    minutes: 13,
    goals: [
      'Pick a real building you may study and write down what you will cover',
      'Say what a survey is, and what it is not',
      'Make a plan for four sittings and the kit you need',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will make one real thing and keep it: a building survey binder for a building you can actually reach.',
        board: {
          title: 'Unit 4: Your Project',
          lines: [
            'The Building Survey Binder',
            '13 Plan it     14 Do it',
            '15 Check and improve it',
            '16 Finish it and show it',
            'Homework is each step, in real life',
          ],
        },
      },
      { say: 'A survey is a careful record of what a building is made of and what shape it is in. Unit one tells you what it is; unit two does the numbers.' },
      { say: 'You will use unit three for the paper: a checklist, a quantity table, a short report. By the end you hold a binder an employer would recognize.' },
      {
        say: 'First, the choice: one building. Best is your own home, garage or shed. Otherwise a place you have permission for, or one seen from the sidewalk.',
        board: {
          title: 'Choosing your building',
          lines: [
            'Your home, garage or shed: easiest',
            'A friend’s or relative’s, with permission',
            'A public building, from the street or open areas',
            'Small is better than big: a house, not a mall',
            'Never trespass, never climb',
          ],
        },
      },
      { say: 'Now the part that matters for safety and honesty. This is a learner’s survey, not a home inspection. A licensed inspector does that; you are not one.' },
      { say: 'So you record what you see and measure. You do not say a building is safe or unsafe, and you never promise a problem is minor. You say who to ask.' },
      {
        check: {
          ask: 'Which survey sentence stays inside what a student may say?',
          replies: ['The foundation is cracked and the house is unsafe', 'North wall: a vertical crack about a foot long near the corner; a professional should look', 'The crack is nothing to worry about', 'This house will collapse within a year'],
          right: 1,
          why: 'It reports what you saw and measured and points to a professional. The others claim to know the cause, the risk or the future, and a student cannot know those.',
        },
      },
      { say: 'Next is scope: the list of what you will cover. Small and clear beats big and vague. For a house, mine is foundation, walls, roof and drainage.' },
      {
        say: 'Here is a scope that fits four sittings of homework. Copy it, or trim it to suit your building and your time.',
        board: {
          title: 'The survey’s scope',
          lines: [
            'Foundation: type and what shows above ground',
            'Walls: frame and covering you can identify',
            'Roof: shape, covering, eaves, gutters, from the ground',
            'Water: where ground and downspouts drain',
            'One quantity: such as wall area, with a method',
          ],
        },
      },
      { say: 'The kit is cheap. A phone for photographs, a tape measure, a notebook or a laptop, a flashlight and a pencil. Add a level if you own one.' },
      { say: 'Date every page of the binder and put your initials on it. Dated pages are what make a record believable, to you and to anyone who reads it later.' },
      { say: 'Keep your feet on the ground. No roofs, no ladders onto roofs, no crawlspaces or attics you cannot walk into safely, nothing electrical opened.' },
      {
        check: {
          ask: 'You want a closer look at your garage roof. What is the safe plan?',
          replies: ['Climb up a ladder for a quick look', 'Look from the ground with phone zoom, and write “seen from the ground”', 'Walk on the roof while it is dry', 'Ask a friend to hold the ladder'],
          right: 1,
          why: 'Falls are the leading cause of death in construction, and a roof is where many happen. A learner has no fall protection or training. Looking from the ground and saying so is honest and safe.',
        },
      },
      {
        say: 'Plan the four sittings now, so each is one lesson’s homework and each ends with something you can show. Here is the shape.',
        board: {
          title: 'Four sittings',
          lines: [
            '1 Plan: choose, scope, checklist, sketch',
            '2 Do: walk, measure, photograph, record',
            '3 Check: verify, fix, reword findings',
            '4 Finish: summary, binder, résumé line',
            'Each sitting: 30 to 45 minutes',
          ],
        },
      },
      { pause: 'Questions on the choice of building or on what a survey is not? You are about to write your scope in words, so ask now.' },
      {
        code: {
          title: 'Write your scope',
          kind: 'write',
          prompt: 'In 40 to 110 words, name your building, say who owns it or who gave permission, list what you will cover and say you will photograph it. Say it is a learner’s survey, not an inspection.',
          starter: 'My building is',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names a building', uses: 'house|apartment|garage|shed|building|school|barn|store', flags: 'i' },
            { name: 'Says whose it is or who allowed it', uses: 'own|permission|allowed|parents|landlord|public', flags: 'i' },
            { name: 'Says it will be photographed', uses: 'photo', flags: 'i' },
            { name: 'Says it is not an inspection', uses: 'not (a|an) .{0,20}inspect|learner', flags: 'i' },
            { name: 'Names at least one thing it will cover', uses: 'foundation|wall|roof|drain', flags: 'i' },
          ],
          hints: [
            'Start with your building and why you may study it, as in: I will survey my family’s garage, which we own.',
            'Then list what you will look at, say you will photograph each part, and end with a sentence that this is a learner’s survey, not an inspection.',
          ],
          solution: 'I will survey our family’s detached garage, which my parents own and have said I may study. I will cover the foundation I can see above ground, the walls and their covering, the roof shape and gutters from the ground, and where the water drains. I will photograph each part and measure the walls to work out their area. This is a learner’s survey, not an inspection, and I will name anything that needs a professional.',
          review: 'The professor looks for: a specific, safe building, clear permission, a short list of things to cover, and an honest line about what a learner’s survey is.',
          after: 'That is a scope someone else could hold you to. It keeps you safe, and it keeps your binder finishable.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why a small, clear scope is better than a big one, and what you will not do in this survey.',
          example: 'A small scope can be finished and checked in four sittings. I will not climb, open anything electrical, or say that a building is safe or unsafe.',
        },
      },
    ],
    recap: [
      'The project is a building survey binder: a record of what one real building is made of and what shape it is in, done in four sittings.',
      'Choose a small building you own or may study, and never trespass or climb.',
      'This is a learner’s survey, not an inspection: record what you see and measure, and name who to ask for anything more.',
      'A scope lists foundation, walls, roof, drainage and one quantity, and each sitting ends with something you can show.',
    ],
    words: [
      { term: 'survey', means: 'a careful record of what a building is made of and its condition' },
      { term: 'scope', means: 'the list of what a piece of work will and will not cover' },
      { term: 'binder', means: 'the folder of your photos, notes, numbers and report' },
      { term: 'learner’s survey', means: 'a record made by a student, not a licensed inspection' },
      { term: 'permission', means: 'the owner’s agreement that you may study the building' },
    ],
    homework: {
      deed: 'Choose your building, write your scope, and make a checklist and a sketch',
      how: '1. Choose the building and, if it is not yours, get the owner’s okay (a text message is enough, keep it).\n2. Write your scope in 40 to 110 words, as in class.\n3. Make a one-page checklist from the scope board: foundation, walls, roof, water, one quantity.\n4. Draw a rough floor-plan sketch of the outline of the building and mark the north side.\n5. Collect your kit: phone, tape, notebook, flashlight.\n6. Start a folder, on paper or a computer, called Building Survey Binder, and put these pages in it.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm101-14',
    title: 'Your project: walk, measure and record',
    minutes: 14,
    goals: [
      'Walk a building in a fixed order and record what you can identify',
      'Measure walls and roof and turn them into areas',
      'Photograph and label evidence so someone else can follow it',
    ],
    steps: [
      {
        say: 'Today you do the survey. The trick is a fixed route, the same every time, so nothing gets skipped and every photo has a place.',
        board: {
          title: 'The Walk',
          lines: [
            'Start at the front, go round clockwise',
            'Ground up: grade, foundation, walls, roof edge',
            'Photograph each wall straight on',
            'Measure, then write it down at once',
            'Stay on the ground, stay on the route',
          ],
        },
      },
      { say: 'Begin at the front and walk clockwise round the building. Name each face by its compass side, so your notes stay clear.' },
      { say: 'At each side start low. Look at the ground against the wall: is it sloping away, is there a puddle, where does the downspout empty?' },
      {
        say: 'Then the foundation. What shows above ground tells you the type: a concrete slab edge, a low wall with vents, or a taller wall with a basement window.',
        board: {
          title: 'What you can identify',
          lines: [
            'Foundation: slab edge, short wall with vents, basement',
            'Walls: wood siding, brick, stucco, block, vinyl',
            'Roof: gable, hip, flat; shingles, metal, tile',
            'Water: gutters, downspouts, grade',
            'Write “not visible” for what you cannot see',
          ],
        },
      },
      { say: 'Write “not visible” whenever you cannot tell. A survey full of honest gaps is better than one full of guesses, and employers can tell the difference.' },
      {
        check: {
          ask: 'You cannot see the foundation because mulch and bushes hide the base of the wall. What do you write?',
          replies: ['Slab on grade', 'Foundation not visible (covered by mulch and plants)', 'Crawlspace', 'Basement, probably'],
          right: 1,
          why: 'You may not guess a hidden fact. “Not visible,” with the reason, tells the next reader exactly what you did and did not see.',
        },
      },
      { say: 'Write as you go. Memory fades fast, and a note made at the wall is worth three made later in the car.' },
      { say: 'Now measure. Run the tape along the base of each wall and record its length. Record the height too, from the ground to the eave.' },
      { say: 'Height is hard to tape from the ground. Count courses of siding or brick, or use a door as a known height, and say it is an estimate.' },
      { say: 'Watch for change. The same siding on every side is one thing; a change halfway along may mark an addition built at another time.' },
      {
        say: 'Keep one page for each side of the building, in the same layout every time. It makes gaps easy to see and notes easy to find.',
        board: {
          title: 'One side, one page',
          lines: [
            'Side and date, with your initials',
            'Ground: slope, puddles, downspouts',
            'Foundation: type, or “not visible”',
            'Wall: covering, length, height (estimated?)',
            'Photos taken here, by number',
          ],
        },
      },
      {
        say: 'Photos are evidence. Number them, face the wall straight on, and write what each shows. Then someone else can follow your trail.',
        board: {
          title: 'Labeling evidence',
          lines: [
            '01 north wall, full face, straight on',
            '02 north wall, close-up, crack at corner',
            '03 downspout, empty onto the lawn',
            'Name the file or write the number on the page',
            'One idea a photo; add a tape in the frame',
          ],
        },
      },
      { say: 'The roof comes last, from the ground. Note its shape and covering, and whether the gutters hang straight and reach the downspouts.' },
      {
        check: {
          ask: 'A wall measures 22 ft long with a tape. You counted 24 courses of siding at about 4 inches. How do you record the height?',
          replies: ['Exactly 8 ft', 'About 8 ft, estimated by counting courses', 'Unknown', '8 ft, measured with a tape'],
          right: 1,
          why: '24 courses × 4 inches is 96 inches, or 8 feet, but you counted rather than taped it. Writing “estimated” with the method keeps the number honest.',
        },
      },
      { pause: 'Questions on the route, the notes or the photos? You will rehearse a survey at the frame first, then do the sums, so ask now.' },
      {
        lab: {
          title: 'A survey at the frame',
          at: 1,
          intro: 'Come to the house frame. Treat it as your own survey: walk it in order and record. Renata will play the owner and read your notes.',
          steps: [
            {
              do: 'Stand at the front and record the foundation',
              ask: 'A thickened concrete edge shows above the soil, with no vents. What type do you record?',
              replies: ['Slab on grade', 'Basement', 'Crawlspace with vents'],
              right: 0,
              why: 'A slab edge with no vents and no basement window points to a slab on grade. If you cannot be sure, you write what you see and that it is probably a slab.',
            },
            {
              do: 'Walk clockwise to the next side and measure',
              see: 'The tape reads 20 feet along the east wall. You write: east wall, 20 ft, measured, with the date.',
            },
            {
              do: 'Estimate the height of the wall',
              ask: 'You count 36 courses of siding at about 4 inches each. What height do you write?',
              replies: ['About 12 feet, estimated', 'Exactly 8 feet', 'Unknown, so leave it blank'],
              right: 0,
              why: '36 courses × 4 inches is 144 inches, or 12 feet. Mark it “estimated” since you counted rather than taped it. Writing the method makes the number honest.',
            },
            {
              do: 'Photograph and label the crack at the corner',
              see: 'You take a straight-on photo with the tape beside the crack, write “02 north wall, crack at corner, about 12 inches”, and move on without guessing at the cause.',
            },
          ],
          record: 'In your own words: your route round a building and how you label each photo.',
          after: 'Route, numbers, labels, honest gaps. That is a survey a stranger can trust.',
        },
      },
      {
        solve: {
          title: 'Wall area of a garage',
          prompt: 'A garage measures 20 ft by 22 ft, with walls 8 ft high. Ignoring doors and windows, what is the total area of all four walls?',
          answer: 672,
          unit: 'square feet',
          hints: [
            'First find the perimeter: 2 × (20 + 22).',
            'Perimeter is 84 ft. Multiply by the wall height of 8 ft.',
          ],
          solution: 'Perimeter = 2 × (20 + 22) = 84 ft. Area = 84 × 8 = 672 sq ft. Subtracting door and window openings would be a refinement; many estimators leave them in.',
          after: 'Six seventy-two. Write that number with its method beside it.',
        },
      },
      {
        solve: {
          title: 'Roofing squares',
          prompt: 'A gable roof has two planes, each 22 ft long and 13 ft up the slope. How many roofing squares, at 100 sq ft each, to one decimal place?',
          answer: 5.7,
          tolerance: 0.1,
          unit: 'squares',
          hints: [
            'One plane is 22 × 13 square feet.',
            'Two planes is 572 sq ft. Divide by 100.',
          ],
          solution: 'One plane: 22 × 13 = 286 sq ft. Two planes: 572 sq ft. 572 ÷ 100 = 5.72 squares, or 5.7. A real order would add waste.',
          after: 'Five point seven. That is the same arithmetic you did in unit one, now on a real roof.',
        },
      },
      {
        note: {
          prompt: 'Write three observations about your own building, each with what you saw, where, and how you know.',
          example: 'North wall: vertical wood siding, painted, seen from the yard, photo 01. Foundation: not visible on the east side, covered by shrubs.',
        },
      },
    ],
    recap: [
      'Walk the building in a fixed order, clockwise from the front, ground up, naming each side by its compass direction.',
      'Record what you can identify; write “not visible” for what you cannot, and never guess a hidden fact.',
      'Measure each wall, mark estimates as estimates, and turn lengths into areas with a shown method.',
      'Number and label every photo, straight on, one idea each, so someone else can follow your trail.',
    ],
    words: [
      { term: 'clockwise', means: 'in the direction a clock’s hands turn; used for a steady route round a building' },
      { term: 'not visible', means: 'the honest note for something you cannot see or check' },
      { term: 'course', means: 'one horizontal row of siding, brick or block' },
      { term: 'perimeter', means: 'the distance round the outside of a shape' },
      { term: 'evidence', means: 'a photo or measurement that backs up a statement in your report' },
    ],
    homework: {
      deed: 'Do the survey: walk, measure, photograph and record your building',
      how: '1. Use your checklist from last time. Wear sturdy shoes and stay on the ground.\n2. Walk the building clockwise from the front. At each side record the foundation, the wall covering, the roof edge, the gutters and the drainage.\n3. Measure each wall’s length with a tape, and estimate its height by counting courses or using a door.\n4. Take at least 12 numbered photos and write a line for each.\n5. Work out the wall area and, if you can see the roof shape, an estimate of its area. Show your steps.\n6. Put it all in your binder, in order.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm101-15',
    title: 'Your project: check it, reword it, improve it',
    minutes: 13,
    goals: [
      'Check each claim against a second source or a second method',
      'Rewrite a finding so it states evidence and a next step',
      'Ask a reader to test your binder and fix what they find',
    ],
    steps: [
      {
        say: 'You have a pile of notes. Today we turn them into something trustworthy. A report is only as good as its weakest claim, so we test every claim.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Sort each claim: saw it, measured it, assumed it',
            'Check it a second way',
            'Reword findings: evidence, then next step',
            'Ask someone to read it cold',
          ],
        },
      },
      { say: 'Start by sorting. Go through your notes and mark each line one of three ways: I saw it, I measured it, or I assumed it. Assumptions are the danger.' },
      { say: 'Sorting also tells you where to spend effort. Put it into the assumptions that your numbers and findings depend on most.' },
      {
        say: 'Then you give each claim a second check. Here are four that work on almost any building, and each is cheap.',
        board: {
          title: 'Second checks',
          lines: [
            'Public records: many county sites list year built',
            'Measure twice, or by a second route',
            'Round and estimate, as in unit two',
            'Compare to a photo taken another day',
            'If two sources disagree, write both',
          ],
        },
      },
      { say: 'Many county assessor sites list a building’s year built and construction type. It is a second source, though not a perfect one. Say which you used.' },
      {
        check: {
          ask: 'Your note says the roof is metal, but you only saw it from far away. What is the best fix?',
          replies: ['Leave it; it looks metal', 'Mark it as an estimate and look again closer, or write “appears to be metal”', 'Delete the roof section', 'Write that the roof is perfect'],
          right: 1,
          why: 'An honest hedge, “appears to be,” fits what you saw. A better look turns the guess into a fact. Deleting the section throws away useful work, and calling it perfect is a new unsupported claim.',
        },
      },
      { say: 'Hedges are not weakness. “Appears to be,” “about” and “not visible” are how careful people write, and readers trust them more for it.' },
      { say: 'Now numbers. Work each one backward, round and estimate it, and check the units, exactly as you practised in lesson eight. Fix every one that fails.' },
      { say: 'Next, the findings. A finding is something you noticed that a reader might act on. The worst are vague, scary or sure of an unproved cause.' },
      {
        say: 'A good finding has three parts, in order. Say what you saw and where. Say how you know. Say what the reader should do about it.',
        board: {
          title: 'A finding, in three parts',
          lines: [
            'Saw: what and where, in plain words',
            'Know: photo number or measurement',
            'Next: who should look, or what to monitor',
            'No causes, no guarantees, no scare words',
            'One finding, one paragraph',
          ],
        },
      },
      {
        check: {
          ask: 'Which finding follows the three-part pattern?',
          replies: ['The wall is rotten', 'South wall: soft, dark siding by the downspout (photo 07); ask a pro to look', 'Water ruined the wall', 'Probably termites'],
          right: 1,
          why: 'It says what and where, points to the evidence, and names a next step. It claims no cause. “Rotten,” “ruined” and “termites” all assert things a student has not shown.',
        },
      },
      { say: 'If two sources disagree, do not pick one quietly. Write both, say which you trust and why, and let the reader see the gap.' },
      {
        say: 'When your reader finishes, ask three or four questions. Their answers show exactly where the binder is weak.',
        board: {
          title: 'Cold-read questions',
          lines: [
            'What is this building?',
            'What is the one finding that matters most?',
            'What did I not make clear?',
            'Where did you get stuck?',
            'Fix what they could not follow',
          ],
        },
      },
      { say: 'Now give it to someone else. A friend or family member who is not in the class reads your binder cold. Where they get stuck, you rewrite.' },
      { pause: 'Questions about checking claims or the three parts of a finding? You will fix a weak finding in a moment, so ask now.' },
      {
        code: {
          title: 'Reword the finding',
          kind: 'write',
          prompt: 'Rewrite this weak finding in 35 to 90 words, in three parts: what and where, how you know (a photo number), and what to do next. Avoid claiming a cause.',
          starter: 'The wall by the downspout is rotting and the house will have damage soon.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Says where (a wall or side)', uses: 'north|south|east|west|wall|corner', flags: 'i' },
            { name: 'Cites a photo or measurement', uses: 'photo|measure|inch|ft|feet', flags: 'i' },
            { name: 'Names a next step', uses: 'professional|inspector|contractor|monitor|recheck|ask', flags: 'i' },
            { name: 'Does not claim a cause', lacks: 'rotting|will have damage|termite|ruined|dangerous', flags: 'i' },
            { name: 'Contains at least 2 sentences', sentences: [2, null] },
          ],
          hints: [
            'Start with where: which side of the building, and how far from the downspout.',
            'Then say what you saw (soft, dark, stained), the photo number, and who should look next. Leave out words like rotting or ruined.',
          ],
          solution: 'South wall, about two feet from the downspout: the bottom row of siding looks dark and feels soft when pressed lightly (photo 07, with a tape for scale). I do not know the cause. I recommend a licensed contractor or inspector look at it, and in the meantime I will check whether the downspout drains well after the next rain.',
          review: 'The professor looks for: a place, an observation, a photo reference, no cause claimed, and a sensible next step.',
          after: 'That version is useful and honest. Nobody can accuse you of overreaching, and the reader knows what to do.',
        },
      },
      {
        solve: {
          title: 'Fix the wrong number',
          prompt: 'A draft says the garage wall area is 6,720 sq ft for a 20 ft by 22 ft garage with 8 ft walls. Check it with a rough estimate and give the correct area.',
          answer: 672,
          unit: 'square feet',
          hints: [
            'Rough check: perimeter about 84 ft, height 8 ft.',
            '84 × 8. The draft is ten times too big.',
          ],
          solution: 'Perimeter = 2 × (20 + 22) = 84 ft. Area = 84 × 8 = 672 sq ft. The draft’s 6,720 is ten times too large, probably a slipped decimal. A rough estimate of about 80 × 8 = 640 would have caught it at once.',
          after: 'Six seventy-two. A rough check catches a slipped decimal in five seconds.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check a claim in your survey and how you word a finding.',
          look: ['saw', 'measured', 'assumed', 'second', 'evidence', 'next'],
          model: 'I sort each claim as seen, measured or assumed, then check it a second way. I word each finding as what and where, how I know, and the next step, with no cause claimed.',
        },
      },
    ],
    recap: [
      'Sort each claim as seen, measured or assumed, then check it a second way: a record, a re-measure, a rough estimate or a new photo.',
      'Where two sources disagree, write both and say which you trust and why.',
      'A good finding says what and where, how you know, and what to do next, and never claims a cause or a guarantee.',
      'Ask someone to read the binder cold, and fix what confuses them.',
    ],
    words: [
      { term: 'assumption', means: 'a claim you have not seen or measured yourself' },
      { term: 'finding', means: 'something you noticed that a reader might act on' },
      { term: 'second source', means: 'another place or method that confirms a claim' },
      { term: 'hedge', means: 'a careful word such as “appears to” that fits how sure you are' },
      { term: 'cold read', means: 'having someone read your work with no explanation from you' },
    ],
    homework: {
      deed: 'Check your survey, reword your findings, and have someone read it',
      how: '1. Mark every line in your notes as seen, measured or assumed. Fix or hedge each assumption.\n2. Look up your building (or street) on your county assessor’s website if it has one, and note the year built and construction type, comparing them with what you found.\n3. Redo each number by a rough estimate or a second measurement.\n4. Write up to five findings in the three-part pattern, with photo numbers.\n5. Ask a friend or relative to read the binder cold. Write down where they got stuck, then fix it.\n6. Save the new version beside the old one.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm101-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Assemble the binder and a one-page summary',
      'Describe the project on a résumé, a portfolio page and in an interview',
      'Choose what to learn next and take a first step',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You finish the binder, then learn to tell people about it, because a project nobody hears about helps no one.',
        board: {
          title: 'Finish and Show',
          lines: [
            'The binder, in order',
            'A one-page summary',
            'The résumé line and the portfolio page',
            'The 30-second story, and what is next',
          ],
        },
      },
      { say: 'Assemble the binder in a set order, so any reader can find anything. Think of it as a small version of the project file a real contractor hands over.' },
      {
        say: 'Here is the order. Put a cover page on top, with your name, the building’s general location, not its exact address if it is your home, and the date.',
        board: {
          title: 'The binder, in order',
          lines: [
            'Cover page and one-page summary',
            'Scope and checklist',
            'Notes by side, with the sketch',
            'Photo log, numbered and labeled',
            'Quantities, findings, and what is next',
          ],
        },
      },
      { say: 'A word on privacy. For your home or anyone’s, keep the exact address and any faces out of what you share online. Say “a two-story house.”' },
      { say: 'The summary is one page. It is the page people read. Put the building type, what you found, the numbers, the main findings, and your next step.' },
      {
        check: {
          ask: 'You will show your binder online. Which is the safest way to describe your own home on the cover?',
          replies: ['Full street address, with a map pin', 'A two-story wood-framed house in a mid-sized town', 'The address plus a photo of the front door and family', 'The street name and the house number in the file name'],
          right: 1,
          why: 'It tells a reader what the building is without telling a stranger where you live. Exact addresses, doors and faces are better kept private when work is posted publicly.',
        },
      },
      {
        say: 'Now the résumé. One line, maybe two, under projects. It should start with a strong verb, say what you did, and give at least one number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: surveyed, measured, documented',
            'Say what and how big',
            'Add a number: pages, photos, square feet',
            'Say a result: findings flagged, checks made',
            'No “responsible for”; say what you did',
          ],
        },
      },
      { say: 'The portfolio page is the same story with pictures: three photos, the summary, and a link or printout. A portfolio shows, it does not just tell.' },
      {
        say: 'Here is a shape for the story that fits in half a minute. Each part is one sentence, and the mistake is the part people remember.',
        board: {
          title: 'The 30-second story',
          lines: [
            'What the project was',
            'One number from it',
            'A mistake you caught and fixed',
            'What you learned',
            'What you want to learn next',
          ],
        },
      },
      { say: 'In an interview you get about thirty seconds. Say what the project was, what you found, one thing you fixed, and what you want to learn next.' },
      {
        check: {
          ask: 'An interviewer asks about your survey project. What makes the best answer?',
          replies: ['A silent shrug and a nod', 'A quick tour of everything you ever did', 'What you did, a number, a mistake you caught, and what you learned', 'Only that it was easy'],
          right: 2,
          why: 'It is short, specific and honest. A mistake you caught shows you check your own work, which is the one habit every site wants.',
        },
      },
      { say: 'Practice it aloud. A story you record once on your phone and play back sounds different from the one in your head. You will hear the gaps at once.' },
      { pause: 'Questions about the binder, the summary or the interview story? You are about to write your own résumé line, so ask now.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write two or three sentences of 25 to 80 words about your survey project. Start with a strong verb, include at least one number, and avoid the phrase responsible for.',
          starter: 'Responsible for looking at a house.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Uses a strong verb', uses: 'surveyed|documented|measured|identified|recorded|checked', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'Mentions a building part', uses: 'foundation|wall|roof|drain|siding|framing', flags: 'i' },
            { name: 'At least two sentences', sentences: [2, null] },
          ],
          hints: [
            'Open with a verb such as surveyed or documented, and say what kind of building it was.',
            'Add a number (photos, pages, square feet) and a result, such as findings flagged for a professional.',
          ],
          solution: 'Surveyed and documented a two-story wood-framed house, identifying its foundation, wall and roof materials in a 12-page illustrated binder. Measured the walls to estimate 672 square feet of siding and checked each figure two ways. Wrote 5 plain-language findings and flagged 2 for a licensed inspector.',
          review: 'The professor looks for: a strong opening verb, a real number, what was checked, and a plain honest tone with no inflated claims.',
          after: 'That line does its job in about ten seconds of an employer’s reading time.',
        },
      },
      { say: 'Where next? CM 102, Plans and Specifications, is the natural step: you learn to read the drawings you have only imagined so far.' },
      { say: 'Beyond class, look at an OSHA 10-hour construction course, which many employers value, and at trade apprenticeships. Both are real ways in.' },
      {
        explain: {
          ask: 'Explain how you would present your survey binder to an employer, from the cover to the interview.',
          look: ['binder', 'summary', 'résumé', 'number', 'story', 'mistake'],
          model: 'I would hand over the binder with a one-page summary on top, put one line with a number on my résumé, show three photos in a portfolio, and tell a short story including a mistake I caught.',
        },
      },
    ],
    recap: [
      'Assemble the binder in a set order: cover and summary, scope and checklist, notes and sketch, photo log, quantities and findings.',
      'Keep addresses, doors and faces out of anything shared publicly; describe the building by type.',
      'A résumé line starts with a strong verb, says what and how big, and gives a number; a portfolio shows three photos and the summary.',
      'The 30-second story names what you did, a number, a mistake you caught and what you will learn next, such as CM 102 or an OSHA 10-hour course.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your best work, shown with pictures' },
      { term: 'summary', means: 'a one-page overview of a project’s findings and numbers' },
      { term: 'résumé', means: 'a one-page record of your work, projects and skills' },
      { term: 'OSHA 10-hour', means: 'a short course on construction safety that many employers like to see' },
      { term: 'apprenticeship', means: 'paid on-the-job training in a trade, with classes alongside' },
    ],
    homework: {
      deed: 'Finish the binder, write the summary and your résumé line, and show it',
      how: '1. Put the binder in order: cover, summary, scope and checklist, notes and sketch, photo log, quantities, findings.\n2. Write a one-page summary with building type, what you found, your numbers and your next step.\n3. Write your résumé line with a strong verb and a number, as in class.\n4. Choose three photos for a portfolio page, with no addresses or faces.\n5. Say your 30-second story aloud once, recorded on your phone.\n6. Show the finished binder to one real person and ask for one comment.',
      link: 'https://www.osha.gov/training/outreach',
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
  {
    ask: 'A column delivers 18,000 lb in all, footing weight included, to soil rated 1,500 psf. How much footing area does it need?',
    replies: ['27 sq ft', '1.2 sq ft', '12 sq ft', '108 sq ft'],
    right: 2,
    why: 'Area = load ÷ soil capacity = 18,000 ÷ 1,500 = 12 sq ft. Multiplying instead of dividing gives 27,000,000, and the other options mix up the operations.',
  },
  {
    ask: 'How many studs does the plain run of a 12-foot wall need at 16 inches on center, before corners and openings?',
    replies: ['10', '9', '12', '8'],
    right: 0,
    why: '12 ft × 3/4 = 9 gaps, plus one stud at the end makes 10. Stopping at 9 is the off-by-one error that leaves the last bay open.',
  },
  {
    ask: 'A patio is 10 ft by 10 ft and 4 inches thick. About how many cubic yards of concrete is that, before waste?',
    replies: ['12 cubic yards', '0.4 cubic yards', '3.7 cubic yards', '1.2 cubic yards'],
    right: 3,
    why: '100 sq ft × 1/3 ft is 33.3 cubic feet, and ÷ 27 is about 1.2 yards. Leaving the thickness in inches gives 12 yards, twelve times too much.',
  },
  {
    ask: 'A student gets 6,000 cubic feet for a 20 by 20 ft slab that is 4 inches thick. What is the quickest way to catch the error?',
    replies: ['Ask for a bigger truck', 'Estimate: 400 sq ft × 1/3 ft is about 133, nowhere near 6,000', 'Add 10% waste to the figure', 'Check the slump'],
    right: 1,
    why: 'A rough estimate takes seconds and shows the answer is about 45 times too big. Waste, trucks and slump do not test the arithmetic.',
  },
  {
    ask: 'A truck’s ticket says the concrete was loaded at 7:30, the spec allows 90 minutes, and the truck arrives at 8:50. How long is left?',
    replies: ['90 minutes', '40 minutes', '10 minutes', 'It has already expired'],
    right: 2,
    why: 'The clock runs from loading. 7:30 plus 90 minutes is 9:00, so at 8:50 only 10 minutes remain. The crew must act quickly or reject the load.',
  },
  {
    ask: 'A takeoff needs 25 studs plus 10% waste. In a spreadsheet, what does =ROUNDUP(25*1.1,0) return?',
    replies: ['28', '27', '25', '30'],
    right: 0,
    why: '25 × 1.1 is 27.5, and ROUNDUP always goes up to the next whole number, 28. ROUNDDOWN, or chopping off the decimals, would give 27, which is short.',
  },
  {
    ask: 'A lumber delivery slip says 60 studs but you count 54. What should you do before the driver leaves?',
    replies: ['Sign and count again tomorrow', 'Say nothing; the supplier is surely right', 'Refuse every delivery from that supplier forever', 'Write the shortage on the slip before signing, and tell the supplier'],
    right: 3,
    why: 'A signature says everything arrived. Writing the shortage on the slip records the problem on the supplier’s own paper and lets them fix it.',
  },
  {
    ask: 'A ladder’s top will rest against a wall 20 feet up. By the 4-to-1 rule, how far out should its foot be?',
    replies: ['2 ft', '5 ft', '10 ft', '20 ft'],
    right: 1,
    why: 'One foot out for every four feet up: 20 ÷ 4 = 5 feet. Too close tips it backward, and too far lets the feet slide.',
  },
  {
    ask: 'On a construction site, at what height above a lower level does OSHA require fall protection?',
    replies: ['2 feet', '4 feet', '6 feet', '12 feet'],
    right: 2,
    why: 'The U.S. construction rule is six feet or more: guardrails, nets or a harness. Falls are the leading cause of death on construction sites.',
  },
  {
    ask: 'In a learner’s building survey, which finding stays within what a student can honestly say?',
    replies: ['South wall: dark, soft siding by the downspout (photo 07); ask a professional to look', 'The wall is rotting and the house will fall', 'The wall is bad', 'It is probably fine'],
    right: 0,
    why: 'It reports what you saw and where, cites evidence, and names a next step. The others claim a cause, a future or a verdict that a student cannot know.',
  },
];
