// BIOC 303 — The Path to Medicine. Professor Lakshmi Iyengar, the Pre-Med Lab (the Teaching
// Infirmary, Heartsease). The practical road to becoming a doctor in the U.S.: planning the college
// years, the MCAT, shadowing / clinical work / research, and the application and interviews.
// Stations: 0 the demonstration table (a four-year plan; a sample MCAT score report), 1 the
// microscopes (Tomasz, at his research bench), 2 the centrifuge (Simone, back from interviews).
// Facts that vary by school or year are said as "check each school" or "check the current rules".
// Neighbours: BIOC 301 and 302 (the science), BIOC 201 (lab technique). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bioc303-1',
    title: 'Planning the pre-med years',
    minutes: 13,
    goals: [
      'Lay out the road from college to a practicing physician, step by step',
      'Choose prerequisite courses and a major with a clear head',
      'Sketch a four-year plan and a sensible plan B',
    ],
    steps: [
      {
        say: 'Welcome back to the Pre-Med Lab. This class is different. It is not about the science. It is about the road, and how to walk it without burning out.',
        board: {
          title: 'BIOC 303 · Lesson 1: Planning the years',
          lines: [
            'Pre-med is a plan, not a major',
            'College 4 years → medical school 4 → residency 3 to 7+',
            'MD or DO: both are fully licensed physicians',
            'Start with the end in mind, then work backward',
          ],
        },
      },
      { say: 'I will be honest with you, as I am with my patients. This road is long, competitive and expensive. It is also a real path that many people finish.' },
      {
        say: 'Here is the road in the U.S. After a bachelor’s degree, medical school lasts four years. Then comes residency, where you train as a paid doctor.',
        board: {
          title: 'The road, in years',
          lines: [
            'Years 1–4: college (any major, plus the prerequisites)',
            'Years 5–8: medical school (science, then clinical rotations)',
            'Licensing exams along the way (USMLE, or COMLEX for DOs)',
            'Residency: 3 years (family medicine) to 7 (neurosurgery)',
            'Fellowship: more years if you subspecialize',
          ],
        },
      },
      { say: 'Add it up: eleven to fifteen years after high school before you practice on your own. That is not a reason to quit. It is a reason to plan.' },
      {
        say: 'Two kinds of medical school. Allopathic schools grant the MD. Osteopathic schools grant the DO, with extra hands-on training. Both make physicians.',
      },
      { say: 'Since 2020 MD and DO graduates match into residencies through the same system. Look at both paths and decide which fits you.' },
      {
        say: 'Now the courses. Schools list prerequisites, and they differ, so check every school you like. This is the usual core.',
        board: {
          title: 'Common prerequisites (check each school)',
          lines: [
            'General chemistry with lab: 2 semesters',
            'Organic chemistry with lab: 2 semesters',
            'Biology with lab: 2 semesters',
            'Physics: 2 semesters; biochemistry: 1 semester',
            'English or writing; often statistics, psychology, sociology',
          ],
        },
      },
      { say: 'The MCAT tests these subjects, so taking them before the exam helps twice. Many students also fit biochemistry and psychology in before test day.' },
      {
        check: {
          ask: 'Which statement about choosing a major as a pre-med is most accurate?',
          replies: [
            'You must major in biology to be admitted',
            'Any major works if you complete the prerequisites and do well',
            'Only chemistry majors can take the MCAT',
          ],
          right: 1,
          why: 'Medical schools accept any major. What counts is the prerequisites, a strong record and a clear reason. Pick a subject you can do well in and enjoy.',
        },
      },
      {
        say: 'Grades matter. Schools look at your overall GPA and also at a science GPA for biology, chemistry, physics and math courses. Both are read for trend.',
        board: {
          title: 'GPA = quality points ÷ credits',
          lines: [
            'A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0',
            'Multiply each grade by the course credits',
            'Add them up, then divide by total credits',
            'A 4-credit course counts more than a 1-credit one',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a semester GPA',
          prompt: 'This semester: Chemistry I, 4 credits, A (4.0). Biology I, 4 credits, B+ (3.3). Calculus, 3 credits, A− (3.7). English, 3 credits, B (3.0). What is the GPA? Round to two decimals.',
          answer: 3.52,
          tolerance: 0.01,
          hints: [
            'For each course multiply the grade points by its credits: 4.0 × 4 = 16, and so on.',
            'Points: 16 + 13.2 + 11.1 + 9 = 49.3. Total credits are 14. Divide 49.3 by 14.',
          ],
          solution: 'Points: 4.0×4 = 16; 3.3×4 = 13.2; 3.7×3 = 11.1; 3.0×3 = 9. Total 49.3. Credits: 4+4+3+3 = 14. GPA = 49.3 ÷ 14 = 3.52.',
          after: 'Credits weight the grades, so a hard 4-credit science course matters more than a light elective.',
        },
      },
      {
        lab: {
          title: 'A four-year plan on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a four-year plan from a student I advised, Maria, a biology major. Let us read it like an advisor.',
          steps: [
            {
              do: 'Read Year 1 and Year 2',
              see: 'Year 1: general chemistry, biology, calculus, writing. Year 2: organic chemistry, physics, and a weekly volunteering shift at a clinic. Her course load is steady, never five hard sciences at once.',
            },
            {
              do: 'Read Year 3',
              see: 'Year 3: biochemistry, psychology, a research position, and a blank block labeled "MCAT study, spring". She also asks three professors for letters this year.',
            },
            {
              do: 'Place the application',
              ask: 'Maria wants to start medical school right after graduation. When should she submit her application?',
              replies: [
                'The summer after she graduates',
                'In the fall of her senior year',
                'The summer after her junior year',
              ],
              right: 2,
              why: 'Applications open in May and are best filed in early summer, more than a year before the class starts. A junior who applies that summer can enter right after Year 4.',
            },
            {
              do: 'Spot the risk',
              ask: 'Maria thinks of adding a heavy research load to the semester she takes organic chemistry and physics. What would you advise?',
              replies: [
                'Spread them out so her grades and her sleep survive',
                'Keep it; harder is always more impressive',
                'Drop the clinic volunteering to fit it all',
              ],
              right: 0,
              why: 'Schools prefer a strong record to a crowded one. A balanced schedule protects the grades you will be judged on. Dropping her patient contact would weaken the application.',
            },
          ],
          record: 'In your own words: what is the single riskiest thing about your own plan right now?',
          after: 'An advisor would say the same: plan the sequence, not just the list. Spread the load, and protect your sleep.',
        },
      },
      {
        say: 'Plan B is not a betrayal. Most years, fewer than half of MD applicants are accepted anywhere. The AAMC, the schools’ association, posts the numbers.',
        board: {
          title: 'Plan B, ahead of time',
          lines: [
            'A gap year is common, and often helps',
            'Other careers: PA, nurse practitioner, public health, research',
            'Choose a path you would still value if medicine fell through',
            'Use the pre-health advisor at your school early',
          ],
        },
      },
      { say: 'Money counts too. Four years of medical school can easily cost over two hundred thousand dollars, more at a private school, and most students borrow.' },
      {
        check: {
          ask: 'A student has one B-minus in organic chemistry. What is the most sensible next step?',
          replies: [
            'Give up on medicine',
            'Hide the grade from schools',
            'Keep going, earn strong grades from here on, and ask your advisor about the trend',
          ],
          right: 2,
          why: 'One grade rarely decides things. Schools see the whole record and trend. A rising pattern shows growth. Transcripts are verified, so hiding is not an option.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-year plan in one line per year: courses, an experience, and one thing for your health.',
          example: 'Year 1: Gen Chem and Bio; join a club; sleep 7 hours. Year 2: Orgo; start a clinic shift; run twice a week.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know the road, take the prerequisites in a sensible order, protect your grades and your health, and keep a plan B you could be proud of.' },
    ],
    recap: [
      'The road is college, four years of medical school, then residency of 3 to 7 years or more. MD and DO physicians are both fully licensed.',
      'Any major works. Complete the prerequisites (check each school) and keep both overall and science GPA strong.',
      'GPA is quality points divided by credits, so heavier courses count more.',
      'Plan the sequence, protect your sleep, keep a plan B, and use your pre-health advisor early.',
    ],
    words: [
      { term: 'prerequisite', means: 'a course a school requires you to finish before you apply or enroll' },
      { term: 'MD', means: 'Doctor of Medicine, granted by allopathic medical schools' },
      { term: 'DO', means: 'Doctor of Osteopathic Medicine; a fully licensed physician' },
      { term: 'residency', means: 'paid on-the-job training after medical school, 3 to 7+ years' },
      { term: 'science GPA', means: 'grade average in biology, chemistry, physics and math courses' },
      { term: 'pre-health advisor', means: 'a staff member at your college who guides students toward health careers' },
    ],
    homework: {
      deed: 'Find your school’s pre-health advisor and book a meeting',
      how: 'Search your college’s website for the pre-health or pre-med advising office. Book a 20-minute meeting. Bring your four-year plan and three questions: which courses to take when, whether the school writes a committee letter, and what a good plan B would be.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bioc303-2',
    title: 'The MCAT: format and study plan',
    minutes: 13,
    goals: [
      'Describe the four sections, their length and how the exam is scored',
      'Choose a test date that fits the application timeline',
      'Build a study plan with a diagnostic, practice and honest review',
    ],
    steps: [
      {
        say: 'You have seen the exam board in the corner. Today we take the MCAT apart so it stops being a monster and becomes a schedule.',
        board: {
          title: 'BIOC 303 · Lesson 2: The MCAT',
          lines: [
            'Four sections, 230 questions in all',
            'Each section scored 118–132; total 472–528',
            'Study plan: diagnose, learn, practice, review',
            'Mistakes are your best teacher',
          ],
        },
      },
      {
        say: 'Here is the format. Three sections test science and psychology. The other, CARS, tests reading. It is a long day, about seven and a half hours.',
        board: {
          title: 'The four sections',
          lines: [
            'Chem & Phys foundations: 59 questions, 95 minutes',
            'CARS (critical reading): 53 questions, 90 minutes',
            'Bio & Biochem foundations: 59 questions, 95 minutes',
            'Psych & Soc foundations: 59 questions, 95 minutes',
            'About 6 h 15 min of testing; short breaks between',
          ],
        },
      },
      { say: 'Most questions come in passages, a short article or experiment followed by several questions. Some stand alone. You answer on a computer.' },
      {
        say: 'CARS is special. Its passages come from the humanities and social sciences, and you need no outside facts. It scores how well you read and reason.',
      },
      { say: 'The exam runs on a computer at a testing center. You get a highlighter, a strike-out tool and a noteboard for scratch work. No calculator.' },
      {
        say: 'Each section is scaled from 118 to 132, so the total runs 472 to 528. The midpoint is 500. A wrong answer costs nothing, so never leave one blank.',
        board: {
          title: 'Scoring',
          lines: [
            'Raw score (number right) → scaled score',
            'Each section: 118 to 132 (the middle is 125)',
            'Total: 472 to 528 (the middle is 500)',
            'No penalty for guessing: answer every question',
            'Schools compare your score with their typical students',
          ],
        },
      },
      {
        check: {
          ask: 'You are unsure of three questions with one minute left. What should you do?',
          replies: [
            'Leave them blank so you do not lose points',
            'Make your best guess on each one',
            'Spend the time re-reading the first question',
          ],
          right: 1,
          why: 'There is no penalty for wrong answers, and a blank scores nothing. Even a random guess has a chance of being right.',
        },
      },
      { say: 'A percentile rank is the share of test takers who scored the same as you or lower. Also compare your score with each school’s typical student.' },
      {
        lab: {
          title: 'Reading a sample score report',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a score report from a student I advised. Let us read it the way an admissions officer would.',
          steps: [
            {
              do: 'Read the four section scores',
              see: 'Chem and Phys 126. CARS 124. Bio and Biochem 128. Psych and Soc 127. Each is printed with a percentile rank beside it.',
            },
            {
              do: 'Add the sections',
              ask: 'What is the total score?',
              replies: ['515', '495', '505'],
              right: 2,
              why: '126 + 124 + 128 + 127 = 505. The total is just the four scaled scores added together.',
            },
            {
              do: 'Find the weak section',
              ask: 'Which section is lowest, and so where is the most room to grow?',
              replies: ['CARS', 'Bio and Biochem', 'Psych and Soc'],
              right: 0,
              why: 'CARS is the lowest at 124, just under the midpoint of 125. That does not make the student weak: all four scores sit close together, within a few points.',
            },
            {
              do: 'Pick a plan for CARS',
              ask: 'The student wants to raise CARS. What should the study look like?',
              replies: [
                'Memorizing a glossary of terms',
                'Skipping CARS practice to study science',
                'Daily timed passages, with careful review of each miss',
              ],
              right: 2,
              why: 'CARS rewards a reading skill, built by regular timed practice and understanding why wrong answers are wrong. Memorizing facts will not help it.',
            },
          ],
          record: 'In your own words: how would you decide whether a score is "good enough" for the schools you like?',
          after: 'A report is a map. Notice the shape, not just the total.',
        },
      },
      {
        say: 'A good plan has four moves: a diagnostic, content review, practice questions, and full-length practice exams, with careful review after each one.',
        board: {
          title: 'A study plan in four moves',
          lines: [
            '1. Diagnostic: one practice test to find your starting point',
            '2. Review: fill the content gaps, section by section',
            '3. Practice: timed question sets, every day',
            '4. Full-length exams: under test conditions, then review',
          ],
        },
      },
      { say: 'The AAMC, which writes the MCAT, sells official practice questions and exams. They are closest to the real thing, so build your plan around them.' },
      {
        say: 'Review is where the score is made. Keep an error log. For each miss, write why: a content gap, a misread or a rushed guess. Patterns show what to fix.',
      },
      {
        solve: {
          title: 'Pacing a section',
          prompt: 'The Bio and Biochem section has 59 questions in 95 minutes. About how many seconds can you spend on each question on average? Round to a whole number.',
          answer: 97,
          tolerance: 1,
          unit: 'seconds',
          hints: [
            'Change minutes to seconds first: 95 × 60.',
            '95 × 60 = 5,700 seconds. Divide by 59 questions.',
          ],
          solution: '95 min × 60 = 5,700 s. 5,700 ÷ 59 = 96.6, about 97 seconds a question on average. Passages take longer, so quick questions have to go fast.',
          after: 'Under two minutes a question: that is why you practice with a clock running.',
        },
      },
      {
        say: 'Choosing a date. Test dates run through much of the year, mostly January to September, and popular ones fill early. Scores come back in about a month.',
        board: {
          title: 'Picking a test date',
          lines: [
            'Work backward from your application summer',
            'Want the score in hand before you submit (spring at the latest)',
            'Plan for about three months of steady study (many take longer)',
            'Do not rush it: schools can generally see every score',
          ],
        },
      },
      {
        check: {
          ask: 'A student scores 495 on her first full-length practice exam, four weeks before her test date. What is the best response?',
          replies: [
            'Review the exam in detail, adjust the plan, and decide whether to move the date',
            'Cancel and reschedule without looking at what went wrong',
            'Ignore it; the real test will be different',
          ],
          right: 0,
          why: 'A practice score is data. Reviewing it tells her what to fix. If the plan cannot close the gap in time, moving the date is a smart choice, since schools see every attempt.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe how you would spend the first four weeks of MCAT study.',
          look: ['diagnostic', 'review', 'practice', 'error', 'timed'],
          model: 'I would start with a diagnostic practice test to learn my starting point. Then I would review my weakest content, do a set of timed practice questions every day, and keep an error log of why I missed each one. Every few weeks I would take a full-length exam and review it.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know the format, pace by the clock, plan backward from the date, and learn from every miss. And sleep. It counts as studying.' },
    ],
    recap: [
      'The MCAT has four sections and 230 questions; each section is scaled 118 to 132 and the total 472 to 528. There is no penalty for guessing.',
      'CARS tests reading and reasoning, with no outside facts, so practice it with daily timed passages.',
      'A good plan: a diagnostic, content review, timed practice and full-length exams, each followed by honest review of the misses.',
      'Choose a date by working backward from the application summer, and plan for months of study.',
    ],
    words: [
      { term: 'MCAT', means: 'the standardized exam most medical schools require for admission' },
      { term: 'CARS', means: 'Critical Analysis and Reasoning Skills, the reading section' },
      { term: 'scaled score', means: 'a score adjusted so that different test versions are comparable' },
      { term: 'diagnostic', means: 'a first practice test used to find your starting point' },
      { term: 'error log', means: 'a record of every question missed and why' },
      { term: 'percentile rank', means: 'the share of test takers who scored the same as you or lower' },
    ],
    homework: {
      deed: 'Sketch a 12-week MCAT calendar with a test date and a buffer',
      how: 'Pick a target test date. Work backward on a calendar: week 1 diagnostic, weeks for content review, weeks for daily practice, four full-length exams, and one buffer week. Write the hours per week you can honestly give, and check whether the total fits your classes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bioc303-3',
    title: 'Shadowing, volunteering and research',
    minutes: 13,
    goals: [
      'Say what shadowing, clinical experience, service and research each show a school',
      'Find and ask for a place in each, in a way people say yes to',
      'Describe an activity honestly, with what you did and learned',
    ],
    steps: [
      {
        say: 'Grades and the MCAT show that you can learn. Schools want something else too. They want to know you have seen what medicine is, and still want it.',
        board: {
          title: 'BIOC 303 · Lesson 3: Experiences',
          lines: [
            'Shadowing: you watch a doctor work',
            'Clinical experience: you are with patients',
            'Service: you help people in need',
            'Research: you ask questions no one has answered',
          ],
        },
      },
      {
        say: 'The AAMC lists competencies it wants in new students, such as service, teamwork, ethics and resilience. Experiences are where you show them.',
      },
      {
        say: 'Start with shadowing. You follow a physician through the day, watch and ask questions. You do not touch patients or give any advice.',
        board: {
          title: 'Shadowing',
          lines: [
            'Goal: see what the job really is',
            'Ask in a short, polite email; follow up once',
            'Patient privacy comes first; follow the clinic’s rules',
            'Try more than one specialty if you can',
            'Many schools expect some; the hours vary',
          ],
        },
      },
      { say: 'Be on time and dress as the clinic asks. Afterward write notes: what you saw, what surprised you and what you would ask next.' },
      { say: 'Simone will tell you to ask the doctors how they really feel about the job. Do it. Their honest answers are worth more than any brochure.' },
      {
        say: 'Next, clinical experience: real work around patients. That might be an EMT, a scribe, a nursing assistant, a medical assistant or a hospice volunteer.',
        board: {
          title: 'Clinical experience',
          lines: [
            'Paid or unpaid; hands-on or close to it',
            'Examples: EMT, scribe, CNA, medical assistant, hospice',
            'Months of steady work beat a week of cramming',
            'What you learn about people matters most',
          ],
        },
      },
      {
        check: {
          ask: 'Which activity is best described as shadowing?',
          replies: [
            'Taking patients’ blood pressure in a clinic as a medical assistant',
            'Following a surgeon through clinic and the operating room to observe',
            'Tutoring first-year chemistry students',
          ],
          right: 1,
          why: 'Shadowing is observing a physician at work. Taking vital signs is clinical experience. Tutoring is teaching, which is also valued, but it is not shadowing.',
        },
      },
      {
        check: {
          ask: 'You emailed a professor about joining her lab, and a week has passed with no reply. What is the best move?',
          replies: [
            'Give up; she must not want students',
            'Email again every day until she answers',
            'Send one polite follow-up, and also ask a graduate student in the lab',
          ],
          right: 2,
          why: 'Professors are busy and miss emails. One polite follow-up is normal, and graduate students often know whether the lab has room. Daily emails would annoy her.',
        },
      },
      {
        say: 'Service is helping others, often outside medicine: a food bank, a tutoring program, a shelter. Schools like commitment over time and care.',
      },
      {
        say: 'Research is asking a question and testing it. Most MD programs do not require it, but it is valued, and it is nearly essential if you want an MD-PhD.',
        board: {
          title: 'Research',
          lines: [
            'Read faculty pages; find work that interests you',
            'Email the professor: specific question, short, polite',
            'Summer programs exist (for example NSF-funded REUs)',
            'Expect failed experiments; they are part of the job',
          ],
        },
      },
      {
        lab: {
          title: 'A day at the research bench',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz works with a kidney research team. Let us watch a normal day, including the part nobody puts in a brochure.',
          steps: [
            {
              do: 'Watch the slide being prepared',
              see: 'Tomasz cuts a thin tissue section, applies a stain for exactly four minutes, rinses and covers it. Everything is written in a notebook as he goes.',
            },
            {
              do: 'Look at the result',
              see: 'The slide is far too dark. Details are lost and the cells look like purple blobs. He sighs and says: "Too long in the stain. This is a normal Tuesday."',
            },
            {
              do: 'Decide what he should do',
              ask: 'What is the best next step?',
              replies: [
                'Repeat it with a shorter stain time, changing only that',
                'Change the stain, the tissue and the timing all at once',
                'Report that the experiment worked',
              ],
              right: 0,
              why: 'Change one thing at a time, so you know what caused the change. Writing it down lets the team repeat it. Pretending it worked would be dishonest.',
            },
            {
              do: 'Think about what you would say',
              ask: 'Which sentence about this experience is strongest in an application?',
              replies: [
                'I worked in a research lab.',
                'I prepared slides for a kidney team and learned to redo a failed stain.',
                'Research taught me that science is hard.',
              ],
              right: 1,
              why: 'The second sentence says what you did and what you learned, in detail. The others are vague and could be said by anyone.',
            },
          ],
          record: 'In your own words: describe a time something you tried did not work, and what you changed.',
          after: 'That is why schools like research: it shows patience with failure. Be specific about it.',
        },
      },
      { say: 'Keep a simple journal as you go: the date, what you did, what you learned, one moment that stuck. In a year it is your application’s raw material.' },
      {
        say: 'Whatever you pick, depth beats a long list. A few activities done for a year or more, with real responsibility, say more than a dozen done once.',
      },
      {
        say: 'Ask well and people say yes. Say who you are, why this person, what you offer, and when you are free. Keep it short and thank them.',
        board: {
          title: 'A good request email',
          lines: [
            'Greeting by name: Dear Dr. Patel,',
            'Who you are, in one line',
            'Why you are writing to this person',
            'Specific times you are available',
            'Thank them; offer to send a resume',
          ],
        },
      },
      {
        code: {
          title: 'Ask to shadow a doctor',
          kind: 'write',
          prompt: 'Write a short email asking a physician if you could shadow them. Greet them by name, say who you are, say when you are free, and thank them.',
          starter: 'Hey, can I follow you around at work?',
          tests: [
            { name: 'Greets them by name (Dear Dr. …)', uses: 'Dear (Dr\\.?|Doctor|Professor|Prof\\.) ?[A-Z][A-Za-z\'’-]+' },
            { name: 'Says you want to shadow', uses: 'shadow', flags: 'i' },
            { name: 'Offers when you are free', uses: '(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|weekends?|summer|winter|spring|break|afternoons?|mornings?|evenings?|weeks?|hours?)', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Is the right size: 45 to 130 words', words: [45, 130] },
            { name: 'Avoids the cold opening', lacks: 'to whom it may concern', flags: 'i' },
          ],
          hints: [
            'Open with "Dear Dr. Patel," or whatever the doctor’s real name is.',
            'One line on who you are, one on why you chose this doctor, and one on when you can come.',
            'End by thanking them and offering to send a resume or answer questions.',
          ],
          solution: 'Dear Dr. Patel,\n\nMy name is Alex Kim and I am a sophomore at State University studying biology. I would be grateful for the chance to shadow you in clinic, because I want to learn what internal medicine is really like. I am free Tuesday and Thursday afternoons and any time during winter break. Thank you for considering my request. I would be happy to send a resume.\n\nSincerely,\nAlex Kim',
          review: 'Is it polite and specific? Does it say who the student is, why this doctor, and when the student is free? Is it short enough to read in half a minute?',
          after: 'A short, specific, polite email is what most doctors answer. Send one this week.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do schools prefer a few long, deep activities to a long list of short ones?',
          look: ['depth', 'commitment', 'responsibility', 'learned', 'specific'],
          model: 'A long commitment shows reliability and lets you take on real responsibility, so you have something specific to say about what you did and learned. A long list of one-time activities looks like box-checking and gives an interviewer little to ask about.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: see the work, do the work, serve others, and ask questions. Keep notes as you go. You will need them in a year.' },
    ],
    recap: [
      'Shadowing is observing a physician; clinical experience is working near patients; service helps people in need; research tests a question.',
      'Depth beats a long list. A few activities with real responsibility and honest reflection say the most.',
      'Ask politely and specifically: name, who you are, why this person, when you are free, thanks.',
      'Keep a journal of what you did, learned and felt. It becomes your application.',
    ],
    words: [
      { term: 'shadowing', means: 'observing a physician at work, without treating patients' },
      { term: 'clinical experience', means: 'working or volunteering around patients, hands-on or nearby' },
      { term: 'competency', means: 'a skill or quality schools look for, such as teamwork or ethics' },
      { term: 'REU', means: 'Research Experiences for Undergraduates, a summer program funded by the NSF' },
      { term: 'MD-PhD', means: 'a combined degree for physician-scientists, with research training' },
    ],
    homework: {
      deed: 'Email one doctor, clinic or lab to ask about shadowing or research',
      how: 'Find one real person: a physician in your area, a clinic’s volunteer coordinator, or a professor whose lab interests you. Use the email form from class: greeting, who you are, why them, when you are free, thanks. Send it, and note the date to follow up once in two weeks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bioc303-4',
    title: 'Applications and interviews',
    minutes: 13,
    goals: [
      'Walk through the application cycle from the primary to the decision',
      'Write the opening of a personal statement that shows rather than tells',
      'Prepare for a traditional or multiple mini interview',
    ],
    steps: [
      {
        say: 'You have the grades, the MCAT and some experiences. Now you put it into words: the forms, the statement and the interview.',
        board: {
          title: 'BIOC 303 · Lesson 4: Applications',
          lines: [
            'Primary application → secondaries → interviews → decisions',
            'Apply early: many schools review as applications arrive',
            'Show with stories; do not just claim',
            'An interview is a conversation, not a test of tricks',
          ],
        },
      },
      {
        say: 'Applications are filed through a central service. AMCAS handles MD schools, AACOMAS handles DO schools, and Texas public schools use TMDSAS.',
        board: {
          title: 'The cycle, step by step',
          lines: [
            'Spring: application opens (May); gather letters and transcripts',
            'Early summer: submit the primary; earlier is better',
            'Then: schools send secondary essays; reply within weeks',
            'Late summer to spring: interviews',
            'From fall: offers roll out; waitlists move into spring',
          ],
        },
      },
      { say: 'Every school handles the details a little differently, so check each school’s website and the current rules before every cycle. The dates move.' },
      {
        say: 'The primary has a few parts: your courses and MCAT score, a list of your experiences, letters of recommendation, and a personal statement.',
        board: {
          title: 'What is in the primary',
          lines: [
            'Transcripts and MCAT score',
            'Experiences: up to 15 entries; mark 3 as most meaningful',
            'Letters: usually 3 or 4; ask recommenders early',
            'Personal statement: about 5,300 characters (check the limit)',
            'Your list of schools',
          ],
        },
      },
      { say: 'Letters: ask recommenders a month or two ahead. Give them your resume and a short note about what you did in their class or lab.' },
      {
        say: 'Building a school list takes research. Compare your numbers with each school’s typical student, read its mission, and add your state’s public schools.',
      },
      {
        check: {
          ask: 'A student applies in late October instead of early summer. Why might that hurt?',
          replies: [
            'Schools refuse any application sent after August',
            'Many schools review as applications arrive, and interview spots fill',
            'Late applications count double',
          ],
          right: 1,
          why: 'Many schools use rolling review, so earlier applicants meet fewer competitors for the same spots. Many schools still accept it before their deadlines, but it is a disadvantage.',
        },
      },
      { say: 'Secondaries are each school’s own essays, such as why this school. Answer promptly, within a couple of weeks if you can, to that school’s question.' },
      {
        say: 'The personal statement tells one story. Readers see thousands. The ones that stand out use a moment, a person or a detail, not a broad claim.',
        board: {
          title: 'Show, do not tell',
          lines: [
            'Tell: "I have always wanted to help people."',
            'Show: a scene, with a detail, that proves it',
            'Then reflect: what you learned and what it changed',
            'Avoid clichés; ask three readers to critique it',
          ],
        },
      },
      {
        code: {
          title: 'Open a personal statement with a scene',
          kind: 'write',
          prompt: 'Write the first paragraph of a personal statement: a small, true scene from your life, with one concrete detail, and one sentence on what it taught you.',
          starter: 'I have always wanted to help people. Ever since I was a child I wanted to be a doctor.',
          tests: [
            { name: 'Is one paragraph', paragraphs: [1, 1] },
            { name: 'Is 50 to 140 words', words: [50, 140] },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 4 },
            { name: 'Has a concrete detail (a time, number or place word)', uses: '(\\d+|morning|afternoon|night|kitchen|clinic|hospital|waiting room|bus|porch|Tuesday|Saturday|a week|an hour)', flags: 'i' },
            { name: 'Avoids the cliché "always wanted to help people"', lacks: 'always wanted to (help|be a doctor)', flags: 'i' },
            { name: 'Avoids "ever since I was a child"', lacks: 'ever since I was (a child|young|little)', flags: 'i' },
          ],
          hints: [
            'Start in the middle of one small moment: a time of day and a place.',
            'Name one thing you saw or heard. A detail makes a scene real.',
            'End with one sentence on what you learned from it.',
          ],
          solution: 'On a Tuesday afternoon in the clinic waiting room, I sat beside Mrs. Alvarez, who held a folded letter she could not read in English. I translated it for her, slowly, one line at a time. When I finished, her shoulders dropped and she thanked me with both hands. I realized that a diagnosis is only half of care. The other half is helping someone understand it.',
          review: 'Does it open with a real moment instead of a claim? Is there one detail the reader can picture? Does the last sentence reflect, instead of repeating the scene?',
          after: 'A scene is hard to fake and easy to remember. Keep it, then build the rest of the statement around it.',
        },
      },
      {
        say: 'Now interviews. Two kinds: a traditional interview with one or two people, and the multiple mini interview, or MMI, a series of short stations.',
        board: {
          title: 'Interview formats',
          lines: [
            'Traditional: 30 to 60 minutes with one or two people',
            'MMI: several short stations, each a scenario or a question',
            'Many are held by video; check how each school does it',
            'They want to know who you are and how you think',
          ],
        },
      },
      {
        say: 'Prepare by knowing your own application cold, practicing out loud with a friend, and thinking through common questions. Do not memorize scripts.',
      },
      {
        lab: {
          title: 'A mock MMI station',
          at: 2,
          intro: 'Come over to the centrifuge. Simone has just come back from her own interviews. She will run a practice station with you.',
          steps: [
            {
              do: 'Hear Simone read the scenario',
              see: 'Simone reads: "You are in a lab. Your partner tells you privately that she changed one data point so the results would look cleaner." She starts a timer.',
            },
            {
              do: 'Choose your first response',
              ask: 'What is the best first step?',
              replies: [
                'Report her to the dean at once without speaking to her',
                'Talk to her privately, listen, and encourage her to correct it',
                'Say nothing; it is only one data point',
              ],
              right: 1,
              why: 'Start by speaking with her and encouraging honesty. Research integrity is not optional, so if she refuses to correct it, you would go to the lab director. Silence would make you part of it.',
            },
            {
              do: 'Simone follows up',
              see: 'Simone asks: "She refuses to change it. Now what?" She is checking whether you know that integrity comes before friendship, and whether you stay calm.',
            },
            {
              do: 'Pick your answer',
              ask: 'Which answer fits?',
              replies: [
                'Accept her refusal and move on',
                'Quit the lab quietly',
                'Tell the lab director, since falsified data can harm patients later',
              ],
              right: 2,
              why: 'Data that is false can mislead people who rely on it. You would explain the situation to the person in charge calmly and factually. The point is thinking aloud, not trapping you.',
            },
          ],
          record: 'In your own words: what makes a good answer to an ethics scenario?',
          after: 'No trick, just a clear, caring thought process. Say what you would do and why, in order.',
        },
      },
      {
        check: {
          ask: 'The interviewer asks, "Tell me about a time you failed." What is the best answer?',
          replies: [
            'I have never failed at anything',
            'A "failure" that is secretly a strength',
            'A real, specific failure, what you learned, and what you did differently',
          ],
          right: 2,
          why: 'Interviewers want honesty and growth. A real example with a clear lesson shows maturity. Claiming perfection, or a fake weakness, will not convince anyone.',
        },
      },
      {
        say: 'Be kind to yourself. Many applicants are not accepted the first time, and many excellent doctors reapplied. A "no" is information, not a verdict.',
        board: {
          title: 'Carrying on',
          lines: [
            'Send thank-you notes after interviews',
            'If it goes badly, ask what you can improve',
            'Reapplying is common; many succeed with a stronger plan',
            'Sleep, move, eat, and keep friends through it all',
          ],
        },
      },
      {
        note: {
          prompt: 'List three moments from your life that might become a personal statement scene. One line each.',
          example: 'Translating a letter for a neighbor; the night I sat with my grandfather in the ER; coaching a youth soccer team.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: file early, tell true stories, practice aloud, and treat the whole process as a long walk, not a sprint. You can do this.' },
    ],
    recap: [
      'The cycle: primary application in early summer, secondary essays, interviews from late summer to spring, offers from fall on. Apply early.',
      'The primary has transcripts, MCAT, experiences, letters and a personal statement. Rules and dates change, so check each year.',
      'A good statement shows a real scene with a detail and then reflects. It avoids clichés.',
      'Interviews are a conversation. Know your application, practice aloud, answer honestly, and think aloud in an ethics scenario.',
    ],
    words: [
      { term: 'AMCAS', means: 'the central application service for MD schools' },
      { term: 'primary application', means: 'the first, shared application sent to every school you choose' },
      { term: 'secondary', means: 'a school’s own extra essays, sent after your primary' },
      { term: 'rolling admissions', means: 'a school reviewing applications as they arrive, not all at once' },
      { term: 'MMI', means: 'multiple mini interview, a circuit of short stations' },
      { term: 'personal statement', means: 'your essay on why you want to be a physician' },
    ],
    homework: {
      deed: 'Do a 10-minute practice interview with a friend, out loud',
      how: 'Ask a friend or family member to play interviewer. Answer three questions out loud: "Tell me about yourself", "Why medicine?" and "Tell me about a time you failed." Ask them what was clearest and what was vague. Then answer again, using their feedback.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A college freshman asks which major to choose to get into medical school. What is the best advice?',
    replies: [
      'Choose a subject you can do well in, and finish the prerequisites',
      'Biology is required; nothing else counts',
      'Pick the easiest major to guarantee a high GPA',
      'Avoid the humanities completely',
    ],
    right: 0,
    why: 'Any major is accepted. Schools care about the prerequisites, a strong record and a real reason for medicine. A subject you enjoy and can do well in is the best choice.',
  },
  {
    ask: 'A semester has a 4-credit A (4.0) and a 2-credit C (2.0). What is the GPA?',
    replies: [
      '3.00',
      '3.33',
      '3.50',
      '2.67',
    ],
    right: 1,
    why: 'Quality points: 4.0×4 = 16 and 2.0×2 = 4, total 20 over 6 credits. 20 ÷ 6 = 3.33. Credits weight the grades, so the average is not simply 3.0.',
  },
  {
    ask: 'A student answers 40 of the 59 questions on one MCAT section and leaves the rest blank, to avoid losing points. What is the mistake?',
    replies: [
      'There is a large penalty for guessing',
      'Blanks are counted as correct',
      'There is no penalty for wrong answers, so blanks only cost her points',
      'Blank answers are scored half credit',
    ],
    right: 2,
    why: 'The MCAT is scored by the number right, with no deduction for wrong answers. A blank scores nothing, so guessing can only help.',
  },
  {
    ask: 'On the MCAT, a student gets 128, 126, 124 and 127 on the four sections. What is the total?',
    replies: [
      '495',
      '500',
      '510',
      '505',
    ],
    right: 3,
    why: 'The total is the sum of the four scaled section scores: 128 + 126 + 124 + 127 = 505. The total runs from 472 to 528.',
  },
  {
    ask: 'Which study habit is most useful for the CARS section?',
    replies: [
      'Timed practice passages with careful review of each miss',
      'Memorizing a long list of science facts',
      'Reading only textbooks about chemistry',
      'Skipping CARS until the last week',
    ],
    right: 0,
    why: 'CARS tests reading and reasoning with no outside facts. It improves with regular timed passages and understanding why wrong choices are wrong.',
  },
  {
    ask: 'Which is an example of clinical experience, not shadowing?',
    replies: [
      'Watching a doctor in an operating room from the side',
      'Working as an EMT or medical assistant with patients',
      'Reading about a doctor’s career online',
      'Attending a medical school open house',
    ],
    right: 1,
    why: 'Clinical experience is hands-on or close-to-patient work, as an EMT or medical assistant. Shadowing is only observing a physician.',
  },
  {
    ask: 'Which description of a research experience would help an application most?',
    replies: [
      'I worked in a lab',
      'I helped with experiments',
      'I prepared tissue sections, repeated a failed stain and changed one variable at a time',
      'Research was a great experience',
    ],
    right: 2,
    why: 'The specific answer says what the student did and what was learned. Vague phrases could describe anyone, and they give an interviewer nothing to ask about.',
  },
  {
    ask: 'A student plans to start medical school right after she graduates. When should she submit her primary application?',
    replies: [
      'The summer after she graduates',
      'In the spring of her senior year',
      'After she has her acceptances',
      'In the early summer before her senior year',
    ],
    right: 3,
    why: 'Applications open in May and are filed in early summer, more than a year before the class begins. Applying early matters because many schools review them as they arrive.',
  },
  {
    ask: 'Which is the strongest opening for a personal statement?',
    replies: [
      'On a Tuesday afternoon in a clinic waiting room, I translated a letter for Mrs. Alvarez, line by line.',
      'I have always wanted to help people.',
      'Medicine is a noble and rewarding profession.',
      'Ever since I was a child, I have loved science.',
    ],
    right: 0,
    why: 'A specific scene with a detail shows the reader something. The other openings are claims or clichés that countless applicants write.',
  },
  {
    ask: 'In an interview, you are asked about a time you failed. Which answer is most convincing?',
    replies: [
      'I am too much of a perfectionist',
      'I have never really failed',
      'I failed a chemistry exam, so I changed how I studied and raised my grade the next time',
      'It was someone else’s fault',
    ],
    right: 2,
    why: 'A real failure with an honest lesson and a changed behavior shows maturity. Fake weaknesses, perfection claims and blame do not.',
  },
];
