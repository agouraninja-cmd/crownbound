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
];
