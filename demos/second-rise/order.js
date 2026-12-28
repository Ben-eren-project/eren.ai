'use strict';
(function(){
const root=document.querySelector('#order-app'),top=document.querySelector('#order-top');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {DAYS,DATES,NEXT,P,PRODUCTS,money}=SR;
let s=SR.load(),edit=null,d;
const open=()=>NEXT.filter(i=>!SR.closed(s,i));
function fresh(){const b=SR.bag(),ok=b&&!SR.closed(s,b.day);d={day:ok?b.day:open()[0],items:ok?{...b.items}:{},win:'',name:'',contact:'',note:'',paid:true};trim()}
fresh();
const cutoff=day=>`${DAYS[(day+4)%5]==='Sunday'?'Tuesday':DAYS[(day+4)%5]} at 8 PM`;

/* ---------- the form ---------- */
function form(){
 top.hidden=false;const id=edit?edit.id:0;
 top.querySelector('h1').innerHTML=edit?`Change order ${edit.id}`:'Your bag';
 root.className='section order-layout';
 root.innerHTML=`<form id="of" class="order-main o" novalidate>
 <fieldset><legend>Which morning?</legend><div class="pick days">${NEXT.map(i=>`<label class="${SR.closed(s,i)?'off':''}"><input type="radio" name="day" value="${i}" ${i===d.day?'checked':''} ${SR.closed(s,i)?'disabled':''}><span><b>${DAYS[i]}</b>${SR.closed(s,i)?'Orders closed':DATES[i]}</span></label>`).join('')}</div><p class="hint" id="cut"></p></fieldset>
 <fieldset><legend>What goes in the bag?</legend><div id="rows"></div></fieldset>
 <fieldset><legend>When will you come by?</legend><div class="pick" id="wins"></div></fieldset>
 <fieldset><legend>Whose name goes on it?</legend><div class="two"><div><label for="name">Name</label><input id="name" maxlength="70" autocomplete="off" value="${esc(d.name)}"></div><div><label for="contact">Phone or email</label><input id="contact" maxlength="100" autocomplete="off" value="${esc(d.contact)}"></div></div><p class="hint">Make one up. It’s a demo, and it stays in this browser.</p><label for="note">Anything we should know? <i>Optional</i></label><input id="note" maxlength="200" autocomplete="off" value="${esc(d.note)}"></fieldset>
 ${edit&&edit.paid?'<p class="hint">This order is paid. If the total changes, we’ll charge or refund the difference.</p>':`<fieldset><legend>How would you like to pay?</legend><div class="pick pay"><label><input type="radio" name="pay" value="now"><span><b>Pay now</b>Grab the bag and go</span></label><label id="later"><input type="radio" name="pay" value="later"><span><b>Pay at pickup</b><i></i></span></label></div></fieldset>`}
 <p class="form-error" id="err" role="alert"></p>
 <button class="button" type="submit" id="go"></button>${edit?'<button type="button" class="plain" id="back">Keep it as it was</button>':''}
 </form>
 <aside class="order-summary"><h2>The total</h2><div id="bag" aria-live="polite"></div><div class="total-row"><span>Total, tax included</span><strong id="sum"></strong></div><p id="when"></p></aside>`;
 paint(id)}
function paint(){
 const id=edit?edit.id:0;
 const rows=root.querySelector('#rows');
 rows.innerHTML=PRODUCTS.map(p=>SR.now(s,p.id)).filter(p=>p.days.includes(d.day)&&(!p.off||d.items[p.id])).map(p=>{const l=SR.left(s,p.id,d.day,id),q=d.items[p.id]||0;
  return `<div class="order-row ${l?'':'gone'}"><img src="assets/${p.id}.webp" width="640" height="640" alt=""><div><h3>${p.name}</h3><p>${p.desc}</p></div><div class="buy"><span class="price">${money(p.price)}</span><span class="stock ${l<6?'low':''}">${l?(l<6?`Only ${l} left`:`${l} left`):'Sold out'}</span></div>${l?`<div class="quantity"><button type="button" data-q="-1" data-id="${p.id}" aria-label="One less ${p.name}" ${q?'':'disabled'}>−</button><output aria-label="Quantity of ${p.name}">${q}</output><button type="button" data-q="1" data-id="${p.id}" aria-label="One more ${p.name}" ${q<Math.min(l,SR.MAXEACH)?'':'disabled'}>+</button></div>`:'<div class="quantity none"></div>'}</div>`}).join('');
 const w=SR.windows(d.day,d.items);if(!w.includes(d.win))d.win=w[0];
 root.querySelector('#wins').innerHTML=w.map(x=>`<label><input type="radio" name="win" value="${x}" ${x===d.win?'checked':''}><span><b>${x}</b></span></label>`).join('');
 const total=SR.total(d.items,s),must=total>SR.PREPAY;
 const later=root.querySelector('#later');if(later){if(must)d.paid=true;later.classList.toggle('off',must);later.querySelector('input').disabled=must;later.querySelector('i').textContent=must?'Not for orders over $40':'Cash or card at the counter';root.querySelector(`[name=pay][value=${d.paid?'now':'later'}]`).checked=true}
 root.querySelector('#cut').textContent=`Order, change or cancel until ${cutoff(d.day)}.`;
 const has=PRODUCTS.map(p=>SR.now(s,p.id)).filter(p=>d.items[p.id]);if(!edit)SR.bag(has.length?{day:d.day,items:d.items}:null);
 root.querySelector('#bag').innerHTML=has.length?has.map(p=>`<div class="bag-row"><span>${d.items[p.id]} × ${p.name}</span><span>${money(p.price*d.items[p.id])}</span></div>`).join(''):'<p>Nothing in it yet.</p>';
 root.querySelector('#sum').textContent=money(total);root.querySelector('#when').textContent=`${DAYS[d.day]}, ${DATES[d.day]}, ${d.win}. 214 Mill Street.`;
 root.querySelector('#go').textContent=edit?'Save the changes':!has.length?'Choose something first':d.paid?`Pay ${money(total)}`:'Place my order'}
function read(){for(const f of ['name','contact','note']){const e=root.querySelector('#'+f);if(e)d[f]=e.value}}
function fail(r){root.querySelector('#err').textContent=r.no;const f=r.at==='name'?'#name':r.at==='contact'?'#contact':null;root.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));if(f){const e=root.querySelector(f);e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','err');e.focus()}}
function trim(){let cut=[];for(const p of PRODUCTS){const q=d.items[p.id]||0,l=SR.left(s,p.id,d.day,edit?edit.id:0);if(q>l){if(l)d.items[p.id]=l;else delete d.items[p.id];cut.push(p.name)}}return cut}
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.q){read();const id=b.dataset.id,n=(d.items[id]||0)+ +b.dataset.q;if(n>0)d.items[id]=n;else delete d.items[id];root.querySelector('#err').textContent='';paint();const again=root.querySelector(`[data-id="${id}"][data-q="${b.dataset.q}"]`);(again&&!again.disabled?again:root.querySelector(`[data-id="${id}"]:not(:disabled)`))?.focus()}
 if(b.id==='back')show(edit.id);
 if(b.id==='change'){const o=SR.find(s,cur);edit=o;d={day:o.day,items:{...o.items},win:o.win,name:o.name,contact:o.contact,note:o.note,paid:o.paid};form();toTop()}
 if(b.id==='cancel'){b.hidden=true;const y=root.querySelector('#sure');y.hidden=false;y.querySelector('button').focus()}
 if(b.id==='keep')show(cur);
 if(b.id==='yes'){const r=SR.act('cancel',{id:cur});s=SR.load();gone(r)}
 if(b.id==='another'){edit=null;history.replaceState(null,'','order.html');fresh();form();toTop()}});
