// CE 304 — Water Resources Engineering. Professor Dana Yellowhorse, the Strong
// Floor, in the Builders' Yard. Sixteen lessons in four units and the final test; the shape is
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
  // ═════════════════════ Unit 2 · Practice ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce304-5',
    title: 'Peak flow in practice: time of concentration and rain',
    minutes: 13,
    goals: [
      'Estimate a time of concentration with the Kirpich formula',
      'Read a design rainfall intensity for that duration from a rain table',
      'Catch the common mistakes in a rational-method calculation',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In Unit One you used Q = C i A with i handed to you. Now you find i yourself, the way a designer has to.',
        board: {
          title: 'Practice: finding i',
          lines: [
            '1. Find the time of concentration, tc',
            '2. Read i for a storm lasting tc, at the design return period',
            '3. Q = C × i × A',
            '4. Check units and sense before you trust it',
          ],
        },
      },
      { say: 'The design storm lasts tc because that is the shortest rain in which the whole watershed is sending water at once. Shorter rain is fiercer.' },
      {
        say: 'For a small rural basin, one classic estimate is the Kirpich formula. It needs only the flow path’s length and its average slope.',
        board: {
          title: 'Kirpich formula (U.S. units)',
          lines: [
            'tc = 0.0078 × L^0.77 × S^−0.385   (minutes)',
            'L: longest flow path, in feet',
            'S: its average slope, ft per ft',
            'Paved areas run faster: many manuals scale it down',
            'Most manuals set a minimum tc of 5 or 10 minutes',
          ],
        },
      },
      {
        say: 'Worked: a path 1,000 ft long falls 20 ft, so S = 0.02. L^0.77 is 204 and S^−0.385 is 4.51. tc = 0.0078 × 204 × 4.51, about 7.2 minutes.',
      },
      { say: 'Your manual may name another method, such as the NRCS velocity method, which splits the path into sheet, shallow and channel flow. Use what it names.' },
      {
        solve: {
          title: 'Time of concentration',
          prompt: 'A small watershed’s longest flow path is `1,500 ft` long and drops `45 ft`. Use Kirpich: `tc = 0.0078 L^0.77 S^-0.385` minutes. What is tc?',
          answer: 8.4,
          tolerance: 0.3,
          unit: 'minutes',
          hints: [
            'S = 45 ÷ 1,500 = 0.03 ft/ft.',
            '1,500^0.77 ≈ 279 and 0.03^−0.385 ≈ 3.86. Multiply by 0.0078.',
          ],
          solution: 'S = 45 ÷ 1,500 = 0.03. L^0.77 = 1,500^0.77 ≈ 279. S^−0.385 = 0.03^−0.385 ≈ 3.86. tc = 0.0078 × 279 × 3.86 ≈ 8.4 minutes.',
          after: 'About eight and a half minutes. Now you know which column of the rain table to read.',
        },
      },
      { say: 'A paved lot with short, steep paths may come out at two or three minutes. That is why the minimum exists: rain tables are thin that short.' },
      {
        say: 'Next, the rain. In the U.S., NOAA Atlas 14 gives rainfall depths for each duration and return period, by place. Its free web server is PFDS.',
        board: {
          title: 'From the rain table to i',
          lines: [
            'NOAA Atlas 14 (PFDS) or your local IDF table',
            'Row: duration = tc.  Column: return period',
            'Depths in inches: divide by hours to get in/hr',
            '10-min depth 0.85 in → i = 0.85 ÷ (10/60) = 5.1 in/hr',
            'Many cities print an IDF curve already in in/hr',
          ],
        },
      },
      {
        check: {
          ask: 'A table gives 0.70 inches of rain for a 15-minute duration. What is the intensity?',
          replies: ['0.70 in/hr', '2.8 in/hr', '10.5 in/hr', '0.18 in/hr'],
          right: 1,
          why: 'Fifteen minutes is a quarter hour, so i = 0.70 ÷ 0.25 = 2.8 inches per hour. Using the depth as the intensity is a common slip that undersizes every pipe.',
        },
      },
      {
        say: 'The mistakes that really happen are few and they repeat. Keep this list beside you when you check your own work, or a colleague’s.',
        board: {
          title: 'Mistakes that repeat',
          lines: [
            'Area left in square feet (43,560 ft² = 1 acre)',
            'A depth used as an intensity',
            'Rain read for 1 hour when tc is 10 minutes',
            'C for pavement used on the whole site',
            'Wrong return period: read the manual’s design storm',
          ],
        },
      },
      {
        check: {
          ask: 'A friend gets Q = 39,000 cfs for a 2-acre parking lot. What most likely went wrong?',
          replies: ['The rain was too heavy', 'The area was left in square feet', 'C was too low', 'Nothing; lots make big flows'],
          right: 1,
          why: 'Two acres is 87,120 ft². Used as A, it makes Q about 43,560 times too big. A 2-acre lot gives single-digit cfs. A sanity check catches it at once.',
        },
      },
      { say: 'Your turn on a whole site. Do every step, and before you type the answer, ask: is this a number a curb inlet could catch?' },
      {
        solve: {
          title: 'A site from start to finish',
          prompt: 'A lot of `87,120 ft²` has a composite `C = 0.70`. Its tc is 10 minutes, and the 10-year, 10-minute rainfall depth is `0.85 in`. Find i in in/hr, then Q in cfs.',
          answer: 7.14,
          tolerance: 0.1,
          unit: 'cfs',
          hints: [
            'A = 87,120 ÷ 43,560 = 2 acres. i = 0.85 ÷ (10/60) = 5.1 in/hr.',
            'Q = 0.70 × 5.1 × 2.',
          ],
          solution: 'A = 87,120 ÷ 43,560 = 2.0 acres. i = 0.85 in ÷ 0.1667 hr = 5.1 in/hr. Q = C i A = 0.70 × 5.1 × 2.0 = 7.14 cfs.',
          after: 'About 7 cfs, a believable number for two acres of mostly paved lot. That is the sense check passing.',
        },
      },
      { say: 'Some manuals raise C for rare storms, since wet soil soaks in less: by 1.1 at 25 years, 1.2 at 50 and 1.25 at 100, never above 1.' },
      { say: 'And keep a record. Write each number with its source: the manual’s page, the Atlas 14 table, the map you measured from. A checker will ask.' },
      { pause: 'Any questions so far? The steps are always the same. The care is in the units and in reading the right row of the table.' },
      {
        note: {
          prompt: 'Write your own checklist of three things you will check before you trust any peak-flow number.',
          example: 'Area in acres, not square feet. Rain read for a duration equal to tc. Q compared with a similar site so the size makes sense.',
        },
      },
      { say: 'A designer does this a dozen times a day. Done slowly and checked, it becomes quick, and the checking stays.' },
      { say: 'Next time we take these flows into channels, and size the ditch itself.' },
    ],
    recap: [
      'The design storm lasts the time of concentration. The Kirpich formula estimates tc from the flow path’s length and slope.',
      'Rain tables such as NOAA Atlas 14 give depths. Divide a depth by its duration in hours to get the intensity.',
      'The common mistakes: square feet left as acres, a depth used as an intensity, the wrong duration or return period.',
      'Always check that the answer is a size the real site could make.',
    ],
    words: [
      { term: 'Kirpich formula', means: 'An estimate of time of concentration from flow-path length and slope.' },
      { term: 'IDF curve', means: 'Intensity–duration–frequency: rain intensity for each storm length and return period.' },
      { term: 'NOAA Atlas 14', means: 'The U.S. government’s rainfall frequency tables, free online.' },
      { term: 'design storm', means: 'The rainfall a structure is sized for, set by the local manual.' },
      { term: 'sanity check', means: 'A quick test that an answer is the right size before trusting it.' },
    ],
    homework: {
      deed: 'Look up your town’s design rainfall and find i for a 10-minute storm',
      how: 'Open NOAA’s free Precipitation Frequency Data Server, click your town, and read the 10-minute depth for the 10-year storm. Divide by 1/6 hour to get i in in/hr. Then use your Lesson One composite C and street-drain area to compute a peak Q. Write the steps on one page.',
      link: 'https://hdsc.nws.noaa.gov/pfds/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce304-6',
    title: 'Sizing a grassed ditch: trapezoids and limits',
    minutes: 13,
    goals: [
      'Compute area, wetted perimeter and hydraulic radius of a trapezoidal channel',
      'Check a channel against a velocity limit and add freeboard',
      'Find the flow in a real ditch on your own',
    ],
    steps: [
      {
        say: 'Most roadside ditches and swales are not rectangles. They are trapezoids with sloping grass sides. Today we size one properly.',
        board: {
          title: 'The trapezoid',
          lines: [
            'Bottom width b, depth y, side slope z : 1',
            '(z feet across for every 1 foot up)',
            'A = (b + z y) × y',
            'P = b + 2 y √(1 + z²)',
            'R = A ÷ P',
          ],
        },
      },
      { say: 'Gentle side slopes, often 3:1 or flatter, can be mowed and are safer to drive into. Steep sides wash out and trap a car.' },
      {
        say: 'Worked: b = 4 ft, y = 2 ft, z = 2. A = (4 + 4) × 2 = 16 ft². P = 4 + 2 × 2 × √5 = 12.9 ft. R = 1.24 ft.',
        board: {
          title: 'Worked: grassed ditch',
          lines: [
            'b = 4, y = 2, z = 2:  A = 16 ft², P = 12.9 ft, R = 1.24 ft',
            'Grass n = 0.030, S = 0.005',
            'V = (1.49 ÷ 0.030) × 1.24^(2/3) × √0.005 = 4.0 ft/s',
            'Q = V × A = 4.0 × 16 = 65 cfs',
          ],
        },
      },
      {
        check: {
          ask: 'A trapezoid ditch has b = 2 ft, z = 3, and flows 1 ft deep. What is its area?',
          replies: ['3 ft²', '5 ft²', '6 ft²', '8 ft²'],
          right: 1,
          why: 'A = (b + z y) × y = (2 + 3 × 1) × 1 = 5 ft². Each side adds a triangle 3 ft wide and 1 ft high, which is 1.5 ft² each, plus the 2 ft² middle.',
        },
      },
      { say: 'A grassed channel has a speed limit. Too fast and it scours. Good grass often takes about 4 to 6 ft/s, bare earth far less. Check your manual.' },
      { say: 'Too slow is a problem too. Below about 2 ft/s, silt settles out and the ditch slowly fills. A good design sits between the two.' },
      {
        say: 'Then freeboard: extra depth above the design water surface, often half a foot to a foot, for waves, debris and storms bigger than the design.',
        board: {
          title: 'Design checks',
          lines: [
            'Capacity: Q at normal depth ≥ design Q',
            'Velocity: below the lining’s limit (no scour)',
            'Velocity: not so slow that silt settles',
            'Freeboard: often 0.5–1 ft above the water',
            'Side slopes you can mow and drive out of',
          ],
        },
      },
      {
        check: {
          ask: 'A ditch carries its design flow at 7 ft/s in plain grass. What do you do?',
          replies: ['Accept it; it carries the flow', 'Make it narrower', 'Flatten the slope with drops, or line it with rock or mats', 'Remove the grass'],
          right: 2,
          why: 'Seven ft/s will tear up grass. Lower the speed with a flatter slope and small drop structures, or armor the channel with riprap or a turf mat rated for it.',
        },
      },
      {
        say: 'When a grass ditch is too fast, there are a few standard fixes. Each costs money, so we try the cheap one first.',
        board: {
          title: 'When it is too fast',
          lines: [
            'Widen the bottom: same flow, shallower, slower',
            'Flatten the slope with small drops (check dams)',
            'Turf reinforcement mat: grass with a net in it',
            'Riprap: a lining of placed rock',
            'Concrete only where nothing else will hold',
          ],
        },
      },
      { say: 'Your turn. Here is a swale behind a row of houses. Work the shape numbers first, carefully, since everything after uses R.' },
      {
        solve: {
          title: 'Hydraulic radius of a swale',
          prompt: 'A grassed swale has bottom width `b = 3 ft`, side slopes `z = 3`, and flows `y = 1.5 ft` deep. Find A, P, and the hydraulic radius `R = A ÷ P`, in feet.',
          answer: 0.90,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'A = (3 + 3 × 1.5) × 1.5 = 7.5 × 1.5 = 11.25 ft².',
            'P = 3 + 2 × 1.5 × √10 = 3 + 9.49 = 12.49 ft. R = A ÷ P.',
          ],
          solution: 'A = (b + z y) y = (3 + 4.5) × 1.5 = 11.25 ft². P = b + 2y√(1 + z²) = 3 + 3 × 3.162 = 12.49 ft. R = 11.25 ÷ 12.49 = 0.90 ft.',
          after: 'R of 0.90 ft. Wide and shallow shapes have a low R, which is why they flow slowly.',
        },
      },
      { say: 'Now on your own: the flow. Same swale, a little rougher than mown grass, on a gentle slope.' },
      {
        solve: {
          title: 'Capacity of the swale',
          prompt: 'The same swale (`A = 11.25 ft²`, `R = 0.90 ft`) has `n = 0.035` and `S = 0.004`. Use `V = (1.49/n) R^(2/3) S^(1/2)` and `Q = V A`. What is Q, in cfs?',
          answer: 28.3,
          tolerance: 0.6,
          unit: 'cfs',
          hints: [
            '1.49 ÷ 0.035 = 42.6. 0.90^(2/3) = 0.933. √0.004 = 0.0632.',
            'V = 42.6 × 0.933 × 0.0632 = 2.51 ft/s. Q = 2.51 × 11.25.',
          ],
          solution: 'V = (1.49 ÷ 0.035) × 0.90^(2/3) × 0.004^(1/2) = 42.6 × 0.933 × 0.0632 = 2.51 ft/s. Q = 2.51 × 11.25 = 28.3 cfs. The speed is well under a grass limit, so it will not scour.',
          after: 'About 28 cfs at 2.5 ft/s: safe for grass. Add freeboard and you have a design.',
        },
      },
      { pause: 'Any questions so far? Notice we checked the velocity, not just the flow. A ditch that carries the water but tears itself up has failed.' },
      { say: 'Come over to the demonstration table. Nadia has a glass flume that tilts, so we can watch slope change the water.' },
      {
        lab: {
          title: 'A tilting flume',
          at: 0,
          intro: 'The flume is a glass channel with a pump feeding it a steady flow. Nadia will change only its slope, and we watch the depth and speed.',
          steps: [
            { do: 'Set the flume nearly flat', see: 'The water runs deep and slow. A drop of dye drifts along lazily, and the surface is smooth.' },
            {
              do: 'Tilt the flume steeper',
              ask: 'Same flow, steeper slope. What happens to the depth?',
              replies: ['It gets shallower', 'It gets deeper', 'It stays the same'],
              right: 0,
              why: 'Steeper slope means faster water. Q = V A stays the same, so with V up, A and the depth go down. The dye now shoots past.',
            },
            { do: 'Put a low gate near the downstream end', see: 'The fast, shallow water hits the slow water backed up by the gate and leaps up in a churning wall: a hydraulic jump.' },
            {
              do: 'Feel why the jump matters',
              ask: 'Where would a channel lining wear out fastest?',
              replies: ['At and just past the jump', 'Far upstream in calm water', 'Nowhere; water is soft'],
              right: 0,
              why: 'A jump churns and scours. Engineers place it on purpose on a concrete apron or stilling basin, where the energy can be lost without damage.',
            },
          ],
          record: 'In your own words: what happens to depth and speed when the same flow runs down a steeper channel?',
          after: 'Faster and shallower, and where it slows suddenly, it jumps. Design the place it jumps, or it will choose one for you.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check that a grassed ditch you designed is safe, not just big enough.',
          look: ['velocity', 'scour', 'freeboard', 'side slope'],
          model: 'First I check Q at normal depth is at least the design flow. Then I check the velocity is below the grass’s scour limit but fast enough to carry silt. I add freeboard, and keep the side slopes gentle enough to mow and drive out of.',
        },
      },
      { say: 'The common mistake here is P. People forget the sides are sloped and use b + 2y, as for a rectangle. Check P against a sketch.' },
      { say: 'Next lesson we go back into pipes, with the losses at every bend and valve.' },
    ],
    recap: [
      'For a trapezoid, A = (b + z y) y and P = b + 2y√(1 + z²); R = A ÷ P.',
      'Size with Manning, then check the velocity against the lining’s scour limit and against silting.',
      'Add freeboard above the design water surface, and keep side slopes gentle.',
      'Steeper slopes make water faster and shallower; where it slows suddenly it forms a hydraulic jump.',
    ],
    words: [
      { term: 'trapezoidal channel', means: 'A channel with a flat bottom and sloping sides.' },
      { term: 'side slope', means: 'How many feet across for each foot up, written z : 1.' },
      { term: 'swale', means: 'A shallow, grassed channel that carries and slows runoff.' },
      { term: 'scour', means: 'Erosion of a channel’s bed or sides by fast water.' },
      { term: 'freeboard', means: 'Extra depth left above the design water surface.' },
      { term: 'hydraulic jump', means: 'A sudden rise where fast, shallow flow meets slow, deep flow.' },
    ],
    homework: {
      deed: 'Check a roadside ditch near you for capacity and scour',
      how: 'From a safe spot off the road, in dry weather, pace or tape a ditch’s top width and estimate its depth and side slopes. Never stand in a ditch with water flowing. Sketch it, compute A, P and R, and estimate Q with n = 0.035 and a slope you guess from the road. Note any bare or eroded spots.',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce304-7',
    title: 'Pipes in practice: velocity, fittings and the pump curve',
    minutes: 13,
    goals: [
      'Find the velocity in a pipe from a flow in gallons per minute',
      'Add up the minor losses at entrances, bends, valves and exits',
      'Find where a pump runs from its curve and the system curve',
    ],
    steps: [
      {
        say: 'In Lesson Three you met friction loss and pump head. Today we do it as a plant engineer does: from a flow in gallons a minute to a pump that works.',
        board: {
          title: 'Pipes in practice',
          lines: [
            '1. Flow to velocity: V = Q ÷ A',
            '2. Friction loss along the pipe',
            '3. Minor losses at every fitting',
            '4. The pump runs where its curve meets the system’s',
          ],
        },
      },
      { say: 'Water people speak gallons per minute; hydraulics wants cubic feet per second. One cfs is 448.8 gpm. Convert first, every time.' },
      {
        say: 'Pipe sizes are in inches; the area must be in square feet. An 8-inch pipe is 0.667 ft across, so A = π × 0.667² ÷ 4 = 0.349 ft².',
        board: {
          title: 'Velocity, step by step',
          lines: [
            '500 gpm ÷ 448.8 = 1.11 cfs',
            'D = 8 in = 0.667 ft;  A = π D² ÷ 4 = 0.349 ft²',
            'V = Q ÷ A = 1.11 ÷ 0.349 = 3.2 ft/s',
            'Water mains are often designed near 2–5 ft/s',
          ],
        },
      },
      {
        solve: {
          title: 'Velocity in a service pipe',
          prompt: 'A `6-inch` pipe carries `1.0 cfs`. What is the velocity, in ft/s? (`A = π D² ÷ 4`, with D in feet.)',
          answer: 5.09,
          tolerance: 0.06,
          unit: 'ft/s',
          hints: [
            'D = 6 in = 0.5 ft. A = π × 0.5² ÷ 4 = 0.196 ft².',
            'V = 1.0 ÷ 0.196.',
          ],
          solution: 'D = 0.5 ft. A = 3.1416 × 0.25 ÷ 4 = 0.1963 ft². V = Q ÷ A = 1.0 ÷ 0.1963 = 5.09 ft/s.',
          after: 'About 5 ft/s. Use D = 6 by mistake and you get a speed 144 times too small. Units first.',
        },
      },
      { say: 'Engineers keep velocity in a band. Too slow and sediment settles; too fast and a closing valve slams the pipe with water hammer.' },
      { say: 'Friction along a long pipe is the big loss. But every entrance, elbow, tee and valve costs a little more. Those are minor losses.' },
      {
        say: 'Each fitting has a loss coefficient K from a table. Its loss is K times the velocity head, V² over 2g. Add the K’s, then multiply once.',
        board: {
          title: 'Minor losses',
          lines: [
            'h = ΣK × V² ÷ (2g),   g = 32.2 ft/s²',
            'Square-edged entrance K ≈ 0.5',
            'Standard 90° elbow K ≈ 0.3–0.9 (check the table)',
            'Open gate valve K ≈ 0.2;  exit into a tank K = 1.0',
          ],
        },
      },
      {
        check: {
          ask: 'Why does an exit into a tank have K = 1.0?',
          replies: ['The tank pushes back', 'All the water’s velocity head is lost as it slows to a stop in the tank', 'Exits are always rough', 'It is a safety factor'],
          right: 1,
          why: 'The jet leaving the pipe mixes into still water, and its whole kinetic energy, one velocity head, turns to turbulence and heat. So K is exactly 1.',
        },
      },
      { say: 'Your turn: a short suction line at a pump station, full of fittings. In a short line like this, minor losses can beat the friction.' },
      {
        solve: {
          title: 'Adding minor losses',
          prompt: 'Water moves at `4.0 ft/s` through an entrance (`K = 0.5`), four elbows (`K = 0.3` each), an open gate valve (`K = 0.2`) and an exit into a tank (`K = 1.0`). What is the total minor loss, in feet?',
          answer: 0.72,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'ΣK = 0.5 + 4 × 0.3 + 0.2 + 1.0 = 2.9.',
            'V² ÷ 2g = 16 ÷ 64.4 = 0.248 ft. Multiply by 2.9.',
          ],
          solution: 'ΣK = 0.5 + 1.2 + 0.2 + 1.0 = 2.9. Velocity head = 4.0² ÷ (2 × 32.2) = 0.248 ft. Loss = 2.9 × 0.248 = 0.72 ft.',
          after: 'About three-quarters of a foot. Small, but a pump has to supply it every second it runs.',
        },
      },
      {
        say: 'Now put a pump on it. The system curve says what head the pipes need at each flow: the static lift plus losses, which grow as flow squared.',
        board: {
          title: 'Pump curve meets system curve',
          lines: [
            'System: H = static lift + k Q²  (rises with flow)',
            'Pump: H falls as flow rises (the maker’s curve)',
            'They cross at the operating point',
            'Choose a pump whose best efficiency point is near there',
          ],
        },
      },
      {
        check: {
          ask: 'A system needs 40 ft at 200 gpm and 70 ft at 400 gpm. A pump gives 75 ft at 200 gpm and 60 ft at 400 gpm. Roughly where does it run?',
          replies: ['Below 200 gpm', 'Between 200 and 400 gpm', 'Above 400 gpm', 'It cannot run'],
          right: 1,
          why: 'At 200 gpm the pump gives more head than needed; at 400 it gives less. So the curves cross between them, near 360 gpm. That crossing is where it will settle.',
        },
      },
      { say: 'A clogged pipe or a closed valve raises the system curve, and the pump slides back to less flow. That is how a valve controls a pump.' },
      { say: 'One trap in practice: cavitation. If the pressure at the pump’s inlet falls too low, water boils into bubbles that collapse and pit the impeller.' },
      { say: 'Pump makers list the NPSH required. Your suction side must supply more, with a margin. Keep suction lines short, wide and low.' },
      { pause: 'Any questions so far? Most pump trouble in the field is on the suction side, so look there first.' },
      {
        note: {
          prompt: 'Write the three unit traps in pipe work, and how you will catch each one.',
          example: 'gpm to cfs: divide by 448.8. Inches to feet before the area. psi to feet: times 2.31. I will write the unit next to every number.',
        },
      },
      { say: 'Write the unit beside every number in your work. It is slow for a week, and then it saves you for a career.' },
      { say: 'Next lesson, the last of Practice: getting water out of a pond at the right rate.' },
    ],
    recap: [
      'Convert first: gpm ÷ 448.8 = cfs, and pipe diameters from inches to feet before finding the area.',
      'Minor losses are ΣK × V² ÷ 2g. An exit into a tank always has K = 1.',
      'A pump runs where its falling curve crosses the rising system curve. Choose one whose best efficiency is near that point.',
      'Low pressure at a pump inlet causes cavitation; keep suction lines short, wide and low.',
    ],
    words: [
      { term: 'velocity head', means: 'V² ÷ 2g: the kinetic energy of flowing water, in feet.' },
      { term: 'minor loss', means: 'Energy lost at a fitting, valve, entrance or exit.' },
      { term: 'loss coefficient (K)', means: 'A fitting’s minor loss as a multiple of the velocity head.' },
      { term: 'system curve', means: 'The head a piping system needs at each flow.' },
      { term: 'operating point', means: 'Where a pump’s curve crosses the system curve.' },
      { term: 'cavitation', means: 'Bubbles that form and collapse at a pump inlet when pressure is too low.' },
      { term: 'NPSH', means: 'Net positive suction head: the pressure margin a pump needs at its inlet.' },
    ],
    homework: {
      deed: 'Time a faucet’s flow and find the velocity in its pipe',
      how: 'Fill a one-gallon jug from a kitchen faucet running full and time it. Work out gpm, then cfs (÷ 448.8). Assume a 1/2-inch pipe (about 0.04 ft across) and find V = Q ÷ A. Write each step with its unit. Is the speed high or low for a pipe?',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce304-8',
    title: 'Ponds in practice: orifices, storage and checking',
    minutes: 14,
    goals: [
      'Compute the flow out of an orifice at a given head',
      'Compute pond storage between two depths with the average end area',
      'Check a pond design by testing its answers against common sense',
    ],
    steps: [
      {
        say: 'Last lesson of Practice. In Lesson Four you sized a pond with a triangle. Today you size its outlet, and measure the pond itself.',
        board: {
          title: 'The pond, in practice',
          lines: [
            'Outlet: an orifice, Q = Cd × A × √(2 g h)',
            'Storage: volume between depths (stage–storage)',
            'Routing: inflow − outflow = change in storage',
            'Check every answer against sense',
          ],
        },
      },
      { say: 'Most pond outlets are a hole in a plate or a pipe through a concrete box. Water leaves faster the higher it stands above the hole.' },
      {
        say: 'That is the orifice equation. Head h is measured from the water surface to the center of the hole, in feet. Cd for a sharp hole is about 0.6.',
        board: {
          title: 'Orifice flow',
          lines: [
            'Q = Cd × A × √(2 g h)',
            'Cd ≈ 0.6 (sharp-edged),  g = 32.2 ft/s²',
            'h: water surface to the orifice’s center, ft',
            'Q goes with √h: four times the head, twice the flow',
          ],
        },
      },
      {
        solve: {
          title: 'Flow from a pond outlet',
          prompt: 'A pond outlet is a `6-inch` round orifice, `Cd = 0.6`. The water stands `4 ft` above its center. Use `Q = Cd A √(2 g h)`. What is Q, in cfs?',
          answer: 1.89,
          tolerance: 0.04,
          unit: 'cfs',
          hints: [
            'A = π × 0.5² ÷ 4 = 0.196 ft². √(2 × 32.2 × 4) = √257.6 = 16.05 ft/s.',
            'Q = 0.6 × 0.196 × 16.05.',
          ],
          solution: 'A = 0.1963 ft². √(2gh) = √(2 × 32.2 × 4) = 16.05 ft/s. Q = 0.6 × 0.1963 × 16.05 = 1.89 cfs.',
          after: 'About 1.9 cfs at full depth, less as the pond drains. That falling outflow is why real ponds are routed step by step.',
        },
      },
      {
        check: {
          ask: 'The allowed release is 4 cfs, and a 6-inch orifice gives 1.9 cfs at full depth. What change helps most?',
          replies: ['A deeper pond', 'A larger orifice, since flow goes with its area', 'A smaller Cd', 'Paint the outlet'],
          right: 1,
          why: 'Q goes with the area, and area with the diameter squared. An orifice about 8.5 inches across would double the flow. Raising the head helps only as its square root.',
        },
      },
      { say: 'Now the pond itself. A survey gives the water-surface area at each depth, from the contours on the grading plan.' },
      { say: 'Between two depths, average the two areas and multiply by the depth between them. That is one slice of the pond.' },
      {
        say: 'This is the average end area method, the same one road crews use for earthwork. It builds a stage–storage table, depth by depth.',
        board: {
          title: 'Average end area',
          lines: [
            'V = (A1 + A2) ÷ 2 × (depth between)',
            'At 0 ft: 4,000 ft²   At 2 ft: 5,600 ft²',
            'V = (4,000 + 5,600) ÷ 2 × 2 = 9,600 ft³',
            'Add layer by layer for the full table',
          ],
        },
      },
      {
        solve: {
          title: 'Storage in the next foot',
          prompt: 'The same pond’s area is `5,600 ft²` at 2 ft deep and `6,500 ft²` at 3 ft. How much storage does that one foot add, in cubic feet?',
          answer: 6050,
          tolerance: 20,
          unit: 'ft³',
          hints: [
            'Average area = (5,600 + 6,500) ÷ 2.',
            '6,050 ft² × 1 ft.',
          ],
          solution: 'V = (5,600 + 6,500) ÷ 2 × 1 = 6,050 ft³. The pond to 3 ft then holds 9,600 + 6,050 = 15,650 ft³.',
          after: 'Now you have two rows of a stage–storage table. Software does the rest, but it does exactly this.',
        },
      },
      { say: 'A common slip: using the top area for the whole depth. Pond sides slope, so that overstates storage, and the pond floods its neighbors.' },
      { say: 'Routing ties it together. In each short time step, inflow minus outflow equals the change in storage. Repeat to the end of the storm.' },
      { say: 'Software such as the free HEC-HMS or EPA SWMM does that loop for you. Your job is to feed it honest inputs and know when its answer is wrong.' },
      {
        say: 'So, the habits of checking a pond design. Do them on your own work before anyone else sees it.',
        board: {
          title: 'Checking a pond',
          lines: [
            'Peak outflow ≤ the allowed (pre-development) peak',
            'Peak outflow comes later than peak inflow',
            'Stored volume ≈ the triangle estimate, within reason',
            'An emergency spillway for storms bigger than design',
            'The pond drains fully, often within a day or two',
          ],
        },
      },
      {
        check: {
          ask: 'Your model says a pond’s peak outflow is higher than its peak inflow. What does that tell you?',
          replies: ['The pond works well', 'There is an error in the inputs or the model', 'It rained harder', 'Nothing; it can happen'],
          right: 1,
          why: 'A pond can only delay and lower a peak; it cannot make water. Outflow above inflow means a wrong table, a wrong outlet or units slipped. Find it before you send it.',
        },
      },
      { say: 'Come over to the demonstration table. Nadia has a clear tank with a round hole near the bottom and a ruler on its side.' },
      {
        lab: {
          title: 'An orifice tank',
          at: 0,
          intro: 'We will hold the water at two depths with a hose and catch what the hole lets out, timed with a stopwatch.',
          steps: [
            { do: 'Hold the water 1 ft above the hole', see: 'The jet arcs out gently. A 2-liter jug fills in 20 seconds.' },
            {
              do: 'Predict the flow at 4 ft of head',
              ask: 'The head goes from 1 ft to 4 ft. How long will the jug take now?',
              replies: ['5 seconds', '10 seconds', '20 seconds'],
              right: 1,
              why: 'Flow goes with the square root of head. √4 = 2, so twice the flow, and the jug fills in half the time: 10 seconds.',
            },
            { do: 'Raise the water to 4 ft and time it', see: 'The jet shoots out much farther. The jug fills in 10.2 seconds, close to the prediction.' },
            { do: 'Shut off the hose and watch the tank drain', see: 'The jet weakens as the level drops. The last foot takes far longer to drain than the first, because the head that drives it is smaller.' },
          ],
          record: 'In your own words: why does a pond drain fast at first and slowly at the end?',
          after: 'That slow tail is why manuals require ponds to drain within a set time, so the next storm finds them empty.',
        },
      },
      { pause: 'Any questions? That ends Practice. Next unit, On the Job: real clients, real manuals and real reviewers.' },
      {
        explain: {
          ask: 'Explain how you would check a pond design before sending it to a reviewer.',
          look: ['peak', 'later', 'spillway', 'drain'],
          model: 'I check that peak outflow is no higher than the allowed pre-development peak and comes later than peak inflow, that the storage is close to my rough estimate, that there is an emergency spillway, and that the pond drains in the time allowed.',
        },
      },
      { say: 'Most outlets have more than one opening: a small orifice for small storms and a higher weir for big ones. Each is checked the same way.' },
      { say: 'You can now take a site from rain to runoff, to a ditch or a pipe, through a pump or a pond, and check it. That is the core of the job.' },
    ],
    recap: [
      'An orifice passes Q = Cd A √(2gh), with Cd about 0.6. Flow goes with area, and only with the square root of head.',
      'Stage–storage comes from contour areas by the average end area method.',
      'Routing: in each time step, inflow minus outflow equals the change in storage. Software repeats it.',
      'Check a pond: lower, later peak; storage near the estimate; an emergency spillway; it drains in time.',
    ],
    words: [
      { term: 'orifice', means: 'A hole through which water flows out under head.' },
      { term: 'discharge coefficient (Cd)', means: 'The share of ideal flow an orifice really passes, about 0.6.' },
      { term: 'stage–storage table', means: 'A pond’s stored volume at each water depth.' },
      { term: 'average end area', means: 'Volume between two levels as the mean of their areas times the depth.' },
      { term: 'routing', means: 'Stepping a flood through a pond: inflow minus outflow equals change in storage.' },
      { term: 'emergency spillway', means: 'An overflow that passes storms bigger than the design storm safely.' },
    ],
    homework: {
      deed: 'Time a bucket with a hole and test the square-root law',
      how: 'Outdoors or in a tub, poke a small hole near the bottom of a plastic bottle or bucket with a nail. Mark a height above the hole, and a second mark four times as high. Hold the water at each mark by pouring in from a jug, and time how long the jet takes to fill a cup. Is the second time about half the first? Write your times and what you found.',
    },
  },
  // ═════════════════════ Unit 3 · On the Job ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce304-9',
    title: 'On the job: a drainage plan for a new store',
    minutes: 14,
    goals: [
      'Follow how a drainage design moves from a client’s request to a city permit',
      'Fill in a storm sewer table where two drainage areas join',
      'Name the documents and tools of a drainage design job',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. From here on, each lesson is a case like the ones a junior engineer gets in a real civil firm. Here is the first.',
        board: {
          title: 'The case',
          lines: [
            'Client: a developer building a store on 3.5 acres',
            'Site: a grass field, draining to a city creek',
            'Ask: "What drainage do we need, and how big a pond?"',
            'You: a design engineer in training, under a PE',
          ],
        },
      },
      { say: 'Before any math, read the rules. Every city or county has a stormwater manual: its design storms, its C values, its pipe minimums and its pond rules.' },
      { say: 'Then a pre-application meeting with the city’s reviewer. Ask what they will want. Ten minutes there saves weeks of review comments later.' },
      {
        say: 'A drainage job produces a standard set of documents. Learn their names; you will make and read them all.',
        board: {
          title: 'The documents',
          lines: [
            'Drainage area map: each area, its C, its tc',
            'Storm sewer table (spreadsheet): pipe by pipe',
            'Pond report: stage–storage, outlet, routing',
            'Plan and profile sheets for the pipes',
            'The drainage report that ties it together',
          ],
        },
      },
      { say: 'The tools: a spreadsheet for the tables, a CAD program such as Civil 3D for the plans, and modeling software. HEC-HMS and EPA SWMM are free.' },
      {
        say: 'Now the storm sewer table. Pipes are designed from the top of the system down. Where two areas join, you add their C × A, not their flows.',
        board: {
          title: 'Where two areas join',
          lines: [
            'Area A: 1.5 ac, C 0.90, tc 10 min → CA = 1.35',
            'Area B: 2.0 ac, C 0.50, tc 8 min → CA = 1.00',
            'Pipe from A to the manhole: 1 minute of travel',
            'tc at the manhole = longest path = 10 + 1 = 11 min',
            'Q = i(11 min) × ΣCA',
          ],
        },
      },
      { say: 'Why the longest path? The rational method needs the whole area flowing at once. That only happens once the water from the farthest corner arrives.' },
      {
        check: {
          ask: 'At a manhole, Area B’s own tc is 8 minutes, and A’s water arrives after 11. Which duration do you read the rain for?',
          replies: ['8 minutes', '11 minutes', '19 minutes', 'The average, 9.5 minutes'],
          right: 1,
          why: 'Use the longest time to the point, 11 minutes, so that all of both areas is contributing. Adding the two times together, 19, double-counts the travel.',
        },
      },
      {
        solve: {
          title: 'Flow at the manhole',
          prompt: 'From the board: `ΣCA = 1.35 + 1.00`. The city’s IDF curve gives `i = 4.2 in/hr` for an 11-minute storm. What is the design flow in the pipe leaving the manhole, in cfs?',
          answer: 9.87,
          tolerance: 0.1,
          unit: 'cfs',
          hints: [
            'ΣCA = 2.35 acres.',
            'Q = 4.2 × 2.35.',
          ],
          solution: 'ΣCA = 1.35 + 1.00 = 2.35 ac. Q = i × ΣCA = 4.2 × 2.35 = 9.87 cfs. Note that this is less than the two areas’ separate peaks added together, since they do not peak at the same moment.',
          after: 'About 9.9 cfs. That one row is how every storm sewer table is built, row by row down the system.',
        },
      },
      {
        say: 'Then the pipe for that row. Each row of the table carries the same columns, so a checker can follow every number.',
        board: {
          title: 'One row of the sewer table',
          lines: [
            'Pipe · areas · ΣCA · tc · i · Q',
            'Size · slope · full capacity · velocity',
            'Travel time in the pipe, added to the next tc',
            'Pipe: 18 in at 1.5%, n 0.013: full 12.9 cfs ≥ 9.9',
          ],
        },
      },
      { say: 'Check the velocity too: fast enough to keep silt moving, often 2.5 to 3 ft/s flowing full, and the travel time feeds the next row down.' },
      { say: 'Now an ethics test that really comes up. The pond is costing the client a row of parking. He calls you with an idea.' },
      {
        check: {
          ask: 'The client asks you to use C = 0.6 for his parking lot so the pond shrinks. The manual says 0.90. What do you do?',
          replies: ['Use 0.6; he is paying', 'Use 0.90 and show him other ways to save space, like an underground tank', 'Leave C out of the report', 'Let the city reviewer catch it'],
          right: 1,
          why: 'Pavement runs off near 0.9; a false C floods the neighbors downstream. Keep the honest number and offer real options: a deeper pond, underground storage, or permeable paving.',
        },
      },
      { say: 'Codes of ethics put public safety above the client. A report signed with a false number endangers people and can cost an engineer the license.' },
      { pause: 'Any questions so far? Real jobs are mostly this: the manual, the tables, and honest answers to clients who want things cheaper.' },
      {
        note: {
          prompt: 'List the five documents of a drainage job, and one sentence on what each is for.',
          example: 'Drainage area map: shows each area’s C and tc. Sewer table: sizes each pipe. Pond report: proves the release rate. Plans: tell the builder. Report: ties it together for the city.',
        },
      },
      { say: 'Next lesson: a client who wants to build near a creek, and the flood map that says where she may.' },
    ],
    recap: [
      'A drainage job starts with the local manual and a meeting with the reviewer, before any math.',
      'Its documents: a drainage area map, a storm sewer table, a pond report, plan sheets and the drainage report.',
      'Where areas join, add C × A and use the longest time to that point as the storm duration.',
      'Never bend a design number for a client. Offer honest alternatives instead.',
    ],
    words: [
      { term: 'stormwater manual', means: 'A city or county’s rules and values for drainage design.' },
      { term: 'pre-application meeting', means: 'An early meeting with the reviewer to learn what will be required.' },
      { term: 'storm sewer table', means: 'A spreadsheet that sizes each pipe in a system, top to bottom.' },
      { term: 'drainage area map', means: 'A plan showing each area that drains to a point, with its C and tc.' },
      { term: 'HEC-HMS', means: 'Free U.S. Army Corps of Engineers software that models runoff from storms.' },
      { term: 'EPA SWMM', means: 'Free EPA software that models storm sewers, ponds and runoff.' },
    ],
    homework: {
      deed: 'Find and skim your city or county’s stormwater manual',
      how: 'Search your city or county website for its stormwater or drainage manual (or criteria manual). Find three things: the design storm for storm pipes, the C value for pavement, and the rule for detention. Write each with its page number on one sheet.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce304-10',
    title: 'On the job: a house on the floodplain',
    minutes: 14,
    goals: [
      'Read a FEMA flood map for its zone and base flood elevation',
      'Set a lowest floor elevation with the base flood elevation and freeboard',
      'Check a built floor against a benchmark with a level',
    ],
    steps: [
      {
        say: 'Today’s case: a family wants to build a house on a lot by a creek. They ask: can we build here, and how high must the floor be?',
        board: {
          title: 'The case',
          lines: [
            'Client: a family buying a lot beside a creek',
            'Ask: "Can we build? How high must the floor be?"',
            'Tools: the FEMA flood map, a level, the local code',
            'Answer to give: a floor elevation, in writing',
          ],
        },
      },
      { say: 'In the U.S., FEMA publishes Flood Insurance Rate Maps, called FIRMs, free on its Flood Map Service Center. Every lender checks them.' },
      {
        say: 'The map shows zones. The one that matters most is the 1-percent-annual-chance floodplain: the 100-year flood from Lesson One.',
        board: {
          title: 'Reading a FIRM',
          lines: [
            'Zone AE: 1% annual chance flood, with a BFE shown',
            'Zone A: 1% flood, but no BFE worked out yet',
            'Zone X: outside the 1% floodplain (lower risk)',
            'Floodway: the channel and land that must stay open',
            'BFE: base flood elevation, the 1% flood’s height',
          ],
        },
      },
      { say: 'The floodway carries the deep, fast water. Building in it is mostly banned unless an engineer shows it causes no rise in the flood.' },
      { say: 'Outside the floodway but in the floodplain, you may build, but build high.' },
      { say: 'Under the National Flood Insurance Program, a new home’s lowest floor, basement included, must be at or above the BFE.' },
      {
        say: 'Many communities add freeboard on top, often one to three feet. Freeboard lowers flood insurance premiums too. Check your local code.',
        board: {
          title: 'Setting the floor',
          lines: [
            'Lowest floor ≥ BFE + local freeboard',
            'BFE 512.0 ft, freeboard 1 ft → floor ≥ 513.0 ft',
            'Elevations are tied to a datum (usually NAVD 88)',
            'Proved by an Elevation Certificate (a FEMA form)',
          ],
        },
      },
      {
        solve: {
          title: 'The required floor',
          prompt: 'The FIRM shows the lot in Zone AE with a BFE of `784.6 ft`. The county requires `2 ft` of freeboard. What is the lowest allowed elevation of the lowest floor, in feet?',
          answer: 786.6,
          tolerance: 0.05,
          unit: 'ft',
          hints: [
            'Lowest floor ≥ BFE + freeboard.',
            '784.6 + 2.',
          ],
          solution: 'Lowest floor ≥ 784.6 + 2.0 = 786.6 ft. A basement floor counts as the lowest floor, so a basement here would also need to be at or above 786.6 ft.',
          after: '786.6 ft. A number like this goes into the family’s plans, and a surveyor later proves the built floor meets it.',
        },
      },
      {
        check: {
          ask: 'The house is in Zone X on the map. Does that mean it cannot flood?',
          replies: ['Yes; Zone X is flood-proof', 'No; bigger floods and poor street drainage can still reach it', 'Yes, unless it is in Zone A', 'Only in spring'],
          right: 1,
          why: 'Zone X means lower risk, not no risk. Bigger storms and poor street drainage flood Zone X homes too, which is why flood insurance is offered there.',
        },
      },
      { say: 'Once the house is framed, a licensed surveyor shoots the floor with a level and fills in the Elevation Certificate. Let us do the same.' },
      {
        lab: {
          title: 'Checking a floor against the BFE',
          at: 2,
          intro: 'Come to the survey line. Ezra has a benchmark of known elevation and a slab standing in for the new floor.',
          steps: [
            { do: 'Backsight the benchmark', see: 'The benchmark’s elevation is 512.40 ft. The rod on it reads 4.25 ft.' },
            {
              do: 'Find the height of the instrument',
              ask: 'What is the height of instrument, HI?',
              replies: ['508.15 ft', '516.65 ft', '512.40 ft'],
              right: 1,
              why: 'HI = benchmark elevation + backsight = 512.40 + 4.25 = 516.65 ft. That is the elevation of the level’s line of sight.',
            },
            { do: 'Foresight the slab', see: 'The rod on the finished slab reads 3.10 ft.' },
            {
              do: 'Find the slab’s elevation and compare',
              ask: 'The BFE is 512.0 with 1 ft of freeboard. Does the slab comply?',
              replies: ['Yes: 513.55 ft is above 513.0 ft', 'No: 513.55 ft is below the BFE', 'Yes: it is at 519.75 ft'],
              right: 0,
              why: 'Slab = HI − foresight = 516.65 − 3.10 = 513.55 ft. The required floor is 512.0 + 1.0 = 513.0 ft, so it complies with about half a foot to spare.',
            },
          ],
          record: 'In your own words: how a level turns a known benchmark into the elevation of a new floor.',
          after: 'That is exactly the field work behind an Elevation Certificate. Surveying and flood design meet in one number.',
        },
      },
      { say: 'Safety, for anyone who works near creeks: never walk or drive into moving flood water.' },
      {
        say: 'The National Weather Service says it plainly: turn around, don’t drown.',
        board: {
          title: 'Moving water',
          lines: [
            'About 6 inches of fast water can knock an adult down',
            'About 12 inches can carry away most cars',
            'Turn around, don’t drown',
            'Do field work near creeks in dry weather only',
          ],
        },
      },
      {
        check: {
          ask: 'The lot’s back corner is in the floodway. The family wants a shed there. What do you tell them?',
          replies: ['Fine; sheds do not count', 'Keep it out of the floodway, or an engineer must show it causes no rise', 'Build it but anchor it', 'Put it on a pallet'],
          right: 1,
          why: 'The floodway must stay open to pass the flood. Anything built there can raise the water on neighbors, so most codes ban it unless a no-rise study proves otherwise.',
        },
      },
      { pause: 'Any questions so far? Flood work is where small numbers, a foot here or there, decide whether a family loses their house.' },
      {
        explain: {
          ask: 'Explain to the family, in plain words, how high their floor must be and why.',
          look: ['flood map', 'BFE', 'freeboard', 'insurance'],
          model: 'The FEMA flood map shows your lot is in the 100-year floodplain, where the flood would reach 784.6 feet. The county wants your lowest floor two feet higher, at 786.6, which keeps water out and lowers your flood insurance.',
        },
      },
      { say: 'Your written answer to the family names the map panel, its date, the BFE, the freeboard and the floor. Sources, always.' },
      { say: 'Next lesson: water that people drink, and the pipes, tanks and pressures that bring it to every tap.' },
    ],
    recap: [
      'FEMA Flood Insurance Rate Maps show zones: AE has a base flood elevation, X is outside the 1% floodplain.',
      'The floodway must stay open; building in the floodplain fringe is allowed with the floor high enough.',
      'Lowest floor ≥ BFE + local freeboard, proved by a surveyor on an Elevation Certificate.',
      'Never enter moving flood water: six inches can knock you down, a foot can float a car.',
    ],
    words: [
      { term: 'FIRM', means: 'Flood Insurance Rate Map: FEMA’s official flood zone map.' },
      { term: 'base flood elevation (BFE)', means: 'The height the 1-percent-annual-chance flood is expected to reach.' },
      { term: 'floodway', means: 'The channel and nearby land that must be kept clear to pass the flood.' },
      { term: 'Zone AE', means: 'A 1% annual chance flood zone with a BFE shown.' },
      { term: 'Elevation Certificate', means: 'A FEMA form, done by a licensed professional, recording a building’s floor elevations.' },
      { term: 'height of instrument', means: 'Elevation of a level’s line of sight: benchmark plus backsight.' },
    ],
    homework: {
      deed: 'Look up the flood zone of your home or school on FEMA’s map',
      how: 'Open FEMA’s free Flood Map Service Center and type your address. Note the flood zone, and the base flood elevation if one is shown. Find the nearest creek or river on the map. Write two sentences on what the map says about the risk.',
      link: 'https://msc.fema.gov/portal/home',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce304-11',
    title: 'On the job: pressure and fire flow in a town’s mains',
    minutes: 14,
    goals: [
      'Find the pressure at a tap from the height of the water tank',
      'Use a hydrant flow test to find the fire flow available at 20 psi',
      'Explain the duty of care that drinking water carries',
    ],
    steps: [
      {
        say: 'Today’s case: a small town’s water utility. A developer wants to add 40 homes on a hill, and the utility asks you whether the mains can serve them.',
        board: {
          title: 'The case',
          lines: [
            'Client: a town water utility',
            'Ask: "Can our system serve 40 new homes on the hill?"',
            'Two tests: everyday pressure, and fire flow',
            'Tools: the system map, hydrant tests, a model',
          ],
        },
      },
      { say: 'Most town systems are gravity from a tank or tower. Pumps fill the tank, often at night, and the water surface in it sets the pressure everywhere.' },
      {
        say: 'From Lesson Three: pressure in psi is head in feet divided by 2.31. The head at a house is the tank’s water surface minus the house’s ground.',
        board: {
          title: 'Pressure from the tank',
          lines: [
            'Static head = tank water surface − tap elevation',
            'Pressure (psi) = head (ft) ÷ 2.31',
            'Tank 950 ft, house 800 ft: 150 ft → 64.9 psi',
            'Friction loss lowers it while water flows',
          ],
        },
      },
      {
        solve: {
          title: 'Pressure at the hilltop homes',
          prompt: 'The tank’s water surface is at `950 ft`. The new homes on the hill sit at `880 ft`. What is the static pressure at their taps, in psi?',
          answer: 30.3,
          tolerance: 0.3,
          unit: 'psi',
          hints: [
            'Head = 950 − 880 = 70 ft.',
            'psi = 70 ÷ 2.31.',
          ],
          solution: 'Head = 950 − 880 = 70 ft. Pressure = 70 ÷ 2.31 = 30.3 psi, before any friction loss.',
          after: 'Only about 30 psi at rest, and less while water runs. That is a weak shower and too little for a fire.',
        },
      },
      {
        say: 'Common design targets, from state rules and the widely used Ten States Standards. Check your own state’s.',
        board: {
          title: 'Pressure targets',
          lines: [
            'Normal service: about 40–80 psi',
            'Never below 20 psi anywhere, even during a fire',
            'Above 80 psi: plumbing codes want a reducing valve',
            'Low hills may need a booster pump or a higher tank',
          ],
        },
      },
      {
        check: {
          ask: 'The hilltop homes get about 30 psi at rest. What is a reasonable recommendation?',
          replies: ['Nothing; above 20 psi is fine at rest', 'A booster pump station or a pressure zone fed from a higher tank', 'Smaller pipes to raise the pressure', 'Tell owners to shower less'],
          right: 1,
          why: 'Thirty psi at rest falls lower as water flows and during fires. A booster station or a separate, higher pressure zone is the usual fix. Smaller pipes only add friction.',
        },
      },
      { say: 'Now fire flow. A fire hose wants a lot of water at once, often 1,000 gallons a minute or more for homes. Fire codes set the number.' },
      {
        say: 'Crews measure it with a hydrant flow test, done to NFPA 291. Read the static pressure, open a nearby hydrant, read the flow and the residual pressure.',
        board: {
          title: 'Hydrant flow test',
          lines: [
            'Static pressure Hs (nothing flowing)',
            'Flow Qf, residual pressure Hf while flowing',
            'Flow available at 20 psi:',
            'Q20 = Qf × [(Hs − 20) ÷ (Hs − Hf)]^0.54',
          ],
        },
      },
      {
        solve: {
          title: 'Fire flow from a hydrant test',
          prompt: 'A test reads static `Hs = 70 psi`. With `Qf = 1,000 gpm` flowing, the residual is `Hf = 50 psi`. Use `Q20 = Qf [(Hs − 20) ÷ (Hs − Hf)]^0.54`. How many gpm are available at 20 psi?',
          answer: 1640,
          tolerance: 20,
          unit: 'gpm',
          hints: [
            '(70 − 20) ÷ (70 − 50) = 50 ÷ 20 = 2.5.',
            '2.5^0.54 ≈ 1.64. Multiply by 1,000.',
          ],
          solution: 'Ratio = (70 − 20) ÷ (70 − 50) = 2.5. 2.5^0.54 = 1.64. Q20 = 1,000 × 1.64 ≈ 1,640 gpm.',
          after: 'About 1,640 gpm at 20 psi: enough for a typical home fire flow of 1,000 gpm. Hydrant tests are a real summer job for engineering students.',
        },
      },
      { say: 'Drinking water carries a duty beyond hydraulics. In 2014 Flint, Michigan, switched its source without the corrosion control the water needed.' },
      { say: 'Old lead pipes corroded, and lead got into children’s water. Residents’ warnings were dismissed for months.' },
      { say: 'Several officials later faced criminal charges. Engineers study Flint as a failure of care, not of hydraulics.' },
      {
        check: {
          ask: 'A resident calls the utility saying her water looks brown since a source change. What is the right first response?',
          replies: ['Tell her it is safe without testing', 'Take it seriously: test her water and look for a pattern', 'Wait until more people complain', 'Tell her to buy a filter'],
          right: 1,
          why: 'A complaint is data. Test it, check other homes nearby, and report what you find. In Flint, early complaints were brushed aside, and children paid for it.',
        },
      },
      { say: 'Under the Safe Drinking Water Act, utilities test their water and must keep an inventory of lead service lines. Check your own utility’s.' },
      { pause: 'Any questions so far? Pressure and fire flow are numbers. Trust is not, and a water engineer protects both.' },
      {
        note: {
          prompt: 'Write two sentences you would send the utility: can the hill be served, and what is needed?',
          example: 'At rest the hilltop homes would see only about 30 psi, below the 40 psi we want for service. I recommend a small booster station or a new upper pressure zone before the homes connect.',
        },
      },
      { say: 'Real utilities check this with a computer model of every pipe, such as the free EPA EPANET, calibrated against hydrant tests like this one.' },
      { say: 'Next lesson, the last of On the Job: telling the client and the city what you found, and signing your name to it.' },
    ],
    recap: [
      'In a gravity system the tank’s water surface sets the pressure: psi = (tank level − tap elevation) ÷ 2.31.',
      'Aim for about 40–80 psi in service and never below 20 psi, even during a fire.',
      'A hydrant flow test gives the fire flow at 20 psi: Q20 = Qf [(Hs − 20) ÷ (Hs − Hf)]^0.54.',
      'Drinking water is a public trust. Flint shows what happens when warnings and corrosion control are ignored.',
    ],
    words: [
      { term: 'static pressure', means: 'Pressure in a main with no water flowing.' },
      { term: 'residual pressure', means: 'Pressure left in a main while water is flowing.' },
      { term: 'fire flow', means: 'The flow a system can give for firefighting at a set minimum pressure.' },
      { term: 'pressure zone', means: 'An area of a water system served at one hydraulic grade.' },
      { term: 'booster pump station', means: 'A pump that raises the pressure for a higher part of town.' },
      { term: 'EPANET', means: 'Free EPA software that models flow and pressure in water mains.' },
    ],
    homework: {
      deed: 'Read your water utility’s yearly water quality report',
      how: 'Find your water utility’s Consumer Confidence Report (every U.S. community system publishes one each year). Note where your water comes from, one contaminant they test for and its result against the limit, and what they say about lead service lines. Write a short summary.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce304-12',
    title: 'On the job: review comments, memos and the seal',
    minutes: 13,
    goals: [
      'Answer a city reviewer’s comment clearly and completely',
      'Write a short memo that tells a client what was found and what to do',
      'Explain who may seal a design and what the seal means',
    ],
    steps: [
      {
        say: 'Today’s case: the store’s drainage report from Lesson Nine came back from the city with comments. Now you answer them and tell the client.',
        board: {
          title: 'The case',
          lines: [
            'The city reviewer returns 6 comments',
            'Comment 4: "Pipe P-3 is undersized for 18 cfs"',
            'You: fix it, answer each comment, tell the client',
            'Your PE reviews and seals the final report',
          ],
        },
      },
      { say: 'Comments are normal. Nobody’s first submittal is perfect. A reviewer is a second set of eyes on public safety, not an enemy.' },
      { say: 'The rule of a good response letter: repeat each comment, then answer it fully, and say exactly where the change is: which sheet, which page.' },
      {
        say: 'Here is the shape of one answer. It names the fix, the number that proves it, and where to find it.',
        board: {
          title: 'Answering a comment',
          lines: [
            'Comment 4: Pipe P-3 is undersized for 18 cfs.',
            'Response: Agreed. P-3 is now a 24-in pipe at 1%,',
            'full capacity 22.7 cfs. See sheet C-5 and the',
            'revised sewer table, report page 7.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best response to a comment you disagree with?',
          replies: ['Ignore it', 'Change the design anyway to make it go away', 'Explain politely, with the manual’s section and your numbers, and offer a call', 'Ask the client to complain'],
          right: 2,
          why: 'Reviewers can be wrong too. Show your basis: the manual’s section, the calculation, the result. Offer to talk. That is how disagreements are settled professionally.',
        },
      },
      {
        solve: {
          title: 'How full is the new pipe?',
          prompt: 'The revised pipe P-3 carries the design flow of `18 cfs`. Flowing full, it can carry `22.7 cfs`. What percent of its full capacity does the design flow use?',
          answer: 79,
          tolerance: 1,
          unit: '%',
          hints: [
            'Percent used = design flow ÷ capacity × 100.',
            '18 ÷ 22.7 = 0.79.',
          ],
          solution: '18 ÷ 22.7 = 0.793, so the pipe runs at about 79% of its full capacity in the design storm, leaving some margin.',
          after: 'About 79 percent. A number like that belongs in the response: it shows the reviewer the margin at a glance.',
        },
      },
      { say: 'Keep a log of every comment and its status. A reviewer who sees each one closed trusts the whole submittal more.' },
      { say: 'Then the client. A client wants three things: what happened, what it costs in money or time, and what you need from them. Lead with those.' },
      {
        say: 'A short memo or email has a standard shape. Keep it to what the reader must know, and attach the detail.',
        board: {
          title: 'A memo to the client',
          lines: [
            'Subject: what it is about, in a few words',
            'First line: the bottom line',
            'Why, in two or three sentences',
            'What it costs, and what you need from them',
            'Attachments: the details, for those who want them',
          ],
        },
      },
      { say: 'Now the seal. In the U.S., only a licensed Professional Engineer may seal engineering plans such as drainage designs.' },
      { say: 'And a PE may seal only work done under their own direct control. They are vouching for it, so they must have truly checked it.' },
      {
        say: 'The usual path to a license: an accredited degree, the FE exam, about four years of supervised work, then the PE exam. Each state licenses.',
        board: {
          title: 'The road to the seal',
          lines: [
            'Accredited degree (ABET)',
            'FE exam → Engineer in Training (EIT)',
            'About 4 years under a licensed PE',
            'PE exam (Civil: Water Resources and Environmental)',
            'Each state grants the license',
          ],
        },
      },
      {
        check: {
          ask: 'You are not yet licensed. Your PE is away, and the client wants the plans today. What do you do?',
          replies: ['Sign her name for her', 'Send them unsealed as “final”', 'Tell the client they go out when your PE has reviewed and sealed them', 'Use an old seal from another job'],
          right: 2,
          why: 'Only the licensed engineer who controlled the work may seal it, and signing for someone is fraud. A day’s delay is honest; a false seal ends careers and endangers people.',
        },
      },
      { say: 'The first canon of the NSPE Code of Ethics says it: engineers hold paramount the safety, health and welfare of the public. Clients come second.' },
      { pause: 'Any questions so far? A seal is a promise with your name on it. That is why it is earned slowly.' },
      {
        code: {
          title: 'A memo to the developer',
          kind: 'write',
          prompt: 'Write a short email (60 to 130 words) to the developer: the city asked for a larger pipe, you changed P-3 from 18 to 24 inches, give the cost or time effect, and say what you need from him.',
          starter: 'Hi, the city had some comments.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Has a subject line', uses: '^Subject:', flags: 'im' },
            { name: 'Names the pipe sizes', uses: '24', flags: 'i' },
            { name: 'Says what it costs or how long it takes', uses: 'cost|\\$|day|week|schedule', flags: 'i' },
            { name: 'Asks for something', uses: 'need|please|approve|confirm', flags: 'i' },
          ],
          hints: [
            'Start with a Subject: line, then put the bottom line first.',
            'Say why in two sentences: the flow and the pipe’s capacity.',
            'End with what it costs and what you need from him, such as approval by a date.',
          ],
          solution: 'Subject: City comments on the store drainage, pipe P-3\n\nHi Mark,\n\nThe city reviewed our drainage report and asked for one real change. Pipe P-3 must carry 18 cfs, and the 18-inch pipe we showed carries only about 10.5 cfs. I have changed it to a 24-inch pipe, which carries 22.7 cfs. The other five comments were small and are answered in the attached letter.\n\nThe larger pipe adds roughly $4,000 to the site work and about two days to our schedule. Please confirm by Friday that we may resubmit with this change.\n\nThanks,\nJordan',
          review: 'Look for a subject line, the bottom line first, the reason in numbers, the cost or schedule effect, and a clear request with a date.',
          after: 'Bottom line first, numbers to back it, and a clear ask. Clients remember engineers who write like that.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps to a PE license in your own words, and which one you would aim for first.',
          example: 'An accredited degree, the FE exam to become an EIT, four years of work under a PE, and the PE exam. First I would aim to pass the FE near graduation.',
        },
      },
      { say: 'That ends On the Job. Next unit is yours: one real project, from plan to finished report, done at your own home.' },
    ],
    recap: [
      'Answer each review comment in full: repeat it, fix it, give the number that proves it, and say where the change is.',
      'A client memo leads with the bottom line, then why, the cost or time, and what you need from them.',
      'Only a licensed PE may seal plans, for work done under their control. Signing for someone else is fraud.',
      'The path to a license: an ABET degree, the FE exam, about four years of supervised work, then the PE exam.',
    ],
    words: [
      { term: 'review comment', means: 'A reviewer’s written question or required change on a submittal.' },
      { term: 'response letter', means: 'A letter answering each review comment and saying where it was fixed.' },
      { term: 'submittal', means: 'A set of plans and reports sent to an agency for review.' },
      { term: 'PE', means: 'Professional Engineer: a state-licensed engineer who may seal plans.' },
      { term: 'FE exam', means: 'Fundamentals of Engineering, the first licensing exam, often taken near graduation.' },
      { term: 'EIT', means: 'Engineer in Training: someone who has passed the FE exam.' },
    ],
    homework: {
      deed: 'Read NSPE’s Code of Ethics and write one case you would refuse',
      how: 'Read the Fundamental Canons of the NSPE Code of Ethics (free online). Then write a short paragraph: one request a client could make on a drainage job that you would refuse, which canon it breaks, and what honest option you would offer instead.',
      link: 'https://www.nspe.org/career-resources/ethics/code-ethics',
    },
  },
  // ═════════════════════ Unit 4 · Your Project ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce304-13',
    title: 'Project: plan a runoff study of your own roof',
    minutes: 14,
    goals: [
      'Choose a building and a question for a runoff study you can really do',
      'Do the desk study: roof area, design rainfall and local rules',
      'Write a one-page plan with its safety rules',
    ],
    steps: [
      {
        say: 'Now the project that is yours. Over four lessons you will study where the rain off one roof goes, and finish with a two-page report.',
        board: {
          title: 'Your Project',
          lines: [
            'A runoff study of one roof you can reach',
            'Four lessons: plan, do, check and improve, finish',
            'It uses Q = C i A, volumes and a rain gauge',
            'You keep it, and you can show it',
          ],
        },
      },
      { say: 'Pick a building: your home, a family member’s, or a garage or shed, with the owner’s permission. A building you can visit in the rain is best.' },
      { say: 'Choose a real question. Where does the water go now? Does it pond by the walls? Could a rain barrel or rain garden use it?' },
      { say: 'A real question keeps you going when the work gets slow, and it makes the report worth reading.' },
      {
        say: 'First, the rules. They come before anything else, and the report will say you kept them.',
        board: {
          title: 'Safe and Legal Rules',
          lines: [
            'Only buildings you own or have permission to study',
            'Work from the ground: no ladders, no roof',
            'No measuring in thunder or lightning',
            'Never step into ditches, drains or flowing water',
            'Call 811 before digging even a small hole',
          ],
        },
      },
      { say: 'Check gutters from the ground, by eye or with a phone photo held at arm’s length. Anything higher needs a ladder, and ladders are not in this project.' },
      {
        say: 'Now the desk study. Find the roof’s footprint area on a free online map with a measuring tool, or pace the building as you did in Surveying.',
        board: {
          title: 'The Desk Study',
          lines: [
            'Roof footprint area, in ft² (plan view, not slope)',
            'Downspouts: how many, and which roof each drains',
            'Design rain: NOAA Atlas 14 for your town',
            'Local rules: rain barrels, downspout connections',
            'Where the water goes: lawn, driveway, drain, creek',
          ],
        },
      },
      {
        check: {
          ask: 'A roof is steep. Do you measure its sloped surface or its footprint for the rain it catches?',
          replies: ['The sloped surface, since it is bigger', 'The footprint seen from above', 'Half of each', 'The walls too'],
          right: 1,
          why: 'Rain falls nearly straight down, so a roof catches what its footprint catches. A steep roof has more surface, but no more rain lands on it.',
        },
      },
      { say: 'A handy number for any roof: one inch of rain on one square foot is one-twelfth of a cubic foot, which is 0.623 gallons.' },
      {
        solve: {
          title: 'Rain off your roof',
          prompt: 'A house’s roof footprint is `40 ft × 30 ft`. How many gallons fall on it in a storm of `1 inch` of rain? (1 inch on 1 ft² is 0.623 gal.)',
          answer: 748,
          tolerance: 5,
          unit: 'gallons',
          hints: [
            'Footprint = 40 × 30 = 1,200 ft².',
            '1,200 × 0.623 gal.',
          ],
          solution: 'Area = 40 × 30 = 1,200 ft². Volume = 1,200 × 0.623 = 748 gallons for one inch of rain.',
          after: 'About 750 gallons from one inch. A 55-gallon rain barrel fills from well under a tenth of an inch.',
        },
      },
      {
        check: {
          ask: 'That roof sends 750 gallons per inch to four downspouts. One 55-gallon barrel on one downspout catches what share of a 1-inch storm?',
          replies: ['All of it', 'About 30 percent', 'About 7 percent', 'None'],
          right: 2,
          why: 'One downspout gets about 750 ÷ 4 ≈ 190 gallons. The barrel holds 55, so it catches about 55 of 750, roughly 7 percent of the whole roof’s water, then overflows.',
        },
      },
      { say: 'That is the kind of finding this project produces: a real number that tells a family something they did not know about their own house.' },
      { say: 'Write down every source as you go: the map, its date, the PFDS page. Your report will list them, as a drainage report does.' },
      {
        say: 'Your plan names what you will measure and how. Write it now, before the rain comes.',
        board: {
          title: 'What You Will Measure',
          lines: [
            'Each downspout: where it lets out, on a sketch',
            'Rain depth over a timed period: a straight-sided can',
            'Downspout flow: a bucket and a stopwatch',
            'Where water ponds, and how long it stays',
            'Photos, each with the date and time',
          ],
        },
      },
      { pause: 'Any questions so far? The safety rules are the part to be sure of. Ask about any of them.' },
      {
        code: {
          title: 'Your one-page plan',
          kind: 'write',
          prompt: 'Write a plan of 80 to 150 words for your own roof study. Name the building and your question, the roof area and how you found it, what you will measure, and two safety rules.',
          starter: 'I will measure some rain.',
          tests: [
            { name: 'Between 80 and 150 words', words: [80, 150] },
            { name: 'States the roof area', uses: 'ft|square feet|sq', flags: 'i' },
            { name: 'Mentions downspouts', uses: 'downspout', flags: 'i' },
            { name: 'Says how flow will be measured', uses: 'bucket|stopwatch|timer', flags: 'i' },
            { name: 'Includes a safety rule', uses: 'ladder|lightning|thunder|811|permission', flags: 'i' },
          ],
          hints: [
            'Start with the building and the question you want answered.',
            'Give the roof footprint in square feet and how you measured it.',
            'List what you will measure, then two safety rules, such as no ladders and no thunder.',
          ],
          solution: 'My project is a runoff study of my family’s house. My question is why water pools by the back door after storms. From an online map, the roof footprint is about 1,400 square feet, drained by four downspouts. When it rains steadily, I will set a straight-sided can in the open to measure rain depth over 30 minutes, and time how long a 5-gallon bucket takes to fill at each downspout. I will sketch where each downspout lets out and photograph any ponding with the time. I will work only from the ground, use no ladder, and stay inside if there is thunder or lightning.',
          review: 'Look for a real building and question, a roof area with its source, the measurements (rain gauge, bucket and timer, sketch, photos) and at least two safety rules.',
          after: 'That is a plan someone else could follow. Keep it in your project folder with the map screenshot.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the question your project will answer, and why it matters to the people who live there.',
          example: 'Where the water from our roof goes, because it pools by the back door and the basement gets damp after big storms.',
        },
      },
      { say: 'Next lesson you measure, so watch the forecast for a steady, gentle rain with no thunder.' },
    ],
    recap: [
      'A safe project: a building you may study, work from the ground, no thunder or lightning, never in flowing water, 811 before digging.',
      'A roof catches rain by its footprint. One inch on one square foot is 0.623 gallons.',
      'Do a desk study: the footprint area, the downspouts, NOAA Atlas 14 rain and the local rules.',
      'Write the plan before the rain: what you will measure, how and when.',
    ],
    words: [
      { term: 'footprint', means: 'The area a roof covers seen from straight above.' },
      { term: 'downspout', means: 'The pipe that carries water down from a gutter.' },
      { term: 'rain gauge', means: 'A straight-sided container used to measure rain depth.' },
      { term: 'rain barrel', means: 'A tank that stores roof runoff from a downspout for later use.' },
      { term: 'project plan', means: 'A written statement of the question, method, schedule and safety rules.' },
    ],
    homework: {
      deed: 'Plan your roof runoff study: area, downspouts, rain and rules',
      how: '1. Choose your building and get permission if it is not yours. 2. Measure the roof footprint on a free online map or by pacing, in square feet. 3. Walk around it and sketch every downspout and where it lets out, with a north arrow. 4. Look up your town’s 1-hour, 2-year rain in NOAA’s PFDS. 5. Check your city’s rules on rain barrels. 6. Write your one-page plan and keep it with the sketch.',
      link: 'https://hdsc.nws.noaa.gov/pfds/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce304-14',
    title: 'Project: measure the rain and the downspouts',
    minutes: 13,
    goals: [
      'Measure rain depth and intensity with a homemade gauge',
      'Measure a downspout’s flow with a bucket and a stopwatch',
      'Keep an honest field log with times, units and photos',
    ],
    steps: [
      {
        say: 'Today you do the fieldwork. Two measurements: how hard it is raining, and how much water comes out of each downspout.',
        board: {
          title: 'Fieldwork',
          lines: [
            'Rain gauge: depth over a timed period → i',
            'Bucket and stopwatch at each downspout → Q',
            'Field log: time, reading, unit, photo',
            'Ground only. Nothing if there is thunder.',
          ],
        },
      },
      { say: 'Measure the rain first, since the downspout numbers mean nothing without the rain that made them.' },
      { say: 'For a gauge, any straight-sided can or jar works. Set it in the open, away from roofs and trees, and measure the water depth with a ruler.' },
      {
        say: 'Intensity is depth over time. Empty the can, start a timer, and read it after 30 minutes. A real rain gauge does better, but this is honest.',
        board: {
          title: 'A homemade rain gauge',
          lines: [
            'Straight sides: the depth inside is the rain depth',
            'In the open: twice a wall’s or tree’s height away',
            'Read after a timed period, e.g. 30 min',
            'i (in/hr) = depth (in) ÷ time (hr)',
            '0.4 in in 30 min → i = 0.8 in/hr',
          ],
        },
      },
      {
        check: {
          ask: 'Your can held 0.25 inches after 15 minutes. What was the intensity?',
          replies: ['0.25 in/hr', '1.0 in/hr', '3.75 in/hr', '0.06 in/hr'],
          right: 1,
          why: 'Fifteen minutes is a quarter hour: 0.25 ÷ 0.25 = 1.0 in/hr. The same divide-by-hours step you learned with the rain tables in Lesson Five.',
        },
      },
      { say: 'Now the downspouts. Hold a bucket of known size under the outlet, time how long it takes to fill to a mark, and repeat it twice more.' },
      {
        say: 'Pick a bucket you can hold steady. A 5-gallon pail is common; mark the line yourself with a measured gallon jug.',
        board: {
          title: 'Timing a downspout',
          lines: [
            'Bucket of known volume, marked at a line',
            'Fully under the stream, no splash lost',
            'Start the watch as it goes under; stop at the line',
            'Three timings, then average',
            'gpm = gallons ÷ seconds × 60',
          ],
        },
      },
      { say: 'Three timings, averaged, beat one. If they differ by a lot, the rain changed, or the bucket was not fully under the flow. Write that down too.' },
      { say: 'Come over to the demonstration table. Nadia has a gutter and downspout fed by a tank, so we can practice before the real rain.' },
      {
        lab: {
          title: 'Timing a downspout',
          at: 0,
          intro: 'The tank feeds the gutter at a steady rate. We will catch the downspout in a 5-gallon bucket marked at the 5-gallon line.',
          steps: [
            { do: 'Time three fills of the bucket', see: 'The bucket reaches the line at 48, 51 and 48 seconds. Nadia writes each time in the log with its unit.' },
            {
              do: 'Average the three times',
              ask: 'What is the average fill time?',
              replies: ['48 s', '49 s', '51 s'],
              right: 1,
              why: '(48 + 51 + 48) ÷ 3 = 147 ÷ 3 = 49 seconds. Using one lucky time would bias the result.',
            },
            {
              do: 'Turn time into a flow',
              ask: 'Five gallons in 49 seconds is about how many gallons per minute?',
              replies: ['About 0.10 gpm', 'About 6.1 gpm', 'About 10 gpm'],
              right: 1,
              why: '5 ÷ 49 = 0.102 gal per second; times 60 is 6.1 gpm. Dividing the other way, or forgetting the 60, gives the wrong answers here.',
            },
            { do: 'Let some water miss the bucket on purpose', see: 'The fill takes 70 seconds. A splash missing the bucket makes the flow look smaller. Hold the bucket fully under the stream.' },
          ],
          record: 'In your own words: how you will time your downspouts, and what could make the number wrong.',
          after: 'Three timings, averaged, with the bucket fully under the stream. That is the whole method, and it is how flows are gauged in the field.',
        },
      },
      {
        solve: {
          title: 'The flow you measured',
          prompt: 'A downspout fills a `5-gallon` bucket in an average of `55 s`. What is its flow in gallons per minute?',
          answer: 5.45,
          tolerance: 0.06,
          unit: 'gpm',
          hints: [
            'Gallons per second = 5 ÷ 55.',
            'Multiply by 60 for gallons per minute.',
          ],
          solution: '5 ÷ 55 = 0.0909 gal/s. × 60 = 5.45 gpm.',
          after: 'About 5.5 gpm. Next we predict it, and see how close the theory comes.',
        },
      },
      {
        check: {
          ask: 'Your three bucket times were 30, 31 and 52 seconds. What is the honest thing to do?',
          replies: ['Average all three and say nothing', 'Note the odd one and why, time it again, and report what you did', 'Keep only the fastest', 'Make up a fourth'],
          right: 1,
          why: 'An odd reading has a cause: the rain eased, or the bucket slipped. Note it, repeat, and say in the report which readings you used and why. Never drop data in silence.',
        },
      },
      { say: 'Now predict the same flow with the rational method, from the roof area that drains to that downspout and the rain you measured.' },
      {
        say: 'Roofs run off almost entirely, so C is about 0.95. Keep the units straight: square feet to acres, cfs to gpm.',
        board: {
          title: 'Predicting a downspout’s flow',
          lines: [
            'Roof to this downspout: 300 ft² = 0.00689 acres',
            'Measured rain: i = 2.0 in/hr,  C = 0.95',
            'Q = 0.95 × 2.0 × 0.00689 = 0.0131 cfs',
            '× 448.8 = 5.9 gpm',
          ],
        },
      },
      {
        solve: {
          title: 'The flow you predicted',
          prompt: 'A downspout drains `300 ft²` of roof (`C = 0.95`). Your gauge read an intensity of `2.0 in/hr`. Predict its flow with `Q = C i A` (A in acres), then convert to gpm (`1 cfs = 448.8 gpm`).',
          answer: 5.87,
          tolerance: 0.08,
          unit: 'gpm',
          hints: [
            'A = 300 ÷ 43,560 = 0.006887 acres. Q = 0.95 × 2.0 × 0.006887 = 0.01309 cfs.',
            '0.01309 × 448.8.',
          ],
          solution: 'A = 300 ÷ 43,560 = 0.006887 ac. Q = 0.95 × 2.0 × 0.006887 = 0.01309 cfs. × 448.8 = 5.87 gpm.',
          after: 'Predicted 5.9 gpm, measured 5.5. Within about seven percent. Next lesson we ask why they differ.',
        },
      },
      { say: 'The two will never match exactly. Gutters hold some water, wind blows rain sideways, and a can is a rough gauge. Close is the goal.' },
      { pause: 'Any questions so far? Write every number with its unit and time. A number with no unit is not data.' },
      {
        note: {
          prompt: 'Set up your field log: the columns you will fill in at each downspout.',
          example: 'Time · downspout (A, B, C, D) · bucket size · fill time 1, 2, 3 · average · gpm · photo number · notes on splashing or wind.',
        },
      },
      { say: 'Do the real fieldwork on the next steady rain. A light, steady rain is best: it changes slowly, so your readings agree.' },
      { say: 'If no rain comes this week, a garden hose aimed from the ground at the low edge of the roof shows where the water goes. Never from a ladder.' },
    ],
    recap: [
      'A straight-sided can in the open is a fair rain gauge: intensity is depth divided by hours.',
      'Time a bucket at each downspout three times and average; keep the bucket fully under the stream.',
      'Predict each downspout with Q = C i A from its share of the roof, C ≈ 0.95, then convert cfs to gpm.',
      'Log every reading with its time, unit and photo.',
    ],
    words: [
      { term: 'intensity', means: 'How hard it rains: depth per hour.' },
      { term: 'field log', means: 'A dated record of every measurement taken on site.' },
      { term: 'gauging', means: 'Measuring a flow in the field.' },
      { term: 'average', means: 'The sum of repeated readings divided by their number.' },
    ],
    homework: {
      deed: 'Measure rain and downspout flow at your building and log it',
      how: '1. On a steady rain with no thunder, set a straight-sided can in the open and empty it. 2. Read its depth after 30 minutes. 3. Meanwhile, time a bucket of known size three times at each downspout you can reach from the ground. 4. Photograph each outlet and any ponding. 5. Fill in your field log with times and units, and compute i and each downspout’s gpm.',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce304-15',
    title: 'Project: check your numbers and design a fix',
    minutes: 14,
    goals: [
      'Compare measured and predicted flows and explain the difference',
      'Test how fast your soil takes in water, safely',
      'Size a simple fix: a downspout extension or a rain garden',
    ],
    steps: [
      {
        say: 'You have your measurements. Today you check them against the theory, find what is wrong at the building, and design one fix.',
        board: {
          title: 'Check and Improve',
          lines: [
            '1. Measured vs predicted: how far apart, and why',
            '2. Where the water goes now, and the trouble it makes',
            '3. A test of the soil',
            '4. One fix, sized with numbers',
          ],
        },
      },
      {
        say: 'Start with the difference. Percent difference is measured minus predicted, divided by predicted, times 100.',
        board: {
          title: 'Measured against predicted',
          lines: [
            'Measured 5.45 gpm, predicted 5.87 gpm',
            '(5.45 − 5.87) ÷ 5.87 × 100 = −7.2%',
            'Within about 10–20%: good for this method',
            'Far off: look for an error before blaming theory',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart?',
          prompt: 'Another downspout measured `4.2 gpm`, and the rational method predicted `5.0 gpm`. By what percent is the measured flow below the prediction?',
          answer: 16,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Difference = 5.0 − 4.2 = 0.8 gpm.',
            '0.8 ÷ 5.0 × 100.',
          ],
          solution: '(5.0 − 4.2) ÷ 5.0 × 100 = 0.8 ÷ 5.0 × 100 = 16 percent below the prediction.',
          after: 'Sixteen percent low. Worth a look: is that downspout’s roof area right, or is the gutter leaking?',
        },
      },
      { say: 'Why might they differ? List causes honestly. The rain changed, wind blew it sideways into the can, the gutter spills over, the roof area was guessed.' },
      {
        check: {
          ask: 'Measured flow is half the prediction at one downspout, but close at the other three. What is the most likely cause?',
          replies: ['The rational method is wrong', 'Something at that downspout: a clogged or overflowing gutter, or a wrong roof area', 'The rain gauge', 'The bucket was too big'],
          right: 1,
          why: 'The rain and the method were the same for all four, and three agree. So look at what is different about the odd one: its gutter, its outlet, or the area you gave it.',
        },
      },
      { say: 'That is the real value of checking. The odd downspout is often the finding: a clogged gutter that pours over the edge by the foundation.' },
      { say: 'If no cause turns up, say so in the report. An honest unexplained difference is better than an invented reason.' },
      { say: 'Now where the water goes. A downspout that dumps right at the wall soaks the soil there. That is a common cause of damp basements.' },
      {
        say: 'Fixes run from cheap to dear. Try the cheap one first.',
        board: {
          title: 'Fixes, cheap to dear',
          lines: [
            'Clean the gutters (ladder work: hire it out)',
            'Extend the downspout: many guides say 5–10 ft out',
            'Point it at lawn, not at a driveway or the street',
            'A rain barrel: stores a little; check local rules',
            'A rain garden: soaks a whole storm’s worth in',
          ],
        },
      },
      { say: 'A rain garden is a shallow, planted bowl that holds runoff and lets it soak in. It works only if the soil drains, so test the soil first.' },
      {
        say: 'The test: call 811, then dig a hole by hand about 8 inches deep where the garden would go. Fill it, let it drain, fill it again, and time the drop.',
        board: {
          title: 'A simple soak test',
          lines: [
            'Call 811 first; dig by hand, about 8 in deep',
            'Fill with water, let it drain to wet the soil',
            'Refill, mark the level, check after 1 hour',
            'Inches dropped per hour = the infiltration rate',
            'Many guides want at least about ½ in/hr',
          ],
        },
      },
      {
        check: {
          ask: 'Your soak test dropped only 1/8 inch in an hour. What do you recommend?',
          replies: ['A rain garden right there anyway', 'Not a rain garden there: extend the downspout to lawn, or test a better-draining spot', 'A deeper hole', 'More water'],
          right: 1,
          why: 'An eighth of an inch an hour is far below about half an inch, so a garden there would stand full for days. Choose a fix that suits the soil, or test elsewhere.',
        },
      },
      { say: 'Place a rain garden at least 10 feet from the house, away from a septic system or well, and not where water already stands for days.' },
      {
        solve: {
          title: 'Sizing a rain garden',
          prompt: 'A downspout drains `400 ft²` of roof. You want a rain garden to hold `1 inch` of rain from it, at a ponding depth of `6 inches`. What area of garden is needed, in ft²?',
          answer: 66.7,
          tolerance: 1,
          unit: 'ft²',
          hints: [
            'Volume = 400 ft² × (1 ÷ 12) ft = 33.3 ft³.',
            'Area = volume ÷ depth = 33.3 ÷ 0.5 ft.',
          ],
          solution: 'Volume = 400 × 1/12 = 33.3 ft³. Area = 33.3 ÷ 0.5 = 66.7 ft², for example a bed about 8 ft by 8.5 ft.',
          after: 'About 67 square feet: a garden bed, not a pond. Your report can say exactly that.',
        },
      },
      { pause: 'Any questions so far? A fix sized with a number is a recommendation. A fix without one is a guess.' },
      {
        explain: {
          ask: 'Explain the fix you would recommend for your building, and the number that supports it.',
          look: ['downspout', 'feet', 'gallons', 'soil'],
          model: 'The back downspout empties at the wall, where water pools. I would extend it 8 feet onto the lawn and add a rain garden of about 67 square feet, since the soil drained an inch an hour and it would hold an inch of rain off 400 square feet.',
        },
      },
      { say: 'Keep it simple. One well-sized fix that the family will actually do beats three that sit in a drawer.' },
      { say: 'Next lesson you finish: the two-page report, and how to put this project on a résumé.' },
    ],
    recap: [
      'Compare measured and predicted flows by percent difference; when one point is far off, look for a cause at that point.',
      'A downspout that empties at the wall is a common cause of damp basements; extending it is the cheapest fix.',
      'Test the soil before a rain garden: 811 first, a hand-dug hole, and time the drop in inches per hour.',
      'Size a rain garden by volume: roof area × rain depth, divided by the ponding depth.',
    ],
    words: [
      { term: 'percent difference', means: 'How far a measurement is from a prediction, as a share of the prediction.' },
      { term: 'infiltration rate', means: 'How fast water soaks into the soil, in inches per hour.' },
      { term: 'rain garden', means: 'A shallow planted bed that holds runoff and lets it soak in.' },
      { term: 'ponding depth', means: 'How deep water may stand in a rain garden before it overflows.' },
      { term: 'downspout extension', means: 'A pipe that carries roof water away from the foundation.' },
    ],
    homework: {
      deed: 'Check your measurements and size one fix for your building',
      how: '1. For each downspout, compute the percent difference between measured and predicted flow, and write one likely cause for any that differ by more than 20 percent. 2. Mark on your sketch where water pools. 3. If you might suggest a rain garden, call 811, then do the soak test by hand. 4. Choose one fix and size it with a number. Keep it all in the project folder.',
      link: 'https://www.call811.com/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce304-16',
    title: 'Project: the report, the résumé and what comes next',
    minutes: 14,
    goals: [
      'Assemble a two-page runoff report a family or a reviewer could use',
      'Describe the project on a résumé and in an interview',
      'Name what to learn next on the road to water resources work',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, field data, a check and a fix. Today you put them in a report someone can use, and learn to talk about it.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A two-page report, like a small drainage report',
            'One number for the year’s water',
            'A résumé line and a two-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report has the same parts as the drainage reports you met in Unit Three, only smaller.',
        board: {
          title: 'The two-page report',
          lines: [
            'Summary: the question, what you found, the fix',
            'Site: the building, roof area, downspouts, sketch',
            'Method: rain gauge, bucket timing, Q = C i A',
            'Results: a table, measured against predicted',
            'Recommendation, limits, and sources',
          ],
        },
      },
      { say: 'Put the bottom line first, as in the memo. A reader who stops after the summary should still know what to do.' },
      { say: 'Say what you do not know. Your gauge was a can, your areas were from a map, and your fix is a suggestion, not a sealed design.' },
      {
        check: {
          ask: 'Which belongs in the report’s Limits section?',
          replies: ['That the roof area came from an online map, good to perhaps 10 percent', 'Your favorite rain garden plants', 'The family’s names and address', 'Nothing; limits make it look weak'],
          right: 0,
          why: 'Limits tell the reader how far to trust the numbers. Stating them makes a report stronger, not weaker. Leave private details such as an address out of a copy you share.',
        },
      },
      { say: 'Add one number that makes the year real: how much water the roof sheds in a whole year. Use your town’s average yearly rainfall.' },
      {
        solve: {
          title: 'A year of rain off the roof',
          prompt: 'Your town averages `38 inches` of rain a year. The roof footprint is `1,000 ft²`, and about 90 percent of the rain runs off. Using `0.623 gal` per inch per ft², how many gallons a year leave the roof?',
          answer: 21300,
          tolerance: 300,
          unit: 'gallons',
          hints: [
            'Gallons per inch = 1,000 × 0.623 = 623.',
            '623 × 38 × 0.90.',
          ],
          solution: '1,000 × 0.623 = 623 gal per inch. × 38 inches = 23,674 gal. × 0.90 = about 21,300 gallons a year.',
          after: 'Over twenty thousand gallons a year from one modest roof. That sentence will stay with whoever reads your report.',
        },
      },
      { say: 'Put your results in one table: each downspout, its roof area, predicted gpm, measured gpm and the percent difference.' },
      { say: 'Share the report with the people who live there. A clear page and one cheap fix is a real gift to a household.' },
      {
        say: 'Now the résumé. Name what you did with action verbs and numbers. One line, two at most.',
        board: {
          title: 'On a résumé',
          lines: [
            'Stormwater runoff study, residential roof (2 pages)',
            'Measured rain and downspout flows; compared with',
            'the rational method (within 7–16%); sized a',
            '67 ft² rain garden and a downspout extension',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the question, what you measured, what surprised you, and what you would do differently. Two minutes.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong on your project. What is the best answer?',
          replies: ['Nothing went wrong', 'A real problem, what you did about it, and what you learned', 'Blame the weather', 'Change the subject to your grades'],
          right: 1,
          why: 'Every real project has a snag. Naming one, with how you handled it and what you learned, shows the judgment employers hire engineers for.',
        },
      },
      {
        say: 'What next? These are the real steps people take into water resources work.',
        board: {
          title: 'What to learn next',
          lines: [
            'HEC-RAS (free, U.S. Army Corps): rivers and floodplains',
            'EPA SWMM and EPANET (free): storm sewers and mains',
            'QGIS (free): maps of watersheds and drainage areas',
            'The FE Civil exam, then a PE in water resources',
            'An ASCE student chapter; summer work at a utility',
          ],
        },
      },
      { pause: 'Any questions? Ask about the report, the résumé, or anything from the whole class.' },
      {
        note: {
          prompt: 'Write your two-minute interview story in four lines: the question, what you measured, what surprised you, what you would change.',
          example: 'Why water pooled by our back door. I timed four downspouts in the rain. One was 16% low because its gutter overflowed. Next time I would measure on two different storms.',
        },
      },
      {
        code: {
          title: 'Your report’s summary',
          kind: 'write',
          prompt: 'Write the summary paragraph of your report, 60 to 120 words: the question, what you measured with numbers, how it compared with the prediction, and your recommendation.',
          starter: 'I looked at a roof.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Gives a flow with a unit', uses: 'gpm|cfs|gallons', flags: 'i' },
            { name: 'Compares with a prediction', uses: 'predict', flags: 'i' },
            { name: 'Uses a percent', uses: '%|percent', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|should', flags: 'i' },
          ],
          hints: [
            'One sentence for the question, one for the method.',
            'Give your key numbers with units, and the percent difference from the prediction.',
            'End with the fix and its size.',
          ],
          solution: 'This study asked why water pools by the back door of a house with a 1,400 square foot roof. During a steady rain of 2.0 inches an hour, I timed the four downspouts with a bucket. Three were within 10 percent of the rational method’s prediction, but the back downspout gave 4.2 gpm against a predicted 5.0 gpm, 16 percent low, because its gutter overflows at the corner. I recommend cleaning that gutter, extending the downspout 8 feet onto the lawn, and adding a 67 square foot rain garden there.',
          review: 'Look for the question, the method, numbers with units, the comparison with the prediction as a percent, and a sized recommendation.',
          after: 'A reader can act on that paragraph alone. That is what a good summary does.',
        },
      },
      { say: 'You started this class asking how much rain becomes runoff. You end it having measured it yourself. Keep the report; it is real work.' },
      { say: 'Good luck on the final test. Then go and look at a storm drain, and know exactly what it is doing.' },
    ],
    recap: [
      'A report: summary first, then site, method, results against predictions, a recommendation, limits and sources.',
      'One number for the year makes it real: a 1,000 ft² roof in 38 inches of rain sheds about 21,000 gallons.',
      'On a résumé, name the study with action verbs and numbers; in an interview, tell it as a two-minute story.',
      'Next: HEC-RAS, SWMM, EPANET and QGIS, the FE Civil exam, an ASCE chapter and summer work.',
    ],
    words: [
      { term: 'summary', means: 'The opening paragraph that gives the question, findings and recommendation.' },
      { term: 'limits', means: 'What the work did not cover and how far its numbers can be trusted.' },
      { term: 'HEC-RAS', means: 'Free U.S. Army Corps of Engineers software for river and floodplain hydraulics.' },
      { term: 'QGIS', means: 'Free mapping (GIS) software used to draw and measure watersheds.' },
      { term: 'ASCE', means: 'The American Society of Civil Engineers, with student chapters at many colleges.' },
    ],
    homework: {
      deed: 'Finish your two-page runoff report and share it',
      how: '1. Write the report in a document: summary, site and sketch, method, a results table, recommendation, limits and sources. 2. Add the yearly volume. 3. Save it as a PDF without private details. 4. Share it with the people who live there. 5. Write your résumé line and practice the two-minute story aloud once.',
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
  {
    ask: 'A rain table gives 0.90 inches for a 10-minute storm. What intensity goes into Q = C i A?',
    replies: ['5.4 in/hr', '0.90 in/hr', '0.15 in/hr', '9.0 in/hr'],
    right: 0,
    why: 'Ten minutes is one-sixth of an hour, so i = 0.90 ÷ (1/6) = 5.4 in/hr. Using the depth itself as the intensity would undersize the pipe six times over.',
  },
  {
    ask: 'A trapezoidal ditch has bottom width 4 ft, side slopes 2:1 and flows 1 ft deep. What is its flow area?',
    replies: ['4 ft²', '6 ft²', '8 ft²', '12 ft²'],
    right: 1,
    why: 'A = (b + z y) × y = (4 + 2 × 1) × 1 = 6 ft². Each sloped side adds a triangle of 1 ft², and the flat middle is 4 ft².',
  },
  {
    ask: 'A grass-lined ditch carries its design flow, but at 7 ft/s. What is the main concern?',
    replies: ['Silt will settle in it', 'It will freeze', 'The water will scour the grass and soil', 'Nothing; capacity is all that matters'],
    right: 2,
    why: 'Grass linings commonly hold to about 4–6 ft/s. Faster water tears them out. Flatten the slope, widen the bottom, or armor the channel.',
  },
  {
    ask: 'A pump’s head falls as flow rises, and the system’s head rises with flow. Where will the pump operate?',
    replies: ['At its highest head', 'At zero flow', 'At its largest flow', 'Where the pump curve crosses the system curve'],
    right: 3,
    why: 'The pump settles where the head it gives equals the head the system needs: the crossing of the two curves, called the operating point.',
  },
  {
    ask: 'A pond outlet orifice passes 2 cfs with 1 ft of water over it. About how much does it pass with 4 ft of water over it?',
    replies: ['8 cfs', '16 cfs', '2 cfs', '4 cfs'],
    right: 3,
    why: 'Orifice flow goes as the square root of head. Four times the head gives √4 = 2 times the flow: 4 cfs.',
  },
  {
    ask: 'At a manhole, Area A’s water arrives after 12 minutes and Area B’s own time of concentration is 7 minutes. What storm duration is used for the pipe below?',
    replies: ['7 minutes', '19 minutes', '12 minutes', '9.5 minutes'],
    right: 2,
    why: 'Use the longest time to that point, 12 minutes, so that all of both areas is contributing at once. Adding the two times double-counts.',
  },
  {
    ask: 'A FEMA flood map shows a lot in Zone AE with a base flood elevation of 640.0 ft, and the town requires 1 ft of freeboard. What is the lowest allowed floor?',
    replies: ['640.0 ft', '641.0 ft', '639.0 ft', '642.0 ft'],
    right: 1,
    why: 'Lowest floor ≥ BFE + freeboard = 640.0 + 1.0 = 641.0 ft. A basement counts as the lowest floor.',
  },
  {
    ask: 'A town’s tank water surface is at 900 ft. About what static pressure does a house at 785 ft see?',
    replies: ['About 50 psi', 'About 115 psi', 'About 266 psi', 'About 35 psi'],
    right: 0,
    why: 'Head = 900 − 785 = 115 ft, and 115 ÷ 2.31 ≈ 50 psi. Dividing head by 2.31 turns feet of water into psi.',
  },
  {
    ask: 'You are not yet licensed, and your supervising PE is away. The client wants sealed plans today. What is right?',
    replies: ['Sign the PE’s name for her', 'Use her seal yourself, then tell her', 'Wait until she has reviewed and sealed them herself', 'Send them as final without a seal'],
    right: 2,
    why: 'Only the licensed engineer who controlled the work may seal it. Signing or sealing for someone else is fraud. A delay is the honest answer.',
  },
  {
    ask: 'A roof footprint of 1,500 ft² gets 1 inch of rain. About how many gallons run off it, taking 1 inch on 1 ft² as 0.623 gal?',
    replies: ['About 125 gallons', 'About 1,500 gallons', 'About 9,000 gallons', 'About 935 gallons'],
    right: 3,
    why: '1,500 × 0.623 = 934.5, about 935 gallons. Use the footprint, not the sloped roof area: the rain falls straight down.',
  },
];
