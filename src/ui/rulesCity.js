// How to Play's section on the CITY OF MARTIA (read in the settings, Esc, under How to Play), and the facts the
// player's guide quotes about it (scripts/build-guide.py runs cityFacts() in node). Owner: WORDS (the finish step of
// the Martia build, 2026-12-15).
//
// A module of its own so that none of it is in the first load (RULINGS R38): it reads the districts' data
// (src/martia/data/*.js), which belong to the city's lazy chunk. src/ui/rules.js reaches it ONLY by import() — the
// first time How to Play is drawn it shows the section's heading and a line, and draws the section in full once this
// module is here (rules.js loadCityRules). No other file imports it.
//
//   cityFacts()      → every number and name the section quotes, as plain JSON-safe data, READ at call time from
//                      the config, the gear rules (src/state/gear.js: the owner's grades and metals, prices, wear),
//                      the city's plan (src/scene/martia/plan.js: the places' names) and the districts' data
//   cityRulesHtml()  → the section: <div class="sheet-section" data-rules-city> … </div>, with the grades as a
//                      table of rows in <div data-rules-grades>
// Like rules.js, the prose is fixed and every number is read when it is drawn, so re-tuning the city can never leave
// How to Play lying. PURE: strings only, no DOM; it loads in plain node.
// The words rule holds here as in the city (plain modern American English, no religion, no real year or country):
// scripts/bench/rules-city.node.mjs runs scripts/bench/martia-words.mjs checkLine over every sentence of it.
import { CONFIG } from '../state/config.js';
import { hourWords } from '../state/dates.js';
import { GRADES, SLOTS, MATERIALS, WON, WEAR, SHARPEN_PRICE, materialById, priceOf, reforgePrice, mendPrice, formOf } from '../state/gear.js';
import { SITES } from '../scene/martia/plan.js';
import { DATA as STRIP } from '../martia/data/stalls.js';
import { DATA as SMITH } from '../martia/data/smith.js';
import * as DINING from '../martia/data/dining.js';
import * as CLUB from '../martia/data/club.js';
import { DATA as SQUARE } from '../martia/data/contest.js';
import { NUMBERS as RACE, STEWARD } from '../martia/data/race.js';

