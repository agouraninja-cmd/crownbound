// AT 202 — Orthopedic Assessment. Professor Priya Raghunathan, the Treatment
// Room (the Training Hall, Laurelcrest). History, observation and palpation;
// the ankle and knee; the shoulder and spine; clinical reasoning and when to
// refer. Stations: 0 the demonstration table, 1 the treatment tables (Bea, the
// volunteer athlete), 2 the taping bench (Marcus, the student trainer). The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'at202-1',
    title: 'History, observation and palpation',
    minutes: 13,
    goals: [
      'Take a history that tells you how, when and where an athlete was hurt',
      'Inspect an injured joint and compare it with the other side',
      'Palpate in a set order and record what you find',
    ],
    steps: [
      {
        say: 'Welcome back to the Treatment Room. Today you learn to examine an injury the way a clinician does: in a set order, so you never skip a step.',
        board: {
          title: 'AT 202 · Lesson 1: The start of the exam',
          lines: [
            '1. History: listen first',
            '2. Observation: look, and compare sides',
            '3. Palpation: touch, in order',
            'Then motion, strength, special tests, function',
          ],
        },
      },
      { say: 'Most of the diagnosis is in the first part, the history. A good history, taken in two minutes, points you at the answer before you touch the athlete.' },
      { say: 'I once sent a player back to the field on a bad history. I asked three questions, not seven. He had a fracture. I ask the seven now.' },
      {
        say: 'Ask open questions first, then narrow. "What happened?" before "Did it pop?" Let the athlete talk.',
        board: {
          title: 'The history',
          lines: [
            'Mechanism: how did it happen? Contact or not? What position?',
            'Onset and timing: when? Swelling right away, or hours later?',
            'Place and quality: where, and what it feels like (sharp, achy)',
            'Severity 0–10; pop, snap, giving way, numbness; weight-bearing?',
            'Past: same joint before? Treated? What helps, what hurts?',
          ],
        },
      },
      { say: 'Pain scores help. Ask for a number from 0 to 10, and ask again later. A number that falls tells you the plan is working.' },
      { say: 'The mechanism often names the injury. Rolling the foot inward points at the outer ankle ligaments. A planted foot with a twist points at the knee.' },
      { say: 'Listen for the words around the answer. "It feels loose" and "it keeps giving out" mean instability, whatever number they give for pain.' },
      { say: 'Do not lead. If you ask, "That hurt on the outside, right?" a polite athlete says yes. Ask, "Where does it hurt?" and let them point.' },
      {
        check: {
          ask: 'A basketball player says she landed, felt a pop in her knee, and it swelled within two hours. Which question matters most next?',
          replies: [
            'What did you eat today?',
            'Could you put weight on it, and has it given way since?',
            'How was your last game?',
          ],
          right: 1,
          why: 'A pop and quick swelling suggest a serious knee injury. Weight-bearing and giving way tell you how unstable it is, and whether she needs a physician soon.',
        },
      },
      {
        say: 'Observation: look at the athlete standing and walking, and compare to the other side. You are looking at these five things.',
        board: {
          title: 'Observation',
          lines: [
            'Swelling: local, or all over?',
            'Bruising (ecchymosis): may show hours or days later',
            'Deformity: a bump, a dent, a joint out of line',
            'Posture and gait: limping, or a short step on the sore side',
            'Always compare with the other side',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete’s ankle looks puffy, but the bruise appears only on the second day, lower down near the heel. Is that a problem?',
          replies: ['Yes, it means the bleeding started late and is dangerous', 'No, bruises can show hours or days later and settle lower by gravity', 'Yes, it means the bone is broken'],
          right: 1,
          why: 'Blood tracks downhill under the skin, so a bruise can show late and below the injury. It is common in sprains. A bruise alone does not prove a fracture.',
        },
      },
      {
        say: 'Palpation is touch. Bones first, then soft tissue. Work from the far edge toward the pain, and note each finding.',
        board: {
          title: 'Palpation',
          lines: [
            'Good side first, then the injured side',
            'Start away from the pain; the most painful spot last',
            'Feel for: tenderness, warmth, swelling, a gap, grinding',
            'Check pulses and feeling beyond the injury',
            'Ask: "Is that the pain you came in with?"',
          ],
        },
      },
      { say: 'A bone that is tender, deformed or moving where it should not? Stop. Do not stress the joint. That athlete needs a physician and imaging.' },
      {
        lab: {
          title: 'Take Bea’s history',
          at: 1,
          intro: 'Come to the treatment tables. Bea has rolled her ankle at soccer practice. Start with her story, and then look and touch.',
          steps: [
            {
              do: 'Ask what happened',
              see: 'Bea says she cut left, planted her right foot, and felt her ankle roll inward. She heard a pop. She limped off, and it began swelling within about twenty minutes.',
            },
            {
              do: 'Ask about the past',
              see: 'It is the same ankle she sprained last season, and it still sometimes feels loose. Pain is a 6 out of 10, mostly on the outside.',
            },
            {
              do: 'Place the injury from the story',
              ask: 'Rolled inward, pain on the outside. Which structures are most likely involved?',
              replies: ['The ligaments on the outer side of the ankle', 'The Achilles tendon', 'The ligaments on the inner side of the ankle'],
              right: 0,
              why: 'Rolling the foot in stretches the ligaments on the outside, and they are the ones that sprain most often. The history already gives you your first guess.',
            },
            {
              do: 'Look at both ankles',
              see: 'The right ankle is puffy under and in front of the outer ankle bone. There is early bruising, and her left ankle shows the normal contours of the bone. She limps.',
            },
            {
              do: 'Palpate the good side first',
              ask: 'Where do you begin touching, and why?',
              replies: ['On the painful spot, to find it quickly', 'On the uninjured ankle, so you know what normal feels like for her', 'On the knee, as it is nearby'],
              right: 1,
              why: 'The other side is her normal. Starting there also shows her you will be gentle. Then work toward the pain, and touch the sorest spot last.',
            },
            {
              do: 'Palpate the injured ankle',
              see: 'The tip and back edge of the outer bone are not tender. The soft tissue just in front of it is tender and puffy. The inside and the heel feel normal.',
            },
          ],
          record: 'In your own words: what did the history tell you before you ever touched the ankle?',
          after: 'You took a history, looked, and touched in order. You have not yet moved the joint. That comes next lesson.',
        },
      },
      {
        solve: {
          title: 'Swelling by tape measure',
          prompt: 'A figure-of-eight tape around the ankle reads 55.5 cm on the injured side and 53.0 cm on the other. How many centimeters of swelling is that?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            'The uninjured side is the athlete’s own normal. Subtract it from the injured side.',
            '55.5 − 53.0 = ?',
          ],
          solution: '55.5 cm − 53.0 cm = 2.5 cm. That is the swelling, measured against her own normal ankle. Measure again at the next visit to see if it is going down.',
          after: 'Numbers beat memory. At the next visit you can see if it is better or worse.',
        },
      },
      {
        code: {
          title: 'Five good history questions',
          kind: 'write',
          prompt: 'A wrestler hurt his shoulder in practice. Write five open or direct questions you would ask him, one per line, each ending with a question mark.',
          starter: 'What hurts?',
          tests: [
            { name: 'At least five questions', count: '\\?', min: 5 },
            { name: 'No more than nine questions', count: '\\?', max: 9 },
            { name: 'Asks how it happened', uses: 'happen|how did|what were you doing|position', flags: 'i' },
            { name: 'Asks about a pop, snap or giving way', uses: 'pop|snap|click|give way|gave way|slip|catch', flags: 'i' },
            { name: 'Asks about numbness, tingling or weakness', uses: 'numb|tingl|weak', flags: 'i' },
            { name: 'Asks about injury before', uses: 'before|ever|previous|prior|last', flags: 'i' },
          ],
          hints: [
            'Start with the mechanism: "What happened, and what position was your arm in?"',
            'Cover a pop or slip, numbness or tingling, and whether the shoulder was hurt before.',
          ],
          solution: 'What happened, and what position was your arm in?\nWhere does it hurt, and what does the pain feel like?\nDid you feel or hear a pop, or feel the shoulder slip?\nDo you have any numbness, tingling or weakness in your arm?\nHave you hurt this shoulder before?',
          review: 'Open questions that cover how it happened, where, a pop or slip, nerve symptoms and past injury. Not leading.',
          after: 'Those five questions would carry you through most first meetings with a hurt athlete.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we compare the injured side to the uninjured side, and why do we start the touch exam away from the pain?',
          look: ['normal', 'compare', 'trust', 'gentle'],
          model: 'The other side is that athlete’s own normal, so differences stand out. Starting away from the pain finds the edges of the injury without hurting, and it earns trust.',
        },
      },
      { pause: PAUSE },
      { say: 'So: listen, look, touch. In that order, every time, and your later tests will make much more sense.' },
    ],
    recap: [
      'The history gives the mechanism, onset, place, severity, past injuries and warning signs. Ask open questions and do not lead.',
      'Observe at rest and moving, and always compare with the other side.',
      'Palpate in order: the good side first, away from the pain, the sorest spot last.',
      'A tender or deformed bone means stop and refer. Do not stress the joint.',
    ],
    words: [
      { term: 'mechanism of injury', means: 'how an injury happened: the force and the position of the body' },
      { term: 'palpation', means: 'examining by touch' },
      { term: 'ecchymosis', means: 'bruising from bleeding under the skin' },
      { term: 'effusion', means: 'swelling inside a joint' },
      { term: 'gait', means: 'the way a person walks' },
    ],
    homework: {
      deed: 'Take a practice injury history from a friend',
      how: 'Ask a friend about an old injury and take their history in order: how it happened, when, where it hurt, how bad, anything that popped, and whether it ever came back. Write it in five lines. Then look at both sides of that joint and compare them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'at202-2',
    title: 'Assessing the ankle and knee',
    minutes: 14,
    goals: [
      'Use the Ottawa ankle rules to decide who needs an X-ray',
      'Name the ankle ligaments and the tests that check them',
      'Match a knee ligament to its test and its mechanism',
    ],
    steps: [
      {
        say: 'You have the order. Now the tests that go with it, region by region. Ankle first, then knee.',
        board: {
          title: 'AT 202 · Lesson 2: Ankle and knee',
          lines: [
            'The outer ankle ligaments and the Ottawa rules',
            'Stress tests: drawer, tilt, squeeze',
            'The knee: four ligaments and the meniscus',
            'A test is a question you ask the joint',
          ],
        },
      },
      {
        say: 'Most ankle sprains are the outer side, from rolling the foot in. The front ligament, the ATFL, is the weakest and goes first.',
        board: {
          title: 'The ankle',
          lines: [
            'ATFL: front outer ligament, first to sprain',
            'CFL: next, straight down from the outer bone',
            'Deltoid: inner side, sprained far less often',
            'Syndesmosis: "high ankle", above the joint, heals slowly',
            'Grade 1 stretch · 2 partial tear · 3 complete tear',
          ],
        },
      },
      {
        say: 'Before any stress tests, ask the first big question: is it broken? The Ottawa ankle rules are a short checklist that answers it.',
        board: {
          title: 'Ottawa ankle rules',
          lines: [
            'Ankle pain, plus any one of these, means an ankle X-ray:',
            'Bone tenderness at the back edge or tip of the outer bone',
            'Bone tenderness at the back edge or tip of the inner bone',
            'Cannot take four steps right after the injury and now',
            'Foot X-ray: midfoot pain, tender 5th metatarsal or navicular',
          ],
        },
      },
      { say: 'Why the rules matter: most sprained ankles are not broken, and they spare athletes needless X-rays while catching nearly every fracture.' },
      { say: 'The rules are very good at ruling a fracture out. If none apply, a fracture is unlikely and you can go on to check the ligaments.' },
      {
        solve: {
          title: 'Does she need an X-ray?',
          prompt: 'After rolling her ankle, an athlete has pain at the ankle and bone tenderness at the back edge of the outer bone. She can take four steps. By the Ottawa rules, does she need an X-ray? Answer yes or no.',
          answer: 'yes',
          accept: ['y'],
          hints: [
            'Any single finding on the list is enough, as long as there is ankle pain.',
            'Bone tenderness at the back edge of the outer bone is on the list.',
          ],
          solution: 'Ankle pain plus bone tenderness at the back edge of the outer bone meets the Ottawa rules. Her ability to take four steps does not cancel it. Yes, she needs an X-ray and a physician.',
          after: 'One finding is enough. The rules are built to miss almost no fractures.',
        },
      },
      {
        lab: {
          title: 'Examine Bea’s ankle',
          at: 1,
          intro: 'Come to the treatment tables. Bea’s history says a lateral sprain. The bones were not tender, so we test the ligaments.',
          steps: [
            {
              do: 'Run the Ottawa check',
              ask: 'Bea has no bone tenderness at the ankle bones and can take four steps. What does that mean?',
              replies: ['A fracture is unlikely; go on to the ligament tests', 'She definitely has a ligament tear', 'She still needs an X-ray'],
              right: 0,
              why: 'No Ottawa finding means a fracture is unlikely, so you can test the ligaments. Keep watching for new signs, and refer if she gets worse.',
            },
            {
              do: 'Do the anterior drawer',
              see: 'You cup the heel, hold the shin steady, and draw the foot forward. On the right it slides farther than on the left, with a dimple in front of the outer bone. Bea winces.',
            },
            {
              do: 'Do the talar tilt',
              see: 'With the ankle at a right angle you tilt the heel inward. Both sides tip, but the right gives more and feels soft at the end of the movement.',
            },
            {
              do: 'Squeeze the calf, mid-shin',
              ask: 'You squeeze the shin and calf together, and it hurts above the ankle. What are you testing?',
              replies: ['The syndesmosis, the tissue joining the two shin bones', 'The Achilles tendon', 'The outer ligament'],
              right: 0,
              why: 'The squeeze test checks the high ankle sprain. Pain above the joint warns of a slower injury that needs a physician.',
            },
            {
              do: 'Put it together',
              see: 'Bea’s pain is only at the outer ankle, the squeeze test is quiet, and the drawer was loose. That fits a sprained front ligament, probably grade 2, with no sign of a fracture.',
            },
          ],
          record: 'In your own words: what did you test, and which finding told you the injury was only the outer ligament?',
          after: 'Each test answered one question. Together they told a story, and that is how an exam works.',
        },
      },
      {
        say: 'One more, because it is missed so often. If a player felt a "kick" in the back of the calf, test the Achilles with the Thompson test.',
      },
      { say: 'Lie him face down, feet off the table’s end, and squeeze the calf. The foot should point down. If it stays still, the Achilles may be torn. Refer.' },
      { say: 'Why a knee? Because it carries the body through a pivot, and a planted foot with a twisting body stresses it more than any other sports move.' },
      {
        say: 'Now the knee. Four main ligaments, and a pad of cartilage in the joint, the meniscus. Each has its test.',
        board: {
          title: 'The knee',
          lines: [
            'ACL: stops the shin sliding forward · Lachman',
            'PCL: stops the shin sliding backward · posterior sag',
            'MCL (inner): valgus stress at 30° of bend',
            'LCL (outer): varus stress at 30° of bend',
            'Meniscus: joint-line pain, locking · McMurray, Thessaly',
          ],
        },
      },
      { say: 'Look at his knee first: swelling, how it sits, whether he can straighten it. A knee that will not straighten may be locked by torn cartilage.' },
      {
        say: 'The ACL is torn when a player plants, twists and pivots, often without contact. Often a pop, quick swelling, and the knee feels like it gave out.',
      },
      {
        lab: {
          title: 'Test the knee',
          at: 0,
          intro: 'Come to the demonstration table. A student volunteer is lying down with a "sore knee." We will test the ligaments.',
          steps: [
            {
              do: 'Set up the Lachman test',
              see: 'The knee is bent about 20 to 30 degrees. One hand holds the thigh steady, the other grips the upper shin with the thumb on the joint line.',
            },
            {
              do: 'Draw the shin forward',
              see: 'The shin slides forward farther than on the other leg, and it ends in a soft, mushy stop, not a firm one.',
            },
            {
              do: 'Read the result',
              ask: 'A soft stop and more forward slide than the other knee. Which ligament is likely torn?',
              replies: ['The ACL', 'The PCL', 'The LCL'],
              right: 0,
              why: 'The ACL keeps the shin from sliding forward. A soft end and extra travel, compared with the other side, point at the ACL.',
            },
            {
              do: 'Push the knee sideways at 30°',
              see: 'You push the knee inward (a valgus stress) with the foot held. The joint opens no more than on the other knee, and it is not painful.',
            },
            {
              do: 'Decide the next step',
              ask: 'A likely ACL tear is found, and the knee swelled quickly. What is best?',
              replies: ['Brace it and send him back to practice', 'Stop activity and refer to the team physician for imaging', 'Have him run to loosen it up'],
              right: 1,
              why: 'A likely ACL tear needs imaging and a physician’s plan. Playing on an unstable knee risks damaging the meniscus and cartilage.',
            },
          ],
          record: 'In your own words: how does the Lachman test work, and why do you compare it with the other knee?',
          after: 'Comparison is the heart of every test. The knee on the other side tells you what normal is for that athlete.',
        },
      },
      {
        check: {
          ask: 'A soccer player takes a hit on the outside of the knee. Pain is on the inside, and a push at 30° of bend opens the inner side. Which ligament?',
          replies: ['ACL', 'MCL', 'Meniscus'],
          right: 1,
          why: 'A blow to the outer knee pushes it inward, stressing the inner ligament, the MCL. Valgus stress at 30° isolates it.',
        },
      },
      {
        check: {
          ask: 'A defender lands badly and has pain above the ankle, with a positive squeeze test, but the outer ligament is fine. What is most likely?',
          replies: ['A routine ankle sprain', 'A high ankle sprain, which needs a physician and heals slowly', 'A torn ACL'],
          right: 1,
          why: 'Pain above the joint with a positive squeeze test points to the syndesmosis. These injuries heal more slowly than a routine sprain, and some need surgery, so refer.',
        },
      },
      {
        note: {
          prompt: 'Write the Ottawa ankle rules in your own words, as you would on a card for your kit.',
          example: 'Ankle pain, plus bone tenderness at the back edge or tip of either ankle bone, or cannot take four steps: X-ray.',
        },
      },
      { pause: PAUSE },
      { say: 'Ankle and knee: first ask whether it is broken, then ask each ligament one question, and compare with the other side.' },
    ],
    recap: [
      'Use the Ottawa rules first: bone tenderness at the ankle bones or inability to take four steps means an X-ray.',
      'The ATFL is the most often sprained ankle ligament. Drawer and tilt tests check it, and squeeze tests the high ankle.',
      'The Lachman test checks the ACL; valgus and varus stress at 30° check the MCL and LCL; McMurray checks the meniscus.',
      'A likely ACL tear, a torn Achilles or a positive Ottawa result goes to a physician.',
    ],
    words: [
      { term: 'ATFL', means: 'the anterior talofibular ligament, the front outer ankle ligament, most often sprained' },
      { term: 'Ottawa ankle rules', means: 'a checklist that says when an injured ankle or foot needs an X-ray' },
      { term: 'Lachman test', means: 'a test of the ACL: the shin is drawn forward with the knee bent slightly' },
      { term: 'valgus', means: 'a force that pushes the knee inward; it stresses the inner ligament' },
      { term: 'meniscus', means: 'the cartilage pad inside the knee that cushions the joint' },
      { term: 'syndesmosis', means: 'the tissue joining the two shin bones above the ankle' },
    ],
    homework: {
      deed: 'Learn the Ottawa ankle rules and run them on a friend',
      how: 'Write the Ottawa ankle rules from memory on a card. Then, with a friend, find where the bone tips of the ankle are, and the base of the fifth metatarsal. Practice finding them with your fingers, on both feet, and say each rule aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'at202-3',
    title: 'Assessing the shoulder and spine',
    minutes: 14,
    goals: [
      'Name the rotator cuff muscles and test the shoulder for stability and impingement',
      'Do a basic neurological screen: reflexes, strength and feeling by nerve root',
      'Recognize red flags in the neck and back that mean refer now',
    ],
    steps: [
      {
        say: 'The shoulder moves more than any other joint, and that costs it stability. The spine has the opposite job: it protects the nerves.',
        board: {
          title: 'AT 202 · Lesson 3: Shoulder and spine',
          lines: [
            'The shoulder: cuff, labrum, AC joint',
            'Tests for instability and impingement',
            'The spine: nerve roots and the neuro screen',
            'Red flags: when to stop and refer',
          ],
        },
      },
      {
        say: 'Four muscles make up the rotator cuff. They hold the ball of the shoulder in its socket. The first letters spell SITS.',
        board: {
          title: 'The rotator cuff: SITS',
          lines: [
            'Supraspinatus: lifts the arm out to the side',
            'Infraspinatus: turns the arm outward',
            'Teres minor: turns the arm outward',
            'Subscapularis: turns the arm inward',
          ],
        },
      },
      { say: 'Throwers and swimmers strain the cuff. Football and wrestling dislocate shoulders. A fall on the point of the shoulder hurts the AC joint.' },
      {
        say: 'A dislocation usually goes forward, with the arm raised and turned outward. The apprehension test is named for what the athlete feels.',
        board: {
          title: 'Shoulder tests',
          lines: [
            'Apprehension: arm up and out; "it feels like it will slip"',
            'Sulcus sign: pull the arm down, a dent under the point',
            'Neer, Hawkins-Kennedy: pinch pain when the cuff is squeezed',
            'Empty can: weakness or pain, the supraspinatus',
            'AC joint: tender on top of the shoulder; cross-body test',
          ],
        },
      },
      {
        check: {
          ask: 'A swimmer feels a pinch at the front of the shoulder as she raises the arm, and the Neer and Hawkins-Kennedy tests are both positive. What is likely?',
          replies: ['A shoulder dislocation', 'Shoulder impingement of the rotator cuff', 'A separated AC joint'],
          right: 1,
          why: 'Those two tests squeeze the cuff under the bony roof of the shoulder. Pain with both suggests impingement. They do not prove it, so combine them with history and strength.',
        },
      },
      {
        lab: {
          title: 'Examine Bea’s shoulder',
          at: 1,
          intro: 'Come to the treatment tables. Bea is a volleyball hitter with a sore right shoulder. We will check the cuff and its stability.',
          steps: [
            {
              do: 'Look and feel first',
              see: 'Both shoulders sit level, and there is no bump or swelling. The point of the shoulder is not tender. There is tenderness at the front, under the bone.',
            },
            {
              do: 'Move it actively',
              see: 'She raises her arm out to the side. It hurts between about 60 and 120 degrees and eases above that. This is a painful arc.',
            },
            {
              do: 'Test the supraspinatus',
              ask: 'With thumbs down, arm raised 90 degrees, Bea pushes up against your hand. It hurts and she is weak. What does it point at?',
              replies: ['The supraspinatus tendon', 'The AC joint', 'A neck nerve'],
              right: 0,
              why: 'This is the empty can test. The supraspinatus lifts the arm out to the side, so pain and weakness here point at that tendon.',
            },
            {
              do: 'Test stability',
              see: 'With her arm up and out, you turn it outward gently. She does not feel it will slip. The apprehension test is negative, and the sulcus sign is not seen.',
            },
            {
              do: 'Put it together',
              ask: 'A painful arc, a sore cuff test and a stable shoulder. What is the best summary?',
              replies: ['Rotator cuff irritation with a stable joint', 'A dislocated shoulder', 'A separated AC joint'],
              right: 0,
              why: 'Stable on testing rules out instability. A painful arc and cuff weakness suggest irritation of the tendon. She needs relative rest, a rehab plan and a check by a physician if it does not improve.',
            },
          ],
          record: 'In your own words: which two findings made you think cuff irritation instead of instability?',
          after: 'No single test settled it. The pattern did. That is why you do several.',
        },
      },
      { say: 'Do not test a shoulder that may be broken or out of its socket. Look first. A visible deformity at the joint is a reason to splint it and call.' },
      { say: 'The AC joint sits on top of the shoulder where the collarbone meets the shoulder blade. A bump there after a fall is a "separated" shoulder.' },
      {
        say: 'Now the spine. Nerves leave the cord at each level and run to the arms and legs. Each root serves some muscles and a patch of skin, and some a reflex.',
        board: {
          title: 'Nerve roots: arm',
          lines: [
            'C5: shoulder out to the side · biceps reflex',
            'C6: elbow bend, wrist up · thumb side skin',
            'C7: elbow straighten, wrist down · triceps reflex',
            'C8: finger bend · little finger side',
            'T1: fingers spread apart · inside of the forearm',
          ],
        },
      },
      { say: 'Test both sides and compare. A reflex that is brisk on one side and quiet on the other is a finding. Equal and quiet on both is often normal.' },
      {
        say: 'And the leg. Test strength by asking him to resist you, and feeling by touch. Ask: any numbness, tingling or weakness?',
        board: {
          title: 'Nerve roots: leg',
          lines: [
            'L2–L3: lift the knee (hip flexion)',
            'L3–L4: straighten the knee · knee-jerk reflex',
            'L4: lift the foot up (heel walk)',
            'L5: lift the big toe up',
            'S1: push the foot down (toe walk) · ankle reflex',
          ],
        },
      },
      {
        solve: {
          title: 'Which root?',
          prompt: 'After a hard tackle, a player cannot straighten his elbow against resistance, and his triceps reflex is weak. Which nerve root is most likely involved? Answer with its letter and number.',
          answer: 'C7',
          hints: [
            'The triceps straightens the elbow, and the triceps reflex is tested at the back of the elbow.',
            'It is in the middle of the neck’s roots: C5 shoulder out, C6 elbow bend, then the next one down.',
          ],
          solution: 'C7 runs the triceps. It straightens the elbow, and the triceps reflex tests it. The pattern is weakness plus a weak reflex at one level. He needs a physician.',
          after: 'Note the pattern: weakness and a changed reflex at the same level is more convincing than either alone.',
        },
      },
      {
        say: 'A "burner" is burning pain down one arm after a hit to the neck or shoulder. It usually clears in minutes. If it lasts, or both arms are hit, refer.',
      },
      {
        say: 'And the red flags. Some signs in a neck or back injury mean you stop testing and send the athlete on the same day, or call 911.',
        board: {
          title: 'Red flags: refer now',
          lines: [
            'Neck pain with numbness or weakness in both arms or legs',
            'Loss of bladder or bowel control; numb groin or saddle area',
            'Pain after a hard impact, in the middle of the neck',
            'Weakness that is getting worse; fever with back pain',
            'Confusion, or loss of consciousness',
          ],
        },
      },
      {
        check: {
          ask: 'A wrestler has back pain after a fall, and now reports numbness in his groin and trouble starting to urinate. What do you do?',
          replies: [
            'Rest him and recheck tomorrow',
            'Do a straight-leg raise and decide',
            'Treat it as an emergency and send him for urgent medical care',
          ],
          right: 2,
          why: 'Numbness in the groin and bladder trouble point at pressure on the nerves at the base of the spine. That needs urgent care, not another test on the table.',
        },
      },
      {
        note: {
          prompt: 'List three red flags in a neck or back injury, in your own words.',
          example: 'Numbness in both legs, loss of bladder control, weakness that keeps getting worse.',
        },
      },
      { pause: PAUSE },
      { say: 'The shoulder moves too much and the spine guards the nerves. Test one for stability, the other for nerves, and stop at the red flags.' },
    ],
    recap: [
      'The rotator cuff is SITS: supraspinatus, infraspinatus, teres minor, subscapularis. Neer, Hawkins-Kennedy and the empty can test it.',
      'Apprehension and the sulcus sign check stability. Dislocations usually go forward, with the arm up and out.',
      'Each nerve root serves certain muscles and a skin patch, and some a reflex. Weakness plus a changed reflex at one level points to the root.',
      'Red flags mean refer at once: weakness in both limbs, bladder or saddle changes, worsening weakness, or a hard impact to the neck.',
    ],
    words: [
      { term: 'rotator cuff', means: 'four muscles and their tendons that hold the shoulder’s ball in its socket' },
      { term: 'impingement', means: 'a squeezing of the cuff under the bony roof of the shoulder' },
      { term: 'apprehension test', means: 'a test for forward shoulder instability: arm up and out, he feels it may slip' },
      { term: 'nerve root', means: 'the branch of a spinal nerve leaving the spine at one level' },
      { term: 'dermatome', means: 'the patch of skin served by one nerve root' },
      { term: 'burner', means: 'a brief burning pain down an arm after a blow to the neck or shoulder' },
    ],
    homework: {
      deed: 'Learn the arm roots and quiz a friend',
      how: 'Copy the nerve root table for the arm on a card. Ask a friend to do each movement against your hand: shoulder out (C5), elbow bend (C6), elbow straighten (C7), finger bend (C8), fingers apart (T1). Note any weakness. You are practicing the screen, not diagnosing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'at202-4',
    title: 'Clinical reasoning and when to refer',
    minutes: 13,
    goals: [
      'Build a short list of likely diagnoses from the findings',
      'Read sensitivity and specificity, and say what a test result is worth',
      'Choose the right level of referral: emergency, urgent or routine',
    ],
    steps: [
      {
        say: 'You have the pieces. Now the skill that makes you a clinician: putting them together, and knowing what you do not know.',
        board: {
          title: 'AT 202 · Lesson 4: Clinical reasoning',
          lines: [
            'A short list of possibilities',
            'What a test result is worth',
            'Red flags and levels of referral',
            'Play, limit, or stop',
          ],
        },
      },
      {
        say: 'Start with a short list, not a single answer. That list is the differential. You rank it by how likely each is, and by how bad it would be to miss.',
        board: {
          title: 'Building a differential',
          lines: [
            'Gather: history, observation, touch, motion, tests',
            'List 2–4 things it could be',
            'Rank: most likely, and most dangerous',
            'Pick the next test that separates them',
            'Revise as new findings come in',
          ],
        },
      },
      { say: 'Keep the dangerous ones on the list until something rules them out. A swollen knee that is probably an MCL sprain might also be fractured.' },
      { say: 'A reasoning habit: say your best guess aloud, then say what would change your mind. It keeps you from clinging to the first idea.' },
      { say: 'Cases rarely come labeled. Bea’s ankle was easy. Many are not, and a vague history with a mild exam is the hardest case of all.' },
      {
        say: 'Tests are not perfect. Two numbers describe how good a test is.',
        board: {
          title: 'Sensitivity and specificity',
          lines: [
            'Sensitivity = true positives ÷ everyone who has it',
            'Specificity = true negatives ÷ everyone who does not',
            'High sensitivity: a negative helps rule it out',
            'High specificity: a positive helps rule it in',
            'Example: 40 of 50 torn ACLs test positive = 80%',
          ],
        },
      },
      {
        solve: {
          title: 'Sensitivity of a test',
          prompt: 'A knee test is positive in 45 of 50 athletes who truly have a torn ACL. What is its sensitivity, as a percent?',
          answer: 90,
          unit: '%',
          hints: [
            'Sensitivity is the share of people who have it that the test catches.',
            '45 ÷ 50 = 0.90. Turn it into a percent.',
          ],
          solution: '45 ÷ 50 = 0.90, so the sensitivity is 90%. The test catches 9 out of 10 torn ACLs, and it misses 1 in 10.',
          after: 'Even a good test misses some. That is why you combine tests with the history.',
        },
      },
      {
        solve: {
          title: 'Specificity of a test',
          prompt: 'The same test is negative in 34 of 40 athletes who have no ACL tear. What is its specificity, as a percent?',
          answer: 85,
          unit: '%',
          hints: [
            'Specificity is the share of people without it that the test correctly clears.',
            '34 ÷ 40 = ?',
          ],
          solution: '34 ÷ 40 = 0.85, so the specificity is 85%. Six athletes without a tear tested positive by mistake.',
          after: 'That is a false positive. A good clinician knows how often a test fools them.',
        },
      },
      {
        check: {
          ask: 'A very sensitive test comes back negative. What does that best tell you?',
          replies: [
            'The injury is certainly not there',
            'The injury is less likely, though you should still weigh the history',
            'The test is useless',
            'The injury is certainly there',
          ],
          right: 1,
          why: 'A sensitive test rarely misses the problem, so a negative makes it less likely. It does not make it impossible. The history can still point the other way.',
        },
      },
      {
        say: 'Now the decision. Every exam ends in one of three outcomes. Treat and return, limit and monitor, or refer. You choose by how serious it might be.',
        board: {
          title: 'Levels of referral',
          lines: [
            'Emergency (911): spine, head, breathing, major bleeding',
            'Urgent (same day or within days): fracture signs, deformity',
            'Urgent: a locked or unstable joint, a tendon rupture',
            'Routine: not improving in the expected time',
            'Never: "he will probably be fine"',
          ],
        },
      },
      {
        lab: {
          title: 'Decide for Bea',
          at: 1,
          intro: 'Come to the treatment tables. Bea is a new patient and you are alone on the sideline. Gather what you can and decide.',
          steps: [
            {
              do: 'Take her history',
              see: 'Bea, a soccer player, planted and twisted her left knee. She heard a pop and could not continue. The knee swelled within an hour, and it gave way when she tried to walk.',
            },
            {
              do: 'Make the list',
              ask: 'A pop, fast swelling and giving way. Which is the most worrying possibility?',
              replies: ['A torn ACL, perhaps with a meniscus tear', 'A bruised kneecap', 'A mild muscle strain'],
              right: 0,
              why: 'Swelling within hours means bleeding in the joint. With a twist and giving way, a torn ACL is high on the list. It is also the one that can lead to more damage if she plays on.',
            },
            {
              do: 'Test what you can',
              see: 'Her Lachman is soft, and she is guarding. The joint line is tender. You do not push her hard, since she is in pain, and you do not test for the meniscus.',
            },
            {
              do: 'Pick the level',
              ask: 'She cannot straighten the knee fully and it gave way. What is the right plan?',
              replies: ['Brace it, and let her return in the second half', 'Urgent referral to the team physician; crutches; no play', 'Wait three weeks and see if it is better'],
              right: 1,
              why: 'A locked or unstable knee with a likely ACL tear needs urgent medical attention. She stays out of play on crutches until a physician has examined and imaged it.',
            },
            {
              do: 'Tell her and her coach',
              see: 'You tell Bea what you found and what happens next, and you tell her coach she is out and why, using facts, not guesses. You note the time, the mechanism and what you did.',
            },
          ],
          record: 'In your own words: what made you choose an urgent referral instead of a wait-and-see plan?',
          after: 'You did not need a final diagnosis. You needed to know it was serious enough to hand on. That is what referral means.',
        },
      },
      { say: 'When you refer, send something with the athlete: what happened, what you found, what you did, and the time. A good note saves the next person a lot.' },
      { say: 'Also say what the athlete may do meanwhile: rest, limited play or full play. Tell the athlete and the coach which.' },
      { say: 'Referral is not a failure. It is a decision that the next person is better placed to help. The athlete you send in time is the one you helped most.' },
      {
        say: 'And "when in doubt, sit them out." It is a rule for a reason. A day lost is cheap. A season, or a spine, is not.',
      },
      {
        check: {
          ask: 'A runner has shin pain that has not improved after three weeks of rest. There was no injury and no deformity. What is a good next step?',
          replies: [
            'Tell her to run through it',
            'Refer her routinely to a physician, since it is not improving as expected',
            'Tape the shin and forget about it',
          ],
          right: 1,
          why: 'Not improving in the expected time is a reason for a routine referral. Pain that lingers for weeks can be a stress fracture, which imaging can find.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a good clinician keep dangerous possibilities on the list until something rules them out?',
          look: ['dangerous', 'miss', 'rule out', 'serious'],
          model: 'A serious injury missed does far more harm than a mild one checked and cleared. So the dangerous possibilities stay on the list until a finding rules them out, even when they are less likely.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now take a history, examine each region, weigh the tests and decide. That is the heart of the job.' },
    ],
    recap: [
      'Build a short differential, ranked by likelihood and by danger, and revise it as findings arrive.',
      'Sensitivity is the share of true cases a test catches, and specificity is the share of non-cases it clears. No test is perfect.',
      'Choose the level of referral by seriousness: emergency, urgent or routine.',
      'When in doubt, sit the athlete out and refer. The athlete’s health outranks the schedule.',
    ],
    words: [
      { term: 'differential diagnosis', means: 'the short list of possible causes of a problem, ranked' },
      { term: 'sensitivity', means: 'how well a test finds people who have the condition' },
      { term: 'specificity', means: 'how well a test clears people who do not have the condition' },
      { term: 'false positive', means: 'a positive test result in someone who does not have the condition' },
      { term: 'referral', means: 'sending an athlete to a physician or specialist for care you cannot give' },
    ],
    homework: {
      deed: 'Write a differential for one injury case',
      how: 'Pick an injury story from your own or a friend’s experience. Write the facts, then list 2 to 4 things it could have been, ranking each for likelihood and for danger. Say what single finding would separate them, and whether you would refer, and how soon.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A history says an athlete rolled her foot inward and felt pain on the outside of the ankle. Which structures are the first suspects?',
    replies: [
      'The ligaments on the outer side of the ankle',
      'The Achilles tendon',
      'The ligaments on the inner side of the ankle',
      'The kneecap',
    ],
    right: 0,
    why: 'Inward rolling stresses the outer ligaments, especially the ATFL. The mechanism points at the likely injury.',
  },
  {
    ask: 'Which is the best order for the first part of an examination?',
    replies: [
      'Special tests, then history, then touch',
      'Touch, then history, then looking',
      'Looking first, then history',
      'History, then observation, then palpation',
    ],
    right: 3,
    why: 'History first, then observation, then palpation. That order shapes everything that follows.',
  },
  {
    ask: 'A very sensitive test comes back negative. What does that best tell you?',
    replies: [
      'The injury is certainly not there',
      'The injury is less likely, though the history still counts',
      'The test must have been done wrong',
      'The injury is certainly there',
    ],
    right: 1,
    why: 'A sensitive test rarely misses the problem, so a negative makes it less likely. It does not rule it out, and the history can still point the other way.',
  },
  {
    ask: 'An athlete has ankle pain, bone tenderness at the tip of the inner ankle bone, and can take four steps. By the Ottawa rules what next?',
    replies: [
      'No X-ray, since she can walk',
      'Only an ice pack',
      'Wait a week',
      'X-ray, since bone tenderness at the inner ankle bone meets the rules',
    ],
    right: 3,
    why: 'Any one Ottawa finding with ankle pain calls for an X-ray. Being able to take four steps does not cancel it.',
  },
  {
    ask: 'With the knee bent about 20 to 30 degrees, you draw the shin forward and it slides farther than the other side with a soft stop. Which test and ligament?',
    replies: [
      'Lachman test, ACL',
      'McMurray test, meniscus',
      'Valgus stress, MCL',
      'Thompson test, Achilles',
    ],
    right: 0,
    why: 'That is the Lachman test, and extra forward travel with a soft end point suggests an ACL tear.',
  },
  {
    ask: 'A blow to the outside of the knee opens the inner side when pushed inward at 30° of bend. Which ligament is injured?',
    replies: [
      'The ACL',
      'The LCL',
      'The PCL',
      'The MCL',
    ],
    right: 3,
    why: 'An inward (valgus) force stresses the inner ligament, the MCL. Testing at 30° isolates it.',
  },
  {
    ask: 'Which muscle is part of the rotator cuff?',
    replies: [
      'The deltoid',
      'The supraspinatus',
      'The biceps',
      'The triceps',
    ],
    right: 1,
    why: 'The cuff is SITS: supraspinatus, infraspinatus, teres minor and subscapularis.',
  },
  {
    ask: 'An athlete cannot lift the big toe up against resistance. Which nerve root is most likely involved?',
    replies: ['C5', 'S1', 'L5', 'T1'],
    right: 2,
    why: 'L5 runs the muscle that lifts the big toe. Combine this with sensation and reflexes before drawing a conclusion.',
  },
  {
    ask: 'A runner’s back pain comes with numbness in the groin and trouble passing urine. How should you act?',
    replies: [
      'Treat as an emergency and arrange urgent care',
      'Ice and recheck in a day',
      'Do a few more tests on the table',
      'Send him home to rest',
    ],
    right: 0,
    why: 'Saddle numbness and bladder trouble are red flags for pressure on the nerves at the base of the spine. They need urgent medical care.',
  },
  {
    ask: 'A test finds 80 of 100 athletes who have a condition. What is its sensitivity?',
    replies: ['20%', '8%', '80%', '100%'],
    right: 2,
    why: 'Sensitivity is true positives ÷ everyone who has the condition: 80 ÷ 100 = 80%.',
  },
];
