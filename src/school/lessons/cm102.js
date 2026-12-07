// CM 102 — Plans & Specifications. Professor Shirin Daneshvar, the Drafting Room
// (the Sawtooth Studios). Reading a set of construction drawings and the written
// specifications that go with them: sheet numbers and title blocks and scale;
// plans, elevations and sections; symbols, details and schedules; and the
// specifications, by division, and how they tie to the drawings. Its stations:
// 0 the demonstration table (the architect's scale; the project manual),
// 1 the drafting tables (Otto's cardboard model, sliced), 2 the pin-up wall
// (Imani's door and window schedules). The shape of a lesson is in ./index.js.

const PAUSE = `Any questions so far? Ask me anything — hold V to talk, or type it.`;

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cm102-1',
    title: `The drawing set: sheets, title blocks and scale`,
    minutes: 12,
    goals: [
      `Find a sheet in a drawing set from its sheet number`,
      `Read the parts of a title block`,
      `Measure off a plan with an architect's scale`,
    ],
    steps: [
      {
        say: `Welcome to the Drafting Room. I'm an architect, and builders learn this fast: the drawings are the job. What they show is what gets built.`,
        board: {
          title: `CM 102 · Lesson 1: The drawing set`,
          lines: [
            `The set is organized: by trade, then by kind of drawing`,
            `Every sheet has a number and a title block`,
            `Every drawing has a scale`,
            `Today: find it, read it, measure it`,
          ],
        },
      },
      { say: `A big building's drawing set can run to hundreds of sheets. Nobody reads it front to back. You go straight to the sheet you need, by a system.` },
      {
        say: `Sheets are grouped by discipline, the trade or specialty that drew them. Each discipline has a letter, and a set runs in a common order.`,
        board: {
          title: `Discipline letters (common order)`,
          lines: [
            `G general · C civil · L landscape · S structural`,
            `A architectural · I interiors · F fire protection`,
            `P plumbing · M mechanical · E electrical · T telecom`,
            `The letter says who drew the sheet`,
          ],
        },
      },
      { say: `The numbers follow a pattern too. In the widely used National CAD Standard, the first digit after the letter says what kind of sheet it is.` },
      {
        say: `So A-101 is an architectural sheet, type 1, the first one: probably the first floor plan. A-201 would be an elevation.`,
        board: {
          title: `Sheet type digit (a common convention)`,
          lines: [
            `0 general · 1 plans · 2 elevations · 3 sections`,
            `4 large-scale views · 5 details · 6 schedules, diagrams`,
            `A-101 = architectural plan, sheet 1`,
            `E-601 = electrical schedules or diagrams`,
            `Offices vary a little: the index of drawings is the truth`,
          ],
        },
      },
      {
        check: {
          ask: `You need the plumbing fixture schedule. Which sheet is the most likely place to look?`,
          replies: [`A-601`, `P-601`, `S-101`, `P-101`],
          right: 1,
          why: `P is plumbing, and 6 is schedules and diagrams, so P-601. A-601 is the architect's schedules. P-101 is a plumbing plan, not a table.`,
        },
      },
      { say: `Look at the corner of any sheet. The title block is the label, and it answers who, what, when and which version.` },
      {
        say: `The title block tells you whether you're holding the current drawing. Builders have built from an old sheet before, and it is very expensive.`,
        board: {
          title: `What a title block holds`,
          lines: [
            `Project name and address, owner, architect`,
            `Sheet title and sheet number`,
            `Date, and a revision list (what changed, when)`,
            `Scale, and the architect's or engineer's seal`,
            `Always check the date and the latest revision`,
          ],
        },
      },
      {
        check: {
          ask: `Two copies of sheet A-301 sit on the site table. One is dated March 3, revision 2. The other is dated April 10, revision 4. Which do you build from?`,
          replies: [`The March sheet: it's been checked longer`, `The April sheet, revision 4`, `Either: sheet numbers match`],
          right: 1,
          why: `The title block's date and latest revision tell you which sheet is current. Building from a superseded sheet is a classic, expensive mistake.`,
        },
      },
      { say: `Near the front you'll find the cover sheet, an index of every drawing, general notes and a legend explaining the symbols.` },
      { say: `Now scale. A building won't fit on a sheet of paper, so every drawing is shrunk by a fixed ratio, and the scale tells you which one.` },
      {
        say: `At a scale of a quarter inch to a foot, every quarter inch on the sheet stands for one foot of building. That's 48 times smaller.`,
        board: {
          title: `Common architectural scales`,
          lines: [
            `1/8" = 1'-0"  (1:96): whole floor plans of large buildings`,
            `1/4" = 1'-0"  (1:48): typical floor plans`,
            `1/2" = 1'-0"  (1:24): enlarged plans, wall sections`,
            `3" = 1'-0"  (1:4): small details`,
            `Larger fraction means a closer look`,
          ],
        },
      },
      { say: `One rule to learn on day one: written dimensions beat measuring. Prints shrink, copies stretch, and a drawing can be labeled with the wrong scale.` },
      {
        lab: {
          title: `The architect's scale`,
          at: 0,
          intro: `Come to the demonstration table. This three-sided ruler is the architect's scale, and I want you to use it once, with your own hand.`,
          steps: [
            {
              do: `Pick up the scale`,
              see: `It has three faces, six edges and eleven scales. Five edges hold two scales each, one read from each end, and the sixth is a plain ruler in sixteenths. The 1/4 and 1/8 scales share an edge.`,
            },
            {
              do: `Find the quarter-inch scale`,
              see: `Whole feet are numbered along it. Past the zero mark is a short stretch, divided into twelve small ticks. Those are the inches.`,
            },
            {
              do: `Measure a wall`,
              ask: `A wall's end lines up with the 18 mark, and its start falls on the sixth small tick of the inch stretch past zero. How long is it?`,
              replies: [`18.6 feet`, `24 feet`, `18 feet 6 inches`],
              right: 2,
              why: `The small ticks are inches, not tenths: 6 inches. So 18'-6". Writing 18.6 ft would mean about 18 feet 7 inches.`,
            },
            {
              do: `Read a wall at 1/8 scale`,
              ask: `A 40-foot wall is drawn at 1/8" = 1'-0". How long is it on the sheet?`,
              replies: [`10 inches`, `5 inches`, `20 inches`],
              right: 1,
              why: `40 feet × 1/8 inch per foot = 5 inches. At 1/4 scale it would be 10 inches, so halving the fraction halves the line.`,
            },
            {
              do: `Check a photocopy`,
              see: `Otto's photocopy says 1/4" = 1'-0", but the 40-foot bar printed under the drawing measures just under 9-1/2 inches instead of 10. The copier shrank the sheet a bit.`,
            },
            {
              do: `Decide what to trust`,
              ask: `What does the short bar tell you about measuring this copy?`,
              replies: [`Measure anyway and add 5%`, `The stated scale no longer holds: use written dimensions`, `Nothing: the bar is only decoration`],
              right: 1,
              why: `The sheet is no longer at its stated scale. Trust the written dimensions, or ask for a fresh print. Never measure a copy and build from it.`,
            },
          ],
          record: `In your own words: why do builders trust written dimensions over a measured line?`,
          after: `Good. Hold onto that habit: use the scale to get an idea, use the numbers to build.`,
        },
      },
      {
        solve: {
          title: `Reading a wall off a plan`,
          prompt: `On a plan at 1/4" = 1'-0", a wall measures 7-1/2 inches long on the sheet, using an ordinary ruler. How long is the real wall, in feet?`,
          answer: 30,
          unit: `feet`,
          hints: [
            `Each quarter inch is one foot. How many quarter inches are in 7-1/2 inches?`,
            `7.5 ÷ 0.25 = ? (or 7.5 × 4)`,
          ],
          solution: `One quarter inch stands for one foot, so 7-1/2 inches holds 7.5 × 4 = 30 quarter inches. The wall is 30 feet long.`,
          after: `That's scale. Divide by the fraction, or multiply by the ratio. Either works.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how would you find a drawing of a roof framing detail in a large set?`,
          look: [`sheet`, `number`, `index`, `A-5`, `detail`],
          model: `Check the index of drawings, then go to the detail series, where the first digit is 5: A-5xx, or S-5xx if the structural engineer drew the framing. The sheet number tells you the discipline and the type before you open it.`,
        },
      },
      { pause: PAUSE },
      { say: `So: the letter says who, the first digit says what kind, the title block says which version, and the scale says how small. Next, the views themselves.` },
    ],
    recap: [
      `Sheets are organized by discipline letter and a type digit: A-101 is an architectural plan, and E-601 is an electrical schedule or diagram.`,
      `The title block says what the sheet is, its date and its revisions. Always check you have the current one.`,
      `Scale is a fixed ratio: at 1/4" = 1'-0", a quarter inch on the sheet is one foot of building.`,
      `Written dimensions govern. Prints and copies can change size, so don't build from a measured line.`,
    ],
    words: [
      { term: `drawing set`, means: `all the sheets of drawings for a project, grouped by discipline` },
      { term: `title block`, means: `the label on a sheet: project, sheet title and number, date, revisions, scale` },
      { term: `scale`, means: `the fixed ratio between the drawing and the real building` },
      { term: `architect's scale`, means: `a three-sided ruler marked in the common drawing scales` },
      { term: `discipline`, means: `a trade or specialty that draws its own sheets, such as architectural or structural` },
    ],
    homework: {
      deed: `Find a drawing set and list its sheets`,
      how: `Many city, school and county offices post construction drawings with their bid notices, and house plan companies post sample sets. Find a real set, open the index of drawings, and list the sheet numbers by discipline letter. Pick the first floor plan, find its scale, and use a ruler or a printed scale bar to work out one wall's real length.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cm102-2',
    title: `Plans, elevations and sections: three views of a building`,
    minutes: 13,
    goals: [
      `Say what a plan, an elevation and a section each show`,
      `Read cut lines, line weights and level marks`,
      `Find the same part of a building in all three views`,
    ],
    steps: [
      {
        say: `A building is three-dimensional and paper is flat. So we use three standard views, each one answering a different question.`,
        board: {
          title: `CM 102 · Lesson 2: Three views`,
          lines: [
            `Plan: what is where (a horizontal cut, seen from above)`,
            `Elevation: what the outside faces look like, and heights`,
            `Section: what is inside (a vertical cut)`,
            `Together they describe the whole building`,
          ],
        },
      },
      {
        say: `The plan first. Picture the building sliced flat, about four feet above the floor. Lift off the top, and look straight down.`,
        board: {
          title: `What a plan shows`,
          lines: [
            `Walls cut by the plane, in the heaviest lines`,
            `Doors with their swing arcs, windows, stairs with an arrow`,
            `Room names, dimensions and grid lines`,
            `A north arrow so you know which way it faces`,
          ],
        },
      },
      { say: `Plans are drawn with north up whenever it's practical, and the north arrow tells you if they are not. Check it before you describe a wall as east.` },
      { say: `Line weight carries meaning. The thickest line is anything the cut slices through. Thinner lines are things you see below the cut, like fixtures.` },
      { say: `Things above the cut, like a high window or a hanging beam, show as dashed lines. Dashed usually means it is there but out of the cut.` },
      {
        check: {
          ask: `On a plan, you see a thick outline and a thin line. Which one is the wall the cut passes through?`,
          replies: [`The thin line, since it's farther`, `The thick outline`, `Neither: walls are always dashed`],
          right: 1,
          why: `The heaviest line marks what the plane cuts. Thin lines are things seen below the cut, and dashed lines usually show things above it.`,
        },
      },
      {
        say: `The elevation is the building seen straight on from outside, flat. It's named for the way the face points: a north elevation shows the north face.`,
        board: {
          title: `What an elevation shows`,
          lines: [
            `Each face as you'd see it, flat: doors, windows, materials`,
            `Level marks: floors, roof and the grade line`,
            `Written as feet and inches: 111'-4"`,
            `Levels are measured from a datum, a fixed reference`,
          ],
        },
      },
      { say: `Level marks matter. A mark of 101'-0" is a height from the datum, not feet above the ground. The difference between two marks is a real height.` },
      {
        say: `The section is a vertical slice. A cut line on the plan marks where, and arrowheads at its ends mark which way you are looking.`,
        board: {
          title: `What a section shows`,
          lines: [
            `A cut through the building, floor to roof`,
            `Floor and roof thicknesses, ceiling heights`,
            `Stairs, the foundation, how it all stacks`,
            `The cut line's arrows show the direction of view`,
          ],
        },
      },
      { say: `A building section cuts the whole building. A wall section is a thin slice through one wall at a larger scale, showing how it is built.` },
      {
        lab: {
          title: `Slice Otto's model`,
          at: 1,
          intro: `Come to the drafting tables. Otto's built a cardboard house at an eighth inch to the foot. We'll cut it three ways and see what you get.`,
          steps: [
            {
              do: `Slice it flat, four feet up`,
              see: `Otto's knife runs level around the walls. He lifts off the top half. From above you see wall cuts as thick outlines, door openings, a stair, and a room full of furniture shapes.`,
            },
            {
              do: `Name that view`,
              ask: `What drawing do you get from looking straight down on that cut?`,
              replies: [`A section`, `An elevation`, `A plan`],
              right: 2,
              why: `A horizontal cut seen from above is a plan. A vertical cut seen from the side is a section.`,
            },
            {
              do: `Find the high window`,
              see: `A narrow window sits near the ceiling, about seven feet up. It is in the half Otto lifted off: you can't see it in the cut floor below.`,
            },
            {
              do: `Decide how to draw it`,
              ask: `How does the plan show a window above the cut plane?`,
              replies: [`Not at all`, `Dashed lines`, `The same as other windows`],
              right: 1,
              why: `On a plan, dashed lines show things above the cut. It's there, but the plane doesn't touch it. Without it the plan would hide a window.`,
            },
            {
              do: `Slice it upright, front to back`,
              see: `The knife cuts through the stair and both floors. Now you see floor thickness, the ceiling heights, the roof's slope, and how the stair climbs. A plan can't show that.`,
            },
            {
              do: `Read the cut line`,
              ask: `On the plan, the section's cut line has arrowheads pointing east. Which way are you looking?`,
              replies: [`East`, `West`, `Down`],
              right: 0,
              why: `The arrowheads point the way you're looking. They say looking east, so you see the cut face and whatever lies beyond it on the east side.`,
            },
          ],
          record: `In your own words: what can a section show that a plan can't, and why?`,
          after: `Otto says: that's why I build models. But you can't mail a model to the building department.`,
        },
      },
      {
        solve: {
          title: `Heights from level marks`,
          prompt: `An elevation marks the first floor at 101'-0", the second floor at 111'-4" and the roof at 121'-4". How high is the roof above the first floor, in inches?`,
          answer: 244,
          unit: `inches`,
          hints: [
            `Subtract the first floor mark from the roof mark: 121'-4" minus 101'-0".`,
            `That's 20'-4". Now turn 20 feet into inches and add 4.`,
          ],
          solution: `121'-4" − 101'-0" = 20'-4". 20 ft × 12 = 240 in, plus 4 in = 244 inches.`,
          after: `Level marks are all about differences. The 101 and 121 are readings from the datum: the 20'-4" is the building.`,
        },
      },
      { say: `Now tie them together. A door on the plan lines up with a door in an elevation and a gap in a section. Done right, the views never disagree.` },
      { say: `One more: interior elevations show a room's walls, like a kitchen's cabinets. The plan says where, and the elevation says what is on the wall.` },
      {
        check: {
          ask: `You want to know how a stair's landing meets the floor above. Which view will show you?`,
          replies: [`A plan`, `A section`, `A north elevation`],
          right: 1,
          why: `Height relationships between floors and stairs are shown in section. The plan shows where the stair sits but flattens its rise.`,
        },
      },
      {
        note: {
          prompt: `Pick one room in your home. Write which view you'd consult to learn each of these: its size, the height of its ceiling, the look of its window.`,
          example: `Size: plan. Ceiling height: section. The window's look from outside: elevation.`,
        },
      },
      { pause: PAUSE },
      { say: `Plan, elevation, section. Everything else in a drawing set is a closer look at one of them. That is next: symbols, details and schedules.` },
    ],
    recap: [
      `A plan is a horizontal cut seen from above. An elevation is a face seen straight on. A section is a vertical cut.`,
      `The heaviest lines are what the cut passes through. On a plan, dashed lines usually show things above the cut.`,
      `A section's cut line has arrows showing which way you're looking.`,
      `Level marks are heights from a datum. The difference between two marks is a real height.`,
    ],
    words: [
      { term: `plan`, means: `a view of a horizontal cut through a building, seen from above` },
      { term: `elevation`, means: `a straight-on view of one face of a building, or of a room's wall` },
      { term: `section`, means: `a view of a vertical cut through a building or a wall` },
      { term: `datum`, means: `the fixed reference point from which levels on a project are measured, often given a round value like 100'-0"` },
      { term: `line weight`, means: `the thickness of a line, which tells you what it is` },
      { term: `swing`, means: `the arc on a plan showing which way a door opens` },
    ],
    homework: {
      deed: `Draw a plan, elevation and section of one room`,
      how: `Pick a room in your home. Measure it with a tape, to the inch. At 1/4" = 1'-0" on graph paper (four squares to the inch is easiest), draw its plan with the door swing, a window, and a north arrow. Then draw one wall as an elevation, and a section showing the floor-to-ceiling height. Compare the three: do the door and window line up?`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cm102-3',
    title: `Symbols, details and schedules`,
    minutes: 13,
    goals: [
      `Follow a callout, section marker or tag to the sheet it points to`,
      `Read common abbreviations and material hatches`,
      `Look up a door or window in a schedule`,
    ],
    steps: [
      {
        say: `A drawing is a language, and its vocabulary is symbols. Learn about thirty of them and a set of plans stops being a puzzle.`,
        board: {
          title: `CM 102 · Lesson 3: Symbols, details, schedules`,
          lines: [
            `Symbols point you from one sheet to another`,
            `Abbreviations and hatches save space`,
            `Details show how parts connect`,
            `Schedules list repeated items in a table`,
          ],
        },
      },
      { say: `Most symbols are pointers. They say: for more on this, go there. Follow them and a whole set is connected like a book with an index.` },
      {
        say: `A detail callout is a small circle on a drawing, split in two. The top is the detail's number, and the bottom is the sheet it's drawn on.`,
        board: {
          title: `Pointers`,
          lines: [
            `Detail callout: 5 over A-502 → detail 5 on sheet A-502`,
            `Section marker: a cut line and a bubble, plus arrows`,
            `Elevation marker: an arrow showing which wall`,
            `Door and window tags: a number or letter, found in a schedule`,
            `Grid bubbles: column lines named by letter and number`,
          ],
        },
      },
      { say: `So when you see a bubble with 5 over A-502, you flip to A-502 and find the detail labeled 5. That is the whole trick.` },
      {
        say: `In a section or detail, materials are drawn as hatch patterns. Offices vary a little, so the legend is the final word, but these are common.`,
        board: {
          title: `Common hatches (check the legend)`,
          lines: [
            `Concrete: dots and small triangles`,
            `Brick and other masonry: diagonal lines`,
            `Batt insulation: loops or wavy lines`,
            `Earth: short slanted lines and dots (it varies)`,
            `Wood framing cut through: a box with an X`,
          ],
        },
      },
      {
        say: `Abbreviations save space, and they are all over a set. Some are obvious, and a few have caused real mistakes.`,
        board: {
          title: `Abbreviations to know`,
          lines: [
            `TYP. typical · SIM. similar · U.N.O. unless noted otherwise`,
            `V.I.F. verify in field · N.I.C. not in contract`,
            `A.F.F. above finished floor · O.C. on center`,
            `GWB gypsum wallboard · CMU concrete masonry unit`,
          ],
        },
      },
      {
        check: {
          ask: `A note beside a wall reads 5/8" GWB, TYP. U.N.O. What does it mean?`,
          replies: [`Use it only on this wall`, `Use it everywhere, except where a note says otherwise`, `The type isn't decided`],
          right: 1,
          why: `TYP. means typical: it repeats. U.N.O. means unless noted otherwise, so a different note on a particular wall would override it.`,
        },
      },
      {
        say: `Details are the closer look. A plan says where a window sits, and a detail says how it's anchored and flashed so rain stays out.`,
        board: {
          title: `Details`,
          lines: [
            `Drawn large: 1-1/2" or 3" = 1'-0" is common`,
            `Show how parts meet: layers, fasteners, flashing`,
            `Found in the A-5xx sheets, called out from plans`,
            `The more critical the joint, the larger the scale`,
          ],
        },
      },
      { say: `A section marker works the same way: its bubble gives the section's number and sheet, and its arrows show which way you look.` },
      { say: `A builder spends a lot of time in the details. That is where a roof meets a wall and a floor meets the ground, and where leaks and cracks begin.` },
      {
        solve: {
          title: `A flashing at detail scale`,
          prompt: `A detail is drawn at 3" = 1'-0". A flashing measures 1-1/2 inches high on the sheet. How high is the real flashing, in inches?`,
          answer: 6,
          unit: `inches`,
          hints: [
            `Three inches on the sheet stand for 12 inches of building. So 1 inch stands for how many?`,
            `One inch on the sheet is 4 real inches. Now take 1.5 of them.`,
          ],
          solution: `3 in on the sheet = 12 in real, so the sheet is 12 ÷ 3 = 4 times smaller. 1.5 in × 4 = 6 inches of real flashing.`,
          after: `At 3" = 1'-0", a quarter inch on the sheet is only one real inch. On a 1/4" plan, that same quarter inch is a whole foot.`,
        },
      },
      {
        check: {
          ask: `A sill is 6 real inches wide. Drawn at 3" = 1'-0", how wide is it on the sheet?`,
          replies: [`6 inches`, `1-1/2 inches`, `24 inches`],
          right: 1,
          why: `Each sheet inch stands for 4 real inches, so 6 real inches ÷ 4 = 1-1/2 inches on the sheet. Going from building to sheet, you divide.`,
        },
      },
      {
        say: `Schedules are tables for things that repeat, like doors, windows, finishes and equipment. Each row is an item, and its tag matches the plan.`,
        board: {
          title: `A door schedule (example)`,
          lines: [
            `MARK  SIZE         TYPE  FRAME  RATING`,
            `101   3'-0" x 7'-0"   A    HM      —`,
            `104   3'-0" x 7'-0"   B    HM     20 MIN`,
            `105   6'-0" x 7'-0"   C    AL      —`,
            `Tag 104 on the plan → row 104 in the table`,
          ],
        },
      },
      { say: `Read a schedule across a row, then use its type letter to find the door's drawing. Hardware is usually a set number, listed separately.` },
      {
        lab: {
          title: `Read the schedules`,
          at: 2,
          intro: `Come to the pin-up wall. Imani has pinned her floor plan beside the door and window schedules. Let's trace one door and one window.`,
          steps: [
            {
              do: `Find the tag on the plan`,
              see: `In the corridor wall of the classroom is a door with a swing arc and a small tag: 104. In the room's outside wall is a window tagged W2.`,
            },
            {
              do: `Read row 104`,
              see: `Door 104: 3'-0" wide, 7'-0" tall, type B (solid-core wood), hollow metal frame, 20-minute fire rating, hardware set 3.`,
            },
            {
              do: `Check the leaf`,
              ask: `How wide is door 104?`,
              replies: [`7'-0"`, `20 inches`, `3'-0"`],
              right: 2,
              why: `Size lists width first, then height: 3'-0" by 7'-0". The 20 is the fire rating in minutes, not a dimension.`,
            },
            {
              do: `Read the window row`,
              see: `Window W2: 4'-0" wide, 5'-0" tall, head at 7'-0" A.F.F., aluminum frame, insulated glass. The head is the top edge of the window.`,
            },
            {
              do: `Work out the sill`,
              ask: `With the head at 7'-0" A.F.F. and the window 5'-0" tall, how high is the sill (the bottom)?`,
              replies: [`5'-0" A.F.F.`, `2'-0" A.F.F.`, `7'-0" A.F.F.`],
              right: 1,
              why: `7'-0" minus 5'-0" is 2'-0". A.F.F. means above finished floor, so the sill is two feet above the floor.`,
            },
            {
              do: `Follow the callout`,
              see: `A bubble on the window reads 3 over A-501. On sheet A-501, detail 3 is a window head drawn at 3" = 1'-0": the flashing, the anchors and the sealant.`,
            },
          ],
          record: `In your own words: how would you find out what is behind a symbol on a plan you've never seen?`,
          after: `Imani calls this reading backward from the question. You're doing it now.`,
        },
      },
      {
        note: {
          prompt: `Draw the callout, the door tag and the section marker from memory, and write what each points to.`,
          example: `Callout: circle, 5 over A-502, so detail 5 on sheet A-502. Door tag: 104, so row 104 in the schedule.`,
        },
      },
      { pause: PAUSE },
      { say: `Drawings show where and how much. One more kind of document says what and how well, and that is the specifications.` },
    ],
    recap: [
      `A callout with a number over a sheet, like 5 over A-502, points to that detail on that sheet.`,
      `Abbreviations like TYP., U.N.O. and V.I.F. appear throughout, and the legend explains the hatches.`,
      `A detail is drawn large to show how parts connect. At 3" = 1'-0", each sheet inch is 4 real inches.`,
      `A schedule is a table. A tag on the plan matches a row, and sizes are listed width first.`,
    ],
    words: [
      { term: `callout`, means: `a small symbol on a drawing pointing to a detail, by detail number and sheet` },
      { term: `detail`, means: `a large-scale drawing of how parts of the building connect` },
      { term: `schedule`, means: `a table listing repeated items, such as doors or windows, one row each` },
      { term: `hatch`, means: `a pattern drawn in a cut to show a material` },
      { term: `U.N.O.`, means: `unless noted otherwise: the stated rule applies except where a note says differently` },
      { term: `V.I.F.`, means: `verify in field: the builder must measure it on site before building` },
      { term: `A.F.F.`, means: `above finished floor: a height measured up from the floor surface` },
    ],
    homework: {
      deed: `Find a legend and trace one callout in a real set`,
      how: `Open any real or sample drawing set. Find its symbol legend and its abbreviation list, and copy ten symbols and abbreviations that were new to you. Then pick one detail callout on a plan, follow it to the sheet it names, and sketch the detail in your notebook. Note its scale and one thing you learned from it.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cm102-4',
    title: `The specifications and how they tie to the drawings`,
    minutes: 13,
    goals: [
      `Say what the specifications cover that the drawings do not`,
      `Find a material's division and section in the standard numbering`,
      `Decide what to do when the drawings and specs seem to disagree`,
    ],
    steps: [
      {
        say: `The drawings show where things go and how many. They can't hold a paragraph on how good the concrete must be. That job belongs to the specifications.`,
        board: {
          title: `CM 102 · Lesson 4: The specifications`,
          lines: [
            `Drawings: where, how many, how it connects`,
            `Specifications: what quality, which products, how installed`,
            `Both are part of the contract`,
            `Today: how to look something up in the specs`,
          ],
        },
      },
      { say: `Neither is complete alone. A drawing can show a door. Only the specifications say it's fire-rated, of what material, and how it is installed.` },
      {
        say: `Both are among the contract documents. For a typical project, that list also includes the agreement, the general conditions, and any addenda.`,
        board: {
          title: `The contract documents (typical)`,
          lines: [
            `The agreement between owner and builder`,
            `The general conditions: the rules of the job`,
            `The drawings · the specifications`,
            `Addenda (before signing), modifications (after)`,
          ],
        },
      },
      { say: `The specifications are bound into a thick book, often called the project manual. It also has the bidding documents and the contract forms in front.` },
      {
        say: `In North America, specs follow MasterFormat, a standard from the Construction Specifications Institute. It sorts construction into divisions.`,
        board: {
          title: `MasterFormat divisions you'll meet most`,
          lines: [
            `00 Procurement and contracting · 01 General requirements`,
            `03 Concrete · 04 Masonry · 05 Metals`,
            `06 Wood, plastics, composites · 07 Thermal and moisture`,
            `08 Openings (doors, windows) · 09 Finishes`,
            `22 Plumbing · 23 HVAC · 26 Electrical · 31 Earthwork`,
          ],
        },
      },
      { say: `Why a standard? So an estimator in one city and a carpenter in another can open any project manual and find the roofing in the same place.` },
      { say: `A section number is six digits, in pairs. The first pair is the division, and the later pairs get more specific.` },
      {
        say: `So 09 29 00 is in Division 09, Finishes. It names gypsum board, the drywall that covers most interior walls.`,
        board: {
          title: `Examples of section numbers`,
          lines: [
            `03 30 00 Cast-in-place concrete`,
            `07 21 00 Thermal insulation`,
            `08 11 13 Hollow metal doors and frames`,
            `09 29 00 Gypsum board`,
            `09 91 00 Painting`,
          ],
        },
      },
      {
        check: {
          ask: `You need the requirements for the wood doors in a hallway. Which division do you open?`,
          replies: [`06, Wood, plastics and composites`, `08, Openings`, `09, Finishes`],
          right: 1,
          why: `Doors and windows are Division 08, Openings, even when they're made of wood. Division 06 covers framing and woodwork, and 09 covers paint and other finishes.`,
        },
      },
      {
        say: `Inside, every section follows the same three-part pattern, so you always know where to look.`,
        board: {
          title: `Three parts of a spec section`,
          lines: [
            `Part 1 General: scope, submittals, quality, warranty`,
            `Part 2 Products: materials, makes, standards they meet`,
            `Part 3 Execution: how it is installed, checked, cleaned`,
            `Look in Part 2 for what, Part 3 for how`,
          ],
        },
      },
      {
        check: {
          ask: `You want to know which standards a gypsum board must meet and which makes are allowed. Where in the section do you look?`,
          replies: [`Part 1, General`, `Part 2, Products`, `Part 3, Execution`],
          right: 1,
          why: `Part 2 names the products: materials, acceptable makes and the standards they meet. Part 1 is scope and submittals, and Part 3 is installation.`,
        },
      },
      { say: `Specs name products in a few ways: by description (what it is), by performance (what it must do), by a standard like ASTM's, or by brand name.` },
      { say: `Division 01, General Requirements, applies to every trade: how submittals work, the schedule rules, temporary facilities, testing and closeout.` },
      {
        solve: {
          title: `Finding the division`,
          prompt: `Roofing, insulation, waterproofing and joint sealants are all gathered in one MasterFormat division. Type its two-digit number.`,
          answer: 7,
          accept: [`07`, `division 07`],
          hints: [
            `Look back at the board. Doors and windows are 08, and finishes are 09.`,
            `Roofing and insulation keep the weather out: thermal and moisture protection.`,
          ],
          solution: `Division 07 is Thermal and Moisture Protection: roofing, insulation, waterproofing, flashing and sealants. 08 is Openings, and 09 is Finishes.`,
          after: `Now you can find any of those in a project manual in about ten seconds.`,
        },
      },
      {
        lab: {
          title: `The project manual`,
          at: 0,
          intro: `Come to the demonstration table. I've laid out a project manual beside its drawings. We'll look something up the way a foreman would.`,
          steps: [
            {
              do: `Find the paint`,
              see: `A drawing note on A-201 reads: PAINT PER SPECIFICATIONS. The manual's table of contents lists its sections by division.`,
            },
            {
              do: `Choose the division`,
              ask: `Interior wall paint is a finish. Which division do you open?`,
              replies: [`07`, `09`, `10`],
              right: 1,
              why: `Painting is a finish: Division 09, section 09 91 00. Division 07 is weatherproofing, and 10 is specialties like signs and lockers.`,
            },
            {
              do: `Open the gypsum board section`,
              see: `Paint goes on the board, so check Section 09 29 00 too. Part 1 lists submittals. Part 2 names the board: 5/8-inch Type X at fire-rated walls. Part 3 says how to tape and finish the joints, and to what level.`,
            },
            {
              do: `Compare it with the drawings`,
              see: `Wall type note on A-501 for the rated corridor wall: 1/2" gypsum board each side. The specification says 5/8" Type X at rated walls. These look like they disagree.`,
            },
            {
              do: `Decide what to do`,
              ask: `You are bidding this job. What's the right move?`,
              replies: [`Price the thinner board: it's cheaper`, `Ask the architect in writing which governs`, `Price the thicker board quietly and say nothing`],
              right: 1,
              why: `Don't guess. Ask in writing before the bid, so the answer goes to every bidder as an addendum. Some contracts say the stricter requirement governs, but check.`,
            },
          ],
          record: `In your own words: why is a written question better than a phone call when two documents disagree?`,
          after: `That one question can save a wall of rework. Reading carefully is half of building well.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what do the drawings do that the specs can't, and what do the specs do that the drawings can't?`,
          look: [`where`, `quantity`, `quality`, `products`, `installed`],
          model: `The drawings show where things go, how many, and how they connect. The specifications say what quality, which products and how they must be installed. Both are part of the contract, so both bind the builder.`,
        },
      },
      { pause: PAUSE },
      { say: `That's CM 102. You can find the sheet, read the view, follow the symbol and look up the spec. Everything else in construction starts there.` },
    ],
    recap: [
      `The drawings show where, how many and how things connect. The specifications say what quality, which products and how they are installed.`,
      `Both are contract documents, so both bind the builder.`,
      `MasterFormat sorts specs into divisions: 07 is thermal and moisture protection, 08 openings, 09 finishes.`,
      `Each section has three parts: General, Products, Execution. When documents seem to disagree, ask in writing.`,
    ],
    words: [
      { term: `specifications`, means: `the written requirements for materials, quality and workmanship` },
      { term: `project manual`, means: `the bound book of bidding documents, contract forms and specifications` },
      { term: `MasterFormat`, means: `the standard system of numbered divisions and sections used to organize specifications` },
      { term: `division`, means: `one of the main groups in MasterFormat, such as 08 Openings` },
      { term: `contract documents`, means: `the agreement, conditions, drawings, specifications and addenda that define the job` },
      { term: `addendum`, means: `a written change or clarification issued to all bidders before the bid` },
    ],
    homework: {
      deed: `Read one real specification section`,
      how: `Search the web for a free sample spec section, such as one for gypsum board or hollow metal doors, from a public agency's project. Read Part 1, Part 2 and Part 3. Write down the section number, the standards it names in Part 2, and one thing Part 3 requires of the installer that a drawing would not show.`,
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cm102-5',
    title: `Dimension strings: making the numbers close`,
    minutes: 12,
    goals: [
      `Read the three tiers of a dimension string`,
      `Add feet and inches and check that a string closes`,
      `Find a missing dimension and know what to do about a mismatch`,
    ],
    steps: [
      {
        say: `Welcome back. Unit one taught you to find things on a sheet. Now we practice until you are sure, and we start with the numbers.`,
        board: {
          title: `CM 102 · Lesson 5: Dimension strings`,
          lines: [
            `Rows of numbers outside the plan tell you how big`,
            `Parts must add up to the whole: the string must close`,
            `Convert to inches before you add`,
            `A string that does not close is a question, not a guess`,
          ],
        },
      },
      { say: `Look outside the walls of any plan. You will see rows of dimension lines with numbers on them. Those rows are called dimension strings.` },
      {
        say: `Strings come in tiers. The tier closest to the building gives the small pieces. The next gives bigger groups. The outermost gives the overall size.`,
        board: {
          title: `Three tiers of a dimension string`,
          lines: [
            `Inner tier: openings and small jogs (a door, a window)`,
            `Middle tier: rooms, or grid line to grid line`,
            `Outer tier: the overall length of that side`,
            `Each tier should add up to the next one out`,
          ],
        },
      },
      { say: `Tiers are often drawn and revised at different times, so a disagreement between them is how an error shows itself.` },
      { say: `Every dimension runs to something. Which face it runs to matters, because a wall has thickness. The notes on the plan tell you which face.` },
      {
        say: `A common note: dimensions run to the face of stud unless noted. Masonry and concrete often run to the wall's face. Grids run to centerlines.`,
        board: {
          title: `What a dimension runs to`,
          lines: [
            `Face of stud: the framing, before drywall goes on`,
            `Face of concrete or masonry: the finished structure`,
            `Grid line: the centerline of a column or wall`,
            `Read the plan notes. Offices differ.`,
          ],
        },
      },
      {
        check: {
          ask: `A note says DIMENSIONS TO FACE OF STUD. A room is 12'-0" wall to wall. You hang 5/8" drywall on both walls. How wide is the finished room?`,
          replies: [`12'-0"`, `11'-10-3/4"`, `11'-9-1/2"`, `12'-1-1/4"`],
          right: 1,
          why: `Drywall adds 5/8" on each side, so you lose 1-1/4" in all: 144" - 1.25" = 142.75", or 11'-10-3/4". The finished room is narrower than the number on the plan.`,
        },
      },
      { say: `Now the rule that catches errors: the small pieces in a tier must add up to the tier outside them. When they do, we say the string closes.` },
      {
        say: `The safe way to add is to turn everything into inches, add, and turn it back. Feet and inches do not add like decimals.`,
        board: {
          title: `Add in inches`,
          lines: [
            `12'-4" = 12 × 12 + 4 = 148"`,
            `8'-8" = 8 × 12 + 8 = 104"`,
            `148" + 104" = 252"`,
            `252" ÷ 12 = 21 feet, 0 inches = 21'-0"`,
          ],
        },
      },
      {
        solve: {
          title: `Add a string`,
          prompt: `Three bays along one wall are dimensioned 14'-6", 11'-3" and 9'-9". Add them. What is the overall length, in inches?`,
          answer: 426,
          unit: `inches`,
          hints: [
            `Turn each into inches first: 14'-6" is 14 × 12 + 6.`,
            `174" + 135" + 117" = ? Then you could check by dividing by 12.`,
          ],
          solution: `14'-6" = 174". 11'-3" = 135". 9'-9" = 117". Total 174 + 135 + 117 = 426". 426 ÷ 12 = 35.5, so 35'-6".`,
          after: `35'-6". If the outer tier says anything else, you have found something.`,
        },
      },
      { say: `You need no special tool for this: a pencil, a calculator and the habit of converting. Check any quick answer against a rough sum of your own.` },
      { say: `Here is a mistake that bites people. Someone writes 18.6 feet when the sheet says 18'-6". Six inches is half a foot, not six tenths.` },
      {
        say: `Mixing feet-inches and decimal feet is a classic. Surveyors and civil sheets often use decimal feet, and architects use feet and inches.`,
        board: {
          title: `Mistakes that break a string`,
          lines: [
            `18'-6" is 18.5 feet, not 18.6`,
            `Forgetting the inches (reading 14'-6" as 14)`,
            `Adding up one tier against the wrong outer tier`,
            `Mixing face of stud with face of finish`,
          ],
        },
      },
      {
        solve: {
          title: `Find the missing piece`,
          prompt: `A wall's overall dimension is 32'-0". Two bays are given: 12'-4" and 8'-8". The middle bay was left blank. How long is it, in feet?`,
          answer: 11,
          unit: `feet`,
          hints: [
            `Overall 32'-0" is 384". The two bays are 148" and 104".`,
            `384 - 148 - 104 = 132 inches. Divide by 12.`,
          ],
          solution: `32'-0" = 384". Known bays: 148" + 104" = 252". Missing = 384 - 252 = 132" = 11'-0", so 11 feet.`,
          after: `Eleven feet. Builders do this on site every day to get a dimension a drawing left out.`,
        },
      },
      { say: `On a real site, a missing or doubtful dimension is a question you answer once, in writing, and keep. Do not carry the answer only in your head.` },
      {
        check: {
          ask: `A string's small pieces add up to 33'-0", and the overall tier says 34'-0". The architect is not in. What do you do?`,
          replies: [`Build to the overall and stretch the rooms`, `Split the difference`, `Do not build that wall; ask which number is right`, `Build the parts and shorten the building`],
          right: 2,
          why: `Either number could be the mistake, and every choice changes something else. Mark the sheet and ask in writing before the work goes in. A wrong guess is expensive to undo.`,
        },
      },
      {
        lab: {
          title: `Close Imani's string`,
          at: 2,
          intro: `Come to the pin-up wall. Imani pinned up her classroom plan with all three tiers of dimensions. Let's see whether her string closes.`,
          steps: [
            {
              do: `Read the three tiers`,
              see: `Along the bottom of the plan: the inner tier shows a door and its jambs, the middle tier shows three rooms of 10'-0", 12'-6" and 10'-6", and the outer tier reads 33'-6".`,
            },
            {
              do: `Add the middle tier`,
              ask: `Do the three rooms close to the overall?`,
              replies: [`Yes, exactly 33'-6"`, `No, they total 33'-0", six inches short`, `No, they total 34'-0", six inches over`],
              right: 1,
              why: `120" + 150" + 126" = 396", which is 33'-0". The overall says 33'-6", so the string is six inches off.`,
            },
            {
              do: `Check the note`,
              see: `A note on the plan says dimensions are to face of stud. The overall tier, Imani realizes, was measured to the outside of the exterior wall finish.`,
            },
            {
              do: `Decide what that means`,
              ask: `What is the best way to handle the difference?`,
              replies: [`Ignore it; six inches is small`, `Fix the plan so every tier runs to the same face, and say so in a note`, `Make the rooms bigger by two inches each`],
              right: 1,
              why: `The numbers disagree because they run to different faces. Fix the drawing so each tier means the same thing, and note it. Never fudge the rooms.`,
            },
          ],
          record: `In your own words: what does it mean for a dimension string to close, and why does it matter?`,
          after: `Good catch. Checking that strings close is the cheapest quality control there is.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how do you check a dimension string, step by step?`,
          look: [`inches`, `add`, `overall`, `close`, `face`],
          model: `Convert each piece to inches, add them, and compare the total to the next tier out, which should be the overall. Make sure all of them run to the same face. If they do not close, mark it and ask before building.`,
        },
      },
      { pause: PAUSE },
      { say: `Practice that until it is automatic: inches, add, compare. Next we go vertical, with levels, ceilings and stairs.` },
    ],
    recap: [
      `Dimension strings come in tiers: openings, rooms or grids, and the overall. Each tier should add up to the next one out.`,
      `Add in inches, not in decimals. 18'-6" is 18.5 feet, never 18.6.`,
      `Check what a dimension runs to: face of stud, face of concrete, or a grid line. Drywall takes inches off a framed room.`,
      `A string that does not close is a question for the architect, not a guess for the field.`,
    ],
    words: [
      { term: `dimension string`, means: `a row of dimension lines and numbers along one side of a plan` },
      { term: `overall dimension`, means: `the full length of one side, the outermost tier of a string` },
      { term: `close`, means: `to add up: when a string's parts equal the total, it closes` },
      { term: `face of stud`, means: `the surface of the wall framing, before drywall or finish goes on` },
      { term: `grid line`, means: `a reference line, usually through column centers, that other dimensions run from` },
    ],
    homework: {
      deed: `Measure a room two ways and see if the numbers close`,
      how: `You need a tape measure and paper. 1) Pick a rectangular room in your home. 2) Sketch it and, along one long wall, measure it in three pieces (for instance corner to door, door to window, window to corner). 3) Write each piece in feet and inches. 4) Measure the whole wall in one go. 5) Add the three pieces in inches and compare. Write down the difference and one reason for it.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cm102-6',
    title: `Levels, stairs and heights: reading the vertical`,
    minutes: 13,
    goals: [
      `Find a height from two level marks`,
      `Work out the risers and treads of a stair`,
      `Find the space above a ceiling from a section`,
    ],
    steps: [
      {
        say: `Plans give width and length. Sections and elevations give the third dimension. Today we do arithmetic with heights, and it comes up on every job.`,
        board: {
          title: `CM 102 · Lesson 6: Levels, stairs, heights`,
          lines: [
            `A level mark is a height from a datum, not from the ground`,
            `Subtract two marks to get a real height`,
            `A stair is divided into equal risers`,
            `Treads are always one fewer than risers`,
          ],
        },
      },
      { say: `First check what a mark refers to: finished floor, top of slab or top of steel. They can differ by inches, and the sheet's notes say which.` },
      { say: `Remember level marks from lesson two. A mark like 112'-4" is measured from a datum. To get a real height, you subtract one mark from another.` },
      {
        say: `Here is a typical section. The first floor is a level mark, the second floor is another, and the roof is another. The differences are the heights.`,
        board: {
          title: `A section's level marks (example)`,
          lines: [
            `Roof deck underside:  121'-6"`,
            `Ceiling (9'-0" above 2nd floor):  119'-0"`,
            `Second floor:  110'-0"`,
            `First floor:  100'-0"`,
            `Floor to floor: 110'-0" - 100'-0" = 10'-0"`,
          ],
        },
      },
      {
        solve: {
          title: `The space above a ceiling`,
          prompt: `The second floor is at 110'-0". The ceiling hangs 9'-0" above it. The underside of the roof structure is at 121'-6". How many inches of space are there between the ceiling and the roof structure?`,
          answer: 30,
          unit: `inches`,
          hints: [
            `The ceiling's level mark is 110'-0" + 9'-0" = 119'-0".`,
            `121'-6" - 119'-0" = 2'-6". Convert that to inches.`,
          ],
          solution: `Ceiling = 110'-0" + 9'-0" = 119'-0". Space above = 121'-6" - 119'-0" = 2'-6" = 30". That is the room for ducts, pipes and wires.`,
          after: `Thirty inches. If a big duct will not fit in that space, you want to find out before it is ordered.`,
        },
      },
      { say: `Now stairs. A stair climbs a total height, the total rise, in equal steps. Each vertical part is a riser, and each flat part you walk on is a tread.` },
      { say: `You cannot climb nine feet in one step, so the job is to divide the total rise into steps a person can climb safely, every one the same height.` },
      {
        say: `Codes limit riser height. In the U.S., the International Building Code uses a 7-inch maximum riser and an 11-inch minimum tread for most stairs.`,
        board: {
          title: `Stair rules of thumb (check your code)`,
          lines: [
            `Number of risers = total rise ÷ max riser, rounded UP`,
            `Actual riser = total rise ÷ number of risers`,
            `Treads = risers - 1 (the floor above is the last step)`,
            `Run = treads × tread depth`,
            `Homes may use up to 7-3/4" risers; check local code`,
          ],
        },
      },
      {
        check: {
          ask: `A stair rises between two floors and has 12 risers. How many treads does it have?`,
          replies: [`12`, `13`, `11`, `10`],
          right: 2,
          why: `The upper floor serves as the top tread, so there is always one tread fewer than risers. Count the treads between two floors by counting the risers and subtracting one.`,
        },
      },
      {
        solve: {
          title: `How many risers?`,
          prompt: `The floor-to-floor height is 9'-0". Using a 7-inch maximum riser, what is the fewest number of risers the stair can have?`,
          answer: 16,
          unit: `risers`,
          hints: [
            `9'-0" is 108 inches. Divide by 7.`,
            `108 ÷ 7 is about 15.4. You cannot have 0.4 of a riser, and 15 would make each riser too tall.`,
          ],
          solution: `108" ÷ 7" = 15.43. Round UP to 16 risers. Each riser is then 108 ÷ 16 = 6.75", or 6-3/4", which is under the 7-inch limit.`,
          after: `Sixteen risers of 6-3/4". Always round up, never down, or the riser is over the limit.`,
        },
      },
      {
        solve: {
          title: `How long is the run?`,
          prompt: `That stair has 16 risers and 11-inch treads. How long is the stair's total run, in inches?`,
          answer: 165,
          unit: `inches`,
          hints: [
            `How many treads are there? One fewer than risers.`,
            `15 treads × 11 inches = ?`,
          ],
          solution: `Treads = 16 - 1 = 15. Run = 15 × 11" = 165", which is 13'-9". The stair needs about 14 feet of floor plan, plus landings.`,
          after: `Almost fourteen feet of floor just for the stair. That is why designers think about stairs early.`,
        },
      },
      { say: `Two mistakes to watch for. One is counting risers when you meant treads. The other is rounding down, so each riser ends up too tall.` },
      { say: `Stairs also need headroom, landings, handrails and guards. The code sets those and the drawings show them. Check your local code.` },
      { say: `Equal risers matter in the field too. A step that is even a little taller than the others is how people trip, so builders measure stairs twice.` },
      {
        say: `Another vertical habit: a wall section shows layers. The floor you stand on is a stack of finish, subfloor, framing and ceiling below it.`,
        board: {
          title: `Why floor-to-floor is not ceiling height`,
          lines: [
            `Ceiling height is floor to the ceiling finish`,
            `Floor to floor includes the floor and ceiling zone`,
            `The zone holds framing, ducts, pipes and lights`,
            `Floor to floor - ceiling height = the zone's depth`,
          ],
        },
      },
      {
        check: {
          ask: `Floor to floor is 10'-0". The ceiling height is 8'-6". How deep is the zone for the floor structure, ducts and lights?`,
          replies: [`1'-6"`, `2'-0"`, `18 feet`, `1'-0"`],
          right: 0,
          why: `10'-0" - 8'-6" = 1'-6", or 18 inches, which is all that is left for everything between the ceiling and the floor above.`,
        },
      },
      { say: `The same arithmetic tells you whether a duct will fit: compare its depth with the zone's depth, and leave room for the framing too.` },
      {
        lab: {
          title: `Count a stair in the model`,
          at: 1,
          intro: `Come to the drafting tables. Otto's cardboard house has a stair inside. We'll slice it and count, just as you would on a drawing.`,
          steps: [
            {
              do: `Slice along the stair`,
              see: `Otto's knife passes through the stairwell. The cut face shows a sawtooth line: nine vertical faces and eight flat ones, with the upper floor's edge at the top.`,
            },
            {
              do: `Count the parts`,
              ask: `The stair has nine risers. How many treads does it have?`,
              replies: [`9`, `8`, `10`],
              right: 1,
              why: `The upper floor is the last step, so a stair with nine risers has eight treads. Count the sawtooth carefully.`,
            },
            {
              do: `Work out the total rise`,
              ask: `At a real riser height of 7 inches, what is the total rise of nine risers?`,
              replies: [`63 inches, 5'-3"`, `56 inches`, `70 inches`],
              right: 0,
              why: `9 × 7" = 63", or 5'-3". That is how far the stair lifts you from one level to the next.`,
            },
            {
              do: `Compare with the level marks`,
              see: `Otto's model shows the first floor at 100'-0" and the landing at 105'-3". The difference matches your total rise exactly.`,
            },
          ],
          record: `In your own words: how do you get from two level marks to the number of risers?`,
          after: `Level marks, divide, round up. That is a stair, and it works the same on a 30-story building.`,
        },
      },
      {
        note: {
          prompt: `Write the four steps of the stair calculation in your own words, in order.`,
          example: `1) Total rise from the level marks. 2) Divide by the max riser and round up. 3) Riser = rise ÷ count. 4) Treads = risers - 1.`,
        },
      },
      { pause: PAUSE },
      { say: `Subtract marks, divide, round up. Next, we practice following one thread through the whole set.` },
    ],
    recap: [
      `A real height is the difference between two level marks. Floor to floor minus the ceiling height is the depth of the zone between them.`,
      `Risers = total rise ÷ the maximum riser, rounded up. Then the actual riser is the total rise divided by that count.`,
      `Treads are one fewer than risers, because the upper floor is the last step.`,
      `Check your local code: the 7-inch riser and 11-inch tread are the common commercial limits in the U.S.`,
    ],
    words: [
      { term: `total rise`, means: `the height a stair climbs from one floor to the next` },
      { term: `riser`, means: `the vertical part of a step, or its height` },
      { term: `tread`, means: `the flat part of a step that you walk on` },
      { term: `run`, means: `the horizontal length a stair covers` },
      { term: `floor to floor`, means: `the height from one finished floor to the next` },
    ],
    homework: {
      deed: `Measure a real staircase and check its steps`,
      how: `You need a tape measure and paper. 1) Pick a staircase in your home or building. 2) Measure the total rise from the lower floor to the upper floor. 3) Count the risers and the treads. 4) Divide the total rise by the number of risers to get the average riser height. 5) Measure two treads. 6) Write the numbers and compare with the 7-inch riser and 11-inch tread limits (homes may allow a riser up to 7-3/4 inches and a tread as shallow as 10 inches, so check your local code).`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cm102-7',
    title: `Following one thread through the whole set`,
    minutes: 13,
    goals: [
      `Trace one element from a plan to an elevation, a section and a detail`,
      `Find where a drawing, a schedule and a spec section disagree`,
      `Record a conflict precisely, with sheets and locations`,
    ],
    steps: [
      {
        say: `A single window appears on at least four sheets and in the specs. Following it through them is the best practice there is for reading a set.`,
        board: {
          title: `CM 102 · Lesson 7: Following a thread`,
          lines: [
            `Pick one element, such as window W2`,
            `Find it on the plan, the elevation, a section, a detail`,
            `Check the schedule and the spec section`,
            `They must agree. Where they do not, write it down.`,
          ],
        },
      },
      { say: `Start on the plan. The window shows as a break in the wall with a tag, W2. The plan tells you where it is and about how wide.` },
      {
        say: `At every stop on the thread, ask the same four questions about the element.`,
        board: {
          title: `Four questions at every stop`,
          lines: [
            `Same tag?`,
            `Same size?`,
            `Same height?`,
            `Same material?`,
          ],
        },
      },
      { say: `Then the elevation. It shows the window from outside, with its head and sill heights and the materials around it. Check that the width matches.` },
      {
        say: `Then the wall section, which cuts through the window. It shows how the window sits in the wall: its head, its sill, flashing and the layers above it.`,
        board: {
          title: `One window, five places`,
          lines: [
            `Plan: location and tag W2`,
            `Elevation: height above floor, appearance`,
            `Section: how it sits in the wall`,
            `Detail: flashing, sealant, anchors`,
            `Schedule + spec 08 50 00: size, glass, frame, quality`,
          ],
        },
      },
      {
        check: {
          ask: `You need to know how the window's head is flashed to keep water out. Which sheet is the best place to look?`,
          replies: [`The window schedule`, `The floor plan`, `The detail at the window head, usually an A-5xx sheet`, `The north elevation`],
          right: 2,
          why: `Flashing is a connection of layers, and details at a large scale show layers. The schedule gives sizes, the plan gives the location, and the elevation gives the look.`,
        },
      },
      { say: `The spec section then names the quality: glass type, frame finish, tests to pass. The schedule and the spec should never contradict each other.` },
      { say: `A detail is drawn large, so you have to measure it at its own scale, not the plan's. Here is a quick one.` },
      {
        solve: {
          title: `Measure a header at detail scale`,
          prompt: `A wall section is drawn at 1-1/2" = 1'-0". The header above the window measures 1-1/8 inches tall on the sheet. How tall is the real header, in inches?`,
          answer: 9,
          unit: `inches`,
          hints: [
            `1-1/2 inches on the sheet stands for 12 real inches. How many times smaller is the sheet?`,
            `12 ÷ 1.5 = 8. So each sheet inch is 8 real inches. Now take 1.125 of them.`,
          ],
          solution: `The sheet is 12 ÷ 1.5 = 8 times smaller than the building. 1.125 × 8 = 9, so the header is 9 inches tall.`,
          after: `Nine inches. Always use the scale printed under the detail, not the plan's.`,
        },
      },
      {
        say: `Now the valuable part: drawings and specs are written by many people, and they do not always agree. Reading across them finds the errors.`,
        board: {
          title: `Typical conflicts people find`,
          lines: [
            `Plan and schedule list different door counts or sizes`,
            `Architectural wall type differs from structural`,
            `Drawing note and spec call for different products`,
            `Elevation heights differ from section level marks`,
            `A detail callout points to a sheet that does not exist`,
          ],
        },
      },
      { say: `When you find a conflict, say exactly what and where, not just that something is wrong, so the person answering can find it in a minute.` },
      { say: `Which document governs is set in the contract's general conditions, and it is not always the latest sheet. When in doubt, ask.` },
      { say: `Keep notes as you go: a short list on paper or in a spreadsheet, with sheet numbers. Memory fails. A list does not.` },
      {
        check: {
          ask: `Which is the best way to record a conflict you found?`,
          replies: [`The windows do not match`, `W2 is 4'-0" wide on A-201 and 3'-6" wide on the window schedule, sheet A-601`, `The architect made an error`, `Windows seem wrong somewhere in the set`],
          right: 1,
          why: `A good note names the element, both documents, the sheet numbers and both values. Anyone can look at the same two places and see the problem.`,
        },
      },
      {
        lab: {
          title: `Trace window W2`,
          at: 2,
          intro: `Come to the pin-up wall. Imani has pinned the plan, the north elevation, a wall section and the schedule. Let's follow W2 through all four.`,
          steps: [
            {
              do: `Find W2 on the plan`,
              see: `The plan shows a window tagged W2 in the north wall of the classroom, about four feet wide on the sheet's scale, in the middle of the room.`,
            },
            {
              do: `Find it on the elevation`,
              see: `The north elevation shows the window with its head at 7'-0" above the floor and its sill at 3'-0". The width measures about four feet.`,
            },
            {
              do: `Check the schedule`,
              ask: `The schedule lists W2 as 3'-6" wide by 5'-0" tall. How do the documents compare?`,
              replies: [`They agree`, `The schedule's width is half a foot narrower than the plan and elevation`, `The schedule's height is wrong`],
              right: 1,
              why: `The plan and elevation show about 4'-0" wide, but the schedule says 3'-6". Note it, and check the height too.`,
            },
            {
              do: `Check the height`,
              ask: `From the elevation, the head is 7'-0" and the sill is 3'-0". How tall is the window?`,
              replies: [`3'-0"`, `5'-0"`, `4'-0"`],
              right: 2,
              why: `7'-0" minus 3'-0" is 4'-0". The schedule's 5'-0" height disagrees too, so both the width and the height of W2 are in question.`,
            },
            {
              do: `Write the note`,
              ask: `Which note is the best to send?`,
              replies: [`W2: A-601 says 3'-6" × 5'-0"; A-201 shows 4'-0" wide, 4'-0" tall`, `W2 is wrong`, `Windows differ`],
              right: 0,
              why: `It names the sheets and gives every number, so the architect can answer without a meeting.`,
            },
          ],
          record: `In your own words: why does a precise note get a faster answer than a vague one?`,
          after: `That note is the seed of an RFI, which we write properly in a few lessons.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how do you follow one element through a drawing set, and what are you looking for?`,
          look: [`plan`, `elevation`, `section`, `detail`, `schedule`],
          model: `Start at the plan, then check the elevation, the section, a detail, the schedule and the spec section. I compare sizes, heights, materials and tags. Where they disagree I note both values and the sheets.`,
        },
      },
      { pause: PAUSE },
      { say: `Do this for one door and one window on every job, and you will catch problems while they are still cheap. Next, a routine for reading a whole sheet.` },
    ],
    recap: [
      `One element appears in many places: plan, elevation, section, detail, schedule and spec. Follow it through all of them.`,
      `Details are measured at their own scale, which is printed under each detail.`,
      `Common conflicts: schedule against plan, architectural against structural, drawings against specs.`,
      `Record a conflict with the element, both sheets and both values, so anyone can find it fast.`,
    ],
    words: [
      { term: `thread`, means: `one element followed through every sheet and document where it appears` },
      { term: `conflict`, means: `two documents that give different information about the same thing` },
      { term: `coordination`, means: `checking that the drawings of different trades fit together` },
      { term: `head`, means: `the top of a window or door opening` },
      { term: `sill`, means: `the bottom of a window opening, or the framing under it` },
    ],
    homework: {
      deed: `Follow one door or window through a real drawing set`,
      how: `1) Find a free drawing set online, from a public agency project or a house plan sample. 2) Choose one door or window. 3) Write down where it appears: plan, elevation, section, detail, schedule. 4) Copy its size and height from each place. 5) Note whether they agree. If you find a difference, write it the way we practiced: element, both sheets, both values.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cm102-8',
    title: `A reading routine: checking a sheet and its schedules`,
    minutes: 13,
    goals: [
      `Read any sheet in a fixed order so nothing is missed`,
      `Check a plan's tags against its schedule`,
      `Work out finish quantities from a room's size`,
    ],
    steps: [
      {
        say: `Experienced readers do not wander over a sheet. They follow the same order every time, so they never skip the note that matters.`,
        board: {
          title: `CM 102 · Lesson 8: A reading routine`,
          lines: [
            `1  Title block: which sheet, which revision`,
            `2  Scale and north arrow`,
            `3  Notes and legend: general, then keyed`,
            `4  The drawing itself, then tags and callouts`,
            `5  Cross-check: schedules, details, specs`,
          ],
        },
      },
      { say: `Start with the title block, because an old sheet makes everything after it a waste of time. Then check the scale and which way is north.` },
      {
        say: `Next, read the notes before the drawing. General notes cover the whole sheet. Keyed notes carry a number that matches a spot on the drawing.`,
        board: {
          title: `Where the notes hide`,
          lines: [
            `General notes: a block at the side of the sheet`,
            `Keyed notes: numbered, matched to symbols on the drawing`,
            `Legend: what each symbol on this sheet means`,
            `Abbreviation list: in the front of the set`,
          ],
        },
      },
      { say: `Never skip the legend. The same symbol can mean different things in different offices, and the legend is where each set says what it means.` },
      { say: `Only then do you read the drawing itself. Start at a grid bubble, find where you are, and move room by room, noting tags and callouts as you go.` },
      { say: `A finger on the sheet is a good tool: it keeps you from skipping a room or a tag. Slow and steady beats quick and wrong.` },
      {
        say: `Last comes the cross-check. Every tag should lead somewhere: a schedule row, a detail, a spec section. Every schedule row should lead back to a tag.`,
        board: {
          title: `Cross-check questions`,
          lines: [
            `Does every door tag on the plan have a schedule row?`,
            `Does every schedule row appear on a plan?`,
            `Does each type letter have a detail?`,
            `Does the finish schedule agree with the spec?`,
          ],
        },
      },
      {
        check: {
          ask: `You start reading a plan by studying the walls and doors. What did you skip that could waste your time?`,
          replies: [`The sheet's revision and date in the title block`, `The room names`, `The north arrow`, `The grid bubbles`],
          right: 0,
          why: `If the sheet is out of date, everything you read may already have changed. Check the title block first, every time.`,
        },
      },
      { say: `Now schedules in practice. A finish schedule gives each room's floor, walls, base and ceiling. With the room size, you can work out quantities.` },
      { say: `Quantity work like this is called a takeoff. In the next unit you will do one the way an estimator does. Today is just the arithmetic.` },
      {
        say: `Say a room is 14 by 12 feet, with a 9-foot ceiling, one 3-by-7 door and one 4-by-5 window. How much wall is there to paint?`,
        board: {
          title: `Wall area for paint`,
          lines: [
            `Perimeter = 2 × (14 + 12) = 52 ft`,
            `Gross wall = 52 × 9 = 468 SF`,
            `Less door 3 × 7 = 21 SF, window 4 × 5 = 20 SF`,
            `Net wall = 468 - 21 - 20 = 427 SF`,
          ],
        },
      },
      {
        solve: {
          title: `Paint area`,
          prompt: `A room is 14 ft by 12 ft with a 9 ft ceiling. It has one 3 ft by 7 ft door and one 4 ft by 5 ft window. What is the net wall area to paint, in square feet?`,
          answer: 427,
          unit: `square feet`,
          hints: [
            `Perimeter first: 2 × (14 + 12). Multiply by the 9-foot height.`,
            `Subtract the door (3 × 7) and the window (4 × 5) from 468.`,
          ],
          solution: `Perimeter 52 ft × 9 ft = 468 SF. Door 21 SF and window 20 SF come out: 468 - 41 = 427 SF.`,
          after: `427 square feet of wall. The openings matter: ignoring them would overstate it by about 10 percent.`,
        },
      },
      {
        solve: {
          title: `Floor tile with waste`,
          prompt: `The same 14 ft by 12 ft floor gets tile. The spec says order 10 percent extra for cuts and breakage. How many square feet should you order?`,
          answer: 184.8,
          unit: `square feet`,
          accept: [`185`],
          hints: [
            `The floor is 14 × 12 square feet.`,
            `168 SF plus 10 percent: multiply by 1.10.`,
          ],
          solution: `Floor = 14 × 12 = 168 SF. With waste: 168 × 1.10 = 184.8 SF, which you would round up to 185 SF.`,
          after: `Round up when you order. A box too few is worse than a box too many.`,
        },
      },
      {
        check: {
          ask: `A room is 10 ft by 10 ft. Drywall comes in 4 ft by 8 ft sheets, 32 SF each. About how many sheets cover the 100 SF ceiling, ignoring waste?`,
          replies: [`3 sheets`, `4 sheets`, `5 sheets`, `10 sheets`],
          right: 1,
          why: `100 ÷ 32 = 3.1, and you cannot buy a fraction of a sheet, so you round up to 4. In practice you would add some for waste and cuts.`,
        },
      },
      { say: `Mismatches between a plan and a schedule are common, but not every mismatch is a mistake. Learn to tell the two apart before you raise an alarm.` },
      {
        lab: {
          title: `Match tags to the schedule`,
          at: 2,
          intro: `Come to the pin-up wall. Imani pinned her plan and door schedule. Run the cross-check for me, tag by tag.`,
          steps: [
            {
              do: `Count the door tags on the plan`,
              see: `The plan shows six door tags: 101, 102, 103, 104, 105 and 106.`,
            },
            {
              do: `Count the schedule rows`,
              see: `The door schedule lists seven rows: 101 through 107.`,
            },
            {
              do: `Compare`,
              ask: `What does the mismatch mean?`,
              replies: [`Nothing; a schedule can have extras`, `Door 107 is in the schedule but has no tag on this plan`, `Door 101 is missing from the schedule`],
              right: 1,
              why: `Every schedule row should appear on a plan. Door 107 may be on another floor or may have been deleted. Check the other sheets before you decide.`,
            },
            {
              do: `Look for 107 elsewhere`,
              see: `The second floor plan, sheet A-102, shows a door tagged 107. The mismatch was only because 107 is upstairs.`,
            },
            {
              do: `Act on it`,
              ask: `What do you do before you report a mismatch?`,
              replies: [`Check the other sheets first`, `Delete the extra row`, `Order seven doors anyway`],
              right: 0,
              why: `Many mismatches are not errors. Look on the other sheets first, so you only raise the ones that are real.`,
            },
          ],
          record: `In your own words: why do you check the other floors before calling a schedule row an error?`,
          after: `Exactly. Good readers raise real problems, not false alarms.`,
        },
      },
      {
        explain: {
          ask: `In your own words: list the order in which you read a sheet, and why the order matters.`,
          look: [`title block`, `scale`, `notes`, `tags`, `schedule`],
          model: `Title block first, so I know it is current. Then scale and north, then the notes and legend, then the drawing, then the cross-check of tags against schedules and details. The order makes sure I never miss a note.`,
        },
      },
      { pause: PAUSE },
      { say: `That finishes practice. In the next unit you will do what people do on the job with these skills. First: working out quantities for an estimate.` },
    ],
    recap: [
      `Read each sheet in order: title block, scale and north, notes, drawing, then the cross-check.`,
      `Every tag should lead to a schedule row, a detail or a spec section, and every schedule row should lead back to a tag.`,
      `Net wall area is the perimeter times the height, minus the doors and windows.`,
      `Round quantities up, and add waste where the spec or the trade calls for it.`,
    ],
    words: [
      { term: `keyed note`, means: `a numbered note on a sheet that points to a spot on the drawing` },
      { term: `cross-check`, means: `comparing different parts of a set to make sure they agree` },
      { term: `finish schedule`, means: `a table giving the floor, wall, base and ceiling finish of each room` },
      { term: `net area`, means: `an area after the openings have been taken out` },
      { term: `waste factor`, means: `extra material ordered to cover cuts and breakage` },
    ],
    homework: {
      deed: `Run the reading routine on one real sheet`,
      how: `1) Find a free floor plan sheet from a real drawing set. 2) In order, write down: its sheet number and revision, its scale, whether it has a north arrow, and the first three general notes. 3) List every door tag you can find. 4) If the set has a door schedule, count its rows and compare. 5) Write one sentence about what you found.`,
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cm102-9',
    title: `Reading for quantities: a takeoff from the plans`,
    minutes: 13,
    goals: [
      `Calibrate a plan and measure from it on a screen`,
      `Turn lengths and areas into quantities with units`,
      `Record assumptions and report a takeoff in a short email`,
    ],
    steps: [
      {
        say: `Welcome to unit three. From here we do the work the way people are paid to do it. First case: you are helping a contractor price a small shop.`,
        board: {
          title: `CM 102 · Lesson 9: Reading for quantities`,
          lines: [
            `Takeoff: measuring and counting what the plans show`,
            `It is not pricing; pricing comes after`,
            `Every number has a unit, a sheet and a note`,
            `Say what you assumed`,
          ],
        },
      },
      { say: `Dana is opening a shop in leased space. The contractor wants a price, and your job is the quantities: how much of each thing the plans show.` },
      { say: `That job is called a quantity takeoff. You measure and count from the drawings. Pricing is someone else's next step, and it starts from your numbers.` },
      { say: `Most firms do takeoffs on a computer. The plans open as a PDF in a markup program, such as Bluebeam Revu, and you click along a wall to measure it.` },
      { say: `Before measuring, you calibrate. You give the program one real length, such as a written dimension, and it works out the sheet's scale.` },
      {
        say: `Every quantity has a unit, and the unit goes with the kind of work. Mixing them up is how an order comes out wrong.`,
        board: {
          title: `Units of a takeoff`,
          lines: [
            `LF linear feet: walls, base, pipe, trim`,
            `SF square feet: floors, drywall, paint, roofing`,
            `EA each: doors, windows, fixtures, outlets`,
            `CY cubic yards: concrete and fill`,
          ],
        },
      },
      {
        check: {
          ask: `You measure the length of a baseboard along the walls of a room. Which unit does the quantity use?`,
          replies: [`Square feet`, `Each`, `Cubic yards`, `Linear feet`],
          right: 3,
          why: `Base is a strip, so you count its length: linear feet. Floors and drywall are areas in square feet, and doors are counted each.`,
        },
      },
      { say: `Put the numbers in a spreadsheet, in Excel or Google Sheets. One row for each item, with columns for where it came from and what you assumed.` },
      {
        say: `The sheet column is not decoration. Weeks later, when someone asks where 20 feet came from, the row tells them in five seconds.`,
        board: {
          title: `A takeoff row (example)`,
          lines: [
            `ITEM            SHEET   QTY   UNIT  NOTE`,
            `Partition P1    A-101    20   LF    9'-0" high (assumed)`,
            `Door 102        A-601     1   EA    20-min rated`,
            `Floor, sales    A-101   560   SF    less storage rooms`,
          ],
        },
      },
      {
        solve: {
          title: `Sheets of drywall`,
          prompt: `A new partition is 20 ft long and 9 ft high. It is covered on both sides with 4 ft by 8 ft sheets. How many sheets do you need, rounding up and ignoring waste?`,
          answer: 12,
          unit: `sheets`,
          hints: [
            `Area of one side is 20 × 9. Both sides doubles it.`,
            `360 SF ÷ 32 SF per sheet = 11.25. You cannot buy a quarter of a sheet.`,
          ],
          solution: `One side 20 × 9 = 180 SF. Both sides 360 SF. Each sheet is 4 × 8 = 32 SF. 360 ÷ 32 = 11.25, rounded up to 12 sheets.`,
          after: `Twelve sheets. The estimator will add waste on top, by the firm's own rule.`,
        },
      },
      { say: `Notice that you gave the raw number and the rounded number. Keep both. The person who prices the job may use a different waste rule than yours.` },
      {
        solve: {
          title: `Flooring area`,
          prompt: `The shop is 30 ft by 20 ft. Two storage rooms, each 4 ft by 5 ft, keep their bare concrete floor. The flooring order adds 10 percent waste. How many square feet do you order?`,
          answer: 616,
          unit: `square feet`,
          hints: [
            `Start with the whole floor, 30 × 20. Take out the two storage rooms.`,
            `600 - 40 = 560 SF to cover. Then multiply by 1.10.`,
          ],
          solution: `Whole floor 600 SF. Storage rooms 2 × (4 × 5) = 40 SF. Covered floor 560 SF. With waste 560 × 1.10 = 616 SF.`,
          after: `616 square feet. Show the 560 beside it, so anyone can change the waste rule.`,
        },
      },
      {
        check: {
          ask: `The plans do not give a ceiling height for the new partition. What do you do?`,
          replies: [`Skip the partition until someone tells you`, `Assume 9 feet, write it in the takeoff and ask the architect`, `Assume 12 feet to be safe`, `Assume 9 feet and say nothing`],
          right: 1,
          why: `Carry a reasonable assumption so the work continues, label it, and ask to confirm. A silent assumption hides a risk, and a padded one makes your numbers unreliable.`,
        },
      },
      {
        say: `That is also about honesty. Never pad a quantity in secret. If you want a cushion, show it as a labeled allowance that others can see and change.`,
        board: {
          title: `Assumptions list (example)`,
          lines: [
            `1  Partition height 9'-0": assumed, plans give none`,
            `2  Flooring waste 10%: firm's usual rule`,
            `3  Storage rooms stay bare concrete`,
            `4  Raw and rounded quantities both shown`,
          ],
        },
      },
      { say: `Anyone reading your sheet should be able to change one assumption and see the whole takeoff change. That is what makes it a working tool.` },
      {
        lab: {
          title: `Take off the shop`,
          at: 2,
          intro: `Come to the pin-up wall. Imani pinned Dana's shop plan. We will calibrate it, measure the partition and count the doors, as on a screen.`,
          steps: [
            {
              do: `Choose a length to calibrate`,
              ask: `Which length is best to calibrate the plan with?`,
              replies: [`A long written dimension, 30'-0", along the wall`, `Any wall, measured by eye`, `The scale bar on a copy of unknown size`],
              right: 0,
              why: `A long written dimension is exact, and a long one makes the scale error small. Never calibrate from a bar on a copy that may have shrunk.`,
            },
            {
              do: `Trace the new partition`,
              see: `You click along the partition's line. The program reports 20'-0". The plans give no height for the partition, so you carry 9'-0" as an assumption and note it.`,
            },
            {
              do: `Count the doors`,
              see: `The plan shows doors 101, 102 and 103. The schedule on A-601 has the same three rows. Nothing is missing.`,
            },
            {
              do: `Check a quantity`,
              ask: `The partition is 20 LF and 9 ft high, covered on both sides. How many square feet of board is that?`,
              replies: [`180 SF`, `360 SF`, `29 SF`],
              right: 1,
              why: `20 × 9 = 180 SF for one side, and both sides makes 360 SF. Forgetting the second side is the commonest takeoff error.`,
            },
            {
              do: `List what you assumed`,
              see: `Your assumptions list has three lines: partition height of 9'-0" assumed because the plans give none, 10 percent flooring waste, and storage rooms left bare.`,
            },
          ],
          record: `In your own words: why does each takeoff row carry a sheet number and a note?`,
          after: `Good. A takeoff someone else can check is worth more than a fast one nobody can.`,
        },
      },
      {
        explain: {
          ask: `In your own words: write the short email you would send the estimator with your quantities and one assumption.`,
          look: [`LF`, `SF`, `sheet`, `assumed`, `confirm`],
          model: `From A-101 and A-601: partition P1 is 20 LF, which is 360 SF of board on both sides, or 12 sheets. Flooring is 560 SF, or 616 SF with 10 percent waste. Three doors. I assumed the partition is 9 feet high, so please confirm.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time the plans and the schedule disagree, you will not guess. You will ask, and there is a proper way to do that.` },
    ],
    recap: [
      `A takeoff measures and counts what the plans show, in units that fit the work: LF, SF, EA and CY. It is not pricing.`,
      `Calibrate on a long written dimension, never on a bar from a copy.`,
      `Each row needs the sheet it came from and a note. Keep the raw number beside the rounded one.`,
      `Label every assumption and ask to confirm it. Do not pad quantities in secret.`,
    ],
    words: [
      { term: `takeoff`, means: `measuring and counting the quantities of work shown on the drawings` },
      { term: `calibrate`, means: `to tell a measuring program one real length so it knows the sheet's scale` },
      { term: `linear foot`, means: `one foot of length, the unit for walls, base and pipe` },
      { term: `assumption`, means: `something you take as true because the documents do not say` },
      { term: `allowance`, means: `a labeled amount carried for something not yet defined` },
    ],
    homework: {
      deed: `Do a mini takeoff of a real floor plan`,
      how: `1) Find a free floor plan online (a house plan sample or a public project). 2) In a spreadsheet, list each room and its floor area in square feet, using a written dimension or the scale. 3) Add the wall length in linear feet of one room and the count of doors and windows. 4) Add a column for the sheet and a column for your assumptions. 5) Write the three-line email an estimator would want.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cm102-10',
    title: `The RFI: asking the design team a clear question`,
    minutes: 13,
    goals: [
      `Say what an RFI is and who sends it to whom`,
      `Name the parts of a good RFI`,
      `Write a clear RFI about a conflict in the documents`,
    ],
    steps: [
      {
        say: `Last lesson ended with a question. When the documents are unclear or in conflict, the formal way to ask is an RFI, a request for information.`,
        board: {
          title: `CM 102 · Lesson 10: The RFI`,
          lines: [
            `RFI: a written question about the documents`,
            `It goes through the contract's channel`,
            `One question, with sheets, values and a date needed`,
            `The answer becomes part of the record`,
          ],
        },
      },
      { say: `Picture the case. You work for the general contractor. A subcontractor has told you that window W2 is wrong, and you have checked: it is.` },
      { say: `Who asks whom matters. A subcontractor sends an RFI to the general contractor, who sends it to the architect. Skipping the chain causes trouble.` },
      {
        say: `Every RFI has the same parts, so the reader can find what they need. Many firms keep them on a form or in project software, such as Procore.`,
        board: {
          title: `Parts of an RFI`,
          lines: [
            `Project name, RFI number, date, from and to`,
            `Reference: sheet, detail or spec section`,
            `The question, stated plainly`,
            `Your proposed answer, if you have one`,
            `Date a response is needed, and an attached markup`,
          ],
        },
      },
      { say: `Number each RFI in order and keep a log: a spreadsheet with the number, subject, dates and answer. It is your record when memory fails.` },
      {
        check: {
          ask: `A plumbing subcontractor finds a conflict in the plans. Who should receive the subcontractor's RFI?`,
          replies: [`The building owner`, `The general contractor`, `The city inspector`, `The architect, directly`],
          right: 1,
          why: `The subcontractor's contract is with the general contractor, so the RFI goes there first. The general contractor sends it on to the architect.`,
        },
      },
      {
        say: `The same question can be asked well or badly. Compare these two, and notice what the second one does for the reader.`,
        board: {
          title: `Weak and strong, side by side`,
          lines: [
            `Weak: Window is wrong, please advise.`,
            `Strong: W2, A-601 says 3'-6" wide, A-201 says 4'-0".`,
            `Strong adds: Which is correct? We propose 4'-0".`,
            `Strong adds: Reply by June 6 to hold the order.`,
          ],
        },
      },
      { say: `A strong RFI can be answered without a meeting. That saves the architect's time, and it makes you the contractor they are glad to hear from.` },
      { say: `Not every question deserves an RFI. If the answer is on a sheet you did not read, an RFI wastes everyone's time and costs you trust.` },
      {
        say: `Check three things first. Is it truly unclear, did you look in all the documents, and do you have a proposed answer? Then it is ready.`,
        board: {
          title: `Before you send an RFI`,
          lines: [
            `Did you check every sheet and the specs?`,
            `Is it a conflict or a gap, not a preference?`,
            `Can you propose an answer?`,
            `Is the date needed realistic for a reply?`,
          ],
        },
      },
      {
        check: {
          ask: `Which is a good RFI subject?`,
          replies: [`Door 104's size, which the plan and the schedule give differently`, `Which paint color you personally like better`, `The size of door 104, which is on the schedule you did not open`, `Whether the architect can hurry`],
          right: 0,
          why: `A real conflict between two documents is what an RFI is for. The others are preferences or something you could find yourself.`,
        },
      },
      { say: `Then the date. Say when you need the answer, and why: the window order is waiting. A date with a reason gets a faster reply than please hurry.` },
      { say: `An RFI is not a change order. If the answer means more cost or time, the contract usually requires written notice within set days. Check yours.` },
      {
        code: {
          title: `Write the RFI for window W2`,
          kind: 'write',
          prompt: `Write the RFI question. Name both sheets and both sizes, propose an answer, ask a clear question and say when you need a reply. Keep it to a paragraph.`,
          starter: `W2 is wrong! Fix this asap.`,
          tests: [
            { name: `Between 50 and 130 words`, words: [50, 130] },
            { name: `Names sheet A-601`, uses: `A-601` },
            { name: `Names sheet A-201`, uses: `A-201` },
            { name: `Proposes an answer`, uses: `(propos|suggest|recommend)`, flags: `i` },
            { name: `Asks for a reply by a date`, uses: `(respond|response|reply)`, flags: `i` },
            { name: `Asks a question`, uses: `\\?` },
            { name: `No shouting or rush words`, lacks: `(!|asap|obviously)`, flags: `i` },
          ],
          hints: [
            `Start with the window and where it is: W2, north wall of Room 104. Then give the two documents and what each says.`,
            `After the two sizes, ask one question: which is correct? Then say what you propose, and the date you need the answer.`,
          ],
          solution: `RFI 007: Window W2, north wall, Room 104. The window schedule on A-601 lists W2 as 3'-6" wide by 5'-0" tall. The north elevation on A-201 shows W2 4'-0" wide, with the head at 7'-0" and the sill at 3'-0", so 4'-0" tall. Which size is correct? We propose the elevation's size, 4'-0" by 4'-0". Please respond by Friday, June 6, so the window order is not delayed.`,
          review: `A good answer names both sheets and both sizes, asks a single clear question, offers a proposed answer and gives a date for a reply, in a calm professional tone.`,
          after: `That reads like an RFI a busy architect can answer in two minutes.`,
        },
      },
      {
        lab: {
          title: `Log the RFI`,
          at: 2,
          intro: `Come to the pin-up wall. Imani keeps a log of RFIs for her thesis project. Let's see how an answer gets recorded.`,
          steps: [
            {
              do: `Read the log`,
              see: `Her log has columns: number, subject, sent, needed by, answered, answer. RFI 007 is the W2 question, sent on Monday and needed by Friday.`,
            },
            {
              do: `Read the architect's reply`,
              see: `The reply says: W2 is 4'-0" by 4'-0" as shown on A-201. The schedule will be corrected in the next revision. No change to the contract time or price.`,
            },
            {
              do: `Decide what to record`,
              ask: `What do you do with the answer?`,
              replies: [`Log it, pass it to the subcontractor and mark your sheet`, `Wait for the revised sheet before telling anyone`, `Nothing; it was a phone call`],
              right: 0,
              why: `Log the answer with its date, send it to the people who need it, and mark your copy of the sheet. Do not wait for the revision to act.`,
            },
            {
              do: `Check the lesson`,
              ask: `Why does the log keep the date answered?`,
              replies: [`To make the architect look slow`, `So the record shows when the information was known`, `Only for the filing cabinet`],
              right: 1,
              why: `If a delay or a cost question comes later, the dates show when the question was asked and when it was answered.`,
            },
          ],
          record: `In your own words: why must the answer to an RFI be written down and passed on?`,
          after: `Right. In construction, if it is not written down, it did not happen.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what makes an RFI easy for the architect to answer?`,
          look: [`sheet`, `both`, `propose`, `date`, `question`],
          model: `It names the sheets and gives both values, asks one clear question, proposes an answer and says when the reply is needed, so the architect can answer from the desk without a meeting.`,
        },
      },
      { pause: PAUSE },
      { say: `Written questions, written answers, written dates. Next: what happens when the documents themselves change.` },
    ],
    recap: [
      `An RFI is a written question about the documents. It travels through the contract's channel: sub to general contractor to architect.`,
      `A good RFI names the sheets, gives the values, asks one clear question, proposes an answer and gives a date.`,
      `Check the whole set first. An RFI should be a real conflict or gap, not something you could read for yourself.`,
      `Log every RFI and answer with dates. An RFI is not a change order, so check your contract's notice rules.`,
    ],
    words: [
      { term: `RFI`, means: `request for information: a written question about the contract documents` },
      { term: `RFI log`, means: `a running list of RFIs with their dates and answers` },
      { term: `general contractor`, means: `the firm with the main contract to build, who hires the subcontractors` },
      { term: `subcontractor`, means: `a firm that does one trade's work under the general contractor` },
      { term: `proposed answer`, means: `the solution you suggest when you ask, to speed the reply` },
      { term: `change order`, means: `a signed change to the contract's price or time` },
    ],
    homework: {
      deed: `Write one real-looking RFI from a drawing set`,
      how: `1) Open a free drawing set and find two places that give related information (a plan and a schedule, or a note and a detail). 2) If they agree, choose a gap: something the set does not say that a builder would need. 3) Write one RFI with a number, the sheet references, a plain question, your proposed answer and a needed-by date. 4) Add a row for it in a simple log. Keep it to one page.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cm102-11',
    title: `Addenda and revisions: working from the current set`,
    minutes: 12,
    goals: [
      `Tell an addendum from a later change and say who it goes to`,
      `Find a revision on a sheet by its cloud and triangle`,
      `Keep a current-sheet log and pull out-of-date sheets`,
    ],
    steps: [
      {
        say: `Drawings are never really finished. They change before the bid, and again after. Your job is to know which set is current, every day.`,
        board: {
          title: `CM 102 · Lesson 11: Addenda and revisions`,
          lines: [
            `Before the bid: addenda, sent to every bidder`,
            `After award: supplemental instructions, bulletins, change orders`,
            `On the sheet: a cloud and a numbered triangle`,
            `Keep a log of current sheets`,
          ],
        },
      },
      { say: `Case: you are with a general contractor, bidding a job. The bid is due in a week, and an email arrives titled Addendum Number 2.` },
      { say: `An addendum is a written change to the bidding documents, issued to all bidders before the bid, so everyone prices the same job.` },
      { say: `Bidders usually have to list the addenda they received on the bid form. A bid that misses one can be thrown out or can price the wrong job.` },
      {
        say: `After the contract is signed, changes come by other names. Names vary, but the pattern is the same: a written instruction, and sometimes a price.`,
        board: {
          title: `Changes after award (names vary)`,
          lines: [
            `Supplemental instruction: a clarification, no price change`,
            `Bulletin: revised drawings, asking for a price`,
            `Change order: a signed change to price or time`,
            `Never build a change before it is in writing`,
          ],
        },
      },
      {
        check: {
          ask: `It is the day before the bid. You hear that a door type is changing. Where does the official change come from?`,
          replies: [`A phone call from a friend at the architect's`, `A written addendum issued to all bidders`, `A rumor on the job site`, `The newest sheet in your email, without a note`],
          right: 1,
          why: `Only a written addendum goes to every bidder, so everyone prices the same job. A phone call or a rumor may be wrong, and it is not fair to the other bidders.`,
        },
      },
      { say: `On a sheet, changes are marked. A revision cloud is a wavy outline drawn around the changed area. Beside it sits a triangle with the revision number.` },
      {
        say: `The title block's revision list says what each number means and its date. Between the cloud and the list, you can see what changed and when.`,
        board: {
          title: `Reading a revision`,
          lines: [
            `Cloud: the area that changed`,
            `Triangle with a number: which revision`,
            `Revision list in the title block: number, date, description`,
            `Clouds from older revisions may be removed`,
          ],
        },
      },
      {
        say: `Here is a short routine for the day an addendum arrives. Do it the same way every time, and you will not miss one.`,
        board: {
          title: `When an addendum arrives`,
          lines: [
            `1  Log it: number, date, who sent it`,
            `2  List the sheets and spec sections it touches`,
            `3  Update your sheet log and pull old sheets`,
            `4  Tell the people it affects, and get a reply`,
          ],
        },
      },
      { say: `Now the careful part. The cloud shows what the designer meant to change. Designers miss things, so compare the two versions yourself when it matters.` },
      { say: `Programs like Bluebeam can overlay two versions of a sheet and show the differences in color. A quick comparison is cheap insurance.` },
      {
        solve: {
          title: `Keep the sheet log straight`,
          prompt: `Your set has 42 sheets. Addendum 2 revises 9 sheets, adds 3 new sheets and deletes 2. How many sheets are in the current set?`,
          answer: 43,
          unit: `sheets`,
          hints: [
            `Revised sheets stay in the set, so they do not change the count.`,
            `42 + 3 new - 2 deleted = ?`,
          ],
          solution: `Revised sheets replace old ones, so they add nothing. 42 + 3 new = 45, then minus 2 deleted = 43 sheets.`,
          after: `Forty-three sheets. Your log should now say 43, and name the 12 sheets that are new or revised.`,
        },
      },
      {
        check: {
          ask: `Addendum 2 revised 9 sheets and added 3. How many sheets must you print or send to the people who need them?`,
          replies: [`3`, `9`, `12`, `43`],
          right: 2,
          why: `Both the 9 revised sheets and the 3 new ones are different from what people hold: 12 in all. The other 31 are unchanged, and the 2 deleted are pulled.`,
        },
      },
      { say: `Then comes the discipline. Pull old sheets from the site and your desk, or stamp them SUPERSEDED. More than one job has been built from an old print.` },
      { say: `Tell people what changed, briefly, by sheet. A short email beats a stack of new prints that nobody compares. Ask them to reply that they got it.` },
      {
        lab: {
          title: `Compare two versions`,
          at: 2,
          intro: `Come to the pin-up wall. Imani pinned the first and second versions of her door schedule side by side. Find the changes.`,
          steps: [
            {
              do: `Find the revision cloud`,
              see: `On the second version, a cloud surrounds row 104, and a triangle beside it holds a 2. The title block lists Revision 2: door 104 rating increased.`,
            },
            {
              do: `Compare the row`,
              see: `Version one says door 104 is rated 20 minutes. Version two says 45 minutes. The size and frame are the same.`,
            },
            {
              do: `Decide who must know`,
              ask: `A longer fire rating changes what a door must be. Who needs to hear about the change?`,
              replies: [`Nobody; it is only a number`, `The door and frame supplier and the installer`, `The painter`],
              right: 1,
              why: `The rating affects the door's construction, its frame and its hardware, so the people who buy and install them must know right away.`,
            },
            {
              do: `Handle the old sheet`,
              ask: `What happens to version one?`,
              replies: [`It stays on the table as backup`, `It is stamped SUPERSEDED and pulled from the site`, `It goes to the architect`],
              right: 1,
              why: `Old sheets cause errors. Stamp them or pull them, keep one copy in the record, and make sure only the current set is in use.`,
            },
          ],
          record: `In your own words: why must an old sheet be pulled or marked when a new revision comes out?`,
          after: `Good. The newest sheet is the only one that counts.`,
        },
      },
      {
        note: {
          prompt: `Write the first two sentences of an email telling a subcontractor about Addendum 2.`,
          example: `Addendum 2 was issued today and revises 9 sheets and adds 3. The change that affects your work is on A-601: door 104 is now rated 45 minutes. Please confirm that you received it.`,
        },
      },
      { pause: PAUSE },
      { say: `Current sheets, written changes, clear notice. Next: how products get approved, and how the finished building gets recorded.` },
    ],
    recap: [
      `An addendum is a written change issued to all bidders before the bid. After award, changes come as written instructions, bulletins and change orders.`,
      `A revision shows as a cloud and a numbered triangle, and the title block's revision list gives the number, date and description.`,
      `Keep a log of current sheets. Revised and new sheets must reach the people who work from them.`,
      `Pull or stamp old sheets SUPERSEDED, and never build a change that is not in writing.`,
    ],
    words: [
      { term: `addendum`, means: `a written change to the bidding documents, sent to every bidder` },
      { term: `revision cloud`, means: `a wavy outline around an area of a sheet that has changed` },
      { term: `bulletin`, means: `a package of revised drawings or specifications issued after award` },
      { term: `superseded`, means: `replaced by a newer version and no longer to be used` },
      { term: `current set`, means: `the latest issued version of every sheet and specification` },
    ],
    homework: {
      deed: `Build a sheet log and track one change`,
      how: `1) Open a free drawing set and its index of drawings. 2) In a spreadsheet, make a sheet log: number, title, latest revision, date. Fill in ten sheets. 3) Find a sheet that shows a revision cloud or a revision list, and write what changed. 4) Write a three-sentence email that tells a trade about it and asks for a reply.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cm102-12',
    title: `Submittals and record drawings: approval to handoff`,
    minutes: 13,
    goals: [
      `Say what a submittal is and check one against the spec`,
      `Work backward from a delivery date to a submittal date`,
      `Explain what record drawings are and what is handed to the owner`,
    ],
    steps: [
      {
        say: `The specs say what is required. A submittal is how the contractor shows the architect that the product to be installed meets it.`,
        board: {
          title: `CM 102 · Lesson 12: Submittals and record drawings`,
          lines: [
            `Submittal: product data, shop drawings or samples`,
            `It goes sub, general contractor, architect, and back`,
            `Check it against the spec before it goes`,
            `At the end: record drawings and manuals to the owner`,
          ],
        },
      },
      { say: `Case: you are with the general contractor, and the hollow metal door frames need approval before the supplier can order them.` },
      { say: `The supplier sends product data: a catalog sheet of the frames to be used. Your first job is to read it against the spec, not just forward it.` },
      {
        say: `Open the spec section for the frames and look in Part 2, Products. It lists the materials, thicknesses and standards the product must meet.`,
        board: {
          title: `Checking a submittal (example)`,
          lines: [
            `Spec Part 2: frames are 16 gauge steel`,
            `Product data: frames are 18 gauge`,
            `Gauge runs backward: lower number is thicker`,
            `18 gauge is thinner than 16: does not comply`,
          ],
        },
      },
      {
        check: {
          ask: `The spec calls for 16 gauge steel. A supplier's product data lists 18 gauge. Does it meet the spec?`,
          replies: [`Yes, 18 is a bigger number`, `Yes, the gauges are about the same`, `No, 18 gauge is thinner than 16 gauge`, `It depends on the color`],
          right: 2,
          why: `Sheet steel gauge numbers run backward: the smaller the number, the thicker the steel. 18 gauge is thinner than 16, so the product does not comply.`,
        },
      },
      { say: `Reading Part 2 closely is the whole skill. Check material, thickness, finish, standards and rating, and write down any one that is unclear.` },
      { say: `Submittals travel in a chain. The sub gives it to the general contractor, who checks and stamps it, and then it goes to the architect for review.` },
      { say: `The reviewer marks it with an action. Wording varies, but common ones are no exceptions taken, make corrections noted, revise and resubmit, rejected.` },
      {
        say: `An approval does not let the contractor off the contract. The contractor is still responsible for meeting the specs, so your check comes first.`,
        board: {
          title: `Submittal review actions (wording varies)`,
          lines: [
            `No exceptions taken: go ahead`,
            `Make corrections noted: go ahead, with the changes`,
            `Revise and resubmit: do not order yet`,
            `Rejected: wrong product`,
          ],
        },
      },
      { say: `Time matters too. Products have lead times and review takes days. A late submittal holds up the job, so every one goes in a log with its dates.` },
      {
        solve: {
          title: `Work backward to a submittal date`,
          prompt: `The door frames must be on site on August 18. The supplier needs 42 days from approval to deliver. The architect takes 14 days to review. On what day of June must the submittal go out at the latest?`,
          answer: 23,
          unit: `June (day of the month)`,
          hints: [
            `August 18 minus 42 days is the day the order must be released, which is the approval date.`,
            `Aug 18 - 42 days = July 7. Now take 14 more days off July 7.`,
          ],
          solution: `August 18 minus 42 days is July 7, so approval is needed by July 7. Review takes 14 days, so the submittal goes out by June 23.`,
          after: `June 23. A real schedule adds days for a resubmittal, so you would send it sooner.`,
        },
      },
      {
        check: {
          ask: `A review comes back REVISE AND RESUBMIT. What should the supplier do?`,
          replies: [`Order anyway, to save time`, `Fix what was noted and send the submittal again`, `Wait for the architect to call`, `Ignore it, since the spec is only a guide`],
          right: 1,
          why: `Revise and resubmit means the product is not approved yet. Fix the noted problems and send it again before ordering anything.`,
        },
      },
      { say: `Now the other end. Things get built a little differently from the drawings, and the crew marks changes on a set in red. Those are redlines.` },
      {
        say: `At the end, the changes become record drawings, often called as-builts. They show what was actually built, such as where a pipe really runs in a wall.`,
        board: {
          title: `Closeout: what the owner receives`,
          lines: [
            `Record drawings: what was actually built`,
            `Operation and maintenance manuals for equipment`,
            `Warranties, with start dates`,
            `Keys, spare parts and training sign-off`,
          ],
        },
      },
      {
        code: {
          title: `Hand off the record drawings`,
          kind: 'write',
          prompt: `Write a short note to the owner that hands over the closeout documents. Mention the record drawings, the warranties and what is attached, in a few calm sentences.`,
          starter: `Here's the stuff.`,
          tests: [
            { name: `Between 40 and 110 words`, words: [40, 110] },
            { name: `Mentions the record drawings`, uses: `record (drawings|set)`, flags: `i` },
            { name: `Mentions the warranties`, uses: `warrant`, flags: `i` },
            { name: `Says what is attached`, uses: `(attach|enclos)`, flags: `i` },
            { name: `Offers a contact for questions`, uses: `(question|contact|call me|reach me)`, flags: `i` },
            { name: `No exclamation marks`, lacks: `!` },
          ],
          hints: [
            `Start with what the note is: the closeout documents for the project, handed over to the owner.`,
            `List the items: record drawings, warranties, and the maintenance manuals. Then say who to contact with questions.`,
          ],
          solution: `Dear Ms. Reyes, the closeout documents for your shop are attached. They include the record drawings, which show the project as it was actually built, the warranties with their start dates, and the maintenance manuals for the equipment. Please keep the record drawings with your lease papers, since they show where walls and wiring run. If you have any questions about the documents, you can reach me at the office at any time.`,
          review: `A good note says what is attached, names the record drawings and warranties, explains briefly why they matter and offers a contact, in a plain professional tone.`,
          after: `That is a handoff an owner will actually use.`,
        },
      },
      {
        lab: {
          title: `Mark up a record set`,
          at: 1,
          intro: `Come to the drafting tables. Otto changed his model while building it, and he marked the changes on the drawing in red. Let's look.`,
          steps: [
            {
              do: `Read the redlines`,
              see: `Otto's set has two red notes: the stair landing moved eight inches toward the window, and a closet door was changed from a hinged door to a sliding one.`,
            },
            {
              do: `Judge the first note`,
              ask: `Which record is the most useful for the stair landing note?`,
              replies: [`Moved in the field`, `Landing moved 8 inches west on the day of the pour`, `Landing moved 8 inches toward the window, now 4'-4" from the wall`],
              right: 2,
              why: `A record drawing should say how far and from what, with a dimension someone can use later. Vague notes lose their value in a year.`,
            },
            {
              do: `Think about who will use it`,
              ask: `Why do owners want record drawings?`,
              replies: [`To frame them`, `To know what is in the walls and under the floor when they repair or change the building`, `Only because the contract says so`],
              right: 1,
              why: `Years later, someone will need to cut a wall or find a shutoff valve. The record shows what really is there, not just what was planned.`,
            },
          ],
          record: `In your own words: what do record drawings show that the original drawings do not?`,
          after: `Right. The original drawings say what was planned. The record says what was built.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why check a submittal against the spec yourself before sending it to the architect?`,
          look: [`spec`, `responsible`, `gauge`, `approval`, `delay`],
          model: `The architect's approval does not let the contractor off the contract, so the contractor must make sure the product meets the spec. Catching a wrong gauge before it goes saves a rejected submittal and a delay.`,
        },
      },
      { pause: PAUSE },
      { say: `That is the job from bid to handoff. In the last unit you will do a project of your own, with these same documents, in your own home.` },
    ],
    recap: [
      `A submittal shows that a product meets the spec. Check it against Part 2 of the spec section before it goes on.`,
      `Gauge numbers run backward: a lower number is thicker steel.`,
      `Work backward from the date needed on site: delivery time, then review time, to find when the submittal must go.`,
      `Redlines in the field become record drawings, which go to the owner with warranties and manuals.`,
    ],
    words: [
      { term: `submittal`, means: `product data, shop drawings or samples sent for review to show the spec is met` },
      { term: `product data`, means: `manufacturer's catalog information about a product` },
      { term: `shop drawing`, means: `a detailed drawing of a fabricated item, made by the supplier or sub` },
      { term: `lead time`, means: `how long a product takes to arrive after it is ordered` },
      { term: `record drawings`, means: `drawings marked to show what was actually built, also called as-builts` },
      { term: `closeout`, means: `the final paperwork and handover at the end of a project` },
    ],
    homework: {
      deed: `Check a product sheet against a spec requirement`,
      how: `1) Find a free sample spec section (for example for gypsum board or a door) and read Part 2. 2) Pick one requirement, such as a thickness, a standard or a rating. 3) Find a manufacturer's free product data sheet for a similar product. 4) Write one paragraph: the requirement, what the data sheet says and whether it meets it. If it does not clearly say, write what you would ask the supplier.`,
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cm102-13',
    title: `Project, part 1: plan a measured drawing of a room`,
    minutes: 12,
    goals: [
      `Choose a room and a scale that fit on one sheet`,
      `Plan the measurements before taking any`,
      `Say what the finished sheet will hold`,
    ],
    steps: [
      {
        say: `Welcome to the last unit. For four lessons you will carry one real project from start to finish, and at the end it is yours to keep.`,
        board: {
          title: `CM 102 · Lesson 13: Plan the project`,
          lines: [
            `The project: a measured drawing of one room you know`,
            `13 plan it · 14 measure and draw it`,
            `15 check and improve it · 16 finish and show it`,
            `You do the work in your own home, with a tape and paper`,
          ],
        },
      },
      { say: `The project: measure one room and draw it as an architect records an existing space, with a plan, dimensions, a schedule and a title block.` },
      { say: `Builders do this all the time. Before a remodel, someone measures what is there and draws it. That drawing starts everything else.` },
      { say: `Take a few photos of the room too. They help you remember details later, but the tape gives the numbers, never the photos.` },
      { say: `Choose the room first. Pick a small, rectangular room with one or two doors and one or two windows. A bedroom or a study is perfect.` },
      { say: `It must be a room you are allowed to measure, so use your own, or ask first. No ladders, no climbing on furniture and no moving heavy things alone.` },
      {
        say: `Decide now what the finished sheet will hold. A plan with no title block or north arrow is a sketch. Yours will be a proper sheet.`,
        board: {
          title: `What the finished sheet holds`,
          lines: [
            `The floor plan, drawn to scale`,
            `Dimension strings that close`,
            `Door and window tags, and a small schedule`,
            `North arrow, scale bar and notes`,
            `A title block: name, date, sheet number, revision`,
          ],
        },
      },
      {
        check: {
          ask: `Which room is the best choice for this project?`,
          replies: [`Your whole house at once`, `A garage full of stored boxes you cannot move`, `A bedroom, about 12 by 14 feet, with one door and one window`, `A room you are not allowed to enter`],
          right: 2,
          why: `A small, clear, rectangular room gives you a drawing you can finish and check. Start small: a bigger project is just more of the same skills.`,
        },
      },
      { say: `Next, the scale. Your sheet is ordinary letter paper, and after the margins the drawing area is about 10 inches by 7 inches, turned sideways.` },
      {
        say: `Choose the largest standard scale that fits. A bigger scale gives more room for dimensions and makes the drawing easier to read.`,
        board: {
          title: `Choosing the scale`,
          lines: [
            `Drawing area about 10" × 7" (letter paper, sideways)`,
            `Longest wall in feet × scale = inches on the sheet`,
            `Try 1/2", then 1/4", then 1/8" = 1'-0"`,
            `Use the largest one that fits, with room for strings`,
            `4-squares-per-inch graph paper: at 1/4" a square is 1 ft`,
          ],
        },
      },
      {
        solve: {
          title: `Will it fit?`,
          prompt: `A room's longest wall is 22 ft. You try 1/4" = 1'-0". How many inches long is that wall on your sheet?`,
          answer: 5.5,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `At 1/4 inch per foot, every foot of wall is a quarter inch.`,
            `22 × 0.25 = ?`,
          ],
          solution: `22 ft × 1/4 inch per foot = 5.5 inches. That fits easily in a 10-inch drawing area, with room for dimension strings on both sides.`,
          after: `5.5 inches. At 1/2" scale it would be 11 inches, too big, so 1/4" is the right choice for that room.`,
        },
      },
      { say: `Now plan the measurements, before you take any. Make a field sketch: a rough plan, not to scale, big enough to write every dimension on it.` },
      {
        say: `Measure the way you read: in strings. Along each wall, take a chain from corner to opening to opening to corner, then the overall.`,
        board: {
          title: `Your measurement list`,
          lines: [
            `Each wall: a chain of pieces, plus the overall`,
            `Each door and window: its width, and where it sits`,
            `Wall thickness at one doorway`,
            `Both diagonals of the room, to check it is square`,
            `Write every number on the sketch as you take it`,
          ],
        },
      },
      {
        check: {
          ask: `Why do you draw a rough sketch of the room before taking measurements?`,
          replies: [`To get a place to write each number as you measure`, `Because the final drawing must be a sketch`, `To make the room look larger`, `Because measuring needs no record`],
          right: 0,
          why: `Numbers written in the wrong place or on scraps get lost or misread. A sketch gives every measurement a home, right where it belongs.`,
        },
      },
      {
        lab: {
          title: `Set up the sheet`,
          at: 1,
          intro: `Come to the drafting tables. Otto's laid out a sheet for his model house room. Let's decide how to arrange it.`,
          steps: [
            {
              do: `Look at the layout`,
              see: `Otto has put the plan in the middle of the sheet, a title block in the lower right corner, a north arrow in the upper left, and a blank strip along the right for the schedule.`,
            },
            {
              do: `Check the margins`,
              ask: `Why does Otto leave space between the plan and the sheet's edge?`,
              replies: [`For dimension strings and notes outside the walls`, `To save ink`, `So the plan looks smaller`],
              right: 0,
              why: `The dimension strings, tags and notes all sit outside the walls. Without that space they would run off the sheet or sit on top of the plan.`,
            },
            {
              do: `Choose his scale`,
              ask: `Otto's room is 14 ft long and the plan area is 10 inches wide. At 1/2" = 1'-0", how long is the wall on the sheet?`,
              replies: [`3.5 inches`, `7 inches`, `14 inches`],
              right: 1,
              why: `14 ft × 1/2 inch is 7 inches, which fits in 10 inches with room for strings. The 14-inch answer is the full-size mistake: it forgets the scale.`,
            },
          ],
          record: `In your own words: how will you arrange your sheet, and which scale will you use?`,
          after: `Good. A few minutes of planning here saves a redraw later.`,
        },
      },
      {
        note: {
          prompt: `Write your project plan in three lines: the room, the scale you will use, and the list of things you will measure.`,
          example: `Room: my bedroom, about 12 by 14 feet. Scale: 1/4" = 1'-0" on letter paper. Measure: four wall chains, door and window sizes, wall thickness, both diagonals.`,
        },
      },
      { pause: PAUSE },
      { say: `Your homework is the first real step of your project. Next time, you measure and draw.` },
    ],
    recap: [
      `Choose a small rectangular room you may measure, with one or two doors and windows. No ladders and no heavy lifting.`,
      `The finished sheet holds a plan to scale, closing dimension strings, tags and a schedule, a north arrow, a scale bar and a title block.`,
      `Choose the largest standard scale that fits the drawing area. For most rooms on letter paper, that is 1/4" = 1'-0".`,
      `Make a field sketch and write every measurement on it as you take it.`,
    ],
    words: [
      { term: `field sketch`, means: `a rough, not-to-scale drawing used to record measurements on site` },
      { term: `existing conditions`, means: `what is already built, as opposed to what is planned` },
      { term: `scale bar`, means: `a small drawn ruler on a sheet that shows a real length at the sheet's scale` },
      { term: `drawing area`, means: `the space on a sheet inside the margins and title block, where the drawing goes` },
      { term: `north arrow`, means: `a symbol on a plan that shows which way is north` },
    ],
    homework: {
      deed: `Project step 1: choose the room, scale and measurement list`,
      how: `You need paper and a pencil. 1) Choose a small rectangular room you are allowed to measure. 2) Draw a rough field sketch of it, not to scale and large enough to write on, with the doors and windows placed. 3) Write your three-line project plan: room, scale, list of measurements. 4) Mark on the sketch where each chain of measurements will run. Keep this page: it is part 1 of your project.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cm102-14',
    title: `Project, part 2: measure the room and draw the plan`,
    minutes: 13,
    goals: [
      `Measure a room carefully and record every number on the sketch`,
      `Check that a room is square using its diagonals`,
      `Draw walls, doors and windows to scale`,
    ],
    steps: [
      {
        say: `Today is the doing lesson. You measure the room you chose, then you draw it. The care you take now decides how good the drawing is.`,
        board: {
          title: `CM 102 · Lesson 14: Measure and draw`,
          lines: [
            `Measure: chains first, then the overall`,
            `Check: both diagonals`,
            `Draw: walls first, then openings, then numbers`,
            `Heavy lines for walls, light lines for the rest`,
          ],
        },
      },
      { say: `Work around the room in one direction, so you do not skip a wall. Hook the tape end on a corner and let a helper hold it, or pin it with your foot.` },
      { say: `Read the tape to the nearest eighth of an inch, and write the number down right away. A number you remember is a number you will get wrong.` },
      { say: `Measure each wall in a chain, corner to opening to opening to corner, along the wall at about waist height. Then measure the overall in one go.` },
      { say: `Measure the openings too: the width of each door and window, and where it sits along the wall. Also measure the wall's thickness at a doorway.` },
      { say: `A good habit is to measure everything twice. If the second reading differs, measure a third time and keep the one you trust. Note the doubt.` },
      {
        say: `Then check that the room is square. If the walls are straight and the corners right, the two diagonals are equal.`,
        board: {
          title: `Squareness by diagonals`,
          lines: [
            `Measure corner to opposite corner, both ways`,
            `Equal diagonals, with opposite walls equal, mean a rectangle`,
            `A rectangle's diagonal: √(length² + width²)`,
            `12 × 16 room: √(144 + 256) = 20 ft`,
            `Unequal? Draw the real shape, not a perfect box`,
          ],
        },
      },
      {
        solve: {
          title: `The expected diagonal`,
          prompt: `A room measures 12 ft by 16 ft. If it is perfectly square-cornered, how long should each diagonal be, in feet?`,
          answer: 20,
          unit: `feet`,
          hints: [
            `The diagonal is the long side of a right triangle with sides 12 and 16.`,
            `12 × 12 = 144, 16 × 16 = 256. Add them and take the square root.`,
          ],
          solution: `Diagonal = √(12² + 16²) = √(144 + 256) = √400 = 20 ft. It is a 3-4-5 triangle scaled up by four.`,
          after: `Twenty feet. If yours measures a few inches different, the room is a little out of square, and that is normal in old houses.`,
        },
      },
      {
        check: {
          ask: `A room measures 12 by 16 feet. The diagonals are 20'-0" and 20'-5". What does that tell you?`,
          replies: [`The room is perfectly square`, `The room is a little out of square, so you should draw its real shape`, `The tape is broken`, `The diagonals do not matter`],
          right: 1,
          why: `Equal diagonals mean square corners. A difference of five inches means the room is out of square or a measurement is off, so check every side again and draw what you found.`,
        },
      },
      { say: `Bring your numbers with you to the drawing board. You never need to go back and measure again if the sketch is complete.` },
      { say: `Now draw. Use graph paper with four squares to the inch, so that at 1/4" scale each square is one foot. Draw lightly in pencil first.` },
      {
        say: `Walls first. An interior wall is about 4-1/2 inches thick. Draw each as two parallel lines, then darken them: walls are the heaviest lines.`,
        board: {
          title: `Drawing order`,
          lines: [
            `1  Wall outlines, light, with a pencil and straightedge`,
            `2  Openings: break the wall, add the door arc, window lines`,
            `3  Dimension strings outside, then tags and notes`,
            `4  Darken walls; keep dimensions and tags light`,
          ],
        },
      },
      {
        say: `Line weight tells the reader what matters. Use three weights and keep them the same all over the sheet.`,
        board: {
          title: `Three line weights`,
          lines: [
            `Heavy: walls, the lines the plan cuts through`,
            `Medium: door arcs, window lines, fixtures`,
            `Light: dimension lines, grid, notes, tags`,
            `Never let a dimension line look like a wall`,
          ],
        },
      },
      { say: `For each door, leave a gap in the wall the width of the door, and draw its swing as an arc, so the reader sees which way it opens.` },
      {
        solve: {
          title: `A door at scale`,
          prompt: `A door is 2 ft 8 in wide. You draw at 1/4" = 1'-0". How many inches wide is the opening on the sheet? Give a decimal.`,
          answer: 0.667,
          tolerance: 0.01,
          unit: `inches`,
          hints: [
            `2 ft 8 in is 32 inches, or 2.667 feet.`,
            `At 1/4 inch per foot, multiply 2.667 × 0.25.`,
          ],
          solution: `2 ft 8 in = 2.667 ft. 2.667 × 1/4 inch = 0.667 inch, which is about 2/3 inch or 21/32. On graph paper that is a bit more than two and a half squares.`,
          after: `About two thirds of an inch. Small openings are small on the sheet: that is why dimensions go in numbers.`,
        },
      },
      {
        check: {
          ask: `On your drawing, what does the arc drawn at a door show?`,
          replies: [`The door's color`, `The size of the lock`, `Which way the door swings and about how wide it is`, `That the door is rated for fire`],
          right: 2,
          why: `The arc is the path of the open door. It shows the swing direction, and the clear space the door needs when it opens.`,
        },
      },
      {
        lab: {
          title: `Draw one corner at scale`,
          at: 1,
          intro: `Come to the drafting tables. Otto will show you one corner of a room drawn properly, step by step, so you can copy the method.`,
          steps: [
            {
              do: `Draw the corner`,
              see: `Otto draws two walls meeting at a corner as double lines about 1/8 inch apart, with a straightedge, then darkens them. The corner closes cleanly.`,
            },
            {
              do: `Cut in a window`,
              ask: `A window is 4'-0" wide at 1/4" scale. How wide is the break in the wall on the sheet?`,
              replies: [`4 inches`, `1 inch`, `1/4 inch`],
              right: 1,
              why: `4 ft × 1/4 inch is 1 inch. The 4-inch answer forgets the scale, and 1/4 inch is only one foot.`,
            },
            {
              do: `Add the dimension`,
              see: `Otto draws a thin line outside the wall with small ticks at each end, and writes 4'-0" above it, centered, readable from the bottom of the sheet.`,
            },
            {
              do: `Check against the field`,
              ask: `Before inking, what do you compare the drawing with?`,
              replies: [`Your field sketch's numbers`, `A friend's opinion`, `Nothing; it looks right`],
              right: 0,
              why: `Your field sketch holds the true measurements. Compare each line you draw with its number before you ink it.`,
            },
          ],
          record: `In your own words: in what order will you draw your room, and why?`,
          after: `Good. Light first, dark last, and check against your numbers as you go.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how will you know your measurements are good before you start drawing?`,
          look: [`twice`, `chain`, `overall`, `diagonal`, `close`],
          model: `I measure every piece twice, add the chain and compare it with the overall, and check both diagonals. If the numbers agree, I trust them. If not, I measure again before I draw.`,
        },
      },
      { pause: PAUSE },
      { say: `Your homework is the measuring and the first draft of the plan. Next time, we check your work like a reviewer would.` },
    ],
    recap: [
      `Measure in chains and then the overall, reading to the nearest eighth, writing each number down at once, and measuring twice.`,
      `Both diagonals of a square-cornered room are equal. Unequal diagonals mean you draw the real shape.`,
      `Draw lightly first: walls as double lines, then openings with door arcs, then dimensions, and darken walls last.`,
      `At 1/4" = 1'-0", each foot is a quarter inch, and four-squares-per-inch graph paper makes each square a foot.`,
    ],
    words: [
      { term: `diagonal`, means: `the straight line from one corner of a room to the opposite corner` },
      { term: `square`, means: `having true right-angle corners` },
      { term: `door swing`, means: `the arc on a plan that shows how a door opens` },
      { term: `line weight`, means: `how thick or thin a line is drawn, used to show what matters most` },
      { term: `chain`, means: `a run of measurements taken one after another along a wall` },
    ],
    homework: {
      deed: `Project step 2: measure the room and draw the first plan`,
      how: `You need a tape measure, graph paper (four squares to the inch is ideal), a pencil and a straightedge. 1) Measure the room as in your plan: chains, overalls, openings, wall thickness and both diagonals. Write everything on your field sketch. 2) Draw the plan at your scale, lightly: walls, door arcs, windows. 3) Add dimension strings outside. Do not ink it yet: you will check it next. Take only the time you need; a first draft is enough.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cm102-15',
    title: `Project, part 3: check, correct and improve the drawing`,
    minutes: 13,
    goals: [
      `Check that every dimension string closes and fix the drawing`,
      `Have the sheet read cold by another person and learn from it`,
      `Record a correction with a revision mark`,
    ],
    steps: [
      {
        say: `A first draft is never done. Today you check yours the way a reviewer would, find what is wrong, and fix it. This is where the quality comes from.`,
        board: {
          title: `CM 102 · Lesson 15: Check and improve`,
          lines: [
            `Close every string: parts must equal the overall`,
            `Compare the drawing with the field sketch`,
            `Have someone else read the sheet cold`,
            `Mark each correction with a revision`,
          ],
        },
      },
      { say: `Start with the strings, because you know how. Add each chain in inches and compare it with the overall you measured. Do it for all four walls.` },
      {
        solve: {
          title: `Close one wall`,
          prompt: `One wall's chain reads 3'-2", 2'-8", 4'-10" and 3'-6". The overall you measured is 14'-4". By how many inches do they differ?`,
          answer: 2,
          unit: `inches`,
          hints: [
            `Turn each piece into inches: 38, 32, 58 and 42.`,
            `Add them to get 170, and compare with 14'-4" = 172 inches.`,
          ],
          solution: `3'-2" = 38", 2'-8" = 32", 4'-10" = 58", 3'-6" = 42". Total 170" = 14'-2". The overall 14'-4" = 172". They differ by 2 inches.`,
          after: `Two inches. Now find out why, instead of splitting the difference.`,
        },
      },
      { say: `When a string does not close, find the cause. Re-measure. Look for a misread tape, a wall thickness left out, or a jog you did not see.` },
      {
        say: `A little difference is normal in a real room: walls bow, tapes sag. Decide what difference you accept, and say so in a note on the sheet.`,
        board: {
          title: `When a string does not close`,
          lines: [
            `Re-measure the chain and the overall`,
            `Look for: misread tape, a missing jog, wall thickness`,
            `Under about 1/2": note that dimensions are approximate`,
            `More than that: find the mistake before you ink`,
            `Never stretch one piece quietly to make it add up`,
          ],
        },
      },
      {
        check: {
          ask: `A chain adds up to 14'-2" and the overall you measured is 14'-4". Which is the best response?`,
          replies: [`Add two inches to the biggest piece`, `Ignore it`, `Re-measure to find the cause and record the number you trust`, `Cut the overall by two inches`],
          right: 2,
          why: `Stretching a piece hides the error and makes the drawing less true. Re-measure first, then record what you trust, with a note if a small difference stays.`,
        },
      },
      { say: `Fix the serious things first: anything that could make someone buy or build the wrong thing. Looks come after accuracy.` },
      { say: `Now compare the drawing with the room. Place a piece of paper edge on your plan and mark a wall length. Does it match the tape at the same scale?` },
      {
        solve: {
          title: `A scale bar`,
          prompt: `You want a scale bar for 10 feet on your sheet, drawn at 1/4" = 1'-0". How many inches long is the bar?`,
          answer: 2.5,
          tolerance: 0.05,
          unit: `inches`,
          hints: [
            `Each foot is a quarter inch.`,
            `10 × 0.25 = ?`,
          ],
          solution: `10 ft × 1/4 inch per foot = 2.5 inches. Drawn on the sheet, a scale bar shrinks and stretches with the print, so a reader can check a copy.`,
          after: `Two and a half inches. This is the bar that tells a reader whether the copy has changed size.`,
        },
      },
      { say: `Also stand in the doorway and look. Does the room you see match the plan on the page, wall for wall and window for window?` },
      {
        say: `Here is a reviewer's checklist for the whole sheet. Run down it once and tick what passes.`,
        board: {
          title: `Reviewer's checklist`,
          lines: [
            `Title block complete, with date and revision`,
            `Scale stated, and a scale bar drawn`,
            `North arrow present`,
            `Strings close; tags match the schedule`,
            `Lettering readable from the bottom or right edge`,
          ],
        },
      },
      { say: `Then ask someone else to read it. Pick a person who has never seen the drawing, and watch without helping. Their confusion is your best information.` },
      {
        say: `Give them three tasks and time each. Where is the door, how wide is it, and which way is north? If they hesitate, the drawing needs work.`,
        board: {
          title: `A cold read: three questions`,
          lines: [
            `Which way is north?`,
            `How wide is the door, and which way does it swing?`,
            `How long is the longest wall?`,
            `Time them. More than 30 seconds each means fix it.`,
            `Write down what they could not find`,
          ],
        },
      },
      {
        check: {
          ask: `You hand your drawing to a friend for a cold read. What should you do while they read?`,
          replies: [`Explain each line so they understand`, `Say nothing and watch where they hesitate`, `Leave the room`, `Tell them the answers`],
          right: 1,
          why: `If you explain, you hide the drawing's problems. A reader who cannot find the door without help shows you exactly what to fix.`,
        },
      },
      { say: `When you change something, record it. On a real set, a change gets a revision cloud and a triangle with a number, and a line in the revision list.` },
      {
        lab: {
          title: `A critique at the pin-up wall`,
          at: 2,
          intro: `Come to the pin-up wall. Imani's critique is at four, and a classmate has written comments on her plan. Let's sort them.`,
          steps: [
            {
              do: `Read the comments`,
              see: `Three notes are pinned to her plan: no north arrow, the bottom string is 2 inches off, and the font on the tags is hard to read.`,
            },
            {
              do: `Rank them`,
              ask: `Which comment should she fix first?`,
              replies: [`The tag font`, `The string that does not close`, `The color of the paper`],
              right: 1,
              why: `A dimension that does not close could mean a wrong building. Looks and lettering matter, but accuracy comes first.`,
            },
            {
              do: `Fix and record`,
              see: `Imani re-measures, finds a missing 2-inch jog at a column, and corrects the string. She draws a cloud, a triangle with a 1, and writes Revision 1 in the title block.`,
            },
            {
              do: `Think about the lesson`,
              ask: `Why does she record the change instead of erasing it quietly?`,
              replies: [`So the history shows what changed and why`, `To make the sheet look busy`, `It is a school rule only`],
              right: 0,
              why: `A record of changes lets a reader know the sheet was checked, and what was different before. It is how professionals keep trust in a drawing.`,
            },
          ],
          record: `In your own words: what did you find when you checked your own drawing?`,
          after: `Good. Every professional drawing has been through exactly this.`,
        },
      },
      {
        note: {
          prompt: `List the three biggest problems you expect to find when you check your drawing, and how you will fix each.`,
          example: `1) A string not closing, so re-measure. 2) A door swing drawn the wrong way, so check it in the room. 3) Tags that are hard to read, so letter them larger.`,
        },
      },
      { pause: PAUSE },
      { say: `Homework is to check and improve your drawing in real life. Next time, we finish it and learn how to show it.` },
    ],
    recap: [
      `Close every string in inches. If one does not, re-measure and find the cause. Never stretch a piece quietly.`,
      `Small differences are normal. Decide what you accept and say so in a note, and draw a scale bar so a copy can be checked.`,
      `Have someone read it cold. Do not explain: watch where they hesitate, and fix what they could not find.`,
      `Record each correction with a revision cloud, a numbered triangle and a line in the revision list.`,
    ],
    words: [
      { term: `cold read`, means: `having a person who has not seen a document read it without help` },
      { term: `revision list`, means: `the list in a title block of each change, its number, date and description` },
      { term: `tolerance`, means: `how much difference you accept between two numbers` },
      { term: `critique`, means: `a careful review of work, with comments to improve it` },
      { term: `check set`, means: `a copy of the drawings used to check them against the real thing` },
    ],
    homework: {
      deed: `Project step 3: check your drawing and improve it`,
      how: `1) Add every chain on your drawing in inches and compare with the overalls. Write the differences. 2) Re-measure any string that is off, and correct the drawing. 3) Ask one person to read the sheet cold and answer: which way is north, how wide is the door, how long is the longest wall. Write down where they hesitated. 4) Make the fixes and write them in a short revision list: number, date, what changed.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cm102-16',
    title: `Project, part 4: finish the sheet and show your work`,
    minutes: 13,
    goals: [
      `Add a schedule, notes and a title block to finish the sheet`,
      `Save and present the sheet so others can read it`,
      `Describe the project honestly on a résumé or in an interview`,
    ],
    steps: [
      {
        say: `This is the finishing lesson. Your plan is measured and checked. Now you make it a complete sheet, and learn how to show it to people who matter.`,
        board: {
          title: `CM 102 · Lesson 16: Finish and show`,
          lines: [
            `Add: schedule, notes, title block, scale bar`,
            `Save: a clean copy, as a PDF`,
            `Show: tell it as a short story`,
            `Name it honestly on a résumé`,
          ],
        },
      },
      { say: `Start with the schedule. Give each door and window a tag on the plan, and a row in a small table on the sheet, as the professionals do.` },
      {
        say: `Keep the schedule small: the tag, the size, and a note. Add the sill height for windows, which comes from your measurements.`,
        board: {
          title: `Your schedules (example)`,
          lines: [
            `DOORS     MARK  WIDTH × HEIGHT   NOTE`,
            `          101   2'-8" × 6'-8"    hinged, swings in`,
            `WINDOWS   MARK  WIDTH × HEIGHT   SILL A.F.F.`,
            `          W1    3'-0" × 3'-4"    3'-4"`,
          ],
        },
      },
      {
        solve: {
          title: `Find a sill height`,
          prompt: `A window's head, the top, is 6 ft 8 in above the floor, and the window is 3 ft 4 in tall. How high is the sill above the floor, in inches?`,
          answer: 40,
          unit: `inches`,
          hints: [
            `Turn both into inches: 6'-8" is 80 inches, 3'-4" is 40 inches.`,
            `Sill = head - height = 80 - 40.`,
          ],
          solution: `Head 6'-8" = 80". Height 3'-4" = 40". Sill = 80 - 40 = 40", which is 3'-4" above the floor.`,
          after: `Forty inches, the same as the height here. Your own window will give its own numbers.`,
        },
      },
      { say: `Next, the notes. A few general notes protect you and the reader. Say that the drawing is field-measured and that dimensions should be verified.` },
      {
        say: `Honest notes are part of the craft. A drawing that claims more accuracy than you measured is worse than one that says what it is.`,
        board: {
          title: `Notes to put on your sheet`,
          lines: [
            `1  EXISTING CONDITIONS, FIELD MEASURED`,
            `2  DIMENSIONS TO FACE OF FINISH. VERIFY IN FIELD.`,
            `3  AREA OF ROOM: width × length, in square feet`,
            `4  Date measured, and who measured it`,
          ],
        },
      },
      {
        check: {
          ask: `Why does your sheet say FIELD MEASURED, VERIFY IN FIELD?`,
          replies: [`To make the drawing look official`, `It is a required legal phrase everywhere`, `To avoid doing the measuring again`, `To say honestly how the numbers were found and that anyone building from it should check`],
          right: 3,
          why: `It tells the truth about the source of the numbers and warns that a contractor must check before building from them. Honest limits make a drawing more trustworthy.`,
        },
      },
      { say: `Do not copy a spec from the internet and call it yours. Describe what is actually in your room, and say unknown where you do not know.` },
      { say: `A short specification paragraph is a nice touch. Describe one finish in the room, such as the wall paint, in the three-part form from our spec lesson.` },
      { say: `For example: Part 1, what it is; Part 2, the product and color; Part 3, how it was applied. If you do not know them all, say unknown. Do not invent.` },
      { say: `The title block comes last: your name, the room, the sheet number, the date, the scale and the revision list from last lesson. Now it is a real sheet.` },
      {
        say: `To keep and share it, make a PDF. A phone scanning app does it in a minute. Check that the scale bar and the text are readable.`,
        board: {
          title: `Saving and showing`,
          lines: [
            `Scan flat, in good light, with no shadows`,
            `Name the file: Lastname_RoomPlan_A-101.pdf`,
            `Keep the pencil original and the PDF copy`,
            `Check the scale bar on the print to see if it shrank`,
          ],
        },
      },
      {
        check: {
          ask: `Which file name is best for your scanned sheet?`,
          replies: [`final_FINAL2.pdf`, `Lastname_RoomPlan_A-101.pdf`, `doc.pdf`, `IMG_4471.pdf`],
          right: 1,
          why: `A name with who, what and the sheet number can be found and understood a year from now. The others tell you nothing when you open the folder later.`,
        },
      },
      { say: `For a portfolio, keep a folder: the PDF, a photo of the room, and your short story in a few sentences. That is all an employer needs to see.` },
      {
        code: {
          title: `Say what you did`,
          kind: 'write',
          prompt: `Write two or three sentences for a résumé or portfolio that describe your project honestly. Mention the scale, what you measured and what the sheet contains.`,
          starter: `I drew a room.`,
          tests: [
            { name: `Between 25 and 80 words`, words: [25, 80] },
            { name: `Mentions the scale`, uses: `scale`, flags: `i` },
            { name: `Says what was measured`, uses: `(measured|dimension)`, flags: `i` },
            { name: `Mentions a schedule`, uses: `schedule`, flags: `i` },
            { name: `No inflated claims`, lacks: `(expert|master|perfect|professional architect)`, flags: `i` },
          ],
          hints: [
            `Start with a verb that says what you did: measured, drew, checked.`,
            `Name the scale, what the sheet holds (dimensions, schedule, title block) and one thing you checked or corrected.`,
          ],
          solution: `Measured a 12-by-14-foot room by hand and drew its floor plan at 1/4-inch scale on one sheet, with dimension strings that close, a door and window schedule and a title block. Checked every dimension twice, and recorded one correction on the revision list.`,
          review: `A good answer is specific and honest: it says what was measured, the scale, what the sheet contains and one thing that was checked, with no inflated claims.`,
          after: `That is a line an employer can believe, and one you can back up with the sheet itself.`,
        },
      },
      {
        lab: {
          title: `Present it at the pin-up wall`,
          at: 2,
          intro: `Come to the pin-up wall. Imani is about to present her plan. Watch how she tells it in under a minute, and then do the same.`,
          steps: [
            {
              do: `Hear her opening`,
              see: `Imani says: This is a measured plan of my studio, at a quarter inch to the foot. I wanted a clean record of what was there before I drew changes.`,
            },
            {
              do: `Judge her next line`,
              ask: `Which is the best next thing for her to say?`,
              replies: [`The hard part was closing every dimension string; I found a two-inch error`, `I am not sure if this is any good`, `Please do not look too closely`],
              right: 0,
              why: `A specific challenge and what she did about it shows skill and honesty. Apologies tell the listener nothing, and hiding the work invites doubt.`,
            },
            {
              do: `Plan your own`,
              ask: `If an interviewer asks about your project, which structure works best?`,
              replies: [`What, how, one problem you solved, what next`, `Start with the weather`, `Only the grade you got`],
              right: 0,
              why: `Say what you made, how you made it, one real problem you solved and what you would do next. It takes about a minute and shows how you think.`,
            },
          ],
          record: `In your own words: say your project to a listener in four sentences: what, how, a problem you solved, and what next.`,
          after: `Good. Practice it out loud once, and it will be easy when it counts.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what would you learn next, to build on what this class gave you?`,
          look: [`materials`, `estimating`, `scheduling`, `safety`, `drawing`],
          model: `Construction Materials and Methods, to learn how the things on the drawings are built, then Estimating to price from quantities, and Scheduling and Safety. I could also learn a free drawing program to draw plans on a computer.`,
        },
      },
      { pause: PAUSE },
      { say: `You can find a sheet, read a view, follow a symbol, look up a spec, write an RFI and measure and draw a room. That is a real foundation. Well done.` },
    ],
    recap: [
      `A finished sheet has the plan, dimension strings, door and window schedules, notes, a scale bar and a title block.`,
      `Say honestly how the numbers were found: field measured, verify in field. Do not invent what you do not know.`,
      `Save a clean PDF and keep the original. Check on the copy that the scale bar still reads true.`,
      `On a résumé or in an interview, be specific and honest: what you made, the scale, what you checked, and one problem you solved.`,
    ],
    words: [
      { term: `portfolio`, means: `a collection of your work that you show to others` },
      { term: `general notes`, means: `notes on a sheet that apply to the whole drawing` },
      { term: `sill height`, means: `how high the bottom of a window is above the floor` },
      { term: `PDF`, means: `a file type that keeps a document looking the same on every device` },
      { term: `verify in field`, means: `a note telling the builder to check the real measurements on site` },
    ],
    homework: {
      deed: `Project step 4: finish your sheet and show it to one person`,
      how: `1) Add the door and window schedules, the general notes, the scale bar, the north arrow and the title block to your plan, and ink the walls. 2) Scan or photograph it flat into a PDF and name it clearly. 3) Write your two-sentence résumé line about it, honest and specific. 4) Show it to one person in a minute, using what, how, a problem you solved and what next, and write down one thing they asked. Keep the sheet: it is yours.`,
    },
  },
];

