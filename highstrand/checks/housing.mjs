import fs from "node:fs";
import { pathToFileURL } from "node:url";
const source = (path) => fs.readFileSync("highstrand/src/" + path, "utf8").replaceAll("\r\n", "\n");
const campus = source("campus-CCjg2S4k.js"),
  index = source("index-DcG1RE13.js");
const part = (source, start, end) => {
  const a = source.indexOf(start),
    b = source.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error("missing " + start + " " + end);
  return source.slice(a, b);
};
const lodges = part(campus, "import { createEntry", "function e9({ theater: t })")
  .replace(
    /const \{ getState: U, save: n0 \} = await Nr\([\s\S]*?v0 = U\(\),/,
    "const n0=()=>{},v0 = getState(),",
  )
  .replace(
    "return { home: M, lamp: m, lamps: u, act: D, update: A, capacity:",
    "return {f, room:()=>w, home: M, lamp: m, lamps: u, act: D, update: A, capacity:",
  );
const app = `
import assert from "node:assert/strict";
import { C as Br, v as W8, w as _8, o as ie, H as Fs, j as catalogue } from "./dist/assets/catalogue-DxaSIrMR.js";
import { G as P, V as Jt, q as Z1, s as K0, o as h0, k as Yt, O as Ha, a4 as di, b as xa, B as va, F as _o, Y as Ut, d as qt, A as W2, p as sn, i as dummy } from "./dist/assets/three-CJIW60EQ.js";
import {residence as createFacultyResidence} from "./treehouse.js";
const KbMock=()=>new P(), W6=K0, hxMock=b=>b, g8=(x)=>x, v8=false, G0=1024,ut=1034;
const p=(g,c,loc={})=>{const mesh=new qt(g,new xa({color:c}));mesh.position.set(loc.x||0,loc.y||0,loc.z||0);return mesh};
const Rl=()=>new qt(new K0(),new xa()), B=(v)=>v, po=()=>Math.random, j6=()=>{}, ha=()=>{}, Os=()=>{}, Jn=()=>{};
const Xe=()=>({group:new P(),write(){}});
const Gr=opt=>{
 const group=new P();opt.parent.add(group);
 group.position.set(opt.x,opt.y,opt.z);group.rotation.y=opt.facing;
 return {...opt,group,turnTo(x,z){group.rotation.y=Math.atan2(x-opt.x,z-opt.z)},turnBack(){group.rotation.y=opt.facing},
  update(){},nod(){},setHidden(v){this.hidden=v;this.group.visible=!v}};
};
let pick;
let knocks=0;
let clock=1;
globalThis.performance={now:()=>clock};
globalThis.requestAnimationFrame=callback=>{clock+=1000/30;callback(clock)};
const ti=async({choices})=>{
  if(pick==='knock'){
    if(choices.some(c=>c.id==='hall'))return null;
    assert(choices.length>0,'empty faculty register');
    return choices[0].id;
  }
  assert(choices.some(c=>c.id===pick),"no menu option "+pick);return pick;};
${part(campus, "const $3 = { s: 0,", "function Wh(t, o = {})")}
${part(index, "function dte(e) {", "const pI =").replaceAll("q6", ".45")}
const $8 = ute;
const h={pos:new Jt(),vel:new Z1(),faceYaw(yaw){this.facing=yaw},bound:{clamp(){}}},$2=.35;
h.knock=()=>{knocks++};
h.mesh={group:new P()};
h.pos=h.mesh.group.position;
${part(index, "function Q(de, re = h.pos, Be = $2)", "const A = { x: 0, z: 0 };")}
${lodges.replace("= Kb(v0)", "= KbMock(v0)").replace("return hx(s);", "return hxMock(s);")}
const scene=new P(),colliders=[],boxes=[],spots=[],signs=[],rooms=[],places={},state={school:{major:"english"},createdAt:123456};
const lots=Object.keys(Br).map((id,i)=>({id,x:20*i,z:i%2?25:-25,y:i*.5,face:i%2?'n':'s'}));
const floors=dte((x,z)=>Math.round(x/20)*.5);
const housing=a9({scene,floors,colliders,boxes,spots,signs,rooms,places,lots,getState:()=>state});
floors.indexStatic();
const tick=(count=1)=>{for(let i=0;i<count;i++) housing.update(1/45,h.pos,h)};
const walk=(x,z,assertArrival=true)=>{
 for(let i=0;i<300;i++){
  const d=Math.hypot(x-h.pos.x,z-h.pos.z);if(d<.001)return true;
  const ratio=Math.min(1,.082/d);h.pos.x+=(x-h.pos.x)*ratio;h.pos.z+=(z-h.pos.z)*ratio;
  Q(colliders); h.pos.y=floors.groundAt(h.pos.x,h.pos.z,h.pos.y);
  tick();
 }
 if(assertArrival)assert.fail('failed walk '+JSON.stringify([h.pos,x,z]));
 return false;
};
const move=({x,y,z,facing})=>{h.pos.set(x,floors.groundAt(x,z,y+.1),z);h.faceYaw(facing)};
const press=(id,choice=null)=>{
 const spot=spots.find(s=>s.id===id);
 assert(spot&&!spot.off,'spot disabled '+id);
 assert(Math.abs(h.pos.y-spot.y)<=1.3 && Math.hypot(h.pos.x-spot.x,h.pos.z-spot.z)<spot.radius,'out of range '+id);
 pick=choice;
 return housing.act(spot,{move,player:h,toast(){},mark(){}});
};
const ride=async(id,lodge,down=false)=>{
 let result=press(id),active=false,before=h.pos.y,frames=0;
 await Promise.resolve();
 for(let t=0;t<370;t++){
  tick();
  if(!h.campusTransit) break;
  active=true;
  const dy=h.pos.y-before;
  assert(Math.abs(dy)<.35,'vertical jump');
  if (Math.abs(dy)>.001) frames++;
  assert(Math.abs(h.pos.y-lodge.ra.group.position.y)<.0001,'RA lost sync');
  before=h.pos.y;
 }
 assert(active&&frames>30&&!h.campusTransit, 'ride failed '+id+' '+frames);
 await result;
 tick(2);
};
const baseline=[spots.length,colliders.length,floors.surfaces.length,boxes.length];
let count=0;
for(const [id,lodge] of housing.f){
 const {door,frame,lift,host}=lodge;
 function walkTo(x,z,required=true){const dest=frame.pt(x,z);return walk(dest.x,dest.z,required)}
 const major=catalogue.majorsOfCampus(id)[0].id;
 move({...frame.pt(-4.5,10.85),y:lodge.y});
 walkTo(-4.5,9.37);
 await press('faculty:'+id,'knock');
 assert(!h.campusTransit && Math.abs(h.pos.y-lodge.y-6.25)<.01,'treehouse height');
 walkTo(-4.5,7.72);
 await press('knock:'+id,'knock');
 walkTo(-4.5,8.3);
 await press('descend:'+id,'knock');
 assert(!h.campusTransit && Math.abs(h.pos.y-lodge.y)<.01,'descend height');
 state.school.major=id==='commons'?'spanish':'english';
 move(door);tick();
 assert(scene.getObjectByName('entry:'+id).getObjectByName('denied').visible);
 assert(!walkTo(0,1,false),'unescorted breach');
 await press('housing:'+id,'walk');tick(23);
 assert(!scene.getObjectByName('entry:'+id).getObjectByName('denied').visible);
 walkTo(0,.7);
 assert(lift.off,'visitor lift open');
 walkTo(0,12);tick(12);
 assert(!host.joined);
 assert(!walkTo(0,1,false),'permanent key');
 state.school.major=major;
 for(const type of ['dorm','apartment','penthouse']){
  move(door);tick();
  assert(!scene.getObjectByName('entry:'+id).getObjectByName('denied').visible);
  walkTo(0,.6);await press('ra:'+id,type);
  walkTo(0,-2.1);walkTo(...d2.lift);tick(180);
  await ride('lift:'+id,lodge);
  const w=housing.room();assert(w && w.type===type);
  assert.equal(h.pos.y,lodge.y+ra*w.floor);
  assert(Math.hypot(h.pos.x-lift.x,h.pos.z-lift.z)<.5,'shaft mismatch');
  walkTo(0,d2.lift[1]);walkTo(0,d2.lift[1]+q6.depth/2+1.2);tick(30);
  assert(!w.spot.off,'room missing');
  await press('my-room','blinds');tick(5);
  assert.equal(w.suite.getObjectByName('blackout-blinds').visible,state.housing.blackout);
  walkTo(0,d2.lift[1]);walkTo(...d2.lift);await ride('lobby-lift',lodge,true);
  assert(!housing.room()); assert.equal(h.pos.y,lift.y);
  assert.deepEqual([spots.length,colliders.length,floors.surfaces.length,boxes.length],baseline);
  assert.equal(scene.getObjectByName('private-windows').visible,state.housing.blackout);
  count++;
 }
}
console.log('PASS '+count+' suites, 10 lodges, 10 red barriers + escort/expiration, 60 shared elevator rides, 30 blackout toggles, '+knocks+' treehouse climbs + knocks + descents, all walking paths clear');
`;

const assets = pathToFileURL(process.cwd() + "/dist/assets/").href;
const test = app
  .replaceAll('from "./dist/assets/', 'from "' + assets)
  .replaceAll('from "./', 'from "' + assets);
await import("data:text/javascript;base64," + Buffer.from(test).toString("base64"));
