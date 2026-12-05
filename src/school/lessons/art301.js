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
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'art301-5',
    title: 'Making piece three: variation and momentum',
    minutes: 13,
    goals: [
      'Vary each new piece by changing one thing, so the series grows',
      'Spot the habits that stall a body of work and get past them',
      'Turn a piece count into a realistic calendar',
    ],
    steps: [
      {
        say: 'Last unit you chose a subject and set a plan. Now comes the hard middle: actually making the pieces. Today is about keeping a series alive.',
        board: {
          title: 'ART 301 · Lesson 5: Variation and momentum',
          lines: [
            'Change one thing at a time',
            'The four stalls: copying, jumping, overworking, waiting',
            'Finish rough, then improve',
            'Turn the plan into weeks',
          ],
        },
      },
      { say: 'Piece one is easy because it is new. Piece three is where most series quietly die, because the excitement has worn off and the work is only work.' },
      {
        say: 'The best trick I know is to change exactly one thing from piece to piece. One variable moves; everything else holds still.',
        board: {
          title: 'Pick one variable to change',
          lines: [
            'Light: morning, noon, lamp at night',
            'Distance: far away, then close up',
            'Angle: from above, eye level, from below',
            'Scale: same subject at a smaller or larger size',
            'Color: swap one color in your limited palette',
          ],
        },
      },
      { say: 'Why only one? If you change the light, the size and the palette all at once, and the piece fails, you cannot tell which change caused it.' },
      {
        say: 'Keep a simple log as you go. After each piece, one line: what changed, what happened, what to try next. In March you will be glad you did.',
        board: {
          title: 'A one-line studio log',
          lines: [
            'Piece 3 · Oct 14 · lamp light, close up',
            'What changed: only the light',
            'What happened: shadows turned warm and deep',
            'Next: try the same light from above',
          ],
        },
      },
      { say: 'The log also protects you from a quiet trap: forgetting what already worked. Artists repeat their mistakes when nothing is written down.' },
      {
        check: {
          ask: 'Piece two of your series is a success. For piece three, what is the most useful move?',
          replies: [
            'Change the subject, the size and the palette so it feels fresh',
            'Keep everything the same except the time of day',
            'Copy piece two exactly, to be safe',
          ],
          right: 1,
          why: 'One changed variable keeps what worked and teaches you something new. Changing everything starts over, and an exact copy teaches you nothing.',
        },
      },
      {
        lab: {
          title: 'Three studies, one change each',
          at: 0,
          intro: 'Come to the demonstration table. A student has made four small studies of the same teacup. Let’s see how well she varied them.',
          steps: [
            {
              do: 'Lay the four studies side by side',
              see: 'Study A: a cup in morning window light. Study B: the same cup, same view, in lamp light. Study C: the cup in window light from above. Study D: a tall cup, close up, in lamp light, with new colors.',
            },
            {
              do: 'Compare A with B',
              ask: 'Only one thing changed between A and B. What?',
              replies: ['The light', 'The angle', 'The size of the cup'],
              right: 0,
              why: 'Same cup, same view, same size. Only the light moved from window to lamp, so you can see exactly what the lamp does.',
            },
            {
              do: 'Compare B with D',
              ask: 'D changed distance, color and the cup itself. What is the problem?',
              replies: [
                'Nothing: more change is always better',
                'You cannot tell which change helped or hurt, so you learn little',
                'The cup should never be tall',
              ],
              right: 1,
              why: 'When many things move at once, success or failure has no clear cause. Study D might be good, but you cannot repeat or fix it on purpose.',
            },
            {
              do: 'Plan the next study',
              see: 'You write: “Same cup, lamp light, now seen from above.” One change from B. It will teach you what height does to the shadows.',
            },
          ],
          record: 'In your own words: which one variable will you change in your next piece, and what do you expect it to do?',
          after: 'A series is a chain of small, clear decisions. This is how artists make one.',
        },
      },
      { say: 'Now the stalls. Every body of work hits at least one of these four, and knowing their names makes them easier to get past.' },
      {
        say: 'Copying means making the same piece again. Jumping means dropping the subject at the first doubt. Overworking means never calling a piece done.',
        board: {
          title: 'The four stalls',
          lines: [
            'Copying: piece three is piece one again',
            'Jumping: a new subject every time you feel doubt',
            'Overworking: one piece eats a month',
            'Waiting: no studio time until you “feel like it”',
            'Cure: small steps, set hours, one change',
          ],
        },
      },
      { say: 'Waiting is the sneakiest. Working artists treat studio hours like a job. Two sessions a week that you keep beat one grand week you keep promising.' },
      { say: 'When a piece goes badly halfway, finish it rough anyway. A finished weak piece teaches more than an abandoned start, and you can cut it later.' },
      {
        check: {
          ask: 'Piece four of twelve is going badly. You are tempted to start a different subject. What is the better move?',
          replies: [
            'Wait for inspiration before touching it again',
            'Finish it quickly and roughly, note what went wrong, and start piece five',
            'Destroy it and drop the series',
          ],
          right: 1,
          why: 'Finishing teaches you what failed, and you can cut the piece later. Waiting and quitting both stop the work, and the series lives on momentum.',
        },
      },
      { say: 'Last, time. A plan is only real with dates. Count the pieces, multiply by the weeks each takes, and see whether the year can hold it.' },
      {
        solve: {
          title: 'Does the plan fit the year?',
          prompt: 'You want 10 finished pieces plus 2 spare, so you will make 12 in all. Each takes about 3 weeks. How many weeks does the whole plan need?',
          answer: 36,
          unit: 'weeks',
          hints: [
            'Count every piece you will make, spare ones too.',
            'Multiply the number of pieces by the weeks each takes: 12 × 3.',
          ],
          solution: '10 finished + 2 spare = 12 pieces made. 12 × 3 weeks = 36 weeks. A school year has about 30 to 36 teaching weeks, so this plan is tight: aim for 2 weeks a piece or cut a spare.',
          after: 'Plans always run late. Build in slack, or choose a smaller number now.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of the four stalls do you fall into most, and what is one small habit that would help?',
          example: 'Waiting. I will book two fixed two-hour sessions a week and put them in my calendar.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: change one thing at a time, finish rough pieces, keep fixed hours, and check your plan against the calendar.' },
    ],
    recap: [
      'Change exactly one variable between pieces, such as light, distance, angle, scale or one color, so you can see what each change does.',
      'The four stalls are copying, jumping, overworking and waiting. Name the one you face and answer it with a small habit.',
      'Finish a weak piece roughly instead of dropping it; you can cut it later, and the finishing teaches you something.',
      'Check the plan: pieces made × weeks each = weeks needed. Leave slack, and fix hours in your calendar.',
    ],
    words: [
      { term: 'variable', means: 'one thing you can change from piece to piece, such as light or scale' },
      { term: 'momentum', means: 'the steady habit of working that keeps a series moving' },
      { term: 'spare', means: 'an extra piece made so the weakest can be cut' },
      { term: 'rough finish', means: 'taking a piece to done quickly, without perfecting it' },
    ],
    homework: {
      deed: 'Make three small pieces, changing one variable each time',
      how: '1. Pick your subject and one thing to hold still. 2. Make a 20-minute study. 3. Make a second, changing only the light, or only the distance. 4. Make a third, changing a different single variable. 5. Photograph all three together and write one line under each saying what changed. Keep the photo.',
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'art301-6',
    title: 'Editing: choosing, cutting and sequencing',
    minutes: 13,
    goals: [
      'Choose the strongest pieces for a group with clear questions',
      'Spot a flaw that should keep a piece out of a show',
      'Order pieces so a wall reads well, and check your wall space',
    ],
    steps: [
      {
        say: 'Making the work is half the job. The other half is deciding what to show. Every artist you admire has thrown away more than they showed.',
        board: {
          title: 'ART 301 · Lesson 6: Editing',
          lines: [
            'Fewer, stronger pieces',
            'Questions to ask of each piece',
            'Flaws that keep work out of a show',
            'Sequence and fit',
          ],
        },
      },
      { say: 'Editing feels harsh, but it is a kindness to the work. One weak piece among eight strong ones teaches a viewer to doubt all eight.' },
      {
        say: 'Here are the questions I ask of each piece. Be honest, and cut anything that fails two or more.',
        board: {
          title: 'Questions for each piece',
          lines: [
            'Does it serve the idea of the body of work?',
            'Is it as strong as my best piece, or only close?',
            'Does it repeat another piece without adding anything?',
            'Is it finished, with no damage or distracting flaws?',
            'Would I be proud to hang it beside my best?',
          ],
        },
      },
      {
        say: 'A word on how many. Eight to twelve strong pieces make a body of work. More than that, and the best ones start to drown in the rest.',
        board: {
          title: 'How many to show',
          lines: [
            'Made: 12–14 pieces',
            'Shown: 8–10 of the strongest',
            'Cut: the rest, kept as studies',
            'A short strong group beats a long uneven one',
          ],
        },
      },
      { say: 'Cut pieces are not wasted. They stay in your studio as studies, and a piece that fails this year may be the start of next year’s series.' },
      { say: 'Your own taste is clouded by effort. You love the painting that fought you for a month. A fresh pair of eyes does not know the story.' },
      { say: 'So try a blind test. Print small photos, shuffle them, and ask two or three friends to pick their favorites without knowing anything about them.' },
      {
        check: {
          ask: 'Three friends all pick the same four pieces and ignore your personal favorite. What should you do?',
          replies: [
            'Show your favorite anyway, since you made it',
            'Take it seriously: ask why, and weigh it against the questions for each piece',
            'Throw away the other four pieces',
          ],
          right: 1,
          why: 'Agreement is a pattern worth weighing, not a command. Ask what they see, check your favorite against the questions, then decide. Keep control, but listen.',
        },
      },
      {
        lab: {
          title: 'Sorting pots from the kiln',
          at: 2,
          intro: 'Come over to the kiln. Lena has just unloaded twelve pots for a show. Let’s go through them and decide which are fit to be shown.',
          steps: [
            {
              do: 'Check each pot with your eyes and fingertips',
              see: 'Pot 3 has a hairline crack from rim to belly. Pot 5 has a bare, rough patch where the glaze pulled back. Pot 8 wobbles on a table. The other nine are sound.',
            },
            {
              do: 'Judge the cracked pot',
              ask: 'Pot 3 has a crack running through the clay body. Show it?',
              replies: [
                'Yes: cracks give pots character',
                'No: a crack in the body is a structural fault and it may spread',
                'Yes, but price it lower and say nothing',
              ],
              right: 1,
              why: 'A crack through the clay can grow and the pot may fail. Sell or show only sound work, and tell people the truth about any seconds.',
            },
            {
              do: 'Judge the wobbly pot',
              ask: 'Pot 8 is beautiful but rocks on a flat surface. What do you do?',
              replies: [
                'Show it on a shelf and hope nobody touches it',
                'Cut it from the show; it is a fault viewers will notice the moment they pick it up',
                'Glue a coin under it',
              ],
              right: 1,
              why: 'Work gets handled and moved. A pot that will not sit flat looks careless. Keep it as a study, and make the next one with a true foot.',
            },
            {
              do: 'Choose the final group',
              see: 'You set aside the three flawed pots and keep nine. Of those nine you choose the best six that repeat the form least, so the table has variety and every pot earns its place.',
            },
          ],
          record: 'In your own words: which flaws would make you cut a piece of your own, and which would you accept?',
          after: 'Lena says: “I would rather show six good pots than twelve with three I have to apologize for.”',
        },
      },
      { say: 'Also look for gaps. Sometimes editing shows you the group is missing something, such as a large piece, or a close view, and you can make one more.' },
      { say: 'Once you have the group, put it in order. The order is part of the work: the wall tells a small story, and you decide how it begins and ends.' },
      {
        say: 'Open and close with strong pieces. Vary the size and color along the way, so the eye gets rhythm, not a row of near copies.',
        board: {
          title: 'Sequencing a wall or a page',
          lines: [
            'Start with a strong, welcoming piece',
            'Alternate large and small, dark and light',
            'Keep a link between neighbors: color, shape or line',
            'Put a strong piece at the far end to pull people along',
            'Never hang the two most similar side by side',
          ],
        },
      },
      {
        check: {
          ask: 'Which sequence is best for six pieces: three large, three small, ordered by strength?',
          replies: [
            'All three large first, then the three small, from strongest to weakest',
            'Large, small, large, small, large, small, with the strongest first and last',
            'Smallest first, so the biggest comes as a surprise at the end',
          ],
          right: 1,
          why: 'Alternating gives rhythm, and strong pieces at the ends open and close the show well. Grouping all large first and ending on the weakest fades the wall out.',
        },
      },
      { say: 'Then fit. Count the wall space you really have, and check that the group fits it with breathing room, before you promise anyone a number of pieces.' },
      {
        solve: {
          title: 'How many pieces fit?',
          prompt: 'A room has usable walls of 120, 96 and 144 inches. Every piece is 24 inches wide and needs 12 inches of gap beside it, so 36 inches a piece. How many pieces fit in all, counting each wall separately?',
          answer: 9,
          unit: 'pieces',
          hints: [
            'Divide each wall by 36 and round down, because there are no half pieces.',
            '120 ÷ 36 = 3, 96 ÷ 36 = 2, 144 ÷ 36 = 4. Add the three.',
          ],
          solution: '120 ÷ 36 = 3.3, so 3 pieces. 96 ÷ 36 = 2.7, so 2 pieces. 144 ÷ 36 = 4, so 4 pieces. 3 + 2 + 4 = 9 pieces. Always round down for each wall.',
          after: 'Round each wall down on its own. Do not add the walls first, or you will count a piece that straddles a corner.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you decide which pieces from your own year stay and which go?',
          look: ['idea', 'strongest', 'finished', 'flaw', 'friend', 'sequence', 'cut'],
          model: 'I would hold each piece up against the idea of the body of work and cut anything that does not serve it. I would cut flawed or unfinished pieces and near copies, ask two friends to pick favorites blind, and weigh what they say. Then I would order the rest so the strongest open and close the show.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: cut what fails the questions, trust a fresh eye, drop flawed work, and order the rest for rhythm.' },
    ],
    recap: [
      'Edit with questions: does it serve the idea, is it as strong as your best, is it finished, does it repeat another piece?',
      'Use fresh eyes: show small photos to friends without comment and weigh the pattern, but you make the final call.',
      'Cut pieces with real faults, such as a crack in the body or a pot that will not stand. Show only work you would stand behind.',
      'Sequence with rhythm and strong ends, and round each wall down to see how many pieces truly fit.',
    ],
    words: [
      { term: 'edit', means: 'choose and cut pieces so only the strongest are shown' },
      { term: 'sequence', means: 'the order in which pieces are shown' },
      { term: 'second', means: 'a piece with a small flaw, sold or shown openly as such' },
      { term: 'blind test', means: 'asking people to choose without telling them about the work' },
      { term: 'rhythm', means: 'a pattern of large and small, dark and light, that moves the eye' },
    ],
    homework: {
      deed: 'Edit your pieces to a final group and ask two people to choose blind',
      how: '1. Gather your finished pieces, or photos of them. 2. Score each against the five questions, and set aside any with two failures. 3. Print or arrange small photos without titles. 4. Ask two people which four they like most; write their picks down and do not explain anything. 5. Make your final group and note the order. Save a photo of the layout.',
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'art301-7',
    title: 'Critique in practice: from notes to changes',
    minutes: 13,
    goals: [
      'Run a short critique session with a clear structure and a timer',
      'Sort the comments you receive into act, consider and set aside',
      'Test a change small before making it large',
    ],
    steps: [
      {
        say: 'In unit one you learned to give and take a critique. Now you will run one, and then do the harder part: turn the notes into actual changes.',
        board: {
          title: 'ART 301 · Lesson 7: Critique in practice',
          lines: [
            'Run the session: roles, time, questions',
            'Sort the notes: act, consider, set aside',
            'Test the change small',
            'Go back and ask again',
          ],
        },
      },
      { say: 'A critique with no structure drifts. Ten minutes in, people are talking about their weekends. A timer and a few roles keep it useful.' },
      {
        say: 'Here is a simple structure for a group of three to six people and one piece, for about ten minutes.',
        board: {
          title: 'A ten-minute session',
          lines: [
            '1 min: everyone looks in silence',
            '2 min: the artist says what she tried to do, and asks',
            '5 min: responders describe and ask neutral questions',
            '2 min: the artist repeats back what she heard',
            'One person keeps time; one writes notes',
          ],
        },
      },
      { say: 'Choose a timekeeper and a note-taker before you start. The artist should never write and talk at once, or she will miss half of what is said.' },
      { say: 'The artist repeating back what she heard is the step people skip. It shows she listened and catches misunderstandings while everyone is there.' },
      {
        check: {
          ask: 'You are the artist. After the critique, what is the best thing to do in the room?',
          replies: [
            'Explain each comment to show why it is wrong',
            'Thank people, repeat the main points back, and decide what to do later',
            'Promise to change everything people mentioned',
          ],
          right: 1,
          why: 'Repeating shows you heard, and deciding later keeps you from reacting while feelings are high. Arguing shuts people up, and promising everything is not possible.',
        },
      },
      {
        lab: {
          title: 'A ten-minute critique at the model’s stand',
          at: 1,
          intro: 'Come to the model’s stand. A student has put up a drawing of Cosmo and gathered three classmates. We will run a ten-minute session by the clock.',
          steps: [
            {
              do: 'Start the timer and look in silence',
              see: 'For one minute nobody speaks. The drawing shows Cosmo’s seated pose, strong on the shoulders and loose on the hands. The room feels calmer already.',
            },
            {
              do: 'Hear the artist’s question',
              see: 'The artist says: “I wanted him to look tired but steady. Does the weight in the shoulders read, and do the hands distract?” Everyone now knows where to look.',
            },
            {
              do: 'Take the responders’ comments',
              ask: 'One responder says: “I notice the hands are lighter than the shoulders. What made you leave them loose?” What kind of comment is this?',
              replies: [
                'A neutral question that starts from what is on the page',
                'A hidden suggestion to redraw the hands',
                'A judgment of the artist’s skill',
              ],
              right: 0,
              why: 'It names what is there and asks about the choice, with no verdict inside. The artist can answer it and may find her own reason.',
            },
            {
              do: 'Repeat back what you heard',
              ask: 'Two said the shoulders read as tired. One said the hands look unfinished. Another said the cuffs were too dark. What do you weigh most?',
              replies: [
                'The one comment about the cuffs, because it is the most specific',
                'The shoulders and hands: each came up more than once or ties to her aim',
                'Whatever the loudest person said',
              ],
              right: 1,
              why: 'Comments that repeat, or that tie to what you were trying to do, carry more weight. One person’s passing comment about cuffs can wait.',
            },
          ],
          record: 'In your own words: what did you learn from the artist’s question coming before the comments?',
          after: 'Ten minutes, a timer and three roles. You can run this with friends anywhere.',
        },
      },
      { say: 'Be a good responder too. When it is your turn to speak, describe first and keep every comment tied to what the artist said she wanted.' },
      { say: 'Now the sorting. After the room empties, sit down with your notes and put each comment in one of three piles.' },
      {
        say: 'Act on it, consider it, or set it aside. The sorting is done by you, against your aim, not by how much a comment stung.',
        board: {
          title: 'Three piles for notes',
          lines: [
            'Act: repeated, or clearly serves your aim',
            'Consider: interesting, but unsure; test it',
            'Set aside: taste, or pulls against your idea',
            'A sting is not a sign a comment is right',
            'Nor is it a sign it is wrong',
          ],
        },
      },
      {
        say: 'A few of the comments will sting more than they should. Notice that, write the comment anyway, and sort it a day later when the sting has gone.',
        board: {
          title: 'When a comment stings',
          lines: [
            'Write it down exactly as it was said',
            'Wait one day before sorting',
            'Ask: does it describe the work, or me?',
            'Ask: would I act on it if a friend said it kindly?',
          ],
        },
      },
      { say: 'And finally, ask again. After you make a change, show the same people the new version and ask whether the problem is better, the same or worse.' },
      { say: 'Next, test small. Do not repaint the whole canvas on one comment. Try the change on a tiny study, or in a photo you edit, and look again.' },
      {
        check: {
          ask: 'Two critics say your background is too busy. What is the smartest first step?',
          replies: [
            'Repaint the whole background today',
            'Try a quieter background on a small study or in a photo edit, then compare',
            'Ignore them: backgrounds are a matter of taste',
          ],
          right: 1,
          why: 'Two people noticing the same thing is a pattern worth testing. A small trial costs an hour. A full repaint costs a week and you may not like it.',
        },
      },
      {
        code: {
          title: 'Turn a critique into a plan',
          kind: 'write',
          prompt: 'You received five comments on a painting: the background is busy; the red corner pulls the eye; the colors feel warm and calm; one person wants it bigger; one wants it in blue. Write three to five sentences choosing what you will act on, what you will test and what you will set aside, with a reason.',
          starter: 'I will fix everything people said.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names something to act on (act, change, fix, simplify)', uses: '\\b(act|change|fix|simplif\\w*|quiet\\w*)\\b', flags: 'i' },
            { name: 'Names something to test or try', uses: '\\b(test|try|trial|study)\\b', flags: 'i' },
            { name: 'Gives a reason (because, since, so that)', uses: '\\b(because|since|so that)\\b', flags: 'i' },
            { name: 'Sets one comment aside', uses: 'set (it )?aside|ignore|leave|skip|not change', flags: 'i' },
          ],
          hints: [
            'Start with the comment you will act on: the one that came up more than once, or ties to your aim.',
            'Then say what you will test small before you commit, and why.',
            'End with the comment you will set aside, such as a request to switch to another color, and give a reason.',
          ],
          solution: 'I will act on the busy background, because two people noticed it and I want the focus on the figure, so I will simplify it. I will try a quieter version of the red corner on a small study first, since it may help the eye settle. I will set aside the request for blue, because the warm palette is part of my aim. I will leave the size as it is, because my series uses one size.',
          review: 'Does it sort the comments into act, test and set aside, with reasons tied to the artist’s aim rather than to how the comments felt?',
          after: 'That is a plan. Notes only matter once they have turned into decisions.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe a comment you once received that you set aside, and what made you sure.',
          example: 'Someone told me to add more people. My subject is empty rooms, so I set it aside.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: run a timed session, repeat back what you heard, sort the notes into three piles and test changes small.' },
    ],
    recap: [
      'A ten-minute session: silent looking, the artist’s question, responders’ comments, then the artist repeats back what she heard.',
      'Do not explain or argue in the room; thank people and decide later, with your notes in front of you.',
      'Sort notes into act, consider and set aside, by your aim and by what repeats, not by how much a comment stung.',
      'Test a change on a small study before committing, then show the study to the same people and ask again.',
    ],
    words: [
      { term: 'repeat back', means: 'say what you heard so people know you listened' },
      { term: 'pattern', means: 'a comment noticed by several people, usually worth acting on' },
      { term: 'trial', means: 'a small test of a change before making it on the real piece' },
      { term: 'aim', means: 'what you were trying to make or say, the measure for all notes' },
    ],
    homework: {
      deed: 'Run a 10-minute critique with two people and sort the notes',
      how: '1. Choose one piece and invite two friends, family or classmates for ten minutes. 2. Use a phone timer: one minute silent looking, two for your question, five for their comments and questions, two to repeat back. 3. Write every comment down. 4. Afterward sort them into act, consider and set aside. 5. Keep the sheet with your three piles.',
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'art301-8',
    title: 'Photo problems and getting files ready',
    minutes: 13,
    goals: [
      'Diagnose the common problems in a photo of artwork and fix each one',
      'Edit a photo honestly: crop, straighten, white balance, never repaint',
      'Work out the pixels a print or a screen needs',
    ],
    steps: [
      {
        say: 'Last unit you learned the setup for a clean photo. In practice something always goes wrong. Today is about reading the problem and fixing it.',
        board: {
          title: 'ART 301 · Lesson 8: Photo problems and files',
          lines: [
            'Read the problem in the picture',
            'Fix the cause before you edit',
            'Honest edits only',
            'Pixels for print and for screens',
          ],
        },
      },
      { say: 'The rule is to fix the setup first and the file second. Editing a bad photo can only do so much, and a re-shoot takes five minutes.' },
      {
        say: 'Here are the usual faults, and what each tells you. Learn to read them like a doctor reads symptoms.',
        board: {
          title: 'Symptoms and causes',
          lines: [
            'White hot spot: glare from flash or a bright lamp',
            'One side bluer or warmer: two kinds of light',
            'Trapezoid shape: camera not square to the work',
            'Soft, fuzzy detail: shaky camera or slow shutter',
            'Dull, gray color: wrong white balance, or underexposed',
          ],
        },
      },
      { say: 'Notice each fault points to a cause you can change: move the light, switch off a lamp, square the camera, steady it, or set the white balance.' },
      {
        check: {
          ask: 'A photo of a framed painting shows a bright reflection of a window across the glass. What is the best fix?',
          replies: [
            'Brighten the photo in an editing app',
            'Turn the work or the camera a little to move the reflection away, or shoot unframed',
            'Add a flash to cancel it out',
          ],
          right: 1,
          why: 'A reflection is a fact of the glass, not of the photo. Change the angle or shoot the work out of its frame. Flash would only add a second reflection.',
        },
      },
      {
        lab: {
          title: 'Rescuing a bad photo of a painting',
          at: 0,
          intro: 'Come to the demonstration table. A student shot her painting at night and sent it to a jury, who passed. Let’s see what went wrong.',
          steps: [
            {
              do: 'Look at the first photo',
              see: 'It was taken from the side, with a lamp on the right and the flash on. The painting looks like a leaning trapezoid. There is a white blaze top left, and the left half is blue while the right is orange.',
            },
            {
              do: 'Name the cause of the white blaze',
              ask: 'What caused the white blaze?',
              replies: ['The on-camera flash on a glossy surface', 'Too much blue paint', 'A smudge on the lens only'],
              right: 0,
              why: 'Flash bounces straight back from a varnished surface. Turning it off and using soft daylight removes it, and no edit can paint the lost detail back.',
            },
            {
              do: 'Reshoot in daylight, square on',
              see: 'The new photo is taken by a window, lamp off, flash off, with the lens at the painting’s center. The shape is a true rectangle and both halves are the same color.',
            },
            {
              do: 'Make the honest edits',
              ask: 'Which edit is fine for a photo of your own painting?',
              replies: [
                'Crop out the wall, and set the white balance so colors match the real work',
                'Brighten the sky in the painting to look better than it is',
                'Smooth out the brushstrokes with a filter',
              ],
              right: 0,
              why: 'Crop, straighten and match the color to the real piece. Changing the painting itself in a photo misleads buyers and juries, who expect the real thing.',
            },
          ],
          record: 'In your own words: list the three fixes made to the setup before any editing was done.',
          after: 'Fix the light and the angle first. Edits only polish a good photo.',
        },
      },
      {
        say: 'Software can do almost anything to a photo, so draw a line. Fixing how the camera saw the work is honest. Changing the work itself is not.',
        board: {
          title: 'Honest edits and dishonest ones',
          lines: [
            'Fine: crop, straighten, white balance, exposure',
            'Fine: remove a speck of dust on the camera or backdrop',
            'Not fine: smoothing brushwork, changing colors',
            'Not fine: adding or removing parts of the artwork',
            'The test: would the real piece look like this?',
          ],
        },
      },
      { say: 'Buyers and juries judge on the photo, then meet the real piece. A photo that flatters too much loses their trust the moment they see it in person.' },
      { say: 'Edits belong in four boxes: crop, straighten, white balance and exposure. Stay inside them, and the picture still shows the real work.' },
      {
        say: 'Now file sizes. A screen and a printer need different numbers of pixels, and too few is the commonest reason a jury image looks soft.',
        board: {
          title: 'Pixels for the job',
          lines: [
            'Print: about 300 pixels per inch at the print size',
            'Pixels needed = inches × 300',
            'Web or jury entry: often about 2000 px on the long side',
            'Always read the call’s own size and file rules',
            'Keep the full-size original; export copies',
          ],
        },
      },
      {
        solve: {
          title: 'Pixels for a print',
          prompt: 'You want a clean 8 × 10 inch print of a painting. At 300 pixels per inch, how many pixels long should the photo be on its 10-inch side?',
          answer: 3000,
          unit: 'pixels',
          hints: ['Pixels needed = inches × pixels per inch.', 'Multiply 10 by 300.'],
          solution: '10 inches × 300 pixels per inch = 3,000 pixels on the long side. The 8-inch side needs 8 × 300 = 2,400. Most current phones shoot well above this.',
          after: 'A phone photo of 4,000 pixels is plenty. Just do not shrink it before you check what you need.',
        },
      },
      {
        check: {
          ask: 'A call for entry asks for images of at least 2000 pixels on the long side. Your phone photo is 4000 pixels. What should you send?',
          replies: [
            'A smaller copy, so the email is quick',
            'A copy resized to about 2000 pixels, named as asked, with the original kept safe',
            'Only a screenshot of the photo',
          ],
          right: 1,
          why: 'Follow the call’s rule, and keep the full original for anything else. A screenshot loses quality, and a copy below the minimum may be rejected.',
        },
      },
      { say: 'Shoot a little more than you need. A few extra frames with slightly different exposure cost nothing, and one will be the best.' },
      { say: 'Always keep the original, and work on copies. Name the copies clearly, so you never send a rough edit to a gallery by mistake.' },
      { say: 'Last, check on a second screen. A photo that looks right on your laptop may glow or crush on a phone. Look at both before it goes out.' },
      {
        explain: {
          ask: 'In your own words: a photo of your painting looks blue on one side and has a white blaze. How would you fix it?',
          look: ['flash', 'daylight', 'window', 'lamp', 'square', 'reshoot', 'white balance'],
          model: 'I would turn off the flash and any lamps and shoot in soft window light, with the camera square to the middle of the painting. The blaze came from flash on varnish, and the blue and orange sides came from two kinds of light. After the reshoot I would crop and set the white balance, and keep the original.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: read the symptom, fix the setup, edit honestly, and size the file for the job.' },
    ],
    recap: [
      'Each photo fault has a cause you can change: glare means flash, mixed colors mean two lights, a trapezoid means the camera was not square.',
      'Fix the setup first. Edit only by cropping, straightening, setting white balance and exposure, never by repainting the work.',
      'Pixels for print are inches × 300, and a jury often wants about 2000 pixels on the long side. Read each call’s rules.',
      'Keep the full-size original, export clearly named copies, and check the result on a second screen.',
    ],
    words: [
      { term: 'glare', means: 'a bright reflection from a shiny surface that hides detail' },
      { term: 'resolution', means: 'how many pixels a picture holds' },
      { term: 'pixel', means: 'one tiny dot of a digital picture' },
      { term: 'exposure', means: 'how light or dark a photo is' },
      { term: 'export', means: 'save a resized copy of a file for a particular use' },
    ],
    homework: {
      deed: 'Re-shoot and edit one bad photo of your work, with before and after',
      how: '1. Find a photo of one of your pieces that has a fault, or take a deliberately bad one with the flash on. 2. Name the fault and its cause. 3. Re-shoot using soft window light, no flash, camera square at the center. 4. Edit only crop, straighten and white balance. 5. Export a copy about 2000 pixels on the long side, named lastname_title_year.jpg, and keep the before and after together.',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'art301-9',
    title: 'The client brief: freelance illustration',
    minutes: 14,
    goals: [
      'Read a client brief and spot what is missing before you quote',
      'Build a quote from hours, rate and expenses, with a deposit and revision limit',
      'Reply to a client in a short, professional email',
    ],
    steps: [
      {
        say: 'Today you are not making art for yourself. A local bakery wants a drawing for its holiday boxes and has emailed you. Freelance work begins like this.',
        board: {
          title: 'ART 301 · Lesson 9: The client brief',
          lines: [
            'Read the brief, then ask questions',
            'Quote: hours × rate + expenses',
            'Scope, revisions and a deposit',
            'Who owns what: copyright and licensing',
          ],
        },
      },
      { say: 'Most paid art work is not a masterpiece. It is a clear job with a deadline and a person who needs it. Doing it well is its own kind of craft.' },
      {
        say: 'A client’s message is a brief. Good ones tell you what, how big, where it will be used, by when, and for how much. Many leave something out.',
        board: {
          title: 'What a brief should say',
          lines: [
            'What: the subject and the style they like',
            'Size and file type: print or screen?',
            'Where it will be used, and for how long',
            'Deadline, and who approves it',
            'Budget, if they have one',
          ],
        },
      },
      { say: 'Never quote from a thin brief. Quote only after you know size, use and deadline, because each of those changes how many hours the work takes.' },
      { say: 'Ask who approves the work, too. A drawing the owner loves can be sent back by a manager who never saw the brief, so know who says yes.' },
      { say: 'Asking questions is not a sign of weakness. Clients trust the person who asks what the box size is more than the one who says yes to everything.' },
      {
        check: {
          ask: 'The bakery writes: “We need a nice holiday drawing, how much?” What do you do first?',
          replies: [
            'Quote a flat price at once, to look confident',
            'Ask about size, where it will be printed, how long they will use it and the deadline',
            'Send a finished sketch without asking',
          ],
          right: 1,
          why: 'A drawing for a window sticker and one for a thousand printed boxes are different jobs. Ask first so your price matches the work and nobody is surprised later.',
        },
      },
      {
        say: 'Now the quote. Estimate your hours honestly, multiply by your hourly rate, then add expenses such as printing proofs or stock paper.',
        board: {
          title: 'Building a quote',
          lines: [
            'Hours: sketching, drawing, revisions, email',
            'Rate: what an hour of your skilled work is worth',
            'Expenses: materials, proofs, fees, shipping',
            'Quote = hours × rate + expenses',
            'Add a margin if the brief is vague',
          ],
        },
      },
      { say: 'Beginners underprice, and then resent the job. Count the hidden hours too: emails, waiting, scanning and fixing. They are real time.' },
      {
        say: 'Next, scope. Write what is included, and how many rounds of changes you allow. Two rounds is common. Extra rounds cost extra, and say so in advance.',
        board: {
          title: 'Protect yourself in writing',
          lines: [
            'Scope: one finished drawing, size and file type',
            'Revisions: two rounds included; more at your rate',
            'Deadline, and what you need from them by when',
            'Deposit: often 30–50% before you start',
            'The balance due when the final files are sent',
          ],
        },
      },
      { say: 'In the U.S., you own the copyright in what you make unless you sign it away. A client usually buys a license: the right to use it in set ways.' },
      { say: 'So say what the license covers: where, for how long, and whether you may show the piece in your portfolio. Many clients say yes to that.' },
      {
        check: {
          ask: 'A client says: “We want to own the drawing outright, for any use, forever.” What is the sensible reply?',
          replies: [
            'Sign at once, since they asked nicely',
            'Say a full transfer costs more than a license, and ask what use they need',
            'Refuse every client who asks that',
          ],
          right: 1,
          why: 'Giving up all rights costs you future income from the work. It can be agreed, but it is priced higher. Start by asking what they truly need, which is often much less.',
        },
      },
      {
        solve: {
          title: 'Quote the bakery job',
          prompt: 'You estimate 14 hours of work at $35 an hour, plus $30 for printed proofs. What is your total quote, in dollars?',
          answer: 520,
          unit: 'dollars',
          accept: ['$520', '520.00'],
          hints: ['First find the pay for the hours: 14 × 35.', 'Then add the $30 for proofs to that.'],
          solution: '14 hours × $35 = $490. Add $30 for proofs: $490 + $30 = $520. With a 40 percent deposit you would ask for $208 before starting.',
          after: 'Put the number, what it includes, and the deposit into one email, so it is all in writing.',
        },
      },
      {
        code: {
          title: 'Reply to the bakery',
          kind: 'write',
          prompt: 'Write a reply to the bakery in four to eight sentences. Thank them, ask two questions about the job, state your quote of $520 with two rounds of revisions, and ask for a deposit before you start.',
          starter: 'Send me the job.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'Opens with a greeting (Hi, Hello or Dear)', uses: '^(Hi|Hello|Dear)\\b', flags: 'i' },
            { name: 'Says thank you', uses: '\\bthank', flags: 'i' },
            { name: 'States the price ($520)', uses: '\\$520' },
            { name: 'Mentions revisions or rounds', uses: '\\b(revision|round)', flags: 'i' },
            { name: 'Mentions a deposit', uses: '\\bdeposit', flags: 'i' },
          ],
          hints: [
            'Start with a greeting and a thank-you for the job.',
            'Ask two short questions: where will it be printed, and when do they need it?',
            'Then give the quote, say two rounds of revisions are included, and ask for a deposit before you start.',
          ],
          solution: 'Hi Dana, thank you for thinking of me for your holiday boxes. Could you tell me the size of the box and how many you plan to print? When do you need the final drawing? Based on that, my quote is $520 for one finished drawing, with two rounds of revisions included. I would ask for a 40 percent deposit before I begin, with the balance due when I send the final files. Please let me know if that works for you. Best, Sam',
          review: 'Is it polite and short, does it ask what it needs to know, and does it state price, revisions and deposit clearly, so nothing is left to guess?',
          after: 'That is a real email an art director would be glad to receive: clear, kind and complete.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what hours would you forget to count when quoting a job, and how would you include them?',
          example: 'Emails, waiting for approvals and exporting files. I will add two hours to every estimate.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: ask before you quote, quote from hours, rate and expenses, put scope and a deposit in writing, and keep your rights clear.' },
    ],
    recap: [
      'Read a brief for what, size, use, deadline and budget, and ask questions before you quote anything.',
      'A quote is hours × rate + expenses. Count the hidden hours, and do not underprice.',
      'Put scope, rounds of revisions, deadline and a deposit (often 30–50%) in writing before you start.',
      'In the U.S. you own the copyright unless you sign it away. Clients usually buy a license, and a full transfer is priced higher.',
    ],
    words: [
      { term: 'brief', means: 'the client’s description of the job' },
      { term: 'quote', means: 'a price given for a job before it starts' },
      { term: 'scope', means: 'exactly what the job does and does not include' },
      { term: 'deposit', means: 'part of the fee paid before the work begins' },
      { term: 'license', means: 'permission to use work in set ways, while the artist keeps the copyright' },
      { term: 'revision', means: 'a round of changes the client asks for' },
    ],
    homework: {
      deed: 'Write a quote email for a made-up job and send it to a friend',
      how: '1. Invent a small job, such as a poster for a friend’s band or a logo for a family stall. 2. Write down five questions you would ask. 3. Estimate your hours, pick a fair hourly rate and add any expenses. 4. Write a short email stating the quote, two rounds of revisions, the deadline and a deposit. 5. Send it to a friend to read and keep a copy of the email.',
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'art301-10',
    title: 'Open calls and gallery submissions',
    minutes: 14,
    goals: [
      'Read a call for entry and list exactly what it asks for',
      'Prepare a submission package: images, image list, statement and CV',
      'Budget entry fees and tell a real call from a doubtful one',
    ],
    steps: [
      {
        say: 'Galleries, art centers and magazines announce open calls: invitations to send work for a show. This is the front door to most first exhibitions.',
        board: {
          title: 'ART 301 · Lesson 10: Open calls',
          lines: [
            'Read the call: theme, rules, fee, deadline',
            'The package: images, image list, statement, CV',
            'Budget for fees',
            'Real calls and doubtful ones',
          ],
        },
      },
      { say: 'A juror, who may be an artist, curator or gallery director, sees hundreds of entries. Your job is to make it easy for her to say yes.' },
      { say: 'Jurors tend to look at images quickly, one after another. Your first image has to be strong, and each one should show the work clearly.' },
      {
        say: 'A call has the same parts every time. Read all of them, twice, before you do anything else, and copy the deadline into your calendar at once.',
        board: {
          title: 'The parts of a call',
          lines: [
            'Who may enter, and any theme',
            'How many images, what size and file type',
            'The entry fee, and what it covers',
            'The deadline, with the time and time zone',
            'What happens if you are accepted: shipping, sales, rights',
          ],
        },
      },
      { say: 'Follow the rules exactly. Jurors often reject entries that ignore the file size or the image count, before they ever look at the art.' },
      { say: 'Check the show’s terms too. Who pays shipping? What commission does the venue take if the work sells? May they use your images to advertise?' },
      {
        check: {
          ask: 'A call asks for three JPEGs under 2 MB each, and you have five good photos. What do you send?',
          replies: [
            'All five, since more is better',
            'Your three strongest, as JPEGs under 2 MB each',
            'Three photos as one big PDF',
          ],
          right: 1,
          why: 'Do exactly what the call says. Extra images or the wrong format often get an entry thrown out unread. Choose your three strongest and prepare them to the stated rules.',
        },
      },
      {
        lab: {
          title: 'Reading a call for entry',
          at: 0,
          intro: 'Come to the demonstration table. A student has printed a call for entry and wants to enter two paintings. Let’s mark it up together.',
          steps: [
            {
              do: 'Underline the deadline and the fee',
              see: 'The call says: “Entries due March 1, 11:59 PM Eastern. Entry fee $35 for up to three works. Juried from digital images. Accepted work must be delivered framed and wired.”',
            },
            {
              do: 'Check the deadline',
              ask: 'It is 8 PM Pacific time on March 1. Is the student still in time?',
              replies: [
                'Yes: it is still March 1',
                'No: 11:59 PM Eastern is 8:59 PM Pacific, so she has under an hour',
                'No: the deadline already passed this morning',
              ],
              right: 1,
              why: 'Eastern time is three hours ahead of Pacific. 11:59 PM Eastern is 8:59 PM Pacific, so she has 59 minutes. Always convert to your own time, and send early.',
            },
            {
              do: 'Read the delivery rule',
              ask: 'The call says accepted work must arrive “framed and wired.” What does that mean for your plan?',
              replies: [
                'Frame costs and time are part of entering, even before you know you are in',
                'You can ship the painting loose and frame it there',
                'Nothing: it only applies to prints',
              ],
              right: 0,
              why: 'If you are accepted you must deliver on those terms. Work out in advance whether you can afford the frame and shipping, so a yes does not become a problem.',
            },
            {
              do: 'Check the call itself',
              see: 'The venue has a website with past shows, named jurors and a street address. That is a good sign. A call with no venue to look up, and a huge fee to be “featured,” deserves caution.',
            },
          ],
          record: 'In your own words: what three things do you check before paying any entry fee?',
          after: 'Look up the venue, read the rules, and calculate the real cost. Then decide.',
        },
      },
      {
        say: 'Now prepare the package once, and reuse it. Most calls ask for the same four things, so keep them in one folder.',
        board: {
          title: 'The submission folder',
          lines: [
            'Images: 2000 px, named lastname_title_year.jpg',
            'Image list: title, medium, size, year, price',
            'Artist statement: 100–200 words',
            'Short bio, and a CV with exact dates',
            'A good photo of you, if they ask',
          ],
        },
      },
      {
        say: 'Your image list is a small table, one line per work, and a juror reads it fast. Keep every line in the same order and the same form.',
        board: {
          title: 'An image list, line by line',
          lines: [
            '1. Morning Hands, 2026',
            'Oil on panel, 16 × 20 in',
            'NFS (not for sale), or price: $450',
            'Same order for every work',
            'Sizes: height first, then width',
          ],
        },
      },
      { say: 'Choose the work as a group. Send images that look like they belong together, so the juror sees a clear artist with a clear idea.' },
      { say: 'Many calls are free, especially at libraries, schools and community arts councils. Those are friendly places to start, and they build your CV.' },
      { say: 'Entry fees add up fast. Set a yearly budget, keep a simple list of calls, fees, deadlines and results, and choose your calls with care.' },
      {
        solve: {
          title: 'Fees against a budget',
          prompt: 'You find four calls with fees of $30, $25, $40 and $35. Your budget for the year is $100. How many dollars over budget would you be if you entered all four?',
          answer: 30,
          unit: 'dollars',
          hints: ['Add the four fees together first.', '$30 + $25 + $40 + $35 = $130. Then subtract the $100 budget.'],
          solution: '$30 + $25 + $40 + $35 = $130. $130 − $100 budget = $30 over. Drop the weakest fit, such as the $40 call, to land at $90.',
          after: 'Choose calls where your work truly fits the theme. A good fit beats a lottery ticket.',
        },
      },
      {
        check: {
          ask: 'You are rejected from a call. What is the healthiest way to treat it?',
          replies: [
            'Take it as proof you should stop applying',
            'Note it, and enter again: most artists are rejected far more often than accepted',
            'Write to the juror and argue for your work',
          ],
          right: 1,
          why: 'Rejection is normal in this work. Jurors choose a few from many for reasons of space and balance. Record it in your list, learn what you can, and keep applying.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a call for entry is worth your time and money?',
          look: ['rules', 'fee', 'deadline', 'venue', 'fit', 'budget', 'shipping'],
          model: 'I read the whole call and check that my work fits the theme and the rules. I look up the venue and past shows, and work out the fee and any shipping or framing cost against my budget. I put the deadline in my calendar in my own time zone, and I do not pay a large fee to someone I cannot look up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: read every part of the call, follow its rules, keep a reusable folder, and watch your fees.' },
    ],
    recap: [
      'Read all of a call: who may enter, image rules, fee, deadline with time zone, and what happens if you are accepted.',
      'Follow the rules exactly. Entries that ignore image counts or file sizes are often discarded unread.',
      'Keep one submission folder: images, image list, statement, bio and CV, and a log of calls, fees and results.',
      'Look up the venue, budget your fees, and expect many rejections, since every working artist gets them.',
    ],
    words: [
      { term: 'call for entry', means: 'an open invitation to submit work for a show or publication' },
      { term: 'juror', means: 'the person who chooses which entries are accepted' },
      { term: 'entry fee', means: 'money paid to submit work to a call' },
      { term: 'image list', means: 'a list of each submitted work with title, medium, size, year and price' },
      { term: 'CV', means: 'a dated list of your education, shows and awards' },
    ],
    homework: {
      deed: 'Build a submission folder and a call log with one real call in it',
      how: '1. Make a folder named for yourself with an Images folder. 2. Put in three photos sized to about 2000 pixels, named lastname_title_year. 3. Write an image list with title, medium, size, year and price for each. 4. Add your statement and a short bio. 5. Find one real call for entry from a local arts council, library or school gallery, and log its fee, deadline and rules in a simple table.',
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'art301-11',
    title: 'Pricing, commissions and keeping your rights',
    minutes: 14,
    goals: [
      'Set a price from materials, time and the market, and keep it consistent',
      'Work out what a gallery sale leaves you after its commission',
      'Handle a commission with a deposit, a written agreement and clear rights',
    ],
    steps: [
      {
        say: 'Someone says, “I love this one. How much?” If you freeze, you are not alone. Pricing is the question every artist dreads, so we will give it a method.',
        board: {
          title: 'ART 301 · Lesson 11: Pricing and rights',
          lines: [
            'A pricing method: cost, time, market',
            'Gallery commission and what you keep',
            'Commissions: deposit and agreement',
            'Rights, records and taxes',
          ],
        },
      },
      { say: 'There is no perfect price. But there is a reasonable one, built from facts, and a price you can explain is easier to say out loud.' },
      {
        say: 'Start with what it costs you: materials plus your time. Then look at what similar work by artists at your stage sells for near you.',
        board: {
          title: 'A starting price',
          lines: [
            'Materials: paint, panel, frame, shipping',
            'Time: hours × a modest hourly rate',
            'Market: similar work, similar artists, nearby',
            'Price at or above cost, near the market',
            'Raise it slowly as demand grows',
          ],
        },
      },
      { say: 'Keep your price the same everywhere. If your website says $400 and a gallery has it at $600, the gallery will lose trust in you fast.' },
      { say: 'Never discount a piece in a panic. If you want a sale price, make it a clear, short promotion, not a private deal with the loudest buyer.' },
      {
        check: {
          ask: 'You sell the same size painting at a café for $300 and tell a friend you will give it for $150. What is the likely result?',
          replies: [
            'Nothing: friends keep secrets',
            'The prices clash, and buyers and galleries lose trust in your pricing',
            'Your café sales will double',
          ],
          right: 1,
          why: 'Word travels, and people compare. One consistent price makes you look professional. If you want to give a gift, give it openly as a gift and do not shrink the price.',
        },
      },
      {
        say: 'A gallery usually keeps a share of each sale, often about half. Price so the half you keep still pays for the work.',
        board: {
          title: 'Gallery math',
          lines: [
            'Sale price is the same everywhere',
            'Gallery commission: often about 50%',
            'You receive: price × (1 − commission)',
            'To receive $200 at 50%: price at $400',
            'Ask for the split in writing first',
          ],
        },
      },
      {
        solve: {
          title: 'Price to keep what you need',
          prompt: 'Your materials cost $45, and you worked 8 hours at $20 an hour. You want to keep that full amount after a gallery takes 50 percent. What should the sale price be, in dollars?',
          answer: 410,
          unit: 'dollars',
          accept: ['$410', '410.00'],
          hints: ['First add materials and time: $45 + (8 × $20).', 'You keep only half, so double that total to find the price.'],
          solution: '8 hours × $20 = $160. Plus $45 materials = $205. The gallery keeps 50 percent, so you receive half the price. Price = $205 ÷ 0.5 = $410.',
          after: 'Check that $410 also feels right against similar work nearby. If it does not, adjust your time or your rate.',
        },
      },
      {
        say: 'Now a commission: a person asks you to make a specific piece for her. These are wonderful, and also the place where misunderstandings live.',
        board: {
          title: 'A commission agreement',
          lines: [
            'What: subject, size, medium and number of sketches',
            'Price, and a deposit up front (often about 40–50%)',
            'Deadline, and rounds of changes included',
            'What if she cancels: the deposit is kept',
            'Rights: you keep copyright; she owns the piece',
          ],
        },
      },
      { say: 'Write it as a short email, or a one-page agreement that both of you answer “agreed” to. Simple and written is far better than friendly and vague.' },
      {
        solve: {
          title: 'The commission deposit',
          prompt: 'A client commissions a portrait for $600 and agrees to a 40 percent deposit. How many dollars is the deposit?',
          answer: 240,
          unit: 'dollars',
          accept: ['$240', '240.00'],
          hints: ['Forty percent is 0.40 as a decimal.', 'Multiply 600 by 0.40.'],
          solution: '40 percent of $600 = 0.40 × 600 = $240 deposit. The remaining $360 is due when the finished portrait is delivered.',
          after: 'The deposit shows she is serious, and it pays for your materials.',
        },
      },
      { say: 'Rights, in the U.S.: you own the copyright when you make the work. Selling the physical piece does not by itself transfer it.' },
      { say: 'So a buyer owns the painting, but may not print it on mugs. If a client wants reproduction rights, that is a separate license, and a separate fee.' },
      {
        say: 'Last, records and taxes. Money from selling art is income. Keep every receipt and sale in a simple sheet, and check your state’s rules.',
        board: {
          title: 'Keep a simple sales record',
          lines: [
            'Date, buyer, title, price, how paid',
            'Receipts for materials, frames and fees',
            'Rules on sales tax differ by state: check yours',
            'Art income is reported; a tax professional can help',
            'Save a copy of every agreement',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer purchases your painting and then asks to print it on greeting cards to sell. What is the right answer?',
          replies: [
            'Yes: she owns it now, so she can print it',
            'No by default: you keep the copyright, so printing is a separate, paid license',
            'Only yes if she gives you half of the profit in cash',
          ],
          right: 1,
          why: 'In the U.S., buying the physical painting does not transfer the copyright. Reproduction is a use you may license, for a fee you agree in writing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you explain your price to a stranger who asks why a small painting costs what it does?',
          example: 'The panel and paints cost about $45, it took me eight hours, and similar work in town sells for about the same.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: price from cost, time and market, keep it the same everywhere, put commissions in writing, and keep your rights.' },
    ],
    recap: [
      'Build a price from materials, time at a modest rate, and the market for similar work nearby, and keep it the same everywhere.',
      'A gallery often keeps about half, so you receive price × (1 − commission). Price so that your half still pays for the work.',
      'Put a commission in writing: what, price, deposit, deadline, rounds of changes and what happens if she cancels.',
      'In the U.S. you keep the copyright when a piece is sold. Reproduction is a separate license. Record every sale, and check your state’s tax rules.',
    ],
    words: [
      { term: 'commission', means: 'a piece made to order for a particular person, or the share a gallery keeps' },
      { term: 'copyright', means: 'the legal right to copy and reproduce a work, owned by its maker' },
      { term: 'consistent pricing', means: 'charging the same price for the same work everywhere' },
      { term: 'reproduction rights', means: 'permission to print or copy an image, licensed separately' },
      { term: 'consignment', means: 'a gallery shows work and pays you only when it sells' },
    ],
    homework: {
      deed: 'Make a price list for five pieces and write a one-page commission agreement',
      how: '1. List five of your pieces with size and medium. 2. For each, write materials cost, hours and an hourly rate you can defend, then a price. 3. Look at three similar artists’ prices online or locally and note them. 4. Adjust your prices so they are consistent. 5. Write a one-page commission agreement with price, deposit, deadline, revisions and rights, and save both documents.',
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'art301-12',
    title: 'Handling, packing and condition reports',
    minutes: 14,
    goals: [
      'Record a work’s condition before it travels, in words and photographs',
      'Pack paintings, drawings and ceramics so they arrive undamaged',
      'Write a clear condition report and a handoff to a venue or buyer',
    ],
    steps: [
      {
        say: 'A sale or a show only works if the piece arrives in one piece. Museums have a routine for this, and you can use a simple version at home.',
        board: {
          title: 'ART 301 · Lesson 12: Handling and condition',
          lines: [
            'Handle carefully, and with clean hands',
            'Photograph and describe the condition first',
            'Pack to protect: surface, corners, edges',
            'Hand off with paperwork',
          ],
        },
      },
      { say: 'Most damage happens in the handling, not in the shipping. A rushed lift, a hand on a wet surface, a frame set down on its corner.' },
      {
        say: 'Handle with plan: clear a path, clean your hands, carry one piece at a time, and hold a frame by its sides, never by the wire or the top.',
        board: {
          title: 'Handling work',
          lines: [
            'Clear the path and the landing spot first',
            'Clean, dry hands; thin nitrile gloves for bare metal',
            'Carry one piece at a time, held at the sides',
            'Never lift by the wire or by the glass',
            'Rest it on a soft surface, not on a corner',
          ],
        },
      },
      { say: 'Work out where each piece will sit before it moves. A loaded car or a crowded hallway is where frames get cracked and corners get knocked.' },
      { say: 'For anything large or heavy, ask for a second person. If a piece is beyond what you can carry safely, say so and get help.' },
      { say: 'Before anything travels, record how it looks today. That record protects you, the buyer and the venue if a dispute ever comes up.' },
      {
        check: {
          ask: 'Why do you photograph a piece and write down its condition before shipping?',
          replies: [
            'So you can post it online',
            'To show what it looked like before it left, so any new damage is clear',
            'Only because shippers require it',
          ],
          right: 1,
          why: 'A before record makes any damage easy to show, for insurance or a dispute. It also makes you look closely, and sometimes you spot a flaw you want to fix first.',
        },
      },
      {
        lab: {
          title: 'Condition check and packing at the kiln',
          at: 2,
          intro: 'Come over to the kiln. Lena is packing a glazed bowl to ship to a buyer. Let’s write its condition report and pack it together.',
          steps: [
            {
              do: 'Look the bowl over under good light',
              see: 'The bowl is 9 inches wide and 4 inches tall. The glaze is even, with one tiny pinhole near the rim. There are no cracks, and the base has a few small scratches from the kiln shelf.',
            },
            {
              do: 'Write down what you see',
              ask: 'Which line belongs in the condition report?',
              replies: [
                'Perfect condition, nothing to note',
                'Glaze even; one pinhole near the rim; light scratches on the base; no cracks',
                'A lovely bowl that the buyer will adore',
              ],
              right: 1,
              why: 'A condition report is plain facts: what, where and how big. Words like “perfect” or “lovely” are opinions, and leave out the things a buyer should know.',
            },
            {
              do: 'Wrap the bowl',
              ask: 'Which packing is best for a bowl?',
              replies: [
                'One layer of bubble wrap, in a thin envelope',
                'Soft paper around it, then bubble wrap, then a box with two inches of padding all round',
                'Newspaper only, taped tight',
              ],
              right: 1,
              why: 'Ceramics need layers: wrapping, cushioning and a box with space on every side. The piece should not touch the box, and a thin envelope cannot protect it from a drop.',
            },
            {
              do: 'Label and photograph',
              see: 'Lena marks the box “fragile” and “this side up,” photographs the bowl, then the packed box, and keeps the photos with her report. She notes the shipping insurance on the receipt.',
            },
          ],
          record: 'In your own words: what are the three layers of protection around a piece you ship?',
          after: 'Look, record, wrap, box, label, insure. It takes twenty minutes, and it can save the sale.',
        },
      },
      {
        say: 'For paintings, protect the surface first. Do not put plastic wrap or bubble wrap directly on a fresh or tacky painting, as it can stick to the paint.',
        board: {
          title: 'Packing a painting',
          lines: [
            'Surface first: glassine or clean acid-free paper',
            'Corner protectors on every corner',
            'Then bubble wrap or foam, the whole piece',
            'A box that leaves padding on all sides',
            'Mark the box fragile; keep the contents off the label',
          ],
        },
      },
      {
        say: 'A condition report has a fixed shape, so anyone can read it. Use the same fields every time, and fill in each one with plain facts.',
        board: {
          title: 'Fields of a condition report',
          lines: [
            'Title, artist, medium, size, year',
            'Date and place checked, and by whom',
            'Surface, edges, corners, frame: each in a line',
            'Any flaw: what it is, where, and how big',
            'Photos taken, and how they are named',
          ],
        },
      },
      { say: 'Works on paper go flat, between stiff boards, in a sleeve, in a box. Keep them dry. A corner crease is permanent.' },
      { say: 'Ceramics are the most fragile of all. Never carry a bowl by its rim or a mug by its handle, and never stack pots without soft paper between them.' },
      { say: 'Insurance and tracking are worth the cost for anything valuable. Ask the carrier what is covered, and keep every receipt and tracking number.' },
      {
        solve: {
          title: 'How wide must the box be?',
          prompt: 'A framed painting is 24 inches wide. You want 2 inches of padding on each side. How wide must the inside of the box be, in inches?',
          answer: 28,
          unit: 'inches',
          hints: ['There is padding on the left and on the right.', '24 + 2 + 2 = ?'],
          solution: 'Padding goes on both sides: 2 + 2 = 4 inches. 24 + 4 = 28 inches inside width. Add the same for the height and depth when you buy the box.',
          after: 'Measure the packed piece, not the bare one, and buy the box to match.',
        },
      },
      {
        check: {
          ask: 'You must wrap a freshly varnished oil painting for a trip tomorrow. What goes against the paint?',
          replies: [
            'Plastic cling film, pulled tight',
            'Glassine or clean paper, which will not stick, and then cushioning on top',
            'Nothing, so it can breathe',
          ],
          right: 1,
          why: 'Glassine and acid-free paper do not stick to paint. Plastic can bond to a surface that is not fully cured. Wait for it to be dry whenever you can.',
        },
      },
      {
        code: {
          title: 'Write a condition report',
          kind: 'write',
          prompt: 'Write a condition report of three to six sentences for one of your pieces. Give its title, medium, size in inches, year and the date checked. Describe its condition honestly, including any small flaw, and say what photos you took.',
          starter: 'It is fine.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Gives a size (like 16 by 20 or 16 x 20)', uses: '\\b\\d+\\s*(x|×|by)\\s*\\d+', flags: 'i' },
            { name: 'Gives a year', uses: '\\b20\\d\\d\\b' },
            { name: 'Describes condition (crack, scratch, dent, chip, tear, stain, no damage)', uses: '\\b(crack|scratch|dent|chip|tear|stain|no damage|undamaged)', flags: 'i' },
            { name: 'Mentions photographs', uses: '\\b(photo|photograph|picture)', flags: 'i' },
            { name: 'No empty praise (perfect, flawless, gorgeous)', lacks: 'perfect|flawless|gorgeous', flags: 'i' },
          ],
          hints: [
            'Open with the facts: title, medium, size and year.',
            'Say what the condition is: the surface, then any scratch, dent or chip, with where it is.',
            'Finish with the date you checked and which photos you took.',
          ],
          solution: 'Condition report: Morning Hands, oil on panel, 16 by 20 inches, 2026. Checked on December 3, 2026, before packing. The painted surface is in good condition, with no cracks or lifting paint. There is a one inch scratch on the lower right edge of the frame, and a small dent in the top left corner. Photos of the front, back and both marks are attached.',
          review: 'Is it plain fact, with size, year, date and the flaws named and placed? Does it avoid praise and say what photos back it up?',
          after: 'A buyer or a gallery can trust a report like that, and so can an insurer.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you check, and what would you write down, before sending one of your own pieces away?',
          example: 'I would clean my hands, photograph it front and back, and write down every scratch with its place.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: handle with a plan, record the condition, pack in layers, insure what matters and hand off with paperwork.' },
    ],
    recap: [
      'Handle work with a clear path, clean hands, one piece at a time, held at the sides, with a helper for anything large or heavy.',
      'Photograph and describe each piece before it travels: plain facts about size, surface and any flaw, with the date.',
      'Pack in layers: glassine or acid-free paper against the surface, corner protection, cushioning and a box with padding on every side.',
      'Insure and track valuable shipments, keep receipts, and hand over a condition report with the work.',
    ],
    words: [
      { term: 'condition report', means: 'a plain written record of how a piece looks at a given date' },
      { term: 'glassine', means: 'smooth, thin paper that will not stick to a painted surface' },
      { term: 'handoff', means: 'passing work to a buyer or venue with its paperwork' },
      { term: 'insurance', means: 'paid cover that repays a loss or damage in shipping' },
      { term: 'padding', means: 'soft space around a packed piece so it cannot knock the box' },
    ],
    homework: {
      deed: 'Write a condition report and pack one piece for a pretend shipment',
      how: '1. Choose one finished piece that is dry and safe to handle, and clear a table. 2. Photograph the front, the back and any flaw. 3. Write a condition report with title, medium, size, year, date and the flaws. 4. Wrap it with clean paper on the surface, then cushioning, in a box with two inches of padding on every side. 5. Take a photo of the packed box and keep it with the report.',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'art301-13',
    title: 'Project: plan your six-piece portfolio package',
    minutes: 13,
    goals: [
      'Say who your portfolio package is for and what you want it to do',
      'Choose six pieces and the pages around them',
      'Set four dated sittings for the whole project',
    ],
    steps: [
      {
        say: 'For the next four lessons you will do one real project and keep it: a six-piece portfolio package, a PDF you can send to anyone. Today we plan it.',
        board: {
          title: 'ART 301 · Lesson 13: Plan the package',
          lines: [
            'The project: a six-piece portfolio PDF',
            'Step 1: who it is for and what it does',
            'Step 2: choose six pieces and the pages',
            'Step 3: four dated sittings',
          ],
        },
      },
      { say: 'The four lessons are the four steps: plan it today, make it next time, check and improve it after that, and finish and show it in the last lesson.' },
      { say: 'Why a package of six? Six is small enough to finish in a month of evenings, and large enough to show that you work with intention.' },
      {
        say: 'Start with the reader. A portfolio sent to a school, a gallery or a client is not the same. Pick one real person or place, and aim at them.',
        board: {
          title: 'Choose your reader',
          lines: [
            'A school or scholarship application',
            'A local call for entry, café or library show',
            'A possible client or commission',
            'A teacher or mentor, for honest feedback',
            'One reader, one goal: not everyone at once',
          ],
        },
      },
      { say: 'Write down the reader’s likely questions: How good is this person? Is the work finished? Can she finish a project? The package should answer them.' },
      { say: 'Name the goal in one sentence: “This package will help me apply to the library’s spring show,” or “help me ask my teacher for a recommendation.”' },
      {
        check: {
          ask: 'A student says her portfolio is “for everyone.” What is the best next step?',
          replies: [
            'Make it as general as possible',
            'Choose one real reader and one goal, and shape it for them',
            'Add every piece she has ever made',
          ],
          right: 1,
          why: 'A package for everyone is for no one. A specific reader tells you which pieces to pick, how long it should be and what tone to use. You can make other versions later.',
        },
      },
      {
        lab: {
          title: 'Choosing six from twelve',
          at: 0,
          intro: 'Come to the demonstration table. A student has laid out photos of twelve pieces and must choose six for a library show. Let’s plan with her.',
          steps: [
            {
              do: 'Lay out the twelve photos',
              see: 'Seven are oil paintings of kitchens, two are ink drawings of hands, two are clay bowls and one is a large poster. The kitchens are the strongest and most alike in idea.',
            },
            {
              do: 'Pick the group',
              ask: 'The library show is a small wall, for one body of work. Which group is best?',
              replies: [
                'Two of each kind of work, so she shows range',
                'Six of the kitchen paintings, all in one clear series',
                'The poster and five random favorites',
              ],
              right: 1,
              why: 'A small wall wants one body of work, as you learned in unit one. Six pieces from one series read as one mind at work. Range is for a portfolio with a different goal.',
            },
            {
              do: 'Check variety',
              ask: 'Of the seven kitchens, which six keep the group from feeling repetitive?',
              replies: [
                'Six that all show the same morning view',
                'Six that vary one thing, such as the hour or the distance',
                'Six chosen only because they are the biggest',
              ],
              right: 1,
              why: 'One changing variable, as in lesson five, gives rhythm without losing the idea. A set of near copies tires the eye.',
            },
            {
              do: 'List the other pages',
              see: 'She writes: a cover with her name, one page of statement and bio, six full-page pieces with a caption each, and one page of contact details. Nine pages in all.',
            },
          ],
          record: 'In your own words: which six pieces will you choose, and what idea ties them together?',
          after: 'Choose by the reader and the goal, then by the idea. That is how an editor works.',
        },
      },
      {
        check: {
          ask: 'Which six pieces make the strongest package for a library show with one small wall?',
          replies: [
            'Six from one series, varying one thing',
            'Six different kinds of work, to show range',
            'Whichever six are largest',
          ],
          right: 0,
          why: 'One small wall wants one body of work. Six pieces from a series read as a clear idea and vary one thing, as you practiced in unit two.',
        },
      },
      { say: 'Always have a few spare pieces ready beyond the six. If one photographs badly or fails the test, you can swap it and stay on schedule.' },
      {
        say: 'Now the contents. A simple package has the same pages in the same order, so a busy reader finds what she needs at once.',
        board: {
          title: 'Pages of the package',
          lines: [
            'Cover: your name, and “Selected work, 2027”',
            'Statement and short bio, one page',
            'Six pieces: one page each, with a caption',
            'Optional: one detail page per piece',
            'Contact page: email, and website if you have one',
          ],
        },
      },
      { say: 'Each caption carries the same facts, in the same order: title, medium, size, year. That is the image list you wrote for open calls.' },
      {
        say: 'Last, the schedule. Four sittings of thirty to forty-five minutes, each with one job. Put each one in your calendar with a date today.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan and choose (today)',
            'Sitting 2: photograph and write the pages',
            'Sitting 3: show it to two people and revise',
            'Sitting 4: export, send and show it',
            'Space them a few days apart, with the dates set',
          ],
        },
      },
      {
        solve: {
          title: 'How many pages?',
          prompt: 'Your package has a cover, one statement and bio page, a full-view page and a detail page for each of 6 pieces, and a contact page. How many pages is that?',
          answer: 15,
          unit: 'pages',
          hints: ['Count the fixed pages: cover, statement and bio, contact.', 'Each piece has two pages: 6 × 2 = 12. Add the three fixed pages.'],
          solution: 'Fixed pages: cover 1 + statement and bio 1 + contact 1 = 3. Pieces: 6 × 2 = 12. Total = 3 + 12 = 15 pages.',
          after: 'If fifteen pages feels long for your reader, drop the detail pages and you have nine.',
        },
      },
      { say: 'Write the plan down now, in plain words, and keep it where you will see it. A plan on paper is far more likely to be followed.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write four to six sentences setting out your package: who it is for, what you want it to do, the six pieces or series you will use, and the dates of your four sittings.',
          starter: 'I will make a portfolio some day.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: 'In the first person (I or my)', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'Names a reader or purpose (for, apply, show, send)', uses: '\\b(for|apply|show|send|ask)\\b', flags: 'i' },
            { name: 'Mentions six pieces', uses: '\\b(six|6)\\b', flags: 'i' },
            { name: 'Gives dates or days for the sittings', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|week|day)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who the package is for and what it should do.',
            'Name the six pieces, or the series they come from, and the idea that ties them together.',
            'Finish with the days you will do each of the four sittings.',
          ],
          solution: 'I am making a six-piece portfolio package to send to my library’s spring show committee. I want it to show that I can finish a connected series. I will use six oil paintings of my kitchen at different hours, because they share one idea and vary the light. I will plan and choose this Saturday, photograph and write on Tuesday, get feedback on Thursday, and send it the following Monday.',
          review: 'Does it name a real reader and goal, six pieces tied by one idea, and real days for the four sittings?',
          after: 'That is your project. Next time you build it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what could stop you from finishing this project, and what will you do about it?',
          example: 'I will run out of time midweek, so I put two sittings on the weekend and one short one on a Tuesday.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: choose a reader and a goal, pick six pieces, plan the pages and put four sittings in your calendar.' },
    ],
    recap: [
      'A six-piece portfolio package is a PDF you can send; choose one reader and one goal so every decision has a measure.',
      'Pick six pieces that share an idea and vary one thing, and plan a fixed set of pages: cover, statement and bio, six pieces, contact.',
      'Each caption gives title, medium, size and year, in the same order every time.',
      'Plan four dated sittings: plan, build, check, send. Write the plan down and put the dates in your calendar.',
    ],
    words: [
      { term: 'portfolio', means: 'a selected set of your best work, shown to a particular reader' },
      { term: 'package', means: 'the finished set of pages you send, such as a PDF' },
      { term: 'caption', means: 'the short line naming a piece: title, medium, size, year' },
      { term: 'goal', means: 'what you want the package to help you do' },
      { term: 'sitting', means: 'one planned work session on the project' },
    ],
    homework: {
      deed: 'Project step 1: choose your reader and six pieces and set four dates',
      how: '1. Name one real reader (a school, a show, a client or a teacher) and write your goal in one sentence. 2. Gather photos of ten to twelve pieces and choose six that share an idea. 3. List the pages: cover, statement and bio, six pieces, contact. 4. Write the project plan paragraph. 5. Put your four sittings, with dates, into your calendar and save the plan as a document.',
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'art301-14',
    title: 'Project: build the package, photos to pages',
    minutes: 14,
    goals: [
      'Photograph the six pieces and prepare clean image files',
      'Lay out the pages with a simple, consistent design',
      'Export a PDF small enough to send by email',
    ],
    steps: [
      {
        say: 'Today is the making step. You have a plan and six pieces. Now you turn them into a clean set of pages, using what you know about photos and files.',
        board: {
          title: 'ART 301 · Lesson 14: Build the package',
          lines: [
            'Photograph and prepare the six images',
            'Write the pages: statement, bio, captions',
            'Lay it out simply',
            'Export a PDF that can be emailed',
          ],
        },
      },
      { say: 'Start with the photographs. Use the setup from lesson three: soft daylight, no flash, square on, and a gray card if you have one.' },
      { say: 'Shoot every piece in the same place, at the same time of day, so the six look like a set, with the same background and the same crop.' },
      {
        say: 'Prepare the files the way you did for open calls. Consistency is what makes a package look professional.',
        board: {
          title: 'Prepare the images',
          lines: [
            'Same light, background and crop for all six',
            'Straighten and crop to the work; match the white balance',
            'Export about 2000 px on the long side',
            'Name: lastname_title_year.jpg',
            'Keep the full-size originals untouched',
          ],
        },
      },
      {
        check: {
          ask: 'Two of your six photos are warmer and brighter than the rest. What do you do?',
          replies: [
            'Leave them: the pieces are all different anyway',
            'Re-shoot or match their white balance and exposure so the set looks consistent',
            'Edit all six to look much more colorful than the real work',
          ],
          right: 1,
          why: 'Matching the set makes your work look like one body. Fix it by re-shooting or matching color honestly. Boosting colors beyond the real work would mislead the reader.',
        },
      },
      { say: 'Now the words. You already wrote a statement and a short bio in unit one. Trim them to fit one page, and read them aloud once more.' },
      {
        say: 'Each caption is one line in a fixed order. Use the image list you made, and check every size and year against the real piece.',
        board: {
          title: 'A caption, the same every time',
          lines: [
            'Morning Hands',
            'Oil on panel, 16 × 20 in, 2026',
            'Not for sale, or a price in dollars',
            'Height first, then width',
            'Check the spelling of every title',
          ],
        },
      },
      {
        lab: {
          title: 'Laying out a portfolio page',
          at: 0,
          intro: 'Come to the demonstration table. A student has a photo and a caption and is laying out one page. Let’s see which layout reads best.',
          steps: [
            {
              do: 'Place the photo on the page',
              see: 'She tries three layouts. A: the photo fills the page edge to edge with the caption over it. B: the photo is centered with wide white margins and the caption beneath. C: the photo is tiny in a corner with large text.',
            },
            {
              do: 'Compare the layouts',
              ask: 'Which layout shows the work best and stays easy to read?',
              replies: [
                'A, because big is always better',
                'B: the photo is large, the margins are calm and the caption is clear',
                'C, because the text is easy to read',
              ],
              right: 1,
              why: 'White margins let the work breathe, and the caption beneath is easy to find and does not cover the art. Text over the picture hides it, and a tiny photo wastes the page.',
            },
            {
              do: 'Choose the type',
              ask: 'Which choice keeps the whole package looking calm and consistent?',
              replies: [
                'A different bold font for each page',
                'One or two plain fonts, the same sizes on every page',
                'Decorative script for all the text',
              ],
              right: 1,
              why: 'A few plain fonts used the same way on every page look professional. Many fonts and decorations compete with the art and make the package look like a school project.',
            },
            {
              do: 'Repeat the layout',
              see: 'She copies page B for the other five pieces, changing only the photo and the caption. The set now reads as one body of work, page after page.',
            },
          ],
          record: 'In your own words: what are the three layout choices that make a page calm and clear?',
          after: 'Pick one layout, and repeat it. Sameness in the frame is what lets the differences in the art show.',
        },
      },
      { say: 'You can build the pages in Google Slides, Google Docs, Canva, Word or Pages. Any of them can save as a PDF, so use the one you know.' },
      {
        say: 'Order matters in a PDF as on a wall. Open with the piece that best shows your idea, and close with a strong one, as you did in editing.',
        board: {
          title: 'Page order',
          lines: [
            'Cover: name and a one-line idea',
            'Statement and bio',
            'Strongest piece first, strong piece last',
            'Alternate light and dark, large and small',
            'Contact page at the end',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice makes the PDF easiest for a busy reader to scan?',
          replies: [
            'One piece per page, same layout, captions in the same place',
            'Four pieces on every page, in different sizes',
            'Pages arranged in a different style each time',
          ],
          right: 0,
          why: 'A repeated layout lets the reader learn it once and then look at the art. Mixed pages make her work to find each caption.',
        },
      },
      { say: 'Set the page size once, such as a landscape slide or a letter page, and keep it the same for every page. Do not mix sizes.' },
      { say: 'When it is done, export it as a PDF and open the PDF itself, on your computer and on your phone, and flip through every page.' },
      { say: 'Check the file size. Email often limits attachments to about 20 to 25 megabytes, but a reader wants a quick download, so aim for under 10.' },
      {
        solve: {
          title: 'Will the PDF fit?',
          prompt: 'Your package holds 12 images at about 0.9 megabytes each, plus a little text. About how many megabytes is that, from the images alone?',
          answer: 10.8,
          unit: 'MB',
          hints: ['Multiply the number of images by the size of each.', '12 × 0.9 = ?'],
          solution: '12 images × 0.9 MB = 10.8 MB. That is a little over the 10 MB aim. Export the images at a smaller size, or use only the six full-view pages and drop the details.',
          after: 'Most editors have an option to reduce image quality on export. Try it, then check the pages still look sharp.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you make your six pages look like one set?',
          look: ['same', 'light', 'crop', 'font', 'margin', 'layout', 'caption'],
          model: 'I will photograph all six in the same light and place, with the same crop and white balance. Then I will use one layout with wide margins, one or two plain fonts and captions in the same order on every page, so the pages look like one set.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: shoot as a set, prepare matching files, use one calm layout and export a PDF you have opened and checked.' },
    ],
    recap: [
      'Photograph all six pieces in the same light, place and crop, matching white balance, and export about 2000 pixels on the long side.',
      'Trim the statement and bio to one page, and write each caption in the same order: title, medium, size, year, and price or not for sale.',
      'Repeat one calm layout: a large photo, wide margins, plain fonts, and the same sizes on every page.',
      'Export a PDF, open it on a computer and on a phone, and keep it under about 10 megabytes.',
    ],
    words: [
      { term: 'layout', means: 'the arrangement of images and text on a page' },
      { term: 'margin', means: 'the empty border around the content of a page' },
      { term: 'PDF', means: 'a file that looks the same on any computer or phone' },
      { term: 'consistency', means: 'using the same choices for every part, so the set looks unified' },
      { term: 'megabyte', means: 'a unit of file size, written MB' },
    ],
    homework: {
      deed: 'Project step 2: photograph six pieces and build the PDF',
      how: '1. Photograph your six pieces in one place in soft daylight, no flash, camera square, and prepare each file at about 2000 pixels. 2. Trim your statement and bio to one page. 3. Write one caption per piece in the same order. 4. Build the pages in Google Slides, Docs, Canva or Word with one layout. 5. Export a PDF, open it on your phone, and note its file size.',
      link: 'https://www.canva.com',
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'art301-15',
    title: 'Project: test, proofread and improve the package',
    minutes: 13,
    goals: [
      'Test the package on a real reader and watch what she notices',
      'Proofread it against a checklist of the usual slips',
      'Decide which changes to make and record them',
    ],
    steps: [
      {
        say: 'You built a first version. Now we make it better. Every professional package goes through this step, and every one is improved by it.',
        board: {
          title: 'ART 301 · Lesson 15: Test and improve',
          lines: [
            'The 30-second test with a real reader',
            'A proofreading checklist',
            'Sorting what you hear: act, consider, set aside',
            'Record the changes',
          ],
        },
      },
      { say: 'You know the work too well to see it fresh. So hand it to a person who has never seen it, say nothing, and watch her face and her fingers.' },
      {
        say: 'Here is a simple test. Give her thirty seconds with the package, take it back, and ask what she remembers. What she recalls is what comes across.',
        board: {
          title: 'The 30-second test',
          lines: [
            'Hand it over. Say nothing.',
            'After 30 seconds, take it back',
            'Ask: what is it about? Which piece do you remember?',
            'Ask: what did you want to know that you could not find?',
            'Write her answers down, word for word',
          ],
        },
      },
      { say: 'If she says “kitchens, in the morning, quite warm,” your idea is clear. If she says “some paintings,” the first page is not doing its job.' },
      {
        check: {
          ask: 'After thirty seconds, a reader cannot say what your package is about. What is the most likely fix?',
          replies: [
            'Add more pages so she has more to read',
            'Make the cover and the statement say the idea more plainly, near the front',
            'Ask her to look again for longer',
          ],
          right: 1,
          why: 'If a fresh reader misses the idea, the front of the package is not saying it. Make the first page and the opening line of the statement clear. More pages only hide it deeper.',
        },
      },
      {
        lab: {
          title: 'Watching a reader try the package',
          at: 1,
          intro: 'Come to the model’s stand. A student is testing her package on a visitor. We will watch what the reader does, without saying a word.',
          steps: [
            {
              do: 'Hand over the package and keep quiet',
              see: 'The reader flips straight to the third piece, then back to the cover. She does not read the statement page. She asks nothing, but her eyebrows go up at the contact page.',
            },
            {
              do: 'Ask what she remembers',
              ask: 'She says, “Hands, mostly, and one with thread.” The student meant “skill in the body.” What does this tell her?',
              replies: [
                'The subject came through but the idea did not; move a line of it to the cover',
                'The reader is not paying attention',
                'The statement is perfect and needs no change',
              ],
              right: 0,
              why: 'The subject was clear and the idea was not. She skipped the statement page, so a short line of it on the cover is the likely fix.',
            },
            {
              do: 'Ask what she could not find',
              ask: 'She says, “I could not tell how big the pieces are.” What is the best change?',
              replies: [
                'Nothing: size does not matter',
                'Add the size to each caption, in inches',
                'Make all the photos bigger',
              ],
              right: 1,
              why: 'Readers expect a size, and a caption is the place to find it. A missing fact is easy to fix and costs the reader nothing to find once it is there.',
            },
            {
              do: 'Record the notes',
              see: 'The student writes three notes: put the idea on the cover, add sizes to captions, fix the contact page. Three small, clear changes.',
            },
          ],
          record: 'In your own words: what would you want to learn from a reader about your own package?',
          after: 'Watch more than you listen. What she does tells you as much as what she says.',
        },
      },
      {
        say: 'Next, proofreading. Slips in names and numbers are the commonest way a good package loses a reader’s trust. Read with a checklist.',
        board: {
          title: 'Proofreading checklist',
          lines: [
            'Your name and contact spelled right on every page',
            'Every title, size and year matches the real piece',
            'Captions in the same order and form',
            'Spelling and punctuation, read aloud',
            'Links work; the email address is right',
          ],
        },
      },
      { say: 'Choose the reader with care. A friend who loves you will say it is wonderful. Pick someone honest and a little outside your circle.' },
      { say: 'Do not defend the package while she looks at it. If you want to explain something, that is a sign it needs to be on the page.' },
      { say: 'Read it aloud, slowly, and read the PDF itself, not the file you built it from. Reading on paper or on your phone shows different slips.' },
      {
        say: 'Then check that the package is easy for everyone to read. Plain contrast, readable size, and a short description of each image help all readers.',
        board: {
          title: 'Easy to read',
          lines: [
            'Dark text on a light page; no pale gray on white',
            'Body text not smaller than about 11 points',
            'No text laid over a busy part of a picture',
            'A short caption makes each image clear in words',
            'Check the phone view too',
          ],
        },
      },
      {
        check: {
          ask: 'You proofread the package and find the name “Morning Hands” spelled two ways. What is the right next step?',
          replies: [
            'Leave it: nobody will notice',
            'Fix it everywhere, and check every other title against the real piece',
            'Remove the captions so there is nothing to misspell',
          ],
          right: 1,
          why: 'A spelling that differs on two pages looks careless. One slip suggests others, so check every title, size and year against the real piece.',
        },
      },
      { say: 'Fix the small, sure things first. Sort the rest as in lesson seven: act on what repeats, test what is unsure, set aside what pulls against your aim.' },
      { say: 'Do not change everything at once. Two or three clear fixes make the package better, and a rewrite from scratch usually makes it worse.' },
      {
        code: {
          title: 'Write your revision note',
          kind: 'write',
          prompt: 'Write three to five sentences recording what your test reader told you and what you changed because of it. Name at least one change you made and one comment you set aside, with a reason.',
          starter: 'I changed things.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'In the first person (I or my)', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'Names a change made', uses: '\\b(changed|added|fixed|moved|corrected|rewrote)\\b', flags: 'i' },
            { name: 'Gives a reason (because, since, so that)', uses: '\\b(because|since|so that)\\b', flags: 'i' },
            { name: 'Sets one comment aside', uses: 'set (it |that )?aside|did not (change|use)|decided not|left (it|that)', flags: 'i' },
          ],
          hints: [
            'Say who read it, and what she remembered or could not find.',
            'Name one change you made and why it will help the reader.',
            'End with one comment you set aside, and why it did not fit your aim.',
          ],
          solution: 'My neighbor read the package for thirty seconds and remembered the hands but not my idea. I moved one line of my statement onto the cover, because she skipped the statement page. I also added the size to every caption, since she could not tell how big the pieces were. She suggested a bright cover color, but I set that aside because it would fight with the paintings.',
          review: 'Does it record what the reader said, name real changes with reasons, and set one comment aside because it did not fit the aim?',
          after: 'Keep this note. It is the record of how you thought, and it will help you in an interview.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which slip in a package would bother you most as a reader, and how will you catch it in your own?',
          example: 'A wrong name or date. I will check every one against the real piece and read the PDF aloud.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: test it on a real reader, proofread with a checklist, sort what you hear, and make the changes that matter.' },
    ],
    recap: [
      'Test with a fresh reader: thirty seconds, no help, then ask what she remembers and what she could not find, and write it down.',
      'Proofread with a checklist: names, titles, sizes, years, spelling, contact details, read aloud, on the PDF itself.',
      'Make it easy to read: dark text on a light page, readable sizes, clear captions, and a look at the phone view.',
      'Sort the notes into act, test and set aside, make the changes that matter, and write a short revision note.',
    ],
    words: [
      { term: 'proofread', means: 'read carefully to find slips in spelling, names and numbers' },
      { term: 'revision', means: 'a changed version made after feedback' },
      { term: 'contrast', means: 'the difference in brightness between text and its page' },
      { term: 'fresh reader', means: 'someone who has never seen the work before' },
      { term: 'checklist', means: 'a list of things to check one by one' },
    ],
    homework: {
      deed: 'Project step 3: test the package on a reader and revise it',
      how: '1. Give your PDF to one person who has not seen it, for 30 seconds, and say nothing. 2. Ask what she remembers and what she could not find, and write her words down. 3. Proofread every page with the checklist, reading aloud. 4. Sort the notes into act, test and set aside. 5. Make the changes, export version two, and write a short revision note.',
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'art301-16',
    title: 'Project: send it, show it and say it in an interview',
    minutes: 13,
    goals: [
      'Send the package to a real reader with a short, professional message',
      'Describe the project on a résumé or portfolio site in plain, true words',
      'Talk about your work for sixty seconds and decide what to do next',
    ],
    steps: [
      {
        say: 'Your package is built, tested and improved. Today it goes out into the world. A portfolio sitting in a folder helps nobody, so we will send it.',
        board: {
          title: 'ART 301 · Lesson 16: Send and show',
          lines: [
            'Send it, with a short message',
            'Name it on a résumé or website',
            'Say it aloud: a 60-second talk',
            'What comes next',
          ],
        },
      },
      { say: 'Choose the reader you named in lesson thirteen. A library, a teacher, a café owner or a show committee. One real person, today.' },
      {
        say: 'The message should be short. A busy person opens it, sees who you are and what you want, and finds the attachment in the first few lines.',
        board: {
          title: 'The covering message',
          lines: [
            'A clear subject line: Portfolio for the Spring Show',
            'One line: who you are and what you attach',
            'One line: what you hope for',
            'Your name, and how to reach you',
            'Attach the PDF, named lastname_portfolio.pdf',
          ],
        },
      },
      { say: 'Do not apologize for the work, and do not oversell it. “Here is a series of six oil paintings of my kitchen” is plain, true and enough.' },
      {
        check: {
          ask: 'Which is the best first line of a message that sends your portfolio?',
          replies: [
            'Sorry for bothering you, this is probably not good enough',
            'Hello, I am a student painter. I have attached six paintings for your spring show',
            'I am the best young painter in town and you should show my work',
          ],
          right: 1,
          why: 'It says who you are, what the attachment is and what you want, in a sentence. Apologizing and boasting both distract from the work.',
        },
      },
      { say: 'Then follow up once. If you hear nothing in about two weeks, send a polite note asking whether they received it. One follow-up is professional.' },
      { say: 'Now name the project in your own records, so you can find it when a form asks about your experience. Keep the words plain and the facts true.' },
      {
        say: 'On a résumé or a website, say what you made, how many, what for, and one real result. Never claim a show or an award you did not have.',
        board: {
          title: 'Naming the project',
          lines: [
            'Portfolio Project, Senior Studio, 2027',
            'Made six oil paintings on one theme, kitchens at six hours',
            'Photographed, edited and laid out a 15-page PDF',
            'Tested it with readers and revised it',
            'Sent it to a library show committee',
          ],
        },
      },
      { say: 'Only say true things. “Submitted to” is true after you send it; “exhibited in” is true only after it hangs. Honest wording is easy to defend.' },
      {
        check: {
          ask: 'You sent your package to a show but have not heard back. How do you list it on your résumé?',
          replies: [
            'Exhibited in the library’s spring show',
            'Submitted a six-piece portfolio to the library’s spring show',
            'Winner of the spring show',
          ],
          right: 1,
          why: 'Submitting is a true statement. Exhibited and winner would be false until they happen, and a false claim can cost you every future opportunity.',
        },
      },
      { say: 'Next, say it aloud. In an interview, a class or a show opening, someone will say, “Tell me about your work.” You need a sixty-second answer.' },
      {
        say: 'Use the same three questions as your statement, plus one honest challenge. Speak at a normal pace, about 150 words a minute.',
        board: {
          title: 'A sixty-second answer',
          lines: [
            'What I make, and in what medium',
            'How I work: my limits and my process',
            'Why: what I am finding out',
            'One challenge I met, and what I learned',
            'About 150 words for one minute',
          ],
        },
      },
      {
        solve: {
          title: 'Words for ninety seconds',
          prompt: 'At about 150 words a minute, how many words fit a ninety-second answer?',
          answer: 225,
          unit: 'words',
          hints: ['Ninety seconds is a minute and a half.', '150 × 1.5 = ?'],
          solution: '90 seconds = 1.5 minutes. 150 words × 1.5 = 225 words. For sixty seconds you need about 150 words.',
          after: 'Practice aloud with a timer. Most people speak faster than they expect when nervous, so aim a little short.',
        },
      },
      {
        code: {
          title: 'Your sixty-second answer',
          kind: 'write',
          prompt: 'Write the answer you would give if someone said, “Tell me about your work.” Use five to nine sentences, about 90 to 170 words. Cover what, how and why, and name one challenge you met and what you learned from it.',
          starter: 'I just make stuff.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 90 and 170 words', words: [90, 170] },
            { name: 'In the first person (I or my)', uses: '\\b(I|my)\\b', flags: 'i' },
            { name: 'Names a material or medium', uses: '\\b(oil|acrylic|clay|ink|paint|charcoal|ceramic|watercolor|pencil|graphite|photograph|collage|digital)\\w*', flags: 'i' },
            { name: 'Mentions a challenge or something learned', uses: '\\b(challenge|hardest|difficult|learned|learnt|struggled|mistake)\\b', flags: 'i' },
            { name: 'Says why (because, want, wanted)', uses: '\\b(because|want|wanted)\\b', flags: 'i' },
            { name: 'No art-speak (liminal, interrogate, juxtapose…)', lacks: 'liminal|interrogat|juxtapos|dialectic|discourse|ontolog', flags: 'i' },
          ],
          hints: [
            'Start with what you make and in what medium, in one plain sentence.',
            'Then say how you work, with one limit, and why you make it.',
            'End with one thing that was hard, and what you did about it or learned.',
          ],
          solution: 'I paint my kitchen at different hours of the day. I work in oil on small panels, all the same size, with a palette of only four colors. I do this because I want to see how light changes a place that never changes. This year I made six paintings and put them into a portfolio. The hardest part was the evening picture, because the lamp light kept turning the colors orange. I learned to change only one thing at a time, so I could see what each change did. I tested my portfolio on a neighbor and a teacher, and their notes made it clearer. Next, I want to send it to a local show.',
          review: 'Is it plain and personal, with what, how and why in order, one honest challenge and what was learned, and no art-speak?',
          after: 'Say it aloud a few times with a timer. By the third time it will sound like you.',
        },
      },
      {
        say: 'Last, what comes next. Send the package to a second reader. Enter one call. Keep making: the next piece matters more than polishing this one.',
        board: {
          title: 'After the project',
          lines: [
            'Send it to a second real reader this month',
            'Enter one call, with your submission folder ready',
            'Put the pages on a simple one-page website',
            'Plan your next body of work, using what you learned',
            'Keep a log of every send, reply and result',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project, what you learned from doing it, and one thing you will do next.',
          look: ['six', 'portfolio', 'reader', 'tested', 'revised', 'sent', 'next'],
          model: 'I made a six-piece portfolio package for a real reader. I photographed my work as a set, laid it out in one calm design, tested it on two people and revised it. I learned that fresh readers see what I cannot, and that plain captions matter. Next I will send it to a second reader and enter one open call.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'So today in one line: send it, name it truthfully, say it aloud in a minute, and keep going. That is the work of an artist.' },
    ],
    recap: [
      'Send the package to one real reader with a short message: who you are, what is attached, what you hope for, and your contact details.',
      'Name the project on a résumé or site in plain, true words: what you made, how many, what for. Say “submitted” until it is accepted.',
      'Prepare a sixty-second answer of about 150 words: what, how, why, and one honest challenge and what you learned.',
      'Follow up once, send to a second reader, enter one call and plan your next body of work.',
    ],
    words: [
      { term: 'covering message', means: 'a short note sent with your work, saying who you are and what is attached' },
      { term: 'follow-up', means: 'a polite second note asking whether a message was received' },
      { term: 'submitted', means: 'sent to a show or reader, not yet accepted' },
      { term: 'résumé', means: 'a short list of your education, work and experience' },
      { term: 'elevator answer', means: 'a short spoken answer, about a minute, to “tell me about your work”' },
    ],
    homework: {
      deed: 'Project step 4: send your package, write your résumé line, say it aloud',
      how: '1. Email your PDF to the real reader you chose, with a short covering message and a clear subject line, and save a copy of what you sent. 2. Write a two-line description of the project for a résumé or website, using only true words. 3. Write your sixty-second answer. 4. Record yourself saying it on your phone with a timer, and listen back. 5. Put a date in your calendar to follow up once in two weeks.',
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
  {
    ask: 'You make your fifth piece of a series about a harbor. You change the harbor, the size and the palette all at once, and the piece fails. What does this show?',
    replies: [
      'Series always fail at the fifth piece',
      'Changing several things at once leaves you unable to tell which change caused the problem',
      'The size was the only mistake, and the rest was fine',
      'Harbors are a poor subject',
    ],
    right: 1,
    why: 'When many things change together, success or failure has no clear cause. Changing one variable at a time, such as the light, keeps what works and teaches you something.',
  },
  {
    ask: 'Piece four of a twelve-piece plan is going badly halfway through. Which response keeps the series moving?',
    replies: [
      'Finish it roughly, note what went wrong, and start piece five',
      'Wait until you feel inspired before working on it again',
      'Throw it away and change your subject',
      'Repaint it daily until it is perfect',
    ],
    right: 0,
    why: 'A finished weak piece teaches more than an abandoned one, and you can cut it later. Waiting, quitting and endless reworking all stop the momentum.',
  },
  {
    ask: 'You are editing eight glazed pots for a show. One is beautiful, but has a crack running through the clay of its body. What do you do?',
    replies: [
      'Show it, and price it higher for its character',
      'Show it at the back of the table',
      'Show it, and say nothing about the crack',
      'Leave it out of the show, because a crack through the body is a structural fault',
    ],
    right: 3,
    why: 'A crack in the clay can spread and the pot may fail. Show only sound work, and be honest about any seconds you sell.',
  },
  {
    ask: 'After a critique you have five comments. Two people noticed the same weak background, and one wants you to switch to blue, which you did not intend. How do you sort them?',
    replies: [
      'Do everything, since all feedback is a gift',
      'Act on or test the background note, because it repeated, and set aside blue, because it pulls against your aim',
      'Ignore the background and do the blue',
      'Ignore everything the day it stings and never look at it again',
    ],
    right: 1,
    why: 'Comments that repeat, or that tie to your aim, carry the most weight. A request that pulls against your idea can be set aside. You decide.',
  },
  {
    ask: 'You want a clean 5 × 7 inch print from a photo of your painting, at 300 pixels per inch. How many pixels long must the 7-inch side be?',
    replies: [
      '1,400 pixels',
      '1,750 pixels',
      '2,100 pixels',
      '2,500 pixels',
    ],
    right: 2,
    why: 'Pixels needed = inches × pixels per inch. 7 × 300 = 2,100. The 5-inch side needs 1,500.',
  },
  {
    ask: 'A bakery asks for a drawing for its boxes. You estimate 10 hours at $30 an hour, plus $25 for printed proofs. What is the quote?',
    replies: [
      '$300',
      '$310',
      '$55',
      '$325',
    ],
    right: 3,
    why: '10 × $30 = $300 for the time, plus $25 for proofs gives $325. Put the total, the revisions and a deposit in the same email.',
  },
  {
    ask: 'A call for entry is due “March 1, 11:59 PM Eastern.” It is 7 PM Pacific on March 1. How long do you have?',
    replies: [
      'About 2 hours, since 11:59 PM Eastern is 8:59 PM Pacific',
      'About 5 hours, until midnight Pacific',
      'The deadline has already passed',
      'A full day, as deadlines are only a guide',
    ],
    right: 0,
    why: 'Eastern is three hours ahead of Pacific, so 11:59 PM Eastern is 8:59 PM Pacific. You have 1 hour 59 minutes, so convert early and send well before.',
  },
  {
    ask: 'A gallery takes 50 percent of each sale. You want to receive $300 for a painting. What should the sale price be?',
    replies: [
      '$450',
      '$600',
      '$150',
      '$300',
    ],
    right: 1,
    why: 'You keep half, so the price must be double what you want to receive: $300 ÷ 0.5 = $600. Keep that same price everywhere.',
  },
  {
    ask: 'You test your portfolio PDF on a reader for thirty seconds. She remembers the subject but not your idea, and she skipped the statement page. What is the best change?',
    replies: [
      'Tell her what the idea is out loud next time',
      'Add ten more pieces',
      'Move one clear line of your idea onto the cover page',
      'Make the statement page longer',
    ],
    right: 2,
    why: 'A fresh reader tells you what comes across without you there. If she skipped the statement, put the idea where she will see it, at the front.',
  },
  {
    ask: 'You sent your portfolio to a show committee and have not heard back. Which line is true and safe on your résumé?',
    replies: [
      'Exhibited in the spring show',
      'Submitted a six-piece portfolio to the spring show',
      'Selected for the spring show',
      'Finalist in the spring show',
    ],
    right: 1,
    why: 'Submitted is accurate. The other lines claim results you do not have, and a false claim can end opportunities in a small art world.',
  },
];
