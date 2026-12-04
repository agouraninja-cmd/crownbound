// JOUR 301 — Digital & Multimedia Journalism. Professor Naledi Mthembu, the Media
// Studio (the Herald House). The web story and the phone reader, audio recorded and
// cut, photo and video for news, and getting a story to an audience through social
// media and a newsletter. Its stations: 0 the demonstration table, 1 the microphone
// booth (Kofi, the audio producer), 2 the data wall (Elise, the data reporter).
// The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything. Hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "jour301-1",
    title: "Writing for the web and mobile readers",
    minutes: 13,
    goals: [
      "Write a web headline that is clear, specific and honest",
      "Structure a story so it can be scanned on a phone",
      "Use links, subheads and alt text the way readers and screen readers need",
    ],
    steps: [
      {
        say: "Welcome to the Media Studio. I'm Professor Mthembu. I started in radio, so I will keep asking you: how will this sound, and how will it look?",
        board: {
          title: "JOUR 301 · Lesson 1: Writing for the web",
          lines: [
            "Readers scan before they read",
            "The headline does the first job",
            "Short paragraphs, subheads, plain links",
            "The phone screen is the main page",
          ],
        },
      },
      { say: "Think about how you read a news site. You glance, you scroll, you leave or you stay. A writer gets a few seconds to earn the stay." },
      {
        say: "Eye-tracking studies, such as the Nielsen Norman Group's, found web readers often scan, not read every word. So write for a scanner who might stay.",
        board: {
          title: "How people read on a screen",
          lines: [
            "They look at the headline first",
            "They skim the first words of lines and paragraphs",
            "They jump to subheads, bold words and lists",
            "They read closely only when they decide it is worth it",
          ],
        },
      },
      { say: "Scanning is not laziness. It is a smart way to choose among a thousand stories. Your job is to make the choice easy and the reward real." },
      {
        say: "Start with the headline. On the web it must work alone: in a search result, in a social post, in a phone alert, with no photo or story around it.",
        board: {
          title: "A good web headline",
          lines: [
            "Says what happened, with a real verb",
            "Is specific: names, numbers, the place",
            "Puts the key words first (search results cut off)",
            "Matches the story: no bait, no tease",
            "Often fits in about 60 characters",
          ],
        },
      },
      { say: "“Council Meeting Recap” tells you nothing. “Downtown parking to cost $4 an hour from March” tells you the news, and a searcher will find it." },
      {
        check: {
          ask: "Which headline works best when it shows up alone in a search result?",
          replies: [
            "You won't believe what the city just did to parking",
            "City votes on parking",
            "Council raises downtown parking to $4 an hour",
          ],
          right: 2,
          why: "It has a verb, the actor and the number. The first is bait that hides the news. The second is vague: what vote, what result? Specific wins.",
        },
      },
      { say: "Honesty matters here. A headline that promises more than the story gives costs you trust, and trust is the only thing a news site really has." },
      {
        say: "Now the body. On a phone a paragraph of six lines becomes a wall. Keep paragraphs to one to three sentences, with one idea each.",
        board: {
          title: "Building a web story",
          lines: [
            "Lead: the news in the first paragraph, as always",
            "Short paragraphs: one idea each",
            "Subheads every few paragraphs, plain and specific",
            "Bullets for lists of three or more items",
            "Bold sparingly, for a name or a key number",
          ],
        },
      },
      { say: "The inverted pyramid still works online. Put the most important facts first, because many readers never scroll to the bottom." },
      { say: "Subheads are signposts. “What changes” and “Who objected” let a scanner find her answer. “Background” and “More” do not." },
      { say: "Links are part of the writing. Link words that say where they go: “the council's full parking plan,” never “click here.”" },
      { say: "A screen reader, used by people who are blind or have low vision, can read a page's links aloud as a list. “Click here” five times means nothing." },
      { say: "The same goes for images. Alt text is a short description of a photo, written for someone who cannot see it. It is part of your story, not an extra." },
      {
        check: {
          ask: "A phone reader will see about six lines at a time. Which paragraph is built best for her?",
          replies: [
            "A single 120-word paragraph with the vote, the quotes and the history",
            "Two sentences: the vote count and the new price, with the start date",
            "Four sentences of background first, then the vote in the last one",
          ],
          right: 1,
          why: "Short, with the news up front. A long block is skipped on a phone, and background-first buries what the reader came for.",
        },
      },
      {
        lab: {
          title: "One story, two ways",
          at: 0,
          intro: "Come over to the demonstration table. I have the same council story set out twice, one the old way and one built for a phone.",
          steps: [
            {
              do: "Open the old version as a phone reader would",
              see: "The screen shows the headline “Council Meeting Recap,” then one long paragraph about the call to order and the minutes. No photo, no subheads. The parking vote is nowhere in sight.",
            },
            {
              do: "Scroll for five seconds",
              ask: "In five seconds of scrolling, what does the reader learn?",
              replies: [
                "The news. It is near the top",
                "Nothing yet. The news is far below the screen",
                "That the meeting was well run",
              ],
              right: 1,
              why: "Five seconds is generous. The reader left before the vote on parking, because the story buried it under routine business.",
            },
            {
              do: "Open the rewrite",
              see: "Headline: “Downtown parking to cost $4 an hour from March, council votes 5–2.” The first paragraph gives the vote. Three subheads: What changes, Who objected, What happens next. A short bullet list gives the new rates.",
            },
            {
              do: "Scan only the subheads",
              ask: "A reader scans only the subheads. What should they give her?",
              replies: [
                "A tour of the writer's style",
                "The events in the order they happened",
                "A way to find the part she cares about",
              ],
              right: 2,
              why: "Subheads are a menu. They let a scanner jump to what she wants, so each one should name its contents plainly.",
            },
            {
              do: "Check the links",
              see: "The old story links the words “click here.” The new one links “the council's full parking plan.” Read aloud by a screen reader, only the second makes sense.",
            },
          ],
          record: "In your own words: what three changes made the rewrite easier to read on a phone?",
          after: "Same facts, different build. That is most of web writing: respect the reader's thumb and her time.",
        },
      },
      {
        code: {
          title: "Write the headline and first paragraph",
          kind: "write",
          prompt: "Facts: the campus library will close at 2 AM instead of midnight during finals week, Dec. 8 through Dec. 15. Student government is paying the $18,000 cost. Write a headline on its own line (15 to 70 characters), a blank line, then a first paragraph of two sentences.",
          starter: "Students will be thrilled by this news about the library\n\nThere is news about the library.",
          tests: [
            { name: "Headline on its own line, 15 to 70 characters", uses: "^[^\\n]{15,70}\\n\\s*\\n" },
            { name: "Two paragraphs: the headline, then the first paragraph", paragraphs: [2, 2] },
            { name: "Says the new closing time", uses: "2 AM|2 a\\.m\\.|2:00", flags: "i" },
            { name: "Mentions finals and midnight", uses: "finals[\\s\\S]*midnight|midnight[\\s\\S]*finals", flags: "i" },
            { name: "Gives the cost or who pays", uses: "\\$18,000|student government", flags: "i" },
            { name: "No bait words", lacks: "you won.t believe|shocking|this one|thrilled", flags: "i" },
            { name: "25 to 70 words in all", words: [25, 70] },
          ],
          hints: [
            "Headline: a verb, the place and the news, like “Library will stay open until 2 AM for finals week.”",
            "Paragraph: sentence one is the change and the dates. Sentence two is who pays.",
          ],
          solution: "Library will stay open until 2 AM for finals week\n\nThe campus library will close at 2 AM instead of midnight from Dec. 8 through Dec. 15 so students can study later during finals. Student government is paying the $18,000 cost.",
          review: "The headline should be specific and honest, with a verb. The first paragraph should give the news and the dates, then who pays, in short sentences.",
          after: "A scanner on a phone now knows the news from the headline alone. The paragraph is the reward for staying.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a web story need to be written for a scanner as well as a reader?",
          look: ["scan", "headline", "phone", "leave"],
          model: "Most readers decide in seconds whether to stay, often on a phone. A clear headline, short paragraphs and plain subheads let them find the news fast, and the ones who care read on.",
        },
      },
      { pause: PAUSE },
      { say: "So the web rule in one line: make the news findable in seconds, then make the reading worth it." },
    ],
    recap: [
      "Many readers scan on a screen. Write headlines, first lines and subheads that work for a scanner.",
      "A web headline is specific, has a real verb, puts key words first and matches the story. No bait.",
      "Keep paragraphs to one to three sentences, add plain subheads, and put the news first.",
      "Links should name their destination, and photos need alt text, for readers who use screen readers.",
    ],
    words: [
      { term: "scan", means: "to look over a page quickly, catching headlines and first words, before deciding to read" },
      { term: "subhead", means: "a short heading inside a story that tells a scanner what comes next" },
      { term: "alt text", means: "a short written description of an image, read aloud by screen readers" },
      { term: "link text", means: "the words a link is attached to; they should say where it goes" },
      { term: "screen reader", means: "software that reads a page aloud for people who are blind or have low vision" },
      { term: "mobile reader", means: "a person reading on a phone, with a small screen and little patience" },
    ],
    homework: {
      deed: "Rewrite one long news story for a phone reader",
      how: "Pick a news story of 500 words or more. Write a new headline under 70 characters, a first paragraph of two sentences, three subheads and a three-item bullet list of the key facts. Then read it on your phone. 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "jour301-2",
    title: "Audio: recording and editing a story",
    minutes: 14,
    goals: [
      "Record clean audio: distance, levels and room tone",
      "Write a script for the ear, with clips and attribution",
      "Edit a recording without changing what the speaker meant",
    ],
    steps: [
      {
        say: "This is where I'm at home. Audio is the oldest medium here and still the most intimate: a voice in someone's ear. Let's make it clean.",
        board: {
          title: "JOUR 301 · Lesson 2: Audio",
          lines: [
            "Record well: the mic, the room, the levels",
            "Write for the ear, not the eye",
            "Tape plus narration: the structure of a piece",
            "Edit for clarity, never for meaning",
          ],
        },
      },
      { say: "Remember the rule on the microphone's card: listeners forgive weak pictures, but they do not forgive noise. Sound quality comes first." },
      {
        say: "Recording starts before you press the button. Pick a quiet room with soft surfaces, turn off fans, and wear headphones to hear what the mic hears.",
        board: {
          title: "Recording well",
          lines: [
            "Quiet room, soft surfaces (rugs, curtains, a closet of coats)",
            "Mic about a hand's width from the mouth, a little to the side",
            "Pop filter against hard P and B sounds",
            "Wear headphones and watch the meter",
            "Record uncompressed (WAV), publish as MP3 later",
          ],
        },
      },
      { say: "A hard room echoes. A closet full of clothes is a real studio for many reporters: the coats soak up the echo." },
      { say: "Watch the level meter. Digital audio has a ceiling at 0 dB. Cross it and the sound clips, a harsh crackle that cannot be repaired." },
      { say: "So aim your loud words at around −12 to −6 dB, leaving headroom. Quiet is fixable later. Clipped is not." },
      {
        check: {
          ask: "While recording, your voice peaks hit the red at 0 dB. What is the best response?",
          replies: [
            "Keep going. You will fix it in editing",
            "Turn the input level down or move back, and record again",
            "Turn your headphones down",
          ],
          right: 1,
          why: "Clipping is damage in the recording itself. Turn the input down and re-record. Headphone volume changes only what you hear.",
        },
      },
      { say: "One more thing to record every time: room tone. Thirty seconds of the room, silent and still. You will need it to fill gaps when you cut." },
      {
        lab: {
          title: "Recording in the booth",
          at: 1,
          intro: "Come into the microphone booth. Kofi, our audio producer, has the recorder ready. We're going to record a line and then fix it.",
          steps: [
            {
              do: "Set the mic a hand's width away",
              see: "You place the mic about a hand's width from your mouth, a little to one side, with the pop filter in between. You read “Peter picked a pepper.” The meter stays smooth.",
            },
            {
              do: "Read it again with your mouth on the mic, no filter",
              see: "Every P hits as a sharp thump on the meter, called a plosive. In headphones it sounds like a puff of wind. The pop filter and a little distance stop it.",
            },
            {
              do: "Record thirty seconds of the empty booth",
              see: "You stay silent. The recorder catches a faint hum of ventilation. That is room tone, and Kofi saves it as its own file for later.",
            },
            {
              do: "Read the level meter",
              ask: "Your loudest word touches the very top of the meter, in red. What do you do?",
              replies: [
                "Leave it. Louder is better",
                "Lower the input level and record the line again",
                "Fix it later in editing",
              ],
              right: 1,
              why: "A clipped recording cannot be repaired. Turn the level down and record again with peaks in the safe zone.",
            },
            {
              do: "Cut a false start from the waveform",
              see: "Kofi shows you the waveform. You cut at the pause before the second try and slide the rest up, then lay a little room tone under the join. It sounds like one smooth take.",
            },
          ],
          record: "In your own words: what are the three things you would do before recording an interview?",
          after: "Clean tape makes everything after it easier. Most audio problems are born at the microphone, not on the editing desk.",
        },
      },
      {
        say: "Now the script. Writing for the ear is different. A listener cannot go back, so use short sentences, simple words and one idea at a time.",
        board: {
          title: "Writing for the ear",
          lines: [
            "Read it aloud as you write: if you stumble, rewrite",
            "Short sentences, contractions, active verbs",
            "Name first, then the quote: “Mayor Lee said…”",
            "Say a number once, and round it: “about 400”",
            "End the piece; do not just stop",
          ],
        },
      },
      { say: "Attribution goes first in audio, because the listener has to know who is speaking before the voice changes. “Lee says the rate is fair.”" },
      {
        say: "A reported piece alternates your narration with clips of other people: a scene, a voice, you, a voice. Clips carry the emotion. You carry the thread.",
        board: {
          title: "A short audio piece",
          lines: [
            "Open with sound or a voice, not with “Today we look at…”",
            "Narration sets up each clip, then gets out of its way",
            "Keep a clip to 10 to 20 seconds: the best one, not the longest",
            "Pace: about 150 spoken words a minute is a common target",
          ],
        },
      },
      {
        solve: {
          title: "How many words of narration?",
          prompt: "A radio piece runs 3 minutes. It has 75 seconds of interview clips and a 15-second ambient opening with no talking. You read the rest at 150 words per minute. How many words is your script?",
          answer: 225,
          unit: "words",
          hints: [
            "Subtract the clips and the opening from the full length: 180 − 75 − 15 seconds.",
            "That leaves 90 seconds, or 1.5 minutes. Multiply by 150 words a minute.",
          ],
          solution: "3 minutes = 180 seconds. 180 − 75 − 15 = 90 seconds of narration, which is 1.5 minutes. 1.5 × 150 = 225 words.",
          after: "225 words is about one page. That is how little narration a good three-minute piece needs. The voices do the rest.",
        },
      },
      { say: "Editing is cutting and shaping. You cut breaths that distract, false starts, repeated words. Kofi's rule is mine too: never cut the meaning." },
      { say: "Don't join two parts of an answer so the speaker seems to say something else. A shortened clip should still be what the speaker meant." },
      {
        check: {
          ask: "In a clip, a farmer says: “I was wrong about the drought, and I sold too early.” You cut the first part. Why is that a problem?",
          replies: [
            "It makes the clip shorter and harder to follow",
            "It changes what he said and what he meant, and it may mislead",
            "There is no problem. Shorter is always better",
          ],
          right: 1,
          why: "Cutting out “I was wrong” changes the meaning of what is left. Trim breaths and repeats, but never the part that makes the meaning.",
        },
      },
      { say: "One last habit: say so when an edit matters, such as a big cut, and keep the raw tape in case anyone asks what was really said." },
      {
        explain: {
          ask: "In your own words: what is the difference between editing for clarity and editing that changes the meaning?",
          look: ["breath", "meaning", "cut", "misleading"],
          model: "Clarity editing removes breaths, false starts and repeats while the speaker's meaning stays the same. Changing the meaning means cutting or joining words so the speaker seems to say something they did not. That misleads the listener.",
        },
      },
      { pause: PAUSE },
      { say: "Good audio is a promise: this is what was said, in the room, as it was. Keep that promise and people will trust your voice." },
    ],
    recap: [
      "Record in a quiet, soft room, a hand's width from the mic with a pop filter, wearing headphones.",
      "Keep peaks around −12 to −6 dB, never at 0 dB, since clipping cannot be fixed. Record room tone.",
      "Write for the ear: short sentences, attribution first, clips of 10 to 20 seconds, about 150 words a minute.",
      "Edit for clarity, never for meaning. Keep the raw tape and say so when an edit matters.",
    ],
    words: [
      { term: "clipping", means: "harsh distortion when a recording is too loud for the system's ceiling" },
      { term: "room tone", means: "thirty seconds of a room's own sound, used to fill gaps between cuts" },
      { term: "plosive", means: "a burst of air on P and B sounds that thumps on a microphone" },
      { term: "clip", means: "a short piece of recorded speech or sound used in a story" },
      { term: "ambient sound", means: "the natural sound of a place, such as a market or a stream" },
      { term: "waveform", means: "the picture of recorded sound on an editing screen" },
      { term: "tape", means: "raw recorded audio, still called tape from the radio days" },
    ],
    homework: {
      deed: "Record and cut a 60-second audio interview",
      how: "Ask a friend one question and record the answer on your phone's voice memo app in a quiet room, a hand's width away. Record 30 seconds of room tone. Trim false starts and write a two-sentence intro with attribution first. 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "jour301-3",
    title: "Photo and video basics",
    minutes: 13,
    goals: [
      "Frame a news photo and light it so the subject can be seen",
      "Shoot a short video as a sequence of shots",
      "Write a caption and keep photo and video honest",
    ],
    steps: [
      {
        say: "Words say what happened. A photograph shows the person it happened to. Today you learn the basics of both, with the phone already in your pocket.",
        board: {
          title: "JOUR 301 · Lesson 3: Photo and video",
          lines: [
            "A good news photo: a person, doing something",
            "Light on the subject, close, steady",
            "Video is a sequence: wide, medium, close",
            "Captions, accuracy and consent",
          ],
        },
      },
      { say: "You do not need a fancy camera. You need to see clearly, to be close, and to know what the picture is for. Start there." },
      {
        say: "A news photo shows someone doing something, not a lineup of people smiling at the lens. The action tells the story.",
        board: {
          title: "Composing a news photo",
          lines: [
            "Get close: fill the frame with the subject",
            "Shoot action, not poses",
            "Rule of thirds: put the subject off center",
            "Check the edges: no pole growing from a head",
            "Take many frames and pick the best",
          ],
        },
      },
      { say: "The rule of thirds is a grid of three rows and three columns. Put eyes or the main action where the lines cross, and the picture feels alive." },
      {
        say: "Light matters more than the camera. Put the light on your subject's face. A window behind her turns her into a dark shape.",
        board: {
          title: "Light and steadiness",
          lines: [
            "Light should fall on the face, from the side or front",
            "Never shoot into a bright window or the sun behind",
            "Wipe the phone lens before you start",
            "Hold steady: elbows in, or brace on something",
            "Tap the screen to focus on the eyes",
          ],
        },
      },
      {
        check: {
          ask: "You photograph a baker standing in front of a bright window. Her face is almost black. What is the best fix?",
          replies: [
            "Brighten the photo later on the computer",
            "Move so the light falls on her face, or turn her toward it",
            "Take the picture from farther back",
          ],
          right: 1,
          why: "The problem is where the light is. Fix it before you shoot, by moving yourself or her. Brightening a dark face afterward adds noise and loses detail.",
        },
      },
      {
        lab: {
          title: "Framing and shooting a sequence",
          at: 0,
          intro: "Come over to the demonstration table. I have one scene from a farmers market shot three ways, and a short video clip to review.",
          steps: [
            {
              do: "Look at the three frames",
              see: "Wide: the whole market, small figures. Medium: a baker handing a loaf to a customer, other stalls behind. Close: the baker's floured hands holding the loaf.",
            },
            {
              do: "Pick the one for a story about the market reopening",
              ask: "Which frame best opens a story on the market reopening after a flood?",
              replies: [
                "The medium: two people in an exchange, with the market behind",
                "The wide frame taken before anyone arrived",
                "A close-up of the cash box",
              ],
              right: 0,
              why: "It has two people, an action and a place. The market is the setting, the exchange is the story. The wide frame has no one in it.",
            },
            {
              do: "Watch the three-shot video sequence",
              see: "A wide of the market street, then a medium of the baker at her stall, then a close on her hands making change. Each shot is held for about ten seconds. Together they tell it in order.",
            },
            {
              do: "Play the clip with the sound off",
              ask: "Many people watch news video with the sound off. What helps most?",
              replies: [
                "Text captions on the words people say",
                "A louder music track",
                "A faster edit",
              ],
              right: 0,
              why: "On mute, spoken words vanish. Captions keep your interview alive and help viewers who are deaf or hard of hearing.",
            },
            {
              do: "Check the orientation",
              see: "The clip is vertical and the feed it is for is vertical. Shot in landscape for a vertical feed, it would show as a thin strip with black bars above and below. Decide the destination before you shoot.",
            },
          ],
          record: "In your own words: why shoot a wide, a medium and a close of the same scene?",
          after: "A sequence gives an editor choices and a viewer a path through the scene. Hold each shot, and do not zoom while rolling.",
        },
      },
      { say: "Video is a sequence of shots, and each one does a job. The wide places you, the medium shows who, and the close shows what matters." },
      { say: "Hold each shot for about ten seconds, even if it feels long. Editors can cut a long shot short, but they cannot make a short one longer." },
      { say: "Sound counts. Get a clean interview voice, close to the speaker, with no wind in the mic. Bad sound ruins good pictures." },
      {
        say: "Now the caption. A good caption tells a person who has not read the story who is in the picture, what is happening and why it matters.",
        board: {
          title: "Writing a caption",
          lines: [
            "First sentence: present tense, who and what is shown",
            "Identify people by full name; left to right if several",
            "Second sentence: context, where and when, past tense",
            "Spell every name right: ask the person",
            "Describe only what the picture shows; never guess at feelings",
          ],
        },
      },
      {
        code: {
          title: "Caption the market photo",
          kind: "write",
          prompt: "Photo: Rosa Delgado, 34, owner of Delgado's Bakery, hands a loaf to customer Tom Reyes, 71, at the Saturday farmers market. The market reopened after a flood damaged downtown. Write a two-sentence caption: present tense first, then the context.",
          starter: "A nice picture of a baker at the market.",
          tests: [
            { name: "Two sentences", sentences: [2, 2] },
            { name: "20 to 60 words", words: [20, 60] },
            { name: "Names Rosa Delgado and Tom Reyes", uses: "Rosa Delgado[\\s\\S]*Tom Reyes|Tom Reyes[\\s\\S]*Rosa Delgado" },
            { name: "Gives both ages", uses: "\\b34\\b[\\s\\S]*\\b71\\b|\\b71\\b[\\s\\S]*\\b34\\b" },
            { name: "First sentence is present tense (hands, gives or passes)", uses: "\\b(hands|gives|passes|hand|give|pass)\\b", flags: "i" },
            { name: "Second sentence gives the context: the flood", uses: "\\bflood", flags: "i" },
            { name: "No empty praise", lacks: "\\b(nice|beautiful|lovely|great)\\b", flags: "i" },
          ],
          hints: [
            "Sentence one: who is doing what, in the present tense, with names and ages.",
            "Sentence two: the context, in the past tense: the market reopened after the flood.",
          ],
          solution: "Rosa Delgado, 34, owner of Delgado's Bakery, hands a loaf to customer Tom Reyes, 71, at the Saturday farmers market. The market reopened after a flood damaged downtown.",
          review: "The caption should name both people with ages, describe what the photo shows in present tense, and give context in past tense. No opinion words.",
          after: "That caption stands on its own, even to someone who never reads the story.",
        },
      },
      {
        say: "Honesty is the same in pictures as in words. Never stage a scene, and never change what a photo shows. Basic fixes to brightness and a crop are fine.",
        board: {
          title: "Honest pictures",
          lines: [
            "Do not stage, pose as news, or ask people to re-do an event",
            "Do not add, remove or move anything in the frame",
            "Crop and adjust light only to show what was there",
            "In public you may usually shoot; take extra care with children",
            "Follow your newsroom's policy and the NPPA's code of ethics",
          ],
        },
      },
      { say: "In the U.S., you can generally photograph in a public place. On private property, ask. For minors, follow newsroom rules, and ask a parent if unsure." },
      {
        check: {
          ask: "A cloud is blocking the sun, and the shot of the vote is dull. A colleague offers to paint in a blue sky. What do you say?",
          replies: [
            "Go ahead, as long as it looks good",
            "Only if you tell nobody",
            "No. Adding or changing what is in a news photo is wrong",
          ],
          right: 2,
          why: "A news photo is a record. Changing its contents misleads viewers, even for a pretty effect. Adjust light and crop only.",
        },
      },
      {
        explain: {
          ask: "In your own words: what is the difference between fixing a photo and altering it?",
          look: ["crop", "light", "record", "misleading"],
          model: "Fixing means a crop or a light adjustment that shows what was really there. Altering means adding, removing or moving things, which makes the picture a false record and misleads viewers.",
        },
      },
      { pause: PAUSE },
      { say: "A picture that is clear, close and honest earns a second look. Do those three, and the rest is practice." },
    ],
    recap: [
      "A news photo shows a person doing something, close and in good light. Use the rule of thirds and check the edges.",
      "Video is a sequence: wide, medium and close, each held about ten seconds, with clean sound and captions for mute viewers.",
      "A caption is two sentences: who and what in present tense, then context in past tense, with names spelled right.",
      "Do not stage, alter or mislead. Basic crop and light only. Ask first on private property and for minors.",
    ],
    words: [
      { term: "rule of thirds", means: "a grid of three by three; subjects placed on its lines or crossings look balanced" },
      { term: "wide shot", means: "a view of the whole scene that shows where the action is" },
      { term: "medium shot", means: "a view of a person or two, from the waist up" },
      { term: "close-up", means: "a tight view of a face or detail" },
      { term: "caption", means: "the words that tell who and what is in a picture" },
      { term: "b-roll", means: "extra video of the scene used to cover cuts and add context" },
      { term: "staging", means: "arranging or recreating a scene for the camera, which is not allowed in news" },
    ],
    homework: {
      deed: "Shoot a three-shot sequence and a caption of a local scene",
      how: "Go to a place near you with people at work, like a bakery or a field. Take a wide, medium and close photo, light on the faces. Pick the best and write a two-sentence caption with real names (ask for them). Then film ten seconds of each as video. 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "jour301-4",
    title: "Audience, social media and newsletters",
    minutes: 13,
    goals: [
      "Plan who a story is for and where to reach them",
      "Write a post that fits a platform without distorting the story",
      "Build a newsletter and read basic audience numbers",
    ],
    steps: [
      {
        say: "A story nobody sees did not help anyone. So the last piece is reach: who is this for, where are they, and how do I get it to them honestly?",
        board: {
          title: "JOUR 301 · Lesson 4: Reaching an audience",
          lines: [
            "Start with a person, not a platform",
            "Social media is a way to find readers",
            "A newsletter is a way to keep them",
            "Numbers tell you what happened",
          ],
        },
      },
      { say: "An audience is not everybody. It is specific people who need this story: parents at a school, drivers on one street, tenants in one building." },
      {
        say: "Ask three questions before you publish. Who needs this? Where do they already spend time? What do I want them to do?",
        board: {
          title: "An audience plan",
          lines: [
            "Who: name the reader, in one sentence",
            "Where: the places they already look",
            "What: read it, share it, sign up, act",
            "When: the hour and day they are free",
          ],
        },
      },
      { say: "A story on a new bus route needs to reach riders at the stop, on a community group page and in a text from the transit agency. Think of it as a route." },
      {
        say: "Each platform has its own habits. A post should fit it, and it should be true to the story. Do not write bait, and do not leave out the key fact.",
        board: {
          title: "Posting for a platform",
          lines: [
            "Lead with the news or the human detail, in one or two lines",
            "One clear photo or short video, with captions",
            "A link, so people can get the whole story",
            "Say what it is. Do not tease or exaggerate",
            "Answer questions and corrections in public",
          ],
        },
      },
      { say: "Social media is rented space. The rules and the feed can change overnight. Never treat a following there as a list of people you own." },
      {
        check: {
          ask: "A post says “The city's secret plan will shock you.” The story is a routine parking increase. What is wrong?",
          replies: [
            "Nothing. It will get clicks, and clicks are what count",
            "It promises more than the story delivers, which costs trust",
            "It is too long for a platform",
          ],
          right: 1,
          why: "A post that overpromises gets a click and then disappointment. Readers learn not to trust you. State the news and let it earn the click.",
        },
      },
      { say: "That is why many newsrooms build a newsletter. Email goes straight to a person who chose to hear from you. You own the list, and no feed can take it." },
      {
        say: "A good newsletter is consistent, brief and useful. It has a subject line that says what is inside, one main story and a few links.",
        board: {
          title: "A newsletter that people open",
          lines: [
            "Same day and time each send: a habit for readers",
            "Subject line short and specific; phones cut it off",
            "One main idea, then two or three links",
            "A real person's voice, signed",
            "In the U.S.: a working unsubscribe link and a mailing address",
          ],
        },
      },
      { say: "In the U.S., the CAN-SPAM law requires a working unsubscribe link and your mailing address in commercial email. Many outlets follow it as a standard." },
      {
        say: "Then watch the numbers, but keep them in their place. They show what people did. They do not show if the story mattered.",
        board: {
          title: "Reading audience numbers",
          lines: [
            "Pageviews: how many times the page loaded",
            "Unique visitors: roughly how many different people",
            "Engaged time: how long they stayed",
            "Referrers: where they came from (search, social, email)",
            "Click rate = clicks ÷ emails delivered",
          ],
        },
      },
      { say: "Pageviews are cheap. A thousand visits that last five seconds say less than a hundred who read to the end. Look at how long, and where they came from." },
      { say: "Since 2021 some email apps preload messages, which inflates open rates. So many newsletter editors trust clicks more than opens." },
      {
        check: {
          ask: "Which subject line will work best in a phone inbox that cuts off after about 40 characters?",
          replies: [
            "Our weekly roundup of everything happening around town this week",
            "Parking to cost $4 an hour in March",
            "NEWS!!! READ NOW!!!",
          ],
          right: 1,
          why: "The news comes first and fits before the cut. The first buries what matters past the cutoff, and the third is noise readers learn to ignore.",
        },
      },
      {
        solve: {
          title: "Newsletter click rate",
          prompt: "A newsletter was delivered to 4,000 subscribers. 1,600 opened it, and 240 clicked a link. What percent of delivered emails got a click?",
          answer: 6,
          unit: "percent",
          accept: ["6%", "6.0", "6.0%"],
          hints: [
            "The click rate uses delivered emails, not opens. Divide clicks by delivered.",
            "240 ÷ 4,000 = 0.06. Turn it into a percent.",
          ],
          solution: "Click rate = clicks ÷ delivered = 240 ÷ 4,000 = 0.06, which is 6%. The open rate was 1,600 ÷ 4,000 = 40%, and 240 of the 1,600 openers (15%) clicked.",
          after: "Same list, three numbers, three different stories. Always say which one you mean.",
        },
      },
      {
        lab: {
          title: "Reading a story's traffic",
          at: 2,
          intro: "Come over to the data wall. Elise has pinned a week of traffic for one story. Let's see what it can tell us, and what it cannot.",
          steps: [
            {
              do: "Read the sources chart",
              see: "The story had 12,000 pageviews. By source: 7,000 from a social post that was widely shared, 3,000 from search, 1,200 from the newsletter, 800 typed straight in.",
            },
            {
              do: "Compare how long people stayed",
              see: "Average time on the page: social visitors, 25 seconds. Search visitors, 2 minutes. Newsletter readers, 3 minutes.",
            },
            {
              do: "Pick the most engaged audience",
              ask: "Which audience was the most engaged with the story?",
              replies: [
                "Social, because it brought the most visits",
                "Newsletter readers, who stayed longest",
                "They are the same, since they all loaded the page",
              ],
              right: 1,
              why: "Visits are not reading. The newsletter brought fewer visitors, but they stayed longest. Reach and engagement are different numbers.",
            },
            {
              do: "Plan next week",
              ask: "You have one hour. What best uses it, given these numbers?",
              replies: [
                "Pay for more social posts since they got the most pageviews",
                "Grow the newsletter list, and keep the social post honest",
                "Delete the story, since 25 seconds is too short",
              ],
              right: 1,
              why: "People who read in depth come through search and email. You can build both. Keep social as a front door, not a goal.",
            },
          ],
          record: "In your own words: what would you want to know besides pageviews to say a story did its job?",
          after: "Numbers are a question, not a verdict. Elise and I both say the same thing: then you call someone and ask.",
        },
      },
      {
        code: {
          title: "A subject line and a post",
          kind: "write",
          prompt: "Facts: the council voted 5–2 to raise downtown parking to $4 an hour in March. Write a newsletter subject line (10 to 50 characters) on its own line, a blank line, then a social post of one or two sentences. No bait.",
          starter: "You won't believe this city news\n\nClick here.",
          tests: [
            { name: "Subject line alone on the first line, 10 to 50 characters", uses: "^[^\\n]{10,50}\\n\\s*\\n" },
            { name: "Two paragraphs: the subject line and the post", paragraphs: [2, 2] },
            { name: "Mentions parking in both", count: "parking", min: 2, flags: "i" },
            { name: "Gives the price", uses: "\\$4" },
            { name: "Gives the month", uses: "March" },
            { name: "No bait or click here", lacks: "believe|shock|secret|click here", flags: "i" },
            { name: "The whole thing is 20 to 60 words", words: [20, 60] },
          ],
          hints: [
            "Subject: the news in a few words, like “Parking will cost $4 an hour in March.”",
            "Post: add the vote and a pointer to the story, such as “Here is what changes.”",
          ],
          solution: "Parking will cost $4 an hour in March\n\nDowntown parking goes to $4 an hour in March after a 5–2 council vote. Here is what changes and who objected.",
          review: "The subject line should be short and specific. The post should give the key facts and not tease. Both should say what the story is about.",
          after: "Now both promise only what the story delivers. That is how you earn the next open.",
        },
      },
      {
        note: {
          prompt: "Write down who one of your own stories is for, and the three places that person already looks.",
          example: "Story: a bus route change. For: riders at the Elm Street stop. Places: the stop itself, the neighborhood Facebook group, the transit agency's text alerts.",
        },
      },
      { pause: PAUSE },
      { say: "A story has three jobs: be true, be clear, and find the person who needs it. You now have tools for all three." },
    ],
    recap: [
      "Plan an audience: who needs the story, where they already look, and what you want them to do.",
      "Post for the platform but keep it true: the news first, a clear picture, a link, no bait.",
      "A newsletter gives you a list you own: same time each send, a specific short subject, a signed voice, an unsubscribe link (CAN-SPAM, U.S.).",
      "Read pageviews, unique visitors, engaged time and sources together. Click rate is clicks divided by emails delivered.",
    ],
    words: [
      { term: "audience", means: "the specific people a story is for" },
      { term: "pageview", means: "one load of a web page; not the same as one reader" },
      { term: "engaged time", means: "how long a reader actually spends on a page" },
      { term: "referrer", means: "the place a visitor came from, such as search or social media" },
      { term: "click rate", means: "clicks divided by emails delivered, as a percent" },
      { term: "subject line", means: "the line that shows in an inbox before an email is opened" },
      { term: "unsubscribe link", means: "a link letting a reader stop an email list; required in U.S. commercial email" },
    ],
    homework: {
      deed: "Plan the reach of one story: audience, post and subject line",
      how: "Pick a story you wrote or a local one. Write one sentence naming its audience and three places they look. Draft a post with no bait and a newsletter subject line under 50 characters. Show them to one person from that audience and ask if they'd click. 20 minutes.",
    },
  },
];

export const EXAM = [
  {
    ask: "Which web headline is best?",
    replies: [
      "A big day at city hall",
      "Why this vote matters more than you think",
      "Council approves new school budget",
      "Council approves $48 million school budget, raising taxes 2%",
    ],
    right: 3,
    why: "It has a verb, the actor and numbers, with the key words first. The others are vague or tease the reader.",
  },
  {
    ask: "A phone reader loads your story. What helps her find what she needs?",
    replies: [
      "One long block of text so nothing is missed",
      "A joke in the first sentence",
      "Short paragraphs, plain subheads and the news in the first paragraph",
      "The background in the first paragraph",
    ],
    right: 2,
    why: "A scanner on a small screen needs the news early and signposts to jump to. Walls of text and buried news send her away.",
  },
  {
    ask: "Which link text is best for a screen reader's list of links?",
    replies: [
      "Click here",
      "The city's full budget report",
      "Here",
      "More",
    ],
    right: 1,
    why: "A screen reader can read links as a list, so each should say where it goes. “Click here” says nothing out of context.",
  },
  {
    ask: "In an interview recording, your meter shows peaks hitting 0 dB. What now?",
    replies: [
      "Lower the input level and record again",
      "Carry on and clean it up later",
      "Raise the volume for the listener",
      "Add a pop filter",
    ],
    right: 0,
    why: "Clipping happens at the recording and cannot be repaired. A pop filter stops plosives, a different problem.",
  },
  {
    ask: "You have a 4-minute piece with 100 seconds of clips and no other sound. At 150 words a minute, how long is the script?",
    replies: [
      "200 words",
      "600 words",
      "350 words",
      "350 seconds",
    ],
    right: 2,
    why: "240 − 100 = 140 seconds of narration, which is 2⅓ minutes. 140 ÷ 60 × 150 = 350 words.",
  },
  {
    ask: "Which is true of editing an interview clip for radio?",
    replies: [
      "It is fine to cut a “not” if it makes the clip shorter",
      "Remove breaths and false starts, but keep what the speaker meant",
      "Rearrange answers so the best line comes first, whatever was asked",
      "Never cut anything",
    ],
    right: 1,
    why: "Clarity edits keep the meaning. Cutting “not” or reordering to change the sense would mislead the listener.",
  },
  {
    ask: "A photo of a mayor shows her face in shadow against a bright window. What do you do next time?",
    replies: [
      "Shoot from farther away",
      "Paint in a lighter face afterward",
      "Move so the light falls on her face",
      "Use a bigger camera",
    ],
    right: 2,
    why: "Light has to be right at the moment you shoot. Fixing a dark face later loses detail, and heavy editing may alter the record.",
  },
  {
    ask: "Which is a good first sentence of a caption?",
    replies: [
      "A beautiful afternoon at the market",
      "The market was good",
      "Smiling people enjoy a day out",
      "Rosa Delgado, 34, hands a loaf to Tom Reyes, 71, at the farmers market",
    ],
    right: 3,
    why: "It names who is shown and what they are doing, in present tense, with no opinion words.",
  },
  {
    ask: "A video clip will go on a phone feed where many viewers have the sound off. What should you add?",
    replies: [
      "Captions for the spoken words",
      "A longer intro",
      "Louder sound",
      "A wider shot",
    ],
    right: 0,
    why: "Captions keep spoken words alive on mute and help people who are deaf or hard of hearing.",
  },
  {
    ask: "A newsletter went to 5,000 subscribers. 300 clicked a link. What is its click rate?",
    replies: [
      "60%",
      "6%",
      "1.7%",
      "16.7%",
    ],
    right: 1,
    why: "Click rate is clicks divided by emails delivered: 300 ÷ 5,000 = 0.06, or 6%. Dividing the other way gives a meaningless number.",
  },
];