root.addEventListener('change',e=>{const t=e.target;read();
 if(t.name==='day'){d.day=+t.value;const cut=trim();paint();root.querySelector('#err').textContent=cut.length?`Taken out of your bag for ${DAYS[d.day]}: ${cut.join(', ').toLowerCase()}.`:''}
 if(t.name==='win'){d.win=t.value;paint();root.querySelector(`[name=win][value="${d.win}"]`).focus()}
 if(t.name==='pay'){d.paid=t.value==='now';paint()}});
root.addEventListener('submit',e=>{e.preventDefault();read();s=SR.load();const r=SR.check(s,{...d,paid:d.paid||(edit&&edit.paid)},edit?edit.id:0);if(r.no)return fail(r);
 if(edit){const x=SR.act('change',{id:edit.id,...d});if(x.no)return fail(x);s=SR.load();edit=null;return show(x.order.id,true)}
 if(d.paid)return payBox();place()});
function place(){const r=SR.act('place',d);s=SR.load();if(r.no){paint();return fail(r)}SR.bag(null);show(r.order.id,true)}

/* ---------- pretend checkout: no card box, on purpose ---------- */
const box=document.createElement('dialog');box.className='paybox';box.setAttribute('aria-labelledby','pb');document.body.append(box);
function payBox(){box.innerHTML=`<h2 id="pb">${money(SR.total(d.items,s))}</h2><p>In a real shop, the bakery’s own card checkout opens here, such as Square. This demo skips it and never asks for a card.</p><button class="button" value="ok">Pretend it’s paid</button><button class="plain" value="no">Go back</button>`;box.showModal()}
box.addEventListener('click',e=>{const v=e.target.closest('button')?.value;if(e.target===box||v)box.close();if(v==='ok')place()});

