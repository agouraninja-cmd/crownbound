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
];
