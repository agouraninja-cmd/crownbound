// PM 202 — Maintenance & Building Operations. Professor Bayo Oyelaran, the
// Model Apartment, in the Land Office. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'pm202-1',
    title: 'How a building works: water, power, air and roof',
    minutes: 13,
    goals: [
      'Trace water in and out of a unit, and know where to shut it off',
      'Explain what a breaker and a GFCI protect, and compute a circuit’s load',
      'Say what the furnace filter, the water heater valve and the roof each do',
    ],
    steps: [
      {
        say: 'Welcome back. You can’t manage what you don’t understand. Today we open the walls, in a manner of speaking, and look at the four systems.',
        board: {
          title: 'How a Building Works',
          lines: [
            'Water: in under pressure, out by gravity',
            'Power: the panel, breakers and GFCIs',
            'Air: heating, cooling and the filter',
            'The roof: keeping it all dry',
          ],
        },
      },
      { say: 'Start with water, because it causes more damage than anything else. It arrives in pipes under pressure, so it goes anywhere there is a leak.' },
      { say: 'Every building has a main shutoff valve. Every toilet and sink has its own small valve too. Learn where they are before you need them.' },
      {
        say: 'Used water leaves the other way, by gravity, through drains. Each drain has a trap, a curved pipe that holds water. Copy this down.',
        board: {
          title: 'Water in, water out',
          lines: [
            'Supply: pressurized, shut off at the main or at the fixture',
            'Drain: gravity, so it needs a slope',
            'Trap: holds water to block sewer gas',
            'Vent: lets air in so drains flow',
          ],
        },
      },
      { say: 'A gurgling drain often has a vent problem. A sewer smell often means a dry trap, on a sink no one has used for weeks. Run the water to refill it.' },
      { say: 'The water heater is a tank with a burner or element. A thermostat holds the heat. About 120 degrees Fahrenheit is a common setting, to avoid scalds.' },
      {
        check: {
          ask: 'A resident reports a toilet running constantly. The water is not overflowing. What is the first move?',
          replies: ['Ignore it until the bill arrives', 'Close its own small valve, then plan the repair', 'Cap the water heater valve', 'Turn off the building’s main'],
          right: 1,
          why: 'A running toilet wastes water every minute, but it is not an emergency. Closing the toilet’s own valve stops it, and the usual fix is a worn flapper. No need to shut the building.',
        },
      },
      {
        say: 'Now power. Electricity enters at the meter and goes to the panel, the gray box of breakers. Each breaker guards one circuit.',
      },
      {
        say: 'A breaker trips when a circuit carries more than its wire can safely handle. That is its job. It stops the wire from overheating and starting a fire.',
        board: {
          title: 'Circuits and loads',
          lines: [
            'Watts = volts × amps',
            'A 15-amp circuit at 120 V: 15 × 120 = 1,800 W',
            'Add up what is on it. Over 1,800 W trips it',
            'Never replace a breaker with a bigger one',
          ],
        },
      },
      {
        solve: {
          title: 'The tripped breaker',
          prompt: 'A resident runs a 1,500-watt space heater and a 900-watt toaster oven on one 120-volt circuit. How many amps do the two draw together?',
          answer: 20,
          tolerance: 0.1,
          unit: 'amps',
          hints: [
            'Add the two loads in watts: 1,500 + 900.',
            'Amps = watts ÷ volts. Divide the total by 120.',
          ],
          solution: 'Total load = 1,500 + 900 = 2,400 W. Amps = 2,400 ÷ 120 = 20 amps. A 15-amp breaker must trip: its limit is 1,800 W.',
          after: 'So the breaker did its job. The fix is to move a load, never to put in a bigger breaker.',
        },
      },
      { say: 'Outlets near water, like kitchens, baths and outdoors, should be GFCIs. A GFCI trips when a little current leaks to ground, such as through a person.' },
      { say: 'When a GFCI trips, press its Reset button. If it trips again at once, something is wet or faulty. Unplug what is on it and call an electrician.' },
      {
        lab: {
          title: 'The utility closet',
          at: 2,
          intro: 'Come into the model unit. Hector opened the utility closet. Here is the water heater and the breaker panel. Let’s read both.',
          steps: [
            {
              do: 'Find the water heater’s valve',
              see: 'A brass valve sits on the side near the top, with a pipe running down. That is the temperature-and-pressure valve. It opens if the tank gets too hot, so it must never be capped.',
            },
            {
              do: 'Read the tank’s label',
              see: 'The serial number’s date code shows it is nine years old. Tank heaters last about ten years, so this one is near the end. Time to budget for a replacement.',
            },
            {
              do: 'Look at the tank’s base',
              ask: 'A slow drip of water is forming at the base of the tank, not the valve. What does that mean?',
              replies: ['It is normal sweat', 'Someone spilled a glass', 'The tank has failed and needs replacing soon'],
              right: 2,
              why: 'A leak from the tank body means the steel has rusted through. It cannot be repaired. Replace it before it floods the closet.',
            },
            {
              do: 'Open the panel door',
              see: 'Rows of breakers, each with a handwritten label. One says “Bath GFCI,” another “Kitchen,” and the big one at the top is the main. One breaker sits in the middle position: it has tripped.',
            },
            {
              do: 'Decide what to do',
              ask: 'The bath breaker is tripped. What do you do first?',
              replies: [
                'Switch it fully off, then on, after unplugging what is on that circuit',
                'Tape it in the on position',
                'Swap it for a larger breaker',
              ],
              right: 0,
              why: 'Find what overloaded it first. A breaker that keeps tripping is a warning, not a nuisance. Taping it or upsizing it is how fires start.',
            },
          ],
          record: 'In your own words: what are the three safety devices in this closet, and what does each one protect against?',
          after: 'The valve, the breaker, the GFCI. Each exists so a small failure stays small.',
        },
      },
      {
        say: 'Third, air. Furnaces and heat pumps heat, air conditioners cool. A fan pushes air through ducts, and the filter catches dust first.',
        board: {
          title: 'Heating and cooling',
          lines: [
            'Return air in, through the filter',
            'Heat or cool, then ducts to each room',
            'A dirty filter chokes the airflow',
            'Check and change filters on a schedule',
          ],
        },
      },
      { say: 'A clogged filter makes the machine work harder and can freeze the air conditioner’s coil. It is the cheapest, most-skipped task in the business.' },
      {
        say: 'Last, the roof. It sheds water. Leaks start where something pokes through, like a vent or chimney. The sealing strip there is called flashing.',
        board: {
          title: 'The roof',
          lines: [
            'Sheds water; gutters carry it away',
            'Weak points: flashing, vents, valleys',
            'A ceiling stain can sit far from the real leak',
            'Asphalt shingles last about 20–30 years',
          ],
        },
      },
      {
        check: {
          ask: 'A top-floor ceiling stain appears under a bathroom. The roof is directly above, with a vent pipe through it. What should you check?',
          replies: ['Only the roof', 'Only the painter', 'Nothing until the stain grows', 'Both the bathroom plumbing and the vent’s flashing on the roof'],
          right: 3,
          why: 'Water travels along framing, so the stain may not be where the leak is. A smart tech checks the plumbing and the roof, then confirms with a moisture meter.',
        },
      },
      { pause: 'Questions on water, power, air or the roof?' },
      {
        note: {
          prompt: 'In your own words: what does each of these protect: a trap, a breaker, a GFCI, a furnace filter?',
          example: 'A trap blocks sewer gas, a breaker stops overheated wire, a GFCI stops a shock, and a filter keeps dust from choking the machine.',
        },
      },
    ],
    recap: [
      'Water comes in under pressure and leaves by gravity. Know the main shutoff and each fixture’s valve.',
      'A breaker protects wiring from overload, and a GFCI protects people near water. Never upsize a breaker.',
      'Amps = watts ÷ volts. A 15-amp, 120-volt circuit carries 1,800 watts.',
      'Filters, the water heater valve and the roof’s flashing are small things that prevent big failures.',
    ],
    words: [
      { term: 'trap', means: 'a curved drain pipe that holds water and blocks sewer gas' },
      { term: 'breaker', means: 'a switch that trips when a circuit carries too much current' },
      { term: 'GFCI', means: 'an outlet or breaker that trips when current leaks to ground, to prevent shock' },
      { term: 'T&P valve', means: 'the water heater’s safety valve that opens if heat or pressure gets too high' },
      { term: 'flashing', means: 'metal or other strips that seal the joints and edges of a roof' },
    ],
    homework: {
      deed: 'Find the shutoffs and the panel in your own home',
      how: 'In your home or apartment, find: the main water shutoff, the shutoff under one sink and one toilet, the breaker panel, and each GFCI outlet. Test one GFCI with its Test and Reset buttons. Find the date on your water heater’s label and on a smoke alarm. Write down where everything is.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'pm202-2',
    title: 'Work orders and emergencies: what gets fixed first',
    minutes: 13,
    goals: [
      'Run a request through the work order from call to close-out',
      'Sort a request into emergency, urgent or routine',
      'Act correctly in the first minutes of a gas, water or fire emergency',
    ],
    steps: [
      {
        say: 'Residents don’t judge you by how rarely something breaks. They judge you by what happens after they call. Today is how we answer.',
        board: {
          title: 'Work Orders and Emergencies',
          lines: [
            'The work order from request to close-out',
            'Emergency, urgent, routine',
            'The first minutes of an emergency',
            'Entering a home lawfully',
          ],
        },
      },
      { say: 'A work order is the written record of one repair request. Without it, a leak is a rumor. With it, a leak has a date, a person and an owner.' },
      {
        say: 'Every request follows the same path. Copy this down.',
        board: {
          title: 'The life of a work order',
          lines: [
            '1. Request logged: who, where, what, when',
            '2. Sorted into a priority',
            '3. Assigned, with permission to enter noted',
            '4. Fixed; photos, parts and time recorded',
            '5. Closed, and the resident is asked if it is fixed',
          ],
        },
      },
      { say: 'Step five matters most. Call the resident back. A repair that is “done” but not fixed leaves a resident angry and the record wrong.' },
      {
        say: 'Now priority. Ask one question first: is anyone in danger, or is damage getting worse by the minute? If yes, it is an emergency.',
        board: {
          title: 'Sorting by priority',
          lines: [
            'Emergency: danger or fast damage. Act now',
            'Urgent: an essential service is out. Within a day',
            'Routine: it works, but poorly. Within days',
            'Your policy sets the times; local law may too',
          ],
        },
      },
      { say: 'Emergencies: fire, a gas smell, a burst pipe or flooding, a sewage backup, sparks or a burning smell from wiring, and a door that will not lock.' },
      { say: 'Urgent means an essential service is down: no hot water, a dead refrigerator, no cooling in a heat wave. Local law may treat some as emergencies.' },
      {
        check: {
          ask: 'A resident reports a dripping bathroom faucet and says there is no hurry. How should it be sorted?',
          replies: ['Emergency', 'Urgent, within the hour', 'Routine, scheduled this week', 'Ignore it'],
          right: 2,
          why: 'A drip wastes water but threatens no one and does no fast damage. It is routine. Still, log it: drips become ceilings.',
        },
      },
      {
        say: 'In the first minutes of an emergency, safety comes first, then stopping the damage, then the repair. Learn the order.',
        board: {
          title: 'The first minutes',
          lines: [
            'Gas smell: leave, then call the gas company and 911',
            'Do not flip switches or use a phone inside',
            'Fire: get out, call 911, do not go back',
            'Water: shut off at the fixture, then the main',
          ],
        },
      },
      { say: 'With gas, you do not investigate. Everyone out, call from outside, and let the utility find the leak. A spark from a light switch can be enough.' },
      { say: 'Water you can handle. Shut the fixture’s valve, and if you cannot, the building’s main. Then move belongings and call the plumber.' },
      {
        lab: {
          title: 'Five requests on the desk',
          at: 1,
          intro: 'Rosa has five requests that all came in before breakfast. Hector will take them in order. You decide the order.',
          steps: [
            {
              do: 'Read the five requests',
              see: 'One: a smell of gas in 3B. Two: a dripping faucet in 2A. Three: no hot water in 1C. Four: a ceiling stain spreading in 4A. Five: a light bulb out in the hall.',
            },
            {
              do: 'Pick the first call',
              ask: 'Which request does Hector handle first?',
              replies: ['The ceiling stain in 4A', 'The smell of gas in 3B', 'No hot water in 1C', 'The dripping faucet in 2A'],
              right: 1,
              why: 'A gas smell is a danger to life right now. Evacuate, call the gas company, and warn the neighbors. Everything else waits.',
            },
            {
              do: 'Place the ceiling stain',
              ask: 'The stain in 4A is wet, brown and growing. Where does it go?',
              replies: ['Last, it is only cosmetic', 'With the light bulb', 'Next, as an emergency: water is damaging the building'],
              right: 2,
              why: 'A growing wet stain means active water. Shut off any suspected supply, and send someone fast. Every hour adds damage.',
            },
            {
              do: 'Place the others',
              see: 'No hot water in 1C is urgent: Hector will see it today. The faucet in 2A is routine, scheduled for Thursday. The hall bulb is routine, done on the next round.',
            },
            {
              do: 'Close the loop',
              ask: 'Hector fixes 1C’s water heater at 2 PM. What is the last step?',
              replies: [
                'Close the work order and check with the resident',
                'Do nothing, it is fixed',
                'Tell the owner it was easy',
              ],
              right: 0,
              why: 'The record needs the repair, the time, and the resident’s word that it works. Skipping the callback is how a “closed” order comes back angry.',
            },
          ],
          record: 'In your own words: what question do you ask first to tell an emergency from the rest?',
          after: 'Danger and fast damage first. Everything else in order of how much it hurts.',
        },
      },
      {
        say: 'Entering a home. Unless it is a true emergency, give the notice your state and your lease require, often 24 to 48 hours, and go at a reasonable time.',
      },
      { say: 'For a request the resident made, many managers also get permission to enter. In an emergency you may enter at once, then leave a note.' },
      {
        check: {
          ask: 'A resident calls about a slow, dripping sink and is away until Friday. What is the best way to handle entry?',
          replies: [
            'Enter whenever convenient',
            'Skip notice because they asked for the repair',
            'Give the required notice and go at a reasonable time, or wait for the resident’s okay',
            'Send Hector at midnight',
          ],
          right: 2,
          why: 'A routine repair needs notice or permission. Emergencies are the exception, because waiting does harm.',
        },
      },
      {
        solve: {
          title: 'On-time percentage',
          prompt: 'This month 60 work orders were closed. 51 were closed within their target time. What percent were on time?',
          answer: 85,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the on-time orders by the total: 51 ÷ 60.',
            '51 ÷ 60 = 0.85. Move to a percent.',
          ],
          solution: '51 ÷ 60 = 0.85, which is 85%. Track the percent each month. A sagging number tells you where the team is falling behind.',
          after: 'Eighty-five percent. Owners like numbers they can see move.',
        },
      },
      { pause: 'Any questions about priorities, entry or emergencies?' },
      {
        explain: {
          ask: 'Explain how you tell an emergency from an urgent request, and give one example of each.',
          look: ['danger', 'damage', 'essential', 'gas', 'water', 'service'],
          model: 'An emergency is danger to people or damage that is getting worse fast, like a gas smell or a burst pipe. An urgent request is a lost essential service, like no hot water. I handle the emergency first.',
        },
      },
    ],
    recap: [
      'A work order is the record of one request: logged, sorted, assigned, fixed, then closed with a callback.',
      'Emergency means danger or fast damage. Urgent means an essential service is out. Routine can wait days.',
      'A gas smell means leave and call from outside. Water means shut it off at the fixture, then the main.',
      'Give notice before entering, except in an emergency, and track the on-time percent each month.',
    ],
    words: [
      { term: 'work order', means: 'the written record of one maintenance request, from call to close-out' },
      { term: 'emergency', means: 'a danger to people or damage growing fast; handled at once' },
      { term: 'urgent', means: 'an essential service is out; handled within about a day' },
      { term: 'routine', means: 'a repair that can be scheduled over the next days' },
      { term: 'notice of entry', means: 'the warning given a resident before the manager enters their home' },
    ],
    homework: {
      deed: 'Write a one-page work order policy for a small building',
      how: 'List five example requests (a gas smell, no heat, a dripping faucet, a burned-out hall light, a broken lock). Sort each into emergency, urgent or routine, and write a target response time for each category. Write the one-sentence step a resident should take after hours. Ask a friend if every line is clear.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'pm202-3',
    title: 'Preventive maintenance and inspections',
    minutes: 13,
    goals: [
      'Build a preventive maintenance calendar by frequency',
      'Plan replacements from the age and expected life of equipment',
      'Run a unit inspection that is fair to the resident and useful to the owner',
    ],
    steps: [
      {
        say: 'Hector says planned work is the cheapest work there is. He is right. Today we plan the year, so the building mostly doesn’t surprise us.',
        board: {
          title: 'Preventive Maintenance',
          lines: [
            'A calendar by frequency',
            'Age and life of equipment',
            'Inspections and why they matter',
            'Budgeting what wears out',
          ],
        },
      },
      { say: 'Preventive maintenance is small, scheduled tasks that keep equipment running. Reactive maintenance is fixing what already broke. Aim for the first.' },
      { say: 'The reasons are simple. Planned work is cheaper, it is done at a good time, and it avoids the resident’s worst day, like no heat in January.' },
      { say: 'Think of a car. Oil changes cost little. Skipping them for years costs an engine. A building is the same, only with more engines.' },
      {
        say: 'Build the calendar by frequency. Some things are monthly, some quarterly, some once a year. Copy a starter list.',
        board: {
          title: 'A starter calendar',
          lines: [
            'Monthly: common-area lights, exits, hall alarm tests',
            'Quarterly: furnace and air-handler filters',
            'Twice a year: gutters and downspouts',
            'Yearly: HVAC tune-up, water heater flush, roof check',
            'Yearly: dryer vents, fire gear, alarms in every unit',
          ],
        },
      },
      { say: 'Follow the maker’s instructions and local codes. Some places require fire equipment or backflow devices tested by a licensed company each year.' },
      {
        lab: {
          title: 'Pinning up the year',
          at: 0,
          intro: 'Come to the demonstration table. Hector put out cards for the year’s tasks. You pin each one to the right month.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Cards: furnace tune-up, gutter cleaning, smoke alarm test, roof walk, air conditioner tune-up, filters, water heater flush, dryer vent cleaning.',
            },
            {
              do: 'Place the furnace tune-up',
              ask: 'When is the best time to service the furnace?',
              replies: ['Mid-winter, when it fails', 'Early fall, before the heating season', 'Never, until it breaks'],
              right: 1,
              why: 'You want the tune-up done before the first cold week, when every repair company is booked and a failure is a crisis.',
            },
            {
              do: 'Place the gutter cleaning',
              ask: 'When should gutters be cleared in a place with trees?',
              replies: ['Late fall after the leaves drop, and in spring', 'Only in July', 'Only after a leak'],
              right: 0,
              why: 'Gutters clogged with leaves overflow onto walls and foundations. Clearing them after leaves fall and again in spring keeps water moving.',
            },
            {
              do: 'Place the air conditioner tune-up',
              see: 'Hector pins it to spring, ahead of the first hot week. The same visit checks the coil and the condensate drain, which clog and can flood a ceiling.',
            },
            {
              do: 'Place the roof walk and filters',
              see: 'The roof walk goes up in spring and again after any big storm. Filters go on four dates through the year, one each quarter.',
            },
          ],
          record: 'In your own words: why do you tune up heating before winter and cooling before summer?',
          after: 'A calendar turns “someday” into a date. Dates are what get done.',
        },
      },
      {
        say: 'Every piece of equipment has a life. Track the install date and expected life, and you know what will need replacing before it fails.',
        board: {
          title: 'Rough expected lives',
          lines: [
            'Tank water heater: about 10 years',
            'Furnace or air conditioner: about 15–20 years',
            'Asphalt shingle roof: about 20–30 years',
            'Refrigerator or range: about 10–15 years',
            'These are rough. Track each unit’s own age',
          ],
        },
      },
      {
        check: {
          ask: 'A water heater was installed 9 years ago, and it is a tank type with a 10-year life. What is the sensible move?',
          replies: ['Wait until it leaks', 'Install a bigger valve', 'Ignore it until 15 years', 'Plan and budget its replacement now'],
          right: 3,
          why: 'Rough lives are a planning tool. Replacing on a schedule costs less and avoids flooding a closet, a ceiling and a resident’s week.',
        },
      },
      {
        solve: {
          title: 'The water heater fund',
          prompt: 'A building has 40 tank water heaters. Each lasts 10 years and costs $1,500 to replace. About how much should be set aside each year to replace them all?',
          answer: 6000,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'If each lasts 10 years, about 1 in 10 needs replacing each year.',
            '40 ÷ 10 = 4 replacements a year, at $1,500 each.',
          ],
          solution: '40 heaters ÷ 10 years = 4 replacements a year. 4 × 1,500 = $6,000 a year, or $150 per heater per year.',
          after: 'Six thousand a year, planned. An owner who budgets it won’t be surprised by four cold showers in one month.',
        },
      },
      {
        solve: {
          title: 'The filter budget',
          prompt: 'A property has 60 units. Each unit’s furnace filter is changed 4 times a year, and a filter costs $8. What is the yearly cost of filters?',
          answer: 1920,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Changes a year across the property: 60 × 4.',
            '240 filters, at $8 each.',
          ],
          solution: '60 units × 4 changes = 240 filters. 240 × $8 = $1,920 a year.',
        },
      },
      { say: 'Equipment ages quietly. A written record of what is installed, and when, is the most useful page in the maintenance office.' },
      { say: 'Now inspections. There are four kinds: move-in, move-out, a periodic walk through of each unit, and an exterior check of roofs, parking and grounds.' },
      {
        say: 'The periodic unit inspection finds the slow problems: a drip, a dead alarm, mold, pests, a lease violation. Give proper notice every time.',
        board: {
          title: 'A fair unit inspection',
          lines: [
            'Written notice first, as the lease and state require',
            'Same checklist for every unit',
            'Look: under sinks, alarms, filters, windows, ceilings',
            'Note repairs, and open a work order for each',
            'Never open drawers or go through belongings',
          ],
        },
      },
      { say: 'A good inspector also looks up and down: ceilings for stains, floors under sinks for soft spots, and windows for drafts or cracked glass.' },
      { say: 'Be respectful. You are checking the building, not the resident’s life. A short checklist, the same for everyone, keeps it fair.' },
      {
        check: {
          ask: 'During an annual inspection you find a smoke alarm with no battery, and it stays silent when tested. What is the right action?',
          replies: [
            'Skip it, it is the resident’s problem',
            'Fix or replace it now, and note it on the checklist',
            'Mention it at lease renewal',
            'Remove it to stop the beeping',
          ],
          right: 1,
          why: 'A dead alarm is a life-safety problem. Many states hold the landlord responsible for working alarms, and even where residents change batteries, you fix it now and record it.',
        },
      },
      { pause: 'Any questions on the calendar, equipment life or inspections?' },
      {
        note: {
          prompt: 'In your own words: list five tasks for a preventive maintenance calendar and how often each is done.',
          example: 'Filters: quarterly. Gutters: spring and fall. HVAC tune-up: yearly before the season. Alarms: tested monthly. Water heater flush: yearly.',
        },
      },
    ],
    recap: [
      'Preventive work is scheduled and cheap. Reactive work is a repair after failure and costs more.',
      'Build a calendar by frequency: monthly, quarterly, twice a year and yearly, and tune up before the season.',
      'Track each machine’s install date and rough life, and budget its replacement ahead of time.',
      'Give notice, use one checklist for every unit, and open a work order for each finding.',
    ],
    words: [
      { term: 'preventive maintenance', means: 'scheduled upkeep done before equipment fails' },
      { term: 'reactive maintenance', means: 'repair done after something breaks' },
      { term: 'expected life', means: 'the typical years a piece of equipment lasts' },
      { term: 'periodic inspection', means: 'a scheduled walk-through of a unit, with notice, to find problems early' },
      { term: 'condensate drain', means: 'the small pipe that carries away water an air conditioner removes from air' },
    ],
    homework: {
      deed: 'Draw up a 12-month maintenance calendar for a home',
      how: 'Pick your own home or one you know. List ten tasks (filters, smoke alarm tests, gutters, heating tune-up, cooling tune-up, water heater, dryer vent, roof, caulk, fire extinguisher). Put each on a month of the year. Check one owner’s manual or maker’s site for the filter’s change interval. Put the first three dates on your phone’s calendar.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'pm202-4',
    title: 'Unit turns, vendors and big repairs',
    minutes: 14,
    goals: [
      'Run a unit turn in the right order, and cost a day of vacancy',
      'Hire a contractor with the right paper: insurance, written scope and bids',
      'Plan a big repair with the owner, paying in stages',
    ],
    steps: [
      {
        say: 'Last class on the maintenance side. When a resident leaves, the clock starts. Let’s turn that unit and get a new one in fast.',
        board: {
          title: 'Turns, Vendors and Big Repairs',
          lines: [
            'The turn, in the right order',
            'What an empty day costs',
            'Hiring and paying a contractor',
            'Big repairs and the owner',
          ],
        },
      },
      { say: 'A unit turn is everything between one resident’s keys coming back and the next resident’s keys going out. Speed matters, but so does quality.' },
      { say: 'It begins with a move-out inspection. Compare the unit to the move-in report and photos. The difference is damage, and the rest is normal wear.' },
      { say: 'Which charges may come out of the deposit is a matter of state law, and we study it in PM 301. Today is the physical work.' },
      {
        say: 'Order matters. Messy work first, clean work last. Never paint, then repair a wall. Copy the sequence.',
        board: {
          title: 'The turn, in order',
          lines: [
            '1. Inspect, photograph and list the work',
            '2. Trash out and make repairs',
            '3. Paint, then flooring',
            '4. Deep clean, last of all',
            '5. Rekey, test alarms, change filters, final photos',
          ],
        },
      },
      {
        check: {
          ask: 'A crew shampoos the carpet and then repaints the walls. What went wrong?',
          replies: [
            'Nothing, order does not matter',
            'The carpet should never be shampooed',
            'The order: cleaning should come after painting and repairs',
            'Paint should come last, after cleaning',
          ],
          right: 2,
          why: 'Painting and repair drop dust, drips and tape residue. Cleaning goes last so the new resident sees a clean unit, not one the painters left behind.',
        },
      },
      {
        say: 'Vacancy costs the owner every day. Knowing the daily rent makes the cost of delay real. Daily rent is monthly rent divided by 30.',
        board: {
          title: 'The cost of a slow turn',
          lines: [
            'Rent $1,500 a month',
            'Daily rent: $1,500 ÷ 30 = $50',
            'A 14-day turn costs $700 in lost rent',
            'Cut the turn to 7 days, and save $350',
          ],
        },
      },
      {
        solve: {
          title: 'A slow turn',
          prompt: 'A unit rents for $1,650 a month. The turn took 12 days longer than planned because paint was ordered late. How much rent did the delay cost? Use 30 days in a month.',
          answer: 660,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Daily rent: $1,650 ÷ 30 = $55.',
            'Multiply the daily rent by the 12 days of delay.',
          ],
          solution: 'Daily rent = 1,650 ÷ 30 = $55. 12 days × $55 = $660 in lost rent, before any paint or labor.',
          after: 'Six hundred sixty dollars, because someone forgot to order paint. Schedule the vendors the day the notice arrives.',
        },
      },
      {
        lab: {
          title: 'Walking a turn',
          at: 2,
          intro: 'Come into the model unit. A resident moved out yesterday. Hector and I will walk the turn and decide what needs doing.',
          steps: [
            {
              do: 'Compare to the move-in report',
              see: 'The move-in report noted a stain by the window. The carpet also now has a burn mark in the hallway and a pet stain by the door, both new.',
            },
            {
              do: 'Sort the carpet',
              ask: 'The old stain by the window was in the move-in report. The burn mark and pet stain were not. Which does the resident pay for?',
              replies: ['All three', 'None of them', 'Only the burn and pet stain, not the old one'],
              right: 2,
              why: 'The report shows what was there before. Only new damage beyond normal wear can be charged, and state law decides how. Details are in PM 301.',
            },
            {
              do: 'Check the walls',
              see: 'Small nail holes and a few light scuffs. That is normal wear after a two-year stay. A fresh coat of paint handles it, at the owner’s cost.',
            },
            {
              do: 'Test the systems',
              see: 'Hector runs every faucet, flushes each toilet, tries the stove and the dishwasher, tests the alarms and swaps the furnace filter. The dishwasher still hums without filling, so it goes on the list.',
            },
            {
              do: 'Set the order',
              ask: 'Put the work in the right order. What goes first?',
              replies: ['Repairs, then paint and flooring, then the deep clean', 'The deep clean, then paint', 'Paint, then repairs'],
              right: 0,
              why: 'Fix first, finish next, clean last. The final step is rekeying, an alarm test and the move-in photos.',
            },
          ],
          record: 'In your own words: why is the deep clean the last step of a turn?',
          after: 'A tight turn is a plan on paper before the crew arrives.',
        },
      },
      {
        say: 'Now vendors, the outside companies you hire. Before the first job, check three things: license where required, insurance, and a written scope.',
        board: {
          title: 'Hiring a vendor',
          lines: [
            'License, where your state requires one',
            'Liability insurance and workers’ compensation',
            'A W-9 so taxes can be filed correctly',
            'A written scope, price and timeline',
            'For big jobs: three bids and the owner’s okay',
          ],
        },
      },
      { say: 'Insurance is non-negotiable. If an uninsured worker falls off a roof, the owner and manager may pay. Ask for the certificate and keep a copy.' },
      { say: 'Get every job in writing, and never pay the full amount before the work is done. Money follows finished work.' },
      { say: 'Compare bids on the same scope. A low bid that leaves things out is not the cheapest. Ask what is and is not included, and what the warranty covers.' },
      {
        check: {
          ask: 'Roof bids: $9,000 with a 10-year warranty; $7,400 with no warranty or insurance proof; $8,200 with a 5-year warranty and papers. Next step?',
          replies: [
            'Take the lowest bid immediately',
            'Compare the first and third, and give the owner the choices',
            'Take the highest, it must be best',
            'Skip bids and call a friend',
          ],
          right: 1,
          why: 'The $7,400 bid has no proof of insurance, so it carries risk. The owner decides between the rest, and a written choice protects the manager.',
        },
      },
      {
        say: 'Big repairs, like roofs and boilers, are planned with the owner. Show the problem, the options, the price and the risk of waiting.',
      },
      { say: 'Pay in stages, matched to finished work. Hold back a small percent, called retainage, until the job passes inspection.' },
      {
        solve: {
          title: 'The progress payment',
          prompt: 'A $12,000 job is 40% done. The contract holds back 10% retainage on each payment. What is the first payment owed to the contractor?',
          answer: 4320,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Work done so far: 40% of $12,000.',
            '$4,800 earned. Hold back 10% of that, then pay the rest.',
          ],
          solution: '0.40 × 12,000 = $4,800 earned. Retainage: 10% of 4,800 = $480 held. Payment: 4,800 − 480 = $4,320.',
          after: 'The $480 is released when the job is finished and inspected. It keeps the contractor on site until the end.',
        },
      },
      { pause: 'Questions about turns, vendors or big repairs?' },
      {
        explain: {
          ask: 'Explain the order of a unit turn, and why each step comes where it does.',
          look: ['inspect', 'repair', 'paint', 'clean', 'last', 'rekey'],
          model: 'Inspect first to list the work. Then trash out and repair, because those make dust. Then paint and flooring. The deep clean goes last, so nothing dirties it, and then I rekey, test alarms and take photos.',
        },
      },
    ],
    recap: [
      'A turn runs in order: inspect, repair, paint and flooring, deep clean last, then rekey and final photos.',
      'Each vacant day costs the daily rent, which is the monthly rent divided by 30.',
      'Hire vendors with a license, insurance and a written scope. Compare bids on the same work.',
      'Plan big repairs with the owner, and pay in stages with retainage held until the job passes.',
    ],
    words: [
      { term: 'unit turn', means: 'preparing a unit for the next resident after one moves out' },
      { term: 'vendor', means: 'an outside company or person hired to do work on a property' },
      { term: 'certificate of insurance', means: 'proof that a vendor carries liability and workers’ compensation coverage' },
      { term: 'scope of work', means: 'the written list of exactly what a contractor will do' },
      { term: 'retainage', means: 'a small percent of each payment held back until a job is finished' },
      { term: 'normal wear', means: 'the expected aging of a home from ordinary use, not damage' },
    ],
    homework: {
      deed: 'Make a turn checklist and get one bid',
      how: 'Write a one-page turn checklist in the right order for a two-bedroom apartment. Then request a written bid for one small job from a real local company, such as cleaning or painting one room. Ask for their insurance proof and what the price includes. Write down what you learned.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A resident’s kitchen sink drains slowly and gurgles. A plumber says the drain’s air supply is blocked. Which part is the problem?',
    replies: ['The water heater valve', 'The main breaker', 'The furnace filter', 'The vent'],
    right: 3,
    why: 'A vent lets air into the drain system so water can flow. A blocked vent causes gurgling and slow drains.',
  },
  {
    ask: 'A circuit has a 20-amp breaker at 120 volts. How many watts can it carry before it trips?',
    replies: ['1,200 W', '2,000 W', '2,400 W', '3,600 W'],
    right: 2,
    why: 'Watts = volts × amps. 120 × 20 = 2,400 W. Loads that add up to more will trip the breaker, which is doing its job.',
  },
  {
    ask: 'A tank water heater is leaking from the bottom of the tank itself, not from a pipe. What does that mean?',
    replies: ['Tighten the T&P valve', 'The tank has rusted through and needs replacing', 'It is normal and will stop', 'The thermostat is too low'],
    right: 1,
    why: 'A leak from the tank body means the steel has failed. It cannot be repaired. Replace it before it floods the space.',
  },
  {
    ask: 'A resident reports a smell of gas. What should you do first?',
    replies: ['Light a match to find the leak', 'Turn the lights on to look', 'Everyone leaves, then call the gas company and 911 from outside', 'Wait for the repair person'],
    right: 2,
    why: 'Never look for a gas leak yourself. Get everyone out, call from outside, and let the utility find it. A switch’s spark can ignite gas.',
  },
  {
    ask: 'There is no hot water in one apartment and the resident is home. Under most policies, how is this sorted?',
    replies: ['Urgent: handled within about a day', 'Routine: next month', 'Emergency: call 911', 'Ignore until a complaint'],
    right: 0,
    why: 'Loss of an essential service is urgent. Check local law, which may set a tight deadline for it.',
  },
  {
    ask: 'Hector finishes a repair. What closes the work order properly?',
    replies: ['Marking it done', 'Telling the owner', 'Recording the repair, then confirming with the resident that it works', 'Waiting a month'],
    right: 2,
    why: 'A complete close-out records what was done, with photos and time, and checks with the resident. Without it a “done” order can still be broken.',
  },
  {
    ask: 'Which sequence is correct for a unit turn?',
    replies: ['Clean, repair, paint', 'Repair, paint and flooring, then deep clean', 'Paint, clean, repair', 'Flooring, repair, paint, clean'],
    right: 1,
    why: 'Messy work goes first, and the deep clean is last so nothing dirties it afterward.',
  },
  {
    ask: 'A unit rents for $1,800 a month. A turn takes 10 days longer than it should. Using 30 days a month, what does the delay cost?',
    replies: ['$600', '$180', '$1,800', '$540'],
    right: 0,
    why: 'Daily rent is 1,800 ÷ 30 = $60. Ten days costs $600 in rent that was never earned.',
  },
  {
    ask: 'A building has 30 tank water heaters, each lasting 10 years and costing $1,200. About what should be reserved each year?',
    replies: ['$3,600', '$36,000', '$1,200', '$12,000'],
    right: 0,
    why: '30 ÷ 10 = 3 replacements a year. 3 × 1,200 = $3,600 a year.',
  },
  {
    ask: 'A $20,000 job is 50% finished. The contract holds back 10% retainage. How much is the progress payment?',
    replies: ['$10,000', '$2,000', '$8,000', '$9,000'],
    right: 3,
    why: 'Earned so far: 0.50 × 20,000 = $10,000. Retainage: $1,000. Pay 10,000 − 1,000 = $9,000.',
  },
];
