// ROB 301 — Robot Kinematics & Control. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Sixteen lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'rob301-1',
    title: 'Frames and transformations in space',
    minutes: 13,
    goals: [
      'Say where a point is in two different coordinate frames',
      'Move a point from one frame to another with a rotation and a shift',
      'Chain transformations, and know why their order matters',
    ],
    steps: [
      {
        say: 'Welcome to the Servo Shop. Before a robot can reach for anything, it has to answer one question: where is that thing, compared to me?',
        board: {
          title: 'Frames and Transformations',
          lines: [
            'A frame = an origin plus axes',
            'One point, different numbers in different frames',
            'Rotate, then shift: p_A = R·p_B + t',
            'Chaining frames: the order matters',
          ],
        },
      },
      { say: 'A robot is a chain of parts, and every part gets its own frame: the base, each link, the hand, the camera. Each frame is just an origin and some axes.' },
      { say: 'A block sits on the bench, 0.60 m out and 0.20 m across from the base.' },
      { say: 'Those numbers belong to the base frame. A camera on the hand would give other numbers.' },
      {
        say: 'Same block, same place in the world, different numbers. Moving between frames is the first job in robotics. Start with rotation in a plane.',
        board: {
          title: 'Rotation in 2D',
          lines: [
            'R(θ) = [ cos θ   −sin θ ]',
            '       [ sin θ    cos θ ]',
            'Counterclockwise is positive',
            'R(90°)·(1, 0) = (0, 1)',
            'Lengths and angles do not change',
          ],
        },
      },
      { say: 'Why those entries? The first column is where the x-axis lands after turning: (cos θ, sin θ).' },
      { say: 'The second column is where the y-axis lands. Everything else follows.' },
      {
        check: {
          ask: 'A point at (0, 2) is rotated 90° counterclockwise about the origin. Where does it land?',
          replies: ['(2, 0)', '(0, −2)', '(−2, 0)', '(0, 2)'],
          right: 2,
          why: 'R(90°) = [0 −1; 1 0]. Applied to (0, 2) it gives (−2, 0). Turning counterclockwise swings the up-pointing y-axis to point left. (2, 0) is a clockwise turn.',
        },
      },
      {
        say: 'Now add a shift. Frame B has its origin at t, expressed in A, and its axes turned by θ. To find a point of B in A, rotate it, then add t.',
        board: {
          title: 'From frame B to frame A',
          lines: [
            'p_A = R(θ)·p_B + t',
            'Example: B sits at t = (2, 1), turned 90°',
            'p_B = (1, 0)',
            'R(90°)·(1, 0) = (0, 1)',
            '(0, 1) + (2, 1) = (2, 2) in frame A',
          ],
        },
      },
      { say: 'Sanity check it by thinking. The point is one unit along B’s x-axis.' },
      { say: 'B’s x-axis points straight up in A. So it is one unit above B’s origin: (2, 2). Yes.' },
      {
        lab: {
          title: 'Two frames taped to the table',
          at: 0,
          intro: 'Come to the demonstration table. I have taped two frames to it and set a gauge block on the tape. We will move the block’s coordinates between them.',
          steps: [
            {
              do: 'Read the block in frame A',
              see: 'Frame A is the table’s own: origin at the near corner, x along the long edge, y across. A tray carries frame B, with its origin at (0.30, 0.10) m in A and its x-axis along A’s y-axis.',
            },
            {
              do: 'Read the block in frame B',
              ask: 'On the tray, the block is at (0.20, 0.10) m in B. Where is it in A?',
              replies: ['(0.20, 0.30) m', '(0.50, 0.20) m', '(0.40, 0.10) m'],
              right: 0,
              why: 'B is turned 90°, so R turns (0.20, 0.10) into (−0.10, 0.20). Add B’s origin (0.30, 0.10) and you get (0.20, 0.30). Skipping the rotation gives the wrong (0.50, 0.20).',
            },
            {
              do: 'Slide the tray 0.10 m along A’s x',
              see: 'The tray moves, so B’s origin is now (0.40, 0.10) in A. The block has not moved on the tray, so its numbers in B are still (0.20, 0.10).',
            },
            {
              do: 'Read the block in A again',
              ask: 'What are the block’s coordinates in A now?',
              replies: ['(0.20, 0.30) m', '(0.30, 0.30) m', '(0.40, 0.20) m'],
              right: 1,
              why: 'Only the shift changed. (−0.10, 0.20) + (0.40, 0.10) = (0.30, 0.30). The same block has new numbers in A and the same numbers in B.',
            },
          ],
          record: 'In your own words: what did the rotation do, and what did the shift do?',
          after: 'Rotate, then shift. A robot does this arithmetic for every link, every few milliseconds.',
        },
      },
      {
        say: 'Chaining is easier with one matrix. Add a row of 0 0 1 below R and t, and write the point as (x, y, 1). Now rotate and shift are a single multiply.',
        board: {
          title: 'Homogeneous transform',
          lines: [
            'T = [ R   t ]     point p̃ = (x, y, 1)',
            '    [ 0   1 ]',
            'p̃_A = T_AB · p̃_B',
            'T_AC = T_AB · T_BC     (chain them)',
            'Inverse of R is its transpose',
          ],
        },
      },
      {
        check: {
          ask: 'A robot drives 1 m forward and then turns 90° left. A second one turns 90° left, then drives 1 m forward. Do they end up in the same place?',
          replies: ['Yes, the two moves commute', 'No: the first ends 1 m ahead, the second 1 m to the left', 'Yes, but they face different ways', 'No: the second does not move at all'],
          right: 1,
          why: 'Moves in a robot’s own frame do not commute. The first drives along x, then turns in place. The second turns first, so “forward” points left. Matrix order is the same fact.',
        },
      },
      {
        say: 'In 3D it is the same idea with 3×3 rotation matrices, each with determinant +1 and an inverse equal to its transpose. And 3D turns do not commute.',
        board: {
          title: 'Pose in 3D',
          lines: [
            'Position: 3 numbers (x, y, z)',
            'Orientation: 3 numbers (as angles) or a 3×3 matrix R',
            'R⁻¹ = Rᵀ,   det R = +1',
            'A 4×4 matrix T = [R t; 0 1] holds a whole pose',
            'Six numbers in all: six degrees of freedom',
          ],
        },
      },
      { say: 'That is why the arm over there has six joints. To put a tool anywhere in space, pointing any direction, you need six numbers, so six joints.' },
      {
        solve: {
          title: 'Move a point between frames',
          prompt: 'Frame B has its origin at (2, 5) in frame A, turned 90° counterclockwise. A point is at (4, 1) in B. What is its y-coordinate in frame A?',
          answer: 9,
          hints: [
            'Rotate first: R(90°)·(x, y) = (−y, x).',
            'R·(4, 1) = (−1, 4). Now add the origin (2, 5).',
          ],
          solution: 'Rotate: R(90°)·(4, 1) = (−1, 4). Shift by (2, 5): (−1 + 2, 4 + 5) = (1, 9). The y-coordinate in A is 9. Sanity check: the distance from B’s origin is √17 before and after.',
          after: 'Nine. Notice the distance from B’s origin never changed. Rotation never stretches anything.',
        },
      },
      { pause: 'Any questions about frames? If rotation and shift still feel slippery, ask now. Everything after this stands on it.' },
      {
        note: {
          prompt: 'In your own words: how do you find the coordinates in frame A of a point you know in frame B?',
          example: 'Rotate the point by B’s angle, then add B’s origin as seen from A. Order matters: rotate first, then shift.',
        },
      },
    ],
    recap: [
      'A frame is an origin and axes. The same point has different coordinates in different frames.',
      'From B to A: rotate with R(θ), then add B’s origin: p_A = R·p_B + t.',
      'A homogeneous matrix T does both at once, and chaining frames means multiplying matrices in order.',
      'Order matters: rotating then moving is not moving then rotating. A full 3D pose is six numbers.',
    ],
    words: [
      { term: 'frame', means: 'an origin plus a set of axes that numbers are measured from' },
      { term: 'rotation matrix', means: 'a matrix that turns vectors without stretching them; its inverse is its transpose' },
      { term: 'homogeneous transform', means: 'a matrix that holds a rotation and a shift together' },
      { term: 'pose', means: 'a position and an orientation together' },
      { term: 'degrees of freedom', means: 'the independent numbers needed to fix a pose; six in 3D' },
    ],
    homework: {
      deed: 'Put a book in two frames and check the math',
      how: 'On paper, draw the table’s corner as frame A. Lay a book at a known spot and turn it, say 90°. Measure a corner of the book in the book’s own frame, then compute where it is in A with p = R·p_B + t. Measure it directly and compare.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'rob301-2',
    title: 'Forward kinematics of a robot arm',
    minutes: 13,
    goals: [
      'Describe an arm as links joined by joints',
      'Compute the hand’s position from joint angles for a two-link arm',
      'Explain how longer chains are handled with one transform per joint',
    ],
    steps: [
      {
        say: 'Last time we moved points between frames. Now we use that to answer the question every arm asks: I know my joint angles. Where is my hand?',
        board: {
          title: 'Forward Kinematics',
          lines: [
            'Input: the joint angles',
            'Output: where the hand is, and how it points',
            'Links + joints = a chain',
            'One transform per joint, multiplied in order',
          ],
        },
      },
      { say: 'An arm is rigid links joined by joints. A revolute joint turns, like an elbow.' },
      { say: 'A prismatic joint slides, like a telescope. Most arms use revolute joints.' },
      { say: 'Every joint has an encoder that counts its angle. So the controller always knows the joint angles.' },
      { say: 'The hand is called the end effector, and its position is the thing the controller has to calculate.' },
      {
        say: 'Start with the simplest arm: two links in a flat plane, lengths L1 and L2. The shoulder angle θ1 is from the x-axis; the elbow angle θ2 from link one.',
        board: {
          title: 'Two-link planar arm',
          lines: [
            'x = L1·cos θ1 + L2·cos(θ1 + θ2)',
            'y = L1·sin θ1 + L2·sin(θ1 + θ2)',
            'The forearm points at angle θ1 + θ2',
            'Each joint angle adds to the next',
          ],
        },
      },
      { say: 'A joint angle is measured from the one before it, not from the floor. That is why the elbow angle gets added to the shoulder angle in the formula.' },
      { say: 'Read it like a walk. Go L1 along direction θ1. Then go L2 along direction θ1 + θ2. The hand is where you end up. That is all forward kinematics is.' },
      {
        say: 'Try a case. L1 = L2 = 1. Shoulder at 90°, elbow at −90°. Upper arm points straight up, forearm points along the x-axis.',
        board: {
          title: 'Worked example',
          lines: [
            'L1 = L2 = 1,  θ1 = 90°,  θ2 = −90°',
            'x = cos 90° + cos 0° = 0 + 1 = 1',
            'y = sin 90° + sin 0° = 1 + 0 = 1',
            'Hand at (1, 1)',
          ],
        },
      },
      {
        check: {
          ask: 'L1 = 2, L2 = 1, θ1 = 0°, θ2 = 90°. Where is the hand?',
          replies: ['(3, 0)', '(2, 1)', '(1, 2)', '(0, 3)'],
          right: 1,
          why: 'The upper arm lies along x, ending at (2, 0). The forearm points at 0° + 90° = 90°, straight up, so it adds (0, 1). The hand is at (2, 1).',
        },
      },
      {
        lab: {
          title: 'Predict the hand on the arm bench',
          at: 1,
          intro: 'Come to the robot arm bench. Mina has locked all but two joints, so it moves in one plane. Upper arm 0.30 m, forearm 0.20 m. Predict before it moves.',
          steps: [
            {
              do: 'Zero both joints',
              see: 'The arm lies straight out along the x-axis, hand 0.50 m from the shoulder axis. Both encoders read 0°.',
            },
            {
              do: 'Bend the elbow to 90°',
              ask: 'Shoulder stays at 0°. Where is the hand now?',
              replies: ['(0.30, 0.20) m', '(0.20, 0.30) m', '(0.50, 0.00) m'],
              right: 0,
              why: 'The upper arm still ends at (0.30, 0). The forearm now points at 90°, straight up, so it adds (0, 0.20). The hand is at (0.30, 0.20).',
            },
            {
              do: 'Swing the shoulder up to 90°',
              ask: 'The elbow stays at 90°. Where does the hand go?',
              replies: ['(0.30, 0.20) m', '(0.20, 0.30) m', '(−0.20, 0.30) m'],
              right: 2,
              why: 'The upper arm points up to (0, 0.30). The forearm points at 90° + 90° = 180°, back along −x, so it adds (−0.20, 0). The hand is at (−0.20, 0.30).',
            },
            {
              do: 'Fold the elbow all the way to 180°',
              see: 'The forearm lies back along the upper arm. The hand ends up only 0.10 m from the shoulder, the shortest reach this arm has.',
            },
            {
              do: 'Compare with the controller',
              see: 'The controller’s screen shows the hand position it computes from the encoders alone. It matches your arithmetic to the millimeter.',
            },
          ],
          record: 'In your own words: why does the forearm point at θ1 + θ2, not θ2?',
          after: 'That is forward kinematics. The controller runs it hundreds of times a second to know where the hand is.',
        },
      },
      { pause: 'Questions so far? Angles that add up are the part people stumble on, so ask now.' },
      {
        say: 'Real arms have six joints, and they turn in 3D. The method is the same: one transform per joint, multiplied in order from base to hand.',
        board: {
          title: 'A chain of frames',
          lines: [
            'T_base→hand = T1(θ1) · T2(θ2) · … · T6(θ6)',
            'Each T has the joint’s angle and the link’s fixed shape',
            'The hand’s pose is the last matrix',
            'Same arithmetic as lesson 1, repeated',
          ],
        },
      },
      { say: 'A convention called Denavit–Hartenberg describes each link with four numbers, so that anyone’s arm gets written down the same way.' },
      { say: 'You will see it in every textbook.' },
      {
        check: {
          ask: 'A six-joint arm’s hand pose is T1·T2·T3·T4·T5·T6. If you change only joint 1, which matrices change?',
          replies: ['Only T1', 'T1 and T2', 'All of them', 'None; only T6 matters'],
          right: 0,
          why: 'Only T1 depends on θ1. But since T1 comes first in the product, every frame after it moves with it. The whole arm swings around the base while the other joint angles stay as they were.',
        },
      },
      {
        solve: {
          title: 'Where is the hand?',
          prompt: 'A planar arm has L1 = 0.40 m and L2 = 0.30 m. The shoulder is at θ1 = 60°, the elbow at θ2 = −30°. What is the hand’s y-coordinate, in meters?',
          answer: 0.4964,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'y = L1·sin θ1 + L2·sin(θ1 + θ2). Here θ1 + θ2 = 30°.',
            '0.40·sin 60° = 0.3464 and 0.30·sin 30° = 0.15.',
          ],
          solution: 'y = 0.40·sin 60° + 0.30·sin(60° − 30°) = 0.40 × 0.8660 + 0.30 × 0.5 = 0.3464 + 0.1500 = 0.4964 m. For x: 0.40 × 0.5 + 0.30 × 0.8660 = 0.4598 m.',
          after: 'About half a meter up. Check your calculator was in degrees. That one mistake ruins more arm calculations than any other.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you find where the hand is from the joint angles? Include what happens as you add links.',
          example: 'Walk down the chain: each link adds its length in the direction of the sum of the angles so far. With more joints, multiply one transform per joint in order.',
        },
      },
    ],
    recap: [
      'Forward kinematics turns joint angles into the hand’s position and orientation.',
      'For a two-link planar arm: x = L1 cos θ1 + L2 cos(θ1 + θ2), and y the same with sines.',
      'Joint angles add along the chain: the forearm points at θ1 + θ2.',
      'A six-joint arm multiplies one transform per joint, in order from the base.',
    ],
    words: [
      { term: 'forward kinematics', means: 'finding the hand’s pose from the joint angles' },
      { term: 'revolute joint', means: 'a joint that turns about an axis, like an elbow' },
      { term: 'prismatic joint', means: 'a joint that slides along a line, like a telescope' },
      { term: 'encoder', means: 'a sensor that counts a joint’s angle' },
      { term: 'end effector', means: 'the hand or tool at the end of the arm' },
    ],
    homework: {
      deed: 'Build a two-link cardboard arm and check forward kinematics',
      how: 'Cut two cardboard strips, say 20 cm and 15 cm, and pin them together at the elbow and to a board at the shoulder. Set a shoulder angle and elbow angle with a protractor. Compute the tip’s x and y by the formulas, then measure it with a ruler and compare.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'rob301-3',
    title: 'Inverse kinematics and workspace',
    minutes: 14,
    goals: [
      'Solve the joint angles of a two-link arm for a target point',
      'Explain why there can be two solutions, one, or none',
      'Describe an arm’s reachable workspace',
    ],
    steps: [
      {
        say: 'Forward kinematics asks: given the angles, where is the hand? Inverse kinematics flips it. I want the hand there. What should the joints do?',
        board: {
          title: 'Inverse Kinematics',
          lines: [
            'Given a target point, find the joint angles',
            'Harder than forward: may have 0, 1, 2 or more answers',
            'Two-link arm: the law of cosines',
            'Workspace: where the hand can go at all',
          ],
        },
      },
      { say: 'This is the real job.' },
      { say: 'Nobody tells a welding robot “set joint 3 to 41 degrees.” They say “put the torch there.” Inverse kinematics does the translating.' },
      {
        say: 'Take the two-link arm. The target is (x, y), at distance r = √(x² + y²) from the shoulder. L1, L2 and that distance make a triangle.',
        board: {
          title: 'Elbow angle from the triangle',
          lines: [
            'cos θ2 = (x² + y² − L1² − L2²) / (2·L1·L2)',
            'θ2 = ± arccos of that',
            'Needs the right side between −1 and 1',
            'Otherwise the target is out of reach',
          ],
        },
      },
      { say: 'That is the law of cosines, solved for the elbow. The plus-or-minus is real: the elbow can bend either way and reach the same point. Two answers.' },
      { say: 'Roboticists call the two bends elbow up and elbow down.' },
      {
        say: 'Once you know θ2, the shoulder follows. Aim at the target, then back off by the angle the bent forearm adds.',
        board: {
          title: 'Shoulder angle',
          lines: [
            'θ1 = atan2(y, x) − atan2(L2·sin θ2,  L1 + L2·cos θ2)',
            'Use atan2, not plain arctan: it keeps the right quadrant',
            'Use the same sign of θ2 as the one you chose',
          ],
        },
      },
      {
        say: 'Worked example. L1 = L2 = 1 and the target is (1, 1). Then cos θ2 = (1 + 1 − 1 − 1) / 2 = 0, so θ2 = +90° or −90°.',
        board: {
          title: 'Worked example: target (1, 1)',
          lines: [
            'cos θ2 = (2 − 2) / 2 = 0,  θ2 = ±90°',
            'θ2 = +90°: θ1 = 45° − atan2(1, 1) = 0°',
            'θ2 = −90°: θ1 = 45° − atan2(−1, 1) = 90°',
            'Check the second: cos 90° + cos 0° = 1,  sin 90° + sin 0° = 1',
          ],
        },
      },
      {
        check: {
          ask: 'A two-link arm with L1 = 0.30 m and L2 = 0.20 m is asked to reach a point 0.70 m from its shoulder. What does inverse kinematics find?',
          replies: ['Two elbow solutions', 'One solution, with the arm straight', 'No solution: it is out of reach', 'The elbow folds back to reach it'],
          right: 2,
          why: 'The arm can reach at most L1 + L2 = 0.50 m. At 0.70 m the arccos is asked for a number bigger than 1, which does not exist. Out of reach: no angles do it.',
        },
      },
      {
        lab: {
          title: 'Inverse kinematics at the arm bench',
          at: 1,
          intro: 'Back at the arm bench. Upper arm 0.30 m, forearm 0.20 m. This time Mina types a target into the controller and the controller finds the angles.',
          steps: [
            {
              do: 'Type the target (0.30, 0.20)',
              see: 'The controller solves and lists two answers: shoulder 0°, elbow +90°, and shoulder 67.4°, elbow −90°. Both are marked reachable.',
            },
            {
              do: 'Ask why there are two',
              ask: 'Why does the controller give two answers for one point?',
              replies: ['The elbow can bend up or down and reach the same point', 'One of them is a rounding error', 'One is for the arm’s other side'],
              right: 0,
              why: 'The two links and the straight line to the target form a triangle, and a triangle can sit on either side of that line. Same hand, two different elbow positions.',
            },
            {
              do: 'Run the first answer',
              see: 'The shoulder stays put, the elbow bends up to 90°, and the fingertip lands on the pin at the target.',
            },
            {
              do: 'Type a target 0.60 m out',
              see: 'The controller flashes “out of reach.” If forced, it stretches the arm out straight to 0.50 m and stops short of the pin.',
            },
            {
              do: 'Type a target 0.07 m from the shoulder',
              ask: 'The target is very close to the shoulder. Can the arm reach it?',
              replies: ['No, it is inside the arm’s hole of 0.10 m', 'Yes, with the elbow folded fully', 'Yes, if the shoulder turns more'],
              right: 0,
              why: 'Folded flat, the forearm cancels the upper arm to leave 0.30 − 0.20 = 0.10 m. Nothing closer than that is reachable: the workspace has a hole in the middle.',
            },
          ],
          record: 'In your own words: when can an arm reach a point in two ways, one way, or no way?',
          after: 'Two ways, one way, none. A good robot program checks reachability before it moves a joint.',
        },
      },
      { pause: 'Any questions? The workspace picture comes next, so ask about the triangle now if it is not clear.' },
      {
        say: 'The workspace is every point the hand can reach. For this arm it is a ring, from |L1 − L2| out to L1 + L2: folded flat inside, stretched out outside.',
        board: {
          title: 'Workspace of a two-link arm',
          lines: [
            'Reachable if |L1 − L2| ≤ r ≤ L1 + L2',
            'A ring (annulus) around the shoulder',
            'If the joints have limits, it is only part of the ring',
            'A six-axis arm: a solid shape, with a hole near the base',
          ],
        },
      },
      { say: 'Along the edges of the ring, something odd happens.' },
      { say: 'With the arm stretched straight, the hand cannot move along the arm. Roboticists call such poses singularities.' },
      { say: 'Near a singularity the joints have to spin very fast for a small hand move.' },
      { say: 'Good programs steer clear of them. Gus would say: know where the cliff is before you walk.' },
      {
        check: {
          ask: 'The hand sits where the arm is stretched straight out. What is true there?',
          replies: ['It can move easily in any direction', 'It cannot move farther along the arm’s own direction', 'The second solution is better', 'The elbow angle is 90°'],
          right: 1,
          why: 'Fully stretched, the arm is at the edge of its workspace, a singularity. Both joints can turn the hand sideways only. To go any farther outward, the target must be out of reach.',
        },
      },
      {
        solve: {
          title: 'Find the elbow angle',
          prompt: 'Two links, L1 = L2 = 1 m. The target is 1.5 m from the shoulder. What is the elbow angle θ2, in degrees? Give the positive solution.',
          answer: 82.82,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'cos θ2 = (r² − L1² − L2²) / (2·L1·L2), with r² = 2.25.',
            'cos θ2 = (2.25 − 2) / 2 = 0.125. Now take arccos.',
          ],
          solution: 'cos θ2 = (1.5² − 1 − 1) / (2 × 1 × 1) = (2.25 − 2) / 2 = 0.125. θ2 = arccos 0.125 = 82.82°. The other elbow solution is −82.82°.',
          after: 'Nearly 83 degrees. The reach was 1.5 out of a possible 2, so the elbow bends a good deal.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why inverse kinematics can have two answers or none, but forward kinematics always has exactly one.',
          look: ['elbow', 'triangle', 'reach', 'workspace', 'unique'],
          model: 'Forward kinematics is a calculation: one set of angles gives one hand position. Going backward, the same point can be reached with the elbow up or down, and a point outside the ring of the workspace cannot be reached at all.',
        },
      },
    ],
    recap: [
      'Inverse kinematics finds joint angles that put the hand at a target. It can have two answers, one, or none.',
      'For two links: cos θ2 = (x² + y² − L1² − L2²) / (2·L1·L2), then θ1 = atan2(y, x) − atan2(L2 sin θ2, L1 + L2 cos θ2).',
      'The reachable workspace is a ring from |L1 − L2| to L1 + L2. A target outside it has no solution.',
      'At the workspace’s edge, the arm is at a singularity and loses the ability to move in some direction.',
    ],
    words: [
      { term: 'inverse kinematics', means: 'finding the joint angles that put the hand at a target' },
      { term: 'workspace', means: 'the set of points the hand can reach' },
      { term: 'elbow up / elbow down', means: 'the two bends of the arm that reach the same point' },
      { term: 'singularity', means: 'a pose where the arm loses the ability to move in some direction' },
      { term: 'atan2', means: 'an arctangent that uses both x and y so the quadrant comes out right' },
    ],
    homework: {
      deed: 'Check an inverse kinematics solution with your cardboard arm',
      how: 'Use two strips on a board (any lengths, say 20 and 15 cm). Pick a target point inside its ring and compute θ2 and θ1 by the formulas, in degrees. Set the angles with a protractor and see whether the tip lands on the point. Then try the other elbow.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'rob301-4',
    title: 'Feedback control with PID',
    minutes: 14,
    goals: [
      'Explain how feedback keeps a joint at its target',
      'Say what the P, I and D terms each do',
      'Tune a PID controller by watching how it behaves',
    ],
    steps: [
      {
        say: 'Kinematics tells the arm where the joints should be. Control makes them get there and stay. A motor knows nothing of angles; feedback teaches it.',
        board: {
          title: 'Feedback Control with PID',
          lines: [
            'Error e = target − measured',
            'Output u = Kp·e + Ki·∫e dt + Kd·de/dt',
            'P: push in proportion to the error',
            'I: remove a steady leftover error',
            'D: resist fast change, to calm shaking',
          ],
        },
      },
      { say: 'Here is the loop. Measure the joint angle with the encoder. Subtract it from the target to get the error.' },
      { say: 'Turn the error into a motor command. Repeat, many times a second.' },
      { say: 'The simplest rule is proportional: command = Kp times error. Far from the target, push hard.' },
      { say: 'Close, push gently. Kp is the gain, and it is the first knob you turn.' },
      {
        say: 'A tiny example. Target is 90°, measured angle is 72°, and Kp = 0.5 volts per degree. Then the error is 18° and the motor gets 9 volts.',
        board: {
          title: 'Proportional control',
          lines: [
            'e = 90° − 72° = 18°',
            'u = Kp · e = 0.5 V/° × 18° = 9 V',
            'As the error shrinks, so does the push',
            'Kp too small: creeps.  Kp too large: shakes',
          ],
        },
      },
      {
        check: {
          ask: 'A joint is holding an arm against gravity with P control alone. It settles 4° short of target and stays there. Why?',
          replies: ['The encoder is broken', 'Kp is exactly right', 'At zero error P gives zero push, so gravity wins a little before it balances', 'Derivative gain is too high'],
          right: 2,
          why: 'Gravity needs a steady torque to hold the arm. P produces output only if there is error, so the arm sags until the leftover error alone supplies that torque. That is steady-state error.',
        },
      },
      {
        say: 'Fix the leftover with the integral term. It adds up error over time, so while any error remains the push keeps rising until the error is gone.',
        board: {
          title: 'The three terms',
          lines: [
            'P  Kp·e         the present error',
            'I  Ki·∫e dt     the error added up over time',
            'D  Kd·de/dt     how fast the error is changing',
            'u = P + I + D',
          ],
        },
      },
      { say: 'The derivative term looks at how fast the error is changing.' },
      { say: 'If the arm is rushing toward the target, D pushes back, like a hand on a swinging door. It damps the overshoot.' },
      {
        lab: {
          title: 'Tuning the shoulder joint',
          at: 1,
          intro: 'Mina is at the arm bench with the controller up. The shoulder has to hold 45° against gravity. We will tune it one term at a time.',
          steps: [
            {
              do: 'Run with a small Kp',
              see: 'The shoulder creeps up toward 45° and stops about 5° short, sagging against gravity.',
            },
            {
              do: 'Raise Kp a lot',
              see: 'It reaches 45° fast, overshoots, rings back and forth, then buzzes. The motor whines. Too much gain makes the loop shake.',
            },
            {
              do: 'Add some Kd',
              ask: 'What does adding derivative gain do to the ringing?',
              replies: ['It damps the ringing by resisting fast motion', 'It removes the 5° sag', 'It makes the ringing worse'],
              right: 0,
              why: 'D pushes against the rate of change, so the arm slows as it nears the target instead of rushing past. It calms oscillation but does nothing about a steady offset.',
            },
            {
              do: 'Add a little Ki',
              see: 'The sag slowly disappears: the integral keeps growing while any error remains. Too much Ki would give a slow overshoot.',
            },
            {
              do: 'Hold the arm and let go',
              ask: 'With the arm held away from target, the integral grows for ten seconds, then you release. What happens?',
              replies: ['It overshoots hard: integral windup', 'Nothing, the integral resets', 'It freezes in place'],
              right: 0,
              why: 'The stored sum is huge, so the output stays pushed long after the error has gone. Real controllers clamp the integral, which is anti-windup. Mina’s does.',
            },
          ],
          record: 'In your own words: which term cured the sag, which cured the ringing, and what did each cost?',
          after: 'That is a hand tune. Real tuning is exactly this patience, one knob at a time.',
        },
      },
      { pause: 'Questions? PID is easy to write and takes practice to tune, so ask whatever is fuzzy.' },
      {
        say: 'Here is a recipe that works on many joints. Zero Ki and Kd. Raise Kp until it just starts to oscillate, back off, then add Kd, and a little Ki last.',
        board: {
          title: 'A tuning recipe',
          lines: [
            '1. Ki = Kd = 0. Raise Kp until it rings, then back off',
            '2. Add Kd until the ringing dies',
            '3. Add a little Ki to remove the leftover error',
            '4. Clamp the output and the integral',
          ],
        },
      },
      { say: 'There is a famous method, Ziegler–Nichols, that turns the gain at the edge of oscillation into starting values.' },
      { say: 'A starting point, not an answer. Always check on the real arm.' },
      { say: 'Also remember the limits. Motors can only push so hard, so the output is clamped. And any controller can shake if its measurement is slow or noisy.' },
      {
        check: {
          ask: 'A tuned arm now has a heavy tool added. It sags a bit more than before. Which term takes that up over time?',
          replies: ['Kd', 'Ki', 'Kp only', 'None; retune from zero'],
          right: 1,
          why: 'A steady extra load needs a steady extra torque. The integral keeps adding while any error remains, so it finds that torque on its own. Kd only reacts to movement.',
        },
      },
      {
        solve: {
          title: 'One step of a PID controller',
          prompt: 'Gains: Kp = 2, Ki = 1, Kd = 0.5. Right now the error is 4, the error added up so far is 3 (the integral), and the error is falling at 2 per second (de/dt = −2). What is the output u?',
          answer: 10,
          hints: [
            'P term: Kp·e = 2 × 4. I term: Ki × integral = 1 × 3.',
            'D term: Kd × de/dt = 0.5 × (−2) = −1. Add the three.',
          ],
          solution: 'P = 2 × 4 = 8. I = 1 × 3 = 3. D = 0.5 × (−2) = −1. u = 8 + 3 − 1 = 10. The D term is negative because the error is already falling, so it eases off the push.',
          after: 'Ten. See how D subtracted: it saw the error closing fast and held back.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do P, I and D each do, and what goes wrong with too much of each?',
          example: 'P pushes in proportion to the error; too much shakes. I removes steady error; too much overshoots slowly and winds up. D damps fast change; too much amplifies noise.',
        },
      },
    ],
    recap: [
      'Feedback measures the error between target and actual, and turns it into a command, over and over.',
      'P pushes in proportion to the error. I adds up the error and removes a leftover offset. D resists fast change and damps ringing.',
      'Tune one term at a time: raise Kp until it rings, then add D, then a little I.',
      'Clamp the output and the integral. Saturation and windup are what real controllers have to handle.',
    ],
    words: [
      { term: 'feedback', means: 'using a measurement of the result to correct the command' },
      { term: 'error', means: 'the target minus the measured value' },
      { term: 'gain', means: 'a number that sets how strongly a term pushes' },
      { term: 'steady-state error', means: 'the leftover error after the motion settles' },
      { term: 'integral windup', means: 'a built-up integral that keeps pushing after the error is gone' },
      { term: 'overshoot', means: 'going past the target before settling' },
    ],
    homework: {
      deed: 'Simulate a PID controller in about 20 lines of code',
      how: 'In any language you know, simulate a mass: position, velocity, a gravity-like constant force, a time step of 0.01 s. Each step compute the error, the integral and the derivative, apply u = Kp·e + Ki·∫e + Kd·de/dt as a force, and print the position. Try Kp alone, then add Kd, then Ki, and note what each does.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'rob301-5',
    title: 'Practice: chaining and inverting transforms',
    minutes: 13,
    goals: [
      'Chain two or three transforms to carry a point from a camera to the robot’s base',
      'Invert a transform correctly with the transpose',
      'Catch the common transform mistakes before they move a robot',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In unit 1 you learned frames and transforms. Now we use them on the kind of chain a real cell has, until it is easy.',
        board: {
          title: 'Practice: Chaining and Inverting',
          lines: [
            'Camera → hand → base: multiply in order',
            'T_BC = T_BH · T_HC',
            'Inverse: T⁻¹ = [ Rᵀ   −Rᵀ·t ; 0  1 ]',
            'Always check: T · T⁻¹ = I',
          ],
        },
      },
      { say: 'Every vision-guided robot in a factory does what we are about to do, many times a second. Get it right on paper first.' },
      { say: 'Here is the real situation. A camera rides on the robot’s wrist. It sees a part and reports where it is, in the camera’s own frame.' },
      { say: 'The robot cannot use that number as it is. It needs the part in its base frame. So you chain: camera to hand, then hand to base.' },
      {
        say: 'Read the subscripts like dominoes. T_BH takes hand numbers to base numbers. T_HC takes camera numbers to hand numbers. Inner letters must match.',
        board: {
          title: 'Reading the subscripts',
          lines: [
            'T_BH: hand frame → base frame',
            'T_HC: camera frame → hand frame',
            'T_BH · T_HC = T_BC (the H’s cancel)',
            'p_B = T_BC · p_C',
          ],
        },
      },
      {
        check: {
          ask: 'You have T_BH and T_CH (hand to camera). To get T_BC, what do you multiply?',
          replies: ['T_BH · T_CH', 'T_BH · (T_CH)⁻¹', 'T_CH · T_BH', '(T_BH)⁻¹ · T_CH'],
          right: 1,
          why: 'You need T_HC, camera to hand, and you have the opposite, so invert it: T_HC = (T_CH)⁻¹. Then T_BH · T_HC = T_BC. The inner letters match, H with H.',
        },
      },
      { say: 'Why invert at all? Because calibration often gives you a transform the wrong way round, and you need the other direction.' },
      { say: 'That brings us to inverting. Many people invert a pose by flipping the sign of the shift and the angle. That is wrong whenever there is a rotation.' },
      {
        say: 'The right way is short. The inverse rotation is the transpose. The inverse shift is the old shift, turned by that transpose, with a minus sign.',
        board: {
          title: 'Inverting a transform',
          lines: [
            'T = [ R  t ; 0  1 ]',
            'T⁻¹ = [ Rᵀ   −Rᵀ·t ; 0  1 ]',
            'Example: R = 90° turn, t = (3, 1)',
            'Rᵀ·t = (1, −3), so −Rᵀ·t = (−1, 3)',
            'Wrong: just −t = (−3, −1)',
          ],
        },
      },
      {
        solve: {
          title: 'From the table frame into the tray frame',
          prompt: 'Frame B (a tray) has its origin at (3, 1) in frame A and is turned 90° counterclockwise. A point is at (1, 4) in A. What is its x-coordinate in frame B?',
          answer: 3,
          hints: [
            'Go backwards: p_B = Rᵀ · (p_A − t). First subtract the origin: (1, 4) − (3, 1).',
            '(1, 4) − (3, 1) = (−2, 3). Rᵀ turns 90° clockwise: (x, y) → (y, −x).',
          ],
          solution: 'p_A − t = (−2, 3). Rᵀ is a 90° clockwise turn, (x, y) → (y, −x), so p_B = (3, 2). The x-coordinate is 3. Check forward: R·(3, 2) = (−2, 3), plus (3, 1) = (1, 4). Yes.',
          after: 'Three. And you checked it by going forward again. Always do that: it takes ten seconds.',
        },
      },
      {
        lab: {
          title: 'A wrist camera finds a block',
          at: 1,
          intro: 'Come to the arm bench. A small camera is bolted to the arm’s wrist. It has found a gauge block. Let us tell the arm where it is.',
          steps: [
            {
              do: 'Read the hand pose on the pendant',
              see: 'The pendant shows the hand at (0.50, 0, 0.60) m in the base frame, turned 90° about the vertical z-axis. The camera sits 0.10 m below the hand, axes lined up with it.',
            },
            {
              do: 'Read the camera’s report',
              see: 'The camera says the block is at (0.20, 0, −0.40) m in its own frame. Adding its −0.10 m offset, that is (0.20, 0, −0.50) m in the hand frame.',
            },
            {
              do: 'Work out the block in the base frame',
              ask: 'Turn (0.20, 0, −0.50) by 90° about z, then add (0.50, 0, 0.60). Where is the block?',
              replies: ['(0.70, 0, 0.10) m', '(0.50, 0.20, 0.10) m', '(0.50, −0.20, 0.10) m'],
              right: 1,
              why: 'A 90° turn about z sends (0.20, 0, −0.50) to (0, 0.20, −0.50). Add the hand’s position: (0.50, 0.20, 0.10). Skipping the turn gives (0.70, 0, 0.10), a miss of 28 cm.',
            },
            {
              do: 'Jog the pointer slowly to that spot',
              see: 'At reduced speed the pointer comes down and stops just above the block’s center, within a millimeter or two. The chain was right.',
            },
          ],
          record: 'In your own words: which mistake would have sent the pointer 28 cm away, and how would you have caught it on paper?',
          after: 'Vision-guided picking works exactly like this. The camera finds it, the transforms carry it home, the arm goes there.',
        },
      },
      { say: 'Now the mistakes people really make. The first one bites everyone once: degrees and radians.' },
      {
        say: 'In code, cos and sin almost always take radians. Math.cos(90) is not zero; it is about −0.448. Convert first: radians = degrees × π / 180.',
        board: {
          title: 'Mistakes that move robots wrong',
          lines: [
            'Degrees into a radians function',
            'Multiplying transforms in the wrong order',
            'Inverting by flipping signs only',
            'Mixing millimeters and meters',
            'Using R where you needed Rᵀ',
          ],
        },
      },
      {
        check: {
          ask: 'Your code says a point turned 90° lands at (−0.45, 0.89) instead of (0, 1). What is the most likely mistake?',
          replies: ['The rotation matrix is the wrong size', 'You passed 90 degrees to a function that wants radians', 'You forgot to add the shift', 'Rotation matrices stretch lengths'],
          right: 1,
          why: 'cos(90 radians) ≈ −0.448 and sin(90 radians) ≈ 0.894. That is exactly the wrong answer you got. Convert to radians first: 90° = π/2.',
        },
      },
      { say: 'Then check your own work, three ways. A rotation keeps every length, so measure a distance before and after.' },
      { say: 'Multiply T by your T⁻¹ and look for the identity. And for any real pose, say out loud where the answer should roughly be before you compute it.' },
      { pause: 'Any questions? Chaining is where most robot bugs live, so it is worth asking now.' },
      {
        explain: {
          ask: 'Explain how you would find a part in the base frame when a wrist camera reports it, and one check you would do.',
          look: ['camera', 'hand', 'base', 'order', 'inverse', 'check'],
          model: 'Chain the transforms in order: base-to-hand times hand-to-camera gives base-to-camera, then apply it to the point. If I have one backwards, invert it with the transpose. Then check that a length stayed the same, or go back with the inverse.',
        },
      },
    ],
    recap: [
      'Chain transforms so the inner letters match: T_BH · T_HC = T_BC.',
      'Invert with the transpose: T⁻¹ has Rᵀ and −Rᵀ·t. Flipping signs alone is wrong.',
      'The usual bugs: degrees in a radians function, the wrong order, mixed units.',
      'Check yourself: lengths stay the same, T·T⁻¹ = I, and a rough guess first.',
    ],
    words: [
      { term: 'transform chain', means: 'several transforms multiplied in order to go across many frames' },
      { term: 'inverse transform', means: 'the transform that undoes another; it has Rᵀ and −Rᵀ·t' },
      { term: 'transpose', means: 'a matrix with its rows and columns swapped; for a rotation it is the inverse' },
      { term: 'radian', means: 'the angle unit most code uses; π radians = 180°' },
      { term: 'vision-guided picking', means: 'a robot picking parts whose positions a camera finds' },
    ],
    homework: {
      deed: 'Write and test a small transform-inverse tool in a spreadsheet or code',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice) or any language you know, take an angle in degrees and a shift (tx, ty). 2. Build the 3×3 matrix T and its inverse with Rᵀ and −Rᵀ·t. Use RADIANS() or × π/180. 3. Multiply T by the inverse and show that you get the identity. 4. Test it on the tray problem from class: (1, 4) in A should give (3, 2) in B. Save the file.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'rob301-6',
    title: 'Practice: forward kinematics of longer arms',
    minutes: 14,
    goals: [
      'Write a Denavit–Hartenberg table for a simple arm',
      'Compute the hand position and tool angle of a three-link arm',
      'Check a forward kinematics answer with quick tests',
    ],
    steps: [
      {
        say: 'Today: forward kinematics on longer arms. In lesson two you did two links. Real arms have more, so engineers write them down in a standard table.',
        board: {
          title: 'Practice: Longer Arms',
          lines: [
            'Three links: add one more term',
            'The DH table: four numbers per joint',
            'Absolute angle = sum of joint angles so far',
            'Check: zero pose, reach, a measured pose',
          ],
        },
      },
      { say: 'Most arms you will meet have six joints, but the method you learn on three carries over unchanged.' },
      { say: 'Adding a link adds a term. Each link points along the sum of all the joint angles before it, plus its own.' },
      {
        say: 'Here is the worked example. Links 0.4, 0.3 and 0.1 m. Joints at 30°, 30° and −60°. First add up the angles, then walk the links.',
        board: {
          title: 'Worked: three-link planar arm',
          lines: [
            'Absolute angles: 30°, 60°, 0°',
            'x = 0.4·cos30 + 0.3·cos60 + 0.1·cos0 = 0.596',
            'y = 0.4·sin30 + 0.3·sin60 + 0.1·sin0 = 0.460',
            'Tool angle = 30 + 30 − 60 = 0°',
          ],
        },
      },
      { say: 'Notice the last link points flat, at 0°. That is the point of a third joint: it lets you choose the tool’s angle as well as its position.' },
      {
        check: {
          ask: 'A three-link planar arm has joints at 45°, 45° and 45°. Which way does the last link point?',
          replies: ['45°', '90°', '135°', '0°'],
          right: 2,
          why: 'Each joint angle is measured from the link before it, so they add: 45 + 45 + 45 = 135°. Answering 45° treats each angle as measured from the floor.',
        },
      },
      {
        say: 'For arms in 3D, engineers use the Denavit–Hartenberg table. Each joint gets four numbers, and each row becomes one 4×4 transform.',
        board: {
          title: 'The DH table: four numbers a joint',
          lines: [
            'a: link length along the common normal',
            'α: twist between joint axes',
            'd: offset along the joint axis',
            'θ: joint angle (the variable, for a turning joint)',
            'Planar arm: a = L, α = 0, d = 0, θ = joint angle',
          ],
        },
      },
      { say: 'Warning: there are two DH conventions, the classic one and the modified one from John Craig’s textbook. They put the frames in different places.' },
      { say: 'A robot maker’s datasheet uses one of them. Check which before you copy their numbers, or your whole model will be wrong.' },
      { say: 'For a flat arm like ours the table is simple: link lengths as a, and every twist and offset zero. The joint angles do the work.' },
      {
        solve: {
          title: 'Where is the hand?',
          prompt: 'A three-link planar arm has links 0.5 m, 0.3 m and 0.2 m. Its joints are at 90°, −90° and −90°. What is the hand’s y-coordinate, in meters?',
          answer: 0.3,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'Absolute angles first: 90°, 90 − 90 = 0°, 0 − 90 = −90°.',
            'y = 0.5·sin90 + 0.3·sin0 + 0.2·sin(−90) = 0.5 + 0 − 0.2.',
          ],
          solution: 'Absolute angles: 90°, 0°, −90°. y = 0.5·1 + 0.3·0 + 0.2·(−1) = 0.3 m. (x = 0 + 0.3 + 0 = 0.3 m.) The arm goes up, across, then the last link points down.',
        },
      },
      {
        solve: {
          title: 'Which way does the tool point?',
          prompt: 'Same arm, same joints: 90°, −90° and −90°. What angle does the last link point at, in degrees from the x-axis?',
          answer: -90,
          accept: ['270'],
          unit: 'degrees',
          hints: [
            'The tool angle is the sum of all three joint angles.',
            '90 + (−90) + (−90).',
          ],
          solution: '90 − 90 − 90 = −90°: straight down, which is the same direction as 270°. A tool pointing down is what you want for picking from a table.',
          after: 'Straight down. That is the pose a picking arm uses all day.',
        },
      },
      {
        lab: {
          title: 'Check the model against the arm',
          at: 1,
          intro: 'Over to the arm bench. I have locked all but three joints so the arm moves in one plane, like our model. Links 0.4, 0.3 and 0.1 m.',
          steps: [
            {
              do: 'Jog the joints to 30°, 30° and −60°',
              see: 'The arm reaches out and up, and the last link ends level with the bench, pointing straight out.',
            },
            {
              do: 'Predict the tool tip before you measure',
              ask: 'From the worked example, where should the tip be?',
              replies: ['(0.596, 0.460) m', '(0.800, 0) m', '(0.460, 0.596) m'],
              right: 0,
              why: 'That is the worked example exactly. (0.800, 0) is the arm straight out at zero. Swapping x and y is a common slip when copying.',
            },
            {
              do: 'Measure the tip with the tape and square',
              see: 'You read 0.597 m out and 0.459 m up from the shoulder axis. The model and the metal agree to about a millimeter.',
            },
          ],
          record: 'Write down the predicted and measured tip, and the difference in millimeters.',
          after: 'A millimeter is good for a tape. Factories measure with a laser tracker, but the idea is the same: model, predict, measure.',
        },
      },
      { say: 'Now check your own forward kinematics before you trust it. The first test is the zero pose: all joints at 0°.' },
      {
        say: 'At zero, a planar arm lies straight along x, so the hand is at the sum of the links. If your code says anything else, stop and look.',
        board: {
          title: 'Checking forward kinematics',
          lines: [
            'Zero pose: hand at (L1 + L2 + L3, 0)',
            'Never farther than L1 + L2 + L3 from the base',
            'One easy pose by hand: 90°, 0°, 0°',
            'One real measured pose, as at the bench',
          ],
        },
      },
      {
        check: {
          ask: 'Your code puts a 0.4 + 0.3 + 0.1 m arm’s hand 0.95 m from the shoulder. What do you know?',
          replies: ['The arm is near a singularity', 'There is a bug: the hand cannot be farther than 0.8 m', 'The pose is fine if the angles are large', 'The DH table needs a bigger α'],
          right: 1,
          why: 'However the joints turn, the hand can never be farther than the links laid end to end: 0.8 m. A bigger number is a bug, often degrees in place of radians or a link counted twice.',
        },
      },
      { say: 'Mixed units cause the other big bug. Robot makers often list links in millimeters. Pick one unit for the whole model and convert at the door.' },
      { pause: 'Questions on the table or the three-link sums? Ask now. Next time we run it backwards, on harder targets.' },
      {
        note: {
          prompt: 'Write the three checks you will run on any forward kinematics before trusting it.',
          example: 'At zero the hand is at the sum of the links. It is never farther than that sum. One measured pose matches within a millimeter or two.',
        },
      },
    ],
    recap: [
      'Each link points along the sum of the joint angles up to it; the tool angle is the sum of all of them.',
      'A DH table gives each joint four numbers (a, α, d, θ). Check which convention a datasheet uses.',
      'Check your model: the zero pose, the maximum reach, and one measured pose.',
      'Pick one unit for the whole model. Millimeters and meters mixed is a classic bug.',
    ],
    words: [
      { term: 'Denavit–Hartenberg (DH) parameters', means: 'four numbers per joint (a, α, d, θ) that describe an arm’s geometry' },
      { term: 'absolute angle', means: 'a link’s direction measured from the base’s x-axis' },
      { term: 'zero pose', means: 'the arm with every joint at 0°, a handy test case' },
      { term: 'tool angle', means: 'the direction the last link or tool points' },
    ],
    homework: {
      deed: 'Build a three-link forward kinematics sheet and test it',
      how: '1. In a free spreadsheet, put three link lengths and three joint angles in cells. 2. Compute the absolute angles, then x, y and the tool angle (use RADIANS() inside COS and SIN). 3. Test the zero pose, the worked example (0.596, 0.460) and the 90°, −90°, −90° case. 4. Draw one pose to scale on paper with a ruler and protractor and compare. Save the sheet and a photo of the drawing.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'rob301-7',
    title: 'Practice: inverse kinematics, limits and singularities',
    minutes: 14,
    goals: [
      'Solve two-link inverse kinematics and pick the right elbow solution',
      'Find where an arm is near a singularity with the Jacobian',
      'Check every inverse kinematics answer with forward kinematics',
    ],
    steps: [
      {
        say: 'Today we practice inverse kinematics on real targets. Getting the angles is half the job. Choosing the right ones and checking them is the rest.',
        board: {
          title: 'Practice: Inverse Kinematics',
          lines: [
            'Solve: law of cosines, then atan2',
            'Choose: joint limits, nearest to now',
            'Watch for singularities: det J near 0',
            'Check: run the answer through FK',
          ],
        },
      },
      { say: 'Remember the recipe from lesson three. Elbow from the law of cosines. Shoulder from atan2. Two answers when the target is inside reach.' },
      { say: 'Try one by yourself now, on a new arm and a new target. Work it on paper, then type the answer.' },
      {
        solve: {
          title: 'Elbow angle for a new target',
          prompt: 'A two-link arm has L1 = 0.5 m and L2 = 0.4 m. The target is (0.6, 0.3) m. What is the elbow angle θ2 (take the positive one), in degrees, to one decimal?',
          answer: 84.3,
          tolerance: 0.2,
          unit: 'degrees',
          hints: [
            'cos θ2 = (x² + y² − L1² − L2²) / (2·L1·L2).',
            '(0.36 + 0.09 − 0.25 − 0.16) / 0.4 = 0.04 / 0.4 = 0.1. Now take arccos.',
          ],
          solution: 'x² + y² = 0.45. cos θ2 = (0.45 − 0.25 − 0.16) / (2 × 0.5 × 0.4) = 0.04 / 0.4 = 0.1. θ2 = arccos(0.1) ≈ 84.3°. The other solution is −84.3°.',
        },
      },
      {
        say: 'So which of the two do you send? Real joints have limits, and real arms should not swing wildly between poses. Use these rules in order.',
        board: {
          title: 'Choosing a solution',
          lines: [
            '1. Throw out any answer past a joint limit',
            '2. Throw out any that hits the cell or itself',
            '3. Of the rest, pick the nearest to the current pose',
            '4. Keep the same elbow along a whole path',
          ],
        },
      },
      {
        check: {
          ask: 'The two answers are elbow +84° and elbow −84°. The elbow joint can only move from −10° to +150°. Which do you send?',
          replies: ['Elbow −84°, because it is listed first', 'Elbow +84°, because −84° is past the limit', 'Either one; limits do not matter in IK', 'Neither: the target is out of reach'],
          right: 1,
          why: 'Only +84° lies inside −10° to +150°. A solver that ignores limits gives answers the arm cannot do. Real IK filters by joint limits before it chooses.',
        },
      },
      { say: 'Rule four matters more than it looks. If the elbow flips from up to down in the middle of a straight line, the arm swings through the air.' },
      { say: 'The fix is simple: decide the elbow once for the whole path, and keep it unless you plan a stop to change it.' },
      {
        say: 'Now singularities. The Jacobian J is the matrix that turns joint speeds into hand speed. Where its determinant is zero, the arm loses a direction.',
        board: {
          title: 'The Jacobian of a two-link arm',
          lines: [
            'hand velocity = J · joint velocities',
            'det J = L1 · L2 · sin θ2',
            'Zero when θ2 = 0° (straight) or 180° (folded)',
            'Near zero: tiny hand moves need huge joint speeds',
          ],
        },
      },
      {
        solve: {
          title: 'How close to a singularity?',
          prompt: 'L1 = 0.3 m and L2 = 0.2 m. The elbow is at θ2 = 30°. What is det J = L1·L2·sin θ2, in square meters?',
          answer: 0.03,
          tolerance: 0.001,
          unit: 'm²',
          hints: [
            'L1 · L2 = 0.06.',
            'sin 30° = 0.5. Multiply.',
          ],
          solution: 'det J = 0.3 × 0.2 × sin 30° = 0.06 × 0.5 = 0.03 m². The largest it can be is 0.06, at θ2 = 90°. At 30° it has already lost half its dexterity.',
          after: 'Half the best value. Keep moves away from a straight elbow and the arm stays well behaved.',
        },
      },
      {
        lab: {
          title: 'Driving an arm into a singularity',
          at: 1,
          intro: 'Come to the arm bench. Mina will command a slow straight line that runs out toward full reach. Watch the joint speeds on the screen.',
          steps: [
            {
              do: 'Start the straight-line move at 50 mm/s',
              see: 'The hand glides steadily. The elbow speed on the screen is small, and the elbow angle shrinks as the arm stretches out.',
            },
            {
              do: 'Watch as the elbow nears straight',
              see: 'At 8° of elbow bend the elbow speed jumps to many times what it was, though the hand is still moving at 50 mm/s.',
            },
            {
              do: 'Read the controller’s message',
              ask: 'The controller stops with “near singularity”. What is the right fix?',
              replies: ['Turn off the warning', 'End the line short of full reach, or use a joint move there', 'Raise the speed limit'],
              right: 1,
              why: 'Near a straight elbow, det J is near zero and the joints would have to race. Plan the path to stay clear of it, or let the arm move joint by joint through that region.',
            },
          ],
          record: 'Write what happened to the elbow speed as the arm stretched out, and why.',
          after: 'Industrial controllers watch for this all the time. Good programmers plan around it so the warning never comes.',
        },
      },
      { say: 'Six-axis arms with a wrist whose three axes meet at one point have formula solutions. Many other arms do not.' },
      { say: 'When an arm has no neat formula, solvers use the Jacobian to step toward the target: a small hand error becomes a small joint change, again and again.' },
      { say: 'That is numerical inverse kinematics. It is what tools like MoveIt use for many arms. Near a singularity they add damping so the steps stay small.' },
      { say: 'Whichever kind you use, the answer can be wrong. So here is the rule that catches almost every IK mistake.' },
      {
        say: 'One rule above all. Never send an IK answer without running it back through forward kinematics. If the hand is not at the target, stop.',
        board: {
          title: 'The check that catches everything',
          lines: [
            'angles = IK(target)',
            'hand = FK(angles)',
            'distance(hand, target) < 1 mm ?  send it',
            'otherwise: stop and find the bug',
          ],
        },
      },
      {
        check: {
          ask: 'Your IK gives angles, and FK of those angles puts the hand 4 cm from the target. What is the most likely cause?',
          replies: ['The target is in a singularity', 'A wrong atan2 quadrant or a sign mix-up between the elbow choices', 'FK is always a little off', 'The arm needs a seventh joint'],
          right: 1,
          why: 'Exact IK should land within rounding. A big miss usually means plain arctan was used instead of atan2, or θ1 was computed with the other elbow’s sign of θ2.',
        },
      },
      { pause: 'Questions? Inverse kinematics is where most students get stuck. Ask about anything, even the atan2 part.' },
      {
        note: {
          prompt: 'Write the four steps you will follow every time you use inverse kinematics.',
          example: 'Solve for both elbows. Drop any past a joint limit or in a collision. Pick the one nearest the current pose. Check it with FK before sending.',
        },
      },
    ],
    recap: [
      'Solve both elbows, throw out any past a limit or in a collision, and keep the one nearest the current pose.',
      'For a two-link arm det J = L1·L2·sin θ2. Near zero the joints must race; plan around it.',
      'Numerical IK steps toward the target with the Jacobian, with damping near singularities.',
      'Always run an IK answer through FK before sending it.',
    ],
    words: [
      { term: 'joint limit', means: 'the end of a joint’s safe range of motion' },
      { term: 'Jacobian', means: 'the matrix that turns joint speeds into the hand’s speed' },
      { term: 'singularity', means: 'a pose where the Jacobian loses rank and the hand cannot move in some direction' },
      { term: 'numerical IK', means: 'finding joint angles by repeated small corrections instead of a formula' },
      { term: 'elbow up / elbow down', means: 'the two ways a two-link arm can bend to reach the same point' },
    ],
    homework: {
      deed: 'Build a two-link IK sheet that checks itself with FK',
      how: '1. In a free spreadsheet, enter L1, L2 and a target (x, y). 2. Compute θ2 with ACOS and θ1 with ATAN2. Note: in Excel and Google Sheets, ATAN2 takes x first, then y. 3. Feed the angles back into FK and show the miss distance. 4. Test five targets, including one out of reach (show “out of reach”, not an error). 5. Save the sheet with a short note on what you found.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'rob301-8',
    title: 'Practice: tuning PID and reading a step response',
    minutes: 14,
    goals: [
      'Read a step response for rise time, overshoot and settling time',
      'Tune a joint’s PID gains step by step, with a starting rule',
      'Avoid derivative kick, noise and windup in real controllers',
    ],
    steps: [
      {
        say: 'In lesson four you met P, I and D. Today you tune them the way engineers do: give the joint a step, read the response, change one thing.',
        board: {
          title: 'Practice: Tuning PID',
          lines: [
            'Step the target, record the response',
            'Read: rise time, overshoot, settling, offset',
            'Change one gain at a time',
            'Guard against kick, noise and windup',
          ],
        },
      },
      { say: 'A good plot is your best friend here. Log the target and the measured angle at the loop rate, then read them together.' },
      { say: 'Unit 1 gave you the terms. This lesson gives you the numbers to judge them by, and the habits to set them well.' },
      {
        say: 'Here are the four numbers everyone reads off a step response. Learn them by name: they are what a spec sheet or a customer asks for.',
        board: {
          title: 'Reading a step response',
          lines: [
            'Rise time: from 10% to 90% of the step',
            'Overshoot: (peak − target) ÷ step size',
            'Settling time: until it stays within 2%',
            'Steady-state error: what is left at the end',
          ],
        },
      },
      {
        solve: {
          title: 'Percent overshoot',
          prompt: 'A joint is stepped from 0° to 50°. It peaks at 56° before settling at 50°. What is the percent overshoot?',
          answer: 12,
          unit: '%',
          hints: [
            'Overshoot = (peak − target) ÷ step size.',
            '(56 − 50) ÷ 50.',
          ],
          solution: '(56 − 50) ÷ (50 − 0) = 6 ÷ 50 = 0.12, or 12%.',
          after: 'Twelve percent. Many arms are tuned for under ten, and some for none at all.',
        },
      },
      {
        check: {
          ask: 'A step response rises fast, overshoots 30% and rings for two seconds. Which change should you try first?',
          replies: ['Raise Kp', 'Add derivative gain, or lower Kp', 'Raise Ki a lot', 'Lower the sample rate'],
          right: 1,
          why: 'Big overshoot and ringing mean too little damping for the gain. D adds damping; a lower Kp also calms it. More Kp or Ki makes the ringing worse.',
        },
      },
      {
        say: 'Where do you start? One classic rule is Ziegler–Nichols. Raise Kp alone until the joint rings steadily. That gain is Ku, its period Tu.',
        board: {
          title: 'Ziegler–Nichols: a starting point',
          lines: [
            'Find Ku (gain that rings steadily) and Tu (its period)',
            'Kp = 0.6·Ku',
            'Ki = Kp ÷ (Tu/2)        Kd = Kp × (Tu/8)',
            'Aggressive: expect overshoot, then refine',
          ],
        },
      },
      {
        solve: {
          title: 'A Ziegler–Nichols start',
          prompt: 'Raising Kp alone, a joint rings steadily at Ku = 10, with a period Tu = 0.4 s. With the classic Ziegler–Nichols rule, what is Ki?',
          answer: 30,
          hints: [
            'Kp = 0.6 × Ku = 6. The integral time Ti = Tu / 2.',
            'Ti = 0.2 s. Ki = Kp ÷ Ti = 6 ÷ 0.2.',
          ],
          solution: 'Kp = 0.6 × 10 = 6. Ti = 0.4 / 2 = 0.2 s, so Ki = 6 / 0.2 = 30. Td = 0.4 / 8 = 0.05 s, so Kd = 6 × 0.05 = 0.3.',
        },
      },
      { say: 'Ziegler–Nichols gives a lively start, not a finished tune. And never ring a big arm on purpose. Do it in simulation, or at low gain with care.' },
      { say: 'Other starting rules exist, and many drives have an autotune button. They all still need you to read the plot afterward.' },
      {
        lab: {
          title: 'Step tests on one joint',
          at: 1,
          intro: 'To the arm bench. The arm’s wrist joint is free of load. We will step it 20° and watch the plot on the screen, three tunes in a row.',
          steps: [
            {
              do: 'Run the step with Kp only',
              see: 'The plot rises, overshoots to 26° and rings three times before it settles, a little short, at 19.6°.',
            },
            {
              do: 'Add derivative gain and step again',
              see: 'It rises almost as fast, peaks at 21°, and settles in half the time. Still 0.4° short.',
            },
            {
              do: 'Read the second plot',
              ask: 'It peaked at 21° on a 20° step. What is the overshoot?',
              replies: ['1%', '5%', '21%'],
              right: 1,
              why: '(21 − 20) ÷ 20 = 0.05, or 5%. Down from 30% with P alone: D bought most of that.',
            },
            {
              do: 'Add a little integral gain and step again',
              see: 'Same fast rise, about 6% overshoot, and now it ends at exactly 20.0°. The 0.4° offset is gone.',
            },
          ],
          record: 'Make a small table: for each tune, the overshoot, roughly how long it took to settle, and the final error.',
          after: 'One knob at a time, a number for each try. That is how tuning is done, on a drone or a factory arm.',
        },
      },
      { say: 'Notice the order in that lab: P, then D, then I. That order is the habit. Each knob fixes one thing you can see.' },
      { say: 'Now the mistakes real controllers must handle. Derivative kick: when the target jumps, the error jumps, and D sends one huge spike.' },
      {
        say: 'The usual fixes are short. Engineers build these into every serious controller.',
        board: {
          title: 'Real-world PID fixes',
          lines: [
            'Derivative kick: take D on the measurement',
            'Noise: low-pass filter the D term',
            'Windup: clamp the integral, or stop it at the limit',
            'Sign: a wrong sign runs away. Test small first',
            'Change the sample time? Re-check Ki and Kd',
          ],
        },
      },
      {
        check: {
          ask: 'Every time you change the target, the motor jerks hard for one instant. What is the usual fix?',
          replies: ['Raise Ki', 'Compute D from the measurement, not from the error', 'Remove the encoder filter', 'Double the sample time'],
          right: 1,
          why: 'A target step makes the error jump, so de/dt is huge for one sample: derivative kick. The measurement does not jump, so D on the measurement gives the same damping without the spike.',
        },
      },
      { say: 'And check your own tune honestly. Test several step sizes, with load and without, and both directions. A tune that works only once is not done.' },
      { say: 'Also look at the motor command, not just the position. A tune that slams the output to its limit will wear out the gearbox.' },
      { pause: 'Any questions? Tuning is a skill of the hands as much as the head. Ask about anything you saw on those plots.' },
      {
        explain: {
          ask: 'Explain how you would tune a joint’s PID, from the first step to the last, and one problem you would guard against.',
          look: ['step', 'Kp', 'overshoot', 'derivative', 'integral', 'windup'],
          model: 'Step the target and record it. Raise Kp until it responds briskly, add D to cut the overshoot and ringing, then a little I to remove the offset, one change at a time. Clamp the integral so it cannot wind up.',
        },
      },
    ],
    recap: [
      'Read a step response: rise time, percent overshoot, settling time, steady-state error.',
      'Start with a rule like Ziegler–Nichols, then refine one gain at a time.',
      'Guard against derivative kick, noisy D and integral windup.',
      'Test several step sizes, with and without load, in both directions.',
    ],
    words: [
      { term: 'step response', means: 'how a system moves after its target jumps to a new value' },
      { term: 'rise time', means: 'how long the response takes to go from 10% to 90% of the step' },
      { term: 'settling time', means: 'how long until the response stays within a band, often 2%, of the target' },
      { term: 'Ziegler–Nichols', means: 'a classic rule for first PID gains from the gain and period that make a loop ring' },
      { term: 'derivative kick', means: 'a spike from the D term when the target jumps' },
    ],
    homework: {
      deed: 'Tune your PID simulation three ways and save the table',
      how: '1. Open the PID simulation from lesson four’s homework (or build it now in a spreadsheet: one row per 0.01 s). 2. Give it a step and run three tunes: P only, P + D, then P + I + D. 3. For each, write down the overshoot, the settling time to 2% and the final error. 4. Add a clamp to the integral and show what changes. Save the table and one plot.',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'rob301-9',
    title: 'On the job: programming a pick-and-place cell',
    minutes: 14,
    goals: [
      'Set up a tool frame and a work frame the way robot programmers do',
      'Plan a pick-and-place program with approach points and the right kinds of move',
      'Compute tray positions and a cycle time, and report them to a manager',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is really done. Here is your first case. A plant manager emails: “Can the new arm move parts from the conveyor into trays?”',
        board: {
          title: 'On the Job: A Pick-and-Place Cell',
          lines: [
            'The request: conveyor → trays of 4 × 6 parts',
            'Tool frame (TCP) and work frame',
            'Joint moves and linear moves',
            'Approach, pick, retreat; then place',
            'Cycle time, and the reply to the manager',
          ],
        },
      },
      { say: 'Most factory arms are programmed with a teach pendant: a handheld tablet with jog keys and an enable switch. Each maker has its own language.' },
      { say: 'ABB uses RAPID, KUKA uses KRL, FANUC uses TP and Karel, Universal Robots uses URScript. The ideas you know underneath are the same in all of them.' },
      { say: 'Many cobots also let you drag the arm by hand to teach a point, or build a program from blocks on a tablet. Underneath, it is still frames and moves.' },
      {
        say: 'First, two frames from unit 1. The tool frame, or TCP, is the working tip of the gripper. The work frame is pinned to the tray or fixture.',
        board: {
          title: 'The two frames you set up first',
          lines: [
            'TCP: tool center point, the gripper’s working tip',
            'Taught with the 4-point method: touch one spike 4 ways',
            'Work frame (user frame): on the tray or fixture',
            'Move the tray? Re-teach one frame, not every point',
          ],
        },
      },
      { say: 'Why bother with a work frame? Because if maintenance moves the tray table 2 cm, you re-teach three points on it, and every place position follows.' },
      { say: 'Let us teach a TCP hands-on, because every number after this depends on it. A TCP off by 5 mm puts every part off by 5 mm.' },
      {
        lab: {
          title: 'Teaching a tool center point',
          at: 1,
          intro: 'Come to the arm bench. A new gripper is on the arm, and the controller does not know where its tip is yet. We will teach it.',
          steps: [
            {
              do: 'Touch the gripper tip to the fixed spike',
              see: 'Jogging slowly, you bring the tip of the gripper down until it just touches the point of a steel spike bolted to the bench.',
            },
            {
              do: 'Repeat from three more angles',
              see: 'Each time you tilt the wrist a different way and touch the same spike. The pendant stores four flange poses.',
            },
            {
              do: 'Let the controller solve the TCP',
              ask: 'The pendant reports the TCP 152.3 mm out from the flange, with a 0.4 mm fit error. Do you accept it?',
              replies: ['Yes: a fit error under a millimeter is a good teach', 'No: it must be exactly 150 mm, as drawn', 'No: the error must be zero'],
              right: 0,
              why: 'The fit error says how well the four touches agree. Under about a millimeter is normal. The drawing says 150, but parts and mounts vary; the measured value is the true one.',
            },
            {
              do: 'Rotate about the TCP to test it',
              see: 'You turn the wrist in place. The gripper tip stays on the spike point while the arm swings around it. The TCP is right.',
            },
          ],
          after: 'That rotate test is how every programmer checks a TCP. If the tip wanders off the spike, teach it again.',
        },
      },
      {
        say: 'Now the moves. A joint move is the fastest way between two poses, but the path curves. A linear move keeps the tool on a straight line.',
        board: {
          title: 'Joint moves and linear moves',
          lines: [
            'Joint move (MoveJ): fast, path not straight',
            'Linear move (MoveL): straight line, slower',
            'In open air: joint moves. Near parts: linear',
            'Approach point: 50–100 mm above the pick',
            'Blend (zone) radius: round corners in open air',
          ],
        },
      },
      {
        check: {
          ask: 'The gripper must go straight down 80 mm into a tight fixture to grab a part. Which move do you program for that last stretch?',
          replies: ['A joint move, because it is faster', 'A linear move, so the tool goes straight down', 'A large blend radius through the pick point', 'No move: the gripper reaches it'],
          right: 1,
          why: 'Near parts and fixtures, the path itself matters, so use a straight linear move from the approach point. A joint move may swing the tool into the fixture’s walls.',
        },
      },
      { say: 'So each pick is: joint move to above the part, linear move down, close the gripper and wait for the sensor, linear move straight up.' },
      { say: 'Placing is the same in reverse. Now the tray. You do not teach 24 points. You teach one corner and compute the rest from the pitch.' },
      {
        say: 'Place position = tray corner + column × the x pitch + row × the y pitch, all in the work frame. Rows and columns count from zero.',
        board: {
          title: 'Computing tray positions',
          lines: [
            'x = x0 + col × pitch_x',
            'y = y0 + row × pitch_y',
            'z = place height + approach above it',
            'col 0–5, row 0–3: 24 places from one point',
          ],
        },
      },
      {
        solve: {
          title: 'One tray position',
          prompt: 'In the base frame the tray’s first place is at x0 = 400 mm, y0 = −200 mm. The x pitch is 60 mm and the y pitch is 50 mm. Counting from zero, where is x for row 2, column 3, in mm?',
          answer: 580,
          unit: 'mm',
          hints: [
            'x depends only on the column: x = x0 + col × pitch_x.',
            '400 + 3 × 60.',
          ],
          solution: 'x = 400 + 3 × 60 = 580 mm. (y = −200 + 2 × 50 = −100 mm.) Off-by-one is the classic bug: counting columns from 1 would give 640 mm.',
        },
      },
      {
        solve: {
          title: 'Parts per hour',
          prompt: 'One full pick-and-place cycle takes 6 seconds. Running without stops, how many parts does the cell move in an hour?',
          answer: 600,
          unit: 'parts',
          hints: [
            'An hour is 3,600 seconds.',
            '3,600 ÷ 6.',
          ],
          solution: '3,600 s ÷ 6 s per part = 600 parts per hour. Real lines plan for less: breaks, tray changes and faults often take 10 to 20 percent.',
        },
      },
      {
        check: {
          ask: 'The manager asks for 700 parts an hour. Your cycle is 6 seconds. What is the honest reply?',
          replies: ['“Yes, easily.”', '“At 6 s a cycle the most is 600 an hour; to reach 700 the cycle must drop to about 5.1 s.”', '“Robots cannot be timed.”', '“Just run it at full speed near people.”'],
          right: 1,
          why: 'Give the number and what it would take. 3,600 ÷ 700 ≈ 5.1 s. Then you can look for time in blends, faster joint moves or a shorter approach, and say what is safe.',
        },
      },
      { say: 'Before anyone runs it at speed, you test the program at reduced speed, step by step, standing outside the cell or holding the enable switch.' },
      { pause: 'Questions? This is the bread and butter of a robot technician’s or engineer’s week. Ask anything about frames, moves or trays.' },
      { say: 'The job is not done until the manager knows what you found. Write the reply now: short, numbers first, and honest about limits.' },
      {
        explain: {
          ask: 'Explain how you would set up and test a pick from a conveyor, from the frames to the first full-speed run.',
          look: ['TCP', 'work frame', 'approach', 'linear', 'reduced speed'],
          model: 'Teach the TCP and check it by rotating about a spike. Set a work frame on the tray. Program a joint move to an approach point, a linear move down, grip, a linear move up. Run it at reduced speed, then full speed.',
        },
      },
      {
        code: {
          title: 'Reply to the plant manager',
          kind: 'write',
          prompt: 'Write a short email (4 to 8 sentences) to the plant manager. Say the arm can do the job, give the cycle time and parts per hour, say what was set up, and what still needs testing.',
          starter: 'Hi, the robot works. Thanks.',
          tests: [
            { name: '50 to 160 words', words: [50, 160] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Gives a cycle time in seconds', uses: '\\d+(\\.\\d+)?\\s?(s|seconds)\\b', flags: 'i' },
            { name: 'Gives parts per hour', uses: 'per hour|an hour|/h', flags: 'i' },
            { name: 'Names a frame or the TCP', uses: 'TCP|tool frame|work frame|user frame', flags: 'i' },
            { name: 'Says what still needs testing', uses: 'test|trial|verify', flags: 'i' },
          ],
          hints: [
            'Open with the answer: yes, it can do it. Then the numbers: the cycle time and the parts per hour.',
            'Then one sentence on what you set up (the TCP and the tray’s work frame), one on what is left (a full-speed trial), and when.',
          ],
          solution: 'Hi Dana, yes, the new arm can move parts from the conveyor into the 4 × 6 trays. Each pick and place takes about 6 seconds, so the cell can move about 600 parts per hour before stops for tray changes. I taught the gripper’s TCP and set up a work frame on the tray table, so if the table moves we re-teach one frame. The program has run at reduced speed with no faults. Next I will run a full-speed trial of 200 parts on Thursday with the guards closed. I will send you the results that afternoon.',
          review: 'The answer first, real numbers, what was set up, what is not yet proven, and when the next step happens.',
        },
      },
    ],
    recap: [
      'Set up a TCP and a work frame first. Then a moved fixture means re-teaching one frame, not every point.',
      'Joint moves in open air, linear moves near parts: approach, pick, retreat.',
      'Compute tray positions from one corner and the pitch, counting from zero.',
      'Cycle time sets parts per hour. Report the real number and what it would take to change it.',
    ],
    words: [
      { term: 'teach pendant', means: 'the handheld controller used to jog, teach and run a robot' },
      { term: 'TCP (tool center point)', means: 'the working tip of the tool, as a frame the controller knows' },
      { term: 'work frame', means: 'a frame set on a tray or fixture, also called a user frame or work object' },
      { term: 'joint move', means: 'a move that runs each joint to its goal, fast but on a curved path' },
      { term: 'linear move', means: 'a move that keeps the tool on a straight line' },
      { term: 'cycle time', means: 'the time for one full repeat of a task' },
    ],
    homework: {
      deed: 'Plan a full pick-and-place program for a 3 × 4 tray',
      how: '1. In a free spreadsheet, enter a tray corner (x0, y0), an x pitch and a y pitch. 2. Compute all 12 place positions, rows and columns counted from zero. 3. Below it, write the program in plain steps: joint move to approach, linear down, close gripper, wait for sensor, linear up, and so on. 4. Estimate a cycle time and the parts per hour. Save the sheet.',
      link: 'https://www.osha.gov/robotics',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'rob301-10',
    title: 'On the job: robot safety and risk assessment',
    minutes: 14,
    goals: [
      'Name the main robot safety standards and what each is for',
      'Do a simple risk assessment: hazard, severity, safeguard',
      'Compute a safety distance for a light curtain',
    ],
    steps: [
      {
        say: 'Today’s case is the most important one. Before the new cell runs at speed, the safety lead asks you to help with its risk assessment.',
        board: {
          title: 'On the Job: Safety and Risk',
          lines: [
            'The standards: ISO 10218, R15.06, ISO 12100',
            'Risk assessment: hazard, how bad, how likely',
            'Safeguards: guards, curtains, scanners',
            'Safety distance: S = K × T + C',
            'Lockout/tagout before anyone reaches in',
          ],
        },
      },
      { say: 'Industrial arms are strong and fast. They do not see you. Most robot accidents happen not in normal running but in setup, maintenance and fixing jams.' },
      {
        say: 'The rules come from standards. ISO 10218 parts 1 and 2 cover the robot and the cell. In the U.S., ANSI/A3 R15.06 adopts them.',
        board: {
          title: 'The standards by name',
          lines: [
            'ISO 10218-1: the robot. ISO 10218-2: the cell',
            'U.S.: ANSI/A3 R15.06 (adopts ISO 10218)',
            'ISO 12100: how to do a risk assessment',
            'ISO 13849-1: how reliable safety circuits must be',
            'ISO 13855: how far a guard must be from danger',
          ],
        },
      },
      { say: 'Both ISO 10218 parts were revised in 2025, and R15.06 followed. Always work from the edition your company or customer has adopted.' },
      { say: 'In the U.S., OSHA has no rule just for robots. It enforces general machine-guarding rules and lockout/tagout, 29 CFR 1910.147, on robot cells.' },
      {
        say: 'A risk assessment is a table. For each task and each hazard, say how bad it could be and how likely, then the safeguard, then check what is left.',
        board: {
          title: 'A risk assessment row',
          lines: [
            'Task: clear a jammed part',
            'Hazard: arm moves while hands are in the cell',
            'Severity: serious injury.  Likelihood: possible',
            'Safeguard: interlocked gate + lockout/tagout',
            'Residual risk: low, if the procedure is followed',
          ],
        },
      },
      {
        check: {
          ask: 'In the order engineers use, which safeguard should you reach for first?',
          replies: ['A warning sign on the cell', 'Design the hazard out, such as a fixture loaded from outside the cell', 'Training the operators', 'Gloves and safety glasses'],
          right: 1,
          why: 'Remove the hazard by design first, then guards and safety devices, then warnings, training and procedures, and protective gear last. Signs and gloves alone do not stop an arm.',
        },
      },
      { say: 'Guards come next. A fence with an interlocked gate stops the robot when the gate opens. A light curtain or laser scanner stops it when someone enters.' },
      {
        check: {
          ask: 'A part jams inside the cell. The robot has stopped. What do you do before reaching in?',
          replies: ['Reach in quickly while it is stopped', 'Lock out and tag out its energy, then verify it cannot move', 'Ask a coworker to watch the pendant', 'Turn the speed down to 10%'],
          right: 1,
          why: 'A stopped robot can start again: a program step, a sensor, a coworker. Lockout/tagout puts your own lock on its energy and you verify it is dead. That is OSHA’s rule, 29 CFR 1910.147.',
        },
      },
      { say: 'But a robot cannot stop instantly. So the curtain must be far enough away that the arm is stopped before a hand can reach it.' },
      {
        say: 'ISO 13855 gives the distance: S = K × T + C. K is how fast a person moves, T the total stopping time, C an extra for reaching through.',
        board: {
          title: 'Safety distance (ISO 13855)',
          lines: [
            'S = K × T + C',
            'K = 2,000 mm/s; 1,600 if that gives S over 500 mm',
            'T = curtain response + robot stopping time',
            'C = 8 × (d − 14) mm for a curtain that detects d',
          ],
        },
      },
      {
        solve: {
          title: 'How far back does the light curtain go?',
          prompt: 'A light curtain responds in 0.03 s and the robot stops in 0.25 s. The curtain detects anything 30 mm wide (d = 30 mm). With K = 2,000 mm/s, S comes out over 500 mm, so ISO 13855 lets you use K = 1,600 mm/s. With S = K × T + C and C = 8 × (d − 14), what is S in mm?',
          answer: 576,
          unit: 'mm',
          hints: [
            'T = 0.03 + 0.25 = 0.28 s. So K × T = 1,600 × 0.28.',
            'K × T = 448 mm. C = 8 × (30 − 14) = 128 mm. Add them.',
          ],
          solution: 'T = 0.28 s. K × T = 1,600 × 0.28 = 448 mm. C = 8 × 16 = 128 mm. S = 448 + 128 = 576 mm. The curtain must be at least 576 mm from the nearest danger point.',
          after: 'Five hundred seventy-six millimeters. Measure the robot’s real stopping time; never guess it from a brochure.',
        },
      },
      {
        lab: {
          title: 'Testing the cell’s safeguards',
          at: 1,
          intro: 'To the arm bench. The arm is running a slow test program inside its fence. We will check that each safeguard really stops it.',
          steps: [
            {
              do: 'Open the interlocked gate',
              see: 'The arm stops within a moment. The pendant shows “protective stop: gate open”. Closing the gate does not restart it; a person must reset it from outside.',
            },
            {
              do: 'Measure the stopping time with the logger',
              see: 'From the gate signal to zero motion takes 0.24 s at this speed. At full speed the log shows 0.31 s.',
            },
            {
              do: 'Decide which time to use',
              ask: 'Which stopping time goes into the safety distance?',
              replies: ['0.24 s, the test speed', '0.31 s, the worst case at full speed and load', 'The average of the two'],
              right: 1,
              why: 'Safety distances use the worst case: full speed, full load, the longest stop. With the smaller number, a hand could reach the arm before it stops.',
            },
            {
              do: 'Press the emergency stop',
              see: 'Everything halts and the brakes set. Restarting takes a deliberate reset. Each test is written in the cell’s safety log with the date and your name.',
            },
          ],
          record: 'Write each safeguard you tested, what happened, and the stopping times.',
          after: 'Safeguards are tested when a cell is commissioned and again on a schedule. A safeguard nobody tests is a safeguard you hope works.',
        },
      },
      { say: 'Collaborative robots, or cobots, may work near people without a fence. But that is a property of the whole application, not of the arm alone.' },
      { say: 'A cobot holding a knife or a hot part is not safe near people. Its force and speed limits must fit the actual task.' },
      { say: 'Those limits come from body-region data first published as ISO/TS 15066, now part of ISO 10218-2.' },
      { say: 'And the ethics are plain. Never bypass an interlock to save time. If a cell is not safe, you stop it and say so. Your name is on that safety log.' },
      { pause: 'Questions? Safety is the one part of this job where “I think it is fine” is never good enough. Ask anything.' },
      {
        note: {
          prompt: 'Write one row of a risk assessment for a robot cell: the task, the hazard, how bad, the safeguard, what is left.',
          example: 'Task: change the tray. Hazard: arm moves while a hand is in the cell. Severe. Safeguard: light curtain at the right distance and a reset from outside. Left: low.',
        },
      },
    ],
    recap: [
      'ISO 10218 covers robots and cells; in the U.S., ANSI/A3 R15.06 adopts it. ISO 12100 is how to assess risk.',
      'Design the hazard out first, then guards and devices, then signs, training and protective gear.',
      'Safety distance S = K × T + C, with the worst-case stopping time you measured.',
      'Never bypass an interlock. Lock out and tag out before reaching into a cell.',
    ],
    words: [
      { term: 'risk assessment', means: 'a written review of every hazard, how bad and how likely, and how it is reduced' },
      { term: 'interlock', means: 'a switch that stops the machine when a guard or gate is opened' },
      { term: 'light curtain', means: 'a row of light beams that stops a machine when something passes through' },
      { term: 'lockout/tagout', means: 'shutting off and locking a machine’s energy before work on it' },
      { term: 'cobot', means: 'a collaborative robot, built to work near people when the whole task allows it' },
      { term: 'stopping time', means: 'how long a machine takes to come to rest after a stop signal' },
    ],
    homework: {
      deed: 'Write a risk assessment for a machine you own',
      how: '1. Pick a machine at home you already use: a robot vacuum, a 3D printer, a blender or a paper shredder. Do not open it or change it. 2. Make a table: task (use, clean, clear a jam), hazard, how bad, how likely, the safeguard it already has, and what is left. 3. Read the safety section of its manual and add what you missed. 4. Read OSHA’s robotics page. Save the table.',
      link: 'https://www.osha.gov/robotics',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'rob301-11',
    title: 'On the job: fixing a shaky servo for a customer',
    minutes: 14,
    goals: [
      'Describe the nested control loops inside a real servo drive',
      'Find a vibration’s frequency from a data log and choose a fix',
      'Write a clear tuning report for a customer',
    ],
    steps: [
      {
        say: 'Today’s case: a customer builds camera gimbals. Their email says: “After each pan, the camera shakes for half a second. Can you fix it?”',
        board: {
          title: 'On the Job: A Shaky Servo',
          lines: [
            'Inside a servo drive: three nested loops',
            'Tune from the inside out',
            'Log the data and read the shake',
            'Fixes: gains, feedforward, a notch filter',
            'Report what you found and what you changed',
          ],
        },
      },
      { say: 'Real servo drives do not run a single PID. They nest three loops, and you already know each one.' },
      { say: 'Here is the situation as a customer sees it. The pictures are blurry after every pan, and their own customers are complaining.' },
      {
        say: 'The current loop sets motor torque and runs fastest. Around it, a velocity loop. Around that, the position loop you tuned in lesson eight.',
        board: {
          title: 'The cascade inside a servo drive',
          lines: [
            'Current (torque) loop: innermost, fastest',
            'Velocity loop: around it, often PI',
            'Position loop: outermost, often just P',
            'Each outer loop several times slower than the inner',
          ],
        },
      },
      { say: 'The rule of thumb: tune from the inside out, and keep each outer loop roughly five to ten times slower than the one inside it.' },
      {
        check: {
          ask: 'You are setting up a new axis from scratch. Which loop do you tune first?',
          replies: ['The position loop', 'The current loop, then velocity, then position', 'All three at once with one gain', 'The order does not matter'],
          right: 1,
          why: 'Each outer loop depends on the inner one doing its job. Tune the current loop (often set from the motor data), then velocity, then position. Tuning outside first is tuning on sand.',
        },
      },
      { say: 'Now back to the gimbal. Never guess at a fix. First you gather data: log the target and the actual angle at the loop rate during a pan.' },
      { say: 'Drive makers ship tuning software that records exactly this, and most can also measure a frequency response, called a Bode plot.' },
      {
        say: 'Before you touch a gain, write down what you will measure, so the fix can be proven. Here is the plan we follow.',
        board: {
          title: 'Plan before you tune',
          lines: [
            'Save the drive’s current settings',
            'Log target and actual during a real pan',
            'Measure the settling time and the ring',
            'Change one thing; log again; compare',
          ],
        },
      },
      {
        say: 'The log shows the shake clearly. After the pan stops, the angle rings: twelve full cycles in one tenth of a second.',
        board: {
          title: 'Reading the log',
          lines: [
            'Frequency = cycles ÷ time',
            'Many cycles, little time: a high frequency',
            'A sharp, steady frequency: a mechanical resonance',
            'Slow wandering: gains too low or friction',
          ],
        },
      },
      {
        solve: {
          title: 'How fast is the shake?',
          prompt: 'In the gimbal’s log, the angle rings through 12 full cycles in 0.1 seconds after the pan stops. What is the frequency of the shake, in hertz?',
          answer: 120,
          unit: 'Hz',
          hints: [
            'Frequency is cycles per second.',
            '12 ÷ 0.1.',
          ],
          solution: '12 cycles ÷ 0.1 s = 120 cycles per second = 120 Hz. A sharp ring like that is usually a mechanical resonance: something springy, such as the camera mount, bouncing.',
        },
      },
      {
        lab: {
          title: 'Finding and filtering a resonance',
          at: 1,
          intro: 'To the arm bench. I have put a springy bracket and a weight on the wrist to copy the customer’s camera mount. Let us find the shake and fix it.',
          steps: [
            {
              do: 'Run a quick move and log it',
              see: 'At the end of the move the plot rings at a steady 120 Hz for about half a second. You can hear a faint buzz from the bracket.',
            },
            {
              do: 'Run the drive’s frequency response test',
              see: 'The Bode plot shows a tall, narrow peak at 120 Hz. Everywhere else the curve is smooth.',
            },
            {
              do: 'Choose a fix',
              ask: 'What is the best first fix for a narrow peak at one frequency?',
              replies: ['A notch filter at 120 Hz on the torque command', 'Double every gain', 'Remove the encoder'],
              right: 0,
              why: 'A notch filter cuts the loop’s response in a narrow band around 120 Hz, so the controller stops exciting the bracket, without slowing everything else. Higher gains would feed the ring.',
            },
            {
              do: 'Add the notch and log the move again',
              see: 'The ring is gone. The move settles in 40 ms instead of half a second, and the buzz has stopped.',
            },
          ],
          record: 'Write the before and after settling times, and the frequency you filtered.',
          after: 'A notch is a good fix, but tell the customer about the bracket. A stiffer mount fixes the cause, not just the symptom.',
        },
      },
      { say: 'One more tool. Feedforward adds the motor command you already know a move needs, from its planned speed and acceleration, before any error appears.' },
      { say: 'Then the feedback loop only has to fix small surprises. Most motion controllers have velocity and acceleration feedforward settings for this.' },
      {
        check: {
          ask: 'A gimbal tracks fine at rest but lags 2° behind during every fast pan. Which addition helps most?',
          replies: ['A notch filter', 'Velocity and acceleration feedforward', 'Lower position gain', 'A slower loop rate'],
          right: 1,
          why: 'Lag that grows with speed means feedback waits for error before it pushes. Feedforward pushes from the planned motion, so the error never builds. A notch fixes a ring, not a lag.',
        },
      },
      { say: 'Write down every setting before you change it, and save the drive’s file. If your fix makes things worse, you must be able to go back.' },
      {
        note: {
          prompt: 'Write the three loops of a servo drive from the inside out, and one fix for a ring and one for a lag.',
          example: 'Current, then velocity, then position. A sharp ring at one frequency: a notch filter. Lag that grows with speed: feedforward.',
        },
      },
      { pause: 'Questions on the loops, the log or the notch? These are the real tools of a motion control engineer. Ask now.' },
      { say: 'Now the report. A customer wants to know what was wrong, what you changed, the result in numbers, and what they should do next.' },
      {
        code: {
          title: 'Tuning report for the customer',
          kind: 'write',
          prompt: 'Write a short report (5 to 9 sentences) to the gimbal customer: the problem, what the data showed, what you changed, the result in numbers, and one recommendation.',
          starter: 'We fixed it. It works now.',
          tests: [
            { name: '70 to 200 words', words: [70, 200] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Names the frequency in Hz', uses: '\\d+\\s?Hz' },
            { name: 'Names the fix', uses: 'notch|filter|feedforward', flags: 'i' },
            { name: 'Gives a before-and-after number', count: '\\d+\\s?(ms|s|seconds|milliseconds)\\b', min: 2, flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|should', flags: 'i' },
          ],
          hints: [
            'Start with the problem in one sentence, then what the log and the frequency test showed, with the number in Hz.',
            'Then the change, the settling time before and after (in ms or s), and a recommendation such as a stiffer camera mount.',
          ],
          solution: 'Hi Sam, here is what we found on the pan axis. After each pan the camera rang for about 0.5 s. Our logs and a frequency test showed a sharp resonance at 120 Hz, from the camera mount flexing. We added a notch filter at 120 Hz on the torque command and left the other gains as they were. The axis now settles in 40 ms, with no visible shake. We saved the old and new drive settings, so either can be restored. We recommend a stiffer mount in the next revision, which would remove the cause rather than filter it.',
          review: 'The problem, the evidence with a number, the change, the result before and after, and an honest recommendation.',
        },
      },
    ],
    recap: [
      'A servo drive nests current, velocity and position loops. Tune from the inside out.',
      'Log the data before you change anything. Frequency = cycles ÷ time.',
      'A narrow resonance takes a notch filter; lag during fast moves takes feedforward.',
      'Save the old settings, and report the problem, the evidence, the change and the result.',
    ],
    words: [
      { term: 'cascade control', means: 'control loops nested inside one another, each feeding the next' },
      { term: 'resonance', means: 'a frequency at which a structure vibrates strongly' },
      { term: 'notch filter', means: 'a filter that removes a narrow band of frequencies from a signal' },
      { term: 'feedforward', means: 'a command computed from the planned motion, added before any error appears' },
      { term: 'Bode plot', means: 'a graph of how a system responds at each frequency' },
    ],
    homework: {
      deed: 'Write a one-page tuning report on your PID simulation',
      how: '1. Open your PID simulation from lessons four and eight. 2. Pick the worst tune you tried as “the problem” and your best as “the fix”. 3. Write a one-page report for a customer: the problem, the data (overshoot, settling time), what you changed, the result in numbers, and one recommendation. 4. Paste in one before and one after plot. Save it as a document or PDF.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'rob301-12',
    title: 'On the job: robot software, simulation and review',
    minutes: 14,
    goals: [
      'Name the common open-source tools of robot software today',
      'Read a robot’s frame tree and compute a tool’s position from it',
      'Test a change in simulation first, then describe it for review',
    ],
    steps: [
      {
        say: 'The last case of the unit is a codebase. Your team lead writes: “We are adding a new gripper. Update the robot model and send it for review.”',
        board: {
          title: 'On the Job: Robot Software',
          lines: [
            'ROS 2: the common robot software framework',
            'URDF: the arm’s links and joints as a file',
            'tf2: the tree of frames, kept up to date',
            'MoveIt 2 and Gazebo: plan and simulate',
            'Simulation first, then the real arm, slowly',
          ],
        },
      },
      { say: 'Many research labs and a growing number of companies build on ROS 2, the Robot Operating System. It is free and open source.' },
      { say: 'Industrial arms still run their makers’ own controllers. ROS 2 often sits above them, planning moves and talking to cameras.' },
      { say: 'You will use these tools on most robot software teams. Even if your company uses something else, the ideas are the same.' },
      { say: 'It is not really an operating system. It is a set of libraries and tools that let programs called nodes share messages: sensor data, commands, poses.' },
      { say: 'Its long-term-support releases get five years of updates; Jazzy Jalisco, from 2024, is one. Check which release your team runs before installing.' },
      {
        say: 'The arm itself is described in a URDF file: every link, every joint, its type, its axis and where its frame sits relative to the last one.',
        board: {
          title: 'A URDF joint, in short',
          lines: [
            '<joint name="tool_joint" type="fixed">',
            '  <parent link="flange"/>  <child link="tool"/>',
            '  <origin xyz="0 0 0.15" rpy="0 0 0"/>',
            '</joint>',
            'That is a transform from unit 1, written as text',
          ],
        },
      },
      { say: 'Look closely: the origin line is just T from unit 1. A shift in meters, and a rotation as roll, pitch and yaw in radians.' },
      { say: 'Real projects often write URDF through xacro, a macro language, so a gripper or an arm can be reused without copying the whole file.' },
      { say: 'The tf2 library keeps the whole tree of frames up to date as joints move, so any program can ask: where is the tool in the base frame, right now?' },
      {
        say: 'Here is our arm’s frame tree, from the floor to the new tool. Each arrow is one transform, and tf2 multiplies them for you.',
        board: {
          title: 'The frame tree',
          lines: [
            'world → base_link → shoulder → ... → flange',
            'flange → tool (the new fixed joint)',
            'flange → camera (a second branch)',
            'Ask tf2 for any pair: it chains the arrows',
          ],
        },
      },
      {
        check: {
          ask: 'A URDF says a joint’s rotation is rpy="0 0 90". What is wrong?',
          replies: ['Nothing; 90 means 90 degrees', 'URDF angles are in radians, so 90 is about 14 full turns; write 1.5708', 'rpy must always be zero', 'The x and y must come last'],
          right: 1,
          why: 'URDF uses meters and radians. A quarter turn is π/2 ≈ 1.5708. Typing degrees is the same bug as Math.cos(90) in lesson five, now hidden in a file.',
        },
      },
      {
        solve: {
          title: 'Where is the new tool tip?',
          prompt: 'The flange frame is at (0.40, 0, 0.50) m in the base frame, turned 180° about x, so its z-axis points straight down. The tool tip is 0.15 m along the flange’s z-axis. What is the tool tip’s z in the base frame, in meters?',
          answer: 0.35,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'The flange’s z-axis points down in the base frame, so 0.15 m along it is 0.15 m down.',
            '0.50 − 0.15.',
          ],
          solution: 'A 180° turn about x sends the flange’s z-axis to −z in the base frame. So the tip is 0.15 m below the flange: z = 0.50 − 0.15 = 0.35 m. Adding instead would put the tip above the flange.',
          after: 'Point-down tools are the usual case, and adding the offset the wrong way is the usual bug.',
        },
      },
      {
        say: 'Now test the change. MoveIt 2 plans collision-free motions with the new model. Gazebo simulates the arm, its sensors and its physics.',
        board: {
          title: 'From change to real arm',
          lines: [
            '1. Change the model; view it in RViz',
            '2. Plan and run the task in simulation',
            '3. Run the automated tests (CI)',
            '4. Open a pull request for review',
            '5. On the real arm: reduced speed first',
          ],
        },
      },
      {
        lab: {
          title: 'Simulation first, then the real arm',
          at: 1,
          intro: 'Come to the arm bench. Mina has the new gripper model loaded. We run the pick in simulation, then on the real arm at reduced speed.',
          steps: [
            {
              do: 'Run the pick in simulation',
              see: 'In the simulator the planner reports a collision: the new, longer gripper hits the tray wall on the way down. The old model never did.',
            },
            {
              do: 'Raise the approach point and replan',
              see: 'With the approach 40 mm higher, the planned path clears the wall in simulation. The tests pass.',
            },
            {
              do: 'Choose how to run it on the real arm',
              ask: 'The simulation is clean. How do you run it on the real arm first?',
              replies: ['Full speed, since the simulation passed', 'Reduced speed, holding the enable switch, one step at a time', 'With the guards open, to watch closely'],
              right: 1,
              why: 'A model is never perfect. In manual reduced speed (at most 250 mm/s at the tool, per ISO 10218) with the enable switch, you can stop it before a model error becomes a crash.',
            },
            {
              do: 'Step through the pick on the real arm',
              see: 'The real gripper clears the tray wall by about the margin the simulation showed. The pick works.',
            },
          ],
          record: 'Write what the simulation caught, how you fixed it, and how the real run compared.',
          after: 'A collision in simulation costs nothing. The same collision on the bench costs a gripper, or worse.',
        },
      },
      { say: 'Last, the pull request. A reviewer needs to know what changed, why, how you tested it, and what could still go wrong.' },
      { say: 'Keep it short and specific. Reviewers are busy, and a clear description gets a careful review instead of a quick click.' },
      {
        check: {
          ask: 'The tests passed in simulation. A reviewer asks how you know the gripper’s mass is right. What is the honest answer?',
          replies: ['“The simulation passed, so it is right.”', '“It is from the datasheet; I have not weighed it. That is an open question.”', '“Mass does not matter for an arm.”', '“I will change it if it breaks.”'],
          right: 1,
          why: 'A simulation is only as good as its model. Say where each number came from and what is not yet checked. A wrong payload mass makes the arm’s dynamics and safety limits wrong.',
        },
      },
      { pause: 'Questions? Robot software is a big world. Ask about ROS 2, the model files or the testing steps.' },
      {
        code: {
          title: 'The pull request description',
          kind: 'write',
          prompt: 'Write a pull request description (4 to 8 sentences) for adding the new gripper: what changed, why, how you tested it, and a risk or open question for the reviewer.',
          starter: 'Updated stuff.',
          tests: [
            { name: '50 to 160 words', words: [50, 160] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Names the model or file changed', uses: 'URDF|model|xacro', flags: 'i' },
            { name: 'Says how it was tested', uses: 'simulat|test', flags: 'i' },
            { name: 'Gives a number with a unit', uses: '\\d+(\\.\\d+)?\\s?(mm|m|cm)\\b' },
            { name: 'Names a risk or open question', uses: 'risk|question|not yet|still', flags: 'i' },
          ],
          hints: [
            'Start with the change in one sentence: the new gripper link and joint in the URDF, with its offset.',
            'Then why, how you tested it (simulation, tests, reduced speed on the arm), and one thing the reviewer should check.',
          ],
          solution: 'This adds the new parallel gripper to the arm’s URDF as a fixed joint 0.15 m along the flange’s z-axis. We need it because the old gripper is being retired next month. In simulation the longer gripper hit the tray wall, so I raised the approach point by 40 mm in the pick config. The planner and the CI tests now pass, and I stepped through one pick on the real arm at reduced speed. One open question: the gripper’s mass is from the datasheet, not weighed, so the payload setting may still need a check.',
          review: 'What changed with the number, why, how it was tested from simulation to the real arm, and an honest open question.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps a change to a robot’s model should go through before it runs at full speed.',
          example: 'Change the model and look at it. Plan and run it in simulation. Pass the tests. Get a review. Run it on the real arm at reduced speed first.',
        },
      },
    ],
    recap: [
      'ROS 2 links robot programs; URDF describes the arm; tf2 keeps the frame tree; MoveIt 2 plans; Gazebo simulates.',
      'A URDF joint origin is a transform: meters and radians.',
      'Simulation first, then tests and review, then the real arm at reduced speed.',
      'A good pull request says what changed, why, how it was tested, and what is still open.',
    ],
    words: [
      { term: 'ROS 2', means: 'the Robot Operating System, a free set of libraries and tools for robot software' },
      { term: 'URDF', means: 'Unified Robot Description Format: a file describing a robot’s links and joints' },
      { term: 'tf2', means: 'the ROS 2 library that tracks every frame and the transforms between them' },
      { term: 'MoveIt 2', means: 'a ROS 2 tool for planning arm motions around obstacles' },
      { term: 'pull request', means: 'a proposed change to code, sent for others to review before it is merged' },
    ],
    homework: {
      deed: 'Write a URDF for a two-link arm and draw its frame tree',
      how: '1. Read the ROS 2 URDF tutorial (link below). You do not need to install ROS. 2. In a text file, write a URDF for a two-link planar arm: a base, two links, two revolute joints with axes along z, link lengths in meters, and limits in radians. 3. On paper, draw the tree of frames and label each transform. Save the file and a photo of the drawing.',
      link: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/URDF/URDF-Main.html',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'rob301-13',
    title: 'Project: plan your own two-link arm model',
    minutes: 13,
    goals: [
      'Choose a project that uses frames, kinematics and checking in practice',
      'Write requirements and test points with a clear pass mark',
      'Plan the build, the spreadsheet and the checks on one page',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. For four lessons you will build a real two-link arm model and the math that drives it, and you keep both.',
        board: {
          title: 'Your project: an arm you can check',
          lines: [
            '13 Plan it: requirements, test points, pass mark',
            '14 Do it: build the arm and the spreadsheet',
            '15 Check and improve it: measure the error, fix it',
            '16 Finish and show it: the write-up and what next',
          ],
        },
      },
      { say: 'The arm is cardboard or craft sticks, with a pushpin or brass paper fastener at each joint, on a sheet of paper taped flat. It costs almost nothing.' },
      { say: 'The math is a free spreadsheet: forward kinematics, inverse kinematics, and a check of one against the other. Everything from units 1 and 2.' },
      { say: 'Then you test the two against each other, the way the arm bench did: compute a pose, set the arm to it, measure where the tip really is.' },
      {
        say: 'Every engineering project starts with requirements: what it must do, stated so anyone could test it. Here are good ones for this arm.',
        board: {
          title: 'Requirements',
          lines: [
            'Link lengths: L1 = 20 cm, L2 = 15 cm (pivot to pivot)',
            'Sheet computes FK and IK, and checks IK with FK',
            'Sheet says “out of reach” instead of an error',
            'Arm reaches 5 test points within 1 cm',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best requirement for this project?',
          replies: ['“The arm should work well.”', '“The tip lands within 1 cm of each of 5 test points.”', '“The arm should look like a real robot.”', '“The spreadsheet should be big.”'],
          right: 1,
          why: 'It can be tested and passed or failed: a number, a count, a tolerance. The others are wishes. A requirement nobody can test cannot be met.',
        },
      },
      {
        say: 'Before choosing test points, work out the workspace. With 20 and 15 cm links, the tip reaches from 5 cm to 35 cm from the shoulder.',
        board: {
          title: 'The workspace',
          lines: [
            'Outer reach: L1 + L2 = 35 cm',
            'Inner reach: |L1 − L2| = 5 cm',
            'A ring, if the joints turn all the way round',
            'Your real joint limits make it smaller',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the workspace?',
          prompt: 'The tip can reach anywhere from 5 cm to 35 cm from the shoulder, in a full ring. What is the area of that ring, in square centimeters, to the nearest whole number?',
          answer: 3770,
          tolerance: 2,
          unit: 'cm²',
          hints: [
            'A ring’s area is π × (outer² − inner²).',
            'π × (35² − 5²) = π × (1,225 − 25) = π × 1,200.',
          ],
          solution: 'Area = π × (35² − 5²) = π × 1,200 ≈ 3,770 cm². Your paper sheet must hold at least the half of the ring you will use.',
        },
      },
      {
        say: 'Now choose five test points. Spread them out: one near full reach, one near the inside, one straight ahead, and two in between.',
        board: {
          title: 'Five test points (cm, from the shoulder)',
          lines: [
            '(25, 10)  middle',
            '(30, 15)  near full reach',
            '(0, 25)   straight up the sheet',
            '(8, 4)    near the inner limit',
            '(15, 20)  in between',
          ],
        },
      },
      {
        check: {
          ask: 'Why include a point near full reach and one near the inner limit?',
          replies: ['They look nice on paper', 'Those are where errors and bad elbow angles show up most', 'They are easier to measure', 'The arm only works there'],
          right: 1,
          why: 'Near full reach the elbow is almost straight, close to a singularity, and near the inner limit it is folded. Test the edges, not just the easy middle.',
        },
      },
      { say: 'Check each point is in reach: its distance from the shoulder must be between 5 and 35 cm. (30, 15) is about 33.5 cm. Close to the edge, as planned.' },
      { say: 'Plan how you will measure, too. Draw the x and y axes on the sheet with a ruler, and mark the shoulder pivot as the origin.' },
      { say: 'Use a protractor centered on each pivot for angles, and a ruler for the tip. Mark the tip with a pencil point taped to the end of link two.' },
      { say: 'Keep it safe and simple: scissors and a pushpin are the only sharp things. No hot glue gun near the sheet you measure on.' },
      { pause: 'Questions about the plan? A good plan makes the next three lessons smooth. Ask about anything you are unsure of.' },
      { say: 'Now write the plan as one paragraph. You will follow it next lesson and judge yourself by it in lesson fifteen.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a project plan of 5 to 9 sentences: what you will build, the link lengths, what the spreadsheet will compute, the test points, the pass mark, and how you will measure.',
          starter: 'I will make a robot arm out of cardboard.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Gives link lengths in cm', count: '\\d+\\s?cm', min: 2 },
            { name: 'Names forward and inverse kinematics', uses: '(forward|FK)[\\s\\S]*(inverse|IK)|(inverse|IK)[\\s\\S]*(forward|FK)', flags: 'i' },
            { name: 'Says how many test points', uses: '\\b(five|5|six|6|four|4) (test )?points', flags: 'i' },
            { name: 'States a pass mark', uses: 'within', flags: 'i' },
          ],
          hints: [
            'Start with what you will build and its link lengths in cm, then what the spreadsheet does.',
            'Then the five test points, the pass mark (“within 1 cm”), and how you will measure with a ruler and protractor.',
          ],
          solution: 'I will build a two-link planar arm from cardboard, with pushpins at the joints, on a taped-down sheet of paper. The links will be 20 cm and 15 cm from pivot to pivot. A spreadsheet will compute forward kinematics, inverse kinematics for both elbows, and check each IK answer with FK. I will test five points spread over the workspace, including one near full reach and one near the inner limit. For each point I will set the joint angles with a protractor and measure where the tip lands with a ruler. The arm passes if the tip lands within 1 cm of every test point.',
          review: 'A stranger could build and test this: the build, the sizes, the math, the test points, how to measure, and a pass mark.',
        },
      },
      {
        note: {
          prompt: 'Write your five test points and your pass mark in your notebook, so you can check them off next time.',
          example: '(25, 10), (30, 15), (0, 25), (8, 4), (15, 20) cm. Pass: tip within 1 cm of each.',
        },
      },
    ],
    recap: [
      'One project for four lessons: a cardboard two-link arm and a spreadsheet that drives it.',
      'Requirements must be testable: numbers, counts and a pass mark such as “within 1 cm”.',
      'Know the workspace first, and test the edges as well as the middle.',
      'Plan how you will measure before you build.',
    ],
    words: [
      { term: 'requirement', means: 'a statement of what a design must do, written so it can be tested' },
      { term: 'test point', means: 'a chosen target used to check a design' },
      { term: 'pass mark', means: 'the tolerance a test must meet to count as passed' },
      { term: 'workspace', means: 'every point the arm’s tip can reach' },
    ],
    homework: {
      deed: 'Write your arm project’s one-page plan',
      how: '1. Choose your link lengths (20 and 15 cm work well) and your materials: cardboard or craft sticks, pushpins or brass fasteners, paper, ruler, protractor. 2. Write the requirements and the pass mark. 3. Check that each of your five test points is between |L1 − L2| and L1 + L2 from the shoulder. 4. Write how you will measure. Save the page as a document or a photo.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'rob301-14',
    title: 'Project: build the arm and its spreadsheet',
    minutes: 14,
    goals: [
      'Build the arm so its pivots are where the math says',
      'Build a spreadsheet that does FK and IK and checks itself',
      'Run the five test points and record what the arm really does',
    ],
    steps: [
      {
        say: 'Today you build. Bring your plan. You will make the arm, the spreadsheet, and a first set of measurements.',
        board: {
          title: 'Project: Build It',
          lines: [
            'The arm: pivot to pivot is what counts',
            'The sheet: inputs, FK, IK, check',
            'Spreadsheet traps: radians, ATAN2 order',
            'Run the five points; fill in the log',
          ],
        },
      },
      { say: 'The arm first. A link’s length is from pivot to pivot, not edge to edge. Mark the pivot holes with a ruler before you cut anything.' },
      { say: 'Cut the links a little longer than 20 and 15 cm so there is card around each hole. A hole too near an edge tears.' },
      { say: 'Push the shoulder pin through the origin on your sheet, into cardboard underneath. Tape a pencil point or a pin to the end of link two as the tip.' },
      {
        say: 'Here is the build in four steps. Take your time on the marks; every millimeter here shows up in your results.',
        board: {
          title: 'Building the arm',
          lines: [
            'Mark pivot holes 20.0 cm and 15.0 cm apart',
            'Punch small, tight holes; pin link 2 to link 1',
            'Pin link 1 to the origin, through to cardboard',
            'Tape a pencil point at the end of link 2',
          ],
        },
      },
      { say: 'Now the spreadsheet. Put the inputs at the top, in their own cells: L1, L2, the target x and y. Everything else is computed from them.' },
      { say: 'Give each block a label in the column beside it. When something goes wrong next week, you will want to read your own sheet quickly.' },
      {
        say: 'Then build it in blocks, each one checking the last. These are the formulas, in Google Sheets or Excel form.',
        board: {
          title: 'The spreadsheet, block by block',
          lines: [
            'D = (x² + y² − L1² − L2²) / (2·L1·L2)',
            'θ2 = ACOS(D)      (IF D outside −1..1: “out of reach”)',
            'θ1 = ATAN2(x, y) − ATAN2(L1 + L2·COS θ2, L2·SIN θ2)',
            'Check: FK(θ1, θ2) should give back (x, y)',
            'Show angles with DEGREES()',
          ],
        },
      },
      { say: 'Look hard at ATAN2 on that board. In Excel and Google Sheets, ATAN2 takes x first, then y. In most programming languages, it is y first.' },
      {
        check: {
          ask: 'In Google Sheets you type =ATAN2(y, x), as you would in code, for the point (0, 25). What happens?',
          replies: ['You get 90°, correct', 'You get 0°: x and y are swapped, so the angle is wrong', 'The sheet shows an error', 'Nothing; the order does not matter'],
          right: 1,
          why: 'Sheets reads it as ATAN2(x = 25, y = 0) and returns 0°, though the point is straight up at 90°. The FK check will catch it: the tip lands at (25, 0), not (0, 25).',
        },
      },
      { say: 'That is why the FK check block is there. Feed your answers back in. If you do not get your target back, the sheet tells you before the arm does.' },
      {
        check: {
          ask: 'Your sheet shows θ2 = 4,607 for an elbow angle. What is the most likely mistake?',
          replies: ['The target is out of reach', 'The angle was converted to degrees twice, for example DEGREES() used twice', 'The links are too long', 'Nothing; angles can be that large'],
          right: 1,
          why: 'An elbow angle must be under 180°. A number like 4,607 (80.4 × 57.3) means a unit conversion was applied twice. Convert only once: compute in radians, show with DEGREES().',
        },
      },
      {
        solve: {
          title: 'The elbow for your first test point',
          prompt: 'With L1 = 20 cm and L2 = 15 cm, the first test point is (25, 10) cm. What is the elbow angle θ2, positive solution, in degrees to one decimal?',
          answer: 80.4,
          tolerance: 0.2,
          unit: 'degrees',
          hints: [
            'D = (25² + 10² − 20² − 15²) / (2 × 20 × 15).',
            'D = (625 + 100 − 400 − 225) / 600 = 100 / 600 ≈ 0.1667. Take the arccos.',
          ],
          solution: 'D = 100 / 600 ≈ 0.1667, so θ2 = arccos(0.1667) ≈ 80.4°. Then θ1 = atan2(10, 25) − atan2(15·sin 80.4°, 20 + 15·cos 80.4°) ≈ 21.8° − 33.3° = −11.5°.',
        },
      },
      {
        solve: {
          title: 'And the shoulder',
          prompt: 'Same point, (25, 10) cm, with θ2 ≈ 80.4°. Using θ1 = atan2(y, x) − atan2(L2·sin θ2, L1 + L2·cos θ2), what is θ1 in degrees, to one decimal?',
          answer: -11.5,
          tolerance: 0.2,
          unit: 'degrees',
          hints: [
            'atan2(10, 25) ≈ 21.8°. L2·sin θ2 ≈ 14.79 and L1 + L2·cos θ2 = 20 + 2.5 = 22.5.',
            'atan2(14.79, 22.5) ≈ 33.3°. Subtract.',
          ],
          solution: 'atan2(10, 25) ≈ 21.80°. atan2(14.79, 22.5) ≈ 33.32°. θ1 ≈ 21.80 − 33.32 = −11.5°. A negative shoulder: the upper arm points slightly below the x-axis, and the elbow lifts the tip back up.',
          after: 'Check it with FK: you get back (25.0, 10.0). Your sheet should show the same.',
        },
      },
      {
        lab: {
          title: 'Run a test point on a cardboard arm',
          at: 0,
          intro: 'Come to the demonstration table. I built the same arm last night: 20 and 15 cm, pushpins, a pencil tip. Let us run your first test point.',
          steps: [
            {
              do: 'Set the shoulder to −11.5° with the protractor',
              see: 'You center the protractor on the shoulder pin and swing link one just below the x-axis line. Reading to half a degree is the best a protractor allows.',
            },
            {
              do: 'Set the elbow to 80.4° from link one',
              see: 'The protractor goes on the elbow pin, its zero along link one. The forearm swings up and to the right.',
            },
            {
              do: 'Mark and measure the tip',
              ask: 'The tip marks at (24.6, 10.5) cm. Is that within the 1 cm pass mark of (25, 10)?',
              replies: ['Yes: about 0.64 cm away', 'No: x is off by 0.4', 'Cannot tell without a laser'],
              right: 0,
              why: 'The miss is √(0.4² + 0.5²) = √0.41 ≈ 0.64 cm. It is the straight-line distance that counts, not each axis alone. Under 1 cm: a pass.',
            },
          ],
          record: 'Write the target, the angles you set, where the tip landed, and the miss in cm.',
          after: 'One point passes. Four to go. Write every number down, even the ones that fail: those are what lesson fifteen is for.',
        },
      },
      {
        say: 'Keep a test log as you go: one row per point. Do not fix anything yet. Today you record what is true; next time you improve it.',
        board: {
          title: 'The test log',
          lines: [
            'Target (x, y) | θ1, θ2 set | Tip measured',
            'Miss = √(Δx² + Δy²)',
            'Pass if miss ≤ 1 cm',
            'Notes: what you saw (loose pin, hard to read)',
          ],
        },
      },
      { pause: 'Questions? Building takes longer than you expect, so ask now about anything in the sheet or the arm.' },
      { say: 'Two tips from people who have done this. Pin the paper and the cardboard down hard; a sheet that slides makes every number wrong.' },
      { say: 'And set each angle from the same side of the protractor line each time. Small, steady habits make measurements you can trust.' },
      {
        explain: {
          ask: 'Explain how your spreadsheet catches its own mistakes, and one mistake it would catch.',
          look: ['FK', 'IK', 'check', 'target', 'ATAN2'],
          model: 'It solves IK for the target, then feeds those angles into FK and compares the result with the target. If ATAN2 had x and y swapped, FK would land somewhere else and the miss would show.',
        },
      },
    ],
    recap: [
      'Link length is pivot to pivot. Build the arm to the numbers in the sheet.',
      'In Excel and Google Sheets, ATAN2 takes x first. Use RADIANS and DEGREES.',
      'Every IK answer goes back through FK; the sheet shows the miss.',
      'Record every test honestly, passes and fails, before you fix anything.',
    ],
    words: [
      { term: 'test log', means: 'a record of each test: what was set, what happened, pass or fail' },
      { term: 'miss distance', means: 'the straight-line distance between where the tip should be and where it is' },
      { term: 'pivot', means: 'the pin a joint turns on; link lengths are measured between pivots' },
    ],
    homework: {
      deed: 'Build your arm and spreadsheet, and log five test points',
      how: '1. Build the arm from cardboard or craft sticks, with pushpins or brass fasteners, measuring pivot to pivot. 2. Build the spreadsheet: inputs, IK, the FK check, “out of reach”. 3. For each of your five test points, set the angles with a protractor, mark the tip, and log the target, the angles, the tip and the miss. 4. Save the sheet and a photo of the arm on its sheet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'rob301-15',
    title: 'Project: check the errors and improve the arm',
    minutes: 14,
    goals: [
      'Measure your arm’s accuracy and repeatability',
      'Find where the error comes from, one cause at a time',
      'Improve the arm or the model, and prove it with new numbers',
    ],
    steps: [
      {
        say: 'Today you check and improve. Bring your test log. Real engineers do this to every robot: measure the error, find the cause, fix it, measure again.',
        board: {
          title: 'Project: Check and Improve',
          lines: [
            'Accuracy: how close to the target',
            'Repeatability: how close to itself, time after time',
            'Find the cause: lengths, angles, slop',
            'Fix one thing; run the tests again',
          ],
        },
      },
      {
        say: 'First, two words that are often mixed up. Accuracy is how close the tip lands to where the math says. Repeatability is how close it lands to itself.',
        board: {
          title: 'Accuracy and repeatability',
          lines: [
            'Accurate + repeatable: tight, on target',
            'Repeatable, not accurate: tight, but off to one side',
            'Neither: scattered everywhere',
            'Industrial arms: repeatability often ±0.02–0.1 mm',
            'Their accuracy is often worse until calibrated',
          ],
        },
      },
      {
        check: {
          ask: 'You set the same angles five times. The tip lands in a tight cluster, but the cluster is 1.5 cm left of the target. What does that tell you?',
          replies: ['The arm is not repeatable', 'The arm is repeatable but not accurate: a steady error, likely in the model', 'The arm is perfect', 'The protractor is broken'],
          right: 1,
          why: 'A tight cluster means it repeats well. Being off by the same amount every time is a systematic error: a wrong link length or a zero line drawn wrong. Those can be found and fixed.',
        },
      },
      { say: 'That matters, because steady errors can be fixed in the model. Random errors, from a loose pin or a hard-to-read protractor, need a better build.' },
      { say: 'So before you blame the math, repeat one test point five times without changing anything. The spread of those five marks is your repeatability.' },
      {
        say: 'To measure repeatability honestly, follow the same routine every time, and change nothing between tries.',
        board: {
          title: 'A repeatability test',
          lines: [
            'Same target, same angles, five tries',
            'Swing the arm away and back between tries',
            'Mark each tip; measure the spread',
            'Spread small? Your build is fine. Look at the model',
          ],
        },
      },
      {
        solve: {
          title: 'The miss for one point',
          prompt: 'The target is (25, 10) cm. The tip lands at (24.2, 10.6) cm. What is the miss distance, in cm?',
          answer: 1,
          tolerance: 0.01,
          unit: 'cm',
          accept: ['1.0'],
          hints: [
            'Δx = 24.2 − 25 = −0.8, Δy = 10.6 − 10 = 0.6.',
            '√(0.8² + 0.6²) = √(0.64 + 0.36).',
          ],
          solution: 'Δx = −0.8, Δy = 0.6. Miss = √(0.64 + 0.36) = √1 = 1.0 cm. Exactly on the pass mark: a pass, but with nothing to spare.',
        },
      },
      {
        say: 'Now hunt the cause, one suspect at a time. Here are the usual ones for a cardboard arm, and how to test each.',
        board: {
          title: 'Where error comes from',
          lines: [
            'Link lengths: measure pivot to pivot again',
            'Zero line: is the x-axis drawn true?',
            'Pivot slop: wiggle each joint; how far does the tip move?',
            'Reading the protractor: half a degree at 35 cm ≈ 3 mm',
            'Sheet slipping: is it still taped down?',
          ],
        },
      },
      {
        solve: {
          title: 'How much does a small angle error move the tip?',
          prompt: 'At full reach the tip is 35 cm from the shoulder. If the shoulder angle is off by 1°, about how far does the tip move? Use arc length = radius × angle in radians, and give cm to one decimal.',
          answer: 0.6,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            '1° in radians is π / 180 ≈ 0.01745.',
            '35 × 0.01745.',
          ],
          solution: '1° = π/180 ≈ 0.01745 rad. Arc = 35 × 0.01745 ≈ 0.61 cm. So a 1° shoulder error alone uses up more than half of a 1 cm pass mark at full reach.',
          after: 'That is why far points are hard. Angle errors grow with distance from the joint.',
        },
      },
      {
        lab: {
          title: 'Calibrating the cardboard arm',
          at: 0,
          intro: 'Back to the demonstration table and my cardboard arm. Its log showed every point landing short. Let us find out why.',
          steps: [
            {
              do: 'Measure link two pivot to pivot',
              see: 'The ruler reads 14.6 cm, not 15.0. The hole was punched a little off its mark, so the forearm is 4 mm short.',
            },
            {
              do: 'Decide on the fix',
              ask: 'Which is the better fix for a link that is 4 mm short?',
              replies: ['Put the measured 14.6 cm into the spreadsheet', 'Push the tip harder when measuring', 'Raise the pass mark to 2 cm'],
              right: 0,
              why: 'This is calibration: make the model match the real arm. Real robots are calibrated the same way, with measured link lengths and joint offsets. Changing the pass mark is cheating the test.',
            },
            {
              do: 'Run the five points again',
              see: 'With 14.6 cm in the sheet, the worst miss drops from 1.4 cm to 0.6 cm. Every point now passes.',
            },
          ],
          record: 'Write the worst miss before and after calibration, and what you changed.',
          after: 'Measure, fix one thing, measure again. If the numbers did not improve, you found the wrong cause.',
        },
      },
      { say: 'Change only one thing at a time. If you change the pins and the lengths together and it gets better, you will not know which one helped.' },
      { say: 'Factories do this with a laser tracker and software that fits the robot’s link lengths and joint offsets. You did the same with a ruler.' },
      { say: 'For slop, a tighter pivot helps: a brass fastener with a small washer, or a hole punched just big enough for the pin.' },
      { say: 'Use your judgment on what is worth fixing. If every point already passes, a short paragraph on the remaining error is better than an hour of fiddling.' },
      { say: 'If you have time, add a stretch goal to the sheet: shade any test point red when its miss is over the pass mark. Then a failure jumps out.' },
      {
        check: {
          ask: 'After your fix, four points improve but one gets worse. What is the right thing to do?',
          replies: ['Delete that point from the log', 'Keep it in, report it, and look for a cause in that region', 'Run it until it passes once', 'Average it with the others'],
          right: 1,
          why: 'Honest testing keeps every result. A point that got worse is a clue: perhaps a joint limit, the elbow nearly straight, or slop that shows only in that pose.',
        },
      },
      { say: 'Then write the before-and-after table. That table is the heart of your project. It shows you can find a problem and prove you fixed it.' },
      { pause: 'Questions on accuracy, calibration or your own numbers? Bring your log up if something does not make sense.' },
      {
        note: {
          prompt: 'Write the cause you found for your arm’s biggest error, what you changed, and the worst miss before and after.',
          example: 'Link two was 14.6 cm, not 15. I put 14.6 in the sheet. Worst miss went from 1.4 cm to 0.6 cm. All five points pass.',
        },
      },
    ],
    recap: [
      'Accuracy is closeness to the target; repeatability is closeness to itself.',
      'Steady errors come from the model and can be calibrated out; random errors need a better build.',
      'Angle errors grow with reach: arc = radius × angle in radians.',
      'Change one thing at a time, rerun every test, and keep every result.',
    ],
    words: [
      { term: 'accuracy', means: 'how close the tip lands to the commanded target' },
      { term: 'repeatability', means: 'how close the tip lands to itself when the same command is repeated' },
      { term: 'calibration', means: 'measuring the real machine and updating the model to match it' },
      { term: 'systematic error', means: 'an error that is the same every time, from a cause that can be found' },
      { term: 'slop', means: 'free play in a joint that lets it move without being commanded' },
    ],
    homework: {
      deed: 'Calibrate your arm and log a before-and-after table',
      how: '1. Repeat one test point five times to see your repeatability. 2. Measure each link pivot to pivot and check your x-axis line. 3. Fix one cause: put measured lengths in the sheet, or tighten a pivot. 4. Run all five test points again. 5. Make a table: each point, miss before, miss after, pass or fail. Save it with a photo.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'rob301-16',
    title: 'Project: finish, show it, and what comes next',
    minutes: 13,
    goals: [
      'Finish a short write-up of your arm project with its numbers',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in robotics',
    ],
    steps: [
      {
        say: 'Last lesson. You have an arm, a spreadsheet and a table of results. Today you turn them into something you can show anyone.',
        board: {
          title: 'Project: Finish and Show It',
          lines: [
            'A one-page write-up with a photo and a table',
            'One summary number: the mean miss',
            'A résumé line and a two-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The write-up has five short parts. Keep it to one page: a reader should get it in two minutes.',
        board: {
          title: 'The one-page write-up',
          lines: [
            'Goal: what you built and the pass mark',
            'Method: the arm, the sheet, how you measured',
            'Results: the before-and-after table',
            'What you improved, and why it worked',
            'Limits and next steps',
          ],
        },
      },
      { say: 'Lead with a number. One summary number tells a reader how well it worked before they read a word more. The mean miss is a good one.' },
      { say: 'Then report the spread too: the worst miss. A reader needs both to know how far to trust the arm.' },
      {
        solve: {
          title: 'Your summary number',
          prompt: 'After calibration, the misses at the five test points are 0.6, 0.9, 1.2, 0.4 and 0.9 cm. What is the mean miss, in cm?',
          answer: 0.8,
          tolerance: 0.01,
          unit: 'cm',
          hints: [
            'Add the five misses.',
            '0.6 + 0.9 + 1.2 + 0.4 + 0.9 = 4.0. Divide by 5.',
          ],
          solution: 'Sum = 4.0 cm. Mean = 4.0 / 5 = 0.8 cm. Report the worst miss too: 1.2 cm, which fails the 1 cm mark. A mean can hide one bad point.',
        },
      },
      {
        check: {
          ask: 'Your mean miss is 0.8 cm, but one point missed by 1.2 cm, over your 1 cm mark. How should your write-up say it?',
          replies: ['“All points passed.”', '“Mean miss 0.8 cm; 4 of 5 within 1 cm. The one near full reach missed by 1.2 cm.”', 'Leave the fifth point out', '“The arm is accurate.”'],
          right: 1,
          why: 'Give the summary and the exception, and where it happened. Honest numbers are what make a project believable, and the miss at full reach matches what you learned about angle error.',
        },
      },
      {
        lab: {
          title: 'Show your arm at the bench',
          at: 1,
          intro: 'Bring your arm to the arm bench and set it beside the real one. Show me one test point on yours, while Mina runs the same point on the robot.',
          steps: [
            {
              do: 'Run test point (25, 10) on both',
              see: 'Your cardboard tip lands 0.6 cm off. The robot, sent to (0.25, 0.10) m in its own frame, lands within about half a millimeter. Same math, different hardware.',
            },
            {
              do: 'Compare the two',
              ask: 'The math is the same. What makes the real robot so much better?',
              replies: ['Stiff links, tight bearings, fine encoders and careful calibration', 'A different kind of trigonometry', 'It does not use kinematics'],
              right: 0,
              why: 'Its kinematics are your kinematics. The difference is the build: stiff metal links, bearings with almost no slop, encoders that read tiny fractions of a degree, and calibration.',
            },
            {
              do: 'Take a photo of both side by side',
              see: 'One photo, your arm in front, the real arm behind, both at the same point. That picture goes at the top of your write-up.',
            },
          ],
          after: 'Your model and a factory arm run on the same ideas. You can explain every line of both now.',
        },
      },
      { say: 'Now name it well. On a résumé, a project line says what you built, with what, and the result in a number.' },
      {
        say: 'Here is one way to write it. Use your own numbers.',
        board: {
          title: 'On a résumé',
          lines: [
            'Built a two-link robot arm model and a',
            'spreadsheet for forward and inverse kinematics;',
            'calibrated link lengths to bring the mean miss',
            'down to 0.8 cm over 5 test points',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Interviewers often call this the STAR method.' },
      { say: 'Practice it out loud once. Two minutes is about 250 words, which is shorter than most people think.' },
      { say: 'The best part of your story is the bug you found, like the swapped ATAN2 or the short link. Finding and proving a fix is what the job is.' },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong in this project?” What is the strongest kind of answer?',
          replies: ['“Nothing went wrong.”', 'A real bug, how you found it with data, the fix, and the numbers after', '“The cardboard was cheap.”', 'Change the subject to a different project'],
          right: 1,
          why: 'Interviewers ask this to see how you work through problems. A real bug, found with measurements and proven fixed, is exactly what engineers do every week.',
        },
      },
      {
        say: 'And what next? Here is a path many roboticists follow. Every step is free or cheap to start.',
        board: {
          title: 'What to learn next',
          lines: [
            'ROB 302: mechanisms, motors and dynamics',
            'Modern Robotics (Lynch and Park): free book and videos',
            'ROS 2 tutorials: simulate a real arm',
            'A small servo arm kit: your sheet, on real motors',
          ],
        },
      },
      { say: 'If you buy a servo kit later, power it from its own supply as the kit says, and keep fingers clear of the arm when it is on.' },
      { say: 'Keep your write-up, your sheet and your photo together in one folder or a free portfolio page. Finished work you can show beats a list of courses.' },
      { pause: 'Questions about the write-up, the résumé line, or what to study next? This is the last chance in this class. Ask anything.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary at the top of your write-up (4 to 8 sentences): what you built, how you tested it, the results with numbers, what you improved, and one limit.',
          starter: 'I made an arm and it was pretty good.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Names kinematics', uses: 'kinematic', flags: 'i' },
            { name: 'Gives results in cm', count: '\\d+(\\.\\d+)?\\s?cm', min: 2 },
            { name: 'Says what was improved', uses: 'calibrat|improv|fix', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|however|but|only', flags: 'i' },
          ],
          hints: [
            'One sentence on what you built and with what, one on how you tested it and the pass mark.',
            'Then the results (mean and worst miss in cm), what you calibrated or fixed, and one honest limit.',
          ],
          solution: 'I built a two-link planar robot arm from cardboard, with 20 cm and 15 cm links, and a spreadsheet that solves its forward and inverse kinematics. I tested it at five points across its workspace, with a pass mark of 1 cm. At first the worst miss was 1.4 cm, because one link was 4 mm shorter than designed. After I calibrated the model with the measured length, the mean miss was 0.8 cm and four of the five points passed. The one failure was near full reach, where a 1° angle error alone moves the tip 0.6 cm. The main limit is reading angles with a protractor, which a real encoder would solve.',
          review: 'What, how tested, the numbers before and after, the fix and why it worked, and an honest limit that matches the physics.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for this project, with your own numbers, and the one thing you will learn next.',
          example: 'Built and calibrated a two-link arm model with an FK/IK spreadsheet; mean miss 0.8 cm over 5 points. Next: the Modern Robotics book, chapter 4.',
        },
      },
    ],
    recap: [
      'A one-page write-up: goal, method, results table, what improved, limits. Lead with a number.',
      'Report the summary and the exceptions honestly: a mean can hide one bad point.',
      'On a résumé: what you built, with what, and the result in numbers. In an interview: the STAR story.',
      'Next: ROB 302, Modern Robotics, ROS 2 tutorials, and a small servo kit.',
    ],
    words: [
      { term: 'write-up', means: 'a short report of a project: goal, method, results and limits' },
      { term: 'mean', means: 'the sum of the values divided by how many there are' },
      { term: 'STAR method', means: 'telling a work story as Situation, Task, Action, Result' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show others' },
    ],
    homework: {
      deed: 'Finish and share your arm project’s one-page write-up',
      how: '1. Write the one-page write-up: goal, method, results table, what you improved, limits and next steps. 2. Put a photo of the arm at the top and your summary number first. 3. Add the résumé line to your résumé or portfolio. 4. Save it as a PDF, and send it to one person you trust (a friend, teacher or mentor) and ask for one question they had.',
      link: 'https://hades.mech.northwestern.edu/index.php/Modern_Robotics',
    },
  },
];

export const EXAM = [
  {
    ask: 'Frame B has its origin at (1, 0) in frame A, turned 90° counterclockwise. A point is at (2, 0) in B. Where is it in A?',
    replies: ['(3, 0)', '(1, 2)', '(−1, 2)', '(2, 1)'],
    right: 1,
    why: 'Rotate first: R(90°)·(2, 0) = (0, 2). Then add B’s origin (1, 0): (1, 2). Adding without rotating gives the wrong (3, 0).',
  },
  {
    ask: 'Two robots each drive 1 m forward and turn 90° left, but in opposite order. Why do they end in different places?',
    replies: ['One of them has a faulty encoder', 'The turn moves the origin of the world frame', 'Forward means a different direction after a turn, so the moves do not commute', 'Rotation matrices stretch lengths'],
    right: 2,
    why: 'A move in the robot’s own frame points wherever the robot faces. Turn first and “forward” points elsewhere. Transform order matters, which is why matrices are multiplied in a fixed order.',
  },
  {
    ask: 'A planar arm has L1 = 1 and L2 = 1, with θ1 = 0° and θ2 = 90°. Where is the hand?',
    replies: ['(2, 0)', '(0, 2)', '(1, 1)', '(1, −1)'],
    right: 2,
    why: 'The upper arm ends at (1, 0). The forearm points at 0° + 90° = 90°, up, adding (0, 1). The hand is at (1, 1).',
  },
  {
    ask: 'Why does a general industrial arm usually have six joints?',
    replies: ['A pose in 3D has six numbers: three for position and three for orientation', 'Six is the cheapest number of motors', 'Each of the six links must be a different length', 'Fewer joints cannot be controlled with feedback'],
    right: 0,
    why: 'Placing a tool anywhere and pointing it any direction takes six independent numbers, so six joints. Fewer joints reach fewer poses. Cost and control are not the reason.',
  },
  {
    ask: 'L1 = 0.3 m and L2 = 0.2 m. For which distance r from the shoulder can the hand reach?',
    replies: ['r = 0.05 m', 'r = 0.15 m', 'r = 0.55 m', 'r = 0.80 m'],
    right: 1,
    why: 'The reachable ring runs from |L1 − L2| = 0.10 m to L1 + L2 = 0.50 m. Only 0.15 m falls inside it. 0.05 is in the hole; 0.55 and 0.80 are beyond the stretched arm.',
  },
  {
    ask: 'Inverse kinematics for a two-link arm gives θ2 = +40° and also θ2 = −40° for the same target. What does that mean?',
    replies: ['One of them is wrong and must be discarded', 'The target is at a singularity', 'The arm has to be recalibrated', 'The elbow can be bent either way to reach the same point'],
    right: 3,
    why: 'Both are valid. The links and the target form a triangle that can sit on either side of the line to the target: elbow up or elbow down. The program picks by joint limits or by what is nearer.',
  },
  {
    ask: 'A fully stretched arm is at a singularity. What is the practical problem?',
    replies: ['The hand cannot move farther outward along the arm', 'The motors lose power', 'Forward kinematics stops working', 'The encoders read zero'],
    right: 0,
    why: 'At full stretch the arm is at the edge of its workspace, so no joint motion moves the hand farther out. Near it, tiny hand moves can demand huge joint speeds. Programs avoid these poses.',
  },
  {
    ask: 'A PID joint controller has error 5, integral 2 and derivative −1, with Kp = 3, Ki = 2, Kd = 1. What is the output?',
    replies: ['15', '16', '17', '18'],
    right: 3,
    why: 'P = 3 × 5 = 15. I = 2 × 2 = 4. D = 1 × (−1) = −1. The sum is 15 + 4 − 1 = 18. Forgetting the negative D term gives 19; forgetting I gives 14.',
  },
  {
    ask: 'An arm holds a payload with P control and rests slightly below the target. Which change removes that steady offset?',
    replies: ['More derivative gain', 'Less proportional gain', 'Adding an integral term', 'A slower encoder'],
    right: 2,
    why: 'A steady offset needs a steady output, and only the integral produces output from error that lingers. Derivative responds to change, so it cannot fix an offset that is not changing.',
  },
  {
    ask: 'You raise the gain on a joint and now it rings back and forth around the target. What is the most sensible next step?',
    replies: ['Raise Kp even more', 'Remove the encoder', 'Lower Kp and add some derivative gain', 'Set Ki much higher'],
    right: 2,
    why: 'Ringing means too much gain for the damping. Back off Kp and add Kd so the joint slows as it approaches. More Kp or more Ki makes oscillation worse.',
  },  {
    ask: 'To invert a transform T with rotation R and shift t, what is the inverse’s shift?',
    replies: ['−Rᵀ·t', '−t', 'Rᵀ·t', 't, unchanged'],
    right: 0,
    why: 'T⁻¹ = [Rᵀ, −Rᵀ·t; 0, 1]. Flipping the sign of t alone is right only when there is no rotation. Check any inverse by multiplying: T·T⁻¹ must be the identity.',
  },
  {
    ask: 'A three-link planar arm has joint angles 30°, 30° and −60°. In which direction does its last link point?',
    replies: ['−60°', '0°', '60°', '120°'],
    right: 1,
    why: 'Joint angles add along the chain: 30 + 30 − 60 = 0°. The last link points along the x-axis. Reading −60° treats the last angle as measured from the floor.',
  },
  {
    ask: 'For a two-link arm, det J = L1·L2·sin θ2. At which elbow angle is the arm at a singularity?',
    replies: ['θ2 = 45°', 'θ2 = 90°', 'θ2 = 0°, with the arm stretched straight', 'θ2 = 60°'],
    right: 2,
    why: 'sin 0° = 0, so det J = 0: the hand cannot move along the arm’s line, and nearby the joints must race. det J is largest at 90°. A fully folded elbow, 180°, is also singular.',
  },
  {
    ask: 'A joint is stepped from 0° to 40° and peaks at 46° before settling. What is the percent overshoot?',
    replies: ['6%', '12%', '46%', '15%'],
    right: 3,
    why: 'Overshoot = (peak − target) ÷ step = (46 − 40) ÷ 40 = 0.15, or 15%. Reading 6 straight off the plot forgets to divide by the step size.',
  },
  {
    ask: 'Every time the target changes, a joint’s motor gives one sharp jerk. What is the usual fix?',
    replies: ['Compute the D term from the measurement instead of the error', 'Raise the integral gain', 'Remove the encoder', 'Run the loop more slowly'],
    right: 0,
    why: 'A target step makes the error jump, and the derivative of a jump is a spike: derivative kick. The measurement does not jump, so D on the measurement damps without the spike.',
  },
  {
    ask: 'A gripper must go straight down 80 mm into a tight fixture. Which move should the robot program use for that stretch?',
    replies: ['A joint move, for speed', 'A move with a large blend radius', 'Any move; the path does not matter', 'A linear move from an approach point above the part'],
    right: 3,
    why: 'Near parts and fixtures the path matters, so a linear move keeps the tool on a straight line. A joint move curves and may hit the fixture. Joint moves are for open air.',
  },
  {
    ask: 'A light curtain responds in 0.05 s and the robot stops in 0.30 s. With K = 1,600 mm/s and C = 100 mm, what is S = K × T + C?',
    replies: ['480 mm', '580 mm', '660 mm', '760 mm'],
    right: 2,
    why: 'T = 0.05 + 0.30 = 0.35 s. K × T = 560 mm. S = 560 + 100 = 660 mm. Using only the robot’s stopping time gives 580 mm, too short to be safe.',
  },
  {
    ask: 'A servo log shows a sharp ring at 120 Hz after each move, and a frequency test shows a narrow peak there. What is the best first fix?',
    replies: ['Raise every gain', 'A notch filter at 120 Hz', 'Remove the velocity loop', 'Add more integral gain'],
    right: 1,
    why: 'A narrow resonance is a structure bouncing at one frequency. A notch filter stops the loop exciting it without slowing everything else. A stiffer mount fixes the cause.',
  },
  {
    ask: 'A URDF joint has rpy="0 0 90" meant as a quarter turn about z. What should it say?',
    replies: ['rpy="0 0 90" is already right', 'rpy="90 0 0"', 'rpy="0 0 0.25"', 'rpy="0 0 1.5708"'],
    right: 3,
    why: 'URDF uses radians. A quarter turn is π/2 ≈ 1.5708. Typing 90 makes it about 14 full turns plus a bit, the same degrees-for-radians bug as Math.cos(90).',
  },
  {
    ask: 'An arm lands in a tight cluster five times, but the cluster is 1.5 cm from the target. What best describes it?',
    replies: ['Repeatable but not accurate: a steady error to calibrate out', 'Accurate but not repeatable', 'Neither accurate nor repeatable', 'Accurate and repeatable'],
    right: 0,
    why: 'A tight cluster is good repeatability. Missing by the same amount each time is a systematic error, such as a wrong link length, and calibration fixes it by updating the model.',
  },
];
