import { PROVING, release } from './proving/proving.js'; // must stay first: the test world's clock is set before anything asks the time
import * as THREE from 'three';
import { resumePoint, trackPosition } from './state/position.js';
import './ui/ui.css';
import { loadWardrobe } from './folk/wardrobe.js';
import { buildWorld } from './scene/world.js';
import { createInsides } from './scene/insides.js';
import { createRoomLight } from './scene/interior.js';
import { renderLandscape } from './scene/landscape.js';
import { classicLighting } from './state/prefs.js';
import { skyAt, clockHour, compass } from './scene/daylight.js';
import { LAYOUT, NORTH, pathX, fieldGap, trackGap, doorstep } from './scene/layout.js';
import { clerkDay, clerkAbed } from './scene/clerk.js';
import { REAL_HERO } from './player/heroLook.js';
import { bindHeroControls } from './player/heroControls.js';
import { createPlayer } from './player/player.js';
import { WEAPON_LOOKS, setWeaponMetal } from './player/playerMesh.js';
import { KNOCK_RAPS } from './player/playerAnim.js';
import { createOrbitCamera } from './player/camera.js';
import { initDamage, showDamage, updateDamage, damageShown } from './ui/damage.js';
import { initHud, showPrompt, placePrompt, showWaymark, placeWaymark, setHp, setStamina, setCoins, setName, setRank, setRankProgress, setStreak, setCandleLeft } from './ui/hud.js';
import { terrainHeight } from './scene/terrain.js';
import { REALM_BOUND, regionAt, toWorld, mapToWorldFacing, ROAD, roadGap, walkGap } from './scene/realm.js';
import { RAIL } from './scene/martiaLand.js';
import { buildHorse, HORSE } from './scene/horse.js';
import { loadState, getState, onChange, heroLooks, introOwed, introDone, noDeedYet, hasMet, meet, heroName, folkMet, KEYS_LINE, staminaCap, spendStamina, drainStamina, staminaSpent, exportSave, importSave, dailyDoneToday, sleepAsks, sleepPlan, setSleepPlan, answerSleep, judgeReckoning, closeMonths, monthTally, loggedToday, logMoney, unlogMoney, recount, layIn, setPledge, setSummit, wieldedWeapon, ownedWeapons, weaponHungUp, farmJob, farmRowLooks, farmRowParts, workFarmRow, workFarmStretch, farmStanding, farmLessonDue, farmCall, farmFired, lockingDeed, remindersDue, markReminded, keepDeedQuote, getVow, swearVow, markVowDay, settleSlip, lightCandle, noteUrge, putOutCandle, tendCandle, candleLeft, gaveInAfter, addVowPlan, putVowCoinBy, vowCoinUnbanked } from './state/state.js';
import * as vowRead from './state/vow.js';
import { initPanels, openPanel, closePanel, openPanelId, openJournalPage, isPanelOpen, hostPanel } from './ui/panels.js';
import { settingsTab } from './ui/settings.js';
import { initMirror } from './state/mirror.js';
import { judgeDeed, estimateCents } from './ai/sage.js';
import { charge as voiceCharge, intoLines, spentToday } from './ai/voices.js';
import { keepChronicle } from './ai/chronicler.js';
import { toast } from './ui/toasts.js';
import { initRest, showRest, setRestVisible } from './ui/rest.js';
import { showJournalOverLock } from './ui/deedJournal.js';
import { initLock, showLock, setLockLine, tickLock, redrawLock, hideLock } from './ui/lock.js';
import { notify, askNotify } from './ui/notify.js';
import { motivate, writtenLine } from './ai/motivator.js';
import { spanLabel } from './state/plans.js';
import { initIntro, playIntro, introPlaying, introBeat, hurryIntro, caption } from './ui/intro.js';
import { initTalk, runTalk, callOut, hush, talking, talkShown, leave as leaveTalk } from './ui/talk.js';
import { castVoice, speakLine, stopSpeaking, voicesUsable, speechVoiceOf } from './ui/speech.js';
import { TUTORS } from './school/tutors.js';
import { flaxwifeOut } from './folk/flaxwife.js';
import { farmerWants, FARMER } from './folk/farmer.js';
import * as flaxwifeWords from './folk/flaxwifeTalk.js';
import * as farmerWords from './folk/farmerTalk.js';
import { clerkwifeOut, clerkwifeAsleep } from './folk/clerkwife.js';
import * as agnesTalk from './folk/clerkwifeTalk.js';
import * as maidenWords from './folk/maidenTalk.js';
import * as wifeWords from './folk/wifeTalk.js';
import { veil, playWedding, bondSheet } from './ui/wedding.js';
import { BRIDES, wifeId, wed, courtOf, weddingDue, family as familyOf, child as childOf, childStage, setBondStage, setFamilyStage, courtKindWord, courtWalkReady, courtAskReady, wifeDeeds, tomorrowStr, daysKeptSince, save as saveState } from './state/state.js';
import * as millerWords from './folk/millerTalk.js';
import { HOUSEHOLDS, householderDay } from './folk/households.js';
import { householdWords, facts as householdFacts } from './folk/householdTalk.js';
import { WORDS as HOUSEHOLD_WORDS, ANSWERS as HOUSEHOLD_ANSWERS } from './folk/householdWords.js';
import { planPath } from './player/pathfind.js';
import { initAudio, sfx } from './ui/audio.js';
import { createDummy } from './combat/dummy.js';
import { createRats } from './combat/rats.js';
import { CONFIG, rankProgress, masterWho } from './state/config.js';
import { initConsole } from './proving/console.js';
import { addCommands } from './proving/commands.js';
import { initAscent } from './ascent/ascent.js';
import { martiaDoor, PEACE_WORDS as MARTIA_PEACE_LINE } from './martia/door.js';
import { CITY_BUILT, LOAD_WITHIN } from './scene/martia/gate.js';
import { handDamage, wornGear, wonNotice, wearNotices, bindGear } from './state/gear.js';
import { millerAbed } from './scene/millerday.js';
import { journey, secondsFor } from './ui/journey.js';
import { inClass, speakingNow, notebookOpen, classHoldsKeys, classRoaming, classLab, classRoom, testing } from './school/session.js';
import * as CATALOGUE from './school/catalogue.js';
import { routeTo, inRoom } from './school/roomway.js';
const { COUNSELOR } = CATALOGUE;
import { dealerTalk, DEALER } from './folk/dealerTalk.js';
import { whereAmI, setWhereAmI, wherePeak, spendCoins, addCoins, ownsHorse, horseName, buyHorse, postDaily, completeDaily, dailyDeeds, dayRoom, dayFullWords, metProfessor, school, STAT_NAMES, addPaper, papers, turnTheDay, lessonsDone, boardOf, keepBoard, commitMartia } from './state/state.js';
import { chooseByBlimp, chooserShown, flight as blimpFlight, crossingCard, peakName, peakPlain } from './ui/peaksmap.js';

const { messages: bootMessages } = loadState();
initMirror(); // dev-only: shadow the save to saves/crownbound-save.json (adopts it on an empty boot; never in the test world)

// The sky shows the hour of the player's own clock. ?hour=17.5 holds it at
// that hour of today instead (smoke tests, and a look at any time of day).
const hourParam = parseFloat(new URLSearchParams(location.search).get('hour'));
function skyClock() {
  const now = new Date();
  if (Number.isFinite(hourParam)) now.setHours(0, 0, hourParam * 3600, 0);
  return now;
}
// The clerk's day is read from the same clock, but it runs on under ?hour=
// (the sky holds still, he does not), so ?hour=18.45 shows him going home.
const loadedAt = performance.now();
const worldStart = skyClock().getTime();
function worldClock() {
  return Number.isFinite(hourParam) ? new Date(worldStart + (performance.now() - loadedAt)) : new Date();
}

if (release) THREE.DefaultLoadingManager.setURLModifier(release.assetURL);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; // keeps the palette's hues as painted
renderer.toneMappingExposure = 1.0;
document.getElementById('app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

// The woman of the flax garth keeps her own hours, and so does the clerk's
// wife; ?flaxwife=in|out (?clerkwife=in|out) keeps one indoors or on her bench
// whatever the hour (the smoke suite, and a look) — and ?farmer=in|out keeps
// Roger the farmer within, or out at his work. The miller sleeps in his
// shed at night (src/scene/millerday.js); ?miller=in|out keeps him abed or out.
// The householders — the folk of the other twenty-one houses — keep their own
// days too; ?village=in keeps them all indoors, ?village=out all at their work.
const folkParam = (id, may = ['in', 'out']) => {
  const p = new URLSearchParams(location.search).get(id);
  return may.includes(p) ? p : null;
};

await loadWardrobe();
const world = buildWorld(scene, skyClock, worldClock, {
  flaxwife: folkParam('flaxwife'),
  clerkwife: folkParam('clerkwife'),
  weaver: folkParam('weaver'),
  chandler: folkParam('chandler'),
  stranger: (id) => !folkMet(id),
  farmer: folkParam('farmer'),
  miller: folkParam('miller'),
  village: folkParam('village'),
});
const player = createPlayer(scene, LAYOUT.playerSpawn);
if (REAL_HERO) bindHeroControls(player, isPanelOpen, toast);
player.bound = REALM_BOUND; // the village's clearing, the east road and Martia's Foregate: one walkable land (realm.js)
player.hearth = LAYOUT.campfire; // stand still by it and he sits to warm himself

// Buildings with insides in the village's one world (src/scene/insides.js): the
// masters' places add their floors, rooms and the eye's guard boxes to this one
// object. Where none has built, it is the land and nothing else: the ground, the
// eye and E are exactly as they were.
const insides = createInsides(terrainHeight);
// ...and the one light their rooms share (src/scene/interior.js), made now at
// nothing, so that the count of lights never changes and no program is compiled
// again when he walks into a room and it comes up (stepped in step(), below)
const roomLight = createRoomLight(scene);

// the weapon in hand (chosen at the chest) and the home comforts bought from
// the shop, applied on load, on purchase, and when a weapon is taken up
function applyPurchases() {
  const w = wieldedWeapon(); // the stick carries no damage/reach/tier of its own
  player.attackDamage = handDamage(getState(), w); // (the weapon's own, as the smith's work on it may have left it: src/state/gear.js)
  player.attackReach = CONFIG.player.attackRange + (w.reach ?? 0);
  player.setWeaponTier(w.tier ?? 0);
  // the blade or head in his hand in the metal he wears of the smith's work (GEAR-looks; nothing is painted when
  // the metal is the one drawn last, and a save with no gear draws the weapons as they were built)
  const worn = wornGear(getState());
  setWeaponMetal(player.mesh, 'sword', worn.sword);
  setWeaponMetal(player.mesh, 'mace', worn.mace);
  // the rack by the door holds every weapon not in hand (all of them, hands empty)
  player.setUnarmed(weaponHungUp());
  const looks = [];
  for (const o of ownedWeapons()) {
    if (o.id !== w.id || weaponHungUp()) looks[o.tier ?? 0] = WEAPON_LOOKS[o.tier ?? 0];
  }
  world.setRackWeapons(looks);
  world.applyHomeUpgrades(homeGoods());
}
// the home goods shown in the hovel: the chapwoman's (shop.owned), and the songbird bought in Martia's Artificers'
// Square (martia.contest.songbird: src/martia/contest.js commits it with 'martia') — the district join, R37
function homeGoods() {
  const s = getState();
  return [...s.shop.owned, ...(s.martia?.contest?.songbird ? ['songbird'] : [])];
}
applyPurchases();
onChange((reason) => {
  if (reason === 'martia') world.applyHomeUpgrades(homeGoods());
});
// …and when what he owns or wears of the smith's work changes: state.js's gear mutators end `emit('gear')`
// (the hand's damage above is worked out once and kept on the player, so it must be worked out again)
// The wear waits up to a second to be written (gear.js): written at once as the page goes (RULINGS R32).
const gearWear = bindGear(); // (no hooks handed: state.js bound them at load; this only asks for flush)
addEventListener('pagehide', () => gearWear.flush());
// A won piece given later than the load (finishTask's grant, the club's ladder) is told here, once (RULINGS R32;
// the load tells its own in bootMessages): every won row there at boot is known already.
const wonRows = () => (getState().gear?.items ?? []).map((r) => r?.won).filter(Boolean);
const toldWon = new Set(wonRows());
onChange((reason) => {
  if (reason !== 'gear') return;
  applyPurchases();
  for (const which of wonRows()) {
    if (toldWon.has(which)) continue;
    toldWon.add(which);
    const line = wonNotice(which);
    if (line) toast(line, 'gold');
  }
  // a blade grown dull or armor dented, told once until the smith's hand makes it good (gear.js wearNotices)
  for (const line of wearNotices()) toast(line);
});

// combat actions draw from the daily stamina pool; walking and running draw on
// it too (emptied, he is done for the day — see "spent"). Not at Highstrand
// (the owner, 2026-12-02: walking about the campus costs no stamina): a place
// to study is no place to tire.
const staminaFree = () => place === 'campus';
player.trySpend = (cost) => staminaFree() || spendStamina(cost);
player.tire = (n) => {
  if (!staminaFree()) drainStamina(n);
};
// Highstrand is a place of peace (the owner: "a no combat zone"): his stick
// rides slung on his back there and a swing is refused (player.peaceful)
const PEACE_LINE = 'No fighting at Highstrand — your stick stays on your back.';
// …and so are Martia's streets (the city's glue keeps player.peaceful on while the city holds him, but on the
// duelling floor and in the smith's yard — src/martia/martia.js): at home a refusal for peace is the city's
const peaceLine = () => (place === 'campus' ? PEACE_LINE : MARTIA_PEACE_LINE);
player.onUnarmed = (why) =>
  toast(why === 'peace' ? peaceLine() : `Your hands are empty — ${wieldedWeapon().name} hangs on the rack at home.`, why === 'peace' ? '' : 'grim');
player.onActionBlocked = (why) =>
  toast(why === 'peace' ? peaceLine() : 'Your arms are worn out. Earn your strength back — your journal is waiting.', why === 'peace' ? '' : 'grim');

initAudio();
const dummy = createDummy(world.dummy);
// (the rats in a group of their own — they only add to and take from what they are handed — so that Martia's
// glue can take them out of the draw while he is in the city, with the rest of home)
const ratsGroup = new THREE.Group();
ratsGroup.name = 'rats';
scene.add(ratsGroup);
const rats = createRats(ratsGroup);

player.onAttackSwing = () => {
  sfx.swing();
  if (away) return; // the rats, the dummy and the yard are Brackenley's: a swing elsewhere hits nothing of theirs
  // the blow lands on whatever stands in its arc — a rat, the dummy, a pell, a wolf — and its
  // weight is thrown up over each (src/ascent/ascent.js: every target is struck the same way)
  ascent.swing();
};

// feet on the ground: a soft thud per step, a heavier one coming down from a leap
player.onFootstep = (weight) => {
  if (!player.silent) sfx.step(weight); // (hushed — the dragic's art — his feet make no sound)
};
player.onLand = (impact) => sfx.land(Math.min(impact / CONFIG.player.jumpSpeed, 1.3));
// in the water (Highstrand's pond and stream): a splash going in, wading, ducking
// under; a ripple and a swish for each stroke — the place draws the spray and rings
player.onSplash = (x, y, z, size) => {
  sfx.splash(size);
  away?.splash?.(x, y, z, size);
};
player.onSwimStroke = (x, y, z, strength) => {
  sfx.stroke(strength);
  away?.ripple?.(x, y, z, strength);
};

player.onHurt = () => {
  sfx.hurt();
  orbitCam.shake(0.24);
};
player.onHpChange = (hp, max) => setHp(hp, max);

const fadeEl = document.getElementById('fade');
player.onDeath = () => {
  player.setEnabled(false);
  leaveTalk(); // (a talk in hand — the parley, its truce just broken: he is past talking)
  martia.abortAll('fell'); // (a bout, a race, a meal in Martia: cut short, no result)
  fadeEl.classList.add('show');
  setTimeout(() => {
    const line = ascent.deathLine(); // (felled by a wolf, a boar, a bandit: said of them, not of the rats)
    ascent.fell();
    player.respawn(world.wakeSpot.x, world.wakeSpot.z);
    fadeEl.classList.remove('show');
    toast(line ?? 'You wake up on your straw cot, aching. The rats are still there.', 'grim');
    if (!isPanelOpen() && !keysWithheld()) player.setEnabled(true);
  }, 1100);
};

// E on the cot: tuck in (glide + lie back, ~1.5s), fade out, mend fully. (It marked
// a real bedtime until 2026-12-12: the journal's sleep plan does that now, in his words.)
let sleeping = false;
function sleepAtCot() {
  if (sleeping) return;
  sleeping = true;
  const wounded = player.hp < player.maxHp - 0.01;
  player.setEnabled(false);
  orbitCam.unlock();
  player.startSleep(world.bedRest);
  setTimeout(() => {
    sfx.page();
    fadeEl.classList.add('show');
    wife.settle(); // (his wife, if he has one, is where the hour has her when he wakes)
  }, 1500);
  setTimeout(() => {
    player.respawn(world.wakeSpot.x, world.wakeSpot.z); // full HP, standing by the cot
    fadeEl.classList.remove('show');
    toast(wounded ? 'Sleep heals your wounds.' : 'You rest your eyes for a while.', '');
    if (!isPanelOpen() && !keysWithheld()) player.setEnabled(true);
    sleeping = false;
  }, 2600);
}

// ---------- spent for the day ----------
// The moment the stamina pool hits nought he is done: the keys let go, he
// walks himself home (a path around everything, through the field gate if
// need be), opens his door, lies down on his cot, and the rest card says
// so — play resumes tomorrow. The flag lives in the save (staminaSpent), so
// opening the game again today finds him already abed.
let resting = false; // abed, the rest card up
let homeward = false; // on the walk home
let spentPending = false; // spent, waiting for a swing or a leap to finish first
let restTimer = null; // the last moments before the rest card: the tuck-in, or the hurry's fade
let visiting = false; // a talk with one of the folk is being staged (see "the folk", below)
let travelling = false; // on the road between places (see "beyond the village", below)
let place = 'village'; // where he is: 'village' (Brackenley, the east road and Martia — one world since 2026-12-03) or 'campus' (Highstrand)
let stageEl = null; // the strip that writes up what is said on the Great Theater's stage (stepStage), made when first needed
let stageSaid = null; // …and what it last wrote
let away = null; // the place he is in when it is not the village: its scene, ground, colliders, spots…
let peak = null; // at the university, which of its ten summits he is on (a CAMPUSES id: 'commons', 'tech', …); null in the village
const abed = () => resting || homeward || spentPending;
// the keys are not his: abed for the day, the opening is still playing, he is in talk with a neighbour, on the road,
// or the class has them (a test, or his hands on a note, the question box, the slate: classHoldsKeys — in class
// otherwise he is free to stand, walk the room and look about while the lesson goes on)
let deedLock = null; // a deed's time in force — the game covered (see "a deed's time", below)
// from E at a tutor's table in the Quiet Rooms until the tutor's sheet is shut (the talk, then the sheet, and
// whatever it lays over itself: a practice test, a homework set): the keys are not his — held apart from
// `visiting`, which the talk gives back a moment after its box closes, under the sheet that follows it
let tutorHeld = false;
// (abed() && !spentPending: spent and only waiting — a swing, a leap, the water — holds back no key of his. Once he is
// settled stepSpent sends him home, and a panel shut over the wait must not leave him frozen where he is: review
// 4-1, RULINGS R43. spentPending is never true together with resting or homeward.)
const keysWithheld = () => (abed() && !spentPending) || introPlaying() || visiting || travelling || classHoldsKeys() || !!deedLock || tutorHeld || martia.holdsKeys(); // (…or Martia has them: held at a race's line)
let lastHomeward = null; // how the last walk home ended: 'walked' | 'hurried' (smoke tests)
const watch = { t: 0, x: 0, z: 0 }; // a stall on the way home: hurried there instead

function beginHomeward() {
  leaveTalk(); // (should a talk be in hand: he is past talking)
  martia.abortAll('spent');
  spentPending = false;
  homeward = true;
  player.dropHaul(); // the plough stays where it stands
  player.setEnabled(false);
  player.invulnerable = true; // no rat spoils the walk home
  showPrompt(null);
  watch.t = 0;
  watch.x = player.pos.x;
  watch.z = player.pos.z;
  if (place !== 'village' || player.riding || player.mode !== 'normal' || Math.hypot(player.pos.x, player.pos.z) > 72 || ascent.inside(player.pos.x, player.pos.z, player.pos.y)) {
    // far from home (out along the road, in Martia, at the university), in the saddle or a seat (hurryHome gets
    // him down and stands her at her tether), or within a master's walls (no walk out of a shut door, down a
    // stair or up from under the ground): the long road back is told in a fade, and he wakes in his own bed
    toast('You’re out of strength. You make the long way home to bed.', 'grim');
    hurryHome();
    return;
  }
  toast('You’re out of strength. Time to go home to bed. (E — hurry home)', 'grim');
  const D = world.door;
  const inDoor = { x: D.x - 0.7, z: D.z }; // just over the threshold
  const toBed = [inDoor, world.wakeSpot];
  if (insideHovel()) {
    player.walkRoute([world.wakeSpot], tuckIn);
    return;
  }
  const route = planPath(world.colliders, player.pos, { x: D.x + 1.3, z: D.z }); // the doorstep
  if (!route) {
    hurryHome();
    return;
  }
  player.walkRoute(route, () => {
    if (!D.isOpen) {
      D.toggle();
      sfx.creak();
    }
    setTimeout(() => {
      if (homeward) player.walkRoute(toBed, tuckIn);
    }, 450);
  });
}

// over the threshold to the cot: he lies down, and the day is done
function tuckIn() {
  if (!homeward) return;
  homeward = false;
  lastHomeward = 'walked';
  player.startSleep(world.bedRest);
  restTimer = setTimeout(goToRest, 1700);
}

// skipped, stuck, or no way through: a fade, and he wakes abed
function hurryHome() {
  if (!homeward) return;
  homeward = false;
  lastHomeward = 'hurried';
  player.route = null;
  fadeEl.classList.add('show');
  restTimer = setTimeout(() => {
    if (place !== 'village') enterPlace('village', null); // (spent at the university: home first)
    if (player.riding) player.dismount({ atOnce: true });
    if (steed && Math.hypot(steed.x - TETHER_HOME.x, steed.z - TETHER_HOME.z) > 40) standSteed(TETHER_HOME); // she knows her own way home
    player.lieDownAt(world.bedRest);
    fadeEl.classList.remove('show');
    goToRest();
  }, 800);
}

function drawRest() {
  showRest({ dailyDone: dailyDoneToday() });
}

function goToRest() {
  // (his strength came back on the way — a new day turned, the day's first deed done from a deed's sheet:
  // he is not put to bed with a full pool. The changes that refill it rouse him at once; this is the last look.)
  if (!staminaSpent()) {
    rouse('Your strength is back. Up you get!');
    return;
  }
  restTimer = null;
  resting = true;
  player.setEnabled(false);
  orbitCam.unlock(); // the mouse is wanted for the card's buttons
  document.body.classList.add('abed');
  if (isPanelOpen()) setRestVisible(false);
  else drawRest();
}

// Strength handed back: on his feet again, from whatever stage of going to bed
// spent he had reached — waiting to set off, on the walk home, in the tuck-in or
// the hurry's fade, or abed under the rest card. The day's first deed (from the
// board abed, or a deed's sheet), a new day with the game left open past
// midnight (turnTheDay), the Proving Ground's console. Lying down, he is up
// beside the cot; on his way, the walk is called off where he stands. The keys
// are his unless something else holds them (a panel, a deed's sheet…).
// `line`: what is said of it (the console says its own).
function rouse(line = null) {
  if (!abed() && !restTimer) return false;
  clearTimeout(restTimer);
  restTimer = null;
  const lying = resting || player.mode === 'sleep';
  resting = homeward = spentPending = false;
  fadeEl.classList.remove('show');
  document.body.classList.remove('abed');
  setRestVisible(false);
  if (lying) {
    player.respawn(world.wakeSpot.x, world.wakeSpot.z); // up beside the cot
  } else {
    player.route = null; // stopped where he stood on the road home
    player.invulnerable = false;
  }
  if (line) toast(line, 'gold');
  player.setEnabled(!isPanelOpen() && !keysWithheld()); // (a panel open: when it closes)
  return true;
}

onChange((reason) => {
  if (reason === 'stamina' && staminaSpent() && !abed()) spentPending = true;
  // the pool full again while he is on his way to bed or in it (rouse asks which, if any): up he gets
  if (reason === 'quests' && !staminaSpent()) rouse('The deed is done — your strength comes flooding back. Up you get!');
  // (the game left open past midnight: the new day is his, whatever stage of going to bed he had reached — turnTheDay)
  if (reason === 'day' && !staminaSpent()) rouse('A new day — your strength is back. Up you get!');
});

// A tab left open across a new build of the game: the files it would fetch next (a class's lessons, a peak, the
// campus) are gone from the server, and every class and flight would fail until the page is loaded again. Vite says
// when a file it went for could not be had (vite:preloadError); he is told what mends it, once. The error is left
// to go on to whoever asked for the file — the classroom's and the roads' own lines still say what happened.
let staleTold = false;
window.addEventListener('vite:preloadError', () => {
  if (staleTold) return;
  staleTold = true;
  toast('A part of the game could not be loaded. If it keeps happening, reload the page — the game may have been updated.', 'grim');
});

// E hurries the walk home
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyE' && homeward && !e.repeat) hurryHome();
});

// on the way home: steps along (begun once a swing or leap is over), and a
// walk that has stalled for a few seconds is hurried instead. Begun on his feet, in the saddle or in a seat
// (a chair of Martia's, the university's desk): spent riding or seated he is sent home as surely as on foot —
// before R43 (review 4-1) only 'normal' counted, and a rider at nought rode on, told nothing, for ever.
const SETTLED = ['normal', 'ride', 'desk'];
function stepSpent(dt) {
  if (spentPending && !staminaSpent()) rouse('Your strength is back. Up you get!'); // (refilled while he waited: a second look)
  if (spentPending && SETTLED.includes(player.mode) && !player.airborne && player.hp > 0 && !sleeping && !visiting) beginHomeward();
  if (!homeward || !player.route) return;
  watch.t += dt;
  if (watch.t < 3) return;
  if (Math.hypot(player.pos.x - watch.x, player.pos.z - watch.z) < 0.6) hurryHome();
  watch.t = 0;
  watch.x = player.pos.x;
  watch.z = player.pos.z;
}