/* ---------- your order ---------- */
let cur=0;
function show(id,isNew){
 s=SR.load();const o=SR.find(s,id);if(!o){edit=null;return form()}
 cur=o.id;edit=null;top.hidden=true;history.replaceState(null,'','order.html?order='+o.id);
 const total=o.total,can=!SR.closed(s,o.day)&&o.state==='new';
 const line={new:can?`We’ll bake it for ${DAYS[o.day]} and have it behind the counter.`:'Orders are closed and your bread is on tonight’s list.',bagged:`It’s bagged and behind the counter until ${SR.LAST[o.day]}.`,collected:'Picked up. Enjoy it.',missed:'We held it until closing and it wasn’t picked up. Call us and we’ll sort it out.'}[o.state];
 const msg=s.sent.find(m=>m.id===o.id);
 root.className='section done';
 root.innerHTML=`<div class="done-copy" data-m="arrive"><h1 tabindex="-1">${{new:'It’s got your name on it',bagged:'Your bag is ready',collected:'All yours',missed:'We missed you'}[o.state]}</h1><p class="lead">${line}</p>
 <div class="done-act">${can?'<button class="button" id="change">Change it</button><button class="plain" id="cancel">Cancel the order</button>':''}<button class="plain" id="another">Order another bag</button></div>
 <div id="sure" hidden><p>Cancel order ${o.id}?${o.paid?` We’ll refund ${money(total)}.`:''}</p><button class="button" id="yes">Yes, cancel it</button><button class="plain" id="keep">Keep it</button></div>
 ${msg?`<div class="msg"><span>The message this customer would get. The demo doesn’t send it.</span><p>${esc(msg.text)}</p></div>`:''}</div>
 <div class="done-side"><div class="ticket"><div class="tk-no">${o.id}</div><div class="tk-name">${esc(o.name)}</div><div class="tk-when">${DAYS[o.day]}, ${DATES[o.day]}<br>${o.win}</div><ul>${PRODUCTS.filter(p=>o.items[p.id]).map(p=>`<li><b>${o.items[p.id]}</b>${p.name}</li>`).join('')}</ul>${o.note?`<p class="tk-note">${esc(o.note)}</p>`:''}<div class="tk-pay">${o.paid?`${money(total)}, paid`:`${money(total)} to pay at pickup`}</div></div>
 <a class="see" href="bakery.html?day=${o.day}&order=${o.id}"><b>Now see what the baker sees</b>Your order is already on the bake list.</a></div>`;
 toTop();if(isNew)root.querySelector('h1').focus({preventScroll:true})}
function gone(r){top.hidden=true;history.replaceState(null,'','order.html');root.className='section done';root.innerHTML=`<div class="done-copy" data-m="arrive"><h1 tabindex="-1">${r.no?'Too late for that one':'Canceled'}</h1><p class="lead">${r.no||'The bread is back on sale for someone else.'}</p><div class="done-act"><button class="button" id="another">Start a new bag</button></div></div>`;root.querySelector('h1').focus()}
function toTop(){scrollTo({top:0,behavior:'instant'})}
addEventListener('storage',()=>{s=SR.load();if(cur&&root.classList.contains('done')&&SR.find(s,cur))show(cur);else if(root.querySelector('#of')){read();const cut=trim();paint();if(cut.length)root.querySelector('#err').textContent=`Someone got there first: ${cut.join(', ').toLowerCase()}.`}});
const want=+new URLSearchParams(location.search).get('order');
want&&SR.find(s,want)?show(want):form();
})();
