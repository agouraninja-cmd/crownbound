// CHEM 202 — Organic Chemistry II. Professor Sigrid Lindqvist, the Crucible Room
// (the Hall of Natural Sciences). Aromatic compounds, the carbonyl group of aldehydes
// and ketones, carboxylic acids with their esters and amines, and spectroscopy: the
// second term of organic chemistry as it is taught today. Its stations: 0 the
// demonstration table (the silver mirror; the infrared spectrometer), 1 the fume hood
// (nitrating methyl benzoate), 2 the balance table (Amara's banana ester). It leans on
// CHEM 201 (functional groups, SN1/SN2, mechanisms, carbocations) and CHEM 102
// (equilibrium, pKa). Alcohol oxidation, alkene addition and the naming rules are
// CHEM 201's and are only called back here; proteins and sugars are CHEM 301's.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem202-1',
    title: 'Aromatic compounds and their reactions',
    minutes: 14,
    goals: [
      'Say what makes a ring aromatic, using the 4n + 2 rule',
      'Explain why benzene substitutes where an alkene would add',
      'Predict where a second group goes on a substituted ring',
    ],
    steps: [
      {
        say: 'Welcome to Organic II. Goggles on. Today: a ring of six carbons that breaks the rules you learned last term, and runs half of modern chemistry.',
        board: {
          title: 'CHEM 202 · Lesson 1: Aromatic compounds',
          lines: [
            'Benzene: the ring that does not act like an alkene',
            'Aromatic: what makes a ring special',
            'Substitution on the ring, step by step',
            'Directing effects: where the next group goes',
          ],
        },
      },
      { say: 'Benzene, C₆H₆, has four degrees of unsaturation. By last term’s rules it should decolorize bromine fast. It does not. Something protects it.' },
      {
        say: 'The answer is a cloud. Benzene is a flat ring of six sp² carbons. Their p-orbitals overlap all the way round, sharing six electrons.',
        board: {
          title: 'Benzene',
          lines: [
            'Flat ring, six sp² carbons, 120° angles',
            'Six π electrons shared over all six carbons',
            'Every C–C bond is the same length: 1.39 Å',
            'Extra stability ≈ 150 kJ/mol over three plain C=C',
            'Drawn as two Kekulé forms, or a ring with a circle',
          ],
        },
      },
      { say: 'Neither Kekulé drawing is true. The real molecule is a hybrid of both, which chemists call resonance. Spreading electrons out lowers the energy.' },
      {
        say: 'Any ring with that property is aromatic, and Hückel gave the test: planar, a closed loop of overlapping p-orbitals, and 4n + 2 π electrons.',
        board: {
          title: "Hückel's test for aromatic",
          lines: [
            '1. Planar ring  2. Every ring atom has a p orbital',
            '3. 4n + 2 π electrons (n = 0, 1, 2…): 2, 6, 10, 14',
            'Benzene: 6 → aromatic',
            'Naphthalene (two rings): 10 → aromatic',
            'Cyclooctatetraene: 8, not planar → not aromatic',
          ],
        },
      },
      { say: 'It reaches past carbon. Pyridine, in vitamin B₃, and the bases of DNA are aromatic rings with nitrogen. So are many medicines.' },
      {
        check: {
          ask: 'Which of these is NOT aromatic?',
          replies: ['Cyclooctatetraene, 8 π electrons and puckered', 'Naphthalene, two fused rings', 'Benzene', 'Pyridine, a six-membered ring with one N'],
          right: 0,
          why: 'Cyclooctatetraene has 8 π electrons, which is 4n, not 4n + 2, and it folds into a tub shape so its p-orbitals cannot overlap all the way round.',
        },
      },
      { say: 'Names to know: toluene (methyl), phenol (–OH), aniline (–NH₂), benzoic acid, benzaldehyde. Two groups: ortho 1,2 · meta 1,3 · para 1,4.' },
      {
        say: 'So what does benzene do? It keeps its ring. An electrophile attacks, then the ring gives up an H⁺ to get its cloud back. Substitution, not addition.',
        board: {
          title: 'Electrophilic aromatic substitution',
          lines: [
            '1. The π cloud attacks E⁺: a carbocation (the arenium ion)',
            '2. The ring loses H⁺ and is aromatic again',
            'Net result: E replaces H, the ring survives',
            'Step 1 is the slow one: it breaks the aromatic stability',
          ],
        },
      },
      {
        say: 'Each reaction just needs a good electrophile. A catalyst or strong acid creates it.',
        board: {
          title: 'Five classic reactions of benzene',
          lines: [
            'Br₂ / FeBr₃ → bromobenzene (halogenation)',
            'HNO₃ / H₂SO₄ → nitrobenzene (the electrophile is NO₂⁺)',
            'SO₃ / H₂SO₄ → benzenesulfonic acid',
            'R–Cl / AlCl₃ → alkylbenzene (Friedel–Crafts alkylation)',
            'R–CO–Cl / AlCl₃ → an aryl ketone (Friedel–Crafts acylation)',
          ],
        },
      },
      {
        say: 'Now suppose the ring already holds one group. Where does the second go, and how fast? That depends on whether the first donates or pulls electrons.',
        board: {
          title: 'Directing effects',
          lines: [
            'Donors speed it up, send E to ortho and para:',
            '   –OH, –NH₂, –OR, –CH₃ and other alkyl groups',
            'Pullers slow it down, send E to meta:',
            '   –NO₂, –C=O, –CN, –SO₃H',
            'Halogens: slow it down, but still ortho/para',
          ],
        },
      },
      { say: 'Why? A donor steadies the arenium ion when E attacks ortho or para, so those paths run faster. A puller destabilizes them, so meta wins by default.' },
      {
        check: {
          ask: 'Toluene is brominated with Br₂ and FeBr₃. Which products form mostly?',
          replies: ['Meta-bromotoluene only', 'Ortho- and para-bromotoluene', 'No reaction, the ring is deactivated', 'Bromine adds across the ring'],
          right: 1,
          why: 'The methyl group donates electrons, so it makes the ring react faster and steers bromine to the ortho and para positions. It also stays aromatic, so nothing adds.',
        },
      },
      {
        lab: {
          title: 'Nitrating methyl benzoate',
          at: 1,
          intro: 'Come to the fume hood. Tobias will nitrate methyl benzoate. The acids are corrosive and the reaction gives off heat, so sash down, gloves on.',
          steps: [
            {
              do: 'Chill the ester in sulfuric acid',
              see: 'Methyl benzoate is dissolved in concentrated sulfuric acid in a flask, set in an ice bath. The thermometer reads about 5 °C.',
            },
            {
              do: 'Add the nitrating mixture drop by drop',
              ask: 'Cold nitric and sulfuric acid are added slowly, keeping the flask under about 15 °C. Why so careful?',
              replies: ['The reaction gives off heat, and a hot mix would over-nitrate and could run away', 'The acids freeze if added fast', 'The product dissolves above 15 °C'],
              right: 0,
              why: 'Nitration is strongly exothermic. Warm, it puts on more than one nitro group and can boil over. Slow addition on ice keeps it to a single, clean product.',
            },
            {
              do: 'Pour the mixture onto ice',
              see: 'After fifteen minutes, the mixture goes into a beaker of crushed ice. A pale, cream-colored solid appears at once and is filtered off.',
            },
            {
              do: 'Recrystallize it and take the melting point',
              see: 'It is dissolved in hot methanol and left to cool, giving small pale crystals. They melt at 78 °C, in a narrow range, which says they are pure.',
            },
            {
              do: 'Work out where the nitro group went',
              ask: 'The ester group, C=O, is a puller. Where did the NO₂ end up?',
              replies: ['Ortho to the ester', 'Para to the ester', 'Meta to the ester'],
              right: 2,
              why: 'The ester pulls electrons, so it deactivates the ring and sends the new group meta. The product is methyl 3-nitrobenzoate, melting point 78 °C.',
            },
          ],
          record: 'In your own words: how does the ester group steer the nitro group, and why must the nitrating mix go in cold?',
          after: 'A sharp melting point is how a chemist knows a solid is pure. A muddy range means a mixture.',
        },
      },
      {
        solve: {
          title: 'Percent yield of the nitration',
          prompt: 'Tobias starts with 2.00 g of methyl benzoate (C₈H₈O₂, 136.15 g/mol) and collects 1.86 g of pure methyl 3-nitrobenzoate (C₈H₇NO₄, 181.15 g/mol). The ratio is 1 : 1. What is the percent yield?',
          answer: 70,
          tolerance: 1,
          unit: '%',
          hints: [
            'Moles of starting ester: 2.00 ÷ 136.15. The 1 : 1 ratio gives the same moles of product.',
            '0.01469 mol × 181.15 = 2.66 g possible. Now 1.86 ÷ 2.66 × 100.',
          ],
          solution: '2.00 g ÷ 136.15 = 0.01469 mol. Theoretical product 0.01469 × 181.15 = 2.66 g. Percent yield = 1.86 ÷ 2.66 × 100 = 70%. The rest stayed in the methanol, the filter paper and the glass.',
          after: 'A 70% yield after recrystallizing is a good result. Purity costs yield.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does benzene react with bromine by substitution, while an alkene reacts by addition?',
          look: ['aromatic', 'substitution', 'stable', 'ring', 'addition'],
          model: 'Adding across a benzene ring would destroy its aromatic cloud and the 150 kJ/mol of extra stability. So after the electrophile attacks, the ring loses an H⁺ instead and restores the cloud. An ordinary alkene has nothing to protect, so it simply adds.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the carbonyl group, where C=O lets a single carbon bond to almost anything, and where most of organic synthesis happens.' },
    ],
    recap: [
      'Benzene is a flat ring with six π electrons shared all round. It is aromatic, and about 150 kJ/mol more stable than three plain double bonds.',
      'Aromatic means planar, cyclic, with overlapping p-orbitals, and 4n + 2 π electrons (2, 6, 10).',
      'The ring reacts by electrophilic substitution: attack, then loss of H⁺, so it stays aromatic.',
      'Donors direct ortho/para and speed the reaction; pullers direct meta and slow it. Halogens slow it but still direct ortho/para.',
    ],
    words: [
      { term: 'aromatic', means: 'a flat ring with a closed loop of overlapping p-orbitals and 4n + 2 π electrons, very stable' },
      { term: 'resonance', means: 'a real structure that is a hybrid of several drawings, with electrons spread out' },
      { term: 'electrophile', means: 'an electron-poor species that takes an electron pair from another molecule' },
      { term: 'arenium ion', means: 'the carbocation formed when an electrophile attacks a benzene ring, before H⁺ is lost' },
      { term: 'ortho / meta / para', means: 'two groups on a ring that are neighbors (1,2), one apart (1,3) or opposite (1,4)' },
      { term: 'directing group', means: 'a group already on a ring that sends the next group to ortho/para or to meta' },
      { term: 'Friedel–Crafts', means: 'attaching an alkyl or acyl group to a benzene ring with an AlCl₃ catalyst' },
    ],
    homework: {
      deed: 'Predict the products of ten ring reactions',
      how: 'On paper, take toluene, phenol, nitrobenzene, chlorobenzene and benzoic acid. For each one, do both bromination and nitration on paper and decide the main product or products. Say whether the first group is a donor or a puller, and whether the reaction will be faster or slower than benzene. Check each against a textbook or Khan Academy’s organic chemistry.',
      link: 'https://www.khanacademy.org/science/organic-chemistry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem202-2',
    title: 'Aldehydes, ketones and carbonyl chemistry',
    minutes: 14,
    goals: [
      'Name aldehydes and ketones, and say what the C=O makes them do',
      'Predict the product of a hydride reduction or a Grignard addition',
      'Explain the silver mirror test and the aldol reaction',
    ],
    steps: [
      {
        say: 'Today the most useful group in organic chemistry: the carbonyl, C=O. If you can read what it does, you can follow half the reactions in a synthesis.',
        board: {
          title: 'CHEM 202 · Lesson 2: Aldehydes and ketones',
          lines: [
            'The C=O: why it is a target',
            'Nucleophilic addition: the main move',
            'Hydride and Grignard: two ways to a new alcohol',
            'Enolates and the aldol reaction',
          ],
        },
      },
      {
        say: 'Oxygen is more electronegative than carbon, so the C=O is polar. The carbon is slightly positive, which makes it a target for nucleophiles.',
        board: {
          title: 'The carbonyl, and its two families',
          lines: [
            'C=O is flat (sp²), 120°; carbon δ+, oxygen δ−',
            'Aldehyde RCHO: ends -al (ethanal, benzaldehyde)',
            'Ketone R₂C=O: ends -one (propanone, cyclohexanone)',
            'Acids, esters and amides are the next lesson’s carbonyls',
          ],
        },
      },
      { say: 'Carbonyls cannot hydrogen-bond to each other, but they accept bonds from water. Acetone boils at 56 °C, between butane and propan-1-ol.' },
      { say: 'Carbonyls are all around you: vanillin in vanilla, cinnamaldehyde in cinnamon, acetone in nail polish remover, camphor, the ketone in many hormones.' },
      {
        say: 'The signature move is nucleophilic addition. The nucleophile attacks the carbon, the π pair slides onto oxygen, and a proton then finishes it.',
        board: {
          title: 'Nucleophilic addition',
          lines: [
            '1. Nu⁻ attacks the C=O carbon; the π pair moves to O',
            '2. The O⁻ takes a proton: an alcohol',
            'Carbon goes from sp² (flat) to sp³ (tetrahedral)',
            'Aldehydes react faster than ketones: less crowded, more δ+',
          ],
        },
      },
      { say: 'Compare with last term: SN2 swaps a leaving group. Here nothing leaves. The C=O simply opens, and the carbon gains one more group.' },
      {
        say: 'First nucleophile: hydride, H⁻. Sodium borohydride, NaBH₄, hands it over. LiAlH₄ is stronger, and it reacts violently with water.',
        board: {
          title: 'Reduction with hydride',
          lines: [
            'Aldehyde + NaBH₄, then H⁺ → primary alcohol',
            'Ketone + NaBH₄, then H⁺ → secondary alcohol',
            'NaBH₄ works in ethanol or water; LiAlH₄ only in dry ether',
            'One BH₄⁻ holds four H⁻ to give away',
          ],
        },
      },
      {
        check: {
          ask: 'Butanone, CH₃COCH₂CH₃, is reduced by NaBH₄ and then treated with a little acid. What do you get?',
          replies: ['Butan-1-ol', 'Butan-2-ol', 'Butanal', 'Butane'],
          right: 1,
          why: 'A ketone gives a secondary alcohol. The carbon with the OH is the old carbonyl carbon, number 2. Butan-1-ol would come from the aldehyde butanal.',
        },
      },
      {
        solve: {
          title: 'How much borohydride?',
          prompt: 'You must reduce 0.40 mol of a ketone. Each NaBH₄ can supply up to four hydrides, so each reduces up to four ketones. What is the least NaBH₄ in grams? (37.83 g/mol)',
          answer: 3.78,
          tolerance: 0.05,
          unit: 'g',
          hints: [
            'One NaBH₄ reduces four ketones, so 0.40 mol of ketone needs 0.40 ÷ 4 mol of NaBH₄.',
            '0.10 mol × 37.83 g/mol = ?',
          ],
          solution: '0.40 mol ÷ 4 = 0.10 mol NaBH₄. 0.10 mol × 37.83 g/mol = 3.78 g. In practice a chemist adds a large excess, because some hydride is lost to the solvent.',
          after: 'Counting hydrides, not borohydrides, is the trick that makes the numbers come out.',
        },
      },
      {
        say: 'Second nucleophile: a carbon. A Grignard reagent, R–MgBr, acts like a carbon with a negative charge. It builds the C–C bonds synthesis needs.',
        board: {
          title: 'Grignard reagents (Nobel Prize, 1912)',
          lines: [
            'R–Br + Mg in dry ether → R–MgBr',
            'R attacks the C=O, then acid gives the alcohol',
            'Formaldehyde → primary alcohol',
            'Other aldehydes → secondary alcohol',
            'Ketones → tertiary alcohol',
          ],
        },
      },
      {
        check: {
          ask: 'CH₃MgBr is added to acetone, (CH₃)₂C=O, followed by a workup with dilute acid. What is the product?',
          replies: ['Propan-2-ol', '2-methylpropan-2-ol, a tertiary alcohol', 'Butanone', '2-methylpropane'],
          right: 1,
          why: 'The new CH₃ joins the carbonyl carbon, which ends up with three carbons and an OH: (CH₃)₃C–OH. A ketone with a Grignard always gives a tertiary alcohol.',
        },
      },
      {
        say: 'Back to the bench. Aldehydes have a hydrogen on the carbonyl carbon, so they oxidize easily. Ketones do not. That difference is a test.',
      },
      {
        lab: {
          title: 'The silver mirror',
          at: 0,
          intro: 'Come to the demonstration table. Tobias has Tollens’ reagent, silver in ammonia, plus two clear liquids: propanal and acetone.',
          steps: [
            {
              do: 'Look at the Tollens’ reagent',
              see: 'A clear, colorless liquid. It holds the silver ion bound to ammonia, [Ag(NH₃)₂]⁺. It is made fresh, minutes before use.',
            },
            {
              do: 'Add propanal and warm the tube in water',
              see: 'Within a minute a thin gray film spreads over the inside of the glass, and soon it is a bright mirror. The aldehyde was oxidized to an acid, and Ag⁺ was reduced to silver metal.',
            },
            {
              do: 'Add acetone to a fresh tube and warm it',
              ask: 'This tube stays clear and no mirror forms. Why?',
              replies: ['Acetone is a ketone: it has no H on its carbonyl carbon to oxidize', 'The tube was too cold', 'Acetone dissolves silver'],
              right: 0,
              why: 'Oxidizing a carbonyl takes an H off the carbonyl carbon. Aldehydes have one. Ketones have two carbon groups there, so they resist mild oxidants.',
            },
            {
              do: 'Test both with 2,4-dinitrophenylhydrazine',
              see: 'Both tubes make an orange precipitate at once. Both are carbonyls, and the reagent adds to the C=O, giving a colored solid.',
            },
            {
              do: 'Read the two tests together',
              ask: 'An unknown gives an orange precipitate with the hydrazine, and no mirror. What is it?',
              replies: ['An aldehyde', 'A ketone', 'An alcohol', 'An ester'],
              right: 1,
              why: 'The orange solid means a carbonyl. No mirror means no easily oxidized H on it. That is a ketone.',
            },
          ],
          record: 'In your own words: what does each of the two tests tell you, and what do they say together?',
          after: 'Tobias drops these tubes into dilute acid at once. Left standing, Tollens’ reagent can form silver compounds that explode.',
        },
      },
      {
        say: 'One last idea. A hydrogen on the carbon next to a C=O is surprisingly acidic, pKa 17 to 20. A base can pull it off and make an enolate.',
      },
      {
        say: 'An enolate is a carbon nucleophile. It attacks another carbonyl, and the new bond is the aldol reaction. Heat removes water to give a C=C.',
        board: {
          title: 'The aldol reaction',
          lines: [
            'Base takes an α-H: enolate, a carbon nucleophile',
            'Enolate attacks a second C=O: a new C–C bond',
            '2 CH₃CHO → CH₃CH(OH)CH₂CHO (3-hydroxybutanal)',
            'Heat: lose H₂O → CH₃CH=CHCHO (aldol condensation)',
            'Cells build sugars and fats by the same logic',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a Grignard reaction be done in dry ether, with no water in the flask?',
          look: ['water', 'base', 'protonate', 'destroy', 'alkane'],
          model: 'A Grignard reagent is a very strong base as well as a nucleophile. Water gives it a proton at once, turning R–MgBr into the plain alkane R–H. The reagent is destroyed before it can attack the carbonyl.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the carboxylic acids and what is made from them: fruit smells, soap, and the amide bonds in your own body.' },
    ],
    recap: [
      'The C=O is polar, with a δ+ carbon. Its main reaction is nucleophilic addition, and aldehydes beat ketones.',
      'NaBH₄ reduces aldehydes to primary alcohols and ketones to secondary ones. A Grignard adds a carbon group, giving 1°, 2° or 3° alcohols.',
      'Aldehydes oxidize easily and give the silver mirror. Ketones do not. Both give orange hydrazones.',
      'A base can take the acidic α-H and make an enolate, which makes a new C–C bond in the aldol reaction.',
    ],
    words: [
      { term: 'carbonyl', means: 'the C=O group, found in aldehydes, ketones, acids, esters and amides' },
      { term: 'aldehyde', means: 'a carbonyl with at least one H on the carbonyl carbon: R–CHO' },
      { term: 'ketone', means: 'a carbonyl carbon bonded to two carbons: R–CO–R' },
      { term: 'nucleophilic addition', means: 'a nucleophile attacks a carbonyl carbon and the C=O becomes a single bond' },
      { term: 'Grignard reagent', means: 'R–MgBr: a carbon nucleophile that forms new C–C bonds; it needs dry ether' },
      { term: 'enolate', means: 'the carbon nucleophile made by pulling an acidic α-hydrogen off a carbonyl compound' },
      { term: 'aldol reaction', means: 'an enolate adding to a second carbonyl to make a β-hydroxy carbonyl' },
    ],
    homework: {
      deed: 'Predict six carbonyl reactions on paper',
      how: 'Draw the products of: butanal with NaBH₄; cyclohexanone with NaBH₄; benzaldehyde with CH₃MgBr; acetone with CH₃CH₂MgBr; propanal with Tollens’ reagent; and acetaldehyde under aldol conditions. Where an alcohol forms, write whether it is primary, secondary or tertiary. Check against a textbook or Khan Academy’s organic chemistry.',
      link: 'https://www.khanacademy.org/science/organic-chemistry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem202-3',
    title: 'Carboxylic acids, esters and amines',
    minutes: 14,
    goals: [
      'Say why carboxylic acids are acidic and amines are basic',
      'Make and break an ester, and push the equilibrium',
      'Rank the acid derivatives by reactivity',
    ],
    steps: [
      {
        say: 'Today the carbonyl meets oxygen and nitrogen. These are the groups behind vinegar, soap, banana flavor, nylon and the peptide bond in every protein.',
        board: {
          title: 'CHEM 202 · Lesson 3: Acids, esters, amines',
          lines: [
            'Carboxylic acids: weak acids with a C=O',
            'Esters: the smell makers, and how soap is made',
            'Amines: the bases of organic chemistry',
            'Amides: the bond that holds proteins together',
          ],
        },
      },
      {
        say: 'A carboxylic acid has an –OH on a C=O carbon. Vinegar is about 5% acetic acid, an ant’s sting is formic acid, and benzoic acid preserves food.',
        board: {
          title: 'Carboxylic acids, R–COOH',
          lines: [
            'Name ends -oic acid: ethanoic (acetic), methanoic (formic)',
            'Acetic acid pKa ≈ 4.7; ethanol pKa ≈ 16',
            'The carboxylate RCOO⁻ shares charge over two oxygens',
            'That resonance makes the acid about 10¹¹ times stronger',
          ],
        },
      },
      { say: 'The same resonance you saw in benzene. The negative charge in RCOO⁻ is spread over both oxygens. A spread charge is a steadier charge.' },
      {
        check: {
          ask: 'Benzoic acid (pKa 4.2) is stirred into aqueous sodium bicarbonate, NaHCO₃. Carbonic acid has a pKa of about 6.4. What happens?',
          replies: ['Nothing: weak acids cannot react', 'It fizzes with CO₂ and dissolves as sodium benzoate', 'It turns into an ester', 'It becomes an alcohol'],
          right: 1,
          why: 'The stronger acid, benzoic acid, gives its H⁺ to bicarbonate, making carbonic acid, which gives off CO₂. The sodium benzoate salt dissolves. Chemists use this to pull acids out of mixtures.',
        },
      },
      {
        say: 'Combine an acid with an alcohol and you get an ester, R–CO–OR′, plus water. With a strong acid as catalyst this is the Fischer esterification.',
        board: {
          title: 'Fischer esterification',
          lines: [
            'RCOOH + R′OH ⇌ RCOOR′ + H₂O   (H⁺ catalyst)',
            'CH₃COOH + CH₃CH₂OH ⇌ ethyl acetate + H₂O',
            'Reversible: K ≈ 4 for this pair',
            'Push it right: excess alcohol, or remove the water',
          ],
        },
      },
      {
        say: 'Remember Le Chatelier? That is the lever. K is only about 4, so a 1 : 1 mix stops partway. Add more of one reactant and you drive it on.',
      },
      {
        solve: {
          title: 'How far does it go?',
          prompt: 'Mix 1.00 mol acetic acid with 1.00 mol ethanol. K = 4.0 for `CH₃COOH + CH₃CH₂OH ⇌ ester + H₂O`. At equilibrium, moles of ester = x. How many moles of ester form?',
          answer: 0.667,
          tolerance: 0.01,
          unit: 'mol',
          hints: [
            'Volume cancels because there are two molecules on each side. K = x² ÷ (1 − x)² = 4.0. Take the square root of both sides.',
            'x ÷ (1 − x) = 2, so x = 2 − 2x, and 3x = 2.',
          ],
          solution: 'K = x² ÷ (1 − x)² = 4. Square root: x ÷ (1 − x) = 2, so x = 2 − 2x and x = 2/3 = 0.667 mol. That is a 67% yield. With 5.00 mol of ethanol the same K gives about 0.95 mol, a 95% yield.',
          after: 'Five times the alcohol lifts the yield from 67% to 95%. That is Le Chatelier at work in a flask.',
        },
      },
      {
        say: 'Esters make smells. Isoamyl acetate is banana, ethyl butanoate is pineapple, methyl salicylate is wintergreen. I made some of these for a living.',
      },
      {
        say: 'Break an ester with hot NaOH and the acid it frees is turned straight into its salt. That one-way step is saponification: soap making.',
        board: {
          title: 'Saponification',
          lines: [
            'RCOOR′ + NaOH → RCOO⁻Na⁺ + R′OH',
            'It does not reverse: the acid is taken up as its salt',
            'Fat (a triester of glycerol) + NaOH → glycerol + soap',
            'Soap: a long oily tail and a charged head',
          ],
        },
      },
      {
        lab: {
          title: 'Making banana oil',
          at: 2,
          intro: 'Come to the balance table. Amara is making isoamyl acetate, the banana ester, from an alcohol and acetic acid. Waft, never sniff.',
          steps: [
            {
              do: 'Weigh the alcohol into the flask',
              see: 'Amara tares the flask and pours in isoamyl alcohol (3-methylbutan-1-ol) until the balance reads 4.40 g, which is 0.050 mol. She adds more acetic acid than that, and a few drops of concentrated sulfuric acid.',
            },
            {
              do: 'Think about the quantities',
              ask: 'She used a good deal more acetic acid than alcohol. Why?',
              replies: ['It makes the flask easier to weigh', 'Extra reactant pushes the equilibrium toward ester', 'Acetic acid is the catalyst'],
              right: 1,
              why: 'The equilibrium is only K ≈ 4. Excess of the cheap acid pushes the reaction forward, so more of the costlier alcohol becomes ester. The sulfuric acid is the catalyst.',
            },
            {
              do: 'Heat under reflux for an hour',
              see: 'A condenser stands on the flask. The mixture boils gently and the vapor runs back down as liquid, so nothing escapes while the reaction runs.',
            },
            {
              do: 'Wash the cooled mixture with sodium bicarbonate',
              ask: 'The separatory funnel fizzes and Amara vents it. What is happening?',
              replies: ['The ester is boiling', 'Bicarbonate is reacting with the leftover acid, making CO₂', 'The ester is breaking down'],
              right: 1,
              why: 'Bicarbonate neutralizes the excess acetic and sulfuric acids, giving off CO₂. The funnel is vented because the gas builds pressure. The ester stays in the oily layer.',
            },
            {
              do: 'Waft the product toward you',
              see: 'A sweet, strong smell of ripe banana, a little like pear drops. The sharp vinegar smell is gone. This is isoamyl acetate.',
            },
          ],
          record: 'In your own words: why was the reaction left to reflux, and why was the product washed with bicarbonate?',
          after: 'The banana flavor in candy is often exactly this molecule, or one very like it.',
        },
      },
      {
        say: 'Now nitrogen. An amine is NH₃ with carbon groups in place of H. The lone pair on N takes a proton, so amines are bases, like ammonia.',
        board: {
          title: 'Amines',
          lines: [
            'Primary RNH₂ · secondary R₂NH · tertiary R₃N',
            'The lone pair makes them bases: RNH₂ + H⁺ → RNH₃⁺',
            'The conjugate acid has a pKa of about 10 to 11',
            'Fishy smell: trimethylamine. Lemon acid turns it into a salt',
          ],
        },
      },
      {
        say: 'That lemon-on-fish trick is real chemistry. The citric acid makes the amine an ammonium salt, which does not evaporate, so the smell is held down.',
      },
      { say: 'Amines matter in medicine. Many drugs are amines, often sold as hydrochloride salts, because the charged salt dissolves in water and stores well.' },
      {
        say: 'Join an acid derivative to an amine and you get an amide. Its N lone pair is pulled into the C=O, so it is not basic. It links amino acids.',
        board: {
          title: 'The acid derivatives, most reactive first',
          lines: [
            'Acid chloride > anhydride > ester ≈ acid > amide',
            'Mechanism: Nu adds, a tetrahedral intermediate forms,',
            '   then a leaving group goes and C=O comes back',
            'Aspirin: salicylic acid + acetic anhydride',
            'Nylon and proteins: amide bonds, strong and stable',
          ],
        },
      },
      {
        check: {
          ask: 'Ethylamine, CH₃CH₂NH₂, and acetamide, CH₃CONH₂, are each added to water. Which is the clearly stronger base?',
          replies: ['Acetamide, because of its C=O', 'Ethylamine, because its N lone pair is free', 'They are equal', 'Neither has a lone pair'],
          right: 1,
          why: 'In acetamide the N lone pair is pulled into the C=O by resonance, so it hardly takes a proton. In ethylamine the lone pair is free, so it is a base.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a carboxylic acid so much more acidic than an alcohol, when both have an O–H?',
          look: ['carboxylate', 'resonance', 'charge', 'stable', 'two oxygens'],
          model: 'When the acid gives up H⁺, the carboxylate left behind can spread its negative charge over two oxygens by resonance. An alkoxide from an alcohol keeps its charge on one oxygen. A spread charge is steadier, so the acid gives up its H⁺ much more easily.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last lesson: how you prove which of these molecules you actually made, with light, magnets and a scale for single molecules.' },
    ],
    recap: [
      'A carboxylic acid is weak but far stronger than an alcohol: its carboxylate spreads the charge over two oxygens.',
      'Fischer esterification is reversible (K ≈ 4). Excess reactant or removing water pushes it right. Hot NaOH breaks an ester for good: saponification.',
      'Amines are bases through their N lone pair. An amide’s lone pair is tied up in the C=O, so it is not basic.',
      'Reactivity of acid derivatives: acid chloride > anhydride > ester ≈ acid > amide.',
    ],
    words: [
      { term: 'carboxylic acid', means: 'a compound with a C=O and an –OH on the same carbon: R–COOH' },
      { term: 'carboxylate', means: 'the anion RCOO⁻ left when a carboxylic acid loses H⁺' },
      { term: 'ester', means: 'a compound with C=O and an –OR on the same carbon; many smell fruity' },
      { term: 'Fischer esterification', means: 'making an ester from an acid and an alcohol with an acid catalyst; reversible' },
      { term: 'saponification', means: 'breaking an ester with a strong base to give an alcohol and a carboxylate salt: soap making' },
      { term: 'amine', means: 'a compound with a nitrogen bonded to carbon groups and a free lone pair; a base' },
      { term: 'amide', means: 'a C=O bonded to a nitrogen; the link in proteins and nylon' },
    ],
    homework: {
      deed: 'Read a soap label and write the baking soda and vinegar reaction',
      how: 'Two parts. (1) Read the ingredient list of a bar of soap and a bottle of vinegar, and write which functional groups each one’s main ingredient has. (2) Stir a teaspoon of baking soda into half a cup of vinegar and watch the fizz: write the acid-base equation, and say why bicarbonate reacts with acetic acid. Wear glasses, and never mix cleaners.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem202-4',
    title: 'Spectroscopy: NMR, IR and mass spectrometry',
    minutes: 14,
    goals: [
      'Read the key bands of an infrared spectrum',
      'Use shift, integration and splitting in a proton NMR spectrum',
      'Use a molecular ion and its isotope pattern to find a formula',
    ],
    steps: [
      {
        say: 'You can now make molecules. The last skill is proving what you made. Three instruments do it: infrared, NMR and mass spectrometry.',
        board: {
          title: 'CHEM 202 · Lesson 4: Spectroscopy',
          lines: [
            'IR: which functional groups are present',
            'NMR: how the C and H atoms are arranged',
            'Mass spectrometry: the mass, and so the formula',
            'Together, they name an unknown',
          ],
        },
      },
      {
        say: 'Start with infrared. Bonds vibrate like springs, and each kind absorbs light at its own frequency. The plot shows dips there, in units of cm⁻¹.',
        board: {
          title: 'IR: the key bands (cm⁻¹)',
          lines: [
            'O–H alcohol: 3200–3550, broad and rounded',
            'O–H acid: 2500–3300, very broad',
            'N–H: 3300–3500 · C–H: 2850–3000',
            'C≡N and C≡C: 2100–2260',
            'C=O: 1670–1780, strong and sharp',
          ],
        },
      },
      {
        say: 'Where the C=O sits tells you which carbonyl: ketone 1715, aldehyde 1725, acid 1710, ester 1735 to 1745, amide lower, near 1650.',
      },
      { say: 'Below about 1500 is the fingerprint region, messy but unique to each molecule. Labs match it against a library to name a sample.' },
      {
        check: {
          ask: 'An IR spectrum shows a strong, sharp band at 1715 and nothing above 3100. Which compound fits?',
          replies: ['An alcohol', 'A carboxylic acid', 'A ketone', 'An amine'],
          right: 2,
          why: 'The band at 1715 is a carbonyl. With no broad O–H above 3100, it is not an acid or an alcohol, and there is no N–H. A ketone, such as acetone, fits.',
        },
      },
      {
        lab: {
          title: 'Mystery vials',
          at: 0,
          intro: 'Come to the demonstration table. Amara has two unlabeled vials and an infrared spectrometer that reads a single drop.',
          steps: [
            {
              do: 'Run a drop from vial A',
              see: 'A broad, rounded trough fills the region near 3300. There is no strong band near 1700. Several C–H dips show just under 3000.',
            },
            {
              do: 'Run a drop from vial B',
              see: 'A very strong, sharp dip stands at 1715, with C–H dips just under 3000. There is nothing above 3100.',
            },
            {
              do: 'Decide which vial is the alcohol',
              ask: 'One vial is propan-2-ol and one is acetone. Which is which?',
              replies: ['A is acetone, B is the alcohol', 'A is propan-2-ol, B is acetone', 'Both are alcohols', 'Both are ketones'],
              right: 1,
              why: 'The broad band at 3300 in A is O–H, so A is propan-2-ol. The sharp 1715 band in B is C=O, so B is acetone.',
            },
            {
              do: 'Oxidize vial A and run it again',
              see: 'Tobias warms a sample of A with chromate until the orange turns green and extracts the product. Its spectrum has lost the 3300 band and gained a sharp band at 1715.',
            },
            {
              do: 'Say what the change shows',
              ask: 'What happened to the molecules?',
              replies: ['The alcohol was oxidized to a ketone', 'The ketone was reduced to an alcohol', 'The alcohol became an acid', 'Nothing changed'],
              right: 0,
              why: 'A secondary alcohol oxidizes to a ketone: the O–H band vanishes and a C=O band appears. The product’s spectrum now matches vial B.',
            },
          ],
          record: 'In your own words: which two features told you A was an alcohol and B a ketone?',
          after: 'Chemists use exactly this to follow a reaction: one band goes, another comes, and the flask is done.',
        },
      },
      {
        say: 'Now NMR. Hydrogen nuclei are tiny magnets. In a strong field they absorb radio waves at a frequency set by their surroundings. MRI is the same trick.',
        board: {
          title: 'Proton NMR: four things to read',
          lines: [
            'Number of signals = kinds of H in the molecule',
            'Position (δ, ppm): the H’s surroundings',
            'Area (integration): how many H in the signal',
            'Splitting: n neighbor H make n + 1 lines',
          ],
        },
      },
      { say: 'Areas count hydrogens. Ethyl acetate’s three signals have areas 3 : 3 : 2, which adds up to the eight H in its formula.' },
      {
        say: 'Position first. An H near an electron-pulling atom is pulled to a higher shift. A few rough landmarks cover most of what you will see.',
        board: {
          title: 'Typical ¹H shifts (ppm)',
          lines: [
            '0.9–1.5: C–H on an ordinary chain',
            '2.0–2.5: C–H next to a C=O',
            '3.3–4.5: C–H on a carbon bonded to O',
            '4.5–6.5: on a C=C · 6.5–8: on a benzene ring',
            '9–10: aldehyde H · 10–12: acid O–H',
          ],
        },
      },
      {
        say: 'Here is a real case: ethyl acetate, CH₃COOCH₂CH₃. Three kinds of H, so three signals. We will read each one.',
        board: {
          title: 'Ethyl acetate, CH₃C(=O)OCH₂CH₃',
          lines: [
            '1.26 ppm, triplet, 3H: CH₃ of the ethyl, next to a CH₂',
            '2.05 ppm, singlet, 3H: CH₃ on the C=O, no neighbors',
            '4.12 ppm, quartet, 2H: CH₂ bonded to O, next to a CH₃',
            'IR: strong 1740 (ester C=O), no O–H',
          ],
        },
      },
      {
        check: {
          ask: 'An NMR signal is a triplet integrating to 3H. What do its neighbors look like?',
          replies: ['One neighboring H', 'Two neighboring H', 'Three neighboring H', 'No neighbors'],
          right: 1,
          why: 'The n + 1 rule: a triplet is three lines, so n = 2. Two neighboring H split it. A CH₃ next to a CH₂ gives exactly this, as in an ethyl group.',
        },
      },
      {
        say: 'Carbon-13 NMR is simpler: each kind of carbon gives one line, and a carbonyl carbon lands at 160 to 220 ppm. Ethyl acetate shows four lines.',
      },
      {
        say: 'Last, mass spectrometry. Molecules become charged ions, and a detector sorts them by mass over charge, m/z. The tallest peak is not the heaviest.',
        board: {
          title: 'Mass spectrometry',
          lines: [
            'Molecular ion M⁺: the whole molecule, minus an electron',
            'Its m/z is the molecular mass',
            'Smaller peaks: fragments, broken in predictable places',
            'Bromine: peaks two apart, equal height (⁷⁹Br, ⁸¹Br)',
            'Chlorine: two apart, about 3 : 1 (³⁵Cl, ³⁷Cl)',
          ],
        },
      },
      { say: 'Fragments help too. Ethyl acetate, molecular ion 88, gives a tall peak at 43: the CH₃CO⁺ piece. Fragments are clues to the pieces inside.' },
      {
        check: {
          ask: 'A mass spectrum shows two peaks of about equal height, at m/z 108 and 110. What element does the molecule contain?',
          replies: ['Chlorine', 'Bromine', 'Nitrogen', 'Sulfur'],
          right: 1,
          why: 'A pair two mass units apart in a 1 : 1 ratio is the signature of bromine, which is half ⁷⁹Br and half ⁸¹Br. Chlorine would show about 3 : 1.',
        },
      },
      {
        solve: {
          title: 'Build the formula',
          prompt: 'A compound has C₄ and O₂ and a molecular ion at m/z 88. Using C = 12 and O = 16, how many hydrogens does it have?',
          answer: 8,
          unit: 'H',
          hints: [
            'The molecular mass is 88. Four carbons weigh 48, and two oxygens weigh 32.',
            '88 − 48 − 32 = ? Each H weighs 1.',
          ],
          solution: '4 × 12 = 48, and 2 × 16 = 32. 88 − 48 − 32 = 8, so there are 8 H. The formula is C₄H₈O₂, with (2 × 4 + 2 − 8) ÷ 2 = 1 degree of unsaturation. That fits the ester ethyl acetate.',
          after: 'That one degree of unsaturation plus the IR band at 1740 is the C=O of the ester. Each tool narrows the field.',
        },
      },
      {
        solve: {
          title: 'Name the unknown',
          prompt: 'An unknown is C₃H₆O. Its IR shows a strong sharp band at 1715 and no O–H. Its proton NMR shows a single signal, a singlet of 6H at 2.1 ppm. Name the compound.',
          answer: 'acetone',
          accept: ['propanone', 'propan-2-one', '2-propanone', 'dimethyl ketone'],
          hints: [
            'One signal means every H is the same kind. The 1715 band says there is a ketone C=O.',
            'Two CH₃ groups, one on each side of a C=O. That is a three-carbon ketone.',
          ],
          solution: 'The 1715 band shows a ketone. A single 6H singlet at 2.1 ppm means two identical CH₃ groups on the C=O, with no neighboring H: CH₃–CO–CH₃, acetone (propanone).',
          after: 'Three clues and a one-line answer: that is what a spectrum is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what question does each of IR, NMR and mass spectrometry answer about an unknown molecule?',
          look: ['functional group', 'hydrogen', 'mass', 'carbon', 'formula'],
          model: 'IR shows which functional groups are present, from bands such as O–H and C=O. NMR shows how the carbon and hydrogen atoms are arranged and how many of each there are. Mass spectrometry gives the molecular mass, and so the formula, and tells you if bromine or chlorine is present.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Organic II, and the end of the carbon sequence for now. Find the groups, follow the electrons, and prove it with a spectrum. Goggles off.' },
    ],
    recap: [
      'IR shows functional groups: a broad O–H near 3300, a sharp C=O near 1700, whose exact place tells ketone from ester from amide.',
      'Proton NMR: signals show kinds of H, shift shows the surroundings, area shows counts, and n neighbors split a signal into n + 1.',
      'Mass spectrometry: the molecular ion gives the mass. A 1 : 1 pair two apart means Br, and a 3 : 1 pair means Cl.',
      'Combine the formula, the degrees of unsaturation and all three spectra to name an unknown.',
    ],
    words: [
      { term: 'infrared spectroscopy', means: 'a method that finds functional groups by the infrared light their bonds absorb' },
      { term: 'wavenumber', means: 'the position of an IR band in cm⁻¹; the unit that the plot is drawn in' },
      { term: 'NMR spectroscopy', means: 'a method that uses nuclear spins in a magnetic field to map how the H and C atoms are arranged' },
      { term: 'chemical shift', means: 'the position of an NMR signal in ppm; it depends on the nearby atoms' },
      { term: 'integration', means: 'the area of an NMR signal, which is proportional to the number of H giving it' },
      { term: 'splitting', means: 'the n + 1 pattern from n neighboring hydrogens on adjacent carbons' },
      { term: 'molecular ion', means: 'M⁺, the intact molecule in a mass spectrometer, whose m/z is the molecular mass' },
    ],
    homework: {
      deed: 'Read real spectra of a molecule you know',
      how: 'Go to the free NIST Chemistry WebBook and search ethanol. Open its infrared spectrum and mark the broad O–H band near 3300 and the C–H bands near 2900. Open its mass spectrum and find the molecular ion at m/z 46. Then search acetone and mark its C=O band at 1715. Write one line saying how each spectrum matches the structure.',
      link: 'https://webbook.nist.gov/chemistry/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these rings is aromatic?',
    replies: ['Cyclohexene', 'Cyclohexane', 'Cyclooctatetraene', 'Pyridine'],
    right: 3,
    why: 'Pyridine is flat, with a closed loop of p-orbitals and 6 π electrons, so it follows the 4n + 2 rule. Cyclooctatetraene has 8 and puckers, so it is not.',
  },
  {
    ask: 'Nitrobenzene is brominated with Br₂ and FeBr₃. Where does the bromine mainly go?',
    replies: ['Ortho to the nitro group', 'Para to the nitro group', 'Meta to the nitro group', 'On the nitro group'],
    right: 2,
    why: 'The nitro group pulls electrons, so it slows the ring and directs the new group meta. The product is 3-bromonitrobenzene.',
  },
  {
    ask: 'Benzene is treated with CH₃COCl and AlCl₃. What is the main product?',
    replies: ['Toluene', 'Benzoic acid', 'Acetophenone, an aryl ketone', 'Chlorobenzene'],
    right: 2,
    why: 'This is Friedel–Crafts acylation: the acetyl group, CH₃CO–, replaces an H on the ring, giving the ketone acetophenone.',
  },
  {
    ask: 'Cyclohexanone is treated with NaBH₄, then dilute acid. What forms?',
    replies: ['Cyclohexanol', 'Cyclohexane', 'Cyclohexene', 'Cyclohexanoic acid'],
    right: 0,
    why: 'Hydride adds to the C=O, and acid then gives the OH. A ketone becomes a secondary alcohol, here cyclohexanol.',
  },
  {
    ask: 'CH₃CH₂MgBr reacts with acetone, followed by dilute acid. What is the product?',
    replies: ['Pentan-2-ol, a secondary alcohol', '2-methylbutan-2-ol, a tertiary alcohol', 'Butanone', 'Pentan-1-ol'],
    right: 1,
    why: 'The ethyl group adds to the carbonyl carbon of a ketone. That carbon ends up with three carbon groups and an OH: (CH₃)₂C(OH)CH₂CH₃, a tertiary alcohol.',
  },
  {
    ask: 'Which compound gives a silver mirror with Tollens’ reagent?',
    replies: ['Butanal', 'Butanone', 'Butan-2-ol', 'Butyl acetate'],
    right: 0,
    why: 'Butanal is an aldehyde, with an H on its carbonyl carbon, so it is easily oxidized and reduces Ag⁺ to silver. The others have no such H.',
  },
  {
    ask: 'Why is acetic acid far more acidic than ethanol?',
    replies: ['It is a larger molecule', 'It has a C–H bond', 'Its carboxylate spreads charge over two oxygens', 'It has no O–H'],
    right: 2,
    why: 'Losing H⁺ leaves a carboxylate whose negative charge is shared by two oxygens through resonance. An ethoxide keeps its charge on one oxygen, so it is a less steady ion.',
  },
  {
    ask: 'An acid and an alcohol are heated with a catalyst, and the equilibrium constant for the ester is about 4. Which change gives more ester?',
    replies: ['Removing the catalyst', 'Using a large excess of the alcohol', 'Adding water', 'Cooling it to a stop'],
    right: 1,
    why: 'Esterification is reversible. A large excess of one reactant, or taking out the water, shifts it toward ester by Le Chatelier’s principle. Water pushes it back.',
  },
  {
    ask: 'Which is the stronger base?',
    replies: ['Ethylamine, CH₃CH₂NH₂', 'Acetamide, CH₃CONH₂', 'Acetic acid', 'Ethyl acetate'],
    right: 0,
    why: 'Ethylamine’s N lone pair is free to take a proton. In acetamide the lone pair is tied up in the C=O, so the amide is not basic.',
  },
  {
    ask: 'A compound shows M⁺ peaks at m/z 108 and 110 in a 1 : 1 ratio. Its proton NMR has a 3H triplet and a 2H quartet. What is it?',
    replies: ['Chloroethane', '1-bromopropane', 'Ethyl acetate', 'Bromoethane'],
    right: 3,
    why: 'The 1 : 1 pair two apart means Br. The triplet and quartet are an ethyl group. C₂H₅Br weighs 108 or 110 with ⁷⁹Br or ⁸¹Br: bromoethane.',
  },
];
