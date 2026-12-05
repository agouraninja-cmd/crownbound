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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'at202-5',
    title: 'Mechanisms and histories on real cases',
    minutes: 13,
    goals: [
      'Turn a mechanism of injury into a ranked list of suspects',
      'Ask the follow-up questions that catch a dangerous injury',
      'Write a history so another clinician can use it',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the order of the exam. This unit is practice on harder cases, until the steps are habit. Start with the story.',
        board: {
          title: 'AT 202 · Practice: reading the story',
          lines: [
            'Mechanism first: force + position = likely structure',
            'Then onset: how fast did it swell?',
            'Then the questions that catch the dangerous ones',
            'Then write it so someone else can follow',
          ],
        },
      },
      { say: 'In lesson one you asked the history. Now you learn to read it. A good clinician hears “she landed and it rolled” and already has a short list.' },
      {
        say: 'Here are the mechanisms you will meet most often. Learn the pairs. Force and position, then the structure that takes the load.',
        board: {
          title: 'Mechanism → first suspect',
          lines: [
            'Foot rolls inward: outer ankle ligaments (ATFL first)',
            'Plant, twist, no contact: ACL or meniscus',
            'Blow to outside of knee: MCL (inner ligament)',
            'Fall on the point of the shoulder: AC joint',
            'Arm up and back, forced outward: shoulder dislocation',
          ],
        },
      },
      { say: 'A suspect is not a diagnosis. It is where you point your hands first. You still test, compare, and keep the dangerous possibilities on the list.' },
      { say: 'Next, onset. A knee that swells within hours has probably bled inside the joint. One that puffs up the next morning is usually just irritated.' },
      {
        say: 'Now the questions that catch the dangerous ones. Ask them even when the injury looks small. Most answers will be no, and the one yes is the point.',
        board: {
          title: 'Ask these every time',
          lines: [
            'Any numbness, tingling or weakness?',
            'Did you hit your head, or feel dizzy or sick?',
            'Pain at night, a fever, or no injury at all?',
            'Could you put weight on it right away?',
            'Is there anything else that hurts?',
          ],
        },
      },
      { say: 'That last question matters. Athletes often name the joint that bothers them most, and not the one that is worst. A hurt wrist can hide a hurt elbow.' },
      {
        check: {
          ask: 'A hockey player says his shoulder hurts after a hard check into the boards. Before you test the shoulder, what is the best extra question?',
          replies: [
            'Do you have any pain in your neck, or numbness or tingling in the arm?',
            'What did you have for lunch?',
            'Do you like this rink?',
          ],
          right: 0,
          why: 'A hard hit can injure the neck, and neck injuries can send pain to the shoulder. You clear the neck first, and you never test around a possible neck injury.',
        },
      },
      {
        say: 'Three habits spoil histories. Anchoring: you decide in ten seconds and stop listening. Leading: you put words in the athlete’s mouth.',
      },
      {
        say: 'The third habit is skipping the awkward question. The cure for all three is to pause and name two other possibilities out loud before you test.',
        board: {
          title: 'Habits to break',
          lines: [
            'Anchoring: name two other possibilities first',
            'Leading: ask “where does it hurt?”, not “right here?”',
            'Skipping: use the same safety questions every time',
            'Writing: facts the athlete said, not your guess',
          ],
        },
      },
      {
        check: {
          ask: 'You ask a polite athlete, “That hurt on the outside, right?” and he says yes. What is wrong with the question?',
          replies: [
            'It is leading: a polite athlete may agree just to be helpful',
            'It is too long',
            'It asks about the wrong joint',
          ],
          right: 0,
          why: 'A question that suggests its own answer gets agreement, not information. Ask “Where does it hurt?” and let him point.',
        },
      },
      { say: 'Not every athlete rates pain the same way. A 6 for one is a 3 for another, so the change from visit to visit matters more than the number.' },
      { say: 'Track the pain number the same way each visit, and write it down with the date. A number you wrote beats a number you remember.' },
      {
        solve: {
          title: 'Is the pain really improving?',
          prompt: 'A sprained-ankle patient rates pain 8 out of 10 on day 1, 6 on day 3 and 3 on day 7. By what percent has her pain fallen from day 1 to day 7?',
          answer: 62.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Percent fall = (start − now) ÷ start × 100.',
            '(8 − 3) ÷ 8 = ?',
          ],
          solution: '8 − 3 = 5. 5 ÷ 8 = 0.625, so the pain has fallen 62.5%. A steady fall like this is what you expect when a sprain is healing on schedule.',
          after: 'A number you can compare beats "she seems better." Write it down every visit.',
        },
      },
      {
        lab: {
          title: 'Three stories, three guesses',
          at: 1,
          intro: 'Come to the treatment tables. Bea is going to tell you three short stories. For each, decide where your hands go first.',
          steps: [
            {
              do: 'Hear story one',
              see: 'Bea says she was tackled from the side, and her right knee was pushed inward while her foot stayed planted. Pain is on the inner side of the knee, and it swelled a little by evening.',
            },
            {
              do: 'Pick the first suspect',
              ask: 'A blow to the outer knee, pain on the inner side. Which structure goes first on your list?',
              replies: ['The MCL, the inner ligament', 'The Achilles tendon', 'The AC joint'],
              right: 0,
              why: 'A force pushing the knee inward stretches the inner ligament. Little swelling fits an MCL sprain, but you still test the other ligaments to be sure.',
            },
            {
              do: 'Hear story two',
              see: 'Bea says she dived for a ball and landed on the point of her left shoulder. There is a bump on top of the shoulder and it hurts to reach across her chest. Her arm is not numb.',
            },
            {
              do: 'Pick the first suspect',
              ask: 'A fall on the point of the shoulder, a bump on top, pain reaching across the chest. What is likely?',
              replies: ['An AC joint injury', 'A torn ACL', 'A high ankle sprain'],
              right: 0,
              why: 'A fall onto the point of the shoulder is the classic way to injure the AC joint, on top of the shoulder. You still ask about the neck, and refer if there is a clear deformity or numbness.',
            },
            {
              do: 'Hear story three',
              see: 'Bea says her calf has ached for two weeks, worse at night, and she cannot remember an injury. She also feels feverish. The calf is warm and a little swollen.',
            },
            {
              do: 'Decide what to do',
              ask: 'No injury, pain at night, warmth, swelling and a fever. What is the best plan?',
              replies: ['Tape it and let her train', 'Refer her to a physician the same day, because this may not be a sports injury', 'Give her more rest and ice for a month'],
              right: 1,
              why: 'Night pain, fever and warmth with no injury are warning signs of something other than a sprain, such as a blood clot or infection. An athletic trainer does not guess at these. She goes to a physician.',
            },
          ],
          record: 'In your own words: what in story three told you it was not a normal sports injury?',
          after: 'Two stories were a mechanism you could read. The third had no mechanism, and that was the clue.',
        },
      },
      {
        code: {
          title: 'Write the history in four sentences',
          kind: 'write',
          prompt: 'Bea twisted her left knee at practice. Write a four-sentence history for the physician: how it happened, when and how fast it swelled, a pop or giving way, and one thing you asked about numbness or past injury.',
          starter: 'Her knee hurts.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Says how it happened', uses: 'twist|plant|pivot|landed|cut|tackle|hit|rolled', flags: 'i' },
            { name: 'Gives timing or swelling', uses: 'swell|swollen|hour|minute|day|immediately|right away', flags: 'i' },
            { name: 'Mentions a pop or giving way', uses: 'pop|gave way|giving way|buckl|snap', flags: 'i' },
            { name: 'Mentions numbness or past injury', uses: 'numb|tingl|before|previous|prior|first time|never', flags: 'i' },
            { name: 'Facts, not a diagnosis', lacks: 'torn acl|definitely|certainly|for sure', flags: 'i' },
          ],
          hints: [
            'Open with the mechanism, then the timing: "She planted her left foot and twisted at practice, and the knee swelled within an hour."',
            'Add whether there was a pop or giving way, and one answer about numbness or a past injury. Keep to facts.',
          ],
          solution: 'She planted her left foot and twisted during a drill at practice. The knee swelled within an hour. She felt a pop and says the knee gave way when she tried to walk. She has no numbness and has never hurt this knee before.',
          review: 'Four short sentences: mechanism, onset, a pop or giving way, and a nerve or past-injury answer. Facts only; no diagnosis.',
          after: 'That paragraph is what the next clinician needs. Notice that it says what she reported, not what you guess.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you ask about the neck and past injuries even when the athlete only complains about one joint?',
          look: ['refer', 'miss', 'neck', 'before', 'worse'],
          model: 'Pain can come from somewhere else, such as the neck, and an old injury changes what a new finding means. Asking the standard questions every time keeps you from missing the dangerous one.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Read the mechanism, ask the safety questions, write what you heard. That is the history you will use for the rest of the course.' },
    ],
    recap: [
      'A mechanism of injury points at a first suspect: an inward ankle roll, a plant-and-twist, a blow to the outer knee, a fall on the shoulder.',
      'Ask the safety questions every time: numbness, head injury, night pain or fever, weight-bearing, anything else that hurts.',
      'Beat anchoring by naming two other possibilities before you test.',
      'Write a history as facts the athlete reported, not as a diagnosis.',
    ],
    words: [
      { term: 'anchoring', means: 'deciding too early and ignoring facts that do not fit' },
      { term: 'leading question', means: 'a question that suggests the answer you want' },
      { term: 'red flag', means: 'a warning sign that the problem may be serious' },
      { term: 'hemarthrosis', means: 'bleeding inside a joint, which causes fast swelling' },
    ],
    homework: {
      deed: 'Write three mechanism-to-suspect cards from real injuries',
      how: '1. Ask three people (friends, teammates, family) about an injury they had, or pick three from sports news.\n2. For each, write on an index card: how it happened, how fast it swelled, and your first suspect plus two other possibilities.\n3. On the back of each, list two safety questions you would ask.\n4. Keep the three cards. You are practicing reading stories, not diagnosing anyone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'at202-6',
    title: 'Measuring motion and strength',
    minutes: 14,
    goals: [
      'Measure joint range of motion with a goniometer and record it',
      'Grade strength on the 0 to 5 scale',
      'Compare the sides with a deficit percent and a limb symmetry index',
    ],
    steps: [
      {
        say: 'After touch comes movement, and movement is where you get numbers. Numbers are what let you say, a week later, whether the athlete is better.',
        board: {
          title: 'AT 202 · Practice: motion and strength',
          lines: [
            'Active motion: the athlete moves it',
            'Passive motion: you move it, and feel the end',
            'Measure with a goniometer, in degrees',
            'Strength graded 0 to 5; compare both sides',
          ],
        },
      },
      { say: 'Always start with active motion. Ask the athlete to move the joint through its range. If he cannot, or it hurts, you have learned something.' },
      { say: 'Then passive motion. You move the joint gently and feel the end feel, the way the movement stops. A normal end feel says nothing is blocking it.' },
      {
        say: 'End feel comes in types. Bony is hard. Capsular is firm, like stretching leather. Soft is flesh meeting flesh. Empty is a worry.',
        board: {
          title: 'End feel',
          lines: [
            'Bony: hard stop, like a door hitting its frame',
            'Capsular: firm, a little give, like stretching leather',
            'Soft: flesh meeting flesh, such as the back of a bent knee',
            'Empty: the athlete stops you from pain, not a block',
            'Never push through pain to find the end',
          ],
        },
      },
      { say: 'An empty end feel means pain stops the motion before the joint does. That is a stop sign, not a challenge. Back off and think about why it hurts.' },
      {
        say: 'A goniometer is a protractor with two arms. Center it on the joint’s axis, one arm on the fixed bone, one on the moving bone. Read it at the end.',
        board: {
          title: 'Using a goniometer',
          lines: [
            'Center over the joint’s axis (a bony landmark)',
            'Fixed arm along the still bone',
            'Moving arm along the moving bone',
            'Same position, same landmarks, both sides',
            'Record: side, motion, degrees, and pain at the end',
          ],
        },
      },
      { say: 'Rough healthy ranges help you spot the odd one out. The knee bends to about 135 to 145 degrees. The ankle goes up about 20 and down about 45 to 50.' },
      { say: 'The shoulder lifts forward about 180 degrees, and turns outward about 90 and inward about 70. Throwers often gain turn outward and lose turn inward.' },
      {
        say: 'Books give averages, but the best comparison is the athlete’s own other side. A stiff joint on the left means little if the right is the same.',
      },
      {
        check: {
          ask: 'A swimmer’s injured shoulder turns outward 70 degrees and the other shoulder 100. A book says normal is about 90. How should you read it?',
          replies: [
            'It is normal because the book says about 90',
            'It is 30 degrees less than her own other side, so note a deficit and keep tracking it',
            'It is impossible; the goniometer is broken',
          ],
          right: 1,
          why: 'Her own other side is the best standard, because athletes differ. The 30-degree difference is a finding worth recording and rechecking, whatever the book average.',
        },
      },
      {
        say: 'Strength is graded 0 to 5. Three is the hinge: full range against gravity, but the athlete cannot take any added resistance.',
        board: {
          title: 'Strength grades (0–5)',
          lines: [
            '0: no muscle contraction at all',
            '1: a flicker you can see or feel, no movement',
            '2: moves with gravity out of the way',
            '3: full range against gravity, no added resistance',
            '4: against some resistance · 5: against full resistance',
          ],
        },
      },
      { say: 'To test strength, steady the joint above, add your push slowly, and compare with the other side. Weakness with sharp pain needs another look.' },
      {
        check: {
          ask: 'An athlete lifts her leg straight up against gravity but cannot hold it against any push from you. What grade is that?',
          replies: ['2', '3', '4'],
          right: 1,
          why: 'Grade 3 is full range against gravity with no added resistance. Grade 4 would hold against some push, and grade 2 moves only with gravity out of the way.',
        },
      },
      {
        solve: {
          title: 'Range-of-motion deficit',
          prompt: 'After surgery, an athlete’s knee bends to 112 degrees, and the uninjured knee bends to 140. What percent of the good side’s bend has been lost?',
          answer: 20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Deficit percent = (good − injured) ÷ good × 100.',
            '140 − 112 = 28. Then 28 ÷ 140 = ?',
          ],
          solution: '140 − 112 = 28 degrees. 28 ÷ 140 = 0.20, so the deficit is 20%. Repeating the same measure each visit shows whether the knee is gaining motion.',
        },
      },
      {
        solve: {
          title: 'Limb symmetry index',
          prompt: 'In a single-leg hop test, the injured leg hops 150 cm and the uninjured leg 200 cm. What is the limb symmetry index, injured as a percent of uninjured?',
          answer: 75,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Limb symmetry index = injured ÷ uninjured × 100.',
            '150 ÷ 200 = ?',
          ],
          solution: '150 ÷ 200 = 0.75, so the index is 75%. The injured leg does three quarters of what the good leg does. Many programs want about 90% or more before a return to full play, but the physician and your rehab plan decide.',
          after: 'You will use this index again when you plan a return to play in your next course.',
        },
      },
      {
        lab: {
          title: 'Measure Bea’s knee',
          at: 1,
          intro: 'Come to the treatment tables. Bea is recovering from a knee sprain. We will measure her motion the way we would chart it.',
          steps: [
            {
              do: 'Check the good knee first',
              see: 'You set the goniometer on her left knee: center at the outer knee joint, one arm along the thigh, one along the shin. She bends it to 138 degrees.',
            },
            {
              do: 'Measure the injured knee',
              see: 'On the right knee, with the same landmarks, she bends to 124 degrees and says it feels tight at the end, a 3 out of 10.',
            },
            {
              do: 'Read the end feel',
              ask: 'Bea stops at 124 because of tightness. You gently press and the end feels firm, like stretching leather. What does this suggest?',
              replies: ['A bony block', 'A capsular, firm stop from stiffness and swelling', 'An empty end feel'],
              right: 1,
              why: 'A firm, leathery stop with tightness is the capsular end feel of a stiff joint. A hard bony stop would suggest a block inside the joint, and an empty feel would mean pain stops her.',
            },
            {
              do: 'Compare the sides',
              ask: 'Left 138, right 124. What is the deficit in degrees?',
              replies: ['14 degrees', '262 degrees', '124 degrees'],
              right: 0,
              why: 'Subtract the injured side from the good side: 138 − 124 = 14 degrees. About 10% of the good side. Record both numbers and the date.',
            },
            {
              do: 'Chart it',
              see: 'You write: "R knee flexion 124°, L 138°, firm end feel, tightness 3/10, 4 Dec." Next week the same lines will show whether it is better.',
            },
          ],
          record: 'In your own words: why does it matter to use the same landmarks and the same position each visit?',
          after: 'A measurement is only useful if the next person can repeat it. Same landmarks, same position, same time of day if you can.',
        },
      },
      {
        note: {
          prompt: 'Write the steps for using a goniometer on one joint, in your own words, as a card for your kit.',
          example: 'Center on the joint axis, fixed arm along the still bone, moving arm along the moving bone, read at the end, both sides, record degrees.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Measure the same way every time, compare to the athlete’s own other side, and write the numbers down. That is how progress becomes visible.' },
    ],
    recap: [
      'Test active motion first, then passive motion and its end feel. Never push through pain to find the end.',
      'Use a goniometer on the same landmarks and the same position each time, and measure both sides.',
      'Strength is graded 0 to 5: grade 3 is full range against gravity with no resistance.',
      'Deficit percent is (good − injured) ÷ good × 100. Limb symmetry index is injured ÷ uninjured × 100.',
    ],
    words: [
      { term: 'goniometer', means: 'a protractor-like tool for measuring joint angles' },
      { term: 'range of motion', means: 'how far a joint can move, in degrees' },
      { term: 'end feel', means: 'the way a joint’s movement ends when you move it gently' },
      { term: 'limb symmetry index', means: 'the injured side as a percent of the uninjured side' },
      { term: 'manual muscle test', means: 'a strength grade from 0 to 5, done by hand' },
    ],
    homework: {
      deed: 'Measure your own ankle and shoulder motion on both sides',
      how: '1. Use a free goniometer app on a phone, or print a protractor.\n2. Lying down, tilt a friend’s or your own foot up as far as is comfortable and read the angle. Do both sides.\n3. Lift your arm forward as far as is comfortable and read the angle. Do both sides.\n4. Write the four numbers, the difference between sides, and what you would do differently next time. Only move to comfortable ends; stop if anything hurts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'at202-7',
    title: 'Ankle and knee on harder cases',
    minutes: 14,
    goals: [
      'Apply the Ottawa knee rules and the ankle rules to fresh cases',
      'Choose the right ankle and knee tests and read their results',
      'Name the mistakes that cause a missed knee or ankle injury',
    ],
    steps: [
      {
        say: 'You know the tests. Now the cases get messier. Real athletes guard, swell and hurt in two places. Let us practice reading the results.',
        board: {
          title: 'AT 202 · Practice: ankle and knee',
          lines: [
            'Rules first: does it need an X-ray?',
            'Then the ligament tests, good side first',
            'Then read the result, and the athlete’s guarding',
            'Then decide: treat, limit, or refer',
          ],
        },
      },
      {
        say: 'Rules first. The Ottawa knee rules ask five questions. A yes to any one of them means a knee X-ray, as long as the knee is injured.',
        board: {
          title: 'Ottawa knee rules',
          lines: [
            'Age 55 or older',
            'Tenderness at the head of the fibula',
            'Isolated tenderness of the kneecap',
            'Cannot bend the knee to 90 degrees',
            'Cannot bear weight: four steps at injury and now',
          ],
        },
      },
      { say: 'Like the ankle rules, these catch almost every fracture, so a fracture is unlikely when none apply. They do not tell you which ligament is torn.' },
      { say: 'The Ottawa rules cover bones. Everything after them is about ligaments, and ligaments are about one thing: does the joint stay stable?' },
      {
        solve: {
          title: 'Does his knee need an X-ray?',
          prompt: 'A 19-year-old twisted his knee. The kneecap is not tender, and the head of the fibula is not tender. He can bend to 100 degrees and walk four steps. By the Ottawa knee rules, does he need an X-ray? Answer yes or no.',
          answer: 'no',
          accept: ['n'],
          hints: [
            'Check each rule: age, fibula head, kneecap, bend to 90, four steps.',
            'None of the five is positive, so what is the answer?',
          ],
          solution: 'He is under 55, has no tenderness at the fibula head or kneecap, bends past 90 degrees and can walk. None of the rules is positive, so no X-ray is needed by these rules. You still examine the ligaments.',
          after: 'No does not mean healthy. It means a fracture is unlikely, so you go on to test the ligaments.',
        },
      },
      {
        say: 'Now the ankle: three tests, three questions. Does the foot slide forward? Does it open sideways? Does a squeeze hurt above the joint?',
        board: {
          title: 'Ankle tests: what each asks',
          lines: [
            'Anterior drawer: the ATFL, foot sliding forward',
            'Talar tilt (inversion): the CFL and ATFL, joint opening',
            'Squeeze test: the syndesmosis, pain above the ankle',
            'External rotation test: the syndesmosis, with a turn',
            'Always test the good ankle first',
          ],
        },
      },
      { say: 'Swelling and pain make the ankle tests unreliable in the first few days. Many clinicians retest after four or five days, when guarding eases.' },
      {
        say: 'The knee has a similar trap. Right after a tear, the hamstrings tighten and hold the shin still. A drawer test then looks normal when the ACL is torn.',
      },
      {
        say: 'That is why the Lachman suits a fresh knee. The knee is nearly straight, so the hamstrings hold the shin back less. Grade the end: firm, soft or none.',
      },
      {
        check: {
          ask: 'An hour after a plant-and-twist, a knee has swelled and the anterior drawer feels firm. The Lachman is soft. Which result do you trust more?',
          replies: [
            'The drawer, because it feels firm',
            'The Lachman, since guarding can hide a torn ACL in a drawer test',
            'Neither, because swelling means nothing is torn',
          ],
          right: 1,
          why: 'Tight hamstrings and swelling make a drawer test look falsely normal in a fresh injury. A soft Lachman is more reliable, and you refer.',
        },
      },
      { say: 'A firm stop on a drawer or Lachman test is reassuring. A soft stop, compared with the other side, is the finding that earns a referral.' },
      { say: 'Stability is the question under every test. Hold that thought as you read the three results on the board, and write each one as you go.' },
      {
        lab: {
          title: 'Read the knee and ankle results',
          at: 0,
          intro: 'Come to the demonstration table. Three tests are laid out on the board. For each result, say what it means and what you do next.',
          steps: [
            {
              do: 'Read result one',
              see: 'A rugby player, 24, planted and twisted. The knee is swollen. Lachman: the shin slides far with a soft stop, compared with a firm stop on the other knee. He cannot fully straighten the knee.',
            },
            {
              do: 'Decide on result one',
              ask: 'A soft Lachman and a knee that will not straighten. What is the plan?',
              replies: ['Brace it and send him back', 'Stop play, protect the knee, and refer urgently', 'Wait a month and retest'],
              right: 1,
              why: 'A likely ACL tear with a knee that will not straighten, which may be a locked meniscus, is an urgent referral. He does not play, and he may need crutches.',
            },
            {
              do: 'Read result two',
              see: 'A dancer, 20, rolled her ankle two days ago. Ottawa rules are negative. The anterior drawer shows a little more slide than the other side, with a firm stop. The squeeze test is painless.',
            },
            {
              do: 'Grade result two',
              ask: 'A small extra slide with a firm stop, and negative Ottawa and squeeze tests. What is the most likely picture?',
              replies: ['A complete ankle ligament tear', 'A mild or moderate outer ligament sprain, with no fracture or high ankle signs', 'A broken ankle'],
              right: 1,
              why: 'A firm stop means the ligament is stretched or partly torn, not gone. The negative rules make a fracture unlikely and the painless squeeze points away from the high ankle.',
            },
            {
              do: 'Read result three',
              see: 'A basketball player, 17, stepped on a foot and has pain above the ankle. The outer ligaments feel fine, but the squeeze test hurts, and she cannot push off on her toes.',
            },
            {
              do: 'Decide on result three',
              ask: 'Squeeze hurts above the ankle and she cannot push off. What do you do?',
              replies: ['Treat it as a routine sprain', 'Protect it and refer, since a high ankle sprain may be unstable', 'Ask her to run a few laps and see'],
              right: 1,
              why: 'The squeeze test points at the syndesmosis, which heals slowly and is sometimes unstable enough to need surgery. She needs a physician before she runs.',
            },
          ],
          record: 'In your own words: which of the three results made you most sure to refer, and what was the one finding that decided it?',
          after: 'You read three results and chose three plans. Each plan came from what the test said about stability, not from pain alone.',
        },
      },
      {
        check: {
          ask: 'You test the injured knee before the good one, so you can find the problem fast. What is wrong with that?',
          replies: [
            'Nothing; speed matters most',
            'You lose your normal, and an anxious athlete tenses up, hiding what you want to feel',
            'The good knee will be cross-contaminated',
          ],
          right: 1,
          why: 'The good side shows you what normal is for that athlete and relaxes them. Without it, a normal laxity can look like an injury.',
        },
      },
      {
        say: 'Last, the mistakes that miss injuries. The board lists the five most common. Learn them, and check yourself against them every time.',
        board: {
          title: 'Mistakes that miss injuries',
          lines: [
            'Pushing through pain and guarding',
            'Trusting one test: use a cluster, with history',
            'Not clearing the joint above and below',
            'Not comparing with the other side',
            'Skipping the rules that say "X-ray"',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the five Ottawa knee questions in your own words, as a card for your kit.',
          example: 'Age 55 or older? Tender at the fibula head? Tender on the kneecap alone? Cannot bend to 90? Cannot take four steps? Any yes: X-ray.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Rules first, good side first, a cluster of findings, and the plan that matches how stable the joint is. That is how you stay accurate.' },
    ],
    recap: [
      'Ottawa knee rules: age 55 or older, fibula head or kneecap tenderness, cannot bend to 90, cannot bear weight. Any yes means an X-ray.',
      'Ankle drawer and talar tilt check the outer ligaments; the squeeze test checks the high ankle.',
      'Guarding and swelling can hide a torn ligament. The Lachman is the better test for a fresh knee.',
      'Do not trust one test. Test the good side first and clear the joints above and below.',
    ],
    words: [
      { term: 'Ottawa knee rules', means: 'a checklist that says when an injured knee needs an X-ray' },
      { term: 'anterior drawer', means: 'an ankle or knee test that draws the foot or shin forward' },
      { term: 'talar tilt', means: 'an ankle test that tips the foot inward to check the outer ligaments' },
      { term: 'guarding', means: 'muscles tightening to protect a hurt joint, which can hide a finding' },
      { term: 'cluster', means: 'several findings used together, since no one test is enough' },
    ],
    homework: {
      deed: 'Run three written knee and ankle cases through the Ottawa rules',
      how: '1. Write three made-up cases on index cards: two knee, one ankle, each with age, which spots are tender, whether he can walk four steps, and how far the knee bends.\n2. On the back, write whether the Ottawa rules say "X-ray" or "not needed," and which rule decided it.\n3. Trade cards with a friend and check each other’s answers.\n4. Keep the cards for your playbook. No real person is being examined.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'at202-8',
    title: 'Shoulder and spine on harder cases',
    minutes: 14,
    goals: [
      'Sort shoulder complaints into cuff, instability or AC joint',
      'Use clusters of tests instead of a single test',
      'Know when a neck or back injury stops the exam and starts a referral',
    ],
    steps: [
      {
        say: 'The shoulder and spine are where beginners slip. The shoulder has many tests and many lookalikes, and the neck can fool you. Today is about sorting.',
        board: {
          title: 'AT 202 · Practice: shoulder and spine',
          lines: [
            'Sort the shoulder: cuff, instability, or AC joint',
            'Use a cluster of tests, not one',
            'Clear the neck before you test the shoulder',
            'Spine: stop at the red flags',
          ],
        },
      },
      {
        say: 'Three groups cover most sports shoulders. The cuff hurts lifting the arm. Instability feels like slipping. The AC joint hurts on top.',
        board: {
          title: 'Sort the shoulder',
          lines: [
            'Cuff: pain lifting overhead, weak, painful arc',
            'Instability: slipping, apprehension, a past dislocation',
            'AC joint: tender on top, hurts reaching across',
            'Biceps: pain at the front, with lifting or throwing',
            'Neck: pain spreads below the elbow, with tingling',
          ],
        },
      },
      { say: 'No test is perfect, so use clusters. If Hawkins-Kennedy, Neer and a painful arc all agree, impingement is more likely than any one says.' },
      {
        say: 'In the empty can test he lifts both arms, thumbs down, against your push. Pain or weakness points at the supraspinatus.',
      },
      { say: 'In a drop arm test you raise his arm out to the side and ask him to lower it slowly. If it drops or jerks, a large cuff tear is possible.' },
      {
        check: {
          ask: 'A pitcher’s arm drops suddenly when he is asked to lower it slowly from the side, and he cannot lift it well. What should you consider?',
          replies: [
            'A large rotator cuff tear, which needs a physician',
            'He is tired, so rest a day',
            'An AC joint separation only',
          ],
          right: 0,
          why: 'A drop arm that falls suddenly points at a large cuff tear. It needs a physician and imaging, not a day of rest.',
        },
      },
      {
        say: 'For instability, the apprehension test puts the arm up and out and turns it outward. If he looks scared, it is positive. Stop; never force it.',
      },
      {
        say: 'Relocation follows: push back on the upper arm. If the fear eases, that pair of findings points at a loose front of the shoulder.',
      },
      {
        say: 'Now the neck. A shoulder complaint with pain that spreads below the elbow, or with tingling, may be coming from the neck. Clear the neck first.',
        board: {
          title: 'Neck before shoulder',
          lines: [
            'Ask: neck pain, numbness, tingling, both arms?',
            'Look and touch the neck: midline tenderness?',
            'After a hard hit with midline pain: STOP, call for help',
            'Only if clear: gentle active motion of the neck',
            'Nerve screen: strength, feeling, reflexes, both sides',
          ],
        },
      },
      {
        say: 'In the straight leg raise, lift his straight leg as he lies on his back. Pain shooting down the leg at 30 to 70 degrees suggests nerve irritation.',
      },
      {
        solve: {
          title: 'Straight leg raise',
          prompt: 'Lifting a gymnast’s straight right leg, pain shoots down the back of the leg at 45 degrees. Is the straight leg raise positive for nerve irritation? Answer yes or no.',
          answer: 'yes',
          accept: ['y'],
          hints: [
            'The test is positive when it reproduces leg pain, typically between 30 and 70 degrees.',
            'Is 45 degrees inside that range, and does the pain travel down the leg?',
          ],
          solution: 'Pain shooting down the leg at 45 degrees is within the 30 to 70 degree window, so the test is positive. It suggests a nerve root is irritated, often from a disc. A physician decides what comes next.',
          after: 'Back pain only in the back is much more common. Pain that travels down the leg is the sign to note and refer.',
        },
      },
      {
        say: 'A back or neck screen needs only a few things at the sideline. Do them in this order, and stop at the first red flag.',
        board: {
          title: 'Spine screen at the sideline',
          lines: [
            'Ask: neck or back pain, numbness, weakness, bladder change',
            'Look at posture, and ask him to walk',
            'Touch the middle of the spine: tender on the bone?',
            'Screen strength, feeling and reflexes in arms or legs',
            'Any red flag: stop, protect the spine, call for help',
          ],
        },
      },
      {
        check: {
          ask: 'A wrestler has shoulder pain that runs down to the fingers with tingling, after a hard throw to the mat. What is the best first move?',
          replies: [
            'Test his shoulder strength hard',
            'Treat it as a possible neck injury until cleared: keep him still and get medical help',
            'Have him roll the shoulder to loosen it',
          ],
          right: 1,
          why: 'Pain and tingling to the fingers after a hard throw can mean a neck injury. He stays still and gets medical help before anyone tests the shoulder.',
        },
      },
      { say: 'Remember unit one: no test is perfect, and a cluster beats a lone test. Hold that as you sort the three athletes in the lab.' },
      {
        lab: {
          title: 'Sort Bea’s shoulders',
          at: 1,
          intro: 'Come to the treatment tables. Three athletes present with shoulder trouble. For each, decide which group it belongs to and what you do first.',
          steps: [
            {
              do: 'Meet the first athlete',
              see: 'A swimmer, 16, has a pinch at the front of her shoulder when she raises her arm. Neer and Hawkins-Kennedy are both positive, there is a painful arc in the middle of the lift, and the neck is clear.',
            },
            {
              do: 'Sort the first',
              ask: 'A painful arc and two positive pinch tests, with a clear neck. Which group?',
              replies: ['Cuff impingement', 'AC joint', 'Neck referral'],
              right: 0,
              why: 'Pain with the arm raised, a painful arc and two positive pinch tests form a cluster that points at cuff impingement. A clear neck keeps you from chasing the wrong region.',
            },
            {
              do: 'Meet the second athlete',
              see: 'A football lineman, 20, had his arm forced back and out in a tackle. He says it popped out and back in. Now he is afraid to lift his arm, and the apprehension test makes him tense and pull away.',
            },
            {
              do: 'Decide for the second',
              ask: 'A shoulder that popped out and in, and a positive apprehension test. What is the plan?',
              replies: ['Tape it and let him play', 'Sling for comfort, no play, refer to the team physician', 'Strengthen it with heavy lifting now'],
              right: 1,
              why: 'A shoulder that has dislocated, even if it went back in, can be damaged. He needs a physician, and he does not play until cleared.',
            },
            {
              do: 'Meet the third athlete',
              see: 'A cyclist, 28, fell and has pain across the top of the shoulder with a visible bump. Reaching across the chest is the most painful movement, and his hand tingles.',
            },
            {
              do: 'Choose the first action',
              ask: 'A bump on top and a tingling hand after a fall. What do you do first?',
              replies: ['Treat it as a simple bruise', 'Check neck and nerves, protect the arm and refer: a tingling hand is a warning', 'Have him test his own strength'],
              right: 1,
              why: 'A tingling hand after a fall may mean nerve or neck involvement. Check the neck and the nerve screen, protect the arm and send him to a physician, as a bump on the AC joint can also be a fracture.',
            },
          ],
          record: 'In your own words: which clue sent the cyclist to a physician, and which clue sorted the swimmer?',
          after: 'Group first, test second, refer when a clue says it is more than the group. That is the habit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you clear the neck before testing a shoulder, and what is a cluster of tests?',
          look: ['neck', 'refer', 'cluster', 'together', 'more reliable'],
          model: 'Pain and tingling can come from the neck, so you check it first so you do not chase the wrong region. A cluster means using several findings together, which is more reliable than any single test.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Sort the shoulder, cluster the tests, clear the neck and stop at the red flags. Next unit, we leave the classroom and go to work.' },
    ],
    recap: [
      'Sort a shoulder complaint into cuff, instability, AC joint, biceps or neck referral before you test.',
      'Use clusters: several positive tests together are more reliable than any one.',
      'Clear the neck first when pain spreads below the elbow, or tingling or numbness shows up.',
      'A positive straight leg raise, between about 30 and 70 degrees, suggests nerve root irritation and a referral.',
    ],
    words: [
      { term: 'impingement', means: 'cuff tendons pinched under the bony roof of the shoulder' },
      { term: 'painful arc', means: 'pain in the middle of lifting the arm, easing at the top' },
      { term: 'apprehension', means: 'the fear an athlete shows when a loose shoulder is put in a risky position' },
      { term: 'straight leg raise', means: 'a test that lifts the straight leg to see if it brings nerve pain down the leg' },
      { term: 'radiating pain', means: 'pain that spreads along the path of a nerve' },
    ],
    homework: {
      deed: 'Make a one-page shoulder sorting sheet',
      how: '1. On one page, make four columns: cuff, instability, AC joint, neck referral.\n2. Under each, list the clues from today: how it feels, which tests point at it, and the one warning sign for it.\n3. Add a bottom line: "stop and refer if..." with three red flags.\n4. Check it against the OrthoInfo page on shoulder problems and fix any mistake. Keep the page for your playbook.',
      link: 'https://orthoinfo.aaos.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'at202-9',
    title: 'The sideline evaluation on game night',
    minutes: 14,
    goals: [
      'Run the first minutes of an on-field injury, from the plan to the handoff',
      'Decide between spine precautions and a sideline exam',
      'Report an injury to a physician in the SBAR format',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Our first case is Friday night, a home football game, second quarter, and a player is down on the field.',
        board: {
          title: 'AT 202 · On the Job: game night',
          lines: [
            'Before the game: the emergency action plan (EAP)',
            'On the field: scene, talk, spine or no spine',
            'On the sideline: the exam you know, in order',
            'After: a call to the physician in SBAR',
          ],
        },
      },
      { say: 'The work for this started on Wednesday. Before any game, an athletic trainer walks the venue and checks the emergency action plan.' },
      {
        say: 'An EAP is a written plan for the worst day. Everybody on staff knows it, and it is posted where they can see it.',
        board: {
          title: 'The emergency action plan',
          lines: [
            'Who is in charge, and who calls 911',
            'The address and the gate the ambulance uses',
            'Where the AED is, and who fetches it',
            'The route out, and a person to hold the gate open',
            'Phone numbers, checked before the game',
          ],
        },
      },
      { say: 'Now the whistle. A player, number 22, is down holding his left knee. You walk, then run, to him. First look: is the scene safe, and is he awake?' },
      { say: 'Talk to him. If he answers clearly, ask the deciding questions: neck pain, numbness or tingling, and can he feel and move his hands and feet?' },
      {
        say: 'Any neck pain, any numbness, any loss of consciousness, and you are in spine mode. Nobody moves him until help arrives.',
        board: {
          title: 'Spine mode',
          lines: [
            'Unconscious, neck pain, or numbness: spine precautions',
            'Hold the head still; keep the helmet and pads on',
            'Remove only the face mask, if you must reach his airway',
            'Call 911 right away; send for the AED',
            'Stay with him. Breathing comes first.',
          ],
        },
      },
      {
        check: {
          ask: 'A football player is face down, awake, and says his neck hurts and his hands tingle. What do you do?',
          replies: [
            'Roll him over so he can sit up',
            'Keep him still with spine precautions, and call for emergency help',
            'Help him walk to the sideline',
          ],
          right: 1,
          why: 'Neck pain with tingling is a possible spine injury. He stays still, the helmet stays on, and you call 911. Moving him could make an injury worse.',
        },
      },
      { say: 'Number 22 says no neck pain, and he moves everything. He grips his knee and says it popped. So this is a knee. Time for the sideline.' },
      { say: 'With help, he comes off. Note the time: 7:42. A time you write down is worth more than a time you remember, and the physician will ask.' },
      {
        say: 'On the sideline you run the exam from unit one, in order. History, look, touch, then the tests. This time with a crowd and a clock.',
        board: {
          title: 'The sideline kit',
          lines: [
            'Tape, scissors, cold packs, wraps',
            'Splints, crutches, a sling',
            'An AED and a pocket mask, close by',
            'Gloves, a notebook, a pen that works in the cold',
            'Phone with the physician’s number',
          ],
        },
      },
      { say: 'Keep your voice low and steady on the sideline. A calm trainer calms the athlete, the crowd and the coach, and a calm athlete tells you more.' },
      {
        lab: {
          title: 'Number 22’s knee',
          at: 0,
          intro: 'Come to the demonstration table. We will run Number 22’s sideline exam together, in order.',
          steps: [
            {
              do: 'Take the history',
              see: 'He planted his left foot, twisted, and felt a pop. The knee swelled in a few minutes. It gave way when he tried to jog. He has not hurt this knee before.',
            },
            {
              do: 'Look and touch',
              see: 'The knee is swollen and he cannot straighten it fully. The joint line is tender. The kneecap and the head of the fibula are not tender.',
            },
            {
              do: 'Run the rules and test',
              ask: 'A fresh swollen knee with a pop. Which test do you trust most for the ACL, and why?',
              replies: ['The Lachman, because guarding hides less', 'A deep squat', 'A hop on the leg'],
              right: 0,
              why: 'The Lachman works best on a fresh knee. A squat or hop would stress a possibly torn knee and could cause more damage.',
            },
            {
              do: 'Read the result',
              see: 'Lachman: the shin slides far with a soft stop, more than on his right knee. You do not push for more tests.',
            },
            {
              do: 'Decide who plays',
              ask: 'He wants to go back in. The coach is looking at you. What is your decision?',
              replies: ['He sits out; crutches; he sees the team physician', 'One more series, then recheck', 'He plays if he wears a brace'],
              right: 0,
              why: 'A likely ACL tear in a knee that will not straighten is out for the game and referred. The decision is yours and the physician’s, not the coach’s or the player’s.',
            },
          ],
          record: 'In your own words: what did you do first, and why did you not keep testing once the Lachman was soft?',
          after: 'You stopped when you had enough to protect him. The sideline is for deciding, not for a full diagnosis.',
        },
      },
      {
        say: 'Now the handoff. Call the team physician with SBAR: Situation, Background, Assessment, Recommendation. It is short, so a busy doctor can act.',
        board: {
          title: 'SBAR',
          lines: [
            'S: who, what happened, when',
            'B: history, past injuries, what you found',
            'A: what you think it is, and how serious',
            'R: what you want: a visit, imaging, a time',
            'Read it back; write down what the physician says',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs under the “R” of an SBAR call?',
          replies: [
            '“He planted and twisted at 7:42.”',
            '“I suspect an ACL tear; he cannot straighten the knee.”',
            '“Can you see him tomorrow for imaging? He is on crutches.”',
          ],
          right: 2,
          why: 'The R is the request: a visit, a test, a time. The first line is the situation, and the second is the assessment.',
        },
      },
      {
        code: {
          title: 'Write the SBAR for Number 22',
          kind: 'write',
          prompt: 'Write a short SBAR message to the team physician about Number 22’s knee. Use the four labels, each starting a line.',
          starter: 'Number 22 hurt his knee.',
          tests: [
            { name: 'Has a Situation line', uses: 'situation', flags: 'i' },
            { name: 'Has a Background line', uses: 'background', flags: 'i' },
            { name: 'Has an Assessment line', uses: 'assessment', flags: 'i' },
            { name: 'Has a Recommendation line', uses: 'recommendation', flags: 'i' },
            { name: 'Mentions the time or the mechanism', uses: '7:42|twist|planted|pop', flags: 'i' },
            { name: 'Asks for a visit or imaging', uses: 'imaging|mri|x-ray|see him|visit|appointment|evaluat', flags: 'i' },
            { name: 'Between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with “Situation:” and say who, what and when.',
            'Under Background give what you found; under Assessment what you suspect; under Recommendation what you want the physician to do.',
          ],
          solution: 'Situation: Number 22 hurt his left knee at 7:42 tonight and is on the sideline on crutches.\nBackground: He planted and twisted, felt a pop, and the knee swelled within minutes. He cannot fully straighten it. No past injury to this knee.\nAssessment: The Lachman is soft. I suspect a serious ligament injury, perhaps the ACL.\nRecommendation: Can you see him tomorrow for imaging? He is out for the game and on crutches.',
          review: 'The four SBAR labels in order; the mechanism, time and findings; an assessment that says suspect, not certain; a clear request.',
          after: 'That message takes a minute to say, and the physician can act on it at once.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an athletic trainer decide who plays, instead of the coach or the athlete?',
          look: ['health', 'pressure', 'trained', 'safe', 'decide'],
          model: 'The trainer is trained to judge injuries and is not under pressure to win. A coach or an athlete may want to play, so the health decision belongs to the person responsible for health.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A plan before the game, spine mode when in doubt, an in-order exam, and a clear SBAR call. That is a good night of work.' },
    ],
    recap: [
      'An emergency action plan names who calls 911, the gate, the AED and the route, and is checked before every game.',
      'Neck pain, numbness or unconsciousness means spine precautions: stay still, keep the helmet on, call 911.',
      'On the sideline use the same ordered exam, note the time, and decide to stop when you have enough to protect the athlete.',
      'Report with SBAR: situation, background, assessment, recommendation.',
    ],
    words: [
      { term: 'emergency action plan', means: 'a written plan for who does what in an emergency at a venue' },
      { term: 'SBAR', means: 'a short report format: situation, background, assessment, recommendation' },
      { term: 'spine precautions', means: 'keeping an injured athlete still to protect the neck and back' },
      { term: 'secondary exam', means: 'the detailed exam done after the first minutes, once the athlete is stable' },
    ],
    homework: {
      deed: 'Find the nearest AED and write a one-page emergency plan',
      how: '1. At your gym, school or field, ask staff where the AED is. Photograph it, and write down its location.\n2. Find the address a caller would give, and the best gate for an ambulance.\n3. On one page, write: who calls 911, who fetches the AED, who opens the gate, and the address.\n4. Show it to a coach or staff member and ask what you missed. Fix it. Keep the page.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'at202-10',
    title: 'Writing the SOAP note',
    minutes: 13,
    goals: [
      'Sort findings into the four parts of a SOAP note',
      'Write objective findings as measurements, not opinions',
      'Keep a record that is honest, dated and private',
    ],
    steps: [
      {
        say: 'Number 22 sees the physician again on Wednesday. On Monday he is in the Treatment Room, and you have to write the visit. Welcome to the SOAP note.',
        board: {
          title: 'AT 202 · On the Job: the SOAP note',
          lines: [
            'S: Subjective, what the athlete tells you',
            'O: Objective, what you see and measure',
            'A: Assessment, what you think it means',
            'P: Plan, what happens next',
          ],
        },
      },
      { say: 'The note is not paperwork for its own sake. If another clinician takes over, the note is what they have. If anything goes wrong, it is your proof.' },
      {
        say: 'Subjective is the athlete’s words, in his voice, and his pain score. Keep it short, and keep his own words in quotes when they matter.',
        board: {
          title: 'S: Subjective',
          lines: [
            'His words, in quotes: “it feels loose”',
            'Pain now, and at its worst, 0 to 10',
            'Symptoms: swelling, giving way, numbness',
            'What helps and what hurts',
            'Nothing you measured, nothing you guessed',
          ],
        },
      },
      {
        say: 'Objective is only what you can see or measure. Not “bad swelling,” but “right knee, 2 centimeters larger than left at the kneecap.”',
        board: {
          title: 'O: Objective',
          lines: [
            'Measures: girth, motion in degrees, strength 0–5',
            'Tests and results: “Lachman, soft stop, R > L”',
            'Observation: swelling, bruising, how he walks',
            'Both sides, with numbers',
            'No opinions: not “lazy,” not “faking”',
          ],
        },
      },
      { say: 'Opinion words creep into notes. “Seems to be exaggerating” has no place there. If you cannot measure it or quote it, it is not objective.' },
      {
        check: {
          ask: 'Which line belongs in the Objective part of a note?',
          replies: [
            '“Pain is terrible and he is dramatic.”',
            '“Right knee flexion 118°, left 140°; firm end feel.”',
            '“I think he will be fine by Friday.”',
          ],
          right: 1,
          why: 'Degrees and the end feel are measured findings. The first line is an opinion, and the third is a prediction, which belongs in Assessment or Plan.',
        },
      },
      {
        say: 'Assessment is your working impression: what the findings together suggest, and how serious. Use words like “consistent with” and “suspected.”',
        board: {
          title: 'A: Assessment',
          lines: [
            'The impression: “suspected sprain of the ACL”',
            'Hedged: “consistent with,” “suspected”',
            'How serious, and why',
            'Not a final diagnosis: a physician diagnoses',
            'Matches the findings above it',
          ],
        },
      },
      {
        say: 'Plan is what happens next. Care today, exercises, the follow-up date, who was told, and the referral. Be specific, so anyone can follow it.',
        board: {
          title: 'P: Plan',
          lines: [
            'Care given today: ice, crutches, exercises',
            'Limits: “no running or cutting until cleared”',
            'Follow-up: date and what you will recheck',
            'Referral: who, when, who made the call',
            'Who was told: athlete, coach (status only)',
          ],
        },
      },
      { say: 'Write the note the same day. Notes written from memory a week later lose the details, and a late note is easier to doubt.' },
      {
        check: {
          ask: 'The line “No running or cutting until cleared; recheck Friday” belongs in which part of the SOAP note?',
          replies: ['Subjective', 'Objective', 'Plan'],
          right: 2,
          why: 'Limits and follow-up say what happens next, so they belong in the Plan. Subjective is his report, and Objective is what you measured.',
        },
      },
      {
        solve: {
          title: 'The numbers for O',
          prompt: 'For the Objective part of Monday’s note: knee flexion is 118 degrees on the injured side and 140 on the other. What is the deficit as a percent of the good side, to one decimal place?',
          answer: 15.7,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Deficit percent = (good − injured) ÷ good × 100.',
            '140 − 118 = 22. Then 22 ÷ 140 = ?',
          ],
          solution: '140 − 118 = 22 degrees. 22 ÷ 140 = 0.157, so the deficit is about 15.7%. In the note you would write both numbers and the percent.',
        },
      },
      {
        say: 'Date and time every entry and sign it. Never erase: cross a mistake out with one line, or add a labeled late entry with the true date.',
      },
      {
        say: 'The note is private. In the U.S., trainers’ records may fall under HIPAA or a school records law. Your employer’s policy says which.',
      },
      { say: 'Abbreviations save time, but only the standard ones: ROM, ACL, R and L. If another clinician might not know it, spell it out.' },
      {
        code: {
          title: 'Write Monday’s SOAP note',
          kind: 'write',
          prompt: 'Write a SOAP note for Number 22’s Monday visit. Facts: he says the knee feels “stiff and a bit loose,” pain 4 out of 10; swelling is down; flexion is 118 degrees right, 140 left; the Lachman is still soft; he is on crutches and sees the physician Wednesday.',
          starter: 'Knee sore.',
          tests: [
            { name: 'Has an S: line', uses: '(^|\\n)\\s*S\\s*[:.)]', flags: 'i' },
            { name: 'Has an O: line', uses: '(^|\\n)\\s*O\\s*[:.)]', flags: 'i' },
            { name: 'Has an A: line', uses: '(^|\\n)\\s*A\\s*[:.)]', flags: 'i' },
            { name: 'Has a P: line', uses: '(^|\\n)\\s*P\\s*[:.)]', flags: 'i' },
            { name: 'Gives the measured numbers', uses: '118' },
            { name: 'Names the follow-up with the physician', uses: 'physician|doctor', flags: 'i' },
            { name: 'No opinion words', lacks: 'lazy|faking|dramatic|exaggerat|whin', flags: 'i' },
            { name: 'Between 40 and 140 words', words: [40, 140] },
          ],
          hints: [
            'Four lines, starting S:, O:, A: and P:.',
            'Put his words and the pain score under S, and the degrees, the swelling and the Lachman under O.',
          ],
          solution: 'S: Reports the knee feels “stiff and a bit loose.” Pain 4/10. No new giving way.\nO: Swelling decreased since Friday. Right knee flexion 118°, left 140°. Lachman: soft stop, right greater than left. Walking with crutches.\nA: Findings consistent with a suspected ACL sprain, improving swelling, motion still limited.\nP: Continue crutches and ice. No running or cutting. Recheck motion Friday. Sees the physician Wednesday.',
          review: 'Four labeled parts. Objective has the numbers and tests. Assessment is hedged and matches the findings. Plan names the physician visit and limits. No opinion words.',
          after: 'Another trainer could pick that note up cold and know exactly what to do. That is the standard.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a Subjective and an Objective finding? Give one example of each.',
          example: 'Subjective: “It feels loose.” Objective: “Right knee flexion 118°, left 140°.”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'S, O, A and P: what he says, what you measure, what you think, what happens next. Write it the day it happens.' },
    ],
    recap: [
      'A SOAP note has four parts: Subjective (his words), Objective (measured findings), Assessment (your hedged impression) and Plan.',
      'Objective means measurements and observations, with numbers and both sides. No opinions.',
      'Date, time and sign each entry, and never erase: cross out with one line, or add a labeled late entry.',
      'Records are private; follow your employer’s policy and the law that applies to your setting.',
    ],
    words: [
      { term: 'SOAP note', means: 'a standard note: subjective, objective, assessment, plan' },
      { term: 'subjective', means: 'what the patient tells you' },
      { term: 'objective', means: 'what you see, measure or test yourself' },
      { term: 'late entry', means: 'a note added after the fact, clearly labeled with the true date' },
      { term: 'HIPAA', means: 'the U.S. privacy law for health information' },
    ],
    homework: {
      deed: 'Write three SOAP notes from case cards',
      how: '1. Case A: a runner says her shin “aches,” 5/10; the shin is tender over a 3 cm spot; she limps; no swelling. Case B: a swimmer says her shoulder “pinches” overhead, 6/10; Neer positive, painful arc, cuff strength 4/5.\n2. Case C: make up your own from an injury you know about.\n3. Write one SOAP note for each, using S, O, A and P. In Assessment, say “suspected” and not “definitely.”\n4. Ask a friend to find an opinion word in your notes, and fix it. Keep all three. No real patient information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'at202-11',
    title: 'Talking to coaches, parents and athletes',
    minutes: 13,
    goals: [
      'Say what an athlete can and cannot do without sharing a diagnosis',
      'Hold a medical decision under pressure from a coach',
      'Write a short, clear status message',
    ],
    steps: [
      {
        say: 'Here is the case that tests every trainer. It is the night before the championship game, and your best guard has a sprained ankle.',
        board: {
          title: 'AT 202 · On the Job: the hard conversation',
          lines: [
            'The case: a star guard, the night before a title game',
            'Who decides: the trainer and the physician',
            'What to say: function, not diagnosis',
            'What to write: a status message',
          ],
        },
      },
      { say: 'Coach finds you at the end of practice and says, “Tell me she is playing tomorrow.” This is the moment the training is for.' },
      {
        say: 'Start with what you know. You examined the ankle today, and you have the findings. The decision follows the findings, never the schedule.',
        board: {
          title: 'The findings',
          lines: [
            'Ottawa rules negative, no fracture signs',
            'Swelling, a soft drawer test, pain with cutting',
            'She cannot hop on the leg without pain',
            'Verdict: not safe to cut and jump tomorrow',
            'She will be rechecked in the morning',
          ],
        },
      },
      { say: 'Here is the rule. The medical decision is made by the athletic trainer or physician. A coach has a say in the game and none in the diagnosis.' },
      {
        say: 'Now what you share. A coach needs to know the athlete’s status: out, limited, or full. He does not need the diagnosis, unless the athlete agrees.',
        board: {
          title: 'What a coach is told',
          lines: [
            'Status: out, limited, or full play',
            'What she can do: “can shoot, cannot cut or jump”',
            'When you will recheck, and who decides',
            'Not the details of her injury, unless she agrees',
            'Check your employer’s privacy policy',
          ],
        },
      },
      {
        check: {
          ask: 'The coach asks, “What did you find?” What is the best answer?',
          replies: [
            '“She tore two ligaments and has a bad bone bruise.”',
            '“She is out tomorrow. She cannot cut or jump yet, and I will recheck her at nine.”',
            '“It is not my place to say anything.”',
          ],
          right: 1,
          why: 'The coach needs the status, what she can do and the next step. The details of the injury are private to the athlete unless she agrees to share them.',
        },
      },
      { say: 'The athlete comes first. Before you tell anyone else, tell her. She hears it from you, in private, with a plan for what she can do.' },
      { say: 'For an athlete under 18, a parent or guardian is told too, and often must agree to care. Tell them promptly; your employer’s policy sets the details.' },
      {
        say: 'The coach pushes: “It is a championship. She can tape it.” Stay calm. Do not argue the injury; repeat the decision and the plan.',
        board: {
          title: 'Holding the line',
          lines: [
            '1. Acknowledge: “I know how big tomorrow is.”',
            '2. Decide: “She is out. That is my call.”',
            '3. Offer: “Here is what she can do, and when I recheck.”',
            '4. Repeat, kindly, as many times as it takes',
            '5. Write down the conversation',
          ],
        },
      },
      { say: 'Role-play it, because that is how you learn the words. Marcus is going to play the coach, and he will not make it easy.' },
      {
        check: {
          ask: 'The coach asks you to tell him her diagnosis. She has not said she is willing to share it. What do you do?',
          replies: ['Tell him, since he is her coach', 'Give her status and function, and keep the diagnosis private unless she agrees', 'Post the details in the locker room'],
          right: 1,
          why: 'Status is shared because it is needed. The diagnosis is her private health information, so it waits for her consent or your setting’s rules.',
        },
      },
      {
        lab: {
          title: 'Practice with Marcus',
          at: 2,
          intro: 'Come to the taping bench. Marcus is going to play the coach. You play the trainer, and we will see how it goes.',
          steps: [
            {
              do: 'Marcus asks: “Is she in?”',
              see: 'Marcus, as the coach, says, “Tell me she is playing tomorrow. She is our best player and it is the title.”',
            },
            {
              do: 'Choose your reply',
              ask: 'What is the best first reply?',
              replies: ['“Fine, she can play if she tapes.”', '“I know how big it is. She is out, and I will tell you why she cannot cut or jump yet.”', '“I will check with her mom.”'],
              right: 1,
              why: 'It acknowledges the pressure, makes the decision plain, and gives function, not a diagnosis. Letting the player or the parent carry the decision hides the answer, and it is yours.',
            },
            {
              do: 'Marcus pushes again',
              see: 'Marcus says, “I have seen worse ankles play. Everybody tapes it.” His voice is louder now.',
            },
            {
              do: 'Choose your second reply',
              ask: 'How do you answer?',
              replies: ['Give in, since he is the coach', 'Argue about how bad her ankle really is', 'Stay calm: “I understand. The decision stands. I recheck at nine.”'],
              right: 2,
              why: 'You do not owe an argument. A calm repeat of the decision, with a time for the next step, keeps the line and keeps the relationship.',
            },
            {
              do: 'Write it down',
              see: 'You write: “Coach asked if A. could play. Told him she is out for tomorrow; recheck at 9. He understood.” You add the time and sign it.',
            },
          ],
          record: 'In your own words: what was the hardest line to say, and how did you stay calm?',
          after: 'The hard part is not the words. It is saying them kindly more than once. You get better with practice.',
        },
      },
      { say: 'What if the athlete wants to play, and says it feels fine? Athletes hide pain to stay in the game. Believe the findings, and not just the answer.' },
      {
        say: 'Ethics gives you the anchor. The trainer’s code puts the athlete’s health and rights first. Winning a game is never a reason to risk a person.',
      },
      {
        code: {
          title: 'The status message to the coach',
          kind: 'write',
          prompt: 'Write a short text to the coach about the guard. Give her status, what she can do, the next step and its time. Do not name the injury.',
          starter: 'She is hurt.',
          tests: [
            { name: 'Gives the status: out', uses: '\\bout\\b|will not play|won.t play|not playing|cannot play', flags: 'i' },
            { name: 'Says what she can do', uses: 'can shoot|can do|can run|can ride|can pass|can practice|can join', flags: 'i' },
            { name: 'Says what she cannot do', uses: 'cannot|can.t|not yet|unable', flags: 'i' },
            { name: 'Gives a recheck time', uses: 'recheck|re-check|reassess|re-evaluate|check her|see her', flags: 'i' },
            { name: 'Does not name the injury', lacks: 'sprain|torn|tear|ligament|fracture|ankle', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Lead with the status in plain words: she is out for tomorrow.',
            'Add what she can do, what she cannot do yet, and when you recheck.',
          ],
          solution: 'Coach, A. is out for tomorrow’s game. She can shoot and ride the bike, but she cannot cut or jump yet. I will recheck her at 9 a.m. and let you know if anything changes. I have talked with her and her parents. Thanks for understanding.',
          review: 'Status, what she can and cannot do, when the next check is, and no injury name. Kind and clear.',
          after: 'Short, kind and complete. A message like that is what a coach can use.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you share an athlete’s status with a coach, but not the details of her injury?',
          look: ['private', 'consent', 'status', 'need to know', 'athlete'],
          model: 'The coach needs the status to plan, but the injury details are the athlete’s private health information. They are shared only if she agrees, or if the rules of the setting allow it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Say the decision kindly, give the function, protect her privacy and write it down. Do that and you can look anyone in the eye.' },
    ],
    recap: [
      'The medical decision belongs to the athletic trainer and physician, not to the coach or the athlete.',
      'Tell the athlete first, privately. Tell a minor’s parent or guardian promptly, as your employer’s policy directs.',
      'Tell a coach the status and what the athlete can do, not the diagnosis, unless the athlete agrees.',
      'Under pressure: acknowledge, decide, offer a plan, repeat kindly, and write the conversation down.',
    ],
    words: [
      { term: 'status', means: 'whether an athlete is out, limited or cleared for full play' },
      { term: 'consent', means: 'a person’s agreement to share information or have care' },
      { term: 'confidentiality', means: 'keeping a person’s health information private' },
      { term: 'function', means: 'what an athlete can and cannot do, such as cutting or jumping' },
    ],
    homework: {
      deed: 'Role-play the coach conversation and send a status message',
      how: '1. Ask a friend to play a pushy coach for three minutes. Use the five steps from today.\n2. Have them record it on a phone, or write down what you said afterward.\n3. Listen for places you argued the injury or gave in, and note one thing to change.\n4. Write a 40-word status message for a made-up athlete and send it to the friend. Keep the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'at202-12',
    title: 'Referral, imaging and the young athlete',
    minutes: 14,
    goals: [
      'Match a scan to the question you need answered',
      'Treat a young athlete’s growth plates with extra caution',
      'Close the loop on a referral so nothing is lost',
    ],
    steps: [
      {
        say: 'You have referred an athlete. Now the question: what happens next, and what is your job in it? Our case is Maya, 13, who fell playing soccer.',
        board: {
          title: 'AT 202 · On the Job: after the referral',
          lines: [
            'The case: Maya, 13, a fall, a painful ankle',
            'Which scan answers which question',
            'The young athlete: growth plates',
            'Closing the loop: the follow-up',
          ],
        },
      },
      { say: 'Maya landed on the side of her foot. She is tender at the lower end of the outer shin bone, an Ottawa ankle rules spot for an X-ray.' },
      {
        say: 'That spot is the growth plate. In a child it is weaker than the ligaments beside it, so a force that sprains an adult’s ankle can crack it.',
        board: {
          title: 'The growth plate',
          lines: [
            'A zone of growing cartilage near the ends of long bones',
            'Weaker than the ligaments beside it',
            'A tender plate in a child: treat as a fracture',
            'Even if a first X-ray looks normal',
            'Refer, protect, and no hard play',
          ],
        },
      },
      { say: 'So a child tender over a growth plate is protected as if it were broken, even when the first X-ray looks clear. Small plate injuries can hide.' },
      {
        check: {
          ask: 'A 12-year-old is tender right over a growth plate at her wrist after a fall, and the X-ray is read as normal. What is the best approach?',
          replies: [
            'She can return to play, since the X-ray was normal',
            'Protect it as a possible plate fracture and let the physician decide the follow-up',
            'Ignore it; children heal fast',
          ],
          right: 1,
          why: 'A plate injury can be missed on early X-rays. Protecting the area and letting the physician follow it up avoids damaging a growing bone.',
        },
      },
      {
        say: 'Next, the scans. The physician orders them, not you. But you should know the question each one answers, so you can explain it to the family.',
        board: {
          title: 'Imaging: which scan, which question',
          lines: [
            'X-ray: bones. Is it broken, and is it in line?',
            'MRI: soft tissue. Ligaments, cartilage, tendons, no radiation',
            'CT: fine detail of complex bone injuries; uses radiation',
            'Ultrasound: tendons and fluid, live, no radiation',
            'The physician chooses; you explain',
          ],
        },
      },
      {
        say: 'For a first look at a possible broken bone, the X-ray is the usual start. For a torn knee ligament or meniscus, an MRI shows the soft tissue.',
      },
      {
        check: {
          ask: 'A physician wants to see whether a player’s torn knee also has a damaged meniscus. Which scan is most likely to show it?',
          replies: ['An X-ray', 'An MRI', 'A CT of the hand'],
          right: 1,
          why: 'An MRI shows soft tissue such as the meniscus and ligaments. An X-ray shows bone well but cartilage poorly.',
        },
      },
      { say: 'Young athletes also get overuse pains at growth plates. Heel pain in a growing child may be Sever’s disease; pain below the kneecap, Osgood-Schlatter.' },
      { say: 'Both are common and usually settle with activity changes. But a physician should confirm them, since a fracture can look the same at first.' },
      { say: 'Back to Maya. Her mother is in the room, worried. Your job now is a plan the family can follow, in plain words and a calm voice.' },
      {
        lab: {
          title: 'Refer Maya',
          at: 1,
          intro: 'Come to the treatment tables. Maya is here with her mother, and you are going to send her on.',
          steps: [
            {
              do: 'Put her story together',
              see: 'Maya, 13, fell in soccer yesterday and landed on the side of her foot. She limps, and the tender spot is the lower end of the outer shin bone. There is little swelling.',
            },
            {
              do: 'Protect her',
              ask: 'What do you do for her on the spot?',
              replies: ['Tape it and let her play Saturday', 'Give her crutches and a boot or splint, and say no sports until she is seen', 'Tell her to walk it off'],
              right: 1,
              why: 'A tender growth plate is protected as a possible fracture. A splint and crutches keep it from being loaded until a physician looks.',
            },
            {
              do: 'Choose the first call',
              ask: 'Who do you contact first?',
              replies: ['Her mother, now, with a plan for a physician visit this week', 'The coach, to say she is hurt', 'Nobody until she asks'],
              right: 0,
              why: 'Her mother is with her, and she is a minor, so the parent is the first call. The coach gets her status, but only after the family knows.',
            },
            {
              do: 'Write the referral note',
              see: 'You write a short note for the physician: her age, how she fell, the tender spot, that you splinted it, and that you are asking for an X-ray and a decision on plate injury.',
            },
            {
              do: 'Close the loop',
              ask: 'What should you do the next day?',
              replies: ['Forget about it', 'Call to confirm the visit happened, get the physician’s instructions, and update her plan', 'Ask her to skip the visit'],
              right: 1,
              why: 'A referral is not finished until you know what happened. Confirm the visit, take the instructions, and write them in the record.',
            },
          ],
          record: 'In your own words: why is the loop not closed when you hand off the referral?',
          after: 'The referral is a promise to follow up. The athlete you check on the next day is the one nobody loses track of.',
        },
      },
      {
        say: 'Who pays? Families worry. Do not guess about insurance or cost. Ask what care the family can use, and tell them where the clinics and urgent care are.',
      },
      {
        say: 'Remember your limits. In the U.S., imaging and diagnosis are the physician’s work. Your state’s law and employer say what you do alone.',
        board: {
          title: 'Closing the loop',
          lines: [
            'Send a note: story, findings, what you did, your request',
            'Tell the family and athlete the plan',
            'Confirm the visit happened',
            'Get the physician’s instructions in writing',
            'Update the plan and the record',
          ],
        },
      },
      {
        code: {
          title: 'Write the referral note for Maya',
          kind: 'write',
          prompt: 'Write a short referral note to the physician about Maya, 13. Give how she fell, where she is tender, what you did, and what you are asking for.',
          starter: 'Maya hurt her ankle.',
          tests: [
            { name: 'Gives her age', uses: '13' },
            { name: 'Says how she fell', uses: 'fell|fall|landed|rolled|twist', flags: 'i' },
            { name: 'Says where she is tender', uses: 'tender|tenderness|growth plate|fibula|outer', flags: 'i' },
            { name: 'Says what you did', uses: 'splint|boot|crutch|no sports|protect', flags: 'i' },
            { name: 'Asks for X-ray or evaluation', uses: 'x-ray|xray|imaging|evaluat|assess|see her', flags: 'i' },
            { name: 'Between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with her age and the fall: “Maya, 13, fell in soccer yesterday.”',
            'Then the tender spot, what you did to protect it, and your request.',
          ],
          solution: 'Maya, 13, fell in soccer yesterday and landed on the side of her left foot. She limps, and she is tender over the lower end of the outer shin bone, near the growth plate. Little swelling. I put her in a splint, gave her crutches and told her no sports. I am asking for an X-ray and your evaluation for a possible growth plate injury. Her mother has been told.',
          review: 'Her age, the mechanism, the exact tender spot, the protection given and a clear request. Hedged language.',
          after: 'The physician reads that and knows what you saw and what you need. Short, specific and complete.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a tender growth plate treated as a fracture even when the X-ray looks normal?',
          example: 'The plate is weaker than the ligaments, small cracks can hide on early X-rays, and a missed plate injury can harm the bone’s growth.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Protect the young athlete, know which scan answers which question, and do not let a referral end without a follow-up.' },
    ],
    recap: [
      'A growth plate is weaker than the ligaments beside it. In a child, tenderness over it is treated as a fracture, even if a first X-ray is normal.',
      'X-rays show bone, MRI shows soft tissue, CT shows fine bone detail with radiation, and ultrasound shows tendons and fluid. The physician orders them.',
      'Heel pain (Sever’s) and pain below the kneecap (Osgood-Schlatter) are common growing-athlete problems that a physician should confirm.',
      'Close the loop: send a note, tell the family, confirm the visit, take the instructions, and update the record.',
    ],
    words: [
      { term: 'growth plate', means: 'the zone of growing cartilage near the ends of a child’s long bones' },
      { term: 'MRI', means: 'a scan that shows soft tissue such as ligaments, cartilage and tendons' },
      { term: 'X-ray', means: 'a scan that shows bone, used first for a possible fracture' },
      { term: 'Osgood-Schlatter', means: 'a growing athlete’s overuse pain just below the kneecap' },
      { term: 'closing the loop', means: 'following up on a referral until you know the outcome' },
    ],
    homework: {
      deed: 'Make a referral list for your area with three real places',
      how: '1. Look up three places near you that treat sports injuries: an emergency room, an urgent care clinic, and an orthopedic or sports medicine clinic.\n2. For each, write the address, phone number, hours, and whether X-rays are done on site.\n3. Write one line for each: when you would send an athlete there (emergency, same day, or routine).\n4. Keep the list on one page. You are only collecting public information, not advising anyone.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'at202-13',
    title: 'Project: plan your assessment playbook',
    minutes: 13,
    goals: [
      'Say what your playbook is, who it is for and what it is not',
      'Choose the parts and the format, and pick reliable sources',
      'Plan four sittings and a clear finish line',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build one thing and keep it: a sideline assessment playbook, a pocket guide you made yourself.',
        board: {
          title: 'AT 202 · Your Project: the playbook',
          lines: [
            'A pocket guide to the exam you learned',
            'Four region cards: ankle, knee, shoulder, back and neck',
            'A history form, and blank SOAP and SBAR pages',
            'One practice baseline on a healthy partner',
          ],
        },
      },
      { say: 'Why build it? Because you learn the exam by writing it down in your own words, and because a trainer’s kit really does carry cards like these.' },
      {
        say: 'Lesson 13 plans it. Lesson 14 builds it. Lesson 15 tests and improves it. Lesson 16 finishes it and shows how to talk about it.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: scope, parts, sources, the finish line',
            '14 Build: the history form and the region cards',
            '15 Test: practice on a partner, find the mistakes',
            '16 Finish: assemble, review, show it, say it',
          ],
        },
      },
      { say: 'First, scope. Be clear about what the playbook is. It is a study aid and a checklist. It is not a way to diagnose anyone, and it says so on the cover.' },
      {
        say: 'It must say when to stop. Every card ends with its red flags and a plain line: stop, protect, and send to a physician.',
        board: {
          title: 'What the playbook is, and is not',
          lines: [
            'Is: a checklist of the exam, in order',
            'Is: a memory aid for questions, tests and red flags',
            'Is not: a diagnosis, or a replacement for training',
            'Is not: permission to treat anyone',
            'Every card: red flags, and “refer” in plain words',
          ],
        },
      },
      {
        check: {
          ask: 'Which line best belongs on the cover of your playbook?',
          replies: [
            '“Use this to diagnose injuries on the field.”',
            '“A study aid for the assessment steps. Not medical advice. Refer injuries to a physician.”',
            '“This replaces a physician’s exam.”',
          ],
          right: 1,
          why: 'A cover should say honestly what the guide is. It is a study aid, it gives no medical advice, and it points to a physician. It never claims to diagnose.',
        },
      },
      { say: 'Next, sources. You will not write from memory alone. Pick two reliable references and check every fact against them.' },
      {
        say: 'Good sources: your course notes, a standard assessment textbook, and the AAOS patient pages at OrthoInfo. Note which one backs each claim.',
      },
      {
        say: 'Next, format. A pocket guide can be index cards, a folder with one sheet per region, or a phone album of clear photos. Pick what you will use.',
      },
      {
        check: {
          ask: 'You can only make one region card this week. Which best shows the full structure of the playbook?',
          replies: [
            'A card with only the names of tests',
            'A full card for one region: questions, order, tests, red flags and a refer line',
            'A long essay on the ankle',
          ],
          right: 1,
          why: 'One complete card proves the structure, and the other regions copy it. A list of names with no order or red flags is not yet a playbook.',
        },
      },
      {
        say: 'Now plan the parts. Each part has one job, and each can start small. You will fill them in over the next three sittings.',
        board: {
          title: 'The parts and their jobs',
          lines: [
            'History form: captures the athlete’s story',
            'Region cards: the exam on one page each',
            'SOAP page: how you write the visit',
            'SBAR page: how you report to a physician',
            'Practice note: proof the playbook works',
          ],
        },
      },
      { say: 'Plan for mistakes. Your first cards will have errors, so leave a sitting for fixing them. A plan with no room to fix is a plan that fails.' },
      { say: 'And write the plan down. A plan in your head shrinks. A plan on paper can be checked off, one line at a time.' },
      {
        solve: {
          title: 'Budget your four sittings',
          prompt: 'You have four 40-minute sittings, 160 minutes in all. You plan 25 minutes for each of four region cards and 30 for the history form. How many minutes are left for the practice session and finishing?',
          answer: 30,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'Total time minus the time you have already planned.',
            'Cards: 4 × 25 = 100. Add the form’s 30. Then subtract from 160.',
          ],
          solution: '4 × 25 = 100 minutes for cards. 100 + 30 = 130. 160 − 130 = 30 minutes left. That is tight, so you may trim a card or add a sitting.',
          after: 'A plan with numbers shows you early when you have promised too much.',
        },
      },
      {
        lab: {
          title: 'Plan the playbook with Marcus',
          at: 2,
          intro: 'Come to the taping bench. Marcus is planning his own guide. We will talk through his choices and help him choose.',
          steps: [
            {
              do: 'Hear his idea',
              see: 'Marcus says he wants a full sixty-page binder on every joint in the body, finished by Friday. He has two evenings.',
            },
            {
              do: 'Cut the scope',
              ask: 'What advice do you give him?',
              replies: ['Go ahead, effort is what counts', 'Cut it to four regions he already studied, with one card each, and add more later', 'Skip the red flags to save time'],
              right: 1,
              why: 'A small, finished guide beats a large, unfinished one. Four regions with every part done is a real playbook, and it can grow.',
            },
            {
              do: 'Check his sources',
              see: 'Marcus says he will use a few videos he liked, and copy the test lists exactly. He has no textbook open.',
            },
            {
              do: 'Fix the sources',
              ask: 'What is the problem, and the fix?',
              replies: ['Videos can be wrong; check each fact in a textbook and OrthoInfo, in his own words', 'No problem; videos are fine', 'Copy a classmate’s guide instead'],
              right: 0,
              why: 'Anyone can post a video, and a copied list teaches nothing. Checking against reliable references and writing in his own words makes it accurate and his.',
            },
            {
              do: 'Set the finish line',
              see: 'He writes: “Done = four region cards, a history form, blank SOAP and SBAR pages, and one practice note, reviewed by someone who knows more than I do.”',
            },
          ],
          record: 'In your own words: what did you cut or change in Marcus’s plan, and why?',
          after: 'Scope small, sources reliable, finish line written. That is a plan you can finish.',
        },
      },
      {
        note: {
          prompt: 'Write your own plan: the four regions, the format you will use, your two sources and your finish line.',
          example: 'Ankle, knee, shoulder, back/neck. Index cards. Course notes and OrthoInfo. Done = four cards, a history form, SOAP and SBAR pages, one practice note.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Small scope, honest cover, reliable sources, a finish line you wrote down. Next sitting, you start building.' },
    ],
    recap: [
      'The playbook is a pocket guide: a history form, four region cards, blank SOAP and SBAR pages and one practice note.',
      'It is a study aid, not a diagnosis: say so on the cover, and end every card with red flags and a refer line.',
      'Check every fact against two reliable sources, such as a standard textbook and AAOS OrthoInfo, and write in your own words.',
      'Pick a small scope you can finish, budget your sittings with numbers, and write down the finish line.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'finish line', means: 'a written description of what “done” means' },
      { term: 'checklist', means: 'a list of steps to follow in order so none is missed' },
      { term: 'study aid', means: 'a tool for learning that does not replace training or a professional' },
    ],
    homework: {
      deed: 'Write a one-page plan for your assessment playbook',
      how: '1. On one page, write the four regions, the format (cards, folder or phone album) and two reliable sources you will check against.\n2. Write your finish line in one sentence, and the cover line that says what the playbook is not.\n3. Budget four sittings in minutes, and mark which one you will do on which day.\n4. Look at the AAOS OrthoInfo site and bookmark the pages for ankle, knee, shoulder and back. Keep the plan.',
      link: 'https://orthoinfo.aaos.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'at202-14',
    title: 'Project: build the region cards',
    minutes: 14,
    goals: [
      'Lay out a region card that holds the whole exam on one page',
      'Write red flags and a refer line that cannot be missed',
      'Turn your notes into plain words, with sources named',
    ],
    steps: [
      {
        say: 'Today you build. The heart of the playbook is the region card, and every card has the same bones, so you only design it once.',
        board: {
          title: 'AT 202 · Your Project: building the cards',
          lines: [
            'Every card has the same five boxes',
            'Ask, Look and feel, Test, Red flags, Refer',
            'One page each, in plain words',
            'Sources named at the bottom',
          ],
        },
      },
      { say: 'A card is for a hard moment, so it must be quick to read. Short lines, big headings, one idea a line. If you need a paragraph, the card is too long.' },
      {
        say: 'Here are the five boxes. Learn them, because they are the same as the exam from unit one, put on a page.',
        board: {
          title: 'The five boxes of a card',
          lines: [
            'ASK: mechanism, onset, pop, giving way, numbness',
            'LOOK and FEEL: both sides, good side first, sore spot last',
            'TEST: two or three tests, and what each one asks',
            'RED FLAGS: the signs that mean stop',
            'REFER: who, how fast, what you tell the athlete',
          ],
        },
      },
      {
        say: 'Take the ankle card. In the Ask box, you put the inward roll, the pop, and “can you take four steps.” In Look and feel, the bone tips of both ankles.',
      },
      {
        say: 'Ankle Test box: Ottawa rules first, then drawer and talar tilt, and the squeeze test for a high sprain. A few words on what each asks.',
      },
      {
        check: {
          ask: 'On the ankle card, what should come first in the Test box?',
          replies: ['The anterior drawer', 'The Ottawa ankle rules, to see if an X-ray is needed', 'The squeeze test'],
          right: 1,
          why: 'Rule out a fracture first. If an Ottawa finding is positive, the athlete needs an X-ray and you do not stress the ankle further.',
        },
      },
      {
        say: 'The Red flags box matters most. Write the signs that mean stop: a deformed or tender bone, a numb or cold foot, no weight-bearing.',
        board: {
          title: 'Red flags to put on a card',
          lines: [
            'A deformity, or a bone tender to touch',
            'Numbness, a cold limb, or a bladder change',
            'Cannot bear weight (four steps)',
            'A locked joint that will not move',
            'Pain at night, a fever, or no injury at all',
          ],
        },
      },
      { say: 'The Refer box is one line, and it is the same on every card: stop, protect, send to a physician. And how fast: emergency, urgent, or routine.' },
      { say: 'Write in your own words. Copying a textbook teaches nothing. Read a page, close it, write what you remember, then check yourself.' },
      {
        check: {
          ask: 'You read a page on the knee in a book and want to put it on your card. What is the best method?',
          replies: [
            'Copy the page word for word onto the card',
            'Read it, close the book, write it in your own words, then check against the book',
            'Copy a classmate’s card',
          ],
          right: 1,
          why: 'Writing from memory in your own words is how the exam sticks, and checking afterward catches mistakes. Copying teaches nothing and can copy an error.',
        },
      },
      {
        say: 'Make the card quick to read. You will be tired, and the room will be loud, so the layout has to do the work.',
        board: {
          title: 'Make it quick to read',
          lines: [
            'Big headings, short lines, one idea a line',
            'Red flags in a box, bold or in color',
            'The same layout on every card',
            'One page each, no more',
            'Your sources at the foot',
          ],
        },
      },
      { say: 'Do the knee, the shoulder and the back the same way. The five boxes stay the same, and only what is in them changes.' },
      { say: 'Name your source at the foot of each card. If you cannot name where a fact came from, check it again before it stays on the card.' },
      {
        lab: {
          title: 'Build a card at the table',
          at: 0,
          intro: 'Come to the demonstration table. We will build the knee card piece by piece, and you will decide what goes in each box.',
          steps: [
            {
              do: 'Fill the Ask box',
              ask: 'Which set belongs in the Ask box of the knee card?',
              replies: ['Plant and twist? A pop? Swelling in hours? Giving way? Locking?', 'Favorite team? Age of the shoes?', 'Only the pain score'],
              right: 0,
              why: 'Those questions point at the ACL and meniscus and find the warning signs. The others tell you little about the injury.',
            },
            {
              do: 'Fill the Test box',
              ask: 'Which pairing of test and question is correct?',
              replies: ['Lachman: does the shin slide forward?', 'Squeeze: is the ACL torn?', 'Talar tilt: is the meniscus torn?'],
              right: 0,
              why: 'The Lachman test asks whether the shin slides forward, which is the ACL. The squeeze and talar tilt tests belong to the ankle.',
            },
            {
              do: 'Add the Ottawa knee rules',
              see: 'You add one line: “X-ray if: age 55 or over, fibula head tender, kneecap tender alone, cannot bend to 90, cannot take four steps.”',
            },
            {
              do: 'Fill the Red flags box',
              ask: 'Which is a red flag for the knee card?',
              replies: ['A knee that is stiff in the morning', 'A knee that will not straighten, or is locked', 'A knee that clicks when walking up stairs'],
              right: 1,
              why: 'A locked or non-straightening knee may mean a torn meniscus fragment is blocking it, and needs a physician. A click on stairs alone is common.',
            },
            {
              do: 'Write the Refer line',
              see: 'You write: “Locked knee, deformity, cannot bear weight, or fast swelling: stop play, protect, see a physician urgently.” Sources go at the foot.',
            },
          ],
          record: 'In your own words: which box on the card do you think will save the most trouble, and why?',
          after: 'Five boxes, one page, plain words. The shoulder and back cards use the same bones.',
        },
      },
      {
        code: {
          title: 'Write your ankle card',
          kind: 'write',
          prompt: 'Write the text of an ankle card with the five headings: Ask, Look and feel, Test, Red flags, Refer. Put a few short lines under each.',
          starter: 'Ankle card',
          tests: [
            { name: 'Has an Ask heading', uses: '(^|\\n)\\s*ask', flags: 'i' },
            { name: 'Has Look and feel', uses: 'look', flags: 'i' },
            { name: 'Has a Test heading', uses: '(^|\\n)\\s*test', flags: 'i' },
            { name: 'Has Red flags', uses: 'red flag', flags: 'i' },
            { name: 'Has a Refer line', uses: '(^|\\n)\\s*refer', flags: 'i' },
            { name: 'Uses the Ottawa rules', uses: 'ottawa', flags: 'i' },
            { name: 'Names the squeeze or drawer test', uses: 'squeeze|drawer|talar tilt', flags: 'i' },
            { name: 'Between 60 and 180 words', words: [60, 180] },
          ],
          hints: [
            'Start each box with its heading on its own line: Ask, Look and feel, Test, Red flags, Refer.',
            'Under Test put the Ottawa rules and one or two ligament tests. Under Refer say stop, protect, send to a physician.',
          ],
          solution: 'Ask: How did it happen? Roll inward? A pop? Can you take four steps? Numbness?\nLook and feel: Both ankles. Swelling, bruising. Good side first. Bone tips of both ankle bones, then the soft tissue.\nTest: Ottawa ankle rules first. Then anterior drawer, talar tilt, and the squeeze test for the high ankle.\nRed flags: Deformity, a tender bone tip, cannot take four steps, numb or cold foot.\nRefer: Any red flag: stop, protect, send to a physician. Cannot bear weight: urgent.',
          review: 'Five headings in order, short lines, the Ottawa rules first, at least one ligament test, red flags that mean stop, and a refer line.',
          after: 'That is a real card. Copy its bones for the other regions and fill the boxes in your own words.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does every card have a Red flags box and a Refer box, even though most injuries are minor?',
          look: ['miss', 'serious', 'minor', 'stop', 'refer', 'safe'],
          model: 'Most injuries are minor, but the rare serious one costs the most if it is missed. The Red flags and Refer boxes make you stop and send the athlete on whenever the rare one shows up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Five boxes, plain words, red flags and a refer line on every card. Build the rest the same way and your playbook takes shape.' },
    ],
    recap: [
      'Every region card has the same five boxes: Ask, Look and feel, Test, Red flags and Refer, on one page.',
      'Put the Ottawa rules first in the ankle and knee Test boxes, so a fracture is ruled out before ligament tests.',
      'Write each card in your own words from memory, then check it against two reliable sources and name them.',
      'The Red flags and Refer boxes are the most important: stop, protect and send to a physician.',
    ],
    words: [
      { term: 'region card', means: 'a one-page guide to examining one part of the body' },
      { term: 'red flag', means: 'a sign that the problem may be serious and the exam should stop' },
      { term: 'source', means: 'the book or page that backs up a fact' },
      { term: 'template', means: 'a blank layout reused for every card' },
    ],
    homework: {
      deed: 'Build your history form and the ankle and knee cards',
      how: '1. Make a one-page injury history form with space for mechanism, onset, location, pain 0 to 10, pop or giving way, numbness, past injury, and the time.\n2. Make the ankle and knee cards with the five boxes, one page each, in your own words from memory.\n3. Check every fact against your textbook or OrthoInfo, and write the source at the bottom.\n4. Keep the form and two cards. They are practice aids for you, not for treating anyone.',
      link: 'https://orthoinfo.aaos.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'at202-15',
    title: 'Project: test and improve it',
    minutes: 13,
    goals: [
      'Run your cards through three practice scenarios and find the gaps',
      'Check your own measurements for repeatability',
      'Write a practice baseline note on a healthy partner',
    ],
    steps: [
      {
        say: 'Today you test your playbook. A card that looks good is not yet a card that works, and the only way to know is to use it.',
        board: {
          title: 'AT 202 · Your Project: test it',
          lines: [
            'Three kinds of check: right, usable, safe',
            'Run three scenarios using only your cards',
            'Measure twice and compare',
            'A practice baseline note on a healthy partner',
          ],
        },
      },
      {
        say: 'First check: is it right? Go through every claim and match it to a source. Mark each one checked, or fix it.',
      },
      {
        say: 'Second check: is it usable? A friend reads you a case, and you use only the cards. Time yourself, and notice where you hunt for a line.',
      },
      {
        say: 'Third check: is it safe? Does every card end with red flags and a refer line, and does the cover say what the guide is not?',
        board: {
          title: 'Three checks',
          lines: [
            'Right: every fact matched to a reliable source',
            'Usable: from case to plan in a few minutes',
            'Safe: red flags and refer on every card',
            'Log every gap, and fix the worst first',
            'Ask someone who knows more to read it',
          ],
        },
      },
      {
        check: {
          ask: 'During a practice scenario you cannot find the red flags on your knee card in a hurry. What does that tell you?',
          replies: [
            'The scenario was too hard',
            'The card needs a clearer red flags box, such as bold or a colored border',
            'Red flags do not matter',
          ],
          right: 1,
          why: 'The point of the test is to find what slows you down. If red flags hide in a crowd of lines, move them to a clearly marked box.',
        },
      },
      { say: 'Now a measurement check. Any number you will use needs to be repeatable. Measure the same thing twice, a few minutes apart, and compare.' },
      { say: 'Goniometer readings can differ by a few degrees between tries. A big difference means your landmarks or your position changed.' },
      {
        say: 'For the usable check, ask a friend for three short cases and run them. Say the case aloud, then use only the cards to decide what to ask and test.',
        board: {
          title: 'The scenario test',
          lines: [
            'Friend reads a case: one ankle, one knee, one shoulder',
            'You use only your cards',
            'Time yourself, and mark where you hunt for a line',
            'Note any red flag you almost missed',
            'Fix the card, then run it again',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend reads a case with tingling in the hand. Your shoulder card does not mention tingling. What is the right fix?',
          replies: [
            'Leave it; tingling is rare',
            'Add numbness and tingling to the Ask box and the red flags, then rerun the case',
            'Remove the case from your tests',
          ],
          right: 1,
          why: 'A test that finds a missing question has done its job. Add it where it belongs, then rerun the case to prove the card now catches it.',
        },
      },
      { say: 'Log every gap in a list: what you found, which card, and the fix. Fix the red-flag gaps first, since those are the ones that can hurt someone.' },
      {
        solve: {
          title: 'Your repeat measures',
          prompt: 'You measure a healthy partner’s knee bend three times: 138, 141 and 139 degrees. What is the average, to one decimal place?',
          answer: 139.3,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'Add the three readings and divide by three.',
            '138 + 141 + 139 = 418. Then 418 ÷ 3 = ?',
          ],
          solution: '138 + 141 + 139 = 418. 418 ÷ 3 = 139.33, so about 139.3 degrees. The three readings are within 3 degrees of each other, which shows you are measuring the same way each time.',
          after: 'If readings drift more than a few degrees, find out why before you trust any single number.',
        },
      },
      {
        say: 'Now a practice baseline on a healthy partner. A baseline is what normal looks like for that person, to compare against after an injury.',
        board: {
          title: 'The healthy-partner baseline',
          lines: [
            'A healthy volunteer only, nobody hurt',
            'Look at both sides; find the bone landmarks gently',
            'Measure active motion with a phone goniometer',
            'No stress tests, no forced motion; stop if anything hurts',
            'Write it up as a SOAP note, marked PRACTICE',
          ],
        },
      },
      { say: 'This is safe because nobody is injured and nothing is forced. You only look, find landmarks and measure gentle motion. Pain means stop.' },
      { say: 'Consent comes first. Tell your partner what you will do, get a clear yes, and stop the moment they say stop or wince.' },
      {
        lab: {
          title: 'Practice with Bea',
          at: 1,
          intro: 'Come to the treatment tables. Bea is healthy today and has agreed to be a practice baseline. We will do it the careful way.',
          steps: [
            {
              do: 'Explain and get a yes',
              see: 'You tell Bea what you will do: look at both knees, find the landmarks, and measure how far she bends each knee. She agrees and says she will say “stop” if it hurts.',
            },
            {
              do: 'Look at both sides',
              see: 'Both knees look the same: no swelling, no bruising, the kneecaps sit evenly. She walks with an even step.',
            },
            {
              do: 'Measure the left knee',
              see: 'Using the goniometer, you place the center on the outer knee joint and line up both arms. Bea bends her left knee actively to 139 degrees.',
            },
            {
              do: 'Measure the right knee and compare',
              ask: 'The right knee bends to 141 degrees. How do you read the two numbers?',
              replies: ['She has a serious injury', 'The two sides are within a few degrees, which is normal for a healthy knee', 'The goniometer must be wrong'],
              right: 1,
              why: 'A 2-degree difference is within the normal scatter between sides and between readings. It is a healthy baseline, and it is exactly what you want to have on file.',
            },
            {
              do: 'Check yourself',
              ask: 'What should you do before you write the note?',
              replies: ['Measure one knee again to see if you get the same reading', 'Skip it; one reading is enough', 'Ask her to stretch it harder'],
              right: 0,
              why: 'A second reading shows whether your measurement is repeatable. Never push for more motion to make a number look better.',
            },
          ],
          record: 'In your own words: why is a baseline on a healthy athlete worth having?',
          after: 'After an injury, a baseline lets you say how far from normal she really is, and not how far from a book average.',
        },
      },
      {
        code: {
          title: 'Write the practice baseline note',
          kind: 'write',
          prompt: 'Write a SOAP-style practice note for Bea’s healthy baseline: both knees look normal, left bend 139 degrees, right 141, no pain. Mark it clearly as a practice note.',
          starter: 'Bea’s knees are fine.',
          tests: [
            { name: 'Marked as practice or baseline', uses: 'practice|baseline', flags: 'i' },
            { name: 'Has S, O, A and P lines', uses: '(^|\\n)\\s*S\\s*[:.)][\\s\\S]*\\n\\s*O\\s*[:.)][\\s\\S]*\\n\\s*A\\s*[:.)][\\s\\S]*\\n\\s*P\\s*[:.)]', flags: 'i' },
            { name: 'Gives both measurements', uses: '139[\\s\\S]*141|141[\\s\\S]*139' },
            { name: 'Says healthy or no pain', uses: 'healthy|no pain|pain.free|none', flags: 'i' },
            { name: 'No diagnosis words', lacks: 'torn|tear|sprain|fracture', flags: 'i' },
            { name: 'Between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with a line that says PRACTICE baseline, healthy volunteer.',
            'Under S say no pain; under O give both measurements; under A say a healthy baseline; under P say recheck only after an injury.',
          ],
          solution: 'PRACTICE baseline note, healthy volunteer.\nS: Healthy, no pain, no past injury to either knee.\nO: Both knees look the same, no swelling. Active flexion left 139°, right 141°. Even walking.\nA: Healthy baseline for both knees; the two sides match within 2 degrees.\nP: Keep on file for comparison. No treatment. Repeat the same method if an injury ever occurs.',
          review: 'Marked as practice, four labeled parts, both numbers under Objective, no diagnosis, and a plan that is only to keep the baseline.',
          after: 'You have now done the full loop on a healthy partner: ask, look, measure, write.',
        },
      },
      {
        note: {
          prompt: 'List three things your tests found: one error to fix, one place you were slow, and one thing that worked.',
          example: 'Fix: the Ottawa knee rule had a wrong word. Slow: red flags were hard to find. Worked: the five-box order.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Test it, find the gaps, fix the worst first, and ask someone who knows more to read it. Improving is the work.' },
    ],
    recap: [
      'Check your playbook three ways: is it right (matched to sources), usable (a case to a plan in minutes) and safe (red flags and refer on every card).',
      'Repeat a measurement and compare: an average and a small spread show you are measuring the same way each time.',
      'A baseline on a healthy partner shows what normal looks like for that person. Only look, find landmarks and measure gentle motion.',
      'Log every gap, fix the worst first, and ask someone with more training to read your work.',
    ],
    words: [
      { term: 'baseline', means: 'a measurement of normal, taken before any injury, to compare against later' },
      { term: 'repeatable', means: 'giving about the same result each time it is done the same way' },
      { term: 'usability test', means: 'trying a tool in a realistic situation to find what slows people down' },
      { term: 'volunteer', means: 'a healthy person who agrees to help with practice' },
    ],
    homework: {
      deed: 'Test your cards on three scenarios and write a practice baseline',
      how: '1. Have a friend read you three short injury stories (one ankle, one knee, one shoulder). Use only your cards. Write how long each took and where you hunted for a line.\n2. With a healthy volunteer who says yes, look at both knees or ankles, then measure gentle active motion with a phone goniometer app, twice per side. No forcing and no stress tests; stop if anything hurts.\n3. Write the practice baseline note in SOAP form, marked PRACTICE.\n4. List three fixes and make them. If you can, show your cards to a coach, athletic trainer or physical therapist for comments.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'at202-16',
    title: 'Project: finish it, show it, say it',
    minutes: 13,
    goals: [
      'Assemble the playbook with a cover, a contents list and sources',
      'Describe the project on a résumé and in an interview',
      'Name the next steps toward an athletic training career',
    ],
    steps: [
      {
        say: 'Last lesson of the project. You have the pieces and you have tested them. Now you finish the playbook, and learn how to talk about it.',
        board: {
          title: 'AT 202 · Your Project: finish and show',
          lines: [
            'Assemble: cover, contents, cards, forms, sources',
            'Review: someone knowledgeable reads it',
            'Show it: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with assembly. Cover with title, name, date and what it is. Then contents, the history form, four cards, SOAP and SBAR pages, sources.',
        board: {
          title: 'Assembling the playbook',
          lines: [
            'Cover: title, name, date, “study aid, not medical advice”',
            'Contents: one line per card',
            'History form, four region cards',
            'Blank SOAP and SBAR pages',
            'Sources, and your practice baseline note',
          ],
        },
      },
      { say: 'Date every version. A guide from December and one updated in June are different, and the date tells the reader which one they hold.' },
      { say: 'Have someone knowledgeable read it: a coach, athletic trainer, physical therapist or professor. Ask what is wrong, missing, or should be cut.' },
      {
        check: {
          ask: 'A trainer reads your playbook and points out an error in your shoulder card. What should you do?',
          replies: [
            'Argue; you worked hard on it',
            'Thank them, check the fact in a source, fix it, and update the date',
            'Delete the shoulder card',
          ],
          right: 1,
          why: 'A reviewer’s correction is the most useful feedback you will get. Check it against a source, fix it, and note the new version date.',
        },
      },
      {
        say: 'Now how to name it. A résumé line has three parts: a strong verb, what you made, and a result with a number. Keep it short, true and specific.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you made + a result',
            '“Built a 4-region injury assessment guide with red flags”',
            '“Tested it on 3 practice cases and fixed 5 gaps”',
            'Be true: only what you actually did',
            'Not “helped with” or “responsible for”',
          ],
        },
      },
      { say: 'Keep every bullet honest. Say you built a guide and tested it, not that you treated athletes. An employer will ask, and the truth is strong enough.' },
      { say: 'Put it where people can see it: a folder you can email, a PDF, or a portfolio page. Take out anything private, such as a partner’s name.' },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your playbook project, one per line. Each starts with a strong verb and includes a number.',
          starter: 'Helped with a project.',
          tests: [
            { name: 'Two or three lines', paragraphs: [1, 1] },
            { name: 'Starts with a strong verb', uses: '(^|\\n)\\s*[-•*]?\\s*(Built|Created|Designed|Wrote|Developed|Tested|Measured|Assembled|Produced|Drafted)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the assessment or injury', uses: 'assessment|injur|orthopedic|exam|sideline', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'helped with|responsible for|worked on|assisted with', flags: 'i' },
            { name: 'Between 20 and 70 words', words: [20, 70] },
          ],
          hints: [
            'Start each line with a verb like Built, Tested or Wrote.',
            'Add what you made, and a number: four region cards, three practice cases, five fixes.',
          ],
          solution: 'Built a 4-region injury assessment guide (ankle, knee, shoulder, back) with red flags and referral rules.\nTested it on 3 practice cases, measured a healthy baseline twice and fixed 5 gaps found by a reviewer.',
          review: 'Two bullets, each beginning with a strong verb, stating what was made, with a number. True and specific; no weak phrases.',
          after: 'Those two lines tell an employer more than “interested in sports medicine” ever could.',
        },
      },
      {
        say: 'In an interview, the question is “Tell me about a project.” Use a simple shape: the situation, what you did, what happened, what you learned.',
      },
      {
        say: 'Your story: you wanted to remember the exam under pressure, so you built cards, tested them on cases and fixed what failed. Name one real flaw.',
      },
      {
        explain: {
          ask: 'In your own words: tell your project story as a sixty-second interview answer. What did you build, what went wrong, what did you learn?',
          look: ['built', 'tested', 'wrong', 'fixed', 'learned', 'red flag'],
          model: 'I built a pocket guide of the injury exam. When I tested it on practice cases I found the red flags hard to spot, so I moved them to a marked box. I learned to test a tool in use before I trust it.',
        },
      },
      { say: 'There is no shame in not knowing yet. Every trainer you admire once started with a roll of tape and a lot of questions.' },
      {
        say: 'And what next? Real certification comes with real training. Start with a CPR and AED course, from the American Heart Association or the Red Cross.',
        board: {
          title: 'What to learn next',
          lines: [
            'CPR, AED and first aid certification',
            'Volunteer or shadow a trainer or PT with a team',
            'AT degree: a master’s from an accredited program',
            'The national board exam, and your state’s license rules',
            'Or a path to PT, physician assistant or medicine',
          ],
        },
      },
      {
        check: {
          ask: 'Which step is a good next move after finishing your playbook?',
          replies: [
            'Start treating teammates’ injuries',
            'Take a CPR and AED course and ask to shadow a certified athletic trainer',
            'Stop, since you have learned it all',
          ],
          right: 1,
          why: 'Certification and supervised experience are how you earn the right to treat. Until then, your skill is in noticing, measuring, writing and referring.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You made something real, tested it, and learned to describe it. Keep it, update it, and show it to people who can teach you more.' },
    ],
    recap: [
      'Assemble the playbook with a cover (what it is and is not), a date, contents, forms, cards, sources and your practice note.',
      'Have a knowledgeable person review it, then check, fix and re-date.',
      'A résumé bullet is a strong verb, what you made and a number, and it is only what you really did.',
      'Next steps: CPR and AED certification, shadowing a trainer or therapist, and an accredited athletic training degree and board exam.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line that says what you did and what came of it' },
      { term: 'accredited program', means: 'a school program checked and approved by an official board' },
      { term: 'certification', means: 'proof from an official body that you have met a standard' },
    ],
    homework: {
      deed: 'Finish the playbook, get it reviewed and write your résumé lines',
      how: '1. Assemble the playbook: cover, date, contents, history form, four cards, SOAP and SBAR pages, sources, practice note.\n2. Ask a coach, athletic trainer, physical therapist or professor to read it, and write down their comments. Fix one thing and re-date.\n3. Write two résumé bullets and a sixty-second spoken story. Practice it aloud once, even to a mirror.\n4. Look up the National Athletic Trainers’ Association and the Board of Certification websites, and write three facts you learned about the path.',
      link: 'https://www.nata.org',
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
  {
    ask: 'A 30-year-old twisted his knee. The kneecap and fibula head are not tender, he can take four steps, but he cannot bend the knee to 90 degrees. By the Ottawa knee rules, what follows?',
    replies: [
      'No X-ray is needed, since only age matters',
      'An X-ray only if the knee is also very swollen',
      'An X-ray, because being unable to bend to 90 degrees is a positive rule',
      'A wait of one week before any decision',
    ],
    right: 2,
    why: 'Any one positive Ottawa knee rule, including being unable to flex to 90 degrees, calls for an X-ray.',
  },
  {
    ask: 'An injured knee bends to 112 degrees and the other bends to 140. About what percent of the good side’s bend is lost?',
    replies: ['20%', '28%', '80%', '12%'],
    right: 0,
    why: '(140 − 112) ÷ 140 = 0.20, so 20%. The 80% figure is the injured knee as a share of the good one, which is a different number.',
  },
  {
    ask: 'A 12-year-old is tender over the growth plate at the lower end of her shin bone after a fall, and the first X-ray looks normal. What is the best approach?',
    replies: [
      'Let her play, since the X-ray was normal',
      'Tape the ankle and let her play',
      'Wait for the tenderness to fade',
      'Protect it as a possible plate fracture and let the physician decide the follow-up',
    ],
    right: 3,
    why: 'A growth plate is weaker than the ligaments around it, and small plate injuries can hide on early X-rays. Protect it and send it to the physician.',
  },
  {
    ask: 'Right after an ACL tear, a knee’s drawer test looks firm. Why can that be misleading?',
    replies: [
      'The ligament heals within hours',
      'Swelling and tight hamstrings can hold the shin still and hide the laxity',
      'The drawer test checks the PCL only',
      'A torn ACL always shows on a drawer test',
    ],
    right: 1,
    why: 'Guarding and swelling hold the shin in place, so a drawer test can look falsely normal. The Lachman test is more reliable in a fresh knee.',
  },
  {
    ask: 'A pitcher is asked to lower his arm slowly from the side, and it drops suddenly. Which problem should you suspect?',
    replies: [
      'An AC joint sprain',
      'A weak deltoid from tiredness',
      'A C7 nerve root problem',
      'A large rotator cuff tear',
    ],
    right: 3,
    why: 'A positive drop arm test points at a large cuff tear, which needs a physician and imaging.',
  },
  {
    ask: 'Lifting a gymnast’s straight leg, pain shoots down the back of the leg at 45 degrees. What does this suggest?',
    replies: [
      'An irritated nerve root, which should be referred',
      'Normal hamstring stiffness in every athlete',
      'A torn ACL',
      'A dislocated hip',
    ],
    right: 0,
    why: 'Leg pain that travels down the leg between about 30 and 70 degrees is a positive straight leg raise and suggests nerve root irritation.',
  },
  {
    ask: 'In an SBAR call to the team physician, which line belongs under “R”?',
    replies: [
      '“He planted and twisted at 7:42.”',
      '“I suspect an ACL tear.”',
      '“Can you see him tomorrow for imaging? He is on crutches.”',
      '“He had no previous injury to the knee.”',
    ],
    right: 2,
    why: 'The R is the Recommendation, the request. The first line is the Situation, the second is the Assessment, and the last is Background.',
  },
  {
    ask: 'Which of these belongs in the Objective part of a SOAP note?',
    replies: [
      '“It feels loose,” he says.',
      'Right ankle measures 2.5 cm larger than the left.',
      'I think he will be back in a week.',
      'Ice and recheck on Friday.',
    ],
    right: 1,
    why: 'A measured finding belongs in Objective. His words are Subjective, the prediction is Assessment, and the follow-up is the Plan.',
  },
  {
    ask: 'You have decided a guard is out for the title game. The coach says, “Everybody tapes it.” What is the best next move?',
    replies: [
      'Calmly repeat the decision, say what she can do, and give a recheck time',
      'Let her play if she tapes it',
      'Give the coach her full diagnosis to convince him',
      'Leave the decision to the athlete’s mother',
    ],
    right: 0,
    why: 'Stay calm, repeat the decision, offer what she can do and when you will recheck. The decision is yours and the physician’s, and the diagnosis stays private without her consent.',
  },
  {
    ask: 'While testing your playbook, which result best shows a card is usable?',
    replies: [
      'It is printed neatly with colors',
      'It is five pages long and very detailed',
      'From a friend’s case you find the red flags and next step in minutes using only the card',
      'It has the most tests of any card',
    ],
    right: 2,
    why: 'A card is a tool for a hard moment, so the test is speed and clarity from case to plan. Looks and length do not make it usable.',
  },
];