// the card's buttons — the panels stay usable abed; Esc and the map do not wake him
const isUiOpen = () => isPanelOpen() || !!deedLock; // (under a deed's lock the world waits, as under a panel)
// (tutorHeld: between a tutor's talk and his sheet `visiting` is let go for a moment; the eye stays held through it, as the keys do)
const orbitCam = createOrbitCamera(camera, renderer.domElement, () => isPanelOpen() || resting || introPlaying() || visiting || travelling || classHoldsKeys() || notebookOpen() || !!deedLock || tutorHeld);
// His height and age, worn by the figure (playerMesh.js applyLooks) and
// followed by the eye — at load, and whenever the creator or the Tome
// changes them. Looks only.
function wearLooks() {
  const look = player.setLooks(heroLooks());
  orbitCam.setBodyScale(look.scale);
}
wearLooks();
onChange((reason) => {
  if (reason === 'looks' || reason === 'load') wearLooks();
});
// In class the mouse is never locked to the scene: the speech box's replies want a pointer, and Esc must
// leave the lesson (a lock would spend it). The eye is still his — hold the button and drag, or the arrows.
{
  const canvas = renderer.domElement;
  const ask = canvas.requestPointerLock.bind(canvas);
  canvas.requestPointerLock = (...a) => (inClass() ? Promise.resolve() : ask(...a));
}
// the room the eye keeps to in the village: the hovel (by x and z, as the camera always tested it), else a room
// of the masters' places (by the height of his feet too: a storey each), else — once Martia stands — the city's
// room he is in (citykit.js roomAt: a TURNED room, which camera.js boxes in its own frame). An open zone of the
// city's (the smith's yard: no walls, ceilY Infinity, dist null) keeps no eye in.
const villageRooms = (x, y, z) => {
  const h = world.hovelInterior;
  if (x > h.minX && x < h.maxX && z > h.minZ && z < h.maxZ) return h;
  const room = insides.roomAt(x, y, z);
  if (room) return room;
  const r = world.martia.handle?.roomAt(x, y, z);
  return r && Number.isFinite(r.ceilY) ? r : null;
};
orbitCam.setGround(insides.groundAt);
orbitCam.setInterior(villageRooms);
// the eye stops at a neighbour's wall rather than pass behind it — or at a wall of the Foregate's, or of a building
// with an inside (insides.sight: its walls, its floors, a shut door's leaf), or of Martia's once it stands
const homeSight = (x, y, z, dx, dy, dz, length) => {
  const d = Math.min(world.village.sight(x, y, z, dx, dy, dz, length), world.foregate.sight(x, y, z, dx, dy, dz, length), insides.sight(x, y, z, dx, dy, dz, length));
  const city = world.martia.handle;
  return city ? Math.min(d, city.sight(x, y, z, dx, dy, dz, length)) : d;
};
orbitCam.setGuard(homeSight);
// where pointer lock is refused, a plain click on the scene is the swing
orbitCam.setOnTap(() => {
  if (player.isEnabled()) player.attack();
});

// Esc opens the settings (panels.js) wherever the keys are his, or abed under
// the rest card — never over the opening, across a talk, mid-tuck-in, on the
// walk home or in a fall (the map's M asks the same, less the rest card).
const settingsAllowed = () => !deedLock && !introPlaying() && !visiting && !talkShown() && !sleeping && (player.isEnabled() || resting);
// With the mouse held to the scene a browser keeps the Esc for itself: it lets
// go of the mouse and the page hears no key. So a lock lost that the game did
// not let go of opens the settings too — unless the window simply lost focus.
orbitCam.setOnLockLost(() => {
  if (document.hasFocus() && !isPanelOpen() && settingsAllowed()) openPanel('settings');
});

initHud();
initDamage();
initPanels(
  (opened) => {
    player.setEnabled(!opened && !keysWithheld());
    if (deedLock) showJournalOverLock(opened && openPanelId() === 'journal');
    if (resting) {
      if (opened) setRestVisible(false);
      else drawRest(); // a deed posted from bed changes his line
    }
    if (opened) {
      orbitCam.unlock();
      showPrompt(null);
      dropCall(); // a neighbour's call is not left standing over a panel
    } else if (world.chest.isOpen) {
      world.chest.setOpen(false); // closing the Chest panel lowers the lid
      sfx.creak();
    }
  },
  {
    isWounded: () => player.hp < player.maxHp - 0.01,
    onPurchase: applyPurchases,
    onWield: applyPurchases,
    onEat: () => {
      player.hp = player.maxHp;
      player.onHpChange(player.hp, player.maxHp);
    },
    // what the village plan on the map needs to know, read as it opens
    mapView: () => ({
      x: player.pos.x,
      z: player.pos.z,
      facing: player.facing,
      trees: world.mapMarks.trees,
      rocks: world.mapMarks.rocks,
      looks: farmRowLooks(),
      travel: roadsFromHere(),
    }),
    settingsAllowed,
    onResume: () => !deedLock && orbitCam.lock(), // "Return to the game" is a click: the mouse may be taken at once
  }
);

// M unrolls the map of the kingdom, and rolls it up again. Like E, it does
// nothing while asleep, dead or under another panel.
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyM' || e.repeat) return;
  if (openPanelId() === 'map') closePanel();
  // (not in class: his keys are his there, but the lesson goes on in the speech box, which a panel would lie
  // over — its keys still live under it, and the Esc that rolled the map up would walk him out of the lesson too)
  else if (!isPanelOpen() && player.isEnabled() && !inClass()) openPanel('map');
});

// His journal (deeds, sleep, the vow) is the Esc panel's third tab (panels.js), since
// 2026-12-12: J, and E with nothing in reach, opened it for an afternoon and no longer do.
// The journal opened on a page of its own (the sleep question, below):
function openJournal(page) {
  orbitCam.unlock();
  openPanel('journal', { page: page ?? (sleepAsks() ? 'sleep' : 'deeds') });
}

// N, at the university, opens his notebook (his notes, words, questions, homework
// and the papers he has printed) anywhere on the campus; in class the classroom
// has its own N
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyN' || e.repeat || place !== 'campus' || !schoolUi) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') || e.target?.isContentEditable) return;
  if (inClass() || visiting || travelling || isPanelOpen() || !player.isEnabled()) return;
  e.preventDefault();
  overlay(() => schoolUi.openNotebook());
});

initRest({
  journal: () => openPanel('journal'),
  tome: () => openPanel('tome'),
  treasury: () => openPanel('treasury'),
});
// opened again on a day already spent: he is found abed
if (staminaSpent()) {
  player.lieDownAt(world.bedRest);
  goToRest();
}

function syncHud() {
  const s = getState();
  setCoins(s.coins);
  setName(heroName());
  setRank(s.rank);
  setRankProgress(rankProgress(s.stats));
  setStreak(s.streak.current);
  setStamina(s.stamina.current, staminaCap());
  setHp(player.hp, player.maxHp);
  world.campfire.setStreak(s.streak.current, dailyDoneToday());
}
onChange(syncHud);
syncHud();

// the moment the last virtue level lands: bells, gold, the crown
onChange((reason) => {
  if (reason !== 'coronation') return;
  sfx.levelUp();
  toast('The bells ring out across the realm.', 'gold');
  toast('THE CORONATION — you are King.', 'gold');
});

// ---------- the opening, and the cold fire ----------
// A save begun from nothing opens on the opening (src/ui/intro.js): a dream
// of the crown, the waking in the hovel, the oath. ?intro=1 plays it over any
// save (it changes nothing but what is written on the oath); ?intro=0 never
// plays it, nor the cold fire's pointer after it (the smoke suite).
const introParam = new URLSearchParams(location.search).get('intro');
if (introParam === '1') {
  // asked for once: a reload should not play it again
  const url = new URL(location.href);
  url.searchParams.delete('intro');
  history.replaceState(null, '', url);
}
if (introParam === '0') introDone();
// not on a day already spent — he is abed under the rest card
const opening = !staminaSpent() && (introParam === '1' || (introParam !== '0' && introOwed()));

// the first words of a session; a newcomer's two greetings are left out when
// the opening has said them in its own way
function greet() {
  for (const m of bootMessages) if (!(opening && m.greeting)) toast(m.text, m.style);
  const promised = BRIDES.find((b) => weddingDue(b));
  if (promised && !opening) toast(`Today is your wedding day. ${CONFIG.folk[promised].name} is waiting at her father’s door.`, 'gold');
  if (opening) toast(KEYS_LINE, '');
  // a neighbour he has yet to meet, sat where he can find her (not on his very first morning: the cold fire has that)
  // (one of them, the first unmet who is where he can be found)
  const unmet = introParam !== '0' && !fireCold && NEIGHBOURS.find((n) => !folkMet(n.id) && n.seen());
  if (unmet) toast(unmet.words.STRANGER_SEEN, '');
}

// The cold fire: until a first daily deed has ever been logged the fire has
// never been lit, and a newcomer is shown the way — straight out of the
// opening a waymark hangs on his own door, and the one line is said as he
// comes out under the sky, with where to set a deed: his journal, the Esc panel's
// last tab. (The waymark went on to the Quest Board until the journal took its
// place, 2026-12-12.) The first deed logged ends it for good.
const COLD_FIRE = 'The fire is cold. Only a finished deed will light it — press Esc, open your Journal and set one.';
const WAYMARKS = {
  door: { label: 'Your door', at: () => world.door, raise: 2.25, where: 'village' },
  // at Highstrand: the way to a hall (his major's, or one the counselor pointed out) — on the
  // peak he is on, to its door (the place's `halls`); on another peak, to this peak's dock, with
  // the far peak's name ("Coppercrown · by blimp or bridge"). A CLASS she named (hallWay.room) is
  // led to on foot, into its very room ("MATH 201 · The Lantern Room"): roomMark, below
  hall: {
    get label() {
      const C = hallWay.cls ? CATALOGUE.classById(hallWay.cls) : null;
      if (hallWay.campus && hallWay.campus !== peak) return `${C ? `${C.code} on ` : ''}${peakName(hallWay.campus)} · by blimp or bridge`;
      const room = C && hallWay.room ? CATALOGUE.ROOMS?.[hallWay.room] : null;
      const name = room ? `${C.code} · ${room.name.charAt(0).toUpperCase()}${room.name.slice(1)}` : CATALOGUE.HALLS?.[hallWay.hall]?.name ?? 'your hall';
      return name.charAt(0).toUpperCase() + name.slice(1);
    },
    at: () => (hallWay.campus && hallWay.campus !== peak ? away?.dock ?? null : roomMark()?.at ?? away?.halls?.[hallWay.hall]?.door ?? null),
    paces: () => (hallWay.campus && hallWay.campus !== peak ? null : roomMark()?.paces ?? null),
    raise: 3.2,
    where: 'campus',
  },
  // in class: the station a lab waits for him at (school/steps.js runLab → session.js classLab)
  station: {
    get label() {
      const l = classLab()?.station?.label ?? 'the demonstration table';
      return l.charAt(0).toUpperCase() + l.slice(1);
    },
    at: () => classLab()?.station ?? player.pos,
    raise: 2.2,
    where: 'campus',
  },
};
// where the waymark leads at the university: { campus, hall } — a hall (HALLS' key) on a peak (CAMPUSES'
// key), his major's or one the counselor pointed out; hall null: the peak itself (she pointed him there)
let hallWay = { campus: 'commons', hall: 'en' }; // (+ room, cls: a class she named — its room is led to)

// The way on foot into the room of the class the counselor named (school/roomway.js): a few paces on from where he
// stands, and how far the whole way is — asked four times a second, not every frame. Null with no room named, on
// another peak, or off the walking map about the hall (then the mark is the hall's door, as before).
let roomMarkKept = null; // { t, room, mark }
function roomMark() {
  if (place !== 'campus' || !hallWay.room || hallWay.campus !== (peak ?? 'commons')) return null;
  const room = away?.classrooms?.[hallWay.room];
  const door = away?.halls?.[hallWay.hall]?.door;
  if (!room?.box || !door) return null;
  const now = performance.now();
  if (roomMarkKept?.room === room && now - roomMarkKept.t < 250) return roomMarkKept.mark;
  let mark = null;
  try {
    mark = routeTo(room, away, door).from(player.pos);
  } catch {
    mark = null; // (a way that cannot be worked out is the hall's door, never a broken frame)
  }
  roomMarkKept = { t: now, room, mark };
  return mark;
}
let toldWhereMajor = false; // (enterPlace: his major's peak named on the Commons, once a sitting)
const hallOfMajor = () => {
  const hall = schoolUi?.hallFor?.(school()) ?? CATALOGUE.hallFor(school() ?? {});
  return { campus: CATALOGUE.campusOfHall(hall) ?? 'commons', hall };
};
let fireCold = introParam !== '0' && noDeedYet(); // still waiting on its first deed
let waymark = null; // 'door' | 'hall' | 'station' | null — what the waymark hangs on

function stepColdFire() {
  if (waymark === 'door' && !insideHovel()) {
    waymark = null;
    caption(COLD_FIRE);
  }
}

onChange((reason) => {
  if (reason !== 'quests' || !fireCold || noDeedYet()) return;
  fireCold = false;
  waymark = null;
  // a breath after the deed's own reward is told
  setTimeout(() => toast('The fire catches. Your first deed feeds it — tend it every day, and it grows.', 'gold'), 900);
});

// Where the eye sits for the waking — side on to the cot: the orbit's yaw and
// pitch, and the height above the floor it looks at (he is lying down, not
// standing). As he gets up it swings round behind him, so the keys are handed
// over with his door straight ahead.
const WAKING_VIEW = { yaw: 1.75, pitch: 0.16, gaze: 0.7 };
const doorwards = () => Math.atan2(world.door.x - world.wakeSpot.x, world.door.z - world.wakeSpot.z);
const BEHIND_HIM = { pitch: 0.3, dist: 6 }; // the eye's yaw is his facing turned about

initIntro({
  hour: () => skyClock().getHours(),
  // abed in his hovel for the dark to lift on, seen side on
  lieDown() {
    player.lieDownAt(world.bedRest);
    player.setEnabled(false);
    orbitCam.setView(WAKING_VIEW.yaw, WAKING_VIEW.pitch, BEHIND_HIM.dist);
    orbitCam.setGaze(WAKING_VIEW.gaze);
  },
  // up off the cot, turned to his door, the eye coming round behind him
  rise(onUp) {
    orbitCam.setGaze(null);
    orbitCam.glideTo(doorwards() + Math.PI, BEHIND_HIM.pitch, 2.4);
    player.rise(world.wakeSpot, doorwards(), onUp);
  },
  stand() {
    orbitCam.setGaze(null);
    orbitCam.setView(doorwards() + Math.PI, BEHIND_HIM.pitch, BEHIND_HIM.dist);
    player.respawn(world.wakeSpot.x, world.wakeSpot.z);
    player.faceToward(world.door.x, world.door.z);
  },
  // who you are: the eye in front of him, to see him change as his height and age are set
  faceMe() {
    orbitCam.setGaze(null);
    orbitCam.glideTo(doorwards(), 0.12, 1.2);
  },
  behindMe() {
    orbitCam.glideTo(doorwards() + Math.PI, BEHIND_HIM.pitch, 1.0);
  },
  // the opening is over: the keys are his, and the way out is shown
  end() {
    introDone();
    player.setEnabled(!isPanelOpen());
    greet();
    if (fireCold) {
      if (insideHovel()) waymark = 'door';
      else setTimeout(() => caption(COLD_FIRE), 1200);
    }
  },
});
if (opening) {
  playIntro();
} else {
  setTimeout(greet, 700);
  // a newcomer back again with no deed yet logged: the fire is as cold as he left it
  if (fireCold && !staminaSpent()) setTimeout(() => caption(COLD_FIRE), 1800);
}

// The sleep plan's question (2026-12-12): once a night's planned waking time has
// passed, the next time the game is open his journal opens on its Sleep page and
// asks whether he kept it (journal.js). Asked once a night a sitting — shut
// without an answer, it waits in the journal and is asked again at the next load.
// Not over the opening, a talk, the road, a class, a deed's sheet or a nap;
// abed under the rest card it is asked all the same.
const bootAt = performance.now();
let sleepAskedFor = null; // the night it last opened the journal for, this sitting
function stepSleepAsk(force = false) {
  const q = sleepAsks();
  if (!q || (!force && q.night === sleepAskedFor)) return false;
  if (!force && performance.now() - bootAt < 3000) return false; // the greetings first
  if (isPanelOpen() || introPlaying() || visiting || travelling || inClass() || deedLock || sleeping || homeward || restTimer) return false;
  if (!player.isEnabled() && !resting) return false;
  sleepAskedFor = q.night;
  openJournal('sleep');
  return true;
}
setInterval(() => stepSleepAsk(), 1500);

// the chronicler catches up on finished weeks, quietly and off the critical
// path — he swallows his own failures, and a later load is the retry
keepChronicle().then((wrote) => {
  if (wrote.prose) toast('The Chronicler has written up last week — read it under Esc → Character → Chronicle.');
});

let wasInHovel = true; // (the songbird's tune: true at the start, so waking inside does not sing — R37)
function insideHovel() {
  const z = world.hovelInterior;
  return player.pos.x > z.minX && player.pos.x < z.maxX && player.pos.z > z.minZ && player.pos.z < z.maxZ;
}

// nearest interactable in range drives the E prompt
function nearestInteractable() {
  let best = null;
  let bestD = Infinity;
  const inside = insideHovel();
  let floor; // the floor under his feet, and...
  let here; // ...the room he is in: each looked up only when a spot asks
  for (const it of world.interactables) {
    if (it.insideOnly && !inside) continue;
    if (it.off) continue; // not to be had just now (a spot switched off: the knocking stone, shut to a man not shown it)
    // A spot with a floor of its own (`y`) is offered only from that floor — the away places'
    // rule — and a spot with a `room` only to a man in that room: the masters' insides, where a
    // thing upstairs stands over a man below. (Measured from the floor under him, not his feet,
    // so a leap does not take a spot from him.)
    if (it.y !== undefined) {
      if (floor === undefined) floor = insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
      if (Math.abs(floor - it.y) > 1.3) continue;
    }
    if (it.room !== undefined) {
      if (here === undefined) here = insides.roomAt(player.pos.x, player.pos.y, player.pos.z);
      if (typeof it.room === 'string' ? here?.id !== it.room : here !== it.room) continue;
    }
    const d = Math.hypot(player.pos.x - it.x, player.pos.z - it.z);
    if (d < it.radius && d < bestD) {
      bestD = d;
      best = it;
    }
  }
  return best;
}

function doorDist() {
  return Math.hypot(player.pos.x - world.door.x, player.pos.z - world.door.z);
}

// With the plough in his hands E has two uses only: a ridge that wants
// ploughing (offered from further off than the hoe's — he stands on the last
// ridge's crown, a ridge's breadth from the next), or setting the plough down.
// C sets it down anywhere — among ridges that want it, E would only plough.
const PLOUGH_REACH = 2.6;
const ploughLeave = { id: 'plough-leave', label: 'leave the plough', x: 0, z: 0 };
function haulAction() {
  const s = world.field.spot;
  const ridgeWaits = farmJob() === 'till' && !getState().farm.done.includes(s.row);
  // ...and only from inside the fence: the reach is longer than the headland is wide
  const me = world.field.toField(player.pos.x, player.pos.z);
  const within = Math.abs(me.u) < world.field.halfLength + 1 && Math.abs(me.v) < (world.field.rows * LAYOUT.field.spacing) / 2 + 1;
  if (ridgeWaits && within && Math.hypot(player.pos.x - s.x, player.pos.z - s.z) < PLOUGH_REACH) return s;
  ploughLeave.x = player.pos.x + Math.sin(player.facing) * 0.5;
  ploughLeave.z = player.pos.z + Math.cos(player.facing) * 0.5;
  return ploughLeave;
}

// the door and the panel-interactables all share the E key; nearest wins
const getDown = { id: 'dismount', x: 0, z: 0, y: 0, raise: 1.9 };
function nearestAction() {
  const inMartia = martia.nearest(); // (asked first; null anywhere but at a spot of the city's)
  if (inMartia || martia.room) return inMartia;
  if (player.riding) {
    // in the saddle E does one thing: gets him down
    if (player.gettingDown()) return null;
    getDown.x = player.pos.x;
    getDown.z = player.pos.z;
    getDown.y = player.pos.y;
    return getDown;
  }
  if (player.haul) return haulAction();
  // a neighbour's call standing, E answers it — whatever else lies nearer (the plough may be set down at her bench)
  for (const n of NEIGHBOURS) {
    const s = n.body.spot;
    if (n.callLeft > 0 && s.kind === 'talk' && Math.hypot(player.pos.x - s.x, player.pos.z - s.z) < s.radius) return s;
  }
  let it = nearestInteractable();
  // the plough left standing on the strip: at its handles they win over the ridge underfoot
  const ps = world.field.plough.spot;
  if (it?.id === 'field' && Math.hypot(player.pos.x - ps.x, player.pos.z - ps.z) < 1.0) it = ps;
  const dDoor = doorDist();
  // A newcomer's first E is his own door: straight out of the opening, while
  // it stands shut, it is offered from anywhere in reach — the cot and the
  // chest, nearer though they are, would only send him back to bed.
  if (waymark === 'door' && !world.door.isOpen && dDoor < world.door.radius) return { id: 'door', x: world.door.x, z: world.door.z };
  const itD = it ? Math.hypot(player.pos.x - it.x, player.pos.z - it.z) : Infinity;
  if (dDoor < world.door.radius && dDoor < itD) return { id: 'door', x: world.door.x, z: world.door.z };
  return it;
}

// what E would do at one of the folk, or at her door
function folkPrompt(a) {
  const n = neighbour(a.id);
  const met = folkMet(n.id);
  const name = n.cfg.name;
  if (a.kind === 'knock') return met ? `knock at ${name}’s door` : 'knock at the door';
  if (n.callLeft > 0) return `answer ${n.pronoun}`;
  return met ? (n.metLabel?.(name) ?? `talk with ${name}`) : n.stranger;
}

// the panels E may open at a thing of the world (panels.js openPanel's own ids — keep the two lists alike): the
// E chain's last branch opens one of these and refuses any other id (Martia, 2026-12-07)
const PANEL_IDS = ['board', 'journal', 'tome', 'ledger', 'treasury', 'settings', 'chest', 'rack', 'map', 'vow', 'smith'];

function promptText(a) {
  const label =
    a.martia ? a.label // (a spot of Martia's: its words are its own, whatever its id)
    : a.id === 'door' ? (world.door.isOpen ? 'close the door' : 'open the door')
    : a.id === 'horse' ? `ride ${horseName() ? escHtml(horseName()) : 'your horse'}`
    : a.id === 'dismount' ? 'get down'
    : neighbour(a.id) ? folkPrompt(a)
    : a.label;
  return `Press <b>E</b> — ${label}`;
}

// where the prompt tag hangs on screen: a spot above the object, projected
// through the camera each frame; behind-the-camera projections hide the tag
const PROMPT_RAISE = 2.0;
const promptV = new THREE.Vector3();
function promptScreenPos(a) {
  // the render hasn't refreshed the camera's matrices yet this frame;
  // projecting through last frame's leaves the tag swimming while the
  // camera moves (updateMatrixWorld also refreshes matrixWorldInverse)
  camera.updateMatrixWorld();
  promptV.set(a.x, (a.y ?? groundHere(a.x, a.z)) + (a.raise ?? PROMPT_RAISE), a.z).project(camera);
  if (promptV.z > 1) return null;
  // (hud.js placePrompt keeps the tag on the screen: it knows the tag's size)
  return [(promptV.x * 0.5 + 0.5) * window.innerWidth, (-promptV.y * 0.5 + 0.5) * window.innerHeight];
}

// Where the waymark hangs: over its target while the camera has that in
// view, else at the side of the screen to turn toward. It is put away while
// the E prompt is on the very same thing, under a panel, and whenever the
// keys are not his.
function waymarkPlace() {
  // a lab waiting for him at a station of the room outranks every other waymark while it waits
  const id = classLab()?.waiting && classLab().station ? 'station' : waymark;
  // (with none of the game's own in hand: the Ascension's — Sir Warin, the workbench, the work taken)
  const w = WAYMARKS[id] ?? ascent.waymark();
  if (!w || w.where !== place || !player.isEnabled() || promptFor?.id === (w.id ?? id)) return null;
  const at = w.at();
  if (!at) return null; // (nowhere to point on this peak: a hall not built, a peak with no dock)
  const y = (at.y ?? groundHere(at.x, at.z)) + w.raise;
  camera.updateMatrixWorld();
  promptV.set(at.x, y, at.z).project(camera);
  const paces = w.paces?.() ?? Math.round(Math.hypot(at.x - player.pos.x, at.z - player.pos.z)); // (the way on foot, where it is known)
  const text = paces > 3 ? `${w.label} · ${paces} paces` : w.label;
  if (promptV.z < 1 && Math.abs(promptV.x) < 0.88 && Math.abs(promptV.y) < 0.88) {
    const px = (promptV.x * 0.5 + 0.5) * window.innerWidth;
    const py = (-promptV.y * 0.5 + 0.5) * window.innerHeight;
    return { text, pos: [px, Math.max(py, 56)], edge: null };
  }
  // out of view: in the camera's own frame, +x is to the right
  promptV.set(at.x, y, at.z).applyMatrix4(camera.matrixWorldInverse);
  return { text, pos: null, edge: promptV.x > 0 ? 'right' : 'left' };
}

