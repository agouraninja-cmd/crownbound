// ST 301 — Surgical Procedures. Professor Tadeusz Kowalczuk, the Operating Room (the Teaching
// Infirmary, Heartsease). General surgery (appendix and gallbladder); orthopedic procedures and
// positioning; obstetric and gynecologic procedures; when a procedure changes. Its stations:
// 0 the demonstration table (positioning, the converted case), 1 the instrument tray (the
// appendectomy tray, the cesarean tray, the preference card), 2 the scrub sink (not used here:
// the scrub is ST 201). Instrument names are ST 202's; the team's roles, the checklist and the
// emergencies are ST 302's. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'st301-1',
    title: 'General surgery: appendix and gallbladder',
    minutes: 14,
    goals: [
      'Describe the steps of a laparoscopic appendectomy and cholecystectomy',
      'Say how the patient is positioned and why',
      'Set up the tray and equipment each operation needs',
    ],
    steps: [
      {
        say: "Welcome to the operating room. Today we take two of the most common operations in the country and walk through them step by step.",
        board: {
          title: 'ST 301 · Lesson 1: General surgery',
          lines: [
            'Appendectomy: remove the inflamed appendix',
            'Cholecystectomy: remove the gallbladder',
            'Both are usually done laparoscopically',
            'Today: the steps, the position, the setup',
          ],
        },
      },
      { say: 'A procedure is a story with a fixed order. If you know the order, you know what the surgeon will ask for before the surgeon asks.' },
      {
        say: 'The appendix is a small pouch hanging off the large bowel, in the lower right belly. When it blocks and swells, that is appendicitis.',
        board: {
          title: 'Appendicitis',
          lines: [
            'Appendix: a pouch on the cecum, lower right abdomen',
            'Blocked and inflamed: pain near the navel, then lower right',
            'If left, it can burst (perforate) and spread infection',
            'Treatment: appendectomy, usually the same day',
          ],
        },
      },
      {
        say: 'Most appendectomies are laparoscopic. The patient lies flat on the back, asleep under general anesthesia, with the arms tucked or on boards.',
        board: {
          title: 'Laparoscopic appendectomy: setup',
          lines: [
            'Position: supine (flat on the back)',
            'Surgeon usually on the left; monitor near the right foot',
            'Three small ports: navel first, then two 5 mm ports',
            'CO2 gas lifts the belly wall: about 12 to 15 mmHg',
            'Details vary by surgeon: read the preference card',
          ],
        },
      },
      { say: 'The first port goes in at the navel. Many surgeons make a small cut and place it under direct sight. That is called the open, or Hasson, technique.' },
      { say: 'Then carbon dioxide fills the belly (pneumoperitoneum) and lifts the wall away from the organs like a tent, giving the camera room to work.' },
      {
        check: {
          ask: 'Why do surgeons fill the abdomen with carbon dioxide and not room air?',
          replies: [
            'It is cheaper and always on hand',
            'The body absorbs it quickly, and it does not support a flame',
            'It is lighter than air, so it floats the organs',
          ],
          right: 1,
          why: 'CO2 is absorbed and breathed out, and it does not feed a flame. Room air carries oxygen, which feeds a fire, and its nitrogen bubbles are dangerous in the blood.',
        },
      },
      {
        say: 'Now the operation itself, in order. The surgeon finds the appendix, lifts it, and divides the thin tissue that carries its blood supply.',
        board: {
          title: 'Appendectomy, in order',
          lines: [
            '1 Find the appendix and lift it with a grasper',
            '2 Divide the blood supply (energy device or stapler)',
            '3 Secure the base: loops or a stapler, then cut',
            '4 Bag it; draw the bag out through the navel port',
            '5 Look for bleeding, irrigate, remove ports, close',
          ],
        },
      },
      { say: 'The appendix goes into a retrieval bag so it never touches the wound. That one habit lowers the chance of a wound infection.' },
      { say: 'If the appendix has burst, expect more suction, more irrigation fluid and often a drain. A good tech watches the field and quietly gets ready.' },
      {
        lab: {
          title: 'The laparoscopic appendectomy tray',
          at: 1,
          intro: 'Come over to the instrument tray. Rosalind has opened the laparoscopy set. We will get it ready before the patient is asleep.',
          steps: [
            {
              do: 'Look over the tray',
              see: 'The ports, two long graspers, a dissector, scissors, a suction-irrigator, a retrieval bag, loops and a stapler on the circulator’s cart. The camera and light cord lie coiled.',
            },
            {
              do: 'White balance the camera',
              see: 'You hold the scope to a white sponge and press the button on the camera head. The sponge on the monitor now shows a true white, with no tint.',
            },
            {
              do: 'Check the picture',
              ask: 'Later the image looks yellow-pink. What step was missed?',
              replies: ['White balance on a white sponge', 'Raising the CO2 pressure', 'Warming the retrieval bag'],
              right: 0,
              why: 'White balance tells the camera what white looks like. Do it with the scope on a white sponge, and again if the color drifts.',
            },
            {
              do: 'Choose what secures the base',
              ask: 'Which will you have ready to close off the base of the appendix?',
              replies: ['A loop or a stapler', 'A suction tip', 'A retrieval bag'],
              right: 0,
              why: 'The base must be tied or stapled shut so bowel contents cannot leak. The bag only carries the appendix out.',
            },
            {
              do: 'Wipe the scope to prevent fog',
              see: 'You dip the lens in warm water and wipe it with an anti-fog sponge. When it enters the warm belly, it stays clear.',
            },
          ],
          record: 'In your own words: list the items on the field for a laparoscopic appendectomy, in the order they get used.',
          after: 'That is a ready field. A scope that fogs or a bag that is missing costs the whole team time.',
        },
      },
      {
        say: 'The gallbladder sits under the liver and stores bile. Stones in it cause pain after meals and infection. Removing it is a cholecystectomy.',
        board: {
          title: 'Laparoscopic cholecystectomy',
          lines: [
            'Supine, table tilted head-up and to the left',
            'Four ports: navel, upper middle, two on the right side',
            'Grasper lifts the gallbladder up over the liver',
            'Dissect the cystic duct and cystic artery',
            'Clip both, cut between, free it from the liver, bag it',
          ],
        },
      },
      { say: 'Head up and tilted left lets gravity pull the bowel and the liver edge out of the way, so the surgeon can see the gallbladder.' },
      {
        say: 'The danger is the main bile duct, which carries bile to the bowel. Cutting it is a serious injury. So surgeons wait for the critical view of safety.',
        board: {
          title: 'The critical view of safety',
          lines: [
            'Clear the tissue in the triangle by the cystic duct',
            'See ONLY two structures entering the gallbladder',
            'Those two are the cystic duct and the cystic artery',
            'The lower gallbladder is free of the liver',
            'Only then: clip and cut',
          ],
        },
      },
      {
        check: {
          ask: 'Before the surgeon puts a clip on anything, which should be clearly seen?',
          replies: [
            'The common bile duct and the main hepatic artery',
            'The cystic duct and cystic artery, and only those two entering the gallbladder',
            'The pancreas, so it is not touched',
          ],
          right: 1,
          why: 'The critical view proves the two structures going into the gallbladder are the cystic ones. The common bile duct is what the surgeon must not clip.',
        },
      },
      { say: 'Your job: clip applier loaded, a spare nearby, hook cautery and a bag on the field. Watch the screen to see what is next, and the hands when you pass.' },
      { say: 'The gallbladder comes out in the bag through the navel port. It leaves the field as a labeled specimen, and the circulator reads the label back.' },
      {
        explain: {
          ask: 'Explain to a new student why the surgeon waits for the critical view of safety before clipping.',
          look: ['cystic', 'duct', 'artery', 'bile', 'injury'],
          model: 'The surgeon must be sure the two structures going into the gallbladder are the cystic duct and cystic artery and not the main bile duct. Clipping the wrong one is a serious injury, so the view comes first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A laparoscopic operation uses small ports and CO2; the patient lies supine for both.',
      'Appendectomy: lift, divide the blood supply, secure the base, bag, close.',
      'Cholecystectomy: head up and left, critical view of safety, clip, cut, bag.',
      'Your setup is the surgeon’s next move: camera balanced, clips and loops ready.',
    ],
    words: [
      { term: 'laparoscopic', means: 'done through small ports with a camera' },
      { term: 'pneumoperitoneum', means: 'gas filling the abdomen to lift the wall' },
      { term: 'port', means: 'a small tube through the belly wall for instruments' },
      { term: 'appendectomy', means: 'removal of the appendix' },
      { term: 'cholecystectomy', means: 'removal of the gallbladder' },
      { term: 'critical view of safety', means: 'proof of the cystic duct and artery before clipping' },
    ],
    homework: {
      deed: 'Watch a teaching video of a laparoscopic gallbladder removal',
      how: "Search for an educational video from a hospital or a surgical society showing a laparoscopic cholecystectomy. Watch the first ten minutes. Write down where the four ports go, what the surgeon does before clipping, and three instruments you would have ready.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'st301-2',
    title: 'Orthopedic procedures and positioning',
    minutes: 14,
    goals: [
      'Name the common positions and what each is used for',
      'Protect the patient’s nerves and skin when positioned',
      'Describe a knee replacement and the tourniquet’s role',
    ],
    steps: [
      {
        say: 'Orthopedic surgery fixes and replaces bones and joints. It is loud, physical and exact. And it starts with how the patient lies on the table.',
        board: {
          title: 'ST 301 · Lesson 2: Orthopedics',
          lines: [
            'Positioning comes first and protects the patient',
            'Knee replacement and hip fracture repair',
            'Tourniquet, power tools, cement, implants',
            'X-ray in the room: time, distance, shielding',
          ],
        },
      },
      {
        say: 'Every position serves a surgical site. The goal is a clear view of the site, with the airway safe and nothing pinched.',
        board: {
          title: 'Positions and what they are for',
          lines: [
            'Supine: knee, foot, many hip and abdominal cases',
            'Lateral: many total hip replacements (side-lying)',
            'Beach chair: shoulder (sitting back, head up)',
            'Prone: spine (face down on chest rolls)',
            'Lithotomy: legs up in stirrups; gynecologic',
          ],
        },
      },
      { say: 'After the patient is asleep, the anesthesia provider controls the head and airway and calls every move. Nobody turns a patient without that call.' },
      { say: 'The injuries come from pressure and stretch. Nerves run close to the skin at a few places, and an asleep patient cannot say it hurts.' },
      {
        say: 'Know these danger spots. Pad them and check them. Arms on boards should not be pulled out past a right angle from the body.',
        board: {
          title: 'Pressure points and nerves',
          lines: [
            'Elbow: the ulnar nerve, pad it',
            'Outer knee below the joint: the peroneal nerve',
            'Armpit: a roll under the chest in side-lying (brachial plexus)',
            'Heels, sacrum, face and eyes (prone): skin and eye pressure',
            'Safety strap across the thighs, over a sheet',
          ],
        },
      },
      {
        check: {
          ask: 'A patient is on the side for a hip replacement. Where does the axillary roll go?',
          replies: [
            'Under the chest, just below the armpit of the side resting on the table',
            'Under the chest, just below the upper armpit, the side facing the ceiling',
            'Under the hip, to lift it',
          ],
          right: 0,
          why: 'The roll sits just below the armpit of the dependent side to take the weight off the nerves in the armpit. The upper arm goes on a support.',
        },
      },
      {
        lab: {
          title: 'Positioning for a hip replacement',
          at: 0,
          intro: 'Come over to the demonstration table. This is a model patient. We will put it on its side, the way a total hip is done.',
          steps: [
            {
              do: 'Wait for anesthesia’s call',
              see: 'Rosalind says the patient is asleep and the airway is secure. The anesthesia provider holds the head and says, "We turn on my count."',
            },
            {
              do: 'Turn the patient onto the side',
              see: 'On the anesthesia provider’s count of three, several of you roll the patient together, keeping head, shoulders and hips in one line. The hip positioners come up against the front and the back of the pelvis.',
            },
            {
              do: 'Place the axillary roll',
              ask: 'Where does the roll go on this side-lying patient?',
              replies: ['Under the chest, just below the armpit of the down side', 'Between the knees', 'Under the head, as a pillow'],
              right: 0,
              why: 'The roll under the chest, just below the down armpit, protects the nerves of the down arm. The pillow goes between the knees.',
            },
            {
              do: 'Pad the bony places',
              see: 'You put a pillow between the knees and padding under the lower leg and ankle. You check the elbow and the outside of the knee are not pinched.',
            },
            {
              do: 'Strap and recheck',
              see: 'A strap goes across the hips over a blanket. Anesthesia checks the airway again. Only then does anyone start the skin prep.',
            },
          ],
          record: 'In your own words: write the order of a safe position, from the call for the move to the final check.',
          after: 'Well done. Most positioning injuries are found only afterward, so the care has to be taken before.',
        },
      },
      {
        say: 'Now a knee replacement. Worn cartilage is replaced by metal on the thigh bone and the shin bone, with a plastic spacer between.',
        board: {
          title: 'Total knee replacement, in order',
          lines: [
            'Supine; tourniquet cuff high on the thigh',
            'Raise the leg, wrap it, inflate the cuff; note the time',
            'Incision; open the joint; cut the bone ends with guides',
            'Trial parts, check fit, wash, cement the final parts',
            'Deflate the cuff, check bleeding, close in layers',
          ],
        },
      },
      { say: 'A tourniquet stops blood flow to the leg, so the field stays dry. The surgeon sets the pressure. The circulator writes down when it goes up.' },
      { say: 'It cannot stay on forever. Many teams use a limit of about two hours and call out the time. Check your hospital’s own policy.' },
      {
        solve: {
          title: 'Tourniquet time left',
          prompt: 'The surgeon sets a two-hour limit. The tourniquet was inflated at 8:10. The circulator calls the time at 9:25. How many minutes are left before the limit?',
          answer: 45,
          unit: 'minutes',
          hints: [
            'First work out how long the cuff has been up since 8:10.',
            'From 8:10 to 9:25 is 75 minutes. Two hours is 120 minutes.',
          ],
          solution: 'Elapsed time: 8:10 to 9:25 is 1 hour 15 minutes = 75 minutes. Limit: 2 hours = 120 minutes. Remaining: 120 − 75 = 45 minutes.',
          after: 'The call out is your job as much as anyone’s. Time passes quickly while the saw is going.',
        },
      },
      { say: 'Bone cement is a two-part mix that hardens in minutes. You mix it only when the surgeon says so, and call out the time as it thickens.' },
      { say: 'Orthopedics is loud work: saws, drills, a mallet. Keep cords clear, count the saw blades, and hand power tools with the blade or bit pointing away.' },
      { say: 'Implants are never opened by habit. The circulator and the surgeon read the label aloud, side, size and expiry, before the package goes on the field.' },
      {
        say: 'A broken hip is often repaired on a table that can hold the leg under traction, with a C-arm, an X-ray camera, moved around the patient.',
        board: {
          title: 'Working near X-ray',
          lines: [
            'Lead apron and thyroid shield on, every time',
            'Time: fewer shots, shorter bursts',
            'Distance: scatter falls off with distance squared',
            'Shielding: stand behind the screen when you can',
            'Dosimeter badge worn on the collar outside the apron',
          ],
        },
      },
      {
        check: {
          ask: 'You stand 1 meter from the patient being X-rayed, the source of the scatter. If you step back to 2 meters, how much scatter reaches you?',
          replies: [
            'One quarter as much',
            'Half as much',
            'The same, since the apron protects you',
            'Twice as much',
          ],
          right: 0,
          why: 'Intensity falls with the square of distance. Double the distance and you get one quarter. Step back when you are not needed at the table.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are three things you check before the first cut of a knee replacement?',
          example: 'Position and padding, tourniquet time written, implant label read aloud.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The position serves the site and protects the nerves: pad, strap, and wait for anesthesia’s call.',
      'A tourniquet gives a dry field: the surgeon sets the pressure and the team tracks the time.',
      'A total knee cuts the bone ends, tries parts, cements the final ones, then closes.',
      'Around X-ray, use time, distance and shielding.',
    ],
    words: [
      { term: 'supine', means: 'lying flat on the back' },
      { term: 'lateral', means: 'lying on the side' },
      { term: 'prone', means: 'lying face down' },
      { term: 'tourniquet', means: 'a cuff that stops blood flow to a limb' },
      { term: 'implant', means: 'a metal or plastic part left in the body' },
      { term: 'C-arm', means: 'a movable X-ray machine used in the room' },
    ],
    homework: {
      deed: 'Position a friend or a stuffed animal for four surgical positions',
      how: "Using pillows and a bed or couch, set up supine, side-lying, prone and sitting back like beach chair. For each, say aloud where a nerve or the skin could be hurt and how you would pad it. Take a note of the one that was hardest. You can do this in 15 to 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'st301-3',
    title: 'Obstetric and gynecologic procedures',
    minutes: 14,
    goals: [
      'Describe the steps of a cesarean birth and what the team prepares',
      'Position a patient in lithotomy safely',
      'Explain why the team tracks fluid and counts closely in these cases',
    ],
    steps: [
      {
        say: 'Today, births and women’s surgery. The pace here can switch from calm to urgent in a minute, so this is where preparation matters most.',
        board: {
          title: 'ST 301 · Lesson 3: OB and gynecology',
          lines: [
            'Cesarean birth: two patients, one table',
            'Lithotomy position and its risks',
            'D and C, hysteroscopy, hysterectomy',
            'Fluid, counts, and the newborn team',
          ],
        },
      },
      {
        say: 'A cesarean birth delivers a baby through the belly. Often the mother is awake under spinal anesthesia, and her partner may sit near her head.',
        board: {
          title: 'Cesarean birth: setup',
          lines: [
            'Supine, table tilted left or a wedge under the right hip',
            'Why: the weight of the womb can press on the big vein',
            'A catheter in the bladder; abdomen prepped',
            'Newborn warmer and a baby team standing by',
            'Count sponges and instruments before the incision',
          ],
        },
      },
      { say: 'The tilt matters. A flat pregnant patient can have her blood pressure drop, because the womb squeezes the vein that returns blood to the heart.' },
      {
        say: 'The usual cut is low across the belly, just above the pubic bone. The surgeon goes down through layers, one at a time, to the womb.',
        board: {
          title: 'Cesarean birth: layers and steps',
          lines: [
            'Skin, fat, fascia (a tough sheet), muscle (spread), peritoneum',
            'Push the bladder down, cut the lower womb',
            'Deliver the baby; clamp and cut the cord (two clamps)',
            'Anesthesia gives oxytocin; placenta delivered',
            'Close the womb, then each layer back up',
          ],
        },
      },
      { say: 'When the baby is out, the room changes. The baby goes to the warmer with the newborn team. Your field still needs you: stay steady.' },
      { say: 'Oxytocin makes the womb contract and slows bleeding. If bleeding is heavy, expect more sponges, more suction and more help in the room, quickly.' },
      { say: 'The team counts before the womb is closed, again before the belly wall is closed, and a final time at the skin.' },
      {
        check: {
          ask: 'Right after the baby is delivered, the room gets busy and loud. What does the scrub person keep doing?',
          replies: [
            'Leaves the field to help with the baby',
            'Stays at the field, watches the surgeon and keeps counting what goes in',
            'Stops counting until the case is nearly over',
          ],
          right: 1,
          why: 'The scrub stays sterile at the field. The baby has its own team. A busy moment is exactly when a sponge goes missing, so the count discipline continues.',
        },
      },
      {
        lab: {
          title: 'The cesarean tray',
          at: 1,
          intro: 'Come over to the instrument tray. This is the cesarean set. A baby is coming, so everything must be in place before the cut.',
          steps: [
            {
              do: 'Look over the set',
              see: 'Scalpel, Metzenbaum and Mayo scissors, forceps, many clamps, a bladder retractor, abdominal retractors, sponges and a suction. Two cord clamps and cord scissors lie on the corner of the field.',
            },
            {
              do: 'Count with the circulator',
              see: 'You and Rosalind count sponges, needles and instruments aloud, both looking at each item. The numbers go on the board and the count sheet.',
            },
            {
              do: 'Place the cord clamps',
              ask: 'Why are the cord clamps and scissors set apart on the field?',
              replies: ['They are needed within seconds of the birth', 'They are the dirtiest items', 'They are not counted'],
              right: 0,
              why: 'The cord is clamped moments after the baby is born. Having the clamps ready at hand means no one hunts for them at the moment they matter.',
            },
            {
              do: 'Place the bladder retractor',
              ask: 'When is the bladder retractor first needed?',
              replies: ['Before the first cut through the skin', 'To hold the bladder down before the womb is cut', 'Only at skin closure'],
              right: 1,
              why: 'The bladder lies on the lower womb. The retractor holds it down and away so the surgeon can cut the womb without touching it.',
            },
          ],
          record: 'In your own words: which items must be within reach before a cesarean incision, and why?',
          after: 'You prepared for the baby first. That is the right order in this room.',
        },
      },
      {
        say: 'Now gynecologic surgery. For a D and C and many pelvic cases, the patient lies in lithotomy: on the back, legs raised and apart in stirrups.',
        board: {
          title: 'Lithotomy: safe positioning',
          lines: [
            'Hips at the break of the table, foot section lowered',
            'Two people lift the legs together, slowly',
            'Padded stirrups; heels and calves supported',
            'No pressure on the outer knee (peroneal nerve)',
            'Lower both legs together, slowly, at the end',
          ],
        },
      },
      { say: 'Raising and lowering the legs together keeps the hips and the lower back from twisting.' },
      { say: 'The legs come down slowly because blood rushes back into them when they are lowered. Lowering them too fast can make blood pressure drop.' },
      {
        check: {
          ask: 'Two people are lowering the legs out of stirrups at the end of a D and C. What is the safe way?',
          replies: [
            'One leg at a time, quickly, to save time',
            'Both legs together, slowly',
            'Leave them up until the patient wakes',
          ],
          right: 1,
          why: 'Both legs move together so the hips and back are not twisted, and slowly so blood pressure can keep up.',
        },
      },
      {
        say: 'A D and C opens the cervix with graded dilators and scrapes the womb’s lining with a curette. A hysteroscopy passes a small camera through the cervix.',
        board: {
          title: 'Common gynecologic cases',
          lines: [
            'D and C: dilators, curette, speculum, tenaculum',
            'Hysteroscopy: camera through the cervix; fluid expands womb',
            'Hysterectomy: removal of the womb (abdominal, vaginal, lap)',
            'Specimens are labeled and sent to the lab',
          ],
        },
      },
      { say: 'In a hysteroscopy, fluid flows in to open the womb and out again. What does not come back stays in the body: the fluid deficit. Too much is dangerous.' },
      {
        solve: {
          title: 'Fluid deficit',
          prompt: 'During a hysteroscopy 3,000 mL of fluid goes in. The circulator measures 2,400 mL coming out in the drape pouch and the suction canister. What is the fluid deficit, in mL?',
          answer: 600,
          unit: 'mL',
          hints: [
            'The deficit is the fluid that went in but did not come back out.',
            'Subtract what came out from what went in: 3,000 minus 2,400.',
          ],
          solution: 'Deficit = fluid in − fluid out = 3,000 − 2,400 = 600 mL. The circulator calls out the number so the surgeon and anesthesia can act before it grows too large.',
          after: 'Each hospital sets its own limit. The point is that someone is watching the number the whole time.',
        },
      },
      {
        explain: {
          ask: 'Explain why a cesarean patient is tilted to the left, and why lithotomy legs are lowered slowly.',
          look: ['vein', 'blood pressure', 'womb', 'hips', 'together'],
          model: 'A flat pregnant patient has the womb pressing on the big vein, so blood pressure can drop; the tilt moves it off. Legs go up and down together and slowly to protect the hips and keep blood pressure steady.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cesarean birth: tilt left, ready the cord clamps, deliver, then close in layers.',
      'The scrub person stays steady and keeps counting when the room gets busy.',
      'Lithotomy: legs lifted and lowered together, slowly, padded, no pressure on the outer knee.',
      'Track fluid in and out for hysteroscopy; the deficit is in minus out.',
    ],
    words: [
      { term: 'cesarean', means: 'delivering a baby through an abdominal incision' },
      { term: 'lithotomy', means: 'on the back, legs raised and apart in stirrups' },
      { term: 'oxytocin', means: 'a drug that makes the womb contract' },
      { term: 'hysteroscopy', means: 'looking inside the womb with a small camera' },
      { term: 'fluid deficit', means: 'fluid put in minus fluid collected coming out' },
      { term: 'hysterectomy', means: 'surgical removal of the womb' },
    ],
    homework: {
      deed: 'Build a cesarean tray checklist from memory, then check it',
      how: "Without notes, write the items you would put on the field for a cesarean birth in the order they are used. Then look up a general description of a cesarean set from a surgical technology textbook or your school's resources and mark what you missed. Aim for 15 to 20 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'st301-4',
    title: 'When a procedure changes',
    minutes: 14,
    goals: [
      'Recognize the common ways a case changes',
      'Respond to a change with a calm, ordered habit',
      'Keep counts and the field safe when the plan changes',
    ],
    steps: [
      {
        say: 'You can know a procedure by heart, and then the patient does something the book never mentioned. Today: changing the plan without losing the room.',
        board: {
          title: 'ST 301 · Lesson 4: When a procedure changes',
          lines: [
            'Conversion: scope to open',
            'The unexpected finding',
            'More equipment, more people',
            'Notice, say it, get ready, recount',
          ],
        },
      },
      {
        say: 'Changes are normal, and they are not failures. A surgeon who converts to open is choosing safety. Your job is to be ready without being asked twice.',
        board: {
          title: 'Common changes',
          lines: [
            'Conversion: laparoscopic to open for safety',
            'Findings: a burst appendix, heavy scar tissue',
            'Bleeding: more suction, more sponges',
            'Equipment: a stapler fails, a scope fogs',
            'Plan: the surgeon adds or changes a step',
          ],
        },
      },
      { say: 'Reasons for converting include trouble seeing, bleeding that cannot be controlled through the scope, or scarring that hides the structures.' },
      { say: 'Conversion adds work but lowers risk. The patient stays asleep and the surgeon simply moves from small ports to one larger incision.' },
      {
        say: 'Think of four moves: notice it, say it, get ready, recount. You notice when the surgeon’s tone or pace changes. You say what you are about to do.',
        board: {
          title: 'The habit: notice, say, ready, recount',
          lines: [
            'Notice: tone, pace, a request out of the order',
            'Say it: "We need the open set."',
            'Get ready: supplies, instruments, extra hands',
            'Recount: anything added must be counted',
          ],
        },
      },
      {
        check: {
          ask: 'During a lap case the surgeon says, "I am going to convert." What is your best first move?',
          replies: [
            'Say you will ready the open set, and keep the field safe',
            'Wait to be told exactly what to pass',
            'Walk out to find the circulator',
          ],
          right: 0,
          why: 'Say it so the room knows, then act. The circulator opens what is needed. Never leave the field, and never wait to be told what you can see is coming.',
        },
      },
      {
        lab: {
          title: 'A gallbladder case converts to open',
          at: 0,
          intro: 'Come to the demonstration table. A gallbladder case is under way. Inflamed tissue is hiding the key structures. Watch what happens next.',
          steps: [
            {
              do: 'Hear the surgeon’s decision',
              see: 'The surgeon pauses and says, "I cannot see the structures safely. I am converting to open." The room goes quiet for a moment.',
            },
            {
              do: 'Say what you are doing',
              ask: 'What do you say first?',
              replies: ['"I am getting the open set. Rosalind, please open it."', '"Are you sure?"', 'Nothing; wait for instructions'],
              right: 0,
              why: 'Short, clear and useful. It tells everyone what is happening and starts the work. Questioning the safe choice wastes time.',
            },
            {
              do: 'Take down the camera and gas',
              see: 'The surgeon removes the instruments. The gas is turned off and let out of the belly. You keep the laparoscopic instruments on your table until the surgeon says they are done.',
            },
            {
              do: 'Prepare the open field',
              see: 'Rosalind opens the laparotomy set and extra drapes. You add a knife, retractors, ties and sponges to your table, working from the list on the card.',
            },
            {
              do: 'Think about counts',
              ask: 'Now that new sponges and instruments are on the field, what is true of the count?',
              replies: ['Everything new is counted in, and the final count covers all', 'It restarts from zero', 'The first count is enough'],
              right: 0,
              why: 'Items added during a case are added to the count record. The final count has to match everything that ever came onto the field.',
            },
          ],
          record: 'In your own words: write the four moves you made, in order, when the case changed.',
          after: 'That is a calm conversion. The plan changed with no delay, and every new item went into the count.',
        },
      },
      {
        say: 'Sometimes the findings change. A laparoscopic appendectomy turns out to be a burst appendix, with pus. Now the plan adds irrigation and maybe a drain.',
      },
      { say: 'Be ready for it. Extra suction, a bowl of warm irrigation, a drain and the tools for closing a larger wound are what you would add to the back table.' },
      { say: 'Equipment can fail too: a stapler misfires, a light cord cracks. Keep spares of key items at hand, and say so right away when one fails.' },
      { say: 'Anything new on the field gets labeled, even one drug in one cup. Irrigation fluid, a new solution, a dye: say what it is out loud as you set it down.' },
      {
        say: 'Samples change too. A surgeon might ask for a frozen section, a quick look under the microscope while the patient is still on the table.',
        board: {
          title: 'Specimens when plans change',
          lines: [
            'Label: patient name, a second ID and the site, aloud',
            'Frozen section: NOT in formalin; sent fresh',
            'Routine specimens: in the container the lab requires',
            'The circulator reads the label back; the surgeon agrees',
          ],
        },
      },
      {
        say: 'Consent matters too. It covers the named procedure. If the plan goes beyond it, the surgeon must settle that, and you speak up if something seems off.',
      },
      { say: 'You do not change the plan, but you can ask: "Does the consent cover this?" It is a respectful question, and many teams are glad when someone asks.' },
      {
        solve: {
          title: 'The count after a change',
          prompt: 'The count sheet showed 10 laparotomy sponges at the start. When the case converted, the circulator added 5 more. At the closing count you find 14 on the field and in the trash bag. How many sponges are unaccounted for?',
          answer: 1,
          unit: 'sponge',
          hints: [
            'First work out how many should be accounted for in all.',
            '10 at the start plus 5 added is 15. You have found 14.',
          ],
          solution: 'Total that came onto the field: 10 + 5 = 15. Found: 14. Unaccounted for: 15 − 14 = 1 sponge. You tell the surgeon right away and the team searches, and follows the hospital’s policy.',
          after: 'One missing sponge is a stop. Nobody closes until the count is right or the policy is followed.',
        },
      },
      {
        check: {
          ask: 'The closing count is one sponge short. What do you do?',
          replies: [
            'Say nothing; it is probably in the drape',
            'Tell the surgeon at once, so the team searches before closing',
            'Add a spare sponge to the sheet to make it match',
          ],
          right: 1,
          why: 'A short count is always spoken aloud, right away. The team searches and, if it is not found, follows the hospital’s policy, which often includes an X-ray.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four moves, and what do you say aloud for each?',
          example: 'Notice the tone, say what I will do, get the set ready, recount what was added.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cases change: conversions, findings, bleeding, equipment, new plans.',
      'Notice it, say it, get ready, recount.',
      'Add every new item to the count; speak up the moment a count is off.',
      'Ask politely when something does not seem to match the consent.',
    ],
    words: [
      { term: 'conversion', means: 'changing from a scope to an open operation' },
      { term: 'laparotomy', means: 'an open operation through the belly wall' },
      { term: 'frozen section', means: 'a quick tissue look while the patient is on the table' },
      { term: 'drain', means: 'a tube that lets fluid out of the surgical area' },
      { term: 'preference card', means: 'a surgeon’s list of supplies and setup' },
    ],
    homework: {
      deed: 'Write a one-page "what if" plan for a procedure you studied',
      how: "Pick one operation from this class. On one page write three ways it could change (such as bleeding, unexpected findings or a failed device). For each, write what you would say and what you would get ready. Share it with a classmate or a friend and ask what you left out. Allow 20 to 30 minutes.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient is lying flat on the back for a laparoscopic appendectomy. What is this position called?',
    replies: ['Prone', 'Lateral', 'Supine', 'Lithotomy'],
    right: 2,
    why: 'Supine means flat on the back. Prone is face down, lateral is on the side, and lithotomy has the legs raised in stirrups.',
  },
  {
    ask: 'Why is carbon dioxide used to inflate the abdomen in laparoscopic surgery?',
    replies: [
      'It is absorbed quickly and does not support a flame',
      'It is cheaper than any other gas',
      'It is the same gas the patient breathes in',
      'It cools the organs',
    ],
    right: 0,
    why: 'CO2 is absorbed by the body and breathed out, and electrosurgery can be used safely around it.',
  },
  {
    ask: 'What must the surgeon be sure to see before clipping in a laparoscopic gallbladder removal?',
    replies: [
      'The common bile duct and the liver artery',
      'The pancreas and the stomach',
      'Only the cystic duct and cystic artery entering the gallbladder',
      'The appendix',
    ],
    right: 2,
    why: 'This is the critical view of safety. It proves the structures to clip are the cystic ones and not the main bile duct.',
  },
  {
    ask: 'A patient is side-lying for a hip replacement. Where does the axillary roll go?',
    replies: [
      'Under the hip',
      'Between the knees',
      'Under the head',
      'Just below the armpit of the side lying on the table',
    ],
    right: 3,
    why: 'The roll lifts the chest slightly so the weight does not rest on the nerves in the down armpit.',
  },
  {
    ask: 'A tourniquet goes up at 7:50 with a two-hour limit. At 9:20 how many minutes remain?',
    replies: ['30 minutes', '90 minutes', '60 minutes', '45 minutes'],
    right: 0,
    why: 'From 7:50 to 9:20 is 90 minutes. Two hours is 120 minutes. 120 − 90 = 30 minutes left.',
  },
  {
    ask: 'You stand 1 meter from the patient being X-rayed, the source of the scatter, and move to 3 meters. About how much scatter reaches you?',
    replies: ['One third', 'One ninth', 'One sixth', 'The same'],
    right: 1,
    why: 'Intensity falls with the square of distance: three times as far is one ninth as much.',
  },
  {
    ask: 'Why is a pregnant patient tilted to the left, or a wedge placed under the right hip, for a cesarean birth?',
    replies: [
      'To keep the womb from pressing on the large vein and dropping blood pressure',
      'To help the baby turn',
      'To help the bladder drain',
      'To make the incision shorter',
    ],
    right: 0,
    why: 'Lying flat lets the womb press on the vein that returns blood to the heart. Tilting moves it away.',
  },
  {
    ask: 'During a laparoscopic gallbladder case the surgeon cannot see the structures safely and says, "I am converting to open." What is the best response from the scrub?',
    replies: [
      'Leave the field to ask the circulator what to do',
      'Say you are getting the open set ready, and add every new item to the count',
      'Take the scope instruments off the count sheet',
      'Wait until told exactly what to hand over',
    ],
    right: 1,
    why: 'Say it, get ready, and count what is added. Converting is a safe choice, not a failure, and everything new that reaches the field goes into the count.',
  },
  {
    ask: 'A hysteroscopy used 2,800 mL of fluid going in and the circulator collected 2,100 mL coming out. What is the fluid deficit?',
    replies: ['4,900 mL', '2,100 mL', '700 mL', '2,800 mL'],
    right: 2,
    why: 'The deficit is in minus out: 2,800 − 2,100 = 700 mL.',
  },
  {
    ask: 'Partway through a case the surgeon asks for a frozen section of a lump. How does that specimen leave the field?',
    replies: [
      'In formalin, like any routine specimen',
      'Kept on the back table until the case is over',
      'Dropped into the suction canister to save time',
      'Fresh, with no formalin, labeled aloud and read back',
    ],
    right: 3,
    why: 'A frozen section is cut and read while the patient is still on the table, so it goes fresh. Formalin would fix the tissue and spoil the quick look.',
  },
];
