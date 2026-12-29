const icons={right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',down:'M5 9l7 7 7-7',ne:'M5 19 19 5M5 5h14v14',msg:'M21 11a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11ZM8 10h8M8 14h5',menu:'M3 6h18M3 12h18M3 18h18',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',machine:'M2 5l10-3 10 3v2H2ZM5 7v5h14V7M9 7v5m6-5v5M3 21l2-9h14l2 9H3Zm4 0 1-6h8l1 6',parts:'M10 2h4l.6 2.6 2 .9 2.4-1.2 2.7 3-1.4 2 .6 1.8L23 12l-1 4-2.6.1-1.4 2 .5 2-3.4 2-1.8-2h-2.6l-1.8 2-3.4-2 .5-2-1.4-2L2 16l-1-4 2.1-.9.6-1.8-1.4-2 2.7-3 2.4 1.2 2-.9ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',cylinder:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 6v12a9 3 0 0 0 18 0V6M3 14a9 3 0 0 0 18 0',tools:'M21 4a6 6 0 0 1-7 8L6 21a2.5 2.5 0 0 1-3-4l9-8a6 6 0 0 1 8-7l-4 4 2 2Z'}
const $=s=>document.getElementById(s),icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
function toggleNav(){document.querySelector('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
document.querySelectorAll('nav a,.brand').forEach(a=>a.onclick=()=>{if($('nav').classList.contains('open'))toggleNav()})
addEventListener('scroll',()=>{let links=[...document.querySelectorAll('nav a')],a=links.filter(l=>$(l.hash.slice(1)).getBoundingClientRect().top<130).pop()||links[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)a=links.at(-1);links.forEach(l=>l.classList.toggle('active',l===a))})
const groups=['All products','Machines','Cylinders','Feeders','Lubrication','Electrical','Accessories','All spare parts']
const cyl='Share your machine brand, model, cylinder diameter, gauge and needle count. We can arrange a measurement visit before quoting.'
const catalog=[
['Circular Knitting Machine',1,'72','HUIXING','Tell us the fabric construction, yarn count, target GSM and daily output you need. We will check the available machine configurations.'],
['Single Jersey Cylinder',2,'sj','S/J Cylinder',cyl,83],
['HPF Mist Lubricator',4,'78','HPF-093 · Taiwan','For circular knitting machine lubrication enquiries, send a photo of your existing oiler and nozzle arrangement.',77],
['Lycra Feeder',3,'lycra','WAL 8-4','For elastane feeding enquiries, share the feeder model and mounting details from your current machine.',92],
['Double Jersey Cylinder',2,'dj','D/J Cylinder',cyl,83],
['Jacquard Cylinder',2,'jac','Jacquard',cyl,83],
['Yarn Stopper',3,'stop','Yarn control','Please include a photo of your existing stopper, its connector and the machine model.',91],
...['5.5','7.5'].map(kw=>['ABB Inverter '+kw+' kW',5,'abb','ABB · '+kw+' kW','Send the full drive code, supply voltage and motor nameplate for an electrical compatibility check.',94]),
...['Cylinder Cleaner','Cylinder Spring','Sinkers & Needles'].map((n,i)=>[n,6,['cleaner','spring','needles'][i],'Knitting accessories','Please include your machine model, gauge and a photo or part number of the existing component.',82]),
['Air Guns, Pipes & Nozzles',4,'poster77','Air & oil accessories','Specify the type of nozzle, pipe diameter, fitting and quantity required.',77],
['Computerized Jacquard Machine',1,'74','HUIXING','Share your fabric sample, design requirements and target capacity so our team can review the configuration with you.'],
['Circular Machine Enquiry',1,'71','Machine selection','Ask us to review diameter, gauge and feeder requirements against your planned fabric range.'],
['Knitting Line Enquiry',1,'73','Factory expansion','Discuss your current machine fleet, available floor space and production goals with our sales team.']
].map(([name,g,img,tag,desc,poster],id)=>({name,g,img,tag,desc,poster,id}))
let slide=0,filter=0,limit=8
const titles=[['Circular Knitting','Machines','HUIXING machinery, precision parts and on-site service for textile mills across Bangladesh.'],['Precision','Cylinders','Source single jersey, double jersey and jacquard cylinders with on-site measurement support for your machines.'],['Machine','Lubrication','Explore the HPF-093 mist lubricator, oil pipes and nozzles for your circular knitting equipment.'],['Yarn Feeding','Systems','Discuss Lycra feeders, yarn stoppers and replacement components with our technical team.']]
function rotate(d){slide=(slide+d+4)%4;const p=catalog[slide],t=titles[slide];$('title').innerHTML=t[0].replace(' ','<br>')+'<br>'+t[1]+'<em>.</em>';$('intro').textContent=t[2];$('caption').textContent=p.tag+' • '+p.name;display.classList.toggle('part',slide!==0);$('heroImg').src=slide?p.img+'.webp':'studio.webp';$('heroImg').alt=p.name;$('num').textContent='0'+(slide+1);$('track').firstElementChild.style.width=25*(slide+1)+'%'}
let startX;const display=document.querySelector('.display');display.ontouchstart=e=>startX=e.touches[0].clientX;display.ontouchend=e=>{let d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>55)rotate(d<0?1:-1)}
function filterBy(n){filter=n;limit=8;$('q').value='';render()}
function pic(p){return '<div class=pic><img loading=lazy src="'+p.img+'.webp" alt="'+p.name+'"></div>'}
function render(){let v=$('q').value.trim().toLowerCase(),a=catalog.filter(p=>(!filter||filter===p.g||filter===7&&p.g!==1)&&[p.name,p.tag,groups[p.g]].join(' ').toLowerCase().includes(v));$('tabs').innerHTML=groups.map((g,i)=>'<button class="'+(filter===i?'selected':'')+'" onclick="filterBy('+i+')">'+g+'</button>').join('');$('cards').innerHTML=a.slice(0,limit).map(p=>'<button class=card onclick="detail('+p.id+')">'+pic(p)+'<small>'+p.tag+'</small><b>'+p.name+'</b><span>Explore '+icon('ne')+'</span></button>').join('')||'<div><p>No matching products.</p><button class=textlink onclick="filterBy(0)">Clear filters</button><button class=textlink onclick="quote()">Ask about another part</button></div>';$('more').hidden=a.length<=limit;guideLink(v)}

const modal=$('modal')
function show(html){$('content').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal)modal.close()}
function detail(i){if(catalog[i].g===1){location.hash='machine-'+({0:8,13:12,14:12,15:0}[i]||0);return}let p=catalog[i];show('<div class=crumb>Products / '+groups[p.g]+'</div>'+pic(p)+'<small>'+p.tag+'</small><h2>'+p.name+'</h2><p>'+p.desc+'</p>'+(p.g===1?'<a class=textlink onclick="modal.close()" href="#series">Browse machine guide '+icon('right')+'</a>':'')+(p.poster?'<a class=textlink href="poster'+p.poster+'.webp" target="_blank" rel="noopener">View product flyer '+icon('ne')+'</a><small>Archived flyer. Confirm availability and pricing with sales.</small>':'')+'<button class=blue onclick="quote(catalog['+i+'].name)">Request a Quote '+icon('right')+'</button>')}
const services=[['Cylinder measurement','Schedule a factory visit for a single jersey, double jersey or jacquard cylinder. We record dimensions and review the specification before ordering.'],['Machine troubleshooting','Tell us your machine brand, model and symptoms. Our team will review the issue and arrange on-site assistance where needed.'],['Replacement parts sourcing','Send a part number or describe the existing component. We check fit, availability and delivery options before preparing an offer.'],['Installation & after-sales support','Discuss commissioning, service visits and maintenance requirements for your knitting equipment.']]
$('faq').innerHTML=services.map(([n,d],i)=>'<details '+(!i?'open':'')+'><summary>'+n+'</summary><p>'+d+'</p><button class=textlink style="color:#91bfff" onclick="quote(services['+i+'][0])">Enquire '+icon('ne')+'</button></details>').join('')
function quote(item=''){show('<div class=kicker>SALES & SERVICE</div><h2>How can we help?</h2><form id=enquiry><label>Product or service<input required name=item placeholder="Machine, part or service"></label><label>Your name<input required name=person autocomplete=name></label><label>Company or factory<input name=company autocomplete=organization></label><label>Phone or email<input required name=contact></label><label>Requirements<textarea name=notes rows=3 placeholder="Quantity, machine model, site location…"></textarea></label><button class=blue>Prepare enquiry '+icon('right')+'</button><small>Review your request before sending it by email.</small></form><a class=textlink href="tel:+8801911677701">Call +880 1911 677701</a>');let f=$('enquiry');f.elements.namedItem("item").value=item;f.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(f)),body=['Dear M.R. TEX,','Please contact me about '+d.item+'.',d.notes,'',d.person,d.company,d.contact].join('\n');show('<h2>Review your enquiry</h2><textarea id=body rows=9 aria-label="Enquiry message"></textarea><a class=blue id=send>Open email app '+icon('ne')+'</a><small>Send to mrtexinfo2010@gmail.com from your email app. No message has been sent yet.</small><button class=textlink id=copy>Copy message</button>');$('body').value=body;($('body').oninput=()=>{$('send').href='mailto:mrtexinfo2010@gmail.com?subject='+encodeURIComponent('Enquiry — '+d.item)+'&body='+encodeURIComponent($('body').value)})();$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('body').value);$('copy').textContent='Copied'}catch{$('body').select()}}}}
const maker='https://www.huixingmachine.cn/',listings={
 M:'https://huixingknittingmc.en.made-in-china.com/',
 A:'https://huixingmachine.en.alibaba.com/',
 G:'https://huixingknittingmc.goldsupplier.com/product.html'}
