// MSE 303 — Polymers, Ceramics & Composites. Professor Mei-Ling Tsuchiya, the
// Process Lab (the Crucible Hall). Polymer chains and what they do to stiffness
// and melting, how plastics are molded and extruded, why ceramics and glass are
// strong but brittle, and composites and choosing a material. Its stations: 0 the
// demonstration table (a rubber band and a plastic bag; Prince Rupert's drops),
// 1 the furnace (Esther: melting plastic, burning the matrix out of a composite),
// 2 the reactor column (not used here). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mse303-1',
    title: 'Polymer chains, structure and properties',
    minutes: 13,
    goals: [
      'Say what a polymer is and find its degree of polymerization',
      'Tell thermoplastics, thermosets and elastomers apart by their chains',
      'Explain how crystallinity and the glass transition set stiffness',
    ],
    steps: [
      {
        say: "Welcome to the Process Lab. I'm Professor Tsuchiya. You studied metals and crystals. Today we meet a family that has chains instead.",
        board: {
          title: 'MSE 303 · Lesson 1: Polymer chains',
          lines: [
            'Monomer → polymer: small units, one long chain',
            'Three families: thermoplast, thermoset, elastomer',
            'Crystallinity: how tidy the chains are',
            'Glass transition: when a plastic goes stiff or soft',
          ],
        },
      },
      { say: 'I started my career making car-dashboard plastics. Same lesson every week: change the chains a little and the part behaves very differently.' },
      {
        say: "A polymer is a very long molecule built from one small unit, repeated. Take ethylene, C₂H₄. Link thousands of them and you get polyethylene.",
        board: {
          title: 'From monomer to polymer',
          lines: [
            'monomer: ethylene, CH₂=CH₂',
            'repeat unit in the chain: –CH₂–CH₂–  (28.05 g/mol)',
            'degree of polymerization DP = units per chain',
            'chain molar mass = DP × repeat-unit mass',
            'DP of 1000 → 28,050 g/mol',
          ],
        },
      },
      { say: 'The backbone is carbon–carbon bonds, strong and covalent. Along a chain, the bonds are strong. Between chains, only weak attractions hold them.' },
      { say: 'Hold that picture: strong along the chain, weak between chains. Almost every plastic property comes from it.' },
      {
        check: {
          ask: 'A polypropylene chain has a molar mass of 42,080 g/mol. Its repeat unit, C₃H₆, is 42.08 g/mol. What is its DP?',
          replies: ['42,080', '1,000', '1.0', '100'],
          right: 1,
          why: 'DP is the chain molar mass divided by the repeat-unit mass: 42,080 ÷ 42.08 = 1,000 units. Multiplying would give a nonsense number of millions.',
        },
      },
      {
        say: 'Now the three families. They differ in how the chains are held to each other.',
        board: {
          title: 'Three families of polymers',
          lines: [
            'Thermoplastic: separate chains; soften when heated, remold',
            '  PE, PP, PVC, PET, nylon, polystyrene',
            'Thermoset: chains tied by many covalent crosslinks; cures once',
            '  epoxy, phenolic; cannot be remelted',
            'Elastomer: lightly crosslinked, rubbery; stretches and returns',
          ],
        },
      },
      { say: 'A thermoplastic is like a bowl of cooked spaghetti: heat it and the strands slide. A thermoset is the same bowl glued at every touching point.' },
      { say: 'An elastomer is spaghetti glued at only a few points. Stretch it and the strands uncoil. Let go and the glue pulls them back.' },
      {
        check: {
          ask: 'A plastic cup softens in hot water and can be pressed into a new shape. Dried epoxy glue cannot. Why?',
          replies: [
            'Epoxy has shorter chains, so it is weaker',
            'Epoxy has crosslinks that tie its chains together permanently',
            'The cup has crosslinks and the epoxy does not',
          ],
          right: 1,
          why: 'Epoxy is a thermoset. Its chains are bonded to each other in a network, so heat cannot let them slide. The cup is a thermoplastic with no such ties.',
        },
      },
      {
        say: "Even among thermoplastics, shape matters. Polyethylene with few side branches packs tidily into crystalline regions. Branchy chains can't.",
        board: {
          title: 'Two polyethylenes',
          lines: [
            'HDPE: linear chains, about 70–90% crystalline',
            '  density ≈ 0.95–0.97 g/cm³, melts ≈ 130 °C, stiff',
            'LDPE: branched chains, about 50% crystalline',
            '  density ≈ 0.91–0.93 g/cm³, melts ≈ 110 °C, floppy',
            'Same repeat unit; very different parts',
          ],
        },
      },
      { say: "That's why a milk jug (HDPE) is stiff and a sandwich bag (LDPE) is soft and stretchy. Straight chains stack like logs. Branched chains tangle." },
      {
        lab: {
          title: 'Pulling chains: bag, rubber band, cold',
          at: 0,
          intro: 'Come over to the demonstration table. I have a rubber band, a strip cut from a grocery bag and a flask of liquid nitrogen. Goggles on.',
          steps: [
            {
              do: 'Stretch the rubber band',
              see: 'It stretches to several times its length and snaps back when you let go. Its chains are tied at a few points, so they cannot slide apart for good.',
            },
            {
              do: 'Pull the bag strip slowly',
              see: 'It stretches a little, then a narrow neck forms. The neck grows longer while the rest of the strip stays wide. It does not spring back.',
            },
            {
              do: 'Pull the drawn neck again',
              ask: 'How does the neck feel to pull compared with the undrawn film?',
              replies: ['Much stiffer along its length', 'Weaker, since it is thinner', 'Exactly the same'],
              right: 0,
              why: 'Drawing lined the chains up with the pull, so you are now loading the strong covalent bonds along the chains. Fibers and films are drawn for this reason.',
            },
            {
              do: 'Dip the rubber band in liquid nitrogen',
              see: 'After a few seconds it is pale and hard. Bend it and it snaps like a dry twig, with no stretch at all.',
            },
            {
              do: 'Explain the snap',
              ask: 'Why did the cold rubber break instead of stretching?',
              replies: [
                'Its chains lost their crosslinks in the cold',
                'It melted and then froze brittle',
                'It got so cold that its chains froze in place and could not move',
              ],
              right: 2,
              why: 'At room temperature the rubber’s chains move freely. At −196 °C they freeze in place, so the band is hard and glassy. The temperature where that change happens has a name. You meet it next.',
            },
          ],
          record: 'In your own words: what was different about the chains in the rubber band and in the bag strip?',
          after: 'Rubber and bag film are both polymers. How their chains are tied, and how free they are to move, is the whole story.',
        },
      },
      {
        say: 'That temperature has a name: the glass transition, Tg. Below it, chains are frozen and the plastic is glassy. Above it, they can wriggle.',
        board: {
          title: 'Glass transition, Tg',
          lines: [
            'Below Tg: rigid, glassy, brittle-ish',
            'Above Tg: leathery or rubbery',
            'Polystyrene Tg ≈ 100 °C: rigid at room temperature',
            'Natural rubber Tg ≈ −70 °C: rubbery at room temperature',
            'Tg is a range, not a sharp melting point',
          ],
        },
      },
      { say: "Tg isn't melting. Melting is crystals breaking up, at Tm. Polyethylene has crystals, so it has a Tm. Amorphous polystyrene has only a Tg." },
      {
        solve: {
          title: 'How many units in a PVC chain?',
          prompt: 'PVC has the repeat unit –CH₂–CHCl–, formula C₂H₃Cl, with a molar mass of 62.50 g/mol. One chain has a molar mass of 125,000 g/mol. What is its degree of polymerization?',
          answer: 2000,
          tolerance: 5,
          unit: 'repeat units',
          hints: [
            'DP = chain molar mass ÷ repeat-unit molar mass.',
            'Divide 125,000 by 62.50. It is a round number.',
          ],
          solution: 'DP = 125,000 g/mol ÷ 62.50 g/mol = 2,000 repeat units. (Check the repeat unit: 2 × 12.01 + 3 × 1.008 + 35.45 = 62.50.)',
          after: 'Real samples are a mix of chain lengths, so that number is an average. That is the usual way a polymer is described.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is HDPE stiffer than LDPE, though both are made of the same repeat unit?',
          look: ['branches', 'crystalline', 'pack', 'chains'],
          model: 'HDPE chains are linear, so they pack closely into crystalline regions held together more strongly. LDPE chains have branches, so they tangle and pack less, leaving it less crystalline, softer and lower melting.',
        },
      },
      { pause: PAUSE },
      { say: 'One line for today: strong along the chain, weak between chains, and what ties or packs the chains sets everything else.' },
    ],
    recap: [
      'A polymer is a long chain of a repeated unit. DP × repeat-unit mass gives its molar mass.',
      'Thermoplastics have separate chains and can be remelted. Thermosets are crosslinked and cannot. Elastomers are lightly crosslinked.',
      'Straight chains crystallize and give stiffer, higher-melting plastic. Branches give soft, low-melting plastic.',
      'Below its glass transition Tg a polymer is glassy and rigid. Above it, rubbery.',
    ],
    words: [
      { term: 'polymer', means: 'a very long molecule made of one small unit repeated many times' },
      { term: 'degree of polymerization', means: 'the number of repeat units in a chain' },
      { term: 'thermoplastic', means: 'a plastic of separate chains that softens when heated and can be remolded' },
      { term: 'thermoset', means: 'a plastic whose chains are crosslinked into a network; cured once, cannot be remelted' },
      { term: 'elastomer', means: 'a lightly crosslinked polymer that stretches a long way and springs back' },
      { term: 'crystallinity', means: 'the fraction of a polymer whose chains are packed in an orderly way' },
      { term: 'glass transition', means: 'the temperature range Tg below which a polymer is glassy and above which it is rubbery' },
    ],
    homework: {
      deed: 'Sort ten household plastics by their resin codes',
      how: 'Find ten plastic items at home. On the bottom of most you will find a triangle with a number: 1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 other. Make a table of item, code and whether it is stiff or floppy. For each code 2 and 4, say whether crystallinity explains it.',
      link: 'https://en.wikipedia.org/wiki/Resin_identification_code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mse303-2',
    title: 'Processing plastics: molding and extrusion',
    minutes: 13,
    goals: [
      'Describe the steps of injection molding and of extrusion',
      'Predict how temperature and shrinkage affect a molded part',
      'Choose a process for a part and say why thermosets are handled differently',
    ],
    steps: [
      {
        say: 'Last time you learned what plastics are. Today: how a pile of pellets becomes a phone case or a pipe. Two processes make most of what you own.',
        board: {
          title: 'MSE 303 · Lesson 2: Processing plastics',
          lines: [
            'Pellets → melt → shape → cool → part',
            'Injection molding: a part, shot into a mold',
            'Extrusion: a long profile, pushed through a die',
            'Shrinkage and warping decide the design',
          ],
        },
      },
      { say: 'Both start the same way. Small pellets of plastic, about the size of lentils, go into a hopper. A heated barrel with a turning screw does the rest.' },
      {
        say: 'The screw does three jobs at once: it pushes the pellets forward, shears them to heat them further, and mixes the melt.',
        board: {
          title: 'The screw and barrel',
          lines: [
            'hopper → feed zone → compression zone → metering zone',
            'barrel heaters + friction of the screw melt the plastic',
            'polyethylene melt ≈ 200 °C; must stay below degradation',
            'melt is thick like honey: viscosity falls as T rises',
            'melt also thins as it is sheared faster',
          ],
        },
      },
      {
        say: 'Injection molding: the screw pushes a measured shot of melt into a closed, cooled steel mold at very high pressure.',
        board: {
          title: 'Injection molding cycle',
          lines: [
            '1. close the mold   2. inject the melt (fast, high pressure)',
            '3. hold pressure while it starts to freeze',
            '4. cool until the part is solid',
            '5. open the mold, eject, repeat',
            'Cycle: often 10 to 60 seconds. Bricks, caps, cases.',
          ],
        },
      },
      { say: 'Pressure runs to many times what a car tire holds. It forces the thick melt into every corner before the plastic touches cold steel and freezes.' },
      { say: 'Walls should be about the same thickness. A thick rib cools slowly in the middle, so it shrinks later than the skin and leaves a dent: a sink mark.' },
      {
        check: {
          ask: 'A molded part has one thick boss and thin walls elsewhere. After cooling it has a dent over the boss and a slight twist. What is the cause?',
          replies: [
            'Uneven cooling and shrinkage between thick and thin sections',
            'The plastic was a thermoset',
            'The mold was opened before the melt was injected',
          ],
          right: 0,
          why: 'Thick sections stay hot longer and shrink after the skin has set, which pulls the surface into a dent and warps the part. Designers keep walls uniform to avoid it.',
        },
      },
      {
        say: 'Extrusion uses the same screw but no closed mold. The melt is pushed out through a die, and the shape of the die is the shape of the product.',
        board: {
          title: 'Extrusion',
          lines: [
            'screw pushes melt through a shaped die, continuously',
            'cooled in water or air as it leaves',
            'pipe, window frames, sheet, wire insulation',
            'blown film: a tube is inflated into a thin bubble (bags)',
            'die swell: melt expands slightly when it leaves the die',
          ],
        },
      },
      { say: 'Blow molding inflates a hot plastic tube inside a mold, which is how a bottle is made. Thermoforming drapes a heated sheet over a form.' },
      {
        lab: {
          title: 'Melt, flow, cool, and a thermoset',
          at: 1,
          intro: 'Come over to the furnace. Esther has set it to 180 °C with a dish of polyethylene pellets inside. The vent is running.',
          steps: [
            {
              do: 'Look at the pellets after ten minutes',
              see: 'The milky pellets have lost their shape and run together into a clear, glossy pool. The crystalline regions have melted, so light passes through.',
            },
            {
              do: 'Draw a thread with a glass rod',
              see: 'The melt is thick, like cold honey, and stretches into a thread. It is not watery at all.',
            },
            {
              do: 'Raise the furnace to 220 °C',
              ask: 'What happens to how easily the melt flows?',
              replies: ['It flows more easily', 'It flows the same', 'It becomes stiffer'],
              right: 0,
              why: 'Hotter chains slip past each other more easily, so the melt thins. Processors raise temperature to fill thin sections, but not so far that the plastic breaks down.',
            },
            {
              do: 'Put a cured epoxy bar in beside the dish',
              see: 'It stays solid and keeps its shape. At a much higher heat it would darken, smoke and char rather than flow.',
            },
            {
              do: 'Explain the epoxy',
              ask: 'Why does the epoxy not melt and flow like the polyethylene?',
              replies: [
                'Its crosslinks are covalent bonds that heat cannot loosen',
                'Epoxy has a lower melting point',
                'It has no polymer chains at all',
              ],
              right: 0,
              why: 'The epoxy is one network. To get it to move you would have to break bonds, and that is decomposition, not melting. That is why a thermoset is shaped as it cures.',
            },
            {
              do: 'Let the dish cool and look at the edge',
              see: 'The polyethylene sets hard and cloudy again. It has pulled slightly away from the dish wall: it shrank as it cooled and crystallized.',
            },
          ],
          record: 'In your own words: how does heat change a thermoplastic differently from a thermoset?',
          after: 'That pulled-away edge is shrinkage, the same effect a mold designer has to plan for on every part.',
        },
      },
      {
        say: 'Why shrink? Hot plastic is less dense, and crystals pack closer than a melt. Semi-crystalline plastics shrink more: polyethylene 1.5 to 3 percent.',
        board: {
          title: 'Shrinkage',
          lines: [
            'melt cools → volume drops',
            'semi-crystalline (PE, PP, nylon) shrink more',
            'amorphous (PS, PC) shrink less, often under 1%',
            'mold cavity is cut oversize to compensate',
            'part length = cavity length × (1 − shrinkage)',
          ],
        },
      },
      { say: 'Thermosets are shaped differently. Resin and hardener are mixed, poured or pressed into a heated mold, and the crosslinking reaction sets the part.' },
      { say: 'Production math is simple. A mold with 4 cavities and a 30-second cycle makes 4 × 3600 ÷ 30 = 480 parts an hour. That is why one mold makes millions.' },
      {
        solve: {
          title: 'How big is the cooled part?',
          prompt: 'A mold cavity for a polypropylene lid is 150.0 mm across. Polypropylene shrinks by 1.5% of the cavity size as it cools. How wide is the finished lid?',
          answer: 147.75,
          tolerance: 0.05,
          unit: 'mm',
          hints: [
            'Shrinkage of 1.5% means it loses 0.015 of 150.0 mm.',
            '150.0 × 0.015 = 2.25 mm lost. Subtract it from 150.0.',
          ],
          solution: 'Loss = 150.0 mm × 0.015 = 2.25 mm. Finished width = 150.0 − 2.25 = 147.75 mm. (Equivalent: 150.0 × (1 − 0.015) = 147.75 mm.)',
          after: 'To hit a target size, a toolmaker works backwards and cuts the cavity a little bigger.',
        },
      },
      {
        check: {
          ask: 'A company must make a long, hollow pipe, many meters, with a constant cross-section. Which process fits best?',
          replies: ['Injection molding', 'Blow molding', 'Extrusion'],
          right: 2,
          why: 'A constant cross-section of any length is what a die produces. Injection molding is for discrete parts with detail, and blow molding for hollow containers.',
        },
      },
      {
        note: {
          prompt: 'Pick a plastic object near you. Write down which process probably made it, and one clue on the object that tells you.',
          example: 'A pen cap: injection molded. A small round mark near the edge, where the melt entered.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: melt it, shape it, cool it, and plan for shrinkage. Thermosets set in the mold; thermoplastics freeze in it.' },
    ],
    recap: [
      'A heated screw melts and pushes plastic. Melt viscosity drops as it gets hotter and is sheared faster.',
      'Injection molding shoots melt into a cooled mold for discrete parts. Extrusion pushes it through a die for continuous shapes.',
      'Uneven wall thickness and shrinkage cause sink marks and warping. Semi-crystalline plastics shrink more.',
      'Thermosets cure in the mold by crosslinking and cannot be remelted.',
    ],
    words: [
      { term: 'injection molding', means: 'shooting plastic melt into a closed mold, cooling it and ejecting the part' },
      { term: 'extrusion', means: 'pushing plastic melt through a die to make a continuous shape' },
      { term: 'viscosity', means: 'how thick a fluid is; how much it resists flowing' },
      { term: 'sink mark', means: 'a dent on a molded surface above a thick section that shrank late' },
      { term: 'shrinkage', means: 'the fractional loss in size as a molded part cools' },
      { term: 'die', means: 'the shaped opening a melt is pushed through in extrusion' },
      { term: 'cure', means: 'the reaction that crosslinks a thermoset resin into a solid' },
    ],
    homework: {
      deed: 'Find the molding marks on three plastic objects',
      how: 'Pick three plastic objects: a bottle cap, a toy or a phone case, and a pipe or straw. On the first two find the gate mark (a small stub or dot where melt entered), the parting line (a thin seam) and any circles from ejector pins. Take a photo of each and label the marks. For the pipe or straw, say which direction it was extruded.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mse303-3',
    title: 'Ceramics, glass and fracture',
    minutes: 14,
    goals: [
      'Say why ceramics and glass are hard, heat-resistant and brittle',
      'Use fracture toughness and flaw size to estimate a breaking stress',
      'Explain how tempering and chemical strengthening make glass tougher to break',
    ],
    steps: [
      {
        say: 'Polymers bend. Ceramics and glass do not. They are hard, they take heat that would melt a metal, and they break without warning. Let me show you why.',
        board: {
          title: 'MSE 303 · Lesson 3: Ceramics, glass, fracture',
          lines: [
            'Ceramics: ionic/covalent solids (alumina, porcelain, silica)',
            'Glass: the same chemistry, no crystal order',
            'Strong, hard, heat-resistant, but brittle',
            'Cracks start at flaws: fracture mechanics',
          ],
        },
      },
      { say: 'A ceramic is a compound of metal and nonmetal atoms, such as alumina, Al₂O₃. Ionic and covalent bonds hold it: among the strongest bonds there are.' },
      {
        say: 'Strong bonds give high melting points and high hardness. Alumina melts above 2000 °C. The insulator in a spark plug is alumina.',
        board: {
          title: 'Why ceramics behave as they do',
          lines: [
            'Strong ionic/covalent bonds: hard, melt above ~2000 °C',
            'Charged, directional bonds: planes cannot slip',
            'No slip → no yielding → a crack is not blunted',
            'Compressive strength often ≥ 10 × tensile strength',
          ],
        },
      },
      { say: 'In a metal, atom layers slip and the metal bends before it breaks. In a ceramic, slip would put like charges side by side, so it does not happen.' },
      {
        say: 'Glass is the same atoms without order. Window glass is roughly 70% silica, with soda and lime added so it can be shaped at much lower temperatures.',
        board: {
          title: 'Glass',
          lines: [
            'amorphous: a silica network with no long-range order',
            'soda-lime glass: windows, bottles; about 70% SiO₂',
            'no sharp melting point; it softens over a range',
            'silica alone needs about 1700 °C to melt',
            'the soda lowers the shaping temperature a great deal',
          ],
        },
      },
      {
        check: {
          ask: 'Pulled until it gives, a steel rod stretches and thins; an alumina rod snaps with almost no stretch. Why?',
          replies: [
            "Alumina's bonds are weaker than steel's",
            'Alumina has no slip that could yield and blunt a crack',
            'Steel is amorphous',
          ],
          right: 1,
          why: 'Alumina bonds are very strong, not weak. But its atoms cannot slip, so nothing relieves stress at a crack tip. Steel yields and rounds off the crack.',
        },
      },
      { say: "If the bonds are so strong, why does a window shatter when a ball hits it? The glass itself isn't weak. The surface has tiny scratches." },
      {
        say: 'A sharp flaw concentrates stress at its tip. For a crack of depth a and tip radius ρ, the stress there is about twice the average, times √(a ÷ ρ).',
        board: {
          title: 'Stress at a crack tip',
          lines: [
            'tip stress ≈ 2 × σ × √(a / ρ)',
            'a: crack depth, ρ: radius of its tip',
            'a = 10 µm, ρ ≈ 1 nm → √(10,000) = 100',
            'tip stress ≈ 200 × the average stress',
            'metal: the tip yields; ceramic: the crack grows',
          ],
        },
      },
      {
        say: 'Engineers use a number that already includes all that: fracture toughness, K_Ic, in MPa·√m. It is how much crack a material can stand.',
        board: {
          title: 'Fracture toughness K_Ic and breaking stress',
          lines: [
            'σ_f = K_Ic / (Y × √(π a)),  take Y = 1',
            'soda-lime glass K_Ic ≈ 0.75 MPa·√m',
            'alumina ≈ 4 MPa·√m;  structural steel: tens, or more',
            'Worked: alumina, a = 50 µm = 5×10⁻⁵ m',
            '√(π × 5×10⁻⁵) = 0.01253;  σ_f = 4 ÷ 0.01253 ≈ 319 MPa',
          ],
        },
      },
      { say: 'Notice the square root. A flaw 100 times bigger lowers the breaking stress ten times. That is why a deep scratch on glass matters so much.' },
      {
        lab: {
          title: "Prince Rupert's drops",
          at: 0,
          intro: 'Come to the demonstration table, behind the safety screen. These glass drops were made by dripping molten glass into cold water.',
          steps: [
            {
              do: 'Look at a drop in the light',
              see: 'It is shaped like a tadpole, with a round head and a thin tail. Between crossed polarizing filters it shows bright colored bands: the glass is under large internal stress.',
            },
            {
              do: 'Tap the round head with a hammer',
              see: 'The head takes hard hammer blows and does not break. It is remarkably tough for glass.',
            },
            {
              do: 'Predict: snap the thin tail',
              ask: 'What happens when the tail tip is snapped off with pliers?',
              replies: [
                'Only the tail breaks off',
                'The whole drop bursts into powder in a flash',
                'The head cracks in half cleanly',
              ],
              right: 1,
              why: 'The skin of the head is locked in compression, and the core is under tension. The break in the tail releases that stored energy, and the crack runs through the whole drop at about a mile per second.',
            },
            {
              do: 'Score a glass slide and bend it',
              see: 'A light scratch with a carbide scribe, then a gentle bend, and the slide parts cleanly along the line. The scratch is the flaw the crack started from.',
            },
          ],
          record: 'In your own words: why was the head hard to break but the tail so dangerous?',
          after: 'The cooling made the surface solid first. The core then shrank later and pulled the surface into compression. That is the idea behind tempered glass.',
        },
      },
      {
        say: 'A crack has trouble opening in a surface that is being squeezed. So glassmakers put the skin in compression on purpose.',
        board: {
          title: 'Making glass tougher',
          lines: [
            'Tempering: cool the surface fast with air jets',
            '  skin ≈ 100 MPa compression, core in tension',
            'Chemical strengthening: swap Na⁺ for bigger K⁺ in a salt bath',
            '  phone and tablet cover glass',
            'Toughened ceramics: zirconia; fiber reinforcement',
          ],
        },
      },
      { say: 'A tempered side window shatters into small blunt pieces. That is safer than daggers, and it is also why you never drill or cut one.' },
      { say: 'Chemical strengthening gets the same squeeze with ions: bigger potassium ions crowd into the surface in place of sodium. Phone glass is made this way.' },
      {
        solve: {
          title: 'How much stress breaks cracked glass?',
          prompt: 'Glass with K_Ic = 0.75 MPa·√m has a surface flaw 10 µm deep (1.0×10⁻⁵ m). Take Y = 1 and use σ_f = K_Ic ÷ √(π a). What stress breaks it, in MPa?',
          answer: 134,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Work out π × 1.0×10⁻⁵ first, then take the square root.',
            '√(3.1416×10⁻⁵) = 0.005605. Now divide 0.75 by that.',
          ],
          solution: 'π a = 3.1416 × 1.0×10⁻⁵ = 3.1416×10⁻⁵. √ = 5.605×10⁻³. σ_f = 0.75 ÷ 5.605×10⁻³ = 133.8 ≈ 134 MPa. With a 1 mm flaw the same glass fails near 13 MPa.',
          after: 'Real window glass often fails at a lower stress than this, because its flaws are bigger than 10 µm.',
        },
      },
      {
        check: {
          ask: 'Two glass plates match in composition. One is flame-polished to remove flaws; the other is scratched. Which carries more tensile stress?',
          replies: ['The scratched plate, which is toughened by the scratches', 'The polished plate, because its flaws are smaller', 'Both the same'],
          right: 1,
          why: 'Breaking stress goes as 1 ÷ √a. Smaller flaws mean a higher breaking stress. Glass fibers are strong for the same reason: their pristine surface has almost no flaws.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a flaw matter more to glass than to steel? Use the words yield and crack.',
          example: 'Steel yields at a crack tip and rounds it off. Glass cannot yield, so the crack keeps growing.',
        },
      },
      { pause: PAUSE },
      { say: 'The lesson: ceramics and glass are strong in the bond and weak in the flaw. Control the flaws, or put the surface in compression.' },
    ],
    recap: [
      'Ceramics have strong ionic and covalent bonds: hard, heat-resistant, and with no slip to blunt a crack.',
      'Glass is an amorphous silica network; it softens over a range instead of melting sharply.',
      'Fracture stress is about K_Ic ÷ √(π a). A 100 times larger flaw lowers it 10 times.',
      'Tempering and chemical strengthening put glass skin into compression so cracks cannot grow.',
    ],
    words: [
      { term: 'ceramic', means: 'a hard, heat-resistant compound of metal and nonmetal atoms, such as alumina' },
      { term: 'brittle', means: 'breaking with little or no yielding beforehand' },
      { term: 'amorphous', means: 'having no long-range order in the atoms, like glass' },
      { term: 'fracture toughness', means: 'K_Ic, in MPa·√m: a material’s resistance to a growing crack' },
      { term: 'stress concentration', means: 'a local rise in stress at a sharp flaw or notch' },
      { term: 'tempering', means: 'cooling glass’s surface fast so the skin ends up in compression' },
      { term: 'compression', means: 'being squeezed; the stress that does not open cracks' },
    ],
    homework: {
      deed: 'Inspect a chipped or cracked ceramic or glass item',
      how: 'Look closely at an item already chipped or cracked at home, such as a mug, a plate, a tile, a phone screen protector or a drinking glass. Do not break anything on purpose. With a flashlight, find where the crack seems to have started and note whether there is a nick or flaw there. Write three sentences using the words flaw, brittle and stress.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mse303-4',
    title: 'Composites and choosing a material',
    minutes: 14,
    goals: [
      'Say what a composite is and why fibers make it strong in one direction',
      'Estimate a composite’s stiffness with the rule of mixtures',
      'Pick a material for a design from its properties and a performance index',
    ],
    steps: [
      {
        say: 'Every material so far has a weakness. Plastic is soft, ceramic is brittle. A composite combines two to get the best of both. This is our last lesson.',
        board: {
          title: 'MSE 303 · Lesson 4: Composites, choosing',
          lines: [
            'Composite = matrix + reinforcement',
            'Fibers carry the load; matrix holds and shares it',
            'Rule of mixtures for stiffness',
            'Choosing: function, constraints, objective, index',
          ],
        },
      },
      { say: 'Wood is a natural composite: stiff cellulose fibers in a lignin matrix. Concrete is a ceramic composite: stone in cement. We copy nature.' },
      {
        say: 'The classic engineered one is fiber-reinforced polymer. Thin fibers of glass or carbon sit in a polymer matrix, usually epoxy.',
        board: {
          title: 'Fiber-reinforced polymers',
          lines: [
            'fiberglass: glass fibers, E ≈ 72 GPa',
            'carbon fiber: E ≈ 230 GPa (a standard grade)',
            'epoxy matrix: E ≈ 3 GPa; weak and soft alone',
            'fibers are strong because they are thin and flaw-poor',
            'matrix holds them in place and passes load between them',
          ],
        },
      },
      { say: 'A fiber alone is useless: you cannot build a bridge from loose threads. The matrix glues them, protects them from scratches and shares the load.' },
      { say: 'Fibers laid one way make a composite very stiff that way and weak across. That is anisotropy. Design with it: put fibers where the loads go.' },
      {
        say: 'The rule of mixtures predicts stiffness. Along the fibers, they stretch together, so it is a weighted average by volume fraction.',
        board: {
          title: 'Rule of mixtures, E in GPa',
          lines: [
            'V_f = fiber volume fraction, V_m = 1 − V_f',
            'Along the fibers: E = V_f E_f + V_m E_m',
            'Across the fibers: 1/E = V_f/E_f + V_m/E_m',
            'Worked: glass/epoxy, V_f = 0.5',
            'E = 0.5 × 72 + 0.5 × 3 = 36 + 1.5 = 37.5 GPa',
          ],
        },
      },
      { say: 'Across the fibers it is the matrix that matters, and the sum on the right is dominated by the soft one. The composite is much less stiff that way.' },
      {
        check: {
          ask: 'A unidirectional carbon/epoxy panel is loaded across the fibers instead of along them. What does its stiffness do?',
          replies: [
            'Stays almost the same',
            'Drops enormously, to a small multiple of the epoxy’s',
            'Increases, because the epoxy carries more',
          ],
          right: 1,
          why: 'Across the fibers the soft epoxy is in series with them, so it controls stiffness. For V_f = 0.6 it falls from about 139 GPa to about 7 GPa. That is why layers go in several directions.',
        },
      },
      {
        lab: {
          title: 'How much glass is in the composite?',
          at: 1,
          intro: 'Come over to the furnace. Esther has a small fiberglass coupon to weigh, and a muffle furnace at about 565 °C. The vent is on.',
          steps: [
            {
              do: 'Weigh the coupon',
              see: 'It looks like a stiff, translucent white plate with a faint weave. The scale reads 10.00 g.',
            },
            {
              do: 'Put it in the furnace for an hour',
              see: 'The epoxy burns away with smoke at first, then the coupon turns to a soft, fluffy white mat of glass fibers that falls apart on touch.',
            },
            {
              do: 'Weigh what is left',
              ask: 'The glass mat weighs 6.50 g. What fraction of the coupon, by mass, was fiber?',
              replies: ['35%', '65%', '6.5%'],
              right: 1,
              why: 'Fiber mass fraction = 6.50 ÷ 10.00 = 0.65, or 65%. The 3.50 g that burned off was the epoxy. This is a standard test, the burn-off or ignition-loss test.',
            },
            {
              do: 'Feel the leftover fibers',
              see: 'Without the matrix, the fibers are loose, soft and floppy. Alone they cannot carry a compressive load.',
            },
          ],
          record: 'In your own words: what job did the matrix do that you could see once it was gone?',
          after: 'The test gives mass fraction. With the densities of the glass and the epoxy it converts to the volume fraction the rule of mixtures uses.',
        },
      },
      {
        solve: {
          title: 'Stiffness of a carbon fiber panel',
          prompt: 'A carbon/epoxy panel has fibers with E = 230 GPa and epoxy with E = 3 GPa. The fibers fill 60% of its volume. What is its stiffness along the fibers?',
          answer: 139.2,
          tolerance: 0.5,
          unit: 'GPa',
          hints: [
            'Along the fibers: E = V_f E_f + V_m E_m, with V_m = 1 − 0.6 = 0.4.',
            '0.6 × 230 = 138, and 0.4 × 3 = 1.2. Add them.',
          ],
          solution: 'V_f = 0.6, V_m = 0.4. E = 0.6 × 230 + 0.4 × 3 = 138 + 1.2 = 139.2 GPa. That is about 70% of steel’s 200 GPa, at about a fifth of the weight.',
          after: 'Compare with glass/epoxy at 37.5 GPa. Carbon fiber is stiffer and costs far more.',
        },
      },
      {
        say: 'Now the last skill: choosing. Start by naming the function, the constraints and the objective, and then pick the material with the best index.',
        board: {
          title: 'How to choose a material',
          lines: [
            'Function: what must the part do? (carry a load in tension)',
            'Constraints: size, stiffness, temperature, cost',
            'Objective: minimize mass (or cost)',
            'Performance index: the property combination to maximize',
            'Light, stiff tie rod: maximize E / ρ',
          ],
        },
      },
      { say: 'For a rod of fixed length and stiffness, mass is proportional to ρ ÷ E. So the best rod has the highest E/ρ. Other shapes have other indices.' },
      {
        say: 'Ashby charts plot one property against another on log axes. Lines of constant index cross the chart: slide a line and read off the winners.',
        board: {
          title: 'Light, stiff rod: E/ρ',
          lines: [
            'steel     E 200 GPa, ρ 7.85 g/cm³   E/ρ ≈ 25',
            'aluminum  E 70 GPa,  ρ 2.70 g/cm³   E/ρ ≈ 26',
            'carbon/epoxy along fibers: 140 GPa, 1.6 g/cm³  ≈ 88',
            'Same stiffness: steel rod mass ÷ composite rod mass',
            '  = (ρ/E)steel ÷ (ρ/E)composite ≈ 3.4',
          ],
        },
      },
      { say: 'That is why airplanes use composites. A Boeing 787 is about half composite by weight. Weight saved is fuel saved for the life of the plane.' },
      { say: 'But the best index is not the whole answer. Carbon fiber costs far more than steel and is hard to repair and recycle. Choosing is a trade-off.' },
      {
        solve: {
          title: 'How light can the rod be?',
          prompt: 'A steel tie rod (E = 200 GPa, ρ = 7.85 g/cm³) has mass 10 kg. A carbon/epoxy rod of the same length and stiffness (E = 140 GPa, ρ = 1.6 g/cm³) is used instead. What is its mass, in kg?',
          answer: 2.91,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'For the same stiffness and length, mass is proportional to ρ ÷ E.',
            'Ratio = (1.6 ÷ 140) ÷ (7.85 ÷ 200) = 0.011429 ÷ 0.03925. Multiply by 10 kg.',
          ],
          solution: '(ρ/E) for carbon/epoxy = 1.6 ÷ 140 = 0.011429. For steel, 7.85 ÷ 200 = 0.03925. Ratio = 0.2912. Mass = 0.2912 × 10 kg = 2.91 kg.',
          after: 'Seven kilograms saved on one rod. Now picture a whole airframe.',
        },
      },
      {
        check: {
          ask: 'A designer needs a bicycle frame tube that is light and stiff, but the budget is tight. Which is the best reasoning?',
          replies: [
            'Pick the highest-E material, because stiffness is the only goal',
            'Pick the cheapest material, since the budget is the only goal',
            'Rank candidates by E/ρ for the objective, then check price and the other constraints',
          ],
          right: 2,
          why: 'A choice needs both: an index for the objective and a screen for constraints like cost. That is why many frames are aluminum or steel and a few are carbon.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a carbon-fiber composite stronger and stiffer than the plain epoxy it is made from?',
          look: ['fibers', 'matrix', 'load', 'direction'],
          model: 'The fibers are very stiff and strong, and the matrix holds them in place and passes the load to them. Along the fibers the composite carries load mostly in the fibers, so it is far stiffer than the epoxy, but only in that direction.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now met every family: metals, ceramics, polymers and the composites that mix them. Choose with numbers, then check the trade-offs.' },
    ],
    recap: [
      'A composite joins a matrix with fibers or particles. The fibers carry the load and the matrix shares it.',
      'Along the fibers, E = V_f E_f + V_m E_m. Across them, the soft matrix controls and stiffness drops sharply.',
      'To choose a material: state function, constraints and objective, then maximize the right index, such as E/ρ.',
      'The best index is not the end: cost, repairability and recycling decide the final choice.',
    ],
    words: [
      { term: 'composite', means: 'a material made of two or more distinct phases, such as fibers in a matrix' },
      { term: 'matrix', means: 'the continuous material, often polymer, that holds the reinforcement and shares the load' },
      { term: 'reinforcement', means: 'the stiff, strong fibers or particles added to a matrix' },
      { term: 'anisotropic', means: 'having different properties in different directions' },
      { term: 'rule of mixtures', means: 'estimating a composite’s property as the volume-weighted average of its parts' },
      { term: 'performance index', means: 'the combination of properties, such as E/ρ, to maximize for a given objective' },
      { term: 'Ashby chart', means: 'a log-log plot of one property against another for many materials, used to choose' },
    ],
    homework: {
      deed: 'Choose a material for one everyday object, with numbers',
      how: 'Pick an object such as a water bottle, a bike frame tube, a ladder or a phone case. Write its function, constraints and objective. Look up E and density for three candidate materials from a free database such as MatWeb, then compute E/ρ for each. Say which wins on the index and which you would actually choose once cost is counted.',
      link: 'https://www.matweb.com',
    },
  },

  // ═════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mse303-5',
    title: 'Practice: chain length and crystallinity',
    minutes: 14,
    goals: [
      'Work out number- and weight-average molar mass for a real sample',
      'Find percent crystallinity from a measured density',
      'Sort plastics by density with a sink-float test, and check your own answers',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In unit 1 you met chains, crystallinity and Tg. Now you use those ideas on real samples until the numbers come easily.',
        board: {
          title: 'MSE 303 · Lesson 5: Practice with polymer numbers',
          lines: [
            'A real sample has many chain lengths: averages',
            'Mn (by number) and Mw (by weight), and their ratio',
            'Percent crystallinity from density',
            'Sink-float: sorting plastics by density',
          ],
        },
      },
      { say: 'In lesson 1 every chain had the same length. Real polyethylene is a crowd: short chains, long chains, everything between. So we use averages.' },
      {
        say: 'Mn counts every chain equally. Mw gives heavy chains more say. Their ratio, the dispersity, tells you how wide the spread is.',
        board: {
          title: 'Two averages',
          lines: [
            'Mn = Σ xᵢ Mᵢ   (xᵢ: number fraction of chains)',
            'Mw = Σ wᵢ Mᵢ   (wᵢ: weight fraction)',
            'Đ = Mw / Mn ≥ 1;  Đ = 1 means all chains equal',
            'Worked: half 10,000 and half 30,000 by number',
            'Mn = 20,000;  Mw = 25,000;  Đ = 1.25',
          ],
        },
      },
      { say: 'For Mw, each weight fraction is xᵢMᵢ ÷ Mn. Here that is 0.25 and 0.75. So Mw = 0.25 × 10,000 + 0.75 × 30,000 = 25,000.' },
      {
        check: {
          ask: 'A sample has Mn = 40,000 g/mol and Mw = 40,000 g/mol. What does that tell you?',
          replies: [
            'Every chain has about the same length',
            'The sample is half crystalline',
            'The chains are very widely spread in length',
          ],
          right: 0,
          why: 'Mw equals Mn only when all chains are alike, so the dispersity is 1. Commercial plastics usually sit between about 2 and 10.',
        },
      },
      { say: 'Why care? Long chains tangle more. Higher molar mass means a tougher part, but a thicker melt that is harder to mold. Processors balance the two.' },
      {
        solve: {
          title: 'Number-average molar mass',
          prompt: 'By number, 30% of the chains in a sample are 20,000 g/mol, 50% are 50,000 g/mol and 20% are 100,000 g/mol. What is Mn?',
          answer: 51000,
          tolerance: 50,
          unit: 'g/mol',
          hints: [
            'Mn = Σ xᵢ Mᵢ, with x as fractions: 0.30, 0.50, 0.20.',
            '0.30 × 20,000 = 6,000. Do the other two and add all three.',
          ],
          solution: 'Mn = 0.30 × 20,000 + 0.50 × 50,000 + 0.20 × 100,000 = 6,000 + 25,000 + 20,000 = 51,000 g/mol.',
          after: 'Check: Mn must lie between the shortest and the longest chain. 51,000 does.',
        },
      },
      {
        say: 'Now crystallinity. Crystals pack tighter than tangled chains, so a more crystalline sample is denser. Measure density, and you get the fraction.',
        board: {
          title: 'Percent crystallinity from density',
          lines: [
            '%c = ρc (ρs − ρa) / [ ρs (ρc − ρa) ] × 100',
            'ρs: sample · ρc: fully crystalline · ρa: fully amorphous',
            'Polyethylene: ρc ≈ 1.000, ρa ≈ 0.855 g/cm³',
            'Worked: ρs = 0.925 → 0.0700 ÷ 0.1341 = 52.2%',
            'Check: answer between 0 and 100; denser → more',
          ],
        },
      },
      { say: 'Here is the worked one in full. Top: 1.000 × (0.925 − 0.855) = 0.0700. Bottom: 0.925 × (1.000 − 0.855) = 0.1341. Divide: 52.2 percent.' },
      { say: 'The mistake people really make: swapping ρs and ρc in the front. Your check catches it. A number over 100, or under 0, means a swap.' },
      {
        solve: {
          title: 'How crystalline is this HDPE?',
          prompt: 'A piece of HDPE has a density of 0.960 g/cm³. Take ρc = 1.000 g/cm³ and ρa = 0.855 g/cm³. What is its percent crystallinity?',
          answer: 75.4,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Top: ρc (ρs − ρa) = 1.000 × (0.960 − 0.855). Bottom: ρs (ρc − ρa) = 0.960 × 0.145.',
            '0.105 ÷ 0.1392 = 0.754. Multiply by 100.',
          ],
          solution: 'Top: 1.000 × 0.105 = 0.105. Bottom: 0.960 × 0.145 = 0.1392. 0.105 ÷ 0.1392 = 0.754, so about 75.4%. That fits HDPE’s usual 70–90%.',
          after: 'Denser than the LDPE example, and more crystalline. The check agrees with the answer.',
        },
      },
      {
        say: 'Density also sorts plastics. Recycling plants float shredded plastic in water: the polyolefins float, the rest sink.',
        board: {
          title: 'Densities, g/cm³',
          lines: [
            'PP 0.90–0.91 · LDPE 0.91–0.93 · HDPE 0.94–0.97',
            '— water 1.00 —',
            'PS ≈ 1.05 · PET ≈ 1.38 · PVC ≈ 1.3–1.45',
            'Floats in water → a polyolefin (PE or PP)',
            'Then a liquid between two densities splits them',
          ],
        },
      },
      {
        lab: {
          title: 'Sink-float sorting',
          at: 0,
          intro: 'Come over to the demonstration table. I have small chips cut from six labeled plastics, a beaker of water and a beaker of strong salt water.',
          steps: [
            {
              do: 'Drop all six chips in water and tap them',
              see: 'Three chips float: the PP, the LDPE and the HDPE. Three sink: the PS, the PET and the PVC. Tapping knocks off air bubbles that could hold a chip up.',
            },
            {
              do: 'Move the sinkers into the salt water',
              ask: 'The salt water has a density of about 1.18 g/cm³. Which chip floats in it?',
              replies: ['The PS', 'The PET', 'The PVC'],
              right: 0,
              why: 'PS at about 1.05 is lighter than 1.18, so it floats. PET and PVC are both near 1.3–1.4 and stay down. That is why PET and PVC are hard to split by density.',
            },
            {
              do: 'Try a floater in a 0.93 water–alcohol mix',
              see: 'In a mix made to 0.93 g/cm³, the PP chip floats and the HDPE chip sinks. The LDPE hangs near the middle, since its range touches 0.93.',
            },
            {
              do: 'Check the result against the codes',
              ask: 'A chip marked 2 floated in the 0.93 mix. What is the most likely explanation?',
              replies: [
                'Trapped air, a foamed part or a mislabeled chip',
                'Code 2 is really PET',
                'Density tests never work on HDPE',
              ],
              right: 0,
              why: 'HDPE is above 0.94, so it should sink. Trapped air, a foamed part or a wrong label is the usual cause. Retest a clean, bubble-free chip before you trust the first result.',
            },
          ],
          record: 'In your own words: how would you tell a PP chip from an HDPE chip with only liquids?',
          after: 'That is how plants separate bottle caps from bottles. A surprising result means: check the sample before you trust it.',
        },
      },
      { say: 'Notice what we just did twice. When a result looked wrong, we asked if the sample or the method was off before we believed it.' },
      {
        check: {
          ask: 'You calculate a crystallinity of 118% for a polyethylene sample. What is the best next step?',
          replies: [
            'Report 118%, since the math is the math',
            'Check that ρs and ρc were not swapped, and that densities share one unit',
            'Round it down to 100%',
          ],
          right: 1,
          why: 'Crystallinity cannot pass 100%. A swap of densities or a unit mix-up is the usual cause. Rounding hides the mistake instead of fixing it.',
        },
      },
      {
        say: 'Here is a short list to run on every polymer answer before you hand it in.',
        board: {
          title: 'Check your own work',
          lines: [
            'Is the unit right? g/mol, g/cm³, %',
            'Is it in range? Mn between shortest and longest chain',
            'Is Mw ≥ Mn? Is crystallinity 0–100%?',
            'Does it fit the plastic? HDPE 70–90%, LDPE ≈ 50%',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own three-line checklist for polymer calculations, in words you will remember next week.',
          example: 'Units match. Mw is never below Mn. Crystallinity stays between 0 and 100.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Averages for chain length, density for crystallinity, and a habit: check every answer against what the material can do.' },
    ],
    recap: [
      'Mn = Σ xᵢMᵢ counts chains; Mw = Σ wᵢMᵢ favors heavy ones. Mw ÷ Mn is the dispersity, never below 1.',
      'Percent crystallinity = ρc(ρs − ρa) ÷ [ρs(ρc − ρa)] × 100. Denser means more crystalline.',
      'PE and PP float in water; PS, PET and PVC sink. A liquid of the right density splits them further.',
      'Check every answer: units, range, and whether it fits the material.',
    ],
    words: [
      { term: 'number-average molar mass', means: 'Mn: the average chain mass with every chain counted equally' },
      { term: 'weight-average molar mass', means: 'Mw: the average chain mass with heavier chains counted more' },
      { term: 'dispersity', means: 'Mw ÷ Mn: how widely chain lengths are spread; 1 means all the same' },
      { term: 'sink-float test', means: 'sorting materials by whether they float or sink in a liquid of known density' },
      { term: 'polyolefin', means: 'a polymer made from simple alkenes, mainly polyethylene and polypropylene' },
    ],
    homework: {
      deed: 'Float-test five household plastics and log the results',
      how: 'Find five plastic items headed for recycling, with resin codes if possible. Cut a fingernail-size chip from each with scissors. Drop each in a glass of tap water, tap off bubbles, and note float or sink. Make a table: item, code, float or sink, and whether that matches the densities on today’s board. For any surprise, retest a clean chip and write what you think caused it. Recycle the chips afterward. About 20 minutes.',
      link: 'https://en.wikipedia.org/wiki/Plastic_recycling',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mse303-6',
    title: 'Practice: molding numbers and defects',
    minutes: 13,
    goals: [
      'Estimate the clamp force a mold needs',
      'Scale cooling time with wall thickness',
      'Name common molding defects from a part and give a likely cause',
    ],
    steps: [
      {
        say: 'In lesson 2 you learned how a part is molded. Today you size the press, time the cycle and diagnose bad parts, the way a process engineer does.',
        board: {
          title: 'MSE 303 · Lesson 6: Molding by the numbers',
          lines: [
            'Clamp force: how hard the press holds the mold shut',
            'Cooling time: most of the cycle, set by wall thickness',
            'Defects: short shot, flash, sink, warp, weld line, burn',
            'Every defect has a cause you can name and test',
          ],
        },
      },
      { say: 'Molding shops quote jobs with exactly these numbers. Which press, how many seconds a cycle, how much scrap. Get them right and the quote is right.' },
      { say: 'The melt pushes the mold halves apart. If the press cannot hold them shut, plastic squirts out the seam. So the first question is clamp force.' },
      {
        say: 'Clamp force is the cavity pressure times the projected area: the area of the part’s shadow, seen along the direction the mold opens.',
        board: {
          title: 'Clamp force',
          lines: [
            'F = projected area × cavity pressure',
            'Worked: lid 12 cm × 10 cm = 120 cm² = 0.0120 m²',
            'Pressure 30 MPa = 30 × 10⁶ Pa',
            'F = 0.0120 × 30 × 10⁶ = 360,000 N = 360 kN',
            'U.S. presses are rated in tons: 360 kN ≈ 40 tons',
          ],
        },
      },
      { say: 'The trap is the area unit. 1 m² is 10,000 cm², not 100. Divide by 10,000. Get it wrong and you buy a press a hundred times too big.' },
      { say: 'In the U.S. a press is sold by tons of clamp. One U.S. ton-force is about 8.9 kN. Engineers add a safety margin, often 10 to 20 percent.' },
      {
        solve: {
          title: 'Clamp force for a four-cavity mold',
          prompt: 'A mold has 4 cavities, each with a projected area of 50 cm². The runner that feeds them adds 20 cm². The cavity pressure is 35 MPa. What clamp force is needed, in kN?',
          answer: 770,
          tolerance: 5,
          unit: 'kN',
          hints: [
            'Total area = 4 × 50 + 20 = 220 cm². Convert to m² by dividing by 10,000.',
            '0.0220 m² × 35 × 10⁶ Pa = ? N. Divide by 1,000 for kN.',
          ],
          solution: 'Area = 4 × 50 + 20 = 220 cm² = 0.0220 m². F = 0.0220 × 35 × 10⁶ = 770,000 N = 770 kN, about 87 U.S. tons before a safety margin.',
          after: 'Do not forget the runner. It fills with melt too, and it pushes on the mold like the parts do.',
        },
      },
      {
        say: 'Cooling is usually the longest part of the cycle. Heat leaves by conduction through the wall, so cooling time grows with the square of the thickness.',
        board: {
          title: 'Cooling time scales with thickness²',
          lines: [
            't₂ = t₁ × (h₂ / h₁)²',
            'Double the wall → four times the cooling',
            'Worked: 1.5 mm cools in 6 s; 3.0 mm → 6 × 4 = 24 s',
            'Thin, even walls: faster cycles, fewer sink marks',
          ],
        },
      },
      {
        check: {
          ask: 'A designer thickens a wall from 2 mm to 4 mm "to make it stronger". What happens to cooling time, all else equal?',
          replies: ['It doubles', 'It roughly quadruples', 'It stays the same'],
          right: 1,
          why: 'Cooling time goes with thickness squared: (4 ÷ 2)² = 4. A rib is often a better way to add stiffness without the long cooling and the sink marks.',
        },
      },
      {
        solve: {
          title: 'Cooling a thicker wall',
          prompt: 'A part with 2.0 mm walls needs 10 s of cooling. The same part redesigned with 3.0 mm walls, in the same plastic and mold temperature, needs how many seconds?',
          answer: 22.5,
          tolerance: 0.3,
          unit: 's',
          hints: [
            't₂ = t₁ × (h₂ ÷ h₁)². The ratio is 3.0 ÷ 2.0 = 1.5.',
            '1.5² = 2.25. Multiply by 10 s.',
          ],
          solution: 't₂ = 10 × (3.0 ÷ 2.0)² = 10 × 2.25 = 22.5 s. A 50% thicker wall costs 125% more cooling time.',
        },
      },
      {
        say: 'Now the bad parts. A good engineer reads a defect like a clue. Each one points to a cause you can test.',
        board: {
          title: 'Common molding defects',
          lines: [
            'Short shot: part not full → too little melt, pressure, heat',
            'Flash: thin fin at the seam → clamp too low, worn mold',
            'Sink / warp: uneven walls, too little hold or cooling',
            'Weld line: two flow fronts meet → weak, visible line',
            'Burn mark: trapped air heats up → poor venting',
          ],
        },
      },
      { say: 'A short shot and flash are opposites. One means the melt did not reach far enough. The other means it went somewhere it should not.' },
      { say: 'A weld line forms where melt flows around a hole and meets itself. The fronts have cooled a little, so they do not knit fully. It is a weak spot.' },
      { say: 'Sink and warp you already know from lesson 2: thick spots shrink late. The cure is in the design as much as in the press settings.' },
      {
        check: {
          ask: 'Every part from a press has a thin, papery fin along the seam where the mold halves meet. Which is the most likely cause?',
          replies: [
            'The melt is too cold',
            'The clamp force is too low for the pressure, or the mold faces are worn',
            'The cooling time is too long',
          ],
          right: 1,
          why: 'Flash is melt forced into the gap at the parting line. Too little clamp, too much injection pressure or a damaged seam lets it in. Cold melt gives short shots instead.',
        },
      },
      { say: 'The common mistake is changing three settings at once. Change one, run ten parts, and write down what happened. Then you know what fixed it.' },
      {
        note: {
          prompt: 'Pick two defects from the board. For each, write one setting you would change first, and why.',
          example: 'Short shot: raise the melt temperature a little so it flows farther. Burn mark: clean or add a vent.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now size a press, predict a cycle and read a bad part. Change one thing at a time, and keep notes.' },
    ],
    recap: [
      'Clamp force = projected area × cavity pressure. Include the runner, and divide cm² by 10,000 for m².',
      'Cooling time grows with wall thickness squared: double the wall, four times the cooling.',
      'Short shot means too little fill; flash means melt escaped at the seam; sink and warp come from uneven cooling.',
      'Troubleshoot by changing one setting at a time and recording the result.',
    ],
    words: [
      { term: 'clamp force', means: 'the force a press uses to hold the mold halves shut during injection' },
      { term: 'projected area', means: 'the area of a part’s outline seen along the direction the mold opens' },
      { term: 'short shot', means: 'a molded part that is not completely filled' },
      { term: 'flash', means: 'a thin fin of plastic that leaked out at the mold’s parting line' },
      { term: 'weld line', means: 'a visible, weaker line where two flow fronts met in the mold' },
      { term: 'runner', means: 'the channel in a mold that carries melt from the nozzle to the cavities' },
    ],
    homework: {
      deed: 'Make a defect log for five molded plastic parts',
      how: 'Collect five injection-molded items at home: caps, toy pieces, clips, containers. Look at each in good light for flash, sink marks, weld lines, short spots, warping or burn marks. Photograph any defect you find. Make a table with the item, the defect (or "none found"), and the most likely cause from today’s board. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mse303-7',
    title: 'Practice: critical flaws and thermal shock',
    minutes: 14,
    goals: [
      'Find the largest flaw a ceramic part can carry at a given stress',
      'Explain why ceramic strength scatters, and what designers do about it',
      'Estimate the temperature jump a glass can survive',
    ],
    steps: [
      {
        say: 'In lesson 3 you found the breaking stress from a flaw. Today we turn it around: how big a flaw can a part survive? Then, sudden heat.',
        board: {
          title: 'MSE 303 · Lesson 7: Flaws and thermal shock',
          lines: [
            'Critical flaw size: the largest flaw a part survives',
            'Why ceramic strength scatters',
            'Thermal shock: a fast change in temperature',
            'Units: K_Ic in MPa·√m → flaw size in meters',
          ],
        },
      },
      {
        say: 'Rearrange the lesson 3 formula for the flaw. Any flaw longer than a_c will grow at that stress.',
        board: {
          title: 'Critical flaw size',
          lines: [
            'a_c = (1/π) × (K_Ic / σ)²',
            'Worked: alumina, K_Ic = 4 MPa·√m, σ = 200 MPa',
            'K/σ = 0.02 √m;  squared = 4.0 × 10⁻⁴ m',
            'a_c = 4.0 × 10⁻⁴ ÷ π = 1.27 × 10⁻⁴ m = 127 µm',
            'Inspection must find every flaw under that',
          ],
        },
      },
      { say: 'That answer matters on the job. If your inspection can only see flaws bigger than 200 µm, it can miss one that breaks the part.' },
      { say: 'The mistake people really make is units. K is in MPa·√m and σ in MPa, so a comes out in meters. Multiply by a million for micrometers.' },
      {
        solve: {
          title: 'How big a flaw can the glass carry?',
          prompt: 'A glass panel has K_Ic = 0.75 MPa·√m. In use it carries a tensile stress of 30 MPa. Using a_c = (1/π)(K_Ic/σ)², what is the critical flaw size, in micrometers?',
          answer: 199,
          tolerance: 2,
          unit: 'µm',
          hints: [
            'K/σ = 0.75 ÷ 30 = 0.025. Square it.',
            '0.025² = 6.25 × 10⁻⁴. Divide by π, then multiply by 1,000,000 to get µm.',
          ],
          solution: '(0.75 ÷ 30)² = 6.25 × 10⁻⁴ m. ÷ π = 1.99 × 10⁻⁴ m = 199 µm. A scratch deeper than about 0.2 mm would break this panel at 30 MPa.',
          after: 'About the thickness of two sheets of paper. Glass designs keep stresses low for this reason.',
        },
      },
      {
        check: {
          ask: 'If the stress on a ceramic part is doubled, what happens to its critical flaw size?',
          replies: ['It halves', 'It drops to a quarter', 'It doubles'],
          right: 1,
          why: 'a_c goes as 1 ÷ σ². Twice the stress allows a flaw only a quarter as large. Small changes in load make a big difference to a brittle part.',
        },
      },
      {
        say: 'Break ten identical ceramic bars and you get ten different strengths. Each bar has its own worst flaw. So designers use statistics.',
        board: {
          title: 'Strength scatters',
          lines: [
            'Each bar fails at its own largest flaw',
            'Weibull modulus m: low m = wide scatter',
            'Ceramics: m ≈ 5–20 · metals: far higher',
            'Bigger part → more flaws → lower typical strength',
            'Design to a failure probability, e.g. 1 in a million',
          ],
        },
      },
      { say: 'Metals bend before they break, so their strength barely scatters. A ceramic has no such warning. Its weakest spot decides everything.' },
      { say: 'This is why one good test bar proves little. Ceramic makers test many bars and design to a small chance of failure, not to the average.' },
      {
        say: 'Now heat. Pour cold water on a hot glass and the skin cools and shrinks first. The core holds it back, so the skin is pulled into tension.',
        board: {
          title: 'Thermal shock',
          lines: [
            'ΔT_c ≈ σ_f (1 − ν) / (E α)',
            'σ_f strength · ν Poisson’s ratio · E stiffness',
            'α: thermal expansion per °C',
            'Low α survives bigger jumps: borosilicate, fused silica',
            'Soda-lime α ≈ 9 × 10⁻⁶; borosilicate ≈ 3.3 × 10⁻⁶',
          ],
        },
      },
      { say: 'So three things help: low expansion α, high strength, and low stiffness E. Borosilicate wins on α, which is why it goes in lab glassware.' },
      {
        solve: {
          title: 'How big a jump can window glass take?',
          prompt: 'Soda-lime glass: σ_f = 50 MPa, ν = 0.22, E = 70 GPa (70,000 MPa), α = 9.0 × 10⁻⁶ per °C. Using ΔT_c = σ_f(1 − ν) ÷ (Eα), what sudden temperature drop can it survive, in °C?',
          answer: 62,
          tolerance: 1,
          unit: '°C',
          hints: [
            'Top: 50 × (1 − 0.22) = 39 MPa. Bottom: 70,000 MPa × 9.0 × 10⁻⁶.',
            'Bottom = 0.63 MPa per °C. Divide 39 by 0.63.',
          ],
          solution: 'σ_f(1 − ν) = 50 × 0.78 = 39 MPa. Eα = 70,000 × 9.0 × 10⁻⁶ = 0.63 MPa/°C. ΔT_c = 39 ÷ 0.63 ≈ 62 °C.',
          after: 'Keep E and σ_f in the same unit, MPa here. Mixing GPa and MPa gives an answer off by a thousand.',
        },
      },
      {
        lab: {
          title: 'Quenching two kinds of glass',
          at: 1,
          intro: 'Come to the furnace, goggles on, behind the screen. Esther has a soda-lime rod and a borosilicate rod at 150 °C, and a bucket of cool water.',
          steps: [
            {
              do: 'Predict before the quench',
              ask: 'The drop is about 130 °C. Soda-lime survives about 62 °C. Which rod will crack?',
              replies: ['The soda-lime rod', 'The borosilicate rod', 'Neither'],
              right: 0,
              why: '130 °C is about twice what soda-lime can take. Borosilicate has about a third of the expansion, so its limit is near 190 °C and it should survive.',
            },
            {
              do: 'Esther quenches the soda-lime rod',
              see: 'A sharp tick, and a web of fine cracks runs over the surface. The rod comes out in one piece but crazed all over.',
            },
            {
              do: 'Esther quenches the borosilicate rod',
              see: 'It hisses and steams, and comes out whole and clear. No cracks show, even under the magnifier.',
            },
            {
              do: 'Look at the cracks under the light',
              see: 'They start at the surface and run inward a short way. The skin, pulled into tension as it cooled, is where they began.',
            },
          ],
          record: 'In your own words: why did the borosilicate rod survive the same quench?',
          after: 'That is why lab glassware is borosilicate. Never test this at home: hot glass shatters dangerously.',
        },
      },
      { say: 'The numbers matched the prediction. That is the point of a quick calculation: it tells you what to expect before anything breaks.' },
      { say: 'Two checks for this kind of problem. Is ΔT tens or hundreds of degrees for glass? Did you keep E and σ in one unit? Those catch most slips.' },
      {
        check: {
          ask: 'A student gets ΔT_c = 0.062 °C for window glass. What most likely went wrong?',
          replies: [
            'The Poisson ratio was left out',
            'Window glass really cracks at that',
            'σ_f went in as 0.05 GPa while E went in as 70,000 MPa',
          ],
          right: 2,
          why: 'Exactly 1,000 times too small points to a unit mix-up. You pour hot tea into glasses every day, so 0.06 °C cannot be right. Common sense is a check too.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a sudden chill crack a hot glass, and why does low thermal expansion help?',
          look: ['surface', 'shrinks', 'tension', 'expansion'],
          model: 'The surface cools first and tries to shrink, but the hot core holds it, so the surface goes into tension and cracks start from its flaws. With low expansion, the surface shrinks less, so the stress is smaller.',
        },
      },
      { pause: PAUSE },
      { say: 'Today: the flaw a part can carry, why strength scatters, and how big a heat shock it survives. Check units, then check with common sense.' },
    ],
    recap: [
      'Critical flaw size a_c = (1/π)(K_Ic/σ)². Doubling the stress cuts it to a quarter.',
      'Ceramic strength scatters because each piece has its own worst flaw. Design to a failure probability.',
      'Thermal shock limit ΔT_c ≈ σ_f(1 − ν) ÷ (Eα). Low expansion, as in borosilicate, survives bigger jumps.',
      'Keep units consistent: MPa with MPa, meters for flaw size, then convert.',
    ],
    words: [
      { term: 'critical flaw size', means: 'the largest flaw a part can carry at a given stress without a crack growing' },
      { term: 'Weibull modulus', means: 'a number describing how widely a brittle material’s strength scatters; low means wide' },
      { term: 'thermal shock', means: 'cracking caused by a sudden change in temperature' },
      { term: 'thermal expansion coefficient', means: 'α: how much a material grows per degree of heating' },
      { term: 'borosilicate glass', means: 'a glass with boron oxide added, low in expansion and resistant to thermal shock' },
    ],
    homework: {
      deed: 'Read the heat labels on three glass or ceramic kitchen items',
      how: 'Find three glass or ceramic items in your kitchen: a baking dish, a mug, a jar, a storage container. Read the bottom, the box or the maker’s website for oven, microwave, freezer and "avoid sudden temperature changes" warnings. Make a table of item, material if stated, and its warnings. Then write two sentences linking one warning to thermal shock. Do not test anything with heat or cold. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mse303-8',
    title: 'Practice: composite fractions and stiffness',
    minutes: 14,
    goals: [
      'Convert a fiber mass fraction to a volume fraction',
      'Find a composite’s stiffness along and across the fibers, and its density',
      'Catch the common mistakes in composite calculations',
    ],
    steps: [
      {
        say: 'Last practice lesson. In lesson 4 you burned the matrix off a coupon and met the rule of mixtures. Today you join those two into one real calculation.',
        board: {
          title: 'MSE 303 · Lesson 8: Composite practice',
          lines: [
            'Burn-off gives mass fraction; the rule needs volume',
            'Mass fraction → volume fraction with densities',
            'Stiffness along and across; composite density',
            'The three mistakes everyone makes once',
          ],
        },
      },
      { say: 'A lab report or a supplier sheet usually gives fiber content by weight. The rule of mixtures needs it by volume. Mixing them up is mistake number one.' },
      {
        say: 'To convert, turn each mass into a volume by dividing by its density. Then take the fiber’s share of the total volume.',
        board: {
          title: 'Mass fraction → volume fraction',
          lines: [
            'V_f = (W_f / ρ_f) ÷ [ W_f / ρ_f + W_m / ρ_m ]',
            'Lesson 4 coupon: W_f = 0.65 glass, W_m = 0.35 epoxy',
            'ρ glass = 2.54, ρ epoxy = 1.20 g/cm³',
            '0.65/2.54 = 0.256;  0.35/1.20 = 0.292',
            'V_f = 0.256 ÷ 0.548 = 0.467, about 47%',
          ],
        },
      },
      { say: 'Work it in two steps on paper, every time. First each volume, then the share. Doing it all in one line on a calculator is where slips creep in.' },
      { say: 'See how 65 percent by mass became 47 percent by volume. Glass is twice as dense as epoxy, so it takes up less room than its weight suggests.' },
      {
        check: {
          ask: 'Fibers denser than the matrix make up 60% of a composite by mass. Their volume fraction is…',
          replies: ['more than 60%', 'less than 60%', 'exactly 60%'],
          right: 1,
          why: 'Dense fibers pack their mass into a small volume, so their volume share is smaller than their mass share. Glass and carbon fibers are both denser than epoxy.',
        },
      },
      {
        solve: {
          title: 'Volume fraction of carbon fiber',
          prompt: 'A carbon/epoxy part is 70% fiber by mass. Carbon fiber is 1.80 g/cm³ and epoxy 1.20 g/cm³. What percent of its volume is fiber?',
          answer: 60.9,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Fiber volume per gram of part: 0.70 ÷ 1.80. Matrix: 0.30 ÷ 1.20.',
            '0.389 and 0.250. V_f = 0.389 ÷ (0.389 + 0.250). Multiply by 100.',
          ],
          solution: '0.70 ÷ 1.80 = 0.3889; 0.30 ÷ 1.20 = 0.2500. V_f = 0.3889 ÷ 0.6389 = 0.609, or 60.9% by volume.',
          after: 'That is a typical figure for an aerospace prepreg part.',
        },
      },
      {
        say: 'With V_f in hand, three numbers follow. Density is a plain volume average. Stiffness along the fibers too. Across them, use the reciprocal rule.',
        board: {
          title: 'Three results from one V_f',
          lines: [
            'ρ_c = V_f ρ_f + V_m ρ_m',
            'E along = V_f E_f + V_m E_m',
            '1 / E across = V_f / E_f + V_m / E_m',
            'Glass/epoxy, V_f = 0.467: ρ_c = 1.19 + 0.64 = 1.83',
            'Specific stiffness = E / ρ_c',
          ],
        },
      },
      { say: 'In the worked line, 0.467 × 2.54 = 1.19 and 0.533 × 1.20 = 0.64. Add them: 1.83 g/cm³. Lighter than aluminum at 2.70.' },
      { say: 'Mistake number two: forgetting the across direction. A part loaded any way but along its fibers is far weaker than the headline number says.' },
      { say: 'Now you do one alone: the lesson 4 carbon panel, loaded across its fibers. Write each term before you add them.' },
      {
        solve: {
          title: 'Stiffness across the fibers',
          prompt: 'A unidirectional carbon/epoxy panel has V_f = 0.60, with fiber E = 230 GPa and epoxy E = 3 GPa. Using 1/E = V_f/E_f + V_m/E_m, what is its stiffness across the fibers, in GPa?',
          answer: 7.36,
          tolerance: 0.05,
          unit: 'GPa',
          hints: [
            '0.60 ÷ 230 = 0.00261. 0.40 ÷ 3 = 0.1333. Add them.',
            '1/E = 0.1359. Take the reciprocal.',
          ],
          solution: '1/E = 0.60/230 + 0.40/3 = 0.00261 + 0.13333 = 0.13594. E = 1 ÷ 0.13594 = 7.36 GPa. Along the fibers the same panel is 139.2 GPa, nineteen times stiffer.',
          after: 'Notice the epoxy term is fifty times the fiber term. Across the fibers, the matrix decides.',
        },
      },
      { say: 'Real parts solve this with layers. Plies at 0, +45, −45 and 90 degrees make a quasi-isotropic laminate, roughly equal in every direction in its plane.' },
      { say: 'For carbon/epoxy that gives roughly a third of the along-fiber stiffness, about 45 to 50 GPa, but in every direction. That trade is usually worth it.' },
      {
        say: 'Mistake number three: assuming the part is perfect. Real composites have voids, tiny air pockets, and each one percent costs some strength.',
        board: {
          title: 'Check your composite numbers',
          lines: [
            'Did you convert mass % to volume % first?',
            'E along: between E_m and E_f, near V_f × E_f',
            'E across: only a few times E_m',
            'Real parts: voids 1–5%; aerospace aims for under 1–2%',
            'Rule of mixtures along is an upper estimate',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds E along the fibers = 250 GPa for glass/epoxy with fiber E = 72 GPa. What is wrong?',
          replies: [
            'Nothing; composites can beat their fibers',
            'The answer cannot exceed the fiber’s 72 GPa, so a number was misentered',
            'Voids made it stiffer',
          ],
          right: 1,
          why: 'Along the fibers, E is a weighted average of 72 and 3 GPa, so it must lie between them. 250 GPa means a wrong input, perhaps a carbon fiber value.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you convert mass fraction to volume fraction before using the rule of mixtures?',
          look: ['volume', 'density', 'mass', 'space'],
          model: 'The rule of mixtures averages by how much space each phase fills. Fibers and matrix have different densities, so their mass shares are not their volume shares. Dividing each mass by its density gives the volumes.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. You can now do the polymer, molding, ceramic and composite math, and check it. Next unit, we use it on the job.' },
    ],
    recap: [
      'Convert mass fraction to volume fraction by dividing each mass by its density before using the rule of mixtures.',
      'Density and along-fiber stiffness are volume averages. Across the fibers, the reciprocal rule makes the matrix decide.',
      'Layers at 0, ±45 and 90° give a quasi-isotropic laminate, about a third as stiff as along the fibers, in every direction.',
      'Check that E along lies between the matrix and the fiber, and remember real parts have voids.',
    ],
    words: [
      { term: 'volume fraction', means: 'the share of a composite’s volume taken by one phase, such as the fibers' },
      { term: 'mass fraction', means: 'the share of a composite’s mass taken by one phase' },
      { term: 'unidirectional', means: 'with all fibers laid in one direction' },
      { term: 'quasi-isotropic laminate', means: 'a stack of plies in several directions, roughly equally stiff in every direction of its plane' },
      { term: 'void', means: 'a small trapped air pocket in a composite, which lowers its strength' },
      { term: 'ply', means: 'one layer of fibers and matrix in a laminate' },
    ],
    homework: {
      deed: 'Build a composite stiffness spreadsheet and chart it',
      how: 'In a free spreadsheet (Google Sheets or similar), make a column of V_f from 0 to 0.7 in steps of 0.1. Add columns for E along and E across, using glass E = 72 GPa and epoxy E = 3 GPa. Make a chart with both lines. Check that your V_f = 0.6 row gives 44.4 GPa along. Write two sentences under the chart on what it shows. Save or export it. About 30 minutes.',
    },
  },

  // ═════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mse303-9',
    title: 'On the job: choosing a plastic for a client',
    minutes: 14,
    goals: [
      'Read a plastic’s datasheet and find the properties a product needs',
      'Screen candidate plastics against a client’s real requirements',
      'Write a short, clear material recommendation to a client',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson now is a real case. Today a client: a small kitchenware company wants a reusable food container.',
        board: {
          title: 'MSE 303 · Lesson 9: The client’s container',
          lines: [
            'Client: a small kitchenware company',
            'Needs: food-safe, dishwasher-safe, microwave-safe',
            'Wants: a clear lid; low cost; 500 mL size',
            'Your job: pick the plastics, say why, in writing',
          ],
        },
      },
      { say: 'When I made dashboard plastics, every job began like this: a list of needs from someone who is not a materials engineer. Your job is to translate.' },
      {
        say: 'Turn each need into a property you can look up. Dishwasher-safe means it must not soften at about 70 °C wet heat. That is a heat rating.',
        board: {
          title: 'Needs → properties',
          lines: [
            'Dishwasher: heat deflection temperature (HDT), Tg, Tm',
            'Microwave: no softening near boiling; low water uptake',
            'Food contact: in the U.S., FDA rules, 21 CFR 174–178',
            'Clear lid: amorphous plastic (PC, copolyester)',
            'Cost: price per kg × grams per part',
          ],
        },
      },
      { say: 'Write the needs as a table: the need, the property, the limit. A need with no number is not finished. Ask the client until it has one.' },
      { say: 'Data comes from datasheets. Resin makers publish them, and free search sites like MatWeb and UL Prospector collect thousands.' },
      {
        say: 'A datasheet lists each property with its test standard. That tells you how it was measured, so you can compare two plastics fairly.',
        board: {
          title: 'Reading a datasheet',
          lines: [
            'Tensile modulus: ASTM D638 or ISO 527',
            'Heat deflection temp: ASTM D648 or ISO 75, at a set load',
            'Melt flow rate: ASTM D1238 or ISO 1133',
            'Flammability: UL 94 (HB, V-2, V-1, V-0)',
            'Values are typical, not guaranteed minimums',
          ],
        },
      },
      { say: 'Watch the test load on heat deflection. A value at 0.45 MPa is much higher than one at 1.8 MPa for the same plastic. Compare like with like.' },
      {
        check: {
          ask: 'One datasheet gives an HDT of 100 °C at 0.45 MPa. Another plastic shows 85 °C at 1.8 MPa. What can you say?',
          replies: [
            'The first is clearly better for heat',
            'You cannot compare them until both are at the same load',
            'They are the same plastic',
          ],
          right: 1,
          why: 'HDT depends on the load used in the test. A lower load gives a higher number. Find both values at one load before you rank them.',
        },
      },
      {
        say: 'Now screen. PET is cheap and clear, but its Tg is about 75 °C, so it can warp in a hot dishwasher. It fails the screen for the container body.',
        board: {
          title: 'Screening the candidates',
          lines: [
            'PP: Tm ≈ 160–165 °C, cheap, tough, translucent → body',
            'PET: Tg ≈ 75 °C, warps in hot wash → rejected',
            'PC: clear, tough; made from BPA, many buyers avoid it',
            'Copolyester (e.g. Tritan): clear, BPA-free → lid',
            'Confirm each grade’s FDA compliance with its supplier',
          ],
        },
      },
      { say: 'Polycarbonate is clear and tough, but it is made from bisphenol A. Many buyers now want BPA-free, so a client may reject it whatever the data say.' },
      { say: 'Polypropylene is the workhorse of food containers. It handles the dishwasher and the microwave, and it is among the cheapest plastics there is.' },
      { say: 'Food-contact rules apply to the exact grade, not the family. Ask the supplier for a letter of compliance for your grade, and keep it on file.' },
      {
        solve: {
          title: 'Resin cost of one container',
          prompt: 'The PP container body has a volume of 45 cm³ of plastic. PP has a density of 0.905 g/cm³, and the resin costs $1.40 per kg. What is the resin cost of one body, in dollars? Give three decimal places.',
          answer: 0.057,
          tolerance: 0.001,
          unit: 'dollars',
          hints: [
            'Mass = 45 × 0.905 = 40.7 g = 0.0407 kg.',
            'Cost = 0.0407 kg × $1.40 per kg.',
          ],
          solution: 'Mass = 45 cm³ × 0.905 g/cm³ = 40.7 g = 0.0407 kg. Cost = 0.0407 × $1.40 = $0.057, under six cents of resin.',
          after: 'Resin is often a small part of the price. The mold, the machine time and shipping usually cost more.',
        },
      },
      { say: 'Now the last step, and the one clients remember: telling them. Lead with the answer, give one reason for each choice, and say what happens next.' },
      {
        check: {
          ask: 'Which opening line is best for the client email?',
          replies: [
            'Polymers differ in their chain structure and crystallinity…',
            'My recommendation: a polypropylene body with a clear copolyester lid.',
            'There are many plastics, and choosing is hard.',
          ],
          right: 1,
          why: 'A busy client wants the answer first. The reasons follow. A lecture on chains belongs in an appendix, if anywhere.',
        },
      },
      {
        code: {
          title: 'The recommendation email',
          kind: 'write',
          prompt: 'Write a short email to the client, 4 to 7 sentences. Recommend polypropylene for the body and a clear copolyester for the lid, say why PET was rejected, and say you will get supplier compliance letters.',
          starter: 'Hi, we think plastic would work. Let us know.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Recommends polypropylene', uses: 'polypropylene|\\bPP\\b' },
            { name: 'Names the lid material', uses: 'copolyester|Tritan' },
            { name: 'Says why PET was rejected', uses: 'PET' },
            { name: 'Mentions the dishwasher', uses: 'dishwasher', flags: 'i' },
            { name: 'Mentions compliance letters', uses: 'complian', flags: 'i' },
          ],
          hints: [
            'Lead with the recommendation: polypropylene body, copolyester lid.',
            'Then one sentence each: why PET was rejected (it softens near 75 °C), the cost, and the compliance letters as the next step.',
          ],
          solution: 'Hi Dana, my recommendation is a polypropylene (PP) body with a clear copolyester lid. PP holds up in the dishwasher and the microwave, and its resin costs under six cents per container. I ruled out PET because it softens near 75 °C and can warp in a hot wash. A copolyester such as Tritan gives you the clear, BPA-free lid you asked for. Next, I will request food-contact compliance letters from the suppliers for the exact grades. Can we review samples next week?',
          review: 'The recommendation comes first, each choice has a reason a non-engineer can follow, and there is a clear next step.',
          after: 'A client can act on that email without a datasheet open. That is the job.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask any client before you choose a plastic for them.',
          example: 'How hot will it get? What will touch it? How many will you make, and at what price?',
        },
      },
      { pause: PAUSE },
      { say: 'Translate needs into properties, compare datasheet values fairly, screen, then tell the client plainly. That is material selection at work.' },
    ],
    recap: [
      'Turn each client need into a property: dishwasher-safe means a heat rating; clear means an amorphous plastic.',
      'Compare datasheet values only at the same test standard and load. Datasheet values are typical, not guaranteed.',
      'Food contact in the U.S. falls under FDA rules; get a compliance letter for the exact grade.',
      'Tell the client the choice first, then the reasons and the next step.',
    ],
    words: [
      { term: 'datasheet', means: 'a supplier’s list of a material grade’s properties and the tests used to measure them' },
      { term: 'heat deflection temperature', means: 'HDT: the temperature at which a test bar bends a set amount under a set load' },
      { term: 'grade', means: 'one specific commercial version of a plastic, with its own datasheet' },
      { term: 'letter of compliance', means: 'a supplier’s written statement that a grade meets a rule, such as FDA food-contact rules' },
      { term: 'screening', means: 'removing candidates that fail a hard requirement before ranking the rest' },
    ],
    homework: {
      deed: 'Compare two real plastic datasheets for a product you use',
      how: 'Pick a plastic product you use with heat, such as a food container or a travel mug. On MatWeb or a resin maker’s site, find a datasheet for a likely plastic (for example a PP homopolymer) and one alternative. Write down density, tensile modulus and heat deflection temperature, with the test load for HDT. In five sentences, say which you would choose for that product and why. About 30 minutes.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mse303-10',
    title: 'On the job: short shots on the molding floor',
    minutes: 14,
    goals: [
      'Work a production problem from symptom to root cause with data',
      'Use a melt flow test and a scrap cost to support a decision',
      'Follow the safety rules of a molding floor, including lockout',
    ],
    steps: [
      {
        say: 'Today’s case is an email from a plant manager. "Since Monday, 6 percent of our bottle caps are short shots. Find out why by Friday."',
        board: {
          title: 'MSE 303 · Lesson 10: The short-shot case',
          lines: [
            'Symptom: 6% of caps not fully filled, since Monday',
            'Tools: scrap log, process sheet, a melt flow test',
            'Method: 5 Whys, one change at a time',
            'Result: a short report the manager can act on',
          ],
        },
      },
      { say: 'From lesson 6 you know a short shot means the melt did not reach the end. Too little melt, too little pressure, or a melt too thick to flow.' },
      { say: 'First, go and look. Pull ten bad caps and ten good ones from the line. Where on the cap is plastic missing? Always at the same spot?' },
      { say: 'Start with what changed. Ask: what was different on Monday? A new resin lot, a new operator, a repaired mold, a hotter day?' },
      {
        say: 'The scrap log shows the trouble started the shift a new lot of resin was loaded. Nothing else changed. So we test the resin.',
        board: {
          title: '5 Whys, so far',
          lines: [
            'Why short shots? The melt is not filling the end',
            'Why? It flows less easily than last week',
            'Why? Monday’s new resin lot may be thicker',
            'Test it: melt flow rate, old lot vs new lot',
          ],
        },
      },
      {
        say: 'The melt flow test is simple. Melt plastic in a heated barrel, push it out a small hole with a set weight, and weigh what comes out in ten minutes.',
        board: {
          title: 'Melt flow rate (ASTM D1238)',
          lines: [
            'PP: 230 °C, 2.16 kg weight',
            'Result in grams per 10 minutes (g/10 min)',
            'Higher number = thinner melt = easier to fill',
            'Lower number = longer chains = tougher, but thicker',
          ],
        },
      },
      {
        lab: {
          title: 'Melt flow: old lot against new lot',
          at: 1,
          intro: 'Come over to the furnace bench. Esther has the melt indexer heated to 230 °C, with bags from the old and the new lots. Heat gloves on.',
          steps: [
            {
              do: 'Run the old lot for 60 seconds',
              see: 'A thin, clear strand creeps out of the die. Esther cuts it at 60 seconds. It weighs 1.20 g.',
            },
            {
              do: 'Work out the old lot’s melt flow rate',
              ask: '1.20 g in 60 s. What is that in g/10 min?',
              replies: ['1.2 g/10 min', '12 g/10 min', '120 g/10 min'],
              right: 1,
              why: 'Ten minutes is ten times 60 s, so 1.20 × 10 = 12 g/10 min. That matches the supplier’s spec of 12 for this grade.',
            },
            {
              do: 'Run the new lot for 60 seconds',
              see: 'The strand comes out slower and thicker-looking. At 60 seconds it weighs only 0.40 g, a melt flow of 4 g/10 min.',
            },
            {
              do: 'Decide what the test shows',
              ask: 'What does a melt flow of 4 instead of 12 tell you?',
              replies: [
                'The new lot is a thicker melt, likely the wrong grade',
                'The new lot flows three times more easily',
                'The test is broken',
              ],
              right: 0,
              why: 'A much lower flow rate means the melt is far thicker, so it cannot fill the far end of the cap at the same settings. Check the bag label and the certificate of analysis.',
            },
          ],
          record: 'In your own words: how did the melt flow test link the new lot to the short shots?',
          after: 'The root cause: the supplier shipped a lower-flow grade. Return the lot, not just turn up the heat.',
        },
      },
      { say: 'Could you just raise the heat and push harder? Maybe, for a day. But you would be hiding a wrong material, and the caps may not perform the same.' },
      {
        check: {
          ask: 'Why is "return the wrong lot" a better fix than "raise the melt temperature until the caps fill"?',
          replies: [
            'Raising temperature is not allowed by law',
            'It fixes the root cause instead of hiding it, and keeps the part to its spec',
            'Hot melt always burns',
          ],
          right: 1,
          why: 'A wrong grade may differ in toughness or seal. Tweaking settings treats the symptom. Fixing the cause keeps every cap to its qualified material.',
        },
      },
      {
        say: 'Now safety. A molding machine clamps with tons of force and its barrel runs above 200 °C. The rules exist because people have been hurt.',
        board: {
          title: 'Safety on a molding floor (U.S.)',
          lines: [
            'Never reach past the gate while the press can cycle',
            'Lockout/tagout before work in the mold: OSHA 1910.147',
            'Machine guarding: ANSI/PLASTICS B151.1',
            'Hot nozzle and purge: face shield and heat gloves',
          ],
        },
      },
      { say: 'As a new engineer you will often be the one asking operators questions. Listen to them. They usually saw the problem first.' },
      { say: 'Lockout means you shut off and lock every energy source yourself, with your own lock, and test that it is dead before your hands go in.' },
      {
        solve: {
          title: 'What the short shots cost',
          prompt: 'The cap mold has 8 cavities and a 20-second cycle, and runs 24 hours a day. 6% of caps are scrap. Each cap costs $0.04 to make. What does the scrap cost per day, in dollars?',
          answer: 82.94,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Caps per hour = 8 × 3600 ÷ 20 = 1,440. Per day: × 24.',
            '34,560 caps a day × 0.06 = 2,073.6 scrap caps. Multiply by $0.04.',
          ],
          solution: 'Caps per day = 8 × (3600 ÷ 20) × 24 = 34,560. Scrap = 34,560 × 0.06 = 2,073.6 caps. Cost = 2,073.6 × $0.04 = $82.94 a day, about $580 a week.',
          after: 'Put that number in the report. Managers act faster on dollars than on percentages.',
        },
      },
      { say: 'The report is short. What happened, what you tested, the root cause, the cost, the fix, and how you will stop it next time. One page.' },
      { say: 'The "next time" part matters most: for example, run a melt flow check on every new lot before it goes into the hopper.' },
      {
        check: {
          ask: 'Which step best prevents this problem from coming back?',
          replies: [
            'Telling operators to watch more closely',
            'Checking melt flow, or the supplier’s certificate, on every new lot before use',
            'Running the press slower forever',
          ],
          right: 1,
          why: 'An incoming check catches the next wrong lot before it makes scrap. "Watch more closely" is not a control, and running slower costs money every day.',
        },
      },
      {
        note: {
          prompt: 'Write the five headings of a one-page problem report, in the order you would use them.',
          example: 'What happened · What we tested · Root cause · Cost · Fix and prevention',
        },
      },
      { pause: PAUSE },
      { say: 'Symptom, what changed, a test, the root cause, the cost, a fix that stays fixed. And lockout before your hands go near a mold.' },
    ],
    recap: [
      'Start a production problem by asking what changed, then test that one thing.',
      'Melt flow rate (ASTM D1238) shows how easily a resin flows; a much lower number means a thicker melt.',
      'Fix the root cause rather than hiding it with settings, and add a check so it cannot return.',
      'In the U.S., lockout/tagout (OSHA 1910.147) comes before any work inside a mold.',
    ],
    words: [
      { term: 'melt flow rate', means: 'grams of plastic pushed through a standard die in ten minutes; higher means easier flow' },
      { term: 'resin lot', means: 'one batch of plastic pellets from a supplier, tracked by its own number' },
      { term: 'root cause', means: 'the underlying reason a problem happened, which if fixed stops it recurring' },
      { term: '5 Whys', means: 'a method of asking "why?" repeatedly until the root cause is found' },
      { term: 'lockout/tagout', means: 'shutting off and locking every energy source before working inside a machine' },
      { term: 'certificate of analysis', means: 'a supplier’s test results for one specific lot of material' },
    ],
    homework: {
      deed: 'Write a one-page 5 Whys report on a real problem at home',
      how: 'Pick a small real problem from your own home or routine: a drawer that sticks, a plant that keeps wilting, a bus you keep missing. Write one page with the five headings from today: what happened, what you checked, the root cause (ask why five times), the cost in time or money, and a fix that stops it coming back. Save it as a document. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mse303-11',
    title: 'On the job: why did the glass shelf break?',
    minutes: 14,
    goals: [
      'Read a glass fracture surface to find where and how a break began',
      'Estimate the breaking stress from the fracture mirror',
      'Write up a failure analysis honestly, within what the evidence shows',
    ],
    steps: [
      {
        say: 'Today a failure analysis. A shop’s glass display shelf broke overnight, with nobody near it. Their insurer wants to know why, in a report.',
        board: {
          title: 'MSE 303 · Lesson 11: The broken shelf',
          lines: [
            'Case: a glass shelf broke with no one near it',
            'Client: the shop’s insurer wants a written cause',
            'Tools: the pieces, a magnifier, photos, a ruler',
            'Method: find the origin, read the surface, estimate stress',
          ],
        },
      },
      { say: 'Rule one of failure analysis: do not tidy up. Photograph the pieces where they lie, label them, and keep a log of who handled them and when.' },
      { say: 'That log is called the chain of custody. If the report ends up in a dispute, it shows nobody changed the evidence.' },
      {
        say: 'First, what kind of glass? Annealed glass breaks into long, sharp shards. Tempered glass breaks into small cubes all at once.',
        board: {
          title: 'How the pieces tell you the glass',
          lines: [
            'Annealed: long, sharp shards; few cracks',
            'Tempered: small cubes, the whole pane at once',
            'Laminated: cracks, but the plastic layer holds it',
            'U.S. safety glazing is marked: CPSC 16 CFR 1201',
          ],
        },
      },
      { say: 'In the U.S., safety glass in doors and showers carries a small permanent mark, often called the bug, naming the standard it meets.' },
      {
        check: {
          ask: 'The shelf lies in a heap of small, blunt cubes. What does that tell you first?',
          replies: [
            'It was annealed glass',
            'It was tempered glass, which breaks this way all at once',
            'It was laminated glass',
          ],
          right: 1,
          why: 'Tempered glass stores stress, skin in compression and core in tension, as in lesson 3. Once a crack reaches the core, the energy breaks the whole pane into cubes.',
        },
      },
      {
        say: 'Next, find the origin. Crack branches point back to where the break began, like river forks traced upstream. In tempered glass, look for a butterfly.',
        board: {
          title: 'Reading the fracture surface',
          lines: [
            'Origin: the flaw where the crack began',
            'Mirror: a smooth, shiny zone around it',
            'Mist: a frosty ring just outside the mirror',
            'Hackle: rough ridges as the crack ran fast',
            'Bigger mirror → lower stress at failure',
          ],
        },
      },
      { say: 'Write down the load too. What sat on the shelf? How was it held? A shelf of light boxes puts only a few MPa into the glass.' },
      { say: 'The mirror size tells you the stress at the moment it broke. Glass scientists measured this for decades. The rule is short.' },
      {
        say: 'Stress times the square root of the mirror radius is a constant for each glass. For soda-lime glass it is about 1.95 MPa·√m.',
        board: {
          title: 'The mirror relation',
          lines: [
            'σ × √r = A',
            'r: mirror radius, in meters',
            'A ≈ 1.95 MPa·√m for soda-lime glass',
            'Worked: r = 0.50 mm → √0.0005 = 0.0224',
            'σ = 1.95 ÷ 0.0224 ≈ 87 MPa',
          ],
        },
      },
      {
        solve: {
          title: 'How hard was the shelf stressed?',
          prompt: 'Under the magnifier, the fracture mirror at the origin has a radius of 0.80 mm (0.00080 m). Using σ = A ÷ √r with A = 1.95 MPa·√m, what was the stress at failure, in MPa?',
          answer: 68.9,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            '√0.00080 = 0.0283.',
            'σ = 1.95 ÷ 0.0283.',
          ],
          solution: '√0.00080 m = 0.02828 √m. σ = 1.95 ÷ 0.02828 = 68.9 MPa.',
          after: 'Now ask: could the shelf’s load ever make that much stress? If not, look for something inside the glass.',
        },
      },
      {
        lab: {
          title: 'Reading a fracture origin',
          at: 0,
          intro: 'Come to the demonstration table. Gloves on. Here are the labeled pieces from the shelf, a 10× magnifier and a light you can angle.',
          steps: [
            {
              do: 'Trace the cubes back toward the center',
              see: 'Near the back edge, two larger pieces form a butterfly shape. Every crack line in the area runs out from a point between them.',
            },
            {
              do: 'Look at that point under the magnifier',
              see: 'A tiny dark speck, smaller than a grain of sand, sits inside the glass at the very center, not at the surface. A shiny mirror ring surrounds it.',
            },
            {
              do: 'Decide what the speck means',
              ask: 'The origin is a speck inside the glass, and the load was light. What is the most likely cause?',
              replies: [
                'A nickel sulfide inclusion that grew slowly and broke the core',
                'Someone hit the shelf with a hammer',
                'The shelf was overloaded with heavy goods',
              ],
              right: 0,
              why: 'Tiny nickel sulfide stones in tempered glass can swell slowly over months or years, crack the tensioned core and break the pane with no load. An impact would start at the surface.',
            },
            {
              do: 'Measure and photograph',
              see: 'With a scale bar in the frame, you photograph the origin and measure the mirror radius: 0.80 mm. You label the photo with the piece number.',
            },
          ],
          record: 'In your own words: how did you know the break started inside the glass and not from a blow?',
          after: 'Makers can heat-soak tempered glass, holding it hot for hours to break panes that carry these stones before they ship.',
        },
      },
      { say: 'So the numbers disagree. About 69 MPa at failure, from a load that makes only a few. The evidence points inside the glass, not to the load.' },
      { say: 'Now the report. Say what you received, what you did, what you saw, the most likely cause, and how sure you are. Then a recommendation.' },
      { say: 'Ethics matter here. Write what the evidence supports and no more. "Most likely" is honest. "Certainly" needs proof you may not have.' },
      {
        check: {
          ask: 'The insurer asks you to write that the shop overloaded the shelf, which would deny the claim. Your evidence points to an inclusion. What do you do?',
          replies: [
            'Write what they asked, since they pay you',
            'Report what the evidence shows, and explain it politely',
            'Leave the cause out of the report',
          ],
          right: 1,
          why: 'An engineer’s report must be honest whoever pays for it. Engineering codes of ethics, such as the NSPE code in the U.S., require it.',
        },
      },
      {
        note: {
          prompt: 'Write the five headings of a failure analysis report, and one sentence on the limits of what you can prove.',
          example: 'Received · Method · Findings · Most likely cause · Recommendations. Limit: we examined only the pieces that were kept.',
        },
      },
      { pause: PAUSE },
      { say: 'Find the origin, read the mirror, check it against the load, and write only what the evidence supports. That is failure analysis.' },
    ],
    recap: [
      'Annealed glass breaks into long shards; tempered into small cubes all at once.',
      'Crack branches lead back to the origin. Around it lie the mirror, mist and hackle.',
      'σ × √(mirror radius) ≈ 1.95 MPa·√m for soda-lime glass: a smaller mirror means a higher stress.',
      'Keep a chain of custody, and report only what the evidence supports, whoever pays.',
    ],
    words: [
      { term: 'failure analysis', means: 'the study of a broken part to find how and why it failed' },
      { term: 'fracture origin', means: 'the flaw or point where a crack began' },
      { term: 'fracture mirror', means: 'the smooth zone around a glass fracture origin; its size shows the failure stress' },
      { term: 'hackle', means: 'rough ridges on a fracture surface where the crack ran fast and branched' },
      { term: 'chain of custody', means: 'a record of who held the evidence and when, so it can be trusted' },
      { term: 'nickel sulfide inclusion', means: 'a tiny stone in glass that can swell slowly and break tempered glass' },
    ],
    homework: {
      deed: 'Find and photograph the safety mark on tempered glass at home',
      how: 'Look for a small etched mark in a corner of a shower door, a glass oven door, a glass tabletop or a storm door. Photograph it. Write down what it says: maker, the standard (such as CPSC 16 CFR 1201 or ANSI Z97.1) and the word tempered if shown. Then write three sentences on how that glass would break and why that is safer. Do not break anything. About 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mse303-12',
    title: 'On the job: inspecting a composite part',
    minutes: 14,
    goals: [
      'Plan an inspection of a composite part for hidden damage',
      'Work out a composite test result the way a test lab reports it',
      'Handle composites safely and write a clear inspection note',
    ],
    steps: [
      {
        say: 'Last case of the unit. A bike shop’s service manager calls: a customer’s carbon frame fell off a car rack. It looks fine. Is it safe to ride?',
        board: {
          title: 'MSE 303 · Lesson 12: The fallen frame',
          lines: [
            'Case: carbon frame fell from a rack; looks fine',
            'Question: is there hidden damage?',
            'Tools: eyes, a tap test, the maker’s guidance',
            'Lab methods: ultrasound, X-ray, standard tests',
          ],
        },
      },
      { say: 'Here is the danger with composites. A metal dents when hit, so you see it. A laminate can crack between its plies inside and look perfect outside.' },
      { say: 'That hidden crack is a delamination. In aircraft work they call it barely visible impact damage. It can cut compressive strength sharply.' },
      {
        say: 'Inspection goes from cheap to costly. Start with your eyes and a light, then a tap test, then send it to a lab if anything is in doubt.',
        board: {
          title: 'Inspection, cheap to costly',
          lines: [
            'Look: cracks, whitened resin, chipped paint, soft spots',
            'Tap test: a coin; a dull thud may mean a delamination',
            'Ultrasound C-scan: maps flaws inside the laminate',
            'X-ray or CT scan: in labs and repair shops',
          ],
        },
      },
      { say: 'Tapping is real, and used on aircraft too. A sound laminate gives a crisp click. A delaminated patch sounds dull and dead.' },
      {
        check: {
          ask: 'You tap along the frame’s down tube. It clicks crisply everywhere except one patch, which thuds. What should you do?',
          replies: [
            'Nothing; tapping proves nothing',
            'Mark the patch and send the frame for a proper inspection before anyone rides it',
            'Sand the patch smooth and repaint it',
          ],
          right: 1,
          why: 'A dull patch is a warning, not a verdict. The safe step is a lab inspection, or the maker’s advice. Until then, the frame is not ridden.',
        },
      },
      {
        say: 'How do makers know a laminate’s strength? Standard tests. The best known pulls a flat strip, a coupon, until it breaks.',
        board: {
          title: 'Standard composite tests (ASTM)',
          lines: [
            'D3039: tensile strength and modulus of a coupon',
            'D7136: drop-weight impact damage',
            'D7137: compression strength after that impact',
            'D2584: ignition loss — the burn-off from lesson 4',
            'Stress = load ÷ cross-section area',
          ],
        },
      },
      {
        solve: {
          title: 'Tensile strength of a carbon coupon',
          prompt: 'A unidirectional carbon/epoxy coupon is 15.0 mm wide and 1.00 mm thick. In an ASTM D3039 test it breaks at a load of 33.0 kN. What is its tensile strength, in MPa? (1 N/mm² = 1 MPa.)',
          answer: 2200,
          tolerance: 10,
          unit: 'MPa',
          hints: [
            'Area = 15.0 × 1.00 = 15.0 mm². Load = 33,000 N.',
            'Strength = 33,000 N ÷ 15.0 mm².',
          ],
          solution: 'Area = 15.0 mm × 1.00 mm = 15.0 mm². Strength = 33,000 N ÷ 15.0 mm² = 2,200 N/mm² = 2,200 MPa. That is about four times a typical structural steel, along the fibers.',
          after: 'A test lab reports the average of at least five coupons, with the spread. One coupon is never enough, as in lesson 7.',
        },
      },
      { say: 'Notice the number is along the fibers. Across them, as in lesson 8, the strength is a small fraction of that. A frame’s layup covers every direction.' },
      { say: 'The impact tests matter most for our frame. Makers hit coupons, then crush them. Compression after impact shows how much a hidden hit costs.' },
      {
        say: 'Now safety, because composites have their own hazards. Most of them come from dust and from uncured resin.',
        board: {
          title: 'Working safely with composites',
          lines: [
            'Sanding dust: a respirator (N95 or better), eye protection',
            'Uncured epoxy: a skin sensitizer; wear nitrile gloves',
            'Read the Safety Data Sheet (SDS) for every resin',
            'Carbon dust conducts: keep it from electronics',
            'Cured, intact parts are safe to handle',
          ],
        },
      },
      { say: 'Epoxy allergies build up. People handle it bare-handed for months, then one day their skin reacts, and it stays that way. Gloves from day one.' },
      { say: 'Many frame makers run crash-replacement programs, and some shops send frames out for ultrasonic scans. Both are real options to offer the customer.' },
      {
        check: {
          ask: 'You must sand a small fiberglass test panel in the lab. Which protection fits?',
          replies: [
            'None, since the panel is cured',
            'A dust respirator, eye protection and gloves, after reading the SDS',
            'A cotton face mask only',
          ],
          right: 1,
          why: 'Sanding makes fine glass and resin dust that irritates lungs, eyes and skin. A rated respirator, eye protection and gloves are the standard, and the SDS says what else.',
        },
      },
      { say: 'And know your limits. Repairs to a carbon frame or an aircraft part belong to trained, certified technicians, following the maker’s instructions.' },
      {
        code: {
          title: 'The inspection note',
          kind: 'write',
          prompt: 'Write a short note to the service manager, 4 to 6 sentences. Say what you checked, that one patch sounded dull, that the frame should not be ridden yet, and the next step.',
          starter: 'The frame looks fine. It is probably ok to ride.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Mentions the tap test', uses: 'tap', flags: 'i' },
            { name: 'Reports the dull patch', uses: 'dull', flags: 'i' },
            { name: 'Says not to ride it yet', uses: 'not (be )?ridden|not ride|do not ride|don.t ride', flags: 'i' },
            { name: 'Names a next step', uses: 'inspect|ultrasound|ultrasonic|manufacturer|maker', flags: 'i' },
            { name: 'Does not call it safe', lacks: 'probably ok|is safe', flags: 'i' },
          ],
          hints: [
            'Start with what you did: a visual check and a coin tap test along each tube.',
            'Then the finding (a dull patch on the down tube), the advice (do not ride it yet), and the next step (a lab inspection or the maker’s crash program).',
          ],
          solution: 'Hi Sam, I checked the frame by eye and with a coin tap test along each tube. There are no visible cracks, but one patch on the down tube, about 3 cm long, sounds dull. That can mean a delamination inside the laminate. Please tell the customer the frame should not be ridden yet. The next step is an ultrasonic inspection or the manufacturer’s crash-inspection program.',
          review: 'Clear on what was done and found, cautious without being alarming, and with a concrete next step.',
          after: 'That note protects the rider, the shop and you. Clear and cautious is the standard.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a composite part look perfect and still be badly damaged?',
          look: ['plies', 'delamination', 'inside', 'compression'],
          model: 'An impact can crack the matrix between plies inside the laminate without marking the surface. That delamination lets the plies buckle apart, so the part loses much of its compressive strength while it still looks fine.',
        },
      },
      { pause: PAUSE },
      { say: 'Composites hide their damage. Look, tap, test, protect yourself from dust and resin, and when in doubt, keep the part out of service.' },
    ],
    recap: [
      'Impacts can delaminate a composite inside while its surface looks fine.',
      'Inspect from cheap to costly: look, tap, then ultrasound or X-ray in a lab.',
      'Standard tests such as ASTM D3039 give strength as load ÷ area, averaged over several coupons.',
      'Use gloves and a respirator with resin and dust, read the SDS, and leave structural repairs to trained technicians.',
    ],
    words: [
      { term: 'delamination', means: 'a separation between plies inside a composite laminate' },
      { term: 'tap test', means: 'tapping a composite and listening: a dull sound can mean hidden damage' },
      { term: 'coupon', means: 'a standard-sized test specimen cut from a material' },
      { term: 'nondestructive testing', means: 'inspecting a part for flaws without damaging it, such as by ultrasound' },
      { term: 'Safety Data Sheet', means: 'SDS: the document that lists a chemical’s hazards and how to handle it safely' },
      { term: 'compression after impact', means: 'a test of how much compressive strength a laminate keeps after a hit' },
    ],
    homework: {
      deed: 'Inspect a composite item at home and log what you find',
      how: 'Find a composite you own: a fiberglass ladder, a carbon or fiberglass bike part, a helmet shell, a kayak, a fishing rod or a hockey stick. In good light, look for cracks, whitened spots and chips, and gently tap along it with a coin, listening for dull spots. Write a short log: item, what you checked, what you found. If anything looks or sounds wrong on safety gear, stop using it and ask the maker or a shop. About 20 minutes.',
    },
  },

  // ═════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mse303-13',
    title: 'Your project: plan a material study',
    minutes: 13,
    goals: [
      'Choose one everyday object for a real material study',
      'Write its function, constraints, objective and performance index',
      'Plan safe home tests, data sources and a schedule',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you carry one real study, start to finish, and you keep it. Today, the plan.',
        board: {
          title: 'MSE 303 · Lesson 13: Plan your study',
          lines: [
            'Project: a material selection study of one object',
            '13 plan · 14 gather and test · 15 check · 16 show',
            'Ends in a 2-page report you can show anyone',
            'Real data, safe home tests, your own numbers',
          ],
        },
      },
      { say: 'Pick an object you own, made of plastic, glass, ceramic or composite. A cutting board, a phone case, a water bottle, a shelf, a ruler.' },
      { say: 'This is the kind of study a junior engineer does in the first month on a job: one part, a few options, real numbers, a clear answer.' },
      { say: 'Good choices are simple and in reach. You must be able to measure it and test a sample safely. Skip anything with a battery or a motor.' },
      {
        say: 'Then frame it the way you learned in lesson 4, now with the free variable too. Write it before you look up a single number.',
        board: {
          title: 'Framing the choice',
          lines: [
            'Function: what must it do? (a panel that resists bending)',
            'Constraints: size, temperature, food-safe, budget',
            'Objective: minimize mass, or cost',
            'Free variable: what you may change (thickness)',
            'Index: the property mix to maximize',
          ],
        },
      },
      { say: 'Be exact with the constraints. "Dishwasher-safe" becomes "no softening at 70 °C". "Cheap" becomes "under $5 of material".' },
      { say: 'Different shapes have different indices. A tie in tension wants E/ρ, as in lesson 4. A flat panel in bending, made thicker as needed, wants E^(1/3)/ρ.' },
      {
        check: {
          ask: 'Your object is a lightweight cutting board that must not bend, and you may change its thickness. Which index fits?',
          replies: ['E/ρ', 'E^(1/3)/ρ', 'ρ alone'],
          right: 1,
          why: 'A panel in bending with a free thickness is the classic E^(1/3)/ρ case. That index rewards light materials more than stiff ones, which is why foams and woods win for panels.',
        },
      },
      {
        say: 'Next, three to five candidates: the current material and real alternatives. Then where each number will come from.',
        board: {
          title: 'Candidates and sources',
          lines: [
            'Current material + 2 to 4 alternatives',
            'Data: MatWeb, supplier datasheets, a textbook table',
            'Record each value with its source and test standard',
            'Cost: a supplier price per kg, or a retail comparison',
          ],
        },
      },
      {
        solve: {
          title: 'The panel index for aluminum',
          prompt: 'For a light, stiff panel the index is E^(1/3)/ρ, with E in GPa and ρ in g/cm³. Aluminum has E = 70 GPa and ρ = 2.70 g/cm³. What is its index? Give two decimal places.',
          answer: 1.53,
          tolerance: 0.01,
          hints: [
            'The cube root of 70 is about 4.12. (4.12³ ≈ 70.)',
            'Divide 4.12 by 2.70.',
          ],
          solution: '70^(1/3) = 4.121. 4.121 ÷ 2.70 = 1.53. For comparison, polypropylene (E ≈ 1.5 GPa, ρ = 0.905) gives 1.145 ÷ 0.905 ≈ 1.27.',
          after: 'Aluminum beats PP as a light panel, but not by as much as its 47 times higher stiffness suggests. That is the cube root at work.',
        },
      },
      {
        say: 'Now your tests. Keep them safe and simple: a float test, a bend test with a known weight. No heat, no chemicals, no power tools.',
        board: {
          title: 'Safe home tests',
          lines: [
            'Float test in water: density band (lesson 5)',
            'Bend test: a full 500 mL bottle on a ruler (next lesson)',
            'Look for resin codes, molding marks, labels',
            'No heat, no solvents, no power tools, no breaking glass',
          ],
        },
      },
      { say: 'Your tests will not give datasheet precision. They do not need to. They check that your data is in the right range and your object is what you think.' },
      { say: 'Last, a schedule. Each lesson’s homework is one step of the project: plan, gather and test, check, then finish. About 30 to 45 minutes each.' },
      { say: 'Write down what could go wrong, too. No resin code? No datasheet? Plan a second choice now, so a gap does not stop you later.' },
      {
        check: {
          ask: 'Which project plan is best?',
          replies: [
            'Study "all plastics in my house" with no index chosen',
            'Compare a PP cutting board with 3 alternatives by E^(1/3)/ρ and cost, with a bend test',
            'Heat samples on the stove to find their melting points',
          ],
          right: 1,
          why: 'It is narrow, has a clear index, uses real data and a safe test. The first is too broad to finish; the third is unsafe and gives poor data at home.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence: the object, the objective, and the candidates you will compare.',
          example: 'I will find the lightest stiff material for my kitchen cutting board, comparing PP, HDPE, bamboo and maple.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan first: object, frame, index, candidates, sources, tests, schedule. A clear plan makes the next three lessons easy.' },
    ],
    recap: [
      'Pick one simple object you own, that you can measure and test safely.',
      'Frame it: function, constraints, objective, free variable, then choose the index, such as E^(1/3)/ρ for a panel.',
      'List three to five candidates, with a source for every number you will use.',
      'Plan safe tests only, and write down a backup for each gap.',
    ],
    words: [
      { term: 'free variable', means: 'a dimension the designer may change, such as a panel’s thickness' },
      { term: 'candidate', means: 'a material still under consideration for a design' },
      { term: 'project plan', means: 'a short document of the goal, method, sources and schedule of a project' },
      { term: 'scope', means: 'what a project includes, and what it deliberately leaves out' },
    ],
    homework: {
      deed: 'Write a one-page plan for your material study',
      how: 'Choose your object. In a document, write: the object and a photo of it; its function, constraints, objective and free variable; the index you will use; three to five candidate materials; where each number will come from; the safe tests you will run; and a short schedule for the next three steps. Save it as your project file. About 30 minutes.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mse303-14',
    title: 'Your project: gather data and test',
    minutes: 14,
    goals: [
      'Gather property data for every candidate, with its source',
      'Measure a stiffness yourself with a simple three-point bend test',
      'Keep a clean data log that someone else could check',
    ],
    steps: [
      {
        say: 'Your plan is written. Today you do the work: gather the numbers for each candidate, then measure one yourself.',
        board: {
          title: 'MSE 303 · Lesson 14: Gather and test',
          lines: [
            'A data table: one row per candidate',
            'Every value: number, unit, source, test standard',
            'One test of your own: a three-point bend',
            'Log as you go, not afterward',
          ],
        },
      },
      {
        say: 'Start with the table. One row per candidate, and the same columns for every row, so nothing is missed.',
        board: {
          title: 'Your data table',
          lines: [
            'Material · density ρ · modulus E',
            'Your index · price per kg',
            'Notes: food safety, heat limit, recyclability',
            'Source for every number',
          ],
        },
      },
      { say: 'Fill the current material first. You know what it is from its resin code or label, so it anchors the rest of the table.' },
      {
        say: 'Next to each number, its source. "MatWeb, PP homopolymer, typical" is fine. A number with no source is a guess, and a reviewer will ask.',
        board: {
          title: 'A good data log row',
          lines: [
            'Material: PP homopolymer',
            'ρ = 0.905 g/cm³ · E = 1.5 GPa (ASTM D638)',
            'Source: MatWeb, typical value, read on Dec 6',
            'Index E^(1/3)/ρ = 1.27',
            'Note: dishwasher-safe; cheap',
          ],
        },
      },
      { say: 'Datasheets often give a range. Write the range, then pick one value to use and say which. Do not quietly take the best number for your favorite.' },
      {
        check: {
          ask: 'Two sources give HDPE’s modulus as 0.8 GPa and 1.2 GPa. What do you write?',
          replies: [
            'Only 1.2, since it makes HDPE look best',
            'The range 0.8–1.2 GPa, both sources, and the value you used with a reason',
            'Their average, with no sources',
          ],
          right: 1,
          why: 'Showing the range and the sources lets a reader check you, and your choice of value is open. Picking the flattering number is a quiet bias.',
        },
      },
      {
        say: 'Now your own test. Lay a strip across two supports and hang a known weight from the middle. Measure how far it sags.',
        board: {
          title: 'Three-point bend: finding E',
          lines: [
            'E = F L³ / (48 δ I)',
            'I = b h³ / 12 for a flat strip',
            'F: load (N) · L: span · δ: sag at the middle',
            'b: width · h: thickness · keep all lengths in mm',
            'mm and N give E in N/mm² = MPa; ÷ 1000 for GPa',
          ],
        },
      },
      { say: 'A full 500 mL water bottle is a fine weight: about 0.5 kg, so 4.9 newtons. Two books make the supports. A second ruler reads the sag.' },
      {
        lab: {
          title: 'Bending a plastic ruler',
          at: 0,
          intro: 'Come to the demonstration table. Here is a clear plastic ruler, two blocks 200 mm apart, a 500 mL water bottle on a string, and a dial gauge.',
          steps: [
            {
              do: 'Measure the ruler',
              see: 'With calipers: width b = 30.0 mm, thickness h = 3.0 mm. You write both in the log before anything else.',
            },
            {
              do: 'Zero the gauge, then hang the bottle',
              see: 'The ruler bows gently. The gauge at the middle settles at 4.0 mm of sag. You lift the bottle and the ruler springs back to zero.',
            },
            {
              do: 'Check that it sprang back',
              ask: 'Why does it matter that the sag went back to zero?',
              replies: [
                'It shows the test stayed elastic, so the stiffness formula applies',
                'It shows the ruler is a thermoset',
                'It does not matter',
              ],
              right: 0,
              why: 'E describes elastic bending only. If the ruler stayed bent, you pushed it too far and the formula would give a wrong answer.',
            },
            {
              do: 'Repeat twice more',
              see: 'The second and third readings are 4.1 mm and 3.9 mm. The average is 4.0 mm. Repeating shows how much your reading wanders.',
            },
          ],
          record: 'Write down every number you measured, with its unit, exactly as a log should hold it.',
          after: 'Three readings, one average, every unit written. That log is worth more than a perfect single number.',
        },
      },
      { say: 'Now you work out E from those readings. Do I first, then E. Keep everything in newtons and millimeters until the very end.' },
      {
        solve: {
          title: 'The ruler’s stiffness',
          prompt: 'From the lab: F = 4.9 N, span L = 200 mm, sag δ = 4.0 mm, width b = 30.0 mm, thickness h = 3.0 mm. With I = bh³/12 and E = FL³/(48δI), what is E, in GPa?',
          answer: 3.02,
          tolerance: 0.03,
          unit: 'GPa',
          hints: [
            'I = 30.0 × 3.0³ ÷ 12 = 30 × 27 ÷ 12 = 67.5 mm⁴. L³ = 200³ = 8,000,000 mm³.',
            'E = 4.9 × 8,000,000 ÷ (48 × 4.0 × 67.5) = 39,200,000 ÷ 12,960 MPa. Divide by 1,000 for GPa.',
          ],
          solution: 'I = 30 × 27 ÷ 12 = 67.5 mm⁴. E = 4.9 × 8,000,000 ÷ (48 × 4.0 × 67.5) = 39,200,000 ÷ 12,960 = 3,025 MPa ≈ 3.02 GPa. That is in the range for acrylic, a common ruler plastic.',
          after: 'Your own number, from a bottle of water and two books. That is real data for your report.',
        },
      },
      { say: 'Your result lands near acrylic’s datasheet value. That agreement is the point: a home test that confirms the datasheet makes both more believable.' },
      {
        check: {
          ask: 'Your strip is only 1.5 mm thick, and the same bottle bends it so far it touches the table. What is the best fix?',
          replies: [
            'Use a lighter weight, such as a smaller bottle, so the sag stays small',
            'Push harder so it bends evenly',
            'Use the reading anyway',
          ],
          right: 0,
          why: 'The formula is for small, elastic sags. A lighter load, or a shorter span, keeps the test in range. A sag touching the table is not a measurement at all.',
        },
      },
      { say: 'Before you leave the bench, copy every reading into the log. Numbers on a scrap of paper get lost, and the test cannot be repeated from memory.' },
      { say: 'Safety stays simple: a small weight, steady supports, nothing over your feet. No hammers, no heat, no breaking glass to see what happens.' },
      { say: 'If an object cannot be tested safely at home, that is fine. Use datasheet values and say so in the report. Honesty beats a risky test.' },
      {
        note: {
          prompt: 'Write the three readings you would take in your own home bend test, and the unit for each.',
          example: 'Thickness in mm with a ruler, span in mm between the books, sag in mm at the middle.',
        },
      },
      { pause: PAUSE },
      { say: 'Gather with sources, test with care, log as you go. Next lesson you check all of it, and improve it.' },
    ],
    recap: [
      'Build a data table with every value, its unit, its source and its test standard.',
      'Give ranges openly and say which value you used; never pick the flattering one quietly.',
      'A three-point bend gives E = FL³ ÷ (48δI), with I = bh³ ÷ 12. Keep the sag small and elastic.',
      'Repeat readings and log them as you go.',
    ],
    words: [
      { term: 'three-point bend test', means: 'loading a strip at its middle between two supports to measure its stiffness' },
      { term: 'second moment of area', means: 'I: how a cross-section resists bending; bh³/12 for a flat strip' },
      { term: 'deflection', means: 'how far a part moves or sags under a load' },
      { term: 'data log', means: 'a record of every measurement and value, with units and sources, kept as you work' },
      { term: 'elastic', means: 'returning fully to its shape when the load is removed' },
    ],
    homework: {
      deed: 'Fill your data table and run one safe bend test at home',
      how: 'Complete your project’s data table: each candidate’s density, modulus, index and price, with sources. Then test your object or a plastic ruler: rest it across two books 20 cm apart, hang a full 500 mL water bottle from the middle on string, and measure the sag with a second ruler three times. Work out E. Keep the load light and stay clear of anything that could fall. Save the log. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mse303-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Compare your measured values with published data and explain the gap',
      'Find which measurement error matters most',
      'Rank your candidates with a weighted decision table and test the ranking',
    ],
    steps: [
      {
        say: 'Your data and test are done. Today you check them the way a reviewer would, and make the study better before anyone else sees it.',
        board: {
          title: 'MSE 303 · Lesson 15: Check and improve',
          lines: [
            'Compare: your number against the datasheet',
            'Errors: which measurement matters most?',
            'Rank: a weighted decision table',
            'Test the ranking: would it change?',
          ],
        },
      },
      { say: 'First check: is each number in a sensible range? Polymers are about 0.5 to 4 GPa. Glass and aluminum near 70. Steel about 200. If far off, recheck.' },
      {
        say: 'Second, compare your test with the datasheet as a percent difference. A few percent is good for a home test. Thirty percent means look again.',
        board: {
          title: 'Percent difference',
          lines: [
            '% diff = |measured − published| ÷ published × 100',
            'Home test within ~10%: good agreement',
            'Far off: wrong material, wrong reading, or a slip',
          ],
        },
      },
      {
        solve: {
          title: 'How close was your ruler test?',
          prompt: 'Your bend test gave E = 3.02 GPa. The acrylic datasheet gives 3.20 GPa. What is the percent difference? Give one decimal place.',
          answer: 5.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Difference = 3.20 − 3.02 = 0.18 GPa.',
            '0.18 ÷ 3.20 × 100.',
          ],
          solution: '|3.02 − 3.20| = 0.18. 0.18 ÷ 3.20 = 0.05625, so 5.6%. Good agreement for a test made with books and a water bottle.',
        },
      },
      {
        say: 'Third, which error matters most? E depends on h³ and L³. A small error in thickness or span is multiplied three times over.',
        board: {
          title: 'Which error matters most?',
          lines: [
            'E ∝ L³ / h³: lengths cubed',
            '3% error in h → about 9% error in E',
            'Thickness 3.0 mm read with a ruler: ±0.25 mm (8%)',
            'Calipers instead: ±0.05 mm (under 2%)',
            'Improve the worst measurement first',
          ],
        },
      },
      { say: 'The bottle’s weight, by contrast, enters only once. A 2 percent error in the load is a 2 percent error in E. Cubes are what hurt.' },
      { say: 'Measure thickness with a ruler and you can be 8 percent out, which becomes about 25 percent in E. That is the measurement to improve first.' },
      {
        check: {
          ask: 'Your E is 20% above the datasheet. Which is the most likely cause to check first?',
          replies: [
            'The weight of the bottle',
            'The thickness reading, since E depends on h cubed',
            'The color of the ruler',
          ],
          right: 1,
          why: 'Cubed terms amplify error: if h was read a little low, E comes out well high. The bottle’s weight is known to a few percent and enters only once.',
        },
      },
      {
        say: 'Now rank. A decision table scores each candidate on each criterion, then weights the criteria by how much they matter to you.',
        board: {
          title: 'Weighted decision table',
          lines: [
            'Criteria: index (0.5), cost (0.3), ease and safety (0.2)',
            'Score each candidate 1–10 on each criterion',
            'Total = Σ weight × score',
            'Weights must add to 1.0',
          ],
        },
      },
      { say: 'Choose the weights before you score anything. Setting them after you see the totals is a quiet way to pick the answer you wanted.' },
      {
        solve: {
          title: 'A candidate’s weighted score',
          prompt: 'Weights: index 0.5, cost 0.3, ease and safety 0.2. Bamboo scores 8 on index, 6 on cost and 9 on ease and safety. What is its weighted total?',
          answer: 7.6,
          tolerance: 0.05,
          hints: [
            '0.5 × 8 = 4.0. Do the other two.',
            '0.3 × 6 = 1.8, 0.2 × 9 = 1.8. Add all three.',
          ],
          solution: '0.5 × 8 + 0.3 × 6 + 0.2 × 9 = 4.0 + 1.8 + 1.8 = 7.6 out of 10.',
          after: 'Do the same for each candidate. The highest total is your first answer, not yet your final one.',
        },
      },
      { say: 'Then test the ranking. Change the cost weight from 0.3 to 0.5. Does the winner change? If it does, say so: the answer depends on what the user values.' },
      { say: 'That is called a sensitivity check. A result that survives it is robust. One that flips is still useful, as long as you say which way it flips.' },
      { say: 'Then improve. Remeasure your weakest reading with a better tool, add a missing source, fix any unit. Note each change in your log.' },
      { say: 'Last check, a fresh pair of eyes. Ask a friend or family member to read your table and ask one question. Their question shows your weakest spot.' },
      {
        check: {
          ask: 'Raising the cost weight from 0.3 to 0.5 changes your winner from bamboo to PP. What should the report say?',
          replies: [
            'Nothing; report only the first ranking',
            'That bamboo wins if stiffness for weight matters most, and PP if cost does',
            'That the study failed',
          ],
          right: 1,
          why: 'Saying how the choice depends on priorities is honest and useful. The reader can pick the case that matches them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check a home test against a datasheet, and what does a close match tell you?',
          look: ['datasheet', 'measure', 'error', 'trust'],
          model: 'Comparing my measured value with the published one shows whether my test and my material identification were right. A close match makes both more trustworthy; a big gap tells me to recheck my readings or my material.',
        },
      },
      { pause: PAUSE },
      { say: 'Check ranges, compare with data, fix the biggest error, rank with weights, test the ranking, and ask someone to read it. Then it is ready.' },
    ],
    recap: [
      'Check every value is in a sensible range, and compare your test with published data as a percent difference.',
      'Cubed terms such as thickness dominate the error. Improve the worst measurement first.',
      'Rank candidates with a weighted decision table, weights adding to 1.0.',
      'Run a sensitivity check and ask someone else to review your work.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between a measured and a published value, as a percent of the published one' },
      { term: 'decision table', means: 'a table scoring options on weighted criteria to rank them' },
      { term: 'sensitivity check', means: 'changing an assumption to see whether the result changes' },
      { term: 'robust', means: 'staying the same when assumptions change a little' },
      { term: 'peer review', means: 'having someone else check your work before it is final' },
    ],
    homework: {
      deed: 'Check your study, rank the candidates and get one review',
      how: 'Compare your test result with the datasheet as a percent difference, and remeasure your weakest reading if you can. Build a weighted decision table for your candidates and change one weight to see if the winner changes. Then ask a friend or family member to read your table and write down the one question they ask. Revise and save the file. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mse303-16',
    title: 'Your project: finish and show it',
    minutes: 14,
    goals: [
      'Write your study as a short, clear report with a one-paragraph summary',
      'Name the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in materials engineering',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Your study is checked. Today you finish it, learn how to show it, and pick what to learn next.',
        board: {
          title: 'MSE 303 · Lesson 16: Finish and show',
          lines: [
            'A two-page report, summary first',
            'One number more: the carbon footprint',
            'Résumé line, portfolio page, interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report has a fixed shape. A reader should get the answer from the first paragraph and the proof from the rest.',
        board: {
          title: 'The report',
          lines: [
            'Summary: the question, the answer, the key number',
            'Requirements: function, constraints, objective, index',
            'Data table with sources; your test and its result',
            'Ranking, sensitivity check, recommendation',
            'Limits, and the sources list',
          ],
        },
      },
      { say: 'Many clients now ask about environmental impact too. Material databases list embodied carbon: the CO₂-equivalent released to make one kilogram.' },
      { say: 'Values vary between databases, so always quote the source. You multiply the part’s mass by that figure. It is one more column in your table.' },
      {
        solve: {
          title: 'Embodied carbon of one part',
          prompt: 'Your PP part has a mass of 40.7 g. The database you used lists PP at 2.0 kg CO₂-equivalent per kg of material. What is the part’s embodied carbon, in grams of CO₂-equivalent?',
          answer: 81.4,
          tolerance: 0.5,
          unit: 'g CO₂e',
          hints: [
            '40.7 g = 0.0407 kg. Multiply by 2.0 kg CO₂e per kg.',
            '0.0814 kg CO₂e. Convert to grams.',
          ],
          solution: '0.0407 kg × 2.0 kg CO₂e/kg = 0.0814 kg = 81.4 g CO₂e, for the material alone. Molding, shipping and disposal add more.',
          after: 'Say plainly what the number includes. Material only is a common and honest scope.',
        },
      },
      { say: 'Now the summary, the most-read paragraph you will write. Question, answer, key numbers, and one limit. Let us write it now.' },
      {
        code: {
          title: 'The summary paragraph',
          kind: 'write',
          prompt: 'Write the summary of your study in 4 to 6 sentences: the object, the candidates, the winner and its index or score, your test result against the datasheet, and one limit.',
          starter: 'I looked at some materials and one was best.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Gives at least two numbers', count: '\\d+(?:\\.\\d+)?', min: 2 },
            { name: 'Names the index or score', uses: 'index|score', flags: 'i' },
            { name: 'Mentions your test', uses: 'test|measur', flags: 'i' },
            { name: 'States a limit', uses: 'limit|only|assum', flags: 'i' },
          ],
          hints: [
            'Sentence one: what you studied and why. Sentence two: the candidates and the index.',
            'Then the winner with its score, your test against the datasheet, and one thing the study did not cover.',
          ],
          solution: 'I studied which material makes the lightest stiff cutting board for my kitchen. I compared polypropylene, HDPE, bamboo and maple using the panel index E^(1/3)/ρ, cost and safety. Bamboo ranked first with a weighted score of 7.6 out of 10, and PP won when cost was weighted most. My three-point bend test on a plastic ruler gave 3.02 GPa, within 6% of the datasheet. One limit: I used typical datasheet values and did not test water absorption.',
          review: 'The answer and numbers come first, the method is named, the test is reported honestly, and a limit is stated.',
          after: 'A manager could read only that paragraph and know what you found. That is a good summary.',
        },
      },
      {
        say: 'Now show it. On a résumé, one line under projects: what you did, the method, and a number.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Material selection study, cutting board (2026)',
            'Ranked 4 materials by E^(1/3)/ρ, cost and safety',
            'Measured flexural modulus by 3-point bend: within 6%',
            'Wrote a 2-page report with a sensitivity check',
          ],
        },
      },
      { say: 'For a portfolio, one page: a photo of the object and your test, the data table, the ranking, and the summary. Link the full report.' },
      { say: 'In an interview, tell it as a short story: the situation, your task, what you did, and the result. Interviewers call that the STAR method.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a time you made a decision with data." Which answer is strongest?',
          replies: [
            'I like data and use it a lot',
            'I ranked four materials by index and cost, and my test was within 6% of the datasheet',
            'I read a materials textbook',
          ],
          right: 1,
          why: 'It has a situation, an action, a number and a result, and it shows judgment about trade-offs. That is a STAR answer.',
        },
      },
      {
        say: 'And what next? Materials engineering is wide. Here are real next steps, many of them free for students.',
        board: {
          title: 'What to learn next',
          lines: [
            'Ansys Granta EduPack: Ashby charts and data, in many schools',
            'ASTM and ISO test standards: read one for a test you did',
            'Simulation: free CAD with stress analysis (FEA)',
            'Student groups: Material Advantage, SPE, ACerS',
            'Courses: mechanics of materials, polymer science',
          ],
        },
      },
      { say: 'Material Advantage is the student program of several U.S. materials societies. The Society of Plastics Engineers also has student chapters.' },
      { say: 'Whatever you pick, keep the habit from this class: frame the need, find real data, test what you can, check it, and tell it plainly.' },
      {
        check: {
          ask: 'Where should the summary paragraph go in your report?',
          replies: [
            'At the very end, after the sources',
            'At the start, so a reader gets the answer first',
            'In an appendix',
          ],
          right: 1,
          why: 'Most readers read the first paragraph and stop. Putting the answer there respects their time, and the rest of the report is the proof.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project show, and what would you do differently next time?',
          look: ['index', 'test', 'data', 'next'],
          model: 'My study ranked candidate materials by an index and cost, with one home test that matched the datasheet within a few percent. Next time I would measure thickness with calipers and test more than one sample.',
        },
      },
      { pause: PAUSE },
      { say: 'You finished a real study and you can show it. Polymers, ceramics, composites, and how to choose. Congratulations. It was a pleasure teaching you.' },
    ],
    recap: [
      'A report leads with a summary: the question, the answer, the key numbers and a limit.',
      'Embodied carbon = mass × the database figure; always say what it includes and where it came from.',
      'Show the project as one résumé line with a number, a portfolio page and a STAR story.',
      'Next steps: Granta EduPack, test standards, simulation, and student groups such as Material Advantage or SPE.',
    ],
    words: [
      { term: 'executive summary', means: 'the opening paragraph of a report that gives the answer and key numbers' },
      { term: 'embodied carbon', means: 'the CO₂-equivalent released to produce a material or part' },
      { term: 'portfolio', means: 'a collection of your work, with short explanations, to show employers' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish your material study report and add it to your portfolio',
      how: 'Write your two-page report in the order from today: summary, requirements, data table with sources, your test, ranking and sensitivity check, recommendation, limits, sources. Export it as a PDF. Write one résumé line for it, and practice a one-minute STAR answer about it aloud. Save all three. About 45 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A plastic spoon softens in hot soup and could be remolded; a cured epoxy countertop never will. What is the underlying difference?',
    replies: [
      'The spoon is crosslinked and the epoxy is not',
      'The spoon has separate chains; the epoxy is a crosslinked network',
      'The spoon is crystalline and the epoxy is a ceramic',
      'The epoxy has shorter chains',
    ],
    right: 1,
    why: 'A thermoplastic’s chains are separate, so heat lets them slide. A thermoset’s chains are bonded into a network that heat cannot loosen.',
  },
  {
    ask: 'A chain of polyethylene (repeat unit 28.05 g/mol) has a molar mass of 84,150 g/mol. What is its degree of polymerization?',
    replies: ['3,000', '1,000', '84,150', '30'],
    right: 0,
    why: 'DP = chain molar mass ÷ repeat-unit mass = 84,150 ÷ 28.05 = 3,000 units.',
  },
  {
    ask: 'Why is a milk jug (HDPE) stiffer than a sandwich bag (LDPE), though both are polyethylene?',
    replies: [
      'HDPE has more branches, which lock together',
      'HDPE contains crosslinks and LDPE does not',
      'HDPE chains are linear and pack into more crystalline regions',
      'HDPE is below its glass transition and LDPE is above',
    ],
    right: 2,
    why: 'Linear chains stack tidily and crystallize to a higher fraction, giving a denser, stiffer, higher-melting plastic. Branches get in the way.',
  },
  {
    ask: 'A rubber hose has been cooled far below its glass transition temperature, and it is stiff and glassy. What happens as it warms past Tg?',
    replies: [
      'It melts into a liquid',
      'It becomes harder still',
      'Its chains can move again and it turns rubbery',
      'It forms new crosslinks',
    ],
    right: 2,
    why: 'Tg is where chain segments become mobile. Above it, a polymer is leathery or rubbery. It is not melting, which is crystals breaking up.',
  },
  {
    ask: 'In injection molding, which of these most directly causes a sink mark over a thick rib?',
    replies: [
      'The thick section cools and shrinks later than the surrounding skin',
      'The melt was too cold to fill the mold',
      'The mold was too large for the shot',
      'The screw rotated too slowly',
    ],
    right: 0,
    why: 'A thick region stays hot and shrinks after the outside has set, pulling the surface inward into a dent. Uniform walls avoid it.',
  },
  {
    ask: 'A mold cavity is 200.0 mm long. The plastic shrinks 2.0% of the cavity length on cooling. How long is the part?',
    replies: ['204.0 mm', '198.0 mm', '196.0 mm', '200.0 mm'],
    right: 2,
    why: 'Loss = 200.0 × 0.02 = 4.0 mm. Part length = 200.0 − 4.0 = 196.0 mm.',
  },
  {
    ask: 'Which best explains why alumina and window glass are brittle?',
    replies: [
      'Their bonds are weaker than a metal’s',
      'They contain thin fibers that pull out',
      'They have lightly crosslinked chains',
      'Their atoms cannot slip, so nothing blunts a crack at a flaw',
    ],
    right: 3,
    why: 'Strong ionic and covalent bonds are directional and charged, so planes do not slip. Without yielding, a crack tip stays sharp and grows.',
  },
  {
    ask: 'Two identical glass rods have surface flaws of 1 µm and 100 µm. Using σ_f = K_Ic ÷ √(π a), how do their breaking stresses compare?',
    replies: [
      'Equal, since the glass is the same',
      'The rod with 100 µm flaws breaks at about ten times the stress',
      'The 1 µm rod breaks at about a hundred times the stress',
      'The rod with 1 µm flaws breaks at about ten times the stress',
    ],
    right: 3,
    why: 'Stress goes as 1 ÷ √a. A flaw 100 times larger lowers it by √100 = 10. So the small-flaw rod is about ten times stronger.',
  },
  {
    ask: 'Why does a tempered pane resist impact better than ordinary glass?',
    replies: [
      'It has no surface flaws at all',
      'It is thicker and denser inside',
      'Its skin is held in compression, so a crack cannot easily open',
      'It is crystalline rather than amorphous',
    ],
    right: 2,
    why: 'Rapid surface cooling locks the skin into compression, with the core in tension. A surface flaw cannot grow until the load overcomes that built-in squeeze.',
  },
  {
    ask: 'A carbon/epoxy composite has 60% fiber by volume (E = 230 GPa) in epoxy (E = 3 GPa). What is its stiffness along the fibers?',
    replies: ['233 GPa', '139.2 GPa', '7.4 GPa', '116.5 GPa'],
    right: 1,
    why: 'Along the fibers: E = 0.6 × 230 + 0.4 × 3 = 138 + 1.2 = 139.2 GPa. 7.4 GPa is roughly the stiffness across the fibers.',
  },
  {
    ask: 'By number, half the chains in a sample are 10,000 g/mol and half are 30,000 g/mol. What is the number-average molar mass Mn?',
    replies: ['25,000 g/mol', '40,000 g/mol', '30,000 g/mol', '20,000 g/mol'],
    right: 3,
    why: 'Mn = Σ xᵢMᵢ = 0.5 × 10,000 + 0.5 × 30,000 = 20,000 g/mol. The weight average, Mw, is the larger 25,000.',
  },
  {
    ask: 'A mold’s cavities and runner have a total projected area of 0.020 m², and the cavity pressure is 40 MPa. What clamp force is needed?',
    replies: ['800 kN', '80 kN', '8,000 kN', '2,000 kN'],
    right: 0,
    why: 'F = area × pressure = 0.020 m² × 40 × 10⁶ Pa = 800,000 N = 800 kN, before any safety margin.',
  },
  {
    ask: 'A molded wall is made twice as thick. About how does its cooling time change?',
    replies: ['It halves', 'It roughly quadruples', 'It doubles', 'It stays the same'],
    right: 1,
    why: 'Cooling time grows with the square of wall thickness: (2)² = 4. That is one reason designers keep walls thin and even.',
  },
  {
    ask: 'A ceramic part has K_Ic = 4 MPa·√m and carries 200 MPa. Using a_c = (1/π)(K_Ic/σ)², about how large a flaw can it survive?',
    replies: ['About 1.3 µm', 'About 1.3 mm', 'About 127 µm', 'About 20 µm'],
    right: 2,
    why: '(4 ÷ 200)² = 4 × 10⁻⁴ m; ÷ π = 1.27 × 10⁻⁴ m, about 127 µm. Any longer flaw grows at that stress.',
  },
  {
    ask: 'Why does borosilicate glass survive a sudden chill that cracks soda-lime glass?',
    replies: [
      'It is much stronger in tension',
      'It is crystalline rather than amorphous',
      'It has no surface flaws',
      'Its thermal expansion is about a third as large, so less stress builds up',
    ],
    right: 3,
    why: 'Thermal shock stress grows with E × α × ΔT. Borosilicate’s α is about 3.3 × 10⁻⁶ against soda-lime’s 9 × 10⁻⁶, so it takes a much larger jump.',
  },
  {
    ask: 'A burn-off test shows a glass/epoxy part is 65% fiber by mass. Before using the rule of mixtures, what must you do?',
    replies: [
      'Convert to volume fraction by dividing each mass share by its density',
      'Use 65% directly as the fiber fraction',
      'Subtract the void content from 65%',
      'Divide 65% by the fiber’s modulus',
    ],
    right: 0,
    why: 'The rule of mixtures averages by volume. Dividing by densities, 0.65/2.54 and 0.35/1.20, gives a fiber volume fraction near 47%.',
  },
  {
    ask: 'A food container must survive a hot dishwasher. Why is PET a poor choice for its body?',
    replies: [
      'It cannot be injection molded',
      'Its glass transition is near 75 °C, so it can soften and warp',
      'It is a thermoset',
      'It floats in water',
    ],
    right: 1,
    why: 'Near and above its Tg of about 75 °C, PET softens. Polypropylene, which melts near 160 °C, is the usual dishwasher-safe choice.',
  },
  {
    ask: 'Since a new resin lot arrived, 6% of caps are short shots, and its melt flow rate is 4 g/10 min against the usual 12. What is the best action?',
    replies: [
      'Raise the melt temperature until the caps fill',
      'Tell operators to inspect more closely',
      'Quarantine the lot, contact the supplier and check melt flow on new lots',
      'Lower the clamp force',
    ],
    right: 2,
    why: 'The low flow rate shows a thicker, likely wrong grade. Fixing the root cause and adding an incoming check beats hiding it with settings.',
  },
  {
    ask: 'A fallen carbon bike frame shows no marks, but one patch sounds dull when tapped with a coin. What is the right advice?',
    replies: [
      'Ride it; composites never hide damage',
      'Sand and repaint the patch',
      'Heat the patch to re-cure the resin',
      'Do not ride it until it has a proper inspection, such as an ultrasonic scan',
    ],
    right: 3,
    why: 'A dull sound can mean a hidden delamination, which cuts compressive strength. Keep it out of service until a proper inspection or the maker clears it.',
  },
  {
    ask: 'In a weighted decision table with weights 0.5, 0.3 and 0.2, a material scores 6, 9 and 7. What is its total?',
    replies: ['7.1', '7.3', '22', '6.5'],
    right: 0,
    why: '0.5 × 6 + 0.3 × 9 + 0.2 × 7 = 3.0 + 2.7 + 1.4 = 7.1 out of 10. Multiply each score by its weight, then add.',
  },
];
