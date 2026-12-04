// ART 301 — Senior Studio & Portfolio. Professor Nilufar Barzegar, the Art Studio (the Great Theater,
// Highstrand Commons). Finding a subject and a body of work, critique (giving and taking it),
// photographing, framing and installing work, and the artist statement, website and a first show.
// Its stations: 0 the demonstration table (sketchbook studies, a painting to photograph, the
// framing and hanging models), 1 the model’s stand (Cosmo, five studies on easels in a circle),
// 2 the kiln (Lena, packing finished work). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'art301-1',
    title: 'Finding your subject and a body of work',
    minutes: 14,
    goals: [
      'Tell a single piece from a body of work, and say what holds one together',
      'Find a subject by testing it with quick studies, not by guessing',
      'Set a plan with a subject, an idea, a limit and a number of pieces',
    ],
    steps: [
      {
        say: 'Welcome to your last year in the studio. Until now every assignment came with a prompt. This year nobody hands you one, and that is the whole point.',
        board: {
          title: 'ART 301 · Lesson 1: A body of work',
          lines: [
            'One piece is a sentence; a body of work is a paragraph',
            'What holds the pieces together: subject, idea, approach',
            'Finding the subject: studies, then patterns',
            'The plan: a limit, a number and a deadline',
          ],
        },
      },
      { say: 'A body of work is a group of pieces that belong together and make each other stronger. A viewer should walk in and feel one mind at work.' },
      { say: 'Claude Monet painted the same grainstacks, or haystacks, in about two dozen canvases in 1890 and 1891. Only the light and season changed.' },
      { say: 'Giorgio Morandi spent decades painting bottles, jars and bowls on a table. The subject stayed still, so he could look harder every year.' },
      {
        check: {
          ask: 'Which of these is closest to a body of work?',
          replies: [
            'Twelve paintings of twelve unrelated things in twelve styles',
            'One very large painting with everything you like in it',
            'Twelve small paintings of one corner of your kitchen at different hours',
          ],
          right: 2,
          why: 'The same subject looked at again and again, with one thing changing, makes pieces that belong together. Twelve unrelated pieces are a sampler, not a body of work.',
        },
      },
      {
        say: 'So how do you find a subject? Not by thinking harder. You look at what you have already been doing, because your hand has been voting for years.',
        board: {
          title: 'Three questions for finding a subject',
          lines: [
            '1. What do I keep drawing or photographing without being asked?',
            '2. What do I want to find out, or say?',
            '3. What can I reach again and again, easily and cheaply?',
            'The answer is usually already in your sketchbook',
          ],
        },
      },
      { say: 'The third question is practical. A subject you can only reach once a year will give you one piece. A subject outside your door will give you forty.' },
      {
        say: 'Next, the difference between a subject and an idea. They work as a pair, and a body of work needs both.',
        board: {
          title: 'Subject, idea, approach',
          lines: [
            'Subject: what you look at (hands at work)',
            'Idea: what you are finding out (how skill lives in the body)',
            'Approach: how you make it (oil, small panels, close up)',
            'Subject gets you started; the idea keeps you going',
          ],
        },
      },
      {
        check: {
          ask: 'A student says: “My subject is sadness.” What is the most useful next step?',
          replies: [
            'Start painting sad faces at once',
            'Find something she can look at, such as an empty chair, and let the idea work through it',
            'Change her subject to something happier',
          ],
          right: 1,
          why: 'Sadness is an idea, not a subject. You cannot look at it. An empty chair, a coat left on a hook or a kitchen at night can be looked at, and the idea comes through the looking.',
        },
      },
      { say: 'Before you commit, test the subject. Do thirty or fifty quick studies in your sketchbook, ten minutes each, and then lay them all out on a table.' },
      {
        lab: {
          title: 'Reading twelve pages of studies',
          at: 0,
          intro: 'Come to the demonstration table. A student has laid out twelve pages from her sketchbook and cannot decide what to make. Let’s read them together.',
          steps: [
            {
              do: 'Lay the twelve pages out in rows',
              see: 'Eight pages show single objects: a bicycle, a leaf, a stairwell, a teacup and four more. Four pages show hands: hands with thread, hands in dough, hands holding a cup, hands around a hammer.',
            },
            {
              do: 'Pick up the pages you want to keep looking at',
              see: 'You find yourself picking up the hands. The line on those pages is quicker and surer than on the bicycle, as if the hand knew what it wanted to draw.',
            },
            {
              do: 'Ask what repeats',
              ask: 'Four of the twelve pages show hands doing a task. What does that tell you?',
              replies: [
                'Hands at work are a strong candidate: they repeat without being forced',
                'The bicycle must be the subject, since it came first',
                'The leaf, because it is the prettiest drawing',
              ],
              right: 0,
              why: 'A subject picks you when it keeps turning up on its own. Pretty or first does not matter. What returns, and what your line does well, matters.',
            },
            {
              do: 'Say the idea in one line',
              see: 'You write: “Hands at work: how skill shows in the body.” The one line already suggests pieces: a baker, a mechanic, a tailor. You now have a subject and an idea.',
            },
          ],
          record: 'In your own words: what do you keep returning to in your own sketchbook or camera roll?',
          after: 'That is how most bodies of work begin: not with a bolt of inspiration, but by noticing what you were already doing.',
        },
      },
      {
        say: 'Now give the work a limit. Constraints are not cages. Morandi’s small table kept him from wandering, and the limit made him inventive.',
        board: {
          title: 'Useful limits',
          lines: [
            'Size: every piece the same (16 × 20 inches)',
            'Palette: four colors only',
            'Material: one medium, such as oil on panel',
            'Format: all portrait, or all square',
            'Pick two or three. Too many limits stall you',
          ],
        },
      },
      { say: 'Vary each piece on purpose. If the second painting is a copy of the first, you learn nothing. Change the light, the angle or the distance.' },
      {
        say: 'Then set a number and a deadline. For a year, aim for eight to twelve finished pieces, and make a few extra so you can cut the weakest.',
        board: {
          title: 'The plan',
          lines: [
            'Subject + idea in one line',
            'Two or three limits',
            'A number: 8–12 finished pieces, 2–3 spare',
            'A dated plan: one piece every 3–4 weeks',
            'Each piece should vary the last, not copy it',
          ],
        },
      },
      {
        code: {
          title: 'Your body of work in a few sentences',
          kind: 'write',
          prompt: 'Write three to five sentences that set out your body of work: its subject, the idea behind it, one limit you will keep and how many pieces you plan to make.',
          starter: 'I will make some art.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Says it in the first person (I or my)', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'Names a limit (only, same, every, each, limit)', uses: '\\b(only|same|every|each|limit)\\b', flags: 'i' },
            { name: 'Gives a number of pieces', uses: '\\b(\\d+|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “My subject is…” and name something you can look at.',
            'Add the idea: “I want to show…” or “I want to find out…”.',
            'Then one limit and a number: “Every piece will be…” and “I plan to make twelve.”',
          ],
          solution: 'My subject is the hands of people at work: my mother sewing, my uncle fixing an engine, a baker shaping dough. I want to show how skill lives in the body, and how ordinary work can be beautiful. Every piece will be an oil painting on a 16 by 20 inch panel, using a palette of only four colors. I plan to make twelve paintings by April and show the best eight.',
          review: 'Does it name a subject that can be looked at (not just a feeling), an idea, one real limit and a number? Is it written plainly, in the first person?',
          after: 'That paragraph is your compass for the year. When you are lost in March, come back and read it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which two limits would you choose for your own body of work, and what would each one push you to do?',
          example: 'One size, 12 by 12 inches, so I stop fretting about format. Four colors, so I have to mix carefully.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: look at what you already return to, test it with studies, give it an idea and a limit, and plan a number of pieces.' },
    ],
    recap: [
      'A body of work is a group of pieces held together by a subject, an idea and an approach, and made stronger by each other.',
      'Find the subject in what you already return to: do thirty to fifty quick studies and lay them out to see what repeats.',
      'A subject is something you can look at; an idea is what you find out through looking. You need both.',
      'Plan with a limit or two, about 8–12 finished pieces plus a few spare, and a date for each piece.',
    ],
    words: [
      { term: 'body of work', means: 'a group of related pieces held together by a subject and idea' },
      { term: 'series', means: 'pieces on one subject made one after another, each varying the last' },
      { term: 'subject', means: 'what you look at and depict' },
      { term: 'concept', means: 'the idea you are exploring through the subject' },
      { term: 'constraint', means: 'a limit, such as one size or a four-color palette, that focuses the work' },
      { term: 'studies', means: 'quick, small trial drawings or paintings made to test an idea' },
    ],
    homework: {
      deed: 'Lay out 20 studies and write a one-line plan for your body of work',
      how: 'Spend about 5 minutes each on twenty small studies in a sketchbook or on your phone, of things you keep coming back to. Lay them all out on a floor or table and mark the four you most want to keep looking at. Write one sentence naming the subject and the idea, plus two limits and a number of pieces. Stick it where you work.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'art301-2',
    title: 'Critique: giving and taking feedback',
    minutes: 14,
    goals: [
      'Give feedback that describes what you see before it judges',
      'Use a structured critique, with the artist asking the questions',
      'Take feedback calmly, sort it, and decide what to use',
    ],
    steps: [
      {
        say: 'Critique is the studio’s oldest habit: the work goes up, the circle forms, and people talk. Done badly it stings. Done well it saves you months.',
        board: {
          title: 'ART 301 · Lesson 2: Critique',
          lines: [
            'A critique is a conversation, not a verdict',
            'Giving: describe, then wonder, then suggest',
            'A structured process: the artist asks the questions',
            'Taking: listen, write it down, sort it, decide',
          ],
        },
      },
      { say: 'Critique has one rule: be kind and be specific. Kind without specific is useless, and specific without kind makes people stop listening.' },
      { say: 'The purpose is simple: you made the piece, so you cannot see it fresh. Other eyes show you what a viewer actually sees, as opposed to what you meant.' },
      {
        say: 'The best comments start with what is actually there. Describe first. Judgment without description is just a mood.',
        board: {
          title: 'Useful comments',
          lines: [
            'I notice… (what is there, plainly)',
            'I wonder… (a question about a choice)',
            'What if… (an idea to try, offered lightly)',
            'Tie it to the artist’s aim, not to your taste',
            'Not: “I love it” / “I hate it” / “fix it”',
          ],
        },
      },
      {
        check: {
          ask: 'Which comment would help the artist most?',
          replies: [
            'I hate the colors',
            'It’s great, I wouldn’t change a thing',
            'You should paint it more like Monet',
            'I notice the red corner draws my eye first. Is that where you want us to look?',
          ],
          right: 3,
          why: 'It says what the viewer sees, then asks about the artist’s intention. The artist can act on it. “I hate it” and “it’s great” give nothing to work with.',
        },
      },
      {
        say: 'Choreographer Liz Lerman designed a method used in many studios and workshops, called the Critical Response Process. It has four steps.',
        board: {
          title: 'Critical Response Process (Liz Lerman)',
          lines: [
            '1. Responders say what was meaningful or striking',
            '2. The artist asks questions about the work',
            '3. Responders ask neutral questions',
            '4. Opinions only if the artist gives permission',
          ],
        },
      },
      { say: 'Step 2 is the heart of it. The artist asks first, so the talk goes where she needs it, not where the loudest voice wants it.' },
      { say: 'Step 3 is subtle. A neutral question has no opinion hidden inside. “Have you thought of making it lighter?” is a suggestion wearing a question mark.' },
      {
        check: {
          ask: 'Which one is a neutral question about a dark painting?',
          replies: [
            'Don’t you think it would be better lighter?',
            'What led you to keep the lower half so dark?',
            'Why would you make it so gloomy?',
          ],
          right: 1,
          why: 'It asks about the artist’s thinking and has no verdict inside. The other two push an opinion (lighter is better, gloomy is wrong) under a question’s clothes.',
        },
      },
      {
        lab: {
          title: 'A critique circle round the model',
          at: 1,
          intro: 'Come to the model’s stand. Cosmo held one pose for five students. Their drawings are up on easels, and we will talk about one.',
          steps: [
            {
              do: 'Walk the circle once without speaking',
              see: 'Five drawings of one pose. One is heavy contour, two is soft tone, four is huge on the page, five a quick gesture. Drawing three has broad dark shoulders and lines fading toward the feet.',
            },
            {
              do: 'Say what you see in drawing three',
              ask: 'Which comment describes the drawing, without judging it?',
              replies: [
                'The shoulders are drawn broad and dark, and the lines get lighter toward the feet',
                'It’s wrong, the proportions are off',
                'I could do that better',
              ],
              right: 0,
              why: 'The first one says what is on the page. The artist can check it against what she meant. “Wrong” and “better” are verdicts, and she can do nothing with them yet.',
            },
            {
              do: 'Hear the artist’s question',
              see: 'The artist of drawing three says: “I wanted it to feel like his weight was settling into one leg. Did that come through?” Now the talk has a direction.',
            },
            {
              do: 'Offer a neutral question',
              ask: 'Which is the neutral question for this artist?',
              replies: [
                'Don’t you think the feet should be darker?',
                'Why can’t you finish the feet?',
                'What made you lighten the lines toward the feet?',
              ],
              right: 2,
              why: 'It asks about her decision and does not steer her. Her answer may be “the other foot is barely touching the floor,” and you both learn something.',
            },
            {
              do: 'Listen to three classmates',
              ask: 'Three people, separately, say they cannot tell where the floor is. What should the artist do?',
              replies: [
                'Dismiss it: critique is only opinion',
                'Take it seriously: the same thing noticed by several people is usually real',
                'Redo the whole drawing',
              ],
              right: 1,
              why: 'One comment is one view. The same comment from several people is a pattern, and patterns are the most reliable thing a critique gives you.',
            },
          ],
          record: 'In your own words: what is the difference between describing a drawing and judging it?',
          after: 'Notice how much calmer it was once the comments described first. That is the whole trick.',
        },
      },
      { say: 'A critique is also a skill you will use after you graduate, with art directors, clients and editors. Practice here is cheap.' },
      {
        say: 'Now the other seat. When it is your work on the wall, the hard part is not speaking. Your job is to listen and write.',
        board: {
          title: 'Taking a critique',
          lines: [
            'Don’t defend or explain while people speak',
            'Write it all down, word for word',
            'Ask clarifying questions, not arguing ones',
            'Sort it afterward, not in the room',
            'You decide what to use. Always',
          ],
        },
      },
      {
        say: 'Sort what you collected into three piles: keep, consider and set aside. Use the board as your guide.',
        board: {
          title: 'Sorting feedback',
          lines: [
            'Keep: said by several, or it matches your own doubt',
            'Consider: one voice, interesting, try it small',
            'Set aside: fits someone else’s taste, not your aim',
            'Comments are about the work, never about you',
            'Wait a day before you change anything',
          ],
        },
      },
      { say: 'Now try the giving side yourself. Imagine you are standing in the circle in front of a classmate’s painting, and she is waiting to hear you.' },
      {
        code: {
          title: 'Give a useful critique',
          kind: 'write',
          prompt: 'A classmate shows a painting of a bridge at night, in dark blues, with one lit yellow window. Write three or four sentences of feedback: say what you notice, ask a question and offer one thing to try.',
          starter: 'This is bad. Fix it.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says what you notice (“I notice” or “I see”)', uses: '\\bI (notice|see)\\b', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Refers to the painting (window, blue, bridge, dark)', uses: 'window|blue|bridge|dark', flags: 'i' },
            { name: 'No put-downs (hate, ugly, bad, wrong, boring…)', lacks: '\\b(hate|ugly|terrible|stupid|awful|bad|wrong|boring|horrible|worst|lame|dumb|sucks|worthless|trash|garbage)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “I notice…” and say what your eye does first.',
            'Ask a neutral question about a choice: “What led you to…?”',
            'Finish with a light idea: “I wonder if…” or “What if…”.',
          ],
          solution: 'I notice the single yellow window is the first thing my eye lands on, and everything around it is dark blue. What do you want a viewer to feel about whoever is inside? I wonder if the blues in the bridge could vary a little more, so the window glows even brighter. What if the water carried a small reflection of that light?',
          review: 'Does it describe before it suggests? Is there a real neutral question? Is it free of verdicts and tied to the painting itself?',
          after: 'That is a comment an artist can use on Monday morning. Keep that shape.',
        },
      },
      {
        note: {
          prompt: 'In your own words: remember a comment on your work that stung. Looking back, was it a pattern, or a one-off? What did you do with it?',
          example: 'Two people said my backgrounds were muddy. It was a pattern, so I tried clean washes.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: describe before you judge, let the artist ask first, and when you are the artist, listen, write, sort and then decide.' },
    ],
    recap: [
      'Useful feedback describes what is there (“I notice…”), asks about choices (“I wonder…”) and ties itself to the artist’s aim.',
      'In the Critical Response Process the artist asks questions and responders ask neutral ones; opinions wait for permission.',
      'A neutral question has no opinion hidden in it. “Have you thought of…?” is usually a suggestion.',
      'Taking critique: listen, write it all down, sort it into keep, consider and set aside, and decide for yourself.',
    ],
    words: [
      { term: 'critique', means: 'a group conversation about a work, to help the artist see it freshly' },
      { term: 'Critical Response Process', means: 'Liz Lerman’s four-step method in which the artist asks questions' },
      { term: 'neutral question', means: 'a question that asks about the artist’s thinking without hiding an opinion' },
      { term: 'pattern', means: 'the same comment arriving from several people, which is usually worth acting on' },
      { term: 'intent', means: 'what the artist meant the work to do' },
    ],
    homework: {
      deed: 'Hold a 15-minute critique of one piece with two people',
      how: 'Show one piece to two people: classmates, friends, anyone willing. Say what you meant in a sentence, then ask them two questions about the piece. Let them say what they noticed, and write down their words without defending. Afterward sort the notes into keep, consider and set aside. Wait a day before changing anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'art301-3',
    title: 'Photographing, framing and installing work',
    minutes: 14,
    goals: [
      'Photograph a flat work in even light, square-on, with true color',
      'Choose a simple, protective frame, and hang work at the right height',
      'Space and label work so that a wall looks professional',
    ],
    steps: [
      {
        say: 'Here is an uncomfortable truth. Most people will see your work first as a photograph, on a screen or in a jury’s inbox. Learn to take a good one.',
        board: {
          title: 'ART 301 · Lesson 3: Photograph, frame, hang',
          lines: [
            'Photographing: light, angle, color, edges',
            'Framing: protect and finish, never compete',
            'Hanging: height, spacing and labels',
            'Keeping a record of every piece',
          ],
        },
      },
      {
        say: 'Light first. You want it soft and even across the whole work, with no hot spots. Daylight is best.',
        board: {
          title: 'Light',
          lines: [
            'Daylight from a big window, or outdoors in open shade',
            'Never direct sun, and never on-camera flash',
            'Light both sides evenly (two windows, or a white card)',
            'No mixing: window light plus a lamp gives two colors',
            'Overcast days are a gift',
          ],
        },
      },
      {
        say: 'Then the angle. The camera must be square to the work. If you tilt, the rectangle becomes a trapezoid and the whole piece looks wrong.',
        board: {
          title: 'Camera position',
          lines: [
            'Work hung flat, camera lens at its center',
            'Camera parallel to the wall: use the grid lines on your phone',
            'Fill the frame, then crop out the wall and floor',
            'Tripod or a steady stack of books',
            'Shoot at a high file quality, in focus',
          ],
        },
      },
      {
        check: {
          ask: 'You photograph a glossy oil painting with your phone flash. The photo has a white blaze. What is the best fix?',
          replies: [
            'Move closer and use the flash on a lower setting',
            'Turn the flash off and use soft daylight, with the camera square-on',
            'Take it from above, looking down at a steep angle',
          ],
          right: 1,
          why: 'Flash makes a hard white glare on varnish. Soft window light spread across the work, shot straight on, shows the surface and the color honestly.',
        },
      },
      { say: 'Next, color. Your camera guesses the color of the light, and it often guesses wrong. A cheap gray card in the first shot lets you fix it.' },
      {
        lab: {
          title: 'Photographing a painting well',
          at: 0,
          intro: 'Come to the demonstration table. A small oil painting leans on the wall, with a tripod, a phone and a gray card ready. Let’s shoot it.',
          steps: [
            {
              do: 'Hang it near the window with the lamps on',
              see: 'You take a first shot. The left side, near the window, looks cool and bluish. The right side, near the ceiling lamp, looks orange. A bright patch glints on the varnish.',
            },
            {
              do: 'Look at the shot and find the cause',
              ask: 'Why is one side blue and the other orange?',
              replies: [
                'The paint is changing color on the wall',
                'Two kinds of light: cool daylight and a warm lamp',
                'The phone’s lens is dirty',
              ],
              right: 1,
              why: 'Daylight is bluer and bulbs are warmer, and the camera cannot correct both at once. That is why we turn the lamps off and use only one source.',
            },
            {
              do: 'Lamps off, white card on the far side, square up, shoot',
              see: 'The window light, bounced back by the card, is even and soft. With the lens at the middle of the painting and the grid lines matching the edges, the rectangle comes out straight. The lamp’s glint is gone.',
            },
            {
              do: 'Put the gray card in the frame and take one more',
              ask: 'What is the gray card for?',
              replies: [
                'It brightens the painting',
                'It checks the focus',
                'It lets you set the white balance, so the colors match the real work',
              ],
              right: 2,
              why: 'The card is a known neutral gray. You tell your software or app “this is gray,” and it corrects every color in the photo to match.',
            },
          ],
          record: 'In your own words: list the four things you did to get a true photograph of the painting.',
          after: 'Soft even light, square on, one light source, true color. That is a professional photograph, and it costs almost nothing.',
        },
      },
      {
        say: 'For each piece, shoot a set: the whole piece, a close detail, and the edge or side. Sculpture needs three or four views on a plain backdrop.',
      },
      { say: 'Name files lastname_title_year.jpg. Keep originals; export web copies about 2000 pixels long. Note title, medium, size, year and price.' },
      {
        say: 'Now framing. A frame protects the work and finishes it. It should never fight with it. Simple wins, usually a plain wood or black frame.',
        board: {
          title: 'Framing',
          lines: [
            'Paper work: acid-free (archival) mat, hinged, not glued flat',
            'Glazing: glass or acrylic; UV-filtering glazing slows fading',
            'Oil and acrylic on canvas: usually no glass',
            'Wire: D-rings on the back, a third of the way down',
            'Wrapped canvases can hang without a frame',
          ],
        },
      },
      {
        check: {
          ask: 'You are framing an oil painting on canvas for a show. Which is the usual choice?',
          replies: [
            'A simple frame and no glass, so the surface shows',
            'Glass pressed tight against the paint',
            'Taping it inside a mat like a drawing',
          ],
          right: 0,
          why: 'Oil and acrylic on canvas are usually framed without glass, which would glare and could stick to the paint. Works on paper need glazing and a mat.',
        },
      },
      { say: 'Mounting hardware matters. Run picture wire between the two D-rings with a little slack, and use hangers rated well above the painting’s weight.' },
      {
        say: 'Hanging. The common gallery standard is to put the center of each work at about 57 inches from the floor, roughly average eye level.',
        board: {
          title: 'Hanging height',
          lines: [
            'Center of the work at about 57 inches above the floor',
            'Bottom edge = 57 − (height ÷ 2)',
            'Example: 36 in tall: bottom edge at 57 − 18 = 39 in',
            'Use a level, and hangers rated for the weight',
            'Hang to the center, not to the top edge',
          ],
        },
      },
      {
        solve: {
          title: 'Where does the bottom edge go?',
          prompt: 'A framed painting is 24 inches tall. You want its center at 57 inches above the floor. How high above the floor should its bottom edge be, in inches?',
          answer: 45,
          unit: 'inches',
          hints: [
            'The center is half the height above the bottom edge.',
            'Half of 24 is 12. Subtract 12 from 57.',
          ],
          solution: 'The bottom edge is half the painting’s height below the center. 24 ÷ 2 = 12. 57 − 12 = 45 inches above the floor.',
          after: 'If you lined every piece up by its bottom edge instead, tall pieces would sit too high. Hang by the center.',
        },
      },
      {
        check: {
          ask: 'A 48-inch-tall painting and a 12-inch-tall one hang side by side. Where do their centers go?',
          replies: [
            'Both centers at about 57 inches, so the tops differ',
            'Both tops at 57 inches, so the centers differ',
            'Both bottoms at 57 inches',
          ],
          right: 0,
          why: 'Hanging by the center keeps the eye level of the whole wall steady. Aligning tops drops the big piece’s center far too low; aligning bottoms lifts it far too high.',
        },
      },
      {
        say: 'Groups of work need even gaps. Measure the wall, subtract the widths of the work, and divide by the number of gaps, counting both ends.',
        board: {
          title: 'Equal spacing',
          lines: [
            'Gap = (wall width − total of all widths) ÷ (pieces + 1)',
            'Example: wall 120 in, two pieces of 30 and 40 in',
            'Gap = (120 − 70) ÷ 3 = 16.7 in',
            'Mark each left edge on the wall with tape first',
          ],
        },
      },
      {
        solve: {
          title: 'Three paintings on one wall',
          prompt: 'A wall is 144 inches wide. You will hang three paintings, 20, 30 and 16 inches wide, with equal gaps between them and at both ends. How wide is each gap, in inches?',
          answer: 19.5,
          tolerance: 0.1,
          unit: 'inches',
          hints: [
            'Add the widths first: 20 + 30 + 16.',
            'Subtract that from 144, then divide by 4: three pieces make four gaps.',
          ],
          solution: 'Total widths = 20 + 30 + 16 = 66. Space left = 144 − 66 = 78. Three pieces have four gaps (two ends and two between): 78 ÷ 4 = 19.5 inches.',
          after: 'Mark the first left edge at 19.5 inches, the next at 19.5 + 20 + 19.5, and so on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you set up to photograph a painting, and why does each choice matter?',
          look: ['window', 'soft', 'flash', 'square', 'gray card', 'white balance', 'light'],
          model: 'I hang it near a big window with the lamps off, so the light is soft and one color. I turn the flash off, because it glares on varnish. I put the camera square to the middle of the work so the edges are straight. A gray card in the first shot lets me correct the colors.',
        },
      },
      {
        say: 'Last, the label. Put a small label beside each piece at the same height: your name, the title, the medium, the year and the price, or “not for sale.”',
      },
      { pause: PAUSE },
      { say: 'So today in one line: soft even light and square-on photographs, simple protective frames, centers at 57 inches and equal gaps.' },
    ],
    recap: [
      'Photograph flat work in soft daylight, one light source, no flash, with the camera square to the center and a gray card for true color.',
      'Keep a record for each piece: full view, detail and edge, a clear file name, and title, medium, size, year and price.',
      'Frame simply and protectively: archival mat, UV-filtering glazing for paper, no glass for most canvas.',
      'Hang the center at about 57 inches, space groups evenly with (wall − widths) ÷ (pieces + 1), and label each piece.',
    ],
    words: [
      { term: 'white balance', means: 'the camera setting that makes the colors in a photo match the real light' },
      { term: 'gray card', means: 'a neutral gray card used to set true color in a photograph' },
      { term: 'archival', means: 'made of acid-free materials that will not damage the work over time' },
      { term: 'mat', means: 'the paper border between a work on paper and its frame' },
      { term: 'glazing', means: 'the glass or acrylic sheet in front of a framed work' },
      { term: 'D-ring', means: 'a metal ring screwed to a frame’s back to hold the hanging wire' },
      { term: 'center line', means: 'the height, about 57 inches, at which the middle of each work hangs' },
    ],
    homework: {
      deed: 'Photograph three pieces and write their record sheets',
      how: 'Pick three of your pieces. Photograph each in soft window light, with the lamps off and no flash, the camera square on, with a full view and a close detail. Name the files lastname_title_year. Then write for each: title, medium, height by width, year and price (or NFS, not for sale). Check your photos on a screen next to the real work: do the colors match?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'art301-4',
    title: 'Artist statement, website and a first show',
    minutes: 14,
    goals: [
      'Write a plain, honest artist statement of about 100 to 200 words',
      'Build a small portfolio website and a short bio',
      'Plan a first show, price work and handle a sale sensibly',
    ],
    steps: [
      {
        say: 'You have the work, the photographs and the courage to be looked at. Today is the part where other people find you: words, a website and a show.',
        board: {
          title: 'ART 301 · Lesson 4: Statement, site, show',
          lines: [
            'The artist statement: what, how and why',
            'Bio, CV and a small website',
            'Planning a first show, backwards from opening night',
            'Pricing, commission and keeping your rights',
          ],
        },
      },
      { say: 'An artist statement is short writing beside your work. It is not a riddle. It helps a stranger look with a little more understanding.' },
      {
        say: 'A good statement is plain, in the first person, and answers three questions in about 100 to 200 words.',
        board: {
          title: 'The statement: three questions',
          lines: [
            'What do I make? (subject and medium)',
            'How do I make it? (materials, process, limits)',
            'Why? (what I am finding out or want you to feel)',
            'First person, present tense, plain words',
            'About 100–200 words. Read it aloud',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a good artist statement?',
          replies: [
            'My work interrogates the liminal dialogue between memory and space.',
            'I paint my grandmother’s kitchen at all hours, in oil, to see what stays.',
            'This is the best series I have ever made.',
          ],
          right: 1,
          why: 'It says what, how and why in plain words, and a stranger can picture it. The first is empty “art-speak,” and the third only praises the work instead of describing it.',
        },
      },
      { say: 'The test is simple. Read it aloud to a friend who does not paint. If they cannot repeat what you make, rewrite it.' },
      {
        code: {
          title: 'Write your artist statement',
          kind: 'write',
          prompt: 'Write a statement of about 100 to 200 words for your own work, or for the work you plan to make. Say what you make, how you make it and why. Use plain words and the first person.',
          starter: 'My work explores the liminal dialogue between memory and space.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'At least four sentences', sentences: [4, 14] },
            { name: 'In the first person (I or my)', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'Names a material or medium (oil, clay, ink, pencil…)', uses: '\\b(oil|acrylic|clay|ink|paint|charcoal|ceramic|watercolor|pencil|graphite|photograph|collage)\\w*', flags: 'i' },
            { name: 'No art-speak (liminal, interrogate, juxtapose…)', lacks: 'liminal|interrogat|juxtapos|dialectic|discourse|ontolog', flags: 'i' },
          ],
          hints: [
            'First sentence: what you make, and in what medium.',
            'Next, how: your materials, your size, your limits, how you work.',
            'Last, why: what you are trying to find out or to make a viewer feel.',
          ],
          solution: 'I paint the hands of people at work: my mother sewing, my uncle fixing an engine, a baker shaping dough. I work in oil on small wood panels, and I limit my palette to four colors so that I have to look closely at every shape. I start each painting with quick pencil studies from life, then paint over several evenings. I keep the pictures small, so that I can finish one before my interest fades. I grew up watching skilled people who never called themselves artists. I want viewers to see the intelligence in ordinary work, and to look at their own hands a little differently afterward.',
          review: 'Is it plain and specific? Does it name materials and process, and a real reason? Could a stranger repeat what the artist makes?',
          after: 'That is a statement a gallery would be glad to hang beside the work. Revise it every time the work changes.',
        },
      },
      { say: 'Two more documents. A bio is a short paragraph about you, often in the third person: who you are and what you make, in three or four sentences.' },
      { say: 'A CV is a dated list, newest first: education, shows, awards. Just starting? List school shows. Keep every date exact and never pad it.' },
      {
        say: 'Then the website. It can be a one-page site, built free or cheaply. It needs to be clear, fast and about the work.',
        board: {
          title: 'A small portfolio site',
          lines: [
            'Home: your best work, big, one body at a time',
            '10–20 pieces. Fewer strong ones beat many mixed ones',
            'Each image titled, with medium, size and year',
            'About: statement, bio and a photo',
            'Contact: an email people can actually click',
          ],
        },
      },
      { say: 'Test it on your phone. Most people will see it there first. If the images are slow or tiny, they leave. Skip music and spinning effects.' },
      {
        say: 'Now the show. A first show does not need a famous gallery. Libraries, cafés, community centers, school galleries and open-studio weekends all count.',
        board: {
          title: 'Where to show first',
          lines: [
            'School and library galleries, cafés, community centers',
            'Open studios and group shows with other artists',
            'Co-op galleries (members share the work and costs)',
            'Calls for entry: read fees, deadlines and rules',
            'Ask. Many places say yes to a well-prepared proposal',
          ],
        },
      },
      {
        say: 'Plan backwards from the opening: pick the work eight weeks out, frame at six, label at four, invite at three, and hang the week before.',
        board: {
          title: 'Backwards from opening night',
          lines: [
            '8 weeks: choose the pieces; confirm space and dates',
            '6 weeks: framing and repairs; statement ready',
            '4 weeks: photographs, labels and price list done',
            '3 weeks: invitations out; tell everyone',
            '1 week: install; the day: arrive early, bring tools',
          ],
        },
      },
      {
        lab: {
          title: 'Packing work for the show',
          at: 2,
          intro: 'Come over to the kiln. Lena has a few of her own pots cooled and ready for a show. Let’s see how she gets them there in one piece.',
          steps: [
            {
              do: 'Check that the pots are completely cool',
              see: 'Lena lays her palm near the pots, then touches one. “Room temperature,” she says. “Never pack or move work that still holds kiln heat.”',
            },
            {
              do: 'Wrap one pot for the car',
              ask: 'How should a mug be handled while you wrap it?',
              replies: [
                'Lift it by the handle, which is easy to grip',
                'Hold it by the rim only',
                'Cradle the body in both hands, never by the handle or rim alone',
              ],
              right: 2,
              why: 'Handles and rims are the weakest parts of a pot. Support the whole body from below, then wrap it in soft paper and bubble wrap, padding every point that sticks out.',
            },
            {
              do: 'Label the box and the list',
              see: 'Lena tapes a card inside the lid and writes the same on her inventory list: title, medium, size, year and price. “If the box is lost or the gallery asks, the list is the proof of what I sent,” she says.',
            },
          ],
          record: 'In your own words: what goes on an inventory list for a show, and why is it worth keeping?',
          after: 'Careful hands and a good list. That is all the difference between a show and a headache.',
        },
      },
      {
        say: 'Pricing. A common start is size times a rate, plus your costs. Pick a rate per square inch for your level and raise it as demand grows.',
        board: {
          title: 'A starting price',
          lines: [
            'Price = (width × height × rate per sq in) + framing and costs',
            'Example: 12 × 16 at $0.50/sq in = $96',
            'Add a $40 frame: price $136',
            'Same price everywhere: gallery, website, your studio',
            'It is a start, not a law. Adjust with experience',
          ],
        },
      },
      {
        say: 'A gallery sells your work for a commission, often about half the price. Read the agreement first. Your costs come out of your share.',
      },
      {
        solve: {
          title: 'What do you keep?',
          prompt: 'A painting is 20 by 30 inches. You price it at $0.40 per square inch, plus $60 for the frame. A gallery sells it and keeps 50 percent of the price. After paying back your $60 frame, how many dollars do you keep?',
          answer: 90,
          unit: 'dollars',
          hints: [
            'Find the price first: area times $0.40, then add the frame.',
            'The gallery keeps half. Then subtract your own $60 frame.',
          ],
          solution: 'Area = 20 × 30 = 600 square inches. 600 × $0.40 = $240, plus the $60 frame = $300 price. The gallery keeps half, so you receive $150. After the $60 frame: $150 − $60 = $90.',
          after: 'Now you see why prices must cover the frame and the commission, or you pay to sell your own work.',
        },
      },
      {
        say: 'In the U.S., you own the copyright in your work automatically. Selling a painting does not sell the copyright unless you sign it over in writing.',
      },
      { say: 'Keep records of every sale and receipt. Sales are income you must report, and many states charge sales tax on art, so check your state’s rules.' },
      {
        check: {
          ask: 'A café offers you a month of wall space and takes no commission. What should you do before you accept?',
          replies: [
            'Hang everything the same night and hope for the best',
            'Get dates, rules for sales and insurance in writing, and make an inventory list',
            'Raise your prices to cover the café’s time',
          ],
          right: 1,
          why: 'Even a friendly place needs clear dates, who handles sales, and what happens if work is damaged. A simple email or note and your own inventory list protect both sides.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name five places near you where you could show work, and the person to ask at each.',
          example: 'The campus library, the café on Main, the community center, the open studios weekend, the student gallery.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: say what you make plainly, put a small site behind it, plan the show backwards, and price so that you keep a living.' },
    ],
    recap: [
      'An artist statement answers what, how and why in about 100–200 plain, first-person words. Read it aloud to test it.',
      'A bio is a short paragraph; a CV lists education, shows and awards, newest first. A site needs 10–20 strong, titled images and a contact.',
      'Plan a show backwards from the opening, keep an inventory, and pack work carefully, holding each piece by its body.',
      'A starting price is size times a rate plus costs; galleries often keep about half. In the U.S. you keep copyright unless you sign it away.',
    ],
    words: [
      { term: 'artist statement', means: 'a short plain piece of writing about what you make, how and why' },
      { term: 'bio', means: 'a short paragraph about the artist' },
      { term: 'CV', means: 'a dated list of an artist’s education, exhibitions and awards, newest first' },
      { term: 'call for entry', means: 'an open invitation to submit work to a juried show' },
      { term: 'commission', means: 'the share of a sale a gallery keeps, often about half' },
      { term: 'inventory list', means: 'a list of each piece sent to a show: title, medium, size, year and price' },
      { term: 'copyright', means: 'the creator’s right to copy and license the work; selling a piece does not transfer it' },
    ],
    homework: {
      deed: 'Write a 120-word statement and read it aloud to someone',
      how: 'Write 100 to 150 words about your five best pieces: what you make, how you make it and why. Read it aloud to someone who is not an artist and ask them to say back what you make. Where they stumble, rewrite. Then write a three-sentence bio and list one place you will ask about showing.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A student shows twelve small paintings of the same corner of a kitchen at different hours. Compared with twelve unrelated paintings, what does this offer?',
    replies: [
      'A body of work: one subject, looked at again and again, making the pieces stronger together',
      'Less to say, because the subject never changes',
      'A collection of studies that is not ready to show',
      'A single idea, which is the same as a single piece',
    ],
    right: 0,
    why: 'A subject seen again and again, with something varying, gives pieces that belong together. Monet’s grainstacks and Morandi’s bottles work the same way.',
  },
  {
    ask: 'Why does an artist choose limits, such as one size or a four-color palette, for a body of work?',
    replies: [
      'Limits are required by galleries',
      'They make the work faster, whatever its quality',
      'Limits focus the work and make the artist inventive inside them',
      'They stop the artist from ever changing the subject',
    ],
    right: 2,
    why: 'A few limits give the pieces a family look and keep the artist from wandering. Too many stall the work, so two or three are enough.',
  },
  {
    ask: 'In a critique, which is a neutral question about a dark painting?',
    replies: [
      'Why would you ever paint it so dark?',
      'Don’t you think it should be lighter?',
      'Have you tried a brighter color there?',
      'What led you to keep the bottom half so dark?',
    ],
    right: 3,
    why: 'A neutral question asks about the artist’s thinking and hides no opinion. The others carry a verdict or a suggestion inside the question.',
  },
  {
    ask: 'Three classmates separately say they cannot find where the focal point is in your painting. How should you treat this?',
    replies: [
      'As one person’s taste, so ignore it',
      'As a possible mistake in the critique',
      'As a pattern worth taking seriously, since several people noticed the same thing',
      'As a reason to throw the painting out',
    ],
    right: 2,
    why: 'The same observation from several people is the most reliable thing critique gives. You still decide what to do about it, after sorting.',
  },
  {
    ask: 'You are photographing a glossy painting. Which setup gives the most honest photo?',
    replies: [
      'Flash on, camera at a steep angle',
      'Soft window light, no flash, camera square at the center, gray card in a first shot',
      'A bright lamp beside the painting and the window blinds shut',
      'Direct sun, so that the colors look strong',
    ],
    right: 1,
    why: 'Soft, even light from one source avoids glare and color casts, and the gray card fixes the color. Flash and direct sun cause glare and harsh spots.',
  },
  {
    ask: 'A framed watercolor on paper is going to hang in a sunny room. Which choice best protects it?',
    replies: [
      'An acid-free mat, hinged inside the frame, with UV-filtering glazing',
      'Glue it to a board with ordinary white glue',
      'A frame with no glazing, so that it can “breathe”',
      'Tape it flat to the glass',
    ],
    right: 0,
    why: 'Archival materials do not damage the paper, hinging lets it expand, and UV-filtering glazing slows fading. Glue, tape and no glazing all harm or expose it.',
  },
  {
    ask: 'A painting is 30 inches tall. You hang it with its center at 57 inches. How high is its bottom edge from the floor?',
    replies: ['27 inches', '57 inches', '87 inches', '42 inches'],
    right: 3,
    why: 'The bottom edge sits half the height (15 inches) below the center: 57 − 15 = 42 inches.',
  },
  {
    ask: 'A wall is 100 inches wide. You hang two paintings, 20 and 30 inches wide, with equal gaps between them and at both ends. How wide is each gap?',
    replies: ['25 inches', '16.7 inches', '50 inches', '12.5 inches'],
    right: 1,
    why: 'Total widths are 50, leaving 50 inches. Two pieces make three gaps (both ends and the middle): 50 ÷ 3 ≈ 16.7 inches.',
  },
  {
    ask: 'Which opening of an artist statement is best?',
    replies: [
      'My work interrogates the boundaries of liminal space.',
      'This is some of my best and most important work.',
      'My art is about everything, because everything is art.',
      'I make small oil paintings of my street at night, to find out how much of a place is its light.',
    ],
    right: 3,
    why: 'It says what, how and why in plain words a stranger can picture. The others are art-speak, self-praise or too broad to mean anything.',
  },
  {
    ask: 'A gallery sells your $300 painting and keeps 50 percent. You paid $60 for the frame. How much do you keep after paying yourself back for the frame?',
    replies: ['$240', '$150', '$90', '$120'],
    right: 2,
    why: 'The gallery keeps $150, so you receive $150. After the $60 frame, you keep $150 − $60 = $90. Always price so your share covers your costs.',
  },
];
