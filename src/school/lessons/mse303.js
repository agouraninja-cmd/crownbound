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
];
