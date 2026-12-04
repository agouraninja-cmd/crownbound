// ROB 301 — Robot Kinematics & Control. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Four lessons and the final test; the shape is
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
  },
];
