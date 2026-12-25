/* Sundvall Roofing & Exteriors — FICTIONAL company and records, made by Eren for demonstration.
   Demo clock: Tuesday 18 May 2027, 7:00 a.m. Everything on screen is derived from this file by derive.js. */
const SEED = (() => {
  const NOW = '2027-05-18T07:00:00';
  const company = { name:'Sundvall Roofing & Exteriors', short:'Sundvall', founded:1987, base:'Rockford, Illinois', phone:'(815) 555-0142', email:'office@sundvall.example', license:'Fictional licence no.', targetMargin:.38, depositPct:.30 };
  const employees = [
    ['E01','Karin Sundvall','Owner','Office'],['E02','Paul Reyes','General manager','Office'],
    ['E03','Tess Lindahl','Sales, west and Rockford','Sales'],['E04','Marcus Bell','Sales, north and Roscoe','Sales'],['E05','Owen Pratt','Sales, Belvidere and east','Sales'],
    ['E06','Nadia Haddad','Project manager','Production'],['E07','Joel Kowalski','Project manager','Production'],
    ['E08','Ruth Amaya','Office manager','Office'],['E09','Colin Frye','Scheduling and permits','Office'],['E10','Bea Nakamura','Accounts','Office'],
    ['E11','Luis Ortega','Service technician','Service'],
  ].map(([id,name,role,team])=>({id,name,role,team}));
  const crews = [
    {id:'C1',name:'Ortiz crew',lead:'Ramon Ortiz',size:6,skill:'roof'},{id:'C2',name:'Dahl crew',lead:'Erik Dahl',size:6,skill:'roof'},
    {id:'C3',name:'Mercer crew',lead:'Tyrell Mercer',size:5,skill:'roof'},{id:'C4',name:'Vega crew',lead:'Sonia Vega',size:4,skill:'siding'},
    {id:'C5',name:'Gutter crew',lead:'Pete Halloran',size:3,skill:'gutter'},
  ];
  // Fictional forecast for the week
  const weather = [['2027-05-17',74,10,'Clear'],['2027-05-18',76,10,'Clear'],['2027-05-19',78,20,'Cloud'],['2027-05-20',66,85,'Rain, wind 30 mph'],['2027-05-21',63,55,'Rain until noon'],['2027-05-24',70,10,'Clear'],['2027-05-25',73,15,'Clear'],['2027-05-26',75,20,'Cloud'],['2027-05-27',77,15,'Clear'],['2027-05-28',79,20,'Clear']].map(([date,hi,rain,text])=>({date,hi,rain,text}));
  /* Fictional price book. cost = what Sundvall pays, per unit. Price = cost / (1 - target margin). */
  const priceBook = {
    ARCH:{name:'Architectural shingles',unit:'sq',cost:168}, IMPACT:{name:'Impact-rated shingles, Class 4',unit:'sq',cost:226}, SLATE:{name:'Composite slate',unit:'sq',cost:548}, METAL:{name:'Standing seam steel, 24 ga',unit:'sq',cost:612}, CEDAR:{name:'Cedar shakes',unit:'sq',cost:590},
    LABOR:{name:'Install labor',unit:'sq',cost:132}, LABORX:{name:'Install labor, slate or metal',unit:'sq',cost:265}, TEAR:{name:'Tear-off and haul',unit:'sq',cost:62},
    ICE:{name:'Ice and water membrane',unit:'sq',cost:71}, UNDER:{name:'Synthetic underlayment',unit:'sq',cost:14}, DRIP:{name:'Drip edge',unit:'ft',cost:2.6}, RIDGE:{name:'Ridge vent and caps',unit:'ft',cost:9.5}, FLASH:{name:'Step and chimney flashing',unit:'job',cost:640}, DECK:{name:'Replacement decking',unit:'sheet',cost:88}, PERMIT:{name:'Permit',unit:'job',cost:185}, DUMP:{name:'Dumpster',unit:'job',cost:520},
    GUT:{name:'6 in. seamless gutter',unit:'ft',cost:7.9}, DOWN:{name:'Downspout, 3 x 4 in.',unit:'ft',cost:6.4}, GUARD:{name:'Gutter guard',unit:'ft',cost:7.2},
    LAP:{name:'Fiber cement lap siding',unit:'sq',cost:392}, SIDELAB:{name:'Siding labor',unit:'sq',cost:318}, WRAP:{name:'House wrap and trim',unit:'sq',cost:96}, SERVICE:{name:'Service visit and repair',unit:'job',cost:410},
  };
  const roof=(sq,o={})=>{const m=o.m||'ARCH',w=Math.round(sq*(o.waste||1.12)*10)/10;return [[m,w],[m==='SLATE'||m==='METAL'?'LABORX':'LABOR',sq],['TEAR',sq],['ICE',Math.round(sq*.22)],['UNDER',Math.round(sq*.8)],['DRIP',Math.round(sq*8.5)],['RIDGE',Math.round(sq*2.4)],['FLASH',1],['DUMP',1],['PERMIT',1],...(o.x||[])];};
  const gut=(ft,guard)=>[['GUT',ft],['DOWN',Math.round(ft*.42)],...(guard?[['GUARD',ft]]:[])];
  const side=(sq)=>[['LAP',Math.round(sq*1.1)],['SIDELAB',sq],['WRAP',sq],['PERMIT',1],['DUMP',1]];
  // id, name, street (fictional), town, phone, source
  const customers = [
    ['K01','Helen and David Okafor','418 Larkmoor Lane','Roscoe','0111','Referral'],['K02','Priya Raman','2207 Fennel Court','Rockford','0112','Website'],['K03','Walter Lindgren','90 Old Creamery Road','Byron','0113','Repeat customer'],
    ['K04','Michelle Tran','1316 Hollis Bend','Loves Park','0114','Website'],['K05','Greg and Ana Foster','77 Starling Way','Belvidere','0115','Yard sign'],['K06','Lorraine Beck','3521 Quarry Glen','Rockford','0116','Referral'],
    ['K07','Samir Aziz','640 Bluestem Trail','Machesney Park','0117','Website'],['K08','Joan Petrie','12 Orchard Rise','Roscoe','0118','Phone'],['K09','Kevin Marsh','2904 Cutler Mill Road','Belvidere','0119','Website'],
    ['K10','Tomas and Rae Novak','815 Hazel Ridge','Rockton','0120','Referral'],['K11','Diane Hutchins','4410 Sable Oaks','Rockford','0121','Website'],['K12','Rob Castellano','268 Thistle Down','Cherry Valley','0122','Yard sign'],
    ['K13','Margaret Eze','1905 Willet Street','Rockford','0123','Website'],['K14','Phil and Jo Sandoval','53 Kettle Moraine Court','Rockton','0124','Repeat customer'],['K15','Aaron Whitfield','730 Copper Beech','Loves Park','0125','Website'],
    ['K16','Yolanda Price','1128 Harrier Lane','Belvidere','0126','Phone'],['K17','Stan Jurkowski','306 Limestone Pass','Byron','0127','Referral'],['K18','Emily Forsberg','2250 Teasel Field','Roscoe','0128','Website'],
    ['K19','Daniel Cho','914 Merganser Drive','Machesney Park','0129','Website'],['K20','Anita Bloom','4802 Copse Hill','Rockford','0130','Referral'],['K21','Harold Vance','61 Sexton Row','Rockford','0131','Phone'],
    ['K22','Nicole Arden','3377 Plover Court','Cherry Valley','0132','Website'],['K23','J. Pruitt','1640 Garnet Avenue','Rockford','0133','Phone'],
  ].map(([id,name,street,town,p,source])=>({id,name,street,town,state:'IL',phone:'(815) 555-'+p,email:name.split(' ').pop().toLowerCase()+'@mail.example',source}));
  // deals. stage 1..10. lines => estimate. sent date if sent.
  const deals = [
    {id:'D01',k:'K02',rep:'E03',stage:'Customer review',title:'Roof replacement, impact shingles',sent:'2027-05-06',lines:roof(31.5,{m:'IMPACT'}).concat(gut(188,true)),insurance:true,last:'2027-05-07'},
    {id:'D02',k:'K03',rep:'E03',stage:'Customer review',title:'Farmhouse roof, standing seam',sent:'2027-05-11',lines:roof(38,{m:'METAL',waste:1.08}),last:'2027-05-14'},
    {id:'D03',k:'K13',rep:'E03',stage:'Estimate sent',title:'Roof replacement',sent:'2027-05-14',lines:roof(24),insurance:true,last:'2027-05-14'},
    {id:'D04',k:'K10',rep:'E04',stage:'Estimate sent',title:'Siding and gutters',sent:'2027-05-13',lines:side(22).concat(gut(164)),last:'2027-05-13'},
    {id:'D05',k:'K16',rep:'E05',stage:'Estimate sent',title:'Roof replacement',sent:'2027-05-04',lines:roof(27),last:'2027-05-04'},
    {id:'D06',k:'K20',rep:'E03',stage:'Estimate preparation',title:'Composite slate roof',lines:roof(34,{m:'SLATE'}),last:'2027-05-17'},
    {id:'D07',k:'K12',rep:'E05',stage:'Estimate preparation',title:'Roof and gutters',lines:roof(29).concat(gut(172)),insurance:true,last:'2027-05-15'},
    {id:'D08',k:'K17',rep:'E03',stage:'Inspection completed',title:'Storm inspection, hail',lines:roof(26),guess:true,insurance:true,last:'2027-05-17'},
    {id:'D09',k:'K18',rep:'E04',stage:'Inspection scheduled',title:'Storm inspection, wind',lines:roof(30),guess:true,insurance:true,last:'2027-05-16'},
    {id:'D10',k:'K19',rep:'E04',stage:'Inspection scheduled',title:'Leak at chimney',lines:[['SERVICE',1],['FLASH',1]],guess:true,last:'2027-05-17'},
    {id:'D11',k:'K22',rep:'E05',stage:'Inspection scheduled',title:'Siding replacement',lines:side(25),guess:true,last:'2027-05-15'},
    {id:'D12',k:'K21',rep:'E03',stage:'Contact attempted',title:'Gutters pulling away',lines:gut(140),guess:true,last:'2027-05-15'},
    {id:'D13',k:'K15',rep:'E04',stage:'New inquiry',title:'Hail damage, wants inspection',lines:roof(25),guess:true,insurance:true,received:'2027-05-16T19:42:00',last:null},
    {id:'D14',k:'K11',rep:'E03',stage:'Contract signed',title:'Roof replacement',sent:'2027-05-03',signed:'2027-05-14',lines:roof(28.5),insurance:true,last:'2027-05-14'},
  ];
  /* The Okafor house, measured. Plan coordinates in metres, z towards the street. The website renders, the roof plan and the estimate all use this one house. */
  const house = (()=>{const f=(id,name,pts,pitch,mat)=>{let a=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1];});a=Math.abs(a)/2;const sf=a*Math.sqrt(1+(pitch/12)**2)*10.7639;return {id,name,pts,pitch,mat,sqft:Math.round(sf)};};
    const facets=[f('A','Rear main',[[-7.42,-4.67],[7.42,-4.67],[7.42,0],[-7.42,0]],8,'shingle'),f('B','Front main',[[-7.42,0],[7.42,0],[7.42,4.67],[6.905,4.67],[4.3,1.087],[1.695,4.67],[-7.42,4.67]],8,'shingle'),f('C','Gable, left',[[4.3,1.087],[4.3,6.78],[1.62,6.78],[1.62,4.67],[1.695,4.67]],11,'shingle'),f('D','Gable, right',[[4.3,1.087],[4.3,6.78],[6.98,6.78],[6.98,4.67],[6.905,4.67]],11,'shingle'),f('E','Garage, rear',[[-13.98,-3.58],[-7.42,-3.58],[-7.42,.3],[-13.98,.3]],8,'shingle'),f('F','Garage, front',[[-13.98,.3],[-7.42,.3],[-7.42,4.18],[-13.98,4.18]],8,'shingle'),f('P','Porch',[[-6.7,4.25],[1.62,4.25],[1.62,6.55],[-6.7,6.55]],2.9,'metal')];
    const squares=Math.round(facets.filter(x=>x.mat==='shingle').reduce((s,x)=>s+x.sqft,0)/10)/10;
    const eaves=[14.84,9.115+.515,2.11*2,6.56*2,8.32].reduce((a,b)=>a+b,0);return {facets,squares,gutterFt:Math.round(eaves*3.28084)};})();
  // projects: days are the crew's booked install days. actual = cost booked so far, by share of estimate cost per line group
  const projects = [
    {id:'P201',k:'K01',title:'Roof replacement and gutters',pm:'E06',rep:'E04',crew:'C1',status:'In progress',days:['2027-05-17','2027-05-18','2027-05-19'],lines:roof(house.squares).concat(gut(house.gutterFt)),insurance:true,done:.40,cost:.43,delivery:'confirmed',changes:[{id:'CO-1',text:'Replace 9 sheets of soft decking, rear slope',lines:[['DECK',9]],status:'Approved by the customer May 17'}],paid:['dep']},
    {id:'P202',k:'K04',title:'Roof replacement',pm:'E07',rep:'E04',crew:'C2',status:'In progress',days:['2027-05-17','2027-05-18'],lines:roof(22.5),done:.65,cost:.66,delivery:'confirmed',paid:['dep']},
    {id:'P203',k:'K05',title:'Roof replacement',pm:'E06',rep:'E05',crew:'C2',status:'Scheduled',days:['2027-05-19','2027-05-20'],lines:roof(27.5),insurance:true,done:0,cost:0,delivery:'confirmed',paid:['dep']},
    {id:'P204',k:'K06',title:'Impact shingle roof',pm:'E07',rep:'E03',crew:'C3',status:'Scheduled',days:['2027-05-20','2027-05-21'],lines:roof(30,{m:'IMPACT'}),insurance:true,done:0,cost:0,delivery:'unconfirmed',paid:['dep']},
    {id:'P205',k:'K07',title:'Roof repair, rear slope',pm:'E07',rep:'E04',crew:'C3',status:'In progress',days:['2027-05-18'],lines:roof(9),done:0,cost:0,delivery:'confirmed',paid:['dep']},
    {id:'P206',k:'K08',title:'Fiber cement siding',pm:'E06',rep:'E04',crew:'C4',status:'In progress',days:['2027-05-17','2027-05-18','2027-05-19','2027-05-20','2027-05-21','2027-05-24'],lines:side(24),done:.30,cost:.39,delivery:'confirmed',paid:['dep']},
    {id:'P207',k:'K09',title:'Gutters and guards',pm:'E07',rep:'E05',crew:'C5',status:'Scheduled',days:['2027-05-18'],lines:gut(182,true),done:0,cost:0,delivery:'confirmed',paid:['dep']},
    {id:'P208',k:'K14',title:'Roof replacement',pm:'E06',rep:'E04',crew:'C1',status:'Scheduled',days:['2027-05-24','2027-05-25'],lines:roof(31),done:0,cost:0,delivery:'confirmed',paid:['dep']},
    {id:'P198',k:'K20',title:'Garage roof',pm:'E07',rep:'E03',crew:'C3',status:'Complete',days:['2027-04-20'],lines:roof(8.5),done:1,cost:.97,paid:['dep'],finalDue:'2027-05-08'},
    {id:'P199',k:'K21',title:'Porch roof, metal',pm:'E07',rep:'E03',crew:'C2',status:'Complete',days:['2027-04-29'],lines:roof(6,{m:'METAL'}),done:1,cost:1.08,paid:['dep'],finalDue:'2027-05-21'},
  ];
  const appointments = [
    {t:'2027-05-18T09:00',k:'K18',who:'E04',what:'Storm inspection'},{t:'2027-05-18T11:30',k:'K19',who:'E11',what:'Chimney leak visit'},{t:'2027-05-18T14:00',k:'K22',who:'E05',what:'Siding measure'},{t:'2027-05-18T16:00',k:'K03',who:'E03',what:'Proposal review at the house'},
  ];
  // prior work, used by the AI record check
  const history = [{k:'K23',date:'2019-08-14',what:'Gutter repair, rear',amount:460}];
  const events = [
    {k:'K01',t:'2027-05-17T16:42',who:'Ramon Ortiz',what:'Uploaded 14 photos: rear slope torn off, decking exposed'},{k:'K01',t:'2027-05-17T13:20',who:'Helen Okafor',what:'Approved change order CO-1 by text'},{k:'K01',t:'2027-05-17T12:05',who:'Nadia Haddad',what:'Sent change order CO-1: 9 sheets of decking'},{k:'K01',t:'2027-05-17T07:10',who:'Ramon Ortiz',what:'Crew on site, tarps down, tear-off started'},{k:'K01',t:'2027-05-13T10:30',who:'Colin Frye',what:'Permit approved by the village'},{k:'K01',t:'2027-04-29T15:15',who:'Helen Okafor',what:'Signed the contract and paid the deposit'},{k:'K01',t:'2027-04-22T11:00',who:'Marcus Bell',what:'Met the insurer’s adjuster on site to discuss the damage'},{k:'K01',t:'2027-04-14T17:30',who:'Marcus Bell',what:'Inspected the roof: hail bruising on the south and west slopes'},
  ];
  const inquiry = {id:'Q88',t:'2027-05-18T06:38',via:'Website form',name:'Joanna Pruitt',phone:'(815) 555-0176',email:'joanna.pruitt@mail.example',text:"Hi, we had some hail damage during the storm last week, and I've noticed a few shingles missing on the back side of our house. We're located in Rockford and would like someone to come out and inspect the roof. We're also considering replacing our gutters while we're having the work done. I'm generally available after 3 p.m. on weekdays."};
  /* Completed jobs Jan–Apr 2027: roof squares per job, generated from a fixed seed. Priced by the same estimator. */