// the villagers mark your coming — once per visit, a nod and a quiet word
world.exchequer.onGreet = () => {
  const clerk = world.exchequer.clerk;
  if (clerk.walking()) {
    toast(clerk.where() === 'home' ? 'The clerk nods to you on his way home.' : 'The clerk wishes you good morning on his way to the booth.', '');
    return;
  }
  toast(loggedToday() ? 'The clerk nods to you.' : 'The clerk looks up. Any coin come in or go out today?', '');
};
// The clerk keeps the day's hours (src/scene/clerk.js): he will not leave his
// counter while the player is at the ledger, and what he does is told only to
// a player near enough to see it.
world.exchequer.clerk.held = () => openPanelId() === 'treasury';
world.exchequer.clerk.onSound = (kind, vol) => sfx[kind](vol);
world.exchequer.clerk.onEvent = (kind, near) => {
  const line = {
    leaves: 'The clerk shuts his ledger and sets off home for the night.',
    home: 'The clerk goes inside and shuts the door behind him.',
    abed: `The clerk has gone to bed. A light still shows inside — ${CONFIG.folk.clerkwife.name} is staying up a while longer.`,
    comes: 'The clerk is at his counter.',
  }[kind];
  if (line && near < (kind === 'abed' ? 18 : 12)) toast(line, '');
};
// his shed door, as loud as it is near
world.miller.night.onSound = (kind, at) => {
  const vol = Math.min(1, Math.max(0, 1.15 - Math.hypot(player.pos.x - at.x, player.pos.z - at.z) / 14));
  if (vol > 0.05) sfx[kind](vol);
};
world.miller.onGreet = () => {
  // a stranger gets no passing wave: the miller's introduction is his greeting
  if (introductions && (!hasMet('miller') || millerTalking)) return;
  toast('The miller raises a floury hand.', '');
};
// Meeting the miller: the first time he is ever come near (once a save —
// `met.miller`), the miller turns to him and says who he is and what he pays
// for, in the speech box the folk talk in (src/folk/millerTalk.js). It waits
// for a moment when the keys are the player's and he is on his feet — not
// mid-swing or mid-leap, not at work or sat down, never on the walk home
// spent, never under a panel or across another talk. ?intro=0 leaves it out
// with the rest of a newcomer's welcome (the smoke suite's old first load).
const introductions = introParam !== '0';

// ---------- the Ascension Arc (v5) ----------
// The Five Paths, Sir Warin and his yard, the foes out along the east road and
// the Coronation all live in src/ascent/ (ascent.js is their glue). main.js gives
// it this handle and calls back from the loop, the swing, E, a death and a journey.
const ascent = initAscent({
  scene,
  camera,
  player,
  world,
  rats,
  dummy,
  orbitCam,
  terrainHeight,
  toast,
  caption,
  callOut,
  sfx,
  showDamage,
  runTalk,
  talkTo,
  // the spot a staged talk's eye turns about, moved (the Coronation stands him somewhere new);
  // y: its floor — left out, the floor there at his own height (the land, where nothing is built)
  focusOn(x, z, y) {
    if (talkFocus) talkFocus = { x, y: y ?? insides.groundAt(x, z, player.pos.y + 0.5), z };
  },
  isPanelOpen,
  place: () => place,
  onTheRoad: () => travelling, // (a journey, or a load that is still on its way to the peak he left off on)
  // (a deed's time: the game under the sheet, or about to be at the lock's next look)
  covered: () => !!deedLock || (lockMode !== 'off' && !!lockingDeed()),
  hour: () => skyClock().getHours(),
  introductions,
  insides, // the masters' places build their floors, rooms and guard boxes into it (src/scene/insides.js)
  // the village's folk as minds (The Five Virtues: the dragic's Read Mind and Mind Speech — below, by the folk)
  minds: () => folkMinds(),
  castAtSeal: (art) => martia.castAtSeal(art),
  mindRead: (m) => readFolkMind(m),
  mindSpeak: (m) => speakToFolkMind(m),
});

// ---------- Martia ----------
// What happens in the city — the smith, the restaurants, the knights' club, the Artificers' Square, the
// racecourse, the Strip — lives in src/martia/, in the city's own lazy chunk (martia.js is its glue). This is
// its door (src/martia/door.js), given this handle; main.js calls it from the loop, E, the keys' rule, a deed's
// sheet, a death and a journey. Every one of those calls does nothing until the city stands
// (world.martia.handle) and the glue is alive.
const martia = martiaDoor({
  scene,
  world,
  player,
  camera,
  orbitCam,
  toast,
  caption,
  runTalk,
  talkTo,
  talking,
  sfx,
  foes: ascent.foes,
  arts: ascent.arts,
  ascent,
  roomCamera(room) {
    orbitCam.setGround(room ? player.groundAt : insides.groundAt);
    orbitCam.setInterior(room ? null : villageRooms);
    orbitCam.setGuard(room ? room.sight : homeSight);
    orbitCam.snap();
  },
  hour: () => clockHour(skyClock()), // 0..24, as the sky shows it
  clock: worldClock, // (the world's: it runs on under ?hour=)
  // the householders' reading of his real day (folk/householdTalk.js), for whoever in the city asks after it
  // …and two of his own (RULINGS R24): his name ('' when he has none) and today's done deeds in his own words
  facts() {
    const sky = skyAt(skyClock(), CONFIG.sky.latitude, CONFIG.sky.sunrise, CONFIG.sky.sunset);
    return {
      ...householdFacts({ id: 'martia' }, { hour: skyClock().getHours(), wounded: player.hp < player.maxHp - 0.01, night: sky.sunAlt < -4, moonLit: sky.moonLit, waxing: sky.phase < 0.5 }),
      name: heroName(),
      doneToday: dailyDeeds().filter((d) => d.completed).map((d) => d.text),
    };
  },
  // (refused under another panel, or under a deed's sheet: false, and nothing opens)
  openPanel(id) {
    if (isPanelOpen() || deedLock) return false;
    orbitCam.unlock();
    openPanel(id);
    return true;
  },
  hostPanel, // (the smith's panel: its parchment is in index.html, what fills it comes with the city)
  addCommands, // (each district's rows for the test world's command line)
  state: { spendCoins, addCoins, commit: commitMartia, hasMet, meet, getState },
  // the keys handed back once the glue lets go of them (a hold at a race's line, a fade over) — as everywhere here
  release() {
    if (!isPanelOpen() && !keysWithheld()) player.setEnabled(true);
  },
  // the screen darkened for a fade of the city's (and lifted)
  dim(on) {
    fadeEl.classList.toggle('show', !!on);
  },
  // what of home world.js cannot reach, to be taken out of the draw while he is in the city
  homeExtras,
});

const MEET_RANGE = 4; // the miller's own notice range: his nod and his words come together
let millerTalking = false;
function stepMeeting() {
  if (!introductions || hasMet('miller') || visiting) return;
  if (world.miller.abed()) return; // asleep behind his shut door: he says who he is in the morning
  if (!atLeisure() || homeward || spentPending || isPanelOpen()) return;
  const m = world.miller.at();
  if (Math.hypot(player.pos.x - m.x, player.pos.z - m.z) > MEET_RANGE) return;
  meetMiller();
}

// The talk, staged as a neighbour's is (visit(), below): the keys let go, he
// steps to a guest's distance, the miller stands and turns to him, the eye
// comes round — and all is put back after.
async function meetMiller() {
  visiting = true;
  millerTalking = true;
  meet('miller'); // told once: a talk left unheard is still an introduction made
  const m = world.miller;
  const view = orbitCam.getView();
  let mine = null;
  dropCall();
  player.setEnabled(false);
  player.invulnerable = true; // nothing bites a man mid-sentence (the rats are his yard's)
  showPrompt(null);
  orbitCam.unlock(); // the mouse is wanted for the box
  try {
    const at = m.at();
    m.attend(player.pos);
    m.nod();
    player.attend = at;
    // a guest's distance: neither on top of him nor across the yard
    const far = Math.hypot(player.pos.x - at.x, player.pos.z - at.z) || 1;
    const want = Math.min(2.4, Math.max(1.7, far));
    const his = { x: at.x + ((player.pos.x - at.x) / far) * want, z: at.z + ((player.pos.z - at.z) / far) * want };
    // the eye on the side away from his granary, so the building stands behind neither of them
    const G = LAYOUT.granary;
    const gd = Math.hypot(G.x - at.x, G.z - at.z) || 1;
    frameTalk({ hers: at, his, along: { x: (G.x - at.x) / gd, z: (G.z - at.z) / gd } }, false);
    if (Math.abs(want - far) > 0.15) {
      player.walkRoute([his], () => {});
      mine = player.route;
      await until(() => player.route !== mine, 2.3);
      if (player.route === mine) player.route = null;
    } else {
      await until(() => false, 0.4); // (the two of them turned to one another)
    }
    if (abed()) return;
    await runTalk((t) => millerWords.introduce(t), {
      onVoice: (who, on) => m.speaking(on),
      you: () => heroName() || 'You',
    });
    m.nod();
    setTimeout(() => toast(millerWords.after(), ''), 400);
  } finally {
    m.speaking(false);
    m.attend(null);
    if (mine && player.route === mine) player.route = null;
    player.attend = null;
    if (!abed()) player.invulnerable = false;
    talkFocus = null;
    orbitCam.glideTo(view.yaw, view.pitch, 0.5);
    orbitCam.zoomTo(view.dist);
    orbitCam.setGaze(null);
    // the keys come back a beat late: the press that ended the talk is not also a swing or an E at him
    setTimeout(() => {
      visiting = false;
      millerTalking = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }, 280);
  }
}

// after that, E at the miller is just a word on the day's tally for the rat-catcher
function millerGreeting() {
  if (world.miller.abed()) {
    toast('A slow snore comes through the planks. The miller is asleep until morning.', '');
    return;
  }
  const n = getState().counters.ratsKilled;
  const line = n === 0 ? 'Rats in my grain again, friend. Two coins a tail — the offer stands.' : n < CONFIG.rats.count ? `${n === 1 ? 'One tail' : `${n} tails`} today. The grain breathes easier.` : 'The granary is quiet at last. Until tomorrow, anyway.';
  toast(line, n === 0 ? '' : 'gold');
  speakLine('The miller', line); // (his own words, said aloud)
}

// A toast that tells of words called through a door ("The potter calls through the door: “…”"): told, and the words
// said aloud in the caller's voice (speech.js).
function sayToast(text) {
  toast(text, '');
  const m = /^(.+?) calls (?:through the door|from inside): “(.+)”$/.exec(text ?? '');
  if (m) speakLine(m[1], m[2]);
}

// ---------- the folk ----------
// The neighbours who are at home (src/folk/): the woman of the flax garth, on
// the bench at her door or within, and Roger the farmer, about his yard and
// at the wheat field's fence by day, on the bench at his door of an evening
// and within at night — where a knock brings either to the doorway. A stranger who comes near Mabel is called to
// (the keys still his); if he answers, or walks up, they talk, and that first
// talk is an introduction (hers asks his name). The farmer calls to no one: he
// talks when a man comes up to him and presses E, and is told the name. From then each
// is a friend: E at them, or a knock at their door, is a visit. Each is one
// entry in NEIGHBOURS: the body in the world (flaxwife.js, farmer.js), the
// words (…Talk.js), and the little the two differ in.
//
// The other twenty-one houses have their people too — the householders
// (src/folk/householder.js; households.js says who). They are lighter folk:
// each is at work about the yard by day, at ease by the door of an evening
// and within at night; they call to no one and come to no knock (a knock is
// answered through the door); and their talk is short (householdTalk.js).
// But each is an entry in NEIGHBOURS like the rest — `light` marks them —
// and a talk with one is staged by the same visit().
const FOLK = CONFIG.folk.flaxwife;
const her = world.flaxwife;
const farmer = world.farmer;
const agnes = world.clerkwife;
// Bonds & Bloodline (v4; never told in the game before it happens): the two young women at their fathers' doors
// (src/folk/maiden.js), and — once one is his wife — her at his hovel (src/folk/wife.js) and their child. The body at
// her father's door is then kept within for good.
const isabel = world.weaver;
const beatrice = world.chandler;
const wife = world.wife;
const kid = world.child;
function homeWife() {
  const id = wifeId();
  if (wife.who() !== id) wife.wed(id);
  for (const b of BRIDES) world[b].pin(b === id ? 'in' : folkParam(b), { atOnce: b === id });
}
homeWife();
// the evening walk: the scene darkens under the speech box while they walk, and lifts as they come back
async function bondFade(on, words) {
  await veil(on, on ? words : '');
  if (!on && words) toast(words, '');
}
// The wedding, told over black (src/ui/wedding.js); while it is dark she comes home with him, and he is set down
// before his own door.
async function bondWedding(id) {
  const F = CONFIG.folk[id];
  const him = heroName();
  await playWedding(
    [
      'The whole of Brackenley turned out on the green.',
      `Alice brought a barrel. ${CONFIG.folk.flaxwife.name} cried, and said she wasn’t crying.`,
      `${F.father} gave ${F.name} away, and the two of you made your promises in front of everyone.`,
      `${F.name} is your wife${him ? `, ${him}` : ''}.`,
      'That evening, she came home with you.',
    ],
    {
      onDark: () => {
        wed(id);
        homeWife();
        const hx = LAYOUT.hovel.x;
        const hz = LAYOUT.hovel.z;
        if (wife.inside()) player.respawn(world.wakeSpot.x, world.wakeSpot.z);
        else player.respawn(hx + 3.0, hz + 0.35);
        player.facing = -Math.PI / 2;
        player.mesh.group.rotation.y = player.facing;
      },
    }
  );
  setTimeout(() => {
    toast(`You are married. ${F.name} lives with you now.`, 'gold');
    callOut(F.name, id === 'weaver' ? 'So this is home. It’ll do — it’ll more than do.' : 'Home. I like the sound of that.', { seconds: 3.2 });
  }, 900);
}
// When she goes to her bed the wayside house goes dark (world.js): told to a
// player near enough to see it — never on a load, when it was dark already.
let agnesAsleep = null;
function stepAgnesAsleep() {
  const now = agnes.asleep();
  if (agnesAsleep === false && now) {
    const door = world.village.doors.wayside;
    if (Math.hypot(player.pos.x - door.x, player.pos.z - door.z) < 18) toast(`The last light goes out in the clerk’s house. ${CONFIG.folk.clerkwife.name} has gone to bed.`, '');
  }
  agnesAsleep = now;
}
initTalk();

// ---------- the voices (src/ui/speech.js) ----------
// Every line said in the speech box is spoken aloud in its speaker's own voice. Who is a man or a woman, and young
// or old, is told here by every name the box may call them by (a stranger's name and their own share one voice);
// CONFIG.speech.cast tunes a few by hand.
function castTheVoices() {
  const F = CONFIG.folk;
  castVoice(['A neighbor', F.flaxwife.name], { key: 'flaxwife', sex: 'f', age: 'young' });
  castVoice(['A woman', F.clerkwife.name], { key: 'clerkwife', sex: 'f', age: 'adult' });
  castVoice(['The farmer', F.farmer.name], { key: 'farmer', sex: 'm', age: 'old' });
  for (const id of ['weaver', 'chandler']) castVoice([F[id].name], { key: id, sex: 'f', age: 'young' });
  for (const h of HOUSEHOLDS) {
    const old = (h.stoop ?? 0) >= 0.15 || /\bold\b/i.test(h.title);
    const young = /\byoung\b|maid\b/i.test(h.title);
    castVoice([h.name, h.title], { key: h.id, sex: h.sex, age: old ? 'old' : young ? 'young' : 'adult' });
  }
  castVoice([DEALER.name, DEALER.trade], { key: 'hugh', sex: 'm', age: 'adult' });
  castVoice(['Aldous Penn', 'Aldous', 'the librarian'], { key: 'librarian', sex: 'm', age: 'old' });
  const { CAMPUSES = {}, ROOMS = {} } = CATALOGUE;
  const sexOf = (o) => (o?.woman ? 'f' : 'm');
  castVoice([COUNSELOR.name, COUNSELOR.short], { key: 'counselor', sex: sexOf(COUNSELOR) });
  for (const c of Object.values(CAMPUSES)) if (c.advisor && c.advisor.name !== COUNSELOR.name) castVoice([c.advisor.name, c.advisor.short], { key: `advisor:${c.advisor.name}`, sex: sexOf(c.advisor) });
  for (const [id, r] of Object.entries(ROOMS)) {
    if (r.teacher) castVoice([r.teacher.name, r.teacher.short], { key: `prof:${id}`, sex: sexOf(r.teacher) });
    for (const p of r.people ?? []) if (p.name) castVoice([p.name], { key: `person:${id}:${p.name}`, sex: sexOf(p) });
  }
  for (const tu of TUTORS) castVoice([tu.name, tu.short], { key: `tutor:${tu.id}`, sex: sexOf(tu) });
  for (const show of CONFIG.theater?.shows ?? [])
    for (const c of Object.values(show.cast ?? {})) castVoice([c.name], { key: `cast:${show.id}:${c.name}`, sex: sexOf(c), age: /\bold\b/i.test(c.name) ? 'old' : 'adult' });
  // (the masters, the miller and the folk's own are tuned by hand: CONFIG.speech.cast)
}
castTheVoices();

const NEIGHBOURS = [
  {
    id: 'flaxwife',
    body: her,
    cfg: CONFIG.folk.flaxwife,
    words: flaxwifeWords,
    pronoun: 'her',
    stranger: 'greet your neighbor', // what E does at a stranger who has not called
    talksAt: ['bench', 'afoot', 'door'], // the stances a talk may begin from
    seated: (at) => at === 'bench',
    seen: () => her.where() === 'bench', // where a newcomer is told of her at a load
    looks: () => flaxwifeWords.looksUp(skyClock().getHours(), her.lit()),
    // what her words want to know of the world
    now: () => ({ lit: her.lit() }),
    parting: (hour) => flaxwifeWords.parting(hour),
  },
  {
    // Roger the farmer (src/folk/farmer.js: a householder's body that comes to a knock): the wheat field is
    // his, and he takes a man on as his hand, teaches him and pays him (farmerTalk.js; the field's own part
    // of it is below: "the wheat field").
    id: 'farmer',
    body: farmer,
    cfg: CONFIG.folk.farmer,
    words: farmerWords,
    pronoun: 'him',
    calls: false, // he calls to no one: he talks when a man comes up to him (E at him, or a knock at his door)
    stranger: 'greet the farmer',
    metLabel: (name) => (farmStanding() === 'hand' && farmJob() ? `ask ${name} about the day’s work` : `talk with ${name}`),
    talksAt: ['work', 'rest', 'afoot', 'door'],
    seated: () => farmer.seated(),
    seen: () => farmer.stance() === 'work' || farmer.stance() === 'rest',
    looks: () => farmerWords.looks(farmer.stance()),
    now: () => ({}),
    parting: (hour, at) => farmerWords.parting(hour, at),
  },
  {
    // The clerk's wife (src/folk/clerkwife.js): Mabel's day and door at her own
    // bench, but she calls to no one — a stranger who comes near gets a nod, and
    // E begins the introduction. A friend's talk is her tally: the day's coin,
    // into the Treasury's day book (clerkwifeTalk.js).
    id: 'clerkwife',
    body: agnes,
    cfg: CONFIG.folk.clerkwife,
    words: agnesTalk,
    pronoun: 'her',
    calls: false,
    stranger: 'greet the clerk’s wife',
    metLabel: (name) => `tell ${name} about today’s coin`,
    talksAt: ['bench', 'afoot', 'door'],
    seated: (at) => at === 'bench',
    seen: () => false,
    looks: () => agnesTalk.looksUp(skyClock().getHours(), agnes.lit()),
    strangerNod: agnesTalk.strangerNod,
    now: () => {
      const clerk = world.exchequer.clerk;
      return {
        lit: agnes.lit(),
        husbandHome: clerk.where() === 'home' && !clerk.walking(), // he is in, by the fire…
        husbandAbed: clerk.state().abed, // …or abed
        onCut: () => sfx.coin(), // a notch cut in her tally — the day book's own chink
      };
    },
    parting: (hour) => agnesTalk.parting(hour),
  },
  // The two young women (src/folk/maiden.js, maidenTalk.js): Mabel's day and door at their own, but they call to
  // no one and never ask his name. What else a talk with one may come to is maidenTalk.js's, and told nowhere.
  ...BRIDES.map((id) => ({
    id,
    body: world[id],
    cfg: CONFIG.folk[id],
    words: {
      introduce: maidenWords.introduceFor(id),
      visit: maidenWords.visitFor(id),
      befriended: maidenWords.befriendedFor(id),
      turnsBack: maidenWords.turnsBackFor(id),
      gone: maidenWords.goneFor(id),
    },
    pronoun: 'her',
    calls: false,
    stranger: id === 'weaver' ? 'greet the weaver’s daughter' : 'greet the chandler’s daughter',
    talksAt: ['bench', 'afoot', 'door'],
    seated: (at) => at === 'bench' && id === 'chandler',
    seen: () => false,
    gone: () => wifeId() === id, // she lives at the hovel now: a knock here is answered by her father
    looks: () => maidenWords.looksUpFor(id)(skyClock().getHours(), world[id].lit()),
    strangerNod: maidenWords.strangerNodFor(id),
    now: () => ({ lit: world[id].lit(), fade: bondFade, wedding: bondWedding }),
    parting: (hour) => (wifeId() === id ? null : maidenWords.partingFor(id)(hour)),
  })),
  {
    // his wife, at home (src/folk/wife.js, wifeTalk.js): met long since — `known` stands in for the meeting
    id: 'wife',
    body: wife,
    cfg: {
      get name() {
        return wifeId() ? CONFIG.folk[wifeId()].name : 'your wife';
      },
    },
    words: wifeWords,
    known: () => !!wifeId(),
    pronoun: 'her',
    calls: false,
    stranger: 'talk with your wife',
    talksAt: ['bench', 'hearth'],
    seated: () => true,
    seen: () => false,
    looks: () => wifeWords.looksUp(),
    now: () => ({ lit: wife.lit() }),
    parting: (hour) => wifeWords.parting(hour),
  },
];
for (const b of world.householders) {
  const spec = b.spec;
  const words = householdWords(spec);
  NEIGHBOURS.push({
    id: spec.id,
    body: b,
    cfg: { name: spec.name },
    words,
    pronoun: spec.sex === 'f' ? 'her' : 'him',
    calls: false,
    light: true, // a neighbour known, not a friend made: the meeting is told plainly, and a knock is answered through the door
    stranger: `greet ${spec.title}`,
    talksAt: ['work', 'rest', 'afoot'],
    seated: () => b.seated(),
    seen: () => false,
    looks: () => words.looks(b.stance()),
    // what their answers want to know of the world (householdTalk.js facts)
    now: () => {
      const sky = skyAt(skyClock(), CONFIG.sky.latitude, CONFIG.sky.sunrise, CONFIG.sky.sunset);
      return { station: b.state().station, night: sky.sunAlt < -4, moonLit: sky.moonLit, waxing: sky.phase < 0.5 };
    },
    parting: () => words.parting(),
  });
}
let lastNod = -Infinity; // when a householder's nod was last told of (CONFIG.householders.nodEvery apart, at the least)
for (const n of NEIGHBOURS) {
  n.hailed = false; // they have spoken to him as he came by: not again till he has gone off and come back
  n.beckoned = false; // …and the call was not answered: if he walks up to them all the same, they talk
  n.callLeft = 0; // seconds their call has yet to stand (0: none stands)
  n.body.onGreet = () => {
    if (n.light) {
      // a householder who knows him: a word of it, now and then (a stranger's glance is seen, not told)
      const t = performance.now() / 1000;
      if (!folkMet(n.id) || keysWithheld() || t - lastNod < CONFIG.householders.nodEvery) return;
      lastNod = t;
      toast(n.looks(), '');
    } else if (n.known?.() ?? folkMet(n.id)) toast(n.looks(), '');
    else if (n.strangerNod) toast(n.strangerNod, ''); // (a stranger gets their first words instead — or, from one who calls to no one, a nod)
  };
  // (the householders' work is not heard over the opening: a hoe at every other breath of the dream)
  n.body.onSound = (kind, vol) => {
    if (!(n.light && introPlaying())) sfx[kind]?.(vol);
  };
}
const neighbour = (id) => NEIGHBOURS.find((n) => n.id === id);
let talkFocus = null; // while they talk: the spot between the two, which the eye turns about

// what a staged scene waits on, in the world's own time: each { test, left, done }
const waits = [];
const until = (test, seconds) => new Promise((done) => waits.push({ test, left: seconds, done }));
function stepWaits(dt) {
  for (let i = waits.length - 1; i >= 0; i--) {
    const w = waits[i];
    w.left -= dt;
    if (w.left > 0 && !w.test()) continue;
    waits.splice(i, 1);
    w.done();
  }
}

// free to be spoken to: the keys his, on his feet, about nothing else
const atLeisure = () => player.isEnabled() && !keysWithheld() && player.mode === 'normal' && !player.haul && !player.airborne && player.jumpIn === 0 && player.hp > 0;

// a call taken back: it has stood its time, he has walked off, or a panel has covered it (no `n`: any that stands)
function dropCall(n) {
  for (const m of n ? [n] : NEIGHBOURS) {
    if (m.callLeft <= 0) continue;
    m.callLeft = 0;
    m.body.called(false);
    hush();
  }
}

// Each step, until they have met: a stranger who comes near one of them is
// called to and left his keys. He may answer (E), walk up (the talk takes hold
// of itself — while the call stands, and after it for as long as he stays
// about), or walk on: the call lapses, and they will speak again the next time
// he comes by — once he has been `callGone` off. One call at a time.
function stepHail(dt) {
  if (visiting) return;
  for (const n of NEIGHBOURS) {
    if (folkMet(n.id) || n.calls === false) continue;
    const b = n.body;
    const F = n.cfg;
    const walkedUp = () => atLeisure() && b.hails(player.pos, F.reach) && player.vel.length() <= CONFIG.player.walkSpeed * player.paceScale * 1.1;
    if (n.callLeft > 0) {
      // (dropped while there is still time on it: dropCall() does nothing for a call that is not standing)
      if (n.callLeft <= dt || !b.hails(player.pos, F.callGone)) dropCall(n);
      else {
        n.callLeft -= dt;
        if (walkedUp()) visit(n, 'hail'); // come up at a walk: he means to speak
      }
      return;
    }
    if (n.hailed) {
      const far = Math.hypot(player.pos.x - b.at().x, player.pos.z - b.at().z);
      if (far > F.callGone) n.hailed = n.beckoned = false;
      else if (n.beckoned && walkedUp()) return void visit(n, 'hail');
    }
  }
  for (const n of NEIGHBOURS) {
    if (folkMet(n.id) || n.calls === false || n.hailed || !atLeisure() || !n.body.hails(player.pos, n.cfg.hail)) continue;
    n.hailed = n.beckoned = true;
    n.callLeft = n.cfg.callFor;
    n.body.called(true);
    n.body.nod();
    const first = n.words.firstWords(n.body.stance(), skyClock().getHours());
    callOut(first.who, first.text, { aside: first.aside, hint: `E — answer ${n.pronoun}`, seconds: 0 }); // (it stands by the world's clock: dropCall)
    return;
  }
}

