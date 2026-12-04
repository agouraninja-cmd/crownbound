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
];
