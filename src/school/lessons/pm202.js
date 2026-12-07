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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'pm202-5',
    title: 'Tracing a leak: from the stain to the source',
    minutes: 13,
    goals: [
      'Trace a leak by method: ask, test, narrow down and confirm',
      'Use a meter test and a dye test to find hidden water loss',
      'Put a leak into gallons and dollars, and say what really costs money',
    ],
    steps: [
      {
        say: 'Welcome to practice. Unit one gave you the parts. Now you find what is wrong with them, and water comes first, as always.',
        board: {
          title: 'Tracing a Leak',
          lines: [
            'Ask: when did it start, and when does it grow?',
            'Test: isolate one fixture or line at a time',
            'Narrow: from the wet spot back toward the source',
            'Confirm: fix it, then watch it stay dry',
          ],
        },
      },
      { say: 'A stain is a symptom, not an address. Water runs along pipes, framing and wires before it drops. The wet spot can sit feet from the leak.' },
      {
        say: 'So start with questions. Does it grow after a shower, after rain, or all the time? The timing points to the cause. Copy this down.',
        board: {
          title: 'Timing points to the cause',
          lines: [
            'After a shower: drain, tub seal or a line in that wall',
            'After rain only: roof, flashing, window or siding',
            'All the time: a pressurized supply line',
            'Only when a toilet flushes: wax ring or drain',
          ],
        },
      },
      { say: 'Then test. Shut off one fixture at a time and watch whether the stain stops growing. Take the answer from the building, not from a hunch.' },
      { say: 'A moisture meter helps. It reads how wet a wall or ceiling is, so you can follow the wet to its edge and find where it starts.' },
      {
        check: {
          ask: 'A stain below a bathroom grows only after someone showers. The supply lines are dry. What is the likeliest source?',
          replies: ['The roof flashing', 'The tub drain or its seal', 'The main shutoff', 'The furnace'],
          right: 1,
          why: 'A leak that grows only when water is used and drained points to the drain side. A pressurized supply leak would grow all the time.',
        },
      },
      { say: 'For a leak you cannot see, use the water meter. Turn off every tap and appliance. If the meter’s small leak dial still turns, water is escaping.' },
      {
        say: 'Here is the meter test. Notice that it works on a whole building or a single unit that has its own meter.',
        board: {
          title: 'The meter test',
          lines: [
            'Everything off: taps, ice makers, washers, irrigation',
            'Read the meter and write down the time and the unit',
            'Read it again after several hours with no use',
            'Any change means a leak somewhere',
            'Gallons used ÷ hours = the leak rate',
          ],
        },
      },
      {
        solve: {
          title: 'The overnight meter test',
          prompt: 'Nobody is home and every tap is off. The meter reads 48,210 gallons at 9 PM and 48,246 gallons at 9 AM. What is the leak rate in gallons per hour?',
          answer: 3,
          tolerance: 0.05,
          unit: 'gallons per hour',
          hints: [
            'Subtract the two readings to get the gallons lost.',
            '36 gallons passed in 12 hours. Divide gallons by hours.',
          ],
          solution: 'Gallons lost = 48,246 − 48,210 = 36. Time = 9 PM to 9 AM = 12 hours. Rate = 36 ÷ 12 = 3 gallons an hour.',
          after: 'Three gallons an hour. That sounds small. Let’s see what it adds up to.',
        },
      },
      {
        solve: {
          title: 'What the leak costs',
          prompt: 'That leak runs 3 gallons an hour, all day, for 30 days. Water and sewer cost $8 per 1,000 gallons. What does the lost water cost for the month?',
          answer: 17.28,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Gallons in a month: 3 × 24 hours × 30 days.',
            '2,160 gallons. Divide by 1,000, then multiply by $8.',
          ],
          solution: '3 × 24 × 30 = 2,160 gallons. 2,160 ÷ 1,000 = 2.16 thousand gallons. 2.16 × $8 = $17.28.',
          after: 'Seventeen dollars. The water is cheap. The damage it does to a ceiling or a floor is what costs real money.',
        },
      },
      { say: 'That is the lesson in the numbers. Never judge a leak by the water bill. Judge it by what the water touches, and how long it has been touching it.' },
      { say: 'Two classic mistakes: painting over a wet stain, which hides the evidence and feeds mold, and fixing the first leak you find and stopping.' },
      {
        say: 'Write down every step as you go. A good record turns one leak into a pattern, and it protects you if a claim comes later.',
        board: {
          title: 'Record the leak',
          lines: [
            'A photo of the stain, with its edge marked in pencil',
            'Date, unit and what the resident said',
            'What you tested, and what happened',
            'The fix, and a date to look again',
          ],
        },
      },
      { say: 'If the water is inside a wall you cannot see, do not cut it open alone. A plumber has meters and cameras. Call one before the drywall comes off.' },
      { say: 'Toilets have their own test. Put a few drops of food coloring in the tank, wait fifteen minutes without flushing, and look at the bowl.' },
      {
        check: {
          ask: 'After the fifteen-minute dye test, the bowl water is tinted. What does that tell you?',
          replies: ['The tank is clean', 'The flapper is leaking into the bowl', 'The water heater is failing', 'The vent is blocked'],
          right: 1,
          why: 'Color in the bowl means tank water is slipping past the flapper without a flush. A new flapper is usually the cheap fix.',
        },
      },
      {
        lab: {
          title: 'Chasing the stain',
          at: 2,
          intro: 'Come into the model unit. Hector found a stain on the ceiling under the bathroom. You lead the hunt, and Hector does the legwork.',
          steps: [
            {
              do: 'Ask the resident',
              see: 'She says it appeared last week, grows after showers, and did not grow after the rain. Nothing in the kitchen has changed.',
            },
            {
              do: 'Choose the first test',
              ask: 'What is the cheapest, least damaging test to run first?',
              replies: ['Run the shower and watch the stain', 'Cut open the ceiling', 'Replace the roof'],
              right: 0,
              why: 'Watching the stain while the shower runs narrows the source before anyone cuts anything. Try the cheap test first.',
            },
            {
              do: 'Check under the vanity',
              see: 'A dry paper towel on the sink’s shutoff valve comes away damp within a minute. That valve weeps at the nut. It is small, constant and separate.',
            },
            {
              do: 'Match leak to stain',
              ask: 'The valve weeps all day, but the stain grows only after showers. Which leak made the stain?',
              replies: ['The sink valve', 'The tub drain or its seal', 'The roof'],
              right: 1,
              why: 'The timing matches the shower. The valve is a second leak: fix both, but never assume one leak explains every sign.',
            },
            {
              do: 'Confirm the repair',
              see: 'Hector re-seals the tub drain and tightens the valve nut. He runs the shower for ten minutes. The ceiling stays dry. He pencils the stain’s edge to check again in a week.',
            },
          ],
          record: 'In your own words: what are the steps of tracing a leak, in order?',
          after: 'Ask, test, narrow, confirm. Method beats guessing every time.',
        },
      },
      { pause: 'Questions about tracing a leak, the meter test or the dye test?' },
      {
        explain: {
          ask: 'Explain how you would find the source of a ceiling stain, from the first question to the last check.',
          look: ['timing', 'shut', 'test', 'meter', 'source', 'confirm'],
          model: 'I ask when it grows, because timing points to the cause. Then I test one fixture at a time, or run a meter test for a hidden leak. I follow it back to the source, fix it, and confirm it stays dry.',
        },
      },
    ],
    recap: [
      'Ask when it grows. After a shower, after rain, or all the time each points to a different cause.',
      'Test one fixture at a time. A meter test with everything off finds leaks you cannot see.',
      'Gallons lost ÷ hours = the rate. The water is cheap; the damage it causes is what costs.',
      'Never paint over a wet stain or stop at the first leak. Confirm the repair stays dry.',
    ],
    words: [
      { term: 'meter test', means: 'reading the water meter with everything off to see whether water is still moving' },
      { term: 'leak rate', means: 'how much water a leak loses in a set time, such as gallons per hour' },
      { term: 'flapper', means: 'the rubber seal at the bottom of a toilet tank that lifts to flush' },
      { term: 'weep', means: 'a very slow leak, often only a damp film at a joint or valve' },
      { term: 'dye test', means: 'adding food coloring to a toilet tank to see whether it leaks into the bowl' },
    ],
    homework: {
      deed: 'Run a leak check on the water in your own home',
      how: '1. Look under every sink with a flashlight and hold a dry paper towel to each valve. 2. Do the toilet dye test: a few drops of food coloring in the tank, wait 15 minutes, no flushing. 3. If you can reach your water meter, turn off everything and read it twice, an hour apart or overnight. 4. Write down every result and the leak rate if any. If you rent, tell your landlord about any real leak.',
      link: 'https://www.epa.gov/watersense',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'pm202-6',
    title: 'Loads, circuits and warning signs',
    minutes: 13,
    goals: [
      'Add up a circuit’s load in watts and in amps, and predict a trip',
      'Use the 80 percent rule for loads that run for hours',
      'Recognize the warning signs, and know what you fix and what an electrician fixes',
    ],
    steps: [
      {
        say: 'Today is the arithmetic that predicts a tripped breaker before it happens, and the signs that tell you something is wrong in the wires.',
        board: {
          title: 'Electrical Practice',
          lines: [
            'Amps = watts ÷ volts, every time',
            'The 80 percent rule for long-running loads',
            'Warning signs a resident can see and smell',
            'What you fix, and what an electrician fixes',
          ],
        },
      },
      { say: 'Every appliance has a label that lists its watts or its amps. Find it. Without the label you are guessing. With it, you can add.' },
      { say: 'The math is the same for every appliance: find the watts, add them up, divide by 120. A 1,800-watt hair dryer is 15 amps all by itself.' },
      {
        say: 'Here is a worked case. A kitchen circuit is 20 amps at 120 volts, so its limit is 2,400 watts. Copy it.',
        board: {
          title: 'A worked case',
          lines: [
            '20 A × 120 V = 2,400 W is the circuit’s limit',
            'Toaster 1,000 W + kettle 1,500 W = 2,500 W',
            '2,500 ÷ 120 = 20.8 amps',
            '20.8 is over 20, so the breaker will trip',
          ],
        },
      },
      {
        solve: {
          title: 'The kitchen circuit',
          prompt: 'A 120-volt kitchen circuit has a 900-watt coffee maker, a 1,200-watt microwave and a 1,000-watt toaster all running at once. How many amps is that?',
          answer: 25.8,
          tolerance: 0.1,
          unit: 'amps',
          hints: [
            'Add the three loads in watts: 900 + 1,200 + 1,000.',
            '3,100 watts. Amps = watts ÷ volts, so divide by 120.',
          ],
          solution: 'Total = 900 + 1,200 + 1,000 = 3,100 W. Amps = 3,100 ÷ 120 = 25.8. A 20-amp breaker trips, as it should.',
          after: 'No one did anything wrong. Three plugs, one circuit. The fix is another circuit, not a bigger breaker.',
        },
      },
      { say: 'Now the second rule. A breaker can carry its full rating for short bursts. A load that runs three hours or more should stay under 80 percent of it.' },
      {
        say: 'Heaters and window air conditioners run for hours, so they are the usual trouble. Copy the limits.',
        board: {
          title: 'The 80 percent rule',
          lines: [
            'Continuous load: runs for three hours or more',
            'Keep it at or under 80% of the breaker’s rating',
            '15-amp circuit: 12 A, or 1,440 W at 120 V',
            '20-amp circuit: 16 A, or 1,920 W at 120 V',
          ],
        },
      },
      {
        solve: {
          title: 'The limit for hours of use',
          prompt: 'What is the most, in watts, that a 15-amp, 120-volt circuit should carry for hours at a time under the 80 percent rule?',
          answer: 1440,
          tolerance: 1,
          unit: 'watts',
          hints: [
            'The breaker allows 15 × 120 = 1,800 watts at its limit.',
            'Take 80 percent of 1,800.',
          ],
          solution: '15 × 120 = 1,800 W. 0.80 × 1,800 = 1,440 W. A 1,500-watt heater alone is just past the line.',
          after: 'So a 1,500-watt heater on its own circuit already sits past the line. That is why heaters trip breakers and warm up plugs.',
        },
      },
      {
        check: {
          ask: 'A window air conditioner will run all night on a 20-amp circuit. Under the 80 percent rule, what is the most the circuit should carry?',
          replies: ['1,200 W', '2,400 W', '3,000 W', '1,920 W'],
          right: 3,
          why: '20 × 120 = 2,400 W at the limit. 80 percent of that is 1,920 W for a load that runs for hours.',
        },
      },
      { say: 'Cords have limits too. A thin cord rated for 10 amps cannot safely feed a 15-amp load. Match the cord’s rating to what is on it.' },
      { say: 'A GFCI trips for a different reason than a breaker. The breaker watches the total current. The GFCI watches for a small leak to ground.' },
      { say: 'Space heaters belong plugged straight into the wall, never into a power strip or a long thin extension cord. Those are what melt.' },
      {
        say: 'Now the senses. A resident can notice trouble before any meter does. Copy the warning signs.',
        board: {
          title: 'Warning signs',
          lines: [
            'A warm or browned outlet or switch plate',
            'A burning, fishy or hot-plastic smell',
            'Buzzing, crackling or sparks',
            'Lights that flicker or dim when something starts',
            'A breaker that trips again and again',
          ],
        },
      },
      { say: 'Sparks, smoke or a burning smell is an emergency. Get people clear, call 911 for smoke or flame, and switch the breaker off only if the panel is dry.' },
      { say: 'The rest is urgent. Stop using that outlet and call an electrician the same day. Never work inside a panel unless you are licensed.' },
      {
        check: {
          ask: 'An outlet’s cover plate is warm and slightly brown, and a heater is plugged into it. What is the right move?',
          replies: [
            'Have the heater unplugged, leave the outlet unused, and call an electrician',
            'Wait, it is only warm',
            'Swap the breaker for a bigger one',
            'Wrap the plug in electrical tape',
          ],
          right: 0,
          why: 'A browned plate means heat. Stop using the outlet and get it looked at. A bigger breaker only lets the wire get hotter before it trips.',
        },
      },
      {
        lab: {
          title: 'Reading the panel',
          at: 2,
          intro: 'Come into the model unit. Hector opened the panel door. Let’s read it the way a tech does, and decide what to do about what we find.',
          steps: [
            {
              do: 'Read the labels',
              see: 'Two breakers say “Kitchen,” both 20 amp. “Bath” is 15 amp and a GFCI. The “Bedroom” label has been crossed out and rewritten twice, and no one is sure what it covers.',
            },
            {
              do: 'Fix the label problem',
              ask: 'The “Bedroom” label cannot be trusted. What should happen?',
              replies: [
                'Leave it, labels do not matter',
                'Give notice, map circuits one breaker at a time, then relabel',
                'Switch every breaker off at once to see what goes dark',
              ],
              right: 1,
              why: 'A true map saves minutes in an emergency. Give notice first, because a sudden power cut can hurt a resident with a medical device or unsaved work.',
            },
            {
              do: 'Add up the kitchen',
              see: 'A tech’s note lists a 1,200-watt microwave, a 1,000-watt toaster and a 900-watt coffee maker on one 20-amp kitchen circuit. That is 25.8 amps. It trips whenever all three run.',
            },
            {
              do: 'Choose the lasting fix',
              ask: 'What is the lasting fix for the tripping kitchen circuit?',
              replies: [
                'Put in a 30-amp breaker',
                'Tell residents to use some appliances on the other kitchen circuit',
                'Tape the breaker on',
              ],
              right: 1,
              why: 'The wire sets the limit, not the breaker. Spreading the load works. A bigger breaker or tape lets the wire overheat before anything trips.',
            },
            {
              do: 'Test the bath GFCI',
              see: 'Press Test: it clicks off and the outlet goes dead. Press Reset: power returns. Test every GFCI each month. One that will not reset needs replacing by someone qualified.',
            },
          ],
          record: 'In your own words: how do you tell a circuit is overloaded, and what do you never do about it?',
          after: 'Add the loads, respect the wire, and leave wiring to an electrician.',
        },
      },
      { pause: 'Questions on loads, the 80 percent rule or the warning signs?' },
      {
        note: {
          prompt: 'In your own words: name three warning signs of an electrical problem and your first move on each.',
          example: 'A browned outlet: stop using it and call an electrician. A burning smell: clear people out and switch the breaker off if safe. A repeat trip: find what is overloading it.',
        },
      },
    ],
    recap: [
      'Add the loads in watts, divide by volts, and compare with the breaker’s amps. Over the limit means a trip.',
      'Loads that run for hours should stay at or under 80 percent: 1,440 W on a 15-amp circuit, 1,920 W on a 20-amp.',
      'Warm plates, burning smells, buzzing, flicker and repeat trips are warnings. Burning or sparks is an emergency.',
      'A bigger breaker or tape is never the fix. Spread the load, and leave wiring work to a licensed electrician.',
    ],
    words: [
      { term: 'load', means: 'the power, in watts or amps, that devices are drawing from a circuit' },
      { term: 'continuous load', means: 'a load that runs for three hours or more' },
      { term: '80 percent rule', means: 'keeping a long-running load at or under 80% of the breaker’s rating' },
      { term: 'overload', means: 'drawing more current than a circuit’s wire is meant to carry' },
      { term: 'plug-in tester', means: 'a small device that shows whether an outlet is wired correctly and live' },
    ],
    homework: {
      deed: 'Add up the load on one circuit in your own home',
      how: '1. Pick a room. Look at the label on each device plugged in there and write its watts (or amps × 120). 2. Add them and divide by 120 for amps. 3. Compare with a 15-amp circuit’s 1,440 W limit for long use. 4. Feel each plug and power strip for warmth after an hour of normal use, and press Test and Reset on one GFCI. 5. Do not open any panel or outlet. Write a one-page summary of what you found.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'pm202-7',
    title: 'Triage practice: sorting a hard day of requests',
    minutes: 13,
    goals: [
      'Ask the five questions that sort any request',
      'Place hard cases by danger and damage, not by how loud the caller is',
      'Track on-time rate, average days to close and repeat requests',
    ],
    steps: [
      {
        say: 'You know the three buckets. Real calls never arrive labeled. Someone says “it’s a disaster” about a scuff, and “it’s fine” about a gas smell.',
        board: {
          title: 'Triage Practice',
          lines: [
            'Five questions for every request',
            'Hard cases, where the first guess is wrong',
            'Loud is not the same as urgent',
            'Numbers that show how the team is doing',
          ],
        },
      },
      {
        say: 'So you ask the same questions every time. Copy them down.',
        board: {
          title: 'The five questions',
          lines: [
            '1. What exactly is happening, and where?',
            '2. Is anyone in danger or hurt?',
            '3. Is it getting worse? Is water or smoke spreading?',
            '4. Can you shut it off or stay clear of it?',
            '5. When can we come in? Will anyone be home?',
          ],
        },
      },
      { say: 'Notice how little of this is about the repair. It is about danger, damage and access. The fixing is the tech’s job. The sorting is yours.' },
      { say: 'Some cases fool people. Water coming out of a light fixture is an emergency, because water and wiring together can shock. Keep everyone clear.' },
      { say: 'No heat in winter can be an emergency, especially with a baby or an older person at home. Many places set a legal minimum temperature. Check yours.' },
      { say: 'A door that will not lock is an emergency: the home cannot be secured. A chirping smoke alarm is a same-day fix, because it protects a life.' },
      {
        check: {
          ask: 'A resident says, “Water is dripping out of the hallway light fixture.” How do you sort it first?',
          replies: [
            'Routine',
            'Urgent, tomorrow',
            'Wait and watch',
            'Emergency: keep people clear and cut that circuit if the panel is safe',
          ],
          right: 3,
          why: 'Water through a fixture means electricity may be in the water. Danger comes first. Keep people away, cut power only if you can do it safely, and send help.',
        },
      },
      {
        lab: {
          title: 'Six calls before lunch',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has six calls waiting, and Hector can only be in one place. You set the order.',
          steps: [
            {
              do: 'Read the six calls',
              see: '3B: the only toilet will not flush. 2A: the refrigerator is warm and food is spoiling. 4C: a key broke in the lock. 1D: the dishwasher drips. 5A: a smoke alarm chirps. 2D: a baby, no heat, freezing outside.',
            },
            {
              do: 'Place the broken lock',
              ask: 'In 4C a key broke off in the lock and the door will not secure. Where does it go?',
              replies: ['Routine, next week', 'Urgent, within a day', 'Emergency: the home cannot be secured'],
              right: 2,
              why: 'A home that cannot be locked is a security risk right now. It goes near the top with the baby’s heat.',
            },
            {
              do: 'Place the toilet',
              ask: '3B’s only toilet will not flush. Where does it go?',
              replies: ['Routine', 'Urgent: an essential service is out', 'Emergency: call 911'],
              right: 1,
              why: 'With one toilet, it is an essential service. If there were a second one, it could be routine.',
            },
            {
              do: 'Place the refrigerator',
              ask: 'Food is spoiling in 2A’s warm refrigerator. Where does it go?',
              replies: ['Urgent: food is at risk today', 'Routine', 'Emergency'],
              right: 0,
              why: 'A refrigerator is an essential service and food is at stake. It is urgent, handled today.',
            },
            {
              do: 'Set the order',
              see: 'The baby’s heat and the broken lock go first. Then the toilet and refrigerator, both today. The alarm battery is a quick same-day stop. The dishwasher drip is routine: stop using it, fix it this week.',
            },
          ],
          record: 'In your own words: which two of the five questions most help you tell danger or damage?',
          after: 'Six calls, one clear order. The questions made the order.',
        },
      },
      {
        say: 'These are the mistakes people really make. Each one is easy to avoid once you can name it.',
        board: {
          title: 'Common triage mistakes',
          lines: [
            'Sorting by who is loudest',
            'Writing “fixed” with no callback',
            'Closing orders only to improve the numbers',
            'Guessing instead of asking',
          ],
        },
      },
      { say: 'Write the answers to the five questions into the work order. The tech who arrives at 2 AM should not have to call and ask the basics.' },
      { say: 'Sometimes the answers change. A drip becomes a flood by the time the tech arrives. Re-sort the order, and tell the resident what changed.' },
      { say: 'After-hours calls follow the same rules. Give every resident an emergency number, and say plainly what counts as an emergency.' },
      { say: 'Now the numbers. Your work order system keeps data. Three figures tell you how the team is really doing. Copy them.' },
      {
        say: 'The first two measure speed. The third tells you whether the fixes hold.',
        board: {
          title: 'Three numbers',
          lines: [
            'On-time rate: closed in target ÷ all closed',
            'Average days to close: total days ÷ orders',
            'Repeat rate: reopened orders ÷ all closed',
            'A repeat means the first fix did not hold',
            'Look at the oldest open order every week',
          ],
        },
      },
      {
        solve: {
          title: 'Average days to close',
          prompt: 'Five orders closed in 1, 2, 2, 3 and 7 days. What is the average number of days to close?',
          answer: 3,
          tolerance: 0.05,
          unit: 'days',
          hints: [
            'Add the five numbers of days.',
            'The total is 15. Divide by 5 orders.',
          ],
          solution: '1 + 2 + 2 + 3 + 7 = 15 days. 15 ÷ 5 = 3 days on average.',
          after: 'Three days. But notice the seven-day order dragging it up. The average hides it. Always look at the oldest one too.',
        },
      },
      {
        solve: {
          title: 'The repeat rate',
          prompt: 'This quarter 60 work orders were closed, and 9 of them were reopened within 30 days because the repair did not hold. What is the repeat rate?',
          answer: 15,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the reopened orders by all the closed orders: 9 ÷ 60.',
            '9 ÷ 60 = 0.15. Move to a percent.',
          ],
          solution: '9 ÷ 60 = 0.15, which is 15%. A high repeat rate points to a pattern: the same part, the same tech or the same unit.',
          after: 'Fifteen percent. Find the pattern, not the person to blame.',
        },
      },
      {
        check: {
          ask: 'Which number tells you that repairs are not holding?',
          replies: ['The on-time rate', 'The number of requests', 'The repeat rate', 'The average days to close'],
          right: 2,
          why: 'A repeat means the same problem came back after the order was closed. On-time and average days only measure speed.',
        },
      },
      { pause: 'Any questions on the five questions, the hard cases or the numbers?' },
      {
        explain: {
          ask: 'Explain why you ask questions before sorting a request, and name two of them.',
          look: ['danger', 'worse', 'water', 'shut', 'ask', 'access'],
          model: 'Callers cannot sort their own problems, so I ask. I ask whether anyone is in danger and whether it is getting worse, like spreading water. Those two tell me emergency from urgent from routine.',
        },
      },
    ],
    recap: [
      'Ask five questions every time: what, danger, spreading, can it be shut off, and access.',
      'Water through a light, a lock that will not secure, and no heat in freezing weather are emergencies, whatever the caller’s tone.',
      'On-time rate and average days measure speed. The repeat rate shows whether fixes hold.',
      'Look at the oldest open order each week, and never close an order without the callback.',
    ],
    words: [
      { term: 'triage', means: 'sorting requests by how much danger and damage each one carries' },
      { term: 'on-time rate', means: 'the share of work orders closed within their target time' },
      { term: 'repeat rate', means: 'the share of closed work orders that had to be reopened' },
      { term: 'callback', means: 'checking with the resident that a repair really fixed the problem' },
      { term: 'essential service', means: 'something a home needs to be livable, such as heat, hot water, a toilet or a working lock' },
    ],
    homework: {
      deed: 'Build a request form and a log, and sort eight sample requests',
      how: '1. In a spreadsheet or on paper make a one-page request form with the five questions. 2. Make a log with columns: date, unit, request, priority, date closed. 3. Invent eight realistic requests (include one that fools people, like water through a light) and sort each. 4. Add made-up closing dates and compute the average days to close and the repeat rate. 5. Keep the file to show.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'pm202-8',
    title: 'Costing the plan: reserves, turns and bids',
    minutes: 13,
    goals: [
      'Turn a replacement cost and a life into a yearly reserve',
      'Cost a unit turn line by line and total a year of upkeep',
      'Level two bids so they cover the same work',
    ],
    steps: [
      {
        say: 'A plan means nothing until it has numbers. The owner’s question is always the same: what will it cost, and when?',
        board: {
          title: 'Costing the Plan',
          lines: [
            'Reserves: save a little each year for what wears out',
            'Turns: cost them line by line, not by guess',
            'Bids: compare the same scope',
            'Show your math to the owner',
          ],
        },
      },
      { say: 'Start with reserves. Every machine fails someday. A reserve is money set aside a little at a time, so that day is a planned expense and not a shock.' },
      {
        say: 'The math is one division. Copy this worked case.',
        board: {
          title: 'Reserve per year',
          lines: [
            'Reserve a year = replacement cost ÷ expected life',
            'Roof: $48,000 ÷ 20 years = $2,400 a year',
            'Per unit: $2,400 ÷ 24 units = $100 a year',
            'Per unit a month: $100 ÷ 12 = $8.33',
          ],
        },
      },
      {
        solve: {
          title: 'A boiler’s reserve',
          prompt: 'A 24-unit building’s boiler costs $36,000 and lasts about 20 years. What reserve per unit per month should the budget carry?',
          answer: 6.25,
          tolerance: 0.01,
          unit: 'dollars per unit per month',
          hints: [
            'Yearly reserve: $36,000 ÷ 20 years.',
            '$1,800 a year. Divide by 24 units, then by 12 months.',
          ],
          solution: '36,000 ÷ 20 = $1,800 a year. 1,800 ÷ 24 = $75 a unit a year. 75 ÷ 12 = $6.25 a unit a month.',
          after: 'Six dollars and a quarter. Owners rarely mind a steady $6 a unit. They hate a surprise $36,000.',
        },
      },
      { say: 'Watch your units. A yearly figure and a monthly one differ by a factor of twelve. Say which one you mean, every single time.' },
      { say: 'Next, a unit turn. Cost it line by line: paint, flooring touch-up, cleaning, rekeying, repairs, trash-out. A single guess is how budgets go wrong.' },
      {
        say: 'These are example prices for a two-bedroom. Use your own market’s prices when you plan.',
        board: {
          title: 'A turn budget',
          lines: [
            'Paint: $450',
            'Carpet clean and small repairs: $225',
            'Deep clean: $200',
            'Rekey and alarm batteries: $85',
            'Trash-out and supplies: $90',
          ],
        },
      },
      {
        solve: {
          title: 'The turn total',
          prompt: 'A turn costs paint $450, carpet $225, cleaning $200, rekey $85 and trash-out $90. A $240 dishwasher repair is added. What is the total?',
          answer: 1290,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Add the five lines first: 450 + 225 + 200 + 85 + 90.',
            'They total $1,050. Add the $240 repair.',
          ],
          solution: '450 + 225 + 200 + 85 + 90 = $1,050. Adding the $240 repair gives $1,290.',
        },
      },
      { say: 'A reserve that runs a little high leaves room for what you did not see. Prices also rise, so review every figure once a year with fresh quotes.' },
      { say: 'Keep the true cost of every turn in a spreadsheet. After ten turns you have your own averages, better than any list, and the budget can use them.' },
      { say: 'Now bids. Two bids can look far apart because they cover different work. Before comparing prices, make the scopes match. That is called leveling.' },
      {
        say: 'Copy the four steps. A level comparison is the only fair one.',
        board: {
          title: 'Leveling bids',
          lines: [
            'List every item that either bid covers',
            'Mark what each bid leaves out',
            'Add each missing item, at the other bid’s price',
            'Compare totals, then warranty and insurance',
          ],
        },
      },
      {
        solve: {
          title: 'Level the gutter bids',
          prompt: 'Bid A is $2,600 with everything included. Bid B is $1,850, but new downspouts ($480) and haul-away ($190) are extra. What is B’s total for the same work?',
          answer: 2520,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'B leaves two items out. Find their prices.',
            'Add $480 and $190 to B’s $1,850.',
          ],
          solution: '1,850 + 480 + 190 = $2,520. After leveling, B is $80 below A.',
          after: 'The gap shrank from $750 to $80. That is why you level before you compare.',
        },
      },
      {
        check: {
          ask: 'Leveled, B is $2,520 and A is $2,600. A has a two-year warranty and insurance papers. B has neither. What do you tell the owner?',
          replies: [
            'B wins on price alone',
            'A costs $80 more but is covered and insured, so recommend A unless B proves insurance',
            'Pick by coin flip',
            'Ask for a third bid and decide nothing',
          ],
          right: 1,
          why: '$80 is a small price for a warranty and proof of insurance. An uninsured contractor can cost the owner far more than $80.',
        },
      },
      {
        check: {
          ask: 'How is a yearly reserve for one machine worked out?',
          replies: [
            'Wait for it to fail',
            'Replacement cost ÷ expected life',
            'Replacement cost × expected life',
            'Ask the vendor for a number',
          ],
          right: 1,
          why: 'Spreading the replacement cost over its life tells you what to set aside each year so that failure day is already paid for.',
        },
      },
      {
        lab: {
          title: 'The budget on the table',
          at: 0,
          intro: 'Come to the demonstration table. Hector laid out cards for a twelve-unit building. You build its yearly upkeep budget from them.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Twelve tank water heaters at $1,400 each, ten-year life. Furnace filters: 12 units, 4 changes a year, $8 a filter. Gutters cleaned twice a year at $300 a visit. Smoke alarm batteries: $60 a year.',
            },
            {
              do: 'Price the water heaters',
              ask: 'What reserve a year covers all twelve heaters?',
              replies: ['$1,680', '$16,800', '$140'],
              right: 0,
              why: '12 × $1,400 = $16,800 for all of them. Spread over a 10-year life, that is $1,680 a year, about 1.2 heaters replaced each year.',
            },
            {
              do: 'Price filters and gutters',
              see: 'Filters: 12 × 4 × $8 = $384. Gutters: 2 × $300 = $600. Batteries: $60.',
            },
            {
              do: 'Add up the year',
              ask: 'Heaters $1,680, filters $384, gutters $600, batteries $60. What is the year’s total?',
              replies: ['$2,624', '$2,724', '$2,824'],
              right: 1,
              why: '1,680 + 384 = 2,064. Add 600 to get 2,664. Add 60 to get $2,724.',
            },
            {
              do: 'Per unit',
              see: '$2,724 ÷ 12 units = $227 a unit a year, about $19 a unit a month. That is the number an owner can plan on.',
            },
          ],
          record: 'In your own words: how would you explain a reserve to an owner who has never heard the word?',
          after: 'A number the owner can see, from a method they can check. That is what costing a plan means.',
        },
      },
      { say: 'Ask what a warranty covers and who honors it: the contractor, the manufacturer or both. A warranty is only as good as the company behind it.' },
      { say: 'The owner reads the total first and the reasons second. Put the number at the top of the page and your math underneath, where it can be checked.' },
      { pause: 'Questions about reserves, turn budgets or leveling bids?' },
      {
        note: {
          prompt: 'In your own words: explain a reserve and leveling a bid, each in one or two sentences, as you would to an owner.',
          example: 'A reserve is money saved each year, replacement cost divided by years of life, so a big repair is already paid for. Leveling means adding what a cheap bid leaves out before comparing.',
        },
      },
    ],
    recap: [
      'Reserve a year = replacement cost ÷ expected life. Divide again by units, then by 12, for a monthly figure.',
      'Cost a turn line by line, and keep every real turn’s cost to build your own averages.',
      'Level bids first: add what each leaves out, then compare totals, warranties and insurance.',
      'Show the owner your math. A number that can be checked is a number that gets approved.',
    ],
    words: [
      { term: 'reserve', means: 'money set aside a little at a time to pay for a future replacement' },
      { term: 'leveling', means: 'adjusting bids so they cover the same work before comparing prices' },
      { term: 'line item', means: 'one separately priced part of a budget or a bid' },
      { term: 'scope', means: 'the exact work a price covers' },
    ],
    homework: {
      deed: 'Price a year of upkeep for a 12-unit building from real prices',
      how: '1. Choose five items from this class (filters, smoke alarm batteries, a water heater, gutter cleaning, a turn’s paint). 2. Look up a real price for each from a store website, or call a local company, and write the source. 3. Build a table: item, price, how often or life, cost per year. 4. Total it and divide by 12 units. 5. Keep the table and your sources.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'pm202-9',
    title: 'A coordinator’s Monday: the queue, the plan and the reply',
    minutes: 14,
    goals: [
      'Read a weekend queue and plan one tech’s day around it',
      'Record a work order the way a team does, with photos and notes',
      'Write a reply that tells a resident what, when and who',
    ],
    steps: [
      {
        say: 'Now we leave the exercises and go to work. Meet Maple Court: sixty apartments, one tech named Hector, and you as coordinator. It is Monday, 8 AM.',
        board: {
          title: 'On the Job: Monday Morning',
          lines: [
            'The case: 60 units and a weekend’s requests',
            'Sort, batch and schedule the day',
            'Tools: work order software, photos, a spreadsheet',
            'The reply: what, when and who',
          ],
        },
      },
      { say: 'Over the weekend, fourteen requests came in by portal, phone and the office door. Read all of them before you send anyone anywhere.' },
      { say: 'Most managers use property management software, such as AppFolio or Buildium, or a simpler shared tool. The names differ. The fields do not.' },
      {
        say: 'Every work order record holds the same things. Copy them.',
        board: {
          title: 'A work order record',
          lines: [
            'Unit, resident, phone, and permission to enter',
            'What is wrong, in the resident’s own words',
            'Priority, assigned tech and target date',
            'Photos before and after, parts used, time spent',
            'Notes, and the resident’s confirmation at the end',
          ],
        },
      },
      { say: 'Keep the resident’s own words in the record. “Rattling noise” may be a loose blade or a failing motor. Let the tech find out which.' },
      { say: 'Sorting by priority is lesson seven. Today the new skill is planning the day. Emergencies go now. Everything else is batched to save steps.' },
      {
        say: 'Batching is the coordinator’s craft. Copy how it works.',
        board: {
          title: 'Plan the day',
          lines: [
            'Emergencies first, always',
            'Group jobs by building, then by floor',
            'Group by kind: all the filters, all the alarms',
            'Check the parts before he leaves the shop',
            'Leave an hour open for what walks in',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a sensible way to group a tech’s jobs for the day?',
          replies: ['By the resident’s last name', 'By when they moved in', 'At random', 'By building and floor, with emergencies first'],
          right: 3,
          why: 'Grouping by place saves walking, and emergencies never wait for a route. The tech finishes a building before moving to the next.',
        },
      },
      {
        solve: {
          title: 'How long is Hector’s day?',
          prompt: 'Hector has seven jobs of 45, 30, 60, 20, 90, 35 and 40 minutes. Add 10 minutes of walking and fetching parts for each job. How many hours is that?',
          answer: 6.5,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Add the seven job times in minutes.',
            'The jobs total 320 minutes. Add 7 × 10 minutes of walking, then divide by 60.',
          ],
          solution: 'Jobs: 45 + 30 + 60 + 20 + 90 + 35 + 40 = 320 min. Walking: 7 × 10 = 70 min. Total 390 min ÷ 60 = 6.5 hours.',
          after: 'Six and a half hours of work in a day with lunch and surprises. Move the two least urgent jobs to Tuesday, and tell those residents so.',
        },
      },
      { say: 'This is honest planning. Overbooking a tech means every resident gets a late, rushed visit. Promise Tuesday, and arrive on Tuesday.' },
      { say: 'Now the message. A resident who hears nothing assumes nothing is being done. Reply the same day, in plain words, and say what, when and who.' },
      {
        say: 'A good reply has four parts. You will use all four in a minute.',
        board: {
          title: 'A good reply',
          lines: [
            'Thanks, and what you understood the problem to be',
            'What happens next, and who is coming',
            'When: a day and a time window',
            'How to reach you if it gets worse',
          ],
        },
      },
      {
        check: {
          ask: 'A resident reported a dripping faucet. Which reply is best?',
          replies: [
            'Got it.',
            'We will send someone soon.',
            'Thanks, Maria. Hector fixes the faucet Thursday, 9 to noon. Call us if it runs.',
            'Plumbers are busy right now. Please be patient.',
          ],
          right: 2,
          why: 'It names the person, the day, a window and a way to reach you. “Soon” and “got it” leave the resident guessing.',
        },
      },
      {
        code: {
          title: 'Reply to Dana in 2B',
          kind: 'write',
          prompt: 'Dana’s bathroom fan in 2B stopped working. Hector can come Thursday between 9 AM and noon. Write her a reply that says what you understood, who is coming and when, and how to reach you.',
          starter: 'Got your message. We will send someone.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Names the day, Thursday', uses: 'Thursday', flags: 'i' },
            { name: 'Gives the time window, ending at noon', uses: 'noon', flags: 'i' },
            { name: 'Names who is coming, Hector', uses: 'Hector' },
            { name: 'Tells her how to reach you', uses: '\\b(call|text|phone|reach|reply)\\b', flags: 'i' },
            { name: 'Avoids the vague word “soon”', lacks: '\\bsoon\\b', flags: 'i' },
          ],
          hints: [
            'Begin by thanking her and saying what you understood: the bathroom fan in 2B has stopped.',
            'Then say who is coming and when: Hector, Thursday, between 9 AM and noon.',
            'End with how she can reach you if something changes, such as calling the office.',
          ],
          solution: 'Hi Dana, thanks for letting us know that the bathroom fan in 2B has stopped working. Hector, our maintenance tech, will come on Thursday between 9 AM and noon to look at it and fix it. If you cannot be home, reply and tell me whether he may enter. If the fan smells like something is burning before then, switch it off and call the office right away.',
          after: 'Clear, short and kind. That is a reply a resident remembers.',
        },
      },
      { say: 'Close the loop at day’s end. Check which orders are still open, and give each one a day, so no request sits without an owner.' },
      { say: 'Photos finish the record. Take one before and one after every repair, and name the files with the unit and the date. They settle arguments later.' },
      {
        lab: {
          title: 'The Monday queue',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the weekend’s fourteen requests on the screen. You and Hector work out the morning.',
          steps: [
            {
              do: 'Read the queue',
              see: 'Fourteen requests. Three matter first: a gas smell in 1A, a growing ceiling stain in 5B and a resident locked out of 3C. The rest are small: bulbs, a stuck window, a drip and a mailbox door.',
            },
            {
              do: 'Choose the first call',
              ask: 'Which request goes first?',
              replies: ['The faucet drip', 'The gas smell in 1A', 'The mailbox door'],
              right: 1,
              why: 'A gas smell is danger now. Everyone out, call 911 and the gas company from outside, and warn the neighbors. Nothing else comes first.',
            },
            {
              do: 'Handle the lockout',
              ask: 'A resident is locked out of 3C. How do you handle it?',
              replies: [
                'Tell them to wait until Thursday',
                'Check the lease and photo ID, then let them in',
                'Let in anyone who says they live there',
              ],
              right: 1,
              why: 'A lockout is urgent. But letting a stranger in is how break-ins happen. Confirm the person is on the lease before you open the door.',
            },
            {
              do: 'Batch the small jobs',
              see: 'Five of the small jobs are in the same building. Hector does all five in one trip with the bulbs and tools on one cart. The faucet and the window wait until Tuesday.',
            },
            {
              do: 'Tell the Tuesday residents',
              ask: 'The faucet visit is Tuesday, not today. What do you send?',
              replies: [
                'Nothing, they will see him on Tuesday',
                'A same-day message with Tuesday and a time window',
                'A message on Tuesday afternoon',
              ],
              right: 1,
              why: 'Silence reads as neglect. A message today with a day and a window lets the resident plan and keeps their trust.',
            },
          ],
          record: 'In your own words: what four things go into every reply to a resident?',
          after: 'That was one Monday. Do it well and Tuesday is quiet.',
        },
      },
      { pause: 'Any questions about the queue, batching or the reply?' },
      {
        note: {
          prompt: 'In your own words: how would you plan a day for one tech with fourteen new requests?',
          example: 'Emergencies first. Then group the rest by building and by kind of job, check the parts, leave an hour open, and send each resident a day and a time window.',
        },
      },
    ],
    recap: [
      'A work order holds the unit, the problem, the priority, the tech, photos and the resident’s confirmation.',
      'Plan a tech’s day honestly: emergencies first, batch by building and by kind, and leave room for surprises.',
      'Every reply says what you understood, what happens, who and when, and how to reach you.',
      'Take photos before and after, and name them by unit and date.',
    ],
    words: [
      { term: 'queue', means: 'the list of open work orders waiting to be done' },
      { term: 'batching', means: 'grouping similar jobs or nearby jobs so they are done in one trip' },
      { term: 'time window', means: 'a block of hours, such as 9 to noon, in which a visit will happen' },
      { term: 'resident portal', means: 'the website or app where residents send requests and see their status' },
    ],
    homework: {
      deed: 'Plan a sample day and write three replies to residents',
      how: '1. Invent a queue of ten requests for a 40-unit building, with a time estimate for each. 2. Sort the emergencies out, group the rest by building and kind, and total the tech’s hours with 10 minutes of walking per job. 3. Move jobs to the next day until the day fits in about six hours. 4. Write three replies, each with what, who, when and how to reach you. 5. Keep the plan and the replies.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'pm202-10',
    title: 'The 2 AM call: a burst pipe and the incident report',
    minutes: 14,
    goals: [
      'Run the first hour of a water emergency in the right order',
      'Write an incident report that sticks to facts',
      'Say what a manager can and cannot promise a resident',
    ],
    steps: [
      {
        say: 'Sunday, 2:10 AM. The on-call phone rings. A resident in 2C says water is pouring through her ceiling. Above her, 3C has a burst supply line.',
        board: {
          title: 'The 2 AM Call',
          lines: [
            'The case: a burst supply line in 3C floods 2C',
            'The first hour: people, water, power, calls',
            'The record: photos, times, the report',
            'The message to the owner',
          ],
        },
      },
      { say: 'Most teams run an on-call plan. One person holds the phone each night, and residents have the number. At 2 AM nobody wants to improvise.' },
      {
        say: 'The first hour has an order. Copy it. Following it is what keeps a bad night from becoming a bad month.',
        board: {
          title: 'The first hour',
          lines: [
            'People first: is everyone out of the wet area and safe?',
            'Stop the water: the fixture, the unit, then the main',
            'Power: stay clear of wet outlets and light fixtures',
            'Call the restoration company, then the owner',
            'Photograph everything before anything is moved',
          ],
        },
      },
      { say: 'Start with people. Ask whether anyone is hurt, and tell residents to stay out of the wet area. Never walk into standing water near outlets.' },
      { say: 'Then the water. Your list of shutoffs from lesson one pays off now: the unit’s valve if it has one, else the building’s main.' },
      { say: 'Water near a ceiling light or outlets means electricity is in play. Cut that circuit at the panel only if the panel is dry and safe to reach.' },
      { say: 'If you cannot do that safely, call the fire department or the utility, and keep everyone away until someone qualified arrives.' },
      {
        check: {
          ask: 'Water is pouring through a ceiling light in 2C. What does the light add to the danger?',
          replies: [
            'Nothing, it is only water',
            'A shock risk, so keep people clear and cut that circuit only if the panel is safe',
            'It will only stain the ceiling',
            'The resident should flip the light switch off at the wall',
          ],
          right: 1,
          why: 'Water and wiring together can shock. A switch near wet fixtures is no place to reach. Keep people clear and cut power from a dry, safe panel.',
        },
      },
      {
        say: 'Drying has a clock. Wet drywall and carpet can grow mold within about 24 to 48 hours, so the restoration call cannot wait for morning.',
        board: {
          title: 'Drying has a clock',
          lines: [
            'Wet drywall and carpet can grow mold in 24 to 48 hours',
            'Call a restoration company that answers all night',
            'They run fans and dehumidifiers and cut out what is lost',
            'Keep two company numbers in the on-call plan',
          ],
        },
      },
      { say: 'When the water is stopped and help is coming, write it down. An incident report is a plain record of what happened, when, and what you did.' },
      {
        say: 'Stick to what you know. Copy the parts of the report.',
        board: {
          title: 'The incident report',
          lines: [
            'Date, time, and who reported it',
            'Where: which units and areas are affected',
            'What happened, as known, with no guesses at blame',
            'What you did, with times',
            'Who was told: owner, vendors, residents, insurer',
          ],
        },
      },
      { say: 'Facts only. “A supply line under the 3C sink separated at 2:04 AM” is a fact. “The tenant broke it” is a guess, and it could cost the owner later.' },
      { say: 'Tell the owner right away by phone or text, then in writing. Owners and insurers have deadlines, and a late notice can hurt a claim. Check the policy.' },
      { say: 'Now, promises. A resident’s belongings are usually covered by their own renter’s insurance, not the owner’s. Never promise to pay.' },
      {
        check: {
          ask: 'A resident asks, “Will you replace my ruined couch?” What is the best answer?',
          replies: [
            'Yes, do not worry about it',
            'That is not our problem',
            'I will document it and pass it to the owner. Please call your renter’s insurer',
            'Ask your neighbor above you',
          ],
          right: 2,
          why: 'You cannot promise what the owner has not agreed to. Record the damage, pass it on, and point the resident to their own insurance without blaming anyone.',
        },
      },
      {
        lab: {
          title: 'The wet ceiling',
          at: 2,
          intro: 'Come into the model unit. We are running the 2 AM call as a drill. Hector is on the phone, and you write down what matters.',
          steps: [
            {
              do: 'Find the shutoff',
              see: 'Under the 3C vanity the sink’s supply valve is closed. The water has stopped. A towel is dark where the line let go, and the floor is wet.',
            },
            {
              do: 'Read the damage in 2C',
              see: 'The 2C ceiling bulges where wet drywall has pooled water. The carpet by the wall is soaked, and a moisture meter reads high at the baseboard.',
            },
            {
              do: 'Photograph in order',
              ask: 'What do you photograph first?',
              replies: [
                'The wet areas as they are, before anything is moved',
                'Only the repaired pipe',
                'Only the resident’s belongings',
              ],
              right: 0,
              why: 'Evidence comes first. Once things are moved or mopped, the record of how the damage looked is gone for good.',
            },
            {
              do: 'Write the first line',
              ask: 'Which is the best first line of the incident report?',
              replies: [
                'The 3C tenant caused this by neglect',
                'At 2:04 AM a supply line under the 3C sink separated, and water reached 2C below',
                'Probably an old pipe',
              ],
              right: 1,
              why: 'It states the time, place and event as known. Guesses about cause or blame do not belong in a report.',
            },
            {
              do: 'Make the calls',
              see: 'Hector calls the restoration company’s 24-hour line, then texts the owner a short note: what happened, what is done, what comes next. Fans arrive at 4:30 AM.',
            },
          ],
          record: 'In your own words: what are the first five things you do in a water emergency, in order?',
          after: 'People, water, power, calls, record. In that order, every time.',
        },
      },
      { pause: 'Any questions about the first hour or the report?' },
      {
        explain: {
          ask: 'Explain the first hour of a burst pipe emergency in order, and say what goes in the incident report.',
          look: ['people', 'water', 'power', 'restoration', 'owner', 'photos'],
          model: 'First I make sure people are safe. Then I stop the water, keep clear of wet power, and call a restoration company and the owner. I photograph everything, and write the report with facts and times, never blame.',
        },
      },
    ],
    recap: [
      'The first hour runs in order: people, stop the water, mind the power, make calls, then photograph and record.',
      'Mold can start in 24 to 48 hours, so call a restoration company the same night.',
      'An incident report holds facts and times: what happened, where, what you did and who was told. Never guess at blame.',
      'Tell the owner at once. Promise residents only that you will document and pass it on.',
    ],
    words: [
      { term: 'on-call', means: 'being the person who answers the emergency phone after hours' },
      { term: 'restoration company', means: 'a firm that dries and repairs a building after water or fire damage' },
      { term: 'incident report', means: 'a factual written record of an emergency and what was done about it' },
      { term: 'renter’s insurance', means: 'a policy that covers a resident’s own belongings' },
    ],
    homework: {
      deed: 'Make an emergency card for your home and post it',
      how: '1. On one page write: your address, the numbers for 911, the gas company, the electric company and a plumber. 2. Write where the water main shutoff and the panel are, from your own walk-through. 3. Add the first steps for a gas smell, a burst pipe and a fire, in one line each. 4. Print or copy it by hand, and post it where everyone at home can see it. 5. Keep a photo of the posted card.',
      link: 'https://www.ready.gov',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'pm202-11',
    title: 'Safety on the job: chemicals, old paint and the memo',
    minutes: 14,
    goals: [
      'Read a safety data sheet before using a chemical',
      'Spot when an older building’s paint or ceiling needs a specialist',
      'Write a short memo that tells an owner what the rule requires',
    ],
    steps: [
      {
        say: 'Back at Maple Court. Unit 4B is empty, the building is old, and the painter starts Monday. Before anyone scrapes a wall, ask what is on it.',
        board: {
          title: 'Safety on the Job',
          lines: [
            'The case: turning a unit in an older building',
            'Chemicals and the safety data sheet',
            'Old paint, old ceilings, old floors',
            'A short memo to the owner',
          ],
        },
      },
      { say: 'Older buildings can hide three hazards worth knowing by name. You never test or remove them yourself. You spot them and call a specialist.' },
      {
        say: 'Copy them down. The key phrase on the last line is the one to remember.',
        board: {
          title: 'Hazards in older buildings',
          lines: [
            'Lead paint: homes built before 1978',
            'Asbestos: some old floor tile, pipe wrap, textured ceilings',
            'Mold: grows in damp materials within a day or two',
            'Do not sand, scrape or cut what you cannot identify',
          ],
        },
      },
      { say: 'In the U.S., for housing built before 1978, landlords must give residents a lead warning statement and an EPA pamphlet before a lease begins.' },
      { say: 'Work that disturbs paint in such a home, like sanding, scraping or tearing out walls, generally needs an EPA-certified firm using lead-safe methods.' },
      { say: 'Some small jobs are exempt, and rules differ by state. When unsure, do not guess. Ask the EPA, your state agency, or a certified firm.' },
      {
        check: {
          ask: 'A unit built decades before 1978 needs its walls scraped before painting. Hector has no lead training. What is right?',
          replies: [
            'Scrape carefully, then paint',
            'Sand it outside the unit',
            'Hold the scraping until a certified lead-safe firm is hired or an exemption is confirmed',
            'Have the resident scrape it',
          ],
          right: 2,
          why: 'Scraping old paint can spread lead dust that harms children. The work waits for a certified firm or a confirmed exemption.',
        },
      },
      { say: 'Now chemicals. Cleaners, paint, solvents and drain openers are hazardous. Each product has a safety data sheet, an SDS, from its maker.' },
      {
        say: 'The sheet tells you how to use the product safely and what to do when it goes wrong. Copy what to look for.',
        board: {
          title: 'Reading an SDS',
          lines: [
            'Hazards: what it is and how it can harm',
            'First aid: what to do after a splash or fumes',
            'Handling and storage: gloves, air, what to keep apart',
            'Disposal: never down the drain unless it says so',
          ],
        },
      },
      { say: 'Some products must never touch each other. Bleach and ammonia cleaners together make a toxic gas. Never mix cleaners, and never in a closed bathroom.' },
      {
        check: {
          ask: 'Which pair of products must never be mixed?',
          replies: ['Soap and water', 'Vinegar and water', 'Baking soda and water', 'Bleach and an ammonia cleaner'],
          right: 3,
          why: 'Bleach and ammonia release toxic fumes. The SDS of a cleaner lists what it must not be mixed with. Read it before you combine anything.',
        },
      },
      { say: 'In the U.S., OSHA’s hazard communication rule has employers keep an SDS for each chemical where staff can reach it, and teach staff to read it.' },
      { say: 'Gear matches the sheet: gloves, goggles, fresh air, a respirator where it says so. On a ladder, keep three points of contact.' },
      {
        lab: {
          title: 'The label and the sheet',
          at: 0,
          intro: 'Come to the demonstration table. Hector put out a bottle of drain opener and its safety data sheet. Let’s read the two together.',
          steps: [
            {
              do: 'Read the label',
              see: 'The bottle says DANGER and “causes severe skin burns and eye damage.” A pictogram shows a hand and a surface being eaten away. That is a corrosive.',
            },
            {
              do: 'Find the first aid',
              ask: 'A splash gets in a tech’s eye. Where in the sheet do you look, and what does it say?',
              replies: [
                'Disposal: pour out the rest',
                'First aid: rinse with water as the sheet directs, and get medical help',
                'Storage: close the cabinet',
              ],
              right: 1,
              why: 'The first-aid section says what to do in the first minutes. Seconds count, so a tech should know where it is before anything is opened.',
            },
            {
              do: 'Check what to keep apart',
              see: 'Under handling the sheet reads: do not mix with acids, bleach or ammonia products. Hector moves the drain opener to a shelf away from the cleaners.',
            },
            {
              do: 'Check the building’s age',
              see: 'The office file says unit 4B was built before 1978, and one window frame has chipped paint. Hector touches nothing and adds a note to the work order.',
            },
            {
              do: 'Decide what the order says',
              ask: 'What goes in the work order for 4B’s walls?',
              replies: [
                'Paint Monday as planned',
                'Hold the scraping, get a lead-safe assessment or certified firm, tell the owner',
                'Ask the resident’s child to help',
              ],
              right: 1,
              why: 'Paint can wait a few days. A child’s lead exposure cannot be undone. The work order holds the job and the owner hears why.',
            },
          ],
          record: 'In your own words: what two things do you check before using a chemical or disturbing old paint?',
          after: 'A minute with the label and the building file keeps a crew and a family safe.',
        },
      },
      { say: 'Alarms are safety too. Put smoke alarms in every bedroom and on every level. Many states also require carbon monoxide alarms. Check yours.' },
      {
        say: 'Now the result. Tell the owner in a short memo what you found, the rule, the cost and the time. Owners decide faster when they see the choice.',
        board: {
          title: 'The owner memo',
          lines: [
            'The problem, in one sentence',
            'What the rule requires, and where you checked',
            'Options, with cost and time',
            'Your recommendation, and what you need from them',
          ],
        },
      },
      {
        solve: {
          title: 'Paint for one bedroom',
          prompt: 'A bedroom is 12 by 10 feet with 8-foot walls. Doors and a window take up 55 square feet. A gallon covers about 350 square feet, and the walls get two coats. How many whole gallons do you buy?',
          answer: 2,
          unit: 'gallons',
          hints: [
            'Wall area: the room’s perimeter is 44 feet. Multiply by 8, then subtract 55.',
            'That is 297 square feet. Double it for two coats, then divide by 350 and round up.',
          ],
          solution: 'Perimeter 44 ft × 8 ft = 352 sq ft. Subtract 55 = 297 sq ft. Two coats = 594 sq ft. 594 ÷ 350 = 1.7, so buy 2 gallons.',
          after: 'Round up. A half-empty can is cheaper than a second trip.',
        },
      },
      { pause: 'Any questions about older buildings, safety data sheets or the memo?' },
      {
        note: {
          prompt: 'In your own words: write the first two lines of an owner memo about possible lead paint in unit 4B.',
          example: 'Unit 4B was built before 1978 and has chipped paint on a window frame. Federal rules generally require a certified lead-safe firm for scraping, so I recommend holding the paint job until one is hired.',
        },
      },
    ],
    recap: [
      'Older buildings can hold lead paint, asbestos and mold. You recognize them and bring in a specialist, never scrape or cut them yourself.',
      'In the U.S., disturbing paint in pre-1978 housing generally requires a certified lead-safe firm. Check the EPA and your state.',
      'Read the safety data sheet first: hazards, first aid, storage and what never to mix.',
      'Give the owner a short memo: the problem, the rule, the options with cost and time, and your recommendation.',
    ],
    words: [
      { term: 'safety data sheet (SDS)', means: 'the maker’s sheet on a chemical’s hazards, first aid, handling and disposal' },
      { term: 'lead paint', means: 'old paint containing lead, a hazard especially to young children, found in homes built before 1978' },
      { term: 'asbestos', means: 'a fiber once used in building products; harmful when its dust is breathed' },
      { term: 'corrosive', means: 'a substance that burns skin or eyes, or eats away at a surface' },
      { term: 'memo', means: 'a short written note that gives a decision-maker the facts and your recommendation' },
    ],
    homework: {
      deed: 'Read a safety data sheet and check your home’s age and alarms',
      how: '1. Pick one cleaner or chemical from your home and find its safety data sheet on the maker’s website (search the product name and “SDS”). 2. Write down its main hazard, its first aid step and what not to mix it with. 3. Find your home’s year built from your lease, deed or county records. 4. Check the date on each smoke alarm, and whether you have a carbon monoxide alarm. 5. Keep a one-page note of what you learned.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'pm202-12',
    title: 'Bids, contracts and the owner’s decision',
    minutes: 14,
    goals: [
      'Compare three bids on one sheet and check a contractor’s papers',
      'Name what a contract must hold, and handle a change order',
      'Present options to an owner and ask for a written decision',
    ],
    steps: [
      {
        say: 'Maple Court’s roof leaked in three places this winter. Hector patched it twice. Now it is your job to put a real choice in front of the owner.',
        board: {
          title: 'Bids, Contracts and the Owner',
          lines: [
            'The case: a 24-unit roof that keeps leaking',
            'Three bids on one comparison sheet',
            'The paper: contract, insurance, waivers',
            'The one-page recommendation',
          ],
        },
      },
      { say: 'Start with the facts. How old is the roof, where does it leak, and what has it cost? Your work order history is the evidence, so log everything.' },
      { say: 'Three contractors bid. You learned to compare the same scope. Now you put them on one sheet: one row for each line item and one column for each bid.' },
      {
        say: 'This is the comparison sheet. A spreadsheet is the usual tool.',
        board: {
          title: 'The bid comparison sheet',
          lines: [
            'Rows: tear-off, materials, labor, permits, disposal',
            'Columns: Bid A, Bid B, Bid C',
            'Add rows: warranty, start date, length of job',
            'Mark what each bid leaves out',
          ],
        },
      },
      {
        check: {
          ask: 'Bid C is the lowest, but its line for tearing off the old roof is blank. What should you do?',
          replies: [
            'Assume the tear-off is free',
            'Ask what C leaves out, add the tear-off price, then compare',
            'Throw C away and take the highest',
            'Say nothing and take C',
          ],
          right: 1,
          why: 'A blank line often means the work is not included. Add its cost before comparing, or the lowest bid may be the most expensive.',
        },
      },
      { say: 'Check the contractor’s papers: insurance certificate, a W-9 for taxes, any license your state or city requires, and references from similar jobs.' },
      { say: 'Call a reference. Was the job on time and on price? Would they hire the firm again? Ten minutes of calls beats ten months of trouble.' },
      {
        say: 'Then the contract. Copy what it must name. A job with no written contract is a job with no rules.',
        board: {
          title: 'What the contract names',
          lines: [
            'Scope and materials, by brand or grade',
            'Price, schedule and payment stages',
            'Permits, and who pays for them',
            'Warranty: workmanship and the manufacturer’s',
            'Change orders: only in writing, with a price',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through the roof, the contractor says extra work is needed and asks for more money. What protects the owner?',
          replies: [
            'Paying cash on the spot',
            'Saying yes by phone',
            'A written change order with its price, signed before the extra work starts',
            'Stopping the job and refusing to talk',
          ],
          right: 2,
          why: 'Extra work needs a written change order with a price, approved before it starts. Otherwise the final bill is a surprise nobody agreed to.',
        },
      },
      { say: 'Two more protections. Ask for a lien waiver with each payment, and especially the final one. Rules vary by state, so check yours.' },
      { say: 'Keep retainage from lesson four until the work passes inspection. Many cities require a roof permit, which the contractor usually pulls.' },
      { say: 'Ask about weather and the schedule. A roof opened up before rain needs a plan to keep the building dry each night.' },
      { say: 'Know your limit. The management agreement from PM 201 sets a spending amount above which the owner must approve in writing. A roof is far above it.' },
      {
        solve: {
          title: 'Patch or replace?',
          prompt: 'Patching the roof costs about $3,500 a year and the leaks keep coming. A new roof costs $42,000 and lasts 20 years. What does the new roof cost per year of life?',
          answer: 2100,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'Spread the cost over the years of life: $42,000 ÷ 20.',
            '42,000 ÷ 20 is the yearly cost of the new roof.',
          ],
          solution: '42,000 ÷ 20 = $2,100 a year. Patching costs $3,500 a year and does nothing for the damage the leaks cause.',
          after: 'Two thousand one hundred a year against thirty-five hundred. Owners hear numbers like that, in dollars a year. Add financing if there is any.',
        },
      },
      {
        say: 'Now the one-page recommendation. Put your pick near the top, and the evidence under it. Copy the parts.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'The problem and the evidence, in three sentences',
            'Options A, B and C: cost, time, warranty, risk',
            'What happens if the owner waits',
            'Your recommendation, and why',
            'What you need: a written approval by a date',
          ],
        },
      },
      {
        lab: {
          title: 'Three bids on the desk',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the three roof bids in a folder. You level them and decide what to tell the owner.',
          steps: [
            {
              do: 'Open the folder',
              see: 'Bid A: $46,000 all included, 15-year warranty, insurance attached. Bid B: $39,500, tear-off extra, no insurance paper. Bid C: $42,000 all included, 10-year warranty, insurance attached.',
            },
            {
              do: 'Level B',
              ask: 'B’s tear-off would add $4,800. What is B’s leveled price?',
              replies: ['$39,500', '$44,300', '$46,000'],
              right: 1,
              why: '39,500 + 4,800 = $44,300. Leveled, B is more than C, and it still has no insurance paper.',
            },
            {
              do: 'Check the papers',
              ask: 'Which bid can you not recommend yet, and why?',
              replies: [
                'A, because it costs the most',
                'B, because it has no proof of insurance',
                'C, because its warranty is the shortest',
              ],
              right: 1,
              why: 'Without proof of insurance, a worker’s fall or a damaged ceiling could land on the owner. Ask B for the certificate first.',
            },
            {
              do: 'Compare A and C',
              see: 'A costs $4,000 more than C and adds five years of warranty. Whether that is worth it is the owner’s call. Your memo lays out both with the cost per year of life.',
            },
            {
              do: 'Write the ask',
              ask: 'What does the memo ask the owner for?',
              replies: [
                'A written approval of one bid, with a start date',
                'Nothing, it is only for their information',
                'A verbal yes in the hallway',
              ],
              right: 0,
              why: 'A written approval protects both of you and meets the management agreement’s approval rule.',
            },
          ],
          record: 'In your own words: what goes on a bid comparison sheet, and what do you check before recommending a bid?',
          after: 'Three bids, one sheet, one clear ask. That is how a big repair gets decided.',
        },
      },
      { pause: 'Questions on bids, contracts or the recommendation?' },
      {
        explain: {
          ask: 'Explain how you would present a $40,000 repair to an owner, from the bids to the decision.',
          look: ['bids', 'level', 'options', 'cost', 'risk', 'approval'],
          model: 'I level the bids on one sheet and check each contractor’s insurance and references. Then I write one page: the problem, the options with cost and risk, what waiting costs, my pick, and a written approval by a date.',
        },
      },
    ],
    recap: [
      'Put every bid on one sheet, mark what each leaves out, and check insurance, license and references before recommending.',
      'A contract names the scope, price, schedule, payment stages, permits, warranty and a written change order process.',
      'Ask for lien waivers, hold retainage and know your own spending limit under the management agreement.',
      'Give the owner one page: the problem, the options, the cost of waiting, your pick, and a written approval to sign.',
    ],
    words: [
      { term: 'bid comparison sheet', means: 'a table showing each bid’s line items side by side so they can be compared fairly' },
      { term: 'change order', means: 'a written, priced agreement to change a contractor’s scope of work' },
      { term: 'lien waiver', means: 'a contractor’s signed statement that they have been paid and will not claim a lien for that work' },
      { term: 'W-9', means: 'a tax form a vendor fills out so payments to them can be reported correctly' },
      { term: 'permit', means: 'the city’s written permission to do certain building work, often with an inspection' },
    ],
    homework: {
      deed: 'Write a one-page recommendation with two real prices',
      how: '1. Pick one repair or upgrade for your home, like a showerhead, a smoke alarm or weatherstripping. 2. Get two real prices from store sites or companies for the same scope, and note the source. 3. Level them: add anything one leaves out. 4. Write one page: the problem, the two options with cost and warranty, the cost of waiting, your pick, and what you would need approved. 5. Keep the page.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'pm202-13',
    title: 'Your project, step one: plan the building care binder',
    minutes: 12,
    goals: [
      'Choose a real place and decide what goes in its care binder',
      'Set safe limits and a four-sitting schedule',
      'Write a one-page plan with a way to tell that it worked',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing: a building care binder for a real place. Your home, your family’s, or a friend’s with their say-so.',
        board: {
          title: 'Your Project: the Care Binder',
          lines: [
            'One real place, one binder, four sittings',
            'Plan it, do it, check it, finish it',
            'A binder a stranger could use at 2 AM',
            'Done in real life, and yours to keep',
          ],
        },
      },
      { say: 'A care binder is what a good manager hands the next person: where everything is, how old it is, what to do each month, and who to call.' },
      { say: 'It can be paper in a folder or a shared folder on your phone. What matters is that someone who has never seen the place can use it in an emergency.' },
      {
        say: 'It has five parts. Copy them. Each one comes from something you already learned.',
        board: {
          title: 'The five parts',
          lines: [
            '1. A shutoff map for water, power and gas, with photos',
            '2. An equipment list: age, expected life, filter size',
            '3. A 12-month calendar with reminders set',
            '4. A work order log with at least five entries',
            '5. A replacement budget and an emergency page',
          ],
        },
      },
      { say: 'You are assembling, not inventing. Unit one gave the systems, lesson three the calendar, lesson eight the budget, lesson ten the emergency page.' },
      { say: 'Scope means deciding what is in and what is out. A one-bedroom apartment can hold all five parts. A big house may need only its main systems first.' },
      { say: 'Give the binder a cover page: the address, the date you began, and your name. People may keep a document like this for years.' },
      {
        say: 'Now the safety limits. You look, photograph and read labels. You never open anything. Copy the rules.',
        board: {
          title: 'Safe limits',
          lines: [
            'Do: look, photograph and read labels',
            'Do: press Test on GFCIs and smoke alarms',
            'Do not: open a panel, furnace or water heater',
            'Do not: relight a pilot or climb on a roof',
            'Write down anything that needs a professional',
          ],
        },
      },
      {
        check: {
          ask: 'A friend’s house has a breaker panel with a cover. For the binder, what do you do?',
          replies: [
            'Remove the cover to read inside',
            'Flip every breaker to label it',
            'Skip the panel',
            'Photograph the closed panel and its door labels, and note the main breaker',
          ],
          right: 3,
          why: 'The door and labels show what you need. The inside of a live panel is for an electrician. Nothing in this project needs you to open it.',
        },
      },
      { say: 'If the place belongs to someone else, ask first and say what you will do. Managers earn trust by saying what they will do, then doing it.' },
      { say: 'Time matters too. Estimate each part in minutes, add a margin, and put each sitting on your calendar. Work with a date gets done.' },
      {
        check: {
          ask: 'You estimate two hours for a task. Why should you add a margin?',
          replies: ['To look busy', 'Surprises always take extra time', 'The owner demands it', 'To finish early'],
          right: 1,
          why: 'Real work meets surprises: a dark photo, a missing label, a question to ask. A margin keeps one surprise from breaking the whole schedule.',
        },
      },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'Your five parts need about 20, 40, 25, 30 and 30 minutes. Add a 20 percent margin for surprises. How many minutes is that in all?',
          answer: 174,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Add the five times first: 20 + 40 + 25 + 30 + 30.',
            'They total 145 minutes. Multiply by 1.20 for the margin.',
          ],
          solution: '20 + 40 + 25 + 30 + 30 = 145 minutes. Add 20%: 145 × 1.20 = 174 minutes.',
          after: 'A hundred seventy-four minutes. Across four sittings, that is under 45 minutes each.',
        },
      },
      { say: 'Last, decide how you will know it worked. Hand someone the binder and time them finding the main water shutoff. Under 60 seconds is the goal.' },
      {
        say: 'Put all of this on one page. This is your project plan, and it is today’s homework.',
        board: {
          title: 'A one-page project plan',
          lines: [
            'The place, and who said yes',
            'The five parts: in or out',
            'Four sittings, with dates',
            'The safe limits I will keep',
            'How I will know it worked',
          ],
        },
      },
      {
        lab: {
          title: 'Scoping at the table',
          at: 0,
          intro: 'Come to the demonstration table. Hector sketched the floor plan of a one-bedroom apartment. We scope its care binder together.',
          steps: [
            {
              do: 'Read the floor plan',
              see: 'A kitchen, a bath, a utility closet, a bedroom and a living room. Marked: the water heater closet, the panel by the door, and sinks in the kitchen and bath.',
            },
            {
              do: 'List the equipment',
              ask: 'Which belongs on the equipment list?',
              replies: [
                'The sofa and the curtains',
                'The water heater, furnace filter and smoke alarms',
                'The resident’s phone',
              ],
              right: 1,
              why: 'The equipment list holds the systems that wear out and need upkeep. Furniture and belongings are not the building’s.',
            },
            {
              do: 'Set what is out',
              see: 'Hector crosses out the roof and attic. The apartment is on the ground floor of a larger building, so the roof is the owner’s concern. Scope is a choice.',
            },
            {
              do: 'Plan the first sitting',
              ask: 'What goes in the first sitting?',
              replies: [
                'The five-year budget',
                'The shutoff map, the part that matters most in an emergency',
                'The résumé line',
              ],
              right: 1,
              why: 'Safety before polish. If you only finish one part, the shutoff map is the one that can save a ceiling or a life.',
            },
          ],
          record: 'In your own words: what is in your binder, what is out, and why?',
          after: 'A binder with a clear edge is a binder that gets finished.',
        },
      },
      { pause: 'Any questions about the plan, the parts or the safe limits?' },
      {
        note: {
          prompt: 'In your own words: choose your place and list the five parts you will include.',
          example: 'My apartment. Shutoff map, equipment list, 12-month calendar, work order log of five entries, and a replacement budget with an emergency page.',
        },
      },
    ],
    recap: [
      'The binder has five parts: a shutoff map, an equipment list, a calendar, a work order log, and a budget with an emergency page.',
      'Scope it to the place, and keep to safe limits: look, photograph and read labels, but never open a panel or an appliance.',
      'Ask permission, estimate each part, add a margin, and put four sittings on your calendar.',
      'Decide how you will test it: a stranger finds the main water shutoff in under 60 seconds.',
    ],
    words: [
      { term: 'care binder', means: 'a folder of one building’s systems, calendar, log, budget and emergency steps' },
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'margin', means: 'extra time or money added to an estimate for surprises' },
      { term: 'shutoff map', means: 'a drawing or photos showing where to cut off water, power and gas' },
    ],
    homework: {
      deed: 'Project step one: write your care binder plan',
      how: '1. Choose your place, and get a yes if it is not yours. 2. Write one page: the place, the five parts (in or out), four sittings with dates, your safe limits, and how you will test it. 3. Estimate minutes for each part and add 20% for a margin. 4. Put the four sittings on your phone’s calendar. 5. Create the folder, paper or online, and put the plan on page one.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'pm202-14',
    title: 'Your project, step two: walk the place and write it down',
    minutes: 12,
    goals: [
      'Walk a building along a set route and record each item',
      'Read a label for model, date code and filter size',
      'Log what you find as work orders',
    ],
    steps: [
      {
        say: 'Sitting two. The plan is on paper. Now you walk the place with your phone and a pen. It is the same walk Hector does, and the one an inspector does.',
        board: {
          title: 'Doing the Walk-Through',
          lines: [
            'A route, outside in, top to bottom',
            'Each item: photo, place, label, age, notes',
            'Name every file the same way',
            'Log what you find as work orders',
          ],
        },
      },
      {
        say: 'Use a route and stick to it. A route means you skip nothing. Copy it.',
        board: {
          title: 'The route',
          lines: [
            '1. The main water shutoff and the meter',
            '2. The utility closet: heater, panel, furnace',
            '3. Each room, top to bottom',
            '4. Kitchen and bath: sinks, toilets, vents',
            '5. Outside: gutters, roof edge, grounds',
          ],
        },
      },
      { say: 'At every item take two photos: a wide one that shows where it is, and a close one of its label. The wide photo shows where. The close one shows what.' },
      {
        say: 'Then write a line for each item. Copy what goes in it.',
        board: {
          title: 'What to write for each item',
          lines: [
            'The item and where it is',
            'The maker and model number',
            'The date code or install year',
            'Its expected life, and years left',
            'Filter size or other part numbers',
          ],
        },
      },
      { say: 'Do not rush the first item. After three or four, the pattern repeats and you will move fast.' },
      { say: 'Labels hold the date. A water heater’s serial number often has a date code, and the maker’s website explains how to read it. If unsure, write unknown.' },
      { say: 'Filter size is printed on the filter’s edge, like 16 by 25 by 1. Write it down with the airflow direction. Buying one then takes thirty seconds.' },
      {
        check: {
          ask: 'A furnace filter’s edge reads 16 × 25 × 1. Why write it in the binder?',
          replies: [
            'It is the furnace’s age',
            'It is the room’s size',
            'It is the air pressure',
            'It is the filter’s size, so the right one gets bought without guessing',
          ],
          right: 3,
          why: 'A filter that is the wrong size lets dust past it. Writing the size once saves a wasted trip every time.',
        },
      },
      { say: 'Test what you safely can: press Test on GFCIs and smoke alarms, run each faucet, flush each toilet, and look under every sink with a flashlight.' },
      { say: 'Hold a dry paper towel to each valve and pipe under a sink. Even a slow weep leaves a damp spot. Look at ceilings, walls and windows too.' },
      {
        check: {
          ask: 'You hold a dry paper towel to a valve under a sink, and it comes away damp. What does that show?',
          replies: [
            'Nothing, paper towels are damp',
            'The water is too hot',
            'A slow weep that needs a work order',
            'The valve is new',
          ],
          right: 2,
          why: 'A damp towel means water is escaping, even slowly. Log it as a work order before it becomes a stained ceiling.',
        },
      },
      { say: 'Everything that is not right becomes a work order in your log, written as in lesson nine: the place, the problem, the priority and a photo.' },
      {
        say: 'Copy what a log entry holds. Keep every entry the same way.',
        board: {
          title: 'A log entry',
          lines: [
            'Date, place and what you saw',
            'Priority: emergency, urgent or routine',
            'The photo’s file name',
            'Who fixes it, and a target date',
            'Status: open or closed, with the date',
          ],
        },
      },
      { say: 'If you find nothing wrong, that is good news, but an empty log proves nothing. Write the small things: a slow drain, a sticky window, worn caulk.' },
      {
        lab: {
          title: 'Walking the model unit',
          at: 2,
          intro: 'Come into the model unit. Hector does the walk-through as you would, and you record what he finds, item by item.',
          steps: [
            {
              do: 'Start at the shutoff',
              see: 'Under the kitchen sink, Hector shows the supply valves. The unit’s main is in the utility closet, a quarter-turn handle. He photographs each one, wide and then close.',
            },
            {
              do: 'Read the water heater label',
              ask: 'The date code makes the heater 8 years old, and tanks last about ten. What goes in “years left”?',
              replies: ['About 2, and flag it for the budget', 'About 18', 'Unknown'],
              right: 0,
              why: 'Ten minus eight leaves about two years. Flagging it now means it is in the budget before it fails.',
            },
            {
              do: 'Check under the bath sink',
              see: 'A dry paper towel on the shutoff valve comes away damp. Hector writes a work order: slow weep at the bath valve, routine, photo attached.',
            },
            {
              do: 'Test the smoke alarm',
              ask: 'The alarm stays silent when tested. What does the log say, and what priority?',
              replies: [
                'Urgent: a life safety item, fixed today',
                'Routine, next month',
                'No entry is needed',
              ],
              right: 0,
              why: 'A smoke alarm that does not sound protects no one. It is fixed the same day and recorded.',
            },
            {
              do: 'Name the photos',
              see: 'Hector names each file by place and item: closet_water-heater_label, bath_valve_weep, kitchen_shutoff_wide. Names like these can be found in seconds.',
            },
          ],
          record: 'In your own words: what are the first three things you will photograph at your place, and why?',
          after: 'A route, two photos and one line for every item. That is a walk-through.',
        },
      },
      { pause: 'Any questions about the route, the labels or the log?' },
      {
        note: {
          prompt: 'In your own words: write the order of your walk-through route, and what you will carry.',
          example: 'Main shutoff, utility closet, each room top to bottom, kitchen and bath, then outside. I will carry my phone, a flashlight, paper towels and a notebook.',
        },
      },
    ],
    recap: [
      'Walk a fixed route, outside in or top to bottom, so nothing is skipped.',
      'For each item take a wide photo and a label photo, and write its place, model, date code, expected life and years left.',
      'Test only what you safely can: GFCIs, alarms, faucets, toilets, and a dry paper towel on valves.',
      'Every problem becomes a log entry with a priority and a photo, and even small things deserve an entry.',
    ],
    words: [
      { term: 'walk-through', means: 'a planned tour of a building to look at and record its condition' },
      { term: 'date code', means: 'numbers on a label or serial number that show when equipment was made' },
      { term: 'years left', means: 'an item’s expected life minus its age' },
      { term: 'inventory', means: 'a written list of the equipment and parts in a building' },
    ],
    homework: {
      deed: 'Project step two: walk your place and fill the binder',
      how: '1. Walk your route from the plan. 2. For every item, take a wide photo and a label photo, and write its place, maker and model, date code, expected life and years left. 3. Press Test on each GFCI and smoke alarm, and check under each sink with a dry paper towel. 4. Write at least five log entries, small ones included. 5. Draw or photograph the shutoff map, with arrows. Open nothing and climb nothing.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'pm202-15',
    title: 'Your project, step three: test it, price it, fix the gaps',
    minutes: 13,
    goals: [
      'Test the binder with a timed drill and write down the gaps',
      'Price replacements and total a yearly reserve',
      'Rank fixes by risk and improve the binder',
    ],
    steps: [
      {
        say: 'Sitting three. A binder you have not tested is a guess. Today you find out whether it works, while it is cheap to fix.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Test it on a real person',
            'Price what will wear out',
            'Rank the gaps by risk',
            'Fix them, then test again',
          ],
        },
      },
      { say: 'The drill: hand the binder to someone who has never seen your place. Ask them to find the main water shutoff in 60 seconds. Time it, and do not help.' },
      { say: 'Watch where they hesitate. A dark photo, a map with no arrows, an unnamed room: each pause is a gap. Write them down, and do not defend.' },
      {
        say: 'Use a scorecard, so you ask the same things each time.',
        board: {
          title: 'The drill scorecard',
          lines: [
            'Found the water shutoff in 60 seconds?',
            'Found the panel and the main breaker?',
            'Found the gas shutoff, or knew there is none?',
            'Knew who to call first in an emergency?',
            'Where did they hesitate? Write it down',
          ],
        },
      },
      {
        check: {
          ask: 'During the drill your friend needs three minutes to find the shutoff. What is the best use of that result?',
          replies: [
            'Tell your friend to look harder',
            'Ask where they hesitated, fix those spots, and test again',
            'Call it a pass',
            'Delete the page',
          ],
          right: 1,
          why: 'The delay is data. A friend who hesitates at an unlabeled door shows you exactly what to fix. Then a second drill proves the fix.',
        },
      },
      { say: 'Next, price. For your three or four biggest items, look up a real replacement price on a store site or by calling a local company.' },
      { say: 'Write down the source and the date. If prices vary, use the middle. Never invent a number. A budget built on real quotes can be defended.' },
      {
        say: 'Then the reserve, as in lesson eight. One more case helps: a machine that is already old and has little saved.',
        board: {
          title: 'Reserve per year',
          lines: [
            'Years left = expected life − age',
            'Reserve a year = cost ÷ expected life',
            'Nothing saved and little life left? Cost ÷ years left',
            'Add the items for the yearly total',
          ],
        },
      },
      {
        solve: {
          title: 'The yearly total',
          prompt: 'A water heater costs $1,400 and lasts 10 years. A furnace costs $6,000 and lasts 15 years. A roof costs $12,000 and lasts 25 years. What is the total reserve per year?',
          answer: 1020,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'Divide each cost by its life, one at a time.',
            '140 + 400 + 480. Add the three yearly amounts.',
          ],
          solution: 'Heater 1,400 ÷ 10 = $140. Furnace 6,000 ÷ 15 = $400. Roof 12,000 ÷ 25 = $480. Total = 140 + 400 + 480 = $1,020 a year.',
          after: 'A thousand and twenty a year, planned. That is the number that stops a surprise bill.',
        },
      },
      {
        solve: {
          title: 'Catching up',
          prompt: 'A $1,400 water heater is 8 years old and has a 10-year life. Nothing has been saved. How much must be saved each year to be ready when it fails in 2 years?',
          answer: 700,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'There are only 2 years left to save the whole cost.',
            'Divide the cost by the years left: 1,400 ÷ 2.',
          ],
          solution: 'Years left = 10 − 8 = 2. Reserve a year = 1,400 ÷ 2 = $700. Old equipment with nothing saved costs more each year than new.',
          after: 'Seven hundred a year, not a hundred and forty. That is what starting late costs.',
        },
      },
      {
        say: 'Now rank the fixes by risk. Copy the order.',
        board: {
          title: 'Rank by risk',
          lines: [
            'First: alarms, gas, wiring and locks',
            'Second: water heater, furnace, roof, plumbing',
            'Third: appliances and finishes',
            'Within a group, the oldest goes first',
            'Safety is never put off for looks',
          ],
        },
      },
      {
        check: {
          ask: 'You can set aside $900 a year, but the full reserve is $1,020. What do you do?',
          replies: [
            'Skip the reserve',
            'Fund the safety items and the oldest equipment first, then raise the rest later',
            'Cancel the binder',
            'Spend it on paint',
          ],
          right: 1,
          why: 'You cannot always fund everything. Ranking by risk means the most dangerous and the oldest items are paid for first.',
        },
      },
      { say: 'Fix the gaps next: add arrows, retake dark photos, name the missing room. Then run the drill again, with a new person if you can.' },
      { say: 'Check your math twice. Recompute one number by hand, and compare every date and model number with its photo. A wrong number is worse than a blank.' },
      { say: 'Then compare the new time with the first. A drop from three minutes to forty seconds is a result worth writing on a résumé.' },
      { say: 'Back it up. Photograph each page into a cloud folder, so a flood in the closet does not take the binder with it.' },
      {
        lab: {
          title: 'Marking someone else’s binder',
          at: 2,
          intro: 'Come into the model unit. Hector hands you a binder made by a former tech. It has mistakes, and your job is to find them.',
          steps: [
            {
              do: 'Compare entry and photo',
              see: 'The binder says the water heater is 4 years old. The label photo shows a date code that Hector reads as 11 years old, one past the tank’s usual life.',
            },
            {
              do: 'Decide what is wrong',
              ask: 'Which do you trust, and what do you do?',
              replies: [
                'The binder, because it was typed',
                'The label photo: correct the binder and flag the heater for replacement',
                'Neither, delete the entry',
              ],
              right: 1,
              why: 'The label is evidence. The typed age was a guess. Correct the entry and move the heater to the top of the replacement list.',
            },
            {
              do: 'Test the shutoff page',
              see: 'The shutoff map has no arrow to the valve behind the closet door, and one photo is blurred. A drill showed this last year, and nobody fixed it.',
            },
            {
              do: 'Check the budget math',
              ask: 'The binder lists a $1,400 heater with a 10-year life and a reserve of $1,400 a year. What is the right reserve?',
              replies: ['$140 a year', '$14,000 a year', '$1,400 a year'],
              right: 0,
              why: 'Reserve a year is cost ÷ life: 1,400 ÷ 10 = $140. The binder divided by nothing at all.',
            },
            {
              do: 'Rank the fixes',
              ask: 'Which fix goes first?',
              replies: [
                'Make the cover page prettier',
                'Fix the shutoff map and flag the old heater',
                'Reorder the pages alphabetically',
              ],
              right: 1,
              why: 'The shutoff map and the failing heater carry the risk. Looks come last.',
            },
          ],
          record: 'In your own words: what three gaps will you look for in your own binder?',
          after: 'Everyone’s first binder has gaps. The drill and the second look are what find them.',
        },
      },
      { pause: 'Any questions about the drill, the reserve or the ranking?' },
      {
        explain: {
          ask: 'Explain how you will test your binder, and what you will do with what the test finds.',
          look: ['drill', 'time', 'gap', 'fix', 'again', 'hesitate'],
          model: 'I hand it to someone who has never seen my place and time them finding the shutoff. I write down where they hesitate, fix those gaps, rank the fixes by risk, and run the drill again.',
        },
      },
    ],
    recap: [
      'Test the binder with a stranger and a timer. Every hesitation is a gap, so write it down and fix it.',
      'Price real replacements with a source and date. Reserve a year is cost ÷ life, or cost ÷ years left if old and unfunded.',
      'Rank fixes by risk: safety first, then systems that fail big, then comfort and looks.',
      'Check the math and the dates against the photos, back up the pages, and test again.',
    ],
    words: [
      { term: 'drill', means: 'a timed practice test of whether a plan or document works in use' },
      { term: 'gap', means: 'something missing, unclear or wrong that a test has revealed' },
      { term: 'years left', means: 'expected life minus age, used to plan replacement' },
      { term: 'risk ranking', means: 'ordering tasks by how much harm they could prevent' },
    ],
    homework: {
      deed: 'Project step three: run the drill, price the big items, fix gaps',
      how: '1. Hand your binder to someone new and time them finding the water shutoff. Do not help. Write down where they hesitated. 2. Look up real prices, with sources, for your three biggest items, and compute each yearly reserve and the total. 3. Rank the fixes by risk. 4. Fix the gaps you found, and recheck every date and model number against its photo. 5. Run the drill a second time and note the time.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'pm202-16',
    title: 'Your project, step four: finish it and show it',
    minutes: 12,
    goals: [
      'Finish the binder with a one-page handoff sheet and shared copies',
      'Write a résumé line that names what you did and what it showed',
      'Tell the project as a short interview story, and know what to learn next',
    ],
    steps: [
      {
        say: 'Sitting four. The work is done. Now you finish it so someone else can use it, and so you can show what you did to someone who hires.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A one-page handoff sheet on top',
            'Share a copy and set the reminders',
            'A résumé line and a portfolio page',
            'The interview story, and what to learn next',
          ],
        },
      },
      { say: 'Put a handoff sheet at the front: the address, the three shutoffs, who to call, and where everything else is. In an emergency nobody reads page nine.' },
      {
        say: 'One page, and nothing extra. Copy what it holds.',
        board: {
          title: 'The handoff sheet',
          lines: [
            'The address, and who to call first',
            'Where the water, power and gas shutoffs are',
            'The one thing most likely to fail next',
            'Where the binder lives, on paper and online',
          ],
        },
      },
      { say: 'Share a copy with someone who would need it: a relative, a roommate, or the owner. A binder only one person can find helps no one.' },
      { say: 'Set the reminders. Put the first twelve months of the calendar into your phone with alerts, plus one yearly date to review the whole binder.' },
      { say: 'Now the showing. A résumé wants evidence: what you did, how much, and what it showed, in one line that starts with a strong verb.' },
      {
        say: 'Copy the recipe. Notice the last line, which is about honesty.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Start with a verb: built, mapped, inventoried',
            'Say how much: items, units, pages, dollars',
            'Say what it did: faster, safer, cheaper',
            'Never claim a job or a license you do not have',
          ],
        },
      },
      { say: 'Weak: “Responsible for apartment upkeep.” Better: “Built a care binder for my apartment: 22 items logged, 12-month calendar.”' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: [
            'Good at fixing things',
            'Responsible for apartment upkeep',
            'Built a care binder: 22 items logged, a 12-month calendar, a $1,020-a-year reserve plan',
            'Cared a lot about my home',
          ],
          right: 2,
          why: 'It starts with a verb, gives numbers and names real work. The others claim a quality and show nothing.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line about your care binder, or about a made-up one for a two-bedroom apartment. Start with a strong verb, use at least two numbers, and say what it showed.',
          starter: 'Responsible for maintenance of my apartment.',
          tests: [
            { name: 'Between 18 and 55 words', words: [18, 55] },
            { name: 'Starts with a strong verb such as Built or Mapped', uses: '^\\s*(Built|Mapped|Created|Inventoried|Designed|Wrote|Assembled|Organized|Documented|Developed|Compiled|Planned|Tested|Prepared)\\b', flags: 'i' },
            { name: 'Uses at least two numbers', count: '\\d[\\d,]*', min: 2 },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'One to three sentences', sentences: [1, 3] },
          ],
          hints: [
            'Begin with a verb, such as Built, Mapped or Inventoried.',
            'Add numbers: how many items you logged, how many months in the calendar, or how long the drill took.',
          ],
          solution: 'Built a care binder for my two-bedroom apartment, with 22 items logged, a 12-month calendar and a five-year budget, and a timed drill showed a stranger could find the water shutoff in 40 seconds.',
          after: 'Real work, real numbers, and not one claim you cannot prove.',
        },
      },
      { say: 'For a portfolio, gather the handoff sheet, two photos, the calendar and the budget in one PDF. Blank out your address and phone number.' },
      {
        check: {
          ask: 'Which item should you leave out of a portfolio you share online?',
          replies: ['Your home address and phone number', 'The twelve-month calendar', 'The handoff sheet’s layout', 'Two photos of your work'],
          right: 0,
          why: 'A portfolio is public. Keep personal details private, and show only the work itself.',
        },
      },
      { say: 'In an interview, tell the project as a story with four beats. Aim for about a minute and a half.' },
      {
        say: 'Copy the four beats. Practice saying them out loud.',
        board: {
          title: 'Tell it in four beats',
          lines: [
            'Situation: what the place was like, in one line',
            'Task: what you set out to do',
            'Action: the steps you took, in order',
            'Result: a number, or something that changed',
          ],
        },
      },
      { say: 'Be honest that it was a project at your own place, not a job. Employers like it because it shows you start things and finish them.' },
      { say: 'What next? PM 301 covers fair housing and landlord-tenant law, and PM 302 covers budgets and owner reports. Take both before you manage anyone’s home.' },
      { say: 'Outside the game, try the CAMT certificate and local apartment association courses. Refrigerant work needs its own certification.' },
      { pause: 'Any questions about the handoff, the résumé line or the interview story?' },
      {
        explain: {
          ask: 'Tell your project as a short story in four beats: situation, task, action and result.',
          look: ['situation', 'task', 'action', 'result', 'binder', 'drill'],
          model: 'My apartment had no record of its shutoffs. I set out to build a care binder. I walked the place, logged 22 items, built a calendar and a budget, and ran a drill. A friend found the shutoff in 40 seconds.',
        },
      },
    ],
    recap: [
      'Finish with a one-page handoff sheet, share a copy, and set reminders for the calendar and a yearly review.',
      'A strong résumé line starts with a verb, carries numbers and says what the work showed, without claiming what you did not do.',
      'Put the handoff sheet, photos, calendar and budget in a portfolio, with private details removed.',
      'Tell the project in four beats: situation, task, action, result. Then take PM 301 and PM 302 next.',
    ],
    words: [
      { term: 'handoff sheet', means: 'a one-page summary that lets someone else take over a building’s care' },
      { term: 'portfolio', means: 'a collection of your work samples to show an employer' },
      { term: 'résumé line', means: 'one bullet on a résumé that names what you did and what it showed' },
      { term: 'CAMT', means: 'a certificate for apartment maintenance technicians from the apartment industry’s education group' },
    ],
    homework: {
      deed: 'Project step four: finish, share and write up your binder',
      how: '1. Write the one-page handoff sheet and put it at the front. 2. Give a copy to someone who would need it. 3. Put twelve months of tasks into your phone’s calendar with alerts, and a yearly review date. 4. Make a portfolio page with the handoff sheet, two photos, the calendar and the budget, with your address removed. 5. Write one résumé line and practice the four-beat story out loud once. Keep it all.',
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
  {
    ask: 'A bathroom ceiling stain grows only after someone showers, and the supply lines are dry. Which source fits best?',
    replies: ['The roof flashing', 'The tub drain or its seal', 'The main shutoff', 'The furnace'],
    right: 1,
    why: 'A leak that grows only when water is used and drained points to the drain side. A pressurized supply leak would grow all the time.',
  },
  {
    ask: 'Nobody is home and every tap is off. The meter reads 6,020 gallons at 10 PM and 6,056 at 10 AM. What is the leak rate?',
    replies: ['36 gallons an hour', '12 gallons an hour', '3 gallons an hour', '6 gallons an hour'],
    right: 2,
    why: 'The meter moved 36 gallons in 12 hours. 36 ÷ 12 = 3 gallons an hour, a steady leak somewhere in the building.',
  },
  {
    ask: 'A heater will run for hours on a 15-amp, 120-volt circuit. Under the 80 percent rule, about how many watts can the circuit carry?',
    replies: ['1,800 W', '1,200 W', '900 W', '1,440 W'],
    right: 3,
    why: '15 × 120 = 1,800 W at the limit, and 80 percent of that is 1,440 W for a load that runs for hours.',
  },
  {
    ask: 'A resident’s key snapped off in the front lock and the door cannot be secured. How is this request sorted?',
    replies: ['Emergency: the home cannot be secured', 'Routine: next week', 'Urgent: next month', 'Not a work order'],
    right: 0,
    why: 'A home that cannot be locked is a security risk now, so it is an emergency, whatever the caller’s tone.',
  },
  {
    ask: 'A 16-unit building’s boiler costs $48,000 and lasts about 20 years. What reserve per unit per month should the budget carry?',
    replies: ['$150.00', '$6.25', '$12.50', '$2,400'],
    right: 2,
    why: '48,000 ÷ 20 = $2,400 a year. Divide by 16 units to get $150, then by 12 months to get $12.50.',
  },
  {
    ask: 'After a pipe bursts, which sentence belongs in the incident report?',
    replies: [
      'The tenant above must have caused it',
      'Maintenance ignored a warning',
      'It was probably an old pipe',
      'At 2:04 AM a supply line under the 3C sink separated, and water reached 2C',
    ],
    right: 3,
    why: 'A report states the time, place and event as known. Guesses about cause or blame do not belong and can hurt the owner later.',
  },
  {
    ask: 'An older rental built before 1978 needs its walls scraped before painting. In general, who should do the scraping?',
    replies: [
      'Any handyman with a dust mask',
      'A certified lead-safe firm, unless a small-job exemption is confirmed',
      'The resident',
      'Nobody needs to be certified',
    ],
    right: 1,
    why: 'Scraping old paint can spread lead dust that harms children. In the U.S. such work generally needs a certified firm. Check the EPA’s rules.',
  },
  {
    ask: 'Bid A is $8,000 all included. Bid B is $6,900, but permits ($450) and disposal ($300) are extra. What is B’s leveled price?',
    replies: ['$7,650', '$7,200', '$6,900', '$8,000'],
    right: 0,
    why: '6,900 + 450 + 300 = $7,650. Leveling shows the gap is $350, not $1,100, before warranties and insurance are compared.',
  },
  {
    ask: 'You test your care binder, and a friend needs three minutes to find the main water shutoff. What do you do?',
    replies: [
      'Call it a pass',
      'Tell your friend to read more carefully',
      'Note where they hesitated, fix those gaps, and run the drill again',
      'Delete the shutoff page',
    ],
    right: 2,
    why: 'Every hesitation is a gap you can see. Fixing those spots and testing again is how a binder gets better.',
  },
  {
    ask: 'Which résumé line best describes the care binder project?',
    replies: [
      'Responsible for home maintenance',
      'Built a care binder for my apartment: 22 items logged, a 12-month calendar and a $1,020-a-year reserve plan',
      'Good with repairs',
      'Helped around the house',
    ],
    right: 1,
    why: 'It starts with a verb, gives numbers and names real work. The others claim a quality and show no evidence.',
  },
];