// The eye for a talk: round to one side of the line between them, low and
// near, turning about a spot nearer them than him — so both are seen, and the
// neighbour's face. Of the two sides it takes the one toward their door (at
// the flax garth the birches stand on the other).
function frameTalk(stage, seated) {
  const { hers, his, along } = stage;
  talkFocus = { x: hers.x + (his.x - hers.x) * 0.35, y: terrainHeight(his.x, his.z), z: hers.z + (his.z - hers.z) * 0.35 };
  const line = Math.atan2(his.x - hers.x, his.z - hers.z);
  const side = (yaw) => Math.sin(yaw) * along.x + Math.cos(yaw) * along.z; // how far along their front wall the eye would stand
  const yaw = [line + 0.6, line - 0.6].sort((a, b) => side(a) - side(b))[0];
  orbitCam.glideTo(yaw, 0.18, 0.9);
  orbitCam.zoomTo(3.2);
  orbitCam.setGaze(seated ? 0.6 : 0.75);
}

// A talk with one of them, staged: the keys let go of him, he steps to where a
// guest stands, the two turn to one another, the eye comes round, and the
// speech box runs their script — then all is put back as it was. how: 'hail'
// he has come up to their call · 'talk' he pressed E at them · 'knock' at their door.
async function visit(n, how) {
  if (visiting || abed() || sleeping) return; // (spent, he is on his way to bed — not to be stopped for a talk)
  const b = n.body;
  visiting = true;
  let mine = null; // the few steps he takes to a guest's place: this scene's own walk, and the only one it may call off
  n.hailed = true; // they have spoken to him now, however this ends…
  n.beckoned = false; // …and will not draw him into talk again till he has gone off and come back
  for (const m of NEIGHBOURS) {
    m.callLeft = 0; // (a call that stands, stands on in the box till the talk takes it over)
    m.body.called(false);
  }
  const view = orbitCam.getView();
  const knew = n.known?.() ?? folkMet(n.id);
  const nameBefore = heroName();
  player.setEnabled(false);
  player.invulnerable = true; // nothing bites a man mid-sentence
  showPrompt(null);
  orbitCam.unlock(); // the mouse is wanted for the box
  try {
    let at = how === 'knock' ? 'door' : b.stance();
    if (how === 'knock') {
      // up to the door, three raps of his fist, and they are on their way to it
      if (b.stance() !== 'within') return;
      hush();
      player.attend = b.places.door;
      player.walkRoute([b.doorFront(0.62)], () => {});
      mine = player.route;
      await until(() => player.route !== mine, 1.2);
      if (player.route === mine) player.route = null;
      await until(() => false, 0.25); // (turned square to it)
      if (abed()) return;
      if (b.asleep?.()) {
        // abed in earnest (the clerk's wife, from her bedtime till she is up): his raps, and no one comes
        player.knock();
        setTimeout(() => sfx.knock(), KNOCK_RAPS[0] * 1000);
        await until(() => false, 1.6);
        toast(n.words.asleep?.() ?? 'No one comes to the door.', '');
        return;
      }
      if (!b.knock()) return;
      player.knock();
      setTimeout(() => sfx.knock(), KNOCK_RAPS[0] * 1000);
      await until(() => false, 0.75);
    } else if (!n.talksAt.includes(at)) {
      return; // they have got up and gone the moment he spoke
    }
    // he steps to where a guest stands — back off the doorstep, or up to them — as the eye comes round (a call, if
    // one stands, stands meanwhile); answered from across the green it is some paces, but never long, and the talk
    // begins wherever he has got to
    const stage = b.stage(at, player.pos);
    b.attend?.(); // (a householder on a way across the yard stops where they are)
    player.attend = stage.hers;
    player.walkRoute([stage.his], () => {});
    mine = player.route;
    frameTalk(stage, n.seated(at));
    if (how === 'knock') await until(() => b.where() === 'door' && b.settled(), 9);
    if (mine) await until(() => player.route !== mine, 2.3);
    if (player.route === mine) player.route = null;
    if (abed() || (how === 'knock' && (b.where() !== 'door' || !b.settled()))) return;
    player.invulnerable = true; // (set again: a roll he was in as he spoke has ended since, and took it back with it)
    b.engage();
    const now = { hour: skyClock().getHours(), wounded: player.hp < player.maxHp - 0.01, ...n.now() };
    await runTalk((t) => (knew ? n.words.visit(t, { at, now }) : n.words.introduce(t, { at, now })), {
      onVoice: (who, on) => b.speaking(on),
      you: () => heroName() || 'You',
    });
    b.nod();
    if (n.known?.() ?? folkMet(n.id)) {
      // their word after him as he goes — and, the first time, what has come of it
      const goodbye = n.parting(now.hour, at);
      if (goodbye) callOut(n.cfg.name, goodbye, { seconds: 2.6 });
      if (!knew) {
        if (heroName() !== nameBefore) setTimeout(() => toast((n.words.named ?? flaxwifeWords.named)(), ''), 500);
        setTimeout(() => toast(n.words.befriended(), n.light ? '' : 'gold'), 1300);
      }
    } else {
      hush();
      toast(n.words.turnsBack(at), ''); // he turned away before he had named himself
    }
  } finally {
    b.release();
    if (mine && player.route === mine) player.route = null;
    player.attend = null;
    if (!abed()) player.invulnerable = false; // (the walk home keeps its own)
    talkFocus = null;
    orbitCam.glideTo(view.yaw, view.pitch, 0.5);
    orbitCam.zoomTo(view.dist);
    orbitCam.setGaze(null);
    // the keys come back a beat late: the press that ended the talk is not also a leap, a swing or a second knock
    setTimeout(() => {
      visiting = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }, 280);
  }
}
const visitHer = (how) => visit(neighbour('flaxwife'), how);
const visitFolk = (id, how) => visit(neighbour(id), how);

// ---------- the folk as MINDS (The Five Virtues, 2026-12-14) ----------
// The dragic's Read Mind hears what one of them is thinking, and his Mind Speech talks with a neighbor
// who knows him from as far off as the art reaches — through a wall, or a shut door — with no walking up:
// their own visit, said in the speech box where he stands. A villager's mind is heard and spoken to, never
// taken (src/combat/arts.js: only a foe's can be). It pays nothing, as every talk pays nothing.
function folkMinds() {
  if (away) return [];
  return NEIGHBOURS.map((n) => {
    const at = n.body.at();
    const known = n.known?.() ?? folkMet(n.id);
    return { x: at.x, z: at.z, top: 1.6, person: true, folk: n.id, known, name: known ? n.cfg.name : (n.stranger ?? 'greet your neighbor').replace(/^greet /, '') };
  });
}
const asName = (text) => text.charAt(0).toUpperCase() + text.slice(1);
function readFolkMind(m) {
  const n = neighbour(m.folk);
  if (!n) return;
  const at = n.body.stance();
  const thought = n.body.asleep?.() ? 'A dream. Nothing in it that you can follow.'
    : at === 'within' ? 'The fire, the pot over it, and the door barred for the night.'
      : at === 'work' ? 'The work in hand, and how much daylight is left for it.'
        : at === 'afoot' ? 'Where they are going, and what they will do when they get there.'
          : 'Nothing much: tired feet, and the day winding down.';
  callOut(asName(m.name), thought, { seconds: 6, aside: m.known ? 'Heard in a mind. And, somewhere in it, you: a neighbor known by name.' : 'Heard in a mind. They do not know your face yet.' });
}
async function speakToFolkMind(m) {
  const n = neighbour(m.folk);
  if (!n || visiting || abed() || sleeping) return;
  const b = n.body;
  if (!(n.known?.() ?? folkMet(n.id))) {
    toast('You do not know that mind well enough to speak into it. Meet them first.', '');
    return;
  }
  if (b.asleep?.()) {
    toast(`${n.cfg.name} is asleep. You find only a dream.`, '');
    return;
  }
  visiting = true;
  player.setEnabled(false);
  player.invulnerable = true; // nothing bites a man mid-sentence
  showPrompt(null);
  orbitCam.unlock(); // the mouse is wanted for the box
  try {
    const st = b.stance();
    const at = n.talksAt.includes(st) ? st : n.talksAt.includes('door') ? 'door' : n.talksAt[n.talksAt.length - 1];
    const now = { hour: skyClock().getHours(), wounded: player.hp < player.maxHp - 0.01, ...n.now() };
    await runTalk((t) => n.words.visit(t, { at, now }), { onVoice: (who, on) => b.speaking?.(on), you: () => heroName() || 'You' });
  } finally {
    if (!abed()) player.invulnerable = false;
    setTimeout(() => {
      visiting = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }, 280);
  }
}

// A knock at a householder's shut door. They come to none (that is the three
// elders'): he steps up and raps, and is answered through the door — abed, or
// at their dinner.
async function knockAt(n) {
  if (visiting || abed() || sleeping) return;
  const b = n.body;
  if (b.stance() !== 'within') return;
  visiting = true;
  let mine = null;
  player.setEnabled(false);
  showPrompt(null);
  try {
    player.attend = b.places.door;
    player.walkRoute([b.doorFront(0.62)], () => {});
    mine = player.route;
    await until(() => player.route !== mine, 1.2);
    if (player.route === mine) player.route = null;
    await until(() => false, 0.25); // (turned square to it)
    if (abed() || b.stance() !== 'within') return; // (their hour came as he stepped up: they are on their way out to him)
    player.knock();
    setTimeout(() => sfx.knock(), KNOCK_RAPS[0] * 1000);
    await until(() => false, 1.5);
    if (!abed() && b.stance() === 'within') sayToast(n.words.within(skyClock().getHours(), folkMet(n.id)));
  } finally {
    if (mine && player.route === mine) player.route = null;
    player.attend = null;
    setTimeout(() => {
      visiting = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }, 280);
  }
}

// ---------- the wheat field ----------
// E at a ridge works it: he goes to its head and works his way along it with
// the tool for the day's job, the ridge changing under each blow. When every
// ridge has had it, Roger pays. One job a day.
//
// The field is Roger the farmer's (The Farmer's Hand, 2026-12-12), and a man
// works it as his hand: taken on by him (a talk: farmerTalk.js), shown each
// job before he touches it (a lesson — one new rule each time a job comes
// round), and, before a job is begun, made to say what the field needs today
// (THE CALL: the day's signs and his answer, in the speech box at the ridge —
// makeTheCall). A rule broken is put right and warned of once; the same rule
// broken again turns him off the field. What the rules are: src/state/farming.js;
// how he stands: state.js ("the farm").
//
// `farmSchooling` is all of that. It is off under ?intro=0 (the smoke suite's
// other scenarios work the field on blank saves, as they did before Roger
// farmed it) unless ?farm=1 asks for it.
const farmSchooling = new URLSearchParams(location.search).get('farm') === '1' || (introductions && new URLSearchParams(location.search).get('farm') !== '0');
const field = world.field;
field.draw(farmRowLooks(), farmRowParts());
onChange((reason) => {
  if (reason === 'farm') field.draw(farmRowLooks(), farmRowParts());
});
// he walks on the field's ridges and furrows, not on the ground under them — and on the floors
// of the masters' insides (the highest no higher than his feet and a step: the land, off them)
player.groundAt = (x, z, fromY) => insides.groundAt(x, z, fromY) + field.riseAt(x, z);

const FIELD_PROMPTS = { till: 'till this ridge', sow: 'sow this ridge', tend: 'weed this ridge', reap: 'reap this ridge' };
const PLOUGH_PROMPT = 'plough this ridge <span class="muted">(<b>C</b> sets the plough down)</span>'; // tilling, with the plough in his hands

// how Roger is to be found just now: out of doors, or within (a knock at the farmhouse)
const farmerWhere = () => (farmer.stance() === 'within' ? 'in' : 'out');

// May the field be worked? What stands in the way of a man who presses E at a ridge, said in a toast:
// he is no hand of Roger's, he is turned off, or Roger has a lesson for him first. Null: nothing does.
function fieldBarred() {
  if (!farmSchooling) return null;
  const stand = farmStanding();
  if (stand === 'stranger') return farmerWords.notHired(farmerWhere());
  if (stand === 'fired') return farmerWords.turnedOff();
  if (farmLessonDue()) return farmerWords.lessonFirst(farmJob(), farmerWhere());
  return null;
}

// THE CALL, at the ridge: what he finds today, his answer, and Roger's word on it (farmerWords.theCall —
// the answer is settled in the save as it is given). Then, if the work is to go on, `then()`.
// The keys are withheld as for any talk; Roger stays where he is, and is heard from there.
let calling = false;
async function makeTheCall(then) {
  const call = farmCall();
  if (!call || visiting || calling || abed() || sleeping) return;
  calling = true;
  visiting = true;
  let out = null;
  dropCall();
  player.setEnabled(false);
  player.invulnerable = true;
  showPrompt(null);
  orbitCam.unlock(); // the mouse is wanted for the box
  try {
    await runTalk(
      async (t) => {
        out = await farmerWords.theCall(t, call, { from: farmer.stance() === 'within' || farmer.stance() === 'door' ? 'house' : 'near' });
      },
      { onVoice: (who, on) => farmer.speaking(on), you: () => heroName() || 'You' }
    );
  } finally {
    farmer.speaking(false);
    if (!abed()) player.invulnerable = false;
    // the keys come back a beat late: the press that ended the talk is not also a swing
    setTimeout(() => {
      visiting = false;
      calling = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
      if (out?.go && farmJob() && !isPanelOpen() && !keysWithheld()) then();
    }, 280);
  }
}

// The field's prompt hangs on the nearest ridge that still wants today's job
// (any ridge, once the job is done). Called every step; beyond FIELD_REACH of
// the field's middle (its far corner, and a little) no ridge is in reach, so
// the spot is left where it lies.
const FIELD_REACH = Math.hypot(LAYOUT.field.length / 2, (CONFIG.farm.rows * LAYOUT.field.spacing) / 2) + 3;
function aimFieldSpot() {
  const px = player.pos.x;
  const pz = player.pos.z;
  if (Math.hypot(px - LAYOUT.field.x, pz - LAYOUT.field.z) > FIELD_REACH) return;
  const job = farmJob();
  const done = getState().farm.done;
  let best = null;
  for (let row = 0; row < field.rows; row++) {
    if (job && done.includes(row)) continue; // worked already
    const p = field.nearestOnRow(row, px, pz);
    if (!best || p.dist < best.dist) best = { ...p, row };
  }
  if (!best) return;
  const spot = field.spot;
  spot.x = best.x;
  spot.z = best.z;
  spot.row = best.row;
  const barred = farmSchooling && (farmStanding() !== 'hand' || !!farmLessonDue());
  spot.label = !job || barred ? 'look over the field' : farmSchooling && farmCall() ? 'look at what the field needs today' : job === 'till' && player.haul ? PLOUGH_PROMPT : FIELD_PROMPTS[job];
}

// The ridge under the hoe, and the end of it the work began from (-1 or +1
// along the ridge): each blow works it from there to where the blow lands.
let workingRow = -1;
let workingEnd = 1;
let workingReach = CONFIG.farm.workReach; // how far ahead of him the work lands: the hoe's blow, or the plough's share
const FURROW_SIDE = 0.5; // he walks this far off the crown, in the furrow beside it

// E at a ridge: he goes to its head — the end the work on it began from, or
// the nearer end of a ridge not yet begun — and works his way along it to the
// other end. He walks the furrow on the side he stood, turned in toward the
// crown, so each blow lands on it a little ahead (and the tool shows).
function workTheField() {
  const barred = fieldBarred();
  if (barred) {
    toast(barred, '');
    return;
  }
  const job = farmJob();
  if (!job) {
    toast(farmerWords.fieldWaits(), '');
    return;
  }
  if (player.mode !== 'normal') return;
  // before a job is begun he looks the field over and says what it needs today: the call
  if (farmSchooling && farmCall()) {
    const row = field.spot.row;
    makeTheCall(() => {
      // (his answer was good, or put right: on with it, at the ridge he stood by)
      field.spot.row = row;
      workTheField();
    });
    return;
  }
  if (player.haul) {
    if (job === 'till') ploughTheRidge(field.spot.row);
    return;
  }
  const row = field.spot.row;
  const HL = field.halfLength;
  const R = CONFIG.farm.workReach;
  const me = field.toField(player.pos.x, player.pos.z);
  const cp = field.ridgePoint(row, 0);
  const crown = field.toField(cp.x, cp.z);
  const part = getState().farm.part[row];
  const end = part ? part.end : me.u >= 0 ? 1 : -1;
  const side = me.v >= crown.v ? 1 : -1;
  const turn = Math.asin(Math.min(1, FURROW_SIDE / R)); // turned in just enough that the blow finds the crown
  const ahead = R * Math.cos(turn);
  const worked = part ? part.k * HL * 2 : 0;
  const from = field.ridgePoint(row, end * (HL - worked + ahead), side * FURROW_SIDE);
  const to = field.ridgePoint(row, -end * (HL - ahead), side * FURROW_SIDE);
  // the way along the ridge, and across it toward the crown, in the world
  const o = field.ridgePoint(row, 0, 0);
  const a = field.ridgePoint(row, -end, 0);
  const c = field.ridgePoint(row, 0, -side);
  const fx = (a.x - o.x) * Math.cos(turn) + (c.x - o.x) * Math.sin(turn);
  const fz = (a.z - o.z) * Math.cos(turn) + (c.z - o.z) * Math.sin(turn);
  const facing = Math.atan2(fx, fz);
  const begin = () => {
    if (farmJob() !== job || !player.startWork(job, from, to, facing)) return;
    workingRow = row;
    workingEnd = end;
    workingReach = R;
    // the eye swings round to his side: from straight behind, his body hides
    // the tool. A touch of the mouse or a look key calls the swing off.
    orbitCam.glideTo(facing + Math.PI - 1.0, Math.max(orbitCam.getView().pitch, 0.32), 0.9);
  };
  if (Math.hypot(from.x - player.pos.x, from.z - player.pos.z) < 0.3) begin();
  else player.walkRoute([from], begin, { yields: true }); // a movement key calls the walk off
}

// ---------- the plough ----------
// It lies by the field gate. E at its handles takes them, and it goes before
// him wherever he walks (player.js: it turns like a cart, and S draws it
// back); E again sets it down where it stands. On a tilling day, E at a ridge
// with the plough in his hands ploughs it: he brings the plough round in the
// open field, draws it back to the ridge's head and walks it down the crown,
// the earth turning behind the share. The same job as the hoe's and the same
// pay — the plough is only the quicker way. Where it is left is not saved.
let ploughTold = false; // its keys are told once a sitting
function takeThePlough() {
  if (player.mode !== 'normal') return;
  const plough = field.plough;
  const st = plough.stand;
  const take = () => {
    if (!player.takeHaul(plough)) return;
    sfx.creak();
    if (ploughTold) return;
    ploughTold = true;
    toast('The plough is in your hands: W pushes it forward, A and D turn it, S pulls it back. C sets it down.', '');
    if (farmJob() === 'till') toast('The field needs tilling — press E at a ridge to plough it.', 'gold');
    else toast('The field doesn’t need ploughing today.', '');
  };
  // round behind the handles, turned the way it points
  player.walkRoute([{ x: st.x, z: st.z }], take, { yields: true, facing: st.facing });
}

const PLOUGH_HEAD = 0.6; // how far out on the headland he may stand to begin: the fence is close behind him
const PLOUGH_SHORT = 0.45; // the share stops this short of the far end: the wheels are at the fence
const PLOUGH_ROOM = 3.0; // he brings it round this far in from where the furrow begins, clear of the fences
function ploughTheRidge(row) {
  const HL = field.halfLength;
  const S = field.plough.reach;
  const me = field.toField(player.pos.x, player.pos.z);
  const crown = field.toField(field.ridgePoint(row, 0).x, field.ridgePoint(row, 0).z);
  const part = getState().farm.part[row];
  const end = part ? part.end : me.u >= 0 ? 1 : -1;
  // measured in from the head of the ridge at `end`: the share starts where
  // the work has reached, and he stands the plough's length behind it
  const worked = part ? part.k * HL * 2 : 0;
  const startAt = Math.max(-PLOUGH_HEAD, worked - S);
  const endAt = HL * 2 - PLOUGH_SHORT - S;
  if (startAt >= endAt - 0.05) {
    finishRidge(row, end); // a hoe left only the last step of it
    return;
  }
  const at = (a, side = 0) => field.ridgePoint(row, end * (HL - a), side);
  const from = at(startAt);
  const to = at(endAt);
  const facing = Math.atan2(to.x - from.x, to.z - from.z);
  const begin = () => {
    if (farmJob() !== 'till' || !player.startWork('till', from, to, facing, { plough: true })) return;
    workingRow = row;
    workingEnd = end;
    workingReach = S;
    // the eye swings out to his side, to see the earth turn
    orbitCam.glideTo(facing + Math.PI - 0.8, Math.max(orbitCam.getView().pitch, 0.34), 0.9);
  };
  // already on the ridge's line and turned down it (called off, and back): straight on
  const mine = me.u * -end + HL; // how far in from the head he stands
  let off = (facing - player.facing) % (Math.PI * 2);
  if (off > Math.PI) off -= Math.PI * 2;
  if (off < -Math.PI) off += Math.PI * 2;
  if (Math.abs(me.v - crown.v) < 0.5 && Math.abs(off) < 0.5 && mine > startAt - 0.3) {
    begin();
    return;
  }
  // else out into the open field to bring it round — the two outermost
  // ridges lie too near the side fence for that, so a little inward of them
  const roomAt = Math.min(startAt + PLOUGH_ROOM, HL * 2 - 2.4);
  const inward = Math.max(-4.9, Math.min(4.9, crown.v)) - crown.v;
  player.walkRoute([at(roomAt, inward)], begin, { yields: true, facing });
}

// where the work lands: a little ahead of him, the way he faces
const blowAt = () => {
  const R = workingReach;
  return { x: player.pos.x + Math.sin(player.facing) * R, z: player.pos.z + Math.cos(player.facing) * R };
};
player.onWorkStroke = (kind) => {
  if (player.haul) {
    if (player.work.strokes % 2) sfx.dig(); // the share's drag, not a blow a beat
  } else if (kind === 'sow') sfx.sow();
  else if (kind === 'reap') sfx.reap();
  else sfx.dig();
  // earth, seed or chaff flies where it lands — and the ridge is worked up to there
  const at = blowAt();
  field.kick(kind, at.x, at.z, player.facing);
  const HL = field.halfLength;
  const k = (HL - workingEnd * field.toField(at.x, at.z).u) / (HL * 2);
  workFarmStretch(workingRow, workingEnd, Math.min(0.999, Math.max(0, k))); // the strip redraws itself on the change
};
player.onWorkDone = () => finishRidge(workingRow, workingEnd);
function finishRidge(row, end) {
  const worked = workFarmStretch(row, end, 1); // the whole length: the ridge is done
  if (worked?.done) {
    toast(farmerWords.paid(worked.job, worked.coins, worked.terms), 'gold');
    if (worked.coins) sfx.coin();
  }
}

// ---------- his horse, in the world (2026-12-03) ----------
// Bought from the dealer in Martia's Foregate, she is no longer only a faster
// journey on the Map: she stands in the world, and E beside her puts him up in
// the saddle (player.js's ride mode — the keys steer her, Shift gallops, C walks
// her, E gets him down). Where she stands is not saved: at a load she is tied by
// the hovel (at the Foregate's rail if he left the game there); bought, she is
// led out to the rail; after a ride home from Highstrand she is beside him; and
// should he be carried home spent, she finds her own way back to the hovel.
// Standing, she is solid (three circles along her) and breathes, looks about and
// shifts her weight (horse.js); ridden, her colliders are parked and player.js
// bumps her body through the world itself. She costs him what walking would:
// the horse buys time, never stamina (CONFIG.travel.ride).
const RIDING = CONFIG.travel.ride;
const MARE = { coat: 0x7a4a2a, mane: 0x2a1a10, saddled: true, seed: 3 }; // the bay mare from the end stall (foregate.js inStalls[0])
const TETHER_HOME = { x: -9.5, z: 5.6, facing: Math.PI / 2 }; // along the hovel's south wall, her nose toward the path (clear of everything by 1.5)
function tetherRail() {
  // at the Foregate's tie rail, beside the dealer's own saddled horse, her head to the rail
  const w = toWorld(RAIL.x + 1.38, RAIL.z - 1.75);
  return { x: w.x, z: w.z, facing: mapToWorldFacing(-Math.PI / 2) };
}
let steed = null;
function makeSteed() {
  if (steed) return steed;
  const s = {
    x: 0, y: 0, z: 0, facing: 0, pitch: 0, speed: 0, turn: 0, rider: null,
    colliders: HORSE.collide.map((c) => ({ x: 1e6, z: 1e6, r: c.r })),
    spot: { id: 'horse', label: 'your horse', x: 1e6, z: 1e6, radius: RIDING.reach },
  };
  s.body = buildHorse({
    ...MARE,
    barding: wornGear(getState()).barding, // her armor of the smith's work, for show (GEAR-looks; none: as she was)
    onStep: (weight, fore) => {
      if (introPlaying()) return;
      const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z);
      const vol = (0.35 + 0.65 * weight) * Math.max(0, 1 - d / 28);
      if (vol > 0.03) sfx.hoof(vol, fore);
    },
  });
  s.group = s.body.group;
  s.group.rotation.order = 'YXZ';
  scene.add(s.group);
  // her body carried to where she stands (or where player.js has ridden her), its gait or its idling
  s.step = (dt) => {
    s.body.update(dt, s.rider || Math.abs(s.speed) > 0.01 ? { speed: s.speed, turn: s.turn } : undefined);
    s.group.position.set(s.x, s.y, s.z);
    s.group.rotation.set(s.pitch, s.facing, 0);
  };
  world.colliders.push(...s.colliders);
  world.interactables.push(s.spot);
  steed = s;
  return s;
}
// a horse already built is dressed again when what he wears of the smith's work changes (set here, after makeSteed:
// applyPurchases first runs while `steed` is still in its temporal dead zone)
onChange((reason) => {
  if (reason === 'gear') steed?.body.setBarding(wornGear(getState()).barding);
});
// stood (and her colliders laid) where the ground is, at { x, z, facing }
function standSteed(at) {
  const s = makeSteed();
  s.x = at.x;
  s.z = at.z;
  s.facing = at.facing;
  s.speed = s.turn = 0;
  settleSteed(s);
  s.step(0.001);
}
function settleSteed(s) {
  const sin = Math.sin(s.facing);
  const cos = Math.cos(s.facing);
  s.y = villageGround(s.x, s.z);
  const fore = villageGround(s.x + sin * HORSE.hooves.front, s.z + cos * HORSE.hooves.front);
  const hind = villageGround(s.x + sin * HORSE.hooves.hind, s.z + cos * HORSE.hooves.hind);
  s.pitch = Math.atan2(hind - fore, HORSE.hooves.front - HORSE.hooves.hind);
  HORSE.collide.forEach((c, i) => {
    const k = s.colliders[i];
    k.x = s.rider ? 1e6 : s.x + sin * c.z;
    k.z = s.rider ? 1e6 : s.z + cos * c.z;
  });
}
// each step, ridden or not (not paused by a panel: she breathes on): her prompt follows her
function stepSteed(dt) {
  if (!steed) return;
  const s = steed;
  if (!s.rider) {
    if (s.colliders[0].x > 1e5 || s.speed !== 0) {
      s.speed = s.turn = 0;
      settleSteed(s); // just got down: she stands, solid again
    }
    s.step(dt);
  }
  s.spot.x = s.x;
  s.spot.z = s.z;
  s.spot.off = !!s.rider || place !== 'village';
  s.group.visible = place === 'village';
}
const horseHere = () => !!steed;

