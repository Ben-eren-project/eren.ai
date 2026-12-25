/* Home: the three steps of one job. Without this file all three show, one under the other. */
(function(){
 var root=document.getElementById('one-job');if(!root)return;
 var tabs=[].slice.call(root.querySelectorAll('[role=tab]'));
 function show(n,focus){tabs.forEach(function(t,i){var on=i===n;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});if(focus)tabs[n].focus({preventScroll:true});}
 tabs.forEach(function(t,i){
  t.addEventListener('click',function(){show(i);});
  t.addEventListener('keydown',function(e){var k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(k===undefined)return;e.preventDefault();show((k+tabs.length)%tabs.length,true);});
 });
 root.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b)return;show(+b.dataset.go-1,true);var y=tabs[0].getBoundingClientRect().top;if(y<0)scrollBy({top:y-90,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
 /* point at a fact and the words it came from light up, and the other way round */
 function light(e){var f=e.type==='mouseover'?(e.target.closest('[data-f]')||{dataset:{}}).dataset.f:null;root.querySelectorAll('[data-f]').forEach(function(x){x.classList.toggle('hot',x.dataset.f===f);});}
 root.addEventListener('mouseover',light);root.addEventListener('mouseleave',light);
 root.classList.add('on');show(0);
})();
