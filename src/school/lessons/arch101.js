// ARCH 101 — Design Studio I. Professor Shirin Daneshvar, the Drafting Room, in
// the Sawtooth Studios (Keystone). Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'arch101-1',
    title: `Seeing and drawing: line, scale and proportion`,
    minutes: 13,
    goals: [
      `Use line weight and careful looking to draw what is really there`,
      `Read and draw at an architect’s scale such as 1/4" = 1'-0"`,
      `Judge proportion by comparing parts, and against the human body`,
    ],
    steps: [
      {
        say: `Welcome to the studio. In here, drawing is not decoration. It is how architects think. So we begin with how to see.`,
        board: {
          title: `Seeing and Drawing`,
          lines: [
            `Line weight: which lines matter most`,
            `Proportion: compare, don’t guess`,
            `Scale: the same fraction everywhere`,
            `The body is the ruler of architecture`,
          ],
        },
      },
      { say: `Most people draw what they think a chair looks like. Designers draw what is actually there: the angles, the gaps, how big one part is next to another.` },
      {
        say: `Line is your first tool. A heavy line says "this is an edge, or cut." A light line says "this is detail." The eye reads depth from the difference.`,
        board: {
          title: `Line weight`,
          lines: [
            `Heavy: outlines, and anything the drawing cuts through`,
            `Medium: objects beyond the edge`,
            `Light: texture, furniture, guide lines`,
            `Dashed: hidden, or above the cut`,
            `Never one weight: the page goes flat`,
          ],
        },
      },
      { say: `Here is an old studio warm-up, the blind contour. Look only at the object, not the page. Move your pencil as your eye moves, and never lift it.` },
      { say: `It will look ridiculous, and that is fine. The goal is not a nice drawing. The goal is a hand and an eye that have learned to work together.` },
      {
        say: `For proportion, don’t trust your memory. Hold a pencil at arm’s length, close one eye, and use your thumb to mark a length on it. Now compare.`,
        board: {
          title: `Sighting a proportion`,
          lines: [
            `Arm straight, one eye shut, pencil upright`,
            `Slide your thumb to mark one length, such as a window’s width`,
            `Turn the pencil: how many of those fit the height?`,
            `Draw the RATIO, not the size`,
          ],
        },
      },
      {
        check: {
          ask: `A window sights 2 thumb-lengths wide and 3 tall. You draw it 4 inches wide. How tall should you draw it?`,
          replies: [`4 inches`, `5 inches`, `6 inches`, `8 inches`],
          right: 2,
          why: `The ratio is 2 to 3. If 2 parts is 4 inches, one part is 2 inches, and 3 parts is 6 inches. Draw the ratio and the size follows.`,
        },
      },
      { say: `A building will not fit on your desk, so we draw it smaller by the same fraction everywhere. That fraction is the scale.` },
      {
        say: `Architects in the U.S. write scale as inches on paper per foot in real life. Copy this down.`,
        board: {
          title: `Scale: 1/4" = 1'-0"`,
          lines: [
            `One real foot is drawn 1/4 inch long`,
            `12 in ÷ 1/4 in = 48, so the drawing is 48 times smaller`,
            `1/8" = 1'-0" is 96 times smaller`,
            `Bigger fraction: more detail, less building on the sheet`,
          ],
        },
      },
      {
        say: `The method is one multiplication. Real feet times the scale gives inches on paper. To go backward, divide.`,
        board: {
          title: `Worked examples`,
          lines: [
            `40 ft wall at 1/4": 40 × 0.25 = 10 in`,
            `Same wall at 1/8": 40 × 0.125 = 5 in`,
            `Backward: 3 in on a 1/8" drawing: 3 ÷ 0.125 = 24 ft`,
          ],
        },
      },
      {
        solve: {
          title: `A bedroom at quarter scale`,
          prompt: `A bedroom is 14 feet long. You draw it at 1/4" = 1'-0". How long is that wall on your paper, in inches?`,
          answer: 3.5,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `Each foot becomes 1/4 inch, which is 0.25 inch.`,
            `14 × 0.25 is the answer.`,
          ],
          solution: `Drawn length = real feet × scale. 14 ft × 0.25 in per foot = 3.5 inches. On an architect’s scale you would simply read 14 on the 1/4 edge.`,
          after: `Three and a half inches. Now do the same thing in reverse, which is how you read other people’s drawings.`,
        },
      },
      {
        solve: {
          title: `Reading a drawing backward`,
          prompt: `A long building is drawn 6.25 inches long on a sheet marked 1/8" = 1'-0". How long is the real building, in feet?`,
          answer: 50,
          unit: `feet`,
          hints: [
            `At 1/8" = 1'-0", each inch on paper stands for 8 feet.`,
            `6.25 × 8 gives the answer.`,
          ],
          solution: `1/8 inch is one foot, so one inch is 8 feet. 6.25 in × 8 ft per inch = 50 ft. Or divide: 6.25 ÷ 0.125 = 50.`,
        },
      },
      {
        check: {
          ask: `You measure a wall at 2 1/2 inches on a drawing marked 1/8" = 1'-0". How long is the real wall?`,
          replies: [`10 ft`, `5 ft`, `40 ft`, `20 ft`],
          right: 3,
          why: `Each 1/8 inch is a foot, so one inch is 8 feet. 2.5 × 8 = 20 ft. And check the scale printed on the sheet first. A photocopy can shrink it.`,
        },
      },
      {
        say: `Proportion in architecture is measured against a person. Learn these numbers by heart, and every plan you draw will feel right.`,
        board: {
          title: `The body is the ruler`,
          lines: [
            `Door: about 6'-8" tall, 3'-0" wide (front doors)`,
            `Kitchen counter: about 36 in high`,
            `Table: about 30 in high; chair seat: about 18 in`,
            `A person: roughly 5'-6" to 6'-0"`,
          ],
        },
      },
      { say: `Come over to the drafting tables. Sit, take a soft pencil and a roll of trace, and we’ll draw a chair three ways.` },
      {
        lab: {
          title: `A chair: contour, proportion and scale`,
          at: 1,
          intro: `Pull a chair up to the drafting table. Imani put one in the middle of the room for us. Ready your pencil and a sheet of trace.`,
          steps: [
            {
              do: `Draw a blind contour of the chair`,
              see: `Eyes on the chair, pencil never lifts. The drawing looks silly. But every curve and corner is where it should be, because your hand followed your eye.`,
            },
            {
              do: `Sight the chair’s proportion`,
              ask: `The chair sights 4 thumb-lengths tall and 2 wide. Which ratio, tall to wide, do you draw?`,
              replies: [`1 to 2`, `2 to 1`, `4 to 4`],
              right: 1,
              why: `Tall to wide is 4 to 2, which reduces to 2 to 1. The chair is twice as tall as it is wide. Draw the ratio and you have the right shape at any size.`,
            },
            {
              do: `Redraw it with three line weights`,
              see: `Outer edge heavy, the legs behind it medium, the weave and grain light. At once the chair steps forward off the page.`,
            },
            {
              do: `Draw its square seat in plan at 1/4" scale`,
              ask: `The seat is 18 inches square. How big is its square on your 1/4" = 1'-0" drawing?`,
              replies: [`3/8 inch`, `1/4 inch`, `1 1/2 inches`, `4 1/2 inches`],
              right: 0,
              why: `18 inches is 1.5 feet. 1.5 × 1/4 inch = 3/8 inch. It is small. That is the point of scale: a whole room fits on the page.`,
            },
          ],
          record: `In your own words: what did you notice when you drew without looking at the paper?`,
          after: `Draw like this every day for a month and your eye will change. That is how everyone in this room got better.`,
        },
      },
      {
        note: {
          prompt: `In your own words: what do 1/4" = 1'-0" and 1/8" = 1'-0" mean, and when would you pick each one?`,
          example: `1/4" means one foot is a quarter inch on paper, 48 times smaller. I’d use it for a room or a small house. 1/8" is 96 times smaller, for a whole floor of a bigger building.`,
        },
      },
      { pause: `Any questions before we move on? Scale trips up almost everyone at first, so ask now.` },
      { say: `Line weight, honest proportion, and a scale you trust: with those three you can draw anything in this room. Next, we draw buildings.` },
    ],
    recap: [
      `Heavy lines for edges and cuts, light lines for detail. Never one weight.`,
      `Sight proportions with a pencil and draw the ratio, not a guessed size.`,
      `Drawn length = real length × scale. 1/4" = 1'-0" means 48 times smaller; 1/8" means 96.`,
      `Judge size against the body: a door is about 6'-8", a counter about 36 in.`,
    ],
    words: [
      { term: `line weight`, means: `How thick or dark a line is; it shows what is cut, near or far.` },
      { term: `blind contour`, means: `A drawing made looking only at the object, never lifting the pencil.` },
      { term: `proportion`, means: `The relationship of one measurement to another, such as 2 to 3.` },
      { term: `scale`, means: `The fixed fraction by which a drawing is smaller than the real thing.` },
      { term: `architect’s scale`, means: `A three-sided ruler marked in several scales, so you can read feet directly.` },
      { term: `human scale`, means: `Sizes judged against the human body.` },
    ],
    homework: {
      deed: `Measure your room and draw it at 1/4" = 1'-0"`,
      how: `With a tape measure, measure the length and width of one room, plus the door and window. Convert each number: feet × 0.25 gives inches on paper. Draw the room on plain or graph paper (1 square = 1 foot at 1/4" scale if your paper has 1/4-inch squares). Use heavy lines for walls, light for the furniture. Write the scale under the drawing.`,
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'arch101-2',
    title: `Plan, section and elevation`,
    minutes: 13,
    goals: [
      `Say what a plan, a section and an elevation each show`,
      `Draw a simple room as all three, at one scale`,
      `Use the drawing conventions: cut lines, door swings and direction names`,
    ],
    steps: [
      {
        say: `Today: one small building, three flat pictures. Together they tell a builder everything a photograph cannot.`,
        board: {
          title: `Three Drawings`,
          lines: [
            `Plan: a horizontal cut, seen from above`,
            `Elevation: one outside face, straight on`,
            `Section: a vertical cut, seen from the side`,
            `All at the same scale`,
            `Each shows what the others hide`,
          ],
        },
      },
      { say: `A plan is what you would see if you sliced the building flat, about four feet above the floor, took off the top half, and looked straight down.` },
      {
        say: `Four feet is high enough to cut through walls and windows, so you see all of them. Everything the knife touches is drawn heavy.`,
        board: {
          title: `Plan conventions`,
          lines: [
            `Cut walls: heavy lines, often filled solid`,
            `Door: the leaf drawn open, with a thin arc for its swing`,
            `Window: thin lines in a gap in the wall`,
            `Furniture and fixtures: light lines`,
            `A north arrow, and the scale, on every plan`,
          ],
        },
      },
      {
        check: {
          ask: `On a plan, a thin quarter-circle arc sits beside a door opening. What does it show?`,
          replies: [`The path the door leaf sweeps as it opens`, `A decorative trim around the door`, `The door’s threshold`, `Where the lock is`],
          right: 0,
          why: `The arc is the swing. It tells you which way the door opens and how much floor it needs. Furniture placed in that arc blocks the door.`,
        },
      },
      { say: `Why four feet? Windows usually start about three feet up, so a cut at four slices through them as well as the walls. Anything above the cut is dashed.` },
      {
        say: `An elevation is a face of the building seen straight on, with no perspective. Lines that are parallel in life stay parallel on paper.`,
        board: {
          title: `Elevation`,
          lines: [
            `Named for the way the face looks: north elevation faces north`,
            `Shows heights, roof shape, windows, doors, materials`,
            `The ground line is drawn heaviest`,
            `Mark floor and roof heights along the side`,
          ],
        },
      },
      {
        check: {
          ask: `A cabin’s door faces the lake, which lies to the east. Which elevation shows the door?`,
          replies: [`North elevation`, `West elevation`, `East elevation`, `South elevation`],
          right: 2,
          why: `An elevation is named for the direction its face looks toward. The door looks east toward the lake, so the east elevation shows it.`,
        },
      },
      {
        say: `A section is a slice straight down through the building, like cutting a cake open. The knife touches floor, walls and roof: heavy.`,
        board: {
          title: `Section`,
          lines: [
            `Shows heights, floors, ceilings, roof slope`,
            `Cut material: heavy. What lies beyond the cut: lighter`,
            `The plan’s cut line, with two arrows, shows where and which way`,
            `Always draw a person: scale at a glance`,
          ],
        },
      },
      { say: `Where you place the cut is a design choice. Cut through the stair, or the tallest room, or the window you worry about. Show what you need to check.` },
      { say: `The arrows on the cut line point the way you look. Imani always draws them first. Otherwise, she says, she draws her section backward.` },
      {
        say: `The three drawings are one building, so they must agree. Draw light lines from one to the next, and a mistake shows up as a line that does not meet.`,
        board: {
          title: `Project between drawings`,
          lines: [
            `Plan corners: carry light lines straight to the elevation`,
            `Heights from the section: run light lines across`,
            `Same scale on every drawing`,
            `A window in the elevation must be in the plan`,
          ],
        },
      },
      { say: `Now some numbers. Scale works the same in all three drawings, so you can switch between them freely and check your work with a little arithmetic.` },
      {
        solve: {
          title: `Ceiling height in section`,
          prompt: `The cabin’s ceiling is 9'-0" above the floor. You draw its section at 1/4" = 1'-0". How tall is the room on paper, in inches?`,
          answer: 2.25,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `Nine feet times a quarter inch per foot.`,
            `9 × 0.25 is the answer.`,
          ],
          solution: `9 ft × 0.25 in per foot = 2.25 inches (2 1/4 in). A 6-foot figure drawn in the same room would be 1.5 inches tall.`,
        },
      },
      {
        solve: {
          title: `How big is the real room?`,
          prompt: `On a 1/4" = 1'-0" plan, a room measures 3 inches by 3.75 inches. How many square feet is the real room?`,
          answer: 180,
          unit: `square feet`,
          hints: [
            `Convert each side to feet first: inches ÷ 0.25.`,
            `3 ÷ 0.25 = 12 ft and 3.75 ÷ 0.25 = 15 ft. Now multiply.`,
          ],
          solution: `Sides: 3 in ÷ 0.25 = 12 ft, and 3.75 in ÷ 0.25 = 15 ft. Area = 12 × 15 = 180 sq ft. Don’t scale the area directly: area shrinks by 48 × 48 = 2,304.`,
          after: `180 square feet. Area scales by the square, which catches many people out. Convert the sides first.`,
        },
      },
      { say: `Back to the drafting tables. We’ll draw a one-room cabin, twelve feet by sixteen, all three ways.` },
      {
        lab: {
          title: `The cabin, drawn three ways`,
          at: 1,
          intro: `Sit at the drafting table. Tape down a sheet of trace and lay out your scale. The cabin is 12 by 16 feet inside, with a door in the south wall.`,
          steps: [
            {
              do: `Lay out the plan at 1/4" scale`,
              see: `The room is 3 inches by 4 inches. Walls go in heavy, the door as an open leaf with its arc, and the east window as three thin lines. North arrow in the corner.`,
            },
            {
              do: `Project down to the south elevation`,
              see: `With south at the bottom of the plan, light lines drop from its corners. Add a 9 ft wall height and a roof peak, and the south elevation appears, with the door where the plan said.`,
            },
            {
              do: `Check the elevation against the plan`,
              ask: `Your south elevation shows a window beside the door, but the plan has none there. What is wrong?`,
              replies: [`The drawings disagree, so fix one to match the other`, `Nothing, since elevations are only for looks`, `Leave the window if it looks good`],
              right: 0,
              why: `Plan, section and elevation describe one building. If they disagree, the builder cannot tell which is true. Find the mistake and fix every drawing.`,
            },
            {
              do: `Cut the section and add a figure`,
              see: `The cut passes through floor, walls and roof, all heavy. A 6-foot person drawn inside is 1 1/2 inches tall, and suddenly the 2 1/4-inch ceiling makes sense.`,
            },
          ],
          record: `In your own words: what could you read from the section that the plan never told you?`,
          after: `You just did what architects do all day: described one thing with several drawings that agree.`,
        },
      },
      {
        explain: {
          ask: `Explain to a friend the difference between a plan and a section. Use the cabin as your example.`,
          look: [`plan`, `section`, `cut`, `above`, `side`, `height`],
          model: `A plan is a horizontal slice seen from above: it shows walls, doors and room shapes. A section is a vertical slice seen from the side: it shows heights, floors and the roof.`,
        },
      },
      { pause: `Questions? Mixing up plan and section is common. Say which one you’d use to show a stair’s height.` },
      { say: `Next time, we turn drawings into models. A drawing can hide a mistake that a model will not.` },
    ],
    recap: [
      `A plan is a horizontal cut seen from above, an elevation a face seen straight on, a section a vertical cut seen from the side.`,
      `Cut elements are drawn heavy. Doors show their swing, and every plan carries a north arrow and a scale.`,
      `Elevations are named for the direction they face: the north elevation faces north.`,
      `The three drawings must agree. Project lines between them to find errors.`,
    ],
    words: [
      { term: `plan`, means: `A drawing of a horizontal slice through a building, seen from above.` },
      { term: `elevation`, means: `A drawing of one face of a building, seen straight on.` },
      { term: `section`, means: `A drawing of a vertical slice through a building.` },
      { term: `cut line`, means: `The line on a plan showing where a section is taken and which way you look.` },
      { term: `door swing`, means: `The arc on a plan showing the path of an opening door.` },
      { term: `north arrow`, means: `The symbol showing which way is north on a plan.` },
    ],
    homework: {
      deed: `Draw one room as a plan, a section and an elevation`,
      how: `Use the room you measured last time, or a new one. Add the ceiling height with a tape measure. On one sheet at 1/4" = 1'-0", draw the plan, then carry light lines to one elevation and across to a section through the longest wall. Add a north arrow, the scale, and a person in the section. Check that the door and window match in all three.`,
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'arch101-3',
    title: `Models and space: designing in three dimensions`,
    minutes: 13,
    goals: [
      `Explain why designers build study models and how to build one safely`,
      `Work out how material thickness reads at a model’s scale`,
      `Use a model to test a space’s height, light and movement`,
    ],
    steps: [
      {
        say: `Drawings are flat. A building is not. Today we put our ideas on the table where we can walk around them with our eyes.`,
        board: {
          title: `Models and Space`,
          lines: [
            `Study models: quick, rough, many`,
            `Presentation models: crafted, few`,
            `Scale and thickness`,
            `Testing height, light and movement`,
          ],
        },
      },
      { say: `Why bother with models at all? Because the eye sees a model the way it sees a building, all at once and from any side. A drawing shows one view.` },
      { say: `Otto, our model maker, has a rule. Make ten ugly models before one good one. A study model is a way of thinking, not a thing to be proud of.` },
      {
        say: `Study models use cheap, fast materials you can cut in seconds and throw away. Here is the shelf.`,
        board: {
          title: `Study model materials`,
          lines: [
            `Paper, trace and card: fastest, for first ideas`,
            `Chipboard and cardboard: walls and floors`,
            `Foam core: clean, stiff; 3/16" or 1/2" thick`,
            `Basswood sticks: frames and columns`,
            `Tape and pins first, glue last`,
          ],
        },
      },
      {
        say: `One safety rule matters most. Use a sharp blade and a steel ruler, cut away from your body, and make several light passes, not one hard one.`,
        board: {
          title: `Cutting safely`,
          lines: [
            `Fresh blade: a dull one slips and cuts you`,
            `Steel ruler, never plastic; fingers behind it`,
            `Cutting mat underneath`,
            `Several light passes, not one hard one`,
            `Cut away from your body`,
          ],
        },
      },
      {
        check: {
          ask: `You are cutting foam core with a utility knife. Which habit is safest?`,
          replies: [`Press hard and cut it in one pass`, `Several light passes along a steel ruler, with a fresh blade`, `Hold the board in your free hand as you cut`, `Use a dull blade, since it is less sharp`],
          right: 1,
          why: `Light passes keep control. Hard pressure makes a blade jump, and a dull blade needs more force and slips more. Keep your fingers behind the steel ruler.`,
        },
      },
      {
        say: `A model has a scale, like a drawing. Whole houses are often 1/8" = 1'-0". A single room or detail is 1/4" or bigger. The same multiplication works.`,
        board: {
          title: `Thickness reads as a wall`,
          lines: [
            `Foam core is 3/16 inch thick`,
            `At 1/4" = 1'-0": 3/16 ÷ 1/4 = 0.75 ft = 9 inches`,
            `The wall you cut reads as a 9-inch wall`,
            `Real wood-frame wall: about 4-1/2 to 6-1/2 inches`,
          ],
        },
      },
      {
        solve: {
          title: `Thickness at model scale`,
          prompt: `You build a model at 1/4" = 1'-0" using 3/16-inch foam core for the walls. How many real inches thick does each wall read as?`,
          answer: 9,
          unit: `inches`,
          hints: [
            `At this scale, 1/4 inch of model is one real foot.`,
            `3/16 inch is 0.1875 inch. Divide by 0.25 to get feet, then multiply by 12.`,
          ],
          solution: `3/16 ÷ 1/4 = 0.75 foot, and 0.75 × 12 = 9 inches. The foam core is thicker than a typical wood-frame wall, but fine for a study model.`,
        },
      },
      {
        solve: {
          title: `A whole house on a tray`,
          prompt: `A house is 24 feet wide and 36 feet long. You model it at 1/8" = 1'-0". How long is the model, in inches?`,
          answer: 4.5,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `Each foot becomes 1/8 inch, which is 0.125 inch.`,
            `36 × 0.125 is the answer.`,
          ],
          solution: `36 ft × 0.125 in per foot = 4.5 inches. The 24-foot width is 3 inches. A whole house fits on a small tray, which is why Otto builds at this scale.`,
        },
      },
      {
        say: `Space is what walls, floor, ceiling and openings make together. It has height, width and light. And it has a path: how a person moves into it.`,
        board: {
          title: `What shapes a space`,
          lines: [
            `Size: how high it is next to how wide`,
            `Light: where it enters, and how much`,
            `Edges: open or closed, near or far`,
            `Path: the way you move through it`,
            `Compress, then release`,
          ],
        },
      },
      { say: `Designers often use compression and release: a low, narrow entry opening into a tall room. The change in height tells the body something big is ahead.` },
      {
        check: {
          ask: `A room is 12 feet wide. Which change makes it feel more spacious without changing its floor area?`,
          replies: [`Lower the ceiling`, `Raise the ceiling and add a window`, `Remove every window`, `Paint the floor`],
          right: 1,
          why: `Height and daylight change how a room feels without changing its footprint. A low ceiling or no windows would make it feel smaller, not larger.`,
        },
      },
      { say: `A plan can’t show any of that. Even a section can only suggest it. A model lets you put your eye where a person’s eye would be and look in.` },
      { say: `Come over to the demonstration table. Otto has a small cardboard room at a quarter inch to the foot, and a lamp.` },
      { say: `Light is the cheapest material in architecture. A model with a lamp shows where the sun would land, and a single cut can change the whole mood.` },
      {
        lab: {
          title: `Testing a room in cardboard`,
          at: 0,
          intro: `Crouch down by the demonstration table. Otto has a cardboard room at 1/4" scale, a paper figure and a lamp on an arm.`,
          steps: [
            {
              do: `Stand the paper figure inside`,
              see: `The figure is 6 feet, so 1 1/2 inches tall. Beside a 9-foot wall (2 1/4 inches) the room feels snug. Otto swaps in a 12-foot wall and it feels loftier.`,
            },
            {
              do: `Crouch and look in at the figure’s eye level`,
              see: `Suddenly it is a room, not a box. You see the ceiling rise, the doorway frame the far wall, and the window throw a patch of light you never drew.`,
            },
            {
              do: `Shine the lamp through the window`,
              ask: `The lamp is high, off to the left of the window as you face it from outside. Where does the bright patch land inside?`,
              replies: [`On the floor and the side wall farthest from the lamp`, `On the wall that holds the window`, `Nowhere, because light stops at the opening`],
              right: 0,
              why: `Light travels in straight lines. It enters high from the lamp’s side, slopes down across the room, and lands on the floor and the side wall farthest from the lamp.`,
            },
            {
              do: `Cut the window larger with a steel ruler`,
              see: `The patch of light grows and the room’s mood changes. In five minutes of cardboard you tested what an hour of drawing might not have shown.`,
            },
            {
              do: `Lift off the roof and look straight down`,
              ask: `Looking straight down into the open room, which drawing does this view most resemble?`,
              replies: [`A section`, `An elevation`, `A plan`],
              right: 2,
              why: `A plan is a view looking down on a building with its top cut away. Lift off the roof and you are looking at one.`,
            },
          ],
          record: `In your own words: what did the model show you that a drawing would not?`,
          after: `That is why Otto says drawings can fool you and a model can’t. Test the idea in 3D before you draw it carefully.`,
        },
      },
      {
        note: {
          prompt: `In your own words: one thing that makes a room feel big or small, and how you would test it in a model.`,
          example: `Ceiling height next to room width makes a difference. I’d build the room at 1/4" scale, add a paper figure, then try a 9-foot and a 12-foot wall and look in at eye level.`,
        },
      },
      { pause: `Any questions? If you have never cut foam core, ask about it now. Tonight you will.` },
      { say: `A model keeps you honest. Make it, look at it, change it. Next time we put drawings and models into a process.` },
    ],
    recap: [
      `Study models are quick, cheap and many. Make ten ugly ones before one good one.`,
      `Cut with a fresh blade and a steel ruler, in several light passes, away from your body.`,
      `Material thickness reads at scale: 3/16-inch foam core at 1/4" = 1'-0" reads as a 9-inch wall.`,
      `A model lets you test height, light and movement by looking in at eye level.`,
    ],
    words: [
      { term: `study model`, means: `A quick, rough model made to test an idea, not to impress.` },
      { term: `presentation model`, means: `A carefully crafted model made to show a finished design.` },
      { term: `foam core`, means: `Stiff foam sandwiched between paper, used for clean models; 3/16" and 1/2" are common.` },
      { term: `chipboard`, means: `Thin, dense gray cardboard, used for model walls and floors.` },
      { term: `compression and release`, means: `A tight, low space followed by a tall, open one.` },
      { term: `eye-level view`, means: `Looking into a model from the height of a person’s eyes at its scale.` },
    ],
    homework: {
      deed: `Build a cardboard study model of one room`,
      how: `Use the room you drew. Pick a scale (1/4" = 1'-0" works well). Cut the floor, four walls and a door and window opening from cardboard with a sharp blade and a steel ruler, working on a cutting mat. Tape it together. Make a paper figure to scale: 6 feet is 1 1/2 inches tall. Take a photo looking in at the figure’s eye level.`,
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'arch101-4',
    title: `The design process and the critique`,
    minutes: 14,
    goals: [
      `Describe the design process as a loop of try, test, show and revise`,
      `Carry one idea through several versions`,
      `Give a useful critique and put the critique you receive to work`,
    ],
    steps: [
      {
        say: `Everything so far was a tool. Today is the way of working that uses them. Designers of buildings, products and software all work this way.`,
        board: {
          title: `The Design Process`,
          lines: [
            `1  Understand the problem: who, where, what for`,
            `2  Explore: many quick ideas`,
            `3  Choose one and develop it`,
            `4  Test it: draw, build, ask`,
            `5  Show it, listen, revise: and loop back`,
          ],
        },
      },
      { say: `Notice the arrow back to the start. It is a loop, not a line. You never finish exploring. You stop when time runs out, with the best version so far.` },
      { say: `Beginners fall in love with their first idea. Designers draw several, quickly, and learn from comparing them. The first idea is rarely the best.` },
      { say: `Imani is on her ninth try at one floor plan. Each version fixed something and showed her what to fix next. That is iteration, and it is the job.` },
      { say: `Pick one idea, such as a courtyard or a long hall, and test it in plan, then section, then model. That is called carrying an idea through.` },
      {
        check: {
          ask: `You have drawn one floor plan you like. What does a designer do next?`,
          replies: [`Declare it finished and detail it`, `Draw several other quick versions and compare them`, `Present it to the client as the final answer`, `Wait for a better idea to arrive`],
          right: 1,
          why: `Comparing versions shows what is strong and weak in each. Perhaps your first plan wins, but now you know why. A design you never compared is a guess.`,
        },
      },
      {
        say: `A critique is a meeting where you pin your work up, explain it, and others respond. Its purpose is to make the work better, not to judge you.`,
        board: {
          title: `Giving a critique`,
          lines: [
            `Describe what you see before you judge`,
            `Say what works, and why`,
            `Ask a question about the intent`,
            `Suggest something to try, not an order`,
            `Talk about the work, never the person`,
          ],
        },
      },
      {
        say: `Receiving is harder. Your job is to listen. You explain your intent briefly, then stop talking and write down what people say.`,
        board: {
          title: `Receiving a critique`,
          lines: [
            `Present your idea in two minutes, then stop`,
            `Write every comment down`,
            `Don’t defend: ask "what did you see?"`,
            `Listen for patterns, not single remarks`,
            `Decide later what to use`,
          ],
        },
      },
      { say: `Not every comment is right. But if three people stumble at the same spot, it is a problem, whatever their reasons. One odd remark you can set aside.` },
      {
        check: {
          ask: `Three classmates say they couldn’t find your building’s entrance. You think it’s obvious. What do you do?`,
          replies: [`Ignore them, since you know the plan`, `Argue until they see it your way`, `Pin a big sign that says ENTRANCE and move on`, `Treat it as a real problem and redesign how the entrance reads`],
          right: 3,
          why: `If three people missed it, it is hard to find. A sign patches the problem. Redesigning the approach, such as a canopy or a change of direction, fixes it.`,
        },
      },
      {
        say: `Telling the story well takes order. Lead with the problem, then the idea, then the proof, in the order a visitor would meet the building.`,
        board: {
          title: `Presenting your project`,
          lines: [
            `The problem: who and where`,
            `The idea, in one sentence`,
            `Show drawings in the order a visitor walks`,
            `Say what you changed and why`,
          ],
        },
      },
      { say: `Keep it short. If you need ten minutes to explain a drawing, the drawing is not yet doing its job. Fix the drawing, not the speech.` },
      { say: `Keep everything: the sketches, the failed plans, photos of every model. A portfolio is not a gallery of finished work. It shows how you think.` },
      { say: `Come over to the pin-up wall. Imani is about to have a critique, and she’s asked for your help.` },
      {
        lab: {
          title: `A critique of Imani’s plan`,
          at: 2,
          intro: `Stand at the pin-up wall. Imani has pinned a plan for a small workshop and office. You’re in the critique, and you must speak.`,
          steps: [
            {
              do: `Read the plan silently for a minute`,
              see: `A long workshop and a small office, joined by a short hall. A stair rises along one wall. You notice the office door opens straight into the stair.`,
            },
            {
              do: `Choose how to begin`,
              ask: `Which comment is a description, the right way to start?`,
              replies: [`"The entrance is bad."`, `"I see the office door opens right onto the stair."`, `"You should start over."`],
              right: 1,
              why: `A description says what is there. It gives Imani something to respond to without feeling attacked. Verdicts like "bad" teach her nothing.`,
            },
            {
              do: `Ask a question`,
              ask: `Which is the most useful question for the designer?`,
              replies: [`"Why didn’t you do it the way I would?"`, `"Is this really your best work?"`, `"What should someone feel on first entering?"`],
              right: 2,
              why: `A question about intent opens a conversation and helps the reviewer judge the design against its own goals. The others only challenge her.`,
            },
            {
              do: `Watch Imani listen`,
              see: `She speaks for two minutes and stops. Then she writes: "hall too narrow", "door hits the stair", "love the light from the north". Three notes, and nothing to argue about.`,
            },
            {
              do: `Decide what to keep`,
              ask: `Of her three notes, which should she keep exactly as it is?`,
              replies: [`The narrow hall`, `The door that hits the stair`, `The light from the north`],
              right: 2,
              why: `A critique tells you what to fix and also what to protect. If people love the north light, don’t lose it while you fix the hall and the door.`,
            },
          ],
          record: `In your own words: one critique you would hope to get on your own work, and one you would give.`,
          after: `The room goes quiet for a minute. Then everyone starts drawing. That is what a good critique does.`,
        },
      },
      {
        code: {
          title: `Say the story of a project`,
          kind: 'write',
          prompt: `Write the short statement you would say when you pin up a project: the problem, your idea, and one thing you changed after a critique. Use 45 to 110 words.`,
          starter: `My project is a reading room. I think it came out well.`,
          tests: [
            { name: `45 to 110 words`, words: [45, 110] },
            { name: `At least 3 sentences`, sentences: [3, null] },
            { name: `Names the idea`, uses: `idea|concept|decided|chose` },
            { name: `Says what changed`, uses: `changed|moved|revised|redrew|after|new version` },
          ],
          hints: [
            `Start with the problem: who it is for and what they need.`,
            `Then your idea in one sentence. Finish with one real change and why you made it.`,
          ],
          solution: `My project is a reading room for a small village library. The problem was a noisy entrance beside a quiet reading area. My idea was to put the reading room at the back and use a low, narrow entry hall to slow people down. After my critique, I moved the door away from the stair and widened the hall. Now the entry feels calm, and the north light reaches the tables.`,
          review: `Look for a clear problem, one clear idea, and one honest change made after feedback. It should sound like a person explaining, not a list.`,
          after: `Short, clear and honest. You can say that out loud in thirty seconds, which is how long a visitor will listen.`,
        },
      },
      {
        note: {
          prompt: `In your own words: how will you handle the next critique of your work, before, during and after?`,
          example: `Before: write my intent in two sentences. During: stop talking and write down what people say. After: look for the pattern and keep what already works.`,
        },
      },
      { pause: `Questions? Critique can feel exposing. If something worries you, ask it now.` },
      { say: `You now have the studio’s whole cycle: see, draw, build, show, listen, redraw. In Design Studio II you will do it for a real site.` },
    ],
    recap: [
      `The design process is a loop: understand, explore, develop, test, show and revise.`,
      `Draw several versions quickly and compare them. The first idea is rarely the best.`,
      `In a critique, describe first, ask questions, and talk about the work, not the person.`,
      `When you receive one, listen for patterns, write everything down, and keep what works.`,
    ],
    words: [
      { term: `iteration`, means: `Making a new version that fixes what you learned from the last.` },
      { term: `critique`, means: `A meeting where work is shown and others respond, to improve it.` },
      { term: `concept`, means: `The central idea behind a design.` },
      { term: `pin-up`, means: `Pinning drawings on a wall to show and discuss them.` },
      { term: `portfolio`, means: `A selection of your work, showing how you think and develop ideas.` },
    ],
    homework: {
      deed: `Get a real critique of a plan and redraw it`,
      how: `Redraw the room you modeled as a new version with one idea changed, such as moving the door or window. Pin both versions up (or lay them side by side) and show them to two people. Give yourself two minutes to explain, then stop and write down what they say. Make a third version using what you learned and keep all three.`,
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'arch101-5',
    title: `Measuring a real room: the survey`,
    minutes: 13,
    goals: [
      `Sketch a room and dimension it so the measurements add up`,
      `Check a room for square corners with its diagonals`,
      `Record doors, windows and heights the way a builder needs them`,
    ],
    steps: [
      {
        say: `Unit one gave you things to draw. Today you draw something real, so you measure it first. A drawing is only as good as its numbers.`,
        board: {
          title: `The Survey`,
          lines: [
            `Sketch first, with no scale and plenty of room`,
            `Overall length first, then the pieces`,
            `Write every number down as you read it`,
            `Check the corners with the diagonals`,
            `Draw to scale later, at the table`,
          ],
        },
      },
      { say: `Start with a freehand plan on a sheet of paper, big enough that numbers will fit around it. It does not have to be straight. It has to be complete.` },
      {
        say: `Dimensions are written in feet and inches, such as 12'-3 1/2". Run them in strings outside the walls, one string for the pieces and one for the whole.`,
        board: {
          title: `Dimension strings`,
          lines: [
            `Write 12'-3 1/2", not 147.5 inches`,
            `Inner string: each wall piece, door and window`,
            `Outer string: the overall length`,
            `The pieces MUST add up to the overall`,
            `Read your tape to the nearest 1/8 inch`,
          ],
        },
      },
      { say: `Tape habit: hook the end on a corner, pull it flat and tight, read it, then say the number aloud as you write it. Most errors are misread tapes.` },
      {
        check: {
          ask: `The pieces of one wall are 3'-0", 5'-6" and 2'-6". The overall reads 11'-3". What do you do?`,
          replies: [`Measure again and find the missing 3 inches`, `Write 11'-0" and move on`, `Write 11'-3" and ignore the pieces`, `Split the difference between them`],
          right: 0,
          why: `The pieces add to 11'-0", so one number is wrong. Go back and re-read. A dimension string that does not add up will cost someone a day on the job site.`,
        },
      },
      {
        say: `Windows and doors need more than a width. Measure the opening, its height and the sill height. For a door, note the hinge side.`,
        board: {
          title: `Openings`,
          lines: [
            `Width and height of the opening itself`,
            `Sill height: floor to the bottom of the window`,
            `Distance from the nearest corner to the opening`,
            `Door: hinge side and which way it swings`,
          ],
        },
      },
      { say: `Rooms are rarely square. A room can have opposite walls of equal length and still lean like a parallelogram. The diagonals tell you the truth.` },
      {
        say: `If a rectangle’s two diagonals are equal, its corners are square. The Pythagorean theorem also tells you what they should measure.`,
        board: {
          title: `Diagonal check`,
          lines: [
            `Diagonal = square root of (length² + width²)`,
            `9 ft by 12 ft room: 81 + 144 = 225, so 15 ft`,
            `Measure both diagonals corner to corner`,
            `Equal and matching the math: square corners`,
          ],
        },
      },
      {
        solve: {
          title: `Diagonal of a bedroom`,
          prompt: `A bedroom measures 12 feet by 16 feet. If its corners are square, how long is the diagonal from corner to opposite corner, in feet?`,
          answer: 20,
          unit: `feet`,
          hints: [
            `Square each side: 12 × 12 and 16 × 16. Add them.`,
            `144 + 256 = 400. Now take the square root.`,
          ],
          solution: `Diagonal = square root of (12² + 16²) = square root of (144 + 256) = square root of 400 = 20 ft. This is a 3-4-5 triangle, scaled up by 4.`,
          after: `Twenty feet exactly. If your tape reads 20'-4", the room is not square, and you draw it as measured.`,
        },
      },
      {
        check: {
          ask: `A 9 by 12 foot room has diagonals of 15'-0" and 15'-6". What does that tell you?`,
          replies: [`The tape is broken`, `The corners are all perfectly square`, `The room is out of square; record both and draw it as it is`, `One wall must be 6 inches too long`],
          right: 2,
          why: `Unequal diagonals mean the room leans. Don’t force it square on paper. A drawing that matches the real room is what a builder can trust.`,
        },
      },
      { say: `Record heights too. Ceilings can slope and floors can dip, especially in old houses. Write what is there, not what the room should be.` },
      { say: `Why bother? Every later drawing, from a new window to a whole addition, starts from your survey. Bad numbers spread into everything.` },
      { say: `Professionals do exactly this, often with a laser measure. A laser is faster, but you still sketch first, record everything and check the sums.` },
      { say: `Come over to the demonstration table. Otto has a little model room with a sketch pinned next to it, and a tape that scales down to match.` },
      {
        lab: {
          title: `Surveying Otto’s model room`,
          at: 0,
          intro: `Stand at the demonstration table. Otto’s model room is at 1/4" = 1'-0". Survey it and read it in real feet, as if full size.`,
          steps: [
            {
              do: `Measure the long wall in pieces and overall`,
              see: `The pieces read 4'-0", 6'-6" and 3'-0". You write each one on the inner string. The overall string reads 13'-6" and the sum agrees.`,
            },
            {
              do: `Read the model’s window opening`,
              ask: `The window is 3/4 inch wide at 1/4" = 1'-0". How wide is the real window?`,
              replies: [`3 ft`, `1 ft 6 in`, `6 ft`],
              right: 0,
              why: `3/4 inch ÷ 1/4 inch per foot = 3 feet. Convert every model measurement the same way before you write it on the survey.`,
            },
            {
              do: `Measure both diagonals`,
              see: `Both read the same: the corners are square. If they had differed by a quarter inch at model scale, that would be a foot in the real room.`,
            },
            {
              do: `Check the survey before you leave`,
              ask: `Which check would you do last, before you leave the room?`,
              replies: [`Add each string and compare it to its overall`, `Redraw the sketch more neatly`, `Measure the furniture again`],
              right: 0,
              why: `You can only fix a bad number while you are still standing in the room. Add every string before you leave, not at home.`,
            },
          ],
          record: `In your own words: what would you measure first in a room, and what would you check before you walked out?`,
          after: `That’s a survey. Boring, careful, and the base of every renovation drawing ever made.`,
        },
      },
      {
        note: {
          prompt: `In your own words: write a short checklist for surveying one room, in the order you would do it.`,
          example: `1 Sketch the room. 2 Measure overall, then the pieces. 3 Windows and doors with sills. 4 Both diagonals. 5 Ceiling height. 6 Add up every string.`,
        },
      },
      { pause: `Questions? If you have never used a tape measure for more than a minute, ask how to hold it. It is harder than it looks.` },
      { say: `Next time we take those numbers and make them fit: doors, stairs and the clearances that make a plan something people can live in.` },
    ],
    recap: [
      `Sketch first, then dimension in strings; the pieces must add up to the overall.`,
      `Check corners with both diagonals: square = equal and equal to the square root of length² + width².`,
      `Record openings fully: width, height, sill height, position, and the door’s hinge side and swing.`,
      `Check your numbers while you are still standing in the room.`,
    ],
    words: [
      { term: `survey`, means: `Measuring an existing room or site so it can be drawn accurately.` },
      { term: `dimension string`, means: `A row of measurements along a wall, with an overall dimension beyond it.` },
      { term: `as-built`, means: `A drawing of what actually exists, not what was planned.` },
      { term: `diagonal`, means: `The line from one corner of a rectangle to the opposite corner.` },
      { term: `out of square`, means: `Having corners that are not exact right angles.` },
      { term: `sill height`, means: `The distance from the floor to the bottom of a window opening.` },
    ],
    homework: {
      deed: `Survey one room and check that every dimension string adds up`,
      how: `1. Choose a room in your home and sketch its plan freehand on plain paper. 2. With a tape measure, measure each wall in pieces (corner, door, window, corner) and the overall length. 3. Measure window and door openings, sill heights, and the ceiling height. 4. Measure both diagonals. 5. Add every string and fix any that disagree. Keep the sketch with its numbers.`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'arch101-6',
    title: `Clearances, doors and stairs that work`,
    minutes: 14,
    goals: [
      `Check a plan for the clearances people need to move and use a room`,
      `Work out the number of risers and the run of a straight stair`,
      `Choose a door width and swing that fits the plan`,
    ],
    steps: [
      {
        say: `A plan can look fine on paper and fail the first day someone lives in it. Today we draw plans that work with real bodies in them.`,
        board: {
          title: `Plans That Work`,
          lines: [
            `Paths about 36 inches wide at least`,
            `Doors need floor to swing across`,
            `A wheelchair turns in a 60-inch circle`,
            `Stairs: even risers, steady treads`,
            `Test with a figure, at scale`,
          ],
        },
      },
      { say: `Start with paths. A comfortable walking path is about 36 inches wide. Two people passing each other need closer to 48 inches or more.` },
      {
        say: `Furniture has clearances too. Leave room to pull out a chair, open a drawer, and walk behind it. These numbers are common starting points, not laws.`,
        board: {
          title: `Common clearances`,
          lines: [
            `Walk past a bed or table: 36 in or more`,
            `Pull out a dining chair: 24 in behind the table edge`,
            `Between kitchen counters: 42 to 48 in`,
            `Door swing: keep furniture out of the arc`,
          ],
        },
      },
      {
        check: {
          ask: `A bed sits 20 inches from a wall, and you want a path past it. What is the problem?`,
          replies: [`Nothing; 20 inches is generous`, `The path is under the usual 36 inches`, `Beds should touch the wall`, `Paths should be 6 feet wide`],
          right: 1,
          why: `Most adults need about 36 inches to walk comfortably. At 20 inches you shuffle sideways. Move the bed or drop the path from the plan.`,
        },
      },
      { say: `Accessibility sets firmer numbers. In the U.S., a wheelchair needs a turning space about 60 inches across and a door clear opening of 32 inches.` },
      { say: `Which rules apply to a house depends on your state and city. Public buildings follow the ADA. Check your local code before you draw in real life.` },
      {
        say: `Doors come in common widths, 2'-6" to 3'-0" for most rooms. A wider door costs more and swings farther, so it needs more floor.`,
        board: {
          title: `Door swing`,
          lines: [
            `The arc is a quarter circle as wide as the door leaf`,
            `A 3'-0" door sweeps a 3-foot radius of floor`,
            `Hinge near a wall so it opens flat against it`,
            `Never swing a door into a path or onto another door`,
          ],
        },
      },
      { say: `Stairs are where small mistakes cause falls. People learn a stair’s rhythm in the first steps, and any step that differs can trip them.` },
      {
        say: `A riser is a step’s vertical face; a tread is the part you stand on. U.S. home codes commonly cap risers at 7 3/4 inches, treads 10 or more.`,
        board: {
          title: `Stair rules of thumb`,
          lines: [
            `Riser: the rise of one step (max 7 3/4 in, homes)`,
            `Tread: the depth you step on (min 10 in, homes)`,
            `Comfort check: 2 × riser + tread is about 24 to 25 in`,
            `Number of treads is one fewer than risers`,
            `All risers in a flight equal`,
          ],
        },
      },
      {
        say: `Method: divide the floor-to-floor height by the biggest riser allowed. Round UP to a whole number. Divide again for the actual riser.`,
        board: {
          title: `Laying out a stair`,
          lines: [
            `Floor to floor: 105 in`,
            `105 ÷ 7.75 = 13.5, so 14 risers`,
            `105 ÷ 14 = 7.5 in each riser`,
            `13 treads at 10 in = 130 in of run`,
          ],
        },
      },
      {
        solve: {
          title: `How many risers?`,
          prompt: `The floor-to-floor height is 108 inches. The largest riser allowed is 7 3/4 inches (7.75). What is the fewest number of equal risers the stair can have?`,
          answer: 14,
          unit: `risers`,
          hints: [
            `Divide 108 by 7.75. You will get a number with a decimal.`,
            `108 ÷ 7.75 is about 13.9. You can’t have a part of a riser, so go up.`,
          ],
          solution: `108 ÷ 7.75 = 13.94. Thirteen risers would each be over 8 inches, which is too tall. So round up to 14 risers, each 108 ÷ 14 = 7.71 inches.`,
          after: `Fourteen. Always round up, never down, or the risers come out too tall.`,
        },
      },
      {
        solve: {
          title: `How long is the stair?`,
          prompt: `A straight stair has 14 risers and 10-inch treads. How long is its run, in inches? Remember the number of treads is one fewer than risers.`,
          answer: 130,
          unit: `inches`,
          hints: [
            `Treads = risers minus 1. That is 13.`,
            `13 treads × 10 inches each.`,
          ],
          solution: `A flight with 14 risers has 13 treads, because the top step is the floor above. Run = 13 × 10 in = 130 in, which is 10'-10". Draw the stair that long, plus a landing.`,
          after: `Almost eleven feet of floor. That is why a stair eats so much of a plan.`,
        },
      },
      { say: `Here is a trap. Numbers can pass while the stair still fails: a stair needs headroom too, about 6'-8" clear, or the top step bangs your head.` },
      {
        check: {
          ask: `A stair has 12 risers of 7.5 inches. What is its total rise?`,
          replies: [`80 inches`, `84 inches`, `90 inches`, `96 inches`],
          right: 2,
          why: `Total rise = number of risers × riser height = 12 × 7.5 = 90 inches. Check it the other way: 90 ÷ 12 gives back 7.5.`,
        },
      },
      { say: `Come to the drafting tables. We will test a small plan with a paper figure and a quarter-scale arc for every door.` },
      {
        lab: {
          title: `Testing a plan with a figure`,
          at: 1,
          intro: `Sit at the drafting table. You have a small bedroom and bath drawn at 1/4" = 1'-0", a scale figure, and a 60-inch turning circle cut from trace.`,
          steps: [
            {
              do: `Draw each door leaf and its swing arc`,
              see: `The 2'-8" bedroom door sweeps an arc that clips the corner of the bed. You move the hinge to the other side and the arc swings clear.`,
            },
            {
              do: `Lay the 60-inch turning circle on the bathroom`,
              ask: `At 1/4" = 1'-0", how wide is the circle on your drawing?`,
              replies: [`1 1/4 inches`, `5 inches`, `2 1/2 inches`],
              right: 0,
              why: `60 inches is 5 feet. 5 × 1/4 inch = 1 1/4 inches. If your circle does not fit between fixtures, the room is tight for wheelchair turning.`,
            },
            {
              do: `Slide the paper figure along the path`,
              see: `The figure squeezes past the dresser with only 30 inches, too tight. You shift the dresser 6 inches and the path opens to 36.`,
            },
          ],
          record: `In your own words: what did the paper figure and the circle find that the plan alone did not?`,
          after: `Plans fail in the gaps. A figure and a few arcs, drawn at scale, find the gaps before a builder does.`,
        },
      },
      {
        explain: {
          ask: `Explain how you find the number of risers and the riser height for a stair, using a real floor-to-floor height.`,
          look: [`divide`, `round up`, `riser`, `treads`, `floor to floor`],
          model: `Divide the floor-to-floor height by the biggest riser allowed and round up to a whole number. Divide the height by that number to get each riser. Treads are one fewer than risers.`,
        },
      },
      { pause: `Any questions? Stairs are where people get lost in the arithmetic, so ask about any step.` },
      { say: `Next we go up: roofs and sections, the vertical story of a building.` },
    ],
    recap: [
      `Test a plan with paths of 36 inches or more, door swing arcs and a 60-inch turning circle.`,
      `Check which accessibility rules apply to your project and place; they are firm numbers, not guesses.`,
      `Stairs: divide total rise by the biggest allowed riser, round up, then divide again for equal risers.`,
      `A flight has one fewer tread than risers; the run is treads × tread depth.`,
    ],
    words: [
      { term: `clearance`, means: `Open floor space needed to use or pass something.` },
      { term: `riser`, means: `The vertical part of a stair step; also the height of one step.` },
      { term: `tread`, means: `The horizontal part of a step that you stand on.` },
      { term: `run`, means: `The total horizontal length of a stair.` },
      { term: `landing`, means: `A flat platform in a stair, at a turn or between flights.` },
      { term: `accessibility`, means: `Design that people with different abilities can use.` },
    ],
    homework: {
      deed: `Measure the stairs or a path in your home and check them`,
      how: `1. If you have stairs, measure one riser and one tread with a tape and write them down. Check them against 2 × riser + tread (about 24 to 25 inches). 2. If not, use any main path through your home: measure its narrowest point. 3. Measure the clear opening of two doors. 4. Make a one-page note of what you found. Don’t change anything; this is about measuring and judging.`,
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'arch101-7',
    title: `Roofs, heights and the section on a real building`,
    minutes: 13,
    goals: [
      `Use a roof pitch such as 6:12 to find the height of a gable`,
      `Draw a section that shows floors, walls, roof and a figure to scale`,
      `Find a mismatch by comparing a section with the plan and elevation`,
    ],
    steps: [
      {
        say: `The plan shows how a building spreads out. The section shows how it stands up. Today we draw the vertical story with real numbers.`,
        board: {
          title: `The Section, Worked`,
          lines: [
            `Pitch: rise per 12 inches of run`,
            `Rise = half the span × (pitch ÷ 12)`,
            `Show floor, wall, ceiling and roof as cut`,
            `Add a figure to read the scale`,
            `Section, plan and elevation must agree`,
          ],
        },
      },
      { say: `Roofs are described by pitch. A 6:12 roof rises 6 inches for every 12 inches it runs sideways. You say "six in twelve."` },
      {
        say: `To find the height of a gable roof, find how far it runs from the wall to the center, and apply the pitch to that run.`,
        board: {
          title: `Roof height from pitch`,
          lines: [
            `Span: wall to wall, such as 16 ft`,
            `Run: half the span, 8 ft = 96 in`,
            `Rise = run × pitch ÷ 12`,
            `At 6:12: 96 × 6 ÷ 12 = 48 in = 4 ft`,
          ],
        },
      },
      {
        check: {
          ask: `A gable roof spans 20 feet and has a 6:12 pitch. What is the rise from wall top to ridge?`,
          replies: [`3 ft`, `4 ft`, `5 ft`, `10 ft`],
          right: 2,
          why: `The run is half the span, 10 ft. At 6:12 the rise is half the run: 5 ft. If you used the full span you would get 10 ft, a classic error.`,
        },
      },
      { say: `Steeper roofs shed snow and rain faster but cost more. A 3:12 is shallow, a 12:12 is a 45 degree slope, and many houses sit at 4:12 to 9:12.` },
      {
        say: `In section, build the drawing from the ground up. Floor line, wall height, ceiling, the roof peak, then the thickness of each cut layer.`,
        board: {
          title: `Building a section`,
          lines: [
            `Draw the ground line, heaviest`,
            `Floor thickness, then wall height`,
            `Roof line from the pitch`,
            `Heavy lines for cut parts, light beyond`,
            `Finish with a 6 ft figure`,
          ],
        },
      },
      { say: `Always label the floor and ridge heights. Architects write them as levels, such as 0'-0" at the floor and 13'-0" at the ridge.` },
      {
        solve: {
          title: `How tall is the cabin?`,
          prompt: `A cabin has a 16-foot span, 8-foot walls and a 6:12 roof. Find the height from the floor to the ridge, in feet. Ignore the floor’s thickness.`,
          answer: 12,
          unit: `feet`,
          hints: [
            `Run is half the span: 8 ft. Rise is 8 × 6 ÷ 12.`,
            `The rise is 4 ft. Add it to the wall height of 8 ft.`,
          ],
          solution: `Run = 16 ÷ 2 = 8 ft. Rise = 8 × 6 ÷ 12 = 4 ft. Ridge height = wall 8 ft + rise 4 ft = 12 ft above the floor.`,
          after: `Twelve feet to the ridge. Now at quarter scale: that is 3 inches on your sheet.`,
        },
      },
      {
        solve: {
          title: `Drawing it on paper`,
          prompt: `You draw that cabin’s section at 1/4" = 1'-0". How tall is the ridge above the floor line on your paper, in inches?`,
          answer: 3,
          unit: `inches`,
          hints: [
            `The ridge is 12 feet above the floor.`,
            `12 × 0.25 inch per foot.`,
          ],
          solution: `12 ft × 0.25 in per foot = 3 inches. The 6-foot figure beside it is 1 1/2 inches, exactly half the ridge height, and you can see that at a glance.`,
        },
      },
      { say: `Now the part that catches people. The section must match the plan and elevation. A sill 3 feet up in one cannot be 2 feet up in another.` },
      {
        say: `Use a checking drill. Run each height from the section across to the elevation and see whether every sill, door head and ridge lines up.`,
        board: {
          title: `Check the three drawings`,
          lines: [
            `Section heights run across to the elevation`,
            `Plan positions run down to the elevation`,
            `Every window appears in all three`,
            `Where a line misses, find the mistake`,
          ],
        },
      },
      { say: `Flat roofs are not flat. They slope a quarter inch per foot or so, toward a drain, because water that stands will find its way inside.` },
      { say: `Roofs have overhangs too. The eave usually sticks out 12 to 24 inches past the wall, which shades the wall and keeps rain off it. Draw it in section.` },
      {
        check: {
          ask: `A roof has a 4:12 pitch. How much does it rise over a run of 15 feet?`,
          replies: [`4 ft`, `5 ft`, `6 ft`, `15 ft`],
          right: 1,
          why: `4:12 is one third, so 15 ft of run rises 15 × 4 ÷ 12 = 5 ft. Run is the horizontal distance, which is the number you scale.`,
        },
      },
      { say: `Come over to the drafting tables. A cabin is waiting there with a mistake hidden in its drawings.` },
      {
        lab: {
          title: `Hunting for a mismatch`,
          at: 1,
          intro: `Sit at the drafting table. A student drew a cabin’s plan, east elevation and section at 1/4" = 1'-0". They disagree somewhere. Your job: find where.`,
          steps: [
            {
              do: `Run the section’s heights across to the elevation`,
              see: `The section puts the window sill at 3'-0" and the head at 6'-8". The elevation shows the sill at 2'-6", half a foot too low.`,
            },
            {
              do: `Decide which drawing is wrong`,
              ask: `You measured the real wall: the sill is 3 feet up. Which drawing needs to change?`,
              replies: [`The section, since it is probably right`, `The elevation, to match the real wall`, `None; sills vary`],
              right: 1,
              why: `The section matches what is really there, so the elevation is the one to fix. When drawings disagree, go back to the real thing.`,
            },
            {
              do: `Redraw the sill and check the plan`,
              see: `You move the sill in the elevation to 3'-0". The plan’s window position, run down to the elevation, agrees. All three are now one building.`,
            },
          ],
          record: `In your own words: how would you explain to a client why drawings that disagree are a serious problem?`,
          after: `That checking drill will save you hours. Do it before you hand any set of drawings to anyone.`,
        },
      },
      {
        note: {
          prompt: `In your own words: write the steps for finding the ridge height of a gable roof from its span and pitch.`,
          example: `Take half the span. Multiply by the pitch rise and divide by 12. That gives the rise of the roof. Add it to the wall height for the ridge height.`,
        },
      },
      { pause: `Questions? Pitch trips people up because it uses half the span, not the whole one. Ask me to work another.` },
      { say: `Next we turn from single drawings to choosing between ideas, the way a designer does when more than one answer could work.` },
    ],
    recap: [
      `Pitch is rise per 12 inches of run. Roof rise = half the span × pitch ÷ 12.`,
      `Build a section from the ground up, label the heights, and add a 6-foot figure.`,
      `A drawing’s scale applies to every dimension: a 12-ft ridge at 1/4" = 1'-0" is 3 inches.`,
      `Check the three drawings against each other; when they disagree, go back to the real building.`,
    ],
    words: [
      { term: `pitch`, means: `The slope of a roof, stated as rise in inches per 12 inches of run, such as 6:12.` },
      { term: `span`, means: `The horizontal distance a roof or beam covers from support to support.` },
      { term: `run`, means: `The horizontal distance over which a slope rises.` },
      { term: `rise`, means: `The vertical distance a slope climbs.` },
      { term: `ridge`, means: `The top line where the two slopes of a roof meet.` },
      { term: `sill`, means: `The bottom of a window opening.` },
    ],
    homework: {
      deed: `Draw a section of a real small building, with its roof height`,
      how: `1. Pick a small building you can see: a shed, a garage, a porch or your home’s gable end. 2. Measure the wall height and the width of the gable with a tape (or estimate by counting siding rows or bricks). 3. Estimate the roof pitch from the ground, by looking at the gable end and holding a ruler level against a photo or your drawing, or by measuring the gable’s height and half-width. Never climb on a roof or ladder for this. 4. Draw the section at a scale you choose with the pitch height worked out, and a 6-foot figure.`,
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'arch101-8',
    title: `Three options and how to choose`,
    minutes: 13,
    goals: [
      `Draw three quick, different options for the same room`,
      `Score options against goals that matter to the person who will use them`,
      `Explain a choice with reasons that others can check`,
    ],
    steps: [
      {
        say: `Unit one told you to try several ideas. Today you practice choosing between them, because a stack of sketches is not a decision.`,
        board: {
          title: `Choosing Between Options`,
          lines: [
            `Make options that are truly different`,
            `Write the goals first, with a weight each`,
            `Score every option on every goal`,
            `Add up, but also look at the result`,
            `Say why, in one sentence`,
          ],
        },
      },
      { say: `A real option differs in kind. Move the bed to a new wall, put the desk under the window, swing the door. Not a chair slid six inches.` },
      {
        say: `Use thumbnails: small, fast plans, no bigger than the palm of your hand, with just walls, doors, windows and big furniture. Five minutes each.`,
        board: {
          title: `Thumbnail rules`,
          lines: [
            `Quick, small, one idea per sketch`,
            `Same scale for all so you can compare`,
            `Label the idea: "desk by window"`,
            `Draw three at least, five if you can`,
          ],
        },
      },
      {
        check: {
          ask: `Which set of options is really different?`,
          replies: [`The same layout in three colors`, `The same layout with the lamp in three places`, `Bed by the window, bed by the door, bed in the center`, `The same plan drawn three times, neater each time`],
          right: 2,
          why: `Moving the largest piece changes how the whole room works. The others change decoration or neatness, which does not give you anything to compare.`,
        },
      },
      { say: `Before you score, write the goals. A goal is something the room must do for the person, like "daylight at the desk" or "a clear path to the door."` },
      {
        say: `Not all goals matter equally. Give each a weight, 3 for the most important and 1 for the least. Then score each option 1 to 5 on every goal.`,
        board: {
          title: `A decision matrix`,
          lines: [
            `Goals: light (3), path (2), storage (1)`,
            `Option A: 4, 3, 5 → 12 + 6 + 5 = 23`,
            `Option B: 5, 3, 3 → 15 + 6 + 3 = 24`,
            `Score × weight, then add`,
            `The highest total is a guide, not a verdict`,
          ],
        },
      },
      {
        solve: {
          title: `Score an option`,
          prompt: `Goals and weights: light 3, path 2, storage 1. Option C scores light 3, path 5 and storage 4. What is Option C’s total?`,
          answer: 23,
          hints: [
            `Multiply each score by its weight: 3 × 3, 5 × 2, 4 × 1.`,
            `9 + 10 + 4 is the total.`,
          ],
          solution: `Light 3 × 3 = 9. Path 5 × 2 = 10. Storage 4 × 1 = 4. Total = 9 + 10 + 4 = 23. Option B scored 24, so B edges it out.`,
          after: `Twenty-three. Close to Option B’s 24, which means the choice is really about whether light matters most.`,
        },
      },
      { say: `When totals are close, don’t just pick the winner. Ask what would change the result. If light mattered less, would C win? That shows what you value.` },
      {
        check: {
          ask: `Option A scores 24 and Option B scores 23, but B has all the daylight the client asked for. What do you do?`,
          replies: [`Pick A; the number decides`, `Look at why the scores are close and check the weights with the client`, `Throw out the matrix`, `Pick B without telling anyone`],
          right: 1,
          why: `A matrix organizes your thinking, but it does not decide for you. A one-point gap says the weights matter. Check them with the person the room is for.`,
        },
      },
      { say: `Say your choice in one sentence with a reason: "I chose B because the desk gets north light." If you cannot, you have not decided.` },
      { say: `Be honest when you score. It is tempting to give your favorite option high marks everywhere. Score every option on one goal at a time.` },
      { say: `Constraints cut the field before you score: a budget, a structure you cannot move, a code rule. An option that breaks one is out, whatever its score.` },
      {
        say: `Keep your rejected options. They show your thinking, and sometimes the best parts of two options can join into a stronger fourth.`,
        board: {
          title: `After the scoring`,
          lines: [
            `Drop any option that breaks a constraint`,
            `Keep the rejected ones in your folder`,
            `Borrow the best part of a loser`,
            `Re-score the combined option`,
          ],
        },
      },
      { say: `Come to the pin-up wall. Three student options for a studio room are pinned there with a client’s goals. You are on the jury.` },
      {
        lab: {
          title: `Judging three pinned options`,
          at: 2,
          intro: `Stand at the pin-up wall. A young painter needs a 12 by 14 foot room for her work. Three thumbnails hang there, and her goals are written on a card.`,
          steps: [
            {
              do: `Read her goals`,
              see: `Her card reads: north light on the easel (weight 3), room to walk around a big canvas (weight 2), a place to store paint safely (weight 1).`,
            },
            {
              do: `Compare the three thumbnails`,
              see: `Option 1 puts the easel by the north window with a clear circle around it. Option 2 puts it in the corner. Option 3 puts it in the middle, away from the window.`,
            },
            {
              do: `Score Option 2`,
              ask: `Option 2 scores light 4, walking room 2 and storage 5. With her weights, what is its total?`,
              replies: [`19`, `11`, `21`],
              right: 2,
              why: `Light 4 × 3 = 12, walking room 2 × 2 = 4, storage 5 × 1 = 5. The total is 12 + 4 + 5 = 21. Add the weighted scores, never the raw ones.`,
            },
          ],
          record: `In your own words: which option would you pick for the painter, and why, in one sentence?`,
          after: `Whichever you picked, you gave a reason someone else can test. That is the difference between design and taste.`,
        },
      },
      {
        note: {
          prompt: `In your own words: how would you pick between two room layouts that score almost the same?`,
          example: `I would check my weights, think about what the person values most, and see if I could borrow the best part of the losing layout.`,
        },
      },
      { pause: `Questions? If a matrix feels like false precision, you are right to wonder. Ask me about it.` },
      { say: `That finishes practice. Next unit, we leave the classroom and see how people who do this for a living actually work.` },
    ],
    recap: [
      `Make options that are truly different, as small thumbnails at one scale.`,
      `Write the goals first, weight them 1 to 3, and score each option 1 to 5.`,
      `Total = score × weight, added up. Close totals mean it is time to question the weights.`,
      `Say your choice in one sentence with a reason someone else can check.`,
    ],
    words: [
      { term: `thumbnail`, means: `A small, fast sketch that tests one idea.` },
      { term: `option`, means: `One possible solution to a design problem, different in kind from the others.` },
      { term: `goal`, means: `What a design must do for the people who will use it.` },
      { term: `weight`, means: `A number showing how much one goal matters next to the others.` },
      { term: `decision matrix`, means: `A table that scores options against weighted goals.` },
    ],
    homework: {
      deed: `Draw three real options for one room and score them`,
      how: `1. Pick a room you can change in your head (your bedroom, a desk corner). 2. Write three goals for it and give each a weight of 3, 2 or 1. 3. Draw three thumbnails with the main piece in a different place each time. 4. Score each from 1 to 5 on every goal, multiply and add. 5. Write one sentence saying which you would choose and why. Keep the page.`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'arch101-9',
    title: `The client brief and the room program`,
    minutes: 13,
    goals: [
      `Interview a client and turn what they say into a written brief`,
      `Build a room program in a spreadsheet and add circulation to it`,
      `Check whether the program fits the space the client has`,
    ],
    steps: [
      {
        say: `Every job starts with a person who wants something. Today you meet a client, Dana, and learn how a designer turns her wishes into a brief.`,
        board: {
          title: `From Wishes to a Brief`,
          lines: [
            `Listen first: who, what, how often, how much`,
            `Write the problem, not the solution`,
            `List rooms and areas: the program`,
            `Add halls and walls to the total`,
            `Check it fits, then tell the client`,
          ],
        },
      },
      { say: `Dana has a one-car garage, 12 by 20 feet. She wants a home office, and a bed for guests a few weeks a year. She does not say "design me a room."` },
      { say: `Notice she described a use, not a layout. Your first job is to ask questions that find out what she needs, and a second job is to resist drawing yet.` },
      {
        say: `Good client questions are open and specific. Ask how a normal day goes, what annoys her now, who else will use it, and what she must not lose.`,
        board: {
          title: `Questions to ask`,
          lines: [
            `Who uses it, and when?`,
            `What do you do there? What do you keep?`,
            `What is wrong with how it works now?`,
            `What must stay? What is the budget?`,
            `What does a good day in it look like?`,
          ],
        },
      },
      {
        check: {
          ask: `Which question is best for a first meeting with a client?`,
          replies: [`"Do you want it modern?"`, `"Walk me through a normal workday there."`, `"Is a desk big enough?"`, `"Can I draw it your way?"`],
          right: 1,
          why: `An open question about a real day tells you about needs you would never guess. The others lead the client or ask for a yes or no.`,
        },
      },
      {
        say: `Write what you heard as a brief: one page, in plain words, that a client could read and say "yes, that is what I mean."`,
        board: {
          title: `A one-page brief`,
          lines: [
            `Who it is for`,
            `What must happen there`,
            `The limits: space, budget, rules`,
            `How you will know it worked`,
          ],
        },
      },
      {
        say: `The program is the list of spaces with an area for each. Architects keep it in a spreadsheet, such as Excel or Google Sheets, so the totals update.`,
        board: {
          title: `Dana’s program`,
          lines: [
            `Desk and shelves: 80 sq ft`,
            `Guest bed (full size) and clearances: 100 sq ft`,
            `Storage: 24 sq ft`,
            `Net total: 204 sq ft`,
            `Garage floor: 12 × 20 = 240 sq ft`,
          ],
        },
      },
      { say: `The net total is only the rooms. People need paths between them, and walls take room. Designers add 10 to 20 percent for that.` },
      {
        solve: {
          title: `Does the program fit?`,
          prompt: `Dana’s rooms total 204 square feet net. Add 15 percent for circulation and walls. What is the gross area needed, in square feet?`,
          answer: 234.6,
          tolerance: 0.2,
          unit: `square feet`,
          hints: [
            `15 percent of 204 is 204 × 0.15. Add that to 204.`,
            `Or multiply: 204 × 1.15.`,
          ],
          solution: `Gross = net × 1.15 = 204 × 1.15 = 234.6 sq ft. The garage is 240 sq ft, so it fits, by only about 5 square feet. Tight, so say so.`,
          after: `It fits, barely. That is the honest message for Dana: possible, but every foot counts.`,
        },
      },
      {
        check: {
          ask: `A spreadsheet row is typed as 80 + 100 + 24 and gives 204. Dana adds a 30 sq ft reading nook. What is the right move?`,
          replies: [`Add the nook and recalculate; the total is now 234 net`, `Leave the total alone and hope`, `Delete the guest bed`, `Raise circulation to 50 percent`],
          right: 0,
          why: `The program is a living list. Add the new row, recompute, and see whether it still fits. With circulation, 234 net grows to about 269, over the garage’s 240.`,
        },
      },
      { say: `If a program does not fit, you have three honest options: shrink the program, enlarge the space, or phase some of it for later. Never hide the gap.` },
      { say: `Watch for hidden questions. A garage conversion usually needs a permit, insulation and a heating plan. Check with the city.` },
      { say: `Dana says one more thing: she works from home on calls, so quiet matters. Write it down as a goal. Little remarks often carry the biggest needs.` },
      { say: `Come to the pin-up wall. A real brief and its program are pinned there, with a hole in it that you have to find.` },
      {
        lab: {
          title: `Finding the gap in a brief`,
          at: 2,
          intro: `Stand at the pin-up wall. Dana’s brief and program are pinned side by side. Read them as a designer about to start, and test them.`,
          steps: [
            {
              do: `Read the brief and underline the goals`,
              see: `Three goals stand out: daylight at the desk, a bed that folds away, and a quiet place for video calls. A fourth, "somewhere to put my bike," hides in a footnote.`,
            },
            {
              do: `Check the program against the garage`,
              ask: `The garage is 240 sq ft and the program totals 234.6 with circulation. What should the brief say?`,
              replies: [`"It fits, but it is tight; the bike storage must be added or traded."`, `"There is plenty of room."`, `"It cannot work."`],
              right: 0,
              why: `Honest and specific. It fits with almost nothing spare, so the bike needs a trade, such as a shorter desk, and Dana should decide.`,
            },
            {
              do: `Write one sentence for Dana`,
              see: `"Your garage is just big enough for the office and guest bed; to keep the bike inside we would trim the desk by two feet. Which matters more to you?"`,
            },
          ],
          record: `In your own words: why is it better to give the client a choice than to quietly decide for her?`,
          after: `That sentence is the whole profession in miniature: facts, a limit, and a decision that belongs to the client.`,
        },
      },
      {
        code: {
          title: `An email to a client`,
          kind: 'write',
          prompt: `Write the short email you would send Dana after your first meeting: thank her, say in one line what you heard, give the size finding, and ask her one question. Use 55 to 120 words.`,
          starter: `Hi Dana, I looked at your garage. It should be fine. Let me know.`,
          tests: [
            { name: `55 to 120 words`, words: [55, 120] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `Includes a number`, uses: `\\d` },
            { name: `Asks a question`, uses: `\\?` },
            { name: `Thanks her`, uses: `thank` },
          ],
          hints: [
            `Open with thanks, then summarize what she needs in your own words.`,
            `Give the finding with a number, such as 240 square feet, then end on the one question for her to answer.`,
          ],
          solution: `Hi Dana, thank you for showing me the garage today. From what you told me, you need a quiet office with good daylight and a guest bed that folds away a few weeks a year. The garage is 240 square feet, and your list needs about 235, so it fits, but only just. To keep your bike inside, we would trim the desk by two feet. Which matters more to you, the longer desk or the bike storage?`,
          review: `Look for a warm, plain tone, an accurate summary of her needs, one honest number, and one clear question she can answer in a sentence.`,
          after: `Plain, honest and specific. A client reading that knows you listened and knows what you need from her.`,
        },
      },
      {
        note: {
          prompt: `In your own words: what is the difference between what a client wants and the first design idea that comes to mind?`,
          example: `The client wants a quiet office with daylight. My first idea might be a layout. I should listen and write the need before I draw anything.`,
        },
      },
      { pause: `Any questions? If a client ever asks for something you don’t know how to do, the right answer is "let me find out." Ask me how.` },
      { say: `Next, once the client says yes, drawings multiply. We will read a whole drawing set and answer a contractor’s question.` },
    ],
    recap: [
      `Start with open questions about real use; write the problem, not the solution.`,
      `A program lists spaces and areas in a spreadsheet; add 10 to 20 percent for halls and walls.`,
      `Compare gross area with the space; if it does not fit, shrink, enlarge or phase it, and say so.`,
      `Tell the client the facts, the limit and the choice, in plain words.`,
    ],
    words: [
      { term: `client`, means: `The person or group who hires a designer and will use or own the result.` },
      { term: `brief`, means: `A short document stating what a project must do and its limits.` },
      { term: `program`, means: `The list of spaces a building needs, with an area for each.` },
      { term: `net area`, means: `The area of the rooms themselves, before halls and walls.` },
      { term: `gross area`, means: `The total area including circulation and walls.` },
      { term: `circulation`, means: `The space used for moving about: halls, stairs and paths.` },
    ],
    homework: {
      deed: `Interview one person about a space and write a one-page brief`,
      how: `1. Pick a friend or relative with a space they want to improve, such as a room, a desk area or a garage. 2. Ask the five questions from the board and write down their answers. 3. Write a one-page brief: who uses it, what must happen there, limits, and the problem to solve. 4. Make a program in a spreadsheet with an area for each need and add 15 percent. 5. Send them a short email with one finding and one question.`,
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'arch101-10',
    title: `Reading a drawing set and answering an RFI`,
    minutes: 13,
    goals: [
      `Find what you need in a drawing set from its sheet numbers and title blocks`,
      `Spot a conflict between two drawings`,
      `Write a clear, short reply to a contractor’s question`,
    ],
    steps: [
      {
        say: `When a project is ready to build, the drawings become a set: many sheets, one story. Today you read one the way a contractor does.`,
        board: {
          title: `Reading a Drawing Set`,
          lines: [
            `Title block: project, sheet, scale, date, revision`,
            `Sheet numbers: A-101 plans, A-201 elevations, A-301 sections`,
            `Notes and keys explain the symbols`,
            `Revisions are cloud-marked and dated`,
            `If two sheets disagree, ask`,
          ],
        },
      },
      {
        say: `Before the details, learn the map. The first sheet usually holds a sheet index, a list of every sheet with its number and title.`,
        board: {
          title: `Finding things fast`,
          lines: [
            `Start at the sheet index`,
            `Then the title block of the sheet you find`,
            `Read the scale before you measure anything`,
            `Read the notes and the legend`,
          ],
        },
      },
      { say: `Every sheet has a title block, usually in the lower right corner. It names the project, the sheet, the scale, the date and the revision.` },
      { say: `Sheet numbers follow a common U.S. pattern. The letter is the discipline, A for architecture, S for structure; the digit is the drawing type.` },
      {
        say: `So A-101 is probably the first floor plan, A-201 an elevation and A-301 a section. Offices vary slightly, so check the sheet index on the first sheet.`,
        board: {
          title: `A common numbering`,
          lines: [
            `A-001: cover, sheet index, general notes`,
            `A-101: floor plans`,
            `A-201: exterior elevations`,
            `A-301: building sections`,
            `A-501: details`,
          ],
        },
      },
      {
        check: {
          ask: `You need the roof’s slope and the ceiling height. Which sheet is the best place to look first?`,
          replies: [`A-101, the floor plan`, `A-201, the north elevation only`, `A-301, a building section`, `The cover sheet`],
          right: 2,
          why: `A section is a vertical slice, so it shows ceiling heights and roof slope together. A plan shows a horizontal cut and cannot show either.`,
        },
      },
      { say: `Drawings change. A revision is marked with a cloud around the change, a small triangle with a number, and a note in the title block.` },
      { say: `Always work from the latest revision. A contractor who builds from an old sheet builds the wrong thing, and the cost lands on someone.` },
      {
        say: `Now a weekly event: a contractor finds two sheets that disagree and writes it down. That written question is a request for information, an RFI.`,
        board: {
          title: `An RFI, step by step`,
          lines: [
            `Contractor spots a conflict or gap and writes it down`,
            `Sends it to the design team with sheet numbers`,
            `Designer checks the drawings and decides`,
            `Writes a clear reply; changes go in a revision`,
            `The reply is kept as a record`,
          ],
        },
      },
      { say: `A good RFI reply is short, names the sheets, gives the answer, and says if a drawing will change. Never reply "see the drawings."` },
      {
        solve: {
          title: `Which door is right?`,
          prompt: `The plan shows a door 36 inches wide. The elevation, drawn at 1/4" = 1'-0", shows it 0.625 inch wide on the sheet. How wide is that door in real inches?`,
          answer: 30,
          unit: `inches`,
          hints: [
            `At 1/4" = 1'-0", each inch on paper is 4 feet.`,
            `0.625 × 4 = 2.5 feet. Convert to inches.`,
          ],
          solution: `0.625 in ÷ 0.25 in per foot = 2.5 ft = 30 inches. The elevation shows a 30-inch door and the plan shows 36. They conflict, so someone must ask.`,
          after: `Thirty against thirty-six. A six-inch difference would mean the wrong door ordered. That is exactly what an RFI is for.`,
        },
      },
      {
        check: {
          ask: `A contractor sends an RFI: the plan says 36-inch door, the elevation shows 30. What is the best reply?`,
          replies: [`"See drawings."`, `"Use whichever you prefer."`, `"36 inches per A-101; the elevation will be corrected in revision 2."`, `"Ignore the elevation; it is only a picture."`],
          right: 2,
          why: `A good reply names the sheet, gives the answer, and says what will change. The others leave the contractor guessing, which costs money.`,
        },
      },
      { say: `Some conflicts are small and some are expensive. A door that is 6 inches off is a reorder; a wall that is a foot off can mean pouring a footing again.` },
      { say: `Come to the pin-up wall. A small set of drawings for a garden pavilion hangs there with a contractor’s question attached. You are the designer.` },
      {
        lab: {
          title: `Answering a contractor’s question`,
          at: 2,
          intro: `Stand at the pin-up wall. Three sheets for a garden pavilion hang there, and a contractor’s RFI is pinned to them. Read the set and answer it.`,
          steps: [
            {
              do: `Read the RFI`,
              see: `It says: "Plan A-101 shows the pavilion 12'-0" wide. Section A-301 seems to show it 12'-6". Which is right?" The sheets are both at 1/4" scale.`,
            },
            {
              do: `Measure the section`,
              ask: `The section measures 3 1/8 inches wide at 1/4" = 1'-0". What real width does that show?`,
              replies: [`12'-0"`, `12'-6"`, `13'-0"`],
              right: 1,
              why: `3.125 inches ÷ 0.25 = 12.5 feet, which is 12'-6". The section does disagree with the plan, so the contractor was right to ask.`,
            },
            {
              do: `Decide which sheet is right`,
              see: `The footing drawing says 12'-0", matching the plan. The section was drawn from an older version. The plan is correct and the section is wrong.`,
            },
            {
              do: `Write the reply`,
              see: `"Width is 12'-0" per A-101 and the footing sheet. Section A-301 shows an old width and will be corrected in revision 3. Please build to 12'-0"."`,
            },
          ],
          record: `In your own words: why is it important that the reply names sheet numbers?`,
          after: `Short, exact, and traceable. Anyone reading that reply a year from now can see what was decided and why.`,
        },
      },
      {
        note: {
          prompt: `In your own words: how do you know you are reading the latest revision of a sheet?`,
          example: `Look at the revision number in the title block and the cloud marks. Check the sheet index for the latest date. If unsure, ask who issued it.`,
        },
      },
      { pause: `Questions? Drawing sets can feel like a foreign language. Ask me about any symbol you can’t read.` },
      { say: `Next: the tools that make these sets, and how to print them without breaking the scale.` },
    ],
    recap: [
      `Read a set from its title blocks and sheet index: A-101 plans, A-201 elevations, A-301 sections is a common pattern.`,
      `Build from the latest revision; clouds and dates show what changed.`,
      `An RFI is a written question about a conflict or gap; it names sheets and gets a written answer.`,
      `A good reply says the answer, which sheets, and whether a drawing will change.`,
    ],
    words: [
      { term: `drawing set`, means: `The full group of sheets that describes a building to be built.` },
      { term: `title block`, means: `The box on a sheet naming the project, sheet, scale, date and revision.` },
      { term: `sheet index`, means: `A list of every sheet in the set with its number and title.` },
      { term: `revision`, means: `A change made to a sheet after it was issued, marked with a cloud and number.` },
      { term: `RFI`, means: `Request for information: a written question from the builder to the design team.` },
      { term: `conflict`, means: `Two drawings that say different things about the same part of the building.` },
    ],
    homework: {
      deed: `Read a real drawing set and write one question a builder would ask`,
      how: `1. Find a free sample drawing set online, such as one posted by a city for a small house or ask a local architect or contractor to share one. 2. List the sheet numbers and titles. 3. Pick two sheets and compare one measurement or detail. 4. Write one question about a gap or difference, naming the sheets. If you find no conflict, write a question about something unclear. Keep the page.`,
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'arch101-11',
    title: `Digital drawing, printing at scale and file habits`,
    minutes: 12,
    goals: [
      `Name the tools designers use to draw and model on a computer`,
      `Print a drawing so that its scale stays true`,
      `Name and version your files so others can find the right one`,
    ],
    steps: [
      {
        say: `Studios still run on pencil and trace, but offices run on screens. Today we meet the real tools and how not to ruin a drawing when you print it.`,
        board: {
          title: `Tools of the Trade`,
          lines: [
            `CAD: AutoCAD, Vectorworks: precise 2D lines`,
            `BIM: Revit, ArchiCAD: a building as a database`,
            `3D modeling: SketchUp, Rhino`,
            `Graphics and layouts: Adobe, Affinity, Canva`,
            `All end as PDFs and prints`,
          ],
        },
      },
      { say: `CAD means computer-aided drafting. You draw lines at real size, one unit per inch or foot, and the program handles the scale when you print.` },
      {
        say: `BIM, building information modeling, goes further. You build a 3D model of the whole building, and the plans and sections are views of it.`,
        board: {
          title: `Two ways to draw`,
          lines: [
            `CAD: you draw every view yourself`,
            `BIM: you build once; the views come from the model`,
            `Change a wall in BIM and every sheet updates`,
            `Either way, check the output yourself`,
          ],
        },
      },
      { say: `SketchUp is a popular way to start in three dimensions, quick for massing and study models. It is the digital cousin of the cardboard model.` },
      {
        check: {
          ask: `Which tool is closest to the cardboard study model you built?`,
          replies: [`A spreadsheet`, `A quick 3D model in SketchUp`, `A word processor`, `A PDF viewer`],
          right: 1,
          why: `A quick 3D model lets you test height, light and space just as the cardboard did. Spreadsheets and PDFs show numbers and finished pages.`,
        },
      },
      {
        say: `Whatever you draw, the final product is usually a PDF. A PDF keeps the sheet size, so it can print true, if you set the printer right.`,
        board: {
          title: `Printing to scale`,
          lines: [
            `Print at "100%" or "actual size", never "fit to page"`,
            `Half-size prints (12 × 18 from 24 × 36) are 50%`,
            `A 50% print halves every length: 1/4" becomes 1/8"`,
            `Add a graphic scale bar, which shrinks with it`,
            `Measure the bar to test the print`,
          ],
        },
      },
      { say: `Here is the trap. "Fit to page" quietly shrinks the drawing by an unknown amount, and the words "1/4 inch scale" on the sheet become a lie.` },
      { say: `So designers draw a graphic scale bar, a little ruler on the sheet. When the print shrinks, the bar shrinks with it and stays true.` },
      {
        solve: {
          title: `A half-size print`,
          prompt: `A 40-foot wall is drawn at 1/4" = 1'-0" on a sheet. You print at 50 percent. How long does the wall measure on the printout, in inches?`,
          answer: 5,
          unit: `inches`,
          hints: [
            `At 1/4" = 1'-0" the wall is 40 × 0.25 = 10 inches on the full sheet.`,
            `Half-size printing halves it.`,
          ],
          solution: `Full-size drawing: 40 ft × 0.25 = 10 in. At 50 percent print: 10 × 0.5 = 5 in. The half-size sheet is effectively at 1/8" = 1'-0".`,
        },
      },
      {
        solve: {
          title: `Reading the half-size print`,
          prompt: `On that same 50 percent print, you measure a room’s long wall at 3 inches. How long is the real wall, in feet?`,
          answer: 24,
          unit: `feet`,
          hints: [
            `The print is effectively 1/8" = 1'-0", so each inch is 8 feet.`,
            `3 × 8 is the answer.`,
          ],
          solution: `A 50 percent print of a 1/4" sheet reads at 1/8" = 1'-0". Each inch is 8 ft, so 3 in = 24 ft. Without the scale bar you might have used 4 ft per inch and said 12 ft.`,
          after: `Twenty-four feet. Half the size, double the factor. This is why a scale bar is a professional habit.`,
        },
      },
      {
        check: {
          ask: `In BIM you move a wall in the model. What happens to the floor plan sheet?`,
          replies: [`Nothing; you must redraw it`, `It updates, since it is a view of the model`, `The file is deleted`, `Only the title block changes`],
          right: 1,
          why: `In BIM, plans and sections are views of one model, so a change shows everywhere. You still check the sheets, because errors can hide in the model.`,
        },
      },
      { say: `Files need habits too. A folder with "plan_final.pdf," "plan_final2.pdf" and "plan_REALfinal.pdf" is how real mistakes begin.` },
      {
        say: `Name files so they sort and explain themselves: project, sheet, date as year-month-day, then a version number. Never overwrite a version.`,
        board: {
          title: `File naming`,
          lines: [
            `Project_Sheet_Title_Date_Version`,
            `Garage_A101_Plan_2026-12-04_v2.pdf`,
            `Date as year-month-day so files sort in order`,
            `Keep old versions in an "old" folder`,
            `Back up in two places`,
          ],
        },
      },
      { say: `Free tools are enough to start: a free 3D modeler (check what is free now) and a PDF viewer. Offices pay for more, but the habits are the same.` },
      { say: `Come to the drafting tables. A plan is on screen and ready to print, and the printer settings need a careful eye.` },
      {
        lab: {
          title: `Printing a plan without breaking it`,
          at: 1,
          intro: `Sit at the drafting table. A bedroom plan at 1/4" = 1'-0" is on screen with a scale bar. You will check what each print setting does to it.`,
          steps: [
            {
              do: `Print with "fit to page" selected`,
              see: `The plan comes out a little smaller than the sheet’s own scale. The scale bar reads about four-fifths of its drawn length. The "1/4 inch" note is now false.`,
            },
            {
              do: `Measure the scale bar on the print`,
              ask: `The scale bar is meant to show 10 feet and measures 2 inches on the print. What is the print’s scale?`,
              replies: [`1/4" = 1'-0"`, `1/5" = 1'-0"`, `1/8" = 1'-0"`],
              right: 1,
              why: `2 inches for 10 feet is 0.2 inch per foot, or 1/5". The print is not at the sheet’s scale, so measuring from it with a 1/4" scale gives wrong numbers.`,
            },
            {
              do: `Reprint at actual size on a large sheet`,
              see: `This time the scale bar measures exactly 2 1/2 inches for 10 feet. The scale is true, and you can measure the plan with a scale ruler again.`,
            },
            {
              do: `Name and save the file`,
              ask: `Which name is best for your new version?`,
              replies: [`plan_final_final.pdf`, `Bedroom_A101_Plan_2026-12-04_v2.pdf`, `newplan.pdf`],
              right: 1,
              why: `It names the project, sheet, content, date and version, and it sorts correctly. The others say nothing about when, what or which version.`,
            },
          ],
          record: `In your own words: what could go wrong if a builder measured a "fit to page" print?`,
          after: `A bad print has cost real people real money. Check the scale bar before you send anything out.`,
        },
      },
      {
        explain: {
          ask: `Explain to a friend how to print a drawing so the scale stays true, and how to check it.`,
          look: [`actual size`, `100%`, `scale bar`, `measure`, `fit to page`],
          model: `Print at actual size, not fit to page. Add a scale bar to the drawing and measure it on the printout to check. A half-size print halves every length.`,
        },
      },
      { pause: `Questions? If you have no CAD software, ask me about free ways to try one at home.` },
      { say: `Next: the rules a design must obey before anything gets built, and the lines a student should not cross.` },
    ],
    recap: [
      `CAD draws precise lines, BIM builds a database model, SketchUp models quickly in 3D; the output is usually a PDF.`,
      `Print at actual size, never "fit to page", and put a graphic scale bar on every sheet.`,
      `A 50 percent print halves every length, so a 1/4" drawing reads at 1/8".`,
      `Name files with project, sheet, date (year-month-day) and version, and never overwrite.`,
    ],
    words: [
      { term: `CAD`, means: `Computer-aided drafting: drawing lines on a computer at real size.` },
      { term: `BIM`, means: `Building information modeling: a 3D model whose drawings and schedules come from one database.` },
      { term: `PDF`, means: `A file that keeps a page’s size and look so it prints the same anywhere.` },
      { term: `scale bar`, means: `A small drawn ruler on a sheet that keeps its scale however the sheet is printed.` },
      { term: `version`, means: `One saved state of a file, numbered so you can tell it from earlier ones.` },
    ],
    homework: {
      deed: `Print a drawing of yours, check its scale and name the file properly`,
      how: `1. Take a drawing of a room of yours (scan it or photograph it, or draw one in any free drawing app). 2. Add a scale bar of 10 feet. 3. Print or export it to a PDF at actual size. 4. Measure the scale bar on the print and write what you found. 5. Save the file with a name like Project_A101_Plan_2026-12-04_v1.pdf.`,
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'arch101-12',
    title: `Codes, permits and knowing your limits`,
    minutes: 13,
    goals: [
      `Explain what a building code and a permit are for`,
      `Check one common code number against a real window`,
      `Say clearly when a job needs a licensed professional`,
    ],
    steps: [
      {
        say: `Buildings can hurt people. Fire, collapse and falls are the reasons for building codes, and today you learn how designers work inside them.`,
        board: {
          title: `Codes and Permits`,
          lines: [
            `Codes: minimum rules for safety and health`,
            `Model codes: IRC for houses, IBC for most others`,
            `Your city or state adopts and changes them`,
            `A permit is permission, with inspections`,
            `Ask the local building department`,
          ],
        },
      },
      { say: `A building code is a set of minimum rules, written after real disasters. It covers fire exits, stairs, structure, wiring, plumbing and energy.` },
      { say: `In the U.S., model codes exist: the International Residential Code (IRC) for one and two family houses, the International Building Code for others.` },
      { say: `But a model code is only a model. Each state or city adopts it, and often changes it. So the rule that counts is always your local one.` },
      {
        check: {
          ask: `Who has the final say on what code applies to your project?`,
          replies: [`The model code book, as printed`, `The local building department that adopted the code`, `Whatever the contractor prefers`, `A website with a summary`],
          right: 1,
          why: `The model code is only a starting point. Your city or county adopts it, with changes, and its building department tells you what really applies.`,
        },
      },
      {
        say: `A permit is the city’s permission to build. You submit drawings, they review them, and inspectors visit during construction.`,
        board: {
          title: `Why permits matter`,
          lines: [
            `Drawings are reviewed against the code`,
            `Inspectors check the work as it goes`,
            `Unpermitted work can be ordered torn out`,
            `It can also void insurance or block a sale`,
            `Ask what needs one before you start`,
          ],
        },
      },
      { say: `Let us look at one famous number. In many places, a bedroom needs an emergency escape: a window or door someone can climb out of in a fire.` },
      {
        say: `A common model code number is a net clear opening of at least 5.7 square feet for an upper floor window, at least 24 inches high and 20 wide.`,
        board: {
          title: `Egress window, model code`,
          lines: [
            `Clear opening: at least 5.7 sq ft (5.0 at ground floor)`,
            `At least 24 in high and 20 in wide`,
            `Area = height × width, in inches ÷ 144`,
            `Sill no higher than 44 in above the floor`,
            `Check your local code before relying on this`,
          ],
        },
      },
      {
        solve: {
          title: `Does the window open enough?`,
          prompt: `A bedroom window’s clear opening is 24 inches high by 36 inches wide. What is its area in square feet? (There are 144 square inches in a square foot.)`,
          answer: 6,
          unit: `square feet`,
          hints: [
            `Multiply 24 × 36 to get square inches.`,
            `864 ÷ 144 gives square feet.`,
          ],
          solution: `24 × 36 = 864 sq in. 864 ÷ 144 = 6 sq ft. That is above the 5.7 sq ft model code minimum, and over 24 in high and 20 in wide, so it passes.`,
          after: `Six square feet. It passes, but your local code makes the final call.`,
        },
      },
      {
        check: {
          ask: `A window’s clear opening is 24 by 34 inches. Does it meet the 5.7 sq ft number?`,
          replies: [`Yes, it is over 5.7`, `No; it is about 5.67, just under`, `Yes, because both sides are over 20 inches`, `Cannot be known`],
          right: 1,
          why: `24 × 34 = 816 sq in, ÷ 144 = 5.67 sq ft, a hair under 5.7. Passing the height and width tests is not enough; the area has to pass too.`,
        },
      },
      { say: `Energy codes matter too. They set insulation and window minimums, so a garage turned into a room needs more than a coat of paint on the walls.` },
      { say: `Now the hard part: your limits. A student can draw, measure and suggest. A student cannot say a wall is safe to remove or a design meets code.` },
      {
        say: `A licensed architect or engineer signs and seals drawings and takes legal responsibility. Their first duty is public safety, above the client.`,
        board: {
          title: `Know your limits`,
          lines: [
            `Never say a wall is safe to remove`,
            `Structure, fire and wiring need licensed professionals`,
            `Say "ask a licensed engineer or the city"`,
            `Never copy a stamp or sign for someone else`,
            `Honesty beats looking clever`,
          ],
        },
      },
      { say: `Come to the pin-up wall. A neighbor’s email is pinned there, and what you answer shows what kind of designer you are.` },
      {
        lab: {
          title: `A neighbor asks about a wall`,
          at: 2,
          intro: `Stand at the pin-up wall. A neighbor’s note is pinned there: "Can I just knock out the wall between my kitchen and living room?"`,
          steps: [
            {
              do: `Read the message and think`,
              see: `You do not know whether the wall holds up the floor or roof above. Many walls do. You cannot see inside it, and you are not licensed.`,
            },
            {
              do: `Choose the reply`,
              ask: `Which reply is right for a student of design?`,
              replies: [`"Sure, walls are easy to remove."`, `"It might carry load; hire a licensed engineer or architect and get a permit first."`, `"If there is no wire in it, it is fine."`],
              right: 1,
              why: `Many interior walls carry load, and the answer takes a trained professional looking at the actual structure. Guessing can bring down a roof.`,
            },
            {
              do: `Write a helpful reply`,
              see: `"Good idea for the space! I can’t tell if that wall is load-bearing, and it’s not safe to guess. Call your city’s building department about a permit and hire a licensed structural engineer or architect to check it."`,
            },
          ],
          record: `In your own words: why is "I don’t know, ask someone licensed" a strong answer, not a weak one?`,
          after: `A good designer knows where their knowledge stops. That one reply may be the most responsible thing in your portfolio.`,
        },
      },
      {
        note: {
          prompt: `In your own words: name three situations where you would stop and say "this needs a licensed professional."`,
          example: `Taking out or changing a wall, roof or floor. Anything with gas, wiring or fire. Signing or sealing drawings for someone else.`,
        },
      },
      { pause: `Questions? If you ever feel pushed to answer something you aren’t sure about, ask me how to say no politely.` },
      { say: `That is the work in the real world. In the last unit, you do a whole project of your own.` },
    ],
    recap: [
      `Building codes set minimum safety rules; your local building department decides which apply.`,
      `A permit brings plan review and inspections; unpermitted work can cost you later.`,
      `Check numbers before you trust them: area = height × width in inches ÷ 144.`,
      `Know your limits: structure, fire, gas and wiring need licensed professionals, and honesty comes first.`,
    ],
    words: [
      { term: `building code`, means: `The minimum rules a building must meet for safety and health.` },
      { term: `permit`, means: `Official permission from a city to build, with inspections.` },
      { term: `egress`, means: `A way out of a building, especially in an emergency.` },
      { term: `load-bearing`, means: `Carrying the weight of the floors or roof above.` },
      { term: `licensed`, means: `Legally allowed to practice, such as an architect or engineer.` },
      { term: `building department`, means: `The local office that reviews plans and inspects construction.` },
    ],
    homework: {
      deed: `Find your local building department’s page and note what needs a permit`,
      how: `1. Search the name of your city or county and "building department permits". 2. Find the page that lists what work needs a permit, and one for what does not. 3. Write down three examples of each. 4. Find the name of the code edition they use. 5. Write a three-sentence note about what you would ask before changing a wall or adding a window. Keep the note.`,
      link: `https://www.iccsafe.org/`,
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'arch101-13',
    title: `Project: choose a room and plan the work`,
    minutes: 13,
    goals: [
      `Choose a room and write a short brief with weighted goals`,
      `Say what you will deliver and what is out of scope`,
      `Fit the work into four sittings by adding up the time`,
    ],
    steps: [
      {
        say: `This is your project: redesign one real room, on paper, and finish with a one-page sheet and a model you can show. Four lessons, four sittings.`,
        board: {
          title: `Your Project`,
          lines: [
            `Redesign one real room, on paper, to scale`,
            `13 Plan it · 14 Draw it · 15 Test it · 16 Show it`,
            `You keep: a survey, drawings, a model, one sheet`,
            `Paper design only: you build nothing`,
          ],
        },
      },
      { say: `Choose a room that is yours or a relative’s, with permission. A bedroom, desk corner or entry works. Small is good; you must be able to revisit it.` },
      {
        say: `Pick for three reasons: it is easy to measure, you know what is wrong with it, and someone will really use the result.`,
        board: {
          title: `Choosing the room`,
          lines: [
            `Small enough to measure in one sitting`,
            `A real problem you can name`,
            `Someone who will give you feedback`,
            `Permission to measure and photograph it`,
          ],
        },
      },
      {
        check: {
          ask: `Which is the best room to choose for a first project?`,
          replies: [`A friend’s whole house you cannot visit again`, `Your own bedroom, with a problem you can name`, `A stadium you have seen on TV`, `A room you have never entered`],
          right: 1,
          why: `You can measure it again whenever you need to, you know its problems and you can ask people who use it. The others cannot be measured or tested.`,
        },
      },
      {
        say: `Next, write the brief as you would for a client. The client may be you, but still write who uses the room, what happens there, and the limits.`,
        board: {
          title: `Your brief`,
          lines: [
            `Who uses the room, and when`,
            `The problem, in one sentence`,
            `Three goals, each weighted 3, 2 or 1`,
            `Limits: no moving walls, no big spending`,
          ],
        },
      },
      { say: `Keep limits real. Don’t design away a load-bearing wall or a pipe. Furniture, doors and windows can move on paper; structure stays.` },
      {
        say: `Then say what you will deliver. A project with no end gets abandoned, so name the finish line now, and write down what is not included.`,
        board: {
          title: `Deliverables`,
          lines: [
            `1  A measured as-built plan at 1/4" = 1'-0"`,
            `2  Three option thumbnails and a scored matrix`,
            `3  Plan, section and elevation of your choice`,
            `4  A 1/4"-scale model with a paper figure`,
            `5  One sheet and a 60-second explanation`,
          ],
        },
      },
      { say: `Why a brief for yourself? Without one you will redesign the room to whatever you feel that day, and you can never tell if it worked.` },
      { say: `Make a folder now, paper or digital, for everything: sketches, photos, notes. A project you can’t find is a project you can’t show.` },
      { say: `Now the schedule. People fail projects by guessing time too kindly. Estimate each task, add them up, and compare with the time you really have.` },
      {
        solve: {
          title: `Will it fit in four sittings?`,
          prompt: `Your estimates: survey 40 min, as-built plan 30, options 40, final drawings 50, model 40, sheet 30. You have four sittings of 45 minutes. By how many minutes are you over?`,
          answer: 50,
          unit: `minutes`,
          hints: [
            `Add the six tasks: 40 + 30 + 40 + 50 + 40 + 30.`,
            `The total is 230. Four sittings of 45 minutes is 180. Subtract.`,
          ],
          solution: `Tasks: 40 + 30 + 40 + 50 + 40 + 30 = 230 min. Time: 4 × 45 = 180 min. Over by 230 − 180 = 50 min. Cut a task or lengthen a sitting.`,
          after: `Fifty minutes over. Better to find that now than at the last sitting.`,
        },
      },
      {
        check: {
          ask: `You are 50 minutes over budget. What is the best fix?`,
          replies: [`Skip the survey`, `Cut the final drawings to one view`, `Trim scope honestly: make the sheet simpler or the model smaller, and do the survey well`, `Hope you work faster`],
          right: 2,
          why: `Everything else rests on the survey, so protect it. Cut from the end, such as a simpler sheet or a smaller model. Never hope; change the plan.`,
        },
      },
      { say: `One more guard: do not touch the room itself. This is a design on paper and in cardboard; no knocking down, wiring or heavy lifting.` },
      { say: `Come to the pin-up wall. A student has pinned a project plan there, and it has a problem. You will review it.` },
      {
        lab: {
          title: `Reviewing a project plan`,
          at: 2,
          intro: `Stand at the pin-up wall. A student’s brief and schedule are pinned there for a bedroom redesign. Read them like a reviewer.`,
          steps: [
            {
              do: `Read the brief`,
              see: `It says the room is for one sleeper, the problem is that it feels cramped, and it lists three goals. But the goals have no weights, and one says "make it look better."`,
            },
            {
              do: `Fix the vague goal`,
              ask: `Which goal is better than "make it look better"?`,
              replies: [`"A clear 36-inch path from door to bed"`, `"Make it nicer"`, `"Redo everything"`],
              right: 0,
              why: `A good goal can be checked. You can measure a 36-inch path, but you can’t measure "nicer," so you could never tell if the design worked.`,
            },
            {
              do: `Read the schedule`,
              see: `It lists the survey, drawings and model, each 60 minutes, in one sitting. The student has three days left, and no time for a critique.`,
            },
            {
              do: `Suggest a change`,
              ask: `What is the most helpful advice?`,
              replies: [`"Give up."`, `"Spread it across four sittings and leave time for a critique."`, `"Work longer in one night."`],
              right: 1,
              why: `A schedule with a critique built in produces better work. One long night is how projects get rushed and critiques skipped.`,
            },
          ],
          record: `In your own words: one goal for your own room that you can check with a tape measure.`,
          after: `Specific goals and honest schedules. If your plan has both, you are already ahead of most projects.`,
        },
      },
      {
        explain: {
          ask: `Explain your project in a few sentences: which room, what is wrong with it, and what you will deliver.`,
          look: [`room`, `problem`, `plan`, `model`, `sheet`],
          model: `I am redesigning my bedroom because the bed blocks the path to the desk. I will measure it, draw it at 1/4 inch scale, compare three layouts, build a model and make one sheet.`,
        },
      },
      { pause: `Questions? If you feel unsure about which room to choose, ask me now and we will pick one together.` },
      { say: `Homework is the real first step: choose the room, write your brief and do the survey. Next time you draw it.` },
    ],
    recap: [
      `Choose a small room you can visit again, with a problem you can name and someone to give feedback.`,
      `Write a brief: who, the problem, three weighted goals you can check, and real limits.`,
      `Name your deliverables and what is out of scope; a project needs a finish line.`,
      `Add up your time estimates and compare with the time you have; trim from the end, protect the survey.`,
    ],
    words: [
      { term: `scope`, means: `What a project includes, and what it leaves out.` },
      { term: `deliverable`, means: `A thing you promise to hand over at the end, such as a plan or a model.` },
      { term: `brief`, means: `A short statement of who a project is for, its problem, goals and limits.` },
      { term: `as-built plan`, means: `A plan of the room as it is now, measured and drawn to scale.` },
      { term: `constraint`, means: `A limit the design must respect, such as a wall that cannot move.` },
    ],
    homework: {
      deed: `Choose your room, write the brief and survey it`,
      how: `1. Pick one room (with permission) and photograph it from two corners. 2. Write a one-page brief: who uses it, the problem in one sentence, three goals you can check (each weighted 3, 2 or 1), and two limits. 3. Write your five deliverables and a time estimate for each; add them up. 4. Survey the room: a sketch with dimension strings, openings, ceiling height and both diagonals (see lesson 5). Keep the sketch.`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'arch101-14',
    title: `Project: draw the room and design three options`,
    minutes: 14,
    goals: [
      `Turn your survey into a clean as-built plan at scale`,
      `Draw three different options and score them`,
      `Draw plan, section and elevation of the option you choose`,
    ],
    steps: [
      {
        say: `Your survey is a pile of numbers on a sketch. Today it becomes a drawing, and then the drawing becomes a design. Take it in this order.`,
        board: {
          title: `Draw It`,
          lines: [
            `1  Convert every dimension to paper inches`,
            `2  As-built plan, heavy walls, light furniture`,
            `3  Three thumbnails of different ideas`,
            `4  Score them against your weighted goals`,
            `5  Draw the winner as plan, section, elevation`,
          ],
        },
      },
      { say: `Start by converting. Take each dimension on your survey and write its paper size beside it. Multiply feet by 0.25 for quarter inch scale.` },
      {
        solve: {
          title: `Convert a wall`,
          prompt: `Your room’s long wall surveys at 13'-6". At 1/4" = 1'-0", how long is it on your paper, in inches?`,
          answer: 3.375,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `13'-6" is 13.5 feet.`,
            `13.5 × 0.25 is the answer.`,
          ],
          solution: `13 ft 6 in = 13.5 ft. 13.5 × 0.25 = 3.375 in, which is 3 3/8 inches on a ruler. Convert every dimension once and write it down.`,
          after: `Three and three eighths. Do this for every number before you pick up the pencil.`,
        },
      },
      {
        say: `Draw the as-built plan lightly first, then go over the walls heavy. Add door swings, windows and the big furniture, all to scale.`,
        board: {
          title: `As-built plan checks`,
          lines: [
            `Walls heavy, furniture light`,
            `Door swings drawn and clear`,
            `North arrow and scale written on it`,
            `Both diagonals match your measurements`,
          ],
        },
      },
      { say: `If your diagonals were unequal, draw the room as it is, a little crooked. A drawing that lies about the room can’t be trusted.` },
      {
        check: {
          ask: `Your living room is 14'-0" long by 10'-0" wide. How big is its plan at 1/4" = 1'-0"?`,
          replies: [`2 1/2 by 3 1/2 inches`, `3 1/2 by 2 1/2 inches`, `14 by 10 inches`, `7 by 5 inches`],
          right: 1,
          why: `14 × 0.25 = 3.5 inches and 10 × 0.25 = 2.5 inches. The long wall gives the longer side, so 3 1/2 is the long one.`,
        },
      },
      {
        say: `Now the design. Trace your plan three times on thin paper. Each tracing is a quick thumbnail where one big idea changes, such as where the bed goes.`,
        board: {
          title: `Three different ideas`,
          lines: [
            `Option A: keep the bed where it is, change the rest`,
            `Option B: move the bed to another wall`,
            `Option C: turn the whole layout around`,
            `Five minutes each, no erasing`,
          ],
        },
      },
      { say: `Label each thumbnail with its idea in four words, such as "bed under the window." In a week you will not remember what each sketch was for.` },
      { say: `Don’t judge while you draw. Draw all three, then score. If you edit the first option as you go, the other two will all look like it.` },
      {
        say: `Score on your goals. Use the weights from your brief, scores of 1 to 5, and write one line of reason beside each score so you are not guessing.`,
        board: {
          title: `Score with reasons`,
          lines: [
            `Goal: clear path (3)`,
            `A: 2, "bed blocks the door side"`,
            `B: 4, "path along the window wall"`,
            `Score × weight, then add`,
          ],
        },
      },
      {
        check: {
          ask: `Option B scores path 4 (weight 3), light 3 (weight 2), storage 2 (weight 1). What is its total?`,
          replies: [`9`, `20`, `18`, `14`],
          right: 1,
          why: `4 × 3 = 12, 3 × 2 = 6, 2 × 1 = 2. The total is 12 + 6 + 2 = 20. Multiply each score by its weight before you add.`,
        },
      },
      { say: `Choose, and keep the others. Draw your choice carefully: a clean plan, a section through the key part, and an elevation of the wall that changed most.` },
      { say: `Run light lines between the three drawings, as you did in lesson 2. If a window is on the plan, it must be in the section or the elevation.` },
      { say: `Come to the drafting tables. A student’s as-built plan is half done, and your hands are needed.` },
      {
        lab: {
          title: `Drawing the as-built plan`,
          at: 1,
          intro: `Sit at the drafting table. A survey sketch of a 10'-6" by 13'-0" room lies there beside a roll of trace. Draw it at 1/4" = 1'-0".`,
          steps: [
            {
              do: `Convert and draw the walls`,
              ask: `At 1/4" = 1'-0", how long is the 13'-0" wall on paper?`,
              replies: [`3 1/4 inches`, `3 1/2 inches`, `2 5/8 inches`],
              right: 0,
              why: `13 × 0.25 = 3.25 inches, which is 3 1/4. The 10'-6" wall is 2.625 inches, or 2 5/8. Get both from the same multiplication.`,
            },
            {
              do: `Add the door with its swing`,
              see: `The 2'-8" door is 2/3 inch wide on paper. Its swing arc clips the corner of the desk, so you note that to fix in an option.`,
            },
            {
              do: `Check the diagonal`,
              see: `The survey says the diagonals were 16'-8" and 16'-9". On paper they differ by less than 1/32 inch: close enough, so the room is nearly square.`,
            },
            {
              do: `Draw three thumbnails over it`,
              see: `On three sheets of thin trace you try the desk by the window, the bed on the long wall, and the whole room turned. The best ideas come on the second sheet.`,
            },
          ],
          record: `In your own words: what did drawing the as-built plan show you that your survey sketch did not?`,
          after: `A measured drawing shows things a sketch hides. That is why you do it before you design anything.`,
        },
      },
      {
        note: {
          prompt: `In your own words: why do you draw all three options before you score any of them?`,
          example: `If I score as I draw, the first idea shapes the others and they all look alike. Drawing all three first keeps each one honest.`,
        },
      },
      { pause: `Questions? If your measurements don’t fit the paper, ask me how to check your numbers.` },
      { say: `Next time: you test it. Build the model, check every drawing against the others and show it to two people.` },
    ],
    recap: [
      `Convert every survey dimension to paper inches (feet × 0.25) before you draw.`,
      `Draw the as-built plan as it really is, even if it is a little out of square.`,
      `Draw three different options first, then score each with reasons against your weighted goals.`,
      `Draw the winner as plan, section and elevation, and check that all three agree.`,
    ],
    words: [
      { term: `thumbnail`, means: `A small, quick sketch that tests one idea.` },
      { term: `tracing paper`, means: `Thin see-through paper used to draw new ideas over an existing plan.` },
      { term: `option`, means: `One of several different possible solutions to the same problem.` },
      { term: `weighted score`, means: `A score multiplied by how much its goal matters.` },
      { term: `as-built`, means: `Drawn from what actually exists, as measured.` },
    ],
    homework: {
      deed: `Draw your room at scale, sketch three options and score them`,
      how: `1. Convert every dimension on your survey to paper inches (feet × 0.25). 2. Draw the as-built plan on graph or plain paper, heavy walls, light furniture, door swings, north arrow and scale. 3. On tracing paper, draw three different thumbnail options over it. 4. Score each against your weighted goals with a line of reason each. 5. Choose one and draw its plan, one section and one elevation. Keep all three options.`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'arch101-15',
    title: `Project: build the model, test it and improve it`,
    minutes: 14,
    goals: [
      `Check your drawings against each other with a written checklist`,
      `Build a quarter-inch scale model and test it with a figure`,
      `Gather critique from two people and revise with a change log`,
    ],
    steps: [
      {
        say: `You have drawings and a choice. Today you try to break it. Everything you find now is cheaper to fix than anything found after the sheet is made.`,
        board: {
          title: `Test It`,
          lines: [
            `Check: do the drawings agree?`,
            `Check: do the clearances work?`,
            `Build: a 1/4" scale model and a paper figure`,
            `Show: two people, written comments`,
            `Revise: and keep a change log`,
          ],
        },
      },
      { say: `Start on paper with a checklist. Professionals use one for every sheet, because tired eyes miss things that a list never does.` },
      {
        say: `Run your list. Do plan, section and elevation show the same windows and doors? Are all the dimension strings adding up? Does every door swing clear?`,
        board: {
          title: `Your checklist`,
          lines: [
            `Windows and doors match on all three drawings`,
            `Every dimension string adds up`,
            `Paths of 36 inches or more, swings clear`,
            `Scale and north arrow written on each`,
            `Every goal in your brief addressed`,
          ],
        },
      },
      {
        check: {
          ask: `Your plan has a window on the east wall, but your elevation shows none. What do you do?`,
          replies: [`Leave it; elevations are just pictures`, `Check the real room, then fix the wrong drawing`, `Remove the window from the plan so they agree`, `Add a window to the section`],
          right: 1,
          why: `Go back to the real room or your survey to see which drawing is wrong, then correct it. Changing the plan just to match a mistake builds an error in.`,
        },
      },
      { say: `Now build the model, at the same quarter-inch scale as your plan. Cut the floor and walls from cardboard, with the door and window openings in place.` },
      {
        say: `Safety first. A sharp new blade, a steel ruler, a cutting mat, several light passes and your free hand always behind the blade. A dull blade slips.`,
        board: {
          title: `Model rules`,
          lines: [
            `Scale 1/4" = 1'-0", same as the drawings`,
            `Cut on a mat, with a steel ruler and a new blade`,
            `Several light passes, hand behind the blade`,
            `Add a 6 ft paper figure: 1 1/2 inches tall`,
          ],
        },
      },
      {
        solve: {
          title: `How tall are the walls?`,
          prompt: `Your room has 8'-6" ceilings. At 1/4" = 1'-0", how tall should the model’s walls be, in inches?`,
          answer: 2.125,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `8'-6" is 8.5 feet.`,
            `8.5 × 0.25 gives the answer.`,
          ],
          solution: `8 ft 6 in = 8.5 ft. 8.5 × 0.25 = 2.125 in, or 2 1/8 inches. Cut the walls to that height, and remember cardboard thickness adds to the plan size.`,
          after: `Two and an eighth inches. Look in at the figure’s eye level and the room becomes real.`,
        },
      },
      { say: `Crouch down and look in as the paper figure would. Walk the figure from door to bed to desk. If the figure struggles, a person would too.` },
      {
        say: `Then ask two people to look at it. Explain for two minutes at most, then stop talking and write down what they say, as in lesson 4.`,
        board: {
          title: `Two critiques`,
          lines: [
            `Explain in two minutes, then stop`,
            `Ask: what do you notice first?`,
            `Ask: where would you get stuck?`,
            `Write everything down; decide later`,
          ],
        },
      },
      {
        check: {
          ask: `Two reviewers both say the desk looks too close to the door. One also says to paint the walls blue. What do you do?`,
          replies: [`Act on both comments equally`, `Ignore both`, `Act on the desk first, since two people said it, and consider the color later`, `Argue about the desk`],
          right: 2,
          why: `A repeated comment is a pattern, so fix the desk. The color is one opinion and may not even serve your goals. Pattern first, single remarks later.`,
        },
      },
      { say: `Keep a change log: what you changed, why, and the date. It shows your thinking later and keeps you from undoing good fixes.` },
      { say: `Take photos at every stage: the survey, each option, the model from several sides. Photos are your evidence, and they make the sheet far easier.` },
      { say: `If a fix breaks something else, that is normal. Move the desk and the path may shrink. Check your goals again after each change, not only at the end.` },
      { say: `Come to the demonstration table. Otto has a small model of a study room, and a student’s critique notes to compare with it.` },
      {
        lab: {
          title: `Testing a model and acting on notes`,
          at: 0,
          intro: `Crouch at the demonstration table. Otto has a model of a study room at 1/4" scale, a paper figure and two sets of critique notes.`,
          steps: [
            {
              do: `Walk the figure from the door to the desk`,
              see: `The door swings into the desk chair. The figure has to squeeze around it. On the plan the clash was only a faint arc; in the model it is obvious.`,
            },
            {
              do: `Read the two critiques`,
              see: `Both reviewers wrote that the desk is too close to the door. One wrote "love the window seat," and the other, "paint it yellow."`,
            },
            {
              do: `Decide what to change`,
              ask: `What is the best revision?`,
              replies: [`Move the desk away from the door’s swing and keep the window seat`, `Paint it yellow`, `Remove the window seat`],
              right: 0,
              why: `The desk problem is a pattern, so fix it. The window seat was praised, so protect it. The paint color is one passing opinion.`,
            },
            {
              do: `Write the change log entry`,
              see: `"Dec 4: moved desk 18 inches along the north wall so the door clears. Kept window seat (praised by both reviewers)."`,
            },
          ],
          record: `In your own words: one thing the model would show you that your drawings might not.`,
          after: `Drawings said it was fine and the model said otherwise. That is exactly why you build one.`,
        },
      },
      {
        explain: {
          ask: `Explain how you will decide which critique comments to act on and which to set aside.`,
          look: [`pattern`, `goals`, `brief`, `two people`, `keep`],
          model: `I act first on comments that more than one person made or that block a goal in my brief. I note single opinions and decide later, and I protect what people praise.`,
        },
      },
      { pause: `Questions? If cutting the model worries you, ask now and I will show you the safe way again.` },
      { say: `Next time you finish and show it. Today’s homework is the hardest and the best: build, test, ask, and fix.` },
    ],
    recap: [
      `Check your drawings against a written list: they must agree, add up, clear every swing and meet every goal.`,
      `Build the model at the same scale, with a paper figure, and look in at eye level.`,
      `Ask two people; explain briefly, stop, and write down what they say. Act on patterns first.`,
      `Keep a change log of what changed and why, and protect what people praise.`,
    ],
    words: [
      { term: `checklist`, means: `A written list of things to confirm so nothing is forgotten.` },
      { term: `change log`, means: `A dated list of what you changed in a design and why.` },
      { term: `eye-level view`, means: `Looking into a model from the height of a person’s eyes at its scale.` },
      { term: `pattern`, means: `A comment or problem noticed by more than one person.` },
      { term: `revision`, means: `A new version of a design that fixes what you learned from the last.` },
    ],
    homework: {
      deed: `Build the model, get two critiques and revise with a change log`,
      how: `1. Run your checklist on your three drawings and fix any mismatch. 2. Build a 1/4" = 1'-0" model of your chosen design from cardboard (new blade, steel ruler, cutting mat, hand behind the blade) with a 1 1/2 inch paper figure. 3. Photograph it from eye level. 4. Show it to two people: explain for two minutes, stop, write down their comments. 5. Revise one thing and write a change log entry with the date and why. Keep the model, notes and log.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'arch101-16',
    title: `Project: finish the sheet and tell the story`,
    minutes: 14,
    goals: [
      `Lay out one clear sheet from your drawings and a model photo`,
      `Present your project in sixty seconds`,
      `Describe it truthfully on a résumé, in a portfolio and in an interview`,
    ],
    steps: [
      {
        say: `You have a survey, drawings, a model, critiques and a change log. Today you turn them into one sheet that someone can read in a minute.`,
        board: {
          title: `Finish and Show`,
          lines: [
            `One sheet: before, after, model photo`,
            `Title, scale bars, north arrow, your name`,
            `A sixty-second explanation`,
            `A truthful résumé line`,
            `A story for an interview`,
          ],
        },
      },
      {
        say: `A sheet is a layout. Put the most important picture biggest, in a place the eye lands first, and group related things together. Leave room to breathe.`,
        board: {
          title: `Sheet layout`,
          lines: [
            `Title and a one-sentence problem at the top left`,
            `As-built plan beside the new plan, same scale`,
            `Section or elevation below, with the figure`,
            `Photo of the model, large`,
            `Name, date and scale bars in the corner`,
          ],
        },
      },
      { say: `Show before and after side by side at the same scale. A reader judges your design by comparing the two, so make the comparison easy.` },
      {
        solve: {
          title: `Will the plan fit the sheet?`,
          prompt: `Your room’s plan is 16'-6" wide at 1/4" = 1'-0". How wide is it on the sheet, in inches?`,
          answer: 4.125,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `16'-6" is 16.5 feet.`,
            `16.5 × 0.25 is the answer.`,
          ],
          solution: `16 ft 6 in = 16.5 ft. 16.5 × 0.25 = 4.125 in, or 4 1/8 inches. Two plans side by side need about 8 1/4 inches plus a margin, so an 11 by 17 sheet works.`,
          after: `Four and an eighth inches each, so two fit across a tabloid sheet with room for a margin.`,
        },
      },
      {
        check: {
          ask: `You show a before plan and an after plan on one sheet. What makes the comparison fair?`,
          replies: [`Different scales to fill the space`, `The same scale, drawn the same way`, `Only the after plan`, `The after plan in color and the before plan hidden`],
          right: 1,
          why: `At the same scale a reader can see exactly what moved. Different scales make a changed room look bigger or smaller than it is.`,
        },
      },
      {
        say: `Add a graphic scale bar and a north arrow to every plan, a title, your name and the date. Then export it as a PDF and name the file properly.`,
        board: {
          title: `Last checks`,
          lines: [
            `Scale bar on every drawing`,
            `Read every word aloud for typos`,
            `Export as PDF; print at actual size to test`,
            `Name: Room_Redesign_2026-12-04_v1.pdf`,
          ],
        },
      },
      {
        say: `Now the story, in sixty seconds: the problem, your idea, one thing testing showed you, and what changed. Practice aloud; speaking is not writing.`,
        board: {
          title: `Sixty seconds`,
          lines: [
            `The problem: who and what was wrong`,
            `The idea, in one sentence`,
            `One thing the model or critique showed you`,
            `What you changed because of it`,
          ],
        },
      },
      { say: `Next, how to tell others about it. A résumé line should say what you did, with numbers, and nothing you did not do. Honest and specific beats big.` },
      {
        check: {
          ask: `Which résumé line is honest and specific?`,
          replies: [`"Professional architect of residential interiors"`, `"Expert in design and building"`, `"Surveyed a 12 by 14 ft room, drew it to scale, built a 1/4" model."`, `"Designed amazing homes"`],
          right: 2,
          why: `It says exactly what you did, with real numbers. The others claim a license, a skill level or results you cannot back up, and an interviewer will test them.`,
        },
      },
      { say: `In a portfolio, show the process: survey, three options, model photo and change log. It shows how you think, not only the final picture.` },
      { say: `In an interview, tell it as a short story: the situation, what you did, what went wrong, and what you learned. The honest mistake is the best part.` },
      { say: `Where next? ARCH 102 is the history behind design choices, ARCH 201 is Design Studio II on a real site, CM 102 covers plans and specs.` },
      { say: `Practice makes it easy. Say the pitch to a mirror, then to a friend, and time it. Under a minute and a half is fine; over two minutes is too long.` },
      { say: `Come to the pin-up wall. It is your turn to pin up and speak, with a short statement written first.` },
      {
        lab: {
          title: `Your pin-up`,
          at: 2,
          intro: `Stand at the pin-up wall. A student’s finished sheet is pinned there, and it is your job to give the kind of review you hope to receive.`,
          steps: [
            {
              do: `Look at the sheet for ten seconds`,
              see: `The model photo is large and bright. The plans are small, and one has no scale bar. The title is clear: "A Study Corner for Two."`,
            },
            {
              do: `Say what works first`,
              ask: `Which comment is the best opening?`,
              replies: [`"The photo makes the idea easy to see at once."`, `"The plans are too small."`, `"You should have used color."`],
              right: 0,
              why: `Starting with what works, and why, tells her what to keep. Then you can describe the missing scale bar as something to add.`,
            },
            {
              do: `Suggest one improvement`,
              ask: `Which suggestion is the most useful?`,
              replies: [`"Add a scale bar to each plan and make them bigger."`, `"Start over."`, `"Make it fancier."`],
              right: 0,
              why: `It is specific, quick to do and improves how the sheet reads. A reader can measure with a scale bar and cannot without one.`,
            },
          ],
          record: `In your own words: what is the one sentence you want people to remember about your project?`,
          after: `You have now given a critique the way a studio does. Now show yours.`,
        },
      },
      {
        code: {
          title: `Your sixty-second pitch`,
          kind: 'write',
          prompt: `Write what you will say about your own project: the problem, the idea, one thing testing showed you, and one thing you changed. Use 60 to 130 words.`,
          starter: `My project is a room redesign. I think it turned out well.`,
          tests: [
            { name: `60 to 130 words`, words: [60, 130] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `Says the problem`, uses: `problem|wrong|cramped|difficult|blocked` },
            { name: `Says what changed`, uses: `changed|moved|revised|fixed|redrew` },
            { name: `Includes a number`, uses: `\\d` },
          ],
          hints: [
            `Open with who the room is for and what was wrong with it.`,
            `Use one number, such as a path width or a room size, and end on a real change you made.`,
          ],
          solution: `My project is a redesign of my 11 by 13 foot bedroom. The problem was that the bed blocked the path to the desk, leaving only 20 inches to walk. My idea was to turn the bed to the long wall and put the desk under the window. When I walked a paper figure through my model, the door clipped the desk chair, so I moved the desk 18 inches. The path is now 36 inches, and the desk gets daylight.`,
          review: `Look for a plain problem, one clear idea, one real number, and an honest change made because of testing. It should sound like a person speaking.`,
          after: `That fits in a minute and shows how you think. Say it out loud twice before you show anyone.`,
        },
      },
      {
        note: {
          prompt: `In your own words: what did you learn from this project that you could use in any kind of work?`,
          example: `Measure before you design. Try several ideas. Test with something real. Listen for patterns. Write down what changed and why.`,
        },
      },
      { pause: `Last questions on the project, your résumé line or what to study next? Ask now.` },
      { say: `Well done. You took one real room from a tape measure to a finished sheet. Keep it. It is the first piece of your portfolio.` },
    ],
    recap: [
      `Lay out one sheet: before and after at the same scale, a section, a large model photo, scale bars and your name.`,
      `Prepare a sixty-second story: the problem, the idea, what testing showed, what you changed.`,
      `Write résumé lines that say exactly what you did, with numbers, and claim nothing you did not do.`,
      `In a portfolio and an interview, show your process, including the honest mistake you fixed.`,
    ],
    words: [
      { term: `layout`, means: `The arrangement of drawings, photos and words on a sheet.` },
      { term: `portfolio`, means: `A selection of your work, with its process, that you show to others.` },
      { term: `pitch`, means: `A short spoken explanation of a project and its idea.` },
      { term: `scale bar`, means: `A small drawn ruler on a sheet that stays true when it is printed.` },
      { term: `process`, means: `The steps you took, including tests and changes, from start to finish.` },
    ],
    homework: {
      deed: `Make the one-page sheet, practice your pitch and write a résumé line`,
      how: `1. Lay out one sheet (11 by 17 or letter) with your before plan, after plan at the same scale, a section or elevation, a photo of the model, a title, a scale bar, a north arrow, your name and the date. 2. Export or scan it as a PDF named like Room_Redesign_2026-12-04_v1.pdf. 3. Say your sixty-second pitch aloud to one person and ask what was unclear. 4. Write one truthful résumé line with a number. 5. Keep everything in a folder: survey, options, model photos, change log, sheet.`,
      link: `https://www.aia.org/`,
    },
  },
];

export const EXAM = [
  {
    ask: `A wall is 16 feet long. At 1/4" = 1'-0", how long is it on the drawing?`,
    replies: [`2 inches`, `4 inches`, `8 inches`, `16 inches`],
    right: 1,
    why: `16 ft × 1/4 inch per foot = 4 inches. A quarter of an inch for every foot, so a quarter of 16 is 4.`,
  },
  {
    ask: `A wall measures 7 1/2 inches on a drawing marked 1/8" = 1'-0". How long is the real wall?`,
    replies: [`15 ft`, `30 ft`, `45 ft`, `60 ft`],
    right: 3,
    why: `At 1/8" = 1'-0", each inch is 8 feet. 7.5 × 8 = 60 ft. Dividing 7.5 by 0.125 gives the same answer.`,
  },
  {
    ask: `Which drawing would show a building’s ceiling heights and the thickness of its floors?`,
    replies: [`A section`, `A plan`, `A site map`, `A north elevation only`],
    right: 0,
    why: `A section is a vertical slice, so it shows heights, floors and roof. A plan shows horizontal layout, and an elevation shows a face without the inside.`,
  },
  {
    ask: `A house’s front door faces west. Which elevation shows that door?`,
    replies: [`East`, `North`, `West`, `South`],
    right: 2,
    why: `An elevation is named for the direction its face looks toward. A door in the west face appears on the west elevation.`,
  },
  {
    ask: `In a plan drawing, which lines are normally drawn heaviest?`,
    replies: [`Furniture`, `Walls the plan cuts through`, `The grid lines`, `Hidden objects`],
    right: 1,
    why: `Whatever the cut passes through gets the heaviest line. Furniture is light, guide lines lightest, and hidden objects dashed.`,
  },
  {
    ask: `On a plan, a door opening shows a thin curved line. What does it tell the builder?`,
    replies: [`The door is made of glass`, `The door is a fire door`, `The door is locked`, `Which way the door opens and the floor it sweeps`],
    right: 3,
    why: `The arc traces the path of the door leaf. It shows the hinge side and swing direction, and the clear floor needed in front.`,
  },
  {
    ask: `You build a model at 1/4" = 1'-0" with 1/8-inch chipboard for walls. How thick does each wall read as?`,
    replies: [`3 inches`, `4 1/2 inches`, `6 inches`, `12 inches`],
    right: 2,
    why: `1/8 inch ÷ 1/4 inch = 0.5 foot, which is 6 inches. Thickness at model scale reads as real wall thickness.`,
  },
  {
    ask: `Four classmates say they cannot tell where your building is entered. What is the best response?`,
    replies: [`Treat it as a real problem and rework how the entry reads`, `Tell them they are wrong`, `Ignore it and hope the next group disagrees`, `Add a bigger sign and change nothing else`],
    right: 0,
    why: `A repeated comment signals a real problem, whatever the reasons. A sign may help, but reworking the approach fixes the cause.`,
  },
  {
    ask: `You like your first floor plan. According to the studio’s process, what is the best next move?`,
    replies: [`Start the final drawings`, `Quickly sketch several different plans and compare them`, `Ask the client to approve it`, `Add furniture and color`],
    right: 1,
    why: `Comparing alternatives shows what the first idea does well and badly. A design you never compared with anything is only a guess.`,
  },
  {
    ask: `A 6-foot person is drawn in a section at 1/4" = 1'-0". How tall is the figure?`,
    replies: [`1 inch`, `2 inches`, `1 1/2 inches`, `3 inches`],
    right: 2,
    why: `6 ft × 1/4 inch per foot = 1 1/2 inches. A figure in a section lets the eye judge the room’s height at once.`,
  },
  {
    ask: `You measure a wall in pieces of 4'-0", 6'-0" and 3'-6". The overall reads 14'-0". What should you do?`,
    replies: [`Re-measure; the pieces add to 13'-6", so something is off by 6 inches`, `Write 14'-0" and ignore the pieces`, `Average the two numbers`, `Round the pieces up to 14'-0"`],
    right: 0,
    why: `4'-0" + 6'-0" + 3'-6" is 13'-6". The strings must agree, so find the 6-inch error before leaving the room.`,
  },
  {
    ask: `A rectangular room measures 9 by 12 feet. What should each diagonal read if the corners are square?`,
    replies: [`10 ft`, `21 ft`, `12 ft`, `15 ft`],
    right: 3,
    why: `The square root of 9² + 12² is the square root of 225, which is 15 ft. Unequal diagonals show the room is out of square.`,
  },
  {
    ask: `A stair rises 105 inches floor to floor, with a largest allowed riser of 7.75 inches. How many risers does it need?`,
    replies: [`13`, `14`, `15`, `12`],
    right: 1,
    why: `105 ÷ 7.75 is about 13.5, so 13 risers would be too tall. Round up to 14, each 7.5 inches.`,
  },
  {
    ask: `A gable roof spans 24 feet with a 6:12 pitch. How high is the ridge above the top of the walls?`,
    replies: [`4 ft`, `6 ft`, `12 ft`, `8 ft`],
    right: 1,
    why: `Run is half the span, 12 ft. At 6:12 the rise is half the run, so 6 ft. Using the full span would wrongly give 12 ft.`,
  },
  {
    ask: `Three layouts score 23, 24 and 22 on a weighted matrix, and the weights are an honest guess. What is the sensible next move?`,
    replies: [`Pick 24 and stop thinking`, `Check how the result changes if the weights shift, and ask the person the room is for`, `Average the three layouts`, `Choose at random`],
    right: 1,
    why: `Close totals mean the weights matter. Test them and ask the user. A matrix organizes judgment but does not replace it.`,
  },
  {
    ask: `A client’s program totals 150 sq ft net. Adding 20 percent for circulation and walls, what area is needed?`,
    replies: [`170 sq ft`, `180 sq ft`, `200 sq ft`, `300 sq ft`],
    right: 1,
    why: `150 × 1.20 = 180 sq ft. If the space is 175, it does not fit, and you must shrink the program or enlarge the space.`,
  },
  {
    ask: `A contractor’s RFI says the plan shows a 36-inch door and the elevation shows 30. Which reply is best?`,
    replies: [`"See drawings."`, `"Either is fine."`, `"Ignore the elevation."`, `"36 inches per A-101; the elevation will be corrected in the next revision."`],
    right: 3,
    why: `A good reply names the sheet, gives the answer and says what will change. Vague replies leave the builder guessing.`,
  },
  {
    ask: `A 24 by 36 inch sheet at 1/4" = 1'-0" is printed at 50 percent. A wall measures 4 inches on the print. How long is the real wall?`,
    replies: [`16 ft`, `32 ft`, `8 ft`, `48 ft`],
    right: 1,
    why: `The half-size print reads at 1/8" = 1'-0", so each inch is 8 ft. 4 × 8 = 32 ft. A scale bar would show this at a glance.`,
  },
  {
    ask: `A bedroom window’s clear opening is 24 inches high by 30 inches wide. Against a 5.7 sq ft egress minimum, what is true?`,
    replies: [`It passes, at 7.5 sq ft`, `It fails, at 5 sq ft`, `It passes, since both sides exceed 20 inches`, `It cannot be calculated`],
    right: 1,
    why: `24 × 30 = 720 sq in, ÷ 144 = 5 sq ft, under 5.7. Passing the height and width alone is not enough.`,
  },
  {
    ask: `For your project, you built a model and two reviewers both say your desk is too close to the door. What do you do?`,
    replies: [`Ignore it, since the drawings were fine`, `Paint the walls`, `Fix the desk placement, log the change and why, and keep what they praised`, `Rebuild the whole room from scratch`],
    right: 2,
    why: `A comment from two people is a pattern. Fix it, record the change in your log, and protect what worked.`,
  },
];
