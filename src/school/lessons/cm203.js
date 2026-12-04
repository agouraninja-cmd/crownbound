// CM 203 — Construction Safety (OSHA). Professor Remy Thibodeaux, the Site, in
// the Builders' Yard at Keystone. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm203-1',
    title: 'OSHA, your rights and the Focus Four',
    minutes: 12,
    goals: [
      'Say what OSHA is and where its construction rules live',
      'State a worker’s rights and an employer’s main duties',
      'Name the Focus Four hazards and a control for each',
    ],
    steps: [
      {
        say: `Welcome to Construction Safety. I have one rule for every job I run: everybody goes home. This class is how you keep it.`,
        board: {
          title: 'OSHA, Rights and the Focus Four',
          lines: [
            'What OSHA is, and where its rules live',
            'Your rights as a worker',
            'The employer’s duties',
            'The Focus Four hazards',
          ],
        },
      },
      { say: `OSHA is the Occupational Safety and Health Administration, in the U.S. Department of Labor. Congress created it in 1970 to enforce safety law.` },
      {
        say: `Construction has its own rulebook. Renata can quote it: Part 1926. Most other workplaces follow Part 1910.`,
        board: {
          title: 'Where the rules live',
          lines: [
            'Construction: 29 CFR Part 1926',
            'General industry: 29 CFR Part 1910',
            'General Duty Clause: a safe workplace, even with no rule',
            'Many states run their own OSHA plan',
            'A state plan must be as effective as federal OSHA',
          ],
        },
      },
      { say: `Sites often ask for an OSHA 10-hour card, and supervisors for the 30-hour. It shows you took the course; it is not a license. Some states require it.` },
      { say: `See the hard hats on the shelf? They became a job-site rule on big bridges in the 1930s. Most safety rules have a story like that: somebody got hurt.` },
      { say: `You have rights under the law. A workplace free of known serious hazards. Training you can understand. Protective equipment your employer pays for.` },
      {
        say: `Those are the main ones. There are a few more, and they all come down to this: you may speak up without being punished.`,
        board: {
          title: 'Your rights',
          lines: [
            'A workplace free of known serious hazards',
            'Training in a language you understand',
            'Protective equipment paid for by the employer',
            'Ask OSHA to inspect; file a complaint; see injury records',
            'No punishment for using these rights',
          ],
        },
      },
      { say: `Protective equipment is free to you, with a few exceptions, like ordinary safety-toe boots you can wear off the job. Ask your employer, don’t guess.` },
      { say: `It is illegal to fire or punish you for raising a safety concern. If it happens, you generally have only 30 days to complain to OSHA. Do not wait.` },
      {
        check: {
          ask: `Dana tells her foreman the scaffold has no guardrail. He says, “Then you’re off this crew.” What is the situation?`,
          replies: [
            `Legal. A foreman can remove anyone from a crew.`,
            `Legal, because she is new.`,
            `Illegal. It is retaliation, and she can complain to OSHA, within 30 days.`,
            `Illegal only if she has a union card.`,
          ],
          right: 2,
          why: `Punishing a worker for raising a safety problem is retaliation, and it protects every worker, union or not. The deadline to complain is short, usually 30 days.`,
        },
      },
      {
        say: `Now the employer’s side. The duties are plain: find hazards, fix them, train workers before they meet them, and keep records.`,
        board: {
          title: 'The employer’s duties',
          lines: [
            'Find and fix hazards: inspect the work',
            'Train workers before the hazard',
            'Provide protective equipment and guards',
            'Keep records of injuries; post the OSHA poster',
            'Report a death within 8 hours',
          ],
        },
      },
      { say: `A death must be reported to OSHA within 8 hours. A hospital admission, amputation or loss of an eye: within 24 hours. The number is 1-800-321-OSHA.` },
      { say: `On a site with many companies, OSHA can cite the employer that created a hazard, the one exposed to it, the one who must fix it, or the one in charge.` },
      { say: `You will hear “competent person” all week. It means someone who spots hazards and has authority to stop work and fix them. It is a power, not a title.` },
      { pause: `Any questions so far? Rights and duties are worth getting straight now, because we build on them all week.` },
      {
        say: `Four hazards are behind more than half of construction deaths: falls, struck-by, caught-in or between, and electrocution. We call them the Focus Four.`,
        board: {
          title: 'The Focus Four',
          lines: [
            'Falls: guardrails, harnesses, covers on holes',
            'Struck-by: hard hats, spotters, stay out from under loads',
            'Caught-in/between: trench protection, guards, lockout',
            'Electrocution: GFCIs, stay clear of power lines',
          ],
        },
      },
      {
        say: `Every control sits on a ladder. Best is to remove the hazard. Last is protective gear. People forget that gear is the last line, not the first.`,
        board: {
          title: 'Hierarchy of controls',
          lines: [
            '1. Eliminate the hazard',
            '2. Substitute something safer',
            '3. Engineering: guards, rails, water on the saw',
            '4. Administrative: training, rules, schedules',
            '5. Protective equipment (PPE)',
          ],
        },
      },
      {
        check: {
          ask: `Dust flies when a crew cuts concrete block. Which control is strongest?`,
          replies: [
            `Water fed onto the saw blade`,
            `A dust mask for everyone`,
            `Rotate workers every hour`,
            `A sign that reads Dust Area`,
          ],
          right: 0,
          why: `Water on the blade stops the dust at the source: an engineering control. A mask is the last line. Rotating people only shares the exposure. A sign does nothing to the dust.`,
        },
      },
      {
        lab: {
          title: 'Sorting hazards at the table',
          at: 0,
          intro: `Come to the demonstration table. Renata has laid out four photo cards from real jobs. Name the hazard on each.`,
          steps: [
            {
              do: 'Turn over the first card',
              ask: 'A worker stands at an open roof edge, no harness, tied to nothing. Which Focus Four hazard?',
              replies: ['Falls', 'Struck-by', 'Electrocution'],
              right: 0,
              why: `A fall from a roof edge is the first hazard on the list, and the leading killer in construction.`,
            },
            {
              do: 'Turn over the second card',
              ask: 'A trench wall slumps toward a worker standing in the bottom. Which hazard?',
              replies: ['Caught-in or between', 'Falls', 'Struck-by'],
              right: 0,
              why: `The soil traps and crushes him: caught-in or between. A cave-in is the classic case.`,
            },
            {
              do: 'Turn over the third card',
              ask: 'A loader backs up with no spotter, and a worker is walking behind it. Which hazard?',
              replies: ['Electrocution', 'Struck-by', 'Falls'],
              right: 1,
              why: `A moving vehicle hits him: struck-by. A spotter and a backup alarm are the controls.`,
            },
            {
              do: 'Turn over the fourth card',
              ask: 'A frayed extension cord lies in a puddle on the slab. Which hazard?',
              replies: ['Struck-by', 'Caught-in or between', 'Electrocution'],
              right: 2,
              why: `Damaged insulation plus water is the way people are electrocuted. Take the cord out of service and use a GFCI.`,
            },
            {
              do: 'Pick the strongest control for card one',
              ask: 'For the roof edge, which control is best?',
              replies: ['A guardrail along the edge', 'A warning to be careful', 'A harness for one worker'],
              right: 0,
              why: `A guardrail protects everyone and needs nothing from them. A harness depends on being worn and tied off right.`,
            },
          ],
          record: `In your own words: why is protective gear the last control on the ladder and not the first?`,
          after: `Four photos, four hazards. Learn to see them that fast and you are already safer than most.`,
        },
      },
      {
        note: {
          prompt: `Write three of your rights as a worker, and one thing an employer must do.`,
          example: `I can get training I understand. I can get my protective equipment at no cost. I can complain to OSHA without being punished. The employer must find and fix hazards.`,
        },
      },
      { say: `Next time: falls. Falls are the biggest killer on the list, and the rules for them are exact.` },
    ],
    recap: [
      'OSHA, part of the U.S. Department of Labor, enforces safety law. Construction work follows 29 CFR Part 1926.',
      'You have the right to training you understand, a safe workplace, free protective equipment and to complain without punishment.',
      'Employers must find and fix hazards, train, keep records and report a death within 8 hours or a hospital admission within 24.',
      'The Focus Four are falls, struck-by, caught-in or between, and electrocution. Controls run from eliminating the hazard to protective gear last.',
    ],
    words: [
      { term: 'OSHA', means: 'the federal agency that sets and enforces workplace safety rules' },
      { term: 'competent person', means: 'someone who can spot hazards and has authority to stop work and fix them' },
      { term: 'Focus Four', means: 'falls, struck-by, caught-in or between, and electrocution: the hazards behind most construction deaths' },
      { term: 'hierarchy of controls', means: 'the ranking of controls from eliminating a hazard down to protective gear' },
      { term: 'retaliation', means: 'punishing a worker for raising a safety concern, which is illegal' },
      { term: 'PPE', means: 'personal protective equipment: hard hat, glasses, gloves, harness and the like' },
    ],
    homework: {
      deed: 'Look up your rights and the reporting numbers',
      how: 'Read OSHA’s page on worker rights at osha.gov. Then look for an OSHA poster at a real workplace or print one. On paper, write the number to call (1-800-321-OSHA), the 8-hour rule for a death, and the 24-hour rule for a hospital admission.',
      link: 'https://www.osha.gov/workers',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm203-2',
    title: 'Falls: ladders, scaffolds, edges and harnesses',
    minutes: 13,
    goals: [
      'State when construction fall protection is required',
      'Set up and use a ladder correctly, and spot a bad setup',
      'Name the parts of a personal fall arrest system and what each does',
    ],
    steps: [
      {
        say: `Falls are the leading cause of death in construction. Today we learn the heights, the systems and the rules, down to the inch.`,
        board: {
          title: 'Falls',
          lines: [
            'The height rules: 6 feet, 10 feet',
            'Guardrails and hole covers',
            'Personal fall arrest: A, B, C',
            'Ladders and scaffolds',
          ],
        },
      },
      {
        say: `In construction, anyone at an unprotected edge six feet or more above a lower level must be protected. General industry says four.`,
        board: {
          title: 'Height rules',
          lines: [
            '6 ft: edges, holes, leading edges',
            '10 ft: on a scaffold',
            'Any height: above dangerous equipment',
            'Ladder or stairs for a step of 19 inches or more',
          ],
        },
      },
      { say: `Those are legal minimums. A fall from less than six feet can still kill. A good supervisor treats the number as a floor, not a target.` },
      { say: `Three ways to protect a worker at an edge: guardrails, safety nets, or a personal fall arrest system. Guardrails come first when you can build them.` },
      {
        say: `A guardrail works with no effort from the worker. That is why it ranks above a harness. Here are the numbers.`,
        board: {
          title: 'Guardrail system',
          lines: [
            'Top rail: 42 inches high, plus or minus 3',
            'Midrail halfway between top rail and floor',
            'Top rail must hold 200 pounds, out or down',
            'Toeboard 3½ inches high if things could fall on people',
          ],
        },
      },
      { say: `Holes are fall hazards too. Cover every one, secure the cover, mark it HOLE or COVER, and build it to carry twice the load that could cross it.` },
      {
        check: {
          ask: `A top rail on a deck edge measures 36 inches above the floor. Is that acceptable?`,
          replies: [
            `Yes, 36 inches is the standard height.`,
            `No. It must be 42 inches, plus or minus 3.`,
            `Yes, if there is also a midrail.`,
            `No. It must be exactly 48 inches.`,
          ],
          right: 1,
          why: `The top rail must be 39 to 45 inches high. At 36 it is too low: a tall worker could tip over it. A midrail does not fix a short top rail.`,
        },
      },
      {
        say: `When rails are not practical, a worker wears a personal fall arrest system. Remember it as A, B, C: anchor, body harness, connector.`,
        board: {
          title: 'Personal fall arrest: A-B-C',
          lines: [
            'A  Anchorage: holds 5,000 lb per worker',
            'B  Body harness: full body, never a belt',
            'C  Connector: lanyard or lifeline with shock absorber',
            'Free fall of 6 feet at most',
            'Never hit a lower level',
          ],
        },
      },
      { say: `The shock absorber keeps the stop gentle. With a harness, the force on your body is limited to 1,800 pounds. A bare rope would break your back.` },
      { say: `Hanging in a harness is dangerous too. Blood pools in the legs and a person can black out. Plan the rescue before anyone ties off.` },
      {
        check: {
          ask: `A worker clips his lanyard to a guardrail post. What is wrong with that?`,
          replies: [
            `Nothing. A post is a solid anchor.`,
            `A lanyard cannot clip to anything but steel.`,
            `A guardrail is not built to hold a falling person.`,
            `He should have used a rope instead.`,
          ],
          right: 2,
          why: `Anchors must hold 5,000 pounds. A guardrail post is built for a 200-pound push, so it could fail and take him with it.`,
        },
      },
      {
        say: `Now ladders. They look harmless and they put thousands of people in the hospital. A few rules cover most of the trouble.`,
        board: {
          title: 'Ladder setup',
          lines: [
            'Inspect before use: rungs, rails, feet',
            '1 foot out for every 4 feet of ladder to the top support',
            'Rails reach 3 ft above the landing',
            'Three points of contact; carry tools on a belt',
            'Never use the top step of a stepladder',
          ],
        },
      },
      {
        solve: {
          title: 'Where do the feet go?',
          prompt: 'A straight ladder rests against a wall. The length of ladder from its feet to the point where it touches the wall is 16 feet. Using the 1-to-4 rule, how far from the wall should the feet be set?',
          answer: 4,
          unit: 'feet',
          hints: [
            'The rule: one foot out for every four feet of ladder length.',
            '16 feet of ladder divided by 4.',
          ],
          solution: '16 ft of ladder ÷ 4 = 4 ft. Set the feet 4 feet from the wall. Closer than that and the ladder is too steep and can tip backward; farther and the feet can slide out.',
          after: 'Four feet. Amos counts it off in his boot lengths. Find your own rule, then check it with a tape.',
        },
      },
      { say: `A ladder or stairs must be there wherever there is a step up or down of 19 inches or more and no ramp. Crews that skip it climb on stacked block.` },
      { say: `Scaffolds have their own rules. Fall protection starts at 10 feet. Platforms must be fully planked. A scaffold must hold four times its heaviest load.` },
      { say: `A competent person inspects the scaffold before every shift. If a brace is missing or the platform has a gap, nobody climbs until it is fixed.` },
      {
        lab: {
          title: 'The open edge on the house frame',
          at: 1,
          intro: `Come to the house frame. The second-floor joists are down, the deck is not on, and the edge is open. Renata wants your call.`,
          steps: [
            {
              do: 'Measure the drop to the slab',
              ask: 'The edge is 9 feet above the slab. Is fall protection required?',
              replies: ['No, it is under 10 feet', 'Yes, it is over 6 feet', 'Only if it rains'],
              right: 1,
              why: `Construction fall protection starts at 6 feet. The 10-foot rule is for scaffolds, not edges.`,
            },
            {
              do: 'Pick the first protection to install',
              ask: 'Which goes in first?',
              replies: ['A guardrail along the edge', 'Harnesses for everyone', 'A hazard sign'],
              right: 0,
              why: `Guardrails protect everyone at once and need nothing from them. Harnesses are for what rails can’t cover.`,
            },
            {
              do: 'Look at the ladder Amos set up',
              see: 'It leans against the edge. The top of the rails sits flush with the deck, and its feet are only a foot from the wall. Renata frowns.',
            },
            {
              do: 'Say what is wrong',
              ask: 'What are the two problems with the ladder?',
              replies: [
                'Rails should reach 3 ft above the landing, and it is too steep',
                'It is too long, and it is wood',
                'The feet are too far out, and it has no sign',
              ],
              right: 0,
              why: `Rails must stand 3 feet above the landing so you have something to grab, and the feet must be 1 foot out for every 4 feet of ladder.`,
            },
            {
              do: 'Fix the ladder',
              see: 'Amos lengthens it so the rails stand 3 feet above the deck, then moves the feet out. “Now I can grab it, stepping off,” he says.',
            },
          ],
          record: `In your own words: what are two things you would check before climbing any ladder?`,
          after: `That is the walk Renata makes every morning. Edges, holes, ladders. The same three things.`,
        },
      },
      {
        explain: {
          ask: `Explain how a personal fall arrest system works, and why a guardrail is better when you can use one.`,
          look: ['anchor', 'harness', 'lanyard', 'guardrail', 'stop'],
          model: 'A personal fall arrest system has an anchor that holds 5,000 pounds, a full-body harness and a connector with a shock absorber. It stops a fall that has already begun. A guardrail keeps the fall from happening and needs nothing from the worker.',
        },
      },
      { pause: `Any questions on ladders or harnesses? Ask now. Nobody gets a second chance at the roof edge.` },
    ],
    recap: [
      'Construction fall protection starts at 6 feet at an edge, and at 10 feet on a scaffold. Holes need secured, marked covers.',
      'Guardrails (top rail 42 inches plus or minus 3, with a midrail) come first. A fall arrest system is anchor, full-body harness and connector.',
      'Anchors hold 5,000 pounds per worker. Free fall is limited to 6 feet, and a rescue plan is ready before work begins.',
      'A ladder sits 1 foot out per 4 feet of length, with rails 3 feet above the landing. A competent person inspects scaffolds each shift.',
    ],
    words: [
      { term: 'guardrail system', means: 'a top rail, midrail and posts that keep a person from falling over an edge' },
      { term: 'personal fall arrest system', means: 'anchor, full-body harness and connector that stop a fall already begun' },
      { term: 'anchorage', means: 'the secure point a lanyard attaches to, rated for 5,000 pounds per worker' },
      { term: 'lanyard', means: 'the short line or strap that links the harness to the anchor' },
      { term: 'leading edge', means: 'the edge of a floor or roof that moves as the work goes up' },
      { term: 'free fall', means: 'the distance a person falls before the arrest system takes up the load' },
    ],
    homework: {
      deed: 'Inspect a ladder and check its setup with a tape',
      how: 'Find a ladder at home, school or work. Read its label for the duty rating. Check the rungs, rails and feet. Lean it against a wall (do not climb) and measure the feet from the wall. For a 12-foot length, the feet go 3 feet out. Write down what you found.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm203-3',
    title: 'Trenches, struck-by, caught-between and electricity',
    minutes: 14,
    goals: [
      'Say when a trench needs protection and name the three protective systems',
      'Name controls for struck-by and caught-in or between hazards',
      'Explain GFCIs, power line clearance and lockout',
    ],
    steps: [
      {
        say: `Three of the Focus Four in one sitting. We start in the ground, where people die in seconds and the rules are simple.`,
        board: {
          title: 'The other three',
          lines: [
            'Trenches: caught-in',
            'Struck-by and caught-between',
            'Electrical',
            'Control for each',
          ],
        },
      },
      { say: `Soil is heavy. A cubic foot can weigh about 100 pounds, so one cubic yard can weigh more than a ton. A person buried by it cannot breathe.` },
      {
        say: `Here are the trench rules. Copy them exactly. They are in every OSHA 10- and 30-hour course and, more important, on the job.`,
        board: {
          title: 'Trench rules',
          lines: [
            'Protective system at 5 feet deep, unless solid rock',
            'Competent person inspects daily and after rain',
            'Ladder or ramp within 25 feet of travel, if 4 ft or deeper',
            'Spoil pile and tools at least 2 feet from the edge',
            '20 feet or deeper: a registered engineer designs it',
          ],
        },
      },
      { say: `Under five feet is not automatically safe. If the competent person sees a sign of a cave-in, the trench needs protection at any depth.` },
      {
        say: `There are three protective systems. Pick the one that fits the soil and the job.`,
        board: {
          title: 'Protective systems',
          lines: [
            'Sloping: cut the walls back at an angle',
            'Shoring: braces and rails hold the walls up',
            'Shielding: a trench box protects the crew inside it',
            'The soil type decides how steep a slope can be',
          ],
        },
      },
      { say: `Soil comes in types. Type A is the firmest, like stiff clay. Type C is the worst: loose sand, gravel, or anything wet. If unclassified, assume Type C.` },
      {
        say: `Slopes are written horizontal to vertical. The looser the soil, the farther back you must lay the wall.`,
        board: {
          title: 'Maximum slopes (to 20 ft deep)',
          lines: [
            'Type A: ¾ : 1   (about 53 degrees)',
            'Type B: 1 : 1   (45 degrees)',
            'Type C: 1½ : 1  (about 34 degrees)',
            'Example: Type B, 8 ft deep → 8 ft out each side',
          ],
        },
      },
      {
        solve: {
          title: 'How wide is the top of the trench?',
          prompt: 'A trench is 6 feet deep, dug in soil nobody classified, so you treat it as Type C and slope both walls at 1½ to 1. The bottom is 3 feet wide. How wide is the trench at the top?',
          answer: 21,
          unit: 'feet',
          hints: [
            'Each wall runs out 1½ feet for every foot of depth: 6 × 1.5.',
            'That is 9 feet on each side. Add both sides to the 3-foot bottom.',
          ],
          solution: 'Each side runs out 6 ft × 1.5 = 9 ft. Top width = 3 + 9 + 9 = 21 ft. That is a lot of ground to open for a six-foot trench, which is why crews use a trench box in tight places.',
          after: 'Twenty-one feet for a six-foot hole. Now you see why people are tempted to skip it. Don’t.',
        },
      },
      {
        check: {
          ask: `A trench was inspected yesterday. Heavy rain fell overnight. This morning the foreman says yesterday’s inspection is good enough. Is he right?`,
          replies: [
            `Yes. The inspection lasts a week.`,
            `Yes, if the soil looks dry on top.`,
            `No. It needs a fresh look after rain, before anyone enters.`,
            `No. The trench must be filled in.`,
          ],
          right: 2,
          why: `The competent person must inspect daily and after any rainstorm or event that could change the soil. Water adds weight and takes away strength.`,
        },
      },
      { say: `Two more things. Call 811 days ahead so utilities get marked. And test the air before entering a trench over four feet deep if bad air is possible.` },
      {
        say: `Now struck-by. Things fall, fly, swing and roll. Each has its own control.`,
        board: {
          title: 'Struck-by',
          lines: [
            'Falling: hard hats, toeboards, nets, stay out from under',
            'Flying: eye protection rated ANSI Z87.1',
            'Moving vehicles: hi-vis vest, spotter, backup alarm',
            'Swinging: stay out of equipment swing radius',
          ],
        },
      },
      { say: `Never stand under a suspended load. Never stand between a backing truck and a wall: that is both struck-by and caught-between. Know where the wall is.` },
      { say: `Caught-in or between means crushed, pinned or pulled in. Guards cover gears and belts. Before anyone clears a jam, the machine is locked out.` },
      {
        check: {
          ask: `A concrete mixer jams. A worker wants to reach in and clear it while the motor idles. What is the right control?`,
          replies: [
            `Wear heavy gloves and reach in carefully.`,
            `Lock out the power, tag it, and try to start it to prove it is dead.`,
            `Ask a second worker to watch.`,
            `Reduce the engine speed.`,
          ],
          right: 1,
          why: `Lockout means the energy source is locked off, tagged with the worker’s name, and tested. Gloves and a watcher do not stop a machine that can start.`,
        },
      },
      {
        say: `Last, electricity. A fraction of an amp through the chest can stop a heart. On a site the rules center on cords, tools and power lines.`,
        board: {
          title: 'Electrical rules',
          lines: [
            'GFCI on 120-volt outlets and cords, or an equivalent program',
            'Stay 10 ft from power lines up to 50,000 volts',
            'Assume every overhead line is live',
            'Lock out, tag and test before work on a circuit',
            'Cords with damaged insulation come out of service',
          ],
        },
      },
      { say: `A GFCI compares current going out with current coming back. If about five milliamps leak, perhaps through you, it shuts off in a fraction of a second.` },
      {
        lab: {
          title: 'Testing a cord and a GFCI',
          at: 2,
          intro: `Come to the materials bench. Amos has a drill, an extension cord and a portable GFCI on the bench. Let’s check them like an inspector.`,
          steps: [
            {
              do: 'Inspect the extension cord',
              see: 'Amos runs a hand along it. Near the plug the outer jacket is cut, and a flash of bare copper shows through.',
            },
            {
              do: 'Decide what to do with the cord',
              ask: 'What is the right call?',
              replies: [
                'Wrap it in tape and keep using it',
                'Tag it and take it out of service',
                'Use it only for the drill',
              ],
              right: 1,
              why: `A damaged cord is a shock and fire hazard. Tape does not restore insulation. It comes out of service and gets replaced.`,
            },
            {
              do: 'Plug the drill into the GFCI and run it',
              see: 'The drill spins. The little light on the GFCI is on.',
            },
            {
              do: 'Press TEST on the GFCI',
              ask: 'What should happen when you press TEST?',
              replies: ['Nothing; it is a light', 'The RESET pops out and the drill stops', 'The drill speeds up'],
              right: 1,
              why: `TEST creates a small leak on purpose. A working GFCI trips and cuts the power. If it does not, replace it.`,
            },
            {
              do: 'Plan the pipe lift near the line',
              ask: 'A crew will stand a 20-foot pipe 8 feet from a 7,200-volt line. What is the minimum clearance?',
              replies: ['3 feet', '10 feet', '6 feet'],
              right: 1,
              why: `Stay at least 10 feet from lines up to 50,000 volts. Eight feet is too close, so the pipe is moved or the line is de-energized first.`,
            },
          ],
          record: `In your own words: what makes a GFCI different from an ordinary breaker?`,
          after: `Cord, GFCI, clearance. That is most of electrical safety on a job site, and it takes one minute a day.`,
        },
      },
      {
        note: {
          prompt: `Write the questions you would ask before anyone enters a trench, such as soil type, depth, protection, ladder.`,
          example: `How deep? What soil type? What protection is in? Was it inspected today? Where is the ladder? Is the spoil pile 2 feet back? Did anyone call 811?`,
        },
      },
      { pause: `Any questions on trenches, struck-by or electricity? This is the part of the class people repeat to their crews.` },
    ],
    recap: [
      'A trench needs a protective system at 5 feet deep unless it is in solid rock. A competent person inspects it daily and after rain.',
      'The three protective systems are sloping, shoring and shielding. Unclassified soil is treated as Type C, sloped 1½ to 1.',
      'Struck-by and caught-in or between are controlled by keeping people out of the zone: spotters, hard hats, guards and lockout.',
      'Use GFCIs, stay 10 feet from power lines up to 50,000 volts, assume lines are live, and pull damaged cords from service.',
    ],
    words: [
      { term: 'protective system', means: 'sloping, shoring or shielding that keeps a trench wall from caving in' },
      { term: 'spoil pile', means: 'the dirt dug out of a trench, kept at least 2 feet back from the edge' },
      { term: 'trench box', means: 'a steel shield that protects workers inside it but does not hold the walls up' },
      { term: 'lockout/tagout', means: 'locking and tagging the energy source off so a machine cannot start' },
      { term: 'GFCI', means: 'ground-fault circuit interrupter: cuts power when a small current leaks, as through a person' },
      { term: 'swing radius', means: 'the circle a machine’s boom or tail sweeps, where no one should stand' },
    ],
    homework: {
      deed: 'Test the GFCIs at home and look up the call-before-you-dig law',
      how: 'At home, find every outdoor and bathroom outlet that has TEST and RESET buttons. Plug in a lamp, press TEST, and see that the power cuts. Press RESET. Then look up your state’s call-811 rules and write down how many days ahead you must call.',
      link: 'https://www.osha.gov/construction',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm203-4',
    title: 'Running a safe site: hazard analysis and toolbox talks',
    minutes: 14,
    goals: [
      'Write a job hazard analysis with real controls',
      'Lead a short, useful toolbox talk',
      'Calculate an incident rate and explain what happens in an inspection',
    ],
    steps: [
      {
        say: `Rules on paper protect nobody. A site is safe because people plan the work, talk it through, and stop when something is wrong. That is today.`,
        board: {
          title: 'Running a Safe Site',
          lines: [
            'The job hazard analysis',
            'The toolbox talk',
            'Measuring safety: incident rate',
            'Inspections and citations',
          ],
        },
      },
      { say: `Start with a plan. A site safety plan names competent persons, emergency contacts, the nearest hospital, main hazards and how new hires are oriented.` },
      {
        say: `The tool for planning one task is the job hazard analysis, the JHA. Some companies call it a JSA. Four moves.`,
        board: {
          title: 'Job hazard analysis (JHA)',
          lines: [
            '1. Break the job into steps',
            '2. For each step, list the hazards',
            '3. For each hazard, choose a control',
            '4. Share it with the crew; review it later',
          ],
        },
      },
      {
        say: `Here is one filled in. Notice the hazards are specific, and the controls are things you could point to.`,
        board: {
          title: 'JHA: Sheathing the roof',
          lines: [
            'Carry sheets up: wind, falls → hoist them, no carry',
            'Work at the edge: fall → guardrail or harness',
            'Nail with gun: flying nail → eye protection, no-nail zone',
            'Stack sheets: overload → spread across rafters',
          ],
        },
      },
      { say: `“Be careful” is not a control. A control is something you can see, touch or check, like a rail, a cover or a lock.` },
      {
        check: {
          ask: `Which of these is a real control for the hazard of falling from a deck edge?`,
          replies: [
            `Remind everyone to pay attention.`,
            `A guardrail installed along the edge.`,
            `Tell the crew to work faster.`,
            `Put up a sign that says Watch Your Step.`,
          ],
          right: 1,
          why: `A guardrail is physical and can be checked. Reminders, speed and signs depend on people remembering, and people do not always remember.`,
        },
      },
      { say: `A JHA tells you what could go wrong. A toolbox talk tells the crew: a short safety talk, ten minutes or less, at the start of a shift or week.` },
      {
        say: `Good toolbox talks follow a shape. Keep it to one topic, tied to the work the crew will do that day.`,
        board: {
          title: 'The toolbox talk',
          lines: [
            '1. Name today’s hazard, tied to today’s work',
            '2. Tell a short, real story',
            '3. Say the control: what to do',
            '4. Ask a question; listen to the answer',
            '5. Sign-in sheet, kept on file',
          ],
        },
      },
      {
        check: {
          ask: `A foreman reads four pages of safety rules aloud for 40 minutes on Monday. Nobody asks anything. What is the best fix?`,
          replies: [
            `Nothing. Reading the rules satisfies the law.`,
            `Make it longer so nothing is missed.`,
            `Cut it to one topic tied to today’s work, tell a story, and ask the crew a question.`,
            `Hand out the pages and skip the talk.`,
          ],
          right: 2,
          why: `A toolbox talk works when it is short, specific to today’s job and two-way. Long readings are forgotten by lunch.`,
        },
      },
      { say: `Renata never reads from a binder. She stands where the work is, holds up the real ladder, and asks the newest worker a question.` },
      {
        lab: {
          title: 'The morning walk with Renata',
          at: 1,
          intro: `Come to the house frame. Renata walks this site every morning before the crew arrives. Walk it with her and make the calls.`,
          steps: [
            {
              do: 'Walk the open deck',
              see: 'Renata stops. Two things: a cord lying across the doorway, and a worker at the open deck edge with no harness, tied to nothing.',
            },
            {
              do: 'Pick what to fix first',
              ask: 'Which gets fixed first?',
              replies: ['The cord across the door', 'The worker at the edge', 'Both are equal'],
              right: 1,
              why: `A fall of nine feet could kill him now. The cord is a trip hazard to fix next. Imminent danger first.`,
            },
            {
              do: 'Stop the work',
              ask: 'Who has the authority to say “stop”?',
              replies: ['Only the owner', 'Only the superintendent', 'Anyone on the site'],
              right: 2,
              why: `Good sites give everyone stop-work authority. The person who sees the hazard is often a new worker.`,
            },
            {
              do: 'Write what was missed',
              ask: 'Which JHA step was skipped for deck work?',
              replies: [
                'Choosing a control for the edge hazard',
                'Writing the sign-in sheet',
                'Measuring the studs',
              ],
              right: 0,
              why: `The hazard was obvious but no control was chosen or installed. A JHA is only useful when the control is in place before the work begins.`,
            },
            {
              do: 'Run the toolbox talk',
              see: 'The crew gathers. Renata holds up the guardrail bracket and tells the story of a worker she knew who fell. Then she asks Amos how to set it. He gets it right.',
            },
          ],
          record: `In your own words: why does Renata ask the newest worker a question instead of lecturing?`,
          after: `Walk, spot, fix, talk. That is a safe site, and none of it takes more than ten minutes.`,
        },
      },
      {
        code: {
          title: 'Write a toolbox talk',
          kind: 'write',
          prompt: `Write a toolbox talk you could say aloud about using ladders, in 50 to 140 words. Name the 1-to-4 setup, the 3 feet of rail above the landing and three points of contact, and end with a question for the crew.`,
          starter: `Today we are going to talk about ladders. Be careful up there.`,
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives the 1-to-4 setup', uses: '1[- ]to[- ]4|4[- ]to[- ]1|four[- ]to[- ]one|one[- ]to[- ]four|1:4|a quarter|one[- ]quarter|1 foot out|one foot out|1 foot for every 4|one foot for every four', flags: 'i' },
            { name: 'Names the 3 feet above the landing', uses: '3 (feet|ft)|three (feet|ft)|3-foot|three-foot', flags: 'i' },
            { name: 'Names three points of contact', uses: 'three points|3 points', flags: 'i' },
            { name: 'Ends with a question to the crew', uses: '\\?\\s*$' },
          ],
          hints: [
            `Say the setup first: how far out the feet go compared with the length of the ladder.`,
            `Add that the rails reach 3 feet above the landing, and that you keep three points of contact.`,
            `Finish with a question, such as asking someone to show how they would set the ladder.`,
          ],
          solution: `This morning we are on ladders. Before you climb, look it over: rungs, rails, feet. Set it with the feet 1 foot out for every 4 feet of ladder, so a 16-foot ladder sits 4 feet from the wall. The rails should reach 3 feet above the landing so you have something to grab. Keep three points of contact: two hands and a foot, or two feet and a hand. Carry tools on your belt. Who will show me how far out to set a 12-foot ladder?`,
          review: `Look for the three facts stated correctly, plain spoken language, a hazard tied to today’s work, and a closing question that makes the crew think.`,
          after: `That is a talk a crew would actually listen to. Short, specific and it ends by handing the job to them.`,
        },
      },
      { say: `Next, how a site keeps score. The standard measure is the total recordable incident rate, TRIR. It is cases times 200,000, divided by hours worked.` },
      {
        say: `Why 200,000? It is 100 full-time workers for a year: 100 people, 40 hours, 50 weeks. So the rate means cases per 100 workers a year.`,
        board: {
          title: 'Incident rate (TRIR)',
          lines: [
            'TRIR = cases × 200,000 ÷ hours worked',
            '200,000 hours = 100 workers for one year',
            'Recordable: care beyond first aid, lost days, restricted work',
            'Example: 2 cases, 100,000 hours → 4.0',
          ],
        },
      },
      {
        solve: {
          title: 'Compute an incident rate',
          prompt: 'A contractor had 3 recordable cases last year. Its crews worked 150,000 hours in total. What is its total recordable incident rate? Use cases × 200,000 ÷ hours.',
          answer: 4,
          hints: [
            'Cases times 200,000: 3 × 200,000 = 600,000.',
            'Divide by 150,000 hours.',
          ],
          solution: '3 × 200,000 = 600,000. 600,000 ÷ 150,000 = 4.0. The firm had four recordable cases for every 100 full-time workers that year. Lower is better, and many owners ask for it when they hire.',
          after: 'A rate of 4. Owners ask for this number when they pick a contractor, which is why safety is also good business.',
        },
      },
      { say: `An OSHA inspector shows credentials and holds an opening talk. Imminent danger comes first, then deaths and severe injuries, then complaints.` },
      {
        say: `A violation can be serious, willful or repeat. Willful and repeat penalties can run about ten times the serious maximum.`,
        board: {
          title: 'Citations',
          lines: [
            'Serious: a real chance of death or serious harm',
            'Willful: intentional disregard of the law',
            'Repeat: same or similar violation again within 5 years',
            'A willful violation that kills a worker can be criminal',
          ],
        },
      },
      {
        explain: {
          ask: `In your own words: how are a job hazard analysis and a toolbox talk different, and how do they work together?`,
          look: ['steps', 'hazard', 'control', 'crew', 'talk'],
          model: 'A JHA is written planning for one task: its steps, the hazards in each and the controls. A toolbox talk is how the crew hears it, short and spoken, before the work. The JHA decides what to say, and the talk makes sure everyone knows it.',
        },
      },
      { pause: `Any questions? Next time you go on a site, notice whether anyone stands at the edge and asks, “What is the plan?”` },
    ],
    recap: [
      'A job hazard analysis lists a task’s steps, the hazard in each and a real control. “Be careful” is not a control.',
      'A toolbox talk is short and spoken: one hazard, one story, the control, a question to the crew and a signed sheet.',
      'TRIR = recordable cases × 200,000 ÷ hours worked. It measures cases per 100 full-time workers in a year.',
      'OSHA inspects imminent danger first. Violations are serious, willful or repeat; willful and repeat cost the most.',
    ],
    words: [
      { term: 'job hazard analysis (JHA)', means: 'a written breakdown of a task’s steps, hazards and controls, also called a JSA' },
      { term: 'toolbox talk', means: 'a short spoken safety talk to a crew before work' },
      { term: 'stop-work authority', means: 'the right of anyone on the site to halt work they believe is unsafe' },
      { term: 'recordable case', means: 'a work injury or illness that needs care beyond first aid, or costs days away or restricted work' },
      { term: 'TRIR', means: 'total recordable incident rate: cases × 200,000 ÷ hours worked' },
      { term: 'willful violation', means: 'one the employer commits knowing it is unlawful or showing plain disregard' },
    ],
    homework: {
      deed: 'Write a four-step JHA for a real job and talk it through',
      how: 'Pick a real job you will do soon, like cleaning gutters, changing a tire or cutting a shelf. Write its steps, the hazard in each, and a physical control for each. Then give a five-minute talk on it to a friend or family member, ask them one question, and note what they said.',
      link: 'https://www.osha.gov/construction',
    },
  },
];

