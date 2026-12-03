// ANAT 201 — Anatomy & Physiology I. Professor Folasade Adeyemi, the Skeleton Room
// (the Hall of Anatomy, Heartsease). Tissues and the skin, bones, joints and muscles,
// the nervous system and the senses, and the endocrine system with homeostasis —
// the first term of a two-term A&P course as it is taught today. Its stations:
// 0 the demonstration table (a block of skin; the reflex hammer and penlight, with
// Odalys), 1 the skeleton, 2 the organ models (the torso with its glands).
// The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "anat201-1",
    title: "Organization, tissues and the skin",
    minutes: 13,
    goals: [
      "Name the levels of organization and the four tissue types",
      "Name the layers of the skin and what each one does",
      "Estimate how much skin a burn covers with the rule of nines",
    ],
    steps: [
      {
        say: "Welcome to the Skeleton Room. I'm Professor Adeyemi. I spent ten years in an emergency room, and everything I knew started here.",
        board: {
          title: "ANAT 201 · Lesson 1: Tissues and the skin",
          lines: [
            "Levels: cell, tissue, organ, organ system",
            "Four tissue types",
            "The skin, our largest organ",
            "Burns: how much, how deep",
          ],
        },
      },
      { say: "The body is built in layers of complexity. Learn them in order and you can place any structure you meet, from a cell to a whole person." },
      {
        say: "Cells are the smallest living units. Similar cells working together form a tissue. Tissues combine into an organ. Organs team up as a system.",
        board: {
          title: "Levels of organization",
          lines: [
            "cell: the smallest unit of life",
            "tissue: similar cells doing one job",
            "organ: two or more tissues working as a unit",
            "organ system: organs sharing a purpose (digestive)",
            "organism: all the systems together",
          ],
        },
      },
      {
        say: "There are only four kinds of tissue. Every organ you will ever study is some mix of them.",
        board: {
          title: "The four tissue types",
          lines: [
            "Epithelial: covers surfaces, lines cavities, forms glands",
            "Connective: supports and binds; cells in a matrix",
            "Muscle: contracts (skeletal, cardiac, smooth)",
            "Nervous: sends signals (neurons and support cells)",
          ],
        },
      },
      { say: "Epithelial tissue is the body's wrapping. It forms the outer skin, the lining of your gut, and the thin air sacs in your lungs." },
      { say: "Its cells sit tightly packed in sheets with one free surface. It has no blood vessels of its own. It feeds by diffusion from the tissue underneath." },
      {
        say: "Epithelia are named by shape and layers. Flat is squamous, cube is cuboidal, tall is columnar. One layer is simple. Many layers are stratified.",
        board: {
          title: "Naming an epithelium",
          lines: [
            "Shape: squamous (flat), cuboidal, columnar (tall)",
            "Layers: simple (one) or stratified (many)",
            "Lung air sacs: simple squamous, thin for gas exchange",
            "Outer skin: stratified squamous, built to take wear",
          ],
        },
      },
      {
        check: {
          ask: "Under a microscope you see cells packed in a sheet, almost no space between them, one surface facing an open hollow. Which tissue type is it?",
          replies: ["Epithelial", "Connective", "Muscle", "Nervous"],
          right: 0,
          why: "Tightly packed cells in a sheet with a free surface is epithelium. Connective tissue would show widely spaced cells in a thick matrix.",
        },
      },
      { say: "Connective tissue is the opposite: few cells, lots of matrix, the stuff between cells. The matrix does the work." },
      { say: "Think of bone, cartilage, fat, the tendons and ligaments, and even blood. Different matrices: hard mineral, rubbery gel, fibers, fluid." },
      { say: "Muscle and nervous tissue we meet later. For now, remember what they do: muscle shortens, and nerve cells carry electrical messages." },
      {
        say: "Now an organ you can see: the skin, the largest organ of the body. It has two layers of its own, with a third tissue anchoring it from below.",
        board: {
          title: "Layers of the skin",
          lines: [
            "Epidermis: outer, stratified squamous, no blood vessels",
            "Dermis: connective tissue, vessels, nerves, glands, hair",
            "Hypodermis: fat and loose tissue under the skin",
            "(the hypodermis anchors skin, strictly it is below it)",
          ],
        },
      },
      { say: "The epidermis renews itself. Cells are born at the bottom, rise over about a month, fill with tough keratin and die. That dead surface is your armor." },
      { say: "Melanocytes in the epidermis make melanin, a pigment that shields DNA from UV light. Skin tone depends on how much and what kind of melanin." },
      { say: "The dermis is where life happens: vessels, nerve endings, sweat and oil glands, hair follicles. Fingerprints are ridges shaped by its upper layer." },
      {
        lab: {
          title: "A block of skin: how deep does it go?",
          at: 0,
          intro: "Come to the demonstration table. Odalys has a model block of skin with the layers shown in color. Let's read it.",
          steps: [
            {
              do: "Look at the block from above",
              see: "A thin pale top layer sits over a thick pink layer, and under that a yellow, fatty layer. Hairs and sweat ducts rise from the pink layer up through the pale one.",
            },
            {
              do: "Trace a scratch that bleeds",
              ask: "A deep scratch bleeds. Which layer did it reach?",
              replies: ["Epidermis only", "Dermis", "Hypodermis only"],
              right: 1,
              why: "The epidermis has no blood vessels. Bleeding means the cut reached the dermis, where the vessels are.",
            },
            {
              do: "Press a pin through the model",
              see: "The nerve endings in the pink layer are marked in blue. This is why a pinprick hurts: the dermis is full of touch and pain receptors.",
            },
            {
              do: "Read a burn on the block",
              ask: "A burn is red and painful with blisters. How deep is it?",
              replies: ["Epidermis only", "Into the dermis", "Through to the fat"],
              right: 1,
              why: "Blisters mean the burn passed the epidermis into the dermis (a second-degree, partial-thickness burn). A burn only to the epidermis is red and dry, like mild sunburn.",
            },
          ],
          record: "In your own words: why does a cut that reaches only the top layer of skin not bleed?",
          after: "Burn depth drives treatment, so the first thing a nurse learns to ask is how deep.",
        },
      },
      {
        say: "In an emergency room we also ask how much. The rule of nines gives an adult's body surface in chunks of about nine percent.",
        board: {
          title: "The rule of nines (adult)",
          lines: [
            "Head and neck 9% · each arm 9%",
            "Front of trunk 18% · back of trunk 18%",
            "Each leg 18% (front 9, back 9)",
            "Groin area about 1%",
            "Total 100%",
          ],
        },
      },
      {
        solve: {
          title: "How much body surface is burned?",
          prompt: "An adult has burns over the whole front of the trunk and the whole of the left arm. Using the rule of nines, what percent of body surface is that?",
          answer: 27,
          unit: "%",
          hints: [
            "The front of the trunk is 18%. The whole arm is a single nine.",
            "18 + 9 = ?",
          ],
          solution: "Front of trunk: 18%. Left arm: 9%. Together 18 + 9 = 27% of body surface.",
          after: "That is a number a nurse writes on a chart. It sets how much fluid the patient will need.",
        },
      },
      {
        check: {
          ask: "The cells on the surface of your skin are dead and full of keratin. Where are the new cells that replace them born?",
          replies: [
            "At the bottom of the epidermis",
            "In the dermis, then pushed up",
            "In the hypodermis",
            "On the surface itself",
          ],
          right: 0,
          why: "Epidermal cells are born at its base, rise over about a month, fill with keratin and die. The dermis below feeds them but does not make them.",
        },
      },
      {
        note: {
          prompt: "Write the four tissue types, one job each, in your own words.",
          example: "Epithelial: wraps and lines. Connective: ...",
        },
      },
      { pause: PAUSE },
      { say: "That is the foundation: four tissues, one organ you wear. Everything from here adds to it." },
    ],
    recap: [
      "Cells form tissues, tissues form organs, organs form organ systems.",
      "The four tissue types are epithelial, connective, muscle and nervous.",
      "Skin has an epidermis (no vessels), a dermis (vessels, nerves, glands) and the hypodermis beneath.",
      "The rule of nines estimates burn area: head 9, each arm 9, trunk front 18, back 18, each leg 18.",
    ],
    words: [
      { term: "tissue", means: "a group of similar cells that do one job together" },
      { term: "epithelium", means: "tissue that covers surfaces and lines cavities and organs" },
      { term: "matrix", means: "the material between the cells of connective tissue" },
      { term: "epidermis", means: "the outer layer of the skin, with no blood vessels of its own" },
      { term: "dermis", means: "the layer under the epidermis, with vessels, nerves and glands" },
      { term: "keratin", means: "the tough protein that fills dead surface skin cells" },
      { term: "melanin", means: "the pigment that shades skin and shields DNA from UV light" },
    ],
    homework: {
      deed: "Sketch the layers of the skin and label each one from memory",
      how: "On paper, draw a block of skin: epidermis, dermis, hypodermis. Mark where blood vessels, nerve endings, a hair follicle, a sweat gland and fat go. Then check against a free atlas or textbook figure and fix any mistake. 15 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "anat201-2",
    title: "Bones, joints and muscles",
    minutes: 13,
    goals: [
      "Name the major bones and regions of the skeleton",
      "Classify a joint and say what movement it allows",
      "Explain how a muscle pulls and why muscles work in pairs",
    ],
    steps: [
      {
        say: "Come stand near the skeleton. This is the framework you will keep seeing in every exam room. Let's learn to read it.",
        board: {
          title: "ANAT 201 · Lesson 2: Bones, joints, muscles",
          lines: [
            "206 bones, two divisions",
            "Joints: where bones meet",
            "Muscles: they only pull",
            "Levers and pairs",
          ],
        },
      },
      { say: "An adult has 206 bones. Eighty are the axial skeleton: skull, spine, ribs. One hundred twenty-six are the appendicular: limbs, shoulders and hips." },
      {
        say: "Bones do more than hold you up. Take the list seriously. Every item here is something that fails in some disease.",
        board: {
          title: "What bones do",
          lines: [
            "Support and shape · protect organs (skull, ribs)",
            "Movement: levers for muscles to pull",
            "Store calcium and phosphate",
            "Red marrow makes blood cells",
            "Yellow marrow stores fat",
          ],
        },
      },
      { say: "Bone is alive. Osteoblasts lay new bone down and osteoclasts break old bone down. That constant remodeling is how a broken bone heals." },
      {
        say: "Bones come in shapes. Long bones, like the femur, are levers. Flat bones, like the ribs, protect. Short bones, like the wrist, give fine motion.",
        board: {
          title: "Bones to know",
          lines: [
            "Spine: 7 cervical, 12 thoracic, 5 lumbar, sacrum, coccyx",
            "Ribs: 12 pairs, sternum in front",
            "Arm: humerus; forearm radius (thumb side) and ulna",
            "Leg: femur; shin tibia (weight-bearing) and fibula",
            "Shoulder: scapula, clavicle · Hip: pelvis",
          ],
        },
      },
      { say: "The spine's regions run top to bottom: neck, chest, lower back. 7, 12, 5. The sacrum and coccyx below began as separate bones and fused as you grew." },
      {
        lab: {
          title: "Reading the skeleton",
          at: 1,
          intro: "Walk over to the skeleton. Odalys says touch the ridges, so we will. Answer the questions as you feel your way along the model.",
          steps: [
            {
              do: "Find the long bone of the thigh",
              see: "The femur is the thickest, longest bone, with a round head that tucks into a cup in the pelvis. It is the longest and strongest bone in the body.",
            },
            {
              do: "Find the two bones of the forearm",
              ask: "With the palm facing forward, which forearm bone is on the thumb side?",
              replies: ["Ulna", "Radius", "Humerus"],
              right: 1,
              why: "The radius is on the thumb side, and it rotates around the ulna when you turn your palm. The ulna runs along the pinky side and forms the point of the elbow.",
            },
            {
              do: "Move the hip and the knee",
              ask: "The hip swings in a circle, the knee only bends and straightens. What joints are they?",
              replies: ["Hip: ball-and-socket. Knee: hinge", "Hip: hinge. Knee: ball-and-socket", "Both are pivot joints"],
              right: 0,
              why: "A ball-in-a-cup joint moves in many directions, like the hip. A hinge moves in one plane, like the knee (and the elbow).",
            },
            {
              do: "Press the skull's joints",
              see: "The plates of the skull are joined by wavy lines called sutures. They don't move. In a baby they stay flexible so the head can pass through the birth canal.",
            },
          ],
          record: "In your own words: why would a hinge joint and a ball-and-socket joint suit the knee and the hip?",
          after: "Learning the shape of a joint tells you what it can do, and what happens when it is injured.",
        },
      },
      {
        say: "Joints are sorted by movement. Fibrous joints are fixed. Cartilaginous ones give a little. Synovial joints move freely, and get hurt most.",
        board: {
          title: "Joints",
          lines: [
            "Fibrous: skull sutures; no movement",
            "Cartilaginous: spinal discs; slight movement",
            "Synovial: hip, shoulder, knee, elbow; free movement",
            "Synovial: capsule, fluid, cartilage-capped ends",
            "Ligament: bone to bone · tendon: muscle to bone",
          ],
        },
      },
      {
        check: {
          ask: "A runner tears the band of tissue that connects her thigh bone to her shin bone at the knee. What did she tear?",
          replies: ["A ligament", "A tendon", "A muscle", "Cartilage in a disc"],
          right: 0,
          why: "A ligament connects bone to bone. A tendon connects muscle to bone. (A torn ACL is exactly this kind of injury.)",
        },
      },
      { say: "Now muscle. You have more than 600 skeletal muscles. A muscle is a bundle of long cells that can do one thing: shorten." },
      { say: "Inside each cell, filaments of actin and myosin slide past each other, like hands pulling a rope. Calcium switches it on and ATP powers it." },
      {
        say: "Here are the big muscles to know. Each comes with a job, and the job is what you remember. You will find them on your own body in the homework.",
        board: {
          title: "Major muscles and what they do",
          lines: [
            "Deltoid: lifts the arm at the shoulder",
            "Pectoralis major: chest, pulls the arm in · lats: pull it down",
            "Rectus abdominis: the abdomen, bends the trunk forward",
            "Gluteus maximus: extends the hip · quadriceps: straighten knee",
            "Hamstrings: bend the knee · gastrocnemius: calf, lifts the heel",
          ],
        },
      },
      {
        say: "A muscle only pulls. So to move a joint back, you need a partner on the other side. Muscles come in opposing pairs.",
        board: {
          title: "Muscles act in pairs",
          lines: [
            "Agonist (prime mover): the muscle that does the move",
            "Antagonist: the muscle that opposes it, and relaxes",
            "Elbow bends: biceps contract, triceps relax",
            "Elbow straightens: triceps contract, biceps relax",
            "Origin: fixed end · insertion: moving end, on the bone",
          ],
        },
      },
      {
        check: {
          ask: "You kick a ball. The quadriceps on the front of the thigh straighten the knee. Which muscle group is the antagonist?",
          replies: ["Hamstrings, at the back of the thigh", "Deltoids, on the shoulder", "The quadriceps again", "The biceps of the arm"],
          right: 0,
          why: "The hamstrings bend the knee. Those are the opposite action to the quadriceps, so they are the antagonists for this movement.",
        },
      },
      { say: "Tip from Odalys: learn what a muscle does and the name makes sense. Quadriceps means four heads, and the thigh muscle has four parts." },
      {
        solve: {
          title: "Counting the spine",
          prompt: "An adult has 7 cervical, 12 thoracic and 5 lumbar vertebrae, and the sacrum and coccyx are each fused into one bone. How many separate movable vertebrae are there?",
          answer: 24,
          hints: [
            "Add the three movable regions. The sacrum and coccyx are not counted.",
            "7 + 12 = 19, then add the lumbar five.",
          ],
          solution: "7 cervical + 12 thoracic + 5 lumbar = 24 movable vertebrae. The sacrum and coccyx are fused, so they do not move separately.",
          after: "Twenty-four vertebrae, twelve pairs of ribs. A good number to have in your head for chest and back exams.",
        },
      },
      {
        explain: {
          ask: "In your own words: why do muscles come in opposing pairs, and what does each partner do?",
          look: ["pull", "antagonist", "relax", "contract"],
          model: "A muscle can only pull, never push. To move a bone back the other way, a partner muscle on the opposite side must pull. When one contracts the other relaxes, like the biceps and triceps.",
        },
      },
      { pause: PAUSE },
      { say: "Bones give the levers, joints give the hinges, muscles give the pull. Put those together and you can analyze any movement." },
    ],
    recap: [
      "An adult skeleton has 206 bones: 80 axial and 126 appendicular. Bone is living and constantly remodeling.",
      "Joints are fibrous (fixed), cartilaginous (slight) or synovial (free); ligaments join bone to bone, tendons join muscle to bone.",
      "Muscles contract by sliding actin and myosin filaments, powered by ATP and switched on by calcium.",
      "A muscle only pulls, so movements need agonist and antagonist pairs.",
    ],
    words: [
      { term: "axial skeleton", means: "the skull, spine and rib cage: the 80 bones of the body's axis" },
      { term: "synovial joint", means: "a freely moving joint with a fluid-filled capsule, like the knee or hip" },
      { term: "ligament", means: "tough tissue connecting one bone to another" },
      { term: "tendon", means: "tough tissue connecting a muscle to a bone" },
      { term: "agonist", means: "the muscle chiefly responsible for a movement" },
      { term: "antagonist", means: "the muscle that opposes the movement and relaxes during it" },
      { term: "osteoblast", means: "a cell that builds new bone" },
    ],
    homework: {
      deed: "Find ten bones and ten muscles on your own body and name them",
      how: "Stand in front of a mirror or with a friend. With your fingertips find and say aloud: clavicle, sternum, ribs, scapula, humerus, radius, ulna, patella, tibia, ankle bone. Then flex and name ten muscles: biceps, triceps, deltoid, quadriceps, hamstrings and so on. 15 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/6-1-the-functions-of-the-skeletal-system",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "anat201-3",
    title: "Nervous system and the senses",
    minutes: 13,
    goals: [
      "Describe how a neuron sends a signal across a synapse",
      "Trace a reflex arc from receptor to effector",
      "Follow light and sound from the outside world to the brain",
    ],
    steps: [
      {
        say: "Your nervous system is a living wire network. In the ER I could often tell where an injury was just by testing what the patient could feel.",
        board: {
          title: "ANAT 201 · Lesson 3: Nerves and senses",
          lines: [
            "The neuron and the signal",
            "The reflex arc",
            "The brain's parts",
            "Eye and ear",
          ],
        },
      },
      {
        say: "The basic cell is the neuron. Dendrites receive signals, the cell body processes them, and a long axon carries the message away to the next cell.",
        board: {
          title: "A neuron",
          lines: [
            "Dendrites: receive signals",
            "Cell body: holds the nucleus",
            "Axon: carries the signal away",
            "Myelin: fatty insulation that speeds the signal",
            "Axon terminals: release neurotransmitter",
          ],
        },
      },
      { say: "At rest, a neuron is about 70 millivolts more negative inside than out. That charge difference is stored energy, like a battery." },
      { say: "A signal, an action potential, is a wave: sodium rushes in, then potassium flows out, all down the axon. It is all or nothing, never half a signal." },
      { say: "Myelin makes it faster. The signal jumps between gaps in the insulation, so a myelinated axon can carry a message at over 100 meters per second." },
      { say: "Neurons do not touch. At most synapses, the gap between two cells, the signal turns chemical. Neurotransmitters cross it and bind to the next cell." },
      {
        check: {
          ask: "A drug blocks the neurotransmitter from binding to the next neuron at a synapse. What happens to the message?",
          replies: [
            "It stops at that synapse",
            "It jumps across anyway through the myelin",
            "It travels faster along the axon",
            "It reverses direction",
          ],
          right: 0,
          why: "The synapse is a chemical link. If the neurotransmitter cannot bind, the next cell never gets the signal.",
        },
      },
      {
        say: "The system has two parts. The brain and spinal cord are the central nervous system. Every nerve outside them is the peripheral nervous system.",
        board: {
          title: "Divisions of the nervous system",
          lines: [
            "CNS: brain and spinal cord",
            "PNS: nerves running to and from the body",
            "Sensory (afferent): signals toward the CNS",
            "Motor (efferent): signals away from the CNS",
            "Autonomic: sympathetic (fight or flight), parasympathetic (rest)",
          ],
        },
      },
      {
        say: "A reflex is a loop of five parts that skips the brain on the way out, so it is fast. Test one on the table and name each part as it fires.",
        board: {
          title: "The reflex arc",
          lines: [
            "1. Receptor: senses the change (a stretch, heat)",
            "2. Sensory neuron: carries the signal to the spinal cord",
            "3. Integration center: the spinal cord decides",
            "4. Motor neuron: carries the order out",
            "5. Effector: the muscle or gland that acts",
          ],
        },
      },
      {
        lab: {
          title: "The knee-jerk reflex",
          at: 0,
          intro: "Hop up on the table's edge. Odalys has a reflex hammer. A reflex is the fastest path in the nervous system, so we will test it.",
          steps: [
            {
              do: "Tap just below the kneecap",
              see: "The lower leg kicks out on its own, before you could decide to do it. The tap briefly stretched the quadriceps tendon.",
            },
            {
              do: "Trace the path of the signal",
              ask: "Where is the signal processed in a knee-jerk reflex?",
              replies: ["The spinal cord", "The cerebellum", "The cerebral cortex"],
              right: 0,
              why: "A simple reflex loops through the spinal cord only. The brain is told afterward, which is why the kick happens before you notice it.",
            },
            {
              do: "Shine a penlight into one eye",
              see: "The pupil shrinks. The other eye's pupil shrinks too, even though no light hit it. That is an involuntary reflex run by the autonomic system.",
            },
            {
              do: "Decide what a missing reflex tells you",
              ask: "A patient's knee reflex is completely absent. What does that suggest?",
              replies: ["A problem somewhere along the reflex arc", "The cerebral cortex has taken over from the spinal cord", "The muscle is too strong"],
              right: 0,
              why: "A missing reflex means the loop is broken at a sensory nerve, the spinal cord or a motor nerve. Doctors use it to locate where the problem is.",
            },
          ],
          record: "In your own words: why does your hand pull back from a hot pan before you feel the pain?",
          after: "You just saw all five parts: receptor, sensory neuron, integration center, motor neuron and effector.",
        },
      },
      {
        say: "The brain sits above all this. The cerebrum does conscious thought, in four lobes. The cerebellum smooths movement. The brainstem keeps you breathing.",
        board: {
          title: "Parts of the brain",
          lines: [
            "Frontal lobe: planning, decisions, voluntary movement",
            "Parietal: touch and body position",
            "Temporal: hearing and memory",
            "Occipital: vision",
            "Cerebellum: balance and coordination · brainstem: life support",
          ],
        },
      },
      { say: "Now the senses. Each sense is the same story: a receptor turns a form of energy into a nerve signal, and the right part of the brain reads it." },
      { say: "In the eye, light passes the cornea and lens and lands on the retina. Rods work in dim light. Cones give color and detail. The optic nerve reports it." },
      { say: "In the ear, sound shakes the eardrum. Three tiny bones pass it to the cochlea, where hair cells turn it into nerve signals. Those cells wear out." },
      {
        solve: {
          title: "How long does a signal take?",
          prompt: "A signal travels along a myelinated axon at 100 meters per second. The axon runs from the foot to the spinal cord, 1.0 meter. How many milliseconds does the trip take?",
          answer: 10,
          unit: "ms",
          hints: [
            "Time = distance ÷ speed. First find the time in seconds.",
            "1.0 ÷ 100 = 0.01 seconds. A millisecond is a thousandth of a second.",
          ],
          solution: "Time = 1.0 m ÷ 100 m/s = 0.01 s = 10 milliseconds. An unmyelinated axon at about 1 m/s would take a full second.",
          after: "That speed is why you can pull your foot off a tack before you finish thinking.",
        },
      },
      {
        check: {
          ask: "A person bumps the back of her head and temporarily sees stars and has blurry vision. Which lobe's job is vision?",
          replies: ["Occipital", "Frontal", "Parietal", "Temporal"],
          right: 0,
          why: "The occipital lobe, at the back of the brain, reads signals from the optic nerves.",
        },
      },
      {
        note: {
          prompt: "Write the five parts of a reflex arc in order, using the knee-jerk as your example.",
          example: "Receptor: stretch sensor in the tendon...",
        },
      },
      { pause: PAUSE },
      { say: "A signal starts as a sense, becomes an electrical wave, crosses chemical gaps and ends as movement or thought. That is the nervous system." },
    ],
    recap: [
      "A neuron has dendrites, a cell body and an axon; myelin makes the signal faster.",
      "An action potential is all or nothing; at a synapse the signal crosses by neurotransmitter.",
      "A reflex arc runs receptor, sensory neuron, spinal cord, motor neuron, effector.",
      "Light is turned into signals at the retina and sound at the cochlea; the occipital lobe handles vision, the temporal lobe hearing.",
    ],
    words: [
      { term: "neuron", means: "a nerve cell that sends electrical and chemical signals" },
      { term: "axon", means: "the long fiber of a neuron that carries signals away from the cell body" },
      { term: "myelin", means: "the fatty insulation on axons that speeds up the signal" },
      { term: "synapse", means: "the gap where one neuron passes a signal to the next cell" },
      { term: "neurotransmitter", means: "a chemical messenger released across a synapse" },
      { term: "reflex arc", means: "the fast, automatic path from a receptor through the spinal cord to a muscle" },
      { term: "cerebellum", means: "the part of the brain that coordinates movement and balance" },
    ],
    homework: {
      deed: "Test three reflexes on a friend or yourself and write what you saw",
      how: "Try the blink to a puff of air or a fast approaching hand, the pupil reflex (shine a phone light briefly near, not into, an eye in dim light), and the knee reflex by crossing your legs and tapping below the kneecap with the side of your hand. For each, name the receptor and the effector. Be gentle. 15 minutes.",
      link: "https://openstax.org/details/books/anatomy-and-physiology-2e",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "anat201-4",
    title: "Endocrine system and homeostasis",
    minutes: 13,
    goals: [
      "Explain homeostasis with negative and positive feedback",
      "Name the main endocrine glands and a hormone from each",
      "Describe how insulin and glucagon steady blood sugar",
    ],
    steps: [
      {
        say: "Last lesson, the body talked in fast electrical signals. Today it talks in slower chemical ones. That is the story of hormones and of balance.",
        board: {
          title: "ANAT 201 · Lesson 4: Hormones and balance",
          lines: [
            "Homeostasis: staying steady",
            "Feedback loops",
            "The endocrine glands",
            "Blood sugar as a case study",
          ],
        },
      },
      { say: "Homeostasis means keeping your inner conditions in a narrow safe range, whatever happens outside. Temperature, sugar, pH and water all work so." },
      {
        say: "Every control system has the same three parts: a sensor, a control center and an effector. Your home thermostat is the model.",
        board: {
          title: "A feedback loop",
          lines: [
            "Set point: the target value (body temp about 37 °C)",
            "Sensor detects a change",
            "Control center compares it with the set point",
            "Effector acts to bring it back",
          ],
        },
      },
      { say: "Most loops are negative feedback: the response reverses the change. Get hot and you sweat. Get cold and you shiver. The set point is restored." },
      { say: "Positive feedback is rare. It pushes the change further and ends when something finishes the job. Labor contractions and blood clotting work this way." },
      {
        check: {
          ask: "Blood pressure rises and the body responds by slowing the heart, which lowers pressure. What kind of feedback is that?",
          replies: ["Positive, because the heart changed", "Negative, because the response opposes the change", "Neither, it is not a loop", "Positive, because it helps the body"],
          right: 1,
          why: "Negative feedback means the response opposes the change. It does not mean the loop is bad. Nearly everything that keeps you stable is negative feedback.",
        },
      },
      {
        say: "The endocrine system is the body's second messaging network. Glands release hormones into the blood. Only cells with the matching receptor respond.",
        board: {
          title: "Endocrine glands and hormones",
          lines: [
            "Pituitary (base of brain): controls many other glands",
            "Thyroid (neck): thyroid hormone sets metabolism",
            "Adrenal (top of kidneys): cortisol, epinephrine",
            "Pancreas: insulin and glucagon",
            "Ovaries and testes: estrogen, progesterone, testosterone",
          ],
        },
      },
      { say: "Nerves are fast and short-lived, like a text message. Hormones are slow and long-lasting, like a letter that stays in the mailbox. Both are needed." },
      { say: "A hormone can reach every cell, but only cells with its matching receptor respond. The receptor is the lock, and the hormone is the key." },
      { say: "The hypothalamus, deep in the brain, sits at the top. It tells the pituitary what to release, and the pituitary directs the thyroid, adrenals, gonads." },
      {
        lab: {
          title: "Finding the glands on the torso model",
          at: 2,
          intro: "Head to the organ models. The torso model comes apart, and its glands are painted in color. Let's find them.",
          steps: [
            {
              do: "Open the skull and look at the base of the brain",
              ask: "A pea-sized gland hangs at the base of the brain and directs the others. What is it?",
              replies: ["Pituitary", "Thyroid", "Adrenal"],
              right: 0,
              why: "The pituitary hangs from the hypothalamus by a stalk. It is called the master gland because it controls so many others.",
            },
            {
              do: "Look at the front of the neck",
              see: "A butterfly-shaped gland wraps the windpipe just below the voice box. The thyroid makes hormones that set how fast your cells burn fuel.",
            },
            {
              do: "Lift the kidneys out of the model",
              see: "A small triangular cap sits on top of each kidney. These are the adrenal glands, which release cortisol in long stress and epinephrine in a sudden fright.",
            },
            {
              do: "Find the pancreas behind the stomach",
              ask: "Blood sugar has risen after a meal. Which pancreatic hormone is released?",
              replies: ["Insulin", "Glucagon", "Cortisol"],
              right: 0,
              why: "Insulin helps cells take in glucose and lowers blood sugar. Glucagon does the reverse when blood sugar falls.",
            },
          ],
          record: "In your own words: why is the pituitary called the master gland?",
          after: "Location tells you function. A nodule in the neck, a tumor at the skull's base: now you know what hormones that touches.",
        },
      },
      {
        say: "Take blood sugar. After you eat, glucose rises and insulin pulls it into cells. Between meals, glucagon tells the liver to release more.",
        board: {
          title: "Blood sugar loop",
          lines: [
            "Glucose high: pancreas releases insulin",
            "Insulin: cells absorb glucose, liver stores it",
            "Glucose low: pancreas releases glucagon",
            "Glucagon: liver releases stored glucose",
            "Normal fasting glucose: about 70 to 99 mg/dL",
          ],
        },
      },
      { say: "In type 1 diabetes the body makes almost no insulin. In type 2 the cells respond poorly to it. The loop is broken, so the person must step in." },
      {
        solve: {
          title: "A fever in Fahrenheit",
          prompt: "Normal body temperature is about 37 °C. A patient's temperature is 38.5 °C. Convert it to Fahrenheit: °F = °C × 9/5 + 32. What is the reading in °F?",
          answer: 101.3,
          tolerance: 0.1,
          unit: "°F",
          hints: [
            "Multiply 38.5 by 9/5, which is 1.8.",
            "38.5 × 1.8 = 69.3. Now add 32.",
          ],
          solution: "38.5 × 9/5 = 69.3. 69.3 + 32 = 101.3 °F. That is 1.5 °C above the set point, a fever the body is holding on purpose.",
          after: "A fever is the hypothalamus raising the set point, not the loop breaking. That is why you shiver while your temperature rises.",
        },
      },
      {
        explain: {
          ask: "In your own words: how does the body keep blood sugar steady after a meal and between meals?",
          look: ["insulin", "glucagon", "pancreas", "negative feedback"],
          model: "After a meal, blood sugar rises, so the pancreas releases insulin, which moves glucose into cells and the liver. Between meals it falls, so glucagon makes the liver release glucose. Each response reverses the change: negative feedback.",
        },
      },
      {
        check: {
          ask: "A person's thyroid is removed. Which job of the body is most directly affected?",
          replies: ["Setting how fast cells use energy", "Lowering blood sugar", "Producing urine", "Making red blood cells"],
          right: 0,
          why: "Thyroid hormone sets the metabolic rate, the speed at which cells burn fuel. Without it, a person is cold, slow and tired.",
        },
      },
      { pause: PAUSE },
      { say: "Remember this idea. Every system we study next term works to stay in balance, and disease is often a loop that has stopped working." },
    ],
    recap: [
      "Homeostasis keeps internal conditions in a narrow range; most loops are negative feedback.",
      "A feedback loop has a sensor, a control center and an effector working around a set point.",
      "Endocrine glands release hormones into the blood; the hypothalamus and pituitary direct the others.",
      "Insulin lowers blood sugar and glucagon raises it, a classic negative-feedback pair.",
    ],
    words: [
      { term: "homeostasis", means: "keeping the body's internal conditions steady within a narrow range" },
      { term: "negative feedback", means: "a response that reverses the change that set it off" },
      { term: "positive feedback", means: "a response that pushes the change further, until something ends it" },
      { term: "hormone", means: "a chemical messenger released into the blood by a gland" },
      { term: "pituitary", means: "the small gland at the base of the brain that directs many others" },
      { term: "insulin", means: "the pancreatic hormone that lowers blood sugar" },
      { term: "glucagon", means: "the pancreatic hormone that raises blood sugar" },
    ],
    homework: {
      deed: "Draw a feedback loop for body temperature or blood sugar",
      how: "On paper, draw a loop with its set point, sensor, control center and effector for either body temperature or blood sugar. Label which hormones or actions oppose a rise and which oppose a fall. Then draw one thing in daily life that is a loop too, like a thermostat. 15 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis",
    },
  },
];

export const EXAM = [
  {
    ask: "Which of the four tissue types has cells widely spaced in a thick matrix, and includes bone, fat and blood?",
    replies: ["Connective", "Epithelial", "Muscle", "Nervous"],
    right: 0,
    why: "Connective tissue is mostly matrix with scattered cells. Bone, cartilage, fat, tendons and blood are all connective tissue.",
  },
  {
    ask: "A cut on a hand bleeds freely and hurts a lot. What does that tell you about its depth?",
    replies: ["It reached the dermis", "It stayed within the epidermis", "It only scraped dead surface cells", "Nothing: bleeding does not depend on depth"],
    right: 0,
    why: "The epidermis has no blood vessels. Blood and pain mean the cut passed into the dermis.",
  },
  {
    ask: "A patient has burns over the whole of both legs (front and back). By the rule of nines, how much body surface is burned?",
    replies: ["18%", "27%", "36%", "45%"],
    right: 2,
    why: "Each whole leg is 18% of the body surface, so two legs are 36%.",
  },
  {
    ask: "A joint can swing in a circle and has a ball set in a cup. Which joint is it most like?",
    replies: ["The knee", "The elbow", "The skull's suture", "The hip"],
    right: 3,
    why: "A ball-and-socket joint moves in many directions, like the hip and the shoulder. The knee and the elbow are hinges.",
  },
  {
    ask: "Which structure joins a muscle to a bone?",
    replies: ["A ligament", "A tendon", "A cartilage disc", "A suture"],
    right: 1,
    why: "A tendon links muscle to bone. A ligament links bone to bone.",
  },
  {
    ask: "You straighten your elbow by contracting the triceps. What does the biceps do?",
    replies: ["Contracts as well", "Relaxes, as the antagonist", "Pushes the forearm out", "Turns into tendon"],
    right: 1,
    why: "The biceps is the antagonist for this movement and relaxes. Muscles only pull, so they work in opposing pairs.",
  },
  {
    ask: "A fast signal passes along a neuron with insulation made of myelin. What does myelin do?",
    replies: ["Slows the signal to protect the cell", "Carries neurotransmitter across the synapse", "Speeds the signal along the axon", "Stores energy for the neuron"],
    right: 2,
    why: "Myelin insulates the axon, and the signal jumps between its gaps, so it travels much faster.",
  },
  {
    ask: "A doctor taps a tendon and the leg kicks. Which part of the nervous system processes this simple reflex?",
    replies: ["The cerebral cortex", "The cerebellum", "The retina", "The spinal cord"],
    right: 3,
    why: "A simple reflex loops through the spinal cord. The brain only hears about it afterward.",
  },
  {
    ask: "On a hot day your body sweats and your temperature stays near 37 °C. Which idea does that show?",
    replies: ["Negative feedback keeping homeostasis", "Positive feedback raising the set point", "A broken feedback loop", "Hormones replacing the nervous system"],
    right: 0,
    why: "Sweating reverses the rise in temperature. A response that opposes the change is negative feedback, and it keeps the body in balance.",
  },
  {
    ask: "After a meal blood sugar rises. Which hormone does the pancreas release in response?",
    replies: ["Glucagon", "Insulin", "Cortisol", "Epinephrine"],
    right: 1,
    why: "Insulin moves glucose into cells and the liver, lowering blood sugar. Glucagon does the opposite, between meals.",
  },
];
