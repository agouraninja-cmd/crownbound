// ENRG 302 — Energy Efficiency & Thermal Systems. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Sixteen lessons in four units and the final test; the shape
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
            'U.S. builders quote R-values: R ≈ 5.7 ÷ U, in imperial units',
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
              see: 'Cold water now leaves at 41 °C and hot water leaves at 34 °C. The cold outlet is hotter than the hot outlet.',
            },
            {
              do: 'Check the balance',
              ask: 'Equal flows. The hot water fell by 26 K in counterflow. How much did the cold water rise?',
              replies: ['15 K', '26 K', '45 K'],
              right: 1,
              why: 'Equal flows of the same fluid mean equal temperature changes. 15 + 26 = 41 °C, as the thermometer shows.',
            },
            {
              do: 'Compute the effectiveness',
              ask: 'The most possible change is 60 − 15 = 45 K. Counterflow gave 26 K. About what is ε?',
              replies: ['0.26', '0.46', '0.58'],
              right: 2,
              why: 'ε = 26 ÷ 45 = 0.58. The parallel run gave 21 K, so ε was about 0.47. Same exchanger, same flows, better arrangement.',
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
      link: 'https://www.energy.gov/energysaver',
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
      { say: 'In the U.S., ASHRAE’s standard has three levels. Level I is a walk-through and the bills. Level II adds measuring. Level III studies big projects.' },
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

  // ═════════════════════════ Unit 2 · Practice ═════════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'enrg302-5',
    title: 'Practice: a whole house, heat loss to balance point',
    minutes: 13,
    goals: [
      'Work a whole house’s heat loss with walls, roof, floor, windows and air leaks',
      'Find the balance-point temperature where free gains cover the loss',
      'Catch the common mistakes in a heat-loss sheet before anyone sees it',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know Q = U × A × ΔT and the air term. Today you run a whole house through them, start to finish, and check it.',
        board: {
          title: 'Practice: A Whole House',
          lines: [
            'List every surface: walls, roof, floor, windows, doors',
            'Add the air: volume × air changes × 0.33',
            'Total U × A in W/K, times the design ΔT',
            'Then the balance point, then a sanity check',
          ],
        },
      },
      { say: 'First a worked example. Watch the order. Every surface gets one line, and the air gets its own line. Nothing is left in your head.' },
      {
        say: 'Here is a two-story house kept at 21 °C. The coldest design night where it stands is −9 °C, so the design ΔT is 30 kelvin.',
        board: {
          title: 'Worked example: U × A in W/K',
          lines: [
            'Walls (net of windows) 120 m² × 0.35 = 42',
            'Roof 90 m² × 0.20 = 18 · Floor 90 m² × 0.30 = 27',
            'Windows 20 m² × 1.6 = 32',
            'Air: 300 m³ × 0.6 per hour × 0.33 = 59.4',
            'Total 178.4 W/K × 30 K = 5,352 W ≈ 5.4 kW',
          ],
        },
      },
      { say: 'Notice the air line is the biggest single term. In a well-insulated house, leaks and ventilation are often the arrow that matters most.' },
      {
        check: {
          ask: 'A 400 m³ house leaks 0.5 air changes an hour. What is the U × A of its air leakage?',
          replies: ['66 W/K', '200 W/K', '132 W/K', '0.66 W/K'],
          right: 0,
          why: 'Air flow = 400 × 0.5 = 200 m³ an hour. Times 0.33 W per m³/h per kelvin gives 66 W/K. The 200 answer forgets the 0.33.',
        },
      },
      { say: 'Now the free heat. People, appliances and sun give this house about 600 watts on average. Those gains carry part of the load.' },
      {
        say: 'There is an outdoor temperature at which the gains alone keep the house warm. Below it the heater runs. That is the balance point.',
        board: {
          title: 'The balance-point temperature',
          lines: [
            'Heater off when gains = U×A × (T_in − T_out)',
            'T_balance = T_in − gains ÷ U×A',
            'Example: 21 − 600 ÷ 178.4 = 21 − 3.4 = 17.6 °C',
            'This is why U.S. degree days use a 65 °F base',
            'A tighter house has a lower balance point',
          ],
        },
      },
      { say: 'Sixty-five Fahrenheit is about 18 °C. Degree days on that base assume a typical house’s gains cover the last few degrees, as here.' },
      {
        check: {
          ask: 'A house has U × A = 200 W/K and 800 W of free gains, held at 20 °C. What is its balance-point temperature?',
          replies: ['24 °C', '4 °C', '16 °C', '20 °C'],
          right: 2,
          why: 'T_balance = 20 − 800 ÷ 200 = 20 − 4 = 16 °C. Below 16 °C outdoors the heater must run. Adding instead of subtracting gives 24.',
        },
      },
      { say: 'Now the part people skip: checking the sheet. Here are the mistakes engineers really make on heat-loss calculations.' },
      {
        say: 'Run down this list every time before the number leaves your desk.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Windows counted twice: use the NET wall area',
            'A forgotten floor, door or air line',
            'Air changes per hour mixed up with m³ per hour',
            'ΔT with a negative outdoor temperature: 21 − (−9) = 30',
            'Sanity: a few tens of W per m² of floor at design',
          ],
        },
      },
      { say: 'The example house has 180 m² of floor and needs 5,352 W. That is about 30 W per m². Plausible for a decent modern house. Ours passes.' },
      { pause: 'Any questions so far? Next you work a house on your own, so ask now about any line on the sheet.' },
      {
        solve: {
          title: 'Your turn: a house’s design heat loss',
          prompt: 'A house is held at 20 °C; its design night is −10 °C. Net walls 110 m² with U = 0.4. Roof 70 m² with U = 0.25. Windows 14 m² with U = 2.0. Volume 250 m³ leaking 0.8 air changes an hour (use 0.33). Ignore the floor. What is the design heat loss in watts?',
          answer: 4665,
          tolerance: 20,
          unit: 'W',
          hints: [
            'U × A: walls 110 × 0.4 = 44, roof 70 × 0.25 = 17.5, windows 14 × 2.0 = 28. Air: 250 × 0.8 × 0.33.',
            'Air = 66 W/K. Total = 44 + 17.5 + 28 + 66 = 155.5 W/K. ΔT = 30 K.',
          ],
          solution: 'Walls 44, roof 17.5, windows 28, air 250 × 0.8 × 0.33 = 66. Total 155.5 W/K. ΔT = 20 − (−10) = 30 K. Q = 155.5 × 30 = 4,665 W.',
          after: 'About 4.7 kW. And again the leaks are the biggest arrow, bigger than all the windows.',
        },
      },
      { say: 'Good. Now one more, on your own, using the number you just found. No worked example this time.' },
      {
        solve: {
          title: 'On your own: the balance point',
          prompt: 'The same house (U × A = 155.5 W/K, held at 20 °C) has 700 W of free gains from people, appliances and sun. Below what outdoor temperature must the heater run?',
          answer: 15.5,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'T_balance = T_in − gains ÷ U×A.',
            '700 ÷ 155.5 = 4.5 K. Subtract it from 20.',
          ],
          solution: 'Gains ÷ U×A = 700 ÷ 155.5 = 4.5 K. T_balance = 20 − 4.5 = 15.5 °C.',
          after: 'Right. Sealing leaks would lower U × A and push the balance point down, so the heater runs fewer hours.',
        },
      },
      { say: 'Check yourself: 4,665 W over 180 m² of floor is about 26 W per m² at design. Plausible. Always end with a check like that.' },
      {
        explain: {
          ask: 'In your own words: what is the balance-point temperature, and why does sealing air leaks lower it?',
          look: ['gains', 'U × A', 'heater', 'leaks'],
          model: 'It is the outdoor temperature where free gains exactly cover the heat loss, so the heater is off above it. Sealing leaks cuts U × A, so the same gains cover more degrees and the balance point falls.',
        },
      },
      { say: 'Next time we put a heat pump in this house and work out what it costs to run for a whole winter.' },
    ],
    recap: [
      'Work a heat loss as a sheet: one line a surface on net areas, one line for air (volume × air changes × 0.33), then times the design ΔT.',
      'The balance point is T_in − gains ÷ U×A: above it free gains do the heating. Degree days on a 65 °F base assume this.',
      'Catch the usual slips: windows counted twice, a missing line, ach confused with m³/h, and the sign of ΔT.',
      'End with a sanity check: a few tens of watts per square meter of floor at the design temperature.',
    ],
    words: [
      { term: 'design temperature', means: 'the cold outdoor temperature a heating system is sized for, set by local climate data' },
      { term: 'air changes per hour', means: 'how many times the house’s volume of air is replaced each hour (ACH)' },
      { term: 'balance-point temperature', means: 'the outdoor temperature at which free gains alone cover a building’s heat loss' },
      { term: 'net wall area', means: 'the wall area with the windows and doors taken out' },
    ],
    homework: {
      deed: 'Work a heat-loss sheet for a real house or flat',
      how: 'Pick your own home or one you know. Measure or estimate the net wall area, the roof, and every window with a tape measure. Use typical U-values (0.35 for an insulated wall, 2.8 for old double glazing, 1.6 for new). Look up your local winter design temperature online. Fill one line a surface, add the air line, total it, find the design load and the balance point, and run the sanity check. Keep the sheet.',
      link: 'https://www.energy.gov/energysaver/insulation',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'enrg302-6',
    title: 'Practice: a heat pump’s winter and its running cost',
    minutes: 14,
    goals: [
      'Explain why a heat pump’s COP and capacity both fall in cold weather',
      'Turn HSPF2 and SEER2 ratings into seasonal COP',
      'Compare a winter’s running cost for a heat pump and a gas furnace',
    ],
    steps: [
      {
        say: 'Last time you found a house’s load. Today you heat it with a heat pump for a whole winter, and price it against a gas furnace.',
        board: {
          title: 'Practice: A Heat Pump’s Winter',
          lines: [
            'COP falls as the outdoors gets colder',
            'Capacity falls too: the thermal balance point',
            'Seasonal COP from HSPF2',
            'Cost = heat ÷ COP × price',
          ],
        },
      },
      { say: 'You met the Carnot limit: the wider the gap between indoors and outdoors, the lower the COP. Real machines follow the same trend.' },
      { say: 'And a heat pump’s capacity, the heat it can deliver flat out, falls in the cold too, just as the house needs more. The two lines cross.' },
      {
        say: 'Where they cross is the heat pump’s thermal balance point. Below it, backup heat must make up the gap, often electric resistance strips.',
        board: {
          title: 'Two lines that cross',
          lines: [
            'House load rises as it gets colder',
            'Heat pump capacity falls as it gets colder',
            'They cross at the thermal balance point',
            'Below it: backup heat at COP 1',
            'Cold-climate models push the crossing lower',
          ],
        },
      },
      {
        check: {
          ask: 'On the coldest nights the backup strips come on. Why?',
          replies: ['The heat pump has broken', 'The heat pump’s capacity has fallen below the house’s load', 'The strips are cheaper to run', 'The thermostat is set wrong'],
          right: 1,
          why: 'Below the thermal balance point the heat pump cannot deliver as much heat as the house is losing, so backup supplies the rest. Strips run at a COP of 1, so they are costly.',
        },
      },
      { say: 'Come to the demonstration table. We have a small heat pump in a climate chamber, so we can make the outdoors as cold as we like.' },
      {
        lab: {
          title: 'A heat pump in the cold chamber',
          at: 0,
          intro: 'Here is the chamber. The outdoor coil sits inside it; the indoor coil heats a water tank we can meter. Let us run it at three temperatures.',
          steps: [
            {
              do: 'Set the chamber to 10 °C and read the meters',
              ask: 'It delivers 3.0 kW of heat for 0.75 kW of electricity. What is its COP?',
              replies: ['2.25', '4.0', '0.25'],
              right: 1,
              why: 'COP = heat delivered ÷ electricity in = 3.0 ÷ 0.75 = 4.0. Mild weather is where a heat pump shines.',
            },
            {
              do: 'Cool the chamber to −15 °C and read again',
              ask: 'Now it delivers 2.2 kW for 1.0 kW. What happened?',
              replies: ['COP fell to 2.2 and capacity fell too', 'COP rose', 'Nothing changed'],
              right: 0,
              why: 'COP is 2.2 ÷ 1.0 = 2.2, and the heat delivered fell from 3.0 to 2.2 kW. Colder air holds the heat at a lower temperature, so lifting it costs more work.',
            },
            {
              do: 'Watch the outdoor coil for ten minutes',
              see: 'Frost builds on the fins. Then the unit pauses heating and runs a short defrost cycle to melt it, and the water stops warming for a minute.',
            },
            {
              do: 'Compare with the backup strip in the tank',
              see: 'The 2 kW resistance element delivers exactly 2 kW of heat for 2 kW of electricity: a COP of 1, even at −15 °C.',
            },
          ],
          record: 'In your own words: why does the heat pump still beat the strip at −15 °C, and when would it stop beating it?',
          after: 'A COP of 2.2 still beats 1. That is why modern cold-climate heat pumps can heat a house through a real winter.',
        },
      },
      { say: 'You cannot measure every hour of a winter, so the U.S. rates heat pumps by a seasonal number. Since 2023 it is HSPF2 for heating.' },
      {
        say: 'HSPF2 is Btu of heat per watt-hour over a standard season, defrost and backup included. Divide by 3.412 to get a seasonal COP.',
        board: {
          title: 'Seasonal ratings (U.S., since 2023)',
          lines: [
            'HSPF2: heating, Btu per Wh over a season',
            'SEER2: cooling, Btu per Wh over a season',
            'Seasonal COP ≈ HSPF2 ÷ 3.412',
            'HSPF2 8.5 → COP ≈ 2.5',
            'Your climate shifts it: colder regions do worse',
          ],
        },
      },
      {
        check: {
          ask: 'A heat pump is rated HSPF2 7.5. Roughly what seasonal COP should you use?',
          replies: ['7.5', '25.6', '0.45', '2.2'],
          right: 3,
          why: 'Seasonal COP ≈ 7.5 ÷ 3.412 = 2.2. HSPF2 is in Btu per watt-hour, and one watt-hour is 3.412 Btu.',
        },
      },
      {
        say: 'Now the cost of a season. The house needs some heat. Each system turns a priced fuel into it with its own efficiency.',
        board: {
          title: 'A winter’s running cost',
          lines: [
            'Heat pump: heat ÷ seasonal COP × $ per kWh',
            'Gas furnace: heat ÷ AFUE, in therms, × $ per therm',
            '1 therm = 29.3 kWh (100,000 Btu)',
            'Use your own prices: they decide the winner',
          ],
        },
      },
      { say: 'The usual mistake is mixing units. A therm is 29.3 kilowatt-hours. Put both systems in kilowatt-hours of heat before you compare.' },
      { say: 'Prices are the other trap. Use the price you really pay per unit, including delivery charges, not just the headline energy rate on the bill.' },
      { pause: 'Any questions so far? Ratings and units trip up more estimates than the physics, so ask now.' },
      {
        solve: {
          title: 'A winter with a heat pump',
          prompt: 'A house needs 12,000 kWh of heat over a winter. Its heat pump has a seasonal COP of 2.8, and electricity costs $0.17 per kWh. What is the winter’s heating cost in dollars?',
          answer: 728.57,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Electricity used = heat ÷ COP = 12,000 ÷ 2.8.',
            'That is about 4,286 kWh. Multiply by $0.17.',
          ],
          solution: 'Electricity = 12,000 ÷ 2.8 = 4,285.7 kWh. Cost = 4,285.7 × $0.17 = $728.57.',
          after: 'About $729. Now price the same heat from gas, on your own.',
        },
      },
      {
        solve: {
          title: 'The same winter with a gas furnace',
          prompt: 'The same 12,000 kWh of heat comes from a 95% AFUE gas furnace, with gas at $1.50 a therm (1 therm = 29.3 kWh). What is the winter’s heating cost in dollars?',
          answer: 646.7,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Fuel needed = 12,000 ÷ 0.95 = 12,632 kWh. Turn it into therms.',
            '12,632 ÷ 29.3 = 431 therms. Multiply by $1.50.',
          ],
          solution: 'Fuel = 12,000 ÷ 0.95 = 12,631.6 kWh = 12,631.6 ÷ 29.3 = 431.1 therms. Cost = 431.1 × $1.50 = $646.7.',
          after: 'Here gas is cheaper, by about $80. With dearer gas, cheaper power or a better COP the answer flips. The prices decide.',
        },
      },
      { say: 'So the honest answer to “should I switch?” is “it depends on your prices and your climate,” followed by the numbers that show it.' },
      {
        note: {
          prompt: 'In your own words: how would you compare a heat pump and a gas furnace for a friend, and which three numbers would you ask for?',
          example: 'I would put both in kWh of heat. I need the seasonal COP (from HSPF2), the furnace AFUE, and the local prices for electricity and gas.',
        },
      },
      { say: 'Next time we recover heat that is normally thrown away, and size the exchanger to do it.' },
    ],
    recap: [
      'In the cold a heat pump’s COP and capacity both fall; where capacity meets the load is the thermal balance point, and backup heat runs below it.',
      'U.S. seasonal ratings since 2023 are HSPF2 for heating and SEER2 for cooling; seasonal COP ≈ HSPF2 ÷ 3.412.',
      'Winter cost: heat ÷ seasonal COP × electricity price, against heat ÷ AFUE in therms × gas price. 1 therm = 29.3 kWh.',
      'Local prices and climate decide which is cheaper, so show the numbers rather than a rule of thumb.',
    ],
    words: [
      { term: 'thermal balance point', means: 'the outdoor temperature at which a heat pump’s capacity just meets the house’s load' },
      { term: 'HSPF2', means: 'a U.S. seasonal heating rating for heat pumps, in Btu of heat per watt-hour' },
      { term: 'SEER2', means: 'a U.S. seasonal cooling rating, in Btu of cooling per watt-hour' },
      { term: 'AFUE', means: 'annual fuel utilization efficiency: the share of a furnace’s fuel that becomes useful heat' },
      { term: 'defrost cycle', means: 'a short pause in which a heat pump melts frost off its outdoor coil' },
    ],
    homework: {
      deed: 'Price a winter of heat pump against furnace with your local rates',
      how: 'Find your local electricity price per kWh and gas price per therm on a utility bill or your utility’s rate page. Take 12,000 kWh of heat (or your own estimate from lesson 5). Price it with a heat pump of seasonal COP 2.5 and with a 95% gas furnace. Then find the electricity price at which the two cost the same. Write the result in three sentences.',
      link: 'https://www.energy.gov/energysaver/heat-pump-systems',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'enrg302-7',
    title: 'Practice: recovering heat from exhaust air',
    minutes: 13,
    goals: [
      'Size the heat a ventilation heat-recovery unit saves with effectiveness',
      'Find the temperature of the air it supplies to the rooms',
      'Spot an impossible exchanger claim and the costs that eat into savings',
    ],
    steps: [
      {
        say: 'Houses and buildings must be ventilated, and that air must be heated. Today you practice recovering that heat with an exchanger.',
        board: {
          title: 'Practice: Heat Recovery',
          lines: [
            'Stale warm air out, fresh cold air in',
            'An exchanger passes heat between them',
            'Q = ε × C_min × (T_hot,in − T_cold,in)',
            'HRV: heat only · ERV: heat and moisture',
          ],
        },
      },
      { say: 'You met effectiveness in lesson three: how much of the largest possible heat transfer an exchanger achieves. Now we use it on real units.' },
      { say: 'A heat-recovery ventilator, an HRV, is a box where the outgoing and incoming airstreams pass each other in thin channels, never mixing.' },
      {
        say: 'A worked example. A house ventilates 150 m³ of air an hour, kept at 21 °C. Outdoors is 0 °C. The HRV’s effectiveness is 0.75.',
        board: {
          title: 'Worked example: an HRV',
          lines: [
            'C = 150 m³/h × 0.33 = 49.5 W/K (both streams equal)',
            'Most possible: 49.5 × (21 − 0) = 1,040 W',
            'Recovered: 0.75 × 1,040 = 780 W',
            'Supply air: 0 + 0.75 × 21 = 15.8 °C',
            'Fans use about 40 W: net saving ≈ 740 W',
          ],
        },
      },
      { say: 'The fresh air arrives at nearly 16 °C instead of 0 °C. The heater only lifts it the last five degrees. That is the whole trick.' },
      { say: 'Over a cold month the saving adds up. 740 W for 720 hours is about 530 kWh of heat the furnace or heat pump never has to make.' },
      {
        check: {
          ask: 'When the two streams have different flows, which one sets C_min?',
          replies: ['The stream with the smaller flow × heat capacity', 'The hotter stream, always', 'The colder stream, always', 'The stream with the bigger flow'],
          right: 0,
          why: 'C = flow × specific heat. The stream with the smaller C changes temperature most and limits how much heat can move. Using C_max overstates the savings.',
        },
      },
      {
        say: 'An ERV, an energy-recovery ventilator, also moves some moisture. It suits humid summers and very dry winters. The heat sums are the same.',
        board: {
          title: 'Where heat recovery pays',
          lines: [
            'Tight houses that need mechanical ventilation',
            'Cold climates: a large ΔT, many hours',
            'Kitchens, labs, gyms: lots of exhaust air',
            'Industry: hot exhaust, flue gas, process water',
          ],
        },
      },
      {
        say: 'Now the mistakes. These are the ones a checker looks for in a heat-recovery estimate.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Using C_max instead of C_min',
            'Forgetting the fans’ own electricity',
            'Claiming hours the unit does not run',
            'A cold stream leaving hotter than the hot inlet',
            'Ignoring frost in very cold air',
          ],
        },
      },
      {
        check: {
          ask: 'A vendor says its unit takes in 5 °C air and supplies it at 23 °C, using 20 °C room air to heat it. What do you say?',
          replies: ['Impressive: buy it', 'It is impossible: the fresh air cannot exceed 20 °C without added heat', 'It must be an ERV', 'It works only in summer'],
          right: 1,
          why: 'Heat flows only from hot to cold. A passive exchanger cannot warm the fresh air above the warm stream’s inlet, 20 °C. The claim needs a heater or is wrong.',
        },
      },
      { say: 'In very cold air the outgoing stream can freeze in the core. Units defrost or preheat, which costs some energy. Check the maker’s data.' },
      { say: 'In the U.S., independent HRV and ERV ratings are listed by the Home Ventilating Institute. Use the rated effectiveness, not the brochure’s best case.' },
      { pause: 'Any questions so far? You work two on your own next.' },
      {
        solve: {
          title: 'Your turn: heat an HRV recovers',
          prompt: 'A house ventilates 120 m³ of air an hour. Indoors is 20 °C and outdoors is −5 °C. Its HRV has an effectiveness of 0.7 and equal flows. Using 0.33 W per m³/h per K, how many watts of heat does it recover?',
          answer: 693,
          tolerance: 3,
          unit: 'W',
          hints: [
            'C = 120 × 0.33 = 39.6 W/K. The largest temperature difference is 20 − (−5) = 25 K.',
            'Q = 0.7 × 39.6 × 25.',
          ],
          solution: 'C = 120 × 0.33 = 39.6 W/K. ΔT_max = 25 K. Q_max = 39.6 × 25 = 990 W. Q = 0.7 × 990 = 693 W.',
          after: 'Right: nearly 700 W, all day long, on a cold day.',
        },
      },
      {
        solve: {
          title: 'On your own: the supply air temperature',
          prompt: 'For the same HRV (effectiveness 0.7, equal flows, 20 °C indoors, −5 °C outdoors), at what temperature does the fresh air reach the rooms?',
          answer: 12.5,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'With equal flows, the fresh air rises by ε × (T_in − T_out).',
            '0.7 × 25 = 17.5 K above −5 °C.',
          ],
          solution: 'Rise = 0.7 × (20 − (−5)) = 17.5 K. Supply = −5 + 17.5 = 12.5 °C.',
          after: 'Good. Check it: 12.5 is between −5 and 20, as it must be.',
        },
      },
      { say: 'Always end with that range check. Every outlet temperature must lie between the two inlet temperatures. If not, a number is wrong.' },
      {
        explain: {
          ask: 'In your own words: how does an HRV save heating energy, and what must you subtract from its savings?',
          look: ['exhaust', 'fresh air', 'effectiveness', 'fans'],
          model: 'It passes heat from the warm air going out to the cold fresh air coming in, so the heater has less to do. Savings are ε × C_min × ΔT, less the fans’ electricity and any defrost.',
        },
      },
      { say: 'Next time we put fixes together and check that their combined savings are honest, and worth their cost over their whole life.' },
    ],
    recap: [
      'Heat recovered = ε × C_min × (T_hot,in − T_cold,in); for air, C ≈ m³ per hour × 0.33 W/K.',
      'With equal flows, the fresh air is warmed by ε × (T_in − T_out). HRVs move heat; ERVs move heat and some moisture.',
      'Subtract the fans and any defrost, count only real running hours, and use C_min, never C_max.',
      'Range check: every outlet temperature lies between the two inlets, or the claim is wrong.',
    ],
    words: [
      { term: 'HRV', means: 'heat-recovery ventilator: an exchanger that warms incoming fresh air with outgoing stale air' },
      { term: 'ERV', means: 'energy-recovery ventilator: like an HRV, but it also passes some moisture between the streams' },
      { term: 'C_min', means: 'the smaller of the two streams’ flow × specific heat; it limits the heat an exchanger can move' },
      { term: 'mechanical ventilation', means: 'fresh air supplied and stale air removed by fans rather than by leaks' },
    ],
    homework: {
      deed: 'Estimate the heat your home’s ventilation throws away',
      how: 'Find how your home is ventilated: bathroom and kitchen fans, an HRV or ERV, or just leaks and windows. Look up a fan’s flow on its label or the maker’s page (often in cfm; 1 cfm ≈ 1.7 m³/h). Estimate how many hours a day it runs. Work out the heat it exhausts on a cold day, and what a 0.7-effective HRV would save. Write the sheet and a range check.',
      link: 'https://www.energy.gov/energysaver/whole-house-ventilation',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'enrg302-8',
    title: 'Practice: combining fixes and valuing them over a life',
    minutes: 13,
    goals: [
      'Combine the savings of fixes that interact without double counting',
      'Value a fix over its life with net present value and the savings-to-investment ratio',
      'Check a savings estimate against what the bills can possibly give',
    ],
    steps: [
      {
        say: 'An audit rarely recommends one fix. It recommends a package. Today you practice adding fixes up honestly and valuing them properly.',
        board: {
          title: 'Practice: Packages & Lifetime Value',
          lines: [
            'Fixes interact: savings do not simply add',
            'Combine by what each leaves behind',
            'Value over the life: NPV and SIR',
            'Check against the bills',
          ],
        },
      },
      { say: 'Say insulation cuts heating by 20 percent and a thermostat setback by 10 percent. Together, is it 30 percent? No.' },
      {
        say: 'The setback saves 10 percent of what is left after the insulation. Multiply what each fix leaves, then subtract from one.',
        board: {
          title: 'Combining interacting fixes',
          lines: [
            'Insulation leaves 80%; setback leaves 90% of that',
            'Left: 0.80 × 0.90 = 0.72',
            'Combined saving: 1 − 0.72 = 28%, not 30%',
            'Order matters for each fix’s share, not the total',
            'Cut the load first, then size the equipment',
          ],
        },
      },
      { say: 'The gap grows with more fixes. Add five 20 percent fixes and you would claim 100 percent. Multiply, and it is 67 percent. Much more honest.' },
      {
        check: {
          ask: 'Two fixes each save 50 percent of heating on their own. What do they save together?',
          replies: ['100 percent', '25 percent', '50 percent', '75 percent'],
          right: 3,
          why: 'Each leaves half: 0.5 × 0.5 = 0.25 is left, so together they save 1 − 0.25 = 75 percent. Adding them would claim the house needs no heat.',
        },
      },
      { say: 'Next, value. Simple payback ignores everything after payback and the fact that a dollar later is worth less than a dollar now.' },
      {
        say: 'Net present value fixes both. Bring each year’s saving back to today with a discount rate, add them, and subtract the cost.',
        board: {
          title: 'Net present value of a fix',
          lines: [
            'PV of a steady saving A for n years at rate i:',
            'PV = A × (1 − (1 + i)^−n) ÷ i',
            'NPV = PV − installed cost: worth doing if > 0',
            'SIR = PV ÷ cost: worth doing if > 1',
            'Use the fix’s real life, not a hopeful one',
          ],
        },
      },
      { say: 'The savings-to-investment ratio, SIR, is used by many U.S. weatherization and federal programs to decide which fixes qualify.' },
      { say: 'Pick the discount rate with the owner: what their money could earn elsewhere, or what their loan costs. Three to eight percent is common.' },
      {
        check: {
          ask: 'A fix has an SIR of 0.8. What does that mean?',
          replies: ['It returns 80 percent more than it costs', 'Over its life it returns less than it costs', 'It pays back in 0.8 years', 'It saves 80 percent of the energy'],
          right: 1,
          why: 'SIR = present value of savings ÷ cost. Below 1, the discounted lifetime savings do not cover the cost. On money alone it is not worth doing.',
        },
      },
      {
        say: 'Last, the sanity check against the bills. A package cannot save more than the end use costs. Here is what to look for.',
        board: {
          title: 'Check against the bills',
          lines: [
            'Heating savings ≤ the heating part of the bills',
            'Heating part ≈ winter bills − baseload months',
            'Over 50% from one package? Look again',
            'State your assumptions in writing',
          ],
        },
      },
      { say: 'If you claim $900 a year from heating fixes, and the house spends $700 a year on heat, something is double counted. Find it before the client does.' },
      { pause: 'Any questions so far? Two problems next, one combining fixes and one valuing a fix.' },
      {
        solve: {
          title: 'Your turn: three fixes together',
          prompt: 'Three fixes would cut a house’s heating by 25%, 15% and 10% if each were done alone. What percent do they save together?',
          answer: 42.6,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Each leaves a share: 0.75, 0.85 and 0.90. Multiply them.',
            '0.75 × 0.85 × 0.90 = 0.574. Subtract from 1.',
          ],
          solution: 'Left = 0.75 × 0.85 × 0.90 = 0.57375. Combined saving = 1 − 0.57375 = 0.426, or 42.6%. Adding them would have claimed 50%.',
          after: 'Right: 42.6, not 50. Seven points of honesty.',
        },
      },
      {
        solve: {
          title: 'On your own: the NPV of a fix',
          prompt: 'A heat-recovery unit costs $3,000 installed and saves $400 a year for 15 years. At a 5% discount rate, what is its net present value? Use PV = A × (1 − 1.05^−15) ÷ 0.05.',
          answer: 1152,
          tolerance: 6,
          unit: 'dollars',
          hints: [
            '1.05^15 = 2.079, so 1.05^−15 = 0.481. The factor is (1 − 0.481) ÷ 0.05 = 10.38.',
            'PV = 400 × 10.38 = $4,152. Subtract the $3,000 cost.',
          ],
          solution: 'Factor = (1 − 0.4810) ÷ 0.05 = 10.380. PV = 400 × 10.380 = $4,152. NPV = 4,152 − 3,000 = $1,152. SIR = 4,152 ÷ 3,000 = 1.38.',
          after: 'Positive NPV, SIR 1.38: worth doing, though its simple payback of 7.5 years looked slow.',
        },
      },
      { say: 'Check it: undiscounted, 15 × $400 is $6,000. The present value must be less than that and more than the cost if NPV is positive. It is.' },
      {
        note: {
          prompt: 'In your own words: why must you multiply, not add, the savings of fixes that interact? Give an example from a home.',
          example: 'Each fix saves a share of what is left. If insulation cuts the load, a better furnace then saves a share of a smaller load, so adding would count savings twice.',
        },
      },
      { say: 'That ends practice. In unit three you take these tools to real jobs: a homeowner, a factory, an office building and a written report.' },
    ],
    recap: [
      'Interacting fixes combine as 1 − (product of what each leaves). Adding their percentages double counts.',
      'NPV = A × (1 − (1 + i)^−n) ÷ i − cost; SIR = present value ÷ cost. Worth doing on money when NPV > 0 and SIR > 1.',
      'Simple payback ignores savings after payback and the time value of money; NPV and SIR do not.',
      'Check every package against the bills: savings can never exceed what the end use costs.',
    ],
    words: [
      { term: 'interactive effects', means: 'the way one fix changes the savings another can make' },
      { term: 'discount rate', means: 'the yearly rate used to value future money less than money today' },
      { term: 'net present value', means: 'the value today of all future savings, less the cost (NPV)' },
      { term: 'savings-to-investment ratio', means: 'present value of savings divided by cost (SIR); above 1 is worth doing' },
      { term: 'measure life', means: 'how many years a fix keeps saving before it wears out' },
    ],
    homework: {
      deed: 'Value three home fixes with NPV and SIR in a spreadsheet',
      how: 'Open a free spreadsheet (Google Sheets or similar). Take three fixes from your lesson 4 or 5 work, each with a cost, a yearly saving and a life (LEDs 10+ years, weatherstripping about 5, insulation 30). Use =PV(5%, life, -saving) for each present value, then NPV and SIR. Combine their percent savings by multiplying. Rank them and save the sheet.',
    },
  },

  // ═════════════════════════ Unit 3 · On the Job ═════════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'enrg302-9',
    title: 'On the job: a homeowner’s heat pump quotes',
    minutes: 14,
    goals: [
      'Explain why a heat pump is sized by a Manual J load calculation, not a rule of thumb',
      'Convert a heating load between kilowatts, Btu per hour and tons',
      'Write a clear, honest email that helps a homeowner choose between quotes',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is done for pay. Today’s client is a homeowner, Dana, with two quotes for a heat pump that disagree.',
        board: {
          title: 'On the Job: Two Quotes',
          lines: [
            'Quote A: 4 tons, “1 ton per 500 square feet”',
            'Quote B: 2.5 tons, from a Manual J load calculation',
            'Dana asks you which to trust, and why',
            'Your product: a short, clear email',
          ],
        },
      },
      { say: 'In the U.S. cooling and heat pump capacity is sold in tons. One ton is 12,000 Btu per hour, about 3.5 kW. It began as the ice melted in a day.' },
      {
        say: 'Here are the conversions you will use on every residential job. Keep them on a card.',
        board: {
          title: 'Units of the trade',
          lines: [
            '1 kW = 3,412 Btu per hour',
            '1 ton = 12,000 Btu per hour = 3.517 kW',
            '1 therm = 100,000 Btu = 29.3 kWh',
            'House load 8.8 kW = 30,000 Btu/h = 2.5 tons',
          ],
        },
      },
      {
        check: {
          ask: 'A Manual J calculation gives a design heating load of 42,000 Btu per hour. How many tons is that?',
          replies: ['3.5 tons', '4.2 tons', '12 tons', '0.35 tons'],
          right: 0,
          why: 'Tons = Btu per hour ÷ 12,000 = 42,000 ÷ 12,000 = 3.5 tons. That is about 12.3 kW.',
        },
      },
      { say: 'Manual J is the ACCA standard for residential loads. It is the room-by-room version of your lesson five sheet, with local design temperatures.' },
      {
        say: 'ACCA’s set of manuals runs in order: the load, then the equipment that fits it, then the ducts that carry it.',
        board: {
          title: 'The ACCA manuals',
          lines: [
            'Manual J: the heating and cooling loads',
            'Manual S: pick equipment that matches the load',
            'Manual D: size the ducts for the airflow',
            'Many U.S. codes and rebate programs require them',
          ],
        },
      },
      { say: 'Rules of thumb ignore insulation, windows, leaks and climate. A well-sealed house can need half what the rule says. Quote A is the guess.' },
      {
        say: 'Oversizing is not harmless. A unit too big for its house short-cycles, and that hurts comfort, efficiency and the equipment.',
        board: {
          title: 'Why oversizing hurts',
          lines: [
            'Short cycles: on, off, on, off',
            'Poor dehumidifying in summer: clammy rooms',
            'Lower efficiency and more wear',
            'A bigger, dearer unit, maybe bigger ducts',
          ],
        },
      },
      {
        check: {
          ask: 'Why does an oversized air conditioner leave a house feeling clammy?',
          replies: ['It runs too long', 'It cools the air so fast it shuts off before removing much moisture', 'It adds moisture', 'Its refrigerant is wrong'],
          right: 1,
          why: 'Moisture is pulled out on a cold coil over a run of several minutes. Short bursts drop the temperature and stop before much water condenses, so rooms feel cool and damp.',
        },
      },
      { say: 'Two more things Dana should hear. The install must be by a licensed contractor with a permit, and refrigerant handled by an EPA 608 certified tech.' },
      { say: 'Since 2025, new U.S. systems use lower-warming refrigerants such as R-454B or R-32. They are mildly flammable, so installers follow new safety rules.' },
      { say: 'Rebates and tax credits change often. Do not promise a number. Send Dana to her utility, her state energy office and energy.gov to check this year’s.' },
      { say: 'Your role is honest adviser. You are not selling either quote. If you were connected to a contractor, you would say so in the first line.' },
      { pause: 'Any questions so far? Next you check the load in tons, then write to Dana.' },
      {
        solve: {
          title: 'The load in tons',
          prompt: 'Your own load sheet for Dana’s house gives a design heating load of 8.8 kW. Using 1 ton = 3.517 kW, how many tons is that?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'tons',
          hints: [
            'Tons = kW ÷ 3.517.',
            '8.8 ÷ 3.517 is a little over 2.5.',
          ],
          solution: 'Tons = 8.8 ÷ 3.517 = 2.50 tons, or 8.8 × 3,412 = 30,000 Btu per hour ÷ 12,000.',
          after: 'Your sheet agrees with Quote B. That is your evidence for the email.',
        },
      },
      { say: 'Now write to Dana. Lead with the answer, give the reason in plain words, and end with what she should do next. No jargon she has to look up.' },
      {
        code: {
          title: 'Email Dana about the two quotes',
          kind: 'write',
          prompt: 'Write Dana a short email (80 to 160 words) recommending one quote. Say why in plain words, mention oversizing, and tell her what to check before she signs.',
          starter: 'Go with B.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Recommends a quote', uses: 'quote B|second quote|Quote B', flags: 'i' },
            { name: 'Mentions Manual J or a load calculation', uses: 'Manual J|load calculation', flags: 'i' },
            { name: 'Explains oversizing', uses: 'oversiz|too big|short.cycl', flags: 'i' },
            { name: 'Names something to check before signing', uses: 'permit|licens|rebate|warrant', flags: 'i' },
          ],
          hints: [
            'Open with your recommendation in one sentence, then the reason: a Manual J load calculation fits the house; the rule of thumb does not.',
            'Then one sentence on why a too-big unit short-cycles and leaves rooms clammy, and a closing list: permit, licensed installer, rebates.',
          ],
          solution: 'Hi Dana,\n\nI recommend Quote B, the 2.5-ton heat pump. It is based on a Manual J load calculation, which works out your house room by room. My own estimate came to the same size. Quote A uses a rule of thumb of one ton per 500 square feet, which ignores your insulation and new windows.\n\nA unit that is too big is not safer. It short-cycles, wears faster and leaves rooms clammy in summer.\n\nBefore you sign, ask for a copy of the Manual J, confirm the installer is licensed and pulls a permit, and check your utility and energy.gov for current rebates.\n\nBest,\nAlex',
          review: 'Look for a clear recommendation up front, a plain reason based on the load calculation, the cost of oversizing, and concrete checks. No promised rebate amounts, no jargon left unexplained.',
          after: 'Clear, honest and useful. That is the email a client forwards to her family.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a bigger heat pump not a safer choice, and how would you explain that to a worried homeowner?',
          example: 'A too-big unit runs in short bursts, so it wastes energy, wears out and leaves the air damp. The right size runs longer, steadier and costs less.',
        },
      },
    ],
    recap: [
      'Size heating and cooling with a Manual J load calculation, then Manual S for equipment and Manual D for ducts; rules of thumb ignore the house.',
      '1 ton = 12,000 Btu/h = 3.517 kW; 1 kW = 3,412 Btu/h. Oversized units short-cycle, dehumidify poorly and cost more.',
      'Installs need a licensed contractor and a permit; refrigerant work needs EPA 608 certification. Newer refrigerants are mildly flammable.',
      'Do not promise rebates: send the client to her utility, state and energy.gov, and disclose any tie to a seller.',
    ],
    words: [
      { term: 'Manual J', means: 'the ACCA standard method for calculating a home’s heating and cooling loads' },
      { term: 'ton', means: 'a unit of cooling or heat pump capacity: 12,000 Btu per hour, about 3.5 kW' },
      { term: 'short cycling', means: 'a system switching on and off in short bursts, usually because it is oversized' },
      { term: 'EPA 608 certification', means: 'the U.S. certification required to buy and handle refrigerants' },
      { term: 'A2L refrigerant', means: 'a lower-warming refrigerant that is mildly flammable, such as R-32 or R-454B' },
    ],
    homework: {
      deed: 'Read the nameplate of a heat pump, AC or furnace and convert it',
      how: 'Find the outdoor unit, window unit or furnace at your home or a friend’s (with permission). Do not open any panels. Photograph the nameplate and find the model number. Look up its capacity in Btu per hour, then convert it to tons and kW. Compare with your lesson 5 load sheet and write two sentences: oversized, about right, or small?',
      link: 'https://www.energystar.gov/products/heat_pumps_air_source',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'enrg302-10',
    title: 'On the job: finding waste heat at a plant',
    minutes: 14,
    goals: [
      'Walk a plant safely and know where its energy is usually wasted',
      'Price compressed-air leaks and the heat a stack economizer can recover',
      'Measure an engine’s waste heat and explain combined heat and power',
    ],
    steps: [
      {
        say: 'Today’s client is a plant manager. Her gas and power bills rose, and she asks you to find the waste. This is an industrial assessment.',
        board: {
          title: 'On the Job: A Plant Walk-Through',
          lines: [
            'Safety first: escort, PPE, hands off controls',
            'Compressed air: leaks and pressure',
            'Boilers: stack temperature and economizers',
            'Engines and process heat: recover what leaves',
          ],
        },
      },
      { say: 'In a plant you are a visitor. Follow the site’s orientation, wear the PPE it asks for, and stay with your escort. Never touch a running control.' },
      { say: 'If a machine must be opened or measured inside, the site does it under lockout/tagout, OSHA’s rule 1910.147. You do not lock out their equipment.' },
      {
        say: 'Your tools are cheap and mostly hand-held. You carry them in, record, and take nothing apart.',
        board: {
          title: 'The assessor’s kit',
          lines: [
            'Infrared thermometer and thermal camera',
            'Ultrasonic leak detector for compressed air',
            'Clamp-on power meter, used by a qualified electrician',
            'Flue-gas analyzer, used by the boiler operator',
            'Data loggers and a camera',
          ],
        },
      },
      { say: 'First stop is often compressed air. It is one of the dearest forms of energy in a plant: most of a compressor’s power ends up as heat.' },
      { say: 'Another common fix: plant air pressure is often set higher than any tool needs. Extra pressure costs power and pushes more air out of every leak.' },
      {
        say: 'Find leaks with an ultrasonic detector and tag each one. U.S. Department of Energy guidance says leaks are often 20 to 30 percent of output.',
      },
      {
        check: {
          ask: 'Why do you use an ultrasonic detector rather than your ears to find compressed-air leaks?',
          replies: ['Leaks are silent', 'Leaks are too hot to touch', 'Small leaks are lost in plant noise, but their high-pitched hiss shows up on ultrasound', 'It is required by law'],
          right: 2,
          why: 'A small leak makes a hiss above the range of hearing that is drowned out on a busy floor. The detector picks out that ultrasound and points to the leak.',
        },
      },
      {
        say: 'Next the boiler. Hot flue gas leaving the stack is energy thrown away. An economizer is a heat exchanger that preheats the feedwater with it.',
        board: {
          title: 'A stack economizer',
          lines: [
            'Flue gas leaves at 200 °C; economizer cools it to 120 °C',
            'Q = ṁ c ΔT = 2 kg/s × 1.1 kJ/kg·K × 80 K = 176 kW',
            'That heat goes into the water the boiler must heat',
            'Do not cool so far that acid condenses in a plain unit',
          ],
        },
      },
      { say: 'That last line matters. Flue gas holds water and, from some fuels, sulfur. Below its dew point it condenses and corrodes a plain steel economizer.' },
      {
        check: {
          ask: 'An economizer recovers 176 kW of heat. Why does the boiler save more than 176 kW of fuel?',
          replies: ['Because the economizer burns fuel too', 'Making that heat in the boiler would have taken more than 176 kW of fuel', 'It does not: it saves exactly 176 kW', 'Because flue gas is lighter than water'],
          right: 1,
          why: 'An 80 percent boiler burns 1 ÷ 0.8 = 1.25 units of fuel for each unit of heat. Heat recovered replaces that fuel, so fuel saved = heat recovered ÷ efficiency.',
        },
      },
      { say: 'Come over to the engine stand. Engines are the other big source: of the fuel that goes in, only about a third leaves as shaft power.' },
      {
        lab: {
          title: 'Measuring an engine’s waste heat',
          at: 1,
          intro: 'The engine is running steadily on the dynamometer. Fuel in is metered at 100 kW, and the dyno reads 30 kW of shaft power. Where does the rest go?',
          steps: [
            {
              do: 'Read the coolant flow and temperatures',
              ask: 'Coolant flows at 0.6 kg/s and warms by 12 K across the engine (c = 4.2 kJ/kg·K). How much heat does it carry?',
              replies: ['About 30 kW', 'About 3 kW', 'About 300 kW'],
              right: 0,
              why: 'Q = ṁ c ΔT = 0.6 × 4.2 × 12 = 30.2 kW. About as much heat leaves in the coolant as leaves as shaft power.',
            },
            {
              do: 'Point the infrared thermometer at the exhaust pipe',
              see: 'The bare pipe reads over 400 °C near the manifold. The exhaust is carrying roughly another 30 kW, the hottest heat of all.',
            },
            {
              do: 'Open the valve to the exhaust heat exchanger',
              see: 'Exhaust leaving the exchanger drops to about 150 °C, and its water loop picks up about 15 kW. The shaft power on the dyno does not change.',
            },
            {
              do: 'Add up the useful outputs',
              ask: 'With 30 kW of shaft power and about 45 kW of heat recovered, what is the total efficiency?',
              replies: ['30%', '45%', '75%'],
              right: 2,
              why: 'Useful output = 30 + 45 = 75 kW from 100 kW of fuel, so 75%. Combined heat and power plants reach 65 to 80 percent this way.',
            },
          ],
          record: 'In your own words: why is the exhaust worth more as heat than the coolant, even if they carry similar power?',
          after: 'That is combined heat and power. A plant that needs both power and steady heat can use about two and a half times as much of its fuel.',
        },
      },
      { say: 'A recovery only pays if someone needs the heat at the same time, at a usable temperature. Always ask what the heat would be used for.' },
      {
        say: 'Then tell the manager in her terms. Each finding becomes one line she can act on: what, where, how much a year, and who fixes it.',
        board: {
          title: 'Findings in her terms',
          lines: [
            'Leaks: tag list, $ a year, maintenance crew',
            'Boiler stack: economizer, $ a year, quote needed',
            'Engine heat: CHP study, a larger project',
            'Quick wins first, capital projects after',
          ],
        },
      },
      { pause: 'Any questions so far? Two problems next: the price of the leaks, and the economizer’s value.' },
      {
        solve: {
          title: 'The yearly cost of leaks',
          prompt: 'You find that leaks waste 15 kW of the compressor’s electrical input. The compressor runs 6,000 hours a year and power costs $0.12 per kWh. What do the leaks cost a year, in dollars?',
          answer: 10800,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            'Energy wasted = 15 kW × 6,000 h.',
            '90,000 kWh × $0.12.',
          ],
          solution: 'Energy = 15 × 6,000 = 90,000 kWh. Cost = 90,000 × $0.12 = $10,800 a year.',
          after: 'Over ten thousand dollars a year, fixed mostly with fittings, tape and a repair routine. That is why leaks come first.',
        },
      },
      {
        solve: {
          title: 'Gas saved by the economizer',
          prompt: 'The economizer recovers 176 kW while the boiler runs 5,000 hours a year. The boiler is 80% efficient and gas costs $0.03 per kWh of fuel. How many dollars of gas does it save a year?',
          answer: 33000,
          tolerance: 50,
          unit: 'dollars',
          hints: [
            'Heat recovered = 176 × 5,000 kWh. The boiler would have burned more fuel than that to make it: divide by 0.8.',
            '880,000 ÷ 0.8 = 1,100,000 kWh of fuel. Times $0.03.',
          ],
          solution: 'Heat = 176 × 5,000 = 880,000 kWh. Fuel avoided = 880,000 ÷ 0.8 = 1,100,000 kWh. Savings = 1,100,000 × $0.03 = $33,000 a year.',
          after: 'Thirty-three thousand a year. Dividing by the boiler’s efficiency is the step people forget.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what would you look for first on a plant walk-through, and what keeps you safe while you do it?',
          look: ['compressed air', 'stack', 'escort', 'lockout'],
          model: 'Compressed-air leaks, hot flue gas, hot exhaust and uninsulated hot surfaces. I follow the site’s orientation and PPE, stay with my escort, touch no controls, and leave any opening of equipment to them under lockout/tagout.',
        },
      },
    ],
    recap: [
      'On a plant floor: the site’s orientation, PPE and escort; hands off controls; any opening of equipment is theirs under lockout/tagout.',
      'Compressed-air leaks are often 20–30% of output; find them with an ultrasonic detector. Cost = wasted kW × hours × price.',
      'A stack economizer recovers Q = ṁ c ΔT from flue gas; fuel saved = heat ÷ boiler efficiency. Avoid acid condensing in plain steel.',
      'An engine turns about a third of its fuel into shaft power; recovering its coolant and exhaust heat (CHP) can reach 65–80%.',
    ],
    words: [
      { term: 'lockout/tagout', means: 'the OSHA procedure that isolates and locks a machine’s energy before anyone works on it' },
      { term: 'economizer', means: 'a heat exchanger that preheats a boiler’s feedwater with its flue gas' },
      { term: 'combined heat and power', means: 'generating electricity and using the engine’s or turbine’s waste heat (CHP)' },
      { term: 'dew point', means: 'the temperature at which vapor in a gas begins to condense' },
      { term: 'ultrasonic leak detector', means: 'a tool that hears the high-pitched hiss of gas leaks above human hearing' },
    ],
    homework: {
      deed: 'Find three hot surfaces that waste heat around your home',
      how: 'Walk your home and look for heat leaving where it is not wanted: a warm water heater tank, bare hot-water pipes, a fridge’s coils, a laptop charger, a dryer vent. Do not open any appliance or touch anything hot; use your hand near, not on, a surface. List three, guess what each wastes, and how it could be recovered or cut.',
      link: 'https://www.energy.gov/eere/iedo/compressed-air-systems',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'enrg302-11',
    title: 'On the job: benchmarking an office building',
    minutes: 13,
    goals: [
      'Calculate a building’s energy use intensity from a year of bills',
      'Use ENERGY STAR Portfolio Manager and the ASHRAE 211 audit levels as the trade does',
      'Find wasted energy in a building’s night-time baseload',
    ],
    steps: [
      {
        say: 'Today’s client owns a 50,000 square foot office building. Her city requires her to benchmark it, and she wants to know why it scored low.',
        board: {
          title: 'On the Job: Benchmarking',
          lines: [
            'Step 1: a year of bills into Portfolio Manager',
            'Step 2: energy use intensity and a score',
            'Step 3: an audit to ASHRAE Standard 211',
            'Step 4: the interval data at night',
          ],
        },
      },
      { say: 'Many U.S. cities and some states have benchmarking laws for larger buildings. Owners report a year of energy, and the results are often made public.' },
      { say: 'The tool almost everyone uses is ENERGY STAR Portfolio Manager, free from the EPA. You enter the bills, the floor area and how the building is used.' },
      {
        say: 'Its first number is energy use intensity, EUI: all the energy in a year divided by the floor area. Every fuel is put in the same units first.',
        board: {
          title: 'Energy use intensity (EUI)',
          lines: [
            'EUI = total energy ÷ floor area, kBtu per ft² a year',
            'Electricity: kWh × 3.412 = kBtu',
            'Natural gas: therms × 100 = kBtu',
            'Lower EUI = less energy for the same space',
          ],
        },
      },
      {
        check: {
          ask: 'A building uses 300,000 kWh of electricity and no gas a year, on 20,000 ft². What is its site EUI?',
          replies: ['15 kBtu/ft²', '51.2 kBtu/ft²', '1,024 kBtu/ft²', '3.4 kBtu/ft²'],
          right: 1,
          why: '300,000 × 3.412 = 1,023,600 kBtu. ÷ 20,000 ft² = 51.2 kBtu/ft² a year. The 15 answer forgot to turn kWh into kBtu.',
        },
      },
      {
        say: 'Portfolio Manager also gives a score from 1 to 100, against similar buildings in the U.S. Fifty is the median; 75 or more can earn certification.',
        board: {
          title: 'The ENERGY STAR score',
          lines: [
            '1 to 100, adjusted for climate and use',
            '50 = the median of similar U.S. buildings',
            '75 or higher: eligible for ENERGY STAR certification',
            'It uses source energy: the fuel burned upstream too',
          ],
        },
      },
      { say: 'Source energy counts the fuel burned at the plant to make the building’s electricity. It keeps an all-electric building and a gas one comparable.' },
      {
        check: {
          ask: 'The building scores 38. What does that tell the owner?',
          replies: ['It uses 38 kBtu per square foot', 'It is in the top 38 percent', 'It uses more energy than most similar U.S. buildings', 'It is certified'],
          right: 2,
          why: 'Fifty is the median. A score of 38 means it performs worse than about 62 percent of similar buildings, after adjusting for climate and use. There is room to save.',
        },
      },
      {
        say: 'Then the audit. ASHRAE Standard 211 sets three levels, each deeper and dearer than the last. The client chooses the level.',
        board: {
          title: 'ASHRAE Standard 211 audit levels',
          lines: [
            'Level 1: bills and a walk-through; low-cost fixes',
            'Level 2: end-use breakdown; costed measures',
            'Level 3: detailed study of big capital projects',
            'Write the level on the report’s cover',
          ],
        },
      },
      { say: 'Commercial meters often record every 15 minutes or hour. That interval data is the auditor’s X-ray. Ask the utility or the owner for a year of it.' },
      { say: 'Look at nights and weekends first. An office should drop to a low baseload when it is empty. If it barely drops, something runs that should not.' },
      { say: 'Usual culprits: air handlers left on all night, lights on schedules that were never reset, heating and cooling fighting each other in the same zone.' },
      { say: 'You are reading someone else’s building data, so treat it as private. Share the owner’s bills and interval data only with the people she has approved.' },
      { pause: 'Any questions so far? Next you work the EUI for the client’s building, and price its night-time waste.' },
      {
        solve: {
          title: 'The building’s EUI',
          prompt: 'The 50,000 ft² office used 600,000 kWh of electricity and 15,000 therms of gas last year. Using 3.412 kBtu per kWh and 100 kBtu per therm, what is its site EUI in kBtu per square foot?',
          answer: 70.9,
          tolerance: 0.3,
          unit: 'kBtu/ft²',
          hints: [
            'Electricity: 600,000 × 3.412 = 2,047,200 kBtu. Gas: 15,000 × 100 = 1,500,000 kBtu.',
            'Total 3,547,200 kBtu ÷ 50,000 ft².',
          ],
          solution: 'Electricity = 2,047,200 kBtu. Gas = 1,500,000 kBtu. Total = 3,547,200 kBtu. EUI = 3,547,200 ÷ 50,000 = 70.9 kBtu/ft² a year.',
          after: 'About 71. Now look at the night.',
        },
      },
      {
        solve: {
          title: 'The cost of a high night baseload',
          prompt: 'The interval data shows the office drawing 80 kW every night, when a well-run one would draw 30 kW. Nights are 12 hours, every night of the year, and power costs $0.13 per kWh. What does the extra night load cost a year, in dollars?',
          answer: 28470,
          tolerance: 30,
          unit: 'dollars',
          hints: [
            'Extra load = 80 − 30 = 50 kW. Hours = 12 × 365 = 4,380.',
            '50 × 4,380 = 219,000 kWh. Times $0.13.',
          ],
          solution: 'Extra = 50 kW × 4,380 h = 219,000 kWh. Cost = 219,000 × $0.13 = $28,470 a year.',
          after: 'Nearly $30,000 a year, often fixed by resetting schedules in the building’s controls: no new equipment at all.',
        },
      },
      { say: 'That is the pattern of real audits: the cheapest savings are usually in how the building is run, not in what it is built of.' },
      {
        note: {
          prompt: 'In your own words: what would you tell the owner her low score means, and what would you look at first?',
          example: 'Her building uses more energy than most similar ones. I would check the interval data at night and on weekends first, because schedules are cheap to fix.',
        },
      },
    ],
    recap: [
      'EUI = a year’s energy ÷ floor area, in kBtu per ft²: kWh × 3.412 and therms × 100 first.',
      'ENERGY STAR Portfolio Manager is free from the EPA: a 1–100 score on source energy; 50 is the median, 75+ can be certified.',
      'ASHRAE Standard 211 sets audit Levels 1–3, each deeper; state the level on the report.',
      'Interval data at nights and weekends reveals waste; schedules and controls are usually the cheapest fixes.',
    ],
    words: [
      { term: 'benchmarking', means: 'measuring a building’s energy use and comparing it with similar buildings' },
      { term: 'energy use intensity', means: 'a year’s energy divided by floor area (EUI), usually in kBtu per square foot' },
      { term: 'source energy', means: 'the energy a building uses plus the fuel burned upstream to produce and deliver it' },
      { term: 'interval data', means: 'meter readings taken every 15 minutes or hour, showing when energy is used' },
      { term: 'Portfolio Manager', means: 'the EPA’s free online tool for benchmarking buildings and earning an ENERGY STAR score' },
    ],
    homework: {
      deed: 'Benchmark your home’s energy use intensity',
      how: 'Collect a year of electricity and gas use from your bills or your utility’s online account (ask whoever pays them). Convert each to kBtu (kWh × 3.412, therms × 100). Find your home’s floor area. Work out its EUI in kBtu per square foot. If your utility shows hourly or 15-minute use, note your lowest night-time draw too. Write it down.',
      link: 'https://www.energystar.gov/buildings/benchmark',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'enrg302-12',
    title: 'On the job: the audit report and proving the savings',
    minutes: 14,
    goals: [
      'Lay out an audit report the way clients and programs expect',
      'Measure and verify savings with the IPMVP approach after a fix is made',
      'Write an executive summary that is honest about uncertainty',
    ],
    steps: [
      {
        say: 'An audit nobody reads saves nothing. Today you write it up for the office owner, and learn how savings are proved after the work is done.',
        board: {
          title: 'On the Job: The Report',
          lines: [
            'The executive summary, first and short',
            'The measures table: cost, savings, payback, life',
            'Assumptions and uncertainty, stated plainly',
            'Afterward: measure and verify (M&V)',
          ],
        },
      },
      { say: 'The owner reads one page. Her board reads one paragraph. So the summary comes first and says what to do, what it costs and what it saves.' },
      {
        say: 'Here is the shape most reports take, whether for an owner, a utility program or a city.',
        board: {
          title: 'An audit report, in order',
          lines: [
            '1. Executive summary: findings and the ask',
            '2. The building and its baseline use',
            '3. Measures table, ranked',
            '4. Assumptions, methods, audit level',
            '5. Next steps and who does what',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in the executive summary?',
          replies: ['The full list of every lamp counted', 'The recommended package, its cost and its yearly savings', 'The formula for LMTD', 'The weather data for each day'],
          right: 1,
          why: 'The summary is for a decision: what to do, what it costs and what it returns. Counts, formulas and data go in the body or the appendix.',
        },
      },
      { say: 'In the measures table, each row is one fix: what it is, its installed cost, yearly energy and dollars saved, simple payback, life and SIR.' },
      { say: 'Use the combined savings you learned in lesson eight for the package total, not the sum of the rows. Say so under the table.' },
      { say: 'Units on every number, and the same units all the way through. If the summary says dollars a year, the table must too.' },
      {
        say: 'Ethics carry weight here. Clients spend real money on your numbers, so the report must be careful about what it claims.',
        board: {
          title: 'Honest reporting',
          lines: [
            'Estimate conservatively; show ranges where unsure',
            'Disclose any tie to a contractor or vendor',
            'Mark what you measured versus what you assumed',
            'Engineering work that must be stamped needs a PE',
          ],
        },
      },
      { say: 'After the fixes go in, the owner wants proof. The common rulebook is IPMVP, the International Performance Measurement and Verification Protocol.' },
      {
        say: 'The idea is simple: savings are what the building would have used without the fixes, minus what it did use. You cannot meter what did not happen.',
        board: {
          title: 'Measurement and verification',
          lines: [
            'Savings = adjusted baseline − reporting-period use',
            'Adjust the baseline for weather and occupancy',
            'IPMVP options A and B: measure the retrofit alone',
            'Option C: the whole-building meter · D: a model',
          ],
        },
      },
      {
        check: {
          ask: 'After a retrofit, this winter was much colder than last. Why adjust the baseline before comparing?',
          replies: ['To make the savings look bigger', 'Because a colder winter needs more heat anyway, which would hide real savings', 'It is not needed', 'Because meters drift in the cold'],
          right: 1,
          why: 'Comparing raw bills would mix the weather into the result. Adjusting the baseline for degree days shows what the old building would have used this winter.',
        },
      },
      { say: 'For rebates, look in the DSIRE database and the local utility’s programs. They change every year, so date-stamp what you found.' },
      { say: 'Option C, the whole-building meter, suits a package saving over about ten percent. Smaller savings are lost in the bills’ normal ups and downs.' },
      { say: 'And end with next steps: who signs, who installs, when you will measure. A report that ends with a plan gets acted on.' },
      { pause: 'Any questions so far? Next you check a savings figure, then write the summary.' },
      {
        solve: {
          title: 'Verified savings',
          prompt: 'After the controls were reset, the office used 430,000 kWh in a year. Adjusted for that year’s weather and occupancy, the baseline is 500,000 kWh. What percent of energy was saved?',
          answer: 14,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Savings = adjusted baseline − reporting-period use = 500,000 − 430,000.',
            '70,000 ÷ 500,000, as a percent.',
          ],
          solution: 'Savings = 500,000 − 430,000 = 70,000 kWh. Percent = 70,000 ÷ 500,000 = 14%.',
          after: 'Fourteen percent, proved. That is the number that goes back to the owner, and to the city.',
        },
      },
      {
        code: {
          title: 'Write the executive summary',
          kind: 'write',
          prompt: 'Write a one-paragraph executive summary (70 to 150 words) for the office owner: the problem, the recommended fixes, their cost and yearly savings, and the next step.',
          starter: 'We looked at the building and found lots of things.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Gives a cost in dollars', uses: '\\$\\s?\\d' },
            { name: 'Gives yearly savings', uses: 'a year|per year|annual|yearly', flags: 'i' },
            { name: 'Names a payback or return', uses: 'payback|pays back|return', flags: 'i' },
            { name: 'Names a next step', uses: 'next step|recommend|we propose|approve', flags: 'i' },
          ],
          hints: [
            'Start with the finding: the building scores 38 and uses most of its waste at night.',
            'Then the package, its cost, its yearly savings and payback, an honest range, and the next step with a date.',
          ],
          solution: 'The building scored 38 on ENERGY STAR, below most similar offices, mainly because its air handlers and lights run through the night. We recommend a package of three measures: resetting control schedules, fixing two stuck dampers and retrofitting lobby lighting to LED. Together they cost about $18,000 and should save $30,000 to $36,000 a year, a payback of under eight months. The range reflects uncertainty in occupancy. As a next step, we recommend you approve the schedule reset this month; we will then measure the savings over the following winter.',
          review: 'Look for a clear finding, the package with a cost, yearly savings stated as a range or honestly, a payback, and one concrete next step. No technical detail the owner does not need.',
          after: 'That paragraph is what gets a project approved. The rest of the report backs it up.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can’t you prove savings just by comparing this year’s bill with last year’s?',
          look: ['weather', 'baseline', 'adjusted', 'occupancy'],
          model: 'Because other things changed too, like the weather and how many people used the building. You adjust the baseline for those, then subtract this year’s use to find the real savings.',
        },
      },
    ],
    recap: [
      'A report leads with a short executive summary: what to do, its cost, its yearly savings and the next step.',
      'The measures table lists each fix with cost, savings, payback, life and SIR, and the package total combined, not added.',
      'Be conservative, show ranges, disclose ties to vendors, mark what was measured; stamped work needs a licensed PE.',
      'Under IPMVP, savings = adjusted baseline − reporting-period use, with the baseline adjusted for weather and occupancy.',
    ],
    words: [
      { term: 'executive summary', means: 'the short opening of a report that gives the findings and the decision asked for' },
      { term: 'measurement and verification', means: 'proving the savings of a project after it is installed (M&V)' },
      { term: 'IPMVP', means: 'the International Performance Measurement and Verification Protocol, the common M&V rulebook' },
      { term: 'adjusted baseline', means: 'what a building would have used in the new period without the fixes, corrected for weather and use' },
      { term: 'DSIRE', means: 'a U.S. database of state and utility incentives for efficiency and renewables' },
    ],
    homework: {
      deed: 'Write a one-page executive summary of your own home’s energy use',
      how: 'Using your lesson 11 EUI and any fixes from earlier homework, write one page: what you found, three recommended fixes with rough cost and yearly savings, an honest range, and a next step. Mark what you measured and what you assumed. Look up one real rebate in DSIRE or your utility’s site and date-stamp it.',
      link: 'https://www.dsireusa.org/',
    },
  },

  // ═════════════════════════ Unit 4 · Your Project ═════════════════════════
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'enrg302-13',
    title: 'Your project: plan a home energy audit',
    minutes: 13,
    goals: [
      'Turn “use less energy at home” into one audit question with a measure of success',
      'Gather a year of bills and find the home’s baseload from them',
      'Write a one-page brief, with safety limits, that you can finish in four sittings',
    ],
    steps: [
      {
        say: 'For the last unit you do one real project: an energy audit of the home you live in. Four sittings: plan, do, check, finish. It is yours to keep.',
        board: {
          title: 'Your Project: A Home Energy Audit',
          lines: [
            'The question: where does this home’s energy go?',
            'The product: a short report and a spreadsheet',
            'Four sittings: plan, measure, check, finish',
            'Costs nothing: you look, measure and record',
          ],
        },
      },
      { say: 'House, flat or one rented room all work. If you rent or share, tell whoever is responsible what you are doing, and get their yes first.' },
      { say: 'A project starts with a question. Ours: where does this home’s energy go, and which three fixes would save the most for the money?' },
      {
        say: 'Write the brief before you measure anything, so the data cannot bend the question afterward.',
        board: {
          title: 'The project brief',
          lines: [
            'Question: one sentence',
            'Scope: which home, which fuels, what is left out',
            'Inputs: bills, measurements, nameplates',
            'Success: written before any data',
            'Done means: what you will hand over',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best measure of success, written before you start?',
          replies: ['I find huge savings', 'A year of use split into baseload and weather use, with three costed fixes ranked', 'The spreadsheet looks impressive', 'My family agrees with me'],
          right: 1,
          why: 'Success is a method and a deliverable you control, not a result you hope for. The home may already be efficient, and finding that out honestly is a result too.',
        },
      },
      {
        say: 'Your safety limits go in the brief too. An audit is looking and recording. These are off limits for this project.',
        board: {
          title: 'Safety limits',
          lines: [
            'No opening electrical panels, outlets or fixtures',
            'No adjusting gas appliances or venting',
            'No roofs; attics only if floored, safe and allowed',
            'No candles or incense: use a tissue strip',
            'Anything doubtful: note it for a licensed pro',
          ],
        },
      },
      { say: 'Now the inputs. The most valuable one is a year of bills. Most utilities show twelve or more months of use in their online accounts.' },
      {
        say: 'The bills split themselves. In mild spring and fall months, almost nothing is heated or cooled. What is used then is the baseload.',
        board: {
          title: 'Baseload from the bills',
          lines: [
            'Find the two or three mildest months',
            'Their average use = the baseload a month',
            'Baseload × 12 = a year of lights, fridge, hot water…',
            'Total − baseload = heating and cooling',
          ],
        },
      },
      {
        check: {
          ask: 'Why do the mild spring and fall months show the baseload?',
          replies: ['Bills are cheaper then', 'Little heating or cooling runs, so what is left is the steady, year-round use', 'Meters are read less often', 'People are away'],
          right: 1,
          why: 'In mild weather the heating and cooling barely run, so the bill shows the lights, appliances, hot water and standby loads that run all year.',
        },
      },
      { say: 'Gas works the same way. Summer gas is usually the water heater and stove, so it is the gas baseload. Winter gas above it is space heating.' },
      { say: 'List the other inputs: floor area, the heating and cooling system and its nameplate, the water heater, and a rough count of lights and appliances.' },
      { say: 'Privacy: bills show your address and habits. Keep them in your own files and share only the numbers in the report.' },
      { say: 'Time-box it. Four sittings of 15 to 45 minutes. A finished plain audit beats a perfect one never done.' },
      { say: 'If your home has no bills of its own, such as a dorm room, scope it to what you can measure: your own devices and lights, logged with a plug-in meter.' },
      { pause: 'Any questions so far? The question, the scope and the limits are the foundation, so ask now.' },
      {
        solve: {
          title: 'A year of baseload',
          prompt: 'A home’s mildest three months used 280, 300 and 310 kWh of electricity. Taking their average as the monthly baseload, about how many kWh of baseload does it use in a year?',
          answer: 3560,
          tolerance: 10,
          unit: 'kWh',
          hints: [
            'Average = (280 + 300 + 310) ÷ 3.',
            'That is about 296.7 kWh a month. Times 12.',
          ],
          solution: 'Average = 890 ÷ 3 = 296.7 kWh a month. A year = 296.7 × 12 = 3,560 kWh. Everything above that is weather-driven use.',
          after: 'Good. If the year used 6,000 kWh, about 2,440 of it went to heating and cooling.',
        },
      },
      {
        code: {
          title: 'Write your audit brief',
          kind: 'write',
          prompt: 'Write your brief in 60 to 140 words: the home, the question, the inputs, your safety limits, what success means, and what done means.',
          starter: 'I will check my house for energy.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'States the question', uses: 'question|where|which', flags: 'i' },
            { name: 'Names the bills as an input', uses: 'bill', flags: 'i' },
            { name: 'States a safety limit', uses: 'safe|no opening|panel|licensed|permission', flags: 'i' },
            { name: 'Says what done means', uses: 'done|report|spreadsheet', flags: 'i' },
          ],
          hints: [
            'Start with the home and the question: where its energy goes and which three fixes would save most for the money.',
            'Then the inputs (twelve months of bills, nameplates, a walk-through), the safety limits, success and the hand-over.',
          ],
          solution: 'The home is our two-bedroom apartment; my landlord knows and agreed. My question is where its energy goes and which three fixes would save the most for the money. Inputs: twelve months of electricity and gas bills, the floor area, nameplates of the heater, water heater and fridge, and a walk-through. Safety: no opening panels or outlets, no gas adjustments, no roof or attic; anything doubtful goes to a licensed pro. Success means baseload and weather use split, and three costed fixes ranked by payback. Done means a two-page report and a spreadsheet.',
          review: 'Look for the home and permission, one clear question, the bills as the key input, explicit safety limits, a success measure set before data, and a concrete hand-over.',
          after: 'That is your plan. Keep it: in two sittings you will check your work against it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you write the measure of success and the safety limits before you measure anything?',
          example: 'So I cannot quietly change what counts as success after seeing the numbers, and so I know in advance what I will not do and will leave to a pro.',
        },
      },
    ],
    recap: [
      'A project starts with one question, a scope, inputs, a measure of success set before data, and a definition of done.',
      'An audit looks and records: no opening panels, no gas adjustments, no roofs; doubtful things go to a licensed pro.',
      'The mildest months show the baseload; total use minus baseload is heating and cooling. Summer gas is the gas baseload.',
      'Get permission if you rent or share, keep bills private, and time-box the work to four sittings.',
    ],
    words: [
      { term: 'scope', means: 'what a project includes and what it deliberately leaves out' },
      { term: 'weather-driven use', means: 'the part of a home’s energy that rises and falls with heating and cooling' },
      { term: 'nameplate', means: 'the label on an appliance giving its model, power or capacity' },
      { term: 'project brief', means: 'one page stating the question, scope, inputs, success and what done means' },
    ],
    homework: {
      deed: 'Write your audit brief and gather a year of your home’s bills',
      how: 'Write your brief on one page, including permission and your safety limits. Then download or copy twelve months of electricity (and gas, if any) use from the utility’s online account or paper bills; ask whoever pays them. Put the months in a spreadsheet, one row each, and mark the two or three mildest. Work out the baseload a month and a year.',
      link: 'https://www.energy.gov/energysaver/do-it-yourself-home-energy-assessment',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'enrg302-14',
    title: 'Your project: the walk-through and the measurements',
    minutes: 13,
    goals: [
      'Walk your home with a checklist and record what uses energy',
      'Measure standby and appliance loads with a plug-in meter and price them',
      'Find air leaks safely and estimate lighting savings',
    ],
    steps: [
      {
        say: 'Sitting two: you do the audit. Bring your brief, a notebook or phone, a tape measure and, if you can borrow one, a plug-in power meter.',
        board: {
          title: 'Your Project: Do It',
          lines: [
            'Walk room by room with a checklist',
            'Lights: count, watts, hours a day',
            'Plug loads and standby, with a plug-in meter',
            'Drafts, insulation, thermostat, water heater',
          ],
        },
      },
      { say: 'Many public libraries lend plug-in power meters free. You plug it into the wall and the appliance into it. It reads watts and adds up kWh.' },
      {
        say: 'Go room by room in the same order every time, so nothing is skipped. Here is the checklist.',
        board: {
          title: 'The walk-through checklist',
          lines: [
            'Lights: type (LED, CFL, incandescent), watts, hours',
            'Appliances: nameplate watts; what stays on all day',
            'Windows and doors: drafts, gaps, single glazing',
            'Thermostat: settings and schedule',
            'Water heater: its set temperature (read, do not adjust)',
          ],
        },
      },
      { say: 'Standby loads are the devices that draw power while “off”: TVs, game consoles, chargers, printers. Together they can run all year.' },
      {
        check: {
          ask: 'A game console draws 10 W on standby all year. Roughly how many kWh is that?',
          replies: ['8.8 kWh', '87.6 kWh', '876 kWh', '10 kWh'],
          right: 1,
          why: 'A year has 8,760 hours. 10 W × 8,760 h = 87,600 Wh = 87.6 kWh. At $0.17 a kWh that is about $15 a year for doing nothing.',
        },
      },
      { say: 'Measure the fridge over a whole day, not a moment. Its compressor cycles on and off, so the kWh after 24 hours is the honest number.' },
      {
        say: 'Now the drafts. On a windy or cold day, hold a strip of tissue near window frames, door edges, outlets on outside walls and attic hatches.',
        board: {
          title: 'Finding air leaks safely',
          lines: [
            'A tissue strip or a light ribbon, held still',
            'Where it flutters or bends: a leak',
            'Check frames, door sweeps, outlets, pipe holes',
            'Mark each on a floor sketch',
            'Fixes: weatherstripping, caulk, foam gaskets',
          ],
        },
      },
      { say: 'Do not unscrew outlet covers to look. Foam gaskets go behind them, but leave that to the owner or a handyman who switches off the circuit first.' },
      { say: 'At the water heater, read the setting on its label or dial. The U.S. DOE suggests 120 °F for most homes. Note it; changing it is the owner’s call.' },
      {
        check: {
          ask: 'Why measure a fridge for a whole day instead of reading the meter once?',
          replies: ['Fridges use no power at night', 'Its compressor cycles on and off, so one moment can read high or low', 'The meter needs to warm up', 'It is the law'],
          right: 1,
          why: 'A fridge alternates between running and resting. A single reading catches one or the other. The energy over 24 hours averages the cycles.',
        },
      },
      {
        say: 'Lighting is usually the quickest fix. Every incandescent or halogen bulb you find is a line in your spreadsheet.',
        board: {
          title: 'Lighting savings',
          lines: [
            'Saving per bulb = (old W − new W) × hours a day',
            'A year: × 365 ÷ 1,000 = kWh',
            '60 W incandescent → about 9 W LED, same light',
            'Count only bulbs that are really used',
          ],
        },
      },
      { say: 'The usual slip: counting every bulb as if it burned all evening. Use the real hours. A closet bulb used five minutes a day saves next to nothing.' },
      { say: 'Photograph each nameplate and each problem. Photos turn into the report’s evidence and save you a second trip.' },
      { say: 'Write each finding into the spreadsheet as you go: where, what, watts, hours a day. A note scribbled now beats a memory reconstructed later.' },
      { pause: 'Any questions so far? Next you price two of the findings you are likely to make.' },
      {
        solve: {
          title: 'The price of standby',
          prompt: 'Your plug-in meter finds nine devices that together draw 45 W around the clock. Electricity costs $0.17 per kWh. What do they cost a year, in dollars?',
          answer: 67.01,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'A year is 8,760 hours. Energy = 45 W × 8,760 h, in kWh.',
            '394.2 kWh × $0.17.',
          ],
          solution: 'Energy = 45 × 8,760 = 394,200 Wh = 394.2 kWh. Cost = 394.2 × $0.17 = $67.01 a year.',
          after: 'About $67 a year, cut with a switched power strip or a setting change.',
        },
      },
      {
        solve: {
          title: 'On your own: swapping to LED',
          prompt: 'You find eight 60 W incandescent bulbs, each used 3 hours a day. LEDs giving the same light use 9 W. At $0.17 per kWh, how many dollars a year does the swap save?',
          answer: 75.95,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Saving per bulb = 51 W. All eight: 408 W for 3 hours a day.',
            '408 × 3 × 365 ÷ 1,000 = 446.8 kWh. Times $0.17.',
          ],
          solution: 'Saving = 8 × (60 − 9) = 408 W × 3 h × 365 = 446,760 Wh = 446.8 kWh. × $0.17 = $75.95 a year.',
          after: 'Right. At a few dollars a bulb, that pays back in months.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you measure your home’s standby load, and how will you keep the walk-through safe?',
          look: ['plug-in meter', 'standby', 'tissue', 'no opening'],
          model: 'I plug each device through a plug-in meter while it is off and add the watts, then times 8,760 hours. I only look and measure: tissue for drafts, no opening outlets or panels, no adjusting gas.',
        },
      },
    ],
    recap: [
      'Walk room by room with the same checklist: lights, appliances, drafts, thermostat and water heater.',
      'A plug-in power meter, often lent by libraries, reads watts and kWh; measure fridges over a full day. A year is 8,760 hours.',
      'Find drafts with a tissue strip, mark them on a sketch, and leave anything behind covers to someone who switches off the circuit.',
      'Lighting saving = (old W − new W) × real hours × 365 ÷ 1,000 kWh. Photograph nameplates and problems as evidence.',
    ],
    words: [
      { term: 'standby load', means: 'power drawn by devices that are switched off but still plugged in' },
      { term: 'plug-in power meter', means: 'a meter between an outlet and an appliance that reads watts and kWh' },
      { term: 'weatherstripping', means: 'flexible strips that seal the gaps around doors and windows' },
      { term: 'walk-through', means: 'a room-by-room inspection that records how a building uses energy' },
    ],
    homework: {
      deed: 'Do the walk-through of your home and log every finding',
      how: 'With your brief and checklist, walk every room. Record lights (type, watts, hours), standby devices (measured with a borrowed plug-in meter if you can, else their labels), drafts found with a tissue strip, the thermostat schedule and the water heater setting (read only). Photograph nameplates. Put every finding in your spreadsheet with its yearly kWh and cost.',
      link: 'https://www.energy.gov/energysaver/appliances-and-electronics',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'enrg302-15',
    title: 'Your project: check the numbers and rank the fixes',
    minutes: 14,
    goals: [
      'Check your findings against the bills so nothing is counted twice',
      'Weather-normalize heating use with degree days',
      'Rank your fixes by payback and SIR, combined honestly',
    ],
    steps: [
      {
        say: 'Sitting three: check and improve. Your walk-through gave you a pile of findings. Now you test them against the bills and fix what does not add up.',
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Do the findings add up to the bills?',
            'Heating per degree day: is the house normal?',
            'Rank the fixes; combine them honestly',
            'Compare with the brief you wrote',
          ],
        },
      },
      { say: 'First check: add up the yearly kWh of everything you logged as baseload. It should come near the baseload you found from the bills.' },
      { say: 'If your appliances add to 5,000 kWh and the bills say 3,560, some hours are guessed too high. If they add to 2,000, you missed something big.' },
      { say: 'Things people miss: a second fridge or freezer in the garage, a well pump, a dehumidifier, an electric water heater. Walk again if the gap is large.' },
      {
        say: 'Before we go on, one measuring check at the demonstration table. Nameplates and real draws are not the same thing.',
      },
      {
        lab: {
          title: 'Nameplate against a plug-in meter',
          at: 0,
          intro: 'On the table: a laptop charger, a small fridge, a desk lamp and a plug-in power meter. Let us see how honest the labels are.',
          steps: [
            {
              do: 'Read the laptop charger’s label, then meter it',
              see: 'The label says 90 W. While charging, the meter reads 38 W; once the battery is full, 4 W. A nameplate is the most it can draw, not what it usually does.',
            },
            {
              do: 'Meter the lamp with its LED bulb',
              see: 'The bulb’s box says 9 W and the meter reads 8.8 W. A simple steady load matches its label.',
            },
            {
              do: 'Meter the fridge for an hour',
              ask: 'It reads 110 W while running and 0 W while resting, and runs 40% of the time. What is its average draw?',
              replies: ['110 W', '44 W', '66 W'],
              right: 1,
              why: 'Average = 110 × 0.4 = 44 W. Over a day that is about 1.06 kWh. Using 110 W around the clock would overstate it by 2.5 times.',
            },
            {
              do: 'Decide what goes in your spreadsheet',
              ask: 'For the charger, which number should your audit use?',
              replies: ['The 90 W on the label, all day', 'Measured use over a typical day, in kWh', 'Zero'],
              right: 1,
              why: 'Measured kWh over a typical day reflects real use. The label is a maximum. When you can only use labels, say so and treat them as an upper bound.',
            },
          ],
          record: 'In your own words: when would you trust a nameplate, and when would you insist on measuring?',
          after: 'That is a big part of checking: the label is the ceiling, the meter is the truth.',
        },
      },
      { say: 'Second check: the heating. Cold winters use more, so compare months fairly by dividing heating use by the month’s heating degree days.' },
      { say: 'An all-electric home works the same way in kWh. Summer cooling uses cooling degree days in the same way, on the same 65 °F base.' },
      {
        say: 'Free degree-day data comes from weather services and sites like degreedays.net. U.S. figures use a 65 °F base, so they are in °F-days.',
        board: {
          title: 'Heating use per degree day',
          lines: [
            'Month’s gas − gas baseload = heating gas',
            'Heating gas ÷ heating degree days',
            'Steady from month to month = a sound estimate',
            'A month far off: a guest, a vacancy, a fault',
          ],
        },
      },
      {
        check: {
          ask: 'January used 120 therms and July 15 therms. Why subtract July’s 15 before dividing January by its degree days?',
          replies: ['July is cheaper', 'The 15 therms of baseload (water, cooking) do not depend on the cold', 'July has more degree days', 'Gas meters read low in summer'],
          right: 1,
          why: 'Only heating rises with the cold. Water heating and cooking run all year, so subtract that baseload first, then divide what is left by the degree days.',
        },
      },
      {
        say: 'Third, rank the fixes. Each gets a cost, a yearly saving, a payback and, for the bigger ones, an SIR. Then combine them as in lesson eight.',
        board: {
          title: 'Ranking the fixes',
          lines: [
            'Cost · yearly kWh · yearly $ · payback · life',
            'Rank by payback for cheap fixes, SIR for big ones',
            'Combine savings by multiplying what each leaves',
            'Total must stay below what that end use costs',
          ],
        },
      },
      {
        check: {
          ask: 'Your fixes claim $300 a year of heating savings, but the heating part of the bills is $250 a year. What do you do?',
          replies: ['Report $300 anyway', 'Look for double counting: you cannot save more than the heating costs', 'Raise the gas price', 'Drop the heating fixes'],
          right: 1,
          why: 'Savings cannot exceed what the end use costs. Combine the fixes by what each leaves, check the hours, and the total will fall below $250.',
        },
      },
      { say: 'Last, look back at your brief. Did you answer the question you wrote? If something was left out of scope, say so plainly in the report.' },
      { say: 'Improve one thing now. The weakest number in your spreadsheet: measure it again, or mark it as an estimate with a range.' },
      {
        say: 'Write down every check you ran and what it showed. That list is part of the report: it is why a reader can trust your numbers.',
        board: {
          title: 'Checks to run and record',
          lines: [
            'Logged baseload ≈ bills’ baseload',
            'Heating per degree day steady across months',
            'Savings below what each end use costs',
            'Labels marked as upper bounds',
          ],
        },
      },
      { pause: 'Any questions so far? Now work the heating rate for a real-looking month.' },
      {
        solve: {
          title: 'Heating gas per degree day',
          prompt: 'In January a home used 120 therms of gas, with 900 heating degree days (°F). Its summer gas baseload is 15 therms a month. How many therms of heating gas does it use per degree day?',
          answer: 0.117,
          tolerance: 0.002,
          unit: 'therms per °F-day',
          accept: ['0.1167'],
          hints: [
            'Heating gas = 120 − 15 = 105 therms.',
            '105 ÷ 900.',
          ],
          solution: 'Heating gas = 120 − 15 = 105 therms. Per degree day = 105 ÷ 900 = 0.117 therms per °F-day.',
          after: 'Good. If February comes out near 0.117 too, your split is sound. If it is 0.2, look for what changed.',
        },
      },
      {
        note: {
          prompt: 'Write the one number in your own audit you trust least, why, and what you did to firm it up or show its range.',
          example: 'The TV’s standby: I only had its label. I marked it as an upper bound and plan to borrow a meter from the library next week.',
        },
      },
    ],
    recap: [
      'Check that the findings add up to the bills: logged baseload near the bills’ baseload, savings below what each end use costs.',
      'Labels are maximums; measured kWh over a typical day is the truth. Mark label-based numbers as upper bounds.',
      'Heating per degree day = (month’s use − baseload) ÷ heating degree days; steady month to month means a sound split.',
      'Rank fixes by payback (cheap ones) and SIR (big ones), combine them by multiplying, and check them against the brief.',
    ],
    words: [
      { term: 'heating degree days', means: 'a sum of how far each day’s average temperature fell below a base (65 °F in the U.S.)' },
      { term: 'weather normalization', means: 'adjusting energy use for how cold or hot a period was, so periods compare fairly' },
      { term: 'upper bound', means: 'a number the true value is known not to exceed' },
      { term: 'duty cycle', means: 'the share of the time a cycling appliance is actually running' },
    ],
    homework: {
      deed: 'Check your audit against the bills and rank your fixes',
      how: 'In your spreadsheet, add up your logged baseload items and compare with the bills’ baseload. Look up your area’s monthly heating degree days on a free degree-day site and work out heating use per degree day for three winter months. Rank at least three fixes by payback, combine their savings by multiplying, and check the total against the bills. Firm up or flag your weakest number.',
      link: 'https://www.degreedays.net/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'enrg302-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Finish a short audit report and hand it to the people who live in the home',
      'Describe the project on a résumé and in an interview with real numbers',
      'Name the certifications and next steps for a career in energy efficiency',
    ],
    steps: [
      {
        say: 'Last sitting: finish it and show it. A finished audit is a real piece of engineering work, and you should be able to talk about it with pride.',
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'A two-page report, summary first',
            'Hand it to the household and act on one fix',
            'One line for your résumé, one story for interviews',
            'What to learn next',
          ],
        },
      },
      { say: 'The report follows lesson twelve’s shape, made small: a summary paragraph, the home and its baseline, the ranked fixes, the assumptions, next steps.' },
      { say: 'Include one picture that tells the story: a bar of the year’s energy split into baseload and heating or cooling, with your fixes marked on it.' },
      {
        say: 'Then hand it over. Read the summary aloud to whoever pays the bills, and agree on one fix to do this month. A report acted on is the real finish.',
        board: {
          title: 'Handing it over',
          lines: [
            'Read the one-paragraph summary aloud',
            'Show the ranked fixes and their payback',
            'Agree on one cheap fix to do now',
            'Plan to read the next three bills to check it',
          ],
        },
      },
      {
        check: {
          ask: 'Which fix is best to agree on first with the household?',
          replies: ['A new furnace', 'A cheap, safe, quick-payback fix they can do themselves, like LEDs', 'Rewiring the house', 'Nothing until next year'],
          right: 1,
          why: 'A quick, cheap win shows the audit works and builds trust for bigger steps. Anything electrical, gas or structural goes to a licensed professional.',
        },
      },
      { say: 'Now the résumé. Name what you did, the method and a number. Employers trust specifics: the tools, the result, the money.' },
      { say: 'Your portfolio holds the report, the spreadsheet and a few photos. Remove the address and anything personal before you share it with anyone.' },
      {
        say: 'Here is the pattern. Use your own numbers, and only claims you can back up from your spreadsheet.',
        board: {
          title: 'On a résumé',
          lines: [
            'Action verb + what + method + result',
            '“Audited a two-bedroom home: split 12 months of bills',
            'into baseload and heating; ranked 5 fixes by payback;',
            'identified $170 a year in savings, under 1-year payback.”',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, the actions you took, and the result. Have the spreadsheet ready to show.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your audit. What is the best answer?',
          replies: ['Nothing went wrong', 'A real problem, how you caught it (such as savings above the bill) and what you changed', 'Blame the utility', 'Change the subject'],
          right: 1,
          why: 'Engineers are hired for how they catch and fix mistakes. A specific problem, how your checks caught it and what you did shows exactly that.',
        },
      },
      {
        say: 'And what next? Energy efficiency has clear paths in the U.S., with certifications employers know by name.',
        board: {
          title: 'Where this leads',
          lines: [
            'BPI Building Analyst: home energy audits',
            'RESNET HERS Rater: rating new and existing homes',
            'AEE Certified Energy Manager (CEM): buildings, plants',
            'Engineers: the FE exam, then the PE license',
            'ASHRAE: student branches and its standards',
          ],
        },
      },
      { say: 'Many utilities, cities and engineering firms hire energy analysts and auditors. Your audit is the proof you can already do the core of the job.' },
      { say: 'Check each certification’s own site for its current exam and requirements. They change, and some ask for field hours before you can sit.' },
      { say: 'Keep learning by doing. Audit a friend’s home with permission, benchmark a club’s building with its manager, and read your own bills monthly.' },
      { pause: 'Any questions so far? One last calculation, then your summary.' },
      {
        solve: {
          title: 'The package’s payback',
          prompt: 'Your report recommends three fixes: LEDs costing $15 that save $76 a year, weatherstripping costing $40 that saves $60 a year, and a switched power strip costing $25 that saves $34 a year. What is the simple payback of the whole package, in years?',
          answer: 0.47,
          tolerance: 0.01,
          unit: 'years',
          hints: [
            'Total cost = 15 + 40 + 25. Total yearly savings = 76 + 60 + 34.',
            '$80 ÷ $170 a year.',
          ],
          solution: 'Cost = $80. Savings = $170 a year (these three barely interact: light, air and standby). Payback = 80 ÷ 170 = 0.47 years, under six months.',
          after: 'Under six months. That is the line that gets the household to say yes.',
        },
      },
      {
        code: {
          title: 'Your audit’s summary and résumé line',
          kind: 'write',
          prompt: 'Write two short paragraphs (80 to 160 words in all): first the summary of your audit for the household, then the one-sentence résumé line describing it.',
          starter: 'I did an energy audit.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Gives a yearly saving', uses: 'a year|per year|annual|yearly', flags: 'i' },
            { name: 'Uses a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Names the method', uses: 'bill|baseload|meter|degree', flags: 'i' },
          ],
          hints: [
            'Paragraph one: what you found (baseload versus heating), the top fixes with cost and yearly savings, and the one to do now.',
            'Paragraph two: one sentence starting with a verb such as "Audited", with the method and a dollar result.',
          ],
          solution: 'Our apartment uses about 6,000 kWh a year. Some 3,560 kWh is baseload: lights, the fridge, hot water and standby devices. The rest is heating and cooling. Three fixes stand out: LED bulbs ($15, saving about $76 a year), weatherstripping the two outside doors ($40, about $60 a year) and a switched strip for the TV corner ($25, about $34 a year). Together they cost $80 and pay back in under six months. I suggest we start with the LEDs this week.\n\nAudited a two-bedroom apartment using 12 months of bills, a plug-in meter and a walk-through; identified $170 a year in savings with a payback under six months.',
          review: 'Look for a summary a household can act on (finding, ranked fixes with costs and savings, one next step) and a résumé line that starts with a verb, names the method and gives a backed-up number.',
          after: 'That is a finished project. Keep the report, the spreadsheet and the photos together: they are your portfolio piece.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what did this project teach you that a textbook could not, and which certification or next step interests you most?',
          example: 'The labels lied and the bills told the truth. I learned to check my sums. The BPI Building Analyst looks like a good first step.',
        },
      },
    ],
    recap: [
      'Finish with a two-page report, summary first, and one picture of where the energy goes.',
      'Hand it over: read the summary aloud, agree one cheap safe fix now, and check the next three bills.',
      'Résumé line: verb + what + method + a number you can back up; interviews: situation, task, action, result.',
      'Next steps: BPI Building Analyst, RESNET HERS Rater, AEE CEM, and for engineers the FE exam and the PE license.',
    ],
    words: [
      { term: 'BPI Building Analyst', means: 'a U.S. certification for professionals who audit homes for energy and safety' },
      { term: 'HERS Index', means: 'RESNET’s energy rating for homes: lower is more efficient' },
      { term: 'Certified Energy Manager', means: 'a credential from the Association of Energy Engineers (CEM) for managing energy in buildings and plants' },
      { term: 'portfolio piece', means: 'a finished, documented project you can show an employer' },
    ],
    homework: {
      deed: 'Finish your audit report, hand it over and do one fix',
      how: 'Write the two-page report (summary, baseline, ranked fixes, assumptions, next steps) with one chart of the year’s energy. Read the summary to whoever pays the bills and agree one cheap, safe fix, such as a power strip switched off at night, LEDs or weatherstripping, and do it together. Add your résumé line to your résumé. Note the date to compare the next three bills.',
      link: 'https://www.bpi.org/',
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
  {
    ask: 'A house has U × A = 180 W/K in total and 720 W of free gains, held at 21 °C. What is its balance-point temperature?',
    replies: ['25 °C', '17 °C', '4 °C', '21 °C'],
    right: 1,
    why: 'T_balance = T_in − gains ÷ U×A = 21 − 720 ÷ 180 = 21 − 4 = 17 °C. Below 17 °C outdoors the heater must run.',
  },
  {
    ask: 'A heat pump is rated HSPF2 9. A house needs 10,000 kWh of heat a winter and power costs $0.15 per kWh. About what does a winter of heat cost?',
    replies: ['$1,500', '$167', '$570', '$4,400'],
    right: 2,
    why: 'Seasonal COP ≈ 9 ÷ 3.412 = 2.64. Electricity = 10,000 ÷ 2.64 = 3,790 kWh. Cost = 3,790 × $0.15 ≈ $570.',
  },
  {
    ask: 'An HRV with effectiveness 0.8 and equal flows takes in −10 °C outdoor air, with the house at 20 °C. At what temperature is the fresh air supplied?',
    replies: ['14 °C', '16 °C', '−2 °C', '24 °C'],
    right: 0,
    why: 'Rise = 0.8 × (20 − (−10)) = 24 K. Supply = −10 + 24 = 14 °C. It must lie between the two inlet temperatures.',
  },
  {
    ask: 'Two fixes save 20 percent and 30 percent of a home’s heating when each is done alone. About what do they save together?',
    replies: ['50 percent', '6 percent', '24 percent', '44 percent'],
    right: 3,
    why: 'Each leaves a share: 0.8 × 0.7 = 0.56 is left, so together they save 44 percent. Adding the two double counts.',
  },
  {
    ask: 'A fix has a savings-to-investment ratio (SIR) of 1.4. What does that tell you?',
    replies: ['It pays back in 1.4 years', 'Its discounted lifetime savings are 1.4 times its cost', 'It saves 40 percent of the energy', 'It costs 1.4 times its savings'],
    right: 1,
    why: 'SIR = present value of the savings ÷ installed cost. Above 1, the fix returns more than it costs over its life, after discounting.',
  },
  {
    ask: 'A contractor sizes a heat pump at 1 ton per 500 square feet. What should an engineer ask for instead?',
    replies: ['A bigger unit, to be safe', 'The cheapest unit', 'A Manual J load calculation for the house', 'A higher thermostat setting'],
    right: 2,
    why: 'Manual J works out the house’s actual load from its insulation, windows, leaks and climate. Rules of thumb often oversize, causing short cycling and clammy rooms.',
  },
  {
    ask: 'Compressed-air leaks waste 10 kW of a plant’s compressor power for 5,000 hours a year, at $0.10 per kWh. What do they cost a year?',
    replies: ['$5,000', '$500', '$50,000', '$1,000'],
    right: 0,
    why: '10 kW × 5,000 h = 50,000 kWh. × $0.10 = $5,000 a year, usually fixed with fittings and a regular leak survey.',
  },
  {
    ask: 'An office of 40,000 ft² used 500,000 kWh of electricity and 10,000 therms of gas in a year. What is its site EUI?',
    replies: ['12.5 kBtu/ft²', '25 kBtu/ft²', '42.7 kBtu/ft²', '67.7 kBtu/ft²'],
    right: 3,
    why: '500,000 × 3.412 = 1,706,000 kBtu; 10,000 × 100 = 1,000,000 kBtu. Total 2,706,000 ÷ 40,000 = 67.7 kBtu per ft² a year.',
  },
  {
    ask: 'After a retrofit, how are savings measured under IPMVP?',
    replies: ['Last year’s bill minus this year’s bill', 'The adjusted baseline minus the use in the reporting period', 'The vendor’s estimate', 'The nameplate power of the new equipment'],
    right: 1,
    why: 'Savings are what the building would have used without the fixes, adjusted for weather and occupancy, minus what it did use. Raw bills mix in the weather.',
  },
  {
    ask: 'In a home audit, the three mildest months used 250, 270 and 290 kWh. What is the home’s yearly electric baseload?',
    replies: ['810 kWh', '270 kWh', '3,240 kWh', '6,000 kWh'],
    right: 2,
    why: 'The mild months show the year-round use: average (250 + 270 + 290) ÷ 3 = 270 kWh a month, × 12 = 3,240 kWh a year.',
  },
];
