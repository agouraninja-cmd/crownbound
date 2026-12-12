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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'smed201-5',
    title: 'Reading the injury story: mechanism and red flags',
    minutes: 13,
    goals: [
      'Take an injury history in a useful order',
      'Name the mechanism and the clues it gives',
      'Spot the red flags that mean stop and send for help',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the names. Now you use them on real cases, until you are sure. Today the skill is listening.',
        board: {
          title: 'SMED 201 · Lesson 5: Reading the injury story',
          lines: [
            'Unit 2 is practice: cases, then your own work',
            'Mechanism: how it happened',
            'The story, in order',
            'Red flags: stop and send for help',
          ],
        },
      },
      { say: 'Most of a diagnosis is in the story. Athletes tell you a lot if you ask in order, and they tell you the wrong things if you do not.' },
      {
        say: 'Here is the order I used on a sideline for twenty years. Five questions. Keep this board in your head.',
        board: {
          title: 'Five questions, in order',
          lines: [
            'What happened? (mechanism: twist, fall, hit, or no event)',
            'When did it start? Suddenly, or over weeks?',
            'Where, exactly, and what does it feel like?',
            'What can you do now? Walk, grip, throw?',
            'What has made it better or worse?',
          ],
        },
      },
      {
        say: 'Worked case. A soccer player plants her foot, turns, feels a pop in the knee, and it swells that afternoon. The mechanism is a pivot with no contact.',
        board: {
          title: 'Worked case: the soccer player',
          lines: [
            'Mechanism: a pivot, no contact',
            'Onset: sudden, with a pop',
            'Swelling: within hours',
            'Points toward: the ACL (not a verdict yet)',
          ],
        },
      },
      { say: 'A pop, a pivot and quick swelling point toward the ACL, from Lesson 2. Notice I said point toward. A story is a list of clues, not a verdict.' },
      {
        check: {
          ask: 'A tennis player says her elbow has ached for two months and no single moment started it. Which kind of injury does the story suggest?',
          replies: [
            'Overuse, because it built slowly',
            'A dislocation',
            'A fracture from one hard fall',
          ],
          right: 0,
          why: 'Pain that builds over weeks with no single event is the overuse story. Tennis elbow is a classic example.',
        },
      },
      {
        say: 'Now the part that matters most. Some stories mean stop. These are red flags. They do not need a clever diagnosis, only a fast call.',
        board: {
          title: 'Red flags: stop play, get help now',
          lines: [
            'Neck or spine pain, or tingling or weakness after a hit',
            'Any loss of consciousness, confusion or repeated vomiting',
            'An obvious deformity, or a bone through the skin',
            'A cold, pale or numb limb below the injury',
            'Fever with a hot swollen joint; chest pain; fainting',
          ],
        },
      },
      { say: 'With a red flag, you keep the athlete still and call for emergency help. In the U.S. that is 911. You do not wait to see if it gets better.' },
      {
        check: {
          ask: 'A lineman is hit, says his neck hurts and his fingers tingle. What is the right first move?',
          replies: [
            'Help him up and walk him to the bench',
            'Ice the neck and watch for ten minutes',
            'Keep him still and call for emergency help',
          ],
          right: 2,
          why: 'Neck pain with tingling is a red flag for a spinal injury. Moving him could cause harm, so keep him still and get emergency help.',
        },
      },
      { say: 'Your turn. Bea hurt her shoulder in a game. You will take her story in order, name the mechanism, and check for red flags.' },
      {
        lab: {
          title: "Take Bea's history",
          at: 1,
          intro: 'Come to the treatment tables. Bea hurt her shoulder in a game. Ask your five questions in order.',
          steps: [
            {
              do: 'Ask what happened',
              see: 'Bea says she dove for a ball and landed on the point of her shoulder. There was no twisting. She felt a sharp pain at the top of the shoulder right away.',
            },
            {
              do: 'Name the mechanism',
              ask: 'Which mechanism fits her story?',
              replies: [
                'Months of overhead throwing',
                'A direct fall on the point of the shoulder',
                'A twisted ankle',
              ],
              right: 1,
              why: 'She landed directly on the point of her shoulder. That fits an AC joint sprain from Lesson 2, not an overuse problem.',
            },
            {
              do: 'Ask about red flags',
              see: 'Bea has no neck pain, no tingling and no head injury. Her fingers are warm and pink, and she moves them freely.',
            },
            {
              do: 'Choose the next step',
              ask: 'No red flags, but a sore, swollen shoulder. What is a sensible next step?',
              replies: [
                'Call an ambulance now',
                'Ignore it and keep playing',
                'Arrange an exam by the team physician or trainer soon',
              ],
              right: 2,
              why: 'No red flags means it is not an emergency, but a hurt joint still needs a proper exam. An ambulance is too much, and ignoring it risks a missed injury.',
            },
          ],
          record: 'In your own words: which clue in her story told you the mechanism?',
          after: 'You gathered clues, checked for danger and chose a next step. You did not guess a diagnosis, and that is correct.',
        },
      },
      { say: 'A good habit: say the story back to the athlete in one line. "You landed, twisted, felt a pop, and it swelled." If you are wrong, they will tell you.' },
      { say: 'Two mistakes catch beginners. The first is stopping the story too early. "My ankle hurts" is not a history. Ask how it happened.' },
      { say: 'The second is anchoring. You seize the first idea and then hear only what fits it. Write down two or three possible causes before you ask more.' },
      {
        check: {
          ask: 'A coach says "it is just a sprain" before anyone has examined her. What is the best response?',
          replies: [
            'Agree, since coaches know their athletes',
            'Order an MRI right away',
            'Take the history and check for red flags before naming it',
          ],
          right: 2,
          why: 'Naming the injury first is anchoring. Take the history, check for red flags, and let the exam decide.',
        },
      },
      {
        code: {
          title: 'Write the history',
          kind: 'write',
          prompt: 'Write three to five sentences that give this history as a clinician would. A 17-year-old runner has had pain along the inner shin for three weeks, starting after she added hill sprints. Say whether there are red flags.',
          starter: 'My shin hurts.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says how it started or built', uses: 'gradual|weeks|overuse|began|started|built', flags: 'i' },
            { name: 'Names the training change', uses: 'hill|sprint|training', flags: 'i' },
            { name: 'Says whether there are red flags', uses: 'red flag|no numbness|no swelling|denies|no tingling', flags: 'i' },
          ],
          hints: [
            'Sentence one: who she is and where it hurts. Sentence two: when it started and what changed.',
            'Sentence three: when it hurts. Last: any numbness or swelling, which are the red flags to rule out.',
          ],
          solution: 'A 17-year-old runner has had pain along the inner shin for three weeks. It began gradually after she added hill sprints to her training, with no single moment of injury. The pain shows up at the start of runs, eases, and returns afterward. She reports no numbness, no swelling and no night pain, so there are no red flags, and the story fits an overuse problem.',
          review: 'A tight history: who, where, when, how it built, what makes it worse, and the red flags checked.',
          after: 'That is a history another clinician could pick up and use. Short, in order, nothing guessed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we take the history in order, and what does a red flag change?',
          look: ['mechanism', 'order', 'red flag', 'emergency', 'clues'],
          model: 'Asking in order gets the mechanism and timing, which narrow the possible injuries before any test. A red flag changes the plan: the athlete stops and gets emergency help instead of waiting.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow an injury through healing, because knowing the clock keeps athletes from rushing back.' },
    ],
    recap: [
      'Ask five questions in order: what happened, when it started, where and what it feels like, what you can do now, what changes it.',
      'The mechanism narrows the possibilities: a pivot or landing, a fall on the shoulder, or weeks of overuse.',
      'Red flags mean stop and call for help: neck or spine signs, head injury, deformity, a cold or numb limb, fever, chest pain.',
      'Avoid stopping the story early and anchoring on the first idea. A story is clues, not a verdict.',
    ],
    words: [
      { term: 'mechanism of injury', means: 'how an injury happened, such as a pivot, a fall or repeated overload' },
      { term: 'history', means: 'the story of an injury or illness, told in order' },
      { term: 'red flag', means: 'a sign that means stop play and get urgent medical help' },
      { term: 'anchoring', means: 'seizing the first idea and ignoring what does not fit it' },
      { term: 'onset', means: 'when and how a problem began, suddenly or gradually' },
    ],
    homework: {
      deed: 'Take one injury story in order and write it up',
      how: '1. Ask a friend or relative about an old sports injury, with their permission. 2. Ask the five questions in order: what happened, when, where and what it felt like, what they could do, what helped or hurt. 3. Write it up in one short paragraph with the mechanism named. 4. Note any clue you forgot to ask about. You are practicing listening. Do not diagnose anything or suggest treatment.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'smed201-6',
    title: 'Grades of sprain and the healing clock',
    minutes: 13,
    goals: [
      'Tell grade I, II and III sprains apart',
      'Place an injury on the healing clock',
      'Compare an injured side with the healthy side using numbers',
    ],
    steps: [
      {
        say: 'Today we put time and numbers on healing. A body needs weeks to heal, and athletes always want it faster. The clock keeps them honest.',
        board: {
          title: 'SMED 201 · Lesson 6: Grades and the healing clock',
          lines: [
            'Three grades of sprain',
            'Three phases of healing',
            'Measuring: swelling and hop tests',
            'Pain gone is not the same as healed',
          ],
        },
      },
      {
        say: 'A sprain is graded by how much of the ligament is damaged. Three grades. Doctors use these words every day.',
        board: {
          title: 'Sprain grades',
          lines: [
            'Grade I: stretched; mild pain, little swelling, stable joint',
            'Grade II: partly torn; more swelling, bruising, some looseness',
            'Grade III: fully torn; the joint is clearly unstable',
            'Grade guides the plan and the time away from sport',
          ],
        },
      },
      {
        say: 'Healing has phases that overlap. Dates here are rough, and every body is different, so a clinician reads the person, not the calendar.',
        board: {
          title: 'The healing clock (rough)',
          lines: [
            'Inflammation: first days. Swelling, pain, protect it',
            'Repair: about day 5 to week 3. New tissue, gentle motion',
            'Remodeling: week 3 for months. Tissue strengthens with load',
            'Early gentle motion helps; too much load too soon hurts',
          ],
        },
      },
      { say: 'A word on dates. A grade II ankle sprain often takes a few weeks, and a grade III longer. Those are ranges. Your clinician reads the person.' },
      { say: 'This is why rehab changes week to week. In phase one you protect. In phase two you move. In phase three you load, a little more each week.' },
      {
        check: {
          ask: 'An athlete sprained an ankle ten days ago. Swelling is down and she can walk. Which phase is she most likely in?',
          replies: [
            'Remodeling, so full loading is safe',
            'Repair, so gentle motion and light load fit',
            'Inflammation, so complete rest',
          ],
          right: 1,
          why: 'Day ten sits in the repair phase. New tissue is forming, so gentle motion and light loading fit. Full loading comes later.',
        },
      },
      { say: 'Now we measure. Words like "better" mean little. A tape measure and a hop test give numbers. Let us practice with Bea.' },
      {
        lab: {
          title: "Grade and measure Bea's ankle",
          at: 1,
          intro: 'Back to the treatment tables. Bea has a sprained ankle. Her trainer has taken the measures, and you will read them.',
          steps: [
            {
              do: 'Read the exam notes',
              see: 'Moderate swelling and bruising over the outer ankle. When the trainer gently tests the ligament, there is some looseness, but it stops firmly. Bea can walk with a limp.',
            },
            {
              do: 'Choose the grade',
              ask: 'Partly torn, with some looseness but a firm stop. Which grade fits?',
              replies: ['Grade I', 'Grade II', 'Grade III'],
              right: 1,
              why: 'More swelling, bruising and some looseness with a firm stop mean a partial tear: grade II. Grade III would be unstable with no firm stop.',
            },
            {
              do: 'Place her on the clock',
              ask: 'It is day four. Where is she on the healing clock?',
              replies: [
                'Early: inflammation moving into repair',
                'Remodeling, nearly done',
                'Fully healed',
              ],
              right: 0,
              why: 'Day four is the end of the inflammation phase, moving into repair. She is early in healing, not nearly done.',
            },
          ],
          record: 'In your own words: why does the grade change the plan?',
          after: 'Grade and phase together tell you what comes next. Neither alone is enough.',
        },
      },
      { say: 'Two measures you will see in a clinic. First, the figure-eight tape: wrapped round the ankle and heel in a figure eight to measure swelling.' },
      {
        solve: {
          title: 'How swollen is it?',
          prompt: 'A figure-eight tape reads 58.0 cm on the injured ankle and 54.5 cm on the healthy one. The injured ankle is how many percent larger than the healthy one? Round to one decimal.',
          answer: 6.4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'First find the difference: 58.0 minus 54.5.',
            'Divide the difference (3.5) by the healthy side, 54.5, then multiply by 100.',
          ],
          solution: 'Difference = 58.0 − 54.5 = 3.5 cm. 3.5 ÷ 54.5 = 0.0642, so the injured ankle is 6.4% larger.',
          after: 'Measured against the healthy side, the number is fair to every athlete. Her own other ankle is her baseline.',
        },
      },
      { say: 'Second, the single-leg hop test. Athletes hop as far as they can on each leg, and programs compare the injured side with the healthy side.' },
      {
        say: 'That percent is the limb symmetry index. Many programs want 90 percent or more before sport. It is one measure of several, never the whole decision.',
        board: {
          title: 'Limb symmetry index',
          lines: [
            'LSI = injured side ÷ healthy side × 100',
            'Example: 135 cm ÷ 150 cm × 100 = 90%',
            'Many programs look for 90% or more',
            'It is one measure of several, never the whole decision',
          ],
        },
      },
      {
        solve: {
          title: 'The hop test',
          prompt: 'The healthy leg hops 140 cm and the injured leg hops 112 cm. What is the limb symmetry index?',
          answer: 80,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Injured side divided by healthy side: 112 ÷ 140.',
            '112 ÷ 140 = 0.8, then multiply by 100.',
          ],
          solution: 'LSI = 112 ÷ 140 × 100 = 80%. That is below the 90% many programs look for, so she is not ready yet.',
          after: 'Eighty percent. A number like that is something an athlete can work to beat.',
        },
      },
      { say: 'Here is the trap. Pain fades before the tissue is strong. An athlete can feel fine at week two with a ligament that is not ready.' },
      {
        check: {
          ask: 'An athlete is pain free at week 2 of a grade II sprain and wants to stop rehab. What is the best advice?',
          replies: [
            'Stop now, since pain is the only guide',
            'Keep going; pain fades before the tissue is strong',
            'Rest completely for a month',
          ],
          right: 1,
          why: 'Symptoms improve faster than tissue strength. Rehab continues until the numbers and the movement are ready, not just until it stops hurting.',
        },
      },
      {
        note: {
          prompt: 'Describe the three phases of healing in your own words, and what rehab looks like in each.',
          example: 'First days: protect. Then gentle motion. Then more load each week as the tissue gets stronger.',
        },
      },
      { pause: PAUSE },
      { say: 'One more habit. Write the date of every measure, and use the same method each time. A number only means something next to the last one.' },
      { say: 'Good work. Next time we look at numbers in a different way: how to read rates and headlines about injuries without being fooled.' },
    ],
    recap: [
      'Sprains are graded: I stretched, II partly torn, III fully torn and unstable. The grade guides the plan.',
      'Healing runs in rough phases: inflammation, repair, then remodeling for months. Rehab changes with each phase.',
      'Compare the injured side with the healthy side: swelling in percent, hops as a limb symmetry index. Many programs want 90 percent or more.',
      'Pain fades before the tissue is strong, so rehab goes on until the numbers and movement are ready.',
    ],
    words: [
      { term: 'grade (of a sprain)', means: 'how much ligament is damaged: I stretched, II partly torn, III fully torn' },
      { term: 'inflammation phase', means: 'the first days of healing, with swelling and pain' },
      { term: 'remodeling', means: 'the long last phase when new tissue strengthens under load' },
      { term: 'limb symmetry index', means: 'the injured side as a percent of the healthy side, used to judge recovery' },
      { term: 'baseline', means: 'a starting measure to compare with, such as the athlete\'s healthy side' },
    ],
    homework: {
      deed: 'Chart the healing timeline of one common injury',
      how: '1. Pick one injury from Lesson 2, such as a lateral ankle sprain. 2. Read a patient page about it from a trusted source such as OrthoInfo. 3. Draw a timeline of three phases with rough dates and what rehab looks like in each. 4. Add two numbers a clinic might measure before sport. 5. Write one sentence on why feeling fine is not the same as healed.',
      link: 'https://orthoinfo.aaos.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'smed201-7',
    title: 'Rates, risks and reading the evidence',
    minutes: 13,
    goals: [
      'Compare two teams by injury rate, not by count',
      'Tell relative risk reduction from absolute risk reduction',
      'Question a headline before believing it',
    ],
    steps: [
      {
        say: 'Sports medicine runs on evidence, and evidence arrives as headlines. Today you learn to read the numbers behind them, using the rate from Lesson 2.',
        board: {
          title: 'SMED 201 · Lesson 7: Rates, risks and evidence',
          lines: [
            'Counts mislead; rates compare',
            'Relative and absolute change',
            'A ladder of evidence',
            'Five questions for any headline',
          ],
        },
      },
      { say: 'Every team and every sport counts differently, so first agree on what counts. Say what an injury is, and count practices and games the same way.' },
      { say: 'Worked case. Team A had 18 injuries across 2,400 athlete-exposures. Team B had 9 across 900. Which team has the worse problem?' },
      { say: 'A has more injuries, so the count says A. The rate is different. A: 18 divided by 2,400, times 1,000, gives 7.5. Now you do B.' },
      {
        solve: {
          title: 'Team B\'s rate',
          prompt: 'Team B had 9 injuries in 900 athlete-exposures. What is its rate per 1,000 athlete-exposures?',
          answer: 10,
          tolerance: 0.1,
          unit: 'per 1,000 AE',
          hints: [
            'Divide the injuries by the exposures: 9 ÷ 900.',
            '9 ÷ 900 = 0.01, then multiply by 1,000.',
          ],
          solution: 'Rate = 9 ÷ 900 × 1,000 = 10 injuries per 1,000 athlete-exposures. Team A was 7.5, so Team B has the higher rate despite fewer injuries.',
          after: 'Team B had half the injuries and a higher rate. That is why we use rates.',
        },
      },
      {
        check: {
          ask: 'A team has 3 injuries one season and 6 the next, but played three times as many exposures the second year. What happened to the rate?',
          replies: [
            'It doubled',
            'It stayed the same',
            'It fell by about a third',
          ],
          right: 2,
          why: 'Rate = injuries ÷ exposures. Injuries doubled but exposures tripled, so the rate fell to two thirds of what it was, a drop of about a third.',
        },
      },
      {
        say: 'Next, how a change is told. Suppose a warm-up program drops risk from 8 injuries in 100 athletes to 6 in 100. There are two honest ways to say it.',
        board: {
          title: 'Two ways to tell the same change',
          lines: [
            'Absolute: 8 in 100 down to 6 in 100 = 2 points fewer',
            'Relative: 2 fewer out of 8 = 25% lower risk',
            'Headlines love the relative number: "cut by 25%"',
            'Always ask: 25% of what?',
          ],
        },
      },
      { say: 'Which number you hear depends on who is selling. A company likes the relative one. A worried parent usually wants the absolute one.' },
      { say: 'Neither number is false. But "25 percent fewer" sounds bigger than "2 fewer in a hundred." Good readers ask for both.' },
      {
        solve: {
          title: 'Relative change',
          prompt: 'Without a program, 10 in 100 athletes are injured. With it, 7 in 100. By what percent did the relative risk fall?',
          answer: 30,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Find the drop: 10 minus 7 is 3 athletes out of 100.',
            'Relative change = the drop divided by the starting risk: 3 ÷ 10.',
          ],
          solution: 'Drop = 10 − 7 = 3 in 100. Relative risk reduction = 3 ÷ 10 = 30%. The absolute change is 3 percentage points.',
          after: 'A 30 percent cut, and 3 fewer in every hundred. You read it both ways.',
        },
      },
      {
        say: 'Not all evidence weighs the same. A ladder helps. The higher the rung, the more you can trust the answer, though a poor study is poor at any rung.',
        board: {
          title: 'A ladder of evidence',
          lines: [
            'Expert opinion and single case reports: weakest',
            'Observational studies: groups followed, no assignment',
            'Randomized trials: groups assigned by chance',
            'Systematic reviews: many studies pooled and weighed',
          ],
        },
      },
      {
        say: 'Now five questions for any headline. Keep them for life, not only for this class.',
        board: {
          title: 'Five questions for a headline',
          lines: [
            'How many people were studied, and who were they?',
            'Compared with what?',
            'How long did it last?',
            'How big was the change, in real numbers?',
            'Who paid, and what do other studies say?',
          ],
        },
      },
      { say: 'Watch the time frame too. Six weeks of data on one preseason tells you little about a whole season, when fatigue and games both pile up.' },
      { say: 'Small numbers fool people most. If two injuries become one, that is "50 percent fewer." It is also one athlete, and could be luck.' },
      {
        check: {
          ask: 'A story says a new brace "cut ankle injuries 50 percent." The study had 8 athletes. What is the best reaction?',
          replies: [
            'Buy the brace for the whole team',
            'Ignore it because braces never work',
            'Be cautious: the sample is tiny and the story gives no real numbers',
          ],
          right: 2,
          why: 'Eight athletes is too few to trust, and a percent with no real numbers hides how big the change was. Look for larger studies before deciding.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a rate better than a count, and why ask "50 percent of what?"',
          look: ['exposure', 'rate', 'count', 'relative', 'absolute'],
          model: 'A rate divides injuries by exposure, so a big team and a small team compare fairly. A relative percent can hide a tiny absolute change, so you ask for the real numbers it came from.',
        },
      },
      { pause: PAUSE },
      { say: 'This is a skill for any job in health. Most people never ask these questions. Doctors, trainers and therapists must ask them every time.' },
    ],
    recap: [
      'Compare by rate, not by count: injuries ÷ athlete-exposures × 1,000. A team with fewer injuries can still have the higher rate.',
      'A change can be told as absolute (points fewer) or relative (percent lower). Ask for both.',
      'Evidence has a ladder: opinions, observational studies, randomized trials, systematic reviews.',
      'Ask five questions of a headline: how many, compared with what, how long, how big, and who paid.',
    ],
    words: [
      { term: 'injury rate', means: 'injuries divided by athlete-exposures, usually times 1,000' },
      { term: 'absolute risk', means: 'the real chance of an outcome, such as 8 in 100' },
      { term: 'relative risk reduction', means: 'how much a risk fell as a percent of where it started' },
      { term: 'randomized trial', means: 'a study that assigns people to groups by chance' },
      { term: 'systematic review', means: 'a study that gathers and weighs many earlier studies' },
      { term: 'sample size', means: 'how many people a study followed' },
    ],
    homework: {
      deed: 'Fact-check one injury-prevention headline',
      how: '1. Find a news story or social post claiming something prevents or causes a sports injury. 2. Answer the five questions on the board in writing. 3. If it gives percents, work out what the real numbers would be, or note that it does not say. 4. Search PubMed for one study on the same topic and write one sentence on what it found. 5. Give the claim a verdict: convincing, unsure or weak.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'smed201-8',
    title: 'Case drills: the Ottawa knee rules and picking the test',
    minutes: 14,
    goals: [
      'Apply the Ottawa knee rules to a case',
      'Match swelling, locking and pain to a likely injury',
      'Choose the next test or step for each case',
    ],
    steps: [
      {
        say: 'Today is case drills. You have the story, the grades and the evidence. Now you put them together on knees, the busiest joint in sports medicine.',
        board: {
          title: 'SMED 201 · Lesson 8: Knee case drills',
          lines: [
            'The Ottawa knee rules',
            'Clues the knee gives: swelling, locking, giving way',
            'Case drills, one at a time',
            'Choosing the next test',
          ],
        },
      },
      { say: 'You know the Ottawa ankle rules from Lesson 3. The knee version is built for adults and works the same way: it tells you when an X-ray can be skipped.' },
      {
        say: 'Any one of these five means an X-ray after an acute knee injury. A single one is enough, not all five.',
        board: {
          title: 'Ottawa knee rules: X-ray if any one is present',
          lines: [
            'Age 55 or older',
            'Tenderness at the head of the fibula (outer, below the knee)',
            'Tenderness of the kneecap, with no other bone tender',
            'Cannot bend the knee to 90 degrees',
            'Cannot take four steps, right after and in the exam room',
          ],
        },
      },
      {
        say: 'Now the knee\'s own clues. Swelling within hours means blood in the joint, a stronger signal than swelling the next day.',
        board: {
          title: 'What the knee tells you',
          lines: [
            'Swelling within hours: blood. ACL tear or fracture',
            'Swelling next day, slowly: often the meniscus or irritation',
            'Catching or locking: a meniscus fragment in the way',
            'Giving way when you pivot: a loose, torn ligament',
            'Pain around the kneecap with stairs: overuse',
          ],
        },
      },
      {
        check: {
          ask: 'A 19-year-old has no age, fibula, kneecap or flexion findings, but cannot take four steps. What do the rules say?',
          replies: [
            'X-ray, because one finding is enough',
            'No X-ray, since only one rule is positive',
            'MRI, since the rules do not cover this',
          ],
          right: 0,
          why: 'Any one finding makes the rule positive. Inability to bear weight alone calls for an X-ray.',
        },
      },
      { say: 'Worked case. A basketball player lands off balance, hears a pop and the knee swells in two hours. She can bear weight and bends past 90 degrees.' },
      { say: 'No Ottawa finding, so a fracture is unlikely. But the pop and fast swelling say ACL. The rule rules out a break. It does not rule out a ligament tear.' },
      {
        lab: {
          title: 'Three knees, three decisions',
          at: 1,
          intro: 'To the treatment tables. Three athletes with knee injuries are on your list. For each, choose the best next step.',
          steps: [
            {
              do: 'Case one: the cutter',
              ask: 'A soccer player pivots, feels a pop, and the knee swells within two hours. Fracture is unlikely. What is a sensible next step?',
              replies: [
                'A physician exam, and an MRI if ACL injury is likely',
                'Ignore it; it will pass',
                'Immediate surgery',
              ],
              right: 0,
              why: 'A pop with fast swelling is the ACL story. A physician examines the knee and an MRI confirms and checks the cartilage. Surgery is decided later, not today.',
            },
            {
              do: 'Case two: the twist',
              ask: 'A teen twists the knee. Now it catches and sometimes locks, and swelling came the next day. Which injury fits best?',
              replies: [
                'Meniscus tear',
                'Shin splints',
                'Plantar fasciitis',
              ],
              right: 0,
              why: 'Catching and locking after a twist, with slower swelling, point to the meniscus. A torn piece can get caught in the joint.',
            },
            {
              do: 'Case three: the runner',
              ask: 'A runner has aching around the kneecap that worsens on stairs, with no injury moment. What is the likely cause?',
              replies: [
                'A complete ligament tear',
                'A fracture',
                'Overuse: patellofemoral pain',
              ],
              right: 2,
              why: 'Gradual pain around the kneecap that stairs make worse is the classic patellofemoral overuse story. Rehab usually fixes it.',
            },
          ],
          record: 'In your own words: which clue separated the three cases most?',
          after: 'Three knees, three different stories, three different next steps. The story did most of the work.',
        },
      },
      {
        say: 'Two mistakes in the knee. One is calling a normal X-ray "all clear." The other is sending everyone to an MRI.',
        board: {
          title: 'Two mistakes with knee tests',
          lines: [
            'Normal X-ray: bone looks fine; ligament and cartilage unseen',
            'MRI for all: costly, and shows old changes that are not new',
            'Examine first',
            'Then order the one test that changes the plan',
          ],
        },
      },
      { say: 'An X-ray sees bone, not ligament or cartilage. A normal film does not rule out an ACL tear, and an MRI often shows things that were always there.' },
      { say: 'Examine first, then order the test that will change the plan. If the answer will not change what you do, the scan is not worth ordering.' },
      {
        solve: {
          title: 'Count the findings',
          prompt: 'A 56-year-old twists a knee. There is no fibula or kneecap tenderness, but she cannot bend it to 90 degrees and cannot take four steps. How many of the five Ottawa knee criteria are present?',
          answer: 3,
          unit: 'criteria',
          hints: [
            'Go down the five: age 55 or older, fibula, kneecap, bending to 90 degrees, four steps.',
            'She is 56, which counts. Then check bending and four steps.',
          ],
          solution: 'Age 56 is 55 or older (1). Fibula tenderness is absent. Kneecap tenderness is absent. She cannot bend to 90 degrees (2). She cannot take four steps (3). Total: 3, so she needs an X-ray.',
          after: 'Three present, and one would have been enough. She gets an X-ray.',
        },
      },
      {
        check: {
          ask: 'An X-ray of a swollen, unstable knee is normal. What does that tell you?',
          replies: [
            'The knee is fine',
            'There is no break, but a ligament or cartilage injury is still possible',
            'An MRI is never needed',
          ],
          right: 1,
          why: 'An X-ray shows bone. A normal film rules out most fractures but says little about ligaments or cartilage, so the exam decides what comes next.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the steps you would follow for a knee injury: story, red flags, Ottawa rules, then what.',
          example: 'Story first. Check red flags. Use the Ottawa rules for X-ray. Then exam, and MRI only if it will change the plan.',
        },
      },
      { pause: PAUSE },
      { say: 'A third habit: compare with the other knee. The healthy side is the best normal there is for that athlete.' },
      { say: 'A last habit from the sideline: when you are unsure, refer. Sending a knee to a physician is never a mistake. Guessing is.' },
      { say: 'Unit 2 is done. You can now take a story, grade an injury, read the numbers and choose a test. Next, Unit 3: how professionals do all this on the job.' },
    ],
    recap: [
      'Ottawa knee rules: any one of five means an X-ray: age 55 or older, fibula or kneecap tenderness, cannot bend 90 degrees, cannot bear weight.',
      'Swelling within hours means blood in the joint: think ACL tear or fracture. Catching or locking suggests the meniscus.',
      'A normal X-ray rules out most fractures, not ligament or cartilage injuries.',
      'Examine first, then order the test that changes the plan. Do not send everyone to an MRI.',
    ],
    words: [
      { term: 'Ottawa knee rules', means: 'signs that decide whether an injured knee needs an X-ray' },
      { term: 'effusion', means: 'extra fluid in a joint, which shows as swelling' },
      { term: 'meniscus', means: 'the cartilage cushion in the knee, which can tear in a twist' },
      { term: 'locking', means: 'a knee that gets stuck and will not straighten, often from a torn meniscus' },
      { term: 'giving way', means: 'a sudden feeling that a joint will not hold, often from a loose ligament' },
    ],
    homework: {
      deed: 'Make and test a one-card guide to when an X-ray is needed',
      how: '1. From memory, write the Ottawa ankle rules and the Ottawa knee rules on one index card, with the red flags from Lesson 5. 2. Check each line against a trusted source, such as a hospital or university patient page, and fix any mistake. 3. Teach the card to a friend in two minutes. 4. Write on the back: this card is for learning; a real injury goes to a clinician.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'smed201-9',
    title: 'The injury log and the incident report',
    minutes: 13,
    goals: [
      'Set up an injury log in a spreadsheet and work out a rate',
      'Keep health information private in a shared file',
      'Write an incident report that sticks to the facts',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is one real case, the real tools, and a result you could hand to someone at work. Today: paperwork.',
        board: {
          title: 'SMED 201 · Lesson 9: Log and incident report',
          lines: [
            'Unit 3 is how the work is done on the job',
            'The injury log in a spreadsheet',
            'Rates by formula',
            'The incident report: facts only',
          ],
        },
      },
      { say: 'The case. You are a student assistant for a high school athletic trainer. On Monday she says, "Keep the injury log, and write up anything serious."' },
      { say: 'It sounds dull. It is not. The log shows which injuries come back, the report protects the athlete and you, and both follow the athlete for years.' },
      {
        say: 'The log is a spreadsheet, in Excel or Google Sheets. One row for each injury. Plan the columns before the season, not after.',
        board: {
          title: 'The injury log: one row an injury',
          lines: [
            'Date | Athlete ID | Sport | Practice or game',
            'Body part | Type (sprain, strain, fracture...)',
            'Mechanism | Days out | Who treated',
            'Use an ID number, never a name, in a shared sheet',
          ],
        },
      },
      { say: 'Health information is private. Share the sheet only with the few people who need it, and keep the names in a separate, locked place.' },
      { say: 'Before you log a row, write down what counts as an injury. One common rule: it happened in team activity and kept the athlete out a day or more.' },
      { say: 'Any rule works if it is written and never changes mid-season. Change it halfway and the first half cannot be compared with the second.' },
      {
        check: {
          ask: 'The coach wants everyone on the team to read the injury sheet. What should it show beside each injury?',
          replies: [
            'The athlete\'s full name and diagnosis',
            'An ID number, not a name',
            'The athlete\'s home address',
          ],
          right: 1,
          why: 'A shared sheet should identify athletes by number so the diagnosis is not tied to a name in front of the team. The names stay with the people who need them.',
        },
      },
      {
        say: 'A spreadsheet does the arithmetic. Put the injuries in one cell, the exposures in another, and the rate is a formula.',
        board: {
          title: 'Rates by formula',
          lines: [
            'B2 holds injuries (6)',
            'B3 holds athlete-exposures (1,500)',
            'Rate: =B2/B3*1000',
            'Count one kind: =COUNTIF(E:E,"Ankle")',
          ],
        },
      },
      {
        solve: {
          title: 'The log\'s rate cell',
          prompt: 'In the sheet, B2 holds 6 time-loss injuries and B3 holds 1,500 athlete-exposures. What number does =B2/B3*1000 show?',
          answer: 4,
          tolerance: 0.05,
          unit: 'per 1,000 AE',
          hints: [
            'The formula divides injuries by exposures, then multiplies by 1,000.',
            '6 ÷ 1,500 = 0.004, then times 1,000.',
          ],
          solution: '6 ÷ 1,500 = 0.004. Times 1,000 gives 4 injuries per 1,000 athlete-exposures.',
          after: 'Now every new row updates the rate by itself. That is the point of a good sheet.',
        },
      },
      { say: 'Now the incident report. When something serious happens, you write it up the same day, while memory is fresh and before stories change.' },
      {
        say: 'A good report has a shape. The same few parts, every time, so anyone reading it knows where to look.',
        board: {
          title: 'The incident report',
          lines: [
            'Date, time, place, and who was present',
            'What happened: "I saw..." or "Athlete states..."',
            'What was done, by whom, with times',
            'Who was told (parent, physician, coach), and when',
            'Sign, date, and keep a copy',
          ],
        },
      },
      { say: 'Say what you saw and what you were told, and say which is which. "Athlete states he heard a pop" is a fact about what he said.' },
      { say: 'Leave out blame and guesses. "He was careless" is a judgment. "It is a torn ligament" is a diagnosis. Neither is yours to write.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: [
            'He was clumsy and should have known better',
            'Athlete states he heard a pop and could not bear weight',
            'It is definitely a torn ACL',
          ],
          right: 1,
          why: 'The report records what was seen and said. Blame and diagnosis are not facts you observed, so they stay out.',
        },
      },
      { say: 'Your words may be read by a physician, a parent, a school lawyer or an insurer. They will treat it as the record of that day.' },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Write the report in three to six sentences, from these notes. Tuesday, 4:10 PM, soccer practice, field 2. Athlete 14 collided with another player and fell on his left wrist. He says it hurts and he cannot make a fist. You iced and splinted it, called his mother at 4:25 and the physician\'s office at 4:30. Give no diagnosis and no blame.',
          starter: 'He broke his wrist because he was careless.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the time of the event', uses: '4:10', flags: 'i' },
            { name: 'Says what the athlete stated', uses: 'states|reports|says|said', flags: 'i' },
            { name: 'Says what was done (splint)', uses: 'splint', flags: 'i' },
            { name: 'Says who was told', uses: 'mother|parent', flags: 'i' },
            { name: 'Gives no diagnosis or blame', lacks: 'careless|clumsy|broken|broke|fracture|sprain', flags: 'i' },
          ],
          hints: [
            'Open with the date, time and place. Then what you saw.',
            'Then what he stated. Then what you did, and the times you called. End with no guess about what it is.',
          ],
          solution: 'On Tuesday at 4:10 PM, during soccer practice on field 2, athlete 14 collided with another player and fell on his left wrist. He states that it hurts and that he cannot make a fist. I applied ice and splinted the wrist. I called his mother at 4:25 PM and the team physician\'s office at 4:30 PM.',
          review: 'Time, place, what was seen and said, what was done, who was told and when. No blame, no diagnosis.',
          after: 'A physician could pick that up and know exactly what happened and when. That is a good report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an incident report stick to facts, and why use an ID number in a shared log?',
          look: ['fact', 'diagnosis', 'blame', 'private', 'record'],
          model: 'The report is the record of that day and others will rely on it, so it holds only what was seen and said, not blame or diagnosis. An ID number keeps health information private when a sheet is shared.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we talk about the hard moment on the sideline: calling the physician, and the plan that gets the right help there fast.' },
    ],
    recap: [
      'An injury log is one spreadsheet row per injury, with the columns planned first. Use an ID number, not a name, in a shared sheet.',
      'Write down what counts as an injury and keep the rule all season. The rate is a formula: =injuries/exposures*1000.',
      'An incident report gives date, time, place, what was seen or stated, what was done and by whom, and who was told.',
      'Keep reports to facts. Leave out blame and diagnosis, and sign, date and keep a copy.',
    ],
    words: [
      { term: 'injury log', means: 'a running record of each injury, kept in a spreadsheet' },
      { term: 'time-loss injury', means: 'an injury that keeps an athlete out of play for a day or more' },
      { term: 'incident report', means: 'a written, factual record of a serious event, made the same day' },
      { term: 'COUNTIF', means: 'a spreadsheet formula that counts the rows matching a word or value' },
      { term: 'athlete ID', means: 'a number used in place of a name to keep health information private' },
    ],
    homework: {
      deed: 'Build a practice injury log with a working rate formula',
      how: '1. Open Excel or Google Sheets. 2. Make the columns from the board and invent ten rows of made-up data, using IDs and no real names. 3. Add cells for injuries and athlete-exposures, and a rate formula. 4. Add one COUNTIF that counts a body part. 5. Write your own one-line rule for what counts as an injury. Keep the file to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'smed201-10',
    title: 'The sideline call: SBAR and the emergency action plan',
    minutes: 14,
    goals: [
      'Give a clear phone report with SBAR',
      'List the parts of an emergency action plan',
      'Plan how fast help can reach a venue',
    ],
    steps: [
      {
        say: 'This is the lesson I wish someone had given me before my first big game. When something goes wrong, you need words ready and a plan on paper.',
        board: {
          title: 'SMED 201 · Lesson 10: The sideline call',
          lines: [
            'SBAR: a script for a phone report',
            'The emergency action plan (EAP)',
            'Who does what in the first minutes',
            'Planning the distances',
          ],
        },
      },
      { say: 'The case. A Saturday wrestling tournament. A 16-year-old twists his knee in a match and cannot stand on it. The team physician is not in the gym.' },
      { say: 'Your job is to call her and give a report she can act on in one minute. Nervous people ramble, so health teams use a script.' },
      {
        say: 'The script is called SBAR. Four parts, always in the same order. Nurses, doctors and trainers all use it.',
        board: {
          title: 'SBAR',
          lines: [
            'S, Situation: who, where, what is wrong right now',
            'B, Background: what happened, and any relevant history',
            'A, Assessment: what you found, and any red flags',
            'R, Recommendation: what you want done, and how soon',
          ],
        },
      },
      {
        say: 'A sample call. "Dr. Lee, this is Sam at the Eastside gym. A 16-year-old wrestler hurt his right knee two minutes ago and cannot bear weight."',
        board: {
          title: 'An SBAR example',
          lines: [
            'S: 16-year-old wrestler, right knee, cannot bear weight',
            'B: twisted in a takedown, heard a pop, no past knee injury',
            'A: swelling starting; foot warm and pink; no numbness',
            'R: I want him seen today. Urgent care, or your office?',
          ],
        },
      },
      { say: 'Notice the last line. A good report ends with a request. The physician should never have to guess why you called.' },
      {
        check: {
          ask: 'In SBAR, where do you say that his foot is warm and pink with no numbness?',
          replies: [
            'Situation',
            'Assessment',
            'Recommendation',
          ],
          right: 1,
          why: 'What you found on the exam, including the red flags you checked, is the Assessment. Situation says what is wrong now, and Recommendation says what you want.',
        },
      },
      { say: 'Now try it with Bea on the line. She will play the athlete, and you will build the report one piece at a time.' },
      {
        lab: {
          title: 'Make the call',
          at: 1,
          intro: 'Back to the treatment tables. Bea is hurt, and you must call the physician. Build the SBAR step by step.',
          steps: [
            {
              do: 'Gather the facts first',
              see: 'You ask Bea what happened, check her ankle, and check her foot for color and feeling. She twisted it landing, cannot bear weight, and her toes feel normal.',
            },
            {
              do: 'Open with the Situation',
              ask: 'Which opening line is best?',
              replies: [
                'Doctor, I have a problem, and there is a lot to say',
                'Dr. Lee, this is Sam: a player twisted her ankle just now and cannot bear weight',
                'Hello, is this a good time?',
              ],
              right: 1,
              why: 'The Situation names who you are, who is hurt and the problem in one sentence. The other openings make the physician wait for the point.',
            },
            {
              do: 'Choose what belongs in the Assessment',
              ask: 'Which finding belongs here?',
              replies: [
                'Swelling over the outer ankle, toes warm and normal feeling',
                'She plays midfield',
                'The coach is upset',
              ],
              right: 0,
              why: 'The Assessment is what you found: swelling, color, feeling and red flags. Position and the coach\'s mood do not help the physician decide.',
            },
            {
              do: 'End with a Recommendation',
              ask: 'Which closing line is best?',
              replies: [
                'Anyway, that is what happened',
                'I am not sure what to do',
                'I recommend an X-ray today; can she be seen this afternoon?',
              ],
              right: 2,
              why: 'A clear request lets the physician answer yes, no or something else. Trailing off leaves them guessing what you need.',
            },
          ],
          record: 'In your own words: why does the call end with a request?',
          after: 'Situation, Background, Assessment, Recommendation. Practice it a few times, and it will be there when you are nervous.',
        },
      },
      { say: 'Some emergencies cannot wait for a phone call. For those, the plan is already on paper. It is called the emergency action plan, the EAP.' },
      {
        say: 'Every venue should have one, written for that exact place. A plan from another gym will send the ambulance to the wrong door.',
        board: {
          title: 'What an EAP holds',
          lines: [
            'Venue address, and the gate the ambulance should use',
            'Who calls 911, who meets the ambulance, who fetches the AED',
            'Where the AED and first aid supplies are',
            'Phone numbers for the physician and for parents',
            'Written down, shared, and rehearsed at least yearly',
          ],
        },
      },
      { say: 'When you call 911, give the exact address and what happened, then stay on the line until the dispatcher says you may hang up.' },
      { say: 'Planning matters because help has to cross distance. An AED is no use if it takes ten minutes to reach the athlete. So check the numbers.' },
      {
        solve: {
          title: 'How far is the AED?',
          prompt: 'The AED hangs 240 meters from the field. A runner covers 120 meters a minute. How many minutes does the round trip take?',
          answer: 4,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Round trip means there and back: 240 + 240 meters.',
            '480 meters ÷ 120 meters a minute.',
          ],
          solution: 'Round trip = 240 × 2 = 480 m. 480 ÷ 120 = 4 minutes. That is long for a cardiac arrest, so a plan would put an AED closer or send a runner at once.',
          after: 'Four minutes. A good EAP moves the AED closer to the action, or sends a second runner at once.',
        },
      },
      {
        check: {
          ask: 'A new school has an EAP copied from another school\'s. What is the problem?',
          replies: [
            'None; all fields are alike',
            'The addresses, gates and AED places will be wrong',
            'It is too short to be a plan',
          ],
          right: 1,
          why: 'An EAP depends on the place: its address, gates, distances and equipment. A copied plan can send help to the wrong place.',
        },
      },
      {
        code: {
          title: 'Write the SBAR message',
          kind: 'write',
          prompt: 'A 15-year-old volleyball player jumped, landed on another player\'s foot and rolled her left ankle one minute ago. She cannot bear weight and the outer ankle swells, but her toes are pink and normal. Write the SBAR message to the physician, labelling each part.',
          starter: 'Her ankle hurts, please call me.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Has a Situation part', uses: 'situation|\\bS:', flags: 'i' },
            { name: 'Has a Background part', uses: 'background|\\bB:', flags: 'i' },
            { name: 'Has an Assessment part', uses: 'assessment|\\bA:', flags: 'i' },
            { name: 'Has a Recommendation part', uses: 'recommend|\\bR:', flags: 'i' },
            { name: 'Mentions the foot is pink or the toes normal', uses: 'pink|normal|numb|sensation', flags: 'i' },
          ],
          hints: [
            'Label four parts: S, B, A, R. Keep each to a line or two.',
            'Background: how it happened. Assessment: swelling, cannot bear weight, toes pink and normal. Recommendation: what you want and when.',
          ],
          solution: 'Situation: A 15-year-old volleyball player rolled her left ankle one minute ago and cannot bear weight. Background: She landed on another player\'s foot while jumping and has no earlier ankle injury. Assessment: The outer ankle is swelling, her toes are pink with normal feeling, and I found no other red flags. Recommendation: I would like an X-ray today. Can she be seen this afternoon?',
          review: 'Four labelled parts in order, red flags checked, and a clear request at the end.',
          after: 'That is a message a physician can act on in thirty seconds. It is the whole point.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line SBAR for something that happened in your own life, such as a car that would not start.',
          example: 'S: my car will not start in the lot. B: it was fine this morning. A: the lights work. R: can you pick me up?',
        },
      },
      { pause: PAUSE },
      { say: 'Practice the script and know your plan before you ever need them. The people who stay calm on the worst day have rehearsed the day before.' },
    ],
    recap: [
      'SBAR is a four-part phone script: Situation, Background, Assessment, Recommendation. Always end with a clear request.',
      'The Assessment holds what you found on the exam, including red flags checked.',
      'An EAP is written for one venue: address, gates, roles, AED and supplies, phone numbers. It is shared and rehearsed at least yearly.',
      'On a 911 call, give the exact address and stay on the line. Check how long it takes to bring the AED.',
    ],
    words: [
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a script for a clear report' },
      { term: 'emergency action plan', means: 'a written plan for one venue that says who does what in an emergency' },
      { term: 'AED', means: 'an automated external defibrillator, which talks a rescuer through a shock for cardiac arrest' },
      { term: 'dispatcher', means: 'the person who answers 911 and sends help' },
      { term: 'rehearse', means: 'practice a plan before it is needed' },
    ],
    homework: {
      deed: 'Write a one-page emergency action plan for a place you know',
      how: '1. Choose a gym, field or court you use. 2. Write its full address, and note which gate an ambulance would use. 3. Find where the AED hangs, by looking, and do not touch it. If you cannot find one, note that. 4. Write who would call 911, who would meet the ambulance and who would fetch the AED. 5. Ask the facility manager if there is an official plan, and compare. Keep the page.',
      link: 'https://ksi.uconn.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'smed201-11',
    title: 'Reading a clinic note and an imaging report',
    minutes: 13,
    goals: [
      'Read a note written in SOAP form',
      'Find the parts of an imaging report and the Impression',
      'Explain a report in plain words to the athlete',
    ],
    steps: [
      {
        say: 'Clinicians live in documents. A note, a report, a referral. Today you learn to read two of them and to turn them back into plain talk.',
        board: {
          title: 'SMED 201 · Lesson 11: Notes and reports',
          lines: [
            'The SOAP note',
            'The parts of an imaging report',
            'Hedge words and what they mean',
            'Explaining it to the athlete',
          ],
        },
      },
      { say: 'The case. A physician lets you read a made-up knee MRI report and says, "Tell the athlete what it means. Plain words, no jargon."' },
      {
        say: 'First the clinic note. Most are written in SOAP form, four parts. It keeps every clinician in a clinic on the same page.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S, Subjective: what the athlete tells you',
            'O, Objective: what you measure and see',
            'A, Assessment: the likely problem',
            'P, Plan: tests, treatment, follow-up, who does what',
          ],
        },
      },
      { say: 'Notice it separates what the athlete says from what you measure. "My knee gives way" is subjective. "Swelling of 2 cm" is objective.' },
      {
        check: {
          ask: 'Which line belongs in the Objective part of a SOAP note?',
          replies: [
            'The athlete says it hurts on stairs',
            'The athlete worries about next week\'s game',
            'Knee swelling measured at 2 cm more than the other side',
          ],
          right: 2,
          why: 'Objective is what the clinician measures or sees. What the athlete says or feels is Subjective.',
        },
      },
      {
        check: {
          ask: 'A report says "findings suggestive of a small meniscus tear; cannot exclude." How should you read it?',
          replies: [
            'The tear is certain',
            'A possibility to weigh against the exam and symptoms',
            'The knee is perfectly normal',
          ],
          right: 1,
          why: 'Suggestive of and cannot exclude mean a possibility, not a certainty. Clinicians weigh it against what the exam and the athlete\'s symptoms show.',
        },
      },
      {
        say: 'Now the imaging report. A radiologist writes it, and most reports have the same four parts.',
        board: {
          title: 'The imaging report',
          lines: [
            'Indication: why the scan was ordered',
            'Technique: what kind of scan, how it was done',
            'Findings: everything the radiologist saw, in detail',
            'Impression: the short summary and what it means',
          ],
        },
      },
      { say: 'Read the Impression first, since it is the summary. Then read the Findings, because the details are where your athlete\'s plan comes from.' },
      {
        say: 'Radiologists often hedge, because pictures are not certainty. Learn the hedge words, and you will read reports like a clinician.',
        board: {
          title: 'Hedge words',
          lines: [
            '"Consistent with": fits, and is very likely',
            '"Suggestive of": a possibility to check',
            '"Cannot exclude": it may be there; look further',
            '"No acute fracture": no new break seen today',
          ],
        },
      },
      {
        lab: {
          title: 'Read the knee MRI',
          at: 0,
          intro: 'Come to the demonstration table. A made-up knee MRI report is laid out beside the skeleton. Read it with me.',
          steps: [
            {
              do: 'Read the findings',
              see: 'Findings: complete tear of the anterior cruciate ligament. Bone bruises at the outer thigh bone and outer shin bone. Moderate joint effusion. The menisci are intact.',
            },
            {
              do: 'Decode the effusion',
              ask: 'The report says "moderate joint effusion." What does that mean?',
              replies: [
                'A fracture of the knee',
                'Extra fluid in the joint, which shows as swelling',
                'A torn meniscus',
              ],
              right: 1,
              why: 'Effusion is extra fluid in a joint. It is the swelling you can see, and often a sign of injury.',
            },
            {
              do: 'Find the cartilage',
              ask: 'The report says the menisci are intact. What does that mean for the athlete?',
              replies: [
                'The cartilage cushions are not torn',
                'The ACL is fine',
                'She needs surgery on the menisci',
              ],
              right: 0,
              why: 'Intact means not torn. The menisci are the knee\'s cartilage cushions, so that is good news, though the ACL is torn.',
            },
            {
              do: 'Read the second report',
              see: 'Another report on a different athlete\'s healthy-feeling knee says: "mild degenerative change of the meniscus." She has no pain and has never been hurt.',
            },
            {
              do: 'Decide what it means',
              ask: 'She has no symptoms. How should this finding be treated?',
              replies: [
                'Operate at once',
                'Stop her sport',
                'Treat the person, not the picture; a finding with no symptoms is often unimportant',
              ],
              right: 2,
              why: 'Many people with no pain show changes on an MRI. Clinicians weigh a finding against the symptoms, the exam and the athlete\'s goals.',
            },
          ],
          record: 'In your own words: why is the Impression read first, but not read alone?',
          after: 'That last point matters. Treat the athlete in front of you, not only the picture.',
        },
      },
      { say: 'One more habit with reports: check the name and the side. A report for the right knee on the wrong athlete is a serious mistake, and it does happen.' },
      { say: 'Why does it matter? Many people with no pain show changes on an MRI. Studies of people with no symptoms often find meniscus tears and disc bulges.' },
      { say: 'So a finding is a clue, and the exam, the story and the athlete\'s goals decide what it means. A scan does not make the plan by itself.' },
      { say: 'Now the skill of this lesson: plain words. The athlete is nervous, and jargon makes it worse. Short, honest and calm works best.' },
      {
        code: {
          title: 'Explain the MRI',
          kind: 'write',
          prompt: 'Explain the first report to the athlete in three to six sentences of plain words. The ACL is torn, there are bone bruises, and there is extra fluid, but the cartilage cushions are fine. Say who will talk about the options. Avoid the words effusion and contusion.',
          starter: 'You have a complete ACL tear with effusion and contusion.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says the ligament is torn', uses: 'ligament|ACL', flags: 'i' },
            { name: 'Says the cartilage is fine', uses: 'cartilage|cushion', flags: 'i' },
            { name: 'Says who will talk about options', uses: 'doctor|physician|surgeon|care team', flags: 'i' },
            { name: 'Avoids the jargon', lacks: 'effusion|contusion', flags: 'i' },
          ],
          hints: [
            'Start with the main finding, the torn ligament, then the smaller ones in plain words.',
            'Say the good news: the cartilage cushions look fine. End with who will talk through the options.',
          ],
          solution: 'Your MRI shows that the main ligament in the middle of your knee, the ACL, is fully torn. There are also bruises on the bones, which come from the knee shifting when it gave way, and some extra fluid, which explains the swelling. The cartilage cushions look healthy. Your doctor will talk with you about the options, including rehab and surgery, and what fits your sport.',
          review: 'Plain words, the main finding first, the good news included, and a clear next step with a named person.',
          after: 'That is something a nervous athlete can actually take in. Plain words are a skill.',
        },
      },
      {
        note: {
          prompt: 'Pick three terms from today\'s reports and write each in plain words, as if for a younger sibling.',
          example: 'Effusion: extra fluid in the knee. Intact: not torn. Impression: the short summary at the end.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the hardest part of the job: talking with the athlete, the family and the coach, and keeping the athlete\'s information safe.' },
    ],
    recap: [
      'A SOAP note has four parts: Subjective (what the athlete says), Objective (what you measure), Assessment and Plan.',
      'An imaging report has Indication, Technique, Findings and Impression. Read the Impression first, then the Findings.',
      'Hedge words show certainty: "consistent with" is strong, "suggestive of" and "cannot exclude" are possibilities to check.',
      'Many people with no pain show changes on an MRI. Treat the athlete, not only the picture, and explain it in plain words.',
    ],
    words: [
      { term: 'SOAP note', means: 'a clinic note with four parts: Subjective, Objective, Assessment, Plan' },
      { term: 'Impression', means: 'the summary section of an imaging report' },
      { term: 'effusion', means: 'extra fluid in a joint, which shows as swelling' },
      { term: 'intact', means: 'whole and not torn' },
      { term: 'degenerative change', means: 'wear that comes with age and is often found in people with no pain' },
      { term: 'incidental finding', means: 'something seen on a scan that has nothing to do with the problem being checked' },
    ],
    homework: {
      deed: 'Make a plain-words glossary of eight report terms',
      how: '1. Read a patient page on MRI of the knee or shoulder, such as one from MedlinePlus. 2. Find eight terms a report might use, such as effusion, intact, tear, strain, edema or degenerative. 3. Write each in plain words a younger sibling could follow. 4. Add one sentence on why a finding with no symptoms may not matter. Keep the page.',
      link: 'https://medlineplus.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'smed201-12',
    title: 'Consent, privacy and the coach\'s question',
    minutes: 13,
    goals: [
      'Describe informed consent and who gives it for a minor',
      'Say what a coach may be told, and what needs permission',
      'Answer a coach\'s question without sharing a diagnosis',
    ],
    steps: [
      {
        say: 'Last lesson of Unit 3. Everything so far was about skills. This one is about trust, and it is where careers are won or lost.',
        board: {
          title: 'SMED 201 · Lesson 12: Consent and privacy',
          lines: [
            'Informed consent, step by step',
            'A minor, a parent and a decision',
            'Privacy: who may know what',
            'The coach asks: what do you say?',
          ],
        },
      },
      { say: 'The case. A 16-year-old basketball player has a torn ACL. A surgeon has offered surgery. Her parents are worried, and her coach keeps asking for news.' },
      {
        say: 'Informed consent means a person agrees to care after understanding it. It is a conversation first, and a signature second.',
        board: {
          title: 'Informed consent',
          lines: [
            'What the treatment is, and why it is suggested',
            'Benefits, risks and likely recovery',
            'The alternatives, including doing less or nothing',
            'Time to ask questions, then a free decision',
            'The right to change one\'s mind or get a second opinion',
          ],
        },
      },
      { say: 'In the U.S., a minor usually cannot consent alone. A parent or guardian signs, and states differ, so check yours. The teen\'s agreement still matters.' },
      { say: 'A second opinion is normal in medicine. A good surgeon will not be offended when a family asks for one.' },
      {
        check: {
          ask: 'A 16-year-old must decide about surgery. Who usually gives legal consent in the U.S.?',
          replies: [
            'The coach',
            'The teen alone, always',
            'A parent or guardian, with the teen\'s agreement sought',
          ],
          right: 2,
          why: 'For minors, a parent or guardian usually consents, though states differ. The teen\'s views still matter and should be heard.',
        },
      },
      {
        lab: {
          title: 'The talk with the family',
          at: 1,
          intro: 'To the treatment tables. Bea plays the athlete. Her mother is beside her, worried. Help them make a decision.',
          steps: [
            {
              do: 'Listen first',
              see: 'Bea says she wants to play again. Her mother asks what happens if they wait. Neither has decided anything yet.',
            },
            {
              do: 'Describe the choices',
              ask: 'Which explanation is best?',
              replies: [
                'Surgery is the only option, so you should sign',
                'There are options, including rehab and surgery; here are the benefits and risks of each',
                'It does not matter what you pick',
              ],
              right: 1,
              why: 'Informed consent presents all reasonable options with their benefits and risks, and does not push one. The family decides after understanding.',
            },
            {
              do: 'Check for understanding',
              ask: 'How do you know the family understood?',
              replies: [
                'They nodded',
                'Ask them to say it back in their own words',
                'They signed the form',
              ],
              right: 1,
              why: 'Nodding and signing do not prove understanding. Asking them to say it back shows what they took in and what needs clearing up.',
            },
            {
              do: 'Offer a second opinion',
              see: 'Bea\'s mother asks if she may get another surgeon\'s view. You tell her yes, that it is normal, and that her records can be sent.',
            },
          ],
          record: 'In your own words: what is the difference between consent and a signature?',
          after: 'A signature is paper. Consent is understanding, and that is what protects the patient.',
        },
      },
      {
        say: 'Now privacy. In the U.S., federal law (HIPAA) protects health information held by providers, and school records may fall under another law, FERPA.',
        board: {
          title: 'Who may know what',
          lines: [
            'The athlete, and the parents of a minor',
            'The clinicians who need it to give care',
            'Others only with permission, and as policy allows',
            'Ask your employer\'s privacy officer; rules vary',
          ],
        },
      },
      { say: 'A habit that helps: write down what you told whom, and when. If anyone asks later, your note shows you shared only what you should.' },
      { say: 'The coach is the hard case. A coach cares about the athlete and needs to plan. But that does not mean the coach is owed the diagnosis.' },
      {
        say: 'What a coach usually needs is status. Cleared, limited or not cleared, and what the limits are. The details stay private unless the athlete agrees.',
        board: {
          title: 'The coach asks: what to say',
          lines: [
            'Give status: cleared, limited, or not cleared',
            'Say who decides: the team physician',
            'Give no diagnosis without the athlete\'s or family\'s permission',
            'Point the coach to the athlete and family',
            'Never be pressured into clearing early',
          ],
        },
      },
      {
        check: {
          ask: 'A coach texts, "What does she have, and can she play Friday?" What is the best reply?',
          replies: [
            'She has a torn ACL and is out for the year',
            'She is not cleared; the physician decides. I cannot share details without permission',
            'Forward her MRI report so he can plan her return',
          ],
          right: 1,
          why: 'The coach gets her status and who decides, but no diagnosis without permission. Forwarding her MRI report would share her records without her or her family\'s say.',
        },
      },
      { say: 'Sometimes the athlete herself will ask you to tell the coach everything. That is her right. Get that permission clearly, ideally in writing.' },
      { say: 'Pressure will come. Coaches, parents and athletes all want players back. Your job is her health. The physician makes the call, and you do not bend.' },
      {
        code: {
          title: 'Reply to the coach',
          kind: 'write',
          prompt: 'The coach asks what the athlete has and whether she can play Friday. Write your reply in three to five sentences. Give her status and who decides, share no medical details, and say what you will do next.',
          starter: 'She has a torn ACL and will be out all season.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives her status', uses: 'cleared|not cleared|limited|cannot practice|out', flags: 'i' },
            { name: 'Names who decides', uses: 'physician|doctor|medical staff', flags: 'i' },
            { name: 'Shares no diagnosis', lacks: 'ACL|\\btear\\b|torn|fracture|concussion|sprain', flags: 'i' },
            { name: 'Mentions permission or privacy', uses: 'permission|privacy|private|consent', flags: 'i' },
          ],
          hints: [
            'First say her status in one sentence. Then who will decide when it changes.',
            'Say you cannot share medical details without permission. End with when you will update the coach.',
          ],
          solution: 'Coach, thanks for asking. She is not cleared to practice or play on Friday, and the team physician will decide when that changes. I cannot share medical details without her and her parents\' permission, but you are welcome to ask them directly. I will update you on her status after her next visit.',
          review: 'Status given, the decider named, no diagnosis, privacy respected, and a next step.',
          after: 'Kind, clear and private. That reply protects the athlete and keeps the coach on your side.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a coach need to know about an injured athlete, and what stays private?',
          look: ['status', 'cleared', 'diagnosis', 'permission', 'physician'],
          model: 'A coach needs the athlete\'s status: cleared, limited or not cleared, and any limits. The diagnosis and other details stay private unless the athlete (or a parent) gives permission, and the physician decides when she returns.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Unit 3. You have the log, the call, the reports and the hard conversations. Next, Unit 4, where you build something of your own.' },
    ],
    recap: [
      'Informed consent means understanding, not just a signature: the treatment, the risks, the alternatives and the right to say no.',
      'In the U.S., a parent or guardian usually consents for a minor, rules differ by state, and a second opinion is normal.',
      'Health information is private. Share it only with people who need it, or with permission, as your employer\'s policy and the law require.',
      'Tell a coach the status and who decides, not the diagnosis, and never be pressured into clearing an athlete early.',
    ],
    words: [
      { term: 'informed consent', means: 'agreeing to care after understanding what it is, its risks and the alternatives' },
      { term: 'second opinion', means: 'another clinician\'s view, sought before a major decision' },
      { term: 'HIPAA', means: 'the U.S. federal law that protects health information held by providers and plans' },
      { term: 'FERPA', means: 'the U.S. federal law that protects student education records' },
      { term: 'status', means: 'whether an athlete is cleared, limited or not cleared to take part' },
    ],
    homework: {
      deed: 'Write a consent talk and a coach reply for a made-up case',
      how: '1. Invent a case: a teen with a sports injury and two options, such as rehab or surgery. 2. Write a one-page talk that covers the treatment, benefits, risks, alternatives and the right to a second opinion, in plain words. 3. Write a three-sentence reply to the coach that gives status only. 4. Read your talk aloud to a friend and ask them to say it back. Keep the pages.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'smed201-13',
    title: 'Your project, part 1: plan your road map',
    minutes: 13,
    goals: [
      'Turn a vague wish into one question a project can answer',
      'Choose two roads and the columns of a comparison table',
      'Plan four sittings and rank your sources',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. You will build one real thing over four lessons: a road map for your own future in sports health, and you keep it.',
        board: {
          title: 'SMED 201 · Lesson 13: Plan your road map',
          lines: [
            'The project: a one-page road map, and a short talk',
            'Start with one question',
            'Two roads, one table',
            'Four sittings, and sources you can trust',
          ],
        },
      },
      { say: 'This one is for you, not for me. Whether you end up a trainer, a therapist, a PA or a doctor, you need a plan, and few people make one.' },
      {
        say: 'Every good project starts with one question. "Learn about careers" is a wish, not a question. Here is what a real question looks like.',
        board: {
          title: 'A project starts with a question',
          lines: [
            'Too vague: "Learn about sports medicine jobs"',
            'Better: "PT or PA: which would I rather do for years,',
            '  and what must I do this year to keep both open?"',
            'It names two roads, a choice, and a deadline',
          ],
        },
      },
      { say: 'Be honest about what you do not know. Your first question will probably change as you learn, and a good project lets it change.' },
      { say: 'Pick your two roads from Lessons 1 and 4: athletic trainer, physical therapist, physician assistant, sports physician, or one from your own interest.' },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: [
            'What is sports medicine?',
            'Athletic trainer or PT: which suits me, and what do I do this term to keep both open?',
            'How do I become a doctor?',
          ],
          right: 1,
          why: 'It names two roads, asks for a choice, and sets a time frame. The others are too broad to finish.',
        },
      },
      {
        say: 'Now the table. One column for each road and one row for each thing you want to know. Decide the rows before you search, so you do not drift.',
        board: {
          title: 'The comparison table: rows',
          lines: [
            'Years after high school, and the degree',
            'The exams and the license',
            'A typical day, from people who do it',
            'What schools look for',
            'Published cost, and my prerequisites: have / lack',
          ],
        },
      },
      {
        say: 'Not all sources are equal. Official first, then people, then everything else. Rank them before you start, and write the rank at the top of your page.',
        board: {
          title: 'Sources, best first',
          lines: [
            'Official: program websites, accrediting and professional',
            '  bodies, and the federal Occupational Outlook Handbook',
            'People: interviews with professionals in the job',
            'Everything else: articles, videos, forums, last',
            'Write the date you read each source',
          ],
        },
      },
      { say: 'Accreditation matters. Each road has a body that approves its programs. Only apply to accredited programs, or you may not be allowed to sit the exam.' },
      { say: 'Plan four sittings of about thirty to forty minutes. Plan now, gather facts and talk to people, check the work, then finish and show it.' },
      {
        solve: {
          title: 'Compare the years',
          prompt: 'A physical therapist takes about 4 years of college plus 3 of DPT school. An orthopedic surgeon takes 4 + 4 + 5 + 1. How many more years is the surgeon\'s road than the therapist\'s?',
          answer: 7,
          unit: 'years',
          hints: [
            'Add each road: 4 + 3 for the therapist, and 4 + 4 + 5 + 1 for the surgeon.',
            'The therapist is 7 years and the surgeon is 14. Subtract.',
          ],
          solution: 'Therapist = 4 + 3 = 7 years. Surgeon = 4 + 4 + 5 + 1 = 14 years. The surgeon\'s road is 14 − 7 = 7 years longer.',
          after: 'Seven years of difference. The table will show that, and a lot more, side by side.',
        },
      },
      { say: 'Keep the project small enough to finish. A short, finished road map beats a grand plan you drop in the second week. Done is the goal.' },
      { say: 'Next, who will you ask? Write down two or three people. A relative\'s doctor, a school nurse, a local PT clinic, an athletic trainer at your school.' },
      {
        check: {
          ask: 'Which source should you trust most for how many years a program takes?',
          replies: [
            'An accredited program\'s own website',
            'A forum post from last year',
            'A friend of a friend',
          ],
          right: 0,
          why: 'A program\'s own page, and the profession\'s official body, are the primary sources. People and forums help but can be wrong or out of date.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to five sentences, state your question, name your two roads, say who you will ask, and say when you will finish.',
          starter: 'I want to learn about careers.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names two roads', uses: '(physical therap|\\bPT\\b|physician assistant|\\bPA\\b|athletic train|trainer|doctor|physician|nurs|occupational).*(physical therap|\\bPT\\b|physician assistant|\\bPA\\b|athletic train|trainer|doctor|physician|nurs|occupational)', flags: 'is' },
            { name: 'Says who you will ask', uses: 'ask|interview|talk to|shadow', flags: 'i' },
            { name: 'Says when you will finish', uses: 'week|month|term|semester|by [A-Z]|days', flags: 'i' },
          ],
          hints: [
            'Sentence one: your question with the two roads in it. Sentence two: the people you will ask.',
            'Sentence three: the four sittings and when the one-page road map will be done.',
          ],
          solution: 'My question is whether I would rather be a physical therapist or a physician assistant, and what I must do this year to keep both open. I will interview a local physical therapist and a physician assistant, and ask to shadow one of them for a morning. I will compare the two roads in a table using program websites and the Occupational Outlook Handbook. I will finish a one-page road map in four weeks.',
          review: 'A real question, two named roads, named people to ask, and a finish date.',
          after: 'A plan that specific is already halfway done. Now go make it real.',
        },
      },
      {
        note: {
          prompt: 'Which two roads will you compare, and which person will you ask first? Say why.',
          example: 'PT and PA. I will ask the physical therapist who treated my knee, since I already know her.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself, done in real life. Next lesson we go and gather the facts, and talk with real people.' },
    ],
    recap: [
      'A project starts with one question that names two roads, a choice and a time frame.',
      'Decide the rows of your comparison table before you search: years, exams, a typical day, what schools look for, cost, prerequisites.',
      'Rank sources: official bodies and program pages first, then people, then articles and forums. Note the date you read each one.',
      'Apply only to accredited programs. Plan four sittings: plan, gather, check, finish.',
    ],
    words: [
      { term: 'accredited', means: 'approved by the profession\'s official body, which graduates usually need to sit the licensing exam' },
      { term: 'primary source', means: 'the original, official place a fact comes from' },
      { term: 'prerequisite', means: 'a course a school requires before you apply' },
      { term: 'informational interview', means: 'a short talk with a professional to learn what the work is like' },
      { term: 'comparison table', means: 'a grid with one column per option and one row per question' },
    ],
    homework: {
      deed: 'Write your project plan and set up the comparison table',
      how: '1. Write your question, naming two roads, in one sentence. 2. Make a table with a column for each road and these rows: years and degree, exams and license, a typical day, what schools look for, published cost, my prerequisites (have / lack). 3. Write down two or three people you could ask. 4. Mark four dates for your four sittings on a calendar. 5. Skim the Occupational Outlook Handbook page for each job to see what it covers. Keep the table.',
      link: 'https://www.bls.gov/ooh/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'smed201-14',
    title: 'Your project, part 2: talk to people and gather facts',
    minutes: 14,
    goals: [
      'Ask a professional for a short interview or a morning of shadowing',
      'Run an interview and take useful notes',
      'Record each fact with its source and date',
    ],
    steps: [
      {
        say: 'This is the do-it step. Your table is empty. Today you fill it with facts, and with what no website tells you: what the work is really like.',
        board: {
          title: 'SMED 201 · Lesson 14: Talk and gather',
          lines: [
            'Asking: the short request',
            'Interviewing: questions, listening, notes',
            'Shadowing: rules of the room',
            'Writing down every source',
          ],
        },
      },
      { say: 'Most students never ask a professional anything. Yet most professionals like being asked, and a short polite request is usually answered.' },
      {
        say: 'A good request is short. Who you are, what you want, how much time it will take, and an easy way to say no. Here is the shape.',
        board: {
          title: 'The request',
          lines: [
            'Who you are, in one line',
            'What you want: 15 to 20 minutes, or a morning to shadow',
            'Why this person: one honest reason',
            'Your flexibility, and a thank you',
            'Make it easy to say no',
          ],
        },
      },
      { say: 'Do not write a long email, and never say it is urgent. They owe you nothing. Ask once, politely, and follow up once after a week if you hear nothing.' },
      {
        check: {
          ask: 'Which request is most likely to get a yes?',
          replies: [
            'A long message about your whole life and plans',
            'A short note: who you are, a 20-minute talk, flexible times, thanks',
            'A message that says you urgently need an answer today',
          ],
          right: 1,
          why: 'Short, specific and easy to answer wins. Pressure and long messages make people put the note aside.',
        },
      },
      { say: 'Now the interview. Prepare six questions. Open ones, so the answer is a story and not a yes or no. And ask for the story, not only the facts.' },
      {
        say: 'Here are questions that work in any health job. Take them, change them, and add your own.',
        board: {
          title: 'Interview questions that work',
          lines: [
            'What does a normal day look like?',
            'What did you study, and how long did it take?',
            'What surprised you about the job?',
            'What would you do differently on your road?',
            'Who else should I talk to?',
          ],
        },
      },
      { say: 'Listen more than you talk. Take brief notes, and write fuller ones within an hour. Ask follow-ups: "Can you give me an example?"' },
      {
        lab: {
          title: 'Practice interview with Marcus',
          at: 2,
          intro: 'Come to the taping bench. Marcus is a student trainer, a few years ahead of you. Interview him as if for your project.',
          steps: [
            {
              do: 'Open with an open question',
              ask: 'Which opening question gets the best answer?',
              replies: [
                'Do you like your job?',
                'What does a normal day look like for you?',
                'Is athletic training hard?',
              ],
              right: 1,
              why: 'An open question invites a story. Yes-or-no questions give one word, and you have to work to get more.',
            },
            {
              do: 'Hear his answer',
              see: 'Marcus says, "Mostly taping and treatments before practice, then on the field. After practice I log injuries and write notes. Some days are twelve hours."',
            },
            {
              do: 'Ask a follow-up',
              ask: 'He mentioned twelve-hour days. What is the best follow-up?',
              replies: [
                'So you are tired a lot?',
                'Can you give me an example of a long day, and what makes it worth it?',
                'Thanks, that is all.',
              ],
              right: 1,
              why: 'A follow-up asking for an example draws out detail and shows you are listening. Closing early loses the best part.',
            },
            {
              do: 'Close the interview',
              ask: 'It is time to finish. What is the best way to end?',
              replies: [
                'Thank him, and ask who else you should talk to',
                'Just leave quietly',
                'Ask for a job',
              ],
              right: 0,
              why: 'Thank the person and ask for a referral. A referral is the most useful thing an interview can lead to, and you stay polite.',
            },
          ],
          record: 'In your own words: what makes a question open, and why does it work?',
          after: 'You asked, listened and followed up. That is how a real interview goes.',
        },
      },
      {
        check: {
          ask: 'During a shadowing morning a patient asks you what is wrong with her knee. What do you do?',
          replies: [
            'Tell her what you think it is',
            'Say you are a student and cannot advise, and point her to the clinician',
            'Show her the notes you took',
          ],
          right: 1,
          why: 'A shadowing student watches only. You are not licensed to advise, and patients\' information is private. Send the question to the clinician.',
        },
      },
      { say: 'Send a thank-you within a day. Two or three lines, one thing you learned, and one thing you will do because of it.' },
      {
        say: 'Shadowing is watching, and it has rules. Follow them exactly. Clinics are private places, and a student is a guest.',
        board: {
          title: 'Rules of shadowing',
          lines: [
            'Watch only. Never touch patients or give advice',
            'Patients\' information stays private. Tell no one',
            'Follow the clinic\'s rules and any forms it needs',
            'Dress well, arrive early, ask before you take notes',
            'If they say no, thank them and move on',
          ],
        },
      },
      { say: 'Many clinics need paperwork first, like privacy training or proof of vaccines, and some cannot take students. That is normal, so ask and be patient.' },
      {
        say: 'Last, every fact in your table needs a source and a date. Without them you cannot check it later, and facts about schools change often.',
      },
      {
        code: {
          title: 'Write the request',
          kind: 'write',
          prompt: 'Write a short email to a local professional, in three to six sentences, asking to shadow for a morning or to talk for 20 minutes. Say who you are, why them, and thank them.',
          starter: 'I need to shadow you. Reply today.',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Asks to shadow or talk', uses: 'shadow|talk with you|speak with you|interview', flags: 'i' },
            { name: 'Says who you are', uses: 'student|studying|I am|I\'m', flags: 'i' },
            { name: 'Names a short time', uses: 'minutes|morning|hour|afternoon', flags: 'i' },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Does not pressure them', lacks: 'urgent|immediately|must reply|reply today|need you to', flags: 'i' },
          ],
          hints: [
            'Open with who you are and one honest reason you chose them.',
            'Ask for one thing and one time: a 20-minute talk or a morning. Offer to work around their schedule, and thank them.',
          ],
          solution: 'Dear Ms. Alvarez, my name is Sam and I am a college student studying kinesiology. I am comparing careers in sports health, and your work as a physical therapist at Eastside Clinic interests me. Would you be willing to talk with me for 20 minutes, or let me shadow for a morning if your clinic allows it? I can work around your schedule, and I understand if it is not possible. Thank you for considering it.',
          review: 'Short, specific, honest about why, and easy to say no to. No pressure.',
          after: 'Polite and specific. Send it in real life, and you may be surprised how often the answer is yes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you make a request easy to say yes to, and what do you do after an interview?',
          look: ['short', 'specific', 'thank', 'follow', 'note'],
          model: 'Keep it short and specific: who you are, one request, a short time, and an easy way to say no. After the talk, write fuller notes within an hour and send a thank-you within a day.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is to send the request, and to start filling the table with sourced facts. Next lesson we check what you found.' },
    ],
    recap: [
      'A good request is short: who you are, one ask, a short time and an easy way to say no. Follow up once, after a week.',
      'Interview with open questions, follow-ups that ask for examples, and a close that thanks the person and asks who else to talk to.',
      'Shadowing is watching only. Follow the clinic\'s rules, keep patients\' information private, and accept a no.',
      'Write each fact with its source and the date you read it. Send a thank-you within a day.',
    ],
    words: [
      { term: 'open question', means: 'a question that invites a story, not a yes or no' },
      { term: 'follow-up', means: 'a second question that asks for an example or more detail' },
      { term: 'referral', means: 'a name someone gives you of another person worth talking to' },
      { term: 'shadowing', means: 'watching a working professional without taking part' },
      { term: 'source note', means: 'the place and date a fact came from' },
    ],
    homework: {
      deed: 'Send a request to a professional and fill in the table with sources',
      how: '1. Write and send one short request for a 20-minute talk or a morning of shadowing, to a real person such as a school athletic trainer, a nurse or a local clinic. 2. Prepare six open questions. 3. Hold the talk if they say yes, and take notes. 4. Fill at least four cells of your table from official pages, writing the source and date beside each. 5. Send a thank-you. Keep your notes and the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'smed201-15',
    title: 'Your project, part 3: check it and make it better',
    minutes: 13,
    goals: [
      'Check each fact against a second source',
      'Look for what would change your mind',
      'Work out your own gaps, costs and time',
    ],
    steps: [
      {
        say: 'You have a table full of facts and some good notes. Now the step that separates a decent project from a trusted one: checking it.',
        board: {
          title: 'SMED 201 · Lesson 15: Check and improve',
          lines: [
            'The two-source rule',
            'What would change my mind?',
            'My gaps, my costs, my time',
            'Fixing what is wrong',
          ],
        },
      },
      { say: 'Facts about schools change often. A page that was right two years ago may be wrong today, so always check when the page was last updated.' },
      { say: 'Everyone gets facts wrong. Programs change requirements, websites go stale, and people remember their own road a little differently than it was.' },
      {
        say: 'The first check is the two-source rule. A fact that matters needs two independent sources, and a program\'s own page is one of them.',
        board: {
          title: 'Checking a fact',
          lines: [
            'Two sources, and one is official',
            'Check the date. Is it this year?',
            'Compare the name: MD vs DO, PT vs PTA',
            'If sources disagree, ask the program or a professional',
          ],
        },
      },
      { say: 'Watch look-alike titles. A physical therapist and a physical therapist assistant take different roads. So do MD and DO, and PA and MA.' },
      {
        check: {
          ask: 'Your note says a PA program takes 3 years, but its website says 27 months. What is best?',
          replies: [
            'Keep 3 years; they are close enough',
            'Use the program\'s page, and note that others may differ',
            'Delete the row',
          ],
          right: 1,
          why: 'The program\'s own page is the official source. Different programs differ, so write the figure with its source and date.',
        },
      },
      { say: 'The second check is the hardest. Ask what would change your mind. If nothing could, you are not researching, you are decorating a decision.' },
      {
        say: 'Look for the evidence against your favorite road. Ask a professional what they dislike. Read one honest negative account.',
        board: {
          title: 'What would change my mind?',
          lines: [
            'Hours that are too long for me',
            'Cost I could not take on',
            'Work I would not enjoy, such as long paperwork',
            'A prerequisite I cannot finish in time',
          ],
        },
      },
      {
        say: 'Now your own gaps. Compare each road\'s prerequisites with your transcript, and list what you have, what you lack and when you can finish it.',
        board: {
          title: 'My gaps: have, lack, when',
          lines: [
            'Anatomy and physiology: have / lack / term',
            'Chemistry, biology, physics: have / lack / term',
            'Patient-care or observation hours: how many, by when',
            'Exams, such as the GRE or MCAT, if the road needs one',
          ],
        },
      },
      {
        solve: {
          title: 'Hours of patient care',
          prompt: 'A PA program you like asks for 400 hours of patient-care experience. You can work 10 hours a week. How many weeks will it take?',
          answer: 40,
          unit: 'weeks',
          hints: [
            'Hours needed divided by hours per week.',
            '400 ÷ 10.',
          ],
          solution: '400 hours ÷ 10 hours a week = 40 weeks. That is about nine months, so it must be planned well before you apply.',
          after: 'Forty weeks. A gap in your plan you would never have seen without doing the math.',
        },
      },
      { say: 'Write each number with the page it came from and the date you read it. A cost with no source is a rumor.' },
      { say: 'Next, cost. Programs publish tuition and fees. Add them up for the whole program, not one year, and look at the loan and aid information too.' },
      {
        solve: {
          title: 'Total cost',
          prompt: 'A made-up program charges $40,000 a year for 3 years, plus $15,000 in fees over the whole program. What is the total?',
          answer: 135000,
          unit: 'dollars',
          accept: ['$135,000', '135,000'],
          hints: [
            'Tuition for the whole program first: $40,000 times 3.',
            '$120,000 for tuition, then add the $15,000 in fees.',
          ],
          solution: 'Tuition = $40,000 × 3 = $120,000. Add $15,000 in fees: $135,000 in total, before living costs.',
          after: 'These are made-up numbers. Use the real ones from each program you are considering, and write them with their dates.',
        },
      },
      {
        check: {
          ask: 'Why add up a whole program\'s cost rather than one year\'s?',
          replies: [
            'One year is always enough',
            'The whole program is what you will pay, plus fees',
            'Programs do not publish costs',
          ],
          right: 1,
          why: 'The decision is about the whole road, so the whole cost matters, along with fees and living costs. Programs publish both.',
        },
      },
      { say: 'Now ask someone to read your work. A school advisor, a teacher, or one of the professionals you spoke to. Fresh eyes find what yours skip.' },
      {
        code: {
          title: 'Write the fix',
          kind: 'write',
          prompt: 'In three to five sentences, describe one fact in your project that was wrong, out of date or unchecked, how you found out, and how you corrected it. If you have none yet, invent a realistic one.',
          starter: 'Everything was fine.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says what was wrong or old', uses: 'wrong|outdated|out of date|changed|different|mistake|error|stale', flags: 'i' },
            { name: 'Names the source used to check', uses: 'source|website|page|program|professional|handbook|advisor', flags: 'i' },
            { name: 'Says how it was corrected', uses: 'corrected|fixed|updated|changed|replaced|now say', flags: 'i' },
          ],
          hints: [
            'Sentence one: the fact that was wrong. Sentence two: the second source that showed it.',
            'Sentence three: what you changed in the table, with the new source and date.',
          ],
          solution: 'My table said a PT program needs 40 hours of observation, but that came from an outdated forum post. The program\'s own website, which I checked this week, now asks for 60 hours. I corrected the cell and wrote the new source and today\'s date beside it. I also marked the other programs to check again before I apply.',
          review: 'A real error, a second source that exposed it, and a clear correction with its source and date.',
          after: 'Finding your own mistake is the best result of this step. It shows the checking works.',
        },
      },
      {
        note: {
          prompt: 'List what would change your mind about your favorite road, and one way you will test each item.',
          example: 'Long hours: ask the PT how many hours she works and what a bad week looks like.',
        },
      },
      { pause: PAUSE },
      { say: 'Fix what you found, and mark what you could not yet check. Next lesson, the last: we turn it into something you can show anyone.' },
    ],
    recap: [
      'Check any fact that matters with two sources, one official, and note the date. Watch look-alike titles such as PT and PTA.',
      'Ask what would change your mind, and look for evidence against your favorite road.',
      'Compare each road\'s prerequisites with your own record, and work out the time and the total cost of the whole program.',
      'Have someone read your work. Correct what is wrong and write down what you still have to check.',
    ],
    words: [
      { term: 'two-source rule', means: 'trusting an important fact only when two independent sources agree' },
      { term: 'out of date', means: 'once true, but changed since it was written' },
      { term: 'gap', means: 'something a program asks for that you do not have yet' },
      { term: 'total cost', means: 'tuition, fees and living costs for a whole program' },
      { term: 'disconfirming evidence', means: 'facts that would show your favorite idea is wrong' },
    ],
    homework: {
      deed: 'Check your table with a second source and list your gaps and costs',
      how: '1. For each fact in your table, find a second source, one from the program or an official body, and write its date. 2. Fix anything that disagrees and note the change. 3. List what would change your mind, with one test for each. 4. Make a have / lack list of prerequisites against your own courses. 5. Add up one real program\'s total published cost. 6. Ask one person to read the table and tell you what is unclear. Keep the changes.',
      link: 'https://www.bls.gov/ooh/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'smed201-16',
    title: 'Your project, part 4: finish it and show it',
    minutes: 13,
    goals: [
      'Put the project on one clear page',
      'Describe it truthfully on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'You have a plan, facts, interviews and a checked table. Today you turn all of it into one page, a short talk, and honest words for a résumé.',
        board: {
          title: 'SMED 201 · Lesson 16: Finish and show',
          lines: [
            'The one-page road map',
            'A three-minute talk',
            'The résumé line and the interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'People will not read a binder. They will read one page, and one page can go to an advisor, a mentor or an admissions officer.' },
      {
        say: 'Here is the shape of the page. Five parts, each short. Put it on paper or one document, and keep it where you can update it each term.',
        board: {
          title: 'The one-page road map',
          lines: [
            'The question, and my answer for now',
            'The evidence: three facts with numbers, sources and dates',
            'What people told me: two short quotes or lessons',
            'My plan this year: three actions with dates',
            'What would change my mind',
          ],
        },
      },
      { say: 'Say "for now." A road map is not a vow. You are allowed to change your answer, and it shows maturity to write down what would change it.' },
      {
        check: {
          ask: 'Which belongs on the one-page road map?',
          replies: [
            'Three facts with numbers and sources',
            'Every page you read, copied in full',
            'A promise never to change your plan',
          ],
          right: 0,
          why: 'One page holds a few sourced facts, what people told you, a plan with dates and what would change your mind. Dumping everything or promising never to change both fail.',
        },
      },
      {
        say: 'Next, the talk. Three minutes is enough, and it fits anywhere: an interview, an advisor\'s office, a family dinner.',
        board: {
          title: 'The three-minute talk',
          lines: [
            'Open: the question you asked and why',
            'Middle: what you found, with one number and one story',
            'Close: your plan, and what you need next',
            'Practice out loud twice, with a timer',
          ],
        },
      },
      { say: 'Now the résumé. It must be true. Claim only what you did. Interviewed twice? Say twice. Did not shadow yet? Do not say you shadowed.' },
      {
        say: 'A good résumé line starts with a strong verb, says what you did, and gives a number. Here is how.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: researched, compared, interviewed',
            'Say what and how much: 2 careers, 5 sources',
            'Say the result: a one-page plan',
            'Never claim what you did not do',
          ],
        },
      },
      {
        code: {
          title: 'Write two résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullets, each on its own line, starting with a dash. Each should begin with a verb, say what you did, and include a number.',
          starter: '- Was interested in health careers',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two bullets, each beginning with a dash', count: '^\\s*[-•*]\\s', min: 2, max: 2, flags: 'm' },
            { name: 'A bullet starts with a strong verb', uses: '^\\s*[-•*]\\s*(Researched|Compared|Interviewed|Built|Created|Analyzed|Mapped|Wrote|Planned|Shadowed|Evaluated)', flags: 'im' },
            { name: 'Includes a number', uses: '\\d', flags: 'i' },
            { name: 'Mentions the road map or the careers compared', uses: 'road map|roadmap|career|physical therap|physician assistant|athletic train|\\bPT\\b|\\bPA\\b', flags: 'i' },
          ],
          hints: [
            'Start each with a verb like Researched, Compared or Interviewed.',
            'Add a number: how many careers, sources or people. Say what you produced.',
          ],
          solution: '- Researched and compared 2 sports health careers using 6 official and professional sources\n- Interviewed 1 physical therapist and produced a one-page road map with a 4-step plan',
          review: 'Two true bullets with action verbs and numbers, and no claim beyond what was done.',
          after: 'Short, true and specific. Employers read hundreds of résumés, and these lines make people stop.',
        },
      },
      { say: 'In an interview you may hear, "Tell me about a project you did." A simple pattern works: the situation, the task, what you did, and what happened.' },
      { say: 'Your road map is a good answer. It shows you can ask a question, find sources, talk to people, check your work and make a decision.' },
      {
        code: {
          title: 'Answer the interview question',
          kind: 'write',
          prompt: 'Answer, in three to five sentences: "Tell me about a project you did." Describe the road map: the situation, what you did, and the result.',
          starter: 'I did a project for class.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says the goal or question', uses: 'wanted|question|decide|compare|goal|choose', flags: 'i' },
            { name: 'Says what you did', uses: 'interview|research|compar|built|checked|wrote|shadow', flags: 'i' },
            { name: 'Says the result', uses: 'result|plan|learned|decided|found|now', flags: 'i' },
          ],
          hints: [
            'Sentence one: what you wanted to decide, and why. Sentence two: what you did.',
            'Sentence three: what you found or decided. Last: what you will do next.',
          ],
          solution: 'I wanted to decide between physical therapy and physician assistant school, so I built a road map. I compared both roads in a table using program websites and federal job data, interviewed a physical therapist, and checked every fact against a second source. I found that I like rehab work more and that I lack two prerequisites. Now I have a plan to finish them this year.',
          review: 'A clear goal, specific actions, a real result and a next step.',
          after: 'That answer shows initiative, honesty and follow-through. That is what employers and schools hire for.',
        },
      },
      {
        say: 'Last, what to learn next. Many roads share courses: anatomy, physiology, chemistry, biology. Take the ones both of your roads need first.',
        board: {
          title: 'What to learn next',
          lines: [
            'AT 201 Foundations of Athletic Training: care in the field',
            'AT 202 Orthopedic Assessment: examining a joint',
            'SMED 301 Medical Care of the Athlete',
            'A CPR and AED course, taken in person',
            'Anatomy, physiology, and any course both roads need',
          ],
        },
      },
      { say: 'A CPR and AED course is a real skill and a real line on a résumé. The American Red Cross and the American Heart Association both teach it in person.' },
      {
        check: {
          ask: 'You interviewed one therapist but never shadowed. Which résumé line is true?',
          replies: [
            'Shadowed physical therapists for 20 hours',
            'Interviewed 1 physical therapist and compared 2 careers',
            'Worked as a physical therapist assistant',
          ],
          right: 1,
          why: 'Claim only what you did. The other lines describe work or hours that never happened, which is the fastest way to lose an employer\'s trust.',
        },
      },
      { say: 'Keep the page. Update it every term. A road map you revisit is more useful than one you make once, and you can show it with pride.' },
      {
        explain: {
          ask: 'In your own words: what makes your road map worth showing, and how do you describe it truthfully on a résumé?',
          look: ['question', 'sources', 'checked', 'true', 'number'],
          model: 'It starts with a real question, uses sourced facts, includes what people said, checks the work and ends in a plan. On a résumé you start with a verb, give numbers and claim only what you did.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of Sports Medicine, and the start of your road. Go and shadow someone, take the first course, and keep the page. Well done.' },
    ],
    recap: [
      'Put the project on one page: question and answer for now, sourced facts, what people said, a plan with dates, and what would change your mind.',
      'A three-minute talk opens with the question, shows one number and one story, and ends with your plan.',
      'A résumé line starts with a verb, says what you did with a number, and claims only what is true.',
      'Learn next what both roads share, such as anatomy, plus AT 201, AT 202, SMED 301 and an in-person CPR and AED course.',
    ],
    words: [
      { term: 'road map', means: 'a one-page plan that compares careers and lists the next steps' },
      { term: 'résumé bullet', means: 'a short line that starts with a verb and says what you did, with a number' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'CPR', means: 'cardiopulmonary resuscitation, the chest compressions and breaths given in cardiac arrest' },
      { term: 'follow-through', means: 'finishing what you started and acting on what you learned' },
    ],
    homework: {
      deed: 'Finish your one-page road map and give the three-minute talk',
      how: '1. Put the project on one page with the five parts from the board. 2. Write two true résumé lines about it. 3. Time yourself giving the three-minute talk twice, out loud. 4. Give the talk to one real person, such as a teacher, an advisor or a family member, and ask what was unclear. 5. Choose your next course and one action to take this month, and write the date. Keep the page, and update it each term.',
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
  {
    ask: 'A hockey player is hit from behind and says his neck hurts and his hands tingle. What should the team staff do first?',
    replies: [
      'Help him to the bench and ice his neck',
      'Have him walk it off',
      'Keep him still and call for emergency help',
      'Send him home with a parent',
    ],
    right: 2,
    why: 'Neck pain with tingling is a red flag for a spinal injury. Keep him still and get emergency help, since moving him could cause harm.',
  },
  {
    ask: 'In a hop test, the healthy leg hops 150 cm and the injured leg hops 135 cm. What is the limb symmetry index?',
    replies: [
      '90 percent',
      '85 percent',
      '10 percent',
      '111 percent',
    ],
    right: 0,
    why: 'LSI = injured ÷ healthy × 100 = 135 ÷ 150 × 100 = 90 percent. Many programs look for 90 percent or more, among other measures.',
  },
  {
    ask: 'At week 2 of a grade II ankle sprain, an athlete has no pain and wants to stop rehab. What is the best advice?',
    replies: [
      'Stop now, since no pain means healed',
      'Keep going, because symptoms fade before the tissue is strong',
      'Rest completely until next season',
      'Switch to a different sport',
    ],
    right: 1,
    why: 'Pain fades before the ligament has regained its strength. Rehab continues until the movement and the numbers are ready.',
  },
  {
    ask: 'Without a warm-up program, 10 of 100 athletes are injured. With it, 8 of 100. By what percent did the relative risk fall?',
    replies: [
      '2 percent',
      '8 percent',
      '10 percent',
      '20 percent',
    ],
    right: 3,
    why: 'The drop is 2 athletes out of the starting 10, so 2 ÷ 10 = 20 percent. The absolute drop is 2 percentage points.',
  },
  {
    ask: 'A 22-year-old twists a knee and walks in. He cannot bend it to 90 degrees and has no other findings. What do the Ottawa knee rules say?',
    replies: [
      'No X-ray, because only one finding is present',
      'MRI, because the rules do not cover bending',
      'X-ray, because any one finding is enough',
      'Surgery, because he cannot bend it',
    ],
    right: 2,
    why: 'Any one of the five findings makes the rule positive, and inability to flex to 90 degrees is one of them. An X-ray is called for.',
  },
  {
    ask: 'An injury log shows 9 time-loss injuries over 1,800 athlete-exposures. What does =B2/B3*1000 show?',
    replies: [
      '0.5',
      '5',
      '50',
      '200',
    ],
    right: 1,
    why: '9 ÷ 1,800 = 0.005, and times 1,000 is 5 injuries per 1,000 athlete-exposures.',
  },
  {
    ask: 'A trainer tells the physician, "Swelling over the outer ankle, toes warm and pink, no numbness." Which SBAR part is this?',
    replies: [
      'Situation',
      'Background',
      'Recommendation',
      'Assessment',
    ],
    right: 3,
    why: 'What the trainer found on the exam, including red flags checked, is the Assessment. Situation says what is wrong now, and Recommendation is the request.',
  },
  {
    ask: 'An MRI Impression says, "findings suggestive of a small tear; cannot exclude a second." How should this be read?',
    replies: [
      'Both tears are certain',
      'The knee is normal',
      'A possibility to weigh against the exam and symptoms',
      'The report is wrong',
    ],
    right: 2,
    why: 'Suggestive of and cannot exclude are hedge words for possibilities. Clinicians weigh them against the exam and what the athlete feels.',
  },
  {
    ask: 'A coach asks a trainer what the injured athlete has. The athlete has not given permission. What may the trainer share?',
    replies: [
      'The diagnosis, since the coach plans the team',
      'Her status, such as not cleared, and who decides',
      'Her MRI report',
      'Nothing, not even that she cannot play',
    ],
    right: 1,
    why: 'A coach needs the athlete\'s status and who decides, not the diagnosis. Details stay private without permission.',
  },
  {
    ask: 'A forum post says PT school takes two years, but your table says three. What is the best next step?',
    replies: [
      'Check accredited programs\' websites and a professional body',
      'Use the forum, since it is newer',
      'Average the two numbers',
      'Delete the row',
    ],
    right: 0,
    why: 'Facts that matter need an official source. Accredited programs\' own pages and the profession\'s body are the primary sources.',
  },
];
