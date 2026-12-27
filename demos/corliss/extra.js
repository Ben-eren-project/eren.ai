// The bundle owns data, validation and persistence. This layer only handles presentation.
(() => {
 const get=(s,root=document)=>root.querySelector(s)
 const watch=(el,fn)=>{new MutationObserver(fn).observe(el,{childList:true,subtree:true});fn()}
 const heads=get('#heads')
 if(heads)heads.addEventListener('input',()=>get('[for=heads]:is(output)').value=heads.value)
 const check=get('#check'),toggle=get('[data-pm]')
 if(check){
   const narrow=matchMedia('(max-width:820px)')
   function show(open){
     check.classList.toggle('open',open)
     toggle.setAttribute('aria-expanded',String(open))
     if(open){
       check.setAttribute('role','dialog')
       check.setAttribute('aria-label','Guest check')
       check.setAttribute('aria-modal','true')
       get('.shut').focus()
     }else{
       check.removeAttribute('role')
       check.removeAttribute('aria-modal')
       toggle.focus({preventScroll:true})
     }
   }
   toggle.onclick=()=>show(true)
   get('.shut').onclick=()=>show(false)

   document.addEventListener('click',e=>{if(check.classList.contains('open')&&!check.contains(e.target)&&!toggle.contains(e.target)&&e.target.isConnected)show(false)})
   document.addEventListener('keydown',e=>{
     if(!check.classList.contains('open'))return
     if(e.key==='Escape')show(false)
     if(e.key==='Tab'){
       const focus=[...check.querySelectorAll('a,button')]
       if(e.shiftKey&&document.activeElement===focus[0]){e.preventDefault();focus.at(-1).focus()}
       else if(!e.shiftKey&&document.activeElement===focus.at(-1)){e.preventDefault();focus[0].focus()}
     }
   })
   const adjust=()=>document.documentElement.style.setProperty('--menubar',get('[data-mb]').offsetHeight+18+'px')
   new ResizeObserver(adjust).observe(get('[data-mb]'))
   adjust()
   const jump=get('.jump'),picker=get('button',jump),nav=get('nav',jump)
   function expand(open){
     jump.classList.toggle('open',open)
     picker.setAttribute('aria-expanded',String(open))
   }
   picker.onclick=()=>expand(!jump.classList.contains('open'))
   document.addEventListener('click',e=>{if(!picker.contains(e.target))expand(false)})
   jump.onkeydown=e=>{if(e.key==='Escape'){expand(false);picker.focus()}}
   nav.onclick=e=>{if(narrow.matches&&e.target.closest('a'))picker.focus({preventScroll:true})}
   const selected=()=>{picker.textContent=get('[aria-current]',nav)?.textContent||nav.firstChild.textContent}
   new MutationObserver(selected).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']})
   selected()
 }

 const heroCount=get('.tag [data-left]')
 if(heroCount)watch(heroCount,()=>heroCount.classList.toggle('three',heroCount.textContent.length>2))
 const sv=get('#sv')
 watch(get('[data-a]',sv),()=>{
   const out=get('output',sv),button=get('button[type=submit]',sv)
   if(out&&button){
     const label=+out.value===1?'Save me one':'Save them'
     if(button.textContent!==label)button.textContent=label
   }
 })
})()

