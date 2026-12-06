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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'food202-5',
    title: 'Practice: sugar and starch on real recipes',
    minutes: 13,
    goals: [
      "Work baker's percentages for water and sugar",
      'Predict how acid and sugar change a starch filling',
      'Catch the usual mistakes in recipe math',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now we use them on real recipes with real numbers. Mistakes made here cost a cookie, not a batch.',
        board: {
          title: "Unit 2 · Practice: baker's percent",
          lines: [
            "Baker's percent = ingredient ÷ flour weight × 100",
            'Flour is always 100%',
            'Weigh in grams: a cup of flour varies a lot',
            'Compare recipes by percent, not by amount',
          ],
        },
      },
      { say: "Bakers compare any two recipes with one trick: each ingredient as a percent of the flour weight. Flour is 100, the rest measured against it." },
      {
        say: 'Worked case. A dough has 500 grams of flour, 325 grams of water and 10 grams of salt. Water over flour is 0.65, so the hydration is 65 percent.',
        board: {
          title: 'Worked case: hydration',
          lines: [
            '500 g flour · 325 g water · 10 g salt',
            'Water: 325 ÷ 500 = 0.65, so 65%',
            'Salt: 10 ÷ 500 = 0.02, so 2%',
            'Stiff bagel dough runs about 55%; open ciabatta 75% or more',
          ],
        },
      },
      { say: 'Hydration shapes everything from unit one. More water lets gluten move freely: an open crumb, a stickier dough. Now you try one.' },
      {
        solve: {
          title: 'Hydration of a dough',
          prompt: 'A baker mixes 480 g of flour with 360 g of water. What is the hydration, as a percent of the flour weight?',
          answer: 75,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Divide the water by the flour, not by the whole dough.',
            '360 ÷ 480 = 0.75. Turn that into a percent.',
          ],
          solution: '360 ÷ 480 = 0.75, which is 75% hydration. Flour is the base of every baker\'s percent.',
          after: 'Right. Seventy-five percent makes a wet, open dough that needs a gentle hand.',
        },
      },
      { say: 'The usual mistake is dividing by the total dough weight. 325 over 835 gives 39 percent, which tells a baker nothing. Always divide by the flour.' },
      {
        check: {
          ask: 'Recipe A has 250 g flour and 100 g sugar. Recipe B has 400 g flour and 140 g sugar. Which is sweeter, by baker\'s percent?',
          replies: ['B, since it uses more sugar in grams', 'They are equal, since both are near 100 g', 'A, at 40% against 35%', 'It cannot be told without the butter'],
          right: 2,
          why: 'A is 100 ÷ 250 = 40% of the flour. B is 140 ÷ 400 = 35%. Percent of flour compares recipes of different sizes. Grams do not.',
        },
      },
      {
        say: 'Now the cut Beatriz wants. She will take sugar out of her cookie, so first we find what she is really removing.',
        board: {
          title: 'Cutting sugar: math first',
          lines: [
            '240 g flour · 144 g sugar: sugar is 60% of flour',
            'Cut the sugar by 25%: 144 × 0.75 = 108 g',
            'New sugar: 108 ÷ 240 = 45% of flour',
            'A 25% cut is not a 25-point drop in baker\'s percent',
          ],
        },
      },
      {
        solve: {
          title: 'A one-third sugar cut',
          prompt: 'A cookie uses 300 g of flour and 180 g of sugar. The sugar is cut by one third. After the cut, what is the sugar as a percent of the flour weight?',
          answer: 40,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'One third of 180 g is 60 g. How much sugar is left?',
            '120 g of sugar over 300 g of flour. Turn it into a percent.',
          ],
          solution: 'One third of 180 g is 60 g, so 120 g is left. 120 ÷ 300 = 0.40, or 40% of the flour.',
          after: 'Yes. And it started at 60 percent, so a one-third cut moved the number 20 points.',
        },
      },
      { say: 'Say which number you mean in an email. "Cut the sugar by 25 percent" and "make the sugar 25 percent" are two very different cookies.' },
      { say: 'Back to starch, this time in a pie filling. Two things fight thickening, a lot of sugar and acid, and they fail in different ways.' },
      {
        say: 'Sugar holds water, so the starch swells later and needs more heat. Acid cuts starch chains, so a filling boiled with it gets thinner.',
        board: {
          title: 'Starch fillings: what fights thickening',
          lines: [
            'Lots of sugar: starch swells later, needs more heat',
            'Acid (lemon, fruit): cuts starch chains, thins the gel',
            'Longer boiling with acid thins it more',
            'Fixes: cook longer, add acid late, or use more starch',
          ],
        },
      },
      {
        lab: {
          title: 'Three pots of cornstarch filling',
          at: 0,
          intro: 'Come to the demonstration table. Three pots of the same cornstarch filling, and a bottle of lemon juice.',
          steps: [
            {
              do: 'Cook the plain filling',
              see: 'It thickens near a simmer, turns glossy, and sets firm when it cools. This is your control.',
            },
            {
              do: 'Boil a second with lemon juice from the start',
              see: 'It never gets as thick. After ten minutes of boiling it is thin and runs off the spoon.',
            },
            {
              do: 'Cook a third with double the sugar',
              ask: 'The high-sugar pot is slow to thicken. What is the best fix?',
              replies: ['Keep cooking it hot and stirred', 'Add cold water', 'Take it off the heat at once'],
              right: 0,
              why: 'Sugar holds water and delays swelling, so the starch needs more heat. Keep stirring so the bottom does not scorch.',
            },
            {
              do: 'Stir lemon juice into a finished, thick filling',
              see: 'It stays thick, and the flavor is bright. Acid added after the heating is over barely touches the starch.',
            },
          ],
          record: 'In your own words: why does the order of adding lemon juice change the thickness?',
          after: 'Same ingredients, different order, different pie. That is chemistry you can taste.',
        },
      },
      {
        check: {
          ask: 'A cherry filling with lemon juice added at the start comes out thin after a long bake. What is the best change next time?',
          replies: ['Use less cornstarch', 'Add the lemon juice at the end, or use a little more starch', 'Add more sugar', 'Bake it at a lower heat for longer'],
          right: 1,
          why: 'Acid and long heat cut the starch chains. Adding the acid late, or compensating with more starch, protects the thickness.',
        },
      },
      { say: 'Notice what you just did. You predicted from the chemistry and then fixed it with the cheapest change. That is the habit of a food scientist.' },
      { say: 'Recipe writers do this on purpose. A good recipe says when to add the acid, because the order is part of the chemistry, not a matter of taste.' },
      {
        note: {
          prompt: 'Pick a recipe you cook. List its flour, sugar and liquid in grams, then work out each as a percent of the flour.',
          example: 'Pancakes: flour 200 g, milk 300 g, sugar 20 g. Milk is 150% of flour. Sugar is 10%.',
        },
      },
      { say: 'Check your own math three ways: the units match, flour is 100, and the answer is believable for that kind of recipe. Keep that page for the project.' },
      { pause: PAUSE },
    ],
    recap: [
      "Baker's percent divides every ingredient by the flour weight, so recipes of any size can be compared.",
      "A percent cut in sugar is not the same as a percent of flour. Say which one you mean.",
      'Sugar delays starch thickening and acid thins it, so add acid late or use extra starch.',
      'Predict from the chemistry first, then change the cheapest thing.',
    ],
    words: [
      { term: "baker's percent", means: 'an ingredient\'s weight as a percent of the flour weight, with flour at 100%' },
      { term: 'hydration', means: 'water as a percent of the flour weight in a dough' },
      { term: 'control', means: 'the plain version you compare every change against' },
      { term: 'compensate', means: 'change a second thing to make up for what the first change took away' },
    ],
    homework: {
      deed: "Write one recipe in baker's percent in a spreadsheet",
      how: "1) Pick a recipe you make: bread, pancakes, cookies or muffins. 2) Weigh each ingredient on a kitchen scale, or convert cups using a labeled weight chart. 3) In Google Sheets or Excel, put ingredient names in column A and grams in column B. 4) In column C, divide each cell in B by the flour cell, and format as percent. 5) Save it as your recipe sheet. You will use it in the project.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'food202-6',
    title: 'Practice: proteins, heat and browning on real food',
    minutes: 13,
    goals: [
      'Convert and check cooking temperatures',
      'Blend flours to reach a target protein level',
      'Explain what a dry surface and alkaline conditions do to browning',
    ],
    steps: [
      {
        say: 'Today is practice with proteins. We will do temperature math, flour math, and a hands-on look at browning. Pencils out.',
        board: {
          title: 'Practice: proteins and heat',
          lines: [
            '°C = (°F − 32) × 5 ÷ 9',
            'Whites start to set near 140°F (60°C), yolks near 150°F (65°C)',
            'Poultry is safe at 165°F (74°C) in the thickest part',
            'Browning needs a dry surface above about 300°F',
          ],
        },
      },
      { say: 'Recipes from other countries and every lab thermometer use Celsius, so you must switch easily. Subtract 32, multiply by five, divide by nine.' },
      {
        say: 'Worked case: a custard cook wants 170°F. Subtract 32 to get 138, multiply by five for 690, divide by nine, and you get about 76.7°C.',
        board: {
          title: 'Worked case: °F to °C',
          lines: [
            '170°F − 32 = 138',
            '138 × 5 = 690',
            '690 ÷ 9 = 76.7°C',
            'Check: ice is 32°F = 0°C, boiling is 212°F = 100°C',
          ],
        },
      },
      {
        solve: {
          title: 'Safe poultry temperature in Celsius',
          prompt: 'The U.S. safe temperature for poultry is 165°F. What is that in °C? Use °C = (°F − 32) × 5 ÷ 9 and give one decimal.',
          answer: 73.9,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            '165 minus 32 is 133.',
            '133 × 5 = 665, and 665 ÷ 9 is the answer.',
          ],
          solution: '165 − 32 = 133. 133 × 5 = 665. 665 ÷ 9 = 73.9°C, usually rounded to 74°C.',
          after: 'Good. Every thermometer should be checked in ice water first: it should read 32°F, or 0°C.',
        },
      },
      { say: 'A thermometer that reads 3 degrees high lets you serve undercooked food. Test it in ice water and fix or replace it before you trust any number.' },
      {
        check: {
          ask: 'You dip a probe in a glass of ice and water, stirred well. It reads 35°F. What should you do?',
          replies: ['Trust it, since 3 degrees is close', 'Add 3 to every reading', 'Calibrate it or replace it, and subtract 3 until then', 'Use it only for baking'],
          right: 2,
          why: 'Ice water is 32°F. A probe that reads 35 is 3 degrees high, so real food is 3 degrees cooler than it says. Correct or replace it.',
        },
      },
      {
        say: 'Now flour. Protein in flour is what becomes gluten. Bread flour runs about 12 percent protein, cake flour about 8. Bakers blend to hit a target.',
        board: {
          title: 'Blending flours by protein',
          lines: [
            'Protein % = grams of protein ÷ grams of flour × 100',
            '300 g at 12% has 36 g of protein',
            '200 g at 8% has 16 g of protein',
            'Blend: 52 g ÷ 500 g = 10.4%',
          ],
        },
      },
      { say: 'Protein level sets the bake: high-protein flour for chewy bread, low-protein flour for a tender cake. That is why a recipe names its flour.' },
      { say: 'Notice the trap: you cannot just average 12 and 8 and call it 10. The blend leans toward whichever flour you used more of.' },
      {
        solve: {
          title: 'A blended flour',
          prompt: 'A baker blends 400 g of flour at 12% protein with 100 g of flour at 8% protein. What is the protein of the blend, in percent?',
          answer: 11.2,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Find the protein in grams in each flour: 400 × 0.12 and 100 × 0.08.',
            '48 g plus 8 g is 56 g of protein in 500 g of flour. Divide.',
          ],
          solution: '400 × 0.12 = 48 g. 100 × 0.08 = 8 g. Total 56 g in 500 g. 56 ÷ 500 = 0.112, or 11.2%.',
          after: 'A weighted average. The bigger share pulls the answer toward itself.',
        },
      },
      {
        say: 'Now the hands-on part. Why does wet food steam gray while dry food browns? You have the pieces to answer. Let us watch it happen.',
        board: {
          title: 'Why food browns or steams',
          lines: [
            'Water on the surface holds it near 212°F (100°C)',
            'Maillard browning needs a dry surface above about 300°F',
            'A crowded pan traps steam, so food stews',
            'Alkaline conditions speed browning',
          ],
        },
      },
      {
        lab: {
          title: 'Browning: wet against dry',
          at: 0,
          intro: 'Come to the demonstration table. Three pans on the burners, a tray of sliced mushrooms and onions, and a small box of baking soda.',
          steps: [
            {
              do: 'Cook wet mushrooms in a crowded pan',
              see: 'Liquid pools in the pan. The mushrooms simmer and turn gray-beige. The surface stays near 212°F as long as water is leaving.',
            },
            {
              do: 'Cook dry mushrooms in a spread-out single layer',
              see: 'The water cooks off fast. Then the pan climbs well past 300°F, and the mushrooms brown deeply with a roasted smell.',
            },
            {
              do: 'Add a pinch of baking soda to cooking onions',
              ask: 'The onions with soda brown much faster. Why?',
              replies: ['Baking soda is a sugar', 'Alkaline conditions speed the Maillard reaction', 'The soda cools the pan'],
              right: 1,
              why: 'Maillard browning runs faster at a higher pH. Pretzels get a lye or soda bath for the same reason. Too much soda gives a soapy taste and mush.',
            },
            {
              do: 'Taste the soda onions beside the plain ones',
              see: 'The soda onions are darker and softer, and slightly bitter. A tiny pinch helped. A big one would ruin them.',
            },
          ],
          record: 'In your own words: what must happen to the water on a surface before food can really brown?',
          after: 'Dry the surface, give it space and heat, and the chemistry does the rest.',
        },
      },
      { say: 'So the rule is dry, spaced out and hot. Sear first, braise after, and keep the skin above the liquid if you want it crisp.' },
      {
        check: {
          ask: 'A cook pours canned beef stock over seared chicken thighs in a hot pan and the skin goes pale and soft. Why?',
          replies: ['The skin has too much protein', 'Liquid keeps the surface near 212°F, so browning stops', 'Stock is too acidic to brown', 'Chicken needs baking soda'],
          right: 1,
          why: 'Boiling liquid holds the surface near 212°F. Browning needs a dry surface well above that. Sear first, then braise with the skin above the liquid.',
        },
      },
      {
        say: 'One more protein trap: enzymes. Fresh kiwi, papaya, pineapple and ginger all hold enzymes that cut protein.',
        board: {
          title: 'Enzymes in fresh fruit',
          lines: [
            'Fresh pineapple, kiwi, papaya and ginger cut protein',
            'They stop gelatin from setting and tenderize meat',
            'Heat kills them, so canned fruit is safe in gelatin',
            'A short marinade tenderizes; a long one turns mushy',
          ],
        },
      },
      { say: 'A short marinade in fresh papaya makes meat tender. A long one turns the outside to mush. Canned fruit was heated, so its enzymes are already dead.' },
      {
        explain: {
          ask: 'In your own words: how would you get a good brown crust on a steak, and what would you avoid?',
          look: ['dry', 'heat', 'surface', 'water'],
          model: 'Pat the steak dry, use a very hot pan with room around it, and do not crowd. Avoid a wet surface or a crowded pan, since steam holds it near 212°F and it turns gray instead of browning.',
        },
      },
      { say: 'Keep your thermometer check in a notebook. Every cook who works in a licensed kitchen is expected to do the same, and so will your project.' },
      { pause: PAUSE },
    ],
    recap: [
      'Convert with °C = (°F − 32) × 5 ÷ 9, and always check a thermometer in ice water.',
      'Blended flour protein is a weighted average by weight, not a simple average of the percents.',
      'Browning needs a dry surface well above 212°F, and a little alkali speeds it up.',
      'Fresh fruit enzymes cut protein, so they spoil gelatin and over-tenderize meat; heated fruit has lost them.',
    ],
    words: [
      { term: 'weighted average', means: 'an average where each part counts in proportion to how much of it there is' },
      { term: 'calibrate', means: 'check or adjust an instrument against a known value, like ice water at 32°F' },
      { term: 'alkaline', means: 'above pH 7, the opposite of acidic' },
      { term: 'marinade', means: 'a liquid a food soaks in to add flavor or change texture' },
    ],
    homework: {
      deed: 'Calibrate your thermometer and compare a wet and dry sear',
      how: "1) Fill a glass with ice, add cold water, stir for a minute. 2) Put your probe or instant-read thermometer in without touching the glass, and write down the reading. It should be 32°F or 0°C; if not, note the error (many have a calibration nut or button). 3) Fry two slices of mushroom or onion: one patted dry and spread out, one crowded in a damp pan. 4) Take a phone photo of both and write two lines on what you saw.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'food202-7',
    title: 'Practice: fats, emulsions and storage problems',
    minutes: 13,
    goals: [
      'Work calories from grams of fat, carbohydrate and protein',
      'Fix a broken emulsion and say why the fix works',
      'Reason about how storage temperature changes rancidity',
    ],
    steps: [
      {
        say: 'Today is practice with fats: a calorie problem, an emulsion that has gone wrong, and a storage problem. Real kitchens face all three every week.',
        board: {
          title: 'Practice: fats and storage',
          lines: [
            'Calories: fat 9 · carbohydrate 4 · protein 4 per gram',
            'A broken emulsion: oil and water have separated',
            'Fix: a fresh emulsifier, then add the broken mix slowly',
            'Warmer storage speeds up oxidation, often a lot',
          ],
        },
      },
      { say: 'Start with calories. Label makers use rounded factors: 9 calories per gram of fat, and 4 per gram of carbohydrate or protein.' },
      {
        say: 'Worked case: a bar has 10 grams of fat, 28 of carbohydrate and 6 of protein. That is 90, plus 112, plus 24, which makes 226 calories.',
        board: {
          title: 'Worked case: calories in a bar',
          lines: [
            'Fat: 10 g × 9 = 90',
            'Carbohydrate: 28 g × 4 = 112',
            'Protein: 6 g × 4 = 24',
            'Total: 90 + 112 + 24 = 226 calories',
          ],
        },
      },
      {
        solve: {
          title: 'Calories in a granola bar',
          prompt: 'A bar has 12 g of fat, 20 g of carbohydrate and 5 g of protein. Using 9, 4 and 4 calories per gram, how many calories does it have?',
          answer: 208,
          tolerance: 1,
          unit: 'calories',
          hints: [
            'Fat first: 12 × 9. Then carbohydrate and protein at 4 each.',
            '108 + 80 + 20 is the total.',
          ],
          solution: 'Fat: 12 × 9 = 108. Carbohydrate: 20 × 4 = 80. Protein: 5 × 4 = 20. Total: 108 + 80 + 20 = 208 calories.',
          after: 'Right. Labels round, so a lab sum can land a few calories from the printed number.',
        },
      },
      { say: 'Fat is the densest source of energy in food, over twice a gram of starch or protein. That is why a little oil changes a recipe so much.' },
      { say: 'Reading a label like a lab tech means doing this sum yourself. If your total is far from the printed one, either you or the label has an error.' },
      {
        check: {
          ask: 'Two crackers weigh the same. One is 30% fat, the other 10% fat, and the rest of both is mostly starch. Which has more calories?',
          replies: ['The 30% fat cracker, since a gram of fat has over twice the calories', 'They match, since they weigh the same', 'The 10% fat cracker, since starch is denser', 'It cannot be told without the protein'],
          right: 0,
          why: 'Fat gives 9 calories a gram and starch about 4. Swapping starch for fat at the same weight raises the calories, though by far less than nine times.',
        },
      },
      { say: 'Now the emulsion that goes wrong. You are whisking a vinaigrette or mayonnaise and, suddenly, it looks curdled. You added the oil too fast.' },
      {
        say: 'The emulsifier can only coat so many droplets at a time. Too much oil too quickly leaves droplets bare, and they merge and break the emulsion.',
        board: {
          title: 'Rescuing a broken emulsion',
          lines: [
            'Cause: oil added too fast, or too cold, or too much',
            'Start fresh: a new yolk, or a spoon of mustard, in a clean bowl',
            'Whisk the broken mix in a few drops at a time',
            'Once it holds, the rest can go in faster',
          ],
        },
      },
      {
        lab: {
          title: 'Rescuing a broken mayonnaise',
          at: 0,
          intro: 'Come to the demonstration table. A bowl of broken mayonnaise, a fresh yolk, a whisk, and a small jar of mustard.',
          steps: [
            {
              do: 'Look at the broken mayonnaise',
              see: 'Oily puddles float on a thin yellow paste. It looks curdled and slick. Whisking harder only makes it worse.',
            },
            {
              do: 'Drip the broken mix into a fresh yolk',
              see: 'The first few drops disappear into the yolk and the whisk stays smooth. The yolk\'s lecithin is coating each new droplet.',
            },
            {
              do: 'Keep adding the rest in a thin stream',
              ask: 'Halfway through, the mixture thickens. What changed?',
              replies: ['Many tiny coated droplets now crowd together', 'The oil is cooking', 'The yolk dissolved the oil'],
              right: 0,
              why: 'A true emulsion is millions of tiny droplets packed close, each wrapped in emulsifier. Packed together they feel thick, like cream, though nothing set.',
            },
            {
              do: 'Taste and adjust with a little lemon and salt',
              see: 'It tastes bright and rich. A drop of acid or water at the end loosens it slightly. Once made, keep it refrigerated.',
            },
          ],
          record: 'In your own words: why does restarting with a fresh yolk fix the mayonnaise?',
          after: 'You did not fix the broken one. You gave it a new emulsifier to join. Same trick for a split sauce.',
        },
      },
      { say: 'Fat also carries flavor. Many flavor molecules dissolve in fat and not in water, so low-fat foods often taste thinner than the full version.' },
      { say: 'Mustard helps for the same reason as yolk. It holds natural gums that coat droplets, which is why so many dressings start with a spoonful.' },
      { say: 'Raw egg yolk carries a small risk of salmonella. Use pasteurized eggs for any mayonnaise or dressing you serve to others, or buy the commercial kind.' },
      {
        say: 'Last, storage. Oxidation speeds up with heat. As a rule of thumb for this problem, take the rate as doubling for every 10°C of warming.',
        board: {
          title: 'Storage and oxidation',
          lines: [
            'Warmer: faster. Rough rule: double the rate per 10°C',
            'Light speeds it too: keep oils in the dark',
            'Air in a half-empty bottle gives oxygen to react',
            'Buy small, close tightly, store cool',
          ],
        },
      },
      { say: 'A rule of thumb is a tool for estimating, never a date to print on a label. Real shelf life is measured, and we will meet that on the job.' },
      {
        solve: {
          title: 'A cooler cupboard',
          prompt: 'Rule of thumb: oxidation rate doubles for every 10°C of warming. A snack goes off in 60 days at 30°C. How many days would it last at 20°C?',
          answer: 120,
          tolerance: 2,
          unit: 'days',
          hints: [
            '20°C is 10°C cooler, so the rate is cut in half.',
            'Half the rate means twice as long.',
          ],
          solution: '10°C cooler halves the rate, so the time doubles: 60 × 2 = 120 days. Real fats vary, so this is an estimate, never a promise.',
          after: 'A cool cupboard really is the cheapest preservative in the building.',
        },
      },
      {
        check: {
          ask: 'A nut-oil dressing is kept on a sunny shelf by the stove. What are the three biggest faults?',
          replies: ['Too much salt, too little vinegar, too small a jar', 'Heat, light and oxygen from an often-opened bottle', 'Wood, glass and plastic nearby', 'Humidity, noise and dust'],
          right: 1,
          why: 'Heat, light and oxygen are the three drivers of rancidity. Keep oils cool, dark and tightly closed, and buy only what you will use soon.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a vinaigrette split if you pour all the oil in at once?',
          look: ['emulsifier', 'droplets', 'coat', 'oil'],
          model: 'The emulsifier can only wrap a limited number of droplets at a time. Pour in too much oil at once and some droplets are left uncoated, so they merge and the oil and water separate.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Calories come from grams: 9 per gram of fat and 4 per gram of carbohydrate or protein.',
      'A broken emulsion is rescued by dripping it into a fresh emulsifier, not by whisking harder.',
      'Heat, light and oxygen drive rancidity, and cooler storage slows it, as a rule of thumb about half the speed per 10°C.',
      'Use pasteurized eggs for any raw-egg dressing you serve.',
    ],
    words: [
      { term: 'lecithin', means: 'the emulsifier in egg yolk that coats oil droplets' },
      { term: 'rule of thumb', means: 'a rough guide that is useful for estimates but not exact' },
      { term: 'pasteurized', means: 'heated enough to kill germs without cooking the food' },
      { term: 'oxidation', means: 'oxygen slowly damaging a food, as in rancid fat' },
    ],
    homework: {
      deed: 'Make a vinaigrette, break it, and rescue it',
      how: "1) Whisk 1 tablespoon vinegar, 1 teaspoon mustard and a pinch of salt in a bowl. 2) Pour in 3 tablespoons of oil all at once and whisk. Notice what happens, then let it sit for ten minutes. 3) In a clean bowl, start a fresh teaspoon of mustard and whisk the split dressing into it a little at a time. 4) Photograph both and write down how long each one held together before it separated.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'food202-8',
    title: 'Practice: getting trustworthy numbers from the lab',
    minutes: 13,
    goals: [
      'Calculate moisture from tared weights',
      'Calculate titratable acidity from a titration',
      'Judge repeat readings and spot a bad one',
    ],
    steps: [
      {
        say: 'A measurement is only useful if you can trust it. Today is practice in getting numbers worth trusting, and in catching the ones that are not.',
        board: {
          title: 'Practice: trustworthy numbers',
          lines: [
            'Moisture: (wet − dry) ÷ wet × 100, minus the dish',
            'TA: mL base × molarity × 64.04 for citric acid',
            'Run duplicates or triplicates, then average them',
            'Each pH unit is a tenfold change in acidity',
          ],
        },
      },
      { say: 'Start with moisture. In the oven method the sample sits in a dish, and the dish weighs something too. Forgetting the dish is the number one error.' },
      {
        say: 'Worked case. Empty dish 12.350 g. Dish and wet sample 17.350 g, so the sample is 5.000 g. After drying, the dish and sample weigh 17.150 g.',
        board: {
          title: 'Worked case: moisture with a dish',
          lines: [
            'Sample = 17.350 − 12.350 = 5.000 g',
            'Water lost = 17.350 − 17.150 = 0.200 g',
            'Moisture = 0.200 ÷ 5.000 = 0.04',
            'So 4.0% moisture',
          ],
        },
      },
      { say: 'Round only at the end. If you round each step you pile up small errors, and your final number drifts away from the truth.' },
      { say: 'Each weighing needs a balance that reads to the milligram, and a dish that goes in a desiccator to cool. A warm dish drifts as it takes up moisture.' },
      {
        solve: {
          title: 'Moisture with a dish',
          prompt: 'An empty dish weighs 14.200 g. With a wet sample it weighs 19.200 g. After drying to constant weight it weighs 18.900 g. What is the sample\'s moisture, in percent?',
          answer: 6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The wet sample is 19.200 − 14.200. The water lost is 19.200 − 18.900.',
            'Water lost 0.300 g, wet sample 5.000 g. Divide and multiply by 100.',
          ],
          solution: 'Wet sample = 19.200 − 14.200 = 5.000 g. Water lost = 19.200 − 18.900 = 0.300 g. 0.300 ÷ 5.000 = 0.06, so 6.0% moisture.',
          after: 'Right. If you had divided by the dish-included weight you would have got about 1.6, and a very wrong report.',
        },
      },
      {
        check: {
          ask: 'A tech weighs the dish plus sample, dries it, and divides the loss by the dish-plus-sample weight. What happens to the moisture reported?',
          replies: ['It comes out too high', 'It comes out too low', 'It is exactly right', 'It depends on the oven'],
          right: 1,
          why: 'Dividing by a bigger number than the real sample weight shrinks the answer. Always subtract the empty dish first to find the sample weight.',
        },
      },
      {
        say: 'Now acidity on your own. Same method as unit one: mL of base times molarity gives millimoles, and times 64.04 gives milligrams of citric acid.',
        board: {
          title: 'Acidity steps',
          lines: [
            'mmol of base = mL used × molarity',
            'mg of citric acid = mmol × 64.04',
            'Divide by the sample volume in mL',
            'Multiply by 100 for per 100 mL, then ÷ 1000 for grams',
          ],
        },
      },
      { say: 'Labs also set a rule for how close duplicates must be, such as within 0.2 points of moisture. Know your method\'s rule before you start.' },
      { say: 'Write each step on its own line. Most mistakes in titration math are a dropped factor of ten, and you only find it by looking at the steps.' },
      {
        solve: {
          title: 'Acidity of a lemonade',
          prompt: '10.0 mL of a lemonade is titrated with 0.100 M NaOH and takes 7.8 mL to reach pH 8.2. Treat the acid as citric (64.04 mg per mmol of NaOH). What is the acidity in g of citric acid per 100 mL?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'g per 100 mL',
          hints: [
            'mmol of base = 7.8 mL × 0.100 = 0.78 mmol.',
            '0.78 × 64.04 = 49.95 mg in 10 mL. Scale to 100 mL and convert to grams.',
          ],
          solution: '7.8 × 0.100 = 0.78 mmol. 0.78 × 64.04 = 49.95 mg of acid in 10.0 mL, which is 499.5 mg in 100 mL, or about 0.50 g.',
          after: 'Good. Half a gram in a hundred milliliters is on the tart side of a lemonade.',
        },
      },
      {
        say: 'Now trust. A single reading can be wrong for many reasons. Labs repeat a measurement and look at how close the repeats are.',
        board: {
          title: 'Repeats, mean and range',
          lines: [
            'Mean = sum of readings ÷ number of readings',
            'Range = highest − lowest',
            'Small range: the method is repeatable',
            'One odd reading: look for a cause, do not just drop it',
          ],
        },
      },
      {
        lab: {
          title: 'Three readings, one odd one',
          at: 1,
          intro: 'Come to the canning bench. Joon has a pH meter, two buffers, and a jar of tomato sauce. Let us read the same sauce three times.',
          steps: [
            {
              do: 'Calibrate on the pH 4.00 and 7.00 buffers',
              see: 'The meter reads 4.01 and 7.00 on the buffers and accepts both. Joon writes the check in the calibration log with the time.',
            },
            {
              do: 'Read the sauce, rinsing the probe between readings',
              see: 'Three readings come back: 4.18, 4.20 and 4.19. The range is only 0.02, so the method is repeatable.',
            },
            {
              do: 'Read once more without rinsing the probe',
              ask: 'This reading is 4.33. The sauce did not change. What most likely went wrong?',
              replies: ['Leftover buffer on the probe mixed in', 'The sauce got more acidic', 'The meter ran out of battery'],
              right: 0,
              why: 'Residue on an unrinsed probe contaminates the next sample. Rinse with distilled water and blot gently, and the readings agree again.',
            },
            {
              do: 'Rinse, blot and read again',
              see: 'It reads 4.19 again. Joon records the odd reading as a probe-rinse error and does not use it in the mean.',
            },
          ],
          record: 'In your own words: why did Joon write down the bad reading instead of deleting it?',
          after: 'Honest notes are the difference between data and wishful thinking.',
        },
      },
      {
        check: {
          ask: 'A juice has pH 3.0 and another has pH 5.0. How much more hydrogen-ion concentration does the first have?',
          replies: ['2 times', '20 times', '100 times', '1,000 times'],
          right: 2,
          why: 'Each pH unit is a tenfold change. Two units means 10 × 10, or 100 times. Never treat the scale as if it were a plain ruler.',
        },
      },
      { say: 'Always write the date, the sample, the method, the reading, the units and your initials. A number alone can never be checked later.' },
      { say: 'Ask whether a number is believable, too. A cracker at 40 percent moisture or a juice at pH 9 is far more likely a slip than a discovery.' },
      { say: 'When two readings of one sample disagree by more than the method allows, you repeat it. You do not pick the one you like.' },
      {
        note: {
          prompt: 'Write the steps you would follow to get a trustworthy moisture or pH number at home, including how you would catch a bad reading.',
          example: 'Weigh the dish first. Duplicate the sample. If the two differ by more than 0.3%, repeat.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Subtract the empty dish before computing moisture, then divide the water lost by the wet sample weight.',
      'Titratable acidity is mL of base × molarity × 64.04 for citric acid, scaled to 100 mL.',
      'Repeat readings; a small range means the method is repeatable, and an odd one needs a cause.',
      'Write down every reading with date, sample, units and initials, including the bad ones.',
    ],
    words: [
      { term: 'tare', means: 'to subtract the weight of the container so only the sample counts' },
      { term: 'replicate', means: 'a repeat measurement of the same sample' },
      { term: 'mean', means: 'the average of a set of readings' },
      { term: 'range', means: 'the gap between the highest and lowest reading' },
      { term: 'calibration log', means: 'the written record that an instrument was checked before use' },
    ],
    homework: {
      deed: 'Take three readings of one thing and log the mean and range',
      how: "1) Pick a measurement you can repeat at home: weigh the same apple on a kitchen scale three times, or time how long a pot takes to boil three days. 2) For a food reading, use pH test strips (a few dollars) on one drink, three strips. 3) In a spreadsheet, put the readings in a row and use =AVERAGE and =MAX()-MIN() for the mean and range. 4) Write one line on whether you trust the number and why.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'food202-9',
    title: 'On the job: cutting the sugar in a cookie',
    minutes: 14,
    goals: [
      'Set up a formula sheet that compares trials in baker\'s percent',
      'Plan and read a blind bench trial of a recipe change',
      'Write a one-page memo that gives a recommendation',
    ],
    steps: [
      {
        say: 'Unit three is the job. A product developer at a cookie company gets an email: "Can we cut the sugar in our chocolate chip cookie by 25 percent?"',
        board: {
          title: 'Unit 3 · On the Job: the sugar cut',
          lines: [
            'The ask: 25% less sugar, still the same cookie',
            'Tool: a formula sheet in Google Sheets or Excel',
            'Method: change one thing, test, write it down',
            'Result: a short memo with data and a recommendation',
          ],
        },
      },
      { say: 'Her first move is a question, not a mixer. What does "the same cookie" mean: taste, spread, color, softness, shelf life? Those become her targets.' },
      {
        say: 'Next she opens the formula sheet. One row per ingredient, grams beside baker\'s percent, and one column for each trial she will bake.',
        board: {
          title: 'The formula sheet',
          lines: [
            'One row an ingredient; one column a trial: A, B, C',
            "Grams and baker's percent side by side",
            'Percent cells use a formula, such as =B3/B$2',
            'Date and version on every copy',
          ],
        },
      },
      { say: 'Keep every trial, even the failures. The cookie that did not work tells the next developer what not to repeat.' },
      { say: 'Let the sheet do the arithmetic. A percent typed by hand can hide a typo for months, while a formula changes the moment a gram changes.' },
      {
        solve: {
          title: 'The control formula',
          prompt: 'The control batch uses 4.0 kg of flour and 2.0 kg of sugar. Trial B cuts the sugar by 25%. What is the sugar as a percent of the flour in trial B?',
          answer: 37.5,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'A 25% cut leaves 75% of 2.0 kg.',
            '1.5 kg of sugar over 4.0 kg of flour.',
          ],
          solution: '2.0 × 0.75 = 1.5 kg of sugar. 1.5 ÷ 4.0 = 0.375, which is 37.5% of the flour.',
          after: 'Control was 50 percent, so the sheet shows B at 37.5. Same cut, two ways of saying it.',
        },
      },
      { say: 'The sheet also keeps the story. Months later, when someone asks why the recipe says 37.5 percent, the answer is in the column and the memo.' },
      { say: 'Now chemistry predicts the trouble. From unit one, less sugar means less water held, less browning, less spread and a shorter shelf life.' },
      {
        say: 'So she plans trials, each changing one thing, and always bakes the control again on the same day so ovens and doughs match.',
        board: {
          title: 'The trial plan',
          lines: [
            'A: the current cookie (the control)',
            'B: sugar −25%, nothing else changed',
            'C: sugar −25% plus a little more water',
            'Bake all on one day, one oven, one tray type',
          ],
        },
      },
      {
        lab: {
          title: 'The cookie bench trial',
          at: 2,
          intro: 'Come to the tasting table. Beatriz is helping. Three plates of cookies and a score sheet are ready, and the plates carry codes, not names.',
          steps: [
            {
              do: 'Measure the width of five cookies from each plate',
              see: 'A averages 7.4 cm. B averages 6.6 cm and is taller. C averages 7.0 cm. Less sugar means less spread, just as predicted.',
            },
            {
              do: 'Compare the color against a photo of the control',
              see: 'B is clearly paler than A. C is a little darker than B. The browning chemistry from unit one shows up on the plate.',
            },
            {
              do: 'Hand out coded plates to tasters',
              ask: 'The plates are labeled 417, 902 and 238, in random order. Why not label them A, B and C?',
              replies: ['Codes keep labels and expectations from swaying the scores', 'Codes are easier to print', 'Tasters like numbers more'],
              right: 0,
              why: 'If tasters know which cookie is the "low sugar" one, they judge it by its label. Random codes make the test blind, so the scores are honest.',
            },
            {
              do: 'Read the tally of scores on the nine-point scale',
              see: 'Averages from ten tasters: A 7.1, B 5.9, C 6.8. Most tasters found B dry. C is close to the control.',
            },
          ],
          record: 'In your own words: what did the developer learn from the width, the color and the scores together?',
          after: 'Measurements told her why. Tasters told her whether it matters. A good test needs both.',
        },
      },
      {
        check: {
          ask: 'Trial B is paler and drier than the control. The developer wants to fix it. What is the best next move?',
          replies: ['Change the flour, the fat and the baking time all at once', 'Change one thing at a time, and re-test against the control', 'Skip testing and ask a manager to decide', 'Bake it longer until it browns'],
          right: 1,
          why: 'If you change several things together, you cannot tell which one helped. Change one, test, and compare with the control baked on the same day.',
        },
      },
      { say: 'Tasting is data too. Ten tasters is a small test, good for deciding what to try next, not for proving that customers will like it.' },
      { say: 'Words on a package are regulated. In the U.S., "reduced sugar" means at least 25 percent less than the regular product. Check before printing it.' },
      { say: 'Label numbers come from the formula or from lab tests. So the formula sheet is not a kitchen scrap. It is a record the company must keep right.' },
      {
        say: 'Last, the result must be told. A memo to a manager is one page: the question, what you changed, the data, and a recommendation. Lead with the answer.',
        board: {
          title: 'A one-page memo',
          lines: [
            'Subject: Sugar −25%: results and recommendation',
            'Answer first: "Trial C is close to the control."',
            'Method in two lines, then a small table',
            'Next step and what you need from the reader',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line suits a manager who has two minutes?',
          replies: ['We have tested many things and learned a lot.', 'Trial C scored 6.8 against the control\'s 7.1. I recommend a larger tasting.', 'First I opened the spreadsheet and set up my columns.', 'The dough looked different in each pan.'],
          right: 1,
          why: 'A busy reader needs the answer and one number right away. Details follow for anyone who wants them, not before.',
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences of a memo reporting trial B, with one number from the bench trial.',
          example: 'Trial B, with 25% less sugar, scored 5.9 against the control\'s 7.1. Tasters found it dry and pale.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start with what "the same product" means, then plan trials that change one thing against a control.',
      "A formula sheet with baker's percent formulas compares trials and stays honest.",
      'Blind, coded tasting plus measurements show both why a change works and whether tasters care.',
      'Lead a memo with the answer and a number, and check label claims with a regulatory person.',
    ],
    words: [
      { term: 'formula sheet', means: 'a spreadsheet of a recipe in grams and percent, one column a trial' },
      { term: 'bench trial', means: 'a small test of a recipe change made in a kitchen or lab' },
      { term: 'blind test', means: 'tasting where the taster does not know which sample is which' },
      { term: 'regulatory', means: 'dealing with the laws and rules that govern food labels and claims' },
    ],
    homework: {
      deed: 'Plan a one-ingredient change on a sheet and write a mock memo',
      how: "1) Open the recipe sheet you made earlier, or make one in Google Sheets for a cookie or muffin recipe. 2) Add two columns for trials: B changes one ingredient by 25%, C changes it by 25% with one tweak. 3) Use formulas for the baker's percent in each column. 4) Write the first three sentences of a memo to an imaginary manager recommending a trial. 5) Save both as a PDF or a link.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'food202-10',
    title: 'On the job: a quality lab\'s morning checks',
    minutes: 14,
    goals: [
      'Follow a start-of-shift pH and Brix routine',
      'Compare readings against a spec and decide what to do',
      'Write a log entry another person can trust',
    ],
    steps: [
      {
        say: 'Meet a quality technician at a juice plant. Before the first tank of apple juice, she checks her instruments. Every number she reports starts there.',
        board: {
          title: 'On the Job: the lab\'s morning',
          lines: [
            'Calibrate the pH meter before the first sample',
            'Read Brix with a zeroed refractometer',
            'Compare to the spec, then record',
            'Out of spec: hold the lot and tell a supervisor',
          ],
        },
      },
      { say: 'A spec is a written range a product must meet. This plant\'s apple juice must read 11.5 to 12.5 Brix and pH 3.4 to 3.8, limits made up for our lesson.' },
      {
        say: 'The documents matter as much as the instruments. Labs keep a calibration log, a batch record, a spec sheet, and a certificate of analysis.',
        board: {
          title: 'The paper trail',
          lines: [
            'Calibration log: buffers used, readings, initials',
            'Batch record: lot number, time, every reading',
            'Spec sheet: the limits each product must meet',
            'Certificate of analysis (COA): results sent with a lot',
          ],
        },
      },
      { say: 'Instruments are only as good as their care. Probes are stored wet in the right solution, never in distilled water, and buffers are discarded when old.' },
      { say: 'In the U.S., food plants follow good manufacturing practice rules, which expect records. The lab saying: if it is not written down, it did not happen.' },
      {
        solve: {
          title: 'Is the lot in spec?',
          prompt: 'The three Brix readings on one tank are 11.1, 11.4 and 11.3. What is the mean? Give one decimal. The spec is 11.5 to 12.5.',
          answer: 11.3,
          tolerance: 0.05,
          hints: [
            'Add the three readings, then divide by three.',
            '11.1 + 11.4 + 11.3 = 33.8, divided by 3.',
          ],
          solution: '11.1 + 11.4 + 11.3 = 33.8. 33.8 ÷ 3 = 11.27, or 11.3. That is below the 11.5 lower limit, so the tank is out of spec.',
          after: 'Right. The mean is below the limit, so this tank cannot simply be released.',
        },
      },
      { say: 'Many plants also keep a simple run chart in a spreadsheet: each reading is a dot in time order, so a slow drift shows before a lot fails.' },
      { say: 'What does she do with an out-of-spec tank? She does not adjust the number, and she does not retest until it passes. She follows the written steps.' },
      {
        say: 'The steps are standard: hold the lot with a tag, repeat on a fresh sample, tell the supervisor, and write all of it down.',
        board: {
          title: 'When a lot is out of spec',
          lines: [
            '1. Hold the lot: tag it, keep it apart',
            '2. Repeat on a fresh sample with a checked instrument',
            '3. Tell the supervisor, with the numbers',
            '4. Record everything, including the first reading',
          ],
        },
      },
      {
        lab: {
          title: 'The morning checks at the bench',
          at: 1,
          intro: 'Come to the canning bench. Joon has the meter, the buffers and a juice sample from tank 3. Run the routine in order.',
          steps: [
            {
              do: 'Calibrate on pH 4.00 and 7.00 buffers',
              see: 'The meter reads 4.02 and 6.99, within the plant\'s limit of 0.05. Joon initials the calibration log with the date and time.',
            },
            {
              do: 'Read the pH of the tank 3 sample',
              see: 'It reads 3.62, which sits comfortably inside the 3.4 to 3.8 spec.',
            },
            {
              do: 'Read the Brix of the same sample',
              ask: 'The refractometer reads 11.3 °Brix. The lower limit is 11.5. What is the next step?',
              replies: ['Release the tank, since it is close', 'Hold the tank, repeat on a fresh sample and tell the supervisor', 'Add a little sugar and release it', 'Re-read until it reads 11.5'],
              right: 1,
              why: 'Close is not in spec. Hold the lot, repeat with a fresh sample, and report. Never nudge a number or a product to fit the paper without approval.',
            },
            {
              do: 'Repeat on a fresh sample from the same tank',
              see: 'It reads 11.3 again. Joon fills in the hold tag and logs both readings with the time.',
            },
          ],
          record: 'In your own words: why did Joon log both Brix readings and not only the second?',
          after: 'A record that shows the full story lets anyone, even a year later, see what really happened.',
        },
      },
      {
        check: {
          ask: 'During calibration the meter reads 4.40 on the pH 4.00 buffer. What should the tech do before testing any sample?',
          replies: ['Test the samples and subtract 0.40 by hand', 'Check the buffer and probe, recalibrate, and log the problem', 'Skip the pH 4.00 buffer and use only 7.00', 'Test anyway and report the readings as they are'],
          right: 1,
          why: 'A probe that misreads a known buffer by 0.40 will misread samples too. Fix the cause, recalibrate, and write it down before any sample is read.',
        },
      },
      { say: 'One safety note. Canned foods that rely on acid for safety must stay at pH 4.6 or lower. Commercial ones follow FDA rules and a process authority.' },
      { say: 'The tech\'s last job is to tell someone. A short note to the supervisor says the lot, the reading, the spec and what was done, in two lines.' },
      {
        say: 'Her note follows a pattern, so the supervisor can read it at a glance.',
        board: {
          title: 'A two-line lab note',
          lines: [
            'Lot 3, tank 3, 7:40 AM: Brix 11.3 against spec 11.5 to 12.5',
            'Held and retested; same result. Supervisor told at 7:55',
          ],
        },
      },
      { say: 'A home recipe is not a license to sell. If you want to sell a canned or bottled acid food, you must work with a process authority and your state.' },
      {
        check: {
          ask: 'A hot sauce at pH 4.9 is sold in jars as shelf-stable. What is the problem?',
          replies: ['The taste is too sharp', 'It is above the pH 4.6 safety limit and needs review by a process authority', 'The jars are too small', 'Nothing, since hot sauce is spicy'],
          right: 1,
          why: 'Above pH 4.6 the botulism germ can grow in a sealed jar. A shelf-stable acid food needs a scheduled process reviewed by a process authority.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do labs write down a bad or out-of-spec reading instead of fixing it quietly?',
          look: ['record', 'honest', 'trust', 'hold'],
          model: 'A written record of every reading, including bad ones, lets others trust the data and find the real cause of a problem. Quietly changing numbers hides problems and can let unsafe or off-spec food leave the plant.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start a shift by calibrating the meter and zeroing the refractometer, and log both.',
      'Compare the mean of readings with the spec, and if it is out, hold the lot and tell a supervisor.',
      'Records are the product of a lab: date, sample, reading, units and initials, bad readings included.',
      'A shelf-stable acid food must stay at pH 4.6 or lower, reviewed by a process authority.',
    ],
    words: [
      { term: 'spec', means: 'a written range of values a product must meet' },
      { term: 'batch record', means: 'the paper or file that logs one production lot, its readings and its people' },
      { term: 'certificate of analysis', means: 'a document giving a lot\'s test results, sent to a customer' },
      { term: 'hold', means: 'to keep a lot apart until it is cleared or rejected' },
      { term: 'process authority', means: 'an expert who reviews the heat or acid process for a canned food' },
    ],
    homework: {
      deed: 'Log pH strip readings on five liquids in a spreadsheet',
      how: "1) Buy pH test strips (a few dollars online or at a brewing or pool store) or borrow some. 2) Test five liquids: water, milk, lemon juice, black coffee, and one of your choice. Use a fresh strip each time and read right away. 3) In Google Sheets, make columns for date, sample, reading and initials. 4) Add a note that strips read in steps, so the reading is approximate. 5) Save the sheet.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'food202-11',
    title: 'On the job: a rancid granola complaint',
    minutes: 14,
    goals: [
      'Tell stale from rancid and trace likely causes',
      'Run a simple investigation with a retained sample',
      'Answer a customer in writing, and know when to escalate',
    ],
    steps: [
      {
        say: 'A customer emails the granola company: "I opened a new bag and it smells like paint. Is it safe?" You work in quality. What now?',
        board: {
          title: 'On the Job: a complaint comes in',
          lines: [
            'Thank the customer and get the lot code and date',
            'Check records, then test the retained sample',
            'Find the cause, not just the answer',
            'Reply in writing and log the complaint',
          ],
        },
      },
      { say: 'Every bag carries a lot code and a best-by date. Those let you trace which batch it came from, what went in, and which retained samples you kept.' },
      {
        say: 'Chemistry gives suspects. A paint or crayon smell in nuts and oats usually means oxidized fat. Soft, chewy granola points to moisture instead.',
        board: {
          title: 'Rancid or stale?',
          lines: [
            'Rancid: oxidized fat; smells like paint or crayons',
            'Stale: lost crispness from moisture, or starch aging',
            'Fat oxidation is sped by heat, light and oxygen',
            'Nuts and seeds hold unsaturated fat: more at risk',
          ],
        },
      },
      { say: 'Customers are not lab techs. Ask what they noticed, when they opened it and how it was stored, and never tell them they did something wrong.' },
      { say: 'Two faults can look alike to a customer. Rancid is a chemical change in fat. Stale, in a crisp snack, is mostly water moving in.' },
      {
        lab: {
          title: 'Investigating the complaint',
          at: 0,
          intro: 'Come to the demonstration table. Three bags are laid out: the customer\'s return, a retained sample from the same lot, and a fresh bag.',
          steps: [
            {
              do: 'Check the lot code and the date on the return',
              see: 'It was made seven months ago and is within its best-by date. The lot was shipped to a warehouse in a hot region.',
            },
            {
              do: 'Smell the retained sample from the same lot',
              see: 'The retained sample, kept cool and dark, smells of toasted oats and honey. So the recipe is not the fault.',
            },
            {
              do: 'Smell the customer\'s return, then check its seal',
              ask: 'The return smells like paint, and its bag has a tiny pinhole. What is the likely cause?',
              replies: ['Oxygen got in through the pinhole, and warm shipping sped up oxidation', 'The oats were too dry', 'The honey crystallized', 'The customer cooked it'],
              right: 0,
              why: 'A pinhole lets oxygen reach the fat, and a hot warehouse speeds the reaction. The cool retained bag stayed fine, which points at packaging and storage.',
            },
            {
              do: 'Crunch a piece of the return beside a fresh-bag piece',
              see: 'The return is chewier than the fresh bag\'s granola, so it has also taken up water through the hole. Two faults, one cause: a leaky bag.',
            },
          ],
          record: 'In your own words: what evidence pointed to packaging instead of the recipe?',
          after: 'You compared a suspect with a sound sample of the same lot. That is how real investigations work.',
        },
      },
      { say: 'Always keep a few packages from every lot, stored the way a customer would. Without a retained sample you can only guess.' },
      { say: 'The numbers tell the water story. A cracker or granola picks up moisture from air, and it becomes softer even before it tastes off.' },
      {
        solve: {
          title: 'Water picked up by a snack',
          prompt: 'A 20.00 g sample starts at 3.0% moisture. After a week in an open bag it weighs 20.50 g, and the whole gain is water. What is its moisture now, in percent? Give one decimal.',
          answer: 5.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Start water: 3.0% of 20.00 g is 0.60 g. Add the 0.50 g gained.',
            '1.10 g of water in a 20.50 g sample. Divide and multiply by 100.',
          ],
          solution: 'Water at start: 0.03 × 20.00 = 0.60 g. After: 0.60 + 0.50 = 1.10 g in 20.50 g. 1.10 ÷ 20.50 = 0.0537, or about 5.4% moisture.',
          after: 'That jump from 3.0 to 5.4 is enough to turn a crisp bite chewy.',
        },
      },
      {
        say: 'Prevention is part of the chemistry. Companies slow oxidation with antioxidants and better packaging, and block water with barrier films.',
        board: {
          title: 'Slowing rancidity and staleness',
          lines: [
            'Antioxidants: mixed tocopherols (vitamin E), rosemary extract',
            'Packaging: oxygen barrier film, nitrogen flush',
            'Oxygen absorber packets: never to be eaten',
            'Cool, dark storage during shipping and in stores',
          ],
        },
      },
      {
        check: {
          ask: 'Which ingredient list is most at risk of going rancid fast in a warm warehouse?',
          replies: ['Rolled oats, salt and honey', 'Walnuts, flaxseed, oats and honey', 'Sugar and salt', 'Rice and water'],
          right: 1,
          why: 'Walnuts and flaxseed are rich in polyunsaturated fat, the type with many double bonds that oxygen attacks quickly. Oats and honey are far more stable.',
        },
      },
      {
        say: 'Now the reply. A good one is short and kind: thank them, say what you found and did, and offer a replacement. It never blames them.',
        board: {
          title: 'A complaint reply',
          lines: [
            'Thank and apologize for the bad experience',
            'What we found, in plain words',
            'What we are changing, and a replacement or refund',
            'No medical advice and no blame',
          ],
        },
      },
      { say: 'Log every complaint, even a small one. A spreadsheet row for lot, date and complaint reveals a pattern that one email never could.' },
      { say: 'Some complaints are different. An allergic reaction, an illness, or glass, metal or plastic in food is urgent. Tell your supervisor at once.' },
      {
        check: {
          ask: 'A customer writes that her child broke out in hives after a cookie with no nuts on the label. What do you do?',
          replies: ['Send a coupon and log it as a taste complaint', 'Escalate to the food safety lead now and keep retained samples', 'Tell her it is probably a coincidence', 'Wait a week to see if more arrive'],
          right: 1,
          why: 'A possible allergen problem can hurt others. Escalate immediately, hold retained samples for testing, and leave the diagnosis to proper people.',
        },
      },
      { say: 'One last point: never say a food is safe or unsafe by smell alone. Say what you found, and send safety questions to the right people.' },
      {
        note: {
          prompt: 'Write two sentences you would put in a reply to the granola customer: what you found and what you are doing about it.',
          example: 'We found a tiny hole in your bag that let oxygen in. We are replacing your bag and checking the seals on this lot.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Rancid is oxidized fat and smells like paint or crayons; stale is mostly moisture or starch aging.',
      'Trace a complaint with the lot code, then compare the return with a retained sample from the same lot.',
      'Antioxidants and barrier packaging slow oxidation; low moisture keeps crisp food crisp.',
      'Reply kindly in writing, and escalate allergy, illness and foreign material at once.',
    ],
    words: [
      { term: 'lot code', means: 'a printed code that tells which batch a package came from' },
      { term: 'retained sample', means: 'a package kept from each lot so problems can be investigated later' },
      { term: 'escalate', means: 'to pass a serious problem quickly to the person in charge' },
      { term: 'barrier film', means: 'packaging that keeps oxygen and moisture out' },
      { term: 'tocopherols', means: 'the natural forms of vitamin E, used as antioxidants' },
    ],
    homework: {
      deed: 'Run a two-sample smell and texture test and write a reply',
      how: "1) Find two packages of the same nut, seed or granola product: an old one that has been open a while and a new one. 2) Smell both and write down what you notice; feel a piece of each between your fingers, and taste a piece only if it smells fine. 3) Check each for an odor like paint or cardboard. 4) Write a four-line reply to an imaginary customer who complained about the old one, using the reply outline from the board. Do not eat anything that smells off. 5) Save your notes and reply.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'food202-12',
    title: 'On the job: troubleshooting a jam that will not set',
    minutes: 14,
    goals: [
      'Use measurements to find the cause of a failed batch',
      'Do a mass-balance calculation to plan a fix',
      'Write a short corrective action note',
    ],
    steps: [
      {
        say: 'Fourth case. A small business makes strawberry jam. Today a batch is still runny, hours after cooling. The owner calls you. Where do you begin?',
        board: {
          title: 'On the Job: a batch that failed',
          lines: [
            'Do not guess: list what could cause it',
            'Test the cheapest suspect first',
            'Fix, and check the fix with a measurement',
            'Write what happened and how to prevent it',
          ],
        },
      },
      { say: 'A jam sets because of a gel. Pectin builds a network, but only with enough sugar to pull water away and enough acid to switch it on.' },
      {
        say: 'Good jam needs all three together, and a missing one fails the batch. Here are the targets bakers and canners use.',
        board: {
          title: 'What makes jam set',
          lines: [
            'Pectin: enough of it, from fruit or added',
            'Sugar: about 65 °Brix at the end',
            'Acid: about pH 3.0 to 3.4',
            'Heat: boil long enough to reach the Brix',
          ],
        },
      },
      { say: 'Troubleshooting has a method. List the causes, one per need plus heat, and measure what you can before you change anything.' },
      {
        lab: {
          title: 'Diagnosing the runny jam',
          at: 1,
          intro: 'Come to the canning bench. Joon has a jar of the runny jam, a refractometer, the pH meter and the owner\'s batch record.',
          steps: [
            {
              do: 'Read the batch record',
              see: 'It lists strawberries, sugar, and no added pectin. The boil time was written as "until it looked thick", with no temperature or Brix.',
            },
            {
              do: 'Read the jam with the refractometer',
              see: 'It reads 58 °Brix. That is below the 65 target, so there is too much water left for the gel to form.',
            },
            {
              do: 'Read the pH of the jam',
              ask: 'The pH is 3.9. Strawberries are low in pectin and only moderately acidic. What does this reading tell you?',
              replies: ['The acid is too weak for a good gel', 'The jam is too acidic', 'pH has nothing to do with setting'],
              right: 0,
              why: 'Pectin gels best near pH 3.0 to 3.4. At 3.9 the acid is too weak. A measured amount of lemon juice, with added pectin, is the usual fix.',
            },
            {
              do: 'List the causes with the evidence beside each',
              see: 'Two causes have evidence: Brix too low and pH too high. Pectin is likely short too, since none was added. The cause is a missing recipe step, not bad luck.',
            },
          ],
          record: 'In your own words: which measurements pointed to the cause, and what did the batch record add?',
          after: 'Measure first and guess never. Two numbers did the job that a dozen hunches could not.',
        },
      },
      { say: 'Some people draw this as a fishbone: the problem is the head, and branches for sugar, acid, pectin, heat and people each hold the causes.' },
      { say: 'Now the fix. The owner wants to add sugar to raise the Brix. Let us calculate how much, ignoring any water boiled off while it heats.' },
      {
        say: 'Set up an equation. Sugar solids now over total weight now, plus the sugar added over the new total, must equal the target fraction.',
        board: {
          title: 'Mass balance for a fix',
          lines: [
            '1000 g at 58 °Brix holds 580 g solids',
            'Add x g of sugar: (580 + x) ÷ (1000 + x) = 0.65',
            '580 + x = 650 + 0.65x',
            '0.35x = 70, so x = 200 g',
          ],
        },
      },
      {
        solve: {
          title: 'Sugar to add',
          prompt: 'A 2000 g batch reads 58 °Brix. How many grams of sugar must be added to reach 65 °Brix? Ignore water lost to boiling.',
          answer: 400,
          tolerance: 2,
          unit: 'g',
          hints: [
            'Solids now: 0.58 × 2000 = 1160 g. Set (1160 + x) ÷ (2000 + x) = 0.65.',
            '1160 + x = 1300 + 0.65x, so 0.35x = 140.',
          ],
          solution: '(1160 + x) ÷ (2000 + x) = 0.65. 1160 + x = 1300 + 0.65x. 0.35x = 140, so x = 400 g.',
          after: 'In practice she would also boil off some water. But the math says how far to go, and she can check with the refractometer.',
        },
      },
      {
        check: {
          ask: 'The jam is at 65 °Brix but pH 3.9, and still runs. What is the most likely missing piece?',
          replies: ['More sugar', 'More acid, and probably pectin, to switch the gel on', 'A bigger pot', 'Less fruit'],
          right: 1,
          why: 'The sugar target is met, so the pH is the open fault. At 3.9 the pectin does not gel well, and strawberries are low in pectin. Lemon juice and added pectin are the fix.',
        },
      },
      { say: 'A runny jam is a quality fault, not always a safety fault. But never change the acid or sugar of a tested canning recipe.' },
      {
        check: {
          ask: 'A batch record says "boil until thick". Which change best prevents a repeat of a failed set?',
          replies: ['Telling the cook to try harder', 'Naming a target, such as boil to 65 °Brix, and checking it', 'Buying a bigger pot', 'Using less fruit every time'],
          right: 1,
          why: 'A number can be checked by anyone. "Until thick" depends on one cook\'s eye. Fixing the instruction fixes the root cause, not just today\'s batch.',
        },
      },
      { say: 'Fruit varies. Strawberries picked early hold more pectin than ripe ones, so the same recipe may set one week and not the next without a measurement.' },
      { say: 'If a jar bulges, spurts, smells off or shows mold, throw it out. Never taste a jar to find out. Keep any rework in the plant\'s approved procedure.' },
      {
        say: 'Last, write it up. A corrective action note says what happened, why, what was done and how to stop a repeat. Many plants call it a CAPA.',
        board: {
          title: 'A corrective action note',
          lines: [
            'What happened: batch 24 did not set',
            'Root cause: Brix 58 and pH 3.9, no pectin added',
            'Action: reworked to 65 Brix with acid and pectin',
            'Prevention: boil to a Brix reading, not by eye',
          ],
        },
      },
      { say: 'Keep asking why. The jam did not set. Why? Brix was low. Why? It was boiled by eye. Why? The recipe had no number. That last answer is the root.' },
      {
        explain: {
          ask: 'In your own words: why should a batch record name a Brix or temperature for boiling instead of "until thick"?',
          look: ['measure', 'number', 'repeat', 'Brix'],
          model: 'A number can be measured and repeated by anyone on any day, while "until it looks thick" depends on one person\'s eye. A Brix or temperature target makes every batch set the same way and shows quickly when something is off.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A jam gels with enough pectin, about 65 °Brix sugar and acid near pH 3.0 to 3.4, plus enough boiling.',
      'Troubleshoot by listing causes, measuring the cheap ones first, and checking the batch record.',
      'A mass balance equation tells how much to add, and a measurement confirms it afterward.',
      'Write a corrective action note, and fix the root cause so it cannot happen again.',
    ],
    words: [
      { term: 'pectin', means: 'a fruit fiber that forms the gel in jam with sugar and acid' },
      { term: 'root cause', means: 'the deepest reason a problem happened, which fixing prevents a repeat' },
      { term: 'rework', means: 'reprocessing a batch that missed spec, under an approved procedure' },
      { term: 'CAPA', means: 'corrective and preventive action: a written fix and a plan to stop a repeat' },
    ],
    homework: {
      deed: 'Write a corrective action note for a kitchen failure',
      how: "1) Think of a recent cooking failure: a sauce that split, bread that did not rise, rice that burned, or a soup too thin. 2) Write four lines: what happened, three possible causes, the likely root cause by asking why three times, and what you will do next time. 3) Include one measurement you could take, such as a temperature, a weight or a time. 4) Save the note as a page or a document you can show.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'food202-13',
    title: 'Your project: plan a one-change recipe test',
    minutes: 13,
    goals: [
      'Turn a curiosity into a testable question and prediction',
      'Choose one variable, the controls and the measurements',
      'Build a data sheet before you cook anything',
    ],
    steps: [
      {
        say: 'For four lessons you run your own bench test at home, as a food scientist would. You change one thing in one recipe and find out what it does.',
        board: {
          title: 'Unit 4 · Your Project: one change',
          lines: [
            '13  Plan it: question, variable, measures',
            '14  Do it: cook, weigh, measure, taste blind',
            '15  Check it: averages, noise, mistakes',
            '16  Show it: a one-page report and a résumé line',
          ],
        },
      },
      { say: 'Call it a project, not an experiment you hope works. The goal is to learn something true, whichever way the result comes out.' },
      { say: 'Today is the plan. Plans are cheap, and a flaw found on paper saves a wasted bake. Every step uses something from the first three units.' },
      {
        say: 'Start with a question you can answer by testing, then make a prediction from the chemistry. A prediction is allowed to be wrong. That is the point.',
        board: {
          title: 'Start with a question',
          lines: [
            'Question: what does half the sugar do to pancakes?',
            'Prediction: paler, thicker, drier, less sweet',
            'Variable: the one thing you change',
            'Controls: everything else stays exactly the same',
          ],
        },
      },
      { say: 'Write the prediction down in ink. People who decide afterward what they expected always seem to have been right.' },
      { say: 'Choose something you already cook. Pancakes are a good start: cheap, quick, and any difference shows up in color, thickness and taste.' },
      { say: 'Variables to try: sugar, fat, baking powder, how long the batter rests, or flour type. Pick just one, with a control and one or two levels.' },
      {
        say: 'Now decide what you will measure, before you cook. If you pick the measures after tasting, your wishes sneak in.',
        board: {
          title: 'What to measure',
          lines: [
            'Weight of each batter portion, in grams',
            'Width and thickness with a ruler, in millimeters',
            'Color: a photo in the same light, same plate',
            'Taste: a 1 to 9 score from 3 or more tasters, blind',
          ],
        },
      },
      {
        lab: {
          title: 'Two plans, side by side',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has laid out two plans for a pancake test. One is strong and one is weak. Read them with me.',
          steps: [
            {
              do: 'Read the weak plan',
              see: 'It says: make pancakes better, with less sugar and less butter, and see what people think. No variable, no control, no numbers.',
            },
            {
              do: 'Read the strong plan',
              see: 'It says: control at 10% sugar of flour, test at 5%. Same batter weight, pan, heat and time. Measure width, thickness and a blind 1 to 9 score.',
            },
            {
              do: 'Find the flaw in the weak plan',
              ask: 'The weak plan changes the sugar and the butter together. Why is that a problem?',
              replies: ['It costs more to buy two ingredients', 'You cannot tell which change caused the difference', 'Butter does not affect pancakes'],
              right: 1,
              why: 'With two changes at once, any difference could come from either one, or from both together. One variable at a time gives a result you can interpret.',
            },
            {
              do: 'Look at the strong plan\'s data sheet',
              see: 'Rows are pancakes, columns are version, order, weight, width, thickness and score. Every cell is empty and ready before any batter is mixed.',
            },
          ],
          record: 'In your own words: what makes a plan strong enough to run?',
          after: 'A strong plan is boring in the best way: one change, many measurements, no surprises.',
        },
      },
      { say: 'Keep the test small: two or three versions and about three pancakes of each. A small, careful test beats a big, sloppy one.' },
      { say: 'Use your recipe sheet from unit two. Put grams and baker\'s percent for each version in its own column, so the plan is a table and not a feeling.' },
      {
        solve: {
          title: 'How much sugar to buy',
          prompt: 'You will mix three batters of 150 g flour each, with sugar at 0%, 10% and 20% of the flour weight. How many grams of sugar do all three batters need in total?',
          answer: 45,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'The sugar in each batter is 150 g times its percent.',
            '0 g, 15 g and 30 g. Add them.',
          ],
          solution: '0% of 150 = 0 g. 10% = 15 g. 20% = 30 g. Total 0 + 15 + 30 = 45 g of sugar.',
          after: 'Do this sum before shopping, so you never run out in the middle of a test.',
        },
      },
      {
        check: {
          ask: 'Which one is a testable question for a home bench test?',
          replies: ['Are pancakes good?', 'Which pancakes are the best of all time?', 'Does batter rested for 30 minutes make thicker pancakes than batter used at once?', 'Why do people like breakfast?'],
          right: 2,
          why: 'A testable question names one change, here the resting time, and an outcome you can measure, here thickness. The others cannot be answered with a ruler and a scale.',
        },
      },
      { say: 'Plan safety too. Ask each taster about food allergies first. Never taste raw batter: raw flour and eggs can carry germs. Mind hot pans.' },
      {
        check: {
          ask: 'A plan says, "Cook each pancake until it looks done." What is the better instruction?',
          replies: ['Cook until your arm gets tired', 'Cook every version on the same heat for the same number of minutes', 'Cook the control longer to help it', 'Let each cook decide'],
          right: 1,
          why: 'Looks-done is a judgment, and judgments drift. Equal time on equal heat keeps cooking from becoming a second variable.',
        },
      },
      {
        say: 'Last, build the data sheet in a spreadsheet before cooking. Empty cells make you decide what you will record.',
        board: {
          title: 'The data sheet',
          lines: [
            'Columns: date, version, code, order cooked, weight',
            'Then width, thickness, color note, taste score',
            'One row per pancake, one row per taster',
            'A notes column for anything that went differently',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your question, your prediction, your one variable with its levels, and what you will keep the same.',
          example: 'Question: does half the sugar change thickness? Prediction: thicker. Variable: sugar, 10% or 5%. Same: batter weight, pan, heat, time.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A good project starts with a testable question and a prediction from the chemistry.',
      'Change one variable and keep every control the same, or you cannot interpret the result.',
      'Decide the measurements and the data sheet before you cook.',
      'Plan safety: ask about allergies and never taste raw batter.',
    ],
    words: [
      { term: 'variable', means: 'the one thing you deliberately change in a test' },
      { term: 'hypothesis', means: 'a prediction you can test, made from what you know' },
      { term: 'controls', means: 'the things you keep the same so the test is fair' },
      { term: 'data sheet', means: 'a table ready to record every measurement as you take it' },
    ],
    homework: {
      deed: 'Write the plan and build the data sheet for your project',
      how: "1) Pick one recipe you cook and one change to test, such as sugar, fat, baking powder, rest time or flour type. 2) Write your question, prediction, variable with two or three levels, and what stays the same. 3) In Google Sheets or Excel, build the data sheet from the board with empty rows for at least 3 portions of each version. 4) List your measures and your tasters, and ask each about allergies. 5) Save the plan as a page or link.",
      link: 'https://fdc.nal.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'food202-14',
    title: 'Your project: cook, measure and taste blind',
    minutes: 14,
    goals: [
      'Run a test with controls that hold steady',
      'Record every measurement at the moment you take it',
      'Set up a fair blind tasting with coded samples',
    ],
    steps: [
      {
        say: 'Cooking day. This is where tests quietly fail, so today is about discipline: the same, every time, and write it down as you go.',
        board: {
          title: 'Project step 2: do the test',
          lines: [
            'Check your oven or pan heat; same for every version',
            'Weigh every portion, and record the grams',
            'Cook for the same time, then measure right away',
            'Photograph each, with a ruler, in the same light',
          ],
        },
      },
      { say: 'Fix the heat first. Home ovens are often off by 25 degrees or more, and a burner drifts. An oven thermometer is a few dollars and worth it.' },
      { say: 'If you bake rather than fry, put the trays on the same rack and rotate them halfway. Ovens have hot spots, and a hot spot is a hidden variable.' },
      { say: 'Mix all your versions from the same bags of flour and the same eggs, on the same day. A new bag of flour is a variable you did not plan.' },
      {
        say: 'Weigh the batter into each portion on a kitchen scale, so every pancake starts the same size. A scoop by eye is a hidden second variable.',
        board: {
          title: 'Keep the controls steady',
          lines: [
            'Same pan, same heat, same time on each side',
            'Same batter portion, weighed in grams',
            'Let the pan return to the same heat between versions',
            'Change the order each time, so order is not the cause',
          ],
        },
      },
      {
        lab: {
          title: 'The bake-day bench',
          at: 2,
          intro: 'Come to the tasting table. Beatriz is running her pancake test. Watch how she keeps the cooking fair.',
          steps: [
            {
              do: 'Weigh each portion of batter',
              see: 'Every portion goes on the scale: 60 g, 61 g, 60 g. She tops one up and trims another, so none is off by more than a gram.',
            },
            {
              do: 'Cook version B right after version A',
              ask: 'Version B comes out pale. The pan had cooled between batches. What went wrong with the test?',
              replies: ['Pan temperature changed, a second variable besides sugar', 'Sugar does not matter', 'B had too much sugar'],
              right: 0,
              why: 'A cooler pan changes browning all by itself. Now you cannot tell whether the sugar or the pan made B pale. Hold the pan temperature the same for every version.',
            },
            {
              do: 'Measure width and thickness with a ruler, then photograph',
              see: 'She lays a ruler beside each pancake and reads width and thickness in millimeters. A phone photo on a plain plate records the color.',
            },
            {
              do: 'Write each number into the sheet at once',
              see: 'She enters the weight, width and thickness in the row for that pancake. She does not trust her memory, even for a minute.',
            },
          ],
          record: 'In your own words: which control would have been hardest to hold at home, and how would you hold it?',
          after: 'Precision comes from habits, not equipment. A scale and a ruler in careful hands beat fancy tools in a rush.',
        },
      },
      { say: 'If something goes differently, note it: a burned pancake, a late flip, a long phone call. Honest notes beat tidy data that lies.' },
      {
        say: 'Before you start, line up every tool and write the order of steps. A written order is the plan that keeps you steady when pans are hot.',
        board: {
          title: 'The bake-day checklist',
          lines: [
            'Scale, ruler, timer, thermometer and pen at hand',
            'Data sheet open, code key in a sealed envelope',
            'Cooking order written and mixed for each round',
            'Photo spot set up with plain plate and good light',
          ],
        },
      },
      {
        check: {
          ask: 'You notice you flipped one pancake late. What do you do?',
          replies: ['Throw out the note and keep the number', 'Record the number and write the late flip in the notes column', 'Quietly cook another and delete the first', 'Change the late one\'s weight to match'],
          right: 1,
          why: 'Keep the data and note the oddity. You can decide later whether to leave it out, and anyone reading your sheet can see exactly what happened.',
        },
      },
      {
        say: 'Now the tasting. Blind means tasters do not know which version is which, and a helper sets up the plates so even you cannot guess.',
        board: {
          title: 'Blind tasting',
          lines: [
            'Ask about allergies first, and skip anyone with a concern',
            'Label plates with random 3-digit codes, never A or B',
            'A helper plates them; tasters rinse with water between',
            'Score 1 to 9 on paper, privately, before talking',
          ],
        },
      },
      { say: 'Cool each sample to the same warmth before tasting. A hot pancake and a cold one taste different for reasons that have nothing to do with sugar.' },
      { say: 'Tasters should not compare notes until all scores are in. One loud opinion changes the next person\'s mouth.' },
      {
        check: {
          ask: 'Why should tasters score on paper before anyone talks?',
          replies: ['Paper is cheaper than spoken words', 'One person\'s opinion can sway the others', 'Talking makes the food cool', 'It saves time at the sink'],
          right: 1,
          why: 'People copy each other without noticing. Private scores first keep each result independent, and independent results are the only ones that add up to real data.',
        },
      },
      { say: 'Use a plain scale of 1 to 9, with 1 as dislike extremely and 9 as like extremely. A shared scale makes every score mean the same thing.' },
      { say: 'A food scientist writes the code key on a separate paper and does not look at it until scoring is done. Then it is simple to match codes to versions.' },
      {
        explain: {
          ask: 'In your own words: name two ways a pancake test can go wrong while you cook, and how you would prevent each.',
          look: ['pan', 'heat', 'weigh', 'same'],
          model: 'The pan can cool between versions, so hold the heat the same or rotate the order. The portions can differ in size, so weigh each one on a scale. Both would add a second variable.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check your heat, weigh your portions and cook for equal time so the controls hold.',
      'Record each number at once, and write down anything odd in a notes column.',
      'Blind tasting uses random codes, a helper, and private scores before talk.',
      'Ask about allergies and never taste raw batter.',
    ],
    words: [
      { term: 'blind tasting', means: 'tasting where the taster does not know which sample is which' },
      { term: 'code key', means: 'the private list that says which code is which version' },
      { term: 'rotation', means: 'changing the order of versions each round so order does not matter' },
      { term: 'notes column', means: 'the place in a data sheet for anything unusual that happened' },
    ],
    homework: {
      deed: 'Run your test and fill in your data sheet',
      how: "1) Check your pan or oven heat, mix all versions from the same ingredients, and weigh each portion. 2) Cook every version for the same time on the same heat, in a rotated order. 3) Measure width and thickness with a ruler and photograph each one beside it. 4) Record every number at once in your sheet, with odd things in the notes column. 5) Run a blind tasting with at least 3 people, coded plates and paper scores, after asking about allergies. Do not taste raw batter.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'food202-15',
    title: 'Your project: read the results and improve',
    minutes: 14,
    goals: [
      'Average your measurements and compare them with the spread',
      'Tell a real difference from ordinary variation',
      'Name your test\'s weak spots and plan a better second run',
    ],
    steps: [
      {
        say: 'Data in hand. Now the honest part: what do the numbers actually say, and how far can you trust them? Today you check your own work, like a reviewer.',
        board: {
          title: 'Project step 3: check and improve',
          lines: [
            'Average the repeats for each version',
            'Find the spread: highest minus lowest',
            'Is the difference bigger than the spread?',
            'List the weak spots, then plan a second run',
          ],
        },
      },
      { say: 'Do this step slowly. People rush to the answer they hoped for, and the hurry is where wishful reading gets in.' },
      { say: 'Reviewers in every lab do this step. Someone other than the author reads the numbers and asks what else could explain them.' },
      { say: 'Round sensibly: a ruler reads whole millimeters and tasters give whole scores, so one or two decimals in a mean is plenty.' },
      { say: 'Start with averages. For each version, add up the readings and divide by how many you took. That smooths out the small random bumps.' },
      {
        solve: {
          title: 'Mean taste score',
          prompt: 'Six tasters scored version A: 7, 6, 8, 7, 5 and 7. Version B scored 5, 6, 6, 4, 6 and 5. What is the mean score of A minus the mean score of B? Give two decimals.',
          answer: 1.33,
          tolerance: 0.05,
          hints: [
            'A adds to 40 over 6 tasters. B adds to 32 over 6.',
            '6.67 minus 5.33.',
          ],
          solution: 'A: 7 + 6 + 8 + 7 + 5 + 7 = 40, and 40 ÷ 6 = 6.67. B: 5 + 6 + 6 + 4 + 6 + 5 = 32, and 32 ÷ 6 = 5.33. The difference is 1.33.',
          after: 'A gap of one and a third points is real enough to mention, though six tasters is still a small group.',
        },
      },
      {
        say: 'Now the key question: is the difference bigger than the ordinary scatter? If repeats of one version vary a lot, a small gap means nothing.',
        board: {
          title: 'Difference against spread',
          lines: [
            'A widths: 11.8, 12.1, 12.0 cm; mean 11.97',
            'B widths: 11.9, 12.2, 12.0 cm; mean 12.03',
            'Difference of means: 0.07 cm',
            'Spread inside A alone: 12.1 − 11.8 = 0.3 cm',
          ],
        },
      },
      {
        solve: {
          title: 'Is the width difference real?',
          prompt: 'Version A widths are 11.8, 12.1 and 12.0 cm. Version B widths are 11.9, 12.2 and 12.0 cm. What is the difference between the two means, in cm? Give two decimals.',
          answer: 0.07,
          tolerance: 0.02,
          unit: 'cm',
          hints: [
            'Mean of A = 35.9 ÷ 3. Mean of B = 36.1 ÷ 3.',
            '12.03 minus 11.97 is the answer.',
          ],
          solution: 'A: 35.9 ÷ 3 = 11.97. B: 36.1 ÷ 3 = 12.03. 12.03 − 11.97 = 0.07 cm.',
          after: 'And the spread inside A alone was 0.3 cm. So the two versions look the same in width, within the noise.',
        },
      },
      {
        check: {
          ask: 'The means differ by 0.07 cm, but repeats of version A alone vary by 0.3 cm. What do you conclude?',
          replies: ['Version B is clearly wider', 'The difference is smaller than the normal scatter, so no clear difference', 'Version A is better', 'The ruler is broken'],
          right: 1,
          why: 'When repeats of the same recipe differ by more than your two versions do, the gap is likely just noise. Say "no clear difference", not "B wins".',
        },
      },
      {
        lab: {
          title: 'Reading Beatriz\'s results',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has filled in her data sheet. Let us read it as honest reviewers, not as her cheering section.',
          steps: [
            {
              do: 'Compare the thickness of the two versions',
              see: 'Low-sugar pancakes average 11 mm thick against 9 mm for the control. The repeats within each version differ by only about 1 mm.',
            },
            {
              do: 'Compare the taste scores',
              see: 'Control scored 6.7 and low-sugar scored 5.3. The scores of single tasters ranged from 4 to 8 inside each group.',
            },
            {
              do: 'Check who tasted and in what order',
              ask: 'All tasters tried the control first, then the low-sugar version. What problem could that cause?',
              replies: ['Order bias: the second sample can seem worse or blander', 'None, since the food was the same', 'The tasters would get full too quickly'],
              right: 0,
              why: 'The first sample sets the standard, and later ones are judged against it. Mix the order across tasters, so any order effect cancels out.',
            },
            {
              do: 'Count the weak spots',
              see: 'Only six tasters. One oven. One batch of each. Beatriz writes: "Thickness difference is clear. Taste difference is a hint, worth repeating."',
            },
          ],
          record: 'In your own words: what can Beatriz truly claim, and what can she not?',
          after: 'Good reporting says exactly what the data shows, and no more. That is what makes people trust you.',
        },
      },
      { say: 'Look at the individual numbers before the averages. One odd pancake or one taster at 9 among 5s can move a mean of six.' },
      {
        say: 'Know the common traps before you read your own results, because they are easy to fall into and hard to see from the inside.',
        board: {
          title: 'Common traps in a home test',
          lines: [
            'Tasters who knew which version was which',
            'One version always tasted first',
            'A tiny sample: three tasters, one batch',
            'Noticing only the results that match your guess',
          ],
        },
      },
      {
        check: {
          ask: 'Your prediction was wrong: the low-sugar version scored higher. What do you do?',
          replies: ['Report the result honestly and say what you learned', 'Redo the test until it matches your prediction', 'Drop the tasters who disagreed', 'Rewrite the prediction after the fact'],
          right: 0,
          why: 'A test that surprises you teaches the most. Report what happened, and explain what might have caused it. Never bend the result to fit the guess.',
        },
      },
      {
        say: 'Then improve. Pick the one weak spot that matters most, fix it, and repeat. Run a second round and see whether the answer holds.',
        board: {
          title: 'Plan the second run',
          lines: [
            'Fix the biggest weak spot first',
            'Use more tasters, or more pancakes per version',
            'Mix the tasting order across people',
            'Same question, same variable, new data',
          ],
        },
      },
      { say: 'If a result surprises you, check the sheet for a typing slip first. Misplaced decimals cause more fake discoveries than chemistry does.' },
      { say: 'Keep your first run. Do not delete it when you run a second one. Two runs side by side show whether the result is steady.' },
      { say: 'A result that repeats is worth ten that are exciting once. If your second run agrees with the first, you can say it with more confidence.' },
      {
        note: {
          prompt: 'Write two weak spots in your own test and what you would change in a second run.',
          example: 'Only 3 tasters, and the control was always first. Next time: 6 tasters, order mixed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Average the repeats of each version, and find the spread inside each one.',
      'A difference smaller than the ordinary spread is probably noise, not a result.',
      'Order, small samples and wishful reading are common biases, so name them.',
      'Report honestly, then fix the biggest weak spot and run again.',
    ],
    words: [
      { term: 'mean', means: 'the average of a set of readings' },
      { term: 'spread', means: 'how far apart your repeat readings of one version are' },
      { term: 'noise', means: 'ordinary random variation that hides small differences' },
      { term: 'bias', means: 'a built-in tilt that pushes results one way, such as order or expectation' },
    ],
    homework: {
      deed: 'Analyze your results and list your test\'s weak spots',
      how: "1) In your data sheet, use =AVERAGE for each version's weight, width, thickness and taste score. 2) Use =MAX()-MIN() to find the spread inside each version. 3) Write whether each difference is bigger than its spread. 4) List at least three weak spots, such as few tasters, one batch, or order. 5) Write a short plan for a second run that fixes the biggest one, and do it if you have time.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'food202-16',
    title: 'Your project: report it and put it to work',
    minutes: 14,
    goals: [
      'Write a one-page report that states results honestly',
      'Turn the project into a résumé line and a short interview story',
      'Name your next steps in food science',
    ],
    steps: [
      {
        say: 'Last step. A test left in a notebook helps no one. Today you turn it into a page and a story you can show a professor or an employer.',
        board: {
          title: 'Project step 4: finish and show',
          lines: [
            'A one-page report: question to result',
            'A résumé line with a number in it',
            'A 60-second story for an interview',
            'Your next step in food science',
          ],
        },
      },
      {
        say: 'A report is short and ordered, so a busy reader can find things. One page, with a table and a photo, beats five pages of words.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and date: "Does half the sugar change pancakes?"',
            'Question, prediction and what you changed',
            'Method in three lines: controls, measures, tasters',
            'Results: a small table and one photo',
            'What it means, the limits, and what you would do next',
          ],
        },
      },
      { say: 'Lead with the result in one sentence under the title. A reader who stops after that line should still know what you found.' },
      { say: 'State the limits plainly: "Six tasters, one oven, one batch." Saying them does not weaken a report. It shows you know what the data can bear.' },
      {
        say: 'Chemistry from this class belongs in the meaning section. Name the mechanism: sugar holds water, helps browning and tenderizes.',
        board: {
          title: 'Tie it to the chemistry',
          lines: [
            'Less sugar: less water held, so a drier crumb',
            'Less sugar: less browning, so a paler color',
            'Starch and egg set sooner, so a firmer bite',
            'Say "likely because", since you did not test the cause',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a report\'s results section?',
          replies: ['I think everyone will love low-sugar pancakes.', 'Low-sugar pancakes averaged 11 mm thick against 9 mm, and scored 5.3 against 6.7.', 'Cooking is a wonderful hobby.', 'My oven is old.'],
          right: 1,
          why: 'Results state measured numbers for each version. Opinions and background belong elsewhere, or nowhere.',
        },
      },
      { say: 'Now a résumé line. Start with an action verb, say what you did, give one number, and keep it to a line or two. Be exact: never say more than you did.' },
      {
        code: {
          title: 'A résumé line for your project',
          kind: 'write',
          prompt: 'Write one résumé sentence about a bench test of your own, as a student or home cook. Start with an action verb, include a number, and name the method.',
          starter: 'Did a cooking project.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^(Designed|Ran|Tested|Measured|Compared|Planned|Analyzed|Built|Conducted)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the method', uses: 'blind|control|replicate|bench test|taste test|measured', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Designed, Ran or Measured, and say what the test was about.',
            'Add a number, such as the count of tasters or versions, and a method word like blind or control.',
          ],
          solution: 'Designed and ran a blind bench test of 3 pancake recipes with 6 tasters, measured thickness and width against a control, and reported the results in a one-page summary.',
          review: 'A good line starts with a strong verb, gives a number, names the method, and claims no more than the student did.',
          after: 'That line is honest and specific. An interviewer can ask about every part of it, and you will have an answer.',
        },
      },
      { say: 'Credit what you did not do yourself. If a friend plated the samples, say so. Honest credit never hurts, and a hidden helper always shows later.' },
      { say: 'Mind your words. "Six tasters" is true. "Proved low-sugar pancakes are better" is not. Interviewers notice a claim bigger than its test.' },
      {
        say: 'In an interview, tell it as a short story in four beats: situation, task, action and result. Keep it under a minute, with one number.',
        board: {
          title: 'Your 60-second story',
          lines: [
            'Situation: I wanted to know what less sugar does',
            'Task: design a fair test I could run at home',
            'Action: one variable, controls, blind tasters, a data sheet',
            'Result: thicker pancakes, a hint of lower taste scores',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What went wrong in your project?" What is the best way to answer?',
          replies: ['Nothing went wrong, it was perfect', 'Describe the flaw you found, such as the tasting order, and how you would fix it', 'Blame your tasters', 'Say you cannot remember'],
          right: 1,
          why: 'Employers want people who find their own mistakes and fix them. A real flaw named with a fix shows exactly the skill the job needs.',
        },
      },
      { say: 'Keep it: save the page as a PDF in a cloud drive with a link you can share, and keep the data sheet beside it. A portfolio can be just that.' },
      { say: 'What next? Food Safety and Quality is FOOD 301, and Product Development and Sensory Science is FOOD 302. Both build on exactly what you just did.' },
      { say: 'Entry-level jobs that use these skills include quality technician, lab assistant and product development assistant. The IFT has student resources.' },
      {
        explain: {
          ask: 'In your own words: what did your test teach you about food, and what did it teach you about testing?',
          look: ['variable', 'control', 'sugar', 'repeat'],
          model: 'It taught me that one change, like less sugar, shifts color, thickness and taste together. It also taught me to change one thing, hold the rest steady, record honestly and repeat before trusting a result.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report leads with the result, shows a table and a photo, and states its limits.',
      'A résumé line has an action verb, one number and the method, and claims no more than you did.',
      'Tell the project as a 60-second story: situation, task, action, result.',
      'Name your flaws and next steps; FOOD 301 and 302 build on this work.',
    ],
    words: [
      { term: 'action verb', means: 'a strong first word like "designed" or "measured" that shows what you did' },
      { term: 'limits', means: 'the honest statement of what your test cannot show' },
      { term: 'portfolio', means: 'a small collection of work you can show to others' },
      { term: 'situation, task, action, result', means: 'four beats for telling a story about your work in an interview' },
    ],
    homework: {
      deed: 'Write your one-page report and your résumé line',
      how: "1) Write your one-page report with the title, question, prediction, method, a small results table, one photo, and what it means, with the limits stated. 2) Lead with your result in one sentence. 3) Write one résumé line using the board's pattern, with a number, and one honest sentence on a flaw and its fix. 4) Practice saying your 60-second story out loud once, and time it. 5) Save the report as a PDF with the data sheet beside it, and send it to one person.",
      link: 'https://www.ift.org',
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
  {
    ask: 'A dough has 400 g of flour and 300 g of water. What is its hydration?',
    replies: ['133%', '57%', '75%', '300%'],
    right: 2,
    why: 'Hydration is water divided by flour: 300 ÷ 400 = 0.75, or 75%. Dividing by the total dough gives 43%, and flipping the fraction gives 133%.',
  },
  {
    ask: 'A student tests less sugar in pancakes, but also cooks the low-sugar ones in a different pan. What is wrong with this test?',
    replies: ['Two things changed, so she cannot tell which caused the result', 'Pans never matter in cooking', 'She should have used more sugar', 'Nothing, since a new pan is allowed'],
    right: 0,
    why: 'A fair test changes only one variable. A different pan changes browning on its own, so the sugar\'s effect cannot be separated from the pan\'s.',
  },
  {
    ask: 'What is 165°F in degrees Celsius, to one decimal?',
    replies: ['66.5°C', '92.0°C', '54.4°C', '73.9°C'],
    right: 3,
    why: 'Subtract 32 to get 133, multiply by 5 for 665, and divide by 9 to get 73.9°C. Halving 133 would give 66.5, which is a common wrong shortcut.',
  },
  {
    ask: 'A baker blends 300 g of flour at 12% protein with 200 g at 8% protein. What is the blend\'s protein?',
    replies: ['10.0%', '10.4%', '9.6%', '20%'],
    right: 1,
    why: '300 × 0.12 = 36 g and 200 × 0.08 = 16 g, so 52 g in 500 g, or 10.4%. A plain average of 12 and 8 ignores that there is more of the first flour.',
  },
  {
    ask: 'A cook crowds wet mushrooms into a pan and they steam gray instead of browning. Why?',
    replies: ['Liquid keeps the surface near 212°F, below the heat browning needs', 'Mushrooms contain no sugar', 'The pan was too hot', 'Browning needs more water on the surface'],
    right: 0,
    why: 'Water on the surface holds it near boiling. Maillard browning needs a dry surface well above that, so use a spread-out single layer and enough heat.',
  },
  {
    ask: 'Mayonnaise has split into oily puddles. What is the best rescue?',
    replies: ['Whisk it harder for several minutes', 'Add more oil quickly to thicken it', 'Drip the broken mix, a little at a time, into a fresh yolk', 'Heat it gently until it is smooth'],
    right: 2,
    why: 'A fresh yolk brings new lecithin to coat the droplets. Add the broken mix slowly, so each bit is emulsified before more arrives.',
  },
  {
    ask: 'An empty dish weighs 10.000 g. With a wet sample it weighs 15.000 g. After drying it weighs 14.800 g. What is the moisture?',
    replies: ['0.2%', '1.3%', '5.0%', '4.0%'],
    right: 3,
    why: 'Sample = 5.000 g and water lost = 0.200 g, so moisture is 0.200 ÷ 5.000 = 4.0%. Dividing by the dish-plus-sample weight gives a wrong 1.3%.',
  },
  {
    ask: 'A juice lot reads 11.3 °Brix and the spec is 11.5 to 12.5. What should the technician do?',
    replies: ['Release it, since it is close', 'Hold the lot, repeat on a fresh sample and tell a supervisor', 'Add water to bring the reading up', 'Quietly retest until it reads 11.5'],
    right: 1,
    why: 'Out of spec means hold, verify with a fresh sample and report, with every reading recorded. Adjusting numbers or the product without approval hides a problem.',
  },
  {
    ask: 'A jam is at 65 °Brix but pH 3.9 and still runs. What is the most likely fix?',
    replies: ['Add acid, and likely pectin, so the gel can form', 'Add more sugar', 'Cook it far longer', 'Add water to thin it'],
    right: 0,
    why: 'The sugar target is met. At pH 3.9 the acid is too weak for pectin to gel, so a measured amount of lemon juice, with pectin if needed, switches the gel on.',
  },
  {
    ask: 'Repeats of pancake version A vary by 0.3 cm in width, while the means of A and B differ by 0.07 cm. What is the best conclusion?',
    replies: ['B is clearly wider', 'A is clearly wider', 'The difference is smaller than the ordinary scatter, so there is no clear difference', 'The test must be thrown away'],
    right: 2,
    why: 'A gap smaller than the scatter among repeats is probably noise. Report no clear difference, and run more samples if the question matters.',
  },
];
