// CJ 302 — Criminal Investigation & Forensics. Professor Renata Ostrowski, the
// Crime Scene Room (the Agora, Highstrand Commons). Securing and recording a
// scene, collecting and keeping evidence, fingerprints and DNA and other tests,
// and interviews and the case file. Stations: 0 the demonstration table (the
// fingerprint cards), 1 the staged scene (Dale), 2 the evidence bench (Imani).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj302-1',
    title: 'Securing and recording a scene',
    minutes: 13,
    goals: [
      'Put the first officer\'s priorities in order and secure a scene',
      'Record a scene with notes, photographs and a measured sketch',
      'Explain when police may enter and search a scene',
    ],
    steps: [
      {
        say: 'Welcome to the work. I ran scenes for twenty years. A scene is never the same once someone walks through it, so it all starts with how we enter.',
        board: {
          title: 'CJ 302 · Lesson 1: The scene',
          lines: [
            'First officer: safety, aid, secure, record who is there',
            'Perimeter and the scene log',
            'Notes, photographs, sketch',
            'The law of entering and searching',
          ],
        },
      },
      { say: 'The first officer on scene has a job before any detective arrives. Think of it as an order. Safety first, then people, then the scene.' },
      {
        say: 'First, make it safe for yourself and others. Second, give medical aid, since saving a life beats preserving evidence. Third, secure the scene.',
        board: {
          title: 'The first officer, in order',
          lines: [
            '1. Safety: is the threat gone?',
            '2. Medical aid: life comes before evidence',
            '3. Secure: stop people coming in',
            '4. Identify witnesses and hold them apart',
            '5. Brief the detective; write down what you changed',
          ],
        },
      },
      { say: 'Be honest in your notes. If you moved something to reach an injured person, write it down. A clean admission helps a case. A hidden change harms it.' },
      { say: 'Securing means a boundary. Tape marks a perimeter, and you draw it wider than you think. It is easy to shrink one later and hard to un-trample it.' },
      { say: 'Next, a scene log. One officer at the edge writes down everyone who enters, with times in and out. It answers the defense: who was in there?' },
      {
        check: {
          ask: 'An officer arrives and finds a victim who is still breathing. What comes before preserving the scene?',
          replies: [
            'Taking photographs',
            'Calling the media',
            'Medical aid for the victim',
            'Collecting the weapon',
          ],
          right: 2,
          why: 'Saving a life comes before preserving evidence. Whatever the officer changes, such as moving something, goes in the notes.',
        },
      },
      { say: 'A principle sits behind this. Edmond Locard, a French investigator, held that every contact leaves a trace: you take something and leave something.' },
      { say: 'That is why we keep out. Every extra person adds their own traces and may carry away the real ones. It is the reason for the perimeter.' },
      {
        say: 'Now the law. Police need a warrant, consent or an emergency to enter a private place. Mincey v. Arizona (1978): no general murder-scene exception.',
        board: {
          title: 'Entering a scene',
          lines: [
            'Public place: usually open to the police',
            'Private place: warrant, consent, or an emergency',
            'Emergency: to give aid or stop immediate danger',
            'After the emergency: get a warrant to keep searching',
          ],
        },
      },
      {
        check: {
          ask: 'Officers enter a home to help a badly hurt person. After the victim is taken away, may they search every room for days without a warrant?',
          replies: [
            'Yes, a serious crime scene needs no warrant',
            'No: once the emergency is over, they need a warrant, consent or another legal exception',
            'Yes, if the victim was a relative of the owner',
            'Yes, as long as they wear gloves',
          ],
          right: 1,
          why: 'The emergency lets them enter and give aid, not keep searching. Mincey v. Arizona rejected a general murder-scene exception to the warrant rule.',
        },
      },
      {
        say: 'Record the scene three ways. Notes in writing, photographs, and a sketch. Photographs come before anything moves, and always in the same order.',
        board: {
          title: 'Recording the scene',
          lines: [
            'Notes: time, weather, lighting, doors, what you see',
            'Photos: overall, then mid-range, then close-up',
            'Close-ups: once with a scale, once without',
            'Sketch: rough sketch with measurements',
          ],
        },
      },
      { say: 'A scale is just a ruler placed beside the item, on the same plane. It lets anyone measure the object from the photograph later.' },
      {
        say: 'A sketch shows where things are. Measure from fixed points, like two walls, and note a north arrow. Two measurements fix any spot in the room.',
        board: {
          title: 'The sketch',
          lines: [
            'Pick fixed points: two walls, a corner',
            'Measure the object from each, with a tape',
            'Note a north arrow and a legend',
            'A tidy scale drawing is made later',
          ],
        },
      },
      {
        check: {
          ask: 'You are about to photograph a shoe print on a floor. What do you do?',
          replies: [
            'Take overall and mid-range photos, then close-ups with and without a scale',
            'Photograph it once, close up, and pick it up',
            'Skip photos if you plan to collect it',
            'Draw it from memory later',
          ],
          right: 0,
          why: 'Work from wide to close, and photograph before anything moves. A scale beside the print lets anyone measure it from the picture.',
        },
      },
      { say: 'Come to the staged scene. Dale has laid out a room as a first responder would find it. He is ready to walk it with you.' },
      {
        lab: {
          title: 'Walking the staged scene',
          at: 1,
          intro: 'Come over to the staged scene. Dale has laid out a room, with numbered markers. Walk it in the right order and record what you find.',
          steps: [
            {
              do: 'Look from the doorway',
              see: 'A tipped chair, a broken lamp, a spill of papers, a shoe print on the tile, and a cartridge case near the far wall. Numbered markers sit beside each item. Dale stands at the door with a camera.',
            },
            {
              do: 'Decide what to do first',
              ask: 'Dale asks: no one is hurt, the scene is safe. What is your first record?',
              replies: [
                'Pick up the lamp to check for prints',
                'Overall photographs from the doorway, before touching anything',
                'Set the chair upright so it is tidy',
              ],
              right: 1,
              why: 'Photograph the scene as found, wide first. Anything touched before it is recorded cannot be shown as it was.',
            },
            {
              do: 'Place the scale',
              ask: 'You are taking a close-up of the shoe print. Where does the scale go?',
              replies: [
                'Held in the air above it',
                'Next to the print, flat on the same surface',
                'Under the print, hidden',
              ],
              right: 1,
              why: 'The scale sits beside the print on the same plane so the photo can be measured. Take one shot with it and one without.',
            },
            {
              do: 'Spot the problem',
              ask: 'Before any photos, a rookie stands the tipped chair up "to look underneath." What went wrong?',
              replies: [
                'Nothing; he can just tell people',
                'Nothing; the chair was in the way',
                'He changed the scene before it was photographed, which weakens the record',
              ],
              right: 2,
              why: 'The chair\'s position was evidence. Once moved, it cannot be proved to have been where it was, and the defense can say so.',
            },
          ],
          record: 'In your own words: what does a scene log protect, and why?',
          after: 'Good. Slow, in order, and written down. That is how a scene survives a courtroom years later.',
        },
      },
      { say: 'Back at the demonstration table, let me show you how a sketch fixes a point. You will measure from two walls, then work out one more distance.' },
      {
        solve: {
          title: 'Locating a cartridge case',
          prompt: 'A cartridge case lies 6 feet from the west wall and 8 feet from the south wall. The walls meet at a right angle. How far is the case from the southwest corner, in a straight line?',
          answer: 10,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'The two distances and the line to the corner form a right triangle.',
            'Pythagoras: the square root of (6 squared plus 8 squared) = square root of (36 + 64).',
          ],
          solution: 'The straight line is the hypotenuse of a right triangle with sides 6 and 8. 6² + 8² = 36 + 64 = 100, and the square root of 100 is 10 feet.',
          after: 'Ten feet, the classic 6-8-10. Measure from fixed points and anyone can find that spot again.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the first officer keep the scene small and write down everything she changes?',
          look: ['contaminate', 'trace', 'record', 'honest', 'defense', 'evidence'],
          model: 'Every person who enters adds or removes traces, so fewer people means cleaner evidence. Writing down every change keeps the record honest, so the defense cannot claim something was hidden.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: now that the scene is recorded, how we pick up the evidence and keep it trustworthy.' },
    ],
    recap: [
      'The first officer works in order: safety, medical aid, secure the scene, identify witnesses, brief the detective.',
      'A perimeter and a scene log protect the scene, and Locard\'s principle says every contact leaves a trace.',
      'Record the scene with notes, photographs from wide to close with a scale, and a measured sketch.',
      'Police need a warrant, consent or an emergency to enter a private place, and there is no general murder-scene exception.',
    ],
    words: [
      { term: 'perimeter', means: 'the boundary marked to keep people out of a scene' },
      { term: 'scene log', means: 'the written list of everyone who enters and leaves a scene' },
      { term: 'Locard\'s principle', means: 'every contact between two things leaves a trace' },
      { term: 'contamination', means: 'adding or removing material so evidence no longer shows what it did' },
      { term: 'fixed point', means: 'a lasting landmark, such as a wall corner, that measurements are taken from' },
      { term: 'exigent circumstances', means: 'an emergency that lets police act without a warrant' },
    ],
    homework: {
      deed: 'Photograph and sketch one room as a scene',
      how: 'Pick a room in your home. Take overall, mid-range and close-up photos of three items, with a ruler beside one. Draw a rough sketch with a north arrow and measure two items from two fixed points. Write a short notes page with the time and lighting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj302-2',
    title: 'Collecting and keeping physical evidence',
    minutes: 13,
    goals: [
      'Collect and package common kinds of evidence properly',
      'Explain how contamination and cross-transfer are prevented',
      'Keep a chain of custody and say why a gap hurts',
    ],
    steps: [
      {
        say: 'The scene is recorded. Now we pick things up. Careless work does the most harm here: you can ruin evidence in a second and never get it back.',
        board: {
          title: 'CJ 302 · Lesson 2: Evidence',
          lines: [
            'What counts as physical evidence',
            'Collect, package, label',
            'Keeping it clean',
            'Chain of custody',
          ],
        },
      },
      { say: 'Physical evidence is anything that can link a person, a place and an event: blood, hair, fibers, tool marks, prints, a weapon, a phone.' },
      { say: 'The order matters. Collect the most fragile first, the things that fade or blow away, like loose fibers or wet stains. Sturdy items can wait.' },
      {
        say: 'Packaging depends on what the item is. The goal is to keep it as found and stop it from changing or spreading to anything else.',
        board: {
          title: 'Packaging by type',
          lines: [
            'Damp or biological items: air-dry, then paper (not plastic)',
            'Hair, fibers: folded paper, then sealed',
            'Firearms: made safe, boxed, never cleaned',
            'Sharp items: rigid box that cannot puncture',
            'Fire debris: airtight metal can or nylon bag',
          ],
        },
      },
      { say: 'Why paper, not plastic, for damp items? Plastic traps moisture, and moisture grows mold and breaks down DNA. Paper lets the item breathe.' },
      { say: 'Package each item separately so nothing rubs off onto another. That is cross-contamination. Then seal it and sign across the seal.' },
      {
        say: 'Each package carries a label, so anyone can know what is inside, where it came from and who took it.',
        board: {
          title: 'The label',
          lines: [
            'Case number and item number',
            'Description and where it was found',
            'Date and time collected',
            'Collector\'s name and initials across the seal',
          ],
        },
      },
      {
        check: {
          ask: 'A damp shirt with a stain is found at a scene. How should it be packaged?',
          replies: [
            'Sealed wet in a plastic bag',
            'Air-dried, then placed in a paper bag, sealed and labeled',
            'Rinsed to protect the stain',
            'Folded into the same bag as a hair sample',
          ],
          right: 1,
          why: 'Damp items dry first and go into paper, since plastic traps moisture, which spoils biological evidence. Each item gets its own package.',
        },
      },
      { say: 'Keep it clean. Wear gloves, and change them between items. Do not talk, sneeze or cough over evidence, because DNA travels on the smallest droplets.' },
      { say: 'Also collect a reference sample. To compare a stain to a suspect you need a known sample, such as a victim\'s swab or the residents\' fingerprints.' },
      {
        check: {
          ask: 'An evidence tech sneezes while holding a bagged swab open, then continues. What is the main risk?',
          replies: [
            'None: swabs are sturdy',
            'Her DNA may contaminate the sample',
            'The swab will dry out too slowly',
            'The label will fade',
          ],
          right: 1,
          why: 'DNA travels on the smallest droplets. Her DNA could mix with the sample and mislead the lab, which is why collectors wear masks and keep samples closed.',
        },
      },
      {
        say: 'Digital evidence follows the same ideas: record, protect, do not change. Phones can be wiped remotely or altered by switching them on.',
        board: {
          title: 'Digital devices',
          lines: [
            'Photograph it as found, screen and all',
            'Cut it off from the network (airplane mode or a shielded bag)',
            'Do not browse it; call a digital examiner',
            'Log it like any other item',
          ],
        },
      },
      {
        say: 'The chain of custody is the record of who held the evidence, when and why, from the scene to the courtroom. Every handoff is signed.',
        board: {
          title: 'Chain of custody',
          lines: [
            'Each person who holds it signs, with date and time',
            'It is stored locked, with access logged',
            'Purpose recorded: to lab, to court, to storage',
            'A gap lets the defense say it could have changed',
          ],
        },
      },
      { say: 'A court needs the item to be what the prosecutor says it is. Chain of custody shows that. A small gap may not ruin it, but it invites attack.' },
      {
        lab: {
          title: 'Bagging and logging at the evidence bench',
          at: 2,
          intro: 'Come to the evidence bench. Imani has items waiting, with bags, seals and the log. Package each correctly, and keep the chain.',
          steps: [
            {
              do: 'Look at the bench',
              see: 'Paper bags and plastic bags, rigid boxes, evidence tape, a signed log sheet, and a tray holding a damp scarf, a knife, a hair sample and a fired cartridge case.',
            },
            {
              do: 'Package the damp scarf',
              ask: 'The scarf is damp and has a stain. Which package, and what first?',
              replies: [
                'Plastic bag, sealed right away',
                'Paper bag after air-drying',
                'Rinse it first, then a plastic bag',
              ],
              right: 1,
              why: 'Damp items air-dry, then go in paper. Plastic would trap moisture and let mold and decay damage the DNA.',
            },
            {
              do: 'Package the knife',
              ask: 'The knife has a sharp point. How is it packaged?',
              replies: [
                'In a paper bag, since it is dry',
                'Loose in a pocket',
                'Secured in a rigid box that cannot be punctured',
              ],
              right: 2,
              why: 'A sharp item can cut through a bag, hurt someone and lose the evidence. A rigid box protects both people and the item.',
            },
            {
              do: 'Sign the log',
              ask: 'Imani asks what the officer\'s log entry must contain.',
              replies: [
                'The officer\'s opinion about who did it',
                'Only a date',
                'Item description, who, date and time, and where it is going',
              ],
              right: 2,
              why: 'The log records each handoff: what, who, when and why. It holds facts, never opinions, and the officer signs it.',
            },
            {
              do: 'Think about a gap',
              ask: 'An officer took a bag home overnight and never logged it. What does the defense say?',
              replies: [
                'Nothing; a bag is a bag',
                'That the evidence could have been tampered with or contaminated',
                'That the prosecutor must drop the case',
              ],
              right: 1,
              why: 'A gap in the chain lets the defense argue the item might have changed. A judge may still allow it, but it weakens the evidence.',
            },
          ],
          record: 'In your own words: why is the paperwork as important as the evidence itself?',
          after: 'Imani would say the same. A perfect sample with a broken log can be worth less than a plain one with a clean chain.',
        },
      },
      {
        note: {
          prompt: 'Describe, in order, how you would collect and package one item from your own kitchen as evidence.',
          example: 'Photograph it where it is, put on gloves, dry it if wet, use a separate bag, seal it, label it, sign the log.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what the lab does with all of that evidence, and what the tests can and cannot tell us.' },
    ],
    recap: [
      'Collect the most fragile evidence first, package each item separately and seal, label and sign it.',
      'Damp biological items are air-dried and packed in paper, not plastic. Sharp items go in a rigid box.',
      'Gloves, clean tools and care about talking over evidence prevent contamination. Collect reference samples too.',
      'The chain of custody records every handoff. A gap lets the defense argue the evidence could have changed.',
    ],
    words: [
      { term: 'physical evidence', means: 'objects or traces that can link a person, place and event' },
      { term: 'chain of custody', means: 'the record of who held evidence, when and why' },
      { term: 'cross-contamination', means: 'material passing between items or people so evidence is mixed up' },
      { term: 'reference sample', means: 'a known sample used for comparison with evidence' },
      { term: 'seal', means: 'tape or closure over a package, signed so tampering shows' },
      { term: 'authentication', means: 'showing evidence is what it is claimed to be' },
    ],
    homework: {
      deed: 'Write a chain-of-custody log for an item you pass along',
      how: 'Pick an everyday item, like a borrowed book. Make a small log with columns for item, who, date and time, and purpose. Hand it through two people, each signing in and out. Then write two sentences on what would have been lost without the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj302-3',
    title: 'Fingerprints, DNA and other forensic tests',
    minutes: 14,
    goals: [
      'Classify the three basic fingerprint patterns',
      'Explain how DNA profiles and databases are used',
      'Say what each forensic test can and cannot show',
    ],
    steps: [
      {
        say: 'Now the lab. Television makes forensic tests look like magic. Real ones are careful, slow and limited. Learn what they show, and what they do not.',
        board: {
          title: 'CJ 302 · Lesson 3: Forensic tests',
          lines: [
            'Fingerprints: patterns and comparison',
            'DNA: profiles and databases',
            'Other tests, and their limits',
            'What a test cannot tell you',
          ],
        },
      },
      {
        say: 'Fingerprints first. Ridges on your fingertips form patterns that stay the same through life. Every print falls into one of three broad patterns.',
        board: {
          title: 'Three patterns',
          lines: [
            'Loop: ridges enter and exit the same side (most common)',
            'Whorl: ridges circle around a center',
            'Arch: ridges rise and fall like a hill (the rarest)',
            'Loops are roughly 60 to 65 percent of prints',
          ],
        },
      },
      { say: 'The pattern only narrows things. Comparison rests on small details in the ridges, such as where one ends or splits. Examiners compare those points.' },
      { say: 'Prints left at scenes are latent, meaning hidden. We develop them with powder, superglue fumes or chemicals. They are usually partial and smudged.' },
      {
        say: 'Examiners follow a method called ACE-V. A computer system can suggest candidates, but a trained person decides.',
        board: {
          title: 'ACE-V',
          lines: [
            'Analysis: is the print good enough to use?',
            'Comparison: side by side with a known print',
            'Evaluation: identification, exclusion or inconclusive',
            'Verification: a second examiner checks',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting the fingerprint cards',
          at: 0,
          intro: 'Come over to the demonstration table. Here are the fingerprint cards. Sort three of them by pattern, then tell me what to do with a doubtful one.',
          steps: [
            {
              do: 'Look at the cards',
              see: 'Cards with inked prints and a loupe. A loop has ridges entering and leaving the same side, with one triangular spot called a delta. A whorl circles and usually has two deltas. An arch has none.',
            },
            {
              do: 'Sort the first card',
              ask: 'Card 1: ridges flow in one side, curve back and leave the same side. One delta. Which pattern?',
              replies: ['Whorl', 'Loop', 'Arch'],
              right: 1,
              why: 'Ridges that turn back toward the side they entered, with one delta, are a loop. It is the most common of the three.',
            },
            {
              do: 'Sort the second card',
              ask: 'Card 2: ridges form circles around the center, and there are two deltas. Which pattern?',
              replies: ['Arch', 'Loop', 'Whorl'],
              right: 2,
              why: 'Circular ridges with two deltas make a whorl. Roughly a third of prints are whorls.',
            },
            {
              do: 'Sort the third card',
              ask: 'Card 3: ridges enter one side, rise in a gentle hill and leave the other side. No delta. Which pattern?',
              replies: ['Arch', 'Whorl', 'Loop'],
              right: 0,
              why: 'A ridge that crosses from one side to the other with no delta is an arch, the rarest basic pattern.',
            },
            {
              do: 'Handle a doubtful print',
              ask: 'An examiner finds a "match" on a smudged partial latent print. What should happen next?',
              replies: [
                'Report it as certain at once',
                'A second examiner independently verifies it',
                'Discard the known print',
              ],
              right: 1,
              why: 'Verification by a second examiner is part of ACE-V. Even careful examiners can err, which is why the method has a check.',
            },
          ],
          record: 'In your own words: why is the pattern alone not enough to identify someone?',
          after: 'Right. The pattern is only the sorting step. Identification comes from the fine details, and from the checks.',
        },
      },
      { say: 'Errors do happen. In 2004 the FBI wrongly matched a print from the Madrid train bombing to an American lawyer, Brandon Mayfield. It was corrected.' },
      { say: 'A 2009 National Academy of Sciences report said many pattern-matching methods needed stronger scientific testing. The field has worked on that since.' },
      {
        check: {
          ask: 'A computer search returns ten possible matches to a latent print. What is the right next step?',
          replies: [
            'Arrest the top-ranked person',
            'A trained examiner compares the candidates and decides, with verification',
            'Choose whoever lives nearest',
            'Treat the list as proof',
          ],
          right: 1,
          why: 'The computer produces candidates. A trained examiner makes the comparison, and a second examiner verifies. A list is a lead, not proof.',
        },
      },
      {
        say: 'DNA is different. Your DNA has stretches that repeat, and the number of repeats varies between people. A profile records that count at many places.',
        board: {
          title: 'DNA profiles',
          lines: [
            'STR: short tandem repeats, counted at many places',
            'Since 2017: 20 core places in the FBI\'s system, CODIS',
            'CODIS: databases of known and crime-scene profiles',
            'A full profile is very rare to match by chance',
          ],
        },
      },
      { say: 'DNA was first used in a crime case in England in the 1980s. It cleared an innocent man who had confessed. It has freed many others since.' },
      { say: 'But DNA has limits. It shows whose DNA is there. It cannot say when it was left, how, or why. A person can leave DNA by touching a door a day earlier.' },
      {
        say: 'Mixtures make it harder: a sample from several people. And a tiny amount may come from innocent transfer, like a handshake, then a doorknob.',
        board: {
          title: 'What DNA can and cannot say',
          lines: [
            'Can: show whose DNA is in a sample',
            'Can: clear an innocent person',
            'Cannot: say when it was left',
            'Cannot: say how it got there, or why',
          ],
        },
      },
      {
        say: 'Other tests exist. A quick field test for drugs or blood is presumptive: it suggests. A lab test is confirmatory. Always ask which one you have.',
        board: {
          title: 'Presumptive vs confirmatory',
          lines: [
            'Presumptive: quick, may be wrong, says "maybe"',
            'Confirmatory: lab, says "yes" or "no"',
            'A presumptive result alone is not proof in court',
          ],
        },
      },
      {
        check: {
          ask: 'DNA matching the suspect is found on a doorknob in the victim\'s home. What can you fairly conclude?',
          replies: [
            'The suspect committed the crime',
            'The suspect was there at the time of the crime',
            'The suspect\'s DNA is on the doorknob; how and when need other evidence',
            'The match is meaningless',
          ],
          right: 2,
          why: 'DNA shows whose it is, not when or how it got there. The suspect may have touched the door on another day. The rest takes other evidence.',
        },
      },
      {
        solve: {
          title: 'A match from a database search',
          prompt: 'A profile is expected to match any one unrelated person by chance about 1 time in 10 million. A database holds 5 million profiles. How many chance matches would you expect from a search of the whole database?',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'Expected matches = number searched × chance per person.',
            '5,000,000 × (1 ÷ 10,000,000) = ?',
          ],
          solution: 'Expected chance matches = 5,000,000 × 1/10,000,000 = 0.5. A partial profile can match by chance in a large database, which is why examiners want a full profile and other evidence.',
          after: 'Half a match, by luck alone, from a database search. Statistics matter as much as chemistry here.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what can a DNA match show, and what can it not show?',
          look: ['whose', 'when', 'how', 'cannot', 'source', 'transfer'],
          model: 'A DNA match shows whose DNA is in the sample. It cannot tell when it was left, how it got there or why, because DNA can be transferred or left on a different day. Other evidence is needed for those questions.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the other great source of evidence is people. Interviews, interrogation, and putting the whole case together.' },
    ],
    recap: [
      'Fingerprints fall into three patterns: loops, whorls and arches. Identification rests on fine ridge details and ACE-V, with verification.',
      'A computer search only produces candidates. A trained examiner decides, and errors, such as the Mayfield case, have happened.',
      'DNA profiles count short repeats at many places and are kept in CODIS. A match shows whose DNA, not when, how or why.',
      'A presumptive test only suggests. A lab test confirms. Evidence shows what it shows, and no more.',
    ],
    words: [
      { term: 'latent print', means: 'a fingerprint left at a scene that is not visible until developed' },
      { term: 'ACE-V', means: 'analysis, comparison, evaluation and verification, the examiner\'s method' },
      { term: 'STR', means: 'short tandem repeat, a DNA stretch whose repeat count differs between people' },
      { term: 'CODIS', means: 'the FBI\'s system of DNA databases' },
      { term: 'presumptive test', means: 'a quick test that suggests, but does not confirm, a substance' },
      { term: 'confirmatory test', means: 'a lab test that identifies a substance with confidence' },
    ],
    homework: {
      deed: 'Take your own fingerprints and sort the patterns',
      how: 'Press each fingertip on an ink pad or soft pencil smudge, then on tape and onto white paper. With a magnifying glass, label each finger as loop, whorl or arch. Tally your ten fingers, and compare the pattern counts to the usual spread.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj302-4',
    title: 'Interviews, interrogation and the case file',
    minutes: 14,
    goals: [
      'Tell an interview from an interrogation and know when Miranda applies',
      'Plan a lawful interview that gathers an accurate account',
      'List what a case file contains and why it must be complete and fair',
    ],
    steps: [
      {
        say: 'Evidence is not only things. It is also what people tell us. Much of an investigation is talk, and the way you ask can change what you hear.',
        board: {
          title: 'CJ 302 · Lesson 4: Interviews and the file',
          lines: [
            'Interview or interrogation',
            'Miranda and voluntary statements',
            'Asking well: open questions, memory',
            'The case file',
          ],
        },
      },
      {
        say: 'Two things get called questioning. An interview gathers information, usually from a witness or victim. An interrogation questions a suspect.',
        board: {
          title: 'Interview vs interrogation',
          lines: [
            'Interview: gather information (witnesses, victims)',
            'Interrogation: question a suspect, often to test the story',
            'Both must be lawful and fair',
            'Goal of both: the truth, not a confession',
          ],
        },
      },
      { say: 'The goal is the truth, not a confession. A confession that is false wrecks a case and, worse, can put the wrong person in prison.' },
      { say: 'The law has two main rules. A statement must be voluntary. And a person in custody, being interrogated, must first get the Miranda warnings.' },
      {
        say: 'The Miranda warnings come from the Supreme Court in 1966. Both conditions must be true: custody and interrogation.',
        board: {
          title: 'Miranda v. Arizona (1966)',
          lines: [
            'You have the right to remain silent',
            'Anything you say can be used against you in court',
            'You have the right to a lawyer, before and during questions',
            'If you cannot afford one, one will be appointed',
          ],
        },
      },
      {
        check: {
          ask: 'An officer stops a man on a sidewalk, tells him he is free to go, and asks a few questions. Is Miranda required?',
          replies: [
            'Yes, any police question requires it',
            'No, because he is not in custody',
            'Yes, but only for felonies',
            'No, because questions outdoors are never allowed',
          ],
          right: 1,
          why: 'Miranda applies to custodial interrogation. A person free to leave is not in custody, so the warnings are not required, though a voluntary rule still applies.',
        },
      },
      { say: 'A statement can also be thrown out if it was not voluntary: threats, promises or exhaustion overcame his will. Courts look at the whole situation.' },
      { say: 'In the U.S., courts have allowed police some deception. But it raises the risk of false confessions, and some states limit it for juveniles.' },
      { say: 'In 1989, five teenagers confessed to a Central Park attack after long questioning. Convictions were vacated in 2002 when DNA matched another man.' },
      { say: 'Many states now require recording serious custodial interrogations, so a judge and jury can see what happened. Check your state\'s rule.' },
      {
        say: 'Now witnesses. Memory is not a video. It is rebuilt each time and can be bent by a leading question or a suggestion, even without bad intent.',
        board: {
          title: 'Asking well',
          lines: [
            'Open questions first: "Tell me what you saw"',
            'Let the witness talk without interruption',
            'Then follow up on what was said',
            'Avoid leading questions that contain the answer',
          ],
        },
      },
      { say: 'In the cognitive interview, the witness pictures the scene again, reports everything even if it seems small, and recalls it in a different order.' },
      { say: 'The British PEACE model: plan, engage and explain, account, closure, evaluate. It gathers information rather than pressing for a confession.' },
      { say: 'Lineups matter too. Best practice: a blind administrator who does not know the suspect, fair fillers, and the witness\'s confidence recorded at once.' },
      {
        lab: {
          title: 'Interviewing the witness',
          at: 1,
          intro: 'Come over to the staged scene. Dale will play a witness who saw something from his window. You choose how to ask.',
          steps: [
            {
              do: 'Sit down with the witness',
              see: 'Dale sits calm and a little tense. He lives across the street and says he saw a person leave the building around 9 p.m. He has not yet said anything else.',
            },
            {
              do: 'Choose the opening',
              ask: 'Which opening question is best?',
              replies: [
                'Tell me everything you saw that evening, in your own words.',
                'Didn\'t you see a tall man in a red coat?',
                'You saw him leave at nine, right?',
              ],
              right: 0,
              why: 'An open question lets the witness give his own account. The other two lead him toward an answer and can distort his memory.',
            },
            {
              do: 'Spot the leading question',
              ask: 'Which of these is a leading question?',
              replies: [
                'What did you hear next?',
                'Was the man\'s coat red?',
                'Can you describe the person?',
              ],
              right: 1,
              why: 'A question that supplies a detail, here the color, suggests the answer. Ask "What was he wearing?" instead.',
            },
            {
              do: 'Test a custody question',
              ask: 'Later, Dale is a suspect, held in a room and told he cannot leave. Before questioning him, what must police do?',
              replies: [
                'Nothing; he is a witness',
                'Read the Miranda warnings',
                'Wait until he asks for a lawyer',
              ],
              right: 1,
              why: 'A person held and questioned is in custodial interrogation. Police must give the warnings before they begin.',
            },
          ],
          record: 'In your own words: why is it better to ask an open question first?',
          after: 'Exactly. The best detectives talk the least. A witness who tells it in his own words gives you something you can trust.',
        },
      },
      {
        code: {
          title: 'Write your opening to a witness',
          kind: 'write',
          prompt: 'You are interviewing a neighbor who saw a car speed away. Write your opening, 40 to 90 words: introduce yourself, explain the reason, and ask one open question. Do not suggest an answer.',
          starter: '',
          tests: [
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Introduces you: "I\'m" or "my name"', uses: 'i[\'’]m|i am|my name', flags: 'i' },
            { name: 'Explains the reason for the interview', uses: 'because|reason|trying to|helping|help us', flags: 'i' },
            { name: 'Asks an open question: tell me, describe or walk me through', uses: 'tell me|describe|walk me through|in your own words', flags: 'i' },
            { name: 'No leading phrases like "didn\'t you" or "wasn\'t it"', lacks: 'didn[\'’]t you|wasn[\'’]t it|wasn[\'’]t he|isn[\'’]t it true|right\\?', flags: 'i' },
          ],
          hints: [
            'Say who you are and why you are there, in a friendly way.',
            'End with "Tell me what you saw" or "Walk me through it" and stop.',
          ],
          solution: 'Hello, I\'m Detective Reyes with the city police. Thank you for talking with me. I\'m trying to understand what happened on your street last night, and you may have seen something that helps. Take your time, and tell me what you saw, in your own words, from the beginning.',
          review: 'The professor looks for an introduction, a clear reason, one open question and no suggestion of what the witness saw.',
          after: 'Warm, plain and open. That opening gets you a witness\'s own memory, not yours.',
        },
      },
      {
        say: 'Last, the case file. Everything ends up there, and it must be complete. A missing piece can sink a case, and the defense can see much of it.',
        board: {
          title: 'The case file',
          lines: [
            'Reports and notes, in order',
            'Scene log, photos, sketch',
            'Evidence log and chain of custody',
            'Lab reports; interview recordings and statements',
            'Warrants and returns',
          ],
        },
      },
      { say: 'It must also be fair. Under Brady v. Maryland (1963) the prosecution must disclose evidence that helps the accused. Keep it, even if it hurts.' },
      { say: 'This is the lesson of the whole class. A hunch is a place to start. The evidence, gathered carefully and recorded honestly, is what decides.' },
      {
        check: {
          ask: 'A detective finds a witness whose account points to a different suspect. The detective\'s theory is strong. What should he do?',
          replies: [
            'Leave it out of the file, since it confuses things',
            'Record it fully and include it in the file, and follow it up',
            'Tell the witness he was mistaken',
            'Keep it for himself until trial',
          ],
          right: 1,
          why: 'Evidence that points elsewhere must be recorded and followed, and favorable evidence must be disclosed under Brady. Following the facts is the job.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a hunch and evidence, and why does the file need both kinds of fact?',
          example: 'A hunch is a place to start. Evidence is what a court can check.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class: secure the scene, collect with care, know what tests mean, ask well. The evidence decides, not a hunch.' },
    ],
    recap: [
      'An interview gathers information from witnesses. An interrogation questions a suspect. Both must be lawful, and the goal is truth, not a confession.',
      'Miranda warnings are needed for custodial interrogation. A statement must also be voluntary.',
      'Open questions, the cognitive interview and fair lineups produce better accounts than leading questions.',
      'The case file must be complete and fair, including evidence that helps the accused, which must be disclosed under Brady.',
    ],
    words: [
      { term: 'custodial interrogation', means: 'questioning of a suspect who is not free to leave' },
      { term: 'Miranda warnings', means: 'the rights police must read before custodial interrogation' },
      { term: 'voluntary statement', means: 'one given freely and not forced by threats or promises' },
      { term: 'leading question', means: 'a question that suggests its own answer' },
      { term: 'cognitive interview', means: 'a method that helps a witness recall more accurately' },
      { term: 'Brady material', means: 'evidence favorable to the accused that the prosecution must disclose' },
    ],
    homework: {
      deed: 'Interview a friend about an event, with open questions only',
      how: 'Ask a friend to describe a recent event, such as a meal or a game. Start with "tell me about it," and do not interrupt. Record only their words. Then write which of your questions were open, and whether you caught yourself leading.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cj302-5',
    title: 'Sketching and measuring a scene accurately',
    minutes: 13,
    goals: [
      'Fix an object\'s position by measuring from two fixed points',
      'Turn field measurements into a sketch drawn to scale',
      'Photograph an item so it can be measured later',
    ],
    steps: [
      {
        say: 'In the first unit you learned that a sketch fixes where things are. Now we practice until your numbers are ones a stranger could use years from now.',
        board: {
          title: 'CJ 302 · Lesson 5: Sketch and measure',
          lines: [
            'Fixed points and two ways to measure from them',
            'Writing a measurement so nobody has to guess',
            'Scale drawings',
            'Photos that can be measured',
          ],
        },
      },
      { say: 'Start with the beginner trap. Measure from things that will not move: a wall corner, a door frame, a utility pole. Never from furniture.' },
      {
        say: 'Two common methods. With coordinates you measure from two walls that meet. With triangulation you measure from two fixed points.',
        board: {
          title: 'Two ways to fix a point',
          lines: [
            'Coordinates: distance from wall A and from wall B',
            'Triangulation: distance from fixed point 1 and point 2',
            'Either way: two numbers fix one spot',
            'Add a third measurement as a check',
          ],
        },
      },
      { say: 'Coordinates suit a room. Triangulation suits an open field, where there are no walls. A fence post and a tree can be your two fixed points.' },
      { say: 'Always measure to a defined spot on the object, like the center of a cartridge case or the toe of a shoe print. "Near the chair" is not a measurement.' },
      {
        check: {
          ask: 'Which of these is the best fixed point for measuring a scene in a living room?',
          replies: [
            'The coffee table',
            'The corner where two walls meet',
            'The victim\'s phone',
            'The center of the rug',
          ],
          right: 1,
          why: 'A wall corner will not move. Furniture, phones and rugs can all be shifted, so measurements from them cannot be repeated later.',
        },
      },
      {
        say: 'A good note says what, from where, to where, and in what units. Look at how much a few extra words add.',
        board: {
          title: 'Writing a measurement',
          lines: [
            'Weak: "Shell near the chair"',
            'Strong: "Item 4, cartridge case"',
            '"7 ft 4 in from west wall, 5 ft from south wall"',
            '"measured to the center of the case"',
            'Initials, time, and who held the tape',
          ],
        },
      },
      { say: 'Tape habits matter. Keep it taut and level, since a sagging tape reads long. If you cannot, say so and measure again from the other end.' },
      {
        say: 'Then you draw. The field sketch is not to scale but its numbers are true. Later someone draws a clean scale version from your numbers.',
        board: {
          title: 'Drawing to scale',
          lines: [
            'Pick a scale: 1 inch on paper = 4 feet in the room',
            'Paper length = real length ÷ 4',
            'Write the scale on the drawing',
            'Add a north arrow, a legend and a date',
          ],
        },
      },
      { say: 'A scale of one inch to four feet is written 1 in = 4 ft. A wall that is 12 feet long becomes 3 inches. Choose the scale so the room fills the page.' },
      {
        check: {
          ask: 'A room is 20 feet long. You draw it at 1 inch = 5 feet. How long is the wall on your paper?',
          replies: [
            '2 inches',
            '4 inches',
            '5 inches',
            '100 inches',
          ],
          right: 1,
          why: 'Divide the real length by the feet each inch stands for: 20 ÷ 5 = 4 inches. Multiplying instead gives 100, which is the usual slip.',
        },
      },
      {
        say: 'Photographs can be measured too, if you do them right. Hold the camera directly above the item, parallel to it, with the scale on the same flat plane.',
        board: {
          title: 'Photos that can be measured',
          lines: [
            'Camera straight over the item, lens parallel to it',
            'Scale beside the item, flat on the same surface',
            'A tripod beats a hand-held shot',
            'One frame with the scale, one without',
          ],
        },
      },
      { say: 'Tilt the camera and the item looks longer at one end. The scale is then wrong for the far side, and the picture cannot be trusted for size.' },
      { say: 'Let us practice at the staged scene. Dale left a tape, a clipboard and a few numbered markers. Work through it the way you would on the job.' },
      {
        lab: {
          title: 'Measuring the staged scene',
          at: 1,
          intro: 'Come over to the staged scene. Dale has a shoe print and a cartridge case marked. Fix them on paper so anyone could find them again.',
          steps: [
            {
              do: 'Choose your fixed points',
              ask: 'Which pair of fixed points is the best choice here?',
              replies: [
                'The tipped chair and the lamp',
                'The southwest wall corner and the door frame',
                'The numbered markers',
              ],
              right: 1,
              why: 'A wall corner and a door frame are built into the room. The chair, the lamp and the markers all sit where the scene put them and could move.',
            },
            {
              do: 'Measure the shoe print',
              see: 'You pull the tape from the west wall: 7 feet 4 inches to the toe of the print. From the south wall it is 5 feet. Dale writes both down and you both initial.',
            },
            {
              do: 'Handle the sagging tape',
              ask: 'The tape sags in the middle on a long reach across the room. What do you do?',
              replies: [
                'Read it anyway and round down',
                'Pull it taut and level, or measure from the other end and compare',
                'Skip that measurement',
              ],
              right: 1,
              why: 'A sag adds length. Pull it level, or measure again from the other direction. If the two readings differ, write both and say why.',
            },
            {
              do: 'Write the note',
              ask: 'Which note will still make sense to a stranger in five years?',
              replies: [
                'Print by the door',
                'Shoe print, 7 ft 4 in from west wall and 5 ft from south wall, to the toe',
                'Print about 7 feet over',
              ],
              right: 1,
              why: 'It names the object, both distances, both walls and the spot measured to. The others leave room for a defense lawyer to say nobody can tell.',
            },
          ],
          record: 'In your own words: why do you check a measurement a second way?',
          after: 'Good. Two numbers fix the spot, and a third catches a slip before it reaches the courtroom.',
        },
      },
      { say: 'Now one on paper. Imagine the sketch is drawn and you need to read a distance off it. This is what a technician does when making the final drawing.' },
      {
        solve: {
          title: 'Reading the scale',
          prompt: 'On a scale drawing at 1 inch = 4 feet, the cartridge case is 2.5 inches from the south wall and the shoe print is 1.5 inches from it. In feet, how far apart are the case and the print if they lie along one straight line, on the same side of the wall?',
          answer: 4,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'Both are measured from the south wall, in the same direction. Subtract to find the gap on paper.',
            'The gap on paper is 2.5 − 1.5 = 1 inch. Each inch stands for 4 feet.',
          ],
          solution: 'On paper the gap is 2.5 − 1.5 = 1 inch. At 1 inch = 4 feet that is 1 × 4 = 4 feet.',
          after: 'Four feet. Subtract on paper, then convert. Always convert last.',
        },
      },
      {
        say: 'Three habits catch most of the mistakes I have seen. Check twice, label your units, and never fix a sketch with a pen without noting the change.',
        board: {
          title: 'Common sketch mistakes',
          lines: [
            'Measuring from something that can move',
            'Mixing feet and inches, or meters and feet',
            'Forgetting the north arrow or the scale',
            'Erasing a number instead of crossing it out and initialing',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do investigators measure from fixed points and add a check measurement?',
          look: ['fixed', 'move', 'repeat', 'check', 'mistake', 'stranger'],
          model: 'Fixed points do not move, so anyone can repeat the measurement later. A second measurement catches slips and shows the numbers can be trusted when a lawyer questions them.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, we put the same care into packaging and custody, with harder cases where the rules pull against each other.' },
    ],
    recap: [
      'Measure from fixed points that cannot move, using two numbers to fix a spot and a third as a check.',
      'A good measurement names the object, the points, the distances, the units and the spot measured to.',
      'To draw to scale, divide each real length by the feet one inch stands for, and add a north arrow, a scale and a date.',
      'Photos for measurement need the camera parallel to the item and a scale on the same plane.',
    ],
    words: [
      { term: 'triangulation', means: 'fixing a point by measuring its distance from two fixed points' },
      { term: 'rectangular coordinates', means: 'fixing a point by its distances from two walls that meet' },
      { term: 'rough sketch', means: 'the field drawing: true measurements, not drawn to scale' },
      { term: 'scale', means: 'the rule linking a length on paper to a real length, such as 1 in = 4 ft' },
      { term: 'north arrow', means: 'a mark on a drawing showing which way north lies' },
      { term: 'legend', means: 'the key on a drawing that says what each symbol or number means' },
    ],
    homework: {
      deed: 'Measure a room from fixed points and draw it to scale',
      how: '1. Pick a room at home and two fixed points, such as two wall corners.\n2. Measure three objects from those points with a tape or ruler. Write each as object, distances, units, spot measured to.\n3. Check one object a second way.\n4. Draw the room to scale on paper (say 1 in = 2 ft) with a north arrow, a legend and the date.\nKeep the sketch and the note page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cj302-6',
    title: 'Evidence handling under pressure',
    minutes: 13,
    goals: [
      'Handle mixed and awkward items without cross-contaminating them',
      'Audit a chain of custody log and find its gaps',
      'Explain what to do when a rule cannot be followed exactly',
    ],
    steps: [
      {
        say: 'You know how to package an item. Real scenes are messier. Items are wet, the hallway is crowded, and the rules you learned pull against each other.',
        board: {
          title: 'CJ 302 · Lesson 6: Under pressure',
          lines: [
            'Mixed items and the order of collection',
            'Rain, heat and other threats',
            'Reading a custody log for gaps',
            'When you must depart from the rule',
          ],
        },
      },
      { say: 'Case one: a room holds a wet towel, a loose hair on the floor, a fired cartridge case and a glass with a smudge. Which do you pick up first?' },
      {
        say: 'Think about what fades or blows away. The hair and damp towel are fragile. The cartridge case and glass are sturdy and already photographed.',
        board: {
          title: 'What goes first',
          lines: [
            'First: fragile and perishable (hair, fibers, wet stains)',
            'Next: items that could be moved or lost',
            'Last: heavy, sturdy things (the glass, the case)',
            'Photograph and sketch every item before lifting it',
          ],
        },
      },
      { say: 'Wear fresh gloves for each item. A glove that touched the towel should never touch the hair. That keeps one item from rubbing off on another.' },
      {
        check: {
          ask: 'You collected a wet towel, and your gloves are now damp. What is the right next step before the hair sample?',
          replies: [
            'Wipe the gloves on your pants',
            'Change to fresh gloves',
            'Put the hair in the same bag as the towel',
            'Skip the hair; it is too small',
          ],
          right: 1,
          why: 'Fresh gloves for each item stop traces moving from one to the next. A small hair can matter a great deal.',
        },
      },
      { say: 'Outdoors the threats are weather and time. Rain washes stains. Heat spoils biological samples. Sun breaks down DNA. Cover the item and move fast.' },
      {
        say: 'In rain, shelter the item with a tent or tarp, photograph it, and collect it early. Keep biological items cool and dry until they reach the lab.',
        board: {
          title: 'Weather and time',
          lines: [
            'Rain: shelter it, record it, collect it early',
            'Heat and sun: keep biological items cool and out of the sun',
            'Never leave samples in a hot patrol car',
            'Note the weather and the hour in your report',
          ],
        },
      },
      {
        check: {
          ask: 'Swabs of dried blood are collected on a hot afternoon. Where should they go until they reach the lab?',
          replies: [
            'The dashboard of the patrol car',
            'A cool, dry place, such as a paper bag in a secured room',
            'A sealed plastic bag in the trunk',
            'A damp towel',
          ],
          right: 1,
          why: 'Heat and moisture break down DNA. Dry, cool storage in a paper package protects it until the lab can work on it.',
        },
      },
      { say: 'Now the paperwork. A chain of custody log is a table. Each row says who had the item, when they got it, when they gave it up and why.' },
      {
        say: 'When you audit a log, read it like a detective. Each handoff must match the one before: the person giving up the item must be the one who held it.',
        board: {
          title: 'Auditing a custody log',
          lines: [
            'Does each row start where the last one ended?',
            'Are there times and dates for every handoff?',
            'Is the reason for each handoff stated?',
            'Does every person sign, with a printed name?',
            'Is the item described the same way each time?',
          ],
        },
      },
      { say: 'Let us audit one. Imani has a log on the bench with three items. One of them has a hole in it, and I want you to find it before a defense lawyer does.' },
      {
        lab: {
          title: 'Auditing a custody log',
          at: 2,
          intro: 'Come to the evidence bench. Imani has a custody log for a knife. Read it row by row and tell me where it fails.',
          steps: [
            {
              do: 'Read the log',
              see: 'Row 1: Officer Ruiz collects the knife at 2:10 PM, seals it, and signs. Row 2: Clerk Imani receives it at 5:40 PM. Row 3: Analyst Cole receives it at 9:00 AM next day. No row shows who held it between 2:10 and 5:40.',
            },
            {
              do: 'Spot the gap',
              ask: 'What is wrong with the log?',
              replies: [
                'Nothing; the times are all there',
                'Over three hours have no entry, so nobody can say where the knife was',
                'The knife should never have been sealed',
              ],
              right: 1,
              why: 'Between 2:10 and 5:40 the log is silent. The defense can ask who had it and whether the seal was ever broken.',
            },
            {
              do: 'Fix it going forward',
              ask: 'What should Officer Ruiz have written?',
              replies: [
                'Nothing; the seal is enough',
                'Where the knife was kept, such as a locked locker, and who had the key',
                'A longer description of the knife',
              ],
              right: 1,
              why: 'Storage counts as custody. A locked locker, a time and an access list close the gap, and a late honest note is better than none.',
            },
            {
              do: 'Check the row you just read',
              ask: 'Row 3 says the knife was received at 9:00 AM but the seal was found open. What do you do?',
              replies: [
                'Reseal it and say nothing',
                'Log the open seal, tell the supervisor, reseal with a new seal and a note',
                'Throw it out',
              ],
              right: 1,
              why: 'A broken seal is not the end of the evidence, but hiding it would be. Honest notes let a court weigh it.',
            },
          ],
          record: 'In your own words: what does an honest note about a mistake protect?',
          after: 'Right. Mistakes happen. Documented ones can be explained. Hidden ones destroy trust in everything else you touched.',
        },
      },
      { say: 'Sometimes you must depart from the rule. A scene may be unsafe, or a swab may be all you have. Protect the evidence, and write it down.' },
      {
        say: 'Say plainly what you did and why: "Item was in plastic 20 minutes in rain; moved to paper at 4:10 PM." A court can work with that.',
        board: {
          title: 'When you depart from the rule',
          lines: [
            'Protect the item first',
            'Note exactly what you did and why',
            'Tell the supervisor or analyst',
            'Never hide a deviation',
          ],
        },
      },
      {
        note: {
          prompt: 'Write a one-line note for a log about a deviation: an item was wet when bagged. Say what, when and why.',
          example: 'Item 3, a wet shirt, was bagged in plastic at 3:20 PM during heavy rain and moved to paper at 4:00 PM at the station.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the lab. What can the tests tell you, and what must you never claim from them?' },
    ],
    recap: [
      'Collect fragile and perishable items first, wear fresh gloves for each, and photograph before lifting.',
      'Weather and heat destroy biological evidence: shelter it, collect it early and keep it cool and dry.',
      'Audit a custody log row by row: each handoff must start where the last ended, with times, reasons and signatures.',
      'When you must depart from the rule, protect the item, write exactly what you did, and tell the supervisor.',
    ],
    words: [
      { term: 'custody log', means: 'the table that lists who held an item, when, and why' },
      { term: 'seal', means: 'tape signed across a package so any opening shows' },
      { term: 'deviation', means: 'a departure from the usual procedure' },
      { term: 'perishable evidence', means: 'evidence that breaks down quickly, such as wet stains' },
      { term: 'audit', means: 'a careful check of records for errors and gaps' },
    ],
    homework: {
      deed: 'Audit a custody log and rewrite it so it has no gaps',
      how: '1. Make a custody log for an item you borrow from a friend or relative: columns for item, from, to, date and time, and reason.\n2. Pass the item through two hands and log each handoff.\n3. Leave one hour unlogged on purpose, then audit your own log for the gap.\n4. Rewrite the log so that every hour is covered, and write one sentence on what you would say if asked about the gap.\nKeep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cj302-7',
    title: 'Weighing forensic results',
    minutes: 13,
    goals: [
      'Read a match statement and say what it does and does not show',
      'Avoid the prosecutor\'s fallacy when a rare profile matches',
      'Explain how confirmation bias and transfer can mislead an examiner',
    ],
    steps: [
      {
        say: 'You know what the tests are. Now we read the results, which is where mistakes are made. A lab report is only as good as what someone says it means.',
        board: {
          title: 'CJ 302 · Lesson 7: Reading results',
          lines: [
            'What "match" means',
            'Rare is not the same as certain',
            'The prosecutor\'s fallacy',
            'Bias, transfer and how to guard against them',
          ],
        },
      },
      { say: 'A print examiner may report an identification, an exclusion, or inconclusive. Inconclusive is a real answer. It means there is not enough to decide.' },
      { say: 'DNA is reported differently. The lab gives a profile, then how rare it is, such as one in a billion. That figure is a frequency, not a verdict.' },
      {
        say: 'Here is how a rarity number is built. Each marker has a frequency in the population. Multiply them, treating the markers as independent.',
        board: {
          title: 'Building a rarity number',
          lines: [
            'Marker A: 1 in 10 people have this type',
            'Marker B: 1 in 20',
            'Marker C: 1 in 5',
            'Together: 1/10 × 1/20 × 1/5 = 1 in 1,000',
            'Real profiles use many more markers',
          ],
        },
      },
      {
        check: {
          ask: 'Three independent markers occur in 1 in 4, 1 in 5 and 1 in 10 people. How rare is the combination?',
          replies: [
            '1 in 19',
            '1 in 200',
            '1 in 20',
            '1 in 100',
          ],
          right: 1,
          why: 'Multiply the denominators: 4 × 5 × 10 = 200. Adding them is the usual mistake, and it makes the profile look far more common than it is.',
        },
      },
      { say: 'Now the trap. A lab says one in a million people would match by chance. A jury may hear a one in a million chance of innocence. It is not that.' },
      {
        say: 'In a city of three million, about three people would match by chance alone. The profile still narrows the field, but it does not name one person.',
        board: {
          title: 'The prosecutor\'s fallacy',
          lines: [
            'Wrong: "1 in a million match means 1 in a million innocent"',
            'Right: it is how often a random person would match',
            'In 3 million people, expect about 3 matches',
            'Other evidence must tell them apart',
          ],
        },
      },
      {
        solve: {
          title: 'Expected matches in a town',
          prompt: 'A DNA profile occurs in 1 in 500,000 people. A town has 2,000,000 people. About how many people in the town would be expected to match by chance?',
          answer: 4,
          tolerance: 0.1,
          unit: 'people',
          hints: [
            'Divide the population by the number in the rarity figure.',
            '2,000,000 ÷ 500,000.',
          ],
          solution: 'Expected matches = population × frequency = 2,000,000 × (1 ÷ 500,000) = 4. A "rare" profile can still fit a handful of people in a large town.',
          after: 'About four. Rare is not unique. That is why the case needs more than one number.',
        },
      },
      { say: 'Database searches change the picture. Search millions of records and a chance hit is likelier than when you test one named suspect.' },
      { say: 'That is why a database hit is a lead. It tells you whom to look at. It does not prove the case. You still need independent evidence.' },
      {
        check: {
          ask: 'A one-in-a-million DNA profile matches a man found by a database search. What is the fairest statement?',
          replies: [
            'There is a one in a million chance he is innocent',
            'He is guilty because DNA never lies',
            'It is a strong lead; other evidence must tie him to the scene',
            'The result is worthless in a large database',
          ],
          right: 2,
          why: 'The match is strong, but a rarity number is not a probability of guilt. Independent evidence has to put him at the scene and show how the DNA got there.',
        },
      },
      { say: 'Transfer matters as well. DNA moves. A person can leave their DNA on a doorknob and someone else carries it onto a table. Secondary transfer is real.' },
      { say: 'The examiner must also guard against bias. Told the suspect already confessed, she may see what she expects in a hard comparison.' },
      {
        say: 'Remember Brandon Mayfield from lesson 3? Reviewers who knew the first conclusion went along with it. Verification works best blind.',
        board: {
          title: 'Guarding against bias',
          lines: [
            'Examine the unknown print before the known print',
            'Independent verification by a second examiner',
            'Examiners blind to other evidence where possible',
            'Report "inconclusive" when the print is poor',
          ],
        },
      },
      {
        lab: {
          title: 'Comparing two prints',
          at: 0,
          intro: 'Come to the demonstration table. Two fingerprint cards lie under the lamp. We will compare them the way an examiner is trained to, in the right order.',
          steps: [
            {
              do: 'Study the unknown print first',
              see: 'The latent print is a loop. You mark a few clear details in its ridges: a ridge that ends, a ridge that splits, a short isolated ridge. Some of the print is smudged and unusable.',
            },
            {
              do: 'Compare with the known card',
              see: 'The known card is also a loop. Six of the marked details line up in the same order and spacing. Two others cannot be compared because the latent is smudged there.',
            },
            {
              do: 'Choose a conclusion',
              ask: 'The pattern matches and six details agree, but one clear detail on the latent is missing from the known card. What should the examiner do?',
              replies: [
                'Ignore the missing detail and report an identification',
                'Weigh it, get a second examiner, and make no identification unless it is explained',
                'Throw out both prints',
              ],
              right: 1,
              why: 'A clear difference that cannot be explained counts against an identification, and may mean exclusion or inconclusive. Honest examiners weigh it, ask for verification, and do not explain it away.',
            },
            {
              do: 'Verify',
              ask: 'Who should check the conclusion before it goes in the report?',
              replies: [
                'Another examiner, working on their own',
                'The detective who wants a match',
                'Nobody; the first examiner is trained',
              ],
              right: 0,
              why: 'Independent verification is the V in ACE-V. A reviewer who is told the first examiner\'s result may simply agree, so it should be done blind where possible.',
            },
          ],
          record: 'In your own words: why does the order of looking matter?',
          after: 'Good. Look at the unknown first, so the known cannot fill in the gaps for you.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a one in a million DNA match not the same as a one in a million chance of innocence?',
          look: ['random', 'population', 'other evidence', 'frequency', 'lead', 'chance'],
          model: 'The figure says how often a random person would match, not how likely the suspect is innocent. In a large population several people may match, so other evidence must tie this one person to the scene.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, how to talk to witnesses and suspects with the same discipline you brought to the lab.' },
    ],
    recap: [
      'A rarity number is built by multiplying marker frequencies; it says how often a random person would match, not how likely guilt is.',
      'The prosecutor\'s fallacy mixes up a rarity number with the chance of innocence; in a big population several people may match.',
      'A database hit is a lead, and independent evidence must still tie the person to the scene.',
      'Bias and transfer can mislead, so examiners look at the unknown first, report inconclusive when unsure, and have results verified.',
    ],
    words: [
      { term: 'random match probability', means: 'how often a random person would share a DNA profile' },
      { term: 'prosecutor\'s fallacy', means: 'treating a match\'s rarity as the chance the suspect is innocent' },
      { term: 'inconclusive', means: 'there is not enough in the evidence to decide' },
      { term: 'secondary transfer', means: 'DNA moving from one person to a surface via a third person or object' },
      { term: 'confirmation bias', means: 'seeing what you expect to see' },
      { term: 'verification', means: 'an independent second check of a result' },
    ],
    homework: {
      deed: 'Work out how rare a combination is and write what it means',
      how: '1. Choose three traits among your friends or classmates that you can count without asking private questions, such as month of birth, shoe size range or left or right handed.\n2. Estimate the fraction of ten people with each trait.\n3. Multiply the fractions to get how rare the combination is.\n4. Write three sentences: how rare it is, how many people it would fit in your school or town, and why that is not proof about any one person.\nKeep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cj302-8',
    title: 'Interview practice: open questions and fair process',
    minutes: 13,
    goals: [
      'Turn leading questions into open ones',
      'Plan an interview with a clear structure and a fair record',
      'Run a fair lineup and recognize when a statement may not be voluntary',
    ],
    steps: [
      {
        say: 'You learned the difference between interview and interrogation. Now practice. People are not lab samples, and memory changes if you handle it badly.',
        board: {
          title: 'CJ 302 · Lesson 8: Interview practice',
          lines: [
            'Planning with the PEACE structure',
            'Open questions and how to fix leading ones',
            'Fair lineups',
            'Recording and voluntary statements',
          ],
        },
      },
      { say: 'Memory is not a recording. Stress, a weapon in view and long delays damage it, and a question can change it. How you ask matters.' },
      {
        say: 'Many agencies teach a structure called PEACE. It started in England and is used in the U.S. too. It stands for the five stages of a good interview.',
        board: {
          title: 'PEACE',
          lines: [
            'P: Planning and preparation',
            'E: Engage and explain',
            'A: Account (let them tell it)',
            'C: Closure',
            'E: Evaluation (check it against other evidence)',
          ],
        },
      },
      { say: 'Planning means knowing what you have and need. Engaging builds rapport. Then you take their account, clarify, and check it against the evidence.' },
      {
        check: {
          ask: 'In the PEACE structure, which stage comes right after you build rapport and explain the purpose?',
          replies: [
            'Closure',
            'Account: the person tells it in their own words',
            'Evaluation',
            'A challenge to their story',
          ],
          right: 1,
          why: 'After engaging and explaining, you invite their full account. Challenges and checks come later, after you have heard it all.',
        },
      },
      { say: 'The central skill: an open question begins tell me, describe or explain. A closed one asks yes or no. A leading one puts the answer in their mouth.' },
      {
        say: 'Compare the three. "You saw a man in a blue coat, right?" leads. "Was the coat blue?" is closed. "Describe what the man was wearing" is open.',
        board: {
          title: 'Three kinds of question',
          lines: [
            'Open: "Describe what the man was wearing."',
            'Closed: "Was the coat blue?"',
            'Leading: "He wore a blue coat, right?"',
            'Start open; use closed only to clarify later',
          ],
        },
      },
      { say: 'You may need closed questions to pin down a detail, but ask them after the open account, never before. Otherwise your question becomes their memory.' },
      {
        check: {
          ask: 'Which question is open?',
          replies: [
            'The car was red, wasn\'t it?',
            'Did you see the driver?',
            'Tell me what happened after you heard the crash.',
            'You were at the corner at nine, correct?',
          ],
          right: 2,
          why: 'It invites a full account in the witness\'s own words. The others suggest an answer or ask only yes or no.',
        },
      },
      { say: 'A cognitive interview adds memory aids. Ask for everything, even small details, and have the person picture the scene: light, sounds, feelings.' },
      {
        say: 'Lineups need the same care, because a witness picking a face is memory under pressure. Here is what a fair one looks like.',
        board: {
          title: 'A fair lineup',
          lines: [
            'Fillers who fit the witness\'s description',
            'An administrator who does not know the suspect (double-blind)',
            'Tell the witness the culprit may not be there',
            'Record the witness\'s confidence in their own words, at once',
          ],
        },
      },
      { say: 'Why record confidence right away? A witness who says "maybe" today may say "certain" after months of questions. Early confidence is the more reliable.' },
      { say: 'Finally, recording. Many states require recording for serious crimes, and it is good practice everywhere. Check your state. It protects both sides.' },
      {
        say: 'A statement must be voluntary. Threats, promises of leniency and hours of pressure make it unreliable. False confessions are rare but real.',
        board: {
          title: 'Voluntary and recorded',
          lines: [
            'Miranda warnings before custodial questioning',
            'If the person asks for a lawyer, questioning stops',
            'No threats or promises of leniency',
            'Record the whole interview where you can',
          ],
        },
      },
      { say: 'Now you fix some questions. A rookie wrote these for a witness to a car theft. Rewrite one so it opens up the witness without leading.' },
      {
        code: {
          title: 'Fix the leading question',
          kind: 'write',
          prompt: 'A rookie asked a witness to a car theft: "The thief was a tall man in a dark hoodie, wasn\'t he?" Rewrite it as one open question, then add a second open question about what the witness heard.',
          starter: 'The thief was a tall man in a dark hoodie, wasn\'t he?',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Asks as a question', uses: '\\?' },
            { name: 'Uses an open opener (tell, describe, explain, what, how)', uses: '\\b(tell|describe|explain|what|how)\\b', flags: 'i' },
            { name: 'Does not suggest "tall", "hoodie" or "dark"', lacks: '\\b(tall|hoodie|dark)\\b', flags: 'i' },
            { name: 'Asks about what the witness heard', uses: '\\b(hear|heard|sound|sounds)\\b', flags: 'i' },
            { name: 'No yes-or-no tag like "wasn\'t he"', lacks: "\\b(wasn't|isn't|didn't|right|correct)\\b[^.?!]*\\?", flags: 'i' },
          ],
          hints: [
            'Start with "Tell me" or "Describe" so the witness fills in the details.',
            'Leave out every detail from the rookie\'s version: do not say tall, hoodie or dark.',
          ],
          solution: 'Tell me everything you saw of the person who took the car. What did you hear while it was happening?',
          review: 'Look for open questions that do not repeat the rookie\'s details, and a second question about sounds.',
          after: 'That is the move. You asked, and the witness supplies. What the witness says is theirs, not yours.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask a witness who saw a bike stolen. Make them all open.',
          example: 'Tell me what you saw. Describe the person who took it. What happened right after?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next unit: the same skills on the job, in the reports, forms and conversations that people who do this work really use.' },
    ],
    recap: [
      'PEACE gives an interview its shape: planning, engage and explain, account, closure, evaluation.',
      'Start with open questions; closed questions only clarify later; leading questions can change the witness\'s memory.',
      'A fair lineup uses matching fillers, an administrator who does not know the suspect, and a confidence statement recorded at once.',
      'A statement must be voluntary: Miranda before custodial questioning, no threats or promises, and a recording where possible.',
    ],
    words: [
      { term: 'PEACE', means: 'a five-stage interview structure: planning, engage, account, closure, evaluation' },
      { term: 'open question', means: 'a question that invites a full answer in the witness\'s own words' },
      { term: 'rapport', means: 'a relaxed, respectful relationship that helps a person talk' },
      { term: 'double-blind lineup', means: 'a lineup run by someone who does not know who the suspect is' },
      { term: 'filler', means: 'a person in a lineup who is not a suspect' },
      { term: 'voluntary', means: 'given freely, without threats or promises' },
    ],
    homework: {
      deed: 'Interview someone about an event using open questions and record the result',
      how: '1. Ask a friend or relative (with their permission) to tell you about a recent event, such as a trip or a game.\n2. Plan five open questions on a card using PEACE.\n3. Ask them and write down their words (or record audio, with their OK). Do not interrupt.\n4. Afterward, mark each of your questions open, closed or leading, and rewrite any that were not open.\nKeep your card and your marked notes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cj302-9',
    title: 'From the first call to the written report',
    minutes: 13,
    goals: [
      'Follow a burglary call from dispatch to a handoff to the detective',
      'Write an incident narrative of facts, not opinions',
      'Brief a detective on what you saw, did and changed',
    ],
    steps: [
      {
        say: 'Unit three is the real job. Today: a burglary call, and the paper trail that follows it. A case is built on what the first officer writes.',
        board: {
          title: 'CJ 302 · Lesson 9: The first report',
          lines: [
            'The call, the scene, the report',
            'What goes in an incident report',
            'Facts, not opinions',
            'The handoff to the detective',
          ],
        },
      },
      { say: 'The case: 9:30 PM, a woman named Ms. Ortiz comes home and finds her back door glass broken. She calls 911. Dispatch sends the nearest unit.' },
      { say: 'Dispatch logs the call in a computer-aided dispatch system, or CAD, stamping the times: call, unit sent, unit arrived. Those can matter later.' },
      {
        say: 'The officer arrives and works the order you learned: safety, aid, secure, record. Many officers wear a body camera, which records what they find.',
        board: {
          title: 'What exists after the first hour',
          lines: [
            'CAD record: call times and unit times',
            'Body camera video of the arrival and scene',
            'Scene log: who entered, when',
            'Photographs and a rough sketch',
            'The incident report, written in the records system',
          ],
        },
      },
      { say: 'The incident report is what everyone relies on: detectives, prosecutors and the defense. It goes into the department records management system.' },
      {
        say: 'A report answers who, what, when, where and how. It lists the victim, the witnesses, what was taken and what was done at the scene.',
        board: {
          title: 'Inside an incident report',
          lines: [
            'Date, time, address, case number, reporting officer',
            'Victim and witnesses, with contact details',
            'Property taken, with serial numbers if known',
            'Narrative: what you saw and did, in order',
            'Evidence collected and who has it',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Ortiz says her television was taken. Which detail makes it most useful for an investigation later?',
          replies: [
            'That it was big',
            'The brand and the serial number',
            'That it cost a lot',
            'That she liked it',
          ],
          right: 1,
          why: 'A serial number identifies one particular item, so it can be matched if the television turns up. Size and price describe thousands of sets.',
        },
      },
      { say: 'The narrative is the heart. Write what you saw, heard and did, in time order. Put what people told you in quotes, or say who said it.' },
      {
        say: 'Keep facts and opinions apart. "The glass lay on the kitchen floor inside" is a fact. "The suspect obviously broke in through the back" is a guess.',
        board: {
          title: 'Facts, not opinions',
          lines: [
            'Fact: what you saw, heard, measured or did',
            'Statement: what a person told you, with their name',
            'Opinion: guesses and labels (leave them out)',
            'Words to cut: obviously, clearly, apparently, probably',
          ],
        },
      },
      { say: 'Why? A lawyer will read every word in court. An opinion you cannot back up makes the rest of the report look weak, even the true parts.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident narrative?',
          replies: [
            'The burglar was clearly a drug user',
            'Glass from the back door lay on the kitchen floor, inside the house',
            'It was probably the neighbor',
            'The suspect is a repeat offender',
          ],
          right: 1,
          why: 'It states what the officer saw. The others are guesses or labels with no evidence behind them yet.',
        },
      },
      {
        say: 'Then the handoff. Brief the detective in a minute or two: what you found, what you did, what you changed, and who you have talked to.',
        board: {
          title: 'The handoff brief',
          lines: [
            'What happened, in two sentences',
            'What you found and where',
            'What you touched, moved or collected',
            'Who is on the scene log; who you spoke with',
            'What is still unchecked',
          ],
        },
      },
      { say: 'Say what you changed first. If you opened the back door to check the yard, say so. Honesty saves a detective hours and a case from surprise.' },
      { say: 'Your turn. Here are the facts of the call. Write the narrative the way it would go into the report, with no opinions in it.' },
      {
        code: {
          title: 'Write the narrative',
          kind: 'write',
          prompt: 'Facts: Arrived 9:42 PM. Resident Ms. Ortiz met me at the front door. The back door glass was broken and the deadbolt was locked. Glass lay on the kitchen floor inside. Ms. Ortiz said a television was missing. No one else was in the house. Write a narrative of three to six sentences with the times, the glass, the name and the missing item, and no opinions.',
          starter: 'The suspect obviously broke in through the back door and was clearly gone by the time I got there. The TV was probably the only thing taken.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the arrival time', uses: '9:42' },
            { name: 'Names Ms. Ortiz', uses: 'Ortiz' },
            { name: 'Mentions the glass', uses: '\\bglass\\b', flags: 'i' },
            { name: 'Mentions the missing television', uses: '\\b(tv|television)\\b', flags: 'i' },
            { name: 'No opinion words', lacks: '\\b(obviously|clearly|apparently|probably|guilty|suspect)\\b', flags: 'i' },
          ],
          hints: [
            'Use the facts as given, in the order they happened.',
            'Say who told you about the television: "Ms. Ortiz said ..." That is a statement, not a guess.',
          ],
          solution: 'I arrived at 9:42 PM. Ms. Ortiz, the resident, met me at the front door. The glass in the back door was broken and the deadbolt was locked. Glass lay on the kitchen floor inside the house. Ms. Ortiz said a television was missing. No one else was in the house.',
          review: 'Look for facts in time order, a stated source for the television, and no guesses or labels.',
          after: 'That reads like a report. Every sentence says what was seen or who said it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do reports stick to facts and leave out guesses?',
          look: ['facts', 'opinion', 'court', 'lawyer', 'trust', 'evidence'],
          model: 'A report is read in court. Facts can be checked, but guesses cannot, and one weak guess makes a lawyer doubt the true parts too. Stating only what was seen or said keeps the report trusted.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the evidence leaves the scene and goes to the lab, and you have to tell the lab what you want.' },
    ],
    recap: [
      'A call leaves a trail: a CAD record, body camera video, a scene log, photos and sketch, and the incident report.',
      'An incident report names the victim and witnesses, lists property with serial numbers, and tells what happened in time order.',
      'Keep facts, statements and opinions apart: write what you saw and who said what, and leave guesses out.',
      'Brief the detective on what you found, what you changed, who you spoke to and what is unchecked.',
    ],
    words: [
      { term: 'CAD', means: 'computer-aided dispatch: the system that logs calls and unit times' },
      { term: 'incident report', means: 'the first written record of an event, filed by the responding officer' },
      { term: 'narrative', means: 'the part of a report that tells, in order, what the officer saw and did' },
      { term: 'records management system', means: 'the department database that stores reports' },
      { term: 'statement', means: 'what a person says to police, recorded with their name' },
      { term: 'handoff', means: 'passing a scene or case from one person to the next with a briefing' },
    ],
    homework: {
      deed: 'Write a facts-only incident report about a small real event',
      how: '1. Pick a small event from your week, such as a late delivery, a lost item or a noisy neighbor.\n2. Fill a report: date, time, place, who was involved, and what happened in time order.\n3. Write the narrative with facts and quoted statements only.\n4. Give it to a friend and ask them to underline any opinion; rewrite those lines.\nKeep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cj302-10',
    title: 'Working with the crime lab',
    minutes: 13,
    goals: [
      'Choose which items to send to a lab and say what to test',
      'Complete a lab submission with a clear request and custody',
      'Read a lab report for what it says and its limits',
    ],
    steps: [
      {
        say: 'Back to Ms. Ortiz\'s burglary. The scene is done and the evidence is bagged. Now you decide what the lab should test, and in what order.',
        board: {
          title: 'CJ 302 · Lesson 10: The lab',
          lines: [
            'Choosing what to submit',
            'The submission form and the question',
            'Accredited labs and their standards',
            'Reading the lab report',
          ],
        },
      },
      { say: 'Labs are busy, with more items than analysts. A good investigator picks what is likeliest to answer the case and says clearly what she wants.' },
      {
        say: 'From the burglary you have four items: a partial print lifted from the window, blood swabs from the glass, a shoe print photo, and a pry bar.',
        board: {
          title: 'The burglary items',
          lines: [
            'Item 1: partial latent print lifted from the window',
            'Item 2: swabs from a smear of blood on the glass',
            'Item 3: photos and a cast of a shoe print',
            'Item 4: pry bar found in the yard',
          ],
        },
      },
      { say: 'A burglar who cuts himself leaves blood on glass. That sample can give a profile, so it goes high on the list. The print and the pry bar help too.' },
      { say: 'Do not send everything. Sending duplicates, or items that cannot answer a question, slows the lab and may delay the item that counts.' },
      {
        check: {
          ask: 'You have limited lab time. Which item is the best first choice from the burglary?',
          replies: [
            'The pry bar, since it looks the most dangerous',
            'The blood on the glass, which could give a DNA profile of the person who broke in',
            'The shoe print, because it is large',
            'Whichever came out of the bag first',
          ],
          right: 1,
          why: 'Blood on broken glass may belong to the person who broke it, and a DNA profile can be searched against a database. Choose by what can answer the key question.',
        },
      },
      {
        say: 'The submission form is a table: case number, item numbers, descriptions, custody, and the request. The request is the most important line.',
        board: {
          title: 'The lab submission',
          lines: [
            'Case number, agency, officer, phone and email',
            'Each item: number, description, where found',
            'Custody: who had it, when it was sealed',
            'Request: what you want, and why',
            'Reference samples you can supply',
          ],
        },
      },
      { say: 'Say what you are asking. "Compare DNA from item 2 to the resident, and search the unknown profile in the database" is a clear request.' },
      { say: 'Offer reference samples. The resident can give a swab so the lab can rule her out. Without it, her own DNA from a cut may confuse the result.' },
      { say: 'Next, accreditation. Many U.S. forensic labs are accredited to ISO/IEC 17025. Outside reviewers check their methods, equipment and records.' },
      {
        lab: {
          title: 'Packing the lab submission',
          at: 2,
          intro: 'Come to the evidence bench. Imani has the four burglary items laid out. Decide what goes to the lab, and complete the request.',
          steps: [
            {
              do: 'Look at the four items',
              see: 'Four sealed packages and a blank submission form. Imani points to the log: all four are sealed, signed and entered, and the resident has agreed to give a swab.',
            },
            {
              do: 'Pick the first test',
              ask: 'The lab can take two items this week. Which two are the best choice?',
              replies: [
                'The blood swabs and the partial print',
                'The pry bar and the shoe cast',
                'Any two; they are all equal',
              ],
              right: 0,
              why: 'Blood can give a DNA profile and the print can be searched. Those are the items most likely to identify a person. Shoe and tool work can follow.',
            },
            {
              do: 'Write the request',
              ask: 'Which request is the clearest?',
              replies: [
                'Test everything',
                'Please process item 2 for DNA, compare to the resident, and search the unknown profile',
                'See what you can find',
              ],
              right: 1,
              why: 'It names the item, the test and the comparison. "Test everything" and "see what you can find" give the lab no question to answer.',
            },
            {
              do: 'Add the reference sample',
              ask: 'Why send the resident\'s swab with the submission?',
              replies: [
                'To make the package heavier',
                'So her profile can be set aside and the unknown one stand out',
                'It is required for every sample',
              ],
              right: 1,
              why: 'A known profile lets the lab exclude the resident, so any other profile on the glass belongs to someone else.',
            },
          ],
          record: 'In your own words: what makes a lab request useful to an analyst?',
          after: 'Good. A clear question gets a clear answer, and your sealed, logged items keep it trusted.',
        },
      },
      { say: 'Now the report that comes back. Read it like a skeptic. What did the lab test, by what method, and what does it say it can and cannot conclude?' },
      {
        say: 'A good report names the items, methods, results and limits. Words like "consistent with" and "cannot exclude" are chosen with care.',
        board: {
          title: 'Reading a lab report',
          lines: [
            'Which items were tested and how?',
            'What exactly are the results?',
            'What does the lab say it cannot conclude?',
            '"Consistent with" is weaker than "identified as"',
            'Who reviewed it? Is it signed?',
          ],
        },
      },
      {
        check: {
          ask: 'A report says the print is "consistent with" the suspect\'s left thumb. What is the fair reading?',
          replies: [
            'It is certainly his thumb',
            'The examiner did not look closely',
            'The print has features like his thumb, but the wording is weaker than an identification',
            'The print is from the victim',
          ],
          right: 2,
          why: '"Consistent with" is a cautious phrase. It says the features agree, but it stops short of an identification. Ask the examiner what it means.',
        },
      },
      { say: 'Talk to the analyst. A call or email before and after the report is part of the job. Analysts cannot answer a question you never ask.' },
      {
        note: {
          prompt: 'Write one clear lab request for blood swabs from broken glass at a burglary: item, test, comparison.',
          example: 'Please test the swabs from item 2 for DNA, compare to the resident\'s reference swab, and search any unknown profile.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: the law that governs how you get into places and devices, and the paper that makes it lawful.' },
    ],
    recap: [
      'Choose items by what is most likely to answer the key question, and do not send duplicates.',
      'A submission names each item, its custody and a clear request, and offers reference samples to rule people out.',
      'Many U.S. forensic labs are accredited to ISO/IEC 17025, which means outside review of methods and records.',
      'Read a lab report for what was tested, the result and the stated limits; wording such as "consistent with" is cautious.',
    ],
    words: [
      { term: 'submission', means: 'the form and items sent to a lab with a request for testing' },
      { term: 'accreditation', means: 'outside approval that a lab meets set standards' },
      { term: 'ISO/IEC 17025', means: 'the international standard for the competence of testing labs' },
      { term: 'elimination sample', means: 'a known sample from someone, such as a resident, used to rule them out' },
      { term: 'consistent with', means: 'a cautious phrase: the features agree, but it is not an identification' },
      { term: 'backlog', means: 'the pile of items waiting for lab work' },
    ],
    homework: {
      deed: 'Fill in a mock lab submission with a clear request',
      how: '1. Take the burglary items from this lesson, or four items from your lesson 5 sketch.\n2. Make a submission table: item number, description, where found, custody, and the request.\n3. Rank the items first, second, third and fourth, and write one sentence on why for each.\n4. Write a short email to a pretend analyst with your top request.\nKeep the table and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cj302-11',
    title: 'Warrants, probable cause and digital evidence',
    minutes: 13,
    goals: [
      'Say what a search warrant needs and what its affidavit must show',
      'List the main exceptions that let police search without one',
      'Explain why phones and location records usually need a warrant',
    ],
    steps: [
      {
        say: 'The lab result is back: the DNA on the glass is in the database and points to a man. Now you want to search his apartment. What does the law require?',
        board: {
          title: 'CJ 302 · Lesson 11: Warrants',
          lines: [
            'The Fourth Amendment in plain words',
            'Probable cause and the affidavit',
            'Exceptions to the warrant rule',
            'Phones, locations and digital evidence',
          ],
        },
      },
      {
        say: 'The Fourth Amendment bars unreasonable searches. It says warrants need probable cause, an oath, and a description of the place and things.',
        board: {
          title: 'What a warrant needs',
          lines: [
            'Probable cause that evidence will be found there',
            'A sworn statement (oath or affirmation)',
            'A neutral judge or magistrate approves it',
            'It names the place to be searched',
            'It names the things to be seized',
          ],
        },
      },
      { say: 'Probable cause is more than a hunch and less than proof: facts that lead a reasonable person to believe evidence is in that place.' },
      { say: 'The officer writes an affidavit, a sworn statement of facts. A judge reads it and decides. The judge is no rubber stamp; weak ones get refused.' },
      {
        check: {
          ask: 'Which best describes probable cause?',
          replies: [
            'A hunch that a person is up to no good',
            'Facts that would lead a reasonable person to believe evidence is in that place',
            'Proof beyond a reasonable doubt',
            'Any tip from a stranger',
          ],
          right: 1,
          why: 'It is a middle standard. A hunch is not enough, and proof beyond a reasonable doubt is the trial standard, which is much higher.',
        },
      },
      {
        say: 'A good affidavit says who saw what, when, and how the officer knows. It shows why the evidence would be at this place now. Old facts go stale.',
        board: {
          title: 'A strong affidavit',
          lines: [
            'The crime, and when it happened',
            'The facts and their sources (witness, lab, officer)',
            'Why the evidence is likely at this address now',
            'What you expect to find, described specifically',
            'Sworn and signed',
          ],
        },
      },
      { say: 'Be careful with accuracy. If an officer lies or leaves out something important to get a warrant, a court can throw out what was found.' },
      { say: 'Evidence found in an unlawful search can be excluded from trial. This is the exclusionary rule. It applies to states since Mapp v. Ohio, in 1961.' },
      {
        say: 'There is also a good-faith exception: if officers reasonably rely on a judge’s warrant, evidence may stay in even if the warrant proves flawed.',
        board: {
          title: 'Searches without a warrant',
          lines: [
            'Consent given freely by someone with authority',
            'Emergencies (exigent circumstances)',
            'Plain view: in sight where the officer lawfully is',
            'Search of an arrested person and the area within reach',
            'Vehicles, with probable cause',
          ],
        },
      },
      { say: 'These exceptions have limits and the details differ by case. When in doubt, officers ask a prosecutor, and in a calm situation, they get the warrant.' },
      {
        check: {
          ask: 'A man freely tells officers, "Sure, come in and look around." He lives alone. What makes this search lawful without a warrant?',
          replies: [
            'Nothing; it is not lawful',
            'His voluntary consent',
            'The officers wore gloves',
            'The crime was serious',
          ],
          right: 1,
          why: 'Voluntary consent from a person with authority over the place is a recognized exception. Pressure or false claims of a warrant would make the consent invalid.',
        },
      },
      {
        say: 'Phones are different. In Riley v. California, 2014, the Supreme Court held that police generally need a warrant to search an arrested person’s phone.',
        board: {
          title: 'Digital evidence and the law',
          lines: [
            'Riley v. California (2014): phones usually need a warrant',
            'Carpenter v. United States (2018): cell-site location history',
            '   records usually need a warrant too',
            'Secure the phone, then ask a judge',
          ],
        },
      },
      { say: 'The Court said phones hold the privacies of life. In Carpenter it held that getting historical cell-site location records is also a search.' },
      { say: 'In practice: seize the phone, use airplane mode or a shielded bag, and get a warrant naming what you may search. Examiners then image the phone.' },
      { say: 'Time to write one. Here are the facts. Write the core paragraph of an affidavit: the facts, their sources, and why the evidence is at this address.' },
      {
        code: {
          title: 'The probable cause paragraph',
          kind: 'write',
          prompt: 'Facts: On Friday at 10:15 PM, neighbor Mr. Park saw a man carry a television into apartment 4B. Ms. Ortiz had reported her television stolen that night and gave its serial number. A DNA profile from blood on her broken window matched the man who lives in 4B. Write four to six sentences stating the facts with their sources and what you expect to find at 4B.',
          starter: 'The man in 4B is clearly guilty and I want to search his place because I am sure he did it.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the witness', uses: 'Park' },
            { name: 'Names the address, 4B', uses: '4B' },
            { name: 'Mentions the television and its serial number', uses: 'serial', flags: 'i' },
            { name: 'Mentions the DNA or lab result', uses: '\\b(DNA|profile|lab)\\b', flags: 'i' },
            { name: 'Says what you expect to find', uses: '\\b(expect|believe|will be found|likely)\\b', flags: 'i' },
            { name: 'No opinion words', lacks: '\\b(obviously|clearly|guilty|sure)\\b', flags: 'i' },
          ],
          hints: [
            'Give each fact its source: "Mr. Park saw ..." and "A lab report states ..."',
            'End with what you expect to find at 4B and why it would be there now.',
          ],
          solution: 'On Friday at 10:15 PM, neighbor Mr. Park saw a man carry a television into apartment 4B. Ms. Ortiz reported her television stolen that night and gave its serial number. A DNA profile from blood on her broken window matched the man who lives in 4B. These events happened within one day. I expect to find the television and its serial number in apartment 4B.',
          review: 'Look for facts with their sources, the timing, the address, and a specific statement of what is expected, without opinion.',
          after: 'That is a paragraph a judge can weigh. Facts, sources, timing, and a specific place.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must an affidavit give the sources of its facts and be accurate?',
          look: ['judge', 'sworn', 'sources', 'accurate', 'excluded', 'probable cause'],
          model: 'The judge relies only on the sworn statement to decide, so the facts and their sources must be true and clear. If officers mislead the judge, a court can throw out the evidence they find.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the end of the road: the case file you hand the prosecutor, and what it is like to testify.' },
    ],
    recap: [
      'A warrant needs probable cause, an oath, a neutral judge, and a description of the place and things.',
      'An affidavit gives sourced, accurate facts and why the evidence is there now; misleading a judge can lose the evidence.',
      'Exceptions include voluntary consent, emergencies, plain view, search at arrest and vehicles with probable cause, each with limits.',
      'Phones and cell-site location records usually need a warrant (Riley, 2014; Carpenter, 2018).',
    ],
    words: [
      { term: 'probable cause', means: 'facts that lead a reasonable person to believe evidence is in a place' },
      { term: 'affidavit', means: 'a sworn written statement of facts, given to a judge for a warrant' },
      { term: 'exclusionary rule', means: 'evidence from an unlawful search may be kept out of trial' },
      { term: 'particularity', means: 'the rule that a warrant must name the place and things specifically' },
      { term: 'plain view', means: 'seeing evidence in the open from a place where an officer is lawfully standing' },
      { term: 'good-faith exception', means: 'evidence may stay in when officers reasonably relied on a judge\'s warrant' },
    ],
    homework: {
      deed: 'Read the Fourth Amendment and write a mock affidavit paragraph',
      how: '1. Read the Fourth Amendment (link) and list its parts in your own words.\n2. Use the pretend facts of the burglary, or invent a harmless pretend case with a lost bike.\n3. Write a paragraph of four to six sentences giving the facts, their sources and what you expect to find where.\n4. Mark each sentence as fact, source or expectation, and remove any opinion.\nKeep the page. This is practice only; you are not drafting a real warrant.',
      link: 'https://www.law.cornell.edu/constitution/fourth_amendment',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cj302-12',
    title: 'The case file, the prosecutor and the witness stand',
    minutes: 13,
    goals: [
      'Assemble a case file the prosecutor can use',
      'Explain disclosure duties, including evidence that favors the accused',
      'Testify truthfully and clearly under questioning',
    ],
    steps: [
      {
        say: 'The search found the television. The man is arrested. Now everything you did has to survive a prosecutor\'s review and a courtroom.',
        board: {
          title: 'CJ 302 · Lesson 12: Case file and court',
          lines: [
            'What the prosecutor needs in the file',
            'Disclosure to the defense',
            'Experts and what a court will accept',
            'Testifying',
          ],
        },
      },
      { say: 'The prosecutor decides whether and what to charge. She reads your file cold. If it is clear and complete she can move; if it is messy she may drop it.' },
      {
        say: 'A good case file is organized so a stranger finds things fast. Reports are in order, evidence is listed with its custody, and the file has an index.',
        board: {
          title: 'Inside the case file',
          lines: [
            'Index and a one-page case summary',
            'Incident report, supplements and CAD record',
            'Photos, sketch, scene log and body camera video',
            'Evidence list, custody logs and lab reports',
            'Interview notes, recordings and warrants',
          ],
        },
      },
      { say: 'A supplement is a later report that adds to the first one. Every new fact goes in one, with a date. Never rewrite the first report; add to it.' },
      { say: 'Check consistency. If the sketch says the print was 7 feet from a wall and the report says 9, a lawyer will ask which. Fix it, with a note.' },
      {
        check: {
          ask: 'You find a mistake in your first report after it is filed. What do you do?',
          replies: [
            'Quietly change the original',
            'Say nothing, since no one noticed',
            'Write a dated supplement that corrects it and explains',
            'Delete the page',
          ],
          right: 2,
          why: 'Reports are not rewritten. A dated supplement keeps an honest record, and the original can still be shown. A secret change looks like hiding something.',
        },
      },
      {
        say: 'The defense has a right to certain material, called discovery. Prosecutors must also share evidence favoring the accused: Brady v. Maryland, 1963.',
        board: {
          title: 'Disclosure',
          lines: [
            'Discovery: the defense sees reports, lab results, recordings',
            'Brady (1963): favorable evidence must be disclosed',
            'This includes evidence pointing to someone else',
            'Detectives tell the prosecutor everything they know',
          ],
        },
      },
      { say: 'That last line matters. Do not decide what helps. Give the prosecutor all of it: the unmatched fingerprint, the witness who said he was shorter.' },
      {
        check: {
          ask: 'A witness told you the burglar was much shorter than your suspect. What do you do with this?',
          replies: [
            'Leave it out of the file since it hurts the case',
            'Put it in your notes and tell the prosecutor',
            'Wait until the trial to mention it',
            'Ask the witness to change it',
          ],
          right: 1,
          why: 'Information that points away from the accused must go to the prosecutor, who must disclose it. Hiding it can destroy a conviction and harm an innocent person.',
        },
      },
      { say: 'Experts. When an analyst testifies, the court asks if her method is reliable. Federal courts use Rule 702 and Daubert; some states use Frye.' },
      { say: 'In plain words: the method must be tested, peer reviewed, have a known error rate where possible, and be accepted. That is why careful work counts.' },
      {
        lab: {
          title: 'Building the case file',
          at: 0,
          intro: 'Come to the demonstration table. The burglary papers are in a pile. Put them in an order a prosecutor can use, and find what is missing.',
          steps: [
            {
              do: 'Look at the pile',
              see: 'A body camera disc, an incident report, a sketch, two lab reports, a custody log, the search warrant, and a sticky note: "witness said the man was shorter than the suspect."',
            },
            {
              do: 'Decide where the sticky note goes',
              ask: 'What should happen to the note about the shorter man?',
              replies: [
                'Throw it away',
                'Write it into a dated supplement and flag it for the prosecutor',
                'Keep it in a drawer',
              ],
              right: 1,
              why: 'It may favor the accused. A written, dated supplement preserves it, and the prosecutor must decide about disclosure with the full picture.',
            },
            {
              do: 'Make the index',
              ask: 'What belongs on the first page?',
              replies: [
                'A photo of the suspect',
                'An index and a one-page summary of the case',
                'The lab bill',
              ],
              right: 1,
              why: 'The prosecutor reads the first page first. A summary and index let her find what she needs without hunting.',
            },
            {
              do: 'Check the match',
              ask: 'The sketch puts the print 7 feet from the west wall, but the report says 9. What now?',
              replies: [
                'Change the sketch to match',
                'Check the photos and tape notes, then correct whichever is wrong with a dated supplement',
                'Hope no one notices',
              ],
              right: 1,
              why: 'Look at the original notes to find the true number, and correct the wrong one openly. Inconsistent records give the defense an easy attack.',
            },
          ],
          record: 'In your own words: what should a prosecutor be able to do in the first five minutes with your file?',
          after: 'Good. A clear file shows clear work, and it is fair to everyone, including the accused.',
        },
      },
      {
        say: 'Then testifying. You take an oath. The prosecutor asks questions, then the defense cross-examines. Cross is meant to test you, so stay calm.',
        board: {
          title: 'On the witness stand',
          lines: [
            'Tell the truth, only what you know',
            'Listen to the whole question; pause; answer it',
            '"I do not know" and "I do not remember" are fine',
            'Do not guess, argue or volunteer',
            'Speak to the jury; stay polite',
          ],
        },
      },
      { say: 'If the court allows, you may look at your report to refresh your memory. Read it all before court. Prepare with the prosecutor, never alter the truth.' },
      {
        note: {
          prompt: 'Write what you would answer if a defense lawyer asked, "Did you move anything before you photographed it?" Give an honest answer, even if it was yes.',
          example: 'Yes. I opened the back door to check the yard. I wrote it in my notes and told the detective.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Unit four is yours. You will run a whole mock investigation of your own and keep the file. Start thinking of a scenario.' },
    ],
    recap: [
      'A case file has an index, a summary, reports with dated supplements, photos, evidence lists, custody logs and lab reports.',
      'Never rewrite a filed report; correct it with a dated supplement, and keep records consistent.',
      'Prosecutors must disclose evidence that favors the accused (Brady, 1963), so detectives tell them everything, including what hurts the case.',
      'On the stand, tell the truth, listen to the question, answer only that, and say "I do not know" when you do not.',
    ],
    words: [
      { term: 'case file', means: 'the organized collection of all reports, evidence records and notes in a case' },
      { term: 'supplement', means: 'a dated later report that adds to or corrects an earlier one' },
      { term: 'discovery', means: 'the sharing of the case materials with the defense' },
      { term: 'Brady material', means: 'evidence favorable to the accused that must be disclosed' },
      { term: 'cross-examination', means: 'questioning of a witness by the other side' },
      { term: 'Daubert', means: 'the federal test for whether an expert\'s method is reliable enough for court' },
    ],
    homework: {
      deed: 'Build a mock case file index and prepare testimony answers',
      how: '1. Use your lesson 8 interview notes, or a pretend case, and make a case file index: summary, reports, notes, photos and a list of what is missing.\n2. Write one dated supplement that corrects or adds a fact.\n3. Write five questions a skeptical lawyer might ask you, and an honest short answer to each.\n4. Say your answers aloud once and time yourself.\nKeep the index, the supplement and the answers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cj302-13',
    title: 'Project: plan your mock investigation',
    minutes: 12,
    goals: [
      'Set up a safe, harmless staged mystery with a willing helper',
      'Write an investigation plan: questions, kit, roles and four sittings',
      'State the ground rules that keep everyone fair and safe',
    ],
    steps: [
      {
        say: 'Unit four is one project you will keep. You will run a whole mock investigation of your own, from scene to case file, and show it.',
        board: {
          title: 'CJ 302 · Lesson 13: Plan it',
          lines: [
            'The project: a staged mystery, fully investigated',
            'Ground rules: consent, no accusations, nothing broken',
            'The plan: questions, kit, roles, four sittings',
            'A scenario with real clues to work',
          ],
        },
      },
      { say: 'Here is the shape. A willing friend or family member, your scene-setter, stages a harmless mystery. You then work it with every skill from this class.' },
      { say: 'Example: the last slice of a cake has vanished. A mug is moved, a chair is out of place, a note is left, and two people tell part of the story.' },
      {
        say: 'You do the real steps: record the scene, collect and log the items, interview the two helpers, and write up what the evidence does and does not show.',
        board: {
          title: 'The four sittings',
          lines: [
            '13  Plan it (today)',
            '14  Work the scene and the interviews',
            '15  Check your work and find the holes',
            '16  Finish the case file and show it',
          ],
        },
      },
      {
        say: 'Ground rules come first. Everyone taking part agrees. Nobody is truly accused of anything. Nothing real is stolen, broken or hidden for long.',
        board: {
          title: 'Ground rules',
          lines: [
            'Everyone taking part agrees first',
            'Nobody is really accused of anything',
            'Nothing real is stolen, broken or hidden',
            'Only places you have permission to use',
          ],
        },
      },
      { say: 'Use a place you may use, like your own home. Never use anyone’s private space without asking. Take prints only from willing people.' },
      {
        check: {
          ask: 'Which setup is acceptable for the mock investigation?',
          replies: [
            'Taking a neighbor\'s real bike to see who notices',
            'Staging a missing cake slice at home with a willing family member',
            'Accusing a classmate of a pretend theft in front of others',
            'Entering a stranger\'s yard to sketch it',
          ],
          right: 1,
          why: 'Everyone has agreed, it is at home, and nothing real is harmed. The others involve real property, a real person\'s reputation or a place you have no right to enter.',
        },
      },
      {
        say: 'Plan like a detective: start with the questions the case must answer. For the cake: who was in the kitchen, when was it last seen, what was moved?',
        board: {
          title: 'The investigation plan',
          lines: [
            'Three questions the case must answer',
            'The kit: phone, tape, ruler, bags, pen, notebook',
            'Roles: you, the scene-setter, two witnesses',
            'A time for each of the four sittings',
            'A sealed envelope: the scene-setter\'s true story',
          ],
        },
      },
      { say: 'The sealed envelope is the answer key. The scene-setter writes what really happened and seals it. You do not open it until the very end.' },
      { say: 'The kit is cheap: a phone camera, a tape or ruler, paper bags and envelopes, tape, a pen, a notebook, and clean disposable gloves if you have them.' },
      {
        check: {
          ask: 'What is the sealed envelope for?',
          replies: [
            'To hide evidence from you forever',
            'To hold the true story, so you can compare your findings with it at the end',
            'To pay the witnesses',
            'To replace your notes',
          ],
          right: 1,
          why: 'You reach your conclusions from the evidence alone. Opening the envelope at the end shows how close you got and where you missed.',
        },
      },
      { say: 'Make the scenario rich enough: five or more items, one clue that points the wrong way, and two witnesses whose accounts differ in one detail.' },
      { say: 'The wrong-way clue is important. Real scenes have misleading signs. It teaches you to hold your conclusions loosely until the evidence agrees.' },
      { say: 'Write your plan down. A plan on paper keeps you honest later, because you can see what you meant to do and what you did.' },
      {
        code: {
          title: 'Write your plan summary',
          kind: 'write',
          prompt: 'Write four to six sentences: your staged scenario, who agreed to take part, the three questions you will answer, and when you will do the scene work, the check and the case file.',
          starter: 'I will investigate something with a friend.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says the helper agreed or gave permission', uses: '\\b(agreed|agrees|consent|permission|willing)\\b', flags: 'i' },
            { name: 'States questions to answer', uses: '\\b(question|questions|answer|who|when|what)\\b', flags: 'i' },
            { name: 'Mentions recording the scene (photo, sketch or log)', uses: '\\b(photo|photos|sketch|log|measure)\\b', flags: 'i' },
            { name: 'Mentions the case file or report', uses: '\\b(case file|report)\\b', flags: 'i' },
            { name: 'Gives timing (a day, sitting or date)', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|day|week|sitting|tomorrow|evening|afternoon)\\b', flags: 'i' },
          ],
          hints: [
            'Say what is staged, who agreed, and what you will find out.',
            'Name when you will work the scene, check your work and write the file.',
          ],
          solution: 'My brother agreed to stage a missing cake slice in our kitchen. I will answer three questions: who was in the kitchen, when the cake was last seen, and what was moved. On Saturday I will photograph and sketch the scene, log the items and interview two helpers. On Sunday evening I will check my work for gaps. By the next weekend I will finish the case file and show it to my brother.',
          review: 'Look for consent, three clear questions, the main steps of scene work, and a time for each sitting.',
          after: 'That is a real plan. Now you can be held to it, by yourself.',
        },
      },
      {
        note: {
          prompt: 'Describe your scenario in your own words: five items, the wrong-way clue and the two witnesses.',
          example: 'Cake gone; a moved mug, a chair out of place, a note, a smear on a plate; the wrong-way clue is a muddy shoe by the back door.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting: you work the scene. Bring your kit and your plan.' },
    ],
    recap: [
      'The project is a staged mock mystery, worked with the same steps as a real scene, then written up as a case file.',
      'Ground rules: everyone agrees, nobody is truly accused, nothing real is harmed, and you use only places you may use.',
      'The plan names the questions, the kit, the roles, four sittings and a sealed envelope with the true story.',
      'A good scenario has about five items, one misleading clue and two witnesses who differ in one detail.',
    ],
    words: [
      { term: 'scene-setter', means: 'the willing helper who stages the mock mystery and knows the true story' },
      { term: 'staged scenario', means: 'a harmless pretend event set up for practice' },
      { term: 'investigation plan', means: 'the written list of questions, kit, roles and timing for a case' },
      { term: 'misleading clue', means: 'a sign that seems to point one way but does not' },
      { term: 'answer key', means: 'the sealed true story, opened only at the end' },
    ],
    homework: {
      deed: 'Write your investigation plan and set up the staged mystery',
      how: '1. Ask a friend or family member to be your scene-setter, and tell them the ground rules.\n2. Have them stage the mystery at home (five or more items, one misleading clue) while you are out of the room, and seal the true story in an envelope.\n3. Ask two other willing helpers to be witnesses.\n4. Write your plan: three questions, kit list, roles, and a day for each of the four sittings.\nDo not work the scene yet. Keep the plan and a list of your kit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cj302-14',
    title: 'Project: work the scene and the witnesses',
    minutes: 13,
    goals: [
      'Work your staged scene in the right order and record every step',
      'Collect, package and log the items with a chain of custody',
      'Interview the helpers with open questions and a fair record',
    ],
    steps: [
      {
        say: 'Today you do the work. The scene is staged. Take your kit and your plan, and go through the steps in order, writing as you go.',
        board: {
          title: 'CJ 302 · Lesson 14: Do it',
          lines: [
            'Secure and log the scene',
            'Photograph wide to close, then sketch and measure',
            'Collect, package and log the items',
            'Interview the witnesses',
          ],
        },
      },
      { say: 'Start before you touch anything. Look from the doorway, note the time, the light and what is open or closed. Keep the helpers out of the room.' },
      {
        say: 'Mark a boundary. At home that may be a chair in the doorway or tape on the floor. Start a scene log with your name, the time and who comes in.',
        board: {
          title: 'Secure and log',
          lines: [
            'Note the time, light, open and closed doors',
            'Boundary: a chair or tape; keep helpers out',
            'Scene log: your name, times in and out',
            'Number the items before you photograph',
          ],
        },
      },
      {
        say: 'Photograph first. Wide shots from each corner, then mid-range of each item, then close-ups with a scale beside small items, camera held straight over.',
        board: {
          title: 'Photograph, then sketch',
          lines: [
            'Overall from each corner of the room',
            'Mid-range of each numbered item',
            'Close-ups with a scale, camera parallel to the item',
            'Sketch: two fixed points, a tape, a north arrow',
            'Write what each item is and where it was found',
          ],
        },
      },
      { say: 'Number the items with scraps of paper or sticky notes before you photograph them. The numbers tie the photos, the sketch and the bags together.' },
      {
        check: {
          ask: 'You are about to pick up the moved mug. What should already be done?',
          replies: [
            'Nothing; pick it up and look',
            'It should be photographed and measured on your sketch where it sits',
            'It should be washed',
            'It should be put back where you think it belongs',
          ],
          right: 1,
          why: 'Record an item before it moves. Once picked up, its position cannot be shown again, and the defense can say it was never where you claim.',
        },
      },
      {
        say: 'Then collect, fragile and perishable first. Use fresh gloves if you have them, a bag for each item, then seal, label and sign across the seal.',
        board: {
          title: 'Collect and log',
          lines: [
            'Fragile and perishable items first',
            'One bag for each item; paper for damp ones',
            'Seal, label, sign across the seal',
            'Custody log: item, who, time, where kept',
          ],
        },
      },
      { say: 'Start the custody log now. It names each item, who collected it, the time, and where it is kept. Keep the bags in one box only you can reach.' },
      {
        check: {
          ask: 'Where must an item\'s bag be listed in the custody log while you keep it at home?',
          replies: [
            'Nowhere; it is at home',
            'Only when it goes to a lab',
            'In the log, with where it is stored and who can reach it',
            'Only in the sketch',
          ],
          right: 2,
          why: 'Storage is custody. Writing where the bags are and who can reach them keeps every hour covered.',
        },
      },
      { say: 'Interviews come last, after the scene is recorded, each witness alone. Use PEACE: plan, explain, let them tell it, close, then check it.' },
      {
        lab: {
          title: 'Working the staged scene',
          at: 1,
          intro: 'Come over to the staged scene. Dale set a room like your kitchen: a moved mug, a chair, a note, a smear on a plate. Work it in order.',
          steps: [
            {
              do: 'Plan your first moves',
              ask: 'You arrive and look in. What comes first?',
              replies: [
                'Pick up the note to read it',
                'Note the time and light, start the scene log and take overall photos',
                'Start the interviews',
              ],
              right: 1,
              why: 'Record and secure before you touch. Overall photos and a scene log fix the scene as it was found.',
            },
            {
              do: 'Record the mug',
              see: 'You number the mug 3, photograph it wide, mid-range and close, with a scale beside it. Then you measure it from the west wall and the south wall and write it in your notes.',
            },
            {
              do: 'Package the plate',
              ask: 'The plate has a damp smear on it. How do you package it?',
              replies: [
                'Seal it wet in plastic',
                'Let it dry, then use a paper bag or a box; label and sign across the seal',
                'Wash the smear first',
              ],
              right: 1,
              why: 'Damp items dry first and go in paper or a box, since plastic traps moisture. Label it and sign across the seal.',
            },
            {
              do: 'Start the custody log',
              ask: 'What must the first line of the log say?',
              replies: [
                'Item 5, plate, collected by you at 4:10 PM, sealed, stored in your locked box',
                'Evidence collected',
                'Nothing until the lab asks',
              ],
              right: 0,
              why: 'It names the item, who, when, and where it is stored. Storage is custody too, so every hour is covered.',
            },
            {
              do: 'Ask the first question',
              ask: 'Which opener should you use with the first witness?',
              replies: [
                'You were in the kitchen at four, right?',
                'Tell me about your afternoon, from when you got home.',
                'Did you take the cake?',
              ],
              right: 1,
              why: 'It is open and says nothing about what you think. Let the witness tell it first, then clarify with narrower questions.',
            },
          ],
          record: 'In your own words: what did you record before you touched the first item?',
          after: 'That is the whole method. Slow, in order, and written down. Now do it at home.',
        },
      },
      { say: 'Record each account in the witness’s own words, with name, time and place. If you record audio, ask first. Write what they said, not what you think.' },
      { say: 'If two accounts differ, do not choose yet. Write both. The difference is a clue you will test against the physical evidence next sitting.' },
      { say: 'Stay fair. No one is truly suspected. Treat the helpers as you would real witnesses: politely, without pressure, and with a clear thanks at the end.' },
      {
        note: {
          prompt: 'List the first five things you will do when you walk in to work your own staged scene.',
          example: 'Note the time and light; start the scene log; overall photos; number the items; sketch with two fixed points.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting you test your own work and look for the holes, the way a prosecutor or a defense lawyer would.' },
    ],
    recap: [
      'Work the scene in order: look, note time and light, secure and log it, then photograph, sketch and measure.',
      'Number the items, record each before it moves, then collect fragile items first, one bag each, sealed and signed.',
      'Start a custody log at once, and cover every hour, including where the bags are stored.',
      'Interview each witness alone after the scene is recorded, with open questions, recording their words and keeping differences.',
    ],
    words: [
      { term: 'scene log', means: 'the list of who enters a scene and when' },
      { term: 'overall photograph', means: 'a wide shot that shows the whole scene and how items relate' },
      { term: 'item number', means: 'the number that links an item, its photos, its sketch mark and its bag' },
      { term: 'custody log', means: 'the record of who held each item, when, and where it was kept' },
      { term: 'account', means: 'a witness\'s own telling of what happened' },
    ],
    homework: {
      deed: 'Work your staged scene: record, collect, log and interview',
      how: '1. Walk in as planned: note time and light, start the scene log, then take overall, mid-range and close-up photos with a scale.\n2. Sketch the room with two fixed points and measurements.\n3. Collect each item into its own paper bag or envelope; seal, label and sign it, and start the custody log.\n4. Interview each witness alone with open questions and write down their words.\nKeep every photo, the sketch, the logs and the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cj302-15',
    title: 'Project: check your work and find the holes',
    minutes: 12,
    goals: [
      'Audit your own records for gaps, errors and inconsistencies',
      'Compare the witnesses with the physical evidence and a timeline',
      'State what your evidence shows, what it does not, and fix what you can',
    ],
    steps: [
      {
        say: 'A good investigator attacks her own work before anyone else does. Today you play the skeptic: prosecutor, defense lawyer and critic, all at once.',
        board: {
          title: 'CJ 302 · Lesson 15: Check it',
          lines: [
            'Audit the records: scene log, photos, sketch, custody',
            'Build a timeline and test the accounts',
            'Look for other explanations',
            'Fix what you can; say what you cannot',
          ],
        },
      },
      { say: 'Start with the records. Lay out the scene log, the notes, the photos, the sketch and the custody log. Do they all agree about what was where?' },
      {
        say: 'Use a checklist. Every item should have a number, a photo, a sketch mark, a bag, a custody entry and a note. A missing piece is a gap to fix or admit.',
        board: {
          title: 'The self-audit',
          lines: [
            'Every item: number, photo, sketch mark, bag, log line',
            'Times and initials on every entry',
            'Measurements agree between notes and sketch',
            'Anything corrected is crossed out and initialed',
            'Every hour of custody is covered',
          ],
        },
      },
      { say: 'If you find a gap, do not paper it over. Add a dated supplement: what you found, the true record, and how you know. Honesty beats a clean page.' },
      {
        check: {
          ask: 'You find an item with a bag and a photo but no sketch mark. What is the best fix?',
          replies: [
            'Draw it in now and pretend it was always there',
            'Add the mark with today\'s date and a note that it was added from the photo and notes',
            'Ignore it; one item is minor',
            'Remove the item from your list',
          ],
          right: 1,
          why: 'A dated, explained addition is honest and still useful. Backdating or deleting looks like hiding a mistake, which hurts trust in every other record.',
        },
      },
      { say: 'Now the timeline. Put every time on one line: cake last seen, each witness’s arrival and exit, your photo times. Then see where they clash.' },
      {
        say: 'Photo times are useful because they are stamped by the phone, not remembered. A witness\'s memory can be checked against them.',
        board: {
          title: 'Timeline test',
          lines: [
            'List every time: witnesses, photos, notes',
            'Mark who says what, and who can be checked',
            'Look for clashes and for gaps',
            'Resolve them with physical evidence if you can',
          ],
        },
      },
      {
        solve: {
          title: 'A timeline check',
          prompt: 'A witness says she left the kitchen at 7:45 PM and came back 50 minutes later. Your first photo, stamped 8:40 PM, shows her coat on the chair. By her own account, how many minutes before your photo did she come back?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'First work out when she came back: 7:45 plus 50 minutes.',
            'She came back at 8:35. Your photo was at 8:40.',
          ],
          solution: '7:45 PM + 50 minutes = 8:35 PM. The photo was at 8:40 PM, so she came back 5 minutes before it. Her coat in the photo fits her account.',
          after: 'Five minutes. The coat fits her story. When a photo and an account agree, your confidence grows.',
        },
      },
      { say: 'Gaps and clashes are normal. Real investigators find them in their own work all the time. What counts is that you find them first.' },
      { say: 'Look for other explanations. For each conclusion ask: what else could explain this? If you cannot name one, you may not have looked hard enough.' },
      { say: 'The muddy shoe by the back door might mean someone came in from outside, or it might have been there all morning. Evidence must tell them apart.' },
      {
        check: {
          ask: 'Your evidence shows the mug was moved. A friend says that proves who took the cake. What is the fair response?',
          replies: [
            'He is right: the mug proves it',
            'The mug shows something was moved, but not who took the cake; look for other evidence',
            'The mug proves nothing at all',
            'The witness must be lying',
          ],
          right: 1,
          why: 'Evidence has a limit. The moved mug tells you something happened in the room, not who did what. Say exactly what each piece shows and no more.',
        },
      },
      { say: 'Write two short lists. What your evidence shows. What it does not show. Keep each line plain and tied to an item number or an account.' },
      {
        say: 'Also check for bias. Did you decide early who did it, then look only for support? Argue the other side for five minutes; it often finds a missed clue.',
        board: {
          title: 'Guarding against bias',
          lines: [
            'Write your first theory down, then try to disprove it',
            'Ask: what would I see if I were wrong?',
            'Give each witness equal weight until evidence differs',
            'Ask a friend to read your notes cold',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why list what the evidence does not show, as well as what it does?',
          look: ['limit', 'overclaim', 'other explanation', 'fair', 'trust', 'defense'],
          model: 'Every piece of evidence has limits, and claiming more than it shows can wrongly convict or fall apart under cross-examination. Naming the limits keeps the case honest and shows what is still unknown.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last sitting: you finish the case file, open the envelope and show your work.' },
    ],
    recap: [
      'Audit your own records with a checklist: every item has a number, photo, sketch mark, bag, log line and note.',
      'Fix gaps with dated supplements; never backdate or delete a record to look cleaner.',
      'Build a timeline of witness times and stamped photo times, and use physical evidence to settle clashes.',
      'List what your evidence shows and what it does not, test other explanations, and guard against your own bias.',
    ],
    words: [
      { term: 'self-audit', means: 'a careful check of your own records for gaps and errors' },
      { term: 'timeline', means: 'all known times in one ordered line, used to test accounts' },
      { term: 'alternative explanation', means: 'another way the same evidence could have come about' },
      { term: 'overclaiming', means: 'saying evidence shows more than it really does' },
      { term: 'bias', means: 'a leaning that shapes what you look for and what you see' },
    ],
    homework: {
      deed: 'Audit your mock case: gaps, timeline and what the evidence shows',
      how: '1. Lay out your notes, photos, sketch and logs and tick the self-audit list for every item; write a dated supplement for each gap.\n2. Make a timeline of every time you have, including photo time stamps, and mark any clashes.\n3. Write two lists: what the evidence shows and what it does not, each line tied to an item or an account.\n4. Write one other explanation for your main conclusion and what would tell them apart.\nKeep the audit sheet, timeline and lists. Do not open the envelope yet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cj302-16',
    title: 'Project: finish it, show it and use it',
    minutes: 12,
    goals: [
      'Write the case report and assemble a complete case file',
      'Present your findings and compare them with the sealed answer',
      'Describe the project honestly on a résumé, portfolio or in an interview',
    ],
    steps: [
      {
        say: 'Last sitting. You have the evidence and the audit. Now you write it up, show it, open the envelope, and learn how to talk about it.',
        board: {
          title: 'CJ 302 · Lesson 16: Finish it',
          lines: [
            'The case report and the case file',
            'Presenting and the reveal',
            'Putting the project on a résumé',
            'What to learn next',
          ],
        },
      },
      { say: 'The case report is short: two or three pages. A reader should get the whole case in the first paragraph and find the detail behind it.' },
      {
        say: 'Open with a summary: what happened, what you did and what you conclude, and how sure you are. Then the sections. Plain words, facts first.',
        board: {
          title: 'The case report',
          lines: [
            'Summary: what, what you did, what you conclude',
            'The scene: how you found it and recorded it',
            'The evidence: each item and its custody',
            'The accounts: each witness, in their words',
            'Findings and limits; what you would do next',
          ],
        },
      },
      { say: 'Write findings as a chain: this item shows this, so this is likely. Tie every claim to an item number or a witness. Then say what is still unknown.' },
      {
        check: {
          ask: 'Which sentence best belongs in a findings section?',
          replies: [
            'It is obvious that my brother did it',
            'Item 3, a mug, was moved, as photographed; this does not show who moved it',
            'I feel the witness is lying',
            'Everyone knows who took it',
          ],
          right: 1,
          why: 'It is tied to an item and a record, and it states the limit. The others are opinion or feeling with nothing behind them.',
        },
      },
      { say: 'Then the case file, in order: an index, summary, report, notes, photos, sketch, scene log, custody log, interview notes, audit and supplements.' },
      { say: 'A real file goes to a prosecutor; yours goes to your scene-setter. Make it clear, complete and fair, leaving out nothing that hurts your theory.' },
      {
        say: 'Now present it in five minutes: the summary, one photo and the sketch, the custody chain, and what the evidence shows and does not show.',
        board: {
          title: 'The five-minute presentation',
          lines: [
            'The question and your conclusion, in two sentences',
            'The scene: one photo and the sketch',
            'The evidence and its custody',
            'The witnesses and the clash between them',
            'What you do not know',
          ],
        },
      },
      { say: 'Then the reveal. The scene-setter opens the envelope. Compare. What did you get right? What did you miss, and why? A miss is the most useful part.' },
      { say: 'Write down two lessons from the reveal. Maybe you trusted a misleading clue, or missed a witness’s mistake. Those lessons go with you to real work.' },
      {
        check: {
          ask: 'The envelope shows that you reached the wrong conclusion. What is the best use of it?',
          replies: [
            'Hide it so the file looks better',
            'Hide the mistake and redo it',
            'Add a short note on what the evidence really showed and what led you astray',
            'Throw the file away',
          ],
          right: 2,
          why: 'A recorded lesson is real learning. Investigators grow by studying what went wrong, and an honest note makes the file worth more, not less.',
        },
      },
      { say: 'Now using it. A project like this belongs on a résumé under Projects or in a portfolio. It is practice, not a job, so label it honestly.' },
      {
        say: 'Say what you did with action words and a number. Do not call yourself an investigator or examiner. You are a student who ran a documented mock case.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Put it under Projects, as a personal or class project',
            'Start with a verb: documented, photographed, logged',
            'Add numbers: items logged, witnesses interviewed',
            'Never claim a job or a license you do not hold',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for the Projects section: start with an action verb, name what you documented, and give at least one number. No claims of a job or title.',
          starter: 'I was responsible for doing a mock investigation.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Fifteen to forty words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^(Planned|Documented|Photographed|Investigated|Logged|Created|Wrote|Built|Organized|Sketched|Led|Completed|Designed|Recorded)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No job or title claims', lacks: '\\b(detective|forensic examiner|certified|police officer|responsible for)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Documented, Photographed or Logged.',
            'Count something: items logged, witnesses interviewed, pages written.',
          ],
          solution: 'Planned and documented a staged mock investigation: photographed and sketched the scene to scale, logged 6 evidence items with chain of custody, interviewed 2 witnesses, and wrote a 3-page case file.',
          review: 'Look for an action verb, real numbers, a plain description and no overclaiming.',
          after: 'Honest, specific and numbered. That line will hold up in an interview.',
        },
      },
      { say: 'In an interview, tell it as a short story: the goal, what you did, one thing that went wrong and what you learned. Employers like honest learning.' },
      {
        say: 'What next? Many police departments run citizen academies. Colleges teach forensic science and criminal justice. Agencies post what a scene tech needs.',
        board: {
          title: 'Where to go from here',
          lines: [
            'Citizen police academies and ride-along programs',
            'College: criminal justice, forensic science, a lab science',
            'Check each agency\'s own requirements for scene techs',
            'Civilian and sworn jobs differ; ask which a role is',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the 30-second story of your project: the goal, one thing that went wrong, and what you learned.',
          example: 'I staged a mock case at home, my sketch had a missing mark, and I learned to check every item against my log.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That completes the class. You can run a scene, keep evidence honest, read a lab result and write it up. Take the file with you.' },
    ],
    recap: [
      'The case report opens with a summary, then the scene, the evidence, the accounts, the findings, their limits and what comes next.',
      'Tie every claim to an item or a witness, assemble the file in order, and treat your reader fairly.',
      'Present in five minutes, then open the envelope and write down what you missed and why.',
      'On a résumé, list it as a project with a verb and numbers, never claim a title, and tell it as an honest story.',
    ],
    words: [
      { term: 'case report', means: 'a short written summary of what happened, what was found and what it shows' },
      { term: 'findings', means: 'the conclusions the evidence supports, with their limits' },
      { term: 'case file index', means: 'the list at the front of a file that tells where everything is' },
      { term: 'reveal', means: 'opening the sealed true story to compare it with your findings' },
      { term: 'portfolio', means: 'a collection of your work shown to others' },
    ],
    homework: {
      deed: 'Finish your case file, present it, open the envelope and write your résumé line',
      how: '1. Write a two to three page case report: summary, scene, evidence and custody, accounts, findings with limits.\n2. Put the file in order with an index.\n3. Present it in five minutes to your scene-setter, then open the envelope together and write two lessons.\n4. Write your résumé line and a 30-second story.\nKeep the file and the line.',
      link: 'https://www.fbi.gov/services/laboratory',
    },
  },
];

export const EXAM = [
  {
    ask: 'An officer arrives at a scene and finds an injured person who is still breathing. What comes first?',
    replies: [
      'Medical aid for the victim',
      'Photographing the whole room',
      'Collecting the weapon',
      'Interviewing witnesses',
    ],
    right: 0,
    why: 'Saving a life comes before preserving evidence. Any changes made to give aid are written down.',
  },
  {
    ask: 'Why does the first officer keep the perimeter wide and the scene log strict?',
    replies: ['To slow the investigation down', 'To keep reporters away only', 'To please the defense lawyer', 'Because each person entering can add or remove traces'],
    right: 3,
    why: 'Locard\'s principle says every contact leaves a trace. A wide perimeter and a log limit contamination and record who was there.',
  },
  {
    ask: 'In a close-up photograph of a footprint, where should the scale go?',
    replies: [
      'Held above the print',
      'Beside the print on the same surface',
      'Under the print',
      'Anywhere in the room',
    ],
    right: 1,
    why: 'A scale beside the print on the same plane lets the image be measured later. Take one photo with and one without.',
  },
  {
    ask: 'A cartridge case is 9 feet from the west wall and 12 feet from the south wall, at a right angle. How far is it from the southwest corner?',
    replies: ['10 feet', '12 feet', '21 feet', '15 feet'],
    right: 3,
    why: 'The straight line is the hypotenuse: the square root of 9² + 12² = 81 + 144 = 225, which is 15 feet.',
  },
  {
    ask: 'A damp, stained jacket is collected from a scene. How should it be packaged?',
    replies: [
      'Air-dried, then in a paper bag, sealed and labeled',
      'Sealed in plastic at once',
      'Rinsed, then bagged',
      'Placed in the same bag as other items',
    ],
    right: 0,
    why: 'Damp items dry first and go in paper, since plastic traps moisture and spoils biological evidence. Each item is packaged alone.',
  },
  {
    ask: 'What does a break in the chain of custody mainly allow the defense to argue?',
    replies: [
      'That the crime did not happen',
      'That the evidence could have been changed or contaminated',
      'That the lab made a math error',
      'That the judge is biased',
    ],
    right: 1,
    why: 'A gap lets the defense say no one can show what happened to the item. A judge may still allow it, but it is weakened.',
  },
  {
    ask: 'A fingerprint has ridges that curve around a center, with two deltas. Which pattern is it?',
    replies: ['Loop', 'Arch', 'Whorl', 'A ridge ending'],
    right: 2,
    why: 'Circular ridges with two deltas are a whorl. Loops have one delta and arches have none.',
  },
  {
    ask: 'A DNA profile from a doorknob matches a suspect. What is the fair conclusion?',
    replies: [
      'He committed the crime',
      'He was at the scene at the time of the crime',
      'The DNA is his; when and how it got there needs other evidence',
      'The DNA test must be wrong',
    ],
    right: 2,
    why: 'DNA shows whose it is. It cannot say when it was left, how it got there or why, so other evidence must answer those.',
  },
  {
    ask: 'A man is held in a locked room and told he cannot leave. An officer begins to question him about a crime. What must happen first?',
    replies: [
      'Nothing is required',
      'He must be taken before a grand jury',
      'A DNA sample must be taken',
      'The Miranda warnings must be given',
    ],
    right: 3,
    why: 'Custody plus interrogation requires the Miranda warnings before questioning begins.',
  },
  {
    ask: 'Which of these is the best opening question for a witness?',
    replies: [
      'You saw a man in a blue jacket, didn\'t you?',
      'Was the car red?',
      'Tell me everything you saw, in your own words.',
      'Isn\'t it true you were at the corner at nine?',
    ],
    right: 2,
    why: 'An open question lets the witness give his own account. The others suggest answers and can shape his memory.',
  },
  {
    ask: 'A sketch uses a scale of 1 inch = 5 feet. A wall is 30 feet long. How long is the wall on the drawing?',
    replies: [
      '150 inches',
      '35 inches',
      '6 inches',
      '25 inches',
    ],
    right: 2,
    why: 'Divide the real length by the feet each inch stands for: 30 ÷ 5 = 6 inches. Multiplying gives 150, the common slip.',
  },
  {
    ask: 'A scene holds a loose hair, a damp shirt, a glass and a fired cartridge case. Which are collected first?',
    replies: [
      'The hair and the damp shirt, the most fragile',
      'The glass, since it is the largest',
      'The cartridge case, since it is dangerous',
      'Whichever the detective points at first',
    ],
    right: 0,
    why: 'Fragile and perishable items go first, since they can blow away or break down. Sturdy items can wait once they are photographed.',
  },
  {
    ask: 'A custody log shows a knife sealed at 2:10 PM and next received at 5:40 PM, with nothing between. What is the problem?',
    replies: [
      'None; the times are in order',
      'The knife should have been washed',
      'The seal was too tight',
      'Over three hours are unaccounted for, which lets the defense question the item',
    ],
    right: 3,
    why: 'Custody includes storage. A silent gap lets the defense ask who had it and whether it changed, so storage and access belong in the log.',
  },
  {
    ask: 'A DNA profile occurs in 1 in 100,000 people. About how many in a city of 500,000 would match by chance?',
    replies: [
      'None, since it is so rare',
      'About 5',
      'About 50',
      'Exactly 1',
    ],
    right: 1,
    why: '500,000 ÷ 100,000 = 5. A rare profile can still fit several people in a large population, so other evidence must tie one person to the scene.',
  },
  {
    ask: 'Which opening question best suits a witness to a car theft?',
    replies: [
      'The thief wore a dark hoodie, right?',
      'Did you see his face?',
      'Tell me what you saw from when you first noticed the car.',
      'It happened around nine, correct?',
    ],
    right: 2,
    why: 'It is open and suggests nothing, so the account is the witness\'s own. The others suggest an answer or allow only yes or no.',
  },
  {
    ask: 'Which sentence belongs in an incident report narrative?',
    replies: [
      'Glass from the back door lay on the kitchen floor inside the house.',
      'The burglar was clearly a drug user.',
      'It was probably the neighbor.',
      'The man is obviously a repeat offender.',
    ],
    right: 0,
    why: 'It states what the officer saw. The others are guesses or labels with no evidence behind them, and they weaken the report in court.',
  },
  {
    ask: 'Officers arrest a man and take his phone. What do they generally need before searching the phone\'s contents?',
    replies: [
      'Nothing, since he was arrested',
      'The phone company\'s permission',
      'A sworn statement from the man',
      'A search warrant from a judge',
    ],
    right: 3,
    why: 'In Riley v. California (2014), the Supreme Court held that police generally need a warrant to search an arrested person\'s phone. Secure it, then ask a judge.',
  },
  {
    ask: 'A witness told a detective the burglar was much shorter than the suspect. What should the detective do?',
    replies: [
      'Leave it out because it weakens the case',
      'Record it and tell the prosecutor, who must consider disclosing it',
      'Wait to see if the defense asks',
      'Ask the witness to change the account',
    ],
    right: 1,
    why: 'Evidence favorable to the accused must be disclosed (Brady v. Maryland, 1963). Detectives give the prosecutor everything, including what hurts the case.',
  },
  {
    ask: 'In the mock-investigation project, which setup is acceptable?',
    replies: [
      'A willing family member stages a harmless mystery at home, and everyone agrees to the ground rules first',
      'You take a neighbor\'s bike to see who notices',
      'You accuse a classmate in front of others',
      'You enter a stranger\'s yard to sketch it',
    ],
    right: 0,
    why: 'Everyone has agreed, it is at home and nothing real is harmed. The others involve real property, a real reputation, or a place you have no right to enter.',
  },
  {
    ask: 'Your evidence shows a mug was moved. A friend says this proves who took the cake. What is the fair reply?',
    replies: [
      'He is right; the mug proves it',
      'The mug shows something was moved, not who did it; look for other evidence',
      'The mug proves nothing at all',
      'The witness must be lying',
    ],
    right: 1,
    why: 'Each piece of evidence has limits. The mug shows a change in the room, not who made it. Say what an item shows, and no more.',
  },
];
