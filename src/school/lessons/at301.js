// AT 301 — Therapeutic Modalities & Rehab. Professor Priya Raghunathan, the
// Treatment Room (the Training Hall, Laurelcrest). Ice, heat and the healing
// timeline; electrical stimulation and ultrasound; rehabilitation from range
// to strength to control; return to play by criteria, not calendars. Stations:
// 0 the demonstration table, 1 the treatment tables (Bea, the volunteer
// athlete), 2 the taping bench (Marcus, the student trainer). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'at301-1',
    title: 'Ice, heat and the healing timeline',
    minutes: 13,
    goals: [
      'Name the three phases of tissue healing and about when each happens',
      'Apply cold or heat safely, with its time, barrier and limits',
      'Choose between cold, heat and neither for a given injury',
    ],
    steps: [
      {
        say: 'Welcome to Therapeutic Modalities. Everything so far leads here: helping an injured athlete heal, and knowing when to step back.',
        board: {
          title: 'AT 301 · Lesson 1: Healing, ice and heat',
          lines: [
            'The three phases of healing',
            'Cold: what it does and its limits',
            'Heat: when it helps and when it harms',
            'Today: choose a tool by the phase',
          ],
        },
      },
      {
        say: 'Your body already knows how to heal. Your job is to protect it and give it the right work at the right time. The phases overlap.',
        board: {
          title: 'The phases of healing',
          lines: [
            'Inflammation: day 0 to about day 3–6',
            'Proliferation: about day 3 to week 3',
            'Remodeling: about week 3 to a year or more',
            'Phases overlap; the days are a guide, not a rule',
            'Bigger injuries run longer',
          ],
        },
      },
      { say: 'Inflammation is the cleanup crew. Vessels widen, fluid pools and cells clear the damage. The ankle is puffy, warm and tender. That is no mistake.' },
      { say: 'Then proliferation: the body lays down new tissue, mostly collagen. It comes in fast and messy. It is weak, and it can tear again if it is overloaded.' },
      { say: 'Remodeling is the long finish. Collagen lines up along the lines of stress. Steady, gentle load heals tissue strong. Rest alone does not.' },
      {
        check: {
          ask: 'An athlete sprained his ankle nine days ago. Swelling is mostly gone. Which healing phase is he most likely in?',
          replies: ['Inflammation', 'Proliferation', 'Remodeling'],
          right: 1,
          why: 'Day 9 sits in the proliferative phase, roughly day 3 to week 3. The tissue is rebuilding but still weak, so he needs gentle, controlled load, not full play.',
        },
      },
      {
        say: 'Cold first. Cryotherapy slows nerve signals and lowers pain. It narrows blood vessels and slows the cells’ activity. It is good at pain.',
        board: {
          title: 'Cold: how to apply it',
          lines: [
            'Ice bag or cold pack, over a damp towel, never bare skin',
            '10 to 20 minutes, then take it off',
            'Skin check: before, during and after',
            'You feel: cold, then burning, then aching, then numbness',
            'Off at numbness or 20 minutes. Never sleep with ice on.',
          ],
        },
      },
      { say: 'Be honest about what ice does not do. It dulls pain well, but evidence that it speeds healing is weak. Newer guidelines drop it for healing.' },
      { say: 'No cold for an athlete with a cold allergy or hives, poor circulation, Raynaud’s, or skin that cannot feel. And no ice pack on an open wound.' },
      {
        lab: {
          title: 'Apply ice to Bea’s ankle',
          at: 1,
          intro: 'Come to the treatment tables. Bea’s ankle is fresh from practice, swollen and sore. We will use ice the right way.',
          steps: [
            {
              do: 'Check skin and feeling first',
              ask: 'What do you check before you put ice on Bea?',
              replies: ['Skin that is unbroken and normal feeling, and no cold allergy', 'Only that the ice is cold enough', 'Nothing, ice is always safe'],
              right: 0,
              why: 'Cold goes through numb skin without warning, and it harms skin that is broken or allergic. You check before you apply, and you ask.',
            },
            {
              do: 'Place the damp towel and ice bag',
              see: 'You wrap a damp towel over the outer ankle, lay the ice bag on top and add a loose wrap to hold it. The foot is raised on a pillow above the heart.',
            },
            {
              do: 'Ask what she feels',
              see: 'At first Bea feels cold. Within a few minutes it burns, then aches, and by about ten minutes the area is numb. She says the throbbing has gone.',
            },
            {
              do: 'Decide when to stop',
              ask: 'The skin is pink and numb, and the timer reads fifteen minutes. What now?',
              replies: ['Take it off; the treatment has done its work', 'Leave it for an hour to be thorough', 'Add more ice'],
              right: 0,
              why: 'Ten to twenty minutes is the window. Longer does not help more, and it risks skin and nerve injury. Remove it, check the skin, and let it rewarm.',
            },
            {
              do: 'Check the skin afterward',
              see: 'The skin is pink and cool, with no white patches or blisters. Feeling returns in a few minutes. You write down the time on and off.',
            },
          ],
          record: 'In your own words: what are the four sensations of cold, and why do they tell you when to stop?',
          after: 'Cold is a pain tool. Used for fifteen minutes with a towel, it is very safe.',
        },
      },
      {
        say: 'Heat is the opposite. It widens vessels and relaxes muscle, so it helps stiffness and spasm. It also adds blood to a swollen joint.',
        board: {
          title: 'Heat: when and how',
          lines: [
            'Use on: stiff joints, tight muscles, after the swelling is gone',
            'Moist heat pack, layers of towel, 15 to 20 minutes',
            'Not on: new swelling, bleeding, or an acute injury',
            'Not on: numb skin, poor circulation, a clot or a tumor',
            'Check the skin often. Burns happen.',
          ],
        },
      },
      { say: 'A simple rule. If it is new, hot and swollen, no heat. If it is old, stiff and dry, heat can help before gentle stretching.' },
      {
        say: 'There is a bigger idea behind the tools. A recent set of guidelines, PEACE and LOVE, says: protect early, then load early. Do not rest too long.',
        board: {
          title: 'PEACE and LOVE',
          lines: [
            'PEACE (first days): Protect, Elevate, Avoid anti-inflammatories',
            'Compress, Educate',
            'LOVE (after): Load, Optimism',
            'Vascularization (pain-free cardio), Exercise',
            'Healing needs the right work at the right time',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete has a swollen, warm, new calf strain from yesterday. He asks for a heat wrap. What is the best answer?',
          replies: [
            'Yes, heat speeds healing',
            'Not yet; it is new and swollen, so protect, compress and elevate',
            'Yes, and use it for two hours',
          ],
          right: 1,
          why: 'Heat adds blood flow to a joint or muscle that is already swollen. In the first days use protection, compression and elevation, and save heat for stiffness later.',
        },
      },
      {
        solve: {
          title: 'Which phase is day 12?',
          prompt: 'A hamstring strain happened 12 days ago. Swelling is gone, the muscle is rebuilding and it is still weak. Which healing phase is this? Answer with one word: inflammation, proliferation or remodeling.',
          answer: 'proliferation',
          accept: ['proliferative'],
          hints: [
            'The first phase ends by about day 3–6. The last one begins around week 3.',
            'Day 12 falls in the middle phase, when new, weak tissue is being laid down.',
          ],
          solution: 'Day 12 is after the inflammation phase (to about day 6) and before remodeling (about week 3 on). So it is the proliferation phase: new tissue, weak, and easy to overload.',
          after: 'Knowing the phase tells you what the tissue can take.',
        },
      },
      {
        note: {
          prompt: 'In your own words: for each phase of healing, what should rehab protect or encourage?',
          example: 'Inflammation: protect. Proliferation: gentle, controlled load. Remodeling: build load gradually.',
        },
      },
      { pause: PAUSE },
      { say: 'So: know the phase, pick the tool for the symptom, and treat ice and heat as helpers that do not replace movement.' },
    ],
    recap: [
      'Healing has three overlapping phases: inflammation (to about day 3–6), proliferation (to about week 3) and remodeling (weeks to a year).',
      'Cold lowers pain: damp towel, 10 to 20 minutes, check the skin. It does not clearly speed healing.',
      'Heat helps stiffness and spasm later. Never use it on new swelling, bleeding or numb skin.',
      'PEACE and LOVE: protect early, then load early. Too much rest weakens tissue.',
    ],
    words: [
      { term: 'inflammation', means: 'the first healing phase: swelling, warmth and pain as the body clears damage' },
      { term: 'proliferation', means: 'the second phase: new, weak tissue is laid down' },
      { term: 'remodeling', means: 'the long last phase: tissue reorganizes and gets stronger with load' },
      { term: 'cryotherapy', means: 'treatment with cold' },
      { term: 'modality', means: 'a physical tool used in treatment, such as ice, heat, electrical stimulation or ultrasound' },
    ],
    homework: {
      deed: 'Time one ice session on yourself and write down the four sensations',
      how: 'Put an ice pack over a damp towel on your forearm or calf, with a timer. Write down when you notice cold, then burning, then aching, then numbness. Remove it by 15 minutes, and check your skin color. Note how long each stage took.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'at301-2',
    title: 'Electrical stimulation and ultrasound',
    minutes: 13,
    goals: [
      'Tell TENS for pain from NMES for muscle contraction',
      'Name the settings of an electrical stimulation unit and the main contraindications',
      'Say what therapeutic ultrasound does and how honest the evidence is',
    ],
    steps: [
      {
        say: 'Two machines, two jobs. Electrical stimulation uses small currents through the skin. Ultrasound uses sound waves. Both are tools for symptoms.',
        board: {
          title: 'AT 301 · Lesson 2: Stim and ultrasound',
          lines: [
            'Electrical stimulation: TENS and NMES',
            'The settings you control',
            'Safety: who must not have it',
            'Ultrasound, and the honest evidence',
          ],
        },
      },
      {
        say: 'Every stim unit has the same few dials. Know them, and you can use any machine in any clinic.',
        board: {
          title: 'Settings of a stim unit',
          lines: [
            'Amplitude (intensity): how strong the current is',
            'Frequency: pulses per second (Hz)',
            'Pulse duration: how long each pulse lasts',
            'Duty cycle: seconds on versus off',
            'Electrode placement: where the pads go',
          ],
        },
      },
      {
        say: 'TENS means transcutaneous electrical nerve stimulation. It is for pain. You feel a buzz or tingle, and the muscle does not contract.',
      },
      { say: 'The gate idea: busy touch signals in the nerve can crowd out pain signals. High-frequency TENS, about 80 to 120 Hz, gives that comfortable buzz.' },
      { say: 'Low-frequency TENS, a few pulses per second, makes the muscle twitch. It may trigger the body’s own pain relievers. Athletes like it less.' },
      {
        say: 'NMES, neuromuscular electrical stimulation, is for muscle. A stronger current makes the muscle contract, which helps when weakness stops it firing.',
        board: {
          title: 'NMES in practice',
          lines: [
            'Used for: quad after knee surgery, a muscle that will not fire',
            'Frequency often about 50 Hz; intensity strong but tolerable',
            'Duty cycle often 1 : 5, such as 10 s on and 50 s off',
            'Athlete tries to contract with the current',
            'Part of rehab, never instead of it',
          ],
        },
      },
      {
        solve: {
          title: 'Contractions in one session',
          prompt: 'An NMES session runs 15 minutes with a cycle of 10 seconds on and 50 seconds off. How many contractions does the athlete get?',
          answer: 15,
          hints: [
            'One full cycle is 10 + 50 seconds. How long is that in minutes?',
            'Each cycle is 60 seconds and holds one contraction. 15 minutes holds 15 cycles.',
          ],
          solution: 'One cycle is 10 s + 50 s = 60 s, so one contraction a minute. Fifteen minutes means 15 contractions.',
          after: 'Few contractions, strong ones. That is why the athlete must work with the current.',
        },
      },
      { say: 'Place the pads on either side of the sore area, or over the muscle you want to fire. Clean the skin first, and start the dial at zero.' },
      { say: 'Raise the amplitude slowly. The athlete should tell you when it is a clear tingle. Never turn it up while they cannot report back.' },
      {
        say: 'Now safety, which matters more than any dial. Some people must not have stim at all, and some places must not be stimulated.',
        board: {
          title: 'Stim: do not use',
          lines: [
            'Pacemaker or other implanted electronic device',
            'Across the chest or heart; the front of the neck',
            'Over the eyes, or over a pregnant belly',
            'Over broken skin, a tumor or a known clot',
            'Be careful over skin that cannot feel',
          ],
        },
      },
      {
        check: {
          ask: 'A coach asks you to use TENS on a parent who has a pacemaker and a sore shoulder. What do you do?',
          replies: [
            'Use low intensity, and keep it away from the chest',
            'Decline, and refer to a physician',
            'Use it only for five minutes',
          ],
          right: 1,
          why: 'A pacemaker is a firm contraindication. Current can interfere with an implanted device, and no setting makes it safe. Say no and send them to a physician.',
        },
      },
      {
        lab: {
          title: 'Set up TENS on Bea’s shoulder',
          at: 1,
          intro: 'Come to the treatment tables. Bea’s sore shoulder is settled, and she wants pain relief for a long bus ride. We will use TENS.',
          steps: [
            {
              do: 'Screen the athlete',
              ask: 'What do you ask before starting TENS?',
              replies: ['Any pacemaker, pregnancy, clot, numbness or broken skin', 'Her favorite song', 'Her shoe size'],
              right: 0,
              why: 'These are the contraindications. Each one is a question you ask out loud, every time, before the pads come out.',
            },
            {
              do: 'Clean the skin and place the pads',
              see: 'You wipe the skin and place two pads around the sore area, a few inches apart and clear of the neck. The leads are connected to the unit, set to zero.',
            },
            {
              do: 'Raise the amplitude slowly',
              see: 'You raise the dial slowly. Bea reports a tingle, then a strong, comfortable buzz. The muscle does not contract. That is the right level for conventional TENS.',
            },
            {
              do: 'Choose the right setting',
              ask: 'Bea wants relief, with no muscle twitching. Which settings do you choose?',
              replies: ['High frequency, about 80–120 Hz, sensory level', 'A strong contraction at 50 Hz', 'The highest intensity she can bear'],
              right: 0,
              why: 'Conventional TENS is high frequency at a comfortable, non-contracting level. A strong contraction is NMES, a different tool for a different job.',
            },
            {
              do: 'Check the skin afterward',
              see: 'After 20 minutes the pads come off. The skin is slightly pink under them and fades quickly. Bea says the pain is much lower for now.',
            },
          ],
          record: 'In your own words: what is the difference between TENS and NMES?',
          after: 'The relief lasts only as long as the current and a little after. TENS opens a window for rehab, and it does not fix the cause.',
        },
      },
      {
        check: {
          ask: 'A quad is weak after knee surgery and will not fire on its own. Which setting helps wake it up?',
          replies: ['Conventional TENS at a tingle', 'NMES strong enough to contract, as the athlete tries to contract too', 'Ultrasound held in one spot'],
          right: 1,
          why: 'NMES contracts the muscle, and the athlete’s own effort adds to it. TENS is for pain and does not make a muscle fire.',
        },
      },
      {
        say: 'Ultrasound is sound at a pitch we cannot hear, from a handheld head with gel on the skin. Sound energy turns into heat in the tissue.',
        board: {
          title: 'Therapeutic ultrasound',
          lines: [
            '1 MHz reaches deeper, about 3–5 cm; 3 MHz is shallow, 1–2 cm',
            'Continuous: heats tissue. Pulsed: little heat',
            'Gel on the skin; keep the head moving, always',
            'A held-still head makes a hot spot and can burn',
            'Not over eyes, heart, pregnant uterus, a tumor or numb skin',
          ],
        },
      },
      { say: 'Be honest about the evidence. For many conditions, trials show little benefit beyond placebo, so many clinics use ultrasound less now.' },
      {
        lab: {
          title: 'Ultrasound demonstration',
          at: 0,
          intro: 'Come to the demonstration table. We have a heating phantom, a block that warms like tissue, and an ultrasound head.',
          steps: [
            {
              do: 'Apply gel and place the head',
              see: 'You spread a layer of gel and rest the head on the phantom with full contact. With no gel, the display shows an error and it will not run.',
            },
            {
              do: 'Choose the frequency',
              ask: 'The target is a tendon 4 cm under the skin. Which frequency?',
              replies: ['1 MHz, which reaches deeper', '3 MHz, which stays shallow', 'Either, since depth does not matter'],
              right: 0,
              why: 'Lower frequencies travel deeper. 3 MHz is absorbed in the first couple of centimeters, so it suits shallow tissue, such as a tendon near the skin.',
            },
            {
              do: 'Move the head in slow circles',
              see: 'The phantom warms evenly. A thermometer shows a few degrees of warming in the target depth in several minutes.',
            },
            {
              do: 'Hold the head still, in the demonstration',
              ask: 'With the head held in one spot, what happens?',
              replies: ['A hot spot forms and can burn', 'Nothing changes', 'The tissue heals faster'],
              right: 0,
              why: 'Sound energy piles up in one place, producing a hot spot. Keep the head moving the entire time, and ask the athlete to say at once if it burns.',
            },
          ],
          record: 'In your own words: why must the ultrasound head always move?',
          after: 'A modality is a tool in a toolbox. Use the right one, for the right phase, with an honest sense of what it can do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: an athlete asks if the stim unit will heal her injury. What do you tell her?',
          look: ['pain', 'symptom', 'rehab', 'strength'],
          model: 'Stim can ease pain, or help a weak muscle fire, which opens a window to do the real work. It does not heal the injury. Exercise and rehab do that, so we use the machine to help the rehab happen.',
        },
      },
      { pause: PAUSE },
      { say: 'So: TENS eases pain, NMES wakes muscle, ultrasound warms with a moving head. Screen first, and stay honest about what each can do.' },
    ],
    recap: [
      'TENS gives a comfortable buzz for pain. NMES contracts a muscle and is used to help a weak one fire.',
      'The dials: amplitude, frequency, pulse duration, duty cycle, and where the electrodes go.',
      'Do not use stim with a pacemaker, across the chest or neck, over the eyes, a pregnant belly, broken skin or a clot.',
      'Ultrasound uses gel and a moving head; 1 MHz goes deeper than 3 MHz; the evidence for benefit is limited.',
    ],
    words: [
      { term: 'TENS', means: 'transcutaneous electrical nerve stimulation: a buzz at a comfortable level, used to ease pain' },
      { term: 'NMES', means: 'neuromuscular electrical stimulation: a current strong enough to contract a muscle' },
      { term: 'duty cycle', means: 'how long the current is on compared with off in each cycle' },
      { term: 'contraindication', means: 'a reason a treatment must not be used' },
      { term: 'therapeutic ultrasound', means: 'sound waves from a handheld head, used to warm tissue or deliver mild energy' },
    ],
    homework: {
      deed: 'Write a one-page safety screen for stim and ultrasound',
      how: 'On one page, list the questions you would ask any athlete before using electrical stimulation or ultrasound. Include implanted devices, pregnancy, clots, tumors, feeling in the skin and skin damage. Put a line at the bottom saying when you would refer instead of treat.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'at301-3',
    title: 'Rehabilitation: range, strength, control',
    minutes: 14,
    goals: [
      'Order a rehab program: range of motion, strength, control, sport',
      'Use pain and swelling to decide when to progress',
      'Estimate a one-rep max and set a working load',
    ],
    steps: [
      {
        say: 'Modalities ease symptoms. Rehab fixes the cause. Rehab is where most of the healing work is done, and it follows a pattern.',
        board: {
          title: 'AT 301 · Lesson 3: The rehab ladder',
          lines: [
            '1. Range: get the joint moving',
            '2. Strength: rebuild the muscles',
            '3. Control: balance and timing',
            '4. Function: sport-like movement',
          ],
        },
      },
      { say: 'A rehab plan is a conversation with the tissue. You ask it for a little more, and it answers with pain, swelling or nothing at all.' },
      { say: 'The rule underneath: load tissue enough to make it adapt, but not enough to hurt it. Too little weakens it. Too much sets you back.' },
      {
        say: 'Range of motion first. Start gently, with help, and work toward moving it alone.',
        board: {
          title: 'Range of motion',
          lines: [
            'Passive: the therapist moves the joint, athlete relaxed',
            'Active-assisted: athlete moves it with help',
            'Active: athlete moves it alone, full range',
            'Ankle example: draw the alphabet with the big toe',
            'Stay in the pain-free range at first',
          ],
        },
      },
      {
        say: 'How do you know if you are overdoing it? Use a simple guide. Pain is information, and swelling is the verdict.',
        board: {
          title: 'The pain and swelling guide',
          lines: [
            'During: pain up to about 3 out of 10 is acceptable',
            'After: pain settles back within 24 hours',
            'Next morning: no more swelling or stiffness than before',
            'All met: progress. One missed: hold. Worse: back off.',
          ],
        },
      },
      { say: 'Strength comes next, in a sensible order. Start with isometrics, pushing without moving. Then moving through the range, with light weights or bands.' },
      {
        say: 'Muscles lengthen under load as well as shorten. The lowering part, the eccentric part, matters a lot for tendons, so build it in.',
        board: {
          title: 'Building strength',
          lines: [
            'Isometric: hold against resistance, no movement',
            'Concentric (shortening) and eccentric (lowering)',
            'Closed chain: foot or hand fixed, like a squat',
            'Progressive overload: add load slowly',
            '2-for-2: when you do 2 extra reps for 2 sessions, add weight',
          ],
        },
      },
      {
        check: {
          ask: 'During calf raises, an athlete’s pain is 2 out of 10, it settles in an hour, and there is no extra swelling the next morning. What do you do?',
          replies: ['Stop rehab for a week', 'Progress the exercise a little', 'Double the load'],
          right: 1,
          why: 'All three signals are good. Progress in small steps, one change at a time. Doubling the load would be a jump the tissue may not be ready for.',
        },
      },
      {
        solve: {
          title: 'Estimate a one-rep max',
          prompt: 'In rehab, a quad exercise at 50 lb gives 6 clean reps. Estimate the one-rep max with the Epley formula: weight × (1 + reps ÷ 30).',
          answer: 60,
          unit: 'lb',
          tolerance: 0.5,
          hints: [
            'Reps ÷ 30 first: 6 ÷ 30 = 0.2.',
            '1 + 0.2 = 1.2. Multiply by 50 lb.',
          ],
          solution: '6 ÷ 30 = 0.2. 1 + 0.2 = 1.2. 50 lb × 1.2 = 60 lb. This is an estimate and it is more reliable for sets of ten reps or fewer.',
          after: 'In rehab we rarely test a true max. An estimate from a safe set is much kinder to healing tissue.',
        },
      },
      { say: 'Do not rush the heavy work. Tissue is weakest in the proliferation phase, so go light early and heavier only as it proves it can take it.' },
      { say: 'Early on, load is light: 40 to 60 percent of that estimate, so 24 to 36 lb here, for many reps. Heavier comes later, if the tissue tolerates it.' },
      {
        say: 'Then control. A strong muscle that fires late still lets the joint roll. Balance and timing training teaches the whole limb to react.',
        board: {
          title: 'Control (neuromuscular)',
          lines: [
            'Stand on two legs, then one, eyes open',
            'Then eyes closed, or on a foam pad',
            'Then add reaching, throwing, small pushes',
            'Train the hip and trunk as well as the ankle',
            'Controlled landings before big jumps',
          ],
        },
      },
      {
        lab: {
          title: 'Plan Bea’s ankle rehab',
          at: 1,
          intro: 'Come to the treatment tables. Bea’s grade 2 ankle sprain is now a week old. The swelling is down. Let us plan her next steps.',
          steps: [
            {
              do: 'Check where she is',
              see: 'Pain is 3 out of 10 when walking, settling within hours. Swelling is slightly less each morning. She walks without a limp but cannot yet hop.',
            },
            {
              do: 'Choose the first priority',
              ask: 'What comes first for Bea’s ankle this week?',
              replies: ['Full-speed cutting drills', 'Full range of motion, then light strength work', 'Complete rest for three weeks'],
              right: 1,
              why: 'Range comes first, then light strength. Cutting is the last rung of the ladder. Complete rest weakens the tissue and slows the healing.',
            },
            {
              do: 'Add strength',
              see: 'Bea does band exercises in four directions and double-leg calf raises, light weight, 2 sets of 15. Pain stays at 2 out of 10 and settles within an hour.',
            },
            {
              do: 'Add control',
              ask: 'She can balance on one leg for 30 seconds. What is the best next step?',
              replies: ['Stop balance work, since she passed', 'Make it harder: eyes closed, or on a foam pad', 'Go straight to a cutting drill'],
              right: 1,
              why: 'Progress a balance task by making it harder, one step at a time. Cutting is a sport skill that must wait until she has shown control in simpler tasks.',
            },
            {
              do: 'Re-check the next morning',
              see: 'Swelling is the same as before the session, and Bea reports only mild stiffness. All signals are green, so tomorrow you will add a little more.',
            },
          ],
          record: 'In your own words: what are the signals that tell you to progress, hold or back off?',
          after: 'A good plan is a ladder with checks at each rung. You climb as the athlete shows you she is ready.',
        },
      },
      {
        code: {
          title: 'Write a three-step rehab plan',
          kind: 'write',
          prompt: 'An athlete has a grade 1 ankle sprain, three days old. Write a short rehab plan in three lines that begin Range:, Strength: and Control:, including how pain tells you when to progress.',
          starter: 'Range:\nStrength:\nControl:',
          tests: [
            { name: 'Has a Range: line', uses: '^\\s*Range:.{12,}', flags: 'im' },
            { name: 'Has a Strength: line', uses: '^\\s*Strength:.{12,}', flags: 'im' },
            { name: 'Has a Control: line', uses: '^\\s*Control:.{12,}', flags: 'im' },
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Mentions pain or swelling as the guide', uses: 'pain|swell', flags: 'i' },
            { name: 'Names a balance task', uses: 'balance|single[- ]leg|one leg|foam', flags: 'i' },
          ],
          hints: [
            'Range: pain-free ankle circles or the alphabet. Strength: bands in four directions, then calf raises.',
            'Control: balance on one leg, then harder. Say you progress only if pain stays low and swelling does not increase.',
          ],
          solution: 'Range: Draw the alphabet with the big toe and move the ankle through its pain-free range several times a day.\nStrength: Start with band work in four directions, then double-leg calf raises, adding load only when pain stays low.\nControl: Balance on one leg, then close the eyes or use a foam pad. Progress only if pain settles within a day and swelling does not increase.',
          review: 'Three clear steps in order, each specific, with pain and swelling named as the guide to progression.',
          after: 'That plan is something a real athlete could follow tomorrow. Real plans are just longer.',
        },
      },
      {
        check: {
          ask: 'An athlete is strong on both sides but his injured ankle wobbles on one-leg balance. What should the plan add?',
          replies: ['More heavy lifting only', 'Balance and control work, made harder one step at a time', 'Rest until the wobble stops'],
          right: 1,
          why: 'Strength alone does not give control. A wobble on one leg says the limb needs balance and timing training, and rest would not teach it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does rehab run from range to strength to control to sport, and not straight to sport?',
          look: ['tissue', 'weak', 'ready', 'order'],
          model: 'Healing tissue is weak at first, so each step prepares it for the next. Range comes first, then strength, then control, then sport-like movement. Skipping a rung risks re-injury.',
        },
      },
      {
        say: 'Last rung: function. Walk, then jog, then run in straight lines. Then cutting, then jumping. Each step should feel easy before you take the next.',
      },
      { pause: PAUSE },
      { say: 'Range, strength, control, function. Watch pain and swelling, and let the tissue set the pace.' },
    ],
    recap: [
      'Rehab runs from range of motion to strength to control to sport-like function.',
      'Pain up to about 3/10 that settles in a day, and no extra swelling next morning, means progress; any miss means hold or back off.',
      'Strength is built from isometric, to moving, to progressive overload. Estimate a max with Epley instead of testing it.',
      'Control training is balance and timing, made harder one step at a time, before cutting and jumping.',
    ],
    words: [
      { term: 'range of motion', means: 'how far a joint can move' },
      { term: 'isometric', means: 'a muscle contraction with no movement of the joint' },
      { term: 'eccentric', means: 'a muscle contraction while the muscle lengthens, as in lowering a weight' },
      { term: 'progressive overload', means: 'adding load a little at a time so tissue adapts' },
      { term: 'proprioception', means: 'the body’s sense of where a joint is and how it moves' },
      { term: 'neuromuscular control', means: 'how well the nerves and muscles coordinate to protect a joint' },
    ],
    homework: {
      deed: 'Try a 10-minute balance progression on yourself',
      how: 'Stand on one leg for 30 seconds, eyes open. Then eyes closed, and then standing on a folded towel or pillow. Do both legs. Write down the times, and which leg is weaker. A real rehab plan would push the harder one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'at301-4',
    title: 'Return to play: criteria, not calendars',
    minutes: 13,
    goals: [
      'Explain why a date on a calendar is a poor basis for return to play',
      'List the criteria an athlete should meet before returning',
      'Calculate a limb symmetry index for strength and hop tests',
    ],
    steps: [
      {
        say: 'Every athlete asks the same question: when can I play? The honest answer is a set of tests, not a date.',
        board: {
          title: 'AT 301 · Lesson 4: Return to play',
          lines: [
            'Why dates mislead',
            'The criteria to meet',
            'Limb symmetry: strength and hop tests',
            'A graded return, and who decides',
          ],
        },
      },
      { say: 'Athletes sometimes hide pain to get back sooner. You will often be the person who sees through that, kindly, with numbers.' },
      { say: 'A calendar is a guess. A grade 1 sprain may be a week or two. Two athletes with the same injury can heal very differently.' },
      { say: 'Return too early and you risk re-injury and a longer layoff. Return too late and the athlete loses fitness and season. Criteria find the line.' },
      {
        say: 'Think of the criteria in five groups. The athlete should pass all of them, not just the one they are best at.',
        board: {
          title: 'Return-to-play criteria',
          lines: [
            'Tissue: no pain, no swelling, full range of motion',
            'Strength: at least about 90% of the other side',
            'Function: hop and movement tests, about 90% as well',
            'Sport skills: full-speed drills with no symptoms',
            'Mind: the athlete trusts the limb. Then a physician clears.',
          ],
        },
      },
      {
        say: 'To compare sides, use the limb symmetry index, the LSI. It asks: how close is the injured side to the other one?',
        board: {
          title: 'Limb symmetry index (LSI)',
          lines: [
            'LSI = injured side ÷ uninjured side × 100',
            'Hop for distance: more is better',
            'Strength: more is better',
            'Timed hop: less is better, so flip it',
            'Timed: LSI = uninjured time ÷ injured time × 100',
          ],
        },
      },
      {
        solve: {
          title: 'LSI for a hop',
          prompt: 'In a single-leg hop for distance, an athlete hops 148 cm on her injured leg and 172 cm on the other. What is the LSI as a percent? Round to a whole number.',
          answer: 86,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Injured side over uninjured side: 148 ÷ 172.',
            '148 ÷ 172 = 0.860. Multiply by 100.',
          ],
          solution: '148 ÷ 172 = 0.860. × 100 = 86%. That is under the 90% line, so she has not yet met this criterion.',
          after: 'Eighty-six is close, and close is not enough. The test says keep training.',
        },
      },
      {
        solve: {
          title: 'LSI for a timed hop',
          prompt: 'In a 6-meter timed hop, the injured leg takes 2.4 seconds and the other takes 2.2 seconds. Less time is better. What is the LSI as a percent, rounded to a whole number?',
          answer: 92,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Less time is better, so put the uninjured time on top: 2.2 ÷ 2.4.',
            '2.2 ÷ 2.4 = 0.917. Multiply by 100.',
          ],
          solution: 'For a timed test the formula flips: uninjured ÷ injured. 2.2 ÷ 2.4 = 0.917, so the LSI is 92%. That passes the 90% line.',
          after: 'Flip it for time. If you divide it the other way you get 109%, and nobody should believe that.',
        },
      },
      {
        check: {
          ask: 'An athlete’s quad strength is 91% of the other side, but her hop LSI is 82%. Is she ready for full return?',
          replies: [
            'Yes, strength is the main thing',
            'No, since she must meet the hop criterion too',
            'Yes, the average is 86.5%',
          ],
          right: 1,
          why: 'Criteria are not averaged. Each must be met, because a weakness in one area can hide behind strength in another. Keep training the hop.',
        },
      },
      {
        say: 'Take the knee after ACL surgery. In studies, athletes who returned before about nine months, or without passing the tests, reinjured more often.',
      },
      { say: 'So even a very fit athlete waits. The graft is still remodeling long after the knee feels fine. The calendar sets a floor. The tests set the gate.' },
      {
        lab: {
          title: 'Run the hop tests',
          at: 0,
          intro: 'Come to the demonstration table. A taped line on the floor marks the single-hop test. Let us run Bea through it.',
          steps: [
            {
              do: 'Single hop for distance',
              see: 'Bea hops as far as she can and lands on one foot, and holds it. Injured leg: 148 cm. Uninjured: 172 cm. You write both down, and watch her knee on landing.',
            },
            {
              do: 'Judge the numbers',
              ask: 'The LSI is 86%. What does that mean?',
              replies: ['She has met the 90% criterion', 'She has not met the 90% criterion yet', 'Her uninjured leg is weak'],
              right: 1,
              why: '86% is under the usual line of about 90%. The injured leg needs more work, and the number gives her and the coach a goal and not just a no.',
            },
            {
              do: 'Watch her landing',
              see: 'On the injured side the knee drifts slightly inward on landing, and she lands stiffly. The number alone would have missed that, and that is why you watch.',
            },
            {
              do: 'Decide what to do',
              ask: 'The distance is under 90% and her landing is poor. What is the plan?',
              replies: ['Clear her for tomorrow’s game', 'Keep rehab going, focus on landing control, and test again', 'Tell her to hop more on game day'],
              right: 1,
              why: 'She has not passed, and the landing shows why. Rehab goes on, aimed at that weakness, then you test again. The date does not matter.',
            },
          ],
          record: 'In your own words: why watch the quality of the landing as well as the number?',
          after: 'A number is a snapshot. How an athlete moves tells you what the number cannot.',
        },
      },
      {
        check: {
          ask: 'A coach says, "It has been three weeks, so he is fine." He has not done any strength or hop testing. What is the best reply?',
          replies: ['Agree, three weeks is standard', 'Say it depends on tests, not weeks, and test him first', 'Say he needs six weeks, no matter what'],
          right: 1,
          why: 'A fixed number of weeks is a guess in either direction. Test pain, strength and function, then decide with the physician.',
        },
      },
      {
        say: 'The return itself should be gradual. Limited practice, then full practice, then games with limited minutes. Check pain and swelling each step.',
      },
      { say: 'Pressure will come: from the athlete, the coach, parents, a big game. You are the one person in the room whose job is the athlete’s long-term health.' },
      {
        say: 'And who decides? The physician clears the athlete medically, and you give them the data. Document your tests. If a coach pushes, show the numbers.',
        board: {
          title: 'A graded return',
          lines: [
            'Pass the criteria: tissue, strength, function, skills, mind',
            'Physician clears the athlete medically',
            'Step 1: limited practice. Step 2: full practice.',
            'Step 3: games with limited minutes, then full play',
            'Check pain and swelling after each step. Record it all.',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: a coach asks, "Can he play Friday?" He is nine days into a sprain. How do you answer?',
          look: ['criteria', 'tests', 'physician', 'not a date'],
          model: 'It depends on whether he passes the tests, not on how many days have gone by. I will check pain, swelling, strength and a hop test, and the physician clears him. Then I will tell you what he can do.',
        },
      },
      { pause: PAUSE },
      { say: 'That is this class. You can treat and rehab, and you know to ask: has he passed, and not just: how long has it been?' },
    ],
    recap: [
      'A calendar is a guess. Return to play should depend on passing criteria, not on a date.',
      'The criteria cover tissue, strength, function, sport skills and the athlete’s confidence, then medical clearance.',
      'LSI = injured ÷ uninjured × 100, about 90% or more to pass; for timed tests, flip it.',
      'Return in steps: limited practice, full practice, then games, checking pain and swelling at each step.',
    ],
    words: [
      { term: 'return to play', means: 'the decision and process of returning an injured athlete to practice and games' },
      { term: 'limb symmetry index', means: 'the injured side as a percent of the uninjured side (LSI)' },
      { term: 'hop test', means: 'a set of single-leg hops measuring distance or time to compare the legs' },
      { term: 'graded return', means: 'going back in steps: limited practice, full practice, games' },
      { term: 'clearance', means: 'a physician’s decision that an athlete is medically able to return' },
    ],
    homework: {
      deed: 'Do a single-leg hop test on a friend and work out the LSI',
      how: 'Tape a line on a floor. Have a healthy friend hop for distance on each leg, three tries each, and write down the best of each. Compute LSI: weaker side ÷ stronger side × 100. A small difference is normal, even in healthy people.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Nine days after an ankle sprain, swelling is gone and the tissue is rebuilding but still weak. Which healing phase is this?',
    replies: ['Proliferation', 'Inflammation', 'Remodeling', 'Hemostasis only'],
    right: 0,
    why: 'About day 3 to week 3 is the proliferative phase: new tissue is laid down, and it is still weak. Gentle, controlled loading is right.',
  },
  {
    ask: 'Which is the best way to apply ice to a sore ankle?',
    replies: [
      'Bare ice on the skin for an hour',
      'Ice over a damp towel for 10 to 20 minutes, checking the skin',
      'Ice overnight while asleep',
      'Ice for 5 seconds on the sorest spot',
    ],
    right: 1,
    why: 'A damp towel protects the skin, and 10 to 20 minutes is the window. Longer or bare skin risks injury.',
  },
  {
    ask: 'Which situation is a poor time for a heat pack?',
    replies: [
      'A stiff shoulder from last month',
      'Tight muscles before gentle stretching',
      'A calf strain from yesterday that is still swollen',
      'A stiff neck from old tension',
    ],
    right: 2,
    why: 'Heat adds blood flow to tissue that is already swollen. Save it for stiffness once the acute phase has passed.',
  },
  {
    ask: 'A coach says an injured player is ready because three weeks have passed. What should return to play be based on?',
    replies: [
      'A fixed number of weeks for that injury',
      'Passing tests of pain, swelling, strength and function, then physician clearance',
      'How much the athlete wants to play',
      'How hard the athlete practiced before the injury',
    ],
    right: 1,
    why: 'A calendar is a guess, and healing varies. Criteria show what the tissue can take, and the physician clears the athlete medically.',
  },
  {
    ask: 'An athlete wants pain relief with a comfortable buzz and no muscle contraction. Which is the best choice?',
    replies: [
      'NMES at the highest intensity',
      'Ultrasound held still on one spot',
      'High-frequency TENS at a comfortable level',
      'Heat for two hours',
    ],
    right: 2,
    why: 'Conventional TENS is high-frequency, sensory-level stimulation that eases pain without contraction. NMES is for contracting a muscle.',
  },
  {
    ask: 'Which person should not be treated with electrical stimulation?',
    replies: [
      'An athlete with a pacemaker',
      'An athlete with a sore shoulder and healthy skin',
      'An athlete with a stiff hamstring',
      'An athlete with a bruised thigh from a week ago',
    ],
    right: 0,
    why: 'Current may interfere with an implanted device, and a pacemaker is a firm contraindication. Refer to a physician.',
  },
  {
    ask: 'During therapeutic ultrasound, why must the sound head keep moving?',
    replies: [
      'To look more professional',
      'To save gel',
      'To make the machine quieter',
      'To avoid a hot spot that can burn tissue',
    ],
    right: 3,
    why: 'Energy concentrates where the head is held. Keeping it moving spreads the heat and prevents a burn.',
  },
  {
    ask: 'An athlete’s rehab exercise causes 2/10 pain that settles in an hour, with no extra swelling the next day. What is the right decision?',
    replies: [
      'Progress the exercise in a small step',
      'Stop for a week',
      'Double the load',
      'Skip to sport drills',
    ],
    right: 0,
    why: 'Pain that stays low and settles, and no added swelling, are green signals. Progress a little, one change at a time.',
  },
  {
    ask: 'A rehab exercise at 40 lb gives 9 clean reps. Using Epley (weight × (1 + reps ÷ 30)), what is the estimated one-rep max?',
    replies: ['44 lb', '52 lb', '36 lb', '60 lb'],
    right: 1,
    why: '9 ÷ 30 = 0.3, so 40 × 1.3 = 52 lb. It is an estimate, which is why it is used instead of a true max in rehab.',
  },
  {
    ask: 'In a single-leg hop for distance, the injured leg hops 132 cm and the other hops 150 cm. What is the LSI, and does it meet a 90% criterion?',
    replies: [
      '114%, which passes',
      '90%, which passes',
      '78%, which does not pass',
      '88%, which does not pass',
    ],
    right: 3,
    why: '132 ÷ 150 = 0.88, so the LSI is 88%. That is under the 90% line, so this criterion is not yet met. Divide injured by uninjured, not the reverse.',
  },
];
