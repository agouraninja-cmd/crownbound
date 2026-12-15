# Builds CROWNBOUND-Guide.docx, the out-of-game player's guide.
#
#   npm run guide        (needs Python with python-docx: pip install python-docx)
#
# The prose lives here; every number in it is read from the game's config
# (scripts/guide-config.mjs prints it as JSON), so after re-tuning config.js a
# rebuild brings the guide back in step — like the in-game How to Play (in the
# settings, Esc), which reads the same numbers live. scripts/guide-template.docx supplies the look: its
# paragraphs and tables are reused as patterns so every style is kept. Its own
# text is the v1 guide and is all rewritten or kept below, paragraph by number.
import copy, json, re, subprocess, sys
from pathlib import Path
from docx import Document
from docx.text.paragraph import Paragraph
from docx.table import Table

root = Path(__file__).resolve().parent.parent
C = json.loads(subprocess.run(['node', str(root / 'scripts' / 'guide-config.mjs')], capture_output=True, text=True, check=True).stdout)
# the city of Martia's numbers and names — its districts' data, the gear rules, the city's plan — read the same way, in
# node, from src/ui/rulesCity.js cityFacts(): the very facts the in-game How to Play draws its city section from
CITY = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import { cityFacts } from './src/ui/rulesCity.js'; console.log(JSON.stringify(cityFacts()));"], cwd=str(root), capture_output=True, text=True, check=True).stdout)
out = sys.argv[1] if len(sys.argv) > 1 else str(root / 'CROWNBOUND-Guide.docx')
d = Document(str(root / 'scripts' / 'guide-template.docx'))

# ---- the game's numbers, by short names ----
R, ST, SL, PL, FM = C['rewards'], C['stamina'], C['sleep'], C['player'], C['farm']
KING = C['ranks'][-1]['totalLevels']
ITEM = {i['id']: i for i in C['shop']['items']}
FOLK = C['folk']['flaxwife']
THATCHER = C['folk']['thatcher']
WIFE = C['folk']['clerkwife']
VILLAGERS = C['villagers']  # the folk of the other houses: [{ id, name, title }]
# the Four Paths and the Ascension (v5)
PATHS, ARC = C['paths'], C['arc']
PATH = {p['id']: p for p in C['pathList']}
ART = {a['id']: a for p in C['pathList'] for a in p['arts']}  # every numbered art, by its id
SIR = f"Sir {C['knight']['name']}"
pct = lambda k: f'{round(k * 100)}%'
VIRTUE = {'ath': 'Athleticism', 'int': 'Intelligence', 'wis': 'Wisdom', 'inf': 'Influence'}
def words_list(items):  # ['a', 'b', 'c'] -> "a, b and c"
    items = list(items)
    return items[0] if len(items) == 1 else ', '.join(items[:-1]) + ' and ' + items[-1]
arts_of = lambda id: words_list(a['name'] for a in PATH[id]['arts'])
outfit = lambda id: ' / '.join(pct(k) for k in PATHS['armor'][id])
ART_LEVELS = words_list(str(a['level']) for a in PATH['sword']['arts'])
for p_ in C['pathList']:  # the prose says every path's arts come at the same six levels
    assert [a['level'] for a in p_['arts']] == [a['level'] for a in PATH['sword']['arts']], f"{p_['name']}: its arts are taught at levels of their own"
def hour_words(h):  # 8 -> "8 AM", 17 -> "5 PM", 8.5 -> "8:30 AM" (as cartday.js hourWords)
    whole = int(h)
    mins = round((h - whole) * 60)
    return f"{(whole + 11) % 12 + 1}{f':{mins:02d}' if mins else ''} {'AM' if whole < 12 else 'PM'}"
