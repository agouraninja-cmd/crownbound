// ST 202 — Surgical Instruments & Equipment. Professor Tadeusz Kowalczuk, the Operating Room
// (the Teaching Infirmary, Heartsease). Instrument families and names; passing instruments and
// anticipating; sutures, needles and electrosurgery; counts, equipment and safety. Its stations:
// 0 the demonstration table (passing, the electrosurgery unit), 1 the instrument tray (naming
// instruments, the suture packet, the count), 2 the scrub sink (not used here: sterile technique
// is ST 201). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'st202-1',
    title: 'Instrument families and names',
    minutes: 14,
    goals: [
      'Sort instruments into families by what they do',
      'Name the common scalpel blades, scissors, clamps, forceps and retractors',
      'Match a name to the right job and the right tissue',
    ],
    steps: [
      {
        say: "Welcome back. In my first month as a tech, a surgeon said 'Metz' and I handed him the wrong scissors. He waited. I learned names that night.",
        board: {
          title: 'ST 202 · Lesson 1: Instrument families',
          lines: [
            'Learn instruments by what they DO',
            'Families: cut, grasp, clamp, retract, suction',
            'Many names honor the surgeon who designed them',
            'Today: the ones you will hand every day',
          ],
        },
      },
      { say: 'There are thousands of instruments. You do not memorize thousands. You learn the families, and then each instrument is a variation.' },
      {
        say: 'Start with cutting. A scalpel is two parts: a reusable handle, and a disposable blade that slides on. The blade number says its shape.',
        board: {
          title: 'Scalpel blades and handles',
          lines: [
            '#10: curved edge, the general skin blade',
            '#11: pointed, for stabs and tight spots',
            '#15: small curved blade, for small, precise cuts',
            '#20, #22: large curved blades, for big incisions',
            '#3 handle: fits #10, 11, 12, 15 · #4: fits #20 to 25',
          ],
        },
      },
      { say: 'Blades go on and off with a needle holder (you meet it shortly), never your fingers. Grip the blade\'s back edge and slide it on until it clicks.' },
      {
        say: 'Scissors come in two families. Metzenbaum scissors are long and light, with fine blades for delicate tissue. Mayo scissors are heavy, for tough work.',
        board: {
          title: 'Scissors',
          lines: [
            'Metzenbaum ("Metz"): long, light; delicate tissue',
            'Mayo: heavy; straight for sutures, curved for tough tissue',
            'Suture scissors cut only suture, never tissue',
            'Keep each pair to its job: cutting wire or dressings dulls them',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon is dissecting delicate tissue near a bowel loop and asks for scissors. Which pair do you reach for?',
          replies: ['Straight Mayo scissors', 'Metzenbaum scissors', 'Suture scissors', 'Heavy wire cutters'],
          right: 1,
          why: 'Metzenbaum scissors are made for delicate tissue. Mayo scissors are for heavier tissue and suture. Suture scissors are only for suture.',
        },
      },
      {
        say: 'Clamps next. Hemostats clamp small vessels to stop bleeding. They lock with a ratchet, notched teeth in the handles that click shut.',
        board: {
          title: 'Hemostats and clamps',
          lines: [
            'Kelly: medium; grooves across the front half of the jaw',
            'Crile: similar to Kelly; grooves along the whole jaw',
            'Mosquito: the smallest; for tiny vessels',
            'Kocher: heavy, with a tooth at the tip; grips tough tissue',
            'Right-angle: jaws bent 90°; slips behind a vessel',
          ],
        },
      },
      { say: 'The rule of size: the more delicate the tissue, the finer the clamp. A heavy Kocher on a small vessel crushes it. A mosquito on thick fascia slips.' },
      {
        say: 'Forceps, or pickups, hold tissue so the surgeon can cut or stitch it. Toothed ones grip firmly, smooth ones spare tissue. Clamps can grasp too.',
        board: {
          title: 'Forceps and grasping clamps',
          lines: [
            'Toothed (Adson with teeth): skin and tough tissue',
            'Smooth or atraumatic (DeBakey): vessels, bowel',
            'Allis: clamp with small teeth; tough tissue',
            'Babcock: smooth, rounded; bowel and tubes',
            'Towel clamp: holds drapes and cords, not tissue',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon wants to lift a loop of delicate bowel. Which instrument do you offer?',
          replies: ['Toothed Adson forceps', 'A Babcock clamp', 'An Allis clamp with teeth', 'A towel clamp'],
          right: 1,
          why: 'A Babcock has smooth, rounded jaws made to hold bowel without crushing or piercing it. Teeth and towel clamps would damage it.',
        },
      },
      {
        say: 'Retractors hold the wound open. Handheld ones need a person to hold them. Self-retaining ones hold themselves open, so everyone has two free hands.',
        board: {
          title: 'Retractors',
          lines: [
            'Handheld: Army-Navy, Richardson, Deaver',
            'Self-retaining: Weitlaner and Gelpi, small, with a ratchet',
            'Self-retaining: Balfour, a frame for the abdomen',
            'Bigger wound, deeper wound: bigger retractor',
          ],
        },
      },
      { say: 'Suction tips clear blood and fluid. A Yankauer is a rigid tube with a rounded, bulb-shaped tip; a Poole is a tube inside a perforated sleeve.' },
      { say: 'The needle holder, a Mayo-Hegar, holds the curved needle for stitching. It looks like a hemostat, but its jaws are short, strong and cross-hatched.' },
      {
        lab: {
          title: 'Naming instruments at the tray',
          at: 1,
          intro: 'Come over to the instrument tray. Everything is laid out by family. I will describe a job. You choose the instrument.',
          steps: [
            {
              do: 'Pick up the long, light scissors',
              see: 'They are light, with short, slim curved blades on long handles, made to slide under delicate tissue. These are Metzenbaum scissors. The heavy pair beside them are Mayo.',
            },
            {
              do: 'Compare the hemostats on the tray',
              ask: 'The surgeon needs to clamp a very small vessel. Which hemostat is it?',
              replies: ['Kocher', 'Mosquito', 'Kelly'],
              right: 1,
              why: 'A mosquito is the smallest hemostat, made for tiny vessels. A Kelly is for larger vessels and a Kocher is heavy, with teeth, for tough tissue.',
            },
            {
              do: 'Choose a forceps for skin closure',
              ask: 'The surgeon is closing skin and needs forceps to hold the edge. Which one?',
              replies: ['A smooth DeBakey', 'A toothed Adson', 'A Babcock'],
              right: 1,
              why: 'Skin is tough and slippery, so a toothed Adson grips it with little pressure. DeBakey and Babcock are for delicate structures.',
            },
            {
              do: 'Find the tool that holds the needle',
              see: 'The Mayo-Hegar needle holder is short and stout, with cross-hatched jaws and a ratchet. It looks like a hemostat but it is built for gripping a needle.',
            },
          ],
          record: 'In your own words: choose three instruments and write each with its family and its job.',
          after: 'Family first, then name, then job. You will hear all of these in your first week.',
        },
      },
      {
        solve: {
          title: 'Which handle?',
          prompt: 'A surgeon asks for a #15 blade on a handle. Handle #3 takes blades 10, 11, 12 and 15, and handle #4 takes 20 to 25. Which handle number do you load it on?',
          answer: 3,
          hints: [
            'Look at which handle lists blade 15 among the blades it takes.',
            'The #3 handle takes 10, 11, 12 and 15. The #4 takes the large ones, 20 and up.',
          ],
          solution: 'A #15 is a small blade, and the #3 handle takes blades 10, 11, 12 and 15. The #4 handle takes only the larger 20 to 25 blades, so the answer is 3.',
          after: 'Small blades on the #3, large on the #4. A wrong match does not fit at all, which is a useful check.',
        },
      },
      {
        explain: {
          ask: 'Explain why you pick the instrument by what the tissue is, not just by name.',
          look: ['delicate', 'tough', 'crush', 'tissue', 'damage'],
          model: 'Each instrument is built for a kind of tissue. A heavy instrument on delicate tissue crushes or tears it, and a fine one on tough tissue slips or breaks. So the tissue decides which one fits the job.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice handing them. For now, say the names aloud while you read the tray. Your ears learn them faster than your eyes.' },
    ],
    recap: [
      'Learn instruments by family: cutting, clamping, grasping, retracting, suction and needle holding.',
      'Blades fit handles by number: #3 takes 10, 11, 12 and 15, and #4 takes 20 to 25. Load them with a needle holder.',
      'Match the instrument to the tissue: fine for delicate, heavy for tough, smooth jaws for bowel and vessels.',
      'Hemostats range from mosquito (smallest) to Kelly to Kocher (heavy, toothed). A ratchet locks them closed.',
    ],
    words: [
      { term: 'hemostat', means: 'a clamp that locks closed, used to pinch off small vessels' },
      { term: 'ratchet', means: 'the notched lock in a clamp\'s handles that holds it shut' },
      { term: 'Metzenbaum', means: 'long, light scissors for delicate tissue' },
      { term: 'forceps', means: 'tweezer-like tools that hold tissue; also called pickups' },
      { term: 'atraumatic', means: 'made to hold tissue without crushing or piercing it' },
      { term: 'self-retaining retractor', means: 'one that holds a wound open by itself' },
      { term: 'needle holder', means: 'the clamp-like tool that grips a curved needle' },
    ],
    homework: {
      deed: 'Build a 20-card instrument flashcard deck',
      how: "Search images for each instrument named today (Metzenbaum, Mayo, Kelly, Crile, Mosquito, Kocher, right-angle, Adson, DeBakey, Babcock, Allis, towel clamp, Army-Navy, Richardson, Deaver, Weitlaner, Gelpi, Balfour, Yankauer, Poole, Mayo-Hegar — pick 20). Put a picture or sketch on one side of an index card, and its name, family and use on the other. Quiz yourself until you get 15 right in a row.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'st202-2',
    title: 'Passing instruments and anticipating',
    minutes: 14,
    goals: [
      'Pass an instrument so the handle lands in the surgeon\'s palm, ready to use',
      'Pass sharps without hand-to-hand contact when the team uses a neutral zone',
      'Anticipate what comes next by reading the case, the field and the surgeon',
    ],
    steps: [
      {
        say: "A good scrub tech does not wait to be asked. By the time the surgeon's hand opens, the right instrument is already in yours.",
        board: {
          title: 'ST 202 · Lesson 2: Passing and anticipating',
          lines: [
            'The pass: handle to the palm',
            'Passing sharps safely',
            'Calling for instruments',
            'Anticipating: eyes on the field',
          ],
        },
      },
      { say: 'The basic idea of every pass: the surgeon should not have to look. They hold out a hand and the instrument arrives ready to use.' },
      {
        say: 'The handle comes to rest in the surgeon\'s palm, already in the position it will be used, with a firm, clear touch.',
        board: {
          title: 'The basic pass',
          lines: [
            'Surgeon holds out a hand, palm open',
            'Hold clamps and scissors at the box lock, forceps at the tips',
            'Place the handle firmly in the palm',
            'Working end points where it will be used',
            'Curved clamps: curve up, matching the curve of the hand',
          ],
        },
      },
      { say: 'The firm touch matters. If the surgeon is looking at the wound and feels nothing, the instrument may slip away. Make sure the hand closes on it.' },
      { say: 'Say nothing fancy when you pass. A quiet pass, with the name only if the surgeon did not look, keeps the room calm and the team focused.' },
      { say: 'A ring-handled clamp or scissors is held at the box lock, rings toward the surgeon, so the rings land in the palm, tips pointed the way they work.' },
      { say: 'Forceps are different. You hold them near the tips, so the surgeon takes the handle like a pencil. Hospitals vary, so learn your own team\'s way.' },
      {
        say: 'Sharps are different. Blades and needles cut the team too. Many hospitals use a neutral zone: you set the sharp in a tray, the surgeon lifts it.',
        board: {
          title: 'Passing sharps',
          lines: [
            'Neutral zone: a basin or mat between you and the surgeon',
            'Say "Scalpel" or "Needle" as you set it down',
            'The sharp edge points away from every hand',
            'Never hand a blade hand to hand unless policy allows',
            'Pick up your own sharps; announce when you do',
          ],
        },
      },
      {
        check: {
          ask: 'You need to hand the surgeon a loaded scalpel and your hospital uses a neutral zone. What do you do?',
          replies: ['Hold the blade and let them take the handle', 'Toss it so they can catch the handle', 'Set it in the neutral zone, say "scalpel", and let them lift it', 'Leave it on the drape near their hand'],
          right: 2,
          why: 'The neutral zone keeps the blade out of any hand, so nobody is cut. Saying the word tells the team where the sharp is.',
        },
      },
      {
        lab: {
          title: 'Practice passing',
          at: 0,
          intro: 'Come to the demonstration table. I will play the surgeon, hand out. You pass: a Kelly, a pair of scissors and a blade. Slowly.',
          steps: [
            {
              do: 'Pass the Kelly clamp',
              ask: 'You hold the Kelly at the box lock. Which way should its curve point as you place it in my palm?',
              replies: ['Down, toward the floor', 'Up, matching the curve of my hand', 'Sideways'],
              right: 1,
              why: 'A curved clamp is used with its curve pointing up, so it is handed that way. The surgeon can then use it without turning it over.',
            },
            {
              do: 'Pass the Metzenbaum scissors',
              see: 'You hold the scissors at the box lock, finger rings toward me. The rings land in my palm and I close my hand on them without looking.',
            },
            {
              do: 'Set the scalpel in the neutral zone',
              see: 'You set it in the neutral-zone tray, edge pointing away from both of us, and say "Scalpel". I pick it up myself. No hand touched the blade.',
            },
            {
              do: 'Take the used instrument back',
              ask: 'The surgeon returns the used clamp. What do you do with it first?',
              replies: ['Wipe it with a moist sponge, check it and set it in its place', 'Drop it in the kick bucket with the sponges', 'Leave it on the drape until it is needed again'],
              right: 0,
              why: 'Wiping off blood and tissue right away keeps the jaws working. Then you check it and return it to its place on the Mayo stand, ready to be found without looking.',
            },
          ],
          record: 'In your own words: write what you should feel in your own hand when a pass goes well.',
          after: 'Slow and exact beats fast and sloppy. Speed comes from doing it right a thousand times.',
        },
      },
      {
        say: 'Now the part that makes a tech good: anticipation. You know the operation, so you know what comes next, and you have it ready before it is asked for.',
        board: {
          title: 'Anticipating',
          lines: [
            'Know the steps of the procedure before the case',
            'Eyes on the field, not on your table',
            'Watch the surgeon\'s hands and the stage of the case',
            'Get the next instrument ready, then pass it when asked',
            'Keep the Mayo stand in order of use',
          ],
        },
      },
      { say: 'Return used instruments to the Mayo stand in their place, so the next time you reach, your hand finds what you expect without looking.' },
      { say: 'After each use, wipe the instrument with a moist sponge to remove blood and tissue. Dried blood makes jaws stick and stops them closing.' },
      { say: 'If a request is unclear, say it back: "Kelly, curved?" Clear speech costs two seconds. Guessing wrong can cost minutes.' },
      {
        check: {
          ask: 'The surgeon has just finished clamping and cutting a vessel and holds out an open hand without looking. What is most likely next?',
          replies: ['A towel clamp', 'A retractor', 'A suction tip', 'A tie or suture to secure the vessel'],
          right: 3,
          why: 'A clamped and cut vessel must be tied or sutured so it does not bleed. A good tech has the tie ready before the hand opens.',
        },
      },
      {
        lab: {
          title: 'Setting the Mayo stand',
          at: 1,
          intro: 'Come over to the instrument tray. You will set up the Mayo stand for the first part of a case. Think about order of use.',
          steps: [
            {
              do: 'Place the scalpel and first instruments',
              see: 'You lay the knife handle with its blade, toothed forceps and two Kelly clamps along the front edge of the stand, handles toward the surgeon\'s side.',
            },
            {
              do: 'Arrange by order of use',
              ask: 'Which should be closest to your hand, the scalpel and tissue forceps or the self-retaining retractor?',
              replies: ['The retractor, since it is biggest', 'The scalpel and forceps, since the case starts with them', 'It does not matter'],
              right: 1,
              why: 'A Mayo stand is arranged in the order you expect to use things. The retractor comes after the incision, so it stays on the back table until then.',
            },
            {
              do: 'Keep sharps in one place',
              see: 'The blade and the needles go in one spot on the stand, the same spot all case. Everyone on the team knows where sharps are.',
            },
          ],
          record: 'In your own words: describe how you would decide what goes on the Mayo and what stays on the back table.',
          after: 'The Mayo is what you will use next. The back table is what you might need later.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a pass in order, then add one habit that helps you anticipate.',
          example: 'Hold near tip, handle to palm, firm touch, curve up. Habit: watch the surgeon\'s hands, not my tray.',
        },
      },
      { pause: PAUSE },
      { say: 'Anticipation is not guessing. It is paying attention so well that the right thing is in your hand before you are asked.' },
    ],
    recap: [
      'A pass puts the handle firmly in the surgeon\'s palm with the working end pointed the way it will be used. Curved clamps pass curve up.',
      'Sharps go in a neutral zone when the team uses one; say the word as you set them down.',
      'Anticipate from knowing the case and watching the field. Wipe instruments after use and keep the Mayo in order of use.',
      'If a request is unclear, say it back. Clear words save time and mistakes.',
    ],
    words: [
      { term: 'pass', means: 'placing an instrument in the surgeon\'s hand so it is ready to use' },
      { term: 'neutral zone', means: 'a tray or mat where sharps are set down instead of handed' },
      { term: 'box lock', means: 'the hinge where the two halves of a clamp or scissors join' },
      { term: 'anticipate', means: 'to have the next instrument ready before it is asked for' },
      { term: 'Mayo stand', means: 'the small tray over the patient holding the instruments in use' },
      { term: 'back table', means: 'the larger table holding instruments for later in the case' },
    ],
    homework: {
      deed: 'Practice passing with a friend using kitchen tools',
      how: "Ask a friend to hold out an open hand without looking at you. Using kitchen scissors, tongs and a butter knife (blunt end first), practice placing each so it lands handle-first in their palm, ready to use. Switch roles. Write down which tool was hardest and how you fixed it.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'st202-3',
    title: 'Sutures, needles and electrosurgery',
    minutes: 14,
    goals: [
      'Read a suture packet: material, size, absorbable or not, and needle',
      'Choose a needle type for the tissue and load it on the needle holder',
      'Use electrosurgery safely: return pad, pencil care and fire risks',
    ],
    steps: [
      {
        say: "Two things close wounds and stop bleeding: stitches and heat. This lesson covers both, and the care each one takes.",
        board: {
          title: 'ST 202 · Lesson 3: Sutures and heat',
          lines: [
            'Suture materials and sizes',
            'Needles: shape and point',
            'Loading the needle holder',
            'Electrosurgery: monopolar, bipolar, safety',
          ],
        },
      },
      { say: 'A suture is a thread, usually with a needle attached. The packet tells you everything: the material, the size, the length and the needle.' },
      {
        say: 'First, absorbable or not. Absorbable sutures dissolve in the body over weeks to months. Nonabsorbable ones stay unless they are removed.',
        board: {
          title: 'Suture materials',
          lines: [
            'Absorbable: gut, polyglactin (Vicryl), poliglecaprone (Monocryl)',
            'Absorbable, long-lasting: polydioxanone (PDS)',
            'Nonabsorbable: nylon, polypropylene, silk, steel wire',
            'Monofilament: one smooth strand; braided: strands woven together',
          ],
        },
      },
      { say: 'Braided sutures are easy to handle and tie, but germs can hide in the weave. Monofilament slips through tissue smoothly. Each has its place.' },
      {
        say: 'Size runs on a strange scale. Zeros mean thin: the more zeros, the finer the thread. 4-0 is thinner than 2-0, and 6-0 is finer still.',
        board: {
          title: 'Suture size',
          lines: [
            '1 and 2: heavy, for strong tissue like fascia',
            '0 (said "oh"), then 2-0, 3-0, 4-0: thinner and thinner',
            '4-0 and 5-0: skin, small vessels, the face',
            '6-0 and finer: very delicate vessels and the eye',
            'More zeros = a thinner thread',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon asks for a 4-0 suture. Which statement is true?',
          replies: ['It is heavier than a 2-0', 'It is thinner than a 2-0', 'It is exactly as thick as a 1', 'The number tells its length'],
          right: 1,
          why: 'With more zeros, the thread is finer. A 4-0 is thinner than a 2-0. Length is printed separately on the packet.',
        },
      },
      {
        say: 'Now the needle. It has three parts: the swage, where the thread attaches, the body, and the point. Most are swaged on, with no eye to thread.',
        board: {
          title: 'Needle points',
          lines: [
            'Taper (round): pierces and spreads; soft tissue, bowel',
            'Cutting: has a cutting edge; tough tissue',
            'Reverse cutting: cutting edge on the outside curve; skin',
            'Curved needles come in 1/4, 3/8, 1/2 and 5/8 circle',
          ],
        },
      },
      { say: 'Round needles pierce without cutting, so they are used where cutting would tear, like bowel. Cutting needles are used on skin, which is tough.' },
      { say: 'The needle holder grips the needle in the flat part of its body, about a third to a half of the way from the swage, with the jaw tips only.' },
      { say: 'You never touch a needle with your fingers. You load it with the holder, and you pass the holder with the needle point away from every hand.' },
      {
        lab: {
          title: 'Reading a suture packet',
          at: 1,
          intro: 'Come over to the instrument tray. I have a suture packet here. Let\'s read it the way you will read a hundred of them.',
          steps: [
            {
              do: 'Read the packet front',
              see: 'It says: 3-0, polyglactin 910, braided, absorbable, 27 inches, with a 3/8 circle reverse cutting needle. Each phrase is a fact you can use.',
            },
            {
              do: 'Decide the tissue',
              ask: 'This 3-0 absorbable braided suture is for a deep layer under the skin. How long will it hold?',
              replies: ['A few days', 'Weeks, until the body absorbs it', 'Forever, since it is braided'],
              right: 1,
              why: 'Polyglactin is absorbable and holds for weeks as the tissue heals, then dissolves. It is chosen when no one needs to remove it.',
            },
            {
              do: 'Load the needle on the holder',
              see: 'You grip the needle in the flat part of its body, about a third of the way from the swage, with the jaw tips only. The ratchet closes on the first click or two: firm, but not enough to bend the needle.',
            },
            {
              do: 'Hold the strand tidy',
              ask: 'The suture trails on the drape. Why do you keep it gathered in your hand?',
              replies: ['So it looks neat', 'So it does not tangle or drag across non-sterile areas', 'To keep it from drying'],
              right: 1,
              why: 'A loose strand catches on instruments and can fall below the table. Keeping it gathered means it arrives clean and untangled.',
            },
          ],
          record: 'In your own words: write what each number or word on the suture packet tells you.',
          after: 'Packet, then tissue, then needle. The surgeon names the suture and you check the packet.',
        },
      },
      {
        say: 'Now heat. Electrosurgery uses electric current to cut tissue and seal vessels. The pencil in the surgeon\'s hand is called the active electrode.',
        board: {
          title: 'Electrosurgery',
          lines: [
            'Monopolar: current from the pencil, through the patient,',
            '   to a return pad stuck on the patient\'s body',
            'Bipolar: current only between the two tips of the forceps',
            'Cut mode: smooth incision · Coag: seals bleeding',
            'Pencil in its holder whenever it is not in use',
          ],
        },
      },
      { say: 'The return pad carries current back to the machine. Put it on clean, dry skin over a large muscle near the site, not over bone, scar or hair.' },
      { say: 'A poorly placed pad can burn the patient where the current leaves. Check the pad, check the cable and confirm it before the case begins.' },
      {
        say: 'Fire is the other danger. Fire needs fuel, oxygen and a spark. The skin prep, the drapes and the oxygen near the airway can supply the first two.',
        board: {
          title: 'The fire triangle in the OR',
          lines: [
            'Fuel: alcohol prep, drapes, gauze',
            'Oxygen: from the anesthesia circuit, near the airway',
            'Ignition: electrosurgery pencil, lasers, light cables',
            'Let the prep dry fully; keep the pencil in its holder',
            'Wet sponges near the airway are safer than dry ones',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon is not using the electrosurgery pencil for a few minutes. Where should it be?',
          replies: ['Laid on the patient\'s drapes', 'In its holder, off the patient', 'Held in the surgeon\'s hand', 'Under the Mayo stand'],
          right: 1,
          why: 'A pencil set on drapes can fire by accident and burn the patient or light the drapes. It lives in its holder when not in use.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do surgeons switch to bipolar forceps near delicate tissue or nerves?',
          look: ['current', 'between', 'tips', 'spread', 'less'],
          model: 'With bipolar, the current passes only between the two tips of the forceps, so it affects a small spot and does not travel through the patient. That makes it safer near delicate tissue.',
        },
      },
      { pause: PAUSE },
      { say: 'Stitches and heat. Know the packet, know the pad, and keep the pencil in its holder. These small habits protect the patient.' },
    ],
    recap: [
      'A suture packet tells you the material, size, whether it absorbs, the length and the needle. More zeros means a thinner thread.',
      'Round needles are for soft tissue and bowel, cutting and reverse cutting for tough tissue and skin. Never touch a needle with fingers.',
      'Monopolar current goes through the patient to a return pad. Bipolar current passes only between the two forceps tips.',
      'Place the return pad on clean, dry skin over a large muscle. Keep the pencil in its holder. Fuel, oxygen and a spark cause a fire.',
    ],
    words: [
      { term: 'absorbable suture', means: 'a thread that dissolves in the body over time' },
      { term: 'monofilament', means: 'a suture made of a single smooth strand' },
      { term: 'swage', means: 'the end of a needle where the thread is attached' },
      { term: 'taper point', means: 'a round needle point that spreads tissue rather than cutting it' },
      { term: 'reverse cutting needle', means: 'a needle with its cutting edge on the outside of the curve, used for skin' },
      { term: 'monopolar', means: 'electrosurgery that runs current through the patient to a return pad' },
      { term: 'bipolar', means: 'electrosurgery where current passes only between the two forceps tips' },
      { term: 'active electrode', means: 'the pencil or tip that delivers the electrosurgical current' },
    ],
    homework: {
      deed: 'Look up and explain three suture packets from real photos',
      how: "Search for images of suture packages from a major maker and find three. For each, copy the size, material, whether it absorbs, and the needle type and size. Then write one sentence on what tissue you think it was designed for and why. Check your reasoning against today's boards.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'st202-4',
    title: 'Counts, equipment and safety',
    minutes: 14,
    goals: [
      'Count sponges, sharps and instruments aloud with the circulator',
      'Say when counts are done and what to do if one is off',
      'Check equipment before the patient arrives and work safely around sharps, radiation and specimens',
    ],
    steps: [
      {
        say: "One mistake makes the evening news: something left inside a patient. The count is how we make sure that never happens.",
        board: {
          title: 'ST 202 · Lesson 4: Counts and safety',
          lines: [
            'What is counted, and when',
            'How a count is done',
            'A count that is wrong',
            'Equipment checks and safe work',
          ],
        },
      },
      { say: 'A retained sponge or instrument is called a never event: it should never happen. A careful count is our main defense against it.' },
      { say: 'We count three kinds of things: sponges, sharps and instruments. Sharps means needles, blades and other small items that cut or pierce.' },
      {
        say: 'You and the circulating nurse count together, out loud, each of you seeing each item. Then it is written down, and both of you agree.',
        board: {
          title: 'When we count',
          lines: [
            'Before the case begins (the initial count)',
            'Whenever new items are added to the field',
            'Before closing a cavity within a cavity, and the wound',
            'At skin closure (the final count)',
            'When either counter is relieved for good',
          ],
        },
      },
      { say: 'Sponges carry an X-ray-visible marker. They come in packs of a set number, and a pack with the wrong number is set aside. Never cut a sponge.' },
      { say: 'A count is never rushed or done from memory. If the surgeon is mid-step, it waits a moment. In a true emergency, policy may call for an X-ray instead.' },
      { say: 'All sponges are counted aloud, one by one, and kept separate from other trash. Used sponges go in the counted bag or holder, never in the general bin.' },
      {
        say: 'During the case, you keep your own count in your head, too. When a sharp goes on, you note it. When it comes back, you note that.',
        board: {
          title: 'How a count is done',
          lines: [
            'Both counters, aloud, each item seen',
            'Add new items to the count as they are opened',
            'Broken item: find and keep every piece',
            'Written on the count sheet; both agree',
            'Never let the count be a rush job',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon is about to begin closing the skin and the circulator says, "Ready to count?" What should you do?',
          replies: ['Say yes after the surgeon finishes', 'Count with her, aloud, before closure continues', 'Skip it, since you tracked everything', 'Count only the sponges'],
          right: 1,
          why: 'The final count happens at the start of skin closure, before it is too late to search. It includes sponges, sharps and instruments, and both of you count aloud.',
        },
      },
      {
        solve: {
          title: 'Does the sponge count match?',
          prompt: 'You started with 10 laparotomy sponges. The circulator opened a pack of 5 more. At the final count: 12 used sponges are in the bag, and 2 unused sponges remain on your table. How many sponges are unaccounted for?',
          answer: 1,
          hints: [
            'First find how many sponges came into the room in total: 10 + 5.',
            'Now add what you can show: 12 used plus 2 unused. Subtract that from the total.',
          ],
          solution: 'Sponges in: 10 + 5 = 15. Sponges accounted for: 12 + 2 = 14. 15 − 14 = 1 sponge is missing. The team must search before closing.',
          after: 'One sponge is one too many. A count that is off is never ignored.',
        },
      },
      {
        say: 'A wrong count is spoken at once. The team searches the field, floor, drapes and trash. If it is not found, an X-ray image is taken.',
        board: {
          title: 'A count that is wrong',
          lines: [
            'Tell the surgeon and the team immediately',
            'Search: field, floor, drapes, kick buckets, trash',
            'Not found? Imaging (X-ray) before the patient leaves',
            'Document it; follow your facility\'s policy',
            'Closing waits for the search; the surgeon decides next steps',
          ],
        },
      },
      {
        lab: {
          title: 'Doing a count',
          at: 1,
          intro: 'Come over to the instrument tray. The circulating nurse is here. We will do a first count together, and then a final count.',
          steps: [
            {
              do: 'Count the sponges with Rosalind',
              see: 'You and Rosalind count the sponges aloud, one by one, each seeing every sponge and saying the number. You both write 10 on the sheet.',
            },
            {
              do: 'Count the sharps and instruments',
              see: 'You count the blades and needles on the tray, then every instrument in the set. The numbers are compared to the set\'s printed list.',
            },
            {
              do: 'Find the final count off by one',
              ask: 'At the final count a needle is missing. What do you do?',
              replies: ['Tell the team at once and search before closing', 'Close the skin and look later', 'Write the number that matches the start'],
              right: 0,
              why: 'A missing needle cannot be assumed gone. You say so now, while the wound is still open and the team can search the field, floor, drapes and trash.',
            },
            {
              do: 'Check a broken instrument',
              ask: 'A small screw falls out of a retractor during the case. What do you do?',
              replies: ['Ignore it, because it is tiny', 'Tell the team, find every piece and keep them together', 'Throw it away and replace the retractor'],
              right: 1,
              why: 'Any broken piece could be in the wound. It is reported, every piece is found and kept, and it is counted with the instruments.',
            },
          ],
          record: 'In your own words: write when counts are done and what you say when a number is off.',
          after: 'Say the number and look at the item. A count only works if you are really counting.',
        },
      },
      {
        say: 'Before the patient ever comes in, you check the equipment. The surgical lights, suction, electrosurgery unit and table all must work.',
        board: {
          title: 'Check before the patient arrives',
          lines: [
            'Lights: focus, handles in place',
            'Suction: on, with tubing and canister connected',
            'Electrosurgery unit: powered, cables intact, pad ready',
            'Table: moves, locks, attachments there',
            'Backup instruments and gloves within reach',
          ],
        },
      },
      {
        say: 'Safety lasts all case. Sharps go to the neutral zone, then the sharps container. Specimens are never lost. Near an X-ray beam, wear lead.',
        board: {
          title: 'Working safely',
          lines: [
            'Sharps: neutral zone, then sharps container; never recap',
            'Radiation: lead apron and thyroid shield; step back',
            'Specimens: keep safe, pass to the circulator to label',
            'Report any needle stick or splash right away',
            'Stay vaccinated for hepatitis B',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon passes you a tissue sample. What is the correct step?',
          replies: ['Put it on the Mayo stand until the end', 'Hand it to the circulator, who labels it as the surgeon says', 'Keep it in your pocket for safety', 'Throw it away with the sponges'],
          right: 1,
          why: 'The circulator labels the specimen with the patient\'s details and its source. It is never kept loose on the field, and never lost.',
        },
      },
      {
        note: {
          prompt: 'Write the five moments when a count is done, and the one thing you would say if a count is off.',
          example: 'Start, added items, before closing, skin closure, relief. If off: "The count is off. We need to search."',
        },
      },
      { pause: PAUSE },
      { say: 'The counts, the checks, the labels: none of it is glamorous. All of it is why the patient goes home whole.' },
    ],
    recap: [
      'Sponges, sharps and instruments are counted aloud by the scrub and the circulator, together, each item seen.',
      'Counts are done at the start, when items are added, before closing a cavity or the wound, at skin closure and at relief.',
      'If a count is off, tell the team at once, search and image if needed. A count that is off is never ignored.',
      'Check lights, suction, the electrosurgery unit and the table before the patient arrives. Report any needle stick right away.',
    ],
    words: [
      { term: 'count', means: 'the aloud check of sponges, sharps and instruments by scrub and circulator' },
      { term: 'sharps', means: 'needles, blades and other items that cut or pierce' },
      { term: 'laparotomy sponge', means: 'a large, thick surgical sponge with an X-ray visible marker' },
      { term: 'specimen', means: 'tissue taken during surgery to be sent for examination' },
      { term: 'retained surgical item', means: 'a sponge or instrument left inside a patient by mistake' },
      { term: 'lead apron', means: 'a heavy protective garment worn near X-ray equipment' },
    ],
    homework: {
      deed: 'Count a pile of 25 small items aloud with a helper twice',
      how: "Get 25 coins or buttons and a helper. Count them aloud together, touching each one, and write the total. Then have the helper secretly remove one while you look away, and count again. Notice how fast you can find the missing one. Write what slows you down.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A surgeon needs scissors to dissect delicate tissue near a vessel. Which pair do you hand?',
    replies: ['Heavy straight Mayo scissors', 'Metzenbaum scissors', 'Suture scissors', 'A Kocher clamp'],
    right: 1,
    why: 'Metzenbaum scissors are long and light, with fine blades made for delicate tissue. Mayo scissors are for heavy tissue and suture, and suture scissors cut only suture.',
  },
  {
    ask: 'A surgeon asks for a #11 blade. Which job is it best at?',
    replies: ['Stabbing and cutting in tight spots', 'A long abdominal incision', 'Cutting heavy bone', 'Clamping a small vessel'],
    right: 0,
    why: 'A #11 has a pointed tip, so it works for stab incisions and tight spots. The large curved #20 or #22 blades are for long incisions.',
  },
  {
    ask: 'Which instrument would you offer to lift a loop of bowel without crushing it?',
    replies: ['A toothed Adson', 'A Kocher clamp', 'A towel clamp', 'A Babcock clamp'],
    right: 3,
    why: 'A Babcock has smooth, rounded jaws made to hold bowel and tubes. Toothed instruments and towel clamps can tear or pierce it.',
  },
  {
    ask: 'You hand the surgeon a curved clamp. Which way should its curve point as you place it in the palm?',
    replies: ['Down', 'Up, matching the curve of the hand', 'Sideways', 'It does not matter'],
    right: 1,
    why: 'A curved clamp is used with its curve pointing up, so it is passed that way. Then the surgeon uses it without turning it.',
  },
  {
    ask: 'Your hospital uses a neutral zone. What is the right way to give a surgeon a scalpel?',
    replies: ['Place it in the neutral zone and say "scalpel"', 'Hand it blade first', 'Toss it to the surgeon', 'Hold the blade while they take the handle'],
    right: 0,
    why: 'The neutral zone keeps a blade out of everyone\'s hand. Saying the word tells the team where the sharp is.',
  },
  {
    ask: 'Which suture is the thinnest?',
    replies: ['1', '0', '2-0', '5-0'],
    right: 3,
    why: 'More zeros means a thinner thread. 5-0 has the most, so it is finest. Plain 1 is a heavy suture for strong tissue like fascia.',
  },
  {
    ask: 'A surgeon is closing skin and wants a needle that can pass through tough tissue. Which point type fits?',
    replies: ['Taper (round)', 'Blunt', 'Reverse cutting', 'None; skin is closed with tape only'],
    right: 2,
    why: 'Skin is tough, so a cutting needle such as a reverse cutting one is used. A taper needle is made for soft tissue like bowel.',
  },
  {
    ask: 'Where do you place the return pad for monopolar electrosurgery?',
    replies: ['Over a bony joint near the site', 'On clean, dry skin over a large muscle close to the site', 'On a scar to hold it in place', 'Anywhere, since it carries no current'],
    right: 1,
    why: 'The pad needs good contact on clean, dry muscle so current spreads over a large area. Bone, scars, hair or wet skin can cause burns.',
  },
  {
    ask: 'Which set of three must be present for a surgical fire to start?',
    replies: ['Fuel, oxygen and an ignition source', 'Fuel, water and a spark', 'Heat, steam and a blade', 'Alcohol, gauze and a light'],
    right: 0,
    why: 'Fire needs fuel, oxygen and ignition. In the OR, prep alcohol and drapes are fuel, oxygen comes from the anesthesia circuit, and the pencil can ignite.',
  },
  {
    ask: 'The final count shows 15 sponges in, but only 14 can be shown. What should happen?',
    replies: ['Close the skin and look afterward', 'Note it and continue', 'Tell the team and search, with an X-ray image if it is not found', 'Count again later'],
    right: 2,
    why: 'A missing sponge could be in the patient. The team is told at once and searches the field, floor, drapes and trash, and an X-ray is taken if it is not found.',
  },
];
