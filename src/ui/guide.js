// The Village Charter: the rules of the realm, posted by the path.
// Every number here is read from config.js at render time, so re-tuning the
// game can never leave the charter lying. Only the prose is fixed.
import { CONFIG } from '../state/config.js';
import { hourWords } from '../scene/cartday.js';


const FIRE_LINES = {
  embers: 'cold embers',
  small: 'a small flame',
  healthy: 'a healthy fire',
  roaring: 'a roaring blaze',
};

// streak ranges recomputed from the tier table
function fireRows() {
  const tiers = [...CONFIG.campfireTiers].sort((a, b) => a.minStreak - b.minStreak);
  return tiers
    .map((t, i) => {
      const next = tiers[i + 1];
      const range = !next
        ? `${t.minStreak}+ days`
        : t.minStreak === next.minStreak - 1
          ? `${t.minStreak} day${t.minStreak === 1 ? '' : 's'}`
          : `${t.minStreak}–${next.minStreak - 1} days`;
      return `<div class="kv"><span>${range}</span><span class="v">${FIRE_LINES[t.name] ?? t.name}</span></div>`;
    })
    .join('');
}

// walk the diminishing-returns curve until it hits zero
function dummyRows() {
  const rows = [];
  let start = 0;
  let xp = CONFIG.dummy.xpForHit(0);
  for (let h = 1; h <= 500 && xp > 0; h++) {
    const v = CONFIG.dummy.xpForHit(h);
    if (v === xp) continue;
    rows.push(`<div class="kv"><span>blows ${start + 1}–${h}</span><span class="v">${xp} Athleticism XP each</span></div>`);
    start = h;
    xp = v;
  }
  rows.push(`<div class="kv"><span>beyond that</span><span class="v">nothing till the morrow</span></div>`);
  return rows.join('');
}

