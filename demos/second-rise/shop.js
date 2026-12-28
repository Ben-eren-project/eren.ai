'use strict';
/* Second Rise: every record and every rule. The website, the order page and the bakehouse all read this file.
   Fictional. Orders live in this browser only; nothing is sent and nothing is charged. */
(function(root){
const DAYS=['Wednesday','Thursday','Friday','Saturday','Sunday'];
const DATES=['March 24','March 25','March 19','March 20','March 21'];   // the next bake for each day
const NEXT=[2,3,4,0,1];                                                  // days in the order they come
const LAST=['1 PM','1 PM','1 PM','1 PM','noon'];                          // how long a bag is held
const T=2;                                                               // the demo's bake: Friday
const CLOCK=[
 {at:'Thursday, March 18, 5:40 PM',next:'Skip to 8 PM'},
 {at:'Thursday, March 18, 8:00 PM',next:'Skip to Friday, 7 AM'},
 {at:'Friday, March 19, 7:00 AM',next:'Skip to closing'},
 {at:'Friday, March 19, 2:00 PM',next:null}];
/* bake: made that day. counter: kept back for people who walk in. more: extra dough, if they decide by 8 PM */
const PRODUCTS=[
 {id:'country',name:'Country sourdough',price:900,desc:'Long cold rise, dark crust, open crumb.',days:[0,1,2,3,4],note:'Every day we’re open',time:'7:00 AM',bake:40,counter:16,more:8},
 {id:'seeded',name:'Seeded rye',price:1000,desc:'Rye and wheat with sunflower, flax and sesame.',days:[0,3],note:'Wednesday & Saturday',time:'7:00 AM',bake:16,counter:5,more:4},
 {id:'rye',name:'Friday rye',price:1100,desc:'Dark and dense, with caraway. The first loaf to go.',days:[2],note:'Friday only',time:'7:00 AM',bake:24,counter:6,more:8},
 {id:'focaccia',name:'Rosemary focaccia',price:800,desc:'Baked in olive oil, with rosemary and salt.',days:[1],note:'Thursday only',time:'7:00 AM',bake:14,counter:5,more:4},
 {id:'challah',name:'Challah',price:900,desc:'A soft braid with sesame, glazed with honey.',days:[3],note:'Saturday only',time:'7:00 AM',bake:20,counter:6,more:6},
 {id:'croissant',name:'Butter croissant',price:450,desc:'Folded with butter over two days.',days:[0,1,2,3,4],note:'Every day we’re open',time:'7:30 AM',bake:60,counter:24,more:0},
 {id:'bun',name:'Cardamom bun',price:475,desc:'Knotted, with cardamom sugar.',days:[0,3],note:'Wednesday & Saturday',time:'7:30 AM',bake:30,counter:10,more:10},
 {id:'cookie',name:'Chocolate rye cookie',price:350,desc:'Rye flour, dark chocolate, flaky salt.',days:[2],note:'Friday only',time:'10:00 AM',bake:36,counter:14,more:12}];
const P=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
/* what the baker has changed sits on top of the starting values */
const now=(s,id)=>({...P[id],...(s&&s.edits[id])});
const total=(items,s)=>Object.entries(items).reduce((n,[id,q])=>n+now(s,id).price*q,0);
const PREPAY=4000;   // orders over $40 are paid when they're placed
const MAXEACH=12;
const O=(id,name,contact,day,win,items,paid,placed,note)=>({id,name,contact,day,win,items,paid,placed,note:note||'',state:'new',total:total(items)});
function seed(){return{v:2,t:0,nextId:1049,extra:{},stopped:{},edits:{},sent:[],orders:[
 O(1031,'Marguerite Aldous','(815) 555-0118',2,'7:30 – 9 AM',{rye:2,croissant:4},true,'Tuesday, 7:52 PM'),
 O(1034,'Dev Kapoor','dev.kapoor@mail.example',2,'7:30 – 9 AM',{country:2,croissant:2},false,'Wednesday, 9:15 AM'),
 O(1036,'Mill Street Inn','kitchen@millstreetinn.example',2,'7:30 – 9 AM',{country:4,rye:4,croissant:8},true,'Wednesday, 11:40 AM','Back door, please. Ask for Lena.'),
 O(1037,'Tom Brandvold','(815) 555-0163',2,'9 – 11 AM',{rye:1},false,'Wednesday, 2:08 PM'),
 O(1038,'Priscilla Oyelaran','p.oyelaran@mail.example',2,'9 – 11 AM',{country:1,rye:2,croissant:2},true,'Wednesday, 6:31 PM'),
 O(1040,'Hank Delacroix','(815) 555-0127',2,'10 – 11 AM',{rye:2,cookie:4},false,'Thursday, 7:20 AM'),
 O(1042,'Yuki Tanabe','yuki.t@mail.example',2,'11 AM – 1 PM',{country:3,croissant:4,cookie:2},true,'Thursday, 12:12 PM'),
 O(1044,'Bea Lindqvist','(815) 555-0149',2,'9 – 11 AM',{country:1,rye:3},true,'Thursday, 1:46 PM','One rye sliced, if you can.'),
 O(1046,'Oak Park Book Club','(815) 555-0181',2,'11 AM – 1 PM',{country:2,rye:1,croissant:2,cookie:4},true,'Thursday, 3:30 PM'),
 O(1041,'Ada Whitcomb','ada.w@mail.example',3,'7:30 – 9 AM',{challah:2,bun:4},true,'Thursday, 8:05 AM'),
 O(1047,'Russ Petrakis','(815) 555-0134',3,'9 – 11 AM',{seeded:1,challah:1},false,'Thursday, 4:02 PM'),
 O(1048,'Imani Cole','imani@mail.example',4,'8 – 10 AM',{country:1,croissant:6},true,'Thursday, 5:11 PM')]}}

const KEY='second-rise-2';let mem=null;
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===2)return s}catch(e){}return mem||seed()}
function save(s){mem=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}return s}
function reset(){bag(null);return save(seed())}

