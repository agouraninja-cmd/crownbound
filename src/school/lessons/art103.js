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
];
