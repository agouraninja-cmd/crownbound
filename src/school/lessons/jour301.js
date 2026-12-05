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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "jour301-5",
    title: "Practice: from a press release to a web story",
    minutes: 13,
    goals: [
      "Find the news in a dense release and put it first",
      "Attribute a claim instead of printing it as fact",
      "Check dates, numbers and details before they go online",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the tools. This unit is practice, on real, messy material. We start with a press release.",
        board: {
          title: "JOUR 301 · Lesson 5: Release to web story",
          lines: [
            "A release is written for the sender, not the reader",
            "Find who is affected, and what changes for them",
            "Put the news first and attribute the claims",
            "Check every date and number",
          ],
        },
      },
      { say: "Today's case: the city's Public Works office sends a release on repaving Maple Avenue. It runs 640 words, with the news in paragraph four." },
      {
        say: "Ask four questions of any release. Who is affected? What changes for them? When does it start and end? What should they do?",
        board: {
          title: "Finding the news",
          lines: [
            "Who is affected: drivers, riders, neighbors?",
            "What changes: a closed lane, a new fee, a new rule?",
            "When: the start date and the end date",
            "What should they do: a detour, a form, a phone number?",
          ],
        },
      },
      { say: "Here: drivers and bus riders; one lane closes; June 3 through June 21; use the Oak Street detour. That is your first paragraph." },
      {
        say: "Everything else gets ranked. The cost, the state grant and the contractor matter, but they come after what the reader must know today.",
        board: {
          title: "Ranking the facts",
          lines: [
            "First: one lane closed on Maple Avenue, June 3 to June 21",
            "Next: the Oak Street detour and the bus 12 reroute",
            "Later: $1.2 million cost, state grant, contractor",
            "Cut: “is pleased to announce the commencement of”",
          ],
        },
      },
      {
        check: {
          ask: "The release has many facts. Which belongs in your first paragraph for drivers?",
          replies: [
            "Maple Avenue loses a lane from June 3 to June 21, with a detour on Oak Street",
            "The $1.2 million cost and the state grant that pays for it",
            "The contractor's name and its history of road projects",
          ],
          right: 0,
          why: "Drivers need to know what changes for them and when. Cost and contractor are real facts, but they go lower in the story.",
        },
      },
      {
        say: "Three habits catch most of the trouble in a release story. Here they are on the board, and then we'll take them one at a time.",
        board: {
          title: "Three mistakes to catch",
          lines: [
            "Copying the sender's voice and its self-praise",
            "Printing a claim or an opinion as fact",
            "Trusting a date, name or number without a check",
          ],
        },
      },
      { say: "Mistake one: copying the sender's voice. “Pleased to announce” is the city talking about itself. Say what is happening in plain words." },
      { say: "Mistake two: printing a claim as fact. “Dramatically improve safety” is the city's opinion. Write “the city says,” and ask for evidence." },
      {
        check: {
          ask: "The release says the project “will cut crashes in half.” What do you write?",
          replies: [
            "The project will cut crashes in half",
            "The city says it will cut crashes in half. Ask for the data behind that",
            "Leave out safety altogether",
          ],
          right: 1,
          why: "Attribute a claim to its source and look for proof. Printing it as fact makes you the city's megaphone. Cutting it loses what readers want to know.",
        },
      },
      { say: "Third mistake: trusting the details. Dates, street names and numbers get copied wrong all the time. Check them against the source, and a calendar." },
      {
        lab: {
          title: "Release in, story out",
          at: 0,
          intro: "Come over to the demonstration table. I have the Maple Avenue release laid out beside a blank phone screen. Let's turn one into the other.",
          steps: [
            {
              do: "Read the release's opening paragraph",
              see: "It begins: “The Department of Public Works is pleased to announce the commencement of a resurfacing initiative on Maple Avenue.” The closed lane, the dates and the detour do not appear until paragraph four.",
            },
            {
              do: "Mark the facts a driver needs",
              ask: "Which set of facts belongs in the headline and first paragraph?",
              replies: [
                "The grant, the contractor and the cost",
                "Which lane closes, where, from when to when, and the detour",
                "The department's history of road projects",
              ],
              right: 1,
              why: "A driver needs what changes, where, when and what to do about it. The rest can follow lower down.",
            },
            {
              do: "Read the director's quote",
              see: "A quote says: “This project will dramatically improve safety for everyone.” No numbers come with it. It is an opinion from the person in charge of the project.",
            },
            {
              do: "Decide how to handle the quote",
              ask: "What is the best way to handle the safety claim?",
              replies: [
                "Print it as fact, in your own voice",
                "Attribute it to the director, and ask what evidence supports it",
                "Cut every quote from the story",
              ],
              right: 1,
              why: "A quote is fine when it is attributed and when you test it. You report what she said, and what you could and could not confirm.",
            },
            {
              do: "Check the bus detail",
              see: "Paragraph six says bus 12 will be rerouted but gives no stops. The transit agency's own page lists them. You link that page, because riders need it and the release does not give it.",
            },
          ],
          record: "In your own words: what three things did you change when you turned the release into a story?",
          after: "Notice that you did not invent anything. You ranked, attributed and checked. That is the whole job.",
        },
      },
      { say: "How long should a web story be? Often 300 to 400 words for something like this. Length follows what the reader needs, not what the sender sent." },
      {
        solve: {
          title: "How much did you cut?",
          prompt: "The release is 640 words. Your web story runs 384 words. What percent of the release's length did you cut?",
          answer: 40,
          unit: "percent",
          accept: ["40%", "40.0", "40.0%"],
          hints: [
            "Subtract first: 640 − 384 words cut.",
            "Then divide by the original length: 256 ÷ 640.",
          ],
          solution: "640 − 384 = 256 words cut. 256 ÷ 640 = 0.4, which is 40%. You kept 60% of the length, and all of what a driver needs.",
          after: "Cutting 40% is typical. A web story is shorter than its release, because it keeps only what the reader needs.",
        },
      },
      { say: "Now write the top of the story yourself. Use only the facts on the page, and keep the city's own wording out of it." },
      {
        code: {
          title: "Write the headline and first paragraph",
          kind: "write",
          prompt: "Facts: Maple Avenue, between 3rd and 9th streets, will have one lane closed from June 3 through June 21 while crews repave it. Drivers should use the Oak Street detour. Write a headline on its own line (20 to 70 characters), a blank line, then a first paragraph of two sentences.",
          starter: "Public Works pleased to announce a project\n\nThe city announces the commencement of a resurfacing initiative.",
          tests: [
            { name: "Headline on its own line, 20 to 70 characters", uses: "^[^\\n]{20,70}\\n\\s*\\n" },
            { name: "Two paragraphs: the headline, then the first paragraph", paragraphs: [2, 2] },
            { name: "Names Maple Avenue", uses: "Maple Avenue", flags: "i" },
            { name: "Gives both dates", uses: "June 3[\\s\\S]*21" },
            { name: "Says one lane", uses: "one lane|single lane|one-lane", flags: "i" },
            { name: "Mentions the Oak Street detour", uses: "Oak Street", flags: "i" },
            { name: "No release language", lacks: "pleased|announce|commence|initiative", flags: "i" },
            { name: "30 to 70 words in all", words: [30, 70] },
          ],
          hints: [
            "Headline: the street, the change and the dates, like “Maple Avenue down to one lane June 3 to June 21.”",
            "Paragraph: sentence one is the closure, where and when. Sentence two is what drivers should do.",
          ],
          solution: "Maple Avenue down to one lane June 3 to June 21\n\nOne lane of Maple Avenue between 3rd and 9th streets will be closed from June 3 through June 21 while crews repave it. Drivers should use the Oak Street detour.",
          review: "The headline should name the street, the change and the dates. The paragraph should give the closure, the dates and the detour in plain words, with none of the city's own wording.",
          after: "A driver now knows everything she needs from the headline and the first lines. The grant can wait.",
        },
      },
      {
        explain: {
          ask: "In your own words: what do you do to a press release before you publish from it?",
          look: ["facts", "attribute", "check", "reader"],
          model: "Find the facts the reader needs and put them first in plain words. Attribute claims and opinions to the sender. Check dates, names and numbers against a second source, and ask what the reader should do.",
        },
      },
      { pause: PAUSE },
      { say: "Keep the release and your rewrite together in one folder. If anyone asks what you changed, you can show them." },
      { say: "Remember: a release is a starting point. Your story is for the reader, not for the sender." },
    ],
    recap: [
      "Ask who is affected, what changes, when, and what the reader should do. Put those answers first.",
      "Rank the rest: cost, history and credit go lower. Cut the sender's own wording.",
      "Attribute claims and opinions to the source. Look for the evidence behind them.",
      "Check dates, names, numbers and links before you publish.",
    ],
    words: [
      { term: "press release", means: "a statement sent to reporters by an agency or company; it is the sender's view" },
      { term: "attribution", means: "naming who said or claimed something" },
      { term: "detour", means: "a route around a closed road" },
      { term: "second source", means: "another independent person or record that confirms a fact" },
      { term: "jargon", means: "insider words that outsiders do not understand" },
    ],
    homework: {
      deed: "Rewrite a real press release as a phone-ready web story",
      how: "1. Find a release on your city's, school's or local company's news page. 2. Underline who is affected, what changes and when. 3. Write a headline under 70 characters and a two-sentence first paragraph. 4. Add two plain subheads and one attributed claim. 5. Email or call the contact on the release with one question, and note the answer. 6. Save the release and your rewrite together. 35 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "jour301-6",
    title: "Practice: logging tape and cutting a clip",
    minutes: 14,
    goals: [
      "Log raw tape and choose the best moments",
      "Cut an answer cleanly without changing what it means",
      "Match voices so a listener never reaches for the volume",
    ],
    steps: [
      {
        say: "Back in my home territory. You know how to record cleanly. Today you work with real tape: long, messy and full of choices.",
        board: {
          title: "JOUR 301 · Lesson 6: Tape and cuts",
          lines: [
            "Log the tape before you cut anything",
            "Pick the clip that shows, not tells",
            "Cut stumbles, keep meaning",
            "Match the levels of every voice",
          ],
        },
      },
      { say: "A twenty-minute interview might give you forty seconds of use. Most of your work is listening and choosing." },
      {
        say: "Log your tape first. Listen once through without cutting, and write down the time of each strong moment, called the timecode.",
        board: {
          title: "Logging tape",
          lines: [
            "Listen once through, hands off the editor",
            "Write the time of each strong moment",
            "Mark three candidates, then keep only the best",
            "Note any claim you will need to check",
            "Keep the log with the raw file",
          ],
        },
      },
      { say: "A log line reads: 02:14, “the water came up to the second step.” Another: 06:40, “we sold nothing for nine days.” Now you can find them again." },
      { say: "Pick clips that show, not tell. “The water came up to the second step” puts a listener on the porch. “It was terrible” does not." },
      {
        check: {
          ask: "Which line from the tape makes the strongest clip?",
          replies: [
            "It was a really difficult time for everyone",
            "The water came up to the second step, and the cat sat on the top one",
            "We just want to thank everybody who helped",
          ],
          right: 1,
          why: "It is concrete and visual, and it is a person's own detail. The others are general and could be about anything.",
        },
      },
      {
        say: "Now cut the clip. Remove the stumbles and the long gaps. Keep the short pauses, because they are how a person sounds when she thinks.",
        board: {
          title: "Cleaning a cut",
          lines: [
            "Cut false starts, ums and coughs",
            "Shorten long gaps. Do not remove every pause",
            "Lay room tone under each join",
            "Never cut a “not” or a “but not this year”",
            "Listen to every join without looking",
          ],
        },
      },
      {
        say: "Three mistakes show up again and again in student cuts. Here they are, and then we'll take each one.",
        board: {
          title: "Three mistakes in a cut",
          lines: [
            "Removing every pause until the voice sounds like a machine",
            "Talking over the guest, so neither voice can be used",
            "Letting levels jump between voices",
          ],
        },
      },
      { say: "Mistake one: taking out every breath and pause. The speaker then sounds like a machine. Leave enough room that she sounds like herself." },
      { say: "Mistake two: your own voice over the guest's. Nod instead of saying “mm-hm,” and stay quiet until the answer is over, so each voice can be used alone." },
      { say: "Mistake three: levels that jump. If your narration is quiet and the guest is loud, a listener grabs the volume knob. Match them." },
      {
        check: {
          ask: "Your narration is clearly quieter than the guest's clip. What do you do?",
          replies: [
            "Raise the narration, or lower the clip, so both voices sit at a similar level",
            "Leave it. The guest matters more",
            "Turn everything up until the meter is at 0 dB",
          ],
          right: 0,
          why: "A listener should never need the volume knob. Match voices without clipping: peaks stay below 0 dB, as you learned in unit one.",
        },
      },
      {
        lab: {
          title: "Cut a real answer",
          at: 1,
          intro: "Step into the booth. Kofi has a raw interview with a farmer after the flood. We'll cut one answer together.",
          steps: [
            {
              do: "Play the raw answer",
              see: "The farmer says: “We, uh, we lost — we lost about forty acres to the flood. I thought we'd recover, but not this year.” A cough follows “acres,” and then a six-second pause.",
            },
            {
              do: "Choose a fair cut",
              ask: "Which cut keeps what he meant?",
              replies: [
                "“We lost about forty acres to the flood. I thought we'd recover, but not this year.”",
                "“We lost about forty acres to the flood. I thought we'd recover.”",
                "“I thought we'd recover.”",
              ],
              right: 0,
              why: "Only the stumble and cough are gone. The second cut drops “but not this year,” which reverses his meaning. The third loses the loss.",
            },
            {
              do: "Trim the six-second pause",
              see: "You shorten it to about one second and lay room tone under the join. It sounds natural, and you can still hear him thinking.",
            },
            {
              do: "Check the levels",
              ask: "Your narration peaks at −6 dB and the farmer at −20 dB. What now?",
              replies: [
                "Leave it. He is the guest",
                "Raise his clip so both voices sit at a similar level, without clipping",
                "Raise everything to 0 dB",
              ],
              right: 1,
              why: "Matching levels keeps the listener comfortable. Staying below 0 dB prevents the clipping you cannot repair.",
            },
            {
              do: "Play it on a phone speaker",
              see: "On the small speaker his voice is clear, but a barn fan hums under it. You note it for next time: close the door before you record, and keep room tone only for gaps.",
            },
          ],
          record: "In your own words: what did you cut from his answer, and what did you refuse to cut?",
          after: "That is the line to hold: take out the stumble, keep the meaning. Say it to yourself at every join.",
        },
      },
      { say: "The script then goes around your clips. Remember unit one: name first, then the quote, so the listener knows who is speaking before the voice changes." },
      {
        solve: {
          title: "How many words to narrate?",
          prompt: "A radio piece runs 2 minutes 30 seconds. It has a 10-second ambient opening and three interview clips of 20 seconds each. You narrate the rest at 150 words per minute. How many words is your script?",
          answer: 200,
          unit: "words",
          hints: [
            "Convert to seconds: 2:30 is 150 seconds. Subtract the 10-second opening and 60 seconds of clips.",
            "That leaves 80 seconds. Multiply 80 ÷ 60 minutes by 150 words a minute.",
          ],
          solution: "2:30 = 150 seconds. 150 − 10 − 60 = 80 seconds of narration. 80 ÷ 60 × 150 = 200 words.",
          after: "Two hundred words is less than a page. The clips should carry the piece, and your words should carry only the thread.",
        },
      },
      { say: "Keep the raw tape and your log, always. If a source later says you changed what he said, the original is how you show you did not." },
      {
        explain: {
          ask: "In your own words: how do you check an audio edit before you publish it?",
          look: ["listen", "earbuds", "transcript", "meaning"],
          model: "Listen to the whole piece on earbuds and on a phone speaker, with your eyes off the waveform. Read the transcript against each cut to make sure the meaning is the same, and keep the raw tape.",
        },
      },
      { pause: PAUSE },
      { say: "A clean cut is one nobody notices. If the speaker would say \"yes, that's what I meant,\" you cut it right." },
    ],
    recap: [
      "Log your tape with timecodes and mark the best three moments before you cut anything.",
      "Choose clips that show something a listener can picture, not general statements.",
      "Cut stumbles and long gaps, keep short pauses, and never cut the part that makes the meaning.",
      "Match the levels of every voice, keeping peaks under 0 dB, and check on a phone speaker and earbuds.",
    ],
    words: [
      { term: "timecode", means: "the time marker in a recording, used to find a moment again" },
      { term: "log", means: "a written list of what is on a tape and when" },
      { term: "join", means: "the point where two pieces of audio are cut together" },
      { term: "levels", means: "how loud each voice or sound is in a recording" },
      { term: "false start", means: "words a speaker begins and then abandons and restarts" },
    ],
    homework: {
      deed: "Log and cut one 20-second clip from a recorded answer",
      how: "1. Record a friend (with their OK) answering one question for two minutes on your phone's voice memo app. 2. Listen once and write a log with the timecodes of three moments. 3. Pick the best. Cut it to 20 seconds in a free editor such as Audacity, removing only stumbles. 4. Play the original and the cut to your friend and ask if it matches what they meant. 5. Save both files and the log. 30 minutes.",
      link: "https://www.audacityteam.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "jour301-7",
    title: "Practice: choosing, checking and captioning pictures",
    minutes: 13,
    goals: [
      "Choose the best frame from a set of photos",
      "Check where a picture came from before using it",
      "Plan video shots and record enough of each one",
    ],
    steps: [
      {
        say: "A photographer shoots a hundred frames to run one. The skill we practice today is choosing, and then checking that the picture is what it seems.",
        board: {
          title: "JOUR 301 · Lesson 7: Pictures in practice",
          lines: [
            "Choose: person, action, light, clean edges",
            "Check: who took it, when, where",
            "Plan the video: a shot list",
            "Caption it from notes, not memory",
          ],
        },
      },
      {
        say: "Choose a frame with a short test: does it work without a caption, and does it match what the story says?",
        board: {
          title: "Choosing a frame",
          lines: [
            "A person, doing something",
            "Face lit and eyes sharp",
            "Works without a caption",
            "Edges clean: no pole growing from a head",
            "Matches the story's facts",
          ],
        },
      },
      { say: "Sharp beats pretty. A rough frame of the right moment beats a lovely frame of nothing, but a blurred frame of the right moment is a miss." },
      {
        check: {
          ask: "Your story is about a pothole repair crew. Which frame leads it?",
          replies: [
            "Four crew members posed, smiling at the camera",
            "A worker shoveling asphalt, face lit and sharp, a cone in the corner",
            "A wide shot of an empty street",
          ],
          right: 1,
          why: "It shows a person doing the work, in good light. A posed group says nothing about what happened, and an empty street has no one in it.",
        },
      },
      { say: "Now the second skill: checking. A reader's picture may be old, from somewhere else, or edited. Check it like any other source." },
      {
        say: "Ask who took it, when and where. Compare signs, buildings and weather with what you know, and run a reverse image search.",
        board: {
          title: "Checking a picture you did not take",
          lines: [
            "Who took it? Do you have permission to use it?",
            "When? Ask for the original file, not a screenshot",
            "Where? Match signs, landmarks and weather",
            "Reverse image search: Google Lens or TinEye",
            "Call or message the sender and ask",
          ],
        },
      },
      { say: "A reverse image search shows where else a picture appears online. Old photos get recycled as new after storms and floods all the time." },
      { say: "File details such as time and location can help, but they can be wiped or faked. Treat them as a clue, never as proof." },
      {
        check: {
          ask: "A reader sends a flood photo. A reverse search shows it ran three years ago in another city. What do you do?",
          replies: [
            "Run it with a new caption saying it is from this week",
            "Do not run it as new. Tell the reader why, and ask for their own photos",
            "Run it and add a correction later if anyone notices",
          ],
          right: 1,
          why: "A recycled photo would mislead readers. Say no politely, explain, and ask for something real from this event.",
        },
      },
      { say: "Back to shooting. Before you roll video, write a shot list: the shots you must come back with. It stops you returning with ten wides and nothing else." },
      {
        say: "A simple shot list covers a place, a person, a detail and a voice. Five lines, written before you leave the house.",
        board: {
          title: "A simple shot list",
          lines: [
            "Wide: where this is happening",
            "Medium: the person at work",
            "Close: hands or an object that tells the story",
            "Interview: eye level, on mic, name noted",
            "Cutaways: ten seconds of detail to cover cuts",
          ],
        },
      },
      {
        lab: {
          title: "Pick the lead from a contact sheet",
          at: 0,
          intro: "Come to the demonstration table. I have a contact sheet from the pothole story, six frames, and you have two minutes to choose.",
          steps: [
            {
              do: "Look at the six frames",
              see: "1: a worker shoveling asphalt, sharp and lit. 2: the same moment, blurred. 3: a wide of the street, nobody in it. 4: the crew posed, grinning. 5: a close-up of a traffic cone. 6: a driver glaring through a windshield.",
            },
            {
              do: "Choose the lead photo",
              ask: "Which frame leads the story?",
              replies: [
                "6, the driver's glare, because it shows emotion",
                "1, the worker at the job, sharp and lit",
                "4, the posed crew, because everyone looks happy",
              ],
              right: 1,
              why: "Frame 1 shows the work. Frame 6 is one stranger's mood, not the story. Frame 4 is posed, so it shows nothing happening.",
            },
            {
              do: "Check frame 1's edges",
              see: "A bright signpost seems to rise from the worker's hard hat. One step to the left in the next shot would have cleared it. Frame 2 has no pole but is blurred.",
            },
            {
              do: "Decide what to do about the pole",
              ask: "What is the fair way to deal with the pole in frame 1?",
              replies: [
                "Paint it out in an editing program",
                "Crop the edge only if the crop does not change what the photo shows, or shoot again",
                "Run frame 2 instead, because it has no pole",
              ],
              right: 1,
              why: "A crop that shows what was really there is fine. Removing an object changes the record. A blurred frame is a worse picture than one with a pole.",
            },
          ],
          record: "In your own words: what three questions do you ask before choosing a frame?",
          after: "Choose on purpose, not on instinct. A quick checklist beats a quick glance.",
        },
      },
      {
        solve: {
          title: "How much video to shoot?",
          prompt: "Your 60-second cut will have 8 shots of 5 seconds each. For editing, you record each shot with 3 extra seconds before and 3 after. At least how many seconds of raw video do you need?",
          answer: 88,
          unit: "seconds",
          hints: [
            "Each shot needs its 5 seconds plus 3 before and 3 after: 5 + 3 + 3.",
            "That is 11 seconds a shot. Multiply by the 8 shots.",
          ],
          solution: "Each shot needs 5 + 3 + 3 = 11 seconds. 8 × 11 = 88 seconds of raw video, a little under a minute and a half.",
          after: "Those extra seconds are called handles. Editors love them, because they make clean cuts possible.",
        },
      },
      { say: "Take notes as you shoot: full names, spellings, ages, what is happening. A caption written from memory is where errors creep in." },
      { say: "A caption describes only what the picture shows. Do not guess at what someone feels or intends. Say what they are doing, and who they are." },
      {
        code: {
          title: "Fix the caption",
          kind: "write",
          prompt: "Photo notes: Marcus Webb, 42, a Public Works crew member, shovels asphalt into a pothole on Elm Street. The city has filled about 300 potholes since January. Rewrite the caption in two sentences: present tense first, then the context of what has happened up to now.",
          starter: "A great shot of a hard worker doing a tough job!",
          tests: [
            { name: "Two sentences", sentences: [2, 2] },
            { name: "20 to 50 words", words: [20, 50] },
            { name: "Names Marcus Webb with his age", uses: "Marcus Webb, 42" },
            { name: "First sentence is present tense (shovels)", uses: "\\bshovels\\b", flags: "i" },
            { name: "Mentions Elm Street", uses: "Elm Street", flags: "i" },
            { name: "Gives the context: about 300 potholes", uses: "300[\\s\\S]*potholes|potholes[\\s\\S]*300", flags: "i" },
            { name: "No opinion words", lacks: "\\b(great|hard worker|tough|amazing|nice)\\b", flags: "i" },
          ],
          hints: [
            "Sentence one: the name and age, what he is doing and where, in the present tense.",
            "Sentence two: the context, what has happened up to now, such as what the city has filled since January.",
          ],
          solution: "Marcus Webb, 42, a Public Works crew member, shovels asphalt into a pothole on Elm Street. The city has filled about 300 potholes since January.",
          review: "The caption should identify the man with name and age, say what is happening in the present tense and give the context in the past tense, with no opinion words.",
          after: "Names spelled from your notes, a present-tense action and one line of context. A caption does not need more.",
        },
      },
      {
        note: {
          prompt: "Write down the three checks you will run on any picture someone else sends you.",
          example: "Ask who took it and for the original file. Search where else it appears. Match a sign or landmark to the place.",
        },
      },
      { pause: PAUSE },
      { say: "Choose with a purpose, check before you trust, and write the caption from your notes. Those habits protect you and your readers." },
    ],
    recap: [
      "Choose the frame with a person, action, good light and clean edges that works without a caption.",
      "Check a picture you did not take: who, when and where, a reverse image search, and a call to the sender.",
      "Plan video with a shot list, and record a few extra seconds before and after each shot.",
      "Write the caption from notes taken as you shoot: present tense first, then context.",
    ],
    words: [
      { term: "contact sheet", means: "a page of small pictures from one shoot, used to choose the best" },
      { term: "reverse image search", means: "a tool that finds where else a picture appears online" },
      { term: "shot list", means: "a short list of the shots you need to come back with" },
      { term: "handles", means: "extra seconds recorded before and after a shot so it can be cut cleanly" },
      { term: "metadata", means: "hidden details stored in a file, such as when it was made" },
    ],
    homework: {
      deed: "Shoot, choose and caption one photo, then check a photo you did not take",
      how: "1. Take 15 photos of someone working near you, with their permission. 2. Choose the best one using the checklist on the board and note why. 3. Write a two-sentence caption from names and facts you asked for. 4. Take any photo that went viral on social media and run it through Google Lens or TinEye. 5. Write down what you found. 35 minutes.",
      link: "https://tineye.com/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "jour301-8",
    title: "Practice: reading numbers and planning a week of posts",
    minutes: 13,
    goals: [
      "Compare audience numbers to a baseline and work out percent change",
      "Avoid the traps of small samples and the biggest number",
      "Write a one-week posting plan for a real audience",
    ],
    steps: [
      {
        say: "You know what the audience numbers mean. Today you use them to make a decision, which is the point of having numbers at all.",
        board: {
          title: "JOUR 301 · Lesson 8: Numbers in practice",
          lines: [
            "Compare to a baseline",
            "Match the number to the goal",
            "Beware small samples",
            "Plan the week, then check on Friday",
          ],
        },
      },
      { say: "A number alone says little. Eight hundred clicks is great for a small town paper and poor for a national site. Compare it to something." },
      {
        say: "Compare with last week, with your usual level, or between two stories. Percent change tells you how much it moved.",
        board: {
          title: "Percent change",
          lines: [
            "Change = new − old",
            "Percent change = change ÷ old × 100",
            "Example: 8,000 to 10,000 views",
            "2,000 ÷ 8,000 = 0.25, so up 25%",
          ],
        },
      },
      {
        solve: {
          title: "List growth",
          prompt: "Your newsletter list grew from 2,000 subscribers to 2,300 in a month. By what percent did the list grow?",
          answer: 15,
          unit: "percent",
          accept: ["15%", "15.0", "15.0%"],
          hints: [
            "Change = new − old: 2,300 − 2,000.",
            "Divide the change by the old number: 300 ÷ 2,000.",
          ],
          solution: "2,300 − 2,000 = 300. 300 ÷ 2,000 = 0.15, which is 15%. Always divide by the old number, not the new one.",
          after: "Divide by where you started. That one habit prevents most percent mistakes.",
        },
      },
      {
        say: "Two traps catch beginners every week. Keep them on the wall of your mind, and check for them each time you read a number.",
        board: {
          title: "Two traps",
          lines: [
            "Small samples: a few clicks can be pure chance",
            "The biggest number: it may not match your goal",
          ],
        },
      },
      { say: "First trap: small samples. If three people clicked on Tuesday and five on Wednesday, that is not a trend. It is noise." },
      { say: "Second trap: chasing the biggest number. Pageviews can be huge and shallow. Choose the number that matches your goal." },
      {
        check: {
          ask: "Your goal for this story is newsletter sign-ups. Which number do you watch?",
          replies: [
            "Pageviews",
            "Sign-ups that came from this story",
            "Likes on the social post",
          ],
          right: 1,
          why: "The goal is sign-ups, so count sign-ups. Pageviews and likes can rise while nobody signs up.",
        },
      },
      { say: "Careful with words: a rate going from 2% to 3% is up one percentage point, but up 50% in relative terms. Say which you mean." },
      { say: "You can test two headlines. Show each to a similar audience, change only one thing, and wait until enough people have seen both." },
      {
        check: {
          ask: "Headline A got 6 clicks and headline B got 8, each shown to 40 people. What can you say?",
          replies: [
            "B clearly wins, so use it from now on",
            "The gap is too small to call. Run it again with more people",
            "A wins, because it was posted first",
          ],
          right: 1,
          why: "Two clicks is within what chance can produce with groups this small. A fair test needs more people or repeated trials.",
        },
      },
      {
        lab: {
          title: "Which post did its job?",
          at: 2,
          intro: "Come to the data wall. Elise has five posts for the flood story, each with its reach, clicks and sign-ups. Let's read them.",
          steps: [
            {
              do: "Read the table",
              see: "Post A: reach 9,000, clicks 90, sign-ups 2. Post B: reach 1,200, clicks 96, sign-ups 14. Post C: reach 3,000, clicks 30, sign-ups 0. Post D: reach 500, clicks 40, sign-ups 3. Post E: reach 2,000, clicks 100, sign-ups 4.",
            },
            {
              do: "Work out click rates for A and B",
              ask: "Click rate is clicks ÷ reach. Which post had the higher rate?",
              replies: [
                "A, because it reached more people",
                "B: 8% against 1%",
                "They are the same, since both got about 90 clicks",
              ],
              right: 1,
              why: "A: 90 ÷ 9,000 is 1%. B: 96 ÷ 1,200 is 8%. Similar click counts hide a huge gap in how well each post held its audience.",
            },
            {
              do: "Look at the goal: sign-ups",
              ask: "If the goal is sign-ups, which post did its job best?",
              replies: [
                "A, with the biggest reach",
                "C, with the second-biggest reach",
                "B, with 14 sign-ups from a small audience",
              ],
              right: 2,
              why: "B turned the most readers into subscribers. Reach did not predict sign-ups at all: A reached the most and signed up almost no one.",
            },
            {
              do: "Hear Elise's warning about post D",
              see: "Post D had only 500 reach and 3 sign-ups. Elise says not to rank it. One more person signing up would change its rate a lot, which is what a small sample does.",
            },
            {
              do: "Decide what to do on Friday",
              ask: "What is the best next move?",
              replies: [
                "Repeat what post B did on another day and compare",
                "Delete post A, because it did badly",
                "Pay to boost post C, because it reached the most after A",
              ],
              right: 0,
              why: "A test you can repeat tells you whether B's result was real. Deleting or boosting posts based on one week is guessing.",
            },
          ],
          record: "In your own words: why did the post with the biggest reach not do the best job?",
          after: "Choose the number for the goal, compare it to something, and be careful with small groups. That is audience work.",
        },
      },
      {
        say: "Now plan the week. A plan is five lines: who, where, when, one ask, and how you will check on Friday.",
        board: {
          title: "A week's posting plan",
          lines: [
            "Who: one sentence naming the reader",
            "Where: the places that person already looks",
            "When: the day and hour they are free",
            "Ask: one thing, such as “sign up” or “read”",
            "Check: the one number you will read on Friday",
          ],
        },
      },
      { say: "Last mistake: posting the same words everywhere. A neighborhood group, an email and a short video each have their own habits." },
      {
        code: {
          title: "Write a week's plan",
          kind: "write",
          prompt: "You are promoting the flood recovery story to parents at Hillcrest Elementary. Write three lines, each on its own line starting with Who:, Where: and Ask:, and then a fourth starting with Check: that names one number to read on Friday.",
          starter: "Post it everywhere and see what happens.",
          tests: [
            { name: "A line starting with Who:", uses: "^Who:", flags: "im" },
            { name: "A line starting with Where:", uses: "^Where:", flags: "im" },
            { name: "A line starting with Ask:", uses: "^Ask:", flags: "im" },
            { name: "A line starting with Check:", uses: "^Check:", flags: "im" },
            { name: "Names parents or Hillcrest", uses: "parent|Hillcrest", flags: "i" },
            { name: "Check names a number to read", uses: "^Check:[^\\n]*(click|sign.?up|reach|open|repl|share|view|visit)", flags: "im" },
            { name: "25 to 80 words", words: [25, 80] },
          ],
          hints: [
            "Who: one sentence, such as “Parents of Hillcrest Elementary students who live near the creek.”",
            "Where: the places they already look. Ask: one action. Check: one number, such as sign-ups from the story.",
          ],
          solution: "Who: Parents of Hillcrest Elementary students who live near the creek.\nWhere: The school's parent group page, the Friday newsletter and the pickup-line flyer.\nAsk: Read the story and sign up for the weekly update.\nCheck: The number of sign-ups from the story link by Friday.",
          review: "The plan should name a specific reader, the places that reader already looks, one action, and the single number that will show whether it worked.",
          after: "That plan fits on an index card, and on Friday you will know whether it worked.",
        },
      },
      { say: "Keep a simple log in a spreadsheet: one row a week, columns for reach, clicks and sign-ups. In a month you will have a baseline of your own." },
      {
        explain: {
          ask: "In your own words: why is a bigger number not always better when you read audience numbers?",
          look: ["goal", "compare", "sample", "reach"],
          model: "A number only matters next to the goal and to a baseline. A big number can be shallow, like reach with no sign-ups, and a small sample can swing wildly. Pick the number that matches the goal and compare it.",
        },
      },
      { pause: PAUSE },
      { say: "Numbers are a question, not a verdict. Ask them what happened, then go and talk to a reader about why." },
    ],
    recap: [
      "Compare a number to a baseline. Percent change is (new − old) ÷ old.",
      "Match the number to the goal: sign-ups for sign-ups, not pageviews or likes.",
      "Small groups mislead. A gap of a click or two is noise, so repeat the test.",
      "Plan the week in five lines: who, where, when, one ask and one number to check on Friday.",
    ],
    words: [
      { term: "baseline", means: "your normal level, used to judge whether a number is high or low" },
      { term: "percent change", means: "the change divided by the old number, shown as a percent" },
      { term: "sample", means: "the group of people or posts a number is based on" },
      { term: "reach", means: "how many people saw a post" },
      { term: "conversion", means: "a reader doing the thing you asked, such as signing up" },
    ],
    homework: {
      deed: "Write a one-week posting plan and check one number from it",
      how: "1. Choose a real local event, club or story you care about. 2. Write the five lines: who, where, when, one ask and one number to check. 3. Post once in one place on your plan, honestly, with no bait. 4. Two days later write down the one number and compare it to a baseline, even a guess. 5. Note one thing you would change. 25 minutes.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "jour301-9",
    title: "On the job: the breaking story and its updates",
    minutes: 14,
    goals: [
      "Publish only what is confirmed and say what is not known yet",
      "Fill in the fields of a content management system",
      "Update and correct a live story openly",
    ],
    steps: [
      {
        say: "Now we leave practice and go to work. Unit three is how people paid to do this do it today. First case: the story that cannot wait.",
        board: {
          title: "JOUR 301 · Lesson 9: The breaking story",
          lines: [
            "Confirmed facts first",
            "Say what you do not know yet",
            "Fill every field in the CMS",
            "Update openly, correct openly",
          ],
        },
      },
      { say: "It is 2:50 on a Tuesday. A water main broke on Fifth Street. Your editor wants a web story up in thirty minutes. This is an ordinary afternoon." },
      {
        say: "Your first version is short. It carries only what you can stand behind, and it says when you will have more.",
        board: {
          title: "The first version",
          lines: [
            "What happened, where and when, in plain words",
            "Who is affected and what they should do",
            "What is not known yet, said plainly",
            "Where each fact came from",
            "The time of your next update",
          ],
        },
      },
      { say: "Confirmed means you saw it, or the city utility, a crew on scene or another official source told you. A social post is a lead, not a fact." },
      { say: "Say what you do not know. “The cause has not been announced” is a sentence readers can trust. Guessing the cause is how bad stories start." },
      {
        check: {
          ask: "A post says the break flooded a school. You have not confirmed it. What do you do?",
          replies: [
            "Leave it out until the district confirms it, and call the district now",
            "Run it with the word “reportedly” and fix it later if wrong",
            "Run it, because readers will want to know right away",
          ],
          right: 0,
          why: "Unconfirmed claims can hurt people and your credibility. Chase it, and publish it when you have a source who knows.",
        },
      },
      {
        say: "Your newsroom publishes through a content management system, a CMS, such as WordPress. Each box in it does a job, and empty boxes cost you readers.",
        board: {
          title: "The fields of a CMS",
          lines: [
            "Headline: specific, with a verb, key words first",
            "Summary: the line that shows in search and shares",
            "Slug: the address in words, like water-main-fifth-street",
            "Photo, with a caption and alt text",
            "Tags and the publish time",
          ],
        },
      },
      { say: "The slug is the end of the web address. “untitled-1” helps nobody. Use a few plain words, in lowercase with hyphens, and then leave it alone." },
      {
        say: "When news changes, update the story. Do not write a new one. Add a time-stamped line near the top that says what changed.",
        board: {
          title: "Updating a live story",
          lines: [
            "One story, one address, so readers and search find it",
            "A line near the top: “Updated 3:40 PM: …”",
            "Change the headline only if the news changed",
            "Keep the old facts, with the new ones added",
            "Tell your editor what you changed",
          ],
        },
      },
      { say: "If something you published is wrong, own it. The Society of Professional Journalists' code says to correct errors promptly and prominently." },
      { say: "Never delete a story on your own to hide an error. Taking one down is an editor's call. A deleted page cannot be corrected." },
      {
        check: {
          ask: "You wrote that 40 homes lost water. The utility says 400. What do you do?",
          replies: [
            "Change the number quietly so nobody notices",
            "Fix the number, and add a correction note saying what changed",
            "Leave it, since the update will show the new figure",
          ],
          right: 1,
          why: "A quiet change makes readers who saw the first number wonder what else changed. A short, honest note keeps their trust.",
        },
      },
      {
        lab: {
          title: "The 3:40 update",
          at: 0,
          intro: "Come to the demonstration table. I have your Fifth Street draft open in a CMS. We'll fix it and then update it.",
          steps: [
            {
              do: "Open the draft in the CMS",
              see: "The headline is “Water main break on Fifth Street.” The summary box is empty, the slug reads “untitled-1,” and the photo has no alt text. The body has four facts and one rumor.",
            },
            {
              do: "Fix the summary and slug",
              ask: "Which summary and slug fit this story?",
              replies: [
                "“You need to see this.” and slug: story-1",
                "“A water main closed Fifth Street, the city says.” and slug: fifth-street-water-main",
                "“Read more inside.” and slug: water",
              ],
              right: 1,
              why: "The summary says what happened and attributes it. The slug uses plain words a reader and a search engine can use.",
            },
            {
              do: "Find the rumor",
              see: "One line says the break “was caused by a contractor's drill.” It came from a bystander. The utility has said only that the cause is under review.",
            },
            {
              do: "Decide what to do with that line",
              ask: "What is the right handling for the drill line?",
              replies: [
                "Keep it, since the bystander was there",
                "Take it out until the utility confirms a cause",
                "Soften it with “may have”",
              ],
              right: 1,
              why: "A bystander saw water, not the cause. “May have” still plants the idea. Add it when someone who knows will say it.",
            },
            {
              do: "Add the 3:40 update",
              see: "The utility says water is back east of Elm Street. You add “Updated 3:40 PM: Water is back east of Elm Street” near the top. The headline stays, and the story is still one page.",
            },
          ],
          record: "In your own words: what three things did you do to the draft before it was ready to publish?",
          after: "A live story is a living page. Every edit leaves it more accurate, and every edit is visible.",
        },
      },
      { say: "Last, tell your editor what you did. A short handoff note means she does not have to guess what is confirmed and what is still open." },
      {
        code: {
          title: "Write the note to your editor",
          kind: "write",
          prompt: "Write a note of 40 to 90 words to your editor. Say the story is posted, what is confirmed, what is not confirmed (the cause), and when you will update next (4:30).",
          starter: "Story is up. Looks good.",
          tests: [
            { name: "Says it is posted or up", uses: "posted|published|\\bup\\b|live", flags: "i" },
            { name: "Says what is confirmed", uses: "confirmed", flags: "i" },
            { name: "Says what is not confirmed or unknown", uses: "not confirmed|unconfirmed|n't confirmed|not (yet )?(been )?confirmed|not (yet )?known|unknown|pending|don't know|do not know|not announced|under review", flags: "i" },
            { name: "Names the cause as the open question", uses: "cause", flags: "i" },
            { name: "Gives the next update time", uses: "4:30" },
            { name: "Mentions Fifth Street", uses: "Fifth Street", flags: "i" },
            { name: "40 to 90 words", words: [40, 90] },
          ],
          hints: [
            "Start with the news: the story on the Fifth Street break is posted. Then list what the utility confirmed.",
            "Then say what is not confirmed, the cause, and when you will update next.",
          ],
          solution: "The Fifth Street water main story is posted. Confirmed by the utility: the break happened around 2 PM, and water is out for about 400 homes, with crews on scene. Not confirmed: the cause, which the utility says is under review. I left out a bystander's claim about a drill. I am calling the school district about a flooding rumor, and my next update is at 4:30.",
          review: "The note should say the story is up, what is confirmed with its source, what is not confirmed, and when the next update will come. It should be short and honest.",
          after: "Your editor can now plan around what you know, and what you do not. That is what a good handoff does.",
        },
      },
      {
        explain: {
          ask: "In your own words: how do you handle a rumor on a breaking story?",
          look: ["confirmed", "source", "unknown", "update"],
          model: "Publish only what you can confirm with a reliable source, say plainly what is not yet known, and keep chasing the rumor. When it is confirmed, add it in an update with the time.",
        },
      },
      { pause: PAUSE },
      { say: "Speed matters, but not more than being right. Say what you know and say what you do not, and you will be believed next time." },
    ],
    recap: [
      "Publish only confirmed facts, say plainly what is not known, and promise a time for the next update.",
      "A CMS has fields that matter: headline, summary, slug, photo with alt text, tags and time. Fill them all.",
      "Update one story with a time-stamped line. Never replace it with a new page.",
      "Correct mistakes openly, saying what was wrong. Tell your editor what you changed.",
    ],
    words: [
      { term: "CMS", means: "content management system: the program a newsroom uses to publish to its site" },
      { term: "slug", means: "the plain words at the end of a story's web address" },
      { term: "confirmed", means: "checked with a reliable source or seen yourself" },
      { term: "update", means: "a time-stamped addition to a live story that says what changed" },
      { term: "correction", means: "an open note that says what was wrong in a story and what is right" },
      { term: "handoff", means: "a short note telling a colleague where your work stands" },
    ],
    homework: {
      deed: "Write a breaking-news update and an editor's note for a local event",
      how: "1. Pick something small that just happened near you, such as a road closure or a school announcement. 2. Write a 100-word story with only facts you can confirm, with your sources named. 3. List what you do not know yet. 4. Write one update line starting “Updated” with a time. 5. Write a 50-word note to an imaginary editor on what is confirmed and what is not. 35 minutes.",
      link: "https://www.spj.org/ethicscode.asp",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "jour301-10",
    title: "On the job: a podcast episode from pitch to publish",
    minutes: 14,
    goals: [
      "Write a one-page plan and get permission to record",
      "Finish an episode: levels, loudness, music and export",
      "Publish it with notes, art and a transcript",
    ],
    steps: [
      {
        say: "Second job: audio for a client. A local library asks you for a ten-minute podcast episode on its neighborhood's history. You are the producer.",
        board: {
          title: "JOUR 301 · Lesson 10: A podcast episode",
          lines: [
            "A one-page plan comes first",
            "Permission to record, on tape",
            "Edit, level, music and export",
            "Publish with notes, art and a transcript",
          ],
        },
      },
      { say: "Many clients hire a producer who can do the whole chain: plan it, record it, finish it, publish it. You have the pieces. Now we link them." },
      { say: "A good producer also protects the guests. Everyone who speaks should know where the episode will be heard, and agree to it first." },
      {
        say: "Before you record, put a plan on one page. It stops arguments later, because client and producer both know what is coming and when.",
        board: {
          title: "The one-page plan",
          lines: [
            "Audience and purpose, in one sentence",
            "Who you will talk to",
            "The shape: opening, three scenes, close",
            "Length and delivery date",
            "What you need from the client",
          ],
        },
      },
      { say: "Next, permission. Ask on tape: “Do you agree to be recorded for the library's podcast?” Their yes is on the recording, and it is your record." },
      { say: "Recording laws vary. In the U.S., some states require everyone's consent to record a call. Check your state, and when in doubt, tell people and ask." },
      {
        check: {
          ask: "You will interview someone by phone in another state. What is the safest practice?",
          replies: [
            "Assume one person's consent is enough everywhere",
            "Record without telling them, to keep the voice natural",
            "Tell them you are recording and get their yes on the recording",
          ],
          right: 2,
          why: "Laws differ by state and some require every party's consent. Telling people and recording their yes is the safe, honest practice everywhere.",
        },
      },
      { say: "For a client project, a short written release is also common. It says the person agrees to appear, and where the episode will be used." },
      {
        say: "Now finish it. You cut to the plan, match the voices, add music and check the loudness, then export a master and a version for the feed.",
        board: {
          title: "Finishing an episode",
          lines: [
            "Cut to the plan and the length",
            "Match the levels of every voice",
            "Loudness near −16 LUFS for most podcasts",
            "Keep peaks under 0 dB",
            "Export a WAV master and an MP3 for the feed",
          ],
        },
      },
      { say: "LUFS measures loudness as people hear it. Many podcast apps adjust loud files, so aiming near −16 keeps your episode from sounding quiet or squashed." },
      { say: "Free tools such as Audacity do all of this. Paid ones, such as Descript or Hindenburg, add shortcuts. The skill is the same in each." },
      { say: "Music needs care. A famous song is copyrighted. Use music you made, a licensed track, or Creative Commons music, and credit it as the license asks." },
      {
        check: {
          ask: "A host wants a famous pop song under your intro. What should you say?",
          replies: [
            "Go ahead. Ten seconds is always fair use",
            "Use it, but credit the artist",
            "No. Use licensed or Creative Commons music and credit it properly",
          ],
          right: 2,
          why: "Copyright does not bend for a short clip, and credit is not a license. Fair use is a narrow defense, not a permission slip.",
        },
      },
      {
        say: "Then publish. A podcast host stores the audio and sends it to the apps through an RSS feed. You fill in the details around it.",
        board: {
          title: "Publishing an episode",
          lines: [
            "Title and a short description a listener can scan",
            "Square cover art, 1400 to 3000 pixels",
            "Show notes with links and credits for music",
            "A transcript, even a rough one",
            "Publish, then listen on a phone to check",
          ],
        },
      },
      { say: "A transcript helps deaf and hard-of-hearing listeners, and it helps search find you. Make a rough one with software, then correct the names." },
      {
        lab: {
          title: "Finish the episode",
          at: 1,
          intro: "Back in the booth. Kofi has the library episode on the editing desk, and he wants you to run the final checks.",
          steps: [
            {
              do: "Check the length against the plan",
              see: "The plan says 10 minutes. The edit runs 13:40. Three scenes are fine, but one is two minutes of the librarian reading dates aloud.",
            },
            {
              do: "Decide what to cut",
              ask: "What is the best way to bring the episode to length?",
              replies: [
                "Cut the narration and keep every date",
                "Trim the dates to the three that matter, and keep the voices that tell stories",
                "Speed up the whole episode",
              ],
              right: 1,
              why: "Cut the list and keep the stories. Speeding up the audio ruins the voices, and the narration is the thread.",
            },
            {
              do: "Check loudness",
              see: "The meter reads −23 LUFS and the peaks sit at −10 dB. It sounds quiet next to other podcasts. You raise the whole mix to about −16 LUFS with peaks below −1 dB.",
            },
            {
              do: "Check the credits",
              ask: "The intro music is a track by a composer who shares it under a Creative Commons license. What do you do?",
              replies: [
                "Nothing. Creative Commons means free for everything",
                "Read the license, credit the composer in the show notes as it asks, and keep a link",
                "Remove the music, because it is not allowed",
              ],
              right: 1,
              why: "Creative Commons licenses come with terms, usually credit. Read the exact one and follow it.",
            },
            {
              do: "Listen on a phone",
              see: "On the phone speaker one guest is faint. You raise that clip by a few decibels, re-export and listen again. The cover art, title and notes are now ready to upload.",
            },
          ],
          record: "In your own words: what did you check at the end that you could not have checked at the start?",
          after: "A last listen on the device people really use is the best test. Do it every time.",
        },
      },
      {
        solve: {
          title: "A ten-minute budget",
          prompt: "The episode is 10:00 long. Narration takes 190 seconds, and music and ambient sound take 50 seconds. The rest is interview clips averaging 30 seconds each. How many clips fit?",
          answer: 12,
          unit: "clips",
          hints: [
            "Convert 10:00 to seconds: 600. Subtract narration and music: 600 − 190 − 50.",
            "That leaves 360 seconds. Divide by 30 seconds a clip.",
          ],
          solution: "10:00 = 600 seconds. 600 − 190 − 50 = 360 seconds of clips. 360 ÷ 30 = 12 clips.",
          after: "A plan with numbers tells you early if you are collecting too much, or too little, tape.",
        },
      },
      {
        code: {
          title: "Write the episode description",
          kind: "write",
          prompt: "Write the description for “The Mill on Water Street”: librarian Ana Ruiz and retired mill worker Frank Doyle recall the mill that closed in 1987. Write two sentences, then a blank line, then a credit line starting with Music: that names the track “Morning Walk” by Lena Hart and the Creative Commons license.",
          starter: "A cool episode you have to hear.",
          tests: [
            { name: "Two paragraphs: the description, then the credit line", paragraphs: [2, 2] },
            { name: "Names Ana Ruiz and Frank Doyle", uses: "Ana Ruiz[\\s\\S]*Frank Doyle|Frank Doyle[\\s\\S]*Ana Ruiz" },
            { name: "Mentions the mill and its closing", uses: "mill[\\s\\S]*(closed|closing|1987)", flags: "i" },
            { name: "A line starting with Music:", uses: "^Music:", flags: "m" },
            { name: "Credits Morning Walk by Lena Hart", uses: "Morning Walk[\\s\\S]*Lena Hart" },
            { name: "Names the Creative Commons license", uses: "Creative Commons|CC BY", flags: "i" },
            { name: "No hype words", lacks: "must hear|amazing|incredible|cool", flags: "i" },
            { name: "30 to 70 words in all", words: [30, 70] },
          ],
          hints: [
            "Two plain sentences: who talks, and what the episode is about, including that the mill closed in 1987.",
            "Then a line starting with Music: and the track, the composer and the license.",
          ],
          solution: "Librarian Ana Ruiz and retired mill worker Frank Doyle walk the neighborhood and remember the mill that closed in 1987. They talk about the work, the whistle and what the street became.\n\nMusic: “Morning Walk” by Lena Hart, used under a Creative Commons license.",
          review: "The description should name both guests, say what the episode covers in plain words, and carry a credit line for the music with the composer and the license.",
          after: "A listener now knows what is inside, and the composer gets the credit the license asks for.",
        },
      },
      {
        explain: {
          ask: "In your own words: what does a producer do after the interview is recorded?",
          look: ["cut", "levels", "loudness", "publish"],
          model: "A producer cuts to the plan, matches levels, adds licensed music, checks loudness, exports a master and a feed version, then publishes with notes, art and a transcript, and listens on a phone to check.",
        },
      },
      { pause: PAUSE },
      { say: "That is the whole chain, from permission to publish. Do it once, start to finish, and you can say you produced a podcast." },
    ],
    recap: [
      "Write a one-page plan, and get permission to record on tape. Check your state's recording law.",
      "Finish with levels matched, loudness near −16 LUFS, peaks under 0 dB, a WAV master and an MP3 for the feed.",
      "Use only music you have the right to use, and credit it as the license asks.",
      "Publish with a title, a description, square cover art, show notes and a transcript. Listen on a phone.",
    ],
    words: [
      { term: "LUFS", means: "a measure of loudness as people hear it, used to level podcasts" },
      { term: "RSS feed", means: "the web feed that sends a podcast's episodes to listening apps" },
      { term: "show notes", means: "the written page of links and credits that goes with an episode" },
      { term: "master", means: "the best-quality final file, kept in case you need to export again" },
      { term: "Creative Commons", means: "a family of licenses that let others use work on stated terms" },
      { term: "release form", means: "a short written agreement that a person may appear in your work" },
    ],
    homework: {
      deed: "Make a one-page plan and a 3-minute audio sketch of a local story",
      how: "1. Write a one-page plan: audience, one person to talk to, three scenes, length and date. 2. Ask a willing adult on tape for permission to record. 3. Record a 5-minute chat on your phone in a quiet room. 4. Cut one 30-second clip and write a 60-word description with credits for any music. 5. Save the plan, the clip and the description together. 40 minutes.",
      link: "https://creativecommons.org/about/cclicenses/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "jour301-11",
    title: "On the job: a short video, captions and rights",
    minutes: 13,
    goals: [
      "Plan and shoot a short news video for phones",
      "Add names and captions that make it usable on mute",
      "Know the rules on filming, music and drones",
    ],
    steps: [
      {
        say: "Third job: video. Your editor wants a one-minute video of tonight's council vote on the parking plan. It will live on the site and on people's phones.",
        board: {
          title: "JOUR 301 · Lesson 11: A short video",
          lines: [
            "Prepare before you leave",
            "Shoot vertical, with sound you can use",
            "Names and captions on every cut",
            "Know your rights and your limits",
          ],
        },
      },
      {
        say: "Preparation wins. Most video that fails, failed before the camera started: a full phone, no mic, no plan, no permission.",
        board: {
          title: "Before you leave",
          lines: [
            "Phone charged, storage free, lens wiped",
            "Tripod, or a way to brace the phone",
            "A clip-on mic for interviews",
            "A shot list from lesson 7",
            "Permission and place checked",
          ],
        },
      },
      { say: "Check the rules where you film. Public meetings are usually open to cameras, but some rooms have rules, so ask. Private places need permission." },
      { say: "If the video is mainly for phones, shoot vertical. The usual frame is 1080 by 1920 pixels. Keep faces and captions away from the edges." },
      {
        check: {
          ask: "The video will play mostly on a vertical phone feed. How do you shoot it?",
          replies: [
            "Hold the phone sideways, and the app will fix it",
            "Hold it upright so the frame is tall, and keep faces away from the edges",
            "Zoom in as far as it goes",
          ],
          right: 1,
          why: "Sideways video shows as a thin strip with black bars on a vertical feed. Decide the destination before you roll.",
        },
      },
      { say: "Get the vote itself, the room and the crowd. Then interview one resident outside, on a mic, and ask her name and its spelling on camera." },
      { say: "Do not film what you cannot use or should not. Children, people in crisis and private homes need extra care. Follow your newsroom's policy." },
      {
        say: "Editing a minute is about choosing. Open on the strongest moment, cut on action, and keep every shot doing a job.",
        board: {
          title: "Editing a one-minute video",
          lines: [
            "Open on the strongest moment, not on a title",
            "Cut on action, so each cut feels natural",
            "A name and title under each speaker",
            "Captions for every spoken word",
            "Under 60 seconds for most social feeds",
          ],
        },
      },
      { say: "The bar with a name and job under a speaker is called a lower third. Spell it as the person does, and check it twice." },
      {
        say: "Captions need care. A caption file such as SRT holds the words and when each appears. Auto-captions are a start and they make mistakes.",
        board: {
          title: "Captions",
          lines: [
            "Run auto-captions, then read every line",
            "Fix names, numbers and unusual words by hand",
            "Keep each line short and on screen long enough",
            "Check on mute, on a phone",
          ],
        },
      },
      {
        check: {
          ask: "Auto-captions spelled the councilwoman's name wrong and changed “$4” to “for.” What do you do?",
          replies: [
            "Publish them. Software is usually right",
            "Skip captions, since people will turn the sound on",
            "Correct the names and numbers by hand before you publish",
          ],
          right: 2,
          why: "Auto-captions miss names and numbers, which are the facts that matter most. Read every line before it goes out.",
        },
      },
      { say: "Music and drones have rules. No popular song under your video. And commercial drone flights in the U.S. need an FAA remote pilot certificate." },
      {
        lab: {
          title: "Cut the one-minute video",
          at: 0,
          intro: "Come to the demonstration table. The council footage is loaded, along with your list of shots. Let's cut it to a minute.",
          steps: [
            {
              do: "Review the footage",
              see: "You have 14 minutes of clips: the vote, a long speech, the crowd, a resident named Dana Cole speaking outside, and a wide shot of the room. The phone was held upright for all of it.",
            },
            {
              do: "Choose the opening",
              ask: "What opens the video?",
              replies: [
                "A title card with the council's logo",
                "The moment the vote is called and the room reacts",
                "The long speech from the beginning",
              ],
              right: 1,
              why: "Open on the news. A title card spends your first seconds on nothing, and the speech starts too slowly.",
            },
            {
              do: "Add the interview with Dana Cole",
              see: "She says: “I have to move my shop if parking costs this much.” You add her name and “shop owner” as a lower third, and check the spelling with her note: Dana Cole.",
            },
            {
              do: "Check the captions",
              ask: "Auto-captions read “Dana Coal” and “I have to move my shop if parking cost this much.” What do you do?",
              replies: [
                "Leave them, since viewers will understand",
                "Correct her name and the word “costs,” then check every other line",
                "Delete the captions",
              ],
              right: 1,
              why: "A misspelled name is an error in the story. Correct what the captions got wrong, and read the rest.",
            },
            {
              do: "Check the sound and the length",
              see: "The final cut runs 58 seconds. With the sound off, the captions carry the interview. With the sound on, the vote's audio is steady and Dana's voice is clear.",
            },
          ],
          record: "In your own words: what three choices made the video easy to follow?",
          after: "Open on the news, name the speakers and caption every word. A minute of video holds a lot when it is built this way.",
        },
      },
      {
        solve: {
          title: "How long is the vote clip?",
          prompt: "A 55-second video has four interview clips of 8 seconds each, three b-roll shots of 4 seconds each and a 3-second title card. The rest is the vote clip. How many seconds is the vote clip?",
          answer: 8,
          unit: "seconds",
          hints: [
            "Add up the other parts: 4 × 8, then 3 × 4, then 3.",
            "That is 32 + 12 + 3 = 47 seconds. Subtract from 55.",
          ],
          solution: "Interview clips: 4 × 8 = 32 seconds. B-roll: 3 × 4 = 12 seconds. Title card: 3 seconds. Together that is 47 seconds. 55 − 47 = 8 seconds for the vote clip.",
          after: "Adding up the parts is how an editor knows a cut will fit before touching the footage.",
        },
      },
      { say: "Name your files so anyone can find them: date, place and subject, such as 2026-06-council-vote. Months later, you will thank yourself." },
      {
        code: {
          title: "Hand off the video",
          kind: "write",
          prompt: "Write a note of 40 to 80 words to your video editor. Say where the files are named (council-vote-june.mp4), that Dana Cole agreed on camera to be used, that the captions need a last check for names and numbers, and that no music is in it.",
          starter: "Video is done. Please post it.",
          tests: [
            { name: "Names the file", uses: "council-vote-june", flags: "i" },
            { name: "Says Dana Cole agreed or gave permission", uses: "Dana Cole[\\s\\S]*(agreed|permission|consent)|(agreed|permission|consent)[\\s\\S]*Dana Cole", flags: "i" },
            { name: "Mentions captions", uses: "caption", flags: "i" },
            { name: "Asks for a check of names and numbers", uses: "names[\\s\\S]*numbers|numbers[\\s\\S]*names", flags: "i" },
            { name: "Says no music", uses: "no (\\w+ )?music|without (any )?music|music-free|no songs|(not|n't) (have|include|contain|use) (any )?music|music (is|was) not", flags: "i" },
            { name: "40 to 80 words", words: [40, 80] },
          ],
          hints: [
            "Name the file, say what permission you have, then say what still needs a check.",
            "Finish with a clear line: there is no music in the video, so there is no license to worry about.",
          ],
          solution: "The final cut is saved as council-vote-june.mp4 in the shared folder, 58 seconds, vertical. Dana Cole agreed on camera to be interviewed and used in the story. The captions are done by software and still need one last check for names and numbers, especially $4 and the councilwoman's name. There is no music in the video, so no license is needed.",
          review: "The note should name the file, state what permission you have, say plainly what still needs checking and say there is no music. It should be short, so an editor can act on it right away.",
          after: "Your editor now knows what is finished, what is permitted and what to check, without a phone call.",
        },
      },
      {
        explain: {
          ask: "In your own words: what do you do to make a news video work with the sound off?",
          look: ["captions", "names", "vertical", "mute"],
          model: "Add captions for every spoken word, check them by hand, put a name under each speaker and shoot upright for the phone. Then watch it with the sound off to be sure it still makes sense.",
        },
      },
      { pause: PAUSE },
      { say: "A short video is a list of small, honest choices, checked before it goes out. Do the list every time." },
    ],
    recap: [
      "Prepare before you leave: a charged phone, a mic, a shot list, and permission checked.",
      "Shoot vertical for phone feeds, open on the news, and put a name under every speaker.",
      "Run auto-captions, then read and fix every line. Names and numbers are where they fail.",
      "No popular songs without a license, and commercial drone flights need an FAA certificate in the U.S.",
    ],
    words: [
      { term: "vertical video", means: "video shot upright, about 1080 by 1920 pixels, for phone feeds" },
      { term: "lower third", means: "the bar near the bottom of the frame with a speaker's name and job" },
      { term: "SRT file", means: "a caption file holding the words and the time each appears" },
      { term: "b-roll", means: "extra footage of the scene used to cover cuts" },
      { term: "release", means: "a person's agreement to appear in your work" },
      { term: "FAA", means: "the U.S. agency that licenses drone pilots for commercial work" },
    ],
    homework: {
      deed: "Shoot and cut a 30-second vertical video with captions",
      how: "1. Choose a place near you with people at work, and ask permission. 2. Shoot a wide, a medium and a close, held upright, ten seconds each. 3. Ask one person one question on camera and write their name from them. 4. Cut it to 30 seconds in a free editor such as CapCut or your phone's own editor, add the name and captions. 5. Read every caption line against what was said. Keep the file. 40 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "jour301-12",
    title: "On the job: the audience report for your editor",
    minutes: 13,
    goals: [
      "Tag links and gather numbers into one place",
      "Write a short, honest audience report",
      "Follow the ethics of reader data and social media",
    ],
    steps: [
      {
        say: "Last job in this unit: your editor emails, “Did the flood series work?” She wants an answer by Friday that she can forward.",
        board: {
          title: "JOUR 301 · Lesson 12: The audience report",
          lines: [
            "Decide what “worked” means first",
            "Gather the numbers in one sheet",
            "Report in plain words, with caveats",
            "Handle reader data and social media with care",
          ],
        },
      },
      { say: "Start by asking her what “worked” means. More readers, more sign-ups, or a change at city hall? The goal tells you which numbers matter." },
      {
        say: "The numbers live in different places. Your job is to bring them together in one sheet, so the answer comes from the whole picture.",
        board: {
          title: "Where the numbers live",
          lines: [
            "The site: Google Analytics (GA4) for views and sources",
            "The newsletter tool: delivered, clicks, unsubscribes",
            "Each social app: reach, clicks and shares",
            "A spreadsheet: Excel or Google Sheets, one row a week",
          ],
        },
      },
      { say: "Tag your links. A UTM tag is a bit added to a web address that tells analytics where a click came from, such as the newsletter or a post." },
      {
        say: "The three tags most people use are source, medium and campaign. Add them to links you share, and your report will say where readers came from.",
        board: {
          title: "A tagged link",
          lines: [
            "example.com/flood-series",
            "?utm_source=newsletter",
            "&utm_medium=email",
            "&utm_campaign=flood-series",
          ],
        },
      },
      {
        check: {
          ask: "Why add utm_source=newsletter to a link in your newsletter?",
          replies: [
            "To count how many people unsubscribed",
            "So analytics can show which visits came from the newsletter",
            "To make the link shorter",
          ],
          right: 1,
          why: "The tag rides along with the click, so your analytics can report where visits came from. It does not shorten the link or count unsubscribes.",
        },
      },
      { say: "A word on timing: when you compare weeks, compare like with like. A week with a holiday or a big storm is not a normal baseline." },
      { say: "Put the numbers in a sheet: a row a week, columns for reach, visits, sign-ups and unsubscribes. A sheet you can sort tells you more than a screenshot." },
      {
        say: "Then write the report. Answer first, three numbers, one caveat, one recommendation. A busy editor reads the first two lines.",
        board: {
          title: "The report",
          lines: [
            "The answer first: yes, no or not yet",
            "Three numbers that support it",
            "One caveat: what the numbers cannot say",
            "One recommendation for next time",
            "Where the data came from, and the dates",
          ],
        },
      },
      { say: "Be honest about bad news. If the series missed its goal, say so, then say what you would try. Editors trust reporters who do not spin." },
      {
        check: {
          ask: "Sign-ups rose from 1,000 to 1,100 during a two-week series. What is the honest line for your editor?",
          replies: [
            "Sign-ups rose 10%, a modest gain. Two weeks is a short test",
            "Sign-ups exploded during the series",
            "The series failed, because the gain was small",
          ],
          right: 0,
          why: "A hundred more on a base of a thousand is 10%. Say it plainly, add the caveat, and let her decide. Hype and gloom both misreport it.",
        },
      },
      { say: "Ethics matter here too. Do not buy followers or clicks. Collect only the reader data you need, and follow your outlet's privacy policy." },
      { say: "On social media, say who you are, answer questions and fix mistakes in public. Remove abuse by rules you have posted, never because someone disagrees." },
      {
        lab: {
          title: "Build the Friday report",
          at: 2,
          intro: "Come to the data wall. Elise has the series numbers pinned up. Let's turn them into a report your editor can forward.",
          steps: [
            {
              do: "Read the numbers",
              see: "Weekly visits from search: 900 before the series, 1,260 during. Newsletter list: 1,000 before, 1,180 after. Social: 7,000 pageviews, average 25 seconds. Newsletter readers: average 3 minutes.",
            },
            {
              do: "Work out the search change",
              ask: "By what percent did weekly search visits rise?",
              replies: [
                "28%",
                "40%",
                "360%",
              ],
              right: 1,
              why: "1,260 − 900 = 360. 360 ÷ 900 = 0.40, so 40%. Divide by the old number, not the new.",
            },
            {
              do: "Choose the headline number",
              ask: "Which finding best answers “did it work” if the goal was readers who stay and come back?",
              replies: [
                "Social pageviews, the largest number",
                "The newsletter's growth and the three-minute reading time",
                "The number of posts published",
              ],
              right: 1,
              why: "Readers who stay and subscribe show the goal being met. Social pageviews were large but shallow, at 25 seconds each.",
            },
            {
              do: "Write the caveat",
              see: "Elise reminds you: the series ran two weeks, and a flood is news that people search for anyway. So you write, “Two weeks is short, and the flood itself may explain part of the rise.”",
            },
            {
              do: "Choose a recommendation",
              see: "You recommend a standing weekly newsletter on recovery, with tagged links, and a check of sign-ups again in a month. You attach the sheet.",
            },
          ],
          record: "In your own words: why did the caveat matter as much as the numbers?",
          after: "The numbers answer what happened. The caveat tells your editor how far to trust them.",
        },
      },
      {
        solve: {
          title: "Search growth",
          prompt: "Before the series, a story page got 900 visits a week from search. During it, 1,260. What was the percent increase?",
          answer: 40,
          unit: "percent",
          accept: ["40%", "40.0", "40.0%"],
          hints: [
            "Change = 1,260 − 900.",
            "Divide that change by the old number, 900.",
          ],
          solution: "1,260 − 900 = 360. 360 ÷ 900 = 0.4, which is 40%. The old number is always the denominator.",
          after: "You can now do the one calculation most audience reports depend on.",
        },
      },
      {
        code: {
          title: "Write the report",
          kind: "write",
          prompt: "Write a 3-sentence report for your editor, 45 to 90 words. Sentence one answers whether the series worked (newsletter list 1,000 to 1,180, search visits up 40%). Sentence two gives one caveat. Sentence three gives one recommendation, using the word recommend.",
          starter: "It went great! Lots of people read it.",
          tests: [
            { name: "Three sentences", sentences: [3, 3] },
            { name: "45 to 90 words", words: [45, 90] },
            { name: "Gives the 40% search figure", uses: "40%|40 percent" },
            { name: "Gives the newsletter growth (1,180 or 18%)", uses: "1,180|18%|18 percent" },
            { name: "Has a caveat", uses: "\\b(but|however|although|only|short|may|cannot)\\b", flags: "i" },
            { name: "Makes a recommendation", uses: "recommend", flags: "i" },
            { name: "No hype", lacks: "exploded|amazing|huge success|massive", flags: "i" },
          ],
          hints: [
            "Sentence one: yes, with the two numbers, the list growth and the 40% rise in search visits.",
            "Sentence two: what the numbers cannot say, such as how short the test was. Sentence three: what you recommend.",
          ],
          solution: "The series worked: the newsletter list grew from 1,000 to 1,180 and weekly search visits rose 40%. The test lasted only two weeks, and the flood itself may explain part of the rise in searches. I recommend a standing weekly newsletter on recovery, with tagged links, and another check of sign-ups in a month.",
          review: "The report should answer first, give the numbers, include one honest caveat and make one recommendation in plain words, with no hype.",
          after: "A busy editor can forward that report as it is. It is honest, specific and useful.",
        },
      },
      {
        explain: {
          ask: "In your own words: what makes an audience report useful to an editor?",
          look: ["answer", "numbers", "caveat", "recommend"],
          model: "It gives the answer first, backs it with a few numbers, says honestly what the numbers cannot show, and recommends one next step. It uses plain words, and it says where the data came from.",
        },
      },
      { pause: PAUSE },
      { say: "That is the report a newsroom, a nonprofit or a company wants: clear, honest and short. You can do it today with a spreadsheet." },
    ],
    recap: [
      "Ask what “worked” means, then pick the numbers that match that goal.",
      "Tag links with UTM tags and gather the numbers into one spreadsheet, a row a week.",
      "Report the answer first, then three numbers, one caveat and one recommendation, honestly.",
      "Never buy followers, collect only the data you need, and fix mistakes in public on social media.",
    ],
    words: [
      { term: "UTM tag", means: "extra text on a link that tells analytics where a click came from" },
      { term: "GA4", means: "Google Analytics 4, a free tool that reports a site's visits and sources" },
      { term: "caveat", means: "a plain note on what the numbers cannot say" },
      { term: "open rate", means: "the share of delivered emails that were opened, which can be inflated by apps" },
      { term: "privacy policy", means: "a public statement of what reader data is collected and how it is used" },
    ],
    homework: {
      deed: "Write a one-page audience report on something you posted",
      how: "1. Pick something you posted or sent: a post, an email or a page. 2. Write down its goal. 3. Gather three numbers from the tools you have, such as views, clicks or replies. 4. Add one UTM tag to a link and note where it would show up. 5. Write a 4-sentence report: the answer, three numbers, a caveat and a recommendation. Keep it in a document. 35 minutes.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "jour301-13",
    title: "Your project: plan a local story package",
    minutes: 14,
    goals: [
      "Choose a small local story and a willing, adult source",
      "Write a one-page plan with questions and a shot list",
      "Ask permission properly and keep yourself safe",
    ],
    steps: [
      {
        say: "For these last four lessons you make one real thing: a short local story told in words, sound and pictures. You keep it, and you can show it.",
        board: {
          title: "JOUR 301 · Lesson 13: Plan your project",
          lines: [
            "Choose one small story and one willing person",
            "Write the one-page plan",
            "Ask permission in writing",
            "Plan for your own safety",
          ],
        },
      },
      {
        say: "Here is the package. You will make all of it over four sittings, one lesson at a time. Each lesson's homework is one step of it.",
        board: {
          title: "The package",
          lines: [
            "A web story of 250 to 400 words",
            "A 60-second audio clip from your interview",
            "Three photos with captions and alt text",
            "A post and a subject line to reach readers",
            "A one-page plan to hold it together",
          ],
        },
      },
      { say: "Pick small. One person, one place, one change: a bakery's market stand, a club's fundraiser, a garden. Big topics fall apart in four sittings." },
      { say: "Choose someone easy to reach who is happy to talk. They must be an adult who agrees to be recorded and photographed. No minors without a parent's yes." },
      {
        check: {
          ask: "Which topic fits four short sittings?",
          replies: [
            "The housing crisis across your whole state",
            "A baker opening a Saturday market stand after a flood closed her shop",
            "Everything about the history of your school",
          ],
          right: 1,
          why: "It is one person, one place and one change, and a source who can be reached. The other two are far too big to report well in four sittings.",
        },
      },
      {
        say: "Now the one-page plan. Start with the story in one sentence. If you cannot say it in one sentence, you do not have a story yet.",
        board: {
          title: "The one-page plan",
          lines: [
            "The story in one sentence: who, what changed, why",
            "Your source, and a backup person to call",
            "Five open questions",
            "A shot list: wide, medium, close",
            "Your audience: who, where, what you want them to do",
          ],
        },
      },
      { say: "A good sentence sounds like this: “Rosa Delgado is moving her bakery to a Saturday market stand because a flood closed her downtown shop.”" },
      { say: "Write open questions that start with what, how or why. “Do you like baking?” gets a yes. “What was the morning after the flood like?” gets a story." },
      { say: "Notice what the sentence leaves out: no history of the market, no opinion. It holds one change and its reason, and that is what keeps a story small." },
      { say: "Ask permission properly. Say who you are, what the project is, where it will appear, how long you need, and that they may say no or stop at any time." },
      {
        check: {
          ask: "Your subject agrees by text to a 20-minute interview. What do you do with that text?",
          replies: [
            "Keep it with your project notes, as a record that she agreed",
            "Delete it, to keep your phone tidy",
            "Post it online to show you were invited",
          ],
          right: 0,
          why: "It is your record of consent. Keep it with the plan. Posting someone's private message would be unfair to her.",
        },
      },
      {
        say: "Safety matters in real reporting. Meet in a public place or by video, tell someone where you will be, and never go alone to a stranger's home.",
        board: {
          title: "Staying safe",
          lines: [
            "Meet in a public place, or by video",
            "Tell a friend or relative where you will be and when",
            "Do not go alone to a stranger's home",
            "Share no private details: addresses, numbers, plates",
            "Leave if anything feels wrong",
          ],
        },
      },
      { say: "Set your dates now. You have four sittings of about forty minutes: plan, gather, check, publish. Put them on your calendar today." },
      {
        lab: {
          title: "A plan clinic",
          at: 0,
          intro: "Come to the demonstration table. I have a student's first plan laid out. Let's find what is wrong with it, and fix it.",
          steps: [
            {
              do: "Read the first plan",
              see: "It says: “Story: local food. Source: someone at the market. Questions: Do you like your job? Is it hard? Are you busy?” There is no date, no name and no shot list.",
            },
            {
              do: "Find the biggest gap",
              ask: "What is the biggest problem with this plan?",
              replies: [
                "It has no specific story and no named source, so nothing can be reported",
                "It is too short to print",
                "It uses the word “local”",
              ],
              right: 0,
              why: "“Local food” is a topic, not a story, and “someone at the market” is nobody. A plan must name a person and a change.",
            },
            {
              do: "Fix the questions",
              ask: "Which question gets a story and not a yes or no?",
              replies: [
                "Is it hard to run a bakery?",
                "What happened to the shop the day after the flood?",
                "Do you like baking?",
              ],
              right: 1,
              why: "It asks for events, and the answer will have details. The other two can be answered with a word.",
            },
            {
              do: "Check the permission message",
              see: "The draft message says: “Hey, can I film you sometime?” It does not say who you are, where the film will appear or that she can say no. You rewrite it with all three.",
            },
            {
              do: "Set the dates",
              ask: "You have four sittings of about 40 minutes. Which schedule is most realistic?",
              replies: [
                "Do everything in one night, the night before it is due",
                "One sitting each: plan, gather, check, publish, spread over a couple of weeks",
                "Wait until you feel inspired",
              ],
              right: 1,
              why: "Spreading the work gives you time to reach your source, to cut and to fix. A single night leaves no room for a missed phone call.",
            },
          ],
          record: "In your own words: what makes a story plan something you can actually report?",
          after: "A named person, one change, open questions and dates. That is a plan you can act on tomorrow.",
        },
      },
      {
        code: {
          title: "Write your story sentence and questions",
          kind: "write",
          prompt: "Use Rosa Delgado's story. Write the story in one sentence naming her and why she is moving to a market stand, then a blank line, then three open questions, each on its own line, each starting with What, How, Why or Tell me.",
          starter: "Interview Rosa about the bakery.",
          tests: [
            { name: "Two paragraphs: the sentence, then the questions", paragraphs: [2, 2] },
            { name: "Names Rosa Delgado", uses: "Rosa Delgado" },
            { name: "Says the flood is the reason", uses: "flood", flags: "i" },
            { name: "Three question lines starting with What, How, Why or Tell me", count: "^(What|How|Why|Tell me)\\b", min: 3, flags: "im" },
            { name: "At least two question marks", count: "\\?", min: 2 },
            { name: "35 to 90 words in all", words: [35, 90] },
          ],
          hints: [
            "Sentence: Rosa Delgado is moving her bakery to a Saturday market stand because … the flood.",
            "Questions: What was the morning after the flood like? How did you decide to try the market? Why a stand and not a new shop?",
          ],
          solution: "Rosa Delgado is moving her bakery to a Saturday market stand because a flood closed her downtown shop.\n\nWhat was the morning after the flood like for you?\nHow did you decide to try the market?\nWhy a stand, and not a new shop?",
          review: "The first line should be a single sentence that names the person and states the change and the reason. The questions should be open ones that invite a story, not yes or no.",
          after: "That sentence and those questions are most of a plan. The rest is dates and a shot list.",
        },
      },
      {
        explain: {
          ask: "In your own words: what do you need before you can start reporting a story?",
          look: ["sentence", "source", "questions", "permission"],
          model: "A story in one sentence, a named adult source who agrees to talk, open questions, a shot list, permission in writing and a safe place to meet. Without them there is only a topic.",
        },
      },
      { pause: PAUSE },
      { say: "Plan well and the next three lessons are easier. Reach your source this week, and keep their answer." },
    ],
    recap: [
      "Choose a small local story: one person, one place, one change, and a willing adult source.",
      "Write a one-page plan: the story in a sentence, source, open questions, shot list and audience.",
      "Ask permission in writing: who you are, what and where, how long, and that they can say no.",
      "Stay safe: meet in public or by video, tell someone, and share no private details.",
    ],
    words: [
      { term: "package", means: "a story told in more than one form, such as text, audio and photos" },
      { term: "source", means: "a person or record that gives you information for a story" },
      { term: "open question", means: "a question that asks for a story, not a yes or no" },
      { term: "consent", means: "a person's clear agreement, such as to be recorded or photographed" },
      { term: "backup source", means: "a second person you can call if the first cannot talk" },
    ],
    homework: {
      deed: "Project step 1: choose your story, write the plan and ask permission",
      how: "1. Choose one adult near you with a small story: a shop, a club, a garden, a repair. 2. Write the story in one sentence. 3. Write five open questions and a shot list of a wide, a medium and a close. 4. Send a text or email asking for 20 minutes: who you are, what the project is, where it will appear, and that they can say no. 5. Put the plan, the message and any reply together in one folder. 35 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "jour301-14",
    title: "Your project: interview, record, shoot and draft",
    minutes: 14,
    goals: [
      "Open an interview with consent on tape and ask good follow-ups",
      "Shoot three usable photos and record sound",
      "Write a first draft while it is fresh",
    ],
    steps: [
      {
        say: "Today is the day you gather. You sit down with your source, record the interview, take your photos and write a first draft before it fades.",
        board: {
          title: "JOUR 301 · Lesson 14: Gather the material",
          lines: [
            "Prepare, then open with consent on tape",
            "Ask, listen and follow the surprise",
            "Shoot wide, medium and close",
            "Draft the same day",
          ],
        },
      },
      {
        say: "Pack the night before and check that everything works. A dead phone ends an interview faster than any hard question.",
        board: {
          title: "Before you go",
          lines: [
            "Phone charged, storage free, lens wiped",
            "Your plan and questions, on paper",
            "A pen and a notebook, in case the phone fails",
            "Your source's message agreeing to the interview",
            "A quiet corner picked for the interview",
          ],
        },
      },
      { say: "Start the recording and say who you are and why. Ask for consent on tape. After that, you can ease into your first questions." },
      {
        check: {
          ask: "You press record. What do you say first?",
          replies: [
            "Your first hard question, to catch her off guard",
            "Who you are, what the project is, and ask whether she agrees to be recorded",
            "Nothing. Start when she begins talking",
          ],
          right: 1,
          why: "Her yes on tape is your record, and the start tells her what to expect. A surprise opening makes a nervous person say less.",
        },
      },
      {
        say: "Start easy, ask open questions, follow what surprises you, and finish with the question most reporters swear by.",
        board: {
          title: "Interview moves",
          lines: [
            "Start easy: her name, her work, how long she has done it",
            "Ask open questions: what, how, why",
            "Follow the surprise: “What do you mean by that?”",
            "Ask for a detail: “Can you show me?”",
            "Last: “What did I not ask that I should have?”",
          ],
        },
      },
      { say: "Stay quiet after an answer. Silence makes people add more. Do not fill every gap, and do not talk over her, so each of you can be used separately." },
      { say: "Before you leave, confirm the spelling of her name, her age and her title, and record thirty seconds of room tone. Ask to record the place's sounds." },
      { say: "Put the phone close to her voice, microphone toward her, on a soft cloth so table taps stay out. Jot the timecodes of her best moments as you go." },
      { say: "Keep a pen and notebook anyway. If the phone fails, your notes are what is left." },
      {
        check: {
          ask: "You are home and realize you never asked how to spell her last name. What do you do?",
          replies: [
            "Guess from how it sounds",
            "Message her and ask, and use the spelling she gives",
            "Copy whatever her social media account says",
          ],
          right: 1,
          why: "A wrong name is an error in your story, and an insult to her. Ask. A quick message is normal and shows care.",
        },
      },
      {
        say: "Photos next. Shoot a wide, a medium and a close, with light on her face. Take many frames and choose later, and ask before you photograph anyone else.",
        board: {
          title: "The three photos",
          lines: [
            "Wide: the place, with her small in it",
            "Medium: her at work, doing the thing",
            "Close: her hands or an object that tells the story",
            "Light on the face, no window behind her",
            "Skip children; get consent from anyone identifiable",
          ],
        },
      },
      { say: "Write down who is in each photo and what they are doing as you shoot. Captions come from notes, not from memory." },
      {
        lab: {
          title: "A practice interview",
          at: 1,
          intro: "Step into the booth. Kofi has recorded a student's first interview. Let's listen for what went right, and wrong.",
          steps: [
            {
              do: "Play the opening",
              see: "The student says: “So, tell me about the bakery.” There is no hello, no explanation of the project and no consent. The recorder was started three seconds before.",
            },
            {
              do: "Decide what is missing",
              ask: "What should the student have done first?",
              replies: [
                "Said who she is, what the project is, and asked for permission on the recording",
                "Asked about the flood right away",
                "Waited for the baker to begin",
              ],
              right: 0,
              why: "Starting with consent protects both people and puts her yes on tape. The flood question can wait until she is comfortable.",
            },
            {
              do: "Play the middle",
              see: "The baker says, “After the flood, I wasn't sure I'd bake again.” The student says, “Cool. So, next question: how long have you been open?”",
            },
            {
              do: "Pick the better follow-up",
              ask: "Which would have drawn out the story?",
              replies: [
                "“Cool. How long have you been open?”",
                "“What made you unsure? Can you tell me about that day?”",
                "“Did you think about quitting?”",
              ],
              right: 1,
              why: "It follows her surprise and asks for the day in her own words. The last question can be answered with a yes.",
            },
            {
              do: "Play the end",
              see: "The student says “Thanks!” and stops the recording. She never asked about spellings or about room tone, and she never asked whether she had missed anything.",
            },
          ],
          record: "In your own words: what are the three things you will do differently in your own interview?",
          after: "A good interview is mostly listening and following. The plan only gets you started.",
        },
      },
      {
        say: "Draft the same day, while it is fresh. It does not have to be good. It has to exist, so next time you are fixing it, not facing a blank page.",
        board: {
          title: "A first draft of the web story",
          lines: [
            "Headline and a two-sentence first paragraph",
            "The best quote, with attribution",
            "Two plain subheads",
            "What happens next, at the end",
            "Mark anything unverified with ???",
          ],
        },
      },
      {
        code: {
          title: "Write your consent opening",
          kind: "write",
          prompt: "Write what you will say as the recording starts, in 25 to 70 words and two to four sentences. Say who you are, what the project is, that you are recording, and ask for permission. Say she may stop at any time.",
          starter: "Hi, can I interview you?",
          tests: [
            { name: "Says who you are", uses: "I'm|I am|my name is", flags: "i" },
            { name: "Says it is a recording", uses: "record", flags: "i" },
            { name: "Asks for permission", uses: "permission|agree|okay|OK|alright|all right", flags: "i" },
            { name: "Says she can stop", uses: "stop|end|pause", flags: "i" },
            { name: "Says what it is for", uses: "story|project|article", flags: "i" },
            { name: "Two to four sentences", sentences: [2, 4] },
            { name: "25 to 70 words", words: [25, 70] },
          ],
          hints: [
            "Start with your name and what you are working on: a short story about her bakery.",
            "Then say you are recording, ask whether that is okay, and say she can stop at any time.",
          ],
          solution: "Hi, I'm Sam Lee, and I'm working on a short story about your bakery for a journalism class. I'm recording this interview, and the story may be posted online. Do I have your permission to record, knowing you can stop at any time?",
          review: "The opening should say who you are and what the project is, state that you are recording, ask clearly for permission and tell her she can stop whenever she wants.",
          after: "Said clearly and kindly, that takes thirty seconds. It protects you both for the whole interview.",
        },
      },
      {
        explain: {
          ask: "In your own words: what do you do in the interview to get a story and not just answers?",
          look: ["open", "follow", "silence", "detail"],
          model: "Ask open questions and follow what surprises you. Stay quiet after an answer so the person adds more, ask for a detail or to be shown something, and end by asking what you missed.",
        },
      },
      { pause: PAUSE },
      { say: "Do the interview this week while the plan is fresh, and write the rough draft that night. Tomorrow's fixing is easier." },
    ],
    recap: [
      "Open the recording with who you are, what the project is and her consent. Then start easy.",
      "Ask open questions, follow the surprise, stay quiet after answers and ask what you missed.",
      "Confirm spellings, ages and titles, record room tone, and shoot a wide, a medium and a close.",
      "Draft the same day, marking anything unchecked, so the next step is fixing, not starting.",
    ],
    words: [
      { term: "follow-up", means: "a question that builds on what the person just said" },
      { term: "consent on tape", means: "a person's agreement to be recorded, captured on the recording itself" },
      { term: "first draft", means: "a rough version written to get the material down" },
      { term: "room tone", means: "thirty seconds of a place's own sound, used to fill gaps in editing" },
      { term: "unverified", means: "a fact you have not yet checked and must not publish yet" },
    ],
    homework: {
      deed: "Project step 2: interview, record, photograph and write a rough draft",
      how: "1. Meet your source in a public place or by video. 2. Start the recording, say who you are and what it is for, and ask for her permission. 3. Ask your questions and follow up, then ask what you missed. Confirm the spelling of her name, her age and title. 4. Take a wide, a medium and a close photo, with notes on who and what. 5. That night, write a rough draft, aiming for 250 words (it can be messy), marking anything unchecked with ???. Plan about 20 minutes with her, 10 for photos and 15 for the draft: 45 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "jour301-15",
    title: "Your project: check, cut and make it accessible",
    minutes: 14,
    goals: [
      "Fact-check a draft against your notes and recording",
      "Cut the audio to about a minute and write alt text and captions",
      "Test the whole package on a phone",
    ],
    steps: [
      {
        say: "A draft is not a story until it is checked. Today you go through what you made like a skeptical editor, and then you make it usable by everyone.",
        board: {
          title: "JOUR 301 · Lesson 15: Check and improve",
          lines: [
            "Fact-check every name, number and quote",
            "Cut the audio to a minute",
            "Alt text, captions and a transcript",
            "Test on a phone, then fix",
          ],
        },
      },
      {
        say: "Start with the fact-check. Go through the draft line by line with your notes and recording open, and tick off every fact.",
        board: {
          title: "The fact-check pass",
          lines: [
            "Every name, age and title, against your notes",
            "Every date, place and number",
            "Every quote, against the recording",
            "Every claim: who said it, and can you check it?",
            "Anything marked ???: confirm it or cut it",
          ],
        },
      },
      { say: "Check quotes against the audio, never against your memory. Quotation marks promise the exact words, and a small change can change the meaning." },
      {
        check: {
          ask: "Her tape says “about forty customers.” Your draft says “dozens of customers.” What do you do?",
          replies: [
            "Leave it. Dozens is close enough",
            "Change it to “hundreds,” because it sounds better",
            "Use her number, and attribute it: she says about forty customers",
          ],
          right: 2,
          why: "Use the number she gave, and say it is hers. Rounding up changes the fact, and an inflated number is the first thing readers doubt.",
        },
      },
      { say: "Read the draft aloud once. Your ear catches clumsy sentences and missing words that your eye skips right over." },
      { say: "If you cannot confirm a fact, cut it. A smaller story that is right beats a bigger one with a doubt in it." },
      { say: "Then ask your source to check the facts, such as names, dates and numbers. That is fact-checking, not approval. You decide what the story says." },
      {
        say: "Now make it usable by everyone. That means words for pictures, text for sound and captions for video.",
        board: {
          title: "The accessibility pass",
          lines: [
            "Alt text on every photo, one plain sentence",
            "A transcript of the audio, even a rough one",
            "Captions on any video",
            "Subheads in order, and links that say where they go",
            "No information carried by color alone",
          ],
        },
      },
      { say: "Alt text says what is in the picture for someone who cannot see it, like “Rosa Delgado hands a loaf across a market stand.” Skip “image of.”" },
      {
        check: {
          ask: "Which is the best alt text for the photo of Rosa handing a loaf to a customer?",
          replies: [
            "Image of a bakery",
            "Rosa Delgado hands a loaf of bread across her market stand to a customer",
            "IMG_2043.jpg",
          ],
          right: 1,
          why: "It says who, what and where in one plain sentence. The first is vague, and a file name tells a screen reader user nothing.",
        },
      },
      {
        say: "Cut the audio to about a minute: a short intro, attribution first, her two best clips and a closing line. Match levels and listen for clipping.",
        board: {
          title: "Cutting the one-minute audio",
          lines: [
            "Open with her voice or a sound of the place",
            "Intro of two short sentences, attribution first",
            "Two clips of 10 to 20 seconds each",
            "Keep short pauses, and room tone under each join",
            "Listen on earbuds and on a speaker",
          ],
        },
      },
      { say: "A transcript can start from software. Then you listen again and fix the names, the numbers and every word that is wrong." },
      { say: "Then test it all on your phone. Read the headline, scroll with your thumb, play the audio, and look at the photos. Fix whatever annoys you." },
      {
        lab: {
          title: "A check of the package",
          at: 0,
          intro: "Come to the demonstration table. A student's whole package is laid out. Let's go through it with the checklist.",
          steps: [
            {
              do: "Read the draft against the notes",
              see: "The draft says the bakery opened “in 2019” and the stand will open “on Sundays.” The notes say 2018 and Saturdays. A quote reads “I never thought I'd bake again,” and the tape says “I wasn't sure I'd bake again.”",
            },
            {
              do: "Choose the fix",
              ask: "What do you change?",
              replies: [
                "Nothing. The reader will not notice",
                "The year and the day to match the notes, and the quote to match the tape",
                "Only the quote, since quotes matter most",
              ],
              right: 1,
              why: "Every fact and every quote has to match the source. A reader who knows the bakery will catch the year, and the tape shows the quote.",
            },
            {
              do: "Check the photos",
              see: "The three photos have the file names IMG_2041, IMG_2042 and IMG_2043 and no alt text. One caption says “A great afternoon at the market.”",
            },
            {
              do: "Fix the caption",
              ask: "What is the best fix for the caption?",
              replies: [
                "Keep it. It sets a mood",
                "Rewrite it with names, present tense and context, and no opinion words",
                "Delete the caption",
              ],
              right: 1,
              why: "A caption names who is shown and what they are doing. “Great” is an opinion and tells the reader nothing.",
            },
            {
              do: "Test on a phone",
              see: "On the phone, the headline is cut off after 38 characters, the audio is quiet and the first photo takes four seconds to load. You shorten the headline, raise the audio and shrink the photo's file size.",
            },
          ],
          record: "In your own words: which checks found the errors that reading alone would have missed?",
          after: "Checking against the source and checking on the device are different checks, and each finds different mistakes.",
        },
      },
      {
        code: {
          title: "Alt text and a caption",
          kind: "write",
          prompt: "Photo: Rosa Delgado, 34, hands a loaf to customer Tom Reyes, 71, at the market stand she opened after a flood closed her shop. Write the alt text on one line (20 to 120 characters), a blank line, then a two-sentence caption: present tense, then context.",
          starter: "Image of a bakery\n\nA great afternoon at the market.",
          tests: [
            { name: "Alt text alone on the first line, 20 to 120 characters", uses: "^[^\\n]{20,120}\\n\\s*\\n" },
            { name: "Two paragraphs: the alt text, then the caption", paragraphs: [2, 2] },
            { name: "No “image of” or “photo of”", lacks: "image of|picture of|photo of|photograph of", flags: "i" },
            { name: "Names Rosa Delgado and Tom Reyes", uses: "Rosa Delgado[\\s\\S]*Tom Reyes|Tom Reyes[\\s\\S]*Rosa Delgado" },
            { name: "Gives both ages in the caption", uses: "34[\\s\\S]*71" },
            { name: "Gives the context: the flood", uses: "flood", flags: "i" },
            { name: "No opinion words", lacks: "\\b(great|nice|beautiful|lovely)\\b", flags: "i" },
            { name: "30 to 75 words in all", words: [30, 75] },
          ],
          hints: [
            "Alt text: who and what in one plain sentence, such as “Rosa Delgado hands a loaf across her market stand to a customer.”",
            "Caption: sentence one names both people with ages and what they do. Sentence two gives the flood context.",
          ],
          solution: "Rosa Delgado hands a loaf across her market stand to a customer\n\nRosa Delgado, 34, hands a loaf to customer Tom Reyes, 71, at her market stand. She opened the stand after a flood closed her downtown shop.",
          review: "The alt text should say who and what in one plain sentence without “image of.” The caption should name both people with ages in present tense, then give the context in past tense.",
          after: "The alt text serves a reader who cannot see the photo, and the caption serves everyone else.",
        },
      },
      {
        note: {
          prompt: "List the five facts in your own draft that you will check against your notes or recording, and how.",
          example: "Her age (notes). The year the bakery opened (ask her). The quote about the flood (listen to the tape at 06:40). The market's fee (the market's website).",
        },
      },
      { pause: PAUSE },
      { say: "Checking is the part nobody sees, and the part that makes people trust you. Do it fully, and fix what you find." },
    ],
    recap: [
      "Fact-check line by line: names, ages, dates, numbers and every quote against the recording.",
      "Ask your source to check facts. That is checking, not approval, and you decide the story.",
      "Write alt text, a rough transcript and captions, and cut the audio to about a minute with matched levels.",
      "Test on a phone, because each device shows different problems. Fix what annoys you.",
    ],
    words: [
      { term: "fact-check", means: "checking every fact in a story against a reliable source" },
      { term: "alt text", means: "a short written description of a photo, read by screen readers" },
      { term: "transcript", means: "the written words of an audio piece" },
      { term: "accessibility", means: "making work usable by people with different abilities" },
      { term: "verify", means: "to confirm that something is true with a source" },
    ],
    homework: {
      deed: "Project step 3: fact-check, cut the audio and add alt text and captions",
      how: "1. Check every name, age, date, number and quote in your draft against your notes and recording, and fix each. 2. Ask your source to confirm the facts only, such as names, dates and numbers. 3. Cut the audio to about 60 seconds, with a two-sentence intro, two clips and room tone, and paste a rough transcript of it into your notes. 4. Write alt text and a two-sentence caption for each photo. 5. Read and listen to it all on your phone, and fix three things. About 45 minutes; if the audio runs long, finish it in your next sitting.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "jour301-16",
    title: "Your project: publish it and tell people about it",
    minutes: 13,
    goals: [
      "Publish or share the package honestly and carefully",
      "Describe it for a portfolio and write a true résumé line",
      "Say what you did in thirty seconds and choose what to learn next",
    ],
    steps: [
      {
        say: "You have a checked package. Today you finish: put it where people can see it, learn to describe it truthfully, and plan what comes next.",
        board: {
          title: "JOUR 301 · Lesson 16: Finish and show it",
          lines: [
            "A last check, then publish or share",
            "Reach the audience you named",
            "A portfolio entry and a résumé line",
            "A 30-second way to say it",
          ],
        },
      },
      {
        say: "Run a last checklist before anything goes live. Many mistakes get through at this point, because everyone is tired and excited.",
        board: {
          title: "The last check",
          lines: [
            "Facts, names and spelling checked",
            "Permission still in your folder",
            "Alt text, captions and a transcript added",
            "No private details: address, phone, plates",
            "Your name and a way to reach you on the page",
          ],
        },
      },
      { say: "Choose the place for the audience you named in the plan. That might be a free blog, a newsletter, or a link sent to your source and a few neighbors." },
      { say: "If you are unsure about posting publicly, share privately first. A link to a few people gives you feedback with no risk to your source." },
      { say: "Tell your source before it goes up, and send her the link after. She trusted you with her story, and she should never learn of it from a stranger." },
      {
        check: {
          ask: "Before you post, your source asks to change an opinion she gave. What is the best response?",
          replies: [
            "Refuse. Everything she said is yours now",
            "Listen, check the tape, and change it if she was misquoted or a fact was wrong",
            "Delete the story to avoid the conflict",
          ],
          right: 1,
          why: "If you got it wrong, fix it. If she only regrets what she said, you decide, kindly and fairly. Never promise approval you cannot give.",
        },
      },
      {
        say: "Then reach readers. Use the post and subject line from the audience plan. They should promise only what the story delivers.",
        board: {
          title: "Reaching the audience",
          lines: [
            "Post: the news or the human detail, a photo, a link",
            "Subject line: short, specific, under 50 characters",
            "Send it where your named reader already looks",
            "Answer replies, and fix errors in public",
            "Check one number after a few days",
          ],
        },
      },
      { say: "Look at the results a few days later. Note who read it, who replied, and whether anyone found an error. Then fix it, in the open." },
      { say: "Keep a copy of everything: the story, the audio, the photos, the plan and the permission. This folder is your proof of work." },
      {
        say: "Now describe it for others. A portfolio entry has a title, a link, a line about the work, your role and the tools you used.",
        board: {
          title: "A portfolio entry",
          lines: [
            "Title and link",
            "One line: what it is and who it is for",
            "Your role: reporter, writer, audio, photo, producer",
            "Tools used: phone, Audacity, a free blog",
            "One thing you would do differently",
          ],
        },
      },
      { say: "A résumé line starts with a verb and tells what you did, with a real number if you have one. Only claim what you did, and what happened." },
      { say: "In an interview, you will be asked about it. Say it in thirty seconds: the problem, what you did, the result and what you learned." },
      {
        check: {
          ask: "Which résumé line is the best for this project?",
          replies: [
            "Responsible for helping with a news project",
            "Reported, recorded and published a 350-word local story with audio and photos",
            "Experienced in all areas of digital journalism",
          ],
          right: 1,
          why: "It starts with action verbs and says exactly what was made. The first is vague, and the third claims more than one project could show.",
        },
      },
      {
        lab: {
          title: "A mock interview",
          at: 0,
          intro: "Come to the demonstration table. I'll play an editor who has your portfolio open. Let's practice answering her questions.",
          steps: [
            {
              do: "Hear the editor's first question",
              see: "She says, “I see you made a local story package. Tell me about it.” She is smiling and has your link open on her screen.",
            },
            {
              do: "Choose your thirty-second answer",
              ask: "Which answer is best?",
              replies: [
                "“It was a lot of work. I learned a lot.”",
                "“I reported a baker's recovery: interview, photos, audio. I learned to check quotes.”",
                "“It is on my page. You can look at it.”",
              ],
              right: 1,
              why: "It names the story, what you did and one thing you learned. The others give her nothing to work with.",
            },
            {
              do: "Hear the hard question",
              see: "She asks, “What went wrong, and what would you change?” You remember that your first draft had the wrong year, which the fact-check caught.",
            },
            {
              do: "Choose the honest answer",
              ask: "How do you answer?",
              replies: [
                "“Nothing went wrong.”",
                "“My draft had the wrong year. The fact-check caught it, so now I check numbers first.”",
                "“It was my source's fault.”",
              ],
              right: 1,
              why: "A mistake caught and fixed shows you have a process. Editors trust people who can name an error without making excuses.",
            },
            {
              do: "Hear her last question",
              see: "She asks, “What do you want to learn next?” You say you want to learn to verify documents and data, which is the next class.",
            },
          ],
          record: "In your own words: what is the one thing from this project you would say first in an interview?",
          after: "A project plus a clear thirty-second story is worth more than a long list of skills.",
        },
      },
      {
        code: {
          title: "Write your résumé line",
          kind: "write",
          prompt: "Write one résumé line of 20 to 50 words about a local story package you made: start with an action verb (Reported, Wrote, Produced or Recorded), say what you made and its parts, and include at least one real number.",
          starter: "Responsible for helping with a story.",
          tests: [
            { name: "Starts with an action verb", uses: "^(Reported|Wrote|Produced|Recorded|Created|Published|Researched|Interviewed|Shot|Photographed|Edited|Built|Planned|Designed|Led)\\b" },
            { name: "Includes a number", uses: "\\d" },
            { name: "Mentions a story or article", uses: "story|article|package", flags: "i" },
            { name: "Mentions audio or photos or video", uses: "audio|photo|video|podcast", flags: "i" },
            { name: "No filler phrases", lacks: "responsible for|helped with|assisted with|experienced in", flags: "i" },
            { name: "20 to 50 words", words: [20, 50] },
          ],
          hints: [
            "Start with a verb such as Reported, and say what you made and its parts.",
            "Add a number you can back up: a word count, a length in seconds, how many photos or people.",
          ],
          solution: "Reported, recorded and published a 350-word local story about a bakery's flood recovery, with a 60-second audio clip and three captioned photos; shared with 30 neighbors.",
          review: "The line should start with an action verb, say exactly what was made with its parts and include real numbers that the student can back up. It should have no filler.",
          after: "Every word on that line is something you can prove, and that is what makes it work.",
        },
      },
      {
        explain: {
          ask: "In your own words: what makes a project worth showing to an employer or a school?",
          look: ["real", "checked", "role", "learned"],
          model: "It is real, finished and checked. It shows exactly what you did, with the folder to back it up, and you can explain what you learned and what you would change.",
        },
      },
      { pause: PAUSE },
      { say: "Next steps: JOUR 302 for investigation and data, and JOUR 202 for law and ethics. And make one package a month. Practice is how this gets good." },
    ],
    recap: [
      "Do a last check of facts, permission, accessibility and private details, then publish or share it carefully.",
      "Tell your source first, send her the link and answer replies and corrections in public.",
      "Describe the work in a portfolio entry and a résumé line that start with a verb and claim only what you did.",
      "Say it in thirty seconds: the problem, what you did, the result and what you learned. Then make another.",
    ],
    words: [
      { term: "portfolio", means: "a page of your best work, each with a line about what you did" },
      { term: "résumé line", means: "one short bullet about work you did, starting with an action verb" },
      { term: "proof of work", means: "the folder of files that shows you really made something" },
      { term: "action verb", means: "a verb that says what you did, such as reported or produced" },
      { term: "feedback", means: "honest comments from readers that help you improve" },
    ],
    homework: {
      deed: "Project step 4: publish or share it, and write your portfolio line",
      how: "1. Run the last checklist from the board on your package. 2. Tell your source, then publish on a free site or send a private link to three people, with your post and a subject line under 50 characters. 3. Write a portfolio entry: title, link, one line, your role and tools. 4. Write a résumé line with real numbers. 5. Practice your thirty-second answer aloud and record it. 40 minutes.",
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
  {
    ask: "A city's press release says its new program “will dramatically improve safety.” What should your story do with that line?",
    replies: [
      "Print it as fact in the first paragraph",
      "Leave out every claim the release makes",
      "Attribute it to the city, and look for evidence behind it",
      "Move it into the headline",
    ],
    right: 2,
    why: "A claim belongs to whoever made it. Attribute it, and test it. Printing it as fact makes you the sender's megaphone.",
  },
  {
    ask: "A farmer says, “I thought we'd recover, but not this year.” Which trim of that line is honest?",
    replies: [
      "“I thought we'd recover, but not this year,” with a stumble before it removed",
      "“I thought we'd recover.”",
      "“We'd recover this year.”",
      "“I thought we'd recover” with “not this year” placed at the end of the piece",
    ],
    right: 0,
    why: "Cutting a stumble keeps the meaning. Dropping or moving “but not this year” reverses or changes what he meant.",
  },
  {
    ask: "A reader's flood photo turns up in a reverse image search from a story three years ago. What do you do?",
    replies: [
      "Run it with a new caption saying it is from this week",
      "Don't run it as new. Tell the reader why, and ask for their own photos",
      "Run it, and add a correction if anyone notices",
      "Run it with “file photo” in tiny type",
    ],
    right: 1,
    why: "A recycled picture misleads readers. Explain kindly to the sender, and ask for something real from this event.",
  },
  {
    ask: "Your newsletter list grew from 2,000 to 2,300 subscribers in a month. What is the growth?",
    replies: [
      "13%",
      "30%",
      "300%",
      "15%",
    ],
    right: 3,
    why: "The change is 300, and 300 ÷ 2,000 is 0.15, so 15%. Divide by the old number, not the new one.",
  },
  {
    ask: "You published that 40 homes lost water. The utility now says 400. What do you do?",
    replies: [
      "Change the number quietly",
      "Fix the number and add a correction note saying what changed",
      "Leave it, and let the next update show 400",
      "Delete the story and publish a new one",
    ],
    right: 1,
    why: "Correct openly so readers who saw the old number can see what changed. Quiet edits and deletions cost trust.",
  },
  {
    ask: "You will interview someone by phone in another state. What is the safest practice for recording?",
    replies: [
      "Assume one person's consent is enough everywhere",
      "Record without telling them, to keep the voice natural",
      "Tell them you are recording, and get their yes on the recording",
      "Record only if you are sure the call is legal in your own state",
    ],
    right: 2,
    why: "Recording laws differ by state, and some require every party's consent. Telling people and getting their yes is safe everywhere.",
  },
  {
    ask: "Auto-captions on your council video spelled a speaker's name wrong and changed “$4” to “for.” What do you do?",
    replies: [
      "Publish them. Software is usually right",
      "Skip captions, since people will turn the sound on",
      "Delete the speaker from the video",
      "Read every line, and correct the names and numbers by hand",
    ],
    right: 3,
    why: "Auto-captions fail most on names and numbers, which are the facts that matter. Read and fix them before you publish.",
  },
  {
    ask: "Sign-ups rose from 1,000 to 1,100 during a two-week series. Which is the honest line for your editor?",
    replies: [
      "Sign-ups rose 10%, a modest gain. Two weeks is a short test",
      "Sign-ups exploded during the series",
      "The series failed, because the gain was small",
      "Sign-ups rose 100%",
    ],
    right: 0,
    why: "A hundred more on a base of a thousand is 10%. State it plainly with a caveat. Hype and gloom both misreport it.",
  },
  {
    ask: "Which interview opening is best when you press record for a student project?",
    replies: [
      "Your hardest question, to catch her off guard",
      "“So, tell me about the bakery.”",
      "Who you are, what the project is, and asking if she agrees to be recorded",
      "Nothing. Wait for her to start talking",
    ],
    right: 2,
    why: "Her agreement on tape protects you both, and a clear start makes her comfortable. A surprise opening can make a nervous person say less.",
  },
  {
    ask: "Which résumé line is best for a first local story package?",
    replies: [
      "Responsible for helping with a news project",
      "Reported, recorded and published a 350-word local story with audio and three captioned photos",
      "Experienced in all areas of digital journalism",
      "Passionate about telling stories that matter",
    ],
    right: 1,
    why: "It begins with action verbs and says exactly what was made. The others are vague or claim far more than one project shows.",
  },
];