// What of home world.js's own list (world.home) cannot reach, for Martia's glue to take out of the draw while he
// is in the city (src/martia/martia.js, HIDE): the rats, the four housewives' lamps and wall flames (the flax
// garth's, Agnes's, the weaver's and the chandler's: housewife.js adds them to the scene itself, outside her rig,
// and hands them over as `lights` (RULINGS R31) — a lamp itself is a light, which a hide passes over, so no light
// is ever added or taken away), his wife's things and figure and his child's figure (wife.js groups(): built
// lazily, so asked afresh on every call, never kept), and his horse — kept drawn while he rides her, or while she
// stands within LOAD_WITHIN of the walls (the Foregate, the city: where he may see her).
let houseLights = null;
function homeExtras() {
  if (!houseLights) {
    houseLights = [];
    for (const woman of [world.flaxwife, world.clerkwife, world.weaver, world.chandler]) {
      for (const o of woman?.lights ?? []) houseLights.push({ id: `${o.isLight ? 'house-lamp' : 'wall-flame'}-${houseLights.length}`, object: o });
    }
  }
  const list = [{ id: 'rats', object: ratsGroup }, ...houseLights];
  for (const object of world.wife?.groups?.() ?? []) list.push({ id: 'wife', object });
  for (const object of world.child?.groups?.() ?? []) list.push({ id: 'child', object });
  const s = steed;
  if (s?.group) list.push({ id: 'horse', object: s.group, keep: () => player.riding === s || world.martia.gap(s.x, s.z) < LOAD_WITHIN });
  return list;
}
// bought: the dealer's lad brings her out of her stall to the rail
function bringHorseOut() {
  standSteed(tetherRail());
  world.foregate.setSold(true);
  toast(`The dealer’s lad leads ${horseName() ?? 'your mare'} out of her stall to the rail, saddled. Press E beside her to ride.`, 'gold');
}
// up into the saddle: round to her near side first if he stands elsewhere
let ridingTold = false;
function mountHorse() {
  const s = steed;
  if (!s || player.riding || !player.isEnabled()) return;
  const sin = Math.sin(s.facing);
  const cos = Math.cos(s.facing);
  // the nearer of her two sides that a man can stand at (else straight up from where he is)
  const sides = [0.85, -0.85]
    .map((side) => ({ x: s.x + side * cos + HORSE.seat.z * sin, z: s.z - side * sin + HORSE.seat.z * cos }))
    .filter((p) => clearOf(p.x, p.z, 0.36, s.colliders));
  const near = sides.sort((a, b) => Math.hypot(a.x - player.pos.x, a.z - player.pos.z) - Math.hypot(b.x - player.pos.x, b.z - player.pos.z))[0] ?? player.pos;
  const up = () => {
    if (!player.mount(s)) return;
    settleSteed(s); // (her colliders parked: she goes where he rides her)
    if (orbitCam.getView().dist < 5.4) orbitCam.zoomTo(5.4); // a horse wants a little more room in the view
    if (!ridingTold) {
      ridingTold = true;
      toast('W A S D to ride where you look · Shift to gallop · C to walk her · E to get down.', '');
    }
  };
  if (Math.hypot(near.x - player.pos.x, near.z - player.pos.z) > 0.5) player.walkRoute([near], up, { yields: true, facing: s.facing });
  else up();
}
// whether a circle of radius r at (x, z) stands clear of every collider (but those in `except`)
function clearOf(x, z, r, except = []) {
  for (const c of world.colliders) {
    if (except.includes(c)) continue;
    if (c.r !== undefined) {
      if (Math.hypot(x - c.x, z - c.z) < c.r + r) return false;
    } else if (c.cos !== undefined) {
      const dx = x - c.x;
      const dz = z - c.z;
      if (Math.abs(dx * c.cos - dz * c.sin) < c.halfX + r && Math.abs(dx * c.sin + dz * c.cos) < c.halfZ + r) return false;
    } else if (x > c.minX - r && x < c.maxX + r && z > c.minZ - r && z < c.maxZ + r) return false;
  }
  return true;
}

// after a journey home from Highstrand: she is beside him wherever he was set down
function horseAfterJourney(from) {
  if (from !== 'campus' || place !== 'village' || !ownsHorse()) return;
  const sin = Math.sin(player.facing);
  const cos = Math.cos(player.facing);
  standSteed({ x: player.pos.x + 1.1 * cos + 0.4 * sin, z: player.pos.z - 1.1 * sin + 0.4 * cos, facing: player.facing });
}

// ---------- beyond the village: the roads and Highstrand ----------
// Brackenley, the east road and Martia (the city at the road's end; the horse
// dealer's yard is in its Foregate, outside the south gate) are one world,
// walked or ridden (since 2026-12-03 — until then the town at the road's end,
// Hollin Cross as it was called till 2026-12-07, was a scene of its own, reached
// by a journey on the Map). Highstrand University, on the summit of the Grimfells,
// is still a place of its own, a scene with its own sky: he goes there by the
// Map's roads (M), from the signpost on the road north out of the Foregate,
// or by walking off the village's north edge — on foot or on his horse, the
// road told on the map itself (ui/journey.js). It is built the first time he
// goes. While he is there the village's own life is not stepped (the folk keep
// their days by the clock, and are where the clock says when he comes home).
// The save keeps where he was — at Martia or the university — and a
// load begins him there (state.travel).
const villageGround = player.groundAt; // the land, with the miller's ridges stood up on it
const noWater = player.waterAt; // Brackenley has no water to swim in (player.js's own default, kept so the village skips the water checks)
const VILLAGE_BOUND = REALM_BOUND;
const built = {}; // the peaks of Highstrand, once built: { [CAMPUSES id]: place } — at most CONFIG.travel.keepPeaks of them
const builtOrder = []; // their ids, the one used longest ago first
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let counselorSpeaking = false;
let dealerSpeaking = false;
let seatedRoom = null; // the classroom whose desk he sits at
// the seat he sits at: in the library { kind: 'carrel' | 'computer' | 'study', index, printer } (study: a study
// room's table), or outside it { kind: 'sit', spot } (the theater's)
let seatedAt = null;
let librarianSpeaking = false;
let tutorSpeaking = null; // the Quiet Rooms' tutor whose lips move in a talk ('ines' | 'theo' | 'hana'), or null
const tray = []; // per printer: the ids of the papers printed there, in the order their sheets come out
let arrivedAt = null; // where he was set down in this place (the way back is offered once he has walked off it)
let gatesHeld = new Set(); // the sky gates (by the peak each leads to) he has not yet walked out of since he was set down

// the ground under (x, z) in the place he is in
function groundHere(x, z) {
  return (away ?? insides).groundAt(x, z, player.pos.y + 0.5); // (on his own floor: the land, where nothing is built)
}

// the school itself (classroom, notebook, counselor, the lessons): loaded with the campus
let schoolUi = null;
const loadSchool = async () => (schoolUi ??= await import('./school/ui.js'));

// The ten peaks of Highstrand (RUNTIME §3): the Commons is scene/campus/campus.js, the
// other nine are raised by the peak kit (scene/peaks/index.js PEAKS[id]()). A peak is
// built the first time it is wanted and kept while it is near in use: at most
// CONFIG.travel.keepPeaks stay built — the one he is on and the most recent others;
// the rest are let go (place.dispose(), where the place offers one) and built again
// when next wanted. `place` stays 'campus' on every peak; `peak` says which.
//   buildPeak(id, { ready }) → Promise<place>   ready: awaited after the files are
//   loaded and before the (heavy, synchronous) build, so a caller can first put
//   something on the screen (the blimp's flight) for the build to happen behind
let peakKit = null; // scene/peaks/index.js, once loaded
let failNextPeak = null; // the smoke suite's (places.failNext): the next build of this peak fails
async function buildPeak(id, { ready = null } = {}) {
  if (!CATALOGUE.CAMPUSES?.[id]) throw new Error(`[peaks] no peak "${id}"`);
  if (built[id]) {
    touchPeak(id);
    return built[id];
  }
  if (failNextPeak === id) {
    failNextPeak = null; // (the smoke suite's: a peak that will not build, to try the ways back)
    throw new Error(`[peaks] ${id} was told not to build (a test)`);
  }
  await loadSchool();
  let make;
  if (id === 'commons') {
    const [{ buildCampus }, horseMod] = await Promise.all([import('./scene/campus/campus.js'), import('./scene/horse.js').catch(() => null)]);
    // (sound: the game's sounds by name — the Quiet Rooms' doors creak open and shut)
    make = () => buildCampus({ clock: skyClock, horse: horseMod ? () => horseMod.buildHorse({ saddled: true, seed: 5 }) : null, sound: (n, v) => sfx[n]?.(v) });
  } else {
    peakKit ??= await import('./scene/peaks/index.js');
    const mod = await peakKit.PEAKS[id]();
    make = () => mod.buildPeak({ clock: skyClock });
  }
  if (ready) await ready();
  if (built[id]) return built[id]; // (built meanwhile by another call)
  const p = make();
  p.peak ??= id; // (the Commons' place does not name itself)
  built[id] = p;
  touchPeak(id);
  // the study rooms' whiteboards show what he left on them (the save), and again once the page's fonts are in
  // (the typed words are drawn in the board's own hand, which may still be loading at the first paint)
  if (p.library?.studyRooms?.length) {
    paintBoards(p);
    document.fonts?.ready?.then(() => paintBoards(p)).catch(() => {});
  }
  // the shaders made now, behind the fade, not on the first frame there — his own body's among them
  // (each peak has its own count of lights, and a material's program is made for the lights it is lit by)
  const body = player.mesh.group;
  const was = body.parent;
  p.scene.add(body);
  try {
    renderer.compile(p.scene, camera);
  } finally {
    if (was) was.add(body);
    else p.scene.remove(body);
  }
  letGoOfPeaks();
  return p;
}
// the old name, for the Commons: the road up from the village arrives there
const buildPlace = (id) => buildPeak(id === 'campus' ? 'commons' : id);
function touchPeak(id) {
  const i = builtOrder.indexOf(id);
  if (i >= 0) builtOrder.splice(i, 1);
  builtOrder.push(id);
}
// more peaks built than are kept: the one used longest ago goes (never the one he is on)
function letGoOfPeaks() {
  const keep = CONFIG.travel.keepPeaks ?? 3;
  for (let i = 0; builtOrder.length > keep && i < builtOrder.length; ) {
    const id = builtOrder[i];
    const p = built[id];
    // (kept: he is there; or it cannot be let go whole — the Commons, whose dispose() frees only its
    // new halls and theater: the jungle, the two old halls, the library and the water would stay with
    // the renderer, built again beside them each time it came back. The hub is kept instead.)
    if (id === peak || p === away || id === 'commons' || typeof p?.dispose !== 'function') {
      i++;
      continue;
    }
    try {
      p.dispose();
    } catch (e) {
      console.error('[peaks] could not let go of', id, e);
    }
    delete built[id];
    builtOrder.splice(i, 1);
  }
}
// what a peak is called, with what it is: "Coppercrown — the Tech Campus"
const peakWords = (id) => `${peakName(id)} — ${peakPlain(id)}`;

// Set him down in a place: its scene, its ground, its walls, its camera's rooms.
// from: where he has come from (the village takes him in on the east road, as from Martia)
// setDown: in the village, { x, z, facing } — where in its world to set him down instead (the
// Foregate's north road); at a peak, the ARRIVAL: 'gate' (the road up from the village: the Commons),
// 'dock' (off the blimp), 'bridge:<the peak he came from>' — p.arrivals[key], else p.spawn
function enterPlace(id, p, from = null, setDown = null, position) {
  const hp = player.hp;
  place = id;
  away = p;
  peak = p ? p.peak ?? 'commons' : null;
  if (p) touchPeak(peak);
  promptFor = null; // (a spot of the place he has left must not be acted on before the first step here)
  hushStage(); // (and the stage's words stay in the theater)
  seatedRoom = null;
  seatedAt = null;
  tray.length = 0;
  ascent.onPlace(id); // (nothing of the Ascension is stepped away from the village's world)
  (p ? p.scene : scene).add(player.mesh.group);
  if (p) {
    player.groundAt = p.groundAt;
    player.stepAt = p.floors?.stepAt ?? null; // (a stair's treads, for his feet: playerAnim.js)
    player.waterAt = p.waterAt ?? noWater; // the pond and the stream at Highstrand: he wades, swims, dives (player.js)
    orbitCam.setWater(p.waterAt ?? null);
    player.bound = p.bound;
    player.ledges = true;
    player.hearth = null;
    orbitCam.setGround(p.groundAt);
    orbitCam.setInterior(p.rooms ?? null);
    orbitCam.setGuard(p.sight ?? null);
    const s = position ?? p.arrivals?.[setDown] ?? p.spawn;
    arrivedAt = { x: s.x, z: s.z };
    player.respawn(s.x, s.z, position ? s.y : (s.y ?? 0) + 0.5);
    player.faceToward(s.x + Math.sin(s.facing), s.z + Math.cos(s.facing));
    p.setHorse?.(ownsHorse());
    // a sky gate he is set down within must be left once before it can take him over again
    gatesHeld = new Set((p.bridges ?? []).filter((b) => Math.hypot(s.x - b.gate.x, s.z - b.gate.z) < (b.radius ?? 2.4) + 0.5).map((b) => b.to));
    if (id === 'campus' && waymark !== 'hall' && metProfessor('counselor') && !school()?.done) {
      hallWay = hallOfMajor();
      waymark = 'hall';
    }
    // a student back on the Commons whose major is taught on a peak he has not been to yet (a save from before
    // the peaks: Computer Science went to Coppercrown) is told where, once a sitting, and the way is marked
    const mine = id === 'campus' && peak === 'commons' && !toldWhereMajor && metProfessor('counselor') ? CATALOGUE.majorById(school()?.major) : null;
    const there = mine ? hallOfMajor() : null;
    if (there?.campus && there.campus !== 'commons' && !metProfessor(`advisor:${there.campus}`)) {
      toldWhereMajor = true;
      hallWay = there;
      waymark = 'hall';
      // (he met a professor of that hall here, before it moved: "has moved")
      const moved = Object.keys(school()?.met ?? {}).some((r) => CATALOGUE.ROOMS?.[r]?.hall === there.hall);
      const long = `${mine.name} ${moved ? 'has moved: it’s taught' : 'is taught'} on ${peakName(there.campus)} now. The blimp from the dock will take you, or the bridges.`;
      const line = long.length <= 118 ? long : `Your major is taught on ${peakName(there.campus)}: the blimp from the dock will take you, or the bridges.`;
      setTimeout(() => {
        if (place === 'campus' && peak === 'commons' && !visiting) callOut(COUNSELOR.name, line, { hint: 'Follow the mark to the dock', seconds: 12 });
      }, 1500);
    }
  } else {
    player.groundAt = villageGround;
    player.stepAt = null;
    player.waterAt = noWater;
    orbitCam.setWater(null);
    player.bound = VILLAGE_BOUND;
    player.ledges = false;
    player.hearth = LAYOUT.campfire;
    orbitCam.setGround(insides.groundAt);
    orbitCam.setInterior(villageRooms);
    orbitCam.setGuard(homeSight);
    roomLight.reset(); // (it comes up again in the next step if he is set down in a room)
    if (setDown) {
      player.respawn(setDown.x, setDown.z);
      player.faceToward(setDown.x + Math.sin(setDown.facing), setDown.z + Math.cos(setDown.facing));
    } else if (from) {
      // in from the east road
      const z = 70;
      player.respawn(pathX(z), z);
      player.faceToward(pathX(z - 6), z - 6);
    }
    if (waymark === 'hall') waymark = null;
  }
  player.peaceful = id === 'campus';
  player.hp = hp;
  player.onHpChange(hp, player.maxHp);
  orbitCam.snap();
  orbitCam.setView(player.facing + Math.PI, 0.3, p ? 4.6 : 6);
  setWhereAmI(p ? id : regionHere(), peak, position);
  horseAfterJourney?.(from);
}

// which part of the world he stands in, as the save and the Map's roads say it:
// 'campus', or in the one world 'martia' (at the city: today its Foregate, the yard and the street) or
// 'village' (anywhere else). The id was 'hollin' until 2026-12-07: state.js's migrate() renames a save's.
function regionHere() {
  if (place === 'campus') return 'campus';
  return regionAt(player.pos.x, player.pos.z) === 'martia' ? 'martia' : 'village';
}
// kept up as he walks, so that a load begins him at Martia if he left the game there
let regionClock = 0;
function stepRegion(dt) {
  if ((regionClock += dt) < 1) return;
  regionClock = 0;
  const at = regionHere();
  if (at !== whereAmI() && !travelling) setWhereAmI(at);
}

// Where he may go from here, for the map's roads row: from home or Martia
// only Highstrand (the east road between them is walked); from the Commons, home or
// Martia — the road down the mountain leaves from the Commons alone; from any
// other peak no road (a word of the bridges and the blimp instead)
function roadsFromHere() {
  const NAMES = { village: CONFIG.realm.village, martia: CONFIG.realm.city, campus: 'Highstrand University' };
  const here = regionHere();
  const onPeak = place === 'campus' ? peak ?? 'commons' : null;
  const list = !onPeak ? ['campus'] : onPeak === 'commons' ? ['village', 'martia'] : [];
  return {
    at: here,
    peak: onPeak,
    horse: ownsHorse(),
    horseName: horseName(),
    destinations: list.map((id) => ({ id, name: NAMES[id], walk: Math.round(secondsFor(here, id, 'walk')), ride: Math.round(secondsFor(here, id, 'ride')) })),
    note: onPeak ? peakRoadsWords(onPeak) : '',
    go: (to, how) => travelTo(to, how),
  };
}
// the ways off a peak, in words: the bridges either side and the blimp
function peakRoadsWords(id) {
  const [west, east] = CATALOGUE.CAMPUSES?.[id]?.neighbors ?? [];
  const bridges = west && east ? `Bridges: ← ${peakName(west)} · ${peakName(east)} →.` : '';
  const blimp = `The blimp flies to any peak for ${CONFIG.travel.blimp.fare} coins.`;
  if (id === 'commons') return `${bridges} ${blimp}`.trim();
  return `The road down the mountain leaves from the Commons. ${bridges} ${blimp}`.replace(/\s+/g, ' ');
}

