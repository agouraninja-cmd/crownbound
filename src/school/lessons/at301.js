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
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'at301-5',
    title: 'Choosing cold or heat on harder cases',
    minutes: 13,
    goals: [
      'Pick a cold or heat tool by phase, goal, area and safety, in that order',
      'Set up ice massage, a cold whirlpool and a moist heat pack correctly',
      'Catch the common mistakes people make with cold and heat',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the phases and the tools. Now we use them on harder cases, the kind that do not fit the textbook picture.',
        board: {
          title: 'AT 301 · Lesson 5: Cold or heat, case by case',
          lines: [
            'Four questions before any modality',
            'Ice massage, cold whirlpool, moist heat',
            'A worked case, then one for you',
            'The mistakes that burn and freeze skin',
          ],
        },
      },
      {
        say: 'Before you reach for any tool, ask four questions, in this order. The order stops you picking the tool you like best.',
        board: {
          title: 'Four questions, in order',
          lines: [
            '1. Phase: new and swollen, or old and stiff?',
            '2. Goal: less pain, less spasm, or more motion?',
            '3. Area: small spot, a whole joint, a whole limb?',
            '4. Safety: anything that rules this tool out?',
            'Then pick, set a time, and plan the movement after',
          ],
        },
      },
      { say: 'The area matters more than people think. An ice bag suits a joint. A small tendon suits ice massage. A whole lower leg suits a cold tub.' },
      {
        say: 'Here are the three tools we add today. Each has its own time and its own trap.',
        board: {
          title: 'Three more tools',
          lines: [
            'Ice massage: ice in a paper cup, small circles, 5–10 min',
            'Cold whirlpool: about 50–59 °F (10–15 °C), 10–15 min',
            'Moist heat pack: 6–8 towel layers, 15–20 min',
            'Whirlpool: plug on a GFCI outlet; never left alone',
            'Every tool: check skin before, during and after',
          ],
        },
      },
      { say: 'A worked case. A distance runner has a sore Achilles tendon after long runs, months old, no swelling, stiff each morning.' },
      { say: 'Phase: old, not new. Goal: ease pain after runs. Area: one small tendon. Safety: normal skin. So ice massage after runs, and real loading in rehab.' },
      {
        check: {
          ask: 'A soccer player has a whole-lower-leg ache after a hard game, no injury, normal skin. Which tool fits the area best?',
          replies: ['Ice massage on one spot', 'A cold whirlpool for 10–15 minutes', 'A moist heat pack on the knee'],
          right: 1,
          why: 'The ache covers the whole lower leg, so immersion reaches all of it at once. Ice massage suits one small spot, and heat is not the goal after a hard game.',
        },
      },
      {
        solve: {
          title: 'Read a cold tub in Celsius',
          prompt: 'Your clinic’s whirlpool shows Fahrenheit, but the protocol says 10–15 °C. The water reads 55 °F. Convert to Celsius with °C = (°F − 32) × 5 ÷ 9, and round to one decimal place.',
          answer: 12.8,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            'Subtract first: 55 − 32 = 23.',
            '23 × 5 = 115, then 115 ÷ 9.',
          ],
          solution: '55 − 32 = 23. 23 × 5 ÷ 9 = 12.8 °C. That is inside the 10–15 °C range, so the tub is ready.',
          after: 'Always read the thermometer. A tub left on the cold tap can drift too cold or too warm.',
        },
      },
      { say: 'Now the mistakes. The most common is time. People leave ice on through a whole TV show. Twenty minutes is a ceiling, not a target.' },
      { say: 'Second: ice under a tight wrap. Pressure plus cold can injure a nerve that runs close to the skin, like the one on the outside of the knee.' },
      { say: 'Third: heat on a fresh injury because it feels nice. And fourth: lying on a heat pack. Body weight squeezes out the towel layers, and skin burns.' },
      {
        lab: {
          title: 'Ice massage on Marcus’s shin',
          at: 1,
          intro: 'Come to the treatment tables. Marcus has a sore spot on his inner shin after running. Small area, so we will use ice massage.',
          steps: [
            {
              do: 'Screen him first',
              ask: 'Marcus’s spot is sore to press, but his skin and feeling are normal and he has no cold allergy. Is ice massage fine?',
              replies: ['Yes, the screen is clear for a short ice massage', 'No, ice is never used on shins', 'Only if he lies on it'],
              right: 0,
              why: 'Normal skin, normal feeling and no cold allergy clear him. Bone pain that gets worse, or pain at night, would need a referral, so you keep asking as you go.',
            },
            {
              do: 'Peel the cup and start',
              see: 'You peel the top of a frozen paper cup of water and rub the ice in slow, overlapping circles over the sore area, about the size of your palm. A towel catches the drips.',
            },
            {
              do: 'Watch the time and the feel',
              see: 'At about two minutes he feels burning, then aching. By seven minutes the area is numb and pink. Small areas go numb much faster than a whole joint.',
            },
            {
              do: 'Decide when to stop',
              ask: 'It is numb at seven minutes. What now?',
              replies: ['Stop: ice massage is usually 5–10 minutes, to numbness', 'Keep going for 30 minutes', 'Switch to heat straight away'],
              right: 0,
              why: 'Ice massage reaches numbness quickly. Stop there, check the skin, and record the time. Going on adds risk and no benefit.',
            },
          ],
          record: 'In your own words: why does ice massage take less time than an ice bag on a whole ankle?',
          after: 'Small area, short time, constant motion. That is ice massage done well.',
        },
      },
      {
        say: 'Your turn on paper. Last case: a swimmer with a stiff, sore neck from sleeping badly. No injury, no swelling, normal skin.',
        board: {
          title: 'Your case: the stiff neck',
          lines: [
            'Phase: no injury; stiffness and muscle guarding',
            'Goal: less spasm, more motion',
            'Area: back of the neck and shoulders',
            'Safety: normal skin, no red flags',
            'Choose a tool, a time, and what comes after',
          ],
        },
      },
      {
        check: {
          ask: 'For the swimmer’s stiff neck, what is the best plan?',
          replies: [
            'Ice bag for 45 minutes',
            'Moist heat 15–20 minutes, then gentle neck motion',
            'A cold whirlpool for the whole body',
          ],
          right: 1,
          why: 'Stiffness and spasm with no new injury point to heat, and the heat is there to make the movement after it easier. Heat alone is only half the plan.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions in your own words, and one common mistake to watch for with each tool.',
          example: 'Phase, goal, area, safety. Ice: too long. Whirlpool: no GFCI. Heat: lying on the pack.',
        },
      },
      { say: 'And remember the red flags. Neck pain with numbness down an arm, or after a hit, is not a heat-pack case. It is a referral.' },
      { pause: PAUSE },
      { say: 'Four questions, every time. The tool comes last, and it always comes with a plan to move afterward.' },
    ],
    recap: [
      'Ask four questions in order: phase, goal, area, safety. Then pick the tool and plan the movement after it.',
      'Ice massage suits a small spot (5–10 min); a cold whirlpool a whole limb (about 50–59 °F, 10–15 min).',
      'Moist heat suits stiffness and spasm: 6–8 towel layers, 15–20 min, and never let the athlete lie on the pack.',
      'Common mistakes: ice too long, ice under a tight wrap, heat on a new injury, a whirlpool off a GFCI outlet.',
    ],
    words: [
      { term: 'ice massage', means: 'rubbing ice in small circles over a small area, usually 5 to 10 minutes' },
      { term: 'whirlpool', means: 'a tank of moving water, cold or warm, for immersing a limb' },
      { term: 'GFCI', means: 'ground-fault circuit interrupter: an outlet that cuts power fast if current leaks, required near water' },
      { term: 'muscle guarding', means: 'muscles tightening to protect a sore area, which can cause stiffness and spasm' },
    ],
    homework: {
      deed: 'Make a pocket card: four questions and four cold and heat tools',
      how: '1. On an index card, write the four questions: phase, goal, area, safety.\n2. On the back, write ice bag, ice massage, cold whirlpool and moist heat, each with its time and one mistake to avoid.\n3. Test it on two made-up cases, such as a new wrist sprain and an old stiff low back, and write which tool you would choose and why.\n4. Keep the card; you will use it again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'at301-6',
    title: 'Stim and ultrasound settings that work',
    minutes: 14,
    goals: [
      'Set NMES strongly enough to make a real contraction, and safely',
      'Choose ultrasound frequency, mode and area for a given depth',
      'Spot the parameter mistakes that make a treatment useless or unsafe',
    ],
    steps: [
      {
        say: 'Last unit you met the machines. Today you set them for real cases, and learn the mistakes that turn a treatment into a waste of time.',
        board: {
          title: 'AT 301 · Lesson 6: Settings that work',
          lines: [
            'NMES: strong enough to matter',
            'Ultrasound: frequency, mode, area',
            'Two worked cases, then yours',
            'The mistakes, and how to catch them',
          ],
        },
      },
      { say: 'The biggest NMES mistake is a current too weak to do anything. A faint flicker of the muscle trains almost nothing.' },
      {
        say: 'For strength, the contraction must be strong: as high as the athlete can tolerate, and they work with it. Here is a typical setup.',
        board: {
          title: 'NMES for a weak quadriceps',
          lines: [
            'Pads: over the muscle belly, one near the knee, one higher',
            'About 50 Hz; ramp up 2 s, hold 10 s, ramp down',
            'About 10 s on, 50 s off; 10 to 15 contractions',
            'Intensity: as strong as tolerated; record the number',
            'Athlete tightens the quad with each contraction',
          ],
        },
      },
      { say: 'Write down the intensity he reached. Next time you aim higher, if he can bear it. That number is how you show progress.' },
      {
        check: {
          ask: 'After knee surgery, an athlete’s quad barely flickers on NMES, and he says it is comfortable. What should you do?',
          replies: [
            'Leave it; comfort is the goal',
            'Raise the intensity slowly toward a strong, tolerable contraction',
            'Switch it to high-frequency TENS',
          ],
          right: 1,
          why: 'NMES for strength needs a strong contraction. Comfort is the goal of TENS for pain. Raise it slowly, ask as you go, and record what he reached.',
        },
      },
      {
        say: 'Now ultrasound. Three choices decide where the energy goes: frequency, mode, and how big an area you treat.',
        board: {
          title: 'Ultrasound: three choices',
          lines: [
            '1 MHz: deeper tissue, about 2 to 5 cm down',
            '3 MHz: shallow tissue, about 1 to 2 cm down',
            'Continuous (100%): heats. Pulsed (often 20%): little heat',
            'Treat about two times the sound head’s ERA, no more',
            'Keep the head moving, with plenty of gel',
          ],
        },
      },
      { say: 'ERA means effective radiating area: the part of the sound head that actually sends out sound. It is printed on the head, in square centimeters.' },
      { say: 'Treat a patch much bigger than twice the ERA and the tissue never warms. That is the most common ultrasound mistake in clinics.' },
      {
        say: 'Ultrasound has its own list of places never to treat. Most are about heat and sound reaching tissue that should not get them.',
        board: {
          title: 'Ultrasound: do not use',
          lines: [
            'Over the eyes, the heart or the reproductive organs',
            'Over the belly or low back in pregnancy',
            'Over open growth plates in a young athlete',
            'Continuous heat on a new injury or numb skin',
            'Over a known tumor, infection or blood clot',
          ],
        },
      },
      {
        solve: {
          title: 'How big a treatment area?',
          prompt: 'The sound head’s effective radiating area (ERA) is 5 cm². Using the rule of about two times the ERA, what is the largest area you should treat in one session, in square centimeters?',
          answer: 10,
          unit: 'cm²',
          hints: [
            'Two times the ERA.',
            '2 × 5 cm².',
          ],
          solution: '2 × 5 cm² = 10 cm², about the size of a small matchbox top. A whole thigh is far too big for one session with this head.',
          after: 'If the area is bigger, treat part of it or choose a different tool.',
        },
      },
      {
        solve: {
          title: 'What is the duty cycle?',
          prompt: 'A pulsed ultrasound setting sends sound for 2 ms, then is quiet for 8 ms, over and over. What is the duty cycle, as a percent of the time it is on?',
          answer: 20,
          unit: '%',
          hints: [
            'Duty cycle = time on ÷ (time on + time off) × 100.',
            '2 ÷ (2 + 8) = 2 ÷ 10.',
          ],
          solution: 'Time on is 2 ms of every 10 ms. 2 ÷ 10 = 0.2, so the duty cycle is 20%. That gives little heat, the usual non-thermal setting.',
          after: 'Twenty percent means little heat. One hundred percent is continuous, and that is what heats.',
        },
      },
      {
        lab: {
          title: 'Set up NMES on Bea’s quadriceps',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing an athlete six weeks after knee surgery, with a weak quad. Let us set it up properly.',
          steps: [
            {
              do: 'Screen and clean the skin',
              see: 'You ask about a pacemaker, pregnancy, skin problems and numbness: all clear. You check the skin for cuts and wipe it clean, then dry it.',
            },
            {
              do: 'Place the pads',
              ask: 'Where do the two pads go for this quad?',
              replies: ['Both on the kneecap', 'Over the quad, one above the knee and one higher on the thigh', 'One on each leg'],
              right: 1,
              why: 'Over the muscle belly, spread apart, so the current runs through the quad. Pads too close together or on bone give a weak, uncomfortable result.',
            },
            {
              do: 'Raise the intensity with her',
              see: 'Starting at zero, you raise the dial slowly during each contraction. The quad tightens visibly and the kneecap glides up. Bea says it is strong but bearable. You note 42 mA.',
            },
            {
              do: 'Ask her to join in',
              see: 'With each 10-second contraction Bea pushes the back of her knee down into the table. The contraction looks stronger than the machine alone gave.',
            },
            {
              do: 'Finish and record',
              ask: 'After 12 contractions, what do you write down?',
              replies: ['Only “stim done”', 'Pad site, frequency, on/off times, intensity, number done and her response', 'Nothing; it went well'],
              right: 1,
              why: 'A record you can repeat and compare is the only way to show progress. Next session you aim for the same or a little more.',
            },
          ],
          record: 'In your own words: what made this NMES session worth doing, and how will you know next week if it is helping?',
          after: 'Strong, recorded, and joined by the athlete’s own effort. That is NMES that earns its time.',
        },
      },
      { say: 'Other mistakes: pads that are dry and old, which sting; no skin check after; and stim used while the real exercises get skipped.' },
      { say: 'And be honest again: ultrasound’s evidence for healing is weak. Use it rarely, set it right when you do, and never let it replace loading.' },
      { say: 'Check the skin after, too. Pinkness that fades is normal. A burning or deep ache during ultrasound means stop and check the head is moving.' },
      {
        check: {
          ask: 'You want to warm a tendon that sits about 1 cm under the skin. Which setting fits best?',
          replies: ['1 MHz, pulsed 20%', '3 MHz, continuous', '1 MHz, continuous over the whole leg'],
          right: 1,
          why: '3 MHz is absorbed in shallow tissue, and continuous mode is the one that heats. A whole leg is far too big an area for one sound head.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can an NMES or ultrasound session look busy and still do nothing useful?',
          look: ['intensity', 'area', 'contraction', 'record'],
          model: 'If the NMES current is too weak, the muscle barely works. If the ultrasound area is too big, the tissue never warms. A session must be set to reach its goal, and recorded so you can tell.',
        },
      },
      { pause: PAUSE },
      { say: 'A machine does only what you set it to do. Set it for the goal, check the skin, and write it all down.' },
    ],
    recap: [
      'NMES for strength needs a strong, tolerable contraction with the athlete working along; record the intensity reached.',
      'Ultrasound: 1 MHz for deep tissue, 3 MHz for shallow; continuous heats, pulsed (about 20%) gives little heat.',
      'Treat no more than about twice the ERA, with the head moving and plenty of gel.',
      'Common mistakes: current too weak, an area too large, no records, and machines used instead of exercise.',
    ],
    words: [
      { term: 'effective radiating area', means: 'ERA: the part of an ultrasound head that sends out sound, in square centimeters' },
      { term: 'duty cycle', means: 'the share of time a pulsed current or sound is on, as a percent' },
      { term: 'continuous mode', means: 'ultrasound that is on all the time (100%), which heats tissue' },
      { term: 'pulsed mode', means: 'ultrasound switched on and off, often 20%, giving little heat' },
      { term: 'milliamp (mA)', means: 'a unit of electric current; how stim intensity is often shown' },
    ],
    homework: {
      deed: 'Write a settings card for NMES, TENS and ultrasound',
      how: '1. On one page, make three boxes: TENS for pain, NMES for strength, ultrasound.\n2. In each, write its goal, the usual settings from class, pad or head placement, and three people who must not have it.\n3. Add one mistake per box and how you would catch it.\n4. Do not try any machine on yourself or anyone else without supervised training; this card is for study.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'at301-7',
    title: 'Dosing and progressing rehab',
    minutes: 14,
    goals: [
      'Write an exercise as a full dose: sets, reps, load, tempo, rest and how often',
      'Progress one variable at a time, by a small, planned step',
      'Use effort and the next-morning check to decide each day’s dose',
    ],
    steps: [
      {
        say: 'In lesson three you built the ladder. Today you set each rung precisely, because “do some calf raises” is not a plan.',
        board: {
          title: 'AT 301 · Lesson 7: The dose',
          lines: [
            'An exercise is a dose, like a medicine',
            'Six numbers that make a dose',
            'Progress one change at a time',
            'A worked case, then Bea’s hamstring',
          ],
        },
      },
      {
        say: 'Every exercise in a real program is written with six parts. If one is missing, the athlete guesses, and guesses drift.',
        board: {
          title: 'The six parts of a dose',
          lines: [
            'Sets and reps: 3 × 12',
            'Load: body weight, a band color, or pounds',
            'Tempo: e.g. 3 s up, 3 s down',
            'Rest: e.g. 60 s between sets',
            'Frequency: e.g. once a day, 4 days a week',
          ],
        },
      },
      { say: 'Effort is the sixth part. Ask how hard it felt from 0 to 10, or how many more reps they could have done. Early rehab stays at a moderate effort.' },
      { say: 'A worked case. A basketball player has Achilles tendon pain. Not a tear: a sore, overloaded tendon that hurts when he jumps.' },
      { say: 'Tendons like slow, heavy work. A common choice is heavy slow resistance: calf raises, three seconds up, three down, heavier over the weeks.' },
      {
        say: 'For tendon pain, many programs use a pain-monitoring rule a little looser than our general one. Here it is.',
        board: {
          title: 'Pain monitoring for a sore tendon',
          lines: [
            'During exercise: up to about 5/10 is acceptable',
            'By next morning: back to the usual level',
            'Morning stiffness not worse than before',
            'All met: keep going or progress. Worse: cut the dose.',
            'Sharp, sudden pain: stop and reassess',
          ],
        },
      },
      {
        check: {
          ask: 'His calf raises went well all week. Which is the best single change for next week?',
          replies: [
            'Add weight, more sets, faster tempo and hopping all at once',
            'Add a small amount of weight and keep everything else the same',
            'Stop the calf raises, since he is better',
          ],
          right: 1,
          why: 'Change one thing at a time. If his tendon flares, you know what caused it. Change four things and you learn nothing.',
        },
      },
      {
        solve: {
          title: 'A 10 percent step',
          prompt: 'He does slow calf raises holding 40 lb in total. All the signals are green, so you raise the load by 10%. What is the new load, in pounds?',
          answer: 44,
          unit: 'lb',
          hints: [
            '10% of 40 lb is 4 lb.',
            '40 + 4.',
          ],
          solution: '10% of 40 = 4 lb. 40 + 4 = 44 lb. Small steps like 5–10% keep the tissue adapting without a flare.',
          after: 'Small, steady steps add up. Ten percent a week is a big change by the end of a season.',
        },
      },
      {
        solve: {
          title: 'Total work in a session',
          prompt: 'Volume load is sets × reps × load. Last week he did 3 sets of 12 slow calf raises at 20 lb. What was the volume load for that session, in pounds?',
          answer: 720,
          unit: 'lb',
          hints: [
            'Multiply the three numbers together.',
            '3 × 12 = 36, then 36 × 20.',
          ],
          solution: '3 × 12 = 36 reps. 36 × 20 lb = 720 lb. Tracking this number shows whether the work is really climbing week by week.',
          after: 'One number for a whole session makes progress easy to see on a chart.',
        },
      },
      { say: 'Now Bea. She has a mild hamstring strain, ten days old. Walking is easy, and stretching to the end of range still hurts.' },
      { say: 'Hamstrings tear when they are long and working, like the late swing of a sprint. So rehab must load the muscle at longer lengths, step by step.' },
      {
        say: 'Here is her ladder. Each rung is a dose, and she climbs only when the rung below is easy and settled by morning.',
        board: {
          title: 'A hamstring ladder',
          lines: [
            'Bridges: two legs, then one leg',
            'Lengthening: slow single-leg hinge, then sliders',
            'Heavier: Nordic curls, few reps, slow',
            'Running: jog, then build speed over sessions',
            'Sprinting last, when strength is near the other side',
          ],
        },
      },
      {
        lab: {
          title: 'Progress Bea’s hamstring',
          at: 1,
          intro: 'Come to the treatment tables. Bea’s hamstring strain is ten days old. We will dose her exercises and choose today’s step.',
          steps: [
            {
              do: 'Check her baseline',
              see: 'Pain at rest is 0/10. A double-leg bridge, 3 × 12, is 1/10 and settled by this morning. A single-leg bridge on the hurt side gives 3/10.',
            },
            {
              do: 'Choose today’s progression',
              ask: 'Her double-leg bridges are easy and settled overnight. What is today’s step?',
              replies: ['Single-leg bridges, 3 × 8, slow, staying at 3/10 or below', 'Full-speed sprints', 'No change for two weeks'],
              right: 0,
              why: 'One small step up the ladder, with a dose and a pain ceiling. Sprints are many rungs away, and holding still when all is green wastes time.',
            },
            {
              do: 'Add a lengthening exercise',
              see: 'Standing on one leg, Bea hinges forward slowly with a flat back, letting the hurt hamstring lengthen, then returns. Ten slow reps, 2/10. She says it feels like a stretch.',
            },
            {
              do: 'Write the dose',
              ask: 'Which line is a complete dose?',
              replies: ['“Some bridges and hinges”', '“Single-leg bridge 3 × 8, 3 s down, 60 s rest, daily; pain ≤ 3/10”', '“Bridges until tired”'],
              right: 1,
              why: 'Sets, reps, tempo, rest, frequency and a pain ceiling. Anyone could follow it and get the same session.',
            },
            {
              do: 'Plan the next-morning check',
              see: 'You tell Bea to rate her hamstring tomorrow morning and text the number. If it is back to her usual, you progress again. If worse, you cut the dose.',
            },
          ],
          record: 'Write Bea’s two exercises as full doses, and what tomorrow’s check will decide.',
          after: 'That is the real job: small, exact steps, each one checked the next day.',
        },
      },
      { say: 'Common mistakes: no tempo, so the athlete rushes; doses that never change; and pain ceilings never asked about, only guessed.' },
      { say: 'Another: a program on paper the athlete never does. Keep it short, two to four exercises at home, and ask each visit what was really done.' },
      {
        check: {
          ask: 'The morning after a new exercise, Bea’s hamstring is stiffer and more sore than usual. What do you do?',
          replies: ['Progress again; soreness is good', 'Cut back to the last dose that was fine, then try again later', 'Stop all rehab for a month'],
          right: 1,
          why: 'Worse the next morning means the step was too big. Drop back to what she tolerated, let it settle, and try a smaller step.',
        },
      },
      {
        note: {
          prompt: 'Write one exercise from your own training as a full dose: sets, reps, load, tempo, rest, frequency and effort.',
          example: 'Goblet squat, 3 × 10, 25 lb, 3 s down, 90 s rest, twice a week, effort 6/10.',
        },
      },
      { pause: PAUSE },
      { say: 'A dose, written in full. One change at a time. The next morning decides. That is how rehab moves forward without falling back.' },
    ],
    recap: [
      'Write every exercise as a full dose: sets, reps, load, tempo, rest, frequency and effort.',
      'Change one thing at a time, in small steps such as 5–10% more load.',
      'For a sore tendon, up to about 5/10 during exercise is acceptable if it is back to usual by next morning.',
      'Hamstring rehab loads the muscle at longer lengths, step by step, before sprinting.',
    ],
    words: [
      { term: 'dose', means: 'the full prescription of an exercise: sets, reps, load, tempo, rest and how often' },
      { term: 'tempo', means: 'how fast each part of a rep is done, such as 3 seconds down' },
      { term: 'volume load', means: 'sets × reps × load: the total work of an exercise in a session' },
      { term: 'heavy slow resistance', means: 'slow, heavy strength training often used for sore tendons' },
      { term: 'tendinopathy', means: 'a painful, overloaded tendon, not a tear' },
    ],
    homework: {
      deed: 'Write a full dose for one exercise and track it for a week',
      how: '1. Pick one exercise you already do safely, such as bodyweight squats or calf raises.\n2. Write it as a full dose: sets, reps, load, tempo, rest, frequency, and an effort of no more than 7/10.\n3. Do it three times this week. After each, write the effort, and the next morning how you feel.\n4. At the end, decide the one change you would make next week, and why. Stop if anything hurts sharply.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'at301-8',
    title: 'Measuring progress and checking your plan',
    minutes: 14,
    goals: [
      'Measure motion, strength and function the same way every time',
      'Use a patient-reported score and its smallest meaningful change',
      'Audit a rehab plan for the mistakes that slow recovery',
    ],
    steps: [
      {
        say: 'You cannot say an athlete is better unless you measured before. Today is about measuring well, and about checking your own plan.',
        board: {
          title: 'AT 301 · Lesson 8: Measure and check',
          lines: [
            'Measure, do not guess',
            'Motion, strength, function, and the athlete’s own score',
            'Same tester, same way, both sides',
            'Audit a plan, catch the mistakes',
          ],
        },
      },
      {
        say: 'Here are the tools trainers use every week. None is expensive. What matters is doing each one the same way every time.',
        board: {
          title: 'What to measure, and with what',
          lines: [
            'Motion: a goniometer, in degrees',
            'Ankle: knee-to-wall test, in centimeters',
            'Strength: a handheld dynamometer, or reps to fatigue',
            'Function: single-leg balance, hop tests',
            'The athlete: a questionnaire score',
          ],
        },
      },
      { say: 'A goniometer is a protractor with two arms. Line its center on the joint and its arms on the bones. Normal knee bending is about 135 degrees or more.' },
      { say: 'Measure the uninjured side too. Normal varies a lot between people, so the other side is the best target you have.' },
      { say: 'Strength works the same way. With a handheld dynamometer, he pushes against it in a set position, and you compare the number to the other side.' },
      {
        say: 'Rules that make your numbers trustworthy. Break them and a change may only be your error.',
        board: {
          title: 'Rules for fair measuring',
          lines: [
            'Same position, same landmarks, same instructions',
            'Same tester when you can',
            'Same time of day, before treatment, not after',
            'Measure both sides; take the best of three',
            'Write the number, the side and the date',
          ],
        },
      },
      { say: 'Numbers you take are half the story. The athlete’s view is the other half, and questionnaires capture it.' },
      { say: 'The Lower Extremity Functional Scale, the LEFS, asks twenty everyday questions, like stairs and running. Scores run from 0 to 80. Higher is better.' },
      { say: 'A change of about 9 points is the smallest one that matters to a patient. Smaller changes may just be day-to-day noise.' },
      {
        solve: {
          title: 'Did the LEFS really change?',
          prompt: 'An athlete’s LEFS score was 42 out of 80 at the start of rehab and 58 four weeks later. By how many points did it change? (Then ask yourself: is that more than the 9-point smallest meaningful change?)',
          answer: 16,
          unit: 'points',
          hints: [
            'Subtract the first score from the later one.',
            '58 − 42.',
          ],
          solution: '58 − 42 = 16 points. That is well over the 9-point smallest meaningful change, so the improvement is real, not noise.',
          after: 'Now you can tell the athlete, with a number, that they really are better.',
        },
      },
      {
        check: {
          ask: 'Another athlete’s LEFS went from 50 to 55 in two weeks. What is the fairest reading?',
          replies: ['A big, certain improvement', 'Under the 9-point change that matters, so it may be noise; keep measuring', 'She is worse'],
          right: 1,
          why: 'Five points is less than the smallest meaningful change. It may be real, or just a good day. Keep going and look at the trend over more weeks.',
        },
      },
      {
        lab: {
          title: 'Knee-to-wall test on Marcus',
          at: 0,
          intro: 'Come to the demonstration table. There is a tape measure on the floor by the wall. We will measure Marcus’s ankle motion, both sides.',
          steps: [
            {
              do: 'Set the position',
              see: 'Marcus faces the wall, one foot forward, heel down. He bends the knee toward the wall. You slide the foot back until the knee just touches with the heel flat.',
            },
            {
              do: 'Measure the distance',
              see: 'From big toe to wall: right 11.5 cm, left 8.0 cm. You do three tries each side and keep the best. His left ankle was sprained last season.',
            },
            {
              do: 'Read the result',
              ask: 'What does a 3.5 cm gap between sides tell you?',
              replies: ['Nothing; everyone differs', 'The left ankle bends less, a clear target for his rehab', 'His right ankle is injured'],
              right: 1,
              why: 'The uninjured side is the best guide to his normal. A gap this size is far more than measuring error, so it is worth working on and re-measuring.',
            },
            {
              do: 'Catch a mistake',
              ask: 'On the retest, his heel lifted a little as the knee touched. What do you do?',
              replies: ['Count it; close enough', 'Redo the try with the heel flat', 'Measure from his heel instead'],
              right: 1,
              why: 'A lifted heel gives a false, bigger number. Same position every time, or the change you see may be your error, not his progress.',
            },
          ],
          record: 'Write Marcus’s numbers in the format: date, side, best of three, and one thing that could make the next test unfair.',
          after: 'Fifty cents of tape on a floor, used the same way every time, is a real clinical measure.',
        },
      },
      {
        check: {
          ask: 'You measured knee bending right after ten minutes of heat and stretching, and it improved by 8 degrees. What is the problem?',
          replies: ['None; that is progress', 'Measured after treatment, so the gain may not last; measure before treatment', 'Goniometers cannot measure knees'],
          right: 1,
          why: 'Heat and stretching give a short-lived gain. Measure at the same point in each visit, before treatment, so the numbers compare fairly.',
        },
      },
      {
        say: 'Now check your own plan. Before you hand a plan to anyone, run it through this list. Each line catches a real, common mistake.',
        board: {
          title: 'Audit a rehab plan',
          lines: [
            'Does it fit the healing phase?',
            'Is every exercise a full dose?',
            'Is there one change at a time, with a pain ceiling?',
            'What is measured, and when is it retested?',
            'Are the red flags and the referral line written?',
          ],
        },
      },
      { say: 'Read a plan as a stranger would. If you cannot tell what the athlete does on Tuesday, how hard, and when it gets retested, neither can they.' },
      {
        code: {
          title: 'Fix a flawed rehab plan',
          kind: 'write',
          prompt: 'A classmate wrote this plan for a two-week-old ankle sprain. Rewrite it so it fixes the mistakes: give full doses, a pain rule, a measure and a retest date, and when to refer.',
          starter: 'Do lots of ankle exercises and run when it feels okay. Ice for an hour a day.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Gives a dose in sets and reps (like 3 × 10 or 3 x 10)', uses: '\\d\\s*[x×]\\s*\\d', flags: 'i' },
            { name: 'Gives a pain rule (like 3/10)', uses: '\\d\\s*/\\s*10' },
            { name: 'Names something to measure', uses: 'measure|knee-to-wall|balance|LEFS|goniometer|hop', flags: 'i' },
            { name: 'Sets a retest', uses: 'retest|re-test|re-measure|remeasure|again in|next week', flags: 'i' },
            { name: 'Says when to refer', uses: 'refer|physician|doctor', flags: 'i' },
            { name: 'No hour of ice', lacks: 'hour', flags: 'i' },
          ],
          hints: [
            'Start with a measure today, such as the knee-to-wall test and single-leg balance time.',
            'Then two exercises written as full doses, a pain ceiling like 3/10, ice for 15 minutes if needed, a retest in a week, and a referral line.',
          ],
          solution: 'Measure today: knee-to-wall distance and single-leg balance time, both sides. Exercises: band work in four directions, 3 × 15, slow, daily; calf raises 3 × 12, 3 s down, daily. Balance on one leg, 3 × 30 s, eyes open, then closed when easy. Pain must stay at or below 3/10 and settle by next morning; if worse, drop back. Ice for 15 minutes after, only if sore. Retest both measures in one week before jogging. Refer to a physician if she cannot bear weight, pain is worsening, or there is numbness.',
          review: 'Full doses, a pain rule, a measure with a retest, sensible ice, and a clear referral line.',
          after: 'Same ankle, same athlete, and now a plan that can be followed, measured and trusted.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why measure both sides, the same way, before treatment, every time?',
          look: ['other side', 'same', 'before', 'error'],
          model: 'The other side shows what is normal for this athlete. Measuring the same way and before treatment means a change is real progress and not a change in how or when I measured.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure fairly, listen to the athlete’s score, and audit your plan. That is how you catch your own mistakes before they cost a season.' },
    ],
    recap: [
      'Measure motion, strength, function and the athlete’s own score, on both sides.',
      'Fair numbers: same position, same tester, same time, before treatment, best of three, and written down.',
      'On the LEFS (0–80), a change of about 9 points is the smallest that matters to the patient.',
      'Audit every plan: phase, full doses, one change at a time, a measure and retest, and red flags.',
    ],
    words: [
      { term: 'goniometer', means: 'a protractor with two arms for measuring a joint’s angle' },
      { term: 'knee-to-wall test', means: 'a measure of ankle bending: the farthest the toes can be from a wall with the knee touching it' },
      { term: 'LEFS', means: 'Lower Extremity Functional Scale: a 20-question score from 0 to 80' },
      { term: 'minimal clinically important difference', means: 'MCID: the smallest change in a score that matters to the patient' },
      { term: 'handheld dynamometer', means: 'a small device that measures the force a muscle can push with' },
    ],
    homework: {
      deed: 'Do the knee-to-wall test on both of your ankles and log it',
      how: '1. Put a strip of tape on the floor at a wall, with a ruler or tape measure beside it.\n2. On each side, keep the heel down and bend the knee to touch the wall, sliding the foot back until it just touches. Three tries; keep the best.\n3. Log date, side and distance in a notebook or spreadsheet.\n4. Repeat in a week at the same time of day and compare. Stop if anything hurts.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'at301-9',
    title: 'A day in the athletic training room',
    minutes: 13,
    goals: [
      'Run a busy pre-practice hour: who is seen first, and for how long',
      'Use the treatment log, the policy manual and the physician’s standing orders',
      'Check modality equipment for safety before anyone uses it',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today: a college soccer team, ninety minutes before practice, and a line out the door of the training room.',
        board: {
          title: 'AT 301 · Lesson 9: The training room',
          lines: [
            'The pre-practice rush',
            'The documents that run the room',
            'Equipment safety before the doors open',
            'Treat, log, and send them to practice',
          ],
        },
      },
      { say: 'Most athletic trainers work in schools, colleges, pro teams and clinics. The rush before practice is the same everywhere: many athletes, little time.' },
      {
        say: 'A room runs on a few documents. Know where each one is on your first day, before you need it.',
        board: {
          title: 'The documents that run the room',
          lines: [
            'Policy and procedure manual: how this room does things',
            'Standing orders: the team physician’s signed instructions',
            'Treatment log: who, what, settings, time, response',
            'Emergency action plan: posted, practiced, current',
            'Equipment log: inspections, cleaning, repairs',
          ],
        },
      },
      { say: 'Standing orders matter. In most U.S. states, athletic trainers work under a physician’s direction. The orders say what you may do and when to call.' },
      { say: 'Check your state, too. Each state’s practice act says what athletic trainers may do, and some modalities need a physician’s order there.' },
      {
        say: 'Before the doors open, check the equipment. Electricity, water and heat all live in this room together.',
        board: {
          title: 'The morning safety check',
          lines: [
            'Whirlpools: on a GFCI outlet, test button works, clean',
            'Hot pack unit: water about 160–170 °F (71–77 °C)',
            'Stim and ultrasound: inspection sticker in date',
            'Cords not frayed; pads and gel stocked',
            'Ice machine clean; scoop kept out of the ice',
          ],
        },
      },
      { say: 'Electrical units are inspected and calibrated by a qualified technician, usually once a year. An out-of-date sticker means that unit sits out.' },
      {
        lab: {
          title: 'The morning safety check',
          at: 0,
          intro: 'Come to the demonstration table. The room opens in ten minutes. Walk the safety check with me before anyone is treated.',
          steps: [
            {
              do: 'Test the whirlpool’s GFCI',
              see: 'You press TEST on the outlet by the whirlpool. It clicks off and the power light dies. You press RESET and it comes back. The tub was cleaned last night, the log says.',
            },
            {
              do: 'Read the hot pack unit',
              ask: 'The hot pack unit’s thermometer reads 190 °F. What do you do?',
              replies: ['Use it; hotter works faster', 'Report it, turn it down, and use no packs until it is back near 160–170 °F', 'Add more towels and carry on'],
              right: 1,
              why: 'Water that hot raises the risk of burns even through towels. Fix the setting, log it, and wait until it is back in range.',
            },
            {
              do: 'Check the ultrasound unit',
              see: 'The ultrasound unit’s sticker says it was inspected fourteen months ago. You tag it “Do not use”, set it aside, and write it in the equipment log for service.',
            },
            {
              do: 'Decide on the unit',
              ask: 'A coach says, “Just use it, it worked yesterday.” What is your answer?',
              replies: ['Use it this once', 'It stays out until it is inspected; we use another tool today', 'Let the athlete decide'],
              right: 1,
              why: 'An uninspected unit may put out the wrong dose. Your duty is to the athlete, and the policy manual backs you. Use another tool and get it serviced.',
            },
          ],
          record: 'Write a five-line morning safety checklist you could tape to the training room door.',
          after: 'Ten minutes every morning, and the room is safe all day. That is the unseen half of the job.',
        },
      },
      { say: 'Equipment that fails a check is tagged out of use, written in the equipment log, and reported. Never leave it for the next person to find.' },
      { say: 'Now the doors open. Sort the line by need. An urgent problem is seen first. Then rehab and treatment. Taping and quick checks last.' },
      {
        check: {
          ask: 'Three athletes walk in at once: one for ankle tape, one for her rehab, and one who looks pale and says his chest feels tight. Who first?',
          replies: ['The one who wants tape, since it is quick', 'The pale athlete with chest tightness', 'Whoever arrived first'],
          right: 1,
          why: 'A possible emergency comes first, always. Tape and rehab can wait a few minutes. Follow the emergency action plan if he worsens.',
        },
      },
      {
        solve: {
          title: 'Will the rush fit?',
          prompt: 'Twelve athletes each need a 15-minute treatment before practice. You have three treatment tables, each used by one athlete at a time. How many minutes will it take to see all twelve?',
          answer: 60,
          unit: 'minutes',
          hints: [
            'Total table time is 12 × 15 minutes. Three tables share it.',
            '12 × 15 = 180 minutes, divided by 3 tables.',
          ],
          solution: '12 × 15 = 180 table-minutes. Three tables at once: 180 ÷ 3 = 60 minutes. Practice is in 90, so it fits, with taping squeezed in.',
          after: 'Simple arithmetic tells you whether to open the room early tomorrow.',
        },
      },
      {
        say: 'Every treatment goes in the log, even a ten-minute ice bag. A good log is fast to fill in and the same for everyone.',
        board: {
          title: 'One line of the treatment log',
          lines: [
            'Date, time, athlete, body part',
            'What: modality or exercise, with its settings',
            'How long, and the response',
            'Any problem, and what you did about it',
            'Your initials',
          ],
        },
      },
      { say: 'Many rooms now use an electronic medical record instead of paper. The fields are the same. Fill them in as you go, not at the end of the week.' },
      {
        check: {
          ask: 'At the end of a busy day, which treatment log entry is best?',
          replies: [
            '“Bea, ice.”',
            '“10/14 3:15 PM, Bea R., L ankle, ice 15 min over towel, skin OK, pain 4→2/10, PR”',
            '“Lots of ice today, all fine.”',
          ],
          right: 1,
          why: 'It says who, where, what, how long, the response and who did it. If anything goes wrong later, this line protects the athlete and you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is in a policy manual, standing orders and a treatment log, and why does each matter?',
          example: 'Manual: how this room works. Orders: what the physician lets me do. Log: a record of every treatment, for safety and the law.',
        },
      },
      { pause: PAUSE },
      { say: 'A safe check before the doors open, the most urgent first, and every treatment logged. That is a good day in a training room.' },
    ],
    recap: [
      'A room runs on its policy manual, the physician’s standing orders, the treatment log, the emergency plan and the equipment log.',
      'Check equipment daily: GFCI outlets, hot pack water about 160–170 °F, inspection stickers in date.',
      'See the urgent first, then rehab and treatment, then taping and quick checks.',
      'Log every treatment: who, where, what, settings, time, response and initials, as you go.',
    ],
    words: [
      { term: 'standing orders', means: 'a physician’s signed instructions for what the athletic trainer may do and when to call' },
      { term: 'practice act', means: 'a state law that says what a licensed profession may do' },
      { term: 'treatment log', means: 'the record of every treatment given in the room' },
      { term: 'policy and procedure manual', means: 'the written rules for how a particular training room works' },
      { term: 'electronic medical record', means: 'EMR: a computer system for patient records' },
    ],
    homework: {
      deed: 'Build a treatment log template in a spreadsheet',
      how: '1. In a free spreadsheet (Google Sheets or similar), make columns: date, time, athlete (initials only), body part, treatment, settings, minutes, response, problems, initials.\n2. Fill in five made-up rows from this unit’s cases, as a trainer would.\n3. Add a second tab: a five-line morning safety checklist.\n4. Use made-up names only; real health records are private.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'at301-10',
    title: 'After knee surgery: working from the protocol',
    minutes: 14,
    goals: [
      'Read a surgeon’s post-operative protocol and find its phases and criteria',
      'Run the early goals after ACL surgery: extension, quad control, swelling, walking',
      'Know the warning signs that mean calling the surgeon the same day',
    ],
    steps: [
      {
        say: 'A real case. Jordan, a high-school soccer player, had his ACL rebuilt twelve days ago. He arrives with a crutch, a brace, and the surgeon’s protocol.',
        board: {
          title: 'AT 301 · Lesson 10: After ACL surgery',
          lines: [
            'The protocol: the surgeon’s plan',
            'Early goals: extension, quad, swelling, walking',
            'Warning signs: call the same day',
            'Measure and report to the team',
          ],
        },
      },
      { say: 'After surgery, the surgeon’s protocol is the rulebook. Protocols differ by surgeon and by graft, so never use a generic one in its place.' },
      {
        say: 'Most protocols share a shape: phases, each with goals, cautions and criteria to move on. Criteria again, not just weeks.',
        board: {
          title: 'How a protocol is laid out',
          lines: [
            'Phase: e.g. 0–2 weeks, 2–6 weeks, 6–12 weeks…',
            'Goals: what to achieve in this phase',
            'Precautions: what not to do yet',
            'Exercises: what to do, often with doses',
            'Criteria to progress: tests to pass first',
          ],
        },
      },
      {
        say: 'The early goals are nearly universal. If these slip, the knee may stay stiff or weak for a long time.',
        board: {
          title: 'Early goals after ACL surgery',
          lines: [
            'Full extension: knee straight like the other side',
            'Quad control: straight-leg raise with no lag',
            'Swelling down: compression, elevation, ice for pain',
            'Walking normally, off crutches when the protocol says',
            'Bending improving week by week',
          ],
        },
      },
      { say: 'Extension comes first. A knee that cannot straighten fully means a limp for good. Heel props and quad sets work on it many times a day.' },
      { say: 'The quad shuts down after knee surgery, especially with swelling. NMES alongside exercise helps it switch back on. You set that up in lesson six.' },
      {
        lab: {
          title: 'Jordan’s early checks',
          at: 1,
          intro: 'Come to the treatment tables. Bea is playing Jordan today, two weeks after ACL surgery. We will check his early goals.',
          steps: [
            {
              do: 'Check extension',
              see: 'Lying on her back with the heel on a rolled towel, the knee rests 3 degrees short of straight. The other knee straightens fully, a little past 0.',
            },
            {
              do: 'Straight-leg raise',
              ask: 'When she lifts the straight leg, the knee bends a little and sags. What does that tell you?',
              replies: ['The quad cannot yet hold the knee straight: an extensor lag', 'The hamstring is too strong', 'Nothing; it always sags'],
              right: 0,
              why: 'A lag means the quad is not controlling the knee yet. Quad sets, NMES and straight-leg raises without a lag are early goals in nearly every protocol.',
            },
            {
              do: 'Look at the calf and wound',
              see: 'The incision is clean and dry, with no spreading redness. The calf is soft, and no more swollen than the other side. Jordan has no fever.',
            },
            {
              do: 'Choose today’s focus',
              ask: 'From these checks, what comes first today?',
              replies: ['Jumping drills', 'Extension and quad control: heel props, quad sets with NMES, straight-leg raises', 'Leg presses as heavy as he can'],
              right: 1,
              why: 'Extension is 3 degrees short and the quad lags. Those come first. Heavy or jumping work is many weeks away, and the protocol will say when.',
            },
          ],
          record: 'Write Jordan’s two findings and today’s focus as you would in the treatment log.',
          after: 'Two simple checks told you exactly what to work on. That is reading the knee, not the calendar.',
        },
      },
      {
        say: 'Some signs mean you stop and call the surgeon’s office that same day. Put them where you will see them.',
        board: {
          title: 'Call the surgeon the same day',
          lines: [
            'Calf pain, swelling or warmth: possible blood clot',
            'Fever, spreading redness or drainage: possible infection',
            'Sudden loss of motion, or a new pop with swelling',
            'Numbness or a cold, pale foot',
            'Chest pain or short of breath: call 911',
          ],
        },
      },
      { say: 'A blood clot in the leg can travel to the lungs. That is why calf pain after surgery is never treated as a simple cramp.' },
      {
        check: {
          ask: 'At week two Jordan says his calf is sore, warm and more swollen than yesterday. What do you do?',
          replies: ['Massage the calf', 'Stop rehab and contact the surgeon right away; possible clot', 'Add heat and stretch it'],
          right: 1,
          why: 'These are signs of a possible deep vein clot. Do not massage or heat it. Contact the surgeon at once, and call 911 for chest pain or trouble breathing.',
        },
      },
      {
        solve: {
          title: 'Quad strength index',
          prompt: 'At week ten, a handheld dynamometer gives Jordan’s quad strength as 180 newtons on the surgery side and 250 on the other. What is his quad index, as a percent?',
          answer: 72,
          unit: '%',
          hints: [
            'Surgery side ÷ other side × 100.',
            '180 ÷ 250 = 0.72.',
          ],
          solution: '180 ÷ 250 = 0.72, so 72%. Far from the about 90% needed later for return to play, so strength stays the focus.',
          after: 'Same formula as the limb symmetry index. Measured every few weeks, it shows the climb.',
        },
      },
      { say: 'Week by week, measure the same few things: extension, bending, swelling around the knee, the leg raise and his walking. Log them each visit.' },
      { say: 'You will share the work. Jordan may also see a physical therapist. Agree on who does what, and share your notes, so he gets one plan, not two.' },
      { say: 'And the surgeon wants short updates: the measures, any problems, and progress against the phase criteria. Numbers, not adjectives.' },
      {
        check: {
          ask: 'Jordan found a different protocol online that lets him run at six weeks. His surgeon’s says twelve weeks, after criteria. What do you tell him?',
          replies: ['Follow the online one if it is faster', 'Follow his surgeon’s protocol; ask the surgeon if he has questions', 'Split the difference at nine weeks'],
          right: 1,
          why: 'His surgeon knows his knee, graft and surgery. Protocols differ for good reasons. Questions go to the surgeon, not to the internet.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do full extension and quad control come first after ACL surgery?',
          look: ['straight', 'limp', 'quad', 'control'],
          model: 'If the knee cannot straighten it stays stiff and he limps. If the quad cannot hold the knee straight, nothing else can be built on it. Those two come first, then the rest of the rehab.',
        },
      },
      { pause: PAUSE },
      { say: 'Follow the protocol, measure the early goals, watch for the warning signs, and keep the surgeon informed with numbers.' },
    ],
    recap: [
      'After surgery the surgeon’s protocol is the rulebook: phases, goals, precautions and criteria to progress.',
      'Early ACL goals: full extension, quad control with no lag, swelling down, normal walking.',
      'Calf pain or swelling, fever or spreading redness mean calling the surgeon the same day; chest symptoms mean 911.',
      'Share one plan with the physical therapist and update the surgeon with measures, not adjectives.',
    ],
    words: [
      { term: 'ACL reconstruction', means: 'surgery that replaces a torn anterior cruciate ligament with a graft' },
      { term: 'protocol', means: 'a surgeon’s written rehab plan, in phases with goals and criteria' },
      { term: 'extensor lag', means: 'the knee bending when a straight-leg raise is tried: the quad cannot hold it straight' },
      { term: 'deep vein thrombosis', means: 'DVT: a blood clot in a deep leg vein, a risk after surgery' },
      { term: 'quad index', means: 'quad strength of the surgery side as a percent of the other side' },
    ],
    homework: {
      deed: 'Summarize a real post-op ACL protocol on one page',
      how: '1. Search for a published ACL reconstruction rehab protocol from a hospital or university sports medicine program (many post them as free PDFs).\n2. On one page, list its phases, the main goal of each, two precautions, and the criteria to move to the next phase.\n3. Circle every place it uses criteria instead of weeks.\n4. Write one question you would ask the surgeon about it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'at301-11',
    title: 'Writing it down and passing it on',
    minutes: 14,
    goals: [
      'Write a treatment note that another clinician could repeat exactly',
      'Tell a coach what an athlete can and cannot do, without private details',
      'Hand off an athlete’s care clearly to a physical therapist or physician',
    ],
    steps: [
      {
        say: 'As far as the record goes, a treatment not written down did not happen. Today: notes, privacy, and telling people what they need to know.',
        board: {
          title: 'AT 301 · Lesson 11: Write it, pass it on',
          lines: [
            'The treatment note',
            'Privacy: who may know what',
            'The availability report to the coach',
            'Handing off care',
          ],
        },
      },
      {
        say: 'In AT 202 you learned the SOAP note for an evaluation. A daily treatment note uses the same shape, shorter.',
        board: {
          title: 'A daily treatment note (SOAP)',
          lines: [
            'S: what the athlete reports today (pain 3/10, stiff a.m.)',
            'O: what you measured and did, with every setting',
            'A: how it went, and progress against the goals',
            'P: next visit’s plan, and any change in the dose',
            'Signed, dated, timed',
          ],
        },
      },
      { say: 'Write settings so another trainer could repeat them tomorrow: NMES, 50 Hz, 10 s on and 50 s off, 12 reps, 42 mA. Not just “stim to quad”.' },
      { say: 'Never change a note after the fact to hide a mistake. To correct one, add a dated correction. Altering records is unethical and can be illegal.' },
      {
        say: 'Health information is private. Who may see it depends on where you work, and on the athlete’s written consent.',
        board: {
          title: 'Privacy, in the U.S.',
          lines: [
            'Clinics and hospitals: HIPAA protects health records',
            'Many schools: FERPA covers student records',
            'Athletes usually sign a release about what coaches hear',
            'Share the minimum needed, with those who need it',
            'Check your employer’s policy and your state',
          ],
        },
      },
      { say: 'Write the note the same day, while you remember. A note written a week later is a guess, and it looks like one if anyone ever asks.' },
      { say: 'The coach needs to know what the athlete can do. The coach does not need the diagnosis details, the medications, or anything else private.' },
      {
        check: {
          ask: 'A coach asks for Jordan’s full medical file to “understand the knee”. What is right?',
          replies: [
            'Send the whole file',
            'Give his availability and limits, and only what his signed release allows',
            'Refuse to tell the coach anything at all',
          ],
          right: 1,
          why: 'Coaches need to plan practice, so they get availability and limits, within the release the athlete signed. The full record stays private.',
        },
      },
      {
        say: 'An availability report answers four questions in plain words. Coaches read dozens; make yours quick.',
        board: {
          title: 'The availability report',
          lines: [
            'Status: full, limited, or out',
            'Can do: e.g. running in straight lines, shooting',
            'Cannot do yet: e.g. cutting, contact, jumping',
            'Next check: the date and what will be tested',
            'No private details; no promises of a return date',
          ],
        },
      },
      {
        code: {
          title: 'An availability email to the coach',
          kind: 'write',
          prompt: 'Write a short email to Coach Diaz about Bea, eight days into a hamstring strain rehab. Give her status, what she can and cannot do today, and when she will be retested. Keep private details out.',
          starter: 'Coach, Bea hurt her hamstring. She has a grade 1 strain and is on ibuprofen. She should be back next week.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Opens with a greeting to the coach', uses: '^(hi|hello|dear|good (morning|afternoon)),?\\s+coach', flags: 'i' },
            { name: 'Gives a status: full, limited or out', uses: '\\b(limited|full|out)\\b', flags: 'i' },
            { name: 'Says what she can do', uses: 'can (do|run|jog|take part|join|practice|work)', flags: 'i' },
            { name: 'Says what she cannot do yet', uses: "can(not|'t| not)|not yet|no (sprinting|cutting|kicking)", flags: 'i' },
            { name: 'Names a retest', uses: 'retest|re-test|test(ed)? (her )?again|next check', flags: 'i' },
            { name: 'Leaves out medication', lacks: 'ibuprofen|medication|medicine|pills?', flags: 'i' },
            { name: 'Promises no date', lacks: 'back next week|will be back', flags: 'i' },
          ],
          hints: [
            'Start “Hi Coach Diaz,”. Status: limited. Then one line of what she can do and one of what she cannot do yet.',
            'Close with the retest day and what will be tested, then your name. No medication, no promised return date.',
          ],
          solution: 'Hi Coach Diaz,\n\nBea is limited today. She can jog in straight lines, take part in passing and shooting drills, and do her rehab exercises. She cannot sprint, kick for distance or do cutting drills yet.\n\nI will retest her hamstring strength and a running progression on Thursday after school and update you then. Please send her to me if she feels any tightness in practice.\n\nThanks,\nPriya, athletic trainer',
          review: 'Clear status, can and cannot, a retest date, no private details and no promised return date.',
          after: 'The coach can plan practice from that in thirty seconds. That is the point.',
        },
      },
      { say: 'Notice what changed from the starter: no diagnosis grade, no medicine, and no promise. Status, limits and a test date instead.' },
      { say: 'Send it the same day, before practice is planned. If her status changes, send a new one at once; an old report is a wrong report.' },
      { say: 'Handoffs are the riskiest moment in care. Things fall between people. In AT 202 you used SBAR for that; use it for handoffs too.' },
      {
        lab: {
          title: 'Hand off Jordan to Marcus',
          at: 2,
          intro: 'Come to the taping bench. You are away tomorrow, so Marcus will see Jordan. Give him a handoff he can work from.',
          steps: [
            {
              do: 'Give the situation',
              see: 'You say: “Jordan, ACL reconstruction, now week four. He is here for his rehab session tomorrow at 3. The surgeon’s protocol is in his file.”',
            },
            {
              do: 'Give the background and findings',
              ask: 'Which detail matters most for Marcus to hear?',
              replies: ['Jordan’s favorite team', 'Extension is now full, but his straight-leg raise still lags slightly', 'That Jordan was late once'],
              right: 1,
              why: 'Marcus needs the findings that shape the session. A lag still present tells him to keep the quad work and NMES going.',
            },
            {
              do: 'Give your recommendation',
              see: 'You say: “Same dose as today, written in the log. Add one set of straight-leg raises if there is no lag. Call me or the surgeon’s office for any calf pain or fever.”',
            },
            {
              do: 'Check he has it',
              ask: 'How do you know the handoff worked?',
              replies: ['Marcus nods', 'Marcus repeats back the plan and the warning signs', 'You sent nothing in writing'],
              right: 1,
              why: 'A read-back catches what was missed or misheard. Then the written note backs it up.',
            },
          ],
          record: 'Write your handoff to Marcus in four lines: situation, background, assessment, recommendation.',
          after: 'Said aloud, read back, and written. Nothing falls between you.',
        },
      },
      {
        check: {
          ask: 'Which line belongs in a treatment note, not in an email to the coach?',
          replies: ['“Limited today; no cutting”', '“Ultrasound 3 MHz, 100%, 1.0 W/cm², 5 min, R patellar tendon”', '“Retest Thursday”'],
          right: 1,
          why: 'Treatment settings are clinical detail for the record and for other clinicians. The coach needs status, limits and the next check.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in a treatment note, and what goes to the coach? List three things for each.',
          example: 'Note: settings, measures, the athlete’s report. Coach: status, can and cannot, next check.',
        },
      },
      { pause: PAUSE },
      { say: 'Write it so it can be repeated. Share only what is needed. Hand off with a read-back. That is how care stays safe between people.' },
    ],
    recap: [
      'A daily treatment note is a short SOAP with every setting, so another clinician could repeat it.',
      'Health information is private (HIPAA in clinics, often FERPA in schools); share only what the athlete’s release allows.',
      'Coaches get status, can and cannot, and the next check — no diagnosis details and no promised dates.',
      'Hand off care with SBAR, a read-back and a written note. Never alter a record; add a dated correction.',
    ],
    words: [
      { term: 'HIPAA', means: 'a U.S. law that protects health information held by clinics, hospitals and insurers' },
      { term: 'FERPA', means: 'a U.S. law that protects student education records, including many school health records' },
      { term: 'availability report', means: 'a short note telling a coach what an injured athlete can and cannot do' },
      { term: 'handoff', means: 'passing an athlete’s care from one clinician to another' },
      { term: 'read-back', means: 'the person receiving a handoff repeats it to show it was understood' },
    ],
    homework: {
      deed: 'Write a treatment note and a coach email for a made-up athlete',
      how: '1. Invent an athlete and an injury from this class, such as a calf strain at day ten.\n2. Write one treatment note in SOAP form, with every setting and dose.\n3. Write a short availability email to the coach: status, can, cannot, next check — nothing private.\n4. Ask a friend to read the email and tell you, in one sentence, what the athlete can do at practice. If they cannot, rewrite it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'at301-12',
    title: 'Evidence, ethics and the limits of the job',
    minutes: 14,
    goals: [
      'Use evidence-based practice to decide whether a treatment is worth using',
      'Answer an athlete honestly about a popular treatment',
      'Stay inside your scope, your state’s law and your profession’s code of ethics',
    ],
    steps: [
      {
        say: 'Athletes see a new treatment on social media every week. Today you learn how to judge one, and how to say no kindly, and when you must.',
        board: {
          title: 'AT 301 · Lesson 12: Evidence and ethics',
          lines: [
            'Evidence-based practice',
            'Reading a study in five minutes',
            'Honest answers about popular treatments',
            'Scope, the law and the code of ethics',
          ],
        },
      },
      {
        say: 'Evidence-based practice has three parts, and you need all three. Research alone is not enough, and neither is experience alone.',
        board: {
          title: 'Evidence-based practice',
          lines: [
            'The best research evidence available',
            'Your clinical skill and experience',
            'The athlete’s own values and goals',
            'Ask a clear question, find, judge, use, review',
          ],
        },
      },
      { say: 'A clear question has four parts, called PICO: the Patient, the Intervention, what you Compare it with, and the Outcome you care about.' },
      { say: 'For example: in athletes with ankle sprains (P), does balance training (I), compared with no balance training (C), reduce repeat sprains (O)?' },
      { say: 'That one has a good answer. Studies show balance training lowers the risk of another ankle sprain. That is why it is in every ankle rehab you wrote.' },
      {
        say: 'When you read a study, ask five quick questions before you trust its headline.',
        board: {
          title: 'Reading a study in five minutes',
          lines: [
            'Who was studied? People like my athlete?',
            'Was there a fair comparison group?',
            'How many people, and how many dropped out?',
            'How big was the effect, not just “significant”?',
            'Who paid for it?',
          ],
        },
      },
      {
        solve: {
          title: 'How often did they reinjure?',
          prompt: 'In a study, 50 athletes did a balance program after an ankle sprain and 6 sprained it again within a year. In the group without it, 12 of 50 did. What percent of the balance group reinjured?',
          answer: 12,
          unit: '%',
          hints: [
            'Reinjured ÷ total in that group × 100.',
            '6 ÷ 50 = 0.12.',
          ],
          solution: '6 ÷ 50 = 0.12, so 12%. The other group was 12 ÷ 50 = 24%. Half the risk, in this made-up example: a big effect, worth acting on.',
          after: 'Always compare the two groups. A number alone tells you nothing.',
        },
      },
      {
        say: 'Now the popular ones. Be honest about each: what it may do, what it does not, and what it costs in time.',
        board: {
          title: 'Popular treatments, honestly',
          lines: [
            'Kinesiology tape: may help some feel better; little else shown',
            'Cupping: marks on the skin; weak evidence of benefit',
            'Compression boots: may feel good; recovery effect small',
            'Ultrasound for healing: weak evidence (lesson 2)',
            'None replaces loading, sleep and time',
          ],
        },
      },
      {
        lab: {
          title: 'Bea asks for cupping',
          at: 0,
          intro: 'Come to the demonstration table. Bea saw a pro athlete with cupping marks and wants it before Saturday’s game. Talk it through with her.',
          steps: [
            {
              do: 'Listen first',
              see: 'Bea says her hamstring still feels tight and she is nervous about the game. She thinks the pro’s marks mean it works.',
            },
            {
              do: 'Choose your answer',
              ask: 'What is the most honest, helpful reply?',
              replies: ['“It works, the pros use it.”', '“The evidence is weak. Your warm-up and strength work help most; let us do those.”', '“That is silly.”'],
              right: 1,
              why: 'Tell the truth kindly and offer what works. Mocking her loses her trust; pretending loses your honesty. Her concern is real, so answer it.',
            },
            {
              do: 'Check your scope',
              see: 'You check your room’s policy manual and your state’s practice act. Some techniques need extra training. You only offer what you are trained and allowed to do.',
            },
            {
              do: 'Agree a plan',
              see: 'Bea agrees to a dynamic warm-up and her hamstring exercises before the game, and to tell you at once if it tightens. She leaves calmer.',
            },
          ],
          record: 'Write how you would answer an athlete who asks for a treatment with weak evidence, in three sentences.',
          after: 'Honesty and an alternative. That keeps both the athlete’s trust and your integrity.',
        },
      },
      {
        say: 'Your limits are set by law and by your profession. Knowing them protects the athlete and you.',
        board: {
          title: 'The limits of the job',
          lines: [
            'Certification: the BOC exam, then continuing education',
            'State law: license or registration; practice act',
            'Physician direction: standing orders',
            'NATA Code of Ethics: honesty, competence, privacy',
            'When it is beyond you: refer',
          ],
        },
      },
      { say: 'Ethics is tested under pressure: a coach wants a player back, a parent wants a note, an athlete asks you to hide pain. Your answer stays the same.' },
      {
        check: {
          ask: 'A coach asks you to clear a player who has not passed his return-to-play tests, “just for the playoff game.” What do you do?',
          replies: [
            'Clear him; the coach is in charge of the team',
            'Decline, explain the tests he has not passed, and document the conversation',
            'Clear him but write in the log that he passed',
          ],
          right: 1,
          why: 'The athlete’s health comes first, and the decision rests on tests and the physician. Writing a false record is never acceptable. Document what was said.',
        },
      },
      { say: 'If you see a colleague cut corners, such as faking records or working beyond their training, you have a duty to raise it through the proper channel.' },
      { say: 'And sometimes the honest answer is “I do not know.” Say it, then find out, or refer. That is competence, not weakness.' },
      {
        check: {
          ask: 'A study of a new recovery device has 12 people, no comparison group, and was paid for by its seller. How much should it change your practice?',
          replies: ['A lot; it is published', 'Very little; small, no control group, and a conflict of interest', 'Only if the athlete likes the brand'],
          right: 1,
          why: 'Few people, no fair comparison, and a funder who profits are three reasons for caution. Wait for better studies before spending time or money on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to use a treatment an athlete asks for?',
          look: ['evidence', 'safe', 'scope', 'athlete'],
          model: 'I ask what the research shows, whether it is safe and within my training and the law, and what the athlete wants and why. Then I am honest about it and offer what works best.',
        },
      },
      { pause: PAUSE },
      { say: 'Evidence, skill and the athlete’s values; honesty about popular treatments; and the law and the code of ethics as your floor. That is the job.' },
    ],
    recap: [
      'Evidence-based practice joins the best research, your clinical skill and the athlete’s values.',
      'Ask a PICO question; judge a study by who, comparison, size, effect and funding.',
      'Be honest about popular treatments with weak evidence, and offer what works: loading, sleep and time.',
      'Stay within the BOC, your state’s practice act, physician direction and the NATA Code of Ethics. Never falsify a record.',
    ],
    words: [
      { term: 'evidence-based practice', means: 'decisions based on research, clinical skill and the patient’s values together' },
      { term: 'PICO', means: 'a clear clinical question: patient, intervention, comparison, outcome' },
      { term: 'BOC', means: 'the Board of Certification: the U.S. exam and credential for athletic trainers' },
      { term: 'scope of practice', means: 'what a professional is trained and legally allowed to do' },
      { term: 'conflict of interest', means: 'when someone gains from a result, such as a company paying for a study of its own product' },
    ],
    homework: {
      deed: 'Write a PICO question and judge one study’s abstract',
      how: '1. Pick a treatment you have seen athletes use, such as kinesiology tape or compression boots.\n2. Write a PICO question about it.\n3. Search PubMed (free) for it and choose one abstract.\n4. Answer the five quick questions from class in five lines, and end with one sentence: would you use it, and why?',
      link: 'https://pubmed.ncbi.nlm.nih.gov',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'at301-13',
    title: 'Project: plan your four-week ankle program',
    minutes: 13,
    goals: [
      'Define a safe, small project: a four-week ankle program for your own body',
      'Choose baseline measures and write them down the fair way',
      'Write a SMART goal and a plan of sessions you can really keep',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you run one real program on yourself: a four-week ankle balance and strength program, measured before and after.',
        board: {
          title: 'AT 301 · Your Project: the ankle program',
          lines: [
            'A four-week program for your own two ankles',
            'Measured before, during and after',
            'Logged like a real treatment record',
            'Finished with a one-page report',
          ],
        },
      },
      { say: 'Why ankles? Ankle sprains are among the most common injuries in sport, and balance training is one of the best-studied ways to lower the risk.' },
      { say: 'Training to lower the risk before any injury happens is called prehab. That is what you are building here.' },
      {
        say: 'Lesson 13 plans it. Lesson 14 starts it. Lesson 15 checks and improves it. Lesson 16 finishes it and shows how to talk about it.',
        board: {
          title: 'The four lessons',
          lines: [
            '13 Plan: safety, measures, goal, schedule',
            '14 Do: write the doses and run the first sessions',
            '15 Check: retest, read the log, improve one thing',
            '16 Finish: the report, and how to name it',
          ],
        },
      },
      {
        say: 'First, scope and safety. This is a program for a healthy body, yours. It is not treatment for an injury, and it is not for anyone else.',
        board: {
          title: 'Safety first',
          lines: [
            'For yourself only, and only if you are healthy',
            'Fill in the PAR-Q+ readiness questions first',
            'Current ankle pain, injury or surgery: see a professional',
            'Clear floor, something to hold, good shoes',
            'Stop at sharp pain, dizziness or swelling',
          ],
        },
      },
      { say: 'The PAR-Q+ is a free questionnaire used before starting exercise. If it says to check with a doctor, do that first. That is real practice too.' },
      {
        check: {
          ask: 'You sprained your ankle last week and it is still swollen. Should it be the subject of this project?',
          replies: ['Yes, rehab it with the class plan', 'No; see a physician or athletic trainer, and choose a project you can do safely', 'Yes, but only on weekends'],
          right: 1,
          why: 'A fresh injury needs a professional’s assessment, not a class project. The project is for a healthy body; the rehab of an injury is a clinician’s job.',
        },
      },
      {
        say: 'Next, baseline measures: four simple tests, both sides, done the fair way you learned in lesson eight.',
        board: {
          title: 'Your baseline measures',
          lines: [
            'Knee-to-wall test: best of three, in cm',
            'Single-leg balance, eyes closed: seconds, best of three',
            'Single-leg calf raises to fatigue: number of reps',
            'Single-leg hop for distance: cm, only if pain-free',
            'Both sides, same time of day, written down',
          ],
        },
      },
      { say: 'Take the tests rested, not after a workout, and on the same kind of floor and shoes each time. Write the numbers before you forget them.' },
      { say: 'Then a goal. Make it SMART: specific, measurable, achievable, relevant and time-bound. Name the test, the number and the date.' },
      {
        check: {
          ask: 'Which is the best goal for the project?',
          replies: [
            '“Get better ankles.”',
            '“Raise my eyes-closed balance on my left leg from 9 to 15 seconds in four weeks.”',
            '“Never sprain an ankle again.”',
          ],
          right: 1,
          why: 'It names the test, the side, the start, the target and the date. You can tell in four weeks whether you met it. The others cannot be checked.',
        },
      },
      { say: 'Be realistic about the target. Four weeks is enough to see balance improve, but not to change everything. Pick one goal you can honestly reach.' },
      { say: 'Choose your weaker side as the focus, but train both. In the end you will compare sides with the limb symmetry index from lesson four.' },
      {
        solve: {
          title: 'Budget your program',
          prompt: 'You plan three sessions a week for four weeks, 15 minutes each, plus two 20-minute test days (the baseline and the final retest). How many minutes in all?',
          answer: 220,
          unit: 'minutes',
          hints: [
            'Sessions: 3 × 4 × 15. Test days: 2 × 20.',
            '3 × 4 × 15 = 180. Add 40.',
          ],
          solution: '3 × 4 = 12 sessions × 15 = 180 minutes. 2 × 20 = 40 test minutes. 180 + 40 = 220 minutes: under four hours over a month.',
          after: 'Less than an hour a week. A plan that small is a plan you can keep.',
        },
      },
      {
        lab: {
          title: 'Help Marcus plan his program',
          at: 2,
          intro: 'Come to the taping bench. Marcus is planning his own ankle program. Let us look at his plan together before he starts.',
          steps: [
            {
              do: 'Hear his plan',
              see: 'Marcus wants to train every day for an hour, test with a max vertical jump, and start tonight. He has not written any baseline numbers.',
            },
            {
              do: 'Fix the scope',
              ask: 'What is the best advice?',
              replies: ['Go for it; more is better', 'Three 15-minute sessions a week, the four baseline tests first, then start', 'Skip the tests and just train'],
              right: 1,
              why: 'A small plan he will keep beats a big one he drops by day four. And with no baseline there is nothing to compare at the end.',
            },
            {
              do: 'Take his baseline',
              see: 'Knee-to-wall: right 11.5 cm, left 8.0 cm. Eyes-closed balance: right 18 s, left 9 s. Calf raises: right 22, left 17. Hop: right 165 cm, left 150 cm. All pain-free.',
            },
            {
              do: 'Pick his goal',
              ask: 'Where does his clearest gap lie?',
              replies: ['Right calf raises', 'Left eyes-closed balance: 9 s against 18 s', 'Right hop'],
              right: 1,
              why: 'His left balance is half his right. That is the biggest gap and the one most linked to repeat sprains, so it makes a good, measurable goal.',
            },
          ],
          record: 'Write Marcus’s SMART goal for his left ankle.',
          after: 'Measured first, then a goal from the numbers. That is how clinicians plan, too.',
        },
      },
      {
        note: {
          prompt: 'Write your own plan: the PAR-Q+ done, your four tests, your weaker side, your SMART goal and your session days.',
          example: 'PAR-Q+: all no. Tests: knee-to-wall, balance, calf raises, hop. Weaker: left. Goal: balance 9 → 15 s by Dec 31. Mon, Wed, Fri.',
        },
      },
      { say: 'Last, sources. Check your program against your course notes and one reliable page, such as AAOS OrthoInfo on ankle sprains and their exercises.' },
      { pause: PAUSE },
      { say: 'Safe scope, fair baseline, a goal you can check, and a schedule you can keep. Next lesson, you start the work.' },
    ],
    recap: [
      'The project: a four-week ankle balance and strength program for your own healthy body, measured before and after.',
      'Safety first: the PAR-Q+, no current injury, a clear space, and clear stop rules.',
      'Baseline both sides the fair way: knee-to-wall, eyes-closed balance, calf raises, and a hop only if pain-free.',
      'Write a SMART goal and a small schedule, such as three 15-minute sessions a week.',
    ],
    words: [
      { term: 'baseline', means: 'the first measurement, taken before a program starts, to compare against' },
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'PAR-Q+', means: 'a free questionnaire that checks whether it is safe to start exercising' },
      { term: 'prehab', means: 'exercise done to lower the risk of an injury before it happens' },
    ],
    homework: {
      deed: 'Take your ankle baseline and write your SMART goal',
      how: '1. Fill in the PAR-Q+ (free online). If it says to see a doctor first, do that before anything else.\n2. Take the four baseline tests on both sides, best of three, same time of day; skip the hop if anything hurts.\n3. Log them in a spreadsheet with the date.\n4. Write a SMART goal for your weaker side and your three session days for the next four weeks.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'at301-14',
    title: 'Project: write the doses and start',
    minutes: 14,
    goals: [
      'Write your four-week program as full doses with a planned progression',
      'Run a session safely and log it the same day',
      'Keep going: plan for the days the program slips',
    ],
    steps: [
      {
        say: 'You have a baseline and a goal. Today you write the program as a clinician would, and run the first session.',
        board: {
          title: 'AT 301 · Project, part 2: Do it',
          lines: [
            'Four exercises, each a full dose',
            'A progression planned for each week',
            'The first session, done safely',
            'A log, filled in the same day',
          ],
        },
      },
      {
        say: 'Keep it to four exercises. Each one trains something your tests measure, so your retest will show whether it worked.',
        board: {
          title: 'The program',
          lines: [
            'Single-leg balance: 3 × 30 s each side',
            'Calf raises: 3 × 12, 3 s down, each side',
            'Band ankle eversion: 3 × 15, slow, each side',
            'Ankle mobility: knee-to-wall rocks, 2 × 10',
            'Three days a week; effort no more than 7/10',
          ],
        },
      },
      { say: 'Eversion is turning the sole of the foot outward. The muscles that do it, the peroneals, help catch the ankle as it starts to roll.' },
      {
        say: 'Then plan the progression now, so you are not guessing later. One change each week, and only if last week was easy and pain-free.',
        board: {
          title: 'A planned progression',
          lines: [
            'Week 1: balance eyes open, on the floor',
            'Week 2: eyes closed, or head turns',
            'Week 3: on a folded towel or pillow',
            'Week 4: add reaching or catching a ball',
            'Calf raises: two legs, then one; then add a load',
          ],
        },
      },
      { say: 'Write the progression at the top of your log. On Monday of each week you read it, check last week’s notes, and make the one planned change.' },
      { say: 'If a step is too hard, stay a week. A plan is a guide, not a race. The pain rules from lesson three still hold for your own body.' },
      {
        check: {
          ask: 'Week 2: eyes-closed balance makes you wobble so much you touch down every few seconds. What do you do?',
          replies: ['Skip to the pillow', 'Stay with eyes open a while longer, or try head turns first', 'Quit the program'],
          right: 1,
          why: 'Progress only when the step below is easy. A middle step such as head turns can bridge the gap. Touching down often means it is not yet time.',
        },
      },
      {
        say: 'Set up your space. A wall or counter in reach, a clear floor, no rugs to slip on. Train in shoes, or barefoot on a non-slip floor.',
      },
      {
        lab: {
          title: 'Run Bea through session one',
          at: 0,
          intro: 'Come to the demonstration table. Bea is starting the same program. Let us run her first session and log it.',
          steps: [
            {
              do: 'Warm up',
              see: 'Bea walks briskly for three minutes, then does ankle circles and ten easy calf raises. She says her ankles feel loose and warm.',
            },
            {
              do: 'Balance, with support nearby',
              see: 'Standing beside the table, she balances on her left leg, eyes open, three times 30 seconds. She touches the table once in the second set.',
            },
            {
              do: 'Rate the effort',
              ask: 'Calf raises felt like 6/10, and no pain. Is that the right effort for week one?',
              replies: ['Yes, moderate effort and no pain is right', 'No, it must be 10/10', 'No, it must feel like nothing'],
              right: 0,
              why: 'Moderate effort, no pain, done with control is the right start. Too easy changes nothing; too hard and she will not come back on Wednesday.',
            },
            {
              do: 'Log it',
              see: 'Bea writes: date, each exercise with sets, reps and time, effort 6/10, no pain, one touch-down on the left in balance set 2. Tomorrow she adds how she feels.',
            },
          ],
          record: 'Write the column headings of your own log, and Bea’s session as its first row.',
          after: 'Warm, controlled, rated and logged. That is session one done properly.',
        },
      },
      { say: 'Notice what you just did: warm-up, support, effort, record. That is the same routine you would follow with an athlete in the training room.' },
      { say: 'The log is your treatment record. Fill it in the same day. Add the next-morning check: any soreness, stiffness or swelling.' },
      {
        say: 'Programs fail on busy weeks, not hard exercises. Plan for that now, with an if-then: if I miss Monday, then I do it Tuesday at the same time.',
        board: {
          title: 'Keeping it going',
          lines: [
            'Same time, same place, each session day',
            'An if-then plan for a missed day',
            'Count sessions done out of sessions planned',
            'A short session beats no session',
          ],
        },
      },
      {
        solve: {
          title: 'How well did you keep it?',
          prompt: 'After four weeks you have done 10 of your 12 planned sessions. What percent of the sessions did you complete? Round to a whole number.',
          answer: 83,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Sessions done ÷ sessions planned × 100.',
            '10 ÷ 12 = 0.833.',
          ],
          solution: '10 ÷ 12 = 0.833, so about 83%. That is called adherence, and clinicians track it, because a program not done cannot work.',
          after: 'Write this number in your report. It is as honest a result as any test.',
        },
      },
      { say: 'That number has a name: adherence. In real rehab, low adherence is one of the most common reasons a plan seems not to work.' },
      {
        check: {
          ask: 'The morning after session two, your ankle is a little stiff but loosens within minutes and nothing is swollen. What does that mean?',
          replies: ['Stop the program', 'Normal response to new exercise; carry on and watch the trend', 'Double the next session'],
          right: 1,
          why: 'Mild stiffness that eases quickly, with no swelling, is a normal response to new work. Swelling or pain that lasts would mean easing off.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why plan each week’s progression before you begin?',
          look: ['one change', 'guess', 'easy', 'measure'],
          model: 'If it is planned, I make one change at a time and only when the step below is easy. I do not guess on the day, and my retest shows what the program did.',
        },
      },
      { pause: PAUSE },
      { say: 'Four exercises, full doses, a planned climb, a log the same day, and a plan for the bad weeks. Now go and do session one.' },
    ],
    recap: [
      'Four exercises, each a full dose, each tied to something your tests measure.',
      'Plan the progression ahead: one change a week, only when the step below is easy and pain-free.',
      'Warm up, keep support in reach, and log each session the same day plus a next-morning check.',
      'Track adherence (sessions done ÷ planned) and use an if-then plan for missed days.',
    ],
    words: [
      { term: 'eversion', means: 'turning the sole of the foot outward' },
      { term: 'peroneal muscles', means: 'muscles on the outside of the lower leg that turn the foot out and steady the ankle' },
      { term: 'adherence', means: 'how much of a planned program is actually done' },
      { term: 'warm-up', means: 'easy movement that raises heart rate and loosens joints before exercise' },
    ],
    homework: {
      deed: 'Write your program’s doses and complete session one',
      how: '1. Write your four exercises as full doses, and your four-week progression, at the top of your log.\n2. Write one if-then plan for a missed day.\n3. Do session one: warm up first, support in reach, effort no more than 7/10, stop at any sharp pain.\n4. Log it the same day, and add the next-morning check tomorrow.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'at301-15',
    title: 'Project: retest, read the log, improve',
    minutes: 14,
    goals: [
      'Retest the fair way and compare with your baseline',
      'Read your log for patterns: effort, soreness, missed sessions',
      'Make one evidence-based change for the weeks that are left',
    ],
    steps: [
      {
        say: 'Two weeks in. Today is a checkpoint, exactly like a clinician’s re-evaluation: retest, read the record, and improve the plan.',
        board: {
          title: 'AT 301 · Project, part 3: Check and improve',
          lines: [
            'The halfway retest',
            'Read the log, not your memory',
            'One change, for a reason',
            'Ask someone to check your work',
          ],
        },
      },
      {
        say: 'Retest the same way as the baseline, or the numbers mean nothing. Here is the checklist.',
        board: {
          title: 'A fair retest',
          lines: [
            'Same four tests, same order',
            'Same time of day, same shoes, same floor',
            'Rested: not right after a session',
            'Best of three, both sides',
            'Write it beside the baseline, with the date',
          ],
        },
      },
      { say: 'Then compare. Work out the change for each test, and the limb symmetry index, weaker over stronger, for the tests where more is better.' },
      {
        solve: {
          title: 'How much did balance improve?',
          prompt: 'Your left-leg, eyes-closed balance was 12 seconds at baseline and 21 seconds at the halfway retest. By what percent did it improve? (Percent change = (new − old) ÷ old × 100.)',
          answer: 75,
          unit: '%',
          hints: [
            'New minus old: 21 − 12 = 9 seconds.',
            '9 ÷ 12 = 0.75. Multiply by 100.',
          ],
          solution: '21 − 12 = 9 s. 9 ÷ 12 = 0.75, so a 75% improvement. Balance often improves quickly in the first weeks, as the nerves learn the task.',
          after: 'Big early gains in balance are normal. Strength usually climbs more slowly.',
        },
      },
      {
        solve: {
          title: 'The new symmetry',
          prompt: 'At the halfway retest your single-leg calf raises are 19 reps on the left and 23 on the right. What is the limb symmetry index, as a percent, rounded to a whole number?',
          answer: 83,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Weaker ÷ stronger × 100.',
            '19 ÷ 23 = 0.826.',
          ],
          solution: '19 ÷ 23 = 0.826, so 83%. Still under 90%: the calf raises on the left need to keep progressing.',
          after: 'Now you know where the last two weeks should go.',
        },
      },
      { say: 'Put the three numbers in a row for each test: baseline, halfway, and later the final. A row of numbers is far easier to read than pages of notes.' },
      { say: 'Next, read your log from top to bottom. Memory flatters; the log does not. Look for patterns, not single bad days.' },
      {
        say: 'Here is what to look for, and what each pattern usually means.',
        board: {
          title: 'Reading the log',
          lines: [
            'Effort always low: the doses are too easy',
            'Soreness next morning, every time: a step was too big',
            'Missed sessions on the same day: fix the schedule',
            'One test stuck: change the exercise that trains it',
            'All improving: keep the plan, keep progressing',
          ],
        },
      },
      {
        lab: {
          title: 'Review Marcus’s halfway log',
          at: 2,
          intro: 'Come to the taping bench. Marcus has two weeks of logs and his retest. Let us read them with him and find one thing to improve.',
          steps: [
            {
              do: 'Read his retest',
              see: 'Left balance: 9 s → 16 s. Left calf raises: 17 → 18. Knee-to-wall left: 8.0 → 8.5 cm. He has done 5 of 6 sessions.',
            },
            {
              do: 'Read his log',
              see: 'His calf raises were 3 × 12, both legs, effort 3/10, every session. He never moved to single-leg. Balance moved to eyes closed in week two.',
            },
            {
              do: 'Find the cause',
              ask: 'Why did his calf raises hardly change?',
              replies: ['Calves cannot get stronger', 'The dose was too easy: two legs at 3/10 never progressed', 'He did too many sessions'],
              right: 1,
              why: 'Effort 3/10 with no progression gives the muscle no reason to adapt. The log shows it plainly. Balance progressed, and balance improved.',
            },
            {
              do: 'Choose the one change',
              ask: 'What is the best single change for the last two weeks?',
              replies: ['Move to single-leg calf raises, 3 × 10, slow, effort about 6–7/10', 'Change all four exercises', 'Stop the balance work'],
              right: 0,
              why: 'One change, aimed at the stuck test, at a moderate effort. Balance is working, so leave it. Changing everything would hide what helped.',
            },
          ],
          record: 'Write Marcus’s one change as a full dose, and the reason the log gave for it.',
          after: 'The log answered the question. That is why you write it every day.',
        },
      },
      { say: 'Now get another pair of eyes. Show your log and plan to someone who knows more: a classmate from this course, a coach, or a trainer at school.' },
      { say: 'If you do not have such a person, check your plan against the audit list from lesson eight. It catches most of what a reviewer would.' },
      {
        check: {
          ask: 'Your log shows you skipped every Friday session. What is the best fix?',
          replies: ['Try harder on Fridays', 'Move that session to a day that works, such as Saturday morning', 'Drop to two sessions forever'],
          right: 1,
          why: 'A pattern of misses is a schedule problem, not a willpower problem. Move the session to a time that fits, and adherence follows.',
        },
      },
      {
        check: {
          ask: 'All four tests improved and your log shows no soreness. What should you change?',
          replies: ['Rewrite the whole program', 'Nothing new; keep following the planned progression', 'Stop now, since it worked'],
          right: 1,
          why: 'When everything is improving, the plan is working. Keep progressing as planned. Changing a working plan only adds risk and confusion.',
        },
      },
      {
        say: 'Before you change anything, match the change to the problem. A change aimed at nothing in particular teaches you nothing.',
        board: {
          title: 'Match the change to the problem',
          lines: [
            'Too easy: add one step of difficulty',
            'Too hard or sore: drop back one step',
            'Missed sessions: move the time, shorten the session',
            'A test stuck: change the exercise that trains it',
            'One change only, written with its reason',
          ],
        },
      },
      { say: 'Write your one change at the top of the log, with its date and its reason. In your report, it becomes part of the story of what you learned.' },
      { say: 'And keep the safety rules. If anything starts to hurt sharply or swell, stop the program and see a professional. That is not failure.' },
      {
        note: {
          prompt: 'Write your halfway results beside your baseline, the pattern your log shows, and the one change you will make, with its reason.',
          example: 'Balance L 12 → 21 s; calf raises L 17 → 19. Calf raises stuck at 4/10. Change: single-leg, 3 × 10, effort 6/10.',
        },
      },
      { pause: PAUSE },
      { say: 'Retest fairly, read the record honestly, make one change for a reason. That is the loop every clinician runs, week after week.' },
    ],
    recap: [
      'Retest exactly as you took the baseline: same tests, order, time, shoes and floor, best of three, both sides.',
      'Work out the change and the symmetry: percent change = (new − old) ÷ old × 100; LSI = weaker ÷ stronger × 100.',
      'Read the log for patterns: effort too low, soreness, missed days, a test that is stuck.',
      'Make one change aimed at what is stuck, write down why, and get someone to check your plan.',
    ],
    words: [
      { term: 're-evaluation', means: 'repeating the measures partway through a program to judge progress' },
      { term: 'percent change', means: '(new − old) ÷ old × 100: how much a number grew or fell' },
      { term: 'plateau', means: 'a stretch where a measure stops improving' },
      { term: 'peer review', means: 'having someone with knowledge check your work' },
    ],
    homework: {
      deed: 'Do your halfway retest and make one change to your program',
      how: '1. After two weeks of sessions, retest all four measures the same way as your baseline, both sides.\n2. Work out the change and the LSI for each, in your spreadsheet.\n3. Read your log for one pattern, and write one change, as a full dose, with its reason.\n4. Show your log to someone you trust, or check it against the lesson-eight audit list, and note what they said.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'at301-16',
    title: 'Project: finish, report and show it',
    minutes: 14,
    goals: [
      'Run the final retest and write a one-page report of the program',
      'State honestly what the results do and do not show',
      'Name the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Four weeks done. Today you finish: the final retest, a one-page report, and the words to describe it to someone who might hire or admit you.',
        board: {
          title: 'AT 301 · Project, part 4: Finish and show',
          lines: [
            'The final retest',
            'A one-page report',
            'What the results can and cannot show',
            'Your résumé line, your interview answer, what next',
          ],
        },
      },
      { say: 'Run the final retest exactly like the baseline and the halfway check. Put all three columns side by side. Now you have a real record of change.' },
      {
        say: 'Then the report. One page, five parts, in plain words. This is the shape of a clinical case report, made small.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: what were you trying to improve, and why?',
            'Method: the tests, the program, how often',
            'Results: a table, baseline, halfway, final, and LSI',
            'What changed in the plan, and why',
            'Limits, and what you would do next',
          ],
        },
      },
      {
        solve: {
          title: 'Your final symmetry',
          prompt: 'At baseline your knee-to-wall was 8.0 cm on the left and 11.5 cm on the right. At the final retest the left is 10.2 cm and the right is still 11.5 cm. What is the limb symmetry index, as a percent, rounded to a whole number?',
          answer: 89,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Weaker ÷ stronger × 100.',
            '10.2 ÷ 11.5 = 0.887.',
          ],
          solution: '10.2 ÷ 11.5 = 0.887, so about 89%. At baseline it was 8.0 ÷ 11.5 = 70%. A clear climb in four weeks.',
          after: 'From 70 to 89 percent. That is the kind of line that makes a report worth reading.',
        },
      },
      {
        say: 'Be honest about the limits. This is one person, with no comparison group, measured by yourself. It shows your change. It does not prove a treatment.',
        board: {
          title: 'Honest limits',
          lines: [
            'One person, measured by the person trained',
            'No comparison group: some gain is just practice',
            'Four weeks: long-term effects unknown',
            'Not medical advice, and not proof for anyone else',
          ],
        },
      },
      { say: 'Keep your raw log too. A report is a summary, and anyone who doubts a number should be able to see where it came from.' },
      { say: 'Practice alone improves balance tests a little, because you learn the test. That is why lesson twelve wanted a comparison group in a study.' },
      {
        check: {
          ask: 'Which sentence belongs in your report’s conclusion?',
          replies: [
            '“This program prevents ankle sprains for everyone.”',
            '“My left balance improved in four weeks; with one person and no control, it is not proof.”',
            '“Balance training does not work.”',
          ],
          right: 1,
          why: 'It reports what happened and says plainly what it cannot show. Claiming it works for everyone overreaches, and that is exactly what you learned to doubt in a study.',
        },
      },
      {
        code: {
          title: 'Write the report’s summary',
          kind: 'write',
          prompt: 'Write the summary paragraph of your report: the goal, the program, the main result with a number, one change you made and why, and one honest limit.',
          starter: 'I did some ankle exercises and they worked great.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Says how long and how often', uses: 'week', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
            { name: 'Names a measure', uses: 'balance|knee-to-wall|calf raise|hop|LSI|symmetry', flags: 'i' },
            { name: 'Says what was changed and why', uses: '(chang|switch|mov|progress)\\w*[^.]*\\b(because|since|as|so)\\b', flags: 'i' },
            { name: 'States a limit honestly', uses: 'limit|one person|no (control|comparison)|not proof|cannot (show|prove)', flags: 'i' },
          ],
          hints: [
            'Start with the goal and the program: “Over four weeks, I did three 15-minute sessions a week to improve my left ankle balance.”',
            'Then a result with numbers, the change you made “because” of what the log showed, and a last sentence on the limits.',
          ],
          solution: 'Over four weeks, I did three 15-minute sessions a week of balance, calf raise, band and mobility work to improve my left ankle. My eyes-closed balance on the left rose from 12 to 25 seconds, and my knee-to-wall symmetry rose from 70% to 89%. At the halfway retest I changed to single-leg calf raises because my log showed the two-leg version had stayed too easy. I completed 11 of 12 sessions. This is one person with no comparison group, so it shows my own change, not proof that the program works for others.',
          review: 'A clear goal, the program, numbers for the result, a change with its reason, and an honest limit.',
          after: 'That paragraph is clear, honest and specific. A reader knows exactly what you did and found.',
        },
      },
      {
        say: 'Now name it. On a résumé, one line under projects: what you did, the method, and a number.',
        board: {
          title: 'On a résumé and in an interview',
          lines: [
            'Résumé: “Designed and completed a 4-week ankle program;',
            'measured 4 tests before/after; balance up 108%.”',
            'Interview: the situation, the task, what you did,',
            'the result — and what you would do differently',
          ],
        },
      },
      { say: 'In an interview for a clinic, a graduate program or an internship, this is a real story: you measured, logged, adjusted, and reported honestly.' },
      {
        lab: {
          title: 'Present your project to Bea and Marcus',
          at: 0,
          intro: 'Come to the demonstration table. Bea and Marcus are your audience. Two minutes: your question, your numbers, your change, your limits.',
          steps: [
            {
              do: 'Show the table',
              see: 'You show three columns, baseline, halfway and final, for both legs, and the LSI for each test. Marcus says the table makes it clear in seconds.',
            },
            {
              do: 'Answer a question',
              ask: 'Bea asks, “So should every athlete on our team do this?” What is your answer?',
              replies: ['“Yes, it proved it works.”', '“Studies back balance training, but mine shows only my change. A trainer fits it to each.”', '“No, it was a waste.”'],
              right: 1,
              why: 'Point to the real evidence, keep your own result in its place, and leave individual plans to the clinician who assesses each athlete.',
            },
            {
              do: 'Say what you would do differently',
              see: 'You say you would progress the calf raises from week one, and ask a friend to time the balance tests so you are not timing yourself.',
            },
          ],
          record: 'Write your two-minute talk in five bullet points: question, method, result, change, limits.',
          after: 'Clear, honest and short. You can give that talk anywhere.',
        },
      },
      { say: 'Where next? In the U.S., an athletic trainer needs a master’s degree from an accredited program and the BOC exam.' },
      { say: 'Nearly every state also requires a license, so check your state’s rules.' },
      { say: 'Here, AT 302 comes next: the medical side of the job, concussion and illness. And this project’s habit, measure and adjust, goes with you everywhere.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['“Did ankle exercises.”', '“Designed a 4-week ankle program; measured 4 tests before and after; balance up 108%.”', '“Very passionate about rehab.”'],
          right: 1,
          why: 'It says what you did, how you measured it, and a result with a number. The others say nothing a reader can check.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did this project teach you about how real rehab is planned, checked and reported?',
          look: ['baseline', 'log', 'change', 'honest'],
          model: 'You measure a baseline, follow a written plan, log every session, retest the same way, change one thing for a reason, and report the result honestly, limits and all.',
        },
      },
      { say: 'Keep the program going if you like it. Many athletes do a short balance routine for good. And if you ever hurt that ankle, see a professional.' },
      { pause: PAUSE },
      { say: 'That is the class. You can choose a modality, dose an exercise, follow a protocol, keep the record, and show your work. Well done.' },
    ],
    recap: [
      'Run the final retest the same way and put baseline, halfway and final side by side, with the LSI.',
      'Write a one-page report: question, method, results, what changed and why, limits and next steps.',
      'Be honest about limits: one person, no comparison group, and not proof or medical advice.',
      'Name it on a résumé with a number; in the U.S., an athletic trainer needs a master’s degree, the BOC exam and, in nearly every state, a license.',
    ],
    words: [
      { term: 'case report', means: 'a written account of one person’s situation, treatment and result' },
      { term: 'comparison group', means: 'people who do not get the treatment, used to see what change it really caused' },
      { term: 'practice effect', means: 'improving on a test simply from having done it before' },
      { term: 'CAATE', means: 'the agency that accredits athletic training degree programs in the U.S.' },
    ],
    homework: {
      deed: 'Do the final retest and write your one-page ankle program report',
      how: '1. Retest all four measures the same way as before, both sides, and complete your table of baseline, halfway and final, with the LSI.\n2. Write the one-page report: question, method, results, what changed and why, limits, next steps.\n3. Add a one-line résumé entry with a number.\n4. Give your two-minute talk to a friend or record it on your phone.',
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
  {
    ask: 'A runner has a small sore spot on one tendon, no swelling, normal skin. You choose ice massage with a frozen paper cup. About how long is a typical treatment?',
    replies: ['30 to 40 minutes', '1 to 2 minutes', '5 to 10 minutes, until the area is numb', 'Until the cup of ice is used up'],
    right: 2,
    why: 'A small area goes numb quickly, so ice massage usually takes 5 to 10 minutes. Stop at numbness, check the skin, and record the time.',
  },
  {
    ask: 'You want to heat a tendon about 1 cm under the skin with therapeutic ultrasound. Which setting fits best?',
    replies: ['1 MHz, pulsed at 20%', '1 MHz, continuous, over the whole thigh', 'Any setting; depth does not matter', '3 MHz, continuous, over about twice the sound head’s ERA'],
    right: 3,
    why: '3 MHz is absorbed in shallow tissue, continuous mode is the one that heats, and an area of about twice the ERA lets the tissue actually warm.',
  },
  {
    ask: 'An athlete does 3 sets of 10 slow calf raises holding 25 lb. Using volume load = sets × reps × load, what is the volume load for that exercise?',
    replies: ['750 lb', '38 lb', '250 lb', '300 lb'],
    right: 0,
    why: '3 × 10 = 30 reps, and 30 × 25 lb = 750 lb. Tracking it session by session shows whether the work is really climbing.',
  },
  {
    ask: 'An athlete’s Lower Extremity Functional Scale (LEFS, 0–80) went from 40 to 46 in two weeks. What is the fairest reading?',
    replies: ['A large, certain improvement', 'A 6-point change, under the about 9-point smallest meaningful change, so it may be noise', 'He is getting worse', 'LEFS scores cannot be compared over time'],
    right: 1,
    why: 'About 9 points is the smallest change that matters to a patient. Six may be real or just a good day, so keep measuring and look at the trend.',
  },
  {
    ask: 'During the morning safety check, the hot pack unit’s water reads 190 °F. What should you do?',
    replies: ['Use it; hotter packs work faster', 'Add one more towel layer and carry on', 'Use no packs, turn it back to about 160–170 °F, and log it', 'Let each athlete decide'],
    right: 2,
    why: 'Water that hot raises the risk of burns, even through towels. Take it out of use until it is back in range, and write it in the equipment log.',
  },
  {
    ask: 'Two weeks after ACL surgery, an athlete says his calf is sore, warm and more swollen than yesterday. What do you do?',
    replies: ['Massage the calf to ease the cramp', 'Apply heat and stretch it', 'Carry on with his rehab and recheck next week', 'Stop and contact the surgeon right away: it could be a blood clot'],
    right: 3,
    why: 'These are signs of a possible deep vein clot, which can travel to the lungs. Do not massage or heat it. Contact the surgeon at once; call 911 for chest pain or breathlessness.',
  },
  {
    ask: 'You are emailing a coach about an injured athlete who has signed a standard release. What belongs in the email?',
    replies: ['Her status, what she can and cannot do today, and when she will be retested', 'Her medications and diagnosis grade', 'Her full medical file', 'A promised date she will be back'],
    right: 0,
    why: 'Coaches need to plan practice, so they get status, limits and the next check. Private details stay in the record, and no one can promise a return date.',
  },
  {
    ask: 'In evidence-based practice, a clear clinical question is often written as PICO. What do the four letters stand for?',
    replies: ['Pain, Injury, Cause, Outlook', 'Patient, Intervention, Comparison, Outcome', 'Plan, Implement, Check, Optimize', 'Physician, Insurer, Clinic, Owner'],
    right: 1,
    why: 'PICO: who the patient is, what treatment, compared with what, and which outcome you care about. A clear question makes the right studies easy to find.',
  },
  {
    ask: 'A coach asks you to clear a player for the playoff game though he has not passed his return-to-play tests. What is the right response?',
    replies: ['Clear him; the coach runs the team', 'Clear him, and write in the log that he passed', 'Decline, explain which criteria are not met, and document the conversation', 'Leave the decision to the player alone'],
    right: 2,
    why: 'The athlete’s health comes first, and clearance rests on tests and the physician. A false record is never acceptable. Write down what was said.',
  },
  {
    ask: 'Your four-week ankle program improved your own balance and motion. You measured yourself, with no comparison group. What can your report honestly claim?',
    replies: ['That the program works for every athlete', 'That nothing can be learned from it', 'That it proves balance training prevents sprains', 'That your own measures improved, but it is not proof for others'],
    right: 3,
    why: 'One person with no comparison group shows your own change. Some gain may be the practice effect. Say what happened, and say plainly what it cannot prove.',
  },
];
