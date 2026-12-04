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
];
