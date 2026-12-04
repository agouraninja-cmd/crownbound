// FOOD 202 — Food Chemistry & Analysis. Professor Priya Nagarajan, the Test
// Kitchen (the Mill & Machine Shed). Water, carbohydrates and sugars; proteins,
// enzymes and what heat does; fats, emulsions and oxidation; and measuring pH,
// moisture and sugar. Its stations: 0 the demonstration table (starch, the
// pineapple and the gelatin, the oil and vinegar jar), 1 the canning bench (the
// pH meter, with Joon), 2 the tasting table (the oils, the refractometer; Beatriz
// and her cookies). Builds on CHEM 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'food202-1',
    title: 'Water, carbohydrates and sugars in food',
    minutes: 13,
    goals: [
      'Say why water dissolves some foods and not others',
      'Name the common sugars and what sugar does in a recipe',
      'Explain starch thickening and why bread goes stale',
    ],
    steps: [
      {
        say: "Welcome back to the Test Kitchen. Apron on. Today we open the chemistry textbook inside every recipe, starting with the most common ingredient: water.",
        board: {
          title: 'FOOD 202 · Lesson 1: Water and carbohydrates',
          lines: [
            'Water: the solvent of almost every food',
            'Sugars: sweet, and much more than sweet',
            'Starch: how a sauce thickens',
            'Today: three molecules, a dozen kitchen mysteries',
          ],
        },
      },
      { say: 'A water molecule is polar: the oxygen end is slightly negative and the hydrogen ends slightly positive. Remember that from chemistry class.' },
      {
        say: 'Polar means water molecules stick to each other, and to anything charged or polar. That sticking is hydrogen bonding.',
        board: {
          title: 'Water as a solvent',
          lines: [
            'Like dissolves like',
            'Polar or charged dissolves in water: salt, sugar',
            'Nonpolar does not: oil, fat, wax',
            'Hydrogen bonds hold water molecules together',
          ],
        },
      },
      { say: 'Salt and sugar vanish in water because water molecules surround them. Oil stays separate because it has nothing for water to grab.' },
      { say: 'Not all water in food is the same. Some is free, and some is bound to sugars, proteins and starch. Microbes and chemistry use only the free water.' },
      {
        say: 'Now carbohydrates. The simplest are the sugars. One-ring sugars are monosaccharides. Two rings joined make a disaccharide.',
        board: {
          title: 'The sugars',
          lines: [
            'Glucose, fructose, galactose: single sugars, C₆H₁₂O₆',
            'Sucrose (table sugar) = glucose + fructose',
            'Lactose (milk) = glucose + galactose',
            'Maltose (malt) = glucose + glucose',
            'Sweetness: fructose > sucrose > glucose > lactose',
          ],
        },
      },
      { say: 'Fructose tastes sweeter than sucrose, and glucose less so. Lactose is only about a fifth as sweet. A recipe cannot swap one for another.' },
      { say: 'Boil sucrose with a little acid, or add an enzyme called invertase, and water splits it into glucose and fructose. The mix is invert sugar.' },
      { say: 'Invert sugar is sweeter than sucrose, and it stays dissolved instead of forming crystals. Confectioners rely on it, and honey is mostly invert sugar.' },
      {
        check: {
          ask: 'A syrup keeps forming a gritty crust of sugar crystals. A cook adds a spoon of lemon juice and boils it. Why does that help?',
          replies: ['Acid splits some sucrose into glucose and fructose, which crystallize less', 'Lemon juice adds more sucrose', 'The acid makes the water polar'],
          right: 0,
          why: 'Acid and heat turn some sucrose into invert sugar, a mix of glucose and fructose. The mix does not pack into crystals as easily, so the syrup stays smooth.',
        },
      },
      { say: 'Beatriz has been cutting the sugar in her cookies. She finds they come out paler, taller, and drier. That is because sugar does many jobs at once.' },
      {
        say: 'Sugar sweetens. It also holds water, helps browning, softens texture, bulks up a dough and slows spoilage.',
        board: {
          title: 'What sugar does in a recipe',
          lines: [
            'Sweetens',
            'Holds water (hygroscopic): keeps cookies soft',
            'Browns: caramelizes above about 320°F (160°C)',
            'Tenderizes: gets between proteins and starch',
            'Preserves: lowers water activity',
          ],
        },
      },
      { say: 'Cut sugar and you lose all of those. That is what Beatriz is learning: to change one ingredient, you must understand every job it does.' },
      {
        say: 'The other carbohydrate is starch, a long chain of glucose that plants store in grains and tubers. It comes as tiny granules.',
        board: {
          title: 'Starch',
          lines: [
            'Granules: layers of amylose (straight) and amylopectin',
            'Cold water: granules do not dissolve; they settle',
            'Heat: granules swell and burst open: gelatinization',
            'Range: roughly 140 to 190°F, depending on the starch',
            'Result: thick, glossy sauce',
          ],
        },
      },
      {
        lab: {
          title: 'Thickening with cornstarch',
          at: 0,
          intro: 'Come to the demonstration table. Two beakers, a hot plate, and a box of cornstarch. We will watch starch granules at work.',
          steps: [
            {
              do: 'Stir cornstarch into cold water',
              see: 'It turns a milky white, but the liquid is thin. When you stop stirring, the powder sinks to the bottom. Nothing has dissolved.',
            },
            {
              do: 'Heat half of the slurry, stirring',
              see: 'For a while nothing happens. Then, somewhere past 150°F, the liquid clouds, thickens quickly and goes glossy. You feel the whisk drag.',
            },
            {
              do: 'Drop cornstarch straight into hot water',
              ask: 'Powder dumped directly into hot liquid forms lumps with dry powder inside. Why?',
              replies: ['The outer layer gels at once and seals off dry starch inside', 'Hot water cannot dissolve cornstarch at all', 'Cornstarch burns in hot water'],
              right: 0,
              why: 'The outside of a clump swells into a gel that blocks water from the dry inside. That is why a cold slurry comes first: the granules separate before they swell.',
            },
            {
              do: 'Let the thick sauce cool in a cup',
              see: 'It sets into a firm gel you can turn out of the cup whole. As starch cools, the chains link up and trap water, like pudding.',
            },
          ],
          record: 'In your own words: why do you mix starch into cold liquid first and then heat it?',
          after: 'Gravy, pie filling, custard and pudding all rest on this: swollen starch granules holding water.',
        },
      },
      { say: 'That cooling gel has a slow sequel. Over days, starch chains slowly realign and squeeze out water, in a process called retrogradation.' },
      { say: 'This is the main reason bread goes stale. It is not just drying out. Sealed bread goes stale too, as the starch re-crystallizes.' },
      {
        check: {
          ask: 'You keep a loaf in the fridge to make it last. What happens to its staling?',
          replies: ['It slows, since cold stops all reactions', 'It speeds up, since cold fridge temperatures favor retrogradation', 'It stops, since bread has no free water'],
          right: 1,
          why: 'Starch retrogradation is fastest at fridge temperatures. Freeze bread to stop it, or keep it on the counter for a day or two. A warm oven partly reverses staling.',
        },
      },
      {
        say: 'Back to sugar for the numbers. Splitting sucrose adds one water molecule, and the mass has to balance.',
        board: {
          title: 'Inverting sucrose',
          lines: [
            'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆',
            'sucrose 342.30 g/mol + water 18.02 → 360.32 g/mol',
            'glucose + fructose, each 180.16 g/mol',
            'Mass of product ÷ mass of sucrose = 360.32 ÷ 342.30',
          ],
        },
      },
      {
        solve: {
          title: 'Invert sugar from 100 g of sucrose',
          prompt: 'A candy maker fully inverts 100 g of sucrose (342.30 g/mol) with water (18.02 g/mol). How many grams of glucose plus fructose result? Use `C₁₂H₂₂O₁₁ + H₂O → 2 C₆H₁₂O₆`.',
          answer: 105.3,
          tolerance: 0.2,
          unit: 'g',
          hints: [
            'One mole of sucrose combines with one mole of water and makes two moles of sugar. Start with 100 ÷ 342.30 mol.',
            '100 ÷ 342.30 = 0.2921 mol of sucrose, so 0.5843 mol of sugars. Multiply by 180.16.',
          ],
          solution: '100 ÷ 342.30 = 0.2921 mol. It makes 2 × 0.2921 = 0.5843 mol of glucose and fructose. 0.5843 × 180.16 = 105.3 g. The extra 5.3 g is the water added.',
          after: 'The extra weight is the water that went into the bonds. That is why mass balance is the quiet rule of every recipe.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a cookie with half the sugar come out paler, drier and harder in one go?',
          look: ['water', 'browning', 'tender', 'hold'],
          model: 'Sugar holds water, helps browning and keeps proteins and starch from linking up. With half the sugar there is less water held and less browning, and more starch and protein contact, so the cookie dries out and toughens.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Water is polar and dissolves polar or charged foods like salt and sugar. Oil, which is nonpolar, does not mix.',
      'Sucrose is glucose plus fructose. Acid or invertase splits it into invert sugar, which resists crystals and is sweeter.',
      'Sugar sweetens, holds water, browns, tenderizes and preserves, so changing it changes everything.',
      'Starch granules swell and burst when heated in water, which thickens; later the chains realign, which stales bread.',
    ],
    words: [
      { term: 'polar', means: 'having a slightly charged end; water is polar and dissolves other polar things' },
      { term: 'hygroscopic', means: 'pulling water from the air, as sugar and honey do' },
      { term: 'sucrose', means: 'table sugar, one glucose joined to one fructose' },
      { term: 'invert sugar', means: 'the glucose and fructose mix made by splitting sucrose; sweeter and slow to crystallize' },
      { term: 'gelatinization', means: 'starch granules swelling and bursting in hot water, which thickens it' },
      { term: 'retrogradation', means: 'starch chains realigning as they cool and age; why bread goes stale' },
    ],
    homework: {
      deed: 'Make a starch sauce and compare cold-start vs. dumped-in',
      how: 'Make two small gravies. Whisk 1 tablespoon cornstarch into 1/4 cup cold water, then stir into 1 cup of simmering broth. For the other, sprinkle 1 tablespoon straight into the broth. Note which clumps. Also leave one slice of bread on the counter and one in the fridge, and compare after three days.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'food202-2',
    title: 'Proteins, enzymes and what heat does',
    minutes: 14,
    goals: [
      'Explain why eggs set, milk curdles and dough holds its shape',
      'Tell caramelization from the Maillard reaction',
      'Work out how much gas baking soda makes',
    ],
    steps: [
      {
        say: "Today's cast of characters is proteins. Eggs, meat, milk, bread: all of them owe their texture to long folded chains of amino acids.",
        board: {
          title: 'FOOD 202 · Lesson 2: Proteins, enzymes, heat',
          lines: [
            'Proteins: chains of amino acids, folded',
            'Heat and acid unfold them: denaturation',
            'Enzymes: proteins that speed up reactions',
            'Browning, rising and setting: all protein chemistry',
          ],
        },
      },
      { say: 'A protein is a chain of amino acids, and its job depends on its folded shape. Folding is held together by weak bonds that heat or acid can break.' },
      {
        say: 'When those bonds break, the protein unfolds. That is denaturation. The unfolded chains then tangle into a network and trap water.',
        board: {
          title: 'What denatures a protein',
          lines: [
            'Heat: egg white sets at about 145°F, yolk about 150°F',
            'Acid: lemon juice curdles milk; ceviche',
            'Whipping: air bubbles unfold egg-white proteins',
            'Salt, alcohol: also unfold proteins',
          ],
        },
      },
      { say: 'Watch an egg. The clear white turns solid white as proteins unfold and link. Cook it hard and the links tighten and squeeze water out: rubbery.' },
      {
        check: {
          ask: 'You scramble eggs over high heat for a long time. They turn dry, tough and weepy. What happened?',
          replies: ['The proteins linked tightly and squeezed out water', 'The sugar in the eggs burned', 'The proteins dissolved into the water'],
          right: 0,
          why: 'Gentle heat sets a soft network. Too much heat tightens it so it wrings out water: dry curds in a puddle. Lower heat gives creamy eggs.',
        },
      },
      { say: 'Milk has a protein, casein. Add acid, and casein clumps at a pH near 4.6. That is cheese-making, and yogurt too.' },
      {
        say: 'Heat does something else with protein. At high heat, amino acids react with sugars on the surface. That is the Maillard reaction.',
        board: {
          title: 'Maillard vs. caramelization',
          lines: [
            'Maillard: amino acids + sugars; hundreds of flavors',
            '   browns fast above about 285°F (140°C); needs a dry surface',
            'Caramelization: sugar alone; sucrose at about 320°F',
            'Higher pH speeds Maillard (pretzels, baking soda)',
          ],
        },
      },
      { say: "Seared steak, toast, roasted coffee, bread crust: all Maillard. Boiling never browns food, since the surface stays at 212°F." },
      { say: 'That is also why you pat a steak dry. Water at the surface holds the temperature near 212°F, and the browning cannot start until it is gone.' },
      {
        say: 'Enzymes are proteins too, and they work fast. Some of them eat other proteins. They are proteases, and they live in a few fruits.',
        board: {
          title: 'Protein-cutting enzymes in food',
          lines: [
            'Bromelain: fresh pineapple',
            'Papain: papaya; used in meat tenderizer',
            'Actinidin: kiwi',
            'Heat denatures the enzyme: canned fruit will not harm gelatin',
          ],
        },
      },
      {
        lab: {
          title: 'Pineapple against gelatin',
          at: 0,
          intro: 'Come to the demonstration table. Gelatin is a protein, so it should be easy prey. We have fresh pineapple, canned pineapple and plain cups.',
          steps: [
            {
              do: 'Stir fresh pineapple into one cup of warm gelatin',
              see: 'You set it in the cold bath. An hour later it is still a thin liquid. The gelatin has not set.',
            },
            {
              do: 'Stir canned pineapple into another cup',
              see: 'An hour later it has set into a wobbling, firm gel with the fruit hanging in it.',
            },
            {
              do: 'Explain the difference',
              ask: 'Both cups held pineapple. Why did only one set?',
              replies: ['Fresh pineapple has an active enzyme that cut the gelatin', 'Canned pineapple is sweeter', 'Fresh pineapple is too acidic for gelatin'],
              right: 0,
              why: 'Bromelain cuts proteins. Canning heated the other pineapple, which denatured the enzyme, so the gelatin chains stayed intact and could link up.',
            },
            {
              do: 'Boil fresh pineapple, then test it',
              see: 'Boiled for five minutes and cooled, it no longer stops the gelatin. The enzyme\'s shape is gone.',
            },
          ],
          record: 'In your own words: what does this show about the connection between protein shape and protein function?',
          after: 'Same idea as the egg: heat unfolds a protein and its job stops. Meat tenderizer uses enzymes like this on purpose.',
        },
      },
      { say: 'Now the proteins in flour. Wheat has two: glutenin and gliadin. With water and kneading they link up into gluten, an elastic net.' },
      {
        say: 'Gluten is why bread holds gas. Bread flour has more protein, about 12 to 14 percent, than cake flour, which is about 7 to 9 percent.',
        board: {
          title: 'Why bread and cake differ',
          lines: [
            'Bread flour: more protein, kneaded: strong gluten net',
            'Cake flour: less protein, gentle mixing: tender crumb',
            'Gas rises in the dough: yeast, or a leavener',
            'Gluten traps it; heat sets the net, and the loaf holds',
          ],
        },
      },
      { say: 'The gas comes from yeast, or from chemistry. Baking soda is sodium bicarbonate. It needs an acid to make carbon dioxide.' },
      {
        say: 'Baking powder is baking soda with a dry acid and starch already mixed in. Just add water, and it fizzes.',
        board: {
          title: 'Leavening with soda',
          lines: [
            'NaHCO₃ + H⁺ → Na⁺ + H₂O + CO₂',
            'Needs an acid: buttermilk, vinegar, brown sugar, lemon',
            'Baking powder = soda + dry acid + starch',
            'Double-acting powder: reacts wet, then again when hot',
          ],
        },
      },
      {
        solve: {
          title: 'Gas from baking soda',
          prompt: 'A batter has 8.40 g of baking soda (NaHCO₃, 84.01 g/mol) and plenty of acid. Each mole makes one mole of CO₂. At 25°C and 1 atm, one mole of gas takes 24.5 L. How many liters of CO₂?',
          answer: 2.45,
          tolerance: 0.05,
          unit: 'L',
          hints: [
            'First turn grams into moles: 8.40 ÷ 84.01.',
            '8.40 ÷ 84.01 is about 0.100 mol of soda, so 0.100 mol of CO₂. Multiply by 24.5 L/mol.',
          ],
          solution: '8.40 g ÷ 84.01 g/mol = 0.100 mol NaHCO₃. The ratio is 1 : 1, so 0.100 mol CO₂. 0.100 × 24.5 L/mol = 2.45 L. In the oven it expands even more as it heats.',
          after: 'About two and a half liters of gas from two teaspoons of soda. Enough to lift a cake, if the batter can hold it.',
        },
      },
      {
        check: {
          ask: 'A pancake recipe uses baking soda and buttermilk. A cook swaps in plain milk and keeps the soda. What is likely?',
          replies: ['The same pancakes, since milk is liquid too', 'Flat pancakes with a soapy taste, since no acid reacts with the soda', 'Pancakes that rise twice as high'],
          right: 1,
          why: 'Buttermilk supplies the acid that soda needs. Without it, soda reacts only weakly. Leftover soda tastes soapy and metallic.',
        },
      },
      {
        explain: {
          ask: 'In your own words: pick one change, such as overheated eggs, lemon in milk or pineapple in jelly. What happens to the protein?',
          look: ['protein', 'unfold', 'denature', 'heat', 'acid'],
          model: 'Lemon in milk: the acid pushes casein to its tipping point, near pH 4.6, so the protein chains unfold and clump into curds. Heat, acid and enzymes all change a protein\'s shape.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Heat, acid, whipping and salt unfold proteins; the chains tangle and set. Too much heat squeezes out water.',
      'Enzymes are proteins: heat changes their shape and stops them. Fresh pineapple stops gelatin, and canned pineapple does not.',
      'Maillard browning is amino acids with sugar, fast above about 285°F on a dry surface; caramelization is sugar alone.',
      'Gluten from flour protein traps gas; baking soda makes CO₂ only when it meets an acid.',
    ],
    words: [
      { term: 'denaturation', means: 'a protein unfolding when heat, acid or whipping breaks its folds' },
      { term: 'casein', means: 'the main milk protein, which clumps near pH 4.6' },
      { term: 'Maillard reaction', means: 'amino acids reacting with sugars at high heat to make brown color and flavor' },
      { term: 'caramelization', means: 'sugar alone browning at high heat' },
      { term: 'enzyme', means: 'a protein that speeds up one reaction' },
      { term: 'gluten', means: 'the elastic net formed by wheat proteins with water and kneading' },
      { term: 'baking powder', means: 'baking soda mixed with a dry acid and starch, ready to react when wet' },
    ],
    homework: {
      deed: 'Run the fresh-versus-canned pineapple gelatin test at home',
      how: 'Make two cups of boxed gelatin using the package directions, but stir 1/2 cup of fresh pineapple (or kiwi) into one and 1/2 cup of canned pineapple into the other. Chill both for 2 hours and note which set. Then make eggs two ways, gentle heat and high heat, and compare how they look.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'food202-3',
    title: 'Fats, emulsions and oxidation',
    minutes: 13,
    goals: [
      'Tell saturated from unsaturated fats and say how that changes texture',
      'Explain how an emulsifier holds oil and water together',
      'Say why fats go rancid and how to slow it',
    ],
    steps: [
      {
        say: "Fat is where flavor lives. It is also where food chemistry gets sneaky, since fats spoil in their own way. First, what a fat is.",
        board: {
          title: 'FOOD 202 · Lesson 3: Fats and oils',
          lines: [
            'Fats are triglycerides',
            'Saturated, unsaturated: the shape decides the texture',
            'Emulsions: oil and water, held together',
            'Oxidation: why oil turns rancid',
          ],
        },
      },
      { say: 'A fat molecule is a triglyceride: a glycerol backbone with three fatty acid tails. The tails are long carbon chains, and they decide everything.' },
      {
        say: 'If every carbon is full of hydrogen, the chain is saturated and straight. If it has a double bond, it is unsaturated and kinked.',
        board: {
          title: 'Saturated vs. unsaturated',
          lines: [
            'Saturated: straight tails pack tightly: solid at room temp',
            '   butter, lard, coconut oil',
            'Unsaturated: kinks keep them apart: liquid',
            '   olive, canola, sunflower, fish oil',
          ],
        },
      },
      { say: 'The kinks stop the tails stacking, so the fat stays liquid. A solid fat has straighter tails that nest together.' },
      { say: 'Hydrogenation adds hydrogen to double bonds, to firm up oil for margarine. Partial hydrogenation made trans fats, now phased out in the U.S.' },
      {
        check: {
          ask: 'Olive oil is liquid in the pantry, and butter is solid. What best explains this?',
          replies: ['Olive oil has more water in it', 'Butter has more glycerol', 'Olive oil\'s kinked unsaturated tails cannot pack tightly'],
          right: 2,
          why: 'Water and glycerol are not the difference. Straight saturated tails in butter stack into a solid. Kinks from double bonds keep olive oil\'s tails apart, so it flows.',
        },
      },
      { say: 'Back to lesson one: oil is nonpolar, so it does not mix with water. Shake them together and they separate again in minutes.' },
      {
        say: 'An emulsion is one liquid spread as tiny droplets in another. To keep it from splitting you need an emulsifier.',
        board: {
          title: 'Emulsions',
          lines: [
            'Emulsifier: one end loves water, the other loves oil',
            'It sits on each droplet and keeps them apart',
            'Lecithin: egg yolk, soy; mustard also helps',
            'Oil in water: mayonnaise, milk, cream',
            'Water in oil: butter, margarine',
          ],
        },
      },
      {
        lab: {
          title: 'Oil and vinegar, with and without help',
          at: 0,
          intro: 'Come to the demonstration table. Two jars each with oil and vinegar, a bowl of egg yolk and a squeeze bottle of mustard.',
          steps: [
            {
              do: 'Shake the plain oil and vinegar jar',
              see: 'For a moment it looks cloudy and mixed. Stop shaking and, within a minute or two, a clear layer of oil floats over the vinegar.',
            },
            {
              do: 'Add a teaspoon of mustard to the second jar and shake',
              see: 'The cloud holds noticeably longer. Mustard gives a little emulsifying help, which is why a vinaigrette with mustard stays together better.',
            },
            {
              do: 'Whisk oil into egg yolk, a drop at a time',
              see: 'The yolk thickens and turns pale, then gets thick enough to hold a spoon. It is a mayonnaise, with oil as droplets in a watery yolk.',
            },
            {
              do: 'Pour in all the oil at once',
              ask: 'Oil poured fast into the yolk makes a greasy, split mess. Why?',
              replies: ['There was not enough emulsifier to coat so many oil droplets at once', 'Egg yolk cannot hold any oil', 'The oil was too cold'],
              right: 0,
              why: 'The yolk\'s emulsifier can only coat so many droplets at once. Added slowly, each drop gets coated. Dump it, and unprotected oil merges back into a layer.',
            },
          ],
          record: 'In your own words: what is the job of the emulsifier, and why is the oil added slowly?',
          after: 'That is the same trick behind milk, ice cream, chocolate and salad dressing: tiny droplets, held apart by an emulsifier.',
        },
      },
      {
        check: {
          ask: 'A salad dressing separates into layers within minutes. What would help it stay mixed?',
          replies: ['More vinegar', 'A little mustard or egg yolk as an emulsifier', 'Cooling it in the freezer'],
          right: 1,
          why: 'Mustard and yolk contain molecules with one water-loving end and one oil-loving end. They coat the droplets and keep them apart. More vinegar just means more water.',
        },
      },
      { say: 'Now the dark side of fat: it goes rancid. Oxygen attacks the double bonds in unsaturated fats and breaks them into small smelly molecules.' },
      {
        say: 'This oxidation is a chain reaction. Heat, light, and traces of iron and copper speed it. More double bonds means faster rancidity.',
        board: {
          title: 'Rancidity',
          lines: [
            'Oxygen attacks double bonds: chain reaction',
            'Faster with heat, light, iron and copper',
            'More double bonds → faster: flax, fish, walnut oils',
            'Antioxidants slow it: vitamin E, rosemary extract',
            'Store cool, dark and sealed',
          ],
        },
      },
      { say: 'Rancid fat has a sharp, paint-like or cardboard smell. It will not make you sick in a small taste, but it ruins flavor, and it destroys vitamins.' },
      { say: 'Food makers add antioxidants such as vitamin E, rosemary extract or BHT. They give up their own electrons first, so the fat is spared.' },
      {
        lab: {
          title: 'Which oil went off?',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has three coded cups of oil and a sheet to score smell. Do not check the labels until you finish.',
          steps: [
            {
              do: 'Smell sample 214',
              see: 'Fruity and grassy, with a faint peppery note. Nothing sharp. The sheet says: a fresh bottle of olive oil.',
            },
            {
              do: 'Smell sample 658',
              see: 'Duller than 214, with just a hint of a stale edge. The sheet says: olive oil left open on a sunny sill for a week.',
            },
            {
              do: 'Smell sample 331',
              see: 'A sharp, fishy, paint-like smell that catches in your nose. The sheet says: flaxseed oil left open for a week.',
            },
            {
              do: 'Guess which oil changed fastest',
              ask: 'Both open samples sat for a week. Which went off more strongly, and why?',
              replies: ['Olive oil, since it is more saturated', 'Flaxseed oil, since it has many double bonds', 'Neither, since oil cannot spoil'],
              right: 1,
              why: 'Flaxseed oil is rich in polyunsaturated fat, so it has many double bonds for oxygen to attack. Olive oil is mostly monounsaturated and holds up better.',
            },
          ],
          record: 'In your own words: what three storage rules would slow rancidity in your cupboard?',
          after: 'Cool, dark and sealed. That is also why good oils come in dark bottles, and nut oils belong in the fridge.',
        },
      },
      { say: 'One more number every label uses: calories. Fat carries nine per gram, while carbohydrate and protein carry four each.' },
      {
        solve: {
          title: 'Percent of calories from fat',
          prompt: 'A snack has 10 g fat, 30 g carbohydrate and 5 g protein per serving. Use 9 kcal per gram of fat and 4 per gram of carbohydrate or protein. What percent of its calories come from fat?',
          answer: 39.1,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First find the calories from each: fat 10 × 9, carbohydrate 30 × 4, protein 5 × 4.',
            'That is 90 + 120 + 20 = 230 kcal in all. Divide the fat calories, 90, by 230 and multiply by 100.',
          ],
          solution: 'Fat: 10 × 9 = 90 kcal. Carbohydrate: 30 × 4 = 120. Protein: 5 × 4 = 20. Total 230 kcal. 90 ÷ 230 = 0.391, which is 39.1%.',
          after: 'Ten grams of fat is a third of the weight of the carbs, but nearly 40 percent of the calories.',
        },
      },
      {
        note: {
          prompt: 'Name two fats in your kitchen. Which one has more unsaturated fat, and where should each be stored to slow rancidity?',
          example: 'Olive oil (mostly unsaturated): a dark cupboard. Butter (mostly saturated): the fridge, wrapped.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A fat is a triglyceride. Straight saturated tails pack into a solid, and kinked unsaturated tails stay liquid.',
      'Oil and water do not mix; an emulsifier like lecithin sits on the droplets and holds the emulsion together.',
      'Oxidation attacks double bonds in a chain reaction. More double bonds, heat, light and metals make it faster.',
      'Fat has 9 kcal per gram, carbohydrate and protein 4: that is how a label\'s calories add up.',
    ],
    words: [
      { term: 'triglyceride', means: 'a fat molecule: glycerol with three fatty acid tails' },
      { term: 'saturated fat', means: 'fat with straight tails and no double bonds; usually solid at room temperature' },
      { term: 'unsaturated fat', means: 'fat with one or more double bonds; usually liquid' },
      { term: 'emulsion', means: 'tiny droplets of one liquid held in another, like oil in water' },
      { term: 'emulsifier', means: 'a molecule with a water-loving end and an oil-loving end, such as lecithin' },
      { term: 'rancidity', means: 'the off flavor of fat broken down by oxygen' },
      { term: 'antioxidant', means: 'a compound that slows oxidation, such as vitamin E' },
    ],
    homework: {
      deed: 'Make vinaigrette two ways and sniff-test your oils',
      how: 'Make a vinaigrette two ways, plain and with a teaspoon of mustard, and time how long each takes to separate. Then smell every cooking oil in the house, newest to oldest, and note any that smell stale or crayon-like. Move any nut or seed oils to a cool, dark place.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'food202-4',
    title: 'Measuring pH, moisture and sugar in the lab',
    minutes: 14,
    goals: [
      'Calibrate and read a pH meter, and read the pH scale as a ratio',
      'Work out moisture from before and after weights',
      'Calculate titratable acidity and read a Brix refractometer',
    ],
    steps: [
      {
        say: "This is the day the quality lab lives for. Everything we have talked about, sugar, acid, water, has a number. Today we measure the numbers.",
        board: {
          title: 'FOOD 202 · Lesson 4: Measuring in the lab',
          lines: [
            'pH: how acidic (a meter)',
            'Titratable acidity: how much acid (a titration)',
            'Moisture: how much water (an oven)',
            '°Brix: how much sugar (a refractometer)',
          ],
        },
      },
      { say: 'In industry no one tastes and guesses. A batch is released on numbers. Taste is a test too, but a number can be compared next month.' },
      {
        say: 'pH measures the hydrogen ion concentration on a log scale. Each pH unit is a factor of ten.',
        board: {
          title: 'The pH scale',
          lines: [
            'pH = −log₁₀[H⁺]',
            'Each step is 10 times: pH 3 has 10× the H⁺ of pH 4',
            'Lemon juice about 2.3 · tomato about 4.3 · milk about 6.7',
            'Neutral water: 7 · baking soda solution about 8.3',
          ],
        },
      },
      { say: 'Lemon juice at pH 2.3 against milk at pH 6.7 is a gap of 4.4 units. That is not twice as acidic. It is about twenty-five thousand times.' },
      { say: 'A pH meter has a glass electrode that makes a small voltage that depends on the acidity. The meter turns it into a pH number.' },
      {
        say: 'A meter drifts, so it is calibrated against buffers of known pH, usually 4.00 and 7.00. The closer they sit to your sample, the better.',
        board: {
          title: 'Using a pH meter',
          lines: [
            'Calibrate with fresh buffers: 4.00 and 7.00',
            'Rinse the probe with distilled water, blot, do not rub',
            'Stir the sample; wait for a steady reading',
            'Store the probe wet in storage solution, not pure water',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the acidity meter',
          at: 1,
          intro: 'Come to the canning bench. Joon has the pH meter, two buffers and five cups. Calibrate first, then measure.',
          steps: [
            {
              do: 'Dip the probe in the pH 7.00 buffer',
              see: 'It drifts for a few seconds and settles at 7.00. Joon adjusts it, then rinses the probe and blots it.',
            },
            {
              do: 'Check against the pH 4.00 buffer',
              see: 'The meter reads 4.02, close enough. A reading that far off would mean a dirty probe or old buffer.',
            },
            {
              do: 'Measure lemon juice, tomato juice and milk',
              see: 'Lemon juice reads 2.31, tomato juice 4.32 and milk 6.68. Each reading takes about thirty seconds to settle.',
            },
            {
              do: 'Compare lemon juice and tomato juice',
              ask: 'Lemon juice is pH 2.31 and tomato juice 4.32. About how much more hydrogen ion is in the lemon juice?',
              replies: ['About 2 times', 'About 100 times', 'About 20 times'],
              right: 1,
              why: 'The gap is about 2 pH units. Each unit is a factor of ten, so 10 × 10 = 100 times more hydrogen ion.',
            },
            {
              do: 'Measure a baking soda solution',
              ask: 'It reads about 8.3. Is it acidic, neutral or basic?',
              replies: ['Acidic', 'Neutral', 'Basic'],
              right: 2,
              why: 'Above 7 is basic. Baking soda is the base that reacts with acids to make CO₂.',
            },
          ],
          record: 'In your own words: why do we calibrate with two buffers before measuring anything?',
          after: 'A reading is only as good as its last calibration. Quality labs calibrate every day, sometimes between batches.',
        },
      },
      { say: 'pH tells you how acidic a food is right now, by its free hydrogen ions. It does not tell you the total acid. For that you titrate.' },
      {
        say: 'Add a base of known strength, drop by drop, until the acid is used up. The volume used tells you how much acid was there.',
        board: {
          title: 'Titratable acidity (TA)',
          lines: [
            'Titrate with 0.100 M NaOH to pH 8.2 (pink with phenolphthalein)',
            'mmol of base used = mL × molarity',
            'mg of acid = mmol × equivalent weight',
            'Citric acid: 64.04 mg per mmol of base (192.12 ÷ 3)',
          ],
        },
      },
      {
        solve: {
          title: 'Acid in a juice',
          prompt: '10.0 mL of juice is titrated with 0.100 M NaOH. It takes 12.5 mL to reach pH 8.2. Treat the acid as citric (64.04 mg per mmol of NaOH). What is the acidity in grams of citric acid per 100 mL of juice?',
          answer: 0.80,
          tolerance: 0.02,
          unit: 'g per 100 mL',
          hints: [
            'First find the mmol of base: 12.5 mL × 0.100 mmol/mL.',
            '1.25 mmol × 64.04 mg = 80.05 mg of acid in 10 mL. Scale to 100 mL and convert to grams.',
          ],
          solution: '12.5 × 0.100 = 1.25 mmol of NaOH. 1.25 × 64.04 = 80.05 mg of citric acid in 10.0 mL. In 100 mL that is 800.5 mg = 0.80 g.',
          after: 'Juice makers track this number against sugar. The ratio between them is the balance of sweet and tart.',
        },
      },
      {
        check: {
          ask: 'Two juices both read pH 3.5. One needs 5 mL of base to titrate and the other 15 mL. What can you say?',
          replies: ['They contain the same amount of acid', 'The second has more total acid, even at the same pH', 'The first is stronger since it needed less base'],
          right: 1,
          why: 'pH is how much acid is free. Titration finds the total acid, including what is not yet released. More base needed means more acid, even at the same pH.',
        },
      },
      { say: 'Next, water. The classic method is simple: weigh a sample, dry it in an oven at about 105°C (221°F), and weigh it again.' },
      {
        say: 'Dry until the weight stops changing. The loss is water. Foods high in sugar are dried in a vacuum oven at a lower heat so they do not scorch.',
        board: {
          title: 'Moisture by oven',
          lines: [
            'Weigh the sample; dry at about 105°C to constant weight',
            'Water lost = wet weight − dry weight',
            '% moisture = (lost ÷ wet weight) × 100',
            'High sugar: a vacuum oven at a lower temperature',
          ],
        },
      },
      {
        solve: {
          title: 'Moisture in a cracker',
          prompt: 'A 5.00 g cracker sample is dried to constant weight in the oven and now weighs 4.80 g. What is its moisture, as a percent of the wet weight?',
          answer: 4,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The water lost is the weight before minus the weight after.',
            '5.00 − 4.80 = 0.20 g. Divide by the wet weight, 5.00, and multiply by 100.',
          ],
          solution: 'Water lost = 5.00 − 4.80 = 0.20 g. 0.20 ÷ 5.00 = 0.04, so the moisture is 4.0%. A cracker should be about this dry to stay crisp.',
          after: 'Four percent is a crisp cracker. At ten percent it would be soft, and a lab would reject the batch.',
        },
      },
      {
        check: {
          ask: 'A lab dries 10 g of jam at a high 105°C in an ordinary oven and the sample scorches. What is the better approach?',
          replies: ['Raise the heat so it dries faster', 'Use a vacuum oven at a lower temperature', 'Add water and weigh again'],
          right: 1,
          why: 'Sugary foods caramelize and char at high heat, which changes the weight for the wrong reasons. A vacuum oven dries at a lower temperature.',
        },
      },
      { say: 'Last, sugar. A refractometer measures how much light bends in a liquid. More dissolved sugar bends it more, and the scale reads in degrees Brix.' },
      {
        say: 'One degree Brix is one gram of sucrose in 100 grams of solution. The meter really reads all dissolved solids, mostly sugar in juice.',
        board: {
          title: '°Brix',
          lines: [
            '1 °Brix = 1 g sucrose per 100 g solution',
            'Zero it with distilled water; keep the temperature steady',
            'Orange juice about 11 · ripe grapes about 20 to 25',
            'Jam about 65 · maple syrup about 66',
          ],
        },
      },
      {
        lab: {
          title: 'A refractometer reading',
          at: 2,
          intro: 'Come to the tasting table. A handheld refractometer, a dropper, distilled water, and four small cups. Beatriz wants numbers for her cookie syrup.',
          steps: [
            {
              do: 'Zero the refractometer with distilled water',
              see: 'You put two drops on the prism, close the plate and look through the eyepiece. The blue-white border sits right on 0.',
            },
            {
              do: 'Read the orange juice',
              see: 'The border falls at about 11 °Brix. Roughly 11 grams of dissolved solids in every 100 grams of juice.',
            },
            {
              do: 'Read Beatriz\'s sugar syrup',
              see: 'It reads 50 °Brix. She mixed equal weights of sugar and water, so the reading is just what you would expect.',
            },
            {
              do: 'Read a sample of jam',
              ask: 'The jam reads 66 °Brix. What does that say about its water activity and keeping?',
              replies: ['High sugar means low free water, so it keeps well', 'High sugar means plenty of free water for mold', 'Brix has nothing to do with water'],
              right: 0,
              why: 'At about 65 °Brix most of the water is tied up by sugar. Water activity is low, so most microbes cannot grow. That ties this lesson back to preserving.',
            },
          ],
          record: 'In your own words: why does a refractometer need zeroing, and what does one degree Brix mean?',
          after: 'Growers use the same meter in the vineyard to decide when to pick the grapes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name one product and which of the four measurements, pH, titration, moisture or Brix, a quality lab would use, and why.',
          look: ['pH', 'moisture', 'Brix', 'acid', 'sugar'],
          model: 'Orange juice: Brix for the sugar, titration for total acid, and the two together give the sweet-tart balance. A cracker plant would check moisture, since it decides whether the cracker stays crisp.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'pH is a log scale: each unit is ten times. Calibrate the meter with buffers close to the pH of your sample.',
      'Titratable acidity gives total acid: mmol of base × the acid\'s equivalent weight, scaled to 100 mL.',
      'Moisture: weigh, dry at about 105°C, weigh again. Percent moisture = water lost ÷ wet weight × 100.',
      'A refractometer reads °Brix: grams of dissolved solids, mostly sugar, per 100 g solution.',
    ],
    words: [
      { term: 'pH', means: 'the negative log of the hydrogen ion concentration; each unit is a tenfold change' },
      { term: 'calibration', means: 'checking an instrument against known standards before using it' },
      { term: 'titration', means: 'adding a solution of known strength drop by drop until a reaction is complete' },
      { term: 'titratable acidity', means: 'the total acid in a food, found by titrating with a base' },
      { term: 'moisture content', means: 'the share of a food\'s weight that is water' },
      { term: 'refractometer', means: 'an instrument that reads dissolved solids by how much light bends in a liquid' },
      { term: 'degrees Brix', means: 'grams of sucrose per 100 g of solution; a measure of sugar in juice and syrup' },
    ],
    homework: {
      deed: 'Take three measurements of food in your own kitchen',
      how: 'Use pH strips (pharmacy or online) on lemon juice, milk and baking soda in water, and note what you get. Cut a slice of plain bread into small pieces and weigh it. Dry it on a tray in a 200°F oven, weighing every 30 minutes, until the weight stops changing. Work out its moisture. If you can, borrow a Brix refractometer, or look up your juice\'s Brix on the label.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A cook dumps cornstarch straight into a pot of simmering soup and gets lumps with dry powder inside. What would have prevented it?',
    replies: ['Adding the starch after the soup boils dry', 'Mixing it with cold liquid first to separate the granules', 'Using more heat to dissolve it faster', 'Adding salt to the starch'],
    right: 1,
    why: 'A cold slurry separates the granules so each can swell on its own. Dumped into heat, the outer layer gels and shields dry starch inside.',
  },
  {
    ask: 'Boiling sucrose with a little acid makes it sweeter and less likely to crystallize. What has happened to the sucrose?',
    replies: ['It burned into caramel', 'It has lost its water', 'It was split into glucose and fructose', 'It turned into starch'],
    right: 2,
    why: 'Acid and heat hydrolyze sucrose into glucose and fructose, called invert sugar. The mix is sweeter and resists crystals.',
  },
  {
    ask: 'A baker keeps bread in the fridge to make it last. It goes stale faster than on the counter. What is the main reason?',
    replies: ['Cold air dries out the crust', 'Starch retrogradation is fastest at fridge temperatures', 'The bread loses its gluten', 'Cold makes yeast die and turn the bread acid'],
    right: 1,
    why: 'Starch chains realign, squeezing out water, and this runs fastest near fridge temperature. Freezing stops it, and so does eating the bread.',
  },
  {
    ask: 'A fruit cup says to avoid adding fresh kiwi to gelatin dessert because it will not set. What is the reason?',
    replies: ['Kiwi is too sweet to gel', 'Kiwi holds too much water', 'Kiwi\'s acid alone dissolves gelatin', 'Kiwi has an enzyme, actinidin, that cuts gelatin\'s protein'],
    right: 3,
    why: 'Actinidin is a protease that cuts proteins, and gelatin is a protein. Heating the fruit first denatures the enzyme, and then the gelatin sets.',
  },
  {
    ask: 'A steak that is still wet from the package goes into a hot pan and turns gray instead of brown. Why?',
    replies: ['Surface water holds it near 212°F, below where browning begins', 'Fat in the steak blocks the Maillard reaction', 'The pan was too hot for browning', 'Steak has no sugars to react'],
    right: 0,
    why: 'Maillard browning needs a dry surface well above 212°F. While water is boiling off, the surface stays at 212°F and the meat steams gray. Pat it dry first.',
  },
  {
    ask: 'You mix 4.2 g of baking soda (NaHCO₃, 84.01 g/mol) with acid. About how many moles of CO₂ can it make?',
    replies: ['0.50 mol', '0.20 mol', '0.050 mol', '2.0 mol'],
    right: 2,
    why: '4.2 ÷ 84.01 = 0.050 mol of soda, and each mole makes one mole of CO₂. Only about 0.05 mol, but at room temperature that is over a liter of gas.',
  },
  {
    ask: 'Two fats: one is solid at room temperature, one is liquid. What most likely explains the difference?',
    replies: ['The liquid one has more double bonds, so its tails kink and cannot pack', 'The solid one contains more water', 'The liquid one has no glycerol', 'The solid one is unsaturated and the liquid saturated'],
    right: 0,
    why: 'Double bonds put kinks in the tails so they cannot stack tightly. The solid fat has mostly saturated, straight tails that pack together.',
  },
  {
    ask: 'Why is mayonnaise made by adding oil to egg yolk a little at a time?',
    replies: ['The yolk has to cook as it mixes', 'The yolk\'s emulsifier can only coat a limited number of droplets at once', 'Oil only dissolves slowly in water', 'Slow addition lets the oil absorb air'],
    right: 1,
    why: 'Lecithin in the yolk coats each oil droplet and keeps it from merging. Too much oil too fast leaves droplets uncoated, and the emulsion splits.',
  },
  {
    ask: 'Which oil is likely to go rancid fastest if left in a warm, sunny spot?',
    replies: ['Coconut oil, mostly saturated', 'Refined olive oil in a dark can', 'Lard in a sealed jar', 'Walnut oil, rich in polyunsaturated fat'],
    right: 3,
    why: 'More double bonds mean more places for oxygen to attack, and heat and light speed it up. Walnut oil, high in polyunsaturated fat, spoils far faster than saturated fats.',
  },
  {
    ask: 'A cracker sample weighs 20.00 g before drying and 19.20 g after drying to constant weight. What is its moisture?',
    replies: ['4.0%', '0.8%', '8.0%', '3.8%'],
    right: 0,
    why: 'Water lost = 20.00 − 19.20 = 0.80 g. 0.80 ÷ 20.00 = 0.04, or 4.0%. Dividing by the dry weight instead would give 4.2%, so use the wet weight.',
  },
];
