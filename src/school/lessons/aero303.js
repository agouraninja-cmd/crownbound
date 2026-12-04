// AERO 303 — Flight Dynamics & Propulsion. Professor Yusuf Tarhan, the Wing &
// Wave Room (the Survey Hall, Ironhold). Static stability and trim; dynamic
// modes and control surfaces; jet cycles and rocket propulsion; orbits, burns
// and a mission. Its stations: 0 the demonstration table (balloon rocket,
// Newton's cannon), 1 the wing models (Ibrahim's glider and his flight
// simulator), 2 the wave tank (not used here). The shape of a lesson is in
// ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "aero303-1",
    title: "Static stability and trim of an aircraft",
    minutes: 13,
    goals: [
      "Say whether an aircraft is statically stable from its CG and neutral point",
      "Find a center of gravity and a static margin",
      "Explain what trim means and what moving the CG does",
    ],
    steps: [
      {
        say: "Welcome back. Aerodynamics told us the forces. Now we ask a new question: when a gust bumps the plane, which way does it push back?",
        board: {
          title: "AERO 303 · Lesson 1: Static stability and trim",
          lines: [
            "Stable, neutral, unstable",
            "The pitching moment and the neutral point",
            "Static margin and the center of gravity",
            "Trim: flying with no stick force",
          ],
        },
      },
      { say: "Fold a paper plane. If a gust throws the nose up, a good one drops its nose back down by itself. A bad one tumbles. That is the whole subject." },
      {
        say: "Static stability is about the first reaction to a disturbance. Think of a ball in a bowl, on a table, and on top of a hill.",
        board: {
          title: "Static stability",
          lines: [
            "stable: the first reaction is back toward where it was",
            "neutral: no reaction either way",
            "unstable: the first reaction is further away",
            "static says only the FIRST push; the motion later is dynamic",
          ],
        },
      },
      { say: "A wing's lift acts near a quarter of the chord back from its front edge. That spot, the aerodynamic center, hardly moves as the angle changes." },
      {
        say: "For pitch, the thing that matters is the moment about the center of gravity. If the nose rises, the moment must push it back down.",
        board: {
          title: "Pitching moment about the CG",
          lines: [
            "M = q S c̄ C_m   (c̄ = mean chord)",
            "stable: dC_m/dα < 0 (slope falls as α rises)",
            "nose-up gust: C_m goes negative, the nose is pushed down",
            "trim: C_m = 0 at the angle the plane flies",
          ],
        },
      },
      { say: "The tail is the hero. It is a small wing far behind the CG. If α rises, the tail's lift rises too, and its long arm pitches the nose back down." },
      {
        say: "The place where adding lift makes no change in moment is the neutral point. The CG's distance ahead of it is the static margin.",
        board: {
          title: "Neutral point and static margin",
          lines: [
            "neutral point (NP): CG here means neutral stability",
            "static margin = (x_NP − x_CG) / c̄",
            "CG ahead of NP: positive margin, stable",
            "CG behind NP: negative margin, unstable",
            "many airplanes fly at 5 to 15 percent",
          ],
        },
      },
      {
        check: {
          ask: "Cargo is moved forward, so the CG shifts toward the nose. What happens to the static margin?",
          replies: [
            "It grows, so the plane is more stable",
            "It shrinks, so the plane is less stable",
            "It does not change",
            "It becomes negative at once",
          ],
          right: 0,
          why: "The margin is the distance from CG forward to the neutral point, so a CG further forward makes the distance bigger and the plane more stable. It also needs more elevator to pitch.",
        },
      },
      { say: "Why not put the CG at the nose? A far-forward CG needs a big downward tail force to hold the nose up. That costs drag and elevator power." },
      { say: "A far-aft CG gives agility but less stability. Many fighters fly with almost none, and a computer steadies them: relaxed stability." },
      {
        say: "Pilots find the CG before every flight by adding up moments about a datum: weight times its arm, for each item.",
        board: {
          title: "Weight and balance",
          lines: [
            "CG = Σ (W × x) / Σ W",
            "x: each item's arm from the datum",
            "must lie between the forward and aft limits",
          ],
        },
      },
      {
        lab: {
          title: "Moving the CG of a glider",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has a foam glider with a sliding weight in its nose, so we can move the CG and watch it fly.",
          steps: [
            {
              do: "Slide the weight right to the nose and launch",
              see: "The glider flies steady and straight, but nose-low and fast, and lands hard. Very stable, trimmed for a steep, fast glide.",
            },
            {
              do: "Slide the weight to the middle and launch",
              see: "A long, flat glide with a small wobble that dies away. The glider is stable and trimmed for a shallow descent.",
            },
            {
              do: "Slide the weight back to the tail and launch",
              ask: "The CG is now behind the neutral point. What does the glider do?",
              replies: [
                "It pitches up, stalls and tumbles",
                "It glides farther than ever",
                "It dives straight into the floor",
              ],
              right: 0,
              why: "With the CG behind the neutral point a nose-up disturbance makes the moment push the nose up even more. The glider is unstable: it climbs, stalls and tumbles.",
            },
            {
              do: "Bring the weight back to the middle",
              ask: "Ibrahim adds a little nose weight. What happens to the static margin?",
              replies: ["It increases", "It decreases", "It stays the same"],
              right: 0,
              why: "A CG further forward is further ahead of the neutral point, so the margin grows. The glider gets steadier and also flies a bit faster.",
            },
            {
              do: "Bend the elevator edge up and launch",
              ask: "With the weight far forward the glider flies nose-low. Bending the elevator's trailing edge up makes it:",
              replies: [
                "Fly with its nose higher",
                "Fly with its nose lower",
                "Roll to one side",
              ],
              right: 0,
              why: "Elevator up pushes the tail down, so the nose rises, and the glider settles at a higher angle of attack. That is trimming: choosing the elevator so the moment is zero.",
            },
          ],
          record: "In your own words: what did moving the CG change, and what did the elevator change?",
          after: "That is trim. Moving the CG changes the stability. The elevator changes where the plane settles.",
        },
      },
      { say: "Trim means the moments add to zero. The pilot sets the elevator or a trim tab until the plane holds its angle with no hand on the stick." },
      {
        solve: {
          title: "Finding the CG",
          prompt: "A plane's empty weight is 9,000 N at 3.0 m from the datum. Pilot and fuel are 1,500 N at 3.8 m. Baggage is 500 N at 5.0 m. Where is the CG? Use `CG = Σ(W·x) / ΣW`. Answer in meters.",
          answer: 3.2,
          tolerance: 0.02,
          unit: "m",
          hints: [
            "Moments: 9,000 × 3.0 = 27,000; 1,500 × 3.8 = 5,700; 500 × 5.0 = 2,500.",
            "Sum of moments is 35,200 N·m. Divide by the total weight, 11,000 N.",
          ],
          solution: "Moments: 27,000 + 5,700 + 2,500 = 35,200 N·m. Total weight 11,000 N. CG = 35,200 / 11,000 = 3.2 m from the datum.",
          after: "The CG sits at 3.2 meters. Now, is that stable?",
        },
      },
      {
        solve: {
          title: "Static margin",
          prompt: "The same plane has a mean chord c̄ = 2.0 m, and its neutral point is 3.5 m from the datum. The CG is where you just found it. What is the static margin as a percent of the chord? Use `SM = (x_NP − x_CG) / c̄`.",
          answer: 15,
          tolerance: 0.3,
          unit: "% of chord",
          hints: [
            "x_NP − x_CG = 3.5 − 3.2 = 0.3 m.",
            "Divide by 2.0 m to get 0.15, and call it a percent.",
          ],
          solution: "x_NP − x_CG = 3.5 − 3.2 = 0.3 m. SM = 0.3 / 2.0 = 0.15, so 15% of the chord. Positive, so the plane is statically stable.",
          after: "Fifteen percent: comfortably stable. A pilot would call it steady and a little heavy on the stick.",
        },
      },
      {
        say: "Pitch is not the only axis. A vertical fin gives yaw stability, like a weathervane. Wing dihedral, a slight upward tilt, gives roll stability.",
      },
      {
        check: {
          ask: "A tail-heavy load moves a plane's CG behind its neutral point. What is the plane now?",
          replies: [
            "Statically stable, but heavy to fly",
            "Statically unstable in pitch",
            "Neutral in pitch only",
            "Stable, with a bigger static margin",
          ],
          right: 1,
          why: "A CG behind the neutral point gives a negative static margin. A nose-up disturbance then makes a nose-up moment, so it grows. This is why aft CG limits exist.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a plane with its CG ahead of the neutral point return to its trimmed angle after a gust?",
          look: ["moment", "nose", "tail", "restore"],
          model: "A gust raises the angle of attack. With the CG ahead of the neutral point, the extra lift makes a nose-down moment about the CG, mostly from the tail. That moment turns the nose back toward the trimmed angle.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A plane is statically stable if a disturbance makes a moment that pushes it back. In pitch, dC_m/dα is negative.",
      "Static margin = (x_NP − x_CG)/c̄. CG ahead of the neutral point is stable. Behind it is unstable.",
      "A forward CG is steadier but needs more tail force. An aft CG is agile but less stable.",
      "Trim means setting the elevator so the moment is zero at the angle and speed you want.",
    ],
    words: [
      { term: "static stability", means: "the tendency to return toward the original state right after a disturbance" },
      { term: "pitching moment", means: "the nose-up or nose-down moment about the center of gravity" },
      { term: "neutral point", means: "the CG position where the plane would be neutrally stable in pitch" },
      { term: "static margin", means: "(x_NP − x_CG) / c̄, the CG's distance ahead of the neutral point as a fraction of the chord" },
      { term: "trim", means: "the condition where the moments are zero and the plane flies with no control change" },
      { term: "center of gravity", means: "the point where the plane's weight acts" },
    ],
    homework: {
      deed: "Work out a weight and balance on paper",
      how: "Pick a light plane such as the Cessna 172 and find its empty weight, empty arm and the arms of the seats, fuel and baggage in an encyclopedia page or handbook. Choose a realistic load. Add up the moments, find the CG, and check it against the forward and aft limits.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "aero303-2",
    title: "Dynamic modes and control surfaces",
    minutes: 14,
    goals: [
      "Describe the plane's short-period, phugoid, roll, spiral and Dutch roll modes",
      "Estimate a phugoid period and a damped oscillation's decay",
      "Say how each control surface makes a moment, and what a damper does",
    ],
    steps: [
      {
        say: "Static stability tells us the first push. Dynamic stability asks what comes next: does the motion fade, hold, or grow?",
        board: {
          title: "AERO 303 · Lesson 2: Dynamic modes and control",
          lines: [
            "Damping and oscillation",
            "Longitudinal modes: short period and phugoid",
            "Lateral modes: roll, spiral, Dutch roll",
            "Control surfaces and dampers",
          ],
        },
      },
      {
        say: "Most aircraft modes look like a mass on a spring. Two numbers describe them: the natural frequency ω_n and the damping ratio ζ.",
        board: {
          title: "A damped oscillation",
          lines: [
            "ζ > 0: it dies out. ζ = 0: it never fades.",
            "ζ < 0: it grows, and the plane is dynamically unstable",
            "time to halve in size: t½ = 0.693 / (ζ ω_n)",
            "ω_n in rad/s",
          ],
        },
      },
      {
        say: "A plane has two pitch modes. The short period is fast and well damped. The phugoid is slow and barely damped.",
        board: {
          title: "Longitudinal modes",
          lines: [
            "short period: angle of attack and pitch rate",
            "  period a few seconds, well damped, felt as a quick bob",
            "phugoid: trades speed for height, α almost constant",
            "  period tens of seconds, lightly damped",
          ],
        },
      },
      {
        say: "In a phugoid the plane climbs, slows, drops its nose, dives, speeds up and climbs again. A simple model gives its period.",
        board: {
          title: "Phugoid period (approximate)",
          lines: [
            "T ≈ π √2 · V / g = 4.44 V / g",
            "V = 80 m/s: T ≈ 36 s",
            "faster flight, longer period",
            "it is so slow a pilot corrects without noticing",
          ],
        },
      },
      {
        check: {
          ask: "A plane's phugoid period is 30 s at 60 m/s. Using T ≈ 4.44 V/g, about what is it at 120 m/s?",
          replies: ["15 s", "30 s", "60 s", "120 s"],
          right: 2,
          why: "T is proportional to V, so doubling the speed doubles the period: about 60 s. The slower the oscillation, the easier it is for a pilot to damp it by hand.",
        },
      },
      { say: "In clouds, with no horizon to see, a pilot who ignores the phugoid watches speed and height drift slowly. An autopilot has to handle it too." },
      {
        say: "Sideways, there are three modes. Roll subsidence is quick and strongly damped. The spiral is very slow. The Dutch roll is a wag of yaw and roll.",
        board: {
          title: "Lateral-directional modes",
          lines: [
            "roll subsidence: fast, heavily damped",
            "spiral: very slow, may be mildly unstable",
            "Dutch roll: yaw and roll wag, lightly damped",
            "a yaw damper tames the Dutch roll",
          ],
        },
      },
      {
        say: "A slow spiral mode may grow: the plane banks, turns tighter and loses height. Left alone it takes a long time, so a pilot or autopilot corrects it.",
      },
      {
        say: "Now the controls. Each surface changes the lift on a part of the plane far from the CG. A force times its arm is a moment.",
        board: {
          title: "Primary control surfaces",
          lines: [
            "elevator: pitch (nose up or down)",
            "ailerons: roll (opposite on each wing)",
            "rudder: yaw (nose left or right)",
            "moment = force change × arm from the CG",
          ],
        },
      },
      { say: "Ailerons have a flaw. The wing with the aileron down makes more lift and more drag, which yaws the nose out of the turn: adverse yaw." },
      { say: "Rudder pedals fix that. Some ailerons also move up farther than down, or use Frise hinges, to cut it. Pilots learn to coordinate both." },
      { say: "Trim tabs are small hinged flaps on a control surface. They let the pilot trim away the stick force, so no hand has to hold the stick all day." },
      {
        lab: {
          title: "Modes in Ibrahim's flight simulator",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has a flight simulator on the table. We will poke the plane and watch its modes.",
          steps: [
            {
              do: "Fly at 40 m/s, pull up gently, release",
              see: "The plane climbs, slows, drops its nose, dives and climbs again. The cycle takes about 18 seconds, and each one is a little smaller.",
            },
            {
              do: "Repeat at 80 m/s",
              ask: "Using T ∝ V from the lesson, about how long will one cycle take at 80 m/s?",
              replies: ["About 9 s", "About 18 s", "About 36 s"],
              right: 2,
              why: "The period grows in proportion to the speed. Twice the speed, twice the period: about 36 s. At 40 m/s the model gives 4.44 × 40 / 9.81 = 18 s.",
            },
            {
              do: "Tap the stick quickly in pitch",
              see: "The nose bobs up and down once or twice in about two seconds and settles. That is the short period mode, strongly damped.",
            },
            {
              do: "Switch the yaw damper off and kick the rudder",
              see: "The tail wags: the nose swings side to side while the wings rock. The wag fades only slowly. That is the Dutch roll.",
            },
            {
              do: "Choose a fix",
              ask: "What cures a lightly damped Dutch roll?",
              replies: [
                "A yaw damper: sense yaw rate and move the rudder against it",
                "A longer wingspan",
                "Lowering the flaps",
              ],
              right: 0,
              why: "A yaw damper is feedback: a sensor reads the yaw rate and a computer moves the rudder against it, adding the damping the airframe lacks. Flaps or a longer wing would not add damping.",
            },
            {
              do: "Switch the yaw damper back on",
              see: "The wag dies out within a couple of swings. A small amount of feedback has changed how the plane behaves.",
            },
          ],
          record: "In your own words: what is different about the short period and the phugoid, and what did the yaw damper add?",
          after: "That is why an autopilot or a stability augmentation system is feedback: it adds damping that nature leaves out.",
        },
      },
      { say: "Two quick numbers now. The first is the phugoid period. The second is how fast a short-period bob dies away." },
      {
        solve: {
          title: "Phugoid period",
          prompt: "A plane cruises at 80 m/s. Use the approximate phugoid period `T = π·√2·V / g` with g = 9.81 m/s². What is the period in seconds?",
          answer: 36.2,
          tolerance: 0.5,
          unit: "s",
          hints: [
            "π × √2 = 4.443.",
            "T = 4.443 × 80 ÷ 9.81.",
          ],
          solution: "π√2 = 4.443. T = 4.443 × 80 / 9.81 = 355.4 / 9.81 = 36.2 s.",
          after: "About 36 seconds from one peak to the next, slow enough that a hand on the stick can calm it.",
        },
      },
      {
        solve: {
          title: "How fast a mode dies out",
          prompt: "A short-period mode has ω_n = 3 rad/s and damping ratio ζ = 0.5. How long does its amplitude take to halve? Use `t½ = 0.693 / (ζ·ω_n)`.",
          answer: 0.46,
          tolerance: 0.01,
          unit: "s",
          hints: [
            "ζ × ω_n = 0.5 × 3 = 1.5 per second.",
            "t½ = 0.693 ÷ 1.5.",
          ],
          solution: "ζ·ω_n = 0.5 × 3 = 1.5 s⁻¹. t½ = 0.693 / 1.5 = 0.46 s. The bob loses half its size in under half a second.",
          after: "Under half a second. A short-period bob is gone in a few seconds. That is a well-damped mode.",
        },
      },
      {
        check: {
          ask: "Which mode is lightly damped, slow, and trades speed for altitude with almost no change in angle of attack?",
          replies: [
            "The short period",
            "Roll subsidence",
            "The Dutch roll",
            "The phugoid",
          ],
          right: 3,
          why: "The phugoid is the slow exchange of height and speed at nearly constant angle of attack. The short period is a fast change of angle of attack, and the Dutch roll is a sideways wag.",
        },
      },
      {
        note: {
          prompt: "Write one line for each mode (short period, phugoid, roll, spiral, Dutch roll): what moves, and how quick it is.",
          example: "Short period: angle and pitch rate, a second or two, well damped.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A mode is damped if its damping ratio ζ is positive. Time to halve is 0.693/(ζ ω_n).",
      "Pitch has a fast, well-damped short period and a slow, lightly damped phugoid, T ≈ 4.44 V/g.",
      "Sideways: roll subsidence (fast), spiral (very slow, can grow) and Dutch roll (a yaw-roll wag).",
      "Elevator, ailerons and rudder make moments from forces on surfaces far from the CG. Dampers are feedback that add damping.",
    ],
    words: [
      { term: "dynamic stability", means: "whether a disturbance dies out, holds or grows over time" },
      { term: "damping ratio", means: "ζ, how quickly an oscillation fades; positive means it dies out" },
      { term: "short period", means: "the fast pitch oscillation of angle of attack and pitch rate" },
      { term: "phugoid", means: "the slow oscillation that trades speed for altitude" },
      { term: "Dutch roll", means: "a lightly damped wag combining yaw and roll" },
      { term: "adverse yaw", means: "yaw opposite to the turn, caused by aileron drag" },
      { term: "yaw damper", means: "a feedback system that moves the rudder against yaw rate" },
    ],
    homework: {
      deed: "Time a phugoid in a free flight simulator",
      how: "Install FlightGear, a free flight simulator. Fly a small plane level at cruise, trim it, then pull up slightly and let go of the stick. Count the seconds between climb peaks. Compare it with T = 4.44 V/g, using your speed in m/s (1 knot is 0.514 m/s). Write down the result and why it differs a little.",
      link: "https://www.flightgear.org",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "aero303-3",
    title: "Jet engine cycles and rocket propulsion",
    minutes: 14,
    goals: [
      "Use the thrust equation for a jet and a rocket",
      "Describe the Brayton cycle and why bypass raises efficiency",
      "Use specific impulse and the rocket equation to find a rocket's Δv",
    ],
    steps: [
      {
        say: "Every engine works the same way, by Newton's third law. Throw mass backward and the vehicle goes forward.",
        board: {
          title: "AERO 303 · Lesson 3: Jets and rockets",
          lines: [
            "Thrust: momentum thrown backward",
            "The jet engine cycle",
            "Bypass and propulsive efficiency",
            "Rockets: Isp and the rocket equation",
          ],
        },
      },
      {
        say: "Thrust is the mass flow of the exhaust times how much faster it leaves than it came in.",
        board: {
          title: "The thrust equation",
          lines: [
            "F = ṁ (V_e − V₀) + (p_e − p₀) A_e",
            "ṁ: mass flow of air · V_e: exhaust speed",
            "V₀: flight speed · last term: pressure thrust",
            "often small for a jet in subsonic flight",
          ],
        },
      },
      { say: "Picture a cart and a pile of bricks. Throw bricks off the back and the cart rolls forward. More bricks, or faster ones, give more push." },
      {
        say: "A jet engine runs on the Brayton cycle you met in Thermodynamics. Air is squeezed, heated by burning fuel, and let out through a turbine and a nozzle.",
        board: {
          title: "The jet engine cycle",
          lines: [
            "compressor: raises the pressure of the air",
            "combustor: fuel burns at nearly constant pressure",
            "turbine: takes just enough power to drive the compressor",
            "nozzle: the rest expands into a fast jet",
            "ideal η = 1 − r_p^−(γ−1)/γ: r_p = 10 gives 48%",
          ],
        },
      },
      { say: "Higher pressure ratio r_p means better thermal efficiency, so engines have many compressor stages. Real efficiency is lower than ideal." },
      { say: "A military engine can add an afterburner: extra fuel sprayed into the exhaust for a short, thirsty burst of thrust." },
      {
        say: "A turbofan has a big fan in front. Most air goes around the core: the bypass. It moves a lot of air a little faster, which is better value.",
        board: {
          title: "Propulsive efficiency",
          lines: [
            "η_p = 2 / (1 + V_e / V₀)   (ideal, fuel mass ignored)",
            "same thrust: a big slow stream wastes less energy",
            "turbojet: small, fast stream. Airliner turbofan: big, slow",
            "modern airliners: bypass ratio about 5 to 12",
          ],
        },
      },
      {
        check: {
          ask: "Two engines make equal thrust at the same speed. A throws a little air very fast. B throws more air more slowly. Which is more efficient?",
          replies: [
            "Engine B, the larger and slower stream",
            "Engine A, the smaller and faster stream",
            "They are the same",
            "Neither, since thrust is the same",
          ],
          right: 0,
          why: "η_p = 2/(1 + V_e/V₀) is larger when the exhaust is slower. The kinetic energy left in the jet is wasted, so B wastes less. That is the logic of the high-bypass fan.",
        },
      },
      {
        say: "A rocket carries its own oxidizer, so it needs no air and works in a vacuum. Its figure of merit is specific impulse, Isp, in seconds.",
        board: {
          title: "Specific impulse",
          lines: [
            "Isp = F / (ṁ g₀) = v_e / g₀   (g₀ = 9.81 m/s²)",
            "seconds of thrust from one weight of propellant",
            "kerosene and oxygen: about 300 to 350 s in vacuum",
            "hydrogen and oxygen: about 450 s in vacuum",
          ],
        },
      },
      { say: "A rocket nozzle is shaped for the air pressure where it works. The same engine does better in a vacuum than at sea level." },
      {
        say: "Isp tells how hard a rocket pushes per kilogram of propellant. The rocket equation says how much speed you gain by spending it.",
        board: {
          title: "The rocket equation (Tsiolkovsky)",
          lines: [
            "Δv = v_e ln(m₀ / m_f) = Isp g₀ ln(m₀ / m_f)",
            "m₀: mass before the burn · m_f: mass after",
            "Isp = 350 s: v_e = 3,434 m/s",
            "ratio 4 gives Δv = 3,434 × ln 4 = 4,760 m/s",
          ],
        },
      },
      { say: "A big launch rocket is roughly nine tenths propellant by mass. The tanks, engines and payload fit in the last tenth." },
      {
        check: {
          ask: "A rocket doubles its mass ratio m₀/m_f, from 4 to 8, with the same engine. By how much does its Δv increase?",
          replies: [
            "It doubles",
            "About 50% more",
            "About 25% more",
            "It does not change",
          ],
          right: 1,
          why: "Δv is proportional to the logarithm of the ratio. ln 8 / ln 4 = 2.08 / 1.39 = 1.5. Each doubling of the ratio adds the same amount, so it gives less and less. That is why rockets use stages.",
        },
      },
      {
        lab: {
          title: "A balloon rocket and a bottle rocket",
          at: 0,
          intro: "Come over to the demonstration table. A balloon on a string and a pump bottle stand ready. Newton's third law, in action.",
          steps: [
            {
              do: "Let the inflated balloon go along its string",
              see: "It shoots down the string in about a second and stops when it is empty. The air rushes out the back as the balloon goes forward.",
            },
            {
              do: "Ask what pushes it",
              ask: "What is the balloon pushing against to go forward?",
              replies: [
                "The air in the room",
                "The air it throws out of the back",
                "The string",
              ],
              right: 1,
              why: "It pushes against the air it throws out, which pushes back on it. That needs no outside air, so the same thing works in the vacuum of space.",
            },
            {
              do: "Tape a coin to the balloon and run it again",
              ask: "With the same air but a heavier balloon, how does its final speed change?",
              replies: ["It is slower", "It is faster", "It is the same"],
              right: 0,
              why: "The same push moves more mass, so Δv is less. In the rocket equation the final mass m_f rose, so the ratio fell. Every extra gram of structure costs speed.",
            },
            {
              do: "Watch the bottle rocket launch with air only",
              see: "Pumped up, the bottle pops off its stopper and hops about a meter, with a short hiss of air.",
            },
            {
              do: "Watch it again with a third of the bottle full of water",
              ask: "Why does the rocket go much higher with some water?",
              replies: [
                "Water is heavy, so each push throws more mass out",
                "Water is lighter than air",
                "Water makes the bottle fall slower",
              ],
              right: 0,
              why: "Water is hundreds of times denser than air, so the same pressure pushes out far more mass and momentum. Too much water adds dead weight, so there is a best fill.",
            },
          ],
          record: "In your own words: what was thrown out of the back each time, and how did it push the rocket?",
          after: "Every engine from a toy balloon to a Saturn V works by throwing mass backward. The rest is engineering.",
        },
      },
      {
        solve: {
          title: "Thrust of a turbofan",
          prompt: "An engine takes in 50 kg/s of air at a flight speed of 250 m/s and ejects it at 600 m/s. Ignore the fuel mass and the pressure term. What is its thrust? Use `F = ṁ (V_e − V₀)`.",
          answer: 17500,
          tolerance: 100,
          unit: "N",
          hints: [
            "V_e − V₀ = 600 − 250 = 350 m/s.",
            "Multiply by the mass flow: 50 × 350.",
          ],
          solution: "V_e − V₀ = 600 − 250 = 350 m/s. F = ṁ (V_e − V₀) = 50 × 350 = 17,500 N.",
          after: "About 17.5 kilonewtons, the size of a small business-jet engine.",
        },
      },
      {
        solve: {
          title: "Δv of a rocket stage",
          prompt: "A rocket stage has Isp = 350 s and a mass ratio m₀/m_f = 4. Use g₀ = 9.81 m/s². What Δv does it give? Use `Δv = Isp·g₀·ln(m₀/m_f)`. Answer in m/s.",
          answer: 4760,
          tolerance: 50,
          unit: "m/s",
          hints: [
            "v_e = Isp × g₀ = 350 × 9.81 = 3,433.5 m/s.",
            "ln 4 = 1.386. Multiply 3,433.5 × 1.386.",
          ],
          solution: "v_e = 350 × 9.81 = 3,433.5 m/s. ln 4 = 1.3863. Δv = 3,433.5 × 1.3863 = 4,760 m/s.",
          after: "About 4.8 kilometers per second. Orbit needs roughly twice that, which is why rockets need stages.",
        },
      },
      { say: "That is why rockets use stages. When a tank is empty, drop it. The rest of the rocket now has a better mass ratio for the next burn." },
      {
        explain: {
          ask: "In your own words: why does a high-bypass turbofan burn less fuel than a turbojet at the same thrust?",
          look: ["mass", "slower", "exhaust", "efficiency"],
          model: "The fan moves a large mass of air only a little faster than the plane. Thrust is mass flow times speed change, so the same thrust comes with a much slower exhaust. Less kinetic energy is wasted in the jet, so less fuel is needed.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Thrust F = ṁ(V_e − V₀) plus a pressure term. Every engine throws mass backward.",
      "A jet engine runs the Brayton cycle: compress, burn, expand through a turbine and a nozzle. More pressure ratio, more efficiency.",
      "A turbofan's big, slow stream gives better propulsive efficiency: η_p = 2/(1 + V_e/V₀).",
      "A rocket's Δv = Isp g₀ ln(m₀/m_f). The logarithm is why stages and light structure matter.",
    ],
    words: [
      { term: "thrust", means: "the force an engine makes by throwing mass backward" },
      { term: "Brayton cycle", means: "the compress, burn, expand cycle of a gas turbine" },
      { term: "bypass ratio", means: "air through the fan and around the core divided by air through the core" },
      { term: "propulsive efficiency", means: "the share of the jet's energy that becomes useful thrust power" },
      { term: "specific impulse", means: "Isp, thrust per weight flow of propellant, in seconds" },
      { term: "rocket equation", means: "Δv = v_e ln(m₀/m_f), the speed gained from burning propellant" },
      { term: "mass ratio", means: "the rocket's mass before a burn divided by its mass after" },
    ],
    homework: {
      deed: "Compute the Δv of a real rocket stage",
      how: "Pick a rocket stage (for instance one used by a current launch vehicle) and look up its engine's vacuum Isp and its full and empty masses in an encyclopedia page or the maker's guide. Work out the mass ratio and Δv = Isp g₀ ln(m₀/m_f). Write down how it compares with the roughly 9 to 10 km/s needed to reach low Earth orbit.",
      link: "https://www.grc.nasa.gov/www/k-12/airplane/thrust1.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "aero303-4",
    title: "Orbits, burns and a mission design",
    minutes: 14,
    goals: [
      "Find the speed and period of a circular orbit",
      "Describe what a burn does to an orbit and plan a Hohmann transfer",
      "Combine orbit and rocket equations into a simple mission budget",
    ],
    steps: [
      {
        say: "Last stop, space. An orbit is not magic. It is falling, with enough sideways speed that the ground keeps curving away.",
        board: {
          title: "AERO 303 · Lesson 4: Orbits and missions",
          lines: [
            "Circular orbits: speed and period",
            "Ellipses and what a burn does",
            "The Hohmann transfer",
            "A mission budget: orbit and rocket together",
          ],
        },
      },
      { say: "A satellite is always falling toward Earth. Astronauts float because they and their ship fall together, not because gravity is gone." },
      {
        say: "For a circle, gravity supplies exactly the pull needed to bend the path. That sets the speed.",
        board: {
          title: "Circular orbit",
          lines: [
            "v = √(μ / r) · T = 2π √(r³ / μ)",
            "μ = 3.986 × 10¹⁴ m³/s² (Earth's gravity)",
            "r = Earth's radius 6,371 km + altitude",
            "400 km: v = 7.67 km/s, T = 92.4 min",
          ],
        },
      },
      {
        check: {
          ask: "A satellite moves from a 400 km orbit to a much higher circular orbit. How do its speed and period change?",
          replies: [
            "Faster, with a shorter period",
            "Slower, with a longer period",
            "Slower, with the same period",
            "The same speed, with a longer period",
          ],
          right: 1,
          why: "v = √(μ/r) falls as r grows, and T grows as r^1.5. The higher orbit moves slower and takes longer, even though the transfer to it needed extra speed.",
        },
      },
      {
        lab: {
          title: "Newton's cannon",
          at: 0,
          intro: "Come over to the demonstration table. A model of Newton's old thought experiment: a cannon on a very high mountain, firing flat.",
          steps: [
            {
              do: "Fire the ball slowly",
              see: "The ball arcs down and lands near the foot of the mountain. Gravity pulls it down the whole time.",
            },
            {
              do: "Fire it faster",
              see: "It lands farther away. The Earth is round, so the ground also curves away below it as it flies.",
            },
            {
              do: "Fire it at about 7.9 km/s",
              ask: "Near the ground, with no air, what happens at about 7.9 km/s?",
              replies: [
                "It falls, but the ground curves away as fast: it circles the Earth",
                "It leaves Earth for good",
                "It still lands, only farther away",
              ],
              right: 0,
              why: "At about 7.9 km/s near the surface the fall exactly matches the curve of the Earth. The ball keeps falling and never lands. That is a circular orbit.",
            },
            {
              do: "Fire it at 10 km/s",
              see: "The ball swings round in a stretched ellipse. Its far side is much higher than the cannon, and it moves slowly there and fast near the cannon.",
            },
            {
              do: "Add a small forward push at the low point",
              ask: "A small push forward at the low point of an ellipse raises which part of the orbit?",
              replies: [
                "The opposite, high point",
                "The low point itself",
                "Neither point",
              ],
              right: 0,
              why: "A burn forward at one point raises the point on the opposite side of the orbit. This is the trick behind every transfer: burn at the low point to make the high point higher.",
            },
          ],
          record: "In your own words: why does a ball fired fast enough never land?",
          after: "That is the whole idea of an orbit: fall, and miss. Everything else is arithmetic.",
        },
      },
      { say: "Go faster still, about 11.2 km/s near the ground, and the path never closes. That is escape speed: the object leaves Earth for good." },
      {
        say: "An orbit can be an ellipse. Speed is highest at the low point, perigee, and lowest at the high point, apogee.",
        board: {
          title: "Ellipses and the vis-viva equation",
          lines: [
            "v² = μ (2/r − 1/a)   (a = semi-major axis)",
            "faster at perigee, slower at apogee",
            "energy depends only on a",
            "a prograde burn at perigee raises the apogee",
          ],
        },
      },
      {
        say: "To go from a low circle to a high circle you need two burns. The cheapest is the Hohmann transfer, an ellipse touching both circles.",
        board: {
          title: "The Hohmann transfer",
          lines: [
            "burn 1, in the low orbit: Δv₁ lifts the apogee",
            "coast half an ellipse",
            "burn 2, at apogee: Δv₂ circularizes",
            "total Δv = Δv₁ + Δv₂",
            "LEO 400 km to GEO: Δv₁ = 2.40, Δv₂ = 1.46 km/s",
          ],
        },
      },
      { say: "A geostationary orbit, GEO, is about 42,164 km from Earth's center. There the period is one day, so the satellite stays over one spot on the equator." },
      { say: "The coast along the transfer ellipse takes half its period: about five hours from low orbit to GEO. Then the second burn." },
      { say: "A launch from Florida also starts tilted 28.5° from the equator. Fixing the tilt is folded into the second burn, which then costs about 1.8 km/s." },
      {
        solve: {
          title: "First burn of a Hohmann transfer",
          prompt: "A satellite is in a circular 400 km orbit (v = 7.673 km/s). To reach GEO, burn 1 must put it on an ellipse whose perigee speed is 10.072 km/s. How big is Δv₁ in km/s?",
          answer: 2.4,
          tolerance: 0.02,
          unit: "km/s",
          hints: [
            "Δv₁ is the speed after the burn minus the speed before it.",
            "10.072 − 7.673.",
          ],
          solution: "Δv₁ = 10.072 − 7.673 = 2.399 km/s, about 2.40 km/s. The second burn, at apogee, adds about 1.46 km/s, for a total near 3.86 km/s.",
          after: "Two and a half kilometers per second, a lot, and the second burn adds another one and a half.",
        },
      },
      {
        say: "Now join it to the rocket equation. Δv in the orbit becomes a mass ratio for the rocket, and the mass ratio is the fuel you must carry.",
        board: {
          title: "A mission budget",
          lines: [
            "launch to low orbit: about 9.3 to 10 km/s (with losses)",
            "LEO to GEO: about 3.9 km/s",
            "mass ratio = e^(Δv / (Isp g₀))",
            "propellant share = 1 − 1 / (mass ratio)",
          ],
        },
      },
      {
        solve: {
          title: "Fuel for the whole transfer",
          prompt: "A stage with Isp = 450 s must give the full LEO-to-GEO Δv of 3.86 km/s (use g₀ = 9.80665 m/s²). What mass ratio m₀/m_f does it need? Use `m₀/m_f = e^(Δv / (Isp·g₀))`.",
          answer: 2.4,
          tolerance: 0.03,
          hints: [
            "Isp × g₀ = 450 × 9.80665 = 4,413 m/s. Δv is 3,860 m/s.",
            "The exponent is 3,860 ÷ 4,413 = 0.8747. Take e to that power.",
          ],
          solution: "v_e = 450 × 9.80665 = 4,413 m/s. Exponent = 3,860 / 4,413 = 0.8747. Mass ratio = e^0.8747 = 2.40. So about 58% of the stage's mass is propellant (1 − 1/2.4).",
          after: "A ratio of 2.4: well over half the stage is propellant. That is the mission design in one number.",
        },
      },
      { say: "Coming home is the same trick backward. A burn against the motion lowers the opposite side of the orbit until it dips into the air." },
      {
        check: {
          ask: "To raise the far side of an orbit, where along the orbit should a satellite fire its engine, and in which direction?",
          replies: [
            "At apogee, backward",
            "At perigee, backward",
            "At apogee, forward",
            "At perigee, forward",
          ],
          right: 3,
          why: "A burn forward at one point raises the opposite side of the orbit. So to raise the apogee, burn forward at perigee. Burning backward would lower the orbit instead.",
        },
      },
      {
        note: {
          prompt: "Write your own mission in three lines: where you start, each burn and why, and where you end up.",
          example: "Start in a 400 km circle. Burn forward at perigee to reach GEO height. Burn at apogee to circularize.",
        },
      },
      { pause: PAUSE },
      { say: "From one wing in a breeze to a spacecraft at the other end of the sky: that is the road you have walked in these three classes." },
    ],
    recap: [
      "A circular orbit has v = √(μ/r) and T = 2π√(r³/μ). Higher means slower and a longer period.",
      "An orbit is an ellipse. Speed is highest at perigee. A forward burn at one point raises the opposite side of the orbit.",
      "A Hohmann transfer uses two burns: Δv₁ at the low orbit and Δv₂ at apogee to circularize.",
      "A mission budget joins the Δv of the burns to the rocket equation to find how much propellant is needed.",
    ],
    words: [
      { term: "orbit", means: "the path of a body falling freely around another with enough sideways speed" },
      { term: "perigee", means: "the lowest point of an orbit around Earth" },
      { term: "apogee", means: "the highest point of an orbit around Earth" },
      { term: "Hohmann transfer", means: "the two-burn ellipse between two circular orbits that uses the least Δv" },
      { term: "delta-v", means: "Δv, the change in speed a vehicle can make; the currency of space travel" },
      { term: "geostationary orbit", means: "an equatorial orbit with a one-day period, so the satellite hovers over one spot" },
      { term: "prograde", means: "in the direction of the orbital motion" },
    ],
    homework: {
      deed: "Compute the orbit of the space station",
      how: "Look up the International Space Station's altitude (about 420 km). Add Earth's radius 6,371 km, then work out its speed v = √(μ/r) and period T = 2π√(r³/μ), with μ = 3.986 × 10¹⁴ m³/s². Compare your period with the published one, about 93 minutes. Then use NASA's Spot the Station to find the next time it passes over where you live.",
      link: "https://spotthestation.nasa.gov",
    },
  },
];

export const EXAM = [
  {
    ask: "A plane's CG is at 28% of the mean chord from the leading edge, and its neutral point is at 41%. What is its static margin?",
    replies: ["28%", "13%", "41%", "69%"],
    right: 1,
    why: "Static margin = (x_NP − x_CG)/c̄ = 41% − 28% = 13% of the chord. It is positive because the CG is ahead of the neutral point, so the plane is stable.",
  },
  {
    ask: "A plane is statically stable in pitch. Which statement about its pitching-moment curve is right?",
    replies: [
      "C_m rises as the angle of attack rises",
      "C_m is zero at every angle",
      "The slope is positive and the plane has no trim point",
      "C_m falls as the angle of attack rises",
    ],
    right: 3,
    why: "Stable pitch needs dC_m/dα < 0: a nose-up change in α must bring a nose-down moment. A rising curve would push the nose still higher.",
  },
  {
    ask: "A plane carries 6,000 N at 2.0 m from the datum and a 2,000 N load at 4.0 m. Where is the CG?",
    replies: ["2.5 m", "3.0 m", "2.0 m", "3.5 m"],
    right: 0,
    why: "CG = (6,000 × 2.0 + 2,000 × 4.0)/8,000 = 20,000/8,000 = 2.5 m. It sits nearer the heavier item.",
  },
  {
    ask: "A plane flies at 100 m/s. Using T ≈ π√2·V/g, about what is its phugoid period?",
    replies: ["10 s", "20 s", "45 s", "100 s"],
    right: 2,
    why: "T = 4.443 × 100 / 9.81 = 45 s. The phugoid is slow, far longer than the short period's second or two.",
  },
  {
    ask: "A mode has ω_n = 2 rad/s and a damping ratio ζ = 0.25. About how long does its amplitude take to halve? Use t½ = 0.693/(ζ ω_n).",
    replies: ["0.35 s", "1.4 s", "2.8 s", "0.17 s"],
    right: 1,
    why: "ζ ω_n = 0.25 × 2 = 0.5 per second. t½ = 0.693/0.5 = 1.39 s. Less damping means a longer time to fade.",
  },
  {
    ask: "A jet's Dutch roll is lightly damped, and passengers feel a slow sideways wag. What is the usual cure?",
    replies: [
      "A bigger engine",
      "Lowering the flaps",
      "A shorter fuselage",
      "A yaw damper that moves the rudder against yaw rate",
    ],
    right: 3,
    why: "A yaw damper is feedback: it senses yaw rate and moves the rudder against it, adding the damping the airframe lacks. It is on most airliners.",
  },
  {
    ask: "A jet takes in 20 kg/s of air at 200 m/s and ejects it at 500 m/s. Ignoring fuel and pressure terms, what is the thrust?",
    replies: ["6,000 N", "14,000 N", "10,000 N", "3,000 N"],
    right: 0,
    why: "F = ṁ (V_e − V₀) = 20 × (500 − 200) = 6,000 N. Using the exhaust speed alone, 20 × 500, would forget the air arriving at flight speed.",
  },
  {
    ask: "A rocket stage has Isp = 300 s and a mass ratio of 3. About what Δv does it give? Use g₀ = 9.81 m/s².",
    replies: ["1,000 m/s", "2,940 m/s", "3,230 m/s", "8,830 m/s"],
    right: 2,
    why: "Δv = Isp g₀ ln(m₀/m_f) = 300 × 9.81 × ln 3 = 2,943 × 1.0986 = 3,233 m/s. The 2,940 comes from forgetting the logarithm.",
  },
  {
    ask: "A satellite is raised from one circular orbit to another at a larger radius. Which is true afterward?",
    replies: [
      "It moves faster and its period is shorter",
      "It moves faster and its period is longer",
      "It moves slower and its period is shorter",
      "It moves slower and its period is longer",
    ],
    right: 3,
    why: "v = √(μ/r) falls with r, and T grows as r^1.5. A higher circular orbit is slower and takes longer, although getting there took extra Δv.",
  },
  {
    ask: "One circular orbit has a radius four times that of another around the same planet. How do their periods compare?",
    replies: [
      "Four times as long",
      "Eight times as long",
      "Twice as long",
      "Sixteen times as long",
    ],
    right: 1,
    why: "T = 2π√(r³/μ) grows as r^1.5. With r four times as big, T is 4^1.5 = 8 times as long.",
  },
];
