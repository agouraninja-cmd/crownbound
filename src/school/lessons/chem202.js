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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem202-5',
    title: 'Planning a ring synthesis in the right order',
    minutes: 13,
    goals: [
      'Choose the order of steps that puts two groups where you want them',
      'Avoid the two Friedel–Crafts traps by acylating, then reducing',
      'Work out the overall yield of a route from each step’s yield',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you predicted one ring reaction at a time. Now you chain them, and the order of the steps decides what you get.',
        board: {
          title: 'CHEM 202 · Lesson 5: Ring synthesis',
          lines: [
            'Unit 2 · Practice',
            'Order decides which isomer you make',
            'Friedel–Crafts: when it fails and how to fix it',
            'Yields multiply along a route',
          ],
        },
      },
      { say: 'A synthesis is a route from a cheap starting material to a target. Every step must work on the molecule as it stands at that moment.' },
      { say: 'Your tool from Lesson 1 is the directing effect. Before every arrow, ask: what does the group already on the ring send the next group to?' },
      {
        say: 'Take two targets from benzene: 1-bromo-3-nitrobenzene and 1-bromo-4-nitrobenzene. Same two groups, different order.',
        board: {
          title: 'Same groups, different order',
          lines: [
            'Meta target: nitrate first (NO₂ is a meta director)',
            '   then Br₂/FeBr₃ puts Br meta to the nitro',
            'Para target: brominate first (Br is ortho/para)',
            '   then HNO₃/H₂SO₄; para and ortho both form',
            'Para is separated out by crystallizing (mp 127 °C vs 43 °C)',
          ],
        },
      },
      { say: 'Notice that the para route never gives a pure product. Ortho forms too. A chemist separates them, and the lost ortho counts against the yield.' },
      {
        say: 'Order allows a trick. Nitrating toluene gives ortho and para. Oxidize the methyl to –COOH afterward, and you hold para-nitrobenzoic acid.',
        board: {
          title: 'Order and the oxidation trick',
          lines: [
            'Nitrate toluene, keep the para isomer',
            'Then KMnO₄ turns the CH₃ into COOH',
            'Result: 4-nitrobenzoic acid',
            'Oxidize first and COOH directs meta: 3-nitrobenzoic acid',
          ],
        },
      },
      {
        check: {
          ask: 'You want 4-nitrobenzoic acid starting from toluene. Which order works?',
          replies: ['Oxidize to benzoic acid, then nitrate', 'Nitrate, separate the para isomer, then oxidize', 'Brominate, then nitrate, then oxidize', 'Nitrate twice, then oxidize'],
          right: 1,
          why: 'COOH is a meta director, so nitrating after oxidizing gives the meta acid. The methyl group steers nitro to para, so nitrate first, then oxidize.',
        },
      },
      { say: 'Two traps wait for you in Friedel–Crafts. Alkyl groups rearrange, and the product reacts faster than the starting material, so you get more than one.' },
      {
        say: 'Chloropropane plus AlCl₃ gives mostly isopropylbenzene, not propylbenzene. The fix is to acylate, which cannot rearrange, and then reduce the C=O.',
        board: {
          title: 'Acylate, then reduce',
          lines: [
            'Alkylation: carbocations rearrange, ring over-alkylates',
            'Acylation: the acylium ion does not rearrange',
            'The ketone deactivates the ring: it stops after one',
            'Then reduce C=O to CH₂: Zn(Hg)/HCl or N₂H₄/KOH, heat',
            'Net: n-propylbenzene from propanoyl chloride',
          ],
        },
      },
      {
        check: {
          ask: 'Which route gives n-butylbenzene cleanly?',
          replies: ['Benzene + 1-chlorobutane + AlCl₃', 'Benzene + butanoyl chloride + AlCl₃, then Zn(Hg)/HCl', 'Benzene + butanoyl chloride + AlCl₃ only', 'Nitrobenzene + 1-chlorobutane + AlCl₃'],
          right: 1,
          why: 'Direct alkylation rearranges toward a branched product. Acylating first keeps the chain straight, and the reduction then turns C=O into CH₂. Nitrobenzene is too deactivated.',
        },
      },
      { say: 'One more limit: Friedel–Crafts does not work on rings carrying strong pullers like NO₂, or on anilines, whose nitrogen ties up the AlCl₃.' },
      {
        say: 'Last piece: yields. A route is only as good as the product of its steps, so every extra step costs you material.',
        board: {
          title: 'Yields multiply',
          lines: [
            'Two steps at 70% and 80%: 0.70 × 0.80 = 56%',
            'Three steps at 80% each: 51%',
            'Ortho isomer thrown away counts as a loss',
            'Prefer the shorter route when both work',
          ],
        },
      },
      {
        solve: {
          title: 'Overall yield of a two-step route',
          prompt: 'Benzene is acylated with propanoyl chloride in 85% yield. The ketone is then reduced to propylbenzene in 70% yield. What is the overall yield from benzene?',
          answer: 59.5,
          tolerance: 0.3,
          unit: '%',
          hints: ['Multiply the two yields as fractions: 0.85 × 0.70.', '0.85 × 0.70 = 0.595. Turn it into a percent.'],
          solution: 'Overall yield = 0.85 × 0.70 = 0.595, or 59.5%. Each step works on what the step before left, so the yields multiply.',
        },
      },
      {
        solve: {
          title: 'How much propylbenzene?',
          prompt: 'You start the reduction with 5.00 g of propiophenone (134.18 g/mol). The product is propylbenzene (120.19 g/mol), formed 1 : 1, in 70% yield. How many grams do you collect?',
          answer: 3.13,
          tolerance: 0.05,
          unit: 'g',
          hints: ['Moles of ketone: 5.00 ÷ 134.18. The ratio is 1 : 1.', 'About 0.03726 mol × 120.19 g/mol is the possible mass. Then take 70% of it.'],
          solution: '5.00 ÷ 134.18 = 0.03726 mol. Possible product: 0.03726 × 120.19 = 4.48 g. At 70%: 4.48 × 0.70 = 3.13 g.',
          after: 'You carried a yield into a mass. Chemists do this every time they plan a bench day.',
        },
      },
      {
        lab: {
          title: 'Making 4-bromonitrobenzene in order',
          at: 1,
          intro: 'Come to the fume hood. Tobias will make the para target, bromine first, and we will watch why the order matters.',
          steps: [
            {
              do: 'Brominate benzene with Br₂ and FeBr₃',
              see: 'Red-brown bromine fades. The mixture is washed with base and dried. Clear bromobenzene remains, boiling at about 156 °C.',
            },
            {
              do: 'Nitrate the bromobenzene, cold and slowly',
              ask: 'Bromine is an ortho/para director. Which products form?',
              replies: ['Mainly meta-bromonitrobenzene', 'Ortho and para isomers', 'Only the para isomer'],
              right: 1,
              why: 'Halogens direct ortho and para, though they slow the ring. Both isomers form, with more para because it is less crowded.',
            },
            {
              do: 'Pour onto ice and filter the solid',
              see: 'A yellowish solid collects. It is a mixture of the two isomers with some oil.',
            },
            {
              do: 'Recrystallize from hot ethanol',
              see: 'On cooling, pale crystals come out. They melt at 126–127 °C. The low-melting ortho isomer stays dissolved in the ethanol.',
            },
            {
              do: 'Compare the melting point with the table',
              ask: 'The para isomer melts near 127 °C and the ortho near 43 °C. What do the crystals tell you?',
              replies: ['They are mostly the ortho isomer', 'They are the para isomer, and fairly pure', 'They are a mixture of both'],
              right: 1,
              why: 'A sharp melting point at 126–127 °C matches the para isomer. A mixture would melt low and over a wide range.',
            },
          ],
          record: 'In your own words: why did the order, bromine first, give the para product?',
          after: 'The melting point is the check on your own work. A sharp range at the book value means the separation worked.',
        },
      },
      { say: 'The mistake to catch: planning from the left. Plan from the target backward, asking at each arrow which group must already be on the ring.' },
      {
        note: {
          prompt: 'Pick a ring target with two groups. Write which goes on first and why.',
          example: 'Target: 3-nitroacetophenone. Acylate first, then nitrate, because the C=O is a meta director.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the same backward thinking for alcohols made from carbonyls and Grignards.' },
    ],
    recap: [
      'The order of steps decides which isomer forms, because each group steers the next one by its directing effect.',
      'To avoid rearrangement and over-alkylation, acylate with an acid chloride and then reduce the C=O to CH₂.',
      'Friedel–Crafts fails on rings with strong pullers like NO₂ and on anilines.',
      'Overall yield is the product of the step yields, so shorter routes win when both work.',
    ],
    words: [
      { term: 'synthesis', means: 'a planned route of reactions from a starting material to a target molecule' },
      { term: 'target', means: 'the molecule you are trying to make' },
      { term: 'acylation', means: 'putting an R–C=O group onto a molecule, as in Friedel–Crafts acylation' },
      { term: 'overall yield', means: 'the product of the yields of all steps in a route' },
      { term: 'recrystallize', means: 'purify a solid by dissolving it hot and letting crystals form as it cools' },
    ],
    homework: {
      deed: 'Plan three two-group benzene routes on paper',
      how: '1. Choose three targets: 1-bromo-3-nitrobenzene, 4-nitrobenzoic acid and n-propylbenzene.\n2. For each, write the steps in order from benzene or toluene, with reagents.\n3. Under each arrow, write what the group on the ring directs to.\n4. Give each step an assumed yield and multiply them for an overall yield.\n5. Check your routes against a textbook or a free organic chemistry site.\nPhotograph the page and keep it.',
      link: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem202-6',
    title: 'Planning alcohols from carbonyls and Grignards',
    minutes: 14,
    goals: [
      'Work backward from an alcohol to a carbonyl and a Grignard reagent',
      'Spot the groups that destroy a Grignard reagent',
      'Choose between NaBH₄ and LiAlH₄ for a molecule with two carbonyls',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you the moves: hydride and Grignard additions. Today you go backward from a target alcohol to the carbonyl you would need.',
        board: {
          title: 'CHEM 202 · Lesson 6: Alcohols from carbonyls',
          lines: [
            'Working backward: retrosynthesis',
            'What each carbonyl gives with a Grignard',
            'What a Grignard cannot live with',
            'Choosing the hydride',
          ],
        },
      },
      { say: 'Chemists plan backward. You look at the alcohol and ask which bond was just made. In a Grignard addition, that bond is C–C next to the C–OH.' },
      {
        say: 'The carbonyl you start with sets the class of alcohol you end with. Count what is on the carbon that carries the OH.',
        board: {
          title: 'What each carbonyl gives',
          lines: [
            'H₂C=O + RMgX → primary alcohol, one carbon longer',
            'Aldehyde + R′MgX → secondary alcohol',
            'Ketone + R′MgX → tertiary alcohol',
            'Ester + 2 R′MgX → tertiary, two R′ groups alike',
            'CO₂ + RMgX → carboxylic acid after H⁺',
          ],
        },
      },
      {
        say: 'Worked case: 3-methyl-3-pentanol. The carbon with the OH carries three carbon groups: a methyl and two ethyls. Any one of them can be the Grignard.',
        board: {
          title: 'Worked case: 3-methyl-3-pentanol',
          lines: [
            'C–OH carries CH₃, ethyl and ethyl: tertiary',
            'Route A: 3-pentanone + CH₃MgBr',
            'Route B: butanone + ethylMgBr',
            'Each ends with an acid workup',
            'Pick by cost: the cheaper ketone, the easier Grignard',
          ],
        },
      },
      { say: 'Choose the route by what you can buy and handle. A cheap ketone like acetone and a simple Grignard beat a rare ketone every time.' },
      {
        check: {
          ask: 'Which pair makes 2-pentanol, CH₃CH(OH)CH₂CH₂CH₃, after workup?',
          replies: ['Propanal + ethylmagnesium bromide', 'Acetone + ethylmagnesium bromide', 'Ethanal + propylmagnesium bromide', 'Formaldehyde + butylmagnesium bromide'],
          right: 2,
          why: 'An aldehyde gives a secondary alcohol. Ethanal supplies CH₃–CH(OH), propyl the rest. Propanal with ethyl gives 3-pentanol; acetone gives a tertiary alcohol.',
        },
      },
      { say: 'Now what kills a Grignard. It is a very strong base, so any acidic hydrogen on anything in the flask will protonate it and ruin it.' },
      {
        say: 'Remember Unit 1: a Grignard in water is just an alkane. The same happens with any acidic hydrogen.',
        board: {
          title: 'Grignard dealbreakers',
          lines: [
            'Water, alcohols, carboxylic acids, phenols',
            'Amines with N–H, and terminal alkynes',
            'A second carbonyl in the same molecule',
            'So the glassware and ether are dried first',
          ],
        },
      },
      {
        check: {
          ask: 'Why can you not make a Grignard reagent from HOCH₂CH₂CH₂Br?',
          replies: ['Magnesium does not react with bromides', 'The O–H proton would destroy the Grignard as it forms', 'Primary bromides always rearrange', 'The product would be too stable'],
          right: 1,
          why: 'The O–H hydrogen is acidic enough to protonate the carbon–magnesium bond. The alcohol would have to be protected first.',
        },
      },
      { say: 'The usual fix is a protecting group: hide the O–H as an ether that survives the Grignard, then take it off at the end.' },
      { say: 'Now hydrides. NaBH₄ reduces aldehydes and ketones but, under mild conditions, leaves esters alone. LiAlH₄ reduces esters and acids too.' },
      {
        say: 'Ethyl 3-oxobutanoate has a ketone and an ester. If you want only the ketone changed, the choice of reagent is the whole plan.',
        board: {
          title: 'Choosing the hydride',
          lines: [
            'NaBH₄, ethanol: aldehydes and ketones only',
            'LiAlH₄, dry ether: also esters, acids, amides',
            'Both ketone and ester present, want only the ketone:',
            '   NaBH₄ gives ethyl 3-hydroxybutanoate',
            'LiAlH₄ would give the diol',
          ],
        },
      },
      {
        check: {
          ask: 'You must reduce the ketone in a molecule that also has an ester, leaving the ester. Which reagent?',
          replies: ['LiAlH₄ in dry ether', 'NaBH₄ in ethanol', 'CH₃MgBr in ether', 'Water with a little acid'],
          right: 1,
          why: 'NaBH₄ is mild and selective for ketones and aldehydes. LiAlH₄ and a Grignard would also attack the ester.',
        },
      },
      {
        lab: {
          title: 'Running and quenching a Grignard addition',
          at: 1,
          intro: 'Come to the fume hood. Tobias is adding acetone to ethylmagnesium bromide. Ether burns easily, so there are no flames anywhere near.',
          steps: [
            {
              do: 'Flush oven-dried glassware with nitrogen',
              see: 'The flask, condenser and funnel come out of the oven hot and are flushed with dry nitrogen as they cool. No moisture is left inside.',
            },
            {
              do: 'Add the acetone drop by drop on ice',
              see: 'The ether near the drops begins to bubble gently and the mixture turns cloudy. The reaction is giving off heat, so the addition is slow.',
            },
            {
              do: 'Quench with saturated ammonium chloride',
              ask: 'Why is saturated ammonium chloride added slowly, not just water poured in?',
              replies: ['Water would not react at all', 'A mild acid: frees the alcohol, dissolves Mg salts, no violent surge', 'Ammonium chloride makes more product'],
              right: 1,
              why: 'Left-over Grignard reacts violently with water. Ammonium chloride is only weakly acidic, and it keeps the magnesium salts dissolved, so the layers separate cleanly.',
            },
            {
              do: 'Shake in a funnel and let the layers settle',
              ask: 'Ether is lighter than water, density about 0.71. Which layer holds your alcohol?',
              replies: ['The bottom layer', 'The top layer', 'Neither, it is a solid'],
              right: 1,
              why: 'Diethyl ether floats on water, so the product-bearing ether layer is on top. Never discard a layer until you have your product in hand.',
            },
          ],
          record: 'In your own words: name two things done to keep water away from the Grignard.',
          after: 'The product is 2-methyl-2-butanol. Every Grignard run is this same dry, slow, cold routine.',
        },
      },
      { say: 'The pattern is dry, cold, slow, then a gentle quench. Most failed Grignards come from skipping one of those four.' },
      { say: 'Now numbers. A bench chemist plans amounts before touching a flask: a theoretical yield, then the volume of reagent to measure out.' },
      {
        solve: {
          title: 'Theoretical yield of the alcohol',
          prompt: '4.00 g of acetone (58.08 g/mol) reacts with an excess of ethylmagnesium bromide. The product, 2-methyl-2-butanol, is 88.15 g/mol and forms 1 : 1. What is the theoretical yield?',
          answer: 6.07,
          tolerance: 0.05,
          unit: 'g',
          hints: ['Moles of acetone: 4.00 ÷ 58.08. The Grignard is in excess, so acetone limits.', '0.06887 mol × 88.15 g/mol gives the possible mass.'],
          solution: '4.00 ÷ 58.08 = 0.06887 mol. The ratio is 1 : 1, so 0.06887 × 88.15 = 6.07 g is the most you could collect.',
        },
      },
      {
        solve: {
          title: 'How much Grignard solution?',
          prompt: 'For the same 4.00 g of acetone (0.06887 mol) you want a 20% excess of Grignard reagent. The solution is 3.0 M. How many mL do you measure out?',
          answer: 27.5,
          tolerance: 0.3,
          unit: 'mL',
          hints: ['With a 20% excess you need 1.20 × 0.06887 mol of Grignard.', '0.08265 mol ÷ 3.0 mol/L gives liters. Multiply by 1000.'],
          solution: '0.06887 × 1.20 = 0.08265 mol. Volume = 0.08265 ÷ 3.0 = 0.02755 L = 27.5 mL.',
          after: 'A small excess covers the traces of moisture that always get in.',
        },
      },
      {
        note: {
          prompt: 'Pick an alcohol and write two different carbonyl + Grignard routes to it.',
          example: '2-methyl-2-butanol: acetone + ethylMgBr, or butanone + methylMgBr.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: pulling a mixture apart with acids and bases, the cleanup step every real synthesis needs.' },
    ],
    recap: [
      'Work backward: count the groups on the C–OH carbon to see which carbonyl and which Grignard make it.',
      'Aldehydes give secondary, ketones tertiary, and formaldehyde primary alcohols; an ester takes two Grignards.',
      'Any acidic hydrogen, including water and O–H, destroys a Grignard, so dry everything and watch for those groups.',
      'NaBH₄ reduces aldehydes and ketones only; LiAlH₄ also reduces esters and acids.',
    ],
    words: [
      { term: 'retrosynthesis', means: 'planning a synthesis by working backward from the target molecule' },
      { term: 'workup', means: 'the steps after a reaction that quench it and separate the product' },
      { term: 'quench', means: 'to stop a reaction on purpose, often by adding water or a mild acid' },
      { term: 'protecting group', means: 'a temporary change that hides a reactive group during another step' },
      { term: 'excess', means: 'more of a reagent than the reaction needs' },
    ],
    homework: {
      deed: 'Write a Grignard retrosynthesis sheet for five alcohols',
      how: '1. Draw or write these alcohols: 1-butanol, 2-butanol, 3-methyl-3-pentanol, triphenylmethanol and 2-methyl-2-propanol.\n2. For each, name a carbonyl compound and a Grignard reagent that would make it.\n3. For the tertiary ones, write a second route.\n4. Write one thing in the molecule that would stop each route if present.\nPhotograph the page. Check your answers against a textbook.',
      link: 'https://www.masterorganicchemistry.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem202-7',
    title: 'Separating acids, bases and neutrals',
    minutes: 13,
    goals: [
      'Choose the right base or acid to pull a compound into water',
      'Plan an extraction that separates an acid, a base and a neutral',
      'Predict which layer is which and how to recover each compound',
    ],
    steps: [
      {
        say: 'Almost every reaction ends in a mess: product, leftovers and byproducts together. Today is the cleanup tool chemists use most, acid–base extraction.',
        board: {
          title: 'CHEM 202 · Lesson 7: Acid–base extraction',
          lines: [
            'Charged compounds go into water',
            'Neutral compounds stay in the organic layer',
            'Matching the base or acid to the compound',
            'Which layer is which, and what to recover',
          ],
        },
      },
      { say: 'The idea rests on one fact from Unit 1: an ion dissolves in water, and a neutral organic molecule mostly does not.' },
      {
        say: 'A carboxylic acid with base becomes a carboxylate salt, which is water-soluble. An amine with acid becomes an ammonium salt, also water-soluble.',
        board: {
          title: 'Turning a compound into an ion',
          lines: [
            'RCOOH + NaHCO₃ → RCOO⁻ Na⁺ (into water) + CO₂',
            'R–NH₂ + HCl → R–NH₃⁺ Cl⁻ (into water)',
            'Neutral compounds stay in the ether or DCM layer',
            'Add the opposite reagent to get the neutral form back',
          ],
        },
      },
      { say: 'Which base to use comes from the pKa values of Unit 1. A base only pulls a proton off an acid stronger than its own conjugate acid.' },
      {
        say: 'Carbonic acid has a pKa around 6.4. So bicarbonate takes the proton from a carboxylic acid at about 4.5, but not from a phenol at about 10.',
        board: {
          title: 'Choosing the base',
          lines: [
            'NaHCO₃ (carbonic acid pKa ≈ 6.4): carboxylic acids only',
            'NaOH (water pKa ≈ 15.7): carboxylic acids and phenols',
            'Carboxylic acids pKa ≈ 4–5; phenols ≈ 10',
            'The weaker base gives you a cleaner separation',
          ],
        },
      },
      {
        check: {
          ask: 'An ether solution holds benzoic acid, phenol and toluene. You shake it with aqueous NaHCO₃. What moves into the water?',
          replies: ['Phenol only', 'Toluene only', 'Benzoic acid only', 'Benzoic acid and phenol'],
          right: 2,
          why: 'Bicarbonate is strong enough to deprotonate benzoic acid (pKa about 4.2) but not phenol (about 10). Toluene is neutral and stays in the ether.',
        },
      },
      {
        say: 'Worked case: a flask holds benzoic acid, aniline and naphthalene in ether. Pull them apart one at a time, in an order that makes each ionic only once.',
        board: {
          title: 'Acid, base and neutral in one flask',
          lines: [
            '1. Shake the ether with aqueous NaHCO₃: acid leaves',
            '2. Shake the ether with aqueous HCl: aniline leaves',
            '3. Ether now holds naphthalene: dry, evaporate',
            '4. Acidify the bicarbonate layer: benzoic acid appears',
            '5. Basify the HCl layer: aniline separates',
          ],
        },
      },
      {
        check: {
          ask: 'The bicarbonate layer holds sodium benzoate. How do you get benzoic acid back?',
          replies: ['Add more NaHCO₃', 'Add concentrated HCl until it is acidic', 'Evaporate it to a salt and stop', 'Add ether without changing anything'],
          right: 1,
          why: 'Adding strong acid puts the proton back on the carboxylate. Benzoic acid is not very soluble in water, so it comes out as a solid.',
        },
      },
      { say: 'Which layer is on top depends on density. Ether is lighter than water, so it floats. Dichloromethane is heavier at about 1.33, so it sinks below.' },
      { say: 'If you cannot tell, drop a little water into the funnel and watch where it goes. Never throw away any layer until you have your product.' },
      { say: 'Safety: bicarbonate gives off CO₂, so the funnel builds pressure. Invert it, open the stopcock and vent often, pointing the stem into the hood.' },
      { say: 'One caution: a strong base left in contact can hydrolyze an ester you want to keep. Shake briefly and separate promptly.' },
      {
        check: {
          ask: 'A funnel holds dichloromethane and an aqueous layer, and you cannot tell which is which. What do you do?',
          replies: ['Throw away the layer you think is water', 'Add a few drops of water and see which layer they join', 'Heat the funnel to separate them', 'Shake harder until they mix'],
          right: 1,
          why: 'A drop of water joins the water layer, so you can tell them apart. Discarding a guessed layer can throw your product away.',
        },
      },
      { say: 'After the last wash, dry the ether with anhydrous magnesium sulfate, filter, and evaporate. What is left is your neutral compound.' },
      { say: 'Then check it: each recovered solid should melt sharply at its book value. A wide, low range says it is still mixed.' },
      {
        lab: {
          title: 'A demonstration: the separatory funnel',
          at: 0,
          intro: 'Come to the demonstration table. I will run the acid and base separation in a funnel, and you tell me where each compound goes.',
          steps: [
            {
              do: 'Shake the ether mixture with sodium bicarbonate',
              see: 'The funnel is inverted, vented, and shaken. Bubbles of CO₂ escape at each vent. The layers settle, ether on top.',
            },
            {
              do: 'Run off the bottom layer into a flask',
              ask: 'The bottom layer is water. Which compound is now dissolved in it?',
              replies: ['Aniline', 'Sodium benzoate', 'Naphthalene'],
              right: 1,
              why: 'Bicarbonate converted benzoic acid to sodium benzoate, which dissolves in water. Aniline and naphthalene stay in the ether.',
            },
            {
              do: 'Add HCl to the water layer',
              see: 'White flakes of benzoic acid appear as the solution turns acidic. They are filtered and dried.',
            },
            {
              do: 'Shake the ether layer with dilute HCl',
              ask: 'Which compound moves into this new water layer?',
              replies: ['Aniline, as anilinium chloride', 'Naphthalene', 'Benzoic acid again'],
              right: 0,
              why: 'The acid protonates aniline to an ammonium salt, which is ionic and water-soluble. Naphthalene has no basic site, so it stays.',
            },
          ],
          record: 'In your own words: how does each compound end up in its own flask?',
          after: 'Three compounds, three flasks, and no column or machine. That is why this method is everywhere.',
        },
      },
      {
        solve: {
          title: 'How much bicarbonate?',
          prompt: 'A mixture holds 1.22 g of benzoic acid (122.12 g/mol). Sodium bicarbonate (84.01 g/mol) reacts 1 : 1. What is the least mass of NaHCO₃ needed to neutralize it?',
          answer: 0.84,
          tolerance: 0.02,
          unit: 'g',
          hints: ['Moles of benzoic acid: 1.22 ÷ 122.12.', '0.00999 mol of NaHCO₃ × 84.01 g/mol is the mass.'],
          solution: '1.22 ÷ 122.12 = 0.00999 mol. NaHCO₃ is 1 : 1, so 0.00999 × 84.01 = 0.84 g. In practice you use a good excess.',
        },
      },
      {
        solve: {
          title: 'Acid for the amine',
          prompt: 'The ether layer holds 0.931 g of aniline (93.13 g/mol). How many mL of 1.00 M HCl are needed to protonate all of it, at 1 : 1?',
          answer: 10.0,
          tolerance: 0.1,
          unit: 'mL',
          hints: ['Moles of aniline: 0.931 ÷ 93.13 = 0.0100 mol.', 'Volume = moles ÷ molarity, then convert liters to mL.'],
          solution: '0.931 ÷ 93.13 = 0.0100 mol. At 1.00 M, 0.0100 mol needs 0.0100 L = 10.0 mL. Use more in practice.',
          after: 'Always use a little extra. You want every molecule ionic.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does bicarbonate pull benzoic acid into water but leave phenol behind?',
          look: ['pKa', 'stronger', 'acid', 'base', 'carboxylate'],
          model: 'Benzoic acid has a pKa near 4, stronger than carbonic acid at about 6.4, so bicarbonate takes its proton and makes a water-soluble salt. Phenol, at about 10, is a weaker acid than carbonic acid, so bicarbonate cannot deprotonate it and it stays in the organic layer.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: putting IR, NMR and mass spectrometry together to solve an unknown from scratch.' },
    ],
    recap: [
      'Ions dissolve in water and neutral organics do not, so turning a compound into an ion moves it between layers.',
      'Bicarbonate removes carboxylic acids only; NaOH removes phenols too; HCl removes amines.',
      'Add the opposite reagent to a water layer to get the neutral compound back out of it.',
      'Know which layer is which, vent the funnel, and keep every layer until you have your product.',
    ],
    words: [
      { term: 'extraction', means: 'moving a compound from one liquid layer into another' },
      { term: 'separatory funnel', means: 'a glass funnel with a stopcock used to separate two liquid layers' },
      { term: 'aqueous layer', means: 'the water-based layer in a two-layer mixture' },
      { term: 'organic layer', means: 'the layer made of an organic solvent such as ether or dichloromethane' },
      { term: 'vent', means: 'to open the stopcock of an inverted funnel to release pressure' },
    ],
    homework: {
      deed: 'Plan an extraction flowchart for a three-compound mixture',
      how: '1. Imagine a flask in ether holding benzoic acid, 4-methylphenol (a phenol) and anisole (a neutral ether).\n2. Draw a flowchart: which wash first, which second, and what stays behind at each step.\n3. Use a pKa table to justify NaHCO₃ for one wash and NaOH for another.\n4. For each water layer, say what you add to get the compound back.\nKeep the chart as a photo or file.',
      link: 'https://organicchemistrydata.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem202-8',
    title: 'Solving an unknown from IR, NMR and mass together',
    minutes: 14,
    goals: [
      'Work out degrees of unsaturation from a formula',
      'Combine IR, NMR and a formula into one structure',
      'Catch the common traps in reading a spectrum',
    ],
    steps: [
      {
        say: 'In Lesson 4 you learned what each technique tells you. Today you use them together, in a fixed order, the way an analyst solves an unknown.',
        board: {
          title: 'CHEM 202 · Lesson 8: Solving an unknown',
          lines: [
            'A method that works every time',
            'Degrees of unsaturation from the formula',
            'A worked case, then two on your own',
            'Common traps in reading spectra',
          ],
        },
      },
      {
        say: 'Work in a fixed order so you never guess. Each step narrows the field before the next.',
        board: {
          title: 'A method for any unknown',
          lines: [
            '1. Formula and degrees of unsaturation',
            '2. IR: which functional groups are present',
            '3. NMR: how many signals, how many H, what neighbors',
            '4. Assemble the pieces into one structure',
            '5. Check every peak, then predict the spectrum back',
          ],
        },
      },
      { say: 'Degrees of unsaturation tell you the rings plus the double bonds. Each ring or double bond counts one, and a triple bond counts two.' },
      {
        say: 'For a formula CcHhNnXx the count is (2c + 2 + n − h − x) ÷ 2. Oxygen does not change it.',
        board: {
          title: 'Degrees of unsaturation (DoU)',
          lines: [
            'DoU = (2c + 2 + n − h − x) ÷ 2',
            'N adds one; H and halogens X subtract; O is ignored',
            'C₄H₈O₂: (8 + 2 − 8) ÷ 2 = 1, one C=O or one ring',
            'A benzene ring alone is 4',
            'Ring + C=O is 5',
          ],
        },
      },
      {
        check: {
          ask: 'What is the degrees of unsaturation of C₈H₈O₂, as in methyl benzoate?',
          replies: ['3', '4', '5', '6'],
          right: 2,
          why: '(2 × 8 + 2 − 8) ÷ 2 = 5. A benzene ring accounts for four and the C=O of the ester for one.',
        },
      },
      {
        say: 'Worked case: C₄H₈O₂, strong IR band at 1740, no broad O–H. NMR: a 3H singlet at 3.67, a 2H quartet at 2.32 and a 3H triplet at 1.14 ppm.',
        board: {
          title: 'Worked case: C₄H₈O₂',
          lines: [
            'DoU 1, strong IR band at 1740: an ester C=O',
            '3.67, 3H, singlet: O–CH₃ with no neighbors',
            '2.32, 2H, quartet; 1.14, 3H, triplet: an ethyl group',
            'The CH₂ at 2.3 sits next to the C=O, not next to O',
            'CH₃CH₂C(=O)OCH₃: methyl propanoate',
          ],
        },
      },
      { say: 'The chemical shift decided it. If the CH₂ were bonded to oxygen it would sit near 4.1 and the CH₃ beside the C=O would be a 3H singlet near 2.0.' },
      { say: 'That second compound is ethyl acetate from Lesson 4. Same formula, same IR band, different NMR. That is why NMR decides.' },
      {
        check: {
          ask: 'Two isomers of C₄H₈O₂ are esters. Which one shows a quartet near 4.1 ppm for 2H?',
          replies: ['Methyl propanoate', 'Ethyl acetate', 'Both of them', 'Neither of them'],
          right: 1,
          why: 'In ethyl acetate the CH₂ is bonded to the ester oxygen, which pulls its signal down to about 4.1. In methyl propanoate that CH₂ is next to the C=O and appears near 2.3.',
        },
      },
      {
        say: 'Traps to avoid. Each one has fooled students and, sometimes, working chemists.',
        board: {
          title: 'Common traps',
          lines: [
            'Integration gives a ratio, not a count: scale it to the formula',
            'O–H and N–H signals are broad and move around',
            'CDCl₃ at 7.26 and water near 1.6 are not your compound',
            'Equal groups give one signal: symmetry hides H',
            'The first structure that fits is not always the only one',
          ],
        },
      },
      { say: 'The last habit is the best one: predict the spectrum of your answer back, signal by signal. If one peak does not fit, your structure is wrong.' },
      { say: 'A tip on integration: divide every integral by the smallest, then scale so the total matches the number of H in the formula.' },
      {
        lab: {
          title: 'Running an unknown on the infrared spectrometer',
          at: 0,
          intro: 'Come to the demonstration table. This vial is an unknown. We will put it on the infrared spectrometer and read what its bands say.',
          steps: [
            {
              do: 'Run a blank first, with nothing on the crystal',
              see: 'The instrument records the air and the crystal. It will subtract those from the sample so that CO₂ and water vapor do not appear as peaks.',
            },
            {
              do: 'Place a drop of the liquid on the crystal',
              see: 'The spectrum shows a very broad band from 2500 to 3300 cm⁻¹ and a strong, sharp band at 1710.',
            },
            {
              do: 'Read the functional group',
              ask: 'A very broad O–H from 2500 to 3300 plus a C=O near 1710. What is it?',
              replies: ['A ketone', 'An ester', 'A carboxylic acid'],
              right: 2,
              why: 'Only a carboxylic acid gives the very broad O–H hump over the C–H region together with a C=O near 1710. A ketone has no O–H and an ester has no broad hump.',
            },
            {
              do: 'Compare the fingerprint to the library',
              ask: 'The library overlay matches propanoic acid almost exactly. What does the fingerprint region add?',
              replies: ['Nothing, only the functional group matters', 'Confirmation that it is this acid and not another one', 'The number of carbons only'],
              right: 1,
              why: 'Functional-group bands narrow the field, but the fingerprint region below 1500 is unique to each compound, so a close match confirms the identity.',
            },
          ],
          record: 'In your own words: what did the blank run protect you from?',
          after: 'Run the blank, then the sample, then the library. It is the same order in every lab.',
        },
      },
      { say: 'Practice time. The first problem is a count and the second a full unknown. Work both on paper before you type anything.' },
      {
        solve: {
          title: 'Count the unsaturation',
          prompt: 'Aspirin has the formula C₉H₈O₄. How many degrees of unsaturation does it have?',
          answer: 6,
          unit: 'degrees',
          hints: ['Use (2c + 2 + n − h − x) ÷ 2 with c = 9, h = 8, n = 0 and x = 0.', '(18 + 2 − 8) ÷ 2. Oxygen does not count.'],
          solution: '(2 × 9 + 2 − 8) ÷ 2 = 12 ÷ 2 = 6. The ring is 4, the ester C=O is 1 and the acid C=O is 1.',
        },
      },
      {
        solve: {
          title: 'Name this unknown',
          prompt: 'A compound C₅H₁₀O has a strong IR band at 1715 and no O–H. Its NMR shows only a 6H triplet at 1.05 and a 4H quartet at 2.45. What is it?',
          answer: '3-pentanone',
          accept: ['pentan-3-one', 'diethyl ketone', '3 pentanone', 'pentanone-3'],
          hints: ['DoU is 1, and IR at 1715 with no O–H is a ketone. Two signals mean a symmetrical molecule.', 'A triplet and quartet is an ethyl group. Two ethyl groups on a C=O.'],
          solution: 'DoU 1 and a band at 1715 give a ketone. The 6H triplet and 4H quartet are two equal ethyl groups, so CH₃CH₂C(=O)CH₂CH₃, 3-pentanone.',
          after: 'Two signals from five carbons: symmetry showed in the spectrum.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for solving an unknown, in your own words.',
          example: '1. Formula and DoU. 2. IR groups. 3. NMR signals, H count, splitting. 4. Build and check.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes Practice. Next is Unit 3: how people paid to do this work do it today, beginning with the safety sheet.' },
    ],
    recap: [
      'Work in order: formula and DoU, then IR, then NMR, then build a structure and check every peak.',
      'DoU = (2c + 2 + n − h − x) ÷ 2; a benzene ring is 4 and each C=O is 1.',
      'Isomers share formulas and often IR bands, so chemical shift and splitting decide between them.',
      'Scale integrals to the formula, ignore solvent and water peaks, and predict the spectrum back to test your answer.',
    ],
    words: [
      { term: 'degrees of unsaturation', means: 'the number of rings plus double bonds (a triple bond counts two) in a formula' },
      { term: 'isomer', means: 'a compound with the same formula as another but a different structure' },
      { term: 'integration', means: 'the area under an NMR signal, in proportion to the number of H it stands for' },
      { term: 'fingerprint region', means: 'the IR region below about 1500 cm⁻¹, unique to each compound' },
      { term: 'blank', means: 'a run with no sample, used to subtract the background' },
    ],
    homework: {
      deed: 'Label a real infrared spectrum of ethyl acetate',
      how: '1. Open the NIST Chemistry WebBook and search for ethyl acetate.\n2. Open its infrared spectrum and print it or take a screenshot.\n3. Mark the C=O band, the C–O bands and the C–H bands by number.\n4. Beside it, write the formula, DoU and what each band tells you.\n5. Note that there is no O–H band, and say why an ester should not show one.\nKeep the labeled page.',
      link: 'https://webbook.nist.gov/chemistry/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem202-9',
    title: 'Reading a safety data sheet before you start',
    minutes: 13,
    goals: [
      'Find the facts you need in the sections of a safety data sheet',
      'Match a hazard to the control that deals with it, from the hood to the gloves',
      'Write a short, clear risk summary for a supervisor',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now we work the way chemists are paid to. Our case: your new lab manager, Priya, asks you to make a 100 g batch of banana ester.',
        board: {
          title: 'CHEM 202 · Lesson 9: Safety data sheets',
          lines: [
            'Unit 3 · On the Job',
            'Case: a batch of ester with sulfuric acid catalyst',
            'Read the SDS before you touch anything',
            'Hazard, control, then a note to your supervisor',
          ],
        },
      },
      { say: 'The recipe uses isoamyl alcohol, acetic acid and a little concentrated sulfuric acid. Priya does not ask if you know it is hazardous.' },
      { say: 'She asks what the sheet says. Before you pick up a bottle, you read its safety data sheet.' },
      { say: 'In the U.S., employers must keep a safety data sheet, an SDS, for every hazardous chemical. The rule is OSHA’s Hazard Communication Standard.' },
      { say: 'Workers must be able to read those sheets at any time. So reading one is not extra work. It is the job.' },
      {
        say: 'Every SDS has sixteen sections in the same order, so you can find any fact in seconds. These are the ones you will use most.',
        board: {
          title: 'The SDS: sections you use most',
          lines: [
            '2 Hazards: pictograms, signal word, H-statements',
            '4 First aid   5 Firefighting   7 Handling and storage',
            '8 Exposure controls and protective equipment',
            '9 Physical properties: flash point, boiling point',
            '10 Reactivity: what it must never touch   13 Disposal',
          ],
        },
      },
      {
        check: {
          ask: 'Where on an SDS do you look first for the gloves and eye protection to wear?',
          replies: ['Section 1, identification', 'Section 4, first aid', 'Section 8, exposure controls and protective equipment', 'Section 16, other information'],
          right: 2,
          why: 'Section 8 lists engineering controls like a hood and the personal protective equipment to use. Section 4 is for after something goes wrong.',
        },
      },
      {
        say: 'Section 2 uses a worldwide system, GHS. A signal word, Danger or Warning, with Danger being the more serious, and codes that say the hazard in words.',
        board: {
          title: 'Reading Section 2',
          lines: [
            'Signal word: Danger (severe) or Warning (less severe)',
            'Pictograms: flame, corrosion, exclamation mark, skull',
            'H225: highly flammable liquid and vapor',
            'H314: causes severe skin burns and eye damage',
            'P-statements say what to do: gloves, ventilation, wash',
          ],
        },
      },
      { say: 'Concentrated sulfuric acid carries H314, the corrosion pictogram and the word Danger. It also reacts violently with water.' },
      { say: 'So acid always goes into other liquids slowly, with mixing, never the other way round in a rush.' },
      { say: 'Ethyl acetate, a similar ester, has a flash point around −4 °C. Even below freezing it gives off enough vapor to catch from a spark.' },
      {
        check: {
          ask: 'A solvent’s SDS shows the word Danger and a flame pictogram. What does it tell you?',
          replies: ['It is a mild hazard, so a warning would be shown', 'It is a severe hazard and flammable, so keep sparks away', 'It must never be used in a lab', 'It only matters if you drink it'],
          right: 1,
          why: 'Danger is the stronger signal word and the flame means flammable. You use it, but with ignition sources removed and the right controls.',
        },
      },
      {
        say: 'Next, controls. Professionals rank them. Removing the hazard is best, and protective gear is the last resort, since it helps only the wearer.',
        board: {
          title: 'Hierarchy of controls',
          lines: [
            '1 Eliminate the hazard   2 Substitute a safer chemical',
            '3 Engineering controls: fume hood, ventilation',
            '4 Administrative: procedures, training, labels',
            '5 PPE: goggles, gloves, lab coat',
            'The hood protects the whole room; goggles protect you',
          ],
        },
      },
      {
        check: {
          ask: 'In the hierarchy of controls, a fume hood is which kind of control?',
          replies: ['Elimination', 'Engineering control', 'Administrative control', 'Personal protective equipment'],
          right: 1,
          why: 'A hood is built equipment that pulls vapors away from the room. It is an engineering control, stronger than gloves or a rule.',
        },
      },
      {
        lab: {
          title: 'Setting up the hood for the ester batch',
          at: 1,
          intro: 'Come to the fume hood. Tobias will set up the way the SDS says, step by step, and you tell me what is right.',
          steps: [
            {
              do: 'Check the hood airflow and sash height',
              see: 'A tissue strip is pulled gently inward. The monitor shows the airflow in range, and the sash sits at the marked height.',
            },
            {
              do: 'Choose eye protection',
              ask: 'The SDS lists chemical splash goggles for the acid. Which do you wear?',
              replies: ['Ordinary safety glasses', 'Chemical splash goggles', 'None, the sash is enough'],
              right: 1,
              why: 'Goggles seal around the eyes and stop splashes from the side. Safety glasses leave gaps and the sash is no substitute for eye protection.',
            },
            {
              do: 'Add the sulfuric acid to the alcohol mixture',
              ask: 'How should the concentrated acid go in?',
              replies: ['All at once to save time', 'Slowly, with swirling, into the cooler mixture', 'Into the dry flask first, then the rest'],
              right: 1,
              why: 'Acid dissolving in liquid gives off heat, so add it slowly with mixing to the cooler liquid. Putting it in first, or all at once, invites spattering.',
            },
            {
              do: 'Label the waste bottle',
              see: 'The bottle is marked organic waste containing acid, with a list of contents and the date. Nothing goes down the drain.',
            },
          ],
          record: 'In your own words: name two controls you used and which rung of the hierarchy each is.',
          after: 'Check the hood, wear the goggles, add slowly, label the waste. That routine prevents most lab accidents.',
        },
      },
      { say: 'Spills are part of the job. A trained person neutralizes a small acid spill with sodium bicarbonate. A large spill means leaving and calling safety.' },
      {
        solve: {
          title: 'Neutralizing a small acid spill',
          prompt: '100 mL of 1.0 M sulfuric acid spills. Each H₂SO₄ gives two H⁺, and sodium bicarbonate (84.01 g/mol) takes one H⁺ each. What is the least mass of NaHCO₃ needed?',
          answer: 16.8,
          tolerance: 0.2,
          unit: 'g',
          hints: ['Moles of H₂SO₄: 0.100 L × 1.0 mol/L. Then double it for the two H⁺.', '0.200 mol of H⁺ needs 0.200 mol of NaHCO₃. Multiply by 84.01.'],
          solution: '0.100 L × 1.0 M = 0.100 mol H₂SO₄ = 0.200 mol H⁺. That needs 0.200 mol NaHCO₃ × 84.01 g/mol = 16.8 g. Use more, added slowly: it foams with CO₂.',
          after: 'Counting both hydrogens is the step people miss. Check the formula, not the name.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line risk summary for Priya: the hazard, the control and what you would do if it went wrong.',
          example: 'Acid is corrosive: I work in the hood in goggles, add it slowly, and for a small spill I use bicarbonate and call Priya.',
        },
      },
      { pause: PAUSE },
      { say: 'Always read the sheet for every chemical in a procedure, not just the scary one. Water and bicarbonate have sheets too.' },
      { say: 'Next: scaling the batch up, and keeping the record that makes it a real product.' },
    ],
    recap: [
      'An SDS has sixteen sections in a fixed order: Section 2 for hazards, 8 for protective equipment, 9 for properties, 10 for what it must not touch.',
      'Danger is the stronger GHS signal word; pictograms and H-codes say the hazard in words.',
      'Controls rank: eliminate, substitute, engineer, administer, then PPE as the last line.',
      'Tell your supervisor the hazard, the control and what you would do if it went wrong.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: the sixteen-section document that describes a chemical’s hazards and handling' },
      { term: 'GHS', means: 'the Globally Harmonized System, a worldwide way to label chemical hazards' },
      { term: 'flash point', means: 'the lowest temperature at which a liquid gives off enough vapor to ignite' },
      { term: 'engineering control', means: 'equipment that removes a hazard from the air, such as a fume hood' },
      { term: 'PPE', means: 'personal protective equipment: goggles, gloves and a lab coat' },
    ],
    homework: {
      deed: 'Summarize the SDS of a product in your own home',
      how: '1. Choose a product at home, such as a nail polish remover (acetone), a drain cleaner or a paint thinner. Do not open or use it.\n2. Search for its manufacturer’s SDS and download it.\n3. On one page, write the signal word, the pictograms, two H-statements, the flash point (Section 9), one thing it must not touch (Section 10) and the disposal advice.\n4. Add one sentence: how you would store and use it more safely.\nKeep the page.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem202-10',
    title: 'Scaling up a flavor batch and keeping the record',
    minutes: 14,
    goals: [
      'Scale a recipe from grams to kilograms using moles and expected yield',
      'Write a batch record that another person could audit',
      'Say what to do with a result outside the specification',
    ],
    steps: [
      {
        say: 'Our case continues. The flavor company wants 5.0 kg of banana ester, not 100 g. Your job: work out the amounts and write down what happens, as you go.',
        board: {
          title: 'CHEM 202 · Lesson 10: Scale-up and records',
          lines: [
            'Scaling by moles, not by guessing',
            'What a batch record holds',
            'Fixing a mistake the right way',
            'A result out of specification',
          ],
        },
      },
      { say: 'Scaling is stoichiometry plus caution. You use the method of Unit 1 and Lesson 5: moles, ratios and an expected yield.' },
      {
        say: 'Start from the product. Isoamyl acetate is 130.18 g/mol, so 5.00 kg is about 38.4 mol. The reaction is one alcohol to one ester.',
        board: {
          title: 'Scale from the product backward',
          lines: [
            'Product: 5000 g ÷ 130.18 g/mol = 38.4 mol',
            'Expected yield 85%: need 38.4 ÷ 0.85 = 45.2 mol alcohol',
            'Isoamyl alcohol, 88.15 g/mol: 45.2 × 88.15 = 3983 g',
            'Acetic acid in excess, say 2 equivalents: 90.4 mol',
            'Acetic acid, 60.05 g/mol: about 5.43 kg',
          ],
        },
      },
      { say: 'Why excess acetic acid? Fischer esterification is an equilibrium, from Unit 1. Extra acid pushes it toward the ester.' },
      { say: 'The leftover acid is cheap and washes out with bicarbonate, as in Lesson 7. The alcohol is the costly part, so it limits.' },
      {
        say: 'Bigger is not just more of the same. A cube of liquid that is ten times wider has a hundred times the surface but a thousand times the volume.',
        board: {
          title: 'What changes when you scale up',
          lines: [
            'Heat is made in the volume, lost through the surface',
            'So big batches cool far slower than small ones',
            'Mixing, addition time and heating time all change',
            'A common rule of thumb: scale up about threefold at a time',
            'Run a safety review before each jump',
          ],
        },
      },
      {
        check: {
          ask: 'You go from a 100 mL flask to a 100 L reactor. What is the main new danger?',
          replies: ['The reaction runs faster for no reason', 'Heat builds up because the cooling surface is relatively smaller', 'The reagents change their chemistry', 'The product becomes more acidic'],
          right: 1,
          why: 'Volume, and so heat produced, grows faster than surface area, and surface is how heat leaves. Large batches can run away if cooling and addition rate are not adjusted.',
        },
      },
      {
        say: 'Now the record. A batch record is the written proof of what was made, with what and by whom. In food work it is part of good manufacturing practice.',
        board: {
          title: 'What a batch record holds',
          lines: [
            'Product, lot number, date, batch size',
            'Each material: lot number, amount weighed, who and when',
            'Each step done, with times and temperatures',
            'Any deviation, yield, and the signatures',
            'Written in ink, at the time, never copied later',
          ],
        },
      },
      { say: 'In the U.S., a flavor sold as natural has to come from natural sources. Whether a batch counts is a regulatory call, so ask your regulatory person.' },
      {
        say: 'Mistakes happen, and the record must show them. You never erase. Draw one line, write the right value, initial and date it.',
        board: {
          title: 'Correcting a record',
          lines: [
            'One line through the error, still readable',
            'Write the correct value beside it',
            'Initial and date the change',
            'Never white-out, never overwrite, never backdate',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote 88.51 g but the balance read 88.15 g. How do you correct the record?',
          replies: ['Scribble over it so it looks neat', 'Use white-out and write 88.15', 'Strike it with one line, write 88.15, initial and date', 'Leave both numbers and hope nobody asks'],
          right: 2,
          why: 'A single line keeps the original readable, and your initials and date show who corrected it and when. Hiding the first value looks like falsifying data.',
        },
      },
      {
        say: 'Last piece: the specification. A customer’s spec might need the ester at least 98% pure by gas chromatography. Quality assurance judges the batch.',
        board: {
          title: 'Out of specification',
          lines: [
            'Spec: purity at least 98.0% by GC (an example)',
            'Your batch measures 96.5%',
            'Do not retest until the number looks right',
            'Hold the lot, tell quality assurance, investigate',
            'Look for the cause: wet reagents, too little acid, short time',
          ],
        },
      },
      {
        check: {
          ask: 'A batch measures 96.5% where the spec is at least 98.0%. What do you do?',
          replies: ['Retest until it passes and report the best result', 'Average it with an earlier batch', 'Hold the batch and report it to quality assurance', 'Ship it with a note'],
          right: 2,
          why: 'An out-of-spec result means the lot is held and investigated. Retesting until it passes or averaging with other lots hides a real problem.',
        },
      },
      { say: 'Before you weigh anything, fill the header: product, lot, date, batch size. The amounts then go in as you weigh, never from memory.' },
      {
        lab: {
          title: 'Weighing and recording at the balance',
          at: 2,
          intro: 'Come to the balance table. Amara is weighing the alcohol for the batch, and we will fill in the record together.',
          steps: [
            {
              do: 'Tare the beaker and add the isoamyl alcohol',
              see: 'The display climbs, flickers between 88.17 and 88.15, then holds at 88.15 g.',
            },
            {
              do: 'Decide what to write',
              ask: 'The reading flickered, then settled at 88.15 g. What goes in the record?',
              replies: ['88.17, the highest number seen', '88.15 g, the stable reading, with initials and the time', 'The target, 88.00 g, to match the recipe'],
              right: 1,
              why: 'The record holds what was actually weighed, not what you wished for. Write the stable value with its unit, your initials and the time.',
            },
            {
              do: 'Enter the lot number from the bottle label',
              see: 'The label reads lot 24-1187. It is copied exactly into the record next to the weight.',
            },
            {
              do: 'Weigh a second bottle that comes out heavy',
              ask: 'The recipe wanted 88.15 g but you weighed 90.12 g. What is the honest next step?',
              replies: ['Record 88.15 so it matches the recipe', 'Record 90.12 g and adjust the other amounts and the yield calculation', 'Pour some out and not tell anyone'],
              right: 1,
              why: 'The record must match what was in the flask. A heavier charge changes the ratios and the yield, so the calculation is redone from the real number.',
            },
          ],
          record: 'In your own words: why does a record show the real weight, not the target?',
          after: 'If it is not written down, it did not happen. And if it is written wrong, it did not happen either.',
        },
      },
      {
        solve: {
          title: 'Alcohol for a 5 kg batch',
          prompt: 'To make 5.00 kg of isoamyl acetate (130.18 g/mol) at an expected 85% yield, 1 : 1 from isoamyl alcohol (88.15 g/mol), how many kg of alcohol must you charge?',
          answer: 3.98,
          tolerance: 0.05,
          unit: 'kg',
          hints: ['Moles of product wanted: 5000 ÷ 130.18. Divide by 0.85 to allow for the yield.', 'About 45.2 mol of alcohol, times 88.15 g/mol, then convert grams to kg.'],
          solution: '5000 ÷ 130.18 = 38.41 mol. At 85%, 38.41 ÷ 0.85 = 45.19 mol of alcohol. Mass = 45.19 × 88.15 = 3983 g, or 3.98 kg.',
        },
      },
      {
        solve: {
          title: 'Acetic acid in excess',
          prompt: 'The batch uses 2.0 equivalents of acetic acid (60.05 g/mol) relative to the 45.19 mol of alcohol. How many kg of acetic acid is that?',
          answer: 5.43,
          tolerance: 0.06,
          unit: 'kg',
          hints: ['Moles of acetic acid: 2.0 × 45.19.', 'About 90.4 mol times 60.05 g/mol, then convert to kg.'],
          solution: '2.0 × 45.19 = 90.38 mol. Mass = 90.38 × 60.05 = 5427 g, or 5.43 kg.',
          after: 'A cheap reagent in excess is a standard trick. The alcohol is the expensive one, so it limits.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a batch record kept, and why is it never erased or rewritten?',
          look: ['proof', 'audit', 'record', 'trace', 'honest'],
          model: 'A batch record proves exactly what was made, with which lots, by whom and when, so that a problem can be traced and a customer or inspector can check it. If entries could be erased or rewritten, it would no longer be proof, so mistakes are struck through, corrected, initialed and dated.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: when the question is not how much but what is in it. Identity and purity in the quality lab.' },
    ],
    recap: [
      'Scale from the product backward: moles of product, divide by the yield, then multiply by each reagent’s molar mass.',
      'Big batches cool slowly because volume grows faster than surface, so scale up gradually with a safety review.',
      'A batch record holds lots, weights, times and deviations, written in ink at the time; mistakes get one line, initials and a date.',
      'An out-of-spec result means hold the lot and report it, never retest until it passes.',
    ],
    words: [
      { term: 'batch record', means: 'the written proof of what was made, with what and by whom' },
      { term: 'lot number', means: 'an identifier that traces a material or batch back to its source' },
      { term: 'specification', means: 'the list of limits a product must meet to be released' },
      { term: 'equivalent', means: 'an amount of a reagent measured in moles relative to the limiting reagent' },
      { term: 'deviation', means: 'anything that differed from the written procedure' },
    ],
    homework: {
      deed: 'Fill in a paper batch record for the banana ester',
      how: '1. Make a page with headings: product, lot, date, batch size, materials, amounts, steps, deviations, yield, signature.\n2. Work out the isoamyl alcohol and acetic acid needed for 500 g of product at 80% yield and 1.5 equivalents of acid, using the molar masses from the lesson.\n3. Fill in the amounts and invent two lot numbers.\n4. Add one deviation (a reading that drifted) and correct it the proper way, with one line, initials and a date.\nDo not make the ester. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem202-11',
    title: 'Identity and purity: a quality lab case',
    minutes: 14,
    goals: [
      'Say what different tests prove about a sample’s identity and purity',
      'Tell aspirin from salicylic acid with IR and NMR evidence',
      'Write a short, honest result statement a customer could rely on',
    ],
    steps: [
      {
        say: 'New case. A contract lab gets a bottle labeled aspirin raw material. The customer wants to know: is it aspirin, and how pure?',
        board: {
          title: 'CHEM 202 · Lesson 11: Identity and purity',
          lines: [
            'Case: is this aspirin, and how pure?',
            'Identity tests and purity tests are different jobs',
            'IR, NMR, melting point, HPLC',
            'Writing the result honestly',
          ],
        },
      },
      { say: 'The vinegar smell is a clue. Aspirin is an ester, and with moisture it slowly hydrolyzes into salicylic acid and acetic acid, the acid in vinegar.' },
      {
        say: 'Separate the two questions. Identity asks what it is. Purity asks what else is in it, and how much.',
        board: {
          title: 'Two questions, different tools',
          lines: [
            'Identity: IR matched to a reference, NMR, melting point',
            'Purity: HPLC peak areas, titration, loss on drying',
            'One test seldom answers both',
            'Test reports say which method answered which',
          ],
        },
      },
      {
        say: 'Aspirin and salicylic acid differ in two ways you can see. Aspirin has an ester C=O and an acid C=O, and a 3H singlet at about 2.3 ppm in NMR.',
        board: {
          title: 'Aspirin versus salicylic acid',
          lines: [
            'Aspirin IR: two C=O bands, about 1750 (ester), 1690 (acid)',
            'Aspirin NMR: CH₃ singlet near 2.3 ppm, 3H',
            'Salicylic acid: phenol O–H, one C=O, no CH₃ singlet',
            'Both have aromatic H between 6.8 and 8.2',
            'Melting point of aspirin: about 135 °C',
          ],
        },
      },
      {
        check: {
          ask: 'Which single feature tells aspirin from salicylic acid in a proton NMR?',
          replies: ['Aromatic signals between 7 and 8 ppm', 'A 3H singlet near 2.3 ppm from the acetyl CH₃', 'A broad signal for an acid O–H', 'The number of aromatic carbons'],
          right: 1,
          why: 'Salicylic acid has no acetyl group, so only aspirin shows the 3H singlet near 2.3. Both compounds show aromatic H and an acidic O–H.',
        },
      },
      { say: 'For purity, labs use HPLC. A column separates the compounds and a detector draws a peak for each. Peak area tracks how much of that compound there is.' },
      {
        say: 'Area percent is a quick estimate: the main peak’s share of all peak area. It assumes every compound responds equally, which is only roughly true.',
        board: {
          title: 'Area percent from an HPLC run',
          lines: [
            'Main peak (aspirin): 9820',
            'Impurity A (salicylic acid): 130',
            'Impurity B: 50',
            'Total area: 10 000',
            'Purity by area: 9820 ÷ 10 000 × 100 = 98.2%',
          ],
        },
      },
      {
        check: {
          ask: 'An IR spectrum matches the aspirin reference closely. What can the report honestly say?',
          replies: ['The sample is exactly 100% aspirin', 'The IR is consistent with aspirin, but purity needs another test', 'The sample has no salicylic acid', 'The sample is safe to give to patients'],
          right: 1,
          why: 'A match supports identity. A trace of impurity barely shows in IR, and judging safety or purity needs the proper tests and a qualified reviewer.',
        },
      },
      {
        say: 'How you write the result matters as much as the number. Say what you tested, how, what you found, and how it compares to the spec.',
        board: {
          title: 'A result statement',
          lines: [
            'Sample ID, date, method used',
            'Result with units: 98.2% by HPLC area',
            'The specification it was judged against',
            'Conclusion: conforms, or does not conform',
            'Keep the raw data; never delete a peak you dislike',
          ],
        },
      },
      { say: 'Regulators expect data integrity: records that are attributable, legible, made at the time, original and accurate.' },
      { say: 'A deleted inconvenient peak breaks every one of those. Report what the instrument measured, even when you would rather not.' },
      {
        check: {
          ask: 'A third small HPLC peak is unexpected. Your boss would rather not report it. What do you do?',
          replies: ['Delete the peak from the file', 'Report it and keep the raw data intact', 'Rerun the sample until it goes away', 'Merge it into the main peak'],
          right: 1,
          why: 'Data integrity means you keep and report what the instrument measured. Real peaks are investigated, not hidden.',
        },
      },
      { say: 'Identity comes first in the lab. There is no point measuring the purity of the wrong chemical, so the IR goes first.' },
      {
        lab: {
          title: 'Comparing the sample with aspirin on the IR',
          at: 0,
          intro: 'Come to the demonstration table. We will run the suspect powder on the infrared spectrometer and lay it over the aspirin reference.',
          steps: [
            {
              do: 'Run the sample on the crystal',
              see: 'The spectrum shows two strong C=O bands, one near 1750 and one near 1690, with fingerprint bands below 1500.',
            },
            {
              do: 'Read the two carbonyl bands',
              ask: 'Two C=O bands near 1750 and 1690, plus a broad acid O–H. Which compound fits?',
              replies: ['Salicylic acid, with one carbonyl', 'Aspirin, with ester and acid carbonyls', 'Acetic acid alone'],
              right: 1,
              why: 'Aspirin carries both an ester carbonyl and an acid carbonyl. Salicylic acid has only the one, in a lower, hydrogen-bonded position.',
            },
            {
              do: 'Overlay the aspirin reference spectrum',
              see: 'The bands line up closely except for a faint extra shoulder near 1650, and slightly more O–H absorption than the reference.',
            },
            {
              do: 'Decide what to report',
              ask: 'The overlay is nearly perfect, with a faint shoulder. What does IR alone allow you to say about purity?',
              replies: ['It is pure, because it matches', 'It cannot measure small impurities, so HPLC is needed', 'It must contain 50% salicylic acid'],
              right: 1,
              why: 'IR is good for identity but poor at spotting a percent or less of an impurity. The shoulder is a hint, so you confirm and measure it by HPLC.',
            },
          ],
          record: 'In your own words: what did IR prove, and what did it leave open?',
          after: 'IR said what it is. It did not say how clean it is. Different questions, different tools.',
        },
      },
      {
        solve: {
          title: 'HPLC purity by area',
          prompt: 'An HPLC run gives areas: aspirin 9820, impurity A 130 and impurity B 50. What is the purity by area percent?',
          answer: 98.2,
          tolerance: 0.05,
          unit: '%',
          hints: ['Add the three areas for the total.', 'Divide the aspirin area by the total and multiply by 100.'],
          solution: 'Total area = 9820 + 130 + 50 = 10 000. Purity = 9820 ÷ 10 000 × 100 = 98.2% by area.',
        },
      },
      {
        solve: {
          title: 'Free salicylic acid',
          prompt: 'A 0.5000 g sample contains 1.2 mg of free salicylic acid by HPLC. For this exercise the limit is 0.1%. What percent of the sample is salicylic acid?',
          answer: 0.24,
          tolerance: 0.005,
          unit: '%',
          hints: ['Convert 0.5000 g to 500 mg so both are in the same unit.', '1.2 ÷ 500 × 100 gives the percent.'],
          solution: '0.5000 g = 500 mg. 1.2 ÷ 500 = 0.0024, so 0.24%. That is above the exercise’s 0.1% limit, so the sample does not conform. Real limits come from the current monograph.',
          after: 'More than twice the limit. The vinegar smell was telling the truth.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line result statement for this sample: identity, purity and whether it conforms.',
          example: 'IR is consistent with aspirin. HPLC purity 98.2% by area, with 0.24% salicylic acid. It does not conform to a 0.1% limit.',
        },
      },
      { pause: PAUSE },
      { say: 'A quality chemist is trusted for being right and for being honest about what was not measured.' },
      { say: 'Next, a different industry and a phone call: why a plastic cracked, and what esters and amides have to do with it.' },
    ],
    recap: [
      'Identity asks what a sample is and purity asks what else is in it; they use different tests.',
      'Aspirin shows ester and acid carbonyls near 1750 and 1690 and a 3H NMR singlet near 2.3; salicylic acid does not.',
      'Area percent from HPLC is a quick purity estimate, not a perfect one.',
      'Report the method, the number, the limit and the verdict, and keep all raw data intact.',
    ],
    words: [
      { term: 'identity test', means: 'a test that shows what a substance is, such as an IR match to a reference' },
      { term: 'HPLC', means: 'high-performance liquid chromatography: a method that separates compounds and measures each' },
      { term: 'area percent', means: 'one peak’s share of the total peak area, used as a purity estimate' },
      { term: 'conforms', means: 'meets every limit in the specification' },
      { term: 'data integrity', means: 'records that are complete, honest and traceable to the original measurement' },
    ],
    homework: {
      deed: 'Compare the IR spectra of aspirin and salicylic acid',
      how: '1. Open the NIST Chemistry WebBook and search for aspirin (acetylsalicylic acid), then for salicylic acid.\n2. Print or screenshot the IR spectrum of each.\n3. On each, mark the C=O band or bands and the O–H region, and write their wavenumbers.\n4. Write a six-line report: which compound has two C=O bands, how you could tell them apart, and what IR alone cannot show.\nKeep the page.',
      link: 'https://webbook.nist.gov/chemistry/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem202-12',
    title: 'Esters and amides in plastics: a molder’s phone call',
    minutes: 13,
    goals: [
      'Show how esters and amides link the chains of PET and nylon',
      'Explain why wet pellets ruin a molded part',
      'Answer a customer in a short, clear email',
    ],
    steps: [
      {
        say: 'Last case of the unit. A plastics molder calls: bottle preforms are coming out cloudy and brittle. Priya hands you the phone.',
        board: {
          title: 'CHEM 202 · Lesson 12: Plastics on the job',
          lines: [
            'Case: brittle, cloudy PET preforms',
            'Polyesters and polyamides: esters and amides in chains',
            'Why water breaks them when hot',
            'The answer, in an email',
          ],
        },
      },
      { say: 'Ask first, guess later. You ask what resin it is, how it was stored and what changed this week. They say: PET, in an open bin, in a very humid week.' },
      {
        say: 'Remember Fischer esterification from Unit 1: an acid and an alcohol make an ester and water. PET is that reaction repeated thousands of times.',
        board: {
          title: 'PET is a polyester',
          lines: [
            'Terephthalic acid (a diacid) + ethylene glycol (a diol)',
            'Each joining makes an ester link and releases water',
            'Repeat unit C₁₀H₈O₄, 192.17 g/mol, two ester groups',
            'Recycling code 1',
            'Stiff, clear, strong: bottles, fibers',
          ],
        },
      },
      { say: 'And the reaction runs both ways. Hot, with water around, an ester can go back to acid and alcohol. In a polymer that cuts the chain.' },
      {
        say: 'A chain cut costs strength, because strength comes from long chains tangled together. Fewer long chains means a brittle part.',
        board: {
          title: 'Why wet PET fails',
          lines: [
            'Molding heats PET to about 270 °C',
            'Water in the pellets hydrolyzes ester links',
            'Each cut shortens a chain: lower molar mass',
            'Shorter chains: brittle, cloudy, weaker parts',
            'So PET is dried hot before molding',
          ],
        },
      },
      {
        check: {
          ask: 'Why do wet PET pellets give brittle parts?',
          replies: ['Water makes the plastic crystallize into a different color', 'Water hydrolyzes ester links in the melt, cutting the chains shorter', 'Water evaporates and leaves holes only', 'Water makes the pellets heavier'],
          right: 1,
          why: 'At melt temperature, water attacks the ester bonds and splits the polymer chains. Shorter chains hold together less, and the part turns brittle.',
        },
      },
      { say: 'Nylon is the amide cousin. Nylon 6,6 joins a diamine, hexamethylenediamine, to a diacid, adipic acid, through amide links.' },
      {
        say: 'Amides are more stable than esters, but nylon absorbs water from the air and must be dried too. Wet nylon can still lose chain length.',
        board: {
          title: 'Esters and amides as links',
          lines: [
            'Polyester (PET): ester links, recycling code 1',
            'Nylon 6,6: amide links; repeat unit C₁₂H₂₂N₂O₂, 226.32 g/mol',
            'Both are made by joining a diacid with a diol or diamine',
            'Polyethylene, code 2 or 4, has only C–C: no such weak link',
            'Always follow the resin maker’s drying instructions',
          ],
        },
      },
      {
        check: {
          ask: 'Which polymer is a polyamide?',
          replies: ['PET', 'Polyethylene', 'Nylon 6,6', 'Polypropylene'],
          right: 2,
          why: 'Nylon is built from amide links between diamine and diacid units. PET has ester links, and polyethylene and polypropylene have only carbon–carbon bonds.',
        },
      },
      { say: 'What documents help? The resin maker’s technical data sheet gives drying temperature, time and moisture limit.' },
      { say: 'The SDS covers safety, and the certificate of analysis covers the lot. Read all three before you reply.' },
      { say: 'Your reply should do four things: name the likely cause, say what to check, give the fix from the data sheet, and offer a test to confirm.' },
      {
        check: {
          ask: 'What is the best first advice in your reply to the molder?',
          replies: ['Raise the melt temperature until the parts look clear', 'Dry the pellets as the resin data sheet specifies and check their moisture', 'Switch to nylon without testing', 'Add water to improve flow'],
          right: 1,
          why: 'The data sheet gives the drying conditions for the grade. Hotter melt makes hydrolysis faster, and a switch of material without evidence is a guess.',
        },
      },
      {
        lab: {
          title: 'The nylon rope demonstration',
          at: 1,
          intro: 'Come to the fume hood. Tobias will make nylon at the boundary of two liquids. The chemicals are corrosive and flammable, so it stays a demonstration.',
          steps: [
            {
              do: 'Layer the diacid chloride in hexane over the diamine',
              see: 'Two layers form. At the boundary between them, a thin white film appears at once.',
            },
            {
              do: 'Think about where it forms',
              ask: 'Why does the polymer form only at the boundary?',
              replies: ['The two reactants meet only there', 'Only the boundary is warm', 'Nylon cannot form in water'],
              right: 0,
              why: 'The diamine is in the water and the diacid chloride in the hexane. They can only react where the layers touch.',
            },
            {
              do: 'Lift the film with tweezers and keep pulling',
              see: 'A continuous white rope of nylon follows the tweezers as fresh film forms below. It is rinsed in water and left to dry.',
            },
            {
              do: 'Check the byproduct',
              ask: 'The reaction makes HCl as it forms amide links. What keeps the diamine from being tied up by it?',
              replies: ['Sodium hydroxide in the water layer takes up the HCl', 'Nothing, the HCl is harmless', 'The hexane absorbs it'],
              right: 0,
              why: 'Sodium hydroxide neutralizes the HCl as it forms. Otherwise the acid would protonate the diamine and stop it from reacting.',
            },
          ],
          record: 'In your own words: which link joins the nylon chain, and where does the reaction happen?',
          after: 'Chemists call this interfacial polymerization. It is a classroom trick and also a real industrial method.',
        },
      },
      {
        solve: {
          title: 'How long is the chain?',
          prompt: 'A PET sample has an average molar mass of 19 200 g/mol. One repeat unit is 192.17 g/mol. About how many repeat units are in an average chain?',
          answer: 100,
          tolerance: 1,
          unit: 'units',
          hints: ['Divide the chain’s molar mass by the repeat unit’s.', '19 200 ÷ 192.17 is very close to a round number.'],
          solution: '19 200 ÷ 192.17 = 99.9, about 100 repeat units. Each unit holds two ester groups, so a chain has about 200 ester links.',
        },
      },
      {
        solve: {
          title: 'How much damage can a little water do?',
          prompt: '25.0 kg of PET holds 0.20% water, which is 50 g. Water is 18.02 g/mol and cuts one ester link per molecule. PET has 2 ester links per 192.17 g/mol repeat unit. What percent of the links could be cut?',
          answer: 1.07,
          tolerance: 0.05,
          unit: '%',
          hints: ['Moles of water: 50 ÷ 18.02. Moles of ester links: (25 000 ÷ 192.17) × 2.', 'About 2.77 mol of water against about 260 mol of links. Divide and multiply by 100.'],
          solution: 'Water: 50 ÷ 18.02 = 2.77 mol. Repeat units: 25 000 ÷ 192.17 = 130.1 mol, so 260.2 mol of ester links. 2.77 ÷ 260.2 × 100 = 1.07%.',
          after: 'About one link in a hundred. With around 200 links per chain, that is two cuts a chain.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain to the molder why the humid bin matters and what to do about it.',
          look: ['water', 'ester', 'chain', 'dry', 'brittle'],
          model: 'PET is held together by ester links. When it is melted with water in the pellets, the water splits those links and shortens the chains, so the parts turn brittle and cloudy. The fix is to dry the pellets as the resin data sheet says, keep them sealed, and check their moisture before molding.',
        },
      },
      { pause: PAUSE },
      { say: 'In the email, say plainly what is likely and what is not yet proved. A confident wrong answer costs the customer more than an honest maybe.' },
      { say: 'That ends On the Job. Next, Your Project: a casebook of real spectra, planned, built, tested and shown.' },
    ],
    recap: [
      'PET is a polyester held together by ester links; nylon is a polyamide held together by amide links.',
      'Hot water splits ester links in a melt, so wet PET gives short chains and brittle parts.',
      'Dry resin as the technical data sheet says, and keep it sealed.',
      'A good customer reply names the likely cause, the check, the fix and a way to confirm.',
    ],
    words: [
      { term: 'polymer', means: 'a very long molecule made by joining many small units' },
      { term: 'polyester', means: 'a polymer whose units are joined by ester links, such as PET' },
      { term: 'polyamide', means: 'a polymer joined by amide links, such as nylon' },
      { term: 'repeat unit', means: 'the small group of atoms that is repeated along a polymer chain' },
      { term: 'technical data sheet', means: 'the maker’s page of properties and processing advice for a material' },
    ],
    homework: {
      deed: 'Audit the plastics in your home by their recycling codes',
      how: '1. Find ten plastic items at home and turn each over to find the triangle with a number.\n2. Make a table: item, code number, the plastic (1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 other).\n3. Mark which ones are polyesters (code 1 PET is the common one).\n4. Check your town’s recycling page to see which codes it takes.\n5. Write one sentence on the link in PET that a molder must keep dry.\nKeep the table.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem202-13',
    title: 'Plan your spectra casebook',
    minutes: 13,
    goals: [
      'Choose eight compounds that cover the class and have data you can get',
      'Say what done looks like before you start',
      'Set a schedule of four sittings, one per lesson',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. One project, four lessons, and you keep it: a casebook of real spectra, solved. Today is the plan.',
        board: {
          title: 'CHEM 202 · Lesson 13: Plan the casebook',
          lines: [
            'Unit 4 · Your Project: the Spectra Casebook',
            '13 Plan it   14 Do it',
            '15 Check and improve it   16 Finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'In one sentence: you interpret the IR, NMR and mass spectra of eight real compounds, solve three blind, and write a one-page report on each.' },
      { say: 'Why this one? Organic II meets in spectra: functional groups, rings, carbonyls and mass. It costs nothing, and you end with something to show.' },
      {
        say: 'You will not run instruments. You will use free databases of spectra measured by real labs. Reading them is a daily skill for chemists.',
        board: {
          title: 'Where the data comes from',
          lines: [
            'SDBS (AIST, Japan): IR, ¹H and ¹³C NMR, mass; free',
            'NIST Chemistry WebBook: IR and mass spectra for many',
            'PubChem: formula, structure, safety summary',
            'Save each page address and the date you saw it',
            'SDBS may limit searches a day: save as you go',
          ],
        },
      },
      { say: 'The spectra come from different instruments and solvents. NMR is often in deuterated chloroform, with CDCl₃ near 7.26 ppm. Note the conditions.' },
      {
        say: 'Choose eight compounds that cover the class. A spread of families beats eight of the same kind, and simple molecules beat huge ones.',
        board: {
          title: 'Choosing your eight',
          lines: [
            'Cover: an aromatic ring, an aldehyde, a ketone',
            'A carboxylic acid, an ester, an amine',
            'Two more of your own choosing',
            'Ideas: toluene, benzaldehyde, acetophenone, benzoic acid',
            'Ethyl acetate, aniline, vanillin, ethyl benzoate',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice of eight compounds makes the best casebook?',
          replies: ['Eight alcohols, so the patterns repeat', 'Eight very large drug molecules', 'A spread of families with simple structures, data in SDBS', 'Whatever has the shortest name'],
          right: 2,
          why: 'Covering different functional groups tests every skill from the class. Large molecules give crowded spectra that are hard to solve, and eight of one family teaches one lesson eight times.',
        },
      },
      { say: 'Before you start, write down what done means. Without it a project like this either never ends or ends with half the pages missing.' },
      {
        say: 'Each report is one page. Everything you will need to make is on the board, and it is the same for every compound.',
        board: {
          title: 'One page per compound',
          lines: [
            'Name, formula, degrees of unsaturation',
            'IR table: band, what it shows',
            'NMR table: shift, integral, splitting, assignment',
            'Mass: M⁺, two fragments and the loss each shows',
            'Structure, one safety fact, source and date',
          ],
        },
      },
      {
        check: {
          ask: 'SDBS has no NMR for one of your eight. What is the best move?',
          replies: ['Swap it for another compound in the same family', 'Drop that family from the casebook', 'Make up a plausible spectrum', 'Skip its NMR table and say nothing'],
          right: 0,
          why: 'A swap keeps the casebook covering every family. Inventing data or hiding a gap would ruin the point of the project, which is to read real data honestly.',
        },
      },
      { say: 'Plan for the usual failure: spending a whole sitting hunting for one compound. A good rule is five minutes. If the data is not there, swap it.' },
      { say: 'Now the schedule: four sittings, one per lesson, an hour or two each. Put each on your calendar. A plan on a calendar gets done.' },
      { say: 'Be honest about what it is. This is self-study from public spectra. You did not run the instruments, and the casebook says so up front.' },
      {
        check: {
          ask: 'Which of these is the best definition of done for the project?',
          replies: ['I will work on it until I feel finished', 'It is long and looks professional', 'I will try to look at as many spectra as I can', 'Eight reports, each with formula, DoU, IR, NMR, mass, structure and a source'],
          right: 3,
          why: 'A checkable list tells you exactly when you are finished. Feelings, length and effort cannot be checked.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'In three to six sentences, write your project brief: what you will interpret (IR, NMR and mass spectra), how many compounds and how many blind, what done looks like, and when you will work.',
          starter: 'I will look at some spectra and do it soon.',
          tests: [
            { name: 'A brief of 60 to 150 words', words: [60, 150] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Names the IR spectra', uses: '\\b(IR|infrared)\\b', flags: 'i' },
            { name: 'Names NMR', uses: 'NMR' },
            { name: 'Says how many compounds (eight)', uses: '\\b(eight|8)\\b', flags: 'i' },
            { name: 'Plans blind compounds', uses: '\\b(blind|unknown)\\b', flags: 'i' },
            { name: 'Avoids vague words like stuff and things', lacks: '\\b(stuff|things?)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the name of the project and the number of compounds you will interpret.',
            'Say how many you will solve openly and how many blind, then what a finished report holds, then your sittings.',
          ],
          solution: 'My project is a Spectra Casebook. I will interpret the IR, NMR and mass spectra of eight real compounds from SDBS and NIST, covering an aromatic ring, an aldehyde, a ketone, an acid, an ester and an amine. Five I will solve openly, and three I will solve blind, with the names covered. Done means each compound has a one-page report with its formula, degrees of unsaturation, IR bands, an NMR table, mass peaks, a structure and a source. I will work on Tuesday, Thursday, Saturday and the following Tuesday, an hour or more each.',
          review: 'The professor looks for a checkable definition of done, a blind element and a real schedule.',
          after: 'That is a brief an employer would recognize. Keep it where you will see it.',
        },
      },
      {
        note: {
          prompt: 'List your eight compounds and the family each one covers.',
          example: 'Benzaldehyde: aldehyde and aromatic. Ethyl acetate: ester. Aniline: amine.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you do the work: five spectra, solved and written up, one page each.' },
    ],
    recap: [
      'The project is a casebook: eight compounds, IR, NMR and mass spectra from free databases, three solved blind, one page each.',
      'Choose a spread of families with simple structures, and keep the page address and date for every spectrum.',
      'Write what done means before you begin, as a checklist someone else could verify.',
      'Plan four sittings on your calendar, and be honest that it is self-study from public data.',
    ],
    words: [
      { term: 'casebook', means: 'a set of worked cases, each written up the same way' },
      { term: 'blind test', means: 'solving an unknown with the answer hidden so it cannot color your reading' },
      { term: 'SDBS', means: 'the Spectral Database for Organic Compounds, a free collection of real spectra' },
      { term: 'acceptance criteria', means: 'a checklist that says exactly when a piece of work counts as done' },
      { term: 'deuterated solvent', means: 'an NMR solvent with hydrogen replaced by deuterium so it adds no proton signal' },
    ],
    homework: {
      deed: 'Plan the casebook: pick eight compounds and set four sittings',
      how: '1. Choose your eight compounds, covering the families on the board.\n2. For each, search SDBS or the NIST WebBook and confirm that you can find IR and NMR or mass data. Swap any you cannot find.\n3. Make a folder and a one-page report template with the headings from the lesson.\n4. Write your project brief and your definition of done on one page.\n5. Put four sittings on your calendar.\nKeep the folder, the template and the brief.',
      link: 'https://sdbs.db.aist.go.jp/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem202-14',
    title: 'Do the work: interpret five spectra',
    minutes: 14,
    goals: [
      'Copy spectral data exactly before interpreting it',
      'Work one compound from formula to structure using IR, NMR and mass',
      'Read mass-spectral losses and the effect of conjugation',
    ],
    steps: [
      {
        say: 'Today the plan turns into pages. You will solve five compounds openly, and I will show the whole routine once on acetophenone so you can repeat it.',
        board: {
          title: 'CHEM 202 · Lesson 14: Do the work',
          lines: [
            'The routine, for each compound:',
            '1 Formula and DoU   2 IR bands',
            '3 NMR table   4 Mass peaks',
            '5 Assemble the structure, then check it',
          ],
        },
      },
      { say: 'Rule one: record before you reason. Copy the data out exactly as the database shows it, then interpret. Memory invites mistakes.' },
      {
        say: 'Databases show a spectrum and often a peak list. You may have to estimate each NMR integral from the curve and formula. Say so.',
        board: {
          title: 'Copy the data exactly',
          lines: [
            'IR: band positions in cm⁻¹, strong or weak, broad or sharp',
            'NMR: shift in ppm, relative integral, splitting',
            'Mass: m/z of M⁺ and the biggest peaks, with intensities',
            'Note the solvent, source and date',
            'Interpret only after the data is on the page',
          ],
        },
      },
      {
        say: 'Worked case: acetophenone, C₈H₈O. DoU is 5. Look at what each technique adds.',
        board: {
          title: 'Acetophenone, C₈H₈O',
          lines: [
            'IR: strong C=O at 1685; aromatic C–H just above 3000',
            '¹H NMR: 2.6 (s, 3H); 7.4–7.6 (m, 3H); 7.95 (m, 2H)',
            'Mass: M⁺ 120; large peaks at 105 and 77',
            '3H singlet at 2.6: CH₃ next to C=O, no neighbors',
            'C₆H₅–C(=O)–CH₃',
          ],
        },
      },
      { say: 'Notice the C=O at 1685, not 1715. When a carbonyl is bonded to a ring, conjugation weakens the C=O bond a little and lowers its band by about thirty.' },
      {
        check: {
          ask: 'What is the degrees of unsaturation of acetophenone, C₈H₈O?',
          replies: ['4', '5', '6', '3'],
          right: 1,
          why: '(2 × 8 + 2 − 8) ÷ 2 = 5. The benzene ring is 4 and the C=O is 1.',
        },
      },
      {
        say: 'Mass spectra tell the story in losses. The gap between the molecular ion and a fragment tells you which piece fell off.',
        board: {
          title: 'Reading losses in the mass spectrum',
          lines: [
            'M − 15: CH₃    M − 17: OH    M − 18: H₂O',
            'M − 28: CO or C₂H₄    M − 29: CHO or C₂H₅',
            'M − 31: OCH₃    M − 43: C₃H₇ or CH₃CO    M − 45: OC₂H₅',
            'Common fragments: 77 phenyl, 91 benzyl, 105 benzoyl',
            'An odd M⁺ suggests an odd number of nitrogens',
          ],
        },
      },
      {
        check: {
          ask: 'Acetophenone shows M⁺ at 120 and a big peak at 105. What fell off?',
          replies: ['A CH₃ group, loss of 15', 'An OH group, loss of 17', 'A phenyl group, loss of 77', 'Water, loss of 18'],
          right: 0,
          why: '120 − 105 = 15, which is CH₃. The leftover, C₆H₅C≡O⁺, is the benzoyl cation at 105. It then loses CO, 28, to give phenyl at 77.',
        },
      },
      { say: 'In the NMR, aromatic H appear between 6.5 and 8. The two next to the C=O sit furthest downfield, near 7.95, as the carbonyl pulls electrons away.' },
      {
        say: 'A few errors turn up again and again in student casebooks. Check your own pages for each of them before you go on.',
        board: {
          title: 'Errors to check for',
          lines: [
            'Data copied, but no interpretation written',
            'All aromatic H counted as one group, ignoring splitting',
            'Solvent or water peak treated as part of the compound',
            'Integrals not scaled to the formula’s H count',
            'M⁺ chosen as the biggest peak instead of the heaviest',
          ],
        },
      },
      {
        check: {
          ask: 'The tallest peak in a mass spectrum is at m/z 105, and the heaviest strong peak is at 120. Which is the molecular ion?',
          replies: ['105, because it is tallest', '120, the heaviest strong peak', 'Neither, you must average them', 'The smallest peak'],
          right: 1,
          why: 'The tallest peak is the base peak, the easiest fragment to form. The molecular ion is the heaviest significant peak, here 120.',
        },
      },
      { say: 'Give yourself twenty minutes a compound: five on data, five on formula and IR, seven on NMR, three on mass. Then stop and note what is left.' },
      { say: 'Add one safety fact per compound, from the hazards section on PubChem or the supplier’s SDS, as in Lesson 9. It is the habit of a working chemist.' },
      { say: 'And label every page: interpreted from the SDBS spectrum, date seen. Never imply that you recorded the spectrum yourself.' },
      {
        solve: {
          title: 'Count the unsaturation of benzaldehyde',
          prompt: 'Benzaldehyde has the formula C₇H₆O. How many degrees of unsaturation does it have?',
          answer: 5,
          unit: 'degrees',
          hints: ['Use (2c + 2 + n − h − x) ÷ 2 with c = 7 and h = 6.', '(14 + 2 − 6) ÷ 2. Oxygen is ignored.'],
          solution: '(2 × 7 + 2 − 6) ÷ 2 = 10 ÷ 2 = 5. The ring is 4 and the aldehyde C=O is 1.',
        },
      },
      {
        solve: {
          title: 'The phenyl peak',
          prompt: 'A mass spectrum of a benzene derivative has a peak for the phenyl cation, C₆H₅⁺. Using whole-number masses C = 12 and H = 1, at what m/z is it?',
          answer: 77,
          unit: 'm/z',
          hints: ['Six carbons at 12 each, and five hydrogens at 1 each.', '72 plus 5.'],
          solution: '6 × 12 = 72 and 5 × 1 = 5, so 77. A peak at 77 is a strong sign of a benzene ring.',
          after: 'Look for 77 and 91 first in any spectrum of an aromatic compound.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a carbonyl bonded to a benzene ring absorb at a lower wavenumber than one in a plain ketone?',
          look: ['conjugation', 'ring', 'weaker', 'lower', 'C=O'],
          model: 'When the C=O is attached to the ring its π electrons spread into the ring, called conjugation. That gives the C=O bond a little less double-bond character, so it is slightly weaker and vibrates at a lower wavenumber, about 1685 instead of 1715.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you test the work. A report that has never been checked is only a guess.' },
    ],
    recap: [
      'Copy the data exactly, with source and date, before interpreting any of it.',
      'Work in order: formula and DoU, IR bands, an NMR table, mass peaks, then one structure that fits all of them.',
      'Conjugation lowers a C=O band by about 30 cm⁻¹, and mass losses such as 15, 28 and 31 name the fragments that left.',
      'Check each page for the usual errors: unscaled integrals, solvent peaks and a wrong molecular ion.',
    ],
    words: [
      { term: 'conjugation', means: 'a chain of overlapping p-orbitals, such as C=O attached to a ring, that spreads electrons out' },
      { term: 'molecular ion', means: 'the mass-spectrum peak for the whole molecule minus one electron, M⁺' },
      { term: 'base peak', means: 'the tallest peak in a mass spectrum' },
      { term: 'fragment', means: 'a piece of the molecule that breaks off and is detected in mass spectrometry' },
      { term: 'peak list', means: 'a table of the positions and heights of a spectrum’s peaks' },
    ],
    homework: {
      deed: 'Interpret five spectra and write one page for each',
      how: '1. For each of five compounds from your list, copy the formula and the IR, NMR and mass data into your template, with the SDBS page address and date.\n2. Work out the DoU, then label the IR bands, build the NMR table and name two mass fragments.\n3. Draw the structure and add one safety fact from PubChem.\n4. Time-box each at about twenty minutes, and mark anything unsolved.\nKeep the five pages.',
      link: 'https://sdbs.db.aist.go.jp/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem202-15',
    title: 'Check and improve your casebook with a blind test',
    minutes: 14,
    goals: [
      'Test your reading of spectra with a blind compound',
      'Score yourself honestly and fix the errors you find',
      'Use an outside reader to find what is unclear',
    ],
    steps: [
      {
        say: 'You have five open pages. Can you really do this, or did you only see the answer in the title? A report you have not tested is a guess.',
        board: {
          title: 'CHEM 202 · Lesson 15: Check and improve',
          lines: [
            'Three checks',
            '1 A blind test with the name covered',
            '2 Predict the spectrum back from your structure',
            '3 An outside reader',
          ],
        },
      },
      { say: 'Analysts do this every day. Labs run blind samples and known controls to prove that the method and the person doing it are reliable.' },
      { say: 'The problem is confirmation bias. Once you know it is ethyl benzoate, you see ethyl benzoate in every peak. Hiding the name removes that.' },
      {
        check: {
          ask: 'Why do you cover the name of a compound for a blind test?',
          replies: ['So knowing the answer cannot color how you read the data', 'Because the database hides names', 'To make the page look neat', 'To save time on the formula'],
          right: 0,
          why: 'If you know the answer you tend to find it. A blind test measures whether your method works, not whether you can match a title.',
        },
      },
      {
        say: 'Check two: predict the spectrum back. From your structure, say how many NMR signals, their splitting, and the IR bands and mass losses.',
        board: {
          title: 'Predict back, then compare',
          lines: [
            'Count the kinds of H: that is the number of signals',
            'Neighbors set the splitting: n + 1',
            'Name the IR bands the structure must have',
            'List the mass losses that must be possible',
            'Every mismatch means a wrong structure or a misread peak',
          ],
        },
      },
      {
        say: 'When something does not fit, fix it in order. The cause is usually one of these.',
        board: {
          title: 'Errors and their fixes',
          lines: [
            'Wrong DoU: recount the hydrogens in the formula',
            'Carbonyl misread: is it conjugated? Check the band',
            'Integrals off: rescale to the formula’s H count',
            'Missed symmetry: equal groups give one signal',
            'Isomer mixup: let the chemical shift decide',
          ],
        },
      },
      { say: 'Scoring has one rule: honesty. Only blind compounds measure your skill. Report both numbers, five of five open and two of three blind.' },
      {
        check: {
          ask: 'Your casebook has five open compounds all right and a blind test of three with two right. What is the honest claim?',
          replies: ['Eight of eight correct', 'Solved all open ones, and two of three blind compounds', 'Perfect accuracy on every test', 'Ninety percent overall'],
          right: 1,
          why: 'The open ones had the name in view, so they do not measure the skill. The blind result of two in three is the real score, and you say it plainly.',
        },
      },
      { say: 'Keep a corrections line on each page: what you first wrote, what it should be, and why. A lab notebook that shows its fixes is more trusted, not less.' },
      {
        say: 'Check three: an outside reader. Give two pages to someone who is not a chemist and ask what they could not follow. Their confusion is your edit list.',
        board: {
          title: 'Edit checklist',
          lines: [
            'Units on every number',
            'Headers on every table',
            'Structure drawn and labeled',
            'Each assignment given in a short sentence',
            'Source and date on every page',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader asks what DoU means. What is the best fix?',
          replies: ['Tell them it is obvious', 'Leave it, since chemists know it', 'Add a one-line definition the first time it appears', 'Delete every mention of it'],
          right: 2,
          why: 'A reader’s question points to a gap in the page. A one-line definition costs nothing and makes the report readable by anyone.',
        },
      },
      { say: 'One more habit: after each fix, reread the whole page once. Changing one number often leaves another one out of date.' },
      { say: 'Do not grade yourself on how fast you were. A slow, correct page beats a quick one with an error in it.' },
      { say: 'Now a short practice blind test with me, in the lab. Cover the label and work from the data, in the routine you used last time.' },
      {
        lab: {
          title: 'A blind test at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. This sheet has data for an unknown, with the label covered. We will work it in the routine.',
          steps: [
            {
              do: 'Cover the label and read the data sheet',
              see: 'The sheet reads: C₉H₁₀O₂. IR strong band at 1720. ¹H NMR: 7.4 to 8.0 (5H, multiplets); 4.35 (2H, quartet); 1.38 (3H, triplet).',
            },
            {
              do: 'Work out the degrees of unsaturation',
              ask: 'What is the DoU of C₉H₁₀O₂?',
              replies: ['4', '5', '6'],
              right: 1,
              why: '(2 × 9 + 2 − 10) ÷ 2 = 5. A benzene ring gives 4 and a C=O gives 1.',
            },
            {
              do: 'Read the ethyl group',
              ask: 'A 2H quartet at 4.35 and a 3H triplet at 1.38. What do they say?',
              replies: ['An ethyl group on an oxygen, O–CH₂–CH₃', 'An ethyl group on a ring', 'An aldehyde proton'],
              right: 0,
              why: 'A quartet with a triplet is an ethyl group. At 4.35 the CH₂ is pulled downfield by oxygen, so it is an ethoxy group of an ester.',
            },
            {
              do: 'Put the structure together',
              ask: 'Five aromatic H, an ester C=O and an ethoxy group. Which compound?',
              replies: ['Ethyl benzoate', 'Methyl phenylacetate', 'Propiophenone'],
              right: 0,
              why: 'A monosubstituted benzene ring (5H) with the ester carbonyl on it and an OCH₂CH₃ gives ethyl benzoate. Methyl phenylacetate would show a CH₂ singlet and an OCH₃ singlet.',
            },
            {
              do: 'Uncover the label',
              see: 'The label reads ethyl benzoate. Tobias writes the result in the log and marks it correct for blind test number one.',
            },
          ],
          record: 'In your own words: which clue made you sure of the ethoxy group?',
          after: 'Notice that the answer came from data you could point to, not from a hunch.',
        },
      },
      {
        solve: {
          title: 'Scale the integrals',
          prompt: 'The formula C₄H₈O₂ has 8 H. The NMR integrals are 1.00, 1.50 and 1.50 in relative terms. How many H does the smallest signal stand for?',
          answer: 2,
          unit: 'H',
          hints: ['Add the integrals: 1.00 + 1.50 + 1.50 = 4.00 units. Eight H share them.', '8 H ÷ 4.00 units is the number of H per unit.'],
          solution: 'Total 4.00 units for 8 H gives 2 H per unit. The smallest signal, 1.00, is 2H, and the others are 3H each.',
        },
      },
      {
        solve: {
          title: 'Your honest blind score',
          prompt: 'You solved all 5 open compounds and 2 of 3 blind ones. What percent of the blind compounds did you get right?',
          answer: 66.7,
          tolerance: 0.5,
          unit: '%',
          hints: ['Only the blind ones count here: 2 right out of 3.', '2 ÷ 3 × 100.'],
          solution: '2 ÷ 3 = 0.667, or 66.7%. That is the figure to report for skill, next to the note that the open cases were not blind.',
          after: 'Two out of three is a fine start. The corrections line is where the learning is.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will fix in your first pages, now that you have tested them.',
          example: 'Scale my integrals to the formula. Add units. Define DoU on page one.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last step: assemble the casebook, show it, and say what it means.' },
    ],
    recap: [
      'Test your work three ways: a blind compound, a prediction of the spectrum from your structure, and an outside reader.',
      'Cover the name for a blind test, because knowing the answer makes you find it.',
      'Report the blind score honestly, and keep a corrections line on each page.',
      'A reader’s confusion is your edit list: add units, headers, definitions and sources.',
    ],
    words: [
      { term: 'confirmation bias', means: 'seeing the result you already expect in the evidence' },
      { term: 'control', means: 'a known sample run to show that a method gives the right answer' },
      { term: 'back-prediction', means: 'predicting a spectrum from your structure to test the structure' },
      { term: 'peer review', means: 'having someone else check your work before it is finished' },
      { term: 'symmetry', means: 'equal groups in a molecule that give one NMR signal' },
    ],
    homework: {
      deed: 'Run a blind test and an outside read, then fix your pages',
      how: '1. Choose three compounds from your eight that you have not yet written up. Have a friend or family member copy the IR, NMR and mass data without the names and send them to you.\n2. Solve each blind in the routine, then uncover the names and score yourself honestly.\n3. Predict the spectrum back from each structure and fix any mismatch, noting each fix on a corrections line.\n4. Give two finished pages to someone who is not a chemist and write down every question they ask.\n5. Revise the pages.\nKeep the scores and the revised pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem202-16',
    title: 'Finish, show and name your casebook',
    minutes: 13,
    goals: [
      'Assemble a finished casebook with its sources and an honest summary',
      'Describe the project on a résumé and in an interview without overclaiming',
      'Choose safe next steps to keep learning',
    ],
    steps: [
      {
        say: 'You have eight pages, a blind score and a stack of fixes. Today you finish, show it, and learn to say what it is worth. Not less, and not more.',
        board: {
          title: 'CHEM 202 · Lesson 16: Finish and show',
          lines: [
            'Assemble the casebook',
            'Cite your sources honestly',
            'The résumé line and the interview story',
            'What to learn next, safely',
          ],
        },
      },
      {
        say: 'A casebook is a document with a shape. Give it one, so a stranger can open it and find everything in a minute.',
        board: {
          title: 'The finished casebook',
          lines: [
            'Cover: title, your name, date',
            'One-page summary: what, how, the open and blind scores',
            'Eight one-page reports, in the same order every time',
            'Sources and dates, then what I would do next',
            'Saved as one PDF',
          ],
        },
      },
      { say: 'Say plainly on the summary that this is self-study from public spectra. That is honest and good. Claiming instrument time you never had is not.' },
      { say: 'Cite your sources the way the sites ask. SDBS gives a line to copy, with its address and the date you used it. Always include the date.' },
      { say: 'Save it as a PDF with a clear name. If you post it, share a view-only link and leave your address and phone number off.' },
      {
        say: 'Now the résumé. A good line has a strong verb, what you did, how much, and the result. It is specific and every word is true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + scale + result',
            'Weak: Worked on chemistry projects and various experiments',
            'Strong: Interpreted IR, NMR and mass spectra of 8 compounds',
            '   from public databases; solved 2 of 3 blind unknowns',
            'Put it under Projects, with a link to the PDF',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best?',
          replies: ['Interpreted IR, NMR and mass spectra of 8 compounds; solved 2 of 3 blind', 'Expert in all spectroscopy', 'Ran NMR and mass spectrometers daily', 'Did various chemistry things'],
          right: 0,
          why: 'It uses a strong verb, gives scale and a result, and says the data was public. The others are vague, and one claims experience you did not have.',
        },
      },
      {
        say: 'In an interview, tell it as a short story. What you wanted, what you did, what went wrong, what you learned. Sixty seconds is enough.',
        board: {
          title: 'The sixty-second story',
          lines: [
            'Goal: apply Organic II to real data',
            'Action: eight compounds, a routine, a blind test',
            'Result: two of three blind, errors written down',
            'Lesson: integrals must be scaled to the formula',
            'Say what you did, and what you did not do',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks: did you run the NMR yourself? What is the best answer?',
          replies: ['Yes, on my own spectrometer', 'No, I interpreted published spectra, and I know how a sample is run and prepared', 'It is not important', 'I would rather not say'],
          right: 1,
          why: 'Honesty protects you. Saying what you actually did, and showing you understand the rest, is stronger than a claim that falls apart on the next question.',
        },
      },
      { say: 'Mistakes are part of the best stories. Saying you got a blind one wrong and why shows you check your own work, which is what employers are hiring for.' },
      {
        say: 'Next steps. The path is more courses, then real instruments under supervision. Never a home experiment with chemicals.',
        board: {
          title: 'What to learn next',
          lines: [
            'CHEM 302 Analytical: how light measures concentration',
            'CHEM 301 Biochemistry: the chemistry of life',
            'A supervised lab course with real instruments',
            'Undergraduate research with a professor',
            'Free: LibreTexts, Khan Academy, the ACS student pages',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the safest way to get real hands-on experience with these reactions?',
          replies: ['Buy acids and try the nitration at home', 'Take a supervised lab course with training and a hood', 'Watch videos and then mix chemicals in a garage', 'Skip safety training to save time'],
          right: 1,
          why: 'Real reactions need goggles, a hood, training and someone who knows the hazards. A course gives you all of those. Home trials with acids and flammable solvents are dangerous.',
        },
      },
      { say: 'Keep the casebook. Next time you meet a spectrum in a class, a lab or a job, you will have eight solved cases to compare it with.' },
      { say: 'One more habit worth keeping: after any project, write three lines on what you would do differently. It is the quickest way to get better.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one to three sentences for your résumé describing the casebook. Start with a strong verb, give the number of compounds, say the data was public, and say how many blind ones you solved.',
          starter: 'Responsible for various chemistry stuff.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Starts with a strong verb in the line', uses: '\\b(Interpreted|Analyzed|Identified|Assigned|Solved)\\b' },
            { name: 'Includes a number', uses: '\\b\\d+\\b' },
            { name: 'Says the data was public or from a database', uses: '\\b(public|database|SDBS|NIST)\\b', flags: 'i' },
            { name: 'Mentions blind compounds', uses: '\\bblind\\b', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: '\\b(responsible for|helped with|various|etc|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Interpreted, then name IR, NMR and mass spectra and how many compounds.',
            'Add where the data came from, then your blind result with numbers, such as 2 of 3.',
          ],
          solution: 'Interpreted infrared, NMR and mass spectra of 8 compounds from public databases and solved 2 of 3 blind unknowns correctly. Wrote a one-page report for each, giving the formula, functional groups and structure.',
          review: 'The professor looks for a strong verb, real numbers, honesty about public data and no inflated claims.',
          after: 'That line is specific, true and checkable. An interviewer can ask about every word of it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, tell an interviewer in three sentences what you did in this project and what you learned.',
          look: ['spectra', 'blind', 'IR', 'NMR', 'learned'],
          model: 'I built a casebook of eight compounds, interpreting their IR, NMR and mass spectra from public databases and writing a one-page report on each. I solved three blind and got two right, and I wrote down where I went wrong. I learned to scale NMR integrals to the formula and to let someone outside chemistry read my work.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Organic II: you can build rings and carbonyls in order, clean up a mixture, read a spectrum and prove what a sample is. Well done.' },
    ],
    recap: [
      'A finished casebook has a cover, an honest summary with the open and blind scores, eight pages, sources with dates, and a PDF.',
      'Cite the databases the way they ask, and say plainly that it is self-study from public spectra.',
      'A good résumé line has a strong verb, scale, a result and only true claims; tell the project as a short story, including what went wrong.',
      'Keep learning through courses and supervised labs, never home trials with hazardous chemicals.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'citation', means: 'a note that says where data or ideas came from, with the date you used them' },
      { term: 'overclaim', means: 'saying your work is bigger or more expert than it really is' },
      { term: 'supervised lab', means: 'practical work done with training and a qualified person watching' },
    ],
    homework: {
      deed: 'Finish the casebook as a PDF, add a résumé line, and send it to one person',
      how: '1. Assemble the cover, summary, eight reports, and sources with dates into one document.\n2. State on the summary that it is self-study from public spectra, with your open and blind scores.\n3. Save it as a PDF with a clear file name, and remove personal details you do not want shared.\n4. Write your résumé line and a sixty-second story on one page.\n5. Send the PDF to one real person, such as a teacher, a relative or a friend, and ask for one comment.\nKeep the PDF and the message you sent.',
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
  {
    ask: 'You need 1-bromo-3-nitrobenzene starting from benzene. Which order of steps works?',
    replies: ['Brominate first, then nitrate', 'Brominate twice, then nitrate', 'Nitrate first, then brominate with Br₂ and FeBr₃', 'Nitrate, reduce the nitro group, then brominate'],
    right: 2,
    why: 'The nitro group is a meta director, so bromine added after it goes meta. If bromine went on first it would steer the nitro group to ortho and para.',
  },
  {
    ask: 'Which route gives n-propylbenzene cleanly from benzene?',
    replies: ['Propanoyl chloride and AlCl₃, then reduce the C=O to CH₂', '1-chloropropane and AlCl₃ alone', 'Propanoyl chloride and AlCl₃, and stop there', 'Nitrate the ring first, then add 1-chloropropane and AlCl₃'],
    right: 0,
    why: 'Direct alkylation rearranges the carbocation, giving isopropylbenzene. An acylium ion does not rearrange, and the C=O is then reduced to CH₂.',
  },
  {
    ask: 'Which pair makes 3-methyl-3-pentanol, (CH₃CH₂)₂C(OH)CH₃, after an acid workup?',
    replies: ['Propanal + methylmagnesium bromide', 'Acetone + propylmagnesium bromide', 'Ethanal + butylmagnesium bromide', 'Butanone + ethylmagnesium bromide'],
    right: 3,
    why: 'The alcohol carbon carries a methyl and two ethyls. Butanone supplies the methyl and one ethyl, and the ethyl Grignard adds the second. The other pairs give different alcohols.',
  },
  {
    ask: 'An ether solution holds benzoic acid, 4-methylphenol and anisole. It is shaken with aqueous sodium bicarbonate. What moves into the water layer?',
    replies: ['The 4-methylphenol only', 'Benzoic acid only', 'Anisole only', 'Both benzoic acid and 4-methylphenol'],
    right: 1,
    why: 'Bicarbonate is a strong enough base for a carboxylic acid at pKa about 4 but not for a phenol at about 10. Anisole is neutral and stays in the ether.',
  },
  {
    ask: 'A compound C₅H₁₀O₂ has an IR band at 1740 with no O–H. NMR: 4.12 (q, 2H), 2.31 (q, 2H), 1.26 (t, 3H), 1.13 (t, 3H). What is it?',
    replies: ['Methyl butanoate', 'Pentanoic acid', 'Ethyl propanoate', 'Propyl acetate'],
    right: 2,
    why: 'An ester C=O with two ethyl groups, one on oxygen (4.12 and 1.26) and one beside the carbonyl (2.31 and 1.13), is CH₃CH₂C(=O)OCH₂CH₃, ethyl propanoate.',
  },
  {
    ask: 'Where on a safety data sheet do you find a liquid’s flash point?',
    replies: ['Section 4, first-aid measures', 'Section 9, physical and chemical properties', 'Section 13, disposal considerations', 'Section 15, regulatory information'],
    right: 1,
    why: 'Section 9 lists physical and chemical properties such as flash point and boiling point. First aid, disposal and regulations are other sections.',
  },
  {
    ask: 'A batch’s water content measures 0.9% where the specification allows at most 0.5%. What is the right action?',
    replies: ['Hold the lot and report it for investigation', 'Retest until the number passes', 'Average it with a batch that passed', 'Release it with a note in the file'],
    right: 0,
    why: 'An out-of-specification result means the lot is held and investigated. Retesting until it passes or averaging hides a real problem.',
  },
  {
    ask: 'PET pellets that were not dried give brittle molded parts. What happens at the molecular level?',
    replies: ['Amide links form between the chains', 'Ester links form faster, so chains grow too long', 'Water attacks the carbon–carbon backbone', 'Water splits ester links in the melt, shortening the chains'],
    right: 3,
    why: 'At melt temperature, water hydrolyzes PET’s ester links and cuts the chains. Shorter chains hold together less, so the part is brittle.',
  },
  {
    ask: 'Why cover a compound’s name when you test yourself on its spectra?',
    replies: ['To make the report longer', 'Because the database blocks searches by name', 'So knowing the answer cannot color how you read the data', 'To avoid citing the source'],
    right: 2,
    why: 'People find what they expect. A blind test shows whether your method works without the answer in view.',
  },
  {
    ask: 'Which résumé line best describes a casebook of public spectra?',
    replies: ['Interpreted IR, NMR and mass spectra of 8 compounds from public databases; solved 2 of 3 blind', 'Expert in all spectroscopy', 'Worked on chemistry projects and various experiments', 'Ran NMR and mass spectrometers daily'],
    right: 0,
    why: 'It has a strong verb, scale, a result and an honest source. The others are vague, inflated or claim experience that was not had.',
  },
];
