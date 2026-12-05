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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm203-5',
    title: 'Fall protection in numbers',
    minutes: 13,
    goals: [
      'Work out the clear space a fall arrest system needs below the worker',
      'Tell a legal tie-off from one that allows too much free fall',
      'Inspect a harness and lanyard and decide whether to retire them',
    ],
    steps: [
      {
        say: `In the first unit you learned the fall rules. Today you do the arithmetic and the inspections, the way a competent person does before anyone ties off.`,
        board: {
          title: 'Fall Protection in Numbers',
          lines: [
            'Clearance: how far will he really drop?',
            'Where you tie off changes free fall',
            'Inspecting a harness and a lanyard',
            'Ladder length for a real landing',
          ],
        },
      },
      { say: `A harness does not stop a fall at once. The worker keeps dropping while the lanyard goes taut and the absorber stretches. That space must be clear.` },
      {
        say: `Clearance is addition. Take the lanyard length, the stretch of the absorber, a little give in the harness, and a safety margin you choose.`,
        board: {
          title: 'Clearance: add it up',
          lines: [
            'Free fall: lanyard length (6 ft at most allowed)',
            'Shock absorber: stops within 3.5 ft at most',
            'Harness stretch and D-ring slide: about 1 ft',
            'Safety margin: add about 3 ft',
            'Total drop of his feet = the clear space needed',
          ],
        },
      },
      { say: `Here is the key picture. The D-ring sits between his shoulder blades, about five feet above his feet. If the D-ring drops 10 feet, so do his feet.` },
      {
        solve: {
          title: 'How much clear space below him?',
          prompt: 'A worker ties a 6-ft lanyard to an anchor level with his D-ring. The absorber extends 3.5 ft, and harness stretch plus D-ring slide add 1 ft. You want a 3 ft safety margin. How many feet of clear space must lie below his feet?',
          answer: 13.5,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'His feet drop as far as his D-ring does: lanyard, absorber and stretch.',
            '6 + 3.5 + 1 = 10.5 ft of drop. Now add the margin.',
          ],
          solution: 'The D-ring falls 6 (lanyard) + 3.5 (absorber) + 1 (stretch and slide) = 10.5 ft, and his feet fall the same distance. Add the 3 ft margin: 13.5 ft of clear space below his feet.',
          after: 'Thirteen and a half feet. On a deck only 10 feet up he would hit the ground, so pick a shorter lanyard or a different anchor.',
        },
      },
      {
        say: `Now the common mistake: tying off low. With the anchor at his feet, the D-ring starts five feet above it, and that height adds to the free fall.`,
        board: {
          title: 'Tie off high',
          lines: [
            'Anchor at the D-ring or above: free fall stays small',
            'Anchor at the feet: add 5 ft to the lanyard length',
            'OSHA limits free fall to 6 feet',
            'A 6-ft lanyard at the feet falls about 11 ft',
          ],
        },
      },
      {
        solve: {
          title: 'Is this tie-off legal?',
          prompt: 'A worker clips a 6-ft lanyard to an anchor at foot level. His D-ring starts 5 ft above the anchor. About how many feet does he free-fall before the lanyard goes taut?',
          answer: 11,
          unit: 'feet',
          hints: [
            'He falls until the D-ring is a full lanyard length below the anchor.',
            'Start 5 ft above the anchor, end 6 ft below it: 5 + 6.',
          ],
          solution: 'The D-ring starts 5 ft above the anchor and the lanyard stops it 6 ft below: 5 + 6 = 11 ft of free fall. OSHA allows 6 ft at most, so this setup is illegal. Tie off higher, or use a shorter lanyard or a self-retracting lifeline.',
          after: 'Eleven feet. Nearly double what the rule allows. A tape and a pencil would have caught it.',
        },
      },
      {
        check: {
          ask: `A worker on a deck edge 8 feet up ties a 6-ft lanyard at his D-ring height and falls. His feet drop about 10.5 feet. What happens?`,
          replies: [
            `The system stops him in time, with a foot to spare.`,
            `He hits the ground, because 10.5 feet is more than the 8-foot drop.`,
            `Nothing, because the lanyard is rated for 6 feet.`,
            `He stops, because the harness is full-body.`,
          ],
          right: 1,
          why: `The arrest system needs room to work. An 8-foot drop is less than the 10.5 feet his feet need, so he hits the ground. A guardrail or a shorter, higher anchor is needed.`,
        },
      },
      { say: `Another way to shorten the drop is a self-retracting lifeline. It locks within a short distance, so the clear space needed is far smaller.` },
      { say: `Tie off straight above the work when you can. Off to one side, a fall swings him like a pendulum into the wall, the frame or the next worker.` },
      { say: `Now inspection. The wearer checks the harness and lanyard before every use. A competent person inspects on the maker’s schedule and records it.` },
      {
        say: `Look at the webbing first, then metal, then the labels. Run the strap through your hands slowly, front and back.`,
        board: {
          title: 'Harness inspection',
          lines: [
            'Webbing: cuts, frays, burns, chemical stains, hard spots',
            'Stitching: pulled, loose or cut threads',
            'D-rings and buckles: cracks, bends, rust, sharp edges',
            'Absorber pack: torn or deployed means retire it',
            'Label: readable, with the maker’s date',
          ],
        },
      },
      { say: `Any harness or lanyard that has stopped a fall comes out of service, even if it looks fine. The hidden damage is the point. Cut it up.` },
      { say: `Plan the rescue before anyone ties off. A worker hanging in a harness can pass out within minutes, and OSHA requires prompt rescue. Know who and how.` },
      {
        lab: {
          title: 'Harness and lanyard inspection',
          at: 0,
          intro: `Come to the demonstration table. Amos has three harnesses laid out, and Renata wants a keep-or-retire call on each.`,
          steps: [
            {
              do: 'Run the first harness through your hands',
              see: 'The webbing is clean and supple. The stitching is tight, the label is readable, and the buckles snap shut with a click.',
            },
            {
              do: 'Decide on the first harness',
              ask: 'Keep it or retire it?',
              replies: ['Retire it', 'Keep it in service'],
              right: 1,
              why: `Nothing is wrong with it. Retiring a good harness wastes money; keeping a bad one costs a life. Judge what you see.`,
            },
            {
              do: 'Check the second harness',
              see: 'One shoulder strap has a patch of frayed webbing the size of a quarter, with a few cut threads at its edge.',
            },
            {
              do: 'Decide on the second harness',
              ask: 'What is the call?',
              replies: ['Tape the frayed spot and use it', 'Retire it and tag it', 'Use it only for short jobs'],
              right: 1,
              why: `Frayed or cut webbing weakens the strap, and tape restores nothing. It is tagged out of service, and the maker’s instructions decide whether any repair is allowed.`,
            },
            {
              do: 'Open the third lanyard’s absorber pack',
              see: 'The pack has burst open and the webbing inside is stretched out. A note says it caught a fall last month.',
            },
            {
              do: 'Decide on the third lanyard',
              ask: 'Can it be used again?',
              replies: ['Yes, once it is repacked', 'No, it is retired after a fall', 'Yes, for light loads'],
              right: 1,
              why: `A deployed shock absorber has done its one job. The lanyard and anything that caught the fall come out of service for good.`,
            },
          ],
          record: `In your own words: why is a harness that caught a fall retired even if it looks fine?`,
          after: `Three harnesses, three calls. The best habit in the trade is to stop and look before the clip goes on.`,
        },
      },
      { say: `Write down what you find on the inspection tag or log: the date, your name, what you saw and what you did. A record is what makes an inspection count.` },
      {
        check: {
          ask: `A straight ladder touches a landing 14 feet along its length. Its rails must stand 3 feet above the landing. What is the shortest ladder?`,
          replies: [
            `14 feet`,
            `15 feet`,
            `17 feet`,
            `20 feet`,
          ],
          right: 2,
          why: `The ladder must reach the 14-foot touch point and then 3 feet beyond it so you have something to grab: 14 + 3 = 17 feet. The feet then sit 14 ÷ 4 = 3.5 feet from the wall.`,
        },
      },
      {
        note: {
          prompt: `Write the steps you would follow before tying off: where the anchor is, the lanyard length, the clear space and a quick look at the gear.`,
          example: `Check the anchor holds 5,000 lb. Tie off at or above my D-ring. Add up the drop and compare it to the space below. Inspect the harness and lanyard before the clip goes on.`,
        },
      },
      { say: `Everything today is arithmetic and careful looking. Neither one needs luck, and neither one takes more than a few minutes.` },
      { pause: `Any questions on the clearance sums or the inspection? The arithmetic is simple, and it is the part people skip.` },
    ],
    recap: [
      'Clear space needed = lanyard + absorber stretch + harness stretch + a safety margin. His feet drop as far as his D-ring does.',
      'Tie off at D-ring height or above. Anchor at the feet adds about 5 ft to the free fall, and OSHA allows 6 ft at most.',
      'Inspect webbing, stitching, metal and labels before every use. Retire anything cut, burned, damaged or that has caught a fall.',
      'A ladder reaches 3 ft above the landing, and its feet go one quarter of the way up the working length out from the wall.',
    ],
    words: [
      { term: 'clearance', means: 'the clear space below a worker that a fall arrest system needs to stop a fall' },
      { term: 'D-ring', means: 'the metal ring on a harness, usually between the shoulder blades, where the lanyard clips on' },
      { term: 'deceleration distance', means: 'how far the shock absorber stretches while it stops the fall, at most 3.5 feet' },
      { term: 'self-retracting lifeline', means: 'a device that pays out line and locks quickly in a fall, keeping free fall short' },
      { term: 'retire', means: 'take gear out of service for good so no one uses it again' },
    ],
    homework: {
      deed: 'Work out clearance for a real height and inspect a strap',
      how: '1. Pick a real height near you, like a loft or a second-floor window, and measure it from the floor to the ground with a tape. 2. Using 6 ft lanyard + 3.5 ft absorber + 1 ft stretch + 3 ft margin, write whether a harness setup there would have the clear space. 3. Look over a strap at home, such as a backpack or a dog leash, as practice for inspection: write down any frays or damage. Do not climb or tie off to anything.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm203-6',
    title: 'Trench calls: soil, slope and protection',
    minutes: 13,
    goals: [
      'Sort a soil sample into Type A, B or C from what you can see and test',
      'Work out the top width of a sloped trench',
      'Explain why a trench that looks stable can still be unsafe',
    ],
    steps: [
      {
        say: `In unit one you learned the three protective systems. Today you make the call a competent person makes: what is this soil, and what does it need?`,
        board: {
          title: 'Trench Calls',
          lines: [
            'Reading the soil: A, B or C',
            'What makes good soil act bad',
            'Slope arithmetic',
            'How heavy a cave-in really is',
          ],
        },
      },
      { say: `A competent person classifies soil with visual and manual tests. One test is never enough: use more than one and take the weakest result.` },
      {
        say: `The three types come from how much pressure the soil can take. Stiff clay is Type A. Most soils are B. Loose, wet or granular soil is C.`,
        board: {
          title: 'Soil types',
          lines: [
            'Type A: cohesive, 1.5 tons per sq ft or more (stiff clay)',
            'Type B: 0.5 to 1.5 tons per sq ft (silt, angular gravel)',
            'Type C: under 0.5 tons per sq ft, sand, gravel or wet soil',
            'Granular soil is never Type A',
            'Unsure? Treat it as Type C',
          ],
        },
      },
      {
        say: `Even stiff clay is not Type A if it is cracked, disturbed, shaken by traffic or seeping water. Any of those drops it to Type B at best.`,
        board: {
          title: 'Not Type A if...',
          lines: [
            'Fissured: it has cracks',
            'Vibrating: traffic, a jackhammer, a compactor nearby',
            'Previously disturbed: dug before, then backfilled',
            'Water seeping in',
            'Layers dipping toward the trench',
          ],
        },
      },
      { say: `Manual tests are hands-on. Press a thumb into the sample: if it dents only with great effort, the soil is firm. If it pokes in easily, it is weaker.` },
      { say: `Another is the thread test. Roll damp soil into a thread an eighth of an inch thick. If it holds, it is cohesive. If it crumbles, it is granular.` },
      {
        check: {
          ask: `A sample is stiff clay that holds a thread, but a loader works 15 feet from the trench and shakes the ground. What is the highest type it can be?`,
          replies: [
            `Type A, because clay is always Type A`,
            `Type B, because vibration drops it from A`,
            `Type C, because anything near equipment is C`,
            `Type A, if the loader is 10 feet or more away`,
          ],
          right: 1,
          why: `Vibration from equipment takes soil out of Type A. Clay that would be A becomes B at best. Type C would be for loose, wet or granular soil.`,
        },
      },
      { say: `Soil comes in layers. Classify the whole wall by its weakest layer: a foot of clay sitting on sand is a sand trench as far as the wall is concerned.` },
      {
        say: `Once the type is known, the slope follows. A slope is written horizontal to vertical, so Type B at 1 to 1 runs one foot out for every foot down.`,
        board: {
          title: 'Slope arithmetic',
          lines: [
            'Type A: ¾ to 1    Type B: 1 to 1    Type C: 1½ to 1',
            'Out per side = depth × the horizontal number',
            'Top width = bottom + both sides',
            'Layers? Use the weakest soil for the whole wall',
          ],
        },
      },
      {
        solve: {
          title: 'Top width for Type B',
          prompt: 'A trench is 7 ft deep in Type B soil, sloped 1 to 1 on both walls. The bottom is 4 ft wide. How wide is the top, in feet?',
          answer: 18,
          unit: 'feet',
          hints: [
            'Each wall runs out 7 × 1 = 7 ft.',
            'Add 7 + 7 to the 4 ft bottom.',
          ],
          solution: 'Each side runs out 7 ft deep × 1 = 7 ft. Top width = 4 + 7 + 7 = 18 ft. Ground that wide must be clear of utilities, walkways and the spoil pile too.',
          after: 'Eighteen feet. You also need 2 more feet each side for the spoil pile, so the work zone is wider still.',
        },
      },
      {
        solve: {
          title: 'How heavy is the soil that came out?',
          prompt: 'A trench is 20 ft long, 3 ft wide and 5 ft deep. Soil in place weighs about 100 pounds per cubic foot. How many pounds of soil came out of it?',
          answer: 30000,
          unit: 'pounds',
          accept: ['30,000 lb', '15 tons'],
          hints: [
            'Volume = length × width × depth: 20 × 3 × 5.',
            'That is 300 cubic feet. Multiply by 100 pounds.',
          ],
          solution: 'Volume = 20 × 3 × 5 = 300 cubic feet. Weight = 300 × 100 = 30,000 pounds, or 15 tons. A wall falling in that trench carries a good share of that weight.',
          after: 'Fifteen tons. That is why a cave-in is not something a person can outrun or dig out of.',
        },
      },
      { say: `Water is the other enemy. A trench with water seeping in must be pumped or diverted under a competent person’s eye before anyone goes down.` },
      { say: `A trench box shields the people inside it but holds up no walls. Keep it snug to the work, and never leave the box to stand in the open trench.` },
      { say: `Keep the spoil pile and heavy equipment well back from the edge, at least 2 feet for the pile. The extra load and shaking push the wall in.` },
      {
        lab: {
          title: 'Soil calls at the test pits',
          at: 0,
          intro: `Come to the demonstration table. Renata has four soil samples from four trenches. Call each one as a competent person would.`,
          steps: [
            {
              do: 'Test the first sample',
              see: 'The clay dries into hard lumps that crack only with effort. A thumb leaves a shallow dent. The pit is undisturbed and dry.',
            },
            {
              do: 'Make the call on sample one',
              ask: 'What type is it?',
              replies: ['Type A', 'Type B', 'Type C'],
              right: 0,
              why: `It is firm, cohesive, undisturbed and dry. All the signs point to Type A, with no vibration or seeping water to knock it down.`,
            },
            {
              do: 'Test the second sample',
              see: 'This soil runs through your fingers and will not hold a thread. The pit bottom is damp.',
            },
            {
              do: 'Make the call on sample two',
              ask: 'What type is it?',
              replies: ['Type A', 'Type B', 'Type C'],
              right: 2,
              why: `Loose granular soil that will not hold together, and damp, is Type C. Slope it 1½ to 1 or put in a trench box.`,
            },
            {
              do: 'Look at the third trench',
              see: 'It crosses an old utility line that was dug up and backfilled years ago. The soil is clay, but loose where it was disturbed.',
            },
            {
              do: 'Make the call on trench three',
              ask: 'Can it be called Type A?',
              replies: ['Yes, it is clay', 'No, previously disturbed soil is not Type A', 'Yes, if it is dry'],
              right: 1,
              why: `Soil that has been dug and backfilled before is not Type A. The competent person classifies it B at best, or C if it is loose.`,
            },
          ],
          record: `In your own words: name two things that can drop a stiff clay from Type A.`,
          after: `Three samples, three calls. Look, press, roll and doubt. The soil is the one who decides, not the schedule.`,
        },
      },
      {
        check: {
          ask: `A 6-ft trench stood open all day without trouble. The foreman says that proves the soil is fine. What is the right reply?`,
          replies: [
            `He is right: a day without a cave-in proves the soil holds.`,
            `He is right if it did not rain.`,
            `Staying open is how walls fail. It still needs a protective system.`,
            `He is wrong only if the trench is over 20 feet deep.`,
          ],
          right: 2,
          why: `Walls dry out, shift and slump, often with no warning. Surviving so far proves nothing. A trench of 5 feet or more needs sloping, shoring or a shield before anyone enters.`,
        },
      },
      { say: `Near sewers, fuel or landfill, a trench can hold bad air that sinks. Test the air in a trench over 4 feet deep before entry if gas is possible.` },
      {
        explain: {
          ask: `Explain in your own words how you would decide whether a trench needs a protective system and which kind.`,
          look: ['depth', 'soil', 'competent', 'slope', 'shield'],
          model: 'At 5 feet or deeper in anything but solid rock, it needs a protective system. A competent person classifies the soil with visual and manual tests, using the weakest result. Then the crew slopes it, shores it or uses a trench box, depending on the soil and the space.',
        },
      },
      { pause: `Any questions on soil types or slope sums? The weakest-result rule saves more lives than any single test.` },
    ],
    recap: [
      'A competent person classifies soil with more than one test and takes the weakest result. Unsure means Type C.',
      'Cracks, vibration, old disturbance, seeping water or dipping layers take clay out of Type A. Granular soil is never A.',
      'Slopes are A ¾ to 1, B 1 to 1, C 1½ to 1. Top width = bottom width plus the run of both walls.',
      'A trench open all day proves nothing. Soil weighs about 100 pounds a cubic foot, so even a small trench holds tons.',
    ],
    words: [
      { term: 'cohesive soil', means: 'soil that sticks together, like clay, and holds a rolled thread' },
      { term: 'granular soil', means: 'loose soil, like sand and gravel, that falls apart when dry' },
      { term: 'fissured', means: 'cracked or broken along seams, which weakens soil' },
      { term: 'previously disturbed', means: 'soil that was dug before and put back, so it is looser than undisturbed ground' },
      { term: 'horizontal to vertical', means: 'the way a slope is written: feet out for every foot down' },
    ],
    homework: {
      deed: 'Read your own soil and sketch a slope',
      how: '1. In your yard or a park, scoop a handful of damp soil from a spot where digging is allowed and safe at the surface only. 2. Squeeze it, then try rolling it into a thread an eighth of an inch thick. Write whether it holds (cohesive) or crumbles (granular). 3. On paper, draw a 6-ft trench in Type C soil with a 3-ft bottom and 1½ to 1 slopes, and label the top width. Do not dig a hole deeper than a shovel blade.',
      link: 'https://www.osha.gov/trenching-excavation',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm203-7',
    title: 'Power lines, lockout and moving machines',
    minutes: 13,
    goals: [
      'Work out a safe distance from a power line for a tall object',
      'Put the lockout steps in order and say why each exists',
      'Explain what to do if equipment touches a live line',
    ],
    steps: [
      {
        say: `Electricity and machines kill quietly: no warning, no second try. Today you practice the habits that stop it, using real numbers.`,
        board: {
          title: 'Lines, Lockout and Machines',
          lines: [
            'Fall radius near power lines',
            'The seven steps of lockout',
            'What to do if equipment touches a line',
            'How fast a backing machine closes the gap',
          ],
        },
      },
      { say: `Overhead lines are almost never insulated, even when they look it. Treat every one as live until the utility says it has been shut off and grounded.` },
      { say: `Do not guess a line’s voltage by its size. The utility can tell you, and cover or switch off the line. Call before the work starts.` },
      {
        say: `The legal minimum is 10 feet for lines up to 50,000 volts. But a tall thing that tips over reaches farther than where it stands.`,
        board: {
          title: 'Fall radius',
          lines: [
            'Legal clearance: 10 ft for lines to 50,000 volts',
            'A tipped pipe reaches its full length',
            'Site rule of thumb: stand a full length plus 10 ft away',
            'Call the utility to de-energize or cover the line',
          ],
        },
      },
      {
        solve: {
          title: 'How far from the line?',
          prompt: 'A crew will stand a 20-ft aluminum pipe upright beneath a 7,200-volt line. Using the rule of thumb of the pipe’s full length plus 10 feet, how far from the line’s ground position should the pipe’s base stand?',
          answer: 30,
          unit: 'feet',
          hints: [
            'A pipe that tips over reaches 20 ft from where its base stands.',
            'Add the 10 ft clearance to that.',
          ],
          solution: '20 ft (the pipe’s length) + 10 ft (clearance) = 30 ft. If it tipped toward the line, the tip would still stop 10 ft short of it. Better still, move the work or call the utility.',
          after: 'Thirty feet. Many electrocutions start with a pipe, a ladder or a pole that was just a little too close.',
        },
      },
      { say: `Ladders near lines are a classic killer. Metal and wet wood conduct. Near a line the best ladder is none: use a lift or another method.` },
      {
        say: `If equipment touches a live line, the machine becomes part of the circuit. The rules for the operator are simple, and they surprise people.`,
        board: {
          title: 'Equipment touches a line',
          lines: [
            'Stay in the cab: you are safe while you stay put',
            'Warn others to stay away, at least 10 ft, farther is better',
            'Call 911 and the utility',
            'Only if fire forces you out: jump, feet together, shuffle away',
            'Never touch the machine and the ground at once',
          ],
        },
      },
      {
        check: {
          ask: `A dump truck bed touches a line, and the driver is unhurt. The ground crew runs over to help him. What should they do?`,
          replies: [
            `Pull him out of the cab quickly`,
            `Stay back, call 911 and the utility, and tell him to stay in the cab`,
            `Throw a rope over the line to push it off`,
            `Lift the bed with a loader`,
          ],
          right: 1,
          why: `The truck and the ground around it may be energized. A person touching both can die. He is safe inside the cab, so keep everyone back until the utility de-energizes the line.`,
        },
      },
      {
        say: `Now lockout, the seven steps. They are in order for a reason, and the last one is the one people skip: you try to start the machine.`,
        board: {
          title: 'Lockout/tagout',
          lines: [
            '1. Prepare: know the machine and all its energy sources',
            '2. Notify everyone affected',
            '3. Shut it down the normal way',
            '4. Isolate: switch off, close valves, unplug',
          ],
        },
      },
      {
        say: `The next three are the ones that actually protect you. Lock it, drain the stored energy, then prove it is dead by trying to start it.`,
        board: {
          title: 'Lockout/tagout, steps 5 to 7',
          lines: [
            '5. Lock and tag, each worker with a personal lock',
            '6. Release stored energy: springs, air, gravity, hydraulics',
            '7. Verify: try to start it, then return controls to off',
          ],
        },
      },
      { say: `Each worker uses a personal lock and keeps the only key. Whoever put the lock on takes it off. Nobody removes someone else’s lock to save time.` },
      {
        check: {
          ask: `A saw table is locked out. What is the last thing done before the worker reaches in to clear a jam?`,
          replies: [
            `Tell the supervisor he is ready`,
            `Put on gloves`,
            `Notify the crew`,
            `Try to start the saw to confirm it is dead, then return the switch to off`,
          ],
          right: 3,
          why: `Verifying is the final proof. A switch can be mislabeled or wired to another circuit, and only a start attempt shows the energy is truly off. Then the controls go back to off.`,
        },
      },
      { say: `Stored energy is the sneaky one. A raised blade can fall, a spring can snap, a hydraulic line can hold pressure for hours. Block it or lower it.` },
      { say: `Only qualified electricians work on live circuits. Everyone else de-energizes, locks out and tests first, even for a job that looks like two minutes.` },
      {
        say: `Last, moving machines. Operators have blind spots, and a backing machine closes the gap faster than most people expect.`,
        board: {
          title: 'Backing machines',
          lines: [
            '3 mph is about 4.4 feet per second',
            'Blind spots behind a loader can reach 15 ft or more',
            'A spotter stands where the operator can see them',
            'Make eye contact before walking behind any machine',
          ],
        },
      },
      {
        solve: {
          title: 'How long before it arrives?',
          prompt: 'A loader backs at 3 mph, which is about 4.4 feet per second. A worker is crouched 15 feet behind it, out of the operator’s view. How many seconds until the loader reaches him?',
          answer: 3.4,
          tolerance: 0.1,
          unit: 'seconds',
          hints: [
            'Time = distance ÷ speed.',
            '15 feet ÷ 4.4 feet per second.',
          ],
          solution: '15 ÷ 4.4 = 3.4 seconds. In that time a worker who has not seen or heard the machine cannot always react. That is why backing needs a spotter and an alarm.',
          after: 'Three and a half seconds. That is the whole margin between an ordinary morning and a funeral.',
        },
      },
      { say: `Agree on spotter signals before the machine moves, and use the same ones all day. When the operator loses sight of the spotter, the machine stops.` },
      { say: `When a loader or crane lifts a load, nobody stands beneath it. A tag line lets a worker steer the load from the side instead of from underneath.` },
      {
        lab: {
          title: 'Lockout at the jammed mixer',
          at: 2,
          intro: `Come to the materials bench. The mixer has jammed and Amos wants to reach in. Walk through the lockout with him, step by step.`,
          steps: [
            {
              do: 'Find the energy sources',
              see: 'The mixer has an electric motor on its own breaker, and the drum can still roll under its own weight when loaded.',
            },
            {
              do: 'Shut it down and isolate it',
              ask: 'Which action isolates it?',
              replies: ['Press the stop button', 'Open and lock the breaker', 'Slow the drum by hand'],
              right: 1,
              why: `Stop buttons can be bumped on again. Locking the breaker off isolates the motor. The drum’s weight still needs blocking too.`,
            },
            {
              do: 'Handle the stored energy',
              ask: 'What must be done about the loaded drum?',
              replies: ['Nothing, the power is off', 'Block the drum so it cannot roll', 'Rock it by hand'],
              right: 1,
              why: `Gravity is stored energy. A drum with a load can roll when the jam clears. Block it before anyone reaches in.`,
            },
            {
              do: 'Verify',
              see: 'Amos presses the start button. The motor stays silent. He returns the button to off and puts his name on the tag.',
            },
          ],
          record: `In your own words: why does each worker use a personal lock instead of sharing one?`,
          after: `Locked, blocked, verified. Amos has the habit now, and that is worth more than any poster.`,
        },
      },
      {
        explain: {
          ask: `Explain why you try to start a machine after locking it out, and what that proves.`,
          look: ['verify', 'start', 'energy', 'switch', 'off'],
          model: 'Trying to start the machine proves the energy is truly isolated. A switch can be mislabeled or wired to another circuit, so only a start attempt shows it is dead. Afterward the controls go back to off, and the lock stays on until the work is done.',
        },
      },
      { pause: `Any questions on power lines, lockout or backing machines? Say so now. It is much cheaper than finding out the other way.` },
    ],
    recap: [
      'Treat every overhead line as live. A tipped object reaches its full length, so stand a length plus 10 feet away, or have the line de-energized.',
      'If equipment touches a line, the operator stays in the cab, others stay back, and someone calls 911 and the utility.',
      'Lockout runs prepare, notify, shut down, isolate, lock and tag, release stored energy, and finally try to start it.',
      'A backing machine at 3 mph covers about 4.4 feet a second. Use a spotter, make eye contact and know the blind spots.',
    ],
    words: [
      { term: 'de-energize', means: 'shut off and ground a line or machine so no electricity can reach it' },
      { term: 'stored energy', means: 'power still in a machine after it is off, like a raised load, a spring or hydraulic pressure' },
      { term: 'isolate', means: 'cut a machine off from its energy source with a switch, breaker, valve or plug' },
      { term: 'spotter', means: 'a worker who watches a moving machine’s blind side and signals the operator' },
      { term: 'blind spot', means: 'the area around a machine the operator cannot see' },
    ],
    homework: {
      deed: 'Map the energy sources of a household appliance',
      how: '1. Pick one appliance at home that is safe to look at but not open, like a lawn mower or a garage door opener. 2. Write down every energy source: electric plug, battery, gasoline, springs, a blade that keeps spinning, a door that can fall. 3. Write what the lockout steps would be to clear a jam, ending with the verify step. Do not open or work on anything; this is a paper plan.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm203-8',
    title: 'Recordable or not: the logs and the rates',
    minutes: 13,
    goals: [
      'Decide whether an injury is first aid or a recordable case',
      'Compute a total recordable incident rate and a DART rate',
      'Say which OSHA forms are kept, posted and for how long',
    ],
    steps: [
      {
        say: `Safe sites keep honest records. Today you sort real injuries into first aid and recordable, and turn the counts into rates an owner can compare.`,
        board: {
          title: 'Recordable or Not',
          lines: [
            'First aid versus medical treatment',
            'The three OSHA forms',
            'TRIR and DART rates',
            'Reading a rate like an owner',
          ],
        },
      },
      { say: `Employers with more than 10 employees must keep injury records. Very small ones skip the logs but still must report a death or hospital stay.` },
      {
        say: `A case is recordable if it is a work-related injury or illness that meets one of these tests. Everything else is just first aid.`,
        board: {
          title: 'What makes a case recordable',
          lines: [
            'Death',
            'Days away from work',
            'Restricted work or transfer to another job',
            'Medical treatment beyond first aid',
            'Loss of consciousness, or a significant diagnosed injury',
          ],
        },
      },
      {
        say: `OSHA gives a list of first aid. People trip on the lines between a bandage and a stitch, and between a pill off the shelf and a prescription.`,
        board: {
          title: 'First aid only (not recordable)',
          lines: [
            'Cleaning a cut, adhesive bandages, gauze',
            'Tetanus shot',
            'Flushing an eye with water',
            'Non-prescription medicine at normal strength',
            'Hot or cold packs and elastic bandages',
          ],
        },
      },
      { say: `Work-related means something at work caused or contributed to the injury. In a doubtful case the safety manager decides, using OSHA’s own rules.` },
      {
        say: `Medical treatment is the other side. Stitches, a prescription drug, physical therapy, or a cast all push a case over the line to recordable.`,
        board: {
          title: 'Medical treatment (recordable)',
          lines: [
            'Stitches or staples to close a wound',
            'Prescription medicine',
            'A cast, or a broken bone set by a doctor',
            'Physical therapy or chiropractic treatment',
            'Days away or restricted duty, whatever the treatment',
          ],
        },
      },
      {
        check: {
          ask: `A carpenter cuts his thumb. A coworker cleans it and puts on an adhesive bandage, and he goes back to work. Is this recordable?`,
          replies: [
            `Yes, any cut is recordable`,
            `Yes, because it bled`,
            `No. Cleaning and an adhesive bandage are first aid.`,
            `No, because he is an apprentice`,
          ],
          right: 2,
          why: `Cleaning the wound and an adhesive bandage are on the first-aid list, with no lost time and no restricted work. If it needed stitches, it would be recordable.`,
        },
      },
      { say: `Days away are counted in calendar days, weekends included, starting the day after the injury. OSHA caps the count at 180 days.` },
      {
        lab: {
          title: 'Sorting the injury cards',
          at: 0,
          intro: `Come to the demonstration table. Renata has four injury cards from the week. Sort each one: first aid, or recordable.`,
          steps: [
            {
              do: 'Read the first card',
              ask: 'A worker gets sawdust in his eye. He flushes it at the eyewash station and goes back to work. What is it?',
              replies: ['First aid only', 'Recordable'],
              right: 0,
              why: `Flushing an eye with water is first aid, and he lost no time. Not recordable.`,
            },
            {
              do: 'Read the second card',
              ask: 'A laborer’s cut needs six stitches at urgent care, and he is back next day. What is it?',
              replies: ['First aid only', 'Recordable'],
              right: 1,
              why: `Stitches are medical treatment beyond first aid. It is recordable even though he lost no days.`,
            },
            {
              do: 'Read the third card',
              ask: 'A worker strains his back, takes a prescription muscle relaxant and is moved to light duty for a week. What is it?',
              replies: ['First aid only', 'Recordable'],
              right: 1,
              why: `A prescription drug and restricted work each make it recordable, and the light-duty week also counts it as a DART case.`,
            },
            {
              do: 'Read the fourth card',
              ask: 'A roofer gets a tetanus shot after stepping on a nail and is not hurt. What is it?',
              replies: ['First aid only', 'Recordable'],
              right: 0,
              why: `A tetanus shot alone is first aid. If the puncture needed treatment beyond that, it would change.`,
            },
          ],
          record: `In your own words: what is the difference between first aid and medical treatment?`,
          after: `Four cards, four calls. Accuracy matters because the log is a legal record, and honest numbers protect everyone.`,
        },
      },
      { say: `Workers may report an injury without fear. Zero-injury prizes can push people to hide cases, and OSHA can cite punishing a worker who reports.` },
      {
        say: `Three forms matter. The 300 is the running log. The 301 describes each case. The 300A is a yearly summary posted where workers can see it.`,
        board: {
          title: 'The OSHA forms',
          lines: [
            '300 Log: one line a recordable case',
            '301 Report: details of each case, within 7 days',
            '300A Summary: posted Feb 1 to April 30 each year',
            'Keep all three for 5 years',
            'Workers may see the log',
          ],
        },
      },
      {
        say: `Now the rates. You met TRIR in unit one. A second rate, DART, counts only the serious cases: days away, restricted or transferred.`,
        board: {
          title: 'The two rates',
          lines: [
            'TRIR = recordable cases × 200,000 ÷ hours worked',
            'DART = days away, restricted or transferred cases',
            '       × 200,000 ÷ hours worked',
            '200,000 hours = 100 workers for one year',
            'A lower rate is better',
          ],
        },
      },
      {
        solve: {
          title: 'Compute both rates',
          prompt: 'A contractor logged 5 recordable cases in 250,000 hours worked. Two of them involved days away, restricted work or transfer. What is its TRIR?',
          answer: 4,
          hints: [
            'Cases × 200,000 ÷ hours: 5 × 200,000 = 1,000,000.',
            'Divide by 250,000.',
          ],
          solution: '5 × 200,000 = 1,000,000. 1,000,000 ÷ 250,000 = 4.0. For DART use the 2 serious cases: 2 × 200,000 ÷ 250,000 = 1.6.',
          after: 'A TRIR of 4.0 and a DART of 1.6. Owners ask for both when they pick a contractor, so both matter.',
        },
      },
      {
        solve: {
          title: 'Estimate the hours, then the rate',
          prompt: 'A small firm has 40 full-time workers, each working 2,000 hours in a year. It had 2 recordable cases. What is its TRIR? Use cases × 200,000 ÷ hours.',
          answer: 5,
          hints: [
            'Hours worked = 40 workers × 2,000 hours.',
            'That is 80,000 hours. Then 2 × 200,000 ÷ 80,000.',
          ],
          solution: 'Hours = 40 × 2,000 = 80,000. TRIR = 2 × 200,000 ÷ 80,000 = 5.0. A small firm swings a lot on a single case, so owners also look at several years.',
          after: 'Five, from only two cases. Small firms see big swings, so read one year’s rate with care.',
        },
      },
      { say: `The Bureau of Labor Statistics publishes average rates by trade. Owners compare a firm’s rate to others doing similar work, not to every industry.` },
      { say: `Near misses never appear in a rate, so good firms track them too. A rising count of reported near misses often means a safer, more honest crew.` },
      {
        check: {
          ask: `Firm A has a TRIR of 2.1. Firm B has a TRIR of 6.4. Both worked about the same hours. What is the fair reading?`,
          replies: [
            `Firm A had fewer recordable cases for the hours worked, so it looks safer.`,
            `Firm B is safer because it records more cases.`,
            `They are equal because the hours match.`,
            `The rates mean nothing without the company’s age.`,
          ],
          right: 0,
          why: `A lower rate means fewer cases for the same amount of work. One year can mislead, so owners also ask for several years and for how the firm acts on its near misses.`,
        },
      },
      {
        note: {
          prompt: `Write how you would explain to a new worker why every recordable case, even a small one, gets logged honestly.`,
          example: `The log is a legal record and it shows where the real hazards are. Hiding a case leaves the hazard in place and can mean fines. An honest number helps us fix things before someone is hurt worse.`,
        },
      },
      { pause: `Any questions on the logs or the rates? Take a moment. It is a place where honesty pays for itself.` },
    ],
    recap: [
      'A case is recordable with death, days away, restricted work, medical treatment beyond first aid, or loss of consciousness.',
      'First aid includes cleaning a cut, an adhesive bandage, a tetanus shot and flushing an eye. Stitches and prescription drugs are treatment.',
      'The 300 log lists cases, the 301 describes each within 7 days, and the 300A summary is posted Feb 1 to April 30. Keep all for 5 years.',
      'TRIR and DART = cases × 200,000 ÷ hours. TRIR counts all recordables; DART counts only days away, restricted or transferred cases.',
    ],
    words: [
      { term: 'recordable case', means: 'a work-related injury or illness needing more than first aid, or causing lost or restricted time' },
      { term: 'first aid', means: 'simple one-time care on OSHA’s list, such as cleaning a cut or an adhesive bandage' },
      { term: 'DART rate', means: 'days away, restricted or transferred cases × 200,000 ÷ hours worked' },
      { term: 'OSHA 300 log', means: 'the running list of a firm’s recordable work injuries and illnesses' },
      { term: 'OSHA 300A', means: 'the yearly summary of the log, posted for workers from Feb 1 to April 30' },
    ],
    homework: {
      deed: 'Sort ten injuries and compute a rate on paper',
      how: '1. Write ten everyday injuries you or your family have had, like a cut, a sprain or a burn. 2. Beside each, write whether it would be first aid or recordable, with a reason from the lists. 3. Then compute the TRIR for a made-up firm: 3 recordable cases in 90,000 hours. Keep the page.',
      link: 'https://www.osha.gov/recordkeeping',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm203-9',
    title: 'Inspection day: scaffolds, lifts and ladders',
    minutes: 14,
    goals: [
      'Run a pre-shift scaffold inspection and tag it green, yellow or red',
      'State the key rules for boom lifts and scissor lifts',
      'Report a red-tagged scaffold to a superintendent in a clear message',
    ],
    steps: [
      {
        say: `It is Monday, 6:45 AM. Renata hands you a clipboard: you are the competent person today. Your job is to find what is wrong before the crew does.`,
        board: {
          title: 'Inspection Day',
          lines: [
            'Scaffold: the pre-shift walk-around',
            'Tags: green, yellow, red',
            'Aerial lifts: boom and scissor',
            'Telling the superintendent',
          ],
        },
      },
      { say: `A competent person finds hazards and stops work to fix them. Inspect scaffolds before every shift and after anything that could damage one.` },
      {
        say: `Work from the ground up. Footing first, because every scaffold that stands is standing on something.`,
        board: {
          title: 'Scaffold walk-around',
          lines: [
            'Base plates on firm, level footing: no blocks or bricks',
            'Frames plumb, braces in, pins in',
            'Planks full width, no gap over 1 inch',
            'Planks overhang their supports 6 to 12 inches',
            'Guardrails at 10 feet; a ladder or stair if over 2 feet up',
          ],
        },
      },
      { say: `Only trained people may erect, move or alter a scaffold, under a competent person. Never pull a pin or add a level without that person’s word.` },
      { say: `Nobody climbs the cross braces. A scaffold needs a ladder, a stair tower or a built-in way up. Climbing braces is how people fall.` },
      { say: `A freestanding scaffold is only as stable as it is wide. Taller than four times its base width, it must be tied to the building, guyed or braced.` },
      {
        solve: {
          title: 'How tall before it must be tied?',
          prompt: 'A freestanding scaffold has a base that measures 5 feet across. Using the 4-to-1 rule for height to base width, how tall can it stand before it must be tied, guyed or braced?',
          answer: 20,
          unit: 'feet',
          hints: [
            'The limit is four times the base width.',
            '4 × 5 feet.',
          ],
          solution: '4 × 5 ft = 20 ft. Taller than that, the scaffold must be tied to the building, guyed or braced to stop it tipping. Wider bases allow taller freestanding scaffolds.',
          after: 'Twenty feet. A tie to the wall is the cheapest insurance on a job site.',
        },
      },
      {
        say: `Most sites tag scaffolds so everyone can read the verdict at the ladder. OSHA does not set the colors, but the habit is almost universal.`,
        board: {
          title: 'Scaffold tags',
          lines: [
            'GREEN: inspected, safe to use as tagged',
            'YELLOW: use with care; a named limit or hazard',
            'RED: do not use; no one climbs until it is fixed',
            'Date, time and your name on every tag',
          ],
        },
      },
      { say: `Re-inspect after wind, rain, a knock from equipment or any change to the scaffold. The tag is updated every time, not just on Mondays.` },
      {
        check: {
          ask: `You find a scaffold level with one plank missing at the open side. Workers are lined up to climb. What do you do?`,
          replies: [
            `Yellow-tag it and tell them to watch their step`,
            `Let them use it until lunch, then fix it`,
            `Tag it red, keep them off, and call for the planking to be fixed`,
            `Green-tag it, since the rest is fine`,
          ],
          right: 2,
          why: `A missing plank is a fall hazard a few steps from the crew, so the scaffold is red-tagged and closed until fixed. Watching your step is not a control.`,
        },
      },
      {
        say: `Now lifts. A boom lift reaches out and sways, so the rule is a full-body harness and a lanyard, clipped to the manufacturer’s anchor on the basket.`,
        board: {
          title: 'Aerial lifts',
          lines: [
            'Pre-use inspection every shift; read the manual',
            'Boom lift: harness and lanyard to the basket anchor',
            'Never tie off to a pole or building next to the basket',
            'Scissor lift: guardrails in place, gate closed',
            'Stay under the rated load; look overhead and below',
          ],
        },
      },
      { say: `Scissor lifts have guardrails, and some makers require a harness too. Follow the manual and your employer’s policy, and never stand on the rails.` },
      { say: `Before raising a lift, check the ground for holes, slopes, soft fill and curbs. Look overhead for power lines and beams.` },
      { say: `Lift operators must be trained and authorized by the employer. A card from last year’s job does not cover this machine until someone checks.` },
      {
        check: {
          ask: `A worker in a boom-lift basket clips his lanyard to a steel beam next to the basket, then the basket moves. What is the danger?`,
          replies: [
            `None. A steel beam is stronger than the basket.`,
            `He can be pulled out of the basket as it moves away.`,
            `The lanyard will rust.`,
            `The beam gets overloaded.`,
          ],
          right: 1,
          why: `If the basket moves while he is clipped to a fixed object, he is yanked out. A lanyard goes only to the basket’s own anchor point.`,
        },
      },
      { say: `Write down what you find. A dated checklist with your name is proof the inspection happened, and it is the first thing an OSHA inspector asks to see.` },
      {
        lab: {
          title: 'Walking the scaffold at the house frame',
          at: 1,
          intro: `Come to the house frame. A masonry crew has a scaffold at the east wall, and the first block is due at seven. Walk it and call each item.`,
          steps: [
            {
              do: 'Look at the footing',
              see: 'One leg stands on a stack of loose bricks over soft fill. A base plate is missing under another leg.',
            },
            {
              do: 'Call the footing',
              ask: 'What is the right call?',
              replies: ['It is fine if the bricks are stacked evenly', 'Set it right on base plates over firm footing', 'Add a third brick'],
              right: 1,
              why: `Bricks crush and shift, and soft fill settles. The legs need base plates on firm, level footing, such as mudsills.`,
            },
            {
              do: 'Check the platform',
              see: 'Two planks lie with a gap of about 3 inches between them. The top level has no guardrail at its open side. The platform is 12 feet up.',
            },
            {
              do: 'Judge the platform',
              ask: 'Which rule does this break?',
              replies: ['Planks must have no gap over 1 inch, and guardrails start at 10 feet', 'Gaps up to 6 inches are fine', 'Rails are only needed at 20 feet'],
              right: 0,
              why: `Gaps may not exceed 1 inch, and fall protection on a scaffold starts at 10 feet. The platform fails both.`,
            },
            {
              do: 'Tag the scaffold',
              ask: 'Which tag goes on?',
              replies: ['Green', 'Yellow', 'Red'],
              right: 2,
              why: `Footing, planking and rails are all wrong. It is red-tagged and closed until the scaffold crew fixes it and you walk it again.`,
            },
          ],
          record: `In your own words: what do you check first on any scaffold, and why that first?`,
          after: `Footing, planks, rails, tag. That walk takes ten minutes and it is the best ten minutes of the day.`,
        },
      },
      {
        code: {
          title: 'Report a red-tagged scaffold',
          kind: 'write',
          prompt: `Write a message of 50 to 130 words to the superintendent reporting the red-tagged scaffold: where it is, what you found, what you did, and what you need from her.`,
          starter: `The scaffold is bad. Please fix it.`,
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says which scaffold, where', uses: 'scaffold', flags: 'i' },
            { name: 'Says it is red-tagged', uses: 'red', flags: 'i' },
            { name: 'Names at least one specific fault', uses: 'plank|brace|guardrail|rail|footing|base plate|gap', flags: 'i' },
            { name: 'Asks for something clear', uses: 'please|need|request|can you|could you', flags: 'i' },
          ],
          hints: [
            `Start with the fact: which scaffold, where, and that you red-tagged it.`,
            `Name the faults: the footing, the planks and the missing rail, with numbers if you have them.`,
            `End with what you need and what happens next, such as sending the crew and re-inspecting.`,
          ],
          solution: `Renata, I red-tagged the east wall scaffold at 7:10 this morning. The footing is loose bricks over soft fill, two planks have a 3-inch gap, and the top level has no guardrail at its open side. No one is on it, and I told the masons to stay off. Please send the scaffold crew to reset the base plates, close the gap and add the rail. I will re-inspect when they finish and change the tag if it passes. Can the masons start on the ground-floor wall in the meantime?`,
          review: `Look for the facts first (which scaffold, red-tagged), specific faults, what was done to keep people safe, a clear request, and a plain, calm tone with no blame.`,
          after: `That message could be read in ten seconds and acted on. That is how safety news should travel.`,
        },
      },
      {
        note: {
          prompt: `Write the first five things you check on a scaffold, in order, and what you do if one is wrong.`,
          example: `Footing and base plates. Frames plumb and braced. Planks full, gaps under 1 inch. Rails at 10 feet and a safe way up. Tag it. If one is wrong: red tag, keep people off, report.`,
        },
      },
      { pause: `Any questions on scaffolds or lifts? When you hold the clipboard, you are the person who says stop. It is a real power, so use it.` },
    ],
    recap: [
      'A competent person inspects scaffolds before each shift: footing, frames, braces, planks (gaps of 1 inch or less), rails at 10 feet and a safe way up.',
      'A freestanding scaffold taller than four times its base width must be tied, guyed or braced. Tags show green, yellow or red.',
      'In a boom lift, wear a harness clipped to the basket’s own anchor only. Check the ground and overhead before raising any lift.',
      'Report a red tag with the facts first: where, what you found, what you did and what you need.',
    ],
    words: [
      { term: 'base plate', means: 'the flat steel plate under a scaffold leg that spreads its load over the footing' },
      { term: 'mudsill', means: 'a plank or timber under a base plate that spreads the load over soft ground' },
      { term: 'red tag', means: 'a tag meaning do not use: it stays until a competent person clears the equipment' },
      { term: 'boom lift', means: 'a lift with a long arm that reaches up and out, with a harness anchor on the basket' },
      { term: 'scissor lift', means: 'a lift that rises straight up on crossed supports, with guardrails around the platform' },
    ],
    homework: {
      deed: 'Write an inspection checklist and test it on a ladder',
      how: '1. On one page, write a pre-use checklist for a ladder with at least eight yes/no items, such as rungs, rails, feet, labels and the duty rating. 2. Use it on a real ladder at home, school or work, without climbing. 3. Write a three-sentence message to the owner or person in charge saying what you found, using the clear, facts-first form from class.',
      link: 'https://www.osha.gov/scaffolding',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm203-10',
    title: 'Hazard communication: labels, SDS and silica',
    minutes: 14,
    goals: [
      'Read a chemical label and a safety data sheet for what you need',
      'Name the controls for wet concrete and for silica dust',
      'Tell a foreman in writing how a crew will cut block safely',
    ],
    steps: [
      {
        say: `Amos is about to cut block with a new saw and a product he has never used. The crew has a right to know what is in the air and on the skin.`,
        board: {
          title: 'Hazard Communication',
          lines: [
            'The right to know: labels and SDS',
            'Wet concrete and skin',
            'Silica dust from cutting block',
            'Writing it up for the foreman',
          ],
        },
      },
      { say: `OSHA’s Hazard Communication standard covers construction too. Employers need a written program, labels, data sheets and training.` },
      { say: `A site has many employers. The general contractor usually keeps a master file of SDS. Learn on day one where it is and who to ask.` },
      {
        say: `Every chemical container has a label with six parts. You can read a label in under a minute once you know the parts.`,
        board: {
          title: 'The label',
          lines: [
            'Product name',
            'Signal word: DANGER (more severe) or WARNING',
            'Hazard statements: what it can do to you',
            'Pictograms: symbols in red diamonds',
            'Precautions and the supplier’s contact details',
          ],
        },
      },
      {
        say: `The pictograms are a quick code. A flame is flammable. Corrosion is burns. An exclamation mark is irritation or lesser harm. A skull is toxic.`,
        board: {
          title: 'Common pictograms',
          lines: [
            'Flame: catches fire',
            'Corrosion: burns skin, damages eyes',
            'Exclamation mark: irritant, harmful',
            'Skull and crossbones: poisonous',
            'Health hazard: long-term harm, such as cancer or lungs',
          ],
        },
      },
      { say: `The label is the short version. The safety data sheet, the SDS, is the long one. Employers keep one for each chemical, within workers’ reach.` },
      {
        say: `Every SDS has the same 16 sections in the same order, so you can jump to what you need. Four of them matter most on a job.`,
        board: {
          title: 'The SDS: the sections you use',
          lines: [
            'Section 2: hazards of the product',
            'Section 4: first-aid measures',
            'Section 7: handling and storage',
            'Section 8: exposure controls and PPE',
            'Section 13: disposal',
          ],
        },
      },
      {
        check: {
          ask: `A worker gets a splash of a solvent in his eye. Which SDS section tells the crew what to do right away?`,
          replies: [
            `Section 2, hazards`,
            `Section 4, first-aid measures`,
            `Section 9, physical properties`,
            `Section 13, disposal`,
          ],
          right: 1,
          why: `Section 4 lists first aid for each kind of exposure. Section 2 names the hazards, but it is section 4 that tells you what to do first.`,
        },
      },
      { say: `Training comes before exposure. You are taught the hazards of a chemical before you first work with it, not after you have a rash.` },
      {
        say: `Wet concrete is a chemical hazard too. It is strongly alkaline, and it can burn skin through wet clothing without hurting at first.`,
        board: {
          title: 'Wet concrete and skin',
          lines: [
            'Alkaline, so burns can appear hours later',
            'Waterproof gloves and tall rubber boots',
            'Never kneel in it in ordinary pants',
            'Wash with clean water at once; remove wet clothes',
            'Eyes: rinse with water for 15 minutes; get care',
          ],
        },
      },
      { say: `Never use a container that has lost its label. Unlabeled means unknown. Ask the person who filled it, and if no one knows, do not guess.` },
      { say: `Next, silica. Cutting concrete, block, brick or stone throws off fine dust that gets deep into the lungs. It causes silicosis and lung cancer.` },
      {
        say: `OSHA’s silica rule has a table of common tasks with the control each one needs. The usual answer is water on the blade or dust collection.`,
        board: {
          title: 'Silica: the numbers and the fix',
          lines: [
            'Action level: 25 micrograms per cubic meter, 8-hour average',
            'Permissible limit: 50 micrograms per cubic meter',
            'Control first: water on the blade or a dust collector',
            'No dry sweeping; no compressed air to clean up',
            'A written plan, and a competent person to run it',
          ],
        },
      },
      {
        solve: {
          title: 'How far over the limit?',
          prompt: 'A sample shows a worker breathed an 8-hour average of 75 micrograms of silica per cubic meter. The limit is 50. By what percent is the reading over the limit?',
          answer: 50,
          unit: 'percent',
          hints: [
            'The reading is 75 and the limit is 50: the difference is 25.',
            'Divide that 25 by the limit, 50.',
          ],
          solution: '75 − 50 = 25 over the limit. 25 ÷ 50 = 0.5, so the reading is 50 percent over. It also exceeds the 25 action level, so the employer must improve the controls and re-test.',
          after: 'Fifty percent over. That job needs better controls before the next shift, not a better mask.',
        },
      },
      { say: `A mask is a last resort, and a respirator must fit. It needs a fit test, and a beard under the seal can ruin it. Source controls come first.` },
      {
        check: {
          ask: `A crew finishes cutting block. A worker grabs a broom to dry-sweep the dust, and another offers compressed air. What is the right way?`,
          replies: [
            `Compressed air, because it is faster`,
            `Either one, if the crew wears masks`,
            `A dry broom, if it is done outdoors`,
            `Wet the dust down or use a HEPA vacuum`,
          ],
          right: 3,
          why: `Dry sweeping and compressed air throw the dust back into the air. Wetting it or using a HEPA vacuum keeps it down, and that is what the rule calls for.`,
        },
      },
      {
        lab: {
          title: 'Reading a bag of cement',
          at: 2,
          intro: `Come to the materials bench. There is a bag of cement here with its label and SDS beside it. Find what the crew needs to know.`,
          steps: [
            {
              do: 'Read the label',
              see: 'The label says DANGER. There is a corrosion pictogram and a health hazard pictogram. It warns of serious eye damage, skin burns and cancer risk from silica.',
            },
            {
              do: 'Read the signal word',
              ask: 'What does DANGER tell you?',
              replies: ['It is the more severe of the two signal words', 'It is the milder signal word', 'It only applies to children'],
              right: 0,
              why: `DANGER marks the more severe hazards. WARNING is the milder word. Cement carries DANGER for eye damage and burns.`,
            },
            {
              do: 'Open the SDS to find the PPE',
              ask: 'Which section lists gloves, eye protection and respirators?',
              replies: ['Section 8, exposure controls and PPE', 'Section 14, transport', 'Section 16, other information'],
              right: 0,
              why: `Section 8 lists exposure limits and the protective equipment to wear. It is the page a crew uses most.`,
            },
            {
              do: 'Check what to do about wet cement in a boot',
              ask: 'Cement runs over the top of a worker’s boot. What is the first move?',
              replies: ['Finish the job, then wash', 'Take the boot off, rinse the skin with clean water at once', 'Rub it with a dry cloth'],
              right: 1,
              why: `Alkaline burns build while the cement sits on the skin. Remove the wet boot and clothing and rinse with water right away, then get care if the skin is red or sore.`,
            },
          ],
          record: `In your own words: what do you read first on a new product, the label or the SDS, and why?`,
          after: `Label, SDS, section 8. Two minutes of reading, and the crew knows what they are handling.`,
        },
      },
      {
        code: {
          title: 'Tell the foreman how the block will be cut',
          kind: 'write',
          prompt: `Write a note of 40 to 120 words to the foreman on how the crew will cut block tomorrow. Name the dust control, the respirator, how the dust is cleaned up and the SDS.`,
          starter: `We will cut block tomorrow. Be careful about dust.`,
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names a dust control', uses: 'water|dust collect|vacuum', flags: 'i' },
            { name: 'Mentions a respirator', uses: 'respirator|fit[- ]test', flags: 'i' },
            { name: 'Says how dust is cleaned up', uses: 'sweep|HEPA|wet', flags: 'i' },
            { name: 'Mentions the SDS', uses: 'SDS|safety data', flags: 'i' },
          ],
          hints: [
            `Say how the dust is controlled at the saw, not just that the crew will be careful.`,
            `Add the respirator and that each person is fit-tested.`,
            `Say how the dust is cleaned afterward, and that the SDS is at the gang box.`,
          ],
          solution: `Tomorrow we cut block with the saw fed by water at the blade, so the dust stays wet. Everyone cutting will wear a fit-tested respirator, and nobody with a beard on the seal. When we are done, we wet the dust down or use a HEPA vacuum: no dry sweeping and no compressed air. The SDS for the saw’s blade and the block is in the gang box, and I will go over it at the toolbox talk before we start.`,
          review: `Look for a control at the source (water or dust collection), a fit-tested respirator, safe cleanup, the SDS and a plain, direct tone a foreman can act on.`,
          after: `That note covers what the rule asks for in under a minute of reading. Short notes get used.`,
        },
      },
      {
        note: {
          prompt: `Write the three things you check before using any new chemical on a job.`,
          example: `Read the label and signal word. Find the SDS and read sections 4 and 8. Ask what PPE and controls the job needs before I start.`,
        },
      },
      { pause: `Any questions on labels, sheets or silica? This is the part of safety where the danger is invisible, so it is worth being sure.` },
    ],
    recap: [
      'A label has the product name, a signal word (DANGER or WARNING), hazard statements, pictograms, precautions and the supplier.',
      'Every SDS has 16 sections. Section 4 is first aid, section 7 handling, section 8 exposure controls and PPE.',
      'Wet concrete is alkaline and burns skin. Use waterproof gloves and boots, and wash with clean water at once.',
      'Silica limit is 50 micrograms per cubic meter (action level 25). Use water or dust collection first. No dry sweeping or compressed air.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: 16 sections on a chemical’s hazards, first aid, handling and protection' },
      { term: 'signal word', means: 'DANGER or WARNING on a label, showing how severe the hazard is' },
      { term: 'pictogram', means: 'a symbol in a red diamond on a label that shows the kind of hazard' },
      { term: 'respirable silica', means: 'fine dust from cutting concrete, block, brick or stone that can reach deep in the lungs' },
      { term: 'fit test', means: 'a check that a respirator seals to your face, required before you wear one on the job' },
    ],
    homework: {
      deed: 'Read the label and SDS of a product you own',
      how: '1. Pick one household product, like a drain cleaner or a paint thinner, and read its label. Write down its signal word and its pictograms. 2. Find its SDS by searching the product name and "SDS" on the maker’s website. 3. Write down what sections 4 and 8 say. Do not open, mix or use the product; this is reading only.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm203-11',
    title: 'Heat, first aid and the emergency plan',
    minutes: 14,
    goals: [
      'Spot heat illness and say what to do for heat exhaustion and heat stroke',
      'Plan water and rest for a crew on a hot day',
      'Write an emergency card a crew could use in a real emergency',
    ],
    steps: [
      {
        say: `It is July, the forecast says 94, and it is Dev’s first day on the crew. Today’s hazard makes no headlines but hurts people every summer.`,
        board: {
          title: 'Heat, First Aid and Emergencies',
          lines: [
            'Heat illness and who is at risk',
            'Water, rest and shade',
            'What to do if someone goes down',
            'The emergency action plan',
          ],
        },
      },
      { say: `Heat illness is a hazard even in the shade, and humidity makes it worse. Sweat cannot cool you if it cannot evaporate.` },
      { say: `New workers are the most at risk. The body needs days to adjust, and many deaths from heat come in the first week on a job.` },
      {
        say: `NIOSH recommends easing in. A new worker does about 20 percent of a normal load the first day and adds no more than 20 percent a day.`,
        board: {
          title: 'Easing in',
          lines: [
            'New worker: 20% on day 1, then add 20% a day',
            'Experienced worker: 50%, 60%, 80%, 100% over four days',
            'More breaks in the hottest hours',
            'Watch everyone, and pair people up',
          ],
        },
      },
      {
        say: `The three basics are water, rest and shade. Drink before you are thirsty. About a cup every 15 to 20 minutes is the standard advice.`,
        board: {
          title: 'Water, rest, shade',
          lines: [
            'Water: about 1 cup every 15 to 20 minutes',
            'Rest in the shade or in an air-conditioned space',
            'Heaviest work early in the day',
            'Light clothes and a hard hat with a brim or shade',
          ],
        },
      },
      {
        solve: {
          title: 'How much water for the crew?',
          prompt: 'A crew of 6 works an 8-hour day. Each person drinks one cup (8 ounces) every 20 minutes. There are 16 cups in a gallon. How many gallons of water must the crew have for the day?',
          answer: 9,
          unit: 'gallons',
          hints: [
            'One cup every 20 minutes is 3 cups an hour, so 24 cups in 8 hours for each person.',
            '24 cups × 6 people = 144 cups. Divide by 16.',
          ],
          solution: '3 cups × 8 hours = 24 cups each. 24 × 6 = 144 cups. 144 ÷ 16 = 9 gallons. Bring more than the minimum: hot days and hard work need extra.',
          after: 'Nine gallons for six people. Carrying the water to the crew is a safety job, not a favor.',
        },
      },
      {
        say: `Know the two stages. Heat exhaustion is heavy sweating, a weak fast pulse, dizziness, headache, nausea or cramps. Cool the person and rest them.`,
        board: {
          title: 'Heat exhaustion',
          lines: [
            'Heavy sweat, cool clammy skin',
            'Dizziness, headache, nausea, cramps, tiredness',
            'Move to a cool place; loosen or remove extra clothing',
            'Cool with wet cloths; sip water if awake',
            'Get medical help if it does not improve or he vomits',
          ],
        },
      },
      {
        say: `Heat stroke is an emergency: the body has stopped cooling itself. Confusion, slurred speech, a collapse or a seizure mean call 911 and cool fast.`,
        board: {
          title: 'Heat stroke: call 911',
          lines: [
            'Confusion, slurred speech, loss of consciousness',
            'Very hot skin, which may be dry or damp',
            'Call 911 first',
            'Cool fast: cold wet cloths, ice packs at neck, armpits, groin',
            'Never give fluids to someone who is not alert',
          ],
        },
      },
      {
        check: {
          ask: `Dev is confused and unsteady, his skin is hot, and he says he feels fine. What is the first move?`,
          replies: [
            `Give him a sports drink and let him sit for an hour`,
            `Send him back to work in the shade`,
            `Call 911 and start cooling him right away`,
            `Wait to see if he gets worse`,
          ],
          right: 2,
          why: `Confusion with hot skin points to heat stroke, which can kill quickly. Call 911 and cool him fast. People in heat stroke often insist they are fine.`,
        },
      },
      { say: `Bleeding calls for firm, direct pressure with a clean cloth, and a call to 911. Courses such as Stop the Bleed teach the rest.` },
      { say: `If someone collapses and is not breathing normally, call 911, begin chest compressions and send for an AED. A certified course teaches how.` },
      { say: `Do not move a person with a possible neck or back injury unless there is danger, such as fire. Keep them still and wait for the medics.` },
      { say: `Now the emergency action plan. Every site needs one, written before the emergency and posted where people can read it.` },
      {
        say: `A good plan answers five questions. Most of them are about the first five minutes, when people freeze if they do not have a script.`,
        board: {
          title: 'The emergency action plan',
          lines: [
            'How do we report it, and who calls 911?',
            'What is the site address for the dispatcher?',
            'Who meets the ambulance at the gate?',
            'Where do we gather, and who counts heads?',
            'Who is trained in first aid and CPR, and where is the kit?',
          ],
        },
      },
      { say: `Many sites have no street number. Put one on the card, along with the cross street and the gate to use, so the ambulance does not drive past you.` },
      {
        check: {
          ask: `A worker is hurt on a new build with no street address. Someone dials 911 and says, “We’re on the new house off Route 9.” What would help most?`,
          replies: [
            `A louder voice on the phone`,
            `A posted address or cross street, and someone sent to the gate to wave the ambulance in`,
            `A second phone call a minute later`,
            `A map on the superintendent’s truck`,
          ],
          right: 1,
          why: `Minutes matter, and ambulances get lost on new sites. A posted address, a gate and a person waving them in cut that delay.`,
        },
      },
      {
        lab: {
          title: 'A hot day at the house frame',
          at: 1,
          intro: `Come to the house frame. It is 94 degrees, and Renata has a new hire, Dev, starting on the second-floor deck. Make the calls.`,
          steps: [
            {
              do: 'Plan Dev’s first day',
              ask: 'What is the right plan for his first day?',
              replies: ['A full day at full pace to prove himself', 'About 20 percent of a normal load, with water and shade breaks', 'No water, so he does not need breaks'],
              right: 1,
              why: `New workers ease in: about 20 percent the first day, adding no more than 20 percent a day, with water and shade breaks.`,
            },
            {
              do: 'Watch him at 2 PM',
              see: 'Dev sits down hard on a stack of lumber. He is pale and soaked in sweat, and his skin is cool and clammy. He says he is dizzy and sick to his stomach.',
            },
            {
              do: 'Name what you see',
              ask: 'What is this likely to be?',
              replies: ['Heat stroke, call 911 at once', 'Heat exhaustion: cool him and rest him', 'Nothing; he is tired'],
              right: 1,
              why: `Heavy sweat, cool clammy skin, dizziness and nausea are heat exhaustion. Move him to shade, cool him and watch closely.`,
            },
            {
              do: 'Ten minutes later, Dev becomes confused',
              see: 'He cannot answer a simple question and slurs his words. His skin has turned hot.',
            },
            {
              do: 'Decide what to do',
              ask: 'What changed, and what now?',
              replies: ['It is heat stroke: call 911 and cool him fast', 'He is dehydrated: give him a big drink', 'Let him sleep it off'],
              right: 0,
              why: `Confusion and hot skin mean the body has stopped cooling itself. Call 911 and cool him with cold wet cloths and ice packs while waiting.`,
            },
          ],
          record: `In your own words: how do you tell heat exhaustion from heat stroke?`,
          after: `Water, rest, watch, call. The line between the two is confusion, and it can come fast.`,
        },
      },
      {
        code: {
          title: 'Write the emergency card',
          kind: 'write',
          prompt: `Write the text for an emergency card to post at the site gate, in 60 to 140 words. Include 911, the site address, where the crew gathers, the nearest hospital and the first-aid trained person.`,
          starter: `If something happens, call someone.`,
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Says to call 911', uses: '911' },
            { name: 'Gives the site address', uses: 'address|street|road|avenue', flags: 'i' },
            { name: 'Names where to gather', uses: 'gather|assembly|meet', flags: 'i' },
            { name: 'Names the hospital', uses: 'hospital', flags: 'i' },
            { name: 'Names a first-aid person', uses: 'first[- ]aid', flags: 'i' },
          ],
          hints: [
            `Open with the main instruction: call 911 and give the address.`,
            `Then say who meets the ambulance and where everyone gathers.`,
            `Add the nearest hospital and the name of the person trained in first aid.`,
          ],
          solution: `EMERGENCY: Call 911 first. Give this address: 214 Alder Street, entrance on the north gate by the fence. Ask Marcus to meet the ambulance at the gate. If we evacuate, gather at the oak tree by the trailer, and Renata counts heads. The nearest hospital is Millbrook General, 3 miles east on Route 9. The first-aid and CPR trained person is Amos, and the kit is in the gang box. Tell the superintendent, then fill in a report.`,
          review: `Look for 911, a real address and gate, who meets the ambulance, an assembly point, a hospital and a named first-aid person, in short lines a frightened person could follow.`,
          after: `That card would work at three in the morning with someone shaking. That is the test of a plan.`,
        },
      },
      {
        note: {
          prompt: `Write what you would do for a coworker who is dizzy and sweating in the heat, and when you would call 911.`,
          example: `Move him to shade, loosen clothing, cool him with wet cloths and give water if he is awake. If he is confused, his skin is hot or he collapses, call 911 and cool him fast.`,
        },
      },
      { pause: `Any questions on heat or the plan? Nobody here is a doctor yet. Take a first-aid and CPR course from a certified trainer.` },
    ],
    recap: [
      'New workers ease in: about 20 percent of a normal load on day one, adding no more than 20 percent a day. Water about every 15 to 20 minutes.',
      'Heat exhaustion is heavy sweat, cool clammy skin, dizziness and nausea: cool and rest. Heat stroke is confusion and hot skin: call 911 and cool fast.',
      'An emergency plan says who calls 911, the address, who meets the ambulance, where to gather and who is first-aid trained.',
      'Many sites have no street number. Post the address and a gate, and send someone to wave the ambulance in.',
    ],
    words: [
      { term: 'heat exhaustion', means: 'illness from heat with heavy sweating, dizziness and nausea, treated by cooling and rest' },
      { term: 'heat stroke', means: 'a life-threatening heat illness with confusion and hot skin: call 911 and cool fast' },
      { term: 'acclimatization', means: 'the days it takes the body to adjust to working in heat' },
      { term: 'emergency action plan', means: 'a written plan for reporting, evacuating and getting help in an emergency' },
      { term: 'assembly point', means: 'the place the crew gathers in an evacuation so someone can count heads' },
    ],
    homework: {
      deed: 'Write and share an emergency card for your home or workplace',
      how: '1. Write an emergency card for a place you spend time, such as your home or a job: address and cross street, 911, a meeting spot outside, the nearest hospital and who knows first aid. 2. Look up the nearest hospital and find the real route. 3. Put the card on the refrigerator or a bulletin board and tell one other person where it is. Keep a photo of it.',
      link: 'https://www.osha.gov/heat',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm203-12',
    title: 'When something goes wrong: near misses and reports',
    minutes: 14,
    goals: [
      'Explain why near misses are reported and what a good report holds',
      'Trace a cause with the five whys and choose a fix that sticks',
      'Write a factual incident report with no blame and no guesses',
    ],
    steps: [
      {
        say: `At 10:40 a 2-by-6 plank slides off the third level of a scaffold and lands on the sidewalk 12 feet below. Nobody is under it. What now?`,
        board: {
          title: 'When Something Goes Wrong',
          lines: [
            'Near misses: free warnings',
            'First actions after an incident',
            'The five whys',
            'The written report',
          ],
        },
      },
      { say: `That is a near miss: an event that did not hurt anyone, but could have. The only difference between it and a death is where somebody was standing.` },
      { say: `Sites that report near misses find hazards before they hurt people. Sites that punish the reporter stop hearing about them, and the hazards stay.` },
      {
        say: `So the first rule is simple: report it, and thank the person who did. Good crews treat near misses as free lessons.`,
        board: {
          title: 'Near misses',
          lines: [
            'An event with no injury that could have caused one',
            'Report every one, to the foreman or supervisor',
            'Thank the person who reports it',
            'Count them: more reports usually means a safer crew',
          ],
        },
      },
      {
        check: {
          ask: `A worker reports a plank that nearly fell. The foreman snaps, “That’s on you. Next time keep your mouth shut.” What is the likely result?`,
          replies: [
            `Fewer injuries, because people are more careful`,
            `More reports, because workers learn to be honest`,
            `Fewer reports, so the real hazards stay hidden`,
            `No change, because reporting is required by law`,
          ],
          right: 2,
          why: `People stop reporting when reporting costs them. The hazards remain, and the next plank may land on someone. A thank-you gets the next report.`,
        },
      },
      {
        say: `If someone is hurt, the order never changes: get help for the injured person, make the area safe, call it in, then start gathering facts.`,
        board: {
          title: 'First actions',
          lines: [
            '1. Care for anyone hurt; call 911 if serious',
            '2. Make the area safe so no one else is hurt',
            '3. Report to the supervisor at once',
            '4. Leave the scene as it is after a serious injury',
            '5. Then gather facts: photos, witnesses, times',
          ],
        },
      },
      { say: `After a death or serious injury, do not change the scene unless it is needed for rescue or safety. OSHA may inspect it and what it sees is evidence.` },
      { say: `Take photos from several angles. Note the time, place, weather and equipment. Talk to each witness alone: ask what they saw, not what they think.` },
      {
        say: `Now cause. A cause is rarely one person’s slip. The five whys is a way to keep asking why until you reach something you can change.`,
        board: {
          title: 'The five whys',
          lines: [
            'Start with the event: the plank fell',
            'Ask why it happened. Write the answer.',
            'Ask why again about that answer. Repeat.',
            'Stop at a cause you can fix: a system, a rule, a tool',
            'Fix that, and the whole chain breaks',
          ],
        },
      },
      {
        say: `Notice what the chain avoids: “he was careless.” That is a dead end. You cannot fix careless. You can fix a missing toeboard or a checklist.`,
      },
      {
        check: {
          ask: `After the plank fell, an investigator writes the cause as, “The worker should have been more careful.” What is wrong with that?`,
          replies: [
            `Nothing; it is the common cause of most incidents`,
            `It is a blame, not a cause, and it points to no fix`,
            `It is too short`,
            `It is true, but should be written in a different place`,
          ],
          right: 1,
          why: `“Be more careful” names a person and offers nothing to change. The cause to find is something in the work: a missing toeboard, no tie, a bad checklist.`,
        },
      },
      {
        say: `Once you reach the cause, choose the fix from the ladder you know. Eliminate or engineer it first. A reminder at the next toolbox talk is the weakest.`,
        board: {
          title: 'A fix that sticks',
          lines: [
            'Strongest: remove the hazard or build a physical control',
            'Next: change the process or the checklist',
            'Weakest: tell people to be careful',
            'Name an owner and a date for every fix',
            'Check later that the fix is still in place',
          ],
        },
      },
      {
        lab: {
          title: 'Five whys at the house frame',
          at: 1,
          intro: `Come to the house frame. This is the scaffold where the plank fell. Walk the chain of whys with Renata and find a fix that holds.`,
          steps: [
            {
              do: 'Why did the plank fall?',
              ask: 'The first answer is...',
              replies: ['It slid off the open edge of the platform when a wheelbarrow bumped it', 'The worker was careless', 'It was windy'],
              right: 0,
              why: `Start with what physically happened, not with a person. The plank slid off the edge when it was bumped.`,
            },
            {
              do: 'Why could it slide off?',
              ask: 'The next answer is...',
              replies: ['Nothing held it: the platform had no toeboard on that side', 'People are not trained', 'The plank was wet'],
              right: 0,
              why: `A toeboard 3½ inches high stops things from rolling or sliding off the edge. This platform did not have one.`,
            },
            {
              do: 'Why was there no toeboard?',
              see: 'The scaffold order listed guardrails and planking but not toeboards. The crew built what was on the list.',
            },
            {
              do: 'Why was it not on the list?',
              ask: 'The root cause is...',
              replies: ['The scaffold checklist has no line for toeboards', 'The crew did not care', 'The scaffold was too old'],
              right: 0,
              why: `The checklist did not ask for toeboards, so nobody caught it. A checklist is something you can fix.`,
            },
            {
              do: 'Pick the fix',
              ask: 'Which fix is strongest?',
              replies: ['Add toeboards and a toeboard line to the checklist', 'Tell the crew to watch their planks', 'Put up a sign'],
              right: 0,
              why: `A toeboard is a physical control, and the checklist change makes sure every scaffold gets one. A reminder or a sign depends on memory.`,
            },
          ],
          record: `In your own words: why is “he was careless” a poor place to stop?`,
          after: `Five whys got from a plank to a checklist. That is the whole point of looking for causes: change the system, not the person.`,
        },
      },
      {
        say: `Last, the report. It is a legal and business document, so it states facts. Keep it short, in order, and free of blame and guesses.`,
        board: {
          title: 'The incident report',
          lines: [
            'When, where, who was involved, what was happening',
            'What happened, in order, in plain words',
            'Injuries or damage, and the immediate actions',
            'Cause found, and the corrective action with owner and date',
            'Facts only: no blame and no guesses',
          ],
        },
      },
      { say: `The 301 is due within 7 days of a recordable case. A death goes to OSHA within 8 hours; a hospital stay, amputation or lost eye within 24.` },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: `Write the incident report for the plank, in 70 to 170 words. Include the time, the place, what happened, the cause and the corrective action. Leave out blame.`,
          starter: `A guy was careless and dropped a board. It was his fault.`,
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives a time', uses: '\\d{1,2}:\\d{2}|\\d{1,2}\\s?(a\\.?m\\.?|p\\.?m\\.?)', flags: 'i' },
            { name: 'Says no one was hurt', uses: 'no one|nobody|not hurt|no injur', flags: 'i' },
            { name: 'States a cause', uses: 'cause|because|toeboard', flags: 'i' },
            { name: 'States a corrective action', uses: 'corrective|will|to prevent', flags: 'i' },
            { name: 'Leaves out blame', lacks: 'careless|stupid|lazy|idiot|his fault|her fault|should have known', flags: 'i' },
          ],
          hints: [
            `Start with when and where: the time, the scaffold and the sidewalk below.`,
            `Say what happened in order, that nobody was hit, and what you did right away.`,
            `Finish with the cause (no toeboard) and the fix, with who will do it and by when.`,
          ],
          solution: `At 10:40 AM on Tuesday, a 2-by-6 plank slid off the third level of the east scaffold and landed on the sidewalk 12 feet below. A wheelbarrow had bumped it near the open edge. Nobody was hit and no one was hurt. I closed the sidewalk below and red-tagged the scaffold. The cause was that the platform had no toeboard, because the scaffold checklist has no line for one. Corrective action: Renata will have toeboards installed today, and I will add a toeboard line to the checklist by Friday.`,
          review: `Look for the time and place, a plain account in order, the immediate action, a cause that names something in the work, and a corrective action with an owner and date. Blame words are a flaw.`,
          after: `Facts, cause, fix. A report like that helps the next crew as much as this one.`,
        },
      },
      {
        note: {
          prompt: `Write the five whys for something that went wrong for you recently and the fix you would choose.`,
          example: `The pot boiled over. Why? I left it. Why? I answered the phone. Why was the phone near the stove? It charges there. Fix: move the charger away from the kitchen.`,
        },
      },
      { pause: `Any questions on reports or the five whys? This is the part of the job where being fair and being thorough are the same thing.` },
    ],
    recap: [
      'A near miss is an event that could have hurt someone but did not. Report every one and thank the reporter; punishing it hides the next one.',
      'After an injury: care for the person, make the area safe, report, leave a serious scene as it is, then gather photos, times and witness accounts.',
      'The five whys keeps asking why until it reaches something you can change. “He was careless” is a dead end, not a cause.',
      'A report states facts in order, with time, place, cause and a corrective action with an owner and date. The 301 is due within 7 days.',
    ],
    words: [
      { term: 'near miss', means: 'an event that could have caused injury or damage but did not' },
      { term: 'root cause', means: 'the deepest thing you can change that explains why an incident happened' },
      { term: 'five whys', means: 'asking why again and again about each answer to reach the root cause' },
      { term: 'corrective action', means: 'the specific fix chosen for a cause, with an owner and a due date' },
      { term: 'toeboard', means: 'a low board along a platform edge that keeps tools and materials from falling off' },
    ],
    homework: {
      deed: 'Write a near-miss report about something real and do five whys',
      how: '1. Think of a near miss from the last month, at home, school or work: a slip, a nearly dropped load, a close call on the road. 2. Write it as a short report with the time, place, what happened and what you did. 3. Do five whys on paper, then write a corrective action with an owner (you) and a date. Do not include any real person’s name.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm203-13',
    title: 'Your project: plan the safety walk',
    minutes: 14,
    goals: [
      'Choose a place and write a scope for a hazard assessment',
      'Build a checklist of yes/no questions you can answer by looking',
      'Score a hazard by likelihood times severity',
    ],
    steps: [
      {
        say: `For the next four lessons you build one thing, and it is yours to keep: a safety binder for a real place. Today we plan it.`,
        board: {
          title: 'Your Project: The Safety Binder',
          lines: [
            '13  Plan the walk',
            '14  Do the walk and rate the risks',
            '15  Fix, recheck and improve',
            '16  Finish it and show it',
          ],
        },
      },
      {
        say: `The binder holds six things. Each lesson’s homework adds to it, so by lesson 16 you have a complete package a hiring manager would recognize.`,
        board: {
          title: 'What goes in the binder',
          lines: [
            'A hazard-walk checklist',
            'A findings log with photos and risk scores',
            'An action log: fixes, owners, dates, rechecks',
            'A job hazard analysis for one real task',
            'An emergency card, and a one-page summary',
          ],
        },
      },
      {
        say: `First, pick the place. It should be somewhere you can enter any time, and where you or the owner can fix things.`,
        board: {
          title: 'Choosing the place',
          lines: [
            'Your home, garage, workshop or yard',
            'Or a workplace or club, with the owner’s written OK',
            'One building or one area, not a whole campus',
            'A walk of one to two hours at most',
          ],
        },
      },
      {
        say: `Set your ground rules before you start. A safety project that gets someone hurt has failed. These rules keep you and everyone else safe.`,
        board: {
          title: 'Ground rules',
          lines: [
            'Stay on the ground: no roofs, no tall ladders',
            'Look, don’t open: no electrical panels or attics',
            'Never touch, mix or test chemicals',
            'Only your place, or one with permission',
            'Gas, wiring and structure go to a licensed pro',
          ],
        },
      },
      { say: `Next, the scope. It is one short statement of what is in, what is out and how long it takes. Without a scope, a walk never ends.` },
      { say: `For example: “The garage and workshop only, not the house, on Saturday, 90 minutes.” A tight scope gets finished. A vague one gets abandoned.` },
      {
        say: `Now the checklist. Group your questions by the hazard families you know from this class, plus fire and emergency readiness.`,
        board: {
          title: 'Six families of questions',
          lines: [
            'Falls and trips: stairs, steps, clutter, cords',
            'Electrical: cords, outlets, GFCIs, overloads',
            'Fire and exits: alarms, extinguisher, clear exits',
            'Chemicals: labels, storage, ventilation',
            'Struck-by and heavy items; emergency readiness',
          ],
        },
      },
      { say: `Write the plan down before you start. A plan in your head drifts, and a page you can point to is the first thing an employer would ask for.` },
      { say: `Aim for thirty to forty items: enough to cover the place, and few enough to finish in one sitting. You can add more on later walks.` },
      { say: `A good item is a yes-or-no question you answer by looking. “Is the path to the exit clear?” works. “Is the garage safe?” does not.` },
      {
        check: {
          ask: `Which of these is the best checklist item for a garage?`,
          replies: [
            `Is the garage generally in good shape?`,
            `Are all extension cords free of cuts and cracks, and not run under the door?`,
            `Is everybody careful in the garage?`,
            `Is safety a priority here?`,
          ],
          right: 1,
          why: `A good item can be answered yes or no by looking, and points at something you could fix. The others are opinions.`,
        },
      },
      {
        solve: {
          title: 'How long will the walk take?',
          prompt: 'Your checklist has 6 families of 8 questions each. You expect each question to take about 30 seconds to check. How many minutes is the walk, ignoring photos and notes?',
          answer: 24,
          unit: 'minutes',
          hints: [
            'Questions in all: 6 × 8.',
            '48 questions × 30 seconds, then divide by 60.',
          ],
          solution: '6 × 8 = 48 questions. 48 × 30 seconds = 1,440 seconds, which is 24 minutes. Add time for photos and notes, and plan on about an hour.',
          after: 'Twenty-four minutes of checking turns into an hour of real walking. Plan for that, not the minimum.',
        },
      },
      {
        say: `You will need a way to rank what you find, because you will not fix everything at once. The simplest tool is a score: likelihood times severity.`,
        board: {
          title: 'Risk score = likelihood × severity',
          lines: [
            'Likelihood: 1 unlikely · 2 possible · 3 likely',
            'Severity: 1 first aid · 2 serious injury · 3 death or lasting',
            '6 to 9: fix now, or keep people away until fixed',
            '3 to 4: fix soon, with a date',
            '1 to 2: watch and note',
          ],
        },
      },
      { say: `A score is a judgment, not a measurement. Two careful people may differ by one. What matters is you score every finding the same way.` },
      {
        check: {
          ask: `A frayed cord lies across a busy walkway. Likelihood is 3 (likely), severity 2 (serious). What is its score and the action?`,
          replies: [
            `5, watch and note`,
            `6, fix now or block the walkway until fixed`,
            `6, ignore it`,
            `9, fix soon`,
          ],
          right: 1,
          why: `3 × 2 = 6. That is in the fix-now band. A cord that is both a trip and shock hazard in a walkway is a clear fix.`,
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: `Write your plan in 60 to 140 words: the place, what is in and out of the walk, how long it takes and when, and how you will score what you find.`,
          starter: `I will look at my house.`,
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the place', uses: 'garage|home|house|kitchen|shop|apartment|room|workshop|basement|yard|office|club', flags: 'i' },
            { name: 'Says what is left out', uses: 'not include|exclude|leave out|left out|not the|only|won’t|will not', flags: 'i' },
            { name: 'Gives a time or day', uses: 'minute|hour|weekend|saturday|sunday|monday|tuesday|wednesday|thursday|friday|week', flags: 'i' },
            { name: 'Says how risk will be scored', uses: 'score|likelihood|severity|risk', flags: 'i' },
          ],
          hints: [
            `Name the place, and say which parts you will look at.`,
            `Say what you are leaving out, and how long you will spend and on what day.`,
            `Finish with how you will score each finding.`,
          ],
          solution: `I will assess my garage and workshop for hazards. The scope is the garage only, not the house and not the yard. I will do the walk on Saturday morning in about ninety minutes, using a checklist of forty questions in six families. I will stay on the ground and not open any panels. I will photograph each finding and score it by likelihood times severity, from 1 to 9. The ones scoring 6 or more get fixed first, and I will log every fix with a date.`,
          review: `Look for a named place, a clear scope with something left out, a time and a day, a plain scoring method, and safe ground rules.`,
          after: `That plan is a page a supervisor would approve. The next lesson is just following it.`,
        },
      },
      {
        note: {
          prompt: `Write ten checklist questions for your place that a person could answer yes or no by looking.`,
          example: `Is the exit path clear? Do the smoke alarms test? Are cords free of cuts? Are chemicals in labeled containers? Are heavy items stored low?`,
        },
      },
      { pause: `Any questions on the plan, the checklist or the scoring? Next lesson you walk it, so get the questions answered now.` },
    ],
    recap: [
      'The project is a safety binder for a real place: a checklist, findings log, action log, job hazard analysis, emergency card and summary.',
      'Choose a place you can enter and fix, set ground rules (stay on the ground, look don’t open, never test chemicals) and a tight scope.',
      'A good checklist item is a yes/no question answered by looking. Group them by hazard family.',
      'Risk score = likelihood (1–3) × severity (1–3). Fix 6 to 9 now, 3 to 4 soon, and note 1 to 2.',
    ],
    words: [
      { term: 'scope', means: 'a short statement of what a job includes, what it leaves out and how long it takes' },
      { term: 'checklist', means: 'a list of yes/no questions you answer by looking, used to make an inspection consistent' },
      { term: 'likelihood', means: 'how probable it is that a hazard will actually hurt someone' },
      { term: 'severity', means: 'how bad the injury would be if the hazard did hurt someone' },
      { term: 'risk score', means: 'likelihood times severity, used to rank which hazards to fix first' },
    ],
    homework: {
      deed: 'Choose your place, write your plan and draft 30 checklist items',
      how: '1. Choose a place you control, such as your garage, workshop, kitchen or room, and, if it is not yours, get the owner’s permission in writing. 2. Write your scope in a sentence or two, with what is out and when you will do the walk. 3. Draft a checklist of at least 30 yes/no questions, grouped in the six families, and a blank findings table with the columns: location, hazard, why, score. Save it as your binder’s first pages.',
      link: 'https://www.osha.gov/workers',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm203-14',
    title: 'Your project: do the walk and rate the risks',
    minutes: 14,
    goals: [
      'Walk a place with a checklist and record findings as facts',
      'Write a finding with location, hazard, reason and score',
      'Rank findings so the worst are fixed first',
    ],
    steps: [
      {
        say: `Today you do the walk. The skill is not seeing hazards. It is seeing them in order, writing them down plainly and scoring each one the same way.`,
        board: {
          title: 'Your Project: Do the Walk',
          lines: [
            'Walking method',
            'Findings as facts, not opinions',
            'The finding format',
            'Ranking and the first fixes',
          ],
        },
      },
      {
        say: `Walk it the same way every time: door to door, one room at a time, in a loop. A fixed route means you do not skip a corner.`,
        board: {
          title: 'The walking method',
          lines: [
            'Same route: door to door, one area at a time',
            'Look up, down and behind doors',
            'Check with the checklist in hand',
            'Photograph each finding with something for scale',
            'Do not fix as you go; record first',
          ],
        },
      },
      { say: `Why not fix as you go? Because fixing stops the looking. Walk the whole place first. The exception is an immediate danger, such as a spill on a stair.` },
      {
        say: `Write each finding as a fact someone else could verify. A fact says where, what and why it is a hazard. An opinion says it is bad.`,
        board: {
          title: 'The finding format',
          lines: [
            'Where: location, so anyone can find it',
            'What: what you can see or measure',
            'Why: how it could hurt someone',
            'Score: likelihood × severity',
          ],
        },
      },
      {
        say: `Compare. “The garage is dangerous” is an opinion. “Garage, by the workbench: extension cord with a cut jacket, run across the walkway” is a fact.`,
      },
      {
        check: {
          ask: `Which is written as a good finding?`,
          replies: [
            `The stairs are a mess and kind of scary.`,
            `Basement stairs: fourth step loose, no left handrail; a fall could injure.`,
            `Somebody was lazy about the stairs.`,
            `Stairs need work.`,
          ],
          right: 1,
          why: `It says where, what you can see and why it matters. The others give a feeling or a blame, and nobody could verify or fix them.`,
        },
      },
      {
        say: `Map each finding to a hazard you know. Many of yours will be the Focus Four at home, plus fire and chemical storage.`,
        board: {
          title: 'Sort by hazard',
          lines: [
            'Falls: stairs, steps, edges, clutter, wet floors',
            'Struck-by: stored items that can tip or drop',
            'Caught-in or between: pinch points, doors, openers',
            'Electrical: damaged cords, overloaded outlets',
            'Fire and chemical: blocked exits, poor storage',
          ],
        },
      },
      { say: `Take a good photo, too. Stand back to show where it is, then move in to show what is wrong, with your hand or a tape in the shot.` },
      { say: `Bring a flashlight for dark corners and a tape for distances. A phone camera and a notes app are all the rest you need.` },
      { say: `Score each finding as you write it, while the place is in front of you. Memory softens a hazard overnight.` },
      {
        solve: {
          title: 'Which findings come first?',
          prompt: 'You scored six findings 2, 6, 3, 9, 4 and 6. Fix-now is a score of 6 or more. How many findings are in the fix-now group?',
          answer: 3,
          hints: [
            'Count only the scores that are 6 or higher.',
            'Look at 6, 9 and 6.',
          ],
          solution: 'The scores of 6 or more are 6, 9 and 6: three findings. Start with the 9, then the two sixes. The rest get a date and a place in the queue.',
          after: 'Three at the top. The 9 goes first, and nothing else matters until it is handled.',
        },
      },
      { say: `If you meet something dangerous that is not yours to touch, such as a smell of gas, leave and call the utility or 911. Safety first, project second.` },
      { say: `Group findings by area as you write them: kitchen, garage, stairs. Patterns show up, like three cord problems in one room.` },
      { say: `Do not skip the “minor” ones. A low score still goes in the log. Small things pile up, and the log is how you show you looked.` },
      {
        check: {
          ask: `Halfway through the walk you find a pool of liquid on the basement stairs. What do you do?`,
          replies: [
            `Walk past it and record it at the end`,
            `Skip it, because it is not on the checklist`,
            `Block it off or clean it now, then log it`,
            `Stop the walk and drop the project`,
          ],
          right: 2,
          why: `An immediate danger is handled at once, then logged like any other finding. A checklist guides your looking; it does not limit it.`,
        },
      },
      {
        lab: {
          title: 'Scoring findings at the house frame',
          at: 1,
          intro: `Come to the house frame. Renata has four findings from the walk. Give each a likelihood, a severity and a score.`,
          steps: [
            {
              do: 'Finding one: no rail on a stair',
              ask: 'A stair to the second floor has no rail. People use it daily. It is 9 feet up. What is the score?',
              replies: ['3 × 3 = 9', '1 × 1 = 1', '2 × 1 = 2'],
              right: 0,
              why: `A fall is likely daily use, and a 9-foot fall can kill. That is likelihood 3 and severity 3, a 9. Fix now or block it off.`,
            },
            {
              do: 'Finding two: a stack of block',
              ask: 'A stack of block 4 feet high leans against the wall, and people pass it. What is the likely score?',
              replies: ['1 × 1 = 1', '2 × 3 = 6', '3 × 3 = 9'],
              right: 1,
              why: `A tip-over is possible, not likely, but a block stack falling on someone is severe. That is 2 × 3 = 6, the fix-now band.`,
            },
            {
              do: 'Finding three: a cluttered corner',
              ask: 'Boxes block a corner nobody uses. What is the likely score?',
              replies: ['1 × 1 = 1', '3 × 3 = 9', '2 × 3 = 6'],
              right: 0,
              why: `Nobody goes there and a trip would be minor. That is a 1, noted and left. It still goes in the log.`,
            },
            {
              do: 'Finding four: a fire exit',
              ask: 'The only back door is blocked by a mower. It is used rarely. What is the likely score?',
              replies: ['1 × 1 = 1', '2 × 3 = 6', '1 × 2 = 2'],
              right: 1,
              why: `A blocked exit is rarely a problem until there is a fire, and then it can be fatal. A rare event with a severe result scores 2 × 3 = 6.`,
            },
          ],
          record: `In your own words: why do you score a rare but deadly hazard as high as a common but mild one?`,
          after: `Four findings, four scores, one order. A log like that tells you exactly what to do first.`,
        },
      },
      {
        code: {
          title: 'Write one finding',
          kind: 'write',
          prompt: `Write one finding from your own place (or a made-up one) in 30 to 90 words. Give the location, what you see, why it could hurt someone, and its score.`,
          starter: `The kitchen is messy.`,
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Gives a location', uses: 'in the|on the|at the|near the|by the|under the', flags: 'i' },
            { name: 'Says why it is a hazard', uses: 'could|can cause|may cause|because|might', flags: 'i' },
            { name: 'Gives a score', uses: 'score|risk', flags: 'i' },
            { name: 'Includes a number', uses: '[1-9]' },
            { name: 'Leaves out blame', lacks: 'careless|stupid|lazy|idiot|dumb', flags: 'i' },
          ],
          hints: [
            `Start with where: the room and the nearest thing to it.`,
            `Say what you can see, then how it could hurt someone.`,
            `End with the score and how you reached it, such as likelihood 3 and severity 2.`,
          ],
          solution: `Garage, by the workbench: an extension cord with a cut in its jacket runs across the walkway to the saw. A person could trip on it or touch the exposed wire, which could cause a fall or a shock. People walk there most days, so likelihood is 3, and the harm could be serious, so severity is 2. Risk score: 3 × 2 = 6. Fix now: take the cord out of service.`,
          review: `Look for a findable location, a fact someone could verify, a plain reason it could hurt someone, a score with its two numbers, and no blame.`,
          after: `That finding could go in any inspector’s log. Do that ten times and the binder has its core.`,
        },
      },
      {
        note: {
          prompt: `Write how you will tell a fact from an opinion as you walk, with one example of each from your place.`,
          example: `A fact says where, what I see and why it is a hazard. An opinion says it is bad. Fact: cord with a cut jacket across the walkway. Opinion: the garage is a mess.`,
        },
      },
      { pause: `Any questions before you walk your place? Keep your checklist and the scoring table in hand, and take the photos as you go.` },
    ],
    recap: [
      'Walk the same route every time with the checklist in hand, looking up, down and behind. Record first; fix only an immediate danger.',
      'A finding gives the location, what you can see, why it could hurt someone and its score. A fact can be verified, an opinion cannot.',
      'Photograph each finding with something for scale, and log the minor ones too.',
      'Rank by score and fix the 6 to 9 group first. A rare but deadly hazard scores high.',
    ],
    words: [
      { term: 'finding', means: 'one hazard you recorded on an inspection, with where, what, why and its score' },
      { term: 'fact', means: 'something you can see or measure that someone else could check' },
      { term: 'immediate danger', means: 'a hazard that could hurt someone now, so it is fixed or blocked at once' },
      { term: 'findings log', means: 'the table where every finding is written down in the same form' },
      { term: 'for scale', means: 'with something of known size in a photo, like a hand or a tape, to show how big it is' },
    ],
    homework: {
      deed: 'Walk your place with your checklist and log at least ten findings',
      how: '1. Walk your place using your checklist, on the route you planned, taking about an hour. 2. For each hazard, write a finding in the four-part form and score it. Aim for at least ten findings, including some minor ones. 3. Photograph each one and put the photo number in your log. Rank the log from highest score to lowest. Stay on the ground, open no panels and test no chemicals. Save the log in your binder.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm203-15',
    title: 'Your project: fix, recheck and improve',
    minutes: 14,
    goals: [
      'Choose the strongest safe control for each finding',
      'Keep an action log and recheck a fix',
      'Write a job hazard analysis for one real task',
    ],
    steps: [
      {
        say: `You have a ranked log. Now the work that makes a safety project count: fix what is safe to fix, write down the rest, and check that the fixes hold.`,
        board: {
          title: 'Your Project: Fix and Recheck',
          lines: [
            'Pick the strongest control',
            'What you fix, and what you hand to a pro',
            'The action log',
            'Recheck, and one job hazard analysis',
          ],
        },
      },
      {
        say: `Use the ladder you know. For each finding, ask whether you can remove the hazard before you ask anyone to be careful around it.`,
        board: {
          title: 'The ladder, applied',
          lines: [
            'Eliminate: remove the cord, the clutter, the item',
            'Substitute: a safer product or tool',
            'Engineer: a rail, a cover, a light, a lock',
            'Administrative: a rule, a label, a schedule',
            'PPE last: gloves, glasses, a mask',
          ],
        },
      },
      {
        say: `Some fixes are yours: low risk, on the ground, ordinary tools. Move clutter, clear an exit, take a damaged cord out of service.`,
        board: {
          title: 'Fixes you can do yourself',
          lines: [
            'Clear exits and walkways; get help with heavy items',
            'Retire a damaged cord; do not tape it',
            'Test smoke alarms with the button; batteries per the maker',
            'Label chemicals; keep them in their original containers',
            'Add a night-light to a dark stair',
          ],
        },
      },
      {
        say: `Others are not yours. Wiring, gas, structure, a roof, asbestos or mold go to a licensed professional. Your job is to write it down and tell the owner.`,
      },
      {
        check: {
          ask: `You find a scorched outlet in the garage wall. Its score is 9. What is your fix?`,
          replies: [
            `Replace it yourself with a new outlet`,
            `Cover it with tape and watch it`,
            `Stop using that outlet, tell the owner and call a licensed electrician`,
            `Plug in a power strip so it is not exposed`,
          ],
          right: 2,
          why: `Wiring behind a scorched outlet is a fire and shock hazard, and fixing it is licensed work. Your control is to stop using it and get a professional.`,
        },
      },
      {
        say: `Track every fix in an action log, one line each. A fix with no owner and no date is a wish.`,
        board: {
          title: 'The action log',
          lines: [
            'Finding number and score',
            'The control chosen',
            'Owner: who does it',
            'Due date',
            'Done on, and verified on',
          ],
        },
      },
      { say: `Most fixes cost nothing: moving, clearing, relabeling. Do the free ones first, then plan and budget for the ones that need money.` },
      { say: `If a fix is not yours to make, log it as “owner told, with the date.” Telling the owner is an action, and it protects you.` },
      { say: `Verifying is the step people skip. Walk back to each fixed item the next day, from a different direction, and look for whether the fix still holds.` },
      { say: `After each fix, photograph the same spot from the same place. Before and after pictures side by side are the proof of what you did.` },
      { say: `If a fix makes something worse, undo it, log what happened and try the next control up the ladder. A failed fix teaches as much as a good one.` },
      { say: `Ask one other person to walk your place with the checklist. A fresh pair of eyes will find things you walk past every day.` },
      {
        solve: {
          title: 'How much did the risk fall?',
          prompt: 'Before your fixes, the total risk score of your findings was 40. After the fixes, you re-scored and the total was 22. By what percent did the total fall?',
          answer: 45,
          unit: 'percent',
          hints: [
            'The drop is 40 − 22.',
            'Divide that drop by the starting total, 40, and multiply by 100.',
          ],
          solution: '40 − 22 = 18. 18 ÷ 40 = 0.45, so the total risk score fell 45 percent. A number like that is something you can put on a résumé, if it is your own.',
          after: 'Forty-five percent. A real number from a real place is worth more than any adjective.',
        },
      },
      {
        say: `Also pick one real task you do here and write a job hazard analysis. Three steps are plenty, like changing a bulb from a step stool.`,
        board: {
          title: 'JHA for your task',
          lines: [
            '1. Break the task into three or four steps',
            '2. List the hazard in each step',
            '3. Choose a physical control for each hazard',
            '4. Use it, then change it if it did not work',
          ],
        },
      },
      {
        check: {
          ask: `A JHA for “carry laundry down the stairs” lists the hazard as “fall” and the control as “be careful.” What is the better control?`,
          replies: [
            `Be extra careful`,
            `Carry smaller loads so a hand stays free for the rail, and put a light on the stair`,
            `Go faster to save time`,
            `Carry it with your eyes closed to focus`,
          ],
          right: 1,
          why: `A control is something you can see or check. A free hand for the rail and a lit stair change the task itself, not just the person’s attention.`,
        },
      },
      {
        lab: {
          title: 'Checking a fix at the materials bench',
          at: 2,
          intro: `Come to the materials bench. Amos fixed three of the findings from the walk. Check each fix and decide whether it holds.`,
          steps: [
            {
              do: 'Check the first fix',
              see: 'The cord with the cut jacket is gone. A new one hangs on a hook and has an unbroken jacket.',
            },
            {
              do: 'Judge the first fix',
              ask: 'What control did Amos use?',
              replies: ['Eliminated the damaged cord', 'Used PPE', 'Posted a sign'],
              right: 0,
              why: `Taking the damaged cord out of service removed the hazard. That is the top of the ladder.`,
            },
            {
              do: 'Check the second fix',
              see: 'A sign now reads “Watch your step” above the same tripping cord that is still lying across the aisle.',
            },
            {
              do: 'Judge the second fix',
              ask: 'Does this fix hold?',
              replies: ['Yes, the sign is clear', 'No, the hazard is still there; run the cord out of the aisle', 'Yes, if the sign is bigger'],
              right: 1,
              why: `A sign is the weakest control and leaves the trip hazard in place. The cord should be rerouted or covered.`,
            },
            {
              do: 'Check the third fix',
              see: 'The blocked back door is clear now. Next morning, the mower is parked in front of it again.',
            },
            {
              do: 'Judge the third fix',
              ask: 'What went wrong?',
              replies: ['Nothing: it was cleared once', 'The fix was never made permanent; give the mower another home', 'It needs a sign'],
              right: 1,
              why: `A fix that does not last was not a fix. Recheck is how you catch it. Give the mower a place to live and mark the exit path.`,
            },
          ],
          record: `In your own words: why does checking a fix the next day matter?`,
          after: `Three fixes, three rechecks, one that failed. That is why we verify.`,
        },
      },
      {
        code: {
          title: 'Write a three-step JHA',
          kind: 'write',
          prompt: `Write a job hazard analysis for one real task in your place, in 60 to 160 words. Number three steps, name the hazard in each and give a physical control.`,
          starter: `Task: changing a bulb. Be careful.`,
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Has at least three numbered steps', count: '(^|\\s)[1-4]\\.\\s', min: 3 },
            { name: 'Names a hazard', uses: 'hazard|fall|shock|cut|pinch|strain|trip', flags: 'i' },
            { name: 'Names a physical control', uses: 'rail|cover|guard|light|stool|ladder|lock|glove|clear|gloves|support|hook', flags: 'i' },
            { name: 'Does not rely on “be careful”', lacks: 'be careful|be more careful|watch out|pay attention', flags: 'i' },
          ],
          hints: [
            `Name the task, then number three steps in the order you do them.`,
            `For each step write the hazard, such as a fall, a shock or a strain.`,
            `Give each hazard a control you can see, like a sturdy step stool or a cord moved aside.`,
          ],
          solution: `Task: changing a ceiling bulb in the garage. 1. Get the stool: hazard is a fall from a wobbly stool, so use a sturdy step stool on a flat floor and keep the area clear. 2. Switch off the light and let the bulb cool: hazard is a burn or a shock, so turn off the switch and wait ten minutes. 3. Twist the old bulb out and the new one in: hazard is a strain or a dropped bulb, so keep one hand free to hold the stool and put the old bulb in a box.`,
          review: `Look for a clear task, at least three numbered steps, a hazard in each, a control you could point to and nothing that depends on being careful.`,
          after: `That is a JHA you would use. Do it for one real task, and you are doing what a site does every morning.`,
        },
      },
      {
        explain: {
          ask: `Explain why you recheck a fix the next day, and what a good recheck looks like.`,
          look: ['recheck', 'next day', 'holds', 'log', 'owner'],
          model: 'A fix can fail quietly, like a mower back in front of an exit. The next day I go back to each fixed item from a different direction, look at whether it still holds, and write the result in the log with the date. A second person walking it helps too.',
        },
      },
      { pause: `Any questions about fixes, logs or rechecks? Remember what the work is: fewer hazards, and proof that they stayed fewer.` },
    ],
    recap: [
      'Use the hierarchy: eliminate, substitute, engineer, change the process, and PPE last. Do not rely on telling people to be careful.',
      'Do only safe, low-risk fixes yourself. Wiring, gas, structure, roofs, asbestos and mold go to a licensed professional.',
      'An action log lists the finding, the control, an owner, a due date and when it was done and verified. Recheck the next day.',
      'A JHA for one real task has numbered steps, a hazard in each and a physical control. Real before-and-after numbers show your result.',
    ],
    words: [
      { term: 'action log', means: 'the table that tracks each fix with its owner, due date, completion and recheck' },
      { term: 'verify', means: 'check later that a fix was really made and still holds' },
      { term: 'licensed professional', means: 'a person legally qualified for work such as wiring or gas that others may not do' },
      { term: 'out of service', means: 'taken away from use so no one can pick it up by mistake' },
      { term: 're-score', means: 'rate the findings again after fixes to measure how much the risk fell' },
    ],
    homework: {
      deed: 'Fix the safe findings, recheck, and write one job hazard analysis',
      how: '1. From your ranked log, fix the safe ones yourself, working from the top: clear exits, retire damaged cords, move light items off the floor and get help with heavy ones. For anything involving wiring, gas, the roof or structure, write it down and tell the owner. 2. Start an action log with the control, owner, date and a recheck date for each. 3. The next day, recheck every fix and ask another person to walk the place. 4. Re-score, and write a three-step JHA for one real task. Add all of it to your binder.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm203-16',
    title: 'Your project: finish, show it and name it',
    minutes: 14,
    goals: [
      'Assemble a binder and a one-page summary that leads with the result',
      'Give a short, useful safety talk to another person',
      'Describe the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: `You have a checklist, a log, an action log, a JHA and a card. Today you assemble them, show them to someone and learn how to describe them.`,
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'The one-page summary',
            'Giving the talk',
            'The résumé line',
            'The interview story, and what to learn next',
          ],
        },
      },
      { say: `Start with the summary. A busy person reads one page and decides. If the summary is good, they may read the rest. If not, they never will.` },
      {
        say: `Lead with the result, not the process. Say what you found, what you fixed and what is still open, with your real numbers.`,
        board: {
          title: 'The one-page summary',
          lines: [
            'The place, the date and the scope, in one line',
            'The numbers: findings, fixed, still open',
            'The top three risks and what you did about each',
            'Before and after risk score',
            'What is left, who decides, and by when',
          ],
        },
      },
      {
        check: {
          ask: `Which opening line makes the best summary?`,
          replies: [
            `This report is about the work I did over four weeks.`,
            `I looked around a lot and found many things.`,
            `Safety is very important to everybody.`,
            `I found 23 hazards in my garage, fixed 17 and cut the risk score 45%; six need a pro.`,
          ],
          right: 3,
          why: `It puts the result first, with real numbers and what remains. The others describe the effort or make a general statement, and tell a reader nothing.`,
        },
      },
      {
        solve: {
          title: 'What share did you fix?',
          prompt: 'You found 23 hazards and fixed 17 of them. What percent did you fix? Round to one decimal place.',
          answer: 73.9,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide the number fixed by the number found: 17 ÷ 23.',
            'Multiply by 100 and round to one decimal place.',
          ],
          solution: '17 ÷ 23 = 0.739, so you fixed 73.9 percent. The other six go in the summary as open items, with who decides and by when.',
          after: 'Seventy-four percent fixed, and honest about the rest. That reads as someone to trust.',
        },
      },
      { say: `Tidy the binder. Number the pages, put the summary on top, and remove private details, such as a street address, a neighbor’s name or a face.` },
      {
        say: `Now show it. The best test of a safety project is whether a person can act on it. Give a five-minute talk to someone, using the toolbox-talk shape.`,
        board: {
          title: 'Your five-minute talk',
          lines: [
            'Name one hazard from your own walk',
            'Tell the short, true story of finding it',
            'Say the control: what to do, and what you did',
            'Ask them a question and listen',
            'Ask what you missed',
          ],
        },
      },
      { say: `Ask your listener what they would have scored differently, and what you missed. A reviewer who finds a hole is doing you a favor. Write it down.` },
      {
        check: {
          ask: `After your talk, your uncle points out a hazard you did not log: a loose railing on the porch. What is the right response?`,
          replies: [
            `Say it is outside your scope, so you will ignore it`,
            `Thank him, add it to the log with a score, and handle it like any other finding`,
            `Argue that it is not really a hazard`,
            `Delete the log so nobody finds more`,
          ],
          right: 1,
          why: `The point of review is to find what you missed. Thank him, score it, add it to the action log and, if it is outside your scope, say so in the summary.`,
        },
      },
      {
        say: `Now the résumé. A good line starts with an action verb, says what you did and ends with a result. Use your real numbers and nothing you did not do.`,
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a verb: Conducted, Identified, Reduced',
            'Say what and how much: the place, the checklist size',
            'End with the result: fixed, reduced, delivered',
            'Real numbers only; never claim a card you do not hold',
          ],
        },
      },
      { say: `For example: “Conducted a 40-item hazard assessment of a garage; logged 23 findings, corrected 17 and cut the risk score 45%.” Use your own numbers.` },
      {
        say: `In an interview, tell it as a short story: Situation, Task, Action, Result. Thirty to sixty seconds is enough, and it lands better than a list.`,
        board: {
          title: 'The story, in four parts',
          lines: [
            'Situation: the place and the problem',
            'Task: what you set out to do',
            'Action: what you did, in two or three steps',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: `Write one résumé line for your project in 20 to 60 words. Start with an action verb, say what you assessed, and end with a result that includes a number.`,
          starter: `Responsible for safety stuff.`,
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Starts with an action verb', uses: '^(Conducted|Identified|Assessed|Inspected|Performed|Completed|Led|Created|Wrote|Reduced|Developed|Analyzed|Documented)', flags: 'i' },
            { name: 'Mentions the work', uses: 'hazard|risk|safety', flags: 'i' },
            { name: 'Includes a number', uses: '[0-9]' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|duties included|helped with|worked on', flags: 'i' },
          ],
          hints: [
            `Start with a verb like Conducted or Identified.`,
            `Say what you assessed and how, with a number such as the size of the checklist.`,
            `End with the result: how many you found and fixed, or the percent the risk fell.`,
          ],
          solution: `Conducted a 40-item hazard assessment of a two-car garage and workshop using a written checklist; logged 23 findings, corrected 17 and reduced the total risk score by 45% in three weeks.`,
          review: `Look for a strong first verb, the real scope of the work, numbers that are your own and a result, with no vague phrases.`,
          after: `One line, with a verb and a number. That does more than a paragraph of promises.`,
        },
      },
      { say: `Keep it for good. Save a copy where you can find it in a year, such as a PDF in a folder that is backed up. You will add to it as you do more.` },
      { say: `Be careful on one point: say only what is true. Do not list an OSHA card until you hold it, and call this a personal project, not a job.` },
      {
        say: `What next? The OSHA 10-hour construction card, from an OSHA-authorized trainer, is the usual first step, and many sites ask for it.`,
        board: {
          title: 'What to learn next',
          lines: [
            'OSHA 10-hour construction card, then the 30-hour',
            'First aid, CPR and AED from a certified trainer',
            'Competent person courses: fall protection, excavation, scaffolds',
            'An apprenticeship or a site job with a safety lead',
            'CM 301 and CM 302 here: contracts, then project management',
          ],
        },
      },
      {
        explain: {
          ask: `Tell your project as a 45-second story: the situation, the task, what you did and the result.`,
          look: ['situation', 'task', 'action', 'result', 'found'],
          model: 'I wanted to know how safe my garage really was. I wrote a checklist of 40 questions, walked it, and logged and scored 23 hazards. I fixed the safe ones, handed the electrical items to the owner and re-scored. The total risk fell 45 percent.',
        },
      },
      { pause: `Any last questions? You now have a real safety project and the words to describe it. The next step is yours: pick the course and book it.` },
    ],
    recap: [
      'A one-page summary leads with the result: findings, fixed and open, the top three risks, before and after, and who decides what is left.',
      'Show it: give a five-minute talk with one hazard, a story, the control and a question. Welcome the hole someone finds.',
      'A résumé line starts with a verb, says what and how much, and ends with a result. Use real numbers and claim no card you do not hold.',
      'Tell it as Situation, Task, Action, Result. Next: an OSHA 10-hour card, first aid and CPR, and competent-person training.',
    ],
    words: [
      { term: 'summary', means: 'one page that leads with the result so a busy reader can decide at once' },
      { term: 'portfolio', means: 'a small set of your real work that you can show to an employer' },
      { term: 'action verb', means: 'a strong first word for a résumé line, such as conducted, identified or reduced' },
      { term: 'STAR', means: 'situation, task, action, result: a four-part way to tell a story about your work' },
      { term: 'OSHA 10-hour card', means: 'a Department of Labor card showing you took the 10-hour course from an authorized trainer' },
    ],
    homework: {
      deed: 'Finish the binder, give the talk and write your résumé line',
      how: '1. Assemble the binder: one-page summary on top, then the checklist, findings log, action log, JHA and emergency card, with private details removed. 2. Give a five-minute talk on one finding to a friend or relative, ask them what you missed, and add anything they find to the log. 3. Write one résumé line and a 45-second story using real numbers only. Save the binder as one PDF or folder you can show an employer. 4. Look up an authorized OSHA 10-hour course near you and note its date and price.',
      link: 'https://www.osha.gov/training/outreach',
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
  {
    ask: `A worker clips a 6-foot lanyard to an anchor at foot level. His D-ring starts 5 feet above the anchor. About how far does he free-fall before the lanyard goes taut?`,
    replies: [
      `6 feet`,
      `11 feet`,
      `5 feet`,
      `1 foot`,
    ],
    right: 1,
    why: `His D-ring starts 5 feet above the anchor and is stopped 6 feet below it, so the free fall is 5 + 6 = 11 feet. That is nearly double the 6-foot limit.`,
  },
  {
    ask: `A sample is stiff clay that holds a thread, but a compactor runs right beside the trench. What is the strongest type it can be called?`,
    replies: [
      `Type C`,
      `Type A`,
      `It cannot be classified`,
      `Type B`,
    ],
    right: 3,
    why: `Vibration from equipment takes soil out of Type A. Cohesive clay that would be A is called B at best.`,
  },
  {
    ask: `A crew will stand a 25-foot pipe upright under a power line. Using the site rule of thumb of the pipe’s length plus 10 feet, how far should its base stand from the line?`,
    replies: [
      `35 feet`,
      `25 feet`,
      `10 feet`,
      `15 feet`,
    ],
    right: 0,
    why: `If the pipe tipped, its tip would reach 25 feet from its base, so the base stands 25 + 10 = 35 feet away to keep the 10-foot clearance.`,
  },
  {
    ask: `In your hazard walk you score three findings: A is 3 × 3, B is 1 × 2, C is 2 × 2. Which do you fix first?`,
    replies: [
      `Finding C`,
      `Finding B`,
      `Finding A`,
      `All three at once`,
    ],
    right: 2,
    why: `Scores are 9, 2 and 4. The highest score is fixed first, because it is both likely and severe. B only needs a note.`,
  },
  {
    ask: `Which of these cases is recordable?`,
    replies: [
      `A tetanus shot after a scratch`,
      `An adhesive bandage on a scrape`,
      `Flushing dust from an eye with water`,
      `Six stitches to close a cut`,
    ],
    right: 3,
    why: `Stitches are medical treatment beyond first aid, which makes a case recordable. The other three are on OSHA’s first-aid list.`,
  },
  {
    ask: `A contractor logged 2 recordable cases in 80,000 hours worked. What is its TRIR, using cases × 200,000 ÷ hours?`,
    replies: [
      `5.0`,
      `2.5`,
      `10.0`,
      `0.5`,
    ],
    right: 0,
    why: `2 × 200,000 = 400,000. Divided by 80,000 hours, the rate is 5.0 cases per 100 full-time workers a year.`,
  },
  {
    ask: `A scaffold level has a 3-inch gap between planks and no guardrail on its open side, 12 feet up. What tag does the competent person put on it?`,
    replies: [
      `Green`,
      `Red`,
      `Yellow`,
      `None; the owner decides`,
    ],
    right: 1,
    why: `Planks may not have a gap over 1 inch, and rails are needed at 10 feet. It fails on both, so it is red-tagged and closed until fixed.`,
  },
  {
    ask: `Which section of a safety data sheet lists the gloves, eye protection and respirators to use?`,
    replies: [
      `Section 4`,
      `Section 13`,
      `Section 8`,
      `Section 16`,
    ],
    right: 2,
    why: `Section 8 is exposure controls and personal protection. Section 4 is first aid, section 13 is disposal and section 16 is other information.`,
  },
  {
    ask: `A worker on a hot site is confused, his skin is hot, and he collapses. What do you do first?`,
    replies: [
      `Call 911 and start cooling him fast`,
      `Give him water and let him rest`,
      `Move him to shade and wait`,
      `Send him home for the day`,
    ],
    right: 0,
    why: `Confusion with hot skin and collapse is heat stroke, an emergency. Call 911 and cool him with cold wet cloths and ice packs at once.`,
  },
  {
    ask: `A plank slides off a scaffold and hits no one. What is the best response?`,
    replies: [
      `Say nothing, since nobody was hurt`,
      `Report it as a near miss, find the cause and fix it`,
      `Discipline the worker who bumped the plank`,
      `Remind the crew to be careful`,
    ],
    right: 1,
    why: `A near miss is a free warning. Report it, find the cause with the five whys, and choose a fix that changes the work, such as a toeboard.`,
  },
];
