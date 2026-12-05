// ST 201 — Sterile Technique & Infection Control. Professor Tadeusz Kowalczuk, the Operating Room
// (the Teaching Infirmary, Heartsease). Germs, sterility and sterilization; scrubbing, gowning and
// gloving; setting up the sterile field; breaks in sterility and how to fix them. Its stations:
// 0 the demonstration table (indicators, gowning, the break drill with Rosalind), 1 the instrument
// tray (opening and building a field), 2 the scrub sink (the surgical scrub). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'st201-1',
    title: 'Germs, sterility and sterilization',
    minutes: 13,
    goals: [
      'Tell cleaning, disinfecting and sterilizing apart, and say which an item needs',
      'Explain how steam sterilization works and why instruments are cleaned first',
      'Read the indicators that show a load was sterilized',
    ],
    steps: [
      {
        say: "Come in, and keep quiet by the door. I'm Professor Kowalczuk. In this room, one thing matters more than any instrument: no germs go in the patient.",
        board: {
          title: 'ST 201 · Lesson 1: Germs and sterility',
          lines: [
            'Germs: what we are keeping out',
            'Clean, disinfected, sterile: three different things',
            'How steam sterilizes',
            'How we know a load worked',
          ],
        },
      },
      { say: "In the 1840s Ignaz Semmelweis, a doctor in Vienna, made doctors wash their hands in a chlorine solution. Deaths in his maternity ward dropped sharply." },
      { say: 'Some twenty years later Joseph Lister used carbolic acid on wounds and instruments. Deaths from surgical infection fell, and surgery grew far safer.' },
      {
        say: 'The germs that matter here are bacteria, viruses and fungi. Some bacteria also make the toughest form of all, and it is our test: the spore.',
        board: {
          title: 'What we keep out',
          lines: [
            'Bacteria: living cells; some cause wound infection',
            'Viruses: need a living cell to multiply',
            'Fungi: yeasts and molds',
            'Spores: a dormant, armored form some bacteria make',
          ],
        },
      },
      { say: 'Spores survive boiling, drying and many disinfectants. A method that kills spores can be trusted to kill the rest, so spores are our test.' },
      { say: 'Most surgical infections come from the patient\'s own skin germs, such as Staphylococcus. Our job is to stop any germ from reaching the wound.' },
      {
        say: 'Three words people mix up. Cleaning removes dirt. Disinfecting kills most germs. Sterilizing kills all of them, spores included.',
        board: {
          title: 'Three levels',
          lines: [
            'Cleaning: removes soil and many germs, kills none for sure',
            'Disinfection: kills most germs, not all spores',
            'Sterilization: no living microbes left, spores included',
            'There is no "almost sterile": it is or it is not',
          ],
        },
      },
      { say: 'Which level an item needs depends on where it goes. A classification named for Dr. Spaulding sorts every item into three groups.' },
      {
        say: 'Critical items enter sterile tissue or blood: they must be sterilized. Semicritical items touch mucous membranes: high-level disinfection at least.',
      },
      {
        say: 'Noncritical items touch only intact skin, like a blood pressure cuff: cleaning and a low-level disinfectant are enough.',
      },
      {
        check: {
          ask: 'A tech must prepare four items. Which one MUST be sterilized before use?',
          replies: ['A blood pressure cuff', 'A scalpel that will cut tissue', 'An overbed table', 'A stethoscope'],
          right: 1,
          why: 'A scalpel enters tissue, so it is a critical item. The cuff, table and stethoscope touch only intact skin or nothing, so cleaning and disinfecting is enough.',
        },
      },
      {
        say: 'So how does an instrument get from used to sterile? It follows one road, in order, and skipping any stop breaks the whole thing.',
        board: {
          title: 'The road of an instrument',
          lines: [
            '1. Pre-clean at the point of use: wipe, keep moist',
            '2. Decontaminate: wash, ultrasonic bath, washer',
            '3. Inspect and assemble the set',
            '4. Wrap or pouch it; add an indicator',
            '5. Sterilize, then store dry and covered',
          ],
        },
      },
      { say: 'Why wash first? Dried blood and tissue shelter the germs on an item, its bioburden. Steam cannot kill what it cannot touch.' },
      { say: 'Steam sterilization, in an autoclave, works by moist heat. Hot steam at the right pressure damages the proteins germs need to live.' },
      {
        say: 'Two things must be true: steam reaches every surface, and it stays hot long enough. Air pockets block steam, so hinged tools go in open.',
        board: {
          title: 'Steam sterilizing: common cycles',
          lines: [
            'Gravity displacement: 250°F (121°C), about 30 min, wrapped',
            'Prevacuum: 270°F (132°C), about 4 min, wrapped',
            'Prevacuum pulls the air out first; steam gets in faster',
            'Always follow the maker\'s written instructions',
          ],
        },
      },
      {
        check: {
          ask: 'A hinged clamp goes into the autoclave with its ratchet locked shut. What is the problem?',
          replies: ['Nothing, locking it keeps it safe', 'Steam may not reach the surfaces inside the joint', 'It will rust faster', 'The tape will not change color'],
          right: 1,
          why: 'Steam has to touch every surface. A locked ratchet and a closed box joint can trap air and leave the inside of the joint unsterilized. Hinged tools go in open.',
        },
      },
      { say: 'Not everything can take steam. Heat-sensitive items, like some scopes, go through a low-temperature method: hydrogen peroxide gas or ethylene oxide.' },
      {
        lab: {
          title: 'Reading a sterilized load',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind just unloaded the autoclave. Before anything is used, we read what the load tells us.',
          steps: [
            {
              do: 'Look at the tape on the wrapped tray',
              see: 'Stripes on the tape have turned from pale to dark. That shows the pack went through steam heat. It does not show the inside got hot enough for long enough.',
            },
            {
              do: 'Open the pack and read the indicator inside',
              ask: 'The strip inside the pack shows its full color change. What does that tell you?',
              replies: ['Steam conditions were met where the strip sat', 'Every spore in the load is dead', 'The tray stays sterile for ten years'],
              right: 0,
              why: 'An internal chemical indicator shows the conditions were met where it sat. Proof about spores comes from a biological test. How long a pack stays sterile depends on its wrap and handling.',
            },
            {
              do: 'Check the biological indicator vial',
              see: 'A vial of Geobacillus spores rode in this load. After incubating, the fluid is still purple: nothing grew. In many brands, yellow means spores lived and the load failed.',
            },
            {
              do: 'Inspect the wrap on the second tray',
              ask: 'The second tray has a torn corner on its wrap. What do you do?',
              replies: ['Tape over the tear and use it', 'Use it, because the tape changed color', 'Treat it as not sterile and send it back to be reprocessed'],
              right: 2,
              why: 'A torn wrap is a breach. The tray cannot be called sterile no matter what the indicators say. It goes back through the whole road.',
            },
          ],
          record: 'In your own words: what does each indicator prove, and what can none of them prove alone?',
          after: 'Good. Chemical indicators say conditions were met. The biological test is the real proof.',
        },
      },
      {
        say: 'Killing is a matter of numbers. The time to kill 90% of a spore population at a set temperature is called its D-value.',
        board: {
          title: 'The D-value',
          lines: [
            'Each D minutes kills 90%: 1,000,000 → 100,000 → 10,000...',
            'One D = one "log" reduction (a factor of ten)',
            'Example: D = 2 min. 3 logs takes 3 × 2 = 6 min',
            '1,000 spores → 1 survivor is 3 logs',
          ],
        },
      },
      {
        solve: {
          title: 'How long to kill the spores',
          prompt: 'A load carries 1,000,000 spores. At this temperature their D-value is 1.5 minutes. How many minutes of exposure bring the count down to 1 survivor?',
          answer: 9,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Count the logs: 1,000,000 is 10 to the sixth. Down to 1 is 6 factors of ten.',
            'Six D-values, each 1.5 minutes. 6 × 1.5 = ?',
          ],
          solution: '1,000,000 → 1 is a drop of 10⁶, which is 6 logs. Each log takes one D-value, 1.5 min. 6 × 1.5 = 9 minutes.',
          after: 'Real cycles run far longer than that. A wide safety margin is built in: the chance of one live spore must be one in a million or less.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why dirty instruments must be washed before they go in the autoclave.',
          look: ['bioburden', 'steam', 'reach', 'shield', 'blood'],
          model: 'Blood and tissue left on an instrument shield germs. Steam has to touch every surface to kill, so soil blocks the steam. You wash first so the steam can reach everything.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: clean it, steam it long enough, and prove it with indicators. Then keep it safe until the moment it is opened.' },
    ],
    recap: [
      'Cleaning removes soil, disinfecting kills most germs, sterilizing kills all, spores included.',
      'Critical items, which enter tissue or blood, must be sterile. Semicritical need at least high-level disinfection.',
      'Wash first: soil shields germs. Then steam at the right heat and time, with air removed and every surface exposed.',
      'Chemical indicators show conditions; biological indicators are the proof. A torn wrap means not sterile.',
    ],
    words: [
      { term: 'sterile', means: 'free of all living microbes, including spores' },
      { term: 'spore', means: 'a dormant, very tough form made by some bacteria' },
      { term: 'bioburden', means: 'the number of living germs on an item before it is sterilized' },
      { term: 'autoclave', means: 'a machine that sterilizes with pressurized steam' },
      { term: 'biological indicator', means: 'a vial of live spores run with a load to prove sterilization' },
      { term: 'chemical indicator', means: 'a strip or tape that changes color when sterilizing conditions are met' },
      { term: 'D-value', means: 'the time at one temperature to kill 90% of a germ population' },
    ],
    homework: {
      deed: 'Write the road of an instrument from memory, then check it',
      how: "On paper, list the five stops an instrument takes from use to storage, and add one sentence on why each matters. Then check yourself against today's board. Next, find a pouch or sterile package at home or a pharmacy (a sterile gauze pad or a bandage) and find its sterile symbol (STERILE R for radiation, STERILE EO for ethylene oxide) and its expiry date.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'st201-2',
    title: 'Scrubbing, gowning and gloving',
    minutes: 14,
    goals: [
      'Prepare for a surgical scrub and perform it hands up, fingertips to elbows',
      'Gown and glove, and say which parts of a gown are sterile',
      'Keep your sterile hands and gown where they belong',
    ],
    steps: [
      {
        say: "Today your body becomes part of the sterile field. That takes three steps in a fixed order: scrub, gown, glove.",
        board: {
          title: 'ST 201 · Lesson 2: Scrub, gown, glove',
          lines: [
            'Before the sink: attire and skin',
            'The surgical scrub',
            'Drying, gowning, closed gloving',
            'What is sterile on you, and what is not',
          ],
        },
      },
      { say: 'You cannot sterilize skin. Skin has germs on it and in it, and sweat brings more up under your gloves for hours.' },
      { say: 'So the scrub has two goals: remove dirt and the germs that just landed, and bring down the skin\'s own germs to a low level that stays low.' },
      {
        say: 'Before you ever reach the sink, you check yourself. Clean scrubs, hair and beard fully covered, a mask over nose and mouth, and eye protection.',
        board: {
          title: 'Before the sink',
          lines: [
            'Hair and beard fully covered; mask over nose and mouth',
            'Eye protection or face shield',
            'No rings, watches or bracelets',
            'Short natural nails, no artificial nails or chipped polish',
            'Cuts, rashes or sores: tell your instructor first',
          ],
        },
      },
      { say: 'Artificial nails and chipped polish hold germs that scrubbing cannot reach. Rings do the same. They all come off or stay off.' },
      {
        say: 'There are two kinds of scrub. One is soap and water with an antiseptic, timed. The other is a hand wash first, then an alcohol-based rub.',
        board: {
          title: 'The scrub',
          lines: [
            'Use the product\'s timed or counted method as labeled',
            'Start with the knee or foot control for water',
            'Clean under each nail; four sides of every finger',
            'Hand, then forearm, up to two inches above the elbow',
            'Hands stay UP: fingertips higher than elbows',
          ],
        },
      },
      { say: 'The old ten-minute brush scrub is no longer the standard. Follow the label of the product your hospital uses, exactly, for exactly as long as it says.' },
      { say: 'Why hands up? Water runs downhill. Held up, it carries germs from your fingertips down toward your elbows, away from the cleanest part.' },
      {
        lab: {
          title: 'The surgical scrub',
          at: 2,
          intro: 'Come over to the scrub sink. Masks and goggles on first. We will walk through a scrub, in order. No shortcuts here.',
          steps: [
            {
              do: 'Start the water with the knee control',
              see: 'Warm water flows from the tap. Your hands stay clear of the faucet and the sink. You touch only the knee bar, which is not clean and never needs to be.',
            },
            {
              do: 'Clean under the nails, then wet your arms',
              see: 'A plastic pick clears each nail under running water. You hold your hands up and let water run from fingertips toward elbows.',
            },
            {
              do: 'Scrub fingers, hand, forearm',
              ask: 'Where does your scrub begin, and in which direction does it move?',
              replies: ['Elbows first, then down to the fingertips', 'Fingertips first, then up the arm toward the elbow', 'The palms first, then the wrists only'],
              right: 1,
              why: 'You start where you want to be cleanest, at the fingertips, and move toward the less clean elbow. Going back down would drag germs onto clean fingers.',
            },
            {
              do: 'Rinse with hands up',
              see: 'Water streams off your elbows into the sink. Your fingertips are the highest point. You do not shake your hands or let them drop.',
            },
            {
              do: 'Turn off the water without using a hand',
              ask: 'You finish the rinse and your wet hand brushes the metal faucet. What now?',
              replies: ['Dry quickly and carry on', 'Start the scrub over', 'Wipe the hand on your scrubs'],
              right: 1,
              why: 'A hand that touched the faucet is no longer clean. You scrub again from the beginning. Honest repeats are normal; hidden shortcuts hurt patients.',
            },
          ],
          record: 'In your own words: why do your hands stay up, and why do you move from fingers toward the elbow?',
          after: 'Hands up, fingers first. Walk to the room the same way: hands in front, above the waist, away from your body.',
        },
      },
      {
        say: 'Now the towel. It is sterile and folded in the gown pack. You dry one hand from fingertips to elbow, in a rotating motion, without going back.',
        board: {
          title: 'Drying and gowning',
          lines: [
            'Dry fingers → elbow; other arm with the other end',
            'Lift the gown by the inside of the neckline only',
            'Step back from the table; let the gown fall open',
            'Slide arms in; hands stay inside the cuffs',
            'The circulating nurse ties the neck and back',
          ],
        },
      },
      {
        say: 'Look at what is sterile. The gown\'s front from the chest to the table height, and the sleeves down from two inches above the elbow. That is all.',
        board: {
          title: 'Sterile on a gown',
          lines: [
            'Sterile: front, chest to table level',
            'Sterile: sleeves, from two inches above the elbow to the cuff',
            'NOT sterile: neckline, shoulders, underarms, back',
            'NOT sterile: anything below table level',
          ],
        },
      },
      {
        check: {
          ask: 'You finish the scrub and rinse. Which is the right order for what comes next?',
          replies: ['Glove, then gown, then dry your hands', 'Dry your hands, gown, then glove', 'Gown, dry your hands, then glove', 'Dry your hands, glove, then gown'],
          right: 1,
          why: 'Dry first with the sterile towel, then the gown, then gloves. Gloves go on last because the closed method needs the gown\'s cuffs to cover your hands.',
        },
      },
      { say: 'Gloves go on after the gown, using the closed method. Your hands never leave the cuffs until the glove is over them.' },
      { say: 'For closed gloving, lay the glove palm to palm on your sleeved hand, fingers toward the elbow. Through the sleeve, stretch its cuff over your hand.' },
      { say: 'Then work your fingers in. Once gloved, you close a wraparound gown: hand its tie card to the circulator, turn, and take back the tie.' },
      {
        check: {
          ask: 'You are gowned and gloved at the table. Which hand position keeps you sterile?',
          replies: ['Hands folded under your armpits', 'Hands hanging at your sides', 'Hands in front, above the waist and below the shoulders', 'Hands resting on your hips'],
          right: 2,
          why: 'Armpits are not sterile, and below the waist your hands are out of sight and below the field. Keep hands in front of you, above the waist and below the shoulders, where you can see them.',
        },
      },
      {
        lab: {
          title: 'Gown and glove',
          at: 0,
          intro: 'Come over to the demonstration table. A gown pack and a pair of gloves are ready, opened by Rosalind. Let\'s gown and glove.',
          steps: [
            {
              do: 'Dry your hands and arms with the towel',
              see: 'You lift the towel, step back and let it fall open, clear of your scrubs. One end dries one arm, fingers to elbow; the other end dries the other. It goes in the linen hamper.',
            },
            {
              do: 'Lift the gown out and step back',
              see: 'You hold it by the inside of the neckline only, step well away from the table, and let it unfold. The outside never touches you.',
            },
            {
              do: 'Put your arms in, hands inside the cuffs',
              ask: 'Your hands are in the sleeves, cuffs at your wrists. Why do they stay inside?',
              replies: ['The sleeve is sterile, your bare hand is not', 'The gown is too big', 'It is more comfortable that way'],
              right: 0,
              why: 'Your bare fingers are not sterile. The outside of the sleeve is. With your hands inside the sleeves, no bare skin touches anything sterile until the glove covers it.',
            },
            {
              do: 'Glove with the closed method',
              see: 'Through the sleeve, you lay the first glove palm to palm, fingers toward your elbow, and stretch its cuff over the gown cuff. Same for the second. Bare skin never touches a glove.',
            },
            {
              do: 'Have Rosalind tie the back',
              ask: 'Rosalind ties the gown. Why is she the one who does it?',
              replies: ['It is her turn to help', 'The back and ties are not sterile; she is not sterile either', 'Sterile people may not tie anything'],
              right: 1,
              why: 'The back of a gown is outside the sterile area. A nonsterile person handles it so you never reach behind yourself and contaminate a glove.',
            },
          ],
          record: 'In your own words: write the order of scrub, towel, gown, glove and what you hold at each step.',
          after: 'That order never changes. Gown before gloves, so your bare hands stay inside the sleeves until the gloves go on.',
        },
      },
      {
        note: {
          prompt: 'Write the three areas that are sterile on you when you are gowned and gloved, and three that are not.',
          example: 'Sterile: front of gown, sleeves, gloves. Not sterile: back, neckline, underarms.',
        },
      },
      { pause: PAUSE },
      { say: 'One last point: once you are sterile you stay inside your own space. Stand still, turn only to face the field, and ask for what you need.' },
    ],
    recap: [
      'Attire first: hair covered, mask, no jewelry, short natural nails. Skin cannot be sterilized, only cleaned.',
      'Scrub from fingertips toward the elbow, hands up, following the product\'s timed or counted label.',
      'Order: scrub, dry, gown, glove. The closed method keeps bare hands inside the cuffs.',
      'Sterile on a gown: the front from chest to table level and the sleeves. Back, neckline, underarms and below the table are not.',
    ],
    words: [
      { term: 'surgical scrub', means: 'the timed cleaning of hands and forearms before surgery' },
      { term: 'antiseptic', means: 'a germ-killing product safe to use on skin' },
      { term: 'closed gloving', means: 'putting on gloves with hands kept inside the gown cuffs' },
      { term: 'circulating nurse', means: 'the team member who is not sterile and fetches supplies' },
      { term: 'scrubbed', means: 'being sterile: gowned and gloved and working at the field' },
      { term: 'sterile area of a gown', means: 'the front from chest to table height, and the sleeves to two inches above the elbow' },
    ],
    homework: {
      deed: 'Time and practice a proper hand wash at home',
      how: "Wash your hands the way you will scrub, minus the antiseptic: take off rings and watch, wet to the elbow with hands up, then clean every finger, thumbs, palms and under the nails. Time it (aim for at least 20 seconds). Rinse hands-up and dry with a clean towel. Do it three times and write down the one step you kept forgetting.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'st201-3',
    title: 'Setting up the sterile field',
    minutes: 13,
    goals: [
      'Check a package and open it without touching what is inside',
      'Build and protect a sterile field and say which parts of it count',
      'Add items to the field, and liquids, without contaminating it',
    ],
    steps: [
      {
        say: "This is where it comes together. A sterile field is the area around the incision where every item is sterile. You build it, and then you guard it.",
        board: {
          title: 'ST 201 · Lesson 3: The sterile field',
          lines: [
            'Check before you open',
            'Open the packs the right way',
            'Which parts of the field count',
            'Protect it: the rules for the whole case',
          ],
        },
      },
      { say: 'Every package is checked before it is opened, and looked at again as it opens. The check is a habit, done every time, for every pack.' },
      {
        say: 'Check four things: the wrap is dry and unbroken, the indicator has changed, the label is still in date, and the seal is intact.',
        board: {
          title: 'Check the package',
          lines: [
            'Wrap: dry, no holes, tears, or marks of water',
            'Indicator: changed as it should',
            'Label: the right item, and not past any expiry date',
            'Seal: intact; rigid containers\' locks and filters in place',
          ],
        },
      },
      { say: 'A wet pack is not sterile. Moisture can pull germs through the wrap, and once wet, it stays contaminated even after it dries.' },
      {
        check: {
          ask: 'A wrapped tray looks perfect, but one corner of the wrap is damp. What do you do?',
          replies: ['Open it and let the damp spot dry', 'Use it only for the first part of the case', 'Treat it as not sterile and get another', 'Cover the damp corner with a towel'],
          right: 2,
          why: 'Moisture can carry germs through the wrap, so a damp pack is contaminated. Drying does not undo that. Get a new one.',
        },
      },
      { say: 'Sterile items are best opened as close to the time of use as possible. A field that sits uncovered and unwatched collects germs from the air.' },
      {
        say: 'The circulating nurse opens the outer wrap, since she is not sterile. She opens it so she never reaches over what is inside.',
        board: {
          title: 'Opening a wrapped pack',
          lines: [
            'Open the FAR flap first, away from you',
            'Then the two side flaps',
            'Then the NEAR flap, toward you, last',
            'Hold flaps back so they never touch the contents',
          ],
        },
      },
      { say: 'The reason is simple: you never reach over a sterile surface. Far side first means your arm is never above the inside of the pack.' },
      { say: 'Peel pouches work the same idea. The nurse peels the pouch back and presents the item without touching it, and you take it from her.' },
      {
        say: 'On a draped table, only the top counts. The drape\'s upper surface is sterile, but the edge and anything hanging below the table are not.',
        board: {
          title: 'What counts as sterile',
          lines: [
            'Table top: sterile, above the table edge',
            'The edge and the part that hangs below: not sterile',
            'About a one-inch border of a wrap: not sterile',
            'Out of sight or below the waist: not sterile',
          ],
        },
      },
      {
        check: {
          ask: 'An instrument you hold slips off the table and the tip dips below the table edge before you catch it. What is it?',
          replies: ['Still sterile, because you caught it', 'Contaminated: anything below the table edge is out of the field', 'Sterile if you wipe it on your gown'],
          right: 1,
          why: 'The space below the table edge is not part of the sterile field. An item that goes there is contaminated, even for a second. Replace it.',
        },
      },
      { say: 'Sterile to sterile, always. A sterile person touches sterile things. A nonsterile person touches nothing on the field and stays a foot or more away.' },
      { say: 'Liquids need care. The basin sits at the edge of the field, and the circulator pours slowly and low, never reaching over it, so nothing splashes.' },
      { say: 'Why? A wet drape wicks germs through it from underneath. That is called strike-through, and a soaked area is no longer sterile.' },
      {
        lab: {
          title: 'Opening and building a field',
          at: 1,
          intro: 'Come over to the instrument tray. Rosalind will open the packs. You are scrubbed and gowned, and the table drape is already on.',
          steps: [
            {
              do: 'Inspect the wrapped tray before it opens',
              see: 'The wrap is dry. The indicator tape has changed color. The label shows a valid date. Rosalind turns the tray in her hands and finds no tears.',
            },
            {
              do: 'Watch Rosalind open the wrap',
              ask: 'Which flap does she open first, and why?',
              replies: ['The near flap, because it is easiest', 'The far flap, so she never reaches over the contents', 'A side flap, because they are shorter'],
              right: 1,
              why: 'Far flap first keeps her arm from crossing over sterile contents. The near flap comes last, toward her, so her arm never passes over what is inside.',
            },
            {
              do: 'Take the instruments from the tray',
              see: 'You open the inner wrap yourself, then lift the instrument tray straight up and onto the back table. Your gloves stay clear of the wrap\'s one-inch border and its edges.',
            },
            {
              do: 'Arrange the Mayo stand and back table',
              see: 'The most used instruments sit on the Mayo stand, a small tray over the patient, in order of use. The back table holds the rest, set out the same way every time so you can find them fast.',
            },
            {
              do: 'Let Rosalind pour saline into the basin',
              ask: 'A few drops of saline splash across the table drape. What now?',
              replies: ['Cover it with a sterile towel and carry on', 'Wipe it with your gloved hand', 'Treat that area as contaminated and follow your hospital\'s policy'],
              right: 2,
              why: 'A wet drape can wick germs through it, and a towel only soaks it up. That area is contaminated. Most hospitals require a new drape or a waterproof cover; follow your facility\'s policy.',
            },
          ],
          record: 'In your own words: list the order of checks and actions between picking up a pack and having it on the table.',
          after: 'Slow, steady, and always sterile to sterile. A good field looks calm, and it takes patience.',
        },
      },
      {
        say: 'Now the whole case. Once you have a field, three habits protect it: keep it in sight, keep it dry, keep everyone and everything else away.',
        board: {
          title: 'Protecting the field',
          lines: [
            'Face the field; never turn your back on it',
            'Never leave it uncovered and unwatched',
            'Keep doors closed; fewer people, less air movement',
            'Keep moisture, loose hair and stray items away',
            'Anyone may speak up the moment something looks wrong',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why you open the far flap of a wrapped pack first and the near flap last.',
          look: ['reach', 'over', 'sterile', 'contents', 'arm'],
          model: 'If you opened the near flap first, you would have to reach across the contents to open the far one, and your arm could touch or drip on sterile items. Far side first keeps your arm off the contents.',
        },
      },
      { pause: PAUSE },
      { say: 'A good scrub tech watches the field the whole case. Nobody should have to tell you a drape has slipped.' },
    ],
    recap: [
      'Check every package: dry wrap, changed indicator, valid label, intact seal. A wet pack is not sterile.',
      'Open a wrapped pack far flap first and near flap last, so no one reaches over the contents.',
      'Only the top of the draped table counts. Edges, anything below the table, and a one-inch border are not sterile.',
      'Protect the field: keep it in sight, dry and away from nonsterile hands, air and traffic.',
    ],
    words: [
      { term: 'sterile field', means: 'the area around the incision where every item is sterile' },
      { term: 'strike-through', means: 'moisture wicking through a drape or wrap, carrying germs with it' },
      { term: 'Mayo stand', means: 'a small movable tray over the patient holding the instruments in use' },
      { term: 'back table', means: 'the larger sterile table that holds the rest of the setup' },
      { term: 'peel pack', means: 'a pouch whose sides are pulled apart to present the item inside' },
      { term: 'sterile to sterile', means: 'the rule that only sterile things touch sterile things' },
    ],
    homework: {
      deed: 'Set a "clean field" at home and open three packages in order',
      how: "Wipe a table, wash your hands, and lay out a clean towel. Take three things that come in sealed packaging (a bandage, gauze, a pouched tool). For each: check the package, say which flap or edge you open first and why, and open it without touching the inside. Write what was hardest to keep untouched.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'st201-4',
    title: 'Breaks in sterility and how to fix them',
    minutes: 13,
    goals: [
      'Recognize the common breaks in sterile technique',
      'Apply the rule: if in doubt, treat it as not sterile',
      'Say the break out loud and fix it the right way',
    ],
    steps: [
      {
        say: "Everyone breaks sterility sometime. The mark of a good technologist is that the patient never pays for it. That depends on what you do next.",
        board: {
          title: 'ST 201 · Lesson 4: Breaks and fixes',
          lines: [
            'The rule: if in doubt, it is not sterile',
            'The common breaks',
            'Fixing each one',
            'Saying it out loud',
          ],
        },
      },
      { say: 'Here is the rule. If you are not sure it is still sterile, it is not. You never need proof that something is contaminated.' },
      { say: 'Replacing a sterile glove costs thirty seconds. A wound infection can cost a patient a second operation, weeks in a hospital, or worse.' },
      {
        say: 'Most breaks fall into a short list. Learn the list, and you will see them coming before they happen.',
        board: {
          title: 'Common breaks',
          lines: [
            'A sterile item touches a nonsterile one',
            'Anything falls below the waist or table edge',
            'A drape, gown or wrap gets wet through',
            'A glove, gown or drape is torn or punctured',
            'A nonsterile person reaches over the field',
          ],
        },
      },
      { say: 'Moving around can break sterility too. Two sterile people pass front to front or back to back, never front to back.' },
      { say: 'Talking and traffic matter too. Every door opening, extra person and long chat sends more air, skin and droplets toward the field.' },
      {
        say: 'Now the fixes. The principle is the same: take away what is contaminated, find out what it touched, and replace those too.',
        board: {
          title: 'The fixes',
          lines: [
            'Glove punctured or touched: change it now',
            'Gown wet or touched at the front: change gown and gloves',
            'Contaminated item: remove it, and anything it touched',
            'Wet drape area: replace or cover by facility policy',
            'Unsure: treat as contaminated',
          ],
        },
      },
      {
        check: {
          ask: 'You brush your gloved hand against the nonsterile side rail of the operating table. What do you do?',
          replies: ['Keep going, since it was only a second', 'Wipe the glove on the drape', 'Say so and change the glove', 'Wait and see if anyone noticed'],
          right: 2,
          why: 'You touched a nonsterile surface, so the glove is contaminated. You say so and change it. Hoping nobody noticed is the one choice that can harm the patient.',
        },
      },
      { say: 'A puncture in a glove may also mean exposure to blood. After you change the glove, check your skin and report any injury under the exposure plan.' },
      { say: 'Many surgical teams wear two pairs of gloves. When the outer glove tears, the inner one usually still protects you, and you change the outer at once.' },
      { say: 'Say it out loud: "I touched the table rail. I need a new glove." No one is scolded for reporting a break. The silent one is the danger.' },
      {
        lab: {
          title: 'The break drill',
          at: 0,
          intro: 'Come over to the demonstration table. Rosalind will walk through five situations with you. For each one, decide the break and the fix.',
          steps: [
            {
              do: 'Rosalind: a retractor falls to the floor',
              ask: 'A retractor from the back table lands on the floor. What happens to it?',
              replies: ['Rinse it and put it back', 'It is contaminated; Rosalind opens a replacement', 'It stays sterile because it was on the sterile table'],
              right: 1,
              why: 'The floor is not sterile. A fallen instrument is contaminated no matter how short the fall. A replacement is opened, and the old one goes for reprocessing.',
            },
            {
              do: 'Rosalind: a surgeon\'s glove has a pinhole',
              ask: 'The outer glove shows a small hole. What is the fix?',
              replies: ['Ignore it, since it is small', 'Change that glove at once, and report any injury', 'Put a bandage over it'],
              right: 1,
              why: 'Any hole in a glove is a break in both directions: germs in, blood through. The glove is changed at once, and a skin injury is reported under the exposure plan.',
            },
            {
              do: 'Rosalind: a basin overflows onto the back table',
              ask: 'Saline soaks the drape under three instruments. What do you do?',
              replies: ['Move the instruments onto the Mayo stand and carry on', 'Treat the soaked area and the items on it as contaminated, then follow policy', 'Dry the drape with a sterile towel and leave it'],
              right: 1,
              why: 'Moisture carries germs up through a drape from below. The wet area and what sat on it are contaminated. The fix is new drape and instruments, by your facility\'s policy.',
            },
            {
              do: 'Rosalind: your sleeve touched your mask',
              ask: 'You turned your head and your sleeve brushed your mask. What is the break?',
              replies: ['None, a mask is clean', 'The sleeve touched a nonsterile surface, so the gown must be changed', 'Only your face is contaminated'],
              right: 1,
              why: 'A mask is not sterile. Touching it contaminates the sleeve. The gown and gloves are changed with the circulator\'s help (some hospitals allow a sterile sleeve over it).',
            },
            {
              do: 'Rosalind: a nonsterile visitor leans over the field',
              ask: 'A nonsterile visitor leans across the back table. Who acts?',
              replies: ['Nobody; they were not touching it', 'Anyone on the team may speak up; the field is checked and fixed', 'Only the surgeon may speak'],
              right: 1,
              why: 'Leaning over the field can shed skin and droplets onto it, even without a touch. Anyone on the team may call it, the visitor moves back, and the field is checked or replaced.',
            },
          ],
          record: 'In your own words: write the one question you will ask yourself every time you are unsure.',
          after: 'Good judgment, and good habits. When in doubt, throw it out, and say it aloud.',
        },
      },
      {
        say: 'Sterile technique is one part of a plan. Antibiotics are timed, usually within an hour before incision. Hair is removed only if needed, and clipped.',
        board: {
          title: 'Preventing surgical infection',
          lines: [
            'Antibiotic timed before incision, as ordered',
            'Skin prep with an antiseptic that dries fully',
            'Clip hair if needed; do not shave',
            'Sterile technique from scrub to closure',
            'Few people, doors shut, patient kept warm',
          ],
        },
      },
      { say: 'Notice that you control some of these and not others. You control your own hands, your gown and your field. Do those perfectly.' },
      {
        check: {
          ask: 'During closure, the circulator notices a small tear in the drape near the edge of the field. What should happen?',
          replies: ['Nothing, since the wound is almost closed', 'Say it aloud and fix it by the facility\'s policy', 'Cover it with tape from the nonsterile shelf'],
          right: 1,
          why: 'A tear lets germs reach the patient even in the last minutes. It is spoken aloud and fixed the way your facility requires. Nothing is "almost done".',
        },
      },
      {
        note: {
          prompt: 'Write the three breaks you think you are most likely to make as a new technologist, and the habit that would stop each.',
          example: 'Reaching for something with a sleeve down. Habit: keep elbows in and ask for it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is sterile technique. It is plain work, and every careful hand on that team is part of why the patient goes home well.' },
    ],
    recap: [
      'If in doubt, it is not sterile. You never need proof something is contaminated.',
      'Common breaks: touching nonsterile things, dropping below the table or waist, moisture, tears or punctures, and reaching over the field.',
      'Fix by removing what is contaminated and what it touched. A glove puncture is also an injury to report.',
      'Say a break aloud at once. The hidden break is the one that harms the patient.',
    ],
    words: [
      { term: 'contaminated', means: 'no longer sterile: touched by something nonsterile, wet through, torn or dropped' },
      { term: 'break in sterility', means: 'any event that makes a sterile item or field no longer sterile' },
      { term: 'antibiotic prophylaxis', means: 'an antibiotic given before surgery to help prevent infection' },
      { term: 'double gloving', means: 'wearing two pairs of gloves so a tear in one is covered by the other' },
      { term: 'surgical site infection', means: 'an infection in the wound or tissue after surgery' },
      { term: 'exposure plan', means: 'the hospital\'s steps to take after contact with blood or body fluid' },
    ],
    homework: {
      deed: 'Read the CDC\'s surgical infection guidance and list three steps',
      how: "Search for the CDC's guidance on preventing surgical site infection. Read it, then write down three prevention steps and mark which ones a surgical technologist controls directly and which belong to someone else on the team. Add the single habit from today you most want to build.",
    },
  },
  // ───────────────────────────── Lesson 5
  {
    id: 'st201-5',
    title: 'Loading the autoclave and judging a load',
    minutes: 13,
    goals: [
      'Load a steam sterilizer so steam reaches every surface and water drains',
      'Name the usual causes of a wet pack and say what to do with one',
      'Work out an exposure time from a D-value and a target reduction',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson one said what sterilizing means. Today you do the part that makes it true: loading the machine and judging what comes out.',
        board: {
          title: 'ST 201 · Lesson 5: Loads',
          lines: ['Loading so steam can reach everything', 'Why packs come out wet', 'Reading a failed test', 'Doing the D-value math on your own'],
        },
      },
      { say: 'A sterilizer is only as good as its load. A perfect cycle cannot sterilize a surface that steam never touched.' },
      { say: 'Rule one: do not overload. Steam needs room to move between packs. A crammed chamber leaves cold, wet, unsterile spots.' },
      {
        say: 'Rule two: place items so air leaves and water drains. Trapped air blocks steam. Trapped water soaks the wrap and wicks germs in.',
        board: {
          title: 'Loading rules',
          lines: [
            'Room between packs; never pack the chamber tight',
            'Basins and cups on edge or tipped so water drains',
            'Peel pouches on edge, paper side facing plastic side',
            'Heavy metal sets on the bottom shelf, away from light packs',
            'Hinged tools open, with the ratchet unlocked',
          ],
        },
      },
      { say: 'Why heavy sets on the bottom? Metal holds heat and makes a lot of water as steam cools on it. That water can drip onto packs below.' },
      { say: 'Pouches go on edge, paper facing plastic. If two plastic sides touch, steam cannot pass, and the contents are never sterilized.' },
      {
        check: {
          ask: 'A tech lays three peel pouches flat in a stack. What is the best fix?',
          replies: ['Leave them, since a stack saves space', 'Stand them on edge in a rack, paper facing plastic', 'Put the pouches inside a basin and close the lid', 'Stack them with plastic sides together'],
          right: 1,
          why: 'Steam has to pass through the paper side. On edge in a rack, with paper facing plastic, every pouch can be reached and water can drain.',
        },
      },
      { say: 'Wrapped sets are dried inside the chamber at the end of the cycle. A drying phase that is cut short is another way to end up with a wet load.' },
      {
        check: {
          ask: 'A cycle ends and the tech lifts the hot trays onto a cold steel counter. What is the likely result?',
          replies: ['Nothing, steel is clean', 'Steam condenses inside the wrap and the packs come out wet', 'The indicator tape fades', 'The load is sterile for longer'],
          right: 1,
          why: 'Hot packs on a cold surface make steam condense into water inside the wrap. Loads cool on a rack in a draft-free area before they are handled.',
        },
      },
      { say: 'After the cycle, the load must cool. Pulling hot packs onto a cold counter makes steam condense inside the wrap. That makes a wet pack.' },
      {
        say: 'So a wet pack has a short list of causes. Know them, because the person who sees a wet pack should fix the cause, not just the pack.',
        board: {
          title: 'Why packs come out wet',
          lines: [
            'Overloading, or the heavy set on top of lighter packs',
            'Basins flat so water pooled in them',
            'Handled while hot, or set on a cold surface',
            'Wet steam from the supply or a failing machine',
            'A wet pack is NOT sterile: it is reprocessed',
          ],
        },
      },
      { say: 'Wet is not a small flaw. A damp wrap lets germs wick through. The pack goes back to be dried, rewrapped and run again from the start.' },
      {
        lab: {
          title: 'Judge three loads',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind has laid out three unloaded trays. You are the one who decides which may go to the operating room.',
          steps: [
            {
              do: 'Feel the wrap on tray A, still warm',
              see: 'The wrap is damp along the bottom edge, and a few drops sit on the shelf beneath it. The tape stripes are dark.',
            },
            {
              do: 'Decide what happens to tray A',
              ask: 'Tray A has a damp wrap. Its tape changed color. What is the right call?',
              replies: ['Use it, because the tape changed', 'Not sterile: reprocess it and look for the cause', 'Dry the wrap with a paper towel and use it'],
              right: 1,
              why: 'Moisture defeats the wrap whatever the tape says. The tray is reprocessed, and the loading is checked for the cause.',
            },
            {
              do: 'Read the biological vial from tray B’s load',
              see: 'After incubating, the fluid has turned yellow. That color means spores survived, so this load failed.',
            },
            {
              do: 'Decide what happens to tray B',
              ask: 'Tray B’s load has a yellow biological vial. What do you do?',
              replies: ['Use it, since its tape changed color', 'Hold the load out of use, tell the supervisor, and follow policy', 'Run the vial again and use the tray in the meantime'],
              right: 1,
              why: 'A positive biological indicator means the cycle did not kill the spores. The load is held, the supervisor is told, and the facility’s recall steps begin.',
            },
            {
              do: 'Inspect tray C',
              see: 'The wrap is dry and whole, the tape stripes are dark, and the indicator strip inside has changed fully. The label shows the load number and date.',
            },
          ],
          record: 'In your own words: list the things you checked on tray C before you would let it leave the sterilizer area.',
          after: 'Good eye. Dry, whole, labeled and indicator changed: that tray is ready to go. The other two were stopped before they could hurt anyone.',
        },
      },
      {
        say: 'Now the math. You met the D-value in lesson one. The target for a sterilizer is a very small chance that one spore survives.',
        board: {
          title: 'How many logs?',
          lines: [
            'Logs = how many times the count drops by a factor of ten',
            'Start 100,000 (10⁵) → 1 survivor = 5 logs',
            '1 survivor → 1 in a million (10⁻⁶) = 6 more logs',
            'Time = logs × D-value',
          ],
        },
      },
      {
        solve: {
          title: 'Spores to one in a million',
          prompt: 'A load carries 100,000 spores. Their D-value at this temperature is 1.2 minutes. How many minutes of exposure give a one-in-a-million chance that a single spore survives?',
          answer: 13.2,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            '100,000 is 10⁵. One in a million is 10⁻⁶. How many factors of ten from 5 down to −6?',
            'That is 11 logs. Each log takes one D-value of 1.2 minutes. 11 × 1.2 = ?',
          ],
          solution: 'From 10⁵ down to 10⁻⁶ is 11 logs. Each log takes 1.2 minutes. 11 × 1.2 = 13.2 minutes.',
          after: 'You counted the logs, not the minutes. That is how real cycles are designed, with extra time on top for safety.',
        },
      },
      {
        explain: {
          ask: 'Explain why a pack can come out of a perfect cycle wet, and why a wet pack is not sterile.',
          look: ['overload', 'cool', 'condense', 'wick', 'reprocess'],
          model: 'Steam condenses on cool metal or packs that are crowded or handled hot, so the wrap stays damp. A damp wrap lets germs wick through to the contents, so the pack is not sterile and is reprocessed.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: load with room and drainage, cool it untouched, read every sign, and let one wet, torn or failed result stop the line.' },
    ],
    recap: [
      'Leave room between packs, drain basins, stand pouches on edge paper to plastic, and keep heavy sets low.',
      'A wet pack is not sterile. Find the cause (overload, flat basins, hot handling) and reprocess it.',
      'A yellow biological indicator means a failed load: hold it, tell your supervisor, follow policy.',
      'Time needed = number of logs × D-value. Count the factors of ten first.',
    ],
    words: [
      { term: 'overloading', means: 'packing the chamber so tightly that steam cannot reach every surface' },
      { term: 'wet pack', means: 'a wrapped item that comes out damp, so it can no longer be called sterile' },
      { term: 'reprocess', means: 'to send an item back through the whole road: clean, wrap, sterilize' },
      { term: 'log reduction', means: 'a drop in the germ count by a factor of ten' },
      { term: 'load number', means: 'the label code that links a pack to the cycle that sterilized it' },
    ],
    homework: {
      deed: 'Pack a dishwasher or a drying rack for drainage, and write why',
      how: "1. Load your dish rack or dishwasher so every bowl and cup tips or stands to drain, with nothing stacked flat. 2. Check an hour later: any pooled water? Take a phone photo of the best and worst spot. 3. On paper, write three lines tying what you saw to the autoclave rules (room, drainage, cooling). 4. Keep the photo and note as your first practice page.",
    },
  },

  // ───────────────────────────── Lesson 6
  {
    id: 'st201-6',
    title: 'Scrub, gown and glove: common mistakes',
    minutes: 13,
    goals: [
      'Run a timed scrub or alcohol-based rub and say when your hands are ready',
      'Spot the usual mistakes in gowning and open or closed gloving',
      'Fix a glove or gown error the moment you notice it',
    ],
    steps: [
      {
        say: 'You know the order of a scrub, a gown and gloves. Now we practice, because the mistakes happen in small, tired moments, not in textbooks.',
        board: {
          title: 'ST 201 · Lesson 6: Scrub, gown, glove',
          lines: ['Timing the scrub', 'The alcohol rub alternative', 'Gown and glove mistakes', 'Fixing an error the moment you see it'],
        },
      },
      { say: 'Before anything: short natural nails, no artificial nails, no jewelry on hands or wrists, and any cut or sore on the hands reported before you scrub.' },
      { say: 'Next, the clock. The label on your scrub product sets the time, often two to five minutes. Follow the label, not a habit someone taught you.' },
      {
        say: 'Hands stay up. Rinse fingertips first, then arms, so water runs from clean toward less clean. Once you start, you never touch the tap.',
        board: {
          title: 'The scrub in four moves',
          lines: [
            'Clean under nails first, with a pick or brush as policy says',
            'Wash each side of every finger, then palm, back, wrist, arm',
            'Rinse fingertips up and arms down; hands stay raised',
            'Dry with a sterile towel, fingers to elbow, one pass each arm',
          ],
        },
      },
      { say: 'Many hospitals use an alcohol-based surgical hand rub after a first wash of the day. Follow the maker, and rub until completely dry before gloving.' },
      { say: 'With the rub, wet hands are the enemy. Glove over damp alcohol and the gloves slip, and you may irritate your skin.' },
      {
        check: {
          ask: 'After a surgical alcohol rub, your hands feel slightly damp. What do you do?',
          replies: ['Glove at once, to save time', 'Wipe them on your scrub top', 'Let them dry completely before gowning and gloving', 'Rinse them under the tap'],
          right: 2,
          why: 'Gloving over a wet rub makes gloves slip and can irritate skin. Let it air dry fully, hands held up, and keep clear of everything nonsterile.',
        },
      },
      {
        say: 'Now gloves. Open gloving is for gloving alone or changing a glove at the field. Closed gloving keeps your hands inside the gown cuffs throughout.',
        board: {
          title: 'The usual mistakes',
          lines: [
            'Skin touches the outside of a glove or the gown cuff',
            'Glove cuff not pulled fully over the gown cuff',
            'Hands drop below the waist or behind the back',
            'Gloves donned over wet or dripping hands',
            'A wrong glove size: too tight tears, too loose slips',
          ],
        },
      },
      {
        say: 'Here is the order for the gown. Take it by the inside, hold it away from your body, and slide your hands in. The circulator ties the back.',
        board: {
          title: 'Gown, then gloves',
          lines: [
            'Lift the gown by its inside; step back from the table',
            'Let it unfold, hands into the sleeves, arms out',
            'The circulating nurse ties the neck and back',
            'Closed gloving: hands stay inside the cuffs',
            'Glove cuff over the gown cuff, then a good snug fit',
          ],
        },
      },
      {
        say: 'Glove size matters. A glove too tight tears at the thumb, and one too loose slides at the fingertips. Ask for a size before you scrub, not after.',
        board: {
          title: 'Before you scrub, set up',
          lines: [
            'Your glove size known; the circulator opens them for you',
            'Mask, cap and eye protection on, hair fully covered',
            'Nails clean, no jewelry, no sores or cuts on the hands',
            'A timer you can see, and the product’s label read',
          ],
        },
      },
      { say: 'In closed gloving your fingers never leave the sleeve until the glove cuff is over them. Poking a bare finger out early is the classic error.' },
      { say: 'The rule never changes. If you are not sure whether a gloved hand touched something nonsterile, it did. You change the glove or the gown.' },
      {
        check: {
          ask: 'In closed gloving you pull your bare fingertip out through the cuff while adjusting. What is true?',
          replies: ['It is fine if the glove is pulled up quickly', 'Only a long exposure counts as a break', 'The sleeve and glove are contaminated; start again with new ones', 'Wipe the fingertip with alcohol and continue'],
          right: 2,
          why: 'Bare skin on the cuff or glove contaminates it. There is no wiping it clean. You say so and replace the glove or the whole gown and gloves, as policy says.',
        },
      },
      {
        lab: {
          title: 'The sink and the gown, with faults',
          at: 2,
          intro: 'Come to the scrub sink. Rosalind will play a new student, and you will be the one who catches what she does wrong.',
          steps: [
            {
              do: 'Watch her start the scrub',
              ask: 'Halfway through her scrub she turns the tap with her wet hand to make the water warmer. What is the problem?',
              replies: ['Nothing, if she washes after', 'She should keep a hand off the tap and use the foot or knee control', 'She should wear a longer sleeve'],
              right: 1,
              why: 'Taps are touched before the scrub and never after. Most sinks use a foot, knee or sensor control so scrubbed hands touch nothing; a hand-touched handle makes her start the scrub over.',
            },
            {
              do: 'Watch her rinse',
              see: 'She holds her hands low and lets the water run back from her elbows to her fingertips. The water drips down her forearm onto the floor.',
            },
            {
              do: 'Correct her rinse',
              ask: 'How should she hold her hands?',
              replies: ['Up, fingertips higher than the elbows', 'Flat on the edge of the sink', 'Straight down at her sides'],
              right: 0,
              why: 'Water must run from the clean fingertips down toward the elbows. Hands low sends germs from the arm back to the fingers.',
            },
            {
              do: 'Watch her pull on the gown',
              see: 'The gown cuffs are in place, but her bare thumb has slid out through the left sleeve and brushed the outside of the glove.',
            },
            {
              do: 'Decide the fix',
              ask: 'What should she do now?',
              replies: ['Finish gloving and hope', 'Say so and replace the contaminated gown and gloves with new ones', 'Rinse the glove with sterile water'],
              right: 1,
              why: 'A gown cuff or glove touched by bare skin is contaminated. She calls it out and changes the gown and gloves, because the sterile area has to be sterile all over.',
            },
          ],
          record: 'In your own words: write the three mistakes you saw and the exact correction for each.',
          after: 'Well caught. Every mistake there is small, and every one is fixed by the same habit: notice, say it, change it.',
        },
      },
      {
        note: {
          prompt: 'Write the one mistake you think you would make first, and the habit that would prevent it.',
          example: 'I would rush the drying. I will count a full slow dry before reaching for the gown.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice is slow on purpose. Speed comes from doing it the same careful way every time, not from skipping steps.' },
    ],
    recap: [
      'Follow the scrub product’s label for time; hands up, rinse fingertips first, and turn the tap off without touching it.',
      'With an alcohol rub, hands must be fully dry before gloving.',
      'Common errors are skin on a cuff or glove, hands below the waist, and gloving over wet hands.',
      'If you are unsure, it is contaminated. Say so and change the glove or gown.',
    ],
    words: [
      { term: 'alcohol-based hand rub', means: 'a surgical antiseptic rubbed in until dry; used instead of a water scrub when policy allows' },
      { term: 'open gloving', means: 'putting on a glove with bare hands, touching only the inside of the cuff' },
      { term: 'hands-free tap', means: 'a foot, knee or sensor control that lets a scrub start without touching a handle' },
      { term: 'cuff', means: 'the folded top edge of a glove or gown sleeve' },
      { term: 'self-correction', means: 'noticing your own mistake, saying so, and fixing it at once' },
    ],
    homework: {
      deed: 'Practice a 20-second soap-and-water handwash and film it',
      how: "1. Wash with soap for a full 20 seconds: fingertips, thumbs, between fingers, backs, wrists. 2. Have a phone timer running, or hum a song you know takes 20 seconds. 3. Dry with a clean towel and use it to turn the tap off. 4. Record a short phone video of the steps. 5. Watch it once and write down one thing you missed. Keep the clip and note.",
      link: 'https://www.cdc.gov/clean-hands/',
    },
  },

  // ───────────────────────────── Lesson 7
  {
    id: 'st201-7',
    title: 'Opening and building a field, step by step',
    minutes: 13,
    goals: [
      'Open wrapped and peel-pack items onto a field without breaking sterility',
      'Present a solution or small item correctly and label it',
      'Reset a field that has been contaminated while you set it up',
    ],
    steps: [
      {
        say: 'Today you build a field from the first package to the last. You will do it twice: once with me, and once on your own.',
        board: {
          title: 'ST 201 · Lesson 7: Building a field',
          lines: ['Opening packs the safe way', 'Peel packs and small items', 'Solutions and labels', 'Fixing a mistake before the patient arrives'],
        },
      },
      {
        say: 'Start with the room. Before any pack opens, the table is clean and dry, the doors are shut, and the traffic is kept to what the case needs.',
        board: {
          title: 'Before the first pack',
          lines: ['Table clean and dry; doors closed', 'Pick list in hand: every item named', 'Package checks: dry, whole, indicator changed, in date', 'Ask for a pause if anything looks wrong'],
        },
      },
      { say: 'Two people build a field. The circulating nurse is not sterile and opens things. The scrubbed person is sterile and takes them. They never swap jobs.' },
      { say: 'For a wrapped tray, the circulating nurse opens the far flap first, then the sides, then the near flap last. Her arm never crosses the contents.' },
      {
        say: 'She holds the corners back so the wrap cannot swing over the tray. The scrubbed person takes the tray or opens the inner wrap.',
        board: {
          title: 'Opening a wrapped tray',
          lines: [
            'Check wrap, indicator, label and date first',
            'Far flap, side flaps, then near flap last',
            'Hold the edges of the wrap back; never reach across',
            'The scrubbed person touches only the sterile inside',
          ],
        },
      },
      { say: 'A peel pack is a paper and plastic pouch. The circulating nurse peels the sides apart and presents the item for the scrubbed person to lift out.' },
      { say: 'She holds the outer edges of the pouch. The item must not touch the outside, and she must not let the contents fall across a nonsterile edge.' },
      {
        check: {
          ask: 'The circulating nurse is opening a peel pack. Where does she hold the pack?',
          replies: ['By the item, so it does not slip', 'By the outer edges of the pouch, with the sides peeled apart', 'By the sealed corner only', 'On the far side of the table'],
          right: 1,
          why: 'She holds the outer, nonsterile surface of the pouch and peels the sides apart so the item is presented without being touched.',
        },
      },
      { say: 'Solutions are different. A bottle of saline opened for the field has a nonsterile outer surface, and its lip is not part of the sterile field.' },
      {
        say: 'The circulating nurse pours without letting the bottle touch the basin. Everything on the field is labeled, so no one mistakes one liquid for another.',
        board: {
          title: 'Solutions and labels',
          lines: [
            'Open the bottle; the cap goes aside, not back on',
            'Pour into the sterile basin without touching its rim',
            'Label the basin, cup or syringe: name and strength',
            'Read it back aloud with the circulating nurse',
            'An unlabeled liquid on the field is not used',
          ],
        },
      },
      { say: 'Now dates. A pack is only as good as its label, so every item is read for its expiry date, where dates are used, before it nears the field.' },
      {
        check: {
          ask: 'You are about to take a wrapped tray. The label shows an expiry date that passed last week. What do you do?',
          replies: ['Use it, because the wrap looks fine', 'Open it and check the indicator', 'Do not use it: an expired pack is replaced and reported', 'Rewrap it yourself'],
          right: 2,
          why: 'An expiry date is part of the check. An expired pack is not trusted, whatever it looks like. It goes back, and a fresh one is opened.',
        },
      },
      { say: 'Why read it back? Mixing up liquids is a real way patients are hurt. A label plus a spoken check stops it.' },
      {
        lab: {
          title: 'Build a field from a pick list',
          at: 1,
          intro: 'Come to the instrument tray. Here is a pick list for a small field. You are the scrubbed person, and I will play circulator.',
          steps: [
            {
              do: 'Check the first wrapped tray before it opens',
              ask: 'The wrap is dry and whole, but the indicator tape has not changed color. What do you say?',
              replies: ['Open it, the wrap is fine', 'Stop: it may not have been sterilized, and the tray is replaced', 'Change the tape'],
              right: 1,
              why: 'An unchanged indicator means steam conditions were not shown. The tray is not used, and the circulator gets another.',
            },
            {
              do: 'Open a different tray with the far flap first',
              see: 'The far flap falls away, then the sides, then the near flap. Nothing was reached across, and the inner wrap lies open.',
            },
            {
              do: 'Take a peel-pack suture from the circulator',
              see: 'She peels the sides apart and holds the pouch edges. You lift the suture by its inner packet without touching the pouch.',
            },
            {
              do: 'Accept saline from the circulator',
              ask: 'The pour finishes and the bottle lip brushes the edge of your basin. What is true?',
              replies: ['It is fine because the bottle is sealed', 'The basin is now contaminated and is replaced', 'Wipe the rim with gauze'],
              right: 1,
              why: 'The bottle’s lip and outer surface are nonsterile. Touching the basin’s rim contaminates it. It is replaced, and the liquid is poured again.',
            },
            {
              do: 'Check what you have not yet labeled',
              see: 'The basin of saline and an empty cup sit on the table with no markings. You label both before anything else happens.',
            },
          ],
          record: 'In your own words: write the order you would open a wrapped tray, a peel pack, and a bottle of saline, and who touches what.',
          after: 'Clean build. Notice that you spent more time checking than doing. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the circulating nurse and the scrubbed person never swap jobs while a field is built.',
          look: ['sterile', 'not sterile', 'touch', 'circulating', 'contaminat'],
          model: 'The circulating nurse is not sterile, so she opens and pours without touching sterile items. The scrubbed person is sterile, so only that person touches the inside of packs. Swapping would move germs onto the field.',
        },
      },
      { pause: PAUSE },
      { say: 'A mistake while building is not a disaster. You catch it before the patient comes, you replace it, and the patient never knows.' },
    ],
    recap: [
      'Check wrap, indicator, label and date, then open far flap first and near flap last.',
      'Peel packs are held by the outer edges and presented; the contents are lifted out without touching the pouch.',
      'Liquids are poured without touching the basin, and everything on the field is labeled and read back.',
      'A mistake caught during setup is simply replaced. Say it aloud and swap it.',
    ],
    words: [
      { term: 'present', means: 'to hold out a sterile item so the scrubbed person can take it without touching the outside' },
      { term: 'pick list', means: 'the list of supplies and instruments needed for a case' },
      { term: 'label', means: 'a marking on every liquid or container on the field naming what it is' },
      { term: 'read back', means: 'repeating a label aloud to the other person to confirm it' },
      { term: 'inner wrap', means: 'the second layer of a wrapped tray, opened by the scrubbed person' },
    ],
    homework: {
      deed: 'Practice presenting a packet and reading a label aloud',
      how: "1. Pick a sealed paper packet at home (a tea bag, a bandage, a packet of seeds). 2. With a helper holding it, practice the circulator’s part: they peel it open and hold the outer edges while you lift the contents by the inside. 3. Then swap, and write one line on what was easy and what was hard. 4. Read three medicine or cleaning labels aloud in your house, as a check. Keep your notes.",
    },
  },

  // ───────────────────────────── Lesson 8
  {
    id: 'st201-8',
    title: 'Calling a break: the contamination drill',
    minutes: 13,
    goals: [
      'Decide fast whether a described event is a break in sterility',
      'Say the break aloud in a calm, clear sentence',
      'Name what is replaced and what is checked after a break',
    ],
    steps: [
      {
        say: 'This is the lesson where you decide, out loud, in seconds. A break in sterility is common. Hiding one is what harms patients.',
        board: {
          title: 'ST 201 · Lesson 8: Calling a break',
          lines: ['Is it a break? Decide fast', 'Say it aloud: clear, calm, no blame', 'What gets replaced', 'Checking afterward'],
        },
      },
      { say: 'Rule: if you are not sure it is sterile, it is not. You never need proof that something is contaminated. Doubt is enough.' },
      { say: 'When a break happens, you stop what you are doing and say so, plainly. Nobody who calls a break in good time is blamed for it.' },
      {
        say: 'A good call has three parts: what happened, what is now not sterile, and what you need. Keep it under ten seconds.',
        board: {
          title: 'The three-part call',
          lines: [
            'What happened: "My glove touched the light handle."',
            'What is not sterile: "My glove and the sleeve are out."',
            'What I need: "I need a new glove, please."',
            'Calm voice, plain words, no apology speech',
          ],
        },
      },
      { say: 'Here is why the call is a team habit. In a busy room the person who sees a problem is often the only one who can. Silence is the real danger.' },
      {
        say: 'Know the usual suspects before you start, and watch for them as you work.',
        board: {
          title: 'Common breaks',
          lines: [
            'A hole or tear in a glove, wrap or drape',
            'Anything dropped below the table edge or the waist',
            'Moisture on a drape, or a damp wrap',
            'A nonsterile person or hand over the field',
            'A gloved hand touching face, mask or a nonsterile object',
          ],
        },
      },
      { say: 'Let us run cases. Say aloud to yourself: break, or no break? Then read the reason.' },
      {
        check: {
          ask: 'You are sterile and gloved. You scratch the side of your nose through your mask. Break or no break?',
          replies: ['No break, the mask covers your nose', 'Break: your gloved hand touched your face and mask, so the glove is contaminated', 'No break, if you do not touch the instrument tray', 'Break only if the mask moved'],
          right: 1,
          why: 'The mask and face are not sterile. A glove that touches them is contaminated, and you change it.',
        },
      },
      {
        check: {
          ask: 'A sterile clamp slides off the table edge, and your gloved hand catches it below table level. What is the call?',
          replies: ['Break: anything that falls below the table edge is contaminated', 'No break, because you caught it before the floor', 'No break, if the floor is clean', 'Break only if it hits the floor'],
          right: 0,
          why: 'Anything that falls below the table edge, even if caught, is not sterile, and a glove that went below table level is too. Replace the clamp and change gloves. Never grab at a falling sharp.',
        },
      },
      { say: 'Other common breaks: a hole in a glove, a wet drape, a torn wrap, a person crossing the field, or a tool touching the back table’s edge.' },
      { say: 'After a break, three things. Replace what is contaminated. Check what it touched. Tell the team, and the nurse writes it in the record if policy says.' },
      {
        lab: {
          title: 'Break drill with Rosalind',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind will stage five small events. For each one, you call it: break or no break, and why.',
          steps: [
            {
              do: 'Watch Rosalind lean over the field to pass something',
              ask: 'The circulating nurse, not sterile, leans her bare arm over the open field. Is it a break?',
              replies: ['No break, if she touched nothing', 'Break: reaching over the field can drop germs onto it', 'No break, if she wears gloves'],
              right: 1,
              why: 'A nonsterile person must not reach over a sterile field. Shed skin and droplets can fall onto it. The area is covered or replaced as policy says.',
            },
            {
              do: 'Watch a drop of saline spread on the table drape',
              see: 'A dark wet patch grows on a spot where a sterile basin has been set down. It reaches the edge of a metal pan.',
            },
            {
              do: 'Make the call',
              ask: 'What is the status of the pan and the wet spot?',
              replies: ['Fine, the pan is metal', 'Contaminated: moisture wicks germs through the drape, so cover or replace it', 'Fine, if you dry it with gauze'],
              right: 1,
              why: 'Wet drapes pass germs through from below. Treat the wet area and what sits on it as contaminated, and fix as policy says.',
            },
            {
              do: 'Watch a gloved hand rest at the hip',
              ask: 'A scrubbed person holds hands below the waist for a moment. Break?',
              replies: ['No break, nobody is looking', 'Break: below the waist is not sterile', 'Break only if the hands touch the hip'],
              right: 1,
              why: 'The sterile zone is the front from the chest to the table level and the field. Below the waist is outside it, whether or not anyone sees.',
            },
            {
              do: 'Watch the pause before the cut',
              see: 'Rosalind calls the pause, and the whole room stops. Someone speaks up about a glove with a pinhole. It is changed in under a minute.',
            },
          ],
          record: 'In your own words: write the three-part call you would use for the wet patch.',
          after: 'Good calls. Notice that the room did not argue. When one person calls a break, the room acts.',
        },
      },
      {
        code: {
          title: 'Write a break call',
          kind: 'write',
          prompt: 'Your gloved hand brushed the edge of the back table. Write what you would say aloud: what happened, what is not sterile, and what you need. Keep it calm and short.',
          starter: 'Sorry, sorry, I think maybe my hand may have touched something. It is probably fine.',
          tests: [
            { name: '15–50 words', words: [15, 50] },
            { name: 'Says what happened (touched or brushed)', uses: 'touch|brush|contact', flags: 'i' },
            { name: 'Says something is not sterile or contaminated', uses: 'not sterile|contaminat|out of the field', flags: 'i' },
            { name: 'Says what you need', uses: 'need|replace|change|new', flags: 'i' },
            { name: 'No hedging', lacks: 'probably fine|maybe|i think|sorry', flags: 'i' },
          ],
          hints: [
            'Start with the fact: My glove touched the edge of the back table.',
            'Then say what is out: My glove and cuff are not sterile.',
            'Then ask: I need a new glove, please.',
          ],
          solution: 'My glove touched the edge of the back table. My glove and cuff are not sterile. I need a new glove, please.',
          review: 'Look for a plain statement of what happened, what is no longer sterile, and a specific request, with no hedging and no apology speech.',
          after: 'That is a good call: short, calm and complete. Say it that way every time.',
        },
      },
      {
        note: {
          prompt: 'Write the three-part call you would use if you saw a teammate’s gown sleeve touch a nonsterile cart.',
          example: 'Your sleeve touched the cart. Your sleeve is not sterile. You need a new gown.',
        },
      },
      { pause: PAUSE },
      { say: 'After a break, write down what you learned about how it happened. Most breaks come from rushing, a cramped space or a missing item.' },
      {
        say: 'Think of the three-part call as a script you can say with a dry mouth and a racing heart. Practice it until the words come without thinking.',
        board: {
          title: 'Your break checklist',
          lines: ['Stop. Do not step away or hide it.', 'Say: what happened, what is out, what I need.', 'Replace it. Check what it touched.', 'Learn: what made it likely?'],
        },
      },
      { say: 'Practice makes the call automatic. In a real room the first to say it is usually the one who notices, and everyone should.' },
    ],
    recap: [
      'If you are not sure it is sterile, it is not. Doubt is enough to call a break.',
      'A good call has three parts: what happened, what is no longer sterile, what you need.',
      'Below the table edge, below the waist, wet drapes and reaching over the field are all breaks.',
      'After a break, replace what is contaminated, check what it touched, and tell the team.',
    ],
    words: [
      { term: 'calling a break', means: 'saying aloud, at once, that something is no longer sterile' },
      { term: 'reaching over', means: 'passing a nonsterile arm over a sterile field, which can drop germs onto it' },
      { term: 'sterile zone', means: 'the parts of your gown and the field that are counted as sterile' },
      { term: 'no blame', means: 'the rule that a person who calls a break promptly is thanked, not scolded' },
      { term: 'three-part call', means: 'what happened, what is out, and what you need' },
    ],
    homework: {
      deed: 'Write and say aloud five break calls for everyday mistakes',
      how: "1. On paper, write five small mistakes from daily life (a spoon dropped in the kitchen, a dirty hand on a clean cloth, a shirt sleeve in the soup). 2. For each, write the three-part call: what happened, what is not clean, what you need. 3. Say each aloud once, calmly. 4. Record your voice on your phone for one of them and listen: is it calm and short? Keep the sheet.",
    },
  },
  // ───────────────────────────── Lesson 9
  {
    id: 'st201-9',
    title: 'The first case of the day: cards, carts and setup',
    minutes: 13,
    goals: [
      'Read a preference card and pull and check a case cart against it',
      'Open and set up a small case in the right order, with the circulator',
      'Hand off a ready room to the surgeon and the team in a short report',
    ],
    steps: [
      {
        say: 'Now you are at work. Today is a Monday, and your first case is an open hernia repair for a patient on the 7:30 schedule. We set it up together.',
        board: {
          title: 'ST 201 · Lesson 9: Case setup',
          lines: ['The schedule and the preference card', 'The case cart and what to check', 'Setting up the field in order', 'The handoff to the team'],
        },
      },
      { say: 'The day begins with the schedule. It names the patient, the procedure, the surgeon and the room. You read it the evening before if you can.' },
      { say: 'Each surgeon keeps a preference card for each procedure. It lists the instruments, sutures, drapes, gloves and special supplies that surgeon wants.' },
      {
        say: 'Cards go out of date. A surgeon changes a favorite suture, a new product replaces an old one. Always ask whether the card is current.',
        board: {
          title: 'A preference card lists',
          lines: ['Surgeon, procedure and position', 'Instrument sets and loose instruments', 'Sutures, needles and supplies, with sizes', 'Drapes, gloves (the surgeon’s size) and dressings', 'Special equipment, such as a cautery pencil'],
        },
      },
      { say: 'Supplies for the case usually arrive on a case cart, packed by central supply from the card. Your job is to check it, not to trust it.' },
      { say: 'You check the cart against the card before a single pack opens. Better to find a missing item at 7:00 than at the incision at 7:45.' },
      {
        check: {
          ask: 'The cart is missing a size 3-0 suture the card lists. When do you ask for it?',
          replies: ['After the incision, when the surgeon asks', 'Now, before the patient is brought in', 'Only if the circulator remembers', 'Never, a similar one will do'],
          right: 1,
          why: 'A missing item is easy to fix before the patient arrives and dangerous to hunt for during surgery. Say so at once and have it brought.',
        },
      },
      { say: 'A card also names the patient’s position on the table, which sets how the room is arranged. Ask which way the surgeon stands before you build.' },
      {
        check: {
          ask: 'The card lists the surgeon’s glove size as 7.5, but the cart holds only 8. Who should know, and when?',
          replies: ['No one, the surgeon will cope', 'The circulating nurse, now, so the right size is brought before the case', 'The surgeon, after the incision', 'Nobody, you glove the surgeon yourself'],
          right: 1,
          why: 'Gloves are part of the sterile setup. A wrong size is fixed before the case so the surgeon can be gloved properly.',
        },
      },
      { say: 'Each item is checked for the same things: package whole and dry, indicator changed, date in range, and right size and type.' },
      {
        say: 'Then setup follows an order. Hands scrubbed, you gown and glove, and the circulator opens items to you. You build from the sterile table outward.',
        board: {
          title: 'Setup in order',
          lines: ['1. Check the cart against the card', '2. Open the back table drape, then the instrument sets', '3. Scrub, gown and glove; take the items presented', '4. Build the back table and the Mayo stand', '5. Count with the circulator before the case begins'],
        },
      },
      { say: 'Why open the back table first? You want your biggest sterile surface down before you scrub, so you are not scrubbed while waiting for more.' },
      {
        lab: {
          title: 'Check the cart against the card',
          at: 1,
          intro: 'Come to the instrument tray. Here is the hernia repair card and the cart that was packed for it. Check the cart as you would at 7:00.',
          steps: [
            {
              do: 'Read the card’s first lines',
              see: 'The card lists a basic set, two retractors, a size 2-0 and a 3-0 suture, gloves in size 7.5 and a skin stapler. It was last updated four months ago.',
            },
            {
              do: 'Compare the cart',
              ask: 'The cart holds size 8 gloves, not 7.5, and a stapler is missing. What do you do?',
              replies: ['Use size 8 and skip the stapler', 'Report both to the circulator now so the right items come before the patient does', 'Wait to see if the surgeon notices'],
              right: 1,
              why: 'Wrong size gloves and a missing instrument are caught before the case. The circulator gets the right ones, and nothing is guessed.',
            },
            {
              do: 'Inspect the wrapped basic set',
              see: 'The wrap is whole and dry, the tape is dark, and the label shows a date next month. The tray is ready to open.',
            },
            {
              do: 'Check the surgeon’s note on the card',
              ask: 'A pencil note on the card says: new suture brand, ask first. What is the right step?',
              replies: ['Ignore it, since the card is printed', 'Ask the surgeon or charge nurse about the suture before setup, and have it checked', 'Pick any suture of the same size'],
              right: 1,
              why: 'Handwritten notes are updates to the card. A question asked early costs nothing. A wrong suture opened on the field is wasted and may delay the case.',
            },
          ],
          record: 'In your own words: write what you would check about each item on the cart before opening it.',
          after: 'Good. The cart is only ready when the card and the cart agree.',
        },
      },
      {
        say: 'When the room is ready, you tell the team. A handoff is short and complete. You give what is done, what is waiting, and what you need.',
        board: {
          title: 'A ready-room handoff',
          lines: ['"Room 3, hernia repair, ready except for one item."', '"Back table and Mayo built. Sets are checked."', '"Waiting on: skin stapler, from supply."', '"Counts start when it arrives."'],
        },
      },
      {
        note: {
          prompt: 'Write your own handoff in three sentences: what is ready, what is waiting, and what you need.',
          example: 'Room 3 is built and checked. Waiting on one stapler from supply. I need it before the circulator starts the count.',
        },
      },
      { pause: PAUSE },
      { say: 'A ready room is not a rushed room. The best technologists look slow and finish first, because they never go back for something they missed.' },
    ],
    recap: [
      'Read the schedule and the surgeon’s preference card, and ask if the card is current.',
      'Check the case cart against the card before anything opens: whole, dry, indicator changed, in date, right size.',
      'Missing items are asked for before the patient arrives, not during the case.',
      'Hand off in three parts: what is ready, what is waiting, what you need.',
    ],
    words: [
      { term: 'preference card', means: 'a surgeon’s list of the instruments and supplies wanted for one procedure' },
      { term: 'case cart', means: 'a cart packed with a case’s supplies by central supply' },
      { term: 'back table', means: 'the larger sterile table that holds the rest of the setup' },
      { term: 'handoff', means: 'a short report telling the next person what is done, waiting and needed' },
      { term: 'pick list', means: 'the list of supplies and instruments needed for a case' },
    ],
    homework: {
      deed: 'Make a preference card for a home task and check it against supplies',
      how: "1. Pick a small task you do at home (making a lunch, changing a bike tire, a first-aid kit check). 2. Write a card: the task, the steps, and every item needed with its size or amount. 3. Lay out the items and check each against the card, as you would a cart. 4. Mark anything missing or expired. 5. Write a three-sentence handoff to a family member: ready, waiting, needed. Keep the card and the note.",
    },
  },

  // ───────────────────────────── Lesson 10
  {
    id: 'st201-10',
    title: 'After the case: decontamination and sharps safety',
    minutes: 13,
    goals: [
      'Handle used instruments and sharps safely at the point of use',
      'Wear the right protection and know where the safety data sheet is',
      'Report a sharps injury promptly, in plain factual words',
    ],
    steps: [
      {
        say: 'The case is closed and the patient is gone. This is the moment when most people get hurt: tired, rushed, handling the sharpest things in the room.',
        board: {
          title: 'ST 201 · Lesson 10: After the case',
          lines: ['Safe handling of sharps', 'Point-of-use pre-cleaning', 'Protection and chemical safety', 'Reporting an injury'],
        },
      },
      { say: 'Standard precautions treat every patient’s blood and body fluid as possibly infectious. You do not guess. You protect yourself every time.' },
      { say: 'Sharps are handled as little as possible. Blades come off handles with a tool or a device, never fingers, and go into a sharps container at once.' },
      {
        say: 'During the case you pass sharps in a neutral zone: set down and picked up, not hand to hand. Afterward the same care continues to the container.',
        board: {
          title: 'Sharps rules',
          lines: ['Use a neutral zone; announce "sharp" when passing', 'Remove blades with a tool, never with fingers', 'Needles are not recapped by hand', 'Sharps go into a puncture-proof container at once', 'Never reach into a pile you cannot see'],
        },
      },
      {
        check: {
          ask: 'A used scalpel blade must come off its handle. How?',
          replies: ['Pull it off with your fingers and be quick', 'With a blade remover or a hemostat, pointing it away from everyone', 'Leave it on and drop the handle in the tray', 'Pass it to a nurse'],
          right: 1,
          why: 'Fingers are never used. A tool holds the blade, and the point is directed away from you and the team. The blade goes into the sharps container.',
        },
      },
      {
        say: 'Think of the reasons behind each rule. A blade pulled off by fingers cuts the fingers. A needle recapped by hand sticks the hand that holds it.',
        board: {
          title: 'Why each rule exists',
          lines: ['Tool, not fingers: the blade cannot reach skin', 'No hand recapping: the other hand is the target', 'Container at once: nobody finds it later', 'Neutral zone: no hand-to-hand sharps'],
        },
      },
      {
        check: {
          ask: 'You find a loose suture needle under the drape. What do you do?',
          replies: ['Pick it up with your fingers', 'Pick it up with a hemostat and put it in the sharps container, and tell the team', 'Leave it for housekeeping', 'Push it into the trash bag'],
          right: 1,
          why: 'Never use fingers, and never put sharps in the trash. A tool, the container, and a word to the team so the count can be checked.',
        },
      },
      { say: 'Next, point-of-use pre-cleaning. Wipe blood and tissue off instruments with a sterile water-moistened sponge and keep them from drying.' },
      { say: 'Dried soil is hard to remove. Some places spray or foam the instruments with an enzyme product so they stay moist until they reach decontamination.' },
      {
        say: 'In decontamination, protect yourself first: a fluid-resistant gown, gloves over your cuffs, a mask with eye protection or a face shield.',
        board: {
          title: 'In decontamination',
          lines: ['Fluid-resistant gown over scrubs', 'Heavy-duty gloves that cover the cuffs', 'Mask and eye protection or a face shield', 'Instruments sorted: sharps and delicates apart', 'Wash hands after removing everything'],
        },
      },
      { say: 'Cleaning products are chemicals too. Each has a safety data sheet, an SDS, that tells what it is, the hazards, and what to do after a splash.' },
      { say: 'Know where the SDS binder or system is, and know where the eyewash station is. You find them before you need them.' },
      {
        lab: {
          title: 'Break down a used set safely',
          at: 0,
          intro: 'Come to the demonstration table. A used set sits in a basin. You are taking it apart for decontamination while Rosalind watches your hands.',
          steps: [
            {
              do: 'Look at the tray before touching it',
              see: 'A scalpel handle with its blade still on rests beside a curved needle and loose gauze. Some instruments are dry with blood.',
            },
            {
              do: 'Choose where to start',
              ask: 'What do you handle first?',
              replies: ['The gauze, because it is on top', 'The sharps: the blade and needle, using a tool, into the container', 'Whatever is closest to your hand'],
              right: 1,
              why: 'Sharps are made safe first, so no one reaches into a tray with a blade hidden under gauze.',
            },
            {
              do: 'Remove the blade',
              see: 'You hold the blade with a remover, aim it away, and drop it in the sharps container. Your fingers never touch it.',
            },
            {
              do: 'Moisten the dried instruments',
              ask: 'Some blood has dried on a clamp. What helps?',
              replies: ['Scrape it with a blade', 'Keep it moist with a wet sponge or enzyme foam so cleaning is easier', 'Leave it to dry fully'],
              right: 1,
              why: 'Soil that dries hardens and shields germs. Keeping instruments moist makes the wash work.',
            },
            {
              do: 'Check your own protection',
              see: 'Your gloves cover your cuffs, your face shield is down, and the eyewash station is two steps to your left.',
            },
          ],
          record: 'In your own words: write the order of steps you used, starting with sharps.',
          after: 'Slow and orderly. Nobody was hurt, and the instruments are ready for the washer.',
        },
      },
      { say: 'If you are stuck by a needle or cut by an instrument, wash the area with soap and water right away, then tell your supervisor. Report it at once.' },
      { say: 'Do not wait to see if it is serious. Quick care and early testing and treatment are the point of the exposure plan.' },
      {
        code: {
          title: 'Write the injury report',
          kind: 'write',
          prompt: 'At 14:10 you cut your left index finger on a clamp while sorting a tray in decontamination. You washed it and told your supervisor, Dana. Write a short factual note for the report. Give times, what happened and who you told.',
          starter: 'I was careless and cut myself on something. It is probably nothing.',
          tests: [
            { name: '25–80 words', words: [25, 80] },
            { name: 'Gives a time on the 24-hour clock', uses: '\\b([01]\\d|2[0-3]):?[0-5]\\d\\b' },
            { name: 'Says what the injury was and where', uses: 'cut|puncture|stuck', flags: 'i' },
            { name: 'Says the area was washed', uses: 'wash', flags: 'i' },
            { name: 'Says who was told', uses: 'told|notified|reported', flags: 'i' },
            { name: 'No blame or guessing', lacks: 'careless|stupid|my fault|probably nothing|i think', flags: 'i' },
          ],
          hints: [
            'Start with the time: At 14:10 I ...',
            'Say what you were doing, what cut you, and which finger.',
            'End with what you did next and who you told, with the time.',
          ],
          solution: 'At 14:10 I cut my left index finger on a clamp while sorting a used tray in decontamination. The cut was small and bleeding. I washed it with soap and water right away. At 14:14 I told my supervisor, Dana, and she began the exposure plan.',
          review: 'Look for a time, a plain description of the injury and its place, the first aid given, and who was told, with no labels, blame or guessing.',
          after: 'That is the kind of report that gets you care fast. Plain facts, early.',
        },
      },
      {
        note: {
          prompt: 'Write, in your own words, the order you would clear a tray after a case, starting with the sharps.',
          example: 'First I make the blade and needles safe with a tool. Then I wet the dried instruments, then sort them.',
        },
      },
      { pause: PAUSE },
      { say: 'In the U.S., employers must offer you the hepatitis B vaccine at no cost. If you work with blood, get the shots and keep your records.' },
    ],
    recap: [
      'Treat all blood and body fluid as possibly infectious. Handle sharps as little as you can and never with fingers.',
      'Keep used instruments moist, and wear a gown, gloves over the cuffs, and a mask with eye protection in decontamination.',
      'Know where the safety data sheets and the eyewash are before you need them.',
      'Wash a sharps injury at once and report it quickly, with plain facts: time, what, where, who you told.',
    ],
    words: [
      { term: 'standard precautions', means: 'treating every patient’s blood and fluids as possibly infectious' },
      { term: 'neutral zone', means: 'a set spot where sharps are put down and picked up, not passed hand to hand' },
      { term: 'safety data sheet', means: 'an SDS: a sheet that lists a chemical’s hazards and what to do after exposure' },
      { term: 'point-of-use cleaning', means: 'wiping and moistening used instruments right where they were used' },
      { term: 'exposure plan', means: 'the hospital’s steps to take after contact with blood or body fluid' },
      { term: 'face shield', means: 'a clear guard that protects eyes, nose and mouth from splashes' },
    ],
    homework: {
      deed: 'Read a safety data sheet and find the eyewash plan at a real workplace or home',
      how: "1. Pick a household cleaner. Find its safety data sheet online by searching its name and 'SDS', or read its label. 2. On paper, write: the hazards, the protection it asks for, and what to do after a splash in the eyes. 3. Note where your house keeps a first-aid kit and where you would rinse an eye. 4. Look up your state or school’s rule on vaccines for healthcare workers and write the hepatitis B shot schedule you find. Keep the page.",
      link: 'https://www.osha.gov/bloodborne-pathogens',
    },
  },

  // ───────────────────────────── Lesson 11
  {
    id: 'st201-11',
    title: 'Sterile processing: records, recalls and a failed test',
    minutes: 13,
    goals: [
      'Say what a sterilizer record holds and why every pack is traceable',
      'Describe what happens when a biological indicator fails',
      'Write a clear recall message to the team',
    ],
    steps: [
      {
        say: 'Behind the operating room sits the sterile processing department. It keeps a different clock. Today you spend a morning there and meet a failed test.',
        board: {
          title: 'ST 201 · Lesson 11: Sterile processing',
          lines: ['What the department keeps on record', 'How a pack is traced', 'What happens when a test fails', 'The recall message'],
        },
      },
      { say: 'Sterile processing has its own staff and standards: a national standard, often called AAMI ST79, and the maker’s written instructions for each device.' },
      { say: 'Every cycle makes a record. It has the date, the machine, the load number, the cycle and temperature, the time, the operator, and the test results.' },
      {
        say: 'Every pack gets a label with that load number. That label is how you trace a pack back to the cycle that made it, and the cycle back to the packs.',
        board: {
          title: 'A load record',
          lines: ['Date, sterilizer and load number', 'Cycle type, temperature and exposure time', 'Contents of the load (sets and pouches)', 'Chemical and biological indicator results', 'Operator’s name and release signature'],
        },
      },
      { say: 'Why such records? If a test fails, the department must know exactly what went through, where it went, and who has it. A good record is a map.' },
      { say: 'Biological indicators run at least weekly, and with every load that holds an implant, in line with the standard. Some hospitals test every load.' },
      {
        check: {
          ask: 'An implant load runs today. What should be tested with it?',
          replies: ['A chemical strip only', 'A biological indicator, and the implant waits for the result', 'Nothing, implants are always sterile', 'Only the tape'],
          right: 1,
          why: 'Implants stay in the body, so they get the strongest proof. A biological indicator rides with the load, and the implant waits for the result unless an emergency policy says otherwise.',
        },
      },
      { say: 'A chemical strip changes color within minutes. A biological vial must incubate, so its result comes hours later, and that delay is why records matter.' },
      {
        check: {
          ask: 'A load’s biological vial has not finished incubating, and a surgeon wants one of its non-implant sets now. What is the usual rule?',
          replies: ['Use it only if its chemical indicators passed and policy allows it', 'Never use anything until the vial is read', 'Use it, since vials always pass', 'Ask the patient'],
          right: 0,
          why: 'Many hospitals release ordinary items on passed chemical indicators while the vial incubates, and recall them if it fails. Implants wait for the result.',
        },
      },
      { say: 'Now the bad day. At 11:20 the incubator reads out that the vial from load 131, run yesterday, turned yellow. Spores survived.' },
      {
        say: 'First, the sterilizer is taken out of use. The department finds the load, then finds every load since the last good test, and brings the items back.',
        board: {
          title: 'When a biological test fails',
          lines: ['Take the sterilizer out of use; tag it', 'Stop and hold the failed load if it is still here', 'Find every load back to the last negative test', 'Recall and reprocess those items', 'Tell the supervisor and infection prevention'],
        },
      },
      { say: 'Items already used on patients are a different step. Infection prevention and the surgeons decide what that means. You report. They decide.' },
      {
        solve: {
          title: 'How many loads to recall',
          prompt: 'The last negative biological test was load 112. The positive test was load 131. The department recalls the failed load and every load run since the last negative. How many loads are recalled?',
          answer: 19,
          hints: [
            'You count from the load after the last negative up to and including the failed load.',
            'Loads 113 through 131. Take 131 minus 113, then add 1 because both ends count.',
          ],
          solution: 'Loads 113 to 131 inclusive: 131 − 113 + 1 = 19 loads.',
          after: 'Nineteen loads is a lot of packs to find. Good records are why it takes hours, not days.',
        },
      },
      { say: 'Next: who gets told, and how. A recall message must be quick to read. People will act on it in a hurry between cases.' },
      {
        say: 'A good recall note names the load, the problem, the items, and the action, and it says who to call. It has no blame and no guesses.',
        board: {
          title: 'A recall message',
          lines: ['What: biological test positive, load 131, Sterilizer 2', 'Where: items sent to rooms 1 to 6 since Monday', 'Action: do not use; return to sterile processing', 'Contact: Jordan, ext. 4417', 'Time sent and your name'],
        },
      },
      {
        code: {
          title: 'Write the recall message',
          kind: 'write',
          prompt: 'Write the recall email to the operating room staff. Load 131 from Sterilizer 2 failed its biological test. Items from loads 113 to 131 may have gone to rooms. Give the action, who to contact (Jordan, ext. 4417) and keep it calm.',
          starter: 'Hi all, there might be a problem with some of the stuff from the sterilizer. Let us know.',
          tests: [
            { name: '40–110 words', words: [40, 110] },
            { name: 'Names load 131', uses: '131' },
            { name: 'Says the biological test failed', uses: 'biological', flags: 'i' },
            { name: 'Gives an action: do not use or return', uses: 'do not use|return|hold|stop using', flags: 'i' },
            { name: 'Gives the contact', uses: 'Jordan|4417' },
            { name: 'No panic or blame', lacks: 'terrible|disaster|someone messed|blame|careless', flags: 'i' },
          ],
          hints: [
            'Open with the fact: load 131 from Sterilizer 2 failed its biological test.',
            'Then the action: do not use items from loads 113 to 131; return them.',
            'Close with who to call: Jordan, ext. 4417.',
          ],
          solution: 'Load 131 from Sterilizer 2 failed its biological test, so spores survived. Do not use any items from loads 113 to 131. Please hold them in your room and return them to sterile processing today. We are tracing every load back to the last negative test. If you used one of these items on a patient, tell your charge nurse right away. Questions: call Jordan at ext. 4417.',
          review: 'Look for the specific load and machine, the failed biological test, a clear action, a contact name and number, and a calm tone with no blame.',
          after: 'Clear, calm and complete. A tired nurse reading that between cases knows exactly what to do.',
        },
      },
      {
        note: {
          prompt: 'In a sentence or two, write why a good record matters to a patient who will never see it.',
          example: 'A good record means a failed test is traced to the exact packs fast, so none reach a patient.',
        },
      },
      { pause: PAUSE },
      { say: 'The best result of a failed test is a boring one. Everyone follows the plan, nobody is hurt, and the machine is fixed before it runs again.' },
    ],
    recap: [
      'Every cycle is recorded with its load number, and every pack is labeled so it can be traced.',
      'Biological indicators run at least weekly and with every implant load, by the standard and the facility’s policy.',
      'A failed test takes the sterilizer out of use and recalls every load back to the last negative test.',
      'A recall message names the load, the problem, the action and a contact, calmly and without blame.',
    ],
    words: [
      { term: 'load record', means: 'the written log of a sterilizer cycle: contents, settings, tests and operator' },
      { term: 'traceability', means: 'being able to follow a pack back to the cycle that made it and forward to where it went' },
      { term: 'recall', means: 'pulling back items that may be unsafe and returning them for review' },
      { term: 'implant', means: 'a device left inside the body, such as a plate or screw' },
      { term: 'infection prevention', means: 'the hospital team that tracks and prevents infections' },
    ],
    homework: {
      deed: 'Build a traceable log for something you keep, and write a recall note',
      how: "1. Pick something with many parts you keep at home (a medicine cabinet, a pantry shelf, a tool box). 2. Make a log table with an item, a date, and a label code for each of ten items. 3. Choose one item that is expired or recalled, and trace which others share its batch or date. 4. Write a five-line recall note: what, where, action, contact, time. Keep the log and the note.",
    },
  },

  // ───────────────────────────── Lesson 12
  {
    id: 'st201-12',
    title: 'Preventing surgical site infection as a team',
    minutes: 13,
    goals: [
      'Name the steps before, during and after surgery that lower infection risk',
      'Work out an infection rate and say what it can and cannot tell you',
      'Speak up about a risk without blaming anyone',
    ],
    steps: [
      {
        say: 'You are no longer a student of one room. A surgical site infection is the work of a whole team and a whole hospital, and you are one part of it.',
        board: {
          title: 'ST 201 · Lesson 12: Preventing infection',
          lines: ['Before surgery, during and after', 'Counting infections: the rate', 'Your part in the team', 'Speaking up'],
        },
      },
      { say: 'Surgical site infections, or SSIs, appear in the wound or tissue after surgery. Most come from the patient’s own skin germs reaching the wound.' },
      { say: 'No one step prevents them. Hospitals use a bundle: a short set of steps all done every time. Missing one weakens the rest.' },
      {
        say: 'Before surgery: the patient bathes, hair is removed with clippers only if it must be, and the skin is prepared with an antiseptic.',
        board: {
          title: 'Before the incision',
          lines: ['Hair left, or clipped; razors are not used', 'Skin prepared with an antiseptic, allowed to dry', 'Antibiotic timed, usually within the hour before incision', 'The patient washes as the surgeon directs', 'The team pauses to confirm patient, site and procedure'],
        },
      },
      { say: 'Why clippers? A razor makes tiny cuts in the skin where germs can grow. Clipping leaves the skin whole.' },
      { say: 'Antibiotics are ordered by the surgeon and given by anesthesia or a nurse. Timing matters: the drug must be in the tissue when the cut is made.' },
      {
        check: {
          ask: 'The skin prep is wet when someone lifts the drape. What is the risk?',
          replies: ['None, drapes absorb it', 'The antiseptic may not have dried or worked, and a wet prep can pool and burn skin', 'The drape sticks to the patient', 'Prep is never wet'],
          right: 1,
          why: 'Antiseptics need to dry to work, and some are flammable when wet. Wait for the dry time on the label before draping.',
        },
      },
      {
        say: 'During surgery the rules you have learned all count. The room stays calm, doors stay shut, and the fewest people necessary stay inside.',
        board: {
          title: 'During surgery',
          lines: ['Doors closed; traffic kept low', 'Sterile technique held by everyone, every minute', 'Breaks called and fixed at once', 'The patient kept warm, which helps healing', 'Instruments only used if known to be sterile'],
        },
      },
      {
        check: {
          ask: 'Three observers walk in and out of the room during the case. What is the best fix?',
          replies: ['Nothing, observers are quiet', 'Limit and plan traffic, and keep the door closed except when needed', 'Have them stand at the field', 'Open the door wider for air'],
          right: 1,
          why: 'Every person and every door opening adds air movement and germs. Traffic is limited to what the case needs.',
        },
      },
      { say: 'Opening a door sends air and people through the room. Each person talking, walking or leaning near the field adds germs to the air.' },
      { say: 'After surgery, the wound gets a sterile dressing, and anyone who touches it washes their hands first. The nurses teach the patient wound care.' },
      { say: 'Your hospital counts SSIs and tells the teams. That is how they know what is working. The measure is a rate, not a count.' },
      {
        solve: {
          title: 'The infection rate',
          prompt: 'Over a quarter a hospital did 150 hernia repairs. Three patients got a surgical site infection. What is the infection rate, as a percent of surgeries?',
          answer: 2,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Rate = infections divided by operations, times 100.',
            '3 ÷ 150 = 0.02. Multiply by 100.',
          ],
          solution: '3 ÷ 150 = 0.02, and 0.02 × 100 = 2%.',
          after: 'A rate lets two hospitals compare fairly. Three infections means little until you know how many operations were done.',
        },
      },
      { say: 'But careful. A rate from a small number of cases can jump up or down by chance. A hospital watches the trend over time, not one month.' },
      {
        explain: {
          ask: 'Explain in your own words why a hospital uses a bundle of steps, and not just one.',
          look: ['bundle', 'every', 'together', 'skin', 'steps'],
          model: 'Germs can reach a wound many ways, so no single step is enough. A bundle puts several steps together and does them every time, and missing one weakens the whole.',
        },
      },
      {
        say: 'Last, speaking up. You may see something that raises risk. Say it as a fact and a question, without blame, and say it early.',
        board: {
          title: 'Speak up, kindly and clearly',
          lines: ['"I see the drape is wet near the edge."', '"I am worried it is a break."', '"Can we pause and change it?"', 'Fact, concern, request. No blame.'],
        },
      },
      { pause: PAUSE },
      { say: 'The best hospitals are the ones where the newest person feels safe to speak. A quiet student who spots a risk is worth more than a silent expert.' },
    ],
    recap: [
      'A bundle of steps lowers infection risk: skin prep and clipping, antibiotic timing, a quiet room, sterile technique, a clean dressing.',
      'Razors are not used; clippers only if hair must go. Antiseptic must dry before draping.',
      'Infection rate = infections ÷ operations × 100; watch it over time, since small numbers swing by chance.',
      'Speak up with a fact, a concern and a request, with no blame.',
    ],
    words: [
      { term: 'surgical site infection', means: 'an infection in the wound or tissue after surgery' },
      { term: 'bundle', means: 'a short set of steps that are all done every time to prevent a problem' },
      { term: 'skin antiseptic', means: 'a germ-killing liquid applied to the skin before surgery' },
      { term: 'infection rate', means: 'infections divided by operations, usually shown as a percent' },
      { term: 'speaking up', means: 'raising a concern aloud, early and without blame' },
    ],
    homework: {
      deed: 'Calculate an infection-style rate and write a speak-up script',
      how: "1. Pick a count from your own life (missed free throws, late buses, laundry mishaps) out of a total, over at least 20 tries. 2. Work out the rate as a percent and write it with the numbers. 3. Write one line on why one bad week could mislead you. 4. Write a three-sentence speak-up script (fact, concern, request) for a safety risk you might see at school or work. 5. Say it aloud once. Keep the page.",
    },
  },
  // ───────────────────────────── Lesson 13
  {
    id: 'st201-13',
    title: 'Project: plan your sterile technique portfolio',
    minutes: 13,
    goals: [
      'Choose four sterile-technique skills and write each as a clear checklist',
      'Say what you may and may not practice at home, and why',
      'Set a plan of four sittings with a result you can show',
    ],
    steps: [
      {
        say: 'This is the last unit. You will build something real and keep it: a competency portfolio, a folder that shows you can do sterile technique.',
        board: {
          title: 'ST 201 · Lesson 13: Plan the project',
          lines: ['What a competency portfolio is', 'Four skills, each a checklist', 'What is safe to practice at home', 'Your four-sitting plan'],
        },
      },
      { say: 'Hospitals keep a competency file for each employee. It lists the skills the person has shown, who watched, and when. You will make your own.' },
      { say: 'Yours is a student version, and an honest one. It shows what you practiced and how it was checked. It never says you are certified.' },
      {
        say: 'Your portfolio holds four skills, each with a written checklist, a practice record and a score. Here is a good set for this class.',
        board: {
          title: 'The four skills',
          lines: ['1. A 20-second soap-and-water handwash', '2. Closed gloving, with ordinary clean gloves', '3. Opening a peel pack and presenting its contents', '4. Calling a break aloud, in three parts'],
        },
      },
      { say: 'Before you begin, wash your hands and clear a table. A tidy, well-lit space makes every practice better and every video clearer.' },
      { say: 'Why these four? Each is a small act you have practiced in this class, each can be watched and scored, and each carries over to any job in health care.' },
      {
        check: {
          ask: 'Which of these is safe homework for a student with no license?',
          replies: ['Giving a friend a shot to practice', 'Practicing closed gloving with clean disposable gloves on your own hands', 'Cleaning a cut on a neighbor', 'Opening a real sterile surgical tray'],
          right: 1,
          why: 'You practice on yourself and on objects, never on another person’s body, and never with real sterile surgical supplies. Gloves on your own hands are safe.',
        },
      },
      { say: 'Safety rules for the whole project: no practice on another person, no needles or blades, no hazardous chemicals, and no claim that you are sterile.' },
      { say: 'Soap, water, clean gloves and a long-sleeved shirt for the gown are enough. Your items are clean, not sterile. You practice movement and order.' },
      {
        say: 'Now the checklist, which is the heart of the project. A good checklist step can be seen. Someone watching can say yes or no without guessing.',
        board: {
          title: 'A good checklist step',
          lines: ['Starts with a verb: "Wash for 20 seconds."', 'One action per step; no "and"', 'Seen, not felt: "Fingertips stay above elbows."', 'Has a clear yes or no'],
        },
      },
      {
        check: {
          ask: 'Which checklist step is written best for an observer?',
          replies: ['Be careful with the glove', 'Keep bare skin off the outside of the glove', 'Make sure the process feels clean', 'Try to avoid mistakes'],
          right: 1,
          why: 'An observer can see whether bare skin touched the outside of a glove. The other lines are feelings or hopes, and nobody could score them.',
        },
      },
      { say: 'Then the plan. You have four sittings of homework, one for each stage. The first is today’s: choose your skills and write the checklists.' },
      {
        say: 'Here is the whole project, so you see where you are going. Each lesson from here is one step of it.',
        board: {
          title: 'The four sittings',
          lines: ['13 Plan: four skills, four checklists, a schedule', '14 Do: write procedure cards; practice and film', '15 Check: a helper scores you; fix the gaps', '16 Show: assemble it, then a résumé line'],
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in a few sentences. Name your four skills, say who will watch and score you (a friend or family member), and say when you will do each sitting. Keep to safe practice only.',
          starter: 'I will do some practice and see how it goes.',
          tests: [
            { name: '40–120 words', words: [40, 120] },
            { name: 'Names handwashing', uses: 'hand', flags: 'i' },
            { name: 'Names gloving', uses: 'glov', flags: 'i' },
            { name: 'Names a peel pack or package', uses: 'peel|pack|packet|pouch', flags: 'i' },
            { name: 'Names a break call', uses: 'break', flags: 'i' },
            { name: 'Says who will watch', uses: 'friend|family|parent|helper|sister|brother|classmate|roommate|observer', flags: 'i' },
            { name: 'Says when', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|week|evening|morning|day', flags: 'i' },
          ],
          hints: [
            'Start with the four skills: handwash, closed gloving, a peel pack, a break call.',
            'Name the person who will watch you and score a checklist.',
            'Say when each of the four sittings will happen, for example one a day this week.',
          ],
          solution: 'My four skills are a 20-second handwash, closed gloving with clean disposable gloves, opening a peel pack and presenting it, and calling a break in three parts. My sister will watch me and score each checklist. I will write the checklists tonight, practice and film on Wednesday, get scored on Friday, and finish the folder on Sunday.',
          review: 'Look for the four named skills, an observer named, and real days for each step, with practice only on himself and clean objects.',
          after: 'A plan with names and days is already half done.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence on what you want a future employer to see when they open your folder.',
          example: 'I want them to see that I can do small things carefully and check my own work.',
        },
      },
      { pause: PAUSE },
      { say: 'Do the plan tonight. A project that has a date and a witness is one that gets finished.' },
    ],
    recap: [
      'A competency portfolio shows skills you have practiced, how they were checked, and by whom. Yours is honest: practice, not certification.',
      'Choose four skills: handwash, closed gloving, a peel pack, and a break call. Each gets a checklist.',
      'A good checklist step starts with a verb, is one action, and can be seen and scored yes or no.',
      'Practice only on yourself and clean objects: no other person’s body, no needles or blades, no sterile claims.',
    ],
    words: [
      { term: 'competency', means: 'a skill you have been shown to do correctly, with someone watching' },
      { term: 'checklist', means: 'a list of seen, yes-or-no steps for doing a task' },
      { term: 'observer', means: 'the person who watches you and scores the checklist' },
      { term: 'portfolio', means: 'a folder of work that shows what you can do' },
      { term: 'practice record', means: 'a dated note of what you practiced and how it went' },
    ],
    homework: {
      deed: 'Project step 1: write four checklists and a four-sitting plan',
      how: "1. Make one page per skill: handwash, closed gloving, peel pack, break call. 2. On each, write 5 to 8 steps, each a verb, one action, and visible. 3. Choose your observer (a friend or family member) and ask them. 4. Write your four sitting dates on a plan page. 5. Put the pages in a folder and label it with your name and the date. Keep it, this is your project.",
      link: 'https://www.cdc.gov/clean-hands/',
    },
  },

  // ───────────────────────────── Lesson 14
  {
    id: 'st201-14',
    title: 'Project: practice, film and make procedure cards',
    minutes: 13,
    goals: [
      'Turn a checklist into a clear one-page procedure card',
      'Practice each skill slowly and film it from a useful angle',
      'Keep a dated practice record that shows what you learned',
    ],
    steps: [
      {
        say: 'You have your checklists. Today is the doing. You turn them into cards, practice each skill, and film yourself so there is something to look back at.',
        board: {
          title: 'ST 201 · Lesson 14: Do the project',
          lines: ['From checklist to procedure card', 'Practice slowly, then film', 'A practice record that tells the truth', 'Common traps'],
        },
      },
      { say: 'A procedure card is one page a coworker could follow. It has the name, the purpose, what you need, the steps in order, and the common mistakes.' },
      {
        say: 'Keep it short. If a card fills two pages, nobody reads it in the moment. One page, big enough to read from an arm’s length.',
        board: {
          title: 'A procedure card',
          lines: ['Title and purpose in one line', 'Supplies: gloves, soap, a timer, a packet', 'Steps 1 to 8, each a verb and one action', 'Watch for: the two mistakes most likely here', 'Date written and your name'],
        },
      },
      { say: 'Read each card aloud once before you use it. A step that sounds odd out loud is usually a step that is written badly.' },
      { say: 'Practice slowly. Speed comes later, and it comes from doing the right thing the same way many times, not from rushing.' },
      { say: 'Film it from the front, with your hands and the object in view, in good light. If a step cannot be seen on video, an observer cannot score it.' },
      {
        check: {
          ask: 'You film closed gloving, but the video shows only your face and chest. What is the best fix?',
          replies: ['Keep it, the face shows effort', 'Move the camera so your hands, cuffs and the gloves are all in view', 'Film only the box of gloves', 'Skip filming'],
          right: 1,
          why: 'A video is evidence only if the steps can be seen. The hands, cuffs and gloves must be in frame from start to finish.',
        },
      },
      { say: 'Now the practice record. For each practice you write the date, what you did, what went wrong, and what you will change. Honest beats impressive.' },
      {
        lab: {
          title: 'Run a checklist on a model',
          at: 0,
          intro: 'Come to the demonstration table. I will do the closed gloving drill from your checklist, and you are the observer. Score each step as you see it.',
          steps: [
            {
              do: 'Watch step 1: hands inside the gown cuffs',
              see: 'Her fingers stay inside the cuffs the whole time. You tick yes.',
            },
            {
              do: 'Watch step 2: picking up the glove',
              ask: 'She pulls a fingertip out of the cuff to straighten the glove. How do you score the step?',
              replies: ['Yes, it was quick', 'No: bare skin left the cuff, which is a break', 'Yes, it is a small thing'],
              right: 1,
              why: 'Bare skin outside the cuff breaks sterility. The checklist step is no, and a note shows exactly what happened.',
            },
            {
              do: 'Watch step 3: cuff over the gown cuff',
              see: 'The glove cuff covers the gown cuff fully and sits snug. Yes.',
            },
            {
              do: 'Write the note for the miss',
              ask: 'Which note will help her most?',
              replies: ['Careless', 'Step 2: fingertip out of cuff; fix: pull glove with hand inside', 'Needs more practice'],
              right: 1,
              why: 'A useful note says which step, what you saw, and what to do instead. Labels like careless teach nothing.',
            },
          ],
          record: 'In your own words: write what a good observer note looks like, using the three parts you saw.',
          after: 'That is how a coach watches. See it, score it, say what to change.',
        },
      },
      { say: 'Good light matters too. Face a window or a lamp, and keep the camera steady on a stack of books so both hands stay in view.' },
      {
        check: {
          ask: 'You practiced a skill once, it went well, and you stop. What is the better plan?',
          replies: ['Stop; once is enough', 'Repeat it at least three times, slowly, and record each', 'Practice only the easy steps', 'Repeat it as fast as you can'],
          right: 1,
          why: 'One good try may be luck. Several slow repetitions build a habit, and the record shows whether it holds.',
        },
      },
      { say: 'Practice each skill at least three times, with a rest between. Your hands learn the order by repetition, but only if each repetition is careful.' },
      {
        say: 'Watch for traps. Practicing while tired makes errors you then copy. Filming only your best take hides your real habits. Keep every take.',
        board: {
          title: 'Common traps',
          lines: ['Practicing fast, so errors are practiced too', 'Keeping only the best take', 'Writing "good" without saying what you did', 'Skipping the record because nothing went wrong'],
        },
      },
      {
        explain: {
          ask: 'Explain why it helps to keep the bad takes and write down what went wrong.',
          look: ['mistake', 'learn', 'habit', 'honest', 'improve'],
          model: 'The bad takes show your real habits and exactly where the errors are. Writing down what went wrong tells you what to change next time, so you improve instead of just repeating.',
        },
      },
      {
        say: 'Name your files so you can find them. Use the skill, the date and the take number, such as gloving-0612-take2.',
        board: {
          title: 'Keep your files tidy',
          lines: ['Skill, date and take: gloving-0612-take2', 'One folder for videos, one for cards', 'Back them up to a second place', 'Never post video of other people without asking'],
        },
      },
      { pause: PAUSE },
      { say: 'When your cards are made and your videos are saved, you are ready for the part that changes you: letting someone else check your work.' },
    ],
    recap: [
      'A procedure card is one page: title, supplies, numbered steps that are each one visible action, and the common mistakes.',
      'Practice slowly and film from the front with hands and cuffs in view. Keep every take, not just the best.',
      'A practice record gives the date, what you did, what went wrong and what you will change.',
      'A good observer note names the step, what was seen, and the fix. Never just a label.',
    ],
    words: [
      { term: 'procedure card', means: 'a one-page, step-by-step guide to doing a task' },
      { term: 'take', means: 'one recording of a practice attempt' },
      { term: 'observer note', means: 'a comment naming the step, what was seen, and what to do instead' },
      { term: 'repetition', means: 'doing a skill again so the order becomes a habit' },
      { term: 'evidence', means: 'something that shows a skill was done, such as a video or a signed checklist' },
    ],
    homework: {
      deed: 'Project step 2: make four cards, film each skill, log your practice',
      how: "1. Turn each checklist into a one-page procedure card with supplies and the two likeliest mistakes. 2. Practice each skill at least three times, slowly, on yourself and clean items only. 3. Film one take of each from the front, with hands in view, keeping bad takes too. 4. For each practice, write a record line: date, what went wrong, what you will change. 5. Save the videos and the cards in your folder. Do not use needles, blades or another person.",
    },
  },

  // ───────────────────────────── Lesson 15
  {
    id: 'st201-15',
    title: 'Project: get checked, score it and improve',
    minutes: 13,
    goals: [
      'Have an observer score you on a checklist and take the feedback well',
      'Work out your score and find the step that fails most',
      'Fix the weakest step and show the change',
    ],
    steps: [
      {
        say: 'You can see your own mistakes, but not all of them. Today another person watches you, scores you, and you improve what you find.',
        board: {
          title: 'ST 201 · Lesson 15: Check and improve',
          lines: ['An observer scores a run', 'Your score, as a percent', 'The step that fails most', 'Fix and rerun'],
        },
      },
      { say: 'Real competency checks work this way. A trained observer watches with a checklist and signs only what they saw done correctly.' },
      { say: 'Set up the same way every time: same table, same supplies, same light. Then a change in your score means a change in you, not the room.' },
      { say: 'Brief your helper first. Show the card, say that you want honest scores, and say that a no is useful, not rude. Give them a pen.' },
      {
        say: 'During the run, the observer stays quiet. They tick yes or no on every step and write a short note for every no. You do not argue.',
        board: {
          title: 'A scored run',
          lines: ['Observer reads each step, ticks yes or no', 'A note for each no: step, what was seen, the fix', 'You do not explain or defend during the run', 'Score = steps right ÷ steps total × 100'],
        },
      },
      {
        check: {
          ask: 'Your helper marks a step "no" and writes a note. What is the best response?',
          replies: ['Explain why it was almost right', 'Read the note, thank them, and plan the change', 'Ask them to change it to yes', 'Skip that step next time'],
          right: 1,
          why: 'The point of a check is to find what you cannot see yourself. Take the note, thank the person, and plan the fix.',
        },
      },
      { say: 'Pick the observer well. Someone patient, with time, who will say what they actually see. A friend who only says "great" is no help.' },
      {
        check: {
          ask: 'Which helper will give you the most useful check?',
          replies: ['One who says everything looks great', 'One who ticks yes or no per step and writes why for each no', 'One who watches from another room', 'One who is in a hurry'],
          right: 1,
          why: 'A step-by-step yes or no with a reason for each no gives you something to fix. Praise or distance does not.',
        },
      },
      { say: 'Why does a second person matter? We see what we expect to see. After many repetitions your own eyes skip right over your habits.' },
      { say: 'Now the score. If you pass 17 of 20 steps, that is 17 ÷ 20, or 85 percent. Write the score and the date at the top of the sheet.' },
      {
        solve: {
          title: 'Run one against run three',
          prompt: 'On your first scored run you pass 14 of 20 checklist steps. On your third run you pass 19 of 20. By how many percentage points did your score rise?',
          answer: 25,
          hints: [
            'Turn each into a percent: 14 ÷ 20 and 19 ÷ 20, each times 100.',
            '14 of 20 is 70 percent and 19 of 20 is 95 percent. Subtract.',
          ],
          solution: '14 ÷ 20 = 70%. 19 ÷ 20 = 95%. The rise is 95 − 70 = 25 percentage points.',
          after: 'Twenty-five points is real progress. Keep both sheets: the first one shows where you started.',
        },
      },
      {
        say: 'Now find the pattern. Tally your no marks across all runs. The step with the most is the one to fix first, not the one that feels worst.',
        board: {
          title: 'Fix one thing at a time',
          lines: ['Tally every no across all runs', 'The step with the most no marks goes first', 'Write the fix in one sentence', 'Rerun just that step, then the whole skill'],
        },
      },
      {
        lab: {
          title: 'Audit a run and pick the fix',
          at: 0,
          intro: 'Come to the demonstration table. Here are three scored sheets from a student who did the peel-pack skill. Find the pattern and choose the fix.',
          steps: [
            {
              do: 'Read sheet one',
              see: 'Of eight steps, seven are yes. The no is step 5: she touched the inside of the pouch while peeling it.',
            },
            {
              do: 'Read sheet two',
              see: 'Seven of eight again. The no is step 5 again, with the same note about touching the inside.',
            },
            {
              do: 'Read sheet three',
              ask: 'Sheet three also has one no, at step 5. What is the best next step?',
              replies: ['Do the whole skill again quickly', 'Write the fix for step 5 and rerun just that step slowly', 'Drop step 5 from the checklist'],
              right: 1,
              why: 'Three runs fail the same step. That is a habit. Fix it directly, rehearse that one step, then run the whole skill.',
            },
            {
              do: 'Choose the fix wording',
              ask: 'Which fix is written best?',
              replies: ['Try harder at step 5', 'Hold the pouch by the outer edges and peel the sides apart without touching the inside', 'Be more careful'],
              right: 1,
              why: 'A good fix says exactly what to do differently and can be checked. Trying harder cannot be seen.',
            },
          ],
          record: 'In your own words: write the fix you would choose for your own weakest step.',
          after: 'That is a quality loop: score, find the pattern, fix, rerun. Hospitals run it all the time.',
        },
      },
      {
        note: {
          prompt: 'Write the step you expect to be your weakest, and one sentence on how you will fix it.',
          example: 'Closed gloving, step 2. I will pull the glove up with my hand still inside the sleeve.',
        },
      },
      { say: 'Do the rerun on a different day if you can. A skill that holds up after a night’s sleep is a skill you really have.' },
      {
        say: 'Last, plan what goes in the folder. Gather your first and your last scored sheet for each skill, the notes, and your fixes in writing.',
        board: {
          title: 'What to save from today',
          lines: ['First scored sheet for each skill', 'Latest scored sheet for each skill', 'The tally of no marks and the fix you chose', 'The date of every run'],
        },
      },
      { pause: PAUSE },
      { say: 'Keep the first sheet and the last. Together they show how you work, and that is worth more to an employer than a perfect first try.' },
    ],
    recap: [
      'Have a helper score each skill: yes or no on every step, with a note for every no.',
      'Score = steps right ÷ steps total × 100. Keep your first sheet and your last to show progress.',
      'Tally the no marks across runs and fix the step that fails most, in one clear sentence.',
      'Take feedback with thanks, rerun the weak step slowly, then the whole skill.',
    ],
    words: [
      { term: 'scored run', means: 'one attempt at a skill checked step by step by an observer' },
      { term: 'percentage point', means: 'one unit on a percent scale, used to describe a rise or fall' },
      { term: 'tally', means: 'a count made by marking each occurrence' },
      { term: 'quality loop', means: 'score, find the pattern, fix, and check again' },
      { term: 'feedback', means: 'information from another person about how you did' },
    ],
    homework: {
      deed: 'Project step 3: get scored by a helper, fix your weakest step',
      how: "1. Ask your helper to watch you do each of the four skills once, scoring your checklist yes or no with a note for each no. 2. Work out each score as a percent. 3. Tally your no marks and write the fix for the most common one. 4. Practice that step slowly five times, then do the whole skill again with your helper scoring. 5. Put both sheets and the new score in your folder, with the date.",
    },
  },

  // ───────────────────────────── Lesson 16
  {
    id: 'st201-16',
    title: 'Project: finish, show it and name it honestly',
    minutes: 13,
    goals: [
      'Assemble the portfolio into a clear folder with a one-page summary',
      'Write an honest résumé line and answer an interview question about it',
      'Say what to learn and do next on the way into the operating room',
    ],
    steps: [
      {
        say: 'You have cards, videos, scored sheets and a better second score. Today you finish the folder and learn how to show it truthfully.',
        board: {
          title: 'ST 201 · Lesson 16: Finish and show it',
          lines: ['Assemble the folder', 'The one-page summary', 'A résumé line and an interview answer', 'What to learn next'],
        },
      },
      {
        say: 'Order matters, because a busy person will give your folder two minutes. Put the summary first, then the evidence.',
        board: {
          title: 'The folder, in order',
          lines: ['1. One-page summary with your name and dates', '2. Four procedure cards', '3. Scored sheets: your first and your latest of each', '4. Practice record with the fixes you made', '5. Video clips, named and dated'],
        },
      },
      { say: 'The summary says what you did in about six lines: four skills, how many runs, who scored you, and your first and last scores.' },
      { say: 'Then check it for gaps. Is every skill there, with a card, a first sheet and a latest sheet? A folder with holes looks rushed.' },
      { say: 'Write numbers, not adjectives. "Handwash score rose from 70 to 95 percent over three scored runs" says more than "I improved a lot."' },
      {
        check: {
          ask: 'Which summary line is strongest?',
          replies: ['I am great at sterile technique', 'Closed gloving scored 14 of 20, then 19 of 20 after fixing step 2', 'I worked really hard on all of it', 'Everything went well'],
          right: 1,
          why: 'It gives numbers, names the skill and shows what changed. The others are opinions nobody can check.',
        },
      },
      { say: 'Honesty is the whole point. Employers check what you claim, and a stretched claim around sterile work is a safety problem, not a style problem.' },
      {
        say: 'On a résumé, say what you did and how it was checked. Use plain verbs: practiced, documented, scored, improved. Never write certified or qualified.',
        board: {
          title: 'A résumé line',
          lines: ['Practiced and documented four infection-control skills', 'Scored by an observer on written checklists', 'Raised closed-gloving score from 70% to 95%', 'Self-directed infection-control practice project', 'Do not write: certified, trained, or sterile-qualified'],
        },
      },
      {
        check: {
          ask: 'You finish the project. Which résumé wording is honest?',
          replies: ['Certified in sterile technique', 'Qualified surgical technologist', 'Practiced four sterile-technique skills with observer-scored checklists', 'Experienced in operating room work'],
          right: 2,
          why: 'It says what you did and how it was checked. The others claim a credential or experience you do not have.',
        },
      },
      { say: 'An interviewer may ask about a time you got feedback. Your project is the answer: what happened, what you changed, and what came of it.' },
      {
        code: {
          title: 'Write the interview answer',
          kind: 'write',
          prompt: 'Answer: "Tell me about a time you improved a skill after feedback." Use your project. Say what the problem was, what you changed, and the result with numbers. Be honest and brief.',
          starter: 'I am a fast learner and I always do well when people give me feedback.',
          tests: [
            { name: '45–120 words', words: [45, 120] },
            { name: 'Names the project or a skill', uses: 'glov|hand|peel|pack|break|portfolio|checklist', flags: 'i' },
            { name: 'Names the feedback or observer', uses: 'observer|helper|feedback|scored|watched|noted', flags: 'i' },
            { name: 'Says what was changed', uses: 'chang|fix|practic|rerun|adjust', flags: 'i' },
            { name: 'Gives numbers', uses: '\\b\\d+\\b' },
            { name: 'No overclaiming', lacks: 'certified|expert|perfect|qualified|always', flags: 'i' },
          ],
          hints: [
            'Start with the situation: in my sterile technique project, my helper scored my closed gloving.',
            'Say what the score showed and what step failed.',
            'End with what you changed and the new score, with numbers.',
          ],
          solution: 'In my sterile technique course project, my sister scored me on closed gloving with a checklist. My first run passed 14 of 20 steps, and she noted that I pulled a fingertip out of the cuff. I wrote a fix, practiced that step five times, and ran it again. My third run passed 19 of 20 steps. I kept both sheets in my portfolio to show the change.',
          review: 'Look for a real situation, the observer’s feedback, a specific change, a result in numbers, and no overclaiming such as certified, expert or perfect.',
          after: 'That answer is honest, specific and short. An interviewer will remember it.',
        },
      },
      {
        say: 'What next? Many surgical technologists finish an accredited program, then take a national exam for a credential called CST.',
        board: {
          title: 'What comes next',
          lines: ['ST 202: instruments, passing, sutures, counts', 'ST 301 and 302: procedures, the team, certification', 'An accredited surgical technology program', 'The national exam for the CST credential', 'Check your state and employer’s rules'],
        },
      },
      { say: 'Before you apply, check what your state and employer require. Rules vary; a school advisor or the national board’s website is the best source.' },
      {
        note: {
          prompt: 'Write three sentences: what you learned in this project, what you will keep doing, and the next class or step you will take.',
          example: 'I learned that a second pair of eyes finds what I miss. I will keep scoring my own practice. Next I will take ST 202.',
        },
      },
      { say: 'Show it to someone this week: a teacher, a relative, a mentor. Say what you did, hand over the folder, and ask what they would add.' },
      { pause: PAUSE },
      { say: 'You started this class not knowing what sterile meant. You now have a folder that shows you can do the work and check it. Be proud of that.' },
    ],
    recap: [
      'Put the one-page summary first, then cards, scored sheets, the practice record and video clips.',
      'Use numbers, not adjectives: scores, number of runs, and what you changed.',
      'On a résumé write practiced, documented, scored. Never write certified, qualified or experienced.',
      'The next steps: ST 202 and the later classes, an accredited program and the national CST exam. Check your state and employer.',
    ],
    words: [
      { term: 'summary page', means: 'a one-page overview that opens a portfolio' },
      { term: 'overclaiming', means: 'saying you have a credential or experience you do not have' },
      { term: 'accredited program', means: 'a school course approved by an outside body that checks its quality' },
      { term: 'CST', means: 'Certified Surgical Technologist, a credential earned by passing a national exam' },
      { term: 'interview answer', means: 'a short, true story told in three parts: situation, change, result' },
    ],
    homework: {
      deed: 'Project step 4: finish the folder, write the résumé line and the answer',
      how: "1. Write a one-page summary: your four skills, number of runs, who scored you, and first and last scores. 2. Put your folder in order: summary, cards, first and last scored sheets, practice record, video clips. 3. Write one honest résumé line and one interview answer, three parts with numbers. 4. Say your answer aloud once to a person or your phone. 5. Look up your state and the national board for what a surgical technologist needs. Keep the folder.",
      link: 'https://www.nbstsa.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A set of instruments is wrapped and has gone through a steam cycle. The tape on the outside has changed color. What does that tell you?',
    replies: ['The pack went through steam heat, but not that the inside was sterilized', 'Everything inside is certainly sterile', 'The pack can be stored indefinitely', 'The load passed its spore test'],
    right: 0,
    why: 'External tape only shows a pack was exposed to steam heat. Proof comes from internal indicators and the biological test, and the wrap must be intact.',
  },
  {
    ask: 'Why is a scalpel, a suture needle or an implant sterilized rather than just disinfected?',
    replies: ['They are expensive', 'They are made of metal', 'They enter tissue or blood, so they are critical items', 'They are used only once'],
    right: 2,
    why: 'Items that enter sterile tissue or the bloodstream are critical. Any living germ left on them can go straight into the patient.',
  },
  {
    ask: 'Why must instruments be washed before they are put in the autoclave?',
    replies: ['Soap kills spores', 'Dried soil shields germs, and steam cannot kill what it cannot touch', 'Steam only works on wet instruments', 'Wet instruments need less time'],
    right: 1,
    why: 'Blood and tissue form a shield over germs. Steam must contact every surface, so soil must be removed first.',
  },
  {
    ask: 'A spore population has a D-value of 2 minutes at a set temperature. How long does a six-log reduction take?',
    replies: ['3 minutes', '6 minutes', '8 minutes', '12 minutes'],
    right: 3,
    why: 'Each log takes one D-value. Six logs at 2 minutes each is 12 minutes.',
  },
  {
    ask: 'During a surgical scrub, which way should your hands be held while rinsing?',
    replies: ['Down, so water drips off the fingers', 'Flat on the sink edge', 'Up, with fingertips higher than the elbows', 'Folded together at your chest'],
    right: 2,
    why: 'Water runs down the arm, carrying germs from the fingertips toward the elbows and away from the cleanest area.',
  },
  {
    ask: 'Which part of a sterile gown is considered sterile?',
    replies: ['The front from chest to table level and the sleeves', 'The whole gown, front and back', 'The neckline and shoulders', 'Everything below the waist'],
    right: 0,
    why: 'Only the front from chest to table level, and the sleeves from two inches above the elbow down to the cuff, stay in the sterile area. The back, neckline, shoulders and underarms are not.',
  },
  {
    ask: 'Why does the circulating nurse tie the back of your gown?',
    replies: ['It is faster for her', 'The back and ties are not sterile, so a nonsterile person handles them', 'Sterile people may not tie anything', 'To save the gown from being wrinkled'],
    right: 1,
    why: 'You cannot reach behind yourself without risking a glove. The back is outside the sterile zone, so someone who is not sterile ties it.',
  },
  {
    ask: 'A wrapped tray is being opened. Which flap does the circulating nurse open first?',
    replies: ['The near flap', 'Either side flap', 'The far flap', 'It does not matter'],
    right: 2,
    why: 'Far flap first keeps her arm from reaching across the contents. The near flap is last and is opened toward her.',
  },
  {
    ask: 'Saline soaks a spot on a draped back table. What is the correct response?',
    replies: ['Treat the wet area and what sat on it as contaminated, and follow policy', 'Dry it with a sterile towel and carry on', 'Move the instruments away and leave the drape', 'Ignore it if the instruments are metal'],
    right: 0,
    why: 'Moisture wicks germs through a drape from below. A wet area is contaminated, so it and the items on it are replaced as the facility requires.',
  },
  {
    ask: 'You notice a pinhole in your outer glove. What do you do?',
    replies: ['Finish the step, then see', 'Cover the hole with a finger', 'Pull the sleeve down over it', 'Say so and change the glove now, then report any injury'],
    right: 3,
    why: 'Any hole breaks sterility both ways. The glove is changed at once, and if skin was broken, the exposure plan applies.',
  },
  {
    ask: 'A tech places three peel pouches flat in a stack in the autoclave. What is the best correction?',
    replies: ['Leave them to save space', 'Stand them on edge in a rack, paper facing plastic', 'Put them in a closed box', 'Stack them plastic to plastic'],
    right: 1,
    why: 'Steam passes through the paper side and water must drain, so pouches stand on edge in a rack with paper facing plastic.',
  },
  {
    ask: 'A tray comes out with a damp wrap, though its tape changed color. What is the right call?',
    replies: ['Use it, since the tape changed', 'Dry the wrap with a towel and use it', 'Tape over the damp patch', 'It is not sterile: reprocess it and look for the cause'],
    right: 3,
    why: 'A damp wrap lets germs wick through, whatever the tape shows. The pack is reprocessed and the loading, cooling or drying is checked.',
  },
  {
    ask: 'A load carries 10,000 spores with a D-value of 1.5 minutes. How long to bring the count down to 1 survivor?',
    replies: ['6 minutes', '4 minutes', '15 minutes', '1.5 minutes'],
    right: 0,
    why: 'From 10,000 to 1 is four logs, and each log takes one D-value: 4 × 1.5 = 6 minutes.',
  },
  {
    ask: 'During closed gloving you pull a bare fingertip out through the cuff. What do you do?',
    replies: ['Pull the glove up quickly and carry on', 'Wipe the fingertip with alcohol', 'Say so and replace the contaminated gown and gloves', 'Wait to see if anyone notices'],
    right: 2,
    why: 'Bare skin on a cuff or glove contaminates it, and nothing wipes it clean. You call it and change the gown and gloves.',
  },
  {
    ask: 'You check the case cart against the preference card and a size 3-0 suture is missing. When do you ask for it?',
    replies: ['When the surgeon asks for it', 'After the first incision', 'Never; use a similar one', 'Now, before the patient is brought in'],
    right: 3,
    why: 'A missing item is easy to fix before the patient comes and risky to hunt for during surgery.',
  },
  {
    ask: 'A used scalpel blade must come off its handle. What is the safe method?',
    replies: ['Pull it off with your fingers quickly', 'Hand the knife to a coworker to take off', 'Leave it on and drop the handle in the tray', 'Use a blade remover or hemostat, point away, then the sharps container'],
    right: 3,
    why: 'Fingers never touch a used blade. A tool holds it, the point faces away from everyone, and it goes into the sharps container.',
  },
  {
    ask: 'The last negative biological test was load 40. Load 48 tested positive. How many loads are recalled, counting the failed one?',
    replies: ['8', '10', '7', '9'],
    right: 0,
    why: 'Loads 41 through 48 inclusive: 48 − 41 + 1 = 8. The count includes both ends.',
  },
  {
    ask: 'A hospital did 200 hernia repairs in a quarter and 4 patients had a surgical site infection. What is the infection rate?',
    replies: ['4 percent', '2 percent', '0.5 percent', '20 percent'],
    right: 1,
    why: 'Rate = 4 ÷ 200 × 100 = 2 percent. A rate compares fairly across different numbers of operations.',
  },
  {
    ask: 'You see a wet drape near the edge of the field. Which is the best way to speak up?',
    replies: ['Say nothing; someone else will notice', 'Tell a coworker later', '"The drape is wet near the edge. I worry it is a break. Can we pause and change it?"', '"Whoever draped this did it wrong."'],
    right: 2,
    why: 'A fact, a concern and a request, said early and without blame. Silence or blame leaves the risk in place.',
  },
  {
    ask: 'Your observer scored your gloving run 14 of 20. What gives the most useful next step?',
    replies: ['Practice more quickly', 'Tally the no marks, find the most common failed step, fix it and rerun', 'Ask the observer to rescore it', 'Drop that skill'],
    right: 1,
    why: 'Find the step that fails most, write one clear fix, rehearse it, then rerun. That is the quality loop.',
  },
];
