import{C as O}from"./config-DLL6zS9m.js";import{M as N,A as S,W,T as E,O as I,h as u,m as x,E as F,B as P,U as K,K as L,S as J}from"./gear-C7GeotWT.js";import{O as q,H as B,N as f,h as Q,a as m,d as M,D,c,q as z}from"./stalls-B3VkUWlQ.js";import{N as k,c as _,K as V,B as U}from"./club-DPtSdRTO.js";import"./index-BnkSpO-D.js";import"./preload-helper-Ct5FWWRu.js";import"./session-D0Tcla0w.js";import"./catalogue-B_ngg87a.js";import"./tutors-GQObf3AU.js";import"./three-B4gQfbHx.js";import"./skin-BUGpYVpW.js";import"./swing-Cr7uNSlN.js";import"./horse-Dv3iAY_V.js";const y=e=>e.replace(/^The /,"the "),A=e=>e.toLocaleString("en-US"),b=e=>{const r=Math.min(...e),s=Math.max(...e);return r===s?A(r):`${A(r)} to ${A(s)}`},T=e=>`${Math.round(e*100)}%`,G=e=>{const r=T(Math.min(...e)),s=T(Math.max(...e));return r===s?r:`${r.replace("%","")}–${s}`},v=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`,H=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} or ${e[e.length-1]}`,X=["first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"],p=["no","one","two","three","four","five","six","seven","eight","nine","ten"],Y=e=>e.charAt(0).toUpperCase()+e.slice(1);function Z(){return L.map(e=>{const r=N.filter(t=>t.grade===e),s=t=>r.map(o=>S(t,o.id)).filter(o=>o!=null),h=J.some(t=>s(t).length),i=Object.values(W).filter(t=>x(t.mat)?.grade===e).map(t=>t.line.replace(/^Won /,""));return{grade:e,metals:r.map(t=>t.name),blade:r.filter(t=>t.edge!=null).map(t=>t.edge),armor:r.map(t=>t.share),sold:h,prices:h?{sword:s("sword"),mace:s("mace"),armor:s("armor"),barding:s("barding")}:null,won:i}})}function ee(){const e=Object.values(c.stalls),r=e.filter(a=>a.bite),s=e.filter(a=>!a.bite),h=c.stalls[c.baker],i=N.filter(a=>S("armor",a.id)!=null).sort((a,g)=>S("armor",a.id)-S("armor",g.id)),t=i[0].id,o=i[i.length-1].id,d=N.map(a=>a.holds).filter(a=>a!=null),l=q.map(a=>{const g=B[a];return{id:a,name:g.name,manner:g.manner,kitchen:g.kitchen}}),j=q.flatMap(a=>B[a].menu),w=W.ladder;return{city:O.realm.city,purse:O.martia.purse,names:Object.fromEntries(Object.keys(z).map(a=>[a,z[a].name])),strip:{food:r.length,goods:s.length,wares:s.map(a=>a.ware),opens:u(c.hours.open),closes:u(c.hours.close),night:(h?1:0)+c.hours.nightFood+c.hours.nightGoods,bite:b(r.map(a=>a.bite.price)),heal:c.heal,baker:h?.holder?.name??"",loaf:c.loaf.price,larder:c.loaf.cap},smith:{smith:D.names.smith,apprentice:D.names.apprentice,opens:u(D.hours.abedTo),closes:u(D.hours.abedFrom),sharpen:I,mendMax:K(E.condFloor),reforgeFloor:T(P("armor",o,t)/S("armor",t)),edges:`${Math.min(...d)} to ${Math.max(...d)}`,dent:T(E.cond),floor:E.condFloor,sword:F("sword")?.minRank??"",mace:F("mace")?.minRank??"",cap:T(E.armorCap)},grades:Z(),dining:{houses:l,plate:{price:b(j.filter(a=>a.heal==="plate").map(a=>a.price)),heal:M.plate},feast:{price:b(j.filter(a=>a.heal==="feast").map(a=>a.price))},opens:u(M.hours.open),closes:u(M.hours.close),usual:X[M.usualFrom]},club:{barkeep:U.barkeep.name,doorman:U.doorman.name,drink:k.price,knights:V.length,rungs:_.length,touches:k.touches,stamina:k.minStamina,stakes:k.stakes,perDay:k.ladderPerDay,prize:{grade:x(w.mat)?.grade??"",metal:x(w.mat)?.name??"",slot:w.slot}},square:{every:m.schedule.every,first:u(m.schedule.first/60),last:u(m.schedule.last/60),judge:m.judges[0].name,judges:m.judges.length,purposes:m.purposeOrder.map(a=>m.purposes[a].title),inventors:Object.values(m.stalls).filter(a=>!a.curio).length,songbird:m.curio.price},race:{steward:Q.name,horse:O.travel.horse.price,trial:f.laps.trial,stakes:f.laps.stakes,perDay:f.stakesPerDay,fee:f.fee,prizes:f.prizes,riders:f.paces.length,stamina:f.minStamina}}}function ue(){const e=ee(),{city:r,names:s,strip:h,smith:i,dining:t,club:o,square:d,race:l}=e,j=t.houses.filter(n=>n.manner==="lively"),w=t.houses.filter(n=>n.manner!=="lively"),a=n=>`${n.name} (${n.kitchen}${n.id==="r4"?`, by ${y(s.racecourse)}`:""})`,g=e.grades.map(n=>{const $=[`<b>${v(n.metals)}</b>`];if(n.blade.length&&$.push(`blades ${G(n.blade)}`),$.push(`armor turns ${G(n.armor)}`),n.sold){const R=n.prices;$.push(`sold at the smith’s: a sword ${b(R.sword)} coins, a mace ${b(R.mace)}, armor ${b(R.armor)}, horse armor ${b(R.barding)}`)}else n.won.length?$.push(`never sold: won by fighting (${n.won.join("; ")})`):$.push("never sold: found later in the campaign");return`<div class="kv" style="gap:12px"><span style="flex:0 0 4.5em">${Y(n.grade)}</span><span class="v" style="flex:1;font-weight:normal">${$.join(" · ")}</span></div>`}).join(""),C=o.stakes.map(n=>n===0?"nothing":A(n));return`<div class="sheet-section" data-rules-city>
      <h2>The City of ${r}</h2>
      <p class="muted">At the east road’s end stands the walled city of ${r}, built of light gray stone, mainly for
      knights and artificers. The road comes in at ${y(s.southGate)}, with the horse dealer’s yard outside it, and
      ${y(s.northGate)} at the far end lets out the road north to Highstrand. Just inside the South Gate, ${s.gateSquare}
      has the city’s map board and a deed board: press E at it and your journal opens on its Deeds page, so a deed can
      be set or marked done here too. The streets are for walking: there is no fighting inside the walls (the one ring is under
      ${y(s.bar)}, and the smith’s yard has a post to hit), and a horse goes no faster than a trot except on
      ${y(s.racecourse)}.</p>
      <p class="muted">Open the Map (M) inside ${r} and it shows the city’s plan; hover over a place, or tap it, to
      read what is there. The ${r} button beside the plan picks it from anywhere.</p>
      <p class="muted">${r} is where coins are spent. Coins buy comfort, speed and swagger, never virtue. Nothing on sale
      in the city, and nothing its games hand out, trains a virtue, keeps your streak or fills your stamina. All of its games share one purse: together they
      pay one man at most ${e.purse} coins of winnings a day, and past that a win earns a ribbon instead.</p>
      <p class="muted"><b>${s.strip}</b> runs north from ${s.gateSquare} to ${s.clockSquare}: the busiest street in the
      realm, with ${h.food} food stalls and ${h.goods} goods stalls down its two curbs, open from ${h.opens} to ${h.closes}
      (at night ${h.night} of them stay open, the baker always). A bite at a food stall costs ${h.bite} coins, is eaten on
      the spot and heals a little (${h.heal} health); you may eat when you are well, just for the taste. ${h.baker} the
      baker also sells the loaf for your larder, ${h.loaf} coins (the chest by your cot keeps ${h.larder}). The goods
      stalls (${v(h.wares)}) are for looking. At the top of the street, ${s.clockSquare} has the clock tower, which
      strikes the hour, a fountain and a second map board.</p>
      <p class="muted"><b>${s.smithy}</b> stands halfway up ${y(s.strip)} on its east side, its forge open to the
      street. ${i.smith} works it from ${i.opens} to ${i.closes}; at night his apprentice, ${i.apprentice}, minds the
      forge: the same work at the same prices. Press E at the forge to buy a sword, a mace, armor, or armor for your
      horse, in any metal the smith sells; to have a piece re-forged in another metal (the difference in price, never
      less than ${i.reforgeFloor} of the new piece’s price); or to have worn armor mended (a coin for each hundredth of wear,
      ${i.mendMax} at most). The grindstone beside the forge hones a blade for ${i.sharpen} coins. A blade bites harder
      while it is sharp, and every swing of it that lands on a rat, a foe or a knight in the ring dulls it a little,
      parried or not (a metal keeps its edge for ${i.edges} blows). Armor loses ${i.dent} of its strength with every blow
      that the wolves, the boar or the bandits land on you, and every blow of a knight in the ring, but never more than
      half; a rat’s bite does not dent it. A sword is for a
      ${i.sword} and a mace for a ${i.mace}; horse armor needs a horse of your own and is for show, since nothing can
      hurt her. The post in the yard behind is there to be hit: it pays nothing and dulls nothing.</p>
      <p class="muted"><b>The grades of arms and armor.</b> Every piece is made of a metal, and the metals come in
      ${p[e.grades.length]??e.grades.length} grades. A blade’s figure is how hard it hits beside soft steel, the
      plainest metal; armor’s is the share of a blow it turns aside, on top of your outfit’s, never past ${i.cap} in
      all. Scarce, coveted and legacy pieces are never sold anywhere: they are won by fighting, and later in the
      campaign.</p>
      <div data-rules-grades>${g}</div>
      <p class="muted" style="margin-top:8px"><b>Four restaurants.</b> Two are lively: ${v(j.map(a))}.
      There a cheerful, funny waiter jokes, recommends and serves with a flourish, with the full menu from ${t.opens} to
      ${t.closes} and a sleepy cook’s shorter menu at other hours. Two are quick: ${v(w.map(a))}, where your
      food comes in seconds, at any hour. Sit at a free chair (E) and the waiter comes to you. A plate costs
      ${t.plate.price} coins and heals ${t.plate.heal} health; a feast costs ${t.feast.price} coins and heals you fully.
      A meal restores health and nothing else. From your ${t.usual} visit a house knows your usual, and a lively waiter
      raises a toast to what you did today. Stand up before the dish is down and it costs nothing.</p>
      <p class="muted"><b>${s.bar}</b>, east of ${s.clockSquare}, is a bar anyone may drink in: an ale or a barley
      water, ${o.drink} coins, from ${o.barkeep}. Below it is the knights’ club. ${o.doorman}, at the door to its stair,
      lets in a Knight or better (and tells anyone short how many levels to go); the first time makes you a member for
      good. Down there the knights trade gossip about the old king and the lords, a few lines a day, and at their
      tables you can raise a toast, throw the dice for nothing, or have today’s deed read out as a boast.</p>
      <p class="muted"><b>The ring.</b> The ${p[o.knights]??o.knights} knights fight bouts in their ring:
      first to ${o.touches} touches, and a touch costs no health. A bout needs ${o.stamina} stamina. Watch for his blow: step
      back out of his reach, or roll clear (double-tap a direction), then go in and swing in the moment after it, hit or
      miss. From the front he turns any other blow or spell aside, and a blow or spell he parries does nothing to him.
      A blow from behind always counts. Now and then a plain swing of a keen blade of good metal gets through his
      guard; an art never does. The ring allows steel and spells only: no engines, snares,
      fire pots or groves, and no flying off, vanishing, changing shape, false selves, or taking over his mind or
      body. The ladder is the knights in
      turn, ${o.rungs} rungs: ${p[o.perDay]??o.perDay} ladder bout a day against the next, at a stake of
      ${H(C)} coins (win, and it comes back with as much again while the city’s purse for the day lasts;
      lose, and the house keeps it). Friendly bouts against a knight you have already faced on the ladder cost no
      coins, as many as you like, but they wear your gear like real fights. Beat all ${p[o.rungs]??o.rungs} and
      the club gives you ${o.prize.grade} ${o.prize.slot} of ${o.prize.metal}, which no one sells.</p>
      <p class="muted"><b>${s.artificersSquare}</b>, west of ${s.clockSquare} along ${s.gearStreet}, is where inventors
      sell and show. A contest begins every ${d.every} minutes from ${d.first} to ${d.last}: the head judge,
      ${d.judge}, calls its purpose (${H(d.purposes)}), three artificers show their inventions in turn, each of
      the ${p[d.judges]??d.judges} judges gives a score aloud, and a winner is named. Watch from the benches; it
      costs nothing. Between contests ${p[d.inventors]??d.inventors} inventors pitch at their stalls around the
      square, and one thing there is truly for sale: the wind-up songbird at the curio stall (${A(d.songbird)}
      coins), which sits on your hovel’s shelf and sings when you come in.</p>
      <p class="muted"><b>${s.racecourse}</b>, east of ${y(s.strip)}, is for you and a horse of your own (the horse
      dealer sells one for ${l.horse} coins). Ride her up to the steward, ${l.steward}, and press E. A time trial is free
      at any hour: ${p[l.trial]??l.trial} lap against the clock, and the board keeps your best. The stakes race
      is run ${l.perDay===1?"once":`${l.perDay} times`} a day: ${l.fee} coins to enter, ${p[l.stakes]??l.stakes}
      laps against ${p[l.riders]??l.riders} riders, and the first ${p[l.prizes.length]??l.prizes.length}
      places are paid ${v(l.prizes.map(String))} coins. Horse armor changes nothing on the turf, and the other
      horses are about as fast as yours: the race is in your line. Hold the inside and you run less ground; touch a rail and she loses her pace. A race needs ${l.stamina}
      stamina.</p>
    </div>`}export{ee as cityFacts,ue as cityRulesHtml};
