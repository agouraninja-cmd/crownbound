// ARCH 201 — Design Studio II. Professor Shirin Daneshvar, the Drafting Room, in
// the Sawtooth Studios (Keystone). Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'arch201-1',
    title: `Site analysis: reading the place`,
    minutes: 14,
    goals: [
      `Read a site for sun, wind, slope, water, views and rules`,
      `Work out the sun’s noon height and the length of a shadow`,
      `Turn what you find into a simple site diagram`,
    ],
    steps: [
      {
        say: `Welcome back. In Studio I you learned to draw. Now you design for a real place, and a good architect starts with the site, not the building.`,
        board: {
          title: `Site Analysis`,
          lines: [
            `Sun and shade`,
            `Wind`,
            `Slope and water`,
            `Views and neighbors`,
            `Access and rules`,
          ],
        },
      },
      { say: `Visit it, if you can. Stand there at different times of day. A drawing shows what is on a site. Standing there shows what it is like.` },
      { say: `Photograph what is around it too: the neighbors’ windows, the street, the big trees, and any view worth keeping or hiding. A map leaves all that out.` },
      {
        say: `Start with the sun. In the northern hemisphere it stands in the southern sky at noon: high in summer, low in winter. That decides where glass goes.`,
        board: {
          title: `Sun height at solar noon`,
          lines: [
            `Altitude = 90° − latitude + declination`,
            `Declination: 0° at equinoxes (Mar, Sep)`,
            `+23.5° at the June solstice, −23.5° in December`,
            `At latitude 40° N: summer 73.5°, equinox 50°, winter 26.5°`,
          ],
        },
      },
      {
        solve: {
          title: `Winter sun at noon`,
          prompt: `A site sits at latitude 40° N. At solar noon on the winter solstice, declination is −23.5°. How high is the sun above the horizon, in degrees?`,
          answer: 26.5,
          tolerance: 0.3,
          unit: `degrees`,
          hints: [
            `Use altitude = 90 − latitude + declination.`,
            `90 − 40 + (−23.5) is the answer.`,
          ],
          solution: `Altitude = 90° − 40° + (−23.5°) = 26.5°. In summer it would be 90 − 40 + 23.5 = 73.5°. The winter sun is low and shines deep into south-facing rooms.`,
        },
      },
      {
        say: `Low winter sun throws long shadows, and a neighbor’s building can shade you all day. Shadow = height divided by the tangent of the sun’s angle.`,
        board: {
          title: `Shadow length`,
          lines: [
            `Shadow = height ÷ tan(sun altitude)`,
            `At 45°, shadow = height`,
            `At 26.5°, tan is about 0.5, so shadow ≈ 2 × height`,
            `At 73.5°, tan is about 3.4: shadow ≈ 0.3 × height`,
          ],
        },
      },
      {
        solve: {
          title: `A neighbor’s shadow`,
          prompt: `At noon on the winter solstice at 40° N, the sun is at 26.5° and its tangent is about 0.5. How long is the shadow of a 20-foot-tall building, in feet?`,
          answer: 40,
          tolerance: 1,
          unit: `feet`,
          hints: [
            `Shadow = height ÷ tan(altitude).`,
            `20 ÷ 0.5 is the answer.`,
          ],
          solution: `Shadow = 20 ft ÷ 0.5 = 40 ft. So a house to the north must stand more than 40 feet away for the winter noon sun to reach its ground floor.`,
          after: `Forty feet. Notice that the shadow falls north of the building, so the sun matters most to whoever lives to the north of it.`,
        },
      },
      {
        check: {
          ask: `At 40° N, which choice gives the warmest winter and the coolest summer for living rooms?`,
          replies: [`Windows facing north`, `Glass facing south with a roof overhang`, `Glass facing west`, `Windows only on the east`],
          right: 1,
          why: `Low winter sun reaches under an overhang and into south windows. High summer sun is blocked by the same overhang. West glass gets hot afternoon sun in summer.`,
        },
      },
      { say: `It flips in the southern hemisphere, where the noon sun stands in the north, and in the tropics it can be on either side. Check your latitude first.` },
      { say: `Wind is next. Weather data shows prevailing winds as a wind rose. Winter winds are often cold and summer breezes pleasant. Find both for your site.` },
      { say: `Mark the big trees. A leafy tree to the south shades in summer and lets winter sun through bare branches. Evergreens shade and block wind all year.` },
      {
        say: `Land has slope, and water runs down it. Slopes are drawn as contour lines: each line joins points at the same height.`,
        board: {
          title: `Reading contours`,
          lines: [
            `Each line is one elevation; the contour interval is the step`,
            `Lines close together: steep. Far apart: gentle`,
            `Water runs downhill, at right angles to the lines`,
            `Slope % = rise ÷ run × 100`,
          ],
        },
      },
      {
        solve: {
          title: `How steep?`,
          prompt: `Two contour lines on a site plan are 2 feet apart in height and 20 feet apart horizontally. What is the slope, as a percent?`,
          answer: 10,
          tolerance: 0.2,
          unit: `percent`,
          hints: [
            `Slope % = rise ÷ run × 100.`,
            `2 ÷ 20 × 100 is the answer.`,
          ],
          solution: `Rise = 2 ft, run = 20 ft. 2 ÷ 20 = 0.10, so the slope is 10%. For comparison, the steepest ramp the ADA allows is 1:12, about 8.3%.`,
        },
      },
      {
        check: {
          ask: `On a site plan, contour lines bunch very close together along the north edge. What does that tell you?`,
          replies: [`That edge is flat`, `That edge is a steep slope`, `That edge is the lowest point`, `That edge is a stream`],
          right: 1,
          why: `Close contours mean the ground changes height quickly over a short distance: a steep slope. Wide spacing means gentle ground.`,
        },
      },
      { say: `Otto has built a site model on the demonstration table: contour layers, toothpick trees and a lamp. Let’s test a site the way a real office does.` },
      {
        lab: {
          title: `Reading a site model`,
          at: 0,
          intro: `Come to the demonstration table. Otto’s site model has stacked contour layers, a row of evergreens along the south edge, and a lamp on an arm.`,
          steps: [
            {
              do: `Set the lamp low in the south, like winter noon`,
              see: `The evergreens on the south edge throw a long shadow north across the lot. A house built close behind them would sit in shade all day in winter.`,
            },
            {
              do: `Raise the lamp for summer`,
              ask: `With the lamp raised, what happens to the trees’ shadow?`,
              replies: [`It gets shorter and lies close to the trees`, `It gets longer`, `It stays the same length`],
              right: 0,
              why: `A higher sun gives a shorter shadow. At 73.5° a shadow is about a third of the object’s height, so the summer sun clears the trees.`,
            },
            {
              do: `Pour a little water down the slope`,
              see: `The drops run downhill across the contour lines at right angles and pool in the low corner by the road. That corner is wet after rain.`,
            },
            {
              do: `Choose a spot for the house`,
              ask: `Where is the best place for a south-facing house on this site?`,
              replies: [`Mid-slope, set back past the trees’ shadow, out of the low corner`, `In the low corner by the road`, `Directly under the south tree line`],
              right: 0,
              why: `Mid-slope is drier than the low corner, and set back beyond the trees’ winter shadow, the south face still gets low winter sun.`,
            },
          ],
          record: `In your own words: three things the model told you about the site that a flat plan did not.`,
          after: `You just did a site analysis with a lamp, a little water and cardboard. A real office does the same with maps and software.`,
        },
      },
      {
        say: `Last, the rules. Zoning sets setbacks, the distances a building must keep from the lot lines, and height limits. Check your own city’s.`,
        board: {
          title: `A site diagram carries`,
          lines: [
            `North arrow and scale`,
            `Lot lines and setbacks`,
            `Sun path and shadows`,
            `Wind, slope arrows and water flow`,
            `Views to keep or hide, access, utilities`,
          ],
        },
      },
      {
        note: {
          prompt: `In your own words: pick a place you know well. Give one fact about its sun, wind, slope and view that would shape a building there.`,
          example: `My campus quad faces south and gets low winter sun. The wind comes off the river in the west. The ground falls toward the street, and the best view is the hills to the east.`,
        },
      },
      { pause: `Questions? Setbacks and zoning vary from town to town, so ask about any local rule you’re unsure of.` },
      { say: `Now we know the place. Next, we get the client’s needs and make a plan that fits them.` },
    ],
    recap: [
      `Noon sun altitude = 90° − latitude + declination: 73.5° in summer, 50° at equinox and 26.5° in winter at 40° N.`,
      `Shadow length = height ÷ tan(altitude). Low winter sun throws shadows about twice the height at 40° N.`,
      `Contours close together are steep. Water runs across them at right angles. Slope % = rise ÷ run × 100.`,
      `A site diagram records sun, wind, slope, water, views, access and setbacks, with a north arrow and scale.`,
    ],
    words: [
      { term: `site`, means: `The piece of land a building will stand on, with everything around it.` },
      { term: `contour line`, means: `A line on a map joining points of equal height.` },
      { term: `declination`, means: `The sun’s angle north or south of the plane of the equator; ±23.5° at the solstices.` },
      { term: `setback`, means: `The distance zoning requires between a building and the lot line.` },
      { term: `wind rose`, means: `A diagram of how often wind blows from each direction.` },
      { term: `prevailing wind`, means: `The direction wind blows from most often.` },
    ],
    homework: {
      deed: `Do a one-page site analysis of a real place`,
      how: `Pick a lot, a yard or a corner of campus. Visit it in the morning and the afternoon. Draw it at about 1" = 20' or any scale you note. Add a north arrow, the sun’s path (rises east, high in the south at noon, sets west), the direction the ground falls, where water would run, the best view, and the nearest neighbor or building. Look up your own latitude to calculate noon sun in winter.`,
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'arch201-2',
    title: `Program and plan: arranging rooms and movement`,
    minutes: 14,
    goals: [
      `Turn a client’s wishes into a program with spaces, sizes and adjacencies`,
      `Work out net and gross area`,
      `Draw a bubble diagram and turn it into a plan with a clear path of movement`,
    ],
    steps: [
      {
        say: `Now the client. People rarely say "I need a 600-square-foot room with north light." They say what they do. Your job is to turn that into a program.`,
        board: {
          title: `The Program`,
          lines: [
            `The list of spaces a building must contain`,
            `Each with an area, a purpose, a quality`,
            `And what it must be near, or far from`,
            `Written down and agreed before you draw`,
          ],
        },
      },
      { say: `Treat the program as an agreement with the client. Write it down, show it, and get a yes. It stops arguments later, when a wall is already drawn.` },
      {
        say: `Two kinds of area matter. Net area is just the rooms. Gross area adds the halls, stairs and walls too. Clients buy gross, so you must budget it.`,
        board: {
          title: `Net and gross area`,
          lines: [
            `Net: floor area of the rooms themselves`,
            `Gross: all the floor, including walls and circulation`,
            `Halls, stairs and walls: often 15–25% extra`,
            `Allowance varies by building. State yours.`,
          ],
        },
      },
      {
        solve: {
          title: `From program to gross area`,
          prompt: `A small house program: living 220 sq ft, kitchen 120, bedroom 140, second bedroom 120, bath 50, entry 40. Add 20% of the total for halls and walls. What is the gross area, in square feet?`,
          answer: 828,
          tolerance: 1,
          unit: `square feet`,
          hints: [
            `First add the rooms: 220 + 120 + 140 + 120 + 50 + 40.`,
            `The net is 690. Multiply by 1.20.`,
          ],
          solution: `Net = 220 + 120 + 140 + 120 + 50 + 40 = 690 sq ft. Add 20%: 690 × 1.20 = 828 sq ft gross.`,
        },
      },
      {
        solve: {
          title: `Fitting it on the lot`,
          prompt: `The 828-square-foot house is a single story, rectangular and 24 feet wide. How long must it be, in feet?`,
          answer: 34.5,
          tolerance: 0.1,
          unit: `feet`,
          hints: [
            `Area = width × length, so length = area ÷ width.`,
            `828 ÷ 24 is the answer.`,
          ],
          solution: `Length = 828 ÷ 24 = 34.5 ft. Now you know how much of the lot the house needs, and whether the setbacks leave room for it.`,
          after: `Thirty-four and a half feet by 24. That is the footprint you must fit inside the setbacks you found last time.`,
        },
      },
      { say: `To build a program, ask what happens in the building from morning to night. Write down a space for every activity, and how big each one needs to be.` },
      {
        say: `Next, relationships. The kitchen wants to be near the dining area, and the bedrooms far from the noise. Draw a bubble diagram before any walls.`,
        board: {
          title: `Bubble diagram`,
          lines: [
            `One bubble per space, sized by area`,
            `A line between bubbles that must connect`,
            `Group public spaces; keep private ones apart`,
            `No walls, no dimensions: just relationships`,
          ],
        },
      },
      { say: `The architect Louis Kahn split served spaces, like living rooms, from servant spaces, like stairs, closets and baths. Grouping servants tidies a plan.` },
      {
        check: {
          ask: `A client’s program has a quiet reading room and a noisy workshop. What does the bubble diagram say?`,
          replies: [`Put them side by side to save space`, `Keep them apart, with other spaces between them`, `Join them with a wide door`, `Combine them into one room`],
          right: 1,
          why: `Noisy and quiet spaces conflict. Place a buffer between them, such as storage or a hall, so the noise does not reach the readers.`,
        },
      },
      {
        say: `Circulation is how people move: the path from the door to every room. A good plan has paths that are short, clear and not through other rooms.`,
        board: {
          title: `Circulation and dimensions`,
          lines: [
            `Hall in a house: about 36 in wide, clear`,
            `Walls: draw them 4–6 in thick, not as lines`,
            `Wood-frame wall: 2x4 about 4-1/2 in, 2x6 about 6-1/2 in`,
            `Queen bed: 60 × 80 in. A bathroom with tub: about 5 × 8 ft`,
          ],
        },
      },
      { say: `Entering is a design move too. A person should see the door, reach it, and pause. Think in sequence: street, porch, door, hall, room.` },
      { say: `Draw a path with a colored pencil from the front door to every room. If it cuts through a bedroom or the whole living room, fix the plan.` },
      {
        check: {
          ask: `On a plan, the house’s only bathroom can be reached only through a bedroom. What is the problem?`,
          replies: [`The bathroom is too small`, `The path passes through a private room`, `The bedroom has no window`, `Nothing; bathrooms are always private`],
          right: 1,
          why: `Movement should not force anyone through a private room. Move the bathroom door to the hall, or add a hall, so the path from the entry stays clear.`,
        },
      },
      { say: `Furniture tests a room. Draw the bed, table and chairs at scale, with room to move. A room that fits only its furniture is too small.` },
      { say: `Imani has a client program for a small village reading room. Come to the drafting tables and turn it into a diagram and then a plan.` },
      {
        lab: {
          title: `From program to bubbles to plan`,
          at: 1,
          intro: `Sit at the drafting table. Imani’s client wants a village reading room. You have trace, a soft pencil and a colored pencil for paths.`,
          steps: [
            {
              do: `List the spaces and their sizes`,
              see: `Entry 100 sq ft, reading room 600, workroom 200, restroom 60, storage 40. Net total: 1,000 sq ft. Add 20% for walls and halls and the gross is about 1,200.`,
            },
            {
              do: `Draw a bubble for each, sized by area`,
              see: `The reading room is the biggest bubble, the storage the smallest. At this stage the shapes don’t matter. Size and relationships do.`,
            },
            {
              do: `Draw the lines that must connect`,
              ask: `Which pair most needs a direct connection?`,
              replies: [`Entry and reading room`, `Restroom and storage`, `Storage and reading room`],
              right: 0,
              why: `Visitors come in the entry and go to the reading room, so those two belong together. Storage can be tucked away behind the workroom.`,
            },
            {
              do: `Turn the reading room into a rectangle 24 feet wide`,
              ask: `The reading room is 600 square feet and 24 feet wide. How long is it?`,
              replies: [`20 ft`, `25 ft`, `30 ft`],
              right: 1,
              why: `Length = 600 ÷ 24 = 25 ft. A room 24 feet deep is shallow enough for windows on two sides to light it all the way across.`,
            },
            {
              do: `Trace the path from the door to the restroom`,
              see: `Your colored line runs from the entry along the edge of the room. It does not cross the quiet center of the reading room. If it did, you’d move the restroom.`,
            },
          ],
          record: `In your own words: how did the bubble diagram change the way you drew the plan?`,
          after: `Program, diagram, plan: three drawings, each firmer than the last. Only the last has walls.`,
        },
      },
      {
        explain: {
          ask: `Explain to a client what a program is and why you want it signed before you draw the plan.`,
          look: [`program`, `list`, `spaces`, `size`, `agree`, `change`],
          model: `The program is the list of spaces you need, their sizes and how they relate. We agree on it first so we know what we are designing, and a change later is cheaper on paper than in walls.`,
        },
      },
      { pause: `Any questions? Net and gross area confuse many people at first, so ask now if it isn’t clear.` },
      { say: `Next, we make it stand up, get people out safely, and check it against code.` },
    ],
    recap: [
      `A program lists the spaces a building needs, with sizes and relationships, and is agreed with the client first.`,
      `Gross area = net area plus halls, stairs and walls. Allow roughly 15–25% and state your number.`,
      `Draw a bubble diagram before any walls: bubbles sized by area, lines for connections.`,
      `Check the path of movement from the door to every room: short, clear and never through a private space.`,
    ],
    words: [
      { term: `program`, means: `The list of spaces and needs a building must satisfy.` },
      { term: `net area`, means: `The floor area of the rooms themselves.` },
      { term: `gross area`, means: `Total floor area, including walls, halls and stairs.` },
      { term: `bubble diagram`, means: `A sketch of spaces as bubbles and their connections, before any walls.` },
      { term: `adjacency`, means: `Which spaces need to be next to each other.` },
      { term: `circulation`, means: `The paths people use to move through a building.` },
    ],
    homework: {
      deed: `Write a program and bubble diagram for a small building`,
      how: `Pick a small project: a studio apartment, a café or a small library. List six or more spaces with an area for each. Total the net area, add 20% for circulation, and write the gross. Then draw a bubble diagram on one sheet, sized by area, with lines for the connections. Finish with a rough plan and a colored path from the entry.`,
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'arch201-3',
    title: `Structure, stairs and exits: making it real and legal`,
    minutes: 14,
    goals: [
      `Follow a load from the roof to the ground and keep the structure simple`,
      `Work out a stair’s risers, treads and run, and a ramp’s length`,
      `Say what exits, accessible routes and bedroom escape need`,
    ],
    steps: [
      {
        say: `A plan on paper is easy. A plan that stands, that people can climb and escape from, and that a building inspector will approve, is a building.`,
        board: {
          title: `Making It Real and Legal`,
          lines: [
            `Structure: where the weight goes`,
            `Stairs: riser and tread, headroom, rails`,
            `Accessible routes: ramps, doors, turning space`,
            `Exits: a way out from every room`,
          ],
        },
      },
      { say: `One warning first. Codes differ by place and change every few years. These are common U.S. numbers. Check the code your town has adopted.` },
      {
        say: `Structure starts with the load path. Every pound, from the roof, the floors, and the people, must travel down in a continuous chain to the ground.`,
        board: {
          title: `The load path`,
          lines: [
            `Roof → rafters or trusses → walls or beams`,
            `→ columns or bearing walls → foundation → ground`,
            `Stack walls and columns above each other`,
            `A break in the chain needs a beam to carry the load`,
          ],
        },
      },
      { say: `The simplest structure repeats. A regular grid of columns, or walls that stack floor to floor, is cheap. Odd jogs cost more.` },
      {
        check: {
          ask: `You want a big open room on the first floor, but a bearing wall sits right above it on the second. What does the structure need?`,
          replies: [`Nothing; walls above can float`, `A beam or girder under that wall to carry its load across the room`, `A thinner second-floor wall`, `A taller ceiling downstairs`],
          right: 1,
          why: `The wall above sends its load straight down. Open the room below and that load needs a beam across the opening, carried to columns or walls at each end.`,
        },
      },
      {
        say: `On most buildings you lay out the structure and an engineer sizes it. Sketch the grid and walls so the engineer can check them and size each piece.`,
      },
      {
        say: `Stairs are among the most regulated parts of a house. Every step must be the same height, or people trip. These are common U.S. limits.`,
        board: {
          title: `Stairs: common U.S. limits`,
          lines: [
            `Houses: riser at most 7-3/4 in; tread at least 10 in`,
            `Public buildings: riser at most 7 in; tread at least 11 in`,
            `Width at least 36 in in houses; headroom at least 6'-8"`,
            `Handrail 34 to 38 in above the tread nosing`,
            `Risers in a flight differ by no more than 3/8 in`,
          ],
        },
      },
      {
        say: `Two divisions do it. Divide the floor-to-floor height by the maximum riser and round up. Then divide again for the real riser. Treads are one fewer.`,
        board: {
          title: `Laying out a stair`,
          lines: [
            `Floor-to-floor 9'-0" = 108 in. Max riser 7-3/4 in`,
            `108 ÷ 7.75 = 13.9, so 14 risers`,
            `Real riser = 108 ÷ 14 = 7.7 in`,
            `Treads = 14 − 1 = 13; run = 13 × 10 in = 130 in`,
            `Comfort check: 2 × riser + tread is about 24 to 26 in`,
          ],
        },
      },
      {
        solve: {
          title: `How many risers?`,
          prompt: `A house has 9 feet from one finished floor to the next. Using a maximum riser of 7-3/4 inches, what is the fewest number of equal risers that works?`,
          answer: 14,
          unit: `risers`,
          hints: [
            `9 feet is 108 inches. Divide by 7.75.`,
            `108 ÷ 7.75 = 13.94. You cannot use fewer than that, so round up.`,
          ],
          solution: `108 ÷ 7.75 = 13.94, so 13 risers would each be 8.3 in, too tall. 14 risers gives 108 ÷ 14 = 7.71 in, which is within the limit.`,
        },
      },
      { say: `Not everyone can climb stairs. In public buildings the ADA sets the steepest ramp at 1 to 12: one inch of rise for every foot of run.` },
      {
        say: `Accessible routes need more. Doors need a clear opening of at least 32 inches, and wheelchair users need space to turn around.`,
        board: {
          title: `Accessible route basics (ADA)`,
          lines: [
            `Ramp slope: at most 1:12 (about 8.3%)`,
            `Ramp width at least 36 in; landings at least 60 in long`,
            `Clear door opening at least 32 in`,
            `A 60-inch turning circle where a wheelchair must turn`,
            `Route width at least 36 in clear`,
          ],
        },
      },
      {
        solve: {
          title: `Length of a ramp`,
          prompt: `A building’s door sill is 18 inches above the ground. At the steepest allowed slope of 1:12, how long must the ramp be, in feet (not counting landings)?`,
          answer: 18,
          unit: `feet`,
          hints: [
            `1:12 means 12 inches of run for each inch of rise.`,
            `18 inches of rise × 12 inches = 216 inches of run. Convert to feet.`,
          ],
          solution: `Run = 18 × 12 = 216 inches = 18 feet. Landings add to that. A gentler slope is friendlier, so 1:12 is the limit, not the target.`,
          after: `Eighteen feet for one and a half feet of rise. That is why designers plan the ramp early, not at the end.`,
        },
      },
      {
        say: `Finally, exits. Every room needs a way out. In a public building, a room or floor for many people needs two, far apart, so one fire cannot block both.`,
        board: {
          title: `Exits: common U.S. rules`,
          lines: [
            `Most rooms for 50 or more people: at least two exits`,
            `Two exits apart by at least half the room’s diagonal`,
            `(one-third of the diagonal if the building has sprinklers)`,
            `Doors for 50 or more people swing out, the way people flee`,
            `Houses: every bedroom needs an emergency escape opening`,
          ],
        },
      },
      { say: `In homes, every bedroom needs an emergency escape: a window big enough to climb out of, or a door straight to the outside.` },
      {
        check: {
          ask: `In a U.S. house, a basement bedroom has one door and no window. What does the code usually require?`,
          replies: [`Nothing, since there is a door`, `A second door to the hall`, `An emergency escape opening, such as a large enough window or door to outside`, `A fire extinguisher`],
          right: 2,
          why: `The codes require sleeping rooms to have an escape and rescue opening, since the hall may be full of smoke. The size is set by code. Check yours.`,
        },
      },
      { say: `Go to the drafting tables and lay out a public stair. Its riser is lower and its tread deeper than a house stair’s, so it has more steps.` },
      {
        lab: {
          title: `Laying out a public stair`,
          at: 1,
          intro: `Sit at the drafting table. Floor-to-floor in this public building is 10 feet. Public stairs use a 7-inch maximum riser and an 11-inch minimum tread.`,
          steps: [
            {
              do: `Divide the height by the maximum riser`,
              ask: `10 feet is 120 inches. At a 7-inch maximum riser, how many equal risers do you need?`,
              replies: [`17`, `18`, `19`],
              right: 1,
              why: `120 ÷ 7 = 17.14. Seventeen risers would each be 7.06 in, over the limit. Eighteen risers give 6.67 in each. Always round up.`,
            },
            {
              do: `Find the actual riser height`,
              ask: `With 18 risers over 120 inches, how high is each riser?`,
              replies: [`6.0 in`, `6.67 in`, `7.0 in`],
              right: 1,
              why: `120 ÷ 18 = 6.67 inches. Every riser must be this same height, within 3/8 inch, or people will trip.`,
            },
            {
              do: `Count treads and find the run`,
              see: `Eighteen risers mean 17 treads. At 11 inches, the run is 17 × 11 = 187 inches, about 15 feet 7 inches. At 1/4" scale that is 3.9 inches of paper.`,
            },
            {
              do: `Check headroom on the section`,
              ask: `Where must 6 feet 8 inches of clear height be kept above the stair?`,
              replies: [`Straight up from the sloping line through the nosings`, `Only at the top landing`, `Measured from the floor below`],
              right: 0,
              why: `Headroom is measured vertically above the line joining the tread edges (nosings). A beam or ceiling that dips below it could knock someone’s head.`,
            },
            {
              do: `Add the handrail`,
              see: `You draw a rail 34 to 38 inches above the nosing line, and let it extend past the top and bottom steps. You note it must be graspable and continuous.`,
            },
          ],
          record: `In your own words: why must every riser in a flight be the same height?`,
          after: `You just did what code and good design both demand: a stair that is the same on every step, so the feet never have to think.`,
        },
      },
      {
        note: {
          prompt: `In your own words: list four things a building must provide so people can use it safely, and one thing you will check with your local code.`,
          example: `A clear load path, stairs with equal risers and good headroom, an accessible route with a gentle ramp, and an escape from every bedroom. I will check the riser limit.`,
        },
      },
      { pause: `Questions? Code can seem dry, but many of these numbers exist because of past accidents. Ask about any you don’t see the reason for.` },
      { say: `One more step. You have a site, a plan and a structure. Next, we tell the project’s story on the final boards.` },
    ],
    recap: [
      `Follow the load path from roof to ground, stack walls and columns, and use a beam wherever the chain is broken.`,
      `Stair risers must be equal. Houses: at most 7-3/4 in riser and at least 10 in tread. Round risers up, then divide again.`,
      `ADA ramps are at most 1:12, with a 60-inch landing. Doors need a 32-inch clear opening.`,
      `Every room needs a way out, and every bedroom needs an escape. Codes vary, so check your own.`,
    ],
    words: [
      { term: `load path`, means: `The chain of parts carrying weight from roof to ground.` },
      { term: `riser`, means: `The vertical height of one stair step.` },
      { term: `tread`, means: `The horizontal part of a stair step you stand on.` },
      { term: `nosing`, means: `The front edge of a stair tread.` },
      { term: `accessible route`, means: `A continuous path usable by people with disabilities, including wheelchair users.` },
      { term: `egress`, means: `The way out of a building.` },
    ],
    homework: {
      deed: `Measure a real stair and check it against the numbers`,
      how: `Find a stair in your home or a building you use. Measure its total height (floor to floor), count the risers, and divide to get the riser height. Measure one tread. Check the riser against 7-3/4 inches (houses) or 7 inches (public buildings), and check that 2 × riser + tread is between 24 and 26. Draw it in section at 1/4" = 1'-0".`,
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'arch201-4',
    title: `The final boards: telling a project’s story`,
    minutes: 14,
    goals: [
      `Order a project’s drawings so they tell a clear story`,
      `Lay out a board with a hierarchy, a scale bar and consistent drawings`,
      `Present the project and answer questions with confidence`,
    ],
    steps: [
      {
        say: `You have a site, a program, a plan and a structure. Now the work nobody sees you do: making a stranger understand it in a few minutes at a wall.`,
        board: {
          title: `The Final Boards`,
          lines: [
            `A project is a story: need, place, idea, proof`,
            `Order the drawings for a stranger`,
            `Consistent scale, line weight and north`,
            `Present, listen and answer`,
          ],
        },
      },
      { say: `Your reviewers will see many projects today. They glance at each board before you speak, so it must work even when you’re not standing beside it.` },
      { say: `Be ruthless about what goes up. Show the few drawings that carry the idea, and keep the rest in a folder for the questions.` },
      {
        say: `Think of it as a story. It has a beginning, the place and the need. A middle, the idea. And an end, the proof that the idea works.`,
        board: {
          title: `The story of a project`,
          lines: [
            `1  The place and the problem (site analysis)`,
            `2  The idea: one sentence and one diagram`,
            `3  The plan, the section, the elevations`,
            `4  The model, and a view into the space`,
            `5  What you learned, and what you changed`,
          ],
        },
      },
      {
        say: `A board is read left to right and top to bottom. Put the title and the big image first. Then the diagrams that explain, then the details.`,
        board: {
          title: `Laying out a board`,
          lines: [
            `Title and your name: top left, one clear size`,
            `One large image: the plan or the model photo`,
            `Smaller drawings arranged on a grid`,
            `Plenty of white space; do not fill every corner`,
            `Text short: one or two sentences, never paragraphs`,
          ],
        },
      },
      {
        check: {
          ask: `A reviewer glances at your board from ten feet away. What should she grasp first?`,
          replies: [`Every dimension on the plan`, `The project’s title and its one big image`, `Your list of references`, `The names of every material`],
          right: 1,
          why: `From ten feet only the large things read: the title and a strong image. Details come later, when she steps closer.`,
        },
      },
      {
        say: `Drawings on a board must be consistent: one scale for compared plans, north up, matching line weights. Otherwise the eye cannot compare them.`,
        board: {
          title: `Consistency`,
          lines: [
            `Same scale for plans at every level`,
            `North arrow on every plan, north up if you can`,
            `Poché: fill the cut walls solid to read the plan`,
            `Same heavy, medium and light lines everywhere`,
            `Label every room and every drawing`,
          ],
        },
      },
      { say: `Add a graphic scale, a bar marked in feet. Boards get shrunk and copied. A printed ratio is wrong after that, but a bar stays right.` },
      {
        check: {
          ask: `Your board will be reduced to fit a screen. Which scale marking stays correct after resizing?`,
          replies: [`"1/4" = 1'-0"" in small type`, `A scale bar drawn on the sheet`, `A note saying "not to scale"`, `A note giving the sheet size`],
          right: 1,
          why: `A bar shrinks with the drawing, so it still shows true length. A written ratio is only true at the original print size.`,
        },
      },
      {
        say: `Boards come in standard sizes. In the U.S., an ARCH D sheet is 24 by 36 inches and ARCH E is 36 by 48. Plan which scale fits before you draw.`,
        board: {
          title: `Will it fit?`,
          lines: [
            `ARCH D: 24 × 36 in; ARCH E: 36 × 48 in`,
            `Plan length × scale = length on paper`,
            `60 ft at 1/4" = 15 in; at 1/8" = 7.5 in`,
            `Choose the biggest scale that fits the space`,
          ],
        },
      },
      {
        solve: {
          title: `Fitting the plan on the board`,
          prompt: `Your building plan is 60 feet long, and it must fit in a space 12 inches wide on the board. At 1/8" = 1'-0", how long is it on paper, in inches?`,
          answer: 7.5,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `Each foot is 1/8 inch, which is 0.125 inch.`,
            `60 × 0.125 is the answer.`,
          ],
          solution: `60 ft × 0.125 in per foot = 7.5 inches, so it fits in 12 inches. At 1/4" it would be 15 inches and would not fit. At 3/16" it would be 11.25 inches and just fit, so that is the largest standard scale here.`,
          after: `Seven and a half inches, with room to spare. Choose the biggest scale that fits, since bigger drawings show more detail.`,
        },
      },
      {
        say: `Presenting is storytelling too. Speak for five minutes at most. Stand beside the work, not in front of it, and point as you talk.`,
        board: {
          title: `Your five minutes`,
          lines: [
            `Start with the need and the place`,
            `State your idea in one sentence`,
            `Walk through the building as a visitor would`,
            `Say what you changed and what you learned`,
            `Then stop and ask for questions`,
          ],
        },
      },
      { say: `Questions will come. Answer in a sentence if you know. If not, say "I haven’t resolved that yet. Here’s how I’d find out." That is professional.` },
      { say: `Imani’s final review is at four. Come to the pin-up wall. She’s asked you to help her arrange her boards.` },
      {
        lab: {
          title: `Pinning up the boards`,
          at: 2,
          intro: `Stand at the pin-up wall. Imani has three boards, a model photo and a site diagram, all unpinned on a table. Help her arrange them.`,
          steps: [
            {
              do: `Decide what goes first`,
              ask: `Which should be at the top left, where the eye starts?`,
              replies: [`The title and the strongest image`, `The structural notes`, `The list of materials`],
              right: 0,
              why: `The eye enters at the top left. Put the title and the one image that says what the project is there, and details follow.`,
            },
            {
              do: `Put the site diagram before the plan`,
              see: `Reading left to right, the reviewer meets the place and its problem before the answer. The plan now reads as a response to something.`,
            },
            {
              do: `Check the plans against each other`,
              ask: `Imani’s ground floor plan is drawn at 1/4" and her upper at 1/8". What should she fix?`,
              replies: [`Nothing; they are different floors`, `Draw both at the same scale so the eye can compare them`, `Make the upper plan darker`],
              right: 1,
              why: `Plans that are compared should share a scale and orientation. Different scales hide real size differences between floors.`,
            },
            {
              do: `Add a scale bar and a north arrow`,
              see: `A bar goes under each plan, and an arrow in the corner. Now the board survives a screen and a photocopy, and a stranger can see which way the building faces.`,
            },
          ],
          record: `In your own words: what order would you pin your own boards in, and why?`,
          after: `Every sheet in order, with a clear place to begin. A stranger can follow it without you, and that is the test.`,
        },
      },
      {
        code: {
          title: `The project’s story in words`,
          kind: 'write',
          prompt: `Write the project statement for your board in 60 to 120 words: the site, the need, your big idea, and one thing in the plan that responds to the site.`,
          starter: `This is a small library on a hillside.`,
          tests: [
            { name: `60 to 120 words`, words: [60, 120] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `Names the site`, uses: `site|slope|sun|wind|view|street|neighbor` },
            { name: `Names the idea`, uses: `idea|concept|parti|organized|organizes` },
            { name: `Gives a reason`, uses: `because|so that|so the|which lets|which keeps` },
          ],
          hints: [
            `Open with the place and the need: who it is for and what the site is like.`,
            `Then one sentence for the idea, and one that says how the plan answers the site, with "because" or "so that".`,
          ],
          solution: `This project is a small library for a village on a hillside that faces south. The site slopes down to a street along its south edge, and winter winds come from the northwest. The big idea is a long reading room that runs east to west along the slope, so every table faces the low winter sun. The entry sits on the downhill side, because that is where people arrive from the street. Storage and the workroom stand on the north, which keeps the cold wind off the readers.`,
          review: `Look for a named site condition, a clear idea, and a design move that is explained by the site. It should sound like the project’s first minute at the wall.`,
          after: `That paragraph is the spine of your board. Every drawing now answers to it.`,
        },
      },
      {
        note: {
          prompt: `In your own words: the five parts of the story of a project, and which one you think you will find hardest to show.`,
          example: `Place and problem, the idea, the drawings, the model, and what I changed. I will find showing what I changed hardest, because I usually throw away old versions.`,
        },
      },
      { pause: `Questions? Presenting can be nerve-racking. Ask me anything about the review, even the nervous part.` },
      { say: `You can now take a need and a place all the way to a building on a wall. That’s the studio’s core skill. Everything after this builds on it.` },
    ],
    recap: [
      `A project’s boards tell a story: place and problem, idea, drawings, model, and what you learned.`,
      `Lay out with a clear first image, a reading order and plenty of white space. Keep text short.`,
      `Use one scale for plans that are compared, north on every plan, consistent line weights and a graphic scale bar.`,
      `Present in five minutes: need, idea, walk-through, what you changed. Say honestly when you don’t know.`,
    ],
    words: [
      { term: `board`, means: `A large sheet on which a project’s drawings are laid out for review.` },
      { term: `scale bar`, means: `A drawn bar marked in feet or meters that shrinks with the drawing.` },
      { term: `poché`, means: `Solid fill of the walls cut through on a plan, so they read clearly.` },
      { term: `hierarchy`, means: `Making the most important things largest and first.` },
      { term: `parti`, means: `The big idea organizing a design.` },
      { term: `review`, means: `The session where a project is presented and discussed.` },
    ],
    homework: {
      deed: `Make and present one board of a project to a real person`,
      how: `Take a project from this course or invent a small one. On a single sheet, put a title, your project statement, one site diagram, one plan with a scale bar and north arrow, and a section. Pin or tape it to a wall. Present it out loud to a friend in under five minutes, then write down every question they ask.`,
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'arch201-5',
    title: `Site practice: the buildable envelope and the overhang`,
    minutes: 13,
    goals: [
      `Draw the buildable envelope from setbacks and check lot coverage`,
      `Size a roof overhang for a south window and test it in winter`,
      `Catch the usual site-analysis mistakes before a client does`,
    ],
    steps: [
      {
        say: `Welcome to Practice. In unit 1 you learned to read a site. Today you use those tools on a lot with rules, where the numbers decide what is allowed.`,
        board: {
          title: `Practice: a lot with rules`,
          lines: [
            `Setbacks give the buildable envelope`,
            `Lot coverage caps the footprint`,
            `An overhang is sized with the sun’s angle`,
            `Then check the work a second way`,
          ],
        },
      },
      { say: `First, find the zoning district on the city’s website. Setbacks, coverage and height are all listed under that district’s name.` },
      {
        say: `Start with setbacks. Draw the lot lines, pull each one inward by its setback, and what is left is the envelope, the area where walls may stand.`,
        board: {
          title: `The buildable envelope`,
          lines: [
            `Lot 60 ft wide × 100 ft deep`,
            `Front setback 20 ft, rear 25 ft, each side 5 ft`,
            `Width: 60 − 5 − 5 = 50 ft`,
            `Depth: 100 − 20 − 25 = 55 ft`,
            `Envelope: 50 × 55 = 2,750 sq ft`,
          ],
        },
      },
      { say: `The envelope says where you may build, not how much. Zoning also sets lot coverage: the share of the lot that the building’s footprint may cover.` },
      {
        solve: {
          title: `Lot coverage`,
          prompt: `The 60 by 100 ft lot is zoned for a maximum lot coverage of 30%. What is the largest house footprint allowed, in square feet?`,
          answer: 1800,
          unit: `square feet`,
          hints: [
            `First find the lot’s area: 60 × 100.`,
            `6,000 sq ft × 0.30 is the answer.`,
          ],
          solution: `Lot area = 60 × 100 = 6,000 sq ft. Maximum footprint = 6,000 × 0.30 = 1,800 sq ft. That is less than the 2,750 sq ft envelope, so coverage is the stricter limit.`,
        },
      },
      { say: `Notice what happened. The envelope looked generous, but a second rule was tighter. List every rule before you trust any one of them.` },
      {
        check: {
          ask: `A client wants a 2,400 sq ft footprint on that lot. The envelope is 2,750 sq ft. Coverage is capped at 1,800. Can it be built as drawn?`,
          replies: [`Yes, it fits inside the envelope`, `No, it breaks the coverage limit`, `Yes, if it has two stories`, `Yes, if the setbacks are cut in half`],
          right: 1,
          why: `Every zoning rule applies at once, and the strictest one wins. The footprint, one floor’s outline, may not pass 1,800 sq ft however much room the envelope has.`,
        },
      },
      { say: `Easements shrink it further. An easement is a strip where a utility or neighbor has a legal right, such as a sewer line. You can’t build over one.` },
      {
        say: `Now the sun, in numbers. A roof overhang shades a window in summer and lets winter sun in. Its depth comes from the sun’s angle at noon.`,
        board: {
          title: `Sizing an overhang`,
          lines: [
            `Shade reaches down = depth × tan(sun altitude)`,
            `Summer noon at 40° N: 73.5°, tan about 3.4`,
            `Winter noon at 40° N: 26.5°, tan about 0.5`,
            `Depth to shade a window = window height ÷ 3.4`,
          ],
        },
      },
      {
        solve: {
          title: `Overhang depth`,
          prompt: `A south window is 5 feet tall. The overhang sits right at its top. To shade all of it at summer noon, when tan of the sun’s angle is about 3.4, how deep must the overhang be, in feet?`,
          answer: 1.5,
          tolerance: 0.1,
          unit: `feet`,
          hints: [
            `Shade reaches down = depth × 3.4. You want it to reach 5 feet.`,
            `Depth = 5 ÷ 3.4.`,
          ],
          solution: `Depth = window height ÷ tan(altitude) = 5 ÷ 3.4 = 1.47 ft, about 1.5 ft, or 18 inches. A 1.5-foot eave is a normal size, so this works without strange roofs.`,
        },
      },
      {
        solve: {
          title: `Does winter sun get in?`,
          prompt: `Same 1.5 ft overhang. At winter noon the tan of the sun’s angle is about 0.5. How far down the wall does the overhang’s shadow reach, in feet?`,
          answer: 0.75,
          tolerance: 0.05,
          unit: `feet`,
          hints: [
            `Shade reaches down = depth × tan(altitude).`,
            `1.5 × 0.5 is the answer.`,
          ],
          solution: `Shadow reaches 1.5 × 0.5 = 0.75 ft, or 9 inches, down the window. The other 4.25 feet of the 5-foot window sits in winter sun. One overhang, two seasons.`,
          after: `Nine inches of shade in winter and five feet in summer. That is passive design: no machinery, just geometry.`,
        },
      },
      { say: `The hottest weeks come after the longest day, in July and August, when the sun is lower than at the solstice. Check a sun-path chart.` },
      { say: `This is why the south wall is the easy one. East and west walls get low sun at the day’s ends, and no overhang can stop that.` },
      {
        check: {
          ask: `The survey’s north arrow points 12° off the sheet’s top. Your phone’s compass says north is straight up the sheet. Which do you trust?`,
          replies: [`The survey’s north arrow`, `The phone’s compass`, `Whichever looks neater`, `The neighbor’s plan`],
          right: 0,
          why: `A licensed surveyor set the survey’s north. A phone shows magnetic north, which differs from true north by a local angle, and metal nearby throws it off further.`,
        },
      },
      { say: `Come to the demonstration table. Otto has added a paper overhang to the model’s south window and a clip lamp on his arm.` },
      {
        lab: {
          title: `Testing the overhang`,
          at: 0,
          intro: `Stand at the demonstration table. The model house has a south window with a paper overhang, and Otto’s lamp can be set to summer or winter noon.`,
          steps: [
            {
              do: `Set the lamp high, as summer noon`,
              see: `The overhang’s shadow drops past the bottom of the window. The glass is in shade and the paper room behind it stays cool.`,
            },
            {
              do: `Lower the lamp, as winter noon`,
              see: `The shadow shrinks to a thin band at the top. A bright patch of light reaches across the floor of the model.`,
            },
            {
              do: `Lengthen the overhang by half`,
              ask: `What does a much deeper overhang do in winter?`,
              replies: [`It starts to shade the winter sun too`, `Nothing changes`, `It lets in more winter sun`],
              right: 0,
              why: `Shade reaches down depth × tan(altitude). A deeper eave raises the winter shadow too, so there is a limit: deep enough for summer, short enough for winter.`,
            },
          ],
          record: `In your own words: how did you find the right length for the overhang?`,
          after: `You tuned one length against two sun angles. That is how designers set eaves on every south wall.`,
        },
      },
      { say: `Lab done. You tuned one number against two sun angles. That is the whole skill of sizing a fixed shade.` },
      {
        say: `Four mistakes catch beginners on site work: measuring from the curb, mixing feet and inches, forgetting an easement, and reading the wrong scale.`,
        board: {
          title: `Catch it before the client does`,
          lines: [
            `Setbacks run from the lot line, not the curb or fence`,
            `Write units on every number: ft or in`,
            `Check the scale against one known length`,
            `Redo one number a second way`,
          ],
        },
      },
      {
        note: {
          prompt: `In your own words: list the rules to check on a lot before you draw a building on it, in the order you would check them.`,
          example: `Zoning district, setbacks, lot coverage, height limit, easements, flood zone. I would start with zoning, because it sets all the other numbers.`,
        },
      },
      { pause: `Questions? Zoning rules differ by town, so ask if you’re unsure how to find yours. We’ll do that properly in a moment.` },
      { say: `Next, the same discipline for the client’s program: numbers, money and a plan someone else drew badly.` },
    ],
    recap: [
      `The envelope is the lot minus setbacks. Lot coverage caps the footprint. Every rule applies, and the strictest wins.`,
      `Overhang depth = window height ÷ tan(summer noon altitude). Then check winter: shade = depth × tan(winter altitude).`,
      `Use the surveyor’s north and the lot line, never a phone’s compass or the curb.`,
      `Write units, check the scale on a known length, and redo one number a second way.`,
    ],
    words: [
      { term: `buildable envelope`, means: `The area of a lot left after the setbacks, where walls may stand.` },
      { term: `lot coverage`, means: `The share of the lot that the building’s footprint may cover.` },
      { term: `footprint`, means: `The outline a building makes on the ground.` },
      { term: `easement`, means: `A strip of land where someone else has a legal right, such as a utility line.` },
      { term: `overhang`, means: `A roof or shade that projects beyond a wall to shade the glass below.` },
      { term: `true north`, means: `The direction of the geographic pole, as against what a compass shows.` },
    ],
    homework: {
      deed: `Find the zoning rules for a real lot and draw its envelope`,
      how: `1. Pick a lot you may study: your home, a family member’s, or a corner you can see from the street. 2. Look up its parcel map on your county assessor’s site and its zoning district on your city’s website. 3. Find the setbacks, maximum lot coverage and height limit. 4. Draw the lot and its envelope at a scale you note. 5. Work out the largest footprint. Save a one-page sheet with the sources named.`,
      link: `https://library.municode.com/`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'arch201-6',
    title: `Program practice: efficiency, budget and a bad plan fixed`,
    minutes: 13,
    goals: [
      `Work out a plan’s efficiency and the gross area a budget allows`,
      `Check rooms against common minimum sizes`,
      `Walk, count and furnish a plan to find what is wrong with it`,
    ],
    steps: [
      {
        say: `Unit 1 gave you net area, gross area and bubbles. Now we work as a studio does, with a budget in the room and a plan that someone else drew badly.`,
        board: {
          title: `Practice: numbers behind the program`,
          lines: [
            `Efficiency = net ÷ gross`,
            `Gross area × cost per sq ft = construction cost`,
            `Check each room against a minimum size`,
            `Walk it, count it, furnish it`,
          ],
        },
      },
      { say: `Every number in a program is a promise to the client. If you can’t say where a number came from, don’t put it on the page.` },
      { say: `Efficiency is the share of the floor that is rooms. The rest is walls, halls and stairs. It shows how much of the money becomes useful space.` },
      {
        solve: {
          title: `Efficiency`,
          prompt: `A plan has 1,000 sq ft of rooms (net) and 1,250 sq ft of total floor (gross). What is its efficiency, as a percent?`,
          answer: 80,
          tolerance: 0.5,
          unit: `percent`,
          hints: [
            `Efficiency = net ÷ gross.`,
            `1,000 ÷ 1,250 is the answer, as a percent.`,
          ],
          solution: `1,000 ÷ 1,250 = 0.80, so the plan is 80% efficient. Twenty percent of every dollar of floor goes to walls, halls and stairs.`,
        },
      },
      { say: `Rough figures: an office building is often 80 to 85 percent efficient. A hospital, with wide corridors and many services, may be nearer 60 to 70.` },
      {
        say: `Money comes from area. Your contractor or the client’s cost estimator gives you a cost per square foot. Never invent that number yourself.`,
        board: {
          title: `Budget and area`,
          lines: [
            `Cost = gross area × cost per sq ft`,
            `Max gross area = budget ÷ cost per sq ft`,
            `Use a figure from the client’s builder or estimator`,
            `Cost per sq ft changes by place, year and building`,
          ],
        },
      },
      {
        solve: {
          title: `What can the budget buy?`,
          prompt: `A client has $420,000 for construction. The builder estimates $280 per square foot. What is the largest gross area, in square feet, that the budget allows?`,
          answer: 1500,
          unit: `square feet`,
          hints: [
            `Max gross area = budget ÷ cost per sq ft.`,
            `420,000 ÷ 280 is the answer.`,
          ],
          solution: `420,000 ÷ 280 = 1,500 sq ft gross. Remember it is gross, so halls, stairs and walls count against it.`,
        },
      },
      {
        solve: {
          title: `Over budget?`,
          prompt: `The client’s program totals 1,300 sq ft net. You allow 20% for walls and halls. By how many square feet does the gross area exceed the 1,500 the budget allows?`,
          answer: 60,
          unit: `square feet`,
          hints: [
            `Gross = 1,300 × 1.20.`,
            `1,560 − 1,500 is the answer.`,
          ],
          solution: `Gross = 1,300 × 1.20 = 1,560 sq ft. The budget allows 1,500, so the program is 60 sq ft over. That is small enough to fix with a tighter plan, but not to hide.`,
        },
      },
      { say: `A small overage like that is normal early on. Plans tighten by cutting halls, merging rooms and moving stairs, not by squeezing furniture.` },
      {
        check: {
          ask: `You find the program is 60 sq ft over budget. What is the professional move?`,
          replies: [`Quietly shrink every room`, `Show the client the gap and the options`, `Raise the budget yourself`, `Say nothing and hope`],
          right: 1,
          why: `The program is an agreement. Tell the client early, with choices: trim a room, tighten the halls, or find money. Quiet changes break the agreement.`,
        },
      },
      {
        say: `Rooms need minimum sizes too. In common U.S. residential code, one habitable room is at least 120 sq ft, others 70, and none narrower than 7 feet.`,
        board: {
          title: `Quick room checks`,
          lines: [
            `Habitable rooms 7 ft across (kitchens excepted)`,
            `One room 120 sq ft or more; others 70 or more`,
            `Leave about 36 in to walk around furniture`,
            `Queen bed 60 × 80 in. Hall 36 in clear`,
          ],
        },
      },
      {
        check: {
          ask: `A bedroom is drawn 6 ft 8 in by 12 ft. What is the problem?`,
          replies: [`It is too long`, `It is narrower than the usual 7 ft minimum`, `It needs a second window`, `Nothing, 80 sq ft is plenty`],
          right: 1,
          why: `Codes commonly want habitable rooms at least 7 feet across. Even if the area passes, a room that narrow fails on one dimension. Check your local code.`,
        },
      },
      { say: `Furniture is the honest test of size. A bedroom must hold a bed, a way around it, and a door that swings without hitting either.` },
      { say: `Imani has a plan from a first-year student. It looks fine at a glance. Go to the drafting tables and find what’s wrong with it.` },
      {
        lab: {
          title: `Fixing a plan`,
          at: 1,
          intro: `Sit at the drafting table. The plan in front of you has a front door, a living room, a kitchen, two bedrooms and one bath. Test it three ways.`,
          steps: [
            {
              do: `Walk it: trace a path from the door to the bath`,
              see: `Your pencil goes through the larger bedroom to reach the bath. Anyone using the bath at night would walk through someone’s bed.`,
            },
            {
              do: `Fix it: open the bath onto the hall`,
              ask: `A new hall is 3 ft wide and 10 ft long. How much area does it add?`,
              replies: [`13 sq ft`, `30 sq ft`, `300 sq ft`],
              right: 1,
              why: `3 × 10 = 30 sq ft. It is more gross area, but it keeps the path out of the bedroom. A plan that works is worth the thirty feet.`,
            },
            {
              do: `Furnish it: draw the sofa and a 36-inch path`,
              see: `The living room is 9 ft wide. A 7-foot sofa along that wall leaves only 2 feet beside it, too little for a 36-inch path. Widen the room or move the sofa to a long wall.`,
            },
            {
              do: `Count it again`,
              see: `With the hall added, the net area is unchanged and the gross rises by 30 sq ft, so efficiency falls a little. Write both numbers on the sheet.`,
            },
          ],
          record: `In your own words: which of the three tests, walk, count or furnish, found the worst problem?`,
          after: `Each test caught something different. Run all three on every plan before anyone else sees it.`,
        },
      },
      { say: `Notice that none of those problems showed in the area numbers. A plan can pass the arithmetic and still fail in a person’s day.` },
      {
        say: `That is your self-check. It takes ten minutes and saves a bad critique. Make it a habit at every stage, not just at the end.`,
        board: {
          title: `Walk it, count it, furnish it`,
          lines: [
            `Walk: a finger from the door to every room`,
            `Count: net, gross, efficiency, cost`,
            `Furnish: bed, table and sofa at scale`,
            `Ask: what would a stranger find confusing?`,
          ],
        },
      },
      { say: `Keep a one-page summary with every plan: rooms, net, gross, efficiency and cost. It is the first thing a client or reviewer asks to see.` },
      {
        explain: {
          ask: `Explain to a client why gross area, not net area, is the number that sets the cost.`,
          look: [`gross`, `walls`, `halls`, `cost`, `build`, `floor`],
          model: `The builder has to build all the floor, including walls, halls and stairs, not just the rooms. So the cost follows gross area. A plan with more halls costs more for the same rooms.`,
        },
      },
      { pause: `Any questions? The cost figures here are made up for practice. Real ones come from a builder or an estimator in your area.` },
      { say: `Next, stairs, ramps and exits again, but squeezed into a real plan where something has to give.` },
    ],
    recap: [
      `Efficiency = net ÷ gross. Cost = gross area × cost per sq ft, from the client’s builder, never your guess.`,
      `Max gross area = budget ÷ cost per sq ft. If the program is over, tell the client and offer options.`,
      `Check room sizes against local code: habitable rooms commonly 7 ft or more in each direction.`,
      `Before anyone sees a plan, walk it, count it and furnish it.`,
    ],
    words: [
      { term: `efficiency`, means: `Net area divided by gross area, as a percent.` },
      { term: `cost per square foot`, means: `The builder’s price for each square foot of gross floor area.` },
      { term: `habitable room`, means: `A room for living, sleeping, eating or cooking, as the code defines it.` },
      { term: `scope`, means: `Everything the project is agreed to include.` },
      { term: `clearance`, means: `The free space left around furniture or a door.` },
    ],
    homework: {
      deed: `Measure a real room and run the three tests on its plan`,
      how: `1. Pick a small apartment, a dorm suite or one floor of a house you may measure. 2. Measure each room with a tape. 3. Draw a plan on graph paper at 1/4" = 1 ft. 4. Walk it with a pencil from the entry to every room. 5. Count the net, gross and efficiency. 6. Draw the main furniture at scale. Write down the three biggest problems you find.`,
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'arch201-7',
    title: `Stairs, ramps and exits: practice in a tight plan`,
    minutes: 14,
    goals: [
      `Lay out a stair for an awkward floor height and check it fits`,
      `Plan a ramp with landings for a tall rise`,
      `Work out occupant load and the number of exits`,
    ],
    steps: [
      {
        say: `In unit 1 you learned the limits. In a real plan the stair, the ramp and the exits all have to fit in a hole you left for them. Work from the height.`,
        board: {
          title: `Practice: make it fit and make it legal`,
          lines: [
            `Stair: height → risers → treads → run`,
            `Ramp: rise × 12 = run, landings between runs`,
            `Exits: area ÷ factor = occupants → exits`,
            `Then check that it fits the plan`,
          ],
        },
      },
      { say: `Ramps, stairs and exits all begin as simple arithmetic. The skill is doing it carefully, then checking whether the result fits.` },
      {
        solve: {
          title: `Risers for a tall floor`,
          prompt: `A house has 12 ft 6 in from one finished floor to the next. With a maximum riser of 7-3/4 in, what is the fewest equal risers that works?`,
          answer: 20,
          unit: `risers`,
          hints: [
            `12 ft 6 in is 150 inches. Divide by 7.75.`,
            `150 ÷ 7.75 = 19.35. Round up.`,
          ],
          solution: `150 ÷ 7.75 = 19.35. Nineteen risers would each be 7.89 in, too tall. Twenty risers give 7.5 in each, which is legal. Always round up, never down.`,
        },
      },
      {
        solve: {
          title: `How long is the run?`,
          prompt: `That stair has 20 risers and so 19 treads of 10 in each. How long is its run, in feet (to the nearest tenth)?`,
          answer: 15.8,
          tolerance: 0.1,
          unit: `feet`,
          hints: [
            `Run = number of treads × tread depth.`,
            `19 × 10 = 190 inches. Divide by 12.`,
          ],
          solution: `Run = 19 × 10 = 190 in = 15.8 ft. A straight stair this high needs almost 16 feet of floor length. That is why tall stairs often turn.`,
        },
      },
      { say: `Look at what that number says. Sixteen feet is longer than many living rooms. A stair is never an afterthought: it takes real floor.` },
      {
        say: `A long stair can turn. A landing joins two flights. In houses, a landing is as wide as the stair and at least 36 inches deep in the way you walk.`,
        board: {
          title: `Does it fit?`,
          lines: [
            `Straight stair of 20 risers: run about 15.8 ft`,
            `Turn it with a landing: two flights side by side`,
            `Landing at least as wide as the stair, 36 in deep`,
            `Headroom clear at least 6 ft 8 in over every tread`,
          ],
        },
      },
      {
        check: {
          ask: `Floors are 9 ft apart, but the plan leaves only 8 ft of length for the stair’s run. What is a sound fix?`,
          replies: [`Make the risers taller than code allows`, `Shorten the treads below 10 in`, `Turn the stair with a landing or move it to a longer space`, `Leave the stair out`],
          right: 2,
          why: `Riser and tread limits protect people on the stairs. Don’t bend them. Instead, change the shape (a turn or a U) or the location so the run fits.`,
        },
      },
      {
        say: `Ramps follow the same logic. At 1:12 a ramp is long, and the ADA also limits the rise of one run to 30 inches. Above that you need a landing.`,
        board: {
          title: `Ramp with a landing`,
          lines: [
            `Slope at most 1:12; width at least 36 in clear`,
            `Rise of one run at most 30 in`,
            `Landing between runs at least 60 in long`,
            `Handrails on both sides when rise is over 6 in`,
          ],
        },
      },
      {
        solve: {
          title: `A 42-inch rise`,
          prompt: `An entry is 42 inches above grade. Use two runs, the first rising the full 30 inches and the second the other 12, joined by one 5-foot landing. What is the ramp’s total length, in feet?`,
          answer: 47,
          unit: `feet`,
          hints: [
            `At 1:12, each inch of rise needs one foot of run.`,
            `30 ft + 12 ft + the 5 ft landing is the answer.`,
          ],
          solution: `First run: 30 in of rise × 12 = 360 in = 30 ft. Second run: 12 × 12 = 144 in = 12 ft. Add the 5-ft landing: 30 + 12 + 5 = 47 ft. A tall entry may be better solved by lowering the floor.`,
        },
      },
      { say: `Forty-seven feet is the honest cost of a tall entry. Often the better answer is to lower the entry floor, or add a short stair beside the ramp.` },
      {
        say: `Now exits. Occupant load is how many people a space is designed for. You get it by dividing the area by a factor set for the use.`,
        board: {
          title: `Occupant load factors (sq ft per person)`,
          lines: [
            `Tables and chairs (café, meeting): 15 net`,
            `Classroom: 20 net`,
            `Library reading room: 50 net`,
            `Business offices: 150 gross`,
            `Check the table in your adopted code`,
          ],
        },
      },
      {
        solve: {
          title: `Occupant load`,
          prompt: `A community room has 900 sq ft of net floor area, with tables and chairs, at 15 sq ft per person. What is its occupant load, in people?`,
          answer: 60,
          unit: `people`,
          hints: [
            `Occupant load = area ÷ factor.`,
            `900 ÷ 15 is the answer.`,
          ],
          solution: `900 ÷ 15 = 60 people. That is a design number, not a guess at who will come. The exit rules, fire sprinklers and door widths all start from it.`,
        },
      },
      { say: `That figure also drives the width of doors and corridors and whether sprinklers are needed. One small division feeds many rules.` },
      {
        check: {
          ask: `That room holds 60 people. Using the common rule from unit 1, what do you plan for exits?`,
          replies: [`One exit is enough`, `Two exits, placed far apart`, `Three exits side by side`, `A window counts as the second`],
          right: 1,
          why: `A room for 50 or more people usually needs two exits, set far apart so one fire cannot block both. Check your adopted code for exact limits.`,
        },
      },
      { say: `Back to the drafting tables. Otto has left a stair job on the trace, with one trap in it. See if you catch it.` },
      {
        lab: {
          title: `A stair with a trap`,
          at: 1,
          intro: `Sit at the drafting table. The floor-to-floor height is 11 feet. This is a house, so the riser may be at most 7-3/4 inches.`,
          steps: [
            {
              do: `Convert the height`,
              see: `11 feet is 132 inches. Divide by the maximum riser: 132 ÷ 7.75 is 17.03.`,
            },
            {
              do: `Pick the number of risers`,
              ask: `With 17 risers each is 7.76 in. What do you choose?`,
              replies: [`17, it rounds to 7.75`, `18 risers`, `16 risers`],
              right: 1,
              why: `7.76 is over 7.75, even by a hair. The rule is a maximum, so you go up: 18 risers of 7.33 in. Never round the riser to fit the limit.`,
            },
            {
              do: `Count the treads and the run`,
              ask: `With 18 risers and 10-inch treads, how long is the run?`,
              replies: [`170 in, 14.2 ft`, `180 in, 15 ft`, `190 in, 15.8 ft`],
              right: 0,
              why: `Treads are one fewer than risers: 17 × 10 = 170 in. The top step is the floor itself, so a common mistake is counting 18.`,
            },
            {
              do: `Comfort check: 2 × riser + tread`,
              see: `2 × 7.33 + 10 = 24.7 in, inside the comfortable range of about 24 to 26. The stair will feel natural to climb.`,
            },
          ],
          record: `In your own words: where was the trap, and how would you catch it next time?`,
          after: `A hair over the limit would have failed an inspection. Checking the rounding is the habit that saves you.`,
        },
      },
      { say: `The trap was a hundredth of an inch. Inspectors do measure, and a stair a hair over the limit can fail and have to be rebuilt.` },
      {
        say: `Three stair mistakes recur. Rounding the riser count down. Counting treads equal to risers. Measuring floor to floor between the wrong surfaces.`,
        board: {
          title: `Stair mistakes`,
          lines: [
            `Round the riser count up, never down`,
            `Treads = risers − 1`,
            `Height is finished floor to finished floor`,
            `Recheck after the floor finish changes`,
          ],
        },
      },
      {
        check: {
          ask: `A stair has 16 risers. How many treads does it have?`,
          replies: [`17`, `16`, `15`, `14`],
          right: 2,
          why: `The top riser lands on the upper floor, which acts as the last tread. So treads are one fewer than risers: 15.`,
        },
      },
      {
        explain: {
          ask: `Explain why you round the number of risers up and never the riser height down to fit the limit.`,
          look: [`maximum`, `limit`, `round`, `up`, `equal`, `trip`],
          model: `The riser has a maximum, so rounding it down to look like the limit would break the rule. I round the count of risers up, which makes each riser a little lower and every step equal, so nobody trips.`,
        },
      },
      { pause: `Questions? Codes change every few years. Always check the version your town has adopted before you rely on a number.` },
      { say: `Next, the last practice: telling it on a board, and taking a critique without flinching.` },
    ],
    recap: [
      `Stairs: floor-to-floor height ÷ maximum riser, round up, treads one fewer than risers, run = treads × tread depth.`,
      `A stair too long for its space turns with a landing; never bend the riser and tread limits.`,
      `A ramp is 1:12 at most, with a landing at least every 30 in of rise. Total length includes the landings.`,
      `Occupant load = area ÷ factor. A room for 50 or more people usually needs two exits, far apart.`,
    ],
    words: [
      { term: `occupant load`, means: `The number of people a space is designed for, from area divided by a use factor.` },
      { term: `riser`, means: `The vertical part of a step, or its height.` },
      { term: `tread`, means: `The part of a step you walk on, or its depth.` },
      { term: `landing`, means: `A flat platform in a stair or ramp, where people can rest or turn.` },
      { term: `run`, means: `The horizontal length of a stair or ramp.` },
      { term: `egress`, means: `The way out of a building in an emergency.` },
    ],
    homework: {
      deed: `Measure a real stair and check it against the common limits`,
      how: `1. Pick a stair in a building you may visit: a house, your school or a library. 2. Measure the height of three risers and the depth of three treads. 3. Count all the risers. 4. Check each against 7-3/4 in and 10 in for a house, or 7 and 11 for a public building. 5. Work out 2 × riser + tread. 6. Write whether it passes and what you would fix. Touch nothing and take no risks.`,
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'arch201-8',
    title: `Board practice: scale, grids and taking a critique`,
    minutes: 13,
    goals: [
      `Convert between a drawing’s paper length and the real length`,
      `Lay out a board on a grid that fits the sheet`,
      `Turn a critique into a short, honest revision list`,
    ],
    steps: [
      {
        say: `Unit 1 told you what a board needs. Now the arithmetic of making it fit, and the harder skill: hearing criticism and using it.`,
        board: {
          title: `Practice: boards that work`,
          lines: [
            `Scale, both ways`,
            `A grid for the sheet`,
            `Critique → list → revision`,
            `Check that every drawing agrees`,
          ],
        },
      },
      { say: `Measure with the right ruler. Many errors come from reading the wrong face of the scale, so use the one marked with your drawing’s scale.` },
      {
        say: `Architectural scales are fractions of an inch to a foot. Learn the two you use most, quarter and eighth inch, so you can convert at a glance.`,
        board: {
          title: `Scale both ways`,
          lines: [
            `1/4" = 1'-0": 1 inch on paper is 4 ft; ratio 1:48`,
            `1/8" = 1'-0": 1 inch on paper is 8 ft; ratio 1:96`,
            `Real length = paper length × feet per inch`,
            `Paper length = real length ÷ feet per inch`,
          ],
        },
      },
      {
        solve: {
          title: `Reading a plan`,
          prompt: `On a plan drawn at 1/4" = 1'-0", the living room measures 5-1/2 inches long. How long is the room in real feet?`,
          answer: 22,
          unit: `feet`,
          hints: [
            `At 1/4" scale, 1 inch of paper is 4 feet.`,
            `5.5 × 4 is the answer.`,
          ],
          solution: `5.5 in × 4 ft per inch = 22 ft. Always measure with an architect’s scale, not an ordinary ruler, and check the sheet’s scale first.`,
        },
      },
      {
        solve: {
          title: `Drawing a wall`,
          prompt: `A 30-foot wall is drawn at 1/8" = 1'-0". How long is it on the paper, in inches?`,
          answer: 3.75,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `At 1/8" scale, each foot is 0.125 inch.`,
            `30 × 0.125 is the answer.`,
          ],
          solution: `30 ft × 0.125 in per foot = 3.75 in, or 3-3/4 inches. A small drawing, but it shows the idea at the board’s smaller scale.`,
        },
      },
      { say: `Going back and forth between paper and real length is what lets you plan a board before you draw a line on it.` },
      {
        check: {
          ask: `A plan drawn at 1/4" = 1'-0" is photocopied at 50% size. What is its true scale now?`,
          replies: [`Still 1/4" = 1'-0"`, `1/8" = 1'-0"`, `1/2" = 1'-0"`, `It cannot be known`],
          right: 1,
          why: `Half size halves every length, so each foot on the drawing is half as long: 1/8 inch. The written scale is now wrong, while a drawn scale bar shrank with it.`,
        },
      },
      { say: `That is why every sheet gets a scale bar. Copies, screens and printers all resize, and the bar resizes along with the drawing.` },
      {
        say: `Now the sheet itself. A grid keeps drawings aligned. Subtract the margins, subtract the gutters between columns, and divide what is left.`,
        board: {
          title: `A board grid`,
          lines: [
            `ARCH E sheet: 36 × 48 in`,
            `Margin 2 in all round: live width 48 − 4 = 44 in`,
            `Four columns, three gutters of 1 in`,
            `Column width = (44 − 3) ÷ 4`,
          ],
        },
      },
      {
        solve: {
          title: `Column width`,
          prompt: `The ARCH E board is 48 inches wide, with 2-inch margins at each side, and four equal columns separated by three 1-inch gutters. How wide is each column, in inches?`,
          answer: 10.25,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `Live width = 48 − 2 − 2.`,
            `Take away the three 1-inch gutters, then divide by 4.`,
          ],
          solution: `Live width = 48 − 4 = 44 in. Minus three gutters of 1 in leaves 41 in. Divided by 4 columns, each is 10.25 in. A drawing may span two columns and the gutter between them.`,
        },
      },
      { say: `Align every drawing to the grid’s edges. Even spacing is the cheapest way to make a board look as if it was designed.` },
      { say: `A critique is not a verdict. It is information from people who looked hard. Listen, write every comment down, and don’t defend while it happens.` },
      {
        say: `After the critique, sort what you heard. Some comments you fix now. Some you think about. Some you may disagree with, but then you need a reason.`,
        board: {
          title: `Using a critique`,
          lines: [
            `Write every comment; do not argue`,
            `Sort: fix now, consider, disagree with a reason`,
            `Fix the biggest problem first`,
            `Keep one dated revision list`,
          ],
        },
      },
      {
        check: {
          ask: `A reviewer says, "I can’t tell where the entrance is." What is she really telling you?`,
          replies: [`She is wrong`, `The entrance is not legible, in the drawing or in the design`, `Your font is too small`, `The building has too many doors`],
          right: 1,
          why: `A comment about not understanding is data. The entrance may be hidden in the building or only in the drawing. Either way, you fix it, and you can ask her which.`,
        },
      },
      { say: `Go to the pin-up wall. Imani’s boards are up for review, and three classmates have said what they think. Help her sort what they said.` },
      {
        lab: {
          title: `A mock critique`,
          at: 2,
          intro: `Stand at the pin-up wall. Imani’s boards are up, and her classmates have left three comments. Read them with her.`,
          steps: [
            {
              do: `Read the three comments aloud and write them down`,
              see: `"Which way is north?" "The section shows a different stair than the plan." "I don’t get the idea." You write them as said, without answers. Imani nods. Defending now would only hide what the comments are for.`,
            },
            {
              do: `Choose the most urgent to fix`,
              ask: `Which comment must Imani fix before the review at four?`,
              replies: [`The section and plan disagree about the stair`, `Which way is north?`, `I don’t get the idea`],
              right: 0,
              why: `Two drawings that contradict each other are an error, and a reviewer will lose trust in the whole board. North and the idea are fixes too, but the contradiction comes first.`,
            },
            {
              do: `Sort the other two`,
              see: `North goes on the fix-now list: add an arrow to each plan. The idea goes in consider: Imani will write a clearer one-sentence statement and test it on a friend.`,
            },
          ],
          record: `In your own words: how did sorting the comments make the criticism feel different?`,
          after: `Three comments, three clear actions. A critique you can sort is a critique you can use.`,
        },
      },
      { say: `After a review, make the list the same night, while the words are fresh. By morning you will have forgotten the exact wording.` },
      {
        code: {
          title: `A revision list`,
          kind: 'write',
          prompt: `Write a numbered revision list of three to five items, 50 to 110 words, from critique comments on your own project. Say what you will change and why.`,
          starter: `1. Fix the plan.`,
          tests: [
            { name: `50 to 110 words`, words: [50, 110] },
            { name: `A numbered list of 3 to 5 items`, count: `(^|\\n)\\s*[0-9][.)]`, min: 3, max: 5 },
            { name: `Names a drawing`, uses: `plan|section|elevation|site|model|board` },
            { name: `Gives a reason`, uses: `because|so that|so the|since` },
          ],
          hints: [
            `Start each line with a number and a period, and name the drawing it changes.`,
            `End at least one item with "because" and the comment it answers.`,
          ],
          solution: `1. Redraw the section so its stair matches the plan, because a reviewer saw they disagreed.\n2. Add a north arrow and a scale bar to every plan so the board still reads after it is copied.\n3. Rewrite the idea as one sentence under the title, because two people said they could not find it.\n4. Move the model photo to the top left, since it is the strongest image.`,
          review: `Look for numbered items that each name a drawing and a reason tied to a real comment. Order matters: the errors first, then the clarity fixes.`,
          after: `That list is your plan for the night before the review. Short, ordered and honest is all it needs.`,
        },
      },
      {
        note: {
          prompt: `In your own words: one piece of criticism you have received, and what it was really telling you about the work.`,
          example: `A teacher said my essay "wandered". She meant I had no main point. I fixed it by writing the point first and cutting what didn’t serve it.`,
        },
      },
      { pause: `Any questions? Critique can be hard to hear. Ask me how I handle it, and you may get more than you expected.` },
      { say: `That is the practice unit. Next, On the Job: how architects do this work for clients, with real documents, codes and deadlines.` },
    ],
    recap: [
      `At 1/4" = 1'-0", 1 inch of paper is 4 feet. At 1/8", it is 8 feet. A drawn scale bar survives copying; a written scale does not.`,
      `A grid: sheet width − margins − gutters, then divide by the number of columns.`,
      `In a critique, write everything down and don’t argue. Sort into fix now, consider, and disagree with a reason.`,
      `Fix drawings that contradict each other first. A short, dated revision list keeps you honest.`,
    ],
    words: [
      { term: `architect’s scale`, means: `A three-sided ruler with several drawing scales marked on it.` },
      { term: `gutter`, means: `The space between columns on a board.` },
      { term: `live area`, means: `The part of a sheet inside the margins where drawings go.` },
      { term: `critique`, means: `A structured review where others tell you what works and what doesn’t.` },
      { term: `revision`, means: `A new version of the work made after feedback.` },
    ],
    homework: {
      deed: `Get a real critique and write a revision list`,
      how: `1. Take any project drawing or plan of yours. 2. Show it to two people for five minutes each and say nothing in defense. 3. Write down every comment, word for word. 4. Sort them into fix now, consider, disagree with a reason. 5. Write a numbered revision list of three to five items. Save the page with the comments and the list.`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'arch201-9',
    title: `On the job: the site package for a new client`,
    minutes: 14,
    goals: [
      `Name the documents an architect gathers about a site and who produces each`,
      `Work out a lot’s largest floor area from its zoning`,
      `Report the site to a client in one clear page`,
    ],
    steps: [
      {
        say: `Welcome to On the Job. A client, Marta, has bought a vacant corner lot and wants a small café. Before you sketch, you gather the facts.`,
        board: {
          title: `On the job: the site package`,
          lines: [
            `Survey: the lot’s lines, from a licensed surveyor`,
            `Zoning: what the city allows`,
            `Soils: what the ground can carry`,
            `Utilities and flood: what is under and around it`,
          ],
        },
      },
      { say: `This is how every office starts a job. The case runs through the next three lessons: Marta’s café, from the lot to the permit to the building site.` },
      {
        say: `The survey comes first. A licensed land surveyor signs a drawing of the lot’s boundaries, easements and corners. That is the legal record.`,
        board: {
          title: `The site package`,
          lines: [
            `Boundary survey, plus topographic survey (contours)`,
            `Zoning district, setbacks, height and parking rules`,
            `Geotechnical report: soil strength and groundwater`,
            `Utility locations: water, sewer, power, gas`,
            `Flood zone from the FEMA flood map`,
          ],
        },
      },
      {
        say: `You never trace property lines from a county map or a satellite photo. Those maps are for taxes and are not accurate enough to build against.`,
        board: {
          title: `Who gives which fact`,
          lines: [
            `Boundary: a licensed land surveyor`,
            `Soil: a geotechnical engineer`,
            `Zoning: the city’s planning office`,
            `Flood zone: the FEMA map`,
            `Never trace lot lines from a tax map`,
          ],
        },
      },
      {
        check: {
          ask: `The county’s online map and the stamped survey disagree by three feet on the side line. Which do you build from?`,
          replies: [`The county map`, `The stamped survey`, `The average of the two`, `What the client remembers`],
          right: 1,
          why: `Online parcel maps are drawn for tax records and say so in fine print. The surveyor’s signed drawing is the legal boundary.`,
        },
      },
      { say: `A topographic survey adds contours, trees, curbs, poles and visible utilities. Ask for it early, because your slope and sun study depends on it.` },
      { say: `Zoning also may cap floor area ratio, or FAR: total floor area divided by lot area. A FAR of 0.5 allows a total floor area of half the lot.` },
      {
        solve: {
          title: `Largest floor area`,
          prompt: `Marta’s lot is 80 ft by 125 ft. Zoning caps the floor area ratio at 0.5. What is the largest total floor area allowed, in square feet?`,
          answer: 5000,
          unit: `square feet`,
          hints: [
            `Lot area = 80 × 125.`,
            `10,000 sq ft × 0.5 is the answer.`,
          ],
          solution: `Lot area = 80 × 125 = 10,000 sq ft. FAR 0.5 means total floor area up to 0.5 × 10,000 = 5,000 sq ft, over all floors. A 1,800 sq ft café fits easily.`,
        },
      },
      { say: `Below ground, a geotechnical engineer drills test borings and reports on soil strength, groundwater and suitable foundations.` },
      {
        check: {
          ask: `Which document tells the structural engineer how much load the soil can safely carry?`,
          replies: [`The geotechnical report`, `The zoning map`, `The wind rose`, `The boundary survey`],
          right: 0,
          why: `Only borings and lab tests can show what is in the ground. The geotechnical engineer reports bearing capacity, and the structural engineer sizes footings from it.`,
        },
      },
      { say: `Before anyone digs in the U.S., a call to 811 gets buried lines marked free. State law requires it. The contractor calls; you plan for what it finds.` },
      { say: `Check the FEMA flood map for the parcel. In a mapped high-risk zone, rules can set the floor height, and a lender may require flood insurance.` },
      { say: `Come to the pin-up wall. Marta’s survey is pinned up there, with the zoning sheet beside it. Read it the way an office does.` },
      {
        lab: {
          title: `Reading Marta’s survey`,
          at: 2,
          intro: `Stand at the pin-up wall. Marta’s boundary survey is pinned up beside the city’s zoning sheet for her district.`,
          steps: [
            {
              do: `Find the north arrow and the scale bar`,
              see: `North points 8° off the sheet’s top, and a bar marks 20 feet. You note both. Every drawing you make from this survey must carry the same north.`,
            },
            {
              do: `Read the easement along the rear line`,
              ask: `The survey shows a 10-ft utility easement at the back of the lot. What does it mean for the café?`,
              replies: [`Nothing may be built over it`, `It is part of the buildable area`, `It only matters in winter`],
              right: 0,
              why: `The utility has a legal right to that strip, so no building goes on it. Draw it on your site plan and keep walls and foundations clear.`,
            },
            {
              do: `Lay the zoning setbacks over the survey`,
              see: `The setbacks pull a shaded envelope in from the lot lines. The easement trims the rear of it further. What is left is the real place to build.`,
            },
            {
              do: `Mark the low corner and the flood zone`,
              see: `Contours fall to the street corner. The FEMA map shows the lot outside the high-risk zone, but you note the low corner as a drainage problem to solve.`,
            },
          ],
          record: `In your own words: which fact from the survey changed where you would put the building?`,
          after: `You turned three sheets into one picture of where building is possible. That picture is what you show the client.`,
        },
      },
      {
        say: `Now the report. Marta won’t read three sheets. Give her one page that says what you found, what it means for the café and what is still unknown.`,
        board: {
          title: `One-page site summary`,
          lines: [
            `Address, lot size, zoning district`,
            `Setbacks, coverage, FAR, height limit`,
            `Easements, utilities, flood zone`,
            `Sun, wind, views and slope: your analysis`,
            `Open questions, and who will answer each`,
          ],
        },
      },
      {
        code: {
          title: `Site summary email`,
          kind: 'write',
          prompt: `Write a short email to Marta, 70 to 150 words, summarizing what you learned about her lot and what you still need from others. Do not promise anything.`,
          starter: `Hi Marta,\n\nI looked at your lot.`,
          tests: [
            { name: `70 to 150 words`, words: [70, 150] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `Mentions the survey and zoning`, uses: `survey[\\s\\S]*zoning|zoning[\\s\\S]*survey`, flags: 'i' },
            { name: `Names a limit on building`, uses: `setback|easement|flood|height|FAR|coverage`, flags: 'i' },
            { name: `Makes no promise`, lacks: `guarantee|definitely will|no problem at all` , flags: 'i' },
          ],
          hints: [
            `Say what you have: the survey and the zoning sheet. Then one fact that limits building.`,
            `End with what you still need, such as the soils report, and who will provide it.`,
          ],
          solution: `Hi Marta,\n\nI reviewed your survey and the city’s zoning sheet for your corner. The lot is 10,000 square feet in the neighborhood commercial district, and the setbacks and a 10-foot utility easement at the rear leave a buildable area of about 4,000 square feet. The floor area limit is 5,000 square feet, which is plenty for a café. I do not yet have a soils report, so I cannot say what the foundation will need. I will ask for a geotechnical engineer’s quote this week and send you the next steps.\n\nBest,\nAlex`,
          review: `Look for facts from the survey and zoning, one real limit named, honest open questions, and no promise that depends on facts not yet known.`,
          after: `Clear, short and honest about what is unknown. That email is the habit that keeps clients trusting you.`,
        },
      },
      {
        note: {
          prompt: `In your own words: who is allowed to give each fact, boundary, soil strength and zoning, and why you can’t just look them up yourself.`,
          example: `A surveyor gives the boundary, a geotechnical engineer the soil and the city the zoning. Each is licensed or official, so their word counts if something goes wrong.`,
        },
      },
      { pause: `Questions? Every state licenses surveyors and engineers a little differently, so ask me how this works where you live.` },
      { say: `Next, the client interview: how a feeling like "cozy" becomes a program you can draw and price.` },
    ],
    recap: [
      `A site package holds the boundary and topographic surveys, zoning, the geotechnical report, utilities and the flood map.`,
      `Only a licensed surveyor sets boundaries and only a geotechnical engineer reports on soil. Never build from a tax map.`,
      `Floor area ratio = total floor area ÷ lot area. A FAR of 0.5 on 10,000 sq ft allows 5,000 sq ft in all.`,
      `Report the site on one page: the facts, what they mean, and what is still unknown.`,
    ],
    words: [
      { term: `boundary survey`, means: `A licensed surveyor’s signed drawing of a lot’s lines, corners and easements.` },
      { term: `topographic survey`, means: `A survey that adds contours and visible features such as trees and curbs.` },
      { term: `floor area ratio`, means: `Total floor area of a building divided by the area of its lot.` },
      { term: `geotechnical report`, means: `An engineer’s report on soil, groundwater and foundation advice.` },
      { term: `811`, means: `The U.S. number to call before digging, so buried utility lines are marked.` },
      { term: `flood zone`, means: `An area on the FEMA map showing how likely flooding is.` },
    ],
    homework: {
      deed: `Build a site package and write a one-page summary for a real lot`,
      how: `1. Pick a vacant lot or a corner you may look at from the street. Do not enter private land. 2. Find its parcel on the county assessor’s website. 3. Find its zoning district on the city’s website and note setbacks and height. 4. Look it up on the FEMA flood map. 5. Check noon sun in winter with the NOAA solar calculator. 6. Write the one-page summary as an email to an imagined client, with open questions.`,
      link: `https://msc.fema.gov/portal/home`,
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'arch201-10',
    title: `On the job: from client interview to signed program`,
    minutes: 14,
    goals: [
      `Ask the questions that turn a wish into numbers`,
      `Build a program sheet in a spreadsheet and test it against a budget`,
      `Follow a meeting with a written summary and a clear scope`,
    ],
    steps: [
      {
        say: `Marta tells you she wants a "cozy café where people stay and work." That is a feeling, not a program. Your first job is to ask questions.`,
        board: {
          title: `On the job: interview to program`,
          lines: [
            `Interview: wishes into numbers`,
            `Program sheet: one row per space`,
            `Budget check before you draw`,
            `Written summary and clear scope`,
          ],
        },
      },
      {
        say: `Ask about people first, then things. How many at the busiest hour? How many work at once? What is made here and what is bought in? What equipment?`,
        board: {
          title: `Questions that make a program`,
          lines: [
            `How many guests at the busiest hour?`,
            `How many staff at once?`,
            `What is made on site, and what arrives ready?`,
            `Which equipment, and how big?`,
            `Budget, and the date it must open`,
          ],
        },
      },
      { say: `Turn each feeling into a number. "Cozy" might become "24 seats, with banquettes." Read it back and ask if that is what she meant.` },
      { say: `Don’t stop at the first answer. Ask, "What does a good Saturday look like?" People describe real use better than they describe a list of rooms.` },
      {
        check: {
          ask: `Marta says, "I want people to stay and work." Which question moves toward a program?`,
          replies: [`Do you like wood or tile?`, `How many people will be working laptops at the busiest time?`, `What color is your logo?`, `When did you buy the lot?`],
          right: 1,
          why: `A number of laptop users sets seats, outlets and table sizes. It turns a feeling into spaces you can count. Finishes can wait until the program is agreed.`,
        },
      },
      {
        say: `Put the answers in a spreadsheet, Excel or Google Sheets: one row per space, with columns for area, people and what it must be near.`,
        board: {
          title: `A program sheet (net areas)`,
          lines: [
            `Dining, 24 seats × 15 sq ft: 360`,
            `Counter and order point: 120`,
            `Kitchen: 250     Storage: 80`,
            `Accessible restroom: 60     Staff area: 40`,
            `Net total: 910 sq ft`,
          ],
        },
      },
      {
        solve: {
          title: `From net to gross`,
          prompt: `The café program totals 910 sq ft net. Add 25% for walls, halls and the entry. What is the gross area, in square feet?`,
          answer: 1137.5,
          tolerance: 1,
          unit: `square feet`,
          hints: [
            `Gross = net × 1.25.`,
            `910 × 1.25 is the answer.`,
          ],
          solution: `910 × 1.25 = 1,137.5 sq ft gross. A spreadsheet does this with one formula, =SUM(B2:B7)*1.25, so a changed row updates the total.`,
        },
      },
      {
        solve: {
          title: `What will it cost?`,
          prompt: `Marta’s builder estimates $300 per square foot. What is the construction cost of the 1,137.5 sq ft café, in dollars?`,
          answer: 341250,
          tolerance: 100,
          unit: `dollars`,
          hints: [
            `Cost = gross area × cost per sq ft.`,
            `1,137.5 × 300 is the answer.`,
          ],
          solution: `1,137.5 × $300 = $341,250. With a $450,000 budget that leaves $108,750 for equipment, design fees, permits and a reserve. Real budgets need all of those lines.`,
        },
      },
      { say: `Budgets hold more than the building. Equipment, fees, permits, furniture and a reserve come out of the same money. Ask what it includes.` },
      {
        solve: {
          title: `Adding eight seats`,
          prompt: `Marta asks for 8 more seats at 15 sq ft each. Use the 25% allowance for gross area and $300 per sq ft. What does it add to the construction cost, in dollars?`,
          answer: 45000,
          unit: `dollars`,
          hints: [
            `Net: 8 × 15 = 120 sq ft. Gross: 120 × 1.25.`,
            `150 sq ft × $300 is the answer.`,
          ],
          solution: `8 × 15 = 120 sq ft net. 120 × 1.25 = 150 sq ft gross. 150 × $300 = $45,000. Now she can decide with a price in front of her, which is what a program is for.`,
        },
      },
      {
        say: `Write down what is in and what is out. Contracts call work beyond the agreement additional services. Extra work needs a written yes and often a fee.`,
        board: {
          title: `Scope and agreement`,
          lines: [
            `Scope: the work you agree to do, in writing`,
            `Out of scope: renderings, interiors, permits for others`,
            `Extra work: name it, price it, get a written yes`,
            `A friendly "sure" is still a change to the contract`,
          ],
        },
      },
      {
        check: {
          ask: `Marta asks for a set of animated 3D views. They are not in your agreement. What is the professional answer?`,
          replies: [`Do them free to be nice`, `Say it is outside the scope and offer a price and a date`, `Refuse and drop her`, `Do them quietly and bill later`],
          right: 1,
          why: `The agreement protects both of you. Naming the extra work, its price and its time keeps the relationship warm and the firm paid. Surprises either way hurt trust.`,
        },
      },
      { say: `Be honest about what you can deliver. If a wish breaks the budget or the code, say so early. Clients forgive hard truths sooner than late ones.` },
      { say: `Go to the drafting tables. Imani has Marta’s interview notes and a calculator. Build the program sheet with her, and test it.` },
      {
        lab: {
          title: `Building the program sheet`,
          at: 1,
          intro: `Sit at the drafting table. Imani has Marta’s notes on trace: 24 seats, two staff on the counter, an espresso machine and a small oven.`,
          steps: [
            {
              do: `List each space and its net area`,
              see: `Dining 360, counter 120, kitchen 250, storage 80, restroom 60, staff 40. The espresso machine sits at the counter, and the oven in the kitchen.`,
            },
            {
              do: `Add the allowance and read the gross`,
              ask: `With a 25% allowance, which is the gross area?`,
              replies: [`1,137.5 sq ft`, `1,365 sq ft`, `935 sq ft`],
              right: 0,
              why: `910 × 1.25 = 1,137.5. 1,365 adds 50% and 935 adds only 25 sq ft. Write the formula in the sheet so the total follows any change.`,
            },
            {
              do: `Mark which spaces must touch`,
              see: `Counter beside the dining room and the kitchen. Storage reached from the kitchen. The restroom off a short passage, away from the food. Imani writes each pair in a column called "Near".`,
            },
            {
              do: `Check against the budget`,
              ask: `At $300 per sq ft the cost is $341,250 and the budget is $450,000. What do you do with the difference?`,
              replies: [`Spend it all on finishes`, `Note it: equipment, fees, permits and a reserve come out of it`, `Tell Marta the budget is wrong`],
              right: 1,
              why: `The building is not the whole budget. A reserve and the other costs come out of the same money, so a gap is not spare cash until they are covered.`,
            },
          ],
          record: `In your own words: what did each column of the sheet tell you that a list of rooms would not?`,
          after: `A sheet with areas, relationships and a cost. Marta can sign that, and you can draw from it.`,
        },
      },
      { say: `The sheet is alive. Change a row and the totals change, which is why it lives in a spreadsheet and not only in a drawing.` },
      {
        say: `Within a day of the meeting, send a short email. It is your record of what you heard and decided, and it gives the client a chance to correct you.`,
        board: {
          title: `The follow-up email`,
          lines: [
            `What I heard: the program, in a few lines`,
            `What we decided, with numbers`,
            `What I need from you, and by when`,
            `What is outside the scope, if it came up`,
          ],
        },
      },
      {
        code: {
          title: `Follow-up to Marta`,
          kind: 'write',
          prompt: `Write the follow-up email to Marta in 90 to 160 words. Give the program total, the budget check and one thing you need from her by a date.`,
          starter: `Hi Marta,\n\nThanks for meeting today.`,
          tests: [
            { name: `90 to 160 words`, words: [90, 160] },
            { name: `At least 5 sentences`, sentences: [5, null] },
            { name: `Gives the area`, uses: `sq ft|square feet|square-foot`, flags: 'i' },
            { name: `Mentions the budget`, uses: `budget|cost`, flags: 'i' },
            { name: `Names a date to reply by`, uses: `by (monday|tuesday|wednesday|thursday|friday|saturday|sunday|the end|next)`, flags: 'i' },
          ],
          hints: [
            `Open with what you heard: seats, staff and equipment. Then the net and gross areas.`,
            `Close with a request and a day, such as "please confirm by Friday."`,
          ],
          solution: `Hi Marta,\n\nThanks for meeting today. Here is what I heard: a café with 24 seats, a counter with an espresso machine, a small kitchen with an oven, and an accessible restroom. The program totals about 910 square feet net, or roughly 1,140 square feet gross with walls and halls. At your builder’s $300 per square foot, construction would cost about $341,000, which leaves room in your $450,000 budget for equipment, fees and a reserve. Eight extra seats would add about $45,000. Please confirm the seat count by Friday so I can start the plan. Renderings are outside our agreement, but I am happy to quote them.\n\nBest,\nAlex`,
          review: `Look for a clear summary of the program with numbers, a budget check that mentions more than the building, and one specific request with a date.`,
          after: `Short, numbered and dated. If anything was misheard, Marta can fix it in a minute, and you have a record.`,
        },
      },
      {
        note: {
          prompt: `In your own words: a client says "modern and warm." Write three questions you would ask next to get numbers or choices.`,
          example: `How many people sit down at once? Which materials do you already like? Where do you picture the main window?`,
        },
      },
      { say: `A program is rarely final at the first meeting. Expect a second round of questions once she sees the numbers, and welcome it.` },
      { pause: `Questions? Fees and contracts are the next course’s subject, ARCH 302. For now, ask me anything about running a meeting.` },
      { say: `Next, the permit: how the city checks the plan against the code, and how you answer its comments.` },
    ],
    recap: [
      `Ask about people, then things, and turn each wish into a number the client can confirm.`,
      `A program sheet has a row per space with area, people and what it must be near. A formula adds the allowance for gross.`,
      `The budget also pays for equipment, fees, permits and a reserve, not just the building.`,
      `Send a follow-up email: what you heard, what was decided, what you need, and what is out of scope.`,
    ],
    words: [
      { term: `interview`, means: `A structured conversation to learn what a client needs.` },
      { term: `program sheet`, means: `A spreadsheet of spaces with area, users and relationships.` },
      { term: `scope`, means: `The work agreed in a contract, and by extension what is not included.` },
      { term: `additional services`, means: `Work beyond the agreed scope, done for an extra fee.` },
      { term: `reserve`, means: `Money held back in a budget for surprises.` },
    ],
    homework: {
      deed: `Interview a real person about a small space and write the program`,
      how: `1. Pick a friend or relative who wants a small space, such as a home office, studio or stall. 2. Interview them for 15 minutes with the questions from the board; take notes. 3. Make a spreadsheet with a row per space: area, people and what it must be near. 4. Add a formula for 20 to 25% extra for gross. 5. Email them a short follow-up with the totals and one question, and keep the email.`,
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'arch201-11',
    title: `On the job: the code analysis and plan review comments`,
    minutes: 14,
    goals: [
      `Say what a code analysis sheet holds and who reads it`,
      `Work out an occupant load and the accessible parking a lot needs`,
      `Answer plan review comments in writing, drawing by drawing`,
    ],
    steps: [
      {
        say: `Marta’s plan is ready. Before she can build, the city must issue a permit, and a plan reviewer checks your drawings against the adopted codes.`,
        board: {
          title: `On the job: code review`,
          lines: [
            `Code analysis sheet on the drawings`,
            `Occupancy, occupant load, exits`,
            `Accessibility and parking`,
            `Reviewer comments answered in writing`,
          ],
        },
      },
      { say: `A model code, such as the International Building Code, is a book. It becomes law when a city or state adopts it, often with changes of its own.` },
      { say: `Local changes matter. A city may add rules for sprinklers, parking or energy. The planning office’s website lists the editions and changes.` },
      {
        say: `So the first drawing sheet carries a code analysis, a table of the building’s code facts. The reviewer reads it first, so make it easy to check.`,
        board: {
          title: `A code analysis sheet`,
          lines: [
            `Use group (occupancy) and construction type`,
            `Building area, height and stories`,
            `Occupant load, with the factors used`,
            `Exits: number, widths and travel distances`,
            `Accessibility notes and the code editions`,
          ],
        },
      },
      { say: `A café is normally Group A-2, assembly for eating and drinking. Some codes treat very small ones differently, so check what your city adopted.` },
      {
        solve: {
          title: `Café occupant load`,
          prompt: `The café’s dining area is 750 sq ft net at 15 sq ft per person. Its kitchen is 400 sq ft gross at 200 sq ft per person. What is the total occupant load?`,
          answer: 52,
          unit: `people`,
          hints: [
            `Dining: 750 ÷ 15. Kitchen: 400 ÷ 200.`,
            `50 + 2 is the answer.`,
          ],
          solution: `Dining: 750 ÷ 15 = 50 people. Kitchen: 400 ÷ 200 = 2 people. Total 52. With 50 or more, the common rule calls for two exits, far apart.`,
        },
      },
      {
        check: {
          ask: `The occupant load is 52. What belongs on the code analysis sheet next?`,
          replies: [`The exits needed, with their widths and locations`, `The color of the walls`, `The client’s phone number`, `The cost of the furniture`],
          right: 0,
          why: `The occupant load drives the exits. The reviewer checks that you counted people correctly and then that the doors and paths can carry that many.`,
        },
      },
      {
        say: `Accessibility is checked next. Under the ADA a customer lot has a minimum number of accessible spaces, and one in six of those must be van accessible.`,
        board: {
          title: `Accessible parking (ADA)`,
          lines: [
            `1 to 25 spaces: 1 accessible space`,
            `26 to 50: 2     51 to 75: 3`,
            `76 to 100: 4`,
            `One in every six accessible spaces is van accessible`,
          ],
        },
      },
      {
        solve: {
          title: `Accessible spaces`,
          prompt: `Marta’s lot has 42 parking spaces. How many of them must be accessible?`,
          answer: 2,
          unit: `spaces`,
          hints: [
            `42 falls in the band from 26 to 50.`,
            `The table gives 2 for that band.`,
          ],
          solution: `42 spaces is in the 26 to 50 band, so 2 must be accessible, and one of the two is van accessible. The accessible route from them to the door must also be marked.`,
        },
      },
      { say: `The reviewer then writes comments, numbered, each pointing at a sheet. You answer every one, in writing, and revise the drawings. Then you resubmit.` },
      {
        check: {
          ask: `A reviewer writes, "Exit door swing not shown on sheet A-101." What is a good answer?`,
          replies: [`"Revised: door 101 now swings out; see A-101 and A-501."`, `"It is obvious."`, `"We will fix it during construction."`, `"Noted."`],
          right: 0,
          why: `A good answer says what changed and where to see it. Anything vague makes the reviewer search again, and every extra round delays the permit.`,
        },
      },
      {
        say: `The architect’s seal is a legal promise: a licensed architect stamps and signs the drawings and takes responsibility for them. Students never stamp.`,
        board: {
          title: `Who may stamp drawings`,
          lines: [
            `A licensed architect: the building’s drawings`,
            `A licensed engineer: the engineering sheets`,
            `Students and unlicensed staff: never`,
            `Small buildings: your state may exempt some`,
          ],
        },
      },
      { say: `Each state sets which small buildings need an architect’s seal and which don’t. Check your state, and never stamp drawings you did not supervise.` },
      { say: `Codes are the floor, not the goal. If a legal design is unsafe, say so. Protecting health, safety and welfare is the profession’s first duty.` },
      { say: `Go to the pin-up wall. The reviewer’s letter on Marta’s café is pinned there, with three comments circled. Help Imani answer them.` },
      {
        lab: {
          title: `Answering the reviewer`,
          at: 2,
          intro: `Stand at the pin-up wall. The plan reviewer’s letter lists three comments: egress width, accessible route and occupant load calculation.`,
          steps: [
            {
              do: `Read comment 1: "Show egress width for both exits"`,
              see: `You add a note to sheet A-101 giving each exit door’s clear width, and a line in the code analysis showing the total capacity beside the occupant load of 52.`,
            },
            {
              do: `Read comment 2: "Show accessible route to the entrance"`,
              ask: `What do you draw on the site plan?`,
              replies: [`A marked route from the accessible spaces to the door, with widths and slopes`, `An arrow pointing at the door`, `A note saying "ADA compliant"`],
              right: 0,
              why: `The reviewer wants to see the route itself: where it runs, how wide it is and how steep. A bare statement of compliance proves nothing.`,
            },
            {
              do: `Read comment 3: "Occupant load calculation not shown"`,
              see: `You add the table: dining 750 ÷ 15 = 50, kitchen 400 ÷ 200 = 2, total 52. Each factor is labeled with the code table it came from.`,
            },
            {
              do: `Write the response letter`,
              see: `Three numbered answers, each naming the sheet that changed. You send it with the revised drawings, so the reviewer can check each fix in a minute.`,
            },
          ],
          record: `In your own words: why does the reviewer need to see the work, not just a statement that it complies?`,
          after: `Three comments, three answers, each pointing at a sheet. That is how permits move quickly.`,
        },
      },
      {
        explain: {
          ask: `Explain to a client what a code analysis sheet is for and who reads it.`,
          look: [`code`, `reviewer`, `occupant`, `exits`, `permit`, `check`],
          model: `It is a table on the drawings that lists the building’s use, size, occupant load, exits and accessibility. The plan reviewer reads it first to check the design against the code before issuing the permit.`,
        },
      },
      { pause: `Any questions? Codes are long, and nobody remembers them all. Professionals look things up, so ask me where.` },
      { say: `Next, construction: how the drawings meet the site, and how questions and fixes are written down.` },
    ],
    recap: [
      `A code analysis sheet lists use group, size, occupant load, exits and accessibility, with the code editions used.`,
      `Occupant load = area ÷ factor for each use, then added. At 50 or more, plan two exits far apart.`,
      `ADA parking: 1 accessible space for 1 to 25 spaces, 2 for 26 to 50, and one in six is van accessible.`,
      `Answer every reviewer comment in writing and name the sheet that changed. Only a licensed architect stamps drawings.`,
    ],
    words: [
      { term: `code analysis`, means: `A table on the drawings listing the building’s code facts.` },
      { term: `occupancy`, means: `The use group the code puts a building in, such as assembly or business.` },
      { term: `plan reviewer`, means: `A city employee who checks drawings against the adopted codes.` },
      { term: `adopted code`, means: `The edition of a model code that a city or state has made law.` },
      { term: `resubmittal`, means: `Revised drawings and answers sent back after plan review.` },
      { term: `seal`, means: `A licensed professional’s stamp taking responsibility for the drawings.` },
    ],
    homework: {
      deed: `Write a code analysis page for a small real building you can visit`,
      how: `1. Pick a café, shop or hall you may visit and, with staff permission, pace its main room. 2. Work out its area and, using 15 sq ft per person for tables and chairs or 60 for a shop floor, the occupant load. 3. Count its exits and note which way the doors swing. 4. Note the accessible parking and the route from it. 5. Write a one-page code analysis table, and mark every number you only estimated.`,
      link: `https://codes.iccsafe.org/`,
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'arch201-12',
    title: `On the job: construction questions and the handoff`,
    minutes: 14,
    goals: [
      `Answer a contractor’s RFI in writing, with the math to back it`,
      `Review a submittal and write a field report`,
      `Say what the architect does and does not control on a site`,
    ],
    steps: [
      {
        say: `The permit is issued, and Marta’s café is being built. Now the drawings meet real lumber and weather. The contractor builds; you answer questions.`,
        board: {
          title: `On the job: drawings meet the site`,
          lines: [
            `RFI: a written question and its answer`,
            `Submittal: a product sent for approval`,
            `Field report: what you saw on a visit`,
            `Punch list: what is left before handover`,
          ],
        },
      },
      {
        say: `An RFI is a request for information. The contractor sends one when the drawings are unclear, disagree or don’t match what is on site.`,
        board: {
          title: `An RFI and its answer`,
          lines: [
            `Number and date`,
            `The question, with sheet and detail named`,
            `The answer: short, with a sketch if needed`,
            `Who answered, and the date`,
          ],
        },
      },
      { say: `RFI 7 arrives for the little office stair. The framer built it with 15 risers. Your drawings show 16, from a floor-to-floor height of 108 inches.` },
      {
        solve: {
          title: `The built riser`,
          prompt: `The floor-to-floor height is 108 inches and the framer built the stair with 15 equal risers. How tall is each riser, in inches (to two decimals)?`,
          answer: 7.2,
          tolerance: 0.02,
          unit: `inches`,
          hints: [
            `Riser height = floor-to-floor height ÷ number of risers.`,
            `108 ÷ 13 is the answer.`,
          ],
          solution: `108 ÷ 15 = 7.2 in. That would pass the 7-3/4 inch limit for a house stair, but a café is a public building, where the maximum riser is 7 inches. The stair does not comply.`,
        },
      },
      {
        check: {
          ask: `The stair’s risers are 7.2 in, over the 7 in limit for a public building. What should the answer to RFI 7 say?`,
          replies: [`Accept it, since it is built`, `Reframe the stair to 16 risers, as shown on the drawings`, `Shave the treads to make up the difference`, `Paint a warning stripe on it`],
          right: 1,
          why: `A riser over the limit fails inspection and is a hazard. The fix is to match the drawings: 16 equal risers. Altering treads would not lower the risers.`,
        },
      },
      { say: `Notice that the answer came from arithmetic, not opinion. When you can show the number, the conversation with a contractor stays short.` },
      { say: `Answer in writing, in the contract’s channel, on the RFI form, with a sketch if it helps. A word in the hallway is not a record, and memories differ.` },
      {
        say: `Submittals are the other flow. The contractor sends product data and shop drawings for windows, doors and finishes. You check them against the design.`,
        board: {
          title: `Reviewing a submittal`,
          lines: [
            `Compare size, type, color and rating to the drawings`,
            `Stamp it with one of the usual results:`,
            `Approved · Approved as noted`,
            `Revise and resubmit · Rejected`,
            `Return it within the time in the contract`,
          ],
        },
      },
      {
        check: {
          ask: `A window submittal shows glass two inches smaller in height than your drawings. What do you mark it?`,
          replies: [`Approved`, `Revise and resubmit, with a note on the size`, `Rejected without comment`, `Ignore it`],
          right: 1,
          why: `A wrong size changes the opening and what surrounds it. Return it with a note saying which dimension to match, so the next version can be approved.`,
        },
      },
      {
        say: `Know the limits of your role. The contractor decides how to build and is responsible for site safety. You review that the work follows the design.`,
      },
      { say: `You do not direct workers or take over the site’s safety. If you see something dangerous, tell the contractor and the owner at once, in writing.` },
      {
        say: `On a visit, write a field report: date, weather, who was there, work under way, concerns, and photos with something in them for scale.`,
        board: {
          title: `A field report`,
          lines: [
            `Date, weather, who was on site`,
            `Work in progress, by area`,
            `Observations and concerns, each with a photo`,
            `Questions for the contractor, as new RFIs`,
            `Sent the same day to the owner and contractor`,
          ],
        },
      },
      {
        solve: {
          title: `The punch list`,
          prompt: `At substantial completion the punch list has 46 items. In the first week the contractor finishes 31. What percent of the list is complete (to one decimal)?`,
          answer: 67.4,
          tolerance: 0.2,
          unit: `percent`,
          hints: [
            `Percent = finished ÷ total × 100.`,
            `31 ÷ 46 × 100 is the answer.`,
          ],
          solution: `31 ÷ 46 = 0.674, so the list is 67.4% complete. Fifteen items remain. Final payment waits until the last one is done and checked.`,
        },
      },
      { say: `Substantial completion means the owner can use the building as intended. The architect certifies it, a punch list remains, then comes handover.` },
      { say: `Go to the pin-up wall. The contractor’s RFIs are pinned in a row. Imani has asked you to draft the answer to RFI 7.` },
      {
        lab: {
          title: `Answering RFI 7`,
          at: 2,
          intro: `Stand at the pin-up wall. RFI 7 is pinned beside the stair detail. Draft an answer Imani can send today.`,
          steps: [
            {
              do: `Read the question against sheet A-301`,
              see: `The RFI says 15 risers were framed. Sheet A-301 shows 16 risers of 6.75 inches. The contractor’s question is how to proceed.`,
            },
            {
              do: `Check the numbers`,
              ask: `With 16 risers, what is each riser, to two decimals?`,
              replies: [`6.75 in`, `7.20 in`, `7.50 in`],
              right: 0,
              why: `108 ÷ 16 = 6.75 in, under the 7 in limit for a public building. With 15 it is 7.2 in, over it. The drawing was right, so the answer points back to it.`,
            },
            {
              do: `Write the answer and sketch the section`,
              see: `A short answer: reframe with 16 equal risers of 6.75 in, as on A-301. You add a section sketch with the risers numbered, and sign and date it.`,
            },
            {
              do: `Record it in the RFI log`,
              see: `Imani logs number, date, subject, answer date and status. The log shows every question was answered, which protects everyone if a dispute comes up later.`,
            },
          ],
          record: `In your own words: what would have gone wrong if the answer had only been given on the phone?`,
          after: `A question, a check and a dated answer. That small record is what a professional’s word is made of.`,
        },
      },
      {
        code: {
          title: `Write the RFI answer`,
          kind: 'write',
          prompt: `Write the answer to RFI 7 in 60 to 130 words: name the problem, the correct number of risers and riser height, and what the contractor must do. State it plainly.`,
          starter: ``,
          tests: [
            { name: `60 to 130 words`, words: [60, 130] },
            { name: `At least 3 sentences`, sentences: [3, null] },
            { name: `Names RFI 7 and the stair`, uses: `RFI\\s*7[\\s\\S]*(stair|riser)|(stair|riser)[\\s\\S]*RFI\\s*7`, flags: 'i' },
            { name: `Gives 16 risers`, uses: `\\b16\\b` },
            { name: `Gives no hedging`, lacks: `maybe|probably|I think|perhaps`, flags: 'i' },
          ],
          hints: [
            `Start with "RFI 7:" and say what was built and why it does not comply.`,
            `Then tell the contractor what to do: 16 equal risers of 6.75 inches, as on the drawing.`,
          ],
          solution: `RFI 7: The stair was framed with 15 risers. At a floor-to-floor height of 108 inches, that makes each riser 7.2 inches, which is over the 7 inch maximum for a public building and will fail inspection. Reframe the stair with 16 equal risers of 6.75 inches, as shown on sheet A-301. Keep every riser within 3/8 inch of the others. Send a photo of the new stringers before the treads go on, and I will confirm by Friday.`,
          review: `Look for a plain statement of the problem with the arithmetic, a clear instruction with the correct numbers, and no hedging. It should be answerable without a phone call.`,
          after: `Plain, checkable and dated. The framer can act on that without a second question.`,
        },
      },
      {
        note: {
          prompt: `In your own words: why a written, dated answer protects you, the owner and the contractor, and not only the architect.`,
          example: `If a stair fails inspection, the record shows who was told what and when. That keeps blame from drifting and shows a fix was ordered.`,
        },
      },
      { pause: `Any questions? Contracts decide who pays when a mistake is found, so we’ll leave that for ARCH 302. Ask about anything else.` },
      { say: `That is On the Job. In the last unit you do one real project of your own, from a brief to a finished set you can show.` },
    ],
    recap: [
      `An RFI is a written question from the contractor. Answer it in writing, with numbers and a sketch, and keep a log.`,
      `Review submittals against the drawings and mark them approved, approved as noted, or revise and resubmit.`,
      `The contractor controls how the building is built and site safety. You review that it follows the design.`,
      `A field report records the date, weather, work, concerns and photos, and goes out the same day.`,
    ],
    words: [
      { term: `RFI`, means: `Request for information: a written question from the contractor about the drawings.` },
      { term: `submittal`, means: `Product data or shop drawings sent to the architect for approval.` },
      { term: `field report`, means: `A written record of what the architect saw on a site visit.` },
      { term: `punch list`, means: `A list of small items to finish or fix before handover.` },
      { term: `substantial completion`, means: `The point at which the owner can use the building as intended.` },
      { term: `means and methods`, means: `How the contractor chooses to build, which is the contractor’s responsibility.` },
    ],
    homework: {
      deed: `Write a mock RFI, its answer and a field report`,
      how: `1. Take the stair you measured earlier, or any stair you may observe. 2. Imagine one risk, such as a riser over the limit (7-3/4 in in a house, 7 in in a public building). 3. Write the contractor’s RFI: number, date, question, sheet. 4. Write your answer with the math and a section sketch. 5. Write a one-page field report as if you had visited: date, weather, work seen, concerns. Make it up from what you could really observe, and keep it all.`,
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'arch201-13',
    title: `Your project: plan a small studio for a real client`,
    minutes: 14,
    goals: [
      `Choose a real client and a real site you can visit`,
      `Write a one-page brief with a program, a budget and success tests`,
      `Plan the four sittings of the project`,
    ],
    steps: [
      {
        say: `For the rest of this course you do one project: a small studio, 100 to 200 square feet, for a real person, on a real site. It is yours to keep.`,
        board: {
          title: `Your project: a studio for a real person`,
          lines: [
            `13 Plan it: client, site, brief`,
            `14 Draw it: plan, section, elevation, model`,
            `15 Check it and make it better`,
            `16 Finish it and show it`,
          ],
        },
      },
      { say: `Keep it small on purpose. One room lets you finish and polish it, and almost every lesson of a big building is in a small one.` },
      { say: `It is design only. You won’t build it. If it were ever built, it would need a permit and licensed professionals, and you would hire them.` },
      {
        say: `Choose well. The client matters more than the site, because a real person who answers questions gives you what a stranger can’t: needs and objections.`,
        board: {
          title: `Choose well`,
          lines: [
            `A real person who will answer your questions`,
            `A site you may visit and measure`,
            `A real need: writing, music, repair, a hobby`,
            `Small enough to finish in four sittings`,
          ],
        },
      },
      { say: `Measure the site with a tape if you can, or by pacing, once you have checked your pace against a tape. Photograph it and sketch it from above.` },
      {
        check: {
          ask: `The best spot for the studio is right behind the neighbor’s fence. What do you do?`,
          replies: [`Climb over to measure`, `Measure from your client’s side and note the fence as a limit`, `Guess the distance`, `Skip the site visit`],
          right: 1,
          why: `Measure only what you may reach, and record what you can’t as a limit or a question. Never trespass or take a risk for a drawing.`,
        },
      },
      {
        solve: {
          title: `A fence’s winter shadow`,
          prompt: `A 6-foot fence runs along the studio’s south side. At winter noon the tangent of the sun’s angle is about 0.5. How long is the fence’s shadow, in feet?`,
          answer: 12,
          unit: `feet`,
          hints: [
            `Shadow = height ÷ tan(altitude).`,
            `6 ÷ 0.5 is the answer.`,
          ],
          solution: `Shadow = 6 ÷ 0.5 = 12 ft. A south window within 12 feet of that fence is partly in shadow at winter noon, the lower part most, so the studio’s south wall should stand farther off, or the glass go higher.`,
        },
      },
      {
        solve: {
          title: `What the budget allows`,
          prompt: `Your client has $36,000, and a local builder quotes $240 per square foot for a small building. What is the largest gross area the budget allows, in square feet?`,
          answer: 150,
          unit: `square feet`,
          hints: [
            `Max gross area = budget ÷ cost per sq ft.`,
            `36,000 ÷ 240 is the answer.`,
          ],
          solution: `36,000 ÷ 240 = 150 sq ft gross. Small buildings cost more per square foot than big ones, so use the builder’s number, not an average. Fees and furniture come on top.`,
        },
      },
      { say: `Two numbers now shape the design: the shade, which pushes the studio north, and the cap, which limits its size. Good briefs have such limits.` },
      {
        say: `Write a program even for one room. List each use with an area, then add a wall allowance. A tiny building with thin walls may need 15 percent.`,
        board: {
          title: `A studio program`,
          lines: [
            `Work area (desk or bench): 70 sq ft`,
            `Storage wall: 20     Seating corner: 20`,
            `Entry and door swing: 10`,
            `Net 120 sq ft; gross about 138 with 15%`,
            `Under the 150 sq ft the budget allows`,
          ],
        },
      },
      { say: `Then write success tests you can check later. "She can work at a 5-foot desk with 36 inches to walk past" is a test. "It is beautiful" is not.` },
      {
        check: {
          ask: `Which is the best success test for a studio?`,
          replies: [`Everyone likes it`, `The client can sit, work and store tools in under 150 sq ft`, `It looks modern`, `It wins a prize`],
          right: 1,
          why: `A good test is something you can measure or check against the plan. Opinions can come later, but a test with a number can be passed or failed.`,
        },
      },
      {
        say: `Pull it into a one-page brief. A reader should learn in a minute who it is for, where it stands, what it holds, what it costs and how it is judged.`,
        board: {
          title: `The one-page brief`,
          lines: [
            `Client, need and site, in a few lines`,
            `Program: spaces with areas, net and gross`,
            `Budget, and the gross-area cap it sets`,
            `Three success tests you can check`,
            `Limits: setbacks, shade, privacy, neighbors`,
          ],
        },
      },
      { say: `Plan the four sittings now. One for the brief, one to draw, one to check, one to show. Put them on a calendar with dates, or the project will drift.` },
      { say: `Go to the demonstration table. Otto is testing a studio brief at a small scale, so we can find problems before you start drawing.` },
      {
        lab: {
          title: `Testing a brief in cardboard`,
          at: 0,
          intro: `Stand at the demonstration table. Otto has cut a 10 ft by 14 ft studio footprint in cardboard at 1/4" = 1'-0", with a paper desk.`,
          steps: [
            {
              do: `Measure the footprint`,
              see: `At 1/4" = 1 ft the footprint measures 2-1/2 by 3-1/2 inches. That is 140 sq ft net, a little over the program’s 120, so the room has some slack.`,
            },
            {
              do: `Set the 5-ft by 30-in desk`,
              ask: `How big is the desk at this scale?`,
              replies: [`1-1/4 by 5/8 inch`, `5 by 2-1/2 inches`, `2-1/2 by 1-1/4 inches`],
              right: 0,
              why: `5 ft is 5 × 1/4 = 1-1/4 in. 30 in is 2-1/2 ft, so 2.5 × 1/4 = 5/8 in. A scale figure on the model keeps everything honest.`,
            },
            {
              do: `Place a fence and the lamp low in the south`,
              see: `The fence’s shadow reaches well into the studio’s south end. The south window would be dark in winter, so the building moves north or the window goes higher.`,
            },
          ],
          record: `In your own words: what did the model show about your own site that a list could not?`,
          after: `Ten minutes of cardboard found a problem a week of drawing might have hidden. Do the same with your own brief.`,
        },
      },
      {
        code: {
          title: `Write your brief`,
          kind: 'write',
          prompt: `Write your one-page brief as a paragraph, 80 to 140 words: who it is for, the site, the program with an area, the budget, and one success test.`,
          starter: `This studio is for`,
          tests: [
            { name: `80 to 140 words`, words: [80, 140] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `Gives an area`, uses: `sq ft|square feet|square-foot`, flags: 'i' },
            { name: `Mentions the budget`, uses: `budget|\\$`, flags: 'i' },
            { name: `States a test`, uses: `test|must|should|can sit|can work`, flags: 'i' },
          ],
          hints: [
            `Open with the person and what they will do there, then the site in a sentence.`,
            `End with a test you could check on a drawing, such as a desk width and a clear path.`,
          ],
          solution: `This studio is for my sister, who writes and records podcasts. The site is the back corner of our family’s yard, which faces south and has a six-foot fence on its south side. The program is a work area of 70 square feet, 20 for storage, 20 for a seating corner and 10 for the entry, about 138 square feet gross. The budget is $36,000 and the builder’s price allows up to 150 square feet. One success test is that she can sit at a five-foot desk with 36 inches of clear path past it.`,
          review: `Look for a named client and need, a real site detail, a program with areas, a budget linked to an area cap, and a success test that can be checked on a drawing.`,
          after: `That paragraph is the spine of your project. Every drawing now answers to it.`,
        },
      },
      {
        note: {
          prompt: `In your own words: who is your client, what do they need, and which site will you use?`,
          example: `My neighbor, who repairs bicycles. He needs a bench, tool storage and space for two bikes. The site is his side yard, which faces south.`,
        },
      },
      { pause: `Questions? Choosing is the hardest part. If you aren’t sure your client or site will work, ask me now.` },
      { say: `Next time we draw. Bring your brief and your site sketch.` },
    ],
    recap: [
      `Choose a real client who will answer questions and a site you may visit and measure. The project is design only.`,
      `A winter shadow is height ÷ tan(sun altitude). Budget ÷ builder’s cost per sq ft gives the gross-area cap.`,
      `Write a program with areas, then success tests that can be checked on a drawing, not opinions.`,
      `The one-page brief states client, site, program, budget cap, three tests and limits. Put four sittings on a calendar.`,
    ],
    words: [
      { term: `brief`, means: `A short written statement of who a project is for, what it holds and how it will be judged.` },
      { term: `success test`, means: `A checkable statement that shows whether a design meets the client’s need.` },
      { term: `client`, means: `The person the building is designed for.` },
      { term: `cap`, means: `The largest area or cost the budget allows.` },
      { term: `portfolio`, means: `A collection of your work that shows what you can do.` },
    ],
    homework: {
      deed: `Choose a client and site and write the one-page brief`,
      how: `1. Choose a real person and a site you may visit, such as a yard or a corner of campus. 2. Interview the person for 15 minutes about the studio. 3. Measure the site with a tape and sketch it from above, with north, the sun’s path and a fence or tree. 4. Write the one-page brief: client, site, program with areas, budget cap, three tests and limits. 5. Put the next three sittings on your calendar.`,
      link: `https://gml.noaa.gov/grad/solcalc/`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'arch201-14',
    title: `Your project: draw the plan, section and elevation`,
    minutes: 14,
    goals: [
      `Draw a studio’s plan, section and elevation at one scale so they agree`,
      `Size an overhang and an entry for your own design`,
      `Build a small cardboard model from your drawings`,
    ],
    steps: [
      {
        say: `Your brief is the program, so today you draw. Start loose on trace, then redraw clean. A plan, section, elevation and site plan say it all.`,
        board: {
          title: `Your project: draw it`,
          lines: [
            `Plan at 1/4" = 1'-0"`,
            `Section: a cut through the heights`,
            `South elevation: the face`,
            `Site plan: north, sun, fence, setbacks`,
          ],
        },
      },
      { say: `A small building is still a building. Everything from the first three units comes back here: sun, rooms, stairs and boards.` },
      {
        say: `Start with the plan. Draw walls with thickness, put in the door with its swing, make the south window your biggest, and draw furniture at scale.`,
        board: {
          title: `Draw the plan`,
          lines: [
            `Walls as two lines, about 4–6 in thick`,
            `Door 3'-0" wide, swing shown as an arc`,
            `Largest glass on the south wall`,
            `Furniture at scale; keep 36 in paths clear`,
            `Label the spaces; add a scale bar and north`,
          ],
        },
      },
      {
        solve: {
          title: `On the sheet`,
          prompt: `Your studio is 14 ft long. At 1/4" = 1'-0", how long is that wall on the paper, in inches?`,
          answer: 3.5,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `At 1/4" scale, each foot is 0.25 inch.`,
            `14 × 0.25 is the answer.`,
          ],
          solution: `14 ft × 0.25 in per foot = 3.5 in. The plan of a small studio is small on the sheet, so draw it large or at 1/2" scale for the final boards.`,
        },
      },
      { say: `Draw the plan first, and draw it lightly. Moving a wall is easy in pencil on trace, and expensive once it is a model or a board.` },
      {
        check: {
          ask: `In your plan, the door swings in and hits the desk corner when open. What does a good designer do?`,
          replies: [`Ignore it`, `Change the swing or move the desk, then redraw`, `Remove the door`, `Make the desk bigger`],
          right: 1,
          why: `A door that hits the furniture is a plan error that would annoy the client every day. Change the swing, shift the door or move the desk, and draw the door’s arc again.`,
        },
      },
      {
        say: `The section is a cut straight through the building, as if you sliced it. It shows heights: floor, ceiling, roof, window head and the overhang.`,
        board: {
          title: `Draw the section`,
          lines: [
            `Cut through the south window and the door`,
            `Floor, ceiling about 8 ft, roof and eave`,
            `Overhang sized for the window (lesson 5)`,
            `Ground line, step or ramp, simple footing`,
            `Figure 5'-9" tall for scale`,
          ],
        },
      },
      {
        solve: {
          title: `Your overhang`,
          prompt: `Your south window is 4 feet tall, with the overhang at its top. At summer noon the tangent of the sun’s angle is about 3.4. How deep must the overhang be, to the nearest tenth of a foot?`,
          answer: 1.2,
          tolerance: 0.1,
          unit: `feet`,
          hints: [
            `Depth = window height ÷ tan(summer altitude).`,
            `4 ÷ 3.4 is the answer.`,
          ],
          solution: `4 ÷ 3.4 = 1.18 ft, about 1.2 ft or 14 inches. Check winter next: shade reaches 1.2 × 0.5 = 0.6 ft down, so most of the glass still gets low sun.`,
        },
      },
      { say: `Check winter too, and use your own latitude: noon altitude is 90° minus latitude, plus 23.5° in summer and minus 23.5° in winter.` },
      {
        solve: {
          title: `A raised floor`,
          prompt: `Your floor stands 12 inches above the ground. For a wheelchair-accessible entry at 1:12, how long must the ramp be, in feet (not counting landings)?`,
          answer: 12,
          unit: `feet`,
          hints: [
            `At 1:12, each inch of rise needs one foot of run.`,
            `12 inches of rise is the answer in feet.`,
          ],
          solution: `12 in of rise × 12 = 144 in of run = 12 ft, with handrails on both sides because the rise is over 6 in. Even a low floor needs a plan. You might set the floor lower, put the studio on a slab, or add a short ramp.`,
        },
      },
      {
        check: {
          ask: `Which drawing do you use to check how the overhang shades the window?`,
          replies: [`The plan`, `The section`, `The site plan`, `The title sheet`],
          right: 1,
          why: `Shade and sun angles are heights and slopes, which a section shows. The plan shows only how things lie from above, so it can’t show how far shade drops.`,
        },
      },
      {
        say: `The elevation is the face of the building seen straight on. Draw the south one at the same scale as the plan, and line up the openings with it.`,
        board: {
          title: `Draw the elevation`,
          lines: [
            `Same scale as the plan`,
            `Door and windows line up with the plan above`,
            `Heavier ground line and roof edge`,
            `Name the materials in a word or two`,
            `Add a figure and a scale bar`,
          ],
        },
      },
      { say: `Keep the three drawings side by side and look from one to another. A window in the plan must be in the section and the elevation too.` },
      { say: `Now the model. Use the plan as a pattern: cut cardboard walls to height, glue the corners and set a roof on top. Don’t hurry the cutting.` },
      {
        solve: {
          title: `The model’s walls`,
          prompt: `Your studio’s walls are 9 feet tall. At 1/4" = 1'-0", how tall are the cardboard walls, in inches?`,
          answer: 2.25,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `Each foot is 0.25 inch.`,
            `9 × 0.25 is the answer.`,
          ],
          solution: `9 ft × 0.25 in per foot = 2.25 in, or 2-1/4 inches. Cut all four walls this tall, plus allowance at the corners for gluing.`,
        },
      },
      { say: `Tape your plan to a flat board so it can’t slide while you work. Small things go wrong at small scale.` },
      { say: `Go to the demonstration table, where Otto will show how he cuts a model. Use a sharp blade on a cutting mat, and always cut away from your hand.` },
      {
        lab: {
          title: `Cutting the model`,
          at: 0,
          intro: `Stand at the demonstration table. Otto has a plan, cardboard, a steel ruler, a cutting mat and a sharp knife. Watch his hands.`,
          steps: [
            {
              do: `Mark the walls from the plan`,
              see: `Otto marks each wall’s length from the plan, 2.25 inches tall, and places the door and window openings, measuring from the corner so they match the drawing.`,
            },
            {
              do: `Cut the openings`,
              ask: `Why does Otto cut the window openings before gluing the walls?`,
              replies: [`It is easier to cut a flat piece and keeps the walls square`, `It saves glue`, `It makes the walls stronger`],
              right: 0,
              why: `Flat cardboard can be held steady and cut cleanly. Cutting after the walls stand risks cuts, crushed edges and crooked openings.`,
            },
            {
              do: `Glue the walls and set the roof`,
              see: `The walls go up on a base cut to the footprint. The roof, with its overhang, sits on top. Seen from the south, the overhang’s shadow falls across the window as drawn.`,
            },
          ],
          record: `In your own words: what did the model show you that your drawings did not?`,
          after: `A cardboard model can’t fool you. If the room feels cramped at this size, it will feel cramped at full size.`,
        },
      },
      {
        explain: {
          ask: `Explain how the plan, the section and the elevation can all describe the same building, and why they must agree.`,
          look: [`plan`, `section`, `elevation`, `same`, `agree`, `scale`],
          model: `The plan is a cut from above, the section a cut from the side and the elevation a view of the face. Each shows a different view of the same building, so if they disagree, at least one is wrong.`,
        },
      },
      { pause: `Questions? Drawing takes longer than you think. Ask me how I keep my sheets lined up.` },
      { say: `Next time you check your drawings, hunt for your own mistakes, and let others find the rest.` },
    ],
    recap: [
      `Draw the plan with wall thickness, the door’s swing, the biggest glass to the south and furniture at scale.`,
      `The section shows heights: ceiling, roof, eave and the overhang, which is window height ÷ tan(summer altitude).`,
      `The elevation uses the plan’s scale, and its openings line up with it. All the drawings must agree.`,
      `Make the model from the plan: walls cut to scale height, openings cut flat, then glued, with the roof on top.`,
    ],
    words: [
      { term: `section`, means: `A drawing of the building cut straight through, showing heights.` },
      { term: `elevation`, means: `A drawing of one face of the building seen straight on.` },
      { term: `site plan`, means: `A drawing of the lot with the building, north, setbacks and sun.` },
      { term: `trace`, means: `Thin translucent paper for sketching one drawing over another.` },
      { term: `door swing`, means: `The arc a door sweeps as it opens.` },
    ],
    homework: {
      deed: `Draw the plan, section, south elevation and site plan, and build the model`,
      how: `1. On trace, sketch the plan at 1/4" = 1'-0" from your brief: walls with thickness, door swing, windows, furniture, a scale bar and north. 2. Draw a section through the south window with the overhang. 3. Draw the south elevation lined up with the plan. 4. Draw a site plan with the sun’s direction. 5. Cut a cardboard model with a sharp knife on a mat, cutting away from your hand. Photograph everything.`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'arch201-15',
    title: `Your project: check it and make it better`,
    minutes: 14,
    goals: [
      `Run a checklist on your own drawings and find the mistakes`,
      `Get two critiques and sort what you hear`,
      `Keep a revision log that shows how the design improved`,
    ],
    steps: [
      {
        say: `Drawings are never right the first time. Today you hunt for your own errors, then let two other people find more, and then you make the design better.`,
        board: {
          title: `Your project: check and improve`,
          lines: [
            `Checklist on your own drawings`,
            `Test against the brief’s success tests`,
            `Two critiques, sorted`,
            `A revision log`,
          ],
        },
      },
      {
        say: `Use the checklist from Practice: walk it, count it, furnish it, then add sun and agreement. Take each item slowly, in a different color of pencil.`,
        board: {
          title: `The checklist`,
          lines: [
            `Walk: a path from the door to every use`,
            `Count: net, gross and cost against the cap`,
            `Furnish: furniture at scale, 36 in clear paths`,
            `Sun: overhang shades summer, passes winter`,
            `Agree: plan, section and elevation match`,
          ],
        },
      },
      { say: `Read your drawings as a stranger would, and mark each error in red. Finding mistakes is the job, not a failure, so count them with pride.` },
      { say: `Do the arithmetic again from scratch. A second pass with a calculator catches the slips that the first pass hid.` },
      {
        solve: {
          title: `Efficiency check`,
          prompt: `Your plan has 120 sq ft of net area and 138 sq ft of gross area. What is its efficiency, as a percent (to the nearest whole number)?`,
          answer: 87,
          tolerance: 0.5,
          unit: `percent`,
          hints: [
            `Efficiency = net ÷ gross.`,
            `120 ÷ 138 is the answer, as a percent.`,
          ],
          solution: `120 ÷ 138 = 0.870, so the plan is 87% efficient. For a tiny building with thin walls that is good. If it drops a lot after a change, look at what you added.`,
        },
      },
      {
        solve: {
          title: `What a revision costs`,
          prompt: `A critique convinces you to add 12 sq ft of gross area for a wider entry. At $240 per square foot, how much does it add to the cost, in dollars?`,
          answer: 2880,
          unit: `dollars`,
          hints: [
            `Added cost = added area × cost per sq ft.`,
            `12 × 240 is the answer.`,
          ],
          solution: `12 × $240 = $2,880. Your gross area would be 150 sq ft, exactly at the $36,000 cap. A change is fine when you can say what it costs and why it’s worth it.`,
        },
      },
      {
        check: {
          ask: `After a revision, your plan seats only two where the brief’s test said three. What do you do?`,
          replies: [`Revise the design or ask the client, in writing, to change the test`, `Quietly change the test`, `Ignore it`, `Tell the client she is wrong`],
          right: 0,
          why: `The tests are an agreement. Either meet them, or show the client the gap and let her decide. Changing them quietly breaks the agreement.`,
        },
      },
      { say: `Test the model too. Hold it to a window to see where the sun lands, and set a small figure inside to see if the room feels right.` },
      { say: `Now ask two other people. Give each five minutes. Before you say a word, ask them to tell you what they think the building is for.` },
      {
        say: `Listen, and write every comment down. Then sort: fix now, consider, or disagree with a reason. Fix the drawings that contradict each other first.`,
        board: {
          title: `Sorting comments`,
          lines: [
            `Write each comment word for word`,
            `Fix now: errors and contradictions`,
            `Consider: clarity and choices`,
            `Disagree: only with a reason you can say`,
          ],
        },
      },
      {
        check: {
          ask: `A reviewer says, "I thought this was a garage." What does that tell you?`,
          replies: [`She is not paying attention`, `The building’s purpose isn’t clear from the drawings`, `Garages are more common`, `The model is the wrong scale`],
          right: 1,
          why: `If a viewer can’t tell what a building is, the drawings or the design aren’t saying it. Ask her what gave that impression, and fix that.`,
        },
      },
      {
        say: `Keep every version. Photograph or scan before you change anything, and name files v1, v2, v3. A log shows your thinking, and portfolios need it.`,
        board: {
          title: `A revision log`,
          lines: [
            `Version number and date`,
            `What changed, in one line`,
            `Why: the comment or test behind it`,
            `Old versions kept, never overwritten`,
          ],
        },
      },
      { say: `Go to the drafting tables. Imani is checking a studio plan with the checklist, and she wants you to spot what she missed.` },
      {
        lab: {
          title: `Redlining a studio`,
          at: 1,
          intro: `Sit at the drafting table. Imani’s studio plan, section and elevation are in front of you, with a red pencil and the checklist.`,
          steps: [
            {
              do: `Walk the path from the door to the desk`,
              see: `The path is 36 inches wide, but it passes within 6 inches of a shelf corner. You circle the corner in red. Shift the shelf.`,
            },
            {
              do: `Check that the drawings agree`,
              ask: `The plan shows a 4-ft window; the elevation draws it 5 ft. What do you do?`,
              replies: [`Decide which is right from the brief and site, then fix the other`, `Leave it, they are close`, `Make the plan 5 ft without checking`],
              right: 0,
              why: `Two drawings that disagree can’t both be right. Decide from the brief and the sun study, then correct the other so all agree.`,
            },
            {
              do: `Test the sun`,
              see: `The section shows a 1.2-ft overhang over a 4-ft window, matching the calculation. In winter its shade reaches 0.6 ft, so low sun still enters.`,
            },
            {
              do: `Write the redlines into a log`,
              see: `Three entries: shelf moved 6 in, plan window changed to 5 ft with the section matched, overhang unchanged. Each notes its reason. Imani dates the page.`,
            },
          ],
          record: `In your own words: which checklist item found the most errors on your own project so far?`,
          after: `A pencil, a checklist and half an hour. That is how drawings get ready for an audience.`,
        },
      },
      {
        code: {
          title: `Write your revision log`,
          kind: 'write',
          prompt: `Write a revision log of three or four numbered changes, 60 to 120 words, each with the reason behind it. Use your own project.`,
          starter: `1. Moved the shelf.`,
          tests: [
            { name: `60 to 120 words`, words: [60, 120] },
            { name: `3 to 5 numbered items`, count: `(^|\\n)\\s*[0-9][.)]`, min: 3, max: 5 },
            { name: `Says what changed`, uses: `moved|changed|widened|added|redrew|replaced|shifted|raised|lowered`, flags: 'i' },
            { name: `Gives a reason`, uses: `because|so that|so the|since`, flags: 'i' },
          ],
          hints: [
            `Start each item with a number and a verb: moved, widened, redrew.`,
            `Finish each with "because" and the comment or test that caused it.`,
          ],
          solution: `1. Moved the storage shelf 6 inches away from the path, because the checklist showed the walk passing too close to its corner.\n2. Widened the entry by 1 foot, since my sister’s friend said a wheelchair or a wide guitar case could not turn in.\n3. Redrew the elevation’s window at 4 feet to match the plan and the sun study, so the drawings agree.\n4. Added a scale bar to every sheet because the board will be photographed.`,
          review: `Look for numbered changes that each name a drawing or element and a reason tied to a real comment or test. The order should put errors before taste.`,
          after: `Short and honest. That log shows a reviewer you can find a problem and fix it.`,
        },
      },
      { say: `Treat each comment as a gift of time. A reviewer looked hard at your work for minutes, which you could not have bought.` },
      { say: `Make the changes now, in order, and check each one against the brief. If a change breaks a success test, stop and think before you go on.` },
      {
        note: {
          prompt: `In your own words: the biggest mistake you found in your own drawings, and how you found it.`,
          example: `The section showed a 5-foot window but the plan showed 4. I found it by putting the drawings side by side and checking each opening.`,
        },
      },
      { pause: `Questions? It’s hard to go on looking at work you’ve finished. Ask me how I keep my eyes fresh.` },
      { say: `Next, we finish the project and show it. Bring your revised drawings, the model and your log.` },
    ],
    recap: [
      `Check your own drawings first with the checklist: walk, count, furnish, sun and agreement. Mark errors in red.`,
      `Test the design against the brief’s success tests. If one fails, fix the design or ask the client to change the test, in writing.`,
      `Get two critiques. Ask them what the building is for before you explain, then sort comments into fix now, consider and disagree.`,
      `Keep every version and a revision log with what changed and why.`,
    ],
    words: [
      { term: `checklist`, means: `A list of things to verify, one at a time, before work is shown.` },
      { term: `redline`, means: `To mark errors or changes on a drawing in red.` },
      { term: `revision log`, means: `A dated record of each change to a design and the reason for it.` },
      { term: `peer review`, means: `Feedback from people at your own level of experience.` },
      { term: `version`, means: `A saved state of the work at one point in time.` },
    ],
    homework: {
      deed: `Check your project, get two critiques and write the revision log`,
      how: `1. Photograph all your drawings and the model as version 1. 2. Run the checklist in red pencil: walk, count, furnish, sun and drawings agree. 3. Show the work to two people for five minutes each; first ask what the building is for. 4. Write down every comment. 5. Make a numbered revision log with reasons. 6. Redraw the sheets you changed and save them as version 2.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'arch201-16',
    title: `Your project: finish it, show it and take it further`,
    minutes: 14,
    goals: [
      `Lay out three finished boards and give a five-minute talk`,
      `Assemble a small portfolio and write a résumé line for the project`,
      `Name your next steps toward working in architecture`,
    ],
    steps: [
      {
        say: `This is the last sitting. You have a brief, drawings, a model and a log. Now you put it in a form a stranger could follow, and say it aloud.`,
        board: {
          title: `Your project: finish and show`,
          lines: [
            `Three boards`,
            `A five-minute talk`,
            `A small portfolio file`,
            `A résumé line, an interview answer, next steps`,
          ],
        },
      },
      {
        say: `Plan three sheets. The first tells the place and the idea. The second holds the drawings. The third shows the model and what you learned.`,
        board: {
          title: `Three boards`,
          lines: [
            `Sheet 1: title, brief, site diagram, big idea`,
            `Sheet 2: plan, section, elevation, scale bars`,
            `Sheet 3: model photos, revision log, lessons`,
            `Same scale for drawings you compare`,
          ],
        },
      },
      {
        solve: {
          title: `Fit on the sheet`,
          prompt: `For the boards you redraw the studio’s plan at 1/2" = 1'-0". How long is the 14-foot wall on paper, in inches?`,
          answer: 7,
          unit: `inches`,
          hints: [
            `At 1/2" scale, each foot is 0.5 inch.`,
            `14 × 0.5 is the answer.`,
          ],
          solution: `14 ft × 0.5 in per foot = 7 in. On a 24 by 36 inch sheet that leaves room for the section beside it. Bigger drawings show more, so use the largest scale that fits.`,
        },
      },
      { say: `Now the talk. Use unit 1’s five-minute shape: need and place, the idea in a sentence, a walk-through, what you changed, then questions.` },
      {
        solve: {
          title: `How long is five minutes?`,
          prompt: `A comfortable speaking pace is about 130 words a minute. About how many words is a five-minute talk?`,
          answer: 650,
          tolerance: 30,
          unit: `words`,
          hints: [
            `Words = pace × minutes.`,
            `130 × 5 is the answer.`,
          ],
          solution: `130 × 5 = 650 words. Don’t write the talk out. Make a five-line outline of the shape above, and say it aloud twice with a phone timer running.`,
        },
      },
      {
        check: {
          ask: `A listener asks something you haven’t worked out. What do you say?`,
          replies: [`Make up an answer`, `"I haven’t resolved that yet. Here’s how I’d find out."`, `Change the subject`, `"That’s not important."`],
          right: 1,
          why: `Honesty with a plan is professional. Inventing an answer risks being caught, and a plan to find out shows you know how to work.`,
        },
      },
      {
        say: `A portfolio is a small file that shows your work. Photograph each sheet straight on, in good light. Add a process page so readers see how it improved.`,
        board: {
          title: `A small portfolio`,
          lines: [
            `Cover: your name and a one-line summary`,
            `Three board pages`,
            `One process page: version 1 beside the final`,
            `One PDF, small enough to email`,
          ],
        },
      },
      {
        say: `On a résumé, a project is a line with a strong verb and a number. Say what you did, for whom and with what result. Never exaggerate.`,
        board: {
          title: `Résumé line and interview answer`,
          lines: [
            `Verb + what + number + result`,
            `"Designed a 138 sq ft studio for a client within`,
            `a $36,000 budget; revised it three times after critiques."`,
            `Interview: the problem, what you did, the result`,
          ],
        },
      },
      { say: `A finished project has an ending. Decide today what is done: the boards, the talk and the file. You can always make a version two later.` },
      {
        check: {
          ask: `Which is the best résumé line for the project?`,
          replies: [`Worked on a studio`, `Studio project, very good`, `Designed a 138 sq ft studio for a real client on a $36,000 budget; revised it twice`, `Was responsible for drawings`],
          right: 2,
          why: `It starts with a verb, names the client and the size, gives a number for the budget and shows revision. The others say nothing a reader can check.`,
        },
      },
      { say: `Interview answers take the same shape: the problem, what you did, the result. Prepare a thirty-second answer about this project.` },
      { say: `Describe it as a student design project, not a built building and not stamped. In most states only a licensed person may call themselves an architect.` },
      {
        say: `Next steps: the rest of the series teaches how buildings are made, held up and heated. Learn a drawing program and look for a student license.`,
        board: {
          title: `Where next`,
          lines: [
            `ARCH 202, 203, 301: how a building works`,
            `Learn SketchUp, Revit or AutoCAD`,
            `Show the portfolio to a local firm for an internship`,
            `License: degree, logged experience, exams (NCARB)`,
          ],
        },
      },
      { say: `In the U.S., becoming an architect usually takes an accredited degree, logged experience and the Architect Registration Examination.` },
      { say: `Go to the pin-up wall. Imani has pinned her three boards and is about to give her talk. You’re the audience. Watch what works.` },
      {
        lab: {
          title: `A dry run`,
          at: 2,
          intro: `Stand at the pin-up wall. Imani’s three boards are up, and her phone timer is running. She begins her five minutes.`,
          steps: [
            {
              do: `Listen to her opening`,
              see: `Imani begins with the person and the place, not with herself. In thirty seconds you know who the studio is for and what the site is like.`,
            },
            {
              do: `Notice her walk-through`,
              ask: `She walks you from the door to the desk, pointing at the plan. Why does that work?`,
              replies: [`It tells the story as a visitor would meet it`, `It fills time`, `It hides the section`],
              right: 0,
              why: `A walk-through is a story with a path. The listener follows one route through the drawings, so the pieces fit together instead of being a list.`,
            },
            {
              do: `Hear her answer a hard question`,
              see: `Someone asks about the roof drainage. Imani says, "I haven’t worked that out yet. I’d ask my structures professor and look at the code." The room nods.`,
            },
          ],
          record: `In your own words: what would you keep, and what would you change, in your own five minutes?`,
          after: `Five minutes, a clear shape and an honest answer. That is the whole skill.`,
        },
      },
      {
        code: {
          title: `Résumé entry and interview answer`,
          kind: 'write',
          prompt: `Write a résumé entry for your project with two bullet lines that each start with a verb and give a number, then a two-sentence interview answer. Total 70 to 140 words.`,
          starter: `- Designed`,
          tests: [
            { name: `70 to 140 words`, words: [70, 140] },
            { name: `2 or 3 bullet lines`, count: `(^|\\n)\\s*[-•*]`, min: 2, max: 3 },
            { name: `Uses numbers`, uses: `[0-9]` },
            { name: `Names the client or the site`, uses: `client|site|yard|lot`, flags: 'i' },
            { name: `A start of an answer`, uses: `in my|my project|I designed|I learned`, flags: 'i' },
          ],
          hints: [
            `Each bullet: a strong verb such as designed, measured, revised, presented, then a number.`,
            `Add a short answer in the first person: the problem, what you did, the result.`,
          ],
          solution: `Design Studio II project\n- Designed a 138 sq ft backyard studio for a real client on a south-facing site within a $36,000 budget.\n- Revised the plan, section and elevation twice after two critiques and presented three boards in 5 minutes.\n\nMy project was a studio for my sister’s podcast. The problem was a small, shady site, so I measured it, sized an overhang to the sun and revised the plan after critiques. I learned that checking my own work first saves everyone time.`,
          review: `Look for bullets that begin with verbs and carry real numbers, honest scope (a student project), and a first-person answer in problem, action, result order.`,
          after: `Specific and honest, with numbers. A hiring manager can check each claim, and that is what builds trust.`,
        },
      },
      {
        note: {
          prompt: `In your own words: one thing you will learn next, one person you will show your portfolio to, and a date.`,
          example: `I will learn SketchUp this month, show my portfolio to my uncle’s architect friend, and send the file by the 15th.`,
        },
      },
      { pause: `Any last questions? About the project, about architecture as work, about anything. This is the time.` },
      { say: `That is Design Studio II. You can now take a need and a place to a designed, drawn and presented building. Keep the project, and keep drawing.` },
    ],
    recap: [
      `Lay out three boards: place and idea, drawings, then model and lessons. Draw the biggest scale that fits.`,
      `A five-minute talk is about 650 words of speech. Outline it, say it aloud and time it. Admit what is unresolved.`,
      `A portfolio is one small PDF: cover, boards and a process page. A résumé line has a verb, the work and a number.`,
      `Call it a student project. The way on: more courses, a drawing program, internships and, for a license, a degree, experience and exams.`,
    ],
    words: [
      { term: `portfolio`, means: `A small collection of your best work, kept to show others.` },
      { term: `process page`, means: `A sheet that shows how a design changed from first version to last.` },
      { term: `internship`, means: `A short, often paid, work placement to learn in a real office.` },
      { term: `NCARB`, means: `The U.S. council that records architects’ experience and sets the licensing exam.` },
      { term: `licensure`, means: `The legal permission, given by a state, to practice as an architect.` },
    ],
    homework: {
      deed: `Finish the boards, present to a real person and build your portfolio`,
      how: `1. Redraw your best sheets on three boards, or three pages, at one scale for compared drawings. 2. Present your project aloud in under five minutes to a real person and write down their questions. 3. Photograph each board straight on in good light. 4. Make one PDF: cover, three boards, a process page. 5. Write your résumé line and a 70-word interview answer. 6. Send the PDF to one person for feedback.`,
      link: `https://www.ncarb.org/`,
    },
  },
];

export const EXAM = [
  {
    ask: `At latitude 40° N, how high is the sun at noon on the equinox?`,
    replies: [`26.5°`, `40°`, `50°`, `73.5°`],
    right: 2,
    why: `Altitude = 90° − latitude + declination. At an equinox declination is 0°, so 90 − 40 = 50°.`,
  },
  {
    ask: `A 30-foot building casts a shadow when the sun is 45° high. About how long is the shadow?`,
    replies: [`15 feet`, `45 feet`, `60 feet`, `30 feet`],
    right: 3,
    why: `At 45° the tangent is 1, so shadow length equals height: 30 feet.`,
  },
  {
    ask: `Two contour lines are 5 feet apart in height and 50 feet apart horizontally. What is the slope?`,
    replies: [`10%`, `5%`, `25%`, `50%`],
    right: 0,
    why: `Slope = rise ÷ run = 5 ÷ 50 = 0.10, or 10%.`,
  },
  {
    ask: `Which is the best placement of living-room glass for passive heating in the northern hemisphere?`,
    replies: [`Mostly north, to avoid glare`, `Mostly south, with an overhang for summer shade`, `Mostly west, for sunsets`, `No glass at all`],
    right: 1,
    why: `South glass collects low winter sun. An overhang shades it from the high summer sun. West glass overheats in summer afternoons.`,
  },
  {
    ask: `A program totals 500 square feet of rooms. You add 20% for walls and circulation. What is the gross area?`,
    replies: [`520 sq ft`, `550 sq ft`, `600 sq ft`, `700 sq ft`],
    right: 2,
    why: `500 × 1.20 = 600 square feet. The 100 extra square feet are the halls and walls the client will also pay for.`,
  },
  {
    ask: `What does a bubble diagram show?`,
    replies: [`The structural grid`, `The final room dimensions`, `The roof shape`, `The relationships among spaces, before any walls are drawn`],
    right: 3,
    why: `A bubble diagram is a sketch of spaces sized by area and joined by the connections they need. It comes before walls and dimensions.`,
  },
  {
    ask: `A floor-to-floor height is 9 feet and the riser limit is 7-3/4 inches. How many equal risers does the stair need?`,
    replies: [`14`, `13`, `15`, `16`],
    right: 0,
    why: `108 inches ÷ 7.75 = 13.94, so round up to 14. Fourteen risers are each about 7.7 inches, within the limit.`,
  },
  {
    ask: `A ramp must rise 24 inches at the steepest allowed ADA slope of 1:12. How long must the ramp run be, not counting landings?`,
    replies: [`12 feet`, `20 feet`, `24 feet`, `30 feet`],
    right: 2,
    why: `Run = 24 × 12 = 288 inches = 24 feet. Landings at the top and bottom add more, and the ADA limits one ramp run to 30 inches of rise.`,
  },
  {
    ask: `A first-floor room is to be open, but the second floor has a bearing wall directly above it. What is needed?`,
    replies: [`A beam to carry the wall’s load across the open room`, `Nothing, because walls above carry themselves`, `A thinner wall above`, `A smaller room below`],
    right: 0,
    why: `The wall above sends its load straight down. Opening the room below breaks the load path, so a beam must carry it to columns or walls at each end.`,
  },
  {
    ask: `Your board will be copied and shown on a screen at a different size. What keeps your drawing’s scale readable?`,
    replies: [`Writing the ratio in tiny type`, `A scale bar drawn with the plan`, `Printing at a larger size`, `Leaving the scale off`],
    right: 1,
    why: `A graphic scale bar changes size together with the drawing, so it still shows true length. A written ratio is only true at the original size.`,
  },
  {
    ask: `A south window is 4 ft tall. The overhang sits at its top. At summer noon tan(sun altitude) is about 3.4. About how deep must the overhang be to shade it all?`,
    replies: [`0.8 ft`, `1.2 ft`, `1.7 ft`, `13.6 ft`],
    right: 1,
    why: `Depth = window height ÷ tan(altitude) = 4 ÷ 3.4 = 1.18 ft. Multiplying instead, 4 × 3.4 = 13.6 ft, is a common slip.`,
  },
  {
    ask: `A plan has 900 sq ft of rooms and 1,200 sq ft of total floor area. What is its efficiency?`,
    replies: [`133%`, `25%`, `90%`, `75%`],
    right: 3,
    why: `Efficiency = net ÷ gross = 900 ÷ 1,200 = 0.75, or 75%. A figure over 100% would mean you divided the wrong way round.`,
  },
  {
    ask: `A client has $360,000 for construction and the builder quotes $300 per square foot. What is the largest gross area?`,
    replies: [`1,200 sq ft`, `1,080 sq ft`, `1,500 sq ft`, `108,000 sq ft`],
    right: 0,
    why: `Max gross area = budget ÷ cost per sq ft = 360,000 ÷ 300 = 1,200 sq ft. Multiplying instead would give the absurd 108 million.`,
  },
  {
    ask: `Floors are 10 ft 6 in apart. With a 7-3/4 in maximum riser, what is the fewest equal risers that works?`,
    replies: [`16`, `16.3`, `17`, `18`],
    right: 2,
    why: `126 in ÷ 7.75 = 16.26, and risers come in whole numbers, so round up to 17. Sixteen would make each riser 7.875 in, over the limit.`,
  },
  {
    ask: `A porch floor is 24 in above grade. At the steepest allowed 1:12 slope, how long is the ramp, with one run and no landings counted?`,
    replies: [`2 ft`, `12 ft`, `20 ft`, `24 ft`],
    right: 3,
    why: `Each inch of rise needs 12 inches of run, so 24 × 12 = 288 in = 24 ft. The rise is under 30 inches, so one run is allowed.`,
  },
  {
    ask: `A classroom has 600 sq ft of net floor area. Using 20 sq ft per person, what is its occupant load?`,
    replies: [`12 people`, `30 people`, `40 people`, `120 people`],
    right: 1,
    why: `Occupant load = area ÷ factor = 600 ÷ 20 = 30 people. Multiplying the two would give 12,000, which is not a headcount.`,
  },
  {
    ask: `Who establishes the legal boundaries of a lot for a building project?`,
    replies: [`A licensed land surveyor`, `The architect, from the county’s online map`, `The contractor, with a tape`, `The neighbor`],
    right: 0,
    why: `Only a licensed land surveyor signs the boundary survey. Online parcel maps are for taxes and are not accurate enough to build against.`,
  },
  {
    ask: `Two sheets of the drawings disagree about a door’s width and the contractor is unsure what to build. What does the contractor send?`,
    replies: [`A punch list`, `A seal`, `An RFI`, `A certificate of occupancy`],
    right: 2,
    why: `A request for information is a written question about unclear or conflicting drawings. The architect answers it in writing and keeps a log.`,
  },
  {
    ask: `After your critique you have three comments: fix a font, fix a stair that differs between plan and section, and add a color. What goes first?`,
    replies: [`The font`, `The stair that differs between the drawings`, `The color`, `Whatever is easiest`],
    right: 1,
    why: `Two drawings that contradict each other are an error, and they cost the reviewer’s trust in everything else. Fix the contradictions before the taste.`,
  },
  {
    ask: `You speak at about 130 words a minute. About how many words fit in a five-minute talk?`,
    replies: [`260`, `400`, `1,000`, `650`],
    right: 3,
    why: `Words = pace × minutes = 130 × 5 = 650. Most people write too much for five minutes, so an outline you time aloud is safer than a script.`,
  },
];