const the = (name) => name.replace(/^The /, 'the '); // a place's name (plan.SITES) inside a sentence
const coins = (n) => n.toLocaleString('en-US');
const span = (list) => {
  const lo = Math.min(...list);
  const hi = Math.max(...list);
  return lo === hi ? coins(lo) : `${coins(lo)} to ${coins(hi)}`;
};
const pct = (k) => `${Math.round(k * 100)}%`;
const pctSpan = (list) => {
  const lo = pct(Math.min(...list));
  const hi = pct(Math.max(...list));
  return lo === hi ? lo : `${lo.replace('%', '')}–${hi}`;
};
const words = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
const orList = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} or ${list[list.length - 1]}`);
const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// the grades of arms and armor, as gear.js has them (the owner's own list: basic, rare, scarce, coveted, legacy)
function grades() {
  return GRADES.map((grade) => {
    const mats = MATERIALS.filter((m) => m.grade === grade);
    const priced = (slot) => mats.map((m) => priceOf(slot, m.id)).filter((p) => p != null);
    const sold = SLOTS.some((slot) => priced(slot).length);
    const won = Object.values(WON).filter((w) => materialById(w.mat)?.grade === grade).map((w) => w.line.replace(/^Won /, ''));
    return {
      grade,
      metals: mats.map((m) => m.name),
      blade: mats.filter((m) => m.edge != null).map((m) => m.edge), // its blow beside soft steel's (1)
      armor: mats.map((m) => m.share), // the share of a blow it turns aside
      sold,
      prices: sold ? { sword: priced('sword'), mace: priced('mace'), armor: priced('armor'), barding: priced('barding') } : null,
      won, // what is won of this grade, and how (gear.js WON's own lines)
    };
  });
}

export function cityFacts() {
  const N = (id) => SITES[id].name;
  // the Strip
  const rows = Object.values(STRIP.stalls);
  const food = rows.filter((r) => r.bite);
  const goods = rows.filter((r) => !r.bite);
  const baker = STRIP.stalls[STRIP.baker];
  // the smithy: the dearest and the cheapest piece of armor, for re-forging's floor (gear.js reforgePrice)
  const armorMats = MATERIALS.filter((m) => priceOf('armor', m.id) != null).sort((a, b) => priceOf('armor', a.id) - priceOf('armor', b.id));
  const cheap = armorMats[0].id;
  const dear = armorMats[armorMats.length - 1].id;
  const edges = MATERIALS.map((m) => m.holds).filter((n) => n != null);
  // the restaurants
  const houses = DINING.ORDER.map((id) => {
    const h = DINING.HOUSES[id];
    return { id, name: h.name, manner: h.manner, kitchen: h.kitchen };
  });
  const menu = DINING.ORDER.flatMap((id) => DINING.HOUSES[id].menu);
  const ladder = WON.ladder;
  return {
    city: CONFIG.realm.city,
    purse: CONFIG.martia.purse,
    names: Object.fromEntries(Object.keys(SITES).map((id) => [id, SITES[id].name])),
    strip: {
      food: food.length,
      goods: goods.length,
      wares: goods.map((r) => r.ware),
      opens: hourWords(STRIP.hours.open),
      closes: hourWords(STRIP.hours.close),
      night: (baker ? 1 : 0) + STRIP.hours.nightFood + STRIP.hours.nightGoods,
      bite: span(food.map((r) => r.bite.price)),
      heal: STRIP.heal,
      baker: baker?.holder?.name ?? '',
      loaf: STRIP.loaf.price,
      larder: STRIP.loaf.cap,
    },
    smith: {
      smith: SMITH.names.smith,
      apprentice: SMITH.names.apprentice,
      opens: hourWords(SMITH.hours.abedTo),
      closes: hourWords(SMITH.hours.abedFrom),
      sharpen: SHARPEN_PRICE,
      mendMax: mendPrice(WEAR.condFloor),
      reforgeFloor: pct(reforgePrice('armor', dear, cheap) / priceOf('armor', cheap)),
      edges: `${Math.min(...edges)} to ${Math.max(...edges)}`,
      dent: pct(WEAR.cond),
      floor: WEAR.condFloor,
      sword: formOf('sword')?.minRank ?? '',
      mace: formOf('mace')?.minRank ?? '',
      cap: pct(WEAR.armorCap),
    },
    grades: grades(),
    dining: {
      houses,
      plate: { price: span(menu.filter((m) => m.heal === 'plate').map((m) => m.price)), heal: DINING.NUMBERS.plate },
      feast: { price: span(menu.filter((m) => m.heal === 'feast').map((m) => m.price)) },
      opens: hourWords(DINING.NUMBERS.hours.open),
      closes: hourWords(DINING.NUMBERS.hours.close),
      usual: ORDINAL[DINING.NUMBERS.usualFrom] ?? `${DINING.NUMBERS.usualFrom + 1}th`,
    },
    club: {
      barkeep: CLUB.BAR.barkeep.name,
      doorman: CLUB.BAR.doorman.name,
      drink: CLUB.NUMBERS.price,
      knights: CLUB.KNIGHTS.length,
      rungs: CLUB.RUNGS.length,
      touches: CLUB.NUMBERS.touches,
      stamina: CLUB.NUMBERS.minStamina,
      stakes: CLUB.NUMBERS.stakes,
      perDay: CLUB.NUMBERS.ladderPerDay,
      prize: { grade: materialById(ladder.mat)?.grade ?? '', metal: materialById(ladder.mat)?.name ?? '', slot: ladder.slot },
    },
    square: {
      every: SQUARE.schedule.every,
      first: hourWords(SQUARE.schedule.first / 60),
      last: hourWords(SQUARE.schedule.last / 60),
      judge: SQUARE.judges[0].name,
      judges: SQUARE.judges.length,
      purposes: SQUARE.purposeOrder.map((id) => SQUARE.purposes[id].title),
      inventors: Object.keys(SQUARE.stalls).length,
      songbird: SQUARE.curio.price,
    },
    race: {
      steward: STEWARD.name,
      horse: CONFIG.travel.horse.price,
      trial: RACE.laps.trial,
      stakes: RACE.laps.stakes,
      perDay: RACE.stakesPerDay,
      fee: RACE.fee,
      prizes: RACE.prizes,
      riders: RACE.paces.length,
      stamina: RACE.minStamina,
    },
  };
}

// the section, drawn now from cityFacts()
export function cityRulesHtml() {
  const F = cityFacts();
  const { city, names: N, strip: S, smith: M, dining: D, club: K, square: Q, race: R } = F;
  const lively = D.houses.filter((h) => h.manner === 'lively');
  const brisk = D.houses.filter((h) => h.manner !== 'lively');
  const house = (h) => `${h.name} (${h.kitchen}${h.id === 'r4' ? `, by ${the(N.racecourse)}` : ''})`;
  const gradeRows = F.grades
    .map((g) => {
      const what = [`<b>${words(g.metals)}</b>`];
      if (g.blade.length) what.push(`blades ${pctSpan(g.blade)}`);
      what.push(`armor turns ${pctSpan(g.armor)}`);
      if (g.sold) {
        const p = g.prices;
        what.push(`sold at the smith’s: a sword ${span(p.sword)} coins, a mace ${span(p.mace)}, armor ${span(p.armor)}, horse armor ${span(p.barding)}`);
      } else if (g.won.length) what.push(`never sold: won by fighting (${g.won.join('; ')})`);
      else what.push('never sold: found later in the campaign');
      // (a table of two columns: the grade in a narrow one, the rest left-aligned beside it and in plain weight, the
      // metals bold — the .kv row's own layout pushes a short value to the right, which suits a key and its value)
      return `<div class="kv" style="gap:12px"><span style="flex:0 0 4.5em">${cap(g.grade)}</span><span class="v" style="flex:1;font-weight:normal">${what.join(' · ')}</span></div>`;
    })
    .join('');
  const stakes = K.stakes.map((n) => (n === 0 ? 'nothing' : coins(n))); // "nothing, 5, 10 or 15 coins"
  return `<div class="sheet-section" data-rules-city>
      <h2>The City of ${city}</h2>
      <p class="muted">At the east road’s end stands the walled city of ${city}, built of light gray stone, mainly for
      knights and artificers. The road comes in at ${the(N.southGate)}, with the horse dealer’s yard outside it, and
      ${the(N.northGate)} at the far end lets out the road north to Highstrand. Just inside the South Gate, ${N.gateSquare}
      has the city’s map board and a deed board: press E at it and your journal opens on its Deeds page, so a deed can
      be set or marked done here too. The streets are for walking: there is no fighting inside the walls (the one ring is under
      ${the(N.bar)}, and the smith’s yard has a post to hit), and a horse goes no faster than a trot except on
      ${the(N.racecourse)}.</p>
      <p class="muted">Open the Map (M) inside ${city} and it shows the city’s plan; hover over a place, or tap it, to
      read what is there. The ${city} button beside the plan picks it from anywhere.</p>
      <p class="muted">${city} is where coins are spent. Coins buy comfort, speed and swagger, never virtue. Nothing on sale
      in the city, and nothing its games hand out, trains a virtue, keeps your streak or fills your stamina. All of its games share one purse: together they
      pay one man at most ${F.purse} coins of winnings a day, and past that a win earns a ribbon instead.</p>
      <p class="muted"><b>${N.strip}</b> runs north from ${N.gateSquare} to ${N.clockSquare}: the busiest street in the
      realm, with ${S.food} food stalls and ${S.goods} goods stalls down its two curbs, open from ${S.opens} to ${S.closes}
      (at night ${S.night} of them stay open, the baker always). A bite at a food stall costs ${S.bite} coins, is eaten on
      the spot and heals a little (${S.heal} health); you may eat when you are well, just for the taste. ${S.baker} the
      baker also sells the loaf for your larder, ${S.loaf} coins (the chest by your cot keeps ${S.larder}). The goods
      stalls (${words(S.wares)}) are for looking. At the top of the street, ${N.clockSquare} has the clock tower, which
      strikes the hour, a fountain and a second map board.</p>
      <p class="muted"><b>Hidden rooms.</b> At the clock tower facing the fountain, press E to open the door.
      Walk down the stairs to the basement, cast a wizard spell at the brass seal and walk through the wall.
      Dragics can use Mind Speech or Dominion on ${M.smith} while he works. Only his fingerprint opens the hidden door.
      Once you know a Meric spell, press V on foot in Martia to cross into the Stillwater.
      Press V again to return to the spot you left.</p>
      <p class="muted"><b>${N.smithy}</b> stands halfway up ${the(N.strip)} on its east side, its forge open to the
      street. ${M.smith} works it from ${M.opens} to ${M.closes}; at night his apprentice, ${M.apprentice}, minds the
      forge: the same work at the same prices. Press E at the forge to buy a sword, a mace, armor, or armor for your
      horse, in any metal the smith sells; to have a piece re-forged in another metal (the difference in price, never
      less than ${M.reforgeFloor} of the new piece’s price); or to have worn armor mended (a coin for each hundredth of wear,
      ${M.mendMax} at most). The grindstone beside the forge hones a blade for ${M.sharpen} coins. A blade bites harder
      while it is sharp, and every swing of it that lands on a rat, a foe or a knight in the ring dulls it a little,
      parried or not (a metal keeps its edge for ${M.edges} blows). Armor loses ${M.dent} of its strength with every blow
      that the wolves, the boar or the bandits land on you, and every blow of a knight in the ring, but never more than
      half; a rat’s bite does not dent it. A sword is for a
      ${M.sword} and a mace for a ${M.mace}; horse armor needs a horse of your own and is for show, since nothing can
      hurt her. The post in the yard behind is there to be hit: it pays nothing and dulls nothing.</p>
      <p class="muted"><b>The grades of arms and armor.</b> Every piece is made of a metal, and the metals come in
      ${NUMBER[F.grades.length] ?? F.grades.length} grades. A blade’s figure is how hard it hits beside soft steel, the
      plainest metal; armor’s is the share of a blow it turns aside, on top of your outfit’s, never past ${M.cap} in
      all. Scarce, coveted and legacy pieces are never sold anywhere: they are won by fighting, and later in the
      campaign.</p>
      <div data-rules-grades>${gradeRows}</div>
      <p class="muted" style="margin-top:8px"><b>Four restaurants.</b> Two are lively: ${words(lively.map(house))}.
      There a cheerful, funny waiter jokes, recommends and serves with a flourish, with the full menu from ${D.opens} to
      ${D.closes} and a sleepy cook’s shorter menu at other hours. Two are quick: ${words(brisk.map(house))}, where your
      food comes in seconds, at any hour. Sit at a free chair (E) and the waiter comes to you. A plate costs
      ${D.plate.price} coins and heals ${D.plate.heal} health; a feast costs ${D.feast.price} coins and heals you fully.
      A meal restores health and nothing else. From your ${D.usual} visit a house knows your usual, and a lively waiter
      raises a toast to what you did today. Stand up before the dish is down and it costs nothing.</p>
      <p class="muted"><b>${N.bar}</b>, east of ${N.clockSquare}, is a bar anyone may drink in: an ale or a barley
      water, ${K.drink} coins, from ${K.barkeep}. Below it is the knights’ club. ${K.doorman}, at the door to its stair,
      lets in a Knight or better (and tells anyone short how many levels to go); the first time makes you a member for
      good. Down there the knights trade gossip about the old king and the lords, a few lines a day, and at their
      tables you can raise a toast, throw the dice for nothing, or have today’s deed read out as a boast.</p>
      <p class="muted"><b>The ring.</b> The ${NUMBER[K.knights] ?? K.knights} knights fight bouts in their ring:
      first to ${K.touches} touches, and a touch costs no health. A bout needs ${K.stamina} stamina. Watch for his blow: step
      back out of his reach, or roll clear (double-tap a direction), then go in and swing in the moment after it, hit or
      miss. From the front he turns any other blow or spell aside, and a blow or spell he parries does nothing to him.
      A blow from behind always counts. Now and then a plain swing of a keen blade of good metal gets through his
      guard; an art never does. The ring allows steel and spells only: no engines, snares,
      fire pots or groves, and no flying off, vanishing, changing shape, false selves, or taking over his mind or
      body. The ladder is the knights in
      turn, ${K.rungs} rungs: ${NUMBER[K.perDay] ?? K.perDay} ladder bout a day against the next, at a stake of
      ${orList(stakes)} coins (win, and it comes back with as much again while the city’s purse for the day lasts;
      lose, and the house keeps it). Friendly bouts against a knight you have already faced on the ladder cost no
      coins, as many as you like, but they wear your gear like real fights. Beat all ${NUMBER[K.rungs] ?? K.rungs} and
      the club gives you ${K.prize.grade} ${K.prize.slot} of ${K.prize.metal}, which no one sells.</p>
      <p class="muted"><b>${N.artificersSquare}</b>, west of ${N.clockSquare} along ${N.gearStreet}, is where inventors
      sell and show. A contest begins every ${Q.every} minutes from ${Q.first} to ${Q.last}: the head judge,
      ${Q.judge}, calls its purpose (${orList(Q.purposes)}), three artificers show their inventions in turn, each of
      the ${NUMBER[Q.judges] ?? Q.judges} judges gives a score aloud, and a winner is named. Watch from the benches; it
      costs nothing. Between contests ${NUMBER[Q.inventors] ?? Q.inventors} inventors pitch at their stalls around the
      square. Buy an invention, or ask about the catch first. Open the chest beside your cot to try your purchases.
      You can also buy the wind-up songbird at the curio stall (${coins(Q.songbird)} coins).
      It sits on your hovel’s shelf and sings when you come in.</p>
      <p class="muted"><b>${N.racecourse}</b>, east of ${the(N.strip)}, is for you and a horse of your own (the horse
      dealer sells one for ${R.horse} coins). Ride her up to the steward, ${R.steward}, and press E. A time trial is free
      at any hour: ${NUMBER[R.trial] ?? R.trial} lap against the clock, and the board keeps your best. The stakes race
      is run ${R.perDay === 1 ? 'once' : `${R.perDay} times`} a day: ${R.fee} coins to enter, ${NUMBER[R.stakes] ?? R.stakes}
      laps against ${NUMBER[R.riders] ?? R.riders} riders, and the first ${NUMBER[R.prizes.length] ?? R.prizes.length}
      places are paid ${words(R.prizes.map(String))} coins. Horse armor changes nothing on the turf, and the other
      horses are about as fast as yours: the race is in your line. Hold the inside and you run less ground; touch a rail and she loses her pace. A race needs ${R.stamina}
      stamina.</p>
    </div>`;
}