const families=['All machines','Single jersey','Double jersey','Jacquard','Terry & fleece','Auto-striping']
const range=[
[1,'Single jersey circular',1,'For plain jersey, piqué and stretch fabrics. Ask about conversions for terry or three-thread fleece.','25–44″ • 7–42G at 3 feeders per inch | 30–72″ • 12–32G at 6 feeders per inch'],
[1,'Open-width single jersey',2,'Specify finished width, fabric weight and yarn count for open-width production.'],
[1,'Body-size circular',3,'Send your garment size range, target diameter and gauge for a body-size configuration.'],
[1,'High-speed single • HX-S','M','Ask about the HX-S series for single-knit production. Include your daily output target.'],
[1,'Lycra single jersey • HX-S-OP','M','Include the elastane percentage, yarn specification and required fabric width.'],
[1,'Universal high-speed single','A','Describe the fabrics you switch between and the gauge range you need.'],
[1,'New-style high-speed single','A','Request the current generation and its options for your fabric construction.'],
[1,'Computerized single jersey','A','Share your fabric specifications and required electronic controls.'],
[2,'Double jersey circular',4,'For rib, interlock and spacer fabrics. Check dial and cylinder settings for the required structure.','25–44″ • 7–18G • 15–30 rpm • 3.7–5.5 kW at 2 feeders per inch'],
[2,'Double-sided cutting machine',6,'Discuss your cutting and take-down requirements for double-knit fabric.'],
[2,'High-speed double • HX-D','M','Request an HX-D configuration for your yarn count and target production rate.'],
[2,'Universal high-speed double','M','Tell us which double-knit structures you plan to run on the same line.'],
[3,'Two-way dial and cylinder jacquard',11,'Computerized double jersey with two-way selection on each bed.','38″ • 72 feeders • 24G • 15 rpm • 4 kW'],
[3,'High-feeder computerized jacquard',12,'Two-way cylinder selection. Share pattern repeat and output requirements.'],
[3,'Three-way mesh jacquard',13,'Three-way selection on both dial and cylinder for mesh pattern enquiries.'],
[3,'Double jersey transfer jacquard',14,'Discuss transfer patterns, rib structures and your fabric sample.'],
[3,'Two-sided servo jacquard',15,'Computerized patterning on both faces with electronic and servo take-down.'],
[3,'Double jersey computerized jacquard',17,'Send the pattern repeat, fabric weight and gauge for a configuration review.'],
[3,'Coarse-gauge jacquard',18,'Single and double jersey options for chunky, textured fashion fabrics.','3–12G'],
[3,'Double jersey dial and cylinder jacquard',19,'Specify the face and reverse patterns required for computerized knitting.'],
[3,'Single jersey electronic jacquard','G','Share your single-knit artwork, repeat dimensions and yarn details.'],
[3,'Double jersey weft-dial jacquard','A','Ask about weft-dial configurations for your double jersey pattern.'],
[4,'High-speed single terry','M','Specify loop height, yarn count and fabric weight. Ask about a dedicated terry setup.'],
[4,'High-speed three-thread fleece','M','Provide face, tie and backing yarn specifications for three-end fleece.'],
[5,'Computerized single auto-striping','M','Also listed as auto-stripper. Send the stripe repeat and colour sequence.'],
[5,'4 / 6 colour auto-striping','A','Ask about four- or six-colour auto-stripper options for your yarn plan.']
].map(([group,name,source,desc,spec],i)=>({group,name,source,desc,spec,i,url:listings[source]||maker+([11,18,19].includes(source)?'':'en/')+'productInfo?id='+source}))
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/colour/g,'color').replace(/[^a-z0-9]/g,'')
const matchMachine=(r,v)=>v.trim().split(/\s+/).every(w=>/^[0-9]+g$/i.test(w)?[...String(r.spec).matchAll(/([0-9]+)(?:–([0-9]+))?G/g)].some(m=>parseInt(w)>=+m[1]&&parseInt(w)<=+(m[2]||m[1])):clean(['Huixing',families[r.group],r.name,r.desc,r.spec].join(' ')).includes(clean(w)))
let chosen=0
function guideLink(v){
const link=$('jump'),count=range.filter(r=>matchMachine(r,v)).length
link.hidden=![0,1].includes(filter)||!count
link.innerHTML=(v?count+' matching HUIXING '+(count===1?'option':'options'):'Explore all '+range.length+' HUIXING machine options')+icon('down')
link.onclick=()=>{$('machineQ').value=v;family(0)}
if(!link.hidden&&v&&!$('cards').querySelector('.card'))$('cards').innerHTML=''
}
const films=[['lzvqtzJiUB4','Inside HUIXING','Circular knitting machinery'],['ZXbXcTkGGbI','Jacquard technology','Computerized pattern selection'],['ttDgfvA6RD8','Double jersey','Computerized jacquard demonstration']]
function player(i){return '<iframe title="'+films[i][1]+'" loading="lazy" src="https://www.youtube-nocookie.com/embed/'+films[i][0]+'?playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'}
function play(i){
 $('screen').innerHTML=player(i)
 $('playlist').innerHTML=films.map(([id,t,d],j)=>'<button aria-pressed="'+(i===j)+'" onclick="play('+j+')"><strong>0'+(j+1)+'　▷</strong><div>'+t+'<small>'+d+'</small></div></button>').join('')
}
const covers=['studio','73','72','twoway','74','71']
const photo=r=>r.source===11?'twoway':r.group===3?'74':covers[r.group]
let modelLimit=8,returnCard=''
function machineView(mode){
 $('models').className=mode==='grid'?'photoGrid':'list'
 for(const v of ['list','grid'])$(v+'Mode').setAttribute?.('aria-pressed',String(mode===v))
}
function family(n,more=false){
 chosen=n;if(!more)modelLimit=8
 if(!$('families').innerHTML)$('families').innerHTML=families.map((name,i)=>'<button onclick="family('+i+')">'+(i?name:'All')+'</button>').join('')
 document.querySelectorAll('#families button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 const matches=range.filter(r=>matchMachine(r,$('machineQ').value))
 const a=matches.filter(r=>!n||r.group===n).sort((x,y)=>[11,1,4,18].includes(y.source)-[11,1,4,18].includes(x.source)||Number(y.source===11)-Number(x.source===11))
 $('hits').textContent=a.length+(a.length===1?' model':' models')+(n?' · '+families[n]:'')
 $('models').innerHTML=a.slice(0,modelLimit).map(r=>{
 const detail=r.source===11?'38″ · 72 feeders · 24G':r.source===1?'25–44″ · 7–42G':r.source===4?'25–44″ · 7–18G':r.source===18?'3–12G':''
 return '<a class="modelRow" id="pick'+r.i+'" href="#machine-'+r.i+'" onclick="returnCard=this.id"><div class=machinePic><img loading=lazy alt="" src="'+(r.source===11?'71':photo(r))+'.webp"></div><div class=modelCopy><small>'+families[r.group]+'</small><b>'+r.name+'</b>'+(detail?'<span>'+detail+'</span>':'')+'</div><i>'+icon('ne')+'</i></a>'
 }).join('')||'<div class=noMachines>No matching machines. <button onclick="clearMachine()">Reset filters</button></div>'
 $('nextModel').hidden=a.length<=modelLimit
 $('nextModel').textContent='Show '+Math.min(8,Math.max(0,a.length-modelLimit))+' more ↓'
}
machineView(typeof matchMedia==='function'&&matchMedia('(max-width:760px)').matches?'list':'grid')
function clearMachine(){$('machineQ').value='';family(0)}
function machineQuote(i){const r=range[i];quote('HUIXING — '+r.name);$('enquiry').elements.notes.placeholder='Fabric, gauge, diameter, quantity and factory location'}
$('machineQ').oninput=()=>family(chosen)
const specs={1:[['25–44″','75–132F','7–42G','18–40','3.7–5.5 kW'],['25–44″','80–140F','—','—','—'],['25–44″','100–176F','—','—','—'],['30–72″','180–432F','12–32G','7–40','—']],4:[['25–44″','50–88F','7–18G','15–30','3.7–5.5 kW'],['25–44″','52–94F','—','—','—'],['25–44″','60–106F','—','—','—'],['25–44″','70–122F','—','—','—']],11:[['38″','72F','24G','15','4 kW']],18:[['—','—','3–12G','—','—']]}
function machine(r){
 let rows=specs[r.source],exact=r.source===11,f=r.group===3?(/double|two-way/i.test(r.name)?2:1):0
 return '<a class=textlink href="#series">← Machines</a><div class=duo><div><img class=feature src="'+photo(r)+'.webp" alt="'+families[r.group]+'"><small>'+(exact?'Two-way dial and cylinder jacquard':'Representative HUIXING machine · Actual configuration may differ')+'</small></div><div><div class=kicker>HUIXING / '+families[r.group]+'</div><h2>'+r.name+'</h2><p>'+r.desc+'</p><button class=blue onclick="machineQuote('+r.i+')">Request a quote ↗</button><h3>Specifications</h3>'+(rows?'<table><thead><tr><th>Diameter</th><th>Feeders</th><th>Gauge</th><th>RPM</th><th>Power</th></tr></thead><tbody>'+rows.map(row=>'<tr><td>'+row.join('</td><td>')+'</td></tr>').join('')+'</tbody></table>'+(exact?'':'<small>— Confirm with sales for this setup.</small>'):'<p>'+(r.spec||'Diameter, feeders, gauge, speed and motor power depend on the required configuration. Request a technical sheet with your quotation.')+'</p>')+(exact?'<h3>Fabric sample</h3><img class=feature src="fabric.webp" alt="Jacquard sample with contrasting stripes">':'')+'</div></div><div class=duo><div>'+player(f)+'</div><div><div class=kicker>Series video</div><h2>'+films[f][1]+'</h2><p>'+films[f][2]+' · General footage for reference.</p><a href="#films" class=textlink>All videos ↓</a></div></div>'
}
const departments=['All parts','Yarn feeding','Knitting head','Oil & air','Electrical controls','Drive & bearings','Fabric take-down','Frame & doors','Other parts & tools']
const zones=[[24,20],[49,39],[36,34],[79,48],[63,43],[50,74],[25,84]]
const regroup={18:1,24:1,75:3,76:3,77:3,78:1,79:1,83:1,90:1,91:1,113:5,126:5,128:5,141:7,142:7,180:6,181:6,182:6,183:6,184:6,189:8,195:5,196:5,274:1,287:5,288:5,307:8,308:4,375:5}
inventory.forEach((r,i)=>r[3]=regroup[i+3]||[0,3,1,4,5,6,2,7,8][r[3]])
function selectSection(n){
 dept=n;$('partQ').value='';$('statusQ').value='1';parts()
 $('results').scrollIntoView({block:'start'})
}
const ref=i=>'MR26-'+String(i+3).padStart(3,'0'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const qty=q=>q==null?'Confirm quantity':typeof q==='string'?q:q.toLocaleString('en-US')
let dept=0,partLimit=24
function parts(more=false){
 if(!more)partLimit=24
 const v=$('partQ').value.toLowerCase().trim(),st=+$('statusQ').value
 const hits=inventory.map((r,i)=>i).filter(i=>{let [p,s,q,g]=inventory[i];return (st===2||st===(q==null?-1:q===0?0:1))&&v.split(/\s+/).every(w=>clean(s+' '+ref(i)+' '+departments[g]).includes(clean(w)))})
 const counts=departments.map((_,i)=>inventory.filter(r=>r[2]&&(!i||r[3]===i)).length)
 $('sectionName').textContent=departments[dept]
 $('pins').innerHTML=zones.map(([x,y],j)=>'<button style="left:'+x+'%;top:'+y+'%" aria-pressed="'+(dept===j+1)+'" title="'+departments[j+1]+'" aria-label="'+departments[j+1]+'" onclick="selectSection('+(j+1)+')">'+(j+1)+'</button>').join('')
 $('departments').innerHTML=departments.map((d,i)=>'<button aria-pressed="'+(dept===i)+'" onclick="selectSection('+i+')"><i>'+(i===0?'↗':i===8?'…':i)+'</i>'+d+'<strong>'+counts[i]+'</strong></button>').join('')
 let a=hits.filter(i=>!dept||inventory[i][3]===dept)
 $('countStock').textContent=a.length+' results · '+departments[dept]
 $('items').innerHTML=a.slice(0,partLimit).map(i=>{let [p,s,q,g]=inventory[i];return '<div class="stockCard '+(cart.has(i)?'isSelected':'')+'"><button class=info onclick="part('+i+')"><small>'+ref(i)+' / '+departments[g]+'</small><b>'+esc(s)+'</b><span>'+(q==null?'Confirm quantity':q===0?'Out of stock':'In stock · '+qty(q))+'</span></button>'+(q?addButton(i):'')+'</div>'}).join('')||'<button onclick="dept=0;$(\'partQ\').value=\'\';$(\'statusQ\').value=2;parts()">No matches · Reset filters</button>'
 $('nextPart').hidden=a.length<=partLimit
}
function part(i){
 const [p,s,q,g,name,spec,rep]=inventory[i]
 show('<div class=kicker>'+ref(i)+' / '+departments[g]+'</div><h2>'+esc(name)+'</h2><p>'+esc(s)+'</p><h3>'+(q===0?'Out of stock':q==null?'Quantity unconfirmed':'In stock · '+qty(q))+'</h3>'+(spec?'<p>Specification · '+esc(spec)+'</p>':'')+'<small>Store list 2026 · Page '+esc(p)+' · Row '+(i+3)+'</small>'+(rep?'<p>Multiple entries share this description. Check the reference before ordering.</p>':'')+([137,153].includes(i+3)?'<p>Verify the recorded unit and size with sales.</p>':'')+(cart.has(i)?'<button class=selectedQty onclick="openCart()">✓ In cart · '+qty(cart.get(i))+' '+unit(i)+' — Edit</button>':'')+(q?'<button class=blue onclick="increment('+i+');openCart()">+ Add to enquiry cart</button>':'')+'<button class=blue onclick="quote(ref('+i+')+\' / \'+inventory['+i+'][1])">Enquire about this item ↗</button>')
}
function route(){
 const r=/^#machine-(\d+)$/.exec(location.hash),m=r&&range[+r[1]]
 const was=$('home').hidden
 $('viewer').hidden=!m;$('home').hidden=!!m
 $('viewer').innerHTML=m?machine(m):''
 document.title=m?m.name+' | M.R. TEX':'M.R. TEX — Circular Knitting Machinery & Spare Parts'
 if(m){$('screen').innerHTML='';window.scrollTo({top:0,behavior:'instant'})}
 else if(was){play(0);const el=$(location.hash.slice(1))||$('home');if(location.hash==='#series'&&returnCard&&$(returnCard)){$(returnCard).scrollIntoView({behavior:'instant',block:'center'});$(returnCard).focus({preventScroll:true})}else el.scrollIntoView({behavior:'instant'});returnCard=''}
}
addEventListener('hashchange',route)

const sales='8801911677701',key='mrtex-enquiry-2026',cart=new Map()
const available=i=>parseInt(inventory[i]?.[2],10)||0
const unit=i=>String(inventory[i][2]).replace(/[0-9 ]/g,'').replace(/s$/,cart.get(i)===1?'':'s')
try{for(const [i,n] of JSON.parse(localStorage.getItem(key)||'[]'))if(Number.isInteger(i)&&Number.isInteger(n)&&n>0&&available(i))cart.set(i,Math.min(n,available(i)))}catch{}
let timer,notes=''
function sync(){
 try{localStorage.setItem(key,JSON.stringify([...cart]))}catch{}
 $('badge').textContent=$('cartSize').textContent=cart.size
}
function addButton(i){
 return '<button class=plus aria-label="Add '+ref(i)+' to cart" onclick="increment('+i+')" '+(cart.get(i)===available(i)?'disabled':'')+'>+</button>'+(cart.has(i)?'<button class=inCart onclick="openCart()" aria-label="View cart, '+ref(i)+' quantity '+cart.get(i)+' '+unit(i)+'"><em>✓ In cart</em><strong>'+qty(cart.get(i))+' '+unit(i)+'</strong></button>':'')
}
function change(i,n){
 if(!available(i)||!Number.isSafeInteger(n)||n<0)return
 if(n)cart.set(i,Math.min(n,available(i)));else cart.delete(i)
 sync();parts(true)
}
function increment(i){
 change(i,(cart.get(i)||0)+1)
 $('notice').textContent=ref(i)+' · '+cart.get(i)+' in cart'
 $('notice').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,2000)
}
function step(i,d){
 const top=modal.scrollTop
 change(i,cart.get(i)+d);openCart();modal.scrollTop=top
}
function commitQty(i,el){
 let n=Number(el.value)
 if(!Number.isInteger(n)||n<1)n=cart.get(i)
 change(i,n);el.value=cart.get(i)
 $('minus'+i).disabled=cart.get(i)<=1;$('more'+i).disabled=cart.get(i)>=available(i)
}
function openCart(){
 $('notice').hidden=true
 show('<div class=kicker>M.R. TEX / SPARE PARTS</div><h2>Enquiry cart</h2>'+(!cart.size?'<p>Your cart is empty. Tap + on an in-stock part to add it.</p>':[...cart].map(([i,n])=>'<div class=line><small>'+ref(i)+' · Available '+qty(inventory[i][2])+'</small><b>'+esc(inventory[i][1])+'</b><div class=step><button aria-label="Decrease quantity" id=minus'+i+' onclick="step('+i+',-1)" '+(n<=1?'disabled':'')+'>−</button><input type=number inputmode=numeric min=1 max='+available(i)+' value='+n+' aria-label="Quantity for '+ref(i)+'" onchange="commitQty('+i+',this)"><button id=more'+i+' aria-label="Increase quantity" onclick="step('+i+',1)" '+(n>=available(i)?'disabled':'')+'>+</button>'+unit(i)+'<button class=remove onclick="step('+i+',-'+ 'cart.get('+i+'))">Remove</button></div></div>').join('')+'<label>Company, machine model or notes (optional)<textarea rows=2 maxlength=300 oninput="notes=this.value">'+esc(notes)+'</textarea></label><button class=blue onclick="reviewCart()">Review WhatsApp enquiry ↗</button>')+'<button class=textlink onclick="modal.close();location.hash=\'stock\';$(\'stock\').scrollIntoView()">Browse parts</button>')
}
function messages(){
 const intro='Hello M.R. TEX, please quote unit prices, availability and delivery time for the following parts.\n'+(notes.trim()?notes.trim()+'\n':'')
 const groups=[];let msg=intro
 for(const [i,n] of cart){
  const line='\n'+ref(i)+' | '+inventory[i][1]+' | Qty '+n+' '+unit(i)
  if(msg!==intro&&encodeURIComponent(msg+line).length>1700){groups.push(msg);msg=intro}
  msg+=line
 }
 if(cart.size)groups.push(msg)
 return groups.map((m,i)=>groups.length===1?m:'Enquiry '+(i+1)+' of '+groups.length+'\n'+m)
}
function reviewCart(){
 const msgs=messages()
 show('<div class=kicker>M.R. TEX / +'+sales+'</div><h2>Price enquiry</h2><p>Review '+(msgs.length>1?'each of the '+msgs.length+' messages':'the message')+' below. Tap Send in WhatsApp to submit your enquiry.</p>'+msgs.map((m,i)=>'<pre>'+esc(m)+'</pre><a class="blue wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+sales+'?text='+encodeURIComponent(m)+'">Open WhatsApp '+(msgs.length>1?(i+1)+' / '+msgs.length:'')+' ↗</a>').join('')+'<button class=textlink onclick="openCart()">← Edit cart</button>')
}
sync();family(0);render();parts();play(0);route()
