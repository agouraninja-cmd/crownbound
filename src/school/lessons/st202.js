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
  {
    id: 'st202-5',
    title: 'Look-alike instruments, side by side',
    minutes: 13,
    goals: [
      'Tell apart the pairs of instruments people most often mix up',
      'Use a three-clue check when two instruments look alike',
      'Drill names with a self-quiz that shows where you are weak',
    ],
    steps: [
      {
        say: "Unit one gave you the families. Now the harder part: the pairs that look alike and get swapped when the room is busy.",
        board: {
          title: 'ST 202 · Lesson 5: Look-alikes',
          lines: [
            'Pairs that get mixed up, and how to tell them apart',
            'A three-clue check: size, jaws, tip',
            'Names that sound alike',
            'A self-quiz that finds your weak spots',
          ],
        },
      },
      { say: "Pairs are where speed is lost. Each pair has one clue that settles it, and the clue is usually at the tip of the jaw or the size of the blade." },
      { say: "Nobody is hurt because you cannot name a rare instrument. People are slowed down because they swapped two common ones. Practice the common pairs." },
      {
        say: "Pair one: Kelly and Crile hemostats. Both are medium clamps with a ratchet. The difference is where the grooves run along the jaw.",
        board: {
          title: 'Pair one: Kelly and Crile',
          lines: [
            'Kelly: grooves on the front half of the jaw only',
            'Crile: grooves along the whole length of the jaw',
            'Both come straight or curved, so check the curve too',
            'If you cannot tell, ask: Kelly or Crile, curved?',
          ],
        },
      },
      {
        say: "Pair two: Allis and Babcock. Both are grasping clamps with a ring handle. One has small teeth. One has smooth, rounded jaws.",
        board: {
          title: 'Pair two: Allis and Babcock',
          lines: [
            'Allis: rows of small teeth at the tip; tough tissue',
            'Babcock: smooth, rounded jaw like a ring; bowel and tubes',
            'Teeth or no teeth: look at the tip, not the handle',
            'Mixing these up can pierce delicate tissue',
          ],
        },
      },
      {
        check: {
          ask: "The surgeon asks for a Babcock to lift a loop of bowel. You are holding a clamp with a row of tiny teeth at the tip. What is it?",
          replies: ['A Babcock; all grasping clamps are the same', 'An Allis; set it aside and find the Babcock', 'A Kocher; it is the right size', 'A towel clamp; use it to lift the bowel'],
          right: 1,
          why: 'Teeth at the tip mean an Allis, which is for tough tissue. A Babcock has smooth, rounded jaws. Check the tip before you pass it.',
        },
      },
      {
        say: "Pair three: Army-Navy and Richardson retractors. Both are handheld. The Richardson has a larger, deeper blade for a deeper wound.",
        board: {
          title: 'Pair three: Army-Navy and Richardson',
          lines: [
            'Army-Navy: small, double-ended, flat blades; shallow wounds',
            'Richardson: single, larger, deeper blade; deeper wounds',
            'Deeper or bigger wound: the bigger retractor',
            'Handheld means a person holds it; plan for a pair of hands',
          ],
        },
      },
      {
        say: "Pair four: Yankauer and Poole suction. Both are tubes. The Yankauer has a rounded, bulb-shaped tip. The Poole sits inside a perforated sleeve.",
        board: {
          title: 'Pair four: Yankauer and Poole',
          lines: [
            'Yankauer: rigid tube, rounded bulb tip with an opening',
            'Poole: tube inside a sleeve full of small holes',
            'Yankauer: general suction, mouth and wound',
            'Poole: big volume of fluid in the abdomen',
          ],
        },
      },
      {
        say: "Names can fool you too. 'Mayo' is a scissors, a stand, and half of the Mayo-Hegar needle holder. Listen for the word that follows.",
      },
      { say: "Kelly, Kocher and Crile are three different clamps with similar sounds. Adson comes with teeth or without. When a name has two answers, say it back." },
      {
        lab: {
          title: 'Sorting look-alikes at the tray',
          at: 1,
          intro: "Come over to the instrument tray. Four look-alike pairs are laid out side by side. I will describe a job and you pick.",
          steps: [
            {
              do: 'Pick up the first clamp of the Kelly and Crile pair',
              ask: 'Its grooves run the whole length of the jaw. Which clamp is it?',
              replies: ['Kelly', 'Crile', 'Kocher'],
              right: 1,
              why: 'Grooves along the whole jaw mean a Crile. A Kelly has grooves on the front half only. A Kocher is heavy and has a tooth at the tip.',
            },
            {
              do: 'Choose a retractor for a deep wound',
              ask: 'A deep wound needs a bigger blade held by an assistant. Which one?',
              replies: ['Army-Navy', 'Richardson', 'Weitlaner'],
              right: 1,
              why: 'The Richardson has the larger, deeper blade. The Army-Navy is small and for shallow wounds. A Weitlaner is self-retaining.',
            },
            {
              do: 'Look at the two suction tips',
              see: 'One has a rounded bulb tip with an opening: a Yankauer. The other is a tube inside a sleeve covered in small holes: a Poole.',
            },
            {
              do: 'Hold the two grasping clamps up to the light',
              ask: 'One has no teeth and rounded jaws. Where would the surgeon use it?',
              replies: ['On tough fascia', 'On bowel, which must not be pierced', 'To hold drapes to the skin'],
              right: 1,
              why: 'Smooth, rounded jaws make it a Babcock, made for bowel and tubes. Tough tissue calls for an Allis with teeth, and drapes use a towel clamp.',
            },
          ],
          record: 'In your own words: pick two pairs and write the single clue that separates each.',
          after: 'One clue per pair is enough. Find it once and you will see it every time.',
        },
      },
      {
        say: "When two instruments look alike, run a three-clue check before you pass: size, jaws, tip. It takes a second and it keeps you from a wrong pass.",
        board: {
          title: 'The three-clue check',
          lines: [
            'Size: fine, medium or heavy',
            'Jaws: smooth or grooved or toothed',
            'Tip: curved, straight, pointed, a tooth, a bulb',
            'Then match all three to the tissue and the request',
          ],
        },
      },
      {
        check: {
          ask: "A clamp in your hand is heavy, has a tooth at the tip and a ratchet. The surgeon wants it for tough tissue. What is it?",
          replies: ['A mosquito', 'A Crile', 'A Kocher', 'A Babcock'],
          right: 2,
          why: 'A heavy clamp with a tooth at the tip is a Kocher, used on tough tissue. A mosquito is the smallest clamp and a Babcock is smooth.',
        },
      },
      {
        say: "A good drill is a self-quiz. Shuffle your cards, say each answer aloud, and sort into two piles: right and missed. Redo only the missed pile.",
      },
      { say: "Shuffle every time, so the order never helps you. Say the answer aloud before you flip the card. Tomorrow, shuffle everything back in and start again." },
      {
        solve: {
          title: 'Score your first pass',
          prompt: 'You drill a deck of 20 instrument cards and miss 6 on the first pass. What percent did you get right on that first pass?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Cards right = 20 minus 6.',
            'Divide the right cards by 20 and multiply by 100: 14 out of 20.',
          ],
          solution: 'Right cards = 20 − 6 = 14. 14 ÷ 20 = 0.70, which is 70 percent. The 6 missed cards are tomorrow\'s first pile.',
          after: 'The score matters less than the missed pile. That pile is your study list.',
        },
      },
      {
        explain: {
          ask: "Explain how you tell an Allis from a Babcock, and why a mix-up could hurt the patient.",
          look: ['teeth', 'smooth', 'bowel', 'pierce', 'tip'],
          model: 'An Allis has small teeth at the tip, a Babcock has smooth rounded jaws. If the Allis is used on delicate bowel, its teeth can pierce or tear the tissue, so I check the tip before I pass.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next time we practice the pass itself, under pressure. For now, quiz yourself on the pairs and keep the missed pile in your pocket." },
    ],
    recap: [
      'The pairs most often mixed up are Kelly and Crile, Allis and Babcock, Army-Navy and Richardson, and Yankauer and Poole.',
      'Run a three-clue check before you pass: size, jaws and tip. Match them to the tissue and the request.',
      'Names can repeat: Mayo is a scissors, a stand and half of a needle holder. Say it back with the extra word.',
      'Self-quiz by shuffling, saying answers aloud and redoing only the missed pile.',
    ],
    words: [
      { term: 'look-alike', means: 'two instruments that resemble each other and are easy to swap' },
      { term: 'serrations', means: 'the grooves cut into the jaws of a clamp' },
      { term: 'Kocher', means: 'a heavy clamp with a tooth at the tip for tough tissue' },
      { term: 'Poole suction', means: 'a suction tube inside a sleeve full of small holes' },
      { term: 'say-back', means: 'repeating a request aloud to confirm it before acting' },
    ],
    homework: {
      deed: 'Quiz a helper on 12 look-alike instruments and log your misses',
      how: "1. Search for pictures of the pairs from today: Kelly/Crile, Allis/Babcock, Army-Navy/Richardson, Yankauer/Poole, Metzenbaum/Mayo, Adson with and without teeth. 2. Print or sketch 12 cards, picture on the front, name and one clue on the back. 3. Have a friend or family member show you cards in random order while you answer aloud. 4. Write down every miss and the clue you needed. 5. Redo the missed cards until you get all 12 in a row.",
    },
  },
  {
    id: 'st202-6',
    title: 'Passing under pressure',
    minutes: 13,
    goals: [
      'Pass the next instrument by following the stages of a case',
      'Handle a dropped or contaminated instrument the right way',
      'Say back an unclear request and write a clear call-back',
    ],
    steps: [
      {
        say: "In unit one you learned the pass. Now you will do it when the case speeds up, the request is mumbled, and something hits the floor.",
        board: {
          title: 'ST 202 · Lesson 6: Under pressure',
          lines: [
            'Reading the stages of a case',
            'Passing in a rush without losing the basics',
            'A dropped or touched instrument',
            'Clear calls and say-backs',
          ],
        },
      },
      { say: "Speed is a result, not a goal. If you hurry the pass itself, instruments miss the palm. Hurry the thinking ahead of time, then pass calmly." },
      {
        say: "Cases move in stages. A tech who knows the stage knows what is next. Take a simple open appendectomy as a pattern.",
        board: {
          title: 'Stages of a case, in order of use',
          lines: [
            'Incision: knife, forceps, sponges, electrosurgery pencil',
            'Exposure: retractors, suction',
            'Work: clamps, scissors, ties or clips',
            'Closure: needle holder, sutures, count',
          ],
        },
      },
      { say: "Watch the surgeon's hands, not just the voice. A hand reaching toward the wound, then pausing, usually means a clamp or a tie is next." },
      { say: "At each stage, your next three instruments are already picked. When the stage changes, the next three are in your hand or on the stand." },
      {
        check: {
          ask: "The surgeon has opened the skin and is dividing tissue to reach the appendix. What are you most likely to need next?",
          replies: ['The needle holder and skin sutures', 'Retractors and suction, then clamps for the vessels', 'The specimen container', 'The final sponge count sheet'],
          right: 1,
          why: 'After the incision comes exposure and the work: retractors, suction and clamps. Sutures and the count belong to closing.',
        },
      },
      {
        say: "Now the unplanned. An instrument that falls below the edge of the sterile table is no longer sterile. Say 'dropped' and take it out of play.",
        board: {
          title: 'When something drops or is touched',
          lines: [
            'Below the table edge or off the field: not sterile',
            'Say aloud: "Dropped" or "Contaminated"',
            'The circulator removes it; hand out a replacement',
            'If you are unsure, treat it as contaminated',
            'Never pick up a sharp from the floor with bare hands',
          ],
        },
      },
      {
        say: "You do not hide a doubtful instrument. Silence is how infections start. A quick word costs ten seconds and protects the patient.",
      },
      { say: "Do the same for the circulator and the rest of the team. A short call such as 'Sharp going down' lets everyone keep their hands clear of it." },
      {
        check: {
          ask: "A hemostat slips off the Mayo stand and drops to the floor. The surgeon holds out a hand for it. What do you do?",
          replies: ['Wipe it on your gown and pass it', 'Say "Dropped", have it removed and pass a clean one', 'Hold it until the end of the case', 'Pass it without saying anything'],
          right: 1,
          why: 'It is no longer sterile. You say so, the circulator removes it, and you pass a replacement. Wiping it does not make it sterile again.',
        },
      },
      {
        say: "Mumbled requests happen. Say it back in a few words: 'Kelly, curved?' or 'Sponge on a stick?' The surgeon nods, and you pass the right thing.",
        board: {
          title: 'Clear calls and say-backs',
          lines: [
            'Request unclear? Say it back as a question',
            'Name plus size or curve: "Kelly, curved?"',
            'Call out what you are doing: "Sharp going down"',
            'Short, calm, and in the same words each time',
          ],
        },
      },
      {
        lab: {
          title: 'A case that speeds up',
          at: 0,
          intro: "Come to the demonstration table. I will play the surgeon through the start of a case. Things will speed up. Keep your head.",
          steps: [
            {
              do: 'Pass the knife through the neutral zone',
              see: 'You set the scalpel in the neutral zone and say "Scalpel". I lift it. The room is calm because the sharp never changed hands.',
            },
            {
              do: 'Pass the clamps as bleeders appear',
              ask: 'Three small vessels bleed in a row. What do you pass the first time you hear "clamp"?',
              replies: ['A heavy Kocher', 'A mosquito or a Kelly, ready with ties', 'A needle holder'],
              right: 1,
              why: 'Small vessels need fine clamps, with ties ready for the next step. A Kocher is too heavy and the needle holder is for stitching.',
            },
            {
              do: 'Catch a mumbled request',
              ask: 'The surgeon says "...the Metz" quietly, and you hear two possible words. What do you do?',
              replies: ['Pass the nearest scissors', 'Say it back: "Metzenbaum?" and wait for a nod', 'Wait until the surgeon asks again'],
              right: 1,
              why: 'A quick say-back confirms the request in two seconds. Guessing may cost a wrong pass, and waiting wastes the surgeon\'s time.',
            },
            {
              do: 'Handle a drop',
              see: 'A clamp falls off the stand. You say "Dropped", the circulator picks it up and removes it, and you pass a clean one without a pause.',
            },
          ],
          record: 'In your own words: write the three words you will say first when something drops.',
          after: 'The goal is a calm room. Say what happened, fix it, keep going.',
        },
      },
      {
        say: "Calls help the whole team. When you hand a needle, say 'Needle'. When you take it back, say 'Needle back'. Everyone knows where the sharp is.",
        board: {
          title: 'Calls the team can count on',
          lines: [
            '"Scalpel" or "Needle" as the sharp goes down',
            '"Needle back" or "Blade back" as it returns',
            '"Dropped" for anything that leaves the field',
            '"Sponge in" when a new one goes to the field',
          ],
        },
      },
      {
        code: {
          title: 'Write a call-back',
          kind: 'write',
          prompt: "Write three short lines you would say to the surgeon: one that confirms an unclear request, one for a dropped instrument, and one when you take a needle back.",
          starter: '',
          tests: [
            { name: 'Three to six lines of text', words: [8, 60] },
            { name: 'Includes a say-back question', uses: '\\?' },
            { name: 'Names a dropped instrument', uses: 'dropped|contaminated', flags: 'i' },
            { name: 'Mentions the needle coming back', uses: 'needle back', flags: 'i' },
          ],
          hints: [
            'A say-back repeats the name and asks: "Kelly, curved?"',
            'For the drop, start with the word "Dropped" and say you are replacing it.',
          ],
          solution: "Kelly, curved?\nDropped. I am replacing the clamp.\nNeedle back.",
          review: 'Short, calm lines that a surgeon could hear while working. A say-back is a question, the drop is announced, and the needle return is named.',
          after: 'Short, calm and the same every time. That is how a team stays in step.',
        },
      },
      {
        note: {
          prompt: "Write what you will do in the first ten seconds after an instrument hits the floor.",
          example: 'Say "Dropped", signal the circulator, take a clean replacement, keep my hands steady.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Say the same words every time. A team that hears the same call from you in every case does not have to stop and decode it." },
      { say: "Pressure does not create skill. It shows what you practiced. Practice the calm version until it is the only one you know." },
    ],
    recap: [
      'Read the stage of the case so your next three instruments are ready: incision, exposure, work, then closure.',
      'Anything that drops below the table or off the field is contaminated. Say so, have it removed and pass a clean one.',
      'Say back unclear requests as a short question. Name sharps as they go down and as they come back.',
      'Calm and consistent beats fast. Practice the pass until it is automatic.',
    ],
    words: [
      { term: 'stage of a case', means: 'a phase of the operation such as incision, exposure, work or closure' },
      { term: 'contaminated', means: 'no longer sterile because it touched something unsterile' },
      { term: 'exposure', means: 'holding the wound open and clear so the surgeon can see' },
      { term: 'call-back', means: 'repeating or announcing aloud what you hand or take' },
    ],
    homework: {
      deed: 'Pass 15 kitchen items to a helper using clear calls, and log it',
      how: "1. Lay out safe kitchen items on a clean towel: a wooden spoon, tongs, a butter knife, scissors with rounded tips, a whisk, and similar. 2. Ask a helper to play the surgeon with an open hand and call for items by name. 3. Pass each item handle first, saying the name. 4. Have the helper deliberately mumble three requests, and practice your say-back. 5. Drop one wooden spoon on purpose and say your drop line. 6. Write down how many passes landed right the first time.",
    },
  },
  {
    id: 'st202-7',
    title: 'Choosing sutures and needles for the case',
    minutes: 13,
    goals: [
      'Choose a suture and needle for a given layer of tissue',
      'Read a packet and check it against what the surgeon asked for',
      'Handle needle and suture safely when things get busy',
    ],
    steps: [
      {
        say: "In unit one you learned to read a suture packet. Now you will choose the right one for each layer and catch a wrong packet before it is opened.",
        board: {
          title: 'ST 202 · Lesson 7: Choosing sutures',
          lines: [
            'Layer by layer: what closes what',
            'Matching suture and needle to tissue',
            'Checking the packet before you open it',
            'Needle safety when it gets busy',
          ],
        },
      },
      { say: "Good choices come from three questions: how strong is the tissue, how long must the thread last, and does anyone need to remove it later?" },
      { say: "Closing a wound is done in layers. Deep layers hold strength and need heavier thread. The skin layer is thinner and shows, so it uses finer thread." },
      {
        say: "Take an abdominal closure as an example. Each layer has a typical choice, though the surgeon's preference card is the final word.",
        board: {
          title: 'Example: closing an abdominal wound in layers',
          lines: [
            'Fascia, the strong layer: heavy suture, 0 or 1, taper needle',
            'Fat layer: often left alone or lightly closed',
            'Skin: fine thread, 3-0 or 4-0, or staples, cutting needle',
            'The preference card names what this surgeon wants',
          ],
        },
      },
      {
        say: "A preference card lists a surgeon's instruments, sutures and supplies for a procedure. It is your first source, and the surgeon's word overrides it.",
      },
      {
        check: {
          ask: "The surgeon asks for suture to close skin on a hand wound, where a fine scar matters. Which packet fits best?",
          replies: ['0 polypropylene on a large taper needle', '1 PDS on a heavy needle', '5-0 nylon on a small cutting needle', '2 steel wire on a blunt needle'],
          right: 2,
          why: 'Fine skin work calls for a thin thread such as 5-0 and a small cutting needle. A heavy 0, 1 or 2 suture would leave a coarse scar.',
        },
      },
      {
        say: "Needles come in shapes: a quarter circle, 3/8, a half circle, and 5/8. A 3/8 is common in open wounds because it is easy to drive with a wrist turn.",
        board: {
          title: 'Needle choice, by the space you have',
          lines: [
            '3/8 circle: open wounds with room; skin and many layers',
            '1/2 circle: deeper or tighter spaces; needs more wrist turn',
            'Smaller circle: works in tiny, tight spaces',
            'Taper for soft tissue, cutting for tough tissue',
          ],
        },
      },
      {
        say: "Before you open a packet, read it against the request. Material, size, length and needle: four facts. If one is off, ask before you open it.",
        board: {
          title: 'Check the packet before opening',
          lines: [
            'Material: absorbable or not, and which one',
            'Size: the number of zeros',
            'Length of the strand',
            'Needle: shape, curve and point',
            'Match all four to the request, then open',
          ],
        },
      },
      {
        lab: {
          title: 'Matching packets to the request',
          at: 1,
          intro: "Come over to the instrument tray. Three packets lie here. For each request, tell me which packet to open and why.",
          steps: [
            {
              do: 'Read the first packet',
              see: 'It says 0, polydioxanone, monofilament, absorbable, 40 inches, with a large taper-point needle. A long-lasting thread for a strong layer.',
            },
            {
              do: 'Match it to the request',
              ask: 'The surgeon asks for suture for the fascia of an abdominal wound. Is this the right packet?',
              replies: ['Yes, a strong absorbable thread with a taper needle fits fascia', 'No, a 6-0 is needed for fascia', 'No, fascia needs a cutting needle only'],
              right: 0,
              why: 'Fascia is a strong layer that needs a strong thread, and a taper needle works well in it. A 6-0 would be far too fine.',
            },
            {
              do: 'Read the second packet',
              see: 'It says 4-0, nylon, monofilament, nonabsorbable, 18 inches, with a 3/8 circle reverse cutting needle. A fine thread for skin that will be removed later.',
            },
            {
              do: 'Decide who removes it',
              ask: 'This skin suture is nonabsorbable. What happens to it?',
              replies: ['It dissolves in a few weeks', 'It is removed by a clinician at a follow-up visit', 'It stays in forever and is never touched'],
              right: 1,
              why: 'Nonabsorbable skin sutures stay until a clinician removes them, often in a week or two. That is why the patient is told when to return.',
            },
          ],
          record: 'In your own words: write the four facts on a packet and one fact that could make you stop and ask.',
          after: 'Four facts, then the request. If they disagree, ask before you open.',
        },
      },
      {
        say: "Suture is not unlimited. Surgeons and techs both keep track of how much strand is left, because one stitch uses more than the gap it closes.",
      },
      { say: "Between stitches, keep the free strand gathered so it does not tangle or touch the floor. Have the next strand ready before the last runs out." },
      {
        solve: {
          title: 'How many stitches from one strand?',
          prompt: 'A 27-inch strand is in your needle holder. Each interrupted stitch uses 6 inches of thread, including the knot. How many full stitches can you place from one strand?',
          answer: 4,
          unit: 'stitches',
          hints: [
            'Divide the strand by what one stitch uses: 27 ÷ 6.',
            'Count only whole stitches. 27 ÷ 6 is 4 with some left over.',
          ],
          solution: '27 ÷ 6 = 4.5. Only whole stitches count, so 4 stitches use 24 inches. The last 3 inches are not enough for another. Have a second strand ready.',
          after: 'Anticipating thread is anticipating time. Have the next packet ready before the first runs out.',
        },
      },
      {
        say: "Needles are the sharpest thing in the room. Load them only with the holder, point away from every hand, and never leave one loose on the field.",
        board: {
          title: 'Needle safety when it is busy',
          lines: [
            'Load and pass with the holder, never with fingers',
            'Needle goes in the neutral zone or a needle pad',
            'Keep one place for sharps all case',
            'Broken needle: find every piece and keep it',
            'Count needles at every count',
          ],
        },
      },
      {
        check: {
          ask: "A needle comes off its suture and falls somewhere on the drapes. What is the first thing you do?",
          replies: ['Keep working and look for it later', 'Tell the team immediately and look for it', 'Count it as used so the totals match', 'Wait for the final count to mention it'],
          right: 1,
          why: 'A loose needle can injure someone or end up in the patient. You tell the team now and look right away. It is never counted as used without being seen.',
        },
      },
      {
        explain: {
          ask: "Explain how you check a suture packet against the surgeon's request before you open it.",
          look: ['material', 'size', 'length', 'needle', 'ask'],
          model: 'I read the material, the size, the length and the needle type on the packet and compare each to the request. If any fact does not match, I ask the surgeon before I open it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Count the needle back to the pad after every pass, even a tiny one. Needles are the item most often lost and the hardest to find." },
      { say: "A suture opened by mistake is wasted, and wasted sutures cost money and time. A five-second read of the packet saves both." },
    ],
    recap: [
      'Close a wound in layers: heavy thread in strong deep layers, fine thread in skin, with the preference card as a guide.',
      'Match the needle to the tissue and the space: taper for soft tissue, cutting for tough tissue, and a circle size that fits the room.',
      'Read material, size, length and needle against the request before you open the packet, and ask if anything is off.',
      'Keep needles in the holder, in the neutral zone, and always counted. Tell the team at once about a loose or broken one.',
    ],
    words: [
      { term: 'preference card', means: 'a surgeon\'s list of instruments, sutures and supplies for a procedure' },
      { term: 'fascia', means: 'the tough sheet of tissue that covers muscle and holds a wound together' },
      { term: 'interrupted stitch', means: 'a single stitch tied off on its own, repeated along a wound' },
      { term: 'polydioxanone', means: 'a long-lasting absorbable monofilament suture, often called PDS' },
      { term: 'needle pad', means: 'a magnetic or foam pad where needles are kept in one place' },
    ],
    homework: {
      deed: 'Make a layer-by-layer suture chart for one closure',
      how: "1. Choose one procedure from a surgical technology reference, such as an open appendectomy or a hernia repair. 2. Make a table with one row per layer closed, and columns for the likely suture material, size and needle. 3. Check each entry in a library book, your program's textbook, or the websites of major suture makers. 4. Add one line on why each choice fits that layer. 5. Mark any entry you are unsure of, to ask a real surgical technologist or instructor.",
      link: 'https://www.ast.org',
    },
  },
  {
    id: 'st202-8',
    title: 'Counts and equipment checks under pressure',
    minutes: 13,
    goals: [
      'Work out a count that does not match and say what to do',
      'Place an electrosurgery pad correctly in a few real situations',
      'Run a pre-case equipment check from memory',
    ],
    steps: [
      {
        say: "You know what is counted and when. Now you will work counts that do not add up, and check equipment the way you will before every case.",
        board: {
          title: 'ST 202 · Lesson 8: Counts and checks',
          lines: [
            'Reconciling counts that do not match',
            'Fire and pad safety cases',
            'A pre-case check from memory',
            'Checking your own work',
          ],
        },
      },
      { say: "Sharps are the hardest to reconcile, because they are small and easy to lose. Many teams count them first and last for that reason." },
      { say: "A count problem is arithmetic with real stakes. Everything that came onto the field must either be shown, or be found. There is no third answer." },
      {
        say: "The method is the same every time. Add everything that came in. Add everything you can show. The difference is what you must find.",
        board: {
          title: 'Reconciling a count',
          lines: [
            'In = opening count + everything added',
            'Shown = used items + unused items you can see',
            'Missing = In minus Shown',
            'Missing is not zero? Tell the team and search',
          ],
        },
      },
      {
        solve: {
          title: 'The needle count',
          prompt: 'The opening count was 6 suture needles. The circulator opened 2 more packets, each with 1 needle. At closing you can show 7 used needles and no unused ones. How many are unaccounted for?',
          answer: 1,
          hints: [
            'Needles in: 6 plus 2 more from the packets.',
            'Needles shown: 7 used and none unused. Subtract shown from in.',
          ],
          solution: 'In: 6 + 2 = 8. Shown: 7 + 0 = 7. 8 − 7 = 1 needle missing. The team must stop, tell the surgeon and search before closing goes on.',
          after: 'One needle is the whole problem. The numbers are small. The stakes are not.',
        },
      },
      { say: "Say what you find in plain words: 'Eight needles in, seven shown, one missing.' Numbers first, then what happens next." },
      { say: "Notice how easy the arithmetic was. The hard part is saying it aloud while everyone is busy closing. That is what you practice." },
      {
        check: {
          ask: "The count balances at 0 missing, but the scrub tech noticed a needle tip bent during the case. What should happen?",
          replies: ['Nothing, because the count balances', 'Tell the team that the needle was bent or broken and confirm every piece is found', 'Remove one needle from the count to match', 'Wait to report it after the case'],
          right: 1,
          why: 'A balanced count is not enough if a piece may have broken off. Any bent or broken item is reported and every fragment is found and kept.',
        },
      },
      {
        say: "Now sponges. A pack comes in a set number, and the circulator counts it. If a pack arrives with the wrong number, it is set aside and not used.",
      },
      { say: "Used sponges go into a counted holder, never the general trash, and they are kept in groups so the circulator can count them quickly." },
      {
        solve: {
          title: 'The sponge count',
          prompt: 'Start: 10 sponges. The circulator opened one more pack of 5 and a second pack of 5. At closing you can show 17 used sponges in the bag and 3 unused on the table. How many are missing?',
          answer: 0,
          hints: [
            'Add the starting sponges and both packs: 10 + 5 + 5.',
            'Add the sponges you can show: 17 + 3. Subtract.',
          ],
          solution: 'In: 10 + 5 + 5 = 20. Shown: 17 + 3 = 20. 20 − 20 = 0. The count balances.',
          after: 'Check the arithmetic twice, and always show the items, not just the numbers.',
        },
      },
      {
        say: "Now safety cases. Electrosurgery and fire are about habits: pad on good skin, pencil in its holder, and the prep dry before the drapes go on.",
        board: {
          title: 'Pad and fire checks',
          lines: [
            'Pad: clean, dry skin over a large muscle, whole pad touching',
            'Not over bone, scar, tattoo, hair or a metal implant',
            'Prep alcohol fully dry before draping',
            'Pencil in its holder whenever not in use',
            'Wet sponges near the airway, not dry gauze',
          ],
        },
      },
      {
        check: {
          ask: "The patient has a hairy thigh. The pad must go on that thigh. What is the right step?",
          replies: ['Stick it over the hair; the gel will cover it', 'Clip the hair in line with policy, then apply the pad flat on clean, dry skin', 'Place it on the scar next to the thigh', 'Skip the pad for a short case'],
          right: 1,
          why: 'Hair prevents good contact, so it is clipped under your facility\'s policy. A pad that does not touch fully can concentrate current and burn the skin.',
        },
      },
      {
        lab: {
          title: 'Checking the room before the patient arrives',
          at: 0,
          intro: "Come to the demonstration table. The room is set but nothing has been checked. Walk me through your check, piece by piece.",
          steps: [
            {
              do: 'Check the electrosurgery unit',
              see: 'You see the unit is plugged in, the power light is on, the cable has no cuts, a pad is ready in its package, and the pencil sits in its holder.',
            },
            {
              do: 'Test the suction',
              ask: 'You switch the suction on and hold your finger over the tip. What should you feel?',
              replies: ['Nothing', 'A strong pull against your finger', 'Warm air blowing out'],
              right: 1,
              why: 'Strong pull means suction works. Weak or no pull means the tubing, canister or wall connection needs checking before the patient arrives.',
            },
            {
              do: 'Test the lights',
              see: 'You move the lights, confirm each is in focus over the table, and find a spare handle cover ready on the back table.',
            },
            {
              do: 'Check the table',
              ask: 'You raise, lower and tilt the table. Why do it before the patient is on it?',
              replies: ['To see if the controls work and the locks hold', 'To warm the table up', 'It is not needed if the table was used yesterday'],
              right: 0,
              why: 'A table that sticks or will not lock is a problem you can fix now. With the patient on it, a failure could cause a fall or delay.',
            },
          ],
          record: 'In your own words: list five things you would check before the patient comes in.',
          after: 'Check it before you need it. A problem found early is a delay. A problem found late is an emergency.',
        },
      },
      {
        say: "Check your own work. After any count or setup, ask: what would a second person see that I missed? Often the answer is on the checklist you skipped.",
        board: {
          title: 'Checking your own work',
          lines: [
            'Redo the arithmetic a second way',
            'Touch and say each item, not just the total',
            'Ask the circulator to check your sheet',
            'Read the checklist, not your memory of it',
          ],
        },
      },
      {
        note: {
          prompt: "Write your five-step pre-case check, in order, so you could run it from memory.",
          example: 'Lights, suction, electrosurgery unit and pad, table, backup instruments and gloves.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Equipment checks and counts both depend on a habit: do the same steps in the same order, every case, even when you are sure." },
      { say: "That ends practice. Unit three takes all of it into a real operating room, with real documents and real people waiting on you." },
    ],
    recap: [
      'Reconcile every count: in equals opening plus added, shown equals used plus unused, and missing is the difference.',
      'A balanced count does not excuse a broken or bent item. Report it and find every piece.',
      'Put the return pad flat on clean, dry skin over a large muscle, and clip hair under your facility policy.',
      'Check lights, suction, the electrosurgery unit and the table before the patient arrives, and look for what you skipped.',
    ],
    words: [
      { term: 'reconcile', means: 'to compare what came in with what is shown and settle any difference' },
      { term: 'opening count', means: 'the first count, before the case begins' },
      { term: 'return pad', means: 'the pad that carries electrosurgical current back to the unit' },
      { term: 'pre-case check', means: 'testing equipment in the room before the patient arrives' },
    ],
    homework: {
      deed: 'Write a one-page pre-case checklist and test it on a mock room',
      how: "1. Write a checklist of eight to ten equipment checks: lights, suction, the electrosurgery unit and pad, table, backup supplies, and anything else from today. 2. Use your own home or a classroom as a mock room: pretend a table, a lamp, a vacuum and a power strip stand in for equipment. 3. Walk through your checklist out loud and tick each item. 4. Write down anything you forgot or would reorder. 5. Revise the checklist and keep the second version.",
    },
  },
  {
    id: 'st202-9',
    title: 'First case of the day: schedule, card and cart',
    minutes: 14,
    goals: [
      'Read an operating room schedule and a preference card for a case',
      'Check a tray and its packaging before you open it',
      'Hand off a clear setup report to the circulating nurse',
    ],
    steps: [
      {
        say: "Here is a real morning. You arrive at 6:45. The first case is at 7:30. A laparoscopic gallbladder removal, Room 4. What do you do first?",
        board: {
          title: 'ST 202 · Lesson 9: First case of the day',
          lines: [
            'The schedule: who, what, which side, which room',
            'The preference card: this surgeon, this procedure',
            'The case cart and the tray check',
            'The setup report to the circulator',
          ],
        },
      },
      { say: "Arrive early enough to check everything calmly. Rushing the setup is how a missing item is found when the patient is already asleep." },
      { say: "You start with the schedule. It is posted on a board or a screen. It shows the room, the time, the surgeon, the patient, the procedure and the site." },
      {
        say: "Read it for three things you must never guess: the right procedure, the right side if there is one, and any alert, like an allergy.",
        board: {
          title: 'Reading the schedule',
          lines: [
            'Room, start time, surgeon',
            'Procedure, written out in full words',
            'Side or site, if the body has two sides',
            'Alerts: latex allergy, implants, special equipment',
            'Anything unclear: ask the charge nurse before you pull a thing',
          ],
        },
      },
      {
        check: {
          ask: "The schedule says a knee arthroscopy but does not say which knee. What do you do?",
          replies: ['Assume the right knee, since that is more common', 'Ask the charge nurse or circulator to confirm the side before you set up', 'Set up for both knees', 'Wait until the surgeon walks in'],
          right: 1,
          why: 'Site and side are never assumed. A schedule missing the side is a safety flag, and it is cleared with the team before anything is opened.',
        },
      },
      {
        say: "Next is the preference card. It lists this surgeon's instruments, sutures, supplies and equipment for this procedure, and notes their habits.",
        board: {
          title: 'A preference card lists',
          lines: [
            'Instrument sets and extra instruments',
            'Sutures and needles, by size and type',
            'Supplies: drapes, sponges, dressings, trocars',
            'Equipment: lap tower, electrosurgery, positioning aids',
            'Glove size, gown size and special notes',
          ],
        },
      },
      { say: "Why start so early? A missing item found at 7:25 is a quick errand. The same item found with the patient asleep is a delay for everyone." },
      { say: "Cards go out of date. If the surgeon asks for something different, the surgeon wins, and the card gets updated afterward." },
      {
        say: "Then the case cart. Someone pulls what the card lists. You check it against the card, line by line, before the patient is in the room.",
      },
      {
        check: {
          ask: "You find the laparoscopic set tray, but the sterilization tape on the wrapper has not changed color. What is the right step?",
          replies: ['Open it; tape colors do not matter', 'Set it aside as not processed, and get another tray', 'Change the tape yourself', 'Use it only if the surgeon agrees'],
          right: 1,
          why: 'An indicator that has not changed means the package may not have been through the cycle. It is never used. You set it aside and tell sterile processing.',
        },
      },
      {
        say: "Check each package before it opens: dry and whole, indicator changed, date or lot readable. This is the rule from ST 201.",
        board: {
          title: 'Check every package before it opens',
          lines: [
            'Dry, and no tears or holes',
            'Indicator changed to its finished color',
            'Date or lot label present and readable',
            'Seals intact and the package undamaged',
            'Any failure: set it aside and say so',
          ],
        },
      },
      {
        lab: {
          title: 'Checking a tray against the card',
          at: 1,
          intro: "Come over to the instrument tray. A case cart is here with a preference card taped to it. Let's check it the way you will at 6:50 tomorrow.",
          steps: [
            {
              do: 'Read the preference card',
              see: 'It lists: laparoscopic cholecystectomy set, a clip applier, one 2-0 suture, one 4-0 absorbable skin suture, a specimen bag, and the lap tower.',
            },
            {
              do: 'Compare the cart to the card',
              ask: 'The cart has the set and the sutures but no specimen bag. What is the right step?',
              replies: ['Skip it, since it is a small item', 'Tell the circulator that the specimen bag is missing and have it added', 'Use a glove as a bag'],
              right: 1,
              why: 'Anything on the card that is missing is reported before the case. A missing item found at the incision stops the case.',
            },
            {
              do: 'Inspect the wrapped tray',
              see: 'The wrapper is dry and whole, the indicator tape has changed color, and the label shows a date that has not passed. It is safe to open at the right time.',
            },
            {
              do: 'Check the patient alert',
              ask: 'The schedule shows a latex allergy. What changes in your setup?',
              replies: ['Nothing, since the latex in gloves is minor', 'Latex-free gloves and supplies are used, and the room is set up for it', 'Only the surgeon needs to change gloves'],
              right: 1,
              why: 'A latex allergy changes everything that touches the patient: gloves, tubing, catheters and some supplies. The whole team uses latex-free items.',
            },
          ],
          record: 'In your own words: write the three things you read on the schedule before anything else.',
          after: 'Schedule, card, cart, package. That order catches most of the problems before the patient is in the room.',
        },
      },
      {
        say: "Once the cart checks out, you tell the circulator what you have and what you need. A short, clear message helps. It is a handoff, not a speech.",
        board: {
          title: 'A setup report to the circulator',
          lines: [
            'Case and room: lap chole, Room 4',
            'What is ready: set checked, indicator changed',
            'What is missing: specimen bag, one suture size',
            'Any alert: latex allergy noted',
            'Ask: anything you want me to know before we start?',
          ],
        },
      },
      {
        code: {
          title: 'Write the setup report',
          kind: 'write',
          prompt: "Write a short message to the circulating nurse for a lap chole in Room 4. Say what is ready, say what is missing (a specimen bag), and mention the latex allergy.",
          starter: '',
          tests: [
            { name: 'Between 20 and 90 words', words: [20, 90] },
            { name: 'Names the room', uses: 'room 4', flags: 'i' },
            { name: 'Says what is missing', uses: 'specimen bag' },
            { name: 'Mentions the allergy', uses: 'latex' },
            { name: 'Says what is ready', uses: 'ready|checked', flags: 'i' },
          ],
          hints: [
            'Open with the case and room, then what is ready.',
            'Then name what is missing, and end with the alert.',
          ],
          solution: "Room 4, lap chole: the laparoscopic set is checked and the indicator has changed, so it is ready. The specimen bag is missing from the cart. The schedule shows a latex allergy, so I am using latex-free gloves and supplies. Anything else you want before we start?",
          review: 'A short handoff that an employer would recognize: the case, what is ready, what is missing, the alert, and an open question for the circulator.',
          after: 'Short, in order, and no guessing. That is a handoff the circulator can act on.',
        },
      },
      {
        note: {
          prompt: "Write the order you would check things in on a morning case, from the schedule to the first package.",
          example: 'Schedule and site, alerts, preference card, cart against card, packages, then tell the circulator.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "If the room changes, the plan changes: a different surgeon, a swapped case, a new alert. Read the board again whenever the schedule moves." },
      { say: "Everything from this lesson happens before the patient is in the room. A calm patient morning starts with a thorough tech morning." },
    ],
    recap: [
      'Read the schedule for the procedure, the side or site, and any alerts such as a latex allergy. Never guess a side.',
      'The preference card lists this surgeon\'s instruments, sutures, supplies and equipment; the surgeon\'s word overrides it.',
      'Check every package before opening it: dry, whole, indicator changed, date or lot readable. Set aside any failure.',
      'Report what is ready and what is missing to the circulator in a short, ordered message.',
    ],
    words: [
      { term: 'preference card', means: 'a surgeon\'s list of instruments, sutures, supplies and equipment for a procedure' },
      { term: 'case cart', means: 'a cart holding the supplies and sets pulled for one case' },
      { term: 'indicator', means: 'tape or strip that changes color to show a package went through sterilization' },
      { term: 'laterality', means: 'which side of the body a procedure is on, left or right' },
      { term: 'handoff', means: 'a short, clear message that passes information to another team member' },
    ],
    homework: {
      deed: 'Write a setup sheet and a handoff message for one procedure',
      how: "1. Pick one procedure in a surgical technology textbook or on the website of a professional group. 2. Write a one-page setup sheet in the style of a preference card: sets, sutures, supplies and equipment, each with a short note on why. 3. Write the 40-word handoff you would give a circulator about it. 4. Read the handoff aloud to a friend and ask them to repeat back what is ready and what is missing. 5. Save both pages.",
      link: 'https://www.ast.org',
    },
  },
  {
    id: 'st202-10',
    title: 'Caring for instruments from the table to sterile processing',
    minutes: 14,
    goals: [
      'Do point-of-use care on instruments before they leave the room',
      'Describe how instruments travel through sterile processing',
      'Report a damaged instrument so it is fixed or removed',
    ],
    steps: [
      {
        say: "The case is over and the patient is gone. You are not done. How you treat the instruments in the next five minutes decides how long they last.",
        board: {
          title: 'ST 202 · Lesson 10: Instrument care',
          lines: [
            'Point-of-use care at the table',
            'Packing and transport',
            'What sterile processing does',
            'Damaged instruments and your report',
          ],
        },
      },
      { say: "Before you leave the room, check that nothing from the case is still on the field: sponges, needles, loose tips and broken pieces." },
      { say: "Blood and tissue that dry on steel are hard to remove and can corrode it. The cleanup starts at the table, before the instruments leave the room." },
      {
        say: "Point-of-use care means wiping soil off during the case and keeping instruments moist after. Use sterile water, not saline, which corrodes steel.",
        board: {
          title: 'Point-of-use care',
          lines: [
            'During the case: wipe blood and tissue off with a moist sponge',
            'Rinse lumens (hollow tubes) with sterile water, not saline',
            'After the case: keep instruments moist so soil cannot dry',
            'Follow your facility\'s policy and the maker\'s instructions',
          ],
        },
      },
      {
        check: {
          ask: "You are rinsing a hollow suction tip at the table after the case. What do you use?",
          replies: ['Sterile saline, since it is gentle', 'Sterile water', 'Nothing; dry it to keep it clean', 'Hand sanitizer'],
          right: 1,
          why: 'Saline contains salt, which pits and corrodes stainless steel over time. Sterile water rinses without that damage.',
        },
      },
      {
        say: "Then you pack the set to go. Open every hinged instrument. Put heavy ones on the bottom, delicate ones on top, and protect any sharp tips.",
        board: {
          title: 'Packing the set to go',
          lines: [
            'Open hinged instruments so surfaces can be cleaned',
            'Heavy instruments on the bottom, delicate ones on top',
            'Protect sharp tips and scope parts',
            'Blades and needles to the sharps box; guard reusable tips',
            'Count the set: nothing leaves missing',
          ],
        },
      },
      { say: "Wear gloves, a gown and eye protection for the breakdown. Instruments that look clean can still carry blood or tissue." },
      { say: "The set goes to sterile processing in a closed, labeled container. Soiled instruments are a biohazard, and they travel the way your facility sets out." },
      {
        say: "In sterile processing, every instrument goes through four steps: decontaminate, inspect, assemble and sterilize. Each step has its own checks.",
        board: {
          title: 'What sterile processing does',
          lines: [
            'Decontaminate: wash by hand or machine, in a dirty zone',
            'Inspect: look for soil, damage, dull edges, loose parts',
            'Assemble: make the set, matching the count sheet',
            'Sterilize: the right method for each item, then store',
          ],
        },
      },
      {
        say: "Every instrument has instructions for use, called an IFU, written by its maker. They say how to clean it, and how to sterilize it. Staff follow them.",
      },
      {
        check: {
          ask: "A delicate scope has instructions for use that differ from the general set's cleaning steps. Which do staff follow?",
          replies: ['The general set\'s steps, to save time', 'The scope maker\'s instructions for use', 'Whatever the surgeon prefers', 'The oldest written policy'],
          right: 1,
          why: 'Every device has its maker\'s instructions for use, based on its materials. Following them keeps it working and keeps patients safe.',
        },
      },
      {
        lab: {
          title: 'Breaking down the table after a case',
          at: 1,
          intro: "Come over to the instrument tray. The case is done and the room is quiet. We will prepare this set to go to sterile processing.",
          steps: [
            {
              do: 'Wipe and moisten the instruments',
              see: 'You wipe visible blood and tissue off with a sponge wet with sterile water, and lay a damp towel over the set to keep soil from drying.',
            },
            {
              do: 'Pack the tray',
              ask: 'Where does the heavy retractor go compared with the fine Metzenbaum scissors?',
              replies: ['On top, so you can find it', 'On the bottom, with the delicate scissors on top', 'In a separate loose pile'],
              right: 1,
              why: 'Heavy items on delicate ones can bend or dull them. Heavy goes on the bottom and delicate goes on top, with tips protected.',
            },
            {
              do: 'Open the hinged instruments',
              see: 'You unlock every clamp and scissor so the box lock and the jaws can be reached by the cleaning process. Nothing is left clamped shut.',
            },
            {
              do: 'Find the damaged scissor',
              ask: 'One scissor will not close smoothly and its tip is bent. What is the right step?',
              replies: ['Send it with the set and say nothing', 'Tag it as damaged and tell sterile processing so it is repaired or removed', 'Throw it in the trash'],
              right: 1,
              why: 'A damaged instrument must not go back in use unnoticed. A clear tag lets sterile processing repair it or pull it, and replace it in the set.',
            },
          ],
          record: 'In your own words: write the steps you take at the table before the set leaves the room.',
          after: 'Moist, open, sorted, protected and counted. Five habits that make instruments last for years.',
        },
      },
      {
        say: "Now the report. When you find a damaged instrument, you tell sterile processing in writing. A short note with the right facts gets it fixed quickly.",
        board: {
          title: 'A damaged-instrument report',
          lines: [
            'Which instrument and which set, by name or tray number',
            'What is wrong: bent tip, dull blade, sticking box lock',
            'When it was found: during or after the case',
            'Whether it was used on a patient',
            'Your name and the room number',
          ],
        },
      },
      {
        code: {
          title: 'Write the damaged-instrument note',
          kind: 'write',
          prompt: "Write a short note to sterile processing about a Metzenbaum scissors in a basic set. Its tip is bent. It was found after the case in Room 4. Say whether it was used.",
          starter: '',
          tests: [
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Names the instrument', uses: 'metzenbaum', flags: 'i' },
            { name: 'Says what is wrong', uses: 'bent' },
            { name: 'Names the room', uses: 'room 4', flags: 'i' },
            { name: 'Says whether it was used', uses: 'used|not used|was not', flags: 'i' },
          ],
          hints: [
            'Name the instrument, the set and what is wrong with it.',
            'Add where and when you found it, and say whether it was used.',
          ],
          solution: "To sterile processing: the Metzenbaum scissors in the basic set has a bent tip. I found it after the case in Room 4. It was not used on the patient after I noticed the bend. Please repair or replace it before the set is used again. Thank you.",
          review: 'A short, factual note: the instrument, the defect, the place and time, whether it was used, and what is asked. No blame.',
          after: 'Plain facts, no blame. That note is how a bad instrument never reaches a patient.',
        },
      },
      {
        explain: {
          ask: "Explain why instruments are kept moist and opened before they leave the room.",
          look: ['dry', 'soil', 'corrode', 'clean', 'surfaces'],
          model: 'Blood and tissue that dry on steel are hard to remove and can corrode it. Keeping instruments moist stops the soil from drying, and opening them lets the cleaning reach every surface.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "A tray that comes back clean, complete and well assembled is the result of careful hands at the table and careful hands in processing." },
      { say: "Sterile processing is the team you never see and always depend on. A kind word and a clear note are how you work with them." },
    ],
    recap: [
      'Start instrument care at the table: wipe soil with sterile water, never saline, and keep instruments moist.',
      'Open hinged instruments, put heavy ones under delicate ones, protect tips and count the set before it leaves.',
      'Sterile processing decontaminates, inspects, assembles and sterilizes by each maker\'s instructions for use.',
      'Report damage in a short, factual note: which instrument, what is wrong, when found and whether it was used.',
    ],
    words: [
      { term: 'point-of-use care', means: 'cleaning and moistening instruments at the table, right after use' },
      { term: 'lumen', means: 'the hollow channel inside a tube-shaped instrument' },
      { term: 'IFU', means: 'instructions for use: the maker\'s directions for cleaning and sterilizing a device' },
      { term: 'decontamination', means: 'washing soiled instruments so they are safe to handle' },
      { term: 'biohazard', means: 'material that can carry infection and needs special handling' },
    ],
    homework: {
      deed: 'Practice point-of-use care on kitchen tools and write a damage note',
      how: "1. After a meal, take three blunt kitchen tools with dried-on food, such as a ladle, tongs and a whisk. 2. Practice the habits: wipe off the soil, keep them moist under a damp towel, open anything that hinges and sort heavy from light. 3. Wash them by hand, then look at each with a flashlight for soil or damage. 4. Write a three-line damage note for one item, as if for sterile processing. 5. Keep your log with the note.",
    },
  },
  {
    id: 'st202-11',
    title: 'The laparoscopic tower, cables and ports',
    minutes: 14,
    goals: [
      'Name the parts of a laparoscopy tower and what each does',
      'Set up and test a camera, light and gas supply for a case',
      'Report an equipment problem clearly and keep a backup ready',
    ],
    steps: [
      {
        say: "Many surgeries today are done through small cuts, with a camera. That means a tower of equipment, and you are often the one who knows how to start it.",
        board: {
          title: 'ST 202 · Lesson 11: The laparoscopy tower',
          lines: [
            'What is on the tower',
            'Camera, light and gas',
            'Ports and the instruments through them',
            'When something fails: the backup plan',
          ],
        },
      },
      { say: "A tower is a team of machines. If you can say what each box does, you can say what is wrong when one stops doing it." },
      { say: "Laparoscopy uses a few small incisions. A camera and long, thin instruments go through ports, short tubes set through the abdominal wall." },
      {
        say: "The tower holds the machines that make the picture and the working space. Learn each box by its job, and you can find a fault quickly.",
        board: {
          title: 'On the laparoscopy tower',
          lines: [
            'Monitor: shows what the camera sees',
            'Camera control unit: turns the scope\'s signal into a picture',
            'Light source: sends bright light down a cable to the scope',
            'Insufflator: fills the abdomen with CO2 gas to make room',
            'Suction and irrigation, and the electrosurgery unit nearby',
          ],
        },
      },
      {
        say: "Before the case begins, the camera gets white balanced. You hold the scope close to a plain white sponge and press the button, so colors look true.",
      },
      {
        check: {
          ask: "The picture on the monitor looks tinted blue-green. What is the most likely fix?",
          replies: ['Replace the monitor', 'White balance the camera against a white sponge', 'Turn up the gas pressure', 'Turn off the light source'],
          right: 1,
          why: 'White balancing teaches the camera what white looks like, so every color is true. It is done each time the camera is set up.',
        },
      },
      {
        say: "The light is strong enough to burn. A live light cable can ignite drapes. Keep it on the scope, or put the source on standby.",
        board: {
          title: 'Light cable safety',
          lines: [
            'Never lay the cable on drapes with the light source on',
            'Put the source on standby when the cable is not on the scope',
            'The scope tip also gets hot: keep it off the patient\'s skin',
            'Check cable ends for damage before the case',
          ],
        },
      },
      {
        say: "Warm, wet air fogs a cold lens. Warm water or an anti-fog solution keeps the picture clear. Wipe the lens with a moist sponge when it smears.",
      },
      {
        say: "The gas is carbon dioxide. The surgeon and anesthesia watch the pressure. You check the tank and tubing, and say if the gas runs low.",
        board: {
          title: 'Gas supply, your part',
          lines: [
            'CO2 tank or supply connected and not empty',
            'Tubing runs clean, no kinks, filter attached',
            'The surgeon and anesthesia manage the pressure',
            'Tell the team at once if the gas supply is running low',
          ],
        },
      },
      {
        lab: {
          title: 'Starting up the tower',
          at: 0,
          intro: "Come to the demonstration table. A tower is wheeled in and nothing is on. Walk me through the start, one box at a time.",
          steps: [
            {
              do: 'Connect the scope to the camera and the light cable',
              see: 'You attach the camera head to the scope, plug in the light cable, and keep the cable on the scope until the source is switched on.',
            },
            {
              do: 'White balance the camera',
              ask: 'What do you aim the scope at to white balance?',
              replies: ['The surgeon\'s gown', 'A plain white sponge held close to the lens', 'The operating light'],
              right: 1,
              why: 'A plain white sponge gives the camera a clean reference for white. A colored gown or a bright lamp would throw the colors off.',
            },
            {
              do: 'Check the gas',
              see: 'You see the tank gauge shows gas, the tubing is straight and the filter is on. The insufflator shows ready. The surgeon will set the pressure.',
            },
            {
              do: 'Lose the picture mid-case',
              ask: 'The monitor goes dark during the case but the camera light is still on. Which check comes first?',
              replies: ['Reboot the whole tower', 'Check the cable from the camera to the control unit, then the monitor input', 'Replace the scope immediately'],
              right: 1,
              why: 'Loose or damaged connections cause most picture problems. A quick look at the camera cable and the monitor input is faster than a reboot.',
            },
          ],
          record: 'In your own words: write the boxes on the tower and the one thing you check first on each.',
          after: 'Know the boxes by their jobs. A fault is just a job not being done.',
        },
      },
      {
        say: "Things fail. When they do, say it plainly, check the simple things first, and keep a backup ready. For a lap case, the backup is the open set.",
        board: {
          title: 'When equipment fails',
          lines: [
            'Say it aloud: "No image" or "No gas"',
            'Check cables, tubing, power and the tank first',
            'Swap the part, such as a spare cable or scope',
            'Biomedical engineering fixes the equipment after the case',
            'Keep an open set ready in case the surgeon converts',
          ],
        },
      },
      {
        check: {
          ask: "The gas stops flowing in the middle of a case. The tank gauge reads empty. What do you do?",
          replies: ['Wait for the surgeon to notice', 'Say "Gas is out", have the circulator bring a full tank and connect it', 'Switch off the monitor', 'Turn up the pressure'],
          right: 1,
          why: 'An empty tank is a simple fix, but only if you say so at once. The circulator swaps it, and the surgeon waits for the space to refill.',
        },
      },
      {
        code: {
          title: 'Write the equipment note',
          kind: 'write',
          prompt: "Write a short note to biomedical engineering about a laparoscopy camera that lost its picture twice in a case. Name the room and say what you checked.",
          starter: '',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Names the room', uses: 'room', flags: 'i' },
            { name: 'Says the picture was lost', uses: 'picture|image', flags: 'i' },
            { name: 'Says what was checked', uses: 'checked|cable', flags: 'i' },
            { name: 'Asks for a repair or check', uses: 'repair|check|inspect', flags: 'i' },
          ],
          hints: [
            'Name the room and the piece of equipment.',
            'Say what happened, what you checked, and what you are asking for.',
          ],
          solution: "To biomedical engineering: the camera in Room 4 lost its picture twice during a laparoscopy today. I checked the camera cable and the monitor input, and the picture came back each time. Please inspect and repair the camera and cable before it is used again.",
          review: 'A factual equipment note: the room, what failed and how often, what was checked, and what is requested. No guessing at the cause.',
          after: 'Facts first, no guessing about the cause. That is a note a repair team can act on.',
        },
      },
      {
        note: {
          prompt: "Write the three things you would check first if the monitor lost its picture mid-case.",
          example: 'Camera cable to the control unit, the monitor input, then whether the light source is on.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Ports come in sizes, often about 5 millimeters and about 10 to 12. Instruments must fit the port, so the preference card lists the sizes." },
      { say: "Long laparoscopic instruments are delicate. Handle the tips gently, check them for fit before the case, and keep them from banging on the stand." },
      { say: "The tower looks complicated, but each box does one job. Learn them in order, and you will be the one the room calls when it acts up." },
    ],
    recap: [
      'The tower has a monitor, camera control unit, light source, insufflator, and nearby suction and electrosurgery.',
      'White balance the camera against a white sponge. Never lay a live light cable on drapes, and keep the scope tip off skin.',
      'Check the CO2 supply and tubing, and tell the team at once if gas is low. The surgeon and anesthesia set the pressure.',
      'When equipment fails, say so, check cables and supply first, swap parts, keep an open set ready and report it to biomedical engineering.',
    ],
    words: [
      { term: 'laparoscopy', means: 'surgery through small incisions using a camera and long, thin instruments' },
      { term: 'trocar', means: 'a sharp-tipped tool that opens a port into the abdomen; also the port itself' },
      { term: 'insufflator', means: 'a machine that fills the abdomen with gas to make room to work' },
      { term: 'white balance', means: 'setting a camera so white looks white' },
      { term: 'biomedical engineering', means: 'the hospital team that tests and repairs medical equipment' },
      { term: 'conversion', means: 'changing from keyhole surgery to an open incision' },
    ],
    homework: {
      deed: 'Draw a labeled laparoscopy tower and a troubleshooting card',
      how: "1. Find a diagram or photo of a laparoscopy tower on a manufacturer's public page or in a library textbook. 2. Redraw it on paper and label each box with its job. 3. On a second page, make a troubleshooting card with three problems: no image, no light and no gas. For each, list the first three things to check. 4. Explain your drawing aloud to a friend and ask what was unclear. 5. Keep both pages.",
    },
  },
  {
    id: 'st202-12',
    title: 'When something goes wrong: reports, safety and speaking up',
    minutes: 14,
    goals: [
      'Respond to a needle stick, a count problem and a specimen error',
      'Write a calm, factual incident report',
      'Speak up with a clear phrase when you see a risk',
    ],
    steps: [
      {
        say: "Every operating room has bad moments. The team that handles them well tells the truth quickly and writes it down plainly.",
        board: {
          title: 'ST 202 · Lesson 12: When something goes wrong',
          lines: [
            'A needle stick or a splash',
            'A count that will not balance',
            'A specimen problem',
            'Speaking up, and writing a report',
          ],
        },
      },
      { say: "Nobody expects a perfect case. They expect that you will notice, say so and act. That habit is what this lesson is about." },
      { say: "Start with your own safety. A needle stick or a blood splash to the eye or mouth can carry infection. How you respond in the first minutes matters." },
      {
        say: "Step back once the team can spare you. Wash the stuck skin with soap and water, flush a splash with clean water, and report it at once.",
        board: {
          title: 'If you are stuck or splashed',
          lines: [
            'Tell the team and have someone relieve you',
            'Needle stick or cut: wash with soap and water',
            'Splash to eyes, nose or mouth: flush with clean water',
            'Report it to your supervisor right away',
            'Employee health follows up on testing and treatment',
          ],
        },
      },
      {
        check: {
          ask: "You are stuck by a used needle. You feel fine and the case is almost over. What do you do?",
          replies: ['Finish the case and mention it next week', 'Tell the team, step out when relieved, wash the site and report it right away', 'Squeeze the site and say nothing', 'Cover it with a bandage and keep working'],
          right: 1,
          why: 'Follow-up works best when it starts quickly, so you report at once. Feeling fine means nothing because infections do not show right away.',
        },
      },
      { say: "In the U.S., the OSHA bloodborne pathogens standard protects workers. Employers must offer hepatitis B vaccine and follow-up after an exposure." },
      {
        say: "Now a count that will not balance. You learned the steps in lesson four. Here is the honest part: you never change a number to make it match.",
        board: {
          title: 'A count that will not balance',
          lines: [
            'Say it: "The count is off by one sponge"',
            'Stop closing; the team searches',
            'Imaging if it is not found; the surgeon decides',
            'Write exactly what happened on the count sheet',
            'Never alter a number to make it match',
          ],
        },
      },
      {
        say: "A false count is a lie that can leave a sponge inside someone. Honesty about a bad count is not optional. It is the whole point of counting.",
      },
      {
        check: {
          ask: "The final count is short by one sponge. The surgeon says, 'Just close, it is probably on the floor somewhere.' What do you do?",
          replies: ['Close, since the surgeon decides', 'Say "The count is off. We must search before closing."', 'Write that the count was correct', 'Say nothing and note it after'],
          right: 1,
          why: 'A short count is stopped and searched. Speaking up politely and clearly is part of your role. The count sheet records what truly happened.',
        },
      },
      {
        say: "Specimens go wrong too. A mislabeled sample can send the wrong result to the wrong patient. The label is read aloud and checked, often by two people.",
        board: {
          title: 'Specimen safety',
          lines: [
            'The surgeon states what the specimen is and where it came from',
            'You pass it to the circulator, who labels it aloud',
            'Patient name, source and date read aloud and checked',
            'Never put it down loose on the field or the back table',
            'Lost or unlabeled specimen: tell the team at once',
          ],
        },
      },
      {
        lab: {
          title: 'A hard moment in Room 4',
          at: 1,
          intro: "Come over to the instrument tray with Rosalind. The case is closing and several things are going wrong. Let's work through them.",
          steps: [
            {
              do: 'The count is off by one needle',
              ask: 'What do you say first?',
              replies: ['Nothing, until the dressing is on', '"The needle count is off. We need to search before closing."', '"I am sure it is fine."'],
              right: 1,
              why: 'You say the problem aloud and plainly, so the team can search while the wound is still open.',
            },
            {
              do: 'The surgeon hands a specimen, unlabeled',
              ask: 'The specimen cup has no label. What is the right step?',
              replies: ['Label it yourself from memory', 'Pass it to the circulator, who labels it aloud with the surgeon\'s words and checks it', 'Leave it on the table'],
              right: 1,
              why: 'The circulator labels specimens aloud and checks them, often with a second person. A label written from memory risks a wrong or lost sample.',
            },
            {
              do: 'Hear a risky comment',
              see: 'A resident starts to lay the pencil on the drapes. You say: "I am concerned. The pencil needs to go in its holder." He pauses, then puts it away.',
            },
            {
              do: 'Choose your words',
              ask: 'Which phrase from a common team-training system signals "stop, this is a safety issue"?',
              replies: ['I am a little confused', 'I am Concerned, Uncomfortable, and this is a Safety issue', 'No offense, but maybe'],
              right: 1,
              why: 'CUS is a phrase used in team training. The words concerned, uncomfortable and safety issue signal to everyone that the team must stop and listen.',
            },
          ],
          record: 'In your own words: write one sentence you could say if a safety problem is happening and you are afraid to speak.',
          after: 'Speaking up is a skill. A clear, calm phrase is easier to say when you have said it before.',
        },
      },
      {
        say: "After the case, an incident report goes into the facility's reporting system. It is a record of facts, not a place to blame or guess.",
        board: {
          title: 'An incident report',
          lines: [
            'What happened, in order, with the time',
            'Who was present and what each person did',
            'What you saw and heard, not what you assume',
            'What was done in response',
            'Leave out blame, opinions and names of patients in free text',
          ],
        },
      },
      {
        code: {
          title: 'Write the report',
          kind: 'write',
          prompt: "Write a short incident report: at closing the sponge count was short by one, the team searched and found the sponge under a drape, and the count then balanced. Stick to facts and times.",
          starter: '',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Mentions the sponge count', uses: 'sponge' },
            { name: 'Says it was found', uses: 'found' },
            { name: 'Includes a time', uses: '\\d{1,2}:\\d{2}|\\bam\\b|\\bpm\\b', flags: 'i' },
            { name: 'Avoids blame words', lacks: 'careless|fault|blame|stupid|lazy', flags: 'i' },
          ],
          hints: [
            'Begin with the time and what you saw: the count was short by one sponge.',
            'Then say what the team did, where it was found and that the count balanced.',
          ],
          solution: "At 10:42 AM, at closing, the sponge count was short by one. I told the surgeon and the circulator. The team searched the field, the floor and the drapes. At 10:46 AM the missing sponge was found under a drape. The recount balanced and closing continued.",
          review: 'Facts in order with times: the count was short, who was told, what was searched, where it was found, and the result. No blame or guesses.',
          after: 'Time, facts, actions, result. A report like that protects the next patient.',
        },
      },
      {
        note: {
          prompt: "Write the three things a good incident report always has, and one thing it never has.",
          example: 'Time, facts, what was done. Never blame or a guess about someone\'s motives.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "A report is not a punishment. Facilities read them for patterns, so a small repeated problem is fixed before it becomes a big one." },
      { say: "Keep patient privacy in every report and conversation. Talk about a case only with those on the team, and never take a photo in the room." },
      { say: "The best teams do not make fewer mistakes. They say them aloud sooner, and they write them down honestly." },
    ],
    recap: [
      'After a needle stick or splash, tell the team, wash or flush at once and report it right away so follow-up can begin.',
      'Never alter a count to make it match. A short count stops the closing until the team searches.',
      'Specimens are labeled aloud and checked as your facility requires; a loose or unlabeled one is reported at once.',
      'Speak up with a clear phrase, and write incident reports as calm facts in order, with times and no blame.',
    ],
    words: [
      { term: 'incident report', means: 'a written, factual record of an unexpected event, kept by the facility' },
      { term: 'bloodborne pathogen', means: 'a germ in blood that can cause disease, such as hepatitis B' },
      { term: 'exposure', means: 'contact with blood or body fluid through a stick, cut or splash' },
      { term: 'employee health', means: 'the hospital service that tests and treats staff after an exposure' },
      { term: 'speaking up', means: 'stating a safety concern clearly, whoever you are talking to' },
    ],
    homework: {
      deed: 'Write a mock incident report and rehearse a speak-up script',
      how: "1. Invent a safe, fictional operating room problem: a short count, a mislabeled cup, or a pencil laid on a drape. 2. Write a 100-word factual incident report with times and no blame. 3. Write a two-line speak-up script using the words concerned, uncomfortable and safety issue. 4. Read the script aloud to a friend and ask them to respond as a surgeon would. 5. Keep the report and the script.",
      link: 'https://www.osha.gov/bloodborne-pathogens',
    },
  },
  {
    id: 'st202-13',
    title: 'Project: plan your procedure setup pack',
    minutes: 13,
    goals: [
      'Choose one procedure and say what your setup pack will hold',
      'Write a success check a friend could use to test it',
      'Plan four short sittings and the sources you will use',
    ],
    steps: [
      {
        say: "For the last unit you build one thing and keep it: a setup pack for one operation. It is a study project that shows you can think like a scrub tech.",
        board: {
          title: 'ST 202 · Lesson 13: Plan the pack',
          lines: [
            'The project: a setup pack for one procedure',
            'Choosing the procedure and the scope',
            'What the pack holds, and how you will test it',
            'Sources, time and the four sittings',
          ],
        },
      },
      { say: "Keep it small enough to finish. Each sitting should take 30 to 45 minutes, and each should leave you with something you can show." },
      { say: "Four lessons, four sittings. This one plans it. Next you build it, then you test and improve it, and last you finish it and learn how to show it." },
      {
        say: "Choose one procedure. A laparoscopic gallbladder removal is a good default, since it uses this unit's tower and ports. An open appendectomy works too.",
        board: {
          title: 'Choosing the procedure',
          lines: [
            'Pick one you can find in a textbook or library book',
            'Default: laparoscopic cholecystectomy (gallbladder removal)',
            'Alternative: open appendectomy',
            'Small is better: one procedure, done well',
          ],
        },
      },
      {
        say: "The pack has four parts: an instrument list like a preference card, a table layout, a count sheet, and a short spoken walkthrough.",
        board: {
          title: 'The four parts of the pack',
          lines: [
            '1. Instrument and supply list: name, family, use, stage',
            '2. Layout: Mayo stand and back table, drawn or photographed',
            '3. Count sheet: sponges, sharps, instruments, with a method',
            '4. A three-minute spoken walkthrough, recorded on your phone',
          ],
        },
      },
      {
        check: {
          ask: "Which choice makes the best scope for this project?",
          replies: ['Every procedure in the textbook, to be thorough', 'One procedure, built carefully with all four parts', 'Four procedures with only a list for each', 'A rare procedure you have never read about'],
          right: 1,
          why: 'One procedure with all four parts gives you something finished and testable. A bigger scope would leave you with four half-done lists.',
        },
      },
      {
        say: "Use real sources: a surgical technology textbook from a library, the Association of Surgical Technologists website, and your notes from this class.",
      },
      {
        say: "Remember what this is. It is a study document. It never replaces your facility's preference card, your instructor, or a surgeon's word in a real case.",
        board: {
          title: 'What the pack is and is not',
          lines: [
            'It is: proof you can plan a setup and explain it',
            'It is not: a clinical guide for real patients',
            'Stand-ins only: household items for any hands-on layout',
            'Mark what you are unsure of, and ask a real expert',
          ],
        },
      },
      { say: "Think about time too. Four sittings is about two hours of work in all, so choose a plan you could finish on a busy week." },
      {
        say: "Now the success check. Write it first. Something like: a friend can read my list and layout, and set a table of stand-ins in the right order.",
      },
      {
        check: {
          ask: "Which success check can a friend actually test?",
          replies: ['The pack feels professional', 'A friend can lay out stand-in items in the right order using only my layout page', 'I worked on it for a long time', 'It looks like the textbook'],
          right: 1,
          why: 'A good check is something another person can try and see. Feelings and effort cannot be tested, but a friend laying out items from your page can.',
        },
      },
      {
        lab: {
          title: 'Planning at the instrument tray',
          at: 1,
          intro: "Come over to the instrument tray. A list for a gallbladder case is laid out in no order. Let's sort it the way your pack will.",
          steps: [
            {
              do: 'Sort the tray by stage of the case',
              ask: 'The list includes a clip applier, a needle holder and a trocar. Which comes first in the case?',
              replies: ['The clip applier', 'The needle holder', 'The trocar to make the ports'],
              right: 2,
              why: 'Ports are placed first to make the working space and the way in. The clip applier comes during the work, and the needle holder is for closing.',
            },
            {
              do: 'Decide what stays on the back table',
              see: 'You keep the knife, first graspers and trocars on the Mayo stand. The clip applier, specimen bag and closure sutures wait on the back table.',
            },
            {
              do: 'Find a gap in the list',
              ask: 'The list has nothing for bleeding on the surface of the liver. What do you add?',
              replies: ['Nothing; bleeding does not happen', 'Suction and irrigation, and the electrosurgery hook, as the surgeon prefers', 'A second needle holder'],
              right: 1,
              why: 'Suction and irrigation clear the field, and electrosurgery controls small bleeding. Checking the list for gaps is part of the planning.',
            },
          ],
          record: 'In your own words: write the four parts of your pack and which one you expect to be hardest.',
          after: 'A plan that names the parts and the check is already half the project.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: "Write four to six sentences: the procedure you chose, the four parts of your pack, your success check, and the three sources you will use.",
          starter: '',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Names the pack parts', uses: 'list' },
            { name: 'Mentions the layout or count sheet', uses: 'layout|count' },
            { name: 'States a success check', uses: 'friend|check|test', flags: 'i' },
            { name: 'Names a source', uses: 'textbook|library|association|AST|notes', flags: 'i' },
          ],
          hints: [
            'Start with the procedure and the four parts of the pack.',
            'Then give the check a friend could use, and name your sources.',
          ],
          solution: "I chose a laparoscopic gallbladder removal. My pack will have four parts: an instrument list with the family, use and stage of each item, a layout of the Mayo stand and back table, a count sheet, and a three-minute spoken walkthrough. My success check is that a friend can set a table of stand-in items in the right order from my layout page alone. My sources are a library surgical technology textbook, the Association of Surgical Technologists website and my notes from this class.",
          review: 'A clear plan: one procedure, the four parts, a success check another person can test, and real sources. It should also be realistic for four sittings.',
          after: 'You have a plan and a way to test it. Keep this page. You will come back to it in lesson fifteen.',
        },
      },
      {
        note: {
          prompt: "Write the dates of your next three sittings and what you will finish in each.",
          example: 'Sat: list and layout. Tue: count sheet and friend test. Thu: fixes, walkthrough, résumé line.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Write your plan on one page. If it does not fit on one page, the scope is too big." },
      { say: "Ask one person to read it before you start, such as a friend, an instructor or a working technologist. A second pair of eyes catches gaps early." },
      { say: "A finished small project beats an ambitious one that stalls. Pick the smaller plan, and you will have something to show." },
    ],
    recap: [
      'Choose one procedure, such as a laparoscopic cholecystectomy, and aim to finish it well.',
      'The pack has four parts: an instrument list, a layout, a count sheet and a recorded spoken walkthrough.',
      'It is a study project with stand-ins for any hands-on work; never a guide for real patients.',
      'Write a success check a friend can test, and plan your sources and four sittings.',
    ],
    words: [
      { term: 'setup pack', means: 'your own study document: list, layout, count sheet and walkthrough for one procedure' },
      { term: 'scope', means: 'how much a project will cover, and what it will leave out' },
      { term: 'success check', means: 'a test another person can run to see if the work is done' },
      { term: 'stand-in', means: 'a household item used in place of a real instrument for practice' },
    ],
    homework: {
      deed: 'Choose your procedure and write the pack plan and success check',
      how: "1. Choose one procedure and find it in a surgical technology textbook at a library, or on the Association of Surgical Technologists website. 2. Write the plan from today's exercise: the procedure, the four parts, your success check and your sources. 3. Pick three dates for your next sittings and write what you will do in each. 4. Share the plan with a friend and ask them to restate your success check back to you. 5. Save the plan where you can find it.",
      link: 'https://www.ast.org',
    },
  },
  {
    id: 'st202-14',
    title: 'Project: build the list and the layout',
    minutes: 14,
    goals: [
      'Write instrument list entries with family, use and stage',
      'Lay out a Mayo stand and a back table in order of use',
      'Draw or photograph your layout with stand-in items',
    ],
    steps: [
      {
        say: "Today you build parts one and two of your pack: the instrument list and the layout. This is the longest sitting, so settle in.",
        board: {
          title: 'ST 202 · Lesson 14: Build it',
          lines: [
            'Part 1: the instrument and supply list',
            'Part 2: the layout, in order of use',
            'Sorting Mayo stand from back table',
            'Photographing or drawing the result',
          ],
        },
      },
      { say: "A good list has one line per item. Each line gives the name, the family, what it is for, and the stage of the case where it first appears." },
      {
        say: "Here is a model for a laparoscopic gallbladder case. Your surgeon's card changes it. Treat this as a draft to test, not as the one right list.",
        board: {
          title: 'Model entries, lap cholecystectomy',
          lines: [
            'Scalpel #11 or #15 · cutting · port incisions · entry',
            'Trocars, 5 mm and 10-12 mm · access · make the ports · entry',
            'Graspers and a dissector · grasping · hold and separate · work',
            'Clip applier · clamping · closes the duct and vessel · work',
            'Retrieval bag · supply · brings the gallbladder out · end',
          ],
        },
      },
      {
        check: {
          ask: "Which entry is written correctly, with name, family, use and stage?",
          replies: ['Kelly clamp', 'Kelly clamp · clamping · pinches small vessels · work', 'Clamp for stuff', 'Used during the operation'],
          right: 1,
          why: 'A complete entry has all four parts: name, family, use and stage. The others leave out the facts a reader needs to use the list.',
        },
      },
      { say: "Start with the instruments you know. Add the rest from your textbook and mark anything you are not sure about with a question mark." },
      { say: "Order matters. Sort your list by stage: entry, exposure, work and closing. A list in stage order turns into a layout almost by itself." },
      {
        say: "Now the layout. The Mayo stand holds what you use first and most. The back table holds the rest, sorted by family so you can find it.",
        board: {
          title: 'Layout rules',
          lines: [
            'Mayo stand: scalpel, graspers, clamps, scissors, first sutures',
            'Back table: extra sets, clips, specimen bag, closure items',
            'Sharps in one spot, with a neutral zone',
            'Group by family; handles toward the surgeon\'s side',
            'Keep it tidy: you must find things without looking',
          ],
        },
      },
      {
        check: {
          ask: "Which item belongs on the back table at the start of a gallbladder case?",
          replies: ['The scalpel for the first incision', 'The first grasper', 'The specimen bag, used at the end of the case', 'The suction tip'],
          right: 2,
          why: 'The specimen bag is used at the end, so it waits on the back table. The first-use items stay within reach on the Mayo stand.',
        },
      },
      {
        say: "Test the layout with stand-ins, never real sharps. Use blunt kitchen items: tongs for clamps, a spoon for a retractor, a capped pen for a scalpel.",
        board: {
          title: 'Stand-ins for the layout',
          lines: [
            'Scalpel: a capped pen or a wooden spoon handle',
            'Clamps: tongs or kitchen tweezers',
            'Scissors: round-tip kitchen scissors, closed',
            'Sutures: a few pieces of string on a paper card',
            'Neutral zone: a tray or a taped square',
          ],
        },
      },
      {
        lab: {
          title: 'Laying out the stand',
          at: 0,
          intro: "Come to the demonstration table. A bare stand and a table are waiting. Set the start of a gallbladder case, and say why.",
          steps: [
            {
              do: 'Set the Mayo stand',
              ask: 'Which pair belongs closest to your hand on the Mayo?',
              replies: ['Scalpel and first graspers', 'Clip applier and specimen bag', 'Closure sutures'],
              right: 0,
              why: 'The first steps use the knife and graspers, so they sit closest. Items for later steps wait further back or on the back table.',
            },
            {
              do: 'Place the sharps',
              see: 'You put the blade and needles in one marked spot on the stand, next to the neutral zone tray, and the team knows exactly where they are.',
            },
            {
              do: 'Fill the back table',
              ask: 'How do you group items on the back table?',
              replies: ['By when you bought them', 'By family and stage, so you can find things without looking', 'Randomly, to save time'],
              right: 1,
              why: 'Grouping by family and stage means your hand knows where to reach. Random order costs seconds when seconds matter.',
            },
            {
              do: 'Check the whole layout',
              see: 'From where you stand, you can reach every Mayo item without looking and name each item on the back table. Nothing sharp is out of its spot.',
            },
          ],
          record: 'In your own words: write the rule you used to decide what goes on the Mayo stand.',
          after: 'The layout is the list made physical. If one does not match the other, fix the list.',
        },
      },
      {
        code: {
          title: 'Write three list entries',
          kind: 'write',
          prompt: "Write three list entries for your procedure. Each line: the name, the family, what it is for, and the stage of the case, separated by dots or dashes.",
          starter: '',
          tests: [
            { name: 'Between 25 and 100 words', words: [25, 100] },
            { name: 'Three lines', uses: '(.*\\n.*\\n.*)' },
            { name: 'Uses a family word', uses: 'cutting|clamping|grasping|retract|suction|access|supply', flags: 'i' },
            { name: 'Names a stage', uses: 'entry|exposure|work|closing|end', flags: 'i' },
            { name: 'Says what it is for', uses: 'hold|cut|close|clamp|make|bring|clear|seal', flags: 'i' },
          ],
          hints: [
            'One line per item: name, then family, then use, then stage.',
            'Use the stages entry, exposure, work and closing.',
          ],
          solution: "Scalpel #11 · cutting · makes the small port incisions · entry\nClip applier · clamping · closes the duct and vessel · work\nNeedle holder · needle holding · closes the port sites · closing",
          review: 'Each line has the name, family, use and stage. Short and complete, in the order a scrub tech would need them.',
          after: 'Three good lines show the pattern. Now repeat it for the rest of your list.',
        },
      },
      {
        explain: {
          ask: "Explain how you decided what goes on the Mayo stand and what stays on the back table.",
          look: ['order', 'first', 'stage', 'reach', 'later'],
          model: 'I put what I use first and most on the Mayo stand, within reach, and keep what comes later in the case, such as the specimen bag and closure sutures, on the back table, grouped by family and stage.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "If an item will not fit on the Mayo stand, that is information. Ask whether it is really needed now, or whether it belongs on the back table." },
      { say: "Write a short note on any item whose use you are unsure of, and ask a real technologist or instructor later. Honest gaps beat confident mistakes." },
      { say: "Check your list against the layout one more time. Every item on the list should have a place, and every place should have an item." },
      { say: "Keep the stand-ins blunt and the work clean. Real knives, needles and chemicals have no place in this project." },
      { say: "Take photos or draw the layout before you tidy it away. Label each item and note the stage. That page is part two of your pack." },
    ],
    recap: [
      'Each list entry has four parts: name, family, use and stage of the case. Sort the list by stage.',
      'The Mayo stand holds what you use first and most; the back table holds the rest, grouped by family and stage.',
      'Build the layout with blunt stand-ins and never real sharps. Keep sharps in one spot beside a neutral zone.',
      'Photograph or draw and label the layout; it is part two of your pack.',
    ],
    words: [
      { term: 'stage', means: 'a phase of the operation such as entry, exposure, work or closing' },
      { term: 'layout', means: 'where each item sits on the Mayo stand and the back table' },
      { term: 'clip applier', means: 'an instrument that places small metal clips to close a duct or vessel' },
      { term: 'retrieval bag', means: 'a small bag used to bring tissue out through a port' },
    ],
    homework: {
      deed: 'Write the full instrument list and make a labeled layout',
      how: "1. Write your instrument and supply list, with 18 to 25 entries, each with name, family, use and stage. 2. Sort it by stage. 3. Lay out the first stages on a table using blunt household stand-ins and a tray for the neutral zone. No real knives or needles. 4. Take photos or draw the layout, and label every item. 5. Mark any item you are unsure about, to ask an instructor or a working technologist later.",
    },
  },
  {
    id: 'st202-15',
    title: 'Project: test your pack and improve it',
    minutes: 13,
    goals: [
      'Test your pack with a friend and measure the result',
      'Audit your list and count sheet against a checklist',
      'Make three specific improvements and log them',
    ],
    steps: [
      {
        say: "Part three of the project is the hard honest part: finding what is wrong. A pack that has never been tested is only a guess.",
        board: {
          title: 'ST 202 · Lesson 15: Test and improve',
          lines: [
            'Part 3: the count sheet',
            'A friend test, and a score',
            'An audit against a checklist',
            'Three improvements, written down',
          ],
        },
      },
      { say: "First finish the count sheet. It lists every sponge, sharp and instrument you expect, with columns for opening, added and final counts." },
      {
        say: "Build the count sheet in a table. Each row is a kind of item. Each column is a moment when you count. Leave room for both counters to initial.",
        board: {
          title: 'The count sheet',
          lines: [
            'Rows: sponges, needles, blades, other sharps, instruments',
            'Columns: opening, added, final, difference',
            'Space for the scrub and circulator to initial',
            'A line for notes: any broken or missing item',
          ],
        },
      },
      {
        check: {
          ask: "Which column catches an item added mid-case?",
          replies: ['Opening', 'Added', 'Difference only', 'Initials'],
          right: 1,
          why: 'Every item added during the case goes in the Added column so the final total can be checked against the opening count plus the additions.',
        },
      },
      { say: "Fill in the sheet with a made-up case first. If the columns do not add up on paper, they will not add up in a room." },
      { say: "Next, test the whole pack on a friend. Give them only your list and your layout page, with stand-in items and a table, and ask them to set it up." },
      {
        say: "Watch without helping. Count the items they place correctly and the ones they miss. A hesitation is a gap in your page.",
        board: {
          title: 'The friend test',
          lines: [
            'Hand over the list and layout only; no explanations',
            'Time the setup and note every hesitation',
            'Count items placed correctly out of the total',
            'Ask afterward: what was unclear?',
          ],
        },
      },
      {
        solve: {
          title: 'Score the test',
          prompt: 'Your list has 24 items. Your friend placed 18 of them correctly on the stand and table using only your pages. What percent of the list was set up correctly?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Correct items divided by total items: 18 ÷ 24.',
            '18 ÷ 24 = 0.75. Multiply by 100.',
          ],
          solution: '18 ÷ 24 = 0.75, which is 75 percent. The 6 misplaced items are the first things to fix in your pages.',
          after: 'Seventy-five percent is a start. The six misses are a map of what to repair.',
        },
      },
      {
        check: {
          ask: "Your friend missed the same three items because your list does not say which stage they belong to. What is the best fix?",
          replies: ['Tell the friend to read more carefully', 'Add the stage to each entry and mark where it sits in the layout', 'Delete those three items', 'Do nothing; the friend was tired'],
          right: 1,
          why: 'When a reader misses the same items, the pages are unclear. Adding the stage and the position fixes the cause, not the reader.',
        },
      },
      {
        say: "Then audit yourself against a checklist. Every family covered? Every item with a use? Sharps in one place? Count sheet complete?",
        board: {
          title: 'Audit checklist',
          lines: [
            'Every family represented, nothing duplicated',
            'Every entry has name, family, use and stage',
            'Layout matches the list, and sharps have one spot',
            'Count sheet covers sponges, sharps and instruments',
            'Anything uncertain is marked for an expert',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing the tray against your list',
          at: 1,
          intro: "Come over to the instrument tray. A sample pack is on the stand with three planted problems. Find them the way you will audit yours.",
          steps: [
            {
              do: 'Read the list against the tray',
              ask: 'The list shows one needle holder, but the tray has two. What is the problem?',
              replies: ['None; extras are fine', 'The list and the tray disagree, so the count would be wrong', 'The tray is correct and the list should be ignored'],
              right: 1,
              why: 'The list is what the count is checked against. A mismatch must be fixed, either in the tray or on the list.',
            },
            {
              do: 'Check the sharps',
              see: 'The blades and needles are in two different spots on the stand. You mark it: sharps must live in one spot so everyone knows where they are.',
            },
            {
              do: 'Check the entries',
              ask: 'An entry says only "Metzenbaum". What is missing?',
              replies: ['Nothing; the name is enough', 'Its family, use and stage', 'A picture only'],
              right: 1,
              why: 'The list must say what each item is for and when it is used. A name alone does not help the reader set up or anticipate.',
            },
          ],
          record: 'In your own words: write the three problems you found and how you would fix each.',
          after: 'Audits find what the author cannot see. Do them on your own work every time.',
        },
      },
      {
        code: {
          title: 'Log your improvements',
          kind: 'write',
          prompt: "Write an improvement log with three entries. Each says what was wrong, how you found it, and what you changed.",
          starter: '',
          tests: [
            { name: 'Between 45 and 150 words', words: [45, 150] },
            { name: 'Three entries', uses: '(.*\\n.*\\n.*)' },
            { name: 'Says what was wrong', uses: 'wrong|missed|missing|unclear', flags: 'i' },
            { name: 'Says what was changed', uses: 'changed|added|fixed|moved|rewrote', flags: 'i' },
            { name: 'Says how it was found', uses: 'friend|audit|test', flags: 'i' },
          ],
          hints: [
            'For each entry write: found by, wrong, changed.',
            'Use your friend test, your audit and your count sheet as sources.',
          ],
          solution: "1. Friend test: three items were missed because the stage was unclear. I added the stage to every entry.\n2. Audit: the sharps were in two spots on the layout. I moved them to one marked spot.\n3. Audit: the count sheet had no added column. I added it and tested the totals.",
          review: 'Three honest entries: what was wrong, how it was found by a test or audit, and a specific change. Specific, not vague.',
          after: 'A log of real fixes is evidence you can show. Keep it with the pack.',
        },
      },
      {
        note: {
          prompt: "Write the one thing your friend test taught you that you could not have found alone.",
          example: 'My friend did not know which scissors I meant, so I added the picture and the family to each line.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Do the work in this order: friend test, audit, fix, then test again if you can. Each pass should find less than the one before." },
      { say: "After fixing, run the friend test again if you can, with a different friend. A second tester finds problems the first one worked around." },
      { say: "Rate each fix by how many items it affects. Fix the unclear stage labels first, because they cause the most misses." },
      { say: "Keep the old version of each page. Seeing the first draft beside the final is proof of how much you learned." },
      { say: "Testing is not failure. Every fix you make now is a mistake nobody makes in the room later." },
    ],
    recap: [
      'The count sheet has rows for each kind of item and columns for opening, added, final and difference, with room for initials.',
      'Test your pack on a friend using only your pages, and score it: items placed correctly out of the total.',
      'Audit against a checklist: families covered, every entry complete, layout matching the list, sharps in one spot.',
      'Fix the cause when a reader misses things, then log each improvement with what was wrong and what changed.',
    ],
    words: [
      { term: 'count sheet', means: 'the written form on which sponges, sharps and instruments are counted' },
      { term: 'audit', means: 'a careful check of your own work against a list of standards' },
      { term: 'improvement log', means: 'a written record of what you found wrong and how you fixed it' },
      { term: 'hesitation', means: 'a pause by the tester that shows an unclear part of your pages' },
    ],
    homework: {
      deed: 'Make the count sheet, test the pack on a friend and log three fixes',
      how: "1. Build the count sheet as a table with rows for each item type and columns for opening, added, final and difference. 2. Give a friend only your list and layout pages, with stand-in items on a table, and ask them to set it up. Do not help. 3. Count the items placed correctly and calculate the percent. 4. Run the audit checklist from today on your own pages. 5. Fix at least three things and write the improvement log. Keep the corrected pages and the log.",
    },
  },
  {
    id: 'st202-16',
    title: 'Project: finish it, show it and say it',
    minutes: 13,
    goals: [
      'Assemble the pack and record a clear three-minute walkthrough',
      'Write an honest résumé line and portfolio caption for the project',
      'Answer an interview question about it and plan what to learn next',
    ],
    steps: [
      {
        say: "Part four: finish the pack, record yourself walking through it, and learn to describe it honestly to an employer or a program.",
        board: {
          title: 'ST 202 · Lesson 16: Finish and show',
          lines: [
            'Assemble and record the walkthrough',
            'The honest résumé line and portfolio page',
            'An interview answer in four steps',
            'What to learn next',
          ],
        },
      },
      { say: "Put the pack together in one folder or one document: the plan, the list, the layout photos, the count sheet, the improvement log and the recording." },
      {
        say: "The walkthrough is a three-minute recording. Pretend a new tech stands beside you. Show the layout and explain each stage in order.",
        board: {
          title: 'The three-minute walkthrough',
          lines: [
            'Say the procedure and the stages first',
            'Show the Mayo stand, then the back table',
            'Say each item\'s family and use as you point',
            'End with the count: when and how it is done',
            'Practice twice; record once; keep it calm',
          ],
        },
      },
      {
        check: {
          ask: "Which opening is best for your walkthrough recording?",
          replies: ['Um, so this is my project', 'Here is a gallbladder case setup, in four stages: entry, exposure, work, closing', 'I did this for class', 'Please ignore the mess'],
          right: 1,
          why: 'A clear opening names the procedure and the stages, so a listener knows what to expect. It sounds prepared and keeps the walkthrough on track.',
        },
      },
      { say: "Now the résumé line. Say what you made and what it shows, in one line, with a verb first. Be honest about what it is: a study project." },
      {
        say: "Never claim experience you do not have. A study project is a real thing to show, and employers value it when it is described accurately.",
        board: {
          title: 'Writing the résumé line',
          lines: [
            'Start with a verb: Built, Designed, Tested',
            'Name the procedure and the parts of the pack',
            'Add one result: your real friend test score, never invented',
            'Say it is a study project; never imply clinical experience',
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line is accurate for a student with this project?",
          replies: ['Assisted in 20 laparoscopic surgeries', 'Built a study setup pack for one case: list, layout, count sheet; friend-tested', 'Experienced surgical technologist', 'Expert in all surgical instruments'],
          right: 1,
          why: 'The accurate line names what you made, says what it includes and gives a real result. The others claim experience or expertise you do not have.',
        },
      },
      {
        say: "A portfolio page shows the work. Put the first page of the list, a photo of the layout and the recording link, with two sentences on what you learned.",
      },
      {
        say: "In an interview, you may be asked about it. Answer in four steps: the situation, what you did, how you checked it and what you learned.",
        board: {
          title: 'An interview answer in four steps',
          lines: [
            'Situation: I wanted to practice setting up a real case',
            'Action: I built a list, a layout and a count sheet',
            'Check: a friend tested it; I fixed what they missed',
            'Lesson: I now check a setup against the stage of the case',
          ],
        },
      },
      {
        lab: {
          title: 'A final walkthrough at the table',
          at: 0,
          intro: "Come to the demonstration table. I am your first listener. Walk me through a setup, and I will tell you what I heard.",
          steps: [
            {
              do: 'Open with the stages',
              see: 'You say: Here is the setup for a gallbladder case, in four stages. Entry, exposure, work, closing. I know what is coming and can follow along.',
            },
            {
              do: 'Point at the stand',
              ask: 'As you point at the Mayo stand, what do you say about each item?',
              replies: ['Only its name', 'Its name, family and use, and when it is used', 'Nothing; the audience can see it'],
              right: 1,
              why: 'Name, family, use and stage show that you understand the item and not just its label.',
            },
            {
              do: 'Finish with the count',
              ask: 'How do you end the walkthrough?',
              replies: ['By thanking the audience only', 'By describing when counts are done and what happens if one is off', 'By skipping the count'],
              right: 1,
              why: 'The count is the safety close of every case. Ending on it shows you know the most important habit.',
            },
          ],
          record: 'In your own words: write the first sentence of your walkthrough.',
          after: 'You sound like someone who has thought about the room. That is the goal.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: "Write a one-sentence résumé line for your project. Start with a verb, name the procedure and what is in the pack, add a result, and make clear it is a study project.",
          starter: '',
          tests: [
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Starts with a verb', uses: '^(Built|Designed|Created|Developed|Wrote|Tested)', flags: 'i' },
            { name: 'Names the pack parts', uses: 'list|layout|count' },
            { name: 'Says it is a study project', uses: 'study|practice|student', flags: 'i' },
            { name: 'Avoids claims of clinical experience', lacks: 'assisted in|scrubbed in|performed|certified|licensed', flags: 'i' },
          ],
          hints: [
            'Begin with Built or Designed, then the procedure and the parts.',
            'Add a result such as a friend test score, and say it is a study project.',
          ],
          solution: "Built a student study project, a setup pack for a laparoscopic gallbladder case with an instrument list, Mayo stand layout, count sheet and recorded walkthrough, tested with a friend (use your own real score).",
          review: 'One honest sentence: a strong verb, what the pack holds, a measured result and clear labeling as a study project. No claim of clinical experience.',
          after: 'Honest and specific. That one line is worth more than a long claim you cannot back up.',
        },
      },
      {
        explain: {
          ask: "Explain in your own words how you would describe this project honestly in an interview.",
          look: ['study', 'built', 'tested', 'friend', 'learned'],
          model: 'I would say I built a study setup pack for one procedure, tested it with a friend, fixed what they missed, and learned to check a setup by the stage of the case. I would not claim any real operating room experience.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next, ST 301 teaches whole procedures and ST 302 the team. Accredited programs and the national certifying exam are the road to the job." },
      { say: "Say what you would do differently next time. That reflection is often what an interviewer remembers best." },
      { say: "Plan one more small step after this class. It could be reading a chapter, visiting a program's open house, or speaking with a working technologist." },
      { say: "Check every page one last time for spelling, clear photos and labels. Small errors in a finished project hurt more than you would think." },
      { say: "Your pack shows how you think. Keep it, update it as you learn, and bring it to your next class, program application or interview." },
    ],
    recap: [
      'Assemble the plan, list, layout photos, count sheet, improvement log and a three-minute recording in one place.',
      'Walk through the setup by stage, naming each item\'s family and use, and end with the count.',
      'Write an honest résumé line that starts with a verb, names the pack and a result, and says it is a study project.',
      'Answer an interview question in four steps: situation, action, check and lesson. Then keep learning in ST 301 and ST 302.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'walkthrough', means: 'a spoken tour of your work, step by step' },
      { term: 'résumé line', means: 'a one-sentence description of what you did and what it shows' },
      { term: 'accredited program', means: 'a school program approved by a recognized outside body' },
      { term: 'certification', means: 'a credential earned by passing a recognized exam' },
    ],
    homework: {
      deed: 'Finish the pack: record the walkthrough and write your résumé line',
      how: "1. Put the plan, list, layout photos, count sheet and improvement log in one folder or document. 2. Practice your three-minute walkthrough twice, then record it on your phone, showing the layout and ending with the count. 3. Write your one-sentence résumé line and a two-sentence portfolio caption, making clear it is a study project. 4. Write a four-step interview answer and say it aloud to a friend. 5. Look up what accredited surgical technology programs and the national certifying exam require, and write down one next step.",
      link: 'https://www.nbstsa.org',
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
  {
    ask: 'A medium clamp in your hand has grooves along the whole length of its jaws. Which clamp is it?',
    replies: ['Kelly', 'Kocher', 'Crile', 'Babcock'],
    right: 2,
    why: 'Grooves along the whole jaw mean a Crile. A Kelly has grooves on the front half only, a Kocher is heavy with a tooth at the tip, and a Babcock is a smooth grasping clamp.',
  },
  {
    ask: 'A hemostat slips off the Mayo stand and hits the floor. What is the right response?',
    replies: ['Say "Dropped", have it removed and pass a clean one', 'Wipe it and pass it', 'Pass it without a word', 'Hold it until the case ends and then mention it'],
    right: 0,
    why: 'An instrument that leaves the sterile field is no longer sterile. You say so, the circulator removes it and you pass a replacement. Wiping does not make it sterile.',
  },
  {
    ask: 'A 27-inch suture strand is used for interrupted stitches that each take 5 inches, knot included. How many whole stitches fit?',
    replies: ['4', '5', '6', '7'],
    right: 1,
    why: '27 divided by 5 is 5.4, so 5 whole stitches fit and use 25 inches. The leftover 2 inches cannot make another stitch.',
  },
  {
    ask: 'The surgeon asks for a different suture than the one on the preference card. What do you do?',
    replies: ['Refuse until the card is changed', 'Give the card\'s suture anyway', 'Ask the circulator to decide', 'Provide the one the surgeon asked for and update the card afterward'],
    right: 3,
    why: 'The preference card is a guide. The surgeon\'s word wins in the room, and the card is corrected afterward so the next case matches.',
  },
  {
    ask: 'The sterilization indicator on a wrapped tray has not changed color. What do you do?',
    replies: ['Set the tray aside as unprocessed and tell sterile processing', 'Open it and check the tape inside', 'Use it if the case is urgent', 'Change the tape yourself'],
    right: 0,
    why: 'An unchanged indicator means the package may not have been processed. It is never used. You set it aside and report it.',
  },
  {
    ask: 'A laparoscopy light cable is disconnected from the scope while the light source is still on. What do you do?',
    replies: ['Lay it on the drapes', 'Leave it dangling over the patient', 'Put the source on standby or switch it off', 'Point it at the ceiling'],
    right: 2,
    why: 'A live light cable can get hot enough to burn or ignite drapes. It stays on the scope, or the source goes to standby.',
  },
  {
    ask: 'You are stuck by a used needle near the end of a case. What is the right action?',
    replies: ['Finish and mention it next week', 'Squeeze it and keep working silently', 'Cover it and say nothing', 'Tell the team, be relieved, wash the site and report it right away'],
    right: 3,
    why: 'Quick reporting starts follow-up and treatment sooner. You wash the site with soap and water and report it at once.',
  },
  {
    ask: 'Opening count: 12 sponges. Final count shows 11 you can show. What do you do?',
    replies: ['Close; one is probably gone', 'Tell the team, search before closing, and image if it is not found', 'Write 12 on the sheet', 'Wait until after the case'],
    right: 1,
    why: 'One sponge is missing. The team is told at once, searches and uses imaging if needed. A count sheet never gets changed to match.',
  },
  {
    ask: 'Which résumé line honestly describes a student\'s setup-pack project?',
    replies: ['Assisted in 20 surgeries', 'Experienced surgical technologist', 'Built a study setup pack for a gallbladder case with a list, layout and count sheet, friend-tested', 'Expert in all instruments'],
    right: 2,
    why: 'An honest line says what you made, what it includes and a result. The other lines claim experience you do not have.',
  },
  {
    ask: 'What belongs in a good incident report?',
    replies: ['Facts in order with times, what was done and no blame', 'Your opinion of who caused it', 'Only the patient\'s name', 'A guess about motives'],
    right: 0,
    why: 'A report is a factual record: what happened, when, who was told and what was done. Blame and guesses do not belong in it.',
  },
];
