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
];