export const EXAM = [
  {
    ask: `OSHA’s rules define a “competent person” on a job site. Which description is right?`,
    replies: [
      `Anyone with a hard hat and a year of experience`,
      `Someone who can identify hazards and has authority to stop work and fix them`,
      `The company owner, whatever their training`,
      `A person who has finished the OSHA 10-hour course`,
    ],
    right: 1,
    why: `The definition has two halves: able to spot existing and predictable hazards, and authorized to take prompt corrective action. A card or a title alone does not meet it.`,
  },
  {
    ask: `A worker is killed on your site. How soon must the employer report it to OSHA?`,
    replies: [
      `Within 8 hours`,
      `Within 24 hours`,
      `Within 72 hours`,
      `Within 7 days`,
    ],
    right: 0,
    why: `A death must be reported within 8 hours. A hospital admission, an amputation or the loss of an eye must be reported within 24 hours.`,
  },
  {
    ask: `A worker is pinned when the wall of an unprotected 7-foot trench collapses. Which of the Focus Four is this?`,
    replies: [
      `Falls`,
      `Struck-by`,
      `Electrocution`,
      `Caught-in or between`,
    ],
    right: 3,
    why: `Being buried or crushed by the soil is caught-in or between. The trench needed a protective system at this depth.`,
  },
  {
    ask: `A crew is framing at the open edge of a flat roof 7 feet above the ground. The foreman says fall protection starts at 10 feet. Who is right?`,
    replies: [
      `The foreman, because OSHA starts at 10 feet`,
      `The foreman, because it is a flat roof`,
      `Neither. Protection is required at 6 feet in construction.`,
      `Neither. Protection is required only above 15 feet.`,
    ],
    right: 2,
    why: `In construction, protection is required at unprotected edges 6 feet or more above a lower level. The 10-foot figure is for scaffolds.`,
  },
  {
    ask: `A straight ladder touches the wall 20 feet along its length from the ground. By the 1-to-4 rule, how far from the wall do the feet go?`,
    replies: [
      `5 feet`,
      `4 feet`,
      `10 feet`,
      `2 feet`,
    ],
    right: 0,
    why: `One foot out for every four feet of ladder: 20 ÷ 4 = 5 feet. At 2 feet the ladder is too steep and can tip backward.`,
  },
  {
    ask: `Which anchor strength must a personal fall arrest anchorage support for each worker attached to it, unless designed by a qualified person?`,
    replies: [
      `2,000 pounds`,
      `5,000 pounds`,
      `500 pounds`,
      `10,000 pounds`,
    ],
    right: 1,
    why: `Each worker’s anchorage must support 5,000 pounds, or be designed and used under a qualified person with a safety factor of at least two.`,
  },
  {
    ask: `A 6-foot trench is in sandy soil. There is no protective system, and the foreman says, “It hasn’t caved yet.” What is the right call?`,
    replies: [
      `Fine, if no one stays long`,
      `Fine, if the spoil pile is on the edge`,
      `Fine, if a ladder is in place`,
      `Stop. It needs sloping, shoring or a trench box before anyone enters.`,
    ],
    right: 3,
    why: `A trench of 5 feet or more needs a protective system unless it is in solid rock. “It hasn’t caved yet” is how people die. A ladder only gets you out, it holds no wall.`,
  },
  {
    ask: `What does a GFCI do?`,
    replies: [
      `It makes tools run faster and cooler`,
      `It protects wires from lightning`,
      `It cuts power quickly when a small current leaks, as through a person`,
      `It only protects the outlet, not people`,
    ],
    right: 2,
    why: `A GFCI senses current that leaks out of the circuit, around 5 milliamps, and shuts the power off in a fraction of a second to protect people.`,
  },
  {
    ask: `In a job hazard analysis, what comes right after you have broken the job into steps?`,
    replies: [
      `List the hazards in each step`,
      `Write the sign-in sheet`,
      `Pick the crew`,
      `Print the toolbox talk`,
    ],
    right: 0,
    why: `The order is steps, then hazards in each step, then controls for each hazard, then sharing and reviewing the plan.`,
  },
  {
    ask: `A contractor had 3 recordable cases in 120,000 hours worked. Using cases × 200,000 ÷ hours, what is its TRIR?`,
    replies: [
      `2.5`,
      `5.0`,
      `0.5`,
      `10.0`,
    ],
    right: 1,
    why: `3 × 200,000 = 600,000. Divide by 120,000 hours and the rate is 5.0 cases per 100 full-time workers a year.`,
  },
];
