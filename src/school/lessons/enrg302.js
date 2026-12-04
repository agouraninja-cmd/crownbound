// ENRG 302 — Energy Efficiency & Thermal Systems. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Four lessons and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'enrg302-1',
    title: 'Energy balances for buildings and plants',
    minutes: 13,
    goals: [
      'Draw an energy balance around a plant or a building and make the arrows add up',
      'Estimate a building’s heat loss from U-values, areas and air leakage',
      'Find the largest loss in a balance and say what to fix first',
    ],
    steps: [
      {
        say: 'Welcome to the class about doing the same job with less energy. Step one is always the same: draw a box and count every arrow of energy crossing it.',
        board: {
          title: 'Energy Balances',
          lines: [
            'Energy in = energy out + change in storage',
            'Heat through walls: Q = U × A × ΔT',
            'Heat lost to leaks and ventilation',
            'Draw the box, list every arrow',
          ],
        },
      },
      { say: 'This is the first law, used like accounting. What goes in must come out or be stored. If the numbers do not add up, you missed an arrow.' },
      {
        say: 'Here is a power plant as a box. The biggest arrow is not the electricity. It is the heat going out to the cooling tower.',
        board: {
          title: 'A plant as a box',
          lines: [
            'Fuel in: 100 MW of heat',
            'Electricity out: 36 MW',
            'Stack and boiler losses: 8 MW',
            'Cooling water takes the rest: 100 − 36 − 8 = 56 MW',
            'Efficiency = 36 ÷ 100 = 36%',
          ],
        },
      },
      { say: 'If nothing in the box is heating up or cooling down, storage is zero and in equals out. That is steady state, and we will use it most of the time.' },
      { say: 'Now a building. In winter a house loses heat through walls, roof and windows, and through leaking air. The heater has to replace it all.' },
      {
        say: 'Heat flows from warm to cold, faster through thin or leaky material. The U-value measures that. Multiply by area and temperature difference.',
        board: {
          title: 'Conduction: Q = U × A × ΔT',
          lines: [
            'U in W/m²K: lower means better insulated',
            'Wall: U = 0.5, A = 100 m², ΔT = 20 K',
            'Q = 0.5 × 100 × 20 = 1,000 W',
            'U × A = 50 W/K, lost per degree of difference',
            'U.S. builders quote R-values: R is 1 ÷ U, in imperial units',
          ],
        },
      },
      {
        check: {
          ask: 'A wall has U = 0.4 W/m²K and an area of 50 m². Inside is 21 °C and outside is 1 °C. How much heat does it lose?',
          replies: ['20 W', '400 W', '1,000 W', '8,400 W'],
          right: 1,
          why: 'U × A = 0.4 × 50 = 20 W/K, and the temperature difference is 20 K. So Q = 20 × 20 = 400 W. The 20 W answer forgets the temperature difference.',
        },
      },
      { say: 'Air that leaks in, or is pumped in on purpose, must be heated too. For air it comes to about 0.33 watts for each cubic meter an hour, per degree.' },
      {
        say: 'Add every path. Each is a U × A in watts per kelvin. The total times the temperature difference is what the furnace must supply.',
        board: {
          title: 'A whole house, 20 °C inside, 0 °C outside',
          lines: [
            'Walls: 100 m² × 0.5 = 50 W/K',
            'Roof: 80 m² × 0.25 = 20 W/K',
            'Windows: 15 m² × 2.8 = 42 W/K',
            'Air: 240 m³ × 0.5 per hour × 0.33 = 40 W/K',
            'Total 152 W/K × 20 K = 3,040 W of heating needed',
          ],
        },
      },
      { say: 'Look at the windows: fifteen square meters, but 42 of the 152. A small area of poor insulation can dominate. Find the biggest arrows first.' },
      {
        check: {
          ask: 'The owner of that house roughly halves the roof’s U × A, from 20 W/K to 10 W/K. About what is the new total?',
          replies: ['142 W/K', '76 W/K', '132 W/K', '152 W/K'],
          right: 0,
          why: 'Only the roof changed. 152 − 10 = 142 W/K, a saving of about 7 percent. Halving one small term does not halve the total.',
        },
      },
      { say: 'Free heat counts too. People, lights, appliances and sun through the windows are gains. The heater supplies only the loss minus the gains.' },
      { say: 'When temperatures change, storage matters: mass times specific heat times the change. A brick house swings slowly. A light one swings fast.' },
      { pause: 'Any questions so far? If an arrow in the balance is hard to see, ask now, because every other lesson hangs on it.' },
      {
        lab: {
          title: 'An insulated box, watched until it balances',
          at: 0,
          intro: 'Come over to the demonstration table. A small insulated box with a 10 watt heater and a thermometer inside. We will watch the balance settle.',
          steps: [
            {
              do: 'Switch on the 10 W heater and watch the thermometer',
              see: 'The inside temperature climbs fast at first, then slower and slower, until it levels off about 20 degrees above the room.',
            },
            {
              do: 'Think about why it levels off',
              ask: 'On the flat part of the curve, where is the heater’s 10 W going?',
              replies: ['Into raising the temperature further', 'Out through the box walls at 10 W', 'Nowhere: the heater is turning itself off'],
              right: 1,
              why: 'Storage is zero at steady state, so heat in equals heat out. The walls lose U × A × ΔT = 10 W, so U × A = 10 ÷ 20 = 0.5 W/K.',
            },
            {
              do: 'Wrap a second layer of foam around the box',
              see: 'The temperature starts climbing again and levels off higher, about 40 degrees above the room.',
            },
            {
              do: 'Explain the second plateau',
              ask: 'The foam halved U × A. With the same 10 W, why is the box hotter?',
              replies: ['The same 10 W must leave through a smaller U × A, so ΔT is bigger', 'The heater got stronger', 'Foam makes heat'],
              right: 0,
              why: 'At balance, 10 W = U × A × ΔT. With U × A = 0.25 W/K, ΔT = 10 ÷ 0.25 = 40 K.',
            },
            {
              do: 'Open the lid a crack',
              see: 'The temperature falls noticeably within minutes. Warm air leaves and cool air enters, and that is the leaks-and-ventilation arrow at work.',
            },
          ],
          record: 'In your own words: what does a steady temperature tell you about the heat going in and the heat going out?',
          after: 'That is an energy balance you can hold in your hand. A building is the same box, much bigger.',
        },
      },
      {
        solve: {
          title: 'Heat loss of a shed',
          prompt: 'A shed is kept at 18 °C when it is −2 °C outside. Walls: 40 m² with U = 0.4. Roof: 20 m² with U = 0.3. Window: 2 m² with U = 3.0. Ignore leaks. How many watts of heat does it lose?',
          answer: 560,
          tolerance: 5,
          unit: 'W',
          hints: [
            'U × A for each part: walls 40 × 0.4, roof 20 × 0.3, window 2 × 3.0. Add them for the total in W/K.',
            'Total U × A = 16 + 6 + 6 = 28 W/K. The temperature difference is 18 − (−2) = 20 K.',
          ],
          solution: 'Walls 40 × 0.4 = 16 W/K. Roof 20 × 0.3 = 6 W/K. Window 2 × 3.0 = 6 W/K. Total = 28 W/K. ΔT = 20 K. Q = 28 × 20 = 560 W.',
          after: 'Five hundred sixty watts. Notice the tiny window is as big a loss as the whole roof.',
        },
      },
      {
        solve: {
          title: 'Where the plant’s heat goes',
          prompt: 'A plant burns fuel at 250 MW. It makes 90 MW of electricity, and stack and other losses are 20 MW. How many megawatts of heat go to the condenser’s cooling water?',
          answer: 140,
          tolerance: 1,
          unit: 'MW',
          hints: [
            'Energy in must equal energy out. Out is electricity, losses and the condenser.',
            '250 − 90 − 20 is the condenser’s share.',
          ],
          solution: 'In = out: 250 = 90 + 20 + condenser. Condenser = 250 − 90 − 20 = 140 MW.',
          after: 'More than half the fuel energy leaves in the cooling water. That is the biggest arrow to look at.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is an energy balance, and why is it the first thing an energy engineer draws?',
          example: 'It is a box with every energy arrow in and out. If the arrows do not add up, I missed something. And it shows me the biggest loss.',
        },
      },
      { say: 'Next we look at the machines that move heat on purpose: furnaces, air conditioners and heat pumps. Keep the box handy.' },
    ],
    recap: [
      'An energy balance is energy in = energy out + storage. Draw a box and list every arrow; at steady state, storage is zero.',
      'Conduction through a surface is Q = U × A × ΔT. Add U × A for every surface to get the total in watts per kelvin.',
      'Air that leaks in or is blown in must be heated too: about 0.33 W per m³ per hour per degree.',
      'Free gains from people, lights and sun reduce what the heater must supply. Fix the biggest arrow first.',
    ],
    words: [
      { term: 'energy balance', means: 'accounting for every energy flow into and out of a chosen box' },
      { term: 'steady state', means: 'nothing is heating up or cooling down, so energy in equals energy out' },
      { term: 'U-value', means: 'how readily heat passes through a surface, in W/m²K; lower is better insulation' },
      { term: 'R-value', means: 'insulation’s resistance to heat flow, the inverse of U; quoted in imperial units in the U.S.' },
      { term: 'heat gain', means: 'free heat from people, lights, appliances and sunshine' },
    ],
    homework: {
      deed: 'Draw an energy balance of your own room or home',
      how: 'List the ways your home loses heat in winter: walls, roof, windows, doors, leaks. Count the windows and estimate their sizes. Guess which two arrows are biggest, then check by walking around with your hand near the window frames and outlets for drafts. Write a short ranked list.',
      link: 'https://www.energy.gov/energysaver/home-energy-audits',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'enrg302-2',
    title: 'Heating, cooling and heat pumps',
    minutes: 13,
    goals: [
      'Use coefficient of performance (COP) to compare a heat pump with a furnace',
      'Find the ideal COP limit from two temperatures',
      'Convert between EER and COP and estimate running cost',
    ],
    steps: [
      {
        say: 'A furnace makes heat. A heat pump moves heat. That one difference means a good heat pump can deliver three units of heat for one of electricity.',
        board: {
          title: 'Heating, Cooling & Heat Pumps',
          lines: [
            'A furnace burns fuel: efficiency under 100%',
            'A heat pump moves heat: COP above 1',
            'COP and the Carnot limit',
            'Cooling is the same machine run backward',
          ],
        },
      },
      { say: 'A gas furnace turns fuel into heat. Modern ones are rated 80 to 98 percent. Electric resistance heat turns all the electricity into heat.' },
      { say: 'But 100 percent is the ceiling. If that electricity came from a plant at 40 percent, you burned 2.5 units of fuel for each unit of heat delivered.' },
      { say: 'Think of your refrigerator. It pumps heat from the cold inside to the warm room, using electricity. A heat pump does that for a house.' },
      {
        say: 'A heat pump’s rating is its coefficient of performance, COP: what you get per unit you pay for.',
        board: {
          title: 'COP: coefficient of performance',
          lines: [
            'Heating COP = heat delivered ÷ work in',
            'Cooling COP = heat removed ÷ work in',
            'Energy balance: Q_hot = Q_cold + W',
            'Example: W = 1 kW, Q_cold = 2 kW → Q_hot = 3 kW',
            'Heating COP = 3 ÷ 1 = 3',
          ],
        },
      },
      {
        check: {
          ask: 'A heat pump uses 2 kW of electricity and delivers 7 kW of heat indoors. How much heat does it pull from the outdoors?',
          replies: ['9 kW', '3.5 kW', '5 kW', '7 kW'],
          right: 2,
          why: 'Q_hot = Q_cold + W, so Q_cold = 7 − 2 = 5 kW. The electricity does not vanish: it is part of the 7 kW delivered.',
        },
      },
      { say: 'There is a ceiling. The best possible COP depends only on the two temperatures, in kelvin. A smaller lift between them means a higher COP.' },
      {
        say: 'Copy this. Add 273 to Celsius temperatures to get kelvin.',
        board: {
          title: 'The Carnot limit',
          lines: [
            'Max heating COP = T_hot ÷ (T_hot − T_cold), in kelvin',
            'Indoors 20 °C = 293 K, outdoors 0 °C = 273 K',
            'Max = 293 ÷ 20 = 14.7',
            'Outdoors −15 °C = 258 K → 293 ÷ 35 = 8.4',
            'Real units get far less, but the trend is the same',
          ],
        },
      },
      { say: 'Real air-source units often run at roughly 2 to 4, less in a deep freeze. Ground-source units see steadier temperatures and hold up better.' },
      {
        say: 'Run the same machine backward and it is an air conditioner. Its rating is EER, in Btu per hour per watt. Divide EER by 3.41 for COP.',
        board: {
          title: 'Cooling ratings',
          lines: [
            'EER = Btu per hour of cooling ÷ watts of electricity',
            '1 watt = 3.412 Btu per hour, so COP = EER ÷ 3.412',
            'EER 10 → COP 2.9; EER 14 → COP 4.1',
            '1 ton of cooling = 12,000 Btu per hour ≈ 3.5 kW',
          ],
        },
      },
      {
        check: {
          ask: 'An air conditioner has an EER of 10.2. Roughly what is its COP?',
          replies: ['34.8', '3.0', '10.2', '0.3'],
          right: 1,
          why: 'COP = EER ÷ 3.412 = 10.2 ÷ 3.412 = 3.0. A watt is 3.412 Btu per hour, so the two ratings differ by that factor.',
        },
      },
      { say: 'Cooling capacity is sold in tons. One ton is 12,000 Btu per hour, about 3.5 kilowatts. A house unit is often two to four tons.' },
      { say: 'Compare in dollars. Furnace cost: heat ÷ efficiency × fuel price. Heat pump cost: heat ÷ COP × electricity price.' },
      { pause: 'Any questions so far? COP is a fraction that can exceed one, and that surprises a lot of people, so ask if it still seems odd.' },
      {
        lab: {
          title: 'A heat pump on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has a small heat pump trainer: two coils, a compressor, a power meter and a water loop.',
          steps: [
            {
              do: 'Switch it on and touch both coils',
              see: 'One coil frosts over and feels icy. The other is warm to the touch. The compressor hums.',
            },
            {
              do: 'Read the power meter and the water loop',
              see: 'The meter reads 200 W. The water on the warm side gains 700 W of heat: 0.0167 kg/s warming by 10 degrees.',
            },
            {
              do: 'Work out the heating COP',
              ask: 'The trainer uses 200 W and delivers 700 W of heat. What is its heating COP?',
              replies: ['3.5', '0.29', '5'],
              right: 0,
              why: 'COP = heat delivered ÷ work in = 700 ÷ 200 = 3.5. The machine delivers three and a half times the electricity it uses.',
            },
            {
              do: 'Find where the extra heat came from',
              ask: 'How much heat is the trainer pulling from the cold coil?',
              replies: ['900 W', '700 W', '500 W'],
              right: 2,
              why: 'Q_hot = Q_cold + W, so Q_cold = 700 − 200 = 500 W. The cold coil collects 500 W from the air, and the compressor adds 200 W.',
            },
            {
              do: 'Flip the reversing valve',
              see: 'The coil that was warm turns cold, and the other turns warm. The same machine now cools the water loop: an air conditioner.',
            },
          ],
          record: 'In your own words: how can a heat pump deliver more heat than the electricity it uses?',
          after: 'It does not make the heat. It moves it, and the compressor pays only for the lift.',
        },
      },
      {
        solve: {
          title: 'Running cost of a heat pump',
          prompt: 'A heat pump with a COP of 3.2 supplies 100 kWh of heat to a house. Electricity costs 15 cents per kWh. What does it cost, in dollars?',
          answer: 4.69,
          tolerance: 0.03,
          unit: 'dollars',
          accept: ['$4.69', '4.7'],
          hints: [
            'Electricity used = heat delivered ÷ COP.',
            '100 ÷ 3.2 = 31.25 kWh. Multiply by $0.15.',
          ],
          solution: 'Electricity = 100 ÷ 3.2 = 31.25 kWh. Cost = 31.25 × $0.15 = $4.69.',
          after: 'Under five dollars. Resistance heat would use all 100 kWh and cost $15.',
        },
      },
      {
        solve: {
          title: 'The ideal limit',
          prompt: 'A heat pump keeps a house at 20 °C when it is 0 °C outside. What is the highest heating COP any heat pump could reach? Use 273 as the offset to kelvin.',
          answer: 14.65,
          tolerance: 0.2,
          hints: [
            'Convert to kelvin: 20 °C = 293 K, 0 °C = 273 K.',
            'Max COP = 293 ÷ (293 − 273).',
          ],
          solution: 'T_hot = 293 K, T_cold = 273 K. Max COP = 293 ÷ (293 − 273) = 293 ÷ 20 = 14.65.',
          after: 'About 14.7. Real machines deliver only a fraction of that, so there is still room to improve.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how can a heat pump deliver more heat than the electricity it uses, without breaking the conservation of energy?',
          look: ['moves', 'outdoor', 'cold', 'heat', 'compressor'],
          model: 'It does not make heat, it moves it. It takes heat from the cold outdoors and adds the compressor’s work, and the sum goes indoors. Energy in equals energy out.',
        },
      },
      { say: 'Next, how to catch heat that is about to be thrown away, using heat exchangers. We will need the same energy balance box.' },
    ],
    recap: [
      'A furnace turns fuel into heat at under 100 percent. A heat pump moves heat, so its COP, heat delivered per unit of work, can be 3 or more.',
      'Energy balance: heat delivered = heat taken from outdoors + compressor work.',
      'The ideal heating COP is T_hot ÷ (T_hot − T_cold) in kelvin: a smaller temperature lift gives a higher COP, and real units get less.',
      'EER divided by 3.41 gives COP. Cost = heat ÷ COP × the electricity price.',
    ],
    words: [
      { term: 'heat pump', means: 'a machine that moves heat from a cold place to a warm one using work' },
      { term: 'COP', means: 'coefficient of performance: heat delivered or removed per unit of work in' },
      { term: 'Carnot limit', means: 'the highest possible COP for two temperatures: T_hot ÷ (T_hot − T_cold)' },
      { term: 'EER', means: 'energy efficiency ratio: Btu per hour of cooling per watt of electricity; COP = EER ÷ 3.41' },
      { term: 'AFUE', means: 'annual fuel utilization efficiency: a furnace’s seasonal efficiency' },
      { term: 'ton of cooling', means: '12,000 Btu per hour, about 3.5 kW' },
    ],
    homework: {
      deed: 'Compare heating costs for your home or a typical one',
      how: 'Find your electricity price per kWh and your gas price (per therm; one therm is 29.3 kWh). Work out the cost of 100 kWh of heat from: resistance heat, a gas furnace at 95 percent, and a heat pump at a COP of 3. Write the three dollar figures and which is cheapest where you live.',
      link: 'https://www.energy.gov/energysaver/heat-pump-systems',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'enrg302-3',
    title: 'Heat exchangers and waste-heat recovery',
    minutes: 13,
    goals: [
      'Use Q = ṁ c ΔT on both streams of a heat exchanger',
      'Find an exchanger’s area from its log-mean temperature difference',
      'Say where waste heat hides and how much of it can be recovered',
    ],
    steps: [
      {
        say: 'Most plants throw away more heat than they turn into power. A heat exchanger lets one stream hand its heat to another without mixing.',
        board: {
          title: 'Heat Exchangers & Waste-Heat Recovery',
          lines: [
            'Heat from a hot stream to a cold one',
            'Q = ṁ c ΔT on each side',
            'LMTD and area: Q = U A ΔT_lm',
            'Effectiveness, and where waste heat hides',
          ],
        },
      },
      { say: 'Look around any plant and you find hot streams being cooled and cold streams being heated. Connecting them is nearly free energy.' },
      {
        say: 'Every exchanger obeys one rule: the heat lost by the hot stream equals the heat gained by the cold one. That alone finds a missing temperature.',
        board: {
          title: 'Heat on each side',
          lines: [
            'Q = ṁ × c × ΔT (kW = kg/s × kJ/kg·K × K)',
            'Water: c = 4.18. Air: about 1.0. Flue gas: about 1.1',
            'Hot water 1.0 kg/s cooled 80 → 56 °C: Q = 4.18 × 24 = 100 kW',
            'Cold water 0.5 kg/s gains the same 100 kW',
            'Cold ΔT = 100 ÷ (0.5 × 4.18) = 48 K, so 20 → 68 °C',
          ],
        },
      },
      {
        check: {
          ask: 'Hot oil with ṁc = 1 kW/K cools from 150 to 100 °C. Water with ṁc = 2 kW/K takes all of the heat. How much does the water warm?',
          replies: ['50 K', '12.5 K', '25 K', '100 K'],
          right: 2,
          why: 'The oil gives up 1 × 50 = 50 kW. The water gains 50 kW with ṁc = 2 kW/K, so it warms by 50 ÷ 2 = 25 K.',
        },
      },
      { say: 'Flow arrangement matters. In parallel flow both streams enter together, and their temperatures converge. In counterflow they go opposite ways.' },
      { say: 'In counterflow the cold stream can leave hotter than the hot one leaves. That cannot happen in parallel flow. So serious exchangers are counterflow.' },
      {
        say: 'To size one, the temperature gap shrinks along its length. The log-mean temperature difference is the right average of it.',
        board: {
          title: 'Sizing: the LMTD method',
          lines: [
            'Q = U × A × ΔT_lm',
            'ΔT_lm = (ΔT₁ − ΔT₂) ÷ ln(ΔT₁ ÷ ΔT₂)',
            'Hot 100 → 60 °C, cold 20 → 50 °C, counterflow',
            'ΔT₁ = 100 − 50 = 50, ΔT₂ = 60 − 20 = 40',
            'ΔT_lm = 10 ÷ ln 1.25 = 44.8 K (parallel flow: 33.7 K)',
          ],
        },
      },
      { say: 'Area is money. For the same job, counterflow’s 44.8 beside parallel’s 33.7 means the parallel exchanger needs a third more metal.' },
      {
        say: 'When you know only the inlet temperatures, use effectiveness: the actual heat divided by the most that a perfect exchanger could move.',
        board: {
          title: 'Effectiveness',
          lines: [
            'ε = Q ÷ Q_max, Q_max = C_min × (T_hot,in − T_cold,in)',
            'C = ṁc of each stream. The smaller one limits',
            'Hot: 1.0 kg/s, C = 4.18. Cold: 0.5 kg/s, C = 2.09',
            'Q_max = 2.09 × 60 = 125 kW; ε = 0.8 gives Q = 100 kW',
            'The same example: cold out 68 °C, hot out 56 °C',
          ],
        },
      },
      { say: 'Where does waste heat hide? Boiler stacks, furnace exhaust, compressed-air coolers, refrigeration condensers and the plant’s cooling water.' },
      { say: 'One caution. Do not cool flue gas too far. Below its acid dew point, acids condense and eat the stack. Condensing gas boilers are built for it.' },
      {
        check: {
          ask: 'Why does a counterflow exchanger need less area than a parallel-flow one for the same duty?',
          replies: ['It uses less fluid', 'Heat flows faster when the streams oppose', 'It has a higher U-value', 'Its average temperature difference is larger'],
          right: 3,
          why: 'Q = U × A × ΔT_lm. A bigger ΔT_lm means less area for the same Q. In counterflow the gap stays larger along the whole length.',
        },
      },
      { pause: 'Any questions so far? The logarithm in LMTD looks strange at first, so feel free to ask about where it comes from.' },
      {
        lab: {
          title: 'Counterflow against parallel flow',
          at: 0,
          intro: 'Come to the demonstration table. A small plate heat exchanger with thermometers at all four ports. Hot water at 60 °C, cold at 15 °C, equal flows.',
          steps: [
            {
              do: 'Connect the hoses in parallel flow and run both pumps',
              see: 'Hot water leaves at 39 °C and cold water leaves at 36 °C. The two outlets end up close together, and neither passes the other.',
            },
            {
              do: 'Think about the cold outlet',
              ask: 'In parallel flow, can the cold water leave hotter than the hot water leaves?',
              replies: ['No: the streams only converge toward one temperature', 'Yes, with enough area', 'Yes, with a higher flow'],
              right: 0,
              why: 'Both streams head toward a common temperature, so the cold stream can approach the hot outlet but never cross it.',
            },
            {
              do: 'Swap one pair of hoses to make it counterflow',
              see: 'Cold water now leaves at 48 °C and hot water leaves at 27 °C. The cold outlet is hotter than the hot outlet.',
            },
            {
              do: 'Check the balance',
              ask: 'Equal flows. The hot water fell by 33 K in counterflow. How much did the cold water rise?',
              replies: ['15 K', '33 K', '45 K'],
              right: 1,
              why: 'Equal flows of the same fluid mean equal temperature changes. 15 + 33 = 48 °C, as the thermometer shows.',
            },
            {
              do: 'Compute the effectiveness',
              ask: 'The most possible change is 60 − 15 = 45 K. Counterflow gave 33 K. About what is ε?',
              replies: ['0.33', '0.55', '0.73'],
              right: 2,
              why: 'ε = 33 ÷ 45 = 0.73. The parallel run gave 21 K, so ε was about 0.47. Same exchanger, same flows, better arrangement.',
            },
          ],
          record: 'In your own words: why does the counterflow arrangement move more heat than parallel flow?',
          after: 'That is why almost every large exchanger is counterflow, or built to behave like it.',
        },
      },
      { say: 'Now the area. Use the numbers from the board: the counterflow case with a log-mean difference of 44.8 K.' },
      {
        solve: {
          title: 'Area of an exchanger',
          prompt: 'A counterflow exchanger must transfer 224 kW. Its log-mean temperature difference is 44.8 K, and U = 0.5 kW/m²K. What area does it need, in square meters?',
          answer: 10,
          tolerance: 0.2,
          unit: 'm²',
          hints: [
            'Rearrange Q = U × A × ΔT_lm to A = Q ÷ (U × ΔT_lm).',
            'U × ΔT_lm = 0.5 × 44.8 = 22.4 kW/m².',
          ],
          solution: 'A = Q ÷ (U × ΔT_lm) = 224 ÷ (0.5 × 44.8) = 224 ÷ 22.4 = 10 m².',
          after: 'Ten square meters. In parallel flow the same duty would need about 13.3.',
        },
      },
      {
        solve: {
          title: 'Heat recovered from a stack',
          prompt: 'Flue gas flows at 1.5 kg/s with c = 1.05 kJ/kg·K. An economizer cools it from 250 °C to 150 °C. How many kW of heat does it recover?',
          answer: 157.5,
          tolerance: 1,
          unit: 'kW',
          hints: [
            'Use Q = ṁ × c × ΔT, with ΔT = 250 − 150 = 100 K.',
            '1.5 × 1.05 × 100.',
          ],
          solution: 'Q = ṁ c ΔT = 1.5 × 1.05 × 100 = 157.5 kW.',
          after: 'About 158 kilowatts, running day and night. That is the heating for a good-sized building from a stack.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name two places waste heat hides in a plant and what you might heat with it.',
          example: 'A boiler stack can warm the feedwater going into the boiler. A compressor’s cooler can heat water for washing or warm a workshop.',
        },
      },
      { say: 'Next, how to find all of these savings in a real building, and how to tell the owner which ones are worth doing first.' },
    ],
    recap: [
      'The heat lost by the hot stream equals the heat gained by the cold stream: Q = ṁ c ΔT on each side.',
      'Q = U × A × ΔT_lm sizes an exchanger. Counterflow has a larger log-mean difference than parallel flow, so it needs less area.',
      'Effectiveness is the actual heat over the most a perfect exchanger could move, found from the smaller ṁc and the inlet temperatures.',
      'Waste heat hides in stacks, exhausts, coolers, condensers and cooling water. Do not cool flue gas below its acid dew point.',
    ],
    words: [
      { term: 'heat exchanger', means: 'a device that passes heat between two fluids without mixing them' },
      { term: 'counterflow', means: 'the two streams run in opposite directions through the exchanger' },
      { term: 'LMTD', means: 'log-mean temperature difference: the right average of the shrinking temperature gap' },
      { term: 'effectiveness', means: 'actual heat transferred divided by the maximum possible heat transfer' },
      { term: 'economizer', means: 'an exchanger that uses stack heat to warm a boiler’s feedwater' },
      { term: 'acid dew point', means: 'the temperature below which acids in flue gas condense and corrode metal' },
    ],
    homework: {
      deed: 'Find three places in a building where heat is thrown away',
      how: 'Walk through a building you use (home, school, or a shop). Look for hot exhausts: a dryer vent, a refrigerator’s back coil, a warm bathroom fan, a water heater flue. For each, write what is hot, roughly how hot, and what could use that heat nearby. Pick the best one.',
      link: 'https://www.energy.gov/energysaver/heat-recovery',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'enrg302-4',
    title: 'Energy audits and payback',
    minutes: 13,
    goals: [
      'Describe the steps of an energy audit and the three audit levels',
      'Estimate a year’s heating energy and the savings from a fix',
      'Compute a simple payback and say why it is only a first screen',
    ],
    steps: [
      {
        say: 'An audit is a detective job. You walk the building, read the bills, measure, and end with a ranked list of fixes with prices and paybacks.',
        board: {
          title: 'Energy Audits & Payback',
          lines: [
            'An audit finds where the energy goes',
            'Measure, then fix the biggest things first',
            'Simple payback = cost ÷ yearly savings',
            'Why payback is only a first screen',
          ],
        },
      },
      { say: 'In the U.S., ASHRAE’s standard has three levels. Level I is a walk-through and the bills. Level II adds measuring. Level III is detailed design.' },
      {
        say: 'The steps are the same at every level. Only the depth changes.',
        board: {
          title: 'Audit steps',
          lines: [
            '1  Bills: twelve months of electricity and gas',
            '2  Walk through: lights, HVAC, envelope, controls, hours',
            '3  Measure: meters, clamp meters, infrared camera, blower door',
            '4  List fixes, each with cost and yearly savings',
            '5  Rank by payback; do the cheap ones first',
          ],
        },
      },
      { say: 'Before you touch anything, ask the people who use the building. They know which rooms are always cold and which lights are never turned off.' },
      { say: 'The bills tell you the shape. If gas use is almost flat in summer, that level is baseload: hot water and cooking. The winter bump above it is heating.' },
      { say: 'To compare winters, use degree days: how far each day’s average falls below a base, often 65 degrees Fahrenheit. Heating tracks them closely.' },
      {
        say: 'Here is our house from lesson one for a whole year. Heat loss times hours is energy.',
        board: {
          title: 'From U × A to a year of heat',
          lines: [
            'Energy = U×A × 24 h × degree-days ÷ furnace efficiency',
            'U×A = 152 W/K = 0.152 kW (our house)',
            '3,000 K·days in a year (base 18 °C)',
            '0.152 × 24 × 3,000 = 10,944 kWh of heat',
            'At 90% furnace efficiency: 12,160 kWh of gas',
          ],
        },
      },
      { say: 'Order of attack: stop waste first (controls, schedules, leaks, lights). Then cut the load. Replace equipment last, sized to the new load.' },
      {
        say: 'Payback is the years it takes the savings to repay the cost. It is the first screen every owner applies.',
        board: {
          title: 'Simple payback',
          lines: [
            'Payback (years) = installed cost ÷ yearly savings',
            'LED retrofit: 40 fixtures, 120 W → 70 W each',
            'Saved: 40 × 0.050 kW × 4,000 h = 8,000 kWh a year',
            'At $0.12/kWh: $960 a year. Cost $60 × 40 = $2,400',
            'Payback = 2,400 ÷ 960 = 2.5 years',
          ],
        },
      },
      {
        check: {
          ask: 'A $1,800 controls upgrade saves $600 a year. What is its simple payback?',
          replies: ['0.33 years', '6 years', '3 years', '30 years'],
          right: 2,
          why: 'Payback = cost ÷ yearly savings = 1,800 ÷ 600 = 3 years. Dividing the other way gives 0.33, the yearly return per dollar, not the years.',
        },
      },
      { say: 'Payback is blunt. It ignores savings after payback, equipment life and the time value of money. A 3-year payback on a 20-year asset is great.' },
      { say: 'Savings can interact. Efficient lights give off less heat. In winter that means slightly more heating, and in summer less cooling. Count the net.' },
      {
        check: {
          ask: 'Which fix should an auditor usually recommend first?',
          replies: ['A bigger boiler', 'A schedule that turns lights and fans off at night', 'New windows throughout', 'Rooftop solar to cover current use'],
          right: 1,
          why: 'Stopping waste costs almost nothing and pays back fast. Cut the load before you size new equipment or generation to it.',
        },
      },
      { pause: 'Any questions so far? Audits are as much about judgment as arithmetic, and it helps to hear how the order of fixes is chosen.' },
      {
        lab: {
          title: 'Looking through an infrared camera',
          at: 0,
          intro: 'Come over to the demonstration table. A model room with a heated interior, an infrared camera, and a blower door fan. Let us find where it leaks.',
          steps: [
            {
              do: 'Warm the model room and view an inside wall with the camera',
              see: 'The wall glows evenly orange, except one cooler blue rectangle. A batt of insulation was left out of that patch.',
            },
            {
              do: 'Interpret the cooler patch',
              ask: 'On the inside surface in winter, what does a cooler patch tell you?',
              replies: ['Heat is escaping easily there: likely missing insulation', 'It is the best-insulated spot', 'The camera is broken'],
              right: 0,
              why: 'Where the wall conducts heat out more easily, the inside surface drops toward the outdoor temperature. A cool patch inside is a leaky patch.',
            },
            {
              do: 'Run the blower door fan and sweep the camera along the door',
              see: 'The fan lowers the room pressure. Outside air streams in under the door and around an outlet, and the camera shows thin cold streaks there.',
            },
            {
              do: 'Rank the fixes',
              ask: 'Weatherstripping the door costs a few dollars. Where does it rank on the list?',
              replies: ['Near the top: tiny cost, short payback', 'At the bottom: too small to matter', 'After replacing every window'],
              right: 0,
              why: 'Cheap fixes with quick savings go first. Sealing air leaks is among the best paybacks in a house.',
            },
            {
              do: 'Look at the window',
              see: 'The glass is a much colder blue than the wall around it. The windows lose several times more heat per square meter than the wall.',
            },
          ],
          record: 'In your own words: what did the camera show that your eyes could not, and what would you fix first?',
          after: 'That is how an auditor finds the loss before touching a tool. Measurements beat guesses.',
        },
      },
      {
        solve: {
          title: 'Savings from attic insulation',
          prompt: 'More attic insulation lowers a house’s roof U × A by 12 W/K. The year has 3,000 K·days. The gas furnace is 90% efficient. How many kWh of gas does it save in a year?',
          answer: 960,
          tolerance: 5,
          unit: 'kWh',
          hints: [
            'Heat saved = U×A change × 24 × degree-days, in kWh (use 0.012 kW).',
            '0.012 × 24 × 3,000 = 864 kWh of heat. Divide by the furnace efficiency.',
          ],
          solution: 'Heat saved = 0.012 kW × 24 h × 3,000 = 864 kWh. Gas saved = 864 ÷ 0.90 = 960 kWh.',
          after: 'Nine hundred sixty kilowatt-hours of gas every year. Now we price it.',
        },
      },
      {
        solve: {
          title: 'Payback of attic insulation',
          prompt: 'The insulation costs $600 installed and saves 960 kWh of gas a year. Gas costs $0.05 per kWh. What is the simple payback, in years?',
          answer: 12.5,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'Yearly savings = 960 × $0.05.',
            'Savings are $48 a year. Payback = 600 ÷ 48.',
          ],
          solution: 'Yearly savings = 960 × $0.05 = $48. Payback = $600 ÷ $48 = 12.5 years.',
          after: 'Twelve and a half years. Slower than lighting, but insulation lasts for decades, so it can still be worth doing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do auditors recommend fixes in order of payback, and what does payback leave out?',
          example: 'Quick paybacks give the owner savings first and fund bigger work. But payback ignores what happens after it, how long the fix lasts and the time value of money.',
        },
      },
      { say: 'That closes the course: balance the box, move heat smartly, catch the waste, and prove each fix with a payback. That is an energy engineer’s routine.' },
    ],
    recap: [
      'An audit reads the bills, walks the building, measures, lists fixes with cost and yearly savings, and ranks them. ASHRAE has Levels I to III.',
      'Yearly heating energy = U×A × 24 × degree-days ÷ furnace efficiency, so savings from a fix are the change in U×A in the same formula.',
      'Simple payback is cost divided by yearly savings. It ignores savings after payback, equipment life and the time value of money.',
      'Order of attack: stop waste, then cut the load, then replace equipment sized to the new load.',
    ],
    words: [
      { term: 'energy audit', means: 'a survey that finds where a building uses energy and what fixes would save it' },
      { term: 'baseload', means: 'the energy used all year regardless of weather, such as hot water and cooking' },
      { term: 'degree days', means: 'a measure of how cold a period was: the sum of daily shortfalls below a base temperature' },
      { term: 'simple payback', means: 'installed cost divided by yearly savings, in years' },
      { term: 'blower door', means: 'a fan fitted in a doorway that depressurizes a building to reveal air leaks' },
    ],
    homework: {
      deed: 'Do a mini energy audit of your own space',
      how: 'Pick your room or home. Count the light bulbs and note their watts and daily hours. Look for drafts around windows and doors with a candle or a strip of tissue. List five possible fixes with a rough cost and yearly savings each, and calculate each simple payback. Rank them.',
      link: 'https://www.energy.gov/energysaver/do-it-yourself-home-energy-assessment',
    },
  },
];

