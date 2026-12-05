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
              replies: [`They slow the heat, so rooms stay cool by day and warm at night`, `They keep out rain`, `They hold up a second story`],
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'arch102-5',
    title: `Reading a building’s style: orders and period clues`,
    minutes: 13,
    goals: [
      `Tell Doric, Ionic and Corinthian columns apart by their capitals`,
      `Match round arches, pointed arches and revival fronts to their periods`,
      `Date a building to a range from two or three clues, and say how sure you are`,
    ],
    steps: [
      {
        say: `Unit two is practice. In unit one you learned how buildings stand. Now you will use it on harder cases until it feels easy. Today: reading style.`,
        board: {
          title: `Style Is Evidence`,
          lines: [
            `A style is habits shared by a time and a place`,
            `Look at columns, arches, windows and walls`,
            `Clues give a range, not an exact date`,
            `Say “probably,” then give your reason`,
          ],
        },
      },
      { say: `A style tells you roughly when and where a building was made. It is never proof, because later builders copied earlier ones on purpose.` },
      { say: `Start with columns. A column has a base, a shaft and a capital, the top. The capital is the quickest clue, so look there first.` },
      {
        say: `The Greeks built three orders, or standard column designs. Romans added the Tuscan and the showy Composite. Learn the Greek three by their tops.`,
        board: {
          title: `The orders`,
          lines: [
            `Doric: plain, saucer-shaped capital, no base`,
            `Ionic: a capital with two scrolls (volutes)`,
            `Corinthian: a capital of carved acanthus leaves`,
            `Parthenon: Doric. Pantheon’s porch: Corinthian`,
          ],
        },
      },
      {
        check: {
          ask: `A column’s capital has two curled scrolls, like a ram’s horns seen from the front. Which order is it?`,
          replies: [`Doric`, `Ionic`, `Corinthian`, `Tuscan`],
          right: 1,
          why: `The two scrolls, called volutes, mark the Ionic order. Doric is plain, and Corinthian is a bell of leaves.`,
        },
      },
      { say: `The Colosseum in Rome stacks the orders. From bottom to top you see Tuscan, then Ionic, then Corinthian. Heavy at the bottom looks right.` },
      {
        say: `Arches tell time too. Round arches and thick walls with small windows mean Romanesque, about 1000 to 1150. Pointed arches mean Gothic.`,
        board: {
          title: `Romanesque to Gothic`,
          lines: [
            `Romanesque: round arches, thick walls, small windows`,
            `Gothic: pointed arches, ribbed vaults, big windows`,
            `Gothic outside: flying buttresses holding the walls up`,
            `Notre-Dame de Paris was begun in 1163`,
          ],
        },
      },
      { say: `Why point the arch? A pointed arch pushes less sideways for its height. Flying buttresses carry the rest outside, so walls can be mostly glass.` },
      {
        check: {
          ask: `A tall church has pointed arches, stone ribs in the ceiling, flying buttresses and huge windows. Which period?`,
          replies: [`Romanesque`, `Gothic`, `Greek`, `Modern`],
          right: 1,
          why: `Pointed arches, ribbed vaults and flying buttresses together are the Gothic kit. Romanesque churches have round arches and small windows.`,
        },
      },
      {
        say: `In Florence in the 1400s, architects like Brunelleschi turned back to Rome: round arches, columns, symmetry, proportion. That is the Renaissance.`,
        board: {
          title: `Revivals`,
          lines: [
            `Renaissance: Rome’s forms, reborn in the 1400s`,
            `Neoclassical: Greek and Roman fronts, 1700s–1800s`,
            `Jefferson’s Virginia Capitol copies a Roman temple`,
            `Banks and courthouses wore columns for decades`,
          ],
        },
      },
      { say: `Here is the trap. A 1920s bank with Corinthian columns is not Roman. It is a revival. The columns copy a look and the building is much newer.` },
      { say: `So check what is behind the front. A thin stone face over a steel frame cannot be older than the 1880s, when the first steel-framed buildings went up.` },
      {
        check: {
          ask: `A courthouse has Corinthian columns, but its walls are thin stone over a steel frame. When was it most likely built?`,
          replies: [`In ancient Greece`, `In the Middle Ages`, `After the 1880s, as a classical revival`, `It is impossible to say anything`],
          right: 2,
          why: `Steel-framed buildings did not exist before the 1880s. The columns are a revival of a Greek and Roman look, so the building is much newer.`,
        },
      },
      { say: `So report like a historian. Say “probably,” give a range, name two clues, and say what would change your mind. Now, to the pin-up wall.` },
      {
        lab: {
          title: `Dating four buildings from clues`,
          at: 2,
          intro: `Walk to the pin-up wall. Imani has pinned four photos with no captions. Read the clues and date each one the way a historian would.`,
          steps: [
            {
              do: `Read the first photo: a plain temple front`,
              ask: `Heavy fluted columns with plain saucer capitals and no bases. Which order?`,
              replies: [`Doric`, `Ionic`, `Corinthian`],
              right: 0,
              why: `A plain cushion capital and no base are Doric, the oldest and sturdiest Greek order. The Parthenon is the famous example.`,
            },
            {
              do: `Read the second photo: a stone church`,
              ask: `Round arches, walls five feet thick and tiny windows. How do you date it?`,
              replies: [`Probably Romanesque, about 1000 to 1150`, `Probably Gothic, about 1300`, `Probably built last year`],
              right: 0,
              why: `Round arches and small windows in thick walls are Romanesque clues. Thick walls carried the weight, which left little room for glass.`,
            },
            {
              do: `Read the third photo: a downtown bank`,
              ask: `Ionic columns, a big sign, and a steel-framed tower rising behind. Which reading is best?`,
              replies: [`A Greek temple`, `A 1900s classical revival bank`, `A Roman bath`],
              right: 1,
              why: `The tower behind the columns gives it away. Banks borrowed temple fronts to look trustworthy and permanent.`,
            },
            {
              do: `Write your label for the fourth photo`,
              see: `A pointed-arch window over a doorway on a small town church. A good label reads: “Probably Gothic Revival, because of the pointed arch. Look for the date on the cornerstone to check.”`,
            },
          ],
          record: `In your own words: how would you date a building and say how sure you are?`,
          after: `Clues, a range, a doubt. That is how architectural historians write labels every day.`,
        },
      },
      {
        code: {
          title: `Write a label`,
          kind: 'write',
          prompt: `A courthouse has two Ionic columns at its door and thin stone walls over a steel frame. Write a three-to-five sentence label that dates it, gives two clues and admits one doubt.`,
          starter: `This building is old.`,
          tests: [
            { name: `Three to five sentences`, sentences: [3, 5] },
            { name: `Between 35 and 100 words`, words: [35, 100] },
            { name: `Hedges with a word like probably`, uses: `\\b(probably|likely|appears|seems)\\b`, flags: `i` },
            { name: `Names a style or order`, uses: `\\b(Ionic|classical|Neoclassical|revival|Greek)\\b`, flags: `i` },
            { name: `Gives a reason`, uses: `\\b(because|since|clue|suggests|shows)\\b`, flags: `i` },
            { name: `Admits a doubt or a check`, uses: `\\b(but|however|check|confirm|cornerstone|records|unsure|could)\\b`, flags: `i` },
          ],
          hints: [
            `Open with your date and a hedge: “This is probably a classical revival courthouse from the early 1900s.”`,
            `Give two clues, columns and the steel frame, then end by saying how you would check, such as the cornerstone or county records.`,
          ],
          solution: `This is probably a classical revival courthouse from the early 1900s. The Ionic columns copy a Greek look, so they do not date it by themselves. The thin stone over a steel frame is the stronger clue, since it points to after the 1880s. I could be wrong by a few decades, so I would check the cornerstone and county records.`,
          review: `The professor looks for a hedged date, two real clues, the point that revival columns do not date a building, and a way to check.`,
          after: `A range, two clues, a way to check. Put that on a museum wall and nobody could argue.`,
        },
      },
      {
        note: {
          prompt: `Pick a building you pass often. Write its probable style, two clues, how sure you are, and one thing that argues against your guess.`,
          example: `Probably Gothic Revival: pointed windows, steep roof. Against it: the walls look thin, so it may be 1900s.`,
        },
      },
      { pause: `Questions? Style reading is a habit, so ask about any building you have wondered about.` },
      { say: `Next time we take the same thinking underground: following a load from the roof down to the soil.` },
    ],
    recap: [
      `The orders by the capital: Doric is plain, Ionic has scrolls, Corinthian has leaves.`,
      `Round arches and small windows suggest Romanesque. Pointed arches, ribs and flying buttresses suggest Gothic.`,
      `Revival fronts copy old looks on new buildings, so check the structure behind them.`,
      `Say “probably,” give a range, name two clues and say what would change your mind.`,
    ],
    words: [
      { term: `order`, means: `One of the standard column designs: Doric, Ionic or Corinthian.` },
      { term: `capital`, means: `The carved top of a column.` },
      { term: `Romanesque`, means: `A round-arched style with thick walls, about 1000 to 1150.` },
      { term: `Gothic`, means: `A style of pointed arches, ribbed vaults and large windows, from the 1100s.` },
      { term: `flying buttress`, means: `An arched brace that carries a wall’s push to a pier outside.` },
      { term: `revival`, means: `A later style that copies an older one, like a bank with Greek columns.` },
    ],
    homework: {
      deed: `Photograph three buildings and label their style, clues and doubts`,
      how: `1. Take a 20-minute walk on public sidewalks in daylight and pick three buildings. 2. Photograph each from the sidewalk, or find photos online. 3. For each, write its probable style, two clues, how sure you are, and one clue that argues against. 4. Look up each one’s year built with your county’s property records or a local history page. 5. Note where you were right and wrong.`,
      link: `https://smarthistory.org/`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'arch102-6',
    title: `Tracing the load path: from roof to ground`,
    minutes: 14,
    goals: [
      `Trace a load from the roof to the soil and name each element on the way`,
      `Explain how Gothic buttresses let walls become screens of glass`,
      `Estimate the load on a column from the area it carries`,
    ],
    steps: [
      {
        say: `In unit one, you saw that every building carries weight to the ground. Today you will trace that weight step by step, the way an engineer does.`,
        board: {
          title: `The Load Path`,
          lines: [
            `Loads: the weight a building must carry`,
            `Roof, beams, columns, foundation, soil`,
            `Every link must pass the load on`,
            `A break in the chain is a failure`,
          ],
        },
      },
      { say: `There are two kinds of load. Dead load is the building’s own weight. Live load is everything that comes and goes: people, furniture, snow.` },
      {
        say: `Gravity pulls it all down, so picture the load as water poured on the roof. It must run down through the building and into the soil.`,
        board: {
          title: `A simple chain`,
          lines: [
            `Roof covering: rain, snow, its own weight`,
            `Beams or rafters: collect it from the roof`,
            `Columns or walls: carry it down`,
            `Foundation: spreads it over the soil`,
          ],
        },
      },
      { say: `The foundation matters more than it looks. It spreads the load over enough soil that the ground does not sink. Soft soil needs a wider foundation.` },
      {
        check: {
          ask: `A column in a building sits on a floor beam, and no column stands under that beam on the floor below. What is the problem?`,
          replies: [`Nothing, since beams can carry anything`, `The load path is broken, so the beam must be designed to carry it`, `The column must be lighter`, `The roof must be removed`],
          right: 1,
          why: `The load has to reach the ground without a gap. Either line the columns up or design a strong transfer beam to carry the load sideways.`,
        },
      },
      { say: `How much does a column carry? Engineers start with its tributary area: the part of the floor that drains its load into that column.` },
      {
        say: `Here is a simple example. Columns stand 20 feet apart one way and 15 feet the other. Each one carries a bay of 20 times 15, so 300 square feet.`,
        board: {
          title: `Load on a column`,
          lines: [
            `Tributary area = bay length × bay width`,
            `Example bay: 20 ft × 15 ft = 300 sq ft`,
            `Load per level = area × load per sq ft`,
            `Add every level above the column`,
            `A simple estimate, not a design`,
          ],
        },
      },
      {
        solve: {
          title: `A column’s load`,
          prompt: `A column carries a 20 ft by 15 ft bay on each of 4 levels (three floors and the roof). Suppose each level adds 100 pounds per square foot. What total load does the column carry?`,
          answer: 120000,
          unit: `pounds`,
          accept: [`120,000 lb`, `120000 pounds`],
          hints: [
            `First find the area of one bay: 20 × 15.`,
            `One level adds 300 × 100 = 30,000 pounds. Multiply by the 4 levels.`,
          ],
          solution: `Bay area = 20 × 15 = 300 sq ft. One level: 300 × 100 = 30,000 lb. Four levels: 30,000 × 4 = 120,000 lb, or 60 tons. Real design uses code load tables and gets more precise.`,
          after: `Sixty tons on one column. Now you see why foundations are wide.`,
        },
      },
      { say: `Now the Gothic cathedral. Its stone vault pushes outward as well as down, which is the thrust you learned about in lesson one.` },
      {
        say: `The thrust runs along ribs to the piers, then out through flying buttresses to heavy buttress piers outside. The wall carries almost nothing.`,
        board: {
          title: `A Gothic load path`,
          lines: [
            `Vault: weight and outward thrust`,
            `Ribs: gather it to the piers`,
            `Flying buttress: carries thrust out over the aisle`,
            `Buttress pier: heavy, resists the push`,
            `Wall: free to be a screen of glass`,
          ],
        },
      },
      { say: `Chartres Cathedral, rebuilt after a fire in 1194, shows it. Its walls are filled with stained glass because the buttresses do the structural work.` },
      {
        check: {
          ask: `What lets a Gothic cathedral wall be mostly stained glass?`,
          replies: [`Glass is stronger than stone`, `The walls are very thick`, `The vault has no thrust`, `Buttresses carry the vault’s push, so the wall is not holding it`],
          right: 3,
          why: `Ribs and flying buttresses route the weight and thrust to piers. The wall between them is only a screen, so it can be glass.`,
        },
      },
      { say: `Notice what the load path does not need: a thick wall. A frame of posts and beams can carry everything, which is why walls can open up.` },
      { say: `Even a plain gable roof has thrust. Its rafters lean together, and their feet want to spread. A tie beam across the bottom holds them in.` },
      { say: `Let’s test that. Walk over to the demonstration table, where Otto has a small wooden roof frame.` },
      {
        lab: {
          title: `Testing a roof frame`,
          at: 0,
          intro: `Come to the demonstration table. Otto has a model of a gable roof, a few posts, and a pile of sandbags to use as load.`,
          steps: [
            {
              do: `Load the roof without a tie beam`,
              see: `The two rafters lean on each other. As you add sand, the walls bow outward at the bottom and the ridge sags. The rafters are pushing their feet apart.`,
            },
            {
              do: `Add a tie beam across the feet`,
              ask: `With the tie beam in, what carries the sideways push at the bottom?`,
              replies: [`The tie beam, in tension`, `The ridge`, `Nothing, the push is gone`],
              right: 0,
              why: `The tie beam is pulled as the rafters try to spread. Wood is good in tension, so it does the job and the walls stay straight.`,
            },
            {
              do: `Remove the middle post under a floor beam`,
              ask: `What happens to a floor beam when you take away its middle support?`,
              replies: [`It sags, because the span has doubled`, `It gets stronger`, `Nothing changes`],
              right: 0,
              why: `A longer span bends more and carries less. Beams are stronger with supports closer together.`,
            },
            {
              do: `Restore the post and watch the load path`,
              see: `Sand on the roof, now carried by rafters to walls to posts to the base. Every link passes it down. Remove any one and the chain fails.`,
            },
          ],
          record: `In your own words: trace the path a snowflake’s weight takes from a roof to the ground.`,
          after: `Roof, tie, wall, post, base. Say it until you can sketch it in your sleep.`,
        },
      },
      {
        solve: {
          title: `Your turn: a column’s load`,
          prompt: `A column carries a bay 16 ft by 25 ft on each of 3 levels. Suppose each level adds 80 pounds per square foot. What total load, in pounds?`,
          answer: 96000,
          unit: `pounds`,
          accept: [`96,000 lb`, `96000 pounds`],
          hints: [
            `Area of one bay: 16 × 25 = 400 sq ft.`,
            `One level: 400 × 80 = 32,000 pounds. Then multiply by 3.`,
          ],
          solution: `Bay area = 16 × 25 = 400 sq ft. One level: 400 × 80 = 32,000 lb. Three levels: 32,000 × 3 = 96,000 lb.`,
          after: `That is the method. The numbers change on every job, but the path is always the same.`,
        },
      },
      {
        note: {
          prompt: `Pick a building you know. In your own words, trace one load, from its roof to the ground, naming every element.`,
          example: `Rain and shingles, then rafters, then the outer wall, then the foundation, then the soil.`,
        },
      },
      { pause: `Questions? The load path is the single most useful idea in structures, so ask until it is clear.` },
    ],
    recap: [
      `Dead load is the building’s own weight, and live load is people, furniture and snow.`,
      `A load must reach the soil through an unbroken chain of roof, beams, columns and foundation.`,
      `A column’s load is the area it carries times the load per square foot, added up over every level.`,
      `Gothic buttresses carry the vault’s thrust, freeing walls to be glass.`,
    ],
    words: [
      { term: `dead load`, means: `The weight of the building itself.` },
      { term: `live load`, means: `The weight of people, furniture and snow.` },
      { term: `load path`, means: `The chain of parts that carries a load to the ground.` },
      { term: `tributary area`, means: `The part of a floor whose weight goes to one column.` },
      { term: `tie beam`, means: `A beam across the feet of a roof, held in tension to stop it spreading.` },
      { term: `foundation`, means: `The part of a building that spreads its load over the soil.` },
    ],
    homework: {
      deed: `Trace the load path of a small structure near you and draw it`,
      how: `1. Pick something you can see safely from the ground: a porch, a shed, a bus shelter or a bridge. 2. Sketch it from the side. 3. Draw arrows from the top down, naming each element the load passes through. 4. Mark where you think a load path might be weakest and why. 5. Do not climb on it or test it. Keep your sketch as your record.`,
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'arch102-7',
    title: `Reading climate: what a traditional house teaches`,
    minutes: 13,
    goals: [
      `Analyze a traditional building by its place, its form and its material`,
      `Explain why an overhang helps a south-facing window in the northern U.S.`,
      `Tell a house that copies a tradition’s logic from one that copies only its look`,
    ],
    steps: [
      {
        say: `In lesson two, you met climate and tradition. Today we practice using them: we will analyze a house the way a designer does before drawing anything.`,
        board: {
          title: `Reading a House for Climate`,
          lines: [
            `Place: the climate and the sun`,
            `Form: shape, orientation, openings, roof`,
            `Material: heavy or light`,
            `Then ask: what problem did each answer?`,
          ],
        },
      },
      { say: `Always start with place. What are the winters and summers like? Is the air dry or damp? Where does the sun stand in the sky?` },
      {
        say: `Here is a rule for the northern hemisphere, which includes the U.S. The sun is lower in winter and higher in summer, and it stays in the south.`,
        board: {
          title: `Sun in the northern U.S.`,
          lines: [
            `Winter sun: low in the south sky`,
            `Summer sun: high, almost overhead at noon`,
            `South windows: winter heat, summer glare`,
            `A roof overhang blocks high sun, admits low sun`,
          ],
        },
      },
      { say: `So a south window with an overhang is a clever machine. In summer the overhang shades it. In winter the low sun shines under it and warms the room.` },
      {
        check: {
          ask: `In the northern U.S., why put an overhang over a south-facing window?`,
          replies: [`It blocks the high summer sun and lets in the low winter sun`, `It blocks the winter sun`, `It keeps the north wind out`, `It makes the window stronger`],
          right: 0,
          why: `The summer sun is high, so a deep overhang shades the glass. The winter sun is low and slips beneath it. One simple shape handles both seasons.`,
        },
      },
      { say: `Now form. Look at the shape of the house, which way it faces, how big its windows are and what the roof does with rain, snow and sun.` },
      {
        say: `Take the dogtrot house of the American South. Two rooms stand apart under one roof, with an open, covered passage between them.`,
        board: {
          title: `Dogtrot house`,
          lines: [
            `Two rooms with an open breezeway between them`,
            `One roof shades both, and the passage`,
            `Breeze funnels through; people live in the passage`,
            `Raised on piers to stay dry and catch air`,
          ],
        },
      },
      { say: `A dogtrot is a hot, humid answer. Wind passes between the rooms, the roof shades everything, and the passage is a shaded room for summer afternoons.` },
      {
        say: `Another answer is the wind catcher of Iran and nearby lands: a tall tower that catches breezes and sends them down into the house.`,
        board: {
          title: `Wind catcher`,
          lines: [
            `A tall tower with openings at the top`,
            `Catches wind and pulls it down into the rooms`,
            `Often paired with a pool or cool cellar below`,
            `A hot, dry climate’s answer: moving cool air`,
          ],
        },
      },
      {
        check: {
          ask: `A house has two rooms, an open breezeway between them, a broad roof and a raised floor. Which climate is it for?`,
          replies: [`Cold and snowy`, `Hot and humid`, `Hot and dry desert`, `Cold and windy`],
          right: 1,
          why: `A raised floor, shade and a breezeway are all ways to keep cool and dry in heat and humidity. Cold climates close up and hold heat.`,
        },
      },
      { say: `Last, material. Thick, heavy walls store heat, which suits places with big daily swings. Light walls suit places where nights stay warm.` },
      {
        solve: {
          title: `A thick wall’s effect`,
          prompt: `Suppose the air outside swings 38 degrees between day and night, but the room inside an adobe house swings only 8 degrees. By what percent did the thick walls cut the swing? Round to a whole number.`,
          answer: 79,
          tolerance: 1,
          unit: `percent`,
          hints: [
            `The swing was reduced by 38 − 8 degrees.`,
            `Divide that reduction by the original 38 and multiply by 100.`,
          ],
          solution: `38 − 8 = 30 degrees less. 30 ÷ 38 = 0.789, so about 79 percent. These numbers are an example, but real thick-walled rooms do even out the day’s swings.`,
          after: `That is thermal mass at work: not a machine, just a heavy wall.`,
        },
      },
      { say: `Now the big mistake. Many new houses copy a tradition’s look but not its logic. A thin stucco wall painted tan is not an adobe house.` },
      { say: `The test is simple. For each feature, ask what problem it solves. If the answer is “nothing, it just looks nice,” it is decoration, not tradition.` },
      { say: `Head to the pin-up wall. Imani has pinned some floor plans and photographs from different climates. Match each to its logic.` },
      {
        lab: {
          title: `Matching features to problems`,
          at: 2,
          intro: `At the pin-up wall, Imani has pinned four houses. For each feature, say what problem it answers and whether it fits.`,
          steps: [
            {
              do: `Read the first house: a deep porch on the south`,
              ask: `A house in Tennessee has a deep porch on its south side. What does it do?`,
              replies: [`Shades the south wall from the high summer sun`, `Blocks the winter wind`, `Nothing, it is decoration`],
              right: 0,
              why: `A deep south porch shades the wall and windows from the high summer sun, and people can sit outside in the shade.`,
            },
            {
              do: `Read the second house: a “pueblo style” house`,
              ask: `A new house copies the look of an adobe pueblo but has thin wood-framed walls. Does it copy the tradition’s logic?`,
              replies: [`Yes, since it looks the same`, `No, thin walls do not store heat the way thick adobe does`, `Yes, any tan wall works`],
              right: 1,
              why: `The thick adobe walls did the work by storing heat. A thin wall copied only the look, so the house needs heating and cooling machines.`,
            },
            {
              do: `Read the third house: tiny north windows`,
              ask: `A house in Minnesota has big windows on the south and small ones on the north. Why?`,
              replies: [`To catch winter sun and lose less heat on the cold north side`, `To block the south sun`, `So no one can see in`],
              right: 0,
              why: `Big south windows gather low winter sun. Small north windows lose less heat, since the north side never gets direct sun in winter.`,
            },
            {
              do: `Write your own match`,
              see: `A good note reads: “Thick walls, small deep windows: they store heat and block sun, an answer to hot, dry climates with cool nights.”`,
            },
          ],
          record: `In your own words: how do you tell a house that copies a tradition’s logic from one that copies only its look?`,
          after: `Features that solve problems are tradition. Features that only look the part are costume.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why does a good designer study traditional houses before drawing a new one?`,
          look: [`climate`, `tested`, `logic`, `generations`],
          model: `Traditional houses were tested by climate over many generations, so what survived mostly works. Studying them teaches the logic, such as shade, mass or breezes, which a designer can reuse with new materials.`,
        },
      },
      { pause: `Questions? If you have a home climate you want to analyze, ask now.` },
    ],
    recap: [
      `Read a house in three steps: place, form, material. Then ask what problem each feature answers.`,
      `In the northern U.S., an overhang blocks high summer sun and admits low winter sun on a south window.`,
      `Dogtrot houses and wind catchers are climate machines: shade, breeze and moving air.`,
      `Copy a tradition’s logic, not its look. A thin “adobe-style” wall does not store heat.`,
    ],
    words: [
      { term: `thermal mass`, means: `Heavy material that stores heat and evens out temperature swings.` },
      { term: `overhang`, means: `A roof edge that sticks out to shade a wall or window.` },
      { term: `orientation`, means: `Which way a building and its windows face.` },
      { term: `breezeway`, means: `An open, covered passage that lets air move through a house.` },
      { term: `wind catcher`, means: `A tall tower that catches wind and sends it into a building.` },
    ],
    homework: {
      deed: `Analyze your own home’s climate features on one page`,
      how: `1. Walk around your home or building in daylight. 2. Draw a simple plan and mark north with a phone compass. 3. List five features (windows, roof edge, trees, walls, porch) and say what climate problem each solves or fails to solve. 4. Note which windows get summer and winter sun. 5. Suggest one low-cost change, such as a shade or a curtain. Keep the page.`,
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'arch102-8',
    title: `One page on one building: plan, section, parti`,
    minutes: 14,
    goals: [
      `Read a plan scale and turn a measurement on paper into feet`,
      `Answer the five questions about a building in one organized page`,
      `Check an analysis against the drawings for claims the evidence cannot support`,
    ],
    steps: [
      {
        say: `The last practice lesson puts the unit together. You will analyze one building on one page, with a drawing, a parti and honest claims.`,
        board: {
          title: `The One-Page Analysis`,
          lines: [
            `A parti sketch at the top`,
            `A plan or section with a scale`,
            `Five questions, one line each`,
            `Every claim points to something you can see`,
          ],
        },
      },
      { say: `Our building is Villa Savoye, a house outside Paris designed by Le Corbusier and built between 1928 and 1931. You met it in unit one.` },
      { say: `First, drawings need a scale. An architect’s scale says how many inches on paper equal how many feet in the building.` },
      {
        say: `At quarter inch scale, each quarter inch on paper is one foot of building. A wall that measures 7 and a half inches on paper is 30 feet long.`,
        board: {
          title: `Reading scale`,
          lines: [
            `1/4 in = 1 ft: multiply paper inches by 4`,
            `1/8 in = 1 ft: multiply paper inches by 8`,
            `Example: 7.5 in at 1/4 scale = 30 ft`,
            `Always read the scale printed on the sheet`,
          ],
        },
      },
      {
        solve: {
          title: `Reading a plan at 1/8 scale`,
          prompt: `On a plan drawn at 1/8 inch to the foot, a living room measures 5.75 inches long. How long is the real room, in feet?`,
          answer: 46,
          unit: `feet`,
          hints: [
            `At 1/8 inch per foot, each paper inch is 8 feet.`,
            `Multiply 5.75 by 8.`,
          ],
          solution: `One paper inch is 8 feet at this scale. 5.75 × 8 = 46 feet. Check by dividing back: 46 ÷ 8 = 5.75 inches.`,
          after: `Forty-six feet. And you can always check by working backward.`,
        },
      },
      { say: `Now the five questions. Let’s run them on Villa Savoye. Start with the parti: a simple white box lifted on thin columns above a green lawn.` },
      {
        say: `Structure: a concrete frame, with slender columns called pilotis lifting the house. Movement: a gentle ramp rises through it to a roof terrace.`,
        board: {
          title: `Villa Savoye, 1928–31`,
          lines: [
            `Parti: a white box lifted on thin columns`,
            `Structure: concrete frame, pilotis`,
            `Movement: a central ramp up to the roof terrace`,
            `Light: ribbon windows; a sunlit roof terrace`,
            `Problem: a modern country house for a family`,
          ],
        },
      },
      {
        check: {
          ask: `Villa Savoye is lifted on thin columns. Which of Le Corbusier’s five points is that?`,
          replies: [`The roof garden`, `The free facade`, `Pilotis`, `The ribbon window`],
          right: 2,
          why: `Pilotis are the slender columns that lift a building off the ground. They were the first of his five points.`,
        },
      },
      { say: `Light: long horizontal ribbon windows wrap the walls, and the roof terrace is open to the sky. Problem: a weekend country house for a wealthy family.` },
      { say: `Notice how plain that parti is. If you cannot say it in one sentence, you have not found it yet. Keep looking until it fits on a napkin.` },
      { say: `Now the part many students skip: checking. Every sentence in your analysis should point to something on the drawing or in a source.` },
      {
        say: `Watch out for four mistakes. Claims you cannot see, words like “best” or “first,” guessed dates, and a parti that is really a list.`,
        board: {
          title: `Four checks on your page`,
          lines: [
            `Can I point to this on the drawing?`,
            `Does “first” or “best” have a source?`,
            `Is the date from a source, not memory?`,
            `Could my parti be drawn in three lines?`,
          ],
        },
      },
      {
        check: {
          ask: `A student writes, “Villa Savoye is the most important house of the twentieth century.” What is the best fix?`,
          replies: [`Leave it, since it is famous`, `Make it louder`, `Delete the sentence, or say who calls it important and why`, `Add a date`],
          right: 2,
          why: `“Most important” is an opinion with no evidence. Either remove it or credit a source and the reason, such as its influence on later design.`,
        },
      },
      { say: `A good analysis also admits what it does not know. “I could not find the architect’s intent” is a better line than a confident guess.` },
      { say: `Sit at the drafting tables. You will sketch a parti and a section, then run the four checks on a short analysis.` },
      {
        lab: {
          title: `Analyze Villa Savoye on trace`,
          at: 1,
          intro: `Sit at the drafting tables. Roll out trace and a soft pencil. We will sketch Villa Savoye’s parti and check one analysis.`,
          steps: [
            {
              do: `Sketch the parti`,
              ask: `Which sketch is the parti?`,
              replies: [`A box on stilts above a lawn`, `A circle behind a porch`, `A cross-shaped plan`],
              right: 0,
              why: `The big idea is a simple box lifted on thin columns, so the lawn flows beneath it. A circle behind a porch is the Pantheon’s idea.`,
            },
            {
              do: `Draw the ramp in section`,
              see: `A long, gentle ramp climbs up the middle of the house, from the entrance hall to the roof terrace. Walking it is the way you experience the building.`,
            },
            {
              do: `Check this claim: “the house was built in 1950”`,
              ask: `The museum guidebook says 1928 to 1931. What do you do with the claim?`,
              replies: [`Keep it, I remember 1950`, `Correct it to 1928–31, citing the guidebook or another book`, `Take out all dates`],
              right: 1,
              why: `A date should come from a source you can name, not from memory. Fix it and note where you read it.`,
            },
            {
              do: `Mark each sentence with its evidence`,
              see: `You draw a small dot beside every claim that points to something on your drawing or a source. Claims with no dot get a second look.`,
            },
          ],
          record: `In your own words: how does a one-page analysis stay honest?`,
          after: `Every claim has a pointer. That discipline is what separates an analysis from an opinion.`,
        },
      },
      {
        code: {
          title: `Write the analysis`,
          kind: 'write',
          prompt: `Write a short analysis of Villa Savoye: its parti, its structure, how you move through it and its light, in five to seven sentences. Use at least one scale or number from this lesson.`,
          starter: `Villa Savoye is a famous house.`,
          tests: [
            { name: `Five to seven sentences`, sentences: [5, 7] },
            { name: `Between 60 and 150 words`, words: [60, 150] },
            { name: `Names the parti idea`, uses: `\\b(parti|box|lifted|raised)\\b`, flags: `i` },
            { name: `Names the structure`, uses: `\\b(pilotis|columns|concrete|frame)\\b`, flags: `i` },
            { name: `Describes movement`, uses: `\\b(ramp|stair|walk|climb|rises)\\b`, flags: `i` },
            { name: `Describes light`, uses: `\\b(light|window|windows|terrace|sun)\\b`, flags: `i` },
            { name: `Uses a date or number`, uses: `\\d` },
          ],
          hints: [
            `Open with the parti in one sentence: a white box lifted on thin columns.`,
            `Then take structure, movement and light in turn, one sentence each, and give the dates 1928 to 1931.`,
          ],
          solution: `The parti of Villa Savoye is a white box lifted above the lawn. A concrete frame with slender pilotis carries it, so the ground floor can be almost open. You move through the house on a gentle ramp that climbs the middle to a roof terrace. Ribbon windows wrap the walls and bring in long bands of daylight, and the terrace opens to the sky. Le Corbusier designed it for a family and it was built between 1928 and 1931.`,
          review: `The professor looks for a clear parti, structure, movement and light, each tied to something visible, and no unsourced superlatives.`,
          after: `One page, five questions, honest claims. You can do this for any building you meet.`,
        },
      },
      {
        note: {
          prompt: `Pick a building you know well. Write its parti in one sentence, then one fact about its structure and one about its light.`,
          example: `A long hall with a bright glass roof. Structure: a steel truss. Light: from above, so the middle is brightest.`,
        },
      },
      { pause: `Questions? Next unit, we leave practice and see how professionals use all this at work.` },
    ],
    recap: [
      `At 1/4 scale multiply paper inches by 4, and at 1/8 scale by 8, to get feet.`,
      `Answer the five questions in one page: parti, structure, movement, light and problem.`,
      `Check every claim: can you point to it, is the date sourced, is “best” or “first” supported?`,
      `Villa Savoye’s parti is a white box lifted on pilotis, with a ramp to a roof terrace.`,
    ],
    words: [
      { term: `scale`, means: `The ratio between a drawing and the real building.` },
      { term: `section`, means: `A drawing of a building cut through, as if sliced open.` },
      { term: `pilotis`, means: `Slender columns that lift a building off the ground.` },
      { term: `ribbon window`, means: `A long, horizontal band of windows.` },
      { term: `claim`, means: `A statement in an analysis that needs evidence.` },
    ],
    homework: {
      deed: `Write a one-page analysis of a building you can visit or see online`,
      how: `1. Pick a building you can walk past or find good photos of. 2. Sketch its parti in three lines. 3. Write one line for each of the five questions. 4. Add one real number: a date from a source or a size you measure by pacing. 5. Mark each claim with how you know it, and cut any you cannot back up. Keep the page.`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'arch102-9',
    title: `The job: a precedent study for a client`,
    minutes: 13,
    goals: [
      `Choose three precedents for a client’s real problem and say what each teaches`,
      `Put them in a comparison table with sources and fair, same-scale drawings`,
      `Write a short email that gives a recommendation, not just a list`,
    ],
    steps: [
      {
        say: `Unit three is the job. You are an intern at a small firm. The partner, Ms. Okoye, hands you a client’s problem, and history is how you start.`,
        board: {
          title: `The Precedent Study`,
          lines: [
            `Precedent: a past building that solved a similar problem`,
            `Pick for the client’s question, not for fame`,
            `Compare like with like: same scale, same drawing`,
            `Cite sources, and end with a recommendation`,
          ],
        },
      },
      { say: `The case: a town wants a new library branch with one calm reading room for sixty people, lit by daylight. Ms. Okoye wants three precedents by Friday.` },
      { say: `A precedent is a building that faced a similar problem before you. Architects have always borrowed ideas this way. The skill is choosing well.` },
      {
        say: `Choose by the question. Do not pick the most famous buildings. Ask: what does this client need? Calm, daylight, and room for sixty readers.`,
        board: {
          title: `Choosing precedents`,
          lines: [
            `Start from the client’s need: calm, daylight, sixty seats`,
            `Fame is not a reason`,
            `Pick three that answer differently`,
            `Say what each one teaches`,
          ],
        },
      },
      {
        say: `Three good candidates: the Pantheon, a great room lit from above; Labrouste’s library in Paris, about 1850; Asplund’s in Stockholm, 1928.`,
        board: {
          title: `Three candidates`,
          lines: [
            `Pantheon, Rome, c. AD 126: one room, light from above`,
            `Bibliothèque Sainte-Geneviève, Paris, c. 1850: iron arches`,
            `Stockholm Public Library, 1928: a round reading hall`,
            `Each answers “a calm room, lit by day”`,
          ],
        },
      },
      {
        check: {
          ask: `The client wants a calm, daylit reading room. Which is the best way to pick precedents?`,
          replies: [`Choose the three most famous buildings`, `Choose buildings that answered a similar problem, even if less famous`, `Choose the three largest buildings`, `Choose the newest buildings only`],
          right: 1,
          why: `A precedent earns its place by how closely it answers your problem. Fame and size do not tell you what a building can teach the client.`,
        },
      },
      {
        say: `Now record what you find. Real firms use a spreadsheet, such as Excel or Google Sheets. One row per building, one column per question.`,
        board: {
          title: `The comparison table`,
          lines: [
            `Columns: building, architect, date, place`,
            `The idea (parti) in one line`,
            `How light enters, how it is built`,
            `What it teaches us, and the source`,
          ],
        },
      },
      { say: `Where do you look? A university or public library, books on the architects, the Library of Congress’s free building records, and museum sites.` },
      { say: `Drawings need care. If you compare one plan at a small scale with another at a large one, the big one looks bigger even when it is not.` },
      {
        check: {
          ask: `You pin up the Pantheon plan at one scale and a library plan at a smaller scale. What is the problem?`,
          replies: [`Nothing, plans are always comparable`, `The sizes will mislead, so redraw both at one scale`, `Plans should never be compared`, `The library is bad`],
          right: 1,
          why: `Different scales distort how big the rooms look. Compare drawings of the same kind, such as plans, at one scale, and print the scale on each.`,
        },
      },
      {
        say: `Pictures raise a legal point. Most photos and drawings belong to someone. Credit every image and check its license before client work.`,
        board: {
          title: `Images and credit`,
          lines: [
            `Most images belong to someone`,
            `Print a credit line under each one`,
            `Check the license before using it`,
            `Not sure? Link to it, or ask permission`,
          ],
        },
      },
      { say: `A site like Wikimedia Commons lists each image’s license. If you cannot tell who owns a picture, link to it instead of copying it, or ask permission.` },
      { say: `Now Ms. Okoye does not want a list. She wants a recommendation: which idea fits this client, and why? Say it in a short email.` },
      { say: `Let’s pin up your three precedents. Walk to the wall and sort out what makes a fair board.` },
      {
        lab: {
          title: `Pin up a fair precedent board`,
          at: 2,
          intro: `Go to the pin-up wall. Imani has laid out three precedents on one board. Check that it compares fairly.`,
          steps: [
            {
              do: `Check the drawings`,
              ask: `Plan of the Pantheon at 1:200 and of Stockholm’s library at 1:500. What do you do?`,
              replies: [`Leave them, since they are nearly alike`, `Redraw both at one scale and label it`, `Remove the plans`],
              right: 1,
              why: `Fair comparison needs one scale. Label each drawing with its scale so a reader can trust the sizes.`,
            },
            {
              do: `Check the captions`,
              ask: `A photo has no credit line. What do you add?`,
              replies: [`Nothing, since it is only a draft`, `The photographer or source and the license`, `A bigger frame`],
              right: 1,
              why: `Every image needs a credit and a license note. A draft is exactly when to build the habit.`,
            },
            {
              do: `Read the “what it teaches” column`,
              see: `One row says “beautiful.” You change it to “a single daylight source overhead keeps the room calm and lets everyone see the whole space.” That is a lesson, not an opinion.`,
            },
            {
              do: `Write the recommendation line`,
              see: `A strong line reads: “I recommend a single high daylight source, as at Stockholm, because it suits sixty readers and avoids glare on desks.”`,
            },
          ],
          record: `In your own words: what makes a precedent table useful to a client?`,
          after: `A fair board and a clear recommendation. That is a day’s work at a real firm.`,
        },
      },
      {
        solve: {
          title: `Seats in the reading room`,
          prompt: `Suppose the board budgets 30 square feet per reader, including tables and aisles. A proposed reading room is 45 ft by 40 ft. How many readers fit?`,
          answer: 60,
          unit: `readers`,
          hints: [
            `First find the room’s area: 45 × 40.`,
            `Divide that area by 30 square feet per reader.`,
          ],
          solution: `Area = 45 × 40 = 1,800 sq ft. Readers = 1,800 ÷ 30 = 60. That meets the client’s goal of sixty with no room to spare, which is worth saying in your email.`,
          after: `Exactly sixty. Say so in the email, with the assumption you used.`,
        },
      },
      {
        code: {
          title: `Write the email to Ms. Okoye`,
          kind: 'write',
          prompt: `Write a short email to Ms. Okoye that names the three precedents (the Pantheon, Labrouste’s library and Asplund’s library), says what they teach about daylight, and recommends one idea.`,
          starter: `Hi,`,
          tests: [
            { name: `Five to nine sentences`, sentences: [5, 9] },
            { name: `Between 70 and 170 words`, words: [70, 170] },
            { name: `Names at least three of the precedents`, count: `(Pantheon|Labrouste|Sainte-Genevi|Asplund|Stockholm)`, min: 3 },
            { name: `Talks about light`, uses: `\\b(light|daylight|oculus|windows|glare)\\b`, flags: `i` },
            { name: `Makes a recommendation`, uses: `\\b(recommend|suggest|propose)\\b`, flags: `i` },
            { name: `Gives a reason`, uses: `\\b(because|since|so that)\\b`, flags: `i` },
          ],
          hints: [
            `Open with a greeting and one line saying you chose three precedents for a calm, daylit reading room.`,
            `Give one sentence per precedent on light, then say “I recommend…” with a reason, and offer the table.`,
          ],
          solution: `Hi Ms. Okoye, I looked at three precedents for the Hartwell reading room. The Pantheon is one great room lit by a single opening overhead. Labrouste’s library in Paris uses tall arched windows and iron arches to light a long hall. Asplund’s library in Stockholm has a round hall with a band of high windows. I recommend the Stockholm idea of high daylight, because it keeps the room calm and avoids glare on desks. I have a comparison table with sources and same-scale plans ready for you. Thanks, Sam`,
          review: `The professor looks for all three precedents, what each teaches about light, a clear recommendation with a reason, and a polite, short email an employer would send.`,
          after: `Short, specific, and it recommends. That email would earn a nod from any partner.`,
        },
      },
      {
        note: {
          prompt: `Think of a problem you face, like a quiet place to study. Name two places that solve it well and what each teaches.`,
          example: `The library’s corner nook: far from the door. The coffee shop: warm light. I would take the quiet and the light.`,
        },
      },
      { pause: `Questions? Precedent studies are the first job most interns get, so ask about anything in the process.` },
    ],
    recap: [
      `A precedent is a past building that faced a similar problem. Choose by the client’s question, not by fame.`,
      `Record each one in a table: idea, light, structure, what it teaches and the source.`,
      `Compare drawings at one scale, and credit every image and check its license.`,
      `End with a recommendation and a reason, in a short email.`,
    ],
    words: [
      { term: `precedent`, means: `An earlier building or example that solved a similar problem.` },
      { term: `comparison table`, means: `A grid with one row per example and one column per question.` },
      { term: `license`, means: `The permission that says how an image or text may be used.` },
      { term: `recommendation`, means: `Advice that picks an option and says why.` },
      { term: `daylighting`, means: `Designing so natural light does the work of lighting a room.` },
    ],
    homework: {
      deed: `Build a three-building precedent table for a room you would like`,
      how: `1. Pick a room you would like to improve, such as a study nook or a reading corner. 2. Find three buildings or rooms that solve it well, in books, your library, or the Library of Congress’s free building records. 3. Make a table in a spreadsheet: idea, light, what it teaches, source. 4. Credit each image and note its license. 5. Write three sentences recommending one idea and why. Save the file.`,
      link: `https://www.loc.gov/collections/historic-american-buildings-landscapes-and-engineering-records/`,
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'arch102-10',
    title: `Historic buildings: the survey and the Standards`,
    minutes: 14,
    goals: [
      `Explain what makes a building historically significant and what integrity means`,
      `Apply the Secretary of the Interior’s Standards to a window question`,
      `Write a plain-language recommendation to an owner`,
    ],
    steps: [
      {
        say: `Many architects work on old buildings. Today’s case: Mr. Delgado owns a 1925 brick storefront and wants to replace its wooden windows.`,
        board: {
          title: `Working on Old Buildings`,
          lines: [
            `Significance: why the building matters`,
            `Integrity: does it still look as it did?`,
            `The Standards: rules for sensitive change`,
            `A survey records what is there before anyone touches it`,
          ],
        },
      },
      { say: `In the U.S., the National Register of Historic Places is the official list of places worth saving. The National Park Service keeps it.` },
      { say: `Listing is mostly an honor. By itself, it does not forbid a private owner from changing a building paid for with his own money.` },
      { say: `Local rules are different. A city’s historic district can require approval before windows change. Always check what applies, starting with your city.` },
      {
        say: `Two tests decide what a historic building is. Significance asks why it matters: events, people, design or what it can teach us.`,
        board: {
          title: `Significance and integrity`,
          lines: [
            `Significance: linked to events, people, design, or information`,
            `Integrity: it still looks and feels like its time`,
            `Look at location, design, materials, workmanship`,
            `Lose too much and the building loses its story`,
          ],
        },
      },
      { say: `Integrity asks whether enough survives to tell the story. A 1925 storefront with its original windows has more than one with plastic ones.` },
      {
        say: `The Secretary of the Interior’s Standards for Rehabilitation are ten principles for changing old buildings. These matter most for windows.`,
        board: {
          title: `Ideas in the Standards`,
          lines: [
            `Keep the features that give the building its character`,
            `Repair deteriorated features rather than replace them`,
            `If replacing, match in design, color and material`,
            `New work should be distinguishable but compatible`,
            `Changes should be reversible where possible`,
          ],
        },
      },
      {
        check: {
          ask: `A wooden window is deteriorating but the frame is sound. What do the Standards favor?`,
          replies: [`Repair it`, `Replace it with vinyl`, `Brick it up`, `Paint over it only`],
          right: 0,
          why: `The Standards say to repair deteriorated historic features rather than replace them. Replacement is for what is beyond repair, and it should match the original.`,
        },
      },
      {
        say: `Before anyone touches the building, you record it. That is a survey. For Mr. Delgado, you count and photograph every window and rate each one.`,
        board: {
          title: `A window survey`,
          lines: [
            `Number every window and photograph it`,
            `Rate: sound, repairable, or beyond repair`,
            `Note what you could not see`,
            `Count the results before you advise`,
          ],
        },
      },
      {
        check: {
          ask: `Mr. Delgado’s building is listed on the National Register. Does listing alone stop him from replacing his windows with his own money?`,
          replies: [`Yes, federal law forbids all changes`, `Not by itself, but local district rules or tax-credit terms may limit it`, `Yes, only the Park Service may change them`, `No rules ever apply to old buildings`],
          right: 1,
          why: `Federal listing is mainly an honor. Local historic district rules, or the terms of a tax credit, are what can actually limit changes. Check both.`,
        },
      },
      { say: `The Historic American Buildings Survey, begun in 1933, recorded the country’s buildings in photographs, measured drawings and history, free online.` },
      { say: `Money matters too. In the U.S., a federal tax credit of 20 percent can apply to rehabilitating certified historic buildings that earn income.` },
      { say: `To qualify, work must follow the Standards, and the owner starts with the State Historic Preservation Office. Never promise it; tell him to ask.` },
      { say: `One safety point. Paint from before 1978 may contain lead. Sanding old windows spreads dust, so use certified lead-safe workers, not weekend DIY.` },
      {
        lab: {
          title: `Survey the storefront windows`,
          at: 2,
          intro: `Walk to the pin-up wall. Imani has pinned photos of Mr. Delgado’s twenty-four windows. Rate each one the way a surveyor would.`,
          steps: [
            {
              do: `Rate the first window`,
              ask: `A window has peeling paint and a loose sash but a solid frame. What condition?`,
              replies: [`Repairable`, `Beyond repair`, `Not historic`],
              right: 0,
              why: `Peeling paint and a loose sash are routine wear. Wood is easy to repair, so this window is a candidate for repair, not replacement.`,
            },
            {
              do: `Rate the second window`,
              ask: `The sill is rotted through and the frame crumbles when touched. What condition?`,
              replies: [`Repairable with paint`, `Beyond repair, so replace to match`, `Perfect`],
              right: 1,
              why: `When the wood itself is gone, repair is not practical. Then the Standards say to replace it with one matching the original in design and material.`,
            },
            {
              do: `Write what you cannot judge`,
              see: `You note “interior side not viewed” on three windows. A good survey says what it did not see, so no one reads more into it than it holds.`,
            },
            {
              do: `Tally the results`,
              see: `Six windows are beyond repair and eighteen are repairable. That count will anchor your recommendation.`,
            },
          ],
          record: `In your own words: why record the building before recommending changes?`,
          after: `Count first, advise second. That is how a survey earns an owner’s trust.`,
        },
      },
      {
        solve: {
          title: `Share of repairable windows`,
          prompt: `Of 24 windows, 6 are beyond repair and the rest are repairable. What percent are repairable?`,
          answer: 75,
          unit: `percent`,
          hints: [
            `Repairable windows = 24 − 6.`,
            `Divide that by 24 and multiply by 100.`,
          ],
          solution: `24 − 6 = 18 repairable. 18 ÷ 24 = 0.75, which is 75 percent. Three quarters can be saved.`,
          after: `Seventy-five percent. A number like that persuades an owner better than an opinion.`,
        },
      },
      {
        code: {
          title: `Write to Mr. Delgado`,
          kind: 'write',
          prompt: `Write a short, plain email to Mr. Delgado. Say that 18 of 24 windows can be repaired, recommend repairing them, replace only the 6 beyond repair with matching ones, and say to contact the State Historic Preservation Office.`,
          starter: `Dear Mr. Delgado,`,
          tests: [
            { name: `Five to nine sentences`, sentences: [5, 9] },
            { name: `Between 70 and 170 words`, words: [70, 170] },
            { name: `Gives the count`, uses: `\\b18\\b` },
            { name: `Recommends repair`, uses: `\\brepair`, flags: `i` },
            { name: `Mentions matching replacements`, uses: `\\b(match|matching)\\b`, flags: `i` },
            { name: `Points to the preservation office`, uses: `(Historic Preservation Office|SHPO|preservation office)`, flags: `i` },
            { name: `Warns about lead paint`, uses: `\\blead\\b`, flags: `i` },
          ],
          hints: [
            `Open with the survey result: 18 of the 24 windows can be repaired and 6 cannot.`,
            `Recommend repair, matching replacements for the six, a lead-safe contractor, and a call to the State Historic Preservation Office.`,
          ],
          solution: `Dear Mr. Delgado, thank you for letting us survey your storefront. We found that 18 of the 24 windows can be repaired and 6 are beyond repair. I recommend repairing the 18, because the original wood windows are a big part of what gives the building its character. For the 6 that cannot be saved, we would make matching replacements in wood. Because the building is from 1925, the old paint may contain lead, so please use a lead-safe contractor. I also suggest contacting the State Historic Preservation Office about any approvals or tax credits. Best regards, Sam`,
          review: `The professor looks for the survey count, a clear recommendation with a reason, matching replacements only where needed, the lead warning and a pointer to the preservation office, in plain words.`,
          after: `Clear, honest and kind. An owner can act on that email.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why do the Standards favor repairing old windows instead of replacing them?`,
          look: [`character`, `original`, `material`, `history`],
          model: `Original windows are part of what gives a historic building its character and its story. Repairing keeps the original material and craftsmanship, while replacing it with a modern copy loses them.`,
        },
      },
      { pause: `Questions? Preservation has its own rules and vocabulary, so ask about anything unclear.` },
    ],
    recap: [
      `Significance asks why a building matters, and integrity asks whether it still looks and feels like it did.`,
      `The Standards favor keeping character-defining features and repairing before replacing.`,
      `A survey counts and rates what is there before anyone recommends a change, and notes what it could not see.`,
      `Ask your State Historic Preservation Office about approvals and tax credits, and use lead-safe workers in pre-1978 buildings.`,
    ],
    words: [
      { term: `significance`, means: `The reasons a place matters in history, design or culture.` },
      { term: `integrity`, means: `How much of a building’s original look and materials survive.` },
      { term: `rehabilitation`, means: `Repairing and adapting an old building for use while keeping its character.` },
      { term: `survey`, means: `A careful record of what exists, made before changes.` },
      { term: `SHPO`, means: `A State Historic Preservation Office, which helps with approvals and credits.` },
    ],
    homework: {
      deed: `Survey the windows or doors of one old building and rate each`,
      how: `1. Pick one older building you can see from a public sidewalk. 2. Photograph its front. 3. Make a table with each window or door, its material, and a rating: sound, repairable or unclear. 4. Write what you could not judge from the street. 5. Do not touch or enter the building, and do not sand or scrape old paint. Keep the table.`,
      link: `https://www.nps.gov/subjects/nationalregister/index.htm`,
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'arch102-11',
    title: `Design review: fitting a new building to an old street`,
    minutes: 14,
    goals: [
      `Compare a proposed building with its neighbors by height, rhythm and materials`,
      `Choose between copying, ignoring and answering the street`,
      `Speak to a review board with honest drawings and a clear request`,
    ],
    steps: [
      {
        say: `Today’s case: a developer proposes a four-story apartment building on Marlow Street, among two- and three-story brick storefronts.`,
        board: {
          title: `Design Review`,
          lines: [
            `A review board looks at how new buildings fit`,
            `Context: height, rhythm, material, entrance`,
            `Copy it, ignore it, or answer it?`,
            `Honest drawings win trust`,
          ],
        },
      },
      { say: `Many U.S. cities have a design review board or historic district commission. Citizens and professionals review a building’s look before a permit.` },
      { say: `Some boards only advise. Others can refuse. The staff report tells you which. Read the rules before you design, not after.` },
      {
        say: `Boards look at context. That means the street around you. Four things carry most of it, and you can measure all four.`,
        board: {
          title: `Four context clues`,
          lines: [
            `Height: cornice lines and number of floors`,
            `Rhythm: the width of bays, repeated along the street`,
            `Materials: brick, stone, wood and their colors`,
            `Entrances and setback: how it meets the sidewalk`,
          ],
        },
      },
      { say: `Rhythm is easy to miss. Walk the block and count. If every storefront is about twenty-five feet wide, a single hundred-foot front breaks the beat.` },
      {
        check: {
          ask: `Neighbors on a street have storefronts about 25 feet wide. The new building has a 100-foot front. How can the design respect the rhythm?`,
          replies: [`Ignore it, since big is efficient`, `Divide the facade into four bays of about 25 feet`, `Make the building taller`, `Paint it a brighter color`],
          right: 1,
          why: `Four bays of about 25 feet repeat the street’s beat even though one building fills the whole frontage. Breaking up the front is a classic answer.`,
        },
      },
      { say: `Now the big choice. You can copy the old buildings, ignore them, or answer them. The Standards you met last lesson favor the third.` },
      {
        say: `Copying creates false history. Ignoring clashes. Answering uses the street’s height, rhythm and materials in a new way.`,
        board: {
          title: `Three approaches`,
          lines: [
            `Copy: a fake old building, confusing the record`,
            `Ignore: a style that clashes with the street`,
            `Answer: same scale and rhythm, honestly new`,
            `The best answer looks like its own time`,
          ],
        },
      },
      {
        check: {
          ask: `A new building copies an 1890s cornice detail exactly, so it looks 130 years old. Why do the Standards discourage this?`,
          replies: [`It is too expensive`, `It creates a false sense of history`, `Cornices are illegal`, `It is too tall`],
          right: 1,
          why: `New work should be compatible but distinguishable. Perfect copies blur which parts are real, and that erases the street’s true story.`,
        },
      },
      { say: `What do you show a board? The key drawing is the street elevation: your building between its real neighbors, at one scale.`,
        board: {
          title: `What you bring`,
          lines: [
            `Street elevation: your building between real neighbors`,
            `A model or photo simulations`,
            `Samples of the real materials`,
            `Precedents from the street’s own history`,
          ],
        },
      },
      { say: `You also bring a model or a few photo simulations, and samples of the real materials. Boards trust what they can touch.` },
      { say: `Remember what a board does with an hour. It reads your drawings, hears neighbors, asks questions and sets conditions. Expect to revise.` },
      { say: `Honesty matters. Do not crop the neighbors out of a drawing, shrink the height with a wide-angle photo, or leave off the top floor.` },
      {
        solve: {
          title: `How far over the cornice line?`,
          prompt: `The neighbors’ cornice line is 36 ft above the sidewalk. The new building has 4 floors of 11 ft each. How many feet does it rise above the neighbors’ cornice line?`,
          answer: 8,
          unit: `feet`,
          hints: [
            `Total height = 4 × 11.`,
            `Subtract the 36 ft cornice line.`,
          ],
          solution: `4 × 11 = 44 ft. 44 − 36 = 8 ft above the neighbors’ cornice. A common answer is to step the top floor back, so it is hard to see from the sidewalk.`,
          after: `Eight feet over. Stepping back the top floor keeps the street’s cornice line.`,
        },
      },
      { say: `Come check the street elevation. Imani has pinned it. Find what a board member would notice.` },
      {
        lab: {
          title: `Review the street elevation`,
          at: 2,
          intro: `At the pin-up wall, Imani has pinned a drawing of the new building between its neighbors. Read it as a board member would.`,
          steps: [
            {
              do: `Check the height`,
              ask: `The new building’s roof stands 8 ft over the neighbors’ cornice. What is the best response?`,
              replies: [`Hide it in the drawing`, `Step back the top floor and show it honestly`, `Say nobody will notice`],
              right: 1,
              why: `A setback lowers the apparent height from the sidewalk. Showing it honestly builds the board’s trust.`,
            },
            {
              do: `Check the rhythm`,
              ask: `The new front has one wide glass panel the full width. What do you suggest?`,
              replies: [`Leave it, since glass is modern`, `Divide it into bays that echo the neighbors’ widths`, `Make it all brick`],
              right: 1,
              why: `Bays echo the street’s repeated widths while the glass stays modern. That is answering, not copying.`,
            },
            {
              do: `Check the material`,
              see: `The street is red brick. You propose a darker brick with a modern detail and bring a real sample. The board can see and touch the match.`,
            },
            {
              do: `Check the drawing’s honesty`,
              see: `The drawing shows true neighbors, true heights and the setback. A board member who walks the block will find exactly what was drawn.`,
            },
          ],
          record: `In your own words: what is the difference between copying a street and answering it?`,
          after: `Same height, rhythm and material, in a new voice. That is what boards approve.`,
        },
      },
      {
        code: {
          title: `Your three minutes`,
          kind: 'write',
          prompt: `Write what you would say to the review board in under a minute: thank them, describe how the building answers the street’s height, rhythm and materials, and end with a clear request.`,
          starter: ``,
          tests: [
            { name: `Four to eight sentences`, sentences: [4, 8] },
            { name: `Between 60 and 150 words`, words: [60, 150] },
            { name: `Thanks the board`, uses: `\\b(thank|good evening|good morning)\\b`, flags: `i` },
            { name: `Talks about height or scale`, uses: `\\b(height|story|stories|floors|cornice|scale)\\b`, flags: `i` },
            { name: `Talks about rhythm or bays`, uses: `\\b(rhythm|bay|bays|width)\\b`, flags: `i` },
            { name: `Talks about materials`, uses: `\\b(brick|material|materials|stone)\\b`, flags: `i` },
            { name: `Ends with a request`, uses: `\\b(ask|request|approve|approval)\\b`, flags: `i` },
          ],
          hints: [
            `Start with “Thank you.” Then name the street and say the new building respects it.`,
            `Give one sentence each on height, rhythm and materials, and finish with “We ask for your approval.”`,
          ],
          solution: `Thank you, members of the board. On Marlow Street, we studied the neighbors and answered them rather than copying them. The new building matches the street’s cornice line, and we stepped the top floor back so it is hard to see from the sidewalk. The front is divided into four bays of about 25 feet, the same rhythm as the storefronts. We chose brick of a similar color, and we brought a sample for you to see. We respectfully ask for your approval.`,
          review: `The professor looks for thanks, specific points about height, rhythm and materials, honest wording, and a clear request.`,
          after: `Specific, brief and honest. A board remembers a presentation like that.`,
        },
      },
      {
        note: {
          prompt: `Walk or picture your street. Write its height, the width of one typical bay and its main material, in your own words.`,
          example: `Two stories, about 20 feet a bay, red brick with white trim.`,
        },
      },
      { pause: `Questions? Design review feels different in every town, so ask about any case you have heard of.` },
    ],
    recap: [
      `Review boards judge context: height, rhythm, materials, entrances and setback.`,
      `Copying an old building creates false history, ignoring clashes, and answering uses the street’s lessons in a new way.`,
      `The street elevation shows your building between real neighbors at one scale.`,
      `Be honest in drawings and photographs, and end a presentation with a clear request.`,
    ],
    words: [
      { term: `context`, means: `The buildings and street around a project.` },
      { term: `rhythm`, means: `The repeated spacing of bays and openings along a street.` },
      { term: `cornice`, means: `The projecting band at the top of a wall.` },
      { term: `setback`, means: `A part of a building pulled back from the front.` },
      { term: `street elevation`, means: `A drawing of a building between its neighbors as seen from the street.` },
      { term: `massing`, means: `The overall bulk and shape of a building.` },
    ],
    homework: {
      deed: `Measure one block’s rhythm and write a short note on fitting in`,
      how: `1. Pick a block near you with at least five buildings and walk it on the sidewalk. 2. Pace the width of each front (one big step is about 2.5 feet) and note stories and materials. 3. Sketch the row as a simple street elevation. 4. Write three sentences on what a new building there should copy and what it should not. 5. Keep your sketch and note.`,
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'arch102-12',
    title: `Telling a building’s story: a tour stop and a caption`,
    minutes: 13,
    goals: [
      `Write a short tour stop that says what to see, what it means and why it matters`,
      `Check a claim before printing it and tell whose story is missing`,
      `Plan a walking tour that people of every ability can follow`,
    ],
    steps: [
      {
        say: `Not every architecture job is drawing. Museums, preservation groups and city tourism offices all need people who can explain a building to the public.`,
        board: {
          title: `Telling a Building’s Story`,
          lines: [
            `Look: what should people see?`,
            `Learn: what does it tell us?`,
            `Matter: why should they care?`,
            `Check every fact; include every builder`,
          ],
        },
      },
      { say: `Today’s case: a history museum is making a walking tour. Your job is stop three, the 1925 bank. People will read it standing outside.` },
      { say: `Your reader may never have studied architecture. A museum would rather lose a long word than lose a visitor, so choose plain ones.` },
      { say: `Think of your visitor. She is on her feet in the weather, with a few minutes, and no training. Plain words, short sentences, one idea at a time.` },
      {
        say: `A good stop has three parts. Start with the look: point to something visible. Then what it tells, and finally why it matters.`,
        board: {
          title: `The three-part stop`,
          lines: [
            `Look: “See the columns at the door?”`,
            `Learn: “They copy a Greek look to say trust”`,
            `Matter: “Banks wanted to seem permanent”`,
            `About 60 to 100 words, one new term at most`,
          ],
        },
      },
      {
        check: {
          ask: `Which opening is best for a tour stop?`,
          replies: [`“Architecture is the art of building.”`, `“This building has a rich history.”`, `“Look up at the columns beside the door.”`, `“Many architects studied here.”`],
          right: 2,
          why: `A tour stop starts with something the visitor can see right now. Vague openings leave her looking at her phone.`,
        },
      },
      { say: `Next, accuracy. If you print a claim, a visitor may repeat it for years. Check each fact against two sources before it goes on a sign.` },
      {
        say: `Words like “first,” “oldest,” “only” and “best” are risky. Someone usually knows an earlier or older example. Use them only with a source.`,
        board: {
          title: `Before it is printed`,
          lines: [
            `Two sources for every date and claim`,
            `Be wary of first, oldest, only, best`,
            `Say “about” or “among” when unsure`,
            `Credit the sources in small type`,
          ],
        },
      },
      {
        check: {
          ask: `A draft says, “This is the oldest bank in the state.” You found one source. What do you do?`,
          replies: [`Print it, since a source says so`, `Find a second source or say “among the oldest”`, `Make it bigger`, `Delete the bank’s name`],
          right: 1,
          why: `“Oldest” is easy to get wrong. Confirm it twice, or soften it to what you can back up.`,
        },
      },
      { say: `Also ask whose story is missing. The people who built, cleaned, served and lived near a building belong in the story, not only the owner.` },
      { say: `Many early U.S. public buildings, including the Capitol, were built partly by enslaved workers. Honest guides tell that, plainly and without drama.` },
      {
        say: `Plan the route for everyone. Choose a flat route with curb ramps and benches, mention steps in advance, and print a large-type version.`,
        board: {
          title: `A tour for everyone`,
          lines: [
            `Flat route, curb ramps, places to sit`,
            `Say where the steps and hills are`,
            `Large-print copy and plain words`,
            `Time the whole tour and print it`,
          ],
        },
      },
      { say: `Keep the tour to one hour or less, with a place to rest and a bathroom noted on the map. People enjoy what they can finish comfortably.` },
      { say: `Tools are simple. A custom map in Google My Maps, a one-page handout, and a QR code at each stop that links to a larger photo or text.` },
      {
        lab: {
          title: `Assemble the tour sheet`,
          at: 0,
          intro: `Come to the demonstration table. Otto has laid out stop three’s draft, a map and a stack of captions. Let’s make it print-ready.`,
          steps: [
            {
              do: `Check the route`,
              ask: `Stop four is up a flight of stairs. What should the sheet say?`,
              replies: [`Nothing, visitors will see it`, `Mention the stairs and give a step-free alternative`, `Remove stop four`],
              right: 1,
              why: `Visitors plan by what you tell them. Say that stairs are ahead, and offer a way around so everyone can join.`,
            },
            {
              do: `Check the claim`,
              ask: `A caption says “the first steel-frame building in town.” You have one source. What next?`,
              replies: [`Keep it`, `Find a second source or write “one of the first”`, `Add exclamation marks`],
              right: 1,
              why: `Superlatives need two sources or a softer word. “One of the first” is honest if you have not confirmed “first.”`,
            },
            {
              do: `Read the caption aloud`,
              see: `You read the caption at a normal pace. It takes 35 seconds, and you stumble on a long sentence. You split it in two, and it flows.`,
            },
            {
              do: `Add the credit line`,
              see: `You print the photo credit and the source of the date in small type at the bottom. Readers who want to check can.`,
            },
          ],
          record: `In your own words: what does a tour guide owe a visitor besides interesting facts?`,
          after: `Accuracy, access and credit. That is what turns a pretty sign into a trusted one.`,
        },
      },
      {
        solve: {
          title: `How long is the tour?`,
          prompt: `A tour has 5 stops of 4 minutes each, with a 3-minute walk between each pair of neighboring stops. How many minutes is the whole tour?`,
          answer: 32,
          unit: `minutes`,
          hints: [
            `Stops: 5 × 4 minutes.`,
            `There are 4 walks between 5 stops: 4 × 3 minutes. Add them.`,
          ],
          solution: `Stops: 5 × 4 = 20 minutes. Walks: 4 gaps × 3 = 12 minutes. Total = 32 minutes. A visitor can plan her afternoon around that number.`,
          after: `Thirty-two minutes. Print it at the top of the sheet.`,
        },
      },
      {
        code: {
          title: `Write stop three`,
          kind: 'write',
          prompt: `Write the tour stop for the 1925 bank: what to look at (the columns), what they tell us, and why it matters. Use plain words and no word like “oldest” or “first.”`,
          starter: ``,
          tests: [
            { name: `Four to seven sentences`, sentences: [4, 7] },
            { name: `Between 60 and 110 words`, words: [60, 110] },
            { name: `Starts the visitor looking`, uses: `\\b(look|see|notice|stand)\\b`, flags: `i` },
            { name: `Mentions the columns`, uses: `\\bcolumns?\\b`, flags: `i` },
            { name: `Says why it matters`, uses: `\\b(because|so that|matters|trust|permanent)\\b`, flags: `i` },
            { name: `Avoids risky superlatives`, lacks: `\\b(oldest|first|only|best|greatest)\\b`, flags: `i` },
          ],
          hints: [
            `Open with “Look at the columns beside the door.” Name the style in plain words.`,
            `Say what the columns told people in 1925, why banks wanted that message, and finish with a line that makes the visitor look again.`,
          ],
          solution: `Look at the columns beside the door. They copy the look of a Greek temple, a style called classical. In 1925 a bank wanted you to feel it would be here for a long time, and tall stone columns said so without a word. Notice that the walls behind them are thin stone over a steel frame, a modern method. The columns are a costume, and they worked. Next time you pass a bank, look for columns, because they were a message about trust.`,
          review: `The professor looks for an opening that points at something visible, a clear explanation in plain words, a reason it matters, and no unsourced superlatives.`,
          after: `Look, learn, matter, in a hundred words. You could put that on a sign tomorrow.`,
        },
      },
      {
        note: {
          prompt: `Pick a building near you. Write one sentence telling a visitor what to look at, in your own words.`,
          example: `Look at the three arched windows above the door and count how they get smaller toward the top.`,
        },
      },
      { pause: `Questions? Next unit is your own project, so ask now about anything on the job side.` },
    ],
    recap: [
      `A tour stop has three parts: look, learn, matter, in about 60 to 100 plain words.`,
      `Check each fact against two sources and be careful with “first,” “oldest” and “only.”`,
      `Tell whose story is missing, including the people who built and used the building.`,
      `Plan the route for every visitor, and credit your sources.`,
    ],
    words: [
      { term: `tour stop`, means: `One place on a walking tour with its short explanation.` },
      { term: `caption`, means: `A short text beside a picture or place.` },
      { term: `superlative`, means: `A word like “first,” “oldest” or “best” that claims the extreme.` },
      { term: `interpretation`, means: `Explaining a place to visitors so they can understand it.` },
      { term: `accessible`, means: `Usable by people of every ability.` },
    ],
    homework: {
      deed: `Write and test one 80-word tour stop for a building near you`,
      how: `1. Pick a building you can see from a public sidewalk. 2. Write a stop of 60 to 100 words: what to look at, what it tells us and why it matters. 3. Check any date or claim in two sources. 4. Read it aloud to a friend or family member and fix what confuses them. 5. Keep your final text with the sources listed under it.`,
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'arch102-13',
    title: `Your project, step one: plan a five-building guide`,
    minutes: 13,
    goals: [
      `Choose a theme, a short route and five buildings for a walking guide`,
      `Plan the sources you will use and a safe way to visit`,
      `Write a one-paragraph project brief you can follow`,
    ],
    steps: [
      {
        say: `Unit four is your project, done in your own life and yours to keep. You will make a walking guide to five buildings in your neighborhood.`,
        board: {
          title: `Your Project: A Five-Building Guide`,
          lines: [
            `Lesson 13: plan it`,
            `Lesson 14: visit, record and research`,
            `Lesson 15: check and improve`,
            `Lesson 16: finish it and show it`,
          ],
        },
      },
      { say: `Why this project? It uses the whole class: style, structure, climate, analysis and storytelling. And you can finish it.` },
      { say: `The finished piece is a short PDF: a cover, a map, one page for each of five buildings, and a page of sources. About eight pages in all.` },
      { say: `Start with a theme. A guide with a question is more interesting than a list. “How did this street change?” or “How do the old houses handle weather?”` },
      {
        say: `Pick a theme you are curious about, because you will spend four sittings with it. Here are some that work well.`,
        board: {
          title: `Themes that work`,
          lines: [
            `How this street grew: oldest to newest`,
            `Climate: how old buildings handle sun and rain`,
            `Revivals: buildings wearing the past`,
            `Work and worship: banks, churches, shops, schools`,
          ],
        },
      },
      {
        check: {
          ask: `Which is the best theme for a five-building neighborhood guide?`,
          replies: [`“Buildings I like”`, `“Architecture”`, `“How the buildings on Main Street show the town growing”`, `“Everything about this city”`],
          right: 2,
          why: `A good theme is a question you can answer with five buildings. “Buildings I like” and “Architecture” are too loose, and “everything” is too big.`,
        },
      },
      {
        say: `Next, the route: a mile or less, on public sidewalks, with five buildings visible from the street. A short guide finished beats a long one dropped.`,
        board: {
          title: `The route`,
          lines: [
            `One mile or less, about a 30-minute walk`,
            `Public sidewalks only, in daylight`,
            `Five buildings visible from the street`,
            `Mix ages, uses and styles`,
          ],
        },
      },
      { say: `Choose buildings that differ. Five red-brick houses teach little. Mix ages, uses and styles, so each one adds something to your theme.` },
      {
        say: `Plan your sources now, before you walk. You will need two sources for every date or claim, and some are free and close by.`,
        board: {
          title: `Where facts come from`,
          lines: [
            `County property records: often list a year built`,
            `Local library or historical society`,
            `Sanborn maps at the Library of Congress`,
            `National Register and historic survey records`,
          ],
        },
      },
      {
        check: {
          ask: `A county record lists a house as built in 1950, but it looks like a 1900s house. What should you do?`,
          replies: [`Trust the record, since it is official`, `Treat it as a clue and look for a second source`, `Ignore the house`, `Guess a year in between`],
          right: 1,
          why: `Property records are useful but often wrong or rounded. A second source, such as a map, a permit or a history page, settles it.`,
        },
      },
      { say: `Safety and respect come before everything. Stay on public sidewalks, go in daylight, bring a friend if you like, and never enter private property.` },
      { say: `Do not photograph people’s faces or license plates. These are homes and businesses. Take pictures of buildings only, from where anyone may stand.` },
      { say: `Make a schedule too. Lesson 13 is the plan, 14 the visit and research, 15 the check, and 16 the finish. Put each one on your calendar now.` },
      { say: `Let’s test a route on paper. Walk to the pin-up wall, where Imani has pinned a neighborhood map.` },
      {
        lab: {
          title: `Plan a route on the map`,
          at: 2,
          intro: `At the pin-up wall, Imani has pinned a neighborhood map with ten buildings marked. Choose five and a route that fits your theme.`,
          steps: [
            {
              do: `Pick a theme`,
              ask: `The map shows a church, a bank, a school, a shop and six houses. Which theme gives you the most to say?`,
              replies: [`How different buildings show what the town valued`, `Which building is prettiest`, `Which has the most windows`],
              right: 0,
              why: `A theme about what the town valued ties the church, bank and school together. “Prettiest” is an opinion that teaches little.`,
            },
            {
              do: `Check the route`,
              ask: `Your route crosses a busy highway with no crosswalk. What do you do?`,
              replies: [`Cross anyway`, `Re-route to use a signal or drop that stop`, `Go at night`],
              right: 1,
              why: `No building is worth a risky crossing. Choose a signal, change the route or drop the stop.`,
            },
            {
              do: `Mark where to sit and rest`,
              see: `You mark a bench by stop two and a café by stop four. A guide with places to rest is one people will actually finish.`,
            },
            {
              do: `Write the five names`,
              see: `You list five buildings, each with one line on why it is in your guide. If you cannot say why, you swap it out.`,
            },
          ],
          record: `In your own words: what is your theme and why will your five buildings answer it?`,
          after: `A theme, a route, five buildings. That is a project, not a pile.`,
        },
      },
      {
        solve: {
          title: `Will the tour fit in an hour?`,
          prompt: `Your route is 0.9 mile at a walking pace of 3 miles per hour. You plan to spend 5 minutes at each of 5 stops. How many minutes will the whole tour take?`,
          answer: 43,
          unit: `minutes`,
          hints: [
            `Walking time: 0.9 ÷ 3 = 0.3 hours, which is 18 minutes.`,
            `Stops: 5 × 5 = 25 minutes. Add the two.`,
          ],
          solution: `Walking: 0.9 ÷ 3 = 0.3 hour = 18 minutes. Stops: 5 × 5 = 25 minutes. Total = 43 minutes, so it fits an hour with time to rest.`,
          after: `Forty-three minutes. If it ran over, you would shorten the route or the stops.`,
        },
      },
      {
        code: {
          title: `Write your project brief`,
          kind: 'write',
          prompt: `Write your project brief in four to six sentences: your theme, the neighborhood, the five kinds of buildings, who the guide is for, and what the finished piece will be.`,
          starter: `My project is a guide.`,
          tests: [
            { name: `Four to six sentences`, sentences: [4, 6] },
            { name: `Between 50 and 130 words`, words: [50, 130] },
            { name: `States a theme`, uses: `\\b(theme|question|how|why|shows)\\b`, flags: `i` },
            { name: `Says five buildings`, uses: `\\b(five|5)\\b`, flags: `i` },
            { name: `Names an audience`, uses: `\\b(for|visitors|neighbors|friends|family|students)\\b`, flags: `i` },
            { name: `Names the finished piece`, uses: `\\b(PDF|guide|booklet|pages|map)\\b`, flags: `i` },
          ],
          hints: [
            `Start with the question your guide answers, such as how the street grew.`,
            `Then say where it is, which five kinds of buildings, who will read it, and that it ends as a short PDF with a map.`,
          ],
          solution: `My guide asks how the buildings on Main Street show the town growing. It covers five buildings within a mile of my home: a church, a bank, a school, a shop and a house. I will visit each from the public sidewalk and research its date and story in two sources. The guide is for visitors and neighbors who want to see the street differently. The finished piece will be an eight-page PDF with a cover, a map, five stops and a page of sources.`,
          review: `The professor looks for a real theme, a bounded area with five buildings, an audience and a clear finished product.`,
          after: `Specific enough to follow, small enough to finish. Pin that brief up where you will see it.`,
        },
      },
      {
        note: {
          prompt: `Write the five buildings you are considering, with one line each on why. Circle the two you are least sure about.`,
          example: `1. The old bank: columns say trust. 2. The brick school: shows what the town valued. 3. …`,
        },
      },
      { pause: `Questions? A plan is easy to change now and hard to change later, so ask about anything in yours.` },
    ],
    recap: [
      `A good project has a theme, a short route, five different buildings and a clear finished product.`,
      `Plan your sources before you walk, and get two for every date or claim.`,
      `Stay on public sidewalks in daylight, never enter private property, and photograph buildings, not people.`,
      `Schedule the four sittings: plan, visit, check, finish.`,
    ],
    words: [
      { term: `theme`, means: `The question or idea that ties a project together.` },
      { term: `route`, means: `The path you walk, in order, from stop to stop.` },
      { term: `brief`, means: `A short written plan for a project.` },
      { term: `Sanborn map`, means: `A detailed old city map used to see buildings and what they were made of.` },
      { term: `primary source`, means: `A record made at the time, such as a map, a permit or a photograph.` },
    ],
    homework: {
      deed: `Plan your guide: theme, five buildings, route and schedule`,
      how: `1. Pick a theme and write it as a question. 2. Choose five buildings within about a mile, visible from public sidewalks. 3. Mark them on a map (paper or Google My Maps) and measure the route. 4. List two possible sources for each building. 5. Write your four-sentence brief and put the four sittings on your calendar. Save the map and brief.`,
      link: `https://www.loc.gov/collections/sanborn-maps/`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'arch102-14',
    title: `Your project, step two: visit, record and research`,
    minutes: 14,
    goals: [
      `Take field notes on a building with the five questions and a pace measurement`,
      `Photograph and sketch from public ground, politely and safely`,
      `Keep a source log so every fact can be traced`,
    ],
    steps: [
      {
        say: `Now you do it. Today is the visit and the research. You will leave with notes, photographs, sketches and a log of where each fact came from.`,
        board: {
          title: `Step Two: Visit and Research`,
          lines: [
            `Field notes: what you see, building by building`,
            `Photographs and sketches from public ground`,
            `Research: records, maps, library`,
            `A source log: no fact without a source`,
          ],
        },
      },
      { say: `Make one notes page for each building. At the top, write the address, the date and the time. Notes without a date are hard to trust later.` },
      {
        say: `Then record what you see, in order. Use your five questions, which means the parti, structure, movement, light and the problem it answered.`,
        board: {
          title: `A field notes page`,
          lines: [
            `Address, date, time, weather`,
            `Style guess, two clues, how sure`,
            `Parti sketch and the five questions`,
            `Measurements by pacing, questions to research`,
          ],
        },
      },
      { say: `Measure by pacing. Walk the front and count your steps. One big step is about two and a half feet, so fourteen paces is about thirty-five.` },
      {
        solve: {
          title: `Pacing a facade`,
          prompt: `You walk along the front of a building and count 14 paces. One of your paces is about 2.5 feet. About how long is the front, in feet?`,
          answer: 35,
          unit: `feet`,
          hints: [
            `Length = number of paces × length of one pace.`,
            `Multiply 14 by 2.5.`,
          ],
          solution: `14 × 2.5 = 35 feet. Pacing is only approximate. Write “about 35 ft by pacing” so a reader knows how you measured.`,
          after: `Thirty-five feet, labeled as pacing. Honest about how you know.`,
        },
      },
      { say: `Next, safe and polite photography. Stand on the public sidewalk, in daylight, and watch for traffic. Never step onto a lawn, porch or driveway.` },
      { say: `Leave people out of the pictures. If a person is in the frame, retake it. Do not use drones, and do not look in windows.` },
      {
        check: {
          ask: `The best view of a house is from its front lawn, but the lawn is private. What do you do?`,
          replies: [`Step onto the lawn quickly`, `Photograph from the sidewalk, even if the angle is less perfect`, `Walk around to the back yard`, `Ask nobody and use the lawn`],
          right: 1,
          why: `A public sidewalk is yours to use, and a private lawn is not. A slightly worse angle is a small price for staying legal and polite.`,
        },
      },
      { say: `Take notes on the spot, not afterward. In an hour you will forget which window was which, and a photo alone will not tell you what you noticed.` },
      { say: `Now sketch. A quick sketch of each facade, and a parti in three lines, teaches you more than a photo, because you have to decide what matters.` },
      { say: `Then research each building. Start with the county’s property records for a year built. Treat that year as a clue, not as the answer.` },
      {
        say: `Look at old maps. Sanborn fire insurance maps at the Library of Congress show buildings block by block, with colors that tell you the materials.`,
        board: {
          title: `Reading a Sanborn map`,
          lines: [
            `Made for fire insurance, for many but not all cities`,
            `Pink: brick. Yellow: wood frame`,
            `Shows footprint, stories and use of each building`,
            `Compare years to see when a building appears`,
          ],
        },
      },
      { say: `If a building is not on the 1920 map but is on the 1930 one, it was probably built between. That is how maps date a building when records are silent.` },
      {
        check: {
          ask: `A building is missing from a 1920 Sanborn map but appears on the 1930 map. What can you say?`,
          replies: [`It was built in 1925 exactly`, `It was probably built between 1920 and 1930`, `It was built before 1900`, `Nothing at all`],
          right: 1,
          why: `The two maps bracket the date. You can say “between 1920 and 1930,” and narrow it later with a permit or a newspaper.`,
        },
      },
      {
        say: `Keep a source log as you go: the fact, where you found it, and the date you looked. When you doubt something later, the log is how you check it.`,
        board: {
          title: `A source log`,
          lines: [
            `Fact: built about 1925`,
            `Source: county property record`,
            `Looked up: March 3`,
            `Second source needed? Yes: check a Sanborn map`,
          ],
        },
      },
      {
        lab: {
          title: `Fill in a field notes page`,
          at: 1,
          intro: `Sit at the drafting tables. Roll out a blank notes page. We will fill one in for a corner bank, step by step.`,
          steps: [
            {
              do: `Write the heading`,
              ask: `Which heading is best for the top of a notes page?`,
              replies: [`“The bank”`, `“412 Main St, March 3, 4 pm, sunny”`, `“Old building”`],
              right: 1,
              why: `An address, date and time let you or anyone else find and check the building again. Vague headings help no one later.`,
            },
            {
              do: `Record two clues`,
              see: `You write “Ionic columns at door” and “thin stone over steel frame, elevator sign inside.” Each clue goes in its own line, so you can weigh them.`,
            },
            {
              do: `Log a source`,
              ask: `The county record says 1925. What goes in your log?`,
              replies: [`Just “1925”`, `“Built 1925, county property record, looked up March 3”`, `Nothing, it is common knowledge`],
              right: 1,
              why: `A fact, where you found it and when. Then you can find it again, or judge how far to trust it.`,
            },
            {
              do: `List your questions`,
              see: `You write “Who was the architect?” and “Were the columns added later?” Good notes end with what you still need to find out.`,
            },
          ],
          record: `In your own words: what makes field notes useful a month later?`,
          after: `Address, clues, sources, questions. Notes like that make step three easy.`,
        },
      },
      {
        code: {
          title: `Write your field notes`,
          kind: 'write',
          prompt: `Write field notes on one real or imagined building: its address, a style guess with two clues, one pace measurement and one question to research. Use short plain sentences.`,
          starter: ``,
          tests: [
            { name: `Four to seven sentences`, sentences: [4, 7] },
            { name: `Between 40 and 110 words`, words: [40, 110] },
            { name: `Gives an address or location`, uses: `\\b(street|st\\.|avenue|ave|road|rd|corner|block|main)\\b`, flags: `i` },
            { name: `Hedges the style guess`, uses: `\\b(probably|likely|appears|seems)\\b`, flags: `i` },
            { name: `Gives a measurement`, uses: `\\b\\d+\\s*(paces|feet|ft|stories|windows)\\b`, flags: `i` },
            { name: `Ends with a question`, uses: `\\b(who|when|why|what|how|were|was)\\b[^.!?]*\\?` , flags: `i` },
          ],
          hints: [
            `Start with the address and date, then your style guess with a hedge and two clues.`,
            `Add a pace count in feet or paces, and end with a question mark: a thing you still need to find out.`,
          ],
          solution: `412 Main Street, March 3, afternoon. This is probably a classical revival bank, because of the Ionic columns and the thin stone over a steel frame. The front is about 35 feet long by pacing, with 4 windows above the door. The county says 1925, but I have not confirmed it. Who was the architect, and were the columns added later?`,
          review: `The professor looks for a findable location, a hedged style guess with clues, a measurement labeled with its method, and an honest open question.`,
          after: `Notes like these are what a good guide is built from.`,
        },
      },
      {
        explain: {
          ask: `In your own words: why keep a source log instead of trusting your memory?`,
          look: [`source`, `check`, `memory`, `fact`],
          model: `Memory drops details and mixes facts up. A log records each fact, where it came from and when, so I can check it, judge how far to trust it and give credit in the finished guide.`,
        },
      },
      { pause: `Questions? Today’s homework is the big one, so ask now about the visits.` },
    ],
    recap: [
      `Make a notes page for each building: address, date, clues, sketch, measurements and questions.`,
      `Photograph from public ground in daylight, leave people out, and never enter private property.`,
      `A county year-built is a clue. Sanborn maps and permits can bracket or confirm a date.`,
      `Keep a source log so every fact can be traced and checked later.`,
    ],
    words: [
      { term: `field notes`, means: `Notes written on the spot while observing something.` },
      { term: `pacing`, means: `Measuring a distance by counting your steps.` },
      { term: `source log`, means: `A list of each fact, where it came from and when you found it.` },
      { term: `facade`, means: `The front of a building.` },
      { term: `bracket`, means: `To narrow a date between an earlier and a later record.` },
    ],
    homework: {
      deed: `Visit your five buildings and fill a notes page and source log for each`,
      how: `1. Go in daylight along your route, on public sidewalks only, with a friend if you like. 2. At each building, fill a notes page: address, date and time, style guess with two clues, parti sketch, a pace measurement, and questions. 3. Photograph each front from the sidewalk, with no people or license plates. 4. Look up each in county property records and find one more source. 5. Start a source log: fact, source, date. Save everything in one folder.`,
      link: `https://www.loc.gov/collections/sanborn-maps/`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'arch102-15',
    title: `Your project, step three: check and improve it`,
    minutes: 13,
    goals: [
      `Check every fact in your draft against two sources and mark what is unsure`,
      `Test the guide on a real person and fix what confuses them`,
      `Revise overclaims into honest, clear sentences`,
    ],
    steps: [
      {
        say: `You have notes, photos and a draft. Today you make it good. Real professionals spend as much time checking and revising as they do creating.`,
        board: {
          title: `Step Three: Check and Improve`,
          lines: [
            `Pass 1: facts, two sources each`,
            `Pass 2: a real person tries your guide`,
            `Pass 3: fairness, credit and plain words`,
            `Keep a log of what you changed`,
          ],
        },
      },
      { say: `Pass one is facts. Go through your draft and put a mark by every date, name and claim. For each, ask: do I have two sources?` },
      { say: `Facts with two sources stay. Facts with one get a second source or a softer word, like “about” or “probably.” Facts with none come out.` },
      {
        check: {
          ask: `Your draft says a church was built in 1912. You have only one website. What should you do?`,
          replies: [`Keep it, since the website is online`, `Find a second source, or write “around 1912”`, `Delete the church`, `Change it to 1920`],
          right: 1,
          why: `One source can be wrong. A second source confirms the date, or a softer phrase keeps you honest until you find one.`,
        },
      },
      {
        say: `Look for the common errors. The year a record gives is often wrong, a revival style gets dated as the original, and “first” appears with no source.`,
        board: {
          title: `Common errors`,
          lines: [
            `A year-built that was never checked`,
            `A revival dated as if it were the original`,
            `“Oldest,” “first,” “only” with no source`,
            `A photo with no credit`,
          ],
        },
      },
      {
        say: `Mark each fact sure, likely or unsure. Seeing the marks tells you where the guide is weakest and what to fix first.`,
        board: {
          title: `Confidence marks`,
          lines: [
            `Sure: two sources agree`,
            `Likely: one good source, no conflict`,
            `Unsure: sources disagree, or only memory`,
            `Fix the unsure ones first`,
          ],
        },
      },
      { say: `Watch your wording, too. If you copy a sentence from a website, that is plagiarism. Put the idea in your own words and credit the source.` },
      {
        solve: {
          title: `How well is it sourced?`,
          prompt: `Your guide has 20 facts. 14 have two sources. What percent of your facts have two sources?`,
          answer: 70,
          unit: `percent`,
          hints: [
            `Divide the facts with two sources by the total.`,
            `14 ÷ 20, then multiply by 100.`,
          ],
          solution: `14 ÷ 20 = 0.70, so 70 percent. The other 6 facts need a second source, a softer word, or to come out.`,
          after: `Seventy percent. Now you know exactly how much is left to check.`,
        },
      },
      { say: `Then measure what you have. Counting how many facts are well sourced gives you a number to improve, not just a feeling.` },
      { say: `Pass two is a real person. Ask a friend or family member to walk your guide, or read it, while you stay quiet and watch where they stumble.` },
      {
        say: `Do not defend. When they trip over a sentence, you do not explain it. You rewrite it. That is the same skill as a studio critique.`,
        board: {
          title: `Taking a critique`,
          lines: [
            `Listen first, and do not defend`,
            `Ask: where did you get lost?`,
            `Write down what they said, not what you meant`,
            `Fix the page, not the person`,
          ],
        },
      },
      {
        check: {
          ask: `A friend says, “I did not understand what you meant by ‘parti.’” What is the best response?`,
          replies: [`Explain it aloud and move on`, `Tell them to look it up`, `Rewrite the text in plain words or define the term once`, `Remove the whole stop`],
          right: 2,
          why: `If a reader got lost, the page failed. Rewrite it so the next reader does not need you in the room.`,
        },
      },
      { say: `Pass three is fairness and credit. Check every photo for a credit line, and check that you tell the whole story, including who built the building.` },
      { say: `Then trim. Cut the sentence you love but nobody needs. A short, clear guide is better than a long, tangled one.` },
      { say: `Let’s practice a critique, the way we do it in studio. Walk to the pin-up wall, where a sample stop is pinned for review.` },
      {
        lab: {
          title: `Critique a sample stop`,
          at: 2,
          intro: `At the pin-up wall, Imani has pinned a draft tour stop for review. Read it with a pencil and mark what needs work.`,
          steps: [
            {
              do: `Read the first line`,
              ask: `The draft says, “This is the oldest and most beautiful building in town.” What is wrong?`,
              replies: [`Nothing at all`, `“Oldest” needs a source and “most beautiful” is an opinion`, `It is too short`],
              right: 1,
              why: `Superlatives need support, and “most beautiful” cannot be proven. Say what you see and let readers judge.`,
            },
            {
              do: `Check the date`,
              ask: `The stop gives “built 1887” with no source. What do you write in the margin?`,
              replies: [`Looks fine`, `Source? Find a second one`, `Make it bigger`],
              right: 1,
              why: `A date without a source cannot be checked. Mark it for a second source, or soften it.`,
            },
            {
              do: `Read the sentence aloud`,
              see: `One sentence runs forty words and you run out of breath. You split it in two, and the meaning gets clearer.`,
            },
            {
              do: `Write the fix`,
              see: `You rewrite the first line: “Built in the 1880s, according to the county record, this is one of the older buildings on the street.” Honest, and still interesting.`,
            },
          ],
          record: `In your own words: what do you look for when you review your own writing?`,
          after: `A critique finds the weak line. Your job is to fix it without taking offense.`,
        },
      },
      {
        code: {
          title: `Revise an overclaim`,
          kind: 'write',
          prompt: `Rewrite this draft so it is honest and clear: “Built in 1887, this is the oldest and most beautiful building in town, and it was the first to have a steel frame.” Keep it to two to four sentences.`,
          starter: `Built in 1887, this is the oldest and most beautiful building in town, and it was the first to have a steel frame.`,
          tests: [
            { name: `Two to four sentences`, sentences: [2, 4] },
            { name: `Between 25 and 80 words`, words: [25, 80] },
            { name: `Removes risky superlatives`, lacks: `\\b(oldest|most beautiful|first)\\b`, flags: `i` },
            { name: `Hedges or cites the date`, uses: `\\b(about|around|probably|according to|records|source)\\b`, flags: `i` },
            { name: `Points to something visible`, uses: `\\b(see|look|notice|windows|brick|stone|columns|front)\\b`, flags: `i` },
          ],
          hints: [
            `Take out “oldest,” “most beautiful” and “first,” and say the date with “according to” or “about.”`,
            `Replace the opinion with something a reader can see, like the brick or the windows.`,
          ],
          solution: `According to the county record, this building dates from about 1887. Look at the tall arched windows and the brick front. They show how builders of that time made a plain wall feel grand. Historians are still checking when its frame was added.`,
          review: `The professor looks for removed superlatives, a hedged and credited date, something visible to look at and honest handling of what is unknown.`,
          after: `The same facts, now honest. That is the difference between a hobby page and a trusted guide.`,
        },
      },
      {
        note: {
          prompt: `List three things in your draft you now doubt, and what you will do about each: a second source, a softer word, or cutting it.`,
          example: `1. The 1912 date: find a second source. 2. “Only brick church”: cut it. 3. The architect’s name: check the library.`,
        },
      },
      { pause: `Questions? Next time you finish and show the guide, so ask now about anything still unclear.` },
    ],
    recap: [
      `Check each fact against two sources, and soften or cut what you cannot confirm.`,
      `Watch the common errors: unchecked years, revivals dated as originals and superlatives with no source.`,
      `Let a real person try your guide, and rewrite where they stumble instead of defending.`,
      `Credit every image, put ideas in your own words and tell the whole story.`,
    ],
    words: [
      { term: `fact-check`, means: `Checking each claim against reliable sources.` },
      { term: `plagiarism`, means: `Using someone else’s words or ideas without credit.` },
      { term: `critique`, means: `A discussion of what works and what does not in a piece of work.` },
      { term: `overclaim`, means: `A statement stronger than the evidence supports.` },
      { term: `revision`, means: `Changing a draft to make it clearer and more accurate.` },
    ],
    homework: {
      deed: `Fact-check your draft, test it on one person and revise it`,
      how: `1. Mark every date, name and claim in your draft and write the two sources for each. 2. Soften or cut any claim with fewer than two. 3. Give the guide to a friend or family member and watch where they get stuck, without explaining. 4. Fix every spot they stumbled on, and check each photo has a credit. 5. Keep a short change log: what you fixed and why.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'arch102-16',
    title: `Your project, step four: finish it and show it`,
    minutes: 14,
    goals: [
      `Assemble the guide into a clean PDF with a cover, map, five stops and sources`,
      `Describe the project on a résumé, in a portfolio and in an interview`,
      `Choose what to learn next in architecture or related work`,
    ],
    steps: [
      {
        say: `The last step is to finish it and show it. A project nobody sees is only half done. Today you assemble it, share it and learn to talk about it.`,
        board: {
          title: `Step Four: Finish and Show`,
          lines: [
            `Assemble: cover, map, five stops, sources`,
            `Export a clean PDF`,
            `Share it with real people`,
            `Describe it for a résumé and an interview`,
          ],
        },
      },
      { say: `Start with the layout. Use any tool you know: Google Docs, Word or Slides. Keep it simple, with plenty of white space and one readable font.` },
      {
        say: `Order matters. Put the cover first, then the map, then your five stops in route order, and finish with a page of sources and credits.`,
        board: {
          title: `The finished guide`,
          lines: [
            `Cover: title, your name, the date`,
            `Map: the route, numbered stops, time and distance`,
            `Five stops: photo, 60–100 words, one page each`,
            `Sources and credits: every fact and every image`,
          ],
        },
      },
      { say: `On the map, number the stops, show the walking time, and note any steps or hills. A visitor should be able to follow it with no one explaining.` },
      {
        check: {
          ask: `What belongs on the last page of the guide?`,
          replies: [`A longer biography of you`, `Sources and credits for every fact and image`, `More photographs`, `Nothing, since it is finished`],
          right: 1,
          why: `A sources and credits page shows readers where facts came from and credits every image. It is what makes a guide trustworthy.`,
        },
      },
      {
        say: `Then export. In Google Docs or Word, choose Download or Save as PDF, then open the file and check every page, since fonts and images sometimes shift.`,
        board: {
          title: `Before you send it`,
          lines: [
            `Open the PDF and read every page`,
            `Every photo has a credit line`,
            `File name: Main-Street-Walking-Guide.pdf`,
            `Send it to two real people`,
          ],
        },
      },
      { say: `Name the file clearly, like “Main-Street-Walking-Guide.pdf.” You will send it to people, and a clear name is polite and professional.` },
      { say: `Then share. Show it to at least two people. If a local historical society or library might want it, ask first and offer a copy, with credits.` },
      { say: `Share only what is yours. Your own photos and words are fine. Images from others need their credit and license, and you checked that last time.` },
      {
        say: `Now name what you did. Employers and schools read short lines. Start with a verb, say what you made, and add one number that shows the size.`,
        board: {
          title: `A résumé line`,
          lines: [
            `Start with a verb: researched, designed, wrote`,
            `Say what you made: a five-stop walking guide`,
            `Add a number: 5 buildings, 0.9 miles, 8 pages`,
            `Add the skill: sourcing, drawing, writing`,
          ],
        },
      },
      {
        check: {
          ask: `Which résumé line is strongest?`,
          replies: [`“Made a project about buildings”`, `“Interested in architecture”`, `“Wrote an 8-page walking guide to 5 buildings, checking each fact twice”`, `“Did a school assignment”`],
          right: 2,
          why: `The strong line starts with verbs, names what was made, gives numbers and shows a skill. The others say nothing an employer can picture.`,
        },
      },
      { say: `For a portfolio, show the work: the PDF, a few photographs, a field notes page and a parti sketch. Seeing your process impresses more than the polish.` },
      { say: `In an interview, tell the project as a story: the question, what you did, what went wrong, and what you learned. Keep it under a minute.` },
      { say: `Finally, what next? Studio work in ARCH 101 and 201, drawings in CM 102, or volunteering with a local preservation group.` },
      { say: `Come to the pin-up wall. Studio ends with a pin-up, and yours is next. Practice presenting the finished guide in a minute.` },
      {
        lab: {
          title: `Pin up the finished guide`,
          at: 2,
          intro: `At the pin-up wall, we pin up finished work. Imani has put your guide’s pages in order. Practice presenting it, and then tell its story.`,
          steps: [
            {
              do: `Check the order`,
              ask: `Which page order is best?`,
              replies: [`Stops, cover, sources, map`, `Cover, map, five stops, sources`, `Sources, cover, stops`],
              right: 1,
              why: `Readers meet the title, get oriented with the map, walk the stops in route order, and find sources last.`,
            },
            {
              do: `Practice the one-minute talk`,
              ask: `Which opening is best for a one-minute talk?`,
              replies: [`“So, uh, I made a thing.”`, `“I wanted to see how Main Street’s buildings show the town growing, so I made a guide.”`, `“This is boring but here goes.”`],
              right: 1,
              why: `Start with the question you asked. It tells listeners why they should care, and it sounds confident.`,
            },
            {
              do: `Answer a hard question`,
              see: `Imani asks, “How sure are you of the 1925 date?” You answer, “Two sources agree, the county record and the 1930 map. I marked the architect as unconfirmed.” That is honesty, and it builds trust.`,
            },
            {
              do: `Name what you would do next time`,
              see: `You say you would start the research earlier and interview someone from the historical society. A thoughtful “next time” is a sign of skill.`,
            },
          ],
          record: `In your own words: what did you learn from doing the project that you did not learn in class?`,
          after: `Finished, shown and explained. You have a real piece of work and the words to describe it.`,
        },
      },
      {
        code: {
          title: `Your résumé line and interview answer`,
          kind: 'write',
          prompt: `Write one résumé line for the project, then a short interview answer of two or three sentences about what you did and learned. Use real numbers from your own guide, or sample ones.`,
          starter: ``,
          tests: [
            { name: `Three to five sentences or lines`, sentences: [3, 5] },
            { name: `Between 50 and 130 words`, words: [50, 130] },
            { name: `Starts with an action verb`, uses: `(^|\\n)\\s*(Researched|Designed|Wrote|Created|Built|Produced|Planned|Documented)\\b` },
            { name: `Includes a number`, uses: `\\d` },
            { name: `Mentions sources or checking`, uses: `\\b(source|sources|checked|verified|two)\\b`, flags: `i` },
            { name: `Says what was learned`, uses: `\\b(learned|learn|next time|improve)\\b`, flags: `i` },
          ],
          hints: [
            `The résumé line starts with a verb: “Researched and wrote an 8-page walking guide to 5 buildings…”`,
            `Then add the interview answer: what you did, one thing that went wrong, and what you learned or would do next time.`,
          ],
          solution: `Researched and wrote an 8-page walking guide to 5 buildings on Main Street, checking every fact against two sources.\n\nI wanted to know how the street showed the town growing, so I visited five buildings, sketched them and researched each one. One date from the county record turned out to be wrong, so I checked a 1930 map. I learned to check every fact twice, and next time I will start the research sooner.`,
          review: `The professor looks for an action verb, real numbers, a mention of checking sources, and an honest account of what was learned.`,
          after: `A line an employer can picture and a story you can tell. Put both where you can find them.`,
        },
      },
      {
        note: {
          prompt: `Write down the one thing about the project you are proudest of and the one thing you would change, in your own words.`,
          example: `Proudest: catching the wrong date. Change: I would interview an owner next time.`,
        },
      },
      { pause: `Questions? This is the end of the course, so ask anything about the project or about where to go next.` },
    ],
    recap: [
      `Assemble the guide in order: cover, map, five stops in route order, and sources and credits.`,
      `Export a clean PDF, check every page and name the file clearly. Share it with real people.`,
      `Say it on a résumé: a verb, what you made, a number and a skill. Tell the story in a minute for an interview.`,
      `Next steps include design studio (ARCH 101 and 201), plans and drawings (CM 102) or a local preservation group.`,
    ],
    words: [
      { term: `portfolio`, means: `A collection of your work that shows what you can do.` },
      { term: `pin-up`, means: `A studio session where work is pinned on a wall and discussed.` },
      { term: `credits`, means: `The notes that name who made or owns each image and source.` },
      { term: `export`, means: `To save a document in another format, such as PDF.` },
      { term: `docent`, means: `A volunteer guide who explains a place to visitors.` },
    ],
    homework: {
      deed: `Finish the guide as a PDF, share it with two people, and write your résumé line`,
      how: `1. Assemble your guide: cover, map, five stops in route order, sources and credits. 2. Export it as a PDF and check every page. 3. Send it to at least two people and ask what they liked and what confused them. 4. Write one résumé line with a verb, what you made, a number and a skill. 5. Write a one-minute interview story. Keep the PDF, line and story together.`,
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
  {
    ask: `A building has round arches, very thick walls and small windows. Which period do those clues suggest?`,
    replies: [`Romanesque`, `Gothic`, `Modern`, `Renaissance revival`],
    right: 0,
    why: `Round arches with thick walls and small windows are Romanesque clues. Gothic buildings use pointed arches and flying buttresses to open the walls to glass.`,
  },
  {
    ask: `A bank has Corinthian columns, but its thin stone walls hang on a steel frame. What is the best reading of its date?`,
    replies: [`Ancient Greece`, `Probably after the 1880s, a classical revival`, `Medieval`, `Exactly 1925`],
    right: 1,
    why: `Steel frames did not exist before the 1880s, so the columns are a revival of an older look. A range is honest, and an exact year is not supported.`,
  },
  {
    ask: `On the third floor, a column stands over a floor beam. No column is under that beam on the floor below. What is the problem?`,
    replies: [`The column is too light`, `The roof is too heavy`, `The beam must be removed`, `The load path is broken, so the beam must be designed to carry the load`],
    right: 3,
    why: `A load must reach the ground in an unbroken chain. Either line the columns up or design a strong transfer beam to carry it.`,
  },
  {
    ask: `Columns carry a bay 20 ft by 10 ft on each of 3 levels, at 100 pounds per square foot per level. What is the load on one column?`,
    replies: [`20,000 pounds`, `60,000 pounds`, `6,000 pounds`, `600,000 pounds`],
    right: 1,
    why: `The bay is 20 × 10 = 200 sq ft. One level is 200 × 100 = 20,000 pounds. Three levels give 60,000 pounds.`,
  },
  {
    ask: `What do flying buttresses let a Gothic wall become?`,
    replies: [`Thicker`, `A screen that can be mostly glass`, `A roof`, `A foundation`],
    right: 1,
    why: `The buttresses carry the vault’s weight and thrust to piers outside. The wall between them is then free to be filled with windows.`,
  },
  {
    ask: `Why put a deep overhang over a south-facing window in the northern U.S.?`,
    replies: [`It blocks the low winter sun`, `It blocks the north wind`, `It blocks the high summer sun and admits the low winter sun`, `It makes the window stronger`],
    right: 2,
    why: `The summer sun is high, so the overhang shades the glass. The winter sun is low and slips under it, warming the room.`,
  },
  {
    ask: `A new house copies the look of an adobe pueblo, but its walls are thin wood frame. Does it share the tradition’s logic?`,
    replies: [`Yes, since it looks the same`, `No, thin walls do not store heat like thick adobe`, `Yes, since both are tan`, `Yes, any wall works in any climate`],
    right: 1,
    why: `Thick adobe walls did the work by storing heat and evening out temperature swings. A thin wall copies only the look.`,
  },
  {
    ask: `A plan is drawn at 1/4 inch to the foot, and a wall measures 9 inches on the paper. How long is the real wall?`,
    replies: [`18 feet`, `45 feet`, `36 feet`, `9 feet`],
    right: 2,
    why: `At 1/4 inch per foot each paper inch is 4 feet. So 9 × 4 = 36 feet. Always check the scale printed on the sheet.`,
  },
  {
    ask: `You compare two library plans for a client, but one is drawn at 1:200 and the other at 1:500. What should you do?`,
    replies: [`Redraw both at one scale and label it`, `Leave them, since plans are comparable`, `Compare photographs instead`, `Drop the larger one`],
    right: 0,
    why: `Different scales distort how big the spaces look. Fair comparison needs one scale, printed on each drawing.`,
  },
  {
    ask: `Your guide’s draft says a church is “the oldest in the county.” You have one source. What is the best fix?`,
    replies: [`Keep it, since one source says so`, `Make it a quote`, `Find a second source or write “among the oldest”`, `Say it is the biggest instead`],
    right: 2,
    why: `Superlatives are easy to get wrong. A second source confirms the claim, or a softer phrase says what you can back up.`,
  },
];
