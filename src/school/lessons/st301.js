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
  // ───────────────────────────── Lesson 5
  {
    id: 'st301-5',
    title: 'Running a case in order: the gallbladder',
    minutes: 13,
    goals: [
      'Run a laparoscopic gallbladder case from memory, with an instrument for each step',
      'Name the mistakes that leave a gap in your setup',
      'Check your own table before the incision',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned what the operations are. Now you practice running one in order, the way you will on the job.',
        board: {
          title: 'ST 301 · Lesson 5: Running a case in order',
          lines: [
            'Practice case: the laparoscopic gallbladder',
            'Every step has an instrument that goes with it',
            'The common gaps in a setup',
            'How to check your own table',
          ],
        },
      },
      { say: 'You met this operation in Lesson 1. This time we slow it down and tie an instrument or a task to each step. Say each one out loud as we go.' },
      {
        say: 'Steps one to four get the surgeon in. Notice how many of them depend on you having the table ready before the patient is even asleep.',
        board: {
          title: 'Steps 1 to 4: getting in',
          lines: [
            '1 Supine; arms tucked; camera white balanced',
            '2 Prep, then drape; cords and tubing secured',
            '3 Small cut at the navel; first port placed under sight',
            '4 Gas on; camera in; other ports placed on screen',
          ],
        },
      },
      { say: 'At step three the surgeon wants a knife, small retractors and the first port. Local anesthetic is drawn up and ready for the port sites too.' },
      {
        say: 'Steps five to eight are the careful part. The surgeon lifts the gallbladder, pulls its neck aside and clears tissue until the critical view shows.',
        board: {
          title: 'Steps 5 to 8: the dissection',
          lines: [
            '5 Fundus grasper lifts the gallbladder over the liver',
            '6 Second grasper pulls the neck out to the side',
            '7 Hook cautery and dissector clear the triangle',
            '8 Critical view: only two structures enter the gallbladder',
          ],
        },
      },
      {
        check: {
          ask: 'The surgeon says the critical view is reached. What do you have loaded and ready to hand?',
          replies: [
            'The clip applier',
            'The retrieval bag, opened wide',
            'The skin closure suture',
          ],
          right: 0,
          why: 'Clips go on the cystic duct and artery right after the critical view. The bag comes later, and skin closure is last of all.',
        },
      },
      {
        say: 'Steps nine to twelve finish the removal. Clips go on, scissors cut between, and the gallbladder is freed from the liver and bagged.',
        board: {
          title: 'Steps 9 to 12: clip, free, out',
          lines: [
            '9 Clips on the duct and artery; scissors cut between',
            '10 Hook cautery frees it from the liver bed',
            '11 Bag it; draw the bag out through the navel port',
            '12 Check the liver bed for bleeding; irrigate, suction',
          ],
        },
      },
      { say: 'Then the closing. Ports come out while the surgeon watches for bleeding, and the gas is let out. The final count comes before the layers are closed.' },
      { say: 'Between steps, keep your eyes on the screen. The picture tells you what is coming a few seconds before the surgeon asks.' },
      {
        say: 'Now the part that makes you valuable: the gaps. These are the mistakes new technologists really make, and every one of them is easy to prevent.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'The bag is not on the field when the gallbladder is free',
            'One clip applier, and it runs empty at the wrong moment',
            'Scope not white balanced, or not wiped against fog',
            'Cords and tubing tangled or pulling on the ports',
            'New items go on the field but not onto the count',
          ],
        },
      },
      { say: 'How do you catch a gap? Before the incision, walk the twelve steps in your head. At each one, touch the instrument. Cannot find it? That is a gap.' },
      { say: 'Say the check out loud, too. "Bag, spare clips, scope wiped, cords clear." Your eyes skip things that your mouth does not.' },
      {
        check: {
          ask: 'Why keep a second clip applier, or spare clips, ready before the case?',
          replies: [
            'It is required for every case by law',
            'An applier that runs empty or jams stops the case at the moment clips are needed',
            'The first one is always used up on the ports',
          ],
          right: 1,
          why: 'Clipping happens at the most delicate moment. If the only applier is empty, the surgeon waits with the key structures in view. A spare costs a few seconds of setup.',
        },
      },
      { say: 'Now you try it. First a lab, where Rosalind calls the steps and you choose what comes next. Then a sorting problem on paper.' },
      {
        lab: {
          title: 'Calling the next step',
          at: 0,
          intro: 'Come over to the demonstration table. Rosalind will read the case aloud, step by step. You say what you would have ready for each.',
          steps: [
            {
              do: 'Hear step 3, the first port',
              ask: 'The surgeon begins the navel cut. What should already be on your table?',
              replies: ['The first port and small retractors', 'The retrieval bag only', 'The clip applier only'],
              right: 0,
              why: 'The first port goes in right after the navel cut, and the retractors help the surgeon see the layers. Clips come much later.',
            },
            {
              do: 'Hear step 7, clearing the triangle',
              see: 'The screen shows tissue being peeled away from two small tubes. The surgeon asks for the hook, then the dissector, then the hook again.',
            },
            {
              do: 'Hear step 9, clips and scissors',
              ask: 'After the clips are placed, which instrument does the surgeon want next?',
              replies: ['Scissors, to cut between the clips', 'The suction, to dry the bag', 'The port, to close the navel'],
              right: 0,
              why: 'The structure is cut only after it is clipped, so the scissors follow the clip applier directly.',
            },
            {
              do: 'Hear step 11, bagging',
              ask: 'The gallbladder is free. What happens next to it?',
              replies: ['It goes into the retrieval bag', 'It is set on the back table', 'It is dropped into the trash'],
              right: 0,
              why: 'It goes into the bag and comes out through the navel port, labeled as a specimen. It never touches the wound.',
            },
          ],
          record: 'In your own words: write steps 9 to 12 and the instrument that goes with each.',
          after: 'Good. You are not memorizing a list. You are following a story, and the story tells you what is next.',
        },
      },
      {
        solve: {
          title: 'Put the steps in order',
          prompt: 'Five steps of a gallbladder case are lettered. A: free the gallbladder from the liver bed. B: clip and cut the cystic duct and artery. C: lift the fundus up over the liver. D: reach the critical view of safety. E: bag the gallbladder. Type the five letters in the right order, with no spaces.',
          answer: 'cdbae',
          hints: [
            'Which step happens first, before anything can be seen?',
            'Lift the fundus (C), then reach the critical view (D). Clipping comes only after the view.',
          ],
          solution: 'C lift the fundus, D reach the critical view, B clip and cut the duct and artery, A free the gallbladder from the liver bed, E bag it. Order: C D B A E.',
          after: 'If that order is solid in your head, you will rarely be surprised in the room.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own five-item check to run on your table before an incision.',
          example: 'Bag, spare clips, scope wiped and white balanced, cords clear, count sheet ready.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Run a case as a story: for each step, know the instrument or task that goes with it.',
      'After the critical view the clip applier is next, then scissors, then the bag.',
      'The usual gaps are no bag, no spare clips, a foggy scope, tangled cords and an uncounted item.',
      'Before the incision, walk the steps in your head and touch the instrument for each one.',
    ],
    words: [
      { term: 'fundus', means: 'the rounded top of the gallbladder' },
      { term: 'liver bed', means: 'the surface of the liver the gallbladder lies against' },
      { term: 'hook cautery', means: 'a hook that cuts and seals tissue with electric heat' },
      { term: 'dissector', means: 'a slim instrument that separates tissue gently' },
      { term: 'grasper', means: 'a long instrument that holds tissue through a port' },
    ],
    homework: {
      deed: 'Sort the steps of a gallbladder operation from memory on cards',
      how: "1. Write each step of a laparoscopic cholecystectomy on its own index card or slip of paper (aim for twelve to fifteen). 2. Shuffle them, then put them in order without looking at your notes. 3. Check against Lessons 1 and 5 and fix any mistakes. 4. On the back of each card write the instrument or task that goes with it. 5. Take a photo of the finished row. About 20 minutes.",
    },
  },

  // ───────────────────────────── Lesson 6
  {
    id: 'st301-6',
    title: 'Positioning and draping practice',
    minutes: 13,
    goals: [
      'Match the position to the operation without notes',
      'Describe a drape sequence for a lithotomy case',
      'Say the rules that keep a drape sterile once it is down',
    ],
    steps: [
      {
        say: 'Positioning and draping happen early and cannot be redone. That is why we practice them until they are calm and automatic.',
        board: {
          title: 'ST 301 · Lesson 6: Positioning and draping',
          lines: [
            'Match the position to the operation',
            'Prep first, drape second',
            'A lithotomy drape, step by step',
            'Rules for a drape once it is down',
          ],
        },
      },
      { say: 'In Lesson 2 you learned the positions and the danger spots. Today you use them: I name an operation, and you name the position.' },
      {
        say: 'Here is a practice list. Cover it with your hand after one read and try to say each pair back to yourself.',
        board: {
          title: 'Operation and position',
          lines: [
            'Gallbladder, appendix, hernia: supine',
            'Total hip replacement: lateral (side-lying)',
            'Shoulder surgery: beach chair, or lateral',
            'Back surgery: prone, on chest rolls',
            'D and C, many pelvic cases: lithotomy',
          ],
        },
      },
      {
        check: {
          ask: 'A patient is having a lumbar spine operation. Which position fits?',
          replies: ['Supine', 'Prone, on chest rolls', 'Lithotomy'],
          right: 1,
          why: 'The spine is approached from the back, so the patient lies face down on padded rolls that leave the belly free. Eyes, face and the front of the legs need checking.',
        },
      },
      { say: 'Once the patient is positioned and padded, the skin is prepped. Most preps today use an alcohol-based solution, and alcohol burns.' },
      {
        say: 'The prep must dry before drapes go on. Wet alcohol under a drape, with oxygen nearby and a cautery pencil in use, is how operating room fires start.',
        board: {
          title: 'Prep, then drape',
          lines: [
            'Prep the skin; follow the label’s drying time',
            'No pooling under the patient or in the umbilicus',
            'Wet prep and cautery: a fire risk',
            'Only dry skin gets draped',
          ],
        },
      },
      { say: 'Now the drape itself. In general you square off the site with towels, add a large drape with an opening over the site, and clip cords to it.' },
      {
        say: 'For lithotomy, the legs need their own drapes. Think of them as boots for each leg, plus a drape for the buttocks and a pouch to catch the fluid.',
        board: {
          title: 'Lithotomy drape: the order of thought',
          lines: [
            'Position, pad and strap; prep and let it dry',
            'Leg drapes (leggings) and a drape under the buttocks',
            'Your gloved hands stay cuffed inside the drape’s fold',
            'Fluid pouch on the drape; the opening over the site',
            'Secure cords and the camera cable to the drape',
          ],
        },
      },
      { say: 'Cuffing your hands matters. You hold a drape by its folded edge, gloves tucked inside the fold, so your gloves never touch the unsterile skin.' },
      {
        say: 'A few rules always hold. Whatever hangs below the edge of the table is not sterile, so keep your hands and your supplies above it.',
        board: {
          title: 'Rules once a drape is down',
          lines: [
            'Do not slide or reposition a drape that is placed',
            'Keep hands above the table edge',
            'If a drape is wrong, tell the surgeon; follow policy',
            'If you doubt it, do not use it',
          ],
        },
      },
      {
        check: {
          ask: 'You notice a drape landed a hand too low, so the site is not fully covered. What do you do?',
          replies: [
            'Quickly slide it up with your gloved hand',
            'Tell the surgeon, and fix it the way your hospital’s policy says',
            'Leave it; the surgeon will not notice',
          ],
          right: 1,
          why: 'A placed drape is not slid across the field, because its underside touched skin. Speak up; the usual fix is a fresh drape or an added one, as the policy directs.',
        },
      },
      { say: 'Why so strict? A drape is a wall between the patient’s skin and the wound. One careless touch, and the wall has a hole nobody can see.' },
      { say: 'Neat drapes also help the team. When cords, tubing and the camera cable have a place, nobody trips on them and nothing pulls on a port.' },
      { say: 'Next, a lab. We will drape a lithotomy case together at the demonstration table.' },
      {
        lab: {
          title: 'Draping a lithotomy case',
          at: 0,
          intro: 'Come over to the demonstration table. The model patient is in lithotomy, padded and strapped, and the prep is done. We will drape it.',
          steps: [
            {
              do: 'Check the prep is dry',
              ask: 'The skin looks shiny and wet in places. What do you do?',
              replies: ['Wait until it is dry before draping', 'Drape over it to save time', 'Wipe it with a dry sponge'],
              right: 0,
              why: 'Alcohol-based prep must air-dry. Draping early traps fumes and raises the fire risk when the cautery is used.',
            },
            {
              do: 'Cuff your hands and pick up the first leg drape',
              see: 'You hold the leg drape by its folded top edge with your gloved hands tucked inside the cuff. You slide it up over the foot and calf, keeping your hands above the stirrup.',
            },
            {
              do: 'Place the second leg and the buttocks drape',
              see: 'You repeat on the other leg, then help place the drape under the buttocks, in the order your policy sets. The large drape goes over, with its opening over the surgical site.',
            },
            {
              do: 'Notice a problem',
              ask: 'A corner of the large drape slipped below the edge of the table. What is true of it?',
              replies: ['That part is no longer sterile, so tell the team', 'It is fine; it is still draped', 'It is sterile as long as it is dry'],
              right: 0,
              why: 'Below table level is not sterile. Tell the team so the corner is not pulled back up into the field.',
            },
            {
              do: 'Secure the lines',
              see: 'The camera cable and suction tubing are clipped to the drape with a clamp so they cannot fall below the table or pull on the patient.',
            },
          ],
          record: 'In your own words: write the draping steps in the order you did them.',
          after: 'That is a drape that will stay put. Neat drapes make every later step easier.',
        },
      },
      {
        solve: {
          title: 'Name the position',
          prompt: 'A patient is having back surgery, and the surgeon approaches the spine from behind. The patient lies face down on chest rolls. In one word, what is this position called?',
          answer: 'prone',
          accept: ['prone position'],
          hints: [
            'It is one of the positions on the board from Lesson 2.',
            'The word means lying face down.',
          ],
          solution: 'Prone means lying face down. Supine is face up, lateral is on the side, and lithotomy has the legs raised in stirrups.',
          after: 'Good. Learn the word so you can say it quickly in the room.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the skin prep must dry before the drapes go on.',
          look: ['alcohol', 'fire', 'cautery', 'dry', 'oxygen'],
          model: 'Alcohol-based prep is flammable. If it is still wet under the drapes, fumes can gather, and a spark from the cautery or a high oxygen level can start a fire. So the prep air-dries first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Know the pairs: supine for belly cases, lateral for a hip, prone for the spine, lithotomy for pelvic cases.',
      'Let the prep dry before draping; wet alcohol under drapes is a fire risk.',
      'Cuff your hands in the fold, and keep everything sterile above the table edge.',
      'Never slide a drape that is placed; tell the surgeon and follow the policy.',
    ],
    words: [
      { term: 'drape', means: 'a sterile sheet that covers the patient and the table' },
      { term: 'prep', means: 'cleaning the skin of the surgical site' },
      { term: 'cuffing', means: 'tucking your gloved hands inside a drape’s folded edge' },
      { term: 'prone', means: 'lying face down' },
      { term: 'beach chair', means: 'a sitting-back position used for shoulder surgery' },
    ],
    homework: {
      deed: 'Make a one-page position and drape chart for five operations',
      how: "1. List five operations from this class. 2. Beside each write the position, one nerve or skin danger spot and how you would pad it. 3. Add a line saying what must be dry before drapes go on. 4. Say the page aloud to a friend or family member and ask them to quiz you on two of the rows. 5. Keep the page. About 20 minutes.",
    },
  },

  // ───────────────────────────── Lesson 7
  {
    id: 'st301-7',
    title: 'The numbers of a case',
    minutes: 13,
    goals: [
      'Work out a fluid deficit, blood on sponges and skin-to-skin time',
      'Say why a number is called out aloud',
      'Check a result for mistakes before you report it',
    ],
    steps: [
      {
        say: 'Surgery is not only skill. It is also arithmetic done calmly while people are talking. Today you practice the numbers a technologist keeps.',
        board: {
          title: 'ST 301 · Lesson 7: The numbers of a case',
          lines: [
            'Blood on sponges, by weight',
            'Irrigation: fluid in, fluid out, deficit',
            'Skin-to-skin time',
            'Check the number before you say it',
          ],
        },
      },
      { say: 'You already did a tourniquet time, a fluid deficit and a count in Unit 1. Now the numbers are less friendly, so we build a method.' },
      {
        say: 'Start with blood on sponges. Teams estimate blood loss, and one way is to weigh used sponges. A gram of blood is close to a milliliter.',
        board: {
          title: 'Blood by weight',
          lines: [
            'Weigh the soaked sponges together',
            'Subtract the weight of the same sponges dry',
            'Difference in grams is about the same in mL',
            'Suction canister and drapes are counted separately',
          ],
        },
      },
      { say: 'It is an estimate, not a measurement. The point is a number the team can act on, called out the same way each time.' },
      {
        solve: {
          title: 'Blood on sponges',
          prompt: 'Five used sponges weigh 212 grams together. The same five sponges weigh 60 grams dry. About how many mL of blood and fluid are on them?',
          answer: 152,
          unit: 'mL',
          tolerance: 1,
          hints: [
            'Weigh minus dry weight gives the grams of fluid.',
            '212 minus 60. Then treat 1 gram as about 1 mL.',
          ],
          solution: 'Fluid weight = 212 − 60 = 152 grams. One gram is about one mL, so about 152 mL.',
          after: 'That is the number you would call to the circulator and anesthesia.',
        },
      },
      {
        say: 'Now irrigation. Whenever fluid goes into a space and some stays in the patient, the team watches the deficit: fluid in, minus fluid collected.',
        board: {
          title: 'Fluid deficit',
          lines: [
            'In: what you hung and used from each bag',
            'Out: floor drapes, pouch and suction canisters',
            'Deficit = fluid in minus fluid out',
            'Call it out; each hospital sets its own limit',
          ],
        },
      },
      {
        check: {
          ask: 'Fluid in is 5,000 mL and 4,300 mL is collected. The surgeon asks, "Where are we?" What do you say?',
          replies: [
            '"The deficit is 700 mL."',
            '"The deficit is 9,300 mL."',
            '"Nothing is missing."',
          ],
          right: 0,
          why: 'Deficit is in minus out: 5,000 minus 4,300 is 700. Adding the two numbers is the commonest mistake under pressure.',
        },
      },
      {
        solve: {
          title: 'Reading the bags',
          prompt: 'In a hysteroscopy, one full 3,000 mL bag has been used, and a second 3,000 mL bag has 1,400 mL left. The circulator has collected 2,900 mL in the pouch and canisters. What is the deficit in mL?',
          answer: 1700,
          unit: 'mL',
          tolerance: 1,
          hints: [
            'First find how much fluid has gone in. The second bag is partly used.',
            'In = 3,000 + (3,000 − 1,400) = 4,600. Then subtract the 2,900 collected.',
          ],
          solution: 'Fluid in = 3,000 + (3,000 − 1,400) = 3,000 + 1,600 = 4,600 mL. Deficit = 4,600 − 2,900 = 1,700 mL. That is a large number, so the team would be told right away.',
          after: 'The part people miss is the partly used bag. Always count what left the bag, not what is in it.',
        },
      },
      { say: 'When a number looks odd, check it before you say it. A deficit larger than the fluid in is impossible. A negative one means two numbers were swapped.' },
      { say: 'Here are three quick checks. Round the numbers to see if the answer is the right size. Ask whether the sign makes sense. Do the sum a second way.' },
      { say: 'Say your result with its unit and its meaning: "Deficit, seven hundred milliliters." A bare number can be heard wrong across a noisy room.' },
      { say: 'And if you are unsure, say that too. "I get seven hundred; let me recheck the second bag." Nobody is angry at a recheck, and a wrong number can hurt.' },
      { say: 'The circulator usually keeps the running tally of fluid and blood, and you feed it. When two people watch one number, mistakes get caught.' },
      { say: 'Write each number down as you hear it, on the board or the count sheet. Memory under noise is poor, and paper is reliable.' },
      {
        say: 'One more number: skin-to-skin time, from incision to the last stitch. Surgeons and managers track it, and it is easy to get wrong across the hour.',
        board: {
          title: 'Time across the hour',
          lines: [
            'Change hours to minutes, then subtract',
            '9:50 to 11:20: 10 to reach 10:00, then 80 more = 90',
            'Write both clock times beside the answer',
            'Say the time aloud as you note it',
          ],
        },
      },
      {
        solve: {
          title: 'Skin-to-skin time',
          prompt: 'The incision was made at 10:42 and the last skin stitch was placed at 12:07. How many minutes was that, skin to skin?',
          answer: 85,
          unit: 'minutes',
          hints: [
            'Find the minutes from 10:42 to 11:00, then from 11:00 to 12:07.',
            '18 minutes to 11:00, then 60 to 12:00, then 7 more.',
          ],
          solution: '10:42 to 11:00 is 18 minutes. 11:00 to 12:00 is 60. 12:00 to 12:07 is 7. Total: 18 + 60 + 7 = 85 minutes.',
          after: 'Good. Writing the two clock times beside the answer lets anyone double check you.',
        },
      },
      {
        check: {
          ask: 'You work out a deficit and get a negative number. What is the best next step?',
          replies: [
            'Report it as it is',
            'Check whether you swapped in and out, and check every bag and canister',
            'Assume the canister is wrong and ignore it',
          ],
          right: 1,
          why: 'A negative deficit would mean more came out than went in. That is usually a swapped number, a missed bag or a canister holding something else, such as blood.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are your three quick checks before you call out a number?',
          example: 'Is it the right size, does the sign make sense, and does a second way of adding agree?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Blood on sponges: weigh wet, subtract dry; a gram is about a milliliter.',
      'Fluid deficit is fluid in minus fluid out; count what left the bag, not what is in it.',
      'Skin-to-skin time: break the hour at the round number, then add.',
      'Check every number for size, sign and a second sum before you say it.',
    ],
    words: [
      { term: 'deficit', means: 'fluid in minus fluid collected' },
      { term: 'estimate', means: 'a careful guess close enough to act on' },
      { term: 'skin-to-skin', means: 'the time from incision to the last skin stitch' },
      { term: 'canister', means: 'the jar that collects suctioned fluid' },
      { term: 'call out', means: 'to say a number aloud so the whole team hears it' },
    ],
    homework: {
      deed: 'Do a set of ten case-number problems and check each answer',
      how: "1. On paper, write ten short problems of your own: three fluid-deficit, three skin-to-skin times, two sponge-weight and two tourniquet times. Use made-up numbers. 2. Solve each. 3. Solve each a second way, or round to check the size. 4. Mark any you got wrong and write the cause. 5. Keep the page. About 25 minutes.",
    },
  },

  // ───────────────────────────── Lesson 8
  {
    id: 'st301-8',
    title: 'Practice: three cases that go off script',
    minutes: 14,
    goals: [
      'Respond to bleeding, a failed device and a dropped item',
      'Say what you are doing in short plain words',
      'Review your own response afterward',
    ],
    steps: [
      {
        say: 'In Lesson 4 you learned the habit: notice, say it, get ready, recount. Today you put it under pressure with three cases that go off script.',
        board: {
          title: 'ST 301 · Lesson 8: Cases that go off script',
          lines: [
            'A port site bleeds',
            'A device fails in your hands',
            'An item is dropped',
            'Review your own response afterward',
          ],
        },
      },
      { say: 'Practice is useful only if it is honest. So after each case, ask yourself: what did I notice, what did I say, what did I get ready, what did I count?' },
      {
        say: 'First, bleeding. In a laparoscopic case, a small vessel at a port site or on the liver bed may start to bleed. The picture on the screen turns red.',
        board: {
          title: 'When bleeding starts',
          lines: [
            'Notice: red on the screen, the surgeon’s tone changes',
            'Say it: "Suction ready. Extra sponges coming."',
            'Ready: suction-irrigator, cautery, sponges, clips',
            'Recount anything added to the field',
          ],
        },
      },
      { say: 'Stay calm and keep your hands steady. The surgeon needs the next instrument right away, so look at the screen and the hands, not at the floor.' },
      {
        check: {
          ask: 'The screen turns red and the surgeon says, "Suction!" What is the best first move?',
          replies: [
            'Pass the suction-irrigator, handle first, and say it is ready',
            'Ask the circulator what is wrong',
            'Wait to see whether the bleeding stops by itself',
          ],
          right: 0,
          why: 'The surgeon asked for something, so give it first and clearly. Questions can wait until the bleeding is controlled.',
        },
      },
      {
        say: 'Second, a device that fails. A stapler may jam, a clip applier may run empty, or a light cord may stop working. Say so at once, in a few words.',
        board: {
          title: 'When a device fails',
          lines: [
            'Say it: "The stapler is jammed. Backup coming."',
            'Hand over the spare if you have one',
            'Tell the circulator to open another',
            'Keep the failed device; it may need to be reported',
          ],
        },
      },
      { say: 'Do not try to fix a failed device while the surgeon waits. Hand over the backup first, and deal with the broken one later.' },
      {
        say: 'Third, a dropped item. Anything sterile that falls below table level is no longer sterile, whether it is a clip, a needle or a whole instrument.',
        board: {
          title: 'When something is dropped',
          lines: [
            'Say it: "That fell. It is not sterile."',
            'Do not pick it up and reuse it',
            'The circulator picks it up; a sharp stays counted',
            'Get a replacement on the field',
          ],
        },
      },
      {
        check: {
          ask: 'A needle slips off the field and falls to the floor. Why does it matter beyond being unsterile?',
          replies: [
            'It might be hard to thread again',
            'It is part of the needle count, so it must be found and accounted for',
            'It is simply wasted',
          ],
          right: 1,
          why: 'Every needle is counted in and out. A dropped needle is still part of the count, so the circulator finds it and the count stays honest.',
        },
      },
      { say: 'Notice the pattern. In all three, your first words are short, and you keep the surgeon supplied before you deal with the problem.' },
      { say: 'Say facts, not feelings. "I think something is wrong" helps nobody. "The stapler is jammed" helps everybody in the room.' },
      { say: 'Mistakes in a hard moment are normal. What counts is that you say what happened and the count stays right, so the team can fix it fast.' },
      { say: 'Practice with a partner when you can. One of you plays the surgeon and calls the problem; the other answers aloud in under ten words.' },
      { say: 'Now you try. In this lab Rosalind will walk you through the three cases at the demonstration table. Say what you would do before you click.' },
      {
        lab: {
          title: 'Three cases off script',
          at: 0,
          intro: 'Come over to the demonstration table. We will run three cases that go wrong, one after another. Stay calm and keep your voice level.',
          steps: [
            {
              do: 'Case 1: the liver bed bleeds',
              ask: 'The picture turns red. The surgeon says, "I need suction and a clip applier." Which do you pass first?',
              replies: ['Suction, then the clip applier, saying each aloud', 'The retrieval bag', 'Nothing; you wait to be asked a third time'],
              right: 0,
              why: 'Do what was asked, in the order it was asked, and say it aloud so the team knows. Suction is first, since the surgeon needs to see.',
            },
            {
              do: 'Case 2: the stapler jams',
              ask: 'The surgeon squeezes and nothing fires. What do you say and do?',
              replies: ['"The stapler is jammed. Handing you the backup."', '"Maybe try again?"', 'Take the jammed stapler away silently'],
              right: 0,
              why: 'Short, clear, and the backup is in the surgeon’s hand. The jammed stapler is set aside to be reported afterward.',
            },
            {
              do: 'Case 3: a sponge hits the floor',
              ask: 'A sponge falls from your table. What is the right response?',
              replies: ['Say so, let the circulator retrieve it, and keep it in the count', 'Rinse it and put it back', 'Hide it under the drape'],
              right: 0,
              why: 'A sponge on the floor is not sterile, but it is still part of the count. Say it and the circulator accounts for it.',
            },
            {
              do: 'Review your response',
              see: 'Rosalind asks the same four questions after each case: what did you notice, say, get ready and count? You go through them aloud.',
            },
          ],
          record: 'In your own words: for one of the three cases, write what you noticed, said, got ready and counted.',
          after: 'That is how a team gets better. Every case, even a calm one, ends with a quick look back.',
        },
      },
      {
        explain: {
          ask: 'Explain how your first words should sound when something goes wrong, and why.',
          look: ['short', 'clear', 'say', 'team', 'backup'],
          model: 'They should be short, calm and clear, such as "The stapler is jammed. Backup coming." That tells the team what happened and what you are doing, and the surgeon keeps working.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'When something goes wrong, notice, say it in a few words, get ready, and recount.',
      'Keep the surgeon supplied first; deal with the failed or dropped item second.',
      'A dropped item is not sterile but stays in the count.',
      'After a hard case, ask yourself what you noticed, said, got ready and counted.',
    ],
    words: [
      { term: 'backup', means: 'a spare device or instrument kept ready' },
      { term: 'suction-irrigator', means: 'an instrument that washes with fluid and sucks it away' },
      { term: 'jam', means: 'when a device sticks and will not fire' },
      { term: 'debrief', means: 'a short talk after a case about what went well or badly' },
    ],
    homework: {
      deed: 'Write and rehearse three short lines for things that go wrong',
      how: "1. Write one sentence you would say for each of three problems: bleeding, a failed device and a dropped item. Keep each under ten words. 2. Say each aloud five times until it sounds calm. 3. Record yourself on your phone saying all three. 4. Listen once and write one thing to improve. Keep the recording. About 15 minutes.",
    },
  },
  // ───────────────────────────── Lesson 9
  {
    id: 'st301-9',
    title: 'Reading the schedule and the preference card',
    minutes: 13,
    goals: [
      'Pull the facts you need from an operating room schedule line',
      'Use a preference card as a starting point, and check it',
      'Message a coworker about a missing item clearly and briefly',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here on, each lesson is one real case, the way technologists meet it at work. Today: the morning before the first incision.',
        board: {
          title: 'ST 301 · Lesson 9: Schedule and preference card',
          lines: [
            'The schedule: what, who, which side, which allergy',
            'The preference card: the surgeon’s setup',
            'Checks before you open anything',
            'Telling the circulator what is missing',
          ],
        },
      },
      { say: 'Your day begins with the operating room schedule, usually in the hospital’s computer system. Many technologists read tomorrow’s list the day before.' },
      {
        say: 'Here is a line like the ones you will read. Look at it slowly, and then I will show you what each part tells you to do.',
        board: {
          title: 'One line of the schedule',
          lines: [
            'Room 4, 7:30: laparoscopic cholecystectomy',
            'Surgeon: Dr. Okoye. Patient: J.R., age 52',
            'Allergy: latex. Anesthesia: general',
            'Equipment: laparoscopy tower, 30-degree scope',
          ],
        },
      },
      { say: 'The procedure tells you which instrument set to pull. The surgeon’s name tells you which preference card. The room and time say how long you have.' },
      { say: 'Allergies change the whole setup. A latex allergy means latex-free gloves, tubing and supplies, and a sign on the room so no wrong item comes in.' },
      {
        check: {
          ask: 'The schedule says the patient has a latex allergy. What does that change?',
          replies: [
            'Nothing, since the allergy only matters to anesthesia',
            'Every glove and supply that touches the patient must be latex-free',
            'Only the gloves on the surgeon’s hands',
          ],
          right: 1,
          why: 'Anything that touches the patient or the field must be latex-free, including tubing, bags, catheters and gloves. Check the label on each, since many items hide latex.',
        },
      },
      {
        say: 'Now the preference card. A surgeon has one for each procedure. It lists what that surgeon wants, so anyone on the team can set up the same way.',
        board: {
          title: 'The preference card',
          lines: [
            'Gloves, drapes, sutures and supplies',
            'Instrument sets and special equipment',
            'Position and room setup',
            'A starting point: it can be out of date',
            'Note what changes, and tell whoever keeps the card',
          ],
        },
      },
      { say: 'Cards go out of date. A suture is discontinued, a scope is replaced, a habit changes. So you read the card, but you also ask the surgeon what is new.' },
      { say: 'The supplies for the case are gathered onto a case cart from a pick list. The instrument sets come from sterile processing, sealed and labeled.' },
      {
        say: 'Before you or the circulator open anything, check three things on every package. These checks take seconds and they protect the patient.',
        board: {
          title: 'Before a package is opened',
          lines: [
            'Expiration date: not past',
            'Package whole: no tears, wet spots or crushed corners',
            'Indicator: the sterilization tape or label has changed',
            'It is the right item, size and side',
          ],
        },
      },
      {
        check: {
          ask: 'You pick up a sealed instrument wrap with a dark water stain on one corner. What do you do?',
          replies: [
            'Open it; the inside is probably dry',
            'Set it aside as not sterile and get another',
            'Dry the stain with a towel and use it',
          ],
          right: 1,
          why: 'A wet or stained wrap can let germs through. The safe rule is to treat it as not sterile and replace it. If you doubt it, do not use it.',
        },
      },
      { say: 'The circulator opens sterile items onto the field. The back table is usually set up before the patient arrives. Implants wait until needed.' },
      { say: 'The pick list is often signed or initialed when it is checked. That small habit shows who looked at what, if a question comes up later.' },
      { say: 'Now the part employers care about: telling someone. When something is missing, do not just fix it quietly. Say it, in a few clear words, with a time.' },
      {
        lab: {
          title: 'Matching the card to the cart',
          at: 1,
          intro: 'Come over to the instrument tray. Rosalind has the schedule line, the preference card and the case cart. Let us check them against each other.',
          steps: [
            {
              do: 'Read the card, top to bottom',
              see: 'You run a finger down the card: latex-free gloves size 7, a 30-degree scope, a clip applier, a retrieval bag, 0 absorbable suture for the 10 mm port sites, and a 4-0 absorbable suture for the skin.',
            },
            {
              do: 'Check the scope on the cart',
              ask: 'The card asks for a 30-degree scope. The cart holds only a 0-degree scope. What do you do?',
              replies: ['Use the 0-degree scope without telling anyone', 'Tell Rosalind and ask for a 30-degree scope', 'Change the card yourself'],
              right: 1,
              why: 'Tell the circulator early, while there is time to find it. Do not change a surgeon’s setup or card on your own.',
            },
            {
              do: 'Check the glove box',
              ask: 'The glove box on the cart says it contains natural rubber latex. The patient is latex allergic. What now?',
              replies: ['Use them with a double layer', 'Swap them for a latex-free box before the patient comes in', 'Ask the patient'],
              right: 1,
              why: 'Latex-free means no latex at all. Swap the box before the patient enters, and mention it so the room stays latex-free.',
            },
            {
              do: 'Check the dates',
              ask: 'The clip cartridge shows an expiration date from last month. What do you do?',
              replies: ['Use it; clips do not spoil', 'Replace it with one in date', 'Check again after the case starts'],
              right: 1,
              why: 'Expired means expired. Replace it before the case and let the circulator know the old one should come back to supply.',
            },
          ],
          record: 'In your own words: list the three things you found, and who you told about each.',
          after: 'Three catches before 7:30. That is exactly what a good morning looks like.',
        },
      },
      {
        code: {
          title: 'A message to the circulator',
          kind: 'write',
          prompt: 'Write a short message to the circulator, Rosalind. The preference card for Room 4 at 7:30 asks for a 30-degree scope, but the cart has only a 0-degree one. Say what is missing, what you need, and by when.',
          starter: '',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names the room', uses: 'room 4', flags: 'i' },
            { name: 'Names the missing scope', uses: '30[- ]degree', flags: 'i' },
            { name: 'Says when you need it', uses: 'before|by [0-9]|at [0-9]', flags: 'i' },
          ],
          hints: [
            'Start with who you are writing to, and the room and the time.',
            'Say what the card asks for, what the cart has, and ask for the missing piece before the patient comes in.',
          ],
          solution: 'Rosalind, for Room 4 at 7:30, the preference card for the gallbladder lists a 30-degree scope, but the cart has only a 0-degree one. Could you ask for a 30-degree scope to be brought up before the patient comes in? Everything else on the card is on the cart, and the gloves are latex-free.',
          review: 'The professor looks for the room and time, the exact item, the difference between the card and the cart, a request, and when it is needed, in a few calm sentences.',
          after: 'Short, specific and polite. A circulator can act on that message in a minute.',
        },
      },
      {
        explain: {
          ask: 'Explain why you read the preference card and still ask the surgeon what is new.',
          look: ['card', 'out of date', 'surgeon', 'changed', 'starting point'],
          model: 'The card is a starting point written some time ago. Supplies and habits change, so it can be out of date. Asking the surgeon what is new catches differences before the case begins.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'From the schedule take the procedure, surgeon, side, allergy and equipment.',
      'A latex allergy means every item that touches the patient or the field is latex-free.',
      'Use the card as a starting point, check each package, and ask what is new.',
      'Tell the circulator about a gap in a short message with the item, the room and the time.',
    ],
    words: [
      { term: 'preference card', means: 'a surgeon’s list of supplies, instruments and setup' },
      { term: 'pick list', means: 'the list used to gather supplies onto a case cart' },
      { term: 'case cart', means: 'a cart holding everything for one operation' },
      { term: 'latex-free', means: 'made with no natural rubber latex' },
      { term: 'laterality', means: 'which side of the body, left or right' },
    ],
    homework: {
      deed: 'Make a model preference card for a gallbladder case',
      how: "1. Search for 'surgeon preference card example' and look at the layout of one or two. 2. On one page, build a card for a laparoscopic cholecystectomy: position, drapes, gloves, instruments, sutures, equipment and special notes. 3. Add a second small box titled 'Latex allergy' that lists what you would swap. 4. Mark three items you would ask the surgeon about. Keep the page. About 30 minutes.",
    },
  },

  // ───────────────────────────── Lesson 10
  {
    id: 'st301-10',
    title: 'Specimens, implants and the case record',
    minutes: 13,
    goals: [
      'Label and route a specimen correctly, and read it back',
      'Keep an implant record that could be traced years later',
      'Protect patient privacy and keep records honest',
    ],
    steps: [
      {
        say: 'The operation ends, but the case is not over until the record is right. Today: specimens, implants and paperwork, which are as serious as the surgery.',
        board: {
          title: 'ST 301 · Lesson 10: Specimens, implants, records',
          lines: [
            'The pieces of the record you touch',
            'Implants and their stickers',
            'Specimens: labels, routes, read-back',
            'Privacy and honest records',
          ],
        },
      },
      { say: 'Picture a total knee replacement in Room 2. The surgeon has just placed the implants. Each one has a label, and each label belongs in the record.' },
      {
        say: 'A case leaves several records behind. You help keep some and the circulator keeps others, but everyone must know what they are.',
        board: {
          title: 'The record of a case',
          lines: [
            'Count sheet: sponges, needles and instruments',
            'Implant record: what was left in the patient',
            'Specimen label and requisition',
            'Times: tourniquet up and down, incision, close',
          ],
        },
      },
      { say: 'Implants come with peel-off stickers listing the maker, catalog number, size, and a lot or serial number. Those numbers are how an implant is traced.' },
      {
        say: 'Read each label aloud with the surgeon before the package goes on the field. After it is opened, the stickers go onto the implant record in the chart.',
        board: {
          title: 'Implants: the safe habit',
          lines: [
            'Read side, size and expiration aloud before opening',
            'Surgeon and circulator both agree',
            'Peel the stickers and place them on the implant record',
            'Opened but unused: handle per hospital policy',
          ],
        },
      },
      { say: 'Why this much care? Years later a maker may announce a problem with one lot of implants. A hospital finds those patients only with a complete record.' },
      {
        check: {
          ask: 'An implant is placed and the case moves on. When should the stickers go onto the implant record?',
          replies: [
            'At the end of the week, when time allows',
            'Right away, while the packaging is still in the room',
            'Only if the surgeon asks for them',
          ],
          right: 1,
          why: 'Do it right away, while the package is at hand. If it waits, the stickers may be lost, and a lost lot number cannot be found again.',
        },
      },
      { say: 'Now specimens. Anything removed from the patient that goes to the lab is a specimen. The label is the only thing that connects it to the patient.' },
      {
        say: 'Labels are made at the time the specimen is passed, aloud, with the circulator. The surgeon says what it is and where it came from.',
        board: {
          title: 'A specimen label',
          lines: [
            'Patient’s full name and a second identifier',
            'What it is and where in the body it came from',
            'Date, time and the surgeon’s name',
            'Read it back aloud; the surgeon agrees',
          ],
        },
      },
      {
        say: 'Where it goes depends on what it is. Routine tissue usually goes into formalin. A frozen section goes fresh. A culture goes into a sterile container.',
        board: {
          title: 'Specimen routes',
          lines: [
            'Routine tissue: formalin container',
            'Frozen section: fresh, no fixative, sent at once',
            'Culture: sterile container, never formalin',
            'Evidence, such as a bullet: chain of custody',
          ],
        },
      },
      { say: 'In the U.S., labs usually fix routine tissue in formalin, many times its volume, often ten to one. Your own lab’s rule wins over any rule of thumb.' },
      { say: 'Chain of custody means everyone who holds an item signs for it. It matters when an item may be used in court, like a bullet removed in trauma surgery.' },
      {
        check: {
          ask: 'The surgeon wants a swab of an abscess sent to look for bacteria. How does it go?',
          replies: [
            'In formalin, like any other specimen',
            'In a sterile culture container, never formalin',
            'Dry on a sponge until the case ends',
          ],
          right: 1,
          why: 'Formalin kills bacteria and would ruin the culture. A culture goes into a sterile container made for it, and labeled like any other specimen.',
        },
      },
      { say: 'Everything on a label or chart is private health information. In the U.S. the law HIPAA protects it. Share it only with those who need it for care.' },
      { say: 'That means no photos in the room, no stories with names at lunch, and no leaving a count sheet on a desk. For your projects, use invented cases.' },
      { say: 'Records are honest records. If you made a mistake on a paper form, draw one line through it, write the correction and initial it. Never cover it up.' },
      {
        solve: {
          title: 'How much formalin',
          prompt: 'A piece of tissue measures about 40 mL. The lab in this exercise asks for at least ten times the tissue’s volume in formalin. How many mL of formalin is the least you should have in the container?',
          answer: 400,
          unit: 'mL',
          hints: [
            'Ten times the volume means multiply the tissue’s volume by 10.',
            '40 times 10.',
          ],
          solution: 'At least 10 × 40 mL = 400 mL of formalin. In real life, use the lab’s own container and rule.',
          after: 'Too little formalin lets the tissue spoil before the pathologist sees it.',
        },
      },
      {
        code: {
          title: 'Reading back a label',
          kind: 'write',
          prompt: 'Write the read-back you would say aloud to the surgeon and the circulator for this specimen: the patient J.R., a gallbladder removed in a laparoscopic cholecystectomy, going to the lab in formalin.',
          starter: '',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Names the specimen', uses: 'gallbladder', flags: 'i' },
            { name: 'Says the container', uses: 'formalin', flags: 'i' },
            { name: 'Asks for agreement', uses: 'correct|agree|confirm|right\\?', flags: 'i' },
          ],
          hints: [
            'Say the patient, the specimen and where it came from.',
            'Say the container it goes in, and end by asking the surgeon to confirm.',
          ],
          solution: 'Specimen for J.R.: gallbladder, from a laparoscopic cholecystectomy, today. It is going to pathology in formalin. Dr. Okoye, can you confirm that label is correct?',
          review: 'The professor looks for the patient, the specimen name and site, the container, and a request for the surgeon to confirm, all said clearly in a few short sentences.',
          after: 'A read-back that short can still catch the one label mistake in a thousand.',
        },
      },
      {
        explain: {
          ask: 'Explain why implant stickers are saved right away and why a specimen label is read back aloud.',
          look: ['trace', 'lot', 'recall', 'label', 'patient'],
          model: 'The stickers carry lot numbers that let the hospital find every patient if an implant is recalled, so they are saved at once. A specimen label is read back so two people catch any mismatch before it leaves.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Implants: read the label aloud, then put the stickers on the implant record right away.',
      'Specimens: label at the field with the circulator, read back aloud, and send by the right route.',
      'Routine tissue goes in formalin, a frozen section goes fresh, and a culture goes in a sterile container.',
      'Protect privacy, and fix a paper error with a single line and initials.',
    ],
    words: [
      { term: 'implant record', means: 'the chart page listing the device left in the patient' },
      { term: 'specimen', means: 'tissue or fluid removed and sent to the lab' },
      { term: 'formalin', means: 'a preservative liquid for routine tissue specimens' },
      { term: 'chain of custody', means: 'a signed record of everyone who held an item' },
      { term: 'HIPAA', means: 'the U.S. law protecting private health information' },
    ],
    homework: {
      deed: 'Build a specimen cheat sheet and quiz yourself on it',
      how: "1. On one page make a chart with four columns: kind of specimen, container, how fast it goes, and one thing to remember. Fill in routine tissue, frozen section, culture and an item that needs chain of custody. 2. Cover the page and write the chart again from memory. 3. Fix any mistakes. 4. Add one line on privacy: what you may and may not say about a patient. Keep the page. About 20 minutes.",
    },
  },

  // ───────────────────────────── Lesson 11
  {
    id: 'st301-11',
    title: 'Between cases: turnover and sterile processing',
    minutes: 14,
    goals: [
      'Break down a case in the right order and protect your team',
      'Send instruments to sterile processing in good condition',
      'Hand off the room to the next team with a clear message',
    ],
    steps: [
      {
        say: 'A busy operating room has several cases a day. The work between them, called turnover, decides whether the day runs on time and stays safe.',
        board: {
          title: 'ST 301 · Lesson 11: Turnover and sterile processing',
          lines: [
            'Breaking down the field',
            'Sending instruments to sterile processing',
            'Cleaning and resetting the room',
            'A handoff message',
          ],
        },
      },
      { say: 'Our case: Room 4. The gallbladder case finished and the patient left the room at 9:12. The next patient, a hernia repair, is due in at 9:45.' },
      {
        say: 'First, break down the field. Counts come first, and sharps are handled with the most care. Work in an order that keeps everyone safe.',
        board: {
          title: 'Breaking down the field',
          lines: [
            'Final counts finished and signed first',
            'Blades and needles into the sharps container',
            'Instruments stay moist; wipe soil with sterile water',
            'Put the tray back together: heavy below, delicate above',
            'Scopes and cords are handled as the maker says',
          ],
        },
      },
      { say: 'Wear gloves, a gown and eye protection while you break down. Blood and tissue are on everything, and splashes happen. Never recap a needle by hand.' },
      {
        say: 'Why keep instruments moist? Dried blood and tissue are hard to clean and can leave instruments stained or dull. Use sterile water, not salt water.',
        board: {
          title: 'Point-of-use care',
          lines: [
            'Wipe visible soil off with a sponge wet with sterile water',
            'Saline pits and rusts steel; avoid it',
            'Open hinged instruments so surfaces can be cleaned',
            'Foam spray or a damp towel keeps soil from drying',
          ],
        },
      },
      {
        check: {
          ask: 'You are wiping blood off an instrument before it leaves the room. What do you wet the sponge with?',
          replies: [
            'Salt water from the irrigation bag',
            'Sterile water',
            'Hand sanitizer',
          ],
          right: 1,
          why: 'Saline corrodes stainless steel over time and pits the surface. Sterile water cleans without that damage.',
        },
      },
      { say: 'The tray is carried to sterile processing, also called central sterile, in a covered or closed container. In the hallway nobody sees or touches it.' },
      { say: 'Sterile processing cleans, inspects, assembles and sterilizes every set. The better the shape you send it in, the faster and safer their work goes.' },
      { say: 'Walk around the room once more before you leave. Look for a stray sponge, a blade or a cord on the floor. A last look takes ten seconds.' },
      { say: 'A bent, loose or chipped instrument goes with a note, so nobody uses it again. Sending it on without a word only passes the problem to the next case.' },
      {
        say: 'Now the room. Housekeeping and the team share the work, so know who does what in your hospital. The room must be clean, not just tidy.',
        board: {
          title: 'Room turnover',
          lines: [
            'Remove used linen, trash and the sharps container',
            'Blood-soaked items go in biohazard bags as policy says',
            'Wipe table, lights and high-touch surfaces',
            'Leave the disinfectant wet for its contact time',
            'Clean the floor; set up for the next case',
          ],
        },
      },
      { say: 'Contact time is how long a disinfectant must stay wet on a surface to work. The label tells you. Wiping it dry in ten seconds does not do the job.' },
      {
        check: {
          ask: 'The label says the disinfectant needs two minutes of contact time. You wipe the table and dry it at once. What is true?',
          replies: [
            'The table is clean because it looks clean',
            'The disinfectant did not stay wet long enough to work',
            'It is fine if you used a lot of it',
          ],
          right: 1,
          why: 'A disinfectant works only while it stays wet for the contact time on its label. Wipe, then let the surface stay wet and air-dry.',
        },
      },
      {
        board: {
          title: 'If you are stuck by a sharp',
          lines: [
            'Stop, step back, and wash the site with soap and water',
            'Tell your supervisor and the circulator at once',
            'Get seen by employee health or the emergency department',
            'Report it the same day; care works best when it is early',
          ],
        },
        say: 'Needlesticks happen to careful people. If one happens to you, do not wait and do not hide it. Quick care helps, and you are protected when you report.',
      },
      {
        lab: {
          title: 'Breaking down the tray',
          at: 1,
          intro: 'Come over to the instrument tray. A gallbladder case is just over. We will break it down and send it on, the way you would at 9:12.',
          steps: [
            {
              do: 'Finish the counts',
              ask: 'The counts are correct and signed. What do you do with the blades and needles?',
              replies: ['Put them in the trash bag', 'Put them in the sharps container', 'Leave them on the tray for sterile processing'],
              right: 1,
              why: 'Blades and needles go into the sharps container, away from hands. Never leave them loose on a tray.',
            },
            {
              do: 'Wipe and open the instruments',
              see: 'You wipe visible blood off with a sponge wet with sterile water and open each hinged instrument. A foam spray goes over the tray to keep soil moist.',
            },
            {
              do: 'Notice a damaged instrument',
              ask: 'One grasper’s jaw looks bent. What do you do?',
              replies: ['Straighten it with your hands', 'Send it with a note that it is damaged', 'Put it back in the tray as it is'],
              right: 1,
              why: 'Do not repair it yourself. A note tells sterile processing so it can be taken out of use and repaired.',
            },
            {
              do: 'Cover and carry',
              see: 'The tray is lidded and carried in a closed container to the decontamination room. Rosalind records the time it left.',
            },
          ],
          record: 'In your own words: write the order in which you broke the tray down.',
          after: 'That tray arrives safe and ready to be cleaned. The next team will thank you.',
        },
      },
      {
        solve: {
          title: 'Turnover time',
          prompt: 'The patient left Room 4 at 9:12 and the next patient came in at 9:48. The hospital’s goal for turnover is 30 minutes. How many minutes over the goal was this turnover?',
          answer: 6,
          unit: 'minutes',
          hints: [
            'First work out the turnover: from 9:12 to 9:48.',
            '9:12 to 9:48 is 36 minutes. The goal is 30.',
          ],
          solution: 'Turnover = 9:48 − 9:12 = 36 minutes. Goal = 30 minutes. Over the goal by 36 − 30 = 6 minutes.',
          after: 'Speed matters, but never at the cost of a step. A good team gets faster by being steady.',
        },
      },
      {
        code: {
          title: 'A handoff to sterile processing',
          kind: 'write',
          prompt: 'Write the note you attach to the tray from Room 4. Say which case it is from, that the counts matched, and that one grasper has a bent jaw that needs repair.',
          starter: '',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names the tray or the case', uses: 'tray|room 4|cholecystectomy|gallbladder', flags: 'i' },
            { name: 'Says the counts', uses: 'count', flags: 'i' },
            { name: 'Reports the damage', uses: 'bent|damaged', flags: 'i' },
          ],
          hints: [
            'Begin with which tray and which case it is from.',
            'Say that the counts matched, then name the bent grasper and ask for repair.',
          ],
          solution: 'This is the laparoscopic gallbladder tray from Room 4, finished at 9:12. The counts matched and were signed. One grasper has a bent jaw, so please take it out of use and send it for repair.',
          review: 'The professor looks for which tray and case, the counts, the specific damage, and what is being asked, in plain and polite words.',
          after: 'That note saves someone a surprise in the next operating room.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the order of a breakdown, from the final count to the cart leaving the room.',
          example: 'Final count, sharps out, wipe with sterile water, open and rebuild the tray, cover, carry.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Break down in a safe order: counts first, sharps into the container, instruments kept moist.',
      'Wipe with sterile water, never saline, and send damaged instruments with a note.',
      'Turn over the room by wiping with disinfectant and respecting its contact time.',
      'After a needlestick, wash, tell your supervisor and get seen the same day.',
    ],
    words: [
      { term: 'turnover', means: 'the work between one case ending and the next starting' },
      { term: 'sterile processing', means: 'the department that cleans and sterilizes instruments' },
      { term: 'contact time', means: 'how long a disinfectant must stay wet to work' },
      { term: 'point of use', means: 'the place where an instrument was used' },
      { term: 'biohazard', means: 'waste that may carry infectious material' },
    ],
    homework: {
      deed: 'Write a room turnover checklist and time yourself setting up a clean desk',
      how: "1. Write a one-page checklist for turning over an operating room in the order you learned: counts, sharps, instruments, linen and trash, wiping, floor, setup. 2. Add a line for what you say in a handoff. 3. At home, use the checklist on your own desk or kitchen counter as if it were the room: clear it, wipe it, reset it. Time it with a phone clock. 4. Write one step you would shorten without skipping anything. About 25 minutes.",
    },
  },

  // ───────────────────────────── Lesson 12
  {
    id: 'st301-12',
    title: 'A new surgeon, and reporting a near miss',
    minutes: 13,
    goals: [
      'Ask a new surgeon the right questions before the case',
      'Describe a near miss in a plain, factual report',
      'Speak up clearly when something does not look safe',
    ],
    steps: [
      {
        say: 'Surgeons come and go. Today we look at two things every technologist meets: working with someone new, and reporting an error that was caught in time.',
        board: {
          title: 'ST 301 · Lesson 12: A new surgeon, a near miss',
          lines: [
            'The morning briefing with a new surgeon',
            'What a near miss is, and how to report it',
            'Facts, not blame',
            'Speaking up when something is not safe',
          ],
        },
      },
      { say: 'Our case: Dr. Park joined the hospital last week. This is your first gallbladder case with her, and she has no preference card on file yet.' },
      {
        say: 'A few minutes before the case, ask. Most surgeons welcome it, because it shows you care about getting the room right.',
        board: {
          title: 'Questions for a new surgeon',
          lines: [
            'Gloves, suture and instrument preferences',
            'Which scope and which energy device',
            'How she likes instruments passed and how she calls them',
            'Anything she wants done differently from the card',
          ],
        },
      },
      { say: 'Thank anyone who catches your mistakes, and expect the same from them. Where errors are caught kindly, fewer get through.' },
      { say: 'Ask before the case, not during it. In the middle of an operation, a question costs time and attention. A short talk at the door costs neither.' },
      { say: 'Then watch and learn. Every surgeon has habits, such as how loudly they call for an instrument or how fast they work. You learn them in a few cases.' },
      {
        check: {
          ask: 'The best time to ask Dr. Park what she prefers for the case is...',
          replies: [
            'In the middle of the dissection',
            'In a short talk before the case, while the room is set up',
            'After the case, so you remember for next time',
          ],
          right: 1,
          why: 'Before the case, the answers can still change the setup. During the case a question distracts, and after it the chance has gone.',
        },
      },
      { say: 'Now the near miss. At the read-back, the initials on a specimen label do not match the requisition. You catch it before the specimen leaves.' },
      {
        say: 'That is a near miss: an error caught before it reaches the patient or the record. Near misses are common, and each shows where the system is weak.',
        board: {
          title: 'A near miss',
          lines: [
            'An error caught before it causes harm',
            'Fixed first, then reported in the hospital’s system',
            'Facts only: what, when, where and which roles',
            'No blame, no guesses, no opinions',
            'The goal is to fix the process, not punish a person',
          ],
        },
      },
      { say: 'Hospitals work this way because most errors come from a weak process, such as similar forms or a rushed handoff. Reports show where to fix it.' },
      { say: 'In a report, write the date, time, room, procedure, what you saw, how it was fixed, and who was told, by role. Leave out words like careless or lazy.' },
      { say: 'Follow your hospital’s rule on where the report goes. Many keep it out of the patient’s chart, since it is a safety tool and not a record of care.' },
      {
        check: {
          ask: 'Which sentence belongs in a near-miss report?',
          replies: [
            'The nurse was careless and wrote the wrong initials.',
            'At 7:52 the label said J.P., the requisition J.R. I told the circulator.',
            'I think someone must have been in a hurry.',
          ],
          right: 1,
          why: 'It states what was seen, when, and what was done, with no blame or guessing. The other two judge a person or guess at a cause.',
        },
      },
      {
        say: 'Sometimes you see a problem and the person in charge does not respond. Teams have simple scripts for this, so you can speak up without a fight.',
        board: {
          title: 'Speaking up: CUS',
          lines: [
            'Say: "I am Concerned."',
            'Say: "I am Uncomfortable."',
            'Say: "This is a Safety issue."',
            'Give the fact and the request: "The count is off. Please stop."',
            'Still unheard: go up the chain of command',
          ],
        },
      },
      {
        check: {
          ask: 'You are sure a count is off and the surgeon is starting to close. What do you say first?',
          replies: [
            '"This is a safety issue. The count is off. Please stop."',
            '"Sorry, but it is probably nothing."',
            'Nothing; surgeons know best',
          ],
          right: 0,
          why: 'The script is clear and short. It names the safety issue, gives the fact and asks for a stop. A wrong count is never "probably nothing."',
        },
      },
      {
        lab: {
          title: 'Briefing Dr. Park',
          at: 0,
          intro: 'Come over to the demonstration table. Dr. Park is about to start her first gallbladder case with you. Let us do the briefing.',
          steps: [
            {
              do: 'Ask about her preferences',
              see: 'You say, "Dr. Park, I want to set up the way you like. What should I change from the standard card?" She answers that she wants a 5 mm scope and a clip applier she can reload herself.',
            },
            {
              do: 'Repeat it back',
              ask: 'Why do you repeat her answer back to her?',
              replies: ['To check you heard it right', 'To look busy', 'To show you already knew'],
              right: 0,
              why: 'Repeating it back catches a mishearing. "A 5 mm scope and a reloadable applier, correct?" takes three seconds.',
            },
            {
              do: 'Meet the near miss',
              see: 'Later, at the read-back, you notice the label’s initials do not match the requisition.',
            },
            {
              do: 'Speak up',
              ask: 'What do you say?',
              replies: ['"The initials on the label and requisition do not match. Let us fix it before it goes."', '"Never mind."', '"Whose mistake was this?"'],
              right: 0,
              why: 'It states the fact, makes a request, and does not blame. The label is fixed first and the report comes later.',
            },
          ],
          record: 'In your own words: write the questions you asked Dr. Park and the sentence you used to speak up.',
          after: 'Calm, specific and polite. A new surgeon will learn that you are someone to trust.',
        },
      },
      {
        code: {
          title: 'A near-miss report',
          kind: 'write',
          prompt: 'Write the near-miss report for the label that did not match. At 7:52 in Room 4, the specimen label read J.P. but the requisition read J.R. You told the circulator and the label was corrected before the specimen left. Use facts only.',
          starter: '',
          tests: [
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Gives the time', uses: '[0-9]{1,2}:[0-9]{2}', flags: 'i' },
            { name: 'Names the specimen label', uses: 'label', flags: 'i' },
            { name: 'Says what was done', uses: 'corrected|fixed|changed', flags: 'i' },
            { name: 'No blame words', lacks: 'careless|lazy|stupid|fault|sloppy', flags: 'i' },
          ],
          hints: [
            'Begin with the date and time, the room and the procedure.',
            'Say what the label and the requisition read, who you told by role, and how it was corrected. Leave out guesses about why.',
          ],
          solution: 'At 7:52 in Room 4, during a laparoscopic gallbladder case, I read back the specimen label. The label read J.P., but the requisition read J.R. I told the circulating nurse right away. The label was corrected before the specimen left the room. The surgeon confirmed the corrected label.',
          review: 'The professor looks for time, place and procedure, exactly what was seen, who was told by role, how it was fixed, and a neutral tone with no blame or guessing.',
          after: 'That is a report a safety team can use. It can find the cause without anyone being blamed.',
        },
      },
      {
        explain: {
          ask: 'Explain why a near-miss report states facts and leaves out blame.',
          look: ['facts', 'process', 'blame', 'fix', 'report'],
          model: 'Most errors come from weak processes, and reports are how the hospital finds them. Facts help find the cause. Blame makes people stop reporting, so the system never improves.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask a new surgeon about preferences in a short talk before the case, and repeat the answers back.',
      'A near miss is an error caught in time; fix it first, then report it.',
      'Reports state facts: time, place, what was seen, what was done and who was told.',
      'To speak up, say it is a safety issue, give the fact, make the request, then go up the chain if unheard.',
    ],
    words: [
      { term: 'near miss', means: 'an error caught before it reaches the patient' },
      { term: 'requisition', means: 'the form that goes with a specimen to the lab' },
      { term: 'chain of command', means: 'the path of people to go to in order, with a concern' },
      { term: 'read-back', means: 'repeating information aloud so others can confirm it' },
      { term: 'CUS', means: 'a script: Concerned, Uncomfortable, Safety issue' },
    ],
    homework: {
      deed: 'Write a factual report of a small mix-up from your own week',
      how: "1. Think of a small mix-up from your own week, such as a missed message, a wrong item picked up or a double booking. 2. Write a short report with the date, time, place, what happened, what was done to fix it and who was told. 3. Read it back and cross out any word that blames or guesses. 4. Add one change that would make it less likely next time. Keep the page. About 20 minutes.",
    },
  },
  // ───────────────────────────── Lesson 13
  {
    id: 'st301-13',
    title: 'Your project: plan a procedure sheet',
    minutes: 12,
    goals: [
      'Choose one operation and a size of project you can finish',
      'Pick three trustworthy sources',
      'Plan four short sittings and keep the work honest',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. Over four lessons you will build one thing and keep it: a procedure sheet for a single operation, made in real life.',
        board: {
          title: 'ST 301 · Lesson 13: Plan your project',
          lines: [
            'The project: a two-page procedure sheet',
            'Choose one operation',
            'Choose three sources',
            'Plan four sittings',
          ],
        },
      },
      { say: 'Surgical technologists keep sheets like this for every operation they assist with. A good one is a study tool now, and a sample of your work later.' },
      {
        say: 'Here is what the finished sheet will hold. You will write it a part at a time, and each lesson of this unit builds one more part.',
        board: {
          title: 'What the sheet holds',
          lines: [
            '1 What the operation is, and why it is done',
            '2 Position, prep and drape',
            '3 Tray and equipment, grouped by when they are used',
            '4 The steps, with what the surgeon asks for next',
            '5 Numbers, what-ifs and your sources',
          ],
        },
      },
      { say: 'Pick one operation. A laparoscopic gallbladder, a total knee or a cesarean birth all work, since you studied them. Choose the one you like best.' },
      { say: 'Choose small: one operation, two pages. A project that tries to cover everything never gets finished, and a finished small one beats a big one.' },
      {
        check: {
          ask: 'Which project size is best for four sittings of about thirty to forty minutes?',
          replies: [
            'A guide to every operation in the class',
            'A two-page sheet for one operation',
            'A single sentence about each operation',
          ],
          right: 1,
          why: 'One operation in two pages fits four short sittings, and it is big enough to be useful. Trying to cover everything would not be finished.',
        },
      },
      {
        say: 'Next, sources. Facts about surgery must come from places that check their work. Aim for three, and write down where each fact came from.',
        board: {
          title: 'Good sources',
          lines: [
            'A surgical technology textbook from a library',
            'A patient page from a hospital or MedlinePlus',
            'A professional society’s page or a class handout',
            'Avoid forums and unsourced videos for facts',
          ],
        },
      },
      { say: 'If two sources disagree, that is not a failure. Practice often varies by surgeon or hospital. Write that down and ask your instructor.' },
      {
        check: {
          ask: 'Which source should you trust most for the steps of an operation?',
          replies: [
            'A comment under a video',
            'A surgical technology textbook, backed up by a second reliable page',
            'A post on a forum from someone who says they work in surgery',
          ],
          right: 1,
          why: 'A textbook is written and reviewed by experts, and a second reliable source lets you cross-check it. Unsigned comments and posts cannot be checked.',
        },
      },
      {
        say: 'Now the plan. Four sittings of thirty to forty minutes: this one to plan, one to build, one to check and improve, and one to finish and show.',
        board: {
          title: 'Four sittings',
          lines: [
            'Lesson 13: choose, find sources, outline',
            'Lesson 14: build the position, tray and steps',
            'Lesson 15: check, add what-ifs, test on a reader',
            'Lesson 16: finish, record, name it on a résumé',
          ],
        },
      },
      { say: 'Name the file clearly, such as "Gallbladder sheet v1", and keep it in one folder. Future you will not have to hunt for it.' },
      { say: 'Put the sittings in your calendar now. A task with a day and a time gets done, and a task with none waits.' },
      { say: 'Two promises to yourself. Write in your own words and list your sources. Use no real patient’s details; your sheet is a study guide, not a record.' },
      { say: 'It is also a student project. Never present it as clinical experience. Its worth is that you built it, checked it and can explain it.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'In three to five sentences, say which operation your procedure sheet covers, which three sources you will use, who will read it, and when you will do your four sittings.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Names the sheet or guide', uses: 'sheet|guide', flags: 'i' },
            { name: 'Names the operation', uses: 'cholecystectomy|gallbladder|knee|cesarean|appendectomy|hysterectomy|hip', flags: 'i' },
            { name: 'Mentions sources', uses: 'source|textbook|page', flags: 'i' },
          ],
          hints: [
            'Start with the sheet and the operation it covers.',
            'Then name three sources, say who will read it, and give your four sitting days.',
          ],
          solution: 'My procedure sheet is for a laparoscopic gallbladder removal, and the reader will be me on my first day in the operating room. I will use three sources: my class notes, a surgical technology textbook from the library, and a patient page from a hospital. The sheet will be two pages with the position, the tray, the steps and three things that could change. I will work on it on Tuesday, Thursday, Saturday and Sunday evenings, about forty minutes each.',
          review: 'The professor looks for one named operation, three real sources, a named reader, and days for four sittings, written in a few clear sentences.',
          after: 'That is a real plan. Anyone could follow it, including you in a week when you are busy.',
        },
      },
      {
        explain: {
          ask: 'Explain why you choose one small operation and three sources before you start writing.',
          look: ['small', 'finish', 'sources', 'check', 'plan'],
          model: 'A small project can be finished, and a finished sheet is useful. Three sources let me cross-check each fact, and choosing them first means I write from reliable material instead of guessing.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a two-page procedure sheet for one operation you studied.',
      'Choose small, and choose three reliable sources, such as a textbook and a hospital or MedlinePlus page.',
      'Plan four sittings of thirty to forty minutes and put them in your calendar.',
      'Use your own words, list sources, use no real patient’s details, and call it a student project.',
    ],
    words: [
      { term: 'procedure sheet', means: 'a page that lays out one operation step by step' },
      { term: 'source', means: 'the place a fact came from' },
      { term: 'cross-check', means: 'confirm a fact with a second source' },
      { term: 'scope', means: 'how much a project tries to cover' },
    ],
    homework: {
      deed: 'Choose your operation, find three sources and outline your sheet',
      how: "1. Pick one operation: a laparoscopic gallbladder, a total knee or a cesarean birth. 2. Find three sources: a surgical technology textbook from a library or your class, a patient information page from a hospital or MedlinePlus, and a page from a professional society or a handout. 3. On one page, list the five parts of the sheet and write one line about each. 4. Put four sitting times in your calendar. Keep the page. About 30 minutes.",
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────── Lesson 14
  {
    id: 'st301-14',
    title: 'Building the sheet: position, tray and steps',
    minutes: 13,
    goals: [
      'Write the position, prep and drape section',
      'Group the tray and equipment by when each item is used',
      'Write the steps with what the surgeon asks for next',
    ],
    steps: [
      {
        say: 'Today is the main writing. You build parts two, three and four of your sheet: the position, the tray, and the steps.',
        board: {
          title: 'ST 301 · Lesson 14: Building the sheet',
          lines: [
            'Position, prep and drape',
            'The tray, grouped by when it is used',
            'The steps, with the next instrument',
            'A rough draft, in your own words',
          ],
        },
      },
      { say: 'Do not try to make it perfect. Today you get everything onto the page. You polish and check it next time.' },
      {
        say: 'Start with the steps, because the other sections come from them. Use a table. Each row is one step, and the columns say what a technologist needs.',
        board: {
          title: 'The steps table',
          lines: [
            'Step | What happens | Surgeon asks for | What I do',
            '7 | Clear the triangle | Hook, dissector | Have both ready',
            '9 | Clip and cut | Clip applier, scissors | Load; pass',
            '11 | Bag it | Retrieval bag | Open it on the field',
          ],
        },
      },
      { say: 'The last column is your own job. Use action words: load, pass, count, say, check. If you cannot write what you do, you may not know the step well yet.' },
      {
        say: 'Next, the position, prep and drape. Four short lines is enough: the position, the padding, the prep and when it must be dry, and the drapes.',
        board: {
          title: 'Position, prep and drape',
          lines: [
            'Position and why it suits the site',
            'Padding and nerve danger spots',
            'Prep, and let it dry before draping',
            'Drapes, and what is clipped to them',
          ],
        },
      },
      { say: 'Then the tray. Group it by when each item is used, not as one long alphabetical list. A tray grouped by use lets you set up in the order of the case.' },
      {
        say: 'Here is one way to group the gallbladder tray. Notice each group matches a stretch of the steps you already wrote.',
        board: {
          title: 'The tray, grouped by use',
          lines: [
            'Start: knife, first port, small retractors, local',
            'Dissection: graspers, hook, dissector, suction',
            'Removal: clip applier, scissors, retrieval bag',
            'Closing: needle driver, suture, skin glue',
            'Equipment: tower, gas, cautery unit, camera',
          ],
        },
      },
      {
        check: {
          ask: 'In the grouped tray, which group does the retrieval bag belong to?',
          replies: ['Start', 'Dissection', 'Removal', 'Closing'],
          right: 2,
          why: 'The bag is needed when the gallbladder is free and ready to come out, so it belongs with the clip applier and scissors in the removal group.',
        },
      },
      { say: 'Write the “what I do” column last in each row. First say what happens and what the surgeon asks for. Your part falls out of those two.' },
      { say: 'Leave a question mark wherever you are unsure. Do not guess and move on. Marked gaps are your list for the next lesson.' },
      {
        check: {
          ask: 'Which is the best entry for the "What I do" column at the clipping step?',
          replies: [
            'Hope the clips are ready',
            'Load the clip applier, keep a spare, pass handle first',
            'Think about clips',
          ],
          right: 1,
          why: 'It starts with action words and says exactly what you do, including the spare you learned about in Lesson 5.',
        },
      },
      { say: 'Keep your source notes as you go. A short tag beside a line, such as “text p. 112” or “MedlinePlus”, saves an hour of hunting later.' },
      { say: 'Write short sentences. A sheet is read quickly, sometimes at the back table with one eye. Short lines are clearer than long ones.' },
      { say: 'Save your work in two places, such as your computer and a photo or a cloud copy. A lost draft is the most common way projects stop.' },
      {
        lab: {
          title: 'Listing a tray by use',
          at: 1,
          intro: 'Come over to the instrument tray. Everything for a laparoscopic appendectomy is laid out in a pile. Help sort it into the groups for your sheet.',
          steps: [
            {
              do: 'Look at the pile',
              see: 'There are ports, graspers, a dissector, scissors, a suction-irrigator, a retrieval bag, loops, a stapler, a needle driver, suture, a scope, a light cord and a gas line.',
            },
            {
              do: 'Sort the start group',
              ask: 'Which item belongs to the start group, before the camera goes in?',
              replies: ['The retrieval bag', 'The first port and a knife', 'The stapler'],
              right: 1,
              why: 'The first port and the knife begin the case. The bag and stapler come much later.',
            },
            {
              do: 'Sort the base-closing group',
              ask: 'For an appendectomy, which item secures the base of the appendix?',
              replies: ['A loop or the stapler', 'The suction-irrigator', 'The light cord'],
              right: 0,
              why: 'The base of the appendix is tied with a loop or stapled shut before it is cut. That is the key step.',
            },
            {
              do: 'Sort the equipment group',
              see: 'You put the scope, light cord and gas line in the equipment group. Rosalind reminds you that equipment gets checked before the patient comes in.',
            },
          ],
          record: 'In your own words: write the groups you chose, and one item from each.',
          after: 'Your sheet’s tray will work the same way. Group by use, and the setup follows the case.',
        },
      },
      {
        code: {
          title: 'Four steps with the next instrument',
          kind: 'write',
          prompt: 'Write four steps of a laparoscopic appendectomy in order, one sentence each. Begin each with Step 1, Step 2, Step 3 and Step 4, and name what you would have ready for it. Include the retrieval bag.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 30 and 110 words', words: [30, 110] },
            { name: 'Has Step 1', uses: 'step 1', flags: 'i' },
            { name: 'Has Step 4', uses: 'step 4', flags: 'i' },
            { name: 'Names the retrieval bag', uses: 'bag', flags: 'i' },
            { name: 'Names an instrument', uses: 'grasper|stapler|loop|scissors|dissector', flags: 'i' },
          ],
          hints: [
            'Think of the order: find and lift, divide the blood supply, secure the base, bag it.',
            'End each sentence with what you have ready, such as a grasper, an energy device, a loop or stapler, and the bag.',
          ],
          solution: 'Step 1: Find and lift the appendix, so I have a grasper ready. Step 2: Divide its blood supply, so I hand over the energy device or the stapler. Step 3: Secure and cut the base, so a loop or a stapler is loaded. Step 4: Bag the appendix and draw it out, so the retrieval bag is open on the field.',
          review: 'The professor looks for four numbered steps in the right order, with the instrument or action for each, and the retrieval bag at the end.',
          after: 'That is exactly the shape of the table on your sheet. Now write the real thing for your operation.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three sections you wrote today, and where are you unsure?',
          example: 'Steps, position and tray. I am unsure about the closing sutures, so I put a question mark.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write the steps as a table: what happens, what the surgeon asks for, what you do.',
      'Group the tray by when each item is used, so setup follows the case.',
      'Use action words in your own column, and mark gaps with a question mark.',
      'Aim for a rough but complete draft, saved in two places.',
    ],
    words: [
      { term: 'draft', means: 'a first version that is rough but complete' },
      { term: 'action word', means: 'a verb such as load, pass, count or check' },
      { term: 'grouped by use', means: 'sorted by the stage of the case where it is needed' },
      { term: 'energy device', means: 'an instrument that cuts or seals with heat' },
    ],
    homework: {
      deed: 'Write the steps table, the position section and the tray list',
      how: "1. Open a document or take a sheet of paper. 2. Write the steps table for your operation: step, what happens, what the surgeon asks for, what you do. Aim for ten to fifteen rows. 3. Under it write four lines for position, padding, prep and drapes. 4. Write the tray list, grouped by when each item is used. For the gallbladder that is start, dissection, removal, closing and equipment; for a knee or a cesarean, choose groups that fit its stages. 5. Put a question mark wherever you are unsure. Save two copies. About 40 minutes.",
    },
  },

  // ───────────────────────────── Lesson 15
  {
    id: 'st301-15',
    title: 'Checking and improving your sheet',
    minutes: 13,
    goals: [
      'Check every fact against a second source',
      'Add numbers and what-if plans',
      'Test the sheet on a real reader and fix it',
    ],
    steps: [
      {
        say: 'You have a draft. Today it becomes a good sheet. People who do careful work check it three ways: against sources, from memory, and on another person.',
        board: {
          title: 'ST 301 · Lesson 15: Check and improve',
          lines: [
            'Check against a second source',
            'Add numbers and what-ifs',
            'Test on a reader',
            'Fix the most important things first',
          ],
        },
      },
      { say: 'First, the source check. Go through your draft line by line. Tick each fact a second source confirms, and mark the rest with a question mark.' },
      {
        say: 'You will probably find mistakes: a step out of order, a wrong name, a missing item. That is the point. Finding three or four is a good sign.',
        board: {
          title: 'Three ways to check',
          lines: [
            'Sources: tick each fact a second source agrees with',
            'Memory: cover the sheet and say the steps aloud',
            'Reader: someone else tries to follow it',
            'Fix, then note what you changed',
          ],
        },
      },
      { say: 'If two sources disagree, do not pick the one you like. Write "varies by surgeon" or "ask instructor". Your class notes outrank a random page.' },
      {
        check: {
          ask: 'Your textbook says one thing about a step and a patient page says another. What is best?',
          replies: [
            'Pick the shorter one',
            'Mark it, write that practice varies, and ask your instructor',
            'Delete the step',
          ],
          right: 1,
          why: 'Two reliable sources can differ because practice varies. Marking it and asking an expert keeps your sheet honest and teaches you something.',
        },
      },
      {
        say: 'The second improvement is to add what you learned in Lessons 7 and 8. A real sheet has a box of numbers and a short list of what-ifs.',
        board: {
          title: 'Add numbers and what-ifs',
          lines: [
            'A numbers box: counts, times, fluid or blood to track',
            'Three what-ifs: bleeding, a failed device, a plan change',
            'For each: notice, say, get ready, recount',
            'One read-back line for labels and implants',
          ],
        },
      },
      { say: 'For each what-if write one calm sentence, such as "If it bleeds: pass suction first, say what is coming, count new sponges."' },
      {
        check: {
          ask: 'Which is the best what-if line for a stapler that jams?',
          replies: [
            'Panic and ask for help',
            'Say it is jammed, hand over the backup, set the old one aside to report',
            'Try to fix it while the surgeon waits',
          ],
          right: 1,
          why: 'It uses the Lesson 8 habit: say it briefly, keep the surgeon supplied with the backup, and deal with the failed device afterward.',
        },
      },
      { say: 'The third check is a reader. Give your steps to a friend or relative and ask them to quiz you. Where they get confused, that line needs rewriting.' },
      { say: 'Do not be discouraged by a long list of fixes. Careful people find many, and that is how a rough draft becomes something you can trust.' },
      { say: 'Do the memory check out loud with the sheet covered. Wherever you stall, you have found a step you do not know yet. Mark it and study it.' },
      { say: 'The reader does not need to know surgery. If a person who does not know the field can follow your order of steps, your writing is clear.' },
      {
        say: 'You cannot fix everything at once, so fix by importance. Safety facts first, then the order of steps, then the names, then the wording and layout.',
        board: {
          title: 'Fix in this order',
          lines: [
            '1 Safety: position, counts, allergies, specimens',
            '2 The order of the steps',
            '3 Names of instruments and equipment',
            '4 Wording, spelling and layout',
          ],
        },
      },
      { say: 'Keep your first draft and call the new one version two. Note what changed. Saying what you found wrong is a real skill, and interviewers like it.' },
      {
        lab: {
          title: 'Checking a sample sheet',
          at: 0,
          intro: 'Come over to the demonstration table. Rosalind has a sample sheet from another student, with three planted mistakes. Find them.',
          steps: [
            {
              do: 'Read the steps',
              ask: 'The sheet says, "Step 8: Clip and cut the duct. Step 9: Reach the critical view." What is wrong?',
              replies: ['Nothing is wrong', 'The steps are out of order; the critical view comes before clipping', 'The steps are too short'],
              right: 1,
              why: 'The surgeon must see the critical view before clipping anything. Clipping first would risk cutting the wrong structure.',
            },
            {
              do: 'Read the position line',
              ask: 'It says, "Position: prone, on chest rolls" for a gallbladder case. What is wrong?',
              replies: ['It should be supine', 'It should be lithotomy', 'Prone is correct'],
              right: 0,
              why: 'A gallbladder case is done with the patient on the back, supine. Prone is for back surgery.',
            },
            {
              do: 'Read the specimen line',
              ask: 'It says, "Put the culture swab in the formalin container." What is wrong?',
              replies: ['A culture goes in a sterile container, never formalin', 'Nothing; all specimens go in formalin', 'A culture goes on a dry sponge'],
              right: 0,
              why: 'Formalin would kill the bacteria and ruin the culture. A culture goes into a sterile container made for it.',
            },
            {
              do: 'Say how you would fix them',
              see: 'Rosalind asks you to mark each line with a question mark, find a second source, and fix the most serious error first. You start with the position and the order of the steps.',
            },
          ],
          record: 'In your own words: write how you will check your own sheet, in three steps.',
          after: 'Now you can find mistakes like these in your own work. That is the skill, more than writing the sheet.',
        },
      },
      {
        solve: {
          title: 'How much is checked?',
          prompt: 'Your sheet has 40 facts. You have checked 34 of them against a second source. What percent of the facts is still unchecked?',
          answer: 15,
          unit: 'percent',
          hints: [
            'First find how many are unchecked: 40 minus 34.',
            '6 facts out of 40. Divide 6 by 40, then multiply by 100.',
          ],
          solution: 'Unchecked = 40 − 34 = 6 facts. 6 ÷ 40 = 0.15 = 15 percent still to check.',
          after: 'Fifteen percent is a good place to stop for today and start tomorrow.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check your procedure sheet and why you fix safety facts first.',
          look: ['source', 'reader', 'memory', 'safety', 'order'],
          model: 'I would check each fact against a second source, say the steps from memory, and have a reader try to follow it. Safety facts such as position, counts and specimens come first because a mistake there could harm a patient.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check your sheet three ways: against a second source, from memory, and on a reader.',
      'When sources disagree, mark it, say practice varies, and ask your instructor.',
      'Add a numbers box and three what-ifs, each using notice, say, get ready, recount.',
      'Fix safety facts first, then the order, then the names, then the wording.',
    ],
    words: [
      { term: 'second source', means: 'a different reliable page or book that confirms a fact' },
      { term: 'what-if', means: 'a short plan for something that could change' },
      { term: 'version two', means: 'the revised sheet after you check and fix it' },
      { term: 'peer read', means: 'having another person read your work' },
    ],
    homework: {
      deed: 'Check your sheet against a second source and test it on a reader',
      how: "1. Go through your draft and mark each fact with a tick if a second source agrees, or a question mark if not. 2. Fix at least three things, starting with safety facts. 3. Add a numbers box and three what-ifs, one sentence each. 4. Give your steps to a friend or relative, ask them to quiz you, and note where they were confused. 5. Rewrite those lines and save the result as version two. About 40 minutes.",
    },
  },

  // ───────────────────────────── Lesson 16
  {
    id: 'st301-16',
    title: 'Finishing and showing your work',
    minutes: 13,
    goals: [
      'Finish a clean final copy and a ninety-second walk-through',
      'Describe the project honestly on a résumé',
      'Explain it in an interview and plan what to learn next',
    ],
    steps: [
      {
        say: 'This is the last step. You finish your sheet, record yourself explaining it, and learn how to put it on a résumé and talk about it in an interview.',
        board: {
          title: 'ST 301 · Lesson 16: Finish and show',
          lines: [
            'A clean final copy',
            'A ninety-second walk-through',
            'A résumé line, honestly written',
            'The interview answer, and what comes next',
          ],
        },
      },
      { say: 'First, the final copy. One or two pages, easy to read, with a title and your name. Print it or save it as a PDF so it looks the same on any screen.' },
      {
        say: 'Use this checklist before you call it done. Each line takes under a minute, and together they lift an exercise into something an employer notices.',
        board: {
          title: 'Final checklist',
          lines: [
            'Title, your name and the date',
            '"Student study guide, not for clinical use"',
            'Sources listed at the bottom',
            'No real patient names or details',
            'Spelling checked; layout neat',
          ],
        },
      },
      { say: 'Now record a ninety-second walk-through on your phone. Saying a procedure aloud proves you know it, and it shows you can explain it to a team.' },
      {
        say: 'Time your minute and a half in four parts. Most of the time goes to the steps, because that is the core of what a technologist does.',
        board: {
          title: 'A ninety-second walk-through',
          lines: [
            '10 seconds: the operation and why it is done',
            '20 seconds: position, prep and drape',
            '40 seconds: the steps and the next instrument',
            '20 seconds: one thing that can change, and what you do',
          ],
        },
      },
      {
        check: {
          ask: 'In a ninety-second walk-through, which part should take the longest?',
          replies: [
            'The introduction',
            'The steps with the next instrument',
            'The thank-you at the end',
          ],
          right: 1,
          why: 'The steps are the core of the sheet and the heart of the job, so they get the most time. Position and what-ifs get less.',
        },
      },
      { say: 'To show the work, keep the sheet and the recording in one folder. Share it with your instructor, ask what is missing, and keep a copy for a portfolio.' },
      { say: 'On a résumé, a project belongs under a heading like Projects or Education. One or two lines, starting with a strong verb and ending with a number.' },
      {
        say: 'Be honest about what it is. A study guide you wrote is a real accomplishment, but it is not work experience. Say "student" and say what you made.',
        board: {
          title: 'A résumé line',
          lines: [
            'Wrote a two-page student study guide to a laparoscopic',
            'gallbladder operation: position, tray, 14 steps, 3 what-ifs.',
            'Checked it against two sources and revised it after a peer read.',
            'Say "student". Never imply hospital hours.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Assisted in many operations as a surgical technologist',
            'Wrote a two-page student study guide to gallbladder surgery, checked twice',
            'Expert in all surgeries',
          ],
          right: 1,
          why: 'It says what you made, names it as student work, and gives a number and a check. The other two claim experience you have not had.',
        },
      },
      { say: 'In an interview someone may say, "Tell me about a project." Give three parts: what you made, how you checked it, and one thing you learned or changed.' },
      { say: 'For example: "I made a procedure sheet. I checked each step against a second source, found two out of order, and fixed them." Short, true, specific.' },
      { say: 'What next? ST 302 covers the operating room team, the safety checklist, emergencies, and the certification exam and your first job.' },
      { say: 'Keep going on your own, too. Make a second sheet for another operation. Five sheets make a small binder that is useful and shows steady work.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for the Projects part of a résumé about your procedure sheet. Start with a verb, say it is a student study guide, include a number, and mention that you checked it.',
          starter: '',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 15 and 55 words', words: [15, 55] },
            { name: 'Says student or study guide', uses: 'student|study guide', flags: 'i' },
            { name: 'Includes a number', uses: '[0-9]|two|three|four|five|six|seven|eight|nine|ten' , flags: 'i' },
            { name: 'Says it was checked', uses: 'check|review|verif', flags: 'i' },
            { name: 'Claims no clinical experience', lacks: 'clinical experience|worked in the operating|assisted in', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Wrote or Built, and name what you made.',
            'Add a number, such as pages or steps, and say you checked it against sources or had it read.',
          ],
          solution: 'Wrote a two-page student study guide to the laparoscopic gallbladder operation covering position, tray, 14 steps and 3 what-if plans. Checked it against two sources and revised it after a peer read.',
          review: 'The professor looks for a strong opening verb, the words student or study guide, a number, a mention of checking, and no claim of hospital experience.',
          after: 'Honest, specific and short. That line will hold up in any interview.',
        },
      },
      {
        explain: {
          ask: 'In about twenty seconds, explain what you made, how you checked it and what you changed.',
          look: ['sheet', 'checked', 'source', 'changed', 'learned'],
          model: 'I made a procedure sheet for one operation. I checked every fact against a second source and had someone try to follow it. I found some steps out of order and fixed them, and I learned how much a checklist helps.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a clean copy: title, your name, sources, a student label and no real patient details.',
      'Record a ninety-second walk-through, with the most time on the steps.',
      'On a résumé, say student, say what you made, add a number and a check, and never imply hospital hours.',
      'In an interview say what you made, how you checked it and what you changed. Then keep building.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'walk-through', means: 'saying a process aloud from start to finish' },
      { term: 'résumé', means: 'a one-page summary of your education and work' },
      { term: 'study guide', means: 'a page you make to learn and review a subject' },
    ],
    homework: {
      deed: 'Finish your sheet, record a 90-second walk-through and write a résumé line',
      how: "1. Make a clean final copy with a title, your name, the date, the line 'Student study guide, not for clinical use,' your sources and no patient details. Save it as a PDF. 2. Record a ninety-second walk-through on your phone, using the four-part timing. 3. Write one or two résumé lines for the Projects section. Be honest that it is student work. 4. Put the PDF, the recording and the lines in one folder and send the sheet to an instructor or friend for comment. About 40 minutes.",
      link: 'https://www.ast.org/',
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
  {
    ask: 'In a laparoscopic gallbladder case the surgeon says the critical view of safety has been reached. What should you have loaded and ready next?',
    replies: [
      'The skin closure suture',
      'The clip applier',
      'The retrieval bag only',
      'The suction-irrigator only',
    ],
    right: 1,
    why: 'Clips go on the cystic duct and artery right after the critical view. The bag and the closure come later in the case.',
  },
  {
    ask: 'A patient has been prepped with an alcohol-based solution, and the skin still looks wet. Why wait before draping?',
    replies: [
      'Wet skin makes the drapes slide off',
      'The prep stings if covered too soon',
      'Dry skin keeps the prep from spreading onto the drapes',
      'Wet alcohol under drapes can catch fire when cautery or oxygen is near',
    ],
    right: 3,
    why: 'Alcohol is flammable. Letting it dry before draping removes the fuel that a spark from the cautery could ignite.',
  },
  {
    ask: 'A hysteroscopy uses one full 3,000 mL bag and a second 3,000 mL bag with 800 mL left. The circulator has collected 4,600 mL. What is the fluid deficit?',
    replies: ['600 mL', '9,800 mL', '800 mL', '5,200 mL'],
    right: 0,
    why: 'Fluid in = 3,000 + (3,000 − 800) = 5,200 mL. Deficit = 5,200 − 4,600 = 600 mL.',
  },
  {
    ask: 'During a case a clip falls below the edge of the sterile table. What is the right response?',
    replies: [
      'Pick it up and rinse it with sterile water',
      'Quietly put it back on the table',
      'Say it fell, let the circulator retrieve it, and get a replacement',
      'Use it only if it is close to the table',
    ],
    right: 2,
    why: 'Anything below table level is no longer sterile. Say it aloud, let the circulator handle it, and replace it. Sharp items stay in the count.',
  },
  {
    ask: 'The schedule says the patient has a latex allergy. What does that mean for your setup?',
    replies: [
      'Only the surgeon’s gloves must change',
      'Only the anesthesia team needs to know',
      'Nothing, as long as the gloves are powder-free',
      'Every item that touches the patient or the field must be latex-free',
    ],
    right: 3,
    why: 'Gloves, tubing, bags and catheters can all contain latex, so every item that touches the patient or the field must be latex-free.',
  },
  {
    ask: 'The surgeon wants a swab of an abscess sent to the lab to grow bacteria. Which container is correct?',
    replies: [
      'A sterile culture container, never formalin',
      'A formalin container, like routine tissue',
      'A dry sponge in a specimen cup',
      'The suction canister, labeled afterward',
    ],
    right: 0,
    why: 'Formalin would kill the bacteria and ruin the culture. A culture goes into a sterile container and is labeled like any specimen.',
  },
  {
    ask: 'You are wiping blood off an instrument before it goes to sterile processing. What should the sponge be wet with?',
    replies: [
      'Salt water from the irrigation bag',
      'Sterile water',
      'Alcohol hand rub',
      'Nothing; dry wiping is best',
    ],
    right: 1,
    why: 'Saline corrodes and pits stainless steel over time. Sterile water removes soil without that damage.',
  },
  {
    ask: 'You catch a mismatch between a specimen label and its requisition. Which sentence belongs in your near-miss report?',
    replies: [
      'Someone was careless with the labels.',
      'It was probably a rushed morning.',
      'At 7:52 the label read J.P. and the requisition read J.R.; I told the circulator and it was corrected.',
      'The nurse should be retrained.',
    ],
    right: 2,
    why: 'A report states what was seen, when, and what was done, with no blame or guesses. The other sentences judge a person or guess at a cause.',
  },
  {
    ask: 'Your textbook and a hospital patient page disagree about one step on your procedure sheet. What is the best move?',
    replies: [
      'Mark it as varying, and ask your instructor which to follow',
      'Choose whichever is shorter',
      'Remove the step from the sheet',
      'Use the one you read first',
    ],
    right: 0,
    why: 'Two reliable sources may differ because practice varies. Marking it and asking an expert keeps the sheet honest.',
  },
  {
    ask: 'Which résumé line is both honest and strong for a student who built a procedure sheet?',
    replies: [
      'Assisted in surgeries as a surgical technologist',
      'Wrote a two-page student study guide to one operation, checked against two sources',
      'Expert in operating room procedures',
      'Worked in the operating room for a year',
    ],
    right: 1,
    why: 'It names what was made, labels it as student work, and gives a number and a check. The others claim experience the student has not had.',
  },
];
