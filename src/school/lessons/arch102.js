// ARCH 102 — Architectural History & Theory. Professor Shirin Daneshvar, the
// Drafting Room, in the Sawtooth Studios (Keystone). Four lessons and the final
// test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'arch102-1',
    title: `Stone on stone: post, beam, arch and dome`,
    minutes: 13,
    goals: [
      `Explain why stone shaped the first great buildings: strong squeezed, weak stretched`,
      `Tell post-and-beam, arch, vault and dome apart, and say what each solves`,
      `Read the Pantheon’s section: a dome on a drum`,
    ],
    steps: [
      {
        say: `Welcome to history. I won’t ask you to memorize dates. I want you to learn how buildings stand up, because that question drove most of architecture.`,
        board: {
          title: `Stone on Stone`,
          lines: [
            `Every building carries its weight to the ground`,
            `Stone: strong squeezed, weak stretched`,
            `Four answers: post and beam, arch, vault, dome`,
            `Case study: the Pantheon`,
          ],
        },
      },
      { say: `First, a building must carry its own weight to the ground. Most of building history is cleverer answers to that one problem.` },
      {
        say: `Stone is strong when squeezed (compression) and weak when stretched (tension). That one fact explains the look of ancient architecture.`,
        board: {
          title: `Compression and tension`,
          lines: [
            `Compression: squeezing. Stone is very strong in it`,
            `Tension: pulling apart. Stone is weak in it`,
            `Good stone buildings keep stone squeezed`,
            `Stone beams sag and crack along the bottom`,
          ],
        },
      },
      { say: `The simplest answer is the post and beam: two upright posts and a horizontal beam across them. It is also called trabeated construction.` },
      {
        say: `The Greek temple is the classic case. The Parthenon in Athens, built about 447 to 432 BC, is a stone forest of columns holding stone beams.`,
        board: {
          title: `Post and beam`,
          lines: [
            `Posts (columns) carry beams (lintels)`,
            `Stone beams span only a short way: columns stand close`,
            `Parthenon, Athens: about 447–432 BC`,
            `Stonehenge: sarsen lintels, about 2500 BC`,
            `A wide room needs many columns`,
          ],
        },
      },
      {
        check: {
          ask: `Why couldn’t ancient builders span a 60-foot hall with one stone beam?`,
          replies: [`Stone is heavy, so no one could lift it`, `Stone is weak when stretched, and a long beam sags and cracks`, `Beams cannot rest on columns`, `Temples were not allowed wide rooms`],
          right: 1,
          why: `A loaded beam sags. Its underside is stretched, and stone is weak in tension. The longer the span, the more likely it is to crack, so the columns had to stay close.`,
        },
      },
      {
        say: `The Romans changed the game with the arch. Wedge-shaped stones, called voussoirs, lean on each other. The last one, at the top, is the keystone.`,
        board: {
          title: `The arch`,
          lines: [
            `Voussoirs: wedge-shaped stones`,
            `Keystone: the last stone, at the top`,
            `Every stone is squeezed: all compression`,
            `The load pushes down AND outward (thrust)`,
            `Semicircular arch: rise = half the span`,
          ],
        },
      },
      { say: `The outward push is called thrust. An arch with nothing to hold it spreads and falls. So arches need abutments: heavy piers or walls to push against.` },
      { say: `So a Roman aqueduct like the Pont du Gard in France, about 2,000 years old, is a row of arches. Each arch’s thrust is held by its neighbors.` },
      {
        say: `Stretch an arch along its length and you get a barrel vault, a tunnel. Cross two and you get a groin vault. Spin an arch and you get a dome.`,
        board: {
          title: `Arch, vault, dome`,
          lines: [
            `Arch: one line of stones`,
            `Barrel vault: an arch extended: a tunnel`,
            `Groin vault: two barrel vaults crossing`,
            `Dome: an arch spun around its center`,
          ],
        },
      },
      {
        check: {
          ask: `A semicircular Roman arch spans 20 feet. About how high does the opening rise above the tops of its piers?`,
          replies: [`5 feet`, `20 feet`, `10 feet`, `40 feet`],
          right: 2,
          why: `A semicircle’s height is its radius, which is half the span: 10 feet. A taller opening needs a pointed arch (the Gothic builders’ answer) or taller piers.`,
        },
      },
      { say: `Rome’s greatest dome is the Pantheon, finished around AD 126 under the emperor Hadrian. It is still standing, and still in use.` },
      {
        say: `It is concrete, which the Romans had mastered. The dome is thick at the base, thinner toward the top, with a round opening, the oculus, in the crown.`,
        board: {
          title: `The Pantheon, Rome`,
          lines: [
            `Finished about AD 126, under Hadrian`,
            `Interior diameter: about 142 ft (43 m)`,
            `Height from floor to oculus: also about 142 ft`,
            `So a sphere would just fit inside`,
            `Oculus: an open eye, about 27 ft across`,
          ],
        },
      },
      {
        solve: {
          title: `The Pantheon’s drum`,
          prompt: `The Pantheon’s interior is a hemisphere on top of a cylinder, and the whole room is about 142 ft across and 142 ft tall. How tall is the cylindrical wall, in feet, up to where the dome starts?`,
          answer: 71,
          tolerance: 1,
          unit: `feet`,
          hints: [
            `The dome is half of a sphere, so its height is half the diameter.`,
            `Total height minus dome height: 142 − 71.`,
          ],
          solution: `A hemisphere has height equal to its radius, 142 ÷ 2 = 71 ft. The cylinder below it makes up the rest: 142 − 71 = 71 ft. So the wall up to the dome is about as tall as the dome.`,
          after: `Seventy-one feet. That simple geometry is why the room feels so calm: a perfect sphere would sit inside it.`,
        },
      },
      { say: `For 1,300 years, until Florence’s cathedral dome in 1436, nothing in Europe was bigger. Now to the demonstration table: Otto has an arch to build.` },
      {
        lab: {
          title: `Building an arch of wooden blocks`,
          at: 0,
          intro: `Come to the demonstration table. Otto has a pile of wedge-shaped blocks, a wooden frame, and two flat beams to test first.`,
          steps: [
            {
              do: `Lay a beam across two posts and load it`,
              ask: `You pile weight on the middle of the beam. If it fails, where does it crack first?`,
              replies: [`On the underside, in the middle, where it is stretched`, `At the top, near a post`, `At the foot of a post`],
              right: 0,
              why: `A loaded beam bends. The underside is pulled apart, which is tension, and stone resists tension poorly, so it cracks there first.`,
            },
            {
              do: `Set the wooden frame and lay blocks over it`,
              see: `You lay wedge blocks up each side of the curved frame. Until the last block is in, the arch cannot stand alone. Builders call that frame the centering.`,
            },
            {
              do: `Drop in the keystone and remove the frame`,
              see: `The arch stands by itself. Press on the top and it only grips tighter: every block is squeezed against its neighbors.`,
            },
            {
              do: `Slide the two feet outward`,
              see: `The arch sags in the middle and collapses. Nothing was holding its feet, so the thrust spread them. This is why arches need abutments.`,
            },
            {
              do: `Pick what stops a tall arch from spreading`,
              ask: `Which would best keep a tall arch’s feet from sliding outward?`,
              replies: [`Heavy piers or buttresses beside each foot`, `A slender post under the keystone`, `A lighter keystone`],
              right: 0,
              why: `Mass beside the feet resists the sideways thrust. A post under the keystone would not stop the feet spreading. Later builders added buttresses for this reason.`,
            },
          ],
          record: `In your own words: how does an arch carry a load using only compression?`,
          after: `You rebuilt what Roman engineers knew 2,000 years ago. Notice how little material it took to cross the gap.`,
        },
      },
      {
        note: {
          prompt: `In your own words: why does an arch need abutments, and what shape does it have to take to keep stone in compression?`,
          example: `An arch pushes outward as well as down. The abutments push back so the feet can’t spread. Its curve passes loads along as squeezing, which stone handles, instead of bending.`,
        },
      },
      { pause: `Questions? Compression and tension are the key idea of the whole course, so ask now if it isn’t clear.` },
      { say: `Next time we leave Europe and look at buildings made of mud, timber and snow, and the weather that made them.` },
    ],
    recap: [
      `Stone is strong in compression and weak in tension, so stone beams must span short distances.`,
      `An arch turns load into squeezing, but pushes outward, so it needs abutments.`,
      `A barrel vault is an arch extended, a groin vault is two crossing, a dome is an arch spun around.`,
      `The Pantheon’s concrete dome, about 142 ft across, stayed Europe’s largest dome for about 1,300 years.`,
    ],
    words: [
      { term: `compression`, means: `Squeezing force. Stone and concrete resist it well.` },
      { term: `tension`, means: `Pulling force. Stone is weak against it.` },
      { term: `post and beam`, means: `A structure of upright columns carrying horizontal beams.` },
      { term: `voussoir`, means: `One of the wedge-shaped stones of an arch.` },
      { term: `keystone`, means: `The last stone set at the top of an arch.` },
      { term: `thrust`, means: `The outward push of an arch, vault or dome at its feet.` },
      { term: `oculus`, means: `A round opening, like the Pantheon’s, at the top of a dome.` },
    ],
    homework: {
      deed: `Find an arch, a vault or a dome and sketch how it stands`,
      how: `Visit a building or bridge near you with an arch, vault or dome, or find a photo of one online. Sketch it twice: once from the front, and once showing in arrows where the load goes and where the push at the feet is resisted. Write one sentence naming what holds its feet in place.`,
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'arch102-2',
    title: `Building traditions around the world`,
    minutes: 13,
    goals: [
      `Name four forces that shape a building tradition: climate, materials, belief and society`,
      `Read climate clues in a house and match them to a region`,
      `Say what vernacular architecture is and what it teaches today`,
    ],
    steps: [
      {
        say: `Last time was stone in the Mediterranean. Today we go around the world. Each culture built with what it had, for the weather it had.`,
        board: {
          title: `Building Traditions`,
          lines: [
            `Climate: heat, cold, rain, wind`,
            `Materials: what the place provides`,
            `Belief: temples, tombs and sacred space`,
            `Society: family, trade, defense`,
          ],
        },
      },
      { say: `Start with climate. Before any machine, a building was the only thing keeping people comfortable. So it had to be good at it.` },
      {
        say: `Take a hot, dry place. Days are scorching and nights cool. The answer is mass: thick walls that soak up heat by day and give it back at night.`,
        board: {
          title: `Hot and dry`,
          lines: [
            `Thick mud-brick (adobe) walls store heat`,
            `Small, deep windows keep the sun out`,
            `Courtyards and flat roofs for shade and living`,
            `Great Mosque of Djenné, Mali: rebuilt in 1907`,
            `Taos Pueblo, New Mexico: lived in for ~1,000 years`,
          ],
        },
      },
      { say: `The mosque at Djenné is the largest mud-brick building in the world. Mud wears away in the rain, so the whole town replasters it every year.` },
      {
        say: `Now hot and humid. Heat is not the only enemy: damp breeds mold. So lift the house, open the sides to the breeze, and give it a deep roof.`,
        board: {
          title: `Hot and humid`,
          lines: [
            `Raised floor: air under the house, away from damp`,
            `Open sides: cross breezes`,
            `Wide roof: shade and shedding rain`,
            `Light materials: timber, bamboo, thatch`,
            `Seen in Southeast Asia and the U.S. South`,
          ],
        },
      },
      {
        check: {
          ask: `A town’s houses have very thick walls, tiny windows and shaded courtyards. Which climate fits best?`,
          replies: [`Cold and snowy`, `Hot and humid`, `Hot and dry`, `Mild and rainy`],
          right: 2,
          why: `Thick walls soak up the day’s heat and release it at night, while small windows and courtyards keep sun out. That is the hot, dry answer.`,
        },
      },
      { say: `In the cold the answer flips. Steep roofs shed snow, and compact shapes lose less heat. Inuit snow houses use the snow itself as insulation.` },
      {
        say: `Japan shows a different logic: timber, and an earthquake-prone land. A frame of posts and beams carries the roof, so walls can be sliding screens.`,
        board: {
          title: `Japanese timber building`,
          lines: [
            `A timber frame carries the roof; walls carry nothing`,
            `Deep eaves shade summer sun and shed rain`,
            `Sliding screens: one room becomes two`,
            `A tatami mat, about 3 by 6 ft, sizes a room`,
            `Hōryū-ji near Nara: over 1,300 years old`,
          ],
        },
      },
      { say: `Belief and power build too. When the client is a god or an emperor, the building is meant to move you, and cost is no object.` },
      {
        say: `Angkor Wat in Cambodia, from the 1100s, is a temple shaped like a mountain. The Taj Mahal, finished about 1653, is a marble tomb of perfect symmetry.`,
        board: {
          title: `Buildings of belief and power`,
          lines: [
            `Angkor Wat: a temple-mountain, 1100s, Khmer`,
            `Taj Mahal: a tomb with a garden, finished c. 1653`,
            `Symmetry and scale say: this place is special`,
            `Gothic cathedrals did it with height and light`,
          ],
        },
      },
      {
        say: `Most buildings in history had no architect. That is vernacular architecture: ordinary builders, local materials, methods tested over generations.`,
        board: {
          title: `Vernacular architecture`,
          lines: [
            `Built by ordinary people, not named architects`,
            `Local materials, local climate, local custom`,
            `Slow improvement over generations`,
            `Today it is studied for cooling and energy lessons`,
          ],
        },
      },
      {
        check: {
          ask: `Which best describes vernacular architecture?`,
          replies: [`Buildings only the wealthy could afford`, `Buildings designed by famous architects`, `Buildings made from local materials in a local way, refined over generations`, `Buildings that copy ancient Greece`],
          right: 2,
          why: `Vernacular building comes from ordinary people solving local problems. Its lessons are practical, which is why architects still study it for passive cooling.`,
        },
      },
      { say: `Imani has pinned four photographs to the pin-up wall. Go and read them. See how much you can tell from the roof alone.` },
      {
        lab: {
          title: `Reading houses for climate clues`,
          at: 2,
          intro: `Walk to the pin-up wall. Imani has pinned four photos of houses from four places. Read each one for its climate clues.`,
          steps: [
            {
              do: `Read the first photo`,
              ask: `A house on stilts with a huge thatched roof and open sides. What climate is it built for?`,
              replies: [`Cold and dry`, `Hot and dry`, `Hot and humid`],
              right: 2,
              why: `Raising the floor keeps damp away, the open sides invite breezes, and the big roof gives shade and sheds heavy rain. All are hot-humid answers.`,
            },
            {
              do: `Read the second photo`,
              ask: `A flat-roofed mud-brick village with thick walls and small windows. What do the thick walls do?`,
              replies: [`They slow the heat, so rooms stay cool by day and warm at night`, `They keep out rain`, `They hold up a second storey`],
              right: 0,
              why: `Heavy walls take a long time to heat up. By evening they are warm and release it as the air cools, evening out the temperature.`,
            },
            {
              do: `Read the third photo`,
              ask: `A timber house in a snowy mountain village has a steep, deep-eaved roof. Why is the roof so steep?`,
              replies: [`To look taller`, `So snow slides off before its weight builds up`, `To catch more sunlight`],
              right: 1,
              why: `Snow is heavy. A steep roof sheds much of it before it piles up, and a deep eave keeps the slide away from the walls.`,
            },
            {
              do: `Read the fourth photo`,
              see: `A courtyard house in a hot, dry city, with a tall wind tower. The tower catches breezes and sends air through the house, and on still days lets hot air rise out: cooling with no machine.`,
            },
          ],
          record: `In your own words: pick one house and say which two clues told you the climate.`,
          after: `You could read a place from a roof. Every local builder could, and the best architects still can.`,
        },
      },
      {
        note: {
          prompt: `In your own words: choose one tradition and explain how its climate and its materials shaped what it looks like.`,
          example: `Mud-brick desert towns have thick walls, small windows and flat roofs. Mud is cheap and local. It also soaks up heat, so rooms stay cool by day.`,
        },
      },
      { pause: `Questions? Did any tradition surprise you? Ask about it, or about any I skipped.` },
      { say: `Next, we meet a century when everything changed at once: iron, steel and glass, and the people who dared use them.` },
    ],
    recap: [
      `Climate, materials, belief and society shape a tradition. Look at the roof, walls and openings to read the climate.`,
      `Hot and dry: thick walls and small windows. Hot and humid: raised, open and shaded. Cold: steep, compact and insulated.`,
      `Japanese timber buildings use a frame that carries the roof, so walls can be sliding screens.`,
      `Vernacular architecture is local, tested over time, and still studied for its lessons.`,
    ],
    words: [
      { term: `adobe`, means: `Sun-dried mud brick, used in dry climates.` },
      { term: `thermal mass`, means: `Heavy material that absorbs heat slowly and releases it slowly.` },
      { term: `vernacular`, means: `Building by ordinary people from local materials and customs.` },
      { term: `courtyard house`, means: `A house whose rooms face an open court.` },
      { term: `tatami`, means: `A woven floor mat, about 3 by 6 feet, used to size Japanese rooms.` },
      { term: `eaves`, means: `The edge of a roof that overhangs the walls.` },
    ],
    homework: {
      deed: `Read the climate in five buildings near you`,
      how: `On a walk, photograph or sketch five buildings (old ones if you can). For each, write down two clues about the weather it expects, such as roof pitch, eaves, wall thickness, window size and orientation. Mark which one you think was built most carefully for your own climate and why.`,
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'arch102-3',
    title: `Iron, steel, glass and the modern movement`,
    minutes: 14,
    goals: [
      `Explain how iron, steel, elevators and concrete let buildings grow tall and open`,
      `Tell a load-bearing wall from a skeleton frame with a curtain wall`,
      `Name the main ideas of the modern movement and some of its leaders`,
    ],
    steps: [
      {
        say: `For thousands of years, buildings were stone, brick and timber. Then, in about a hundred years, new materials changed every rule.`,
        board: {
          title: `Iron, Steel and Glass`,
          lines: [
            `Iron Bridge, England: 1779`,
            `Crystal Palace, London: 1851`,
            `Safety elevator: 1854`,
            `Cheap steel (Bessemer): 1856`,
            `Home Insurance Building, Chicago: 1885`,
          ],
        },
      },
      { say: `The Iron Bridge at Coalbrookdale, England, was finished in 1779. It was the first major cast-iron bridge, and it proved iron could carry weight.` },
      {
        say: `In 1851 Joseph Paxton built the Crystal Palace in London: an iron frame filled with glass, made from standard parts and raised in months.`,
        board: {
          title: `The Crystal Palace, 1851`,
          lines: [
            `Designer: Joseph Paxton, London`,
            `Cast-iron frame, thousands of identical glass panes`,
            `Made in a factory, bolted together on site`,
            `The idea: prefabrication`,
          ],
        },
      },
      { say: `Steel changed more. It is stronger than iron and, after the 1850s, cheap. Elisha Otis showed a safety elevator in 1854, so tall buildings made sense.` },
      {
        say: `Put steel and the elevator together, and a building no longer needs thick walls to stand up. A frame of steel columns and beams carries everything.`,
        board: {
          title: `The skeleton frame`,
          lines: [
            `Old: masonry walls carry the building; thicker as it rises`,
            `New: a steel frame carries all the weight`,
            `Outer walls become a skin: a curtain wall`,
            `Windows can be as large as you like`,
            `Home Insurance Building, Chicago, 1885: an early skyscraper`,
          ],
        },
      },
      {
        check: {
          ask: `Why can a steel-framed building have far larger windows than a stone building of the same height?`,
          replies: [`Steel is lighter than stone, so walls are not needed`, `The frame carries the weight, so the outer wall does not have to be solid`, `Glass is stronger than stone`, `Steel buildings are always shorter`],
          right: 1,
          why: `In a framed building, columns and beams carry the load. The walls only keep out weather, so they can be mostly glass. In a masonry building the wall is the structure.`,
        },
      },
      { say: `Chicago architect Louis Sullivan wrote in 1896, "form ever follows function." A building’s shape should grow from its purpose, not borrowed ornament.` },
      {
        say: `Reinforced concrete is the third new material. Concrete resists squeezing but not pulling, so steel bars cast inside carry the tension.`,
        board: {
          title: `Reinforced concrete`,
          lines: [
            `Concrete: strong in compression`,
            `Steel bars: strong in tension`,
            `Together: a material that can be poured and can span`,
            `Allows thin slabs and bold cantilevers`,
          ],
        },
      },
      { say: `In 1919 Walter Gropius founded the Bauhaus in Germany, a school that taught art, craft and industry together, for good design in everyday life.` },
      { say: `Le Corbusier, a Swiss-French architect, wrote his five points of architecture in the 1920s. They describe what a frame and concrete make possible.` },
      {
        say: `The Villa Savoye near Paris, finished in 1931, shows all five at once.`,
        board: {
          title: `Le Corbusier’s five points`,
          lines: [
            `Pilotis: columns that lift the building off the ground`,
            `Free plan: no bearing walls, so rooms go anywhere`,
            `Free façade: the front is a skin`,
            `Ribbon windows: long horizontal bands of glass`,
            `Roof garden: use the roof`,
          ],
        },
      },
      {
        check: {
          ask: `Which of these is NOT one of Le Corbusier’s five points?`,
          replies: [`Pilotis`, `Ribbon windows`, `Load-bearing masonry walls`, `Roof garden`],
          right: 2,
          why: `The five points depend on a frame doing the structural work, so walls are freed. Bearing masonry walls are exactly what the frame replaced.`,
        },
      },
      { say: `Mies van der Rohe pushed furthest. His motto was "less is more": a glass box on a steel frame. His Seagram Building rose in New York in 1958.` },
      {
        say: `Pull those threads together. These are the ideas people mean by the modern movement, in architecture.`,
        board: {
          title: `The modern movement`,
          lines: [
            `Function shapes form`,
            `Little or no ornament`,
            `Honest materials: steel, glass, concrete shown`,
            `Open plans and big windows`,
            `Mass production: standard, factory-made parts`,
          ],
        },
      },
      { say: `Otto has built two small models to show the difference between a wall that carries and a frame that carries. Come over to the demonstration table.` },
      {
        lab: {
          title: `Wall or frame?`,
          at: 0,
          intro: `Come to the demonstration table. Otto has two cardboard models: one a heavy masonry wall holding up floors, the other a steel-style frame.`,
          steps: [
            {
              do: `Cut a wide opening low in the masonry wall`,
              ask: `A heavy upper floor rests on this wall. What must be put above the new opening?`,
              replies: [`A beam or lintel across the opening to carry the load`, `Nothing, since walls stand by themselves`, `A thinner wall`],
              right: 0,
              why: `The wall above the opening still carries a floor, so something must bridge the gap. A lintel carries the load to the wall on each side.`,
            },
            {
              do: `Load the frame model with books`,
              see: `Each floor rests on beams, the beams on columns. The load runs down the columns and nowhere else. The outer wall panels carry only their own weight.`,
            },
            {
              do: `Slide one outer wall panel away`,
              ask: `With the wall panel gone, what happens to the floors above?`,
              replies: [`The floors fall`, `The building stands, because the panel was only a skin`, `The columns bend`],
              right: 1,
              why: `The frame carries the load. The wall was an infill, like a curtain, and could be glass, metal or masonry without changing the structure.`,
            },
            {
              do: `Move an inside partition to a new place`,
              see: `The partition slides freely, because it holds nothing up. Rooms can be arranged any way you like. That freedom is Le Corbusier’s free plan.`,
            },
          ],
          record: `In your own words: how does a frame change what the outside and inside walls can do?`,
          after: `That one change, from walls that carry to a frame that carries, led to skyscrapers and glass towers, and to most of what you will draw.`,
        },
      },
      {
        note: {
          prompt: `In your own words: what could a steel frame do that a masonry wall could not, and which modern idea grew out of it?`,
          example: `A frame lets the outside walls be thin and mostly glass, and lets inside walls move. That led to curtain walls, tall buildings and the free plan.`,
        },
      },
      { pause: `Questions? There are a lot of names today. Ask about any you’d like to hear more of.` },
      { say: `Modernism won a century. Then people started to question it. That is our last lesson.` },
    ],
    recap: [
      `Cast iron (1779), cheap steel (1850s), the safety elevator (1854) and reinforced concrete made tall, open buildings possible.`,
      `In a skeleton frame, columns carry the load, so walls become a skin and windows can be huge.`,
      `Sullivan: form follows function. Gropius founded the Bauhaus (1919). Le Corbusier’s five points. Mies: less is more.`,
      `The modern movement favored function, honest materials, open plans and little ornament.`,
    ],
    words: [
      { term: `cast iron`, means: `Iron poured into molds; strong squeezed, brittle pulled.` },
      { term: `skeleton frame`, means: `A structure of columns and beams that carries the whole building.` },
      { term: `curtain wall`, means: `A thin outer wall hung on a frame, carrying no building load.` },
      { term: `reinforced concrete`, means: `Concrete with steel bars cast in to carry tension.` },
      { term: `pilotis`, means: `Columns that lift a building above the ground.` },
      { term: `Bauhaus`, means: `The German design school founded by Walter Gropius in 1919.` },
      { term: `prefabrication`, means: `Making building parts in a factory to assemble on site.` },
    ],
    homework: {
      deed: `Find a load-bearing wall and a curtain wall in your town`,
      how: `Walk or browse maps near you. Photograph one older masonry building (thick walls, small windows set in solid wall) and one newer framed building (large glass areas or a thin cladding). Write two sentences about each: where the weight goes, and what the windows tell you.`,
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'arch102-4',
    title: `After modernism: the ideas in today’s buildings`,
    minutes: 14,
    goals: [
      `Name the main movements since modernism and one building for each`,
      `Find a building’s parti (its big idea) and ask the questions that analyze it`,
      `Connect a building of today to the ideas behind it`,
    ],
    steps: [
      {
        say: `By the 1960s many felt modern buildings were cold and repetitive. Architects pushed back in several ways, and today’s buildings come from all of them.`,
        board: {
          title: `After Modernism`,
          lines: [
            `Postmodern: meaning and ornament return (1960s–80s)`,
            `High-tech: show the structure and the pipes`,
            `Deconstruction and computers: new forms`,
            `Sustainability, reuse and place: today`,
          ],
        },
      },
      { say: `Modernism won because it was cheap, clean and logical. Critics said it ignored place, history and how people actually feel in a building.` },
      { say: `In 1966 Robert Venturi answered Mies with "less is a bore." He argued buildings could be rich, even contradictory, and could speak.` },
      { say: `That sparked postmodernism. Michael Graves’s Portland Building in Oregon (1982) has bright colors and big applied shapes. Some loved it; some did not.` },
      {
        say: `Another answer was high-tech. The Pompidou Center in Paris (1977) puts its stairs, ducts and pipes outside, color-coded, and leaves the floors open.`,
        board: {
          title: `High-tech: the Pompidou Center`,
          lines: [
            `Designed by Renzo Piano and Richard Rogers`,
            `Opened in Paris in 1977`,
            `Services moved outside, so floors are open`,
            `Color-coded: blue air, green water, yellow electric`,
          ],
        },
      },
      {
        check: {
          ask: `A building shows its ducts and stairs on the outside, color-coded, to leave the inside open. Which movement is it?`,
          replies: [`High-tech`, `Gothic`, `Classical`, `Vernacular`],
          right: 0,
          why: `That is the Pompidou Center’s idea: put the services outside so the floors are free. It is called high-tech because the machinery is the architecture.`,
        },
      },
      {
        say: `Computers changed what could be built. Frank Gehry’s Guggenheim in Bilbao, Spain (1997) has curved titanium surfaces designed on software.`,
        board: {
          title: `Computers and form`,
          lines: [
            `Guggenheim Bilbao: Frank Gehry, 1997`,
            `Curved forms drawn and cut digitally`,
            `Energy and daylight tested on a computer`,
            `Digital models go straight to factory machines`,
          ],
        },
      },
      {
        say: `Today’s biggest question is sustainability. Buildings use much energy and material, so design starts with sun, wind, daylight and reuse.`,
        board: {
          title: `Ideas in today’s buildings`,
          lines: [
            `Passive design: sun, shade and air before machines`,
            `Mass timber: wood panels as structure, tall`,
            `Reuse: the Tate Modern, a power station (2000)`,
            `Access for all: the ADA (1990), universal design`,
            `LEED rating system launched in 1998`,
          ],
        },
      },
      { say: `Mass timber means thick wood panels and beams, glued in layers, used as structure. Mjøstårnet in Norway (2019) is 18 stories and about 280 feet tall.` },
      {
        say: `Now, how do you analyze a building? Ask five questions. The first looks for the parti: the big idea, drawn as one simple diagram.`,
        board: {
          title: `Five questions for any building`,
          lines: [
            `What is the parti, its one big idea?`,
            `How does structure make it?`,
            `How do you move through it?`,
            `Where does the light come from?`,
            `What problem was it answering?`,
          ],
        },
      },
      { say: `The Pantheon’s parti is a circle behind a rectangle: a round room behind a porch. Fallingwater’s is concrete terraces reaching out over a waterfall.` },
      {
        check: {
          ask: `Which question is asking for a building’s parti?`,
          replies: [`How much did it cost?`, `Who paid for it?`, `What is its one big idea, in a simple diagram?`, `What year was it finished?`],
          right: 2,
          why: `The parti is the organizing idea you could draw in a few lines. Cost and dates matter for history, but they are not the idea.`,
        },
      },
      { say: `Go to the drafting tables. Take trace and a soft pencil. We’ll draw the big idea of three buildings in a few lines each.` },
      {
        lab: {
          title: `Drawing the parti`,
          at: 1,
          intro: `Sit at the drafting tables. Roll out some trace. In a few lines, draw the big idea of each building I name.`,
          steps: [
            {
              do: `Sketch the Pantheon’s plan`,
              ask: `Which is the Pantheon’s parti?`,
              replies: [`A round room behind a rectangular porch`, `Four rooms around a courtyard`, `A long hall with side aisles`],
              right: 0,
              why: `The rotunda is a circle, and a rectangular porch stands in front of it. Circle plus rectangle: you can draw it in two shapes.`,
            },
            {
              do: `Add the Pantheon’s light`,
              ask: `Where does most of the Pantheon’s daylight come from?`,
              replies: [`Tall windows in the walls`, `The oculus at the top, which moves as the sun does`, `Lamps hung from the dome`],
              right: 1,
              why: `The opening in the crown is the main light source, and it sweeps a bright disc around the room through the day. The light is part of the idea.`,
            },
            {
              do: `Sketch Fallingwater in section`,
              see: `Concrete terraces stack and reach out over a stream in Pennsylvania, anchored to rock behind. Frank Lloyd Wright designed it in 1935. The house sits over the waterfall, not facing it.`,
            },
            {
              do: `Draw the parti of a building you know`,
              see: `Pick your library, dorm or home. Reduce it to one idea in five lines or fewer. If you can’t, keep looking until the idea shows itself.`,
            },
          ],
          record: `In your own words: the parti of a building you know, in one sentence.`,
          after: `If you can draw the idea in five lines, you understand the building, and you can reuse the idea.`,
        },
      },
      {
        code: {
          title: `Connect a building to an idea`,
          kind: 'write',
          prompt: `Pick a building you know, or one from this course. In 4 to 8 sentences (50 to 140 words), state its big idea and connect it to one idea you learned in these four lessons.`,
          starter: `The building I chose is a library near me.`,
          tests: [
            { name: `50 to 140 words`, words: [50, 140] },
            { name: `At least 4 sentences`, sentences: [4, null] },
            { name: `States the idea`, uses: `idea|parti|concept` },
            { name: `Gives a reason`, uses: `because|so that|which means|since` },
          ],
          hints: [
            `Name the building and state its big idea in one sentence.`,
            `Then say how it connects: its structure, climate, materials or movement. Use "because" to give the reason.`,
          ],
          solution: `The building I chose is the Pantheon in Rome. Its big idea is a perfect sphere of space under a dome, lit by one opening. It works because the Romans used concrete, which resists squeezing, and shaped the dome to carry its weight down into thick walls. The oculus is the main light, so the sun draws a moving circle across the floor all day. Few buildings use a single idea so strongly.`,
          review: `Look for a clear big idea, a real connection to something from the course (structure, material, climate, movement), and a reason, not just a description.`,
          after: `Idea first, then the connection, then the reason. That is the shape of every good piece of architecture writing.`,
        },
      },
      {
        explain: {
          ask: `In your own words, how did the arch, the steel frame and the computer each change what buildings could be?`,
          look: [`arch`, `thrust`, `frame`, `walls`, `computer`, `curves`],
          model: `The arch let stone span openings by keeping it squeezed. The steel frame freed the walls from carrying weight, so buildings could be tall and glassy. Computers let architects design and build complex curved forms.`,
        },
      },
      { pause: `Questions? This is the last lesson, so ask about any building or idea you’d like to explore further.` },
      { say: `You now have a library to draw on. Every new building you meet, ask the five questions, and ask what problem it was answering.` },
    ],
    recap: [
      `After modernism came postmodern ornament, high-tech structure, digital forms, and now sustainability and reuse.`,
      `The Pompidou Center shows services outside; Bilbao shows computers shaping form; mass timber shows new structure.`,
      `Find a building’s parti, its one big idea, and ask how structure, movement and light serve it.`,
      `Every design problem has been faced before. History is the library you draw on.`,
    ],
    words: [
      { term: `postmodernism`, means: `A movement from the 1960s that brought meaning, color and ornament back.` },
      { term: `high-tech`, means: `A style that shows a building’s structure and services as its look.` },
      { term: `parti`, means: `The big organizing idea of a design, drawn as one simple diagram.` },
      { term: `mass timber`, means: `Thick, glued wood panels or beams used as structure.` },
      { term: `adaptive reuse`, means: `Converting an old building to a new use.` },
      { term: `universal design`, means: `Designing places usable by everyone, whatever their abilities.` },
    ],
    homework: {
      deed: `Analyze one building near you with the five questions`,
      how: `Choose a building near you built in the last 40 years, or a favorite old one. Draw its parti in five lines or fewer. Then answer the five questions from today’s board in one sentence each, and photograph or sketch the one detail that shows the idea best.`,
    },
  },
];

export const EXAM = [
  {
    ask: `Why were ancient stone buildings full of closely spaced columns?`,
    replies: [`Stone beams are weak when stretched, so they can only span short distances`, `Stone columns were easier to carve than walls`, `Columns were required by law`, `Stone beams are weak when squeezed`],
    right: 0,
    why: `A loaded beam is stretched on its underside, and stone is weak in tension. So post-and-beam stone buildings need columns close together.`,
  },
  {
    ask: `What is the keystone of an arch?`,
    replies: [`The first stone laid at the foot`, `The last stone, set at the top`, `The stone that carries no load`, `The widest stone in the pier`],
    right: 1,
    why: `The keystone is the last wedge set at the crown. Once it is in, the arch locks together, and each stone is squeezed by its neighbors.`,
  },
  {
    ask: `What does the thrust of an arch require a builder to provide?`,
    replies: [`More decoration`, `A taller keystone`, `A wooden beam under the top`, `Abutments or buttresses beside the feet`],
    right: 3,
    why: `An arch pushes outward as well as down. Without heavy piers or buttresses to resist that sideways push, the feet spread and the arch falls.`,
  },
  {
    ask: `The Pantheon’s interior, about 142 ft across, is as high as it is wide. What is the interior shape, in effect?`,
    replies: [`A pyramid on a cube`, `A hemisphere on a cylinder`, `A cone on a cylinder`, `A flat roof on a drum`],
    right: 1,
    why: `A hemisphere of radius 71 ft sits on a cylinder 71 ft tall, so a full sphere of the same size would just fit inside the room.`,
  },
  {
    ask: `A town has tall stilted houses, open sides and huge overhanging roofs. What climate were they built for?`,
    replies: [`Cold and snowy`, `Hot and dry`, `Hot and humid`, `Cool and windy`],
    right: 2,
    why: `Lifting the floor, opening the sides to breezes and shading with a big roof are the hot, humid answers. Thick walls would be the hot, dry one.`,
  },
  {
    ask: `A steep, deep-eaved roof is most useful in which place?`,
    replies: [`A snowy mountain village`, `A desert town`, `A tropical island`, `A town with no rain`],
    right: 0,
    why: `A steep roof sheds snow before its weight builds up. Deep eaves keep that falling snow and melting water away from the walls.`,
  },
  {
    ask: `Why could a steel-framed skyscraper use a thin curtain wall of glass?`,
    replies: [`Glass is as strong as stone`, `The frame carries the weight, so the wall only keeps out weather`, `Skyscrapers have no outer walls`, `Steel walls are always transparent`],
    right: 1,
    why: `In a skeleton frame the columns and beams hold everything up. The outside wall is a skin hung on it, and can be mostly glass.`,
  },
  {
    ask: `What did reinforced concrete combine to make a pourable structural material?`,
    replies: [`Wood and glass`, `Brick and mortar`, `Concrete for squeezing and steel bars for pulling`, `Iron for squeezing and stone for pulling`],
    right: 2,
    why: `Concrete resists compression, and steel bars cast inside resist tension. Together they can be poured into slabs and beams that span freely.`,
  },
  {
    ask: `Which idea is NOT associated with the early modern movement?`,
    replies: [`Function shapes form`, `Open plans and big windows`, `Honest use of steel, glass and concrete`, `Heavy applied ornament on every facade`],
    right: 3,
    why: `Modernists rejected decoration that had no purpose. Postmodernists later brought ornament and meaning back.`,
  },
  {
    ask: `You are asked for a building’s parti. What do you give?`,
    replies: [`The building’s cost`, `A list of its materials`, `Its single organizing idea, as a simple diagram`, `Its date and architect`],
    right: 2,
    why: `The parti is the big idea you could sketch in a few lines, such as a circle behind a rectangle. Facts like cost and date describe the building, but not its idea.`,
  },
];