const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);

const count=items=>Object.values(items).reduce((a,b)=>a+b,0);
const live=o=>o.state!=='cancelled';
const ordersFor=(s,day)=>s.orders.filter(o=>live(o)&&o.day===day).sort((a,b)=>start(a.win)-start(b.win)||a.id-b.id);
const start=w=>{const m=w.match(/^(\d+)(?::(\d+))?/);const h=+m[1];return (h<6?h+12:h)*60+(+m[2]||0)};
const ordered=(s,id,day,skip)=>s.orders.reduce((n,o)=>n+(live(o)&&o.day===day&&o.id!==skip?(o.items[id]||0):0),0);
const k=(id,day)=>id+'-'+day;
const baking=(s,id,day)=>P[id].days.includes(day)?now(s,id).bake+(s.extra[k(id,day)]||0):0;
/* orders for a bake close at 8 PM the night before */
const closed=(s,day)=>day===T&&s.t>=1;
function left(s,id,day,skip){
 if(!P[id].days.includes(day)||closed(s,day)||s.stopped[k(id,day)]||now(s,id).off)return 0;
 return Math.max(0,baking(s,id,day)-now(s,id).counter-ordered(s,id,day,skip))}
function windows(day,items){
 const ten=items&&items.cookie>0;
 if(day===4)return ['8 – 10 AM','10 AM – noon'];
 return ten?['10 – 11 AM','11 AM – 1 PM']:['7:30 – 9 AM','9 – 11 AM','11 AM – 1 PM']}
const okContact=c=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)||(c.replace(/\D/g,'').length>=10&&c.replace(/\D/g,'').length<=11&&!/[a-z]/i.test(c));