export function renderGuide(guideBody) {
  const R = CONFIG.rewards;
  const ST = CONFIG.stamina;
  const SL = CONFIG.sleep;
  const king = CONFIG.ranks[CONFIG.ranks.length - 1];

  const rankRows = CONFIG.ranks
    .map(
      (r, i) =>
        `<div class="kv"><span>${r.title}</span><span class="v">${
          i === 0 ? 'where all begin' : `${r.totalLevels} virtue levels`
        }</span></div>`
    )
    .join('');

  const controls = [
    ['W A S D', 'walk'],
    ['Shift', 'sprint'],
    ['Space', 'jump — the road is ever free'],
    ['C (held)', 'crouch'],
    ['double-tap a direction', `dodge-roll (${ST.dodgeCost} stamina)`],
    ['left click or F', `swing thy stick (${ST.attackCost} stamina)`],
    ['mouse &amp; wheel', 'turn the eye, draw it near — a touchpad glides and pinches the same'],
    ['← → ↑ ↓', 'no mouse? the arrows turn the eye and tilt it'],
    ['− and =', 'draw the eye back, and near'],
    ['E', 'the one key — the nearest thing in reach answers'],
    ['M', `the map of ${CONFIG.realm.kingdom}, with ${CONFIG.realm.village} upon it`],
    ['Esc', 'close a panel, free the mouse'],
  ]
    .map(([k, v]) => `<div class="kv"><span><b>${k}</b></span><span class="v">${v}</span></div>`)
    .join('');

  // the neighbours: twenty-four houses, and the folk who are at home in them (src/folk/)
  const folkSection = CONFIG.folk?.flaxwife
    ? `<div class="sheet-section">
        <h2>Thy Neighbors</h2>
        <p class="muted">Four-and-twenty houses stand about the green and down the lanes, and there is
        someone at home in every one. At the flax garth, where dyed yarn hangs under the eaves, a woman sits
        sewing at her door: come near and she will speak to thee, and ask thy name (it is thine to
        rewrite after, in the Tome). At the clerk&#8217;s house on the north knoll his wife,
        ${CONFIG.folk.clerkwife?.name ?? 'the clerk’s wife'}, shells peas on the bench by the rose: she keeps the
        household&#8217;s purse, and will cut what coin came in, went out or was put by today into her
        tally — that is, into the clerk&#8217;s day book. When either is within, knock — E at her door —
        and she will come (though once the clerk&#8217;s wife is asleep, from
        ${hourWords(CONFIG.folk.clerkwife?.sleeps ?? 22)} till ${hourWords(CONFIG.folk.clerkwife?.up ?? 6.5)}, no knock wakes her). They are friends, not quests: a talk earns no XP and no coin.</p>
        <p class="muted">The woman of the flax garth sees the board on her way past. Visit her and she may
        speak of a deed of thine that slipped — gently, once a day — and she is glad when one that slipped
        is done at last.</p>
        ${CONFIG.folk.thatcher ? `<p class="muted">By the field lane the thatcher is new-laying his own roof, a
        course a day from first light: watch it fill with gold straw as the days go by. Call up to him and he
        comes down his ladders; of an evening he sits at his door pointing spars, and at night a knock brings
        him. He has sayings, not rewards — a talk with him earns nothing either.</p>` : ''}
        <p class="muted">In the other houses live the rest of the village, one-and-twenty of them: the reeve
        and the alewife, the potter and the wright, a ploughman, a dairymaid, a baker, a shepherd, a collier
        up at the wood&#8217;s edge and more. By day each is out at their work about the yard; of an evening
        they take their ease by the door; at night they are within, and a knock gets only a word through the
        door. Greet one — E — and they will tell thee who they are. After that, ask what they are about, what
        the village&#8217;s news is, and the one question each has an answer of their own to: they see how
        thy day stands, and say so plainly. It earns no XP and no coin; a village is only folk who know each
        other&#8217;s names.</p>
      </div>`
    : '';

  // the chapwoman's section draws itself only while a shop exists in the config
  const marketSection = CONFIG.shop
    ? `<div class="sheet-section">
        <h2>The Chapwoman&#8217;s Cart</h2>
        <p class="muted">Every day a chapwoman keeps her cart by the path from
        ${hourWords(CONFIG.shop.opens)} till ${hourWords(CONFIG.shop.closes)}. She leads her mule up the east
        road a little before she opens, and on down the west road when she shuts. She deals in comfort
        and swagger for coin — but virtue is not for sale, at any price. No XP, no streak, no stamina
        changes hands at her cart.</p>
        ${
          CONFIG.chest
            ? `<p class="muted">Her bread keeps in the larder of the chest by thy cot — up to
              ${CONFIG.chest.larderCap} loaves — and a loaf eaten there mends every wound. Thy weapons
              hang on the peg rack by thy door (E): thou carriest one and choosest which, or hangest
              them all up to walk about empty-handed.</p>`
            : ''
        }
      </div>`
    : '';

  // likewise the field: drawn only while there is a farm in the config
  const FM = CONFIG.farm;
  const farmSection = FM
    ? `<div class="sheet-section">
        <h2>The Miller&#8217;s Strip</h2>
        <p class="muted">Out past the granary to the north-east, at the end of a cart track and
        behind a rail fence, lies the miller&#8217;s wheat strip, and honest work on it is paid in coin. One job a day, each in
        its turn — till, sow, weed, reap — and a job is all ${FM.rows} ridges. E at a ridge and he goes to its
        head and works his way along it to the other end; a step away stops him, and what is done stays done. The crop
        grows only across the days thou turnest up; a day missed costs nothing but the day.</p>
        <p class="muted" style="margin-top:8px">The plough laid by outside the gate does the tilling quicker than the hoe.
        E at its handles takes them, and it goes before thee: W walks it on, A and D bring it round, S draws it back.
        Wheel it in at the gate, and E at a ridge ploughs it from end to end. C sets the plough down where it stands.
        The same job and the same pay — only less of the day.</p>
        <div class="kv"><span>a day&#8217;s tilling, sowing or weeding</span><span class="v">${FM.wage} coins</span></div>
        <div class="kv"><span>the wheat brought in</span><span class="v">${FM.harvestPay} coins</span></div>
        <p class="muted" style="margin-top:8px">The field fills the purse and never a virtue:
        those are won only out in the world.</p>
      </div>`
    : '';

  guideBody.innerHTML = `
    <div class="sheet-section">
      <p class="quest-text" style="text-align:center">Real life levels thee up;
      the game is where thou feelest it.</p>
      <p class="muted">Deeds are done out in the world — lifting, learning, building, saving —
      and logged at the Quest Board in thine own words. Nothing is verified. The realm trusts
      thy word, and is worth exactly what thy word is worth.</p>
    </div>
    <div class="sheet-section">
      <h2>The Law of the Land</h2>
      <p class="muted">Post a quest at the board in thine own words. Do the real deed under the
      real sky. Return, mark it complete, and the reward lands on the virtue it trained.
      A deed that truly trained more than one virtue may name each: its XP is shared evenly among
      them, so naming more never pays more. The game never invents tasks for thee.</p>
      <p class="muted">The daily deeds live on the board&#8217;s <i>calendar</i>: today and the
      ${CONFIG.quests.calendarDays - 1} days after it, hour by hour. Choose an hour, write the deed and
      where thou wilt do it — the place is written under the deed, in its box. Each box wears the
      colour of the virtue it trains: <b>Athleticism red, Intelligence blue, Wisdom yellow,
      Influence purple</b> (a deed of two shows the second as a band down its edge). The Sage, if
      appointed, names the virtue as the deed is set (he is asked only while a judgment costs under
      ${CONFIG.sage.maxCents}¢); else thou namest it. Open a deed to move it
      to another hour, change its virtue, take it down, send it to Google Calendar, or — on its
      day — mark it done. A deed set on a later day comes onto the board when its day does.</p>
      <p class="muted">The board takes up to ${CONFIG.quests.dailyMax} daily deeds in a day, each done
      and paid on its own. The first one done claims the day — it feeds the fire and refills thy
      stamina; the rest pay their XP and coins and ask nothing more.</p>
      <p class="muted">A deed left undone does not vanish in the night: the next morning it waits
      at the top of the board under <i>Left Undone</i>. Carry it to today, make it smaller (a first
      step thou couldst start in two minutes), or let it go — none costs anything. Say why it
      didn&#8217;t happen, if thou wilt, and the board shows what most often stops thee.</p>
      <p class="muted">A deed carried over, or made smaller, comes back without an hour, and is
      asked for one outright: a set hour and place make a deed far likelier done.</p>
      <p class="muted">The Tome keeps <i>The Pattern</i> of thy last thirty days: how many deeds
      were done against those left undone, whether setting them at an hour helps thee, which virtues
      thy deeds trained and which none did, and why the rest slipped.</p>
    </div>
    <div class="sheet-section">
      <h2>Rewards of the Realm</h2>
      <div class="kv"><span>Daily Quest</span><span class="v">+${R.daily.xp} XP · +${R.daily.coins} coins each · the day&#8217;s first refills stamina (even abed, spent) and feeds the fire</span></div>
      <div class="kv"><span>Weekly Bounty</span><span class="v">+${R.weekly.xp} XP · +${R.weekly.coins} coins · resets Monday</span></div>
      <div class="kv"><span>Monthly Campaign</span><span class="v">+${R.monthly.xp} XP · +${R.monthly.coins} coins · resets the 1st</span></div>
      <div class="kv"><span>The Epic Quest</span><span class="v">the year&#8217;s great work, reckoned by thy hand</span></div>
    </div>
    <div class="sheet-section">
      <h2>The Four Virtues</h2>
      <p class="muted">Athleticism, Intelligence, Wisdom, Influence — each begins at level 1, and the next
      level always costs ${CONFIG.xpPerLevel} × thy current level in XP. Thy rank is the sum of
      all four, and the Coronation comes the moment the crown is earned:</p>
      ${rankRows}
      <p class="muted">${king.title} at ${king.totalLevels} levels is the Coronation itself —
      not given, not scheduled. Earned.</p>
    </div>
    <div class="sheet-section">
      <h2>The Streak &amp; the Fire</h2>
      <p class="muted">The first daily deed done claims the day — one is enough, and more
      add nothing to the streak. Miss a full day and the fire
      dies in the night — the streak returns to nought. Until today&#8217;s deed is done the flame
      gutters low, a living reminder; it swells the moment the deed is logged.
      Stand still beside it ${CONFIG.player.sitDelay} heartbeats and thou sittest down to warm thy
      hands; any step raises thee again.</p>
      ${fireRows()}
    </div>
    <div class="sheet-section">
      <h2>Stamina</h2>
      <p class="muted">A daily pool spent by arms and legs alike — every step wears on it, a sprint
      the more; only a leap is free. The cap stands at ${ST.baseCap}; complete the day&#8217;s first daily deed and the
      pool refills, the cap rising to ${ST.questCap} till nightfall. Spend it to the last and thy day
      is done: thy legs carry thee home to thy cot, and thou mayst play again on the morrow. From thy
      bed the Quest Board, the Tome and the Exchequer stay open — and if today&#8217;s deed is yet
      undone, post it there: the pool refills and thou art up again.</p>
      <div class="kv"><span>a swing of the stick</span><span class="v">${ST.attackCost} stamina</span></div>
      <div class="kv"><span>a dodge-roll</span><span class="v">${ST.dodgeCost} stamina</span></div>
      <div class="kv"><span>walking</span><span class="v">${ST.walkDrain} stamina a breath (each second)</span></div>
      <div class="kv"><span>sprinting</span><span class="v">${ST.sprintDrain} stamina a breath (each second)</span></div>
    </div>
    <div class="sheet-section">
      <h2>Arms &amp; the Yard</h2>
      <p class="muted">The training dummy pays a trickle of Athleticism for honest sweat,
      less with every blow:</p>
      ${dummyRows()}
      <p class="muted" style="margin-top:8px">${CONFIG.rats.count} rats haunt the granary yard;
      the miller pays ${R.ratCoins} coins a tail, and the slain return on the morrow. From
      ${hourWords(CONFIG.miller.abed)} till ${hourWords(CONFIG.miller.up)} he sleeps in his shed behind the granary. Shouldst thou
      fall, thou wakest on thy cot at home, whole, having lost nothing but pride.</p>
    </div>
    <div class="sheet-section">
      <h2>Sleep &amp; the Dawn</h2>
      <p class="muted">E at thy cot mends thee whole and marks the night; next opening the game
      marks the morning. ${SL.minHours} hours abed and back by ${SL.wakeByHour} o&#8217;clock earns
      the Well-Rested boon — +${SL.wisXp} Wisdom XP, +${SL.coins} coins, +${SL.staminaBonus} stamina
      cap for the day, once each day. The Sleep Ledger on the hovel wall remembers every judged night.</p>
    </div>
    ${
      CONFIG.vow
        ? `<div class="sheet-section">
        <h2>The Vow</h2>
        <p class="muted">On the shelf in thy hovel stands a candle. E there to swear a vow: a thing thou keepest
        from, or cut down to so many times a week — named however thou wilt, in code if thou wouldst rather. Mark
        each day as it goes, kept or slipped: the days kept are counted up, and never back down. A slip is one day,
        not a fall. The next morning it asks what came before it (one tap: tired, lonely, bored, stressed, with
        friends, hungry), gives one thing to try, and the vow still stands.</p>
        <p class="muted">When the pull comes, light the candle. It burns ${CONFIG.vow.candleMinutes} minutes wherever
        thou walkest (the minutes show under thy streak): breathe with its flame, do one of thy things instead, and
        ride the pull out. Make if-then plans beforehand — &#8220;If late at night, in my room — a walk outside
        instead.&#8221; In time the candle&#8217;s panel shows thy pattern (when the pull comes, and why), thy sleep
        after a day kept beside thy sleep after a slip, and the coin the vow kept from going out, which thou mayst
        put into savings there or with the clerk&#8217;s wife.</p>
        <p class="muted">The vow pays nothing and takes nothing — no XP, no coin, no streak, no stamina, kept or
        slipped. Its words are never sent to the Sage or the Chronicler, and a copy of thy chronicle leaves it out
        unless thou choosest. If it is drink or pills, do not stop all at once without a doctor: cut down instead.</p>
      </div>`
        : ''
    }
    <div class="sheet-section">
      <h2>The Two Purses</h2>
      <div class="kv"><span>Coins</span><span class="v">${FM ? 'quest spoils, rat bounties, field wages' : 'quest spoils and rat bounties'}</span></div>
      <div class="kv"><span>The Treasury</span><span class="v">thy true savings, kept at the Exchequer</span></div>
      <p class="muted">They never mix. Coins of the realm will never buy back a virtue,
      and thy true hoard answers to no game — the Treasury is real money, kept on thy honor, and
      pays no coins. One reward only: a savings goal won earns ${CONFIG.rewards.goalXp} Intelligence XP.</p>
      <p class="muted">At the Exchequer the clerk asks three things to open thy ledger: what thou art
      saving for, what thou hast saved, and a monthly pledge (what thou meanest to set aside). After
      that, keep his day book: enter money in, money out and money put into savings on the day it
      happens — putting money into savings fills the coffer at once. On the 1st of each month the
      clerk closes the month just ended by himself, from those entries, and seals it — fat if the
      pledge was kept, held if no ground was lost, bled if it was. A goal is won when a month closes
      with thy savings at it. (The clerk&#8217;s wife will take the day&#8217;s entries at her bench, too.)</p>
    </div>
    ${farmSection}
    ${marketSection}
    ${folkSection}
    <div class="sheet-section">
      <h2>The Keys</h2>
      ${controls}
    </div>
    <div class="sheet-section">
      <h2>A Day Well Lived</h2>
      <p class="muted">Rise before ${SL.wakeByHour} and collect the dawn. Post the daily. Go live —
      the deed happens out there, not in here. At evening, mark it done and name its virtue.
      Then shut the door, press E at the cot, and let the night be marked. The crown is not given;
      it is accumulated, one honest day at a time.</p>
    </div>`;
}
