// SMB 301 — Digital Content & Sports Media. Professor Gina Mirabelli, the Press Box (the
// Clubhouse, Laurelcrest). Media rights (who pays for the broadcast), short video, podcasts and
// social, audience data and growth, and building a personal brand ethically. Its stations:
// 0 the demonstration table, 1 the broadcast desk, 2 the stats board. The people: Leroy, the
// sound engineer, and Hana, the stats intern. SMB 201 taught the writing and ethics of sports
// reporting; SMB 202 the voice and the truck. Here: the business and the craft of content now.
// The statistics of samples and models are the SA classes'; this class reads simple audience
// numbers only.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'smb301-1',
    title: 'Media rights: who pays for the broadcast',
    minutes: 13,
    goals: [
      'Explain what a media right is and who buys it',
      'Follow how rights money reaches a league and its teams',
      'Work out a team’s share of a national rights deal',
    ],
    steps: [
      {
        say: 'Welcome back, advanced class. Every game you have watched had a bill behind it. Today we follow the money, because it shapes everything you will make.',
        board: {
          title: 'SMB 301 · Lesson 1: Media rights',
          lines: [
            'A media right: permission to show the games',
            'Buyers: networks, cable, streamers, leagues themselves',
            'Money flows to the league, then to teams or schools',
            'Rights decide who can show what, and where',
          ],
        },
      },
      { say: 'Start simple. A game is a product that millions want to watch. A media right is the permission to show it, and someone has to pay for that permission.' },
      {
        say: 'Who buys the right? A network, a cable channel, a streaming company, or the league itself. They pay because fans bring advertisers and subscribers.',
        board: {
          title: 'The chain of money',
          lines: [
            'Fans watch → advertisers and subscribers pay the broadcaster',
            'Broadcaster pays the league a rights fee',
            'League shares it with teams (or conferences with schools)',
            'Teams pay players, coaches and stadiums',
          ],
        },
      },
      { say: 'Not every deal is with a network. College conferences sell rights for their member schools, and the money is then shared with those schools.' },
      { say: 'Live sport is special. People watch it as it happens, so they stay for the ads. That is why big leagues’ rights fees are among the largest in media.' },
      { say: 'A rights deal runs for years. A league may sell the same game to different buyers for different places, or for TV, radio and online separately.' },
      {
        say: 'Rights come in kinds. National rights cover the whole country. Local or regional rights cover a team’s home area. Practice varies by league.',
        board: {
          title: 'Kinds of rights',
          lines: [
            'National: one deal for the whole league',
            'Local or regional: a team’s home games in its area',
            'Streaming and digital: online, apps, clips',
            'Exclusive: only one buyer may show it',
          ],
        },
      },
      { say: 'In the U.S., national money is often shared among teams. Local money is often kept by each team, which is one reason some teams are richer.' },
      {
        check: {
          ask: 'A league sells national rights and splits the money equally. A team in a small city then earns what, compared with one in a big city?',
          replies: [
            'Nothing from national rights',
            'Twice as much as the big-city team',
            'The same national share, but less from local sources',
          ],
          right: 2,
          why: 'An equal split gives each team the same national share. Local money, sponsors and tickets are where big-market teams usually pull ahead.',
        },
      },
      {
        lab: {
          title: 'Follow the money of one game',
          at: 0,
          intro: 'Come to the demonstration table. Hana has put out cards for a single game, from fan to field. We will trace where one subscription dollar goes.',
          steps: [
            {
              do: 'Read the first card: a fan’s monthly bill',
              see: 'A fan pays a monthly fee for a streaming service. The service pays the league a rights fee to show games, then also pays for shows, servers and staff.',
            },
            {
              do: 'Trace the rights fee',
              ask: 'Where does the rights fee go next?',
              replies: [
                'Directly to the announcers',
                'Back to the fans as a refund',
                'To the league, which shares it with teams',
              ],
              right: 2,
              why: 'The league holds the rights and shares the money with its teams under its own rules. Teams then pay players, coaches and stadium costs.',
            },
            {
              do: 'Read the second card: a local game blacked out',
              see: 'A fan in the home city cannot stream a game that a local channel has the rights to. The local channel paid the team for exactly that, and it needs viewers to make it back.',
            },
            {
              do: 'Explain the blackout',
              ask: 'Why would a league or team restrict a game in its own market?',
              replies: [
                'Because it dislikes its local fans',
                'To protect the value of an exclusive deal with whoever paid for it',
                'Because the game is not good enough',
              ],
              right: 1,
              why: 'An exclusive right is only worth what the buyer paid if nobody else can show the same game. That is why restrictions exist, even if fans find them annoying.',
            },
          ],
          record: 'In your own words: why is an exclusive right worth more to a buyer?',
          after: 'Follow the money and the rules start to make sense, even the ones that annoy fans.',
        },
      },
      {
        say: 'The business is shifting. Many fans have dropped cable for streaming, and companies new to sport have bought games. Rights deals are being reshaped.',
        board: {
          title: 'A changing market',
          lines: [
            'Cable bundles paid for sports whether you watched or not',
            'Streamers now bid for games (some exclusive)',
            'Leagues also run their own streaming and social media',
            'More outlets: more choice, more places to find',
          ],
        },
      },
      { say: 'Teams and leagues now also run their own channels and apps. They can reach fans directly, without a network, but it costs money to build and run.' },
      { say: 'This matters to you because content is rights-bound. Game footage belongs to the rights holder. Do not post clips of games unless you know you may.' },
      { say: 'Highlights are a gray area. "Fair use" is a narrow legal idea that courts decide, not a permission slip. When in doubt, ask or use your own footage.' },
      {
        solve: {
          title: 'A team’s share',
          prompt: 'A league sells its national TV rights for $6.4 billion a year and shares the money equally among 32 teams. How many millions of dollars does each team get per year?',
          answer: 200,
          unit: 'million dollars',
          accept: ['$200 million', '200 million', '200,000,000'],
          hints: [
            '$6.4 billion is 6,400 million dollars.',
            'Divide 6,400 by 32 teams.',
          ],
          solution: '$6.4 billion = 6,400 million. 6,400 ÷ 32 = 200. Each team gets $200 million a year from the national deal.',
          after: 'Two hundred million each. And that was only the national money. Local deals and tickets come on top.',
        },
      },
      {
        check: {
          ask: 'You shot your own video of a college game from the stands. Is it safe to assume you may post any clip from the TV broadcast, too?',
          replies: [
            'Yes, since the game was public',
            'Yes, if you add a logo',
            'No. The broadcast belongs to the rights holder, so use your own footage or get permission',
          ],
          right: 2,
          why: 'Your own footage is yours, subject to venue rules. Broadcast footage belongs to whoever owns the rights, and a logo of yours does not change that.',
        },
      },
      {
        note: {
          prompt: 'Pick a league or team you follow. Find out where its games are shown this season and write down which companies show them.',
          example: 'The men’s basketball team: home games on a regional sports channel, some on a streaming app, a few on national TV.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A media right is permission to show the games. Networks, cable and streaming companies buy it, because live sport brings audiences and advertisers.',
      'The money runs from fans, advertisers and subscribers to the broadcaster, then to the league, then to teams or schools.',
      'Rights come as national, local and digital, and are often exclusive. How money is shared varies by league.',
      'Game footage belongs to the rights holder. Use your own footage, or ask, before posting clips.',
    ],
    words: [
      { term: 'media rights', means: 'the permission to show a league’s games, sold for a fee' },
      { term: 'exclusive', means: 'a right that only one buyer may use' },
      { term: 'rights fee', means: 'the money a broadcaster pays a league for its rights' },
      { term: 'blackout', means: 'a restriction on showing a game in a certain area or service' },
      { term: 'fair use', means: 'a narrow legal idea about using some copyrighted work without permission' },
    ],
    homework: {
      deed: 'Map where one team’s games are shown this season',
      how: 'Choose a team or league. Find every place its games appear (TV, cable, streaming, radio) from its website or a schedule. Make a one-page table: who shows what, and whether it is national or local. Add one line on how a fan who wanted every game would watch. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'smb301-2',
    title: 'Short video, podcasts and social',
    minutes: 13,
    goals: [
      'Hook a viewer in the first seconds of a short video',
      'Plan the shape of a podcast episode that people can finish',
      'Plan a week of content across formats on a realistic schedule',
    ],
    steps: [
      {
        say: 'Today is craft. The same game can be a ten-second clip, a forty-minute podcast and a post that starts an argument. Each one has its own rules.',
        board: {
          title: 'SMB 301 · Lesson 2: Formats',
          lines: [
            'Short video: a hook, one idea, captions',
            'Podcast: a clear topic, good sound, a steady schedule',
            'Social posts: a point, a picture, an invitation',
            'Plan a week, not just a post',
          ],
        },
      },
      { say: 'Begin with short video. The viewer decides in about a second or two whether to stay. Your first moment must show them why.' },
      {
        say: 'A short video has three parts: a hook, a payoff and a finish. Show the surprising thing first, then explain it, then end cleanly.',
        board: {
          title: 'A short video',
          lines: [
            'Hook: the most interesting moment, in the first 3 seconds',
            'Payoff: one idea, shown clearly',
            'Finish: a line or a question that ends it',
            'Vertical (9:16) and captioned for sound-off viewing',
          ],
        },
      },
      { say: 'Captions matter. Many people watch with the sound off, and captions also help anyone who cannot hear. Keep them accurate and easy to read.' },
      { say: 'One idea per video. If you have three things to say, make three videos. A short clip that does one thing well beats one that tries to do it all.' },
      {
        say: 'Now the podcast. It is a different relationship: people listen for twenty or forty minutes while they drive or train. They need a reason and a rhythm.',
        board: {
          title: 'A podcast episode',
          lines: [
            'A clear topic you can say in one sentence',
            'An opening that tells people why to stay',
            'One or two guests or voices; a plan for the questions',
            'Good sound, show notes and a regular release day',
          ],
        },
      },
      { say: 'Sound is the thing people forgive least. A great guest on a bad recording gets turned off. Leroy’s rule: a quiet room, a decent mic and headphones.' },
      {
        check: {
          ask: 'A video opens with two seconds of a logo, then a slow intro. What is the biggest problem for a short video?',
          replies: [
            'The hook comes too late, so viewers may leave before the point',
            'It is too colorful',
            'It has captions',
          ],
          right: 0,
          why: 'The first seconds decide whether a viewer stays. Put the most interesting moment first, and keep logos and intros short or out.',
        },
      },
      {
        check: {
          ask: 'You have a 40-minute podcast interview. What is a good way to use it on short video?',
          replies: [
            'Post the whole 40 minutes as one clip',
            'Do not use it for anything else',
            'Cut a strong 20-second moment that stands alone, with captions',
          ],
          right: 2,
          why: 'A short clip with a clear moment can bring new listeners to the full episode. The clip should make sense even to someone who has not heard the rest.',
        },
      },
      {
        lab: {
          title: 'Fix the hook',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has a rough cut on the screen: a goalkeeper’s save for a clip. We will rework the first three seconds.',
          steps: [
            {
              do: 'Watch the rough cut as it stands',
              see: 'It opens on a wide shot of the stadium for four seconds, then a title card, then, at second nine, the goalkeeper dives and saves a penalty. Leroy says, "Most viewers are gone by the dive."',
            },
            {
              do: 'Choose the new first shot',
              ask: 'Which opening is best?',
              replies: [
                'The wide stadium shot, longer',
                'The goalkeeper’s dive and the save, right away',
                'A title card with the team’s name',
              ],
              right: 1,
              why: 'The save is the reason to watch. Opening on it gives the viewer a reason to stay, and the context can follow.',
            },
            {
              do: 'Add captions',
              see: 'Leroy types the call in as text: "SAVED!" then the score. With the sound off, viewers still get the moment. He checks the spelling of the goalkeeper’s name against the roster.',
            },
            {
              do: 'Check your right to use it',
              ask: 'This clip came from the TV broadcast. What do you do before posting it?',
              replies: [
                'Use your own footage or get permission from the rights holder',
                'Post it, since it is only ten seconds',
                'Add a filter to hide the logo',
              ],
              right: 0,
              why: 'Length does not change who owns it, and hiding a logo is not permission. Use footage you shot, or ask the rights holder.',
            },
          ],
          record: 'In your own words: what makes the first three seconds so important?',
          after: 'Lead with the moment. Everything else is support.',
        },
      },
      {
        say: 'Social posts have a job. Some inform, some entertain, some ask for a reply. Know the job before you write, and write for one reader, not everyone.',
        board: {
          title: 'The job of a post',
          lines: [
            'Inform: the score, the news, the fact',
            'Entertain: the moment, the joke, the clip',
            'Invite: ask a question, ask for a reply',
            'Each platform has its own habits; learn them',
          ],
        },
      },
      { say: 'Consistency beats bursts. Three good posts a week for a year usually serve you better than thirty posts in a weekend. Pick a pace you can keep.' },
      { say: 'Repurpose, but do not just repeat. A podcast can give you three short clips and a post. Each should stand alone for someone who missed the rest.' },
      { say: 'Plan a week as a whole. A typical week might have two short videos, one podcast episode and a few posts that point to them.' },
      { say: 'Batch your work. Shoot several clips in one trip, record two episodes in one sitting, and schedule posts ahead. It saves time and keeps you steady.' },
      {
        explain: {
          ask: 'In your own words: why does a short video need a hook in its first seconds?',
          look: ['seconds', 'leave', 'viewer', 'moment', 'reason', 'stay'],
          model: 'Viewers decide in a second or two whether to stay, so the most interesting moment goes first. If the point comes late, they scroll away before they see it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan the week',
          kind: 'write',
          prompt: 'You cover a college soccer team. Write a content plan for one week: at least five lines, each starting with a day (Mon, Tue, Wed, Thu, Fri, Sat or Sun) and naming a format and topic. Include at least one video, one podcast episode and one post.',
          starter: 'Post stuff.',
          tests: [
            { name: 'Five to seven days listed, each line starting with a day', count: '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)', min: 5, max: 7, flags: 'im' },
            { name: 'Between 40 and 160 words', words: [40, 160] },
            { name: 'Includes a video or clip', uses: 'video|clip', flags: 'i' },
            { name: 'Includes a podcast episode', uses: 'podcast', flags: 'i' },
            { name: 'Includes a post', uses: '\\bposts?\\b|social|thread|story', flags: 'i' },
            { name: 'Not a post every hour (no "hourly")', lacks: 'hourly|every hour', flags: 'i' },
          ],
          hints: [
            'Each line can follow the pattern: "Tue: short video, the best save from Saturday’s game."',
            'Put the podcast on one day and the posts that point to it on the days around it.',
          ],
          solution: 'Mon: post the weekend’s final score and one photo.\nTue: short video, the best save from Saturday’s game, captioned.\nWed: record podcast episode with the goalkeeper.\nThu: release the podcast and post a clip from it.\nFri: post a preview of Saturday’s game with one question for fans.\nSat: game day, shoot video for two clips.\nSun: post the best clip and a thank-you to fans.',
          review: 'A plan with five to seven days, each naming a format and topic, with at least one video, one podcast and one post, at a pace one person could keep.',
          after: 'A plan you could actually do beats one that sounds big. Keep it, then do the first day.',
        },
      },
    ],
    recap: [
      'A short video needs a hook in the first three seconds, one idea, a clean finish, a vertical frame and accurate captions.',
      'A podcast needs a clear topic, a reason to stay, good sound and a regular release day.',
      'Each social post has a job: inform, entertain or invite. Consistency at a pace you can keep beats bursts.',
      'Plan a week as a whole, batch your work, and only post footage you have the right to use.',
    ],
    words: [
      { term: 'hook', means: 'the first moment of a video or episode that gives a reason to stay' },
      { term: 'payoff', means: 'the part that delivers what the hook promised' },
      { term: 'caption', means: 'on-screen text of what is said, for sound-off viewers' },
      { term: 'show notes', means: 'the written summary and links that go with a podcast episode' },
      { term: 'batching', means: 'doing the same kind of work for several pieces in one sitting' },
    ],
    homework: {
      deed: 'Make one 20-second vertical video with a hook and captions',
      how: 'Choose something you can film yourself, like a drill, a practice or a playground game. Open on the best moment. Film vertically, add simple captions with your phone’s editor, and trim it to 20 seconds. Show it to one person and ask where their attention dropped. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'smb301-3',
    title: 'Audience data and growth',
    minutes: 13,
    goals: [
      'Read basic audience numbers: reach, watch time and engagement',
      'Tell a number that flatters from one that guides',
      'Decide what to make next from the data, one change at a time',
    ],
    steps: [
      {
        say: 'You have posted. Now someone has to ask: did it work? Today is about reading the numbers without being fooled by them.',
        board: {
          title: 'SMB 301 · Lesson 3: Audience data',
          lines: [
            'Reach: how many saw it',
            'Watch time and retention: how much they stayed for',
            'Engagement: what they did (like, comment, share)',
            'Decide the next move from what the numbers say',
          ],
        },
      },
      { say: 'Where do the numbers come from? Each platform has an analytics page for creators. Learn where yours lives, and look at it on a set day each week.' },
      { say: 'Hana runs the stats board, and she says the same thing every time: a number is a clue, not a verdict. Look at what produced it before you act on it.' },
      {
        say: 'Start with reach, or views: how many people saw it. It is the biggest number on the page and the least informative on its own.',
        board: {
          title: 'The main numbers',
          lines: [
            'Views or reach: how many people saw it',
            'Average watch time: how long they stayed',
            'Retention: avg watch time ÷ video length',
            'Engagement rate: (likes+comments+shares) ÷ views',
          ],
        },
      },
      { say: 'Retention tells you if the content held people. Ten thousand views where all left in two seconds is worse than a thousand who stayed to the end.' },
      {
        say: 'Engagement is what viewers did: liked, commented, shared, saved. Shares are the strongest, because someone put their own name on it for friends.',
        board: {
          title: 'Engagement rate',
          lines: [
            'Add likes + comments + shares',
            'Divide by views',
            'Multiply by 100 for a percent',
            'Example: 90 ÷ 3,000 = 0.03 = 3%',
            'Platforms differ: some divide by followers or reach',
          ],
        },
      },
      { say: 'Compare like with like. A 15-second clip and a 40-minute podcast cannot be judged by the same number. Compare each with your own earlier work.' },
      { say: 'Beware of vanity numbers. Follower counts and total views feel good but do not tell you what to make next. Watch time and shares are closer to useful.' },
      {
        check: {
          ask: 'Video A: 10,000 views, viewers stayed 20% of it. Video B: 4,000 views, viewers stayed 70%. Which tells you more about what people like?',
          replies: [
            'B, because those who saw it stayed, which suggests it was good',
            'A, because it has more views',
            'Neither, since views are all that matter',
          ],
          right: 0,
          why: 'High retention means the people who saw it wanted to keep watching. A had reach, but most left quickly. Both facts matter, and retention guides what to make.',
        },
      },
      {
        lab: {
          title: 'Read the dashboard',
          at: 2,
          intro: 'Come to the stats board. Hana has posted this week’s numbers for three of our videos. Let us decide what to make next.',
          steps: [
            {
              do: 'Read the three rows on the board',
              see: 'A (30 seconds): 10,000 views, average watch 6 seconds. B (30 seconds): 4,000 views, average watch 21 seconds. C (30 seconds): 8,000 views, average watch 15 seconds.',
            },
            {
              do: 'Work out B’s retention',
              ask: 'What share of video B did the average viewer watch?',
              replies: ['21%', '70%', '30%'],
              right: 1,
              why: '21 seconds ÷ 30 seconds = 0.7, or 70%. Retention is average watch time divided by the video’s length.',
            },
            {
              do: 'Look at what B was about',
              see: 'Hana pulls up the topics. B was a coach explaining one drill. A was a highlight reel with a long intro. C was a locker-room clip. B’s viewers shared it with other players.',
            },
            {
              do: 'Choose the next move',
              ask: 'What should you make next?',
              replies: [
                'More like A, since it had the most views',
                'Stop posting because most views were low',
                'More like B, then test one change to reach more people',
              ],
              right: 2,
              why: 'B held its viewers and got shared, so keep that quality. To widen the reach, test one change at a time, such as the first shot or the posting day.',
            },
          ],
          record: 'In your own words: which number would you trust most, and why?',
          after: 'Watch time told you what viewers wanted. The next step is one test at a time.',
        },
      },
      {
        say: 'Growth is learning by testing. Change one thing, such as the hook, the length or the posting time, and compare. Change three and you learn nothing.',
        board: {
          title: 'Growing by testing',
          lines: [
            'Pick one change (hook, length, topic, time)',
            'Make a few posts each way',
            'Compare retention and shares, not just views',
            'Keep what works; drop what does not',
          ],
        },
      },
      { say: 'Numbers also hide people. A comment can tell you more than a count, so read some. Ask your audience what they want, and listen when they answer.' },
      { say: 'Be patient with small numbers. A video with a hundred views can be a fluke. Look at several posts before you decide anything.' },
      { say: 'And remember the person on the other side. Behind each number is someone who gave you a minute. Make the next minute worth it.' },
      {
        solve: {
          title: 'Engagement rate',
          prompt: 'A video got 5,000 views, 120 likes, 30 comments and 50 shares. What is its engagement rate, as a percent of views?',
          answer: 4,
          unit: 'percent',
          accept: ['4%', '4.0'],
          hints: [
            'Add the likes, comments and shares: that is the number of engagements.',
            '120 + 30 + 50 = 200. Divide 200 by 5,000 and multiply by 100.',
          ],
          solution: 'Engagements = 120 + 30 + 50 = 200. 200 ÷ 5,000 = 0.04. 0.04 × 100 = 4%.',
          after: 'Four percent. Compare it with your own past posts. The number means little by itself.',
        },
      },
      {
        check: {
          ask: 'You changed the hook, the length and the posting time all at once, and views went up. What is the problem?',
          replies: [
            'You cannot tell which change caused it',
            'There is no problem; keep changing everything',
            'Views never change',
          ],
          right: 0,
          why: 'With three changes at once, you cannot know which one helped. Test one change at a time so you can learn from the result.',
        },
      },
      {
        note: {
          prompt: 'Look at the analytics of anything you have posted. Write the three numbers you would watch and one thing you would test next.',
          example: 'I would watch average watch time, shares and views. Next I would test starting the video on the best moment.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Reach says how many saw it. Watch time and retention say whether they stayed. Engagement says what they did, and shares count most.',
      'Retention is average watch time divided by the video’s length. Engagement rate is likes plus comments plus shares, divided by views.',
      'Beware of vanity numbers. Follower counts and raw views feel good but guide little.',
      'Grow by testing one change at a time, and look at several posts before deciding.',
    ],
    words: [
      { term: 'reach', means: 'how many different people saw a piece of content' },
      { term: 'retention', means: 'the share of a video that viewers watched, on average' },
      { term: 'engagement rate', means: 'likes, comments and shares as a percent of views' },
      { term: 'vanity metric', means: 'a number that feels good but does not guide decisions' },
      { term: 'A/B test', means: 'trying two versions that differ in one way to see which works better' },
    ],
    homework: {
      deed: 'Analyze 5 of your posts and write one test to run next',
      how: 'Open the analytics for five things you or a team you know have posted (a school club or team page works). For each, write views, average watch time or likes, and the engagement rate. Circle the best one and say why. Write one change to test on the next three posts. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'smb301-4',
    title: 'Building a personal brand ethically',
    minutes: 13,
    goals: [
      'Decide what you stand for as a creator and say it in one sentence',
      'Disclose sponsorships and free gifts clearly',
      'Handle rumors, minors and athletes’ privacy with care',
    ],
    steps: [
      {
        say: 'Last lesson of the course. A brand sounds like marketing, but it is simply what people expect when they see your name. You build it with every post.',
        board: {
          title: 'SMB 301 · Lesson 4: Your brand',
          lines: [
            'A brand is a promise people can count on',
            'Choose what you stand for, and say it simply',
            'Disclose every deal and every free gift',
            'Protect people: verify, and respect privacy',
          ],
        },
      },
      { say: 'Start with what you stand for. You cannot cover everything. Pick a lane, such as a team, a sport or a kind of story, and be the best at it.' },
      {
        say: 'A simple formula: I help this audience with this kind of content in this way. It is not a slogan. It is a filter for what you post.',
        board: {
          title: 'Say what you stand for',
          lines: [
            'Audience: who is it for?',
            'Content: what do you make?',
            'Way: what is your honest angle or style?',
            'Example: I cover women’s hoops for students who miss games.',
          ],
        },
      },
      { say: 'Consistency is part of a brand. If you are funny one week and angry the next, nobody knows what to expect. Pick a voice you can keep up.' },
      { say: 'Trust is the whole business. People follow you because they believe you. Every shortcut that costs a little trust is a bad trade.' },
      {
        say: 'Disclosure is the first rule of money. If a company pays you or gives you something free to post, the audience has a right to know.',
        board: {
          title: 'Disclose clearly',
          lines: [
            'In the U.S., the FTC expects clear disclosure of paid deals',
            'Free products and affiliate links count too',
            'Put it at the start of the post, in plain words (ad, sponsored)',
            'A hashtag buried in a pile of others is not clear',
          ],
        },
      },
      { say: 'And say what you really think. If you are paid to post about shoes you do not like, you do not have to post. If you do, you must not lie about them.' },
      {
        check: {
          ask: 'A brand sends you free shoes and asks you to post about them. What do you write?',
          replies: [
            'Post it as if you bought them yourself',
            'Post nothing about them, but keep the shoes',
            'Say at the start that they were free or an ad, then give your honest opinion',
          ],
          right: 2,
          why: 'Free items are a material connection, so say so plainly at the start. Then give your honest view. Hiding the gift misleads your audience.',
        },
      },
      {
        check: {
          ask: 'Which is a clear disclosure for a sponsored post?',
          replies: [
            'Ad: this meal plan is sponsored by FuelCo.',
            'Loving this! #life #love #fit #team #fuelco #fun #ad',
            'Thanks to everyone who helps me!',
          ],
          right: 0,
          why: 'It is at the start and in plain words. Burying "#ad" at the end of a long list of hashtags is easy to miss, and a vague thanks says nothing.',
        },
      },
      {
        say: 'Next, rumors and speed. Social media rewards the first post, but a wrong post can cost you years of trust. Verify first, as you learned in SMB 201.',
        board: {
          title: 'Before you post news',
          lines: [
            'Is it confirmed by someone who knows?',
            'Would I be comfortable if it turns out wrong?',
            'Would it hurt a person if wrong? Wait and verify',
            'If you slip, correct it in the same place, fast',
          ],
        },
      },
      {
        lab: {
          title: 'Audit two posts',
          at: 0,
          intro: 'Come to the demonstration table. Hana printed two posts for a student creator. Read each and decide whether it should go out.',
          steps: [
            {
              do: 'Read post one: a rumor',
              see: 'It says, "Hearing the starting quarterback is out for the season." The source is a friend of a friend. No team statement. It already has forty shares.',
            },
            {
              do: 'Decide what to do',
              ask: 'What should the creator do?',
              replies: [
                'Wait until the team or a reliable source confirms it',
                'Post it, since others have',
                'Post it with a joke so it seems less serious',
              ],
              right: 0,
              why: 'Forty shares are not evidence. An injury claim affects a real person. Wait for a confirmation you can stand behind.',
            },
            {
              do: 'Read post two: a photo of a young fan',
              see: 'A close-up of a child in a team jersey, tagged with her first name and her school. No parent has given permission.',
            },
            {
              do: 'Decide about the photo',
              ask: 'What is the right move?',
              replies: [
                'Leave it, since the child is a fan',
                'Remove the name and school, or ask her parent before posting',
                'Add a heart emoji and a hashtag',
              ],
              right: 1,
              why: 'Naming a child and her school can make her easy to find. Ask a parent, and leave out identifying details unless you have permission.',
            },
          ],
          record: 'In your own words: what question do you ask yourself before you post about a person?',
          after: 'Would I post this if I were that person? That one question catches a lot.',
        },
      },
      { say: 'Mistakes will happen. When you make one, say so plainly, fix it, and move on. Audiences forgive an honest correction far more than a hidden error.' },
      { say: 'Athletes are people with lives off the field. Cover the game, not their private lives. Be careful with injuries, health and anything about family.' },
      { say: 'If you are a student-athlete or cover one, rules about being paid for your name and image differ by school and state. Check your school’s rules first.' },
      { say: 'Your brand includes how you talk about others. Criticize plays and decisions, not people. A fair critic keeps readers, and a cruel one loses them.' },
      {
        explain: {
          ask: 'In your own words: why is clear disclosure part of building a brand that lasts?',
          look: ['trust', 'audience', 'paid', 'free', 'clear', 'honest'],
          model: 'Audiences follow you because they trust you. If they learn later that you hid a paid deal or a free gift, that trust breaks. Clear disclosure keeps your promise of honesty.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an honest sponsored caption',
          kind: 'write',
          prompt: 'A running brand gave you a pair of trail shoes for free and asked you to post. You ran 12 miles in them: the grip on wet rock was solid, but the toe box felt narrow. Write a 2 to 4 sentence caption with a clear disclosure at the start and your honest opinion.',
          starter: 'Best shoes ever!!! Guaranteed to change your run #running #shoes #fast #love',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Discloses at the start, in the first 60 characters (ad, sponsored, gifted, free)', uses: '^.{0,60}(#ad|\\bad\\b|sponsored|paid partnership|gifted|\\bfree\\b|sent me|sending me|gave me|giving me)', flags: 'i' },
            { name: 'Mentions the shoes', uses: 'shoes?', flags: 'i' },
            { name: 'Gives something honest, including a drawback (narrow, but, however)', uses: 'narrow|\\bbut\\b|however', flags: 'i' },
            { name: 'No hype claims (best ever, guaranteed, life-changing, miracle)', lacks: 'best ever|guaranteed|life-changing|miracle', flags: 'i' },
            { name: 'No more than three hashtags', count: '#', max: 3 },
          ],
          hints: [
            'Start with "Ad:" or "Sponsored:" and say the brand gave you the shoes.',
            'Then say what you really found: good grip on wet rock, but a narrow toe box.',
          ],
          solution: 'Ad: the brand sent me these trail shoes for free. I ran 12 miles in them this week, and the grip on wet rock was solid, but they felt narrow in the toe box. Your feet may differ.',
          review: 'A short caption that begins with a clear disclosure of the free gift, gives honest detail including a drawback, makes no hype claims and uses few hashtags.',
          after: 'Clear first, honest second. That is a brand people keep trusting.',
        },
      },
    ],
    recap: [
      'A brand is a promise people can count on. Choose a lane and say it in one sentence: this audience, this content, this way.',
      'Disclose paid deals and free gifts clearly at the start of the post, in plain words, and always give your honest view.',
      'Verify before posting news, and correct mistakes in the same place, fast. A rumor with many shares is still a rumor.',
      'Protect people: skip identifying details of minors without permission, respect athletes’ privacy, and check NIL rules for your school and state.',
    ],
    words: [
      { term: 'brand', means: 'what people expect from you when they see your name' },
      { term: 'disclosure', means: 'telling the audience about a paid deal or a free gift' },
      { term: 'endorsement', means: 'praise or recommendation of a product, often paid for' },
      { term: 'NIL', means: 'name, image and likeness: an athlete’s right to earn from their own name, under school and state rules' },
      { term: 'niche', means: 'a focused area you cover well' },
    ],
    homework: {
      deed: 'Write your brand sentence and a one-page ethics checklist',
      how: 'Write one sentence: I help [audience] with [content] in [way]. Then write a checklist of five rules you will follow before every post (verify, disclose, check permission for photos of minors, correct fast, be fair). Show it to a friend and ask if they would trust that creator. 20 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is a media right?',
    replies: [
      'A fan’s right to watch any game for free',
      'Permission to show a league’s games, usually sold for a fee',
      'A reporter’s right to enter the locker room',
      'A rule about how loud the broadcast can be',
    ],
    right: 1,
    why: 'Media rights are the permission to show games. Networks, cable and streaming companies pay leagues for them.',
  },
  {
    ask: 'In a typical rights chain, where does money go?',
    replies: [
      'From teams to the broadcaster to the fans',
      'From players to the league to advertisers',
      'From fans and advertisers to the broadcaster, then the league, then teams',
      'Only from the league to the broadcaster',
    ],
    right: 2,
    why: 'Subscribers and advertisers pay the broadcaster, which pays the league a rights fee, which shares the money with teams or schools.',
  },
  {
    ask: 'A league shares $4.8 billion of national TV money equally among 16 teams. How much does each team get?',
    replies: [
      '$300 million',
      '$150 million',
      '$30 million',
      '$250 million',
    ],
    right: 0,
    why: '$4.8 billion is 4,800 million. 4,800 ÷ 16 = 300, so each team gets $300 million.',
  },
  {
    ask: 'You want to post a highlight from last night’s TV broadcast of a game. What is the safest choice?',
    replies: [
      'Post the clip if it is under 10 seconds',
      'Post it with your own logo on it',
      'Post it and wait for someone to complain',
      'Use your own footage, or ask the rights holder for permission',
    ],
    right: 3,
    why: 'Broadcast footage belongs to the rights holder. Length and logos do not change that, and fair use is narrow and uncertain.',
  },
  {
    ask: 'Which opening is best for a 20-second video of a goalkeeper’s save?',
    replies: [
      'A five-second title card with your channel’s name',
      'The save itself in the first seconds, then the context',
      'A wide shot of the empty stadium',
      'A long thank-you to sponsors',
    ],
    right: 1,
    why: 'The first seconds decide whether a viewer stays. Open on the most interesting moment.',
  },
  {
    ask: 'A podcast has a great guest but muffled, noisy sound. What is likely to happen?',
    replies: [
      'Listeners will forgive it because the guest is good',
      'Many listeners will turn it off, because poor sound is hard to listen to',
      'The audio will improve over time',
      'Nothing; sound does not matter in audio',
    ],
    right: 1,
    why: 'Listeners forgive almost anything but bad sound. A quiet room, a decent mic and headphones come first.',
  },
  {
    ask: 'A video is 40 seconds long, and viewers watch an average of 10 seconds. What is its retention?',
    replies: [
      '4%',
      '10%',
      '40%',
      '25%',
    ],
    right: 3,
    why: 'Retention = average watch time ÷ video length = 10 ÷ 40 = 0.25, or 25%.',
  },
  {
    ask: 'A post got 2,000 views, 60 likes, 20 comments and 20 shares. What is its engagement rate, as a percent of views?',
    replies: [
      '5%',
      '3%',
      '10%',
      '1%',
    ],
    right: 0,
    why: 'Engagements = 60 + 20 + 20 = 100. 100 ÷ 2,000 = 0.05, which is 5%.',
  },
  {
    ask: 'You want to learn what makes your videos grow. What is the best method?',
    replies: [
      'Change the hook, length, topic and time all at once',
      'Only look at your follower count',
      'Change one thing at a time over several posts and compare',
      'Copy whatever went viral last week exactly',
    ],
    right: 2,
    why: 'Changing one thing at a time over several posts shows which change helped. Changing everything hides the cause.',
  },
  {
    ask: 'A brand gave you free headphones and asked you to post a review. What must you do?',
    replies: [
      'Say clearly at the start that they were free or an ad, and give your honest opinion',
      'Hide it, since you earned them',
      'Mention it in a long list of hashtags at the end',
      'Say only good things so the brand stays happy',
    ],
    right: 0,
    why: 'Free products are a material connection, and clear disclosure at the start keeps your audience’s trust. Your opinion must still be honest.',
  },
];
