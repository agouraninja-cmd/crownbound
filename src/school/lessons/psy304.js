// PSY 304 — Counseling & Community Psychology. Professor Luz Echeverri, the
// Community Room in the Agora (stations: the demonstration table, the survey
// wall; Priyanka the graduate assistant). Listening skills and the helping
// relationship; the major approaches to therapy (CBT, person-centered,
// psychodynamic); ethics, boundaries and confidentiality (American codes, state
// law varies); and prevention and community mental health. An introduction to
// the skills, not training to be a therapist. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy304-1',
    title: 'Listening skills and the helping relationship',
    minutes: 13,
    goals: [
      'Name the conditions that make a helping relationship work',
      'Use open questions, reflections and summaries, and avoid common blockers',
      'Write a reflection of feeling and content that gives no advice',
    ],
    steps: [
      {
        say: 'Welcome back to the Community Room. Today is a skill, not a theory. Most of helping is listening, and listening can be learned.',
        board: {
          title: 'PSY 304 · Lesson 1: Listening and Helping',
          lines: [
            'What makes a helping relationship work',
            'Open questions, reflections, summaries',
            'The blockers: advice, reassurance, “why?”',
          ],
        },
      },
      { say: 'Think of the last time someone truly listened to you. They probably looked at you, did not rush, and did not try to fix it. Keep that feeling in mind.' },
      {
        say: 'Carl Rogers, a psychologist who studied what helps, named three qualities of a good helper.',
        board: {
          title: 'The helping relationship (Carl Rogers)',
          lines: [
            'Empathy: understanding the person’s world from inside',
            'Unconditional positive regard: respect without judging',
            'Genuineness: being real, not playing a role',
            'Research: the quality of the relationship predicts outcomes',
            'This bond is called the working alliance',
          ],
        },
      },
      { say: 'Empathy is not agreeing or pity. It is saying, accurately, what you understand the other person feels. Sympathy looks down. Empathy sits beside.' },
      {
        say: 'Your body listens first. Attending means showing, without words, that you are with them.',
        board: {
          title: 'Attending skills',
          lines: [
            'Face the person, relaxed posture, steady eye contact',
            'Culture varies: let the person set the comfort level',
            'Quiet voice, unhurried pace, phone away',
            'Silence: wait three breaths before you speak',
          ],
        },
      },
      { say: 'Now the words. Open questions start with what or how and invite a story. Closed questions get a yes or no and close the door.' },
      {
        say: 'Here are the core moves, with an example of each.',
        board: {
          title: 'Core listening moves',
          lines: [
            'Open question: “What has this been like for you?”',
            'Closed question: “Are you upset?” (yes or no)',
            'Reflection: “It sounds like you feel let down.”',
            'Summary: “So far you’ve told me three things…”',
            'Affirmation: “It took courage to say that.”',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says, “My boss just criticized my report.” Which reply is an open question?',
          replies: [
            'Did that make you mad?',
            'Was it a good report?',
            'What was that like for you?',
            'Did you talk to HR?',
          ],
          right: 2,
          why: 'It starts with “what” and invites a story. The others are closed (yes or no), and the last one jumps to a solution.',
        },
      },
      { say: 'The reflection is the heart. A simple one rephrases the content. A deeper one names the feeling under it: overwhelmed, let down, ashamed, hopeful.' },
      { say: 'Skip the blockers. They feel helpful to you and dismissive to them: early advice, quick reassurance, judging, interrogating, the silver lining.' },
      {
        say: 'Here they are, as people really say them.',
        board: {
          title: 'Common blockers',
          lines: [
            'Advice: “You should just…”',
            'Reassurance: “Don’t worry, it’ll be fine.”',
            'Judging: “That was a mistake.”',
            'Why-questions: “Why did you do that?” (sounds accusing)',
            'Silver lining: “At least you…”',
          ],
        },
      },
      {
        lab: {
          title: 'Priyanka plays the client',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka will be a client. You choose the best response to each thing she says.',
          steps: [
            {
              do: 'Hear client one',
              ask: '“My roommate never helps, and I just yelled at my sister. I feel like a terrible person.” Best response?',
              replies: [
                '“Don’t be so hard on yourself.”',
                '“It sounds like you’re overwhelmed, and you feel guilty about snapping.”',
                '“Why did you yell at your sister?”',
              ],
              right: 1,
              why: 'It reflects both the stress and the guilt, and invites more. The first reassures, the third asks “why,” which sounds like blame.',
            },
            {
              do: 'Hear client two',
              ask: '“I got the internship, but now I’m terrified I’ll fail.” Which response reflects the feeling?',
              replies: [
                '“You’re going to do great!”',
                '“Part of you is glad, and part of you is afraid you’ll fail.”',
                '“Which company is it?”',
              ],
              right: 1,
              why: 'It names both feelings at once. The first is reassurance; she has just said she doubts it, so it will not land.',
            },
            {
              do: 'Wait in silence',
              see: 'Priyanka goes quiet and looks at the floor. You count three slow breaths and say nothing. Then she says, “My dad lost his job last month.” The silence gave room for the real thing.',
            },
            {
              do: 'Hear client three',
              ask: '“Nobody listens to me.” Which response is best?',
              replies: [
                '“That’s not true. I’m listening.”',
                '“It sounds lonely not to feel heard. Tell me more.”',
                '“You should talk to people more.”',
              ],
              right: 1,
              why: 'It names the feeling (lonely) and invites more. The first argues with her, and the third gives advice before understanding.',
            },
          ],
          record: 'In your own words: why does a reflection often help more than advice?',
          after: 'Notice what you did not do: fix, argue or reassure. You made room, and that is the skill.',
        },
      },
      { say: 'Motivational interviewing uses these skills with people weighing a change. Its toolkit is OARS: open questions, affirmations, reflections, summaries.' },
      {
        check: {
          ask: 'A client says, “I know I should study more, but I just can’t make myself.” Which reply is a reflection?',
          replies: [
            'You should make a schedule.',
            'Why can’t you make yourself?',
            'Everyone struggles with studying.',
            'You want to study more, and something keeps getting in the way.',
          ],
          right: 3,
          why: 'It hands back both sides of what the client said without judging or fixing. It leaves her room to say what the obstacle is.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “Just look on the bright side.” Explain why that often does not help, and what you would try instead.',
          look: ['feelings', 'dismiss', 'reflect', 'listen', 'understood'],
          model: 'It can sound like the feeling is wrong, so the person feels dismissed. I would listen and reflect the feeling first. Once someone feels understood, they are more open to perspective.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a reflection',
          kind: 'write',
          prompt: 'A client says: “I’ve been so stressed. My roommate never does her share, and last night I snapped at my sister for no reason.” Write 1 to 3 sentences reflecting the feeling and what happened. No advice, reassurance or “why.”',
          starter: 'You should just talk to your roommate.',
          tests: [
            { name: 'Reflects with “sounds like,” “seems” or “you feel”', uses: 'sounds? like|seems|sense|you feel|you.re feeling|you are feeling', flags: 'i' },
            { name: 'Names a feeling', uses: 'overwhelm|stress|frustrat|let down|guilt|bad|tired|worn|upset|angry|exhaust', flags: 'i' },
            { name: 'Mentions the roommate or the sister (the content)', uses: 'roommate|sister', flags: 'i' },
            { name: 'No advice, reassurance or why-question', lacks: 'you should|you need to|you ought|don.t worry|be fine|at least|\\bwhy\\b', flags: 'i' },
            { name: '1 to 3 sentences', sentences: [1, 3] },
            { name: '12 to 55 words', words: [12, 55] },
          ],
          hints: [
            'Start with “It sounds like you’re feeling…” and name the stress and the guilt in your own words.',
            'Add the facts: the roommate not doing her share and snapping at the sister. Keep it to one or two sentences.',
          ],
          solution: 'It sounds like you’re worn out and frustrated that your roommate isn’t carrying her share, and you feel bad about snapping at your sister.',
          review: 'A good reflection names the feeling (worn out, frustrated, guilty) and the content (roommate, sister) in the listener’s own words, tentatively, and offers no fix.',
          after: 'That is a reflection of feeling and content in one sentence. With practice it becomes natural.',
        },
      },
      { say: 'Next time: the big families of therapy, and what each one asks about why people suffer.' },
    ],
    recap: [
      'A helping relationship rests on empathy, unconditional positive regard and genuineness. The bond itself predicts how well help works.',
      'Use open questions, reflections of feeling and content, affirmations and summaries. Let silence work.',
      'Avoid the blockers: early advice, quick reassurance, judging, “why” questions and the silver lining.',
    ],
    words: [
      { term: 'empathy', means: 'understanding another person’s feelings from their point of view and showing it' },
      { term: 'unconditional positive regard', means: 'respecting a person without judging or setting conditions' },
      { term: 'working alliance', means: 'the bond and shared goals between helper and client, which predicts results' },
      { term: 'open question', means: 'a question that invites a story rather than a yes or no' },
      { term: 'reflection', means: 'saying back the feeling and meaning of what a person told you' },
      { term: 'OARS', means: 'open questions, affirmations, reflections, summaries: the basic skills of motivational interviewing' },
    ],
    homework: {
      deed: 'Practice reflective listening with a friend for five minutes',
      how: 'Ask a friend to tell you about something mildly stressful (not a crisis). For five minutes use only open questions, reflections and summaries: no advice, no “why.” Afterward ask how it felt to be listened to, and write down what was hard for you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy304-2',
    title: 'Major approaches to therapy',
    minutes: 13,
    goals: [
      'Describe the cognitive-behavioral, person-centered and psychodynamic approaches',
      'Tell which approach a therapist’s statement is using',
      'Fill in a thought record to test an unhelpful thought',
    ],
    steps: [
      {
        say: 'There are hundreds of named therapies, but a few families cover most of the field. Today, three of them.',
        board: {
          title: 'Lesson 2: Major Approaches to Therapy',
          lines: [
            'Cognitive-behavioral therapy (CBT)',
            'Person-centered therapy',
            'Psychodynamic therapy',
            'What they share',
          ],
        },
      },
      {
        say: 'Each family starts from a different question about why people suffer. Here is the short version.',
        board: {
          title: 'Three families, three questions',
          lines: [
            'CBT: how do your thoughts and actions keep this going?',
            'Person-centered: how can I help you grow toward your goals?',
            'Psychodynamic: what old patterns repeat in your life now?',
            'Many clinicians blend them (integrative practice)',
          ],
        },
      },
      { say: 'CBT grew from Aaron Beck’s work on depression in the 1960s. Its idea: how you interpret events shapes how you feel and what you do.' },
      {
        say: 'Here is the CBT chain, with an everyday example.',
        board: {
          title: 'The CBT chain',
          lines: [
            'Situation: a friend doesn’t answer your text',
            'Thought: “She’s avoiding me. Nobody likes me.”',
            'Feeling: sad, anxious',
            'Behavior: you withdraw and stop texting',
            'Withdrawing seems to confirm the thought. The loop goes on.',
          ],
        },
      },
      { say: 'CBT is structured and active. Therapist and client set goals, test thoughts against evidence, run experiments and practice between sessions.' },
      {
        say: 'The classic tool is the thought record. It slows the chain down so you can step into it.',
        board: {
          title: 'Thought record: four lines',
          lines: [
            'Situation: what happened, in plain facts',
            'Thought: what went through your mind',
            'Feeling: name it, rate it from 0 to 100',
            'Balanced thought: what the evidence supports',
          ],
        },
      },
      {
        check: {
          ask: 'A client believes, “If I get one wrong answer in class, everyone will think I’m stupid.” Which therapist move is CBT?',
          replies: [
            'Asking about the client’s childhood',
            'Sitting quietly and reflecting the feeling',
            'Asking what happened the last time she gave a wrong answer, as evidence',
            'Telling her not to worry',
          ],
          right: 2,
          why: 'Testing a thought against real evidence is CBT’s signature move. Past experiences and reflection belong to other approaches, and “don’t worry” is only reassurance.',
        },
      },
      { say: 'Carl Rogers’s person-centered therapy trusts that people have a built-in drive to grow.' },
      { say: 'The therapist offers empathy, acceptance and honesty, and follows rather than directs.' },
      { say: 'Psychodynamic therapy grew from Freud, but today’s versions differ a lot.' },
      { say: 'It explores how early relationships and hidden patterns shape present feelings, in open talk.' },
      {
        say: 'Put the three side by side.',
        board: {
          title: 'Comparing the approaches',
          lines: [
            'CBT: structured, goals, homework, present problems',
            'Person-centered: client leads, empathy is the method',
            'Psychodynamic: open talk, patterns, the past in the present',
            'All three help on average; CBT is the most studied',
          ],
        },
      },
      {
        lab: {
          title: 'Two chairs and a third',
          at: 0,
          intro: 'Come to the demonstration table. Three therapists hear the same client. Work out who is using which approach.',
          steps: [
            {
              do: 'Read the client’s line',
              see: 'The client says: “I failed my first quiz. I’m obviously not smart enough to be here.” Three therapists, three answers.',
            },
            {
              do: 'Hear therapist A',
              ask: '“What evidence do you have that one quiz shows whether you belong here? What else has gone well?” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 0,
              why: 'Testing the thought against evidence is the CBT move. It looks for facts the thought skips.',
            },
            {
              do: 'Hear therapist B',
              ask: '“You’re really hurt, and you’re afraid you don’t belong. I’m here. Say more.” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 1,
              why: 'Warmth, reflection of feeling and following the client’s lead, with no direction, is the person-centered method.',
            },
            {
              do: 'Hear therapist C',
              ask: '“Does this fear of not being good enough remind you of other times in your life?” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 2,
              why: 'Connecting a present feeling to older patterns is the psychodynamic way. It looks for the story behind the feeling.',
            },
          ],
          record: 'In your own words: which of the three would you want if you felt the way this client does, and why?',
          after: 'There is no single winner. Fit matters: the problem, the person and the relationship.',
        },
      },
      { say: 'What does the evidence say? Therapy works on average, better than no treatment.' },
      { say: 'The common factors matter a great deal: the alliance, empathy, hope and a shared plan.' },
      { say: 'Method matters most for specific problems: exposure for phobias, trauma-focused therapy for PTSD, DBT for intense emotions. Ask what is best studied.' },
      {
        check: {
          ask: 'A therapist mostly reflects feelings and lets the client choose each topic. Which approach is closest?',
          replies: ['Cognitive-behavioral', 'Person-centered', 'Psychodynamic', 'Behavioral activation'],
          right: 1,
          why: 'Following the client’s lead with empathy and acceptance is Rogers’s person-centered style. CBT is structured and directive by comparison.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why CBT asks a client to practice between sessions, and what a thought record does.',
          look: ['homework', 'practice', 'evidence', 'thought', 'balanced'],
          model: 'Change happens in daily life, not only in the office, so CBT gives practice between sessions. A thought record slows down a stressful moment so the client can write the thought, test it against evidence and find a more balanced one.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fill in a thought record',
          kind: 'write',
          prompt: 'A friend hasn’t answered your text for a day. Fill in a thought record. Start four lines with `Situation:`, `Thought:`, `Feeling:` and `Balanced thought:`.',
          starter: 'Situation: \nThought: \nFeeling: \nBalanced thought: ',
          tests: [
            { name: 'A Situation line', uses: '^\\s*Situation:[ \\t]*\\S', flags: 'im' },
            { name: 'A Thought line', uses: '^\\s*Thought:[ \\t]*\\S', flags: 'im' },
            { name: 'A Feeling line', uses: '^\\s*Feeling:[ \\t]*\\S', flags: 'im' },
            { name: 'A Balanced thought line', uses: '^\\s*Balanced thought:[ \\t]*\\S', flags: 'im' },
            { name: 'The balanced thought weighs other explanations', uses: 'Balanced thought:[^\\n]*(may|might|could|also|busy|evidence|other|before)', flags: 'i' },
            { name: '20 to 100 words', words: [20, 100] },
          ],
          hints: [
            'Situation is only the facts: no mind reading. Thought is what you told yourself. Feeling is a word, with a number if you like.',
            'For the balanced thought, ask: what else could explain it, and what does my past experience say?',
          ],
          solution: 'Situation: My friend hasn’t answered my text since yesterday morning.\nThought: She’s upset with me, or she doesn’t want to be friends.\nFeeling: Anxious and sad, 70 out of 100.\nBalanced thought: She may be busy or have her phone off, and she has answered within a day before. One quiet day is not proof of anything.',
          review: 'A good thought record keeps the situation to facts, states the automatic thought honestly, names the feeling, and ends with a balanced thought that weighs other explanations and evidence rather than just cheering up.',
          after: 'That four-line page is real CBT. Many people use it on their own with a worksheet.',
        },
      },
    ],
    recap: [
      'CBT links situation, thought, feeling and behavior, and tests thoughts against evidence. It is structured, with homework.',
      'Person-centered therapy relies on empathy, acceptance and honesty and follows the client. Psychodynamic therapy explores how old patterns show up now.',
      'All three help on average. The relationship matters a great deal, and some methods are best for specific problems.',
    ],
    words: [
      { term: 'CBT', means: 'cognitive-behavioral therapy: working on the links between thoughts, feelings and actions' },
      { term: 'automatic thought', means: 'a quick interpretation that pops into mind in a situation, often unexamined' },
      { term: 'thought record', means: 'a worksheet that tests an automatic thought against the evidence' },
      { term: 'person-centered therapy', means: 'Rogers’s approach: empathy, acceptance and honesty let the client grow' },
      { term: 'psychodynamic therapy', means: 'therapy that explores how early relationships and hidden patterns shape present feelings' },
      { term: 'common factors', means: 'what works across therapies: the relationship, empathy, hope and a shared plan' },
    ],
    homework: {
      deed: 'Complete a thought record for one real stressful moment',
      how: 'Pick a small stress from this week. On paper write Situation, Thought, Feeling (0 to 100) and Balanced thought. Then rate the feeling again. Note whether the number moved and which line was hardest to write.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy304-3',
    title: 'Ethics, boundaries and confidentiality',
    minutes: 13,
    goals: [
      'Name the core ethical principles and the point of informed consent',
      'Explain confidentiality and its main limits',
      'Handle boundary and confidentiality problems with a clear first step',
    ],
    steps: [
      {
        say: 'A helper has power. People tell us things they tell no one else, when they are most vulnerable. Ethics is how we deserve that trust.',
        board: {
          title: 'Lesson 3: Ethics, Boundaries, Confidentiality',
          lines: [
            'Ethical principles and informed consent',
            'Confidentiality, and where it ends',
            'Boundaries and dual relationships',
          ],
        },
      },
      {
        say: 'Psychologists follow the American Psychological Association’s ethics code. It rests on five principles.',
        board: {
          title: 'Five ethical principles (APA)',
          lines: [
            'Beneficence and nonmaleficence: do good, do no harm',
            'Fidelity and responsibility: keep your word',
            'Integrity: be honest',
            'Justice: fair access and fair treatment',
            'Respect for people’s rights and dignity, including privacy',
          ],
        },
      },
      { say: 'Counselors follow the American Counseling Association’s code, social workers the NASW’s. They share similar values, and state laws add rules.' },
      { say: 'Informed consent comes first. Before starting, the client hears what to expect, the risks and benefits, and fees.' },
      { say: 'They also hear how records are kept and the limits of confidentiality. Then they choose.' },
      { say: 'Confidentiality is the default: what you tell a helper stays with the helper. It belongs to the client, who can sign a release to share it.' },
      {
        say: 'But it has limits. The law and the codes name them, and they vary by state, so always check yours.',
        board: {
          title: 'Limits of confidentiality (check your state)',
          lines: [
            'Serious danger to self: for example, a plan to die',
            'Serious danger to others: duty to protect',
            'Abuse of a child; in many states elders or dependent adults',
            'A court order, or the client’s written consent',
            'Tell clients these limits at the very start',
          ],
        },
      },
      { say: 'Tarasoff v. Regents, a 1976 California case, said a therapist must take reasonable steps to protect a person a client seriously threatens.' },
      { say: 'States differ on how far that duty goes and which steps count. Learn your own state’s rule.' },
      { say: 'In every state some professionals must report suspected child abuse: teachers, doctors, counselors. You report a suspicion. You do not investigate.' },
      { say: 'Even then, share only the minimum, tell the client if safe, and consult a supervisor. Breaking confidentiality is a last resort, not a first move.' },
      {
        check: {
          ask: 'Which of these is NOT a standard limit on confidentiality?',
          replies: [
            'A client discloses abuse of a child',
            'A client has a plan to seriously harm another person',
            'A client describes an old argument with a parent that is over',
            'A court orders the records',
          ],
          right: 2,
          why: 'A past argument with no ongoing danger is just life. The exceptions involve danger, abuse, a court order or consent.',
        },
      },
      {
        lab: {
          title: 'The sealed envelopes',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four sealed envelopes, each a situation a counselor might face. Open them.',
          steps: [
            {
              do: 'Open envelope one',
              ask: 'A client says she cheated on a test last year and feels guilty. Do you break confidentiality?',
              replies: [
                'No: it is not a standard exception; you explore it with her',
                'Yes: report her to the school',
                'Yes: tell her parents',
              ],
              right: 0,
              why: 'Past dishonesty with no ongoing danger is not a standard exception. What she told you stays private unless she consents to share it.',
            },
            {
              do: 'Open envelope two',
              ask: 'A client says he has a plan to hurt his roommate tonight and has a weapon. What now?',
              replies: [
                'Keep quiet; he trusted you',
                'Act to protect: consult your supervisor and warn or notify as your state’s law requires',
                'Tell him to calm down and see him next week',
              ],
              right: 1,
              why: 'Serious danger to an identifiable person is the duty-to-protect exception. Act now, with supervision, and follow your state’s rules.',
            },
            {
              do: 'Open envelope three',
              ask: 'A 15-year-old client says her stepfather hits her. What is your duty?',
              replies: [
                'Promise secrecy; she trusts you',
                'Wait until she turns 18',
                'Report suspected abuse as the law requires, and tell her honestly that you must',
              ],
              right: 2,
              why: 'Suspected child abuse must be reported. Never promise secrecy you cannot keep, and be honest with her about what happens next.',
            },
            {
              do: 'Open envelope four',
              ask: 'A client says: “I’ll only tell you if you promise never to tell anyone.” What do you say?',
              replies: [
                'Promise: it builds trust',
                'Explain the limits first, then let her decide what to share',
                'Refuse to talk to her',
              ],
              right: 1,
              why: 'You cannot honestly promise absolute secrecy. Explaining the limits at the start lets her choose with open eyes.',
            },
          ],
          record: 'In your own words: why is it better to explain the limits of confidentiality at the start?',
          after: 'Notice the pattern: be honest early, break confidentiality as little as possible, and never face it alone.',
        },
      },
      { say: 'Now boundaries. They keep the relationship about the client. A dual relationship (friend, boss, business partner, lover) blurs that line.' },
      {
        say: 'Professional codes bar romance with clients, and most treat it as off limits for years after therapy ends. Read your own code.',
        board: {
          title: 'Keeping boundaries',
          lines: [
            'Keep sessions about the client, not you',
            'No business deals with clients; be careful with gifts',
            'Agreed times and places; start and end on time',
            'Careful with social media and friend requests',
            'Self-disclose only if it serves the client',
          ],
        },
      },
      { say: 'Other duties: stay within your competence, refer on when a case is beyond you, get supervision, and respect each person’s culture.' },
      {
        check: {
          ask: 'At a party a friend asks you, a counselor, “Is Dev one of your clients?” What is the right answer?',
          replies: [
            'Yes, but I’ll only say he’s a client',
            'I can’t say whether anyone is or isn’t a client',
            'Yes, if you promise not to repeat it',
            'No, even if that is untrue',
          ],
          right: 1,
          why: 'Even confirming that someone is a client breaches confidentiality. A calm, standard line protects everyone. Lying is also wrong.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why confidentiality matters in counseling and where it ends.',
          look: ['trust', 'honest', 'danger', 'abuse', 'court'],
          model: 'People will only speak honestly if they trust that it stays private. It ends only for serious danger to self or others, abuse of a child, a court order or the client’s consent, and clients should be told so at the start.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Explain confidentiality at the first session',
          kind: 'write',
          prompt: 'Write 3 to 6 sentences you would say at a first session to explain confidentiality and its limits in plain words. Do not promise total secrecy.',
          starter: 'Everything you say stays here, no matter what.',
          tests: [
            { name: 'Says it is confidential or private', uses: 'confidential|private', flags: 'i' },
            { name: 'Names danger to self or others', uses: 'hurt|harm|danger|safety|suicide', flags: 'i' },
            { name: 'Names child abuse reporting', uses: 'abuse|child', flags: 'i' },
            { name: 'Mentions the law or a court', uses: 'court|law|legally|required', flags: 'i' },
            { name: 'Does not promise total secrecy', lacks: 'no matter what|never tell|nobody will ever|absolutely private|everything (you say )?stays', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Open with the rule, that it is private, and then give the exceptions in plain words.',
            'Include: danger to yourself or someone else, abuse of a child, and a court order. Offer to answer questions.',
          ],
          solution: 'What you tell me here is private, and I will not share it without your permission. There are a few exceptions. If I believe you are in danger of hurting yourself or someone else, I may need to get help to keep people safe. If I learn that a child is being abused, the law requires me to report it. A court can also order records in rare cases. I will tell you first whenever I can, and you can ask me any question about this at any time.',
          review: 'A good script states the rule warmly, lists the standard exceptions in plain words (danger, child abuse, legal orders), does not overpromise, and invites questions.',
          after: 'That is informed consent in your own voice. Clients trust honesty at the start much more than a surprise later.',
        },
      },
    ],
    recap: [
      'Codes rest on beneficence and nonmaleficence, fidelity, integrity, justice and respect for dignity. Informed consent comes first.',
      'Confidentiality is the default. Limits: serious danger to self or others, child abuse, court orders and consent. State laws vary, so check yours.',
      'Keep boundaries. Avoid dual relationships and stay within your competence. Even confirming a client is a breach of confidentiality.',
    ],
    words: [
      { term: 'informed consent', means: 'a client’s agreement to help after hearing what to expect, the risks and benefits, and the limits of privacy' },
      { term: 'confidentiality', means: 'the duty to keep what a client says private, except in limited cases' },
      { term: 'duty to protect', means: 'the duty, from cases like Tarasoff, to act when a client seriously threatens an identifiable person' },
      { term: 'mandated reporter', means: 'a professional the law requires to report suspected child abuse' },
      { term: 'dual relationship', means: 'a second role with a client, such as friend, boss or partner, that blurs the helping relationship' },
      { term: 'scope of competence', means: 'the kinds of problems a helper is trained for; beyond it, refer on' },
    ],
    homework: {
      deed: 'Read a professional ethics code and mark three key lines',
      how: 'Open the APA, ACA or NASW code of ethics. Read the confidentiality section. Write down three limits to confidentiality and one rule about boundaries, in your own words. Note one place where it says to consult or refer.',
      link: 'https://www.apa.org/ethics/code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy304-4',
    title: 'Prevention and community mental health',
    minutes: 14,
    goals: [
      'Name the levels of prevention and give an example of each',
      'Use a need, goal, activity and measure to plan a small program',
      'Tell an output from an outcome',
    ],
    steps: [
      {
        say: 'So far we have helped one person at a time. Today we step back and ask what keeps a whole community well.',
        board: {
          title: 'Lesson 4: Prevention and Community',
          lines: [
            'Three levels of prevention',
            'Community psychology’s principles',
            'Planning a small program, and measuring it',
          ],
        },
      },
      { say: 'Community psychologists tell a story. People keep pulling swimmers out of a river.' },
      { say: 'At last someone walks upstream to see who is pushing them in. That walk is prevention.' },
      {
        say: 'Prevention comes in three levels, by when it acts.',
        board: {
          title: 'Three levels of prevention',
          lines: [
            'Primary: prevent it before it starts',
            'Secondary: find it early and act quickly',
            'Tertiary: lessen lasting harm and prevent relapse',
            'Example: belonging program / screening / treatment',
          ],
        },
      },
      { say: 'Another cut is by who is reached. Universal programs reach everyone.' },
      { say: 'Selective ones reach groups at higher risk, and indicated ones reach people already showing early signs.' },
      { say: 'The Community Mental Health Act of 1963 aimed to move care from big hospitals into communities.' },
      { say: 'Many hospitals closed, but not enough community services were built to replace them.' },
      {
        say: 'Community psychology looks at the setting, not only the person. Changing a place can help many people at once.',
        board: {
          title: 'Community principles',
          lines: [
            'Look at the setting: family, school, work, neighborhood',
            'Strengths first: what does the community already have?',
            'Empowerment: the people affected help design the program',
            'Prevention over crisis response',
            'Measure whether it works',
          ],
        },
      },
      {
        check: {
          ask: 'A high school teaches every student coping skills in health class, before any problems appear. What kind of prevention is that?',
          replies: [
            'Tertiary, because it follows a crisis',
            'Selective, because it targets a high-risk group',
            'Primary and universal: it reaches everyone before problems start',
            'Indicated, because students already show signs',
          ],
          right: 2,
          why: 'It reaches everyone (universal) before a problem begins (primary). Selective and indicated programs reach narrower groups, and tertiary comes after harm.',
        },
      },
      {
        lab: {
          title: 'Reading the survey wall',
          at: 1,
          intro: 'Come to the survey wall. A made-up campus survey is pinned up. Find the need before you plan anything.',
          steps: [
            {
              do: 'Read the survey',
              see: '400 randomly chosen students answered. 38% say they often feel lonely. 22% do not know where to find counseling. 9% have used it.',
            },
            {
              do: 'Look for a cheap fix',
              ask: 'Which finding points to a simple, low-cost fix?',
              replies: [
                'Many do not know where help is: a publicity and referral fix',
                'Students are lonely, so build a new building',
                'Only 9% used counseling, so close it',
              ],
              right: 0,
              why: 'Not knowing where help is can be fixed with clear signs, emails and referrals. It does not prove the services are bad.',
            },
            {
              do: 'Listen to the interviews',
              see: 'Priyanka: “We also interviewed first-years. They say dinner is the loneliest hour.” People closest to the problem know its shape, which a survey alone can miss.',
            },
            {
              do: 'Choose an activity',
              ask: 'Which activity best fits what the survey and interviews found?',
              replies: [
                'A weekly peer-led dinner group',
                'A one-time lecture on loneliness',
                'An ad campaign for a gym',
              ],
              right: 0,
              why: 'It meets the need at the time and place students named. A single lecture rarely changes how connected people feel.',
            },
            {
              do: 'Decide how to measure it',
              ask: 'How would you know the program worked?',
              replies: [
                'Count how much food was eaten',
                'Survey the same students on loneliness before and after',
                'Ask the organizers if they enjoyed it',
              ],
              right: 1,
              why: 'Measuring the same thing before and after shows change in what you cared about. Counting food or asking organizers measures effort, not result.',
            },
          ],
          record: 'In your own words: why start with a need instead of an idea for a program?',
          after: 'Need first, then activity, then measure. That sequence is the whole craft of a small program.',
        },
      },
      { say: 'Planning starts with a need, not an idea. Ask the people affected, look at local data, find the gap.' },
      { say: 'Then set a goal, choose activities and decide how you will measure success.' },
      {
        say: 'A logic model lays the plan out in a line.',
        board: {
          title: 'A simple logic model',
          lines: [
            'Need: the problem, for whom, shown by data',
            'Goal: what will change, and by when',
            'Activities: what you will actually do',
            'Outputs: what you count (people reached)',
            'Outcomes: what changed (less loneliness)',
          ],
        },
      },
      { say: 'Outputs are not outcomes. Fifty students at a workshop is an output. Feeling less alone a month later is an outcome. That is what counts.' },
      { say: 'Real examples: gatekeeper trainings that teach ordinary people to spot warning signs, peer support groups, school coping-skills classes.' },
      { say: 'Evidence varies from program to program, so each one should be evaluated.' },
      {
        solve: {
          title: 'How many reach follow-up?',
          prompt: 'A campus screens 2,000 students. 12% screen positive and are offered a follow-up call. 40% of those accept. How many students take the follow-up?',
          answer: 96,
          hints: [
            'First find how many screen positive: 12% of 2,000.',
            '12% of 2,000 is 240. Then take 40% of 240.',
          ],
          solution: '12% of 2,000 = 0.12 × 2,000 = 240 screen positive. 40% of 240 = 0.40 × 240 = 96 students take the follow-up.',
          after: '96 of 2,000. Notice how many each step loses. That is why programs track every stage, not only the first.',
        },
      },
      {
        check: {
          ask: 'A workshop reached 50 students. Is “50 attended” an outcome?',
          replies: [
            'Yes: 50 is a strong outcome',
            'No: it is an output; an outcome is a change in the students',
            'Yes, because they came on their own',
            'No: workshops never matter',
          ],
          right: 1,
          why: 'Attendance counts reach. An outcome is the change you hoped for, such as less loneliness or more students seeking help.',
        },
      },
      { note: { prompt: 'Name one prevention program you have seen at your school or town. What level is it, and what would you measure?', example: 'A peer tutoring group is primary. I would measure grades and belonging.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan a small prevention program',
          kind: 'write',
          prompt: 'Plan a small prevention program for your campus or town. Start four lines with `Need:`, `Level:`, `Activity:` and `Measure:`.',
          starter: 'Need: \nLevel: \nActivity: \nMeasure: ',
          tests: [
            { name: 'A Need line', uses: '^\\s*Need:[ \\t]*\\S', flags: 'im' },
            { name: 'A Level line naming primary, secondary or tertiary', uses: '^\\s*Level:[^\\n]*(primary|secondary|tertiary)', flags: 'im' },
            { name: 'An Activity line', uses: '^\\s*Activity:[ \\t]*\\S', flags: 'im' },
            { name: 'A Measure line with a way to count or compare', uses: '^\\s*Measure:[^\\n]*(survey|count|number|percent|%|attend|ask|rate|before|after)', flags: 'im' },
            { name: '35 to 150 words', words: [35, 150] },
          ],
          hints: [
            'Need: say who has what problem, and how you know. Level: primary, secondary or tertiary, and why.',
            'Activity should fit the need. Measure should compare before and after, or count something that shows a result.',
          ],
          solution: 'Need: Many first-year students say in our campus survey that they feel lonely and do not know where to get help.\nLevel: Primary and universal: it is open to every first-year student.\nActivity: Weekly dinner groups led by trained upper-class peers, with a short guide to campus counseling.\nMeasure: A short survey on loneliness at the start and after eight weeks, plus the number who attend.',
          review: 'A good plan starts from a need shown by data, names its prevention level, picks an activity that fits, and measures a change, not just attendance.',
          after: 'That page is a real grant outline in miniature. Programs start exactly this way.',
        },
      },
    ],
    recap: [
      'Primary prevention acts before a problem starts, secondary finds it early, tertiary lessens lasting harm. Reach: universal, selective, indicated.',
      'Community psychology looks at settings, builds on strengths, involves the people affected and prefers prevention over crisis response.',
      'Plan from need to goal, activity and measure. An output counts reach; an outcome shows change.',
    ],
    words: [
      { term: 'primary prevention', means: 'acting before a problem starts, to reduce risk and build strength' },
      { term: 'secondary prevention', means: 'finding a problem early, as with screening, so it can be treated quickly' },
      { term: 'tertiary prevention', means: 'lessening lasting harm and preventing relapse after a problem has occurred' },
      { term: 'empowerment', means: 'giving people a real say in the programs that affect them' },
      { term: 'logic model', means: 'a plan laid out as need, goal, activities, outputs and outcomes' },
      { term: 'outcome', means: 'the change a program was meant to bring, not just how many took part' },
    ],
    homework: {
      deed: 'List three mental health supports on your campus and find one gap',
      how: 'Look up three supports your school or town offers (the counseling center, a peer group, a crisis line). For each, write who it reaches and whether it is primary, secondary or tertiary. Name one gap you notice, and one question you would ask the people affected.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'psy304-5',
    title: 'Reflections that go deeper',
    minutes: 13,
    goals: [
      'Tell a simple reflection from a complex one and a double-sided one',
      'Match a feeling word to how strongly the person feels it',
      'Write a complex reflection and check it for the common mistakes',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you learned what a reflection is. Now we make yours sharper, until you trust them.',
        board: {
          title: 'PSY 304 · Lesson 5: Deeper reflections',
          lines: [
            'Simple, complex and double-sided reflections',
            'Feeling words, matched to strength',
            'The mistakes people really make',
            'Checking your own reflection',
          ],
        },
      },
      { say: 'Today the order is: I show you one, you do one with me, then you write one alone. Less talk, more doing.' },
      { say: 'Reflections are one of the skills most tied to people feeling understood. Skilled listeners use far more of them than beginners do.' },
      {
        say: 'Reflections come in depths. A simple one stays close to the words. A complex one adds the meaning or feeling under them.',
        board: {
          title: 'Three kinds of reflection',
          lines: [
            'Simple: rephrases what was said',
            'Complex: adds the feeling or meaning underneath',
            'Double-sided: holds both sides of a mixed feeling',
            'Say it as a statement, not a question',
          ],
        },
      },
      {
        say: 'Here is a worked example. Read the client’s line, then each reply, and notice what each one adds.',
        board: {
          title: 'Worked example',
          lines: [
            'Client: “I check my email at midnight. I can’t switch off.”',
            'Simple: “You’re still checking email at midnight.”',
            'Complex: “Work has taken over even your rest.”',
            'Double-sided: “You want rest, and you fear falling behind.”',
          ],
        },
      },
      { say: 'The double-sided reflection is the tool for mixed feelings. Put the two sides together with “and,” not “but,” so neither side is erased.' },
      {
        check: {
          ask: 'A client says, “I want to quit drinking, but it’s the only way I relax.” Which reply is a double-sided reflection?',
          replies: [
            'You need to quit, for your health.',
            'You want to stop, and drinking is also how you unwind.',
            'Why don’t you find another way to relax?',
            'Are you drinking every night?',
          ],
          right: 1,
          why: 'It holds both sides with “and” and judges neither. The first gives advice, the third is a “why” question with advice inside, the last is closed.',
        },
      },
      {
        say: 'A reflection lands when the feeling word fits its size. Too weak sounds like you missed it. Too strong sounds dramatic.',
        board: {
          title: 'Feeling words by strength',
          lines: [
            'Sad: down → discouraged → devastated',
            'Angry: annoyed → frustrated → furious',
            'Afraid: uneasy → worried → terrified',
            'Glad: pleased → happy → thrilled',
          ],
        },
      },
      {
        lab: {
          title: 'Grading reflections with Priyanka',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka will read a client line, and you pick the reflection that fits it best.',
          steps: [
            {
              do: 'Hear the first line',
              ask: '“I studied all week and still got a D. I’m crushed.” Which reflection fits the strength?',
              replies: [
                '“You’re a little annoyed about the grade.”',
                '“You worked hard, and the D really hurt.”',
                '“You must be the most devastated person on campus.”',
              ],
              right: 1,
              why: 'She said “crushed,” so a mild word misses it and an extreme one overshoots. Naming the effort and the hurt fits.',
            },
            {
              do: 'Hear the second line',
              ask: '“Moving out is exciting. I keep wondering who I’ll eat dinner with.” Which kind of reflection fits?',
              replies: [
                'A double-sided one: excited, and a little worried about being alone',
                'A simple one: you are moving out',
                'Advice: join a club in your new town',
              ],
              right: 0,
              why: 'She told you two feelings at once. A double-sided reflection keeps both in view.',
            },
            {
              do: 'Try a rising tone',
              see: 'You say, “You’re worried?” with your voice going up. Priyanka answers, “I don’t know, am I?” A question puts her on the spot. Said flat, “You’re worried,” she nods and keeps going.',
            },
            {
              do: 'Count your moves',
              see: 'Priyanka tallies your last five minutes: four questions and eight reflections. That is two reflections for each question, the ratio skilled listeners aim for.',
            },
          ],
          record: 'In your own words: why does a reflection said as a statement work better than one said as a question?',
          after: 'Size the feeling right, keep both sides, and say it flat. Those three habits make reflections land.',
        },
      },
      {
        say: 'Now the mistakes people really make. Learn to catch them in your own words.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Parroting: repeating the exact words back',
            'Overshooting: a stronger feeling than they said',
            'Adding a fix: a reflection that ends in advice',
            '“I know how you feel”: it turns the talk to you',
            'Too many questions: aim for two reflections per question',
          ],
        },
      },
      { say: 'If a reflection misses, that is fine. The person will correct you, and the correction tells you more. A miss offered gently still helps.' },
      {
        check: {
          ask: 'A client says, “I’m a bit nervous about the interview.” Which reply overshoots?',
          replies: [
            'You’re a little nervous about it.',
            'The interview is on your mind.',
            'You’re terrified you’ll fail.',
            'You care how it goes.',
          ],
          right: 2,
          why: '“A bit nervous” is mild, and “terrified” is far stronger. Overshooting can make the person pull back or argue with you.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn alone. Write a complex reflection for a harder client line. Then check it against the mistakes on the board.' },
      {
        code: {
          title: 'Write a complex, double-sided reflection',
          kind: 'write',
          prompt: 'A client says: “My mom is sick, so I moved home to help. I love her, but I miss my own life and I feel selfish for saying so.” Write 1 or 2 sentences that hold both sides. No advice, no reassurance, no question.',
          starter: 'Don’t feel selfish. You’re a good daughter.',
          tests: [
            { name: 'Names the love or care for her mom', uses: 'love|care|want to help|devoted|there for', flags: 'i' },
            { name: 'Names missing her own life or the guilt', uses: 'miss|own life|guilt|selfish|torn', flags: 'i' },
            { name: 'Joins the two sides with “and”', uses: '\\band\\b', flags: 'i' },
            { name: 'No advice or reassurance', lacks: 'you should|you need to|don.t feel|don.t worry|at least|good daughter', flags: 'i' },
            { name: 'Said as a statement, not a question', lacks: '\\?' },
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: '12 to 50 words', words: [12, 50] },
          ],
          hints: [
            'Start with one side: how much she cares about her mom. Then add “and” for the other side.',
            'Try: “You love your mom and want to be there for her, and you also miss…” and name the guilt too.',
          ],
          solution: 'You love your mom and want to be there for her, and you also miss your own life and feel guilty for wanting it back.',
          review: 'A good answer holds both sides with “and,” sizes the feelings fairly (love, missing, guilt), and offers no fix or reassurance.',
          after: 'Both sides stand. Neither one is the “real” feeling, and that frees her to talk about both.',
        },
      },
      { say: 'Check yours: did you name both sides, use “and,” size the feeling, and leave out any fix? That four-point check is how you grade yourself.' },
      {
        explain: {
          ask: 'Explain in your own words what a double-sided reflection is and why it helps someone with mixed feelings.',
          look: ['both', 'and', 'mixed', 'judge', 'side'],
          model: 'It names both sides of a mixed feeling together, joined by “and.” Because neither side is judged or erased, the person can look at both and work out what they want.',
        },
      },
      { say: 'Next time: summaries, and the shape of a whole helping conversation from start to finish.' },
    ],
    recap: [
      'A simple reflection rephrases; a complex one adds the feeling or meaning; a double-sided one holds both sides with “and.”',
      'Size the feeling word to what was said. Say reflections flat, as statements.',
      'Catch the common mistakes: parroting, overshooting, adding a fix, “I know how you feel,” and too many questions.',
    ],
    words: [
      { term: 'simple reflection', means: 'a reflection that rephrases what the person said' },
      { term: 'complex reflection', means: 'a reflection that adds the feeling or meaning under the words' },
      { term: 'double-sided reflection', means: 'a reflection that names both sides of a mixed feeling, joined by “and”' },
      { term: 'ambivalence', means: 'wanting and not wanting something at the same time' },
      { term: 'reflection-to-question ratio', means: 'how many reflections a listener offers for each question; about two to one is a good aim' },
    ],
    homework: {
      deed: 'Write ten feeling-word ladders and five double-sided reflections',
      how: 'On paper or in a document, write ten feeling words, each with a mild, middle and strong version (annoyed, frustrated, furious). Then write five everyday mixed-feeling lines you have heard or said (“I want to go, but I’m tired”) and a double-sided reflection for each. Keep the page in your notebook.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'psy304-6',
    title: 'Summaries and the shape of a session',
    minutes: 13,
    goals: [
      'Name the three stages of a helping conversation',
      'Use collecting, linking and transitional summaries',
      'Write a summary of a client’s story that checks you heard it right',
    ],
    steps: [
      {
        say: 'Reflections answer one thing a person says. Summaries pull many things together. Today you practice both inside a whole conversation.',
        board: {
          title: 'PSY 304 · Lesson 6: Summaries and shape',
          lines: [
            'The three stages of a helping talk',
            'Three kinds of summary',
            'Mistakes in summaries',
            'Write one yourself',
          ],
        },
      },
      {
        say: 'Clara Hill, a counseling researcher, teaches helping in three stages. Each stage has its own job and its own skills.',
        board: {
          title: 'Hill’s helping skills model',
          lines: [
            'Exploration: hear the story (questions, reflections)',
            'Insight: understand it more deeply together',
            'Action: decide on a step, if the person wants one',
            'Most of the time belongs to exploration',
          ],
        },
      },
      { say: 'The biggest mistake is jumping to action. Advice in minute two lands badly. Advice the person reaches in minute twenty often sticks.' },
      {
        say: 'Summaries help you move through the stages. There are three kinds, named in motivational interviewing.',
        board: {
          title: 'Three kinds of summary',
          lines: [
            'Collecting: “So far you’ve said three things…”',
            'Linking: “This sounds like what you said about…”',
            'Transitional: “Let me sum up, then we can look at…”',
            'End by checking: “Did I miss anything?”',
          ],
        },
      },
      {
        say: 'Here is a worked example. A student told you about a fight with her roommate, missed classes and a job she hates.',
        board: {
          title: 'Worked summary',
          lines: [
            '“Let me see if I have it. Things with your roommate are tense,”',
            '“you’ve missed classes, and your job drains you.”',
            '“Underneath, you sound worn out and stuck.”',
            '“Did I get that right?”',
          ],
        },
      },
      { say: 'Notice its parts: an opening that shows you are summing up, the main points, the feeling under them, and a check.' },
      {
        check: {
          ask: 'Near the end of a talk you say, “Let me pull this together, and then we can think about one next step.” Which summary is that?',
          replies: ['Collecting', 'Linking', 'Transitional', 'Simple reflection'],
          right: 2,
          why: 'It wraps up one part and moves to the next, so it is transitional. A collecting summary gathers points mid-story; a linking one ties now to earlier.',
        },
      },
      {
        lab: {
          title: 'Putting a conversation in order',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has cut a helping conversation into cards. Put them in the order that works.',
          steps: [
            {
              do: 'Pick the opening card',
              ask: 'Which card should come first?',
              replies: [
                '“What would you like to talk about today?”',
                '“Here is what I think you should do.”',
                '“So, what’s your plan?”',
              ],
              right: 0,
              why: 'Exploration comes first, with an open question. Advice and plans come last, and only if the person wants them.',
            },
            {
              do: 'Lay out the middle cards',
              see: 'Six cards of open questions and reflections. Priyanka points to one: “It sounds like the roommate fight is the part that keeps you up at night.” That is where the story deepens.',
            },
            {
              do: 'Place the linking summary',
              ask: 'Where does “This sounds like how you felt at your last job, too” belong?',
              replies: [
                'In the insight stage, after the story is heard',
                'As the very first thing said',
                'After the goodbye',
              ],
              right: 0,
              why: 'A linking summary connects this story to an earlier one. It helps understanding, which is the insight stage, and needs the story first.',
            },
            {
              do: 'Choose the closing card',
              ask: 'Which card ends the talk best?',
              replies: [
                '“So you’ll talk to your roommate on Sunday. How sure do you feel, from 0 to 10?”',
                '“Good luck with all that.”',
                '“You really should see a therapist.”',
              ],
              right: 0,
              why: 'It confirms a step the person chose and checks how confident she is. The others are a brush-off or advice with no context.',
            },
          ],
          record: 'In your own words: why does exploration take most of the time in a helping talk?',
          after: 'Explore, understand, then act. The order protects the person from fixes that do not fit.',
        },
      },
      {
        say: 'Summaries go wrong in a few common ways. Catch them in your own.',
        board: {
          title: 'Mistakes in summaries',
          lines: [
            'Adding a point the person never said',
            'Dropping the part that mattered most to them',
            'Turning the summary into advice',
            'Forgetting to check: “Did I miss anything?”',
          ],
        },
      },
      { say: 'Use the person’s own key words where you can. If she said “stuck,” say “stuck.” Your words should not replace hers.' },
      { say: 'Keep summaries short: three or four points, then the feeling. A summary longer than the story itself loses the person.' },
      {
        check: {
          ask: 'Your summary leaves out the job, which the person said was the worst part. What do you do when she frowns?',
          replies: [
            'Move on; summaries are never complete',
            'Ask what you missed, and add it',
            'Repeat the summary louder',
            'Change the subject to her roommate',
          ],
          right: 1,
          why: 'The check at the end is there for exactly this. Asking what you missed shows you care to get it right.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you write one. It is a story with several parts, the kind people really bring.' },
      {
        code: {
          title: 'Write a collecting summary',
          kind: 'write',
          prompt: 'A man told you: his hours at the warehouse were cut, rent is due in two weeks, his car needs repairs, and he has stopped sleeping well. He says he feels like he is failing his kids. Write a summary of 2 to 4 sentences that ends with a check.',
          starter: 'You should look for a second job and sell the car.',
          tests: [
            { name: 'Mentions the hours or the job', uses: 'hours|job|work|warehouse', flags: 'i' },
            { name: 'Mentions rent or money', uses: 'rent|money|bills', flags: 'i' },
            { name: 'Mentions the car or sleep', uses: 'car|sleep', flags: 'i' },
            { name: 'Names the feeling about his kids', uses: 'kids|children|failing|let.*down|father|dad', flags: 'i' },
            { name: 'Ends with a check', uses: '(miss|right|leave out|left out|anything else)[^.!?]*\\?\\s*$', flags: 'i' },
            { name: 'No advice', lacks: 'you should|you need to|you could try|why don.t you', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Open with “Let me see if I have this.” Then list the hours, the rent, the car and the sleep.',
            'Add the feeling: he feels he is failing his kids. End with “Did I miss anything?”',
          ],
          solution: 'Let me see if I have this. Your hours at the warehouse were cut, rent is due in two weeks, the car needs work, and you are not sleeping well. Under all of it, you feel like you are letting your kids down. Did I miss anything?',
          review: 'A good summary gathers every main point in the person’s terms, names the feeling under them, adds nothing new, gives no advice and ends with a check.',
          after: 'Every point, the feeling under it, and a check. He knows you heard all of it.',
        },
      },
      { say: 'Read yours against the mistakes board. Did you add anything he did not say? Drop anything? End with a check?' },
      {
        note: {
          prompt: 'Write the three stages of a helping talk and one skill you would use in each.',
          example: 'Exploration: open questions. Insight: a linking summary. Action: asking how sure they feel about a step.',
        },
      },
      { say: 'Next time: CBT skills in practice. You will learn to spot the thinking traps that keep a bad feeling going.' },
    ],
    recap: [
      'A helping talk moves through exploration, insight and action, and most time belongs to exploration.',
      'Collecting summaries gather points, linking ones connect to earlier ones, and transitional ones move to the next stage.',
      'A good summary uses the person’s words, adds and drops nothing important, gives no advice and ends with a check.',
    ],
    words: [
      { term: 'exploration stage', means: 'the first stage of helping: hearing the person’s story' },
      { term: 'insight stage', means: 'the stage of understanding the story more deeply together' },
      { term: 'action stage', means: 'the stage of choosing a next step, if the person wants one' },
      { term: 'collecting summary', means: 'a summary that gathers several things a person has said' },
      { term: 'linking summary', means: 'a summary that ties what is said now to something said earlier' },
      { term: 'transitional summary', means: 'a summary that closes one part of a talk and moves to the next' },
    ],
    homework: {
      deed: 'Summarize a podcast interview in three kinds of summary',
      how: 'Listen to 15 minutes of an interview podcast where a guest tells a personal story. Write one collecting summary, one linking summary (tie two moments together), and one transitional summary, each 2 to 4 sentences, with the guest’s own key words. Save the page with the episode name.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'psy304-7',
    title: 'CBT practice: catching thinking traps',
    minutes: 14,
    goals: [
      'Name six common thinking traps and spot them in real sentences',
      'Ask Socratic questions that test a thought without arguing',
      'Plan a small behavioral activation step',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the thought record. Today you practice the hardest line in it: noticing the thought, then testing it fairly.',
        board: {
          title: 'PSY 304 · Lesson 7: Thinking traps',
          lines: [
            'Six common thinking traps',
            'Socratic questions',
            'Behavioral activation: acting first',
            'Mistakes helpers make',
          ],
        },
      },
      {
        say: 'Aaron Beck and later David Burns named patterns of thought that make feelings worse. Therapists call them cognitive distortions.',
        board: {
          title: 'Six common thinking traps',
          lines: [
            'All-or-nothing: “If it isn’t perfect, it’s a failure.”',
            'Catastrophizing: “This will ruin everything.”',
            'Mind reading: “They think I’m boring.”',
            'Overgeneralizing: “I always mess up.”',
            'Should statements and labeling: “I should… I’m a loser.”',
          ],
        },
      },
      { say: 'Everyone uses these traps. They are not a sign of illness. They become a problem when they run all day and nobody tests them.' },
      { say: 'Traps often stack. “I’m a loser” is labeling, and it usually rides on an overgeneralization underneath. Name the main one.' },
      {
        check: {
          ask: '“My friend didn’t laugh at my joke. She must think I’m annoying.” Which trap is this?',
          replies: ['All-or-nothing', 'Mind reading', 'Catastrophizing', 'Should statement'],
          right: 1,
          why: 'It claims to know what someone else thinks with no evidence. She might have been distracted, tired or not heard it.',
        },
      },
      {
        say: 'You test a thought with Socratic questions. You do not tell the person they are wrong. You help them look.',
        board: {
          title: 'Socratic questions',
          lines: [
            'What is the evidence for this thought? Against it?',
            'Is there another way to see it?',
            'What would you tell a friend who thought this?',
            'If the worst happened, how would you cope?',
            'How helpful is it to keep thinking this?',
          ],
        },
      },
      {
        say: 'Worked example. Thought: “I failed one exam, so I’ll fail the class.” Trap: catastrophizing. Question: what does one exam count for?',
      },
      { say: 'The client checks: the exam is 20 percent of the grade, and her other scores are B’s. Balanced thought: “It hurts, and I can still pass.”' },
      {
        lab: {
          title: 'Sorting thoughts on the table',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has dealt out thought cards from real thought records. Sort each into its trap.',
          steps: [
            {
              do: 'Turn card one',
              ask: '“I got a B, so I’m terrible at chemistry.” Which trap?',
              replies: ['All-or-nothing', 'Mind reading', 'Catastrophizing'],
              right: 0,
              why: 'Anything less than perfect counts as failure. A B is in between, which is exactly what all-or-nothing thinking skips.',
            },
            {
              do: 'Turn card two',
              ask: '“If I miss this deadline I’ll be fired, then lose my apartment.” Which trap?',
              replies: ['Labeling', 'Catastrophizing', 'Should statement'],
              right: 1,
              why: 'It runs a chain of worst cases as if each were certain. Testing each link usually shows how unlikely the end is.',
            },
            {
              do: 'Turn card three',
              ask: '“I forgot her birthday. I always ruin everything.” Which trap?',
              replies: ['Overgeneralizing', 'Mind reading', 'All-or-nothing'],
              right: 0,
              why: 'One event becomes “always” and “everything.” Asking for times it went well is the usual test.',
            },
            {
              do: 'Pick a Socratic question',
              ask: 'For “I always ruin everything,” which question tests it best?',
              replies: [
                '“Can you think of times something went well because of you?”',
                '“Why are you so negative?”',
                '“That’s not true, you’re great.”',
              ],
              right: 0,
              why: 'It invites evidence against the thought. The second blames, and the third argues, which tends to make people defend the thought.',
            },
          ],
          record: 'In your own words: why do Socratic questions work better than telling someone their thought is wrong?',
          after: 'Sort, then question. The person finds the balance themselves, and that is why it lasts.',
        },
      },
      {
        say: 'Thinking is half of CBT. The other half is doing. In depression, people stop doing things they enjoyed, and the low mood grows.',
        board: {
          title: 'Behavioral activation',
          lines: [
            'Low mood → doing less → fewer good moments → lower mood',
            'Break the loop: plan one small, valued activity',
            'Make it specific: what, when, where',
            'Rate mood before and after, from 0 to 10',
          ],
        },
      },
      { say: 'Action comes before motivation, not after. Waiting to feel like it keeps people stuck. A ten-minute walk planned for 4 p.m. beats “exercise more.”' },
      { say: 'The mistakes helpers make here: arguing with the thought, rushing to a cheerful one, and setting a step too big to do. Small and tested wins.' },
      {
        check: {
          ask: 'Which is the best behavioral activation step?',
          replies: [
            'Be more social this week',
            'Try to feel happier',
            'Call my sister on Thursday at 7 p.m. for ten minutes',
            'Stop being lazy',
          ],
          right: 2,
          why: 'It is small, specific and scheduled, so it can be done and checked. The others are vague, or a label.',
        },
      },
      { say: 'A word on limits: these are skills anyone can use on their own thoughts. Treating depression or anxiety in someone else is a licensed clinician’s job.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Test a thought and plan a step',
          kind: 'write',
          prompt: 'Take this thought: “Nobody texted me back today. I’ll always be alone.” Write four lines starting `Trap:`, `Question:`, `Balanced thought:` and `Step:`. The step is a small, specific activity with a day or time.',
          starter: 'Trap: \nQuestion: \nBalanced thought: \nStep: ',
          tests: [
            { name: 'A Trap line naming a real trap', uses: '^\\s*Trap:[^\\n]*(overgeneraliz|catastroph|mind reading|all.or.nothing|fortune|label)', flags: 'im' },
            { name: 'A Question line that is a question', uses: '^\\s*Question:[^\\n]*\\?', flags: 'im' },
            { name: 'A Balanced thought line', uses: '^\\s*Balanced thought:[ \\t]*\\S', flags: 'im' },
            { name: 'A Step line with a day or time', uses: '^\\s*Step:[^\\n]*(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight|today|\\d\\s*(a\\.?m|p\\.?m)|o.clock|noon|morning|evening)', flags: 'im' },
            { name: '25 to 110 words', words: [25, 110] },
          ],
          hints: [
            '“Always” and “alone” from one quiet day: the trap is overgeneralizing (or fortune-telling, a kind of jumping to conclusions).',
            'Question: “Is one quiet day proof of always?” Step: something like “Text Maya on Saturday at noon to get coffee.”',
          ],
          solution: 'Trap: Overgeneralizing, turning one quiet day into “always.”\nQuestion: Is one day without texts proof that I will always be alone?\nBalanced thought: Today was quiet, and people often answer late. I have friends I saw last week.\nStep: Text Maya on Saturday at noon and ask her to get coffee.',
          review: 'A good answer names a fitting trap, asks a question that looks at evidence rather than arguing, writes a believable balanced thought and plans a small step with a time.',
          after: 'Trap, question, balance, action. That is a CBT session’s core, on four lines.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why behavioral activation asks people to act before they feel motivated.',
          look: ['mood', 'loop', 'small', 'motivation', 'activity'],
          model: 'Low mood makes people do less, and doing less removes good moments, so the mood drops further. Doing a small planned activity first breaks the loop, and motivation often follows the action.',
        },
      },
      { say: 'Next time: ethics in practice. You will work real dilemmas step by step, the way professionals do.' },
    ],
    recap: [
      'Common thinking traps: all-or-nothing, catastrophizing, mind reading, overgeneralizing, should statements and labeling.',
      'Socratic questions test a thought by looking at evidence. They invite; they do not argue.',
      'Behavioral activation breaks the low-mood loop with small, specific, scheduled activities. Action comes before motivation.',
      'These are self-help skills. Treating someone else’s depression or anxiety is a licensed clinician’s job.',
    ],
    words: [
      { term: 'cognitive distortion', means: 'a common thinking trap that makes a feeling worse than the facts support' },
      { term: 'catastrophizing', means: 'jumping to the worst possible outcome as if it were certain' },
      { term: 'mind reading', means: 'assuming you know what others think without evidence' },
      { term: 'overgeneralizing', means: 'treating one event as proof of a never-ending pattern' },
      { term: 'Socratic questioning', means: 'asking questions that help a person test a thought for themselves' },
      { term: 'behavioral activation', means: 'a CBT method that plans small valued activities to lift mood' },
    ],
    homework: {
      deed: 'Log three of your own thinking traps and plan two small activities',
      how: 'For three days, write down one stressful thought a day. Name its trap, ask one Socratic question, and write a balanced thought. Then schedule two small activities you value (what, when, where) and rate your mood 0 to 10 before and after each. Keep the log. If low mood lasts two weeks or more, talk to a doctor or counselor.',
      link: 'https://www.nimh.nih.gov/health/topics/psychotherapies',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'psy304-8',
    title: 'Working through an ethical dilemma',
    minutes: 14,
    goals: [
      'Use a step-by-step model to work through an ethical dilemma',
      'Handle common boundary problems: gifts, social media and small towns',
      'Write a short consultation note that shows your reasoning',
    ],
    steps: [
      {
        say: 'In lesson 3 you learned the rules. Real dilemmas are messier: two good values pull in opposite ways. Today you practice deciding well.',
        board: {
          title: 'PSY 304 · Lesson 8: Ethical dilemmas',
          lines: [
            'A step-by-step decision model',
            'Gifts, social media, small towns',
            'Consult and document',
            'Write a consultation note',
          ],
        },
      },
      {
        say: 'Counselors use decision models, like the one the American Counseling Association publishes. They share these steps.',
        board: {
          title: 'An ethical decision model',
          lines: [
            '1. Name the problem and whose interests are at stake',
            '2. Read the code and your state’s law',
            '3. Consult a supervisor or colleague',
            '4. List options and their likely results',
            '5. Choose, act, and write down why',
          ],
        },
      },
      { say: 'A quick test helps at step 5. Would you be comfortable if this choice were in the newspaper? Would you advise a colleague to do the same?' },
      { say: 'The model is slow on purpose. Dilemmas feel urgent, and urgency is when people cut corners. A day to consult is usually fine.' },
      { say: 'The exception is danger. If someone may be hurt today, you act at once and consult as you go, as you learned in lesson 3.' },
      {
        say: 'Worked example. A counselor in a small town finds her new client is her son’s soccer coach. Avoiding him is impossible.',
        board: {
          title: 'Worked case: the small town',
          lines: [
            'Problem: an unavoidable second relationship',
            'Code: dual roles are not always banned; harm is',
            'Consult: her supervisor agrees she can proceed',
            'Plan: talk it over with him; agree how to greet in public',
            'Document the talk; refer on if it starts to harm',
          ],
        },
      },
      { say: 'Notice: the answer was not “never.” Codes ban relationships that risk harm or exploitation. When contact cannot be avoided, you manage it openly.' },
      {
        check: {
          ask: 'In which step of the model do you call a supervisor or experienced colleague?',
          replies: [
            'Only after you have already acted',
            'Consult, before choosing',
            'Never; ethics is a private matter',
            'Only if the client complains',
          ],
          right: 1,
          why: 'Consultation comes before the choice. A second view catches what you miss, and the codes expect it.',
        },
      },
      {
        lab: {
          title: 'Three dilemmas at the table',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three dilemmas from real practice. Pick the best response to each.',
          steps: [
            {
              do: 'Read the gift dilemma',
              ask: 'At the last session, a client gives you a homemade card and a small plant. What is a sound response?',
              replies: [
                'Accept warmly; a small, meaningful gift is often fine, and you note it',
                'Refuse all gifts, always, even if it hurts her',
                'Ask for something more useful next time',
              ],
              right: 0,
              why: 'Most codes weigh a gift’s value, timing and meaning. A small token at the end is usually fine. Expensive or repeated gifts call for a talk.',
            },
            {
              do: 'Read the social media dilemma',
              ask: 'A current client sends you a friend request. What do you do?',
              replies: [
                'Accept it; refusing seems rude',
                'Do not accept, and explain your policy kindly in the next session',
                'Accept, but hide your posts from them',
              ],
              right: 1,
              why: 'A personal social media tie is a dual relationship. Many helpers put a social media policy in their consent form so the answer is no surprise.',
            },
            {
              do: 'Read the competence dilemma',
              ask: 'A client starts describing an eating disorder, which you have no training in. What now?',
              replies: [
                'Read a website tonight and treat it yourself',
                'Ignore it and keep to the old topic',
                'Consult, and help her connect with a specialist',
              ],
              right: 2,
              why: 'Staying within your competence is an ethical duty. Consulting and referring gets her the right care, and you can keep supporting her meanwhile.',
            },
          ],
          record: 'In your own words: which of the three felt hardest, and which step of the model helped most?',
          after: 'No dilemma was solved by a rule alone. Each needed the code, a consult and a clear reason.',
        },
      },
      {
        say: 'Here are the mistakes people really make with dilemmas.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Deciding alone, in a hurry',
            'Following a feeling (“it seemed kind”) and not the code',
            'Forgetting state law, which can differ from the code',
            'Not writing down what you decided and why',
          ],
        },
      },
      { say: 'Documentation protects the client and you. A short note says what happened, who you consulted, what you chose and why. Facts, not feelings.' },
      { say: 'Keep the note in the client’s record, as your agency’s policy says. Never in a personal notebook or on your own phone.' },
      {
        check: {
          ask: 'Which is the best line for a consultation note?',
          replies: [
            'I felt weird about it but it worked out.',
            'Discussed gift with supervisor; accepted card and plant, under $10; noted in file.',
            'Client is very sweet.',
            'Nothing to note.',
          ],
          right: 1,
          why: 'It is factual: what, who was consulted, what was decided. The others are feelings, opinions or nothing at all.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Work a dilemma with the model, then write the note a supervisor would want to read.' },
      {
        code: {
          title: 'Write a consultation note',
          kind: 'write',
          prompt: 'A client asks you, her counselor, to come to her college graduation party. Using the model, write a note of 3 to 6 sentences: the problem, what the code says, who you consulted, your choice and why.',
          starter: 'I went to the party. It was fun.',
          tests: [
            { name: 'Names the problem (the invitation or party)', uses: 'invit|party|graduation', flags: 'i' },
            { name: 'Refers to the code or boundaries', uses: 'code|boundar|dual|relationship', flags: 'i' },
            { name: 'Says you consulted someone', uses: 'consult|supervisor|colleague', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|so that|since|to protect|in order to', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with the facts: who invited you, to what. Then say what the code says about dual relationships.',
            'Add: “Consulted my supervisor on…” Then your choice, for example declining kindly and marking the milestone in session, and why.',
          ],
          solution: 'Client invited me to her college graduation party. Attending would create a social, dual relationship, which the code asks me to avoid when it risks blurring the helping role. I consulted my supervisor on Tuesday. I will decline kindly in our next session and celebrate the milestone with her there, because that honors her success and protects our work together.',
          review: 'A good note states the facts, names the ethical issue and the code, records the consultation, gives the decision and a clear reason, and avoids feelings or gossip.',
          after: 'Facts, code, consult, choice, reason. That note would hold up if anyone ever asked.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the decision model in your own words, short enough to remember.',
          example: 'Name it, read the rules, ask someone, list options, choose and write it down.',
        },
      },
      { say: 'That ends the practice unit. Next time you go on the job: a shift at a crisis line, and how its workers keep people safe.' },
    ],
    recap: [
      'Work a dilemma in steps: name it, read the code and law, consult, list options, then choose and document.',
      'Codes ban relationships that risk harm or exploitation. When contact cannot be avoided, manage it openly.',
      'Small end-of-therapy gifts are often fine; social media friending is not; outside your competence, consult and refer.',
      'A consultation note is factual: what happened, who you consulted, what you chose and why.',
    ],
    words: [
      { term: 'ethical dilemma', means: 'a choice where two good values or duties pull in different directions' },
      { term: 'decision model', means: 'a set of steps for working through an ethical problem' },
      { term: 'consultation', means: 'asking a supervisor or experienced colleague for advice before deciding' },
      { term: 'documentation', means: 'a written, factual record of what happened and why you acted as you did' },
      { term: 'social media policy', means: 'a helper’s written rules on online contact with clients, often in the consent form' },
    ],
    homework: {
      deed: 'Work one real-life dilemma through the five-step model on paper',
      how: 'Pick a small ethical dilemma from your own work, school or friendships (for example, a friend asks you to keep a secret from someone it affects). On one page, go through the five steps: the problem, the rules that apply, someone you could consult, two or three options and their results, and your choice with a reason. Keep it in your notebook.',
      link: 'https://www.counseling.org',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'psy304-9',
    title: 'The crisis line: a call handled with care',
    minutes: 14,
    goals: [
      'Describe how a crisis line call is structured, from greeting to plan',
      'Ask directly about suicide and know why asking is safe',
      'Write a short, factual call note for the next shift',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. You are a trained volunteer at a center that answers 988 calls. The listening skills you practiced are the core of it.',
        board: {
          title: 'PSY 304 · Lesson 9: The crisis line',
          lines: [
            '988 and the crisis centers behind it',
            'The shape of a crisis call',
            'Asking directly about suicide',
            'The call note for the next shift',
          ],
        },
      },
      {
        say: 'In the U.S., 988 is the Suicide & Crisis Lifeline. It began in July 2022. Anyone can call, text or chat, for themselves or someone else.',
        board: {
          title: '988 in the U.S.',
          lines: [
            'Call or text 988, or chat at 988lifeline.org',
            'Answered by a network of local crisis centers',
            'For any emotional crisis, not only suicide',
            'Veterans press 1; Spanish speakers press 2',
            'Danger to life right now: call 911',
          ],
        },
      },
      { say: 'Many centers train volunteers. Training is supervised and often runs to dozens of hours before a first call. Nobody answers alone on day one.' },
      { say: 'There are also warmlines: peer-run lines for people who are struggling but not in crisis. Many states have one. Check yours.' },
      {
        say: 'Calls follow a shape. It is not a script, but it keeps you steady when the caller is not.',
        board: {
          title: 'The shape of a crisis call',
          lines: [
            '1. Greet and listen: let them tell it',
            '2. Reflect and build trust',
            '3. Ask directly about suicide and safety',
            '4. Explore reasons for living and supports',
            '5. Agree on a plan; follow up if offered',
          ],
        },
      },
      { say: 'Step three is the one people fear. Research reviews find that asking about suicide does not plant the idea. It often brings relief.' },
      { say: 'Ask plainly: “Are you thinking about killing yourself?” Vague words like “You’re not going to do anything silly, are you?” invite a no.' },
      { say: 'Then stay calm whatever the answer. Your steady voice tells the caller this can be talked about.' },
      {
        check: {
          ask: 'A caller says she “can’t do this anymore.” What is the best next step for a trained worker?',
          replies: [
            'Change the subject to something cheerful',
            'Ask directly: “Are you thinking about killing yourself?”',
            'Tell her things will get better',
            'Hang up and call 911 at once',
          ],
          right: 1,
          why: 'A direct, calm question gets an honest answer and shows you can hear it. Cheering up or rushing past it shuts her down.',
        },
      },
      {
        say: 'If the answer is yes, the worker gently learns more: thoughts, a plan, access to means, timing, past attempts. Then supports and reasons for living.',
        board: {
          title: 'If the answer is yes',
          lines: [
            'Thoughts: how often, how strong?',
            'Plan and means: how, and is it within reach?',
            'Timing: today? Past attempts?',
            'Buffers: people, reasons for living, safe places',
            'Least invasive help that keeps them safe',
          ],
        },
      },
      { say: 'Most calls end with a plan the caller helped make: who to call, what to do tonight, putting means out of reach. Emergency help is rare.' },
      { say: 'When a life is in danger right now and the caller cannot stay safe, the center follows its emergency policy. The supervisor is part of that call.' },
      {
        lab: {
          title: 'A practice call with Priyanka',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka will play a caller, the way training centers run role-plays. Choose each response.',
          steps: [
            {
              do: 'Pick up the call',
              ask: 'The caller says, “I don’t even know why I called.” Your opening?',
              replies: [
                '“I’m glad you did. Take your time. What’s going on tonight?”',
                '“Okay, call back when you know.”',
                '“Are you safe? Yes or no?”',
              ],
              right: 0,
              why: 'Welcome first, then an open question. Safety questions come soon, but after the caller feels heard.',
            },
            {
              do: 'Listen and reflect',
              see: 'She says her partner left, she lost her job, and nights are the worst. You reflect: “Everything fell apart at once, and nights feel unbearable.” She says, “Yes. Exactly.”',
            },
            {
              do: 'Ask the hard question',
              ask: 'Which wording is best?',
              replies: [
                '“You’re not thinking of doing anything stupid, right?”',
                '“Are you thinking about killing yourself?”',
                '“Let’s not talk about dark stuff.”',
              ],
              right: 1,
              why: 'Plain words show you can handle the answer. The first makes “no” the only acceptable reply; the third closes the door.',
            },
            {
              do: 'Build the plan',
              see: 'She says she has had the thoughts but no plan, and her sister lives nearby. Together you agree she will text her sister tonight and call back if it gets worse. You read the plan back to her.',
            },
          ],
          record: 'In your own words: why read the plan back to the caller at the end?',
          after: 'You listened, asked plainly and built a plan with her. That is what a good call sounds like.',
        },
      },
      {
        say: 'Before the shift ends, the worker writes a short note in the center’s record system, so the next person can follow up.',
        board: {
          title: 'A good call note',
          lines: [
            'Facts and the caller’s own words, briefly',
            'Risk asked about, and the answers',
            'The plan agreed and any follow-up',
            'Who you consulted (the shift supervisor)',
            'No opinions, no diagnosis',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in a call note?',
          replies: [
            'Caller seemed dramatic and attention-seeking.',
            'Caller probably has depression.',
            'Asked about suicide: thoughts, no plan. Plan: will text sister tonight.',
            'Long call, very sad story.',
          ],
          right: 2,
          why: 'It records what was asked, what was said and the plan. Judgments and diagnoses do not belong, and a volunteer may not diagnose.',
        },
      },
      { say: 'Crisis work is heavy. Centers build in debriefs after hard calls and supervision every shift. Using them is part of the job, not a weakness.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the call note',
          kind: 'write',
          prompt: 'Write a call note of 3 to 6 sentences for the practice call: why she called, what you asked about suicide and what she said, the plan, and that you told the shift supervisor. Use a caller number, not a name.',
          starter: 'Sad lady called. Probably depressed. Talked a long time.',
          tests: [
            { name: 'Says why she called', uses: 'partner|job|breakup|left', flags: 'i' },
            { name: 'Records the question about suicide', uses: 'suicid|killing', flags: 'i' },
            { name: 'Records the plan', uses: 'plan|sister|call back', flags: 'i' },
            { name: 'Mentions the supervisor', uses: 'supervisor', flags: 'i' },
            { name: 'No diagnosis or judging words', lacks: 'depress|dramatic|attention|crazy|probably has', flags: 'i' },
            { name: 'Uses a caller number', uses: 'caller\\s*(#|no\\.?|number)?\\s*\\d', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Start with “Caller 214 called about…” and give the partner leaving and the lost job in a few words.',
            'Then: “Asked directly about suicide: has had thoughts, no plan.” Then the plan, then “Reviewed with shift supervisor.”',
          ],
          solution: 'Caller 214 called after her partner left and she lost her job; she said nights are the hardest. Asked directly about suicide: she has had thoughts, no plan and no means at hand. Her sister lives nearby and is a support. Agreed plan: she will text her sister tonight and call back if things get worse. Reviewed the call with the shift supervisor.',
          review: 'A good note is brief and factual, uses a number not a name, records the risk questions and answers, gives the plan, names the consultation, and contains no diagnosis or judgment.',
          after: 'Anyone on the next shift could pick that up and know what to do.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a crisis worker asks about suicide directly instead of hinting at it.',
          look: ['direct', 'honest', 'idea', 'relief', 'safe'],
          model: 'A plain question shows you can hear the answer, so people answer honestly. Research finds asking does not put the idea in someone’s head, and many people feel relief at being asked.',
        },
      },
    ],
    recap: [
      'In the U.S., 988 is the Suicide & Crisis Lifeline: call, text or chat. For danger to life right now, call 911.',
      'A crisis call moves from listening and trust to asking about suicide, then supports and a plan the caller helps make.',
      'Ask directly. Asking does not plant the idea. Then learn about plan, means, timing and supports.',
      'A call note is brief and factual, with no diagnosis. Workers debrief and get supervision after hard calls.',
    ],
    words: [
      { term: '988', means: 'the U.S. Suicide & Crisis Lifeline number, for calls, texts and chat' },
      { term: 'crisis line', means: 'a phone, text or chat service staffed to help people in emotional crisis' },
      { term: 'means', means: 'the method a person might use to harm themselves; putting it out of reach saves lives' },
      { term: 'safety plan', means: 'a written plan of warning signs, coping steps and people to contact in a crisis' },
      { term: 'debrief', means: 'talking through a hard call with a supervisor or peer afterward' },
    ],
    homework: {
      deed: 'Save crisis numbers in your phone and write a direct-question card',
      how: 'Save 988 and your local emergency number in your phone contacts. Look up your local 988 crisis center (the 988 site lists how centers work) and note whether it trains volunteers and what it asks of them. On an index card, write the exact words you would use to ask a friend directly about suicide, and one line on getting them to 988. Do not test-call 988; it is for real need.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'psy304-10',
    title: 'The intake desk: screening tools and paperwork',
    minutes: 14,
    goals: [
      'Score the PHQ-9 and GAD-7 and say what the score bands mean',
      'Name the forms at intake: consent, privacy notice and release of information',
      'Write a clear handoff to the clinician that flags risk',
    ],
    steps: [
      {
        say: 'Today you work the front desk of a community mental health center. You are not the therapist. You are the person who makes the first day go right.',
        board: {
          title: 'PSY 304 · Lesson 10: The intake desk',
          lines: [
            'The paperwork and why it exists',
            'Screening tools: PHQ-9 and GAD-7',
            'The question that needs a clinician today',
            'The handoff to the clinician',
          ],
        },
      },
      {
        say: 'A new client meets several forms. Each one protects a right you learned about in lesson 3.',
        board: {
          title: 'Forms at intake (U.S.)',
          lines: [
            'Consent to treatment: what to expect, fees, limits',
            'Notice of privacy practices (HIPAA)',
            'Release of information: who may be told what',
            'Intake questionnaire and screening tools',
          ],
        },
      },
      { say: 'HIPAA is the federal law that protects health information in the U.S. A release of information names who may be told, what, and until when.' },
      { say: 'Read the forms with the client, not at them. Offer the forms in their language, and an interpreter if needed. Consent means understanding.' },
      { say: 'Without a signed release, you cannot confirm to a parent, partner or employer that someone is a client, except in the narrow cases the law allows.' },
      {
        check: {
          ask: 'An adult client’s mother calls the desk asking if her son came in today. There is no release on file. What do you say?',
          replies: [
            'Yes, he came in at ten.',
            'I can’t confirm whether anyone is a client here.',
            'He did, but don’t tell him I said so.',
            'Let me check his file for you.',
          ],
          right: 1,
          why: 'Without a signed release, even confirming he is a client breaks confidentiality. A calm standard line protects him and you.',
        },
      },
      {
        say: 'Most clinics screen with short, free questionnaires. Two are everywhere in U.S. primary care and mental health.',
        board: {
          title: 'Two common screening tools',
          lines: [
            'PHQ-9: depression, 9 items, each 0–3, total 0–27',
            'Bands: 5 mild · 10 moderate · 15 mod. severe · 20 severe',
            'GAD-7: anxiety, 7 items, each 0–3, total 0–21',
            'Bands: 5 mild · 10 moderate · 15 severe',
            'A screen is not a diagnosis; a clinician decides',
          ],
        },
      },
      { say: 'Each item asks how often in the last two weeks: not at all is 0, several days 1, more than half the days 2, nearly every day 3.' },
      { say: 'Your job is to hand out the form, check that every item is answered, and add the total. You do not interpret it to the client.' },
      {
        solve: {
          title: 'Score a PHQ-9',
          prompt: 'A client’s nine PHQ-9 answers are: 2, 1, 3, 2, 1, 2, 1, 2, 0. What is the total score?',
          answer: 14,
          hints: [
            'Add all nine numbers.',
            '2 + 1 + 3 + 2 + 1 = 9. Then add 2 + 1 + 2 + 0.',
          ],
          solution: '2 + 1 + 3 + 2 + 1 + 2 + 1 + 2 + 0 = 14. That falls in the 10–14 band, moderate.',
          after: 'Fourteen, the moderate band. The clinician will want that number, and the item answers behind it.',
        },
      },
      {
        check: {
          ask: 'Using the bands on the board, a PHQ-9 total of 14 falls in which band?',
          replies: ['Mild', 'Moderate', 'Moderately severe', 'Severe'],
          right: 1,
          why: 'Moderate runs from 10 to 14. Moderately severe starts at 15. Still, only a clinician turns a score into a diagnosis.',
        },
      },
      { say: 'One item matters more than the total. Item 9 asks about thoughts of being better off dead or of hurting yourself.' },
      { say: 'Any answer above 0 on item 9 goes to a clinician the same day, before the client leaves, whatever the total. Clinics have a written procedure for it.' },
      { say: 'The common mistakes at the desk: adding wrong, missing a blank item, filing a flag, and saying too much on the phone. Check each folder twice.' },
      {
        lab: {
          title: 'Checking the intake folders',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three intake folders from this morning. Check each one before it goes to a clinician.',
          steps: [
            {
              do: 'Open folder one',
              see: 'Consent signed, privacy notice signed. PHQ-9 total 6, item 9 is 0. GAD-7 total 4. Everything in order. You put it in the clinician’s tray.',
            },
            {
              do: 'Open folder two',
              ask: 'PHQ-9 total is only 7, but item 9 is marked 1. What do you do?',
              replies: [
                'Tell the on-duty clinician now, before the client leaves',
                'File it: a 7 is mild',
                'Ask the client why they marked it',
              ],
              right: 0,
              why: 'Item 9 above 0 goes to a clinician the same day, whatever the total. It is the clinician’s job to ask about it, not the desk’s.',
            },
            {
              do: 'Open folder three',
              ask: 'The client wrote that her doctor may be told, but she left the release unsigned. Can you send records to the doctor?',
              replies: [
                'Yes, she wrote it down',
                'No: ask her to sign the release first',
                'Yes, doctors can always see records',
              ],
              right: 1,
              why: 'Clinic policy and many state mental health laws want a signed release that says who, what and until when. Ask her to sign before she leaves.',
            },
          ],
          record: 'In your own words: why does item 9 skip the usual line, whatever the total score?',
          after: 'Three folders, three different jobs. Careful paperwork is how a clinic keeps its promises.',
        },
      },
      {
        say: 'Then you hand off to the clinician. Keep it short and use the format your clinic uses, often SBAR.',
        board: {
          title: 'SBAR handoff',
          lines: [
            'Situation: who, and why you are calling now',
            'Background: what brought them in',
            'Assessment: the scores and any flag (no diagnosis)',
            'Request: what you need from the clinician',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The handoff message',
          kind: 'write',
          prompt: 'Write an SBAR message to the on-duty clinician about client C-118: new intake, PHQ-9 total 7 with item 9 marked 1, GAD-7 total 11. Start four lines with `Situation:`, `Background:`, `Assessment:` and `Request:`.',
          starter: 'Situation: \nBackground: \nAssessment: \nRequest: ',
          tests: [
            { name: 'A Situation line', uses: '^\\s*Situation:[ \\t]*\\S', flags: 'im' },
            { name: 'A Background line', uses: '^\\s*Background:[ \\t]*\\S', flags: 'im' },
            { name: 'An Assessment line with the scores', uses: '^\\s*Assessment:[^\\n]*PHQ-?9[^\\n]*GAD-?7', flags: 'im' },
            { name: 'Flags item 9', uses: 'item 9', flags: 'i' },
            { name: 'A Request line asking to see the client today', uses: '^\\s*Request:[^\\n]*(today|now|before (she|he|they) leave)', flags: 'im' },
            { name: 'Uses the client code', uses: 'C-118' },
            { name: 'No diagnosis', lacks: 'has depression|is depressed|has anxiety disorder|diagnos', flags: 'i' },
            { name: '30 to 110 words', words: [30, 110] },
          ],
          hints: [
            'Situation: “New intake C-118 is in the waiting room; item 9 on the PHQ-9 is marked.” Background: why they came.',
            'Assessment: give both totals and item 9 = 1. Request: “Please see C-118 today, before they leave.”',
          ],
          solution: 'Situation: New intake C-118 is in the waiting room, and item 9 on the PHQ-9 is marked 1.\nBackground: First visit, self-referred for stress and trouble sleeping.\nAssessment: PHQ-9 total 7, item 9 marked 1 (several days). GAD-7 total 11.\nRequest: Please see C-118 today, before they leave, to follow up on item 9.',
          review: 'A good handoff is short, uses the code not a name, gives both scores and the item 9 flag plainly, makes no diagnosis, and asks for a clear action today.',
          after: 'Short, coded and clear about the one thing that cannot wait. That is a handoff a clinician thanks you for.',
        },
      },
      {
        note: {
          prompt: 'Write the PHQ-9 and GAD-7 bands from memory, and the one rule about item 9.',
          example: 'PHQ-9: 5 mild, 10 moderate, 15 moderately severe, 20 severe. GAD-7: 5, 10, 15. Item 9 above 0: clinician today.',
        },
      },
    ],
    recap: [
      'Intake forms protect rights: consent to treatment, the HIPAA privacy notice and a signed release of information.',
      'PHQ-9 totals 0–27 (5, 10, 15, 20 mark the bands); GAD-7 totals 0–21 (5, 10, 15). A screen is not a diagnosis.',
      'Any answer above 0 on PHQ-9 item 9 goes to a clinician the same day, whatever the total.',
      'Hand off with SBAR: short, a client code, the scores and flags, and a clear request.',
    ],
    words: [
      { term: 'intake', means: 'a client’s first visit, with forms, screening and history' },
      { term: 'HIPAA', means: 'the U.S. federal law that protects the privacy of health information' },
      { term: 'release of information', means: 'a signed form naming who may be told what about a client, and until when' },
      { term: 'PHQ-9', means: 'a nine-item depression screening questionnaire scored 0 to 27' },
      { term: 'GAD-7', means: 'a seven-item anxiety screening questionnaire scored 0 to 21' },
      { term: 'SBAR', means: 'situation, background, assessment, request: a format for a quick handoff' },
    ],
    homework: {
      deed: 'Make a one-page “your first visit” guide for a clinic’s new clients',
      how: 'Read a sample PHQ-9 and a HIPAA notice of privacy practices online (many clinics post theirs). Write a one-page guide in plain words for a nervous new client: what forms they will sign and why, what the questionnaires ask, how privacy works and its limits, and what happens next. Use only your own words. Save it as a document.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'psy304-11',
    title: 'The case manager: goals, referrals and notes',
    minutes: 14,
    goals: [
      'Order a client’s needs, safety and basics first',
      'Make a warm referral and a SMART goal with the client',
      'Write a DAP case note',
    ],
    steps: [
      {
        say: 'Today you are a case manager at a community agency. Your client, Ms. Reyes, has no counseling need today. She needs help with the rest of her life.',
        board: {
          title: 'PSY 304 · Lesson 11: The case manager',
          lines: [
            'The needs behind the problem',
            'Warm referrals and 211',
            'Goals the client chooses',
            'The DAP case note',
          ],
        },
      },
      { say: 'Case managers and community health workers connect people to housing, food, health care, benefits and jobs. It is community psychology on the street.' },
      { say: 'The job uses everything so far: listening, summaries, ethics and prevention. The tools are a phone, a resource list and a case record.' },
      { say: 'Ms. Reyes, 52, was just discharged after a heart scare. She lost hours at work, owes rent, and says she feels “on her own.”' },
      {
        say: 'Public health calls these the social determinants of health. Where people live and work shapes their health as much as care does.',
        board: {
          title: 'Needs, in order',
          lines: [
            'Safety first: any danger to her or others?',
            'Basics: housing, food, medicine, income',
            'Health care: follow-up visits, a pharmacy',
            'Support: people, community, counseling if wanted',
            'Ask her what matters most, too',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Reyes’ rent is overdue and her heart medicine runs out in three days. Which comes first?',
          replies: [
            'A support group for loneliness next month',
            'Getting the medicine refilled before it runs out',
            'A budgeting class',
            'A job-skills workshop',
          ],
          right: 1,
          why: 'Running out of heart medicine is a health risk within days. Rent is next. Longer-term supports follow once the basics are steady.',
        },
      },
      {
        say: 'Finding help: in most of the U.S. you can call or text 211, or search 211.org, for local food, housing, utility and health services.',
        board: {
          title: 'Cold and warm referrals',
          lines: [
            'Cold: “Here’s a number, call them.”',
            'Warm: you call together, or introduce her by name',
            'Check eligibility, hours and what to bring first',
            'Follow up: did she get there?',
          ],
        },
      },
      { say: 'Warm referrals succeed more often. Each handoff loses people, as you saw in the screening problem in lesson 4. A warm handoff loses fewer.' },
      { say: 'Before you refer, check the service is real and open: call, ask about hours and eligibility, and write the date you checked. Lists go stale fast.' },
      {
        say: 'Goals belong to the client. Write them as SMART goals so both of you can tell when one is done.',
        board: {
          title: 'SMART goals',
          lines: [
            'Specific: what exactly',
            'Measurable: how you will know',
            'Achievable: within her reach this month',
            'Relevant: something she cares about',
            'Time-bound: by when',
          ],
        },
      },
      { say: 'Listen for change talk, a term from motivational interviewing: her own reasons, wishes and ability to change. Reflect it back. That is OARS at work.' },
      { say: 'Keep boundaries here too. You help her do things; you do not do them for her, lend her money, or promise what the agency cannot give.' },
      {
        lab: {
          title: 'Ms. Reyes’ first visit',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka plays Ms. Reyes. Make the choices a good case manager would.',
          steps: [
            {
              do: 'Hear her worry',
              ask: '“I don’t want charity. I just need to get back on my feet.” Your response?',
              replies: [
                '“You’ve always taken care of yourself, and you want to again.”',
                '“Everyone needs charity sometimes.”',
                '“Then you should apply for benefits today.”',
              ],
              right: 0,
              why: 'It reflects her pride and her goal, her own change talk. The others argue with her or push advice.',
            },
            {
              do: 'Make the referral',
              see: 'You call the pharmacy assistance program with her in the room. She hears the person’s name, the hours and what to bring. She writes it down herself.',
            },
            {
              do: 'Set a goal',
              ask: 'Which goal is SMART?',
              replies: [
                '“Get her life in order.”',
                '“Apply for the county rent help program by Friday, with her pay stubs.”',
                '“Feel less alone.”',
              ],
              right: 1,
              why: 'It is specific, measurable, within reach and due on a date. The others matter but cannot be checked off.',
            },
          ],
          record: 'In your own words: why make the referral call together instead of handing her a number?',
          after: 'Her words, her goal, a warm referral. She leaves with a plan she helped make.',
        },
      },
      {
        say: 'Then you write a case note. Many agencies use DAP.',
        board: {
          title: 'The DAP note',
          lines: [
            'Data: what she said and did, facts and quotes',
            'Assessment: your professional view of progress',
            'Plan: next steps, who does what, by when',
            'No diagnosis unless you are licensed to make one',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs under Data in a DAP note?',
          replies: [
            'Client is lazy about paperwork.',
            'Client said, “I just need to get back on my feet”; brought discharge papers.',
            'Will follow up Friday.',
            'Client has an anxiety disorder.',
          ],
          right: 1,
          why: 'Data is facts and quotes. The plan goes under Plan, and judgments or a diagnosis do not belong in a case manager’s note.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a DAP note',
          kind: 'write',
          prompt: 'Write a DAP note for Ms. Reyes’ visit. Start three lines with `Data:`, `Assessment:` and `Plan:`. The Plan names at least one step with a day.',
          starter: 'Data: \nAssessment: \nPlan: ',
          tests: [
            { name: 'A Data line with a fact or quote', uses: '^\\s*Data:[^\\n]*(said|reported|brought|“|")', flags: 'im' },
            { name: 'An Assessment line', uses: '^\\s*Assessment:[ \\t]*\\S', flags: 'im' },
            { name: 'A Plan line with a day', uses: '^\\s*Plan:[^\\n]*(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|next week|\\d+/\\d+)', flags: 'im' },
            { name: 'Names the medicine or rent', uses: 'medic|pharmac|rent', flags: 'i' },
            { name: 'No diagnosis or judging words', lacks: 'disorder|lazy|noncomplian|diagnos|depressed', flags: 'i' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Data: her age and situation, a short quote, what she brought. Assessment: where things stand, for example “motivated; basics at risk.”',
            'Plan: the pharmacy program visit, the rent application by Friday, and your follow-up call with a day.',
          ],
          solution: 'Data: Client, 52, recently discharged after a cardiac event. Reported reduced work hours, overdue rent and heart medicine running out in three days. Said, “I just need to get back on my feet.” Brought discharge papers.\nAssessment: Motivated and clear about her goals. Medicine and housing are at short-term risk.\nPlan: Client will visit the pharmacy assistance program tomorrow with her ID. Client will apply for county rent help by Friday with pay stubs. Case manager will call her Monday to follow up.',
          review: 'A good DAP note keeps facts and quotes in Data, a brief professional view in Assessment, and specific steps with owners and days in Plan, with no diagnosis or judgment.',
          after: 'Anyone covering for you next week could pick that up and keep her moving.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between a cold and a warm referral, and why the warm one works better.',
          look: ['call', 'together', 'introduce', 'follow up', 'lose'],
          model: 'A cold referral just hands over a number. A warm one connects the person directly, by calling together or introducing them by name, and then following up. Fewer people get lost between the two services.',
        },
      },
    ],
    recap: [
      'Case managers connect people to housing, food, health care and income. Safety and basics come first; ask the client too.',
      'In most of the U.S., 211 finds local services. Warm referrals, with a follow-up, lose fewer people than cold ones.',
      'Goals belong to the client and are written SMART. Listen for and reflect her change talk.',
      'A DAP note: Data (facts, quotes), Assessment (a brief view, no diagnosis), Plan (who, what, by when).',
    ],
    words: [
      { term: 'case manager', means: 'a worker who helps a client plan and connect to the services they need' },
      { term: 'social determinants of health', means: 'the conditions where people live, work and grow that shape their health' },
      { term: 'warm referral', means: 'connecting a person to a service directly, with an introduction and a follow-up' },
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'change talk', means: 'a person’s own words about wanting, being able to or having reasons to change' },
      { term: 'DAP note', means: 'a case note in three parts: data, assessment and plan' },
    ],
    homework: {
      deed: 'Build a referral sheet of three local services for one real need',
      how: 'Pick one need (food, rent help or low-cost medicine). Search 211.org or call or text 211 and find three local services. For each, write the name, phone, hours, who is eligible, what to bring and how to apply, and the date you checked. Save it as a one-page document you could hand to a neighbor.',
      link: 'https://www.211.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'psy304-12',
    title: 'The program coordinator: did the training work?',
    minutes: 14,
    goals: [
      'Run a simple pre and post evaluation of a prevention training',
      'Work out change in percentage points and judge what it means',
      'Report results to a director in a short, honest email',
    ],
    steps: [
      {
        say: 'Today you coordinate a prevention program. Your county funds gatekeeper trainings on campus, and the director asks one question: did it work?',
        board: {
          title: 'PSY 304 · Lesson 12: The program coordinator',
          lines: [
            'Gatekeeper training: what it is',
            'A pre and post survey',
            'Reading the numbers honestly',
            'The report to the director',
          ],
        },
      },
      {
        say: 'Gatekeeper trainings teach ordinary people to spot warning signs and connect someone to help. QPR is a widely used one.',
        board: {
          title: 'QPR gatekeeper training',
          lines: [
            'Question: ask directly about suicide',
            'Persuade: encourage the person to get help',
            'Refer: connect them to help, like 988 or counseling',
            'About one to two hours; for anyone, not clinicians',
          ],
        },
      },
      { say: 'Notice it is the crisis line skill from lesson 9, taught to the whole community. That is primary and secondary prevention from lesson 4 at work.' },
      { say: 'Research finds these trainings raise knowledge and confidence. Whether they change behavior and lower deaths is less clear, which is why you measure.' },
      { say: 'Your logic model: the need is students not knowing how to help a friend. The outcome you want is students who know the signs and will act.' },
      { say: 'The tools are plain: a sign-in sheet, a short online survey in Google Forms, and a spreadsheet to add it up.' },
      {
        say: 'You measure the same things before and right after, and again later if you can. Change that fades in a month is worth knowing.',
        board: {
          title: 'A simple pre and post design',
          lines: [
            'Same questions, before and after the training',
            'Knowledge: can they name three warning signs?',
            'Confidence: “I would ask a friend directly” (1–5)',
            'Behavior later: did anyone use it? (one-month survey)',
            'Anonymous codes so pre and post can be matched',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the training survey',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned up the made-up results from last month’s four trainings.',
          steps: [
            {
              do: 'Read the reach',
              see: '160 students attended. 152 filled in both the pre and post survey. 70 answered the one-month follow-up.',
            },
            {
              do: 'Read the knowledge question',
              see: 'Could name three warning signs: 35% before the training, 80% right after.',
            },
            {
              do: 'Judge the change',
              ask: 'What is the change on that question?',
              replies: ['45 percentage points', '45 percent of students attended', '80 percent'],
              right: 0,
              why: '80 minus 35 is 45 percentage points. Say “points” when you subtract two percents; “percent” would mean something else.',
            },
            {
              do: 'Read the follow-up',
              ask: 'Only 70 of 152 answered the follow-up. What is the honest caution?',
              replies: [
                'Those who answered may differ from those who did not',
                'The follow-up proves the training failed',
                'Nothing: 70 is plenty',
              ],
              right: 0,
              why: 'People who answer follow-ups are often the most engaged. Their results may look better than the whole group’s would.',
            },
          ],
          record: 'In your own words: why is a gain right after a training not the same as a change in what people do?',
          after: 'Clear gains, honest limits. That is what makes a funder trust the next report.',
        },
      },
      {
        solve: {
          title: 'The confidence score',
          prompt: 'On “I would ask a friend directly about suicide” (1 to 5), the average was 2.6 before the training and 4.1 after. By how many points did the average rise?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'points',
          hints: [
            'Subtract the before average from the after average.',
            '4.1 − 2.6 = ?',
          ],
          solution: '4.1 − 2.6 = 1.5 points on a 5-point scale, a large rise for one training.',
          after: '1.5 points. Report the raw averages too, so readers can see where it started.',
        },
      },
      {
        check: {
          ask: 'A flyer says “Knowledge rose 45%” when it went from 35% to 80% of students. What is the accurate wording?',
          replies: [
            'It rose 45 percentage points',
            'It rose 80 percent',
            'It doubled exactly',
            'It rose 35 percent',
          ],
          right: 0,
          why: 'Subtracting two percents gives percentage points. In relative terms it more than doubled (80 ÷ 35 is about 2.3), which is a different claim.',
        },
      },
      {
        say: 'Programs reach people who differ in culture, language and history. Cultural humility means asking, not assuming, and adapting with them.',
        board: {
          title: 'Doing it well',
          lines: [
            'Involve the people affected in planning (lesson 4)',
            'Offer the training in the languages people use',
            'Report what did not work, not only what did',
            'Protect privacy: report groups, never individuals',
          ],
        },
      },
      { say: 'Without a comparison group, you cannot be sure the training caused the change. Say so. Honest limits make a report stronger, not weaker.' },
      { say: 'Watch the common mistakes: calling outputs outcomes, mixing percent with percentage points, and hiding a weak result.' },
      {
        check: {
          ask: 'Which sentence belongs in an honest report?',
          replies: [
            'The training clearly prevented suicides.',
            'Knowledge and confidence rose; we cannot yet say whether behavior changed.',
            'Everyone loved it, so it worked.',
            'Results are confidential, so we skip them.',
          ],
          right: 1,
          why: 'It states what the data show and what they cannot show. A two-hour training cannot be shown to prevent deaths from one survey.',
        },
      },
      { say: 'The director reads many reports. Lead with the result, give the numbers, name a limit and end with a recommendation or a request.' },
      { say: 'That ends the job unit. Next time you start your own project, one you will carry through four lessons and keep.' },
      { pause: PAUSE },
      {
        code: {
          title: 'The report email',
          kind: 'write',
          prompt: 'Write an email of 4 to 8 sentences to the director, Dr. Okafor: reach (160 trained), the knowledge result in percentage points, the confidence result, one honest limit, and one recommendation.',
          starter: '',
          tests: [
            { name: 'Greets the director', uses: 'Dr\\.? Okafor', flags: 'i' },
            { name: 'Gives the reach', uses: '160' },
            { name: 'Uses percentage points', uses: 'percentage points?', flags: 'i' },
            { name: 'Gives the confidence change', uses: '2\\.6|4\\.1|1\\.5', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|cannot|can.t yet|caution|only \\d+|comparison|follow-up', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|propose|next|should we', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'prevented suicide|saved lives|proves', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Open: “Dr. Okafor, here are last month’s gatekeeper training results.” Then 160 trained, 35% to 80% (45 percentage points).',
            'Confidence 2.6 to 4.1. Limit: only 70 answered the follow-up and there was no comparison group. Recommend a three-month follow-up.',
          ],
          solution: 'Dr. Okafor, here are last month’s gatekeeper training results. We trained 160 students in four sessions. Students who could name three warning signs rose from 35% to 80%, a gain of 45 percentage points. Confidence in asking a friend directly rose from 2.6 to 4.1 on a 5-point scale. One limit: only 70 students answered the one-month follow-up, and with no comparison group we cannot yet say whether behavior changed. I recommend a three-month follow-up and one session in Spanish next term. Thank you, Sam',
          review: 'A good report leads with results, uses percentage points correctly, gives the confidence numbers, names an honest limit, does not overclaim, and ends with a clear recommendation.',
          after: 'Results first, numbers exact, a limit and a next step. Directors fund programs that report like that.',
        },
      },
      {
        note: {
          prompt: 'Write the difference between percent and percentage points, with your own example.',
          example: 'From 20% to 30% is 10 percentage points, but a 50 percent rise.',
        },
      },
    ],
    recap: [
      'Gatekeeper trainings like QPR (question, persuade, refer) teach anyone to spot warning signs and connect people to help.',
      'Measure the same things before and after, match with anonymous codes, and follow up later to see if behavior changed.',
      'Subtracting two percents gives percentage points. Without a comparison group, say you cannot be sure of cause.',
      'Report results first, with exact numbers, an honest limit and a recommendation.',
    ],
    words: [
      { term: 'gatekeeper training', means: 'training that teaches ordinary people to spot warning signs and connect someone to help' },
      { term: 'QPR', means: 'question, persuade, refer: a widely used suicide prevention gatekeeper training' },
      { term: 'pre and post survey', means: 'the same questions asked before and after a program to measure change' },
      { term: 'percentage points', means: 'the plain difference between two percents, such as 35% to 80% being 45 points' },
      { term: 'comparison group', means: 'a similar group that did not get the program, used to judge what caused a change' },
      { term: 'cultural humility', means: 'asking about and learning from other cultures rather than assuming' },
    ],
    homework: {
      deed: 'Build a five-question pre and post survey in Google Forms',
      how: 'Pick a short topic you could teach a friend in 15 minutes (for example, the five steps of the 988 call shape or three thinking traps). In Google Forms or Microsoft Forms, write five questions to ask before and after: three knowledge, one confidence (1 to 5) and one open question. Add a line asking for a made-up code, not a name. Save the form and its link.',
      link: 'https://qprinstitute.com',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'psy304-13',
    title: 'Project: plan a mental health resource guide',
    minutes: 13,
    goals: [
      'Choose a real group and a real need for your resource guide',
      'Plan the guide’s sections with a simple logic model',
      'Set a measure and a finish date you can keep',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will make one real thing: a one-page mental health resource guide for a group you belong to.',
        board: {
          title: 'PSY 304 · Lesson 13: Plan the project',
          lines: [
            '13 plan it · 14 make it · 15 test it · 16 share it',
            'Pick your group and its need',
            'Plan the sections',
            'Decide how you will know it works',
          ],
        },
      },
      { say: 'Why a guide? Remember the survey wall in lesson 4: many students did not know where help was. Not knowing is a gap a page can close.' },
      { say: 'It is also prevention you can do without a license. You are not treating anyone. You are making help easier to find.' },
      { say: 'Each lesson’s homework is one step of it, done in real life. At the end you will have a finished guide, a test report and a résumé line.' },
      {
        say: 'First, your group. Pick one you belong to and can reach, so the guide gets used.',
        board: {
          title: 'Pick your group',
          lines: [
            'Your dorm floor, club, team or class',
            'Your workplace or volunteer crew',
            'Your family, faith group or neighborhood',
            'Small and real beats big and vague',
          ],
        },
      },
      {
        check: {
          ask: 'Which project group is the best choice?',
          replies: [
            'Everyone in the United States',
            'The 30 people on my soccer club’s roster',
            'People who might need help someday',
            'All college students',
          ],
          right: 1,
          why: 'A small group you can actually reach lets you tailor the guide, test it and hand it over. The others are too broad to finish or check.',
        },
      },
      { say: 'Then the need, from the people themselves. Ask two or three members one question: where would you look if you or a friend were struggling?' },
      { say: 'You are asking where they would look, not about their private struggles. Keep it general, and never press anyone to share.' },
      {
        say: 'Now the sections. A good guide runs from most urgent to least, so a frightened reader finds the top first.',
        board: {
          title: 'The sections of the guide',
          lines: [
            'Right now: 911 for danger to life; 988 call or text',
            'Talk to someone soon: campus or community counseling',
            'Everyday support: warmlines, peer groups, apps',
            'Basics: 211 for food, housing, bills',
            'Specific groups your members belong to',
          ],
        },
      },
      { say: 'For counseling, list your campus center or your county’s community mental health center. FindTreatment.gov, from SAMHSA, finds U.S. providers.' },
      { say: 'For substance use, SAMHSA’s National Helpline is 1-800-662-4357, free and open every day. Include it if your group would use it.' },
      {
        say: 'Lay the plan out as a logic model, the one from lesson 4. It keeps the project small enough to finish.',
        board: {
          title: 'Your project logic model',
          lines: [
            'Need: what your members said they lack',
            'Activity: a one-page guide, checked and shared',
            'Output: copies shared, people who saw it',
            'Outcome: members can find help in 10 seconds',
          ],
        },
      },
      {
        lab: {
          title: 'Scoping the guide at the survey wall',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned up three students’ first plans. Pick the one that will get finished.',
          steps: [
            {
              do: 'Read plan A',
              see: 'Plan A: a 20-page website listing every therapist in the state, for anyone. No group named, no date.',
            },
            {
              do: 'Read plan B',
              see: 'Plan B: a one-page guide for a 40-person dorm floor, eight entries, checked by phone, shared by the RA by November 30.',
            },
            {
              do: 'Choose',
              ask: 'Which plan is ready to start?',
              replies: ['Plan B', 'Plan A', 'Neither'],
              right: 0,
              why: 'Plan B names a group, a size, a way to check and a date. Plan A cannot be finished, kept accurate or tested in four weeks.',
            },
            {
              do: 'Find what B still lacks',
              ask: 'What should Plan B add?',
              replies: [
                'How it will know the guide works, like a 10-second find test',
                'A longer list of therapists',
                'A logo',
              ],
              right: 0,
              why: 'Every program needs a measure. A quick test of whether people can find help fast is a real outcome you can check in lesson 15.',
            },
          ],
          record: 'In your own words: why is a small, finished guide worth more than a big, unfinished one?',
          after: 'Small, named, dated and measurable. That is a plan you will actually finish.',
        },
      },
      { say: 'A common mistake is copying a national list. Your group needs local numbers, real hours and who is eligible. That is your guide’s value.' },
      {
        check: {
          ask: 'Which belongs at the top of the guide?',
          replies: [
            'A list of meditation apps',
            'What to do in an emergency: 911, and 988 by call or text',
            'Campus club meeting times',
            'A long article on stress',
          ],
          right: 1,
          why: 'A person in crisis reads the top first. Urgent help goes first; everyday supports come after.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan. Start five lines with `Group:`, `Need:`, `Sections:`, `Measure:` and `Done by:` (a date).',
          starter: 'Group: \nNeed: \nSections: \nMeasure: \nDone by: ',
          tests: [
            { name: 'A Group line', uses: '^\\s*Group:[ \\t]*\\S', flags: 'im' },
            { name: 'A Need line', uses: '^\\s*Need:[ \\t]*\\S', flags: 'im' },
            { name: 'A Sections line that includes 988', uses: '^\\s*Sections:[^\\n]*988', flags: 'im' },
            { name: 'A Measure line', uses: '^\\s*Measure:[^\\n]*(test|second|survey|ask|count|find|number)', flags: 'im' },
            { name: 'A Done by line with a date', uses: '^\\s*Done by:[^\\n]*(\\d|january|february|march|april|may|june|july|august|september|october|november|december)', flags: 'im' },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Group: who, and how many. Need: what two or three members told you they lack.',
            'Sections: emergency (911, 988), counseling, everyday support, basics (211). Measure: a 10-second find test with three people. Done by: a date four weeks away.',
          ],
          solution: 'Group: The 30 members of my soccer club.\nNeed: Three teammates said they would not know where to call if a friend was struggling, besides 911.\nSections: Emergency (911, 988 call or text), campus counseling, a local warmline, peer support, and 211 for basics.\nMeasure: Three teammates each find the right number in 10 seconds or less, and I count how many get it.\nDone by: December 20.',
          review: 'A good plan names a small real group, a need heard from members, sections in order of urgency with 988 at the top, a measure that tests real use, and a date.',
          after: 'That is a plan. Your homework is to show it to one member and start the list.',
        },
      },
      {
        note: {
          prompt: 'Write the names of two people in your group you will ask about the need this week.',
          example: 'Jordan, our captain, and Lee, who is new this season.',
        },
      },
    ],
    recap: [
      'Your project: a one-page mental health resource guide for a small, real group you belong to.',
      'Learn the need from members. Order the guide by urgency: 911 and 988 first, then counseling, support and basics.',
      'Plan it as a logic model with a measure, such as a 10-second find test, and a finish date.',
    ],
    words: [
      { term: 'resource guide', means: 'a short list of where to get help, with how to reach each service' },
      { term: 'scope', means: 'how big a project is: who it serves and what it includes' },
      { term: 'SAMHSA', means: 'the U.S. Substance Abuse and Mental Health Services Administration, a federal agency' },
      { term: 'FindTreatment.gov', means: 'SAMHSA’s site for finding U.S. mental health and substance use treatment' },
    ],
    homework: {
      deed: 'Write your resource guide plan and ask two members what they need',
      how: 'Choose your group. Ask two or three members, in person or by message, where they would look for help if they or a friend were struggling, and what would make that easier. Then write your five-line plan (Group, Need, Sections, Measure, Done by) in a document and save it as the first page of your project.',
      link: 'https://findtreatment.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'psy304-14',
    title: 'Project: gather, check and write the entries',
    minutes: 14,
    goals: [
      'Gather each resource from its official source and check it',
      'Write entries in plain, stigma-free language',
      'Lay out a one-page draft that a stressed reader can scan',
    ],
    steps: [
      {
        say: 'Today you build the guide. By the end of your homework you will have a full draft on one page.',
        board: {
          title: 'PSY 304 · Lesson 14: Make it',
          lines: [
            'Gather from official sources',
            'What every entry needs',
            'Plain, respectful words',
            'A page a stressed reader can scan',
          ],
        },
      },
      { say: 'Gather each resource from the service’s own website or by calling its main line. Old flyers and other people’s lists are often wrong.' },
      { say: 'Start with your plan’s sections and fill each one. Keep a simple sheet: name, source, date checked, notes. It saves time in lesson 15.' },
      {
        say: 'Every entry answers the same questions, in the same order, so a reader learns the pattern once.',
        board: {
          title: 'What every entry needs',
          lines: [
            'Name, and one line on what it is for',
            'How to reach it: phone, text, walk-in, website',
            'Hours, and the cost (free, sliding scale, insurance)',
            'Who can use it: students only? any age?',
            'Date you checked it',
          ],
        },
      },
      {
        say: 'Here is a worked entry for a campus counseling center, in that order.',
        board: {
          title: 'Worked entry',
          lines: [
            'Campus Counseling Center: talk to a counselor',
            'Call 555-0142 or walk in, Student Center room 210',
            'Mon–Fri 9–5; free for enrolled students',
            'After hours: call the same number for on-call help',
            'Checked December 2 by phone',
          ],
        },
      },
      { say: 'Check the after-hours line especially. Many centers have one, and people need it at night. Ask when you call, and write down what they say.' },
      { say: 'Never test-call 988 or 911. Confirm them from their official sites. Your calls are for checking local services’ hours and eligibility.' },
      {
        check: {
          ask: 'You find a peer support group on a flyer from 2022. What do you do before listing it?',
          replies: [
            'List it; a flyer is official',
            'Check its own website or call to confirm it still meets, and when',
            'Leave out the hours to be safe',
            'Copy it and add “may be closed”',
          ],
          right: 1,
          why: 'Groups move, close and change times. Confirming with the source and writing the date checked is what makes your guide trustworthy.',
        },
      },
      {
        say: 'Words matter. Language that blames or labels keeps people from asking for help. Use the terms counselors use.',
        board: {
          title: 'Respectful, stigma-free words',
          lines: [
            '“died by suicide,” not “committed suicide”',
            '“a person with depression,” not “a depressive”',
            '“struggling,” not “crazy” or “psycho”',
            '“getting help is a strength” beats “if you’re weak”',
          ],
        },
      },
      { say: 'Keep sentences short. Health writers aim for about a 6th to 8th grade reading level, so a stressed reader can follow it.' },
      { say: 'Write as you would talk to a friend: “Call or text 988 any time” beats “Individuals experiencing distress may access services.”' },
      {
        lab: {
          title: 'Fixing Priyanka’s draft entries',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka’s first draft has three entries with problems. Find each one.',
          steps: [
            {
              do: 'Read entry one',
              ask: '“Helpline for people who are crazy with stress. Call anytime.” What is wrong?',
              replies: [
                'A stigmatizing word, and no number or hours',
                'Nothing; it is friendly',
                'It is too short to print',
              ],
              right: 0,
              why: '“Crazy” can keep people away, and “call anytime” with no number is useless. Every entry needs a way to reach it.',
            },
            {
              do: 'Read entry two',
              ask: '“County clinic, 555-0188.” What is missing?',
              replies: [
                'Hours, cost, who can use it, and the date checked',
                'A photo of the clinic',
                'Nothing at all',
              ],
              right: 0,
              why: 'A reader needs to know if it is open, if it costs money and if they qualify before they call. The checked date shows it is current.',
            },
            {
              do: 'Read entry three',
              see: '“988 Suicide & Crisis Lifeline. Call or text 988, or chat at 988lifeline.org. Free, 24/7, for anyone in emotional distress. Checked on 988lifeline.org, Dec. 2.” Priyanka smiles. That one is right.',
            },
          ],
          record: 'In your own words: what makes an entry trustworthy to someone reading it at 2 a.m.?',
          after: 'Reachable, current and kind. Those three tests catch most bad entries.',
        },
      },
      {
        say: 'Then the layout. Use a free tool you already have: Google Docs, Word or Canva. One page, big headings, plenty of white space.',
        board: {
          title: 'Layout for a stressed reader',
          lines: [
            'Emergency box at the top, in bold',
            'Headings by need: “Talk to someone,” “Basics”',
            'At least 12-point type; high contrast',
            'Footer: “Not medical advice. Updated: date.”',
          ],
        },
      },
      { say: 'Mistakes to catch now: too many entries, numbers in tiny type, and links nobody can type from paper. Six to ten entries is plenty.' },
      {
        check: {
          ask: 'Your guide has 23 entries on two pages. What is the best fix?',
          replies: [
            'Shrink the font to fit one page',
            'Keep the 6 to 10 your members most need, and link a longer list',
            'Add a third page',
            'Remove the emergency box to save space',
          ],
          right: 1,
          why: 'A short guide gets read. Pick what your members said they need, and point to a fuller source such as 211 for the rest.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write two entries',
          kind: 'write',
          prompt: 'Write two guide entries, each as one short paragraph: one for 988, and one for a local service (a real one, or this one: Riverside Warmline, 555-0167, 4 p.m. to midnight daily, free, any adult). Each needs how to reach it, hours, cost and a checked date.',
          starter: '988: call if you are crazy.',
          tests: [
            { name: 'An entry for 988 with call or text', uses: '988[^\\n]*(call|text)', flags: 'i' },
            { name: 'Gives hours (24/7 or times)', count: '24/7|24 hours|\\d\\s*(a\\.?m|p\\.?m)|midnight', min: 2, flags: 'i' },
            { name: 'Gives the cost', uses: 'free|no cost|sliding', flags: 'i' },
            { name: 'Gives a checked date twice', count: 'checked', min: 2, flags: 'i' },
            { name: 'No stigmatizing words', lacks: 'crazy|psycho|insane|committed suicide|nuts', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '35 to 120 words', words: [35, 120] },
          ],
          hints: [
            'Entry one: “988 Suicide & Crisis Lifeline: call or text 988, or chat at 988lifeline.org. Free, 24/7.” Then a checked date.',
            'Leave a blank line, then the warmline: name, what it is for, number, 4 p.m. to midnight daily, free, any adult, checked date.',
          ],
          solution: '988 Suicide & Crisis Lifeline: for anyone in emotional distress or crisis. Call or text 988, or chat at 988lifeline.org. Free and open 24/7. Checked on 988lifeline.org, December 2.\n\nRiverside Warmline: a peer to talk to when you are struggling but not in crisis. Call 555-0167, 4 p.m. to midnight every day. Free for any adult. Checked by phone, December 3.',
          review: 'Good entries follow the same order, say how to reach the service, give hours, cost and eligibility, carry a checked date and use respectful words.',
          after: 'Two clean entries. The rest of the guide is the same pattern, repeated.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why every entry carries the date you checked it.',
          look: ['change', 'current', 'trust', 'hours', 'update'],
          model: 'Services change hours, numbers and rules all the time. A checked date tells the reader how current it is, builds trust, and tells me when it is time to update.',
        },
      },
    ],
    recap: [
      'Gather each resource from its own site or main line, never from an old list. Never test-call 988 or 911.',
      'Every entry: name and purpose, how to reach it, hours, cost, who can use it, and the date checked.',
      'Use respectful, stigma-free words at about a 6th to 8th grade reading level.',
      'One page: emergency box on top, headings by need, readable type, a “not medical advice” line and an updated date.',
    ],
    words: [
      { term: 'warmline', means: 'a peer-run line for people who are struggling but not in crisis' },
      { term: 'stigma', means: 'shame or negative labels attached to a condition, which keep people from seeking help' },
      { term: 'eligibility', means: 'who is allowed to use a service' },
      { term: 'sliding scale', means: 'fees that go down for people with lower income' },
      { term: 'reading level', means: 'roughly what school grade a reader needs to follow a text easily' },
    ],
    homework: {
      deed: 'Draft your one-page resource guide with 6 to 10 checked entries',
      how: 'Using your plan, gather 6 to 10 resources for your group from their official websites or main phone lines (not 988 or 911 by phone). Write each entry in the same order with a checked date. Lay it out on one page in Google Docs, Word or Canva, with the emergency box on top and a footer that says it is not medical advice. Save the draft.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'psy304-15',
    title: 'Project: test and improve the guide',
    minutes: 14,
    goals: [
      'Run a 10-second find test with real members of your group',
      'Check the guide’s accuracy, reading level and words',
      'Turn the results into a short list of fixes',
    ],
    steps: [
      {
        say: 'Your draft exists. Today you find out if it works, the way a program coordinator would: by measuring, not by hoping.',
        board: {
          title: 'PSY 304 · Lesson 15: Test and improve',
          lines: [
            'The 10-second find test',
            'An accuracy check, entry by entry',
            'Reading level and words',
            'From results to fixes',
          ],
        },
      },
      { say: 'Remember your measure from lesson 13. Now you run it with three to five members who have not seen the guide.' },
      { say: 'Usability researchers find that a handful of testers uncovers most of a design’s big problems. You do not need fifty.' },
      {
        say: 'The test is simple. Give them the page, read a scenario aloud, and time how long they take to point to the right entry.',
        board: {
          title: 'The 10-second find test',
          lines: [
            '“Your friend texts that she wants to die. What now?”',
            '“You need to talk to someone this week.” Where?',
            '“Your roommate can’t pay for food.” Where?',
            'Time each answer; note where they hesitate',
            'Ask: “What was confusing?” Then stay quiet.',
          ],
        },
      },
      { say: 'Do not help them during the test. If you point, you are testing yourself, not the page. Write down every pause and wrong turn.' },
      { say: 'Tell testers the scenarios are made up and nobody is being asked about their own life. That keeps the test comfortable and fair.' },
      {
        check: {
          ask: 'A tester looks for a counselor and stops at the warmline. What does that tell you?',
          replies: [
            'The tester was careless',
            'The headings or order may be unclear; check that section',
            'Warmlines should be removed',
            'Nothing; one tester does not count',
          ],
          right: 1,
          why: 'In user testing, a wrong turn points to the design, not the person. Clearer headings often fix it.',
        },
      },
      {
        say: 'Next, accuracy. Go down the page and check every number, hour and link against its source again.',
        board: {
          title: 'Accuracy check',
          lines: [
            'Type every link; does it open the right page?',
            'Each number: still right? (official site or main line)',
            'Hours and eligibility unchanged?',
            'Update the checked date on each entry',
          ],
        },
      },
      {
        solve: {
          title: 'How accurate was the draft?',
          prompt: 'Your draft has 8 entries. When you recheck, 2 have a wrong hour or link. What percent of entries were fully correct?',
          answer: 75,
          unit: 'percent',
          hints: [
            'How many were correct? 8 minus 2.',
            '6 of 8 = 6 ÷ 8, then times 100.',
          ],
          solution: '8 − 2 = 6 correct. 6 ÷ 8 = 0.75, so 75 percent. Fix the other two before it goes out; the goal is 100.',
          after: '75 percent. A guide with a wrong number can cost someone the nerve to call again, so fix both.',
        },
      },
      {
        say: 'Then the words. Paste the text into a free readability checker, such as the Hemingway app or Word’s readability statistics.',
        board: {
          title: 'Reading level and words',
          lines: [
            'Aim for grade 8 or lower',
            'Shorten long sentences; cut jargon',
            'Search the page for stigmatizing words',
            'Read it aloud: does it sound kind?',
          ],
        },
      },
      { say: 'Accessibility counts too. Check contrast, type size, and that a screen reader can read it if you share it as a file, not a photo.' },
      { say: 'Mistakes to catch: testing only with friends who already know the answers, fixing everything at once, and not retesting.' },
      {
        check: {
          ask: 'The readability checker says your guide reads at grade 12. What is the best fix?',
          replies: [
            'Leave it; adults can read',
            'Shorten long sentences and swap jargon for everyday words',
            'Make the font smaller so it fits',
            'Delete the emergency box',
          ],
          right: 1,
          why: 'Short sentences and plain words bring the level down. A stressed reader at 2 a.m. reads worse than usual, so aim for grade 8 or lower.',
        },
      },
      {
        lab: {
          title: 'Reading Priyanka’s test results',
          at: 1,
          intro: 'Come to the survey wall. Priyanka tested her guide with five dorm residents. Decide what to fix first.',
          steps: [
            {
              do: 'Read the times',
              see: 'Emergency scenario: all five found 988 in under 5 seconds. Counseling scenario: three found it, two stopped at “Peer support.” Food scenario: one found 211; four searched the whole page.',
            },
            {
              do: 'Pick the first fix',
              ask: 'Which section most needs work?',
              replies: [
                'Basics: four of five could not find 211',
                'Emergency: it already works',
                'None: three of five is fine everywhere',
              ],
              right: 0,
              why: 'Fix the worst result first. Four of five missing 211 means the heading does not say what it covers.',
            },
            {
              do: 'Choose the change',
              ask: 'What change will most likely fix it?',
              replies: [
                'Rename “Basics” to “Food, housing and bills: call or text 211”',
                'Make the whole page bigger',
                'Add more entries to Basics',
              ],
              right: 0,
              why: 'Headings should use the reader’s words for the need. People look for “food,” not “basics.”',
            },
            {
              do: 'Plan the retest',
              see: 'Priyanka retests with two new residents. Both find 211 in 6 seconds. She writes the before and after in her project log.',
            },
          ],
          record: 'In your own words: why retest after a fix instead of assuming it worked?',
          after: 'Test, fix the worst, retest. That loop is how real programs and products get better.',
        },
      },
      { say: 'Keep a short project log: what you tested, what you found, what you changed, and the result of the retest. It becomes your evidence in lesson 16.' },
      { say: 'Fix in order of harm: a wrong crisis number first, then anything people could not find, then wording and looks.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Your test report and fix list',
          kind: 'write',
          prompt: 'Write a short test report: how many people you tested, a result with a number for at least two scenarios, the accuracy check result, and at least two fixes. Use a line starting `Fix:` for each fix.',
          starter: 'It went well. People liked it.',
          tests: [
            { name: 'Says how many people tested it', uses: '\\b(\\d|three|four|five|two)\\b[^\\n]*(people|members|testers|teammates|residents|friends)', flags: 'i' },
            { name: 'Gives times or counts', count: '\\d+ (seconds?|of \\d+)', min: 2, flags: 'i' },
            { name: 'Reports the accuracy check', uses: 'accura|correct|wrong|outdated|checked', flags: 'i' },
            { name: 'At least two Fix lines', count: '^\\s*Fix:[ \\t]*\\S', min: 2, flags: 'im' },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Start: “I tested the guide with four teammates.” Then each scenario: how many found it, in how many seconds.',
            'Then the accuracy check (for example, 6 of 8 entries correct). Then two lines starting “Fix:”.',
          ],
          solution: 'I tested the guide with four teammates. All 4 of 4 found 988 in under 5 seconds. For counseling, 2 of 4 found it, and two stopped at peer support. The accuracy check found 6 of 8 entries fully correct; one link was broken and one clinic changed its hours.\nFix: Rename “Support” to “Talk to a counselor this week.”\nFix: Correct the clinic hours and the broken link, and update the checked dates.\nFix: Retest with two new teammates.',
          review: 'A good report gives numbers, not feelings: how many tested, results per scenario, the accuracy check, and specific fixes tied to what was found.',
          after: 'Numbers and fixes, not “people liked it.” That is evidence.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the tester’s mistakes are information about the guide, not about the tester.',
          look: ['design', 'heading', 'reader', 'fix', 'clear'],
          model: 'The guide is for readers who are stressed and in a hurry. If a tester goes the wrong way, a real reader likely would too, so it shows a heading or order that needs fixing.',
        },
      },
    ],
    recap: [
      'Test with three to five members who have not seen the guide: read a scenario, time the find, do not help.',
      'Recheck every number, hour and link against its source, and update the checked dates. Aim for 100 percent.',
      'Check reading level (grade 8 or lower), stigma-free words, contrast and type size.',
      'Fix the worst result first, retest, and keep a project log of what you found and changed.',
    ],
    words: [
      { term: 'user testing', means: 'watching real people use something to find where it confuses them' },
      { term: 'find test', means: 'timing how long a person takes to find the right answer on a page' },
      { term: 'readability', means: 'how easy a text is to read, often given as a school grade level' },
      { term: 'accessibility', means: 'making something usable by people with disabilities, such as low vision' },
      { term: 'project log', means: 'a dated record of what you tested, found and changed' },
    ],
    homework: {
      deed: 'Test your guide with three members, recheck every entry, and revise',
      how: 'Run the 10-second find test with three to five members of your group who have not seen the guide, using three scenarios. Time each answer and do not help. Recheck every number, hour and link against its official source and update the dates. Run the text through a readability checker. Write a short test report with your numbers and fixes, make the fixes, and save version 2.',
      link: 'https://hemingwayapp.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'psy304-16',
    title: 'Project: share it, and what comes next',
    minutes: 13,
    goals: [
      'Finish the guide and share it with your group the right way',
      'Describe the project on a résumé and in an interview',
      'Name the next steps toward work in counseling or community psychology',
    ],
    steps: [
      {
        say: 'The last lesson. Today your guide goes out into the world, and you learn to tell people what you did.',
        board: {
          title: 'PSY 304 · Lesson 16: Share it',
          lines: [
            'The final check',
            'Sharing it the right way',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Before it goes out, one last pass.',
        board: {
          title: 'The final check',
          lines: [
            'Emergency box on top: 911 and 988',
            'Every entry: reach, hours, cost, who, date',
            'Footer: “Not medical advice. Updated: date.”',
            'A review date: check again in six months',
            'Your name or contact for corrections',
          ],
        },
      },
      { say: 'A guide is only as good as its last check. Put a reminder in your calendar for the review date now, before you forget.' },
      {
        say: 'Share it through the person who leads your group, with their okay. They know how members like to get things.',
        board: {
          title: 'Sharing it the right way',
          lines: [
            'Ask the leader first: captain, RA, manager, pastor',
            'Share as a PDF and a printed copy',
            'Post where people already look: group chat, a board',
            'Short message: what it is, why, where to find it',
          ],
        },
      },
      { say: 'Do not share it by singling anyone out. Send it to everyone. A guide aimed at one person can feel like a label.' },
      { say: 'Offer to update it, and say how people can send you a correction. A guide the group helps keep current lasts longer.' },
      {
        check: {
          ask: 'Which is the best way to share the guide with your club?',
          replies: [
            'Send it privately to the teammate who seems sad',
            'With the captain’s okay, post it in the team chat for everyone',
            'Tape it to someone’s locker',
            'Keep it until someone asks',
          ],
          right: 1,
          why: 'Sharing with everyone, through the leader, makes it normal to use. Singling someone out can feel like a judgment.',
        },
      },
      { say: 'Now make the work count for you. Employers and graduate programs value proof that you can plan, check and finish real work.' },
      {
        say: 'A strong résumé line starts with a verb and has a number. Then tell the story in interviews with STAR.',
        board: {
          title: 'Telling it',
          lines: [
            'Résumé: verb + what + for whom + a number',
            '“Built a one-page mental health resource guide…”',
            'STAR: Situation, Task, Action, Result',
            'Bring the guide and your test results as proof',
          ],
        },
      },
      { say: 'Be honest about what it was. It was a resource guide and a prevention project. It was not counseling, and you did not treat anyone.' },
      {
        lab: {
          title: 'Choosing the résumé line',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned up three résumé lines for her guide. Pick the strongest.',
          steps: [
            {
              do: 'Read the three lines',
              see: 'A: “Helped people with mental health.” B: “Counseled dorm residents in crisis.” C: “Built and user-tested a one-page mental health resource guide for 40 dorm residents; find time for food help fell from 20 to 6 seconds.”',
            },
            {
              do: 'Pick the best',
              ask: 'Which line should Priyanka use?',
              replies: ['C', 'A', 'B'],
              right: 0,
              why: 'C starts with verbs, names who it served, and gives a measured result. It is specific and true.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is wrong with line B?',
              replies: [
                'It claims counseling she did not do',
                'It is too short',
                'Nothing',
              ],
              right: 0,
              why: 'Counseling is a licensed practice. Claiming it is false and could mislead an employer. Describe exactly what you did.',
            },
          ],
          record: 'In your own words: write the first draft of your own résumé line.',
          after: 'Specific, measured and honest. That line opens interviews.',
        },
      },
      {
        say: 'And what next? Here are real paths, from free to graduate school. Requirements differ by state, so check yours.',
        board: {
          title: 'What to learn next',
          lines: [
            'Short trainings: QPR; Mental Health First Aid',
            'Volunteer: a crisis center or warmline (they train you)',
            'Jobs: case manager, peer specialist, health worker',
            'Licensed: LPC, LMFT, LCSW (master’s and supervision)',
            'Psychologist: a doctorate (PhD or PsyD) and license',
          ],
        },
      },
      { say: 'Counselor licenses in the U.S. need a master’s degree, an exam and usually two or more years of supervised hours. Check your state’s board.' },
      {
        check: {
          ask: 'Which path lets you practice as a licensed professional counselor in the U.S.?',
          replies: [
            'A one-day training certificate',
            'A bachelor’s degree in psychology alone',
            'A master’s degree, supervised hours and a state license',
            'Volunteering at a crisis line for a year',
          ],
          right: 2,
          why: 'Licensure needs a graduate degree, supervised practice and a state exam and license. Trainings and volunteering are good first steps, not licenses.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your résumé line and STAR story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, starting with a verb and including a number. Then, in a new paragraph, a short STAR answer with lines starting `Situation:`, `Task:`, `Action:` and `Result:`.',
          starter: 'I counseled my friends.',
          tests: [
            { name: 'The first line starts with a verb in the past tense', uses: '^\\s*(Built|Created|Designed|Made|Wrote|Developed|Researched|Produced|Planned|Led)\\b', flags: 'i' },
            { name: 'The résumé line has a number', uses: '^[^\\n]*\\d', flags: '' },
            { name: 'A Situation line', uses: '^\\s*Situation:[ \\t]*\\S', flags: 'im' },
            { name: 'A Task line', uses: '^\\s*Task:[ \\t]*\\S', flags: 'im' },
            { name: 'An Action line', uses: '^\\s*Action:[ \\t]*\\S', flags: 'im' },
            { name: 'A Result line with a number', uses: '^\\s*Result:[^\\n]*\\d', flags: 'im' },
            { name: 'Does not claim counseling or treatment', lacks: 'counseled|treated|therap(y|ized) (my|for)|diagnos', flags: 'i' },
            { name: '50 to 160 words', words: [50, 160] },
          ],
          hints: [
            'Résumé line: “Built and user-tested a one-page mental health resource guide for 30 soccer club members…” with a result.',
            'STAR: the gap members named, your goal, what you did (gathered, checked, tested), and the measured result.',
          ],
          solution: 'Built and user-tested a one-page mental health resource guide for 30 soccer club members; all testers found crisis help in under 5 seconds.\n\nSituation: Teammates told me they would not know where to turn if a friend was struggling.\nTask: Make a one-page guide they could use in a hurry.\nAction: I gathered 8 local resources from official sources, checked each by phone or website, and tested the page with 4 teammates.\nResult: After fixing two headings, 4 of 4 testers found every service in under 10 seconds, and the captain posted it in the team chat.',
          review: 'A good answer starts with a strong verb, gives numbers, describes exactly what was done without claiming counseling, and tells a clear STAR story with a measured result.',
          after: 'That is a project you can name with pride in any interview.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how this guide is an example of prevention, and which level of prevention it is.',
          look: ['prevention', 'primary', 'secondary', 'early', 'find help'],
          model: 'It goes to everyone in the group, so it is universal. Its main job is helping people find help early, when a problem is starting, so it works mostly as secondary prevention.',
        },
      },
      { say: 'You started this class with a reflection. You end it with something your community can use. Thank you for the work. Go share it.' },
    ],
    recap: [
      'Do a final check, add a review date, and share the guide with everyone through the group’s leader.',
      'Résumé: a verb, what, for whom and a number. Interview: a STAR story. Be honest: it was a guide, not counseling.',
      'Next steps: QPR or Mental Health First Aid, volunteering at a crisis center, and graduate training for licensure.',
    ],
    words: [
      { term: 'review date', means: 'the date set to check a resource again so it stays accurate' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'LPC', means: 'licensed professional counselor; the title varies by state (LMHC in some)' },
      { term: 'LCSW', means: 'licensed clinical social worker, a license requiring a master’s in social work' },
      { term: 'Mental Health First Aid', means: 'a course that teaches the public to help someone with a mental health problem or crisis' },
    ],
    homework: {
      deed: 'Share your finished guide with your group and add it to your portfolio',
      how: 'Make the final check and add a review date six months out to your calendar. Ask your group’s leader for the okay, then share the guide with everyone as a PDF and a printed copy. Save the guide, your plan, your test report and your résumé line in one folder. Add the résumé line to your résumé and practice your STAR story aloud once.',
      link: 'https://www.mentalhealthfirstaid.org',
    },
  },

];

export const EXAM = [
  {
    ask: 'A friend says, “I’m so behind on everything.” Which reply is an open question?',
    replies: [
      'Are you overwhelmed?',
      'Have you made a to-do list?',
      'What has been the hardest part?',
      'Did you start too late?',
    ],
    right: 2,
    why: 'It starts with “what” and invites a story. The others are closed questions, or hint at advice or blame.',
  },
  {
    ask: 'A client says, “My brother never calls, and I’m tired of always being the one to reach out.” Which is the best reflection?',
    replies: [
      'It sounds like you feel unappreciated, and you wish he would reach out too.',
      'You should stop calling him.',
      'Why do you keep calling?',
      'At least you have a brother.',
    ],
    right: 0,
    why: 'It names the feeling and the content without advice, judgment or a silver lining. It leaves the next step to the client.',
  },
  {
    ask: 'Which set names the core qualities of a helper in Carl Rogers’s approach?',
    replies: [
      'Authority, advice and diagnosis',
      'Speed, humor and objectivity',
      'Distance, silence and neutrality',
      'Empathy, unconditional positive regard and genuineness',
    ],
    right: 3,
    why: 'Rogers named empathy, unconditional positive regard (respect without judging) and genuineness. Research finds the resulting relationship predicts outcomes.',
  },
  {
    ask: 'In a thought record, what does the “balanced thought” line add?',
    replies: [
      'A more cheerful thought with no regard for facts',
      'A view that weighs the evidence and other explanations',
      'A list of the therapist’s opinions',
      'A rating of how bad the day was',
    ],
    right: 1,
    why: 'The aim is a view the evidence supports, not forced optimism. It weighs other explanations and past experience.',
  },
  {
    ask: 'A therapist asks, “Does this fear remind you of other times in your life when you felt not good enough?” Which approach is that?',
    replies: ['Cognitive-behavioral', 'Person-centered', 'Psychodynamic', 'Motivational interviewing'],
    right: 2,
    why: 'Linking a present feeling to older patterns is the psychodynamic way. CBT would test the thought, and person-centered would reflect the feeling.',
  },
  {
    ask: 'What does the research say about different kinds of therapy?',
    replies: [
      'They help on average, and common factors like the relationship matter a great deal',
      'Only one kind works, so the rest are a waste',
      'Therapy helps no more than doing nothing',
      'The therapist’s method matters and the relationship does not',
    ],
    right: 0,
    why: 'Therapy helps on average. The alliance, empathy, hope and a shared plan matter across methods, though some methods suit specific problems best.',
  },
  {
    ask: 'A client tells her counselor she plans to seriously hurt a named coworker tomorrow. What is the counselor’s best step?',
    replies: [
      'Keep it private, because confidentiality is absolute',
      'Wait and see if she brings it up next week',
      'Tell the coworker’s boss at once, then no one else',
      'Act to protect: consult a supervisor and notify as the state’s law requires',
    ],
    right: 3,
    why: 'Serious danger to an identifiable person is a standard limit on confidentiality. Act promptly, with supervision, and follow the state’s rules.',
  },
  {
    ask: 'A client offers to hire the counselor to design his company’s website. What is the right response?',
    replies: [
      'Accept: it is just a small job',
      'Decline politely: a business relationship is a dual relationship that blurs the helping role',
      'Accept only if he pays in advance',
      'Accept, but keep it secret from the clinic',
    ],
    right: 1,
    why: 'A business deal with a client creates a dual relationship, which can compromise judgment and the client’s trust. A kind, clear refusal protects both.',
  },
  {
    ask: 'A college screens all first-years for depression so that those with symptoms can be offered help early. At which level of prevention is that?',
    replies: ['Primary', 'Tertiary', 'Secondary', 'None: screening is not prevention'],
    right: 2,
    why: 'Finding a problem early so it can be treated quickly is secondary prevention. Primary acts before it starts, and tertiary lessens lasting harm.',
  },
  {
    ask: 'A program says, “120 students came to our workshops, so it was a success.” What is the best reply?',
    replies: [
      'That is an output; we need to know what changed for the students',
      'That is an outcome, so the case is closed',
      'Attendance is meaningless and should be ignored',
      'Workshops cannot be measured',
    ],
    right: 0,
    why: 'Attendance counts reach, an output. An outcome would be a change, such as less loneliness or more help-seeking, measured before and after.',
  },
  {
    ask: 'A client says, “I want to go back to school, but I’m scared I’m too old.” Which reply is a double-sided reflection?',
    replies: [
      'You’re never too old to learn.',
      'You want to go back, and you worry about your age.',
      'Why do you think you’re too old?',
      'You should look at online programs.',
    ],
    right: 1,
    why: 'It holds both sides joined by “and,” with no advice or reassurance. The others reassure, ask “why” or advise.',
  },
  {
    ask: 'In Clara Hill’s helping skills model, which stage should take most of the time?',
    replies: ['Action', 'Insight', 'Advice', 'Exploration'],
    right: 3,
    why: 'Exploration, hearing the story, comes first and takes most of the time. Jumping to action too early makes advice land badly.',
  },
  {
    ask: '“I made one mistake at work, so I always mess everything up.” Which thinking trap is this?',
    replies: ['Overgeneralizing', 'Mind reading', 'Should statement', 'Catastrophizing'],
    right: 0,
    why: 'One event is turned into “always” and “everything.” A Socratic question would ask for times things went well.',
  },
  {
    ask: 'A current client sends her counselor a friend request on social media. What is the sound response?',
    replies: [
      'Accept, but never comment',
      'Accept, since refusing is rude',
      'Decline, and kindly explain the social media policy in session',
      'Block her without a word',
    ],
    right: 2,
    why: 'A personal online tie is a dual relationship. Declining and explaining the policy keeps the boundary and the trust.',
  },
  {
    ask: 'A crisis line caller says he “can’t take it anymore.” What does research say about asking him directly about suicide?',
    replies: [
      'It plants the idea, so hint instead',
      'Only a psychiatrist may ask',
      'It should wait until the third call',
      'Asking directly does not plant the idea and often brings relief',
    ],
    right: 3,
    why: 'Reviews find asking does not increase suicidal thinking. A plain, calm question gets an honest answer and opens the way to a plan.',
  },
  {
    ask: 'A new client’s PHQ-9 total is 6, but item 9 is marked 1. What should the intake worker do?',
    replies: [
      'File it: a 6 is only mild',
      'Tell the on-duty clinician the same day, before the client leaves',
      'Ask the client to explain the answer at the desk',
      'Change the answer to 0 if the client looks fine',
    ],
    right: 1,
    why: 'Any answer above 0 on item 9 goes to a clinician the same day, whatever the total. Asking about it is the clinician’s job.',
  },
  {
    ask: 'Which is a warm referral?',
    replies: [
      'Calling the food bank together, introducing the client by name, and following up later',
      'Handing over a list of phone numbers',
      'Telling the client to search online',
      'Mailing a brochure a month later',
    ],
    right: 0,
    why: 'A warm referral connects the person directly and follows up. Fewer people get lost between services than with a cold handoff.',
  },
  {
    ask: 'After a training, the share of students who can name three warning signs went from 30% to 75%. How should the report say it?',
    replies: [
      'It rose 75 percent',
      'It rose 30 percent',
      'It rose 45 percentage points',
      'It proves suicides were prevented',
    ],
    right: 2,
    why: 'Subtracting two percents gives percentage points: 75 − 30 = 45. A knowledge gain alone cannot show deaths were prevented.',
  },
  {
    ask: 'Two of five testers could not find the counseling entry in your resource guide. What does that most likely mean?',
    replies: [
      'Those testers were careless',
      'The heading or order needs fixing, then a retest',
      'Counseling should be dropped from the guide',
      'Two of five is fine, so change nothing',
    ],
    right: 1,
    why: 'In user testing a wrong turn points to the design. Fix the heading in the reader’s words, then retest to see if it worked.',
  },
  {
    ask: 'Which résumé line honestly describes the resource guide project?',
    replies: [
      'Counseled 30 teammates through mental health crises',
      'Diagnosed anxiety in my soccer club',
      'Provided therapy to dorm residents',
      'Built and tested a one-page mental health resource guide for 30 club members',
    ],
    right: 3,
    why: 'It names exactly what was done, for whom, with a number. Counseling, diagnosis and therapy are licensed work the project did not include.',
  },
];