/* one door for every change. Returns {ok} or {no:'why'} */
function check(s,d,skip){
 const items=Object.fromEntries(Object.entries(d.items||{}).filter(([id,q])=>P[id]&&q>0));
 if(closed(s,d.day))return{no:`Orders for ${DAYS[d.day]} closed at 8 PM.`};
 if(!count(items))return{no:'Choose at least one thing for the bag.'};
 for(const [id,q] of Object.entries(items)){
  if(!P[id].days.includes(d.day))return{no:`We don’t bake ${P[id].name.toLowerCase()} on ${DAYS[d.day]}.`};
  if(q>MAXEACH)return{no:`Twelve of one thing is the most you can order here. Ask us about more.`};
  const l=left(s,id,d.day,skip);
  if(q>l)return{no:l?`Only ${l} ${P[id].name.toLowerCase()} left for ${DAYS[d.day]}.`:`${P[id].name} just sold out for ${DAYS[d.day]}.`}}
 if(!windows(d.day,items).includes(d.win))return{no:'Choose a pickup time.'};
 if(!(d.name||'').trim())return{no:'Add a name for the bag.',at:'name'};
 if(!okContact((d.contact||'').trim()))return{no:'Add an email or a 10-digit phone number, so we can tell you it’s ready.',at:'contact'};
 if(total(items,s)>PREPAY&&!d.paid)return{no:'Orders over $40 are paid when you place them.',at:'pay'};
 return{ok:true,items}}
const run={
 place(s,d){const c=check(s,d);if(c.no)return c;
  const o=O(s.nextId++,d.name.trim().slice(0,70),d.contact.trim().slice(0,100),d.day,d.win,c.items,!!d.paid,CLOCK[s.t].at.replace(/, March \d+,/,','),(d.note||'').trim().slice(0,200));o.mine=true;o.total=total(o.items,s);
  s.orders.push(o);say(s,o,`Your bag is saved, ${first(o)}. Order ${o.id}, ${DAYS[o.day]}, ${o.win}. ${o.paid?'It’s paid.':`${money(o.total)} at pickup.`} Change it until 8 PM the night before.`);return{ok:true,order:o}},
 change(s,d){const o=find(s,d.id);if(!o)return{no:'We can’t find that order.'};if(closed(s,o.day))return{no:'That bake is already under way, so this order can’t change now. Call us.'};
  const n={day:o.day,win:o.win,name:o.name,contact:o.contact,...d,paid:o.paid||d.paid};const c=check(s,n,o.id);if(c.no)return c;
  Object.assign(o,{day:n.day,win:n.win,name:n.name.trim(),contact:n.contact.trim(),items:c.items,paid:!!n.paid,total:total(c.items,s),note:(n.note??o.note).trim().slice(0,200)});
  say(s,o,`Your order ${o.id} is changed: ${list(o.items)}, ${DAYS[o.day]}, ${o.win}.`);return{ok:true,order:o}},
 cancel(s,d){const o=find(s,d.id);if(!o)return{no:'We can’t find that order.'};if(closed(s,o.day))return{no:'It’s past 8 PM, so this one is being baked. Call us.'};
  o.state='cancelled';say(s,o,`Order ${o.id} is canceled${o.paid?` and ${money(o.total)} is on its way back`:''}.`);return{ok:true,order:o}},
 more(s,d){const p=P[d.id],key=k(d.id,d.day);if(closed(s,d.day))return{no:'The dough is mixed. It’s too late to add more.'};
  if(!p.more)return{no:`${p.name} takes two days, so there’s no more to add.`};if(s.extra[key])return{no:'That’s all the dough there is.'};
  s.extra[key]=p.more;return{ok:true}},
 stop(s,d){if(closed(s,d.day))return{no:'Orders are already closed.'};const key=k(d.id,d.day);if(s.stopped[key])delete s.stopped[key];else s.stopped[key]=true;return{ok:true}},
 /* the baker's own changes: price, how many to bake, how many to keep for the counter, on or off the menu */
 edit(s,d){const p=now(s,d.id),n={...s.edits[d.id]};
  if('price'in d){const v=Math.round(parseFloat(d.price)*100);if(!(v>=50&&v<=9900))return{no:'Enter a price between $0.50 and $99.'};n.price=v}
  if('bake'in d||'counter'in d){const num=v=>/^\d+$/.test(String(v))?+v:NaN,b='bake'in d?num(d.bake):p.bake,c='counter'in d?num(d.counter):p.counter;
   if(!(b<=400)||!(c<=400))return{no:'Enter a whole number, up to 400.'};
   const most=Math.max(...p.days.map(x=>ordered(s,d.id,x)-(s.extra[k(d.id,x)]||0)));
   if(b<most)return{no:`${most} ${p.name} are already ordered for one morning, so you can’t bake fewer than that.`};
   if(c>b)return{no:'You can’t keep more for the counter than you bake.'};
   if('bake'in d)n.bake=b;if('counter'in d)n.counter=c}
  if('off'in d)n.off=!!d.off;
  s.edits[d.id]=n;return{ok:true}},
 clock(s){if(s.t>=3)return{no:'That’s the end of the demo day.'};s.t++;
  if(s.t===3)ordersFor(s,T).forEach(o=>{if(o.state!=='collected')o.state='missed'});return{ok:true}},
 bag(s,d){const o=find(s,d.id);if(!o||o.state!=='new')return{no:'That bag is already done.'};if(o.day!==T||s.t!==2)return{no:'The bread isn’t out of the oven yet.'};
  o.state='bagged';say(s,o,`Good morning, ${first(o)}. Order ${o.id} is bagged and behind the counter until ${LAST[o.day]}.${o.paid?'':` ${money(o.total)} to pay.`}`);return{ok:true}},
 hand(s,d){const o=find(s,d.id);if(!o||o.state!=='bagged')return{no:'Bag it first.'};if(!o.paid&&!d.took)return{no:`Take ${money(o.total)} first.`};
  if(!o.paid){o.paid=true;o.atCounter=true}o.state='collected';return{ok:true}}};
