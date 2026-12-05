// NURS 310 — Evidence-Based Nursing Practice. Professor Andre Villaverde, the
// Rounds Room in the Teaching Infirmary at Heartsease (stations: the
// demonstration table, the evidence board; Carla the returning nurse). For the
// working RN: writing a clinical question in PICO form and knowing what kind of
// question it is, searching CINAHL / PubMed / Cochrane and rating the level of
// evidence, the models that carry evidence onto a unit (Iowa, Johns Hopkins,
// ACE Star; Lewin), and measuring a change (outcome, process and balancing
// measures, rates, the run chart) and keeping it going. Introductory level;
// U.S. practice. HSCI 203 already taught how to read and appraise a study, so
// this class uses that and does not repeat it. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs310-1',
    title: 'Asking a clinical question (PICO)',
    minutes: 13,
    goals: [
      'Tell a background question from a foreground question',
      'Turn a worry from your unit into a clinical question in PICO form',
      'Match the kind of question to the kind of study that can answer it',
    ],
    steps: [
      {
        say: 'Welcome to NURS 310. I’m Professor Villaverde. Sit down, tired as you are. Today we start where all evidence-based practice starts: with a question.',
        board: {
          title: 'NURS 310 · Lesson 1: Asking a Clinical Question',
          lines: [
            'Background questions and foreground questions',
            'PICO: Patients, Intervention, Comparison, Outcome',
            'Five kinds of clinical question',
            'Which study can answer which question',
          ],
        },
      },
      { say: 'Every unit has habits. “We always do it this way.” “The night nurse showed me.” Some habits are sound. Some are just old.' },
      { say: 'Evidence-based practice does not mean throwing habits out. It means checking them, and you can only check what you can ask clearly.' },
      {
        say: 'There are two kinds of question. You already ask both every shift.',
        board: {
          title: 'Two kinds of clinical question',
          lines: [
            'BACKGROUND: asks for general facts. Who, what, why, how.',
            '  “What causes a pressure injury?”  (a textbook answers it)',
            'FOREGROUND: asks you to choose between actions.',
            '  “Does turning every 2 hours beat every 4 hours?”',
            'Evidence searches are for foreground questions.',
          ],
        },
      },
      { say: 'Background questions build knowledge, and a textbook or a drug reference is the right place. Foreground questions decide what you do tomorrow.' },
      {
        check: {
          ask: 'Which of these is a foreground question?',
          replies: [
            'What is the normal range for a potassium level?',
            'In adults on dialysis, does a medicated dressing, compared with plain, lower infections?',
            'How does insulin lower blood sugar?',
            'What does a pressure injury look like at stage 2?',
          ],
          right: 1,
          why: 'It compares two actions for a named group and names a result. The other three ask for facts that a reference book already holds.',
        },
      },
      {
        say: 'A foreground question has four parts. You met PICO in research class. Now it becomes a working tool, the way a stethoscope is.',
        board: {
          title: 'PICO',
          lines: [
            'P  Patient or problem: who, in what setting, with what risk',
            'I  Intervention: the action you are thinking of taking',
            'C  Comparison: usual care, no treatment, or another option',
            'O  Outcome: a result you can count or measure',
            'Often a T: over what Time (PICOT)',
          ],
        },
      },
      { say: 'Be specific, because the question becomes your search. “Patients” matches every study ever written. “Adults over 65 on a medical unit” does not.' },
      { say: 'The outcome must be measurable. “Better care” is a hope. “Falls per 1,000 patient-days” is a number you can compare.' },
      {
        say: 'Let me do one slowly, from a real worry to a question you could search.',
        board: {
          title: 'From a worry to a question',
          lines: [
            'Worry: “Do we really need hourly rounding on nights?”',
            'P: hospitalized adults on a medical-surgical unit',
            'I: scheduled hourly rounding',
            'C: rounding as needed (usual care)',
            'O: falls per 1,000 patient-days, over 3 months',
          ],
        },
      },
      { say: 'Now read it as one sentence: “In hospitalized adults, does hourly rounding, compared with rounding as needed, lower falls over three months?”' },
      {
        check: {
          ask: 'A question reads: “In women in labor, does a warm compress, compared with none, reduce perineal tears?” What is the C?',
          replies: ['Women in labor', 'A warm compress', 'Perineal tears', 'No compress'],
          right: 3,
          why: 'C is the comparison, here doing nothing extra. Women in labor are P, the warm compress is I, and perineal tears are O.',
        },
      },
      {
        say: 'Not every question asks “does it work?” The kind of question decides which study can answer it.',
        board: {
          title: 'Kind of question → best study',
          lines: [
            'Therapy or prevention: does X work? → randomized trial',
            'Diagnosis or screening: does the test work? → accuracy study',
            'Prognosis: what will happen to them? → cohort study',
            'Harm or cause: does X hurt? → cohort or case-control',
            'Meaning: what is it like? → qualitative study',
          ],
        },
      },
      { say: 'You cannot randomize people to smoke to see if it harms them. For harm we watch exposed groups: a cohort or case-control study.' },
      {
        lab: {
          title: 'Carla’s card: worry into question',
          at: 0,
          intro: 'Come to the demonstration table. Carla has written her unit’s worry on a card. We will turn it into a question you can search.',
          steps: [
            {
              do: 'Read Carla’s card',
              see: 'It says: “Our older patients keep getting up alone and falling. Someone said bed alarms fix that.” It is a worry. It is not a question yet.',
            },
            {
              do: 'Choose the patients (P)',
              ask: 'Which wording makes the best P for this question?',
              replies: ['Patients', 'Adults over 65 admitted to a medical unit', 'Older people at risk of anything'],
              right: 1,
              why: 'A good P names who: age, setting and risk. “Patients” fits everyone, so no one study can answer it.',
            },
            {
              do: 'Choose the I and the C',
              ask: 'Which pair is a real intervention and comparison?',
              replies: ['Bed alarms; usual fall precautions without alarms', 'Bed alarms; falls', 'Safety; no safety'],
              right: 0,
              why: 'You can do one action, and you know what you do now. “Falls” is an outcome, and “safety” cannot be measured.',
            },
            {
              do: 'Choose the outcome (O)',
              ask: 'Which outcome could a study count?',
              replies: ['Safer patients', 'Nurses feeling more at ease', 'Falls per 1,000 patient-days'],
              right: 2,
              why: 'A count over time with a clear denominator can be compared. “Safer” and “at ease” are feelings that no one can total.',
            },
            {
              do: 'Say it as one question',
              see: 'In adults over 65 on a medical unit, do bed alarms, compared with usual fall precautions, lower falls per 1,000 patient-days? Carla says, “Now I know what to type in the box.”',
            },
          ],
          record: 'In your own words: why does a vague question make a poor search?',
          after: 'Nothing here was hard. The skill is the habit of not stopping at the worry.',
        },
      },
      { say: 'Your turn to write one. Take your time, and think about each part as you go.' },
      {
        code: {
          title: 'Write a PICO question',
          kind: 'write',
          prompt: 'Nurses on a surgical unit wonder whether chewing gum after abdominal surgery gets the bowels moving sooner. Write that as ONE PICO question: who, what you do, the comparison, and an outcome you can time or count.',
          starter: 'Is gum good for patients after surgery?',
          tests: [
            { name: 'One sentence ending in a question mark', sentences: [1, 1] },
            { name: 'Ends with a question mark', uses: '\\?\\s*$' },
            { name: 'Specific enough: between 18 and 60 words', words: [18, 60] },
            { name: 'Names a comparison (compared with, versus, instead of…)', uses: '\\b(compared (with|to)|versus|vs\\.?|instead of|rather than)\\b', flags: 'i' },
            { name: 'Gives a measurable outcome (time, number, rate…)', uses: '\\b(time|number|rate|days|hours|percent|length)\\b', flags: 'i' },
            { name: 'No vague words (good, better, safer, improve)', lacks: '\\b(good|better|safer|improve[sd]?|well)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the people: adults, what happened to them, where they are. “In adults recovering from…”',
            'Then the I and the C in one stretch: “does chewing gum, compared with…” what?',
            'End with an outcome you could put a clock or a count on, such as the time to the first bowel movement.',
          ],
          solution: 'In adults recovering from abdominal surgery, does chewing gum after the operation, compared with no gum, shorten the time to the first bowel movement?',
          review: 'The professor looks for a specific P (who, setting), a real intervention, a real comparison (no gum or usual care) and an outcome that can be measured. No vague words like better.',
          after: 'That is a question a librarian could search in one sitting. It is also a question your manager could not wave away.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says, “Why bother with PICO? I’ll just search for ‘hand hygiene.’” What would you tell her?',
          look: ['specific', 'compare', 'outcome', 'search', 'population'],
          model: 'A single topic gives thousands of results on every side of it. PICO forces me to say who, what I would change, what I compare it with and what result I will measure, so the search and the answer both fit my unit.',
        },
      },
      { say: 'Next time: where the answers live, and how to tell a strong study from a weak one. Bring the question you wrote today.' },
    ],
    recap: [
      'Background questions ask for facts. Foreground questions choose between actions, and those are the ones you search.',
      'PICO: patient or problem, intervention, comparison, outcome, often with a time. Be specific, and make the outcome measurable.',
      'The kind of question decides the best study: trials for therapy, cohorts for prognosis and harm, qualitative studies for meaning.',
    ],
    words: [
      { term: 'foreground question', means: 'a question that compares actions for a named group and names a result' },
      { term: 'background question', means: 'a question asking for general facts, answered by a reference book' },
      { term: 'PICO', means: 'patient or problem, intervention, comparison, outcome: the parts of a clinical question' },
      { term: 'PICOT', means: 'PICO plus a time frame for the outcome' },
      { term: 'comparison', means: 'what the intervention is measured against: usual care, no treatment or another option' },
      { term: 'outcome', means: 'a result that can be counted or measured, such as falls per 1,000 patient-days' },
    ],
    homework: {
      deed: 'Turn one habit from your unit into a PICO question',
      how: 'Pick one routine you have wondered about: how often to turn, a dressing type, a handoff method. Write it as one PICO sentence with a measurable outcome. Then spend ten minutes in PubMed typing its main nouns, and note what kinds of study you see.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs310-2',
    title: 'Searching databases and levels of evidence',
    minutes: 13,
    goals: [
      'Build a search from a PICO question with AND, OR and truncation',
      'Name the main nursing databases and what each is good for',
      'Rate a study’s level of evidence and say why level is not the whole story',
    ],
    steps: [
      {
        say: 'Last time you wrote a question. Today you go and find the answer, and then decide how far to trust it.',
        board: {
          title: 'Lesson 2: Finding and Rating Evidence',
          lines: [
            'Where to search: CINAHL, PubMed, Cochrane',
            'Building a search: OR, AND, quotes, asterisk',
            'The levels of evidence',
            'Level is not the same as quality',
          ],
        },
      },
      { say: 'Most of us look things up in a search engine and take the top answer. For a clinical decision, that is not good enough.' },
      {
        say: 'Nurses have a few databases worth knowing. Most hospital and school libraries open them for you.',
        board: {
          title: 'Where to search',
          lines: [
            'CINAHL: nursing and allied health journals (library login)',
            'PubMed / MEDLINE: free, from the National Library of Medicine',
            'Cochrane Library: systematic reviews, already pooled',
            'Google Scholar: wide but loose; use it as a backup',
            'A librarian will help you for free. Use one.',
          ],
        },
      },
      { say: 'Cochrane is a good first stop, because someone has already searched, rated and pooled the trials for you.' },
      { say: 'Now build the search from your PICO. One box for each idea, and inside each box, every word someone might use for it.' },
      {
        say: 'Three connecting words, called Boolean operators, work like sets in a Venn diagram.',
        board: {
          title: 'Search tools',
          lines: [
            'OR  widens: falls OR “falling”   (same idea, many words)',
            'AND narrows: falls AND rounding  (both ideas must appear)',
            'NOT removes: use with care; it can drop good articles',
            '“ ”  keeps a phrase together: “bed alarm”',
            '*  truncation: fall* finds fall, falls, falling',
          ],
        },
      },
      { say: 'So Carla’s search reads: (fall* OR “patient fall”) AND (“bed alarm” OR “bed exit alarm”). OR inside each box, AND between the boxes.' },
      {
        check: {
          ask: 'You search: pressure AND ulcer AND prevention. You miss articles that say “pressure injury.” What helps most?',
          replies: [
            'Add NOT surgery',
            'Join the synonyms with OR: (ulcer OR injury)',
            'Search only the title',
            'Remove the word prevention and the AND',
          ],
          right: 1,
          why: 'Authors use different words for one idea. OR gathers them. NOT could drop good papers, and the other choices make the search less complete.',
        },
      },
      {
        solve: {
          title: 'What does the search return?',
          prompt: 'Four records: A is about falls, rounding. B: falls, bed alarms. C: rounding. D: falls, rounding, bed alarms. How many does the search `falls AND rounding NOT bed alarms` return?',
          answer: 1,
          unit: 'record',
          hints: [
            'First keep only records that contain BOTH falls and rounding.',
            'Of those, remove any that mention bed alarms.',
            'A and D contain both ideas. D also mentions bed alarms.',
          ],
          solution: 'Falls AND rounding keeps A and D. NOT bed alarms removes D, which mentions alarms. Only A is left: 1 record.',
          after: 'That is exactly why NOT is risky: D might have been the best paper on the shelf.',
        },
      },
      { say: 'Two more helps. PubMed has subject headings called MeSH, and CINAHL has its own headings. They catch papers that use other words for your idea.' },
      { say: 'Filters, like the last five years or humans only, are useful. Add them last and know what they hide.' },
      {
        say: 'You have a pile of articles. Now rate them. Studies are not all equally trustworthy, and a common nursing scale ranks them like this.',
        board: {
          title: 'Levels of evidence (one common scale)',
          lines: [
            'I   systematic review of randomized trials',
            'II  a single randomized controlled trial',
            'III controlled trial without randomization',
            'IV  case-control or cohort study',
            'V–VII  reviews of descriptive studies, one such study, opinion',
          ],
        },
      },
      { say: 'Different programs number it a little differently. This scale is the one in many nursing texts. Learn the idea, not the number.' },
      {
        check: {
          ask: 'A unit finds a well-run randomized trial and a respected nurse leader’s opinion piece that disagree. Which weighs more?',
          replies: ['The opinion piece, because she knows the unit', 'The trial, because its design guards against bias', 'Neither; they cancel out', 'Whichever is newer'],
          right: 1,
          why: 'Expert opinion sits at the base because it is the most open to bias. A sound trial weighs more, though her experience still counts when you choose what fits your patients.',
        },
      },
      {
        say: 'But level is not quality. A badly run trial can be weaker than a careful cohort study, and a trial may not fit your patients at all.',
        board: {
          title: 'After the level, three questions',
          lines: [
            'Are the results valid?  (was it well done?)',
            'What are the results?  (how big, how sure?)',
            'Do they apply to my patients and my unit?',
            'Use what you learned in HSCI 203 to answer them.',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting five articles',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned five article summaries on it. Put each one at its level.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A review pooled the results of twelve randomized trials of bed alarms. What level is it?',
              replies: ['Level I', 'Level IV', 'Level VII'],
              right: 0,
              why: 'A systematic review of randomized trials is at the top. It gathers many trials and weighs them together.',
            },
            {
              do: 'Read the second card',
              ask: 'Eighty patients were randomly assigned to alarms or no alarms, and falls were counted. What level is it?',
              replies: ['Level I', 'Level II', 'Level V'],
              right: 1,
              why: 'One randomized controlled trial is Level II. It is strong, but one trial can still be wrong or small.',
            },
            {
              do: 'Read the third card',
              ask: 'Researchers compared patients who fell with matched patients who did not, looking back at their charts. Level?',
              replies: ['Level II', 'Level III', 'Level IV'],
              right: 2,
              why: 'Case-control studies, like cohort studies, are Level IV on this scale. They cannot randomize, so hidden differences can confuse the result.',
            },
            {
              do: 'Read the fourth card',
              see: 'A nurse manager’s editorial says bed alarms “obviously work.” It gives no data. It is Level VII, expert opinion: worth reading, but never enough to change practice alone.',
            },
            {
              do: 'Read the fifth card',
              ask: 'Interviews with twelve patients about how it feels to be alarmed in bed. What is it good for?',
              replies: ['Showing how many falls alarms prevent', 'Showing what the experience is like for patients', 'Proving alarms cause harm'],
              right: 1,
              why: 'A qualitative study answers “what is it like?” It cannot count falls, but it can tell you why patients switch the alarm off.',
            },
          ],
          record: 'In your own words: why is the lowest level on the pyramid still worth reading?',
          after: 'You just did in five minutes what a unit’s practice council does for weeks. Speed comes with practice.',
        },
      },
      {
        check: {
          ask: 'Your search returns about 4,000 articles. What should you do first?',
          replies: ['Read the first fifty', 'Add another PICO idea with AND and set sensible filters', 'Give up and ask a coworker', 'Delete the comparison and search again'],
          right: 1,
          why: 'AND narrows. Adding the outcome or the setting, and a date range, cuts the list down to papers that fit your question.',
        },
      },
      {
        solve: {
          title: 'The wider search',
          prompt: 'Records: A falls, rounding. B falls, bed alarms. C rounding. D falls, rounding, bed alarms. How many records does `falls AND (rounding OR bed alarms)` return?',
          answer: 3,
          unit: 'records',
          hints: [
            'Work the part in parentheses first: which records mention rounding OR bed alarms?',
            'A, B, C and D all do. Now keep only those that also mention falls.',
            'C has no falls. A, B and D have falls.',
          ],
          solution: 'The parentheses give A, B, C, D (each has rounding or bed alarms). AND falls removes C, which does not mention falls. A, B and D remain: 3 records.',
          after: 'OR inside the brackets widened the search, and the AND outside held it to your topic.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new graduate says, “I found one study that says it works, so we should switch.” How do you respond?',
          look: ['level', 'randomized', 'valid', 'review', 'apply'],
          model: 'One study is a start. I would ask what level it is, whether it was done well, how big the effect was, and whether its patients look like ours. I would also look for a systematic review that pools more trials.',
        },
      },
      { say: 'Next time: you have the evidence, so how do you get a whole unit to change? That is harder than any search.' },
    ],
    recap: [
      'Search from PICO. Put synonyms together with OR, join ideas with AND, and use quotes and an asterisk.',
      'CINAHL, PubMed and Cochrane are the main nursing databases. Cochrane holds ready-made systematic reviews. Ask a librarian.',
      'Levels run from systematic reviews of trials at the top to expert opinion at the base, and each level answers different questions.',
      'Level is not quality. Ask whether the study was done well, what it found, and whether it applies to your patients.',
    ],
    words: [
      { term: 'Boolean operator', means: 'AND, OR or NOT: words that join search terms' },
      { term: 'truncation', means: 'an asterisk that finds every ending of a word stem: fall* finds falls and falling' },
      { term: 'MeSH', means: 'Medical Subject Headings, the set of standard topic headings in PubMed' },
      { term: 'systematic review', means: 'a study that searches for, rates and pools all the research on one question' },
      { term: 'level of evidence', means: 'a rank for the strength of a study design, from reviews of trials down to opinion' },
      { term: 'filter', means: 'a limit on a search, such as the last five years or humans only' },
    ],
    homework: {
      deed: 'Run one real PubMed search and rate the first three studies',
      how: 'Take your PICO question from last time. Write a search with OR inside each box and AND between them. Run it in PubMed. Open the first three articles and write each one’s study design and its level on the scale from class.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs310-3',
    title: 'Models for putting evidence into practice',
    minutes: 13,
    goals: [
      'Say what evidence-based practice combines besides research',
      'Name the steps that Iowa, Johns Hopkins and similar models share',
      'Plan a small pilot and a way to bring a unit along with a change',
    ],
    steps: [
      {
        say: 'You found the evidence. Here is the hard truth: a good paper in a drawer helps no one. Today is about carrying it onto the floor.',
        board: {
          title: 'Lesson 3: From the Paper to the Unit',
          lines: [
            'What evidence-based practice really combines',
            'Models: Iowa, Johns Hopkins, ACE Star',
            'The steps they share',
            'Pilots, champions and the people side of change',
          ],
        },
      },
      { say: 'People often think evidence-based practice means “do what the study says.” It does not. A study is one leg of three.' },
      {
        say: 'Look at what you are balancing every time you change something at the bedside.',
        board: {
          title: 'Evidence-based practice: three parts',
          lines: [
            'The best research evidence',
            'Clinical expertise: what you and your team know',
            'Patient values and preferences',
            'All within the setting: staff, supplies, culture, budget',
          ],
        },
      },
      { say: 'A trial might show a treatment works, but if a patient refuses it, or your unit cannot do it safely, it will not help her.' },
      { say: 'Models are maps for this journey. Many hospitals adopt one and expect every project to use it, so it pays to know the common ones.' },
      {
        say: 'The Iowa Model starts from a trigger and walks a team through to a lasting change.',
        board: {
          title: 'The Iowa Model, in short',
          lines: [
            'Trigger: a problem or a new piece of knowledge',
            'Is it a priority? Form a team',
            'Gather, appraise and combine the evidence',
            'Is there enough? Design and pilot the change',
            'Adopt, integrate and sustain it; share the results',
          ],
        },
      },
      { say: 'The Johns Hopkins model is PET: Practice question, Evidence, Translation. The ACE Star model has five points, from discovery to evaluation.' },
      { say: 'Different names, same shape. You will see it in each of them, so learn the shape.' },
      {
        say: 'Here is the shape in plain words.',
        board: {
          title: 'The shared loop',
          lines: [
            'Notice a problem or a chance',
            'Ask: write the PICO question',
            'Find and appraise the evidence',
            'Decide: does it fit here? Then pilot it small',
            'Measure, adjust, then spread it and keep it going',
          ],
        },
      },
      { say: 'A trigger can be a problem, like rising infection rates, or knowledge, like a new guideline. Both are valid starts.' },
      {
        check: {
          ask: 'Your unit’s fall rate has doubled since spring. Which kind of trigger is that?',
          replies: ['A problem-focused trigger', 'A knowledge-focused trigger', 'Not a trigger; there is no evidence yet', 'A patient preference'],
          right: 0,
          why: 'A local problem showing in your own data starts the project from the bottom up. A new guideline would be a knowledge-focused trigger.',
        },
      },
      { say: 'Everyone who will do, order, pay for or be touched by the change is a stakeholder. Get them in the room early.' },
      { say: 'Before you pilot, decide whether the change fits: is the evidence strong, can we really do it here, what does it cost, and what could go wrong?' },
      { say: 'Then the people side, where most projects fail. Kurt Lewin saw change as unfreeze, move, refreeze: people must first see why the old way has to go.' },
      { say: 'Nurses often resist not change but being told to change with no say. Put a frontline nurse on the team, and find a champion who works the floor.' },
      {
        check: {
          ask: 'You want to try a new catheter-removal routine. Which pilot is the best first step?',
          replies: ['Roll it out to the whole hospital at once', 'One unit for eight weeks, with a trained champion and agreed measures', 'Post a memo and see what happens', 'Wait until every unit agrees'],
          right: 1,
          why: 'A small pilot has a clear start and end, someone leading it, and numbers to judge it by. If it fails, little is lost; if it works, you have proof.',
        },
      },
      { say: 'A pilot needs a baseline: the same measure, taken before you change anything, so you have something to compare against.' },
      {
        lab: {
          title: 'The catheter that stays “just in case”',
          at: 0,
          intro: 'Come to the demonstration table. Carla’s unit leaves urinary catheters in after surgery “just in case.” Walk it through a model with me.',
          steps: [
            {
              do: 'Name the trigger',
              ask: 'Carla says the unit’s catheter-related infections are up. What kind of trigger is that?',
              replies: ['A new guideline', 'A problem in her own data', 'A patient complaint about a nurse'],
              right: 1,
              why: 'A rise in the unit’s own numbers is a problem-focused trigger. It makes the question urgent and local.',
            },
            {
              do: 'Form the team',
              ask: 'Who belongs on the team?',
              replies: ['Only the nurse manager', 'Bedside nurses, a charge nurse, a physician, and the infection preventionist', 'Only the physicians who order catheters'],
              right: 1,
              why: 'The people who will do the work, order it and track the infections all need a seat. A team of one never carries a change.',
            },
            {
              do: 'Gather the evidence',
              see: 'The search finds a CDC guideline: insert a catheter only for a clear reason, and leave it in only as long as it is needed. It also finds studies of nurse-driven removal protocols. Carla appraises them.',
            },
            {
              do: 'Decide and design a pilot',
              ask: 'The team agrees to try a daily “does this catheter still need to stay?” check. Which is the right pilot?',
              replies: ['Every unit starts Monday', 'Carla’s unit only, for eight weeks, with infection counts tracked from the start', 'Each nurse decides alone'],
              right: 1,
              why: 'One unit, a fixed time, a champion and numbers: that is a pilot. Without a baseline you could never tell if it worked.',
            },
            {
              do: 'Plan to keep it',
              see: 'The team will add a daily prompt to the order screen and teach it at orientation, so the habit does not depend on one champion remembering. That is how a pilot becomes the way things are done.',
            },
          ],
          record: 'In your own words: why does a good pilot need a baseline measure?',
          after: 'That is the Iowa loop in a morning’s work. A real project takes months, but the steps are the same.',
        },
      },
      { say: 'Now put it on paper. A short, clear pilot proposal is the thing your manager will actually read.' },
      {
        code: {
          title: 'Propose a pilot',
          kind: 'write',
          prompt: 'Write 2 to 4 sentences to your nurse manager proposing a pilot of a daily catheter check on your unit. Cite the evidence, say how long the pilot runs, and say what you will measure.',
          starter: 'We should change how we do catheters because everyone knows it is better.',
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'At least two sentences', sentences: [2, 5] },
            { name: 'Uses the word pilot', uses: '\\bpilot\\b', flags: 'i' },
            { name: 'Points to evidence (guideline, study, review…)', uses: '\\b(evidence|guideline|studies|study|review)\\b', flags: 'i' },
            { name: 'Says how long (weeks or months)', uses: '\\b(weeks?|months?)\\b', flags: 'i' },
            { name: 'Says what will be measured', uses: '\\b(measure|count|track|rate|compare)\\w*', flags: 'i' },
            { name: 'No empty claims (obviously, everyone knows)', lacks: '\\b(obviously|everyone knows|clearly better)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the reason: a guideline says to remove a catheter as soon as it is no longer needed.',
            'Then the ask: “I would like to run an eight-week pilot on our unit…”',
            'Finish with the numbers you will track, such as catheter days and infections, compared with the last quarter.',
          ],
          solution: 'A national guideline says a urinary catheter should stay in only as long as it is needed, and studies show nurse-driven checks can shorten catheter use. I would like to run an eight-week pilot of a daily catheter review on our unit. We will track catheter days and infections each week and compare them with last quarter.',
          review: 'The professor wants a plain, specific ask: evidence named, a time limit, a measure and a baseline comparison. No claims that rest on “everyone knows.”',
          after: 'Notice that you asked for a small, time-limited trial. Managers say yes to that far more often than to “change everything.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A colleague says the new protocol failed because “nurses just resist change.” What might really have gone wrong?',
          look: ['team', 'champion', 'involve', 'pilot', 'fit'],
          model: 'People resist being told with no say, not change itself. Maybe the frontline was not on the team, there was no champion, the change did not fit the workflow, or no one measured and shared early wins.',
        },
      },
      { say: 'Next time we measure the change, and then keep it from fading, which is the part most projects skip.' },
    ],
    recap: [
      'Evidence-based practice combines the best research, your clinical expertise, and the patient’s values, within your setting.',
      'Iowa, Johns Hopkins and ACE Star share a loop: trigger, question, evidence, fit, pilot, measure, spread and sustain.',
      'Start small: a pilot with a champion, a fixed time and baseline numbers lets you fix problems cheaply.',
      'Change is a people problem. Involve the frontline, and expect to unfreeze habits before you move them.',
    ],
    words: [
      { term: 'trigger', means: 'the problem or new knowledge that starts an evidence-based practice project' },
      { term: 'pilot', means: 'a small, time-limited trial of a change before it spreads' },
      { term: 'champion', means: 'a respected frontline nurse who leads a change on the unit' },
      { term: 'Iowa Model', means: 'a step-by-step model that carries a trigger to a lasting practice change' },
      { term: 'stakeholder', means: 'anyone who will do, order, pay for or be affected by the change' },
      { term: 'baseline', means: 'the measure taken before a change, to compare against afterward' },
    ],
    homework: {
      deed: 'Sketch a pilot for one change you would like on your unit',
      how: 'Pick one change you believe in. On one page, write: the trigger, the PICO question, who must be on the team, one champion, how long a pilot would run, one number you would track and where that number would come from today.',
      link: 'https://www.ihi.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs310-4',
    title: 'Measuring and sustaining a change',
    minutes: 14,
    goals: [
      'Pick outcome, process and balancing measures for a change',
      'Work out a rate per 1,000 patient-days and a percent change',
      'Read a run chart, and keep a change from fading',
    ],
    steps: [
      {
        say: 'Last step, and the one projects skip. Did the change work, and will it still be working next year? Both need numbers.',
        board: {
          title: 'Lesson 4: Measuring and Sustaining',
          lines: [
            'Three kinds of measure: outcome, process, balancing',
            'Rates with a denominator',
            'The run chart and its rules',
            'Keeping a change alive',
          ],
        },
      },
      { say: 'A change you cannot measure is a story. Some stories are true, but a manager decides on numbers.' },
      {
        say: 'Measure three different things. Each answers a different worry.',
        board: {
          title: 'Three kinds of measure',
          lines: [
            'OUTCOME: did patients get better? (the catheter-infection rate)',
            'PROCESS: did we do the new thing? (% of catheters with a reason)',
            'BALANCING: did it cause a problem elsewhere? (re-insertions)',
            'Outcomes move slowly; process measures move first',
          ],
        },
      },
      { say: 'Process measures tell you early whether people are really doing it. If the process is not changing, the outcome will not.' },
      {
        check: {
          ask: 'Your pilot tracks the percent of catheter patients who have a documented reason each day. What kind of measure is that?',
          replies: ['An outcome measure', 'A balancing measure', 'A process measure', 'A baseline'],
          right: 2,
          why: 'It counts whether the new routine is being done. An outcome would be the infection rate itself, and a balancing measure watches for side effects.',
        },
      },
      {
        say: 'Counts alone mislead. A big unit has more falls than a small one. So we use a rate: events divided by the time people were at risk.',
        board: {
          title: 'Rate per 1,000 patient-days',
          lines: [
            'Rate = (events ÷ patient-days) × 1,000',
            'Example: 6 falls in 2,000 patient-days',
            '6 ÷ 2,000 = 0.003',
            '0.003 × 1,000 = 3.0 falls per 1,000 patient-days',
            'Percent change = (old − new) ÷ old × 100',
          ],
        },
      },
      { say: 'Patient-days is the number of patients on the unit each day, added up. Fifty patients for thirty days is 1,500 patient-days.' },
      { say: 'Pick the base that matches the risk. Falls use patient-days. Catheter infections use catheter-days: the days patients had a catheter.' },
      {
        solve: {
          title: 'Falls after the change',
          prompt: 'After the pilot, the unit had 4 falls in 2,500 patient-days. What is the fall rate per 1,000 patient-days?',
          answer: 1.6,
          unit: 'falls per 1,000 patient-days',
          tolerance: 0.05,
          hints: [
            'Divide the falls by the patient-days: 4 ÷ 2,500.',
            'That gives 0.0016. Now multiply by 1,000.',
            '0.0016 × 1,000 = 1.6.',
          ],
          solution: '4 ÷ 2,500 = 0.0016. Multiply by 1,000: 1.6 falls per 1,000 patient-days. Before the change the rate was 3.0, so it fell.',
          after: 'Notice 4 falls is fewer than 6, but the unit also had more patient-days. The rate keeps the comparison fair.',
        },
      },
      { say: 'Now the size of the drop. Old rate 3.0, new rate 1.6. Subtract: 1.4. Divide by the old rate: 1.4 ÷ 3.0 is about 0.47. That is a 47 percent drop.' },
      {
        solve: {
          title: 'How big was the drop?',
          prompt: 'A unit’s pressure-injury rate fell from 4.0 to 3.0 per 1,000 patient-days. By what percent did it fall?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Subtract the new rate from the old one to see how much it fell.',
            'The drop is 1.0. Divide the drop by the OLD rate.',
            '1.0 ÷ 4.0 = 0.25, which is 25 percent.',
          ],
          solution: 'Old minus new = 4.0 − 3.0 = 1.0. Divide by the old rate: 1.0 ÷ 4.0 = 0.25, or 25 percent.',
          after: 'Always divide by where you started. Dividing by the new number would give a wrong answer.',
        },
      },
      {
        say: 'One before-and-after number can be luck. Nurses use a run chart: the measure plotted week by week, with a middle line, the median.',
        board: {
          title: 'Reading a run chart',
          lines: [
            'Plot the measure over time; draw the median of the baseline',
            'Shift: six or more points in a row on one side of the median',
            'Trend: five or more points in a row all rising or all falling',
            'These patterns are unlikely to be luck',
            'Skip any point that sits exactly on the median',
          ],
        },
      },
      { say: 'A real baseline should have eight to twelve points if you can get them. Carla has only six, to keep our arithmetic short.' },
      {
        lab: {
          title: 'Reading Carla’s run chart',
          at: 1,
          intro: 'Come to the evidence board. Carla has plotted twelve weeks of her unit’s fall rate. Weeks 1 to 6 are before the change, and weeks 7 to 12 after.',
          steps: [
            {
              do: 'Read the baseline weeks',
              see: 'Weeks 1 to 6 read 3.1, 2.8, 3.4, 3.0, 2.9 and 3.2. Sorted: 2.8, 2.9, 3.0, 3.1, 3.2, 3.4. The middle two are 3.0 and 3.1.',
            },
            {
              do: 'Find the median',
              ask: 'What is the median of the six baseline weeks?',
              replies: ['3.05', '3.4', '2.8'],
              right: 0,
              why: 'With six values, the median is halfway between the middle two: (3.0 + 3.1) ÷ 2 = 3.05. Draw the line there.',
            },
            {
              do: 'Plot weeks 7 to 12',
              see: 'After the change the weeks read 2.5, 2.2, 2.4, 2.0, 2.3 and 2.1. Every one of them sits below the median line.',
            },
            {
              do: 'Apply the rule',
              ask: 'Six points in a row below the baseline median. What does that tell you?',
              replies: ['Luck: one good month proves nothing', 'A shift, which is probably a real change', 'Nothing without a p-value'],
              right: 1,
              why: 'Six or more in a row on one side of the median is a shift, which is unlikely to happen by chance. The change likely did something.',
            },
            {
              do: 'Plot week 13',
              see: 'Week 13 reads 3.3, above the old median. One point does not break a shift. If several follow, ask what changed. This is why you keep measuring after the project “ends.”',
            },
          ],
          record: 'In your own words: why is a run chart more convincing than one before-and-after number?',
          after: 'No statistics course needed. A run chart is how most hospital quality teams show a change.',
        },
      },
      {
        say: 'Now the hard part. Most changes fade. Projects rise with the champion’s energy and sink when she transfers or the unit gets busy.',
        board: {
          title: 'Keeping a change alive',
          lines: [
            'Build it in: policy, order set, a prompt in the record',
            'Teach it to every new hire at orientation',
            'Give it an owner, with a name',
            'Keep measuring on a schedule; share results with staff',
            'Watch the process measure for drift',
          ],
        },
      },
      { say: 'Sharing results matters most. When nurses see the number go down, they know their extra effort counted, and they keep doing it.' },
      {
        check: {
          ask: 'Six months after a successful pilot, the new routine is slipping. What is the best fix?',
          replies: ['Send a stern email reminder', 'Rely on the original champion to keep nudging everyone', 'Build the routine into the order set and orientation, and show the monthly numbers', 'Stop measuring so staff feel less watched'],
          right: 2,
          why: 'Systems last longer than reminders. A built-in prompt, a place in orientation, and visible results keep the change going without one person’s energy.',
        },
      },
      { say: 'The loop never closes. Plan a small change, try it, study the numbers, act on them, go round again. Quality teams call it Plan-Do-Study-Act.' },
      {
        solve: {
          title: 'Patient-days first',
          prompt: 'A 30-bed unit averages 25 patients a day for a 30-day month. How many patient-days is that?',
          answer: 750,
          unit: 'patient-days',
          hints: [
            'Patient-days add up the patients present on every day.',
            'Multiply the average patients per day by the number of days.',
            '25 × 30 = 750.',
          ],
          solution: 'Patient-days are the daily patient counts added up. 25 patients × 30 days = 750 patient-days. The 30 beds only show capacity; use who was actually there.',
          after: 'Use the real daily count, not the number of beds. Beds are empty some days, and the rate would be too low.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Your pilot cut infections, but your manager asks why you also tracked re-insertions. What do you say?',
          look: ['balancing', 'side effect', 'harm', 'outcome', 'process'],
          model: 'Re-insertions are a balancing measure. If catheters come out too early and have to go back in, patients get discomfort and risk. I track it to be sure the fix is not causing a new problem.',
        },
      },
      { say: 'That is the course in a loop: ask, find, appraise, try small, measure, and keep it. You can do this with any habit on any unit.' },
    ],
    recap: [
      'Track an outcome measure, a process measure and a balancing measure. Process moves first, and balancing catches side effects.',
      'A rate is events divided by patient-days times 1,000. Percent change is old minus new, divided by old, times 100.',
      'A run chart plots a measure over time. Six points in a row on one side of the median is a shift, so the change is likely real.',
      'To keep a change, build it into the system, teach it to new staff, name an owner and share the numbers.',
    ],
    words: [
      { term: 'outcome measure', means: 'a result that shows whether patients got better, such as an infection rate' },
      { term: 'process measure', means: 'a count of whether the new routine is actually being done' },
      { term: 'balancing measure', means: 'a measure that watches for a new problem caused by the change' },
      { term: 'patient-days', means: 'the number of patients present each day, added up over a period' },
      { term: 'run chart', means: 'a plot of a measure over time with a median line' },
      { term: 'shift', means: 'six or more points in a row on one side of the median, unlikely to be luck' },
      { term: 'PDSA', means: 'Plan-Do-Study-Act: a small test of change, studied, then repeated' },
    ],
    homework: {
      deed: 'Plot twelve weeks of one real rate and find its median',
      how: 'Ask your manager for one rate your unit tracks (falls, infections or pressure injuries). Write the formula with its numerator and denominator. Plot the last twelve points on paper, find the median of the first six, and mark any shift. No unit data? Track one habit of yours for twelve days and chart it the same way.',
      link: 'https://www.ihi.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs310-5',
    title: 'Sharpening weak questions',
    minutes: 12,
    goals: [
      'Spot the five common faults in a weak clinical question',
      'Rewrite a weak question as a full PICO with a time frame',
      'Choose the right form for a prognosis or a meaning question',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you PICO. Unit 2 is practice: harder, messier material, until fixing a question takes you a minute.',
        board: {
          title: 'NURS 310 · Lesson 5: Sharpening Weak Questions',
          lines: [
            'Five faults that weaken a question',
            'Fixing a weak question, step by step',
            'Prognosis and meaning questions',
            'Giving the outcome a time frame',
          ],
        },
      },
      { say: 'On the unit, nobody hands you a tidy question. You hear a complaint at the nurses’ station, and it is your job to hear the question inside it.' },
      {
        say: 'Most weak questions fail in one of five ways. Learn to spot them, and you can fix almost any question.',
        board: {
          title: 'Five faults in a weak question',
          lines: [
            'Too wide: “patients,” “care,” “safety”',
            'No comparison: does X work, compared with what?',
            'Vague outcome: better, safer, improved',
            'Two actions at once: which one did the work?',
            'Leading: the question already holds its answer',
          ],
        },
      },
      { say: 'Take the leading kind. “Why is hourly rounding so effective?” assumes that it is. A real question leaves room for the answer to be no.' },
      {
        check: {
          ask: 'Which of these questions is leading?',
          replies: [
            'Does hourly rounding change falls on nights?',
            'In adults on a medical unit, does hourly rounding lower falls?',
            'Why does hourly rounding prevent falls?',
            'Is hourly rounding linked to fewer call-light presses?',
          ],
          right: 2,
          why: '“Why does it prevent falls” takes for granted that it does. The other three leave room for the finding to be no change.',
        },
      },
      {
        say: 'Now a fix, one fault at a time. Watch how each part gets narrower until a librarian could search it.',
        board: {
          title: 'Fixing a weak question',
          lines: [
            'Weak: “Does teaching help heart failure patients?”',
            'P: adults discharged home with heart failure',
            'I: teach-back at discharge (the nurse has the patient explain)',
            'C: the standard printed handout alone',
            'O: readmissions within 30 days',
          ],
        },
      },
      { say: 'Read it as one sentence: “In adults discharged home with heart failure, does teach-back, compared with a handout alone, lower 30-day readmissions?”' },
      { say: 'Notice that every part got more exact, and none of them got longer than a phrase. A good question is short, and it is exact.' },
      { say: 'Not every question is about treatment. When you ask what will happen to patients, or what an experience is like, the parts change.' },
      {
        say: 'Here are two common variants. Same discipline, different parts.',
        board: {
          title: 'Other kinds of question',
          lines: [
            'Prognosis: group, factor, outcome, time',
            '  Hip fracture + delirium → nursing home at 6 months?',
            'Meaning (PICo): Population, phenomenon of Interest, Context',
            '  Families of ER patients: what is the waiting like?',
            'Meaning questions are answered by qualitative studies',
          ],
        },
      },
      {
        check: {
          ask: 'A nurse wants to know what the first night at home is like for new mothers. Which form fits?',
          replies: [
            'A PICO that compares two sleep aids',
            'A meaning question: mothers, their experience, at home',
            'A prognosis question about infant weight',
            'A background question about newborn sleep hours',
          ],
          right: 1,
          why: 'She is asking what an experience is like. That is a meaning question, and a qualitative study can answer it. A PICO needs an action to compare.',
        },
      },
      { say: 'Give the outcome a time frame when it matters. Thirty-day readmission is a standard window. “Eventually” and “long term” are not windows.' },
      {
        solve: {
          title: 'Which part is missing?',
          prompt: 'A nurse asks: “In adults over 65 on a medical unit, do bed alarms lower falls per 1,000 patient-days?” One PICO part is missing. Type its letter.',
          answer: 'C',
          accept: ['c', 'comparison'],
          hints: [
            'The group is there (P), the alarms are there (I), and the falls per 1,000 patient-days are there (O).',
            'Ask yourself: lower compared with what?',
            'There is no “compared with usual precautions.” It is the C.',
          ],
          solution: 'P is adults over 65 on a medical unit, I is bed alarms, O is falls per 1,000 patient-days. Nothing says what the alarms are compared with, so C is missing.',
          after: 'A missing C is the fault I see most. Everyone knows what they want to add, and forgets to say what they would add it to.',
        },
      },
      { say: 'Your turn to fix a real one. Keep each part specific, and give the outcome a time frame.' },
      {
        code: {
          title: 'Rewrite a weak question',
          kind: 'write',
          prompt: 'A nurse asks, “Does education help diabetic patients?” Rewrite it as ONE PICO question with a specific group, a named action, a comparison, and a measurable outcome with a time frame.',
          starter: 'Does education help diabetic patients?',
          tests: [
            { name: 'One sentence ending in a question mark', sentences: [1, 1] },
            { name: 'Ends with a question mark', uses: '\\?\\s*$' },
            { name: 'Specific enough: 18 to 60 words', words: [18, 60] },
            { name: 'Names a comparison (compared with, versus…)', uses: '\\b(compared (with|to)|versus|vs\\.?|instead of|rather than)\\b', flags: 'i' },
            { name: 'Gives a measurable outcome (A1C, visits, rate…)', uses: '\\b(A1C|rates?|number|percent|visits?|readmissions?|levels?|score)\\b', flags: 'i' },
            { name: 'Gives a time frame (at three months, within a year…)', uses: '\\b(at|within|over|in|after)\\s+(\\d+|one|two|three|four|six|twelve)\\s+(days?|weeks?|months?|years?)\\b', flags: 'i' },
            { name: 'No vague words (good, better, help, improve)', lacks: '\\b(good|better|safer|improve[sd]?|helps?|well)\\b', flags: 'i' },
          ],
          hints: [
            'Narrow the group first: which kind of diabetes, what age, in what setting?',
            'Name the teaching (a nurse-led session) and what you compare it with (a printed handout alone).',
            'End with a lab value or count and a window, such as hemoglobin A1C levels at three months.',
          ],
          solution: 'In adults with type 2 diabetes, does a nurse-led teaching session, compared with a printed handout alone, lower hemoglobin A1C levels at three months?',
          review: 'The professor looks for a narrow P, one action, a real comparison, a measurable outcome and a time frame. No vague words such as help or better.',
          after: 'That one a librarian could search in a sitting. “Does education help?” would have returned a thousand papers and no answer.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one weak question you have heard on a unit or in class, and name which of the five faults it has.',
          example: 'Does charting at the bedside improve care? It is too wide and the outcome is vague.',
        },
      },
      { say: 'Next time we search for answers in a way that finds them. Bring the best question you wrote today.' },
    ],
    recap: [
      'A weak question is too wide, has no comparison, has a vague outcome, tries two actions at once, or leads. Fix each fault by naming it.',
      'Prognosis questions use group, factor, outcome and time. Meaning questions use PICo and are answered by qualitative studies.',
      'Give the outcome something you can count and a window of time, such as readmissions within 30 days.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded so that it already assumes its own answer' },
      { term: 'teach-back', means: 'asking the patient to explain the teaching in their own words, to check that it landed' },
      { term: 'prognosis question', means: 'a question about what will happen to a group of patients over time' },
      { term: 'PICo', means: 'population, phenomenon of interest and context: the form of a meaning question' },
      { term: 'qualitative study', means: 'a study of experiences and meanings, usually from interviews' },
    ],
    homework: {
      deed: 'Fix three weak questions and write one full PICO',
      how: '1. Write down three practice questions you or classmates have asked, such as “Does hand rubbing work?” 2. Next to each, name its fault from the board. 3. Rewrite each as a full PICO sentence with a time frame. 4. Save the page. It is your first draft of a project question.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs310-6',
    title: 'Building and refining a real search',
    minutes: 13,
    goals: [
      'Build a concept table and turn it into a search string',
      'Use subject headings and keywords together, and chase citations',
      'Keep a screening log from first hits to the sources you keep',
    ],
    steps: [
      {
        say: 'Last time you fixed questions. Now we search for one properly, the way a hospital librarian would.',
        board: {
          title: 'Lesson 6: Building a Real Search',
          lines: [
            'The concept table comes first',
            'Headings plus keywords',
            'Chasing citations from one good paper',
            'The screening log: found, dropped, kept',
          ],
        },
      },
      { say: 'Carla’s unit is thinking about bedside shift report, where the outgoing and incoming nurse hand off at the patient’s bed instead of at the desk.' },
      { say: 'The question: in hospitalized adults, does bedside report, compared with report at the nurses’ station, improve how patients rate their experience?' },
      {
        say: 'Never type the question into the box. First, break it into concepts and list every word someone might use for each.',
        board: {
          title: 'The concept table',
          lines: [
            'Concept 1: bedside shift report',
            '  “bedside report” OR “bedside handoff” OR “bedside handover”',
            'Concept 2: patient experience',
            '  satisf* OR experience* OR “patient rating”',
            'OR inside each concept, AND between them',
          ],
        },
      },
      { say: 'See “handoff” and “handover”? Nurses in different countries use different words. If you type only yours, you miss half the papers.' },
      {
        check: {
          ask: 'Your search returns only nine papers on a topic you know is common. What is the best first move?',
          replies: [
            'Add more AND concepts',
            'Give up, since nothing exists',
            'Add a date filter',
            'Add synonyms with OR and try subject headings',
          ],
          right: 3,
          why: 'Too few results usually means the search is too narrow. Synonyms and headings widen it. Extra AND concepts and filters narrow it further.',
        },
      },
      { say: 'Subject headings help a lot. In PubMed they are MeSH terms: tags for what an article is about, whatever words its authors used.' },
      {
        say: 'Use headings and keywords together. Each catches papers the other misses.',
        board: {
          title: 'Headings plus keywords',
          lines: [
            'Headings (MeSH, CINAHL headings): tagged by indexing',
            'Keywords: the authors’ own words in title and abstract',
            'The newest papers may not be tagged yet; keywords catch them',
            'Join both with OR inside the one concept box',
          ],
        },
      },
      { say: 'One shortcut: when you find a very good paper, check its reference list, then click “cited by” or “similar articles.” That is chasing citations.' },
      {
        check: {
          ask: 'You find one excellent paper on your topic. Which move finds related papers fastest?',
          replies: [
            'Read only its abstract again',
            'Search its title in quotation marks and nothing else',
            'Check its reference list and the papers that cite it',
            'Ask a coworker which studies she remembers',
          ],
          right: 2,
          why: 'A good paper points backward through its references and forward through the papers that cite it. Both lists are on the same topic.',
        },
      },
      { say: 'Then comes screening. Read titles first, then abstracts, then full text. Keep a tally of how many you found, dropped and kept at each step.' },
      {
        say: 'Here is what one real log looks like. Every number is written down, and every drop has a reason.',
        board: {
          title: 'A screening log',
          lines: [
            'Found in the databases: 412',
            'Duplicates removed: 38',
            'Dropped on title and abstract: 322',
            'Full texts read: 52; dropped on full text: 44',
            'Reasons: wrong patients, wrong outcome, not a study',
          ],
        },
      },
      {
        solve: {
          title: 'How many are left?',
          prompt: 'The log above found 412 records, removed 38 duplicates, dropped 322 on title and abstract, then read 52 full texts and dropped 44. How many studies are included?',
          answer: 8,
          unit: 'studies',
          hints: [
            'Start with 412 and take away the duplicates. Then take away the 322.',
            'That leaves the 52 full texts. Now take away the 44 dropped.',
            '412 − 38 = 374; 374 − 322 = 52; 52 − 44 = 8.',
          ],
          solution: '412 − 38 duplicates = 374. 374 − 322 dropped on title and abstract = 52 full texts. 52 − 44 dropped on full text = 8 studies included.',
          after: 'The log is how you answer “did you look at everything?” You can show your work.',
        },
      },
      { say: 'Now write a real string. Use the concept table idea: parentheses around each concept, OR inside, AND between.' },
      {
        code: {
          title: 'Write the search string',
          kind: 'write',
          prompt: 'Write the search for: In hospitalized adults, does bedside shift report, compared with report at the nurses’ station, improve patient experience? Use two concept boxes in parentheses, OR inside each, AND between them, quotation marks for phrases, and an asterisk once.',
          starter: 'bedside report patient experience',
          tests: [
            { name: 'AND joins the two concepts, once', count: '\\bAND\\b', min: 1, max: 1 },
            { name: 'OR used at least three times (synonyms)', count: '\\bOR\\b', min: 3 },
            { name: 'Two concept boxes in parentheses', count: '\\(', min: 2, max: 3 },
            { name: 'At least two phrases in quotation marks', count: '"[^"]+"', min: 2 },
            { name: 'Truncation with an asterisk', uses: '\\*' },
            { name: 'No NOT (it can drop good papers)', lacks: '\\bNOT\\b' },
          ],
          hints: [
            'Concept 1 box: put the phrase versions of bedside report in quotes and join them with OR.',
            'Concept 2 box: satisf* OR experience*, so satisfied and satisfaction are both found.',
            'Put AND between the two parentheses, with capital letters on AND and OR.',
          ],
          solution: '("bedside report" OR "bedside handoff" OR "bedside handover" OR "bedside shift report") AND (satisf* OR experience*)',
          review: 'The professor looks for two concept boxes, synonyms joined with OR, AND between the boxes, quoted phrases, truncation, and no NOT.',
          after: 'Paste that into PubMed and you are searching like a pro. Save the exact string and the date. You will need both.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says, “I searched and found nothing, so there is no evidence.” What would you check before you agree?',
          look: ['synonyms', 'headings', 'database', 'filters', 'librarian'],
          model: 'I would check whether I used synonyms joined by OR and subject headings, whether I searched more than one database, whether a filter hid papers, and I would ask a librarian to review the search before saying there is none.',
        },
      },
      { say: 'Next time we read what the studies found in numbers, and decide whether it fits your unit.' },
    ],
    recap: [
      'Build a concept table first: every word for each idea, OR inside each box and AND between boxes.',
      'Use subject headings and keywords together, and chase the reference list and the “cited by” list of one good paper.',
      'Keep a screening log: found, duplicates, dropped at each step with a reason, and kept. You can show your work.',
    ],
    words: [
      { term: 'concept table', means: 'a list of every search word for each idea in your question' },
      { term: 'MeSH', means: 'Medical Subject Headings: the tags PubMed’s indexing gives each article' },
      { term: 'truncation', means: 'an asterisk that finds every ending of a word stem, as in satisf*' },
      { term: 'citation chasing', means: 'following a paper’s references and the later papers that cite it' },
      { term: 'screening log', means: 'a written count of records found, dropped and kept at each step' },
    ],
    homework: {
      deed: 'Run and log one real PubMed search with synonyms and a screening count',
      how: '1. Write a concept table for a question of yours: two concepts, at least three words each. 2. Build the string and run it in PubMed. Write down the date and the number of results. 3. Add more synonyms, run it again and note the change. 4. Read the first 20 titles and log how many you would drop, and why.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs310-7',
    title: 'Weighing results: risk, NNT and fit',
    minutes: 13,
    goals: [
      'Tell absolute risk reduction from relative risk reduction',
      'Work out the number needed to treat from a trial’s counts',
      'Judge whether a study fits your own patients and unit',
    ],
    steps: [
      {
        say: 'You found studies. Now the hard part: what do the numbers really say, and do they fit your patients?',
        board: {
          title: 'Lesson 7: Weighing the Results',
          lines: [
            'Absolute and relative risk',
            'Number needed to treat',
            'Fit: do the patients and the setting match?',
            'Harms, costs and an honest bottom line',
          ],
        },
      },
      { say: 'HSCI 203 taught you to read a study. Today we practice on the numbers that show up in almost every abstract.' },
      { say: 'A manager will not ask whether p was below 0.05. She will ask how many patients you must treat, what it costs, and whether it works for us.' },
      { say: 'An abstract says, “Alarms cut falls by 50%.” That sounds huge. Ask the question that matters: fifty percent of what?' },
      {
        say: 'The same result can be said two ways. Both are true, and they feel very different.',
        board: {
          title: 'One result, two ways to say it',
          lines: [
            'Usual care: 2 falls per 1,000 patients',
            'Alarms: 1 fall per 1,000 patients',
            'Relative: falls cut by 50%',
            'Absolute: 0.1 percentage points fewer',
            'NNT: 1,000 patients alarmed to prevent one fall',
          ],
        },
      },
      { say: 'Relative sounds bigger. Absolute tells you how many patients it takes to help one. Always find both before you decide.' },
      {
        say: 'The formulas are short. Use fractions or decimals for the NNT, not percents.',
        board: {
          title: 'The three numbers',
          lines: [
            'ARR = usual-care rate − intervention rate',
            'RRR = ARR ÷ usual-care rate',
            'NNT = 1 ÷ ARR (ARR as a decimal)',
            'A big NNT means many treated for one helped',
            'An NNT always needs its time frame',
          ],
        },
      },
      {
        solve: {
          title: 'Work out the NNT',
          prompt: 'In a three-month trial, 12 of 100 patients with usual care fell, and 8 of 100 with alarms fell. What is the number needed to treat?',
          answer: 25,
          unit: 'patients',
          hints: [
            'Turn the counts into rates: 12 of 100 and 8 of 100.',
            'ARR = 12% − 8% = 4 percentage points, which is 0.04.',
            'NNT = 1 ÷ 0.04.',
          ],
          solution: 'Usual care 12/100 = 0.12; alarms 8/100 = 0.08. ARR = 0.04. NNT = 1 ÷ 0.04 = 25. About 25 patients on alarms for three months to prevent one fall.',
          after: 'Twenty-five alarmed patients for each fall prevented. That is a number a manager can weigh against cost and noise.',
        },
      },
      {
        check: {
          ask: 'A trial reports that risk fell from 40% to 20%. What is the absolute risk reduction?',
          replies: ['50 percentage points', '60 percentage points', '20 percentage points', '10 percentage points'],
          right: 2,
          why: '40% − 20% = 20 percentage points. The 50% figure is the relative reduction (20 ÷ 40), a different number.',
        },
      },
      { say: 'Now fit. A strong trial in intensive care may tell you little about a medical floor. Look at who was in it and how they were cared for.' },
      {
        lab: {
          title: 'Does it fit our unit?',
          at: 1,
          intro: 'Come to the evidence board. Two trials are pinned up, and Carla wants to know which one fits her unit.',
          steps: [
            {
              do: 'Read trial A',
              see: 'Trial A: 600 adults in intensive care, average age 52, one nurse for every two patients. Alarms cut falls by half.',
            },
            {
              do: 'Read trial B',
              see: 'Trial B: 340 adults on medical units, average age 74, one nurse for about six patients. Alarms cut falls by 20%.',
            },
            {
              do: 'Choose the better guide',
              ask: 'Carla’s unit is a medical floor with older patients and a ratio of one to six. Which trial is the better guide?',
              replies: [
                'A, because its effect is bigger',
                'B, because the patients and staffing match hers',
                'Neither; trials never apply anywhere else',
              ],
              right: 1,
              why: 'Fit beats size here. B matches her patients and staffing, so its smaller effect is more believable for her floor.',
            },
            {
              do: 'Find what is still missing',
              ask: 'What would you still ask about trial B before using it?',
              replies: [
                'How falls were counted, and over how long',
                'Whether the authors are well known',
                'How old the journal is',
              ],
              right: 0,
              why: 'A result depends on how the outcome was counted and followed. Fame and a journal’s age say nothing about that.',
            },
          ],
          record: 'In your own words: why can a smaller effect be the better guide?',
          after: 'Good. Bigger is not better when the patients are different from yours.',
        },
      },
      { say: 'Fit is a judgment, not a formula. Compare age, illness, staffing and setting, and say plainly where your patients differ from the study’s.' },
      { say: 'Look at harms and costs too. Alarms can wake patients and tire staff. A benefit with a burden is a trade, and your unit should make it with open eyes.' },
      {
        check: {
          ask: 'An abstract says a result was “significant” with p = 0.03, but the difference is tiny. What does “significant” tell you?',
          replies: [
            'The effect is large and important',
            'Chance alone would rarely give a gap this big; its size still has to be judged',
            'The treatment is safe',
            'The result applies to every unit',
          ],
          right: 1,
          why: 'Significance speaks to how surprising the gap would be by chance alone, not to size, safety or fit. You still judge how big the effect is and whether it applies.',
        },
      },
      {
        say: 'Put it together in a bottom line. Five short parts, in this order, and you can say it to a manager in under a minute.',
        board: {
          title: 'A bottom-line sentence',
          lines: [
            'What we found: the type and strength of evidence',
            'The size: absolute and relative, with its time frame',
            'The fit: how like our patients and unit',
            'The catch: a harm, a cost or a gap',
            'Then: what we suggest',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says, “That trial says 50% fewer falls, so it is a no-brainer.” What would you ask her?',
          look: ['absolute', 'baseline', 'NNT', 'patients', 'harms'],
          model: 'I would ask 50% of what. I want the absolute reduction and the baseline rate, the number needed to treat, whether the patients match ours, and what harms or costs come with it.',
        },
      },
      { say: 'Next time we measure a change on a unit: rates, run charts and small tests.' },
    ],
    recap: [
      'Always find both the relative and the absolute reduction. Relative sounds bigger; absolute tells you what it means for patients.',
      'ARR is the usual-care rate minus the intervention rate. NNT is 1 divided by ARR, and it needs a time frame.',
      'A study fits when its patients, setting and staffing resemble yours. A smaller effect from a better match can be the better guide.',
    ],
    words: [
      { term: 'absolute risk reduction', means: 'the usual-care rate minus the intervention rate, in percentage points' },
      { term: 'relative risk reduction', means: 'the absolute reduction divided by the usual-care rate' },
      { term: 'number needed to treat', means: 'how many patients must get the intervention for one to benefit: 1 divided by ARR' },
      { term: 'applicability', means: 'how well a study’s patients and setting match your own' },
      { term: 'significant', means: 'a gap chance alone would rarely produce; it says nothing about size or importance' },
    ],
    homework: {
      deed: 'Work out the ARR and NNT from a real trial and write a bottom line',
      how: '1. In PubMed, search a topic you care about and filter to “Randomized Controlled Trial.” Open one abstract that gives counts or percentages. 2. Write the usual-care rate and the intervention rate. 3. Work out ARR, RRR and NNT, with the time frame. 4. Write a bottom line in the five parts from the board.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs310-8',
    title: 'Rates, run charts and small tests',
    minutes: 13,
    goals: [
      'Pick the right denominator and work out a rate',
      'Find a median, a shift and a trend on a run chart',
      'Plan a PDSA test small enough to try on Monday',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the rules for measuring a change. Today you use them until they are automatic.',
        board: {
          title: 'Lesson 8: Rates, Run Charts and Small Tests',
          lines: [
            'Rates with the right denominator',
            'Medians, shifts and trends by hand',
            'A PDSA test small enough for Monday',
          ],
        },
      },
      { say: 'A count alone misleads. Nine falls in a busy month and nine in a quiet month are not the same story. The denominator makes the comparison fair.' },
      {
        say: 'Choose a denominator that counts the patients who were really at risk. Quality teams use a few standard ones.',
        board: {
          title: 'Pick the denominator',
          lines: [
            'Falls: per 1,000 patient-days',
            'Catheter infections: per 1,000 catheter-days',
            'Pressure injuries: per 1,000 patient-days, or % of patients',
            'Hand hygiene: % of observed chances',
            'Catheter use: catheter-days ÷ patient-days',
          ],
        },
      },
      {
        check: {
          ask: 'A unit tracks infections linked to urinary catheters. Which denominator is the best match?',
          replies: ['Admissions', 'Nurses on shift', 'Catheter-days', 'Patient-days'],
          right: 2,
          why: 'Only patients with a catheter in place are at risk of that infection, so catheter-days count the real exposure. Patient-days include people with no catheter.',
        },
      },
      {
        solve: {
          title: 'A catheter infection rate',
          prompt: 'A unit had 4 catheter-linked infections in 2,000 catheter-days. What is the rate per 1,000 catheter-days?',
          answer: 2,
          unit: 'per 1,000 catheter-days',
          hints: [
            'Divide the events by the days: 4 ÷ 2,000.',
            'That gives 0.002.',
            'Multiply by 1,000.',
          ],
          solution: '4 ÷ 2,000 = 0.002. Times 1,000 is 2.0 infections per 1,000 catheter-days.',
          after: 'Same steps every time: events, divided by days, times 1,000.',
        },
      },
      { say: 'Do not compare one month with one month on a small unit. A single fall moves the rate a lot, so look at the whole run of points.' },
      { say: 'Now the chart. Time runs along the bottom and the measure up the side. You draw a line at the median of your baseline, the weeks before the change.' },
      {
        say: 'Two rules tell you whether a pattern is probably real. Learn them cold.',
        board: {
          title: 'Run chart rules',
          lines: [
            'Shift: six or more points in a row on one side of the median',
            'Points exactly on the median are skipped',
            'Trend: five or more points in a row all going up or all down',
            'Few points make a weak story; aim for ten or more',
          ],
        },
      },
      {
        solve: {
          title: 'The baseline median',
          prompt: 'Six baseline weeks of falls per 1,000 patient-days: 3.2, 2.8, 3.0, 3.4, 2.6, 3.1. What is the median?',
          answer: 3.05,
          tolerance: 0.01,
          hints: [
            'Put the six numbers in order from smallest to largest.',
            'With six numbers, the median is the average of the middle two.',
            'Sorted: 2.6, 2.8, 3.0, 3.1, 3.2, 3.4. Average 3.0 and 3.1.',
          ],
          solution: 'Sorted: 2.6, 2.8, 3.0, 3.1, 3.2, 3.4. The middle two are 3.0 and 3.1, and their average is 3.05.',
          after: 'Draw that line at 3.05. Every new point is read against it.',
        },
      },
      {
        check: {
          ask: 'After the change, the next six weekly rates are 2.4, 2.2, 2.5, 2.1, 2.3, 2.0. The baseline median is 3.05. What do you see?',
          replies: [
            'A shift: six in a row below the median',
            'A trend only',
            'Nothing, since six points is too few',
            'A balancing measure rising',
          ],
          right: 0,
          why: 'Six points in a row on one side of the median meets the rule for a shift. It is unlikely to be luck. A balancing measure is a different chart.',
        },
      },
      {
        check: {
          ask: 'Five weekly rates in a row: 3.4, 3.1, 2.9, 2.6, 2.3. Each one lower than the last. Which rule is met?',
          replies: [
            'A shift below the median',
            'A downward trend',
            'Only an outlier',
            'Too few points to say anything',
          ],
          right: 1,
          why: 'Five or more points in a row, all going down, is a trend. A shift needs six on one side of the median, and these cross it.',
        },
      },
      { say: 'A shift or a trend is a clue, not a verdict. Check what else changed in those weeks: new staff, a new unit census, a new way of counting.' },
      { say: 'Now the test. Quality teams use PDSA: Plan, Do, Study, Act. The secret is size. Start so small that failing costs you an afternoon.' },
      {
        say: 'Each letter has a job, and the Plan includes a prediction. A prediction lets you learn even when you are wrong.',
        board: {
          title: 'PDSA, small',
          lines: [
            'Plan: what, who, where, a prediction, a measure',
            'Do: one nurse, one shift, a few patients',
            'Study: compare with the prediction; note surprises',
            'Act: adopt, adjust or drop; then go round again',
            'Spread only after small tests go well',
          ],
        },
      },
      { say: 'If a new handoff fails with one nurse on one shift, you lost an afternoon. If it fails on the whole hospital, you lost a quarter and some trust.' },
      {
        code: {
          title: 'Write a PDSA plan',
          kind: 'write',
          prompt: 'Write the Plan step of a PDSA for testing a daily check on whether each urinary catheter still needs to stay. Say what you will test, who and when, what you predict, and what you will measure.',
          starter: 'We will fix catheters.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Specific: 35 to 110 words', words: [35, 110] },
            { name: 'Small: names one or two nurses, shifts, days or patients', uses: '\\b(one|two|1|2)\\s+(nurses?|shifts?|patients?|days?|units?)\\b', flags: 'i' },
            { name: 'Gives a prediction', uses: '\\b(predict|expect)\\w*', flags: 'i' },
            { name: 'Says what will be measured', uses: '\\b(measure|count|track)\\w*', flags: 'i' },
            { name: 'Does not start with the whole hospital', lacks: '\\b(whole|entire) hospital|all units\\b', flags: 'i' },
          ],
          hints: [
            'Start small: one shift, a few days, one nurse.',
            'Say what you predict will happen, with a number if you can.',
            'End with what you will count, such as how many catheter patients have a documented reason each day.',
          ],
          solution: 'We will test a daily check, asking whether each urinary catheter still needs to stay, on one shift for three days. One nurse will do the check for her patients with catheters. We predict that at least half of the checks will end in a documented reason or a removal order. We will count how many catheter patients have a documented reason each day, and note any catheter that had to go back in.',
          review: 'The professor looks for a small first test, a named person and time, a prediction, and a measure including something that could go wrong.',
          after: 'Small, specific and predicted. That test is ready for Monday.',
        },
      },
      { say: 'Write each test down before you run it. A prediction on paper is how you learn from being wrong, and a team that learns keeps its credibility.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one rate from your unit or your own life, its numerator and denominator, and why that denominator is fair.',
          example: 'Missed study sessions per 10 planned. It is fair because every planned session was a chance to miss.',
        },
      },
      { say: 'Next unit is the job itself: how nurses use all this today, with real tools and real requests.' },
    ],
    recap: [
      'A rate is events divided by the right exposure, times 1,000: catheter-days for catheter infections, patient-days for falls.',
      'On a run chart, six points in a row on one side of the baseline median is a shift, and five in a row up or down is a trend.',
      'A PDSA test starts tiny, with a prediction and a measure. Study the result, then adopt, adjust or drop it.',
    ],
    words: [
      { term: 'catheter-day', means: 'one day with one urinary catheter in place: the exposure for catheter infections' },
      { term: 'median', means: 'the middle value when the numbers are put in order' },
      { term: 'shift', means: 'six or more points in a row on one side of the median' },
      { term: 'trend', means: 'five or more points in a row all going up or all going down' },
      { term: 'prediction', means: 'what you expect a test to show, written down before you try it' },
    ],
    homework: {
      deed: 'Write a PDSA plan for a tiny change in your own life or a class project',
      how: '1. Choose a small change, such as a ten-minute daily review or a checklist for a lab. 2. Write the Plan: what, who, when, your prediction and one measure. 3. Run the test for three days and write what you did, what you saw, and what you will change. 4. Keep the page.',
      link: 'https://www.ihi.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs310-9',
    title: 'The evidence brief for your manager',
    minutes: 13,
    goals: [
      'List where nurses look first for evidence on the job',
      'Lay out a one-page evidence brief',
      'Word a bottom line honestly, including when the evidence is weak',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: the job. From here, every lesson is one realistic case, with the tools and the writing that go with it.',
        board: {
          title: 'Lesson 9: The Evidence Brief',
          lines: [
            'A manager asks; you have a week',
            'Where nurses look first on the job',
            'The one-page evidence brief',
            'Honest wording for a bottom line',
          ],
        },
      },
      { say: 'On the job, evidence arrives as a request. Your manager stops you in the hall: “Should we start bedside shift report on nights? Can you look into it?”' },
      { say: 'She does not want forty papers. She wants to know what to do, how sure you are, and what it would take. That is an evidence brief.' },
      {
        say: 'Look for answers in a smart order. The quickest stops come first, and the deep search is saved for what is left.',
        board: {
          title: 'Where to look, in order',
          lines: [
            'Your hospital’s policy library: what you already require',
            'Point-of-care tools: UpToDate, DynaMed, Nursing Reference Ctr',
            'Guidelines from professional bodies and agencies',
            'Cochrane and the JBI database: reviews already done',
            'PubMed or CINAHL for primary studies, with a librarian',
          ],
        },
      },
      { say: 'Start with summaries and reviews. If a good review answers your question, you may not need a single trial. Save the deep search for gaps.' },
      {
        check: {
          ask: 'You have two days to answer a manager’s practice question. Which is the best first stop?',
          replies: [
            'Your policy library and a recent review or guideline',
            'Every trial in PubMed, newest first',
            'A social media group of nurses',
            'Your memory from nursing school',
          ],
          right: 0,
          why: 'Policies show what you already require, and a current review or guideline has already done the heavy reading. Memory and social posts are not evidence you can cite.',
        },
      },
      {
        say: 'Now the page itself. One page. If it grows to three, nobody reads it, and the work was wasted.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Question (PICO) and why it came up now',
            'Bottom line in two sentences',
            'Evidence table: source, type, level, finding',
            'Fit and harms for our unit',
            'Recommendation and what we would measure',
          ],
        },
      },
      { say: 'Put the bottom line first. Managers read the top and decide whether to read on. Make the top worth it.' },
      {
        say: 'Say how sure you are in plain words. Four words cover most cases, and each one has a meaning.',
        board: {
          title: 'Honest wording',
          lines: [
            'Strong: several good studies or a review agree',
            'Moderate: some good studies, some gaps',
            'Weak: small, indirect or old evidence',
            'Mixed: good studies disagree',
            'Say which one, and say why',
          ],
        },
      },
      {
        check: {
          ask: 'Three small studies on other units suggest a benefit, but none is randomized. Which wording is honest?',
          replies: [
            'Proven to work',
            'Evidence says it fails',
            'Weak to moderate evidence: promising, not settled',
            'No one has ever studied it',
          ],
          right: 2,
          why: 'Small, non-randomized studies justify “promising,” not “proven.” Overstating costs your credibility; understating hides a useful lead.',
        },
      },
      { say: 'Be honest about gaps. “The evidence is mixed” is a useful finding, and it can save your unit from a costly change.' },
      { say: 'Use your hospital librarian. Many hospital libraries will build or check a search for staff in a day or two, usually at no charge to you.' },
      { say: 'Keep patients out of it. A brief uses published studies and unit totals. Never paste names, record numbers or birth dates into notes you carry home.' },
      { say: 'Send the brief with a two-line email: what it is, the bottom line, and when you can talk it over. Then be ready to answer questions.' },
      {
        code: {
          title: 'Write the bottom line',
          kind: 'write',
          prompt: 'Practice facts: three small studies on other units, none randomized, each reporting fewer patient complaints after bedside report; no harms found; no data on falls. Write the bottom line for your manager in three or four sentences.',
          starter: 'It works, so we should do it.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Says how strong the evidence is (weak, moderate, limited, mixed…)', uses: '\\b(weak|moderate|limited|mixed|early)\\b', flags: 'i' },
            { name: 'Ends with a suggestion', uses: '\\b(suggest|recommend)\\w*', flags: 'i' },
            { name: 'Proposes a pilot or a measure', uses: '\\b(pilot|measure|track|count)\\w*', flags: 'i' },
            { name: 'No overclaiming (prove, always, guarantee)', lacks: '\\b(prove[sdn]?|proven|always|guarantee\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with how strong the evidence is, in one honest word.',
            'Then the facts: how many studies, what kind, what they reported and what they did not measure.',
            'End with your suggestion, such as a short pilot that tracks patient complaints and falls.',
          ],
          solution: 'The evidence for bedside shift report is limited. Three small studies on other units, none randomized, report fewer patient complaints and no harms, but none measured falls. Because the studies are small and indirect, I would call the evidence weak to moderate. I suggest a short pilot on one shift, tracking patient complaints and falls, before we decide for the whole unit.',
          review: 'The professor looks for an honest strength word, the facts in order, what is missing, and a modest recommendation that includes a measure.',
          after: 'That is a bottom line a manager can act on, and you will not have to take a word of it back.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Your manager asks why the brief says “the evidence is mixed” instead of a yes or a no. What do you tell her?',
          look: ['mixed', 'honest', 'pilot', 'measure', 'decide'],
          model: 'Because good studies disagree, a flat yes or no would overstate what we know. Mixed evidence is a finding: it tells us to test on a small scale and measure the result on our own unit before we decide.',
        },
      },
      { say: 'Next, how to present a study to a room of colleagues in ten minutes.' },
    ],
    recap: [
      'Look in a smart order: your policies, point-of-care tools, guidelines, reviews, and only then primary studies, with a librarian’s help.',
      'A one-page brief has the question, a two-sentence bottom line first, an evidence table, fit and harms, and a recommendation with a measure.',
      'Word the strength honestly: strong, moderate, weak or mixed, and say why. Overclaiming costs more credibility than admitting a gap.',
    ],
    words: [
      { term: 'evidence brief', means: 'a one-page summary of the evidence on a practice question, with a bottom line first' },
      { term: 'point-of-care tool', means: 'a quick reference for clinicians, such as UpToDate or DynaMed' },
      { term: 'clinical practice guideline', means: 'a set of recommendations written by experts from the evidence' },
      { term: 'bottom line', means: 'the answer and how sure you are, said in two sentences' },
      { term: 'JBI', means: 'an international nursing and health research group that publishes evidence summaries' },
    ],
    homework: {
      deed: 'Write a half-page bottom line from a real review or guideline',
      how: '1. Pick a practice question you care about and write it as a PICO. 2. Find one recent review or guideline on it, such as a Cochrane review. Read its summary. 3. Write a bottom line of three or four sentences using the honest wording scale. 4. Add one catch, a harm or a gap, and one suggestion. Save the page.',
      link: 'https://www.cochranelibrary.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs310-10',
    title: 'Journal club and the practice council',
    minutes: 12,
    goals: [
      'Choose an article worth presenting to colleagues',
      'Plan a ten-minute presentation that ends in a decision',
      'Answer hard questions without getting defensive',
    ],
    steps: [
      {
        say: 'Today’s case: the unit practice council asks you to present one article in ten minutes at journal club.',
        board: {
          title: 'Lesson 10: Journal Club and the Practice Council',
          lines: [
            'What journal club is for',
            'Choosing the article',
            'Ten minutes that work',
            'Answering hard questions',
          ],
        },
      },
      { say: 'Many hospitals run a journal club or a practice council: staff nurses who review how things are done. You may be asked to present.' },
      { say: 'The point is not to show that you read it. The point is to help colleagues decide whether to change something.' },
      {
        say: 'Choose the article with care. A poor choice wastes ten minutes of eight busy people.',
        board: {
          title: 'Choosing the article',
          lines: [
            'Tied to a real question from your unit',
            'A review or guideline beats one small study',
            'Recent enough to matter, usually the last ten years',
            'Full text you can read, not only an abstract',
            'Read the methods and limits yourself',
          ],
        },
      },
      {
        check: {
          ask: 'The council is debating hourly rounding on nights. Which article is the best pick?',
          replies: [
            'A recent systematic review of rounding in hospital units',
            'A news story about one hospital’s rounding',
            'A vendor’s flyer for a call-light system',
            'A fifteen-year-old editorial from another country',
          ],
          right: 0,
          why: 'A recent review pools many studies on the exact question. A news story, a flyer and an old editorial are weaker, and the flyer is selling something.',
        },
      },
      {
        say: 'Ten minutes is short. Spend it where it counts, and say the numbers out loud.',
        board: {
          title: 'Ten minutes',
          lines: [
            '1 min: the question, and why it matters here',
            '2 min: what they did, in plain words',
            '3 min: what they found: numbers and time frame',
            '2 min: how strong, and what fits or does not',
            '2 min: what we could try; discussion',
          ],
        },
      },
      { say: 'Practice it once aloud with a timer. Almost everyone runs long the first time. Better to find out at home than in front of the council.' },
      { say: 'Bring one page, not twenty slides. A small table with the key numbers beats ten slides of text.' },
      { say: 'Do not read the abstract aloud. Your colleagues can read. Tell them what you would tell a friend at the nurses’ station.' },
      {
        check: {
          ask: 'You are three minutes in and your talk is running long. Which part do you protect?',
          replies: [
            'The history of the field',
            'The sampling details',
            'The list of authors',
            'The findings and what they mean for your unit',
          ],
          right: 3,
          why: 'The room needs the results and what they mean here. History and fine detail can go on the handout for anyone who wants them.',
        },
      },
      { say: 'Then the hard questions. “That was a different hospital.” “We tried that already.” These are good questions, and the answer is not to bristle.' },
      {
        say: 'Have an answer ready for each. Most of them are real concerns, and treating them so builds trust.',
        board: {
          title: 'Answering hard questions',
          lines: [
            '“Different hospital”: name what differs and why it matters',
            '“We tried it”: ask what was measured, and for how long',
            '“Who paid?”: say who funded it, and whether it matters',
            '“I don’t know”: say so, and offer to find out',
            'Write the questions down for the next step',
          ],
        },
      },
      {
        lab: {
          title: 'Build the one-page handout',
          at: 1,
          intro: 'Come to the evidence board. A practice article is pinned up. Decide what goes on the one page that you hand to the council.',
          steps: [
            {
              do: 'Read the practice article',
              see: 'It is a review of 14 studies of bedside shift report. Most are small and found higher patient satisfaction. Two measured falls, with mixed results. None was on a night shift.',
            },
            {
              do: 'Pick the top of the page',
              ask: 'What belongs in the top box of the handout?',
              replies: [
                'The reviewers’ names and where they work',
                'The question and the bottom line',
                'The full list of 14 references',
              ],
              right: 1,
              why: 'A busy reader needs the question and the answer first. Names and long reference lists go at the bottom, if at all.',
            },
            {
              do: 'Choose the fit statement',
              ask: 'Which line best says how the article fits your night shift?',
              replies: [
                'None of the studies was on nights, so the fit is uncertain',
                'It fits, since all hospitals are alike',
                'It does not fit, because it was a review',
              ],
              right: 0,
              why: 'Fit is about patients and setting. The gap is real, and naming it plainly helps the council decide what to test.',
            },
            {
              do: 'Prepare for a question',
              ask: 'Someone asks, “Did they measure falls?” What is the honest answer?',
              replies: [
                'Yes, falls clearly dropped',
                'Two of the 14 did, and the results were mixed',
                'No, no study measured anything',
              ],
              right: 1,
              why: 'The facts are two studies and mixed results. A plain, exact answer is the one you can stand behind.',
            },
          ],
          record: 'In your own words: why does the handout put the bottom line first?',
          after: 'Good handout. One page, the answer on top, the gap named.',
        },
      },
      {
        code: {
          title: 'Write the three-sentence summary',
          kind: 'write',
          prompt: 'Practice article: a review of 14 studies, mostly small, reporting higher patient satisfaction with bedside report; two measured falls with mixed results. Write a three-sentence summary for the council: what was studied, what was found, and what it means for your unit.',
          starter: 'The article says bedside report is great.',
          tests: [
            { name: 'Exactly three sentences', sentences: [3, 3] },
            { name: '35 to 100 words', words: [35, 100] },
            { name: 'Gives the number of studies (14)', uses: '\\b14\\b' },
            { name: 'Says the falls results were mixed or unclear', uses: '\\b(mixed|unclear|uncertain)\\b', flags: 'i' },
            { name: 'Says what it means for your unit', uses: '\\b(unit|our)\\b', flags: 'i' },
            { name: 'No overclaiming (prove, always)', lacks: '\\b(proves?|proven|always)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: what the review looked at, with the number of studies.',
            'Sentence two: what most found and what the two that measured falls found.',
            'Sentence three: what you suggest for your unit, such as a pilot.',
          ],
          solution: 'A review of 14 studies looked at whether bedside shift report changes how patients rate their care and whether it affects falls. Most of the studies were small and found higher patient satisfaction, but the two that measured falls gave mixed results. For our unit, this suggests a pilot to test satisfaction first, while we measure falls to see what happens here.',
          review: 'The professor looks for the number of studies, what they found and did not find, and a practical meaning for the unit, in plain words.',
          after: 'Three sentences, and a colleague knows exactly what to ask next.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one article or topic you could present, and one hard question you expect to hear about it.',
          example: 'A review of hourly rounding. Someone will say our nights are too short-staffed for it.',
        },
      },
      { say: 'If the council wants to go ahead, the next step is a small test, not a rollout. You already know how to plan one.' },
      { say: 'After the meeting, send short minutes: the decision, who owns the next step, and the date. A talk that ends in a decision is a good talk.' },
    ],
    recap: [
      'Choose an article tied to a real unit question, preferably a recent review or guideline, and read its methods and limits yourself.',
      'Spend ten minutes on the question, the method, the numbers, the strength and fit, and a suggestion; put the key numbers on one page.',
      'Treat hard questions as real concerns: name what differs, ask what was measured, say who paid, and say “I don’t know” when you do not.',
    ],
    words: [
      { term: 'journal club', means: 'a regular meeting where colleagues review and discuss a published study' },
      { term: 'practice council', means: 'a group of staff nurses who review and change how care is done on a unit' },
      { term: 'handout', means: 'a one-page summary with the question, the bottom line and the key numbers' },
      { term: 'minutes', means: 'a short written record of what was decided and who does what next' },
    ],
    homework: {
      deed: 'Make a one-page handout for a free article and say it aloud in ten minutes',
      how: '1. Find a free, full-text article on a practice question in PubMed Central. A review is best. 2. Make a one-page handout: the question and bottom line on top, a small table of key numbers, fit and one catch. 3. Say the talk aloud once with a timer, or give it to a friend or classmate. 4. Write down the hardest question they asked.',
      link: 'https://pmc.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs310-11',
    title: 'Quality improvement, research and ethics',
    minutes: 13,
    goals: [
      'Tell a quality improvement project from research',
      'Protect privacy when you collect and share unit data',
      'Name who to ask before you start',
    ],
    steps: [
      {
        say: 'Today’s case: Carla’s team cut catheter infections, and a nurse says, “Let’s publish it.” Do they need an ethics review?',
        board: {
          title: 'Lesson 11: Improvement, Research and Ethics',
          lines: [
            'Quality improvement or research?',
            'Privacy: HIPAA and small numbers',
            'Doing no harm in a project',
            'Who to ask before you start',
          ],
        },
      },
      { say: 'Before anyone collects data, ask what kind of project it is. That one question decides who has to approve it.' },
      {
        say: 'Here is the usual split. It is not always sharp, which is why you ask.',
        board: {
          title: 'Two kinds of project',
          lines: [
            'QUALITY IMPROVEMENT: make care better here, now',
            '  Plans change as you learn; results are for the unit',
            'RESEARCH: produce knowledge others can use',
            '  A fixed plan, often a comparison, usually IRB review',
            'The line can blur: ask, do not decide alone',
          ],
        },
      },
      { say: 'An IRB, an institutional review board, is the committee that protects people in research. In the U.S. it works under federal rules.' },
      { say: 'Most hospitals have a quality department or an IRB office that decides which your project is. It is usually a short form and a quick reply.' },
      {
        check: {
          ask: 'Who should decide whether your unit project counts as research?',
          replies: [
            'You, because you know the project best',
            'Your coworkers, by a vote',
            'The journal that might publish it',
            'The IRB or the quality office, by their process',
          ],
          right: 3,
          why: 'It is the review office’s call, not the project leader’s. The people closest to a project are the worst placed to judge their own.',
        },
      },
      { say: 'Publishing quality work is normal. A guide called SQUIRE tells you how to report improvement studies. Tell the story, and call it what it is.' },
      { say: 'Privacy comes next. In the U.S., HIPAA lists identifiers such as names, record numbers and birth dates. De-identified data has them removed.' },
      {
        say: 'Even without names, small numbers can give a person away. Think about who could read your chart and guess.',
        board: {
          title: 'Protect privacy',
          lines: [
            'Collect the minimum data you need',
            'No names, record numbers or birth dates in your files',
            'Report totals, never one patient’s story',
            'Small counts can identify people: combine groups',
            'Keep files on approved hospital systems only',
          ],
        },
      },
      {
        check: {
          ask: 'A chart shows one patient with a rare infection on a 12-bed unit, with her age and room. What is the problem?',
          replies: [
            'Nothing, because the name is left off',
            'The chart is too colorful',
            'Age, room and a rare condition can identify her; report totals',
            'It is fine because it stays on the unit',
          ],
          right: 2,
          why: 'Rare conditions, ages and room numbers on a small unit point to one person. Report larger groups or totals instead.',
        },
      },
      { say: 'Do no harm. A pilot should never take standard safe care away from anyone. If a pilot changes how patients are cared for, tell them in plain words.' },
      { say: 'Fairness counts too. Where you can, look at results by group, such as age or language, so a change that helps some does not quietly miss others.' },
      {
        say: 'A short checklist before you start saves a lot of trouble later.',
        board: {
          title: 'Before you start',
          lines: [
            'Ask the IRB or quality office what the project is',
            'Name an owner and a sponsor, such as your manager',
            'Write the aim, the measure and the data you will use',
            'Plan where data lives and who can see it',
            'Keep a record of the decision you were given',
          ],
        },
      },
      {
        code: {
          title: 'Email the quality office',
          kind: 'write',
          prompt: 'Write a short email to your hospital’s quality office asking whether your daily catheter check project needs review. Say what you plan to do, what data you will use, and what you would like back.',
          starter: 'Can I do a project?',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Asks about review', uses: '\\breview\\b', flags: 'i' },
            { name: 'Names the project (catheter)', uses: '\\bcatheters?\\b', flags: 'i' },
            { name: 'Says what data and that it is protected (totals, no names)', uses: '\\b(totals|de-identified|no (patient )?(names|identifiers))\\b', flags: 'i' },
            { name: 'Asks for something back (a form, an answer)', uses: '\\b(form|answer|let us know|tell us|send)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who you are and what the unit wants to try, in one sentence.',
            'Say what you will count, and that you will use unit totals with no patient names.',
            'Close by asking whether it counts as improvement or needs review, and what form to fill in.',
          ],
          solution: 'Hello, I am a nurse on 4 West, and my unit would like to try a daily check on whether each urinary catheter still needs to stay. We plan to count catheter-days and infections each month and compare them with the last six months. We will use unit totals only, with no patient names or record numbers. Could you tell us whether this counts as quality improvement or needs review by the IRB? If it needs a form, please send it. Thank you, Carla.',
          review: 'The professor looks for a clear plan, the data named and protected, and a direct question about review, in a courteous short email.',
          after: 'Short, clear and polite. The office can answer that in one reply.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A nurse says, “It is only a small project, so I do not need to ask anyone.” What would you tell her?',
          look: ['review', 'quality office', 'privacy', 'ask', 'decide'],
          model: 'Size does not decide it. The quality office or IRB decides whether a project needs review, and a quick question protects patients, her and the unit, including how data is kept private.',
        },
      },
      { say: 'Next, how to bring your colleagues along once the project is approved.' },
    ],
    recap: [
      'Quality improvement makes care better here and now; research aims at knowledge for others. The IRB or quality office decides which a project is.',
      'Protect privacy: collect the minimum, strip names, record numbers and birth dates, report totals, and watch small counts.',
      'Do no harm and be fair: never remove standard care, tell patients plainly, and look at results by group.',
    ],
    words: [
      { term: 'quality improvement', means: 'a project to make care better in one place, with plans that change as you learn' },
      { term: 'IRB', means: 'institutional review board: the committee that protects people in research' },
      { term: 'HIPAA', means: 'the U.S. privacy law for patient information' },
      { term: 'de-identified', means: 'with names, record numbers, birth dates and other identifiers removed' },
      { term: 'SQUIRE', means: 'a guide for reporting quality improvement studies' },
    ],
    homework: {
      deed: 'Write the review-office email and a five-rule privacy checklist',
      how: '1. Choose a small project idea, real or practice. 2. Write the email asking whether it needs review, using the three parts from class. 3. Write five privacy rules you would follow with its data. 4. If you are in school, ask an instructor how projects like this are approved. Never use real patient information.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs310-12',
    title: 'Leading the change: huddles, champions, SBAR',
    minutes: 13,
    goals: [
      'Say why good evidence still stalls on a unit',
      'Build a small team and run a five-minute huddle',
      'Write an SBAR request that asks for something exact',
    ],
    steps: [
      {
        say: 'Today’s case: the pilot of bedside shift report is approved, and the night shift says, “We do not have time.”',
        board: {
          title: 'Lesson 12: Leading the Change',
          lines: [
            'Why good evidence still stalls',
            'Champions and the team',
            'The five-minute huddle',
            'Asking in SBAR',
          ],
        },
      },
      { say: 'A good question and a good search do not change a unit. People do. This lesson is the people part, and it is where most projects live or die.' },
      {
        say: 'Look at why changes stall. Almost every one of these is fixable.',
        board: {
          title: 'Why changes stall',
          lines: [
            'No one owns it',
            'The people doing the work were never asked',
            'It adds steps and removes none',
            'No one sees the results',
            'The old habit wins at 3 a.m.',
          ],
        },
      },
      {
        check: {
          ask: 'The night shift says a new routine “takes too long.” What is the best first move?',
          replies: [
            'Ask what takes the time, watch it with them, and adjust',
            'Order them to comply',
            'Leave night shift out of the pilot',
            'Send an email with the policy attached',
          ],
          right: 0,
          why: 'A complaint about time is often a real barrier. Listening and watching shows what to fix. Orders and emails leave the barrier standing.',
        },
      },
      { say: 'Ask the night nurses to walk you through a shift. You will see where five minutes could come from, and they will see that you asked.' },
      { say: 'Resistance is information. Sometimes it is a task that has no room in the shift. Listen for the real problem, then fix what you can.' },
      {
        say: 'Build the team early. Include the people who will do the work, on every shift, and one person with authority.',
        board: {
          title: 'Build the team',
          lines: [
            'A champion on each shift, nights included',
            'A sponsor with authority, usually the manager',
            'One voice from each role: aide, charge nurse, unit clerk',
            'Someone who can pull the numbers',
            'Patients or families, if they will join',
          ],
        },
      },
      { say: 'The champion is a peer, not a boss. People copy a coworker they respect. Pick someone credible, and give her time on the schedule to do it.' },
      { say: 'The huddle keeps the change alive day to day. Five minutes at shift start: today’s one thing, yesterday’s result, and one problem to fix.' },
      {
        check: {
          ask: 'A pilot huddle runs twenty minutes and staff start skipping it. What do you change?',
          replies: [
            'Make it longer and more thorough',
            'Cut it to five minutes: one thing, one result, one problem',
            'Hold it monthly instead',
            'Drop huddles altogether',
          ],
          right: 1,
          why: 'A huddle people can attend in the middle of a shift is a huddle that happens. Short, daily and focused beats long and skipped.',
        },
      },
      { say: 'Sooner or later you must ask for something: time, a go-ahead, a change to an order set. Nurses already know a structure for it. It is SBAR.' },
      {
        say: 'You used SBAR for a patient. The same four parts work for a request to a manager.',
        board: {
          title: 'SBAR for a request',
          lines: [
            'S, Situation: what is happening, in one sentence',
            'B, Background: the evidence and what you tried',
            'A, Assessment: your view of the problem and options',
            'R, Recommendation: exactly what you ask, and by when',
            'Add the number you will measure',
          ],
        },
      },
      {
        solve: {
          title: 'Plan the run chart',
          prompt: 'You have six weekly points of baseline and plan an eight-week pilot, one point a week. How many points will the run chart hold at the end?',
          answer: 14,
          unit: 'points',
          hints: [
            'Count the baseline weeks and the pilot weeks.',
            'One point a week means one point a week in each part.',
            '6 + 8.',
          ],
          solution: 'Six baseline weeks plus eight pilot weeks is 14 weekly points. Enough to look for a shift in the pilot weeks against the baseline median.',
          after: 'Fourteen points. Plan the data before the pilot, not after.',
        },
      },
      {
        code: {
          title: 'Write an SBAR request',
          kind: 'write',
          prompt: 'Write an SBAR for your manager asking for an eight-week pilot of bedside shift report on one unit. Label the four parts S:, B:, A: and R:, each in its own paragraph.',
          starter: 'Can we try something new on nights?',
          tests: [
            { name: 'Four paragraphs, one for each part', paragraphs: [4, 4] },
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'Has an S: part', uses: '\\bS:' },
            { name: 'Has a B: part', uses: '\\bB:' },
            { name: 'Has an A: part', uses: '\\bA:' },
            { name: 'Has an R: part', uses: '\\bR:' },
            { name: 'Asks for an eight-week pilot', uses: '\\b(eight|8)[- ]week\\b', flags: 'i' },
            { name: 'Names something to measure', uses: '\\b(measure|track|count)\\w*', flags: 'i' },
          ],
          hints: [
            'S: one sentence on what is happening now at the handoff.',
            'B: the evidence in a sentence or two, honestly worded, and what has been tried.',
            'R: your exact ask, the eight weeks, the measure, and when you will report back.',
          ],
          solution: 'S: Night shift and day shift hand off at the desk, and patients tell us they often do not know the plan.\n\nB: Several small studies report higher patient satisfaction with bedside report, and a few measured falls with mixed results. A short trial by our team went without problems.\n\nA: The evidence is limited but promising, and the risk is low. The main worry is the extra time on nights.\n\nR: I recommend an eight-week pilot on our unit, with a champion on each shift. We will track patient complaints and falls per 1,000 patient-days, and bring you the run chart at week eight.',
          review: 'The professor looks for four labeled parts, honest evidence wording, a named worry, and an exact ask with a measure and a time.',
          after: 'An exact ask, an honest background, a number to watch. Managers can say yes to that.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write who you would ask to be champion on each shift, and why a peer works better than an order.',
          example: 'Dana on nights, because the night staff trust her. An order makes people comply; a peer makes them curious.',
        },
      },
      { say: 'Put the request in writing even if you also say it aloud. A written ask can be forwarded to the person who decides, and it will not change on the way.' },
      { say: 'Finish by thanking people and showing the chart. When staff see the number move, they know their effort mattered. That is what keeps a change alive.' },
    ],
    recap: [
      'Changes stall when no one owns them, the workers were not asked, steps are added with none removed, or no one sees results.',
      'Build a team with a champion on every shift and a sponsor with authority, and run a short daily huddle.',
      'Ask in SBAR: situation, background, assessment, and a recommendation with an exact ask, a measure and a date.',
    ],
    words: [
      { term: 'champion', means: 'a respected peer who helps colleagues adopt a change' },
      { term: 'sponsor', means: 'a leader with the authority to approve and protect a project' },
      { term: 'huddle', means: 'a short stand-up meeting at shift start, for one thing, one result, one problem' },
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: a structure for a clear request' },
      { term: 'barrier', means: 'something real that stops a change from working in daily routine' },
    ],
    homework: {
      deed: 'Write an SBAR request for a small change in your school or workplace',
      how: '1. Choose a small change, such as a handoff checklist for a lab or a standing study-group time. 2. Write an SBAR in four labeled paragraphs with an exact ask and a date. 3. Name one number you would track. 4. Read it aloud to someone and ask whether the ask is clear. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs310-13',
    title: 'Project step 1: choose the question and plan',
    minutes: 12,
    goals: [
      'Choose a practice question you can finish in four sittings',
      'Write the PICO and test it with a quick search',
      'Set four dated sittings and the rules of the project',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. This is one project, carried through four lessons. At the end you will have a page of your own work to keep and to show.',
        board: {
          title: 'Lesson 13: Your Project, Step 1 (Plan)',
          lines: [
            'The project: an evidence brief and a measure plan',
            'Choose a question you can finish',
            'Plan four sittings',
            'The rules: safe, private, honest',
          ],
        },
      },
      {
        say: 'Here is what you will make. Every piece is something you have already learned to do.',
        board: {
          title: 'What you will make',
          lines: [
            'One page: question, bottom line, evidence table',
            'Fit and harms, and a recommendation',
            'A one-page plan to measure the change',
            'Sources: PubMed, Cochrane, a library',
            'Sitting 1 plan · 2 do · 3 check · 4 finish',
          ],
        },
      },
      { say: 'You do not need a hospital unit. Any practice question a nurse could face works: a routine, a teaching method, a way of handing off care.' },
      { say: 'Pick one you care about. A student can use something seen in a clinical or read about. A working nurse can use a habit on her own unit.' },
      {
        say: 'A good project question has a few qualities. Check yours against them before you commit.',
        board: {
          title: 'A question you can finish',
          lines: [
            'About a real practice, in your own words',
            'A foreground question: it compares actions',
            'One group, one action, one outcome',
            'Safe on paper: you will not touch any patient',
            'Some studies exist, but not thousands',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a four-sitting project?',
          replies: [
            'Is nursing a good career?',
            'How can hospitals be safer?',
            'In older inpatients, does a daily walk, compared with usual care, shorten stays?',
            'What is the best way to treat heart disease?',
          ],
          right: 2,
          why: 'It names a group, an action, a comparison and a countable outcome. The others are too wide or ask for opinions.',
        },
      },
      { say: 'Write the PICO and test it with a quick search. If PubMed gives three results or thirty thousand, adjust now, not in sitting three.' },
      {
        check: {
          ask: 'Your quick search returns about 30,000 papers. What do you do?',
          replies: [
            'Read the top ten and stop',
            'Choose a new topic',
            'Add NOT to everything',
            'Narrow the P, I or O and add AND concepts',
          ],
          right: 3,
          why: 'Thirty thousand papers mean the question is too wide. Narrowing the group, action or outcome fits the search to the question. A new topic is rarely needed.',
        },
      },
      { say: 'Next, plan your time. Four sittings of thirty to forty-five minutes. Put each on your calendar now. A project without dates stays an idea.' },
      {
        say: 'This is the road map. Keep it where you can see it.',
        board: {
          title: 'Your four sittings',
          lines: [
            '1: question, PICO, search plan (today’s homework)',
            '2: run the search, screen, fill the evidence table',
            '3: check it, find holes, plan the measures',
            '4: write the page, share it, name it for a résumé',
            'Keep everything in one folder',
          ],
        },
      },
      { say: 'The rules. No patient information, ever: published studies only. No health advice to anyone. Cite your sources, and say what you did not find.' },
      { say: 'Keep a log: a simple file with dates. What you searched, where, what you found, what you changed. It is your proof, and it makes sitting four easy.' },
      { say: 'Ask a librarian to look at your search plan if you can. A school or public library will often do it for free, and it takes ten minutes.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan as a short paragraph: your PICO question, the databases you will search, and when your four sittings will happen.',
          starter: 'I will research something.',
          tests: [
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: '45 to 150 words', words: [45, 150] },
            { name: 'Has a comparison in the question', uses: '\\b(compared (with|to)|versus|vs\\.?|instead of|rather than)\\b', flags: 'i' },
            { name: 'Names a database (PubMed, Cochrane, CINAHL)', uses: '\\b(PubMed|Cochrane|CINAHL)\\b', flags: 'i' },
            { name: 'Gives the sittings or dates', uses: '\\b(sittings?|sessions?|week|weekend|Saturday|Sunday|days?)\\b', flags: 'i' },
            { name: 'No vague words (good, better, improve)', lacks: '\\b(good|better|safer|improve[sd]?|well)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question in PICO form, with the group, the action, the comparison and the outcome.',
            'Then say where you will search, and that you will log every search.',
            'End with when: four sittings, with real days.',
          ],
          solution: 'My question is: in hospitalized older adults, does a daily supervised walk, compared with usual care, shorten the length of stay? I will search PubMed and the Cochrane Library, and I will ask a librarian to check my search. I will work in four sittings of forty minutes on Saturday and Sunday this week and next. I will keep a log of every search and every decision.',
          review: 'The professor looks for a full PICO with a comparison, named databases, a log, and real dates for four sittings.',
          after: 'That is a plan. A stranger could pick it up and know exactly what you are doing.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does a project need a narrow question and fixed dates before you start searching?',
          look: ['narrow', 'finish', 'search', 'time', 'log'],
          model: 'A narrow question gives a search that returns a number of papers I can actually read, and dates make sure I finish. Without both, the project grows until it stalls.',
        },
      },
      { say: 'Next time you run the search and fill the evidence table. Bring your plan.' },
    ],
    recap: [
      'The project is an evidence brief with a measure plan, made from free sources in four dated sittings.',
      'A good question has one group, one action, one comparison and one countable outcome, and a quick search shows whether it is the right size.',
      'Keep a log, keep patients out of it, cite your sources and say what you did not find.',
    ],
    words: [
      { term: 'evidence brief', means: 'a one-page summary of the evidence on a practice question' },
      { term: 'search plan', means: 'the databases, concepts and words you will search, written down first' },
      { term: 'search log', means: 'a dated record of every search, what it found and what you changed' },
      { term: 'scope', means: 'how wide a project is: narrow enough to finish' },
    ],
    homework: {
      deed: 'Project step 1: write your PICO, search plan and four dates',
      how: '1. Choose your practice question and write it as one PICO sentence with a time frame. 2. Run a quick search in PubMed and note how many results you get. Adjust until it is between about 50 and 2,000. 3. Write a concept table with at least three words for each concept. 4. Put four sittings on your calendar and start your log file. Save everything in one folder named for the project.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs310-14',
    title: 'Project step 2: run the search and record',
    minutes: 13,
    goals: [
      'Run your search, screen the results and keep a log',
      'Fill an evidence table with design, level, numbers and limits',
      'Know when you have enough, and say so if there is little',
    ],
    steps: [
      {
        say: 'Second sitting. Today the project becomes real work. Open your plan from last time and your log file.',
        board: {
          title: 'Lesson 14: Your Project, Step 2 (Do It)',
          lines: [
            'Run the search and keep a log',
            'Screen to a handful of sources',
            'Fill the evidence table',
            'Know when you have enough',
          ],
        },
      },
      { say: 'Search PubMed, then Cochrane (abstracts are free; a full review may need a library). Save the exact string and the date, so you can repeat it.' },
      { say: 'Look at the first thirty titles. If most are on your topic, good. If not, change the words, not the question, and log the change.' },
      {
        check: {
          ask: 'Your results are mostly about children, but your group is older adults. What do you do?',
          replies: [
            'Keep them all',
            'Change your group to children',
            'Add an age term or filter, then log the change',
            'Delete the group from your question',
          ],
          right: 2,
          why: 'The question is yours, so the search bends to it. A filter or an age term narrows to your group, and the log records what you did.',
        },
      },
      {
        say: 'Screen in three passes, each one stricter than the last, and write down how many you dropped.',
        board: {
          title: 'Screening in three passes',
          lines: [
            'Title: drop what is clearly off topic',
            'Abstract: drop wrong patients, wrong outcome, not a study',
            'Full text: read for method and numbers',
            'Log how many dropped at each pass, and why',
            'Aim to keep three to six sources',
          ],
        },
      },
      { say: 'Prefer systematic reviews and guidelines first, then trials, then cohort studies. One strong review can replace four weak papers.' },
      {
        say: 'Now the evidence table, one row for each source you keep. Short cells, plain words.',
        board: {
          title: 'The evidence table',
          lines: [
            'Source, design and level, who, how many',
            'What was compared, and for how long',
            'The main result, with numbers',
            'The biggest limit or harm',
            'One row per source; stay short',
          ],
        },
      },
      { say: 'Pull numbers yourself when you can. If an abstract gives only a percent, find the counts in the results and work out the difference.' },
      {
        solve: {
          title: 'Work out the difference',
          prompt: 'A practice source reports that 15 of 150 older adults in a walking program developed delirium, against 24 of 150 on usual care. What is the absolute risk reduction, in percentage points?',
          answer: 6,
          unit: 'percentage points',
          accept: ['6%', '6 points'],
          hints: [
            'Turn each count into a percent: 15 of 150 and 24 of 150.',
            '15 ÷ 150 = 10%. 24 ÷ 150 = 16%.',
            'Take the walking rate away from the usual-care rate.',
          ],
          solution: '15 ÷ 150 = 10%. 24 ÷ 150 = 16%. ARR = 16% − 10% = 6 percentage points, which is an NNT of about 17.',
          after: 'Six points. Write that in the table instead of “fewer cases of delirium.”',
        },
      },
      {
        check: {
          ask: 'Which entry belongs in the “limit” column of your table?',
          replies: [
            'The authors’ job titles',
            'Only 40 patients, followed for one week',
            'The name of the journal',
            'The date you downloaded it',
          ],
          right: 1,
          why: 'A limit is something that weakens the finding, such as a small sample or a short follow-up. Titles, journals and dates do not.',
        },
      },
      {
        say: 'Know when to stop. Here is a checklist, and each line has to be true before you call the search done.',
        board: {
          title: 'Done or not?',
          lines: [
            'New searches only return papers you already hold',
            'You hold a review, a guideline or a trial',
            'Every kept source is logged with its citation',
            'If sources are few, say so plainly',
            'Write down what you did not find',
          ],
        },
      },
      { say: 'Finding little is also a finding. “No trial has compared these two” is a true and useful sentence, and your brief can say it.' },
      { say: 'Do not trust one source with everything. If two good sources disagree, put both in the table and say so. Disagreement is part of the answer.' },
      { say: 'Keep copies. Save each PDF or link in your folder, and put each source’s citation in your log. A plain list in a standard style is enough.' },
      {
        code: {
          title: 'Write one evidence table row',
          kind: 'write',
          prompt: 'Practice source: a randomized trial of 300 hospitalized older adults at one hospital, a daily walk against usual care for up to ten days, stays 0.8 days shorter on average. Write ONE table row as a short paragraph: design and level, who, what was compared, the result, and a limit.',
          starter: 'A trial found it works.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '30 to 90 words', words: [30, 90] },
            { name: 'Names the design (randomized)', uses: '\\brandomi[sz]ed\\b', flags: 'i' },
            { name: 'Gives the number of patients (300)', uses: '\\b300\\b' },
            { name: 'Gives the result (0.8 days)', uses: '0\\.8' },
            { name: 'States a limit', uses: '\\b(limit|limitation|one hospital|small|only one)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the design and its level, then who and how many.',
            'Say what was compared and for how long, then the result with its number.',
            'Close with a limit that weakens the finding, such as only one hospital.',
          ],
          solution: 'Randomized controlled trial (level II): 300 hospitalized older adults, a daily supervised walk compared with usual care for up to ten days. Stays were 0.8 days shorter on average with the walk. Limit: one hospital and a fairly small sample, so it may not fit other units.',
          review: 'The professor looks for design and level, the number of patients, the comparison, the result with its number, and an honest limit.',
          after: 'One row, five facts. Make every row of your own table look like that.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Note one thing in your search so far that surprised you, or that you would do differently.',
          example: 'Most results were about stroke patients. I should have added a term for general medical units.',
        },
      },
      { say: 'Next time you check your own work, find your blind spots, and plan how a change would be measured.' },
    ],
    recap: [
      'Run the search in two databases, log the exact string and date, and screen in three passes: title, abstract, full text.',
      'An evidence table has one short row per source: design and level, who, comparison, result with numbers, and a limit.',
      'Stop when searches return only what you hold. Finding little is a finding, and your brief should say so plainly.',
    ],
    words: [
      { term: 'screening', means: 'reading titles, then abstracts, then full texts to keep only the studies that fit' },
      { term: 'evidence table', means: 'a short table with one row per source and the facts that matter' },
      { term: 'citation', means: 'the standard details that let a reader find a source' },
      { term: 'limitation', means: 'something about a study that weakens how far you can trust its result' },
    ],
    homework: {
      deed: 'Project step 2: run, screen and fill your evidence table',
      how: '1. Run your search in PubMed and in the Cochrane Library. Save each string and the date in your log. 2. Screen in three passes and log the counts and reasons. 3. Keep three to six sources and write one table row for each, with its level, numbers and limit. 4. Save the table and the citations in your folder.',
      link: 'https://www.cochranelibrary.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs310-15',
    title: 'Project step 3: check, improve and plan measures',
    minutes: 13,
    goals: [
      'Check your brief against your own bias and a checklist',
      'Get a second reader and use what they say',
      'Write a measure plan with outcome, process and balancing measures',
    ],
    steps: [
      {
        say: 'Third sitting. This is where good projects separate from fast ones: you check your own work and make it better.',
        board: {
          title: 'Lesson 15: Your Project, Step 3 (Check It)',
          lines: [
            'Check against bias and a checklist',
            'Find a second reader',
            'Plan the measures: outcome, process, balancing',
          ],
        },
      },
      { say: 'Start with bias. We all search for answers we already like. Ask yourself: did I look for evidence that the idea does NOT work?' },
      {
        say: 'Go down this list with your brief open. Be strict. Nobody else has to find the holes if you do first.',
        board: {
          title: 'Check your brief',
          lines: [
            'Does each source match my P, I, C and O?',
            'Did I search for evidence against it, too?',
            'Are the levels right and the numbers copied right?',
            'Does my bottom line match the evidence, no stronger?',
            'Are limits and harms stated plainly?',
          ],
        },
      },
      {
        check: {
          ask: 'Your brief says “strong evidence,” but the table holds two small studies from one hospital. What should change?',
          replies: [
            'Nothing; two studies are enough',
            'Add a third small study from the same hospital',
            'Downgrade the wording to limited, and say why',
            'Hide the limits column',
          ],
          right: 2,
          why: 'The wording must match the evidence. Two small single-site studies are limited at best. More of the same weakness does not raise the grade.',
        },
      },
      { say: 'Read your bottom line aloud, slowly. If any word is stronger than your table, such as “shows” or “proves,” soften it until it fits.' },
      { say: 'Use a free checklist for your main study. JBI and CASP both publish them, and they walk you through questions on bias and results.' },
      { say: 'Now a second reader: a nurse, an instructor, a librarian or a classmate. Give them your question and bottom line and ask, “What would you ask me?”' },
      {
        say: 'Ask in a way that gets honest answers. People are polite, so make it easy to say what is wrong.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Give the one page, not a long story',
            'Ask one open question: what is unclear?',
            'Ask one hard question: what is missing?',
            'Thank them and write down what they said',
            'Change what is right; note what you chose to keep',
          ],
        },
      },
      {
        check: {
          ask: 'A reader says your outcome is unclear. What do you do?',
          replies: [
            'Explain it aloud and leave the page alone',
            'Ignore it, since only one person said it',
            'Remove the outcome',
            'Rewrite the outcome as something countable, with a time frame',
          ],
          right: 3,
          why: 'If a reader is confused, the page is the problem. A countable outcome with a time frame can be checked, and it clears up the confusion.',
        },
      },
      { say: 'Now the measure plan. If a unit tried your recommendation, how would anyone know it worked? Remember the three kinds from lesson 4.' },
      {
        say: 'Put all three on one page, each with how it is counted. A plan with only an outcome misses the early signs and the side effects.',
        board: {
          title: 'The measure plan',
          lines: [
            'Outcome: the result you want, as a rate or count',
            'Process: is the new routine being done? as a percent',
            'Balancing: what could go wrong, and how you would see it',
            'Baseline: how many weeks of data come first',
            'Goal: a number and a date',
          ],
        },
      },
      {
        solve: {
          title: 'Turn a goal into a percent',
          prompt: 'A unit’s baseline is 3.0 falls per 1,000 patient-days, and the goal is 2.1. What percent reduction is that goal?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Subtract the goal from the baseline: 3.0 − 2.1.',
            'That is 0.9. Divide by the baseline.',
            '0.9 ÷ 3.0 = 0.30.',
          ],
          solution: '3.0 − 2.1 = 0.9. 0.9 ÷ 3.0 = 0.30, which is a 30% reduction.',
          after: 'A goal in percent and a date is a plan. “Fewer falls” is a wish.',
        },
      },
      { say: 'Name who would collect each measure and how often. A measure that no one has time to collect will quietly stop being collected.' },
      { say: 'Be careful with goals. Aim for something possible and honest. Zero harm is a value; a 30% cut in three months is a plan.' },
      {
        code: {
          title: 'Write the measure plan',
          kind: 'write',
          prompt: 'For your recommendation of a daily supervised walk for hospitalized older adults, write a measure plan: one outcome, one process and one balancing measure, each with how it is counted.',
          starter: 'We will see if it works.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '40 to 120 words', words: [40, 120] },
            { name: 'Names an outcome measure', uses: '\\boutcome\\b', flags: 'i' },
            { name: 'Names a process measure', uses: '\\bprocess\\b', flags: 'i' },
            { name: 'Names a balancing measure', uses: '\\bbalancing\\b', flags: 'i' },
            { name: 'Says how it is counted (a rate, percent, number or average)', uses: 'per 1,000|percent|%|number of|average', flags: 'i' },
          ],
          hints: [
            'Outcome: what you want to change, such as average length of stay in days.',
            'Process: whether the walk happens, such as the percent of eligible patients who walk each day.',
            'Balancing: what could go wrong, such as falls during walks, counted weekly.',
          ],
          solution: 'Outcome: average length of stay in days for patients on the walking program, compared with the six weeks before. Process: the percent of eligible patients who walk each day, counted from the daily walking log. Balancing: the number of falls during walks, per 1,000 walks, reported to the unit each week.',
          review: 'The professor looks for all three kinds of measure, each tied to a way of counting it, and a baseline for comparison.',
          after: 'Three measures, three ways to count them. That page could go to a quality team as it is.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does your measure plan need a balancing measure even if the recommendation seems safe?',
          look: ['side effect', 'harm', 'falls', 'watch', 'balancing'],
          model: 'Even a safe-looking change can cause a new problem, such as falls during walks. A balancing measure watches for it, so we find out in the data and not from a patient.',
        },
      },
      { say: 'Next time you finish the page, share it with a real person, and put it on your résumé.' },
    ],
    recap: [
      'Check your brief for bias: search for evidence against, match each source to the question, and keep the wording no stronger than the evidence.',
      'Get a second reader, ask what is unclear and what is missing, and change the page when a reader is confused.',
      'A measure plan has an outcome, a process and a balancing measure, a baseline, and a goal as a number with a date.',
    ],
    words: [
      { term: 'confirmation bias', means: 'the habit of searching for and noticing only what supports what you already think' },
      { term: 'second reader', means: 'another person who reads your work to find what is unclear or missing' },
      { term: 'critical appraisal checklist', means: 'a list of questions for judging how well a study was done, such as JBI or CASP' },
      { term: 'baseline', means: 'the data from before the change, used as the comparison' },
      { term: 'goal', means: 'a specific number and date the change is meant to reach' },
    ],
    homework: {
      deed: 'Project step 3: check it, get a reader, write your measure plan',
      how: '1. Go down the five-question check on your brief and fix what you find. 2. Use a free JBI or CASP checklist on your best source and note two limits. 3. Give your question and bottom line to one real reader. Ask what is unclear and what is missing, and write down what they say. 4. Write your measure plan: an outcome, a process and a balancing measure, each with how it is counted, plus a baseline and a goal.',
      link: 'https://jbi.global/critical-appraisal-tools',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs310-16',
    title: 'Project step 4: finish, share and name it',
    minutes: 13,
    goals: [
      'Assemble the finished one-page brief',
      'Share it with a real person and use what you hear',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Last sitting. You have the pieces. Today you make them one page that someone else can use, and then you put it to work for you.',
        board: {
          title: 'Lesson 16: Your Project, Step 4 (Finish)',
          lines: [
            'Assemble the one page',
            'Share it with a real person',
            'Name it on a résumé',
            'Say it in an interview; what to learn next',
          ],
        },
      },
      {
        say: 'Here is the finished page. Everything on it is something you have already written in this unit.',
        board: {
          title: 'The finished page',
          lines: [
            'Top: the question and the bottom line in two sentences',
            'Middle: the evidence table, three to six rows',
            'Fit and harms: three short lines',
            'Bottom: recommendation and measure plan',
            'Sources listed; your name and the date',
          ],
        },
      },
      { say: 'Cut. Anything that does not help a reader decide goes. Use plain words: if a coworker would have to look something up, change it.' },
      {
        check: {
          ask: 'Where does the bottom line go on a one-page brief?',
          replies: [
            'At the top, so a busy reader gets it first',
            'At the very end, as a surprise',
            'In a footnote',
            'Nowhere; the table speaks for itself',
          ],
          right: 0,
          why: 'A busy reader reads the top and decides whether to go on. The answer belongs where they will see it first.',
        },
      },
      { say: 'Now share it. Send it to one real person: a nurse you know, an instructor, a school nursing office. Ask, “Would this help you decide something?”' },
      { say: 'You may get a hard reply. That is the work. Thank the reader, fix what is right, and keep a note of the change. That is real quality work.' },
      {
        say: 'Now to make the project count. A résumé line is short, starts with a verb, and carries a number.',
        board: {
          title: 'Put it on a résumé',
          lines: [
            'A strong verb, what you did, and a number',
            '“Wrote an evidence brief on [topic] from PubMed and Cochrane”',
            '“Screened [N] abstracts and rated [N] studies by level”',
            '“Drafted a measure plan: outcome, process, balancing”',
            'List it under Projects',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest and honest?',
          replies: [
            'Did a project about nursing',
            'Responsible for evidence research',
            'Screened 120 abstracts, rated 5 studies, wrote a one-page evidence brief',
            'Interested in evidence-based practice',
          ],
          right: 2,
          why: 'It starts with verbs and carries numbers of real work. The others say nothing a reader could picture or check.',
        },
      },
      { say: 'Be honest. List only what you did, with your own numbers. If a librarian helped, say so. Interviewers check, and honesty is a nursing value.' },
      {
        say: 'Then the interview. Many ask, “Tell me about a time you used evidence.” Your project is a ready answer, built in four short parts.',
        board: {
          title: 'Say it in an interview',
          lines: [
            'Situation: a practice question I wanted to answer',
            'Task: find and judge the evidence fairly',
            'Action: PICO, a search, a table, a second reader',
            'Result: a one-page brief and a measure plan',
            'Keep it under two minutes',
          ],
        },
      },
      { say: 'Practice it aloud twice until it sounds like you. Include one thing a reader changed, because it shows you can take feedback.' },
      {
        code: {
          title: 'Write your interview answer',
          kind: 'write',
          prompt: 'Write your answer, in 60 to 120 words, to “Tell me about a time you used evidence.” Use your project: the situation, the task, what you did, and the result.',
          starter: 'I looked up some things once.',
          tests: [
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Written as your own work (I)', uses: '\\bI\\b' },
            { name: 'Names a database or a search', uses: '\\b(PubMed|Cochrane|CINAHL|database|searched)\\b', flags: 'i' },
            { name: 'Names what you made (brief, plan, table, summary)', uses: '\\b(brief|plan|table|summary)\\b', flags: 'i' },
            { name: 'No overclaiming (proved, perfect)', lacks: '\\b(proved|proven|perfect)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the situation: the practice question you wanted to answer.',
            'Say what you did in order: PICO, search, screen, table, second reader.',
            'End with the result, and one thing a reader helped you change.',
          ],
          solution: 'On my project, I wanted to know whether a daily supervised walk shortens hospital stays for older adults. My task was to find the evidence and judge it fairly. I wrote a PICO question, searched PubMed and Cochrane, screened the results, and rated each study’s level in an evidence table. A classmate read it and told me my outcome was unclear, so I rewrote it. I ended with a one-page brief that called the evidence limited, plus a plan to measure falls and length of stay.',
          review: 'The professor looks for a clear situation, an honest account of the steps in order, a concrete result, and one change made after feedback.',
          after: 'That is a real answer from real work. Say it aloud and it is yours.',
        },
      },
      { say: 'What to learn next: NURS 313 is your leadership capstone, and the Institute for Healthcare Improvement teaches quality improvement to students.' },
      { say: 'Keep the page. Add to it when you learn something new. In a year it will be the start of a portfolio, and a proof that you can do this work.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one-line résumé entry for your project, using your own real numbers.',
          example: 'Screened 96 abstracts and rated 5 studies; wrote a one-page evidence brief with a measure plan.',
        },
      },
      { say: 'That is the course. You can ask a clear question, find the answer, judge it, take it to a unit, and measure the result. Go and use it.' },
    ],
    recap: [
      'A finished brief has the question and bottom line on top, a short evidence table in the middle, and the recommendation and measure plan below.',
      'Share it with a real person, thank them, and change what is right. A page nobody reads is only a draft.',
      'Name the work honestly on a résumé with a verb and your own numbers, and tell it in an interview as situation, task, action and result.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your own work that you can show to an employer or school' },
      { term: 'STAR answer', means: 'an interview answer in four parts: situation, task, action, result' },
      { term: 'résumé bullet', means: 'a short line starting with a verb that says what you did, with a number' },
      { term: 'feedback', means: 'what a reader tells you about your work, so that you can improve it' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, share it, write your résumé line',
      how: '1. Put your question, bottom line, evidence table, fit and harms, recommendation and measure plan on one page with your name and the date. 2. Send it to one real person and ask whether it would help them decide something. 3. Write a one-line résumé entry with your own numbers. 4. Say your two-minute interview answer aloud twice and keep the page in your portfolio folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a foreground question?',
    replies: [
      'What are the signs of dehydration in an infant?',
      'In older adults with delirium, does early mobilization, compared with usual care, shorten its length?',
      'What is the normal resting heart rate range for a healthy adult?',
      'How does heparin work in the blood?',
    ],
    right: 1,
    why: 'A foreground question names a group, an action, a comparison and a result. The others ask for facts a reference book already holds.',
  },
  {
    ask: 'A question reads: “In children with asthma, does a written action plan, compared with verbal teaching only, lower emergency visits in a year?” What is the I?',
    replies: ['Children with asthma', 'Verbal teaching only', 'A written action plan', 'Emergency visits'],
    right: 2,
    why: 'The intervention is the action you would add: the written plan. Children with asthma are P, verbal teaching is C, and emergency visits are O.',
  },
  {
    ask: 'You want to know whether a new drug raises the risk of birth defects. Which design is the realistic way to study this?',
    replies: ['A randomized trial that assigns pregnant women to the drug', 'A cohort or case-control study of women who already took it', 'A qualitative interview study', 'A single case report'],
    right: 1,
    why: 'You cannot ethically assign people to a possibly harmful drug. Watching groups already exposed, in a cohort or case-control study, is how harm is studied.',
  },
  {
    ask: 'Your search for “falls” returns tens of thousands of articles. Which change narrows it most sensibly?',
    replies: ['Remove the search words', 'Join the synonyms with NOT', 'Add AND (rounding) and a date range', 'Search only for opinion articles'],
    right: 2,
    why: 'AND adds a second idea that every result must contain, and a date range trims it further. NOT and opinion articles risk throwing out the studies you need.',
  },
  {
    ask: 'A unit’s baseline median is 3.0 falls per 1,000 patient-days. After a change, the next seven weekly rates all fall below 3.0. What does this show?',
    replies: ['A shift, which is unlikely to be luck', 'Nothing, because one chart can never show a change', 'Luck, because the weekly rates are not all identical', 'A balancing measure'],
    right: 0,
    why: 'Six or more points in a row on one side of the median is a shift, which is unlikely to be chance. A balancing measure is a different thing: it watches for side effects.',
  },
  {
    ask: 'Which finding has the highest level of evidence on a common nursing scale?',
    replies: ['A well-known nurse’s opinion', 'A cohort study of 500 patients', 'A single randomized controlled trial', 'A systematic review of several randomized trials'],
    right: 3,
    why: 'A systematic review of randomized trials pools many trials and sits at the top. A single trial comes next, then cohort studies, with opinion at the base.',
  },
  {
    ask: 'A new guideline arrives and your nurse manager asks the unit to adopt it. Which is the best first step?',
    replies: [
      'Ask whether it fits the unit, form a team, and pilot it',
      'Announce it on Monday for all shifts',
      'Wait a year in case it changes',
      'Let each nurse decide whether to follow it',
    ],
    right: 0,
    why: 'Evidence has to fit the setting. A team, a small pilot and baseline measures show whether it works here before it spreads.',
  },
  {
    ask: 'A project’s early data shows every nurse now documents a reason for each catheter. What kind of measure is that?',
    replies: ['An outcome measure', 'A balancing measure', 'A risk factor', 'A process measure'],
    right: 3,
    why: 'A process measure counts whether the new routine is being done. It moves before the outcome does.',
  },
  {
    ask: 'A unit had 9 falls in 3,000 patient-days. What is its rate per 1,000 patient-days?',
    replies: ['9.0', '3.0', '0.3', '30'],
    right: 1,
    why: '9 ÷ 3,000 = 0.003. Multiply by 1,000 to get 3.0 falls per 1,000 patient-days.',
  },
  {
    ask: 'Eight weeks after a successful pilot ends, the new routine starts to fade. Which step would have protected it best?',
    replies: [
      'Asking the champion to remind staff more often',
      'Stopping the measurements',
      'Building it into the order set and orientation, with an owner and shared monthly results',
      'Taking down the chart so staff feel less watched',
    ],
    right: 2,
    why: 'A routine built into the system and fed by visible results survives staff turnover. Reminders and one champion do not.',
  },
  {
    ask: 'Which question about a hospital routine is leading?',
    replies: [
      'In adults on a unit, does hourly rounding change falls per 1,000 patient-days?',
      'Is hourly rounding linked to fewer call-light presses on nights?',
      'Why is hourly rounding so effective at preventing falls?',
      'Does hourly rounding, compared with rounding as needed, change falls?',
    ],
    right: 2,
    why: '“Why is it so effective” assumes the answer. A real question leaves room for the finding to be no change.',
  },
  {
    ask: 'You are building a search from two concepts, each with several synonyms. How should the words be joined?',
    replies: [
      'OR between the concepts and AND between the synonyms',
      'OR between the synonyms of one concept, AND between the concepts',
      'NOT between the concepts and OR between the synonyms',
      'Search each synonym separately with no operators',
    ],
    right: 1,
    why: 'OR gathers the words for one idea, and AND requires both ideas to appear. The reverse would return almost nothing or almost everything.',
  },
  {
    ask: 'A screening log: 200 records found, 20 duplicates removed, 140 dropped on title and abstract, and 30 full texts read and dropped. How many studies are included?',
    replies: ['10', '30', '40', '20'],
    right: 0,
    why: '200 − 20 = 180. 180 − 140 = 40 full texts read. 40 − 30 dropped = 10 included.',
  },
  {
    ask: 'In a trial, 10 of 100 patients with usual care had an event, against 5 of 100 on the new routine. What is the number needed to treat?',
    replies: ['5', '10', '20', '50'],
    right: 2,
    why: 'ARR = 10% − 5% = 5 percentage points, or 0.05. NNT = 1 ÷ 0.05 = 20.',
  },
  {
    ask: 'A trial of healthy adults aged 25 to 40 shows a benefit. Your unit cares for patients over 75 with several illnesses. What is the main concern?',
    replies: [
      'The trial was too carefully run',
      'The patients differ, so the result may not apply',
      'The trial is too recent',
      'The result must be a mistake',
    ],
    right: 1,
    why: 'Fit depends on patients and setting. A well-run trial in a different group may not predict what happens in yours.',
  },
  {
    ask: 'Five weekly falls rates in a row go up: 2.0, 2.3, 2.6, 2.9, 3.3. Which run chart rule is met?',
    replies: [
      'A shift below the median',
      'No pattern at all',
      'A balancing measure',
      'A trend: five points in a row, all going up',
    ],
    right: 3,
    why: 'Five or more points in a row, all rising or all falling, is a trend. A shift needs six on one side of the median.',
  },
  {
    ask: 'Your manager asks you to look into a practice change and you have two days. Which is the best first stop?',
    replies: [
      'Your policy library and a recent review or guideline',
      'Every trial in PubMed, newest first',
      'A social media group of nurses',
      'What you remember from school',
    ],
    right: 0,
    why: 'Policies and a current review or guideline have done the heavy reading. Save the deep search for what they leave open.',
  },
  {
    ask: 'A nurse wants to publish the results of a unit project. Who decides whether it needs ethics review?',
    replies: [
      'The nurse who leads the project',
      'The staff on the unit, by a vote',
      'The journal that might publish it',
      'The IRB or the quality office, by their process',
    ],
    right: 3,
    why: 'Whether a project counts as research is for the review office to decide. The people closest to a project are least placed to judge it.',
  },
  {
    ask: 'Which item is safe to keep in notes that you take home from work?',
    replies: [
      'Patients’ initials and room numbers',
      'A photo of the whiteboard with names',
      'Unit totals, such as 4 falls in 1,200 patient-days',
      'A patient’s birth date for reference',
    ],
    right: 2,
    why: 'Totals do not point to a person. Initials with rooms, names on a board and birth dates are identifiers.',
  },
  {
    ask: 'You finish the project and want a résumé line. Which is the strongest and honest?',
    replies: [
      'Did a project about nursing',
      'Responsible for evidence research',
      'Interested in evidence-based practice',
      'Screened 96 abstracts, rated 5 studies and wrote a one-page evidence brief with a measure plan',
    ],
    right: 3,
    why: 'It starts with verbs and gives numbers of real work. The others are vague and cannot be pictured or checked.',
  },
];
