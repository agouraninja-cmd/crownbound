// CE 304 — Water Resources Engineering. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce304-1',
    title: 'Rain to runoff: watersheds and the rational method',
    minutes: 13,
    goals: [
      'Describe a watershed and why paving it raises the peak flow',
      'Use the rational method Q = C i A to estimate a peak runoff',
      'Combine surfaces into one composite runoff coefficient',
    ],
    steps: [
      {
        say: 'Welcome to Water Resources. Before we move water anywhere, we ask how much there will be. Every drain, pipe and pond starts from that number.',
        board: {
          title: 'Rain to Runoff',
          lines: [
            'Watershed: all the land that drains to one point',
            'Rainfall intensity i, in inches per hour',
            'Runoff coefficient C: the share that runs off',
            'Q = C × i × A  (the rational method)',
          ],
        },
      },
      { say: 'Rain that lands on the ground has choices. Some soaks in. Some fills puddles. Some wets leaves. The rest runs downhill. That last part is runoff.' },
      { say: 'A watershed is all the land that sends its runoff to the same outlet. Draw a line along the ridges around a creek, and everything inside drains to it.' },
      { say: 'Pave a field and the choices change. Water cannot soak into asphalt, so more runs off, and faster. Peaks get higher and come sooner.' },
      {
        say: 'Storms are described by intensity, duration and how rare they are. A 10-year storm has a 10 percent chance of being equaled or beaten in any one year.',
        board: {
          title: 'Rainfall and return period',
          lines: [
            'Intensity i: inches of rain per hour',
            'Return period T: a T-year storm has a 1/T yearly chance',
            '10-year: 10%    100-year: 1%',
            'Rain tables: NOAA Atlas 14 or your local manual',
            'Short storms are more intense than long ones',
          ],
        },
      },
      {
        check: {
          ask: 'A 100-year storm has a 1% chance each year. About what chance over a 30-year mortgage?',
          replies: ['1%', '3%', '26%', '100%'],
          right: 2,
          why: 'The chance of avoiding it all 30 years is 0.99 to the 30th power, about 0.74, so the chance of at least one is about 26 percent. Rare is not the same as never.',
        },
      },
      {
        check: {
          ask: 'A parking lot (C = 0.90) replaces a meadow (C = 0.20). Same rain, same area. What happens to the peak flow?',
          replies: ['It stays the same', 'It falls', 'It rises by about 4.5 times', 'It rises by about 20 percent'],
          right: 2,
          why: 'Q = C i A, so with i and A fixed, Q goes with C. 0.90 ÷ 0.20 = 4.5. That is the leap a drainage design has to handle.',
        },
      },
      { say: 'Time of concentration, tc, is how long water from the farthest corner takes to reach the outlet: minutes on a small lot, hours on a big basin.' },
      {
        say: 'The rational method says: take the rainfall that lasts exactly tc, because then the whole basin is contributing. Multiply by area and by C.',
        board: {
          title: 'The rational method',
          lines: [
            'Q = C × i × A',
            'Q peak flow in cfs, i in in/hr, A in acres',
            '(1 acre-inch per hour is almost exactly 1 cfs)',
            'Parking lot: C = 0.90, i = 4.0 in/hr, A = 5 acres',
            'Q = 0.90 × 4.0 × 5 = 18 cfs',
          ],
        },
      },
      { say: 'C is a judgment number. Pavement and roofs run about 0.85 to 0.95, lawns about 0.1 to 0.3. Your local manual lists the values.' },
      { say: 'The method suits small basins, roughly under 200 acres. Larger ones need hydrograph methods. Check your local rules.' },
      {
        say: 'A real site has several surfaces. Weight each C by its area to get one composite C, then use it in Q = C i A.',
        board: {
          title: 'Composite C',
          lines: [
            '5 acres: 2 ac roofs and paving (C = 0.90)',
            '        3 ac lawn (C = 0.20)',
            'C = (0.90 × 2 + 0.20 × 3) ÷ 5 = 2.4 ÷ 5 = 0.48',
            'Q = 0.48 × 4.0 × 5 = 9.6 cfs',
            'All lawn: C = 0.20, Q = 4.0 cfs',
          ],
        },
      },
      { pause: 'Any questions? Notice that building on the 5 acres raised the peak from 4 to 9.6 cfs. That increase is what a drainage design must handle.' },
      { say: 'Come over to the demonstration table. Nadia has two small watersheds on tilted trays and a sprinkler. We will make it rain.' },
      {
        lab: {
          title: 'Two trays in the rain',
          at: 0,
          intro: 'One tray is packed sand, like a field. The other is sealed plastic with little blocks, like a parking lot. Same slope, same sprinkler.',
          steps: [
            { do: 'Start the sprinkler on both trays', see: 'The plastic tray sheds water at once and the beaker under it starts filling. The sand tray darkens and nothing comes out yet.' },
            {
              do: 'Watch the sand tray for two minutes',
              ask: 'Why does the sand tray not run off at first?',
              replies: ['It is not raining on it', 'The sand is soaking up water', 'The tray is flat'],
              right: 1,
              why: 'Infiltration. Dry sand takes in water until it fills up, so runoff is delayed and smaller. Dry soil does the same in a real storm.',
            },
            { do: 'Compare the beakers at the end', see: 'The plastic beaker holds several times more water than the sand one. Its flow also peaked earlier and higher. Paving raised the volume and the peak.' },
            {
              do: 'Keep the sprinkler on until the sand is soaked',
              ask: 'What happens to the sand tray’s runoff after the sand is full?',
              replies: ['It approaches the plastic tray’s rate', 'It stops forever', 'It becomes zero'],
              right: 0,
              why: 'Once the soil is saturated it cannot take more, so nearly all new rain runs off. A long wet spell can flood land that a short storm would not.',
            },
          ],
          record: 'In your own words: how does paving a field change the runoff from a storm?',
          after: 'Higher peak, larger volume, earlier arrival. That is the problem stormwater engineers solve.',
        },
      },
      {
        solve: {
          title: 'Peak runoff from a subdivision lot',
          prompt: 'A 6-acre site has 2 acres of roofs and pavement (`C = 0.85`) and 4 acres of lawn (`C = 0.25`). The design rainfall is `i = 3.5 in/hr`. Find the composite C, then the peak flow `Q = C i A`, in cfs.',
          answer: 9.45,
          tolerance: 0.15,
          unit: 'cfs',
          hints: [
            'Composite C = (0.85 × 2 + 0.25 × 4) ÷ 6 = (1.7 + 1.0) ÷ 6 = 0.45.',
            'Q = 0.45 × 3.5 × 6.',
          ],
          solution: 'C = (0.85 × 2 + 0.25 × 4) ÷ 6 = 2.7 ÷ 6 = 0.45. Q = C i A = 0.45 × 3.5 × 6 = 9.45 cfs, about 9.5 cfs.',
          after: 'About 9.5 cfs, around 4,200 gallons a minute. Now you know what the pipe has to carry.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do C, i and A stand for, and what happens to Q when a field is paved?',
          example: 'C is the share of rain that runs off, i is rainfall intensity, A is the drainage area. Paving raises C, so Q goes up.',
        },
      },
      { say: 'One inch of rain on one acre is about 27,000 gallons. Remember that, and every parking lot you see looks different.' },
    ],
    recap: [
      'A watershed is the land draining to one point. Paving it raises both the peak and the volume of runoff, and shortens the time to peak.',
      'A T-year storm has a 1 in T chance each year. Rainfall intensity depends on the storm’s duration and return period.',
      'The rational method is Q = C i A, with Q in cfs, i in inches per hour, A in acres. The rain used lasts for the time of concentration.',
      'For mixed land, weight each surface’s C by its area to get a composite C.',
    ],
    words: [
      { term: 'watershed', means: 'All the land that drains to one outlet.' },
      { term: 'runoff', means: 'Rain that flows over the ground instead of soaking in.' },
      { term: 'return period', means: 'A storm that happens on average once in T years, with a 1/T yearly chance.' },
      { term: 'time of concentration', means: 'Time for water from the farthest point to reach the outlet.' },
      { term: 'runoff coefficient (C)', means: 'The share of rain that becomes peak runoff, from 0 to 1.' },
      { term: 'cfs', means: 'Cubic feet per second, a unit of flow.' },
    ],
    homework: {
      deed: 'Map a watershed near you and estimate its runoff coefficient',
      how: 'On a free online map, pick a storm drain on your street. Look at the area that drains to it. Estimate how much is roof, pavement and lawn, assign C values (0.9, 0.9, 0.25) and compute a composite C. Which surface raises it most?',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce304-2',
    title: 'Open channels and Manning’s equation',
    minutes: 13,
    goals: [
      'Compute the area, wetted perimeter and hydraulic radius of a channel',
      'Use Manning’s equation to find velocity and flow in a channel',
      'Tell subcritical from supercritical flow with the Froude number',
    ],
    steps: [
      {
        say: 'Runoff has to go somewhere: a ditch, a gutter, a creek, a culvert. These are open channels, where gravity drives flow under a free surface.',
        board: {
          title: 'Open Channels',
          lines: [
            'Free surface at atmospheric pressure',
            'Gravity pulls, wall friction resists',
            'Uniform flow: the two balance',
            'Manning’s equation gives the answer',
          ],
        },
      },
      { say: 'If a channel keeps its shape and slope for a long way, the water settles to a steady depth and speed. That is uniform flow, at the normal depth.' },
      {
        say: 'Three shape numbers matter. Area A, wetted perimeter P (the length of wall touching water), and hydraulic radius R, which is A over P.',
        board: {
          title: 'Channel geometry',
          lines: [
            'Rectangle b wide, y deep:',
            'A = b × y',
            'P = b + 2y   (the top is not a wall)',
            'R = A ÷ P',
            'b = 4 ft, y = 2 ft: A = 8, P = 8, R = 1.0 ft',
          ],
        },
      },
      { say: 'R measures how well a shape moves water. More water and less wall means higher R and faster flow. Deep and narrow beats wide and shallow.' },
      {
        say: 'Robert Manning’s equation, from 1889, ties it together. In U.S. units, V is velocity in feet per second.',
        board: {
          title: 'Manning’s equation (U.S. units)',
          lines: [
            'V = (1.49 ÷ n) × R^(2/3) × S^(1/2)',
            'Q = V × A',
            'n: roughness   S: slope, ft per ft',
            'Concrete n = 0.013;  clean earth ditch n ≈ 0.022–0.025',
            'Grassed channel ≈ 0.03;  natural stream ≈ 0.03–0.05',
          ],
        },
      },
      {
        say: 'Example: concrete channel, 4 ft wide, 2 ft deep, slope 0.005. R is 1.0, so V = (1.49 ÷ 0.013) × √0.005 = 8.1 ft/s, and Q = 8.1 × 8 = 65 cfs.',
        board: {
          title: 'Worked example',
          lines: [
            'n = 0.013, S = 0.005, R = 1.0, A = 8 ft²',
            'V = 114.6 × 1.0 × 0.0707 = 8.1 ft/s',
            'Q = V × A = 8.1 × 8 = 65 cfs',
          ],
        },
      },
      {
        check: {
          ask: 'The same channel is lined with grass instead of concrete (n goes from 0.013 to about 0.030). What happens to the flow?',
          replies: ['It goes up', 'It goes down by more than half', 'It does not change', 'It doubles'],
          right: 1,
          why: 'Flow goes as 1 ÷ n. 0.013 ÷ 0.030 is about 0.43, so the grassed channel carries roughly 43 percent as much. Roughness costs capacity.',
        },
      },
      { say: 'Manning’s n is not derived. It was measured on real channels. Smooth concrete is low, weedy and rocky banks high, and rough channels slow the water.' },
      { say: 'Slope enters as a square root. Double the slope and the speed goes up only 41 percent. Steepness helps, but with diminishing returns.' },
      { say: 'Come over to the survey line. Slope is the one number Ezra measures with the level. Let us get it for a test ditch.' },
      {
        lab: {
          title: 'Measuring a channel’s slope',
          at: 2,
          intro: 'Ezra has a test ditch 40 feet long. He will level its bed at both ends with the level and rod from the surveying course.',
          steps: [
            { do: 'Read the rod at the upstream end', see: 'The level sits midway. The rod on the upstream bed reads 3.20 ft.' },
            { do: 'Read the rod at the downstream end', see: 'The rod on the downstream bed reads 3.60 ft. A larger reading means the ground is lower.' },
            {
              do: 'Find the drop and the slope',
              ask: 'The drop is 3.60 − 3.20 = 0.40 ft over 40 ft. What is the slope S?',
              replies: ['0.01 ft/ft', '0.10 ft/ft', '0.001 ft/ft'],
              right: 0,
              why: 'S = drop ÷ length = 0.40 ÷ 40 = 0.01 ft per ft, or 1 percent. Manning wants it as a plain decimal, not a percent.',
            },
            {
              do: 'Compare with a ditch at S = 0.04',
              ask: 'The slope is four times larger. How does the velocity change, other things equal?',
              replies: ['It quadruples', 'It doubles', 'It stays the same'],
              right: 1,
              why: 'V goes with the square root of S, and the square root of 4 is 2. Four times the slope gives twice the velocity.',
            },
          ],
          record: 'In your own words: why does Manning’s equation need a surveyed slope?',
          after: 'Surveying and hydraulics meet here. The level gives you S, and Manning turns it into a flow.',
        },
      },
      {
        solve: {
          title: 'Flow in a concrete channel',
          prompt: 'A rectangular concrete channel is 5 ft wide and flows 2 ft deep on a slope of `S = 0.004`, with `n = 0.013`. Use `Q = (1.49/n) A R^(2/3) S^(1/2)`. What is the flow, in cfs?',
          answer: 77.8,
          tolerance: 1,
          unit: 'cfs',
          hints: [
            'A = 5 × 2 = 10 ft². P = 5 + 2(2) = 9 ft. R = 10 ÷ 9 = 1.111 ft.',
            'R^(2/3) = 1.073, √0.004 = 0.0632. V = 114.6 × 1.073 × 0.0632 = 7.78 ft/s. Q = V × A.',
          ],
          solution: 'A = 10, P = 9, R = 1.111 ft. V = (1.49 ÷ 0.013) × 1.111^(2/3) × 0.004^(1/2) = 114.6 × 1.073 × 0.0632 = 7.78 ft/s. Q = 7.78 × 10 = 77.8 cfs.',
          after: 'About 78 cfs. In practice you often run it backward: given Q, find the depth, by trial.',
        },
      },
      { say: 'Backward is the usual job: you know the flow and want the depth. Try a depth, compute Q, adjust. A spreadsheet does it in seconds.' },
      {
        check: {
          ask: 'For the same 5-ft channel, depth 1.6 ft gives 57 cfs and 1.7 ft gives 62 cfs. About what depth carries 60 cfs?',
          replies: ['1.45 ft', '1.65 ft', '1.85 ft', '2.0 ft'],
          right: 1,
          why: 'Sixty is three-fifths of the way from 57 to 62, so the depth is about 1.6 + 0.06 = 1.66 ft. Bracketing and interpolating is how trial solutions work.',
        },
      },
      {
        say: 'One more number tells how the water behaves. The Froude number is velocity over √(g × depth). Below 1 the flow is calm; above 1, fast and shallow.',
        board: {
          title: 'Froude number',
          lines: [
            'Fr = V ÷ √(g × y),   g = 32.2 ft/s²',
            'Fr < 1: subcritical (deep, slow, calm)',
            'Fr = 1: critical',
            'Fr > 1: supercritical (shallow, fast)',
            'V = 3 ft/s, y = 4 ft:  Fr = 3 ÷ 11.35 = 0.26',
          ],
        },
      },
      { say: 'A hydraulic jump is where fast flow slams into slow flow: a standing, churning wave, as at a spillway’s foot. Engineers use it to burn off energy.' },
      { pause: 'Any questions on Manning? The roughness n is the hardest part. It is a measured value from tables or experience, not a derived one.' },
      {
        explain: {
          ask: 'Explain in your own words what hydraulic radius is and why a higher one carries more flow.',
          look: ['area', 'wetted', 'perimeter', 'friction', 'faster'],
          model: 'Hydraulic radius is the cross-section area divided by the wetted perimeter. A higher value means more water per length of wall, so less friction relative to the water and a faster flow.',
        },
      },
    ],
    recap: [
      'In an open channel, Manning’s equation gives V = (1.49 ÷ n) R^(2/3) S^(1/2) and Q = V × A, with R = A ÷ P.',
      'Rougher channels (higher n) carry less. Flow goes as 1 ÷ n and as the square root of the slope.',
      'To find the depth for a given flow, try depths and adjust until Q matches.',
      'The Froude number V ÷ √(g y) separates calm (below 1) from fast, shallow (above 1) flow.',
    ],
    words: [
      { term: 'open channel', means: 'A channel with a free water surface open to the air.' },
      { term: 'wetted perimeter', means: 'The length of channel wall in contact with the water.' },
      { term: 'hydraulic radius', means: 'Area divided by wetted perimeter.' },
      { term: 'Manning’s n', means: 'A roughness number for the channel lining.' },
      { term: 'normal depth', means: 'The steady depth of uniform flow in a channel.' },
      { term: 'Froude number', means: 'Velocity over √(g × depth); below 1 is subcritical.' },
    ],
    homework: {
      deed: 'Measure a ditch or gutter and estimate its capacity',
      how: 'Find a ditch, swale or curb gutter near you. Measure its width and the depth of a rain-filled flow (a tape works). Estimate the slope by laying a level on a straight board. Use Manning with n = 0.025 for dirt or 0.013 for concrete to estimate Q.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce304-3',
    title: 'Pipes under pressure: head loss and pumps',
    minutes: 14,
    goals: [
      'Apply continuity and the idea of head to a pipe',
      'Compute friction head loss with the Darcy–Weisbach equation',
      'Estimate the head and power a pump must supply',
    ],
    steps: [
      {
        say: 'Open channels run on gravity. A pressurized pipe is full, and water can climb hills if something pushes. Water mains and pump stations work this way.',
        board: {
          title: 'Pipes Under Pressure',
          lines: [
            'Continuity: Q = A × V',
            'Head: pressure, speed and height as feet of water',
            'Friction head loss h_f',
            'Pump head and horsepower',
          ],
        },
      },
      { say: 'Start with continuity. Water is not squeezed, so what flows in one end flows out the other. Flow is area times velocity, all along the pipe.' },
      { say: 'When a pipe narrows, the water speeds up. A 12-inch pipe carrying 3 cfs moves 3.8 ft/s. Through a 6-inch pipe the same water moves four times faster.' },
      {
        say: 'Engineers write energy as head: feet of water. Pressure head, velocity head and elevation head add up. One psi of pressure equals 2.31 feet of head.',
        board: {
          title: 'Energy as head',
          lines: [
            'H = p/γ + V²/2g + z',
            '1 psi = 2.31 ft of water',
            '40 psi = 92 ft of head',
            'Friction removes head along the pipe: h_f',
            'H1 = H2 + h_f',
          ],
        },
      },
      {
        check: {
          ask: 'A hydrant gauge reads 50 psi. About how many feet of water head is that?',
          replies: ['22 ft', '50 ft', '115 ft', '2.3 ft'],
          right: 2,
          why: 'Multiply by 2.31 ft per psi: 50 × 2.31 = 115.5 ft. A water tower 115 feet tall would give that pressure at its base.',
        },
      },
      { say: 'No pipe is frictionless. Water rubs the wall, loses energy, and the pressure drops along the way. That loss is what makes pumps necessary.' },
      { say: 'The lost head turns into a trace of heat. It is why a long, narrow pipe needs a stronger pump than a short, wide one.' },
      {
        say: 'Darcy–Weisbach gives the loss: it grows with length and velocity squared, and shrinks with diameter. The friction factor f depends on pipe and flow.',
        board: {
          title: 'Darcy–Weisbach',
          lines: [
            'h_f = f × (L ÷ D) × V² ÷ (2g)',
            'f: friction factor (about 0.015–0.03 for typical mains)',
            'D = 1 ft, L = 1,000 ft, Q = 3 cfs, f = 0.020',
            'V = 3 ÷ 0.785 = 3.82 ft/s,  V²/2g = 0.227 ft',
            'h_f = 0.020 × 1,000 × 0.227 = 4.5 ft',
          ],
        },
      },
      { say: 'Many water utilities use a simpler formula, Hazen–Williams, with a pipe-age number C. New plastic pipe is about 150. Old rusty iron falls toward 100.' },
      {
        solve: {
          title: 'Friction loss in a main',
          prompt: 'A 6-inch pipe (`D = 0.5 ft`) is 500 ft long and carries `Q = 0.5 cfs`. Use `h_f = f (L/D) V²/2g` with `f = 0.025` and `g = 32.2`. What is the head loss, in feet?',
          answer: 2.52,
          tolerance: 0.1,
          unit: 'ft',
          hints: [
            'Area = π × 0.5² ÷ 4 = 0.196 ft². V = 0.5 ÷ 0.196 = 2.55 ft/s.',
            'V²/2g = 6.48 ÷ 64.4 = 0.1007. L/D = 1,000. h_f = 0.025 × 1,000 × 0.1007.',
          ],
          solution: 'A = 0.196 ft², V = Q ÷ A = 2.55 ft/s, V²/2g = 0.1007 ft. h_f = 0.025 × (500 ÷ 0.5) × 0.1007 = 2.52 ft, about 1.1 psi.',
          after: 'About 2.5 feet, a little over 1 psi. Double the flow and the loss goes up about fourfold.',
        },
      },
      { pause: 'Questions so far? Friction loss grows with V squared, so it rises very fast as you push more water through a given pipe.' },
      { say: 'Come over to the demonstration table. Nadia has a pump, a tank and 100 feet of pipe with three pressure gauges. We will see the head disappear.' },
      {
        lab: {
          title: 'Pressure along a pipe',
          at: 0,
          intro: 'A pump pushes tank water through the pipe, held at a steady 40 psi at the start. Three gauges sit along it. Start with the valve closed.',
          steps: [
            { do: 'Read the gauges with the valve closed', see: 'All three read the same, 40 psi. With no flow there is no friction, so there is no loss. This is the static pressure.' },
            { do: 'Open the valve to 100 gpm and read again', see: 'The gauges read 38, 36 and 34 psi. Pressure falls steadily along the pipe: 2 psi per section. That is friction head loss.' },
            {
              do: 'Open the valve to 200 gpm',
              ask: 'The flow doubles. About how much does each section lose now?',
              replies: ['4 psi', 'about 7 or 8 psi', '16 psi'],
              right: 1,
              why: 'Loss rises with flow to about the 1.85 to 2 power. Twice the flow gives about 3.6 to 4 times the loss: 2 psi becomes 7 or 8 psi.',
            },
            { do: 'Read the third gauge at 200 gpm', see: 'It reads about 18 psi, so 22 psi of the 40 is gone. Pushing more flow spends head much faster than it moves water.' },
          ],
          record: 'In your own words: why does doubling the flow more than double the pressure lost?',
          after: 'Head loss grows with the square of flow, nearly. That is why pipes are sized to keep speed moderate: about 2 to 10 feet per second.',
        },
      },
      {
        say: 'A pump adds head. It must cover the lift, the friction and the pressure wanted at the end. Together that is the total dynamic head.',
        board: {
          title: 'Pump head and power',
          lines: [
            'TDH = static lift + friction loss + pressure wanted',
            'Water hp = Q(gpm) × H(ft) ÷ 3,960',
            'Brake hp = water hp ÷ efficiency',
            'Lift 40 ft + loss 12 ft = TDH 52 ft',
            '500 gpm, 70% efficient: 500 × 52 ÷ (3,960 × 0.70) = 9.4 hp',
          ],
        },
      },
      { say: 'Every pump has a curve: it gives high head at low flow and less head as flow rises. The system has a curve too, and the pump runs where the two cross.' },
      {
        check: {
          ask: 'Water must be lifted 60 ft through a pipe that loses 15 ft to friction. What total head must the pump supply, with no end pressure needed?',
          replies: ['45 ft', '60 ft', '75 ft', '900 ft'],
          right: 2,
          why: 'The pump has to lift the water and also overcome friction: 60 + 15 = 75 ft. Friction always adds to what the pump must do.',
        },
      },
      {
        solve: {
          title: 'Pump horsepower',
          prompt: 'A pump delivers `Q = 500 gpm` against a total head of `52 ft`. Its efficiency is 70 percent. Use `hp = Q × H ÷ (3,960 × efficiency)`. What brake horsepower is needed?',
          answer: 9.4,
          tolerance: 0.2,
          unit: 'hp',
          hints: [
            'Water horsepower = 500 × 52 ÷ 3,960 = 6.57 hp.',
            'Divide by the efficiency, 0.70.',
          ],
          solution: 'Water hp = 500 × 52 ÷ 3,960 = 6.57 hp. Brake hp = 6.57 ÷ 0.70 = 9.4 hp. A real design would then choose the next motor size up.',
          after: 'About 9.4 horsepower. Nearly a third of the power goes to heat, so efficiency matters over years of running.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a pump have to overcome, and what happens to friction loss if flow doubles?',
          example: 'A pump overcomes the lift, the friction loss and any pressure needed at the end. Doubling flow roughly quadruples friction loss.',
        },
      },
      { say: 'Next time you turn on a tap, think of the 92 feet of head that quietly stands behind it.' },
    ],
    recap: [
      'Continuity says Q = A × V: when a pipe narrows, the water speeds up. Pressure can be written as head: 1 psi is 2.31 ft.',
      'Friction takes head along the pipe: h_f = f (L ÷ D) V²/2g. It grows with length and roughly with flow squared.',
      'A pump supplies the total dynamic head: static lift plus friction loss plus any pressure wanted.',
      'Pump power in horsepower is Q(gpm) × H(ft) ÷ (3,960 × efficiency).',
    ],
    words: [
      { term: 'head', means: 'Energy per pound of water, shown as feet of water.' },
      { term: 'continuity', means: 'Flow in equals flow out: Q = A × V.' },
      { term: 'head loss', means: 'Energy lost to friction as water moves through a pipe.' },
      { term: 'friction factor (f)', means: 'A number for how rough the pipe is and how the water moves.' },
      { term: 'total dynamic head', means: 'The lift, friction and end pressure a pump must cover.' },
      { term: 'brake horsepower', means: 'Power the motor must supply the pump, after efficiency.' },
    ],
    homework: {
      deed: 'Find your home’s water pressure and turn it into feet of head',
      how: 'Screw a cheap pressure gauge onto an outdoor spigot (or find one at your building). Read the static pressure in psi with no water running, then multiply by 2.31 for feet of head. Then run a tap and read it again. How much did it drop?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce304-4',
    title: 'Stormwater: inlets, detention and clean water',
    minutes: 14,
    goals: [
      'Describe how storm drains collect and carry runoff, and size a storm pipe',
      'Estimate the storage a detention pond needs',
      'Explain why stormwater quality matters and name ways to treat it',
    ],
    steps: [
      {
        say: 'Last lesson. A subdivision adds roofs and streets, so the peak goes up. Our job: collect the water safely, hold it back, and keep it clean.',
        board: {
          title: 'Stormwater',
          lines: [
            'Inlets and storm pipes: collect and carry',
            'Detention: hold it back, release it slowly',
            'Water quality: treat the first flush',
            'Goal: leave the site no worse than we found it',
          ],
        },
      },
      { say: 'A curb inlet is where a street drains to a pipe. Water runs along the gutter and the inlet catches what it can. The rest, the bypass, flows on.' },
      { say: 'We limit how far water spreads into the street. If it reaches the driving lane, cars hydroplane. Inlets are spaced to keep the spread small.' },
      { say: 'Storm pipes are sized with the rational method for the flow and Manning’s equation for the pipe, designed to flow just full. Try the numbers.' },
      {
        say: 'For a pipe flowing full, R is D over 4. Here is a 24-inch concrete pipe at 1 percent slope.',
        board: {
          title: 'Storm pipe flowing full',
          lines: [
            'R = D ÷ 4 = 0.5 ft,  A = π D² ÷ 4 = 3.14 ft²',
            'n = 0.013, S = 0.01',
            'V = (1.49 ÷ 0.013) × 0.5^(2/3) × 0.1 = 7.2 ft/s',
            'Q = V × A = 7.2 × 3.14 = 22.7 cfs',
            'Typical limits: V at least 2.5–3 ft/s so silt moves',
          ],
        },
      },
      {
        check: {
          ask: 'A drain must carry 18 cfs at 1% slope, n = 0.013. Flowing full, an 18-inch pipe passes about 10.5 cfs, a 24-inch 22.7. Smallest that works?',
          replies: ['12-inch', '18-inch', '24-inch', '30-inch'],
          right: 2,
          why: 'The 18-inch carries only about 10.5 cfs, short of 18. The 24-inch carries 22.7 cfs, enough. Choose the smallest standard size that passes the design flow.',
        },
      },
      {
        check: {
          ask: 'What does a curb inlet’s bypass flow mean?',
          replies: ['Water the inlet does not catch, which flows on down the gutter', 'Water pumped uphill', 'Water that soaks in', 'A blocked pipe'],
          right: 0,
          why: 'A single inlet cannot catch everything when the gutter flow is large. The bypass goes on to the next inlet down the street, which is why inlets are placed in a series.',
        },
      },
      { say: 'Now the bigger problem. The 5-acre site from Lesson One goes from 4 cfs as lawn to 18 cfs once paved. If it all goes downstream, the creek floods.' },
      { say: 'The usual rule: after development, peak flow must not exceed the peak from the land before. A detention pond stores water and lets it out slowly.' },
      {
        say: 'A first estimate treats the storm as a triangle. The pond releases a steady Qo. The volume that must be stored is the part of the triangle above Qo.',
        board: {
          title: 'Detention storage (first estimate)',
          lines: [
            'V = ½ × tb × (Qp − Qo)² ÷ Qp',
            'Qp: peak inflow   Qo: allowed outflow   tb: storm base time',
            'Qp = 18 cfs, Qo = 4 cfs, tb = 3,600 s (1 hour)',
            'V = 0.5 × 3,600 × 14² ÷ 18 = 19,600 ft³',
            '43,560 ft³ = 1 acre-foot, so about 0.45 acre-ft',
          ],
        },
      },
      { say: 'This is a rough but usually safe estimate. It assumes a steady outlet. A real pond is routed hour by hour as the outlet flow rises with depth.' },
      { pause: 'Any questions so far? Remember that the pond does not remove water. It delays it, so the creek sees a lower, longer flow instead of one big surge.' },
      { say: 'Come over to the demonstration table. Nadia has a model pond with an outlet pipe and a pump for the incoming storm.' },
      {
        lab: {
          title: 'A pond with a small outlet',
          at: 0,
          intro: 'The model pond has a small round outlet near the bottom. We will pour in a surge of water and watch the outflow.',
          steps: [
            { do: 'Pour the surge in over one minute', see: 'The incoming flow is high for a short time. The pond level climbs fast.' },
            {
              do: 'Watch the outlet during the surge',
              ask: 'How does the outlet flow compare with the surge’s peak inflow?',
              replies: ['Much lower', 'The same', 'Higher'],
              right: 0,
              why: 'The outlet is small, so it passes only a trickle at first. The rest is stored in the pond. That is detention: a high peak squeezed into a low one.',
            },
            { do: 'Keep watching after the pour stops', see: 'The outlet keeps running for several more minutes, falling as the pond drains. The peak outflow comes later than the peak inflow.' },
            {
              do: 'Make the outlet pipe larger and try again',
              ask: 'What happens to the stored volume and the peak outflow?',
              replies: ['Less storage, higher peak outflow', 'More storage, lower peak outflow', 'No change'],
              right: 0,
              why: 'A bigger outlet lets water leave faster, so less piles up. The pond stays smaller and the peak leaving rises. Outlet size and pond size are chosen together.',
            },
          ],
          record: 'In your own words: how does a detention pond change the shape of the flow that leaves a site?',
          after: 'Lower peak, later peak, longer tail. The same water; the creek never feels the surge.',
        },
      },
      {
        solve: {
          title: 'Pond storage',
          prompt: 'A development produces a triangular storm hydrograph with `Qp = 12 cfs` and a base time `tb = 2,400 s`. The pond may release at most `Qo = 3 cfs`. Using `V = ½ tb (Qp − Qo)² ÷ Qp`, what storage is needed, in cubic feet?',
          answer: 8100,
          tolerance: 50,
          unit: 'ft³',
          hints: [
            'Qp − Qo = 12 − 3 = 9 cfs. Square it: 81.',
            'V = 0.5 × 2,400 × 81 ÷ 12 = 1,200 × 6.75.',
          ],
          solution: '(Qp − Qo)² = 81. V = 0.5 × 2,400 × 81 ÷ 12 = 1,200 × 6.75 = 8,100 ft³, about 0.19 acre-foot.',
          after: '8,100 cubic feet: about a pond 90 feet by 90 feet and one foot deep. A pond is just a hole with an outlet.',
        },
      },
      {
        say: 'Last, quality. Storm drains mostly run straight to streams, untreated. Oil, fertilizer, pet waste and silt wash in. Only rain belongs down the drain.',
        board: {
          title: 'Stormwater quality',
          lines: [
            'First flush: the early runoff often carries the most',
            '1 in of rain on 1 acre ≈ 27,000 gal (3,630 ft³)',
            'Many states treat the first 0.5–1 inch of runoff',
            'Rain garden (bioretention), swale, permeable paving',
            'Wet pond: lets solids settle',
          ],
        },
      },
      { say: 'In the U.S., cities and counties hold stormwater permits under the Clean Water Act. Developers must show they slow and treat runoff to get one.' },
      {
        solve: {
          title: 'The first inch',
          prompt: 'A parking lot of 2 acres sheds 1 inch of rain, all of it as runoff. One acre-inch is about 27,154 gallons. About how many gallons is that, in thousands?',
          answer: 54.3,
          tolerance: 0.5,
          unit: 'thousand gal',
          hints: [
            'Gallons = acres × 27,154 for one inch.',
            '2 × 27,154 = 54,308 gallons.',
          ],
          solution: '2 acres × 27,154 gal per acre-inch = 54,308 gallons, about 54.3 thousand. That is what a water-quality basin for the lot would need to hold.',
          after: 'Fifty-four thousand gallons from one inch of rain. A rain garden next to the lot can take a good share of it.',
        },
      },
      {
        note: {
          prompt: 'Pick a place near you where runoff gathers. What would you build there: a pond, a rain garden, a swale?',
          example: 'The school parking lot has a low corner. I would put a rain garden there so the first flush soaks in before it reaches the drain.',
        },
      },
      { say: 'That is the cycle: collect it, slow it, clean it, send it on. Nobody should notice your drainage design. That is how you know it works.' },
    ],
    recap: [
      'Inlets collect gutter flow, and spacing keeps the spread out of the driving lane. A storm pipe is sized for the design flow with Manning’s equation.',
      'Paving raises the peak. A detention pond stores part of the storm and releases it slowly, so the peak leaving stays at its old level.',
      'A first estimate of storage is V = ½ tb (Qp − Qo)² ÷ Qp.',
      'Runoff carries pollution. One inch on one acre is about 27,000 gallons, and rain gardens, swales and wet ponds treat it.',
    ],
    words: [
      { term: 'inlet', means: 'An opening that lets street runoff enter a storm drain.' },
      { term: 'bypass', means: 'Gutter flow that passes an inlet without entering it.' },
      { term: 'detention pond', means: 'A basin that stores runoff and releases it slowly.' },
      { term: 'hydrograph', means: 'A graph of flow against time.' },
      { term: 'first flush', means: 'The early part of a storm’s runoff, often the dirtiest.' },
      { term: 'bioretention', means: 'A planted basin (rain garden) that soaks in and filters runoff.' },
    ],
    homework: {
      deed: 'Trace where one storm drain on your street goes',
      how: 'Pick a storm drain near you. Using your city’s free storm-sewer map or a walk, find where it discharges: a pond, a creek, a river. Write down what is near the outlet and one thing that could wash into it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A field is paved over. Compared with the old field, what happens to the runoff from a storm?',
    replies: [
      'The peak is higher and arrives sooner',
      'The peak is lower',
      'The volume drops',
      'Nothing changes',
    ],
    right: 0,
    why: 'Pavement stops infiltration and speeds the flow, so more water runs off, faster. Peak and volume both rise, and the peak comes sooner.',
  },
  {
    ask: 'A 25-year storm has what chance of happening in any one year?',
    replies: ['25%', '40%', '2.5%', '4%'],
    right: 3,
    why: 'A T-year storm has a 1 in T chance each year: 1 ÷ 25 = 0.04, or 4 percent.',
  },
  {
    ask: 'A 10-acre site has C = 0.40 and the design rainfall is i = 3.0 in/hr. What is the peak flow by the rational method?',
    replies: ['1.2 cfs', '7.5 cfs', '12 cfs', '30 cfs'],
    right: 2,
    why: 'Q = C i A = 0.40 × 3.0 × 10 = 12 cfs. Units: inches per hour times acres is almost exactly cfs.',
  },
  {
    ask: 'A 2-acre roof and paved area (C = 0.90) joins 3 acres of lawn (C = 0.20). What is the composite C?',
    replies: ['0.48', '0.55', '1.10', '0.20'],
    right: 0,
    why: 'Weight by area: (0.90 × 2 + 0.20 × 3) ÷ 5 = 2.4 ÷ 5 = 0.48. A plain average of 0.90 and 0.20 would be wrong because the areas differ.',
  },
  {
    ask: 'A rectangular channel is 6 ft wide and 2 ft deep. What is its hydraulic radius?',
    replies: ['1.2 ft', '2.0 ft', '1.5 ft', '0.75 ft'],
    right: 0,
    why: 'A = 6 × 2 = 12 ft². The wetted perimeter is the bottom and two sides: 6 + 2 + 2 = 10 ft. R = 12 ÷ 10 = 1.2 ft.',
  },
  {
    ask: 'In Manning’s equation, what happens to the flow in a channel if the slope is made four times as steep, with everything else the same?',
    replies: [
      'It is four times larger',
      'It is sixteen times larger',
      'It is twice as large',
      'It does not change',
    ],
    right: 2,
    why: 'Velocity goes as the square root of slope, and the square root of 4 is 2. Flow doubles.',
  },
  {
    ask: 'Flow in a channel has a Froude number of 1.8. How would you describe it?',
    replies: ['Subcritical', 'Critical', 'Stagnant', 'Supercritical'],
    right: 3,
    why: 'Fr above 1 is supercritical: fast and shallow. Below 1 is subcritical, and exactly 1 is critical.',
  },
  {
    ask: 'A pressure gauge on a water main reads 60 psi. About how much head is that, in feet of water?',
    replies: ['26 ft', '139 ft', '60 ft', '1,000 ft'],
    right: 1,
    why: 'Multiply by 2.31 ft per psi: 60 × 2.31 = 138.6 ft. That is the height of a water column that would give 60 psi at its base.',
  },
  {
    ask: 'A pump must lift water 30 ft, overcome 10 ft of friction loss and deliver 20 ft of head at the end. What total dynamic head is that?',
    replies: ['20 ft', '30 ft', '60 ft', '40 ft'],
    right: 2,
    why: 'Add the three: 30 + 10 + 20 = 60 ft. A pump has to supply every foot the system uses.',
  },
  {
    ask: 'What is the main job of a detention pond?',
    replies: [
      'To remove water from the watershed',
      'To store runoff and release it slowly, lowering the peak',
      'To raise the groundwater to the surface',
      'To make runoff arrive sooner',
    ],
    right: 1,
    why: 'A detention pond delays the water. It does not remove it, but the peak that leaves is lower and later, which protects the stream downstream.',
  },
];
