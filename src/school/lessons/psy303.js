// PSY 303 — Biological Psychology. Professor Anneliese Sjoberg, the Observation Lab
// (the Agora, Highstrand Commons). How the nervous system and body produce
// thought, feeling and action: the neuron's signal, the brain's regions and how
// we study them, hormones, sleep and stress, drugs, injury and plasticity.
// Its stations: 0 the demonstration table (the reflex hammer, the brain model,
// the lock-and-key synapse), 1 the one-way glass (Tomas, a sleep recording on the
// monitor), 2 the testing table (Dana). PSY 101 sketched the neuron and the
// brain's parts in a sentence each; this class gives the numbers and the
// mechanisms. PSY 302 owns attention, memory and judgment. The shape of a lesson
// is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy303-1',
    title: 'Neurons and how they signal',
    minutes: 13,
    goals: [
      'Describe the parts of a neuron and how an action potential travels',
      'Explain how a signal crosses a synapse and what a neurotransmitter does',
      'Name the main neurotransmitters and what goes wrong when one is off',
    ],
    steps: [
      {
        say: 'Welcome to Biological Psychology. Every thought you have is cells signaling. Today we go down to one cell and see how it speaks.',
        board: {
          title: 'PSY 303 · Lesson 1: Neurons and signals',
          lines: [
            'The parts of a neuron',
            'The action potential: an electrical pulse',
            'The synapse: a chemical handoff',
            'Neurotransmitters and what they do',
          ],
        },
      },
      { say: 'The brain has roughly 86 billion neurons, as the model on the shelf says. Each is a cell built to receive a signal and pass it on.' },
      {
        say: 'Learn the parts in the order the signal travels. It comes in at one end and leaves at the other.',
        board: {
          title: 'Parts of a neuron',
          lines: [
            'Dendrites: branches that receive signals',
            'Cell body (soma): adds up the incoming signals',
            'Axon: the long fiber that carries the pulse away',
            'Myelin: fatty wrapping that speeds the pulse',
            'Terminals: the ends that release chemicals',
          ],
        },
      },
      { say: 'A neuron at rest is not idle. It holds an electrical charge: the inside is about 70 millivolts more negative than the outside. We write it as −70 mV.' },
      { say: 'That charge comes from ions, charged atoms, sorted across the membrane. Sodium sits mostly outside, potassium mostly inside, held there by pumps.' },
      {
        say: 'When incoming signals push the cell from −70 up to about −55, it reaches threshold. Then channels open, and a pulse races down the axon.',
        board: {
          title: 'The action potential',
          lines: [
            'Rest: about −70 mV inside',
            'Threshold: about −55 mV. Sodium channels open',
            'Sodium rushes IN: the inside swings to about +30 mV',
            'Potassium flows OUT: the charge falls back',
            'All or none: it fires fully, or not at all',
          ],
        },
      },
      { say: 'All or none means a neuron cannot fire "weakly." A stronger stimulus does not make a bigger pulse. It makes more pulses, faster.' },
      { say: 'Myelin matters for speed. On bare axons a signal creeps at around one meter a second. On large myelinated ones it can reach about 100 meters a second.' },
      {
        check: {
          ask: 'A neuron receives a stronger stimulus than before. What changes in its response?',
          replies: [
            'Each action potential gets larger',
            'It fires more often, but each pulse is the same size',
            'It stops firing',
            'The axon becomes thicker',
          ],
          right: 1,
          why: 'Action potentials are all or none, so size cannot grow. A strong stimulus is coded by how often the neuron fires, and by how many neurons fire.',
        },
      },
      { say: 'Now the gap. At most synapses neurons do not touch. A tiny space, the cleft, lies between them. The pulse cannot jump it, so a chemical crosses.' },
      {
        say: 'At the terminal the pulse triggers packets of neurotransmitter. They cross the gap and fit receptors on the next cell, like a key in a lock.',
        board: {
          title: 'The synapse',
          lines: [
            '1. Pulse reaches the terminal',
            '2. Neurotransmitter is released into the gap',
            '3. It binds receptors on the next neuron',
            '4. Excites it (closer to firing) or inhibits it',
            '5. Cleaned up: taken back (reuptake) or broken down',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'A reflex at the knee',
          at: 0,
          intro: 'Come to the demonstration table. I will show you a signal crossing a synapse that you can feel, with a rubber hammer.',
          steps: [
            {
              do: 'Sit on the table, leg hanging free',
              see: 'You let your leg hang loose. The assistant finds the tendon just below your kneecap, which connects the big thigh muscle to your shin.',
            },
            {
              do: 'Tap the tendon with the hammer',
              see: 'Your lower leg kicks forward before you decide anything. The tap stretched the thigh muscle, and a sensory neuron fired.',
            },
            {
              do: 'Trace the path of the signal',
              ask: 'The sensory neuron synapses in the spinal cord on a motor neuron, which fires the muscle. Why is the kick so fast?',
              replies: [
                'Only to the spinal cord and back: one synapse, no trip to the brain',
                'The brain decides faster than usual',
                'The muscle fires first and the nerve follows',
              ],
              right: 0,
              why: 'A reflex loop has very few steps, and it skips the brain. The knee-jerk is a simple one: sensory neuron, one synapse in the spinal cord, motor neuron. That short loop makes it quick.',
            },
            {
              do: 'Ask: did you feel the tap?',
              see: 'You did. Another branch of the sensory neuron carries news of the tap up the spinal cord to the brain. You feel it after the leg has already moved.',
            },
            {
              do: 'Try to stop the kick on purpose',
              see: 'You try hard to hold the leg still. It kicks anyway, though perhaps a little less. The brain can add inhibition, but it does not control the loop.',
            },
          ],
          record: 'In your own words: why does a reflex not need the brain to start?',
          after: 'A tiny circuit of two neurons did that. The brain’s 86 billion are just many circuits like it.',
        },
      },
      {
        say: 'Different neurotransmitters do different jobs. You need a short list, because they come up in every drug and disorder we study.',
        board: {
          title: 'The main neurotransmitters',
          lines: [
            'Glutamate: the main excitatory one (learning, memory)',
            'GABA: the main inhibitory one (calms activity)',
            'Dopamine: movement, motivation, reward',
            'Serotonin: mood, sleep, appetite',
            'Acetylcholine: muscles, attention, memory',
          ],
        },
      },
      { say: 'When one goes wrong, the effects are specific. In Parkinson’s disease, dopamine neurons in a movement region die, causing tremor and stiffness.' },
      { say: 'Botulinum toxin blocks acetylcholine release at muscles, so they cannot move. In tiny medical doses it relaxes a muscle. In large doses it is deadly.' },
      {
        check: {
          ask: 'A drug blocks the removal of a neurotransmitter from the synapse, so it stays in the gap longer. What is the likely effect?',
          replies: [
            'The receiving neuron is stimulated less',
            'The receiving neuron is stimulated more, for longer',
            'The neuron stops making pulses',
            'The neurotransmitter is destroyed faster',
          ],
          right: 1,
          why: 'If a neurotransmitter lingers, it keeps binding receptors, so its effect is stronger and lasts longer. This is how many drugs work, such as those that block reuptake.',
        },
      },
      {
        solve: {
          title: 'How long does a signal take?',
          prompt: 'A motor signal travels from your brain to your foot, about 1.5 meters, along fast myelinated axons at 100 meters per second. How many milliseconds does it take? (1 second = 1,000 ms)',
          answer: 15,
          unit: 'milliseconds',
          hints: [
            'Time = distance ÷ speed. 1.5 m ÷ 100 m/s gives seconds.',
            '1.5 ÷ 100 = 0.015 seconds. Multiply by 1,000 for milliseconds.',
          ],
          solution: 'Time = 1.5 ÷ 100 = 0.015 s, which is 15 ms. In practice synapses along the way add delay, so a real response takes longer.',
          after: 'Fifteen thousandths of a second. The wire is fast; most of your reaction time is the processing.',
        },
      },
      {
        note: {
          prompt: 'Explain in your own words how a message gets from one neuron to the next. Use the words electrical and chemical.',
          example: 'Inside a neuron the message is electrical: a pulse down the axon. Between neurons it is chemical: neurotransmitters cross the gap and bind receptors.',
        },
      },
    ],
    recap: [
      'A neuron receives at its dendrites, adds up signals in the cell body, and sends a pulse down the axon, sped by myelin.',
      'The action potential is all or none: rest about −70 mV, threshold about −55 mV. Stronger stimuli make it fire more often, not bigger.',
      'Neurons talk across the synapse with neurotransmitters, which excite or inhibit the next cell and are then cleared by reuptake or breakdown.',
      'Glutamate excites, GABA calms, dopamine and serotonin shape movement, reward and mood, and acetylcholine drives muscles.',
    ],
    words: [
      { term: 'neuron', means: 'a cell that sends electrical and chemical signals' },
      { term: 'axon', means: 'the long fiber that carries a pulse away from the cell body' },
      { term: 'myelin', means: 'a fatty wrapping that speeds up an axon’s pulse' },
      { term: 'action potential', means: 'the all-or-none electrical pulse of a neuron' },
      { term: 'synapse', means: 'the tiny gap where one neuron signals the next' },
      { term: 'neurotransmitter', means: 'a chemical that carries a message across a synapse' },
      { term: 'reuptake', means: 'a neuron taking back the neurotransmitter it released' },
    ],
    homework: {
      deed: 'Draw a neuron from memory, then check it',
      how: 'On a blank page draw a neuron and label dendrites, cell body, axon, myelin and terminals. Add arrows for the direction of the signal and a note for what the synapse does. Then check it against a textbook diagram or your notes and fix what you missed. Add the −70 and −55 millivolt numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy303-2',
    title: 'Brain structures and what they do',
    minutes: 14,
    goals: [
      'Match the major brain structures and lobes to what they do',
      'Explain what split-brain studies showed about the two hemispheres',
      'Say what lesions, EEG, fMRI and other tools can and cannot show',
    ],
    steps: [
      {
        say: 'Last time, one neuron. Now the whole organ. A three-pound brain, divided into regions that each lean toward certain jobs.',
        board: {
          title: 'PSY 303 · Lesson 2: Structures',
          lines: [
            'The cortex and its four lobes',
            'Deeper structures',
            'Two hemispheres and the split brain',
            'How we find out what each part does',
          ],
        },
      },
      { say: 'A warning first. Regions specialize, but nothing works alone. A job like reading uses many regions. "This area does X" is always a simplification.' },
      { say: 'The brain’s surface is folded like a walnut. The folds pack a large sheet of cortex into a skull, with about 16 billion neurons in it.' },
      {
        say: 'Start at the surface. The cortex is the folded outer layer, where most thinking happens. Four lobes on each side.',
        board: {
          title: 'The four lobes',
          lines: [
            'Frontal: planning, judgment, movement, speech output',
            'Parietal: touch, body position, spatial attention',
            'Temporal: hearing, language understanding, memory',
            'Occipital: vision, at the back of the head',
            'Motor strip (frontal) and touch strip (parietal) map the body',
          ],
        },
      },
      { say: 'Two language areas to know. Broca’s area, in the left frontal lobe, helps produce speech. Wernicke’s, in the left temporal lobe, helps understand it.' },
      { say: 'Damage to Broca’s area leaves understanding intact but speech halting. Damage to Wernicke’s leaves fluent speech that makes little sense.' },
      {
        say: 'Now deeper, under the cortex. These structures are small, but each has a clear role.',
        board: {
          title: 'Deeper structures',
          lines: [
            'Thalamus: relay station for most senses',
            'Hypothalamus: hunger, thirst, temperature, runs the pituitary',
            'Hippocampus: forms new lasting memories',
            'Amygdala: emotional learning, especially fear',
            'Cerebellum and brainstem: balance, timing; breathing, heartbeat',
          ],
        },
      },
      {
        check: {
          ask: 'After a stroke, a woman understands everything and knows what she wants to say, but speaks in short, halting words. Which area was likely damaged?',
          replies: [
            'Wernicke’s area, in the temporal lobe',
            'The occipital lobe',
            'The cerebellum',
            'Broca’s area, in the frontal lobe',
          ],
          right: 3,
          why: 'Halting, effortful speech with good understanding points to Broca’s area. Wernicke’s damage produces fluent but meaningless speech with poor understanding.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The brain model, lobe by lobe',
          at: 0,
          intro: 'Come to the demonstration table. The brain model comes apart. We will match each piece to its job, and try a case.',
          steps: [
            {
              do: 'Lift off the left side of the model',
              see: 'Underneath you see the folds of the cortex in four colors: frontal at the front, parietal on top and behind, temporal along the side, occipital at the back.',
            },
            {
              do: 'Point to where vision begins',
              ask: 'A patient has damage at the very back of the brain and is blind, though her eyes are healthy. Which lobe?',
              replies: ['Occipital', 'Frontal', 'Temporal'],
              right: 0,
              why: 'The occipital lobe, at the back, processes visual input. Her eyes work but the signal cannot be interpreted, which can leave a person cortically blind.',
            },
            {
              do: 'Lift out the hippocampus',
              see: 'It is a curved structure deep in the temporal lobe, shaped like a seahorse. It is how new events become lasting memories. People with severe damage there can recall old events but struggle to make new memories.',
            },
            {
              do: 'Find the amygdala next to it',
              ask: 'A person with damage to the amygdala may show less of what?',
              replies: ['Fear learning and emotional reactions', 'Balance and coordination', 'Understanding of speech'],
              right: 0,
              why: 'The amygdala links experience to emotion, especially fear. Damage can dull fear learning and the response to emotional events. Balance is the cerebellum’s work, and speech understanding is Wernicke’s.',
            },
            {
              do: 'Look at the bridge between the halves',
              see: 'A thick band of about 200 million fibers, the corpus callosum, connects the left and right hemispheres. It lets them share what each knows.',
            },
          ],
          record: 'In your own words: which structure would you most like to know more about, and why?',
          after: 'Now you can read a scan report or a news story about the brain without being lost.',
        },
      },
      {
        say: 'That bridge was cut in some patients with severe epilepsy. Roger Sperry and Michael Gazzaniga studied them, with strange results.',
        board: {
          title: 'Split-brain studies',
          lines: [
            'Cut the corpus callosum: the hemispheres cannot talk',
            'Left visual field goes to the RIGHT hemisphere',
            'Language mostly lives in the LEFT hemisphere',
            'Show an object to the left field: he cannot name it',
            'but the left hand can point to it',
          ],
        },
      },
      { say: 'The right hemisphere saw the object but has little speech, so he could not name it. Yet his left hand, run by that side, picked it out.' },
      { say: 'Beware the myth of "left-brain" logical people and "right-brain" creative ones. Both sides work together in nearly everything.' },
      {
        say: 'How do we know any of this? Each tool shows something different. None shows everything.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'Lesion study: what is lost when a part is damaged',
            'EEG: electrical activity at the scalp; fast, but fuzzy on where',
            'fMRI: blood-oxygen changes; shows where, slower in time',
            'PET: a tracer shows activity or chemistry',
            'TMS: a magnetic pulse briefly disrupts one region',
          ],
        },
      },
      {
        check: {
          ask: 'A researcher wants to know exactly when, to the millisecond, the brain responds to a sound. Which tool is the best fit?',
          replies: [
            'fMRI, because it shows the exact place',
            'A lesion study',
            'EEG, because it tracks activity in milliseconds',
            'PET, because it uses a tracer',
          ],
          right: 2,
          why: 'EEG records electrical activity in real time, so it is best for timing. fMRI sees location well, but blood flow takes seconds to change, so its timing is coarse.',
        },
      },
      { say: 'And remember that a scan shows activity, not thoughts. A bright spot means a region was busier. It does not mean "this is where love lives."' },
      {
        solve: {
          title: 'The brain’s energy bill',
          prompt: 'A person uses 2,000 Calories a day, and the brain uses about 20 percent of that. About how many Calories a day does the brain use?',
          answer: 400,
          unit: 'Calories',
          hints: [
            'Twenty percent is 0.20.',
            'Multiply 2,000 by 0.20.',
          ],
          solution: '20 percent of 2,000 is 0.20 × 2,000 = 400 Calories a day. That is about two percent of your body weight using a fifth of your energy.',
          after: 'Four hundred Calories. Thinking is expensive, even sitting still.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did the split-brain studies show, and what do they not show?',
          look: ['hemisphere', 'language', 'left', 'right', 'corpus callosum', 'myth'],
          model: 'When the link between the two hemispheres was cut, a patient could not name an object shown only to the right hemisphere, because language is mostly on the left, but his left hand could pick it out. It does not show people are "left-brained" or "right-brained": in normal brains both sides share everything.',
        },
      },
    ],
    recap: [
      'The cortex has four lobes: frontal (planning, movement), parietal (touch, space), temporal (hearing, language, memory) and occipital (vision).',
      'Deeper structures have clear jobs: thalamus relays, hypothalamus regulates drives, hippocampus makes memories, amygdala fear, cerebellum balance.',
      'Split-brain patients showed that language is mostly left-sided and that the hemispheres share information through the corpus callosum.',
      'Lesions, EEG, fMRI, PET and TMS each show something different, such as when or where, and none reads thoughts.',
    ],
    words: [
      { term: 'cortex', means: 'the folded outer layer of the brain, where most thinking happens' },
      { term: 'hippocampus', means: 'a structure that forms new lasting memories' },
      { term: 'amygdala', means: 'a structure involved in emotion, especially fear' },
      { term: 'hypothalamus', means: 'a structure regulating hunger, thirst, temperature and hormones' },
      { term: 'cerebellum', means: 'a structure for balance, coordination and timing' },
      { term: 'corpus callosum', means: 'the band of fibers linking the two hemispheres' },
      { term: 'fMRI', means: 'a scan that shows brain activity through blood-oxygen changes' },
      { term: 'EEG', means: 'a recording of the brain’s electrical activity from the scalp' },
    ],
    homework: {
      deed: 'Make a one-page map of the brain from memory',
      how: 'Draw a side view of the brain. Label the four lobes and the cerebellum, then add the hippocampus, amygdala, thalamus and hypothalamus inside. Beside each, write its job in five words or fewer. Check against a textbook or your notes, and circle anything you got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy303-3',
    title: 'Hormones, sleep and stress',
    minutes: 14,
    goals: [
      'Tell hormones from neurotransmitters and name the main glands and hormones',
      'Describe the stress response and what chronic stress does',
      'Describe the stages of sleep and what the body needs from it',
    ],
    steps: [
      {
        say: 'So far the nervous system, fast and electrical. Now the body’s slower messengers, and two things you live with every day: stress and sleep.',
        board: {
          title: 'PSY 303 · Lesson 3: Hormones, sleep, stress',
          lines: [
            'Hormones: the slow, long-lasting messengers',
            'The stress response',
            'The stages of sleep',
            'What sleep and stress do to the brain',
          ],
        },
      },
      { say: 'The endocrine system is a set of glands that release hormones into the blood. They travel everywhere, but only cells with the right receptor respond.' },
      {
        say: 'Compare the two systems. A neurotransmitter works in milliseconds across one tiny gap. A hormone takes seconds to hours, and can last longer.',
        board: {
          title: 'Hormones and the glands',
          lines: [
            'Pituitary: the "master gland," steered by the hypothalamus',
            'Adrenals: adrenaline (fast) and cortisol (slower stress)',
            'Pancreas: insulin, which handles blood sugar',
            'Pineal: melatonin, which signals night',
            'Ghrelin signals hunger; leptin signals fullness',
          ],
        },
      },
      { say: 'Now stress. A car swerves at you. Within a second your heart pounds, you breathe faster and your muscles tense. That is fight or flight.' },
      {
        say: 'Two systems fire. A fast one: the sympathetic nerves tell the adrenal glands to release adrenaline. A slower one, the HPA axis, builds up cortisol.',
        board: {
          title: 'The stress response',
          lines: [
            'Fast: sympathetic nerves, adrenaline. Seconds.',
            'Slower: the HPA axis, a chain of three steps:',
            'Hypothalamus signals the Pituitary, which signals the',
            'Adrenal glands, which release cortisol. Minutes.',
            'Cortisol frees up energy; a feedback loop shuts it off',
          ],
        },
      },
      { say: 'Hans Selye described stages: alarm, resistance and, if it never ends, exhaustion. Short bursts of stress are normal. Constant stress is the problem.' },
      {
        check: {
          ask: 'A student has been under heavy stress for months and gets sick more often. Which statement fits best?',
          replies: [
            'Stress hormones are always harmful, even briefly',
            'Chronic stress keeps cortisol high, which can weaken immunity and wear on the body',
            'Her immune system grew stronger from the practice',
            'Stress affects only the mind, not the body',
          ],
          right: 1,
          why: 'Short stress helps, but a response that never switches off wears on the body. Long-term high cortisol is linked to weaker immune defenses and other health costs.',
        },
      },
      { say: 'Cortisol also runs a daily rhythm. It is naturally highest in the first hour after waking and lowest around midnight. It is part of how you wake up.' },
      { say: 'And now sleep. It is not a switch-off. The brain stays busy, and the body repairs itself, so the night has structure.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reading a night of sleep',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has a volunteer’s sleep recording on the monitor. We will read the brain waves together.',
          steps: [
            {
              do: 'Look at the volunteer before she sleeps',
              see: 'She lies awake, eyes closed, relaxed. The trace shows steady, medium-sized waves, called alpha waves, typical of relaxed wakefulness.',
            },
            {
              do: 'Read the first hour',
              see: 'The waves slow, then you see short bursts called sleep spindles in light sleep. Later, big slow waves, delta waves, fill the trace. That is deep sleep, the hardest to wake from.',
            },
            {
              do: 'Identify the deep stage',
              ask: 'The trace shows tall, slow waves. Which stage is this?',
              replies: [
                'Deep sleep (slow-wave sleep)',
                'REM sleep',
                'Relaxed wakefulness',
              ],
              right: 0,
              why: 'Slow, large delta waves mark deep, slow-wave sleep, which is most common early in the night. REM looks like waking, with fast, small waves.',
            },
            {
              do: 'Find the REM period',
              see: 'About 90 minutes in, the trace turns fast and small, like waking. Tomas points to the eye monitor: the eyes dart back and forth. Her body, though, is almost completely still.',
            },
            {
              do: 'Explain the stillness',
              ask: 'Why does the body lie still during REM, when the brain looks nearly awake?',
              replies: [
                'The brain actively blocks muscle movement, so dreams are not acted out',
                'The muscles are exhausted',
                'The volunteer is awake',
              ],
              right: 0,
              why: 'In REM the brainstem switches off most muscle control. This paralysis keeps a dreamer from acting out dreams. When it fails, some people do act them out, which is a disorder.',
            },
          ],
          record: 'In your own words: how would you tell deep sleep from REM on a recording?',
          after: 'That is a hypnogram in the making: wake, light, deep, REM, repeated through the night.',
        },
      },
      {
        say: 'Now put the night together. We cycle through stages roughly every 90 minutes, four or five times a night. The mix shifts as the night goes on.',
        board: {
          title: 'A night of sleep',
          lines: [
            'Light sleep (N1, N2): about half the night',
            'Deep sleep (N3): most in the first half',
            'REM: shorter early, longer toward morning',
            'One cycle: about 90 minutes',
            'Adults need 7 or more hours; teens about 8 to 10',
          ],
        },
      },
      {
        solve: {
          title: 'Counting cycles',
          prompt: 'Maya falls asleep at 11:00 PM and wakes at 6:30 AM. A sleep cycle is about 90 minutes. About how many full cycles did she complete?',
          answer: 5,
          unit: 'cycles',
          hints: [
            '11:00 PM to 6:30 AM is 7 hours 30 minutes. How many minutes?',
            '450 minutes ÷ 90 minutes per cycle.',
          ],
          solution: '7.5 hours is 450 minutes, and 450 ÷ 90 = 5. She completed about 5 cycles. Real cycles vary from about 80 to 100 minutes, so this is an estimate.',
          after: 'Five cycles, and a decent night, over the 7-hour mark.',
        },
      },
      { say: 'Sleep also builds memory. In deep sleep the brain replays the day’s learning, and people recall more after a night of sleep than after a day awake.' },
      { say: 'Stress reaches the brain too. High cortisol over years is linked to a smaller hippocampus and weaker memory, though cause is hard to prove.' },
      { say: 'Two clocks run sleep. Sleep pressure: the longer you are awake, the stronger the urge. And your circadian rhythm, a roughly 24-hour body clock.' },
      { say: 'The clock sits in the hypothalamus and reads light from the eyes. Bright evening light delays melatonin, so late screens can push sleep later.' },
      { say: 'Teens’ clocks run later. Many are not sleepy until late, yet need 8 to 10 hours. It is biology as much as habit.' },
      {
        check: {
          ask: 'Sam sleeps four hours on weeknights and ten on weekends, and says that evens it out. What does the biology suggest?',
          replies: [
            'He has fully made up the debt, so it is fine',
            'Sleep loss builds up, and a weekend only partly repays it; steady sleep is better',
            'Four hours is plenty for adults',
            'Weekend sleep makes him need less on weekdays',
          ],
          right: 1,
          why: 'Missed sleep affects attention and mood in the meantime, and a long weekend only partly repairs the damage. A regular schedule of enough hours serves the brain better than swings.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how the stress response works, from the first second to the cortisol.',
          look: ['sympathetic', 'adrenaline', 'hypothalamus', 'pituitary', 'adrenal', 'cortisol'],
          model: 'First, the sympathetic nerves tell the adrenals to release adrenaline, so the heart speeds up within seconds. Then the hypothalamus signals the pituitary, which signals the adrenals to release cortisol over minutes. Cortisol frees energy, and a feedback loop shuts it down.',
        },
      },
    ],
    recap: [
      'Hormones travel in the blood, so they are slower than neurotransmitters but last longer. Each gland has a clear job.',
      'Stress starts fast with adrenaline, then the HPA axis (hypothalamus, pituitary, adrenals) adds cortisol. Chronic stress wears on body and brain.',
      'Sleep runs in cycles of about 90 minutes: light, deep, REM. Deep sleep is more common early, REM later. Sleep helps build memory.',
      'Adults need 7 or more hours, teens 8 to 10. Light, sleep pressure and the body clock set when you can sleep.',
    ],
    words: [
      { term: 'hormone', means: 'a chemical released into the blood that acts on distant cells' },
      { term: 'cortisol', means: 'the main stress hormone, which frees up energy' },
      { term: 'HPA axis', means: 'hypothalamus, pituitary, adrenals: the slow stress chain' },
      { term: 'circadian rhythm', means: 'the body’s roughly 24-hour clock' },
      { term: 'melatonin', means: 'a hormone released at night that signals sleep' },
      { term: 'REM sleep', means: 'sleep with fast eye movements, vivid dreams and a still body' },
      { term: 'slow-wave sleep', means: 'deep sleep marked by large, slow brain waves' },
    ],
    homework: {
      deed: 'Keep a seven-night sleep log',
      how: 'Each morning, write when you went to bed, about when you fell asleep, when you woke, and how rested you feel from 1 to 5. After seven nights, work out your average hours and compare it to the 7-plus hours adults need. Write two sentences on the pattern, and one change to try.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy303-4',
    title: 'Drugs, injury and the changing brain',
    minutes: 14,
    goals: [
      'Explain agonists and antagonists, and how common drugs act on synapses',
      'Describe tolerance, dependence and the brain’s reward pathway',
      'Explain how the brain changes after injury and with experience',
    ],
    steps: [
      {
        say: 'Last time: stress and sleep. Today, ways the brain gets changed: from outside by drugs and injury, and from inside by experience.',
        board: {
          title: 'PSY 303 · Lesson 4: Drugs, injury, change',
          lines: [
            'How a drug acts on a synapse',
            'Tolerance, dependence and reward',
            'Injury: concussion and stroke',
            'Plasticity: the brain keeps changing',
          ],
        },
      },
      { say: 'This is biology, not judgment. Medicines and street drugs work the same way. The dose, the purpose and the person make the difference.' },
      {
        say: 'Almost every drug changes a synapse. It either copies a neurotransmitter, blocks it, or changes how it is released or cleared.',
        board: {
          title: 'How drugs act',
          lines: [
            'Agonist: mimics or boosts a neurotransmitter',
            'Antagonist: blocks the receptor or the transmitter',
            'Reuptake blocker: keeps it in the gap longer',
            'Opioids: fit endorphin receptors (pain relief)',
            'Alcohol: boosts GABA and dampens glutamate',
          ],
        },
      },
      { say: 'Take caffeine. It blocks receptors for adenosine, a chemical that builds up while you are awake and makes you sleepy. It hides tiredness.' },
      { say: 'Cocaine blocks dopamine reuptake, so dopamine piles up. Nicotine fits acetylcholine receptors. Opioids fit endorphin receptors and can slow breathing.' },
      {
        check: {
          ask: 'A drug fits a receptor perfectly but does not activate it, and it keeps the real neurotransmitter from binding. What is it?',
          replies: [
            'An agonist',
            'A reuptake blocker',
            'A hormone',
            'An antagonist',
          ],
          right: 3,
          why: 'An antagonist occupies the receptor and blocks the natural chemical. An agonist would activate it. Naloxone, which reverses opioid overdoses, is an antagonist at the opioid receptor.',
        },
      },
      { say: 'SSRIs, a kind of antidepressant, block serotonin reuptake. Mood effects take weeks, not hours. Never stop one suddenly. Talk to a prescriber.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Lock and key at the synapse',
          at: 0,
          intro: 'Come to the demonstration table. A model synapse has keys and locks. We will see how a drug changes the signal.',
          steps: [
            {
              do: 'Release the natural key',
              see: 'You drop a dopamine key into the gap, and it fits the receptor lock. The light on the receiving side switches on. That is a normal signal.',
            },
            {
              do: 'Add a reuptake blocker',
              see: 'You close the little pump that takes keys back. The keys stay in the gap and keep turning locks, and the light stays on longer and brighter.',
            },
            {
              do: 'Predict the effect',
              ask: 'The pump is blocked and keys stay in the gap. What happens to the signal?',
              replies: ['It is stronger and lasts longer', 'It is weaker', 'It stops entirely'],
              right: 0,
              why: 'The transmitter keeps binding receptors, so the signal is stronger and longer. That is how cocaine, and some antidepressants for serotonin, change a synapse.',
            },
            {
              do: 'Add a look-alike key that does not turn',
              see: 'A copy fits the lock but cannot turn it. It blocks the real key. The light on the receiving side stays dim, however many real keys drop in.',
            },
            {
              do: 'Name the look-alike',
              ask: 'The copy fits the lock but does nothing, and blocks the real key. What kind of drug is it?',
              replies: ['Antagonist', 'Agonist', 'Reuptake blocker'],
              right: 0,
              why: 'It occupies the receptor and blocks the natural chemical without activating it, which is the definition of an antagonist. Naloxone does this at opioid receptors and can reverse an overdose.',
            },
          ],
          record: 'In your own words: what is the difference between an agonist and an antagonist?',
          after: 'Almost every drug story is a lock and key story. Now you can follow the pharmacology.',
        },
      },
      {
        say: 'With repeated use, the brain adapts. It makes fewer receptors or less transmitter. The same dose then does less. That is tolerance.',
        board: {
          title: 'Tolerance, dependence, addiction',
          lines: [
            'Tolerance: the same dose does less over time',
            'Dependence: the body adapts, so stopping causes withdrawal',
            'Addiction: compulsive use despite harm',
            'Reward path: dopamine, midbrain (VTA) to nucleus accumbens',
            'Addiction is a treatable condition, not a moral failing',
          ],
        },
      },
      { say: 'The reward pathway evolved to push us toward food and company. Many drugs hijack it. Treatment and support work better than shame.' },
      {
        solve: {
          title: 'How much caffeine is left?',
          prompt: 'You drink 200 mg of caffeine at 2 PM. Its half-life is about 5 hours. How many mg remain at midnight, 10 hours later?',
          answer: 50,
          unit: 'mg',
          hints: [
            'Half-life means the amount halves every 5 hours.',
            '10 hours is two half-lives: 200 → 100 → 50.',
          ],
          solution: 'Two half-lives pass in 10 hours: 200 ÷ 2 = 100 after 5 hours, then 100 ÷ 2 = 50 after 10. Half-lives vary from person to person, roughly 3 to 7 hours.',
          after: 'Fifty milligrams still on board at midnight. That is why an afternoon coffee can cost sleep.',
        },
      },
      {
        say: 'Now injury. A concussion is a mild brain injury from a blow or jolt. A stroke is a blocked or burst blood vessel that starves a region of oxygen.',
        board: {
          title: 'Brain injury',
          lines: [
            'Concussion: a blow or jolt; headache, confusion, memory gaps',
            'Needs brief rest, then a gradual return; see a doctor',
            'Stroke: most are a blocked vessel; the rest, a bleed',
            'FAST: Face drooping, Arm weak, Speech slurred, Time: call 911',
            'Fast treatment saves brain tissue',
          ],
        },
      },
      { say: 'Neurons in the brain and spinal cord regrow poorly. But the brain does not just accept loss. It rewires, and that is the good news.' },
      { say: 'Plasticity is the brain’s ability to change its connections with use. After a stroke, nearby areas can take over, helped by rehab and practice.' },
      { say: 'Experience reshapes it too. Eleanor Maguire found London taxi drivers had a larger back hippocampus, larger with more years on the job.' },
      {
        check: {
          ask: 'After a stroke hits the arm area of her motor cortex, a patient slowly regains the arm after months of therapy. What best explains this?',
          replies: [
            'The dead neurons all regrew',
            'Plasticity: nearby areas rewired to take over, strengthened by practice',
            'The arm never needed the brain',
            'The stroke had not happened',
          ],
          right: 1,
          why: 'Lost neurons mostly do not return, but connections in nearby regions strengthen and take on the job, especially with repeated practice. That is plasticity.',
        },
      },
      {
        note: {
          prompt: 'Write one way your own habits (sleep, caffeine, practice, exercise) are shaping your brain, and one change you could try.',
          example: 'I drink coffee at 4 PM, which probably costs me sleep. I will try stopping by noon for a week and notice how I feel.',
        },
      },
    ],
    recap: [
      'Drugs work at synapses: agonists activate receptors, antagonists block them, and reuptake blockers keep a transmitter active longer.',
      'The brain adapts to repeated drug use: tolerance, dependence and withdrawal. The reward pathway runs on dopamine, and addiction is treatable.',
      'A concussion is a mild brain injury needing rest and care. A stroke is a blocked or burst vessel: know FAST and call for help (911 in the U.S.).',
      'Plasticity lets nearby areas take over after injury, and lets experience reshape the brain, as with London taxi drivers.',
    ],
    words: [
      { term: 'agonist', means: 'a drug that activates a receptor or boosts a transmitter' },
      { term: 'antagonist', means: 'a drug that blocks a receptor or a transmitter' },
      { term: 'tolerance', means: 'needing more of a drug for the same effect' },
      { term: 'dependence', means: 'the body’s adaptation, so stopping causes withdrawal' },
      { term: 'addiction', means: 'compulsive use despite harm' },
      { term: 'concussion', means: 'a mild brain injury from a blow or jolt' },
      { term: 'stroke', means: 'loss of blood flow to part of the brain' },
      { term: 'plasticity', means: 'the brain’s ability to change its connections' },
    ],
    homework: {
      deed: 'Map one day of your caffeine and its half-life',
      how: 'For one day, write every caffeinated drink, its time and rough milligrams (a cup of coffee is about 95 mg, tea about 30 to 50, a can of cola about 30 to 40). Use a 5-hour half-life to work out about how much remains at bedtime. Note whether it matches how you slept. Adults are generally advised to stay under about 400 mg a day.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A neuron is stimulated twice as strongly as before. What is the most likely change in its output?',
    replies: [
      'Each action potential is twice as large',
      'It fires more often, with action potentials of the same size',
      'It stops firing to protect itself',
      'It sends its signal in the other direction',
    ],
    right: 1,
    why: 'Action potentials are all or none, so each pulse is the same size. A stronger stimulus is coded by firing rate, and by how many neurons fire.',
  },
  {
    ask: 'The doctor taps a patient’s knee and the leg kicks at once. Why is the response so fast?',
    replies: [
      'The brain reacts faster than usual',
      'The muscle moves before the nerve signal',
      'A short circuit through the spinal cord skips the brain',
      'Every neuron in the body fires',
    ],
    right: 2,
    why: 'A reflex runs sensory neuron, one synapse in the spinal cord, motor neuron. The short loop does not wait for the brain, which learns of the tap afterward.',
  },
  {
    ask: 'A drug stops neurons from taking serotonin back from the synapse. What will happen to serotonin’s effect on the next cell?',
    replies: [
      'It will be stronger and last longer',
      'It will be weaker',
      'It will stop',
      'It will turn into dopamine',
    ],
    right: 0,
    why: 'With reuptake blocked, serotonin stays in the gap, keeps binding receptors and acts more strongly. This is how SSRIs work.',
  },
  {
    ask: 'After a head injury, a man can see, hear and move normally, but he cannot form new memories of events. Which structure was likely harmed?',
    replies: [
      'The occipital lobe',
      'The cerebellum',
      'The hippocampus',
      'The corpus callosum',
    ],
    right: 2,
    why: 'The hippocampus turns new experiences into lasting memories. Damage there leaves old memories and basic abilities, but blocks new ones. The occipital lobe is vision, and the cerebellum is balance.',
  },
  {
    ask: 'In a split-brain study, a picture of a key is flashed only to a patient’s left visual field. What is most likely?',
    replies: [
      'He says "key" at once, and his left hand finds it',
      'He cannot say what he saw, but his left hand can pick out a key',
      'He sees nothing at all',
      'He says "key" but cannot point to it',
    ],
    right: 1,
    why: 'The left visual field goes to the right hemisphere, which has little speech. With the corpus callosum cut, the left hemisphere cannot tell. The right hemisphere still guides the left hand.',
  },
  {
    ask: 'A researcher needs to know where in the brain activity rises during a math task, and can wait a few seconds for each reading. Which tool fits best?',
    replies: [
      'fMRI, for its location detail',
      'EEG, for its millisecond timing',
      'A lesion study, for its precision',
      'A reflex test, for its simplicity',
    ],
    right: 0,
    why: 'fMRI maps where blood-oxygen changes occur, and good place detail is its strength. EEG is better for timing, but it cannot say exactly where.',
  },
  {
    ask: 'Within a second of a near-miss in traffic, a driver’s heart is racing. Which system is mostly responsible for this first, fast response?',
    replies: [
      'The slow cortisol-releasing HPA axis',
      'The sleep system',
      'The pineal gland and melatonin',
      'The sympathetic nerves and adrenaline',
    ],
    right: 3,
    why: 'Sympathetic nerves and adrenaline act in seconds. The HPA axis and cortisol come later, over minutes, and sustain the response.',
  },
  {
    ask: 'On a sleep recording, the traces are fast and small, the eyes dart, and the body is almost still. Which stage is this?',
    replies: [
      'Deep slow-wave sleep',
      'Relaxed wakefulness',
      'Stage N1, the lightest sleep',
      'REM sleep',
    ],
    right: 3,
    why: 'Fast, small waves, darting eyes and a body held still are the mark of REM. Deep sleep shows large, slow delta waves.',
  },
  {
    ask: 'A student drinks 160 mg of caffeine at 3 PM. With a half-life of 5 hours, about how much is left at 1 AM?',
    replies: [
      '40 mg',
      '80 mg',
      '20 mg',
      '0 mg',
    ],
    right: 0,
    why: 'From 3 PM to 1 AM is 10 hours, which is two half-lives: 160, then 80, then 40 mg. The caffeine is not gone, and it can still disturb sleep.',
  },
  {
    ask: 'After a stroke in the movement region, a patient regains use of a hand over months of therapy. Which idea explains it best?',
    replies: [
      'The lost neurons grew back to their old state',
      'The stroke was never really there',
      'Other brain areas rewired to take over, strengthened by practice',
      'The hand no longer needed the brain',
    ],
    right: 2,
    why: 'Neurons in the brain regrow poorly, but plasticity lets nearby regions take over a function, and repeated practice strengthens the new connections.',
  },
];
