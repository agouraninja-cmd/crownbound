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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'psy303-5',
    title: 'Will the neuron fire? Working it out',
    minutes: 12,
    goals: [
      'Add excitatory and inhibitory inputs and judge whether a neuron reaches threshold',
      'Tell spatial summation from temporal summation',
      'Catch the common mistakes in a summation problem',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned that a neuron adds up its inputs. Today you do the adding, the way a researcher checks a model.',
        board: {
          title: 'PSY 303 · Lesson 5: Will it fire?',
          lines: [
            'Add the inputs that arrive together',
            'Compare the total to threshold',
            'Two kinds of summation',
            'Mistakes to catch in your own work',
          ],
        },
      },
      { say: 'Remember the numbers. Rest is about −70 millivolts, and threshold is about −55. The neuron needs a push of 15 millivolts to fire.' },
      {
        say: 'Excitatory inputs push the voltage up. Inhibitory inputs push it down. The cell body adds them all, and the sum decides.',
        board: {
          title: 'The rule',
          lines: [
            'Start at rest: −70 mV',
            'Each excitatory input adds. Each inhibitory one subtracts.',
            'Add up everything that arrives together',
            'At −55 mV or higher: the neuron fires',
            'Below −55 mV: no action potential at all',
          ],
        },
      },
      { say: 'Real inputs vary in size. To practice the logic we will use simple numbers: each excitatory input is +4 millivolts, each inhibitory one is −3.' },
      {
        say: 'Worked case. Five excitatory inputs and one inhibitory arrive together. Five times 4 is +20. One times −3 is −3. The net push is +17.',
        board: {
          title: 'Worked case: 5 excitatory, 1 inhibitory',
          lines: [
            '5 × (+4) = +20 mV',
            '1 × (−3) = −3 mV',
            'Net change: +17 mV',
            'Voltage: −70 + 17 = −53 mV',
            '−53 is above −55, so it fires',
          ],
        },
      },
      {
        check: {
          ask: 'Four excitatory inputs (+4 each) and two inhibitory inputs (−3 each) arrive together. Does the neuron fire?',
          replies: [
            'Yes: 4 × 4 = 16, which is more than 15',
            'No: the net is +10, so the voltage is −60, short of −55',
            'Yes: any excitatory input makes it fire',
            'No: inhibitory inputs always win',
          ],
          right: 1,
          why: 'Four times +4 is +16, two times −3 is −6, so the net is +10. The voltage is −70 + 10 = −60 mV. That is 5 mV short of threshold, so there is no pulse.',
        },
      },
      { say: 'Timing matters too. Each input fades within a few milliseconds, so inputs only add if they arrive close together.' },
      {
        say: 'There are two ways to arrive together. Many synapses can fire at once, or one synapse can fire again and again in quick succession.',
        board: {
          title: 'Two kinds of summation',
          lines: [
            'Spatial: many different synapses active at once',
            'Temporal: one synapse firing in rapid bursts',
            'Both add up in the cell body',
            'Spread them far apart in time and the sum is lost',
          ],
        },
      },
      {
        solve: {
          title: 'How far from threshold?',
          prompt: 'Three excitatory inputs (+4 mV each) and one inhibitory input (−3 mV) arrive together at a neuron at rest (−70 mV). How many millivolts is it below threshold (−55 mV)?',
          answer: 6,
          unit: 'mV',
          hints: [
            'Net change: 3 × 4 = 12, then 12 − 3 = 9.',
            'The voltage is −70 + 9 = −61 mV. How far is that below −55?',
          ],
          solution: 'Net = 12 − 3 = +9 mV, so the voltage is −61 mV. Threshold is −55, so it is 6 mV short. It will not fire.',
          after: 'Six short. Two more excitatory inputs would have done it.',
        },
      },
      {
        say: 'Now the mistakes people really make. Most come from skipping a step, so name them and you will catch them.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Forgetting inhibitory inputs SUBTRACT',
            'Comparing the net change to −55 instead of the voltage',
            'Starting from 0 instead of −70',
            'Thinking a bigger total makes a bigger pulse',
            'Counting inputs that arrived seconds apart',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The input board',
          at: 0,
          intro: 'Come to the demonstration table. The model neuron has pegs for inputs, a voltage dial and a lamp that lights when it fires.',
          steps: [
            {
              do: 'Plug in 5 red (excitatory) and 2 blue pegs',
              ask: 'Red pegs add 4 mV, blue pegs subtract 3 mV. Starting at −70, what will the dial read?',
              replies: ['−56 mV, and the lamp stays dark', '−52 mV, and the lamp lights', '−46 mV, and the lamp lights'],
              right: 0,
              why: 'Five reds are +20 and two blues are −6, a net of +14. That gives −56 mV, just 1 mV short of −55. The lamp stays dark.',
            },
            {
              do: 'Add one more red peg',
              see: 'The dial climbs to −52 mV. The lamp flashes and the model records one pulse. One extra input crossed the line.',
            },
            {
              do: 'Pull one blue peg out',
              see: 'The dial reads −49 mV. The lamp still fires once, not twice as brightly. The pulse is the same size however far past threshold you go.',
            },
            {
              do: 'Send the same 6 red pegs one second apart',
              ask: 'Each input fades in milliseconds. When they come a second apart, what happens?',
              replies: ['Nothing adds up, and the lamp stays dark', 'They add up anyway', 'The lamp fires twice as hard'],
              right: 0,
              why: 'Each +4 mV bump fades before the next one comes, so the voltage never builds to −55. Summation needs inputs close together in time.',
            },
          ],
          record: 'In your own words: what two things decide whether the model neuron fires?',
          after: 'The size of the push and its timing. Real neurons do this thousands of times a second.',
        },
      },
      { say: 'Inhibition matters as much as excitation. Without enough of it, neurons can fire in runaway bursts, which is part of what happens in a seizure.' },
      {
        check: {
          ask: 'A student gets a net push of +25 mV and says the pulse will be bigger than +15 would have made it. What is wrong?',
          replies: [
            'Nothing. A bigger push makes a bigger pulse',
            'Action potentials are all or none, so both give the same pulse',
            'The pulse gets smaller with a bigger push',
            'Neurons only fire for pushes of exactly 15 mV',
          ],
          right: 1,
          why: 'Past threshold the pulse is all or none. A larger push can make the neuron fire sooner or more often, but never bigger.',
        },
      },
      {
        explain: {
          ask: 'Explain why a neuron fires for one set of inputs but stays silent for another, using the words threshold, excitatory and inhibitory.',
          look: ['threshold', 'excitatory', 'inhibitory', 'add'],
          model: 'The neuron adds up all the inputs arriving together. Excitatory inputs push the voltage up and inhibitory ones push it down. If the total reaches threshold, about −55 mV, it fires. If not, nothing happens.',
        },
      },
      { say: 'Here is the habit that protects your work. Write the inputs, do the sum in two lines, then compare to threshold in words: fires, or short by how much.' },
      { say: 'Real neurons receive thousands of inputs from hundreds of cells. The cell body is doing this sum, all day, in every neuron you have.' },
      { say: 'Many drugs and diseases come down to this sum. Add excitation or remove inhibition and the neuron fires more. Do the opposite and it fires less.' },
    ],
    recap: [
      'To judge a neuron, start at −70, add each excitatory input, subtract each inhibitory one, and compare the voltage to −55.',
      'Spatial summation adds many synapses at once. Temporal summation adds one synapse firing in quick bursts. Inputs far apart in time do not add.',
      'Above threshold the pulse is all or none, so a bigger push does not make a bigger pulse.',
      'The usual mistakes are forgetting to subtract, starting from zero, and comparing the wrong number to threshold.',
    ],
    words: [
      { term: 'excitatory', means: 'an input that pushes a neuron closer to firing' },
      { term: 'inhibitory', means: 'an input that pushes a neuron further from firing' },
      { term: 'threshold', means: 'the voltage, about −55 mV, at which the neuron fires' },
      { term: 'spatial summation', means: 'adding inputs from many synapses at the same moment' },
      { term: 'temporal summation', means: 'adding rapid inputs from one synapse' },
    ],
    homework: {
      deed: 'Write and solve five summation problems on index cards',
      how: '1. Use +4 mV for each excitatory input and −3 mV for each inhibitory one, rest at −70 and threshold at −55. 2. On five cards, write a problem on the front (for example, 4 excitatory and 1 inhibitory) and the full working and answer on the back. 3. Make two of them fire, two not fire, and one that lands exactly 1 mV short. 4. Shuffle them a day later and solve them without looking. Keep the cards.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'psy303-6',
    title: 'Case files: from symptom to brain region',
    minutes: 13,
    goals: [
      'Use a three-question method to go from a symptom to a likely brain region',
      'Apply the rule that each hemisphere serves the opposite side of the body',
      'Say what a case alone can and cannot prove',
    ],
    steps: [
      {
        say: 'In unit one you learned what each region does. Now we run it backward, as a clinician does: from what a person cannot do to where the trouble is.',
        board: {
          title: 'PSY 303 · Lesson 6: Case files',
          lines: [
            'Three questions for every case',
            'Crossed wiring: left brain, right body',
            'Work two cases, then do your own',
            'What one case cannot prove',
          ],
        },
      },
      {
        say: 'Use three questions, always in this order. They keep you from jumping to a favorite answer.',
        board: {
          title: 'Three questions',
          lines: [
            '1. What exactly is lost or changed?',
            '2. Which region leans on that function?',
            '3. What else should I see if I am right?',
            'Then: what else could explain it?',
          ],
        },
      },
      { say: 'Practice is how this sticks. Say your reasoning out loud as you go, because the gaps show up fast when you have to explain each step.' },
      { say: 'One fact solves many cases. The wiring mostly crosses: the left hemisphere controls and feels the right side of the body, the right one the left.' },
      { say: 'Vision crosses in its own way. What you see in your right visual field, in both eyes, is processed by the left occipital lobe.' },
      {
        say: 'Worked case. A man, 52, has a stroke. Afterward he bumps into things on his right and cannot see anything to the right of center, in either eye.',
        board: {
          title: 'Worked case: the man who loses his right',
          lines: [
            '1. Lost: the right half of his visual world',
            '2. Right visual field goes to the LEFT occipital lobe',
            '3. Expect: normal speech, memory, movement',
            'Likely: damage to the left occipital lobe or its path',
            'Check: a doctor would test with scans and exams',
          ],
        },
      },
      {
        check: {
          ask: 'After a stroke, a woman has weak, clumsy movement of her left arm and leg. Where is the damage most likely?',
          replies: [
            'The left motor cortex',
            'The right side of the brain, in the movement area',
            'The cerebellum on the left only',
            'The occipital lobes',
          ],
          right: 1,
          why: 'The wiring crosses. Weakness on the left side of the body points to the right hemisphere’s motor areas. The left motor cortex would affect the right side.',
        },
      },
      { say: 'Another classic. After right parietal damage, some people ignore the left side of space and eat only the right half of the plate. It is neglect.' },
      { say: 'Neglect is not blindness. Their eyes work. The brain’s map of space, kept by the parietal lobe, has lost half its world.' },
      {
        lab: {
          title: 'Three case cards',
          at: 2,
          intro: 'Come to the testing table. There are three cards, each from a real kind of case. Work through them with the three questions.',
          steps: [
            {
              do: 'Read card A: planning and personality',
              see: 'After a fall, a man’s wife says he is impulsive and cannot plan his day. His speech, vision, movement and memory are normal. He used to be careful.',
            },
            {
              do: 'Name the region on card A',
              ask: 'Which region fits the changes in planning, judgment and impulse control?',
              replies: ['The frontal lobes', 'The occipital lobe', 'The cerebellum'],
              right: 0,
              why: 'Planning, judgment and impulse control lean on the frontal lobes, especially the front part. Vision, movement and memory would be hit by other regions.',
            },
            {
              do: 'Read card B: balance and aim',
              see: 'A woman sways when she walks. When she reaches for a cup, her hand overshoots and wobbles. Her understanding and speech are fine.',
            },
            {
              do: 'Name the region on card B',
              ask: 'Wobbly walking and poorly aimed reaching, with clear thinking. Which region?',
              replies: ['Wernicke’s area', 'The hippocampus', 'The cerebellum'],
              right: 2,
              why: 'The cerebellum coordinates balance and the timing of movement. Damage leaves clear thinking but clumsy, overshooting movement.',
            },
            {
              do: 'Read card C and ask what else could explain it',
              see: 'Card C: a man speaks fluently, but his sentences make no sense and he cannot follow a spoken instruction. The card notes: infection and drugs can also cause confusion.',
            },
          ],
          record: 'In your own words: for card C, which region is likely, and what else would a clinician rule out first?',
          after: 'Card C fits Wernicke’s area, but you also asked what else could explain it. That second question is what protects patients.',
        },
      },
      { say: 'Cases are also how neuroscience began. Doctors noticed patterns in injured patients long before scanners, and those patterns still guide research.' },
      { say: 'Notice the habit on card C: ask what else could cause the same symptoms. Drugs, infections and low blood sugar can all mimic brain damage.' },
      {
        say: 'Mistakes to watch for. They are tempting because they sound neat.',
        board: {
          title: 'Mistakes in localizing',
          lines: [
            'One region, one job: real jobs use many regions',
            'Forgetting the crossing (left brain, right body)',
            'Naming a region without asking what else fits',
            'Treating one case as proof of a rule',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says, "This patient cannot recognize faces, so one face center does it all, alone." What is the best reply?',
          replies: [
            'Correct: one symptom proves one center',
            'Faces probably use a network, and one case suggests a region without proving it',
            'Faces are handled by the cerebellum',
            'Brain damage never affects faces',
          ],
          right: 1,
          why: 'A lesion case is a clue. Complex abilities use networks, so a single case suggests where to look, and many cases plus other methods are needed to be sure.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own short case, no more than three sentences: a person, one symptom, and the region you think fits, with your three questions answered.',
          example: 'A woman cannot understand spoken words but sees fine. 1. Lost: understanding speech. 2. Left temporal lobe. 3. Expect fluent but odd speech.',
        },
      },
      { say: 'Remember the line between study and practice. You are learning to reason about cases. Telling a real person what is wrong with them is a doctor’s job.' },
    ],
    recap: [
      'Ask three questions in order: what is lost, which region leans on it, and what else should I see if I am right.',
      'The wiring mostly crosses: left hemisphere, right body, and the reverse. Each visual field goes to the opposite occipital lobe.',
      'Frontal damage can change planning and impulse control, parietal damage can cause neglect, and cerebellar damage makes movement clumsy.',
      'A case is a clue, not proof. Always ask what else could cause the same symptoms.',
    ],
    words: [
      { term: 'lesion', means: 'damaged brain tissue, from injury, stroke or disease' },
      { term: 'localization', means: 'working out which region a symptom comes from' },
      { term: 'neglect', means: 'ignoring one side of space after damage to the opposite parietal lobe' },
      { term: 'visual field', means: 'everything you can see to one side or the other of center' },
    ],
    homework: {
      deed: 'Make six case cards and quiz yourself on them',
      how: '1. On six index cards or a page, write a short case on one side (a person, one symptom, no more than two sentences), using the lobes, cerebellum, hippocampus and language areas. 2. On the back write the three-question answer and one other cause to rule out. 3. Include at least one case that tests the left-right crossing. 4. A day later, quiz yourself or a friend. This is for learning only: never use it to judge a real person’s health.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'psy303-7',
    title: 'Reading a night of sleep by the numbers',
    minutes: 13,
    goals: [
      'Work out sleep latency, time awake and sleep efficiency from a night’s log',
      'Read a hypnogram for cycles, deep sleep and REM',
      'Say what a phone or wristband can and cannot tell you about sleep',
    ],
    steps: [
      {
        say: 'You learned the stages of sleep. Now you measure a night the way a sleep clinic does, with a few numbers anyone can work out from a log.',
        board: {
          title: 'PSY 303 · Lesson 7: Sleep by the numbers',
          lines: [
            'Time in bed is not time asleep',
            'Latency, wake time, efficiency',
            'Reading a hypnogram',
            'How far to trust a tracker',
          ],
        },
      },
      {
        say: 'Four numbers describe most nights. Learn their names and you can read a clinic’s sleep report.',
        board: {
          title: 'The four numbers',
          lines: [
            'Time in bed: lights out to getting up',
            'Latency: minutes to fall asleep',
            'Awake in the night: total minutes awake after falling asleep',
            'Time asleep = time in bed − latency − awake',
            'Efficiency = time asleep ÷ time in bed × 100',
          ],
        },
      },
      { say: 'A sleep efficiency of about 85 percent or more is generally considered healthy. Lower numbers mean a lot of time in bed is spent awake.' },
      {
        say: 'Worked case. Lena is in bed from 11 PM to 7 AM, which is 480 minutes. She takes 30 minutes to fall asleep and is awake 42 minutes during the night.',
        board: {
          title: 'Worked case: Lena',
          lines: [
            'Time in bed: 8 h = 480 min',
            'Latency: 30 min. Awake in the night: 42 min',
            'Asleep: 480 − 30 − 42 = 408 min',
            'Efficiency: 408 ÷ 480 = 0.85',
            'About 85%: right at the healthy mark',
          ],
        },
      },
      {
        check: {
          ask: 'Raj is in bed 480 minutes but asleep only 360 minutes. What is his sleep efficiency?',
          replies: ['60%', '75%', '85%', '90%'],
          right: 1,
          why: '360 ÷ 480 is 0.75, so 75 percent. That is under the usual healthy mark of about 85, so a quarter of his time in bed was spent awake.',
        },
      },
      {
        solve: {
          title: 'Efficiency of a night',
          prompt: 'Mia is in bed from 10:30 PM to 6:30 AM. She falls asleep after 20 minutes and is awake a total of 28 minutes in the night. What is her sleep efficiency, in percent?',
          answer: 90,
          unit: '%',
          hints: [
            'Time in bed: 8 hours is 480 minutes.',
            'Asleep = 480 − 20 − 28 = 432 minutes. Now divide 432 by 480.',
          ],
          solution: 'Time asleep = 480 − 20 − 28 = 432 min. 432 ÷ 480 = 0.90, so 90 percent efficiency.',
          after: 'A solid night. Notice she spent 8 hours in bed but slept 7 hours 12 minutes.',
        },
      },
      { say: 'This is why time in bed misleads. Lying awake worrying counts toward the first number and not the second. The brain is not getting the sleep.' },
      { say: 'Clinics treat poor sleep partly by keeping the bed for sleep. If you lie awake a long while, get up, do something calm, and return when sleepy.' },
      {
        lab: {
          title: 'Reading a hypnogram',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has a volunteer’s whole night on the monitor as a hypnogram: stages up and down, time along the bottom.',
          steps: [
            {
              do: 'Find the first deep sleep',
              see: 'The line drops to the deep-sleep level about 30 to 45 minutes after sleep begins, and stays low for a while. Deep sleep comes early.',
            },
            {
              do: 'Count the cycles',
              ask: 'The line dips deep, rises to REM, then repeats. Between 11 PM and 7 AM, about how many cycles do you expect?',
              replies: ['Four or five', 'One or two', 'Eight or nine'],
              right: 0,
              why: 'A cycle is about 90 minutes, so eight hours gives roughly five. Real cycles run 80 to 100 minutes, so four or five is typical.',
            },
            {
              do: 'Compare early and late REM',
              see: 'The REM blocks near midnight are short. Those near morning run longer. Deep sleep shows the opposite: big early, small late.',
            },
            {
              do: 'Find the brief wake-ups',
              ask: 'The line pops up to "awake" for a minute or two a few times. Is this a problem?',
              replies: ['Usually no: brief wake-ups are normal and often forgotten', 'Yes: it means he never slept', 'Yes: it means he has a disease'],
              right: 0,
              why: 'Most healthy sleepers wake briefly several times a night and do not remember it. Long or frequent awake spells are what matter.',
            },
          ],
          record: 'In your own words: how does the mix of deep sleep and REM change from early night to morning?',
          after: 'Deep sleep first, REM later. If you cut a night short, you mostly lose REM.',
        },
      },
      { say: 'You can spot your own trend without a lab. Bedtime, wake time and how rested you felt are enough, if you write them down every day.' },
      { say: 'What about the phone or wristband that gives you a sleep score? They guess from movement and heart rate, and they are not brain recordings.' },
      { say: 'A steady wake time anchors the body clock. Getting up at about the same hour, even on weekends, tends to steady every number we just worked out.' },
      {
        say: 'Compare them with a lab recording. Lab sleep tests record brain waves, eye movement and muscle tone together.',
        board: {
          title: 'Trackers versus a sleep lab',
          lines: [
            'Lab test (polysomnography): brain waves, eyes, muscle',
            'Wearable: movement and heart rate, then a guess',
            'Wearables are fair for total sleep time',
            'They are poor at naming the stages',
            'A trend over weeks beats one night’s score',
          ],
        },
      },
      {
        check: {
          ask: 'A wristband says Kai got 55 minutes of deep sleep and 2 hours of REM last night. How much should he trust the stage numbers?',
          replies: [
            'Fully: they are as accurate as a sleep lab',
            'Loosely: wearables estimate stages from movement and heart rate',
            'Not at all: wearables cannot tell if you slept',
            'Only if he pays for the premium app',
          ],
          right: 1,
          why: 'Wearables guess stages from indirect signals and are weak at it. They do better at total sleep time. Treat stage numbers as rough and look at trends.',
        },
      },
      { say: 'Your need is personal. Most adults do best near 7 to 9 hours, so judge by how you feel by day, not by any single number.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Estimate last night in the four numbers: time in bed, latency, minutes awake, and the efficiency you get. Write the working.',
          example: 'In bed 11:15 PM to 7:00 AM = 465 min. Latency 25, awake 20. Asleep 420. 420 ÷ 465 = 90%.',
        },
      },
      { say: 'A word on real life. If sleep trouble lasts weeks, you are very sleepy by day, or you snore loudly with gasping, talk to a doctor.' },
    ],
    recap: [
      'Time asleep is time in bed minus latency minus time awake. Efficiency is time asleep divided by time in bed, times 100.',
      'About 85 percent or more is generally healthy. Lying awake in bed lowers it.',
      'A hypnogram shows about five cycles a night: deep sleep early, REM growing longer toward morning, and brief wake-ups that are normal.',
      'Wearables are fair at total sleep time and weak at stages. Watch trends, and see a doctor for lasting sleep problems.',
    ],
    words: [
      { term: 'sleep latency', means: 'the minutes it takes to fall asleep' },
      { term: 'sleep efficiency', means: 'the share of time in bed that is spent asleep' },
      { term: 'hypnogram', means: 'a chart of sleep stages across a night' },
      { term: 'polysomnography', means: 'a sleep-lab recording of brain waves, eyes, muscle and breathing' },
    ],
    homework: {
      deed: 'Work out your sleep efficiency for three nights',
      how: '1. For three nights, write down when you got in bed, about how long you took to fall asleep, how long you were awake in the night (a rough guess is fine), and when you got up. 2. Each morning, work out time asleep and efficiency with the formulas from today. 3. Write one sentence on whether the number matches how rested you felt. 4. If your numbers are low most nights, mention it to a doctor.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'psy303-8',
    title: 'Reading drug and brain claims critically',
    minutes: 13,
    goals: [
      'Ask the five questions that test a headline about the brain or a drug',
      'Explain why placebo groups and blinding matter',
      'Compare two group averages and judge how much to read into the gap',
    ],
    steps: [
      {
        say: 'Headlines love the brain: "This scan shows love," "This pill boosts memory." Today you learn to read those claims the way a scientist does.',
        board: {
          title: 'PSY 303 · Lesson 8: Reading the claim',
          lines: [
            'Five questions for any claim',
            'Placebos and blinding',
            'Comparing two group averages',
            'Correlation is not cause',
          ],
        },
      },
      {
        say: 'Keep five questions in your pocket. A claim that cannot answer them is only a headline.',
        board: {
          title: 'Five questions',
          lines: [
            '1. Compared with what? Was there a control group?',
            '2. How many people? Tiny groups mislead.',
            '3. Did they randomly assign who got what?',
            '4. Did the groups differ only in the thing tested?',
            '5. Could something else explain the result?',
          ],
        },
      },
      {
        say: 'Take a headline: "People who sleep less have a smaller hippocampus." Question five jumps out. Which came first?',
        board: {
          title: 'Practice headline',
          lines: [
            '"People who sleep less have a smaller hippocampus"',
            'Maybe: less sleep shrinks it',
            'Maybe: a smaller one makes sleep harder',
            'Maybe: stress or illness causes both',
          ],
        },
      },
      { say: 'Question one is the one most often skipped. A result with nothing to compare it to is not really a result at all.' },
      { say: 'Maybe low sleep shrinks the hippocampus. Maybe a small one makes sleep harder. Or stress could cause both. A correlation cannot say which.' },
      { say: 'Only an experiment can pull cause apart. Assign people at random to different sleep amounts, then compare. Chance spreads other differences evenly.' },
      {
        check: {
          ask: 'A study finds that people who use brain-training apps have sharper memory. Which is the best reading?',
          replies: [
            'Apps cause sharper memory',
            'It shows a link, but people with sharper memory may choose the apps',
            'Memory causes the apps to improve',
            'The study proves nothing about anything',
          ],
          right: 1,
          why: 'Without random assignment, the link could run either way or come from a third factor, such as motivation. It is a clue, not proof of cause.',
        },
      },
      { say: 'Now drugs. A pill can help because people expect it to. That expectation effect is the placebo effect, and it is real and sometimes strong.' },
      {
        say: 'So drug studies give one group the drug and another an identical-looking sugar pill. Better still, nobody knows who got which.',
        board: {
          title: 'Placebo and blinding',
          lines: [
            'Placebo: an inactive pill that looks the same',
            'Single-blind: patients do not know which they got',
            'Double-blind: patients AND researchers do not know',
            'Why: expectations change what people report and see',
            'Random assignment decides who gets which',
          ],
        },
      },
      {
        lab: {
          title: 'A mini caffeine study',
          at: 2,
          intro: 'Come to the testing table. Dana was a volunteer in the lab’s small caffeine study. Read the card and results, then ask the five questions.',
          steps: [
            {
              do: 'Read the setup card',
              see: 'Twenty volunteers were randomly assigned: ten drank coffee with 200 mg of caffeine, ten drank decaf that looked and tasted the same. A reaction-time test followed.',
            },
            {
              do: 'Decide what kind of blinding it was',
              ask: 'Neither Dana nor the assistant timing her knew which cup she drank. What is that?',
              replies: ['Double-blind', 'Single-blind', 'No blinding'],
              right: 0,
              why: 'Both the participant and the researcher were kept in the dark. This stops expectations on either side from shaping the results.',
            },
            {
              do: 'Read the results table',
              see: 'Average reaction time: decaf group 264 milliseconds, caffeine group 250. Lower is faster. Each person’s times varied by 20 or 30 ms from trial to trial.',
            },
            {
              do: 'Judge the claim "caffeine speeds you up"',
              ask: 'The gap is 14 ms, and individual times vary by 20 to 30. How strongly should you claim caffeine works?',
              replies: ['Carefully: a small gap in a small group needs more data or a statistical test', 'Strongly: 250 is lower than 264', 'Not at all: averages mean nothing'],
              right: 0,
              why: 'With only ten per group and a gap smaller than normal variation, chance could explain it. Researchers run a statistical test and want more participants.',
            },
          ],
          record: 'In your own words: which two features of this study make it better than a headline, and what would you add?',
          after: 'Random assignment and a double-blind placebo are what make it a real test. More people would make it stronger.',
        },
      },
      {
        solve: {
          title: 'Compare two groups',
          prompt: 'Decaf group reaction times: 262, 270, 258, 266, 264 ms. Caffeine group: 248, 252, 256, 244, 250 ms. How many ms faster is the caffeine group’s average?',
          answer: 14,
          unit: 'ms',
          hints: [
            'Add each group’s five times and divide by 5.',
            'Decaf: 1,320 ÷ 5 = 264. Caffeine: 1,250 ÷ 5 = 250. Subtract.',
          ],
          solution: 'Decaf mean = 1,320 ÷ 5 = 264 ms. Caffeine mean = 1,250 ÷ 5 = 250 ms. The difference is 264 − 250 = 14 ms.',
          after: 'Fourteen, which matches the table. Whether it means something is the next question.',
        },
      },
      { say: 'Notice we compared averages, not single people. Averages hide the spread, so a good report also gives the range of results.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more trap, brain scans. A scan shows blood flow rising in a region during a task. It does not show the region "is" a feeling.' },
      {
        check: {
          ask: 'A headline says, "Scan shows the brain’s love center lights up at a photo of a partner." What is the right caution?',
          replies: [
            'Believe it: a lit-up region proves what it is for',
            'Many regions respond to many things, so a lit region alone does not prove the mental state',
            'Scans never show anything real',
            'It only works on partners',
          ],
          right: 1,
          why: 'Regions take part in many tasks, so seeing activity does not prove a specific feeling. Scientists call that leap reverse inference. Always ask what else activates the region.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a drug study needs a placebo group and random assignment.',
          look: ['placebo', 'random', 'expect', 'compare'],
          model: 'People can feel better just from expecting a pill to work, so a placebo group shows how much of the change is expectation. Random assignment spreads other differences evenly across groups, so a gap is more likely caused by the drug.',
        },
      },
      { say: 'Last habit: see who ran and paid for the study. Money does not make a result false, but it is a reason to read more carefully.' },
      { say: 'Use this on real life. Before you change habits because of a headline, run it through the five questions. That is how a skeptical expert reads.' },
    ],
    recap: [
      'Ask five questions of any claim: compared with what, how many, was it random, did only one thing differ, and what else could explain it.',
      'A correlation does not say which came first. Random assignment in an experiment is what lets researchers claim a cause.',
      'Placebo groups and double-blind designs stop expectation from shaping the results.',
      'A small gap between small groups may be chance, and a lit-up brain region does not prove a specific feeling.',
    ],
    words: [
      { term: 'placebo', means: 'an inactive treatment that looks like the real one' },
      { term: 'double-blind', means: 'neither the participants nor the researchers know who got what' },
      { term: 'random assignment', means: 'using chance to decide who is in which group' },
      { term: 'correlation', means: 'two things that vary together, without proving cause' },
      { term: 'reverse inference', means: 'wrongly deducing a mental state from a lit-up region' },
    ],
    homework: {
      deed: 'Fact-check one brain or sleep headline with the five questions',
      how: '1. Find one news headline or social post about the brain, sleep or a drug or supplement. 2. If you can, open the study it mentions, or find the study’s summary on a medical site. 3. Write the five questions on a page and answer each from what the article actually says, writing "not told" where it does not say. 4. End with one sentence: would you change anything you do because of it? Keep the page.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'psy303-9',
    title: 'The research assistant: running a study right',
    minutes: 14,
    goals: [
      'Describe what informed consent, an ethics board and participant codes protect',
      'Work out how well two observers agree',
      'Write a short, clear update to a lead researcher',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Today you are a research assistant in a lab like this one. Dr. Sjoberg’s memory study needs someone careful, and that is you.',
        board: {
          title: 'PSY 303 · Lesson 9: The research assistant',
          lines: [
            'Consent and the ethics board',
            'Keeping a clean data sheet',
            'Do two observers agree?',
            'The update email to the lead researcher',
          ],
        },
      },
      { say: 'Most psychology and neuroscience labs run on students and assistants. The work is not glamorous. It is careful, repeatable and honest.' },
      {
        say: 'Before anyone sits at the testing table, an ethics board has approved the study. In the U.S. it is called an IRB, an institutional review board.',
        board: {
          title: 'Informed consent: what a participant is told',
          lines: [
            'Why the study is done and what they will do',
            'Any risks and any benefits',
            'Taking part is voluntary',
            'They can stop at any time, with no penalty',
            'How their information is kept private',
          ],
        },
      },
      { say: 'You hand over the consent form, answer questions in its own words, and let them sign before anything starts. If they hesitate, you never push.' },
      { say: 'Now the data. You will usually record it in a spreadsheet, in Excel or Google Sheets. How you set it up decides whether anyone can trust it later.' },
      {
        say: 'A few rules keep a sheet clean. Follow them from the first row, because a messy sheet cannot be fixed afterward.',
        board: {
          title: 'A clean data sheet',
          lines: [
            'One row per participant per session',
            'A code like P07, never a name',
            'Names and codes kept in a separate, locked file',
            'Blank means missing. Never guess a number.',
            'Keep an untouched copy of the raw data',
          ],
        },
      },
      {
        check: {
          ask: 'A participant skips the second word list. What do you type in that cell of the sheet?',
          replies: [
            'The average of the other participants',
            'Zero, because they recalled nothing',
            'Leave it blank, and add a note saying why',
            'Whatever they probably would have scored',
          ],
          right: 2,
          why: 'A blank means missing. A zero says they tried and recalled nothing, and an invented number corrupts the data. The note explains the gap to the next person.',
        },
      },
      {
        say: 'Observation studies have another need: agreement. If two people watch the same behavior and count different things, the measure is shaky.',
        board: {
          title: 'Reliability between observers',
          lines: [
            'Write a clear rule for what counts',
            'Two people code the same material alone',
            'Percent agreement = matches ÷ total × 100',
            'Low agreement: fix the rule, then recode',
          ],
        },
      },
      { say: 'Why does this matter? A result that changes with whoever did the counting is an opinion, not a measurement, and nobody can build on it.' },
      {
        lab: {
          title: 'Do two observers agree?',
          at: 1,
          intro: 'Come to the one-way glass. Tomas and you will both watch the same ten-minute clip and mark each half-minute interval, then compare.',
          steps: [
            {
              do: 'Read the rule for "shares"',
              see: 'The coding sheet says: mark an interval if the child hands an object to the other child. Looking at it, holding it up, or talking about sharing does not count.',
            },
            {
              do: 'Code the 20 intervals',
              see: 'You mark 10 intervals as sharing. Tomas, working alone, marks 7. When you lay your sheets side by side, 17 of the 20 intervals match: you both marked 7 as sharing and both left 10 unmarked.',
            },
            {
              do: 'Work out percent agreement',
              ask: 'You agreed on 17 of the 20 intervals. What is the percent agreement?',
              replies: ['85%', '17%', '90%'],
              right: 0,
              why: 'Percent agreement is intervals where you matched, divided by all intervals: 17 ÷ 20 = 0.85, or 85 percent.',
            },
            {
              do: 'Look at the three disagreements',
              see: 'In all three, a child held a toy out but the other child did not take it. You marked "share", Tomas did not. The rule did not say whether offering counts.',
            },
            {
              do: 'Decide the fix',
              ask: 'What should the team do about the unclear rule?',
              replies: ['Rewrite the rule, then recode with it', 'Pick whichever observer is more senior', 'Ignore it: 85% is fine'],
              right: 0,
              why: 'Disagreements usually mean the definition is vague. Fixing the rule, then recoding, makes the measure more reliable. Many labs want 80 to 90 percent or more.',
            },
          ],
          record: 'In your own words: why is agreement between observers worth measuring, and what does a disagreement usually tell you?',
          after: 'That is reliability at work. Labs also use a measure called kappa, which corrects for agreement by pure chance.',
        },
      },
      {
        check: {
          ask: 'Two coders agree on 18 of 24 intervals. What is the percent agreement?',
          replies: ['18%', '66%', '75%', '82%'],
          right: 2,
          why: '18 ÷ 24 is 0.75, so 75 percent. That is below the 80 to 90 percent many labs want, so they would check the coding rule.',
        },
      },
      { say: 'Real labs rarely hand out blame. They hand out fixed rules. A vague rule is the lab’s mistake, not the observer’s, and good assistants say so early.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Ask early when you are unsure. A question before you code costs a minute, and a wrong guess repeated for fifty sessions costs the study.' },
      { say: 'The last skill is telling people what you found. Dr. Sjoberg reads dozens of emails, so yours is short, has numbers and ends with a question.' },
      {
        code: {
          title: 'The weekly update email',
          kind: 'write',
          prompt: 'Write an update to Dr. Sjoberg: how many participants ran, the observer agreement (use 17 of 20), one missing value you handled, and one question you need answered.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Gives the agreement as a percent', uses: '\\d+ ?(%|percent)' },
            { name: 'Refers to a participant by code (like P07)', uses: 'P0\\d' },
            { name: 'Asks a clear question or request', uses: '\\?|please|could you|can you|would you', flags: 'i' },
            { name: 'Does not claim to have guessed a missing value', lacks: 'I guessed|I estimated' , flags: 'i' },
          ],
          hints: [
            'Open with the main news: how many ran, how many finished.',
            'Give the agreement number, then the missing value and what you did (blank, with a note).',
            'End with one question and a date, such as: Could you tell me by Friday whether to recode?',
          ],
          solution: 'Hi Dr. Sjoberg, here is this week’s update. We ran 12 participants and 11 finished the memory task. Two of us coded the same 20 intervals and agreed on 17, which is 85 percent. Participant P07 skipped the second list, so I left that cell blank with a note instead of guessing. Could you tell me by Friday whether we should recode the three intervals we disagreed on? Thanks, Sam',
          review: 'Look for numbers, a participant code instead of a name, an honest handling of missing data, and one clear question.',
          after: 'Short, numbered, and it ends with a question. That is an email a busy researcher answers.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would check before trusting a lab’s data sheet, and why.',
          example: 'I would check that missing values are blank, not zeros, because a zero would pull every average down.',
        },
      },
      { say: 'To get this work, ask a professor if their lab takes volunteers. Say you are careful and will follow the protocol. That is often enough to start.' },
    ],
    recap: [
      'Studies need an ethics board’s approval and informed consent: voluntary, no penalty for stopping, and private.',
      'A clean sheet has one row per person per session, codes not names, blanks for missing data, and an untouched copy of the raw numbers.',
      'Percent agreement is matched intervals divided by all intervals. Low agreement usually means a vague rule that needs rewriting.',
      'A good update is short, has numbers, tells how problems were handled and ends with one clear question.',
    ],
    words: [
      { term: 'IRB', means: 'a board that reviews a study to protect participants' },
      { term: 'informed consent', means: 'agreeing to take part after being told what it involves' },
      { term: 'participant code', means: 'an ID used in data instead of a name' },
      { term: 'reliability', means: 'getting the same measurement each time or from each observer' },
      { term: 'percent agreement', means: 'the share of observations two observers coded the same' },
    ],
    homework: {
      deed: 'Build a clean data sheet and check agreement on 10 items',
      how: '1. In Google Sheets or Excel, make a sheet with columns for a participant code, date, and two observer columns. 2. Ask a friend to watch the same short video or list of 10 items with you (for example, count a specific behavior in a short clip) and each of you mark it separately. 3. Enter both sets and work out percent agreement with a formula. 4. Write one sentence on what any disagreement tells you about the rule. Use codes, not names. Save the sheet.',
      link: 'https://www.hhs.gov/ohrp/regulations-and-policy/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'psy303-10',
    title: 'The EEG technologist: a recording done right',
    minutes: 14,
    goals: [
      'Describe the steps of a routine EEG, from checking identity to a clean recording',
      'Locate electrodes with the 10–20 system and work out a distance',
      'Tell real brain activity from artifacts, and write a useful handoff note',
    ],
    steps: [
      {
        say: 'Today you work in a hospital’s neurology clinic as an EEG technologist. An EEG records the brain’s electrical activity through the scalp.',
        board: {
          title: 'PSY 303 · Lesson 10: The EEG technologist',
          lines: [
            'Preparing the patient',
            'Placing electrodes: the 10–20 system',
            'Artifacts: what is not the brain',
            'The note you hand to the neurologist',
          ],
        },
      },
      { say: 'Your case: a 34-year-old who has had unexplained blackouts. A neurologist asked for an EEG. You make the recording. The neurologist reads it.' },
      { say: 'That split matters. A technologist records well and documents what happened. A physician interprets the recording and makes the diagnosis.' },
      {
        say: 'The visit follows a routine. Each step protects the patient or the quality of the recording.',
        board: {
          title: 'A routine EEG, in order',
          lines: [
            '1. Check identity with two identifiers (name, birth date)',
            '2. Explain what will happen. Ask about meds and sleep.',
            '3. Measure the head and mark the electrode sites',
            '4. Clean the skin, apply electrodes, check contact',
            '5. Record at rest, eyes open and closed',
          ],
        },
      },
      { say: 'A routine recording often runs 20 to 40 minutes. A calm voice and plain words help more than anything else on the cart, since patients are nervous.' },
      { say: 'Good contact matters. You gently clean each site and apply paste or gel so the electrode touches skin. Poor contact makes the trace noisy.' },
      {
        check: {
          ask: 'A patient with gel in his hair asks if the EEG can read his thoughts. What do you say?',
          replies: [
            'Yes, it reads thoughts, so stay calm',
            'No: it records the brain’s overall electrical activity, not thoughts',
            'Yes, but only the happy ones',
            'It sends a small shock to test the brain',
          ],
          right: 1,
          why: 'An EEG picks up the summed electrical activity of many neurons. It can show patterns like sleep or seizures, but it cannot tell what a person is thinking.',
        },
      },
      { say: 'Electrodes go in standard places, the same on every patient, so recordings can be compared. The system is named 10–20, for the spacings it uses.' },
      {
        say: 'You measure from the bridge of the nose, the nasion, over the head to the bump at the back, the inion. Sites sit at 10 and 20 percent steps.',
        board: {
          title: 'The 10–20 system',
          lines: [
            'Measure nasion to inion over the top of the head',
            'Midline sites: 10%, 30%, 50%, 70%, 90% of that length',
            'Letters: Fp front, F, C center, P, O back',
            'Odd numbers: left side. Even: right. z: the midline.',
            'Cz sits at the exact 50% mark, the top of the head',
          ],
        },
      },
      {
        solve: {
          title: 'Where does Pz go?',
          prompt: 'A patient’s nasion-to-inion measurement is 38 cm. Pz sits 70 percent of the way back along that line from the nasion. How many cm from the nasion is Pz?',
          answer: 26.6,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            '70 percent as a decimal is 0.70.',
            '38 × 0.70 = 26.6.',
          ],
          solution: '38 cm × 0.70 = 26.6 cm from the nasion. Cz would be at 50 percent: 19 cm. You mark each spot, then check the pairs on left and right are matched.',
          after: 'Measure on every patient. Head sizes differ, and the percentages keep the sites comparable.',
        },
      },
      {
        check: {
          ask: 'You see the electrode name C4. Where is it?',
          replies: [
            'Left side, over the central area',
            'Right side, over the central area',
            'Midline, at the front',
            'Right side, at the back of the head',
          ],
          right: 1,
          why: 'The letter C marks the central area. Even numbers are on the right side and odd numbers on the left. C3 would be on the left. Midline sites carry z, as in Cz.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Artifact or brain?',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has a patient’s recording up on the monitor. Some of what you see is brain. Some of it is not.',
          steps: [
            {
              do: 'Look at the front electrodes',
              see: 'Big, slow bumps appear at the front electrodes every few seconds, right when the patient blinks on the video. The eye is an electrical battery.',
            },
            {
              do: 'Name the bumps',
              ask: 'The big bumps match the patient’s blinks. What are they?',
              replies: ['An eye-blink artifact, not brain activity', 'A seizure', 'Deep sleep'],
              right: 0,
              why: 'The eyes carry an electrical charge, so blinks show up strongly at the front electrodes. A technologist notes blinks as artifact and does not treat them as brain events.',
            },
            {
              do: 'Look at the jaw-side electrodes',
              see: 'A thick, fast fuzz covers the side electrodes. On the video the patient is clenching his jaw. Muscle activity is much stronger than brain signals.',
            },
            {
              do: 'Look for a steady, narrow hum',
              ask: 'One electrode shows a steady hum at 60 cycles a second, even when the patient is still. What is the likely cause?',
              replies: ['Poor contact picking up the room’s mains electricity', 'A brain rhythm', 'A drug effect'],
              right: 0,
              why: 'In the U.S. mains power cycles 60 times a second, and a loose electrode picks it up as a hum. The fix is to reseat the electrode and recheck contact.',
            },
            {
              do: 'Fix and annotate',
              see: 'You press the electrode, add gel and the hum drops. In the log you note the time: "62 s, electrode T3 reseated, 60 Hz noise gone." The note will help the person who reads it.',
            },
          ],
          record: 'In your own words: name two artifacts and how you could tell each one from brain activity.',
          after: 'Blinks, muscle and mains hum are the big three. Noting each one saves the neurologist from guessing.',
        },
      },
      { say: 'EEG is painless and safe. Tell the patient so, since many expect shocks. It only records what the brain already does. Nothing goes in.' },
      { say: 'Keep records straight: patient name and date on the file, your initials, and start and stop times. A recording without them is hard to trust.' },
      { say: 'Some tests add extras, such as deep breathing or flashing light, to bring out patterns. Only trained staff run them, following the clinic’s protocol.' },
      {
        say: 'At the end you write a handoff note. The neurologist should know what you did, how the patient was, and what might affect the trace.',
        board: {
          title: 'A technologist’s note',
          lines: [
            'Patient state: awake, drowsy, or asleep, and when',
            'Medications and sleep the night before, as reported',
            'Events: blinks, movement, any unusual spell, with times',
            'Problems fixed: electrode reseated at 62 s',
            'Do NOT write a diagnosis. Describe what you saw.',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between what the technologist does and what the neurologist does, and why it matters.',
          look: ['record', 'neurologist', 'interpret', 'diagnos'],
          model: 'The technologist prepares the patient, records a clean EEG and documents what happened. The neurologist interprets the recording and makes the diagnosis. Keeping the roles separate means the person with the training makes the medical call.',
        },
      },
    ],
    recap: [
      'A routine EEG: check two identifiers, explain, measure and mark sites, prepare the skin, apply electrodes, check contact, then record.',
      'The 10–20 system places electrodes at 10 and 20 percent steps of the nasion-to-inion length. Odd numbers are left, even right, z the midline.',
      'Blinks, muscle and mains hum are artifacts, not brain activity. Fix what you can and note the time of each.',
      'A technologist records and documents. A neurologist interprets and diagnoses.',
    ],
    words: [
      { term: 'EEG', means: 'a recording of the brain’s electrical activity from the scalp' },
      { term: 'electrode', means: 'a small sensor that picks up electrical signals' },
      { term: 'artifact', means: 'a signal in a recording that is not from the thing being measured' },
      { term: 'nasion', means: 'the dip at the top of the nose, between the eyes' },
      { term: 'inion', means: 'the bump at the back of the skull' },
    ],
    homework: {
      deed: 'Make an electrode map and a sample technologist note',
      how: '1. Draw a head from above and mark Cz at the center, then Fz in front and Pz behind it, plus C3 and C4 left and right of Cz. 2. Using a 38 cm nasion-to-inion length, write the distance of Fz (30%), Cz (50%) and Pz (70%) from the nasion. 3. Write a five-line sample note for an imaginary patient, using the handoff board: state, meds as reported, events with times, problems fixed, and no diagnosis. 4. Keep the page. Do not try any recording on a real person.',
      link: 'https://www.ninds.nih.gov/health-information/disorders/epilepsy-and-seizures',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'psy303-11',
    title: 'The clinic desk: a concussion check-in',
    minutes: 14,
    goals: [
      'List the danger signs that mean emergency care, not a routine appointment',
      'Record symptoms in plain, factual words and keep them private',
      'Write a short SBAR handoff for the clinician',
    ],
    steps: [
      {
        say: 'Today you work at a sports medicine clinic’s front desk, or as a school athletic trainer’s assistant. A hurt teenager is about to walk in.',
        board: {
          title: 'PSY 303 · Lesson 11: The concussion check-in',
          lines: [
            'Danger signs first',
            'Recording symptoms and keeping them private',
            'What the clinician decides',
            'The SBAR handoff',
          ],
        },
      },
      { say: 'Your case: Jordan, 16, took a hard hit to the head in soccer practice 40 minutes ago. He has a headache and says the lights feel too bright.' },
      { say: 'Your role is important and limited. You are not there to say whether it is a concussion. A clinician decides that. You notice, record and route.' },
      { say: 'The first job is danger signs. Some symptoms mean emergency care now. You do not wait for an appointment, and you do not decide it can wait.' },
      {
        say: 'The CDC lists these danger signs after a head injury. Learn them well enough to spot them without looking.',
        board: {
          title: 'Danger signs: call 911 or go to the ER',
          lines: [
            'Headache that gets worse and does not go away',
            'Repeated vomiting, or a seizure',
            'Cannot be woken, or very drowsy',
            'One pupil bigger than the other',
            'Slurred speech, weakness, numbness, growing confusion',
          ],
        },
      },
      {
        check: {
          ask: 'Jordan says his headache is getting worse and he has vomited three times in the last hour. What do you do?',
          replies: [
            'Give him a drink and wait to see if it passes',
            'Call 911 or send him to the emergency room now, and tell the clinician',
            'Book him for next week’s appointment',
            'Ask him to walk it off outside',
          ],
          right: 1,
          why: 'A worsening headache and repeated vomiting are danger signs. They need emergency care at once. A desk worker never waits to see if danger signs pass.',
        },
      },
      {
        say: 'Suppose there are no danger signs. Now you record. Clinics use a symptom checklist: the patient rates headache, dizziness, fogginess and more, 0 to 6.',
        board: {
          title: 'Recording symptoms',
          lines: [
            'Use the patient’s own words, in quotes',
            'Write what you saw, not what you think it means',
            'Rate each symptom 0 to 6 on the clinic’s checklist',
            'Note time of injury and time of your check',
            'Never write "has a concussion". Write what was said.',
          ],
        },
      },
      { say: 'Compare notes. "Says lights too bright, headache 4 of 6, no vomiting" is good. "Looks like a mild concussion" is a diagnosis you cannot make.' },
      { say: 'Privacy comes with the job. In the U.S., clinics follow HIPAA and schools follow FERPA. The idea is the same: share only with those who need it.' },
      {
        check: {
          ask: 'Jordan’s friend asks you at the counter how he is doing. What do you say?',
          replies: [
            'The details, since they are friends',
            'That you cannot share anything about a patient, and he can ask Jordan',
            'A guess at the diagnosis, to calm him down',
            'Post an update on the clinic’s social page',
          ],
          right: 1,
          why: 'Health information belongs to the patient. You share it only with the people he or his guardian approves, and only what they need. A friend can ask Jordan himself.',
        },
      },
      { say: 'After the clinician sees him, the usual advice is a day or two of rest, then a gradual return to school, then to activity as symptoms allow.' },
      { say: 'Long, strict rest tends to slow recovery. Your job here is to pass on the clinician’s written plan, not to invent your own return dates.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Before Jordan goes in, you tell the clinician what you saw. Healthcare teams use a four-part script called SBAR so nothing gets left out.' },
      {
        say: 'SBAR stands for Situation, Background, Assessment, Recommendation. For you, the A is what you observed, and the R is a request, not a decision.',
        board: {
          title: 'SBAR for the clinician',
          lines: [
            'S: who, what happened, when',
            'B: relevant history, such as earlier head injuries',
            'A: what you observed and recorded, no diagnosis',
            'R: what you are asking for, such as "please see now"',
          ],
        },
      },
      {
        code: {
          title: 'Write the SBAR',
          kind: 'write',
          prompt: 'Write the SBAR for the clinician about Jordan, 16: hit in the head in practice 40 minutes ago, headache 4 out of 6, bright lights bother him, no vomiting, one earlier head injury last year.',
          starter: '',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Has all four parts, labeled', uses: '(?=[\\s\\S]*\\bS(ituation)?:)(?=[\\s\\S]*\\bB(ackground)?:)(?=[\\s\\S]*\\bA(ssessment)?:)(?=[\\s\\S]*\\bR(ecommendation)?:)' },
            { name: 'Gives a number for the headache', uses: '4 ?(out of|\\/) ?6' },
            { name: 'Asks for a clinician to see him', uses: 'please|clinician|see him', flags: 'i' },
            { name: 'Does not diagnose', lacks: 'has a concussion|diagnos|definitely', flags: 'i' },
          ],
          hints: [
            'Use four labeled lines: S, B, A, R. Keep each to one or two sentences.',
            'Under A, write only what you saw and what he said, with the 4 out of 6.',
            'Under R, make a request: could the clinician please see him now?',
          ],
          solution: 'S: Jordan, 16, took a hard hit to the head in soccer practice about 40 minutes ago. B: One earlier head injury last year. No known medical conditions. A: He reports a headache at 4 out of 6 and says bright lights bother him. No vomiting, speech clear, awake and talking. I have not given him anything. R: Please see him now. He is waiting in room two with a parent on the way, and the symptom checklist is on your desk.',
          review: 'Look for four labeled parts, facts and numbers in the assessment, no diagnosis, and a clear request in the recommendation.',
          after: 'Short, factual, and it asks for what you need. That is a handoff a clinician can act on.',
        },
      },
      {
        note: {
          prompt: 'Write the three danger signs you would most want to remember at a front desk, and what you would do if you saw one.',
          example: 'Worsening headache, repeated vomiting, one big pupil. I would call 911 and tell the clinician right away.',
        },
      },
    ],
    recap: [
      'Danger signs after a head injury, such as a worsening headache, repeated vomiting, a seizure or being hard to wake, mean emergency care now.',
      'Record symptoms in the patient’s own words with numbers from the checklist, and never write a diagnosis you are not qualified to make.',
      'Health information is private. In the U.S., clinics follow HIPAA and schools follow FERPA: share only with those who need it.',
      'An SBAR handoff gives the situation, background, what you observed and a clear request, in a minute or less.',
    ],
    words: [
      { term: 'danger signs', means: 'symptoms that mean emergency care is needed now' },
      { term: 'symptom checklist', means: 'a list on which a patient rates symptoms, often 0 to 6' },
      { term: 'HIPAA', means: 'the U.S. law that protects patients’ health information' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a handoff script' },
      { term: 'handoff', means: 'passing a patient’s information from one person to the next' },
    ],
    homework: {
      deed: 'Write your own head-injury danger-sign card and one SBAR',
      how: '1. Look up the CDC’s danger signs after a head injury (the CDC’s HEADS UP site at the link; look for the danger signs after a head injury) and write them on a small card. Keep it in your phone case or bag. 2. Write an SBAR for an imaginary patient (not a real person), using only facts, no diagnosis, and a clear request. 3. Read it aloud and time it. Aim for under one minute. 4. Keep the card and the page. This is practice, not medical advice.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'psy303-12',
    title: 'Sleep and stress at work: a wellness handout',
    minutes: 14,
    goals: [
      'Turn sleep and stress science into a short plan a manager can approve',
      'Work out how much caffeine remains at the end of a night shift',
      'Say what a wellness program can claim, and when to send people to a doctor',
    ],
    steps: [
      {
        say: 'Today you work in an employee wellness office. A warehouse manager has a problem and a request. The science from this class is how you help.',
        board: {
          title: 'PSY 303 · Lesson 12: Wellness at work',
          lines: [
            'The manager’s request',
            'What the science supports',
            'What you must not claim',
            'The handout and the pitch',
          ],
        },
      },
      { say: 'Your case: Priya manages a night shift at a warehouse. Her workers are tired, three had near misses last month, and she asks, "What can we do?"' },
      { say: 'Night work fights the body clock, which expects bright days and dark nights. Night workers often sleep less and worse, and tired people err more.' },
      { say: 'Stress belongs in the handout too. It responds to the work itself: workload, schedule and whether people feel heard. A poster alone rarely changes it.' },
      { say: 'Your job is to turn evidence into something Priya can act on this week. Keep it short, specific and honest about what is known.' },
      {
        say: 'Start with what the research supports. These are the habits sleep scientists most often suggest for shift workers.',
        board: {
          title: 'What helps night-shift sleep',
          lines: [
            'A regular sleep time, even on days off, as far as possible',
            'Bright light on shift, sunglasses on the drive home',
            'Caffeine early in the shift, not in the last hours',
            'A dark, cool, quiet bedroom, with a phone out of reach',
            'A short nap, about 20 minutes, before or during a break',
          ],
        },
      },
      { say: 'Why 20 minutes? Longer naps can drop you into deep sleep, and waking from it leaves grogginess for a while. A short nap refreshes without that.' },
      {
        check: {
          ask: 'Which suggestion should the handout list for a night worker with a long drive home?',
          replies: [
            'Drink a large coffee right before leaving',
            'Wear sunglasses in morning light, and stop to rest if drowsy rather than drive tired',
            'Crank the radio and open the window',
            'Sleep in the car for eight hours',
          ],
          right: 1,
          why: 'Morning sun tells the body clock to stay awake, so sunglasses help sleep come later. Drowsy driving is dangerous, and tricks like loud radio do not fix it. Stopping to rest does.',
        },
      },
      {
        solve: {
          title: 'Caffeine at the end of the shift',
          prompt: 'A worker drinks 200 mg of caffeine at 1:00 AM. Caffeine has a half-life of about 5 hours. About how many mg remain at 11:00 AM, when she tries to sleep?',
          answer: 50,
          unit: 'mg',
          hints: [
            '1:00 AM to 11:00 AM is 10 hours. How many half-lives is that?',
            'Two half-lives: 200 → 100 → 50.',
          ],
          solution: '10 hours ÷ 5 hours = 2 half-lives. 200 ÷ 2 = 100, then 100 ÷ 2 = 50 mg. About a quarter of a big coffee is still active when she goes to bed.',
          after: 'Fifty milligrams is a small cup of tea’s worth. This is why timing matters.',
        },
      },
      { say: 'Now the limits. A wellness program can share habits that research supports. It cannot diagnose, treat, or promise cures, and it should not sell pills.' },
      {
        say: 'Know the lines you will not cross, and know when to send someone onward.',
        board: {
          title: 'Claims and referrals',
          lines: [
            'No promises: say "can help," never "cures" or "guarantees"',
            'No supplement advice. Ask a pharmacist or doctor.',
            'Loud snoring with gasping: see a doctor',
            'Weeks of poor sleep or low mood: see a doctor',
            'Keep any employee’s health details private',
          ],
        },
      },
      {
        check: {
          ask: 'A worker asks you which melatonin pill is best and how much to take. What is the right answer?',
          replies: [
            'Recommend a brand and a dose from the internet',
            'Say you cannot advise on supplements and suggest asking a pharmacist or doctor',
            'Tell him to double the dose if it does not work',
            'Say melatonin is a proven cure for night work',
          ],
          right: 1,
          why: 'Choosing and dosing supplements is for a doctor or pharmacist who knows his health and medicines. A wellness office shares general habits and refers the rest.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Priya will ask if it worked, so plan to measure. A short anonymous Google Forms survey before and after can ask hours slept and rested feeling.',
        board: {
          title: 'Measuring a wellness plan',
          lines: [
            'Ask the same questions before and after',
            'Keep it anonymous and short',
            'Report totals, such as 24 of 30',
            'Give it weeks, not days',
          ],
        },
      },
      { say: 'Start small. One habit that people actually do beats a list of ten that nobody reads, and a manager can say yes to one habit by Friday.' },
      { say: 'Anonymous matters. If workers fear a boss will see their answers, they will not be honest. Share only totals, like "24 of 30 felt more rested."' },
      {
        code: {
          title: 'The pitch to the manager',
          kind: 'write',
          prompt: 'Write a short pitch to Priya: two sleep habits you would start with, how you would check if it helps, and one thing you will not do. Plain words, no promises.',
          starter: '',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names the night shift or shift work', uses: 'night|shift', flags: 'i' },
            { name: 'Says how you will check results (a survey)', uses: 'survey', flags: 'i' },
            { name: 'Makes no promise of a cure', lacks: 'cure|guarantee|miracle|always works', flags: 'i' },
            { name: 'Says what you will not do or refer on', uses: 'won’t|will not|not recommend|refer|doctor', flags: 'i' },
          ],
          hints: [
            'Pick two habits from the board, such as a regular sleep time and caffeine early in the shift.',
            'Say how you will check: an anonymous survey before and after, in a few weeks.',
            'Add one boundary, such as that you will not advise on supplements and will refer anyone struggling to a doctor.',
          ],
          solution: 'Priya, for the night shift I would start with two habits: caffeine early in the shift rather than in the last hours, and a regular sleep time, even on days off. I would also share a one-page handout on keeping a bedroom dark and cool. To see if it helps, I would run a short anonymous survey now and another in six weeks, and share only totals. I will not advise on supplements. I will refer anyone with lasting trouble to a doctor.',
          review: 'Look for two concrete habits, a way to check results, no promises, and a stated boundary or referral.',
          after: 'Concrete, measurable and modest. A manager can say yes to that.',
        },
      },
      {
        note: {
          prompt: 'Write the one habit from today you would most like a friend or family member in a tiring job to try, and why you chose it.',
          example: 'Caffeine early in the shift, because the last cup stays active for hours and costs sleep at the end of the day.',
        },
      },
    ],
    recap: [
      'Turn the science into one page: a regular sleep time, bright light on shift, early caffeine, a dark cool bedroom and a nap of about 20 minutes.',
      'Caffeine lingers: with a half-life near 5 hours, a 200 mg cup at 1 AM leaves about 50 mg at 11 AM.',
      'A wellness program shares general habits, makes no promises, gives no supplement advice and refers lasting problems to a doctor.',
      'Measure with a short anonymous survey before and after, and report totals only.',
    ],
    words: [
      { term: 'shift work', means: 'work outside the usual daytime hours' },
      { term: 'half-life', means: 'the time for the amount of a substance in the body to halve' },
      { term: 'sleep inertia', means: 'the groggy feeling just after waking from deep sleep' },
      { term: 'referral', means: 'sending someone to the right professional' },
    ],
    homework: {
      deed: 'Make a one-page sleep handout and a four-question survey',
      how: '1. In a document, write a one-page handout for a made-up night-shift team with five habits from today’s board, each with a one-line reason in plain words. 2. Add a line telling people to see a doctor for loud snoring with gasping or weeks of poor sleep. 3. In Google Forms, build a four-question anonymous survey: hours slept, a 1 to 5 rested rating, caffeine after midnight (yes or no), and one open comment. 4. Test the form on yourself. Save the handout and the form’s link.',
      link: 'https://www.cdc.gov/niosh/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'psy303-13',
    title: 'Project: plan your own sleep experiment',
    minutes: 14,
    goals: [
      'Turn a question about your own sleep into a testable plan',
      'Choose one safe change, the measures to log, and what stays the same',
      'Write a hypothesis and a plan someone else could follow',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will run a real experiment on the one brain you can study every day: your own. Today you plan it.',
        board: {
          title: 'PSY 303 · Lesson 13: Plan the project',
          lines: [
            'The project: one change, two weeks of nights',
            'Pick the change and keep it safe',
            'What to log, and what to keep the same',
            'Write the hypothesis and the plan',
          ],
        },
      },
      { say: 'Here is the whole project. Seven normal nights, then seven nights with one change, and a short log each morning. Then you compare, check and report.' },
      { say: 'Your results belong to you. Nobody grades them, and a boring result is still a real one. Honest data matters more than a pretty answer.' },
      { say: 'Why this project? It uses what you learned: sleep, the body clock, caffeine, reading claims critically. And it is something you can put on a résumé.' },
      { say: 'The word that matters is one. Change one thing. If you change three, you will never know which did it.' },
      {
        say: 'Choose your change from this safe list. They are all things sleep scientists commonly suggest, and none touches your health.',
        board: {
          title: 'Pick ONE safe change',
          lines: [
            'Phone out of reach 45 minutes before sleep',
            'No caffeine after noon (if you drink 1 to 2 cups)',
            'The same wake-up time every day, weekends too',
            '15 minutes of outdoor light after waking',
            'A calm 15-minute routine before bed, no screens',
          ],
        },
      },
      {
        say: 'Some limits keep this safe. No sleeping pills, no supplements, no sleeping less on purpose, and never stop a medicine for this.',
      },
      { say: 'Caffeine needs care. Heavy drinkers who stop abruptly can get headaches and fatigue. If that is you, pick another change from the list.' },
      {
        check: {
          ask: 'Which of these is a proper "one change" for the experiment?',
          replies: [
            'Phone out of bed, no caffeine and an earlier bedtime, all at once',
            'Phone out of reach for 45 minutes before sleep, nothing else changed',
            'Take a melatonin supplement and see',
            'Sleep four hours on purpose to compare',
          ],
          right: 1,
          why: 'One change keeps the comparison fair. Three at once cannot be separated, and supplements and deliberate sleep loss are outside what a safe home project should do.',
        },
      },
      {
        say: 'Now what you will log each morning. Keep it to a minute or two, or you will quit by day four.',
        board: {
          title: 'The morning log',
          lines: [
            'Bedtime and wake-up time',
            'About how many minutes to fall asleep',
            'How rested do you feel? 1 to 5',
            'Notes: late exam, illness, travel, alcohol, a nap',
            'Which phase it is: A (normal) or B (the change)',
          ],
        },
      },
      { say: 'Rate how rested you feel before you look at any phone score. Your own rating is the thing you are testing, and a score can bias you.' },
      {
        say: 'What stays the same matters as much as what changes. Hold your wake time and caffeine steady, unless one of them is the change.',
        board: {
          title: 'The design',
          lines: [
            'Days 1–7: Phase A, your normal routine',
            'Days 8–14: Phase B, the one change',
            'Outcome: your rested rating, 1 to 5',
            'Keep the same: wake time, caffeine, naps',
            'Note anything unusual, but do not fix it',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you log seven normal nights before starting the change?',
          replies: [
            'To make the experiment longer',
            'To give you a baseline to compare the change against',
            'To get tired before the real test',
            'Because seven is a rule of nature',
          ],
          right: 1,
          why: 'Without a baseline you have nothing to compare to. The normal week shows how you usually sleep and how much it varies from night to night.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Finally, the hypothesis: a sentence that says what you expect, and how much. A hypothesis that cannot turn out wrong tells you nothing.' },
      {
        code: {
          title: 'Write your hypothesis and plan',
          kind: 'write',
          prompt: 'In 50 to 130 words, write your plan: the one change you chose, your hypothesis with a number, the seven-plus-seven nights design, what you will log, and what you keep the same.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States a hypothesis (an "If I … then …" prediction)', uses: 'if I[\\s\\S]*(then|will)', flags: 'i' },
            { name: 'Mentions the rested rating', uses: 'rested', flags: 'i' },
            { name: 'Gives the design: seven nights, then seven', uses: '(7|seven)[\\s\\S]*(7|seven)', flags: 'i' },
            { name: 'Says what stays the same', uses: 'same|steady|constant|unchanged', flags: 'i' },
            { name: 'Avoids pills and supplements', lacks: 'sleeping pill|melatonin|supplement', flags: 'i' },
          ],
          hints: [
            'Start with: If I [your one change] for seven nights, then my average rested rating will rise by at least half a point.',
            'Then give the design: seven normal nights, then seven with the change.',
            'End with what you log each morning and what stays the same, such as my wake time and caffeine.',
          ],
          solution: 'If I keep my phone out of reach for 45 minutes before sleep for seven nights, then my average rested rating will be at least half a point higher than in my seven normal nights. I will log seven normal nights first, then seven nights with the change. Each morning I will record bedtime, wake time, minutes to fall asleep, a rested rating from 1 to 5 and any notes. I will keep my wake time, caffeine and naps the same throughout.',
          review: 'Look for one change, a hypothesis with a number, a seven-plus-seven design, a morning log, and what stays the same.',
          after: 'That is a plan someone else could follow, which is the test of a good plan.',
        },
      },
      {
        note: {
          prompt: 'Write the one thing most likely to make you quit this project by day four, and how you will prevent it.',
          example: 'Forgetting to log. I will put my phone alarm for 5 minutes after waking and keep the sheet open on my phone.',
        },
      },
    ],
    recap: [
      'The project is one change, seven normal nights then seven changed nights, and a short log each morning.',
      'Pick one safe change from the list. No pills, no supplements, no sleep loss on purpose, and no sudden caffeine cut for heavy users.',
      'Log bedtime, wake time, minutes to fall asleep, a 1 to 5 rested rating and notes. Rate yourself before looking at any device score.',
      'Write a hypothesis with a number, and keep everything else, such as wake time, the same.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable prediction of what you expect to find' },
      { term: 'baseline', means: 'your normal level before the change, used for comparison' },
      { term: 'variable', means: 'anything that can change in an experiment' },
      { term: 'control', means: 'keeping everything else the same so the comparison is fair' },
    ],
    homework: {
      deed: 'Write your project plan and set up the log sheet',
      how: '1. Choose one change from the board. If you drink more than two cups of coffee a day, do not choose the caffeine one. 2. Write your plan in 50 to 130 words, with a hypothesis that includes a number. 3. In Google Sheets or Excel, make columns: Date, Phase (A or B), Bedtime, Minutes to fall asleep, Wake time, Rested 1 to 5, Notes. Fill in the date and phase for 14 rows. 4. Keep your plan and the sheet. Tomorrow morning, start Phase A. If you feel unwell, or sleep troubles you, see a doctor.',
      link: 'https://www.sleepfoundation.org/sleep-hygiene',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'psy303-14',
    title: 'Project: run it and log the data',
    minutes: 12,
    goals: [
      'Keep a clean, honest log through all fourteen nights',
      'Handle missed days and unusual days without spoiling the data',
      'Work out an average of your ratings with a spreadsheet formula',
    ],
    steps: [
      {
        say: 'Now you run it. This lesson is short, because the real work happens at breakfast. Today is about doing it well for fourteen mornings.',
        board: {
          title: 'PSY 303 · Lesson 14: Run it',
          lines: [
            'A log you can keep up',
            'Honest data, including bad days',
            'Averages in a spreadsheet',
            'Protecting the experiment from yourself',
          ],
        },
      },
      { say: 'Most experiments fail at the logging. Not because the idea was bad, but because the data got messy or stopped. A little method prevents that.' },
      {
        say: 'Rules for the log. Follow them from night one, because they protect you on the days you feel like skipping.',
        board: {
          title: 'Rules for the log',
          lines: [
            'Log within ten minutes of waking, from memory',
            'Rate rested 1 to 5 before looking at any device',
            'Missed a day? Leave it blank. Never fill in later.',
            'Write odd things in Notes: exam, illness, travel, a nap',
            'Do not change anything else mid-experiment',
          ],
        },
      },
      { say: 'Why blank, not a guess? A guessed number looks real and cannot be told from the rest. A blank is honest, and a few blanks do no harm.' },
      { say: 'Why from memory, before any score? If a phone says you slept badly, you will feel worse. Your own rating stays your own.' },
      {
        check: {
          ask: 'On day 5 you forget to log, and you remember on day 6 that it was about a 3. What do you do?',
          replies: [
            'Enter 3 for day 5 as if you had logged it',
            'Leave day 5 blank and add a note that you forgot',
            'Enter the average of your other days',
            'Start the experiment over from day 1',
          ],
          right: 1,
          why: 'A memory a day late is a guess dressed up as data. Leave it blank and say why. One blank among fourteen days is fine.',
        },
      },
      {
        say: 'Unusual nights will happen: a late exam, a bad cold, a trip. Do not delete them and do not fix them. Log them and write the reason in Notes.',
        board: {
          title: 'Odd nights',
          lines: [
            'Keep the night in the data',
            'Write the reason in Notes',
            'Do not delete it, and do not adjust it',
            'A reader can then judge it for themselves',
          ],
        },
      },
      { say: 'Routine helps. Log at the same spot each morning, say at the kitchen table, and the habit will carry you through the days you do not feel like it.' },
      { say: 'Fourteen mornings is short, so keep your eye on the finish. By the second weekend most of the work is behind you, and the analysis takes only minutes.' },
      { say: 'This is called honest data. Real scientists keep the ugly days too, because a result that survives them can be trusted.' },
      {
        say: 'A spreadsheet will do your averages. In Google Sheets or Excel you type a formula that starts with an equals sign.',
        board: {
          title: 'Formulas to use',
          lines: [
            '=AVERAGE(F2:F8) averages a range of cells',
            '=COUNT(F2:F15) counts how many ratings you logged',
            '=MIN(F2:F8) and =MAX(F2:F8) give the lowest and highest',
            '=AVERAGE(F9:F15) is Phase B in a typical layout',
            'Check one by hand before you trust it',
          ],
        },
      },
      {
        solve: {
          title: 'Phase A average',
          prompt: 'Your Phase A rested ratings for seven nights are 3, 3, 2, 4, 3, 3, 2. What is the average, to two decimal places?',
          answer: 2.86,
          tolerance: 0.05,
          hints: [
            'Add all seven ratings first.',
            '3 + 3 + 2 + 4 + 3 + 3 + 2 = 20. Divide by 7.',
          ],
          solution: 'The sum is 20 and there are 7 ratings, so the average is 20 ÷ 7 = 2.857, which rounds to 2.86.',
          after: 'Check your spreadsheet by hand like this once. If they match, you can trust the formula.',
        },
      },
      { say: 'Also look at the spread. The lowest was 2 and the highest 4. That two-point swing is your rating’s normal wobble. Remember it for lesson 15.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        check: {
          ask: 'Halfway through Phase B, you decide to also go to bed an hour earlier because you feel good. What does this do to your experiment?',
          replies: [
            'Nothing: more good habits are always better',
            'It adds a second change, so you cannot tell which one caused the result',
            'It makes the data more accurate',
            'It fixes the baseline',
          ],
          right: 1,
          why: 'Once two things change at once, a better rating could be from either. If you want to try the second habit, do it after the experiment, as its own test.',
        },
      },
      { say: 'Two safety notes. If sleep trouble bothers you or you feel unwell during these weeks, stop and see a doctor. A project is never worth your health.' },
      { say: 'And if the change feels bad, such as headaches from a caffeine cut, stop that change and say so in your notes. Stopping is a result too.' },
      {
        note: {
          prompt: 'Write your plan for the hardest mornings: how you will remember to log, what you do when you miss a day, and who you will tell.',
          example: 'Alarm 5 minutes after waking, sheet on my phone. Missed day stays blank with a note. I told my roommate to ask me each day.',
        },
      },
    ],
    recap: [
      'Log within ten minutes of waking, from memory, and rate how rested you feel before looking at any device.',
      'A missed day stays blank with a note. Unusual days stay in the data with their reason written in Notes.',
      'Do not change anything else mid-experiment, or you cannot tell which change caused the result.',
      'In a spreadsheet, =AVERAGE() gives the average. Check one by hand, and note the lowest and highest to see the normal wobble.',
    ],
    words: [
      { term: 'data', means: 'the measurements you record in an experiment' },
      { term: 'average (mean)', means: 'the sum of the values divided by how many there are' },
      { term: 'range', means: 'the gap between the lowest and highest value' },
      { term: 'honest data', means: 'data kept as it happened, including the bad days' },
    ],
    homework: {
      deed: 'Run your experiment: log at least five mornings',
      how: '1. Start Phase A tomorrow morning and log each day within ten minutes of waking, using your sheet from last lesson. 2. Keep logging every morning until all 14 nights are done: seven of Phase A, then seven of Phase B with your one change. This lesson’s task is the first five mornings; you will analyze all 14 in the next lesson. 3. Write any odd event in the Notes column. Leave a missed day blank. 4. After five entries, add an =AVERAGE() formula under the rated column and check it by hand once. Keep the sheet.',
      link: 'https://support.google.com/docs/answer/3093301',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'psy303-15',
    title: 'Project: check your results and improve',
    minutes: 14,
    goals: [
      'Compare Phase A and Phase B and judge the gap against your normal wobble',
      'Name the other explanations for a result, such as exams or expectation',
      'Decide how to improve the experiment, or what to try next',
    ],
    steps: [
      {
        say: 'By now you have logged your nights. Today you ask the hard question: did the change really do anything? Honest answers only.',
        board: {
          title: 'PSY 303 · Lesson 15: Check and improve',
          lines: [
            'Compare the two phases',
            'Is the gap bigger than your normal wobble?',
            'Other explanations',
            'How to improve it',
          ],
        },
      },
      {
        say: 'Step one is simple arithmetic. Average each phase, then subtract. That difference is your result.',
        board: {
          title: 'The result',
          lines: [
            'Average of Phase A: normal nights',
            'Average of Phase B: nights with the change',
            'Difference = B − A',
            'A positive number means B felt more rested',
          ],
        },
      },
      {
        solve: {
          title: 'The difference between phases',
          prompt: 'Phase A rested ratings: 2, 3, 3, 2, 3, 3, 2 (average 2.57). Phase B ratings: 3, 3, 4, 3, 4, 3, 3 (average 3.29). How big is the difference, to one decimal place?',
          answer: 0.7,
          tolerance: 0.05,
          hints: [
            'Phase A adds to 18, Phase B adds to 23. Divide each by 7.',
            '23 ÷ 7 = 3.29 and 18 ÷ 7 = 2.57. Subtract.',
          ],
          solution: 'Phase B average 23 ÷ 7 = 3.29. Phase A average 18 ÷ 7 = 2.57. The difference is 3.29 − 2.57 = 0.72, or about 0.7 points higher in Phase B.',
          after: 'About seven tenths of a point. Is that a lot? That depends on how much your ratings swing on their own.',
        },
      },
      { say: 'If you did not finish fourteen nights, use what you have. A shorter run is still data. Just say how many nights each phase had, and be cautious.' },
      { say: 'A gap only means something next to the noise. See how far ratings wander within one phase. If that wander is bigger than the gap, it may be chance.' },
      {
        check: {
          ask: 'Your Phase A ratings ranged from 2 to 5 (a 3-point swing). Phase B averaged 0.4 higher than Phase A. How strongly should you claim the change worked?',
          replies: [
            'Strongly: any positive number counts',
            'Cautiously: the gap is smaller than your normal day-to-day swing',
            'Not at all: averages mean nothing',
            'Strongly, because Phase B came second',
          ],
          right: 1,
          why: 'When normal nights already vary by 3 points, a 0.4 gap is easily chance. A gap should be clearly larger than the swing before you trust it.',
        },
      },
      { say: 'Scientists call the wobble variability. High variability means you need a bigger gap, or more nights, before you can say anything with confidence.' },
      {
        say: 'Next, other explanations. Anything that changed between the phases and could move your rating is a rival to your change.',
        board: {
          title: 'Rival explanations',
          lines: [
            'Stress: an exam in one phase and not the other',
            'Season, weather or daylight hours',
            'Illness, travel, alcohol or a changed schedule',
            'Expectation: you wanted it to work (a placebo effect)',
            'Chance: ordinary nights, up and down',
          ],
        },
      },
      { say: 'Notice that none of this needs advanced math. Careful comparison, a note of what else changed, and plain honesty will take you most of the way.' },
      { say: 'Expectation is the hard one. You cannot be blind to your own routine, so you may rate Phase B higher because you hoped to. Say so in your report.' },
      {
        lab: {
          title: 'Reading Dana’s sheet',
          at: 2,
          intro: 'Come to the testing table. Dana ran this same project and left her sheet on the table. Let us read it the way you will read yours.',
          steps: [
            {
              do: 'Read her two phases',
              see: 'Phase A, rested: 3, 2, 3, 4, 3, 2, 3. Phase B, rested: 4, 3, 4, 4, 5, 3, 4. Her change was putting her phone away 45 minutes before bed.',
            },
            {
              do: 'Work out her result',
              ask: 'Phase A averages 2.86 and Phase B averages 3.86. What is the difference?',
              replies: ['1.0 point higher in Phase B', '0.5 points higher', '2.0 points higher'],
              right: 0,
              why: 'Phase B minus Phase A is 3.86 − 2.86, which is exactly 1.0. A full point on a five-point scale looks large.',
            },
            {
              do: 'Check the swing in Phase A',
              see: 'Her Phase A ratings run from 2 to 4, a swing of 2 points. The 1-point gap is half the size of her normal wobble: promising, but not overwhelming.',
            },
            {
              do: 'Read her Notes column',
              see: 'Phase A, day 6: "midterm tomorrow, up late." Phase B notes: nothing unusual, but on day 8 she wrote "started a morning walk with a friend."',
            },
            {
              do: 'Judge what she can claim',
              ask: 'Given the exam week and the new morning walk, what is the fair conclusion?',
              replies: ['It may help, but exam stress and the walk are other explanations, so repeat it', 'Phones ruin sleep: proven', 'Her data are worthless'],
              right: 0,
              why: 'An exam week and a new walk could each explain some of the gap. The honest claim is that the routine may help and the result needs another round.',
            },
          ],
          record: 'In your own words: list two rival explanations in Dana’s data and say how you would test them.',
          after: 'Notice she wrote the exam and the walk in her Notes. Without them, nobody could see the problem. That is why honest notes matter.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Now improvement. A single run on one person is a small study. It can suggest something, but it cannot prove it, and it cannot speak for anyone else.' },
      {
        say: 'Here are ways real researchers would strengthen it. Pick one for your report as your next step.',
        board: {
          title: 'How to improve it',
          lines: [
            'Go back to normal for a week (A-B-A): does it reverse?',
            'Repeat in a calmer, different month',
            'Add a second measure, like minutes to fall asleep',
            'Ask a friend to run the same plan: one more person',
            'Plot both phases as a simple chart',
          ],
        },
      },
      { say: 'Whichever way your numbers came out, a flat or even negative result is a fine result. Reporting it honestly is exactly what a good scientist does.' },
      { say: 'The A-B-A idea is neat. If your rating rises with the change and falls when you stop, that is stronger evidence than a rise that just stays up.' },
      {
        explain: {
          ask: 'Explain in your own words why a one-point rise in your own ratings does not prove your change worked.',
          look: ['other', 'chance', 'expect', 'repeat'],
          model: 'Other things could explain it, such as exams, stress, weather or a new habit. I also hoped it would work, so I may have rated it higher. And ordinary nights vary by chance. Repeating it, or going back to normal to see if the rise reverses, would make it stronger evidence.',
        },
      },
      {
        check: {
          ask: 'After Phase B you go back to your normal routine for a week and your ratings fall back to Phase A levels. What does this suggest?',
          replies: [
            'Nothing at all',
            'The change was probably helping, since the effect reversed when you stopped',
            'Your data are wrong',
            'You should never change your routine',
          ],
          right: 1,
          why: 'A rise that comes with the change and falls away without it is stronger evidence than a rise that stays. It is still one person and one run, so claim it modestly.',
        },
      },
    ],
    recap: [
      'The result is the Phase B average minus the Phase A average. Compare that gap to how much your ratings swing within a phase.',
      'A gap smaller than your normal swing may be chance. A gap clearly larger deserves a closer look.',
      'Rival explanations include exams, stress, season, illness, a new habit, expectation and plain chance. Name them in your notes and report.',
      'To strengthen it: go back to normal to see if the effect reverses, repeat in another month, or add a second measure. One person is a clue, not proof.',
    ],
    words: [
      { term: 'confound', means: 'another factor that could explain the result' },
      { term: 'expectation effect', means: 'feeling better because you expect to' },
      { term: 'replication', means: 'running a study again to see if the result holds' },
      { term: 'A-B-A design', means: 'normal, then change, then back to normal' },
    ],
    homework: {
      deed: 'Analyze your data: both averages, the gap and the rivals',
      how: '1. Finish logging both phases (14 nights, blanks allowed). 2. In your sheet, use =AVERAGE() for Phase A and Phase B, then subtract. Add =MIN() and =MAX() for each phase. 3. On a page, write the gap and compare it to the range. 4. List three other explanations from your Notes column (an exam, illness, a changed habit). 5. Write one way you would strengthen the test next time. 6. If you are not finished, do what you can and save the sheet.',
      link: 'https://support.google.com/docs/answer/3093301',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'psy303-16',
    title: 'Project: finish it, show it and what comes next',
    minutes: 14,
    goals: [
      'Write a one-page report that states a result and its limits honestly',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in this field',
    ],
    steps: [
      {
        say: 'Last lesson of the project. You have a plan, fourteen nights and an analysis. Today you turn it into something other people can read, and use.',
        board: {
          title: 'PSY 303 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'Putting it on a résumé',
            'Telling it in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A project that stays in a notebook is worth little. Two paragraphs and a chart make it into evidence that you can think carefully and finish things.' },
      {
        say: 'A one-page report has five parts. Scientists use almost this shape, so learning it now helps later.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and hypothesis, in one or two sentences',
            'Method: the change, the nights, the log',
            'Results: both averages, the gap and a small chart',
            'What I think it means, said modestly',
            'Limits and the next step: what else could explain it',
          ],
        },
      },
      { say: 'The chart can be simple. Two bars, one for each phase average, labeled with the numbers, and a title. Google Sheets makes it in a few clicks.' },
      {
        check: {
          ask: 'Your Phase B average is 3.9 and Phase A is 2.9, but you had exams in Phase A. Which sentence belongs in your report?',
          replies: [
            'The routine raised my sleep quality by a full point.',
            'My rating was a point higher with the routine, but exam week may explain part of it.',
            'The exams did not matter, so I left them out.',
            'The experiment proved phones ruin sleep.',
          ],
          right: 1,
          why: 'State the result and its limit together. Leaving out the exams hides the weakness, and words like "proved" claim more than one person’s data can show.',
        },
      },
      { say: 'Watch your verbs. Say "suggests" or "I found." Do not say "proves" or "causes." One person and fourteen nights cannot prove anything.' },
      { say: 'The limits section makes you look stronger, not weaker. It shows you know what the data can and cannot say, which is the whole skill.' },
      {
        say: 'Now the résumé. A good line says what you did, with a tool and a number, and claims only what is true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Designed, ran, analyzed, reported',
            'Name the tool: Google Sheets, Excel',
            'Include a real number: 14 nights, 2.9 to 3.9',
            'Claim only what you did: no "research scientist"',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet, 15 to 45 words, describing your project truthfully. Use a verb, a tool and at least one number. Do not use words like proved or expert.',
          starter: '',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Names a tool (Sheets, Excel or a spreadsheet)', uses: 'Google Sheets|Excel|spreadsheet', flags: 'i' },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Ran|Led|Built|Tracked|Analyzed|Conducted|Planned|Logged|Created)', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'proved|proven|expert|cured|breakthrough', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Designed, Ran or Analyzed.',
            'Add the length and the tool: a 14-night self-tracking study logged in Google Sheets.',
            'End with your result in modest terms, using a real number from your data.',
          ],
          solution: 'Designed and ran a 14-night self-tracking study of a pre-bed phone routine, logging data in Google Sheets; compared phase averages (rested rating 2.9 to 3.9) and reported the limits of a single-person test.',
          review: 'Look for a verb start, a tool, a real number from his data, and modest wording that claims only what he did.',
          after: 'Truthful and specific. An employer or professor can ask about every word of it.',
        },
      },
      { say: 'Where does it go? On a résumé under projects, and in a portfolio as the report plus a link to the sheet. Remove anything private first.' },
      {
        say: 'Interviews often ask, "Tell me about a project." Use four beats and you will sound clear. Aim for about a minute.',
        board: {
          title: 'The 60-second story',
          lines: [
            'The question: what I wanted to find out',
            'What I did: the plan, the nights, the log',
            'What I found, with a number, and its limit',
            'What I would change or try next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you would do differently. Which is the best answer?',
          replies: [
            'Nothing: the experiment was perfect',
            'I would add a return-to-normal week to see if it reverses, and repeat it in a calmer month',
            'I would just change the numbers',
            'I would not mention the exam week',
          ],
          right: 1,
          why: 'A specific, honest improvement shows you understand the design’s weak spots. Saying it was perfect, or hiding a flaw, makes people trust you less.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'What comes next? This project used biology, but its core is method: ask a question, measure, compare honestly. Research Methods, PSY 203, goes deeper.' },
      { say: 'For more on the brain, take cognitive psychology, PSY 302. For helping others, counseling, PSY 304. A statistics class would sharpen today’s work.' },
      {
        say: 'Real next steps outside the game: ask a professor if their lab takes volunteers, read a book on sleep or the brain, or rerun it with a friend.',
        board: {
          title: 'Next steps',
          lines: [
            'Lab volunteer or research assistant role',
            'Research Methods (PSY 203), then statistics',
            'Repeat your project with a friend or a new change',
            'Read one good book on sleep or the brain',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your 60-second story in four lines: the question, what you did, what you found with its limit, and what you would do next.',
          example: 'I wondered if putting my phone away before bed helps me feel rested. I logged 14 nights. My rating went from 2.9 to 3.9, but an exam week may explain some. Next I would test it again in a calmer month.',
        },
      },
    ],
    recap: [
      'A one-page report has a question, a method, results with a small chart, what you think it means, and its limits and next step.',
      'Word results modestly: "suggests," "was associated with." One person’s fourteen nights cannot prove a cause.',
      'A résumé line starts with a verb, names the tool, includes a real number and claims only what you did.',
      'Next steps: Research Methods and statistics, cognitive psychology or counseling, a lab volunteer role, or a repeat with a friend.',
    ],
    words: [
      { term: 'limitation', means: 'a weakness in a study that limits what it can show' },
      { term: 'portfolio', means: 'a collection of your work that you can show others' },
      { term: 'résumé bullet', means: 'a short line describing what you did and its result' },
      { term: 'replicate', means: 'repeat a study to see if the result holds' },
    ],
    homework: {
      deed: 'Finish the one-page report, résumé line and 60-second story',
      how: '1. Write your one-page report with the five parts from the board: question, method, results with both averages and the gap, what you think, and limits with the next step. 2. Make a two-bar chart of the phase averages in Google Sheets and put it in the report. 3. Write one truthful résumé bullet using a verb, a tool and a number. 4. Say your 60-second story aloud once and time it. 5. Save the report as a PDF and keep it with your sheet, with private details removed.',
      link: 'https://support.google.com/docs/answer/63824',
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
  {
    ask: 'A neuron rests at −70 mV and threshold is −55 mV. It gets 5 excitatory inputs (+4 mV each) and 3 inhibitory inputs (−3 mV each) together. What happens?',
    replies: [
      'It fires, because five excitatory inputs are more than 15 mV',
      'It does not fire: the net is +11 mV, so it sits at −59, short of −55',
      'It fires twice, once for each kind of input',
      'It cannot fire while any inhibitory input arrives',
    ],
    right: 1,
    why: 'Five times +4 is +20 and three times −3 is −9, a net of +11. Starting from −70, the voltage is −59 mV, which is 4 mV short of threshold.',
  },
  {
    ask: 'After a stroke, a man cannot move his right arm well but speaks and sees normally. Which is the best first guess for where the damage is?',
    replies: [
      'The motor area of the left hemisphere',
      'The motor area of the right hemisphere',
      'The cerebellum on the right side',
      'The occipital lobes',
    ],
    right: 0,
    why: 'The wiring mostly crosses, so the left hemisphere controls the right side of the body. Speech and sight are normal, which points away from the language areas and the occipital lobes.',
  },
  {
    ask: 'Jin is in bed for 480 minutes. He takes 40 minutes to fall asleep and is awake 32 minutes in total during the night. What is his sleep efficiency?',
    replies: ['72%', '80%', '92%', '85%'],
    right: 3,
    why: 'Time asleep is 480 − 40 − 32 = 408 minutes. 408 ÷ 480 is 0.85, so 85 percent, right at the usual healthy mark.',
  },
  {
    ask: 'Why do good drug trials use a double-blind design?',
    replies: [
      'To keep the study cheap',
      'To make sure the drug works',
      'So neither the patients’ nor the researchers’ expectations shape the results',
      'To let patients choose their own group',
    ],
    right: 2,
    why: 'If anyone knows who got the drug, expectations can change what people report and what researchers see. Double-blinding, along with random assignment, guards against that.',
  },
  {
    ask: 'Two observers code 40 intervals of the same video and agree on 36. What is their percent agreement?',
    replies: ['36%', '90%', '95%', '4%'],
    right: 1,
    why: '36 ÷ 40 is 0.90, so 90 percent. If agreement is low, the usual fix is a clearer rule for what counts, followed by recoding.',
  },
  {
    ask: 'On an EEG, big slow bumps appear at the front electrodes each time the patient blinks. What are they?',
    replies: [
      'An eye-blink artifact, not brain activity',
      'A seizure that the technologist must report as a diagnosis',
      'Deep sleep',
      'A drug effect on the cortex',
    ],
    right: 0,
    why: 'The eyes carry an electrical charge, so blinks show up at the front electrodes. A technologist notes this as an artifact and records it, leaving interpretation to the neurologist.',
  },
  {
    ask: 'At a clinic desk, a teen hurt in practice says his headache is getting worse and he has vomited several times. What do you do?',
    replies: [
      'Offer water and check again tomorrow',
      'Book a routine visit for next week',
      'Tell him to sleep it off and rest for a week',
      'Call 911 or send him to the emergency room now, and tell the clinician',
    ],
    right: 3,
    why: 'A worsening headache and repeated vomiting after a head injury are danger signs that need emergency care. A front-desk worker never waits to see if they pass.',
  },
  {
    ask: 'A night worker drinks 200 mg of caffeine at 6:00 PM. With a half-life of 5 hours, about how much remains at 4:00 AM?',
    replies: ['100 mg', '25 mg', '50 mg', '0 mg'],
    right: 2,
    why: 'From 6 PM to 4 AM is 10 hours, which is two half-lives: 200, then 100, then 50 mg. Caffeine is not gone, and it can still affect sleep.',
  },
  {
    ask: 'You want to test whether a screens-off routine helps your sleep. Which plan is best?',
    replies: [
      'Start the routine, a fixed wake time and no caffeine all at once, then see how you feel',
      'Log seven normal nights, then seven nights with only that one change',
      'Start tonight and judge by how you feel after one night',
      'Ask a friend whether you look rested',
    ],
    right: 1,
    why: 'A baseline week and one change at a time makes a fair comparison. Changing several things, or judging after one night, leaves nothing you can separate or compare.',
  },
  {
    ask: 'Your change week averages 3.9 on rested and your normal week 2.9, but you had exams during the normal week. What is the fairest conclusion?',
    replies: [
      'It may help, but the exam week is another explanation, so say so and test again',
      'The routine clearly caused a one-point gain',
      'The data are worthless and should be thrown away',
      'Exams cannot affect sleep, so the result stands',
    ],
    right: 0,
    why: 'A gain that comes with a change in stress cannot be credited to the routine alone. State the result with its limit and repeat the test, perhaps going back to normal to see if it reverses.',
  },
];
