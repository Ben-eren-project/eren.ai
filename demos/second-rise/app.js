'use strict';
(function(){
const {DAYS,DATES,NEXT,PRODUCTS,money}=SR,$=q=>document.querySelector(q);
const btn=$('.mobile-menu'),nav=$('.header nav');
if(btn){const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o));btn.setAttribute('aria-label',o?'Close menu':'Open menu')};
 btn.addEventListener('click',()=>set(!nav.classList.contains('open')));nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}})}
let s=SR.load(),b=SR.bag();
function badge(){const n=b?SR.count(b.items):0,x=$('.bagn');if(x){x.hidden=!n;x.textContent=n}
 const bar=$('.bagbar');if(bar){bar.hidden=!n;if(n)bar.querySelector('span').textContent=`${n} for ${DAYS[b.day]}, ${money(SR.total(b.items,s))}`;document.body.classList.toggle('has-bag',!!n)}}
if(document.body.dataset.page==='home'){
 const open=NEXT.filter(i=>!SR.closed(s,i)),tabs=$('.day-tabs'),panel=$('#day-panel');
 if(b&&!open.includes(b.day))b=SR.bag(null);
 let day=b?b.day:open[0];
 $('#next').textContent=DAYS[open[0]];
 tabs.innerHTML=open.map(i=>`<button type="button" role="tab" id="d${i}" data-d="${i}" aria-controls="day-panel">${DAYS[i].slice(0,3)}<span class="sr">${DAYS[i].slice(3)}</span></button>`).join('');
 const has=id=>b&&b.day===day?b.items[id]||0:0;
 const cards=()=>PRODUCTS.map(p=>SR.now(s,p.id)).filter(p=>p.days.includes(day)&&!p.off).map(p=>{const l=SR.left(s,p.id,day),q=Math.min(has(p.id),l);
  return `<article class="bread ${l?'':'gone'}"><img src="assets/${p.id}.webp" width="640" height="640" loading="lazy" alt="${p.name}"><div class="bread-h"><h3>${p.name}</h3><span>${money(p.price)}</span></div><p>${p.desc}</p><div class="bread-f"><span class="stock ${l<6?'low':''}">${l?(l<6?`Only ${l} left`:`${l} left`):'Sold out'}</span>${!l?'':q?`<div class="quantity"><button type="button" data-q="-1" data-id="${p.id}" aria-label="One less ${p.name}">−</button><output>${q}</output><button type="button" data-q="1" data-id="${p.id}" aria-label="One more ${p.name}" ${q<Math.min(l,SR.MAXEACH)?'':'disabled'}>+</button></div>`:`<button type="button" class="add" data-q="1" data-id="${p.id}">Add<span class="sr"> ${p.name}</span></button>`}</div></article>`}).join('');
 function draw(){[...tabs.children].forEach(t=>{const on=+t.dataset.d===day;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1});panel.setAttribute('aria-labelledby','d'+day);
  $('#week-h').textContent=`${DAYS[day]}’s bake`;$('#week-p').textContent=`${DATES[day]}. Order by 8 PM the night before.`;panel.innerHTML=`<div class="breads">${cards()}</div>`;badge()}
 const pick=d=>{day=d;draw()};
 tabs.addEventListener('click',e=>{const t=e.target.closest('[data-d]');if(t)pick(+t.dataset.d)});
 tabs.addEventListener('keydown',e=>{const i=open.indexOf(day),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:open.length-1}[e.key];if(n===undefined)return;e.preventDefault();pick(open[(n+open.length)%open.length]);$('#d'+day).focus()});
 panel.addEventListener('click',e=>{const t=e.target.closest('[data-q]');if(!t)return;const id=t.dataset.id,dq=t.dataset.q;if(!b||b.day!==day)b={day,items:{}};const n=(b.items[id]||0)+ +dq;if(n>0)b.items[id]=Math.min(n,SR.left(s,id,day),SR.MAXEACH);else delete b.items[id];b=SR.bag(SR.count(b.items)?b:null);draw();(panel.querySelector(`[data-id="${id}"][data-q="${dq}"]:not(:disabled)`)||panel.querySelector(`[data-id="${id}"]`))?.focus()});
 const fresh=()=>{s=SR.load();b=SR.bag();draw()};addEventListener('storage',fresh);addEventListener('pageshow',e=>{if(e.persisted)fresh()});
 draw();
}else badge();
document.addEventListener('touchstart',()=>{},{passive:true}); /* lets iPhones show a button being pressed */
})();