OPENS, CLOSES = hour_words(C['shop']['opens']), hour_words(C['shop']['closes'])
WORDS = {1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five'}
# the prose below speaks of "two dozen" neighbors' houses: stop here if the village has changed
assert C['houses'] == 24, f"the guide says two dozen houses; the layout has {C['houses']}"
num = lambda n: f'{n:,}'
plain = lambda n: f'{n:g}'  # 2.0 -> 2, 0.25 -> 0.25
coins = lambda n: f'{n:,} coins'
P = list(d.paragraphs)
T = list(d.tables)

def set_text(p, text):
    """Write text into p; **x** is bold. The first plain run is the pattern."""
    runs = list(p.runs)
    plain = next((r for r in runs if not r.bold), runs[0])
    pattern = copy.deepcopy(plain._r)
    for r in runs:
        r._r.getparent().remove(r._r)
    for i, part in enumerate(re.split(r'\*\*', text)):
        if not part:
            continue
        r = copy.deepcopy(pattern)
        p._p.append(r)
        from docx.text.run import Run
        run = Run(r, p)
        run.text = part
        run.bold = True if i % 2 else None
    return p

def para_after(anchor, template, text):
    """A new paragraph styled like template, placed after anchor (a paragraph or table)."""
    el = copy.deepcopy(template._p)
    (anchor._p if isinstance(anchor, Paragraph) else anchor._tbl).addnext(el)
    return set_text(Paragraph(el, template._parent), text)

def table_after(anchor, template, rows):
    """A new table shaped like template (header row + body rows), after anchor."""
    el = copy.deepcopy(template._tbl)
    (anchor._p if isinstance(anchor, Paragraph) else anchor._tbl).addnext(el)
    t = Table(el, template._parent)
    fill(t, rows)
    return t

def fill(t, rows):
    """Rewrite a table: rows[0] is the header; body rows are cloned from the first body row."""
    body = t.rows[1]._tr
    for r in list(t.rows)[2:]:
        r._tr.getparent().remove(r._tr)
    for _ in rows[2:]:
        body.addnext(copy.deepcopy(body))
    for row, texts in zip(t.rows, rows):
        for cell, text in zip(row.cells, texts):
            for extra in cell.paragraphs[1:]:
                extra._p.getparent().remove(extra._p)
            if cell.paragraphs[0].runs:
                set_text(cell.paragraphs[0], text)
            elif text:
                cell.paragraphs[0].add_run(text)

H2, H3, BODY, BULLET = P[2], P[8], P[29], P[33]
(controls, tour, quests, ranks, fire, purses, road) = T

# ---- what Crownbound is ----
set_text(P[3], f"Crownbound is a third-person, low-poly medieval life RPG that doubles as your personal goal tracker. It is set in **England, around 1250** — the High Middle Ages, a world of timber and thatch, watermills, silver pennies and hand-copied books — though the game itself never names the year or the country. You play a peasant of **{C['realm']['village']}**, a village of some two dozen thatched houses in a clearing of the Brackenwood in the **Kingdom of {C['realm']['kingdom']}** (both invented), with one great ambition: to be crowned. The character does not grow by grinding in the game — he grows when **you** do real things in the real world. Lift weights, play tennis, build the business, learn something, save money: log the deed at the Quest Board and the XP, coins, and streak follow. Sessions are meant to be short — ten to fifteen minutes a day.")
set_text(P[5], f"**The crown is earned, not scheduled.** There is no date and no countdown: the Coronation happens the moment your four virtues total {KING} levels and your rank reaches King. The Quest Board and the Tome show the road — “N of {KING} virtue levels won” — and, ever after, the day you were crowned.")

# ---- getting started ----
set_text(P[7], "Open **https://agouraninja-cmd.github.io/crownbound/** in a browser — or, in the project folder, start the dev server (**npm run dev**) and open **http://localhost:5173**. **The very first time**, the game begins with a short opening: a dream of the crown, your peasant waking on his cot, a parchment that asks **who you are** — his **height** (from 2 to 7 feet) and his **age** (13 to 99), the figure changing in front of you as you move the sliders: a short man’s head is larger for his frame, a tall man towers, and the years bring a beard, then gray, then white hair, a receding brow and a bent back (looks only — no speed, reach or strength changes with either; the Tome changes them later) — and an oath — a parchment that asks the year’s great work (your Epic Quest) and one real deed for today (your Daily Quest), so the Quest Board is not found empty. Enter hurries it along, Esc skips it, and either question can be left for later. Then a gold waymark shows the way — to your door, and on to the Quest Board — until your first deed is logged and the cold fire is lit. Press any movement key or click the scene to take control of the camera; **Esc** releases it and opens the **settings**. Where a browser will not lock the mouse, hold the left button and drag to look around. **No mouse?** A laptop plays on the keys alone: the arrow keys turn and tilt the camera and **F** swings. Your progress saves automatically in the browser after every action — but each address keeps its **own** save, so carry your chronicle between them with the Scribe (see Saving Your Chronicle).")
fill(controls, [
    ["Input", "Action"],
    ["W A S D", f"Move — walking costs a little stamina ({plain(ST['walkDrain'])} a second)"],
    ["Shift (hold)", f"Sprint — costs {plain(ST['sprintDrain'])} stamina a second"],
    ["Space", "Jump (free)"],
    ["C (hold)", "Crouch — a careful, low shuffle"],
    ["Double-tap W/A/S/D", f"Dodge-roll in that direction (costs {ST['dodgeCost']} stamina)"],
    ["Left click or F", f"Attack (costs {ST['attackCost']} stamina). Swing again quickly and the blows chain: chop, backhand, sweep. A wizard with wand, book or staff in hand casts a {PATH['wizard']['basic']} instead; a swordsman who has learned the {PATH['sword']['airWith']} comes down from the air in a {PATH['sword']['air']}"],
    ["1 to 6", f"The arts of your path, once {SIR} has taught them (see The Four Paths) — each costs stamina, then rests a while"],
    ["X", "A wizard’s spellcaster: wand, spell book, staff, then your weapon again"],
    ["Mouse / wheel", "Orbit and zoom the camera. On a touchpad, glide a finger to turn, two fingers or a pinch to zoom. The feel — gentle, steady or swift — is chosen in the settings (Esc)"],
    ["Arrow keys", "No mouse needed: ← → turn the camera, ↑ ↓ tilt it. Walking with W while turning with ← or → walks a curve. The camera’s feel in the settings sets how fast they turn"],
    ["− and =", "Zoom the camera out and in"],
    ["E", "Interact — one key for everything; the nearest thing in range wins"],
    ["In a talk", "E or Enter says the line and moves on; 1, 2, 3 (or ↑ ↓ and Enter) choose a reply; Esc takes your leave"],
    ["M", "Unroll the Map of the Kingdom (M or Esc rolls it up)"],
    ["Esc", "Open the settings and the Character page, two tabs of one panel (the game waits while it is open) — or close whatever panel is open"],
])

# ---- the tour ----
fill(tour, [
    ["Landmark", "What it is"],
    ["The Quest Board", "Where deeds are posted and marked complete — the heart of the game. Press E to open it."],
    ["The Tome", "A stone pedestal bearing your Character Sheet: your name, your look (height and age, changed with two sliders), the rank ladder, virtues, the Pattern of your last thirty days, coins, the Weekly Chronicle and the list of every deed recorded."],
    ["Settings (Esc)", "Not a place but a page, opened with Esc from anywhere: “Return to the game”, the camera’s feel (mouse, touchpad and arrow keys), the keys, **How to Play** — the rules of the realm in one sheet, every number read live from the game — what the Sage costs, the Scribe (save backup) and the door to the Proving Ground. The game waits while it is open."],
    ["Character (Esc, the second tab)", "Beside Settings on the same panel: your character, turning, in the outfit of his path and rank (drag to turn him yourself), with his health and stamina, the weapon in his hand, the four virtues, what his outfit turns aside and how hard his arts strike, every art of his path and how it stands — learned, ready to be taught, or the level it waits for — and the Ascension’s work. Nothing is changed here: it is the page where you see what your real work has made of him."],
    ["Your hovel", "Home — the smallest house in the village, beside the campfire, and the only one whose door opens to you. E opens the hinged door (closed, it is solid). Inside: your straw cot (stand at its open corner, E to sleep), the chest beside it (your loaves), the weapon rack by the door, the Sleep Ledger board, and the vow candle at the end of the pot shelf (see The Vow). You wake here after death or a night’s rest."],
    ["The neighbors’ houses", "Two dozen thatched houses about the green and down the lanes — the reeve’s, the potter’s, the alewife’s and the rest — no two alike, each in its own yard: a pinfold, an orchard, bee skeps, a well. Solid, lit from within after dark — and lived in, every one of them (see the rows below). You cannot go into them: only their own folk go in and out at their doors. The map (M) tells whose each one is."],
    ["The flax garth", f"The house with dyed yarn hanging under its eaves, a little way from your hovel. **{FOLK['name']}** lives here — the first neighbor with a name, and your first friend. By day she is often on the bench by her door, sewing; when she is indoors, knock (E at her door) and she comes — after dark with a rushlight in her hand. The first time you come near she calls out to you, and in that first talk she asks your name: that is where your character is named (it shows over your rank, and the Tome lets you change it). After that she is a friend to visit — ask what she is making, or for a word of advice about how your day stands. She also notices your board: once a day, on a visit, she may mention a deed that slipped (by name, kindly — and holding you to its when & where), or say she's glad one that slipped is finally done. A talk with her earns nothing: no XP, no coins."],
    ["The thatcher's cottage", f"By the field lane, near the miller's strip. **{THATCHER['name']}** the thatcher is new-laying the front of his own roof, one course a day from the first day you play after he came, so the gold straw creeps across it as real days go by ({THATCHER['roof']['courses'] - THATCHER['roof']['first']} days, then it is done). By day he is up his ladders at work, coming down now and then for another bundle of straw; from {THATCHER['down']} o'clock he sits on his stool by the door making spars, and from {THATCHER['abed']} he is indoors (knock, and he comes to the door). He never calls out to you: go up to him and press E at the foot of his ladder, and he comes down to talk. He never asks your name — you tell him the one you gave Mabel. He is gruff, and his advice is about getting a job done a piece at a time. A talk with him earns nothing: no XP, no coins."],
    ["The clerk’s wife", f"**{WIFE['name']}**, wife to the Exchequer’s clerk, lives in his house on the north knoll and sits shelling peas on the bench under the rose by its door (or is within: knock). He keeps the great ledger; she keeps the household’s purse, a day at a time. Greet her once (E), and after that every visit asks: coin came in, coin went out, or put some by? Say how much, and what for if you like, and she cuts it into her tally — the very entry the Treasury’s Today card makes, so the day book is kept without opening it. It pays nothing and costs nothing: the money is your own, and she only counts it. If you have not yet given anyone your name, she asks it too. She sits up after the clerk has gone to bed, but from {hour_words(WIFE['sleeps'])} till {hour_words(WIFE['up'])} she is asleep, the house is dark, and a knock goes unanswered — the Exchequer's counter takes the day's coin at any hour."],
    ["The villagers", f"The other {WORDS.get(len(VILLAGERS), len(VILLAGERS))} houses each have someone at home: {', '.join(v['name'] + ' ' + v['title'] for v in VILLAGERS[:-1])} and {VILLAGERS[-1]['name']} {VILLAGERS[-1]['title']}. By day each is out at work about the yard — the potter feeds his kiln and digs his clay, the dairymaid churns, the wright hews a beam, the shepherd counts his ewes — going from one job to the next as the hours pass; of an evening they take their ease by the door, some spinning, some whittling; at night they are indoors, and a knock gets only a word through the door. They look up as you pass. Press E to greet one: the first time, they tell you who they are. After that you can ask what they are about (the answer fits what you find them doing), what the news of the village is (a piece a day), and one question that is theirs alone — the reeve on your weekly bounty, the wright on a deed’s when and where, the collier on whether your day’s fire has caught, the old herb-wife on your sleep. Those answers read how your real day stands and say it back plainly. Like every talk in the village it pays nothing: no XP, no coins."],
    ["The campfire", f"The living face of your streak. It swells and shrinks with your discipline — see The Streak below. Stand still beside it for {WORDS.get(PL['sitDelay'], PL['sitDelay'])} seconds and he sits down to warm his hands."],
    ["The training dummy", "Whack it for a trickle of Athleticism XP, with sharply diminishing returns each day."],
    ["The training yard", f"A railed yard of trampled earth north-west of the green, beyond the reeve’s long white house: striking posts (pells), a straw archery butt, a workbench and a knight’s tent. **{SIR}** keeps it, and he is at his post at every hour. As a peasant he tells you to come back a {PATHS['minRank']}; from then on he is your teacher — see The Four Paths and The Ascension. The pells and the butt are there to be hit, and they show what each blow is worth."],
    ["The granary and the miller", f"{WORDS[C['rats']['count']].capitalize()} rats prowl the yard, and the miller walks his rounds there. The first time you come near him he stops you for a talk (choose your replies with E or the number keys) — who he is, the bounty he pays per tail, and the wage for work on his strip. After that, E beside him tells the day’s tally. At night — from {hour_words(C['miller']['abed'])} till {hour_words(C['miller']['up'])} — he sleeps in his shed behind the granary, his door shut; E there finds him asleep, and his introduction waits for the morning."],
    ["The miller’s strip", "A fenced wheat field out past the granary to the north-east, at the end of a cart track. One job a day — see The Miller’s Strip."],
    ["The Exchequer", f"A money-changer’s booth by the path — checkered counting cloth, scales, and a clerk. E at the counter opens the Treasury, where your real savings are tracked — at any hour, the clerk there or not. He keeps the day’s hours: at {hour_words(C['clerk']['comes'])} he walks down from his house, the wayside house on the north knoll, to his counter; at dusk ({hour_words(C['clerk']['leaves'])}) he shuts his ledger and walks home, and by {hour_words(C['clerk']['abed'])} his windows are dark — he is in bed. He will not leave while you are at his ledger."],
    ["The peddler’s cart", f"A mule cart by the path every day from {OPENS} to {CLOSES}. E opens the shop."],
])

# ---- quests ----
set_text(P[11], f"Quests are written in your own words — the game never invents tasks for you. Post a quest, do the real thing, then return and mark it complete; the reward lands on the virtue the deed trained. **The daily deeds live on the board’s calendar**: today and the next {C['quests']['calendarDays'] - 1} days, laid out like Google Calendar. Click a time (or drag down over the time it will take), write the deed and where you will do it — the place is written under the deed, in the same box. Every deed starts on a quarter hour and lasts from {C['quests']['quarter']} minutes to {C['quests']['maxMinutes'] // 60} hours: drag a box to move it, or drag its bottom edge to make it longer or shorter. **Plan the week ahead:** the board’s **Week** view shows all seven days side by side; when setting a deed, its **Also on** days (or the Weekdays chip) set it on several days at once, each a deed of its own; and an open deed’s **Day** moves it to another day. It it pays **{C['rewards']['daily']['xpPer15']} XP for every 15 minutes** it is set for. The box takes the color of the virtue it trains: **Athleticism red, Intelligence blue, Wisdom yellow, Influence purple** (a deed of two virtues shows the second as a band down its right edge). The Sage (see The Sage & the Chronicler) names the virtue as the deed is set; when he can’t be reached, you name it. Open a deed to change its time or length, change its virtue, take it down, send it to Google Calendar, or — on its day — mark it complete. A deed set on a later day comes onto the board when its day does. **A deed’s time:** {C['lock']['ahead']} minutes before a deed starts, and again as it starts, the game reminds you — and so does your phone or computer, if you press “Remind me on this device” on the board (the game must be open in a tab; a closed game can send nothing, so Add to Google Calendar remains the surest reminder). While its time runs and it is not done, **the game is locked**: a sheet covers it with the deed, its time and place, and a line to get you going, written for that deed by Claude Haiku 5.5 (a written line, when the game’s server can’t be reached). Mark it done and play on, or wait until its time is over. The lock never reaches **Highstrand University** — studying there is the point of it. To make up for the time the game waits, stamina is doubled. The weekly bounty and the monthly campaign are named when they are completed, by you or the Sage. A deed that truly trained more than one virtue (a tennis match with a client) may name each: the XP is **shared evenly** among them, so naming more never pays more. The board takes **up to {C['quests']['dailyMax']} daily deeds a day**, each paid in full. Only the **first** one done claims the day — it refills stamina and feeds the streak; the rest pay their XP and coins and nothing more. A deed posted by mistake — or the week’s bounty, or the month’s campaign — can be taken down before it is done. A deed **left undone** does not vanish at midnight: the next morning it waits at the top of the board under **Left Undone**, and you choose what becomes of it — **carry it** to today, **make it smaller** (a first step you could start in two minutes; after two days undone the board suggests this), or **let it go**. None of the three costs anything. You may also say why it didn’t happen (too big, forgot, no time, didn’t want to), and the board shows what most often stops you, with a suggestion for it. A deed carried over or made smaller comes back without an hour and is asked for one straight away — a set hour and place make a deed far likelier done. When you set a place, the calendar offers your own places as one-tap chips (it learns them from what you write), each with a small ink mark — a book for the library, a racket for the courts. **Add to Google Calendar**, in an open deed, opens Google Calendar's new-event page with the deed, its hour and its place filled in, so your phone can remind you; nothing is sent or saved until you press Save there. It pays and costs nothing. The Tome’s **Pattern** reads your last thirty days back to you: deeds done against deeds left undone, whether setting deeds at an hour helps you, which virtues your deeds trained (and which none did), and why the rest slipped.")
fill(quests, [
    ["Quest", "Reward", "Resets"],
    ["Daily Quests", f"+{R['daily']['xpPer15']} XP for every 15 minutes it is set for, +{R['daily']['coins']} coins each (up to {C['quests']['dailyMax']} a day); the day’s first refills stamina, raises its cap for the day and feeds the streak", "Every day (local midnight, on next load)"],
    ["Weekly Bounty", f"+{R['weekly']['xp']} XP, +{R['weekly']['coins']} coins", "Every Monday"],
    ["Monthly Campaign", f"+{R['monthly']['xp']} XP, +{R['monthly']['coins']} coins", "The 1st of each month"],
    ["The Epic Quest", "Progress is a percentage you update by hand; every update is written into the Chronicle", "Never — it has no deadline"],
])

# ---- the virtues ----
virtues = para_after(P[13], BODY, "What each virtue is for:")
b = virtues
for line in [
    "**Athleticism** — lifting, sport, hard labor.",
    "**Intelligence** — conduct: planning, strategy, discipline, judgment, and looking after your money.",
    "**Wisdom** — learning: study, coursework, reading, writing, coding. A good night’s sleep feeds it too.",
    "**Influence** — business and people.",
]:
    b = para_after(b, BULLET, line)

set_text(P[13], f"Your character has four stats, called virtues: **Athleticism**, **Intelligence**, **Wisdom**, and **Influence**. Each starts at level 1. The next level always costs **{C['xpPerLevel']} × current level** XP (level 1→2 costs {C['xpPerLevel']}, level 2→3 costs {2 * C['xpPerLevel']}, and so on).")
fill(ranks, [["Rank", "Total virtue levels"]] + [
    [r['title'], f"{r['totalLevels']} (the beginning)" if i == 0 else str(r['totalLevels'])] for i, r in enumerate(C['ranks'])
])
FIRE = {'embers': 'Cold embers', 'small': 'A small flame', 'healthy': 'A healthy fire', 'roaring': 'A roaring blaze'}
tiers = sorted(C['campfireTiers'], key=lambda t: t['minStreak'])
fire_rows = [["Streak", "The fire"]]
for i, t in enumerate(tiers):
    last = tiers[i + 1]['minStreak'] - 1 if i + 1 < len(tiers) else None
    span = f"{t['minStreak']}+ days" if last is None else f"{t['minStreak']} days" if last == t['minStreak'] else f"{t['minStreak']}–{last} days"
    fire_rows.append([span, FIRE.get(t['name'], t['name'])])
fill(fire, fire_rows)

# ---- stamina ----
set_text(P[19], f"Stamina is a daily pool. Fighting draws on it — **{ST['attackCost']} per attack, {ST['dodgeCost']} per dodge-roll** — and so do the legs: **{plain(ST['walkDrain'])} a second walking** (crouched included) and **{plain(ST['sprintDrain'])} a second sprinting**. Jumping and standing still are free. The base cap is **{ST['baseCap']}**; completing the day’s first daily deed refills the pool and raises the cap to **{ST['questCap']}** for the rest of the day. Rising well-rested (see Sleep) adds another +{SL['staminaBonus']}. With too little left for a swing or a roll, combat is refused — “Your arms are spent. Earn your strength — the board awaits.”")
h = para_after(P[19], H3, "Spent for the day")
s1 = para_after(h, BODY, "The moment stamina reaches zero, the day’s play is over. He lets go of the keys and walks himself home — round every obstacle, through the door, onto the cot — and a card tells you play resumes tomorrow, with a line he says to himself. Press E to hurry the walk.")
s2 = para_after(s1, BODY, "From bed you can still open the Quest Board, the Tome and the Exchequer, and Esc opens the settings. If no daily deed is done yet today, completing one from bed **refills the pool and gets him up**. Once a daily deed is done, a second emptying is final until tomorrow. “Retire for the night” on the card marks your real bedtime; the walk home does not.")

# ---- combat ----
c0 = para_after(P[20], BODY, f"Left click swings what is in your hand. Three blows chain when you swing in quick succession — a chop, a backhand, a sweep — and all three cost, reach and hit the same. You begin with a stick (damage {PL['attackDamage']}); the peddler sells a cudgel (damage {ITEM['cudgel']['damage']}), to a {ITEM['quarterstaff']['minRank']} a quarterstaff (damage {ITEM['quarterstaff']['damage']} and a longer reach), to a {ITEM['sword']['minRank']} an arming sword (damage {ITEM['sword']['damage']}) and to a {ITEM['mace']['minRank']} a flanged mace (damage {ITEM['mace']['damage']}).")

steps = C['dummy']
curve = f"**{steps[0]['xp']} XP** per hit for the first {steps[0]['upTo']} hits" + ''.join(f", **{s_['xp']} XP** until {s_['upTo']} hits" for s_ in steps[1:])
set_text(P[22], f"Each hit grants a little Athleticism XP with hard daily diminishing returns: {curve}, then nothing until tomorrow.")
set_text(P[24], f"{WORDS[C['rats']['count']].capitalize()} rats haunt the granary yard. They wander, chase, and bite for chip damage. Each has {C['rats']['hp']} HP and pays **+{R['ratCoins']} coins** — the miller’s bounty per tail. Slain rats respawn the next day.")

# ---- the miller's strip (after Death) ----
fh = para_after(P[26], H2, "The Miller’s Strip")
f1 = para_after(fh, BODY, f"The farming job. The strip is a fenced field of **{FM['rows']} ridges**, entered by its gate. There is **one job per real day**, each in its turn: **till, sow, weed, reap**. A job is every ridge — press E at a ridge and he goes to its head and works his way along it to the other end with the hoe, the sowing hand or the sickle, the ridge changing as he goes. Step away and he stops; the stretch done stays done, and E takes him back to it. Finish the last ridge and the miller pays: **+{FM['wage']} coins** for a day’s tilling, sowing or weeding, **+{FM['harvestPay']} coins** for the harvest.")
f1 = para_after(f1, BODY, "**The plough** laid by outside the gate does the tilling quicker than the hoe. Press E at its handles to take them, and it goes before you: W walks it on, A and D bring it round (it turns like a cart, and a fence stops it), S draws it back. Wheel it in at the gate and press E at a ridge — he brings it round, draws it back to the ridge’s head and ploughs the ridge from end to end. C sets the plough down where it stands; with it in hand he cannot swing, leap or roll. It is the same job for the same pay, only less of the day — and where the plough is left is not saved: it is back by the gate when the game is next opened.")
f2 = para_after(f1, BODY, "The crop grows only across the days you turn up: shoots the night after sowing, ripe wheat the night after weeding. Nothing spoils — a missed day costs only the day, and a half-done job keeps its ridges. Field work pays **coins only**: no XP, no stamina cost, no streak. Virtue is still earned only by real deeds.")

# ---- wealth ----
fill(purses, [
    ["", "What it is", "Where"],
    ["Coins", "Quest spoils, rat bounties and field wages. Spent at the peddler’s cart on gear, home comforts and bread.", "Shown on the HUD and in the Tome"],
    ["The Treasury", "Your real-world savings, tracked by hand against a goal. Game coins never convert into it and it pays no coins; a savings goal won earns Intelligence XP, its one reward.", "The Exchequer’s counting table"],
])
set_text(P[29], "The Treasury is real money, on your honor. A coffer fills with coin as your savings near the goal, beside your savings in large numerals and a track to the goal that shows how far you are and when your monthly pledge gets you there.")
w = P[29]
for kind, line in [
    (BULLET, "**Opening the ledger.** The first time, the clerk asks three questions, one at a time: what you are saving for and how much it needs, what you have saved already, and what you will set aside each month (your pledge)."),
    (BULLET, "**The day book.** Enter money the day it moves: **Money in**, **Money out** or **Into savings**, each with an optional note. Money put into savings fills the coffer and this month’s pledge meter at once. A mistaken entry is struck out with its ×; “Recount” corrects your savings to what your account truly shows."),
    (BULLET, "**The month closes itself.** On the 1st, the clerk adds up the month just ended from your entries and enters it on the rolls — there is nothing to remember and nothing to file. With both money in and money out entered he judges by them; otherwise by whether your savings grew."),
    (BULLET, "**The verdict.** Each month is sealed in wax: **Strong** (pledge kept), **Steady** (no ground lost) or **Losing** (ground lost). A month with nothing entered is marked “no entries”."),
    (BULLET, "**Goals.** A goal is won when a month closes with your savings at it; then you name the next. Months past, goals won and the plan are folded away at the bottom of the panel."),
]:
    w = para_after(w, kind, line)

# ---- the peddler's cart ----
ch = para_after(w, H2, "The Peddler’s Cart")
c1 = para_after(ch, BODY, f"The peddler keeps her cart by the path **every day from {OPENS} to {CLOSES}**, by your own clock. A little before she opens you can watch her lead her mule and cart up the east road from {C['realm']['city']} into the village (she sets out from the city about four minutes before), and at closing she packs up and leads them on down the west road. If you are at her wares when she shuts, she waits for you to finish. **Her stock changes from day to day:** bread every day, and everything else at least once in every {C['shop']['rotation']} days — the cart lists what is coming another day, and when. Each ware has a picture; click it (or “Read more”) for what it is, how to use it and what it does for you. **The sacred rule:** coins buy comfort and swagger, never virtue — no XP, no streak repair and no stamina is ever for sale.")
wares = table_after(c1, quests, [
    ["Ware", "Price", "What it does"],
    ["An oaken cudgel", coins(ITEM['cudgel']['price']), f"A weapon: damage {ITEM['cudgel']['damage']}"],
    ["A quarterstaff", coins(ITEM['quarterstaff']['price']), f"A weapon: damage {ITEM['quarterstaff']['damage']} and a longer reach. {ITEM['quarterstaff']['minRank']}s and above only"],
    ["An arming sword", coins(ITEM['sword']['price']), f"A weapon: damage {ITEM['sword']['damage']} and a long reach. {ITEM['sword']['minRank']}s and above only"],
    ["A flanged mace", coins(ITEM['mace']['price']), f"A weapon: damage {ITEM['mace']['damage']}, the heaviest. {ITEM['mace']['minRank']}s and above only"],
    ["A wool rug", coins(ITEM['rug']['price']), "Laid on the hovel floor"],
    ["Door paint", coins(ITEM['door']['price']), "An oxblood door for the hovel"],
    ["A glass pane", coins(ITEM['window']['price']), "A real window for the hovel"],
    ["A garden plot", coins(ITEM['garden']['price']), "A garden beside the hovel"],
    ["A feather bolster", coins(ITEM['bolster']['price']), "A bolster and a blue coverlet on the cot"],
    ["A pair of hens", coins(ITEM['hens']['price']), "Two hens pecking about the hovel"],
    ["A painted cloth", coins(ITEM['cloth']['price']), "A painted hunting scene for the hovel wall"],
    ["A hearty loaf", coins(ITEM['loaf']['price']), "Goes to the chest’s larder; eaten there for a full heal"],
    ["A mounted rat", coins(ITEM['trophy']['price']), "A trophy for the wall"],
    ["A candle lantern", coins(ITEM['lantern']['price']), "A light for the doorpost"],
])
c2h = para_after(wares, H3, "The chest")
c2 = para_after(c2h, BODY, f"Your weapons hang on the peg rack by the hovel door (E, inside). You hold **one weapon** — the stick, the cudgel, the quarterstaff, the sword or the mace — and “Take up” swaps it; “Hang up” puts it on the rack too, so you walk about empty-handed (no swinging). A newly bought weapon goes straight to your hand. The chest beside your cot (E) is the larder: loaves wait there (**{C['chest']['larderCap']} at most**) and are eaten, when wounded, for a full heal. Bread mends HP and nothing else.")

# ---- sleep ----
set_text(P[32], f"You earn the **Well-Rested bonus** (+{SL['wisXp']} Wisdom XP, +{SL['coins']} coins, +{SL['staminaBonus']} stamina cap for the day, once per day) when:")
set_text(P[33], f"at least **{SL['minHours']} hours** have passed since the recorded bedtime (and no more than {SL['maxHours']}, so it was last night), and")
set_text(P[34], f"you open the game by **{SL['wakeByHour']}:00 AM** local time.")

# ---- new sections before Saving ----
sh = para_after(P[37], H2, "The Sage, the Chronicler & Your Friends’ Own Words")
g1 = para_after(sh, BODY, "The three below run on the Anthropic API (Claude) — and so do the university’s professors, when you ask them a question, and the line on a deed’s lock. **There is nothing to set up:** the game has its own small server that holds the key, so the AI works for every player and no key is ever typed or kept in your browser. The server keeps a daily budget; once it is spent, or if the server can’t be reached, the game plays exactly as it does without the AI — you name each deed’s virtue yourself, and your friends answer in their own written words.")
g2 = para_after(g1, BULLET, f"**The Sage** (Claude Haiku 5.5) names the virtue of each daily deed as you set it on the calendar — its color there — or two, when a deed plainly trains both; and of a weekly bounty or monthly campaign when you complete it. He is asked **only while a judgment costs under {C['sage']['maxCents']}¢** (a hundredth of a cent is 0.01¢): each one is priced before he is asked, and what it truly cost is shown in the Tome. A deed you name yourself is never sent to him. If he cannot be reached, is slow, answers nonsense, or would cost too much, you choose instead; you can always change the color he gave.")
g3 = para_after(g2, BULLET, "**The Chronicler** writes one short entry of medieval prose for each finished week, from your deeds and your sleep. He writes at most one entry each time you open the game, and they are read in the Tome under Weekly Chronicle.")
VO = C['voices']
g4 = para_after(g3, BULLET, f"**Your friends talk back.** {FOLK['name']}, {C['folk']['clerkwife']['name']} and {C['folk']['thatcher']['name']} will talk about anything: on a visit, choose **Talk about something else…** and type what you like; each answers in their own voice. They know how your day stands — today’s deeds and where you planned them, what was left undone, your bounty, campaign and great work — and they remember the last {VO['memory']} things you told each of them. Leave the box empty to go back to their questions. A reply is priced before it is asked and never asked if it would cost {VO['maxCents']}¢ or more (one is about 0.03¢), and they answer at most **{VO['perDay']} times a day**, all three together; the Tome shows today’s count. If a reply cannot be had, they fall back on their own written words. Talking earns no XP and no coins.")
VW = C['vow']
vh = para_after(g4, H2, "The Vow")
v1 = para_after(vh, BODY, "For a habit you want to quit or cut down — drink, nicotine, betting, the phone, anything. At the end of the pot shelf in your hovel stands a candle: **E** there (or **The Vow** on the rest card, in bed) to swear a vow. Name it however you like — in code if you would rather (“the old habit”); only you read it. Choose **Not at all**, or **No more than…** so many times a week. If you have already kept it some days, say how many and they count. If it is drink or pills, do not stop all at once without a doctor — stopping suddenly can be dangerous; choose “No more than…” and cut down instead.")
v2 = para_after(v1, BULLET, "**Mark each day.** The last seven days show as seals: tap one and mark it kept or slipped (or, cutting down, how many times). The days kept are counted — this month, and in all since it began — and are **never counted back down**: there is no streak to lose. A day of none is always kept; a day over the limit is a slip.")
v3 = para_after(v2, BULLET, "**A slip, not a fall.** The morning after a slip, the panel asks what came before it — one tap: tired, lonely, bored, stressed, with friends, hungry — gives one thing to try for that, and says plainly that the days kept are still kept and the vow still stands.")
v4 = para_after(v3, BULLET, f"**When the pull comes, light the candle.** It burns **{VW['candleMinutes']} minutes**, panel open or not, wherever you walk (the minutes show under your streak, and the candle burns down on the shelf). Breathe with its flame — in for four, out for six — tap what came before it and where you are, and pick something to do instead (your own list first). Most pulls crest and fade within that time. “It passed” puts it out; so does the clock; “I gave in” marks a use on the day, and nothing is taken.")
v5 = para_after(v4, BULLET, f"**If-then plans** (up to {VW['plansMax']}): decide beforehand — “If late at night, in my room — a walk outside instead.” The times and places come as chips — your own, then the places you set on the Quest Board’s calendar. The candle shows your plans while it burns.")
v6 = para_after(v5, BULLET, "**Your pattern** (the last 30 days): when the pull comes, what most often comes before it and where — and one thing to try for it.")
v7 = para_after(v6, BULLET, "**Sleep and coin, side by side:** your hours of sleep after a day kept, beside your hours after a slip (from the Sleep Ledger); and, if you say what a day of it costs, the coin the vow has kept from going out — put it into savings there, or tell the clerk’s wife: once a day she asks after it, and it goes into the Treasury’s day book as savings.")
v8 = para_after(v7, BODY, "The vow pays nothing and takes nothing — no XP, no coins, no streak, no stamina, kept or slipped. It writes nothing into your deeds, so it is never sent to the Sage or the Chronicler; and a copy of your save downloaded from the settings leaves it out unless you tick “Put your vow in the copy too” (a copy restored without it leaves your vow as it is).")
mh = para_after(v8, H2, "The Map & the Sky")
m1 = para_after(mh, BODY, f"**M** unrolls the Map of the Kingdom of {C['realm']['kingdom']} — coast, mountains, {C['realm']['lake']}, roads and towns, each named when you hover — with {C['realm']['village']} ringed in wax. Beside it is a plan drawn from the game itself, in five views: your hovel and every neighbor’s house (point at a roof to read whose it is), the lanes, the trees, today’s crop on the strip, the whole clearing, the east road out to {C['realm']['city']}, and {C['realm']['city']} itself within its walls (inside the city the Map opens on it) — with an arrow for where you stand. The roads under the map take you up to Highstrand University.")
m2 = para_after(m1, BODY, "The sky keeps the hour of your own clock. The sun rises at six in the morning and sets at six in the evening by your clock, wherever you play, riding high in summer and low in winter; night brings stars, the moon in her true phase, firelight in the hovel’s window and in the neighbors’ doorways and windows, and the campfire the brightest thing in the village.")

rh = para_after(m2, H2, "The East Road & Your Horse")
r1 = para_after(rh, BODY, f"{C['realm']['village']} is not the whole world. The **east road** leaves the village past the peddler’s pitch and runs through the Brackenwood and over open country to the city of **{C['realm']['city']}** — one world, walked the whole way: about a minute on foot, with the horse dealer’s yard outside the city’s south gate at its end. Off the road the wood is thick and holds you; the road north to **Highstrand University** leaves from the city’s North Gate (or walk off the village’s north edge), and that long road is a journey told on the Map.")
r2 = para_after(r1, BODY, f"Outside {C['realm']['city']}’s south gate, **Hugh the horse dealer** sells the bay mare in his end stall for **{C['travel']['horse']['price']} coins**. His lad leads her out to the rail, saddled, and from then on she stands by your hovel. **E beside her** puts you in the saddle. **W A S D** send her where you look — a canter; **Shift** for a gallop, more than three times a man’s walk; **C** held for a walk — and **E** gets you down. She buys time, never strength: **every pace ridden costs the same stamina as a pace walked**. Coins buy the horse; they never buy virtue.")

# ---- the city of Martia (after the East Road; every number and name from CITY, as How to Play reads them) ----
CY, NM = CITY['city'], CITY['names']
the = lambda name: re.sub(r'^The ', 'the ', name)  # a place's name inside a sentence
NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
say = lambda n: NUMBER[n] if 0 <= n < len(NUMBER) else str(n)
def span(lst):  # [3, 8, 5] -> "3 to 8"
    lo, hi = min(lst), max(lst)
    return num(lo) if lo == hi else f'{num(lo)} to {num(hi)}'
def pct_span(lst):  # [0.07, 0.12] -> "7–12%"
    lo, hi = round(min(lst) * 100), round(max(lst) * 100)
    return f'{lo}%' if lo == hi else f'{lo}–{hi}%'
def or_list(items):
    items = list(items)
    return items[0] if len(items) == 1 else ', '.join(items[:-1]) + ' or ' + items[-1]
S_, M_, D_, K_, Q_, R_ = CITY['strip'], CITY['smith'], CITY['dining'], CITY['club'], CITY['square'], CITY['race']
house = lambda h: f"**{h['name']}** ({h['kitchen']}{', by ' + the(NM['racecourse']) if h['id'] == 'r4' else ''})"
lively = [h for h in D_['houses'] if h['manner'] == 'lively']
brisk = [h for h in D_['houses'] if h['manner'] != 'lively']
prize = K_['prize']
mh_ = para_after(r2, H2, f"The City of {CY}")
c1 = para_after(mh_, BODY, f"At the east road’s end stands the walled city of **{CY}**, built of light gray stone and meant mainly for **knights and artificers**. The road comes in at {the(NM['southGate'])}, with the horse dealer’s yard outside it, and {the(NM['northGate'])} at the far end lets out the road north to Highstrand. Just inside the South Gate, **{NM['gateSquare']}** has the city’s map board and a **second Quest Board** — the very board you have at home, so a deed can be posted or marked done here too. The streets are for walking: there is no fighting inside the walls (the one ring is under {the(NM['bar'])}, and the smith’s yard has a post to hit), and a horse goes no faster than a trot except on {the(NM['racecourse'])}. Open the **Map (M)** inside {CY} and it shows the city’s own plan: hover over a place, or tap it, to read what is there. The **{CY}** button beside the plan picks it from anywhere.")
c2 = para_after(c1, BODY, f"**{CY} is where coins are spent. Coins buy comfort, speed and swagger, never virtue.** Nothing on sale in the city, and nothing its games hand out, trains a virtue, keeps your streak or fills your stamina. All of its games share **one purse**: together they pay one man at most **{CITY['purse']} coins** of winnings a day, and past that a win earns a ribbon instead.")
b = c2
for line in [
    f"**{NM['strip']}** runs north from {NM['gateSquare']} to {NM['clockSquare']}: the busiest street in the realm, with **{S_['food']} food stalls and {S_['goods']} goods stalls** down its two curbs, open **{S_['opens']} to {S_['closes']}** (at night {S_['night']} of them stay open, the baker always). A bite at a food stall costs **{S_['bite']} coins**, is eaten on the spot and heals a little ({S_['heal']} health) — you may eat when you are well, just for the taste. {S_['baker']} the baker also sells **the loaf for your larder**, {S_['loaf']} coins (the chest by your cot keeps {S_['larder']}). The goods stalls ({words_list(S_['wares'])}) are for looking. At the top of the street, {NM['clockSquare']} has the clock tower, which strikes the hour, a fountain and a second map board.",
    f"**{NM['smithy']}** stands halfway up {the(NM['strip'])} on its east side, its forge open to the street. **{M_['smith']}** works it from {M_['opens']} to {M_['closes']}; at night his apprentice, **{M_['apprentice']}**, minds the forge — the same work at the same prices. Press **E at the forge** to **buy** a sword, a mace, armor, or **armor for your horse**, in any metal the smith sells; to have a piece **re-forged** in another metal (the difference in price, never less than {M_['reforgeFloor']} of the new piece’s price); or to have worn armor **mended** (a coin for each hundredth of wear, {M_['mendMax']} at most). The grindstone beside the forge **sharpens** a blade for **{M_['sharpen']} coins**. A blade bites harder while it is sharp and dulls a little with every blow it lands (a metal keeps its edge for {M_['edges']} blows); armor loses {M_['dent']} of its strength with every blow it takes, but never more than half. A sword is for a {M_['sword']} and a mace for a {M_['mace']}; horse armor needs a horse of your own and is for show, since nothing can hurt her. The post in the yard behind is there to be hit: it pays nothing and dulls nothing.",
]:
    b = para_after(b, BULLET, line)
c3 = para_after(b, BODY, f"**The grades of arms and armor.** Every piece is made of a metal, and the metals come in {say(len(CITY['grades']))} grades. A blade’s figure is how hard it hits beside soft steel (the peddler’s own); armor’s is the share of a blow it turns aside, on top of your outfit’s, never past {M_['cap']} in all. **Scarce, coveted and legacy pieces are never sold anywhere: they are won by fighting, and later in the campaign.**")
def grade_where(g):
    if g['sold']:
        p = g['prices']
        return f"Sold at the smith’s: a sword {span(p['sword'])} coins, a mace {span(p['mace'])}, armor {span(p['armor'])}, horse armor {span(p['barding'])}"
    if g['won']:
        return 'Never sold: won by fighting — ' + '; '.join(g['won'])
    return 'Never sold: found later in the campaign'
grade_rows = [["Grade", "Metals", "What it does, and where it comes from"]]
for g in CITY['grades']:
    does = (f"Blades {pct_span(g['blade'])}; " if g['blade'] else '') + f"armor turns {pct_span(g['armor'])}. " + grade_where(g)
    grade_rows.append([g['grade'].capitalize(), words_list(g['metals']), does])
gt = table_after(c3, quests, grade_rows)
b = para_after(gt, BODY, f"**Four restaurants.** Two are lively — {words_list(house(h) for h in lively)}: a quick, funny waiter jokes, recommends and serves with a flourish, with the full menu from {D_['opens']} to {D_['closes']} and a sleepy cook’s shorter menu at other hours. Two are quick — {words_list(house(h) for h in brisk)}: your food comes in seconds, at any hour. Sit at a free chair (**E**) and the waiter comes to you. A plate costs **{D_['plate']['price']} coins** and heals {D_['plate']['heal']} health; a feast costs **{D_['feast']['price']} coins** and heals you fully. **A meal restores health and nothing else.** From your {D_['usual']} visit a house knows your usual, and a lively waiter raises a toast to what you did today. Stand up before the dish is down and it costs nothing.")
for line in [
    f"**{NM['bar']}**, east of {NM['clockSquare']}, is a bar anyone may drink in: an ale or a barley water, {K_['drink']} coins, from {K_['barkeep']}. Below it is **the knights’ club**. {K_['doorman']}, at the door to its stair, lets in a **Knight or better** (and tells anyone short how many levels to go); the first time makes you a member for good. Down there the knights trade gossip about the old king and the lords, a few lines a day, and at their tables you can raise a toast, throw the dice for nothing, or have today’s deed read out as a boast.",
    f"**The ring.** The {say(K_['knights'])} knights fight bouts in their ring: **first to {K_['touches']} touches**, and nobody is hurt. A bout needs {K_['stamina']} stamina. Watch for his blow: **step back** out of his reach, or **roll** clear (double-tap a direction), then go in and **swing** in the moment after it, hit or miss. From the front he turns any other blow aside (now and then a keen blade of good metal gets through), but a blow from behind always counts. The **ladder** is the knights in turn, {K_['rungs']} rungs: {say(K_['perDay'])} ladder bout a day against the next, at a stake of {or_list('nothing' if x == 0 else num(x) for x in K_['stakes'])} coins (win, and it comes back with as much again; lose, and the house keeps it). Friendly bouts against a knight you have already faced on the ladder are free, as many as you like. Beat all {say(K_['rungs'])} and the club gives you **{prize['grade']} {prize['slot']} of {prize['metal']}**, which no one sells.",
    f"**{NM['artificersSquare']}**, west of {NM['clockSquare']} along {NM['gearStreet']}, is where inventors sell and show. **A contest begins every {Q_['every']} minutes from {Q_['first']} to {Q_['last']}**: the head judge, {Q_['judge']}, calls its purpose ({or_list(Q_['purposes'])}), three artificers show their inventions in turn, each of the {say(Q_['judges'])} judges gives a score aloud, and a winner is named. Watch from the benches; it costs nothing. Between contests {say(Q_['inventors'])} inventors pitch at their stalls around the square, and one thing there is truly for sale: the **wind-up songbird** at the curio stall ({num(Q_['songbird'])} coins), which sits on your hovel’s shelf and sings when you come in.",
    f"**{NM['racecourse']}**, east of {the(NM['strip'])}, is for you and a horse of your own. Ride her up to the steward, {R_['steward']}, and press **E**. A **time trial** is free at any hour: {say(R_['trial'])} lap against the clock, and the board keeps your best. The **stakes race** is run {'once' if R_['perDay'] == 1 else str(R_['perDay']) + ' times'} a day: **{R_['fee']} coins to enter**, {say(R_['stakes'])} laps against {say(R_['riders'])} riders, and the first {say(len(R_['prizes']))} places are paid {words_list(str(x) for x in R_['prizes'])} coins. Horse armor changes nothing on the turf, and the other horses are about as fast as yours: the race is in your line. Hold the inside and you run less ground; touch a rail and she loses her pace. A race needs {R_['stamina']} stamina.",
]:
    b = para_after(b, BULLET, line)
city_end = b

# ---- the Four Paths, and the Ascension (after the city) ----
W = PATH['wizard']
great = words_list(a['name'] for a in W['arts'] if a['great'])
FOCUS = {f['id']: f for f in C['foci']}
ph_ = para_after(city_end, H2, "The Four Paths")
p1 = para_after(ph_, BODY, f"At the rank of **{PATHS['minRank']}** your peasant stops being only a peasant. **{SIR}**, the knight in the training yard north-west of the green, has you choose a path: **once, and for good**. Before you choose he tells you plainly how a path grows, because it is a commitment — each path grows out of **one** virtue. He teaches its six arts only as that virtue reaches levels {ART_LEVELS}, and every level of it past the first makes every art strike **{pct(PATHS['powerPerLevel'])} harder**. Nothing raises a virtue but real deeds, so a path is only as strong as the real work behind it: choose the path of the thing you will truly keep doing. (Every deed still trains whatever it trains — a wizard’s gym session is still Athleticism — but only his path’s virtue feeds his arts.)")
b = p1
for line in [
    f"**The {PATH['sword']['name']}** ({VIRTUE[PATH['sword']['virtue']]}) has no magic at all — and the best armor in the realm to make up for it: his outfit turns aside **{outfit('sword')}** of every blow (as a Squire / a Knight / a Lord). He learns cuts no peasant knows: {arts_of('sword')}. The {PATH['sword']['airWith']} carries him off the ground, and from then on F in the air brings him down in a {PATH['sword']['air']}; {ART['edge']['name']} throws a blade of wind {ART['edge']['flies']} paces. His blows are the weapon in his hand plus his training (+{PATHS['edge']['Squire']} as a Squire, +{PATHS['edge']['Knight']} as a Knight, +{PATHS['edge']['Lord']} as a Lord), so better steel always tells.",
    f"**The {W['name']}** ({VIRTUE[W['virtue']]}) learns spells: {arts_of('wizard')} — and a {W['basic']} on F. He casts through a **wand** (quick: spells are ready again in {pct(FOCUS['wand']['cooldown'])} of the time, at {pct(FOCUS['wand']['power'])} power), a **spell book** (thrifty: {pct(FOCUS['book']['cost'])} of the stamina, in {pct(FOCUS['book']['cooldown'])} of the time) or a **staff** (strongest: {pct(FOCUS['staff']['power'])} power, for {pct(FOCUS['staff']['cost'])} of the stamina and {pct(FOCUS['staff']['cooldown'])} of the time) — **X** changes which is in his hand. From the rank of **{PATHS['handsFrom']}** the lesser spells come from his bare hand, at {pct(PATHS['handsPower'])} power; the greater ones ({great}) still want the spellcaster. Outfit: {outfit('wizard')}.",
    f"**The {PATH['artificer']['name']}** ({VIRTUE[PATH['artificer']['virtue']]}) makes what he fights with — weapons and machines: {arts_of('artificer')}. After each lesson he builds the device himself at the workbench in the yard, and then it is his to use: ground strewn so a pack limps, a snare that holds what steps in it, a springald that shoots by itself while he steps aside. Outfit: {outfit('artificer')}.",
    f"**The {PATH['sorcerer']['name']}** ({VIRTUE[PATH['sorcerer']['virtue']]}) needs no wand and no book: he casts with his bare hands from the first day — {arts_of('sorcerer')}. He fights close and wild. Outfit: {outfit('sorcerer')}.",
]:
    b = para_after(b, BULLET, line)
p2 = para_after(b, BODY, f"The arts are on the number keys **1 to 6**, shown as six tiles along the foot of the screen once you have a path. Each costs stamina, like any blow, and then rests a while; spells and devices grow with your rank as well as your virtue. Come back to {SIR} whenever your path’s virtue has grown — the game tells you when he has something new — and he teaches the next art himself and watches you try it on the pells. **No art is ever for sale**, and none is used at Highstrand, which is a place of peace. Your outfit comes with the path and grows heavier with your rank; the swordsman’s is always the heaviest. All of it is on the **Character** page (Esc, the second tab).")

ah = para_after(p2, H2, "The Ascension")
a1 = para_after(ah, BODY, f"{SIR} also has work for those who rise — out along the east road, where a gold mark leads. Each piece of it can be ended **by arms**, or **by wits** if your Wisdom is high enough, for the same pay; and the pay is coin and a line in your deeds — **never XP, streak or stamina**. Virtue is earned only by real deeds.")
b = a1
for line in [
    f"**The wolves in the Brackenwood** — work for a {ARC['wolves']['rank']}, **{ARC['wolves']['pay']} coins**. A whole pack, and the big gray one that leads it. The wise way (Wisdom {ARC['wolves']['wits']}): light the three old watch fires round their clearing, and no wolf will stay.",
    f"**The great boar** in the open country — work for a {ARC['boar']['rank']}, **{ARC['boar']['pay']} coins**. It paws the ground and charges in a straight line: step out of the line. The wise way (Wisdom {ARC['boar']['wits']}): cover the old wolf pit with brush, stand so the pit is between you and the boar, and let it come.",
    f"**The bandits’ camp** short of {C['realm']['city']} — work for a {ARC['bandits']['rank']}, **{ARC['bandits']['pay']} coins**. A band of armed men and their chief. The wise way (Wisdom {ARC['bandits']['wits']}): call for a parley at either of their toll posts (one by the road on each side of the camp) and talk them off the road.",
    f"**The {C['realm']['village']} militia.** From the rank of {ARC['militia']['rank']}, once **{ARC['militia']['friends']} of your neighbors know you by name**, {SIR} raises the village’s men. Up to {ARC['militia']['max']} of them stand with you at the bandits’ camp — the more of the village you know, the more come.",
]:
    b = para_after(b, BULLET, line)
a2 = para_after(b, BODY, "Every foe shows its blow before it lands — a wolf sits back on its haunches, a man draws his weapon back — so a blow can be stepped out of, and your outfit turns part of it aside. Walk away from a fight and it is whole again when you come back. Fall, and you wake at home on your cot having lost nothing but your pride: the work is still yours.")
a3 = para_after(a2, BODY, f"**The Coronation.** The crown is earned the moment your virtues total {KING} levels, as it always was. Now it is also held: go to {SIR} when you are ready, and the village comes to his yard to see it done — the men drawn up in two lines, a knee bent, the crown set on your head. It pays nothing; it was paid for already, a real day at a time. You wear the crown ever after.")

# ---- Highstrand University (after the Ascension) ----
U = C['university']
uh = para_after(a3, H2, "Highstrand University — the Ten Peaks")
u = para_after(uh, BODY, f"Highstrand is a real school inside the game: **{U['majors']} majors and {U['classes']} classes**, taught by {U['rooms']} professors in {U['halls']} halls on **ten mountain tops**. The subjects are the real ones, as they are studied today — what you learn there is meant to be used in your own life. Walking the university costs no stamina, there is no fighting, and a deed’s lock never reaches it. The road from {C['realm']['village']} and {C['realm']['city']} arrives at the first peak, Highstrand Commons ({C['travel']['seconds']['village-martia']['walk'] + C['travel']['seconds']['martia-campus']['walk']} seconds on foot from home, faster on horseback), and the road home leaves from there.")
u = para_after(u, BODY, "Each peak is a campus built for what it teaches:")
for pk in U['peaks']:
    u = para_after(u, BULLET, f"**{pk['name']}** — {pk['plain']}. {pk['about']}")
u = para_after(u, BODY, f"**Getting between peaks.** The peaks stand in a ring, and a long stone **bridge** joins each to the next: walk to the gate at its far end and you cross, free. Or take the **blimp** from any peak’s dock to any other for **{C['travel']['blimp']['fare']} coins** a ride — press E at the dock and choose a peak on the map of the peaks (M shows the same map anywhere at the university). Like the horse, the blimp buys time, never virtue. If you are short of coins, the bridges will always get you there.")
u = para_after(u, BODY, f"**Choosing what to study.** Every peak has a **counselor** by its dock who knows that peak’s majors; the counselor at the Commons’ gate knows all ten peaks. She can help you pick a **major**, add a **minor** (five classes of a second subject), or begin a **doctorate (PhD)** in any field: that field’s degree — finished here, or already finished in real life, on your word — and then the four classes of the Graduate College on the Commons, the last of which is your dissertation in pieces. Law has its own professional doctorate, the J.D. Every major also takes general education: {U['genEd']}, {U['genEdWhere']}. The course catalogue (the board in any hall) lists every peak’s halls and classes, and its Degrees tab shows what each degree is made of and how far you have got.")
u = para_after(u, BODY, f"**Careers.** Ask a counselor how to become a doctor, a lawyer, a nurse, a CPA, a licensed engineer, an architect, a real-estate agent and more — {U['paths']} road maps in all, each the real steps with the real exams and licenses (as practiced in the U.S.), and you can tick the steps off as you do them. She also helps you look for an **internship or a job**: what to put on a résumé, where to look, how to ask. The game can reach nobody for you — the steps are yours to take in the real world.")
u = para_after(u, BODY, f"**In class.** Sit at any desk and the professor teaches. A class is **sixteen lessons in four units, and a final test**: *Foundations* (the ideas), *Practice* (harder, realistic cases until the skills are sure), *On the Job* (how people paid to do the work really do it today — its cases, tools, documents and safety) and *Your Project* (one real project done in your own life over four lessons, yours to keep for a portfolio or a résumé). Every lesson's homework is a real task. (The older Computer Science, Software Engineering and English classes have a longer first unit.) You are not tied to the desk: press a movement key to stand up, walk about the room, look at the displays (E reads them) and talk to the people there, while the professor goes on; a desk offers “sit back down”. Walk out of the room and the lesson pauses with your place kept. Many lessons send you to a **lab** — a station in the room with the real things of the subject on it: microscopes, a witness stand, a forge, a patient’s bed — where you do the steps and take the readings yourself. Others give you a **problem** to work, with hints one at a time, or, in a language class, phrases to **say aloud**, to translate and to listen to (the microphone is optional: you can always type). Q asks the professor a question, V asks it aloud, N opens your notebook, B shows the board.")
u = para_after(u, BODY, f"**The final test** is the one time you must stay in your seat: **{U['test']['questions']} questions, {U['test']['pass']} right to pass**, no walking about, no notebook, no questions. Take it as often as you like. A class is finished when every lesson is heard and its test is passed. A lesson heard to the end is logged as a deed of Wisdom on the Quest Board, as any real study is; the test itself pays nothing.")
u = para_after(u, BODY, f"**The Great Theater**, on the Commons beside the gate, puts on a show **every evening on the hour from 6 to 10 PM**, with matinees on Saturday and Sunday afternoons — by your own clock: " + ", ".join(f"“{sh['title']}” ({sh['what']})" for sh in U['shows']) + f". Each sitting lasts about {U['sitting']} minutes. Read the playbill by the door for what is on now and next, walk in, and take any seat (E). Between shows you may catch a rehearsal. Watching is free and pays nothing; it is there to be enjoyed.")
u = para_after(u, BODY, "**The lessons were written with care, but by an AI, not a faculty.** Every class was drafted from a syllabus, checked by a program, then read by a second, independent AI critic who recomputed the answers and corrected what was wrong. Treat it as a good tutor’s notes, not as the last word: where a lesson and your real textbook disagree, trust the textbook — and for anything that matters (your health, the law, your money) check a real source.")

# ---- saving ----
set_text(P[39], "Your save lives only in this browser, and separately for each address the game is opened at — the hosted game and the dev server do not share one. The **Scribe**, in the settings (Esc), guards against misfortune and carries your progress between them: **Download a copy** writes your whole chronicle to a JSON file; **Restore from a copy** validates the file, keeps your replaced save as a fallback, and reloads the realm from the copy. Your vow (if you have sworn one) is left out of a copy unless you tick the box for it. Take a copy now and then — a browser cleanup would otherwise take the year with it.")

# ---- the proving ground (after Saving) ----
ph = para_after(P[39], H2, "The Proving Ground (the Test World)")
t1 = para_after(ph, BODY, "A second world for trying things out, kept wholly apart from your real one. Open it from **The Proving Ground** in the settings (Esc), or add **?test=1** to the game’s address (**https://agouraninja-cmd.github.io/crownbound/?test=1**). It has a save of its own: nothing done there changes your real chronicle, and the browser tab’s title says which world you are in. Type **leave** at the command line, or use the Proving Ground section of the settings, to go back.")
t2 = para_after(t1, BODY, f"Press **/** to open the command line, type a command and press Enter; Esc closes it. **help** lists every command — or press **P** anywhere in the test world to open the line with the whole list already shown. A few of them: **stamina full**, **rank {C['ranks'][-1]['title'].lower()}**, **level wis 10**, **coins 500**, **streak 30**, **daily**, **tp field**, **tp martia** (or **tp dealer**, **tp road**, **tp horse**), **horse give Bess** (a horse without buying her), **market on**, **give cudgel**, **neighbor out** (the woman of the flax garth sat on her bench; **neighbor in**, **neighbor forget** to meet her afresh; **wife out** does the same for the clerk’s wife; **villagers out** keeps everyone in the other houses at their work whatever the hour, **villagers in** sends them indoors, and **tp potter** stands you before the potter’s door — or any house’s), **name wat**, **vow swear the old habit** (then **vow kept 5**, **vow slip**, **vow burn** to put out a lit candle, **vow forget**; **tp candle**), **time 7:30** and **nextday** — a night passes, which is how streaks, the growing crop and the dawn can all be tried in one sitting (and **time 7:58** shows the peddler coming up the road). For the Four Paths and the Ascension: **rank squire**, then **path wizard** (or **sword**, **artificer**, **sorcerer**; **path none** to choose again from Sir Warin), **art all** (every art taught) and **cool** (every art ready at once), **focus staff**, **task wolves take** (then **tp wolves**; likewise **boar** and **bandits**), **militia raise**, **foes wolf 3** (foes set down in front of you; **foes clear**), **crown** (the Coronation, after **rank king**) and **tp yard**. For {C['realm']['city']}: **martia load** builds the city at once (then **help** lists its own commands under {C['realm']['city']}), **martia go smithy** (or **gate**, **north**, or any place: **martia list** names them), **martia hour 21** (the city’s clock pinned), **strip go clock** and **strip list**, **smith give armor bronze** (any piece, free and worn; **smith dull**, **smith dent**), **dine at 1**, **club in** and **club duel 3**, **contest next**, and **race trial** (after **horse give Bess**). **copy** brings in a copy of your real save to experiment on (the real one is not touched), **reset world** begins the test world again, **newgame** starts it from nothing as a newcomer would — opening and all — and **intro** plays the game’s opening once more.")
t3 = para_after(t2, BODY, "You can make commands of your own. Type **make fresh = stamina full; heal; coins 1000** and from then on **fresh** runs all three; **forget fresh** unmakes it. Your own commands stay in the browser even when the test world is begun again.")

# ---- the road ahead ----
fill(road, [
    ["Version", "What comes"],
    ["v2 — The Living Village", "**Complete.** The Sage, the Chronicler’s weekly entries, someone at home in every house, and three friends — the woman of the flax garth, the clerk’s wife and the thatcher — who talk freely, with the AI, about anything you like"],
    ["v3 — Coin & Commerce", "**Begun.** Here now: the peddler’s cart, her stock turning over day by day, a sword for a Knight and a mace for a Lord, and more for the hovel (a bolster, hens, a painted cloth). Still to come: festival mini-games"],
    ["v4 — Bonds & Bloodline", "Relationships, courtship, marriage, family — gated by sustained streaks"],
    ["v5 — The Ascension Arc", "**Here.** The Four Paths chosen at Squire and taught by Sir Warin, an outfit for each path and rank, real enemies — wolves, a great boar, bandits — each with a wise way round the fight, the village militia, the Character page, and the Coronation ceremony"],
])

# ---- a day in the life ----
set_text(P[44], "**Morning, before eight:** open the game — if you slept in the cot last night, the dawn pays out.")
set_text(P[45], "Post the daily at the Quest Board in your own words, and watch the fire gutter until it is done.")
set_text(P[46], "Go live your life. The deed happens out there, not in here.")
set_text(P[47], "**Evening:** mark it complete and collect the refill. Work today’s job on the miller’s strip, whack the dummy, collect a rat tail or two — and if money moved into savings, lay in coin at the Exchequer.")
set_text(P[48], "**Last thing:** walk home, shut the door, and press E at the cot. The night is marked.")

d.save(out)
