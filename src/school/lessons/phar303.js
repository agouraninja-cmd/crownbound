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
];
