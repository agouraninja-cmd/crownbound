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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "anat201-5",
    title: "Practice: Tissues, Layers and Burn Cases",
    minutes: 12,
    goals: [
      "Name a tissue from a short description of its cells",
      "Read a burn's depth from how it looks and feels",
      "Check your own area total against the picture",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the names. This unit is for speed and certainty. We work cases, and I want you wrong here, where wrong is cheap.",
        board: {
          title: "ANAT 201 · Lesson 5: Tissue and skin practice",
          lines: [
            "Name a tissue from three questions",
            "Structure fits job",
            "Burn depth: layer by layer",
            "Check your own sums",
          ],
        },
      },
      {
        say: "Here is a method for any tissue question. Ask three things: are the cells packed or spread, is there a lot of matrix, and does it move or signal?",
        board: {
          title: "A tissue in three questions",
          lines: [
            "Packed in sheets, one free surface: epithelial",
            "Few cells, much matrix (bone, fat, blood): connective",
            "Cells that shorten: muscle",
            "Cells with long fibers that carry signals: nervous",
          ],
        },
      },
      { say: "Worked case. A slide shows flat cells in many layers, the top ones dead. Flat is squamous, many layers is stratified. So: stratified squamous." },
      {
        say: "Where would you expect it? Where there is rubbing and wear: the outer skin, the lining of the mouth. In anatomy, structure fits job.",
        board: {
          title: "Structure fits job",
          lines: [
            "One thin layer: easy passage (lung air sacs)",
            "Many layers: protection from wear (outer skin)",
            "Tall cells with brush-like edges: absorb (small intestine)",
            "Cells with tiny beating hairs: move mucus (airways)",
          ],
        },
      },
      {
        check: {
          ask: "A tissue lines the small intestine to absorb food: one layer of tall cells with fine brush-like edges. What is the best name?",
          replies: [
            "Stratified squamous epithelium",
            "Simple columnar epithelium",
            "Simple squamous epithelium",
            "Dense connective tissue",
          ],
          right: 1,
          why: "One layer is simple, and tall cells are columnar. Absorbing needs a thin sheet with a lot of surface, not a thick protective one.",
        },
      },
      { say: "Now burns. The mistake I see most is calling every bad-looking burn third degree. Degree is about depth, and depth is a layer name you already know." },
      {
        say: "First, second and third degree are the older names. Many hospitals now say superficial, partial thickness and full thickness. Learn both.",
        board: {
          title: "Burn depth by layer",
          lines: [
            "Superficial: epidermis only; red, dry, painful",
            "Partial thickness: into the dermis; blisters, wet, very painful",
            "Full thickness: through the dermis; white, leathery or charred",
            "Full thickness may hurt little: the nerve endings are gone",
          ],
        },
      },
      { say: "Read that last line twice. A burn that does not hurt can be the worst one, because the nerve endings in the dermis were destroyed." },
      { say: "Let's practice reading depth from cards. Two clues usually decide it: how the burn looks, and what the patient feels." },
      {
        lab: {
          title: "Reading three burn cards",
          at: 0,
          intro: "Come to the demonstration table. Odalys has laid out three burn cards with photographs and notes. Let's read each one.",
          steps: [
            {
              do: "Read card A: red, dry, painful",
              ask: "Card A shows red, dry skin with no blisters. How deep?",
              replies: ["Superficial", "Partial thickness", "Full thickness"],
              right: 0,
              why: "Red, dry and painful with no blisters means the epidermis alone was hurt, like a mild sunburn.",
            },
            {
              do: "Read card B: wet, blistered, very painful",
              ask: "Card B is wet with blisters and very painful. How deep?",
              replies: ["Superficial", "Full thickness", "Partial thickness"],
              right: 2,
              why: "Blisters and weeping mean the burn passed the epidermis into the dermis. Pain stays high because the nerve endings still work.",
            },
            {
              do: "Read card C: white, leathery, little pain",
              ask: "Card C is white and leathery, and the patient says it barely hurts. What is the best reading?",
              replies: [
                "Superficial: no pain means it is mild",
                "Partial thickness that is healing",
                "Full thickness: the nerve endings are destroyed",
              ],
              right: 2,
              why: "White, leathery skin that does not hurt is full thickness. The burn went through the dermis and took the nerve endings with it.",
            },
            {
              do: "Read the note under the cards",
              see: "Any full-thickness burn, any large burn, and any burn on the face, hands, feet or genitals needs medical care, as does a burn on a young child or an older adult.",
            },
          ],
          record: "In your own words: why can a more serious burn hurt less than a mild one?",
          after: "Depth tells you what is destroyed. That is why the first question about any burn is how deep.",
        },
      },
      {
        solve: {
          title: "Adding up a burn",
          prompt: "An adult has partial-thickness burns on the whole of the right leg (front and back) and on the back of the trunk. By the rule of nines, what percent of body surface is burned?",
          answer: 36,
          unit: "%",
          hints: [
            "A whole leg is 18%. The back of the trunk is 18%.",
            "18 + 18 = ?",
          ],
          solution: "Right leg, front and back: 18%. Back of trunk: 18%. Together: 18 + 18 = 36% of body surface.",
          after: "Good. Now the habit that catches most errors: compare your total with the picture.",
        },
      },
      { say: "On a real chart, an adult's burn is written as a percent of body surface, so a nurse knows how much fluid and care to plan for." },
      { say: "Check every sum against the body. If your total passes 100, or one arm gets more than a nine, you counted something twice or used the wrong value." },
      {
        check: {
          ask: "A student totals a burn at 126% of body surface. What is the most likely cause?",
          replies: [
            "Deep burns can add up to more than 100%",
            "A region was counted twice or given the wrong value",
            "The rule of nines only works up to 90%",
            "The skin has extra surface when it is burned",
          ],
          right: 1,
          why: "The whole body is 100%, so no burn can pass it. A total over 100 always means an arithmetic or counting slip.",
        },
      },
      { say: "A second habit: say your reasoning aloud. Tissue, layer, then conclusion. Saying it exposes the step where you guessed." },
      {
        explain: {
          ask: "In your own words: how do you tell a superficial burn from a partial-thickness one and from a full-thickness one?",
          look: ["blisters", "dermis", "epidermis", "nerve"],
          model: "A superficial burn is red, dry and painful and only reaches the epidermis. A partial-thickness burn reaches the dermis, so it blisters, weeps and hurts a lot. A full-thickness burn goes through the dermis, looks white or leathery and may not hurt because the nerve endings are destroyed.",
        },
      },
      {
        check: {
          ask: "A burn on a hand is white and leathery, and the patient says it does not hurt. What is the best response?",
          replies: [
            "It is mild, because there is no pain",
            "It is probably full thickness and needs medical care",
            "It is superficial, and cool water is all it needs",
            "It cannot be a burn if it does not hurt",
          ],
          right: 1,
          why: "No pain with a white, leathery look points to full thickness, and a hand burn needs medical care in any case.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Good work. Next time we describe where things are, and how they move, in the language every chart shares." },
    ],
    recap: [
      "Name a tissue by three questions: packed or spread, how much matrix, does it move or signal.",
      "Structure fits job: thin sheets pass things, many layers protect, brush-like edges absorb.",
      "Burn depth is a layer: superficial is epidermis, partial thickness reaches the dermis, full thickness goes through it.",
      "Check your own total against the picture; no burn can pass 100% of the body surface.",
    ],
    words: [
      { term: "stratified", means: "made of many layers of cells" },
      { term: "squamous", means: "flat, like scales" },
      { term: "columnar", means: "tall, like columns" },
      { term: "superficial burn", means: "a burn of the epidermis only; red, dry and painful" },
      { term: "partial-thickness burn", means: "a burn into the dermis; blisters and very painful" },
      { term: "full-thickness burn", means: "a burn through the dermis; white or leathery, may not hurt" },
    ],
    homework: {
      deed: "Make a one-page burn depth cheat sheet and test it on three examples",
      how: "1. On one page, write three headings: superficial, partial thickness, full thickness. 2. Under each, list how the burn looks, how it feels, and which skin layer is hurt. 3. Find three burn pictures in a free reliable reference such as your textbook or a hospital's patient-education page, cover the captions, and write your guess for each. 4. Uncover the captions, mark each guess right or wrong, and note which clue you missed. Keep the sheet. 20 minutes.",
      link: "https://medlineplus.gov/burns.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "anat201-6",
    title: "Practice: Position, Movement and Joints",
    minutes: 12,
    goals: [
      "Use directional terms correctly from the patient's point of view",
      "Name the movement a joint makes",
      "Place an injury on the body from a chart's words alone",
    ],
    steps: [
      {
        say: "Clinicians describe the body from one fixed starting posture, so that a chart means the same thing to every reader. Let's practice using it.",
        board: {
          title: "ANAT 201 · Lesson 6: Position and movement",
          lines: [
            "Anatomical position",
            "Directional terms",
            "Movements at a joint",
            "Planes of the body",
          ],
        },
      },
      {
        say: "Anatomical position: standing, facing forward, feet flat, arms at the sides with the palms turned forward. Every direction is measured from there.",
        board: {
          title: "Directions, from anatomical position",
          lines: [
            "Right and left are the PATIENT'S right and left",
            "Superior (up) and inferior (down)",
            "Anterior (front) and posterior (back)",
            "Medial (toward the midline) and lateral (away from it)",
          ],
        },
      },
      {
        say: "Two more pairs matter for the limbs. Proximal means nearer the trunk, distal means farther from it. The elbow is proximal to the wrist.",
        board: {
          title: "Limb terms",
          lines: [
            "Proximal: nearer the trunk (the elbow)",
            "Distal: farther from the trunk (the fingertip)",
            "Superficial: nearer the surface",
            "Deep: farther from the surface",
          ],
        },
      },
      { say: "The common slip is writing 'left' from your own view as you face the patient. The chart means the patient's left. Picture them standing, then check." },
      {
        check: {
          ask: "In anatomical position, the palms face forward. Compared with the radius, where is the ulna on the forearm?",
          replies: ["Lateral", "Medial", "Proximal", "Distal"],
          right: 1,
          why: "With the palms forward, the thumb side is lateral and the little-finger side is medial. The ulna runs along the little-finger side, so it is medial to the radius.",
        },
      },
      {
        say: "Movements come in pairs. Flexion makes the angle at a joint smaller, extension makes it larger. Abduction moves a limb away from the midline.",
        board: {
          title: "Movements at a joint",
          lines: [
            "Flexion: bend; the angle gets smaller",
            "Extension: straighten; the angle gets larger",
            "Abduction: away from the midline; adduction: toward it",
            "Rotation: turning about the bone's long axis",
            "Circumduction: swinging in a circle, as at the shoulder",
          ],
        },
      },
      { say: "Memory aid: to abduct is to take away. Lift your arm out sideways, that is abduction at the shoulder. Lower it again, that is adduction." },
      {
        say: "Planes are the cuts used to talk about slices of the body, such as a CT scan. There are three, and you can name them from what they separate.",
        board: {
          title: "Three planes",
          lines: [
            "Sagittal: splits the body into left and right parts",
            "Frontal (coronal): splits it into front and back parts",
            "Transverse: splits it into upper and lower parts",
            "A CT scan shows the body in thin slices",
          ],
        },
      },
      { say: "Why do clinicians care? A report that says 'fracture of the distal radius' tells a surgeon the spot without a picture." },
      { say: "Now we practice on the skeleton. Odalys says touch the bones. I say name the direction every time you touch one." },
      {
        lab: {
          title: "Moving the skeleton through its joints",
          at: 1,
          intro: "Walk to the skeleton. We will stand it in anatomical position and move it, naming every direction and movement as we go.",
          steps: [
            {
              do: "Bend the elbow of the model",
              ask: "The angle at the elbow gets smaller. What movement is it?",
              replies: ["Extension", "Flexion", "Abduction"],
              right: 1,
              why: "A smaller joint angle is flexion. Straightening again would be extension.",
            },
            {
              do: "Swing the model's arm out to the side",
              see: "The arm moves away from the midline of the body. That is abduction at the shoulder, and bringing it back is adduction.",
            },
            {
              do: "Find the kneecap",
              ask: "Where is the kneecap, the patella, relative to the knee joint?",
              replies: ["Posterior", "Anterior", "Medial"],
              right: 1,
              why: "The patella sits on the front of the knee, so it is anterior.",
            },
            {
              do: "Trace the radius from elbow to wrist",
              see: "The end of the radius at the elbow is its proximal end. The end at the wrist is its distal end, which is where the radius is most often broken in a fall on the hand.",
            },
          ],
          record: "In your own words: describe where your own kneecap is using at least two directional terms.",
          after: "A chart that says 'lateral, distal' needs no picture if you know these words.",
        },
      },
      {
        solve: {
          title: "Counting the bones of a hand",
          prompt: "Each hand has 27 bones. Eight are wrist bones (carpals) and five are palm bones (metacarpals). The rest are finger bones, the phalanges. How many phalanges are in one hand?",
          answer: 14,
          hints: [
            "Subtract the carpals and the metacarpals from 27.",
            "27 − 8 − 5 = ?",
          ],
          solution: "27 − 8 − 5 = 14. That matches the count: each of the four fingers has 3 phalanges and the thumb has 2, so 4 × 3 + 2 = 14.",
          after: "Always check a count against a second way of counting, as we just did.",
        },
      },
      { say: "That counting trick works for any total: break it into parts that are easy to count, then add them back up to check." },
      { say: "Checking tip: reread your note as if you were a stranger. Could someone find the exact spot from your words alone, with no picture?" },
      {
        check: {
          ask: "A chart says: 'abrasion, lateral aspect of the distal left forearm.' Where is it?",
          replies: [
            "The little-finger side of the left forearm, near the elbow",
            "The front of the left upper arm",
            "The thumb side of the left forearm, near the wrist",
            "The thumb side of the right forearm, near the elbow",
          ],
          right: 2,
          why: "Lateral is the thumb side of the forearm in anatomical position. Distal is the end near the wrist. Left means the patient's left.",
        },
      },
      {
        note: {
          prompt: "Write three directional terms, each with an example from your own body.",
          example: "My knee is distal to my hip. My little finger is medial to...",
        },
      },
      {
        check: {
          ask: "A physical therapist asks a patient to extend the knee. What does the patient do?",
          replies: [
            "Bends the knee more",
            "Swings the leg out sideways",
            "Turns the thigh inward",
            "Straightens the knee",
          ],
          right: 3,
          why: "Extension increases the angle at a joint, so extending the knee means straightening it.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Next, we trace nerve signals and predict what happens when one pathway is broken." },
    ],
    recap: [
      "Anatomical position is the fixed starting posture; left and right are the patient's.",
      "Superior, inferior, anterior, posterior, medial, lateral, proximal and distal name where one part is from another.",
      "Flexion and extension change a joint's angle; abduction and adduction move a limb away from or toward the midline.",
      "Sagittal, frontal and transverse planes cut the body into left and right, front and back, upper and lower.",
    ],
    words: [
      { term: "anatomical position", means: "standing, facing forward, palms forward; the fixed starting posture" },
      { term: "proximal", means: "nearer the trunk" },
      { term: "distal", means: "farther from the trunk" },
      { term: "flexion", means: "bending a joint so its angle gets smaller" },
      { term: "extension", means: "straightening a joint so its angle gets larger" },
      { term: "abduction", means: "moving a limb away from the midline" },
      { term: "adduction", means: "moving a limb toward the midline" },
    ],
    homework: {
      deed: "Name ten body movements on yourself, using flexion, abduction and the rest",
      how: "1. Stand in anatomical position in front of a mirror. 2. Move each of these gently and say its name aloud: elbow, knee, hip, shoulder, wrist and neck. 3. Write the movement in one line each, such as 'shoulder: abduction, arm out to the side'. 4. Add one directional term for a scar, freckle or bruise on your body. 5. Check your list against a free A&P reference and fix any slip. Move only as far as is comfortable. 20 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "anat201-7",
    title: "Practice: Nerve Pathways and Reflex Tests",
    minutes: 13,
    goals: [
      "Trace a signal through a reflex arc in order",
      "Predict what is lost when a sensory or a motor nerve is cut",
      "Work a signal's travel time and keep the units straight",
    ],
    steps: [
      {
        say: "Unit one gave you the parts of a nerve pathway. Now we trace them, and then we predict what a broken pathway does. That is how clinicians think.",
        board: {
          title: "ANAT 201 · Lesson 7: Nerve pathways",
          lines: [
            "A pathway, in order",
            "Predict what is lost",
            "Testing reflexes",
            "Speed, distance and time",
          ],
        },
      },
      {
        say: "Learn the order cold. A receptor notices, a sensory neuron carries it in, the spinal cord or brain decides, and a motor neuron carries the order out.",
        board: {
          title: "A pathway, in order",
          lines: [
            "Receptor notices a stimulus",
            "Sensory (afferent) neuron carries it in",
            "Spinal cord or brain integrates",
            "Motor (efferent) neuron carries the order out",
            "Effector (muscle or gland) responds",
          ],
        },
      },
      { say: "A memory trick: afferent arrives, efferent exits. Both words are from the point of view of the spinal cord and brain." },
      { say: "Worked case. You touch a hot pan and your hand jerks away before you feel pain. The move comes first: a spinal reflex does not wait for the brain." },
      { say: "The pain reaches your brain a moment later, along a branch going up the cord. The reflex protects you first, and the brain learns afterward." },
      {
        check: {
          ask: "In a reflex arc, what comes immediately after the sensory neuron?",
          replies: ["The effector", "The receptor", "The integration center", "The motor neuron"],
          right: 2,
          why: "The sensory neuron brings the message to the integration center, the spinal cord or brain. The motor neuron comes after that, then the effector.",
        },
      },
      {
        say: "Now the skill that matters on the job: prediction. Given a loss of feeling or of movement, you can say which kind of fiber was hurt.",
        board: {
          title: "Predict the loss",
          lines: [
            "Sensory nerve cut: numb, but can still move",
            "Motor nerve cut: weak or paralyzed, can still feel",
            "Most nerves are mixed: both kinds in one cable",
            "Cord injured: loss below the injury, both kinds",
          ],
        },
      },
      { say: "Numb means sensory. Weak means motor. When both are lost below one level of the body, think of the spinal cord." },
      {
        say: "Clinicians use a handful of standard reflex tests. Each one checks a known pathway, so a missing one tells them where to look.",
        board: {
          title: "Common reflex tests",
          lines: [
            "Pupil light reflex: penlight from the side; the pupil narrows",
            "Knee jerk: tap below the kneecap; the leg kicks",
            "Blink reflex: a puff of air; the eyelid closes",
            "Each test checks a different pathway",
          ],
        },
      },
      { say: "Odalys will be our patient, so no one is harmed. On real people only trained staff do these tests. You are learning what the tests find." },
      {
        lab: {
          title: "Pupils and knee: two reflex tests",
          at: 0,
          intro: "Come to the demonstration table. Odalys has a penlight and a reflex hammer. We will watch two reflexes and ask what each test tells us.",
          steps: [
            {
              do: "Dim the lights and look at Odalys's pupils",
              see: "Both pupils are wide in the dim light, which lets in more light to the eye.",
            },
            {
              do: "Shine the penlight in from the side, one eye at a time",
              ask: "The pupil narrows. Which part is the effector in this reflex?",
              replies: ["The retina", "The muscle of the iris", "The optic nerve"],
              right: 1,
              why: "The retina is the receptor and the optic nerve is the sensory pathway. The muscle of the iris is the effector that narrows the pupil.",
            },
            {
              do: "Tap just below the kneecap with the reflex hammer",
              see: "The leg kicks out. The tap stretches a tendon, the stretch is sensed, and the spinal cord sends a motor signal straight back to the thigh muscle.",
            },
            {
              do: "Imagine the kick is missing on one side",
              ask: "A patient's knee jerk is missing on the left only. What could explain it?",
              replies: [
                "A problem anywhere on that reflex arc",
                "The brain forgot to send the order",
                "Reflexes are voluntary",
                "The patient is not trying",
              ],
              right: 0,
              why: "A reflex needs every link: receptor, sensory nerve, cord, motor nerve and muscle. A break in any one can silence it, so the test tells you to look further.",
            },
          ],
          record: "In your own words: list the parts of the knee-jerk arc in order.",
          after: "A tap and a flashlight tell a clinician a lot, because every reflex is a short pathway with a known route.",
        },
      },
      { say: "Notice what those tests did not do: they did not diagnose. They narrowed where to look, which is what a screening test is for." },
      {
        solve: {
          title: "How long does a touch take?",
          prompt: "A touch signal travels 1.5 m from the foot to the brain along fast, myelinated fibers at about 60 m/s. How many milliseconds does it take? (1 second = 1000 milliseconds.)",
          answer: 25,
          unit: "ms",
          hints: [
            "Time = distance ÷ speed. First get the time in seconds.",
            "1.5 ÷ 60 = 0.025 seconds. Now convert to milliseconds.",
          ],
          solution: "Time = 1.5 m ÷ 60 m/s = 0.025 s. Multiply by 1000 to get milliseconds: 0.025 × 1000 = 25 ms.",
          after: "Most slips in this kind of problem are unit slips. Say the unit at every line.",
        },
      },
      { say: "Check by asking if the answer is believable. A touch reaching the brain in 25 thousandths of a second fits what people feel: it seems instant." },
      {
        check: {
          ask: "After a stroke, a man can feel a pinch on his right hand but cannot move that hand. Which pathways are mainly hurt?",
          replies: [
            "The skin's touch receptors",
            "The sensory pathways",
            "The motor pathways",
            "The hormone pathways",
          ],
          right: 2,
          why: "He can feel, so the sensory side works. He cannot move, so the pathways that carry movement orders are the ones damaged.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a reflex act faster than a decision to move?",
          look: ["spinal cord", "brain", "shorter", "protect"],
          model: "A reflex is a short loop. The signal goes to the spinal cord, which sends the order straight back out, without waiting for the brain to think. A decision has to travel to the brain and back, so it takes longer. Reflexes protect us from harm quickly.",
        },
      },
      {
        check: {
          ask: "A woman has numbness in her foot but her ankle muscles are strong. Which kind of fibers are mainly hurt?",
          replies: ["Sensory", "Motor", "Both equally", "Neither: the loss is in muscle"],
          right: 0,
          why: "Numbness is a loss of feeling, which travels on sensory fibers. Strength is intact, so the motor fibers work.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Next time, glands and loops. We build feedback loops from cases you have not seen, and read lab numbers the way a clinician does." },
    ],
    recap: [
      "A reflex arc runs receptor, sensory neuron, integration center, motor neuron, effector.",
      "Cut a sensory nerve and you lose feeling; cut a motor nerve and you lose movement.",
      "A missing reflex means a break somewhere on its arc, so the test points the clinician to look further.",
      "Travel time is distance divided by speed; keep the units straight and check the answer is believable.",
    ],
    words: [
      { term: "afferent", means: "carrying signals toward the spinal cord or brain" },
      { term: "efferent", means: "carrying signals away from the spinal cord or brain" },
      { term: "effector", means: "the muscle or gland that responds" },
      { term: "integration", means: "the spinal cord or brain deciding what to do with a signal" },
      { term: "pupillary reflex", means: "the pupil narrowing when light shines in the eye" },
    ],
    homework: {
      deed: "Draw three reflex arcs and mark where a break would cause each loss",
      how: "1. On paper, draw the arc for pulling a hand from a hot pan, the knee jerk and the pupil's response to light. 2. Label receptor, sensory nerve, integration center, motor nerve and effector in each. 3. Next to each arc, write what you would see if the sensory nerve were cut, and what you would see if the motor nerve were cut. 4. Check against a free textbook figure and fix any slip. 25 minutes.",
      link: "https://openstax.org/details/books/anatomy-and-physiology-2e",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "anat201-8",
    title: "Practice: Feedback Loops and Hormone Pairs",
    minutes: 13,
    goals: [
      "Build a feedback loop for a case you have not seen",
      "Read a pair of hormone results as a clue, not a diagnosis",
      "Convert and state units for blood sugar",
    ],
    steps: [
      {
        say: "Unit one asked you to build a loop once. Today you build loops from new cases, and read the numbers a clinician reads.",
        board: {
          title: "ANAT 201 · Lesson 8: Loops and hormones",
          lines: [
            "Build a loop in four steps",
            "The thyroid loop",
            "Reading a pair of results",
            "Units for blood sugar",
          ],
        },
      },
      {
        say: "Any loop can be built in four questions. What is controlled? What senses it? What decides? What pushes it back?",
        board: {
          title: "Build any loop",
          lines: [
            "1. What is controlled? Name its set point",
            "2. What sensor notices a change?",
            "3. What control center decides?",
            "4. What effector pushes it back?",
            "Then: does the response reverse or amplify the change?",
          ],
        },
      },
      { say: "Worked case: a hot day. Skin and brain sensors notice, the hypothalamus decides, and sweat glands and wider skin vessels let heat go." },
      { say: "Notice the shape. A sensor, a decision and a response, every time. The names change from case to case but the four parts do not." },
      {
        say: "Now a hormone loop. The pituitary releases TSH, which tells the thyroid to make hormone. High thyroid hormone tells it to release less TSH.",
        board: {
          title: "The thyroid loop",
          lines: [
            "Pituitary releases TSH (thyroid-stimulating hormone)",
            "TSH tells the thyroid to make thyroid hormone",
            "Thyroid hormone rises in the blood",
            "The pituitary senses it and releases less TSH",
            "Negative feedback: the output shuts off its own input",
          ],
        },
      },
      {
        check: {
          ask: "Thyroid hormone in the blood is too high. In a working loop, what happens to TSH?",
          replies: ["It rises", "It does not change", "It falls", "It turns into insulin"],
          right: 2,
          why: "High thyroid hormone is sensed by the pituitary, which releases less TSH. Less TSH means less thyroid hormone is made. That is negative feedback.",
        },
      },
      { say: "Why does this loop matter? Because most thyroid problems show up as a loop running too high or too low, and the numbers show which." },
      {
        say: "This helps you read lab results. Clinicians often order thyroid hormone and TSH together, because the pair tells you where a problem sits.",
        board: {
          title: "Reading a pair of results",
          lines: [
            "Low thyroid hormone, high TSH: thyroid underactive",
            "High thyroid hormone, low TSH: thyroid overactive",
            "Low hormone and low TSH: suspect the pituitary",
            "A pattern is a clue, not a diagnosis",
          ],
        },
      },
      { say: "Keep the scope clear. You are learning to read a pattern. You are not diagnosing anyone. A diagnosis takes a clinician, a history and an exam." },
      {
        lab: {
          title: "Following a hormone through the torso",
          at: 2,
          intro: "Go to the organ models. The torso model comes apart and its glands are painted in color. We will follow a few messages from gland to target.",
          steps: [
            {
              do: "Find the pituitary, then the thyroid in the neck",
              ask: "Which gland does TSH tell to make hormone?",
              replies: ["The adrenal", "The thyroid", "The pancreas"],
              right: 1,
              why: "TSH is the thyroid-stimulating hormone. Its target is the thyroid gland in the neck.",
            },
            {
              do: "Lift the stomach to find the pancreas",
              see: "The pancreas lies behind the stomach. Its insulin and glucagon move blood sugar down and up.",
            },
            {
              do: "Find the cap on top of each kidney",
              ask: "Which gland gives a sudden surge of epinephrine in a fright?",
              replies: ["The thyroid", "The pituitary", "The adrenal"],
              right: 2,
              why: "The adrenal glands, on top of the kidneys, release epinephrine in a sudden fright and cortisol in long stress.",
            },
            {
              do: "Check the hypothalamus above the pituitary",
              see: "The hypothalamus sits above the pituitary and controls it. It links the nervous system to the hormone system, which is why a fright and a fever both start there.",
            },
          ],
          record: "In your own words: name the gland, its hormone and one target for each of the thyroid and the adrenal.",
          after: "Once you can see where the glands are, a lab result reads like a map.",
        },
      },
      { say: "Hormone numbers come with units, and units trip people up. The next problem is one nurses do in their heads, so we will do it slowly." },
      {
        solve: {
          title: "A glucose reading in two units",
          prompt: "In the U.S., blood sugar is reported in mg/dL. Many countries use mmol/L. To convert, divide the mg/dL number by 18. A fasting reading is 126 mg/dL. What is it in mmol/L?",
          answer: 7,
          tolerance: 0.1,
          unit: "mmol/L",
          hints: [
            "Divide the mg/dL number by 18.",
            "126 ÷ 18 = ?",
          ],
          solution: "126 mg/dL ÷ 18 = 7.0 mmol/L. Both numbers describe the same blood sugar; only the unit differs.",
          after: "Always write the unit. A number alone is how mistakes begin.",
        },
      },
      {
        check: {
          ask: "A chart says 'glucose 5.4' with no unit. In which unit is that a normal fasting value?",
          replies: ["mg/dL", "beats per minute", "mmol/L", "mmHg"],
          right: 2,
          why: "5.4 mmol/L is about 97 mg/dL, a normal fasting value. A glucose of 5.4 mg/dL would be life-threatening, so the unit decides everything.",
        },
      },
      { say: "A rule for the whole unit. When you get a number, ask what it is measured in, what normal looks like, and which loop it belongs to." },
      { say: "And when a loop fails, ask which part failed: the sensor, the control center or the effector. That question beats guessing." },
      {
        explain: {
          ask: "In your own words: how does the thyroid loop shut itself off, and what would a high TSH with low thyroid hormone tell you?",
          look: ["TSH", "pituitary", "negative feedback", "underactive"],
          model: "When thyroid hormone is high, the pituitary releases less TSH, so the thyroid makes less. That is negative feedback. A high TSH with low thyroid hormone means the pituitary is calling and the thyroid is not answering: a clue that the thyroid is underactive.",
        },
      },
      {
        check: {
          ask: "During labor, stretch of the cervix triggers oxytocin, which strengthens contractions, which stretch the cervix more. What kind of loop is this?",
          replies: ["Negative feedback", "Positive feedback", "No loop at all", "A reflex arc"],
          right: 1,
          why: "The response pushes the change further, until the baby is born. That is positive feedback. Most loops that keep the body steady are negative.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "That ends practice. Next unit we leave the lab and meet the people who use all this at work." },
    ],
    recap: [
      "Build any loop with four questions: what is controlled, what senses it, what decides, what pushes it back.",
      "In the thyroid loop, high thyroid hormone lowers TSH; the two results together show where a problem sits.",
      "A pattern in lab results is a clue, not a diagnosis; only a clinician diagnoses.",
      "Blood sugar in mg/dL divided by 18 gives mmol/L; always write the unit.",
    ],
    words: [
      { term: "set point", means: "the target value a control system aims to hold" },
      { term: "TSH", means: "the pituitary hormone that tells the thyroid to make thyroid hormone" },
      { term: "hypothalamus", means: "the brain region above the pituitary that links nerves to hormones" },
      { term: "mg/dL", means: "milligrams per deciliter; the U.S. unit for blood sugar" },
      { term: "mmol/L", means: "millimoles per liter; the unit for blood sugar in many countries" },
    ],
    homework: {
      deed: "Build three feedback loops from everyday life and your body",
      how: "1. Pick three: body temperature on a hot day, blood sugar after a meal, and one from daily life such as a home thermostat. 2. For each loop, write the set point, sensor, control center and effector in four lines. 3. Mark each as negative or positive feedback and say why. 4. Check one loop against a free reference and fix any slip. Keep the page. 25 minutes.",
      link: "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "anat201-9",
    title: "On the Job: Skin Checks and Pressure Injuries",
    minutes: 13,
    goals: [
      "Say where pressure injuries form and why",
      "Name the stages of a pressure injury",
      "Report a skin change in four parts with SBAR",
    ],
    steps: [
      {
        say: "Now we leave practice and go to work. Each lesson in this unit is one real case, with the tools and the paperwork people use today.",
        board: {
          title: "ANAT 201 · Lesson 9: Skin on the job",
          lines: [
            "A resident who cannot move",
            "Where pressure injuries form",
            "The stages",
            "Reporting with SBAR",
          ],
        },
      },
      { say: "Your case. Mr. Alvarez is 84 and lives in a care home. He spends most of the day in bed or a chair." },
      { say: "You are the nursing assistant. While bathing him, you see a red patch on his lower back." },
      {
        say: "Why there? Skin pressed between a bone and a surface loses its blood flow. The skin over bone with little padding is the most at risk.",
        board: {
          title: "Where pressure injuries form",
          lines: [
            "Over bony points: tailbone (sacrum), heels, hips",
            "Also elbows, shoulder blades, back of the head",
            "Cause: pressure, often with friction or moisture",
            "Prevent: reposition, cushion, keep skin clean and dry",
          ],
        },
      },
      { say: "Notice you already know every word here: epidermis, dermis, bone. The job is the same anatomy, used as a checklist." },
      {
        say: "Teams rate risk with a tool such as the Braden Scale, and stage the injury once it exists. A stage says how deep the damage goes.",
        board: {
          title: "Pressure injury stages (U.S.)",
          lines: [
            "Stage 1: red skin that stays red when pressed; unbroken",
            "Stage 2: partial thickness; blister or shallow open sore",
            "Stage 3: full thickness; fat may show",
            "Stage 4: deeper still; muscle or bone may show",
          ],
        },
      },
      {
        check: {
          ask: "The red patch on Mr. Alvarez's lower back stays red when pressed, and the skin is unbroken. Which stage fits?",
          replies: ["Stage 3", "Stage 1", "Stage 2", "Stage 4"],
          right: 1,
          why: "Red skin that stays red under pressure with no break is stage 1. Healthy red skin turns pale when pressed and then flushes back.",
        },
      },
      { say: "Know your role. A nursing assistant often sees the skin first. You do not stage or treat it. You look, protect the skin and report." },
      { say: "Safe care is simple: keep pressure off the patch, do not rub or massage a red area, keep skin clean and dry, and follow the repositioning plan." },
      { say: "Moisture matters too. Skin that stays wet from sweat or leaks breaks down faster, which is why 'clean and dry' is on the board." },
      { say: "Now practice on the model. Find where a body presses on a bed, then see how a stage 1 patch behaves under a finger." },
      {
        lab: {
          title: "A skin check on the model",
          at: 0,
          intro: "Come to the demonstration table. Odalys has laid a model figure on its back with a pressure patch marked. Let's do the check.",
          steps: [
            {
              do: "Look over the figure lying on its back",
              ask: "Which spots take the most pressure on a person lying on the back?",
              replies: ["The tailbone and heels", "The palms", "The belly"],
              right: 0,
              why: "The tailbone and heels have bone close under thin skin, and they carry body weight when lying on the back.",
            },
            {
              do: "Press the red patch and release it",
              see: "On the model, the patch stays red. Healthy skin would turn pale under your finger and then flush. A patch that stays red is the sign of stage 1.",
            },
            {
              do: "Look at the heel, which is dark and boggy",
              ask: "A heel looks dark red-purple and feels boggy. What do you do?",
              replies: [
                "Rub it hard to restore blood flow",
                "Float the heel off the bed and tell the nurse",
                "Wait a week to see what happens",
              ],
              right: 1,
              why: "Take pressure off, do not rub, and report it right away. Deep tissue damage can worsen quickly.",
            },
            {
              do: "Fill in the care chart",
              see: "Use plain words: where it is, how big in centimeters, its color, whether the skin is open, what the resident says about pain, and the time you saw it.",
            },
          ],
          record: "In your own words: why is rubbing a red patch the wrong thing to do?",
          after: "A skin check takes a minute. Done every day, it can save a person from a wound that takes months to heal.",
        },
      },
      {
        solve: {
          title: "A turning schedule",
          prompt: "Mr. Alvarez's care plan says to reposition him every 2 hours around the clock. How many repositionings should happen in 24 hours?",
          answer: 12,
          hints: [
            "How many 2-hour blocks fit in 24 hours?",
            "24 ÷ 2 = ?",
          ],
          solution: "24 hours ÷ 2 hours per turn = 12 repositionings in a day.",
          after: "Twelve chances a day to catch a red patch early.",
        },
      },
      { say: "Why a script? A nurse gets many reports an hour. SBAR puts the point first, so the one that matters is not buried." },
      {
        say: "Now the report. Nurses use a four-part script called SBAR: Situation, Background, Assessment, Recommendation. It is short on purpose.",
        board: {
          title: "SBAR in thirty seconds",
          lines: [
            "S: who you are and what you found, in a sentence",
            "B: background that matters (age, mobility, plan)",
            "A: what you see and measured, with no guesses",
            "R: what you ask for ('Please come look today')",
          ],
        },
      },
      {
        code: {
          title: "Write the SBAR report",
          kind: "write",
          prompt: "Write four short labeled lines, Situation, Background, Assessment and Recommendation, reporting Mr. Alvarez's patch to the nurse. Say where it is, how wide it is in cm, and what you saw.",
          starter: "Situation: ",
          tests: [
            { name: "All four labels", uses: "Situation[\\s\\S]*Background[\\s\\S]*Assessment[\\s\\S]*Recommendation" },
            { name: "Between 40 and 140 words", words: [40, 140] },
            { name: "Names the place (lower back or tailbone)", uses: "lower back|tailbone|sacrum" },
            { name: "Gives a size in cm", uses: "\\d+\\s?(cm|centimeters)" },
            { name: "No guessing words", lacks: "I think|maybe|probably", flags: "i" },
          ],
          hints: [
            "Situation is one sentence: who you are and what you found.",
            "Assessment holds what you saw and measured: place, size in cm, color, skin open or closed.",
          ],
          solution: "Situation: I am the assistant with Mr. Alvarez in room 12. I found a red area on his lower back.\nBackground: He is 84, stays in bed most of the day and is repositioned every 2 hours.\nAssessment: The patch is about 4 cm wide over the tailbone. The skin is unbroken and stays red when pressed. He says it feels tender.\nRecommendation: Please come and look at it today. I have kept him off his back until you arrive.",
          review: "The professor looks for four clearly labeled parts, a place and a size, observations rather than guesses, and a clear request.",
          after: "That took under a minute to say. A nurse who hears it knows what to do next.",
        },
      },
      {
        check: {
          ask: "In an SBAR report, which sentence belongs in the Assessment?",
          replies: [
            "He is 84 and lives in room 12",
            "He was turned at 10:00",
            "The patch is 4 cm wide and does not turn pale when pressed",
            "Please come look at it today",
          ],
          right: 2,
          why: "The Assessment is what you see and measured. Age and the turning schedule are Background; the request is Recommendation.",
        },
      },
      {
        note: {
          prompt: "List the places pressure injuries form most often, and one way to take pressure off each.",
          example: "Heels: float them off the bed with a pillow under the calves...",
        },
      },
      {
        check: {
          ask: "A resident's daughter asks what stage the sore is and which cream to use. What is the best answer?",
          replies: [
            "Tell her the stage you think it is and suggest a cream",
            "Say the nurse will assess it and talk with her, and that you have reported what you saw",
            "Tell her you cannot speak to families",
            "Tell her to ask the doctor next month",
          ],
          right: 1,
          why: "Staging and treatment belong to the nurse or provider. You are honest about what you saw and make sure the right person knows.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Nobody expects you to cure a sore. They expect a sharp eye, plain words, and a report that gets to the nurse in time." },
    ],
    recap: [
      "Pressure injuries form over bony points where pressure cuts off blood flow, such as the tailbone and heels.",
      "Stage 1 is red skin that stays red under pressure; stages 2 to 4 go progressively deeper.",
      "A nursing assistant looks, protects the skin and reports; the nurse stages and treats.",
      "SBAR gives four parts: Situation, Background, Assessment, Recommendation.",
    ],
    words: [
      { term: "pressure injury", means: "damage to skin and tissue from pressure, often over a bony point" },
      { term: "sacrum", means: "the triangular bone at the base of the spine, the tailbone area" },
      { term: "repositioning", means: "changing a person's position on a schedule to relieve pressure" },
      { term: "SBAR", means: "a four-part script: Situation, Background, Assessment, Recommendation" },
      { term: "Braden Scale", means: "a checklist that scores a person's risk of pressure injury" },
    ],
    homework: {
      deed: "Write an SBAR report for a made-up skin case and time yourself saying it",
      how: "1. Read the MedlinePlus page on pressure sores, about 10 minutes. 2. Make up a resident and a skin finding: where, how big in cm, what it looks like. 3. Write the four SBAR lines on one page, using only what you could see and measure. 4. Read it aloud and time yourself; aim for under 40 seconds. 5. Keep the page. 25 minutes.",
      link: "https://medlineplus.gov/pressuresores.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "anat201-10",
    title: "On the Job: Mobility, Range of Motion and X-rays",
    minutes: 13,
    goals: [
      "Read the anatomy words in a simple X-ray report",
      "Explain how range of motion is measured and recorded",
      "Say what an aide does, and does not do, in therapy",
    ],
    steps: [
      {
        say: "Your next case is in a physical therapy clinic. You are the aide, and today's patient is coming back after a broken wrist.",
        board: {
          title: "ANAT 201 · Lesson 10: Mobility on the job",
          lines: [
            "A wrist after a cast",
            "Reading an X-ray report",
            "Measuring range of motion",
            "Notes and safety",
          ],
        },
      },
      { say: "Ms. Okoye is 52. She tripped on a curb and broke her right wrist. The cast came off this week. Before she arrives, you read her chart." },
      {
        say: "The X-ray report says: transverse fracture of the distal radius, healing, no displacement. Every word of that is yours already.",
        board: {
          title: "Reading the report",
          lines: [
            "Transverse: the break runs straight across the bone",
            "Distal radius: the wrist end of the radius",
            "Displacement: the broken ends have slipped out of line",
            "A report describes; the clinician decides the plan",
          ],
        },
      },
      { say: "Bone heals by remodeling: osteoblasts build and osteoclasts clear. But after weeks in a cast, the muscles are weak and the joint is stiff." },
      { say: "That is the therapist's job: win back range of motion, strength and use of the hand." },
      {
        say: "Range of motion, ROM, is how far a joint moves, in degrees. A tool called a goniometer measures it.",
        board: {
          title: "Measuring ROM with a goniometer",
          lines: [
            "Pivot over the joint; one arm along each bone",
            "Zero is the straight, neutral position",
            "Typical wrist: flexion about 80°, extension about 70°",
            "Active: patient moves it. Passive: therapist moves it",
          ],
        },
      },
      {
        check: {
          ask: "A report says 'displaced fracture of the proximal tibia.' Where is the break?",
          replies: [
            "At the ankle end of the shin bone",
            "At the knee end of the shin bone",
            "At the knee end of the thigh bone",
            "At the wrist end of the forearm",
          ],
          right: 1,
          why: "The tibia is the shin bone. Proximal means nearer the trunk, which is the knee end.",
        },
      },
      { say: "Scope: the therapist or a licensed assistant takes chart measurements. An aide sets up and records. We practice so you can spot a wrong number." },
      { say: "Active ROM is what she does alone. Passive is what the therapist moves her through. A big gap points to weak muscles, not a stiff joint." },
      { say: "Safety first. An aide works under the therapist's plan: never push past pain, never change an exercise alone, and report pain at once." },
      { say: "Her plan includes a home exercise program: a handout of exercises with pictures. The aide may go over it with her exactly as it is written." },
      { say: "Clean hands between patients, and a gait belt only as you were trained, if you help someone stand or walk. Never improvise a lift." },
      { say: "She asks if the wrist will be like new. Do not promise. Say the therapist can tell her what to expect, and that you measure progress every visit." },
      {
        lab: {
          title: "Measuring a joint on the skeleton",
          at: 1,
          intro: "Walk to the skeleton. Odalys has a goniometer. We will measure the elbow as a therapist would and plan Ms. Okoye's visit.",
          steps: [
            {
              do: "Place the goniometer on the elbow",
              see: "Put the pivot over the outer point of the elbow, one arm along the upper arm and one along the forearm. Straight reads 0 degrees.",
            },
            {
              do: "Bend the elbow fully",
              ask: "Fully bent, a typical elbow reads about how many degrees?",
              replies: ["15°", "150°", "270°"],
              right: 1,
              why: "A typical elbow bends to about 140 to 150 degrees from straight, so the forearm nearly meets the upper arm.",
            },
            {
              do: "Find the distal end of the radius",
              ask: "Where is Ms. Okoye's break on the model?",
              replies: [
                "Near the wrist, on the thumb side",
                "Near the elbow, on the little-finger side",
                "In the middle of the upper arm",
              ],
              right: 0,
              why: "Distal is the end near the wrist, and the radius is on the thumb side of the forearm.",
            },
            {
              do: "Move the model's wrist to its stiff limit",
              ask: "In a real patient, a sharp pain makes her wince at the limit. What do you do?",
              replies: [
                "Stop, hold still and tell the therapist",
                "Push gently a little past it",
                "Try again faster",
              ],
              right: 0,
              why: "Pain at a limit is a stop sign. Hold, keep her comfortable and report to the therapist, who decides what comes next.",
            },
          ],
          record: "In your own words: what does a goniometer measure, and what does zero degrees mean?",
          after: "Numbers in a chart let the next therapist see exactly how far she has come.",
        },
      },
      {
        solve: {
          title: "How far short is the wrist?",
          prompt: "The goniometer reads 15° of wrist extension on Ms. Okoye's right wrist and 70° on her left. How many degrees short of her left wrist is her right wrist?",
          answer: 55,
          unit: "degrees",
          hints: [
            "Compare the two sides by subtracting.",
            "70 − 15 = ?",
          ],
          solution: "70° − 15° = 55° short. Comparing with the other side gives a personal target to work toward.",
          after: "That gap is her goal, and next visit's number will show progress.",
        },
      },
      {
        say: "Each visit gets a note. Keep it plain and measurable, so that anyone reading it later sees what you saw.",
        board: {
          title: "A good clinic note",
          lines: [
            "Date, time and who measured",
            "Joint and side: right wrist",
            "Movement, active or passive, in degrees",
            "Pain on a 0 to 10 scale, and what she said",
            "Plain words; no guesses about causes",
          ],
        },
      },
      {
        code: {
          title: "Write today's note",
          kind: "write",
          prompt: "Write a short clinic note for Ms. Okoye's visit, recording the therapist's readings: the joint and side, an active measurement in degrees, and her pain on a 0 to 10 scale.",
          starter: "Date: ",
          tests: [
            { name: "Between 25 and 100 words", words: [25, 100] },
            { name: "Names the joint and side (right wrist)", uses: "right wrist", flags: "i" },
            { name: "Gives a measurement in degrees", uses: "\\d+\\s?(°|degrees)" },
            { name: "Says active or passive", uses: "active|passive", flags: "i" },
            { name: "Gives her pain level", uses: "pain", flags: "i" },
          ],
          hints: [
            "Name the joint and side first: right wrist.",
            "Then give the movement, active or passive, with a number in degrees, and end with her pain.",
          ],
          solution: "Date: Tuesday, 2:15 PM. Measured by the therapist with a goniometer; recorded by the aide.\nRight wrist extension, active: 15 degrees. Passive: 25 degrees. Left wrist extension for comparison: 70 degrees.\nMs. Okoye reports pain of 3 out of 10 at the end of the motion. No swelling seen. Report given to the therapist.",
          review: "The professor looks for the joint and side, active or passive stated, a number with its unit, her own pain report, and no guesses.",
          after: "A note like that is checkable. It says what happened and nothing more.",
        },
      },
      {
        check: {
          ask: "Which entry belongs in a clinic note?",
          replies: [
            "She is probably not trying hard",
            "Her wrist is bad",
            "Right wrist extension 15°, active, pain 3 of 10",
            "She will be fine by Friday",
          ],
          right: 2,
          why: "A note records what was seen and measured. Guesses about effort or the future do not belong.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does active ROM that is lower than passive ROM point to weak muscles?",
          look: ["active", "passive", "muscles", "joint"],
          model: "Passive range shows how far the joint itself can move when the therapist does the work. If the patient can't move that far alone, the joint is able but the muscles are too weak, so the gap points to weakness rather than stiffness.",
        },
      },
      {
        check: {
          ask: "During an exercise, Ms. Okoye's wrist swells and her pain suddenly jumps to 8 out of 10. What should the aide do?",
          replies: [
            "Add a stretch to loosen it",
            "Keep going, since the plan says ten reps",
            "Stop, keep her comfortable and tell the therapist right away",
            "Send her home and chart nothing",
          ],
          right: 2,
          why: "Sudden swelling and sharp pain are reasons to stop and report. The therapist, not the aide, decides what comes next.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Aides are the eyes of the therapy team. You set up carefully, record plainly, and speak up fast." },
    ],
    recap: [
      "An X-ray report uses directional words and bone names you already know: transverse, distal, radius.",
      "Range of motion is measured in degrees with a goniometer; zero is the straight position.",
      "Active range is what the patient does; passive is what the therapist does; a gap points to weak muscle.",
      "An aide works under the therapist's plan, never pushes past pain, and reports changes at once.",
    ],
    words: [
      { term: "range of motion", means: "how far a joint can move, in degrees" },
      { term: "goniometer", means: "a hinged ruler with a protractor that measures joint angles" },
      { term: "fracture", means: "a break in a bone" },
      { term: "displacement", means: "broken bone ends slipped out of line" },
      { term: "active range", means: "movement the patient makes alone" },
      { term: "passive range", means: "movement the therapist makes for the patient" },
    ],
    homework: {
      deed: "Measure the range of motion of your own elbow and knee, and write a note",
      how: "1. Print a free protractor or use a protractor from a school kit. 2. With a friend, lay it along your straight arm and then along your fully bent arm, and read the angle; do the same for a knee, moving only as far as is comfortable. 3. Write a clinic-style note: date, joint and side, active movement in degrees, no guesses. 4. Compare with typical values for the elbow and knee from a free reference. Stop if anything hurts. 30 minutes.",
      link: "https://orthoinfo.aaos.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "anat201-11",
    title: "On the Job: Neuro Checks and Calling for Help",
    minutes: 13,
    goals: [
      "Name the warning signs after a head injury",
      "Score the Glasgow Coma Scale from a description",
      "Give a clear emergency call in plain words",
    ],
    steps: [
      {
        say: "Your case is a gym floor. Everything you learned about nerves and the brain becomes a short checklist you can use while waiting for help.",
        board: {
          title: "ANAT 201 · Lesson 11: Neuro checks",
          lines: [
            "A player down on the court",
            "Warning signs and when to call",
            "The Glasgow Coma Scale",
            "A clear 911 call",
          ],
        },
      },
      { say: "You are a volunteer at a community gym. A player falls and hits her head on the floor. She says she is fine, then asks the same question twice." },
      {
        say: "The first rule of the job: what you see is a reason to get help, not a reason to guess. Repeating questions is a warning sign.",
        board: {
          title: "After a head injury, call 911 if",
          lines: [
            "She loses consciousness, even briefly",
            "Repeated vomiting, or a headache that keeps worsening",
            "Confusion, slurred speech, unusual drowsiness",
            "One pupil larger than the other; weakness on one side",
            "A seizure, or clear fluid from the nose or ears",
          ],
        },
      },
      { say: "Each sign is nerve anatomy at work. The brain controls pupils, speech and movement, so a change in any of them can mean pressure or damage." },
      { say: "Clinicians check three areas: how alert the person is, the pupils, and strength and feeling. The penlight on the table is for the pupils." },
      {
        check: {
          ask: "After a head bump, one pupil is much larger than the other and does not narrow to light. What should you do?",
          replies: [
            "Call 911 right away",
            "Watch her for an hour",
            "Give her a snack and rest",
            "Ask her to walk it off",
          ],
          right: 0,
          why: "Unequal pupils after a head injury can mean pressure on the brain. It is an emergency, so call for help and stay with her.",
        },
      },
      {
        say: "The Glasgow Coma Scale, GCS, turns alertness into a number. Trained staff score it, but you should know how it works.",
        board: {
          title: "Glasgow Coma Scale",
          lines: [
            "Eyes: 4 open on their own, 3 to voice, 2 to pain, 1 none",
            "Speech: 5 oriented, 4 confused, 3 words, 2 sounds, 1 none",
            "Movement: 6 obeys, 5 localizes pain, 4 withdraws, 3, 2, 1",
            "Total from 3 to 15; lower means less alert",
          ],
        },
      },
      { say: "It adds three scores: eyes, speech and movement. The total runs from 3, the lowest, to 15, fully alert." },
      { say: "You are a volunteer, not her clinician. You do not diagnose a concussion. You recognize a danger sign and you act on it." },
      { say: "If you suspect a neck injury, do not move her head or neck. Give no food, drink or medicine. Keep her still and warm until help comes." },
      {
        lab: {
          title: "A neuro check with penlight and hammer",
          at: 0,
          intro: "Come to the demonstration table. Odalys will play our patient. Watch what a neuro check looks at, and answer what you would do.",
          steps: [
            {
              do: "Ask Odalys her name, the day and where she is",
              see: "She answers all three correctly. That is one sign of normal alertness: she is oriented to person, day and place.",
            },
            {
              do: "Shine the penlight from the side at each eye",
              ask: "Both pupils are equal, round and narrow briskly. How would you chart that?",
              replies: ["Normal: PERRLA", "Unequal pupils", "Needs 911"],
              right: 0,
              why: "PERRLA means pupils equal, round, reactive to light and accommodating. It is the chart shorthand for a normal pupil exam.",
            },
            {
              do: "Ask her to squeeze your hands and push her feet on yours",
              see: "She squeezes equally with both hands and pushes equally with both feet. Equal strength on both sides is reassuring.",
            },
            {
              do: "Imagine the right grip is suddenly weak",
              ask: "A new weak right grip after a fall suggests what?",
              replies: [
                "She is just tired",
                "A problem in the brain or its pathways, so call 911",
                "A normal difference between hands",
              ],
              right: 1,
              why: "A new one-sided weakness after a head injury can mean damage in the brain. It is an emergency, not a sign of fatigue.",
            },
          ],
          record: "In your own words: list four checks you can do while you wait for help.",
          after: "A neuro check is a short set of questions with big stakes. Do it calmly, and call for help early.",
        },
      },
      {
        solve: {
          title: "Score the GCS",
          prompt: "A man's eyes open only when you speak to him (3). He talks, but he is confused (4). When you pinch his shoulder, his hand moves to the spot (5). What is his GCS total?",
          answer: 12,
          hints: [
            "Add the three scores: eyes, speech and movement.",
            "3 + 4 + 5 = ?",
          ],
          solution: "Eyes 3 + speech 4 + movement 5 = 12. A total of 15 is fully alert; 12 means a reduced level of alertness that needs medical attention.",
          after: "Remember the three parts and the sum is easy.",
        },
      },
      {
        say: "The most important skill is the call itself. Say where you are first, then what happened, then what you see, and stay on the line.",
        board: {
          title: "A clear 911 call",
          lines: [
            "Where: address or place first, in clear words",
            "What happened: she fell and hit her head",
            "What you see: awake, confused, pupils unequal",
            "What you have done; stay on the line",
          ],
        },
      },
      {
        code: {
          title: "Write your 911 call",
          kind: "write",
          prompt: "Write what you would say to the 911 operator for the player's fall: where you are, what happened, what you see, and that you will stay on the line.",
          starter: "I need an ambulance at ",
          tests: [
            { name: "Between 40 and 120 words", words: [40, 120] },
            { name: "Gives a place (street, avenue, address or gym)", uses: "street|avenue|address|gym|road", flags: "i" },
            { name: "Says what happened (fell or head)", uses: "fell|head", flags: "i" },
            { name: "Describes a sign (confused, drowsy, pupil, awake)", uses: "confus|drows|pupil|awake|conscious|respond", flags: "i" },
            { name: "Says you will stay on the line", uses: "stay on the line", flags: "i" },
          ],
          hints: [
            "Give the place first, then what happened.",
            "Describe what you see in plain words and end with 'I will stay on the line.'",
          ],
          solution: "I need an ambulance at the Eastside Community Gym, 400 Park Street. A woman fell and hit her head about five minutes ago. She is awake but confused and has asked the same question three times. One of her pupils looks bigger than the other. I am staying with her and she is lying still. I will stay on the line.",
          review: "The professor looks for the place first, what happened, plain observations, and a promise to stay on the line.",
          after: "A call like that gets the right help moving fast.",
        },
      },
      {
        check: {
          ask: "What does a GCS total of 15 mean?",
          replies: [
            "The person is fully alert on all three parts",
            "The person is in a coma",
            "The person has a serious head injury",
            "The person is dead",
          ],
          right: 0,
          why: "The best score is 15: eyes open on their own, oriented speech and obeying commands. The lowest score is 3.",
        },
      },
      {
        note: {
          prompt: "Write the warning signs after a head injury that mean 'call 911', in your own words.",
          example: "Passing out, repeated vomiting, one pupil bigger...",
        },
      },
      {
        check: {
          ask: "An adult friend with a head bump is confused but says, 'Do not call anyone.' What is the best action?",
          replies: [
            "Do as she says, since she is an adult",
            "Call for help anyway; confusion means she cannot judge",
            "Wait until tomorrow",
            "Drive her home yourself and say nothing",
          ],
          right: 1,
          why: "A confused person cannot judge her own condition. Call for help and stay with her.",
        },
      },
      { say: "Write down the time of the fall and what changed. Responders will ask when it happened. Keep checking her until they arrive, and report any change." },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Learn the checklist. You will hope never to use it, and it can save a life if you do." },
    ],
    recap: [
      "Signs that mean call 911 after a head injury include passing out, repeated vomiting, confusion and unequal pupils.",
      "The Glasgow Coma Scale adds eyes, speech and movement; the range is 3 to 15.",
      "A neuro check looks at alertness, the pupils, and strength and feeling on both sides.",
      "A clear emergency call gives the place first, then what happened, what you see, and stays on the line.",
    ],
    words: [
      { term: "Glasgow Coma Scale", means: "a 3 to 15 score of alertness from eyes, speech and movement" },
      { term: "PERRLA", means: "chart shorthand: pupils equal, round, reactive to light and accommodating" },
      { term: "oriented", means: "knowing who you are, the day and where you are" },
      { term: "neuro check", means: "a quick set of checks of alertness, pupils, strength and feeling" },
    ],
    homework: {
      deed: "Write a 911 script and an emergency card for your home or gym",
      how: "1. Write your home or gym address as you would say it to an operator. 2. Write a 911 script of four lines: where, what happened, what you see, 'I will stay on the line'. 3. Make a small card with the address, the script and the head-injury warning signs. 4. Read the script aloud twice. Keep the card by your phone. Do not call 911 to practice. 20 minutes.",
      link: "https://www.redcross.org/take-a-class",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "anat201-12",
    title: "On the Job: Reading a Glucose Log",
    minutes: 13,
    goals: [
      "Read blood-sugar targets and units correctly",
      "Tell the signs of a low and what the first steps are",
      "Report a week of readings clearly without giving advice",
    ],
    steps: [
      {
        say: "Our last case in this unit is about hormones. Blood sugar is the loop that millions of people watch every day.",
        board: {
          title: "ANAT 201 · Lesson 12: Hormones on the job",
          lines: [
            "A week of readings",
            "Targets and units",
            "Treating a low",
            "Telling the care team",
          ],
        },
      },
      { say: "Your case. Mr. Reyes is 58 and has type 2 diabetes. You are a clinic assistant, and you enter the numbers from his meter into his chart for the nurse." },
      { say: "Know the edge of your job. You record numbers, notice the ones in the red zone, and pass them on." },
      { say: "You do not change doses, and you do not tell him what a number means for his medicine." },
      {
        say: "Recall the loop: insulin lowers blood sugar. In type 2 diabetes the cells respond poorly to insulin, so sugar runs high, especially after meals.",
        board: {
          title: "Common targets for adults (U.S.)",
          lines: [
            "Before meals: about 80 to 130 mg/dL for many adults",
            "One to two hours after a meal starts: under 180 mg/dL",
            "Low blood sugar: under 70 mg/dL",
            "Targets are personal; his care team sets his",
          ],
        },
      },
      { say: "Low blood sugar is the urgent end. The brain runs on glucose, so a low brings shaking, sweating, hunger and confusion, partly from epinephrine." },
      {
        check: {
          ask: "Mr. Reyes reads 62 mg/dL and is shaky and sweaty. What is the best reading of this?",
          replies: [
            "Normal; he is just nervous",
            "A low that needs treating now",
            "A high that needs insulin",
            "A meter error; ignore it",
          ],
          right: 1,
          why: "Under 70 mg/dL with shaking and sweating is a low. Treat it promptly and tell the nurse; do not dismiss it as a meter error without rechecking.",
        },
      },
      {
        say: "The standard first step for a conscious person with a low is the 15-15 rule. Know it, and always follow the person's own plan.",
        board: {
          title: "The 15-15 rule for a low",
          lines: [
            "Awake and able to swallow: 15 g of fast carbohydrate",
            "For example 4 oz of juice or glucose tablets",
            "Wait 15 minutes, then check again",
            "Still under 70 mg/dL? Repeat and get help",
            "Cannot swallow, or passing out: call 911",
          ],
        },
      },
      { say: "A log has a pattern, not just numbers: lows before lunch, highs after dinner. You can spot a pattern. The clinician decides what it means." },
      { say: "A1C is a different number: a blood test that reflects average sugar over about three months. A meter shows one moment. A1C is the long view." },
      { say: "Readings are only as good as the test: clean, dry hands and unexpired strips. If a reading is surprising, note it and repeat it." },
      {
        lab: {
          title: "The glucose loop on the torso model",
          at: 2,
          intro: "Go to the organ models. We will trace sugar from a meal to the blood and see what a break in the loop does.",
          steps: [
            {
              do: "Find the pancreas behind the stomach",
              see: "The pancreas releases insulin when sugar rises and glucagon when it falls.",
            },
            {
              do: "Find the liver on the right side",
              see: "The liver stores sugar when insulin is high and releases it when glucagon says so. It is the loop's big bank.",
            },
            {
              do: "Imagine a pancreas that makes almost no insulin",
              ask: "In type 1 diabetes the pancreas makes almost no insulin. What happens to blood sugar after a meal?",
              replies: ["It stays high", "It falls", "Nothing changes"],
              right: 0,
              why: "Without insulin the cells cannot take in glucose, so it builds up in the blood.",
            },
            {
              do: "Find the adrenal glands on the kidneys",
              ask: "Which hormone from the adrenals causes the shaking in a low?",
              replies: ["Epinephrine", "Insulin", "Thyroid hormone"],
              right: 0,
              why: "A low triggers a surge of epinephrine, which causes the shaking, sweating and a pounding heart.",
            },
          ],
          record: "In your own words: why does sugar stay high when insulin is missing?",
          after: "You can now trace a number in a log back to a gland, which makes the pattern easier to read.",
        },
      },
      {
        solve: {
          title: "The week's average",
          prompt: "Mr. Reyes's log for the week reads 112, 98, 145, 62 and 108 mg/dL. What is the average reading?",
          answer: 105,
          unit: "mg/dL",
          hints: [
            "Add the five readings, then divide by 5.",
            "112 + 98 + 145 + 62 + 108 = 525. Now divide by 5.",
          ],
          solution: "112 + 98 + 145 + 62 + 108 = 525. 525 ÷ 5 = 105 mg/dL. An average hides the low of 62, so always report the low as well.",
          after: "An average is useful, but a single low reading still has to be mentioned.",
        },
      },
      {
        say: "Put the week in Google Sheets or Excel: one row a reading, columns for date, time, number and meal. A chart shows the pattern.",
        board: {
          title: "A simple glucose sheet",
          lines: [
            "Columns: date, time, mg/dL, before or after a meal, note",
            "Highlight any value under 70 or over 180",
            "=AVERAGE(C2:C8) gives the average",
            "Keep the unit in the column header",
            "Never delete a reading that looks wrong; add a note",
          ],
        },
      },
      {
        code: {
          title: "Write the note to the nurse",
          kind: "write",
          prompt: "Write a short note to the nurse about Mr. Reyes's week: the readings with units, the average, the low and how it was treated. Ask the nurse to review. Do not give any advice about his medicine.",
          starter: "Mr. Reyes's readings this week: ",
          tests: [
            { name: "Between 40 and 120 words", words: [40, 120] },
            { name: "Gives the unit mg/dL", uses: "mg/dL" },
            { name: "Mentions the low (62 or low)", uses: "62|\\blow\\b", flags: "i" },
            { name: "Gives the average", uses: "average", flags: "i" },
            { name: "Asks the nurse to review", uses: "please|review", flags: "i" },
            { name: "Gives no medicine advice", lacks: "dose|should take|stop taking|insulin units", flags: "i" },
          ],
          hints: [
            "List the readings with the unit, then the average of 105.",
            "Say what happened with the low and end by asking the nurse to review the log.",
          ],
          solution: "Mr. Reyes's readings this week were 112, 98, 145, 62 and 108 mg/dL, with an average of 105 mg/dL. On Thursday morning he had a low of 62 mg/dL and said he felt shaky and sweaty. He drank juice, and fifteen minutes later he read 88 mg/dL. Please review his log and let him know what comes next.",
          review: "The professor looks for readings with units, the average, the low named, a clear request, and no advice about his medicine.",
          after: "That note tells the nurse everything that matters, in one breath.",
        },
      },
      { say: "These numbers are private health information. Share them only with his care team, never in a group chat or a social post." },
      {
        check: {
          ask: "Mr. Reyes asks whether he should take less of his medicine since a reading was low. What is the best answer?",
          replies: [
            "Yes, take half tonight",
            "Skip his next dose",
            "That is for his nurse or prescriber; I will tell them about the low reading now",
            "Ignore it, lows are normal",
          ],
          right: 2,
          why: "Dosing decisions belong to the prescriber. Your job is to record, notice and report, and to make sure the right person hears about the low right away.",
        },
      },
      {
        note: {
          prompt: "Write the 15-15 rule in your own words, and when you would call 911 instead.",
          example: "If he is awake and can swallow, give 15 g of fast sugar, wait...",
        },
      },
      {
        check: {
          ask: "Which is the correct conversion of a before-meal reading of 108 mg/dL into mmol/L (divide by 18)?",
          replies: ["19 mmol/L", "1.9 mmol/L", "6.0 mmol/L", "60 mmol/L"],
          right: 2,
          why: "108 ÷ 18 = 6.0 mmol/L. The unit changes the number but not the blood sugar.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Next unit you will carry one project from idea to a finished thing you can show. Bring your anatomy with you." },
    ],
    recap: [
      "A common before-meal target for adults is about 80 to 130 mg/dL; under 70 mg/dL is low. His care team sets his targets.",
      "For a conscious person with a low: 15 g of fast carbohydrate, wait 15 minutes, recheck; call 911 if they cannot swallow.",
      "Record readings with units, notice lows and patterns, and report them; do not advise on medicine.",
      "A spreadsheet with a unit in each column header and an average makes a week of readings easy to read.",
    ],
    words: [
      { term: "hypoglycemia", means: "low blood sugar, under about 70 mg/dL" },
      { term: "hyperglycemia", means: "high blood sugar" },
      { term: "type 2 diabetes", means: "a condition where cells respond poorly to insulin" },
      { term: "15-15 rule", means: "15 grams of fast sugar, then recheck in 15 minutes" },
      { term: "glucose log", means: "a record of blood sugar readings with date, time and meal" },
    ],
    homework: {
      deed: "Make a practice glucose log in a spreadsheet with a chart and a note",
      how: "1. Open Google Sheets or Excel. 2. Make columns for date, time, mg/dL, before or after a meal and note. 3. Enter these made-up readings: 112, 98, 145, 62, 108, 133, 91. 4. Add an AVERAGE formula, highlight any value under 70, and make a line chart. 5. Write a three-sentence note to a pretend nurse. Use only made-up numbers; do not use anyone's real data. 30 minutes.",
      link: "https://medlineplus.gov/diabetes.html",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "anat201-13",
    title: "Your Project: Plan a One-Page Teaching Handout",
    minutes: 13,
    goals: [
      "Choose a topic and a real learner for your project",
      "Write three learning objectives with verbs you can test",
      "Set the boundary between teaching and giving medical advice",
    ],
    steps: [
      {
        say: "For four lessons you build something you keep: a one-page handout that teaches one body topic to one real person, plus a short talk to go with it.",
        board: {
          title: "ANAT 201 · Lesson 13: Your project",
          lines: [
            "One handout, one real learner",
            "Four sittings: plan, make, test, share",
            "Today: topic, learner, three goals",
            "Teach the body; never give medical advice",
          ],
        },
      },
      { say: "Health workers teach every day. A nurse explains a medicine, a trainer a warm-up. This project is that skill, with your anatomy as the content." },
      {
        say: "First, pick a topic small enough for one page. Here are four that fit this class. Choose the one you could explain best.",
        board: {
          title: "Pick a topic you can teach",
          lines: [
            "Skin: its layers, sun protection, why we sweat",
            "Muscles and joints: how a warm-up and cool-down work",
            "Nerves: reflexes, and why a head bump matters",
            "Hormones: the blood sugar loop in plain words",
            "Pick one that fits on one page",
          ],
        },
      },
      { say: "Next, choose your learner: a real person such as a parent, a teammate or a friend. Ask what they already know and what they wonder about." },
      { say: "Write both down. What they already know is where you start. What they wonder about is what will keep them reading." },
      {
        check: {
          ask: "Which topic is the right size for a one-page handout?",
          replies: [
            "Everything about the nervous system",
            "How a muscle pulls, and why a warm-up helps",
            "All the bones of the body",
            "The endocrine system and all its diseases",
          ],
          right: 1,
          why: "One question with one clear answer fits on a page. The whole nervous system, every bone or every hormone disease would fill a book.",
        },
      },
      {
        say: "Now the goals. A learning objective says what your learner will be able to do after reading. Use a verb you can see: name, explain, list, point to.",
        board: {
          title: "Three good objectives",
          lines: [
            "My uncle can name the two main layers of skin",
            "He can explain why a sunburn blisters",
            "He can list two ways to protect his skin",
            "Weak verbs: 'know', 'understand'. You cannot see them",
          ],
        },
      },
      { say: "If you cannot test an objective with one question, rewrite it. 'Understand muscles' cannot be tested. 'Explain why muscles come in pairs' can." },
      { say: "Reading level matters. Health pages work best around a sixth to eighth grade level: short words, short sentences, one idea at a time." },
      { say: "Writing simply is not dumbing down. It is the harder skill, and the one patients, teammates and bosses thank you for." },
      { say: "Sources matter more. Every fact must come from a reliable source: your textbook, OpenStax, MedlinePlus or the CDC. Keep a list as you go." },
      {
        say: "Here is the plan to write down. It fits on half a page, and it will guide the next three lessons.",
        board: {
          title: "Your project plan",
          lines: [
            "Topic, and why it matters to your learner",
            "Learner: who, what they know, what they ask",
            "Three objectives, each testable in one question",
            "Two reliable sources, with links",
            "Test: one question per objective",
          ],
        },
      },
      { say: "And a boundary. You teach how the body works. You do not diagnose or treat anyone. Any advice about a health problem says: ask a clinician." },
      {
        code: {
          title: "Write your three objectives",
          kind: "write",
          prompt: "Write three objectives for your handout, each a sentence saying what your learner can do. Use verbs like name, explain, list or point to.",
          starter: "My learner will understand the skin and know about sunburn.",
          tests: [
            { name: "Between 30 and 120 words", words: [30, 120] },
            { name: "Three to five sentences", sentences: [3, 5] },
            { name: "Uses 'can' at least three times", count: "\\bcan\\b", min: 3, flags: "i" },
            { name: "Uses a verb you can see (name, explain, list...)", uses: "name|explain|list|point|choose|describe", flags: "i" },
            { name: "Leaves out weak verbs (know, understand, learn)", lacks: "\\b(know|understand|learn|appreciate)\\b", flags: "i" },
          ],
          hints: [
            "Start each sentence with 'My learner can' or 'He can'.",
            "Replace 'know' and 'understand' with a verb you can watch, like name or explain.",
          ],
          solution: "After reading, my brother can name the two main layers of skin. He can explain why a sunburn blisters when it reaches the dermis. He can list two ways to protect his skin from the sun.",
          review: "The professor looks for objectives that a person could be tested on, with visible verbs and one idea each.",
          after: "Each of those can be checked with a single question. That is what makes an objective useful.",
        },
      },
      {
        check: {
          ask: "Which is the best learning objective?",
          replies: [
            "My learner will understand the nervous system",
            "My learner will appreciate muscles",
            "My learner can name the two bones of the forearm",
            "My learner will know about bones",
          ],
          right: 2,
          why: "'Name the two bones' is a visible act that one question can test. 'Understand', 'appreciate' and 'know' cannot be seen.",
        },
      },
      {
        note: {
          prompt: "Write your topic, your learner, and what your learner already knows and wonders about.",
          example: "Topic: how a warm-up works. Learner: my teammate Sam. He knows...",
        },
      },
      {
        check: {
          ask: "Your learner says, 'My knee swells every game. What should I take?' What is the best reply?",
          replies: [
            "Suggest a pill and a dose",
            "Say you cannot diagnose or advise, and suggest he see a clinician or athletic trainer",
            "Say it is probably nothing",
            "Tell him to rest for a year",
          ],
          right: 1,
          why: "Teaching how the body works is yours to do. Diagnosing or recommending treatment is not. Point him to someone qualified.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Do the plan in real life this week. A plan on paper is worth ten ideas in your head." },
    ],
    recap: [
      "Pick a topic that fits on one page and a real learner you can ask about what they know.",
      "A learning objective names something your learner can do, with a verb you can see and test.",
      "Aim for a sixth to eighth grade reading level, and back every fact with a reliable source.",
      "You teach how the body works; you never diagnose or treat, and you point health problems to a clinician.",
    ],
    words: [
      { term: "learning objective", means: "a sentence saying what a learner will be able to do" },
      { term: "learner", means: "the person you are teaching" },
      { term: "reading level", means: "how hard a text is to read, by school grade" },
      { term: "reliable source", means: "a trustworthy reference such as a textbook, MedlinePlus or the CDC" },
    ],
    homework: {
      deed: "Choose your topic and learner and write your project plan",
      how: "1. Choose a topic from the list and write why it matters to your learner. 2. Ask a real person what they already know about it and what they wonder, and take notes. 3. Write three objectives with verbs you can see. 4. Find two reliable sources for the main facts, such as OpenStax or MedlinePlus, and write their titles and links. 5. Save everything as one file called 'Project plan'. 25 minutes.",
      link: "https://openstax.org/details/books/anatomy-and-physiology-2e",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "anat201-14",
    title: "Your Project: Write the Handout and Draw the Diagram",
    minutes: 13,
    goals: [
      "Turn a source's technical language into plain words",
      "Lay out a one-page handout that gets read",
      "Back every fact on the page with a source",
    ],
    steps: [
      {
        say: "Today you build the handout. Do it in passes, because trying to do everything at once is what makes people stall.",
        board: {
          title: "ANAT 201 · Lesson 14: Build the handout",
          lines: [
            "Pass 1: facts, ugly",
            "Pass 2: plain words",
            "Pass 3: layout and diagram",
            "Sources on the page",
          ],
        },
      },
      { say: "Start from your three objectives. Each gets a short section, headed by a question your learner would ask, like 'Why does a sunburn blister?'" },
      {
        say: "In the second pass you make it plain. These moves do most of the work.",
        board: {
          title: "Plain-language moves",
          lines: [
            "Swap jargon for a common word, or explain it once",
            "Keep sentences under about 20 words",
            "Use active voice: 'Muscles pull on bones'",
            "Examples and numbers beat adjectives",
            "Put the main point first in each section",
          ],
        },
      },
      {
        say: "Keep a technical word if your learner needs it, like 'dermis'. Explain it the first time, then use it the same way every time.",
        board: {
          title: "Handling a technical word",
          lines: [
            "Keep it only if your learner needs it",
            "Explain it once, in everyday words",
            "Example: dermis, the thick layer under the top skin",
            "Then use it the same way each time",
          ],
        },
      },
      { say: "An analogy helps a lot: a muscle works like a rope, because it can only pull. But say where the analogy stops. A rope cannot heal itself." },
      {
        check: {
          ask: "Which sentence is best plain language for a general reader?",
          replies: [
            "Muscles generate force through contraction of fibers",
            "Muscles pull on bones by getting shorter",
            "Skeletal muscle exhibits contractility",
            "Contractile force is applied to the skeleton",
          ],
          right: 1,
          why: "Short words, active voice and a concrete picture. The others are accurate but written for a textbook, not a learner.",
        },
      },
      {
        say: "The third pass is layout. A page that looks easy gets read. A page that looks hard gets put down.",
        board: {
          title: "A page that gets read",
          lines: [
            "A title that names the question or the benefit",
            "Headings, short bullets and white space",
            "Type at least 12 point, dark on light",
            "One clear diagram, labeled in words",
            "A 'Sources' line at the bottom",
          ],
        },
      },
      { say: "Leave white space. A crowded page tells your reader the work will be hard, and they quit before they start." },
      { say: "Draw one diagram. One clear picture beats a paragraph. Draw it by hand if you like, label each part in words, and keep it simple enough to copy." },
      { say: "Put your name, the date and your sources on the page. A page without sources is only an opinion." },
      { say: "Now practice saying it. Odalys says teach the model first. Explaining out loud shows where your words are still too hard." },
      {
        lab: {
          title: "Explain it to the model",
          at: 2,
          intro: "Walk to the organ models. We will try out explanations on the torso, so you hear where your plain words work and where they do not.",
          steps: [
            {
              do: "Find the thyroid on the torso model",
              see: "A small butterfly-shaped gland sits in the front of the neck. Your learner may never have seen it, so start with where it is.",
            },
            {
              do: "Try two opening lines",
              ask: "Which opening works better for a ten-year-old learning about the thyroid?",
              replies: [
                "It is a small gland in your neck that sets how fast your body uses energy.",
                "It is an endocrine gland that regulates basal metabolic rate.",
                "Thyroid, TSH, T3 and T4 are all important.",
              ],
              right: 0,
              why: "It says where, what and why in everyday words. The others use terms a ten-year-old has not met.",
            },
            {
              do: "Test an analogy",
              ask: "A student says 'the pancreas is like a thermostat.' What should the handout add?",
              replies: [
                "Nothing; analogies need no limits",
                "Where it stops: the pancreas uses two hormones, one for high and one for low",
                "A warning that analogies are false",
              ],
              right: 1,
              why: "A thermostat has one control. The pancreas pushes sugar down with insulin and up with glucagon, and saying so keeps the analogy honest.",
            },
            {
              do: "Plan your diagram",
              see: "Draw one organ, label each part in words next to it, and keep it under ten labels. A learner should be able to copy it from memory.",
            },
          ],
          record: "In your own words: say your main idea in two plain sentences.",
          after: "If you can say it plainly to a model, you can write it plainly on the page.",
        },
      },
      {
        code: {
          title: "Say it in plain words",
          kind: "write",
          prompt: "Rewrite this sentence for a teenager with no biology class, in two or three short sentences. Use the words 'skin' and 'blood vessels'.",
          starter: "The epidermis, a keratinized stratified squamous epithelium, lacks vascularity.",
          tests: [
            { name: "Between 15 and 70 words", words: [15, 70] },
            { name: "Two to four sentences", sentences: [2, 4] },
            { name: "Uses the word skin", uses: "skin", flags: "i" },
            { name: "Mentions blood vessels", uses: "blood vessels?", flags: "i" },
            { name: "Leaves out the jargon", lacks: "keratinized|stratified|squamous|vascularity|epithelium", flags: "i" },
          ],
          hints: [
            "Say where the epidermis is, in common words: the top layer of the skin.",
            "Then say what it lacks: it has no blood vessels, so a scrape that stays there does not bleed.",
          ],
          solution: "The top layer of your skin is called the epidermis. It is made of many thin layers of flat cells, and it has no blood vessels of its own. That is why a scrape that stays in this layer does not bleed.",
          review: "The professor looks for plain words, short sentences, the key fact kept accurate, and an example that makes it stick.",
          after: "Same fact, no jargon. That is the whole skill.",
        },
      },
      { say: "One more check as you write. For each fact, can you point to the line in your source? If not, cut it or find the source." },
      {
        check: {
          ask: "Which is the best source for a fact on your handout?",
          replies: [
            "A video with a thousand likes",
            "An ad for a supplement",
            "A friend who is pretty sure",
            "Your textbook or MedlinePlus",
          ],
          right: 3,
          why: "Reliable sources are reviewed by experts and name their authors. Popularity, ads and confidence are not evidence.",
        },
      },
      {
        explain: {
          ask: "In your own words: how will you explain your main idea to your learner without using jargon?",
          look: ["plain", "example", "short", "explain"],
          model: "I will say it in everyday words and short sentences, give one example my learner knows, and explain any technical word once the first time I use it. Then I will say it out loud to check it sounds natural.",
        },
      },
      {
        check: {
          ask: "Your handout needs the word 'dermis'. How should it treat the word?",
          replies: [
            "Use it with no explanation",
            "Avoid it completely",
            "Use it and explain it the first time",
            "Use only the Latin name",
          ],
          right: 2,
          why: "A needed word is fine if you explain it once. Dropping it makes the page vague; leaving it unexplained loses the learner.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Write the draft this week, ugly first. Next time we test it on a real person." },
    ],
    recap: [
      "Work in passes: facts first, then plain words, then layout and a diagram.",
      "Plain language means short sentences, common words, active voice, examples, and the main point first.",
      "A page that gets read has headings, white space, readable type, one labeled diagram and a sources line.",
      "Every fact needs a source you can point to; cut anything you cannot back.",
    ],
    words: [
      { term: "plain language", means: "writing a reader can understand the first time they read it" },
      { term: "jargon", means: "technical words that outsiders do not know" },
      { term: "analogy", means: "a comparison that explains a new thing by an old one" },
      { term: "white space", means: "the empty room on a page that makes it easy to read" },
      { term: "citation", means: "a note saying where a fact came from" },
    ],
    homework: {
      deed: "Draft your one-page handout with a labeled diagram and your sources",
      how: "1. Open a document and make a heading for each objective, each a question your learner would ask. 2. Write short plain sections under each, using sentences under about 20 words. 3. Draw one diagram by hand or with a drawing tool, labeled in words. 4. Add a Sources line with at least two titles and links. 5. Save it as a draft PDF named with today's date. 40 minutes.",
      link: "https://medlineplus.gov/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "anat201-15",
    title: "Your Project: Test, Correct and Improve It",
    minutes: 13,
    goals: [
      "Check a draft's facts against its sources",
      "Run a teach-back test with a real learner",
      "Measure and raise a page's reading ease",
    ],
    steps: [
      {
        say: "A draft is a guess about what works. Today you test it three ways: facts, understanding and readability.",
        board: {
          title: "ANAT 201 · Lesson 15: Test and improve",
          lines: [
            "Check the facts",
            "Teach-back with your learner",
            "Reading ease score",
            "Revise and keep what changed",
          ],
        },
      },
      { say: "Facts first. Go through the page with your sources open. Tick each fact against its source. Fix or cut anything you cannot match." },
      { say: "If you can, ask a second person to check your facts: a teacher, or someone who works in health. A fresh pair of eyes finds errors you stopped seeing." },
      {
        say: "Next, the teach-back test. Health workers use it every day to check that a patient really understood. It works on your page too.",
        board: {
          title: "The teach-back test",
          lines: [
            "Let your learner read the handout",
            "Ask: 'Tell me in your own words what this says'",
            "Do not correct them; take notes",
            "If they miss something, the page is at fault",
            "Fix it and ask again",
          ],
        },
      },
      { say: "The test is not 'did you like it?' People are polite. The test is 'can they say it back?'" },
      { say: "Take notes while they talk and do not help. Silence is data. Where they stall is where your page is unclear." },
      {
        check: {
          ask: "In a teach-back, your learner explains the main idea wrongly. Whose problem is it first?",
          replies: [
            "The learner's; they did not try",
            "The page's; the explanation needs to be clearer",
            "Nobody's; they will learn it later",
            "The source's",
          ],
          right: 1,
          why: "The teach-back tests your explanation, not the learner. A wrong answer means something on the page needs to be clearer.",
        },
      },
      {
        say: "Reading ease gives a number for how hard a page is. It is called the Flesch score, and word processors can work it out for you.",
        board: {
          title: "Reading ease (Flesch)",
          lines: [
            "Score = 206.835 − 1.015 × (words ÷ sentences)",
            "         − 84.6 × (syllables ÷ words)",
            "90 to 100 very easy · 60 to 70 plain English · 30 to 50 hard",
            "For health pages, aim for 60 or higher",
          ],
        },
      },
      { say: "Work it by hand once, to see how it behaves. Long sentences and long words both pull the score down. Shorter ones push it up." },
      {
        solve: {
          title: "Score a sample",
          prompt: "A sample of your handout has 100 words, 8 sentences and 140 syllables. Use the formula: 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words). What is the score, to one decimal?",
          answer: 75.7,
          tolerance: 0.2,
          hints: [
            "Words ÷ sentences = 12.5, and syllables ÷ words = 1.4.",
            "206.835 − 1.015 × 12.5 − 84.6 × 1.4 = ?",
          ],
          solution: "1.015 × 12.5 = 12.69 and 84.6 × 1.4 = 118.44. So 206.835 − 12.69 − 118.44 = 75.7. A score near 76 reads as fairly easy.",
          after: "Over 60 is a good target for a health page, and 76 is comfortably there.",
        },
      },
      {
        check: {
          ask: "Which change raises a reading-ease score?",
          replies: [
            "Longer sentences",
            "More technical words",
            "Shorter sentences and shorter words",
            "More adjectives in each line",
          ],
          right: 2,
          why: "Both sentence length and word length are in the formula. Cutting either raises the score.",
        },
      },
      {
        say: "Now a short error hunt. Odalys wrote a draft handout, and it has mistakes in it. Check each claim against what you know.",
        board: {
          title: "Check each claim",
          lines: [
            "Which source backs it?",
            "Is the number or unit right?",
            "Is it the right word (tendon or ligament)?",
            "Does it say more than the source does?",
          ],
        },
      },
      {
        lab: {
          title: "An error hunt on a draft handout",
          at: 1,
          intro: "Come to the skeleton. Odalys has pinned a draft handout beside it. We will test each claim against the model and against what you learned.",
          steps: [
            {
              do: "Read claim 1: 'Bones are dead, so a break can never heal'",
              ask: "What is wrong with the claim?",
              replies: [
                "Bone is living tissue that remodels and heals",
                "Nothing is wrong",
                "Bones heal only in children",
              ],
              right: 0,
              why: "Bone is alive. Osteoblasts and osteoclasts remodel it, which is how a fracture heals.",
            },
            {
              do: "Read claim 2: 'A ligament joins a muscle to a bone'",
              ask: "What is the correct statement?",
              replies: [
                "A ligament joins muscle to bone and a tendon joins bone to bone",
                "A tendon joins muscle to bone and a ligament joins bone to bone",
                "Nothing is wrong",
              ],
              right: 1,
              why: "A tendon links muscle to bone. A ligament links bone to bone.",
            },
            {
              do: "Read claim 3: 'The ulna is on the thumb side of the forearm'",
              ask: "What is the correct statement?",
              replies: [
                "Both forearm bones are on the thumb side",
                "The ulna is on the thumb side",
                "The radius is on the thumb side",
              ],
              right: 2,
              why: "The radius is on the thumb side. The ulna runs along the little-finger side.",
            },
            {
              do: "Note the source for each correction",
              see: "Fixing is not enough. Write which source backs each correction, so the next reader can check you.",
            },
          ],
          record: "In your own words: how did you decide each claim was wrong?",
          after: "Errors hide in small words like 'tendon' and 'thumb'. A second reading with the source open finds them.",
        },
      },
      { say: "After you fix a section, test it again. A fix is only a guess until someone reads the new version and says it back correctly." },
      { say: "Keep every version, named with the date. If a change makes the page worse, you can go back." },
      {
        note: {
          prompt: "Write what your learner got right, what they missed, and one change you will make.",
          example: "She got the layers right but missed why a sunburn blisters. I will add...",
        },
      },
      {
        check: {
          ask: "You rewrote a confusing section. What should you do next?",
          replies: [
            "Assume it now works",
            "Test it again with a reader and see if they can say it back",
            "Delete the old version",
            "Make the type smaller to fit",
          ],
          right: 1,
          why: "A change is only an improvement if it works for a reader. Test again and keep the old version in case it does not.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Next time we finish it, show it, and learn how to describe it to a school or an employer." },
    ],
    recap: [
      "Check every fact against a source, and ask a second person to check if you can.",
      "In a teach-back, a wrong answer from your learner means the page needs fixing, not the learner.",
      "Reading ease rises with shorter sentences and shorter words; aim for 60 or higher.",
      "Keep dated versions, and test again after each change.",
    ],
    words: [
      { term: "teach-back", means: "asking a learner to explain it in their own words to check you were clear" },
      { term: "reading ease", means: "a score for how easy a text is to read; higher is easier" },
      { term: "version", means: "one saved state of a document; keep each one with its date" },
      { term: "revise", means: "to change a draft to make it better" },
    ],
    homework: {
      deed: "Teach-back your handout with a real person, then revise it",
      how: "1. Check each fact on your draft against its source and fix any error. 2. Sit with your learner, hand over the page, and ask them to say in their own words what it says; take notes and do not help. 3. Check the reading ease in your word processor or a free online tool and note the score; aim for 60 or higher. 4. Make at least two changes from what you learned. 5. Save it as version 2, and add your notes. 45 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "anat201-16",
    title: "Your Project: Finish, Share and Describe It",
    minutes: 13,
    goals: [
      "Finish and share your handout with a short talk",
      "Describe the project honestly on a résumé or in an interview",
      "Name where this course can take you next",
    ],
    steps: [
      {
        say: "Today you finish, you share it, and you learn how to say what you did so a school or an employer understands it.",
        board: {
          title: "ANAT 201 · Lesson 16: Finish and show it",
          lines: [
            "Final version, saved as a PDF",
            "A three-minute talk",
            "A résumé line and a portfolio entry",
            "What to learn next",
          ],
        },
      },
      { say: "Finish line first. Fix what the test showed, proofread, and save a final copy as a PDF with your name and the date. Keep your drafts too." },
      { say: "Proofread out loud, slowly. On the last pass read from the bottom up. Your eye skips what it expects. Your ear does not." },
      { say: "Then give it away. A handout in a drawer teaches no one. Give it to your learner, and if you can, to a second person." },
      {
        say: "Add a short talk. Three minutes is enough, and it is the form most jobs actually ask for.",
        board: {
          title: "A three-minute talk",
          lines: [
            "Hook: a question or a surprising fact",
            "Main idea in one sentence",
            "Two supporting points, using the diagram",
            "One thing to do or remember",
            "Invite a question",
          ],
        },
      },
      { say: "Rehearse once aloud with a timer. Three minutes is shorter than it feels, and the ending is what people remember." },
      {
        check: {
          ask: "Which opening is best for a three-minute talk to your teammates?",
          replies: [
            "Today I will talk about many things",
            "A question: 'Why does your calf burn when you sprint?'",
            "An apology for not being an expert",
            "A long list of definitions",
          ],
          right: 1,
          why: "A question that your listeners care about pulls them in. Start with something they want to know.",
        },
      },
      {
        say: "Now describe the work. A résumé bullet starts with a verb, names what you made, says who it was for, and gives a result.",
        board: {
          title: "A résumé bullet",
          lines: [
            "Action verb + what you made + for whom + result",
            "'Created a skin-safety handout for 12 teammates'",
            "Add a number you can back up",
            "Do not claim a title or credential you do not hold",
          ],
        },
      },
      { say: "Be honest. Say what you did and who it was for. 'Taught' is true. 'Health expert' is not." },
      {
        code: {
          title: "Write your bullet and portfolio note",
          kind: "write",
          prompt: "Write one résumé bullet that starts with a verb, then two sentences for a portfolio entry saying how you tested and improved the handout. Include at least one number.",
          starter: "",
          tests: [
            { name: "Between 25 and 90 words", words: [25, 90] },
            { name: "Starts with an action verb", uses: "(^|\\n)\\s*[-•*]?\\s*(Created|Designed|Wrote|Built|Taught|Developed|Produced|Made)", flags: "i" },
            { name: "Mentions the handout", uses: "handout", flags: "i" },
            { name: "Includes a number", count: "\\d+", min: 1 },
            { name: "Claims no title or credential", lacks: "nurse|expert|licensed|certified|doctor", flags: "i" },
          ],
          hints: [
            "Begin the bullet with a verb such as Created, then say what and for whom.",
            "Add two sentences on testing: who read it and one change you made.",
          ],
          solution: "- Created a one-page handout on how muscles and joints warm up and taught it to 8 teammates in a 3-minute talk.\nI wrote the handout from my anatomy course and checked each fact against two sources. After a teach-back test, I shortened the sentences and raised its reading ease from 58 to 72.",
          review: "The professor looks for a strong first verb, a true description of what was done, a number, and no credential claimed.",
          after: "Short, true and specific. That is what a reader remembers.",
        },
      },
      {
        say: "In an interview, tell the project as a story with four parts: the situation, the task, the action and the result. People call it STAR.",
        board: {
          title: "STAR in four lines",
          lines: [
            "Situation: my teammates did not warm up",
            "Task: I wanted them to know why it matters",
            "Action: I wrote a one-page guide, then tested it",
            "Result: they could explain it back; I fixed two parts",
          ],
        },
      },
      { say: "Practice it aloud once in four sentences, one for each letter. Keep it under a minute." },
      {
        check: {
          ask: "In a STAR answer, which part describes what you actually did?",
          replies: ["Situation", "Task", "Action", "Result"],
          right: 2,
          why: "Action is the steps you took. Situation and Task set the scene; Result says what happened.",
        },
      },
      {
        say: "Where can this lead? The next courses build on this one, and a few short, practical courses are open to anyone.",
        board: {
          title: "Where this can lead",
          lines: [
            "ANAT 202: heart, lungs, kidneys, digestion",
            "HSCI 201: how disease changes these systems",
            "HSCI 202: how drugs work and are used safely",
            "CPR and first aid: Red Cross or American Heart Association",
            "State-approved CNA or EMT courses; rules vary by state",
          ],
        },
      },
      { say: "Rules differ by state and by school. Ask a counselor before you spend money on any course, and check what each program requires." },
      {
        explain: {
          ask: "In your own words: what did this project teach you about explaining the body to someone else?",
          look: ["plain", "test", "learner", "sources"],
          model: "It taught me that knowing something is not the same as explaining it. I had to use plain words, back every fact with a source, and test the page on a real person. When my learner could say it back, I knew it worked.",
        },
      },
      {
        check: {
          ask: "Which résumé bullet is honest and strong?",
          replies: [
            "Health expert who taught anatomy",
            "Responsible for health education",
            "Worked on anatomy things",
            "Created a one-page handout on warm-ups and taught it to 8 teammates",
          ],
          right: 3,
          why: "It starts with a verb, says what and for whom, and gives a number. The others claim a title or say nothing specific.",
        },
      },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "You started this class not knowing the layers of the skin. Now you can teach them. Keep the handout, and keep teaching." },
    ],
    recap: [
      "Finish by proofreading aloud, saving a PDF with your name and date, and giving it to your learner.",
      "A three-minute talk has a hook, one main idea, two supports, one takeaway and a question.",
      "A résumé bullet starts with a verb, says what and for whom, adds a number, and claims no credential you lack.",
      "Describe the project as STAR: situation, task, action, result.",
    ],
    words: [
      { term: "portfolio", means: "a collection of your work you can show to others" },
      { term: "résumé bullet", means: "a one-line description of something you did" },
      { term: "STAR", means: "a way to tell a story: situation, task, action, result" },
      { term: "proofread", means: "to read a text closely to catch mistakes before sharing it" },
    ],
    homework: {
      deed: "Finish and share your handout, give your talk, and write your résumé line",
      how: "1. Proofread your handout out loud and save a final PDF named with your name and the date. 2. Give it to your learner and one more person, and ask each for one comment. 3. Give your three-minute talk to someone, or record it on your phone and listen back. 4. Write one résumé bullet and a short portfolio note with a number in it. 5. Put it all in a folder called 'A&P handout project'. 45 minutes.",
      link: "https://openstax.org/details/books/anatomy-and-physiology-2e",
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
  {
    ask: "A cook's forearm has a red, wet, blistered burn that is very painful. Which depth is it?",
    replies: [
      "Superficial, epidermis only",
      "Partial thickness, into the dermis",
      "Full thickness, through the dermis",
      "It cannot be told from the look",
    ],
    right: 1,
    why: "Blisters and weeping with strong pain mean the burn reached the dermis but did not destroy it: partial thickness.",
  },
  {
    ask: "With a patient in anatomical position, how is the elbow related to the wrist?",
    replies: ["Distal to it", "Lateral to it", "Superficial to it", "Proximal to it"],
    right: 3,
    why: "Proximal means nearer the trunk. The elbow is nearer the trunk than the wrist, so it is proximal to it.",
  },
  {
    ask: "A man can move his hand normally but cannot feel a pinch on it. Which fibers are mainly hurt?",
    replies: ["Sensory fibers", "Motor fibers", "Both equally", "Neither: the loss is in muscle"],
    right: 0,
    why: "Feeling travels on sensory fibers and movement on motor fibers. Normal movement with no feeling means the sensory side is damaged.",
  },
  {
    ask: "A blood test shows low thyroid hormone and a high TSH. What does the pattern suggest?",
    replies: [
      "The pituitary is underactive",
      "The thyroid is overactive",
      "The thyroid is underactive, though the pituitary is calling",
      "The pancreas is failing",
    ],
    right: 2,
    why: "A high TSH means the pituitary is calling for more hormone, but the thyroid is not answering. It is a clue for a clinician to follow up, not a diagnosis.",
  },
  {
    ask: "An older man in bed has a red patch over his tailbone that stays red when pressed. The skin is unbroken. Which stage fits?",
    replies: ["Stage 3", "Stage 1", "Stage 2", "Stage 4"],
    right: 1,
    why: "Red skin that stays red under pressure with no break is stage 1. Deeper stages show an open sore.",
  },
  {
    ask: "In an SBAR report, which sentence belongs in the Recommendation?",
    replies: [
      "The patch is 4 cm wide over the tailbone",
      "He is 84 and stays in bed most of the day",
      "I am the assistant in room 12",
      "Please come and look at it today",
    ],
    right: 3,
    why: "The Recommendation is what you ask for. The size is Assessment, his age is Background, and who you are is Situation.",
  },
  {
    ask: "A man's eyes open only to voice (3), he is confused (4), and he obeys commands (6). What is his Glasgow Coma Scale total?",
    replies: ["11", "12", "13", "15"],
    right: 2,
    why: "Add the three parts: 3 + 4 + 6 = 13. A fully alert person scores 15.",
  },
  {
    ask: "A clinic patient is shaky and sweaty and reads 62 mg/dL, and is awake and able to swallow. By the 15-15 rule, what is the first step?",
    replies: [
      "Give 15 g of fast carbohydrate, then recheck in 15 minutes",
      "Give an hour of rest and recheck tomorrow",
      "Change his insulin dose",
      "Wait and see if it passes",
    ],
    right: 0,
    why: "For a conscious person with a low, the standard first step is about 15 g of fast sugar and a recheck in 15 minutes. Doses are for the prescriber.",
  },
  {
    ask: "In a teach-back test, your learner explains the main idea wrongly. What does this tell you?",
    replies: [
      "The learner was not paying attention",
      "The handout needs to be clearer",
      "The source was wrong",
      "The test should be skipped",
    ],
    right: 1,
    why: "A teach-back tests your explanation. A wrong answer points to the part of the page that needs clearer words.",
  },
  {
    ask: "Which is the strongest, most honest résumé bullet for a handout project?",
    replies: [
      "Health expert who taught anatomy",
      "Responsible for health education",
      "Created a one-page handout on skin safety and taught it to 12 teammates",
      "Did some anatomy things",
    ],
    right: 2,
    why: "It starts with a verb, says what and for whom, and gives a number. It claims no title you do not hold.",
  },
];