export const EXAM = [
  {
    ask: 'A wall of 60 m² has U = 0.5 W/m²K. Indoors is 20 °C and outdoors is −5 °C. How much heat does the wall lose?',
    replies: ['750 W', '30 W', '1,500 W', '12 W'],
    right: 0,
    why: 'U × A = 0.5 × 60 = 30 W/K. The temperature difference is 25 K. Q = 30 × 25 = 750 W. Forgetting the temperature difference gives 30.',
  },
  {
    ask: 'A plant burns fuel at 200 MW. It makes 70 MW of electricity, and stack and other losses are 14 MW. How much heat goes to the condenser?',
    replies: ['130 MW', '84 MW', '116 MW', '70 MW'],
    right: 2,
    why: 'Energy in equals energy out: 200 = 70 + 14 + condenser. Condenser = 116 MW. Energy is conserved, so nothing is missing.',
  },
  {
    ask: 'A heat pump uses 1.5 kW of electricity and delivers 5 kW of heat indoors. How much heat does it take from the outdoors?',
    replies: ['6.5 kW', '5.0 kW', '1.5 kW', '3.5 kW'],
    right: 3,
    why: 'Heat delivered = heat from outdoors + work. So outdoors = 5 − 1.5 = 3.5 kW. Its heating COP is 5 ÷ 1.5 = 3.3.',
  },
  {
    ask: 'What is the highest possible heating COP for a heat pump holding 20 °C indoors when it is −7 °C outdoors? (Use 273 for kelvin.)',
    replies: ['2.7', '10.9', '0.09', '27'],
    right: 1,
    why: 'T_hot = 293 K and T_cold = 266 K. Max COP = 293 ÷ (293 − 266) = 293 ÷ 27 = 10.9. Real machines get much less.',
  },
  {
    ask: 'A window air conditioner has an EER of 12. Roughly what is its COP?',
    replies: ['12', '41', '3.5', '0.28'],
    right: 2,
    why: 'COP = EER ÷ 3.412 = 12 ÷ 3.412 = 3.5. The EER is in Btu per hour per watt, and one watt is 3.412 Btu per hour.',
  },
  {
    ask: 'Water at 2 kg/s (c = 4.2 kJ/kg·K) is cooled from 90 °C to 60 °C in a heat exchanger. How much heat does it give up?',
    replies: ['252 kW', '126 kW', '8.4 kW', '504 kW'],
    right: 0,
    why: 'Q = ṁ c ΔT = 2 × 4.2 × 30 = 252 kW. The cold stream must gain the same amount.',
  },
  {
    ask: 'In a counterflow exchanger the hot stream goes 90 → 40 °C and the cold stream goes 20 → 30 °C. What is the log-mean temperature difference?',
    replies: ['40.0 K', '20.0 K', '80 K', '36.4 K'],
    right: 3,
    why: 'ΔT₁ = 90 − 30 = 60 and ΔT₂ = 40 − 20 = 20. LMTD = (60 − 20) ÷ ln(60 ÷ 20) = 40 ÷ 1.0986 = 36.4 K.',
  },
  {
    ask: 'Why does counterflow need less area than parallel flow for the same duty?',
    replies: ['It uses a smaller pump', 'Its average temperature difference is larger', 'It has fewer pipes', 'It makes the fluids mix better'],
    right: 1,
    why: 'Q = U × A × ΔT_lm. In counterflow the temperature gap stays larger along the length, so less area gives the same Q.',
  },
  {
    ask: 'A retrofit costs $2,400 and saves $800 a year. What is the simple payback?',
    replies: ['0.33 years', '1.5 years', '30 years', '3 years'],
    right: 3,
    why: 'Simple payback = cost ÷ yearly savings = 2,400 ÷ 800 = 3 years. It ignores what happens after year three.',
  },
  {
    ask: 'Why is it best to reduce a building’s load before replacing its heating equipment?',
    replies: ['Smaller loads let you buy a smaller, cheaper system', 'Old equipment can never be replaced', 'Equipment size does not depend on load', 'It makes the bills higher'],
    right: 0,
    why: 'Equipment is sized to the load. Cutting the load first means you buy less capacity and lower running costs, so the whole package pays back sooner.',
  },
];