// The road: the screen fades, the place ahead is built behind it, the journey is
// told on the map, and he is set down there.
// to: 'campus' (the Commons, at its gate), or from the Commons 'village' (set down on the
// east road) or 'martia' (at the Foregate's north road) — between home and Martia there is no
// journey: the road is walked. The road down leaves from the Commons only.
async function travelTo(to, how = 'walk') {
  if (travelling || abed() || sleeping || introPlaying()) return;
  if (player.hp <= 0) return; // (felled this moment, the cot a second away: no road is taken by a man who is down)
  if (place === 'campus' ? to === 'campus' : to !== 'campus') return;
  if (place === 'campus' && peak && peak !== 'commons') {
    toast(`The road down the mountain leaves from the Commons. Cross the bridges, or take the blimp (${CONFIG.travel.blimp.fare} coins).`, '');
    return;
  }
  if (how === 'ride' && !ownsHorse()) how = 'walk';
  travelling = true;
  martia.abortAll('travel');
  if (isPanelOpen()) closePanel();
  leaveTalk();
  hush();
  if (player.riding) {
    player.dismount({ atOnce: true }); // (she goes with him: the journey is ridden)
    how = 'ride';
  }
  player.setEnabled(false);
  player.route = null;
  player.leaveDesk?.();
  showPrompt(null);
  orbitCam.unlock();
  fadeEl.classList.add('show');
  const from = regionHere();
  try {
    await wait(750);
    if (release && to === 'campus') {
      await journey(from, to, how);
      setWhereAmI('campus');
      return await release.crossPass();
    }
    const p = to === 'campus' ? await buildPeak('commons') : null;
    await journey(from, to, how);
    enterPlace(p ? to : 'village', p, from, to === 'martia' ? northRoadMark() : p ? 'gate' : null);
    await wait(120);
  } catch (e) {
    console.error('[travel] the road failed:', e);
    toast('The road is closed for now. Try again in a moment.', 'grim');
  } finally {
    fadeEl.classList.remove('show');
    travelling = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
  if (place === 'campus' && from !== 'campus') arriveAtPeak();
  else if (from === 'campus' && to === 'martia') toast(`${CONFIG.realm.city}. The horse dealer’s yard is outside the south gate; ${CONFIG.realm.village} is west down the east road.`, '');
  else if (from === 'campus') toast(`Home to ${CONFIG.realm.village}.`, '');
}

// Walking off the edge (2026-12-03, the owner: "there's still a boundary"). Two
// edges are roads: pressed into for EDGE_PUSH seconds they set him on the road
// to Highstrand, as the Map's roads row would (walking, or riding if he owns a
// horse) — the village's north edge (the Grimfells lie north) and the road north
// out of Martia's Foregate, past its signpost. From the Commons, any edge is the road
// home; from the other peaks no edge is (the way down is from the Commons). Every
// other edge of the one world — the village's woods, the verges of the east road,
// the fields about the Foregate — is the thick of the woods and the fields of other
// men, and says so: the road to Martia is walked.
const EDGE_PUSH = 0.6;
let edgeTime = 0;
let edgeWarned = false;
let edgeToldAt = -Infinity;
function stepEdge(dt) {
  const free = player.atEdge && player.isEnabled() && (player.mode === 'normal' || (player.mode === 'ride' && !player.gettingDown())) && !player.route && !visiting && !travelling;
  if (!free) {
    edgeTime = 0;
    return;
  }
  const road = edgeRoad();
  if (!road) {
    // no road this way: a word, now and then, of where the roads are
    const now = performance.now();
    if (now - edgeToldAt > 25000) {
      edgeToldAt = now;
      toast(edgeWords(), '');
    }
    return;
  }
  if (player.haul) {
    if (!edgeWarned) toast('Set the plough down first (C) — it stays here when you leave.', '');
    edgeWarned = true;
    return;
  }
  edgeTime += dt;
  if (edgeTime < EDGE_PUSH) return;
  edgeTime = 0;
  travelTo(road, ownsHorse() ? 'ride' : 'walk');
}
// the road an edge leads to, or null for no road
function edgeRoad() {
  const { x, z } = player.pos;
  if (place === 'campus') return (peak ?? 'commons') === 'commons' && !onDeck(x, z) ? 'village' : null;
  const at = regionAt(x, z);
  if (at === 'village') {
    const r = Math.hypot(x, z) || 1;
    const north = (x * Math.cos(NORTH) + z * Math.sin(NORTH)) / r; // 1 straight north, -1 straight south
    return north > Math.cos(0.7) ? 'campus' : null;
  }
  if (at === 'martia') {
    const n = northRoadMark();
    return Math.hypot(x - n.x, z - n.z) < 14 ? 'campus' : null;
  }
  return null;
}
// Where the road north to Highstrand is taken at Martia's end of the world, and where a journey down from it sets
// him (RULINGS R6): beyond the city's North Gate once the city is built (world.martia.marks.northRoad, the only
// northRoad there will be); until then the Foregate's yard (its old northRoad mark, now gateRoad)
const northRoadMark = () => (CITY_BUILT ? world.martia.marks.northRoad : world.foregate.marks.gateRoad);
// Martia's gates while the city is still being fetched and built (CITY_BUILT, no handle yet): a word as he comes
// up to one, once each time he comes (the bars come away as the city stands — gate.js)
const GATE_NEAR = 5;
let gateTold = false;
function stepGate() {
  if (!CITY_BUILT || world.martia.handle) return;
  const m = world.martia.marks;
  const d = Math.min(...[m.southGate, m.northGate].map((g) => Math.hypot(player.pos.x - g.x, player.pos.z - g.z)));
  if (d < GATE_NEAR && !gateTold) {
    gateTold = true;
    toast('The gate is opening…', '');
  } else if (d > GATE_NEAR + 3) gateTold = false; // (away again: the next time he comes up, a word again)
}
// on a deck out over the drop — the sky dock, a bridge (a rect of the place's bound that holds the dock
// or a sky gate): its end and the gangway's gap are a long drop, never the road down the mountain
function onDeck(x, z) {
  const marks = [away?.dock, ...(away?.bridges ?? []).map((b) => b.gate)].filter(Boolean);
  const holds = (r, p, m = 0) => p.x >= r.minX - m && p.x <= r.maxX + m && p.z >= r.minZ - m && p.z <= r.maxZ + m;
  return (away?.bound?.rects ?? []).some((r) => marks.some((k) => holds(r, k)) && holds(r, { x, z }, 0.5));
}
function edgeWords() {
  if (place === 'campus') return `The edge of ${peakName(peak ?? 'commons')}: a long drop. ${peakRoadsWords(peak ?? 'commons')}`;
  const at = regionAt(player.pos.x, player.pos.z);
  if (at === 'village') return `Thick woods. The east road to ${CONFIG.realm.city} leaves ${CONFIG.realm.village} past the green; walk out to the north for the long road to Highstrand.`;
  if (at === 'martia') {
    return CITY_BUILT
      ? 'Other men’s fields and closes. The road north to Highstrand leaves by the city’s North Gate; the road south goes home.'
      : 'Other men’s fields and closes. The road north to Highstrand leaves the yard past the signpost; the road south goes home.';
  }
  if (at === 'wood') return 'The wood is too thick to go on. The path leads back to the village.'; // (on a path to a master's place: realm.js regionAt)
  return `The wood is thick off the road. Keep to it — east to ${CONFIG.realm.city}, west home.`;
}

// the test world's "go": the same as the road, but with no journey told on the map
// ('martia' sets him down on the Foregate's street, in the one world). to: 'village' | 'martia' |
// 'campus' (the Commons) | a peak's id — set down at its gate (the Commons) or its dock
async function goAtOnce(to, arrival = null) {
  const toPeak = to === 'campus' ? 'commons' : CATALOGUE.CAMPUSES?.[to] ? to : null;
  if (travelling) return;
  if (toPeak ? place === 'campus' && (peak ?? 'commons') === toPeak && !arrival : to === regionHere()) return;
  travelling = true;
  martia.abortAll('travel');
  player.setEnabled(false);
  player.leaveDesk?.();
  fadeEl.classList.add('show');
  const from = regionHere();
  let failed = null;
  try {
    if (toPeak) {
      if (release) {
        setWhereAmI('campus', toPeak);
        return await release.crossPass();
      }
      const p = await buildPeak(toPeak);
      enterPlace('campus', p, from, arrival ?? (toPeak === 'commons' ? 'gate' : 'dock'));
    } else {
      enterPlace('village', null, from, to === 'martia' ? world.foregate.marks.spawn : to === 'village' && place !== 'campus' ? { x: LAYOUT.playerSpawn.x, z: LAYOUT.playerSpawn.z, facing: 0 } : null);
    }
  } catch (e) {
    failed = e;
    console.error('[travel] could not go to', to, e);
  } finally {
    fadeEl.classList.remove('show');
    travelling = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
  if (failed) throw failed;
  if (toPeak) arriveAtPeak();
}

// Set down on a peak: the counselor's welcome at the Commons the first time, else the peak named;
// on the other peaks the peak named and, the first time, its counselor calls to him from the dock
function arriveAtPeak() {
  const here = peak ?? 'commons';
  if (here === 'commons') {
    if (!metProfessor('counselor')) {
      setTimeout(() => {
        if (place === 'campus' && peak === 'commons' && !visiting) callOut(COUNSELOR.name, 'Welcome! Come and say hello — I’ll help you get started.', { hint: 'Walk up to her, then E', seconds: 10 });
      }, 900);
    } else toast(`${peakWords('commons')}.`, '');
    return;
  }
  toast(`${peakWords(here)}.`, '');
  if (!metProfessor(`advisor:${here}`) && away?.counselor) {
    const who = CATALOGUE.CAMPUSES?.[here]?.advisor?.name ?? 'The counselor';
    setTimeout(() => {
      if (place === 'campus' && peak === here && !visiting) callOut(who, `Welcome to ${peakName(here)}! Come and say hello — I can show you what’s taught up here.`, { hint: `Walk up to ${CATALOGUE.CAMPUSES?.[here]?.advisor?.woman === false ? 'him' : 'her'}, then E`, seconds: 10 });
    }, 900);
  }
}

// ---------- in a place beyond ----------

function stepAway(dt) {
  if (seatedAt && player.mode !== 'desk') {
    if (seatedAt.kind === 'study') orbitCam.setGaze(null); // (up from a study room's table: the eye on his head again)
    seatedAt = null;
  }
  if (arrivedAt && Math.hypot(player.pos.x - arrivedAt.x, player.pos.z - arrivedAt.z) >= 3) arrivedAt = null;
  if (waymark === 'hall' && hallWay.campus === (peak ?? 'commons')) {
    const room = hallWay.room ? away?.classrooms?.[hallWay.room] : null;
    if (room?.box) {
      // a class's room: found once he is in it (the mark leads on past the hall's door, up any stair)
      if (inRoom(room, player.pos)) {
        waymark = null;
        const C = CATALOGUE.classById(hallWay.cls);
        const name = CATALOGUE.ROOMS?.[hallWay.room]?.name;
        if (C && name) toast(`This is ${name}: ${C.code}, ${C.title}, meets here.`, '');
      }
    } else {
      // at its door, or in one of its classrooms: found (on another peak the mark is the dock's, and stays)
      const d = WAYMARKS.hall.at();
      const atDoor = d && Math.hypot(player.pos.x - d.x, player.pos.z - d.z) < 2.2 && Math.abs(player.pos.y - (d.y ?? 0)) < 1.5;
      if (atDoor || inHall(hallWay.hall) || !hallWay.hall) waymark = null; // (no hall: the peak itself was the goal)
    }
  }
  stepClass();
  if (!isUiOpen()) {
    stepSpent(dt);
    player.update(dt, orbitCam.getYaw(), away.colliders);
    stepEdge(dt);
    stepBridges();
    promptFor = player.isEnabled() && !visiting && !player.swimming ? nearestAway() : null; // (a man swimming is offered nothing to do but swim)
    showPrompt(promptFor ? `Press <b>E</b> — ${promptFor.label}` : null);
  }
  stepColdFire();
  stepCandle(dt);
  stepWaits(dt);
  orbitCam.update(dt, talkFocus ?? player.pos);
  player.mesh.group.visible = !orbitCam.crowded() && !player.shaped; // (shaped: another body is drawn in his place)
  away.update(dt, player.pos, camera, { sitting: seatedAt?.kind === 'sit' ? seatedAt.spot.id : null }); // (the theater's seats: what he sits in)
  stepStage();
  stepScholars(dt);
}

// What is being said on the Great Theater's stage, as a strip of ink under the scene: the theater says what he can
// hear (shows.caption() — null out of the house, off the stage and the balcony), main.js only writes it up when it
// changes. Words only: watching a show pays nothing and saves nothing.
function stepStage() {
  if (!stageEl) {
    stageEl = document.createElement('div');
    stageEl.id = 'stage-caption';
    stageEl.className = 'hidden';
    stageEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(stageEl);
  }
  let cap = null;
  try {
    cap = away?.theater?.shows?.caption?.() ?? null;
  } catch {
    cap = null; // (a show that cannot be read is a silent stage, never a broken frame)
  }
  const key = cap ? `${cap.rehearsal ? 'r' : 's'}|${cap.name ?? ''}|${cap.text}` : null;
  if (key === stageSaid) return;
  stageSaid = key;
  if (!cap) {
    stageEl.classList.add('hidden');
    return;
  }
  // spoken from the stage too, in the player's own voice (never over a talk of his: the box has the voice then)
  if (cap.name && !cap.sing && !talking()) speakLine(cap.name, cap.text, { tag: 'stage' });
  const words = cap.sing ? `♪ ${escHtml(cap.text)} ♪` : escHtml(cap.text);
  stageEl.innerHTML = `${cap.rehearsal ? '<span class="stage-note">In rehearsal</span>' : ''}${cap.name ? `<b>${escHtml(cap.name)}</b>` : ''}<span${cap.sing ? ' class="stage-sung"' : ''}>${words}</span>`;
  stageEl.classList.remove('hidden');
}
function hushStage() {
  if (stageSaid) stopSpeaking('stage');
  stageSaid = null;
  stageEl?.classList.add('hidden');
}

// is he in one of a hall's classrooms (a hall of the peak he is on)
function inHall(hall) {
  if (!hall || !away?.classrooms) return false;
  const p = player.pos;
  for (const [room, c] of Object.entries(away.classrooms)) {
    const b = c?.box;
    if (!b || (CATALOGUE.ROOMS?.[room]?.hall ?? 'cs') !== hall) continue;
    if (p.x > b.minX && p.x < b.maxX && p.z > b.minZ && p.z < b.maxZ && p.y + 1 > (b.minY ?? -Infinity) && p.y < (b.maxY ?? Infinity)) return true;
  }
  return false;
}

// The bridges (RUNTIME §3): walked to the sky gate at a bridge's far end, on his own feet with the
// keys his, he crosses — a card over the fade, the next peak built behind it, and he is set down at
// that peak's own bridge head (arrivals['bridge:<the peak he left>']). A gate he was set down within
// is held till he has walked out of it, so arriving is never a crossing back.
function stepBridges() {
  const list = away?.bridges;
  if (!list?.length) return;
  for (const b of list) {
    const d = Math.hypot(player.pos.x - b.gate.x, player.pos.z - b.gate.z);
    const within = d < (b.radius ?? 2.4) && Math.abs(player.pos.y - (b.gate.y ?? player.pos.y)) < 2;
    if (gatesHeld.has(b.to)) {
      if (!within && d > (b.radius ?? 2.4) + 0.4) gatesHeld.delete(b.to);
      continue;
    }
    if (!within) continue;
    if (!player.isEnabled() || visiting || travelling || player.route || player.mode !== 'normal' || player.swimming || inClass() || talking()) continue; // (a talk or a class in hand is left first: no crossing out of it)
    crossBridge(b.to);
    return;
  }
}

async function crossBridge(to) {
  if (travelling || visiting || !CATALOGUE.CAMPUSES?.[to]) return;
  const from = peak ?? 'commons';
  travelling = true;
  gatesHeld.add(to); // (should the far peak fail, he is not crossed again till he walks off the gate)
  player.setEnabled(false);
  player.route = null;
  showPrompt(null);
  orbitCam.unlock();
  hush();
  fadeEl.classList.add('show');
  const card = crossingCard(`You cross the long bridge to ${peakWords(to)}.`);
  const shown = wait(CONFIG.travel.bridge.crossing * 1000);
  let p = null;
  try {
    await wait(350); // (the card painted before the build takes the thread)
    p = await buildPeak(to);
    await shown;
    enterPlace('campus', p, 'campus', `bridge:${from}`);
    await wait(120);
  } catch (e) {
    console.error('[peaks] the bridge failed:', e);
    p = null;
  } finally {
    card.close();
    fadeEl.classList.remove('show');
    travelling = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
  if (!p) {
    toast(`The far end of the bridge to ${peakName(to)} is closed for now. Try again in a moment, or take the blimp.`, 'grim');
    return;
  }
  arriveAtPeak();
}

// The blimp (RUNTIME §3): E at a dock's boarding spot opens the chooser — the peaks of
// Highstrand, this one marked, the fare. Chosen: the fare is taken (the purse short, a word
// and nothing happens), the flight is told on the peaks map while the far peak is built
// behind it, and he steps off at its dock. Comfort and speed, never virtue: no history,
// no XP. Should the far peak fail to build, the fare is given back and he stays.
// to: a peak chosen already (the test world's "blimp <peak>"), else he chooses
async function boardBlimp(to = null) {
  if (travelling || visiting || chooserShown()) return false;
  if (inClass()) {
    toast('Finish the class first — or step out of the room to leave it — then take the blimp.', '');
    return false;
  }
  if (talking()) return false;
  const here = peak ?? 'commons';
  const fare = CONFIG.travel.blimp.fare;
  hush();
  if (!to) {
    visiting = true;
    player.setEnabled(false);
    showPrompt(null);
    orbitCam.unlock();
    try {
      to = await chooseByBlimp({ here, coins: getState().coins });
    } finally {
      visiting = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }
  }
  if (!to || to === here || !CATALOGUE.CAMPUSES?.[to]) return false;
  const paid = spendCoins(fare);
  if (!paid.ok) {
    const [west, east] = CATALOGUE.CAMPUSES?.[here]?.neighbors ?? [];
    toast(`The blimp is ${fare} coins a ride. You have ${paid.have}. The bridges are free${west && east ? `: ← ${peakName(west)} · ${peakName(east)} →` : ''}.`, 'grim');
    return false;
  }
  travelling = true;
  // the fare is paid (and saved): the save says he is bound for the far peak, so a reload in mid-air
  // sets him down at its dock rather than keep his coins and leave him where he was
  setWhereAmI('campus', to);
  player.setEnabled(false);
  player.route = null;
  showPrompt(null);
  orbitCam.unlock();
  fadeEl.classList.add('show');
  let fl = null;
  let p = null;
  try {
    fl = blimpFlight(here, to, CONFIG.travel.blimp.seconds);
    p = await buildPeak(to, { ready: () => fl.painted });
    await fl.done;
    enterPlace('campus', p, 'campus', 'dock');
    await wait(120);
  } catch (e) {
    console.error('[peaks] the blimp could not land:', e);
    fl?.abort();
    if (place === 'campus' && (peak ?? 'commons') === here) setWhereAmI('campus', here); // (not flown: the save keeps him where he stands)
    p = null;
  } finally {
    fadeEl.classList.remove('show');
    travelling = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
  if (!p) {
    addCoins(fare);
    toast(`The blimp can’t land at ${peakName(to)} today. Your ${fare} coins are given back.`, 'grim');
    return false;
  }
  arriveAtPeak();
  return true;
}

// A seat that is not a class desk (a theater seat, a bench): he sits, turned as the seat is;
// a movement key stands him up. spot.seat: { x, y, z, facing } — else the spot itself, facing spot.facing.
function sitOnSeat(spot) {
  const seat = spot.seat ?? { x: spot.x, y: spot.y ?? player.pos.y, z: spot.z, facing: spot.facing ?? player.facing };
  if (!player.sitAtDesk({ ...seat })) return;
  seatedAt = { kind: 'sit', spot };
  seatedRoom = null;
  showPrompt(null);
  orbitCam.glideTo((seat.facing ?? player.facing) + Math.PI, 0.18, 0.8);
}

// the theater's programme: what is on now and what is next (the place's shows, or the spot's own words)
function readPlaybill(a) {
  const shows = a.shows ?? away?.shows ?? away?.theater?.shows ?? null;
  const lines = [];
  try {
    const now = shows?.now?.();
    const next = shows?.next?.();
    if (now) lines.push(`On now: ${now.title ?? now}${now.kind ? ` — ${now.kind}` : ''}.`);
    if (next) lines.push(`Next: ${next.when ? `${next.when}: ` : ''}${next.title ?? next}${next.kind ? ` — ${next.kind}` : ''}.`);
  } catch (e) {
    console.error('[theater] the playbill could not be read:', e);
  }
  const card = { title: a.title ?? 'The Playbill', lines: lines.length ? [lines.join(' ')] : [a.text ?? 'Nothing is on tonight. Look again another evening.'] };
  if (typeof a.playbill === 'function') Object.assign(card, a.playbill() ?? {});
  if (inClass()) schoolUi?.roomCard?.(card);
  else overlay(() => schoolUi.roomCard(card));
}

// A class in session (school/classroom.js): the keys are his whenever the class
// does not hold them (session.js classHoldsKeys), so he may stand, walk the
// room and look about while the lesson goes on; walking out of the room's box
// pauses the lesson (his place kept). Through a test he stays in his chair.
let classSeat = null; // was he in his chair at the last step (the eye's gaze follows: lower at the desk)
function stepClass() {
  if (!inClass()) {
    classSeat = null;
    return;
  }
  player.setEnabled(!isPanelOpen() && !keysWithheld());
  const seatedNow = player.mode === 'desk';
  if (seatedNow !== classSeat) {
    if (classSeat !== null) orbitCam.setGaze(seatedNow ? 0.95 : null);
    classSeat = seatedNow;
  }
  const c = away?.classrooms?.[classRoom()];
  const b = c?.box;
  if (!b || testing()) return;
  const p = player.pos;
  const M = 0.3;
  const out = p.x < b.minX - M || p.x > b.maxX + M || p.z < b.minZ - M || p.z > b.maxZ + M || p.y < (b.minY ?? -Infinity) - 1 || p.y > (b.maxY ?? Infinity) + 0.5;
  if (out) schoolUi?.pauseClass?.();
}

// the counselor and the professors: breathing, turned to him when he is near, their lips moving as they speak
const headAt = { x: 0, y: 0, z: 0 };
function stepScholars(dt) {
  headAt.x = player.pos.x;
  headAt.y = player.pos.y + 1.15;
  headAt.z = player.pos.z;
  const near = (s, r) => Math.hypot(s.x - player.pos.x, s.z - player.pos.z) < r && Math.abs(s.y - player.pos.y) < 2;
  // only those within SCHOLARS_NEAR of him are stepped (a peak holds many; the far ones keep still)
  const inReach = (s) => s && Math.hypot(s.x - player.pos.x, s.z - player.pos.z) < SCHOLARS_NEAR;
  const C = away.counselor;
  if (inReach(C)) C.update(dt, { gaze: near(C, 8) ? headAt : null, speak: counselorSpeaking });
  for (const [room, t] of Object.entries(away.teachers ?? {})) if (inReach(t)) t.update(dt, { gaze: near(t, 11) ? headAt : null, speak: speakingNow() === room });
  const L = away.library?.librarian;
  if (inReach(L)) L.update(dt, { gaze: near(L, 8) ? headAt : null, speak: librarianSpeaking });
  // the Quiet Rooms' tutors: they look up at him only in their own room (through its partition they see nobody),
  // and the one he talks with speaks (their own idle, library.js, stands down while they are stepped here)
  const tutors = away.library?.tutors;
  if (tutors?.length) {
    const inTheirRoom = away.rooms?.(player.pos.x, player.pos.y, player.pos.z)?.id === 'tutors';
    for (const T of tutors) if (inReach(T.scholar)) T.scholar.update(dt, { gaze: inTheirRoom && near(T.scholar, 8) ? headAt : null, speak: tutorSpeaking === T.id });
  }
  // in a lab, the room's own people (a peak's hall: place.people, each { x, y, z, update }) turn to watch
  // him at the station — told each frame through their update, which on a peak only says where to look
  const lab = classLab();
  const box = lab?.station && !lab.waiting ? away.classrooms?.[lab.room]?.box : null;
  if (box && Array.isArray(away.people)) {
    labGaze.x = player.pos.x;
    labGaze.y = player.pos.y + 1.0;
    labGaze.z = player.pos.z;
    for (const f of away.people) {
      if (f && f.x >= box.minX && f.x <= box.maxX && f.z >= box.minZ && f.z <= box.maxZ && Math.abs((f.y ?? 0) - (lab.station.y ?? f.y ?? 0)) < 2) f.update?.(dt, { gaze: labGaze });
    }
  }
}
const labGaze = { x: 0, y: 0, z: 0 };
const SCHOLARS_NEAR = 45;

// E again, seated in the library: what the seat opens ('study' at a carrel; at a study room's table, the desk's chooser)
const SEAT_AGAIN = { carrel: 'study', computer: 'use the computer', study: 'homework and study' };
// How high over him the seated E prompt stands. At a study room's table he faces the whiteboard, and the usual 1.6
// would set the prompt across the middle of it; 0.9 keeps it over his shoulders, under the board's bottom edge.
const SEAT_RAISE = { study: 0.9 };
// The kinds of spot held to the camera room they name (library.js: `room` is a camera room's id for these). A
// classroom's desks, professor, exhibits and people name their CLASSROOM, which is not always a camera room (the
// English hall's are 'en-<id>', the seminar table has none): they are not held to it.
const ROOM_HELD = new Set(['whiteboard', 'study-seat', 'tutor']);

// the nearest thing E would do here, on his own floor
function nearestAway() {
  const cls = classRoom(); // the room a class is in session in, or null
  // a lab waiting at a station: E walks him there (from his chair too)
  const lab = classLab();
  if (lab?.waiting && lab.station && !testing()) {
    const st = lab.station;
    if (Math.hypot(player.pos.x - st.x, player.pos.z - st.z) > (st.radius ?? 1.3)) return { id: 'lab-go', label: `go to ${st.label}`, x: st.x, z: st.z, y: st.y ?? player.pos.y, raise: 1.8 };
  }
  if (cls && player.mode === 'desk') return null; // seated in class: E is the speech box's
  if (player.mode === 'desk' && seatedRoom) return { id: 'desk-again', label: 'another lesson <span class="muted">(W A S D — stand up)</span>', x: player.pos.x, z: player.pos.z, y: player.pos.y, raise: 1.6 };
  if (player.mode === 'desk' && seatedAt?.kind === 'sit') return null; // in a seat: a movement key stands him up
  if (player.mode === 'desk' && seatedAt) return { id: 'seat-again', label: `${SEAT_AGAIN[seatedAt.kind] ?? 'use the computer'} <span class="muted">(W A S D — stand up)</span>`, x: player.pos.x, z: player.pos.z, y: player.pos.y, raise: SEAT_RAISE[seatedAt.kind] ?? 1.6 };
  // the camera room he stands in, for a spot held to its room (asked once, and only when there is such a spot)
  let roomHere;
  let best = null;
  let bestD = Infinity;
  for (const s of away.spots) {
    if (s.off) continue;
    if (s.y !== undefined && Math.abs(player.pos.y - s.y) > 1.3) continue;
    // a Quiet Rooms' spot (a whiteboard, a study room's table, a tutor) is offered only to a man in its own room:
    // never through a partition or a shut door from the room beside it
    if (ROOM_HELD.has(s.kind) && s.room !== undefined) {
      roomHere ??= away.rooms?.(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
      if (roomHere !== s.room) continue;
    }
    if (s.id === 'horse' && !ownsHorse()) continue;
    // in class: the professor is asked with Q (she is teaching); a desk of another room is not his to take
    if (cls && s.kind === 'teacher' && s.room === cls) continue;
    if (cls && s.kind === 'desk' && s.room !== cls) continue;
    // the road he came in by is not offered back to him till he has walked away from where he was set down
    if (s.id === 'gate' && arrivedAt && Math.hypot(player.pos.x - arrivedAt.x, player.pos.z - arrivedAt.z) < 3) continue;
    const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z);
    if (d < s.radius && d < bestD) {
      bestD = d;
      best = s;
    }
  }
  if (!best) return null;
  return { ...best, label: spotLabel(best) };
}

function spotLabel(s) {
  if (s.kind === 'desk' && classRoom() === s.room) return 'sit back down';
  if (s.id === 'counselor') return counselorLabel();
  if (s.kind === 'blimp') return `board the blimp <span class="muted">(${CONFIG.travel.blimp.fare} coins)</span>`;
  if (s.kind === 'peak-map' || s.id === 'peak-map') return 'the map of the peaks';
  if (s.kind === 'sit') return s.label ?? 'sit down';
  if (s.kind === 'playbill') return s.label ?? 'the playbill';
  if (s.kind === 'teacher') return `talk with ${teacherName(s.room)}`;
  if (s.id === 'dealer') return 'talk with the horse dealer';
  if (s.id === 'librarian') return metProfessor('librarian') ? `talk with ${schoolUi?.LIBRARIAN?.short ?? 'the librarian'}` : 'talk with the librarian';
  if (s.kind === 'tutor') {
    const T = schoolUi?.TUTORS?.find((t) => t.id === s.tutor);
    return T && metProfessor(`tutor:${T.id}`) ? `talk with ${T.short}` : s.label ?? 'talk with a tutor';
  }
  if (s.kind === 'printer') {
    const n = away?.library?.printers?.[s.index]?.waiting?.() ?? 0;
    return n ? `collect your paper${n > 1 ? ` (${n} in the tray)` : ''}` : 'the printer';
  }
  if (s.id === 'horse') return `your horse${horseName() ? `, ${escHtml(horseName())}` : ''} — ride`;
  return s.label;
}
// a classroom's professor, by the catalogue (every hall's rooms are in ROOMS)
const teacherName = (room) => CATALOGUE.ROOMS?.[room]?.teacher?.short ?? 'the professor';
// the counselor of the peak he is on: Maren at the Commons, each peak's advisor elsewhere (met: school.met['advisor:<peak>'])
function counselorLabel() {
  const here = peak ?? 'commons';
  if (here === 'commons') return metProfessor('counselor') ? `talk with ${COUNSELOR.name}` : 'talk with the counselor';
  const A = CATALOGUE.CAMPUSES?.[here]?.advisor;
  return metProfessor(`advisor:${here}`) && A ? `talk with ${A.short ?? A.name}` : 'talk with the counselor';
}
const escHtml = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function actAway(a) {
  // a spot that sees to itself (the Quiet Rooms' doors: open, shut): it is never shut on a man standing where it
  // swings — then it says why, in the spot's own words (as the village's places do: ascent.js interact)
  if (typeof a.act === 'function') {
    if (a.act(player) === 'in-the-way') toast(a.refused ?? 'Step clear of it first.', '');
    return;
  }
  if (a.id === 'counselor') talkWithCounselor();
  else if (a.kind === 'teacher') talkWithProfessor(a.room);
  else if (a.kind === 'desk') sitForClass(a);
  else if (a.id === 'desk-again') runClass(seatedRoom);
  else if (a.id === 'catalogue' || a.kind === 'catalogue') overlay(() => schoolUi.openCatalogue(a.hall ? { hall: a.hall } : {})); // a hall's own catalogue opens on its hall; the library's on his
  else if (a.id === 'reading-desk') overlay(() => schoolUi.openNotebook());
  else if (a.id === 'campus-map' || a.id === 'peak-map' || a.kind === 'peak-map') {
    orbitCam.unlock();
    openPanel('map');
  } else if (a.id === 'horse' || a.id === 'gate') chooseRoad(a.id);
  else if (a.id === 'dealer') talkWithDealer();
  else if (a.kind === 'view') lookOut(a);
  else if (a.kind === 'shelf') overlay(() => schoolUi.openShelf(a.shelf));
  else if (a.kind === 'carrel' || a.kind === 'computer' || a.kind === 'study-seat') sitInLibrary(a);
  else if (a.id === 'seat-again') useLibrarySeat();
  else if (a.kind === 'printer') collectPaper(a.index);
  else if (a.id === 'librarian') talkWithLibrarian();
  else if (a.kind === 'tutor') talkWithTutor(a); // (before 'person': a tutor is not a figure of a few fixed lines)
  else if (a.kind === 'whiteboard') writeOnBoard(a);
  else if (a.id === 'lab-go') walkToStation();
  else if (a.kind === 'exhibit') readExhibit(a);
  else if (a.kind === 'person') talkWithPerson(a);
  else if (a.kind === 'blimp') boardBlimp();
  else if (a.kind === 'sit') sitOnSeat(a);
  else if (a.kind === 'playbill') readPlaybill(a);
  // (a kind not known here does nothing)
}

// ---------- in class: the station, the room's displays and people ----------

// E at a lab's call: he is walked to the station (up from his chair first), by a way round the room's
// desks on his own floor; a movement key takes the walk back from him
function walkToStation() {
  const st = classLab()?.station;
  if (!st) return;
  player.leaveDesk?.();
  showPrompt(null);
  const floorY = st.y ?? player.pos.y;
  const solid = away.colliders.filter((c) => c.y0 === undefined || (c.y0 < floorY + 1.6 && c.y1 > floorY + 0.1));
  let points = null;
  try {
    points = planPath(solid, { x: player.pos.x, z: player.pos.z }, { x: st.x, z: st.z });
  } catch {
    points = null;
  }
  // (there, the eye comes round behind him to what is on the station: left where it was at his desk, it
  // looked him in the face, his head over the whole lab)
  player.walkRoute(points?.length ? points : [{ x: st.x, z: st.z }], () => orbitCam.glideTo((st.facing ?? player.facing) + Math.PI, 0.3, 0.7), { yields: true, facing: st.facing });
}

// a display he walks up to (an orrery, a model, a plaque): its words on a small card. In class the
// lesson goes on behind it; out of class the keys wait while it is read.
function readExhibit(a) {
  const card = { title: a.title ?? a.label, text: a.text ?? '' };
  if (inClass()) schoolUi?.roomCard?.(card);
  else overlay(() => schoolUi.roomCard(card));
}

// someone in a room (an assistant at a station, a lab keeper): a few words. In class, on a card, the
// lesson going on; out of class, a talk in the speech box, turned to them.
function talkWithPerson(a) {
  const who = a.name ?? a.title ?? a.label ?? 'Someone';
  const lines = a.lines?.length ? a.lines : ['Hello.'];
  if (inClass()) {
    schoolUi?.roomCard?.({ title: who, sub: a.name && a.title ? a.title : '', lines });
    return;
  }
  const face = a.person ?? { x: a.x, z: a.z };
  const voiceAs = a.room ? `person:${a.room}:${who}` : a.woman !== undefined ? `person:${a.id ?? who}` : who;
  if (a.woman !== undefined) castVoice([who], { key: voiceAs, sex: a.woman ? 'f' : 'm' });
  talkTo(face, () =>
    runTalk(async (t) => {
      for (const line of lines) await t.say(who, line, { voiceAs });
    }, { you: () => heroName() || 'You' })
  );
}

// ---------- the Library under the Falls ----------
// The building is campus/library.js; what its shelves, carrels, computers and
// printers do is the school's (school/library.js, workbench.js, papers.js).

// a carrel (to study), a computer (the workbench) or a study room's table (the desk's chooser: homework,
// practice, study cards, the notebook): he sits, the eye comes round over his shoulder — at the table, to the
// whiteboard before him — and the sheet opens; standing up is a movement key
// (each spot's kind by name: a seat of a kind not listed here sits him at nothing, never at the computer)
const LIBRARY_SEATS = {
  carrel: { seats: 'carrels', as: 'carrel', pitch: 0.14, zoom: 3, gaze: 0.95 },
  computer: { seats: 'computers', as: 'computer', pitch: 0.14, zoom: 3, gaze: 0.95 },
  'study-seat': { seats: 'studies', as: 'study', pitch: 0.04, zoom: 2.3, gaze: 1.1 }, // (level, the board on the wall in view)
};
async function sitInLibrary(spot) {
  const kind = LIBRARY_SEATS[spot.kind];
  const seat = kind && away.library?.seats?.[kind.seats]?.[spot.seat];
  if (!seat || !player.sitAtDesk({ ...seat })) return;
  seatedAt = { kind: kind.as, index: spot.seat, printer: spot.printer ?? 0 };
  seatedRoom = null; // (not a classroom's desk: E is the seat's own, not "another lesson")
  showPrompt(null);
  orbitCam.glideTo(seat.facing + Math.PI, kind.pitch, 0.8);
  orbitCam.zoomTo(kind.zoom);
  orbitCam.setGaze(kind.gaze);
  await wait(750);
  if (player.mode === 'desk' && seatedAt && !isPanelOpen() && !visiting && !travelling) useLibrarySeat();
}

function useLibrarySeat() {
  if (!seatedAt || !schoolUi) return;
  if (seatedAt.kind === 'carrel') overlay(() => schoolUi.openStudy());
  else if (seatedAt.kind === 'study') overlay(() => schoolUi.openDesk({ where: 'study' }));
  else if (seatedAt.kind === 'computer') {
    const printer = seatedAt.printer;
    overlay(() => schoolUi.openWorkbench({ printerName: 'the printer by the computers', onPrint: (paper) => printPaper(paper, printer) }));
  }
  // (any other seat — a theater's, a bench — opens nothing: a movement key stands him up)
}

// Printed: the paper is his at once (kept in the save, so nothing he wrote is
// lost if he never goes to the tray), and the printer puts the sheet out for
// him to collect. The tray itself is not saved.
function printPaper(paper, i) {
  const kept = addPaper(paper);
  if (!kept) return;
  const pr = away?.library?.printers?.[i];
  if (!pr) return;
  (tray[i] ??= []).push(kept.id);
  pr.feed({ title: kept.title }, () => {});
}

function collectPaper(i) {
  const pr = away.library?.printers?.[i];
  if (!pr || !pr.waiting()) {
    toast('The printer is idle. Print something from one of the computers.', '');
    return;
  }
  pr.take();
  const id = tray[i]?.shift();
  const paper = papers().find((p) => p.id === id);
  sfx.page?.();
  toast(paper ? `You take “${paper.title}” from the tray. It’s in your notebook — press N, then Papers.` : 'You take the paper from the tray.', '');
  if (paper) overlay(() => schoolUi.openPapers({ id }));
}

async function talkWithLibrarian() {
  const L = away.library?.librarian;
  if (!L) return;
  await talkTo(L, () => schoolUi.talkWithLibrarian({ onVoice: (who, on) => (librarianSpeaking = on) }));
  librarianSpeaking = false;
}

// ---------- the Quiet Rooms (the library's east wing: its doors, two study rooms, the tutors' room) ----------
// The building is campus/library.js (its doors see to themselves: actAway's first branch); the tutors' talk and
// sheet are school/tutorTalk.js and tutorSheet.js, the whiteboard school/whiteboard.js, the desk's chooser
// school/homeworkSheet.js. None of it pays anything: no XP, coins, stamina, streak, deed or history line.

// E at a tutor's table: he turns to the tutor and they talk (the speech box); what he chose to work on — a
// lesson, a test to get ready for, his homework — opens the tutor's sheet once the box has closed. The keys are
// not his from the first word until the sheet is shut, through anything it lays over itself (tutorHeld).
async function talkWithTutor(spot) {
  const T = away.library?.tutors?.find((t) => t.id === spot.tutor);
  if (!T || !schoolUi || tutorHeld || visiting) return;
  tutorHeld = true;
  try {
    const choice = await talkTo(T.scholar, () => schoolUi.talkWithTutor({ tutorId: T.id, onVoice: (who, on) => (tutorSpeaking = on ? T.id : null) }));
    tutorSpeaking = null;
    if (!choice || place !== 'campus') return;
    // (talkTo lets go of `visiting` 280 ms after the box closes: the sheet waits for that, so it is never let go under it)
    await wait(320);
    await overlay(() => schoolUi.openTutor({ tutorId: T.id, ...choice }));
  } catch (e) {
    console.error('[tutors] the tutor could not help just now:', e);
  } finally {
    tutorSpeaking = null;
    tutorHeld = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
}

// E before a study room's whiteboard: he turns to it, the eye comes round behind him, and the board is written on
// full screen — on the board's own canvas, so what he wrote is on the wall when he leaves it (saved as he goes)
async function writeOnBoard(spot) {
  const room = away.library?.studyRooms?.[spot.board];
  const b = room?.board;
  if (!b || !schoolUi) return;
  player.faceToward(b.x, b.z);
  orbitCam.glideTo(Math.atan2(b.x - player.pos.x, b.z - player.pos.z) + Math.PI, 0.04, 0.6);
  await overlay(() => schoolUi.openWhiteboard({ id: room.id, name: room.name, canvas: b.canvas, model: boardOf(room.id), onSave: (m) => keepBoard(room.id, m), heard: lessonsDone() }));
  b.refresh(); // (the editor painted the board's own canvas: its texture is told so once, now)
}

// the study rooms' whiteboards painted from the save (when the Commons is built, and by the test world's
// "board clear"); a board lent to the editor just now is left to it
function paintBoards(p = away) {
  if (!schoolUi) return;
  for (const room of p?.library?.studyRooms ?? []) {
    const b = room.board;
    if (!b?.canvas || b.canvas.closest?.('.wbd-root')) continue;
    if (schoolUi.paintBoard(b.canvas, boardOf(room.id))) b.refresh();
  }
}

// A viewpoint (campus.js, kind 'view'): he turns to the view, the eye swings
// round behind him and draws back a little, and a line names what is in sight
// (the owner: "a lot of places to admire the view of Aldermere"). Nothing is
// taken from him: the keys stay his, and walking on is the way out of it.
function lookOut(spot) {
  const [x, y, z] = spot.view?.at ?? [];
  if (x === undefined) return;
  const facing = Math.atan2(x - player.pos.x, z - player.pos.z);
  player.faceToward(x, z);
  // the eye's tilt: the viewpoint's own (campus.js sets one for each view), else worked out from how far below the view lies
  const down = Math.atan2(player.pos.y + 1.6 - y, Math.hypot(x - player.pos.x, z - player.pos.z));
  const pitch = spot.view.pitch ?? Math.min(0.42, Math.max(0.04, down * 0.6));
  orbitCam.glideTo(facing + Math.PI, pitch, 1.4);
  orbitCam.zoomTo(4.4);
  if (spot.view.line) caption(spot.view.line, 7);
}

// a sheet of the school's (the notebook, the catalogue): the keys let go of him while it is open
async function overlay(open) {
  visiting = true;
  player.setEnabled(false);
  showPrompt(null);
  orbitCam.unlock();
  try {
    await open();
  } finally {
    visiting = false;
    player.setEnabled(!isPanelOpen() && !keysWithheld());
  }
}

// A talk with someone who stands where they are (the counselor, a professor,
// the horse dealer): he turns to them, the eye comes round, the speech box
// runs the script, and all is put back.
async function talkTo(npc, script) {
  if (visiting) return null;
  visiting = true;
  hush();
  player.setEnabled(false);
  player.route = null;
  showPrompt(null);
  orbitCam.unlock();
  const view = orbitCam.getView();
  player.attend = { x: npc.x, z: npc.z };
  npc.turnTo?.(player.pos.x, player.pos.z);
  talkFocus = { x: npc.x + (player.pos.x - npc.x) * 0.55, y: player.pos.y, z: npc.z + (player.pos.z - npc.z) * 0.55 };
  const line = Math.atan2(player.pos.x - npc.x, player.pos.z - npc.z);
  orbitCam.glideTo(line + 0.75, 0.16, 0.8);
  orbitCam.zoomTo(3.2);
  orbitCam.setGaze(0.8);
  try {
    return await script();
  } finally {
    player.attend = null;
    talkFocus = null;
    npc.turnBack?.();
    npc.nod?.();
    orbitCam.glideTo(view.yaw, view.pitch, 0.5);
    orbitCam.zoomTo(view.dist);
    orbitCam.setGaze(null);
    setTimeout(() => {
      visiting = false;
      player.setEnabled(!isPanelOpen() && !keysWithheld());
    }, 280);
  }
}

async function talkWithCounselor() {
  // the counselor of the peak he is on (Maren at the Commons; each peak's advisor elsewhere: counselorTalk.js)
  const here = peak ?? 'commons';
  let toHall = null;
  const point = await talkTo(away.counselor, () =>
    schoolUi.counsel({ campus: here, onVoice: (who, on) => (counselorSpeaking = on), onHall: (hall, campus, pt) => (toHall = { campus: campus ?? CATALOGUE.campusOfHall(hall) ?? here, hall, room: pt?.room ?? null, cls: pt?.cls ?? null }) })
  );
  counselorSpeaking = false;
  // she points the way: to a hall ({ point: 'hall', campus, hall }; 'hall', older) or to another peak ({ point: 'peak', campus })
  if (point === 'hall' || point?.point === 'hall') {
    hallWay = toHall ?? (point?.hall ? { campus: point.campus ?? CATALOGUE.campusOfHall(point.hall) ?? here, hall: point.hall } : hallOfMajor());
  } else if (point?.point === 'peak' && point.campus) {
    hallWay = { campus: point.campus, hall: null };
  } else return;
  waymark = 'hall';
  const H = CATALOGUE.HALLS?.[hallWay.hall];
  const C = hallWay.room && hallWay.cls ? CATALOGUE.classById(hallWay.cls) : null;
  const line =
    hallWay.campus !== here
      ? `${peakName(hallWay.campus)}${H ? ` (${H.name})` : ''}: by blimp from the dock, or on foot over the bridges.`
      : C
        ? `${C.code} meets ${schoolUi.placeOf(C.id, here)}. Follow the mark.`
        : H
          ? `${WAYMARKS.hall.label}: ${H.where}.`
          : 'Your hall is marked on the way.';
  setTimeout(() => toast(line, 'gold'), 400);
}

async function talkWithProfessor(room) {
  const T = teacherName(room);
  await talkTo(away.teachers[room], () =>
    runTalk(async (t) => {
      await t.say(T, metProfessor(room) ? 'Take any desk and we’ll begin. Ask me anything, any time.' : 'Welcome! Take a seat at any desk — we’ll start as soon as you’re sitting down.');
    }, { you: () => heroName() || 'You' })
  );
}

// At a desk: he sits, the eye comes round behind him to the board, and the class begins.
async function sitForClass(spot) {
  const c = away.classrooms[spot.room];
  const seat = c.seats[spot.seat];
  if (!player.sitAtDesk({ ...seat })) return;
  seatedRoom = spot.room;
  seatedAt = null;
  if (inClass()) {
    // back in his chair in the class in session: the lesson simply goes on
    orbitCam.glideTo((seat.facing ?? Math.PI / 2) + Math.PI, 0.12, 0.8);
    orbitCam.setGaze(0.95);
    return;
  }
  if (waymark === 'hall') waymark = null;
  showPrompt(null);
  orbitCam.glideTo((seat.facing ?? Math.PI / 2) + Math.PI, 0.12, 0.8); // the eye behind him, toward the board (the desk's own facing)
  orbitCam.zoomTo(3);
  orbitCam.setGaze(0.95);
  await wait(750);
  // (a panel opened meanwhile — the map — and the class waits for his E, as after any lesson)
  if (player.mode === 'desk' && !isPanelOpen() && !visiting && !travelling) runClass(spot.room);
}

// the eye brought round behind him at his desk, to the board (a test begins; he sits back down)
function deskView() {
  const f = player.desk?.facing ?? Math.PI / 2;
  orbitCam.glideTo(f + Math.PI, 0.12, 0.6);
  orbitCam.zoomTo(3);
  orbitCam.setGaze(0.95);
}

// a desk of the room nearest him, walked to and sat at (the final test, asked for standing)
function seatInRoom(room) {
  const c = away?.classrooms?.[room];
  if (!c?.seats?.length) return Promise.resolve(false);
  if (player.mode === 'desk' && seatedRoom === room) return Promise.resolve(true);
  // the nearest desk nobody sits at (a peak's students keep theirs: seat.taken, kit.js)
  const free = c.seats.map((s, k) => [Math.hypot(s.x - player.pos.x, s.z - player.pos.z), k]).filter(([, k]) => !c.seats[k].taken);
  if (!free.length) return Promise.resolve(false);
  const i = free.sort((a, b) => a[0] - b[0])[0][1];
  const seat = c.seats[i];
  return new Promise((resolve) => {
    let settled = false;
    const done = (v) => {
      if (settled) return;
      settled = true;
      clearInterval(watch);
      resolve(v);
    };
    // the walk given up (a movement key, or something in his way) and not sat: no seat — at once, not after the timeout
    const watch = setInterval(() => {
      if (!player.route && !(player.mode === 'desk' && seatedRoom === room)) done(false);
    }, 200);
    player.leaveDesk?.();
    const floorY = c.y ?? player.pos.y;
    const solid = away.colliders.filter((k) => k.y0 === undefined || (k.y0 < floorY + 1.6 && k.y1 > floorY + 0.1));
    let points = null;
    try {
      points = planPath(solid, { x: player.pos.x, z: player.pos.z }, { x: seat.x, z: seat.z });
    } catch {
      points = null;
    }
    player.walkRoute(points?.length ? points : [{ x: seat.x, z: seat.z }], () => {
      if (settled) return; // (given up already: he is not sat down late, behind the class's back)
      const ok = player.sitAtDesk({ ...seat });
      if (ok) {
        seatedRoom = room;
        deskView();
      }
      done(ok);
    }, { yields: true });
    // (a movement key takes the walk back: then no seat)
    setTimeout(() => {
      if (!settled) player.route = null;
      done(player.mode === 'desk' && seatedRoom === room);
    }, 20000);
  });
}

async function runClass(room, begin = null) {
  if (inClass() || !away?.classrooms?.[room]) return;
  showPrompt(null);
  orbitCam.unlock();
  try {
    const run = schoolUi.holdClass({
      room,
      classroom: away.classrooms[room],
      scholar: away.teachers[room],
      openSlate,
      logDeed: logLessonDeed,
      where: () => player.pos,
      seated: () => player.mode === 'desk' && seatedRoom === room,
      seat: () => seatInRoom(room),
      deskView,
      // the speech box has E unless the game has something at hand for it (a desk to sit back down at, a display)
      takesE: () => !promptFor,
      begin,
    });
    player.setEnabled(!isPanelOpen() && !keysWithheld()); // (the class in hand: his keys, unless it holds them)
    await run;
  } catch (e) {
    console.error('[class] the lesson stopped:', e);
    toast('The lesson stopped short. Your place is kept — sit down again to go on.', 'grim');
  } finally {
    player.setEnabled(!isPanelOpen() && !keysWithheld());
    orbitCam.setGaze(player.mode === 'desk' ? 0.95 : null);
  }
}

// the slate on the desk (school/computer.js): loaded the first time it is wanted
async function openSlate(exercise, opts) {
  let open;
  try {
    ({ openSlate: open } = await import('./school/computer.js'));
  } catch (e) {
    console.error('[slate] could not be loaded:', e);
    toast('The slate would not wake just now. Your place is kept — try again in a moment.', 'grim');
    return { passed: false, code: opts?.saved ?? '' };
  }
  return open(exercise, opts);
}

// A lesson heard through is real study: logged, if he likes, as today's deed of
// Wisdom in his journal — set at this hour and done, paid as any deed is.
function logLessonDeed(text) {
  const q = postDaily(text, { hour: new Date().getHours(), virtues: ['wis'] });
  if (!q) return { ok: false, why: dayFullWords(dayRoom(dailyDeeds()).left, { today: true }) };
  const res = completeDaily(['wis'], dailyDeeds().indexOf(q));
  if (!res) return { ok: false, why: 'Your journal would not take it just now.' };
  const xp = res.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(' · ');
  toast(`${xp} · +${res.coins} coins`, 'gold');
  sfx.questDone();
  for (const g of res.gains) for (const lvl of g.levelUps) {
    toast(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
    sfx.levelUp();
  }
  return { ok: true };
}

// the roads out of a place, asked at the signpost, at the gate, or at his horse
async function chooseRoad(where) {
  const horse = ownsHorse();
  const here = regionHere();
  const R = (to, how) => `${how === 'ride' ? 'Ride' : 'Walk'} to ${{ village: CONFIG.realm.village, martia: CONFIG.realm.city, campus: 'Highstrand University' }[to]} · ${Math.round(secondsFor(here, to, how))}s`;
  const options = [];
  // (at home's end of the world only the signpost asks: the road north; on the mountain the road down leaves from the Commons only)
  const dests = place === 'campus' ? ((peak ?? 'commons') === 'commons' ? ['village', 'martia'] : []) : ['campus'];
  if (!dests.length) {
    toast(peakRoadsWords(peak), '');
    return;
  }
  for (const to of dests) {
    if (horse) options.push({ to, how: 'ride' });
    options.push({ to, how: 'walk' });
  }
  const say = {
    'north-road': 'The road north: up the west shore of Lake Laney, and into the Grimfells to Highstrand’s gate.',
    gate: `The road down the mountain, past the lake to ${CONFIG.realm.city} — and home beyond it.`,
    horse: `${horseName() ?? 'Your horse'} lifts her head from the trough, ready for the road.`,
  }[where];
  let pick = -1;
  await talkTo({ x: player.pos.x + Math.sin(player.facing), z: player.pos.z + Math.cos(player.facing) }, () =>
    runTalk(async (t) => {
      pick = await t.say('', say, { replies: [...options.map((o) => R(o.to, o.how)), 'Not yet'] });
    })
  );
  const o = options[pick];
  if (o) setTimeout(() => travelTo(o.to, o.how), 320);
}

async function talkWithDealer() {
  const d = world.foregate.dealer;
  await talkTo(d, () =>
    dealerTalk({
      onVoice: (who, on) => {
        dealerSpeaking = on;
        d.speaking?.(on);
      },
      buy: (name) => buyHorse(name),
    })
  );
  dealerSpeaking = false;
  if (ownsHorse() && !horseHere()) bringHorseOut(); // bought: the dealer's lad brings her out to the rail
}

// Old saves only specify the region. Keep their usual arrival points.
if (staminaSpent() || opening) {
  if (getState().travel || getState().lastPosition) setWhereAmI('village');
} else if (whereAmI() === 'village' || whereAmI() === 'martia') {
  const arrival = getState().travel?.northGate ? northRoadMark() : world.foregate.marks.spawn;
  if (getState().travel?.northGate) setWhereAmI('martia');
  const s = resumePoint(getState().lastPosition, player) ?? (whereAmI() === 'martia' ? arrival : null);
  if (s) {
    player.respawn(s.x, s.z, s.y);
    player.faceYaw(s.facing);
    // On an interior save, load the walls and interactions before accepting
    // movement. An unavailable chunk must still leave a playable way home.
    if (world.martia.holds(s.x, s.z)) {
      travelling = true;
      player.setEnabled(false);
      fadeEl.classList.add('show');
      world.martia.load();
      Promise.race([martia.ready, wait(30000)]).then((ready) => {
        if (!ready) {
          const start = world.foregate.marks.spawn;
          player.respawn(start.x, start.z);
          player.faceYaw(start.facing);
          orbitCam.snap();
          toast('Martia is still loading. You begin outside the South Gate.', 'grim');
        }
        travelling = false;
        fadeEl.classList.remove('show');
        player.setEnabled(!isPanelOpen() && !keysWithheld());
      });
    }
    orbitCam.snap();
    orbitCam.setView(player.facing + Math.PI, 0.3, 6);
  }
} else {
  const at = whereAmI();
  // (a place the game no longer knows — only 'campus' is a place beyond the one world — begins him at home, as it always did)
  if (at !== 'campus') setWhereAmI('village');
  else {
    travelling = true;
    player.setEnabled(false);
    fadeEl.classList.add('show');
    // on the peak he left: at its dock (the Commons: its gate); a peak that will not build → the Commons, with a word
    const left = wherePeak() ?? 'commons';
    const begin = (id) => buildPeak(id).then((p) => enterPlace('campus', p, null, id === 'commons' ? 'gate' : 'dock',
      id === left ? resumePoint(getState().lastPosition, p) : null));
    begin(left)
      .catch((e) => {
        console.error('[travel] could not rebuild', at, left, e);
        if (left === 'commons') throw e;
        return begin('commons').then(() => setTimeout(() => toast(CATALOGUE.CAMPUSES?.[left] ? `${peakName(left)} can’t be reached just now, so you begin on the Commons. The blimp and the bridges will take you there.` : 'The peak you were on can’t be reached just now, so you begin on the Commons.', 'grim'), 1200));
      })
      .catch((e) => {
        console.error('[travel] could not rebuild the Commons', e);
        setWhereAmI('village');
      })
      .finally(() => {
        travelling = false;
        fadeEl.classList.remove('show');
        player.setEnabled(!isPanelOpen() && !keysWithheld());
      });
  }
}

trackPosition(player, getState(), () => !travelling && !martia.room && !martia.busy() && !staminaSpent() && !introPlaying(), saveState);

// his horse, if he has one: tied by the hovel — or at Martia's rail, if he begins there
if (ownsHorse()) {
  world.foregate.setSold(true);
  standSteed(whereAmI() === 'martia' ? tetherRail() : TETHER_HOME);
}
// (the test world's `horse give | take`: she is brought to him, or taken away)
function horseChangedHere() {
  world.foregate.setSold(ownsHorse());
  if (ownsHorse()) {
    if (place !== 'village') return; // (she is at the university's rail there; at home she is set by him on the way back)
    const sin = Math.sin(player.facing);
    const cos = Math.cos(player.facing);
    if (!steed || Math.hypot(steed.x - player.pos.x, steed.z - player.pos.z) > 12) standSteed({ x: player.pos.x + 1.4 * cos + 0.6 * sin, z: player.pos.z - 1.4 * sin + 0.6 * cos, facing: player.facing });
  } else if (steed) {
    if (player.riding) player.dismount({ atOnce: true });
    scene.remove(steed.group);
    for (const c of steed.colliders) c.x = c.z = 1e6;
    steed.spot.off = true;
    world.interactables.splice(world.interactables.indexOf(steed.spot), 1);
    steed = null;
  }
}

// once, the first time the game is opened after the roads were made: where they are
try {
  if (!localStorage.getItem('crownbound_roads_told') && !opening) {
    localStorage.setItem('crownbound_roads_told', '1');
    setTimeout(() => toast(`New roads: the east road runs out of the village to ${CONFIG.realm.city}, and the Map (M) takes you on up to Highstrand University.`, 'gold'), 2500);
  }
} catch {
  // the word is only lost
}
// …and once, the first time it is opened after The Five Virtues: the fifth virtue and the fifth master
try {
  if (!localStorage.getItem('crownbound_five_told') && !opening) {
    localStorage.setItem('crownbound_five_told', '1');
    setTimeout(() => toast(`New: a fifth virtue, ${STAT_NAMES.mnd}, and a fifth master — ${masterWho('oswin')}, in the wood north-west of the village. Sorcery is the Wizard’s now, and ${masterWho('basilia')} teaches the Dragic’s arts.`, 'gold'), 7000);
  }
} catch {
  // the word is only lost
}

window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyV' || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return;
  if (place !== 'village' || !player.isEnabled() || isUiOpen() || talking() || e.target?.closest?.('input,textarea,select,[contenteditable]')) return;
  martia.veil();
});

window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyE' || e.repeat || !player.isEnabled() || isPanelOpen()) return; // (a key held down is one press)
  if (place !== 'village') {
    if (promptFor) actAway(promptFor);
    return;
  }
  const a = nearestAction();
  if (!a) return;
  // (his body still an art's — a cut in the air, a dash: E waits until he is on his feet, as at Sir Warin's,
  // so that nothing of the art fires on under a talk, a knock or a journey's beginning)
  if (player.mode === 'art' || player.airborne) return;
  if (a.martia) return martia.interact(a); // (a spot of Martia's: its district answers)
  if (a.id === 'door') {
    world.door.toggle();
    sfx.creak();
  } else if (a.id === 'bed') {
    sleepAtCot();
  } else if (a.id === 'chest') {
    world.chest.setOpen(true);
    sfx.creak();
    orbitCam.unlock();
    openPanel('chest');
  } else if (a.id === 'rack') {
    sfx.creak();
    orbitCam.unlock();
    openPanel('rack');
  } else if (a.id === 'miller') {
    millerGreeting();
  } else if (a.id === 'child') {
    const w = wifeWords.childWord();
    if (w?.line) {
      castVoice([w.who], { key: 'child', sex: getState().family?.child?.sex === 'daughter' ? 'f' : 'm', age: 'child' });
      callOut(w.who, w.line, { aside: w.aside, seconds: 3 });
    }
    else if (w) toast(w.aside, '');
  } else if (neighbour(a.id)) {
    const n = neighbour(a.id);
    if (n.gone?.()) sayToast(n.words.gone());
    else if (a.kind === 'knock' && n.light) knockAt(n);
    else visit(n, a.kind === 'knock' ? 'knock' : 'talk');
  } else if (a.id === 'field') {
    workTheField();
  } else if (a.id === 'plough') {
    takeThePlough();
  } else if (a.id === 'plough-leave') {
    player.dropHaul();
  } else if (a.id === 'dealer') {
    talkWithDealer();
  } else if (a.id === 'north-road') {
    chooseRoad('north-road');
  } else if (a.id === 'horse') {
    mountHorse();
  } else if (a.id === 'dismount') {
    player.dismount();
  } else if (ascent.owns(a)) {
    ascent.interact(a); // a master, his workbench, the knocking stone, a place's own door or lever, a watch fire, the pit, the toll post
  } else if (PANEL_IDS.includes(a.id)) {
    orbitCam.unlock();
    openPanel(a.id);
  }
  // (anything else is no panel's: refused, rather than an empty parchment over the game)
});

// C lets go of the plough wherever he stands (at a ridge it stops the work
// first, as any key does; the next C sets it down)
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyC' || e.repeat || !player.haul || !player.isEnabled() || isPanelOpen()) return;
  if (player.mode === 'normal') player.dropHaul();
});

