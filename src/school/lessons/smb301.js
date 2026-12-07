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
        say: 'End of unit one. A brand sounds like marketing, but it is simply what people expect when they see your name. You build it with every post.',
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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'smb301-5',
    title: 'Practice: reading a rights deal',
    minutes: 13,
    goals: [
      'Turn a deal’s headline number into an average per year and per game',
      'Work out how an escalator raises a fee year by year',
      'Explain a deal to fans in a few plain, rounded sentences',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. Unit one gave you the ideas. Now we work real cases until you are sure. First, reading a rights deal like a pro.',
        board: {
          title: 'SMB 301 · Lesson 5: Reading a rights deal',
          lines: [
            'Total value ÷ years = average per year',
            'Per year ÷ games = the value of one game',
            'Escalators: fees that rise each year',
            'Read who gets which games, and where',
          ],
        },
      },
      { say: 'You learned in lesson 1 who buys rights and why. Today you do the math the buyers do, and you check it yourself.' },
      { say: 'News stories report a deal as one big number, like "$76 billion over 11 years." That number hides most of what matters. Your job is to unpack it.' },
      {
        say: 'Step one: the average per year. Divide the total by the years. The NBA’s deals that began in 2025 were reported at about $76 billion over 11 years.',
        board: {
          title: 'Worked example: the average',
          lines: [
            '$76 billion ÷ 11 years ≈ $6.9 billion a year',
            'That is an average, not the first year’s fee',
            'Many deals start lower and rise each year',
            'Say "about" and "reported"',
          ],
        },
      },
      { say: 'Why "reported"? Leagues and buyers rarely publish the full contract. The figures come from reporters, so treat them as close, not exact.' },
      { say: 'Step two: escalators. Many deals rise each year by a set percent. A deal that starts at $1 billion and rises 5% a year pays $1.05 billion in year two.' },
      {
        check: {
          ask: 'A deal starts at $2 billion a year and rises 5% a year. What is the fee in year two?',
          replies: [
            '$2.05 billion',
            '$2.1 billion',
            '$2.5 billion',
          ],
          right: 1,
          why: '5% of $2 billion is $0.1 billion. Add it and you get $2.1 billion. Each later year grows by 5% of the year before.',
        },
      },
      {
        solve: {
          title: 'What one game is worth',
          prompt: 'A regional network pays a team $90 million a year for the local rights to 150 of its games. About how much is one game worth to the network, in thousands of dollars?',
          answer: 600,
          unit: 'thousand dollars',
          accept: ['$600 thousand'],
          hints: [
            '$90 million is 90,000 thousand dollars.',
            'Divide 90,000 by 150 games.',
          ],
          solution: '$90 million = 90,000 thousand dollars. 90,000 ÷ 150 = 600. Each game is worth about $600,000 to the network.',
          after: 'Six hundred thousand dollars a game. Now you see why the network cares about every broadcast.',
        },
      },
      { say: 'Check your own work every time. Multiply back: the per-game figure times the games must give the yearly fee. $600 thousand × 150 is $90 million. Good.' },
      {
        say: 'Step three: who gets what. A big deal is often split among several buyers, each with its own games, nights and playoff rounds.',
        board: {
          title: 'Read the package',
          lines: [
            'Which buyer, which games, which nights',
            'TV, streaming, radio, international',
            'Playoffs and finals: who has them, which years',
            'Clips and highlights: who may post them',
          ],
        },
      },
      { say: 'That last line is yours. Deals often say who may post highlights, and how soon. Teams’ own accounts share the clips their league allows them.' },
      { say: 'Common mistake one: treating the average as year one. Common mistake two: forgetting the length. A huge total over 11 years is less per year.' },
      {
        lab: {
          title: 'Unpack a deal on the stats board',
          at: 2,
          intro: 'Come to the stats board. Hana has written a made-up deal for a basketball league. We will unpack it the way an analyst would.',
          steps: [
            {
              do: 'Read the deal on the board',
              see: '"$12 billion over 8 years. Three buyers: a network, a cable channel and a streamer. The streamer pays $450 million a year and gets every Tuesday game."',
            },
            {
              do: 'Work out the average per year',
              ask: 'What is the average value per year?',
              replies: ['$1.2 billion', '$1.5 billion', '$96 billion'],
              right: 1,
              why: '$12 billion ÷ 8 years = $1.5 billion a year. Multiply back to check: 1.5 × 8 = 12.',
            },
            {
              do: 'Find the streamer’s share',
              ask: 'What share of the yearly money does the streamer pay?',
              replies: ['30%', '45%', '15%'],
              right: 0,
              why: '$450 million ÷ $1,500 million = 0.3, or 30%. The other two buyers pay the other 70%.',
            },
            {
              do: 'Read the fine print',
              see: 'Hana points to the last line: "Teams may post highlights of their own games 30 minutes after the final whistle." She circles it. "That line decides your job."',
            },
          ],
          record: 'In your own words: how do you check that your per-year number is right?',
          after: 'Divide, then multiply back. Two steps, and you will not misreport a deal.',
        },
      },
      {
        say: 'Then write it for a fan. Most readers want three things: where they can watch, what it costs them, and what changes this season.',
        board: {
          title: 'Explain a deal to a fan',
          lines: [
            'Where can I watch, and on what?',
            'What will it cost me (a channel, an app)?',
            'What changes from last season?',
            'Numbers: few, rounded, with "about"',
          ],
        },
      },
      { say: 'Keep numbers few and rounded. "About $7 billion a year" lands. "$6,909,090,909" does not, and it pretends to a precision you do not have.' },
      {
        check: {
          ask: 'A story says a deal is "worth $10 billion." What is the first question to ask?',
          replies: [
            'Over how many years?',
            'What color is the buyer’s logo?',
            'Is the announcer famous?',
          ],
          right: 0,
          why: 'A total means little without its length. $10 billion over 5 years is $2 billion a year; over 20 years it is $500 million a year.',
        },
      },
      {
        code: {
          title: 'Explain a deal to fans',
          kind: 'write',
          prompt: 'Your college conference signed a made-up 6-year, $1.2 billion deal with a streaming service. Write 3 to 5 sentences for fans: about how much a year, where they will watch, and what changes. Round the number and use "about".',
          starter: 'The deal is $1,200,000,000.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Uses "about" for a rounded number', uses: '\\babout\\b', flags: 'i' },
            { name: 'Gives a figure per year', uses: 'a year|per year|each year', flags: 'i' },
            { name: 'Says where fans will watch (stream or app)', uses: 'stream|app', flags: 'i' },
            { name: 'No long unrounded numbers', lacks: '\\d{1,3},\\d{3},\\d{3}|\\d{7,}' },
          ],
          hints: [
            '$1.2 billion over 6 years is about $200 million a year.',
            'Then say where games will be (the service’s app), and what is new for fans this season.',
          ],
          solution: 'Our conference signed a new six-year deal with a streaming service, worth about $200 million a year. Starting this fall, most home games will be on the service’s app instead of cable. You will need a subscription to watch them live. A few big games may still air on national TV, so check the schedule each week.',
          review: 'Three to five plain sentences a fan can use: a rounded per-year figure with "about", where to watch, and what changes. No long exact numbers.',
          after: 'Rounded, plain and useful. That is how a good reporter explains money.',
        },
      },
      {
        note: {
          prompt: 'Write the two checks you will always do when you read a deal’s headline number.',
          example: 'Divide by the years to get the average, then ask what the first year pays and whether it rises.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Divide a deal’s total by its years for the average per year, and by games for the value of one game. Multiply back to check.',
      'Escalators raise the fee each year, so the average is not the first year’s fee.',
      'Read who gets which games, where, and who may post highlights. That last part shapes your work.',
      'For fans, give few numbers, rounded, with "about", and say where to watch and what changes.',
    ],
    words: [
      { term: 'average annual value', means: 'a deal’s total divided by its years' },
      { term: 'escalator', means: 'a clause that raises a fee by a set amount or percent each year' },
      { term: 'term', means: 'how long a deal lasts' },
      { term: 'package', means: 'the set of games and rights one buyer gets in a deal' },
    ],
    homework: {
      deed: 'Unpack one real rights deal on one page',
      how: '1. Find a news story about a real, recent media rights deal for any league. 2. Write the total, the years, the buyers and what each buyer gets. 3. Work out the average per year, and multiply back to check. 4. Write three sentences explaining it to a fan, with rounded numbers. Keep the page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'smb301-6',
    title: 'Short video drills: script, cut and caption',
    minutes: 13,
    goals: [
      'Script a 30-second vertical video beat by beat before you shoot',
      'Cut a rough clip down so the moment lands first',
      'Catch the caption, light and music mistakes people really make',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you the shape of a short video: hook, payoff, finish. Today you build them, on paper and at the desk, until it is a habit.',
        board: {
          title: 'SMB 301 · Lesson 6: Short video drills',
          lines: [
            'Script before you shoot: a line per beat',
            'Shoot vertical, steady, close, in good light',
            'Cut tight: every second earns its place',
            'Captions: the exact words, easy to read',
          ],
        },
      },
      { say: 'Most bad videos fail before the camera rolls. A thirty-second script on one page saves an hour of editing later.' },
      {
        say: 'A short script is a table: the time, what we see, what we hear. Write it beat by beat, and keep each beat to one thing.',
        board: {
          title: 'Worked example: a 30-second script',
          lines: [
            '0–3 s: the save, crowd sound up, caption "SAVED!"',
            '3–12 s: slow replay, "Watch her feet first"',
            '12–25 s: the coach on the drill behind it',
            '25–30 s: the next game’s date and a question',
          ],
        },
      },
      { say: 'Notice the hook is the action itself, not a person saying "Hey guys." The words explain what you already showed.' },
      { say: 'Speaking pace matters. A clear voiceover runs about two and a half words a second. So a 30-second video holds about 75 spoken words.' },
      {
        solve: {
          title: 'How many words fit?',
          prompt: 'You will voice a 24-second clip at about 2.5 words a second. You want the last 4 seconds with no talking, just crowd noise. How many words should your script have?',
          answer: 50,
          unit: 'words',
          hints: [
            'Take away the quiet part first: 24 − 4 seconds.',
            '20 seconds × 2.5 words a second.',
          ],
          solution: 'Talking time = 24 − 4 = 20 seconds. 20 × 2.5 = 50 words.',
          after: 'Fifty words. Write the script, read it aloud with a timer, and trim if you run long.',
        },
      },
      {
        say: 'Shooting rules: hold the phone vertical, brace it, get close, face the light. Record a few extra seconds at both ends of every shot.',
        board: {
          title: 'Shooting checklist',
          lines: [
            'Vertical 9:16, lens wiped clean',
            'Light in front of the subject, not behind',
            'Close: fill the frame with the action',
            'Extra seconds before and after each shot',
          ],
        },
      },
      { say: 'Shoot only where you may. Many venues limit filming, and leagues limit video of games. Practices and your own training are safer ground.' },
      {
        check: {
          ask: 'In your clip the player stands against a bright window, and her face is dark. What is the fix?',
          replies: [
            'Move so the light falls on her face, from behind you',
            'Add more captions',
            'Turn the phone sideways',
          ],
          right: 0,
          why: 'A bright window behind her makes the camera darken the whole picture. Put the light in front of your subject and her face will show.',
        },
      },
      { say: 'Now edit. Cut every second that does not move the story. If a shot is good but slow, trim its start so the moment lands fast.' },
      {
        lab: {
          title: 'Cut a rough clip to 20 seconds',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has 48 seconds of a sprinter’s race from her own team’s camera. We need 20 seconds that work.',
          steps: [
            {
              do: 'Watch the rough clip',
              see: 'Ten seconds of runners setting up, the gun, the race, the dip at the line, then 15 seconds of the runner walking back. Leroy says, "The story is two seconds long."',
            },
            {
              do: 'Choose the opening',
              ask: 'Where should the 20-second cut begin?',
              replies: [
                'At the setup, for context',
                'At the dip and the clock, then replay the race',
                'At the walk back',
              ],
              right: 1,
              why: 'Lead with the payoff: the dip and the time. The race can run again as a replay once the viewer is hooked.',
            },
            {
              do: 'Read the auto captions',
              see: 'The app wrote "Okafor" as "okay for" and the time 12.41 as "12 for one." Leroy taps the roster sheet taped to the desk.',
            },
            {
              do: 'Fix and check',
              ask: 'What is the right fix?',
              replies: [
                'Correct both against the roster and the official result',
                'Leave them, since viewers will understand',
                'Delete the captions and post without them',
              ],
              right: 0,
              why: 'Names and times are the facts people share. Check them against the roster and the official result, so the captions help instead of mislead.',
            },
          ],
          record: 'In your own words: what did you cut, and why?',
          after: 'Twenty seconds, the moment first, every word right. That is the drill.',
        },
      },
      { say: 'Captions from an app are a draft. Auto captions mishear names and numbers. Read every line against the roster and the scoreboard.' },
      {
        say: 'Here are the mistakes people really make, and how to catch each one before it goes out.',
        board: {
          title: 'Catch these before you post',
          lines: [
            'Slow start: watch only the first 3 s. Hooked?',
            'Wrong name or number: check the roster',
            'Captions too long or too fast to read',
            'Music you have no right to use',
          ],
        },
      },
      { say: 'On music: use the platform’s own library within its rules, or music you hold a license for. A hit song in your edit can get it muted or removed.' },
      { say: 'Check your own work twice: once with the sound off, once on a small screen. If it fails either way, fix it before you post.' },
      {
        check: {
          ask: 'Auto captions wrote "number for" for a player who wears No. 4. What do you do?',
          replies: [
            'Leave it; viewers will guess',
            'Fix it to "No. 4" and check the rest against the roster',
            'Delete all the captions',
          ],
          right: 1,
          why: 'One wrong caption makes viewers doubt the rest. Fix it, then read every other line against the roster.',
        },
      },
      {
        code: {
          title: 'Write a 30-second script',
          kind: 'write',
          prompt: 'Script a 30-second vertical video of a high school sprinter’s personal best in the 100 meters. Write four to six lines, each starting with a time like "0–3 s:", with what we see and hear. The first line must show the action.',
          starter: 'Hey guys, welcome back to my channel! Today we are talking about a race.',
          tests: [
            { name: 'Four to six beats, each starting with a time (0–3 s:)', count: '^\\d+\\s*[–-]\\s*\\d+\\s*s:', min: 4, max: 6, flags: 'im' },
            { name: 'The first beat starts at 0 and shows the action (the finish, the line, the clock)', uses: '^0\\s*[–-]\\s*\\d+\\s*s:[^\\n]*(finish|line|dip|clock|time)', flags: 'i' },
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Plans a caption', uses: 'caption', flags: 'i' },
            { name: 'No slow greeting ("hey guys", "welcome back")', lacks: 'hey guys|welcome back', flags: 'i' },
          ],
          hints: [
            'Start with "0–3 s:" and the moment she crosses the line with the clock showing her time.',
            'Then a replay, a word from her coach, her reaction, and a closing caption with the next meet.',
          ],
          solution: '0–3 s: She dips across the finish line, the clock flashes 12.41, caption "New PR!"\n3–10 s: Slow replay of the last 20 meters, voice: "Watch her arms in the final steps."\n10–20 s: Her coach explains the start drill they worked on all season, captioned.\n20–26 s: Her face as she sees the time, crowd sound up.\n26–30 s: Caption with the next meet’s date and a question: "What should she run next?"',
          review: 'Four to six timed beats for a 30-second vertical video, opening on the action at the finish, with captions planned and no slow greeting.',
          after: 'That script could be shot this afternoon. Plan on paper, and the edit almost makes itself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you check auto captions against the roster before you post?',
          look: ['names', 'numbers', 'wrong', 'roster', 'trust', 'mishear'],
          model: 'Auto captions often mishear names and numbers. A wrong name or score spreads fast and makes viewers doubt you, so you check each one against the roster and the official result.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Script a short video as timed beats before you shoot. Open on the action, and let the words explain what you already showed.',
      'A clear voiceover runs about 2.5 words a second: about 75 words in 30 seconds.',
      'Shoot vertical, close and with light on your subject, and only where filming is allowed.',
      'Auto captions are a draft. Check names and numbers against the roster, watch once muted, and use only licensed music.',
    ],
    words: [
      { term: 'beat', means: 'one small step of a script, with its own time, picture and sound' },
      { term: 'voiceover', means: 'a voice heard over the pictures, recorded separately' },
      { term: 'auto captions', means: 'captions an app writes from the sound; a draft to be checked' },
      { term: 'backlight', means: 'light coming from behind the subject, which darkens the face' },
      { term: 'rough cut', means: 'the first, untrimmed edit of a video' },
    ],
    homework: {
      deed: 'Script, shoot and cut one 30-second vertical video',
      how: '1. Pick something you may film: your own workout, a friend’s drill with their OK, a pickup game with everyone’s OK. 2. Write a timed script of four to six beats. 3. Shoot it vertical, with the light in front of your subject. 4. Edit to 30 seconds or less, opening on the action. 5. Fix every caption by hand. Keep the script and the video file. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'smb301-7',
    title: 'Podcast drills: outline, sound and show notes',
    minutes: 13,
    goals: [
      'Outline a 30-minute episode with timed segments and a cold open',
      'Record clean sound: no echo, no clipping, no pops',
      'Write a title and show notes that make people press play',
    ],
    steps: [
      {
        say: 'Lesson 2 said a podcast needs a topic, a reason to stay and good sound. Today you practice each one, starting with the outline.',
        board: {
          title: 'SMB 301 · Lesson 7: Podcast drills',
          lines: [
            'An outline with times, not a word-for-word script',
            'Sound: the room, the mic distance, the levels',
            'Edit for clarity, not perfection',
            'Show notes, a title and a release day',
          ],
        },
      },
      { say: 'A worked example: a 30-minute weekly show about a college women’s soccer team. Here is how its producer lays out an episode.' },
      {
        say: 'Each segment gets a start time. The times keep you honest: when a segment runs long, you know at once what must be cut.',
        board: {
          title: 'Worked example: a 30-minute outline',
          lines: [
            '0:00 Cold open: the best 20 s from the guest',
            '0:30 Intro: who we are, what today is about',
            '2:00 Segment 1: the weekend’s two games',
            '12:00 Segment 2: interview with the goalkeeper',
            '26:00 Wrap: next game, one question for listeners',
          ],
        },
      },
      { say: 'A cold open is a short clip from later in the episode, played first. It is a podcast’s hook.' },
      { say: 'Write questions, not answers. For an interview, list six open questions and the facts you must get right, such as names and stats.' },
      {
        solve: {
          title: 'Time for the interview',
          prompt: 'Your episode must run 30 minutes. The cold open and intro take 2 minutes, the games segment 10 minutes and the wrap 4 minutes. How many minutes are left for the interview?',
          answer: 14,
          unit: 'minutes',
          hints: [
            'Add up everything that is not the interview: 2 + 10 + 4.',
            '30 − 16 = ?',
          ],
          solution: '2 + 10 + 4 = 16 minutes. 30 − 16 = 14 minutes for the interview, from 12:00 to 26:00.',
          after: 'Fourteen minutes. Plan about six good questions to fill it.',
        },
      },
      {
        say: 'Now sound. Leroy has three rules: a soft room, the right distance, and levels set before you start.',
        board: {
          title: 'Recording checklist',
          lines: [
            'A small room with soft things: rugs, curtains',
            'Mic a hand’s width away, a little off to the side',
            'Headphones on; record 30 s and listen back',
            'Peaks stay out of the red on the meter',
          ],
        },
      },
      { say: 'In the edit, aim for a steady level. Apple’s guide for podcasts is about −16 LUFS loudness, with peaks no higher than −1 dB.' },
      {
        check: {
          ask: 'Your test recording sounds hollow and echoey. What is the first fix?',
          replies: [
            'Move to a smaller room with soft things in it',
            'Turn the volume up in the edit',
            'Speak faster',
          ],
          right: 0,
          why: 'Echo comes from hard walls bouncing your voice back. Soft things soak it up. A closet full of clothes is a classic home studio.',
        },
      },
      {
        lab: {
          title: 'Sound check with Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has a microphone, headphones and a meter on the screen. You are the host. Let us get you sounding right.',
          steps: [
            {
              do: 'Say your name and count to five',
              see: 'On the loud numbers the meter jumps into the red. In the headphones your voice crackles on "five." Leroy says, "That is clipping. It cannot be fixed later."',
            },
            {
              do: 'Fix the clipping',
              ask: 'What do you change first?',
              replies: [
                'Lower the input gain, or move a little back from the mic',
                'Turn up your headphones',
                'Shout less, but only on the last number',
              ],
              right: 0,
              why: 'Clipping means the signal is too hot. Lower the gain or back off a little, then test again until your loudest words stay out of the red.',
            },
            {
              do: 'Say "Peter picked the perfect pass"',
              see: 'Each "p" thumps in the headphones. Leroy calls them plosives: puffs of air hitting the mic.',
            },
            {
              do: 'Stop the pops',
              ask: 'What helps most?',
              replies: [
                'Speak slightly across the mic, or use a pop filter',
                'Turn the mic upside down',
                'Say every word more slowly',
              ],
              right: 0,
              why: 'Speaking a little across the mic, or through a pop filter, keeps the puff of air off it. Many hosts do both.',
            },
          ],
          record: 'In your own words: what are clipping and plosives, and how do you prevent each?',
          after: 'Clean levels, no pops. Now every word you say will be heard.',
        },
      },
      { say: 'Record a short test before every session. Ten seconds of listening back has saved more episodes than any expensive microphone.' },
      { say: 'Edit for clarity, not perfection. Cut false starts and long detours. Leave natural pauses and the odd "um"; that is how people talk.' },
      { say: 'Get consent on tape. Some U.S. states require everyone on a call to agree to recording, so always ask, and say it will be published.' },
      {
        say: 'Then the package around the audio: the title, the description and the show notes. That is what people see before they press play.',
        board: {
          title: 'Show notes',
          lines: [
            'Title: who and what, in plain words',
            'One or two sentences: why listen',
            'The guest’s name, spelled right, and role',
            'Times of the main segments; links mentioned',
          ],
        },
      },
      { say: 'The usual mistakes: a clever title no one would search for, a guest’s name misspelled, no set release day. Fix all three before you publish.' },
      {
        check: {
          ask: 'Which episode title is best?',
          replies: [
            'Episode 14',
            'Goalkeeper Maya Chen on her record shutout season',
            'Vibes and more vibes',
          ],
          right: 1,
          why: 'It says who and what in words a listener might search for. A number or an inside joke tells a stranger nothing.',
        },
      },
      {
        code: {
          title: 'Write the show notes',
          kind: 'write',
          prompt: 'Write show notes for the episode in the outline: the goalkeeper interview after the team’s two weekend games. Give a title line, then a short paragraph of 2 to 4 sentences, then the segment times.',
          starter: 'Episode 14\n\nwe talk about stuff',
          tests: [
            { name: 'Three or four parts (title, description, times), split by blank lines', paragraphs: [3, 4] },
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Names the goalkeeper as the guest', uses: 'goalkeeper|keeper', flags: 'i' },
            { name: 'At least three segment times, like 2:00', count: '\\d{1,2}:\\d{2}', min: 3 },
            { name: 'The title is not just "Episode 14"', lacks: '^episode \\d+\\s*$', flags: 'im' },
          ],
          hints: [
            'Title: the guest’s name and what she talks about.',
            'Then two or three sentences on why to listen, then lines like "12:00 Interview with Maya Chen".',
          ],
          solution: 'Goalkeeper Maya Chen on her record shutout season\n\nThis week we break down the team’s two road wins and sit down with goalkeeper Maya Chen. She talks about the save that kept the shutout streak alive and how she gets ready on game day. We close with the matchup to watch on Saturday.\n\n0:00 Cold open\n2:00 The weekend’s two games\n12:00 Interview with Maya Chen\n26:00 Wrap and next game',
          review: 'A searchable title naming the guest and topic, two to four sentences on why to listen, and the segment times. Names spelled right.',
          after: 'A stranger could find that episode and know why to press play.',
        },
      },
      {
        note: {
          prompt: 'Write which room in your home you would record in, and two things you would do to make it sound better.',
          example: 'My bedroom closet. I would hang a blanket on the door and put a rug on the floor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Outline an episode with timed segments and a cold open. Write questions, not answers.',
      'Record in a soft room, a hand’s width from the mic, a little off to the side. Test and listen back first.',
      'Stop clipping by lowering the gain; stop pops by speaking across the mic or using a pop filter.',
      'Get consent on tape, and give every episode a searchable title, correct names and show notes with times.',
    ],
    words: [
      { term: 'cold open', means: 'a short clip from later in an episode, played first as a hook' },
      { term: 'clipping', means: 'distortion when a sound is too loud for the recorder' },
      { term: 'plosive', means: 'a pop on the mic from the air of a "p" or "b" sound' },
      { term: 'gain', means: 'how much a microphone’s signal is boosted as it is recorded' },
      { term: 'LUFS', means: 'a unit of how loud audio sounds, used to set podcast levels' },
    ],
    homework: {
      deed: 'Outline and record a 5-minute practice episode with show notes',
      how: '1. Pick a sports topic you know. 2. Write a timed outline with a cold open, two short segments and a wrap. 3. Find your softest room, record 30 seconds, listen and fix echo or clipping. 4. Record the 5-minute episode on your phone. 5. Write a title and show notes with times. Keep the audio and the notes. 40 minutes.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'smb301-8',
    title: 'Data drills: compare, test and avoid the traps',
    minutes: 13,
    goals: [
      'Work out percent change and tell it from percentage points',
      'Catch the common traps: unlike posts, different bases, one big hit',
      'Check your own numbers before anyone else sees them',
    ],
    steps: [
      {
        say: 'Lesson 3 taught you the numbers. Today you run them on a month of posts, catch the traps analysts see every week, and check your own math.',
        board: {
          title: 'SMB 301 · Lesson 8: Data drills',
          lines: [
            'Same measure, same kind of post, same time span',
            'Percent change: (new − old) ÷ old',
            'Look at several posts before you decide',
            'Write the decision next to the number',
          ],
        },
      },
      { say: 'A worked example. Last month your clips averaged 40% retention. This month they average 50%. What is the change?' },
      {
        say: 'There are two ways to say it, and both are right if you are clear. It rose 10 percentage points. It also rose 25 percent.',
        board: {
          title: 'Points versus percent',
          lines: [
            '40% → 50% is +10 percentage points',
            'It is also +25%: (50 − 40) ÷ 40 = 0.25',
            'Say which one you mean',
            'Mixing them up is a very common error',
          ],
        },
      },
      { say: 'Percent change works on anything: followers, views, listens. New minus old, divided by old. If it falls, the answer is negative.' },
      { say: 'Your turn. Do this one on paper, then we check it together.' },
      {
        solve: {
          title: 'Percent change in downloads',
          prompt: 'A podcast had 800 downloads in September and 1,000 in October. What is the percent change?',
          answer: 25,
          unit: 'percent',
          accept: ['25%'],
          hints: [
            'New minus old: 1,000 − 800 = 200.',
            'Divide 200 by the old number, 800, and multiply by 100.',
          ],
          solution: '(1,000 − 800) ÷ 800 = 200 ÷ 800 = 0.25. 0.25 × 100 = 25%.',
          after: 'Up 25%. Check it backward: 800 plus a quarter of 800 is 1,000.',
        },
      },
      {
        say: 'Now the traps. Trap one is comparing unlike things. A 15-second clip and a 3-minute interview will never hold the same share of viewers.',
        board: {
          title: 'Common traps',
          lines: [
            'Unlike posts compared (clip vs. long interview)',
            'Different time spans (a week vs. a month)',
            'One viral post read as a trend',
            'Rates divided by different bases',
          ],
        },
      },
      { say: 'Trap two is different bases. Some platforms divide engagement by followers, some by reach, some by views. Pick one base and write it down.' },
      { say: 'Trap three is one big hit. A single post that took off can lift a whole month’s average. Look at the median, the middle post, as well.' },
      {
        check: {
          ask: 'Five posts got 300, 320, 280, 310 and 9,000 views. Which number best shows a typical post?',
          replies: [
            'The median, 310',
            'The average, 2,042',
            'The biggest, 9,000',
          ],
          right: 0,
          why: 'Sorted, the views are 280, 300, 310, 320 and 9,000, so the middle one is 310. The one big hit drags the average far above any normal post.',
        },
      },
      {
        lab: {
          title: 'Find the trap in a monthly report',
          at: 2,
          intro: 'Come to the stats board. Hana drafted a line for the team’s monthly report. Before it goes to the boss, find what is wrong with it.',
          steps: [
            {
              do: 'Read Hana’s draft line',
              see: '"Engagement rate doubled, from 3% in September to 6% in October!" Her notes: September 600 engagements and 20,000 followers; October 660 engagements and 11,000 views.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is wrong with the comparison?',
              replies: [
                'September was divided by followers, October by views',
                'Nothing; it doubled',
                'October has more days',
              ],
              right: 0,
              why: 'The two rates use different bases. A rate only compares with another rate on the same base, so the "doubling" may be an illusion.',
            },
            {
              do: 'Get the missing number',
              see: 'Hana checks the platform. September’s posts had 15,000 views. Now both months can be divided by views.',
            },
            {
              do: 'Recompute September on views',
              ask: 'What was September’s engagement rate on views?',
              replies: ['4%', '3%', '6%'],
              right: 0,
              why: '600 ÷ 15,000 = 0.04, or 4%. So engagement went from 4% to 6% on the same base: a real rise, but not a doubling.',
            },
          ],
          record: 'In your own words: what did you check before trusting "doubled"?',
          after: 'From 4% to 6% is still good news. Now it is true news, too.',
        },
      },
      { say: 'Trap four is the clock. Posts keep gaining views for days. Compare posts at the same age, such as seven days after each went up.' },
      {
        say: 'Check your own work every time. Redo one number by hand, confirm the base and the dates, and ask: would this survive a skeptical boss?',
        board: {
          title: 'Check your own numbers',
          lines: [
            'Recompute one figure by hand',
            'Same base, same dates, same post age',
            'The median next to the average',
            'One sentence: what we will do because of this',
          ],
        },
      },
      { say: 'Numbers lead to decisions. A good report ends with what you will make next and what you will test. A number without a decision is trivia.' },
      { say: 'Write it down as you go: the date range, the base and the platform. Next month you will be glad you did.' },
      {
        check: {
          ask: 'Retention went from 30% to 36%. Your manager writes "up 6%." What is more accurate?',
          replies: [
            'Up 6 percentage points, which is a 20% rise',
            'Up 36%',
            'Down 6%',
          ],
          right: 0,
          why: '36 − 30 = 6 percentage points. As a percent change, 6 ÷ 30 = 0.2, or 20%. Saying which one you mean avoids confusion.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between percentage points and percent change?',
          look: ['points', 'percent', 'old', 'divide', 'difference', 'change'],
          model: 'Percentage points are the plain difference between two percents, like 40% to 50% is 10 points. Percent change divides that difference by the old value, so 10 ÷ 40 is a 25% rise.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Percent change is (new − old) ÷ old. Percentage points are the plain difference between two percents. Say which you mean.',
      'Compare like with like: the same kind of post, the same base, the same time span, the same post age.',
      'One big hit can fool an average. Put the median beside it.',
      'Recompute one number by hand, then write the decision the numbers lead to.',
    ],
    words: [
      { term: 'percent change', means: 'the change divided by the old value, times 100' },
      { term: 'percentage point', means: 'the plain difference between two percents' },
      { term: 'median', means: 'the middle value when numbers are sorted' },
      { term: 'base', means: 'the number a rate is divided by, such as views or followers' },
      { term: 'outlier', means: 'a value far from the rest, like one viral post' },
    ],
    homework: {
      deed: 'Make a spreadsheet of 10 posts and find one trap',
      how: '1. Pick 10 posts from your own account or a public team account. 2. In a spreadsheet, list each post’s date, type, views and likes plus comments plus shares, at about the same age. 3. Work out each engagement rate on views, the average and the median. 4. Write one trap you found, and one percent change you checked by hand. Keep the file. 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'smb301-9',
    title: 'On the job: game day on the team’s social desk',
    minutes: 13,
    goals: [
      'Plan a game day’s posts in a content calendar, before, during and after',
      'Run the desk live: check facts fast and handle abuse by the policy',
      'Hand off a short, useful recap to your manager after the game',
    ],
    steps: [
      {
        say: 'Unit three: on the job. You are digital coordinator for a minor-league baseball team. Your boss emails: "Plan the home opener’s posts by Thursday."',
        board: {
          title: 'SMB 301 · Lesson 9: Game day on the social desk',
          lines: [
            'The case: a minor-league team’s home opener',
            'The tools: a content calendar, a style guide, a shot list',
            'Before, during and after the game',
            'Who approves what, and how fast',
          ],
        },
      },
      { say: 'This is real work at teams, colleges and leagues. Titles vary: digital coordinator, social media manager, content producer. The job is the same.' },
      {
        say: 'Start with the content calendar, usually a shared spreadsheet. One row per post: when, where, what, who makes it, who approves it.',
        board: {
          title: 'A content calendar row',
          lines: [
            'Date and time, platform',
            'Format and topic (clip, photo, graphic, story)',
            'Who shoots, who edits, who approves',
            'Status: idea, draft, approved, posted',
          ],
        },
      },
      { say: 'Next, the style guide. Teams keep one: logo use, colors, fonts, how to write the team name, which hashtags. Follow it; it is not a suggestion.' },
      {
        say: 'Then plan the game in three parts. Before: build the buzz. During: the moments. After: the result and the thanks.',
        board: {
          title: 'The game-day plan',
          lines: [
            'Before: lineup graphic, gates open, first pitch',
            'During: big plays, fan moments, score updates',
            'After: final score graphic, best clip, a thank-you',
            'Templates made ahead, so posts take seconds',
          ],
        },
      },
      { say: 'Make templates ahead. A final-score graphic with blank boxes takes ten seconds to fill. One made from nothing at 10 p.m. takes twenty minutes.' },
      { say: 'Write a shot list for the photographer and the videographer: the first pitch, the mascot, fans in the stands, the final out.' },
      {
        check: {
          ask: 'Your manager wants a final-score graphic up within five minutes of the last out. What makes that possible?',
          replies: [
            'A template made before the game, filled in fast',
            'Designing it from scratch after the game',
            'Waiting for the box score the next day',
          ],
          right: 0,
          why: 'Speed on game day comes from work done before it. A ready template means you only type the score and check it.',
        },
      },
      { say: 'Know who approves what. Routine posts are often approved ahead. Anything about injuries, trades or discipline goes up the chain first.' },
      {
        lab: {
          title: 'Run the desk in the third inning',
          at: 1,
          intro: 'Come to the broadcast desk. It is the third inning of the opener. Leroy is feeding you clips, and the comments are moving fast.',
          steps: [
            {
              do: 'Watch the clip that just came in',
              see: 'The cleanup hitter’s home run, 14 seconds, shot by the team’s own camera, so the team owns it. Your template caption reads "[Player] goes deep! [Score]".',
            },
            {
              do: 'Fill in and post',
              ask: 'What do you check before you press post?',
              replies: [
                'The player’s name and the score, against the scoreboard',
                'Only that the video is vertical',
                'Nothing; speed is all that matters',
              ],
              right: 0,
              why: 'Speed matters, but a wrong name or score spreads faster than the fix. Ten seconds against the scoreboard is worth it.',
            },
            {
              do: 'Read the replies',
              see: 'Among the cheers is a reply calling the visiting shortstop a slur and telling fans to "wait for him in the parking lot."',
            },
            {
              do: 'Handle it',
              ask: 'What do you do?',
              replies: [
                'Screenshot it, hide or remove it by policy, report it, tell your manager',
                'Reply and argue with the fan',
                'Ignore it; it is only words',
              ],
              right: 0,
              why: 'It is abuse and a possible threat. Save the evidence, act under the team’s policy, report it on the platform and tell your manager, who decides on security.',
            },
          ],
          record: 'In your own words: why does a reply that hints at a threat go to your manager, not just the hide button?',
          after: 'Fast where it is safe, careful where it matters. That is the desk.',
        },
      },
      { say: 'Moderation is part of the job. Follow the team’s written policy: hide or remove abuse and threats, report them, and never argue with fans in public.' },
      { say: 'A threat to a player is not only a social media problem. Save a screenshot and tell your manager at once; the team decides on security or police.' },
      {
        say: 'After the game comes the handoff. Send your manager a short recap: what went out, what did well, any problems, and what you would change.',
        board: {
          title: 'The postgame handoff',
          lines: [
            'What we posted (count and links)',
            'The best performer and early numbers',
            'Problems: late posts, errors, abusive comments',
            'One change for the next home game',
          ],
        },
      },
      { say: 'Keep it short. A busy manager wants something they can read on a phone in a minute, not a novel.' },
      {
        check: {
          ask: 'A fan posts that your star pitcher was just traded. You have heard nothing. What do you post?',
          replies: [
            'Nothing about it until the team confirms',
            'Confirm it, to be first',
            'Reply with a winking emoji',
          ],
          right: 0,
          why: 'The team’s account speaks for the team. Trades go through approval, and a hint or a joke reads as confirmation.',
        },
      },
      {
        code: {
          title: 'The postgame handoff email',
          kind: 'write',
          prompt: 'Write the postgame email to your manager after the home opener: what went out, what did best, one problem, and one change for next time. 4 to 7 sentences.',
          starter: 'Went fine lol.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says what went out', uses: 'posted|went out|published', flags: 'i' },
            { name: 'Names a problem', uses: 'problem|issue|late|error|mistake', flags: 'i' },
            { name: 'Gives a change for next time', uses: '\\bnext\\b', flags: 'i' },
            { name: 'Professional words (no "lol" or "omg")', lacks: '\\b(lol|omg)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what this is: the recap of tonight’s home opener.',
            'Then: how many posts, the best one with a number, one problem, and what you will do next home game.',
          ],
          solution: 'Hi Dana, here is the recap from tonight’s home opener. We posted 14 times across three platforms, including the lineup, five in-game clips and the final-score graphic. The ninth-inning catch was our best clip, with 22,000 views and 900 shares in the first hour. One problem: the lineup graphic went out 20 minutes late because the lineup changed. Next home game, I will make two lineup versions ahead so we can post on time. I also hid and reported three abusive replies to our shortstop and saved screenshots. Thanks, Sam.',
          review: 'A short, professional recap a manager can read on a phone: what went out, the best performer with a number, a problem stated plainly, and one concrete change.',
          after: 'Facts, a problem owned, a fix offered. Managers remember people who write like that.',
        },
      },
      {
        note: {
          prompt: 'On your game-day plan, which posts could go straight out, and which should wait for a manager’s approval?',
          example: 'Score updates and fan photos go straight out. Anything about an injury or a player leaving waits for approval.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan game day in a content calendar: before, during and after, with who makes and who approves each post.',
      'Follow the style guide and build templates ahead, so live posts take seconds and stay on brand.',
      'Check names and scores before posting. Hide, report and save abuse by policy; threats go to your manager at once.',
      'After the game, send a short handoff: what went out, what worked, one problem and one change.',
    ],
    words: [
      { term: 'content calendar', means: 'a shared schedule of planned posts, often a spreadsheet' },
      { term: 'style guide', means: 'a team’s rules for logos, colors, fonts and wording' },
      { term: 'template', means: 'a graphic or caption made ahead with blanks to fill in' },
      { term: 'shot list', means: 'a list of the pictures or clips a shooter must get' },
      { term: 'moderation', means: 'hiding, removing and reporting harmful comments under a policy' },
      { term: 'handoff', means: 'a short report passing on what happened and what comes next' },
    ],
    homework: {
      deed: 'Build a game-day content plan for a real local game',
      how: '1. Pick a real upcoming school, college or minor-league game. 2. In a spreadsheet, make at least 10 rows: time, platform, format, topic, who makes it, who approves it. Cover before, during and after. 3. Sketch one template, such as a final-score graphic, on paper or in a free design tool. 4. Write two lines on what needs approval. You do not need to post anything. Keep the file. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'smb301-10',
    title: 'On the job: a sponsor’s request and a media kit',
    minutes: 13,
    goals: [
      'Build an honest one-page media kit from your real numbers',
      'Price an ad read using CPM and check the math',
      'Answer a sponsor in writing with clear disclosure and true claims',
    ],
    steps: [
      {
        say: 'Today’s case. You host a podcast on your college’s teams. A local running store emails: "We would like to sponsor your show. What do you charge?"',
        board: {
          title: 'SMB 301 · Lesson 10: A sponsor’s request',
          lines: [
            'The case: a local store wants to sponsor your podcast',
            'The tools: a media kit and a rate card',
            'Pricing: CPM, per episode, or a flat package',
            'Disclose, put it in writing, keep records',
          ],
        },
      },
      { say: 'Before you answer, know what you are selling. A sponsor buys your audience’s attention and trust. Both can be measured; only you can keep the trust.' },
      {
        say: 'The media kit is a one-page summary of your show for sponsors. Every number in it must be true and recent.',
        board: {
          title: 'A one-page media kit',
          lines: [
            'Who you are and what the show is, in one line',
            'Audience: average downloads per episode, where, who',
            'What you offer: a host read, a spot, a social post',
            'Prices or "rates on request," and how to reach you',
          ],
        },
      },
      { say: 'Use the honest number. Average downloads per episode in its first 30 days is a common one. Not your single best episode ever.' },
      {
        say: 'Podcast ads are often priced by CPM: cost per thousand downloads. The CPM times the downloads, divided by 1,000, gives the price of one spot.',
        board: {
          title: 'CPM pricing',
          lines: [
            'CPM = cost per 1,000 downloads or impressions',
            'Price = CPM × downloads ÷ 1,000',
            'Example: $25 CPM × 4,000 ÷ 1,000 = $100',
            'Small shows often sell flat local packages',
          ],
        },
      },
      { say: 'CPMs vary a lot by show and market, so see what similar shows charge. For a small local show, a simple flat package is often clearer.' },
      {
        solve: {
          title: 'Price one ad read',
          prompt: 'Your episodes average 3,200 downloads. The store agrees to a $25 CPM for a host-read ad. What is the price of one read, in dollars?',
          answer: 80,
          unit: 'dollars',
          accept: ['$80'],
          hints: [
            'CPM is per 1,000 downloads. How many thousands is 3,200?',
            '3.2 × $25 = ?',
          ],
          solution: '3,200 ÷ 1,000 = 3.2 thousand downloads. 3.2 × $25 = $80 for one read.',
          after: 'Eighty dollars a read. Now check it backward.',
        },
      },
      { say: 'Check backward: $80 for 3,200 downloads is $80 ÷ 3.2, which is $25 per thousand. The numbers agree.' },
      { say: 'Host-read ads work because listeners trust the host. So only read for things you would honestly recommend, and always say it is an ad.' },
      {
        check: {
          ask: 'Which is the honest number for your media kit?',
          replies: [
            'Average downloads per episode over its first 30 days',
            'Your single best episode ever',
            'All downloads since the show began',
          ],
          right: 0,
          why: 'A sponsor buys a typical episode, so give a typical number over a stated window. A best-ever or all-time figure misleads them.',
        },
      },
      {
        say: 'The deal goes in writing, even with a friendly local store. A short agreement lists what you deliver, when, the price and how they pay.',
        board: {
          title: 'What the agreement says',
          lines: [
            'Deliverables: how many reads or posts, which dates',
            'The price, and when it is paid',
            'Who writes the ad copy; who approves it',
            'Disclosure, and how either side can end it',
          ],
        },
      },
      { say: 'Have a lawyer or your school’s advisor read a bigger contract first. Student-athletes must also check NIL rules for their school and state.' },
      { say: 'Money you earn is income. In the U.S., keep a record of every payment and set some aside for taxes. A tax preparer can tell you what applies to you.' },
      {
        lab: {
          title: 'Check the sponsor’s ad copy',
          at: 0,
          intro: 'Come to the demonstration table. The store sent its ad copy for your first read. Before you say it on air, read it the way a careful host does.',
          steps: [
            {
              do: 'Read the copy aloud',
              see: '"Stride Shop has the best running shoes in the state, guaranteed to make you faster. Visit us on Main Street." There is no line saying it is an ad.',
            },
            {
              do: 'Spot the claim problem',
              ask: 'Which phrase should you ask the store to change?',
              replies: [
                '"guaranteed to make you faster"',
                '"Visit us on Main Street"',
                '"running shoes"',
              ],
              right: 0,
              why: 'No shoe can guarantee speed, and you cannot back that claim. Ask for wording you can honestly say, like a real service or your own experience.',
            },
            {
              do: 'Read the store’s new version',
              see: '"Stride Shop watches you run on a treadmill and helps you find a shoe that fits your stride. Visit them on Main Street." Every word is something you have seen yourself.',
            },
            {
              do: 'Place the disclosure',
              ask: 'Where does the disclosure go?',
              replies: [
                'At the start: "This episode is sponsored by Stride Shop."',
                'In the show notes only, at the bottom',
                'Nowhere, since the store is local',
              ],
              right: 0,
              why: 'Say it at the start of the read, in plain words, so every listener hears it. Show notes can repeat it, but they do not replace it.',
            },
          ],
          record: 'In your own words: what two things did you fix before reading the ad?',
          after: 'True claims and a clear label. Now the read helps the store and keeps your listeners.',
        },
      },
      { say: 'Say no when a sponsor does not fit. A betting app on a show for high schoolers costs more trust than it pays, and many states restrict those ads.' },
      {
        check: {
          ask: 'A sports betting app offers to sponsor your podcast, whose listeners are mostly high school athletes. What is the best answer?',
          replies: [
            'Decline: it does not fit an audience of minors',
            'Accept, and skip the disclosure',
            'Accept only if they pay double',
          ],
          right: 0,
          why: 'Your audience is mostly under 18. A sponsor must fit the people who trust you, and betting ads aimed at minors are restricted in many places.',
        },
      },
      {
        code: {
          title: 'Reply to the sponsor',
          kind: 'write',
          prompt: 'Write your reply to the running store: thank them, give your average downloads per episode, offer one package with a price, say each read will be clearly labeled as sponsored, and suggest a short written agreement. 4 to 8 sentences.',
          starter: 'Sure! $500. Send cash.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Gives your downloads', uses: 'download', flags: 'i' },
            { name: 'Gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'Promises a clear label (sponsored, disclosed)', uses: 'sponsored|disclos|labeled', flags: 'i' },
            { name: 'Suggests a written agreement', uses: 'agreement|in writing|contract', flags: 'i' },
          ],
          hints: [
            'Open with thanks and the show’s name, then your real average downloads per episode.',
            'Offer one package with a price, promise the "sponsored by" line at the start of each read, and offer to send a short agreement.',
          ],
          solution: 'Hello Ms. Ortiz, thank you for reaching out about sponsoring The Bench Report. Our episodes average about 3,200 downloads each in their first 30 days, mostly from students and fans near campus. To start, I can offer a four-episode package: a 60-second host-read ad in each episode and one social post, for $360. Each read will open with a clear line that the episode is sponsored by your store. I only say things I can stand behind, so I would like to visit the store before the first read. If that works for you, I will send a short written agreement with the dates, price and payment terms. Thanks again, Sam Lee.',
          review: 'A polite, professional reply: thanks, a true average-downloads figure, one clear package with a price, a promise of clear disclosure, and a written agreement. No hype.',
          after: 'Honest numbers, a clear offer and a label up front. That is how a small show earns repeat sponsors.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a host only read ads for things they would honestly recommend?',
          look: ['trust', 'listeners', 'honest', 'audience', 'disclose'],
          model: 'Listeners act on a host’s word because they trust it. If you praise something you do not believe in, and they find out, you lose that trust, and with it your audience and your value to every sponsor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A media kit is one honest page: who you are, your typical audience, what you offer and how to reach you.',
      'CPM is the cost per thousand downloads: price = CPM × downloads ÷ 1,000. Check it backward.',
      'Put every deal in writing, disclose at the start of every read, and change any claim you cannot back.',
      'Turn down sponsors that do not fit your audience, keep records of income, and get advice on bigger contracts.',
    ],
    words: [
      { term: 'media kit', means: 'a one-page summary of a show or channel for sponsors' },
      { term: 'rate card', means: 'a list of what a creator sells and the prices' },
      { term: 'CPM', means: 'cost per thousand downloads or impressions' },
      { term: 'host-read ad', means: 'an ad read by the show’s own host, in their own voice' },
      { term: 'deliverables', means: 'what a creator agrees to provide in a deal' },
    ],
    homework: {
      deed: 'Make a one-page media kit and price one package with CPM',
      how: '1. Use your own channel or podcast, or a club’s with its OK. If you have none, make a sample and label it "sample". 2. Write one page: who, what, true audience numbers, what you offer, contact. 3. Price one package with a CPM you can explain, and check it backward. 4. Write the disclosure line you would say. Do not send it to a sponsor unless you are ready. 35 minutes.',
      link: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'smb301-11',
    title: 'On the job: the monthly report to your manager',
    minutes: 13,
    goals: [
      'Tie a month’s numbers to the team’s goals with a few KPIs',
      'Find which posts did the job, using tracked links and conversion',
      'Write a one-page report that leads with the answer and the next step',
    ],
    steps: [
      {
        say: 'Today’s case. The communications director asks you, "How did our accounts do in October, and what should we do in November?" You have two days.',
        board: {
          title: 'SMB 301 · Lesson 11: The monthly report',
          lines: [
            'The case: one month of a college athletics account',
            'The tools: analytics exports and a spreadsheet',
            'Goals first, then the numbers that show them',
            'One page: what happened, why, what next',
          ],
        },
      },
      { say: 'Start with the goals, not the numbers. Ask what the department wants from social media this season: tickets sold, fans at games, donors, recruits.' },
      {
        say: 'Each goal gets one or two key numbers, called KPIs. Choose them before you open the analytics, so the data cannot choose for you.',
        board: {
          title: 'Goals and KPIs',
          lines: [
            'Sell tickets: clicks on the ticket link, tickets sold',
            'Grow the audience: new followers, reach',
            'Keep fans watching: retention, shares',
            'The same KPIs every month, so months compare',
          ],
        },
      },
      { say: 'To know which posts sold tickets, use tracked links. A UTM tag on a link tells the ticket site’s analytics where each visitor came from.' },
      { say: 'Export each platform’s data to a spreadsheet. Most analytics pages let you download a CSV file. Put every month in the same columns.' },
      {
        solve: {
          title: 'Month over month',
          prompt: 'Ticket-link clicks were 1,250 in September and 1,500 in October. What is the percent change?',
          answer: 20,
          unit: 'percent',
          accept: ['20%'],
          hints: [
            'New minus old: 1,500 − 1,250 = 250.',
            'Divide 250 by the old number, 1,250, and multiply by 100.',
          ],
          solution: '(1,500 − 1,250) ÷ 1,250 = 250 ÷ 1,250 = 0.2. 0.2 × 100 = 20%.',
          after: 'Up 20%. That is the drill from lesson 8, on real work.',
        },
      },
      { say: 'Now the harder part: why did it change? A number moves for many reasons, and only some of them are your posts.' },
      {
        say: 'Look for the causes before you claim credit. Sports audiences rise and fall with the schedule, and a good report says so.',
        board: {
          title: 'Why did it change?',
          lines: [
            'The schedule: home games, rivals, playoffs',
            'Your changes: new formats, timing, a test',
            'Outside events: news, weather, a viral moment',
            'Compare with the same month last year',
          ],
        },
      },
      {
        check: {
          ask: 'Clicks rose 20%. October had two home football games and September had none. What do you write?',
          replies: [
            'Clicks rose 20%, likely helped by two home games; I compared with last October too',
            'Our posts alone caused a 20% rise',
            'Clicks rose, so we should post the same things next month',
          ],
          right: 0,
          why: 'The schedule probably explains part of the rise. Saying so, and comparing with the same month last year, makes your report believable.',
        },
      },
      {
        lab: {
          title: 'Which post sold tickets?',
          at: 2,
          intro: 'Come to the stats board. Hana has October’s three ticket posts, with clicks and tickets from the tracked links. Let us find what worked.',
          steps: [
            {
              do: 'Read the three rows',
              see: 'A, a hype video: 600 clicks, 30 tickets. B, a graphic with the price: 400 clicks, 32 tickets. C, a player Q&A: 500 clicks, 10 tickets.',
            },
            {
              do: 'Work out A’s conversion rate',
              ask: 'What share of A’s clicks bought tickets?',
              replies: ['5%', '30%', '20%'],
              right: 0,
              why: '30 tickets ÷ 600 clicks = 0.05, or 5%. Conversion rate is the share of visitors who did the thing you wanted.',
            },
            {
              do: 'Compare B',
              see: 'B: 32 ÷ 400 = 8%. Fewer clicks, but more tickets and a higher rate. People who clicked already knew the price.',
            },
            {
              do: 'Recommend',
              ask: 'What do you tell the director?',
              replies: [
                'Try the hype video with the price on it, and test it against B',
                'Drop everything but the Q&A',
                'Clicks are all that matter, so make more like A',
              ],
              right: 0,
              why: 'A drew attention and B turned it into sales. Combining them is a sensible next test, and the tracked links will show if it works.',
            },
          ],
          record: 'In your own words: why can the post with the most clicks still sell fewer tickets?',
          after: 'Clicks are interest. Tickets are the goal. Report the one that matches the goal.',
        },
      },
      { say: 'Check your numbers before you send. Recompute one by hand, and make sure every export covers the same dates.' },
      {
        say: 'Now write it. A manager’s report fits on one page and leads with the answer, the way a news story leads with the news.',
        board: {
          title: 'A one-page report',
          lines: [
            'The headline: the one thing that matters most',
            'Three numbers, each against last month and the goal',
            'Why: the likely cause, with honest doubt',
            'Next: two things to do, one test to run',
          ],
        },
      },
      { say: 'Add a chart only if it helps. One simple line of a KPI by month says more than six colorful charts no one reads.' },
      { say: 'Be honest about bad months. A report that hides a drop loses trust when the drop is found. Say what fell, the likely cause and your fix.' },
      { say: 'Protect people’s data. Report totals, not fans’ names or messages, and follow your school’s privacy rules for anything about students.' },
      {
        check: {
          ask: 'Followers dropped 3% this month. What belongs in the report?',
          replies: [
            'The drop, a likely cause and what you will try next',
            'Nothing, since it is bad news',
            'Only the posts that did well',
          ],
          right: 0,
          why: 'A manager needs the whole picture to decide. An honest drop with a plan builds more trust than a report of only good news.',
        },
      },
      {
        code: {
          title: 'Write the top of the report',
          kind: 'write',
          prompt: 'Write the top of the October report for the director: the headline first, then numbers compared with September, one likely cause, and two next steps for November. 4 to 7 sentences.',
          starter: 'October was amazing! We crushed it.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'At least two percentages', count: '\\d+(\\.\\d+)?%', min: 2 },
            { name: 'Compares with September or last month', uses: 'September|last month', flags: 'i' },
            { name: 'Says what comes next', uses: 'November|next month|\\bnext\\b', flags: 'i' },
            { name: 'Plain words, no hype (amazing, crushed, awesome)', lacks: 'amazing|crushed|awesome', flags: 'i' },
          ],
          hints: [
            'Lead with the single most important result, with its percent change.',
            'Then the September to October numbers, the likely cause, and two concrete steps for November.',
          ],
          solution: 'Ticket-link clicks rose 20% in October, our best month this season. Clicks went from 1,250 in September to 1,500, and the two home football games likely drove much of the rise. Reach grew 8%, while followers dipped 1% after we posted less during exam week. Short game-day clips held viewers best, with 52% average retention. In November, we will put the ticket price and link in every home-game preview and keep three clips a week during exams. We will also test posting previews two days before each game instead of one.',
          review: 'A one-paragraph report top that leads with the main result, compares with September, gives an honest likely cause and two concrete next steps, in plain words.',
          after: 'A director can read that in thirty seconds and decide. That is the job.',
        },
      },
      {
        note: {
          prompt: 'Write two goals a team might have for its social media, and one KPI that would show each.',
          example: 'Sell tickets: clicks on the ticket link. Keep fans watching: average retention on game clips.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start from the goals, choose a few KPIs for them, and keep the same KPIs each month.',
      'Use tracked links and conversion rate to see which posts did the job, not just which got clicks.',
      'Look for causes beyond your posts, such as the schedule, and compare with the same month last year.',
      'Write one page that leads with the answer, is honest about drops, protects people’s data and ends with next steps.',
    ],
    words: [
      { term: 'KPI', means: 'key performance indicator: a number chosen to show progress on a goal' },
      { term: 'UTM tag', means: 'a code added to a link that tells analytics where a visitor came from' },
      { term: 'CSV', means: 'a plain file of rows and columns that spreadsheets open' },
      { term: 'conversion rate', means: 'the share of visitors who did the thing you wanted, like buying' },
      { term: 'month over month', means: 'a comparison with the month before' },
      { term: 'year over year', means: 'a comparison with the same period a year before' },
    ],
    homework: {
      deed: 'Write a one-page monthly report for a real account',
      how: '1. Pick your own account, or a public team account whose views and likes you can see. 2. Choose one goal and two KPIs. 3. In a spreadsheet, list last month’s posts and their numbers, and compare with the month before. 4. Write a one-page report: the headline, three numbers, a likely cause, two next steps. Keep both files. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'smb301-12',
    title: 'On the job: rights, corrections and a hard week',
    minutes: 13,
    goals: [
      'Clear footage, photos and music before they are posted, and log it',
      'Correct a mistake fast and in the open',
      'Protect a player who is abused online, following the plan',
    ],
    steps: [
      {
        say: 'Today’s case is a hard week in a college athletics office: a copyright complaint, a wrong post and a player under attack online, all by Friday.',
        board: {
          title: 'SMB 301 · Lesson 12: A hard week',
          lines: [
            'Monday: a photographer’s copyright complaint',
            'Wednesday: we posted the wrong score',
            'Friday: a player is abused online after a loss',
            'Tools: a clearance log, a correction policy, a plan',
          ],
        },
      },
      { say: 'Every team’s media office meets these problems. The ones that handle them well wrote their rules down before the bad day came.' },
      {
        say: 'Start with rights. Before anything is posted, someone checks: who made it, who owns it, and do we have permission for this use?',
        board: {
          title: 'Clearance check before posting',
          lines: [
            'Footage: ours, or allowed by the rights deal?',
            'Photos: ours, licensed, or with written permission?',
            'Music: licensed for this use on this platform?',
            'People: releases for ads; extra care with minors',
          ],
        },
      },
      { say: 'Teams keep a clearance log, often a spreadsheet: each photo, video and song, where it came from, the license or permission, and any limits.' },
      { say: 'Monday: a fan photographer says we posted her photo without permission. She is right. Take it down, apologize and offer to license it.' },
      { say: 'In the U.S., the DMCA lets a copyright owner send a platform a takedown notice. Repeat strikes can close an account.' },
      {
        check: {
          ask: 'A photographer says you used her photo without permission, and your clearance log has no record of it. What do you do?',
          replies: [
            'Take it down, apologize and offer to license it',
            'Leave it up, since it was already online',
            'Crop out her watermark',
          ],
          right: 0,
          why: 'Being online does not make a photo free to use. Without permission it is hers, so you remove it, own the mistake and offer to pay for a license.',
        },
      },
      {
        say: 'Wednesday: we posted the final as 3–1, but it was 3–2. Fix it fast and in the open. A correction policy says how.',
        board: {
          title: 'A correction, done right',
          lines: [
            'Fix it where it appeared, as fast as you can',
            'Say what was wrong and what is right',
            'Do not quietly delete it to hide it',
            'Log it, and find the step that failed',
          ],
        },
      },
      { say: 'Some platforms let you edit a post and show that it was edited. Others do not. If you must delete and repost, say so in the new post.' },
      {
        code: {
          title: 'Write the correction',
          kind: 'write',
          prompt: 'Your post said the women’s soccer team won 3–1. It was 3–2. Write the correction post in 1 to 3 sentences: say it was wrong, give the right score and own the error.',
          starter: 'Oops lol, it was 3-1 or whatever.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 12 and 60 words', words: [12, 60] },
            { name: 'Labels it a correction or update', uses: 'correct|update', flags: 'i' },
            { name: 'Gives the right score, 3–2', uses: '3\\s*[–-]\\s*2' },
            { name: 'Owns the error', uses: 'error|mistake|wrong|incorrect', flags: 'i' },
            { name: 'Plain, professional words (no "oops" or "lol")', lacks: '\\b(oops|lol)\\b', flags: 'i' },
          ],
          hints: [
            'Start with "Correction:" so no one misses it.',
            'Say the earlier post had the wrong score, give 3–2, and apologize in a few words.',
          ],
          solution: 'Correction: our earlier post had the wrong final score. The women’s soccer team won 3–2 over State, not 3–1. We are sorry for the error.',
          review: 'A short, plain correction that is labeled, gives the right score, says what was wrong and owns the error without jokes.',
          after: 'Short, clear and owned. Most fans respect that more than a perfect record.',
        },
      },
      {
        say: 'Friday: after a loss, a player who missed a late penalty is flooded with abuse in our comments and her messages. This is the hardest day.',
        board: {
          title: 'When a player is abused online',
          lines: [
            'Hide or remove abuse; report it to the platform',
            'Save evidence: screenshots, links, times',
            'Tell your manager; threats go to security or police',
            'Check on the player through her coach, privately',
          ],
        },
      },
      { say: 'Do not post her mistake again to "defend" her; that keeps it alive. Limit comments on that post if the platform allows, and move to the next story.' },
      {
        lab: {
          title: 'Work the crisis plan',
          at: 0,
          intro: 'Come to the demonstration table. Hana has laid out Friday night’s comments and the department’s crisis plan. Work through it in order.',
          steps: [
            {
              do: 'Read the comments',
              see: 'Under the loss: dozens of angry posts, many naming the player who missed the penalty. Three are slurs. One says the writer knows where she lives.',
            },
            {
              do: 'Choose the first action',
              ask: 'What do you do first with the threatening comment?',
              replies: [
                'Screenshot it with the time and link, then tell your manager',
                'Delete it so no one sees it',
                'Reply and warn the person',
              ],
              right: 0,
              why: 'Evidence first: once deleted it may be gone. Your manager and campus security decide what happens next, and a threat may go to police.',
            },
            {
              do: 'Open the crisis plan',
              see: 'Step 2 of the plan: "Hide abusive comments, limit replies on the post, report accounts that threaten. Do not argue. Tell the sports information director and the coach."',
            },
            {
              do: 'Decide on a public post',
              ask: 'Should the team post something?',
              replies: [
                'A short statement that abuse of athletes is not welcome, without the play',
                'A long post replaying her missed penalty',
                'Nothing, ever, whatever happens',
              ],
              right: 0,
              why: 'Many teams post a brief stand against abuse. It supports the player without spreading the moment again. The plan and your manager decide the wording.',
            },
          ],
          record: 'In your own words: what are the first three things you do when a player is threatened online?',
          after: 'Evidence, the plan, the right people. You protected her and the team.',
        },
      },
      { say: 'Many schools offer athletes support for this, from the athletics staff to counseling. Your job is to make sure the right person knows, quickly.' },
      { say: 'At the end of a hard week, write a short note: what happened, what you did, and what to change in the rules. That is how a team gets better.' },
      {
        check: {
          ask: 'A message names the player and the time of her next practice, and says to "be there." What comes first?',
          replies: [
            'Save it and tell your manager right away, so security can act',
            'Reply to the sender',
            'Wait to see if it happens again',
          ],
          right: 0,
          why: 'A specific threat is a safety matter. Keep the evidence and get it to the people who can protect her, today.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why correct a mistake in the open instead of quietly deleting it?',
          look: ['trust', 'honest', 'screenshot', 'fix', 'audience'],
          model: 'People may have already seen or shared the wrong post, and some will have screenshots. A clear correction fixes the record and shows you are honest, while a quiet delete looks like hiding and costs trust.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Clear every photo, clip and song before posting, and log where it came from and the permission you have.',
      'When you used something without permission, take it down, apologize and offer to license it.',
      'Correct mistakes fast, in the open, where they appeared, and find the step that failed.',
      'When a player is abused, save evidence, follow the plan, report it and tell your manager; threats go to security.',
    ],
    words: [
      { term: 'clearance', means: 'checking you have the right to use a photo, clip or song' },
      { term: 'license', means: 'permission, often paid, to use someone’s work in a stated way' },
      { term: 'release', means: 'a signed form giving permission to use a person’s image' },
      { term: 'takedown notice', means: 'a formal request from a copyright owner to remove a post' },
      { term: 'correction policy', means: 'written rules for how a team fixes a mistake in public' },
      { term: 'crisis plan', means: 'written steps for a team to follow when something goes badly wrong' },
    ],
    homework: {
      deed: 'Audit 10 of your posts for rights and write a correction policy',
      how: '1. Look at your last 10 posts, or 10 from a club account with its OK. 2. In a table, write for each: who made the photo, video and music, and what permission covers it. Mark any you are not sure of, and take down any you have no right to use. 3. Write a five-line correction policy you will follow. Keep both pages. 35 minutes.',
      link: 'https://www.copyright.gov/fair-use/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'smb301-13',
    title: 'Your project: plan a sports content series',
    minutes: 13,
    goals: [
      'Choose a narrow theme and an audience you can really reach',
      'Write a one-page brief with a calendar, a goal and one test',
      'Get the permissions you need before anything is filmed',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will make one real thing: a small sports content series, planned, made, checked and shown.',
        board: {
          title: 'SMB 301 · Lesson 13: Plan your series',
          lines: [
            'The project: 3 short videos and 1 podcast episode',
            'One audience, one theme, one honest angle',
            'Your own footage, with permission',
            'A goal and a test, chosen before you post',
          ],
        },
      },
      { say: 'Why a series? One video proves little. A short series on one theme shows a producer or a hiring manager that you can plan, deliver and learn.' },
      { say: 'It uses all you have learned: the hook from lesson 2, the numbers from lesson 3, the brand from lesson 4, and every drill since.' },
      {
        say: 'Start with your brand sentence from lesson 4. It decides your theme. Then pick a subject you can reach every week.',
        board: {
          title: 'Choose a subject you can reach',
          lines: [
            'Your own training: a 5K plan, a skill drill',
            'A local team or club that agrees to be filmed',
            'A sport explained: rules, tactics, history',
            'Not: game footage you do not own',
          ],
        },
      },
      { say: 'Good themes are narrow. "Sports" is not a theme. "How a high school cross-country club trains for the state meet" is.' },
      { say: 'Permission comes first. Ask the coach or club in writing. For anyone under 18 on camera, get a parent’s written permission too, and keep it.' },
      {
        check: {
          ask: 'You want to feature the local youth soccer club. What comes before you film?',
          replies: [
            'Written permission from the club, and from parents for players under 18',
            'Nothing, since the field is public',
            'Permission, but only after the videos are posted',
          ],
          right: 0,
          why: 'Ask before, in writing. Children need a parent’s permission, and a club that agreed up front will help you instead of asking you to take it down.',
        },
      },
      {
        say: 'Now the plan on one page, called a brief. Producers write one before every project, so everyone agrees on what is being made.',
        board: {
          title: 'The project brief',
          lines: [
            'Audience and theme (your brand sentence)',
            'What: 3 clips of 20–45 s, one 10–20 min episode',
            'When: a two-week calendar, posting days set',
            'Goal: one KPI, and the one thing you will test',
          ],
        },
      },
      { say: 'Pick one platform, where your audience already is. One done well beats four done badly. Posting unlisted to a few people is fine, too.' },
      { say: 'Set one goal you can measure, like average retention above 50% on your clips, and one test, like opening on action versus on a face.' },
      {
        solve: {
          title: 'Budget your time',
          prompt: 'You have 5 hours a week for two weeks. Each short clip takes 1.5 hours to plan, shoot and edit. The podcast episode takes 4 hours. After 3 clips and the episode, how many hours are left for posting and replying?',
          answer: 1.5,
          unit: 'hours',
          accept: ['1.5 hours', '1 1/2'],
          hints: [
            'Total time: 5 hours × 2 weeks = 10 hours.',
            'Work: 3 × 1.5 + 4 = 8.5 hours. Take that from 10.',
          ],
          solution: 'Total: 5 × 2 = 10 hours. Clips: 3 × 1.5 = 4.5 hours. Plus the episode, 4 hours: 8.5 hours. Left: 10 − 8.5 = 1.5 hours.',
          after: 'An hour and a half to spare. Tight, but it fits.',
        },
      },
      { say: 'That is why we plan. A project that does not fit your week does not get finished.' },
      {
        say: 'Plan your risks, too. Write one backup for each thing that could go wrong.',
        board: {
          title: 'Plan for what can go wrong',
          lines: [
            'Weather: an indoor backup shoot',
            'Permission refused: a second subject ready',
            'Storage: clear space; back up after each shoot',
            'Time: cut one clip if you must, not the deadline',
          ],
        },
      },
      {
        lab: {
          title: 'Pitch your series to Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has produced a hundred shows. Pitch him your series in one minute, and let him poke holes in it.',
          steps: [
            {
              do: 'Pitch your theme',
              see: 'You say, "It is about basketball." Leroy shakes his head. "So is half the internet. Who is it for, and what will they get from you that they cannot get anywhere else?"',
            },
            {
              do: 'Narrow it',
              ask: 'Which theme answers Leroy’s question?',
              replies: [
                'Highlights from last night’s pro games',
                'How a rec-league team of beginners learns one play in two weeks',
                'Sports and stuff',
              ],
              right: 1,
              why: 'It names an audience, a story with an end, and access you can actually get. Pro highlights belong to rights holders and have endless competition.',
            },
            {
              do: 'Show your calendar',
              see: 'Leroy runs a finger down your two weeks. "Three clips and an episode in ten hours? Tight. Where is the backup if the gym is closed?" You point to your risk list.',
            },
            {
              do: 'Answer the music question',
              ask: '"What music will you use?" he asks.',
              replies: [
                'Tracks from the platform’s library allowed for my use, or licensed music',
                'The newest hit song, since everyone uses it',
                'Whatever is playing in the gym',
              ],
              right: 0,
              why: 'Music needs a license for your use. The platform’s own library, within its rules, or properly licensed music keeps your posts up and your account safe.',
            },
          ],
          record: 'In your own words: what changed in your pitch after Leroy’s questions?',
          after: 'Narrow, reachable, licensed and on a calendar. That is a pitch a producer says yes to.',
        },
      },
      {
        check: {
          ask: 'Which goal can you actually measure?',
          replies: [
            'Average retention above 50% on my clips',
            'Make the videos really good',
            'Go viral',
          ],
          right: 0,
          why: 'A goal with a number and a measure tells you, at the end, whether you hit it. "Really good" and "viral" cannot be checked or planned for.',
        },
      },
      { say: 'Today’s homework is the plan, in real life: the brief, the calendar and the permission request, in writing. Next lesson you make it.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write the brief for your series: the audience, the theme, what you will make, when you will post, the permission you have or will get, your one goal and your one test. 5 to 9 sentences.',
          starter: 'I will make some videos about sports.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names the audience ("for …")', uses: '\\bfor\\b', flags: 'i' },
            { name: 'Plans short videos or clips', uses: 'video|clip', flags: 'i' },
            { name: 'Plans a podcast episode', uses: 'podcast|episode', flags: 'i' },
            { name: 'Mentions permission', uses: 'permission|consent', flags: 'i' },
            { name: 'States a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'States a test', uses: '\\btest\\b', flags: 'i' },
          ],
          hints: [
            'Begin: "My series is for [audience] who want [what]." Then the theme and what you will make.',
            'Then the posting days, the permission, "My goal is …" with a number, and "My test is …".',
          ],
          solution: 'My series is for high school runners who want to train smarter for cross-country. The theme is how our local club prepares for the state meet, told through three short videos and one podcast episode. I have written permission from the coach, and parents of runners under 18 will sign a consent form before we film. Each clip will be 30 to 45 seconds, vertical and captioned, and the episode will be a 15-minute interview with the coach. I will post clips on Tuesday, Thursday and Saturday of the first week and release the episode the next Tuesday. My goal is an average retention above 50% on the clips. My test is to open one clip on a runner’s face and two on the action, then compare. If it rains on shoot day, I will film the indoor strength session instead.',
          review: 'A one-page brief: a named audience and narrow theme, what will be made, a posting calendar, written permission, one measurable goal, one test and a backup plan.',
          after: 'That is a brief you could hand to a producer. Now go get the permissions.',
        },
      },
      {
        note: {
          prompt: 'Write your brand sentence again, and under it your series theme in ten words or fewer.',
          example: 'I help young runners train smarter with short, honest videos. Theme: how our club gets ready for state.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your project is a small series: three short clips and one podcast episode, on one narrow theme for one audience.',
      'Get written permission first, and a parent’s for anyone under 18. Use only footage and music you may use.',
      'Write a one-page brief: audience, theme, what, when, one measurable goal and one test.',
      'Budget your hours and plan a backup for weather, refusals, storage and time.',
    ],
    words: [
      { term: 'brief', means: 'a one-page plan that says what a project will make, for whom and when' },
      { term: 'theme', means: 'the one focused subject that ties a series together' },
      { term: 'pitch', means: 'a short spoken case for a project, made to win a yes' },
      { term: 'consent form', means: 'a signed permission to film and publish a person' },
    ],
    homework: {
      deed: 'Write your series brief, a two-week calendar and a permission request',
      how: '1. Write your one-page brief. 2. Make a two-week calendar in a spreadsheet or on paper: shoot days, edit days, posting days. 3. Write and send a short permission request to the coach, club or person you will film; for anyone under 18, include a line for a parent to sign. If you film only yourself, write a one-line note saying so. 4. List three risks and a backup for each. Keep it all. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'smb301-14',
    title: 'Your project: make it and post it',
    minutes: 13,
    goals: [
      'Shoot your clips in a batch from a shot list, with backups',
      'Edit and check each piece against your pre-post checklist',
      'Post on your calendar and keep a production log',
    ],
    steps: [
      {
        say: 'Today you make it. The plan is written. Now you shoot, record, edit and post, and keep a log as you go.',
        board: {
          title: 'SMB 301 · Lesson 14: Make it',
          lines: [
            'Shoot in a batch, from your shot list',
            'Record the episode after a sound check',
            'Edit: the hook first, captions checked',
            'Post on your calendar; log every step',
          ],
        },
      },
      { say: 'Batch your shooting, as you learned in lesson 2. One trip to practice can give you all three clips if your shot list is ready.' },
      {
        say: 'Make a shot list for each clip: the hook shot, the payoff shots, the closing shot, and extra footage you can cut to.',
        board: {
          title: 'Shot list for one clip',
          lines: [
            'Hook: the action, close, about 3 s',
            'Payoff: two or three shots that show the idea',
            'Close: a face, a result, a line',
            'B-roll: 5–10 s of extra shots to cut to',
          ],
        },
      },
      { say: 'B-roll is extra footage of the scene: feet on the track, a ball in the net, a coach’s whistle. It saves an edit when a shot is shaky.' },
      { say: 'Back up after every shoot. Copy the files to a computer or a cloud folder before you edit. A lost phone should not mean a lost project.' },
      { say: 'Record the episode by Leroy’s rules from lesson 7: a soft room, the mic a hand’s width away, a test first, and consent said on the recording.' },
      {
        check: {
          ask: 'Your podcast guest is 16. What do you need before you publish the interview?',
          replies: [
            'Permission from a parent or guardian, as well as the guest',
            'Nothing, if the guest agrees',
            'Only the coach’s permission',
          ],
          right: 0,
          why: 'A minor cannot give full consent alone. Get a parent’s or guardian’s permission in writing, and keep it with your project files.',
        },
      },
      {
        lab: {
          title: 'Edit your first clip with Leroy',
          at: 1,
          intro: 'Come to the broadcast desk. Load your first clip’s footage. Leroy will sit beside you while you cut it.',
          steps: [
            {
              do: 'Scrub through your footage',
              see: 'You have four minutes: a warm-up, the drill run five times, the coach’s explanation and one runner’s grin at the end. The best run is the fourth.',
            },
            {
              do: 'Pick the hook',
              ask: 'Which shot opens the clip?',
              replies: [
                'The fourth run, at its fastest moment',
                'The warm-up, to set the scene',
                'The coach saying hello',
              ],
              right: 0,
              why: 'Open on the action at its best. The warm-up and the coach can follow once the viewer has a reason to stay.',
            },
            {
              do: 'Add and read the captions',
              see: 'The auto captions turned the drill’s name, "A-skips," into "a ships." You fix it and check the coach’s name against your permission form.',
            },
            {
              do: 'Watch it with the sound off',
              ask: 'With no sound, can a viewer follow it?',
              replies: [
                'Yes: the captions and the action carry it',
                'No, but everyone watches with sound on',
                'It does not matter',
              ],
              right: 0,
              why: 'Many people watch muted. If the captions and the pictures tell the story alone, the clip works for everyone.',
            },
          ],
          record: 'In your own words: what did you cut to get from four minutes to your clip?',
          after: 'That is a finished clip. Two more and the episode, and you have a series.',
        },
      },
      {
        solve: {
          title: 'Will it fit?',
          prompt: 'Your clip has a 3-second hook, three payoff shots of 6 seconds each and a 4-second close. How many seconds long is it?',
          answer: 25,
          unit: 'seconds',
          hints: [
            'The payoff shots: 3 × 6 seconds.',
            '3 + 18 + 4 = ?',
          ],
          solution: 'Hook 3 s + payoff 3 × 6 = 18 s + close 4 s = 25 seconds.',
          after: 'Twenty-five seconds: inside your plan of 20 to 45.',
        },
      },
      {
        say: 'Before you post, run the checklist you built in this class. Every item, every time.',
        board: {
          title: 'Pre-post checklist',
          lines: [
            'Hook in the first 3 seconds?',
            'Captions match the words; names spelled right?',
            'Permission and music license in my log?',
            'Any sponsor or free gift disclosed at the start?',
            'Would I be fine if the person in it saw it?',
          ],
        },
      },
      { say: 'Write a caption for each post: one clear line on what it is, a question that invites replies, and a few relevant hashtags at most.' },
      {
        say: 'Keep a production log as you go. In lesson 16 it becomes the story of how you made it.',
        board: {
          title: 'Your production log',
          lines: [
            'The date and the task',
            'How long it took',
            'What went wrong, and the fix',
            'Where the files and permissions are kept',
          ],
        },
      },
      { say: 'Post on your calendar days. If one slips, post it the next day and note why. Do not post all three at once to catch up.' },
      { say: 'Not ready to post in public? Post unlisted or private and send the link to five people. Their honest reactions are your data.' },
      { say: 'Reply to the first comments within a day. Early conversation tells you what people want, and shows them a real person is there.' },
      {
        check: {
          ask: 'You fall a day behind your calendar. What is best?',
          replies: [
            'Post the clip a day late and note it in your log',
            'Post all three clips at once',
            'Skip that clip entirely',
          ],
          right: 0,
          why: 'A day late is fine. Dumping everything at once buries each piece, and skipping one breaks the series. The log keeps the honest record.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why keep a production log while you make the series?',
          look: ['time', 'problems', 'learn', 'story', 'interview', 'next'],
          model: 'The log shows how long each part really took and what went wrong, so I can plan the next project better. It also gives me true details to tell in an interview about how I made it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Shoot in a batch from a shot list with B-roll, and back up the files after every shoot.',
      'Record with a sound check and consent on tape; a guest under 18 needs a parent’s permission.',
      'Edit hook-first, fix every caption by hand, and run the pre-post checklist every time.',
      'Post on your calendar, reply to early comments, and keep a production log.',
    ],
    words: [
      { term: 'B-roll', means: 'extra footage of the scene, used to cut away from the main shot' },
      { term: 'production log', means: 'a dated record of what you did, how long it took and what went wrong' },
      { term: 'unlisted', means: 'a post that only people with the link can see' },
      { term: 'backup', means: 'a second copy of your files, kept somewhere else' },
    ],
    homework: {
      deed: 'Shoot, edit and post your first clip, and record your episode',
      how: '1. Shoot all three clips in one session from your shot list, with permission in hand. 2. Back up the files. 3. Edit your first clip, fix the captions by hand and run the pre-post checklist. 4. Post it on your calendar day, public or unlisted. 5. Record the episode after a sound check. 6. Log every step with the time it took. 45 minutes, plus the shoot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'smb301-15',
    title: 'Your project: check the numbers and improve it',
    minutes: 13,
    goals: [
      'Build a results table and check it against your goal',
      'Get honest feedback from viewers and read it with the numbers',
      'Make one focused fix and record whether it worked',
    ],
    steps: [
      {
        say: 'Your series is out, or partly out. Today you check it like a pro: the numbers, the comments, your checklist, and honest outside opinions.',
        board: {
          title: 'SMB 301 · Lesson 15: Check and improve',
          lines: [
            'Numbers at the same post age (7 days)',
            'Compare with your goal and your test',
            'Read the comments and ask three people',
            'Fix one thing, then make the next piece',
          ],
        },
      },
      { say: 'Use what you practiced in lesson 8: the same measure, the same post age, and the median next to the average.' },
      {
        say: 'Make a small table in a spreadsheet. One row a post, with columns for views, average watch time, retention, shares and comments.',
        board: {
          title: 'Your results table',
          lines: [
            'Post | views | avg watch | retention | shares',
            'The same age for each: 7 days after posting',
            'A row for your goal',
            'A note column: what was different',
          ],
        },
      },
      {
        solve: {
          title: 'Did you hit your goal?',
          prompt: 'Your three clips are 30, 40 and 25 seconds long. Viewers watched an average of 18, 16 and 15 seconds. Find each clip’s retention, then the average of the three, as a percent.',
          answer: 53.3,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['53.33%'],
          hints: [
            'Retention = watch time ÷ length: 18 ÷ 30, 16 ÷ 40, 15 ÷ 25.',
            'That is 60%, 40% and 60%. Add them and divide by 3.',
          ],
          solution: '18 ÷ 30 = 60%. 16 ÷ 40 = 40%. 15 ÷ 25 = 60%. (60 + 40 + 60) ÷ 3 = 160 ÷ 3 ≈ 53.3%.',
          after: 'About 53%. Your goal was above 50%. You made it, just.',
        },
      },
      { say: 'But an average hides things. Look at each clip. The 40-second clip held only 40%. Why?' },
      { say: 'Watch it as a stranger would, and find the second where you would leave. Your platform’s retention graph often shows the exact drop.' },
      {
        check: {
          ask: 'Your test: one clip opened on a face, two on action. The face clip had lower retention. What can you honestly say?',
          replies: [
            'It is a hint, but three clips are too few to be sure',
            'Faces never work',
            'Action always wins on every platform',
          ],
          right: 0,
          why: 'Three posts are a tiny sample, and the face clip was also the longest. Note the hint, and test it again on later posts before you call it a rule.',
        },
      },
      {
        say: 'Numbers tell you what happened. People tell you why. Ask three viewers three questions, and write down their own words.',
        board: {
          title: 'Three questions for viewers',
          lines: [
            'Where did you stop paying attention?',
            'What would you tell a friend it was about?',
            'What would make you watch the next one?',
            'Write their words, not your summary',
          ],
        },
      },
      { say: 'Ask people who will be honest, not only friends who say "great." Thank them. Do not argue with what they felt.' },
      {
        lab: {
          title: 'Read your results with Hana',
          at: 2,
          intro: 'Come to the stats board. Hana has put your results table up. Read it with her, the way you would with a manager.',
          steps: [
            {
              do: 'Read your table',
              see: 'Clip 1 (action open, 30 s): 60%, 4 shares. Clip 2 (face open, 40 s): 40%, 1 share. Clip 3 (action open, 25 s): 60%, 6 shares. Episode: 41 plays, median listen 11 of 15 minutes.',
            },
            {
              do: 'Choose what to fix',
              ask: 'Which piece needs work first?',
              replies: [
                'Clip 2: the longest, with the lowest retention',
                'Clip 3, the best one',
                'The episode, since 41 plays is small',
              ],
              right: 0,
              why: 'Clip 2 lost the most viewers. The episode held its listeners well for a small audience. Fix where people are leaving.',
            },
            {
              do: 'Read the comments on clip 2',
              see: 'Two comments: "The middle part lost me" and "Too much talking." Your log says the coach talks for 14 seconds in the middle.',
            },
            {
              do: 'Pick the fix',
              ask: 'What one change do you make?',
              replies: [
                'Trim the coach’s slow middle',
                'Add music, a new intro and a new title',
                'Post it again, unchanged, at a new time',
              ],
              right: 0,
              why: 'Both comments point to the middle. One focused fix answers them; changing everything at once would hide what worked.',
            },
          ],
          record: 'In your own words: what did the numbers show, and what did the comments add?',
          after: 'The numbers found the spot, and the viewers said why. That is how real teams improve.',
        },
      },
      {
        say: 'Now improve. Pick one change from the numbers and the feedback, make it and note it. One change, so you can see if it worked.',
        board: {
          title: 'One fix, done right',
          lines: [
            'The problem: where viewers left',
            'The change: one thing only',
            'The result: compare after the same 7 days',
            'Log it with the date',
          ],
        },
      },
      { say: 'Run your checklist again: captions, names, permissions, disclosures. A late catch is still a catch. Fix it the open way, from lesson 12.' },
      { say: 'Small numbers are normal for a new account. A hundred real viewers who stay are a good start. Judge yourself on what you learned.' },
      { say: 'If your numbers are tiny or private, your viewers’ answers are your data. That is honest, and it is how many creators start.' },
      { say: 'Lesson 16 is the finish. Today’s fix is what you will talk about in an interview: what you saw, what you changed, what happened.' },
      {
        check: {
          ask: 'Feedback says your episode’s first five minutes drag. What do you do?',
          replies: [
            'Tighten the opening and move the best moment up',
            'Add a longer intro',
            'Ignore it; listeners will skip ahead',
          ],
          right: 0,
          why: 'Most listeners decide early whether to stay. Cut the slow start and lead with your strongest moment, the way a cold open does.',
        },
      },
      {
        code: {
          title: 'Write your improvement note',
          kind: 'write',
          prompt: 'Write a note for your log: what your numbers showed, what viewers said, the one change you made and what you will watch next. 4 to 6 sentences, with at least one number.',
          starter: 'It went ok.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Has at least one number', uses: '\\d' },
            { name: 'Reports what viewers said', uses: 'said|told|feedback|comment|viewers', flags: 'i' },
            { name: 'Names the change you made', uses: 'change|cut|trimmed|moved|fixed', flags: 'i' },
            { name: 'Says what you will watch next', uses: '\\bnext\\b', flags: 'i' },
          ],
          hints: [
            'Start with the result against your goal, then the clip that did worst and where viewers left.',
            'Then what people said, the one change, and "Next I will compare …".',
          ],
          solution: 'My three clips averaged 53% retention, just above my goal of 50%. The 40-second clip held only 40%, and viewers left during its slow middle. Two of the three people I asked said the coach’s part went on too long. I trimmed that section from 14 seconds to 6 and posted the clip as a new version. Next I will compare its retention after seven days with the first version.',
          review: 'An honest log note: the result against the goal, where viewers left, what people said, one focused change, and what will be measured next.',
          after: 'That note is half of your case study already.',
        },
      },
      {
        note: {
          prompt: 'Write the one change you will make, and the number that will tell you if it worked.',
          example: 'Trim clip 2’s middle to 6 seconds. It worked if its retention after seven days is above 50%.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Put every post in a results table at the same age, and compare with your goal. Look at each piece, not only the average.',
      'A test on three posts is a hint, not a rule. Test again before you decide.',
      'Numbers show where people left; ask honest viewers why, and write down their words.',
      'Make one focused fix, log it, and measure it the same way.',
    ],
    words: [
      { term: 'results table', means: 'a spreadsheet of each post and its numbers, side by side' },
      { term: 'retention graph', means: 'a chart showing how many viewers are still watching at each second' },
      { term: 'feedback', means: 'what real viewers tell you about your work, in their own words' },
      { term: 'sample size', means: 'how many posts or people a result is based on' },
    ],
    homework: {
      deed: 'Build your results table, ask 3 viewers and make one fix',
      how: '1. Seven days after posting, fill a results table with every piece of your series. 2. Compare with your goal and your test. 3. Ask three honest viewers the three questions and write their answers. 4. Make one change to the weakest piece and post the new version or apply it to the next one. 5. Write your improvement note in your log. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'smb301-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the series and write a one-page case study with real results',
      'Name the project on a résumé and tell it in a 60-second interview story',
      'Choose what to learn next in sports media',
    ],
    steps: [
      {
        say: 'Last lesson of SMB 301. Today you finish the series, write it up as a case study, and learn to talk about it to someone who might hire you.',
        board: {
          title: 'SMB 301 · Lesson 16: Finish and show',
          lines: [
            'Finish: the last piece posted and logged',
            'A one-page case study: goal, work, results, lesson',
            'A résumé line and a 60-second interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Finished means finished: every piece posted, the log complete, the permission forms filed, and a thank-you sent to everyone who helped.' },
      {
        say: 'A case study is how media people show their work. One page, four parts, with links to the real posts.',
        board: {
          title: 'A one-page case study',
          lines: [
            'The goal: audience, theme, the number you aimed for',
            'The work: what you made, and how',
            'The results: real numbers and what people said',
            'The lesson: what you changed, what you would do next',
          ],
        },
      },
      { say: 'Use your real numbers, even small ones. "Three clips, 53% average retention, one fix that lifted the weakest" is honest and it impresses.' },
      { say: 'Put it where people can see it: a simple portfolio page, a shared document or your own site, with the clips linked or embedded.' },
      {
        say: 'A résumé line starts with a strong verb, says what you made, and ends with a result. Numbers help when they are true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: planned, produced, edited, grew, wrote',
            'What: the series, its parts, its audience',
            'Result: a number or a clear outcome',
            'True, and something you can talk about',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Planned and produced a 4-part sports video and podcast series; 53% avg. retention',
            'Did some social media',
            'Very passionate about sports content',
          ],
          right: 0,
          why: 'It starts with verbs, says what you made and gives a true result. The others say nothing a hiring manager can check or ask about.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did and the result. Many interviewers call this the STAR method.' },
      { say: 'Practice it aloud with a timer. Sixty seconds is about 150 spoken words. Cut anything that does not lead to the result.' },
      {
        lab: {
          title: 'Rehearse your interview story',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy will record you telling your project story, then play it back. Tell it as you would to a hiring manager.',
          steps: [
            {
              do: 'Tell your story into the mic',
              see: 'Leroy stops the clock at 1 minute 25 seconds. The first 30 seconds were about why you love running. The result comes at the very end.',
            },
            {
              do: 'Decide what to cut',
              ask: 'What should go first to get under a minute?',
              replies: [
                'The long opening about why you love running',
                'The number for your result',
                'What you learned',
              ],
              right: 0,
              why: 'One sentence on why you cared is enough. The listener wants the project, the action and the result, and those are what they remember.',
            },
            {
              do: 'Tell it again',
              see: 'This time it runs 58 seconds. The result, 53% retention and the fix that lifted the weakest clip, lands clearly. Leroy nods.',
            },
            {
              do: 'Take a follow-up question',
              ask: 'Leroy asks, "What would you do differently?" Which answer is best?',
              replies: [
                'Shoot more B-roll for smoother edits, and test one change earlier',
                'Nothing; it was perfect',
                'Buy a more expensive camera',
              ],
              right: 0,
              why: 'A specific, honest change shows that you learn from your work. Interviewers trust that more than a claim of perfection.',
            },
          ],
          record: 'In your own words: what made your second telling better than the first?',
          after: 'Under a minute, a result, a lesson. You are ready for that question.',
        },
      },
      {
        code: {
          title: 'Your interview story',
          kind: 'write',
          prompt: 'Write your 60-second answer to "Tell me about a project you are proud of," about your series. Use situation, task, action and result, with one real number and one thing you learned. 5 to 8 sentences.',
          starter: 'I made videos. They were good.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 80 and 170 words (about a minute aloud)', words: [80, 170] },
            { name: 'Has a real number', uses: '\\d' },
            { name: 'Says what you learned', uses: 'learn|lesson', flags: 'i' },
            { name: 'Names the series, clips or episode', uses: 'series|clips?|episode', flags: 'i' },
            { name: 'Told in your own voice ("I")', uses: '\\bI\\b' },
          ],
          hints: [
            'Situation and task: what you set out to do and for whom. Action: what you made and how.',
            'Result: your real number and the fix. Then one sentence: "I learned that …"',
          ],
          solution: 'Last month I wanted to show I could run a small content project from start to finish. I planned a four-part series for high school runners about how our local club trains for the state meet. I got written permission from the coach and parents, then shot three short clips and recorded a 15-minute episode with the coach. My goal was 50% average retention, and the clips averaged 53%. One clip held only 40%, so I asked viewers why, trimmed its slow middle and posted a new version that held 55%. I learned that numbers show where people leave, but only people tell you why. Next I want to get better at audio editing for the podcast.',
          review: 'A one-minute STAR story in the first person: the situation and task, the actions, a true result with a number, and a real lesson. No padding.',
          after: 'That is a story a hiring manager remembers. Say it aloud until it feels like yours.',
        },
      },
      {
        say: 'What to learn next depends on where you want to go. Here are four common paths, with a first step for each.',
        board: {
          title: 'What to learn next',
          lines: [
            'Video: a free editor such as DaVinci Resolve',
            'Audio: noise cleanup and loudness in Audacity',
            'Data: spreadsheets, then a sports analytics class',
            'Business: rights, sponsorship and contracts',
          ],
        },
      },
      { say: 'Keep making. One series is a start. A portfolio of three finished projects, each with a case study, opens more doors than a follower count.' },
      { say: 'Many sports media careers start small: a college athletics office, a minor-league team, a local station. Your case study is your proof.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the best answer?',
          replies: [
            'A real problem, what you did about it and what you learned',
            'Say that nothing went wrong',
            'Blame the platform’s algorithm',
          ],
          right: 0,
          why: 'Every real project has problems. Naming one and showing how you fixed it proves you can be trusted with the next one.',
        },
      },
      { say: 'Thank you for this class. You can follow the money, make the content, read the numbers and do it honestly. Now go make the next one.' },
      {
        note: {
          prompt: 'Write the one skill from this class you most want to grow, and the first step you will take this month.',
          example: 'Audio editing. This month I will clean up my episode in Audacity and get its loudness right.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish properly: everything posted, the log complete, permissions filed and thank-yous sent.',
      'A one-page case study shows the goal, the work, the real results and the lesson, with links.',
      'A résumé line is verb, what and result. An interview story is situation, task, action and result, in about a minute.',
      'Keep making: pick a path, take a first step this month, and build a portfolio of finished projects.',
    ],
    words: [
      { term: 'case study', means: 'a one-page story of a project: goal, work, results and lesson' },
      { term: 'portfolio', means: 'a collection of your finished work that others can see' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'résumé line', means: 'one line on a résumé naming what you did and its result' },
    ],
    homework: {
      deed: 'Finish your series and publish a one-page case study',
      how: '1. Post the last piece and complete your log. 2. File your permission forms and send a thank-you to everyone who helped. 3. Write a one-page case study with goal, work, results and lesson, linking each post. Put it on a portfolio page or a shared document. 4. Add one résumé line. 5. Record your 60-second interview story on your phone. Keep all of it. 45 minutes.',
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
  {
    ask: 'A news story reports a media rights deal worth $55 billion over 10 years. What is its average value per year?',
    replies: [
      '$550 million',
      '$5.5 billion',
      '$55 billion',
      '$5.5 million',
    ],
    right: 1,
    why: '$55 billion ÷ 10 years = $5.5 billion a year. It is an average: deals often start lower and rise each year.',
  },
  {
    ask: 'Retention on your clips went from 40% last month to 48% this month. Which statement is accurate?',
    replies: [
      'It went up 48%',
      'It went down 8 points',
      'It went up 8%, and that is the only way to say it',
      'It went up 8 percentage points, a 20% rise',
    ],
    right: 3,
    why: '48 − 40 = 8 percentage points. As a percent change, 8 ÷ 40 = 0.2, or 20%. Say which one you mean.',
  },
  {
    ask: 'Five posts got 200, 220, 250, 240 and 5,000 views. Which number best describes a typical post?',
    replies: [
      'The median, 240',
      'The average, 1,182',
      'The highest, 5,000',
      'The total, 5,910',
    ],
    right: 0,
    why: 'Sorted, the middle value is 240. One big hit pulls the average far above any normal post, so put the median beside it.',
  },
  {
    ask: 'A sponsor agrees to a $20 CPM. Your episodes average 5,000 downloads. What is the price of one ad read?',
    replies: [
      '$1,000',
      '$250',
      '$100',
      '$20',
    ],
    right: 2,
    why: 'CPM is the cost per 1,000 downloads. 5,000 ÷ 1,000 = 5, and 5 × $20 = $100.',
  },
  {
    ask: 'Your phone’s auto captions spelled a player’s name wrong in a clip. What should you do before posting?',
    replies: [
      'Leave it, since viewers will guess',
      'Delete all the captions',
      'Tell viewers to turn the sound on',
      'Fix it, and check every name and number against the roster',
    ],
    right: 3,
    why: 'Auto captions are a draft. Names and numbers are the facts people share, so check each one against the roster and the official result.',
  },
  {
    ask: 'A photographer says your team account used her photo without permission, and your clearance log has no record of it. What do you do?',
    replies: [
      'Crop out her watermark and keep it up',
      'Take it down, apologize and offer to license it',
      'Leave it up, since it was online already',
      'Block her account',
    ],
    right: 1,
    why: 'Being online does not make a photo free to use. Remove it, own the mistake and offer to pay for a license.',
  },
  {
    ask: 'Your team’s account posted the wrong final score. What is the right way to handle it?',
    replies: [
      'Correct it openly where it appeared, with the right score and a short apology',
      'Delete it quietly and hope no one noticed',
      'Wait a day to see if anyone complains',
      'Blame the official scorer in a new post',
    ],
    right: 0,
    why: 'People may have seen and shared it already. A fast, open correction fixes the record and keeps trust; a quiet delete looks like hiding.',
  },
  {
    ask: 'Which audience number belongs in an honest podcast media kit for sponsors?',
    replies: [
      'Your single best episode ever',
      'All downloads since the show began',
      'Average downloads per episode in its first 30 days',
      'Your followers on every platform added together',
    ],
    right: 2,
    why: 'A sponsor buys a typical episode, so give a typical number over a stated window. Best-ever or all-time totals mislead.',
  },
  {
    ask: 'After a loss, a comment on your team’s post threatens a player and names where she practices. What comes first?',
    replies: [
      'Reply to the sender with a warning',
      'Delete it at once and forget it',
      'Ignore it, since it is only words',
      'Save a screenshot and tell your manager right away, so security can act',
    ],
    right: 3,
    why: 'A threat is a safety matter. Keep the evidence and get it to the people who can protect her, under the team’s plan.',
  },
  {
    ask: 'You finished a small sports content series. What belongs in its one-page case study?',
    replies: [
      'Only the nicest comments you received',
      'The goal, the work, the real results and what you learned',
      'Bigger numbers than you got, to impress',
      'A list of every app on your phone',
    ],
    right: 1,
    why: 'A case study shows a hiring manager how you think: what you aimed for, what you did, honest results and the lesson.',
  },
];