const closed = (()=>{let r=7;const n=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;return [['01',6],['02',7],['03',16],['04',24]].map(([m,c])=>[m,Array.from({length:c},()=>Math.round((16+n()*20)*2)/2)]);})();
  return {house,NOW,company,employees,crews,weather,priceBook,customers,deals,projects,appointments,history,events,inquiry,closed,roof,gut,side};
})();
/* Every number the mockups show comes from here. */
const D = (() => {
  const S=SEED, PB=S.priceBook, now=new Date(S.NOW), day=864e5, today=S.NOW.slice(0,10);
  const cust=Object.fromEntries(S.customers.map(c=>[c.id,c])), emp=Object.fromEntries(S.employees.map(e=>[e.id,e])), crew=Object.fromEntries(S.crews.map(c=>[c.id,c]));
  const r2=n=>Math.round(n*100)/100;
  const cost=l=>r2(l.reduce((s,[k,q])=>s+PB[k].cost*q,0));
  const sell=(l,m=S.company.targetMargin)=>Math.round(cost(l)/(1-m)/5)*5;
  const wx=Object.fromEntries(S.weather.map(w=>[w.date,w]));
  const age=d=>Math.floor((new Date(today+'T00:00')-new Date(d.slice(0,10)+'T00:00'))/day);
  const deals=S.deals.map(d=>({...d,cust:cust[d.k],repN:emp[d.rep].name,value:sell(d.lines),cost:cost(d.lines),ageSent:d.sent?age(d.sent):null,quiet:d.last?age(d.last):null}));
  const projects=S.projects.map(p=>{const base=sell(p.lines),co=(p.changes||[]).reduce((s,c)=>s+sell(c.lines),0),estCost=cost(p.lines)+(p.changes||[]).reduce((s,c)=>s+cost(c.lines),0);const contract=base+co,deposit=Math.round(base*S.company.depositPct/5)*5;const actual=r2(estCost*p.cost);
    // forecast at completion: spent so far plus what the unfinished share should cost
    const forecast=p.done>=1?actual:r2(actual+estCost*(1-p.done)); 
    return {...p,cust:cust[p.k],crewN:crew[p.crew].name,pmN:emp[p.pm].name,base,co,contract,deposit,balance:contract-deposit,estCost,actual,forecast,marginPlan:1-estCost/contract,marginNow:1-forecast/contract};});
  const invoices=projects.filter(p=>p.status==='Complete').map(p=>({p,amount:p.balance,due:p.finalDue,late:age(p.finalDue)}));
  const RAIN=50;
  // a roof install day at or above 50% rain can't be opened up
  const wet=projects.filter(p=>['C1','C2','C3'].includes(p.crew)&&p.status!=='Complete').map(p=>({p,days:p.days.filter(d=>d>=today&&wx[d]&&wx[d].rain>=RAIN)})).filter(x=>x.days.length);
  const open=deals.filter(d=>!['Won','Lost'].includes(d.stage));
  const sentOpen=deals.filter(d=>['Estimate sent','Customer review'].includes(d.stage));
  const stale=sentOpen.filter(d=>d.quiet>=7);
  const unc=projects.filter(p=>p.delivery==='unconfirmed'&&p.status==='Scheduled');
  const waiting=deals.filter(d=>d.stage==='New inquiry');
  const overdue=invoices.filter(i=>i.late>0);
  const active=projects.filter(p=>p.status==='In progress');
  const sched=projects.filter(p=>p.status==='Scheduled');
  const closedJobs=S.closed.map(([m,a])=>({m,rev:a.reduce((s,q)=>s+sell(S.roof(q)),0),n:a.length}));
  const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
  const toBill=sum(projects.filter(p=>p.status!=='Complete'),p=>p.balance), owed=sum(invoices,i=>i.amount);
  const usd=n=>'$'+Math.round(n).toLocaleString('en-US'), k=n=>'$'+(n>=99500?Math.round(n/1e3)+'k':(n/1e3).toFixed(1)+'k'), pct=n=>Math.round(n*100)+'%';
  const dow=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{weekday:'short'}), md=d=>new Date(d.slice(0,10)+'T12:00').toLocaleDateString('en-US',{day:'numeric',month:'short'});
  // move a rained-out job to the same crew's next run of dry, free days
  const move=p=>{const free=S.weather.filter(w=>w.date>today&&w.rain<RAIN&&!projects.some(q=>q.id!==p.id&&q.crew===p.crew&&q.days.includes(w.date))).map(w=>w.date);const n=p.days.length;for(let i=0;i+n<=free.length;i++){const run=free.slice(i,i+n);const a=S.weather.findIndex(w=>w.date===run[0]);if(run.every((d,j)=>S.weather[a+j]&&S.weather[a+j].date===d))return run;}return null;};
  wet.forEach(w=>w.to=move(w.p));
  const booked=S.weather.map(w=>({...w,crews:S.crews.map(c=>({c,p:projects.find(p=>p.crew===c.id&&p.days.includes(w.date))}))}));
  return {cust,emp,crew,cost,sell,deals,projects,invoices,wet,open,sentOpen,stale,unc,waiting,overdue,active,sched,move,closedJobs,sum,toBill,owed,usd,k,pct,dow,md,wx,booked,age,today,RAIN,lineRows:(l,m=S.company.targetMargin)=>l.map(([k,q])=>({name:PB[k].name,unit:PB[k].unit,q,cost:r2(PB[k].cost*q),price:r2(PB[k].cost*q/(1-m))}))};
})();
if(typeof module!=='undefined')module.exports={SEED,D};