export const EXAM = [
  {
    ask: `You need the electrical panel schedule for a project. A sheet in the set is numbered E-601. What is the best guess about it?`,
    replies: [`An electrical plan of the first floor`, `Electrical schedules or diagrams`, `An elevation of the exterior`, `Electrical details of a connection`],
    right: 1,
    why: `E is electrical and the 6 series is schedules and diagrams. Plans are 1, elevations 2, sections 3 and details 5.`,
  },
  {
    ask: `On a plan at 1/4" = 1'-0", a corridor measures 9 inches long on the sheet. How long is it in reality?`,
    replies: [`9 feet`, `18 feet`, `36 feet`, `72 feet`],
    right: 2,
    why: `Each quarter inch is one foot, so 9 inches holds 36 of them: 36 feet. If you picked 72 you used the 1/8-inch scale.`,
  },
  {
    ask: `What does a floor plan show?`,
    replies: [`A vertical slice through the building`, `A face of the building, seen straight on`, `A table of doors`, `A horizontal cut, seen from above`],
    right: 3,
    why: `A plan is a horizontal cut, usually about four feet above the floor, seen from above. A vertical cut is a section, and a face is an elevation.`,
  },
  {
    ask: `A wall scales to 12'-6" on the drawing, but the written dimension on the sheet says 12'-0". Which do you build to?`,
    replies: [`The written dimension`, `Whichever is larger`, `The scaled measurement`, `The average`],
    right: 0,
    why: `Written dimensions beat scaled measurements. Copies change size, so you never build from a measured line.`,
  },
  {
    ask: `A section cut line on a plan has arrowheads pointing north. What do they mean?`,
    replies: [`You are looking north at the cut face`, `The cut runs north to south`, `North is up on the sheet`, `The section is at 1/4 scale`],
    right: 0,
    why: `The arrowheads point in the direction of view. They say you are looking north from the cut.`,
  },
  {
    ask: `A callout bubble on a plan reads 4 over A-503. What is it telling you?`,
    replies: [`Sheet 4, detail 503`, `Detail 4 is on sheet A-503`, `Four doors are on A-503`, `The scale is 4:503`],
    right: 1,
    why: `The top of a callout is the detail's number and the bottom is the sheet it's drawn on: detail 4 on sheet A-503.`,
  },
  {
    ask: `A note reads CMU WALL, TYP. U.N.O. Which is the best reading?`,
    replies: [`Walls like this are concrete masonry, except where noted otherwise`, `The wall is not in the contract`, `Verify the wall in the field`, `Use the same wall at a different scale`],
    right: 0,
    why: `TYP. means typical, and U.N.O. means unless noted otherwise. CMU is concrete masonry unit, or block.`,
  },
  {
    ask: `The plan shows a door tagged 112. Where do you look to learn its size, fire rating and frame?`,
    replies: [`The title block`, `The north arrow`, `Division 01 of the specs`, `Row 112 of the door schedule`],
    right: 3,
    why: `The tag on the plan matches a row in the door schedule, which lists the door's size, type, frame and rating.`,
  },
  {
    ask: `In a project manual, which division holds the requirements for hollow metal doors and frames?`,
    replies: [`03 Concrete`, `05 Metals`, `07 Thermal and moisture`, `08 Openings`],
    right: 3,
    why: `Doors and frames are Division 08, Openings, even when they are made of steel. Division 05 covers structural and miscellaneous metal.`,
  },
  {
    ask: `A bidder finds a drawing note and a spec section that require different thicknesses of the same wall board. What should the bidder do?`,
    replies: [`Pick the cheaper one`, `Pick the thicker one and say nothing`, `Ask the architect in writing before the bid`, `Wait until construction to find out`],
    right: 2,
    why: `Ask in writing before bidding, so every bidder gets the same answer in an addendum. Guessing either way risks a loss or rework.`,
  },
  {
    ask: `A plan note says DIMENSIONS TO FACE OF STUD. A room is 12'-0" wall to wall, and 1/2" drywall goes on both walls. How wide is the finished room?`,
    replies: [`12'-0"`, `11'-11"`, `11'-10"`, `12'-1"`],
    right: 1,
    why: `Drywall adds 1/2" on each side, 1" in all, so the room finishes at 144" - 1" = 143", which is 11'-11". The finished room is narrower than the number on the plan.`,
  },
  {
    ask: `The floor-to-floor height is 8'-0". Using a 7-inch maximum riser, what is the fewest number of risers the stair can have?`,
    replies: [`12`, `13`, `15`, `14`],
    right: 3,
    why: `8'-0" is 96 inches, and 96 ÷ 7 is 13.7. Round up, never down, to 14 risers, so each riser is under 7 inches.`,
  },
  {
    ask: `A stair has 10 risers and 11-inch treads. What is its total run?`,
    replies: [`99 inches`, `110 inches`, `88 inches`, `121 inches`],
    right: 0,
    why: `There is one tread fewer than risers, so 9 treads. 9 × 11" = 99", or 8'-3". Using 10 treads gives the common wrong answer of 110.`,
  },
  {
    ask: `The first floor is at 100'-0" and the second floor at 110'-6". The ceiling below is 8'-6" high. How deep is the zone between that ceiling and the floor above?`,
    replies: [`1'-0"`, `1'-6"`, `2'-0"`, `2'-6"`],
    right: 2,
    why: `Floor to floor is 110'-6" - 100'-0" = 10'-6". Minus the 8'-6" ceiling height leaves 2'-0", the room for framing, ducts and lights.`,
  },
  {
    ask: `A new partition is 15 ft long and 9 ft high, covered on both sides with 4 ft by 8 ft sheets. How many sheets are needed, rounding up and ignoring waste?`,
    replies: [`5 sheets`, `9 sheets`, `8 sheets`, `17 sheets`],
    right: 1,
    why: `One side is 15 × 9 = 135 SF, so both sides are 270 SF. 270 ÷ 32 SF per sheet is 8.4, and you round up to 9. Five sheets covers only one side.`,
  },
  {
    ask: `Which of these belongs in a good RFI?`,
    replies: [`A complaint that the architect is slow`, `The words please advise and nothing else`, `A bill for the extra work`, `The sheets, both values, a proposed answer and the date a reply is needed`],
    right: 3,
    why: `A good RFI lets the reader answer quickly: it names the sheets and values, proposes an answer and gives a date. The other choices are complaints, not information.`,
  },
  {
    ask: `A set has 60 sheets. An addendum revises 5, adds 2 and deletes 4. How many sheets are in the current set?`,
    replies: [`55`, `57`, `58`, `63`],
    right: 2,
    why: `Revised sheets replace old ones and change nothing in the count. 60 + 2 new - 4 deleted = 58 sheets.`,
  },
  {
    ask: `A spec calls for 14 gauge steel frames, and the product data shows 16 gauge. What is the right conclusion?`,
    replies: [`The product is thinner than the spec requires`, `The product is thicker than required, so it is better`, `Gauge numbers do not matter`, `They are the same steel`],
    right: 0,
    why: `Steel gauge numbers run backward: a larger number is thinner. 16 gauge is thinner than 14, so the product does not meet the spec.`,
  },
  {
    ask: `You measure a room that should be 10 ft by 24 ft. The two diagonals come out at 26'-0" and 26'-6". What does that tell you?`,
    replies: [`The room is perfectly square`, `The room is not a true rectangle, so re-measure all four sides and draw its real shape`, `The tape measure is too long`, `Nothing; diagonals never matter`],
    right: 1,
    why: `Equal diagonals mean square corners. Unequal diagonals mean something is off, in the room or in the measuring. Check again and draw what you find.`,
  },
  {
    ask: `The pieces of a wall chain add up to 14'-2", but the overall you measured is 14'-4". What do you do?`,
    replies: [`Add 2 inches to the longest piece`, `Throw away the overall`, `Re-measure to find the cause and record the number you trust`, `Leave it and hope no one notices`],
    right: 2,
    why: `Stretching a piece quietly hides an error. Re-measure the chain and the overall, find the cause, and record what you trust, with a note if a small difference remains.`,
  },
];