// V in a classroom with no class in session: holding V asks the professor only once the class has begun
// (school/classroom.js) — before that he is told how, not met with nothing (the owner, 2026-12-12: "the
// press V to speak to the teacher doesnt work")
let vToldAt = -Infinity;
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyV' || e.repeat || place !== 'campus' || inClass() || isPanelOpen() || !player.isEnabled() || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t?.isContentEditable) return;
  if (!Object.values(away?.classrooms ?? {}).some((c) => c?.box && inRoom(c, player.pos))) return;
  if (performance.now() - vToldAt < 15000) return;
  vToldAt = performance.now();
  toast('Sit at any desk and the class begins — then hold V to ask the professor out loud, or press Q to type.', '');
});

// The Proving Ground (?test=1): the test world's command line, and what its
// commands may lay hands on. Nothing here exists in the true world.
if (PROVING) {
  initConsole({
    player,
    world,
    rouse,
    askSleep: () => { sleepAskedFor = null; return stepSleepAsk(true); }, // the journal opened on last night's question (the "sleep ask" command; or as soon as the line is shut)
    lock: { check: () => checkDeedTime(), state: () => deedLock, mode: (m) => (m ? (lockMode = m) : lockMode) },
    applyPurchases,
    abed,
    // the neighbour made a stranger again: she may call to him afresh
    stranger() {
      for (const n of NEIGHBOURS) n.hailed = n.beckoned = false;
    },
    // set him down somewhere else, on his feet and no healthier than he was (y: the floor to be felt for, where there are floors)
    moveTo(x, z, y) {
      const hp = player.hp;
      player.respawn(x, z, y);
      player.hp = hp;
      player.onHpChange(hp, player.maxHp);
    },
    // while the line is typed the keys let go of him (they come back with it
    // shut), and the mouse is freed — or the first Esc would be spent on that
    typing(on) {
      player.setEnabled(!on && !isPanelOpen() && !keysWithheld());
      if (on) orbitCam.unlock();
    },
    busy: () => isPanelOpen() || sleeping || introPlaying() || visiting || travelling || chooserShown() || classHoldsKeys(), // no command line under a panel, mid-nap, over the opening, across a talk, on the road, or while the class holds the keys (a test, a note)
    // the classroom's: "school test <class>" (seated at a desk of its room) and "school lab"
    classroom: {
      test(id) {
        if (place !== 'campus' || !schoolUi) return 'Go up to Highstrand first.';
        const room = CATALOGUE.classById(id)?.room;
        if (!away?.classrooms?.[room]) return `${CATALOGUE.classById(id)?.code ?? id}’s room is not built on this campus yet.`;
        if (inClass()) return 'A class is in session — leave it first (Esc), then ask again.';
        if (!(player.mode === 'desk' && seatedRoom === room)) return `Sit at a desk of ${CATALOGUE.ROOMS?.[room]?.name ?? 'its room'} first.`;
        runClass(room, { test: id });
        return true;
      },
      lab: () => (inClass() ? schoolUi?.jumpToLab?.() ?? null : null),
    },
    // the roads and Highstrand
    place: () => regionHere(), // 'village' | 'martia' (the same world, at its far end) | 'campus'
    steed: () => steed, // his horse in the world, if he has one (tp horse)
    places: () => away?.places ?? {}, // the place's named spots ({ x, y, z, facing }), for "at"
    face: (x, z) => player.faceToward(x, z),
    go: (to) => goAtOnce(to),
    // the peaks: which he is on (null off the mountain), the blimp's real ride, and what is built
    peak: () => (place === 'campus' ? peak ?? 'commons' : null),
    blimp: (to) => boardBlimp(to),
    peaks: () => ({ here: place === 'campus' ? peak ?? 'commons' : null, built: builtOrder.map((id) => ({ id, triangles: built[id]?.stats?.triangles ?? null })) }),
    shows: () => away?.theater?.shows ?? null, // the Great Theater's programme, on the Commons (show <id>)
    // the library's Quiet Rooms (the Commons, kept built once built): its whiteboards painted again from the save ("board clear")
    boards: () => (built.commons ? (paintBoards(built.commons), true) : false),
    horseChanged: () => {
      away?.setHorse?.(ownsHorse());
      horseChangedHere();
    },
    ascent, // the Five Paths and the Ascension (src/proving/ascentCommands.js)
    martia, // Martia's door (the districts' own commands reach them through it: game.martia.districts)
  });
}