const find=(s,id)=>s.orders.find(o=>o.id===+id&&live(o));
const first=o=>/(inn|club|cafe|school)$/i.test(o.name)?o.name:o.name.split(/\s+/)[0];
const list=items=>PRODUCTS.filter(p=>items[p.id]).map(p=>`${items[p.id]} × ${p.name}`).join(', ');
function say(s,o,text){s.sent.unshift({id:o.id,to:o.name,text,at:CLOCK[s.t].at.replace(/, March \d+,/,',')})}
/* the baker's list for one day */
function sheet(s,day){const os=ordersFor(s,day);
 const rows=PRODUCTS.filter(p=>p.days.includes(day)).map(p=>({p,ordered:ordered(s,p.id,day),counter:now(s,p.id).counter,bake:baking(s,p.id,day),spare:Math.max(0,baking(s,p.id,day)-now(s,p.id).counter-ordered(s,p.id,day)),off:!!now(s,p.id).off,left:left(s,p.id,day),stopped:!!s.stopped[k(p.id,day)],more:!closed(s,day)&&!s.extra[k(p.id,day)]?p.more:0}));
 const sum=f=>os.filter(f).reduce((n,o)=>n+o.total,0);
 return{rows,orders:os,paid:sum(o=>o.paid),owed:sum(o=>!o.paid),total:sum(()=>true),online:sum(o=>o.paid&&!o.atCounter),counterPaid:sum(o=>o.atCounter),
  bags:os.length,done:os.filter(o=>o.state==='collected').length,bagged:os.filter(o=>o.state==='bagged').length,missed:os.filter(o=>o.state==='missed')}}
function act(name,d){const s=load();const r=run[name](s,d||{});if(!r.no)save(s);return r}
/* the bag before it's an order: the home page and the order page share it */
const BAG='second-rise-bag';
function bag(b){try{if(b!==undefined){b?localStorage.setItem(BAG,JSON.stringify(b)):localStorage.removeItem(BAG)}return JSON.parse(localStorage.getItem(BAG))}catch(e){return b||null}}
const api={now,bag,DAYS,DATES,NEXT,LAST,CLOCK,T,PRODUCTS,P,PREPAY,MAXEACH,seed,load,save,reset,act,run,check,left,windows,total,count,money,sheet,closed,ordersFor,ordered,baking,find,list,KEY};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SR=api;
})(typeof window!=='undefined'?window:globalThis);
