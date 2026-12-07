// PHAR 303 — Pharmaceutics & Compounding. Professor Rosalind Achterberg, the
// Compounding Room (the Apothecary Hall at Heartsease). Dosage forms; excipients,
// solubility and stability; compounding a solution and a cream; sterile technique
// and the USP standards. Advanced level, introductory pharmaceutics; U.S. practice
// (USP chapters, FDA, state boards of pharmacy). Its stations: 0 the demonstration
// table (tablets in warm water, enteric coating, a sterile hood's work), 1 the
// compounding bench (Odessa: a solution made up to volume, a cream by levigation),
// 2 the jars and scales (Ravi: the jars and what goes in them). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phar303-1',
    title: 'Dosage forms: tablets, capsules, liquids, injections',
    minutes: 13,
    goals: [
      'Name the common dosage forms and what each is good for',
      'Choose a form for a given drug, patient and situation',
      'Convert a dose in milligrams to a volume of liquid',
    ],
    steps: [
      {
        say: 'Welcome to PHAR 303. I’m Professor Achterberg. A drug is a molecule. A medicine is that molecule in a form a person can safely take.',
        board: {
          title: 'PHAR 303 · Lesson 1: Dosage forms',
          lines: [
            'Dosage form = drug + other ingredients, in a shape',
            'Route = how it enters the body (mouth, vein, skin…)',
            'Today: tablets, capsules, liquids, injections',
            'The form is chosen for the patient, not the drug alone',
          ],
        },
      },
      { say: 'Same drug, different form, very different result. A patient who cannot swallow, or is vomiting, or needs relief in minutes, needs a different form.' },
      {
        say: 'Tablets first. A tablet is powder pressed into a solid. It must break apart, then dissolve, before the drug can be absorbed.',
        board: {
          title: 'Tablets',
          lines: [
            'Plain (compressed): breaks up in the stomach',
            'Film-coated: thin coat hides taste, eases swallowing',
            'Enteric-coated: resists acid, dissolves in the intestine',
            'Extended-release: dissolves slowly over many hours',
            'Sublingual / orally disintegrating: dissolve in the mouth',
          ],
        },
      },
      { say: 'Why enteric coating? Some drugs are destroyed by stomach acid. Others, like aspirin at high doses, can irritate the stomach lining.' },
      { say: 'Extended-release tablets are built to release slowly. Crush one and the whole day’s dose arrives at once. That can be dangerous.' },
      {
        check: {
          ask: 'A patient asks to crush his extended-release tablet because it is big. What do you tell him?',
          replies: ['Fine, crushing only makes it absorb faster', 'Do not crush it; ask about another form or a different drug', 'Crush it, but take it with food'],
          right: 1,
          why: 'Crushing destroys the slow-release design and dumps the whole dose at once. Names like ER, XL, SR and CR are warnings. Call the prescriber for an alternative.',
        },
      },
      {
        lab: {
          title: 'Three tablets in a beaker',
          at: 0,
          intro: 'Come to the demonstration table. Three tablets, three beakers of warm fluid. Watch what each coating really does.',
          steps: [
            {
              do: 'Drop a plain tablet into acid',
              see: 'The beaker holds mild acid, like stomach fluid, kept warm. The plain tablet swells and crumbles into a cloud within a few minutes.',
            },
            {
              do: 'Drop an enteric-coated tablet into acid',
              see: 'It sits whole and shiny. After the same few minutes it is unchanged. The coating does not dissolve in acid.',
            },
            {
              do: 'Move it to a neutral buffer',
              ask: 'Now the enteric-coated tablet goes into a neutral buffer, like the intestine. What happens?',
              replies: ['Nothing, it never dissolves', 'The coating dissolves and the tablet breaks up', 'It turns to gas'],
              right: 1,
              why: 'Enteric coatings are built to dissolve at the higher pH of the small intestine. In acid they hold; in the neutral buffer they open.',
            },
            {
              do: 'Watch the extended-release tablet',
              see: 'It holds its shape for hours, shedding drug slowly from its surface. Its design releases the drug gradually, not all at once.',
            },
          ],
          record: 'In your own words: why would a drug company coat a tablet instead of selling the plain one?',
          after: 'Disintegration, then dissolution, then absorption. A coating decides when the first two begin.',
        },
      },
      {
        say: 'Capsules are a shell filled with drug. Hard ones hold powder. Softgels hold an oil or liquid, handy for drugs that do not dissolve in water.',
        board: {
          title: 'Capsules and liquids',
          lines: [
            'Hard capsule: powder in two halves of shell',
            'Softgel: oil or liquid sealed in a soft shell',
            'Solution: drug fully dissolved (clear)',
            'Suspension: solid particles floating (SHAKE WELL)',
            'Emulsion: oil and water mixed with an emulsifier',
          ],
        },
      },
      { say: 'Liquids suit children and people who cannot swallow tablets. They are also easy to dose by volume. The price is that liquids spoil faster.' },
      { say: 'A suspension is cloudy because the drug did not dissolve. It settles in the bottle. That is why the label says shake well, every time.' },
      {
        check: {
          ask: 'A child’s antibiotic is a cloudy liquid that settles to the bottom overnight. What kind of liquid is it?',
          replies: ['A solution, since it is a liquid', 'A suspension, so it must be shaken before each dose', 'An emulsion, because it is cloudy'],
          right: 1,
          why: 'A solution is clear because the drug is dissolved. Undissolved particles that settle mean suspension. Without shaking, early doses would be weak and later ones too strong.',
        },
      },
      {
        say: 'Injections skip the gut. Intravenous means into a vein: fastest, with all of the drug available. Intramuscular and subcutaneous are slower.',
        board: {
          title: 'Injections',
          lines: [
            'IV: into a vein, immediate, full dose in the blood',
            'IM: into muscle, absorbed over minutes',
            'SC: under the skin, slower (insulin)',
            'All must be sterile, and made for that route',
          ],
        },
      },
      { say: 'Injections must be sterile. Something swallowed meets the gut’s defenses. Something injected meets nothing. Lesson 4 is all about that.' },
      { say: 'Choosing a form means asking who and why. Can this person swallow? How fast must it work? How long? What will they actually take?' },
      {
        solve: {
          title: 'From milligrams to milliliters',
          prompt: 'A child needs a 400 mg dose of an antibiotic. The suspension on the shelf is 250 mg per 5 mL. How many mL do you measure?',
          answer: 8,
          unit: 'mL',
          hints: [
            'First find the strength in one mL: 250 mg ÷ 5 mL.',
            'That is 50 mg per mL. Now 400 mg ÷ 50 mg/mL = ?',
          ],
          solution: '250 mg per 5 mL is 50 mg per mL. The dose is 400 mg ÷ 50 mg/mL = 8 mL. Check: a 5 mL spoonful holds 250 mg, so 400 mg is a bit more than one spoonful and a half. 8 mL fits.',
          after: 'Always say the units out loud. That is how a 10-fold mistake gets caught.',
        },
      },
      {
        solve: {
          title: 'How much for the course?',
          prompt: 'The dose is 8 mL, twice a day, for 10 days. What total volume of suspension do you need to dispense?',
          answer: 160,
          unit: 'mL',
          hints: [
            'How many mL a day? 8 mL × 2 doses.',
            '16 mL a day, for 10 days.',
          ],
          solution: '8 mL × 2 doses = 16 mL a day. 16 mL × 10 days = 160 mL. A pharmacy would dispense a standard size at least that big, or make up the right amount.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a patient is vomiting and needs a drug quickly. Why might a tablet be a poor choice, and what could you suggest?',
          look: ['absorb', 'injection', 'vomit', 'route'],
          model: 'A tablet needs to be kept down and absorbed through the gut, which does not work if the patient is vomiting. An injection, a rectal form or a dissolving form can bypass the stomach.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: the form is how the drug meets the body, so pick the form for the patient in front of you.' },
    ],
    recap: [
      'A dosage form is the drug plus other ingredients, shaped for a route and a patient.',
      'Coated and extended-release tablets are built to behave in a certain way: never crush them without checking.',
      'Solutions are clear; suspensions settle and must be shaken; injections must be sterile.',
      'Dose volume = dose in mg ÷ strength in mg per mL. Say the units out loud.',
    ],
    words: [
      { term: 'dosage form', means: 'the physical form a drug is given in: tablet, capsule, liquid, cream, injection' },
      { term: 'route', means: 'how a drug enters the body, such as by mouth, injection or skin' },
      { term: 'enteric coating', means: 'a tablet coat that resists stomach acid and opens in the intestine' },
      { term: 'extended-release', means: 'built to release a drug slowly over hours; not to be crushed' },
      { term: 'suspension', means: 'a liquid with undissolved particles that settle; shake before use' },
      { term: 'solution', means: 'a liquid in which the drug is fully dissolved' },
      { term: 'emulsion', means: 'a mixture of oil and water held together by an emulsifier' },
    ],
    homework: {
      deed: 'Read the labels of three medicines you own',
      how: 'Find three medicines at home (over-the-counter counts). For each, write its dosage form, its route and any form warning on the label, such as “do not crush” or “shake well”. Note whether the tablet says ER, XL or has a coating. Throw nothing away; just read.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phar303-2',
    title: 'Excipients, solubility and stability',
    minutes: 13,
    goals: [
      'Explain what excipients do and name the main kinds',
      'Use the USP solubility terms and the factors that change solubility',
      'Describe why drugs degrade and what a beyond-use date means',
    ],
    steps: [
      {
        say: 'Last time we met the forms. Today, what is inside them. A 10 mg tablet weighs a few hundred milligrams. The rest is not drug.',
        board: {
          title: 'PHAR 303 · Lesson 2: Excipients',
          lines: [
            'Excipient: any ingredient that is not the active drug',
            'They make the form possible, safe and stable',
            '“Inactive” does not mean “harmless to everyone”',
          ],
        },
      },
      { say: 'Imagine a tablet with 1 mg of drug. You could not press a pinhead of powder into a tablet or even see it. You need something to make it a size.' },
      {
        say: 'That is a filler, or diluent. Lactose and microcrystalline cellulose are common. Each excipient has a job.',
        board: {
          title: 'Common excipients and their jobs',
          lines: [
            'Filler (diluent): adds bulk; lactose, cellulose',
            'Binder: holds the powder together; starch, povidone',
            'Disintegrant: swells so the tablet breaks up',
            'Lubricant: stops sticking in the press; magnesium stearate',
            'Preservative, sweetener, colorant, flavor: in liquids',
          ],
        },
      },
      { say: 'Notice the tension. A binder holds the tablet together, a disintegrant breaks it up. The balance: it lasts in the bottle, not in the stomach.' },
      { say: 'Excipients can matter to a patient. Lactose bothers some people who are lactose intolerant. Dyes and sulfites trigger reactions in a few.' },
      {
        check: {
          ask: 'A patient has a documented allergy to a red dye. His new tablet is red. What should the pharmacist do?',
          replies: ['Nothing, excipients are inactive', 'Check the ingredient list and look for a different product if the dye is in it', 'Tell him to take it with milk'],
          right: 1,
          why: 'Inactive means it has no therapeutic effect, not that it is harmless. Many generics of the same drug have different excipients, so a different brand may solve it.',
        },
      },
      {
        say: 'Solubility. For a drug to be absorbed it must be in solution. A drug that will not dissolve will not work well, whatever the dose.',
        board: {
          title: 'USP solubility terms (parts of solvent for 1 part solute)',
          lines: [
            'very soluble: under 1 · freely soluble: 1 to 10',
            'soluble: 10 to 30 · sparingly soluble: 30 to 100',
            'slightly soluble: 100 to 1,000 · very slightly: 1,000 to 10,000',
            'practically insoluble: more than 10,000',
          ],
        },
      },
      { say: 'The scale reads backwards. A lot of solvent needed means the drug is not very soluble. Think: how much water to dissolve one gram?' },
      { say: 'Like dissolves like, as you learned in chemistry. Polar drugs love water. Oily drugs love oil. And three things change the picture.' },
      {
        say: 'Heat usually helps solids dissolve. Finer particles dissolve faster, which is why we grind in the mortar. And pH matters for weak acids and bases.',
        board: {
          title: 'What changes how fast or how much dissolves',
          lines: [
            'Smaller particles: dissolve faster (not more in total)',
            'Warmer solvent: usually more solid dissolves',
            'pH: weak acids and bases are more soluble when ionized',
            'A cosolvent (glycerin, propylene glycol) can help',
          ],
        },
      },
      {
        lab: {
          title: 'Grinding and stirring at the bench',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has a mortar, two beakers and a jar of crystals. Let’s see what speeds up a drug dissolving.',
          steps: [
            {
              do: 'Drop whole crystals into cool water',
              see: 'Large crystals settle at the bottom of the beaker. A thin shimmer rises around them. After a minute they are still mostly there.',
            },
            {
              do: 'Grind some crystals in the mortar',
              see: 'Under the pestle the crystals turn to fine powder. Odessa pours it into the second beaker of the same water.',
            },
            {
              do: 'Compare the two beakers',
              ask: 'After the same minute of stirring, which beaker has dissolved more?',
              replies: ['The one with the whole crystals', 'The one with the fine powder', 'They are exactly the same'],
              right: 1,
              why: 'Fine powder has far more surface touching the water, so it dissolves faster. The total that can dissolve at that temperature is set by solubility, not by grinding.',
            },
            {
              do: 'Warm the whole-crystal beaker',
              see: 'Once the water warms, the crystals shrink steadily and disappear. Odessa notes that some drugs fall apart when warmed, so she checks first.',
            },
          ],
          record: 'In your own words: why does grinding make a drug dissolve faster but not dissolve more?',
          after: 'Surface area changes the speed. Solubility sets the limit.',
        },
      },
      {
        say: 'Stability: how long a medicine stays good. Drugs break down in a few ways, and each tells you how to store the product.',
        board: {
          title: 'How drugs degrade',
          lines: [
            'Hydrolysis: reacts with water (many liquids, some tablets)',
            'Oxidation: reacts with oxygen (use tight containers)',
            'Photolysis: light breaks it down (amber bottles)',
            'Heat speeds all of these up',
          ],
        },
      },
      { say: 'A manufacturer sets the expiration date for its sealed package. A compounded medicine gets a beyond-use date from the pharmacy, usually much shorter.' },
      {
        check: {
          ask: 'A liquid antibiotic made with water goes stale in days or weeks. Why, and how is it usually stored?',
          replies: ['Because water drives hydrolysis; it is often refrigerated', 'Because it is exposed to oxygen; keep it in the sun', 'Because bacteria need heat; keep it warm'],
          right: 0,
          why: 'Water in a liquid lets hydrolysis happen, and the cold slows it. Sunlight and warmth speed degradation up, so they are the wrong direction.',
        },
      },
      {
        solve: {
          title: 'How much solvent?',
          prompt: 'A drug dissolves at 1 g in 20 mL of water at room temperature. How many mL of water does it take to dissolve 3.5 g?',
          answer: 70,
          unit: 'mL',
          hints: [
            'Solubility is a ratio: 20 mL for each 1 g.',
            '3.5 × 20 = ?',
          ],
          solution: 'The ratio is 20 mL of water per gram. 3.5 g × 20 mL/g = 70 mL. By the USP scale, 20 parts per 1 is “soluble”.',
          after: 'And 20 parts falls in the 10 to 30 band, so that drug is called soluble.',
        },
      },
      {
        note: {
          prompt: 'Pick one medicine you know. List what you think its excipients do, and where you would store it and why.',
          example: 'A chewable vitamin: sweetener and flavor so it tastes good, a binder to hold it, store dry because moisture breaks it down.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, we use all this to make something with our own hands.' },
    ],
    recap: [
      'Excipients are the non-drug ingredients: fillers, binders, disintegrants, lubricants, preservatives, sweeteners and dyes.',
      'Inactive does not mean harmless: lactose, dyes and sulfites can trouble some patients.',
      'The USP solubility scale counts parts of solvent per part of drug, so more solvent means less soluble.',
      'Drugs degrade by hydrolysis, oxidation and light, so storage and the beyond-use date matter.',
    ],
    words: [
      { term: 'excipient', means: 'any ingredient in a medicine other than the active drug' },
      { term: 'disintegrant', means: 'an excipient that swells or dissolves so a tablet breaks apart' },
      { term: 'solubility', means: 'how much of a substance dissolves in a given amount of solvent' },
      { term: 'hydrolysis', means: 'breakdown of a drug by reaction with water' },
      { term: 'beyond-use date', means: 'the last date a compounded medicine should be used, set by the pharmacy' },
      { term: 'cosolvent', means: 'a second solvent, such as glycerin, added to dissolve more drug' },
    ],
    homework: {
      deed: 'Find the inactive ingredients of one tablet at home',
      how: 'Pick a tablet or capsule you own and read its “Inactive ingredients” on the box, or look it up on the free DailyMed website (dailymed.nlm.nih.gov). For each excipient, guess its job from today’s board and look up one you do not know.',
      link: 'https://dailymed.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phar303-3',
    title: 'Compounding a solution and a cream',
    minutes: 14,
    goals: [
      'Calculate the drug needed for a percent strength',
      'Follow the steps for compounding a solution made up to volume',
      'Describe how a cream is made by levigation and geometric dilution',
    ],
    steps: [
      {
        say: 'Today you make medicines. Compounding is preparing a medicine for one patient from its ingredients, on a prescription. Odessa does it daily.',
        board: {
          title: 'PHAR 303 · Lesson 3: Compounding',
          lines: [
            'Calculate → check → weigh → mix → label → second check',
            'Percent strength tells you the drug per 100 parts',
            'Always calculate before you pick up a spatula',
          ],
        },
      },
      { say: 'Why compound? A child needs a liquid. A patient is allergic to a dye. A manufactured strength does not exist, or the drug is on shortage.' },
      {
        say: 'First, percent strength. Percent is parts per hundred, and the units tell you what the parts are.',
        board: {
          title: 'Percent strength',
          lines: [
            '% w/v = grams per 100 mL (solutions)',
            '% w/w = grams per 100 g (creams, ointments)',
            '1% w/v = 1 g per 100 mL = 10 mg per mL',
            'Drug needed = percent ÷ 100 × final amount',
          ],
        },
      },
      { say: 'Worked example. A prescription calls for 120 mL of a 2% solution. 2% means 2 g per 100 mL, so 120 mL needs 1.2 times that.' },
      { say: '2 g × 1.2 is 2.4 g. Check the other way: 0.02 × 120 mL = 2.4 g. Two routes, same answer. A good habit.' },
      {
        check: {
          ask: 'A 1% w/v solution contains how many milligrams of drug in each mL?',
          replies: ['1 mg', '10 mg', '100 mg', '0.1 mg'],
          right: 1,
          why: '1% w/v is 1 g per 100 mL. 1,000 mg ÷ 100 mL = 10 mg per mL. A 0.1% solution would be 1 mg per mL.',
        },
      },
      {
        say: 'Now the solution itself. Do not dissolve the drug in the full volume. Dissolve it in part of the liquid, then bring it up to the final volume.',
        board: {
          title: 'Making a solution up to volume (qs ad)',
          lines: [
            '1. Calculate and have it checked',
            '2. Weigh the drug on a balance',
            '3. Dissolve in about half the vehicle',
            '4. Pour into a graduated cylinder; add vehicle to the mark',
            '5. Read at eye level, bottom of the curve; mix, label',
          ],
        },
      },
      { say: 'Why not just add 120 mL of water? Because the drug takes up room. Drug plus 120 mL of water is more than 120 mL. So you add water up to the mark.' },
      { say: 'The curved surface of liquid in the cylinder is called the meniscus. You read the bottom of the curve, with your eye level with it.' },
      {
        lab: {
          title: 'Make a solution up to volume',
          at: 1,
          intro: 'Come to the compounding bench. Odessa and you will make 100 mL of a solution. Say each step out loud as you go.',
          steps: [
            {
              do: 'Weigh the drug',
              see: 'Odessa sets a weighing boat on the balance, zeroes it, and scoops in white powder until the display shows the calculated amount. Her partner checks the number against the order.',
            },
            {
              do: 'Dissolve it in part of the water',
              see: 'You stir the powder into about 60 mL of purified water in a beaker. It clears in a minute. Stirring slowly keeps air bubbles out.',
            },
            {
              do: 'Transfer to the cylinder, rinse',
              see: 'You pour into a graduated cylinder, then rinse the beaker with a little water into the cylinder, so no drug is left behind.',
            },
            {
              do: 'Add water up to 100 mL',
              ask: 'The liquid’s surface is curved. Where on it do you read 100 mL?',
              replies: ['The top of the curve at the glass', 'The bottom of the curve, at eye level', 'Anywhere, it is close enough'],
              right: 1,
              why: 'The meniscus in glass curves up at the edge. The reading is its lowest point, viewed at eye level. Reading from above or below shifts the volume.',
            },
            {
              do: 'Mix and label it',
              see: 'You stopper and invert it. Odessa writes the patient, drug, strength, date made, beyond-use date and initials. A second person signs the check.',
            },
          ],
          record: 'In your own words: why do we dissolve the drug first and then add vehicle to the final volume?',
          after: 'Calculate, weigh, dissolve, make up to volume, label, check. Every compounding order is a version of that.',
        },
      },
      {
        solve: {
          title: 'Grams for a solution',
          prompt: 'A prescription is for 240 mL of a 0.5% w/v solution. How many grams of drug do you weigh?',
          answer: 1.2,
          tolerance: 0.01,
          unit: 'g',
          hints: [
            '0.5% w/v means 0.5 g in every 100 mL.',
            '240 mL is 2.4 times 100 mL. 0.5 × 2.4 = ?',
          ],
          solution: '0.5 g per 100 mL × 2.4 (since 240 ÷ 100) = 1.2 g. Check: 0.005 × 240 = 1.2 g. Or 5 mg per mL × 240 mL = 1,200 mg.',
        },
      },
      {
        say: 'Creams and ointments are semisolids for the skin. A cream is an oil-and-water emulsion. An ointment is mostly oil: greasier, and it holds in moisture.',
        board: {
          title: 'Making a cream from a powder',
          lines: [
            'Levigate: grind the powder with a drop of liquid to a paste',
            'Then mix it into the base in small portions',
            'Geometric dilution: add base in equal amounts to the mix',
            'Mix until smooth; check there is no grit',
          ],
        },
      },
      { say: 'Levigation means grinding the powder with a little liquid, like mineral oil, into a smooth paste. It stops lumps and grit in the finished cream.' },
      { say: 'Geometric dilution: mix the drug with about an equal amount of base, then add that much again, and again. A small amount of drug gets evenly spread.' },
      {
        check: {
          ask: 'You are adding a small amount of drug powder to 100 g of cream base. What gives the most even result?',
          replies: ['Dump all the base on the powder and stir briefly', 'Levigate the powder, then mix in base in equal portions', 'Heat the drug until it melts into the base'],
          right: 1,
          why: 'A smooth paste first, then geometric dilution, spreads a small amount of drug evenly. Dumping it all in leaves pockets of strong cream.',
        },
      },
      {
        solve: {
          title: 'Grams of base',
          prompt: 'You make 60 g of a 1% w/w cream. The drug is a powder. How many grams of cream base do you weigh out to go with it?',
          answer: 59.4,
          tolerance: 0.05,
          unit: 'g',
          hints: [
            '1% w/w of 60 g is 0.6 g drug.',
            'The rest of the 60 g is base: 60 − 0.6.',
          ],
          solution: '1% of 60 g = 0.6 g of drug. The total weight is 60 g, so base = 60 − 0.6 = 59.4 g. Because % w/w is by weight, the parts add up to the total weight.',
          after: 'By weight, the parts always add up. By volume, as you saw, they do not.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a pharmacy label say the beyond-use date and not just “use by”? What would you check before compounding?',
          look: ['calculate', 'second', 'check', 'date'],
          model: 'A compounded product has not had a manufacturer’s long stability testing, so the pharmacy sets a conservative, usually shorter, beyond-use date for it. Before compounding I calculate the amounts, have a second person check, and make sure the right ingredients are on hand.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: calculate first, keep your units, and let a second person check you.' },
    ],
    recap: [
      '% w/v is grams per 100 mL and % w/w is grams per 100 g; 1% w/v is 10 mg per mL.',
      'A solution is made by dissolving the drug in part of the vehicle, then adding vehicle to the final volume.',
      'Read a meniscus at its lowest point at eye level.',
      'A cream is made by levigating the powder, then mixing it into the base by geometric dilution.',
    ],
    words: [
      { term: 'compounding', means: 'preparing a medicine for a patient from its ingredients, on a prescription' },
      { term: 'w/v', means: 'weight in volume: grams of drug per 100 mL of liquid' },
      { term: 'w/w', means: 'weight in weight: grams of drug per 100 g of product' },
      { term: 'qs ad', means: 'add enough vehicle to reach the final amount' },
      { term: 'meniscus', means: 'the curve at a liquid’s surface in a tube; read its lowest point' },
      { term: 'levigation', means: 'grinding a powder with a small amount of liquid to make a smooth paste' },
      { term: 'geometric dilution', means: 'mixing a small amount of drug with equal parts of base, again and again' },
    ],
    homework: {
      deed: 'Make a 1% salt solution in your kitchen and check it',
      how: 'You need a kitchen scale in grams and a 1-liter measuring jug. First calculate how many grams of salt make 1,000 mL of a 1% w/v solution (10 g). Weigh it, dissolve it in part of the water, then add water up to the 1 L mark. Write the mg per mL (10). A small batch would need a finer scale than a kitchen one, so you made a big one. Do not drink it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phar303-4',
    title: 'Sterile technique and USP standards',
    minutes: 14,
    goals: [
      'Explain why sterile products need special rules and who sets them',
      'Describe aseptic technique in a hood step by step',
      'Name the main USP chapters and what each covers',
    ],
    steps: [
      {
        say: 'Today the stakes go up. Something swallowed meets your gut’s defenses. Something injected goes into blood, spine or eye with nothing in between.',
        board: {
          title: 'PHAR 303 · Lesson 4: Sterile technique',
          lines: [
            'Sterile = free of living microorganisms',
            'Injections, eye drops, IV bags must be sterile',
            'People are the main source of contamination',
          ],
        },
      },
      { say: 'Contaminated injectable medicines have caused real outbreaks and deaths in the U.S., some traced to poor procedures at compounding pharmacies.' },
      {
        say: 'So there are standards. The United States Pharmacopeia, or USP, is a nonprofit that writes them. Its chapters have numbers.',
        board: {
          title: 'The USP chapters to know',
          lines: [
            '<795>: compounding NONsterile products (creams, liquids)',
            '<797>: compounding STERILE products',
            '<800>: handling hazardous drugs (like chemotherapy)',
            'State boards and FDA enforce; USP writes the standard',
          ],
        },
      },
      { say: 'USP writes the standards. In practice, a state board of pharmacy and the FDA make them enforceable. Check your state, since rules differ in details.' },
      {
        check: {
          ask: 'A pharmacy mixes IV bags for a hospital patient. Which USP chapter is the main standard for that?',
          replies: ['<795>, nonsterile compounding', '<800>, hazardous drugs only', '<797>, sterile compounding'],
          right: 2,
          why: 'Chapter 797 covers sterile compounding, including IV preparations. 795 is for creams and liquids that need not be sterile. 800 adds rules for hazardous drugs such as chemotherapy.',
        },
      },
      {
        say: 'Sterile work happens in clean air. A hood pushes air through a HEPA filter, which removes particles, and the air flows over your work.',
        board: {
          title: 'Clean air',
          lines: [
            'HEPA filter: removes at least 99.97% of 0.3 micron particles',
            'Air in the hood’s work area meets ISO Class 5',
            'The hood usually sits in a cleanroom, not an ordinary room',
            'First air: air straight from the filter. Never block it',
          ],
        },
      },
      { say: 'First air is the cleanest air, straight from the filter onto your supplies. Put a hand between filter and needle and the needle is not in it.' },
      { say: 'People shed skin and germs constantly. So you gown up: hair cover, mask, gown, sterile gloves, after washing your hands the right way.' },
      { say: 'Alcohol matters too. Everything entering the hood is wiped with sterile 70% alcohol. Gloves are re-sprayed after touching anything else.' },
      {
        lab: {
          title: 'Aseptic steps at the hood',
          at: 0,
          intro: 'Come to the demonstration table. We are filling a syringe from a vial in the hood, the way a sterile pharmacy does, one step at a time.',
          steps: [
            {
              do: 'Wash hands, put on gown and gloves',
              see: 'You wash to the elbows, then pull on the gown and sterile gloves. Odessa sprays your gloves with sterile alcohol and watches them dry.',
            },
            {
              do: 'Wipe the vial’s rubber top with alcohol',
              see: 'You wipe the stopper with a sterile 70% alcohol swab and let it dry. Odessa reminds you: do not touch it afterward.',
            },
            {
              do: 'Place your supplies in the hood',
              ask: 'Where does the vial go in the hood’s work area?',
              replies: ['Deep inside, with nothing between it and the filter', 'In front of the filter, blocked by your arm', 'At the edge of the hood, half outside'],
              right: 0,
              why: 'Work deep inside the hood, in first air, with nothing blocking the filter. Items near the front edge or behind your arm sit in air that can carry room germs.',
            },
            {
              do: 'Draw up the dose',
              see: 'You push the needle through the stopper at an angle, inject a little air first, then draw up the dose. You never touch the needle or the syringe tip.',
            },
            {
              do: 'Brush the needle on your glove',
              ask: 'You brush the needle on your glove by accident. What now?',
              replies: ['Wipe it with alcohol and continue', 'Throw it away and start with a new sterile needle', 'Keep going; gloves are sterile'],
              right: 1,
              why: 'A touched needle is contaminated. Wiping cannot make it sterile. Replace it. Contaminated supplies are discarded, never rescued.',
            },
          ],
          record: 'In your own words: which one rule of aseptic work seems hardest to follow in real life, and why?',
          after: 'That is aseptic technique: clean air, clean hands, and never touching what must stay sterile.',
        },
      },
      {
        say: 'Pharmacies prove their staff can do it. In a media-fill test, the person runs the whole routine using growth broth in place of drug.',
        board: {
          title: 'Proving it works',
          lines: [
            'Media fill: aseptic routine with broth; incubate; stays clear',
            'Glove-fingertip test: fingertips pressed on agar plates',
            'Beyond-use date: depends on how and where it was made',
            'Endotoxin and sterility testing for some products',
          ],
        },
      },
      { say: 'The filled vials are then incubated for about two weeks. If the broth stays clear, no germs got in. Cloudy means some did.' },
      { say: 'A sterile product’s beyond-use date depends on where it was made, how it was sterilized and how it is stored. A cleaner process buys a longer date.' },
      { say: 'Two kinds. A 503A pharmacy compounds for a patient on a prescription. A 503B outsourcing facility makes bigger batches under FDA oversight.' },
      {
        check: {
          ask: 'A technician finishes a media-fill test and the broth in the vial turns cloudy a week later. What does it mean?',
          replies: ['The test passed; cloudy means it grew well', 'Microbes got in during the process; the technique failed', 'The broth is simply old'],
          right: 1,
          why: 'Cloudy growth broth means microorganisms were introduced during the process. The person needs retraining and retesting before preparing sterile products.',
        },
      },
      {
        solve: {
          title: 'Drawing up a dose',
          prompt: 'A prescription is for 40 mg of drug. The vial is 10 mg per mL. How many mL do you draw into the syringe?',
          answer: 4,
          unit: 'mL',
          hints: [
            'mL = dose ÷ strength.',
            '40 mg ÷ 10 mg/mL = ?',
          ],
          solution: '40 mg ÷ 10 mg per mL = 4 mL. Check by units: mg ÷ (mg/mL) leaves mL.',
        },
      },
      {
        solve: {
          title: 'How fast should the bag run?',
          prompt: 'An order says to give 500 mL of IV fluid over 4 hours. At what rate, in mL per hour, should the pump run?',
          answer: 125,
          unit: 'mL/h',
          hints: [
            'Rate = volume ÷ time.',
            '500 mL ÷ 4 h = ?',
          ],
          solution: '500 mL ÷ 4 hours = 125 mL per hour.',
          after: 'A pump with the wrong rate typed in is a classic error. PHAR 304 shows how smart pumps and double checks catch it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a sterile product made in a hood while a cream can be made on an open bench?',
          look: ['inject', 'sterile', 'infection', 'blood'],
          model: 'An injected medicine bypasses the body’s defenses, so any germ goes straight into the blood or tissue and can cause serious infection. A cream sits on the skin, which is a barrier and does not need to be sterile.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: when a medicine is injected, sterility is part of the medicine.' },
    ],
    recap: [
      'Injected medicines bypass the body’s defenses, so they must be sterile.',
      'USP <795> covers nonsterile compounding, <797> sterile compounding and <800> hazardous drugs; boards and FDA enforce.',
      'Aseptic technique: HEPA-filtered first air, clean hands and gloves, and never touching sterile surfaces.',
      'Media-fill and glove-fingertip tests prove a person’s technique; a touched needle is discarded.',
    ],
    words: [
      { term: 'sterile', means: 'free of living microorganisms' },
      { term: 'USP', means: 'the United States Pharmacopeia, a nonprofit that writes drug quality and compounding standards' },
      { term: 'HEPA filter', means: 'a filter that removes at least 99.97% of particles 0.3 microns across' },
      { term: 'first air', means: 'air flowing directly from the HEPA filter; keep it unblocked' },
      { term: 'aseptic technique', means: 'handling sterile items so that no germs are introduced' },
      { term: 'media fill', means: 'a test of aseptic skill done with growth broth in place of drug' },
    ],
    homework: {
      deed: 'Wash your hands for 20 seconds, timed, and write the steps',
      how: 'Wash your hands as the CDC describes: wet, lather, scrub all surfaces including thumbs and under nails for 20 seconds, rinse, dry. Time it. Then write the steps on paper and compare them with the CDC’s page.',
      link: 'https://www.cdc.gov/clean-hands/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phar303-5',
    title: 'Calculation practice: dilutions, ratios and alligation',
    minutes: 14,
    goals: [
      'Dilute a stock solution or cream to a new strength',
      'Read a ratio strength and turn it into a percent and mg per mL',
      'Use alligation and an aliquot when a simple weighing will not do',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You learned percent strength in lesson 3. Today we push it further, on the kinds of orders a compounding bench really gets.',
        board: {
          title: 'PHAR 303 · Lesson 5: Calculation practice',
          lines: [
            'Dilution: C1 × Q1 = C2 × Q2',
            'Ratio strength: 1:1,000 means 1 g in 1,000 mL',
            'Alligation: mixing two strengths to get a third',
            'Aliquot: weighing an amount too small to weigh',
          ],
        },
      },
      { say: 'Most compounding errors are not bad mixing. They are bad arithmetic: a slipped decimal, a lost unit. So we practice until it is dull.' },
      {
        say: 'Dilution first. The amount of drug does not change when you add vehicle. Only the strength and the total amount change.',
        board: {
          title: 'Dilution',
          lines: [
            'Drug before = drug after',
            'C1 × Q1 = C2 × Q2 (C = strength, Q = quantity)',
            'Example: 200 mL of 2% from a 10% stock',
            'Q1 = 2 × 200 ÷ 10 = 40 mL of stock',
            'Then add vehicle up to 200 mL (qs ad)',
          ],
        },
      },
      { say: 'A common slip is adding the full 200 mL of vehicle to the stock. Measure the stock, then add vehicle up to the mark, as in lesson 3.' },
      { say: 'Check it the long way. 200 mL of 2% holds 4 g. 40 mL of 10% stock holds 4 g. Same drug. Good.' },
      {
        solve: {
          title: 'Diluting a stock solution',
          prompt: 'You need 250 mL of a 0.5% w/v solution. You have a 5% w/v stock solution. How many mL of stock do you measure before adding vehicle to 250 mL?',
          answer: 25,
          unit: 'mL',
          hints: [
            'C1 × Q1 = C2 × Q2, so Q1 = C2 × Q2 ÷ C1.',
            '0.5 × 250 ÷ 5 = ?',
          ],
          solution: 'Q1 = 0.5 × 250 ÷ 5 = 25 mL. Check: 250 mL of 0.5% holds 1.25 g, and 25 mL of 5% holds 1.25 g. Measure 25 mL of stock, then add vehicle up to 250 mL.',
        },
      },
      {
        say: 'Ratio strength is an older way to write weak strengths, still printed on some labels. Turn it into a percent before you calculate.',
        board: {
          title: 'Ratio strength',
          lines: [
            '1:1,000 = 1 g in 1,000 mL = 0.1% = 1 mg per mL',
            '1:10,000 = 0.01% = 0.1 mg per mL',
            'Bigger second number = weaker product',
            'Write mg per mL beside it, every time',
          ],
        },
      },
      { say: 'It matters. Epinephrine came in 1:1,000 and 1:10,000 strengths, ten times apart, and mix-ups hurt people. That is why U.S. labels now show mg per mL.' },
      {
        check: {
          ask: 'A label says 1:2,000. How many mg of drug are in each mL?',
          replies: ['2 mg', '0.5 mg', '0.05 mg', '5 mg'],
          right: 1,
          why: '1:2,000 is 1 g in 2,000 mL, which is 1,000 mg in 2,000 mL, or 0.5 mg per mL. It is half as strong as 1:1,000.',
        },
      },
      {
        say: 'Alligation is a quick way to mix a strong and a weak product to get one in between. Picture a grid, and subtract across it.',
        board: {
          title: 'Alligation: 40 g of 5% from 10% and 2%',
          lines: [
            'Parts of 10% = 5 − 2 = 3',
            'Parts of 2% = 10 − 5 = 5',
            'Total = 8 parts; 40 g ÷ 8 = 5 g a part',
            '10%: 3 × 5 = 15 g · 2%: 5 × 5 = 25 g',
            'Check: 1.5 g + 0.5 g = 2 g = 5% of 40 g',
          ],
        },
      },
      { say: 'Notice the check at the bottom. Add up the drug from each part and compare it with what the order needs. If it does not match, stop.' },
      {
        solve: {
          title: 'Mixing two creams',
          prompt: 'You must make 30 g of a 1.5% cream by mixing a 2.5% cream with plain base (0%). How many grams of the 2.5% cream do you use?',
          answer: 18,
          unit: 'g',
          hints: [
            'Parts of 2.5% = 1.5 − 0 = 1.5. Parts of base = 2.5 − 1.5 = 1. Total 2.5 parts.',
            '30 g × 1.5 ÷ 2.5 = ?',
          ],
          solution: 'Parts: 1.5 of the 2.5% cream and 1 of base, 2.5 in all. 30 × 1.5 ÷ 2.5 = 18 g of 2.5% cream and 12 g of base. Check: 18 × 0.025 = 0.45 g, and 0.45 ÷ 30 = 1.5%.',
          after: 'With plain base as one side, alligation and dilution give the same answer. Try it both ways.',
        },
      },
      { say: 'Alligation works only when both products are in the same units, both % w/w or both % w/v, and mix well together.' },
      {
        say: 'Last, the amount too small to weigh. Every balance has a smallest weight it can weigh accurately. Below it, the error is too large.',
        board: {
          title: 'Least weighable quantity',
          lines: [
            'Class III prescription balance: sensitivity 6 mg',
            'For ≤ 5% error: 6 mg ÷ 0.05 = 120 mg',
            'Electronic balances: check the balance’s own minimum',
            'Too small? Use an aliquot',
          ],
        },
      },
      {
        lab: {
          title: 'Weighing 30 mg by aliquot',
          at: 2,
          intro: 'Come to the jars and scales. Ravi needs 30 mg of a drug. His balance cannot weigh less than 120 mg well. Watch the way around it.',
          steps: [
            {
              do: 'Weigh 120 mg of drug',
              see: 'Ravi weighs 120 mg of the drug powder, the smallest amount his balance weighs within 5%.',
            },
            {
              do: 'Add 480 mg of lactose',
              see: 'He weighs 480 mg of lactose, an inert diluent, and mixes the two by geometric dilution in a mortar. The mix is 600 mg, one part drug in five.',
            },
            {
              do: 'Weigh out part of the mix',
              ask: 'How much of the 600 mg mixture holds exactly 30 mg of drug?',
              replies: ['30 mg', '120 mg', '150 mg', '480 mg'],
              right: 2,
              why: 'The mix is 1 part drug in 5. 30 mg of drug sits in 30 × 5 = 150 mg of mixture. 150 mg is above 120 mg, so the balance can weigh it well.',
            },
            {
              do: 'Record every weight',
              see: 'Ravi writes all three weights in the compounding record. The rest of the mixture is labeled and set aside as the record directs, not thrown in a drawer.',
            },
          ],
          record: 'In your own words: why is it safer to weigh 150 mg of a mixture than 30 mg of the pure drug?',
          after: 'An aliquot trades one impossible weighing for two easy ones. Every number goes in the record.',
        },
      },
      { say: 'Pick a diluent that is safe for this patient. Lactose is common, but not for someone who must avoid it. The record says which one you used.' },
      {
        check: {
          ask: 'Your balance weighs no less than 120 mg within 5%. The order needs 80 mg of drug. What do you do?',
          replies: ['Weigh 80 mg; it is close enough', 'Use an aliquot, or a more sensitive balance', 'Weigh 120 mg and use it all'],
          right: 1,
          why: '80 mg is below the least weighable quantity, so the error could be more than 5%. Weighing 120 mg and using it all would give 50% too much drug.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: write C1 × Q1 = C2 × Q2, the alligation grid and 1:1,000 = 1 mg per mL, each with one worked example.',
          example: '10% stock to 200 mL of 2%: 2 × 200 ÷ 10 = 40 mL stock, then qs ad 200 mL.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: the drug does not change when you dilute, so write what it was, what it will be, and check it both ways.' },
    ],
    recap: [
      'Dilution keeps the drug the same: C1 × Q1 = C2 × Q2, then qs ad to the final amount.',
      'Turn a ratio strength into mg per mL: 1:1,000 is 1 mg per mL; 1:10,000 is 0.1 mg per mL.',
      'Alligation mixes two strengths; always check the total drug at the end.',
      'Below a balance’s least weighable quantity, use an aliquot or a finer balance.',
    ],
    words: [
      { term: 'stock solution', means: 'a concentrated solution kept on hand and diluted to make weaker ones' },
      { term: 'ratio strength', means: 'a strength written as 1 part in so many parts, such as 1:1,000' },
      { term: 'alligation', means: 'a grid method for mixing two strengths to get one in between' },
      { term: 'least weighable quantity', means: 'the smallest amount a balance can weigh within the allowed error' },
      { term: 'aliquot', means: 'a measured part of a larger mixture, used to get an amount too small to weigh' },
      { term: 'diluent', means: 'an inert substance used to dilute a drug, such as lactose' },
    ],
    homework: {
      deed: 'Work six compounding calculations, each checked two ways',
      how: 'On paper, make up and solve six problems: two dilutions (C1 × Q1 = C2 × Q2), two ratio strengths turned into mg per mL, and two alligations. For each, write the answer, then check it a second way (total drug before and after). Circle any one where the two ways disagree and find the slip. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phar303-6',
    title: 'Practice: an oral suspension made from tablets',
    minutes: 14,
    goals: [
      'Work out how many tablets a liquid order needs',
      'Make a suspension from tablets in the right order',
      'Label it so it is shaken, stored and used correctly',
    ],
    steps: [
      {
        say: 'Today you make the most common thing a community compounding bench makes: a liquid for a child, made from tablets.',
        board: {
          title: 'PHAR 303 · Lesson 6: A suspension from tablets',
          lines: [
            'When there is no liquid on the market',
            'Tablets → fine powder → paste → suspension',
            'A published formula, a record, a second check',
            'Label: shake well, storage, beyond-use date',
          ],
        },
      },
      { say: 'Most tablets do not dissolve fully in water. So the result is a suspension, and you remember from lesson 1 what that means: shake well.' },
      { say: 'Good practice starts from a published, tested formula, not a guess. It names the vehicle, the strength and a stability-backed date.' },
      {
        say: 'Step one is arithmetic. How much drug does the whole bottle hold? Then how many tablets give that much?',
        board: {
          title: 'Worked example',
          lines: [
            'Order: 100 mL of a 5 mg/mL suspension',
            'Drug needed: 100 mL × 5 mg/mL = 500 mg',
            'Tablets on hand: 25 mg each',
            '500 mg ÷ 25 mg = 20 tablets',
          ],
        },
      },
      {
        solve: {
          title: 'How many tablets?',
          prompt: 'An order is for 150 mL of a 1 mg/mL oral suspension. You have 10 mg tablets. How many tablets do you need?',
          answer: 15,
          unit: 'tablets',
          hints: [
            'Total drug = volume × strength = 150 mL × 1 mg/mL.',
            '150 mg ÷ 10 mg per tablet = ?',
          ],
          solution: '150 mL × 1 mg/mL = 150 mg of drug. 150 mg ÷ 10 mg = 15 tablets. Count them twice, and have a second person check the count and the strength on the stock bottle.',
        },
      },
      {
        say: 'Now the method. Order matters, and each step fixes a problem the next step would otherwise have.',
        board: {
          title: 'The method',
          lines: [
            '1. Grind the tablets to a fine powder (triturate)',
            '2. Wet the powder with a little vehicle: a smooth paste',
            '3. Add more vehicle in portions, mixing each time',
            '4. Pour into a graduated cylinder; rinse the mortar in',
            '5. qs ad to final volume; into the bottle; shake',
          ],
        },
      },
      { say: 'Trituration means grinding in a mortar with a pestle. Coarse grit settles fast and doses unevenly. Fine powder stays suspended longer.' },
      { say: 'The vehicle is often a ready-made suspending liquid mixed with a flavored syrup. The suspending part slows settling; the syrup makes it taste better.' },
      {
        check: {
          ask: 'You pour all 100 mL of vehicle onto the dry powder at once. What is the likely problem?',
          replies: ['None; it saves time', 'Lumps of dry powder that never wet properly', 'The drug becomes stronger'],
          right: 1,
          why: 'Dry powder clumps when flooded. Wetting it first into a smooth paste, then adding vehicle in portions, gives an even suspension without lumps.',
        },
      },
      {
        lab: {
          title: 'Twenty tablets into a suspension',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has twenty 25 mg tablets counted and checked. You make 100 mL of 5 mg/mL.',
          steps: [
            {
              do: 'Grind the tablets in the mortar',
              see: 'You grind with firm circles of the pestle. After a few minutes the tablets are a fine, even powder with no visible chips.',
            },
            {
              do: 'Wet the powder into a paste',
              see: 'You add the vehicle a few mL at a time and work it in. The powder turns into a smooth paste, like thin toothpaste, with no dry pockets.',
            },
            {
              do: 'Add vehicle in portions',
              see: 'You add about 10 mL, mix, then more, until the mortar holds a pourable liquid. You pour it into a graduated cylinder.',
            },
            {
              do: 'Bring it to volume',
              ask: 'The mortar still has a film of drug on it. What do you do before adding vehicle to 100 mL?',
              replies: ['Rinse the mortar with vehicle and add the rinse', 'Leave it; it is only a little', 'Scrape it into the trash'],
              right: 0,
              why: 'The film is part of the 500 mg. Rinse it into the cylinder with a little vehicle, then add vehicle up to 100 mL, so the bottle holds the full dose.',
            },
            {
              do: 'Bottle and label it',
              see: 'You pour it into an amber bottle. Odessa adds “Shake well”, storage and the beyond-use date, and the pharmacist checks it all before it goes out.',
            },
          ],
          record: 'In your own words: which step of the method would most change the dose if you skipped it?',
          after: 'Grind, wet, add in portions, rinse, make up to volume. Every tablet suspension follows that path.',
        },
      },
      {
        say: 'The label is part of the medicine. A parent at 2 a.m. reads it, not your record.',
        board: {
          title: 'The label must say',
          lines: [
            'Patient, drug, strength in mg per mL, dose in mL',
            '“Shake well before each use”',
            'Storage: refrigerate, or room temperature',
            'Beyond-use date, and that it was compounded',
          ],
        },
      },
      { say: 'Write the strength as mg per mL, and the dose in mL. A dose in teaspoons invites kitchen spoons. Give an oral syringe or dosing cup.' },
      { say: 'The beyond-use date comes from a stability study for that exact formula, or from USP’s default dates, which you meet in lesson 8.' },
      {
        solve: {
          title: 'From the order to the syringe',
          prompt: 'The suspension you made is 5 mg/mL. The prescription says to give 12 mg twice a day. How many mL is each dose?',
          answer: 2.4,
          tolerance: 0.01,
          unit: 'mL',
          hints: [
            'mL = dose in mg ÷ strength in mg per mL.',
            '12 ÷ 5 = ?',
          ],
          solution: '12 mg ÷ 5 mg/mL = 2.4 mL. Check: 2 mL holds 10 mg and 0.4 mL holds 2 mg, so 2.4 mL holds 12 mg. An oral syringe marked in 0.1 mL measures it.',
        },
      },
      { say: 'At pickup the pharmacist shows the parent how to shake the bottle and fill the syringe to the right line. Seeing it done beats reading it.' },
      {
        check: {
          ask: 'Why does the label give the dose in mL with an oral syringe rather than in teaspoons?',
          replies: ['Teaspoons are not allowed in the U.S.', 'Kitchen spoons vary, so mL with a marked syringe is accurate', 'mL looks more professional'],
          right: 1,
          why: 'Household spoons hold very different amounts. U.S. pharmacy groups recommend mL only, with a marked oral syringe or cup, to stop dosing errors.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you grind the tablets fine and wet them into a paste before adding most of the vehicle?',
          look: ['powder', 'paste', 'lumps', 'even'],
          model: 'Fine powder stays suspended and spreads evenly, while coarse grit settles fast. Wetting it into a paste first stops dry lumps forming, so each dose gets the same amount of drug.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: count right, grind fine, wet first, add slowly, rinse, make up to volume, and label it to be shaken.' },
    ],
    recap: [
      'Total drug = volume × strength; tablets = total drug ÷ tablet strength, counted and checked twice.',
      'Grind fine, wet into a paste, add vehicle in portions, rinse the mortar, then qs ad.',
      'Label strength in mg per mL, the dose in mL, “shake well”, storage and the beyond-use date.',
      'Start from a published formula with stability data, never a guess.',
    ],
    words: [
      { term: 'triturate', means: 'to grind a solid to a fine powder in a mortar' },
      { term: 'mortar and pestle', means: 'a bowl and a club-shaped tool for grinding and mixing' },
      { term: 'vehicle', means: 'the liquid or base a drug is carried in' },
      { term: 'suspending agent', means: 'an ingredient that thickens a liquid so particles settle slowly' },
      { term: 'oral syringe', means: 'a needle-free syringe for measuring and giving liquid by mouth' },
    ],
    homework: {
      deed: 'Write a step-by-step method card for a tablet suspension',
      how: 'On one index card or page, write the method for 100 mL of a 5 mg/mL suspension from 25 mg tablets: the calculation, the five steps in order, and what the label must say. Then read it aloud to someone, or record yourself, and fix any step that sounded unclear. Keep the card. Do not crush or mix any real medicine.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phar303-7',
    title: 'Practice: ointment bases and diluting a cream',
    minutes: 14,
    goals: [
      'Name the four kinds of ointment base and what each is good for',
      'Dilute or mix creams to a new strength and check the result',
      'Spot the mixing mistakes that leave grit or uneven strength',
    ],
    steps: [
      {
        say: 'In lesson 3 you made a cream by levigation. Today you choose the base, dilute a cream, and catch the mistakes that ruin one.',
        board: {
          title: 'PHAR 303 · Lesson 7: Bases and diluting',
          lines: [
            'Four kinds of base, from greasy to washable',
            'Diluting a cream: the same C1 × Q1 = C2 × Q2',
            'Mixing two strengths: add up the drug',
            'Check: smooth, even, no grit',
          ],
        },
      },
      { say: 'A base is not just filler. It decides how the product feels, whether it washes off, and how well it holds water in the skin.' },
      {
        say: 'USP sorts ointment bases into four groups. Learn them from greasiest to most washable.',
        board: {
          title: 'The four kinds of base',
          lines: [
            'Hydrocarbon: white petrolatum. Greasy, seals in water',
            'Absorption: lanolin, hydrophilic petrolatum. Take up water',
            'Water-removable: o/w creams. Wash off with water',
            'Water-soluble: polyethylene glycol (PEG). No oil at all',
          ],
        },
      },
      { say: 'Dry, cracked skin often does best under a greasy hydrocarbon base. A hairy or weeping area suits a washable cream. The site chooses the base.' },
      { say: 'Lotions are thin and spread over large areas. Pastes are stiff with powder and stay where they are put. Again, the site decides.' },
      { say: 'Absorption bases can take up water without separating. A hydrocarbon base cannot: try to stir in a water solution and it beads and weeps.' },
      {
        check: {
          ask: 'A drug must be dissolved in a little water before it goes into the base. Which base takes the water best?',
          replies: ['White petrolatum', 'An absorption base such as hydrophilic petrolatum', 'Mineral oil alone'],
          right: 1,
          why: 'Absorption bases are made to take up water. Plain petrolatum and mineral oil are hydrocarbons; water stirred into them separates out.',
        },
      },
      {
        say: 'Diluting a cream uses the same rule as diluting a solution. The drug stays the same; you add base to lower the strength.',
        board: {
          title: 'Worked example: 60 g of 2.5% down to 1%',
          lines: [
            'Drug in tube: 60 g × 2.5% = 1.5 g',
            'Final weight at 1%: 1.5 g ÷ 0.01 = 150 g',
            'Base to add: 150 − 60 = 90 g',
            'Use the SAME kind of base as the cream',
          ],
        },
      },
      { say: 'That last line matters. Stir a water-based cream into a greasy ointment and it can separate. Check that the bases are compatible first.' },
      {
        solve: {
          title: 'Diluting an ointment',
          prompt: 'You have 30 g of a 2% ointment. The order is for a 0.5% ointment. How many grams of the same base do you add?',
          answer: 90,
          unit: 'g',
          hints: [
            'Drug = 30 g × 2% = 0.6 g. At 0.5%, what total weight holds 0.6 g?',
            '0.6 ÷ 0.005 = 120 g total. Subtract the 30 g you already have.',
          ],
          solution: 'Drug = 0.6 g. Final weight = 0.6 ÷ 0.005 = 120 g. Base to add = 120 − 30 = 90 g. Check with C1 × Q1 = C2 × Q2: 2 × 30 = 0.5 × 120. Both sides are 60.',
        },
      },
      {
        say: 'Mixing two strengths? Add up the drug from each, divide by the total weight. That is the strength you made.',
        board: {
          title: 'Mixing two strengths',
          lines: [
            '30 g of 1% + 20 g of 2.5%',
            'Drug: 0.3 g + 0.5 g = 0.8 g',
            'Total: 50 g · Strength: 0.8 ÷ 50 = 1.6%',
          ],
        },
      },
      {
        solve: {
          title: 'What strength did you make?',
          prompt: 'You mix 40 g of a 1% cream with 10 g of plain cream base. What percent strength is the mixture?',
          answer: 0.8,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Drug = 40 g × 1% = 0.4 g. The base adds no drug.',
            'Total weight is 50 g. 0.4 ÷ 50 × 100 = ?',
          ],
          solution: '40 g × 1% = 0.4 g drug. Total weight = 40 + 10 = 50 g. 0.4 ÷ 50 = 0.008, which is 0.8%.',
        },
      },
      { say: 'Alligation from lesson 5 gives the same answer. Two methods that agree are the best check you have on your own arithmetic.' },
      {
        lab: {
          title: 'Diluting a cream on the slab',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has 60 g of 2.5% cream and 90 g of matching base. You make 150 g of 1%.',
          steps: [
            {
              do: 'Put the cream on the ointment slab',
              see: 'You spread the 60 g of 2.5% cream on a glass slab. Odessa sets the 90 g of base beside it, weighed and checked.',
            },
            {
              do: 'Add base in equal portions',
              see: 'You work in about 60 g of base with a steel spatula, folding and pressing, then the last 30 g. This is geometric dilution, as in lesson 3.',
            },
            {
              do: 'Smear a thin layer to look for grit',
              ask: 'A thin smear shows faint streaks of a different color. What does it mean?',
              replies: ['It is mixed; streaks are normal', 'It is not evenly mixed yet; keep working it', 'The base has gone bad'],
              right: 1,
              why: 'Streaks or specks mean uneven mixing, so some of the cream is stronger than the label says. Keep working until a thin smear is smooth and uniform.',
            },
            {
              do: 'Fill the jar and weigh it',
              see: 'You pack it into a tared jar with no air pockets. The scale reads 148.9 g: a little stays on the slab and spatula, as expected. You note it.',
            },
          ],
          record: 'In your own words: how did you know the cream was evenly mixed?',
          after: 'Same base, equal portions, a smear test, and the final weight in the record. That is a sound dilution.',
        },
      },
      { say: 'A slightly low final weight is normal loss on tools. A big gap means a weighing error or a spill. Find out which before it leaves the bench.' },
      {
        check: {
          ask: 'Your 150 g dilution weighs only 120 g in the jar. What do you do?',
          replies: ['Top it up with base to 150 g', 'Stop and find out why before dispensing it', 'Dispense it; the strength is unchanged'],
          right: 1,
          why: 'A 30 g gap is far more than loss on tools. The strength may be wrong. Find the cause; usually the batch is made again. Topping up hides the problem.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: list the four kinds of ointment base, one example and one good use for each.',
          example: 'Hydrocarbon · white petrolatum · very dry, cracked skin.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: choose the base for the skin, keep the drug constant, mix in equal portions, and weigh what you made.' },
    ],
    recap: [
      'Four bases: hydrocarbon, absorption, water-removable and water-soluble, from greasiest to most washable.',
      'To dilute, total weight = drug ÷ new strength; add the difference as the same kind of base.',
      'Mixing two strengths: add up the drug, divide by the total weight.',
      'A smooth smear and a final weight close to the target show a sound batch.',
    ],
    words: [
      { term: 'ointment base', means: 'the semisolid a drug is mixed into for the skin' },
      { term: 'hydrocarbon base', means: 'a greasy, water-free base such as white petrolatum' },
      { term: 'absorption base', means: 'a base that can take up water, such as lanolin' },
      { term: 'water-removable base', means: 'an oil-in-water cream that washes off with water' },
      { term: 'ointment slab', means: 'a smooth glass or porcelain plate for mixing semisolids with a spatula' },
    ],
    homework: {
      deed: 'Sort the skin products at home into the four kinds of base',
      how: 'Find three to five creams, ointments or lotions at home (moisturizers count). Read each ingredient list. Write which kind of base it most likely is (petrolatum first: hydrocarbon; water first: a cream) and why. Then work one dilution: how much base turns 30 g of a 1% cream into 0.5%? (30 g.) Only read the labels; mix nothing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phar303-8',
    title: 'Checking your own work: records and dates',
    minutes: 14,
    goals: [
      'Tell a master formulation record from a compounding record',
      'Set a beyond-use date from USP <795>’s default limits',
      'Run a final check that catches your own mistakes',
    ],
    steps: [
      {
        say: 'Last practice lesson. You can calculate and mix. Now you learn to catch yourself, because the most dangerous mistake is the one nobody looks for.',
        board: {
          title: 'PHAR 303 · Lesson 8: Checking your own work',
          lines: [
            'Two records: the recipe and the batch',
            'Beyond-use dates from USP <795>',
            'A final check before anyone else sees it',
          ],
        },
      },
      { say: 'USP <795> asks for two documents. One is the recipe, written once. The other is the story of this one batch, written every time.' },
      {
        say: 'The master formulation record is the recipe. It is reviewed and approved before anyone follows it.',
        board: {
          title: 'Master formulation record (the recipe)',
          lines: [
            'Name, strength, dosage form',
            'Ingredients and amounts, with the calculations',
            'Equipment and the step-by-step method',
            'Quality checks, container, storage',
            'Beyond-use date and its source; label wording',
          ],
        },
      },
      {
        say: 'The compounding record is the batch. Anyone reading it later should be able to see exactly what was done, by whom, with what.',
        board: {
          title: 'Compounding record (this batch)',
          lines: [
            'Date, who made it, who checked it',
            'Each ingredient’s maker, lot number and expiry',
            'Actual weights and volumes, not just the targets',
            'Quality check results and final yield',
            'The beyond-use date given; link to the recipe',
          ],
        },
      },
      { say: 'Why lot numbers? If a supplier recalls a lot, the pharmacy must find every patient who got it. The record is how.' },
      {
        check: {
          ask: 'A supplier recalls one lot of a drug powder. What tells the pharmacy which patients got it?',
          replies: ['The master formulation record', 'The compounding records, which list each lot used', 'The label on the stock jar'],
          right: 1,
          why: 'The recipe is the same for every batch. Only the compounding record of each batch says which lot went into it, and so which patients to call.',
        },
      },
      {
        say: 'Beyond-use dates. Without a stability study for that formula, USP <795> sets the longest date you may give. Water is what shortens it.',
        board: {
          title: 'USP <795> default beyond-use dates',
          lines: [
            'Aqueous, no preservative: 14 days, refrigerated',
            'Aqueous, with preservative: 35 days',
            'Nonaqueous (ointments, oils): 90 days',
            'Solid (capsules, powders): 180 days',
            'Never later than any ingredient’s own expiry',
          ],
        },
      },
      { say: 'Water lets germs grow and lets many drugs break down. So the wetter the product, the shorter its date. A study can justify a longer one.' },
      { say: 'And the last line on the board catches people. If one ingredient expires in three weeks, the product cannot outlive it.' },
      {
        solve: {
          title: 'Setting the date',
          prompt: 'You make a nonaqueous ointment today, with no stability study. One ingredient’s jar expires in 40 days. How many days from today is the beyond-use date?',
          answer: 40,
          unit: 'days',
          hints: [
            'The USP <795> default for a nonaqueous product is 90 days.',
            'But it can be no later than any ingredient’s expiry. Which is sooner, 90 or 40?',
          ],
          solution: 'The default limit is 90 days, but an ingredient expires in 40 days, and the product cannot outlive its ingredients. The beyond-use date is 40 days from today.',
          after: 'Always check every jar’s expiry, not just the drug’s.',
        },
      },
      {
        say: 'Now the final check, done by you before the second person. Read it as if someone else made it and you expect to find a mistake.',
        board: {
          title: 'Your final check',
          lines: [
            'Calculation: redone a second way',
            'Weights: actual matches target within limits',
            'Look: color, smell, smoothness, no grit, no lumps',
            'Yield: final amount close to the order',
            'Label: matches the prescription, word for word',
          ],
        },
      },
      {
        lab: {
          title: 'Checking a finished batch',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has a finished cream, its record and its label. Check them as if you expect a mistake.',
          steps: [
            {
              do: 'Compare the weights',
              see: 'The record says the drug target was 0.60 g and the actual 0.61 g. The base target was 59.40 g and the actual 59.38 g. Both are close.',
            },
            {
              do: 'Check each jar’s expiry',
              ask: 'The base expires in 60 days. The cream is nonaqueous. The label gives a 90-day date. Is that right?',
              replies: ['Yes, 90 days is the default', 'No, it can be no later than 60 days', 'No, it should be 14 days'],
              right: 1,
              why: 'The 90-day default is a ceiling. The base expires in 60 days, so the cream’s beyond-use date can be no later than that.',
            },
            {
              do: 'Read the label against the order',
              see: 'The order says 1%. The label says 0.1%. A decimal slip on the label only, but a patient would read it. Ravi has you reprint it.',
            },
            {
              do: 'Smear a sample on the slab',
              see: 'A thin smear is smooth and even, with no grit or streaks. The cream itself is sound.',
            },
          ],
          record: 'In your own words: which of the two mistakes would have been more dangerous to the patient, and why?',
          after: 'Two real errors, found before anyone else saw them. That is what a self-check is for.',
        },
      },
      { say: 'Records protect you too. If a parent calls to ask what was in the bottle, a clear record answers in a minute.' },
      { say: 'Your check never replaces the pharmacist’s. Two people catch more than one, because each misses different things.' },
      {
        solve: {
          title: 'Within limits?',
          prompt: 'The target weight of a drug was 2.40 g. You weighed 2.52 g. By what percent is the actual weight above the target?',
          answer: 5,
          unit: '%',
          hints: [
            'Percent error = (actual − target) ÷ target × 100.',
            '(2.52 − 2.40) ÷ 2.40 × 100 = 0.12 ÷ 2.40 × 100 = ?',
          ],
          solution: '(2.52 − 2.40) ÷ 2.40 = 0.12 ÷ 2.40 = 0.05, which is 5%. Many pharmacies set a tighter limit for weighings; check the limit in your own procedures, and reweigh if it is over.',
        },
      },
      {
        check: {
          ask: 'You find your own mistake after the batch is made but before it is checked. What do you do?',
          replies: ['Fix the label quietly and say nothing', 'Record it, correct it, and tell the checking pharmacist', 'Hope the pharmacist catches it'],
          right: 1,
          why: 'Honest records protect patients and help the pharmacy fix the cause. A quiet fix hides a pattern that may repeat.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a watery product get a shorter beyond-use date than an ointment or a capsule?',
          look: ['water', 'microbes', 'break down', 'stability'],
          model: 'Water lets microbes grow and lets many drugs break down by reacting with it. Ointments and dry capsules have little free water, so they stay stable and clean longer.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: the recipe says what to do, the record says what you did, and your check assumes you made a mistake.' },
    ],
    recap: [
      'The master formulation record is the recipe; the compounding record is this batch, with lots and actual weights.',
      'USP <795> defaults: aqueous 14 days refrigerated or 35 with a preservative; nonaqueous 90; solid 180.',
      'A beyond-use date can never be later than any ingredient’s own expiry.',
      'Check calculation, weights, look, yield and label yourself, then hand it to a second checker.',
    ],
    words: [
      { term: 'master formulation record', means: 'the approved recipe for a compounded product' },
      { term: 'compounding record', means: 'the written history of one batch: who, when, which lots, actual amounts' },
      { term: 'lot number', means: 'the code a maker gives one batch of an ingredient, used to trace recalls' },
      { term: 'beyond-use date', means: 'the date after which a compounded product must not be used' },
      { term: 'aqueous', means: 'containing water as a main ingredient' },
      { term: 'yield', means: 'the amount of finished product actually made' },
    ],
    homework: {
      deed: 'Write a batch record for something you cook or mix at home',
      how: 'Pick a simple recipe you make anyway (a salad dressing, a sauce, a batch of rice). Before you start, write the recipe as a master record: ingredients, amounts, steps, storage. As you cook, keep a batch record: date, the “best by” date of each ingredient, what you actually measured, and the final amount. Set a use-by date no later than the earliest ingredient’s. Keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phar303-9',
    title: 'On the job: should we compound this?',
    minutes: 14,
    goals: [
      'Decide whether a compounding request is appropriate',
      'Check for an FDA-approved product before compounding',
      'Write a clear, short message to a prescriber',
    ],
    steps: [
      {
        say: 'Unit 3 is the job as it is done today. First case: a request lands at a community pharmacy with a compounding bench. Do we make it?',
        board: {
          title: 'PHAR 303 · Lesson 9: Should we compound this?',
          lines: [
            'Monday, 9:10 a.m. A fax from a pediatric clinic',
            'Child, 4 years, cannot swallow tablets',
            'Rx: amlodipine 1 mg/mL oral suspension, 150 mL',
            'Sig: 2.5 mL by mouth once daily',
          ],
        },
      },
      { say: 'Years ago this was routine: amlodipine came only as tablets, so pharmacies made a liquid. Today the first question is different.' },
      {
        say: 'Before compounding anything, a good pharmacy walks through the same questions, in this order.',
        board: {
          title: 'The questions, in order',
          lines: [
            '1. Is there an FDA-approved product that fits?',
            '2. Is there a published, tested formula?',
            '3. Can we get USP/NF-grade ingredients?',
            '4. Do we have the right equipment and training?',
            '5. What beyond-use date can we support?',
          ],
        },
      },
      { say: 'If any answer is no, the honest reply may be no, or a referral to a pharmacy that can make it well. Saying so is part of the job.' },
      { say: 'Question one matters most. An approved product has been tested for strength, purity and stability. A compounded one has not.' },
      { say: 'Here, an FDA-approved amlodipine oral liquid at 1 mg/mL has existed since 2019. So does the child need ours, or that?' },
      {
        say: 'U.S. law, section 503A of the Food, Drug, and Cosmetic Act, limits copying approved drugs. The prescriber’s reason is what counts.',
        board: {
          title: 'Copies of approved drugs (503A)',
          lines: [
            'Not regularly, or in large amounts: “essentially a copy”',
            'Allowed if a change makes a real difference for THIS patient',
            'e.g. an allergy to a dye or a preservative',
            'The prescriber decides, and it is noted on the Rx',
            'A drug on FDA’s shortage list is treated differently',
          ],
        },
      },
      {
        check: {
          ask: 'An approved liquid exists at the same strength. When is compounding the same drug still reasonable?',
          replies: ['When the compounded one is cheaper for the pharmacy', 'When the prescriber notes a real need, such as an allergy to an ingredient', 'Never, under any condition'],
          right: 1,
          why: 'A copy is allowed when a change makes a significant difference for that patient, such as removing an ingredient they react to, and the prescriber says so.',
        },
      },
      { say: 'So you call or message the clinic. Not to refuse: to tell them what exists and ask what this child needs. Keep it short and specific.' },
      { say: 'The nurse calls back. The child is allergic to a preservative in the approved liquid. The prescriber notes it on the order. Now we compound.' },
      {
        code: {
          title: 'Message to the prescriber',
          kind: 'write',
          prompt: 'Write a short message (40 to 90 words) to the clinic: name the order, say an FDA-approved 1 mg/mL liquid exists, and ask whether the child needs a compounded one and why.',
          starter: 'Hi, we got your fax. Call us.',
          tests: [
            { name: 'About 40 to 90 words', words: [40, 90] },
            { name: 'Names the drug', uses: 'amlodipine', flags: 'i' },
            { name: 'Says an approved product exists', uses: 'FDA|approved|commercial', flags: 'i' },
            { name: 'Gives the strength', uses: '1 ?mg/mL|1 ?mg per mL', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Asks for the reason, such as an allergy', uses: 'allerg|reason|need|intoleran', flags: 'i' },
          ],
          hints: [
            'Start with the patient and the order, then the fact: an approved 1 mg/mL liquid exists.',
            'End with the question: should we dispense that, or does the child need a compounded one, and for what reason?',
          ],
          solution: 'Hello, this is the pharmacy about the amlodipine 1 mg/mL oral suspension ordered today for your 4-year-old patient. An FDA-approved amlodipine 1 mg/mL oral liquid is available. May we dispense that instead? If the child needs a compounded version, for example because of an allergy to an ingredient, please note the reason on the prescription. Thank you.',
          review: 'The patient and order, the approved 1 mg/mL product, a clear question, and a request for the clinical reason. Polite and short.',
          after: 'Short, specific and polite. A prescriber can answer that in thirty seconds.',
        },
      },
      {
        say: 'Now the work itself. The pharmacist chooses a published formula and writes the master record. You calculate and gather.',
        board: {
          title: 'Making it: 150 mL at 1 mg/mL',
          lines: [
            'Drug: 150 mL × 1 mg/mL = 150 mg',
            'Tablets: 10 mg each → 15 tablets',
            'Vehicle: preservative-free, per the formula',
            'BUD: from the formula’s study, or USP <795>',
          ],
        },
      },
      {
        solve: {
          title: 'How long will the bottle last?',
          prompt: 'The dose is 2.5 mL once a day. The bottle holds 150 mL. How many days does it last?',
          answer: 60,
          unit: 'days',
          hints: [
            'Days = volume ÷ volume used each day.',
            '150 ÷ 2.5 = ?',
          ],
          solution: '150 mL ÷ 2.5 mL a day = 60 days. Now compare it with the beyond-use date. A preservative-free aqueous liquid with no study may get only 14 days, so you would make a smaller bottle and refill it.',
          after: 'Never dispense more than can be used before the beyond-use date. Match the bottle to the date.',
        },
      },
      { say: 'Here the pharmacist makes 30 mL at a time: twelve days of doses, inside a 14-day date. The clinic agrees, and refills are set up.' },
      {
        lab: {
          title: 'Gathering for the order',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has pulled what the formula lists. Check each item before anything is opened.',
          steps: [
            {
              do: 'Read the tablet stock bottle',
              see: 'Amlodipine 10 mg tablets, from a licensed maker. Lot number and expiry are clear; it expires in eight months. You copy both into the record.',
            },
            {
              do: 'Read the vehicle’s label',
              ask: 'The vehicle’s ingredient list includes the preservative the child is allergic to. What now?',
              replies: ['Use it; the amount is small', 'Stop: choose the preservative-free vehicle the formula allows', 'Ask the parent to decide'],
              right: 1,
              why: 'The whole reason for compounding is to avoid that ingredient. Using it would repeat the problem. Follow the formula’s preservative-free option and note it.',
            },
            {
              do: 'Check the equipment',
              see: 'The balance had its daily check this morning; it is logged. The mortar, cylinder and amber bottles are clean and dry.',
            },
          ],
          record: 'In your own words: why do you read every ingredient label, not just the drug’s?',
          after: 'Everything checked, everything recorded, before the first tablet is ground.',
        },
      },
      {
        check: {
          ask: 'Without a stability study, what beyond-use date can a preservative-free aqueous suspension get under USP <795>?',
          replies: ['14 days, refrigerated', '35 days at room temperature', '90 days', '180 days'],
          right: 0,
          why: 'Aqueous with no preservative: at most 14 days in the refrigerator. 35 days needs a preservative; 90 and 180 are for nonaqueous and solid forms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a pharmacy check for an FDA-approved product before compounding one?',
          look: ['approved', 'tested', 'stability', 'copy'],
          model: 'An approved product has been tested for strength, purity and stability, and the law limits copying it. Compounding should fill a real gap for a patient, such as an allergy to an ingredient.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: before you make it, ask if it already exists, and if it does, ask what this patient needs that it lacks.' },
    ],
    recap: [
      'First ask whether an FDA-approved product fits; it has been tested in ways a compounded one has not.',
      'Under 503A a pharmacy may not regularly copy an approved drug unless the prescriber notes a real need.',
      'A good request has a published formula, USP/NF-grade ingredients, the right equipment and a supported date.',
      'Match the bottle size to the beyond-use date, not to the whole course.',
    ],
    words: [
      { term: '503A pharmacy', means: 'a pharmacy that compounds for individual patients on prescriptions, under state boards' },
      { term: 'essentially a copy', means: 'a compounded drug that is the same as an approved one, with no patient-specific change' },
      { term: 'USP/NF grade', means: 'an ingredient that meets the official U.S. standard for quality and purity' },
      { term: 'drug shortage list', means: 'FDA’s public list of drugs in short supply in the U.S.' },
      { term: 'preservative-free', means: 'made without ingredients added to stop microbes from growing' },
    ],
    homework: {
      deed: 'Look up three drugs on DailyMed and note their liquid forms',
      how: 'Go to DailyMed (dailymed.nlm.nih.gov), the free U.S. label library. Search amlodipine, baclofen and spironolactone. For each, write whether an oral liquid is listed, its strength in mg per mL, and one inactive ingredient. Then write one line: why would a pharmacy check this before compounding? Keep the page.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phar303-10',
    title: 'On the job: a morning in the hospital IV room',
    minutes: 14,
    goals: [
      'Follow an IV order from verification to the final check',
      'Give a sterile preparation its USP <797> category and date',
      'Calculate a reconstituted dose and an infusion rate',
    ],
    steps: [
      {
        say: 'Second case: a hospital pharmacy’s IV room at 7 a.m. Lesson 4 taught aseptic technique. Now you see it run as a shift.',
        board: {
          title: 'PHAR 303 · Lesson 10: The IV room',
          lines: [
            'Order: antibiotic 750 mg IV in 50 mL saline',
            'Run over 30 minutes, every 8 hours',
            'Vial: 1 g powder. Label: add 9.6 mL water = 100 mg/mL',
            'Due on the ward at 8 a.m.',
          ],
        },
      },
      { say: 'A pharmacist first verifies the order: right patient, dose, route, and no allergy or clash. Only then is a label printed and the job queued.' },
      {
        say: 'The flow of every sterile dose looks like this. Each arrow is a place where a check happens.',
        board: {
          title: 'The flow',
          lines: [
            'Order verified → label printed',
            'Garb, hand hygiene, clean the hood',
            'Scan every vial and bag; make it in the hood',
            'Workflow system: photo and weight of each step',
            'Pharmacist final check → delivered to the ward',
          ],
        },
      },
      { say: 'Many hospitals now use IV workflow software. It scans each barcode, photographs each step, and weighs the syringe so the pharmacist checks real data.' },
      { say: 'Weighing is called a gravimetric check. Volume is calculated from weight and density, so a wrong amount shows up as a wrong weight.' },
      {
        solve: {
          title: 'Reconstituting the vial',
          prompt: 'The vial’s label says: add 9.6 mL of sterile water to make 100 mg/mL. The order is 750 mg. How many mL do you draw from the vial?',
          answer: 7.5,
          tolerance: 0.01,
          unit: 'mL',
          hints: [
            'mL = dose ÷ strength.',
            '750 mg ÷ 100 mg/mL = ?',
          ],
          solution: '750 mg ÷ 100 mg/mL = 7.5 mL. Note you added 9.6 mL of water but the vial now holds 10 mL: the powder takes up 0.4 mL. Always use the concentration the label gives, not water added.',
        },
      },
      {
        say: 'Then you add the 7.5 mL to the 50 mL bag. The nurse’s pump runs it over 30 minutes.',
        board: {
          title: 'The rate',
          lines: [
            'Total volume ≈ 50 + 7.5 = 57.5 mL',
            'Hospital policy says which volume to program',
            'Rate = volume ÷ time in hours',
            '57.5 mL over 0.5 h = 115 mL per hour',
          ],
        },
      },
      {
        solve: {
          title: 'Programming the pump',
          prompt: 'A 100 mL bag is to run over 45 minutes. What rate, in mL per hour, is programmed?',
          answer: 133.3,
          tolerance: 0.5,
          unit: 'mL/h',
          accept: ['133', '133.33'],
          hints: [
            'Turn 45 minutes into hours: 45 ÷ 60 = 0.75 h.',
            '100 mL ÷ 0.75 h = ?',
          ],
          solution: '45 minutes is 0.75 hours. 100 mL ÷ 0.75 h = 133.3 mL per hour. Most pumps take one decimal place; the hospital’s policy says how to round.',
        },
      },
      {
        say: 'Now the date. The 2023 revision of USP <797> sorts sterile preparations into categories, by where and how they were made.',
        board: {
          title: 'USP <797> categories (default dates)',
          lines: [
            'Immediate use: given within 4 hours of starting',
            'Category 1 (segregated area): 12 h room temp, 24 h fridge',
            'Category 2 (cleanroom suite), no sterility test:',
            '   4 days room temp · 10 days fridge · 45 days frozen',
            'Category 3: longer, with sterility testing and more',
          ],
        },
      },
      { say: 'Immediate use is for emergencies, like a dose mixed at the bedside in a code. It is not a shortcut for a busy pharmacy.' },
      { say: 'Category 3 needs sterility testing, stability data and more. It is mostly the work of large outsourcing facilities, the 503Bs of lesson 4.' },
      {
        check: {
          ask: 'Our bag is made in a cleanroom suite from sterile vials, with no sterility test, and kept in the fridge. Its longest default date?',
          replies: ['12 hours', '24 hours', '4 days', '10 days'],
          right: 3,
          why: 'That is Category 2, made from sterile components with no sterility test. Refrigerated, its default is 10 days. Room temperature would be 4 days.',
        },
      },
      {
        lab: {
          title: 'One dose through the workflow',
          at: 0,
          intro: 'Come to the demonstration table, set up as a hood with a scanner and a scale. Make the 750 mg dose the way the IV room does.',
          steps: [
            {
              do: 'Scan the label, the vial and the bag',
              see: 'Each scan beeps green. The screen shows the patient, the drug, 750 mg and the bag. A wrong vial would turn the screen red and stop you.',
            },
            {
              do: 'Reconstitute and draw up 7.5 mL',
              see: 'You add 9.6 mL of sterile water, swirl until clear, then draw 7.5 mL, working in first air. The system photographs the syringe.',
            },
            {
              do: 'Weigh the syringe',
              ask: 'The scale says the syringe holds 7.0 mL, not 7.5 mL. What do you do?',
              replies: ['Inject it; 7.0 is close', 'Adjust the volume to 7.5 mL and weigh again', 'Inject it and add a note'],
              right: 1,
              why: '0.5 mL short is about 7% too little drug. Adjust to the right volume and recheck. The scale is there so short doses are caught before they reach a patient.',
            },
            {
              do: 'Inject into the bag and label',
              see: 'You inject into the bag’s port, swab it, and apply the label with the date, time and beyond-use date. It goes to the pharmacist’s queue.',
            },
          ],
          record: 'In your own words: what does a weight check catch that a photo of the syringe might miss?',
          after: 'Scan, make, weigh, photograph, check. The machine helps, but your hands and the pharmacist’s eyes still decide.',
        },
      },
      { say: 'The pharmacist checks the photos, weights and label against the order, and looks at the bag itself for particles or leaks before it leaves.' },
      { say: 'If anything is wrong, the dose is remade, not patched. A remade dose costs minutes. A wrong dose can cost a life.' },
      {
        check: {
          ask: 'What is the older “syringe pull-back” check, and why do many IV rooms now avoid it?',
          replies: ['Checking an empty syringe pulled back to the volume used; easy to fake or misread', 'A sterility test of the bag', 'Weighing the vial before and after'],
          right: 0,
          why: 'With pull-back the checker sees only an empty syringe pulled to a mark, not the drug that went in. Barcodes, photos and weights give real evidence.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: write the USP <797> default dates for immediate use, Category 1 and Category 2.',
          example: 'Category 2, no sterility test: 4 days room temp, 10 days fridge, 45 days frozen.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: in the IV room every step leaves evidence, and the dose is right only when the evidence says so.' },
    ],
    recap: [
      'An IV order is verified first; then the dose is scanned, made in the hood, weighed, photographed and checked.',
      'Use the concentration the vial’s label gives after reconstitution, not the water added.',
      'USP <797>: immediate use 4 hours; Category 1 12 h room temp or 24 h fridge; Category 2 up to 4, 10 or 45 days.',
      'Rate = volume ÷ time in hours; a wrong dose is remade, never patched.',
    ],
    words: [
      { term: 'reconstitute', means: 'to add liquid to a powdered drug to make a solution' },
      { term: 'gravimetric check', means: 'checking a dose by weighing it' },
      { term: 'IV workflow system', means: 'software that scans, photographs and weighs each step of a sterile preparation' },
      { term: 'Category 1, 2, 3', means: 'USP <797> classes of sterile preparation, each with its own default dates' },
      { term: 'immediate use', means: 'a sterile dose prepared for an emergency and given within 4 hours' },
      { term: 'cleanroom suite', means: 'an ISO-classified buffer room and anteroom where sterile preparations are made' },
    ],
    homework: {
      deed: 'Write a one-page IV room checklist from the categories and the flow',
      how: 'On one page, write the six steps of the IV room flow and the USP <797> default dates for immediate use, Category 1 and Category 2. Then work three made-up rates (volume ÷ hours) and check each one by multiplying back. Read USP’s free public FAQ on <797> to check your dates. Keep the page.',
      link: 'https://www.usp.org/compounding/general-chapter-797',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phar303-11',
    title: 'On the job: hazardous drugs and staff safety',
    minutes: 14,
    goals: [
      'Recognize a hazardous drug and where the official list comes from',
      'Name the protections USP <800> requires when handling one',
      'Plan a hazardous nonsterile order, including a tiny weighing',
    ],
    steps: [
      {
        say: 'Third case. A prescription arrives for an estradiol cream. Estradiol is on the U.S. hazardous drug list. Who needs protecting here? You do.',
        board: {
          title: 'PHAR 303 · Lesson 11: Hazardous drugs',
          lines: [
            'Rx: estradiol 0.02% cream, 30 g',
            'Estradiol is on the NIOSH hazardous drug list',
            'The risk is to the people who handle it, again and again',
            'USP <800> sets the protections',
          ],
        },
      },
      { say: 'A patient takes one dose. The person who compounds handles the powder every week for years. Small exposures add up.' },
      {
        say: 'NIOSH, the U.S. institute for worker safety, keeps the list. A drug is listed if it can cause harm like this at low doses.',
        board: {
          title: 'What makes a drug hazardous (NIOSH)',
          lines: [
            'Causes cancer, or damages genes',
            'Harms an unborn baby or fertility',
            'Damages organs at low doses',
            'Most chemotherapy, some hormones, some others',
            'Each workplace keeps its own list, reviewed yearly',
          ],
        },
      },
      { say: 'The list surprises people. It is not only chemotherapy. Some hormones, some antivirals and some anti-seizure drugs are on it too.' },
      {
        check: {
          ask: 'Why does a pharmacy worry about a hazardous drug the patient takes safely every day?',
          replies: ['The patient may overdose', 'Staff handle it repeatedly for years, and small exposures add up', 'It is always more expensive'],
          right: 1,
          why: 'The patient chose the drug for a benefit. Staff get no benefit, only repeated exposure through skin, breathing powder or touching surfaces.',
        },
      },
      {
        say: 'USP <800> protects staff in layers: the room, the hood, the gear, the habits. No single layer is enough.',
        board: {
          title: 'The layers of USP <800>',
          lines: [
            'Room: separate, negative pressure, vented outside',
            'Hood: a containment hood or safety cabinet',
            'Gear: two pairs of chemo-tested gloves, a tested gown',
            'Habits: training, a spill kit, cleaning, records',
          ],
        },
      },
      { say: 'Negative pressure means air flows into the room, not out. Any powder in the air stays inside and goes out through the filtered exhaust.' },
      { say: 'Chemo gloves are tested to a standard called ASTM D6978, which checks that drugs do not soak through. Ordinary exam gloves are not enough.' },
      { say: 'Hormones like estradiol can pass through skin. That is why the gown and gloves matter even for a cream that looks harmless.' },
      { say: 'Hazardous drugs are unpacked in a neutral or negative-pressure area, never in a positive-pressure cleanroom, so nothing spreads.' },
      {
        check: {
          ask: 'Why is a hazardous-drug compounding room kept at negative pressure?',
          replies: ['So air flows in and drug particles do not escape to other rooms', 'To keep the drug cold', 'So the hood works faster'],
          right: 0,
          why: 'Negative pressure pulls air in through the doors and out through the exhaust filter, so any drug dust stays contained and leaves safely.',
        },
      },
      {
        solve: {
          title: 'How much estradiol?',
          prompt: 'The order is 30 g of a 0.02% w/w estradiol cream. How many mg of estradiol does it need?',
          answer: 6,
          unit: 'mg',
          hints: [
            '0.02% of 30 g = 0.0002 × 30 g.',
            '0.006 g. How many mg is that?',
          ],
          solution: '0.0002 × 30 g = 0.006 g = 6 mg. That is far below the 120 mg least weighable quantity of a Class III balance from lesson 5, so it needs an aliquot or a very sensitive analytical balance.',
          after: 'A tiny weighing of a hazardous powder: two reasons to plan carefully.',
        },
      },
      {
        lab: {
          title: 'Getting ready for a hazardous order',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has the estradiol jar and its safety data sheet. Set up before anything is opened.',
          steps: [
            {
              do: 'Read the safety data sheet',
              see: 'The SDS shows health-hazard symbols, warns of harm to fertility and the unborn child, and lists gloves, a gown and eye protection.',
            },
            {
              do: 'Put on the gear',
              ask: 'How many pairs of chemo-tested gloves does USP <800> call for when compounding?',
              replies: ['One pair', 'Two pairs', 'None if you are careful'],
              right: 1,
              why: 'Two pairs. The outer pair is changed if it is torn or contaminated and as the procedure says; the inner pair still protects your skin.',
            },
            {
              do: 'Work inside the containment hood',
              see: 'Ravi weighs inside a ventilated enclosure on a plastic-backed pad. The airflow pulls any dust away from his face, into the filter.',
            },
            {
              do: 'Clean up and take off the gear',
              see: 'He wipes the surfaces as the procedure says, bags the waste as hazardous, takes off the outer gloves first, then the rest, and washes his hands.',
            },
          ],
          record: 'In your own words: which layer of protection did you see working at each step?',
          after: 'Room, hood, gear, habits. Every layer was used, and the waste left as hazardous.',
        },
      },
      { say: 'The waste goes into marked hazardous waste bins, never the ordinary trash, under federal and state waste rules.' },
      {
        say: 'People who are pregnant, breastfeeding or planning a family must be told the risks. Many employers offer them other duties. That is a fair ask.',
        board: {
          title: 'People and spills',
          lines: [
            'Every handler trained, and the training recorded',
            'Pregnant or planning? Know the risks; ask about other duties',
            'Spill: use the kit, as trained, and report it',
            'Hazardous waste in marked bins only',
          ],
        },
      },
      {
        check: {
          ask: 'A small amount of hazardous powder spills on the bench. What comes first?',
          replies: ['Wipe it with a paper towel bare-handed', 'Use the spill kit with its gear, as trained, and report it', 'Blow it off the bench'],
          right: 1,
          why: 'Spill kits hold the gloves, gown, pads and bags for it. Staff are trained to use them, and the spill is recorded. Never handle it bare-handed or spread the dust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does USP <800> use several layers of protection rather than relying on gloves alone?',
          look: ['layers', 'air', 'skin', 'exposure'],
          model: 'Hazardous drugs can reach staff through skin, through the air and from surfaces. Gloves cover only the hands, so the room, the hood, the gown and good habits each block another route.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a hazardous drug is safe for the patient who takes it, and the layers keep it safe for the people who make it.' },
    ],
    recap: [
      'NIOSH lists hazardous drugs: those that can cause cancer, birth defects, infertility or organ damage at low doses.',
      'USP <800> protects staff in layers: a negative-pressure room, a containment hood, two pairs of chemo gloves and a gown, and training.',
      'Read the safety data sheet first; use the spill kit, never bare hands.',
      'Tiny weighings of hazardous powders need an aliquot or a sensitive balance, inside the hood.',
    ],
    words: [
      { term: 'hazardous drug', means: 'a drug that can harm the people who handle it, on the NIOSH list' },
      { term: 'NIOSH', means: 'the U.S. National Institute for Occupational Safety and Health' },
      { term: 'USP <800>', means: 'the standard for handling hazardous drugs in health care' },
      { term: 'negative pressure', means: 'a room set so air flows in, keeping particles from escaping' },
      { term: 'safety data sheet', means: 'a document listing a chemical’s hazards, safe handling and first aid' },
      { term: 'spill kit', means: 'a ready pack of gear and materials for cleaning a hazardous spill' },
    ],
    homework: {
      deed: 'Read the safety data sheet of a cleaner you own and sum it up',
      how: 'Pick one household cleaner you already have. Search its maker’s website for its safety data sheet (SDS), which makers publish free. Write down its hazard symbols, the protective gear it lists, its first-aid steps and its spill steps. Then write one line on how that compares with the layers in USP <800>. Do not mix or test the product.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phar303-12',
    title: 'On the job: a quality complaint, traced and reported',
    minutes: 14,
    goals: [
      'Respond to a complaint about a compounded product, step by step',
      'Trace a batch through its record to find every affected patient',
      'Write a clear, factual summary for the pharmacy manager',
    ],
    steps: [
      {
        say: 'Last case of the unit. Something has gone wrong with a product we made. How a pharmacy handles that says more about it than any good day does.',
        board: {
          title: 'PHAR 303 · Lesson 12: A quality complaint',
          lines: [
            'Thursday, 4:40 p.m. A parent calls',
            'The child’s suspension has clumps that will not shake out',
            'It smells sour. Made 9 days ago; dated for 14',
            'Kept on the kitchen counter, not in the fridge',
          ],
        },
      },
      { say: 'First, the child. The pharmacist asks the parent to stop using that bottle, and asks how many doses were given and how the child is.' },
      { say: 'A clinical question, such as whether the child needs to be seen, goes to the pharmacist and the prescriber. That is not a technician’s call.' },
      {
        say: 'Then the product. The steps are the same in every good pharmacy, and USP <795> asks that complaints be handled in writing.',
        board: {
          title: 'Handling a complaint',
          lines: [
            '1. Patient first: stop use; pharmacist and prescriber',
            '2. Get the bottle back; quarantine it, do not toss it',
            '3. Pull the compounding record: lots, dates, checks',
            '4. Find every other bottle from the same batch',
            '5. Find the cause; fix it; write it all down',
          ],
        },
      },
      {
        check: {
          ask: 'The parent offers to pour the bad suspension down the sink. What do you ask instead?',
          replies: ['Yes, that is safest', 'Please bring the bottle back so we can examine it', 'Keep using it until a new one is ready'],
          right: 1,
          why: 'The returned bottle is evidence. Without it the cause may never be found, and the same batch may have reached other children.',
        },
      },
      { say: 'The parent mentions the counter. The label said refrigerate. But was it clear enough, and was it said out loud at pickup? Check both.' },
      { say: 'Also check our own fridge log for the day it was made. A warm pharmacy fridge would have spoiled the whole batch, not one bottle.' },
      {
        lab: {
          title: 'Examining the returned bottle',
          at: 1,
          intro: 'Come to the compounding bench. The bottle is back, in a bag. Odessa has the batch record open. Work it like an investigator.',
          steps: [
            {
              do: 'Look at the bottle and its label',
              see: 'The suspension is caked at the bottom and has gray specks on top. The label says “Refrigerate” in small print near the bottom.',
            },
            {
              do: 'Read the compounding record',
              see: 'The batch was 120 mL, split into four 30 mL bottles. The vehicle lot was in date. Weights, checks and the 14-day refrigerated date are all recorded.',
            },
            {
              do: 'Check the batch’s other bottles',
              ask: 'One bottle is back. How many other bottles of this batch must be traced?',
              replies: ['None', 'Two', 'Three', 'Four'],
              right: 2,
              why: '120 mL in 30 mL bottles makes four. One is back, so three more went out or sit on the shelf, and each must be found and checked.',
            },
            {
              do: 'Look at the other three',
              see: 'Two are refills still in the pharmacy fridge: smooth and normal. The third family says theirs is fine and stored cold. The batch looks sound.',
            },
          ],
          record: 'In your own words: what does the state of the other bottles tell you about the cause?',
          after: 'Sound batch, warm bottle. The likely cause is storage, and the fix is the label and the counseling.',
        },
      },
      {
        say: 'So the root cause is not the formula. It is a warning that was easy to miss. A strong fix changes the system, not just the person.',
        board: {
          title: 'Fixes, strongest first',
          lines: [
            'Bold “REFRIGERATE” sticker on every aqueous bottle',
            'Pickup script: say “keep it in the fridge” every time',
            'Checker confirms the sticker before release',
            'Weakest: telling staff to “be more careful”',
          ],
        },
      },
      {
        say: 'Reporting. Anyone can report a product problem or a side effect to FDA’s MedWatch program. Some states also want reports to the board.',
        board: {
          title: 'Telling the right people',
          lines: [
            'Prescriber: what happened, and the child’s doses',
            'FDA MedWatch: product problems and side effects',
            'State board of pharmacy: check your state’s rules',
            'Manager: a written summary, facts not blame',
          ],
        },
      },
      { say: 'If a batch is bad, the pharmacy recalls it: calls every patient who has it, and the prescribers. The record you kept makes that possible.' },
      { say: 'Notice what we did not do: blame the parent. The label was ours to make clear, and the reminder at pickup was ours to give.' },
      {
        solve: {
          title: 'Fridge or counter?',
          prompt: 'A refrigerator should hold 2 to 8 °C. The parent’s kitchen was 77 °F. What is 77 °F in °C?',
          answer: 25,
          unit: '°C',
          hints: [
            '°C = (°F − 32) × 5 ÷ 9.',
            '(77 − 32) × 5 ÷ 9 = 45 × 5 ÷ 9 = ?',
          ],
          solution: '(77 − 32) × 5 ÷ 9 = 45 × 5 ÷ 9 = 25 °C. That is room temperature, far above 2 to 8 °C, so a preservative-free suspension would grow microbes much faster.',
        },
      },
      {
        check: {
          ask: 'Which fix is strongest against the same mistake happening again?',
          replies: ['Telling the technician to be careful', 'A bold refrigerate sticker checked before release, and said at pickup', 'Posting a reminder in the break room'],
          right: 1,
          why: 'A sticker that must be there before release, plus a spoken reminder every time, changes the system. Reminders to “be careful” fade within a week.',
        },
      },
      { say: 'Last, tell the manager, in writing. Facts, not blame. What happened, what you found, what was done, what changes.' },
      {
        code: {
          title: 'Summary for the manager',
          kind: 'write',
          prompt: 'Write a summary (70 to 130 words) for the pharmacy manager: what happened, what you found in the record and the other bottles, the likely cause, and the fix.',
          starter: 'A parent complained. It was their fault for leaving it out.',
          tests: [
            { name: 'About 70 to 130 words', words: [70, 130] },
            { name: 'Says what happened', uses: 'clump|cake|smell|sour|spoil', flags: 'i' },
            { name: 'Mentions the compounding record', uses: 'record', flags: 'i' },
            { name: 'Says the other bottles were checked', uses: 'other (three )?bottles|three bottles|rest of the batch', flags: 'i' },
            { name: 'Names the cause', uses: 'refrigerat|fridge|storage|stored', flags: 'i' },
            { name: 'Gives a fix', uses: 'sticker|label|script|counsel', flags: 'i' },
            { name: 'No blame', lacks: 'their fault|careless|stupid', flags: 'i' },
          ],
          hints: [
            'Write it in order: the call, the record, the other bottles, the cause, the fix.',
            'Name the facts and the system change. Leave out whose fault it was.',
          ],
          solution: 'On Thursday a parent reported that a 30 mL bottle of compounded suspension, made nine days earlier, had clumps and a sour smell. The pharmacist stopped its use and told the prescriber. The compounding record shows the batch was made and checked correctly, with in-date ingredients. The other three bottles from the batch were checked and are normal. The returned bottle had been stored at room temperature; our refrigerate warning is small and easy to miss. From today every aqueous bottle gets a bold refrigerate sticker, checked before release, and staff say it at pickup. A MedWatch report has been filed.',
          review: 'In order and factual: the complaint, the record, the other bottles, the cause, a system fix, and the report. No blame.',
          after: 'Clear, factual, and it ends in a change. That is a report a manager can act on.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: write the five steps of handling a complaint, in order, in your own words.',
          example: '1. Patient first: stop use, call the pharmacist and the prescriber.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: patient first, keep the evidence, trace the batch, fix the system, and write it down.' },
    ],
    recap: [
      'A complaint starts with the patient: stop use and bring in the pharmacist and the prescriber.',
      'Keep the bottle, pull the compounding record and trace every bottle of the batch.',
      'The strongest fix changes the system; anyone may report a product problem to FDA’s MedWatch.',
      'Tell the manager in writing: what happened, what you found, the cause and the fix, without blame.',
    ],
    words: [
      { term: 'complaint', means: 'a report that a product may be wrong, spoiled or harmful' },
      { term: 'quarantine', means: 'to set a product aside, labeled, so nobody uses it while it is checked' },
      { term: 'recall', means: 'calling back every unit of a product from a bad batch' },
      { term: 'MedWatch', means: 'FDA’s program for reporting side effects and product problems' },
      { term: 'root cause', means: 'the underlying reason a problem happened, not just its last step' },
    ],
    homework: {
      deed: 'Find a real FDA compounding alert and write a five-line summary',
      how: 'Go to FDA’s page on compounding (fda.gov, search “human drug compounding”), and open one recent warning, recall or alert. Write five lines: what product, what went wrong, who could be harmed, what FDA or the firm did, and one system fix that could have prevented it. Keep the page.',
      link: 'https://www.fda.gov/drugs/guidance-compliance-regulatory-information/human-drug-compounding',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phar303-13',
    title: 'Project, step 1: plan a batch and write its recipe',
    minutes: 14,
    goals: [
      'Choose a safe kitchen preparation that follows a real USP formula',
      'Write a master formulation record for it, calculations included',
      'Plan the equipment, safety and four sittings of the project',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. You will make one real preparation at home, with the full paperwork a compounding pharmacy keeps. Today you plan it.',
        board: {
          title: 'PHAR 303 · Lesson 13: Plan the project',
          lines: [
            'The project: a documented batch of simple syrup',
            'Four sittings: plan, make, check, finish and show',
            'Each lesson’s homework is that step, done in real life',
            'A kitchen product, not a medicine',
          ],
        },
      },
      { say: 'Why syrup? Syrup is an official USP–NF ingredient, used as a vehicle in real liquids. And it is just sugar and water, so it is safe to make at home.' },
      { say: 'One rule: you add no medicine to it, ever. Compounding medicine needs a license, a prescription and a pharmacy. This is practice of the method.' },
      {
        say: 'The official formula, Syrup NF, is 85 g of sucrose made up to 100 mL with purified water. That is 85% w/v, and you know what that means.',
        board: {
          title: 'The formula',
          lines: [
            'Syrup NF: sucrose 85 g, purified water to 100 mL',
            'Strength: 85% w/v',
            'Your batch: 200 mL',
            'Sugar: 85 g × 2 = 170 g',
            'Water: “qs ad” 200 mL, not 200 mL added',
          ],
        },
      },
      {
        solve: {
          title: 'Sugar for your batch',
          prompt: 'You decide to make 300 mL of 85% w/v syrup. How many grams of sugar do you weigh?',
          answer: 255,
          unit: 'g',
          hints: [
            '85% w/v means 85 g in every 100 mL.',
            '300 mL is 3 × 100 mL. 85 × 3 = ?',
          ],
          solution: '85 g per 100 mL × 3 = 255 g. Check: 0.85 × 300 = 255 g. Then add water up to 300 mL, not 300 mL of water: the sugar takes up a lot of room.',
        },
      },
      { say: 'Pharmacies use purified water. At home, use drinking water or bottled water, and write which one in your record. Honest records name substitutes.' },
      { say: 'This syrup is close to saturated: nearly as much sugar as the water will hold. That makes it a real test of dissolving and making up to volume.' },
      {
        say: 'Now the master formulation record from lesson 8. You write it before you touch the sugar, and you follow it on the day.',
        board: {
          title: 'Your master formulation record',
          lines: [
            'Name, strength, amount; ingredients and calculation',
            'Equipment: scale, jug, pan or kettle, spoon, clean jar',
            'Method: numbered steps; how you make it up to volume',
            'Checks: look, volume, weight; container and storage',
            'Use-by date and why; the label’s exact words',
          ],
        },
      },
      { say: 'Equipment matters. A kitchen scale that reads to 1 g is fine for 170 g: an error of 1 g is under 1%. It would not be fine for 1 g of anything.' },
      { say: 'A kitchen jug is the weak point. Its marks may be off. In the next sitting you test it, by weighing water: 100 mL of water weighs about 100 g.' },
      {
        check: {
          ask: 'Why is a kitchen scale reading to 1 g acceptable for weighing 170 g of sugar?',
          replies: ['Any scale is accurate enough', 'An error of 1 g in 170 g is under 1%', 'Sugar does not need to be weighed'],
          right: 1,
          why: '1 ÷ 170 is about 0.6%. Lesson 5 again: what counts is the error compared with the amount weighed. For a 2 g weighing the same scale would be 50% off.',
        },
      },
      {
        say: 'Safety. Hot water and hot syrup burn. Use a stable pan, keep the handle in, and let it cool before you pour it into a glass jar.',
        board: {
          title: 'Safety and limits',
          lines: [
            'No medicine is ever added',
            'Hot liquids: stable pan, handle in, cool before pouring',
            'Clean jar, washed in hot soapy water and dried',
            'Label it as kitchen syrup; keep it in the fridge',
          ],
        },
      },
      {
        check: {
          ask: 'A friend suggests stirring a crushed cold tablet into your syrup to make cough medicine. What do you say?',
          replies: ['Sure, it is only one tablet', 'No: the project adds no medicine; that needs a pharmacy and a prescription', 'Only if it is over the counter'],
          right: 1,
          why: 'Mixing medicines is compounding, which needs training, a license and a prescription. The project practices the method with sugar and water only.',
        },
      },
      { say: 'For a use-by date, kitchen guides commonly give simple syrup about a month in the fridge. It is food, not a medicine, so you choose and explain it.' },
      {
        lab: {
          title: 'Drafting the recipe with Ravi',
          at: 2,
          intro: 'Come to the jars and scales. Ravi will check your draft master record the way a pharmacist checks a new one before it is approved.',
          steps: [
            {
              do: 'Show him your calculation',
              see: 'You wrote “Sucrose 170 g; purified water qs ad 200 mL”. Ravi nods: the amount and the “qs ad” are both there.',
            },
            {
              do: 'Show him your method',
              ask: 'Your step 3 says “Add 200 mL of water to the sugar”. What should it say?',
              replies: ['Add 200 mL of water, then stir', 'Dissolve in part of the water, cool, then add water up to 200 mL', 'Add 170 mL of water'],
              right: 1,
              why: 'The sugar takes up room. Adding 200 mL of water gives far more than 200 mL of weaker syrup. Dissolve in part, then make up to volume.',
            },
            {
              do: 'Show him your checks',
              see: 'You listed: clear with no crystals, volume at the mark, and total weight. Ravi adds: “Write what each should be, so you know a pass from a fail.”',
            },
            {
              do: 'Sign and date it',
              see: 'You write “Version 1” and the date at the top. Ravi says every change from now on gets a new version number.',
            },
          ],
          record: 'In your own words: why write what each check should show before you make the batch?',
          after: 'A recipe that says what to do, and what “right” looks like. That is ready to follow.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In 50 to 120 words, write your plan: what you will make and how much, the sugar it needs, your safety rules, and the days you will make, check and finish it.',
          starter: 'I will make some syrup at some point.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Says how much syrup', uses: '\\d+ ?mL', flags: 'i' },
            { name: 'Gives the sugar in grams', uses: '\\d+ ?g\\b', flags: 'i' },
            { name: 'Makes it up to volume', uses: 'up to|qs ad|to the mark', flags: 'i' },
            { name: 'No medicine added', uses: 'no medicine|not a medicine|no drug', flags: 'i' },
            { name: 'A safety rule for heat', uses: 'hot|burn|cool', flags: 'i' },
            { name: 'Says when it will be checked', uses: 'check', flags: 'i' },
          ],
          hints: [
            'Say the batch size and the sugar, then how you will dissolve it and make it up to volume.',
            'Add your safety rules and three days: make, check, finish.',
          ],
          solution: 'I will make 200 mL of 85% w/v simple syrup, following Syrup NF: 170 g of sugar, with water added up to 200 mL. It is a kitchen product and no medicine will be added. I will dissolve the sugar in part of the water, let it cool, then add water up to the mark. Hot liquids burn, so I will use a stable pan and let it cool before pouring. I will make it on Saturday, check it on Monday and finish the record and photos on Wednesday.',
          review: 'The batch size and sugar, making up to volume, no medicine, a heat safety rule, and a day for each sitting.',
          after: 'Three days in a calendar make a plan real. Put them there now.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: list the five parts of your master formulation record and one line you will write in each.',
          example: 'Checks: clear with no crystals; volume at 200 mL when cool; total weight about 262 g.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a real formula, a written recipe with its checks, safe equipment, and three days in your calendar.' },
    ],
    recap: [
      'Your project is a documented 200 mL batch of simple syrup to the Syrup NF formula: 85 g sucrose per 100 mL.',
      'No medicine is ever added; this is practice of the method, with the paperwork done properly.',
      'The master record holds the formula, calculation, equipment, method, checks, storage, date and label.',
      'A 1 g kitchen scale suits 170 g; the jug is the weak point and gets tested by weighing water.',
    ],
    words: [
      { term: 'Syrup NF', means: 'the official formula for syrup: 85 g sucrose in water to make 100 mL' },
      { term: 'sucrose', means: 'ordinary table sugar' },
      { term: 'saturated', means: 'holding as much dissolved solid as the liquid can at that temperature' },
      { term: 'version', means: 'a numbered, dated edition of a document, changed only on purpose' },
      { term: 'scope', means: 'what a project will and will not do' },
    ],
    homework: {
      deed: 'Write version 1 of your syrup recipe and gather the equipment',
      how: '1. On paper or in a document, write your master formulation record, version 1: name and strength, 170 g sugar and water qs ad 200 mL, equipment, numbered steps, checks with what each should show, storage, use-by date and the label wording. 2. Gather a kitchen scale in grams, a measuring jug, a pan or kettle, a spoon and a clean jar. 3. Put three sittings in your calendar. Keep the record.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phar303-14',
    title: 'Project, step 2: make the batch and record it',
    minutes: 14,
    goals: [
      'Test your measuring jug by weighing water',
      'Make the syrup by dissolving, cooling and making up to volume',
      'Fill in a compounding record with actual amounts as you work',
    ],
    steps: [
      {
        say: 'Today you make it. Your recipe is version 1. You follow it step by step, and you write what really happens, not what should have.',
        board: {
          title: 'PHAR 303 · Lesson 14: Make the batch',
          lines: [
            'Follow the recipe, version 1, step by step',
            'Record actual amounts, times and anything odd',
            'Test the jug first; weigh everything you can',
          ],
        },
      },
      { say: 'Set up like a bench. Clear the counter, wash your hands, lay out everything on the recipe, and have the compounding record open beside you.' },
      {
        say: 'First, test the jug. Water at room temperature weighs about 1 g per mL. So the 200 mL mark should hold about 200 g of water.',
        board: {
          title: 'Testing the jug',
          lines: [
            'Put the empty jug on the scale; press tare (zero)',
            'Fill with water to the 200 mL mark, at eye level',
            'Read the grams: about 200 g means the mark is good',
            'Write the reading in your record',
          ],
        },
      },
      {
        solve: {
          title: 'How far off is the jug?',
          prompt: 'You fill the jug to its 200 mL mark and the water weighs 206 g. By what percent does the mark hold more than it says?',
          answer: 3,
          unit: '%',
          hints: [
            '206 g of water is about 206 mL. The extra is 6 mL.',
            '6 ÷ 200 × 100 = ?',
          ],
          solution: '206 g of water is about 206 mL, so the mark holds 6 mL extra. 6 ÷ 200 = 0.03, or 3%. Your syrup would come out about 3% weak. Note it; in lesson 15 you decide what to do about it.',
        },
      },
      { say: 'Now the sugar. Tare a bowl, then weigh 170 g. Write the actual number the scale shows, even if it is 171.' },
      {
        say: 'Then dissolve, cool, and make up to volume. The cooling step is the one people skip, and it matters.',
        board: {
          title: 'The method',
          lines: [
            'Pour about 90 mL of hot water over the sugar; stir',
            'Warm gently if needed until clear; do not boil hard',
            'Cool to room temperature',
            'Into the jug; rinse the pan in; water to 200 mL',
            'Stir well; into the clean jar; label it',
          ],
        },
      },
      { say: 'Why cool first? Liquids expand when hot. Fill hot syrup to 200 mL and it shrinks as it cools, below the mark. Volumes are read at room temperature.' },
      { say: 'Why not boil hard? Boiling drives off water, and strong heat can start to brown the sugar. You want it dissolved, not cooked.' },
      { say: 'If it looks wrong, cloudy, gritty or brown, stop and write it down. In a pharmacy, a batch you doubt is a batch you remake.' },
      {
        check: {
          ask: 'You fill the jug to 200 mL while the syrup is still hot. What happens as it cools?',
          replies: ['Nothing changes', 'It shrinks below 200 mL, so it ends up slightly too strong', 'It grows above 200 mL'],
          right: 1,
          why: 'Hot liquid takes more room. As it cools the volume drops, so the same sugar sits in less than 200 mL. Make up to volume at room temperature.',
        },
      },
      {
        lab: {
          title: 'A demonstration batch',
          at: 1,
          intro: 'Come to the compounding bench. Odessa makes a 200 mL batch first, so you see each step before you do it at home.',
          steps: [
            {
              do: 'Weigh the sugar',
              see: 'She tares a beaker and spoons in sugar. The display stops at 170.4 g. She writes “170.4 g” in the record, not “170 g”.',
            },
            {
              do: 'Dissolve it in hot water',
              see: 'She pours in about 90 mL of hot water and stirs. It turns cloudy, then slowly clear. A few grains sit at the bottom until she warms it gently.',
            },
            {
              do: 'Check it before cooling',
              ask: 'A few sugar crystals still sit at the bottom. What should she do?',
              replies: ['Ignore them; they will be fine', 'Keep stirring and warming gently until none are left', 'Pour off the liquid and throw them away'],
              right: 1,
              why: 'Undissolved sugar means the syrup is weaker than 85% and the crystals can seed more. Keep going until it is fully clear, then cool.',
            },
            {
              do: 'Cool, make up to volume, label',
              see: 'Once it is cool she pours it into the cylinder, rinses the beaker in, adds water to 200 mL, mixes, and bottles it with a label.',
            },
          ],
          record: 'In your own words: which step of her batch would you most easily get wrong at home, and how will you avoid it?',
          after: 'Weigh, dissolve fully, cool, make up to volume, label. Now do it in your own kitchen.',
        },
      },
      {
        say: 'As you work, fill in the compounding record. It is the story of this batch, in enough detail that someone could repeat it.',
        board: {
          title: 'Your compounding record',
          lines: [
            'Date, start and finish times, your name',
            'Sugar: brand, lot code or best-by date, actual grams',
            'Water: which kind; jug test reading',
            'Final volume, look, total weight in the jar',
            'Use-by date; anything that went off-plan',
          ],
        },
      },
      { say: 'Weigh the empty jar before you fill it, then the full jar. The difference is the weight of your syrup. You will need it in lesson 15.' },
      {
        solve: {
          title: 'What strength did you make?',
          prompt: 'You weighed 172 g of sugar, not 170 g, and made it up to exactly 200 mL. What is the strength, in % w/v?',
          answer: 86,
          unit: '% w/v',
          hints: [
            '% w/v = grams ÷ mL × 100.',
            '172 ÷ 200 × 100 = ?',
          ],
          solution: '172 g ÷ 200 mL × 100 = 86% w/v, against a target of 85%. That is about 1.2% over the target strength. Record it honestly; it is a small, known deviation.',
        },
      },
      { say: 'Small deviations are normal. What matters is that each one is written down with its size, so a checker can decide if it matters.' },
      {
        check: {
          ask: 'You spill a little syrup while pouring into the jar. What goes in the record?',
          replies: ['Nothing; it was only a little', 'A short note: what spilled, about how much, and when', 'Pretend the final weight is the planned one'],
          right: 1,
          why: 'A record is only useful if it is true. A short note explains a lower weight later, and is exactly what a pharmacy expects.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a compounding record list the actual weights, and not just the amounts the recipe asked for?',
          look: ['actual', 'deviation', 'repeat', 'true'],
          model: 'The recipe says what should happen; the record shows what did. Actual weights let a checker see any deviation, judge whether the batch is right, and trace a problem later.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: follow the recipe, cool before you measure, and write down what really happened.' },
    ],
    recap: [
      'Test a jug by weighing water to its mark: about 1 g per mL at room temperature.',
      'Dissolve the sugar fully, cool to room temperature, then make up to volume.',
      'The compounding record holds actual amounts, lot or best-by dates, times and every deviation.',
      'Weigh the empty and full jar: the difference is your batch weight, for the next check.',
    ],
    words: [
      { term: 'tare', means: 'to set a scale to zero with a container on it, so only the contents are weighed' },
      { term: 'calibration check', means: 'testing a tool against a known standard to see how accurate it is' },
      { term: 'deviation', means: 'any way the work differed from the written recipe' },
      { term: 'thermal expansion', means: 'liquids taking up more room when warm' },
      { term: 'best-by date', means: 'a food maker’s date for best quality, used here in place of an expiry' },
    ],
    homework: {
      deed: 'Make 200 mL of syrup and fill in its compounding record',
      how: 'Follow your version 1 recipe. 1. Test the jug by weighing water to 200 mL; record it. 2. Weigh 170 g of sugar; record the actual grams and the bag’s best-by date or lot code. 3. Dissolve it in about 90 mL of hot water, stirring, until clear (more water and you may overshoot 200 mL). Mind the heat. 4. Cool, pour into the jug, rinse in, add water to 200 mL, stir. 5. Weigh the empty jar, then the filled jar. Label it as kitchen syrup with the date. Take a photo. Keep it in the fridge.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phar303-15',
    title: 'Project, step 3: check the batch and improve the recipe',
    minutes: 14,
    goals: [
      'Check your batch against what the recipe said it should show',
      'Use density to test whether the strength is about right',
      'Turn what you found into version 2 of the recipe',
    ],
    steps: [
      {
        say: 'Your batch is made. Today you check it the way lesson 8 taught: as if someone else made it and you expect to find a mistake.',
        board: {
          title: 'PHAR 303 · Lesson 15: Check and improve',
          lines: [
            'Check: look, volume, weight, label, record',
            'Test: density, a number that tracks strength',
            'Improve: version 2 of the recipe',
          ],
        },
      },
      { say: 'Start with your eyes. Hold the jar to the light. Good syrup is clear and colorless, with no crystals, no specks, no haze.' },
      { say: 'Check the jar too: clean, sealed and labeled. A good syrup in a dirty jar is a bad product.' },
      {
        say: 'Then a number. Sugar is heavier than water, so the more sugar in each mL, the more each mL weighs. That weight per mL is density.',
        board: {
          title: 'Density as a strength check',
          lines: [
            'Density = mass ÷ volume (g per mL)',
            'Water: about 1.00 g/mL',
            'Syrup NF: at least 1.30 g/mL; well made, about 1.31',
            '200 mL of good syrup ≈ 262 g',
          ],
        },
      },
      {
        solve: {
          title: 'Your syrup’s density',
          prompt: 'Your full jar minus your empty jar is 262 g of syrup. Your jug test showed the 200 mL mark is true, so the volume was 200 mL. What is its density in g/mL?',
          answer: 1.31,
          tolerance: 0.005,
          unit: 'g/mL',
          hints: [
            'Density = mass ÷ volume.',
            '262 ÷ 200 = ?',
          ],
          solution: '262 g ÷ 200 mL = 1.31 g/mL. That is above the 1.30 floor for Syrup NF and right where a well-made batch sits. A pass.',
        },
      },
      { say: 'Divide by the true volume from your jug test, not the printed mark. Density is rough: a batch 3% weak still reads about 1.30.' },
      { say: 'So density cannot prove exactly 85%. But a clearly low number tells you that something went badly wrong.' },
      {
        check: {
          ask: 'A friend’s batch gives 1.25 g/mL. What is the most likely cause?',
          replies: ['Too much sugar', 'Too little sugar or too much water', 'The scale was tared correctly'],
          right: 1,
          why: 'Less sugar in each mL means a lighter mL. A low density points to a short weighing, undissolved sugar left behind, or a jug that holds more than it says.',
        },
      },
      {
        lab: {
          title: 'Density at the scales',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has three student batches of syrup. Check each one the same way.',
          steps: [
            {
              do: 'Weigh batch A',
              see: '200 mL of syrup weighs 262.4 g. Density 1.31 g/mL. Clear, no crystals. Its record matches. A pass.',
            },
            {
              do: 'Weigh batch B',
              ask: 'Batch B: 200 mL weighs 255 g. Its record says the sugar went into a 20 g bowl on a scale that was not tared. What happened?',
              replies: ['About 20 g too little sugar: the bowl was counted as sugar', 'Too much sugar went in', 'Nothing; 1.28 is fine'],
              right: 0,
              why: '255 ÷ 200 is about 1.28, below the 1.30 floor. Untared, the 170 g reading included the 20 g bowl, so only about 150 g of sugar went in.',
            },
            {
              do: 'Look at batch C',
              see: 'Density 1.31, but a crust of sugar crystals has formed in the fridge. Ravi says a near-saturated syrup can crystallize when cold. A real finding: record it.',
            },
          ],
          record: 'In your own words: how did the record help explain batch B?',
          after: 'A number, a look and a record. Together they tell you not just that it failed, but why.',
        },
      },
      { say: 'Not every finding is a failure. Batch C passed its density, but it taught something about storage. That is worth a line too.' },
      {
        say: 'Now check the paper. Read your label against your recipe word for word. Read the record: is every blank filled, every deviation explained?',
        board: {
          title: 'Checking the paper',
          lines: [
            'Label matches the recipe, word for word',
            'Record: every blank filled, actual amounts written',
            'Every deviation explained, with its size',
            'Use-by date present, with its reason',
          ],
        },
      },
      { say: 'Then the hardest test of a recipe: can someone else follow it? Ask a person to read it and tell you where they would get stuck.' },
      {
        say: 'Every problem you found becomes a change in version 2. Change the system, not just your promise to try harder.',
        board: {
          title: 'From findings to version 2',
          lines: [
            'Jug off by 3%? Make up to a target WEIGHT instead',
            'Crystals in the fridge? Note it; test storage',
            'A reader got stuck? Rewrite that step',
            'Mark it Version 2, dated, with what changed',
          ],
        },
      },
      { say: 'Making up to weight is a real method. If good syrup is 1.31 g/mL, then 200 mL weighs 262 g. Add water until the jar holds 262 g of syrup.' },
      {
        solve: {
          title: 'Fixing for the jug',
          prompt: 'Your jug’s “200 mL” mark really holds 206 mL. To keep 85% w/v using that mark, how many grams of sugar should version 2 call for?',
          answer: 175.1,
          tolerance: 0.2,
          unit: 'g',
          accept: ['175'],
          hints: [
            'The real volume is 206 mL. 85% w/v is 0.85 g per mL.',
            '0.85 × 206 = ?',
          ],
          solution: '0.85 g/mL × 206 mL = 175.1 g. A kitchen scale reads to 1 g, so 175 g. Or keep 170 g and make up to a total weight of 262 g instead of the mark. Either way, write the reason in version 2.',
        },
      },
      {
        check: {
          ask: 'You change the sugar amount in your recipe. What else must you do?',
          replies: ['Nothing; just cross it out', 'Make it a new dated version and say what changed and why', 'Keep it in your head'],
          right: 1,
          why: 'Pharmacies control their recipes. A new version with a date and a reason shows what changed and stops an old copy being followed by mistake.',
        },
      },
      { say: 'Keep version 1. Pharmacies keep old versions, so anyone can see what a past batch was made from.' },
      {
        explain: {
          ask: 'In your own words: what did checking your batch teach you that making it did not?',
          look: ['density', 'jug', 'record', 'version'],
          model: 'Making it, everything seemed fine. The density and the jug test showed how far a tool could pull the strength off, and the record let me find the cause and fix it in version 2.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: look, weigh, read the paper, let someone else try it, and write version 2.' },
    ],
    recap: [
      'Check the batch against the recipe: look, volume, weight, label and a complete record.',
      'Density = mass ÷ volume; good Syrup NF is at least 1.30 g/mL, about 1.31, so 200 mL ≈ 262 g.',
      'A low density means too little sugar or too much water; the record often shows why.',
      'Each finding becomes a dated change in version 2: change the method, not just the effort.',
    ],
    words: [
      { term: 'density', means: 'mass divided by volume, in g per mL' },
      { term: 'specific gravity', means: 'a liquid’s density compared with water’s; for syrup about 1.31' },
      { term: 'acceptance criteria', means: 'the written results a batch must show to pass' },
      { term: 'crystallize', means: 'for dissolved solid to come back out as crystals' },
      { term: 'document control', means: 'keeping recipes in numbered, dated versions so only the current one is used' },
    ],
    homework: {
      deed: 'Check your syrup, find one fix, and write version 2 of the recipe',
      how: '1. Look at your syrup in good light and write what you see. 2. Work out its density from your jar weights (syrup grams ÷ the true volume your jug test found) and compare it with 1.30. 3. Check your label and record line by line. 4. Ask one person to read your recipe and say where they would get stuck. 5. Write version 2, dated, with each change and its reason. Keep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phar303-16',
    title: 'Project, step 4: finish, show it, and what comes next',
    minutes: 14,
    goals: [
      'Assemble the project into a short portfolio someone can follow',
      'Describe it honestly on a résumé and in an interview',
      'Name the next real steps into compounding work',
    ],
    steps: [
      {
        say: 'Last lesson. You planned, made, checked and improved a batch. Today you finish it, show it, and decide what to learn next.',
        board: {
          title: 'PHAR 303 · Lesson 16: Finish and show',
          lines: [
            'A portfolio: five pages anyone can follow',
            'A résumé line that is true and specific',
            'A two-minute story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A finished project is one someone else can pick up and understand without you in the room. That is the test of the portfolio.' },
      { say: 'Make a copy of everything. Paper pages can be photographed or scanned into one file you can send.' },
      {
        say: 'Put it together in this order. Short pages, clear titles, real numbers.',
        board: {
          title: 'The portfolio',
          lines: [
            '1. One-paragraph summary: what, why, the result',
            '2. Recipe, version 1 and version 2',
            '3. Compounding record, with actual amounts',
            '4. Check results: jug test, density, look, label',
            '5. Photos: the batch, the label, the scale reading',
          ],
        },
      },
      { say: 'Keep the mistakes in. A batch with a 3% jug error that you found and fixed shows more skill than a story where nothing went wrong.' },
      {
        check: {
          ask: 'Your jug test showed your first batch came out about 3% weak. Should that go in the portfolio?',
          replies: ['No, show only the good results', 'Yes, with how you found the cause and fixed it in version 2', 'Only if someone asks'],
          right: 1,
          why: 'Finding and fixing a problem is the skill employers want. Hiding it makes the work look less real, and honesty is the core of quality work.',
        },
      },
      {
        say: 'On a résumé, say what you did in plain, true words. Do not call it compounding medicine. It was not, and an interviewer will ask.',
        board: {
          title: 'A true résumé line',
          lines: [
            'Wrote a master formulation record and batch record',
            'for a kitchen preparation, to the Syrup NF formula',
            'Tested the jug and density; found and fixed a 3% error',
            'Strong: specific, true, with a number',
          ],
        },
      },
      { say: 'Interviewers often ask, tell me about a time you found a mistake. Your jug is that story. Situation, what you did, and the result.' },
      { say: 'Keep it to two minutes: what happened, what you did, the result, and what you would do differently next time.' },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write a résumé line and a short summary of your project (40 to 100 words in all). Name the records you wrote, the check you ran and one thing you fixed.',
          starter: 'Made some syrup. Good at compounding.',
          tests: [
            { name: 'About 40 to 100 words', words: [40, 100] },
            { name: 'Names the recipe record', uses: 'master formulation record|recipe', flags: 'i' },
            { name: 'Names the batch record', uses: 'compounding record|batch record', flags: 'i' },
            { name: 'Names a check', uses: 'density|weigh|weight', flags: 'i' },
            { name: 'Says what was fixed', uses: 'fix|correct|improv|version 2', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Does not claim to compound medicine', lacks: 'compounded (a )?medicine|good at compounding', flags: 'i' },
          ],
          hints: [
            'One line for the résumé: what you wrote, what you checked, one number.',
            'Then two or three sentences: the formula, what went wrong, how version 2 fixed it.',
          ],
          solution: 'Résumé line: Wrote a master formulation record and compounding record for a 200 mL kitchen batch made to the Syrup NF formula; checked it by a jug test and density, and fixed a 3% measuring error. Summary: I made simple syrup at 85% w/v and recorded every actual weight. My jug test showed the jug held 206 mL at its 200 mL mark, so the batch was about 3% weak. Version 2 makes it up to weight instead.',
          review: 'A true, specific résumé line naming both records, a check and a number, and a short summary of the problem and its fix. No claim to have compounded medicine.',
          after: 'True, specific, and a number in it. That line will start a good conversation.',
        },
      },
      {
        lab: {
          title: 'Showing your portfolio',
          at: 0,
          intro: 'Come to the demonstration table. Odessa and Ravi will read your portfolio as a hiring pharmacist would. Walk them through it.',
          steps: [
            {
              do: 'Hand them the summary page',
              see: 'Odessa reads it in under a minute and says she knows what you made, why, and how it came out. That is what a summary is for.',
            },
            {
              do: 'Show the two versions',
              ask: 'Ravi asks why version 2 exists. What is the best answer?',
              replies: ['I lost version 1', 'The jug test found a 3% error, so version 2 makes up to weight', 'I just wanted it neater'],
              right: 1,
              why: 'A version exists for a reason found in the checks. Naming the finding and the fix shows you understand why recipes are controlled.',
            },
            {
              do: 'Point to the record',
              see: 'Ravi follows your actual sugar weight, the jug reading and the density, and checks your arithmetic. It matches. He smiles.',
            },
          ],
          record: 'In your own words: what question from a hiring pharmacist would you find hardest, and how would you answer it?',
          after: 'Clear, honest, with the numbers to back it. That is how a technician shows work.',
        },
      },
      {
        solve: {
          title: 'Scaling up',
          prompt: 'A pharmacy needs 1 liter of Syrup NF as a vehicle. How many grams of sucrose does the master record call for?',
          answer: 850,
          unit: 'g',
          hints: [
            '85 g per 100 mL. 1 liter is 1,000 mL.',
            '85 × 10 = ?',
          ],
          solution: '1,000 mL ÷ 100 mL = 10. 85 g × 10 = 850 g of sucrose, with purified water qs ad 1,000 mL. The method you practiced scales: only the numbers grow.',
        },
      },
      {
        say: 'What next? Real compounding work starts as a pharmacy technician. Rules differ by state, so check your state’s board of pharmacy.',
        board: {
          title: 'Next steps (U.S.)',
          lines: [
            'Pharmacy technician: registration or license by state',
            'National certification: PTCB’s CPhT or NHA’s ExCPT',
            'Sterile work: PTCB’s sterile compounding credential',
            'Pharmacist: a PharmD degree, then licensing exams',
          ],
        },
      },
      { say: 'Many hospital technicians learn sterile compounding on the job and then certify. Ask a pharmacy near you what they hire for and how they train.' },
      {
        check: {
          ask: 'Which is the right first step to find what a pharmacy technician needs where you live?',
          replies: ['Ask a friend online', 'Check your state board of pharmacy’s rules', 'Assume it is the same in every state'],
          right: 1,
          why: 'Each state sets its own rules for technicians: registration, licensing, certification and training. The state board of pharmacy publishes them.',
        },
      },
      { say: 'You have the words, the math, the standards and one real project. That is a solid start in pharmaceutics.' },
      {
        note: {
          prompt: 'In your notebook: write the one next step you will take in the next month, and the date you will take it.',
          example: 'Read my state board’s technician rules and the PTCB CPhT exam outline by the 20th.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: finish it, show it honestly, and take the next real step. Thank you for a good class.' },
    ],
    recap: [
      'A portfolio holds a summary, both recipe versions, the record, the checks and photos, mistakes included.',
      'A résumé line is true and specific: the records, the check, one number; never “compounded medicine”.',
      'Tell the jug error as your story of finding and fixing a mistake.',
      'Next steps start with your state board’s technician rules and national certification such as the CPhT.',
    ],
    words: [
      { term: 'portfolio', means: 'a short collection of your work that others can read and judge' },
      { term: 'pharmacy technician', means: 'a trained worker who prepares and dispenses medicines under a pharmacist' },
      { term: 'CPhT', means: 'Certified Pharmacy Technician, PTCB’s national certification' },
      { term: 'PharmD', means: 'Doctor of Pharmacy, the U.S. degree for becoming a pharmacist' },
      { term: 'state board of pharmacy', means: 'the state agency that licenses pharmacies and pharmacy staff' },
    ],
    homework: {
      deed: 'Assemble your syrup portfolio and show it to one person',
      how: '1. Put the five parts in order: summary, recipe versions 1 and 2, compounding record, check results, photos. A folder or one document is fine. 2. Write your résumé line at the top of the summary. 3. Show it to one person, or send it, and ask what was unclear; fix that. 4. Look up your state board of pharmacy’s technician rules and write your next step with a date.',
      link: 'https://www.ptcb.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient cannot swallow tablets and needs a drug that does not dissolve in water. Which form fits best?',
    replies: ['An enteric-coated tablet', 'A suspension made for oral use', 'An extended-release capsule', 'A sublingual tablet'],
    right: 1,
    why: 'A suspension carries undissolved drug in a liquid a patient can drink. Tablets and ER capsules must be swallowed whole, and sublingual tablets suit only certain drugs.',
  },
  {
    ask: 'Why must a patient never crush an extended-release tablet without checking with the pharmacist?',
    replies: ['It would lose its flavor', 'It would be absorbed more slowly', 'The whole dose can be released at once', 'It becomes sterile'],
    right: 2,
    why: 'Extended-release products rely on their structure to release drug slowly. Crushing them dumps a day’s dose at once, which can cause toxicity.',
  },
  {
    ask: 'A bottle of liquid antibiotic is cloudy and the powder settles to the bottom. What does the label most likely say?',
    replies: ['Take with food only', 'Keep frozen', 'Shake well before each use', 'Use within a year'],
    right: 2,
    why: 'Undissolved particles that settle make it a suspension. If it is not shaken, the dose is unreliable.',
  },
  {
    ask: 'What is an excipient?',
    replies: ['A drug’s active ingredient', 'Any ingredient other than the active drug', 'A kind of tablet coating only', 'A harmful impurity'],
    right: 1,
    why: 'Excipients include fillers, binders, disintegrants, lubricants, preservatives and dyes. They are not the drug, but they can still matter to a patient.',
  },
  {
    ask: 'One gram of a drug needs 500 mL of water to dissolve. By the USP scale, how soluble is it?',
    replies: ['Sparingly soluble', 'Soluble', 'Freely soluble', 'Slightly soluble'],
    right: 3,
    why: '500 parts per 1 falls in the 100 to 1,000 band, which is slightly soluble. Sparingly soluble is 30 to 100 parts.',
  },
  {
    ask: 'You grind a drug to a fine powder before putting it in water. What changes?',
    replies: ['It dissolves faster, but the most that can dissolve stays the same', 'It dissolves faster and more of it dissolves in total', 'Nothing changes', 'It becomes more stable'],
    right: 0,
    why: 'Finer particles give more surface for the solvent, which speeds dissolving. The limit is set by solubility at that temperature, not by particle size.',
  },
  {
    ask: 'A pharmacist compounds 150 mL of a 2% w/v solution. How many grams of drug are needed?',
    replies: ['1.5 g', '2 g', '3 g', '30 g'],
    right: 2,
    why: '2% w/v is 2 g per 100 mL. For 150 mL that is 2 × 1.5 = 3 g. Check: 0.02 × 150 = 3 g.',
  },
  {
    ask: 'Why is a compounded solution made by adding vehicle “up to” the final volume rather than adding the full volume of liquid?',
    replies: ['It saves vehicle', 'The dissolved drug takes up room, so drug plus the full volume would be too much', 'It makes the drug more potent', 'USP requires cold water'],
    right: 1,
    why: 'The drug occupies some volume. Dissolving it and then adding vehicle to the calibrated mark gives exactly the final volume and the right concentration.',
  },
  {
    ask: 'A technician pulls a syringe needle away and it brushes the outside of a glove. What should she do?',
    replies: ['Wipe it with alcohol and continue', 'Continue, since the glove was sprayed', 'Pull the plunger back to clean it', 'Discard it and use a new sterile needle'],
    right: 3,
    why: 'A needle that touches a non-sterile surface cannot be made sterile again by wiping. Replace it and keep the process aseptic.',
  },
  {
    ask: 'Which USP chapter is the main standard for preparing IV medications in a pharmacy?',
    replies: ['<797>', '<795>', '<800> only', '<71>'],
    right: 0,
    why: 'USP <797> covers sterile compounding such as IV preparations. <795> is nonsterile compounding. <800> adds rules for hazardous drugs.',
  },
  {
    ask: 'You need 200 mL of a 2% solution and have a 10% stock solution. How much stock do you measure before adding vehicle up to 200 mL?',
    replies: ['20 mL', '4 mL', '100 mL', '40 mL'],
    right: 3,
    why: 'C1 × Q1 = C2 × Q2: Q1 = 2 × 200 ÷ 10 = 40 mL. Check: 200 mL of 2% holds 4 g, and 40 mL of 10% holds 4 g.',
  },
  {
    ask: 'A Class III prescription balance can weigh no less than 120 mg within 5%. An order needs 30 mg of drug. What is the sound approach?',
    replies: ['Weigh it by aliquot: a larger weighed mix, then a weighed part of it', 'Weigh 30 mg carefully on the same balance', 'Weigh 120 mg and use a quarter by eye', 'Skip weighing and count by spoonfuls'],
    right: 0,
    why: '30 mg is below the least weighable quantity. An aliquot (for example 120 mg drug in 600 mg of mix, then 150 mg of the mix) keeps every weighing accurate.',
  },
  {
    ask: 'Making a suspension from tablets, what is the right order?',
    replies: ['Add all the vehicle, then drop in whole tablets', 'Wet the tablets, then grind them dry', 'Grind to fine powder, wet into a paste, add vehicle in portions, then qs ad', 'Dissolve the tablets in water overnight'],
    right: 2,
    why: 'Fine powder stays suspended; wetting it into a paste prevents lumps; adding vehicle in portions mixes it evenly; rinsing in and making up to volume gives the right strength.',
  },
  {
    ask: 'You have 60 g of a 2.5% cream and need a 1% cream in the same base. How much base do you add?',
    replies: ['60 g', '90 g', '150 g', '36 g'],
    right: 1,
    why: 'The drug is 60 × 2.5% = 1.5 g. At 1% that makes 150 g in total, so add 150 − 60 = 90 g of matching base.',
  },
  {
    ask: 'Under USP <795>, with no stability study, what is the longest beyond-use date for a nonaqueous ointment whose ingredients all expire in over a year?',
    replies: ['90 days', '14 days', '35 days', '180 days'],
    right: 0,
    why: 'USP <795> defaults: aqueous 14 days refrigerated, or 35 with a preservative; nonaqueous 90 days; solid 180 days. No ingredient expires sooner, so 90 days.',
  },
  {
    ask: 'Which document lists the lot numbers and actual weights used in one particular batch?',
    replies: ['The master formulation record', 'The safety data sheet', 'The prescription', 'The compounding record'],
    right: 3,
    why: 'The master formulation record is the recipe for every batch. The compounding record is the history of one batch, with lots, actual amounts, checks and who did them.',
  },
  {
    ask: 'A prescriber orders a compounded liquid, and an FDA-approved liquid of the same drug and strength exists. What does a good pharmacy do first?',
    replies: ['Compound it anyway, since it was ordered', 'Refuse and return the prescription', 'Tell the prescriber about the approved product and ask whether the patient has a specific need', 'Dispense half of each'],
    right: 2,
    why: 'An approved product is tested for quality and stability, and 503A limits copying it. A copy is fine when the prescriber notes a real patient need, such as an ingredient allergy.',
  },
  {
    ask: 'An IV bag is made in a cleanroom suite from sterile ingredients, with no sterility test, and stored in a refrigerator. Its default USP <797> beyond-use date is:',
    replies: ['12 hours', '10 days', '4 hours', '45 days'],
    right: 1,
    why: 'That is Category 2 without sterility testing: 4 days at room temperature, 10 days refrigerated, 45 days frozen. 4 hours is immediate use; 12 hours is Category 1 at room temperature.',
  },
  {
    ask: 'Which set of protections does USP <800> rely on when compounding a hazardous drug?',
    replies: ['One pair of exam gloves', 'A fan to blow the dust away', 'Working fast so exposure is short', 'Negative-pressure room, containment hood, two pairs of chemo-tested gloves, a gown and training'],
    right: 3,
    why: 'Hazardous drugs reach staff through skin, air and surfaces. <800> layers the room, the hood, tested gloves and gowns, and trained habits, because no one layer is enough.',
  },
  {
    ask: 'A parent reports a compounded suspension has clumped and smells sour. After making sure the child is safe, what comes next?',
    replies: ['Get the bottle back, pull the compounding record and trace the rest of the batch', 'Tell them to pour it down the sink', 'Blame the parent for storing it wrong', 'Make a new bottle and say nothing'],
    right: 0,
    why: 'The bottle is evidence and the record shows the lots and checks. Tracing every bottle of the batch finds out if others are at risk, and the cause is then fixed and reported.',
  },
];
