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
];
