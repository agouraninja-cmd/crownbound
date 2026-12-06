// ART 103 — History of Art. Professor Nilufar Barzegar, the Art Studio (the Great Theater, Highstrand
// Commons). A tour of art from the caves to today, in Europe and beyond: what artists made, for whom,
// and what it meant in its time, ending in how to look at one work and write about it. Its stations:
// 0 the demonstration table (the pinned prints, the dabs of paint), 1 the model’s stand (Cosmo, posed
// like the old masters’ figures), 2 the kiln (Lena, the Greek pots’ three stages of firing). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art103-1',
    title: 'Prehistoric to ancient Egypt and Greece',
    minutes: 14,
    goals: [
      'Explain why early peoples made art, and what we can and cannot know',
      'Describe the rules of Egyptian art and what they were for',
      'Tell Greek Archaic, Classical and Hellenistic sculpture apart',
    ],
    steps: [
      {
        say: 'Welcome to the History of Art. This is not a list of dates to memorize. It is a story of people making things, for reasons.',
        board: {
          title: 'ART 103 · Lesson 1: The first great arts',
          lines: [
            'Prehistoric: caves and small carvings',
            'Egypt: art for the gods and the afterlife',
            'Greece: the human body, idealized and then alive',
            'Always ask: who made it, for whom, and why?',
          ],
        },
      },
      { say: 'Whenever you meet an old artwork, ask three questions. Who made it? Who was it for? What was it supposed to do? The answers change what you see.' },
      {
        say: 'Start in a cave. In France, the paintings at Chauvet are more than 30,000 years old, and the ones at Lascaux about 17,000.',
        board: {
          title: 'Prehistoric art',
          lines: [
            'Cave paintings: Chauvet, Lascaux (France), Altamira (Spain)',
            'Made with charcoal and earth pigments such as ochre',
            'Animals shown with skill: bison, horses, lions',
            'Hand stencils: pigment blown around a hand on the wall',
            'Venus of Willendorf: a small carving, over 25,000 years old',
          ],
        },
      },
      { say: 'Nobody knows for sure why they were painted. Maybe ritual, maybe stories, maybe teaching. Honest historians say “we guess,” and show their reasons.' },
      { say: 'Look at what they chose. The animals are lively and detailed; people are rare and simple. The painters knew those animals from close up.' },
      {
        check: {
          ask: 'A guide says, “Cave painters made these as hunting magic.” What is the most honest response?',
          replies: [
            'It is one theory; the evidence does not settle why they were made',
            'It is certainly true, since early people only hunted',
            'It is certainly false, since they painted for fun',
          ],
          right: 0,
          why: 'With no written record, we can only guess from the images and where they sit. A good historian marks a guess as a guess and gives the evidence behind it.',
        },
      },
      {
        say: 'Now Egypt. For about three thousand years its art looked remarkably alike, because it had a purpose: to serve the gods and the afterlife.',
        board: {
          title: 'The rules of Egyptian art',
          lines: [
            'Composite view: head and legs in profile, eye and torso front',
            'Hierarchy of scale: the pharaoh is drawn larger than others',
            'Early canon: a grid of 18 squares from sole to hairline',
            'Colors were symbolic; tombs and temples were the main sites',
          ],
        },
      },
      { say: 'These rules were not a failure to draw “realistically.” They showed each part of the body from its clearest angle, so it would be complete forever.' },
      { say: 'There was one famous break. Around 1350 BCE the pharaoh Akhenaten changed the style, with softer, stretched bodies, for only a short time.' },
      {
        solve: {
          title: 'The Egyptian grid',
          prompt: 'A draftsman lays out a standing figure on a grid of squares, 18 squares from the soles of the feet to the hairline. Each square is 2 inches. How tall, in inches, is the figure from sole to hairline?',
          answer: 36,
          unit: 'inches',
          hints: [
            'The figure is 18 squares tall, and each square measures 2 inches.',
            '18 × 2 = ?',
          ],
          solution: '18 squares × 2 inches = 36 inches from soles to hairline. Because workshops shared the same grid, figures looked alike from one workshop to the next, for centuries.',
          after: 'That grid is why Egyptian art feels so steady. It was a system, and it worked for centuries.',
        },
      },
      {
        say: 'Now Greece, around 650 to 30 BCE. Greek sculptors went from copying Egypt’s stiff stance to carving bodies that seem to breathe.',
        board: {
          title: 'Greek sculpture in three steps',
          lines: [
            'Archaic: stiff, frontal, a smile. Left foot forward (kouros)',
            'Classical: ideal, calm. Weight on one leg (contrapposto)',
            'Hellenistic: drama, motion, emotion (the Winged Victory)',
            'The Parthenon, 447–432 BCE, honors the goddess Athena',
          ],
        },
      },
      { say: 'Contrapposto is Italian for “counterpose.” Weight rests on one leg, so the hips tilt one way and the shoulders the other. The body looks alive.' },
      { say: 'And a surprise: Greek statues and temples were painted in bright colors. The pale marble we see now is what time left behind.' },
      {
        lab: {
          title: 'Black and red: firing a Greek pot',
          at: 2,
          intro: 'Come over to the kiln. Lena will show how Greek potters got a shiny black picture on an orange pot, using only clay and fire.',
          steps: [
            {
              do: 'Paint the figures in slip',
              see: 'Lena brushes a thin, runny mix of fine clay and water, the slip, in the shape of runners. On the pot it looks dull brown, nothing like black yet.',
            },
            {
              do: 'First stage: plenty of air',
              see: 'Lena hooks a small test piece out through the spy hole. With air flowing, it has turned orange-red all over, slip too: iron in the clay meets oxygen, as in rust.',
            },
            {
              do: 'Second stage: the air is cut off',
              see: 'Lena closes the vents and adds damp wood for smoke. The next test piece comes out black all over: with little oxygen, the iron has changed to a black form.',
            },
            {
              do: 'Third stage: the vents reopen',
              ask: 'The vents open and air returns. The slip stays black, but the plain clay turns orange again. Why?',
              replies: [
                'The slip is dense and sealed, so the air cannot reach its iron; the plain clay is porous',
                'The slip is a special black paint made from coal',
                'The plain clay was never touched by the fire',
              ],
              right: 0,
              why: 'The fine slip fuses into a dense, glassy skin that air cannot get into, so it stays black. The plain clay takes in air and turns orange again. Fire, not paint, made the picture.',
            },
          ],
          record: 'In your own words: how do three stages of one firing turn one brush stroke into a black figure on an orange pot?',
          after: 'Greek potters worked this way for centuries. The pots tell stories of gods, athletes and daily life.',
        },
      },
      {
        check: {
          ask: 'A statue stands with its weight on its right leg, its left leg relaxed, its hips tilted. Which period’s breakthrough is that?',
          replies: [
            'Classical Greek: contrapposto',
            'Egyptian: composite view',
            'Prehistoric: the hand stencil',
          ],
          right: 0,
          why: 'Standing with the weight on one leg is contrapposto, a Classical Greek idea, from around 480 BCE. Egyptian standing figures keep their weight even on both feet, stiff, with one foot ahead.',
        },
      },
      { say: 'Rome loved Greek art. Many Greek masterpieces survive only as Roman marble copies, because most bronze originals were later melted down.' },
      {
        explain: {
          ask: 'In your own words: how was the purpose of Egyptian art different from the Greek ideal of the body?',
          look: ['afterlife', 'gods', 'rules', 'ideal', 'body', 'natural'],
          model: 'Egyptian art followed fixed rules to serve the gods and the afterlife, so each part of a figure was shown clearly and permanently. Greek art studied and idealized the living body, moving toward naturalness.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the long thousand years when artists served the Church, and then the explosion called the Renaissance.' },
    ],
    recap: [
      'Cave paintings and small carvings are tens of thousands of years old. Why they were made is guessed, not known.',
      'Egyptian art followed fixed rules (composite view, scale by rank, a grid) to serve the gods and the afterlife.',
      'Greek sculpture moved from stiff Archaic figures to the living contrapposto of the Classical age, then to Hellenistic drama.',
      'Always ask who made a work, for whom, and why.',
    ],
    words: [
      { term: 'composite view', means: 'Egyptian way of showing each body part from its clearest angle' },
      { term: 'hierarchy of scale', means: 'drawing more important people larger than less important ones' },
      { term: 'kouros', means: 'a Greek Archaic statue of a standing young man' },
      { term: 'contrapposto', means: 'a pose with weight on one leg, tilting hips and shoulders' },
      { term: 'Hellenistic', means: 'Greek art of the later period, full of motion and emotion' },
      { term: 'slip', means: 'runny fine clay used to paint on pots' },
    ],
    homework: {
      deed: 'Look closely at one ancient object online and write what you notice',
      how: 'Search a museum website (the Metropolitan Museum of Art, the British Museum or the Louvre all have free collections) for one object from Egypt or Greece. Write five things you see, then answer: who made it, who was it for, what was it supposed to do? Write two or three sentences for each, marking which parts are known and which are your guesses.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art103-2',
    title: 'Medieval and Renaissance art',
    minutes: 14,
    goals: [
      'Describe medieval art’s purpose and how it looked',
      'Explain what changed in the Renaissance: perspective, anatomy, patrons',
      'Name three Renaissance masters and one major work of each',
    ],
    steps: [
      {
        say: 'After Rome fell, the Church became the greatest patron of art in Europe. A patron is whoever pays for a work, and patrons shape what gets made.',
        board: {
          title: 'ART 103 · Lesson 2: Medieval to Renaissance',
          lines: [
            'Medieval: art serves faith (about 500 to 1400)',
            'Renaissance: “rebirth” of Greek and Roman ideas',
            'New tools: perspective, anatomy, oil paint',
            'Patrons: the Church, banking families, rulers',
          ],
        },
      },
      {
        say: 'Medieval art was not clumsy. It had other goals. It aimed to show holy truth, not a view out of a window.',
        board: {
          title: 'Medieval art',
          lines: [
            'Byzantine icons and mosaics: gold backgrounds for heaven',
            'Illuminated manuscripts: hand-copied books with painted pages',
            'Book of Kells: a Gospel book by Irish monks, about 800',
            'Cathedrals: stone, and stained glass with stories',
          ],
        },
      },
      { say: 'Gold backgrounds were no mistake. Gold does not belong to any place or time. It says: this is heaven. Size told importance, not distance.' },
      { say: 'Stained glass in a cathedral such as Chartres, in the early 1200s, told Bible stories in colored light to a crowd, most of whom could not read.' },
      {
        check: {
          ask: 'A medieval painting shows a saint much larger than the people kneeling around her, on a flat gold ground. What is the likely reason?',
          replies: [
            'Size shows importance, and gold shows heaven, not the real world',
            'The painter did not know how to draw people the same size',
            'Gold was cheap in the Middle Ages, so it was used everywhere',
          ],
          right: 0,
          why: 'Medieval painters used size and gold as symbols. Like Egyptian artists, they were not failing at realism; they were succeeding at something else.',
        },
      },
      { say: 'Around 1300 the Florentine painter Giotto gave his figures weight and set them in real space. A change was coming, and Florence was its center.' },
      {
        say: 'Then the Renaissance, which means “rebirth,” in the 1400s and 1500s. Artists studied ancient Greek and Roman art and began to study nature itself.',
        board: {
          title: 'What changed in the Renaissance',
          lines: [
            'Linear perspective: Brunelleschi, in Florence, c. 1415–20',
            'Anatomy: artists studied bodies to draw them truly',
            'Oil paint: slow-drying, rich, blendable (Jan van Eyck)',
            'Patrons: Medici bankers, popes, dukes, city councils',
            'The artist: from craftsman toward celebrated genius',
          ],
        },
      },
      { say: 'Wealth mattered. Florence grew rich on trade and banking, and families like the Medici paid for art to show off their taste and power.' },
      {
        lab: {
          title: 'The ideal human, measured',
          at: 1,
          intro: 'Come to the model’s stand. Leonardo drew an ideal body about 1490 from an old Roman text. Cosmo will help us test it.',
          steps: [
            {
              do: 'Have Cosmo stretch both arms out wide',
              see: 'Cosmo stands tall, arms straight out to the sides. You hold a cord from fingertip to fingertip.',
            },
            {
              do: 'Hold the cord against his height',
              see: 'The cord is almost exactly as long as he is tall. That is a rough rule of thumb for adults, and not exact for everyone.',
            },
            {
              do: 'Ask what Leonardo was showing',
              ask: 'Leonardo’s Vitruvian Man fits a figure in a circle and a square. What is the main idea?',
              replies: [
                'The human body follows harmonious proportions that can be measured',
                'The body is just a symbol of the Church',
                'Artists should hide the body’s proportions',
              ],
              right: 0,
              why: 'Leonardo took the Roman writer Vitruvius’s claim that the body has ideal proportions and drew it. Renaissance artists believed careful measuring could reveal beauty.',
            },
            {
              do: 'Ask Cosmo to rest his weight on one leg',
              see: 'Cosmo shifts his weight to one leg. His hips tilt one way and his shoulders the other. The pose looks relaxed and alive.',
            },
            {
              do: 'Name the pose',
              ask: 'Michelangelo’s David (1501–1504) stands this way. Where did this pose come from?',
              replies: [
                'Classical Greek sculpture’s contrapposto',
                'Egyptian tomb painting',
                'Medieval icons',
              ],
              right: 0,
              why: 'Renaissance artists revived Greek ideas. David’s weight on one leg is contrapposto, borrowed from Classical sculpture and made monumental in marble.',
            },
          ],
          record: 'In your own words: what did Renaissance artists borrow from the Greeks, and what did they add?',
          after: 'The Renaissance looked back to look forward. Greek ideas plus measuring, anatomy and perspective made a new kind of picture.',
        },
      },
      {
        say: 'Three names you should know. Leonardo da Vinci, Michelangelo and Raphael worked in the early 1500s, and each is known for a different strength.',
        board: {
          title: 'Three masters',
          lines: [
            'Leonardo: Last Supper (c. 1495–98), Mona Lisa (from c. 1503)',
            'Michelangelo: David (1501–04), Sistine Chapel ceiling (1508–12)',
            'Raphael: The School of Athens (c. 1509–11)',
            'In the north: Jan van Eyck, Albrecht Dürer (prints)',
          ],
        },
      },
      { say: 'In the Sistine Chapel in Rome, Michelangelo painted a vast ceiling in fresco, on wet plaster. His 17-foot David was made for Florence.' },
      { say: 'About 1450 Gutenberg’s printing press in Germany began to spread books, and prints too. Dürer’s engravings carried the new ideas far.' },
      { say: 'Raphael’s School of Athens puts Greek thinkers in a grand building drawn in careful perspective. It is the Renaissance’s favorite idea in one picture.' },
      {
        check: {
          ask: 'Which of these shows a Renaissance invention at work?',
          replies: [
            'A painted floor tiling that shrinks toward one vanishing point',
            'A saint floating on a flat gold background',
            'A cave painting of a bison',
          ],
          right: 0,
          why: 'Linear perspective, worked out in Florence in the early 1400s, makes lines vanish toward a point. Flat gold is medieval, and the bison is prehistoric.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write two ways a Renaissance painting differs from a medieval one.',
          example: 'A Renaissance painting uses perspective to show deep space and shows bodies with real anatomy. Medieval ones use gold and size to show meaning.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the story speeds up. Kings, merchants, revolutions and a new invention, the camera, all change what a painter is for.' },
    ],
    recap: [
      'Medieval art served faith, using symbols such as gold backgrounds, scale by importance, manuscripts and stained glass.',
      'The Renaissance (1400s–1500s) revived Greek and Roman ideas and added perspective, anatomy and oil paint.',
      'Patrons (the Church, and rich families such as the Medici) shaped what artists made.',
      'Leonardo, Michelangelo and Raphael are the best-known masters of the High Renaissance.',
    ],
    words: [
      { term: 'patron', means: 'a person or group that pays for art' },
      { term: 'illuminated manuscript', means: 'a hand-copied book with painted decoration, often with gold' },
      { term: 'Renaissance', means: 'a time of rebirth: renewed interest in Greek and Roman ideas and in nature' },
      { term: 'linear perspective', means: 'a system that makes parallel lines meet at a vanishing point' },
      { term: 'fresco', means: 'a painting made on wet plaster of a wall or ceiling' },
    ],
    homework: {
      deed: 'Compare one medieval and one Renaissance image of the same subject',
      how: 'Search a museum website for “Madonna and Child” or “The Annunciation,” and pick one medieval example and one from the 1400s or 1500s. Print or write the two titles. Make a two-column list of what differs: background, size of figures, space, anatomy, light. Finish with one sentence: which looks more like a window, and which more like a symbol?',
      link: 'https://artsandculture.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art103-3',
    title: 'Baroque to Impressionism and modernism',
    minutes: 14,
    goals: [
      'Describe the Baroque, Neoclassical, Romantic and Realist styles in a line each',
      'Explain how the camera and tube paint helped bring about Impressionism',
      'Say what Cubism and abstract art broke with',
    ],
    steps: [
      {
        say: 'From about 1600 to 1900, styles came and went faster and faster. Each reacted to the one before, so we will move quickly and look for reasons.',
        board: {
          title: 'ART 103 · Lesson 3: Baroque to modernism',
          lines: [
            'Baroque (1600s): drama, light, power',
            'Neoclassical, Romantic, Realist: order, feeling, truth',
            'Impressionism (1870s): light and the passing moment',
            'Modernism: breaking the rules on purpose',
          ],
        },
      },
      {
        say: 'Baroque art is about drama. Caravaggio used strong contrast, chiaroscuro, light and dark, as if a spotlight hit a stage.',
        board: {
          title: 'Baroque',
          lines: [
            'Drama, motion, strong light and dark (chiaroscuro)',
            'Caravaggio, Artemisia Gentileschi (Italy), Rembrandt (Dutch)',
            'Courts and the Church wanted grandeur: Versailles',
            'Dutch merchants bought portraits and still lifes',
          ],
        },
      },
      { say: 'The Dutch Republic had no king and plain Protestant churches, so its painters sold to merchants and townspeople: portraits, home scenes, still lifes.' },
      {
        say: 'Then reactions pile up. Neoclassicism, about 1780, wanted order and Greek virtue. Romanticism wanted feeling and nature. Realism, ordinary life.',
        board: {
          title: 'Reactions, 1780–1860',
          lines: [
            'Neoclassical: calm, Greek/Roman themes (Jacques-Louis David)',
            'Romantic: storms, passion, nature (Delacroix, Turner, Goya)',
            'Realist: workers and farmers, unflattering truth (Courbet)',
            'Each style answered the one before',
          ],
        },
      },
      { say: 'Goya’s Third of May 1808 shows French soldiers shooting Madrid citizens by lantern light. Romantic art could be a protest as well as a mood.' },
      {
        check: {
          ask: 'A huge painting shows a stormy sea, a tiny boat and a feeling of awe. Which style does that suggest?',
          replies: [
            'Romanticism',
            'Neoclassicism',
            'Realism',
          ],
          right: 0,
          why: 'Romantic painters like Turner chose nature’s power and strong emotion. Neoclassicism is cool and ordered, and Realism shows plain everyday scenes.',
        },
      },
      {
        say: 'Two inventions then changed everything. In 1839 the first practical photo process was announced. In 1841 an American painter patented the paint tube.',
        board: {
          title: 'Two inventions',
          lines: [
            'Photography, 1839: a likeness made in minutes',
            'So why would painters spend days copying reality?',
            'Paint tube, 1841: paint kept fresh and portable',
            'Painters could leave the studio and work outdoors',
          ],
        },
      },
      { say: 'Now painters asked a new question. If a camera can record a scene, what can paint do that a camera cannot? Their answer: capture how it feels to see.' },
      {
        say: 'The Impressionists, a group in Paris in the 1870s, painted light itself. The name began as an insult, from Monet’s picture Impression, Sunrise.',
        board: {
          title: 'Impressionism',
          lines: [
            'Monet, Renoir, Morisot, Cassatt, Degas',
            'Quick visible brushstrokes, bright color, no outlines',
            'Outdoor scenes, modern life: cafes, trains, boats',
            'First group show, Paris, 1874',
          ],
        },
      },
      {
        lab: {
          title: 'Standing back from a painting',
          at: 0,
          intro: 'Come to the demonstration table. Two panels are propped up: one painted in Impressionist dabs, one smooth. Let’s see them up close and far.',
          steps: [
            {
              do: 'Look at the dabbed panel up close',
              see: 'Close up it is a pile of separate strokes: orange, pink, blue-violet, a streak of yellow. Nothing has an outline. It looks like a mess.',
            },
            {
              do: 'Step back ten feet',
              see: 'The strokes blend in your eye into a sunset glowing on water. The edges seem to soften and shimmer. It looks more like light than the smooth panel does.',
            },
            {
              do: 'Think about the strokes',
              ask: 'Why did Impressionists leave the strokes visible instead of blending them smooth?',
              replies: [
                'To catch a quick impression of changing light and let the eye do the blending',
                'Because they were not skilled enough to blend paint',
                'Because the government banned smooth painting',
              ],
              right: 0,
              why: 'Light changes in minutes. Working fast with separate strokes caught the moment, and side-by-side strokes of color can look livelier than the same paints blended smooth.',
            },
            {
              do: 'Compare the smooth panel',
              see: 'It shows no brushstrokes. The edges are crisp and everything is in careful detail. This is what the official Paris Salon preferred in those years.',
            },
          ],
          record: 'In your own words: why might a viewer in the 1870s have called the dabbed panel unfinished?',
          after: 'That was the first reaction. Monet’s group did not give in, and today their work is among the most loved in the world.',
        },
      },
      { say: 'Monet painted the same haystacks and the same cathedral again and again, in different light. His subject was never the object. It was the light.' },
      {
        say: 'After the Impressionists came the Post-Impressionists, who each pushed a different way. Then, in the 1900s, modern artists broke the rules on purpose.',
        board: {
          title: 'Post-Impressionism and modernism',
          lines: [
            'Seurat: tiny dots of color. Van Gogh: feeling in thick paint',
            'Cézanne: the structure of shapes under what we see',
            'Cubism (Picasso, Braque, from c. 1907): many views at once',
            'Kandinsky, about 1910: abstract art, no recognizable subject',
            'Duchamp, 1917: a signed urinal, “Fountain,” asks what art is',
          ],
        },
      },
      { say: 'Cubism shows a guitar from front, side and above at once, in one picture. It drops the single viewpoint perspective had held since Brunelleschi.' },
      {
        check: {
          ask: 'A portrait shows a woman’s nose in profile and both eyes facing front, with her face broken into angled planes. Which movement is it closest to?',
          replies: [
            'Neoclassicism',
            'Cubism',
            'Impressionism',
          ],
          right: 1,
          why: 'Showing several viewpoints of one object at the same time, broken into planes, is the mark of Cubism. Neoclassicism is smooth and ideal, and Impressionism is about light.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did the camera change what painters tried to do?',
          look: ['photograph', 'likeness', 'record', 'light', 'feeling', 'impression'],
          model: 'Once a camera could record a likeness quickly, painters stopped competing at copying and explored what a camera could not: the feeling of light, color, emotion, multiple viewpoints and ideas.',
        },
      },
      { pause: PAUSE },
      { say: 'So art became a conversation, each generation answering the last. In the final lesson you meet today’s art and art from outside Europe.' },
    ],
    recap: [
      'Baroque art used drama and strong light; Neoclassical, Romantic and Realist styles each reacted to the one before.',
      'Photography (1839) and the paint tube (1841) helped push painters toward painting light and feeling.',
      'Impressionists used quick visible strokes and bright color to catch a passing impression.',
      'Cubism and abstract art broke with a single viewpoint and with realistic subjects.',
    ],
    words: [
      { term: 'chiaroscuro', means: 'strong contrast of light and dark in a picture' },
      { term: 'Impressionism', means: 'a style of quick strokes and bright color that catches changing light' },
      { term: 'Post-Impressionism', means: 'the varied styles that came after the Impressionists' },
      { term: 'Cubism', means: 'a style showing an object from many viewpoints at once' },
      { term: 'abstract art', means: 'art that does not show recognizable things' },
      { term: 'ready-made', means: 'an ordinary object presented as art, like Duchamp’s Fountain' },
    ],
    homework: {
      deed: 'Match three artworks to their styles and say why',
      how: 'Open a museum site and choose three paintings from three different movements in this lesson (for example Baroque, Impressionist and Cubist). For each, write its title and artist, name the movement, and give two things you can see that mark it, such as strong light and dark, visible brushstrokes or broken planes.',
      link: 'https://artsandculture.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art103-4',
    title: 'Contemporary art and art beyond Europe',
    minutes: 14,
    goals: [
      'Describe what contemporary artists do that earlier artists did not',
      'Name major traditions of Asia, the Islamic world and West Africa',
      'Write a short paragraph that analyzes one artwork',
    ],
    steps: [
      {
        say: 'We finish with two big ideas. Art after 1945 changed what art can be. And Europe is only one chapter, so we look at what was made elsewhere.',
        board: {
          title: 'ART 103 · Lesson 4: Today and the wider world',
          lines: [
            'Contemporary: Pop, conceptual, installation, video',
            'Art as ideas, as places, as politics',
            'Traditions of China, Japan, the Islamic world, Africa',
            'How to analyze one artwork in a paragraph',
          ],
        },
      },
      {
        say: 'After the Second World War, New York became the art world’s center. Pollock poured paint, Rothko painted fields of color, Warhol used soup cans.',
        board: {
          title: 'Art after 1945',
          lines: [
            'Abstract Expressionism (1940s–50s): Pollock, Rothko',
            'Pop art (1960s): Warhol’s Campbell’s Soup Cans, 1962',
            'Conceptual art: the idea matters more than the object',
            'Installation, performance, video, digital: any medium',
          ],
        },
      },
      { say: 'Warhol took ordinary, mass-produced things and put them in a gallery. Pop art asked: does art have to be rare and precious?' },
      { say: 'Artists also took on politics and identity. Judy Chicago’s Dinner Party (1979) set a table for 39 women from history and myth.' },
      { say: 'Maya Lin designed the Vietnam Veterans Memorial in Washington while still a college student. Dedicated in 1982, it is a black granite wall of names.' },
      {
        check: {
          ask: 'An artist writes a set of instructions on paper, and assistants draw the wall painting from them. Which idea does this show?',
          replies: [
            'Conceptual art: the idea can be the artwork',
            'Cave painting: art should copy animals',
            'Impressionism: capture the light',
          ],
          right: 0,
          why: 'In conceptual art, the plan or idea is the heart of the work, and making the object can be done by someone else. Sol LeWitt’s wall drawings worked this way.',
        },
      },
      {
        say: 'Now beyond Europe. In China, painting, calligraphy and poetry were joined. Song dynasty scroll landscapes make a person tiny among mountains.',
        board: {
          title: 'China and Japan',
          lines: [
            'China: ink landscape scrolls; calligraphy as high art',
            'Fan Kuan’s landscape, c. 1000: huge mountain, tiny travelers',
            'Japan: ukiyo-e, woodblock prints of the “floating world”',
            'Hokusai’s Great Wave, c. 1831, made by artist, carver, printer',
          ],
        },
      },
      { say: 'A woodblock print took a team. The artist drew, a carver cut the blocks, a printer pressed them in color. Copies sold cheaply by the thousand.' },
      { say: 'Those prints crossed the sea. Monet collected them, and Van Gogh copied some. European artists learned from Japanese flat color and bold cropping.' },
      {
        say: 'The Islamic world built its own great arts on faith and geometry. Calligraphy of the Quran is a high art, and tile and carved stone fill buildings.',
        board: {
          title: 'The Islamic world and West Africa',
          lines: [
            'Calligraphy, geometric patterns and arabesques',
            'The Alhambra in Granada: carved stucco and tile',
            'Persian and Indian books also show painted people',
            'Ife (Yoruba) bronze heads and Benin brass plaques, Nigeria',
          ],
        },
      },
      { say: 'In West Africa, the Ife kingdom cast lifelike bronze heads. The Benin kingdom decorated its palace with brass plaques showing kings and warriors.' },
      { say: 'In 1897 British soldiers took thousands of Benin works. Some are now being returned, which is called repatriation. The debate goes on.' },
      {
        check: {
          ask: 'Why do we use the term “ukiyo-e” instead of just “Japanese painting”?',
          replies: [
            'Because it names a specific woodblock print tradition of everyday life',
            'Because it means any painting made in Japan',
            'Because it is an old word for Japanese sculpture',
          ],
          right: 0,
          why: 'Ukiyo-e means “pictures of the floating world” and refers to prints and paintings of city life, actors and landscapes. Precise names help us avoid lumping traditions together.',
        },
      },
      {
        say: 'Last: how to look at one work and write about it. A short analysis has three moves, and you can use them on a painting, a poster or a photo.',
        board: {
          title: 'Analyze one artwork in three moves',
          lines: [
            '1. Describe: what do you see? Name the work and maker',
            '2. Analyze: how is it made? Line, color, composition',
            '3. Interpret: what does it mean, and why? Use “because”',
            'Always point to something you can actually see',
          ],
        },
      },
      {
        code: {
          title: 'Analyze an artwork',
          kind: 'write',
          prompt: 'In 70 to 160 words, analyze one artwork. Use a work you know, or Hokusai’s The Great Wave: a huge curling wave over three boats, with a small Mount Fuji behind. Describe, analyze with an element of design, and interpret using “because.”',
          starter: 'It is a nice picture.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Names an element of design (line, color, shape, space, texture, value or composition)', uses: '\\b(?:line|lines|color|colors|shape|shapes|space|texture|value|composition|contrast|balance)\\b', flags: 'i' },
            { name: 'Says what you see (shows, depicts or I see)', uses: '\\b(?:shows|depicts|I see|we see|pictures)\\b', flags: 'i' },
            { name: 'Gives a reason with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Avoids empty words like “nice” and “pretty”', lacks: '\\b(?:nice|pretty|beautiful picture)\\b', flags: 'i' },
          ],
          hints: [
            'Start by describing: name the work and artist, and say what it shows.',
            'Then pick one element of design (line, color or composition) and say what it does. End with what it might mean, using “because.”',
          ],
          solution: 'Hokusai’s The Great Wave, a woodblock print from about 1831, shows a huge wave curling over three small boats, with Mount Fuji tiny in the distance. The line of the wave curves like a claw, and the deep blue and white contrast with the pale sky, so the eye goes straight to the wave. The small mountain is calm and steady beside it. I think the print is about nature’s power over people, because the rowers are dwarfed by the wave, while the mountain suggests something that lasts.',
          review: 'Look for the three moves in order: a clear description naming the work, one analysis tied to an element of design, and an interpretation with a reason grounded in what is visible.',
          after: 'Describe, analyze, interpret. A museum guide does exactly that, and now so can you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name one tradition from outside Europe and one thing you would like to see in person.',
          example: 'I would like to see the Alhambra, because its patterns are made of geometry and carved so finely.',
        },
      },
      { pause: PAUSE },
      { say: 'You now carry a map of art from the caves to today. Use it in museums, in ads and on your phone: ask who made it, for whom, and why.' },
    ],
    recap: [
      'After 1945, art widened: Abstract Expressionism, Pop, conceptual art, installation, performance, video and digital work.',
      'Contemporary artists took up identity, politics and ideas, as in Chicago’s Dinner Party and Lin’s Vietnam Veterans Memorial.',
      'China, Japan, the Islamic world and West Africa each built great traditions, with their own purposes and techniques.',
      'To analyze a work: describe it, analyze how it is made, and interpret what it means, with a reason you can see.',
    ],
    words: [
      { term: 'Pop art', means: 'art of the 1960s that used ordinary mass-produced images' },
      { term: 'conceptual art', means: 'art in which the idea matters more than the made object' },
      { term: 'installation', means: 'an artwork that fills a space you can walk into' },
      { term: 'ukiyo-e', means: 'Japanese woodblock prints and paintings of the “floating world” of city life' },
      { term: 'calligraphy', means: 'beautiful, expressive writing as an art' },
      { term: 'repatriation', means: 'returning an artwork to the place or people it came from' },
    ],
    homework: {
      deed: 'Write a 100-word analysis of one artwork you can see in person or online',
      how: 'Pick one artwork: at a museum or gallery if you can, otherwise from a museum site. Spend five minutes looking before you write. Then write about 100 words with three parts: what you see, how it is made (line, color, composition), and what you think it means and why. Read it to a friend and see whether they can picture it.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'art103-5',
    title: 'Placing an unknown work in time',
    minutes: 13,
    goals: [
      'Date an unfamiliar work from four kinds of clues',
      'Use rule-outs, such as a train or a paint tube, to set the earliest date',
      'State a date with a confidence level and reasons, not a bare guess',
    ],
    steps: [
      {
        say: 'Last unit you learned the styles. Now use them like a detective: given an image you have never seen, place it in time and say how sure you are.',
        board: {
          title: 'ART 103 · Lesson 5: Placing a work in time',
          lines: [
            'Clue 1: subject (what is shown)',
            'Clue 2: materials and technique',
            'Clue 3: style (how it is shown)',
            'Clue 4: context (where it was found, who it served)',
            'Then say: probably X, because Y',
          ],
        },
      },
      { say: 'Start with materials. Gold leaf and egg tempera on a wood panel point to medieval or early Renaissance art. Oil paint on canvas points later.' },
      { say: 'Worked case one: a small painting of a saint on a flat gold background. The figure is stiff, and the halo is a plain gold disk. What would you say?' },
      {
        say: 'Gold ground, flat figure, halo, tempera on wood: probably the 1300s or earlier. Subject and style agree, so my confidence is high.',
        board: {
          title: 'Worked case one',
          lines: [
            'Subject: a saint with a halo',
            'Materials: tempera and gold on a wood panel',
            'Style: flat, stiff, gold background',
            'Verdict: probably 1300s or earlier. Confidence: high',
          ],
        },
      },
      { say: 'Some clues rule dates out. Metal paint tubes came into use in the 1840s. A painter who worked outdoors with tube colors cannot be older than that.' },
      { say: 'Anything that could not exist yet sets the earliest date: a steam train, a photograph, a lightbulb. A work cannot be older than what it shows.' },
      { say: 'Worked case two: short, visible brushstrokes, a hayfield in bright light, no hard outlines, painted outdoors. Which movement, and roughly when?' },
      {
        say: 'Impressionism, most likely the 1870s or 1880s in France. Visible strokes, light and an everyday subject all agree. I would also look for tube paint.',
        board: {
          title: 'Worked case two',
          lines: [
            'Subject: a hayfield, an everyday scene',
            'Technique: short strokes, outdoors, tube paint',
            'Style: light first, no hard outlines',
            'Verdict: probably 1870s–80s, France. Confidence: good',
          ],
        },
      },
      {
        check: {
          ask: 'A painting in a medieval style shows a man holding a smartphone. What is the best conclusion?',
          replies: [
            'It was made in the 1300s, because the style says so',
            'It is modern work in a borrowed style, since a phone sets the earliest date',
            'The phone must be a later repaint of nothing at all',
          ],
          right: 1,
          why: 'A phone could not exist in the 1300s, so the picture cannot be that old. Artists can borrow old styles, so style alone gives only a range of dates.',
        },
      },
      {
        say: 'Now the trap: revival. A calm statue in contrapposto might be Greek, a Roman copy, a Renaissance piece or a neoclassical one made around 1800.',
        board: {
          title: 'Revivals: why style gives a range',
          lines: [
            'Greek original: calm contrapposto, about 440 BCE',
            'Roman copy: the same look, made later',
            'Neoclassical: the same look again, about 1800',
            'So look for a second clue before you decide',
          ],
        },
      },
      { say: 'So style gives a range, not a year. Context breaks the tie: where it was found, what stone or paint, what tools, and any inscription or record.' },
      { say: 'State how sure you are. “Probably 1870s, because of the light and the tube-paint look” beats “definitely 1874” with no reasons.' },
      { say: 'One more habit: across BCE and CE you count down on the BCE side. From 1350 BCE to 447 BCE is a gap you subtract, not a sum you add.' },
      {
        solve: {
          title: 'The gap between Akhenaten and the Parthenon',
          prompt: 'Akhenaten changed Egyptian style around 1350 BCE. The Parthenon was begun in 447 BCE. About how many years lie between the two?',
          answer: 903,
          unit: 'years',
          hints: [
            'Both dates are BCE, so the years count down toward zero. Subtract the smaller from the larger.',
            '1350 − 447 = ?',
          ],
          solution: 'Both dates count down toward the year 1, so you subtract: 1350 − 447 = 903 years. Only a date that crosses from BCE to CE needs adding.',
          after: 'Right. Most dating errors with BCE years come from adding when you should subtract.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Sorting three pinned prints',
          at: 0,
          intro: 'Come over to the demonstration table. Three prints are pinned up, labels covered. Let’s date them from the clues, one at a time.',
          steps: [
            {
              do: 'Study print A: a smoky station',
              see: 'The roof of a railway station melts into color. Steam hangs in the air, and the strokes are short and visible, with no hard outlines.',
            },
            {
              do: 'Decide what the train tells you',
              ask: 'Print A shows a steam locomotive. What does that clue tell you?',
              replies: [
                'It cannot be older than the early 1800s, when steam railways began',
                'It must be from the 1500s',
                'Trains tell you nothing about dates',
              ],
              right: 0,
              why: 'Steam railways began in the early 1800s, so a picture of one cannot be older. A rule-out sets the earliest date, and the style then narrows it.',
            },
            {
              do: 'Study print B: a stiff figure in profile',
              see: 'A tall king stands in profile with his eye and chest facing front. A smaller servant stands beside him. It looks like a painted relief.',
            },
            {
              do: 'Decide how far style takes you',
              ask: 'Print B follows the Egyptian rules. Why is style alone a weak way to date it?',
              replies: [
                'Egyptian style stayed so steady for centuries that it gives a very wide range',
                'Egyptian art was never dated',
                'The style changed every year',
              ],
              right: 0,
              why: 'Egyptian workshops kept the same rules for about three thousand years. You need other clues, such as the king’s name, the materials or where it was found.',
            },
            {
              do: 'Read the label for print C',
              see: 'Print C is a soft portrait with deep space behind the sitter. The label reads: oil on canvas, Venice, 1500s. It matches what you guessed.',
            },
          ],
          record: 'In your own words: which of the four clues was strongest for each print?',
          after: 'Good sorting. Notice that no single clue did it. It was always two or three clues agreeing.',
        },
      },
      {
        check: {
          ask: 'Which statement is the best way to report a date?',
          replies: [
            'It is 1874, because it looks like 1874',
            'It is probably 1870s: short strokes, tube paint and a daily subject agree',
            'I cannot say anything without the museum label',
          ],
          right: 1,
          why: 'A good date is a range with a confidence word and two or three reasons. It can be checked and corrected, which is what makes it useful.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four dating clues and give one example of each.',
          example: 'Subject: a train. Materials: tempera on wood. Style: gold background and flat figures. Context: found in a tomb.',
        },
      },
    ],
    recap: [
      'Date a work from four clues: subject, materials, style and context, and prefer several that agree.',
      'Rule-outs set the earliest date: nothing can be older than the thing it shows or the material it is made of.',
      'Styles come back in revivals, so style alone gives a range. Say “probably” and give your reasons.',
      'Across BCE years you subtract, since the numbers count down toward the year 1.',
    ],
    words: [
      { term: 'rule-out', means: 'a clue that sets the earliest possible date, such as a train in the scene' },
      { term: 'anachronism', means: 'something shown that did not yet exist in the time the work claims' },
      { term: 'revival', means: 'a later return to an older style, as in neoclassical art' },
      { term: 'tempera', means: 'paint made with egg yolk, common before oil paint spread' },
      { term: 'confidence', means: 'how sure you are, stated in words and backed by reasons' },
    ],
    homework: {
      deed: 'Date three unfamiliar artworks from clues, then check yourself',
      how: '1. On a museum collection site, open three objects without reading their labels (scroll past, or cover the text with a sheet of paper).\n2. For each, write your guess at the date, two clues you used, and one word for your confidence (high, good or low).\n3. Now read the labels and mark each guess right, close or wrong.\n4. Write one sentence on the clue that misled you most, and keep the page.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'art103-6',
    title: 'Following the money: reading a commission',
    minutes: 13,
    goals: [
      'Work out who paid for a work and what they wanted from it',
      'Spot a donor portrait and say what it means',
      'Read the money terms of a simple contract',
    ],
    steps: [
      {
        say: 'Art costs money to make. Someone paid for the paint, the studio and the time, and what they wanted shows up in the finished work.',
        board: {
          title: 'ART 103 · Lesson 6: Following the money',
          lines: [
            'Church: altarpieces, saints, prayers',
            'Courts and families: portraits, power',
            'Merchants and open markets: still lifes, scenes',
            'Dealers, galleries and grants: the modern mix',
            'Always ask: who paid, and for what?',
          ],
        },
      },
      {
        say: 'Take a famous case. Pope Julius II hired Michelangelo to paint the ceiling of the Sistine Chapel in Rome. He worked on it from 1508 to 1512.',
        board: {
          title: 'A famous commission',
          lines: [
            'Patron: Pope Julius II',
            'Artist: Michelangelo, painting 1508–1512',
            'Subject: scenes from Genesis',
            'Place: the Sistine Chapel, Rome',
          ],
        },
      },
      { say: 'The subject was the Church’s own story, scenes from Genesis. The patron set the theme, and the artist solved how to paint it on a curved ceiling.' },
      { say: 'Worked case two: a big altarpiece with a small kneeling man in a corner. He is the donor, the person who paid. He bought a place in the picture.' },
      { say: 'Donor portraits were common in medieval and Renaissance Europe. The donor is usually smaller than the saints: the hierarchy of scale again.' },
      {
        say: 'Worked case three: the Netherlands in the 1600s. Its public church was Protestant and kept pictures out, so churches ordered few paintings.',
        board: {
          title: 'Who paid shapes what was made',
          lines: [
            'Italy: churches and rulers ordered big altarpieces',
            'Dutch Republic: townspeople bought for their homes',
            'Result: portraits, landscapes, still lifes',
            'Different buyers, different subjects',
          ],
        },
      },
      { say: 'A still life with a half-peeled lemon, a silver cup and a pocket watch told its owner two things: look how well off you are, and time is running out.' },
      {
        check: {
          ask: 'A big altarpiece shows a small kneeling man in the corner, in a good robe, hands folded. Who is he most likely?',
          replies: [
            'The saint’s brother',
            'The donor who paid for the altarpiece',
            'The painter’s apprentice',
          ],
          right: 1,
          why: 'A small, kneeling, well-dressed figure at the edge is the usual sign of a donor. Showing him smaller than the saints also shows the order of importance.',
        },
      },
      { say: 'Notice what money changes. Where a patron sets the subject, the artist works inside it. Where artists sell on an open market, they choose more.' },
      { say: 'Dealers changed it again. In 1800s Paris, Paul Durand-Ruel bought Impressionist paintings when the official Salon often would not show them.' },
      { say: 'Today the money is mixed: galleries, museums, collectors, grants, and clients who hire designers and illustrators. Same question, new answers.' },
      { say: 'A contract was the artist’s rulebook. Many named the subject, size and schedule, and paid in installments. Try the arithmetic of an imaginary one.' },
      {
        solve: {
          title: 'An imagined altarpiece contract',
          prompt: 'An imagined contract pays 1,200 florins for an altarpiece. One third is paid on signing. The rest is paid in four equal installments. How much is each installment?',
          answer: 200,
          unit: 'florins',
          hints: [
            'First find one third of 1,200. That is paid on signing.',
            '1,200 − 400 = 800 is left. Divide that by 4.',
          ],
          solution: 'One third of 1,200 is 400, paid on signing. That leaves 800. Four equal installments: 800 ÷ 4 = 200 florins each.',
          after: 'Right. Installments kept an artist working and kept the patron in control of the finish.',
        },
      },
      {
        say: 'Here is your toolkit for any commission. Four questions, in order. They work for a cathedral window and for a movie poster.',
        board: {
          title: 'Reading a commission',
          lines: [
            'Who paid? (the patron)',
            'What did they want it to do?',
            'What did they get to decide?',
            'What did the artist decide anyway?',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Who paid, and how can you tell?',
          kind: 'write',
          prompt: 'A merchant family in Florence ordered an altarpiece of the Virgin and Child for their chapel. In one corner, small and kneeling, are the merchant and his wife. In three to five sentences, say who paid, what they wanted, and how the picture shows it.',
          starter: 'It is a nice altarpiece.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the patron, donor or the one who paid', uses: 'patron|donor|paid|commission' },
            { name: 'Ties the picture to the reason with because, so or shows', uses: 'because|\\bso\\b|shows|show' },
            { name: 'Mentions the kneeling figures', uses: 'kneel' },
          ],
          hints: [
            'Start with who paid: the merchant family, and what they ordered.',
            'Say what they wanted: a prayer place, and a way to be remembered.',
            'Point at the evidence: the small kneeling figures in the corner, drawn smaller than the Virgin.',
          ],
          solution: 'The merchant family paid for this altarpiece, so they are its patron. They wanted a holy picture for their family chapel, and they wanted to be remembered there. The proof is in the corner, where the merchant and his wife kneel, small and facing the Virgin. Their size shows that they rank below the holy figures, and their presence shows that they paid.',
          review: 'Look for the patron named, the want stated, and a visible detail used as evidence.',
          after: 'That is the whole method: who paid, what they wanted, and the detail that shows it.',
        },
      },
      {
        check: {
          ask: 'Which is the best evidence that a patron shaped a painting?',
          replies: [
            'The painting is large',
            'The contract names the subject, size and materials',
            'The painting is famous today',
          ],
          right: 1,
          why: 'A contract is a record of what the patron asked for. Size and fame alone do not show who decided what, though they can be clues to follow up.',
        },
      },
      {
        note: {
          prompt: 'In your own words: pick a modern work (a movie poster, an album cover, a mural) and say who paid for it and what they wanted.',
          example: 'A band paid for its album cover. They wanted people to recognize the band in a store, so the cover has big, bold letters.',
        },
      },
    ],
    recap: [
      'Ask first who paid and what they wanted. The answer explains subject, size, materials and even who is shown.',
      'A small kneeling figure at the edge of a religious picture is usually the donor.',
      'Who the buyers are changes what gets made: churches ordered altarpieces, Dutch townspeople bought still lifes.',
      'A commission contract names subject, size, materials and installments. It is the clearest evidence of what the patron wanted.',
    ],
    words: [
      { term: 'commission', means: 'a work ordered and paid for in advance by a patron' },
      { term: 'donor portrait', means: 'a small image of the person who paid, placed in a religious work' },
      { term: 'installment', means: 'one of several payments that together cover the price' },
      { term: 'still life', means: 'a picture of arranged objects such as fruit, cups and flowers' },
      { term: 'dealer', means: 'a person who buys and sells art, and who may promote an artist' },
    ],
    homework: {
      deed: 'Find the patron behind three artworks and write what each one wanted',
      how: '1. On a museum site, choose three works: a religious work, a portrait, and something made in the last hundred years.\n2. For each, look in the credit line or the notes for who ordered, paid for or gave it. If the page does not say, write “not stated”.\n3. Write two sentences per work: who paid or bought, and what that buyer probably wanted.\n4. Point to one visible detail in each work that fits your answer.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'art103-7',
    title: 'Comparing two works with a point',
    minutes: 14,
    goals: [
      'Choose two works that can be fairly compared',
      'Turn a list of differences into a thesis with a so-what',
      'Organize a comparison point by point',
    ],
    steps: [
      {
        say: 'Comparing is the oldest tool in art history. Put two works side by side, and each makes the other easier to see.',
        board: {
          title: 'ART 103 · Lesson 7: Comparing two works',
          lines: [
            'Same subject or job, different answers',
            'List differences, then ask: so what?',
            'A comparison needs a point (a thesis)',
            'Use whereas, while, both, because',
          ],
        },
      },
      { say: 'Pick works that share something: the same subject, the same job, or the same time. If they share nothing, your comparison will have no point.' },
      { say: 'Worked case: an Archaic kouros and the Classical Spear Bearer by Polykleitos, from about 440 BCE. Both show a standing, nude young man.' },
      { say: 'Now list the differences. The kouros stands stiff, weight even, one foot forward. The Spear Bearer shifts his weight, and his hips and shoulders tilt.' },
      {
        say: 'Polykleitos also wrote a book on proportion, now lost, and this statue was seen as its example. Roman copies are how we know it.',
        board: {
          title: 'Kouros and Spear Bearer',
          lines: [
            'Kouros: weight even, frontal, stiff, a smile',
            'Spear Bearer: weight on one leg, relaxed, alive',
            'Both: standing nude young man, idealized body',
            'Spear Bearer survives in Roman marble copies',
          ],
        },
      },
      { say: 'A list is not yet a comparison. Ask “so what?” What do the differences add up to? Here: Greek sculptors learned to show a body that could move.' },
      {
        say: 'That answer is your thesis. A thesis is a sentence that makes a point someone could argue with, and then you prove it with the details.',
        board: {
          title: 'A thesis for a comparison',
          lines: [
            'Between A and B, [what changed or differed],',
            'which shows [the so-what].',
            'Test: could a reasonable person disagree?',
            'If not, it is a fact, not a thesis',
          ],
        },
      },
      { say: 'A quick habit: say your thesis aloud in one breath. If it takes two sentences, it holds two ideas. Keep the one you can prove from the works.' },
      {
        check: {
          ask: 'Which sentence is the strongest thesis for comparing the kouros and the Spear Bearer?',
          replies: [
            'Both of these are Greek statues of men',
            'The kouros is older than the Spear Bearer',
            'The Spear Bearer’s shifted weight makes a body that seems ready to move, unlike the kouros',
          ],
          right: 2,
          why: 'The first two are facts nobody can argue with. The third makes a claim about what the difference does, and the pose gives you evidence to prove it.',
        },
      },
      { say: 'Shape beats shelf. Don’t describe work A and then work B. Go point by point, pose, then proportion, then purpose, with both works in each.' },
      {
        check: {
          ask: 'A draft describes all of work A, then all of work B, and stops. What is the best fix?',
          replies: [
            'Add more adjectives to each description',
            'Go point by point with both works together, and end with a so-what',
            'Describe a third work to fill the space',
          ],
          right: 1,
          why: 'Two separate descriptions leave the reader to do the comparing. Point by point puts both works side by side in each paragraph, and the so-what says why it matters.',
        },
      },
      {
        say: 'Let me show you the pose on a living person. Our model, Cosmo, can take both stances in a minute. Walk over to his stand and watch what his body does.',
        board: {
          title: 'Point by point, not shelf by shelf',
          lines: [
            'Point 1: pose. Kouros, then Spear Bearer',
            'Point 2: proportion. Both again',
            'Point 3: purpose. Both again',
            'End with the so-what',
          ],
        },
      },
      {
        lab: {
          title: 'Two stances on a living model',
          at: 1,
          intro: 'Come over to the model’s stand. Cosmo is going to take two stances, and you will see exactly why Greek sculptors found a new way to stand.',
          steps: [
            {
              do: 'Ask Cosmo to stand square, weight even',
              see: 'He stands with hips and shoulders level, feet side by side. It looks solid and a little stiff, very like a kouros.',
            },
            {
              do: 'Ask him to rest on his right leg',
              see: 'His right hip rises, the left leg relaxes, and his shoulders tilt the other way. Without thinking, he has found contrapposto.',
            },
            {
              do: 'Look along the line of his hips',
              ask: 'When his weight rests on his right leg, which hip is higher?',
              replies: [
                'The right, over the leg that carries the weight',
                'The left, over the relaxed leg',
                'Neither: they stay level',
              ],
              right: 0,
              why: 'The hip over the weight-bearing leg rises, and the shoulders tilt the other way to balance. That opposite tilt is what the word “counterpose” means.',
            },
            {
              do: 'Ask how long he can hold each pose',
              see: 'Cosmo says the relaxed stance is easy to hold for twenty minutes. The stiff, square one is not, because nothing in it ever rests.',
            },
          ],
          record: 'In your own words: how does Cosmo’s relaxed stance change what the figure seems to say about the body?',
          after: 'Now you can feel the difference, not just see it. Put it in a sentence with a because.',
        },
      },
      { say: 'Mistakes to avoid: comparing unlike things, like a statue and a vase; listing with no point; calling one work “better” instead of saying why.' },
      { say: 'Check your own comparison with two questions. Does every paragraph name both works? Does the last sentence say what the differences mean?' },
      { pause: PAUSE },
      {
        code: {
          title: 'Compare the kouros and the Spear Bearer',
          kind: 'write',
          prompt: 'In three or four sentences, compare the Archaic kouros with the Classical Spear Bearer. State a thesis, use a comparing word such as whereas, and give a because.',
          starter: 'Both are statues. One is older.',
          tests: [
            { name: 'Between 45 and 100 words', words: [45, 100] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Uses a comparing word', uses: 'whereas|while|both|but|however|unlike' },
            { name: 'Gives a reason with because or so', uses: 'because|\\bso\\b', flags: 'i' },
            { name: 'Talks about weight, stance or pose', uses: 'weight|stance|pose|stand' },
            { name: 'No empty praise', lacks: 'beautiful|nice|amazing|stunning' },
          ],
          hints: [
            'Say what the kouros does with its weight, and what the Spear Bearer does.',
            'Join them with whereas or while, so both works are in one sentence.',
            'End with the so-what: what the difference shows about how Greek art changed.',
          ],
          solution: 'The kouros stands with its weight even on both feet, whereas the Spear Bearer rests his weight on one leg. Because of that shift, the Spear Bearer’s hips and shoulders tilt in opposite directions. The kouros looks fixed in place, while the Spear Bearer looks relaxed and ready to move. In about two hundred years, Greek sculptors changed a rigid stance into a living body.',
          review: 'Look for a real thesis (the difference shows a change), both works named in each point, and no empty praise.',
          after: 'That is a real comparison: a point, both works in every sentence, and a so-what at the end.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a comparison need a thesis instead of just a list of differences?',
          look: ['point', 'so what', 'argue', 'list', 'prove', 'meaning'],
          model: 'A list only says what is different. A thesis says what the differences mean, a claim someone could argue with, and then the details become the proof. Without it a reader asks so what.',
        },
      },
    ],
    recap: [
      'Compare two works that share a subject, a job or a time, so the differences mean something.',
      'A list of differences becomes a comparison when you add the so-what, a thesis someone could argue with.',
      'Organize point by point, with both works in each paragraph, not one work and then the other.',
      'Contrapposto, on a living model, is the hip over the weight-bearing leg rising and the shoulders tilting opposite.',
    ],
    words: [
      { term: 'thesis', means: 'the one arguable sentence your paragraph or essay sets out to prove' },
      { term: 'so-what', means: 'the meaning the differences add up to' },
      { term: 'point by point', means: 'a plan that discusses both works for each point in turn' },
      { term: 'Spear Bearer', means: 'Polykleitos’s Classical statue of a walking man, known from Roman copies' },
    ],
    homework: {
      deed: 'Write a one-paragraph comparison of two works with a thesis',
      how: '1. Pick two works that share a subject or a job, from a museum site (two portraits, two landscapes, two buildings).\n2. Make a two-column list of differences: pose or layout, color, space, size, purpose.\n3. Ask “so what?” and write your thesis in one sentence.\n4. Write 100 to 150 words, point by point, using whereas or while at least once.\n5. Save the two image links and your paragraph.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'art103-8',
    title: 'Evidence and claims: fixing a weak paragraph',
    minutes: 13,
    goals: [
      'Keep what you see apart from what you say about it',
      'Spot five common mistakes in writing about art',
      'Check a paragraph, and credit a work, before handing it in',
    ],
    steps: [
      {
        say: 'Strong writing about art keeps two things apart: what you can see, and what you say about it. A good paragraph ties them with a clear link.',
        board: {
          title: 'ART 103 · Lesson 8: Evidence and claims',
          lines: [
            'Evidence: what is there to see',
            'Claim: what it does or means',
            'Link: because, so, which makes',
            'Every claim needs something visible',
          ],
        },
      },
      { say: 'Mistake one: telling the story. “A woman sits by a window and looks out” describes a picture. It does not analyze it. Ask yourself: and so?' },
      { say: 'Mistake two: mind reading. “The artist was sad” cannot be known unless a letter says so. Say what the work does: “The pale blues feel cold.”' },
      { say: 'Mistake three: empty praise. “Beautiful,” “amazing” and “powerful” tell a reader nothing. Replace each with what you actually see on the canvas.' },
      {
        say: 'See the fix on the board: each version is closer to analysis. The best one links the detail to its effect on the viewer.',
        board: {
          title: 'Fixing one sentence',
          lines: [
            'Weak: “It is a powerful, sad painting.”',
            'Better: “Dark browns fill the room.”',
            'Best: “Dark browns fill the room, so it feels shut in.”',
            'Detail first, then the effect',
          ],
        },
      },
      { say: 'Mistake four: claims with no evidence. After every claim, point at something: a color, a shape, a size, a place in the frame.' },
      { say: 'Mistake five: a wrong fact. Check dates, names and titles on the museum’s own label or page. A museum record beats a blog or your memory.' },
      {
        check: {
          ask: 'Which sentence is mind reading, and should be changed?',
          replies: [
            'The figure is small, and the room around her is large',
            'The painter felt lonely when he painted her',
            'The only light comes from a window behind her',
          ],
          right: 1,
          why: 'No one can see what a painter felt unless he wrote it down. The other two point at things you can see, and either can carry an analysis.',
        },
      },
      {
        say: 'Cite what you used: artist, title, year, medium and where it is held. For example: Hokusai, The Great Wave off Kanagawa, about 1831, woodblock print.',
        board: {
          title: 'A simple credit line',
          lines: [
            'Artist, Title, date',
            'Medium (what it is made of)',
            'Museum or collection that holds it',
            'Use the wording on the museum’s own page',
          ],
        },
      },
      { say: 'Your checking routine: read your paragraph aloud, underline each claim, and find its visible evidence. No evidence, no claim: cut it or add proof.' },
      {
        check: {
          ask: 'You wrote “the picture is moving” and cannot point to anything. What should you do?',
          replies: [
            'Leave it, since readers will agree',
            'Delete it, or say what moves: a diagonal line, a swirl of color, a figure leaning',
            'Add “very” to make it stronger',
          ],
          right: 1,
          why: 'A claim with nothing visible behind it is only an opinion. Naming what moves (a line, a swirl, a lean) turns it into evidence the reader can check.',
        },
      },
      { say: 'Two tips. Short beats long: if a sentence holds two ideas, split it. Specific beats general: name the color, the shape and the place.' },
      {
        say: 'Before you hand anything in, run the whole list. It takes two minutes and catches most of the weak spots.',
        board: {
          title: 'Checklist before you hand it in',
          lines: [
            'Each claim has something visible behind it',
            'No “beautiful” and no “the artist felt”',
            'Names, dates and titles checked on a museum page',
            'Credit line included',
            'Read aloud once',
          ],
        },
      },
      { say: 'Now fix a real one. Here is a weak paragraph with several of these mistakes. Rewrite it so it is specific and short, using only what is described.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite the weak paragraph',
          kind: 'write',
          prompt: 'The painting shows a woman with her back to us in a dark room. Her head is bowed, and a single bright window is the only light. Rewrite the weak sentences below in three to five sentences. Describe what you see, link it to an effect, and use no empty praise or mind reading.',
          starter: 'This painting is beautiful and powerful. The artist was very sad when he painted it. A woman sits in a room.',
          tests: [
            { name: 'Between 35 and 80 words', words: [35, 80] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'No empty praise', lacks: 'beautiful|powerful|amazing|stunning' },
            { name: 'No mind reading', lacks: 'the artist (was|felt)|was (very )?sad|\\bfelt\\b' },
            { name: 'Points at the window', uses: 'window' },
            { name: 'Links evidence to effect with so, because or makes', uses: 'because|\\bso\\b|makes|which' },
          ],
          hints: [
            'Start with what is there: her back to us, the dark room, her bowed head.',
            'Then say what the single bright window does to where your eye goes.',
            'Link the detail to an effect with “so” or “because”, without saying how anyone felt.',
          ],
          solution: 'A woman sits with her back to us in a dark room, and her head is bowed. The single bright window is the only light, so our eyes go to the window before they go to her. Because we cannot see her face, the picture keeps her thoughts private and makes us wait outside them.',
          review: 'Look for details that can be seen, effects linked with so or because, and no claims about what the painter felt.',
          after: 'Much better. Every sentence points at something you can see and says what it does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between describing a painting and analyzing it?',
          look: ['describe', 'what is there', 'analyze', 'means', 'effect', 'because'],
          model: 'Describing says what is there to see. Analyzing says what those things do or mean, and links the claim to the detail with because or so, so the reader can check it against the picture.',
        },
      },
    ],
    recap: [
      'Keep evidence (what you see) apart from claims (what it does), and link the two with because or so.',
      'The five common mistakes: retelling the story, mind reading, empty praise, claims with no evidence, and wrong facts.',
      'Check facts against the museum’s own page, and credit the work with artist, title, date, medium and collection.',
      'Read aloud, underline each claim, and find its proof. No proof, cut it or add it.',
    ],
    words: [
      { term: 'evidence', means: 'something visible in the work that supports a claim' },
      { term: 'claim', means: 'a statement about what a work does or means' },
      { term: 'analysis', means: 'explaining what the details of a work do, not just listing them' },
      { term: 'credit line', means: 'the standard line naming artist, title, date, medium and holder' },
    ],
    homework: {
      deed: 'Fix a weak paragraph about art and credit the work properly',
      how: '1. Take your analysis from the last unit, or write a quick 100-word one about any artwork.\n2. Underline every claim, and next to each write the visible detail that supports it.\n3. Rewrite or cut every claim without proof, and remove any “beautiful” or “the artist felt.”\n4. Check the artist, title and date on the museum’s page, and add a credit line at the end.\n5. Keep the before and the after together.',
      link: 'https://owl.purdue.edu',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'art103-9',
    title: 'On the job: writing a museum wall label',
    minutes: 13,
    goals: [
      'Gather the facts for a label from an object record',
      'Write a short, active label with a hook, a fact and a reason it mattered',
      'Check a label for accuracy and access before it goes on a wall',
    ],
    steps: [
      {
        say: 'Today you work at a small museum. Your manager, Dana, sends you an email: “We have a new clay cup. Can you write its label by Friday? Keep it short.”',
        board: {
          title: 'ART 103 · Lesson 9: On the job — the wall label',
          lines: [
            'Job: museum educator or curatorial assistant',
            'Case: a label for one small object',
            'Tools: object record, label template, style guide',
            'Result: a label your manager can approve',
          ],
        },
      },
      { say: 'First, get the facts from the object record. Every museum keeps one for each object, once a file card and now usually a database entry.' },
      {
        say: 'A record has a standard set of fields. You will see these same fields in nearly every museum, in many forms.',
        board: {
          title: 'The object record',
          lines: [
            'Title or description; maker, if known',
            'Date and place made',
            'Medium (what it is made of) and size',
            'Credit line (who gave it)',
            'Accession number: its ID, such as 2019.14.3',
          ],
        },
      },
      { say: 'Dana’s tip: write the label for a visitor who knows nothing about Greek pottery, and has never heard the word “slip.” Explain any word you must use.' },
      { say: 'Never write a fact that is not in the record or in a source you can name. If a date is an estimate, the label says “about” or “probably.”' },
      { say: 'Here is an example record: Greek drinking cup (a kylix), clay with black slip, Athens, about 500 BCE, 8 inches across, gift of a local collector.' },
      { say: 'Who reads labels? Visitors standing up, often tired, for a few seconds. So a label has one idea, plain words, and a first sentence worth reading.' },
      {
        say: 'Here is a recipe that works. It fits in about 50 to 75 words, and many museums keep their labels near that short.',
        board: {
          title: 'The label recipe',
          lines: [
            'Line 1: a hook: what to look at',
            'Line 2: one fact that explains it',
            'Line 3: why it mattered to its users',
            'About 50–75 words; plain words; active verbs',
          ],
        },
      },
      { say: 'Active verbs help. “Athenian potters fired this cup three times” beats “This cup was produced through a three-stage firing process.”' },
      {
        check: {
          ask: 'Which opening line is the best hook for the cup’s label?',
          replies: [
            'This kylix is an example of Greek pottery from Athens.',
            'Look at the black figures: they began as a thin brush of clay.',
            'The object record lists this cup as accession 2019.14.3.',
          ],
          right: 1,
          why: 'A good hook tells the visitor where to look and makes a promise. The first is flat, and the third is catalog data that belongs in the small print.',
        },
      },
      { say: 'Access is part of the job. Use large, high-contrast type at a readable height, and keep a large-print copy. Many museums offer audio description too.' },
      {
        say: 'Check your label like a registrar, who keeps the records. Every number against the record, every name spelled right, the credit line exact.',
        board: {
          title: 'Check before it goes on the wall',
          lines: [
            'Dates and sizes match the object record',
            'Names and places spelled as the record has them',
            'Credit line exact, set in smaller type',
            'Large, high-contrast type at a readable height',
          ],
        },
      },
      { say: 'Cut ruthlessly. If your draft is over the cap, cut background first, then adjectives, then whole sentences. Keep what only this object can show.' },
      {
        solve: {
          title: 'The word budget',
          prompt: 'Dana’s cap is 75 words for the label text. Your draft is 112 words, and 9 of those are the credit line, which is printed separately and not counted. How many words must you cut from the label text?',
          answer: 28,
          unit: 'words',
          hints: [
            'First take the credit line out of the 112. It does not count against the cap.',
            '112 − 9 = 103. Compare that to the cap of 75.',
          ],
          solution: '112 − 9 = 103 words of label text. The cap is 75, so you cut 103 − 75 = 28 words.',
          after: 'Right. Counting what really counts is half of editing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the cup’s label',
          kind: 'write',
          prompt: 'Facts: Greek drinking cup (kylix), Athens, about 500 BCE, black figures on orange clay, painted in slip, fired in three stages, used for wine at dinner parties. Write a label of 45 to 80 words with a hook, a fact and a reason it mattered. Use active verbs.',
          starter: 'This beautiful cup was made in Athens long ago and is amazing.',
          tests: [
            { name: 'Between 45 and 80 words', words: [45, 80] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the cup', uses: 'cup' },
            { name: 'Gives the date', uses: '500' },
            { name: 'Mentions the black and orange or the three firings', uses: 'three|black|orange|slip' },
            { name: 'No passive “was made” or “was fired”', lacks: '\\bwas made\\b|\\bwere made\\b|\\bwas fired\\b|\\bwere fired\\b' },
            { name: 'No empty praise', lacks: 'amazing|beautiful|stunning' },
          ],
          hints: [
            'Open with where to look: the black figures on the orange cup.',
            'Give one fact, with active verbs: who painted, who fired, how many times.',
            'End with why it mattered: who drank from it and where.',
          ],
          solution: 'Look at the black figures on this orange cup. Athenian potters, about 500 BCE, painted them in slip, a thin mix of clay, then fired the cup three times. The slip turned black while the plain clay turned orange. Guests at dinner parties in Athens drank wine from cups like this, and the pictures gave them something to talk about.',
          review: 'Look for a hook, one fact in active verbs, a reason it mattered, and a length a visitor can read standing.',
          after: 'That label could go on a wall. A visitor can read it in twenty seconds and look at the cup differently.',
        },
      },
      {
        check: {
          ask: 'The record gives the cup’s date as “about 500 BCE.” How should the label say it?',
          replies: [
            'Made in exactly 500 BCE',
            'Made about 500 BCE, matching the record',
            'Made long ago, so nobody can be wrong',
          ],
          right: 1,
          why: 'A label repeats the record’s level of certainty. “Exactly” claims more than the record knows, and “long ago” tells the visitor nothing they can use.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list three things you would check before a label goes on a wall.',
          example: 'The date against the record, the spelling of the maker’s name, and that the type is large enough to read.',
        },
      },
    ],
    recap: [
      'Start every label from the object record: title, maker, date, place, medium, size, credit line and accession number.',
      'A label has a hook, one fact and a reason it mattered, in plain words and active verbs, in about 50 to 75 words.',
      'Repeat only what the record knows, with its level of certainty: “about” stays “about.”',
      'Check names, numbers and credit line, and make the type large and high-contrast so everyone can read it.',
    ],
    words: [
      { term: 'object record', means: 'the file or database entry holding a museum object’s facts' },
      { term: 'accession number', means: 'the unique ID a museum gives each object it takes in' },
      { term: 'credit line', means: 'the line saying who gave or lent an object' },
      { term: 'registrar', means: 'the museum staff member who keeps records and moves objects' },
      { term: 'wall label', means: 'the short text beside an object telling visitors what to notice' },
    ],
    homework: {
      deed: 'Write a 60-word wall label for an object, from a mini object record',
      how: '1. Choose an object: something at home with a story, or a work on a museum site.\n2. Make a mini object record with title, maker if known, date or age, medium, size and where you got it.\n3. Write a label with the recipe: hook, one fact, why it mattered. Keep it under 75 words, with active verbs.\n4. Print it in large type, or write it large, and show it to someone. Ask what they looked at first.\n5. Keep the record and the label together.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'art103-10',
    title: 'On the job: provenance and condition of an object',
    minutes: 14,
    goals: [
      'Build a provenance table and read its gaps as questions',
      'Fill in a simple condition report',
      'Write a careful reply that promises nothing a specialist must decide',
    ],
    steps: [
      {
        say: 'An email arrives at the gallery. A client, Mr. Ortiz, writes: “I inherited an ancient Greek vase. Can you tell me it is real and worth $10,000?”',
        board: {
          title: 'ART 103 · Lesson 10: On the job — an object’s story',
          lines: [
            'Job: gallery or museum assistant, registrar’s team',
            'Case: a client’s “ancient Greek vase”',
            'Tools: provenance, condition report, databases',
            'Result: a careful reply to the client',
          ],
        },
      },
      { say: 'Your first rule: you cannot promise either one. Authenticity and value are judged by specialists, often with lab tests. Your job is to start the file.' },
      { say: 'Start with provenance: the documented chain of owners from the maker to today. Strong provenance is names and dates with papers behind them.' },
      {
        say: 'Put it in a table, one row per owner. Gaps in the table are questions to ask, not proof of a problem.',
        board: {
          title: 'Provenance, in a table',
          lines: [
            'Owner, dates, and the evidence (receipt, letter, catalog)',
            'Gaps are questions, not proof of a problem',
            'Look hardest at 1933–1945 and after 1970',
            'Why: wartime seizures; the 1970 UNESCO convention',
          ],
        },
      },
      { say: 'Art was seized from many Jewish families in Europe from 1933 to 1945. In 1998, dozens of countries agreed on principles for finding fair solutions.' },
      { say: 'In 1970 UNESCO adopted a convention against illegal trade in cultural objects. Museums want an antiquity exported before then, or legally after.' },
      {
        check: {
          ask: 'A vase’s papers show it left its country of origin in 1960, with a legal export record. How does that affect your research?',
          replies: [
            'It is a strong point in its favor, since it was out before 1970 and documented',
            'It proves the vase is genuine',
            'It means you can quote a price',
          ],
          right: 0,
          why: 'A documented move out before 1970 is the kind of evidence museums look for. It helps with legal history, but it says nothing about whether the vase is genuine or what it is worth.',
        },
      },
      { say: 'A gap is not a verdict. Honest objects often have gaps, because people lose receipts. But a gap in those years means more questions, and no promises.' },
      {
        check: {
          ask: 'An antiquity’s papers begin in 1985, with no earlier owner. What is the right first response?',
          replies: [
            'Treat it as proven genuine, since papers exist',
            'Treat the missing earlier years as a question to research, and do not promise anything',
            'Tell the client it is stolen',
          ],
          right: 1,
          why: 'Missing history is a reason to research, not to accuse. It is also a reason not to promise: museums look hardest at antiquities with no papers before 1970.',
        },
      },
      {
        say: 'Next, a condition report: a written check of the object’s state. Cracks, chips and repairs are noted and photographed, with a ruler in the picture.',
        board: {
          title: 'A condition report',
          lines: [
            'Object ID, date, and who checked',
            'Photos from all sides, with a scale bar',
            'Cracks, chips, repairs, old fillings',
            'Handle with both hands, support from below',
          ],
        },
      },
      { say: 'Databases help. Museum pages show provenance, and the Art Loss Register lists stolen art. A search gives you a lead, never a ruling.' },
      { say: 'Now a lab-grade clue. Fired clay carries a clock. Come to the kiln, and Lena will show how a lab can date a pot by when it was last fired.' },
      {
        lab: {
          title: 'The clock inside fired clay',
          at: 2,
          intro: 'Come over to the kiln. Lena will show you how a specialist lab can date a pot, and what the test cannot tell you.',
          steps: [
            {
              do: 'Hear how the clock works',
              see: 'Lena explains: minerals in clay slowly trap energy from natural radiation, like a battery charging. Firing releases it, so the clock restarts from zero.',
            },
            {
              do: 'See how a lab reads it',
              see: 'Lena describes the lab test: a tiny sample is heated, and the light it gives off is measured. More light means more time since the last firing.',
            },
            {
              do: 'Predict a result',
              ask: 'A pot fired last year is tested. What will the clock read?',
              replies: [
                'Almost nothing, since firing reset it a year ago',
                'About 2,500 years',
                'It cannot be tested',
              ],
              right: 0,
              why: 'Firing resets the clock, so a new pot shows almost no stored energy. A pot fired in ancient times shows a long build-up.',
            },
            {
              do: 'Check what the test cannot do',
              ask: 'Which statement about this test is true?',
              replies: [
                'It tells when the clay was last fired, not who painted the pot',
                'It proves a pot is genuine',
                'Anyone can do it at home with a hair dryer',
              ],
              right: 0,
              why: 'It dates the firing of the clay, so old clay with new paint could still pass. It needs a small sample and a specialist lab, and it costs money.',
            },
          ],
          record: 'In your own words: why does a lab result on the clay still not prove the whole object is genuine?',
          after: 'Evidence builds from many places: papers, condition and lab results. No single clue is the final word.',
        },
      },
      {
        solve: {
          title: 'The gap in the papers',
          prompt: 'In an example provenance, Collector A bought the vase in 1895 and sold it in 1934. The next record is Collector B buying it in 1949. How many years have no recorded owner?',
          answer: 15,
          unit: 'years',
          hints: [
            'The gap runs from the sale year to the next purchase year.',
            '1949 − 1934 = ?',
          ],
          solution: '1949 − 1934 = 15 years with no recorded owner. That span takes in nearly all of 1933–1945, so it is the first thing to research.',
          after: 'Right. Fifteen years through those dates is a real question, not an accusation.',
        },
      },
      { say: 'Now write the reply. Be kind, plain and specific: what you can do, what you cannot, what he should gather, and who to ask next. No promises.' },
      {
        say: 'Here is the recipe. Notice that nothing in it says genuine, fake or a price.',
        board: {
          title: 'The reply recipe',
          lines: [
            'Thank him; say what you can and cannot do',
            'Ask him to gather papers, photos and the family story',
            'Name the next step: a qualified appraiser or curator',
            'Do not state a price or call it genuine',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Reply to Mr. Ortiz',
          kind: 'write',
          prompt: 'Write your reply to Mr. Ortiz in four to eight sentences. Say what you can and cannot do, name provenance, ask for photos and papers, and point him to a qualified specialist. Do not promise it is real or give a price.',
          starter: 'Dear Mr. Ortiz, Your vase is definitely real and worth $10,000.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Mentions provenance', uses: 'provenance' },
            { name: 'Asks for photos', uses: 'photo' },
            { name: 'Points to an appraiser, curator or specialist', uses: 'appraiser|specialist|curator' },
            { name: 'Makes no promise', lacks: 'definitely|certainly|guarantee' },
          ],
          hints: [
            'Thank him, then say plainly that you cannot judge authenticity or value yourself.',
            'Ask for photos from all sides with a ruler, and any papers or family history about the vase.',
            'Name who can judge it: a qualified appraiser or a museum curator.',
          ],
          solution: 'Dear Mr. Ortiz, thank you for writing about your vase. I cannot tell you whether it is genuine or what it is worth, because that takes a specialist. I can help you start a file. Please send photos from all sides with a ruler beside it, and any papers or family stories about where it came from. That history is called provenance, and it matters a great deal. After that, a qualified appraiser or a museum curator can examine it in person.',
          review: 'Look for kindness, a clear limit on what the writer can do, a request for provenance and photos, and a next step with a specialist.',
          after: 'That email protects the client and the gallery. It is helpful, honest and makes no promises.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a gap in the provenance a question and not a verdict?',
          look: ['gap', 'question', 'lost', 'papers', 'research', 'not proof'],
          model: 'Many honest objects have gaps because people lose receipts. A gap means ask more questions and look for papers. It does not prove anything wrong, but it means do not promise.',
        },
      },
    ],
    recap: [
      'Provenance is the documented chain of owners. Build it as a table with evidence, and treat gaps as questions.',
      'Look hardest at 1933–1945 and after 1970, when seizures and illegal trade most often affected objects.',
      'A condition report records cracks, chips and repairs with dated photos and a scale bar.',
      'Authenticity and value are for specialists. Your reply helps, lists what to gather, and promises nothing.',
    ],
    words: [
      { term: 'provenance', means: 'the documented chain of an object’s owners and places' },
      { term: 'condition report', means: 'a written and photographed check of an object’s state' },
      { term: 'appraiser', means: 'a specialist who gives a written estimate of value' },
      { term: 'curator', means: 'a museum expert who studies and cares for a collection' },
      { term: 'thermoluminescence', means: 'a lab test that dates fired clay by the light its minerals give off' },
    ],
    homework: {
      deed: 'Build a provenance table and condition sheet for an object you own',
      how: '1. Choose a family object: an old plate, a framed print, a clock, a tool.\n2. Photograph it from all sides with a ruler next to it. Date the photos.\n3. Write condition notes: chips, cracks, stains, repairs, and where they are.\n4. Make a provenance table with each owner you know (a grandparent, you), the dates and what proves it. Mark the gaps as questions.\n5. Compare with a provenance section on a museum object page, and keep your table.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'art103-11',
    title: 'On the job: using images legally and crediting them',
    minutes: 12,
    goals: [
      'Run a rights check on an image before using it',
      'Tell public domain, open access and licensed images apart',
      'Write a credit line and alt text for an image',
    ],
    steps: [
      {
        say: 'Dana is back. “For the newsletter I want a big picture of Hokusai’s Great Wave. Can we just grab one off the internet?” A fair question.',
        board: {
          title: 'ART 103 · Lesson 11: On the job — using images',
          lines: [
            'Job: communications assistant at a museum or shop',
            'Case: a picture for the Friday newsletter',
            'Tools: rights check, open-access sites, credit lines',
            'Result: an email telling your manager what is safe',
          ],
        },
      },
      { say: 'There are two layers of rights. The artwork may have a copyright, and the photograph or website may have its own terms. You must check both.' },
      { say: 'Copyright lasts a limited time. In the U.S., for work an individual artist makes today, it generally lasts for the artist’s life plus 70 years.' },
      { say: 'Older work is simpler. Hokusai died in 1849, so his art is long out of copyright. A living painter’s work is almost surely protected: ask first.' },
      { say: 'Public domain means nobody holds the copyright, so you may copy the work. Where and when it was published matters: check a chart or ask a librarian.' },
      {
        say: 'Run the same checks in the same order every time. It takes five minutes, and it keeps your museum out of trouble.',
        board: {
          title: 'The rights check, in order',
          lines: [
            'Who made it, and when did they die?',
            'Public domain, or still protected?',
            'What does the site say about the image?',
            'Credit it, always, even when not required',
            'Unsure? Ask the museum, or do not use it',
          ],
        },
      },
      { say: 'Next, the image itself. Many museums, the Met among them, release images of public-domain works as open access. Look for “Open Access” or “CC0.”' },
      {
        say: 'CC0 means the owner gives up rights. Other Creative Commons licenses come with conditions: “CC BY” means you may use it if you credit the creator.',
        board: {
          title: 'Reading the license',
          lines: [
            'CC0 / Open Access: use freely; credit is still good practice',
            'CC BY: use it, and you must credit the creator',
            'NC: not for commercial use',
            'No license shown: assume you need permission',
          ],
        },
      },
      {
        check: {
          ask: 'A museum page shows a living painter’s new painting with no license. What should you do?',
          replies: [
            'Use it, since it is on a public website',
            'Ask the museum or the artist for permission, and credit the work if they agree',
            'Crop out the signature and use it',
          ],
          right: 1,
          why: 'Being posted online does not make a work free. A living artist’s recent work is almost surely protected, so you ask. Removing a signature makes things worse.',
        },
      },
      { say: '“Fair use” is not permission. It is a legal defense argued after a dispute. A workplace should not rely on it without a lawyer’s advice.' },
      { say: 'Credit lines follow a pattern: artist, title, date, then the source. Use the exact credit line printed on the museum’s own page when it gives one.' },
      { say: 'Add alt text: one or two sentences describing the picture, for people who use screen readers. It is also a good check that you really looked.' },
      {
        say: 'Keep an image log: where you found each image, the date, and the license. If anyone asks later, you can show your work in a minute.',
        board: {
          title: 'The image log',
          lines: [
            'Image and where you found it (link)',
            'Creator, and the date you checked',
            'License or rights status',
            'Credit line and alt text, ready to paste',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair is a complete credit?',
          replies: [
            'Photo from the internet',
            'Hokusai, The Great Wave off Kanagawa, about 1831. The museum’s page, Open Access',
            'Image courtesy of a friend',
          ],
          right: 1,
          why: 'A real credit names the artist, the work, the date and the source with its license. The others give nothing a reader or a lawyer could check.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write your reply to Dana in four to eight sentences. Say whether you can use the Great Wave, why (public domain, open access), where you will get the image, how you will credit it, and that you will add alt text.',
          starter: 'Sure, I will grab one off Google.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Says public domain or open access', uses: 'public domain|open access|CC0', flags: 'i' },
            { name: 'Mentions credit', uses: 'credit', flags: 'i' },
            { name: 'Mentions alt text', uses: 'alt[- ]text', flags: 'i' },
            { name: 'Does not “grab” an image', lacks: 'grab' },
          ],
          hints: [
            'Say yes, and why: Hokusai died in 1849, so the work is in the public domain.',
            'Say where you will get the image: the museum’s own page, with an Open Access label.',
            'Say how you will credit it, add alt text, and save a note in the image log.',
          ],
          solution: 'Hi Dana, yes, we can use The Great Wave. Hokusai died in 1849, so the art is in the public domain. I will download the image from the museum’s own page and confirm it says Open Access before we use it. I will add the credit line printed there, and alt text describing the wave and Mount Fuji for readers who use screen readers. I will also save the link and today’s date in our image log. Thanks.',
          review: 'Look for a clear yes with a reason, a safe source, a credit, alt text, and a record in the log.',
          after: 'That reply answers the question and shows your manager exactly how you will do it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a picture being on the internet not make it free to use?',
          look: ['copyright', 'protected', 'artist', 'permission', 'license', 'public domain'],
          model: 'Being posted online says nothing about who owns the rights. A work may still be protected, and an image may carry its own terms. You check the artist, the date and the license, and ask if unsure.',
        },
      },
    ],
    recap: [
      'Check two layers of rights: the artwork’s copyright and the terms of the image or site.',
      'In the U.S., an individual artist’s work generally lasts for life plus 70 years; older work may be in the public domain.',
      'CC0 and Open Access mean free use; CC BY needs credit; NC bars commercial use; no license means ask.',
      'Credit every image with artist, title, date and source, add alt text, and keep an image log.',
    ],
    words: [
      { term: 'public domain', means: 'work no one holds copyright in, so anyone may copy it' },
      { term: 'open access', means: 'a museum’s release of images for free use, often marked CC0' },
      { term: 'Creative Commons', means: 'a set of licenses that tell you what you may do with a work' },
      { term: 'fair use', means: 'a legal defense for some uses, argued after a dispute' },
      { term: 'alt text', means: 'a short written description of an image for screen readers' },
    ],
    homework: {
      deed: 'Make a rights check card for three images you could really use',
      how: '1. Find three images you might use in a newsletter or blog: try Wikimedia Commons or a museum open-access page.\n2. For each, fill in the image log: link, creator, date you checked, license or rights status.\n3. Write the credit line exactly as the page gives it, and one sentence of alt text.\n4. Mark each one safe, ask first, or do not use, and say why.\n5. Keep the three cards.',
      link: 'https://commons.wikimedia.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'art103-12',
    title: 'On the job: leading a gallery talk',
    minutes: 13,
    goals: [
      'Plan the time and route of a 45-minute group visit',
      'Ask open questions and give each group member room to look',
      'Keep the group safe and make the visit open to everyone',
    ],
    steps: [
      {
        say: 'Dana asks you to lead a visit for a class of about 25 students. They have 45 minutes. You choose four works and a route through the galleries.',
        board: {
          title: 'ART 103 · Lesson 12: On the job — the gallery talk',
          lines: [
            'Job: museum guide or school-visit educator',
            'Case: 25 students, 45 minutes, four works',
            'Tools: a route, open questions, a timer',
            'Result: a talk plan and an opening you can say aloud',
          ],
        },
      },
      { say: 'Plan the time first. Leave five minutes to arrive and settle, five to wrap up, and divide the rest equally among your works.' },
      {
        solve: {
          title: 'Minutes for each work',
          prompt: 'The visit is 45 minutes. You keep 5 minutes to arrive and 5 to wrap up, and you split the rest equally across 4 works. How many minutes does each work get?',
          answer: 8.75,
          unit: 'minutes',
          accept: ['8 3/4', '8.75 minutes'],
          hints: [
            'Take the arrival and wrap-up time out of the 45 first.',
            '45 − 10 = 35. Then divide 35 by 4.',
          ],
          solution: '45 − 5 − 5 = 35 minutes. 35 ÷ 4 = 8.75 minutes, about 8 minutes and 45 seconds for each work.',
          after: 'Right. Under nine minutes a work is short, so your plan must be tight.',
        },
      },
      { say: 'Next, safety and care. Follow your museum’s rules first: usually staying back from the art, no touching, no flash, and clear exits.' },
      {
        say: 'Say the rules once, kindly, at the start, and stand where you can see all of the group and the art at the same time.',
        board: {
          title: 'Gallery rules, typically',
          lines: [
            'Stay an arm’s length or more from the art',
            'No touching, no flash; pencils only if allowed',
            'Walk, do not run; keep exits and aisles clear',
            'Your museum’s own rules come first',
          ],
        },
      },
      { say: 'Then access. Place the group so everyone can see. Offer seats. Describe each work out loud in a sentence or two, for anyone who cannot see it well.' },
      { say: 'Now the heart of it: questions. Many guides use three open questions, from a method called Visual Thinking Strategies.' },
      {
        say: 'Open questions have many right answers. “What year is this?” has one. Hold the facts until the group has looked.',
        board: {
          title: 'Three open questions',
          lines: [
            '1. What is going on in this picture?',
            '2. What do you see that makes you say that?',
            '3. What more can we find?',
            'Listen first, then point to what they point to',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is best for starting a talk in front of a painting?',
          replies: [
            'In what year did the artist paint this?',
            'What is going on in this picture?',
            'Who can tell me this painter’s name?',
          ],
          right: 1,
          why: 'An open question lets every student answer from what they see. The other two have one right answer, so most of the group learns that they are wrong and goes quiet.',
        },
      },
      { say: 'Wait. After you ask, count silently to five. Silence feels long to the guide and feels like thinking time to the group.' },
      { say: 'If someone says something off the mark, never say “wrong.” Ask, “What do you see that makes you say that?” Often a real observation hides underneath.' },
      { say: 'Prepare one fact for each work. After the group has looked, give the fact that answers something they noticed. Facts land on a question already asked.' },
      {
        say: 'Carry a plan, not a script. A small card you can glance at keeps your eyes on the group.',
        board: {
          title: 'The talk-plan card',
          lines: [
            'Work: artist, title, date, where in the room',
            'Look: one minute of quiet looking',
            'Ask: the three questions, plus one of your own',
            'Add: one fact, then lead on to the next work',
          ],
        },
      },
      {
        check: {
          ask: 'You ask “What do you see?” and nobody answers for several seconds. What should you do?',
          replies: [
            'Answer it yourself right away',
            'Wait about five seconds, then try a smaller question, such as “What colors do you see?”',
            'Move on to the next work',
          ],
          right: 1,
          why: 'Silence is thinking time. If it runs on, a smaller, easier question gets people started. Answering yourself teaches the group that you will always rescue them.',
        },
      },
      { say: 'Close by asking each student for one thing they will remember. It helps them keep it, and it tells you what worked.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Open the talk',
          kind: 'write',
          prompt: 'Write the opening you would say to the 25 students, about 50 to 95 words: a welcome, a rule or two for the galleries, and an open question to get them looking.',
          starter: 'Hello everyone. Any questions?',
          tests: [
            { name: 'Between 50 and 95 words', words: [50, 95] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Welcomes the group', uses: 'welcome|hello|hi ', flags: 'i' },
            { name: 'Gives a gallery rule', uses: 'touch|arm|walk|distance|flash', flags: 'i' },
            { name: 'Asks an open question', uses: '\\?' },
            { name: 'Does not just ask for questions', lacks: 'any questions' },
          ],
          hints: [
            'Welcome them and say your name and the time you have.',
            'Give one or two rules in a friendly voice: no touching, walk, stay back.',
            'Finish with an open question about the first work, such as what is going on in this picture.',
          ],
          solution: 'Welcome, everyone! I am glad you are here. We have forty-five minutes and four works to look at. Two rules: please do not touch the art, and walk, do not run, so everyone stays safe. Now stand where you can see this painting, and take a quiet minute just to look. Then tell me: what is going on in this picture?',
          review: 'Look for a warm welcome, simple rules, and an open question rather than a request for facts.',
          after: 'Good opening. Warm, clear and ends by handing the work over to the group.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a guide ask open questions instead of giving facts first?',
          look: ['open', 'look', 'see', 'many answers', 'facts', 'first'],
          model: 'Open questions let everyone answer from what they see, so the group looks harder and talks more. Facts land better later, on a question the group has already asked itself.',
        },
      },
    ],
    recap: [
      'Plan time first: take out arrival and wrap-up, then divide what is left among the works.',
      'Keep the group safe by following your museum’s rules, and make the visit open to everyone by describing, seating and placing people well.',
      'Ask open questions: what is going on, what makes you say that, what more can we find? Wait about five seconds.',
      'Carry a plan card, give one fact per work after the group has looked, and close by asking what they will remember.',
    ],
    words: [
      { term: 'docent', means: 'a trained volunteer or staff guide who leads museum tours' },
      { term: 'open question', means: 'a question with many right answers, based on what people see' },
      { term: 'wait time', means: 'a pause of several seconds after a question so people can think' },
      { term: 'route', means: 'the planned path through the galleries from work to work' },
    ],
    homework: {
      deed: 'Lead a 10-minute talk about one artwork for a friend or relative',
      how: '1. Choose one artwork and pull it up on a phone or computer, large.\n2. Write a plan card: artist, title, date, the three open questions, and one fact to add.\n3. Give your friend or relative a quiet minute to look, then ask the three questions, waiting about five seconds each time.\n4. Add your one fact only after they have looked and answered.\n5. At the end ask what they will remember, and write down what they said.',
      link: 'https://vtshome.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'art103-13',
    title: 'Your project: plan a five-work gallery guide',
    minutes: 13,
    goals: [
      'Choose a theme and five works you can really see',
      'Write your project’s promise in one sentence',
      'Budget four sittings so you finish',
    ],
    steps: [
      {
        say: 'For the next four lessons you will make one real thing: a two-page self-guided tour of five artworks, for a visitor with no guide. You keep it.',
        board: {
          title: 'ART 103 · Lesson 13: Your project — a gallery guide',
          lines: [
            'A self-guided tour of five works',
            'One theme ties them together',
            'Four sittings: plan, draft, check, finish',
            'You keep it, and you can show it',
          ],
        },
      },
      { say: 'Choose a place you can really use: a museum near you, a campus gallery, a sculpture walk, or a free online collection if you cannot travel.' },
      { say: 'Choose a theme that ties five works together: portraits of mothers, the color blue, animals, how artists show water, or one subject across centuries.' },
      { say: 'A good theme is narrow enough that five works can speak to it, and wide enough that you have choices. “Art” is too big. “Water” can work.' },
      {
        say: 'Now choose the five. Pick works you can look at closely, and make sure each has a museum page with facts you can check.',
        board: {
          title: 'Choosing five works',
          lines: [
            'Works you can see, in person or online',
            'At least two periods or places',
            'Each has a museum page with facts to check',
            'One reason each belongs to the theme',
          ],
        },
      },
      { say: 'Next, state your promise in one sentence. It tells you what to include and, more important, what to leave out.' },
      { say: 'Small beats big. A finished five-work guide on one theme is worth more than a half-finished guide to everything. Cut a work before you cut a sitting.' },
      {
        say: 'Here is the shape of a promise. Fill in the brackets, and read it aloud. If it sounds like something a visitor would want, you have a project.',
        board: {
          title: 'The promise',
          lines: [
            'A guide to [number] works about [theme],',
            'for [who will use it],',
            'so they can [notice or do something].',
            'Example: five works about water, for first-time visitors',
          ],
        },
      },
      {
        check: {
          ask: 'Which theme is the best fit for a five-work guide?',
          replies: [
            'Art through all of history',
            'How artists show water, from a Greek pot to a modern photograph',
            'Famous things',
          ],
          right: 1,
          why: 'A theme must be narrow enough that five works can speak to it, and still leave choices. The first and third are so wide that any five works would fit, which means none says anything.',
        },
      },
      { say: 'Then budget your time. Four sittings is short. Decide how long each part takes first, so you finish instead of polishing one entry for a week.' },
      {
        solve: {
          title: 'Your time budget',
          prompt: 'You have four sittings of 40 minutes, so 160 minutes in all. You reserve 30 minutes for layout and 20 minutes for the final check. You split the rest equally across 5 entries. How many minutes does each entry get?',
          answer: 22,
          unit: 'minutes',
          hints: [
            'First add the reserved time: layout plus final check.',
            '160 − 30 − 20 = 110. Then divide by 5.',
          ],
          solution: '160 − 30 − 20 = 110 minutes for the entries. 110 ÷ 5 = 22 minutes each.',
          after: 'Right. Twenty-two minutes is enough for a short entry, so keep each one short.',
        },
      },
      { say: 'Your plan should also say what you will not do: no more than five works, no research past your sources list, no redesigning in the middle.' },
      { say: 'Name your sources before you write. Museum pages come first, then books or articles by scholars, then reliable references. Keep a list as you go.' },
      {
        say: 'Here is what your one-page plan holds. If any line is empty, you are not ready to start drafting.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Theme and promise sentence',
            'Five works: title, artist, date, link, reason',
            'Sources: museum pages first, then a book or article',
            'Sitting 1 plan, 2 draft, 3 check, 4 finish',
          ],
        },
      },
      { say: 'Write the plan on one page: theme, promise, five works with reasons, sources, and what you do in each sitting. A plan this small gets finished.' },
      {
        check: {
          ask: 'Which is the best order for gathering sources?',
          replies: [
            'A random website first, then the museum’s page',
            'The museum’s own page first, then a scholarly book or article, then a reliable reference',
            'Social media, then a friend’s memory',
          ],
          right: 1,
          why: 'The museum holds the object, so its page is the most reliable record of the facts. Scholars add the meaning. Anonymous pages and memory are where wrong facts begin.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your promise',
          kind: 'write',
          prompt: 'Write your project’s promise in one or two sentences, like this: “A guide to five works about ____, for ____, so they can ____.” Use your own theme.',
          starter: 'A guide to art.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Says five', uses: 'five|5', flags: 'i' },
            { name: 'Says who it is for', uses: '\\bfor\\b', flags: 'i' },
            { name: 'Says what the visitor can do, with so', uses: '\\bso\\b', flags: 'i' },
          ],
          hints: [
            'Start with the shape: a guide to five works about your theme.',
            'Add who it is for: first-time visitors, a class, a friend.',
            'End with so they can, then something a visitor will notice or do.',
          ],
          solution: 'A guide to five works about water, for first-time visitors to the city museum, so they can notice how artists show waves, rain and calm.',
          review: 'Look for a number, a clear theme, an audience, and a visitor’s benefit.',
          after: 'Now every choice has a test: does it serve the promise?',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your theme and why five works can speak to it.',
          example: 'My theme is blue. Five works can show how blue was costly in one age and cheap in another.',
        },
      },
    ],
    recap: [
      'Your project is a two-page self-guided tour of five works tied by one narrow theme.',
      'Choose works you can look at closely, each with a museum page of facts, from at least two periods or places.',
      'State the promise in one sentence: a guide to five works about a theme, for someone, so they can do something.',
      'Budget the four sittings first: reserve layout and checking time, then divide the rest among the entries.',
    ],
    words: [
      { term: 'theme', means: 'the one idea that ties your five works together' },
      { term: 'promise', means: 'one sentence saying what the guide offers and to whom' },
      { term: 'self-guided tour', means: 'a route and notes a visitor follows without a guide' },
      { term: 'scope', means: 'how much a project includes, kept small enough to finish' },
    ],
    homework: {
      deed: 'Write the one-page plan for your gallery guide',
      how: '1. Choose your place: a museum near you or a free online collection.\n2. Choose a theme and write your promise sentence.\n3. Pick five works. For each, write its title, artist, date, a link to its museum page and one reason it fits your theme.\n4. List your sources: the museum pages first, then at least one book or article.\n5. Divide your four sittings: what you will do in each, with your minutes per entry. Save the page.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'art103-14',
    title: 'Your project: draft the five entries',
    minutes: 14,
    goals: [
      'Draft an entry with a hook, things to see, a meaning and a question',
      'Look first, then read, and keep a source log',
      'Keep your own reading apart from the facts you found',
    ],
    steps: [
      {
        say: 'Today is for drafting. Each entry has the same four parts, so a visitor learns the pattern and can move fast through your guide.',
        board: {
          title: 'ART 103 · Lesson 14: Your project — draft the entries',
          lines: [
            'One entry per work, about 100–150 words',
            'Look first, then read, then write',
            'Evidence for each claim',
            'A credit line for each image',
          ],
        },
      },
      {
        say: 'Here are the four parts. They come from what you learned about labels, evidence and open questions.',
        board: {
          title: 'One entry, four parts',
          lines: [
            'Hook: one sentence that makes them look',
            'See: two or three things to find, and where',
            'Meaning: why it fits your theme (the so-what)',
            'Ask: one open question for the visitor',
          ],
        },
      },
      { say: 'Look first, in silence, for a full minute, before you read the museum text. You want your own eyes’ notes before anyone else’s opinion.' },
      { say: 'Then read: the museum’s page and one reliable second source. Write each fact down with its source beside it, so you can check it later.' },
      {
        say: 'Keep a source log as you go. It costs a minute now and saves an hour of hunting later.',
        board: {
          title: 'The source log',
          lines: [
            'Fact | source | page or link | date seen',
            'Museum page: the first stop',
            'A scholarly book or article: the second',
            'Never a page with no author and no date',
          ],
        },
      },
      { say: 'Then write. Use your lesson on evidence: every claim points at something visible. Use your lesson on labels: active verbs, plain words, one idea.' },
      {
        say: 'Mind the gap between fact and interpretation. Say “this shows” for facts your source gives, and “I think” or “it seems” for your own reading.',
        board: {
          title: 'Fact or reading?',
          lines: [
            'Fact: the print dates to about 1831 (a source says so)',
            'Reading: I think the boats make the wave feel huge',
            'Facts get a source; readings get “I think”',
            'Never present a reading as a record',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence clearly marks the writer’s own reading, not a fact?',
          replies: [
            'The print dates to about 1831.',
            'I think the tiny boats make the wave feel even bigger.',
            'The museum holds a copy of this print.',
          ],
          right: 1,
          why: '“I think” signals interpretation. The other two are facts a source could confirm. Marking the difference keeps a reader from taking your opinion as a record.',
        },
      },
      { say: 'Do not copy a museum’s sentences. That is plagiarism, and weak writing too: wall text was written for a wall, not for your theme. Use your own words.' },
      { say: 'Keep each entry in budget: about 100 to 150 words. Five of them are 500 to 750 words, a guide a visitor can use standing up.' },
      { say: 'Now test your method at the demonstration table. A print is pinned there. Try the look-first routine on it.' },
      {
        lab: {
          title: 'Look first, then check',
          at: 0,
          intro: 'Come over to the demonstration table. We will practice the look-first routine on a pinned print, before you do it for your own five works.',
          steps: [
            {
              do: 'Look at the print for one full minute, silently',
              see: 'At first you see the big shapes. Around forty seconds you notice a small figure in the corner and a color repeated three times across the picture.',
            },
            {
              do: 'Write three things you saw, with where',
              see: 'Your notes read: “a small figure, bottom left; red at top, middle and right; light from the left.” Notes with places in them turn easily into an entry.',
            },
            {
              do: 'Read the label and compare',
              ask: 'The label says light falls from the right, but your note says left. What is the best move?',
              replies: [
                'Look at the work again and fix whichever one is wrong',
                'Trust the label without looking',
                'Delete your note and say nothing',
              ],
              right: 0,
              why: 'Your eyes and the label can disagree, and the work itself settles it. Checking back at the work is how you find your own mistakes and the label’s.',
            },
            {
              do: 'Write the hook sentence',
              ask: 'Which hook sentence would make a visitor look?',
              replies: [
                'Find the small figure in the lower left, then ask what she is watching.',
                'This is a famous painting.',
                'The artist was born in 1650 and worked in a studio.',
              ],
              right: 0,
              why: 'A hook sends the eyes to something specific, and leaves a question open. The others state something about the work without making anyone look.',
            },
          ],
          record: 'In your own words: what did you notice only because you looked for a full minute?',
          after: 'That minute of silence is the best habit in this whole class. Use it for each of your five works.',
        },
      },
      { say: 'Order matters too. Put the works in the order a visitor will walk, so the guide follows their feet and they never backtrack.' },
      { say: 'Draft all five rough. A rough entry that exists beats a perfect entry that doesn’t. You will improve them next lesson.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft one entry',
          kind: 'write',
          prompt: 'Draft one entry of 90 to 150 words, for any work you chose or for Hokusai’s Great Wave. Use the four parts: hook, what to see, meaning, and a question. Mark one sentence as your own reading.',
          starter: 'This is a famous print.',
          tests: [
            { name: 'Between 90 and 150 words', words: [90, 150] },
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Ends with an open question for the visitor', uses: '\\?' },
            { name: 'Marks an interpretation', uses: 'I think|it seems|seems|suggests', flags: 'i' },
            { name: 'No empty praise', lacks: 'beautiful|amazing|stunning' },
          ],
          hints: [
            'Open with where to look: a small detail the visitor can find.',
            'Give two or three things to see, with places, then say what they add up to.',
            'Say “I think” before your own reading, and end with a question.',
          ],
          solution: 'Find the tiny boats low in the picture, then look up at the wave. Hokusai designed this woodblock print in Japan about 1831. Notice how the foam ends in claw-like fingers while Mount Fuji sits small and calm in the background. The wave is huge, so the boats look helpless, and Fuji barely draws the eye. I think the picture is about how small people are beside nature, and how a calm mountain can still be at the center of the action. It seems that Hokusai wanted us to feel both. What do you feel first, the danger or the calm?',
          review: 'Look for a hook, two or three located details, a so-what, an “I think” sentence and a closing question.',
          after: 'A visitor could use that standing in front of the work. Do four more like it.',
        },
      },
      {
        check: {
          ask: 'Why walk the works in the order a visitor will walk them?',
          replies: [
            'Alphabetical order is easier to write',
            'So the guide follows their feet and they do not backtrack',
            'The oldest work always goes first',
          ],
          right: 1,
          why: 'A guide is used standing up, while moving. If the order matches the route, the visitor can follow it without searching, and your theme builds as they go.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a fact and your own reading in an entry, and how will you mark each?',
          example: 'A fact comes from a source, and I credit it. My reading starts with “I think,” so no one mistakes it for a record.',
        },
      },
    ],
    recap: [
      'Each entry has four parts: a hook, things to see with their places, the meaning for your theme, and an open question.',
      'Look first for a full minute, then read the museum page and a second source, and log each fact with its source.',
      'Mark your own reading with “I think” or “it seems” and keep facts for what a source gives.',
      'Use your own words, keep each entry to about 100–150 words, and order the works to match a visitor’s walk.',
    ],
    words: [
      { term: 'hook', means: 'an opening sentence that sends the visitor’s eyes to something' },
      { term: 'source log', means: 'a list of each fact with where you found it and when' },
      { term: 'interpretation', means: 'your own reading of what a work means, marked as yours' },
      { term: 'plagiarism', means: 'using another writer’s words or ideas as if they were your own' },
    ],
    homework: {
      deed: 'Draft all five entries of your gallery guide, with a source log',
      how: '1. For each of your five works, look in silence for a full minute and write three things you see, with where.\n2. Read the museum page and one second source. Add each fact to your source log with its link.\n3. Draft each entry at 100–150 words: hook, what to see, meaning, a question. Mark one sentence as your own reading.\n4. Put the works in walking order.\n5. Save the five drafts and the log together.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'art103-15',
    title: 'Your project: check and improve your guide',
    minutes: 13,
    goals: [
      'Fact-check every date, name and title against a source',
      'Cut to length and check rights and access',
      'Test the guide on a real reader and fix what confuses them',
    ],
    steps: [
      {
        say: 'A draft is not yet a guide. Professionals check before they publish: facts first, then clarity, then length, then rights, then how it feels to use.',
        board: {
          title: 'ART 103 · Lesson 15: Your project — check and improve',
          lines: [
            'Fact-check every date, name and title',
            'Read it aloud',
            'Test it on a real reader',
            'Cut, then fix the weakest entry',
          ],
        },
      },
      { say: 'Facts first. Mark every date, name, title, number and quotation in yellow. Each needs a source from your log. Any that has none is checked or cut.' },
      {
        say: 'Check against the best source, the museum’s own page. If two good sources disagree, say so with “about” or a range, instead of quietly picking one.',
        board: {
          title: 'The fact-check pass',
          lines: [
            'Yellow every date, name, title and number',
            'Match each to a source in your log',
            'Two sources disagree? Write “about” or the range',
            'No source? Check it or cut it',
          ],
        },
      },
      { say: 'Common slips: mixing up artist names, swapping two titles, and the wrong century. Read each yellow item against its source once more.' },
      {
        check: {
          ask: 'Two good sources date a print “about 1831” and “1830–32.” What should your entry say?',
          replies: [
            'Exactly 1831, since that is easiest to read',
            'About 1831, or 1830–32, matching what the sources can support',
            'Leave the date out of every entry',
          ],
          right: 1,
          why: 'Sources disagree because the date is an estimate. Writing “about” or the range keeps the guide true, and a careful reader will trust it more, not less.',
        },
      },
      {
        say: 'Second, read it aloud. Where you stumble, the sentence is too long or tangled. Where you get bored, cut. Where you lose track, add a signpost.',
        board: {
          title: 'What reading aloud tells you',
          lines: [
            'You stumble: the sentence is too long. Split it',
            'You get bored: cut it',
            'You lose track: add a signpost, such as “Next, look at…”',
            'You run out of breath: shorter sentences',
          ],
        },
      },
      { say: 'Keep a change list while you edit: what you fixed and why. It stops you undoing a good change later, and it is useful in an interview too.' },
      { say: 'Third, length. Check each entry against your cap. Cutting is the fastest fix: delete the first sentence that only warms up, and see what remains.' },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'Your cap is 150 words an entry. Your five entries are 142, 168, 95, 171 and 124 words. In total, how many words must you cut from the entries over the cap?',
          answer: 39,
          unit: 'words',
          hints: [
            'Only entries over 150 need cutting. Which two are over?',
            '168 − 150 = 18, and 171 − 150 = ?',
          ],
          solution: '168 − 150 = 18 and 171 − 150 = 21. The other three are under the cap. 18 + 21 = 39 words to cut.',
          after: 'Right. Notice that a short entry like 95 needs no cutting, and can use a little more.',
        },
      },
      { say: 'Fourth, rights and access. Each image gets its source, license, credit line, and alt text if the guide goes online, as in lesson 11.' },
      { say: 'Fifth, a real reader. Hand your draft to a friend with no art background. Do not explain. Watch where they pause, and ask what they noticed first.' },
      {
        say: 'Take feedback like a scientist, not a defender. If two readers stumble in the same place, the trouble is on the page. Fix it, don’t argue.',
        board: {
          title: 'The reader test',
          lines: [
            'Hand it over with no explaining',
            'Watch where they stop or frown',
            'Ask: what did you notice? what confused you?',
            'Fix what confused them, not what they said',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend frowns at the same sentence you feel proud of. What is the best response?',
          replies: [
            'Explain what you meant, so they understand it',
            'Rewrite that sentence so a reader gets it without help',
            'Leave it, since they are not an expert',
          ],
          right: 1,
          why: 'A visitor will not have you there to explain. If a reader stumbles, the sentence needs to change, however proud you are of it.',
        },
      },
      { say: 'Give yourself a break before the last pass. A night away from a draft lets you see what you actually wrote, not what you meant to write.' },
      { say: 'Finally, pick your weakest entry, the flattest one, and rewrite it the way you wrote your best. One strong rewrite often lifts the whole guide.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite the flat entry',
          kind: 'write',
          prompt: 'Rewrite this flat entry about Hokusai’s Great Wave in 40 to 100 words. Begin with a hook that sends the eyes somewhere, give one or two things to see, and end with an open question.',
          starter: 'This is a print by Hokusai. It is a wave. It is very famous and beautiful.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Mentions the wave', uses: 'wave', flags: 'i' },
            { name: 'Ends with an open question', uses: '\\?' },
            { name: 'No empty praise or fame', lacks: 'beautiful|famous|amazing|stunning' },
            { name: 'Does not open with “This is”', lacks: '^This is' },
          ],
          hints: [
            'Open by telling the visitor where to look, such as the claw-like foam.',
            'Add one or two things to see, with where: boats low down, Fuji in the distance.',
            'End with a question that can have many answers.',
          ],
          solution: 'Look at the white foam at the top of the wave. It curls into claw-like fingers above three small boats. Far away, Mount Fuji sits small and calm. Hokusai drew the wave huge and the mountain tiny, so what do you notice first, the danger or the calm?',
          review: 'Look for a hook that sends the eyes, specific things to see, and a real open question.',
          after: 'That version gives a visitor something to do. The flat one gave them nothing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why test your guide on a real reader instead of only rereading it yourself?',
          look: ['reader', 'confused', 'fresh', 'you know', 'stumble', 'explain'],
          model: 'You already know what you meant, so your eyes fill in what is missing. A fresh reader stumbles where the page is unclear, and you can see it. Fix what confused them.',
        },
      },
    ],
    recap: [
      'Fact-check in this order: mark every date, name, title and number, match each to a source, and say “about” when sources disagree.',
      'Read aloud to find tangled sentences, cut to length, and check rights, credit lines and alt text.',
      'Test the guide on a real reader without explaining, and fix what confuses them rather than defending the page.',
      'Rewrite your weakest entry the way you wrote your best. One strong rewrite lifts the whole guide.',
    ],
    words: [
      { term: 'fact-check', means: 'matching each date, name and number to a reliable source' },
      { term: 'signpost', means: 'a short phrase that tells a reader where an argument is going' },
      { term: 'reader test', means: 'handing a draft to a fresh reader and watching where they stumble' },
      { term: 'revise', means: 'to change a draft for the better, beyond fixing small errors' },
    ],
    homework: {
      deed: 'Fact-check, read aloud and test your guide on one real reader',
      how: '1. Yellow every date, name, title and number in your five entries. Match each to your source log, and fix or cut any with no source.\n2. Read the whole guide aloud, and mark where you stumble. Fix those sentences.\n3. Cut any entry over 150 words.\n4. Hand the guide to one reader with no explaining. Write what they noticed and where they stopped.\n5. Rewrite your weakest entry, and keep the before and after.',
      link: 'https://artsandculture.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'art103-16',
    title: 'Your project: finish, share and say it on a résumé',
    minutes: 13,
    goals: [
      'Lay out and save the guide as a clean two-page PDF',
      'Write a résumé line and a thirty-second interview story about it',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. Finishing is a skill: stop adding, make it clean, and put it in front of a person.',
        board: {
          title: 'ART 103 · Lesson 16: Your project — finish and show it',
          lines: [
            'Lay it out on two pages',
            'Save as a PDF with a clear name',
            'Share it with a real person',
            'Say it on a résumé and in an interview',
          ],
        },
      },
      { say: 'Layout is simple: title and promise on top, then five entries in walking order, each with a credit line, its place, and a picture if you may use it.' },
      {
        say: 'Keep the type plain and at least 12 points, with strong contrast and space between entries. A visitor will read it standing up.',
        board: {
          title: 'Two-page layout',
          lines: [
            'Page 1: title, promise, route, works 1–2',
            'Page 2: works 3–5, sources, your name and date',
            'Each entry: image, credit, text, question',
            'Plain type, white space, alt text if online',
          ],
        },
      },
      { say: 'Save it as a PDF, so it looks the same on every device. Name the file so a stranger understands it, such as “gallery-guide-water-in-art.pdf.”' },
      { say: 'Now show it. Send it to a real person: a friend, a teacher, or a museum’s education team. Many museums welcome visitor feedback.' },
      { say: 'Better still, walk the route with your guide in hand and note what fails: a wrong room name, a work that has moved. Museums rotate works.' },
      { say: 'Now turn it into words for a résumé. A résumé line starts with a verb, says what you did, and gives a number.' },
      {
        say: 'Here is the pattern with an example. Notice that every number is real: five works, 700 words, three readers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: wrote, researched, designed',
            'Say what: a self-guided tour of five works',
            'Add numbers: five works, 700 words, three readers',
            'Add a result: tested, shared, revised',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé line for the gallery guide?',
          replies: [
            'I like art and made a guide.',
            'Wrote a five-artwork guide (700 words), revised after testing with three readers.',
            'Responsible for a museum project.',
          ],
          right: 1,
          why: 'It starts with verbs, says what was made, and gives true numbers and a result. The other two say little, and the third even implies more than you did.',
        },
      },
      { say: 'In a portfolio, show the PDF first, then one entry up close, then a few lines on your process: how you chose, checked and changed it.' },
      {
        say: 'In an interview, tell it in thirty seconds: the problem, what you did, what you learned. Here is an example of the shape, with made-up details.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Problem: visitors walk past works in seconds',
            'Action: wrote five entries, each with a question',
            'Check: tested on three people, cut what confused them',
            'Learned: a question makes people look longer',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a project you did.” What is the best start?',
          replies: [
            'I made a guide. It was fine.',
            'I wanted visitors to look longer, so I wrote questions and tested them on three people.',
            'Nothing I did was really a project.',
          ],
          right: 1,
          why: 'It starts with the problem, then the action, then the check, in a way an interviewer can follow and remember. It is also specific and honest about what you did.',
        },
      },
      { say: 'What next? Make a second guide on another theme, volunteer or apply for an education internship at a local museum, or learn how art is made.' },
      {
        say: 'You can do that last one here. Drawing I and Design & Color are in this same studio, and they teach the other half of looking: making.',
        board: {
          title: 'What to learn next',
          lines: [
            'Drawing I (ART 101): see how art is made',
            'Design & Color (ART 102): the language of images',
            'Visit one museum a month; write one entry a visit',
            'Volunteer or intern in museum education',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line, one or two sentences, for your gallery guide. Start with a verb, say what you made, include at least one real number, and give a result such as testing or sharing.',
          starter: 'Responsible for art stuff.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Names the guide or tour', uses: 'guide|tour', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Does not start with “I” or “Responsible”', lacks: '^(I |My |Responsible)' },
          ],
          hints: [
            'Start with a verb such as researched, wrote or designed.',
            'Say what you made: a self-guided tour of five artworks.',
            'Add a number, like words or readers, and a result like “revised after testing.”',
          ],
          solution: 'Researched, wrote and designed a self-guided tour of five artworks on the theme of water, about 700 words, and revised it after testing with three readers.',
          review: 'Look for a leading verb, what was made, a real number and a result.',
          after: 'That line is true and specific. Put it on your résumé as soon as your guide is really done.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your thirty-second interview story about the guide, in three sentences.',
          example: 'I wanted visitors to look longer. I wrote five entries with a question each and tested them on three people. I learned that a good question beats a long fact.',
        },
      },
    ],
    recap: [
      'Finish by laying out two clean pages with plain, large type, saving a PDF with a clear name, and sharing it with a real person.',
      'Walk the route with the guide in hand to catch what a museum has changed.',
      'A résumé line starts with a verb, says what you made, and gives true numbers and a result.',
      'Tell it in an interview as problem, action, check and what you learned, in thirty seconds.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, shown to an employer or school' },
      { term: 'résumé line', means: 'one short statement of what you did, starting with a verb' },
      { term: 'PDF', means: 'a file that looks the same on every screen and printer' },
      { term: 'process', means: 'the steps you took to make something, shown to prove how you think' },
    ],
    homework: {
      deed: 'Finish your gallery guide as a PDF, share it, and write your résumé line',
      how: '1. Lay out your guide on two pages: title and promise, five entries in walking order with credits, and your sources. Use plain type of at least 12 points.\n2. Save it as a PDF with a clear file name (in any word processor, use Print or Export and choose PDF).\n3. Send it to one real person, and ask what they would look at first.\n4. Write your résumé line and your thirty-second story.\n5. Keep the PDF, the line and the story where you can find them.',
      link: 'https://artsandculture.google.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'A historian says of a cave painting, “We think it was made for a ritual.” Why is “think” the right word?',
    replies: [
      'Because the evidence does not prove why it was made',
      'Because ritual was the only thing early people did',
      'Because the painting was clearly meant for decoration',
      'Because scholars never agree about dates',
    ],
    right: 0,
    why: 'With no writing from the painters, we can only reason from the images and their setting. Good history marks a guess as a guess.',
  },
  {
    ask: 'An Egyptian relief shows a pharaoh twice as tall as his servants, with his head in profile and his eye seen from the front. What do these choices tell us?',
    replies: [
      'The artist could not draw realistically',
      'The artist followed rules that showed rank and each body part clearly',
      'The pharaoh was twice as tall in life',
      'The relief was made by a child',
    ],
    right: 1,
    why: 'Scale by rank and the composite view were deliberate conventions, set to show importance and to give each part its clearest form for the afterlife.',
  },
  {
    ask: 'A marble statue stands with its weight on one leg, hips tilted and shoulders tilted the other way. Which tradition invented that pose?',
    replies: [
      'Prehistoric art',
      'Egyptian tomb art',
      'Byzantine mosaics',
      'Classical Greek sculpture',
    ],
    right: 3,
    why: 'Contrapposto appears in Classical Greek sculpture around 480 BCE. Egyptian figures stood stiffly with both feet planted, and Byzantine art was flat and symbolic.',
  },
  {
    ask: 'A painting shows a saint on a flat gold background, much larger than the kneeling people. What do the gold and the scale most likely mean?',
    replies: [
      'Gold marks heaven, and size marks importance',
      'The painter wanted to show distance',
      'Gold was the cheapest paint of the time',
      'The saint was added later by another painter',
    ],
    right: 0,
    why: 'Medieval painters used gold and scale as symbols. Their aim was to show holy meaning, not a view through a window.',
  },
  {
    ask: 'Renaissance artists revived Greek and Roman ideals. Which pair best describes what they added?',
    replies: [
      'Gold backgrounds and bigger saints',
      'Flat color and bold cropping',
      'Visible brushstrokes and bright outdoor light',
      'Perspective and studied anatomy',
    ],
    right: 3,
    why: 'Renaissance artists revived Greek and Roman ideals and added linear perspective and anatomical study, which gave them convincing space and bodies.',
  },
  {
    ask: 'A rich Florentine banker pays a painter to decorate a chapel with his family’s portraits. What is the banker’s role called?',
    replies: ['A fresco', 'A patron', 'A critic', 'A kouros'],
    right: 1,
    why: 'A patron pays for art and so shapes it. The Church and families like the Medici were the great patrons of the Renaissance.',
  },
  {
    ask: 'A painter uses a dramatic spotlight effect, deep shadows and bright highlights on a violent biblical scene. Which term and period fit?',
    replies: [
      'Cubism, early 1900s',
      'Chiaroscuro, Baroque',
      'Ukiyo-e, Edo Japan',
      'Pop art, 1960s',
    ],
    right: 1,
    why: 'Strong contrast of light and dark is chiaroscuro, a signature of the Baroque and of painters like Caravaggio.',
  },
  {
    ask: 'Which pair of inventions helped turn painters toward painting light and impressions?',
    replies: [
      'The printing press and the kiln',
      'Linear perspective and oil paint',
      'The camera and the paint tube',
      'Woodblock printing and the potter’s wheel',
    ],
    right: 2,
    why: 'Photography (1839) took over likeness, and the paint tube (1841) made outdoor painting practical. Together they pushed Impressionists toward the feel of passing light.',
  },
  {
    ask: 'A work consists of a typed list of instructions that other people carry out to make a wall drawing. Which idea best explains calling it art?',
    replies: [
      'The idea is the artwork, so the making can be done by others',
      'The skill of the drawing is all that matters',
      'It copies nature closely',
      'Art must be made with the artist’s own hands',
    ],
    right: 0,
    why: 'Conceptual art holds that the idea, not the object, is the heart of the work. A single artist’s hand is not required.',
  },
  {
    ask: 'You are analyzing a Japanese woodblock print for a class. Which sentence makes a good analytical claim?',
    replies: [
      'This print is beautiful and I like it',
      'The print is old',
      'The curved line of the wave draws the eye first, because it is the biggest and darkest shape',
      'Hokusai was Japanese',
    ],
    right: 2,
    why: 'A good claim names something you can see (the curved line), says what it does (draws the eye), and gives a reason (largest, darkest shape). The others state taste or bare facts.',
  },
  {
    ask: 'A painting of a street shows a steam train and short, visible brushstrokes. What is the most careful way to date it?',
    replies: [
      'Definitely 1500, by the brushwork',
      'Probably the 1800s: steam trains rule out earlier dates, and the strokes suggest Impressionism',
      'It cannot be dated at all',
      'Ancient, because the paint looks old',
    ],
    right: 1,
    why: 'A steam train sets the earliest date in the early 1800s, and the style narrows it. A careful date is a range with reasons and a confidence word.',
  },
  {
    ask: 'You ask a group “What do you see?” and nobody answers for several seconds. What should you do?',
    replies: [
      'Answer it yourself right away',
      'Move on to the next work',
      'Wait about five seconds, then try a smaller question such as “What colors do you see?”',
      'Ask who knows the artist’s name',
    ],
    right: 2,
    why: 'Silence is thinking time. If it runs on, a smaller, easier question gets people started. Answering yourself teaches the group you will always rescue them.',
  },
  {
    ask: 'An imagined contract pays 900 florins for an altarpiece: one third on signing, the rest in three equal installments. How much is each installment?',
    replies: ['200', '300', '100', '600'],
    right: 0,
    why: 'One third of 900 is 300, paid on signing. That leaves 600, and 600 ÷ 3 = 200 for each installment.',
  },
  {
    ask: 'Which sentence is the strongest thesis for comparing two portraits?',
    replies: [
      'Both portraits show a person.',
      'One portrait is older than the other.',
      'Both were painted on canvas.',
      'The first sitter’s direct gaze creates closeness that the second sitter’s turned head avoids',
    ],
    right: 3,
    why: 'A thesis makes a claim that someone could argue with, about what a difference does. The others are facts nobody can dispute, so they leave the reader with “so what?”',
  },
  {
    ask: 'Which sentence is analysis, not mind reading or empty praise?',
    replies: [
      'The painter was lonely when he made it.',
      'It is a powerful and moving painting.',
      'The single window is the only light, so the eye goes to it first.',
      'Anyone can feel how sad it is.',
    ],
    right: 2,
    why: 'It points at something you can see and says what it does. The others claim a feeling no one can check, or praise without a detail.',
  },
  {
    ask: 'A museum record gives a cup’s date as “about 500 BCE.” How should its wall label give the date?',
    replies: [
      'Made in exactly 500 BCE',
      'Made about 500 BCE, matching the record',
      'Made in the Bronze Age',
      'Leave the date off, since it is uncertain',
    ],
    right: 1,
    why: 'A label repeats the record’s level of certainty. “Exactly” claims more than the record knows, and leaving the date off hides what a visitor wants to know.',
  },
  {
    ask: 'A vase’s papers show owners until 1934, then nothing until 1949. What is the right first step?',
    replies: [
      'Note the gap as a question, look for papers on 1934–1949, and promise nothing',
      'Tell the owner it is stolen',
      'Say it is genuine, since the later papers are good',
      'Ignore the gap, since old objects always have them',
    ],
    right: 0,
    why: 'A gap through 1933–1945 is a question to research, not an accusation. It is also a reason not to promise anything until papers are found.',
  },
  {
    ask: 'A lab tests fired clay by the light its minerals give off when heated. What does the test tell you?',
    replies: [
      'Which artist painted the pot',
      'Whether the pot is worth a lot of money',
      'That the pot is certainly genuine',
      'Roughly when the clay was last fired',
    ],
    right: 3,
    why: 'The test reads the stored energy that builds after a firing, so it dates the last firing of the clay. It cannot tell who painted the pot, or prove the whole object genuine.',
  },
  {
    ask: 'You want a living painter’s new painting for a newsletter, and its museum page shows no license. What should you do first?',
    replies: [
      'Use it, since it is online',
      'Ask the museum or the artist for permission, and credit the work if they agree',
      'Use it only if you crop out the signature',
      'Use a fair-use claim, since you are not selling anything',
    ],
    right: 1,
    why: 'A living artist’s recent work is almost surely protected. Permission comes first, and “fair use” is a defense argued after a dispute, not a permission.',
  },
  {
    ask: 'Two readers stumble at the same sentence of your guide. What should you do?',
    replies: [
      'Explain it to them, and leave the sentence as it is',
      'Cut the readers’ comments, since they are not experts',
      'Rewrite that sentence, since the trouble is on the page',
      'Make the whole guide longer',
    ],
    right: 2,
    why: 'Visitors will not have you there to explain. When two fresh readers stumble in one place, the problem is on the page, so fix it.',
  },
];
