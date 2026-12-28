'use strict';
(function(){
const main=document.querySelector('#main'),live=document.querySelector('#say');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {DAYS,DATES,NEXT,T,P,PRODUCTS,CLOCK,money}=SR;
const q=new URLSearchParams(location.search).get('day');
let view='bake',day=q!==null&&DAYS[+q]?+q:T,s,mark=+new URLSearchParams(location.search).get('order')||0,problem='';
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
function head(h){const d=DAYS[day];
 if(day!==T)return [`${d}’s orders`,`Open until 8 PM the night before.`];
 return [[`Friday’s bake`,`Orders are open until 8 tonight. The list below keeps up with them.`],[`Tonight’s bake`,`Orders are closed. This is the list to bake from.`],[`Friday’s bags`,`The bread’s out. Bag each order, then hand it over.`],[`Friday, done`,'']][s.t]}
function draw(){
 s=SR.load();const h=SR.sheet(s,day),[t,sub]=head(h),shut=SR.closed(s,day),morning=day===T&&s.t===2,end=day===T&&s.t===3;
 const mine=mark&&s.t===0&&h.orders.find(o=>o.id===mark);
 const wins=[...new Set(h.orders.map(o=>o.win))];
 main.innerHTML=`<div class="bk-clock"><p><span>Demo time</span>${CLOCK[s.t].at}</p>${CLOCK[s.t].next?`<button class="button" data-a="clock">${CLOCK[s.t].next}</button>`:''}<button class="plain" data-a="reset">Start the demo over</button></div>
 <div class="bk-tabs" role="group" aria-label="Pages"><button data-a="view" data-v="bake" aria-pressed="${view==='bake'}">Bake and bags</button><button data-a="view" data-v="menu" aria-pressed="${view==='menu'}">Prices and stock</button></div>
 ${view==='menu'?menu():` <div class="bk-head"><div><h1>${t}</h1>${mine?`<p class="just"><b>Order ${mine.id} for ${esc(mine.name)} just came in.</b> It’s counted in the bake list, and <a href="#o${mine.id}">the bag is here</a>.</p>`:sub?`<p>${sub}</p>`:''}</div><div class="bk-days" role="group" aria-label="Bake day">${NEXT.map(i=>`<button data-a="day" data-d="${i}" aria-pressed="${i===day}">${DAYS[i].slice(0,3)}<small>${SR.ordersFor(s,i).length}<i class="sr"> orders</i></small></button>`).join('')}</div></div>
 ${end?`<section class="bk-end"><p><b>${h.done} of ${h.bags}</b>bags picked up</p><p><b>${money(h.paid)}</b>taken: ${money(h.online)} online, ${money(h.counterPaid)} at the counter</p><p><b>${h.missed.length||'None'}</b>left behind${h.missed.length?`: ${h.missed.map(o=>esc(o.name)).join(', ')}`:''}</p></section>`:
 `<section class="bk-end"><p><b>${h.bags}</b>${h.bags===1?'bag':'bags'}${morning?`, ${h.bagged+h.done} ready`:' to fill'}</p><p><b>${money(h.paid)}</b>already paid</p><p><b>${money(h.owed)}</b>to take at the counter</p></section>`}
 <div class="bk-cols"><section class="bk-bake" aria-labelledby="bl"><div class="bk-sec"><h2 id="bl">Bake list</h2><button class="plain" data-a="print">Print it</button></div>
 <table><thead><tr><th scope="col">Bread</th><th scope="col">In bags</th><th scope="col">For the counter</th><th scope="col" class="tot">Bake</th>${shut?'':'<th scope="col">Left on the website</th><th scope="col"><span class="sr">Change</span></th>'}</tr></thead><tbody>${h.rows.map(r=>`<tr class="${r.stopped?'stopped':''}"><th scope="row">${r.p.name}</th><td data-l="In bags">${r.ordered}</td><td data-l="Counter">${r.p.counter+(shut?r.spare:0)}</td><td data-l="Bake" class="tot">${r.bake}</td>${shut?'':`<td data-l="Website"><span class="${r.left<6?'low':''}">${r.stopped?'Stopped':r.left||'Sold out'}</span></td><td class="acts">${r.more?`<button data-a="more" data-id="${r.p.id}">Bake ${r.more} more<span class="sr"> ${r.p.name}</span></button>`:''}<button data-a="stop" data-id="${r.p.id}">${r.stopped?'Sell online again':'Stop online orders'}<span class="sr"> for ${r.p.name}</span></button></td>`}</tr>`).join('')}</tbody></table>
 <p class="bk-note">${shut?'Loaves nobody ordered go to the counter.':'Whatever isn’t in a bag or kept for the counter is on sale on the website.'}</p>
 <div class="bk-msgs"><h2>Messages to customers</h2>${s.sent.length?`<p class="bk-note">Written for you as orders change. The demo doesn’t send them.</p>${s.sent.slice(0,5).map(m=>`<div class="bk-msg"><b>${esc(m.to)}</b><p>${esc(m.text)}</p></div>`).join('')}`:'<p class="bk-note">None yet. Each order, change and ready bag writes its own.</p>'}</div></section>
 <section class="bk-bags" aria-labelledby="bg"><div class="bk-sec"><h2 id="bg">Bags</h2><a class="plain" href="order.html">Add an order</a></div>${problem?`<p class="form-error" role="alert">${problem}</p>`:''}
 ${h.orders.length?wins.map(w=>`<h3>${w}</h3>${h.orders.filter(o=>o.win===w).map(bag).join('')}`).join(''):'<p class="bk-note">No orders for this day yet.</p>'}</section></div>`}`;
 problem='';
 function menu(){return `<div class="bk-head"><div><h1>Prices and stock</h1><p>Change anything here and the website follows. Orders already placed keep their price.</p></div></div>${problem?`<p class="form-error" role="alert">${problem}</p>`:''}
 <div class="bk-menu"><div class="bm-h" aria-hidden="true"><span></span><span>Price</span><span>Bake each time</span><span>For the counter</span><span></span></div>${PRODUCTS.map(x=>{const p=SR.now(s,x.id),f=(n,l,v,m)=>`<label><span>${l}</span><input data-f="${n}" data-id="${p.id}" inputmode="${m}" value="${v}" aria-label="${p.name}: ${l.toLowerCase()}"></label>`;return `<div class="bm ${p.off?'off':''}"><div class="bm-n"><img src="assets/${p.id}.webp" width="640" height="640" alt=""><div><b>${p.name}</b><small>${p.off?'Off the website':p.note}</small></div></div>${f('price','Price',(p.price/100).toFixed(2),'decimal')}${f('bake','Bake each time',p.bake,'numeric')}${f('counter','For the counter',p.counter,'numeric')}<button data-a="off" data-id="${p.id}">${p.off?'Put it back':'Take it off'}<span class="sr">: ${p.name}</span></button></div>`}).join('')}</div>`}
 function bag(o){const tot=o.total,owes=!o.paid;
  const act=o.state==='collected'?'<span class="st">Picked up</span>':o.state==='missed'?'<span class="st low">Not picked up</span>':!morning?'':o.state==='new'?`<button class="go" data-a="bag" data-id="${o.id}">Bag it<span class="sr">, order ${o.id}</span></button>`:`<button class="go full" data-a="hand" data-id="${o.id}">${owes?`Take ${money(tot)}, hand over`:'Hand over'}<span class="sr">, order ${o.id}</span></button>`;
  return `<article class="bag s-${o.state} ${o.mine?'mine':''}" id="o${o.id}" tabindex="-1"><div class="bag-h"><b>${esc(o.name)}</b><span>${o.id}</span></div><p>${PRODUCTS.filter(p=>o.items[p.id]).map(p=>`<span><b>${o.items[p.id]}</b> ${p.name}</span>`).join('')}</p>${o.note?`<p class="bag-n">${esc(o.note)}</p>`:''}<div class="bag-f"><span class="${owes?'owes':''}">${owes?`${money(tot)} to pay`:`Paid ${money(tot)}`}</span>${act}</div></article>`}}
main.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;let r={},note='';
 if(a==='print')return print();
 if(a==='view'){view=b.dataset.v}
 else if(a==='off'){r=SR.act('edit',{id,off:!SR.now(s,id).off});note='The website is updated.'}
 else if(a==='day'){day=+b.dataset.d;history.replaceState(null,'','bakery.html?day='+day)}
 else if(a==='reset'){SR.reset();day=T;view='bake';mark=0;history.replaceState(null,'','bakery.html');note='Started over.'}
 else if(a==='clock'){r=SR.act('clock');day=T;view='bake';mark=0;note='Time moved on.'}
 else if(a==='more'||a==='stop'){r=SR.act(a,{id,day});note=a==='more'?`${P[id].name}: more dough added. The website has them now.`:'The website is updated.'}
 else if(a==='bag'){r=SR.act('bag',{id});note='Bagged. A message is written.'}
 else if(a==='hand'){r=SR.act('hand',{id,took:true});note='Handed over.'}
 if(r.no)problem=r.no;const y=scrollY;draw();scrollTo(0,a==='clock'||a==='reset'||a==='view'?0:y);live.textContent=r.no||note;
 const sel=a==='view'?`[data-v=${view}]`:a==='day'?`[data-a=day][data-d="${day}"]`:a==='bag'?`[data-a=hand][data-id="${id}"]`:a==='hand'?'#o'+id:id?`[data-a="${a}"][data-id="${id}"]`:'[data-a=clock]';
 (main.querySelector(sel)||main.querySelector(id&&P[id]?`[data-id="${id}"]`:'[data-a=reset]'))?.focus({preventScroll:true})});
main.addEventListener('change',e=>{const i=e.target;if(!i.dataset.f)return;const was={...i.dataset},r=SR.act('edit',{id:was.id,[was.f]:i.value.replace('$','').trim()});problem=r.no||'';
 setTimeout(()=>{const at=r.no?was:{...document.activeElement.dataset};draw();live.textContent=r.no||`${P[was.id].name} updated. The website has it now.`;if(at.f)main.querySelector(`[data-f="${at.f}"][data-id="${at.id}"]`)?.focus();else if(at.a)main.querySelector(`[data-a="${at.a}"]${at.id?`[data-id="${at.id}"]`:''}${at.v?`[data-v="${at.v}"]`:''}`)?.focus()},0)});
addEventListener('storage',()=>{if(view==='bake')draw()});
draw();
})();
