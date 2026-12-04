// SMED 201 — Intro to Sports Medicine. Professor Priya Raghunathan, the
// Treatment Room (the Training Hall, Laurelcrest). The sports medicine team
// and the years each road takes, the injuries sport produces by region, how
// they are diagnosed and treated, and the roads to medical, PT and PA school.
// Its stations: 0 the demonstration table (the skeleton), 1 the treatment
// tables (Bea, the practice patient), 2 the taping bench (Marcus, the student
// trainer). Needs KIN 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'smed201-1',
    title: 'The sports medicine team and its roads',
    minutes: 13,
    goals: [
      'Name the members of a sports medicine team and what each does',
      'Tell a primary care sports physician from an orthopedic surgeon',
      'Add up the years each road takes after high school',
    ],
    steps: [
      {
        say: 'Welcome to Sports Medicine. I am Professor Raghunathan. I spent twenty years on sidelines beside doctors, therapists and coaches. Today you meet them.',
        board: {
          title: 'SMED 201 · Lesson 1: The team and its roads',
          lines: [
            'Who is on the team around an athlete',
            'Two kinds of team physician',
            'Trainer, therapist, physician assistant',
            'How many years each road takes',
          ],
        },
      },
      { say: 'No one person does it all. An injured athlete passes through several pairs of hands, and each one knows something the others do not.' },
      {
        say: 'Start with the doctors. Two kinds work in sports. One is a primary care sports medicine physician. The other is an orthopedic surgeon.',
        board: {
          title: 'The two team physicians',
          lines: [
            'Primary care sports medicine: a doctor who trained in',
            '  family medicine, pediatrics or similar, then a fellowship',
            '  Treats most injuries and illness without surgery',
            'Orthopedic surgeon: bones, joints, ligaments, tendons',
            '  Operates when surgery is the best answer',
          ],
        },
      },
      { say: 'Think of the primary care sports doctor as the quarterback of the medical side. She treats most injuries and knows when to call a surgeon.' },
      {
        check: {
          ask: 'A runner has a stress reaction in her shin. Rest, a boot and a rehab plan should heal it without surgery. Who is most likely to lead her care?',
          replies: [
            'An orthopedic surgeon, because bones are involved',
            'A primary care sports medicine physician',
            'A radiologist',
          ],
          right: 1,
          why: 'Most sports injuries heal without surgery, and the primary care sports physician manages those. A surgeon is brought in when an operation is likely.',
        },
      },
      {
        say: 'Next, the people beside the athlete every day. The athletic trainer is first on the field, and the physical therapist leads longer rehab.',
        board: {
          title: 'The day-to-day team',
          lines: [
            'Athletic trainer: first on scene, taping, daily care',
            'Physical therapist: designs and runs rehab (DPT degree)',
            'Physician assistant: diagnoses and prescribes, with a doctor',
            'Strength coach: builds the training that prevents injury',
            'Dietitian, sports psychologist, team nurse, radiologist',
          ],
        },
      },
      { say: 'The radiologist reads the X-rays and MRIs, and rarely meets the athlete. Still, the whole team waits for that report.' },
      { say: 'Titles can confuse. A team doctor is a physician. A physical therapist is not a medical doctor, though she holds a doctorate in her own field.' },
      {
        lab: {
          title: 'Follow one ankle through the team',
          at: 1,
          intro: 'Come to the treatment tables. Bea has rolled her ankle in practice. We will follow her through the team, person by person.',
          steps: [
            {
              do: 'The athletic trainer reaches her first',
              see: 'The athletic trainer kneels beside her, asks what happened, checks the ankle and sees she cannot bear weight. He stops practice for her and calls the team physician.',
            },
            {
              do: 'The physician decides about an X-ray',
              ask: 'Bea cannot take four steps and is tender over the bone. Who decides whether she needs an X-ray?',
              replies: [
                'The strength coach',
                'The physician, using the exam and what the trainer found',
                'The athlete herself',
              ],
              right: 1,
              why: 'Ordering imaging is a medical decision. The trainer\'s findings help, but the physician (or another licensed provider) decides.',
            },
            {
              do: 'The X-ray shows no break',
              see: 'The radiologist\'s report says no fracture. The diagnosis is a moderate ankle sprain, and the physician writes the plan: a brace, early motion and rehab.',
            },
            {
              do: 'Plan the rehab',
              ask: 'Who builds the weeks of exercises to restore her motion and strength?',
              replies: [
                'The radiologist',
                'A physical therapist or athletic trainer',
                'The dietitian',
              ],
              right: 1,
              why: 'Rehabilitation is the work of the physical therapist, or the athletic trainer in a team setting. The radiologist reads images and the dietitian guides food.',
            },
            {
              do: 'Keep the rest of her fit',
              see: 'The strength coach designs upper-body and core work she can do now. The dietitian makes sure she is eating enough to heal. Bea returns to practice in stages.',
            },
          ],
          record: 'In your own words: which person on this team interested you most, and why?',
          after: 'One ankle, six people. That is a sports medicine team.',
        },
      },
      {
        say: 'Now the roads. Every one of these jobs takes years of school, and the years differ. Add them up before you pick.',
        board: {
          title: 'Years after high school (typical)',
          lines: [
            'Athletic trainer: 4 + about 2 (master\'s) = about 6',
            'Physical therapist: 4 + 3 (DPT) = about 7',
            'Physician assistant: 4 + 2 to 3 (master\'s) = about 6–7',
            'Family medicine sports doctor: 4 + 4 + 3 + 1–2 = 12–13',
            'Orthopedic surgeon: 4 + 4 + 5 + 1 = 14',
          ],
        },
      },
      { say: 'A physician spends four years in medical school, then residency, which is paid training in a specialty. A fellowship adds even more focus.' },
      { say: 'Residents are paid, but modestly, and work long hours. It is training and a job at once.' },
      { say: 'Every road ends in an exam and a license. Doctors take national boards, therapists the national PT exam, PAs their own national exam, trainers theirs.' },
      {
        solve: {
          title: 'Years to become an orthopedic surgeon',
          prompt: 'Four years of college, four of medical school, a five-year orthopedic residency and a one-year sports medicine fellowship. How many years after high school?',
          answer: 14,
          unit: 'years',
          hints: [
            'Add each stage in turn: college, medical school, residency, fellowship.',
            '4 + 4 = 8, then add the 5-year residency, then the 1-year fellowship.',
          ],
          solution: '4 (college) + 4 (medical school) + 5 (residency) + 1 (fellowship) = 14 years after high school.',
          after: 'Fourteen years. It is a long road, so be sure you love the work.',
        },
      },
      {
        check: {
          ask: 'Which of these roads is the shortest after a bachelor\'s degree?',
          replies: [
            'Medical school and residency',
            'A three-year doctor of physical therapy',
            'An athletic training master\'s of about two years',
          ],
          right: 2,
          why: 'Entry-level athletic training is a master\'s degree of about two years. A DPT takes about three, and medical school with residency takes seven years or more.',
        },
      },
      {
        note: {
          prompt: 'Of all the jobs on the team, which one would you most like to spend a day watching? Why?',
          example: 'The physical therapist: I like seeing someone get stronger step by step.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the picture: a team with a captain for the medical side, a surgeon in reserve, and a rehab crew that stays by the athlete.' },
    ],
    recap: [
      'A team physician is either a primary care sports medicine doctor, who manages most injuries, or an orthopedic surgeon, who operates.',
      'The athletic trainer is first on scene. Physical therapists lead rehab, and physician assistants work with doctors.',
      'Strength coaches, dietitians, psychologists and radiologists complete the team.',
      'Years after high school: trainer or PA about 6 to 7, PT about 7, family medicine sports doctor 12 to 13, orthopedic surgeon 14.',
    ],
    words: [
      { term: 'team physician', means: 'the doctor who leads the medical care of a team' },
      { term: 'orthopedic surgeon', means: 'a doctor who treats bones, joints, ligaments and tendons, including by surgery' },
      { term: 'residency', means: 'paid training in a medical specialty after medical school' },
      { term: 'fellowship', means: 'extra training in a sub-specialty after residency' },
      { term: 'physical therapist', means: 'a clinician who treats movement problems with exercise and manual care; new PTs earn a DPT' },
      { term: 'physician assistant', means: 'a clinician who examines, diagnoses and prescribes as part of a team with a physician' },
    ],
    homework: {
      deed: 'Interview one health professional about their road',
      how: 'Ask someone who works in health care (a nurse, therapist, doctor, trainer, PA) for 15 minutes. Ask: what did you study, how many years was it, what is a normal day, what surprised you? Write the answers in a page and add up the years of school after high school.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'smed201-2',
    title: 'Common injuries in sport by region',
    minutes: 13,
    goals: [
      'Tell a sprain from a strain, a fracture and an overuse injury',
      'Name the usual injury of each region, from shoulder to foot',
      'Work out an injury rate per 1,000 athlete-exposures',
    ],
    steps: [
      {
        say: 'Sport hurts in patterns. The same injuries come back year after year, in the same joints. Learn the pattern and you know what to look for.',
        board: {
          title: 'SMED 201 · Lesson 2: Injuries by region',
          lines: [
            'Five words to keep straight',
            'Acute vs. overuse',
            'Shoulder and elbow, back and hip',
            'Knee, lower leg, ankle and foot',
          ],
        },
      },
      { say: 'Sport injuries fall into a handful of kinds. Let me give you the words doctors use, because they are used exactly.' },
      {
        say: 'Five words. Sprain: a hurt ligament. Strain: a hurt muscle or tendon. Fracture: a broken bone. Contusion: a bruise. Dislocation: a joint out of place.',
        board: {
          title: 'Five words',
          lines: [
            'Sprain: ligament (joins bone to bone)',
            'Strain: muscle or tendon (tendon joins muscle to bone)',
            'Fracture: bone',
            'Contusion: bruise of muscle or other soft tissue',
            'Dislocation: bone out of its joint',
          ],
        },
      },
      {
        say: 'Injuries come two ways. Acute is a single event, like a twisted ankle. Overuse builds slowly when training load outruns what the tissue can handle.',
      },
      {
        check: {
          ask: 'A volleyball player\'s knee pain has grown for six weeks since she doubled her jumping drills. No single moment hurt it. What is this?',
          replies: [
            'An acute injury',
            'An overuse injury',
            'A dislocation',
          ],
          right: 1,
          why: 'Pain that builds over weeks with a jump in training load is overuse. Doing too much too soon is the classic cause.',
        },
      },
      {
        lab: {
          title: 'Where the injuries happen',
          at: 0,
          intro: 'Come to the demonstration table, where the skeleton stands. We will put a finger on the usual injuries, region by region.',
          steps: [
            {
              do: 'Point to the outer ankle',
              see: 'On the outer side of the ankle three ligaments connect the outer leg bone to the foot. When the foot rolls inward, the one in front, the ATFL, is the one that tears first.',
            },
            {
              do: 'Which ligament is most often hurt in a rolled ankle?',
              ask: 'The foot rolls inward. Which structure is injured most often?',
              replies: [
                'The ligaments on the outer side, mainly the ATFL',
                'The Achilles tendon',
                'The ACL',
              ],
              right: 0,
              why: 'Inversion stretches the outer-side ligaments, and the ATFL is the weakest of them. A lateral ankle sprain is among the most common sports injuries.',
            },
            {
              do: 'Move up to the knee',
              see: 'Inside the knee, the ACL crosses from the thigh bone to the shin bone. It keeps the shin from sliding forward under the thigh, and from rotating too far when you cut or land.',
            },
            {
              do: 'Think through how it tears',
              ask: 'Which move most often tears the ACL?',
              replies: [
                'A sudden stop, cut or awkward landing, often with no contact',
                'Walking up stairs',
                'Long, slow distance running',
              ],
              right: 0,
              why: 'Most ACL tears happen without contact, when an athlete plants a foot and pivots or lands off balance. Many hear or feel a pop.',
            },
            {
              do: 'Look at the shoulder',
              see: 'A shallow socket and a big arm bone make the shoulder the most mobile joint, and one of the easiest to injure. A cuff of four small muscles and their tendons holds the ball in the socket.',
            },
          ],
          record: 'In your own words: why is the knee\'s ACL hurt by a pivot rather than a straight-ahead run?',
          after: 'Now you can see the ankle, the knee and the shoulder in your head. That is the first step in diagnosis.',
        },
      },
      { say: 'Now the regions, from the top down. Everything on the next boards is common, so you will meet each of them many times.' },
      {
        say: 'Shoulder and elbow first. Throwers and swimmers often hurt the rotator cuff. A fall on the shoulder can sprain the AC joint, a separated shoulder.',
        board: {
          title: 'Shoulder and elbow',
          lines: [
            'Rotator cuff strain or tendinopathy: overhead sport',
            'AC joint sprain: fall on the point of the shoulder',
            'Shoulder dislocation: the ball slips out the front',
            'Elbow: tennis elbow (outer), golfer\'s elbow (inner)',
            'Pitchers: the inner elbow ligament (UCL)',
          ],
        },
      },
      {
        say: 'Wrist, back and hip. A fall on the hand can break the scaphoid. Teen gymnasts get back stress fractures. Groin strains hit soccer and hockey players.',
        board: {
          title: 'Wrist, back and hip',
          lines: [
            'Scaphoid fracture: fall on an outstretched hand',
            '  (pain at the base of the thumb, easy to miss early)',
            'Low back strain; stress fracture in teen gymnasts',
            'Groin (adductor) strain, hip flexor strain',
          ],
        },
      },
      {
        say: 'The knee. Besides the ACL, there are the MCL on the inner side, the meniscus (a cushion that can tear in a twist), and pain around the kneecap.',
        board: {
          title: 'The knee',
          lines: [
            'ACL: pivot or landing, often a pop',
            'MCL: a blow to the outside of the knee',
            'Meniscus: a twist, then catching or locking',
            'Patellofemoral pain: around the kneecap, from overuse',
            'Patellar tendinopathy: "jumper\'s knee"',
          ],
        },
      },
      {
        say: 'Below the knee: shin splints (medial tibial stress syndrome), stress fractures, Achilles tendon trouble, and heel pain from the plantar fascia.',
        board: {
          title: 'Lower leg, ankle and foot',
          lines: [
            'Shin splints (MTSS): pain along the inner shin',
            'Stress fractures: tibia and foot bones from overuse',
            'Achilles tendinopathy; a sudden pop can be a rupture',
            'Lateral ankle sprain: among the most common of all',
            'Plantar fasciitis: heel pain with the first steps',
          ],
        },
      },
      {
        check: {
          ask: 'A basketball player lands from a jump, hears a pop, and the knee swells within hours. Which is the most likely injury?',
          replies: [
            'Shin splints',
            'ACL tear',
            'Plantar fasciitis',
          ],
          right: 1,
          why: 'A pop with a pivot or landing and quick swelling is the classic ACL story. Shin splints and plantar fasciitis build gradually.',
        },
      },
      { say: 'Doctors compare risk with a rate, not a count. A big team has more injuries than a small one, so we divide by how much exposure there was.' },
      { say: 'One athlete-exposure is one athlete in one practice or game. Rate is injuries divided by exposures, times 1,000. Games usually run higher.' },
      {
        solve: {
          title: 'An injury rate',
          prompt: 'A team of 25 athletes holds 40 practices and 10 games. Every athlete takes part in all of them. They record 14 injuries. What is the injury rate per 1,000 athlete-exposures?',
          answer: 11.2,
          tolerance: 0.1,
          unit: 'per 1,000 AE',
          hints: [
            'First count the exposures: 25 athletes × (40 + 10) events.',
            '25 × 50 = 1,250 AEs. Then 14 ÷ 1,250 × 1,000.',
          ],
          solution: 'AEs = 25 × 50 = 1,250. Rate = 14 ÷ 1,250 × 1,000 = 11.2 injuries per 1,000 athlete-exposures.',
          after: 'Now you can compare a small team with a large one, or one sport with another.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a sprain and a strain, and an acute and an overuse injury?',
          look: ['ligament', 'muscle', 'tendon', 'single', 'slowly'],
          model: 'A sprain is a ligament injury, and a strain is a muscle or tendon injury. An acute injury happens in a single moment, like a twisted ankle. An overuse injury builds slowly because training outruns what the tissue can take.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn to how doctors find out which one it is, and what they do about it.' },
    ],
    recap: [
      'A sprain is a ligament, a strain is a muscle or tendon, a fracture is a bone, a contusion is a bruise. Acute is one moment, overuse builds up.',
      'Lateral ankle sprains are among the most common sports injuries. The ACL tears most often in a pivot or landing.',
      'Each region has its own usual injuries: rotator cuff, AC joint, tennis elbow, groin strain, meniscus, shin splints, Achilles trouble.',
      'Injury rate = injuries ÷ athlete-exposures × 1,000.',
    ],
    words: [
      { term: 'sprain', means: 'an injury to a ligament' },
      { term: 'strain', means: 'an injury to a muscle or tendon' },
      { term: 'overuse injury', means: 'one that builds slowly when training outruns what a tissue can handle' },
      { term: 'ACL', means: 'the anterior cruciate ligament, which stabilizes the knee against sliding and twisting' },
      { term: 'athlete-exposure', means: 'one athlete taking part in one practice or game, used to count injury rates' },
      { term: 'stress fracture', means: 'a small crack in a bone from repeated load' },
    ],
    homework: {
      deed: 'Map the injuries of a sport you know on one page',
      how: 'Pick a sport you play or watch. On one page, draw a simple body and mark the three injuries you would expect most often, with the word for each (sprain, strain, overuse) and how each usually happens. Then look up one fact on a source like the NCAA injury surveillance reports or the American Academy of Orthopaedic Surgeons.',
      link: 'https://orthoinfo.aaos.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'smed201-3',
    title: 'Diagnosis and treatment: imaging, injections, surgery',
    minutes: 14,
    goals: [
      'Match an imaging test to the question being asked',
      'Apply the Ottawa ankle rules to decide on an X-ray',
      'Describe the ladder of treatment from rest to surgery',
    ],
    steps: [
      {
        say: 'Most diagnoses are made before any machine is switched on. They come from a story, a look and a pair of hands. The scan only confirms or refines.',
        board: {
          title: 'SMED 201 · Lesson 3: Diagnosis and treatment',
          lines: [
            'History and exam come first',
            'X-ray, CT, MRI, ultrasound: which for what',
            'The Ottawa ankle rules',
            'The ladder: rest, rehab, drugs, injections, surgery',
          ],
        },
      },
      { say: 'A good doctor asks how it happened, what it feels like and what makes it worse, then examines. She has a short list before she orders anything.' },
      {
        say: 'Imaging is a set of tools, and each answers a different question. The skill is picking the right one.',
        board: {
          title: 'Imaging tools',
          lines: [
            'X-ray: bone. Fast, cheap, low radiation. Fractures.',
            'CT: detailed bone in 3D. More radiation.',
            'MRI: soft tissue. Ligament, meniscus, cartilage. No radiation.',
            'Ultrasound: tendons, muscle, fluid; live motion, no radiation',
          ],
        },
      },
      { say: 'Notice the trade-offs. An X-ray cannot see a torn ligament well, and an MRI is slow and costly. Match the tool to the question.' },
      {
        check: {
          ask: 'A teenager twisted his knee, and it now catches and locks. An X-ray looks normal. Which test best shows a torn meniscus?',
          replies: [
            'A second X-ray',
            'MRI',
            'A CT scan of the bone',
          ],
          right: 1,
          why: 'The meniscus is cartilage, a soft tissue that X-rays barely show. MRI shows it clearly and uses no radiation.',
        },
      },
      {
        say: 'Doctors use rules so they do not order scans that will not help. The best known is the Ottawa ankle rules: they say when an ankle X-ray is needed.',
        board: {
          title: 'Ottawa ankle rules (X-ray if pain near the ankle and...)',
          lines: [
            'Bone tenderness at the back edge or tip of either ankle bone',
            '  (the lower 6 cm, about 2.4 inches)',
            'OR cannot take four steps, right away and now',
            'No to both: a fracture is very unlikely',
          ],
        },
      },
      {
        lab: {
          title: 'Does her ankle need an X-ray?',
          at: 1,
          intro: 'Back to the treatment tables. Bea\'s ankle is the case. You will use the Ottawa rules, and decide.',
          steps: [
            {
              do: 'Press along the bone tips',
              see: 'You press the back edge and tip of the outer ankle bone, then the inner one. Bea feels soreness in the soft tissue in front, but the bony edges themselves are not tender.',
            },
            {
              do: 'Ask her to take four steps',
              see: 'She takes four steps with a limp. It hurts, but she completes them, both right away and now.',
            },
            {
              do: 'Apply the rules',
              ask: 'Pain is near the ankle, there is no bone-tip tenderness, and she can walk four steps. Does she need an X-ray?',
              replies: [
                'Yes, every ankle injury needs one',
                'No: a fracture is very unlikely by these rules',
                'Yes, but only an MRI',
              ],
              right: 1,
              why: 'Neither rule is positive, so a fracture is very unlikely. The rules are good at ruling a fracture out, which saves her an X-ray and the radiation.',
            },
            {
              do: 'Change the story',
              ask: 'Now she cannot take four steps and the back of the outer bone is tender. What changes?',
              replies: [
                'Nothing, she just needs ice',
                'Both are positive, so she gets an X-ray',
                'She needs surgery today',
              ],
              right: 1,
              why: 'Either bone tenderness or being unable to take four steps makes the rule positive. A positive rule means an X-ray, which may show a break.',
            },
          ],
          record: 'In your own words: why is a rule that rules fractures out useful to a team doctor?',
          after: 'Good. The rule saves scans, and it also saves time on a busy sideline.',
        },
      },
      {
        say: 'Now treatment. It works like a ladder: start at the bottom and climb only as far as needed. Some, like a badly broken bone, start at the top.',
        board: {
          title: 'The ladder of care',
          lines: [
            '1 Protect, relative rest, early gentle motion',
            '2 Rehabilitation: exercise and loading (physical therapy)',
            '3 Medicine: pain relievers such as ibuprofen',
            '4 Injections: corticosteroid, others',
            '5 Surgery: when the lower steps fail, or the injury needs it',
          ],
        },
      },
      { say: 'Most injuries are healed on rungs one and two. What surprises people is how much rehab, rather than any drug, does the work.' },
      { say: 'Ice and elevation add comfort in the first days, but the evidence that they speed healing is weaker than people think. Gentle early motion helps more.' },
      {
        say: 'Ibuprofen and similar drugs ease pain and swelling, but they can irritate the stomach and strain the kidneys, so they are used briefly and with care.',
      },
      {
        say: 'Injections. A corticosteroid shot calms inflammation for weeks. Doctors limit how many, because repeated doses can weaken tissue.',
        board: {
          title: 'Injections',
          lines: [
            'Corticosteroid: strong anti-inflammatory; relief for weeks',
            '  repeated shots may weaken tendon or cartilage',
            'Hyaluronic acid: a gel for knee arthritis; evidence mixed',
            'PRP (platelet-rich plasma): your own blood; evidence mixed',
          ],
        },
      },
      {
        say: 'Surgery has a small toolbox. In arthroscopy a camera and tiny tools go through small cuts. In reconstruction, a tendon graft replaces a torn ligament.',
        board: {
          title: 'Common sports surgeries',
          lines: [
            'ACL reconstruction: a tendon graft replaces the ACL',
            'Meniscus: repair if it can heal, trim if it cannot',
            'Shoulder stabilization, rotator cuff repair',
            'Tommy John surgery: a graft rebuilds the inner elbow ligament',
            'Always: informed consent and months of rehab',
          ],
        },
      },
      {
        solve: {
          title: 'The right test',
          prompt: 'Answer in one word. A pitcher\'s elbow ligament (the UCL) is suspected to be torn, and an X-ray shows no break. Which imaging test shows ligaments best?',
          answer: 'MRI',
          accept: ['magnetic resonance imaging', 'an MRI', 'MRI scan', 'an MRI scan', 'MR arthrogram'],
          hints: [
            'It is the test that shows soft tissue best and uses a magnet.',
            'The three letters are M, R and I.',
          ],
          solution: 'MRI (magnetic resonance imaging) shows ligaments, tendons and cartilage well, with no radiation. Often a dye is injected into the joint to sharpen the picture.',
          after: 'MRI it is. Pair the question with the tool, and you will rarely go wrong.',
        },
      },
      {
        check: {
          ask: 'A 30-year-old asks for a steroid shot every month for a sore tendon. What is the main concern?',
          replies: [
            'Repeated shots can weaken the tendon',
            'Steroids make you taller',
            'The shot is the only effective treatment',
          ],
          right: 0,
          why: 'Corticosteroid injections are limited because repeated doses can weaken a tendon or cartilage. Rehab is usually the main treatment.',
        },
      },
      {
        note: {
          prompt: 'Explain the ladder of care to a friend in three sentences, as if they just hurt a knee.',
          example: 'You start with rest and gentle movement, then rehab. Medicine helps pain. Most of the time, shots or surgery come only if that fails.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the ladder: the least invasive thing that works. Surgery is real medicine, but rarely the first choice.' },
    ],
    recap: [
      'History and exam come first. Then pick imaging for the question: X-ray for bone, MRI for ligament and cartilage, ultrasound for tendon.',
      'The Ottawa ankle rules call for an X-ray if there is bone-tip tenderness near the ankle or the athlete cannot take four steps.',
      'Care is a ladder: protect and move, rehab, medicine, injections, then surgery.',
      'Corticosteroid shots are limited because repeated doses can weaken tissue. Surgery brings informed consent and months of rehab.',
    ],
    words: [
      { term: 'MRI', means: 'imaging by magnet that shows soft tissue such as ligament and cartilage' },
      { term: 'Ottawa ankle rules', means: 'a set of signs that decide whether an injured ankle needs an X-ray' },
      { term: 'corticosteroid injection', means: 'an anti-inflammatory shot into a joint or near a tendon' },
      { term: 'PRP', means: 'platelet-rich plasma, a concentrate of the patient\'s own blood injected to help healing; evidence is mixed' },
      { term: 'arthroscopy', means: 'surgery through small cuts using a camera and small tools' },
      { term: 'graft', means: 'tissue moved or donated to replace a torn ligament or tendon' },
    ],
    homework: {
      deed: 'Read about one injury\'s treatment from a trusted source',
      how: 'Pick one injury from last lesson. Read a patient page about it from a trusted source (such as OrthoInfo). Write down its diagnosis tests, the first treatment, when surgery is considered, and about how long recovery takes. Mark any claim that sounds too good to be true.',
      link: 'https://orthoinfo.aaos.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'smed201-4',
    title: 'From here to medicine, PT or PA school',
    minutes: 13,
    goals: [
      'Compare the paths to medical school, PT school and PA school',
      'Name the usual steps: courses, experience, application, exam, license',
      'Write a first plan for finding out which road suits you',
    ],
    steps: [
      {
        say: 'This is the lesson many of you came for. You want to know how to get from a classroom to one of those jobs. Here are the real steps.',
        board: {
          title: 'SMED 201 · Lesson 4: The roads',
          lines: [
            'Three roads: doctor, therapist, physician assistant',
            'What each school looks for',
            'Exams and licenses at the end',
            'How to test your choice before you commit',
          ],
        },
      },
      {
        say: 'Road one: doctor. Medical school is four years, with two kinds of degree: MD (allopathic) and DO (osteopathic). Both lead to a full license.',
        board: {
          title: 'Doctor: MD or DO',
          lines: [
            'Bachelor\'s degree plus required courses',
            'MCAT: the admission exam',
            '4 years of medical school, then residency (3–7 years)',
            'Licensing exams: USMLE (MD) or COMLEX (DO)',
            'DO training adds hands-on manipulation',
          ],
        },
      },
      {
        say: 'Required courses are usually biology, general and organic chemistry, biochemistry, physics and English. Check each school, since lists vary.',
      },
      {
        say: 'Road two: physical therapist. The degree is a doctor of physical therapy, the DPT, about three years after a bachelor\'s.',
        board: {
          title: 'Physical therapist (DPT)',
          lines: [
            'Bachelor\'s plus prerequisites: anatomy, physiology,',
            '  chemistry, physics, psychology, statistics',
            'Observation hours in PT clinics',
            'About 3 years of DPT school with clinical rotations',
            'National PT exam, then a state license',
          ],
        },
      },
      {
        say: 'Road three: physician assistant. A PA program takes two to three years, and you practice on a team with a doctor, seeing many of the same patients.',
        board: {
          title: 'Physician assistant (PA)',
          lines: [
            'Bachelor\'s plus prerequisites; many programs want',
            '  hundreds to thousands of hours of patient care',
            'About 2 to 3 years of PA school, with rotations',
            'PANCE: the national certifying exam',
            'Works in teams; the rules differ by state',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair of roads leads to a clinician who can examine, diagnose and prescribe, and is licensed after a national exam?',
          replies: [
            'PA and MD or DO',
            'Strength coach and dietitian',
            'Radiology technician and massage therapist',
          ],
          right: 0,
          why: 'Physicians and PAs diagnose and prescribe. The others do valuable work, but with a different scope of practice.',
        },
      },
      {
        lab: {
          title: 'A morning in a sports medicine clinic',
          at: 1,
          intro: 'Come to the treatment tables. Think of it as a clinic. We will follow one morning and see who does what, and what that work is really like.',
          steps: [
            {
              do: 'Sit in on a first visit with the physician',
              see: 'A college runner describes hip pain that has grown over a month. The physician asks about training, examines the hip, orders an X-ray, and explains what she suspects.',
            },
            {
              do: 'Notice the physician\'s years of training',
              ask: 'Which sequence got her to this chair?',
              replies: [
                'Bachelor\'s, medical school, residency, then a sports fellowship',
                'Bachelor\'s, a three-year DPT, then a license',
                'High school, then an apprenticeship',
              ],
              right: 0,
              why: 'A sports medicine physician finishes college, four years of medical school, residency in a field such as family medicine, and then a fellowship.',
            },
            {
              do: 'Watch the physical therapist\'s session',
              see: 'An hour with a patient: measuring motion, then stretches, balance work and strengthening, with changes made as she improves. The therapist spends far more time with the patient than the doctor does.',
            },
            {
              do: 'Talk with a student at the next table',
              ask: 'The student says, "I want to treat patients, but I am not sure which road." What is the best first step?',
              replies: [
                'Pick the highest-paying road',
                'Shadow people in each job and talk to them',
                'Wait until after graduation to think about it',
              ],
              right: 1,
              why: 'The roads overlap in early coursework (anatomy, chemistry), so you can keep options open. Shadowing shows you the real work before you spend years on it.',
            },
          ],
          record: 'In your own words: which of the three jobs would you most want to try for a day?',
          after: 'Nobody learns this from a catalogue. You learn it by seeing the work.',
        },
      },
      { say: 'Expect exams at both ends: the MCAT to get into medical school, and a national exam to be licensed on every road. Study steadily for months.' },
      {
        say: 'Schools look at more than grades. They want experience. Shadowing professionals, clinical or patient-care hours, volunteering and, for some, research.',
        board: {
          title: 'What schools look for',
          lines: [
            'Strong grades, especially in the science courses',
            'Admission exam (MCAT for doctors; check others)',
            'Shadowing and patient-care experience',
            'Letters from people who know your work',
            'A clear reason why this career',
          ],
        },
      },
      {
        say: 'You apply through central services: AMCAS for MD schools, AACOMAS for DO schools, PTCAS for PT school and CASPA for PA school.',
      },
      {
        say: 'It is expensive. Tuition for these programs runs to six figures at many schools, so look at each school\'s published cost and its loan data.',
      },
      {
        say: 'Other roads fit here too: athletic training, occupational therapy, nursing, sports dietetics, biomechanics. A gap year can teach a lot as well.',
      },
      {
        check: {
          ask: 'Which application service would a student use to apply to physician assistant programs?',
          replies: [
            'PTCAS',
            'AMCAS',
            'CASPA',
          ],
          right: 2,
          why: 'CASPA serves PA programs. PTCAS serves physical therapy, and AMCAS serves MD medical schools.',
        },
      },
      {
        say: 'Last, a thought. Your first choice does not have to be your last. Many students change roads after shadowing, and say it saved them years.',
      },
      {
        code: {
          title: 'Your first plan',
          kind: 'write',
          prompt: 'Write a short plan (three to five sentences) for finding out which road suits you. Name one road you want to look at first, one person or place you will shadow, and one course you will take or have taken.',
          starter: '',
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Names a road: doctor, PT, PA, trainer, nurse or another', uses: 'doctor|physician|medical school|\\bPT\\b|physical therap|\\bPA\\b|athletic train|trainer|occupational therap|nurs|dietit', flags: 'i' },
            { name: 'Names a person or place to shadow', uses: 'shadow|clinic|hospital|volunteer|interview', flags: 'i' },
            { name: 'Names a course', uses: 'course|class|biology|chemistry|anatomy|physiology|physics', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Sentence one: the road you will look at first. Sentence two: who or where you will shadow.',
            'Sentence three: a course (anatomy, chemistry, biology) and when you will take it.',
          ],
          solution: 'I want to look at physical therapy first, because I like helping people rebuild strength. I will ask a physical therapist at a local clinic whether I can shadow for a morning. I am taking anatomy next term, which is a prerequisite for most DPT programs. By spring I will also talk to a physician assistant and a team doctor, and I will decide what to look at next.',
          review: 'A concrete first step, a named person or place, and a real course. A plan that can be done this month.',
          after: 'A plan like that is already a good start. Now go do the first step.',
        },
      },
      {
        note: {
          prompt: 'List three questions you would ask a working professional about their road, and one thing you want to learn from the answer.',
          example: 'How many hours a week do you work? What would you do differently? What do you wish you had known?',
        },
      },
      { pause: PAUSE },
      { say: 'You do not need to know yet. You need to start looking. That is the whole assignment.' },
    ],
    recap: [
      'Doctor: bachelor\'s, MCAT, four years of medical school (MD or DO), then residency. Exams: USMLE or COMLEX.',
      'Physical therapist: bachelor\'s and prerequisites, about three years of DPT school, national PT exam and a state license.',
      'Physician assistant: bachelor\'s, patient-care hours, about two to three years of PA school, the PANCE exam.',
      'Schools want strong science grades, shadowing, patient-care hours and letters. Shadow several jobs before you commit.',
    ],
    words: [
      { term: 'MD', means: 'doctor of medicine, the allopathic medical degree' },
      { term: 'DO', means: 'doctor of osteopathic medicine, with the same license rights and added hands-on training' },
      { term: 'DPT', means: 'doctor of physical therapy, the degree physical therapists hold' },
      { term: 'PANCE', means: 'the national exam a physician assistant passes to be certified' },
      { term: 'MCAT', means: 'the standardized admission exam for medical school' },
      { term: 'shadowing', means: 'watching a working professional to learn what the job is really like' },
    ],
    homework: {
      deed: 'Ask to shadow someone in a health job for a morning',
      how: 'Choose one job from this unit and find one person who does it (a family member\'s doctor, a school nurse, a local PT clinic). Send a short, polite email or letter asking whether you could shadow for a morning, or at least ask them three questions. Keep a note of what you learn.',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A runner has a stress reaction in her shin that should heal without surgery. Which physician is most likely to lead her care?',
    replies: [
      'A primary care sports medicine physician',
      'An orthopedic surgeon',
      'A radiologist',
      'A neurosurgeon',
    ],
    right: 0,
    why: 'Most sports injuries heal without surgery, and the primary care sports physician manages those. A surgeon is brought in when an operation is likely.',
  },
  {
    ask: 'After a rolled ankle, who typically builds the weeks of rehabilitation exercises for an athlete on a team?',
    replies: [
      'The radiologist',
      'The athletic trainer or a physical therapist',
      'The team dietitian',
      'The orthopedic surgeon',
    ],
    right: 1,
    why: 'Rehabilitation is the work of athletic trainers and physical therapists. A radiologist reads images, a dietitian guides food, and a surgeon operates.',
  },
  {
    ask: 'How many years after high school does a sports medicine orthopedic surgeon train, with four college, four medical school, a five-year residency and a one-year fellowship?',
    replies: [
      '10 years',
      '12 years',
      '16 years',
      '14 years',
    ],
    right: 3,
    why: 'Four plus four plus five plus one is 14 years after high school.',
  },
  {
    ask: 'A swimmer\'s shoulder aches with every overhead stroke after months of heavy training and no single event started it. What kind of injury is this likely to be?',
    replies: [
      'An acute fracture',
      'A dislocation',
      'An overuse injury, such as rotator cuff tendinopathy',
      'An ACL tear',
    ],
    right: 2,
    why: 'Pain that builds with repeated overhead loading and no single event is overuse. The rotator cuff tendons are the common culprit.',
  },
  {
    ask: 'A team of 20 athletes holds 30 practices and games, and every athlete takes part in all of them. The team has 12 injuries. What is the rate per 1,000 athlete-exposures?',
    replies: [
      '20',
      '2',
      '0.6',
      '60',
    ],
    right: 0,
    why: 'Exposures are 20 × 30 = 600. Then 12 ÷ 600 × 1,000 = 20 injuries per 1,000 athlete-exposures.',
  },
  {
    ask: 'A teenager twisted his knee, and it now catches and locks. An X-ray is normal. Which test is best for seeing a torn meniscus?',
    replies: [
      'A repeat X-ray',
      'A bone scan only',
      'Doing nothing, since the X-ray was normal',
      'An MRI',
    ],
    right: 3,
    why: 'The meniscus is cartilage, a soft tissue that an X-ray barely shows. MRI shows it well and uses no radiation.',
  },
  {
    ask: 'An injured ankle has no tenderness at the bone tips and the athlete can take four steps. What do the Ottawa ankle rules say?',
    replies: [
      'A CT scan is required',
      'A fracture is very unlikely, so no X-ray is needed',
      'Surgery is required',
      'An X-ray is required for every ankle',
    ],
    right: 1,
    why: 'Neither rule is positive, so a fracture is very unlikely. The rules are used to avoid unnecessary X-rays.',
  },
  {
    ask: 'Why do doctors limit repeated corticosteroid injections into the same joint or tendon?',
    replies: [
      'They cause the bone to grow too fast',
      'They always cause a serious infection',
      'They have no effect after the first one',
      'Repeated doses can weaken tendon or cartilage',
    ],
    right: 3,
    why: 'Steroids calm inflammation, but repeated doses can damage the tissue they are meant to help, so doctors use them sparingly.',
  },
  {
    ask: 'Which sequence describes the path to becoming a physical therapist in the U.S.?',
    replies: [
      'Bachelor\'s, medical school, residency',
      'High school diploma and a weekend course',
      'Bachelor\'s, three-year DPT, national PT exam and state license',
      'Bachelor\'s and the PANCE exam',
    ],
    right: 2,
    why: 'Physical therapists earn a doctor of physical therapy after a bachelor\'s and pass the national PT exam and a state license. The PANCE is for PAs.',
  },
  {
    ask: 'A student wants a career in sports health but is unsure whether to choose medicine, PT or PA. What is the best first step?',
    replies: [
      'Choose the one with the highest salary',
      'Shadow professionals in each job, and keep early courses broad',
      'Apply to all three programs this year',
      'Stop thinking about it until graduation',
    ],
    right: 1,
    why: 'The roads share early coursework, so options stay open. Shadowing shows the real work before you commit years of study.',
  },
];
