// PE 301 — Adapted Physical Education. Professor Beau Landreneau, the Gym Floor in
// the Fieldhouse at Laurelcrest (stations: the demonstration table, the gym floor,
// the climbing wall; Noor the student teacher).
// The law (IDEA, the IEP, Section 504); adapting equipment, rules and space;
// teaching students with autism, ADHD and mobility needs; inclusive and
// Paralympic-style sport. U.S. law and practice as they are today; states and
// districts differ in details, so say "check your state". Teaching games and
// managing a class are PE 201; curriculum and assessment are PE 202.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pe301-1',
    title: 'Disability law: IDEA and the IEP',
    minutes: 14,
    goals: [
      'Explain FAPE, least restrictive environment, and that PE is part of the law',
      'Name the main parts of an IEP and tell an IEP from a 504 plan',
      'Read an IEP’s PE goal and say what you must do about it',
    ],
    steps: [
      {
        say: 'Welcome to the advanced class. One gym, three students: one uses a wheelchair, one has autism, one has a heart condition. First the law.',
        board: {
          title: 'PE 301 · Lesson 1: The Law and the IEP',
          lines: [
            'IDEA: the federal law',
            'FAPE and least restrictive environment',
            'The IEP and a 504 plan',
            'What the law asks of the PE teacher',
          ],
        },
      },
      {
        say: 'The law is IDEA, the Individuals with Disabilities Education Act. Congress first passed it in 1975, and it has been updated several times since.',
      },
      {
        say: 'A student is eligible with a disability in one of thirteen listed categories that makes special education necessary. IDEA covers ages 3 to 21.',
      },
      {
        say: 'Two ideas hold up the whole law. Learn these two phrases cold.',
        board: {
          title: 'Two ideas in IDEA',
          lines: [
            'FAPE: free appropriate public education',
            '   at no cost to the family, shaped to the child',
            'LRE: least restrictive environment',
            '   with non-disabled peers as much as is appropriate',
          ],
        },
      },
      { say: 'PE is named in the law. IDEA lists it as part of special education, and students with disabilities must get a chance at the regular PE program.' },
      {
        check: {
          ask: 'A school says a student who uses a wheelchair cannot do PE and sends her to the library each day. What is the law’s answer?',
          replies: [
            'That is fine; PE is optional',
            'Only the principal can decide',
            'She must get the chance at regular PE, with supports, unless her IEP says otherwise',
            'She must take PE alone',
          ],
          right: 2,
          why: 'IDEA requires access to regular PE unless the IEP team decides she needs specially designed PE. A school cannot just leave her out.',
        },
      },
      {
        say: 'The tool that makes it happen is the IEP, the Individualized Education Program. It is a written plan, agreed on by a team, for one student.',
        board: {
          title: 'Parts of an IEP',
          lines: [
            'Present levels: where the student is now',
            'Measurable annual goals',
            'Services and supports, including aids',
            'How much time with non-disabled peers',
            'How progress is measured and reported',
          ],
        },
      },
      { say: 'The team includes the parents, a general and a special education teacher, a district representative, and the student when appropriate.' },
      {
        say: 'An IEP is reviewed at least yearly, and the student is re-evaluated at least every three years. Goals must be measurable, like your PE 201 objectives.',
        board: {
          title: 'A measurable PE goal',
          lines: [
            'WEAK: “Maya will get better at throwing.”',
            'STRONG: “By May, Maya will throw a beanbag with',
            '   two hands into a 3-foot hoop from 10 feet,',
            '   4 of 5 tries, in two checks in a row.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a measurable IEP goal?',
          replies: [
            'Sam will be better at gym',
            'Sam will try harder in PE',
            'Sam will enjoy sports',
            'Sam will catch an 8-inch ball from 10 feet, 4 of 5 tries, by June',
          ],
          right: 3,
          why: 'It says what he will do, how well, under what conditions, and by when. The others cannot be counted or checked.',
        },
      },
      { say: 'Some students have a 504 plan instead. It comes from Section 504 of the Rehabilitation Act of 1973, a civil rights law that requires equal access.' },
      {
        say: 'A student with asthma or diabetes may have a 504 plan with PE accommodations. It does not need special education services or individual goals.',
        board: {
          title: 'IEP and 504',
          lines: [
            'IEP: under IDEA; special education; individual goals',
            '504: civil rights law; equal access and accommodations',
            'Both are legal plans that you must follow',
            'Both are confidential',
          ],
        },
      },
      {
        say: 'You must know what is in the plan. IDEA requires that teachers who carry out an IEP be told what their part is. Ask if you have not seen it.',
      },
      { say: 'Confidentiality matters. These are protected student records. Talk about a student only with the people who need to know, and never in a hallway.' },
      {
        lab: {
          title: 'Reading an IEP page',
          at: 0,
          intro: 'Come to the demonstration table. Noor brought a sample IEP for a fictional fourth grader named Maya. Let’s read it like a teacher.',
          steps: [
            {
              do: 'Read the present levels',
              see: 'Maya has cerebral palsy and uses a walker at school. She can walk about 50 feet, throws a beanbag with two hands, and tires after about ten minutes of steady activity.',
            },
            {
              do: 'Plan from the present levels',
              ask: 'What does this tell you to build into the lesson?',
              replies: [
                'A rest break about every ten minutes',
                'Nothing yet',
                'Keep her out of running games forever',
              ],
              right: 0,
              why: 'Present levels are your starting data. Her stamina is about ten minutes, so plan rests and a seat nearby.',
            },
            {
              do: 'Read the PE goal',
              see: 'By May, Maya will throw a beanbag with two hands into a 3-foot hoop from 10 feet, 4 of 5 tries, in two checks in a row.',
            },
            {
              do: 'Plan to track the goal',
              ask: 'How will you know whether the goal is met?',
              replies: [
                'Count successful throws in a planned check and write the result',
                'Ask Maya how she feels',
                'Wait for the end of the year',
              ],
              right: 0,
              why: 'The goal is measurable, so you measure it. A short check on set dates gives data for the team.',
            },
            {
              do: 'Read the services page',
              see: 'Adapted PE consultation once a month, a peer helper, a chair on the sideline for rests, and PE with her own class.',
            },
            {
              do: 'Make your call',
              ask: 'Where does Maya have PE?',
              replies: [
                'Alone in the library',
                'With her class, with supports',
                'Only at recess',
              ],
              right: 1,
              why: 'That is least restrictive environment in action: with her peers, with the supports the team decided on.',
            },
          ],
          record: 'In your own words: what is one thing in an IEP you would want to know on the first day of school?',
          after: 'Present levels, goal, services. Read all three before the first class.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you think the law says PE must be part of special education, not only a subject for others?',
          example: 'Because activity is important for health for every child, and a child with a disability may have fewer chances to move unless the school makes room.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a measurable PE goal',
          kind: 'write',
          prompt: 'Maya can walk 50 feet and throws a beanbag with two hands. Write one measurable annual PE goal for her: what she will do, how well, and by when. About 20 to 70 words.',
          starter: 'Maya will get better at throwing.',
          tests: [
            { name: 'About 20 to 70 words', words: [20, 70] },
            { name: 'Says “will” and names Maya', uses: '\\bMaya will\\b' },
            { name: 'Gives at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Gives a time (by May, by June, end of the year…)', uses: '\\b(by|within|before) (the end of |the )?([A-Z][a-z]+|\\d+ weeks)', flags: '' },
            { name: 'Avoids vague words (better, improve, enjoy, try harder)', lacks: '\\b(better|improve|enjoy|try harder)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Maya will” and a verb you can see, like throw or catch.',
            'Add how well and from how far: “from 10 feet, 4 of 5 tries.”',
            'Finish with a date: “by May.”',
          ],
          solution: 'Maya will catch a six-inch ball tossed to her from 8 feet with two hands, 4 of 5 tries, in two checks in a row by May.',
          review: 'The goal should say what Maya will do in terms you can watch, with a number for how well, the conditions, and a date. Words like better, improve or enjoy cannot be counted and should be flagged.',
          after: 'That is a goal a team can check. Good goals are the only kind you can teach toward.',
        },
      },
    ],
    recap: [
      'IDEA guarantees a free appropriate public education in the least restrictive environment, and PE is explicitly part of it.',
      'An IEP lists present levels, measurable goals, services and supports, time with peers, and how progress is reported.',
      'A 504 plan comes from a civil rights law and gives accommodations for equal access. It does not have to include individual goals.',
      'You must know what is in the plan, carry it out, check progress, and keep student information confidential.',
    ],
    words: [
      { term: 'IDEA', means: 'the Individuals with Disabilities Education Act, the federal law on special education' },
      { term: 'FAPE', means: 'free appropriate public education, which IDEA guarantees' },
      { term: 'least restrictive environment', means: 'education with non-disabled peers as much as is appropriate' },
      { term: 'IEP', means: 'Individualized Education Program: a written plan for one student with a disability' },
      { term: 'Section 504', means: 'a civil rights law that requires equal access for students with disabilities' },
      { term: 'present levels', means: 'the part of an IEP that describes what the student can do now' },
    ],
    homework: {
      deed: 'Read a sample IEP and underline everything a PE teacher needs',
      how: 'Search for a blank or sample IEP form from a state department of education. Read the headings. Write a half page: which three parts matter most for a PE teacher, and one question you would ask the special education teacher. Do not use any real student’s records. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pe301-2',
    title: 'Adapting equipment, rules and space',
    minutes: 14,
    goals: [
      'Use Space, Task, Equipment and People to adapt a game',
      'Tell an accommodation from a modification',
      'Keep the point of a game while changing how it is played',
    ],
    steps: [
      {
        say: 'You know the law. Now the craft. An adapted game keeps the point of the game and changes whatever gets in the way.',
        board: {
          title: 'Lesson 2: Adapting Activities',
          lines: [
            'STEP: Space, Task, Equipment, People',
            'Accommodation or modification',
            'Keep the point of the game',
            'Ask the student',
          ],
        },
      },
      { say: 'A good rule: change as little as you need to, and as much as it takes. Adapt the activity, not the child.' },
      {
        say: 'A simple memory aid for adapting is STEP. It gives you four dials to turn.',
        board: {
          title: 'STEP',
          lines: [
            'SPACE: shorter distance, smaller court, lanes',
            'TASK: rules, time, number of steps, allowed bounces',
            'EQUIPMENT: bigger, lighter, slower, brighter',
            'PEOPLE: a partner, smaller groups, roles',
          ],
        },
      },
      {
        say: 'Equipment has the biggest menu. Slow balls, bells for sound, a tee that holds the ball still, a ramp that lets a ball roll without a throw.',
        board: {
          title: 'Equipment ideas',
          lines: [
            'SLOWER: balloon, beach ball, foam ball',
            'EASIER TO TRACK: bright color, a bell inside',
            'EASIER TO HIT: a tee, a larger bat, a ramp',
            'EASIER TO REACH: lower hoop, wider target',
          ],
        },
      },
      {
        check: {
          ask: 'A student with low vision loses sight of a rolling ball on the gym floor. Which change helps most?',
          replies: [
            'Use a brightly colored ball that contrasts with the floor, or one with a bell inside',
            'Move her to the sideline',
            'Roll the ball faster',
            'Take away the ball',
          ],
          right: 0,
          why: 'Contrast and sound give her another way to track the ball. Faster rolling or removing the ball makes it harder or ends her turn.',
        },
      },
      { say: 'Before you change anything, find out what truly gets in the way. Is it speed, reach, sight, sound or fatigue? Change that one thing first.' },
      {
        say: 'Task changes are rule changes. Wheelchair tennis lets the ball bounce twice. It is still tennis. The point of the game stays the same.',
      },
      { say: 'Other examples: more time to respond, fewer steps to a goal, a point for a try, or a slower tempo for the whole class.' },
      {
        say: 'People can change too. A peer partner can help, but train the partner. Helping does not mean doing it for her. Give each student a role she can own.',
      },
      {
        say: 'There are two kinds of change, and schools treat them differently.',
        board: {
          title: 'Accommodation or modification',
          lines: [
            'ACCOMMODATION: changes HOW the student takes part',
            '   (a bigger ball, a ramp, extra time)',
            'MODIFICATION: changes WHAT is expected',
            '   (a different goal; set by the IEP team)',
          ],
        },
      },
      {
        check: {
          ask: 'The class goal is “serve the ball over the net.” A student’s IEP lets her use a beach ball. What is that?',
          replies: [
            'An accommodation',
            'A modification of the goal',
            'A punishment',
            'A rule the teacher invented',
          ],
          right: 0,
          why: 'The goal is the same; only the equipment changed. A modification would change the goal itself, and that is a decision for the IEP team.',
        },
      },
      {
        lab: {
          title: 'Adapt a keep-it-up game',
          at: 1,
          intro: 'Come out to the gym floor. The class is playing a volleying game and Eli, who uses a wheelchair, is getting no touches. Let’s adapt it.',
          steps: [
            {
              do: 'Watch the first rally',
              see: 'The ball is fast and the court is wide. Eli rolls toward the ball but it is past him. He does not touch it in the first minute.',
            },
            {
              do: 'Pick the first change',
              ask: 'Which STEP dial do you try first?',
              replies: [
                'Equipment: a slower, larger ball',
                'People: have him keep score instead',
                'Task: make him sit out until the next game',
              ],
              right: 0,
              why: 'The ball is too fast for the chair. A beach ball keeps him in the same game. Making him the scorer takes him out of it.',
            },
            {
              do: 'Swap in a beach ball',
              see: 'The ball floats and slows down. Eli gets a touch in nearly every rally. Other students also keep their rallies going longer.',
            },
            {
              do: 'Shrink the court with cones',
              see: 'You bring the side lines in by two steps. Players have less ground to cover, and the rally has more hits.',
            },
            {
              do: 'Add a rule',
              ask: 'You allow one bounce between hits. Is the game still the same game?',
              replies: [
                'Yes; the point of keeping the ball up with a team is unchanged',
                'No; it is a different sport',
                'It no longer teaches anything',
              ],
              right: 0,
              why: 'The point of the game is keeping the ball up together. One bounce does not change that.',
            },
          ],
          record: 'In your own words: which change helped most, and would it help the rest of the class too?',
          after: 'Notice that the changes helped everyone. That is the best kind of adaptation.',
        },
      },
      {
        say: 'That idea has a name: universal design. Plan for the widest range of students from the start. Offer three target distances and let students choose.',
      },
      {
        say: 'Safety first. Some students have medical limits, like heart conditions or seizures. The IEP, the nurse or a doctor’s note says what is not allowed.',
      },
      {
        say: 'And ask the student. She knows her body and what works. A question like “What would make this easier?” is worth more than a guess.',
      },
      {
        solve: {
          title: 'A path wide enough',
          prompt: 'In the U.S., the ADA sets 36 inches as the minimum clear width of an accessible path. Cones in your obstacle course are 30 inches apart. By how many inches must you widen each gap to reach the minimum?',
          answer: 6,
          unit: 'inches',
          hints: [
            'The minimum is 36 inches. The gap is 30 inches.',
            'Subtract the gap from the minimum.',
            '36 − 30.',
          ],
          solution: '36 − 30 = 6 inches. The minimum is a floor, not a goal. Wheelchairs need room to turn, so a wider lane, such as 48 inches or more, is better for a game.',
          after: 'Measure your lanes. It takes a tape and one minute, and it tells you who can use the course.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a game you know and describe one change to the space, task, equipment or people that would let more students join.',
          example: 'Kickball: use a larger, softer ball, put the bases closer together, and let kickers choose their own start line.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Adapt a game with STEP',
          kind: 'write',
          prompt: 'Pick a game and adapt it for a student who uses a wheelchair. Use at least two of Space, Task, Equipment, People, and say what stays the same. About 50 to 140 words.',
          starter: 'Everyone plays the same way.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Changes the equipment (ball, bell, tee, ramp…)', uses: '\\b(ball|balloon|tee|ramp|equipment|bell|racket|paddle)\\b', flags: 'i' },
            { name: 'Changes the space or a rule', uses: '\\b(space|distance|court|lane|rule|bounce|bounces|time)\\b', flags: 'i' },
            { name: 'Says what stays the same', uses: '\\b(still|same game|same goal|purpose|point of the game)\\b', flags: 'i' },
            { name: 'Mentions asking the student or the team', uses: '\\b(ask|asks|asked|together|with her|with him|with them)\\b', flags: 'i' },
          ],
          hints: [
            'Name the game and say what gets in the way for a student in a chair.',
            'Change two dials: for example a slower ball and a smaller court.',
            'Say that the game is still the same game, and that you asked the student what would help.',
          ],
          solution: 'In basketball, I would lower one hoop for everyone to use, use a slightly lighter ball, and make the court smaller so the player in the chair can reach the action. I would ask her which changes help before class. It is still the same game, because the goal is still to move the ball to the hoop together and score.',
          review: 'The answer should change at least two of space, task, equipment and people, explain what stays the same so the game keeps its point, and include asking the student. Flag changes that only separate the student from the game.',
          after: 'Same game, different dials. That is adapted PE.',
        },
      },
    ],
    recap: [
      'STEP gives four dials: Space, Task, Equipment and People.',
      'An accommodation changes how a student takes part. A modification changes what is expected and is a decision for the IEP team.',
      'Keep the point of the game. A good adaptation often helps the whole class.',
      'Ask the student, check medical limits, and measure paths: 36 inches is the ADA minimum width.',
    ],
    words: [
      { term: 'STEP', means: 'a memory aid for adapting: Space, Task, Equipment, People' },
      { term: 'accommodation', means: 'a change in how a student takes part that keeps the same goal' },
      { term: 'modification', means: 'a change in what is expected of a student, decided by the IEP team' },
      { term: 'universal design', means: 'planning an activity so the widest range of students can take part from the start' },
      { term: 'peer tutor', means: 'a classmate trained to help a partner learn' },
    ],
    homework: {
      deed: 'Adapt one real game with STEP and try it with someone',
      how: 'Pick a game you can play at home (catch, a target toss, a balloon keep-up). Write one change for each of Space, Task, Equipment and People. Try the game with a friend and a pretend limit, such as playing seated or one-handed, and note what changed. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pe301-3',
    title: 'Teaching students with autism, ADHD and mobility needs',
    minutes: 14,
    goals: [
      'Plan predictable routines and sensory-friendly signals for an autistic student',
      'Give a student with ADHD short steps, movement and a job',
      'Plan access, rest and respect for a student who uses a wheelchair or walker',
    ],
    steps: [
      {
        say: 'Three students in one gym, with three different needs. First rule: each student is an individual. Two autistic students are not the same.',
        board: {
          title: 'Lesson 3: Three Kinds of Need',
          lines: [
            'Autism: predictable, calm, clear',
            'ADHD: short steps, movement, a job',
            'Mobility: access, rest, respect',
            'Always: read the plan and ask',
          ],
        },
      },
      {
        say: 'Autism is a spectrum: differences in communication, repeated behaviors and sensory experience. Some prefer “autistic,” some “has autism.” Ask them.',
      },
      {
        say: 'A gym is a hard place for many autistic students: loud, echoing, unpredictable. Your tools are predictability, preview, and a calmer way to signal.',
        board: {
          title: 'Teaching a student with autism',
          lines: [
            'PREDICTABLE: same routine; a visual schedule',
            'PREVIEW: show the activity first; say what comes next',
            'WARN: “Two more minutes, then we line up”',
            'SIGNAL: a raised hand or light, not a whistle',
            'CHOICE and a quiet corner for a break',
          ],
        },
      },
      {
        check: {
          ask: 'A student covers his ears each time you blow the whistle. What is the best change?',
          replies: [
            'Blow it more softly, but keep using it',
            'Use a raised-hand signal, and offer headphones if he wants them',
            'Tell him to get used to it',
            'Keep him out of the gym',
          ],
          right: 1,
          why: 'Sound can be painful for some students. A visual signal works for everyone, and headphones give him control. Telling him to get used to it ignores the cause.',
        },
      },
      { say: 'Also, say what you mean. Idioms like “hop to it” can be confusing. Use clear, concrete words, and show the move as well as saying it.' },
      {
        say: 'A visual schedule is a row of cards: “First warm-up. Then station. Then parachute. Then done.” A student can look and know what is next.',
      },
      {
        say: 'A student who is overwhelmed is not defying you. Stay calm, use few words, lower demands and give space. Follow any behavior plan.',
      },
      {
        lab: {
          title: 'A first day at the climbing wall',
          at: 2,
          intro: 'Come over to the climbing wall. Sam is autistic and climbs today for the first time. We will get ready for him the way a good teacher would.',
          steps: [
            {
              do: 'Preview the wall',
              see: 'You show Sam a photo of the wall and a harness, let him touch the harness, and tell him three steps: harness on, partner check, climb two holds and come down.',
            },
            {
              do: 'Reason about the preview',
              ask: 'Why preview like this?',
              replies: [
                'Knowing what will happen lowers stress and makes it easier to try',
                'It wastes time',
                'It gives Sam an advantage over the others',
              ],
              right: 0,
              why: 'Predictability is the main support for many autistic students. A preview turns an unknown into a plan.',
            },
            {
              do: 'Offer a choice',
              see: 'Sam can pick the easy green route or the blue one, and choose whether to wear headphones. He picks green and no headphones.',
            },
            {
              do: 'Warn about the end',
              ask: 'There are two minutes left. What do you say?',
              replies: [
                'Time’s up!',
                'Hurry up, we’re out of time',
                'Two more minutes, then we hang up harnesses and line up at the door',
              ],
              right: 2,
              why: 'A warning that says what happens next is predictable. A sudden stop is not, and it can cause distress.',
            },
            {
              do: 'Spot the overload',
              see: 'The echo of shouting from the next group rises. Sam steps back from the wall and covers his ears.',
            },
            {
              do: 'Make your call',
              ask: 'What is your next move?',
              replies: [
                'Tell him to push through',
                'Offer the quiet corner or a break card, with no pressure',
                'Send him back to the classroom',
              ],
              right: 1,
              why: 'A break is a support, not a reward. When he has recovered he can rejoin or try again another day.',
            },
          ],
          record: 'In your own words: what are three supports you would have ready on the first day for an autistic student?',
          after: 'Preview, choice, warning and a place to retreat. It costs almost nothing.',
        },
      },
      {
        say: 'Now ADHD, attention-deficit/hyperactivity disorder. It affects attention, impulses and activity level. PE is often where these students shine.',
        board: {
          title: 'Teaching a student with ADHD',
          lines: [
            'SHORT: one or two steps at a time',
            'MOVE: keep the student active, not waiting',
            'JOB: equipment helper, scorekeeper, leader',
            'FEEDBACK: quick, specific, positive',
            'CLEAR RULES with a calm reminder',
          ],
        },
      },
      {
        check: {
          ask: 'A student with ADHD keeps leaving the line during instruction. What is the best response?',
          replies: [
            'Take away gym next week',
            'Tell her to try harder',
            'Give her a job, like carrying the cone bucket, and keep instructions short',
            'Put her at the back of the line',
          ],
          right: 2,
          why: 'A job gives purpose and movement, and short instructions fit how she pays attention. Punishing or hiding her treats a need as a choice.',
        },
      },
      {
        say: 'Never take away PE as a punishment, and never keep a student from PE to finish work. Students who need to move are the last ones who should lose it.',
      },
      {
        say: 'Now mobility needs. Students may use wheelchairs, walkers, crutches or prostheses, for many reasons. Many tire faster than classmates.',
        board: {
          title: 'Teaching a student with a mobility need',
          lines: [
            'ASK first: what works for you?',
            'ACCESS: clear paths, at least 36 in wide',
            'REACH: equipment where he can get it',
            'REST: plan breaks; watch for tiredness',
            'RESPECT: speak to him, not to the aide',
          ],
        },
      },
      { say: 'Include the whole class in understanding. A short, kind talk about why we adapt helps students see it as normal and fair.' },
      {
        say: 'A chair or a walker is part of a student’s body space. Do not touch it, lean on it or move it without asking. Speak at her level.',
      },
      {
        say: 'An aide may be in the gym. The aide supports the student, but you are the teacher. Teach the student and include the aide in your plan.',
      },
      {
        note: {
          prompt: 'In your own words: what would you say to a classmate who thinks adapting for a student is unfair to the others?',
          example: 'Fair does not mean the same. A ramp is fair for the student who cannot use stairs. In my gym everyone gets what they need to take part.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A plan for three students',
          kind: 'write',
          prompt: 'Your class includes Sam (autistic), Dee (ADHD) and Eli (uses a wheelchair). Write a short plan that gives one specific support for each by name. About 60 to 160 words.',
          starter: 'Treat everyone the same.',
          tests: [
            { name: 'About 60 to 160 words', words: [60, 160] },
            { name: 'Names Sam, Dee and Eli', count: '\\b(Sam|Dee|Eli)\\b', min: 3 },
            { name: 'A support for Sam: preview, schedule, warning or quiet', uses: '\\b(preview|visual|schedule|warning|warn|quiet|headphones|routine)\\b', flags: 'i' },
            { name: 'A support for Dee: a job, movement or short steps', uses: '\\b(job|movement|move|short|steps|helper|leader)\\b', flags: 'i' },
            { name: 'A support for Eli: space, reach, ramp or asking him', uses: '\\b(ask|wide|space|reach|ramp|lane|rest|path)\\b', flags: 'i' },
          ],
          hints: [
            'Write one sentence for each student, starting with their name.',
            'For Sam, think predictable: a visual schedule or a warning before a change.',
            'For Eli, think access and asking him: wide lanes, equipment he can reach, and rests.',
          ],
          solution: 'Sam will see a visual schedule and I will warn him two minutes before each change, and I will use a raised hand instead of the whistle. Dee will be the equipment helper, and I will give her one or two steps at a time and keep her moving. For Eli, I will ask him what works, keep lanes wide, put equipment where he can reach it, and plan rests. The three of them will play the same game as the rest of the class.',
          review: 'The plan should name each student and give one specific, sensible support for each: predictability for Sam, movement or a job for Dee, and access, reach or rest for Eli. Flag any support that separates a student from the class or treats a need as bad behavior.',
          after: 'Three students, three supports, one class. That is what inclusion looks like.',
        },
      },
    ],
    recap: [
      'Each student is an individual. Read the plan and ask the student and family what works.',
      'For autism, use predictability: a visual schedule, a preview, warnings before changes, calmer signals and a place for a break.',
      'For ADHD, give one or two steps at a time, keep the student moving and give a job. Never take away PE as punishment.',
      'For mobility needs, plan clear wide paths, reachable equipment and rest, and speak to the student, not the aide.',
    ],
    words: [
      { term: 'autism spectrum', means: 'a range of differences in communication, behavior and sensory experience' },
      { term: 'visual schedule', means: 'a row of pictures or cards that shows what will happen and in what order' },
      { term: 'sensory break', means: 'a short pause in a calm place to recover from noise or crowding' },
      { term: 'ADHD', means: 'attention-deficit/hyperactivity disorder, which affects attention, impulses and activity level' },
      { term: 'accessible path', means: 'a route wide and clear enough for a wheelchair or walker; at least 36 inches in the U.S.' },
    ],
    homework: {
      deed: 'Make a visual schedule for a 20-minute activity',
      how: 'Choose a 20-minute activity with four parts, like a warm-up, a skill, a game and a cool-down. Draw or print a card for each part, with a simple picture and one or two words. Show it to a friend and ask whether it is clear without any explanation. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pe301-4',
    title: 'Inclusive and Paralympic-style sport',
    minutes: 14,
    goals: [
      'Describe goalball, boccia, sitting volleyball and wheelchair basketball',
      'Choose a way of including students: open, modified, parallel, separate or reverse',
      'Use respectful words and plan an adapted sport day where everyone plays',
    ],
    steps: [
      {
        say: 'Last lesson. Adapted sport is not charity or therapy. It is sport, played at a high level by athletes, and every student can try it.',
        board: {
          title: 'Lesson 4: Inclusive Sport',
          lines: [
            'Where Paralympic sport came from',
            'Four sports you can teach',
            'Ways to include everyone',
            'Respectful words and a plan',
          ],
        },
      },
      {
        say: 'In 1948 Dr. Ludwig Guttmann held a sports day in Stoke Mandeville, England, for veterans with spinal cord injuries. The first Paralympics: Rome, 1960.',
      },
      {
        say: 'Special Olympics, for people with intellectual disabilities, began in 1968 under Eunice Kennedy Shriver. Unified Sports mix athletes on one team.',
      },
      {
        say: 'Four sports work well in a school gym, and each teaches something different.',
        board: {
          title: 'Four sports for a school gym',
          lines: [
            'GOALBALL: vision loss; sound and body control',
            'BOCCIA: precision; played seated; ramps allowed',
            'SITTING VOLLEYBALL: everyone at floor level',
            'WHEELCHAIR BASKETBALL: chair skills, same 10-foot hoop',
          ],
        },
      },
      {
        say: 'Goalball began in 1946 for veterans with vision loss and joined the Paralympics in 1976.',
      },
      {
        say: 'Teams of three roll a ball with bells at the other end’s goal, and the other team blocks with their bodies.',
        board: {
          title: 'Goalball',
          lines: [
            'Three players a side, all in eyeshades',
            'A ball with bells inside, rolled along the floor',
            'The goal is as wide as the court, 9 m',
            'Court: 18 m long, 9 m wide',
            'Silence while the ball is in play',
          ],
        },
      },
      {
        check: {
          ask: 'In goalball, every player wears eyeshades, even those who can see. Why?',
          replies: [
            'To make the game fair: nobody can see, so everyone plays by sound',
            'To make it harder for beginners',
            'To keep the ball clean',
            'So the teacher can pick teams',
          ],
          right: 0,
          why: 'Eyeshades put all players on equal terms, so the game depends on hearing and body control. That also lets sighted classmates feel what the sport asks.',
        },
      },
      {
        say: 'Boccia is a precision sport played seated, for people with significant physical disabilities. Balls are aimed at a white jack. Paralympic since 1984.',
      },
      {
        say: 'Players who cannot throw use a ramp and push the ball with a hand, head or a pointer. In school, use soft balls and a floor line. Everyone can aim.',
      },
      {
        lab: {
          title: 'Goalball in the gym',
          at: 1,
          intro: 'Come out to the gym floor. Noor has set out eyeshades and a ball with bells. You will play three minutes of goalball by sound alone.',
          steps: [
            {
              do: 'Put on the eyeshades',
              see: 'The gym goes dark. You hear shoes squeak and the bells jingle from the far end. You realize how much of a room you usually see.',
            },
            {
              do: 'Listen for the ball',
              ask: 'The jingle gets louder on your left. What do you do?',
              replies: [
                'Move toward the sound and stay low across the goal',
                'Stand tall and wait',
                'Walk to the right',
              ],
              right: 0,
              why: 'Defenders listen, move to the sound and lie low and wide to block. A low, stretched body covers the most of the goal.',
            },
            {
              do: 'Keep the room quiet',
              see: 'Noor calls “quiet please.” The gym falls silent so players can hear the ball. Cheers only come after the ball stops.',
            },
            {
              do: 'Take the eyeshades off',
              see: 'Light comes back. You see the court you only heard, and you notice that the player beside you had a much better ear than you did.',
            },
            {
              do: 'Make your call',
              ask: 'What did the game ask of you?',
              replies: [
                'Listening, body control and teamwork',
                'Only strong throwing',
                'Only good eyesight',
              ],
              right: 0,
              why: 'Goalball is a real sport. It asks for hearing, positioning and teamwork, which everyone can practice.',
            },
          ],
          record: 'In your own words: what surprised you about playing without sight?',
          after: 'Now you know why athletes with vision loss train for this sport for years.',
        },
      },
      {
        say: 'Sitting volleyball uses a smaller court, 10 by 6 meters, and a low net. Players stay seated and keep their seat on the floor.',
      },
      {
        say: 'Wheelchair basketball uses the same 10-foot hoop as standing basketball. After two pushes of the chair a player must dribble, pass or shoot.',
      },
      {
        say: 'A caution: sports chairs are for sport. A student’s own chair is personal. Never borrow it, push it or sit in it without permission.',
      },
      {
        say: 'There is more than one way to include students. Choose on purpose.',
        board: {
          title: 'Ways to include',
          lines: [
            'OPEN: everyone plays the same game',
            'MODIFIED: rules or equipment changed for all',
            'PARALLEL: same activity, different levels at once',
            'SEPARATE: a group practices a sport, by choice',
            'REVERSE: non-disabled students join a disability sport',
          ],
        },
      },
      {
        check: {
          ask: 'Everyone practices serving from lines at three different distances of their own choice. Which way of including is this?',
          replies: ['Separate', 'Open', 'Reverse', 'Parallel'],
          right: 3,
          why: 'Same activity, different levels at once, is parallel. Students pick a level, and nobody is singled out.',
        },
      },
      {
        solve: {
          title: 'Court size',
          prompt: 'A sitting volleyball court is 10 m by 6 m. A standing volleyball court is 18 m by 9 m. The sitting court’s area is what percent of the standing court’s? Round to a whole number.',
          answer: 37,
          unit: 'percent',
          tolerance: 1,
          hints: [
            'Area is length times width, for each court.',
            'Sitting: 10 × 6 = 60. Standing: 18 × 9 = 162.',
            '60 ÷ 162, as a percent.',
          ],
          solution: 'Sitting court: 10 × 6 = 60 square meters. Standing court: 18 × 9 = 162 square meters. 60 ÷ 162 ≈ 0.37, or about 37%. A smaller court suits players moving on the floor.',
          after: 'Space is one of the STEP dials, and real sports use it.',
        },
      },
      {
        say: 'Words matter. Say “a student who uses a wheelchair,” not “wheelchair-bound.” Say “athlete,” not “inspiring” for just playing. When unsure, ask.',
      },
      {
        note: {
          prompt: 'In your own words: which adapted sport would you want to teach first, and what would you tell your students about why?',
          example: 'Sitting volleyball, because everyone is at the same level on the floor, and any student can be good at it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan an adapted sport day',
          kind: 'write',
          prompt: 'Plan a 40-minute adapted sport day for 30 students using one of the four sports. Say how all 30 are active and name one rule or equipment change. About 50 to 150 words.',
          starter: 'We will play a game.',
          tests: [
            { name: 'About 50 to 150 words', words: [50, 150] },
            { name: 'Names one of the four sports', uses: '\\b(goalball|boccia|sitting volleyball|wheelchair basketball)\\b', flags: 'i' },
            { name: 'Says everyone is active', uses: '\\b(everyone|every student|all students|all 30|each student|all of the students)\\b', flags: 'i' },
            { name: 'Names equipment, a rule or a space change', uses: '\\b(ball|balls|eyeshade|eyeshades|ramp|net|chair|chairs|court|rule|mat|bell|bells)\\b', flags: 'i' },
            { name: 'Uses respectful words', lacks: '\\b(confined|wheelchair-bound|suffers|handicapped)\\b', flags: 'i' },
          ],
          hints: [
            'Pick a sport and say the format: stations, small teams, or pairs.',
            'Say how all 30 are active: for example five groups of six, each with a ball.',
            'Add one change, such as a lower net or eyeshades for all.',
          ],
          solution: 'We will play sitting volleyball, because everyone is on the floor at the same level. Five groups of six will use five low nets, with three players on each side, so every student is active. We will use a beach ball and play to ten, and each group rotates every five minutes. I will show the rules first and ask a student who plays to demonstrate. Everyone plays the same game.',
          review: 'The plan should name one of the four sports, make all students active at once, and include one specific rule, equipment or space change. It should use respectful language and treat the sport as a real sport.',
          after: 'Everyone on the floor, all active. That is a lesson any school could teach.',
        },
      },
    ],
    recap: [
      'Paralympic sport grew from a 1948 sports day at Stoke Mandeville, with the first official Games in Rome in 1960. Special Olympics began in 1968.',
      'Goalball, boccia, sitting volleyball and wheelchair basketball are real sports and each can be taught in a school gym.',
      'Choose a way to include on purpose: open, modified, parallel, separate by choice, or reverse.',
      'Use respectful words, ask the student, and plan so that nobody has to be removed from the game.',
    ],
    words: [
      { term: 'Paralympic Games', means: 'the international multi-sport event for athletes with disabilities, first held officially in 1960' },
      { term: 'goalball', means: 'a team sport for athletes with vision loss, played by sound with a ball that has bells' },
      { term: 'boccia', means: 'a precision ball sport played seated, aiming balls near a white jack' },
      { term: 'sitting volleyball', means: 'volleyball played on the floor, on a smaller court with a lower net' },
      { term: 'Unified Sports', means: 'Special Olympics teams that include athletes with and without intellectual disabilities' },
      { term: 'parallel activity', means: 'the same activity at different levels at the same time' },
    ],
    homework: {
      deed: 'Try an adapted sport with a friend and write what you learned',
      how: 'Pick one: play balloon sitting volleyball on the floor over a rope, or do a goalball-style roll with a bell ball and eyeshades or closed eyes in a safe space. Play ten minutes with a friend, then write half a page: what was hard, what you noticed, and how you would teach it. 25 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pe301-5',
    title: 'Goals from present levels, three times',
    minutes: 13,
    goals: [
      'Write an ABCD goal that grows out of a student’s present levels',
      'Break a skill into a task analysis you can teach and check',
      'Catch the common goal mistakes with the stranger test',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Today you write goals from present levels three times: once with me, once with Noor, and once alone.',
        board: {
          title: 'Lesson 5: Goals, Three Times',
          lines: [
            'Start from present levels',
            'Write the goal: A, B, C, D',
            'Break the skill into steps',
            'Check it with the stranger test',
          ],
        },
      },
      { say: 'In Lesson 1 you wrote a goal for Maya. Real present levels are messier. Your goal must grow out of them, not out of a wish.' },
      {
        say: 'A goal has four parts. Many teachers remember them as ABCD.',
        board: {
          title: 'An ABCD goal',
          lines: [
            'A — Audience: who (the student)',
            'B — Behavior: what you can see her do',
            'C — Condition: where, with what, from how far',
            'D — Degree: how well, how often, by when',
          ],
        },
      },
      { say: 'Worked example. Leo is 9 and has Down syndrome. He catches a 10-inch ball tossed from 5 feet in 2 of 10 tries, trapping it against his chest.' },
      {
        say: 'Here is the goal written from those present levels.',
        board: {
          title: 'Worked example: Leo',
          lines: [
            'Now: 2 of 10 catches, 10-inch ball, 5 feet',
            'A: Leo   B: catch with his hands, not his chest',
            'C: a 10-inch ball tossed underhand from 5 feet',
            'D: 7 of 10 tries, on two checks, by June',
          ],
        },
      },
      { say: 'Notice the goal uses the same ball and distance as the baseline. Change those and you can no longer tell whether he improved.' },
      {
        check: {
          ask: 'Leo’s baseline used a 10-inch ball from 5 feet. Which goal lets you compare fairly?',
          replies: [
            'Catch a tennis ball from 15 feet, 7 of 10',
            'Catch a 10-inch ball from 5 feet, 7 of 10, by June',
            'Enjoy catching games',
            'Catch better by June',
          ],
          right: 1,
          why: 'Same ball and same distance as the baseline, so the change you see is his skill, not a different task.',
        },
      },
      {
        say: 'Big goals need small steps. A task analysis breaks a skill into parts you can teach and check one at a time.',
        board: {
          title: 'Task analysis: the catch',
          lines: [
            '1. Eyes on the ball',
            '2. Hands up and ready',
            '3. Reach toward the ball',
            '4. Catch with the hands only',
            '5. Pull the ball in to the body',
          ],
        },
      },
      { say: 'IDEA requires short-term objectives or benchmarks for students on alternate assessments, and some states ask for them for all. Check your state.' },
      {
        say: 'Now the mistakes people really make. You will find them in real IEPs, sometimes written by experienced teachers.',
        board: {
          title: 'Common goal mistakes',
          lines: [
            '“Will participate in PE”: that is attendance',
            'No baseline number to compare against',
            'A different task in the goal than in the baseline',
            'A goal the student could meet next week',
            'No date',
          ],
        },
      },
      {
        check: {
          ask: '“Ana will participate in PE three times a week.” What is wrong with this goal?',
          replies: [
            'Nothing',
            'It names attendance, not a skill she will learn',
            'It is too hard',
            'It is too long',
          ],
          right: 1,
          why: 'Being present is not a skill. A goal names something she will learn to do, measured against where she starts.',
        },
      },
      { say: 'Check your own goal with the stranger test. Could a stranger read it, watch the student and agree whether it was met? If not, rewrite it.' },
      {
        lab: {
          title: 'Goals from Noor’s data cards',
          at: 0,
          intro: 'Come to the demonstration table. Noor has data cards for two fictional students. Write a goal for one with her, then check the other.',
          steps: [
            {
              do: 'Read card one',
              see: 'Ruby, 11, uses a manual wheelchair. She pushes 30 meters across the gym in 40 seconds and stops twice to rest.',
            },
            {
              do: 'Choose a behavior',
              ask: 'Which behavior fits a goal for Ruby?',
              replies: ['Push her chair 30 meters without stopping', 'Walk 30 meters', 'Enjoy pushing her chair'],
              right: 0,
              why: 'It builds on what she does now and can be counted. Walking is not her goal, and enjoyment cannot be measured.',
            },
            {
              do: 'Add the degree',
              ask: 'Which degree makes sense for one school year?',
              replies: ['30 meters in 30 seconds, no stops, two checks in a row', '30 meters in 5 seconds', '1 meter in 40 seconds'],
              right: 0,
              why: 'A real stretch from 40 seconds with two stops, but in reach in a year. Five seconds is not realistic, and 1 meter is less than she does now.',
            },
            {
              do: 'Read card two',
              see: 'Tomás, 7, is autistic. He hops on his right foot 2 times in a row, then puts the other foot down. He does not yet hop on his left.',
            },
            {
              do: 'Run the stranger test',
              ask: 'A draft says “Tomás will hop well by spring.” Does it pass?',
              replies: ['No: “well” cannot be counted, and spring is vague', 'Yes, it is fine'],
              right: 0,
              why: 'Rewrite it with a count and a date: hop 5 times in a row on each foot, 3 of 4 tries, by April 30.',
            },
          ],
          record: 'In your own words: how did the present levels help you choose the degree?',
          after: 'Same data, same measure, a stretch you can reach. That is how real goals are written.',
        },
      },
      { say: 'Two students, two goals, and the same four parts each time. Now one on your own.' },
      {
        note: {
          prompt: 'In your own words: why must a goal use the same task and measure as the baseline?',
          example: 'Because if the ball or the distance changes, I cannot tell whether the student got better or the task just got easier.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A goal of your own',
          kind: 'write',
          prompt: 'Present levels: Jada, 8, has ADHD. Standing, she dribbles a playground ball with one hand 4 times in a row, then loses it. Write one ABCD goal for her. 25 to 70 words.',
          starter: 'Jada will get better at dribbling.',
          tests: [
            { name: '25 to 70 words', words: [25, 70] },
            { name: 'Starts from “Jada will”', uses: '\\bJada will\\b' },
            { name: 'Names the skill (dribble)', uses: '\\bdribbl', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Gives a date (by May, by June 1…)', uses: '\\b(by|before) [A-Z][a-z]+', flags: '' },
            { name: 'Avoids vague words (better, improve, enjoy, well)', lacks: '\\b(better|improve|enjoy|well)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Jada will dribble” and add the condition: standing, one hand, a playground ball.',
            'Add the degree: how many in a row, and in how many tries.',
            'Finish with a date, such as “by May 15.”',
          ],
          solution: 'Jada will dribble a playground ball with one hand while standing in her own hoop, 15 times in a row without losing control, in 3 of 4 tries on two checks by May 15.',
          review: 'The goal should name an observable skill, the conditions (ball, hand, standing), a number for how well, and a date, and it should start from her baseline of 4 in a row. Flag vague words such as better or well.',
          after: 'From 4 in a row to 15. A stretch, measured the same way. That goal can be taught toward.',
        },
      },
      { say: 'Next lesson you measure. A goal is only as good as the data you collect on it.' },
    ],
    recap: [
      'Write every goal from the present levels, with the same task and measure as the baseline.',
      'ABCD: audience, behavior you can see, the condition, and the degree with a date.',
      'A task analysis breaks a skill into small steps you can teach and check one at a time.',
      'Use the stranger test: could someone else watch and agree whether the goal was met?',
    ],
    words: [
      { term: 'ABCD goal', means: 'a goal with audience, behavior, condition and degree' },
      { term: 'task analysis', means: 'a skill broken into small steps that can be taught and checked one at a time' },
      { term: 'short-term objective', means: 'a smaller step on the way to an annual IEP goal; also called a benchmark' },
      { term: 'stranger test', means: 'asking whether a stranger could read a goal, watch, and agree it was met' },
    ],
    homework: {
      deed: 'Write a five-step task analysis of one skill and test it on yourself',
      how: 'Pick one skill: a catch, an overhand throw, a jump rope turn or a one-foot balance. Write it as five steps. Do the skill 10 times while a phone records you or a friend watches, and mark each step yes or no for every try. Then write an ABCD goal for yourself from that baseline. Keep the page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pe301-6',
    title: 'Collecting data and graphing progress',
    minutes: 14,
    goals: [
      'Choose the kind of data that matches a goal and record the help you gave',
      'Turn a data sheet into a percent and an aim line',
      'Read a progress graph and decide whether to change your teaching',
    ],
    steps: [
      {
        say: 'Today you collect data the way an IEP goal needs it: quickly, the same way every time, during a real class.',
        board: {
          title: 'Lesson 6: Measure It',
          lines: [
            'Choose the kind of data',
            'Record tries and the help you gave',
            'Turn counts into a percent',
            'Graph it, then decide',
          ],
        },
      },
      { say: 'The IEP must say how progress on each goal is measured and when parents hear about it. Your data sheet is where that starts.' },
      {
        say: 'Pick the kind of data that matches the degree in the goal.',
        board: {
          title: 'Four kinds of data',
          lines: [
            'TRIALS: hits out of tries (7 of 10)',
            'FREQUENCY: how many in a time (12 catches in 1 min)',
            'DURATION: how long (balanced for 8 seconds)',
            'TASK STEPS: steps done of a task analysis (4 of 5)',
          ],
        },
      },
      {
        check: {
          ask: 'A goal says “will stay with the group for the whole 5-minute warm-up.” Which kind of data fits?',
          replies: ['Trials', 'Duration', 'Frequency', 'Distance'],
          right: 1,
          why: 'The goal is about how long, so you time it. Duration data matches the degree in the goal.',
        },
      },
      {
        say: 'Also record the help you gave. A catch after you guided her hands is not the same as one she made alone.',
        board: {
          title: 'Prompt levels, most help to least',
          lines: [
            'P — physical: you guide the body',
            'M — model: you show it',
            'G — gesture: you point',
            'V — verbal: you say a cue',
            'I — independent: no help',
          ],
        },
      },
      { say: 'The aim is to fade help, from physical toward independent. The letters on your sheet show whether the help is really fading.' },
      { say: 'Worked example. Leo catches 3 of 10 on Monday: 3 ÷ 10 is 30 percent. Three weeks later he catches 6 of 10, which is 60 percent.' },
      {
        solve: {
          title: 'Percent from a data sheet',
          prompt: 'On a check, Ruby makes 9 tries at a target and hits it 6 times. What percent did she hit? Round to a whole number.',
          answer: 67,
          unit: 'percent',
          hints: [
            'Percent is hits divided by tries, times 100.',
            '6 ÷ 9 = 0.666…',
            'Multiply by 100 and round to a whole number.',
          ],
          solution: '6 ÷ 9 ≈ 0.667. Times 100 is about 66.7, which rounds to 67 percent.',
          after: 'Hits over tries, every time. Simple math, done the same way, is what makes data fair.',
        },
      },
      {
        say: 'One number is a snapshot. A graph shows the trend. Put each check on a line graph, with the dates along the bottom.',
        board: {
          title: 'A progress graph',
          lines: [
            'Bottom: the date of each check',
            'Side: the score (percent, count, seconds)',
            'First point: the baseline',
            'Aim line: from baseline to goal by the goal date',
            'Decide: above, on, or below the line?',
          ],
        },
      },
      { say: 'A common rule: if three checks in a row fall below the aim line, change your teaching. Do not wait for the annual review to find out.' },
      {
        solve: {
          title: 'The aim line',
          prompt: 'Leo’s baseline is 30% in September. His goal is 70% by June, 40 weeks later. At a steady rate, how many percentage points should he gain each week?',
          answer: 1,
          unit: 'points a week',
          hints: [
            'Find the total gain: the goal minus the baseline.',
            '70 − 30 = 40 points to gain.',
            'Divide the gain by 40 weeks.',
          ],
          solution: '70 − 30 = 40 percentage points to gain. 40 ÷ 40 weeks = 1 point a week. So after 10 weeks the aim line is at 40%.',
          after: 'One point a week. Now every check can be held against the line.',
        },
      },
      {
        lab: {
          title: 'Taking data during class',
          at: 1,
          intro: 'Out to the gym floor. Noor will toss a ball to a volunteer playing Sam. You hold the data sheet. Count only what you see.',
          steps: [
            {
              do: 'Watch toss one',
              see: 'Sam catches it with his hands. Noor said nothing and did not point.',
            },
            {
              do: 'Mark toss one',
              ask: 'What do you write for toss one?',
              replies: ['Caught, I (independent)', 'Caught, P (physical)', 'Missed'],
              right: 0,
              why: 'He caught it with no help, so it is a catch at the independent level.',
            },
            {
              do: 'Watch toss two',
              see: 'Noor says “hands up!” just before she tosses. Sam raises his hands and catches it.',
            },
            {
              do: 'Mark toss two',
              ask: 'What do you write for toss two?',
              replies: ['Caught, V (verbal)', 'Caught, I (independent)', 'Not counted'],
              right: 0,
              why: 'He caught it after a spoken cue. Write the catch and the V, so the sheet shows the help.',
            },
            {
              do: 'Finish ten tosses',
              see: 'Your sheet reads: 7 catches, 4 of them independent and 3 after a verbal cue. 3 misses.',
            },
            {
              do: 'Score the goal',
              ask: 'His goal is 7 of 10 catches independently. Did he meet it today?',
              replies: ['No: only 4 were independent', 'Yes: he caught 7'],
              right: 0,
              why: 'The goal says independently, so only the 4 catches without help count toward it. The cues show what help to fade next.',
            },
          ],
          record: 'In your own words: why is it worth writing down the help you gave?',
          after: 'Clean data is fair to the student. It shows exactly what he can do, and what help to fade.',
        },
      },
      {
        check: {
          ask: 'Which habit makes your data less trustworthy?',
          replies: [
            'Using the same ball and distance every time',
            'Coaching during the check and counting those tries as independent',
            'Writing the date on each check',
            'Checking on a regular schedule',
          ],
          right: 1,
          why: 'Help during a check changes the result. Mark the prompt, or check without help, but never hide it.',
        },
      },
      { say: 'Other mistakes: checking only on a good day, changing the distance, or guessing from memory later. Write it during class or right after.' },
      { say: 'Keep the sheet simple enough for a gym of thirty: a clipboard, a tablet, or a spreadsheet you fill in right after class.' },
      { say: 'A data sheet is part of a student’s school record. Keep it where your school says, not in your car or on your personal phone.' },
      {
        explain: {
          ask: 'In your own words: how do you decide from a graph whether to change your teaching?',
          look: ['aim line', 'below', 'three', 'change'],
          model: 'I draw an aim line from the baseline to the goal. If three checks in a row fall below it, my teaching is not working well enough, so I change the cue, the practice or the help.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you adapt a whole lesson, not one skill. Bring the STEP dials from Lesson 2.' },
    ],
    recap: [
      'Match the data to the goal: trials, frequency, duration or task steps.',
      'Record the prompt level with every try, so you can see help fading.',
      'Graph each check against an aim line from the baseline to the goal.',
      'Three checks in a row below the aim line: change your teaching now.',
    ],
    words: [
      { term: 'trial data', means: 'a count of successes out of tries, such as 7 of 10' },
      { term: 'duration data', means: 'a record of how long a behavior lasts' },
      { term: 'prompt level', means: 'how much help was given: physical, model, gesture, verbal or none' },
      { term: 'aim line', means: 'a line on a progress graph from the baseline to the goal by its date' },
      { term: 'progress monitoring', means: 'checking a goal often, the same way, to see if teaching is working' },
    ],
    homework: {
      deed: 'Take data on a skill of your own: three checks, a sheet and a graph',
      how: 'Pick one skill: catching off a wall, free throws, or a one-foot balance in seconds. Check 1: ten tries, each one written down. Practice for ten minutes with one cue. Then do checks 2 and 3 the same way. Put the scores on paper or in a spreadsheet, draw a line graph, and write one sentence on what it shows. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pe301-7',
    title: 'Adapting a whole lesson for a mixed class',
    minutes: 13,
    goals: [
      'Use Universal Design for Learning to build choices into a lesson',
      'Adapt one lesson for three students without singling anyone out',
      'Run a four-question self-check before you teach',
    ],
    steps: [
      {
        say: 'Today you adapt a whole lesson for a realistic class, not one student at a time.',
        board: {
          title: 'Lesson 7: One Lesson, Every Student',
          lines: [
            'Plan once, with choices built in',
            'Three students, one lesson',
            'Mistakes that single students out',
            'Check your plan before you teach',
          ],
        },
      },
      { say: 'Universal Design for Learning, or UDL, is a framework from the nonprofit CAST. You build options in from the start instead of adding them later.' },
      {
        say: 'UDL has three parts. Here is what each looks like in a gym.',
        board: {
          title: 'UDL in the gym',
          lines: [
            'ENGAGEMENT: choices of game, level and partner',
            'REPRESENTATION: show it, say it, picture cards',
            'ACTION & EXPRESSION: many ways to show a skill',
            'Choices are offered to all, not to one student',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a UDL choice rather than a single-student adaptation?',
          replies: [
            'Every student picks a ball size and a target distance',
            'One student is handed a special ball in front of the class',
            'One student sits out',
            'One student does a worksheet',
          ],
          right: 0,
          why: 'Choices offered to everyone let each student pick what works, and nobody is singled out. That is the heart of UDL.',
        },
      },
      { say: 'Worked example. A fifth-grade volleyball lesson on the forearm pass, 28 students. Ruby uses a wheelchair, Tomás is autistic, Jada has ADHD.' },
      {
        say: 'Here is the plan with the choices built in.',
        board: {
          title: 'Worked example: the forearm pass',
          lines: [
            'Ball: beach ball, trainer or volleyball; they pick',
            'Net: a rope at two heights; one court seated',
            'A picture card of the pass at every court',
            'Groups of three, short turns, a job for each',
          ],
        },
      },
      { say: 'Ruby passes from her chair with a lighter ball. Tomás has his schedule and a warning before rotations. Jada’s group has short turns and a job.' },
      {
        say: 'Now the mistakes. These are the ones seen most often in real gyms.',
        board: {
          title: 'Mistakes that single students out',
          lines: [
            '“The aide does it with her,” away from the class',
            'Over-helping, so she never tries it alone',
            'Adapting so much that the skill is gone',
            'Changing it without asking the student',
            'A “buddy” who becomes a full-time helper',
          ],
        },
      },
      { say: 'Aides help a lot, but research warns that an adult glued to one student keeps peers away. Ask the aide to support the whole group.' },
      { say: 'If a peer helps, rotate the job, and let the student with a disability help others too. Helping should go both ways.' },
      {
        check: {
          ask: 'Ruby’s adaptation lets her catch and throw the ball instead of passing it. What is the problem?',
          replies: [
            'Nothing; she is included',
            'The skill is gone; try a lighter ball and a lower net first',
            'She should sit out',
            'It is too hard for her',
          ],
          right: 1,
          why: 'Adapt as little as needed to keep the skill. Try the gentlest dial first, like a lighter, slower ball, before changing the task itself.',
        },
      },
      {
        lab: {
          title: 'Walk the passing lesson with Noor',
          at: 1,
          intro: 'Come to the gym floor. Noor set up the volleyball lesson from the board. Walk it with me and spot what needs fixing.',
          steps: [
            {
              do: 'Look at court one',
              see: 'Three students pass a beach ball over a rope at shoulder height. Each gets a turn every few seconds. A picture card is taped to the pole.',
            },
            {
              do: 'Look at court two',
              see: 'Ruby sits by the wall with the aide, tossing a ball back and forth. Her group plays on without her.',
            },
            {
              do: 'Fix court two',
              ask: 'What is the best fix?',
              replies: [
                'Ruby joins a group at the lower rope with a light ball; the aide supports the group',
                'Leave it; she is busy',
                'Send Ruby to the library',
              ],
              right: 0,
              why: 'She belongs in a group practicing the same skill. The aide helps the whole group, so peers stay close.',
            },
            {
              do: 'Look at court three',
              see: 'Tomás has his hands over his ears. The next court is loud, and the rotation came with no warning.',
            },
            {
              do: 'Fix court three',
              ask: 'What helps most next time?',
              replies: [
                'A two-minute warning, his visual schedule and a quieter court',
                'Tell him to stop covering his ears',
                'Skip rotations for everyone',
              ],
              right: 0,
              why: 'Predictability and less noise. You know these supports from Lesson 3; here you build them into the plan.',
            },
          ],
          record: 'In your own words: what did you notice on the floor that you would have missed on paper?',
          after: 'That is why we walk the lesson. A plan looks fine until you picture each student in it.',
        },
      },
      {
        say: 'Before you teach, run a self-check. Four questions, thirty seconds, every lesson.',
        board: {
          title: 'Self-check before you teach',
          lines: [
            'Does every student practice the skill?',
            'Is anyone waiting more than a minute?',
            'Is anyone singled out or kept apart?',
            'Did I ask the student what works?',
          ],
        },
      },
      { say: 'Asking matters most. A student often knows exactly what works, and older students can plan their own adaptations with you.' },
      {
        note: {
          prompt: 'In your own words: what is the difference between including a student and only placing her in the room?',
          example: 'Placing her means she is in the gym. Including her means she practices the same skill with her group and belongs there.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Adapt a lesson for three students',
          kind: 'write',
          prompt: 'The lesson: overhand throwing at targets for 26 third graders. Write how you include Ruby (wheelchair), Tomás (autism) and Jada (ADHD), with one choice for everyone. 60 to 150 words.',
          starter: 'Ruby will sit out and keep score.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Includes Ruby', uses: '\\bRuby\\b' },
            { name: 'Includes Tomás', uses: '\\bTom(á|a)s\\b' },
            { name: 'Includes Jada', uses: '\\bJada\\b' },
            { name: 'Offers a choice to everyone', uses: '\\b(everyone|every student|all students|each student)\\b', flags: 'i' },
            { name: 'Nobody sits out or just keeps score', lacks: '\\b(sit out|sits out|keep score|keeps score)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the choice for everyone: ball type and target distance.',
            'Give each of the three one support that keeps them throwing with the class.',
            'End by saying you will ask each student what works.',
          ],
          solution: 'Everyone chooses a ball, either a beanbag, a yarn ball or a tennis ball, and a target line at 10, 15 or 20 feet. Ruby throws from her chair at the same targets from the line she picks, with a bucket of balls beside her so she is not waiting for returns. Tomás has his visual schedule, a picture card of the throw, and a two-minute warning before we rotate. Jada’s group of three takes short turns, and she is the collector who resets the targets. I will ask each of them before class what works best.',
          review: 'Look for a choice offered to all students, a specific support for each of the three that keeps them practicing the same skill with their class, and no one removed from the activity.',
          after: 'Three students, one lesson, nobody apart. That is inclusion you can plan.',
        },
      },
      { say: 'Next lesson: health and behavior plans. Many surprises in a gym can be prevented with a plan you read ahead of time.' },
    ],
    recap: [
      'UDL builds choices into the lesson for everyone: engagement, representation, action and expression.',
      'Adapt as little as needed to keep the skill, and try the gentlest change first.',
      'Aides and peer helpers support the group, so the student stays with peers and help fades.',
      'Self-check: all practice, nobody waits, nobody singled out, and the student was asked.',
    ],
    words: [
      { term: 'Universal Design for Learning', means: 'a framework for building choices into teaching from the start, so every learner can take part' },
      { term: 'paraprofessional', means: 'a school aide who supports students under a teacher’s direction' },
      { term: 'peer tutor', means: 'a classmate trained to help a student with a disability during class' },
      { term: 'singling out', means: 'treating one student differently in a way the whole class notices' },
    ],
    homework: {
      deed: 'Rewrite a real PE lesson with UDL choices for everyone',
      how: 'Find a free PE lesson plan online, such as one from OPEN Physical Education. Rewrite it in one page with one UDL choice in each part: engagement, representation, and action and expression. Add how it includes a student who uses a wheelchair, an autistic student and a student with ADHD. Answer the four self-check questions at the bottom. About 30 minutes.',
      link: 'https://udlguidelines.cast.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pe301-8',
    title: 'Health and behavior plans in the gym',
    minutes: 14,
    goals: [
      'Act on a health plan for asthma, diabetes, seizures or a heart condition',
      'Read a behavior with ABC and name its likely function',
      'Check the plans and the gym before a lesson',
    ],
    steps: [
      {
        say: 'Today: the plans that keep a student safe and calm in your gym. Read them before the first day, not after the first emergency.',
        board: {
          title: 'Lesson 8: Plans That Keep Students Safe',
          lines: [
            'Health plans and emergency plans',
            'Asthma, diabetes, seizures, heart',
            'Behavior: ABC and why it happens',
            'Check the gym before class',
          ],
        },
      },
      { say: 'Many students have an individual health plan from the school nurse, and some have an emergency action plan. The plan says what to do, not your memory.' },
      {
        say: 'These are the health plans you will see most often in PE.',
        board: {
          title: 'Common health plans in PE',
          lines: [
            'ASTHMA: inhaler in the gym, a longer warm-up',
            'DIABETES: know low-sugar signs; fast sugar nearby',
            'SEIZURES: time it, on her side, nothing in her mouth',
            'HEART: follow the doctor’s limits exactly',
            'ALL: who to call, and where the AED is',
          ],
        },
      },
      { say: 'Low blood sugar can look like shaking, sweating, confusion or crankiness. Follow the plan; it often says fast sugar, like juice, then a recheck.' },
      {
        say: 'Seizure first aid comes from the CDC. Learn these steps cold.',
        board: {
          title: 'Seizure first aid',
          lines: [
            'Stay with her and time it',
            'Ease her to the floor; clear the area',
            'Turn her on her side; cushion her head',
            'Nothing in her mouth; do not hold her down',
            'Call 911 at 5 minutes, or as her plan says',
          ],
        },
      },
      {
        check: {
          ask: 'A student with a seizure plan has a seizure on the gym floor. What do you do first?',
          replies: [
            'Hold her arms still',
            'Put a mouth guard between her teeth',
            'Stay with her, time it, move things away and turn her on her side',
            'Send everyone out and leave to find the nurse',
          ],
          right: 2,
          why: 'Keep her safe and time it. Holding her down or putting something in her mouth can injure her. Follow her plan, and call 911 at five minutes or as it says.',
        },
      },
      { say: 'Some people with Down syndrome have neck instability, called atlantoaxial instability. A doctor may limit forward rolls, diving or heading a ball.' },
      { say: 'For a heart condition, the doctor’s note sets the limits, not you. Stop the student at any chest pain, dizziness or fainting, and call for help.' },
      {
        say: 'Now behavior. Behavior is communication. Before you respond, ask what the student gets or avoids by doing it.',
        board: {
          title: 'ABC: reading a behavior',
          lines: [
            'A — Antecedent: what happened just before',
            'B — Behavior: what she did, in plain words',
            'C — Consequence: what happened right after',
            'Then ask: escape, attention, sensory, or an object?',
          ],
        },
      },
      { say: 'Worked example. A: the whistle blew for relays. B: Kai ran to the corner. C: he sat out the relays. Kai escaped the noisy relay, so it worked.' },
      {
        say: 'So sitting him out rewards the behavior. Here is what helps instead.',
        board: {
          title: 'Supports for Kai',
          lines: [
            'A warning before the relay starts',
            'A quieter job: starter or timer',
            'A break card he can show instead of running',
            'Praise when he joins in',
          ],
        },
      },
      { say: 'If a student has a behavior intervention plan, or BIP, in the IEP, follow it in the gym too. It is part of the plan, not a suggestion.' },
      {
        check: {
          ask: 'Each time partner work starts, Ava drops to the floor, and you let her work alone. What is she likely getting?',
          replies: ['Escape from partner work', 'A snack', 'Nothing; it is random', 'A better grade'],
          right: 0,
          why: 'The pattern shows she avoids partner work, and it works. Teach partner work in small steps, and give her a planned way to ask for a break.',
        },
      },
      {
        lab: {
          title: 'Checking plans before climbing day',
          at: 2,
          intro: 'Come to the climbing wall. Tomorrow is climbing day. Noor has three students’ plans. We check each one before anyone puts on a harness.',
          steps: [
            {
              do: 'Read plan one',
              see: 'Eli has asthma. His plan: inhaler with him before and during activity, a ten-minute warm-up, and rest if he is short of breath.',
            },
            {
              do: 'Act on plan one',
              ask: 'Where should Eli’s inhaler be during climbing?',
              replies: ['In the gym, with him or his teacher', 'In his locker', 'At the nurse’s office'],
              right: 0,
              why: 'An inhaler only helps within reach. His plan says it comes to class.',
            },
            {
              do: 'Read plan two',
              see: 'Mia has epilepsy controlled with medicine. Her plan allows top-rope climbing with a trained belayer, and no climbing unroped.',
            },
            {
              do: 'Decide on plan two',
              ask: 'What about the bouldering corner, where nobody is roped?',
              replies: ['Not for Mia; her plan says roped only', 'Fine if she promises to be careful', 'Fine; the mats are soft'],
              right: 0,
              why: 'The plan is clear: roped only. A seizure while climbing unroped could mean a fall. Follow the plan exactly.',
            },
            {
              do: 'Read plan three',
              see: 'Jordan has a heart condition. His doctor’s note says moderate activity only, and stop at any chest pain, dizziness or fainting.',
            },
            {
              do: 'Find the AED',
              see: 'You walk to the hall and find the AED in its cabinet. You write its place on your lesson plan, with the nurse’s phone number.',
            },
          ],
          record: 'In your own words: what will you check before any lesson with a student who has a health plan?',
          after: 'Read the plan, place the supplies, know the numbers and the AED. Five minutes that can save a life.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can sending a student out of the gym sometimes make a behavior happen more?',
          look: ['escape', 'function', 'reward', 'break'],
          model: 'If the behavior gets him out of something he wants to avoid, sending him out gives him what he wanted, so he does it again. I should find the function and teach a better way to ask for a break.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an ABC note',
          kind: 'write',
          prompt: 'Write a short, factual ABC note: at stations the music started, Kai covered his ears and ran to the corner, and his partner went on alone. Give the likely function and one support. 50 to 120 words.',
          starter: 'Kai was bad again today and ran off.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'Names the antecedent', uses: '\\bantecedent\\b', flags: 'i' },
            { name: 'Names the behavior', uses: '\\bbehavior\\b', flags: 'i' },
            { name: 'Names the consequence', uses: '\\bconsequence\\b', flags: 'i' },
            { name: 'Gives a likely function', uses: '\\b(escape|avoid|attention|sensory)\\b', flags: 'i' },
            { name: 'No labels (bad, naughty, lazy, defiant)', lacks: '\\b(bad|naughty|lazy|defiant)\\b', flags: 'i' },
          ],
          hints: [
            'Write three labeled lines: Antecedent, Behavior, Consequence. Only what you saw.',
            'Then “Likely function:” and one word: escape from the loud music, a sensory need.',
            'End with one support for next time, such as a warning or quieter music.',
          ],
          solution: 'Antecedent: at stations, the music started loudly. Behavior: Kai covered his ears and ran to the corner of the gym. Consequence: his partner went on alone, and Kai stayed in the corner until the music stopped. Likely function: escape from loud sound, a sensory need. Support: next time I will lower the music, offer him ear defenders, and give him a warning before it starts.',
          review: 'The note should give the antecedent, behavior and consequence as plain facts, with no labels, then a likely function and one specific support that addresses that function.',
          after: 'Facts first, then a guess at the function, then a plan. That note helps the whole team.',
        },
      },
      { say: 'That is unit 2. Next unit you do this work the way the job is done: meetings, teams, tests and reports.' },
    ],
    recap: [
      'Read every health plan before class; keep inhalers and supplies in the gym and know where the AED is.',
      'Seizure: stay, time it, on her side, nothing in her mouth; call 911 at five minutes or as the plan says.',
      'Read behavior with ABC and ask its function: escape, attention, sensory, or an object.',
      'Follow a behavior intervention plan in the gym too, and never reward the behavior by accident.',
    ],
    words: [
      { term: 'individual health plan', means: 'a school nurse’s written plan for a student’s health condition at school' },
      { term: 'atlantoaxial instability', means: 'looseness of the top two neck bones, seen in some people with Down syndrome' },
      { term: 'ABC data', means: 'notes on the antecedent, behavior and consequence of an event' },
      { term: 'function of behavior', means: 'what a behavior gets or avoids for the person: escape, attention, sensory, or an object' },
      { term: 'behavior intervention plan', means: 'a written plan, often in the IEP, for preventing and responding to a behavior' },
    ],
    homework: {
      deed: 'Learn seizure first aid and make a pocket card with the AED’s place',
      how: 'Read the CDC’s page on seizure first aid. Write a pocket card in your own words: the steps, what not to do, and when to call 911. Then visit a gym, school or rec center you use and find its AED; add where it is to the card. Keep the card in your wallet or phone case. About 25 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pe301-9',
    title: 'The IEP meeting: your PE report',
    minutes: 14,
    goals: [
      'Prepare your part of an annual IEP review from your own data',
      'Write PE present levels with strengths, numbers and needs',
      'Explain placements and services to parents in plain words',
    ],
    steps: [
      {
        say: 'Unit 3 is the job as it is really done. First case: Ruby’s annual IEP review is Thursday, and you are her PE teacher.',
        board: {
          title: 'Lesson 9: The IEP Meeting',
          lines: [
            'Your part of the meeting',
            'Present levels from your data',
            'Goals, services and placement',
            'Talking with parents in plain words',
          ],
        },
      },
      { say: 'The case manager, usually the special education teacher, emails you: “Please bring PE present levels and a proposed goal.” That is your job.' },
      {
        say: 'Prepare in this order, and you will never walk in empty-handed.',
        board: {
          title: 'Prepare in this order',
          lines: [
            'Pull your data sheets and graph',
            'Last goal: met, or not met?',
            'Write present levels: strengths, then needs',
            'Draft one or two new goals',
            'Note which supports worked',
          ],
        },
      },
      { say: 'Present levels describe what she does now, with numbers, in plain words. Every goal and service in the plan rests on them.' },
      {
        say: 'Here is what a strong present levels paragraph holds.',
        board: {
          title: 'Strong PE present levels',
          lines: [
            'A strength, stated first',
            'Data with a number and the change since fall',
            'The main need, stated plainly',
            'How it affects her in general PE',
            'No jargon a parent cannot follow',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a PE present levels paragraph?',
          replies: [
            'Ruby is a sweet girl who tries hard',
            'Ruby pushes 30 meters in 34 seconds with one stop, down from 40 seconds in fall',
            'Ruby has poor gross motor skills',
            'Ruby will do better next year',
          ],
          right: 1,
          why: 'It says what she does, with a number and the change from her baseline. The others are opinion, vague, or a guess about the future.',
        },
      },
      { say: 'Next, services. The team decides how much adapted PE support she needs, and where. Picture it as a range, from most included to most separate.' },
      {
        say: 'Most districts describe a range like this one.',
        board: {
          title: 'A range of PE placements',
          lines: [
            'General PE, no supports',
            'General PE with accommodations or an aide',
            'General PE plus some adapted PE time',
            'Adapted PE in a small group',
            'Separate adapted PE, only when needed',
          ],
        },
      },
      { say: 'Least restrictive environment means you start at the top and move down only when data show she needs it. Each step down must be justified.' },
      { say: 'Who teaches adapted PE varies. Some states require a special credential; in others the PE teacher does it with support. Check your state.' },
      { say: 'At the meeting, parents are equal members of the team. Start with a strength, ask what they see at home, and ask what they hope for.' },
      {
        check: {
          ask: 'A parent asks, “What does ‘locomotor’ mean?” What is the best reply?',
          replies: [
            'It is technical; do not worry about it',
            'Skills that move you from place to place, like walking, running or pushing a chair',
            'It is in the glossary',
            'Ask the case manager',
          ],
          right: 1,
          why: 'Answer in plain words, with examples from her child’s day. Better still, leave the jargon out of your report in the first place.',
        },
      },
      { say: 'Never promise a service in the hallway before the meeting. The team decides together, in the meeting, with the parents.' },
      { say: 'Afterward, keep your notes factual and file them where your district says. An IEP is a confidential record.' },
      {
        note: {
          prompt: 'In your own words: what would you say first to Ruby’s parents at the meeting, and why?',
          example: 'I would start with something Ruby does well in PE, like her passing, because it shows I know her and see her strengths.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ruby’s PE present levels',
          kind: 'write',
          prompt: 'Write Ruby’s PE present levels. Data: pushes 30 m in 34 s with one stop (fall: 40 s, two stops); passes a trainer ball over a low net 6 of 10 (fall: 2 of 10); tires after 8 minutes. 60 to 140 words.',
          starter: 'Ruby is a sweet girl with poor motor skills.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names Ruby', uses: '\\bRuby\\b' },
            { name: 'Gives at least four numbers', count: '\\b\\d+\\b', min: 4 },
            { name: 'Compares with the fall', uses: '\\b(fall|September|autumn)\\b', flags: 'i' },
            { name: 'States a need', uses: '\\b(need|needs|tires)\\b', flags: 'i' },
            { name: 'No opinions or labels (sweet, lazy, poor, bad, wheelchair-bound)', lacks: '\\b(sweet|lazy|poor|bad|confined|wheelchair-bound)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who she is in PE and one strength.',
            'Give each number with its fall number beside it: “up from 2 of 10 in the fall.”',
            'Close with her main need and how it affects her in general PE.',
          ],
          solution: 'Ruby is a fifth grader who uses a manual wheelchair and takes general PE with her class. She pushes her chair 30 meters in 34 seconds with one stop, down from 40 seconds with two stops in the fall. She passes a trainer ball over a low net in 6 of 10 tries, up from 2 of 10 in the fall. Her main need is stamina: she tires after about 8 minutes of steady play and does best with a short rest. This affects how long she can stay in a full game in general PE.',
          review: 'Look for a strength, numbers compared with the fall baseline, a plainly stated need and its effect in general PE, and no opinions, labels or jargon.',
          after: 'A parent can read that, and a team can plan from it. That is the job.',
        },
      },
      { say: 'Next lesson: you are not alone. The team around a student is large, and the best PE teachers use all of it.' },
    ],
    recap: [
      'Bring data to an IEP meeting: last goal met or not, present levels, and a draft goal.',
      'Present levels: a strength, numbers with the change since the baseline, the need and its effect in PE.',
      'Placement runs from general PE to separate adapted PE; move toward separate only when data show the need.',
      'Parents are equal team members. Use plain words, start with a strength, and promise nothing before the meeting.',
    ],
    words: [
      { term: 'annual review', means: 'the yearly IEP meeting where goals and services are reviewed and rewritten' },
      { term: 'case manager', means: 'the staff member, usually a special education teacher, who coordinates a student’s IEP' },
      { term: 'continuum of placements', means: 'the range of settings, from general classes to separate ones, a school must offer' },
      { term: 'adapted physical education', means: 'PE specially designed for a student with a disability, written into the IEP' },
    ],
    homework: {
      deed: 'Write a present-levels paragraph from your own skill data',
      how: 'Use your three checks from the Lesson 6 homework, or take a new ten-try check of one skill today. Write a plain-language present-levels paragraph about yourself: a strength, numbers with the change, and one need. Read it to a friend or family member and ask them to explain it back. Rewrite any word they did not understand. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pe301-10',
    title: 'Working with the team: aides, therapists, nurse',
    minutes: 14,
    goals: [
      'Name who is on a student’s team and what each one does',
      'Brief an aide with a one-page card',
      'Ask a therapist a specific question and keep a contact log',
    ],
    steps: [
      {
        say: 'New case. Ben, 10, has spina bifida and joins your third-period class on Monday. Many people are already on his team. Meet them.',
        board: {
          title: 'Lesson 10: Working With the Team',
          lines: [
            'Who is on the team',
            'What each one does, and does not',
            'Brief the aide with a one-page card',
            'Ask the therapist, then write it down',
          ],
        },
      },
      {
        say: 'Each person knows a part of Ben. Your job is to know who to ask.',
        board: {
          title: 'The team around Ben',
          lines: [
            'Case manager: runs the IEP',
            'Physical therapist (PT): movement and mobility',
            'Occupational therapist (OT): fine motor, daily tasks',
            'School nurse: health plan and medicines',
            'Paraprofessional: support in class',
          ],
        },
      },
      { say: 'Ben walks with forearm crutches and uses a wheelchair for long distances. His health plan lists a latex allergy, which is common with spina bifida.' },
      {
        check: {
          ask: 'Ben’s plan lists a latex allergy. What do you check before Monday?',
          replies: [
            'Nothing; balls are safe',
            'Your balls, bands and mats for latex, and swap in latex-free ones',
            'That he wears gloves',
            'Only the first aid kit',
          ],
          right: 1,
          why: 'Many balls, bands and gloves contain latex. Check the labels, swap in latex-free gear before he arrives, and tell the nurse what you found.',
        },
      },
      { say: 'The PT knows Ben’s mobility best. Ask how far he walks, when he uses the chair, and anything he must avoid. Then write down the answers.' },
      { say: 'Stay in your lane. You teach PE; the PT plans therapy. Do not change a medical limit or add therapy exercises on your own.' },
      {
        say: 'Ask well. A short, specific email gets an answer. A vague one gets “let’s talk sometime.”',
        board: {
          title: 'A question that gets an answer',
          lines: [
            'WEAK: “Any tips for Ben?”',
            'STRONG: “Can Ben get from his crutches to the floor',
            '   for sitting volleyball, and back, without help?”',
            'One student, one activity, one question',
            'Give a date: “before Monday’s class”',
          ],
        },
      },
      { say: 'Now the aide. Ms. Ortiz will be with Ben in PE. She is skilled, but nobody has told her what PE is for. That is your job.' },
      {
        say: 'Give her one page she can read in two minutes.',
        board: {
          title: 'A one-page aide card',
          lines: [
            'GOALS: his two PE goals, in plain words',
            'DO: set up his gear, support his group',
            'FADE: step back as soon as he can do it',
            'DO NOT: do it for him, or pull him apart',
            'EMERGENCY: nurse’s number, health plan',
          ],
        },
      },
      {
        check: {
          ask: 'In class, Ms. Ortiz catches every ball for Ben and hands it to him. What do you do?',
          replies: [
            'Thank her; it keeps him safe',
            'Quietly ask her to step back and coach his group, so he catches himself',
            'Tell her loudly to stop',
            'Take Ben out of the game',
          ],
          right: 1,
          why: 'She wants to help. Tell her privately what helps more: step back, support the group, fade help. Then thank her when she does.',
        },
      },
      {
        lab: {
          title: 'Briefing the aide',
          at: 0,
          intro: 'Come to the demonstration table. Noor will play Ms. Ortiz. You have five minutes before class to brief her. Use the card.',
          steps: [
            {
              do: 'Start the briefing',
              see: 'Noor, as Ms. Ortiz, says: “I have never done PE before. Should I just keep him safe?”',
            },
            {
              do: 'Give her the main idea',
              ask: 'What is the best first sentence?',
              replies: [
                '“Help him take part with his group, and step back once he can do it.”',
                '“Keep him on the side so he does not fall.”',
                '“Do whatever you think is best.”',
              ],
              right: 0,
              why: 'Safety and taking part go together. Her job is to help him belong, not to protect him from playing.',
            },
            {
              do: 'Hand her the card',
              see: 'She reads it and asks: “What if he says his legs are tired?” The card says he may switch to his wheelchair at any time.',
            },
            {
              do: 'Answer an emergency question',
              ask: 'She asks what to do if Ben gets hives after touching a ball. You say:',
              replies: [
                'Follow his health plan: call the nurse right away and remove the ball',
                'Wait to see if it passes',
                'Wash it off and carry on',
              ],
              right: 0,
              why: 'Hives can be the start of an allergic reaction. The plan and the nurse decide what happens next, and fast.',
            },
            {
              do: 'Close the loop',
              see: 'You agree to a two-minute check-in after class on Friday. Ms. Ortiz writes it on her card.',
            },
          ],
          record: 'In your own words: what is the one thing the aide must know above all?',
          after: 'Two minutes before class and two after. That is how a group of adults becomes a team.',
        },
      },
      { say: 'Keep a contact log: the date, who, and what was agreed. If a question comes up later, your notes show what the team decided.' },
      { say: 'And remember the student. Ben is ten. Ask him what he likes in PE and how he wants help. He is the expert on his own body.' },
      { say: 'Talk about Ben’s needs only with his team, and never in front of other students.' },
      {
        explain: {
          ask: 'In your own words: why should the aide support the group and fade help instead of staying at Ben’s side?',
          look: ['independence', 'peers', 'fade', 'group'],
          model: 'If the aide is always at his side, peers stay away and Ben never learns to do it himself. Supporting the group keeps him with his peers, and fading help builds his independence.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'An email to the physical therapist',
          kind: 'write',
          prompt: 'Write a short email to Ben’s physical therapist. Ask one specific question about sitting volleyball, say when you need the answer, and thank her. 40 to 110 words.',
          starter: 'Hey, any tips for Ben?',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Names Ben', uses: '\\bBen\\b' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names sitting volleyball', uses: '\\bsitting volleyball\\b', flags: 'i' },
            { name: 'Says when you need it (before Monday…)', uses: '\\b(by|before) (Monday|Tuesday|Wednesday|Thursday|Friday)\\b', flags: 'i' },
            { name: 'Thanks her', uses: '\\b(thank|thanks)\\b', flags: 'i' },
          ],
          hints: [
            'Say who you are and when Ben starts in your class.',
            'Ask one yes-or-no or how question about moving to the floor and back.',
            'Give a day you need it by, and thank her.',
          ],
          solution: 'Hi Ms. Patel,\n\nBen starts in my third-period PE class on Monday, and we are playing sitting volleyball that week. Can Ben move from his crutches to the floor and back up on his own, or does he need help or a chair beside him? I would like to know before Monday so I can plan his group. Thank you for your help.\n\nBest,\nSam Reyes',
          review: 'The email should be short and polite, name the student and the activity, ask one specific question, give a deadline, and thank the therapist.',
          after: 'One clear question, one clear date. You will get an answer by Friday.',
        },
      },
      { say: 'Next lesson: the tests the job really uses, from motor tests to a fitness test built for students with disabilities.' },
    ],
    recap: [
      'A student’s team includes the case manager, PT, OT, nurse and aide; know what each one does.',
      'Check the health plan before day one: latex-free gear, limits, and who to call.',
      'Brief the aide with a one-page card: goals, do, fade, do not, emergency.',
      'Ask specific questions by a date, keep a contact log, and ask the student too.',
    ],
    words: [
      { term: 'physical therapist', means: 'a licensed professional who helps with movement, strength and mobility' },
      { term: 'occupational therapist', means: 'a licensed professional who helps with fine motor skills and daily tasks' },
      { term: 'spina bifida', means: 'a birth condition in which the spine does not close fully, often affecting walking' },
      { term: 'latex-free', means: 'made without natural rubber latex, for people with a latex allergy' },
      { term: 'contact log', means: 'a dated record of who you spoke with and what was agreed' },
    ],
    homework: {
      deed: 'Write a one-page aide card for a game you know, and test it on a reader',
      how: 'Pick a game, or your Lesson 7 lesson, and a fictional student. Write one page under five headings: goals, do, fade, do not, emergency. Use plain words. Give it to a friend or family member for two minutes, then ask them what they would do in class. Fix anything they got wrong or found unclear. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pe301-11',
    title: 'Motor and fitness tests the job uses',
    minutes: 14,
    goals: [
      'Tell a norm-referenced test from a criterion-referenced one',
      'Score a locomotor skill by its criteria, as the TGMD-3 does',
      'Describe the Brockport fitness test and the ethics of testing',
    ],
    steps: [
      {
        say: 'New case. A second-grade teacher writes: “Liam can’t keep up in PE. Should he get adapted PE?” You find out with real tools.',
        board: {
          title: 'Lesson 11: Tests the Job Uses',
          lines: [
            'A referral is a question, not an answer',
            'Norm- and criterion-referenced tests',
            'Two tools: TGMD-3 and Brockport',
            'Watch him in the real gym, too',
          ],
        },
      },
      { say: 'A referral starts the process. Under IDEA, parents must give written consent before the school evaluates a child. Then the team gathers data.' },
      {
        say: 'Tests come in two kinds, and you must know which one you are holding.',
        board: {
          title: 'Two kinds of tests',
          lines: [
            'NORM-REFERENCED: compared with kids his age',
            '   result: a percentile or standard score',
            'CRITERION-REFERENCED: compared with a set standard',
            '   result: met or not met',
            'Many evaluations use both',
          ],
        },
      },
      { say: 'The Test of Gross Motor Development, third edition, or TGMD-3, is widely used for ages 3 to 10. It scores locomotor skills and ball skills.' },
      { say: 'The tester watches each skill twice and marks each criterion seen, 1, or not seen, 0. It scores how the skill is done, not how far or fast.' },
      {
        check: {
          ask: 'Liam scores at the 5th percentile on a norm-referenced motor test. What does that mean?',
          replies: [
            'He got 5 percent of the items right',
            'He scored as well as or better than about 5 percent of children his age',
            'He is in the top 5 percent',
            'He passed 5 skills',
          ],
          right: 1,
          why: 'A percentile compares him with others his age. At the 5th, about 95 percent scored higher. It is not a percent correct.',
        },
      },
      { say: 'Rules for who qualifies for adapted PE come from your state or district. Some use a cutoff on a standardized test plus observation. Check your state.' },
      {
        say: 'Here are criteria like the ones used to score a hop.',
        board: {
          title: 'Scoring a hop (sample criteria)',
          lines: [
            '1. The free leg swings forward to help',
            '2. The free foot stays behind the hopping foot',
            '3. Arms bend and swing forward',
            '4. Hops 4 times in a row on one foot',
            'Two trials; mark 1 or 0 for each criterion',
          ],
        },
      },
      {
        lab: {
          title: 'Scoring Liam’s hop',
          at: 1,
          intro: 'Out to the gym floor. Noor plays Liam and hops twice. Watch each criterion and score it, 1 or 0.',
          steps: [
            {
              do: 'Watch trial one',
              see: 'Noor hops 4 times on her right foot. Her free leg swings forward and stays behind. Her arms hang still at her sides.',
            },
            {
              do: 'Score trial one',
              ask: 'How many of the 4 criteria did you see?',
              replies: ['3', '4', '2'],
              right: 0,
              why: 'Leg swing, foot behind and 4 hops are there; the arm swing is missing. That is 3 of 4.',
            },
            {
              do: 'Watch trial two',
              see: 'This time she hops only 3 times before her other foot touches down. Her free foot crosses in front. Her leg still swings, and her arms still hang.',
            },
            {
              do: 'Score trial two',
              ask: 'How many criteria this time?',
              replies: ['1', '2', '3'],
              right: 0,
              why: 'Only the leg swing is seen. The foot crossed, the arms did not swing, and she stopped at 3 hops.',
            },
            {
              do: 'Note what to teach',
              see: 'Both trials miss the arm swing. You write: “Cue: swing your arms up as you hop.” The score shows what to teach next.',
            },
          ],
          record: 'In your own words: how is scoring the way a skill is done different from timing it?',
          after: 'That is a process score. It tells you not only that he struggles, but where.',
        },
      },
      {
        solve: {
          title: 'Liam’s hop score',
          prompt: 'Liam’s hop is scored on 4 criteria in each of 2 trials, 1 point for each criterion seen. He earned 3 points in trial one and 1 in trial two. What percent of the possible points did he earn?',
          answer: 50,
          unit: 'percent',
          hints: [
            'Possible points: 4 criteria × 2 trials.',
            '8 possible; he earned 3 + 1 = 4.',
            '4 ÷ 8, as a percent.',
          ],
          solution: '4 criteria × 2 trials = 8 possible points. He earned 3 + 1 = 4. 4 ÷ 8 = 0.5, or 50 percent. The skill is half formed, and the missing arm swing is a clear thing to teach.',
          after: 'A raw score is only the start. The manual turns it into a standard score and a percentile.',
        },
      },
      { say: 'For fitness, the Brockport Physical Fitness Test was built for youth with disabilities, ages 10 to 17. It is criterion-referenced.' },
      {
        say: 'Here is Brockport in brief.',
        board: {
          title: 'The Brockport test, in brief',
          lines: [
            'Ages 10–17, built for youth with disabilities',
            'Test items chosen to fit each student',
            'Aerobic, body composition, muscles, flexibility',
            'Healthy-fitness standards, not rankings',
          ],
        },
      },
      { say: 'Tests are not the whole picture. Watch him in his real class, too. How does he do in the games his classmates actually play?' },
      {
        check: {
          ask: 'Which is an ethical rule for giving a standardized motor test?',
          replies: [
            'Coach him during the test so he scores higher',
            'Follow the manual’s directions, and be trained before you give it',
            'Use whichever directions are easiest',
            'Test him in front of the class',
          ],
          right: 1,
          why: 'A norm-referenced score only means something if the test is given exactly as the manual says. Get trained, follow it, and test in private.',
        },
      },
      { say: 'Write results in plain words for the team: what you did, what you saw, and what it means in PE. A score with no meaning helps no one.' },
      {
        note: {
          prompt: 'In your own words: when would you use a norm-referenced test, and when a criterion-referenced one?',
          example: 'A norm-referenced test to see how a child compares with others his age, as for eligibility. A criterion-referenced one to see if he meets a goal or a health standard.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: telling families how it is going, and the ethics of doing the job right.' },
    ],
    recap: [
      'A referral starts an evaluation, and parents must give written consent first.',
      'Norm-referenced tests compare with peers (a percentile); criterion-referenced tests compare with a standard.',
      'The TGMD-3 scores how locomotor and ball skills are done, criterion by criterion, for ages 3 to 10.',
      'The Brockport test is a criterion-referenced fitness test for youth with disabilities, ages 10 to 17.',
    ],
    words: [
      { term: 'referral', means: 'a request that a student be evaluated for special services' },
      { term: 'norm-referenced test', means: 'a test that compares a score with others of the same age' },
      { term: 'criterion-referenced test', means: 'a test that compares a score with a set standard' },
      { term: 'percentile', means: 'the percent of same-age children who scored at or below a score' },
      { term: 'TGMD-3', means: 'the Test of Gross Motor Development, third edition, for ages 3 to 10' },
      { term: 'Brockport Physical Fitness Test', means: 'a criterion-referenced fitness test for youth with disabilities, ages 10 to 17' },
    ],
    homework: {
      deed: 'Score your own hop or skip from a video with a criteria checklist',
      how: 'Film yourself doing two trials of a hop or a skip, or film a willing adult friend who agrees. Use the four hop criteria from the board, or look up a skip checklist. Mark 1 or 0 for each criterion in each trial, total the score, and write one cue you would teach from it. Keep the sheet, and delete the video if your friend asks. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pe301-12',
    title: 'Reporting progress and doing the job right',
    minutes: 13,
    goals: [
      'Write a four-part IEP progress note from your data',
      'Write a parent email that is warm, factual and private',
      'Follow the ethics of the job: privacy, dignity, reporting',
    ],
    steps: [
      {
        say: 'Last case of this unit. It is the end of the quarter. Jada’s mother asks how PE is going. You report progress, and you write back.',
        board: {
          title: 'Lesson 12: Report It, and Do It Right',
          lines: [
            'IEP progress reports',
            'An email a parent can use',
            'Grades for a student with an IEP',
            'The ethics of the job',
          ],
        },
      },
      { say: 'The IEP must say when parents get reports on progress toward each goal. Many schools send them with report cards, each quarter.' },
      {
        say: 'A progress note has four parts. Keep it that short.',
        board: {
          title: 'A progress note, four parts',
          lines: [
            'GOAL: the goal, in short',
            'DATA: the latest numbers, with dates',
            'STATUS: on track, not yet, or met',
            'NEXT: what you will do now',
          ],
        },
      },
      { say: 'Worked example: “Dribble 15 in a row, 3 of 4 tries. October: 6 in a row. December: 11. On track. Next: dribbling while walking.”' },
      {
        check: {
          ask: 'Which status line is honest and useful?',
          replies: [
            'Jada is doing great!',
            'Not yet on track: 8 in a row, aim line says 11. Adding short daily practice.',
            'Jada needs to try harder',
            'See me',
          ],
          right: 1,
          why: 'It gives the data, compares it with the aim line, and says what changes. Parents and the team can act on it.',
        },
      },
      { say: 'Now the email. Short, warm and factual. Start with a strength, give the data in plain words, say what is next, and invite a reply.' },
      {
        say: 'And a few rules that keep you and the family safe.',
        board: {
          title: 'Email rules',
          lines: [
            'Use the school email system, not a personal one',
            'Write only about her child; no other names',
            'Facts and numbers, not labels',
            'Nothing you would mind being read aloud',
            'Big concerns: offer a call or a meeting',
          ],
        },
      },
      {
        check: {
          ask: 'A parent emails asking why another student gets a different ball. What do you say?',
          replies: [
            'Explain that student’s disability',
            'Say every student gets what they need, and that you cannot discuss other students',
            'Forward the other student’s IEP',
            'Ignore the email',
          ],
          right: 1,
          why: 'Other students’ records are private under FERPA. You can explain your approach in general, but never another child’s plan.',
        },
      },
      { say: 'Grades. A student with an IEP is usually graded on her own goals and adapted standards, as her IEP and your district’s policy say. Check yours.' },
      {
        say: 'Ethics next. These rules protect students, and they protect you.',
        board: {
          title: 'The ethics of the job',
          lines: [
            'Private: records, plans and health',
            'Dignity: private help with changing or toileting',
            'Photos and video only with permission',
            'Suspected abuse: you are a mandated reporter',
            'An injury: first aid, then an incident report',
          ],
        },
      },
      { say: 'In every U.S. state, teachers must report suspected child abuse or neglect. Follow your state law and school steps, and never investigate it yourself.' },
      { say: 'If a student is hurt in class, give first aid, call the nurse, tell the parent as your school says, and file an incident report that day.' },
      { say: 'To grow in the job, there is the Certified Adapted Physical Educator, or CAPE, exam, built on national standards. Some states have their own license.' },
      {
        note: {
          prompt: 'In your own words: why should a parent hear about a problem from you before it shows up on a report card?',
          example: 'Because a surprise breaks trust. If I tell them early, with data and a plan, we can work on it together.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Email Jada’s mother',
          kind: 'write',
          prompt: 'Email Jada’s mother. Goal: dribble 15 in a row, 3 of 4 tries, by May. October: 6 in a row. December: 11. Start with a strength, give the data, say what is next, invite a reply. 60 to 140 words.',
          starter: 'Jada is behind and needs to try harder.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names Jada', uses: '\\bJada\\b' },
            { name: 'Gives at least three numbers', count: '\\b\\d+\\b', min: 3 },
            { name: 'Says what comes next', uses: '\\b(next|I will|we will)\\b', flags: 'i' },
            { name: 'Invites a reply', uses: '\\b(questions|call|reply|let me know|write back)\\b', flags: 'i' },
            { name: 'No labels or blame (try harder, lazy, behind)', lacks: '\\b(try harder|lazy|behind)\\b', flags: 'i' },
          ],
          hints: [
            'Open with one thing Jada does well in PE.',
            'Give October’s and December’s numbers, and say she is on track for May.',
            'Say the next step, then invite a reply or a call.',
          ],
          solution: 'Dear Ms. Brooks,\n\nJada has been a great help in PE this quarter, and she loves her job as our ball collector. Her goal is to dribble 15 times in a row by May. In October she dribbled 6 in a row, and this week she did 11, so she is on track. Next, I will have her dribble while walking slowly, which is the step after standing. If you have any questions, please reply or let me know a good time to call.\n\nThank you,\nSam Reyes',
          review: 'The email should open with a strength, give the goal and the data in plain words, say she is on track, name the next step, and invite a reply. No labels, blame or jargon.',
          after: 'Warm, factual, useful. A parent who gets that email trusts you.',
        },
      },
      { say: 'That is unit 3: the meeting, the team, the tests and the report. Next unit is your own project, start to finish.' },
    ],
    recap: [
      'Parents get IEP progress reports when the IEP says, often with each report card.',
      'A progress note: goal, data with dates, status, and what you will do next.',
      'Parent emails go through school email, are warm and factual, and name no other student.',
      'Keep records private, protect dignity, get permission for photos, report suspected abuse and file incident reports.',
    ],
    words: [
      { term: 'progress report', means: 'a regular report to parents on progress toward each IEP goal' },
      { term: 'FERPA', means: 'the Family Educational Rights and Privacy Act, the U.S. law that protects student records' },
      { term: 'mandated reporter', means: 'a person required by law to report suspected child abuse or neglect' },
      { term: 'incident report', means: 'a written, factual record of an injury or event, filed with the school' },
      { term: 'CAPE', means: 'Certified Adapted Physical Educator, a national certification for adapted PE teachers' },
    ],
    homework: {
      deed: 'Write a four-part progress note and a parent email from your own data',
      how: 'Use your own skill data from Lessons 6 and 9, or do a new ten-try check today. Write a four-part progress note: goal, data with dates, status, next. Then write a 100-word email to an imaginary parent that starts with a strength and invites a reply. Read both aloud and cut every word of jargon. Save both. About 25 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pe301-13',
    title: 'Plan your inclusive game kit',
    minutes: 13,
    goals: [
      'Choose a game, a safe place and willing players for your project',
      'Set a project goal you can count, measured by scanning',
      'Plan the kit, the access check and the safety rules',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you build and lead an inclusive game kit, for real. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan Your Project',
          lines: [
            'The project in one picture',
            'A game, a place and players',
            'A goal you can count',
            'The kit and the safety plan',
          ],
        },
      },
      {
        say: 'Here is the whole project. Keep this picture and bring it back each lesson.',
        board: {
          title: 'The project: an inclusive game kit',
          lines: [
            'ONE game, with choices for every player',
            'Game card, STEP choice card, picture schedule',
            'An access and safety check of the place',
            'Lead it, measure it, improve it, lead it again',
          ],
        },
      },
      { say: 'Pick a game you know well enough to teach: sitting volleyball, a boccia-style target game, a tag game or a relay. Simple beats fancy.' },
      { say: 'Pick players who want to play: three to eight friends or family. Anyone under eighteen needs a parent’s okay and an adult present.' },
      { say: 'If a friend with a disability wants to play, ask what works for them and treat them as a player. Nobody is ever a test case.' },
      {
        check: {
          ask: 'Which project plan is safe and doable?',
          replies: [
            'A tag game with five willing cousins in a fenced yard, a parent there',
            'A game with children you meet at the park',
            'A tournament for a whole school next week',
            'A climbing session with no trained belayer',
          ],
          right: 0,
          why: 'Willing players you know, an adult present and a safe, simple setting. The others put strangers, scale or safety at risk.',
        },
      },
      {
        say: 'Now the goal. A project needs a target you can count, just like an IEP goal. Use ABCD from Lesson 5.',
        board: {
          title: 'Project goals you can count',
          lines: [
            'ACTIVE: players active in 80% of scans',
            'WAITING: nobody waits more than a minute',
            'FUN: an average rating of 4 out of 5 or more',
            'Measured the same way both times you lead',
          ],
        },
      },
      { say: 'Measure “active” by scanning. Every two minutes, count how many players are moving and how many are waiting. Write both numbers.' },
      {
        solve: {
          title: 'Percent active',
          prompt: 'In a 20-minute game you scan every 2 minutes, 10 scans in all, with 6 players. Across the 10 scans you count 48 players active. What percent of player-scans were active?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Total player-scans: 6 players × 10 scans.',
            '6 × 10 = 60.',
            '48 ÷ 60, as a percent.',
          ],
          solution: '6 players × 10 scans = 60 player-scans. 48 ÷ 60 = 0.8, or 80 percent. That just meets a goal of 80 percent active.',
          after: 'That is the number you will chase. Simple to count, hard to fake.',
        },
      },
      {
        say: 'Here is what goes in the kit. You build it next lesson.',
        board: {
          title: 'What goes in the kit',
          lines: [
            'Game card: goal, rules and setup, in big print',
            'STEP choice card: easy, standard, hard, for all',
            'Picture schedule: warm-up, game, cool-down',
            'Safety plan: space, first aid, phone, stop rule',
            'Scan sheet and a 1-to-5 feedback card',
          ],
        },
      },
      {
        lab: {
          title: 'Plan check with Noor',
          at: 0,
          intro: 'Come to the demonstration table. Noor drafted her kit plan last night. Check it before she runs it, the way you will check yours.',
          steps: [
            {
              do: 'Read her game card',
              see: 'Game: “Bell-ball boccia.” Roll your ball closest to the jack. Players take turns. Big print, with a drawing of the setup.',
            },
            {
              do: 'Read her STEP choices',
              ask: 'Her choices: roll from 3, 5 or 8 meters, or use a ramp. Who chooses?',
              replies: [
                'Each player picks, and can change any time',
                'Noor assigns them by ability',
                'Only a player who uses a wheelchair gets the ramp',
              ],
              right: 0,
              why: 'Choices offered to all, picked by the player. A ramp is an option for anyone, so nobody is singled out.',
            },
            {
              do: 'Read her safety plan',
              see: 'Place: her building’s community room. First aid kit: yes. Phone: yes. Adult present: “maybe.” Stop rule: missing.',
            },
            {
              do: 'Fix the safety plan',
              ask: 'What must she add?',
              replies: [
                'A confirmed adult for the two younger players, and a stop rule anyone can use',
                'Nothing; boccia is gentle',
                'Helmets for everyone',
              ],
              right: 0,
              why: 'Minors need a confirmed adult present, and every player needs to know they can stop at any time.',
            },
            {
              do: 'Read her goal',
              see: 'It says “Everyone has fun.” You suggest: “Active in 80% of scans; average fun rating 4 of 5.” Noor rewrites it.',
            },
          ],
          record: 'In your own words: what was missing from Noor’s plan, and could yours have the same gap?',
          after: 'A plan another person can check is a plan that works. Trade plans with someone before you run yours.',
        },
      },
      { say: 'Plan an access check too. Walk the place before game day: the path in, the surface, a restroom, shade and water, and any steps.' },
      { say: 'Use the ADA number from Lesson 2: a path at least 36 inches wide. Note anything a player who uses a wheelchair could not cross.' },
      {
        check: {
          ask: 'On your access walk, the only way into the yard is a gate path 30 inches wide, with one step. What do you note?',
          replies: [
            'Nothing; most people can manage',
            'It is narrower than 36 inches and has a step, so find another way in or another place',
            'Tell any player who uses a wheelchair to stay home',
            'Only the width matters, not the step',
          ],
          right: 1,
          why: 'Both the width and the step could keep a player out. Find a wider, level way in, or choose a place everyone can reach.',
        },
      },
      { say: 'Put two dates on your calendar now: game day one, and game day two about a week later. Next lesson you build the kit and lead game one.' },
      {
        explain: {
          ask: 'In your own words: how is your project goal like an IEP goal?',
          look: ['count', 'number', 'same way', 'baseline'],
          model: 'Both name something I can count, with a number and a time, and both are measured the same way each time, so I can tell whether things got better.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan: the game, the place, the players (and the adult present if any are minors), one goal with a number, and your safety rule. 70 to 160 words.',
          starter: 'I will play a fun game with some people.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Names the game', uses: '\\bgame\\b', flags: 'i' },
            { name: 'Names the players', uses: '\\b(players?|friends|cousins|family)\\b', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Has a goal you can count (percent or a rating)', uses: '(percent|%|out of 5)', flags: 'i' },
            { name: 'Has a safety rule', uses: '\\b(stop|first aid|adult|parent)\\b', flags: 'i' },
          ],
          hints: [
            'Write a line each: Game, Place, Players, Goal, Safety.',
            'Give the goal as a number: “active in 80 percent of scans.”',
            'Name the adult who will be there for any player under eighteen.',
          ],
          solution: 'Game: sitting volleyball with a beach ball over a rope tied 1 meter high. Place: my family’s fenced backyard, which is flat grass. Players: 6 willing friends and cousins; two cousins are 12, so my aunt will be there the whole time. Choices for all: a beach ball or a trainer ball, and a rope at two heights. Goal: players active in 80 percent of my scans, and an average fun rating of 4 out of 5. Safety: I will walk the yard first, keep a first aid kit and a phone by the door, and anyone may stop at any time.',
          review: 'The plan should name a simple game, a safe place, willing players with an adult present for minors, a countable goal, choices for all players, and a stop rule.',
          after: 'That is a plan someone else could check, and a project you can finish.',
        },
      },
      { say: 'Keep the plan on one page. You will add to it in every lesson of this unit.' },
    ],
    recap: [
      'The project: one game kit with choices for all, led twice, measured and improved.',
      'Choose willing players you know, with a parent’s okay and an adult present for minors.',
      'Set a goal you can count: active percent by scanning every two minutes, and a 1-to-5 rating.',
      'Walk the place first for access and safety: path width, surface, restroom, shade, water, first aid.',
    ],
    words: [
      { term: 'game kit', means: 'everything needed to run one game: card, choices, schedule, safety plan, data sheets' },
      { term: 'scan', means: 'a quick count, at set times, of how many players are active and how many are waiting' },
      { term: 'player-scan', means: 'one player counted in one scan; the unit for percent active' },
      { term: 'access check', means: 'a walk through a place to find what could keep someone from getting in or taking part' },
    ],
    homework: {
      deed: 'Write your one-page project plan and book two game days',
      how: 'Choose your game, place and three to eight willing players. Ask a parent of any minor, and confirm an adult will be there. Write the plan: game, place, players, goal with numbers, kit list, safety rule. Walk the place and note the path, surface, restroom, shade and water. Put two dates on your calendar and message your players. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pe301-14',
    title: 'Build the kit and lead game one',
    minutes: 13,
    goals: [
      'Build the kit: game card, choice card, picture schedule, scan sheet',
      'Lead game one safely with choices offered to everyone',
      'Scan, collect feedback and write a game log the same day',
    ],
    steps: [
      {
        say: 'Today you build the kit and lead game one. You know every skill you need; now you put them together in the real world.',
        board: {
          title: 'Lesson 14: Build It and Lead It',
          lines: [
            'Build the kit in one evening',
            'Run the access check',
            'Lead the game with a plan',
            'Scan, rate and write it down',
          ],
        },
      },
      {
        say: 'First, build the kit. Each piece fits on one page.',
        board: {
          title: 'Build the kit',
          lines: [
            'Game card: one page, big print, a drawing',
            'Picture schedule: three to five pictures, in order',
            'STEP choice card: three choices for everyone',
            'Scan sheet: times down, active and waiting across',
            'Feedback card: 1 to 5, and “what would you change?”',
          ],
        },
      },
      { say: 'Pictures can be simple drawings or free icons. The test: could a player who does not read yet follow your schedule?' },
      { say: 'Print the kit or write it on paper you can hold. A phone screen is hard to read in sunlight or a busy gym.' },
      {
        check: {
          ask: 'Which picture schedule fits a 25-minute game?',
          replies: [
            'Warm-up, rules, game, water, cool-down: in order, one picture each',
            'A page of written rules only',
            'No schedule; surprises are fun',
            'Twelve pictures, one for every small step',
          ],
          right: 0,
          why: 'A few steps in order, one picture each, lets everyone see what comes next. Too many pictures, or none, both lose people.',
        },
      },
      { say: 'On game day, arrive early. Walk the space, set up, put the first aid kit and phone in place, and do the access check while it is quiet.' },
      {
        say: 'Then lead it in this order.',
        board: {
          title: 'Lead it: the flow',
          lines: [
            'Welcome, stop signal, the stop-any-time rule',
            'Show the schedule; demonstrate with a player',
            'Offer the STEP choices to everyone',
            'Play; scan every 2 minutes',
            'Cool-down, then the feedback cards',
          ],
        },
      },
      { say: 'Scanning while you lead is hard. Set a phone timer to buzz every two minutes: glance, count, write two numbers, back to the game.' },
      {
        lab: {
          title: 'A dress rehearsal on the gym floor',
          at: 1,
          intro: 'Out to the gym floor. Noor and four volunteers will play your game. You lead and you scan. Let’s see what happens.',
          steps: [
            {
              do: 'Give the welcome',
              see: 'You show the stop signal, a raised hand, and say anyone may stop at any time. Everyone tries the signal once. It works.',
            },
            {
              do: 'Offer the choices',
              see: 'You hold up the STEP card. Two players pick the beach ball, two the trainer ball, and Noor picks the lower rope.',
            },
            {
              do: 'Scan at minute 4',
              ask: 'Four players are moving and one is waiting to serve. What do you write?',
              replies: ['Active 4, waiting 1', 'Active 5', 'Everyone was fine'],
              right: 0,
              why: 'Write both numbers exactly as you saw them. Rounding up hides the waiting you need to fix.',
            },
            {
              do: 'Spot a hazard',
              see: 'At minute 10 a player chasing a loose ball runs close to the wall. You give the stop signal and move the rope a meter from the wall.',
            },
            {
              do: 'Decide on the fly',
              ask: 'One player says the ball is too fast. What do you do?',
              replies: ['Offer the beach ball, a choice open to everyone', 'Tell her to try harder', 'Ask her to sit out'],
              right: 0,
              why: 'The choice is already in the kit. Offer it calmly to her, and to anyone else who wants it.',
            },
          ],
          record: 'In your own words: what did you change during the game, and why?',
          after: 'Leading means watching, counting and fixing at once. It gets easier every time.',
        },
      },
      { say: 'Write down every change you make during the game, with the minute. That is data too, and you will need it next lesson.' },
      { say: 'Photos and video only with permission from each player, and from a parent for any minor. Photos of the kit itself are always safe.' },
      {
        check: {
          ask: 'Your cousin, 13, is in a great photo of the game. What must you have before you post it?',
          replies: ['Her parent’s permission and her own', 'Nothing; it is family', 'Only her permission', 'A filter on her face'],
          right: 0,
          why: 'A minor’s photo needs a parent’s okay and her own agreement. Without both, keep it private, or show the kit instead.',
        },
      },
      { say: 'After the game, hand out the feedback cards while it is fresh. Then thank everyone, and tell them the date of game two.' },
      {
        say: 'That same evening, write the log while you still remember.',
        board: {
          title: 'The game log',
          lines: [
            'Date, place and number of players',
            'The choices each player picked',
            'Scan totals: active and waiting',
            'Changes you made, with the minute',
            'Near misses, and what you did',
          ],
        },
      },
      {
        solve: {
          title: 'Game one, in numbers',
          prompt: 'Game one lasted 24 minutes. You scanned every 2 minutes, 12 scans, with 5 players. You counted 42 players active in total. What percent of player-scans were active?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Total player-scans: 5 players × 12 scans.',
            '5 × 12 = 60.',
            '42 ÷ 60, as a percent.',
          ],
          solution: '5 players × 12 scans = 60 player-scans. 42 ÷ 60 = 0.7, or 70 percent. That is below a goal of 80 percent, so next lesson you find out where the waiting came from.',
          after: 'Seventy is not a failure. It is a starting point, and now you know it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is one thing you will do the same way at every game you lead, whatever the game?',
          example: 'I will teach the stop signal and the stop-any-time rule first, before anyone plays.',
        },
      },
      { pause: PAUSE },
      { say: 'Lead game one this week. Bring your log, your scan sheet and the feedback cards to the next lesson.' },
    ],
    recap: [
      'The kit: game card, picture schedule, STEP choice card, scan sheet and feedback cards.',
      'Arrive early: walk the space, place the first aid kit and phone, and check access.',
      'Lead in order: welcome and stop rule, schedule, choices for all, play and scan, cool-down and cards.',
      'Write the log that evening, and post photos only with permission, a parent’s too for minors.',
    ],
    words: [
      { term: 'picture schedule', means: 'a row of pictures showing what happens in order' },
      { term: 'scan sheet', means: 'a sheet for recording active and waiting players at each scan' },
      { term: 'game log', means: 'a same-day record of a session: players, choices, data, changes and near misses' },
      { term: 'near miss', means: 'an event that could have caused an injury but did not' },
    ],
    homework: {
      deed: 'Build your game kit and lead game one, with a scan sheet and a log',
      how: 'Make the kit on paper or in a document: game card, picture schedule, STEP choice card, scan sheet and feedback cards (about 15 minutes). Lead game one with your players for about 20 minutes, scanning every 2 minutes. Collect the feedback cards, and write the game log that evening (about 10 minutes). If anyone is hurt, give first aid and tell the adult or parent right away.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pe301-15',
    title: 'Check and improve: one change, game two',
    minutes: 13,
    goals: [
      'Score game one honestly against your goal',
      'Find the biggest problem and its likely cause in your data',
      'Make one change, lead game two, and compare the numbers',
    ],
    steps: [
      {
        say: 'Today you look hard at game one, find the biggest problem, fix it, and lead game two. This is the step most people skip.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Read the numbers',
            'Read the feedback',
            'Find the one biggest problem',
            'Change one thing, then measure again',
          ],
        },
      },
      { say: 'Start with your goal. Did you meet it? Write yes or no first, before any explaining. Honest numbers make a project worth showing.' },
      { say: 'If you met it, look for what could still be better. If you missed it, good: now you have something real to fix.' },
      {
        say: 'Waiting is the usual problem. Here is where it hides.',
        board: {
          title: 'Where waiting hides',
          lines: [
            'Long turns: one server, five waiting',
            'Too few balls',
            'Rules explained too long before play',
            'Chasing loose balls',
            'Changes of activity with no warning',
          ],
        },
      },
      { say: 'Look at your scan sheet minute by minute. Waiting usually clusters in one place: the start, a rotation, or every serve.' },
      {
        check: {
          ask: 'Scans at minutes 2 and 4 show 2 of 5 active; after that, 4 or 5 of 5. What is the likely problem?',
          replies: [
            'The game is too hard',
            'The start: the rules took too long before play began',
            'The players did not like it',
            'The scans were wrong',
          ],
          right: 1,
          why: 'The waiting is all at the start. Shorten the rules: demonstrate in one minute, start play, and teach the rest while they play.',
        },
      },
      {
        say: 'Then read the feedback cards, the same way every time.',
        board: {
          title: 'Reading feedback cards',
          lines: [
            'Count the ratings, and find the average',
            'Sort the comments: liked, hard, would change',
            'Look for the same comment twice',
            'One person’s comment still counts',
          ],
        },
      },
      {
        solve: {
          title: 'The average rating',
          prompt: 'Five players rated game one: 5, 4, 3, 4 and 2. What is the average rating? Your goal was 4 out of 5.',
          answer: 3.6,
          hints: [
            'Add the five ratings.',
            '5 + 4 + 3 + 4 + 2 = 18.',
            'Divide 18 by 5.',
          ],
          solution: '5 + 4 + 3 + 4 + 2 = 18. 18 ÷ 5 = 3.6. That is below the goal of 4, so read the comments on the cards rated 2 and 3: they tell you what to change.',
          after: 'The low ratings are the most useful cards in the pile.',
        },
      },
      {
        say: 'Change one thing at a time. If you change five things and game two is better, you will not know which change helped.',
        board: {
          title: 'Improve: one change at a time',
          lines: [
            'PROBLEM: what the data show',
            'CAUSE: your best guess at why',
            'CHANGE: one thing you will do differently',
            'CHECK: the same scans and ratings in game two',
          ],
        },
      },
      {
        lab: {
          title: 'Find and fix with Noor',
          at: 1,
          intro: 'Out to the gym floor. Noor ran her boccia game. Her scans and cards are on the clipboard. Find the problem and pick one change.',
          steps: [
            {
              do: 'Read her scans',
              see: 'Six players. Most scans show 2 active and 4 waiting. Each player rolls one ball, then waits for five others to roll.',
            },
            {
              do: 'Read her cards',
              see: 'Ratings: 3, 3, 4, 2, 3, 4. Comments: “too much waiting,” “fun when it was my turn,” “liked the ramp.”',
            },
            {
              do: 'Name the cause',
              ask: 'What is causing the waiting?',
              replies: ['One game for six players, one at a time', 'The ramp', 'The jack is too small'],
              right: 0,
              why: 'With six players in one game, most are always waiting. The cause is the format, not the players.',
            },
            {
              do: 'Pick one change',
              ask: 'Which single change fits best?',
              replies: ['Two games of three, each with its own jack', 'Louder music', 'A shorter game'],
              right: 0,
              why: 'Two courts cut the waiting and keep the same game. One change, easy to measure in game two.',
            },
            {
              do: 'Check it in game two',
              see: 'Noor runs two courts. Her scans now show 4 or 5 of 6 active, and the average rating rises to 4.2. The change worked.',
            },
          ],
          record: 'In your own words: what one change will you make for game two, and how will you know it worked?',
          after: 'Problem, cause, change, check. That loop is how every good teacher and coach gets better.',
        },
      },
      { say: 'Get one outside view, too. Show your kit to a PE teacher, coach or recreation leader you know and ask one question: what would you change?' },
      { say: 'If a player with a disability took part, ask them directly what worked and what did not. Their view counts most: nothing about us without us.' },
      {
        check: {
          ask: 'Game two’s active time went from 70% to 85% after you split into two courts. What do you write?',
          replies: [
            'Game two was better because I am a better leader now',
            'Splitting into two courts raised active time from 70% to 85%',
            'Everything is perfect now',
            'Nothing; the numbers do not matter',
          ],
          right: 1,
          why: 'Name the change and the numbers before and after. That is a result anyone can check, and a sentence for your portfolio.',
        },
      },
      { say: 'Not every change works. If game two is worse, that is still a result. Write what you tried, what happened, and what you would try next.' },
      { say: 'Keep every version of your kit. Before and after is the story you will tell in the last lesson.' },
      {
        explain: {
          ask: 'In your own words: why change only one thing between game one and game two?',
          look: ['one', 'measure', 'know', 'which'],
          model: 'If I change one thing and the numbers go up, I know that change helped. If I change many things at once, I cannot tell which one mattered.',
        },
      },
      { pause: PAUSE },
      { say: 'Lead game two this week with your one change. Bring both scan sheets and both sets of cards to the last lesson.' },
    ],
    recap: [
      'Score game one against your goal first: met or not met, with the numbers.',
      'Find where the waiting clusters on the scan sheet, and read the low ratings closely.',
      'Problem, cause, change, check: one change at a time, measured the same way in game two.',
      'Ask an experienced leader, and any player with a disability, what they would change.',
    ],
    words: [
      { term: 'average', means: 'the sum of the scores divided by how many there are' },
      { term: 'root cause', means: 'the underlying reason a problem happens, not just its symptom' },
      { term: 'iteration', means: 'a new version made after checking the last one' },
      { term: 'feedback', means: 'what the people involved tell you about how something went' },
    ],
    homework: {
      deed: 'Find your biggest problem, change one thing and lead game two',
      how: 'Score game one: percent active and average rating, then write met or not met. Write problem, cause, change and check. Show your kit to one PE teacher, coach or rec leader you know and write down their answer. Lead game two with your one change, scanning and collecting cards the same way. Write the before-and-after numbers on one line. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pe301-16',
    title: 'Finish and show it: portfolio and next steps',
    minutes: 14,
    goals: [
      'Finish the kit and a one-page results summary with before-and-after numbers',
      'Write a résumé line and tell the project as a STAR story',
      'Choose a next step in adapted PE and adaptive sport',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the kit, put your results on one page, and learn to tell the story in a job interview.',
        board: {
          title: 'Lesson 16: Finish and Show It',
          lines: [
            'The final kit',
            'The one-page results',
            'A portfolio page and a résumé line',
            'What to learn next',
          ],
        },
      },
      { say: 'Finish the kit first: the improved game card, the choice card, the schedule, the safety plan and the scan sheet, in one folder or file.' },
      {
        say: 'Then the results, on a single page.',
        board: {
          title: 'The one-page results',
          lines: [
            'The game and who played (no last names)',
            'The goal, with numbers',
            'Game one and game two: active %, rating',
            'The one change, and why',
            'What you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'Which results sentence is strongest?',
          replies: [
            'I ran a game and it was great',
            'In game two, active time rose from 70% to 85% and the rating from 3.6 to 4.3',
            'Everyone had fun',
            'I worked very hard',
          ],
          right: 1,
          why: 'Numbers before and after show what you achieved. A reader can trust them, and you can explain how they happened.',
        },
      },
      { say: 'Privacy still matters. No last names, no health details, and photos of people only with written okay. Photos of the kit are always safe.' },
      {
        solve: {
          title: 'The change, in points',
          prompt: 'Active time rose from 70% in game one to 85% in game two. By how many percentage points did it rise?',
          answer: 15,
          unit: 'percentage points',
          hints: [
            'Subtract the first number from the second.',
            '85 − 70.',
            'The answer is in percentage points, not percent.',
          ],
          solution: '85 − 70 = 15 percentage points. As a relative change it is 15 ÷ 70, about 21 percent, which is why you say “points” to be clear.',
          after: 'Fifteen points. Say it exactly that way on your page.',
        },
      },
      { say: 'Now the portfolio. A portfolio page is one screen: a title, two photos of the kit, the results, and three sentences on what you learned.' },
      {
        say: 'A résumé line is one sentence. Start with a verb and end with a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Designed and led an inclusive game for 6 players;',
            '   raised active time from 70% to 85%',
            '   by redesigning the format from scan data.',
            'Start with a verb; end with a number',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. Interviewers call it STAR.' },
      { say: 'Practice two stories: one about including a player, one about a problem you fixed. Most interview questions fit one of the two.' },
      {
        lab: {
          title: 'A practice interview with Noor',
          at: 0,
          intro: 'Come to the demonstration table. Noor plays a principal hiring a PE teacher. She will ask about your project. Answer with STAR.',
          steps: [
            {
              do: 'Hear the question',
              see: 'Noor asks: “Tell me about a time you made sure every student could take part in an activity.”',
            },
            {
              do: 'Start the story',
              ask: 'Which opening fits STAR best?',
              replies: [
                '“I led a game for six players and wanted all of them active most of the time.”',
                '“I am a very inclusive person.”',
                '“I have always loved sports.”',
              ],
              right: 0,
              why: 'Start with the situation and the task. A claim about yourself is not a story; the project is.',
            },
            {
              do: 'Tell the action',
              see: 'You say: “I scanned every two minutes, saw most players waiting, split one game into two courts and ran it again.”',
            },
            {
              do: 'Give the result',
              ask: 'Which result do you give?',
              replies: ['“Active time rose from 70% to 85%, and ratings went up.”', '“It went well.”', '“The kids were happy, I think.”'],
              right: 0,
              why: 'A result with numbers is memorable and believable. Then say what you learned from it.',
            },
            {
              do: 'Hear her follow-up',
              see: 'Noor asks: “What would you do with a student who uses a wheelchair?” You answer with STEP, choices for all, and asking the student first.',
            },
          ],
          record: 'In your own words: write the first sentence of your own STAR story.',
          after: 'That is an answer a principal remembers. Say it out loud twice before any interview.',
        },
      },
      { say: 'What next? Volunteer with Special Olympics Unified Sports, a Miracle League, or a local adaptive sports program. Nothing teaches like it.' },
      {
        say: 'Here is where this class can lead.',
        board: {
          title: 'Where this can lead',
          lines: [
            'Volunteer: Unified Sports, adaptive sport clubs',
            'Work: aide, camp counselor, rec leader, coach',
            'License: PE teacher; APE credential where offered',
            'Certify: CAPE, the national adapted PE exam',
            'Study: graduate programs in APE or kinesiology',
          ],
        },
      },
      {
        check: {
          ask: 'You want to work with students with disabilities in PE. Which is a sound first step?',
          replies: [
            'Give medical advice to families online',
            'Volunteer with a Unified Sports or adaptive sports program near you',
            'Start a paid private therapy business',
            'Wait until you know everything',
          ],
          right: 1,
          why: 'Volunteering builds real experience safely, with supervision. Therapy and medical advice need a license you do not have.',
        },
      },
      { say: 'You came in knowing how to teach games. You leave knowing how to make sure every child gets to play them. That matters.' },
      {
        note: {
          prompt: 'In your own words: what is one thing from this class you will do every time you teach or lead a game?',
          example: 'I will offer choices to everyone at the start, so nobody has to be singled out to join in.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your portfolio summary',
          kind: 'write',
          prompt: 'Write the summary for your portfolio page: what you made, for whom, your goal, the before-and-after numbers, the one change, and what you learned. 80 to 170 words.',
          starter: 'I did a project and it went well.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Gives at least three numbers', count: '\\b\\d+\\b', min: 3 },
            { name: 'Gives the first result', uses: '\\b(game one|first game|before)\\b', flags: 'i' },
            { name: 'Gives the second result', uses: '\\b(game two|second game|after)\\b', flags: 'i' },
            { name: 'Says what you learned', uses: '\\b(learned|learnt|next time)\\b', flags: 'i' },
            { name: 'Uses respectful words', lacks: '\\b(wheelchair-bound|confined|suffers|handicapped)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what you made and for whom: “I designed and led…”',
            'Give the goal, then game one’s numbers and game two’s numbers.',
            'Name the one change, and end with what you learned.',
          ],
          solution: 'I designed and led an inclusive sitting volleyball kit for 6 friends and cousins in my backyard. The kit has a game card, a picture schedule, a card of choices for everyone, a safety plan and a scan sheet. My goal was players active in 80 percent of scans and an average fun rating of 4 out of 5. In game one, players were active in 70 percent of scans and the rating was 3.6. Most waiting came from one long serving line, so I split the group into two courts. In game two, active time rose to 85 percent and the rating to 4.3. I learned to measure first, change one thing, and ask the players what they would change.',
          review: 'The summary should say what was made and for whom, give the goal, the numbers from both games, the one change and why, and what was learned, in respectful language.',
          after: 'That is a page you can show anyone. Well done.',
        },
      },
      { say: 'Thank you for this class. Finish your kit, post your page, and go find a game that needs one more player.' },
    ],
    recap: [
      'Finish the kit in one folder, and put the results on one page with before-and-after numbers.',
      'Protect privacy: no last names or health details, and photos of people only with written okay.',
      'Write a résumé line that starts with a verb and ends with a number; tell the project as a STAR story.',
      'Next: volunteer in Unified Sports or adaptive sport, then a teaching license, CAPE or graduate study.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that shows what you can do' },
      { term: 'STAR method', means: 'telling a story as situation, task, action and result' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 70% to 85% = 15 points' },
      { term: 'résumé line', means: 'one sentence on a résumé that names an action and its result' },
    ],
    homework: {
      deed: 'Finish your kit, make a portfolio page, and write a résumé line',
      how: 'Put the final kit in one folder or PDF. Write the one-page results and the portfolio summary. Make the portfolio page in a free site builder, a document or a slide, with photos of the kit, or of people only with written permission. Write your résumé line, and record your STAR story on your phone. Save the volunteer page of one adaptive sports program near you. About 45 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair of ideas does IDEA guarantee for a student with a disability?',
    replies: [
      'Free appropriate public education and the least restrictive environment',
      'A private tutor and a separate school',
      'Equal grades and an easier curriculum',
      'A free wheelchair and a free lunch',
    ],
    right: 0,
    why: 'FAPE and LRE are the two pillars of IDEA: an education at no cost to the family, shaped to the child, in the setting with the most time among non-disabled peers that is appropriate.',
  },
  {
    ask: 'A student’s IEP does not mention PE. What does IDEA say about her access to regular PE?',
    replies: [
      'She must stay out of PE',
      'She must be given the chance to take part in regular PE, with supports as needed',
      'Only parents can decide',
      'It depends on her grades',
    ],
    right: 1,
    why: 'IDEA names PE as part of special education and requires access to regular PE unless the IEP team decides she needs specially designed PE.',
  },
  {
    ask: 'Which IEP goal is best written?',
    replies: [
      'Jo will improve in PE',
      'Jo will be more active',
      'Jo will like PE',
      'Jo will walk 4 laps of the track at her own pace, 3 days a week, by December',
    ],
    right: 3,
    why: 'It says what Jo will do, how much, how often and by when, so it can be checked. The others cannot be measured.',
  },
  {
    ask: 'A student has asthma and her school gives her written PE accommodations under Section 504. What does that tell you?',
    replies: [
      'She is not protected by any law',
      'It is a civil rights plan for equal access, and you must follow it',
      'It is an IEP with goals',
      'It is a suggestion',
    ],
    right: 1,
    why: 'A 504 plan comes from a civil rights law and requires equal access with accommodations. You must follow it and keep it confidential.',
  },
  {
    ask: 'A student with low vision cannot track a small white ball. Which STEP dial and change is most direct?',
    replies: [
      'People: have a partner hold her hand the whole time',
      'Task: skip her turn',
      'Space: make the court bigger',
      'Equipment: a bigger, bright ball, or one with a bell',
    ],
    right: 3,
    why: 'Equipment can give her contrast and sound so she can track the ball herself. The others reduce her part in the game.',
  },
  {
    ask: 'The unit goal is “dribble the length of the gym.” A student’s IEP team decides he will dribble half the length. What is this?',
    replies: [
      'A mistake',
      'An accommodation',
      'Cheating',
      'A modification decided by the IEP team',
    ],
    right: 3,
    why: 'The expectation itself has changed, which is a modification. Only the IEP team makes that decision, not the teacher alone.',
  },
  {
    ask: 'An autistic student becomes upset at the loud whistle and sudden stop of an activity. Which plan best prevents this?',
    replies: [
      'A visual signal, a two-minute warning, and a visual schedule',
      'Louder instructions',
      'Removing him from the class',
      'Having him wait outside',
    ],
    right: 0,
    why: 'Predictability and a calmer signal remove the surprises. A visual schedule and a warning tell him what comes next.',
  },
  {
    ask: 'A student with ADHD often leaves the group during demonstrations. Which response fits best?',
    replies: [
      'Ban her from the gym for a week',
      'Seat her on the bench alone',
      'Give her a helper job, keep steps short and keep her active',
      'Say nothing and hope she improves',
    ],
    right: 2,
    why: 'A job and movement meet her need, and short instructions match how she attends. Taking away PE punishes a need and removes the activity she benefits from.',
  },
  {
    ask: 'You set cones for a course that a student who uses a wheelchair will ride. What is the ADA’s minimum width for an accessible path, and what works better?',
    replies: [
      '24 inches; narrower is better',
      '36 inches; wider is better so she can turn',
      '12 inches; any gap works',
      '60 inches; nothing less works',
    ],
    right: 1,
    why: 'The ADA minimum clear width is 36 inches. For a game with turns, wider lanes are much better.',
  },
  {
    ask: 'Players in goalball wear eyeshades, and boccia players may use ramps. What do both show about adapted sport?',
    replies: [
      'They are therapy, not sport',
      'They are only for people with disabilities',
      'They are real sports with their own rules and skills, which any student can try',
      'They are too complicated for schools',
    ],
    right: 2,
    why: 'Both are Paralympic sports with real skills and strategy. Students without disabilities can try them too, and they learn from it.',
  },
  {
    ask: 'A student’s baseline is 3 of 10 catches of a 10-inch ball tossed from 5 feet. Which goal lets you measure his progress fairly?',
    replies: [
      'Catch a 10-inch ball tossed from 5 feet, 7 of 10 tries, by May',
      'Catch a tennis ball from 20 feet by May',
      'Enjoy catching games more',
      'Participate in PE three times a week',
    ],
    right: 0,
    why: 'Same ball, same distance, a number and a date. Changing the task, or naming attendance, makes progress impossible to measure.',
  },
  {
    ask: 'In a project you lead a game twice to see if a change helps. Why change only one thing between game one and game two?',
    replies: [
      'It is faster to plan',
      'So you can tell which change caused the difference in the numbers',
      'Players do not like change',
      'Rules require it',
    ],
    right: 1,
    why: 'With one change, measured the same way both times, a better result points to that change. Change five things and you cannot tell which one helped.',
  },
  {
    ask: 'On a student’s progress graph, three checks in a row fall below the aim line. What should you do?',
    replies: [
      'Wait for the annual review',
      'Lower the goal on your own',
      'Change your teaching, such as the cue, the practice or the help',
      'Stop collecting data',
    ],
    right: 2,
    why: 'Points below the aim line mean the teaching is not working well enough. Change it now; only the IEP team can change the goal itself.',
  },
  {
    ask: 'Which is an example of Universal Design for Learning in a throwing lesson?',
    replies: [
      'One student is handed a special ball in front of everyone',
      'The aide throws for a student',
      'A student sits out and keeps score',
      'Every student chooses a ball and a target distance',
    ],
    right: 3,
    why: 'UDL builds choices in for everyone, so each student picks what works and nobody is singled out.',
  },
  {
    ask: 'A student has a seizure in your class. Which response is correct?',
    replies: [
      'Time it, ease her to the floor, turn her on her side, and call 911 at five minutes or as her plan says',
      'Hold her arms and legs still',
      'Put something in her mouth so she does not bite her tongue',
      'Splash water on her face to wake her',
    ],
    right: 0,
    why: 'That is standard seizure first aid. Never hold a person down or put anything in her mouth; follow her plan.',
  },
  {
    ask: 'Each time relays start, Kai runs to a corner and is allowed to sit out. What is the likely function, and what helps?',
    replies: [
      'Attention; ignore him completely',
      'Escape from the relay; a warning, a quieter job and a break card',
      'Defiance; punish him',
      'Sensory seeking; add louder music',
    ],
    right: 1,
    why: 'Sitting out gets him away from the noisy relay, so it works for him. Prevent it with a warning and a quieter role, and teach a better way to ask for a break.',
  },
  {
    ask: 'At an IEP meeting, the team discusses where a student will have PE. What does least restrictive environment ask of them?',
    replies: [
      'Start with separate PE and move toward general PE later',
      'Let the PE teacher decide alone',
      'Start with general PE, moving toward separate settings only when data show the need',
      'Place students by type of disability',
    ],
    right: 2,
    why: 'LRE means as much time with non-disabled peers as is appropriate. Each step toward a more separate setting must be justified by the student’s needs.',
  },
  {
    ask: 'A new student with spina bifida has a latex allergy in his health plan. What should the PE teacher do before his first class?',
    replies: [
      'Nothing; balls are always safe',
      'Have him wear rubber gloves',
      'Keep him out of ball games',
      'Check balls, bands and mats for latex, and swap in latex-free equipment',
    ],
    right: 3,
    why: 'Many balls, bands and gloves contain latex. Checking and swapping before he arrives keeps him safe and in the game.',
  },
  {
    ask: 'A child scores at the 10th percentile on the TGMD-3, a norm-referenced motor test. What does that mean?',
    replies: [
      'He got 10 percent of the items right',
      'He passed 10 skills',
      'He scored as well as or better than about 10 percent of children his age',
      'He is in the top 10 percent',
    ],
    right: 2,
    why: 'A percentile compares a child with others his age. At the 10th, about 90 percent scored higher. It is not a percent correct.',
  },
  {
    ask: 'A parent emails asking why another student uses a different ball in PE. What is the right response?',
    replies: [
      'Say every student gets what they need, and that you cannot discuss other students',
      'Describe the other student’s disability',
      'Send her a copy of the other student’s IEP',
      'Explain it to the whole class',
    ],
    right: 0,
    why: 'Other students’ records are private under FERPA. You can explain your approach in general, never another child’s plan.',
  },
];
