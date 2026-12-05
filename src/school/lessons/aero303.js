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
              do: "Slide the weight forward, bend the elevator edge up",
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
          ask: "A plane's phugoid period is 27 s at 60 m/s. Using T ≈ 4.44 V/g, about what is it at 120 m/s?",
          replies: ["14 s", "27 s", "54 s", "108 s"],
          right: 2,
          why: "T is proportional to V, so doubling the speed doubles the period: about 54 s. The slower the oscillation, the easier it is for a pilot to damp it by hand.",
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
      { say: "Stages are the fix. When a tank is empty, drop it. The rest of the rocket then has a better mass ratio for the next burn." },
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
      link: "https://en.wikipedia.org/wiki/Tsiolkovsky_rocket_equation",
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
      { say: "A launch from Florida leaves the orbit tilted 28.5°. Fixing that in the second burn raises it to about 1.8 km/s. Our budget skips the tilt." },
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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "aero303-5",
    title: "Weight and balance through a whole flight",
    minutes: 13,
    goals: [
      "Find the CG at takeoff and again after the fuel is burned",
      "Turn a CG in meters into percent of the mean aerodynamic chord",
      "Work out how far moving one load shifts the CG",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you stability and trim. Now we practice them on a real load sheet, from engine start to landing.",
        board: {
          title: "AERO 303 · Lesson 5: Weight and balance in practice",
          lines: [
            "The CG at takeoff, and at landing",
            "Fuel burn moves the CG",
            "CG as percent of the MAC",
            "Shifting one load: ΔCG = w·d / W",
          ],
        },
      },
      { say: "In lesson one you found a CG once. But a plane does not keep one CG. Every minute it burns fuel, and the fuel has an arm of its own." },
      { say: "So a careful pilot checks the CG twice: loaded for takeoff, and with the fuel gone at landing. Both must sit inside the limits." },
      {
        say: "The method is the same table you already know. Take the burned fuel out of both columns, then divide again.",
        board: {
          title: "CG after fuel burn",
          lines: [
            "new moment = old moment − (fuel burned × fuel arm)",
            "new weight = old weight − fuel burned",
            "new CG = new moment / new weight",
            "fuel aft of the CG: burning it moves the CG forward",
          ],
        },
      },
      {
        solve: {
          title: "Landing CG",
          prompt: "At takeoff a plane weighs 10,000 N with its CG at 2.40 m from the datum. On the trip it burns 1,200 N of fuel from tanks at an arm of 2.60 m. Where is the CG at landing, in meters?",
          answer: 2.373,
          tolerance: 0.006,
          unit: "m",
          hints: [
            "Takeoff moment = 10,000 × 2.40 = 24,000 N·m. Fuel moment = 1,200 × 2.60 = 3,120 N·m.",
            "Landing moment = 20,880 N·m, landing weight = 8,800 N. Divide.",
          ],
          solution: "Moment: 24,000 − 3,120 = 20,880 N·m. Weight: 10,000 − 1,200 = 8,800 N. CG = 20,880 / 8,800 = 2.373 m. The fuel sat aft of the CG, so burning it moved the CG forward.",
          after: "It moved forward about 3 centimeters. Small, but on some planes that crosses a limit.",
        },
      },
      {
        say: "Engineers rarely quote a CG in meters. They quote it as a percent of the mean aerodynamic chord, the MAC, measured from its leading edge.",
        board: {
          title: "CG in percent MAC",
          lines: [
            "%MAC = (x_CG − x_LEMAC) / MAC × 100",
            "LEMAC: leading edge of the MAC, from the datum",
            "airliners often fly between about 15% and 35% MAC",
            "the limits come from the flight manual, never memory",
          ],
        },
      },
      {
        solve: {
          title: "Landing CG in percent MAC",
          prompt: "For the same plane the leading edge of the MAC is 2.10 m from the datum and the MAC is 1.50 m long. Using the landing CG you just found (2.373 m), what is the CG in percent MAC?",
          answer: 18.2,
          tolerance: 0.3,
          unit: "% MAC",
          hints: [
            "Subtract the LEMAC: 2.373 − 2.10 = 0.273 m.",
            "Divide 0.273 by 1.50 and multiply by 100.",
          ],
          solution: "x_CG − x_LEMAC = 2.373 − 2.10 = 0.273 m. 0.273 / 1.50 = 0.182, so 18.2% MAC. At takeoff it was (2.40 − 2.10)/1.50 = 20% MAC.",
          after: "Twenty percent at takeoff, eighteen at landing. Both numbers go on the sheet.",
        },
      },
      {
        check: {
          ask: "A plane's fuel tanks sit ahead of its CG. As the fuel burns off, which way does the CG move?",
          replies: ["Aft, toward the tail", "Forward, toward the nose", "It does not move", "Up only, never fore or aft"],
          right: 0,
          why: "Taking weight off ahead of the CG leaves more of the remaining weight behind it, so the CG moves aft. That is why some planes have a landing CG closer to the aft limit.",
        },
      },
      {
        say: "Last-minute changes happen: a bag moved, a passenger swapped seats. You do not redo the whole table. One formula gives the shift.",
        board: {
          title: "Moving one load",
          lines: [
            "ΔCG = w × d / W",
            "w: the load moved · d: how far it moved",
            "W: the plane's total weight (it does not change)",
            "the CG moves the same way the load moved",
          ],
        },
      },
      { say: "Example: a 400 N bag goes 3.0 m forward in a 10,000 N plane. ΔCG = 400 × 3.0 / 10,000 = 0.12 m forward. Twelve centimeters, in one move." },
      {
        check: {
          ask: "A 500 N bag moves 2.0 m aft in a plane of 20,000 N. How far does the CG move, and which way?",
          replies: ["0.05 m aft", "0.05 m forward", "0.5 m aft", "1,000 m aft"],
          right: 0,
          why: "ΔCG = 500 × 2.0 / 20,000 = 0.05 m, and the CG follows the load, so aft. Forgetting to divide by the total weight gives the 1,000.",
        },
      },
      {
        say: "Now the mistakes that catch real people, so you can catch them in your own sheet.",
        board: {
          title: "Mistakes on a load sheet",
          lines: [
            "Checking takeoff and forgetting landing",
            "Mixing kilograms and newtons in one column",
            "Arms from two different datums",
            "Using %MAC from the chord's tip, not its leading edge",
          ],
        },
      },
      { say: "A quick check on every answer: the new CG must lie between the old CG and the arm of the thing you added or took away. If not, a sign is wrong." },
      { say: "Try it on the example: the CG went from 2.40 to 2.373, and the fuel sat at 2.60. The new CG moved away from 2.60, as it should." },
      { say: "And the limits move too. Many planes have a forward limit that slides aft at higher weights. Read it off the envelope chart at your weight." },
      { say: "Last habit: write the units in every column. A load sheet in mixed pounds and newtons has caused real incidents, and it costs nothing to label." },
      {
        explain: {
          ask: "In your own words: why must a pilot check the CG at landing as well as at takeoff?",
          look: ["fuel", "burn", "moves", "limits"],
          model: "Fuel has its own arm, so burning it changes both the weight and the moment. The CG moves during the flight, and it must stay inside the forward and aft limits at landing as well as at takeoff.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Fuel burn changes the moment and the weight, so the CG moves during a flight. Check takeoff and landing.",
      "%MAC = (x_CG − x_LEMAC)/MAC × 100. Limits come from the flight manual.",
      "Moving one load shifts the CG by ΔCG = w·d/W, in the direction the load moved.",
      "The new CG always lies between the old CG and the arm of what was added or removed.",
    ],
    words: [
      { term: "mean aerodynamic chord", means: "MAC, the average chord of a wing, used as the yardstick for CG positions" },
      { term: "LEMAC", means: "the leading edge of the mean aerodynamic chord, measured from the datum" },
      { term: "datum", means: "the fixed reference line all arms are measured from" },
      { term: "arm", means: "the distance from the datum to where a weight acts" },
      { term: "CG envelope", means: "the chart of allowed CG positions at each weight" },
    ],
    homework: {
      deed: "Check a light plane's CG at takeoff and at landing",
      how: "1. Use the weight and balance numbers from your lesson-one homework, or a sample sheet in the FAA's Aircraft Weight and Balance Handbook. 2. Add a fuel load and its arm. 3. Find the takeoff CG. 4. Take out the fuel for a two-hour flight and find the landing CG. 5. Mark both on the plane's CG envelope and write one line on which way it moved and why.",
      link: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "aero303-6",
    title: "Measuring damping from a recording",
    minutes: 14,
    goals: [
      "Read the period and the peaks of an oscillation from a time history",
      "Find the damping ratio from two successive peaks",
      "Check the result with the time to half amplitude",
    ],
    steps: [
      {
        say: "Today you measure a mode instead of being told its numbers. Flight test engineers do exactly this with every new airplane.",
        board: {
          title: "AERO 303 · Lesson 6: Damping from a recording",
          lines: [
            "A time history: angle against time",
            "The period: peak to the next peak",
            "The log decrement and the damping ratio",
            "Checking it with the time to half",
          ],
        },
      },
      { say: "In lesson two you met ζ and ω_n. A recording hands you neither. It hands you a wiggly line. Two readings off it are enough." },
      { say: "Flight test engineers call that wiggly line a time history. It comes from the plane's instruments, logged many times a second." },
      {
        say: "First, the damped period T_d: the time from one peak to the next peak on the same side. Not peak to trough, which is only half a cycle.",
        board: {
          title: "Reading the line",
          lines: [
            "T_d: peak to the next peak on the SAME side",
            "ω_d = 2π / T_d   (rad/s)",
            "x₁, x₂: the heights of two successive peaks",
            "measure from the trim value, not from zero",
          ],
        },
      },
      {
        say: "Second, how much each cycle shrinks. The natural log of the ratio of two peaks is the log decrement, δ. From it comes ζ.",
        board: {
          title: "The log decrement",
          lines: [
            "δ = ln(x₁ / x₂)",
            "ζ = δ / √(4π² + δ²)",
            "for small damping: ζ ≈ δ / 2π",
            "ω_n = ω_d / √(1 − ζ²)",
          ],
        },
      },
      { say: "Here is one worked. Peaks of 5.0° then 2.5°: the ratio is 2, δ = ln 2 = 0.693, and ζ = 0.693 / 6.32 = 0.11. Lightly damped." },
      {
        solve: {
          title: "Damping of a Dutch roll",
          prompt: "A recorded Dutch roll shows a yaw peak of 4.0° and, one full cycle later, a peak of 2.0°, both measured from trim. Find the damping ratio ζ with `δ = ln(x₁/x₂)` and `ζ = δ / √(4π² + δ²)`.",
          answer: 0.11,
          tolerance: 0.004,
          hints: [
            "δ = ln(4.0 / 2.0) = ln 2 = 0.693.",
            "4π² = 39.48. Add δ² = 0.48, take the root (6.32) and divide 0.693 by it.",
          ],
          solution: "δ = ln 2 = 0.693. √(39.48 + 0.48) = √39.96 = 6.32. ζ = 0.693 / 6.32 = 0.110.",
          after: "Zeta of 0.11. That wag would bother passengers, which is why airliners have yaw dampers.",
        },
      },
      {
        lab: {
          title: "Kicking the rudder in the simulator",
          at: 1,
          intro: "Come over to the wing models. Ibrahim's simulator flies a light twin, with its yaw damper off. We will kick the rudder and record what follows.",
          steps: [
            { do: "Trim straight and level at 120 knots", see: "The yaw trace is a flat line at zero. Everything we measure next is measured from this line." },
            { do: "Give a sharp rudder doublet: right, left, center", see: "The nose swings, the wings rock, and the trace rings: peaks every 3.0 seconds, shrinking slowly. A classic Dutch roll." },
            {
              do: "Read the first two right-hand peaks",
              ask: "They read 6.0° and 3.0°, three seconds apart. What is the damped period?",
              replies: ["3.0 s", "1.5 s", "6.0 s"],
              right: 0,
              why: "The period is peak to the next peak on the same side, 3.0 s. Peak to trough would give 1.5 s, a common slip.",
            },
            {
              do: "Switch the yaw damper on and kick again",
              ask: "What should the new trace look like?",
              replies: ["It dies out within about one cycle", "It rings longer than before", "It never starts at all"],
              right: 0,
              why: "The damper moves the rudder against the yaw rate, adding damping. The same kick now fades in about a cycle, with ζ several times higher.",
            },
          ],
          record: "Sketch the two traces, damper off and on, and write the period and the peak ratio of each.",
          after: "Peaks halving each cycle is the same ζ = 0.11 you just found. You measured a mode.",
        },
      },
      {
        solve: {
          title: "Check: time to half",
          prompt: "That Dutch roll has ζ = 0.11 and a damped period of 3.0 s. Find ω_d = 2π/T_d, then ω_n = ω_d/√(1 − ζ²), then the time to half amplitude `t½ = 0.693/(ζ ω_n)`, in seconds.",
          answer: 3.0,
          tolerance: 0.1,
          unit: "s",
          hints: [
            "ω_d = 2π / 3.0 = 2.094 rad/s. √(1 − 0.0121) = 0.994, so ω_n = 2.107 rad/s.",
            "ζ ω_n = 0.11 × 2.107 = 0.232. Divide 0.693 by it.",
          ],
          solution: "ω_d = 2.094 rad/s, ω_n = 2.094 / 0.994 = 2.107 rad/s. ζ ω_n = 0.232 per second. t½ = 0.693 / 0.232 = 3.0 s — one period, which agrees: the peaks halved each cycle.",
          after: "Two routes, one answer. When your checks agree, trust the number.",
        },
      },
      {
        check: {
          ask: "A student reads 4.0° and 2.0° from a peak and the very next trough, half a cycle apart, and finds ζ = 0.11. What is wrong?",
          replies: [
            "Nothing: any two peaks will do",
            "That ratio is per half cycle, so the real damping is higher",
            "He should have used degrees, not radians",
            "Troughs always give the exact answer",
          ],
          right: 1,
          why: "δ is defined over one full cycle. A halving every half cycle means a quartering every full cycle: δ = ln 4, and ζ is about 0.22, twice what he wrote.",
        },
      },
      {
        say: "The mistakes, as always, have faces you can learn.",
        board: {
          title: "Mistakes reading a mode",
          lines: [
            "Peak to trough taken as a full period",
            "Peaks measured from zero, not from trim",
            "log base 10 instead of the natural log",
            "A noisy first peak, still mixed with the input",
          ],
        },
      },
      { say: "That last one matters. Skip the first peak after the kick: your input is still in it. Use the second and third, where the airplane rings freely." },
      { say: "With several cycles, use the first and the nth peak: δ = ln(x₁/x_{n+1}) / n. Averaging over more cycles beats noise." },
      { say: "Sanity check: real aircraft modes run from about ζ = 0.05, a lazy phugoid, to near 1 for a well-damped short period. A ζ of 3 means a slip." },
      { say: "And ζ never needs units. It is a pure ratio, the same in degrees or radians, because δ is the log of one angle over another." },
      {
        check: {
          ask: "Peaks are 8°, 4°, 2° and 1°, each one cycle after the last. Using the first and the last, what is δ?",
          replies: ["ln 8 ÷ 3 = 0.693", "ln 8 = 2.08", "ln 2 ÷ 3 = 0.23", "8 ÷ 1 = 8"],
          right: 0,
          why: "Three cycles pass between 8° and 1°, so δ = ln(8/1) / 3 = 2.079 / 3 = 0.693, the same as ln 2 per cycle. Without dividing by three you get three cycles' worth.",
        },
      },
      { say: "This is the whole of a handling-qualities flight test in miniature: kick it, record it, read two peaks, and compare ζ with the requirement." },
      {
        note: {
          prompt: "Write the five steps to get ζ from a recording, in your own words, as a checklist you could tape to a desk.",
          example: "1. Trim. 2. Kick. 3. Skip the first peak. 4. Read two peaks a cycle apart, from trim. 5. δ = ln ratio, ζ = δ/√(4π²+δ²).",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "The damped period is peak to the next peak on the same side. ω_d = 2π/T_d.",
      "The log decrement δ = ln(x₁/x₂) over one cycle gives ζ = δ/√(4π² + δ²).",
      "Measure from trim, skip the first peak, and average over several cycles.",
      "Check ζ with the time to half: t½ = 0.693/(ζ ω_n) should match what the trace shows.",
    ],
    words: [
      { term: "time history", means: "a recording of a quantity, such as yaw angle, against time" },
      { term: "damped period", means: "T_d, the time from one peak to the next peak on the same side" },
      { term: "log decrement", means: "δ, the natural log of the ratio of two peaks one cycle apart" },
      { term: "doublet", means: "a sharp control input one way, then the other, then back to center, used to excite a mode" },
      { term: "yaw damper", means: "a system that moves the rudder against the yaw rate to damp the Dutch roll" },
    ],
    homework: {
      deed: "Measure the damping of a pendulum from a phone video",
      how: "1. Tie a small weight (a few keys) to a string about 1 m long and hang it from a door frame. 2. Put a ruler behind it and film it in slow motion as it swings from a 20 cm pull. 3. Step through the video and write the time and the height of five successive peaks on one side. 4. Find the period, δ and ζ. 5. Write one line on why a pendulum's ζ is so much smaller than a plane's.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "aero303-7",
    title: "Engine numbers: cycle, efficiency and fuel flow",
    minutes: 13,
    goals: [
      "Find the ideal thermal efficiency of a jet cycle from its pressure ratio",
      "Find propulsive efficiency from flight and exhaust speeds",
      "Turn a TSFC and a thrust into a fuel flow per hour",
    ],
    steps: [
      {
        say: "Lesson three gave you the thrust equation and the turbofan. Today we put numbers to how well an engine turns fuel into push.",
        board: {
          title: "AERO 303 · Lesson 7: Engine numbers",
          lines: [
            "Thermal efficiency: fuel into jet energy",
            "Propulsive efficiency: jet energy into thrust work",
            "Overall efficiency is the two multiplied",
            "TSFC and the fuel flow",
          ],
        },
      },
      { say: "Two questions decide an engine's fuel bill. How much of the fuel's heat ends up as jet energy? And how much of that jet energy pushes the plane?" },
      {
        say: "The first is the thermal efficiency. For the ideal Brayton cycle it depends only on the overall pressure ratio, π.",
        board: {
          title: "Ideal Brayton cycle",
          lines: [
            "η_th = 1 − 1 / π^((γ−1)/γ)",
            "air: γ = 1.4, so the power is 0.2857",
            "higher pressure ratio, higher efficiency",
            "real engines reach less: losses in every part",
          ],
        },
      },
      { say: "Worked: π = 10. 10 to the 0.2857 is 1.93, so η_th = 1 − 1/1.93 = 0.48. An old turbojet. Modern turbofans run π near 40 and more." },
      { say: "Notice the shape: each doubling of the pressure ratio buys less than the last. Past 50 or so, the hot parts get too hot for the gain." },
      {
        solve: {
          title: "Thermal efficiency at π = 30",
          prompt: "An engine has an overall pressure ratio of 30. Taking air with γ = 1.4, what is its ideal Brayton thermal efficiency, in percent? Use `η_th = 1 − 1/π^0.2857`.",
          answer: 62.2,
          tolerance: 0.5,
          unit: "%",
          hints: [
            "30^0.2857: ln 30 = 3.401, times 0.2857 = 0.972, and e^0.972 = 2.643.",
            "1 / 2.643 = 0.378. Take it from 1.",
          ],
          solution: "30^0.2857 = 2.643. 1/2.643 = 0.378. η_th = 1 − 0.378 = 0.622, so 62.2%. A real engine at π = 30 gets well below this, because no compressor or turbine is perfect.",
          after: "Sixty-two percent is the ceiling. The engineers' job is getting as close to it as metal allows.",
        },
      },
      {
        say: "The second question is the propulsive efficiency. You met it in lesson three: throw a lot of air a little faster, not a little air much faster.",
        board: {
          title: "Propulsive efficiency",
          lines: [
            "η_p = 2 / (1 + V_e / V₀)",
            "V₀: flight speed · V_e: jet speed",
            "V_e close to V₀: η_p close to 1, but little thrust",
            "high bypass: more air, slower jet, higher η_p",
          ],
        },
      },
      {
        check: {
          ask: "A plane flies at 250 m/s and its engine's mixed jet leaves at 350 m/s. What is the propulsive efficiency?",
          replies: ["83%", "71%", "60%", "100%"],
          right: 0,
          why: "η_p = 2/(1 + 350/250) = 2/2.4 = 0.833. The jet is only 40% faster than the flight, so little energy is wasted in the wake.",
        },
      },
      { say: "Multiply them for the overall efficiency. A modern turbofan in cruise reaches about 35 to 40 percent. That is very good for a heat engine." },
      {
        say: "Airlines speak in a simpler number: thrust-specific fuel consumption, TSFC. It is the fuel burned per second for each unit of thrust.",
        board: {
          title: "TSFC and fuel flow",
          lines: [
            "TSFC = fuel flow / thrust",
            "SI: grams per kilonewton per second, g/(kN·s)",
            "modern turbofan in cruise: roughly 14–16 g/(kN·s)",
            "fuel flow = TSFC × thrust",
          ],
        },
      },
      {
        solve: {
          title: "Fuel burned in an hour",
          prompt: "In cruise, one engine makes 25 kN of thrust with a TSFC of 15 g/(kN·s). How many kilograms of fuel does it burn in one hour?",
          answer: 1350,
          tolerance: 10,
          unit: "kg",
          hints: [
            "Fuel flow = 15 × 25 = 375 g/s = 0.375 kg/s.",
            "An hour is 3,600 s. Multiply.",
          ],
          solution: "Fuel flow = 15 g/(kN·s) × 25 kN = 375 g/s = 0.375 kg/s. × 3,600 s = 1,350 kg in an hour, for one engine.",
          after: "A twin burns twice that. Now you can see why one percent of TSFC is worth millions to an airline.",
        },
      },
      {
        check: {
          ask: "Engine A has a TSFC of 14 g/(kN·s) and engine B 16, at the same thrust. Which burns less fuel, and by about how much?",
          replies: ["A, by about 12 percent", "B, because its number is higher", "A, by about 2 percent", "They burn the same"],
          right: 0,
          why: "Lower TSFC means less fuel per unit of thrust. (16 − 14)/16 = 12.5%, so A burns about an eighth less. The 2 is the gap in units, not the percent.",
        },
      },
      {
        say: "The traps in engine sums are mostly units.",
        board: {
          title: "Mistakes with engine numbers",
          lines: [
            "Pressure ratio as a percent, or γ as 1.4 in the power",
            "TSFC in lb/(lbf·h) mixed with SI thrust",
            "Grams per second left unconverted to kg per hour",
            "η_p from V₀/V_e instead of V_e/V₀",
          ],
        },
      },
      { say: "Imperial TSFC is common in the U.S.: pounds of fuel per pound of thrust per hour. Multiply lb/(lbf·h) by 28.3 to get g/(kN·s)." },
      { say: "Example: an old figure of 0.55 lb/(lbf·h) is 0.55 × 28.3 = 15.6 g/(kN·s). Same engine, two languages." },
      { say: "Sanity checks: η_th between 0.3 and 0.7, η_p between 0.5 and 0.95, and cruise TSFC near 15 g/(kN·s). Outside those, look for a slip." },
      {
        explain: {
          ask: "In your own words: why do both a high pressure ratio and a high bypass ratio cut an airliner's fuel burn?",
          look: ["thermal", "propulsive", "pressure", "bypass"],
          model: "A higher pressure ratio raises the thermal efficiency, so more of the fuel's heat becomes jet energy. A higher bypass ratio moves more air at a lower jet speed, which raises the propulsive efficiency. Their product, the overall efficiency, sets the fuel burn.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Ideal thermal efficiency η_th = 1 − 1/π^0.2857 rises with the overall pressure ratio.",
      "Propulsive efficiency η_p = 2/(1 + V_e/V₀) rises as the jet speed comes down toward flight speed.",
      "Overall efficiency is η_th × η_p, around 35–40% for a modern turbofan in cruise.",
      "Fuel flow = TSFC × thrust. Watch the units: g/s to kg/h, and lb/(lbf·h) × 28.3 = g/(kN·s).",
    ],
    words: [
      { term: "overall pressure ratio", means: "the pressure at the compressor's exit divided by the pressure at the engine's inlet" },
      { term: "Brayton cycle", means: "the gas-turbine cycle: compress, burn at constant pressure, expand, exhaust" },
      { term: "thermal efficiency", means: "the share of the fuel's heat that becomes useful jet energy" },
      { term: "overall efficiency", means: "thermal times propulsive efficiency: fuel energy to thrust work" },
      { term: "TSFC", means: "thrust-specific fuel consumption, the fuel flow for each unit of thrust" },
    ],
    homework: {
      deed: "Compare two real jet engines' cycle efficiency on paper",
      how: "1. Look up the overall pressure ratio and bypass ratio of an old engine (the Pratt & Whitney JT8D) and a new one (the CFM LEAP-1A) in an encyclopedia or the makers' pages. 2. Work out the ideal Brayton efficiency of each. 3. Write three lines on why the newer engine burns less fuel, naming both efficiencies. Keep the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "aero303-8",
    title: "Staging and a launch delta-v budget",
    minutes: 13,
    goals: [
      "Add the Δv of two rocket stages",
      "Compare a rocket's Δv with what reaching low orbit really takes",
      "Find the propellant needed for a single burn",
    ],
    steps: [
      {
        say: "Last practice lesson. You know the rocket equation from lesson three. Today we use it the way launch engineers do: stage by stage.",
        board: {
          title: "AERO 303 · Lesson 8: Staging and Δv budgets",
          lines: [
            "Why rockets drop their empty tanks",
            "Δv of a two-stage rocket",
            "What low orbit really costs",
            "Propellant for one burn",
          ],
        },
      },
      { say: "A single stage drags its big empty tanks all the way up. Every kilogram of dead tank lowers the mass ratio. So we throw tanks away as they empty." },
      {
        say: "Each stage gets its own rocket equation, with the stages above it counted as part of its payload. Then the Δv's simply add.",
        board: {
          title: "Δv of a staged rocket",
          lines: [
            "Δv_i = Isp_i × g₀ × ln(m₀ᵢ / m_fᵢ)",
            "m₀ᵢ: stage i full, plus everything above it",
            "m_fᵢ: stage i burned out, plus everything above it",
            "Δv_total = Δv₁ + Δv₂ + …",
          ],
        },
      },
      {
        solve: {
          title: "Δv of a two-stage rocket",
          prompt: "Stage 1 has Isp = 290 s and a mass ratio of 3.5. Stage 2 has Isp = 340 s and a mass ratio of 4.0 (each ratio already counts the stages above). With g₀ = 9.81 m/s², what is the rocket's total ideal Δv, in m/s?",
          answer: 8188,
          tolerance: 40,
          unit: "m/s",
          hints: [
            "Stage 1: 290 × 9.81 × ln 3.5 = 2,845 × 1.253 = 3,564 m/s.",
            "Stage 2: 340 × 9.81 × ln 4 = 3,335 × 1.386 = 4,624 m/s. Add them.",
          ],
          solution: "Δv₁ = 290 × 9.81 × ln 3.5 = 3,564 m/s. Δv₂ = 340 × 9.81 × ln 4 = 4,624 m/s. Total = 8,188 m/s.",
          after: "About 8.2 kilometers a second. Orbital speed is 7.8. Enough? Not quite. Let's see why.",
        },
      },
      {
        say: "Reaching low Earth orbit takes about 7.8 km/s of speed, but you pay more than that. Gravity pulls on you as you climb, and air drags.",
        board: {
          title: "What LEO really costs",
          lines: [
            "orbital speed at 200 km: about 7.8 km/s",
            "gravity losses: about 1–1.5 km/s",
            "drag and steering losses: a few hundred m/s",
            "budget: about 9.3–10 km/s to reach LEO",
          ],
        },
      },
      {
        check: {
          ask: "So the rocket you just sized, with 8.2 km/s of ideal Δv, tries to reach low orbit. What happens?",
          replies: ["It falls short", "It reaches orbit with plenty to spare", "It escapes Earth entirely", "It reaches orbit exactly"],
          right: 0,
          why: "With gravity and drag losses, low orbit needs about 9.3 km/s or more. 8.2 km/s leaves it about a kilometer a second short, so it falls back.",
        },
      },
      { say: "One gift helps. Earth spins east. At the equator the ground moves at 465 m/s, so launching east starts you with that speed for free." },
      { say: "From Cape Canaveral, at 28.5° north, the gift is 465 × cos 28.5° = about 409 m/s. That is one reason launch sites face east over water." },
      { say: "Over water, too, because a falling first stage must land somewhere empty. Safety drives the map as much as physics does." },
      {
        check: {
          ask: "A rocket launches west instead of east from the equator. Compared with an eastward launch, how much more Δv does it need, roughly?",
          replies: ["About 930 m/s more", "About 465 m/s more", "The same", "About 465 m/s less"],
          right: 0,
          why: "East, the ground gives +465 m/s. West, you must first cancel that 465 and then build the full speed the other way: 2 × 465 = 930 m/s worse.",
        },
      },
      {
        say: "Once in orbit, the question turns around: how much propellant does one burn take? Turn the rocket equation inside out.",
        board: {
          title: "Propellant for one burn",
          lines: [
            "m₀ = m_f × e^(Δv / (Isp g₀))",
            "propellant = m₀ − m_f",
            "m_f: what is left after the burn",
            "every burn after it makes the vehicle lighter",
          ],
        },
      },
      {
        solve: {
          title: "Propellant for a transfer burn",
          prompt: "An upper stage must give 1,500 m/s. Its engine has Isp = 320 s, and after the burn it will have 1,000 kg left. How many kilograms of propellant does the burn use? Use `m₀ = m_f · e^(Δv/(Isp·g₀))` with g₀ = 9.81.",
          answer: 613,
          tolerance: 4,
          unit: "kg",
          hints: [
            "Isp × g₀ = 320 × 9.81 = 3,139 m/s. 1,500 / 3,139 = 0.478.",
            "e^0.478 = 1.613, so m₀ = 1,613 kg. Subtract the 1,000 kg left.",
          ],
          solution: "Δv/(Isp g₀) = 1,500 / 3,139 = 0.478. e^0.478 = 1.613. m₀ = 1,613 kg. Propellant = 1,613 − 1,000 = 613 kg.",
          after: "More than half the dry mass in propellant, for one burn. Δv is expensive.",
        },
      },
      {
        say: "Mistakes that sink budgets:",
        board: {
          title: "Mistakes in a Δv budget",
          lines: [
            "Forgetting the stages above in each mass ratio",
            "Adding mass ratios instead of Δv's",
            "Forgetting gravity and drag losses",
            "No margin: real budgets carry 5–10 percent spare",
          ],
        },
      },
      { say: "Check: the stages' Δv's add, but their mass ratios multiply. Two stages of ratio 3 and 4 equal one impossible stage of ratio 12." },
      { say: "That is the real reason for staging: a single stage with a mass ratio of 12 would need tanks almost weightless. Two modest stages do the same job." },
      { say: "Real launchers stop at two or three stages. Each stage adds engines, plumbing and a separation that can fail, so more is not always better." },
      {
        explain: {
          ask: "In your own words: why does dropping an empty stage let a rocket reach a higher speed than one stage with the same propellant?",
          look: ["dead mass", "tank", "mass ratio", "Δv"],
          model: "An empty stage is dead mass. If the rocket keeps carrying it, every later kilogram of propellant must push it too, which lowers the mass ratio. Dropping it makes the next stage's mass ratio higher, so the total Δv is larger.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Each stage gets its own rocket equation, counting the stages above. The stages' Δv's add.",
      "Reaching low orbit needs about 7.8 km/s plus 1.5–2 km/s of losses: about 9.3–10 km/s.",
      "Launching east borrows Earth's spin: about 409 m/s from Cape Canaveral.",
      "Propellant for a burn: m₀ = m_f e^(Δv/(Isp g₀)), and propellant = m₀ − m_f.",
    ],
    words: [
      { term: "staging", means: "dropping a rocket's empty tanks and engines so the rest has a better mass ratio" },
      { term: "gravity loss", means: "the Δv spent holding the rocket up against gravity during the climb" },
      { term: "low Earth orbit", means: "LEO, an orbit from roughly 160 to 2,000 km up" },
      { term: "Δv budget", means: "a table of every maneuver's Δv, with losses and a margin, that the vehicle must deliver" },
      { term: "margin", means: "spare Δv or propellant kept for the unexpected" },
    ],
    homework: {
      deed: "Work out a real launcher's ideal delta-v, stage by stage",
      how: "1. Pick a real two-stage launcher, such as the Falcon 9, and find each stage's propellant mass, dry mass and Isp in an encyclopedia page. 2. Choose a payload. 3. Find each stage's mass ratio, counting the stage above. 4. Work out each stage's Δv and the total. 5. Compare it with the 9.3–10 km/s low orbit needs, and write one line on the gap.",
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "aero303-9",
    title: "On the job: the load sheet for a regional flight",
    minutes: 14,
    goals: [
      "Check a load sheet's CG in percent MAC against its limits",
      "Correct a CG that sits too far aft by moving cargo",
      "Tell the crew what you found in a short, clear message",
    ],
    steps: [
      {
        say: "Unit three is the work as it is paid for. First case: you are the load planner for a regional airline, and a flight leaves in forty minutes.",
        board: {
          title: "AERO 303 · Lesson 9: The load sheet",
          lines: [
            "Who does weight and balance at an airline",
            "The load sheet and its limits",
            "Fixing an aft CG",
            "Telling the captain",
          ],
        },
      },
      { say: "At an airline, weight and balance is a team's daily job: load planners or dispatchers make the sheet, and the captain checks and signs it." },
      {
        say: "The tools are ordinary: a load planning program or a spreadsheet, the flight manual's CG envelope, and a paper or electronic load sheet.",
        board: {
          title: "The tools of the trade",
          lines: [
            "the airplane's flight manual: weights, arms, CG limits",
            "a load planning program, or a checked spreadsheet",
            "the load sheet: signed by the planner and the captain",
            "in the U.S.: FAA Advisory Circular 120-27 for airlines",
          ],
        },
      },
      { say: "Passengers are not weighed one by one. Airlines use standard average weights, or averages from their own survey, as the FAA's circular allows." },
      { say: "Those averages matter. In 2003 a Beech 1900D crashed on takeoff at Charlotte. The CG was aft of its limit, partly because the averages were too low." },
      { say: "Misrigged elevator cables made it worse. Afterward the FAA raised the standard weights. That is the ethics of this job: the numbers are lives." },
      {
        say: "Today's sheet: the plane weighs 60,000 N loaded, and the moments add to 361,800 N·m. LEMAC is at 5.40 m, and the MAC is 2.10 m long.",
        board: {
          title: "Today's flight",
          lines: [
            "W = 60,000 N · Σ moments = 361,800 N·m",
            "LEMAC = 5.40 m · MAC = 2.10 m",
            "CG limits: 15% to 28% MAC at this weight",
            "aft hold at 9.0 m · forward hold at 3.0 m",
          ],
        },
      },
      {
        solve: {
          title: "Where is the CG?",
          prompt: "From the board: W = 60,000 N, total moment 361,800 N·m, LEMAC 5.40 m and MAC 2.10 m. What is the CG in percent MAC?",
          answer: 30,
          tolerance: 0.3,
          unit: "% MAC",
          hints: [
            "CG = 361,800 / 60,000 = 6.03 m from the datum.",
            "(6.03 − 5.40) / 2.10 = 0.30. Make it a percent.",
          ],
          solution: "CG = 361,800 / 60,000 = 6.03 m. %MAC = (6.03 − 5.40) / 2.10 × 100 = 30%. The aft limit is 28%, so this flight cannot go as loaded.",
          after: "Thirty percent, and the limit is twenty-eight. Out of limits. Now we fix it.",
        },
      },
      {
        check: {
          ask: "The CG is 2% MAC behind the aft limit. What should the load planner do?",
          replies: [
            "Move cargo or bags forward, then recheck",
            "Send it anyway: 2% is close enough",
            "Round the CG to 28% on the sheet",
            "Ask the passengers to lean forward",
          ],
          right: 0,
          why: "The fix is real weight moved forward, then a new sheet. Rounding or ignoring it is falsifying a safety record, which ends careers and, worse, can end flights.",
        },
      },
      {
        solve: {
          title: "Moving bags to the forward hold",
          prompt: "Four bags, 800 N in all, are moved from the aft hold (9.0 m) to the forward hold (3.0 m). The plane still weighs 60,000 N, with its CG at 6.03 m. What is the new CG in percent MAC? (LEMAC 5.40 m, MAC 2.10 m.)",
          answer: 26.2,
          tolerance: 0.3,
          unit: "% MAC",
          hints: [
            "ΔCG = w × d / W = 800 × 6.0 / 60,000 = 0.08 m forward.",
            "New CG = 6.03 − 0.08 = 5.95 m. Then (5.95 − 5.40) / 2.10.",
          ],
          solution: "ΔCG = 800 × 6.0 / 60,000 = 0.08 m forward. New CG = 5.95 m. %MAC = (5.95 − 5.40) / 2.10 × 100 = 26.2%, inside the 15–28% limits.",
          after: "Twenty-six point two. Inside. Now it has to be written down and told.",
        },
      },
      { say: "Any change after the sheet is made is a last-minute change, an LMC." },
      { say: "The airline's manual says how big a change may be noted by hand, and when a whole new sheet is needed." },
      {
        say: "Then you tell the captain. A good message to a crew is short and has four parts, in this order.",
        board: {
          title: "A message to the crew",
          lines: [
            "what you found (the number and the limit)",
            "what you did about it",
            "where it stands now",
            "what, if anything, they must do",
          ],
        },
      },
      {
        code: {
          title: "A note to the captain",
          kind: "write",
          prompt: "Write the captain a short message about today's flight: the CG you found, the limit, the bags you moved, and the new CG. Use real numbers.",
          starter: "",
          tests: [
            { name: "40 to 110 words", words: [40, 110] },
            { name: "3 to 7 sentences", sentences: [3, 7] },
            { name: "gives a CG in percent MAC", uses: "%\\s*MAC|percent MAC", flags: "i" },
            { name: "names the aft limit", uses: "aft limit|limit", flags: "i" },
            { name: "says what was moved", uses: "bag|cargo|hold", flags: "i" },
            { name: "uses real numbers", count: "\\d+(\\.\\d+)?", min: 3 },
          ],
          hints: [
            "Open with the finding: the CG as loaded, and the limit it broke.",
            "Then the fix and the result: 800 N of bags moved from the aft hold to the forward hold, new CG 26.2% MAC, inside the 15–28% limits.",
          ],
          solution: "Captain, as first loaded the CG was 30% MAC, behind the 28% aft limit. We moved four bags, 800 N in all, from the aft hold to the forward hold. The new CG is 26.2% MAC, inside the 15% to 28% limits. The revised load sheet is in your folder for signature.",
          review: "Is it short, in the order found, done, now, action? Are the numbers right, and does it hide nothing?",
          after: "That is what a captain wants: the problem, the fix and the number, in four sentences.",
        },
      },
      { say: "Now write it. Picture a captain with two minutes, a checklist and a cold cup of coffee. Every word must earn its place." },
      { say: "Notice what that note did not do. It did not bury the bad number. Crews trust the planners who tell them plainly, and they are right to." },
      {
        check: {
          ask: "Which message to a busy captain is best?",
          replies: [
            "Loaded CG 30%, aft limit 28%. Moved 800 N forward. Now 26.2%. New sheet attached.",
            "There was a small issue with the balance but it has been taken care of.",
            "Please see the attached sheet for details.",
            "CG fine.",
          ],
          right: 0,
          why: "It gives the finding, the fix, the result and the action, with numbers. The others hide the facts the captain needs to check your work.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is honest weight and balance an ethical duty, and not just paperwork?",
          look: ["limit", "aft", "stable", "lives"],
          model: "A CG outside its limits can make a plane unstable or uncontrollable, especially aft. If a planner rounds a number or skips a check, the crew flies a plane they think is safe and is not. The sheet is a promise about lives.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Airline weight and balance uses the flight manual's limits, a load planning program and a signed load sheet.",
      "Standard average weights stand in for weighing people; in the U.S. FAA Advisory Circular 120-27 governs them.",
      "An out-of-limits CG is fixed by moving or removing real weight, then rechecked. Never by rounding.",
      "Tell the crew: what you found, what you did, where it stands, what they must do.",
    ],
    words: [
      { term: "load sheet", means: "the document giving a flight's weights and CG, signed before departure" },
      { term: "load planner", means: "the person who plans where passengers, bags and cargo go and checks the balance" },
      { term: "standard average weight", means: "an approved average weight used for each passenger and bag instead of weighing them" },
      { term: "last-minute change", means: "a change to the load after the sheet was made, handled by the airline's rules" },
      { term: "flight manual", means: "the approved book of an aircraft's limits and procedures" },
    ],
    homework: {
      deed: "Make a load sheet and write a crew note for it",
      how: "1. Take the light plane from your earlier homework, or the one in the FAA's Weight and Balance Handbook. 2. Choose a load that puts the CG past the aft limit. 3. Fix it by moving one item forward, using ΔCG = w·d/W. 4. Lay out a one-page load sheet before and after. 5. Under it, write the four-sentence note you would send a captain. Keep the page.",
      link: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "aero303-10",
    title: "On the job: a handling-qualities flight test",
    minutes: 14,
    goals: [
      "Lay out a flight test card with a build-up and stop rules",
      "Find a short-period damping ratio from a test recording",
      "Rate handling on the Cooper-Harper scale and report the result",
    ],
    steps: [
      {
        say: "Second case: you are a flight test engineer. A company's new light jet needs its pitch handling checked before it can be certified.",
        board: {
          title: "AERO 303 · Lesson 10: A flight test",
          lines: [
            "The test card and the build-up",
            "The doublet and the recording",
            "Short-period damping against the standard",
            "The pilot's rating: Cooper-Harper",
          ],
        },
      },
      { say: "Flight test is the most careful job in aviation. Every test is planned on the ground, rehearsed in a simulator, and flown off a card." },
      {
        say: "The card lists each test point and the rules for stopping. Before any card, a test hazard analysis lists what could go wrong and how to prevent it.",
        board: {
          title: "A test card",
          lines: [
            "test point: speed, altitude, configuration",
            "the input: e.g. elevator doublet, 1 second each way",
            "what to record, and the safe limits",
            "knock-it-off: stop at once if a limit is reached",
            "build-up: start mild and safe, step toward the edge",
          ],
        },
      },
      { say: "Build-up is the heart of it. You never start at the hardest point." },
      { say: "A mild point and a small input first, then a little more, reading the data each time." },
      {
        check: {
          ask: "A test pilot wants to check pitch handling at the edge of the envelope. Where does the test plan start?",
          replies: [
            "At a safe, mild point, building up step by step",
            "At the edge, to save time",
            "Wherever the pilot feels like that day",
            "At the edge, but with a bigger input",
          ],
          right: 0,
          why: "A build-up approach starts where surprises are survivable and approaches the edge in steps, checking the data at each. Surprises found early are cheap.",
        },
      },
      {
        say: "The pitch mode we care about is the short period: the quick bob of the nose from lesson two. It must be well damped, or the plane feels twitchy.",
        board: {
          title: "Short-period damping: what is wanted",
          lines: [
            "military standard MIL-STD-1797: ζ_sp about 0.35 or more",
            "  for the best rating in most flight phases",
            "civil rules (FAA Part 23/25): no dangerous tendencies",
            "a lightly damped short period: the pilot overcontrols",
          ],
        },
      },
      {
        lab: {
          title: "Flying the test card in the simulator",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has the light jet in the simulator, set to the first test point. You call the card; he flies it.",
          steps: [
            { do: "Read the test point aloud", see: "Ibrahim confirms: 200 knots, 10,000 feet, flaps up, trimmed. The data recorder shows pitch rate, a flat line at zero." },
            { do: "Call the doublet: nose up, nose down, release", see: "The pitch rate swings, then rings: a peak of 6.0°/s, then 1.5°/s one cycle later, gone in about two seconds." },
            {
              do: "Work out the ratio of the two peaks",
              ask: "The peaks are 6.0 and 1.5 one cycle apart. What is δ?",
              replies: ["ln 4 = 1.39", "ln 2 = 0.69", "4.5"],
              right: 0,
              why: "δ = ln(6.0 / 1.5) = ln 4 = 1.39. The 4.5 is the difference, not the ratio, and δ is always a log of a ratio.",
            },
            {
              do: "Ask the pilot for a rating",
              ask: "Ibrahim says: 'Fair, some unpleasant deficiencies, moderate pilot compensation.' Which Cooper-Harper rating is that?",
              replies: ["4", "1", "9"],
              right: 0,
              why: "Cooper-Harper 4 is 'minor but annoying deficiencies, moderate compensation'. 1 is excellent, and 9 means intense effort just to keep control.",
            },
          ],
          record: "Write the test point, the input, the two peaks, and the pilot's comment, as a flight test engineer would log them.",
          after: "Numbers from the recorder and words from the pilot. A good report has both.",
        },
      },
      {
        solve: {
          title: "Short-period damping from the test",
          prompt: "The test recorded pitch-rate peaks of 6.0°/s and then 1.5°/s, one full cycle apart. Find the damping ratio ζ with `δ = ln(x₁/x₂)` and `ζ = δ/√(4π² + δ²)`.",
          answer: 0.215,
          tolerance: 0.006,
          hints: [
            "δ = ln(6.0 / 1.5) = ln 4 = 1.386.",
            "δ² = 1.92. √(39.48 + 1.92) = 6.43. Divide 1.386 by 6.43.",
          ],
          solution: "δ = ln 4 = 1.386. √(4π² + δ²) = √(39.48 + 1.92) = 6.43. ζ = 1.386 / 6.43 = 0.215. That is below the 0.35 wanted for the best rating.",
          after: "Zeta of 0.22. Below what the standard asks for the best handling. That goes in the report, in plain words.",
        },
      },
      {
        say: "The pilot's opinion is measured too, with the Cooper-Harper scale: a decision tree that ends in a number from 1 to 10.",
        board: {
          title: "The Cooper-Harper scale",
          lines: [
            "1–3: satisfactory as it is",
            "4–6: deficiencies that warrant improvement",
            "7–9: deficiencies that require improvement",
            "10: control will be lost: major deficiency",
          ],
        },
      },
      { say: "Numbers and ratings should tell the same story. Here they do: a light ζ of 0.22 and a rating of 4." },
      { say: "The fix is usually a pitch damper in the flight controls, or a change to the tail." },
      { say: "The ethics: a test engineer reports what the data says, even when the program is late and the boss is hoping. Safety depends on that honesty." },
      {
        check: {
          ask: "Partway through a build-up, the pitch oscillation is larger than the simulator predicted. What does the test team do?",
          replies: [
            "Knock it off, study the data, and update the plan",
            "Skip to the edge point to finish faster",
            "Keep going and fix the report later",
            "Delete the odd data point",
          ],
          right: 0,
          why: "A surprise is the reason build-up exists. Stop, understand it on the ground, and only then go on. Deleting data is never acceptable.",
        },
      },
      { say: "The report goes to the chief engineer and the certification team." },
      { say: "It says what was flown, what was found, how it compares with the requirement, and what you recommend." },
      {
        note: {
          prompt: "Write the report's key sentence for today's test: the test point, ζ, the rating, the requirement and your recommendation.",
          example: "At 200 kt and 10,000 ft the short period had ζ = 0.22 and Cooper-Harper 4, below the 0.35 wanted. Recommend a pitch damper and a retest.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Flight tests are planned with a hazard analysis, flown from a card, and built up from mild to severe.",
      "A doublet excites the short period; ζ comes from two peaks a cycle apart, as in lesson six.",
      "Cooper-Harper rates handling from 1 (excellent) to 10 (control will be lost).",
      "Report the data honestly against the requirement, with a recommendation.",
    ],
    words: [
      { term: "test card", means: "the written plan for one test: the point, the input, the limits and what to record" },
      { term: "build-up approach", means: "testing from mild, safe conditions toward the edge in small steps" },
      { term: "knock-it-off", means: "the call that stops a test at once when a limit is reached" },
      { term: "Cooper-Harper scale", means: "a 1–10 rating of an aircraft's handling, made by the test pilot" },
      { term: "handling qualities", means: "how easily and precisely a pilot can fly an aircraft for a task" },
      { term: "test hazard analysis", means: "a list of what could go wrong in a test and how each risk is reduced" },
    ],
    homework: {
      deed: "Write a test card and fly a paper plane by it",
      how: "1. Fold a paper plane. 2. Write a one-page test card: the aim (measure its glide), three build-up points (gentle toss, normal throw, firmer throw), what you will record, and the stop rules (anyone nearby, a wall too close). 3. Fly the card outdoors or in an open room, three throws a point. 4. Log the distances and one line of 'pilot comment' each. Keep the card and the log.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "aero303-11",
    title: "On the job: engines, fuel and a fleet decision",
    minutes: 13,
    goals: [
      "Explain how airlines watch their engines' health with EGT margin",
      "Work out the fuel, cost and CO₂ saved by a better engine",
      "Summarize the case for a manager in plain numbers",
    ],
    steps: [
      {
        say: "Third case: you work in an airline's powerplant engineering group. The fleet manager asks whether new engines are worth it on one route.",
        board: {
          title: "AERO 303 · Lesson 11: Engines on the job",
          lines: [
            "Watching engine health: trend monitoring",
            "EGT margin and the shop visit",
            "Fuel, cost and CO₂ for a fleet",
            "The answer for a manager",
          ],
        },
      },
      { say: "Powerplant engineers spend most days on health, not design. Every flight sends engine data home: temperatures, speeds, fuel flow and vibration." },
      {
        say: "The number they watch most is EGT margin: how far the exhaust gas temperature on a hot-day takeoff sits below the engine's redline.",
        board: {
          title: "EGT margin",
          lines: [
            "EGT margin = EGT redline − EGT at hot-day takeoff",
            "a new engine has a large margin",
            "wear opens clearances: the engine runs hotter",
            "margin gone: the engine goes to the shop",
          ],
        },
      },
      { say: "A worn engine must burn hotter to make the same thrust, so its margin shrinks a little each month." },
      { say: "Trend charts show the slope, and planners book the shop visit months ahead." },
      {
        check: {
          ask: "An engine's EGT margin falls suddenly by 15 °C between two flights, though it had been slipping slowly for months. What does the engineer do first?",
          replies: [
            "Flag it for inspection, such as a borescope check, before more flights",
            "Ignore it: margins always shrink",
            "Average it with last month's data to smooth it out",
            "Raise the redline",
          ],
          right: 0,
          why: "A step change, not a slow trend, can mean damage, like a bird strike or a broken blade. It gets inspected, often with a borescope, before the engine flies on.",
        },
      },
      { say: "Rules frame all of this. In the U.S., engines are certified under 14 CFR Part 33, and airlines maintain them under an approved maintenance program." },
      { say: "Safety on the ramp is part of the job too. A running engine's intake can pull in a person, and its exhaust can throw one." },
      { say: "So the danger zones around a running engine are marked, and nobody crosses them." },
      {
        say: "Now the fleet question. A new engine option claims 15% less fuel. Today the route burns 4,000 kg of fuel a flight.",
        board: {
          title: "The fleet question",
          lines: [
            "today: 4,000 kg of fuel a flight",
            "new engines: 15% less fuel",
            "CO₂: 3.16 kg for every kg of jet fuel burned",
            "720 flights a year · fuel at $0.80 a kg",
          ],
        },
      },
      {
        solve: {
          title: "CO₂ saved per flight",
          prompt: "With the numbers on the board, how many kilograms of CO₂ does one flight save with the new engines? Each kilogram of jet fuel burned makes 3.16 kg of CO₂.",
          answer: 1896,
          tolerance: 10,
          unit: "kg",
          hints: [
            "Fuel saved = 15% of 4,000 kg = 600 kg.",
            "Multiply 600 by 3.16.",
          ],
          solution: "Fuel saved = 0.15 × 4,000 = 600 kg a flight. CO₂ saved = 600 × 3.16 = 1,896 kg, nearly two tonnes, every flight.",
          after: "Burning fuel adds oxygen from the air, which is why the CO₂ outweighs the fuel three to one.",
        },
      },
      {
        solve: {
          title: "Fuel cost saved in a year",
          prompt: "The route has 720 flights a year, and fuel costs $0.80 a kilogram. With 600 kg saved a flight, how many dollars of fuel do the new engines save in a year?",
          answer: 345600,
          tolerance: 500,
          unit: "dollars",
          hints: [
            "Fuel saved a year = 600 × 720 = 432,000 kg.",
            "Multiply by $0.80.",
          ],
          solution: "600 kg × 720 flights = 432,000 kg a year. × $0.80 = $345,600 a year on this route, before maintenance and the engines' price are counted.",
          after: "Real money, but not the whole answer. The engines cost money too, and so does their upkeep.",
        },
      },
      {
        check: {
          ask: "The manager says: 'So we save $345,600 a year. Buy them.' What is missing?",
          replies: [
            "The engines' price and upkeep, to see how many years it takes to pay back",
            "Nothing: fuel is the only cost",
            "The color of the engines",
            "The CO₂, which is the only thing that counts",
          ],
          right: 0,
          why: "A fleet decision weighs the saving against what the engines cost to buy and keep, over their life. Fuel saved is one side of the ledger.",
        },
      },
      { say: "Payback is simple to sketch: what the change costs, divided by the yearly saving. Five years' payback on a twenty-year engine looks good." },
      { say: "So your answer to the manager gives the saving, names what it leaves out, and says what you need to finish the case. Short, with numbers." },
      {
        say: "A page for a manager follows a simple shape. The answer comes first, not last.",
        board: {
          title: "An answer for a manager",
          lines: [
            "the bottom line, in one sentence",
            "the numbers behind it, and where they came from",
            "what it leaves out, and the risks",
            "what you recommend, and what you need next",
          ],
        },
      },
      {
        explain: {
          ask: "In your own words: tell the manager what you found about the new engines, and what you still need before a decision.",
          look: ["600 kg", "CO₂", "$345,600", "payback"],
          model: "The new engines save about 600 kg of fuel a flight: about 1.9 tonnes of CO₂ and $345,600 a year on this route. That leaves out their price and maintenance. I need those to work out the payback time before I recommend buying.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Airlines watch engine health by trend: EGT margin shrinks with wear, and a sudden step means inspect now.",
      "Engines are certified in the U.S. under 14 CFR Part 33. Intake and exhaust danger zones are never crossed.",
      "Each kilogram of jet fuel burned makes 3.16 kg of CO₂.",
      "A fleet case weighs fuel saved against price and upkeep. Lead with the answer for a manager.",
    ],
    words: [
      { term: "EGT", means: "exhaust gas temperature, a key measure of an engine's health" },
      { term: "EGT margin", means: "how far the hot-day takeoff EGT sits below the redline; it shrinks with wear" },
      { term: "trend monitoring", means: "watching an engine's data flight after flight to spot wear or damage" },
      { term: "borescope", means: "a thin camera pushed into an engine to look at its blades without taking it apart" },
      { term: "shop visit", means: "an engine's removal for overhaul in a maintenance shop" },
      { term: "payback period", means: "how long savings take to repay what an upgrade cost" },
    ],
    homework: {
      deed: "Work out the fuel and CO₂ of a flight you might take",
      how: "1. Pick a real route you know. 2. Use ICAO's free Carbon Emissions Calculator online, or a published fuel burn for that aircraft type, to find the fuel or CO₂ per passenger. 3. Check the CO₂ figure yourself from the fuel, using 3.16 kg of CO₂ a kilogram. 4. Work out what a 15% better engine would save. 5. Write a three-sentence note, answer first, as if to a manager.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "aero303-12",
    title: "On the job: a small satellite's delta-v budget",
    minutes: 14,
    goals: [
      "Build a Δv budget for a small satellite, with a margin",
      "Find the burn that lowers a satellite's perigee for reentry",
      "Explain the rules on space debris that shape a mission",
    ],
    steps: [
      {
        say: "Last case of the unit: a small satellite company has a rideshare launch to a 550 km orbit. You are its mission analyst.",
        board: {
          title: "AERO 303 · Lesson 12: A smallsat's Δv budget",
          lines: [
            "The mission and its rules",
            "Tools: GMAT, STK and a spreadsheet",
            "The deorbit burn",
            "The budget table, with margin",
          ],
        },
      },
      { say: "They need a Δv budget by Friday: how much the satellite's own thruster must deliver over its whole life." },
      { say: "A rideshare drops your satellite where the rocket goes, not where you want." },
      { say: "Your own small thruster must do the rest, and it carries very little propellant." },
      {
        say: "The work is done in real tools: NASA's free General Mission Analysis Tool, GMAT; commercial ones like STK; and always a checked spreadsheet.",
        board: {
          title: "Tools of the mission analyst",
          lines: [
            "GMAT: NASA's free, open-source mission tool",
            "STK: a widely used commercial tool",
            "a spreadsheet: the budget, checked by hand",
            "space-track.org: tracking data for conjunctions",
          ],
        },
      },
      { say: "Rules shape the budget. In the U.S., the FCC now requires a satellite in low orbit to come down within five years of its mission's end." },
      { say: "That rule exists because of debris. Every dead satellite left up is a collision risk for everyone else, and one collision makes thousands of pieces." },
      {
        check: {
          ask: "Why does the five-year deorbit rule matter to a mission analyst's Δv budget?",
          replies: [
            "A deorbit burn may need its own Δv, saved to the very end",
            "It does not: drag handles everything",
            "It only applies to rockets, not satellites",
            "It means the satellite must stay up five years",
          ],
          right: 0,
          why: "At 550 km, drag alone can take many years, longer in quiet solar years. Lowering the perigee speeds the fall, and that burn needs propellant kept back for it.",
        },
      },
      {
        say: "The plan: at end of mission, burn backward to lower the perigee from 550 km to 250 km, where the air is thick enough to pull it down soon.",
        board: {
          title: "The deorbit burn",
          lines: [
            "start: circle at 550 km · r = 6,921 km",
            "end: ellipse 550 km × 250 km · r_p = 6,621 km",
            "v_circ = √(μ/r) · v at apogee = √(μ(2/r − 1/a))",
            "a = (r_a + r_p)/2 · μ = 3.986 × 10¹⁴ m³/s²",
          ],
        },
      },
      {
        solve: {
          title: "Lowering the perigee",
          prompt: "A satellite circles at r = 6,921 km. One backward burn puts it on an ellipse with apogee 6,921 km and perigee 6,621 km. Using μ = 3.986 × 10¹⁴ m³/s², how big is the burn, in m/s? (`Δv = v_circ − v_apogee`.)",
          answer: 84.5,
          tolerance: 1,
          unit: "m/s",
          hints: [
            "v_circ = √(3.986e14 / 6.921e6) = 7,589 m/s. a = (6,921 + 6,621)/2 = 6,771 km.",
            "v_apogee = √(3.986e14 × (2/6.921e6 − 1/6.771e6)) = 7,504.5 m/s. Subtract.",
          ],
          solution: "v_circ = 7,589.0 m/s. a = 6,771 km. v_apogee = √(3.986e14 × 1.4129e-7) = 7,504.5 m/s. Δv = 7,589.0 − 7,504.5 = 84.5 m/s, burned backward.",
          after: "About 85 meters a second. Small for a rocket, big for a shoebox-sized satellite.",
        },
      },
      {
        say: "Now the budget table. Each line is a maneuver, then a margin on top, because thrusters underperform and plans change.",
        board: {
          title: "The Δv budget",
          lines: [
            "deorbit: lower perigee to 250 km · 84.5 m/s",
            "collision avoidance and station-keeping · 20 m/s",
            "subtotal · 104.5 m/s",
            "margin 10% · total = subtotal × 1.10",
          ],
        },
      },
      {
        solve: {
          title: "The total with margin",
          prompt: "The budget's subtotal is 84.5 m/s for deorbit plus 20 m/s for avoidance and station-keeping. With a 10% margin on the subtotal, what is the total Δv the thruster must deliver, in m/s?",
          answer: 115,
          tolerance: 0.6,
          unit: "m/s",
          hints: [
            "Subtotal = 84.5 + 20 = 104.5 m/s.",
            "Multiply by 1.10.",
          ],
          solution: "Subtotal = 104.5 m/s. Total = 104.5 × 1.10 = 114.95, about 115 m/s. That number goes to the propulsion team to size the tank.",
          after: "One hundred fifteen. Now propulsion uses the rocket equation from lesson eight to size the tank.",
        },
      },
      {
        check: {
          ask: "The thruster turns out able to give only 95 m/s. What should the analyst do?",
          replies: [
            "Report it at once, with options and the risk of each",
            "Quietly drop the deorbit burn",
            "Change the spreadsheet to say 115",
            "Wait until after launch to mention it",
          ],
          right: 0,
          why: "A shortfall is reported early, with options and their risks, so the team can decide. Hiding it breaks the rules and leaves debris for others.",
        },
      },
      { say: "The handoff is a short memo and the spreadsheet: the assumptions, each line of the budget, the margin, and what the propulsion team must deliver." },
      { say: "Good analysts write their assumptions down: the orbit, μ, the target perigee, the margin." },
      { say: "They all change, and the next person must see why each number is there." },
      {
        explain: {
          ask: "In your own words: what goes into a small satellite's Δv budget, and why keep a margin?",
          look: ["deorbit", "avoidance", "margin", "assumptions"],
          model: "Each maneuver gets a line: the deorbit burn to meet the five-year rule, collision avoidance and station-keeping. A margin on top covers thrusters that underperform and plans that change, so the satellite can still come down safely.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Mission analysts use GMAT, STK and checked spreadsheets, and tracking data from space-track.org.",
      "In the U.S. the FCC requires low-orbit satellites to come down within five years of mission end.",
      "A backward burn lowers the perigee: Δv = v_circ − v_apogee of the new ellipse.",
      "A Δv budget lists every maneuver, adds a margin, and states its assumptions.",
    ],
    words: [
      { term: "rideshare", means: "a launch carrying many small satellites to one shared orbit" },
      { term: "deorbit", means: "bringing a satellite down to burn up in the atmosphere" },
      { term: "station-keeping", means: "small burns to hold a satellite in its planned orbit" },
      { term: "conjunction", means: "a close approach between two objects in orbit" },
      { term: "space debris", means: "dead satellites, spent stages and fragments left in orbit" },
      { term: "GMAT", means: "NASA's free, open-source General Mission Analysis Tool" },
    ],
    homework: {
      deed: "Find a real CubeSat's orbit and its deorbit burn",
      how: "1. On CelesTrak, find a small satellite in low orbit and read its perigee and apogee heights (or its mean altitude). 2. Treat it as a circle at that height. 3. Work out the Δv to lower its perigee to 250 km, as in class. 4. Add 20 m/s and a 10% margin for a full budget. 5. Write a three-line memo: the orbit, the budget, and your assumptions.",
      link: "https://celestrak.org",
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "aero303-13",
    title: "Your project: plan a stable, trimmed glider",
    minutes: 13,
    goals: [
      "Set measurable goals for a glider you will build and fly",
      "Estimate its neutral point from the tail volume coefficient",
      "Choose a target CG for a safe static margin",
    ],
    steps: [
      {
        say: "Unit four is your project. Over four lessons you will design, build, fly and report on a hand-launched glider of your own: stable, trimmed, measured.",
        board: {
          title: "AERO 303 · Lesson 13: Plan your glider",
          lines: [
            "13 plan it · 14 build and fly it",
            "15 check and improve it · 16 finish and show it",
            "Today: goals, sizes, a predicted neutral point",
            "and a target CG",
          ],
        },
      },
      { say: "Why a glider? It is everything in this class you can hold: static margin, trim, a phugoid you can see, and a glide you can measure." },
      { say: "Real engineers start here too. Many aircraft designers flew their first ideas as hand-launched models." },
      { say: "It costs almost nothing: a foam plate or thin foam board, card, a ruler, tape, glue, a coin or modeling clay for nose weight, and a tape measure." },
      {
        say: "Every project begins with goals you can measure. Write them before you cut anything.",
        board: {
          title: "Goals you can measure",
          lines: [
            "stable: returns to a steady glide after a toss",
            "trimmed: flies straight with no stall or dive",
            "a glide ratio you aim for, e.g. 6 or better",
            "your predicted neutral point within 10% of measured",
          ],
        },
      },
      {
        check: {
          ask: "Which is a goal you can actually test?",
          replies: [
            "A glide ratio of at least 6 from a 1.8 m hand launch",
            "The glider should fly well",
            "Make it look cool",
            "Stability",
          ],
          right: 0,
          why: "A good goal has a number and a way to measure it. 'Fly well' cannot be checked; a glide ratio from a known height can.",
        },
      },
      { say: "Now the design. Sketch it to scale: a wing, a tail behind it, a fin, and a nose with room for weight. Write every size on the sketch." },
      {
        say: "From lesson one, stability needs the CG ahead of the neutral point. The tail sets the neutral point, through the tail volume coefficient.",
        board: {
          title: "Tail volume and the neutral point",
          lines: [
            "V_H = S_t × l_t / (S × c̄)",
            "S_t: tail area · l_t: wing a.c. to tail a.c.",
            "S: wing area · c̄: wing chord",
            "rough rule for a small glider: h_n ≈ 0.25 + 0.5 × V_H",
          ],
        },
      },
      { say: "That rule is a rough one. It assumes the tail is about half as effective as the wing, after the wing's downwash." },
      { say: "It is good for a first guess, and a first guess is exactly what you will test in lesson fifteen." },
      {
        solve: {
          title: "Your tail volume coefficient",
          prompt: "A glider's wing has area S = 0.060 m² and chord c̄ = 0.10 m. Its tail has area S_t = 0.012 m², with l_t = 0.25 m from the wing's aerodynamic center to the tail's. What is V_H? Use `V_H = S_t·l_t / (S·c̄)`.",
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            "Top: 0.012 × 0.25 = 0.003.",
            "Bottom: 0.060 × 0.10 = 0.006. Divide.",
          ],
          solution: "V_H = (0.012 × 0.25) / (0.060 × 0.10) = 0.003 / 0.006 = 0.50. Most model gliders sit between 0.35 and 0.7.",
          after: "A half. A solid tail for a small glider.",
        },
      },
      {
        say: "Now the neutral point, and from it your target CG. Aim for a static margin of 10 to 15 percent: steady, but not nose-heavy.",
        board: {
          title: "From V_H to a target CG",
          lines: [
            "h_n ≈ 0.25 + 0.5 × 0.50 = 0.50: NP at 50% of the chord",
            "target CG = h_n − static margin",
            "SM 12%: CG at 38% of the chord",
            "on a 100 mm chord: 38 mm behind the leading edge",
          ],
        },
      },
      {
        solve: {
          title: "Your target CG",
          prompt: "Your glider's neutral point is estimated at 50% of a 100 mm chord. You want a static margin of 15%. How many millimeters behind the wing's leading edge should the CG be?",
          answer: 35,
          tolerance: 0.5,
          unit: "mm",
          hints: [
            "Target CG = 50% − 15% = 35% of the chord.",
            "35% of 100 mm.",
          ],
          solution: "h_CG = h_n − SM = 0.50 − 0.15 = 0.35. 0.35 × 100 mm = 35 mm behind the leading edge.",
          after: "Mark that spot on your wing in pencil. It is where you will balance it.",
        },
      },
      {
        check: {
          ask: "You make the tail bigger, so V_H rises. What happens to the neutral point and the target CG?",
          replies: [
            "Both move aft",
            "Both move forward",
            "The NP moves forward and the CG aft",
            "Neither changes",
          ],
          right: 0,
          why: "A bigger tail pushes the neutral point aft (h_n rises with V_H), so for the same margin the CG can sit further aft too. That is why tails exist.",
        },
      },
      { say: "Last part of the plan: safety. Cut foam on a cutting mat, with the blade moving away from your hand." },
      { say: "Fly outdoors in an open space, never toward people, pets or roads." },
      { say: "Launch from your own hand height. Never climb onto a roof, a wall or a ladder to launch: the extra height is not worth a fall." },
      {
        note: {
          prompt: "Write your project plan: your goals with numbers, your sizes, V_H, the predicted neutral point, the target CG, and your safety rules.",
          example: "Goal: glide ratio ≥ 6, stable. Wing 600 × 100 mm, tail 120 cm². V_H 0.5, NP 50 mm, CG 38 mm. Fly in the park, away from people.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Your project: a hand-launched glider, planned, built, flown, improved and reported over four lessons.",
      "Set goals you can measure: stability, trim, a glide ratio, and how close your prediction comes.",
      "V_H = S_t·l_t/(S·c̄). A rough rule for a small glider: h_n ≈ 0.25 + 0.5·V_H.",
      "Target CG = neutral point − static margin. Aim for a margin of 10–15%.",
    ],
    words: [
      { term: "tail volume coefficient", means: "V_H = S_t·l_t/(S·c̄), a measure of how much stabilizing power the tail has" },
      { term: "tail arm", means: "l_t, the distance from the wing's aerodynamic center to the tail's" },
      { term: "downwash", means: "the downward turn the wing gives the air, which weakens the tail's effect" },
      { term: "requirement", means: "a goal stated so it can be checked, with a number and a test" },
    ],
    homework: {
      deed: "Write your glider's plan: goals, sizes, neutral point and CG",
      how: "1. Choose your goals, with numbers. 2. Draw your glider to scale on paper or squared paper, with every size. 3. Work out the wing and tail areas, V_H, the estimated neutral point and a target CG for a 12–15% margin. 4. List your materials and your safety rules (cutting mat, open space, launch from hand height). Keep the page: it is the first part of your project file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "aero303-14",
    title: "Your project: build, balance and first flights",
    minutes: 14,
    goals: [
      "Balance a glider to its target CG, adding nose weight if needed",
      "Fly trial glides and measure the glide ratio",
      "Keep a flight log good enough to learn from",
    ],
    steps: [
      {
        say: "Today you build it and fly it. Bring your plan from lesson thirteen: the sizes, the target CG, and your safety rules.",
        board: {
          title: "AERO 303 · Lesson 14: Build, balance, fly",
          lines: [
            "Build to the drawing",
            "Find the CG; add nose weight to reach the target",
            "Trial glides from a known height",
            "Measure the glide ratio; log every flight",
          ],
        },
      },
      { say: "Build carefully. A wing that is warped or a tail set crooked will turn or roll, and you will blame the CG for what the build did." },
      { say: "Check three things as you glue: the wing has the same angle on both sides, the tail is square to it, and the fin stands straight up." },
      {
        say: "Then find the CG. Balance the glider on two fingertips under the wing. Where it balances level is the CG. Mark it in pencil.",
        board: {
          title: "Finding and moving the CG",
          lines: [
            "balance on two fingertips under the wing",
            "behind the target: add nose weight",
            "x_new = (m × x + w × x_w) / (m + w)",
            "x_w: the weight's spot, negative ahead of the leading edge",
          ],
        },
      },
      {
        solve: {
          title: "How much nose weight?",
          prompt: "Your 20 g glider balances 45 mm behind the wing's leading edge, but the target is 38 mm. You can add clay 30 mm ahead of the leading edge (x_w = −30 mm). How many grams? Solve `(20·45 + w·(−30)) / (20 + w) = 38`.",
          answer: 2.06,
          tolerance: 0.05,
          unit: "g",
          hints: [
            "Multiply out: 900 − 30w = 38 × (20 + w) = 760 + 38w.",
            "So 140 = 68w. Divide.",
          ],
          solution: "900 − 30w = 760 + 38w, so 140 = 68w and w = 2.06 g. About two grams of clay at the nose brings the CG to 38 mm.",
          after: "Two grams. A little lump of clay, or a small coin taped on. Weigh it on a kitchen scale if you have one.",
        },
      },
      {
        lab: {
          title: "Trimming Ibrahim's foam glider",
          at: 1,
          intro: "Come over to the wing models. Before you fly yours, watch Ibrahim trim his. The same moves will work on yours.",
          steps: [
            { do: "Launch it level at a walking pace", see: "It climbs, slows, drops its nose, speeds up and climbs again: a gentle up-and-down porpoise. That is a phugoid, poorly trimmed." },
            {
              do: "Decide on a fix",
              ask: "It climbs and stalls in waves. Which change is right first?",
              replies: ["A little nose weight, or a touch of down elevator", "A bigger fin", "Throw it harder"],
              right: 0,
              why: "Stalling waves mean it is trimmed too slow: too much up elevator or a CG a little aft. More nose weight or slightly less up elevator lets it settle faster.",
            },
            { do: "Add a pinch of clay and launch again", see: "A long, smooth glide at one steady angle, landing about six times as far away as the launch height. Trimmed." },
            {
              do: "Launch with a deliberate nose-up toss",
              ask: "It pitches up, then settles back into the same glide. What does that show?",
              replies: ["It is statically stable in pitch", "It is unstable", "It has no tail"],
              right: 0,
              why: "Returning to the trimmed glide after a disturbance is static stability, as in lesson one. The CG is ahead of the neutral point.",
            },
          ],
          record: "Write the symptom you saw, the change made, and what the next flight did.",
          after: "Symptom, change, result. Log it every time, and you will never fly blind.",
        },
      },
      { say: "Those three moves, nose weight, elevator, and a test toss, are all the trimming tools you need for any glider." },
      { say: "Now yours. Launch level, at a gentle walking-pace speed, from your hand height. Do not throw it hard: a hard throw tells you about the throw." },
      {
        say: "Measure the glide ratio. Launch from a known height, mark where it lands, and measure the distance along the ground.",
        board: {
          title: "Measuring the glide ratio",
          lines: [
            "glide ratio = distance ÷ launch height",
            "launch height: your hand, measured with a tape",
            "fly in still air, or into a very light breeze",
            "throw it the same way every time",
          ],
        },
      },
      {
        solve: {
          title: "A first glide ratio",
          prompt: "You launch from 1.8 m above the ground and the glider lands 10.8 m away, in still air. What is its glide ratio?",
          answer: 6,
          hints: [
            "Glide ratio is distance over height.",
            "10.8 ÷ 1.8.",
          ],
          solution: "Glide ratio = 10.8 / 1.8 = 6. In still air that is also its L/D, as in AERO 301.",
          after: "Six. That meets the goal from the plan. One flight is not proof, though.",
        },
      },
      {
        check: {
          ask: "Your first flight dives hard into the ground. Which is the likely cause?",
          replies: [
            "Too much nose weight, or the elevator bent down",
            "Too little nose weight",
            "The fin is too big",
            "The wing is too light",
          ],
          right: 0,
          why: "A dive means it is trimmed too fast: nose-heavy or with down elevator. Bend the elevator's trailing edge up a little, or take off a pinch of weight.",
        },
      },
      {
        say: "Keep a flight log from the first throw. Science is a record, not a memory.",
        board: {
          title: "A flight log",
          lines: [
            "flight number · date · wind",
            "CG (mm) · elevator setting · any change made",
            "launch height · distance · glide ratio",
            "what it did, in a few words",
          ],
        },
      },
      { say: "Write the log on paper or in a spreadsheet on your phone. Either way, write it on the field, not from memory that evening." },
      { say: "Change one thing between flights. If you add weight and bend the elevator at once, you will never know which one helped." },
      {
        check: {
          ask: "Between flights you add clay AND bend the elevator. The next glide is better. What have you learned?",
          replies: [
            "Not which change helped",
            "That the clay helped",
            "That the elevator helped",
            "That both helped equally",
          ],
          right: 0,
          why: "Two changes at once cannot be told apart. Undo one and fly again, or change one at a time from the start.",
        },
      },
      { say: "Fly at least five times before you judge anything. Throws vary, and one lucky flight can fool you." },
      { say: "A phone video helps more than you would think. Film from the side, and you can watch the glide angle and any porpoise frame by frame afterward." },
      {
        explain: {
          ask: "In your own words: how do you tell from a glider's flight whether it needs more nose weight or less?",
          look: ["stall", "dive", "nose weight", "elevator"],
          model: "If it climbs, slows and stalls in waves, it is trimmed too slow: add a little nose weight or take out some up elevator. If it dives, it is trimmed too fast: take off weight or add a touch of up elevator. Change one thing at a time.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Build straight: equal wing angles, a square tail, a straight fin. A crooked build looks like a CG problem.",
      "Balance on fingertips to find the CG; nose weight moves it forward by the moment sum.",
      "Glide ratio = distance ÷ launch height, from a measured height in still air.",
      "Log every flight and change one thing at a time. Stall waves: more nose weight. Dive: less.",
    ],
    words: [
      { term: "nose weight", means: "ballast added at the nose to move the CG forward" },
      { term: "flight log", means: "a record of every flight: its settings, conditions and result" },
      { term: "porpoising", means: "a glider climbing and diving in waves, a sign of poor trim" },
      { term: "hand launch", means: "starting a glide from the hand, at a steady, gentle speed" },
    ],
    homework: {
      deed: "Build your glider, balance it, and log five glides",
      how: "1. Build the glider from your plan on a cutting mat, cutting away from your hand. 2. Balance it on two fingertips and add nose weight until the CG is on your mark. 3. In an open space away from people, launch it gently from a measured hand height five times. 4. Log each flight: height, distance, glide ratio, what it did. Keep the log and a photo of the glider.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "aero303-15",
    title: "Your project: test, measure and improve",
    minutes: 13,
    goals: [
      "Average repeated trials and judge whether a change really helped",
      "Find your glider's real neutral point and compare it with the prediction",
      "Make one improvement at a time and prove it with data",
    ],
    steps: [
      {
        say: "Your glider flies. Today you test it like an engineer: many flights, averages, one change at a time, and a check on your own prediction.",
        board: {
          title: "AERO 303 · Lesson 15: Test and improve",
          lines: [
            "Repeated trials and the average",
            "Is a change real, or just luck?",
            "Finding the real neutral point",
            "Predicted against measured",
          ],
        },
      },
      { say: "One flight is a story. Five flights are data. Every number in your report should be an average of several, with the spread beside it." },
      {
        solve: {
          title: "The average of five glides",
          prompt: "From 1.8 m, five glides land at 9.6, 10.4, 11.0, 9.8 and 10.2 m. What is the average distance, in meters?",
          answer: 10.2,
          tolerance: 0.05,
          unit: "m",
          hints: [
            "Add them: 9.6 + 10.4 + 11.0 + 9.8 + 10.2 = 51.0.",
            "Divide by 5.",
          ],
          solution: "51.0 / 5 = 10.2 m. The spread runs from 9.6 to 11.0, so ±0.7 m. Glide ratio = 10.2 / 1.8 = 5.7.",
          after: "Average 10.2, spread 9.6 to 11.0. Write both.",
        },
      },
      {
        say: "Now a change. Say you smooth the wing's leading edge and fly five more. Did it help? Only if the new average clears the old spread.",
        board: {
          title: "Is a change real?",
          lines: [
            "fly five before and five after",
            "compare the averages AND the spreads",
            "averages apart by less than the spread: not proven",
            "change one thing only between the sets",
          ],
        },
      },
      {
        check: {
          ask: "Before a change: average 10.2 m, range 9.6–11.0. After: average 10.4 m, range 9.7–11.2. What can you honestly say?",
          replies: [
            "No clear improvement: the averages differ by less than the spread",
            "A proven 2% gain",
            "The change made it worse",
            "It doubled the glide",
          ],
          right: 0,
          why: "A 0.2 m difference sits well inside a 1.4 m spread. It could be luck. More flights, or a bigger change, would be needed to show a real gain.",
        },
      },
      { say: "Next, check your prediction. You estimated the neutral point. You can measure it, the way test pilots once did: move the CG aft in small steps." },
      {
        say: "Take off nose weight a little at a time, and give it a nose-up toss each time.",
        board: {
          title: "Finding the real neutral point",
          lines: [
            "move the CG aft in small steps",
            "at each step: a gentle nose-up toss",
            "recovers: stable · wanders or tumbles: neutral or past",
            "mark the CG where it stops recovering",
          ],
        },
      },
      { say: "While it recovers, it is stable. Where it stops recovering and just wanders, the CG has reached the neutral point." },
      { say: "Do it over soft grass, and keep the steps small. A glider past its neutral point tumbles, and that is the point of the test, not a failure." },
      {
        solve: {
          title: "Prediction against measurement",
          prompt: "You predicted the neutral point at 50 mm behind the leading edge. The tests show it at 47 mm. By what percent did the prediction miss the measured value? Use `(predicted − measured) / measured × 100`.",
          answer: 6.4,
          tolerance: 0.1,
          unit: "%",
          hints: [
            "50 − 47 = 3 mm.",
            "3 / 47 × 100.",
          ],
          solution: "(50 − 47) / 47 × 100 = 6.4%. Inside the 10% goal from your plan. The rough rule was close.",
          after: "Six percent. A rule of thumb on the back of an envelope, within six percent. That is engineering.",
        },
      },
      {
        check: {
          ask: "The measured neutral point, 47 mm, is forward of your prediction. Your CG sits at 38 mm. What is your real static margin on a 100 mm chord?",
          replies: ["9%", "12%", "15%", "47%"],
          right: 0,
          why: "SM = (47 − 38)/100 = 9%. Less than the 12% you planned, because the real neutral point is further forward. Still stable, but you might add a little nose weight.",
        },
      },
      {
        say: "Then improve, with a method.",
        board: {
          title: "Improve, one step at a time",
          lines: [
            "read the log: what does the data point to?",
            "make ONE change",
            "fly five more, from the same height, the same way",
            "keep it if the gain clears the spread",
          ],
        },
      },
      { say: "Then improve. Pick the one change your data points to: a straighter wing, a better CG, a stiffer tail. Fly five more. Log it." },
      { say: "Write down what did not work too. An honest list of failed changes saves the next engineer a week, and it might be you." },
      { say: "Wind is the hidden variable. A breeze at your back stretches every glide. Fly in still air, or into a light breeze for every set." },
      { say: "If you have a phone, film a side view of your best flight beside a measuring tape. It will be the best picture in your report." },
      {
        explain: {
          ask: "In your own words: how do you know whether a change to your glider really made it better?",
          look: ["average", "spread", "one change", "five flights"],
          model: "Fly several glides before and after, changing only one thing. Compare the averages, and look at the spread: if the averages differ by less than the flights scatter, the change is not proven. A real gain stands clear of the noise.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Report averages of several flights, with the spread beside them.",
      "A change is proven only when the new average stands clear of the old spread.",
      "Find the real neutral point by moving the CG aft until the glider stops recovering.",
      "Compare prediction with measurement, in percent, and record what failed as well as what worked.",
    ],
    words: [
      { term: "trial", means: "one repeat of a test, done the same way as the others" },
      { term: "spread", means: "how far repeated results scatter, from the lowest to the highest" },
      { term: "percent error", means: "how far a prediction missed, as a percent of the measured value" },
      { term: "control variable", means: "something kept the same so that only one change is tested" },
    ],
    homework: {
      deed: "Fly ten measured glides and test one improvement",
      how: "1. In an open space away from people, fly five glides from a measured hand height and log the distances. 2. Make one change your log points to. 3. Fly five more and log them. 4. Work out both averages and spreads and decide whether the change was real. 5. If you can, find the neutral point by moving the CG aft in small steps over soft grass. Keep the log.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "aero303-16",
    title: "Your project: the report, the résumé and what next",
    minutes: 13,
    goals: [
      "Write a one-page report of your glider project",
      "Describe the project in a résumé line and an interview answer",
      "Choose a next step in flight dynamics or propulsion",
    ],
    steps: [
      {
        say: "Last lesson. You planned, built, flew and improved a glider. Now you finish it the way engineers do: a report, something to show, and a next step.",
        board: {
          title: "AERO 303 · Lesson 16: Finish and show",
          lines: [
            "A one-page report",
            "The numbers that matter",
            "A résumé line and an interview story",
            "What to learn next",
          ],
        },
      },
      { say: "An engineering report is short and leads with the result. A reader should know what you found in the first two lines." },
      {
        say: "One page is enough, in this order.",
        board: {
          title: "A one-page project report",
          lines: [
            "result: what you achieved, with the key numbers",
            "design: sizes, V_H, predicted NP, target CG",
            "tests: how you flew and measured, how many flights",
            "findings: averages, spread, NP predicted vs measured",
            "next: what you would change, and why",
          ],
        },
      },
      {
        solve: {
          title: "The static margin you actually flew",
          prompt: "For the report: the measured neutral point is 47 mm and your final CG is 36 mm behind the leading edge, on a 100 mm chord. What static margin did you fly, in percent of the chord?",
          answer: 11,
          tolerance: 0.2,
          unit: "% of chord",
          hints: [
            "SM = (x_NP − x_CG) / c̄.",
            "(47 − 36) / 100, as a percent.",
          ],
          solution: "SM = (47 − 36) / 100 = 0.11, so 11% of the chord: inside the 10–15% band you planned.",
          after: "Eleven percent, measured, not guessed. That number belongs in your first line.",
        },
      },
      { say: "Add one chart: glide distance for each flight, before and after your change. A reader trusts a picture of the data more than a sentence about it." },
      { say: "And a photo or a short video of the best flight. Something a person can see is the strongest proof you did it." },
      {
        check: {
          ask: "Which is the best first sentence for your report?",
          replies: [
            "A 20 g foam glider flew at a glide ratio of 5.7 with an 11% static margin.",
            "This report is about a glider I made.",
            "Gliders have been around for a long time.",
            "I worked really hard on this project.",
          ],
          right: 0,
          why: "It leads with the result and its numbers. The others make the reader wait, or say nothing they can check.",
        },
      },
      {
        say: "Now say it for a job. A résumé line names what you did, how, and a number. Start with a strong verb.",
        board: {
          title: "A résumé line",
          lines: [
            "Designed, built and flight-tested a foam glider;",
            "predicted its neutral point within 6.4%",
            "and trimmed it to a 5.7 glide ratio",
            "over 20 logged flights",
          ],
        },
      },
      { say: "In an interview, tell it as a short story: the situation, the task, what you did, and the result." },
      { say: "Then say what went wrong and what you learned from it." },
      { say: "Interviewers love the part that went wrong. A glider that tumbled when you found its neutral point shows you can test without fear and learn from it." },
      {
        code: {
          title: "Your project summary",
          kind: "write",
          prompt: "Write the short summary at the top of your report, or for a portfolio page: what you built, how you tested it, and the results with numbers. Two or three sentences of results, then one of what you would do next.",
          starter: "",
          tests: [
            { name: "50 to 130 words", words: [50, 130] },
            { name: "3 to 6 sentences", sentences: [3, 6] },
            { name: "names the glider", uses: "glider", flags: "i" },
            { name: "gives the static margin or neutral point", uses: "static margin|neutral point", flags: "i" },
            { name: "gives a glide ratio", uses: "glide ratio", flags: "i" },
            { name: "uses real numbers", count: "\\d+(\\.\\d+)?", min: 3 },
            { name: "says what comes next", uses: "next|would|improve", flags: "i" },
          ],
          hints: [
            "Lead with the result: what flew, and its glide ratio and static margin.",
            "Then one sentence on how you tested (how many flights, how you measured), one on predicted against measured, and one on what you would do next.",
          ],
          solution: "I designed and built a 20 g foam glider to fly stably with a measured static margin. Over 20 logged hand launches it reached an average glide ratio of 5.7. I predicted its neutral point at 50 mm from the tail volume coefficient, and tests found 47 mm, a 6.4% miss. Flying at an 11% static margin, it recovered from every nose-up toss. Next I would add dihedral and test its roll stability the same way.",
          review: "Does it lead with the result? Are there real numbers, a method, an honest comparison of predicted with measured, and a next step?",
          after: "Clear, short and checkable. That paragraph could open a portfolio page.",
        },
      },
      {
        say: "Where next? There is a real road from here, and most of it is free to start.",
        board: {
          title: "What to learn next",
          lines: [
            "XFLR5 and NASA's OpenVSP: free design and analysis tools",
            "control systems: how autopilots and dampers are built",
            "AIAA student competitions, e.g. Design/Build/Fly",
            "in the U.S., FAA Part 107 to fly drones for work",
          ],
        },
      },
      {
        check: {
          ask: "An interviewer asks, 'Tell me about a project.' Which answer works best?",
          replies: [
            "A short story with the goal, what you did, a number, and what went wrong",
            "A list of every material you bought",
            "'I made a glider. It was fun.'",
            "A long history of aviation",
          ],
          right: 0,
          why: "Interviewers want to see how you work: a goal, your method, a measured result and what you learned. The others say nothing about you as an engineer.",
        },
      },
      { say: "Propulsion has its road too: model rocketry clubs, and in the U.S. the National Association of Rocketry, which teaches its safety code first." },
      { say: "XFLR5 can work out your glider's neutral point and modes from its shape. Try it on your own design and see how close your rough rule came." },
      { say: "Thank you for these sixteen lessons. You started with a ball in a bowl and ended with a satellite coming home. Keep building." },
      {
        note: {
          prompt: "Write your interview story for this project in four lines: the situation, the task, what you did, and the result, plus one thing that went wrong.",
          example: "I wanted to test stability for real. I built a glider and predicted its neutral point. I flew 20 logged flights and found it. Within 6.4%. It tumbled once, and that told me where the NP was.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A report leads with the result and its numbers, then design, tests, findings and next steps, on one page.",
      "Show the data: a chart of every flight and a photo or video of the best one.",
      "A résumé line names what you did, how, and a number; an interview story adds what went wrong.",
      "Next steps: XFLR5 or OpenVSP, control systems, AIAA competitions, and in the U.S. FAA Part 107 for drones.",
    ],
    words: [
      { term: "project report", means: "a short document giving a project's result, method, findings and next steps" },
      { term: "portfolio", means: "a collection of your work that you can show an employer or a school" },
      { term: "XFLR5", means: "free software for analyzing airfoils, wings and model aircraft, including stability" },
      { term: "OpenVSP", means: "NASA's free, open-source tool for drawing and analyzing aircraft shapes" },
      { term: "Part 107", means: "the U.S. FAA rule and certificate for flying small drones for work" },
    ],
    homework: {
      deed: "Finish your glider report and show it to someone",
      how: "1. Write your one-page report: result first, then design, tests, findings and next steps. 2. Add a chart of your flights and a photo or short video. 3. Write your résumé line under it. 4. Show the report and the glider to a friend, a teacher or a family member, and fly it for them. 5. Save it as a PDF in a folder for your portfolio.",
      link: "https://www.xflr5.tech",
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
  {
    ask: "A plane weighs 10,000 N with its CG at 2.40 m. It burns 1,200 N of fuel from tanks at 2.60 m. Where is the CG at landing?",
    replies: ["2.43 m", "2.40 m", "2.37 m", "2.60 m"],
    right: 2,
    why: "Moment 24,000 − 3,120 = 20,880 N·m over 8,800 N gives 2.373 m. The fuel was aft of the CG, so burning it moved the CG forward.",
  },
  {
    ask: "A recorded mode shows peaks of 4.0° and then 2.0° one full cycle apart, measured from trim. About what is its damping ratio?",
    replies: ["0.11", "0.50", "0.69", "0.02"],
    right: 0,
    why: "δ = ln 2 = 0.693 and ζ = δ/√(4π² + δ²) = 0.693/6.32 = 0.11. The 0.69 is δ itself, not ζ.",
  },
  {
    ask: "Using the ideal Brayton cycle with γ = 1.4, what is the thermal efficiency of an engine with an overall pressure ratio of 30?",
    replies: ["30%", "48%", "97%", "62%"],
    right: 3,
    why: "η_th = 1 − 1/30^0.2857 = 1 − 1/2.64 = 0.62. Real engines get less, because no compressor or turbine is perfect.",
  },
  {
    ask: "An engine makes 25 kN in cruise with a TSFC of 15 g/(kN·s). About how much fuel does it burn in an hour?",
    replies: ["375 kg", "1,350 kg", "54 kg", "22,500 kg"],
    right: 1,
    why: "15 × 25 = 375 g/s = 0.375 kg/s, and × 3,600 s = 1,350 kg. The 375 forgets to turn grams a second into kilograms an hour.",
  },
  {
    ask: "A two-stage rocket has stage Δv's of 3.6 km/s and 4.6 km/s. Why does it still fail to reach low Earth orbit?",
    replies: [
      "Gravity and drag losses mean LEO needs about 9.3–10 km/s",
      "Stage Δv's must be multiplied, not added",
      "Orbit needs 25 km/s",
      "A second stage cannot fire in space",
    ],
    right: 0,
    why: "Its 8.2 km/s beats the 7.8 km/s orbital speed but not the 1.5–2 km/s of gravity and drag losses on the way up. Stage Δv's do add; mass ratios multiply.",
  },
  {
    ask: "A load sheet shows a CG of 30% MAC, and the aft limit at that weight is 28% MAC. What is the right action?",
    replies: [
      "Round it to 28% and sign",
      "Send it: the limit has a built-in margin",
      "Move weight forward, recheck, and give the crew a new sheet",
      "Ask the captain to fly a little faster",
    ],
    right: 2,
    why: "An out-of-limits CG is fixed with real weight moved, then rechecked and reported. Rounding a safety record is falsification, and an aft CG can make a plane uncontrollable.",
  },
  {
    ask: "In a flight test, why does the team use a build-up approach?",
    replies: [
      "It is faster than going straight to the edge",
      "It starts at safe, mild points so surprises are found early and cheaply",
      "Regulators forbid any test at the edge",
      "It avoids recording data",
    ],
    right: 1,
    why: "Build-up steps from mild conditions toward the edge, checking data at each step. A surprise found at a mild point can be studied on the ground before it becomes dangerous.",
  },
  {
    ask: "An airline engine's EGT margin, slowly shrinking for months, suddenly drops 15 °C between two flights. What does that most likely call for?",
    replies: [
      "Nothing, as margins always shrink",
      "Raising the redline",
      "Averaging it away with older data",
      "An inspection, such as a borescope check, before further flights",
    ],
    right: 3,
    why: "A slow trend is wear; a sudden step can be damage, like a bird strike. It is inspected before the engine flies on.",
  },
  {
    ask: "A satellite in a 550 km circular orbit must meet the U.S. FCC's five-year rule. What is the usual way its Δv budget meets it?",
    replies: [
      "Propellant kept for a final backward burn that lowers the perigee",
      "A forward burn to a higher orbit",
      "No propellant: every satellite falls within a month",
      "Switching the satellite off early",
    ],
    right: 0,
    why: "A backward burn lowers the perigee into thicker air, so drag brings it down within years. That burn, about 85 m/s from 550 to 250 km, is a line in the budget with a margin.",
  },
  {
    ask: "Your glider's measured neutral point is 47 mm behind the leading edge of a 100 mm chord, and its CG is at 38 mm. What is its static margin?",
    replies: ["38%", "47%", "85%", "9%"],
    right: 3,
    why: "SM = (x_NP − x_CG)/c̄ = (47 − 38)/100 = 9% of the chord. Positive, so it is stable, though a little less than a 12% plan.",
  },
];