// headless smoke-test hook, harmless in normal play
if (new URLSearchParams(location.search).has('smoke')) {
  window.__game = { scene, camera, renderer, sky: world.sky, skyAt, clockHour, compass, colliders: world.colliders, village: world.village, mapMarks: world.mapMarks, planPath, layout: { LAYOUT, pathX, fieldGap, trackGap, doorstep }, orbitCam, player, openPanel, closePanel, openPanelId, getState, spendStamina, drainStamina, spent: () => ({ resting, homeward, pending: spentPending, last: lastHomeward }), intro: { beat: introBeat, hurry: hurryIntro, playing: introPlaying, waymark: () => waymark, fireCold: () => fireCold }, exportSave, importSave, rats, dummy, damageShown, flaxwife: her, clerkwife: agnes, farmer, bonds: { isabel, beatrice, wife, kid, courtOf, courtKindWord, courtWalkReady, courtAskReady, wifeDeeds, tomorrowStr, daysKeptSince, save: saveState, familyOf, childOf, childStage, setBondStage, setFamilyStage, homeWife, sheet: bondSheet, visit: (id) => visit(neighbour(id), 'talk'), words: maidenWords, wifeWords, lines: maidenWords.ALL_LINES }, householders: world.householders, households: { HOUSEHOLDS, householderDay, WORDS: HOUSEHOLD_WORDS, ANSWERS: HOUSEHOLD_ANSWERS, facts: householdFacts, words: (id) => neighbour(id).words, knockAt: (id) => knockAt(neighbour(id)) }, folk: { flaxwifeOut, clerkwifeOut, clerkwifeAsleep, farmerWants, FARMER, visitHer, visitFolk, visitFarmer: (how) => visit(neighbour('farmer'), how), visiting: () => visiting, talking, talkShown, leaveTalk, heroName, folkMet, hailed: () => neighbour('flaxwife').hailed, callLeft: () => neighbour('flaxwife').callLeft, notice: flaxwifeWords.notice }, campfire: world.campfire, door: world.door, chest: world.chest, exchequer: world.exchequer, clerk: world.exchequer.clerk, clerkDay, clerkAbed, miller: world.miller, millerAbed, field, farmJob, farmRowLooks, farmRowParts, workFarmRow, workFarmStretch, farm: { standing: farmStanding, lessonDue: farmLessonDue, call: farmCall, fired: farmFired, schooling: () => farmSchooling, makeCall: () => makeTheCall(() => {}), words: farmerWords }, homeUpgrades: world.homeUpgrades, sleepAtCot, sleep: { asks: sleepAsks, plan: sleepPlan, setPlan: setSleepPlan, answer: answerSleep, check: () => stepSleepAsk(true) }, openJournalPage, judgeReckoning, closeMonths, monthTally, loggedToday, logMoney, unlogMoney, recount, layIn, setPledge, setSummit, judgeDeed, sageEstimate: estimateCents, voices: { charge: voiceCharge, intoLines, spentToday }, wakeSpot: world.wakeSpot, CONFIG, vow: { getVow, swearVow, markVowDay, settleSlip, lightCandle, noteUrge, putOutCandle, tendCandle, candleLeft, gaveInAfter, addVowPlan, putVowCoinBy, vowCoinUnbanked, read: vowRead, candle: world.candle, agnesVisit: agnesTalk.visit, step: () => { candleCheck = 0; stepCandle(0); } }, lock: { check: checkDeedTime, state: () => deedLock, mode: (m) => (m ? (lockMode = m) : lockMode), lockingDeed, remindersDue }, speech: { runTalk, callOut, voiceOf: speechVoiceOf, usable: voicesUsable } };
}

// …and the roads and the university, for the `university` scenario
if (window.__game) {
  window.__game.ascent = ascent;
  window.__game.martia = martia; // Martia's door — and, once the city stands, the glue itself puts itself here (src/martia/martia.js)
  window.__game.insides = insides; // the masters' floors, rooms and guard boxes
  window.__game.roomLight = roomLight;
  window.__game.realm = { ROAD, roadGap, walkGap, regionAt, toWorld, FOREGATE: world.foregate.marks, dealer: world.foregate.dealer, foregate: world.foregate, northRoad: northRoadMark() }; // FOREGATE: the Foregate's MARKS (spawn, gateRoad, stable…), not realm.js's MARTIA; northRoad: where the road north to Highstrand is taken (R6)
  window.__game.horse = { steed: () => steed, mount: mountHorse, stand: standSteed, home: TETHER_HOME, rail: tetherRail, bringOut: bringHorseOut, changed: horseChangedHere };
  window.__game.places = {
    region: regionHere, place: () => place, away: () => away, built, travelTo, travelling: () => travelling, nearest: () => promptFor, waymark: () => waymark, seatedRoom: () => seatedRoom, seatedAt: () => seatedAt, edgeRoad,
    // the library: its printers, and the Quiet Rooms (the tutors, the doors, the study rooms; the boards painted
    // from the save; the tutor who speaks, and the keys held from a tutor's E till the sheet is shut)
    library: { printPaper, collectPaper, tutors: () => away?.library?.tutors ?? [], doors: () => away?.library?.doors ?? [], studyRooms: () => away?.library?.studyRooms ?? [], paintBoards: () => paintBoards(), tutorSpeaking: () => tutorSpeaking, tutorHeld: () => tutorHeld },
    // the peaks (RUNTIME §3): the one he is on, those built (oldest use first), set down on one at an arrival
    // ('gate' | 'dock' | 'bridge:<from>'), the blimp (to: a peak, or he chooses), a bridge crossed, the roads row
    peak: () => (place === 'campus' ? peak ?? 'commons' : null),
    builtPeaks: () => [...builtOrder],
    enter: (id, arrival = null) => goAtOnce(id, arrival),
    blimp: (to) => boardBlimp(to),
    chooserShown,
    crossBridge,
    gatesHeld: () => [...gatesHeld],
    failNext: (id) => (failNextPeak = id),
    roads: roadsFromHere,
    hallWay: () => hallWay,
    roomMark: () => roomMark(),
  };
  window.__game.school = { openSlate, lesson: (id) => schoolUi?.lessonById(id) ?? null, loadLesson: (id) => loadSchool().then((ui) => ui.loadLesson(id)), inClass, speakingNow, counselorTalk: talkWithCounselor, dealerTalk: talkWithDealer, act: (a) => actAway(a), runClass, logLessonDeed, openNotebook: () => schoolUi?.openNotebook(), openCatalogue: (o) => schoolUi?.openCatalogue(o ?? {}), notebookMarkdown: () => schoolUi?.notebookMarkdown() ?? null, ownsHorse, buyHorse, whereAmI, classInSession: () => schoolUi?.classInSession?.() ?? null, classLab, classRoaming, testing, pauseClass: () => schoolUi?.pauseClass?.(), jumpToLab: () => schoolUi?.jumpToLab?.(), walkToStation, seatInRoom, goAtOnce,
    // the Quiet Rooms' sheets, opened by hand (no keys withheld: E at the spots is the game's own way to them)
    openHomework: (o) => schoolUi?.openHomework(o), openPractice: (o) => schoolUi?.openPractice(o), openDesk: (o) => schoolUi?.openDesk(o), openTutor: (o) => schoolUi?.openTutor(o), talkWithTutor: (o) => schoolUi?.talkWithTutor(o), openWhiteboard: (o) => schoolUi?.openWhiteboard(o) };
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let frames = 0;
let promptFor = null; // the action the visible prompt is anchored to

const STEP = 0.05; // the longest slice any system is asked to simulate at once
const MAX_CATCHUP = 0.5; // a tab stalled longer than this simply loses the time

// One slice of the world's clock: the sim (paused under a panel), then the
// ambient scenery and the camera, which never pause.
function step(dt) {
  if (place !== 'village') {
    stepAway(dt);
    return;
  }
  // In the meeting rooms the street and its people are out of reach. Keep the
  // same body, controls, stamina, clock and conversation camera.
  if (martia.room) {
    if (!isUiOpen()) {
      stepSpent(dt);
      if (!martia.room) return;
      player.update(dt, orbitCam.getYaw(), martia.room.colliders);
      martia.update(dt);
      promptFor = player.isEnabled() ? nearestAction() : null;
      showPrompt(promptFor ? promptText(promptFor) : null);
    }
    orbitCam.update(dt, talkFocus ?? player.pos);
    player.mesh.group.visible = !orbitCam.crowded();
    return;
  }
  if (!isUiOpen()) {
    stepSpent(dt);
    player.update(dt, orbitCam.getYaw(), world.colliders);
    stepEdge(dt);
    stepGate();
    stepRegion(dt);
    // On the road (the journey's card is over the world and the keys are withheld, but no panel is
    // open) nothing fights him: the rats and the Ascension's foes hold where they stand until he is
    // set down — or a wolf would kill, behind the card, a man who cannot lift a hand.
    if (!travelling) {
      rats.update(dt, player, (dmg, x, z) => player.takeDamage(dmg, x, z));
      ascent.update(dt); // the arts in the air, Sir Warin's yard, the foes and their work
      martia.update(dt); // what happens in the city (nothing, until it stands)
    }
    dummy.update(dt);
    aimFieldSpot();
    stepHail(dt);
    stepMeeting();
    promptFor = player.isEnabled() && player.mode !== 'work' ? nearestAction() : null; // none while asleep, dead or busy at a ridge
    showPrompt(promptFor ? promptText(promptFor) : null);
  }

  stepColdFire(); // not paused by a panel: opening the board is what it waits for
  stepCandle(dt); // nor the vow candle: it burns by the clock
  world.campfire.update(dt);
  world.door.update(dt);
  world.chest.update(dt);
  roomLight.set(insides.roomAt(player.pos.x, player.pos.y, player.pos.z)); // up in a master's room, out of every other
  roomLight.update(dt);
  world.exchequer.update(dt, player.pos);
  world.miller.update(dt, player.pos);
  stepAgnesAsleep();
  her.update(dt, player.pos);
  farmer.update(dt, player.pos);
  agnes.update(dt, player.pos);
  isabel.update(dt, player.pos);
  beatrice.update(dt, player.pos);
  wife.update(dt, player.pos);
  stepChild(dt);
  for (const h of world.householders) h.update(dt, player.pos);
  stepSteed(dt);
  stepWaits(dt);
  orbitCam.update(dt, talkFocus ?? player.pos); // (in talk with her, the eye turns about the two of them)
  // his back to a neighbour's wall, the eye has nowhere to stand but in the back of his head: he is not drawn then
  player.mesh.group.visible = !orbitCam.crowded() && !player.shaped; // (shaped: another body is drawn in his place)
  world.update(dt, player.pos, camera, { riding: player.mode === 'ride' }); // (riding: the city's crowd gives a horse more room — RULINGS R33, R34)
  // the songbird from Martia's Artificers' Square sings him in at his own door, while he owns it (R37)
  const inHovel = insideHovel();
  if (inHovel && !wasInHovel && getState().martia?.contest?.songbird) sfx.stageTune('lark', 0.45);
  wasInHovel = inHovel;
}

// the child (Bonds & Bloodline): built and grown by its days old, after him out of doors near home
const inHovel = () => {
  const r = world.hovelInterior;
  return player.pos.x > r.minX && player.pos.x < r.maxX && player.pos.z > r.minZ && player.pos.z < r.maxZ;
};
function stepChild(dt) {
  const k = childOf();
  const stage = k && wifeId() ? childStage() : null;
  kid.update(dt, { x: player.pos.x, y: player.pos.y, z: player.pos.z, facing: player.facing }, { set: { sex: k?.sex ?? null, stage }, playerInside: inHovel() });
  if (k) kid.spot.label = stage === 'babe' ? 'look in the cradle' : `talk to ${k.name || (k.sex === 'son' ? 'your son' : 'your daughter')}`;
}

// The vow candle burns by the wall clock, panel open or not, game in hand or
// not (the save keeps when it was lit): the HUD shows the minutes left, the
// candle on the shelf burns down, and when its time is out it goes out.
let candleCheck = 0;
function stepCandle(dt) {
  candleCheck -= dt;
  if (candleCheck > 0) return;
  candleCheck = 0.5;
  if (tendCandle()) toast('The candle has burned down. The pull passed — or is weaker now.', '');
  const left = candleLeft();
  setCandleLeft(left);
  world.setCandle(left === null ? null : left / (CONFIG.vow.candleMinutes * 60));
}

// ---------- a deed's time ----------
// (2026-12-03, the owner: "add a reminder when a deed's hour comes and make it so
// you cant play the game during that hour unless you are at school in the game.")
// The wall clock is looked at every few seconds — by a timer, not the frame loop,
// so a reminder still comes from a hidden tab — and:
//   · CONFIG.lock.ahead minutes before a daily deed starts, a reminder (a toast and
//     a chime, and the device's own notification if allowed), and the line for the
//     lock screen asked of the AI ahead of time;
//   · as it starts, a second reminder, and the lock: the game covered by the deed
//     (ui/lock.js) until it is marked done or its time is over — except at
//     Highstrand University, where the game may be played (school is the point),
//     over the opening, on the road, and for the half minute of the Coronation.
// ?lock=0 never locks; under the smoke suite (?smoke=) it is off unless ?lock=1
// (its deeds are set by the hour on the real date, whatever the real clock says).
// The test world's `lock` command sets it for a sitting.
const lockWord = new URLSearchParams(location.search).get('lock');
let lockMode = lockWord === '0' || (new URLSearchParams(location.search).has('smoke') && lockWord !== '1') ? 'off' : 'auto';
const lockExempt = () => place === 'campus' || introPlaying() || travelling || ascent.busy() || martia.busy(); // (nor over the Coronation: it comes down when the crown is on)
const clipDeed = (t) => (t.length > 48 ? `${t.slice(0, 47).trimEnd()}…` : t);

// the line written for a deed: kept on it once the AI has written it
function fetchLockLine(deed) {
  return motivate(deed).then((words) => {
    if (words.ai) keepDeedQuote(deed, words.text);
    if (deedLock?.deed === deed) setLockLine(words);
    return words;
  });
}

function remindOf({ deed, kind, at, mins }) {
  const where = deed.where ? ` · ${deed.where}` : '';
  const span = spanLabel(at, mins);
  if (kind === 'soon') {
    const now = new Date();
    const inMin = Math.max(1, Math.round(at - (now.getHours() * 60 + now.getMinutes())));
    toast(`In ${inMin} minute${inMin === 1 ? '' : 's'}: “${clipDeed(deed.text)}”${where}. Get ready to go.`, 'gold');
    notify(`In ${inMin} min: ${deed.text}`, `${span}${where} — Crownbound`, `deed-${todayKey()}-${at}`);
    if (!deed.quote) fetchLockLine(deed); // ready for the lock screen
  } else {
    toast(
      lockExempt() && place === 'campus'
        ? `It’s time for “${clipDeed(deed.text)}”. You’re at Highstrand, so the game stays open — study on, or go and do it.`
        : `It’s time for “${clipDeed(deed.text)}”${where}. Go do it.`,
      'gold'
    );
    notify(`It’s time: ${deed.text}`, `${span}${where} — the game waits until it’s done`, `deed-${todayKey()}-${at}`);
  }
  sfx.remind();
}
const todayKey = () => new Date().toDateString();

function engageLock(due) {
  const first = !deedLock;
  deedLock = due;
  if (isPanelOpen()) closePanel();
  if (first) {
    if (talking()) leaveTalk();
    hush();
    martia.abortAll('lock');
    player.setEnabled(false);
    orbitCam.unlock(); // the mouse is wanted for the sheet's buttons
  }
  const deed = due.deed;
  showLock({ deed, at: due.at, mins: due.mins, abed: abed() }, deed.quote ? { text: deed.quote, ai: true } : { text: writtenLine(deed), ai: false });
  if (!deed.quote) fetchLockLine(deed);
}

// the sheet lifted: the deed done, its time over, or he went to school
function liftLock(why) {
  const was = deedLock;
  deedLock = null;
  hideLock();
  if (!was) return;
  if (why === 'over') toast(`The time for “${clipDeed(was.deed.text)}” is over. If you did it, mark it done in your journal.`, '');
  player.setEnabled(!isPanelOpen() && !keysWithheld());
}

function checkDeedTime() {
  // (the game left open past midnight — a class, a show: the new day is turned here, as a load turns it,
  // so what was set ahead for today is on the board and its reminders and its lock come)
  for (const m of turnTheDay() ?? []) toast(m.text, m.style);
  if (lockMode === 'off') {
    if (deedLock) liftLock('off');
    return;
  }
  const now = new Date();
  for (const r of remindersDue(now)) {
    markReminded(r.deed, r.kind);
    remindOf(r);
  }
  const due = lockingDeed(now);
  if (due && !lockExempt()) {
    if (deedLock?.deed !== due.deed) engageLock(due);
    else tickLock();
  } else if (deedLock) {
    liftLock(deedLock.deed.completed ? 'done' : due ? 'school' : 'over');
  }
}

initLock({
  journal: () => openPanel('journal'),
  done(shown, picked) {
    if (!shown) return;
    const i = dailyDeeds().indexOf(shown.deed);
    const res = completeDaily(picked.length ? picked : null, i);
    if (!res) return;
    const xp = res.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(' · ');
    toast(`Well done. ${xp} · +${res.coins} coins`, 'gold');
    sfx.questDone();
    for (const g of res.gains) for (const lvl of g.levelUps) {
      toast(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
      sfx.levelUp();
    }
    checkDeedTime(); // lifts it (or puts up the next deed whose time it is)
  },
  school() {
    if (abed() || sleeping) return;
    travelTo('campus', ownsHorse() ? 'ride' : 'walk');
    checkDeedTime(); // on the road now: the sheet lifts for the journey
  },
  notify() {
    askNotify().then(redrawLock);
  },
});
setInterval(checkDeedTime, CONFIG.lock.every * 1000);
document.addEventListener('visibilitychange', () => !document.hidden && checkDeedTime());
onChange((reason) => {
  if (reason === 'quests' && deedLock) checkDeedTime(); // done (or moved) at the board: lift at once
});

// Shed pixels before frames: a machine that holds under ~45fps for two
// straight seconds is asked to draw at a lower pixel ratio (never below 1).
// Stalls, a hidden tab and the first seconds of shader warm-up don't count.
let pixelRatio = Math.min(window.devicePixelRatio, 2);
let slowFor = 0;
function governPixels(frameDt) {
  if (document.hidden || frameDt > 0.25 || clock.elapsedTime < 4) {
    slowFor = 0;
    return;
  }
  slowFor = frameDt > 1 / 45 ? slowFor + frameDt : Math.max(0, slowFor - frameDt * 2);
  if (slowFor > 2 && pixelRatio > 1) {
    pixelRatio = Math.max(1, pixelRatio - 0.25);
    renderer.setPixelRatio(pixelRatio);
    slowFor = 0;
  }
}

function tick() {
  frames++;
  if (frames === 12 || frames === 90) {
    window.__smoke = {
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
    };
  }
  const frameDt = clock.getDelta();
  governPixels(frameDt);

  // A slow frame is simulated as several short slices, not one clamped one —
  // the world keeps real time instead of sinking into slow motion.
  let left = Math.min(frameDt, MAX_CATCHUP);
  do {
    const dt = Math.min(left, STEP);
    step(dt);
    left -= dt;
  } while (left > 1e-4);

  // placed after the camera settles so the tag never trails a frame behind
  if (promptFor) placePrompt(promptScreenPos(promptFor));
  const mark = isPanelOpen() || martia.room ? null : waymarkPlace();
  showWaymark(mark?.text ?? null);
  if (mark) placeWaymark(mark.pos, mark.edge);
  updateDamage(Math.min(frameDt, MAX_CATCHUP), camera);
  if (!away) ascent.frame(camera); // the bars over the foes
  if (!away) martia.frame(camera); // Martia's tags over heads

  // The full-screen Character sheet has its own 3D view. Keep the clock
  // running, but don't draw the entire world behind its portrait and clips.
  if (openPanelId() !== 'settings' || settingsTab() !== 'character') {
    const place = away?.scene ?? martia.room?.scene ?? scene;
    if (classicLighting()) renderer.render(place, camera);
    else renderLandscape(renderer, place, camera, player.pos);
  }
  requestAnimationFrame(tick);
}

tick();
