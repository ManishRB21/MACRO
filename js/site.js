{
const PAGES=[
 ["index.html","Home","All study pages",""],
 ["rbi.html","RBI & monetary policy","RBI and Monetary Policy","26_RBI_Monetary Policy.pptx"],
 ["case.html","Inflation-targeting case","Monetary Policy and Inflation Targeting in India","Monetary Policy and Inflation Targeting in India W34489 (2 identical PDFs)"],
 ["fiscal.html","Fiscal policy","Fiscal Policy","Fiscal policy.pptx"],
 ["budget.html","Budget 2026-27","Budget at a Glance 2026-27","26_budget_at_a_glance.pdf"],
 ["budget-data.html","Budget workbook","Budget workbook tables","2026_budget_at_a_glance.xlsx"],
 ["inflation.html","Inflation","Inflation (Unit 5)","Unit5_Inflation_Unemployment.pptx"],
 ["cpi.html","CPI March 2026","CPI press release, March 2026","doc2026413845701.pdf"],
 ["bop.html","Balance of payments","Balance of Payments","Balance of payment_26.ppt"],
 ["bop-statement.html","BoP Sept 2026","BoP press release, Sept 2026","BOP STatement.pdf"],
 ["bop-data.html","BoP data 2000-26","India's BoP data 2000-01 to 2025-26","India's Overall Balance of Payments - US Dollar.xlsx"]
];
window.PAGES=PAGES;
const here=(location.pathname.split('/').pop()||'index.html');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc=esc;
const top=document.getElementById('top');
if(top){top.innerHTML='<a class="brand" href="index.html">Macro exam notes</a><nav aria-label="Study pages">'+PAGES.slice(1).map(p=>'<a href="'+p[0]+'"'+(p[0]===here?' aria-current="page"':'')+'>'+esc(p[1])+'</a>').join('')+'</nav>';
 const cur=top.querySelector('[aria-current]');if(cur)cur.scrollIntoView({block:'nearest',inline:'center'});}
const pg=document.getElementById('pager');
if(pg){const i=PAGES.findIndex(p=>p[0]===here);const pv=PAGES[i-1],nx=PAGES[i+1]||PAGES[0];
 pg.innerHTML=(pv?'<a href="'+pv[0]+'"><small>Previous</small>'+esc(pv[2])+'</a>':'')+'<a href="'+nx[0]+'" style="text-align:right"><small>Next</small>'+esc(nx[2])+'</a>';}
/* studied marker (this browser only) */
const KEY='macroNotesDone';
const getDone=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
const setDone=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
window.getDone=getDone;
const db=document.getElementById('done');
if(db){const paint=()=>{const on=!!getDone()[here];db.classList.toggle('on',on);db.textContent=on?'Studied ✓':'Mark as studied';db.setAttribute('aria-pressed',on)};
 db.addEventListener('click',()=>{const d=getDone();d[here]=!d[here];setDone(d);paint()});paint();}
/* MCQs: <div class="mcq" data-a="1"><p>..</p><button>..</button>...<div class="why">..</div></div> */
document.querySelectorAll('.mcq').forEach(m=>{const a=+m.dataset.a;const bs=[...m.querySelectorAll('button')];
 bs.forEach((b,i)=>b.addEventListener('click',()=>{bs.forEach((x,j)=>{x.classList.remove('ok','no');if(j===a)x.classList.add('ok')});if(i!==a)b.classList.add('no');m.classList.add('done')}))});
/* stacked-table labels */
const lab=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');const h=t.tHead?t.tHead.rows[0]:t.rows[0];c.dataset.l=h&&h.cells[i]?h.cells[i].textContent:''}};
lab();new MutationObserver(lab).observe(document.body,{childList:true,subtree:true});
/* formatting */
const nf=(v,d)=>v==null||isNaN(v)?'–':Number(v).toLocaleString('en-IN',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
window.nf=nf;
window.pct=(a,b,d=1)=>(a==null||b==null||!b)?'–':((a-b)/Math.abs(b)*100).toFixed(d)+'%';
/* HTML bar rows: rows=[[label,value,alt?]] */
window.bars=(el,rows,o={})=>{const mx=o.max||Math.max(...rows.map(r=>Math.abs(r[1])));
 el.classList.add('bars');el.innerHTML=rows.map(r=>'<div class="bar"><span>'+esc(r[0])+'</span><span class="tr"><span class="fl'+(r[2]||r[1]<0?' alt':'')+'" style="width:'+(Math.abs(r[1])/mx*100).toFixed(1)+'%"></span></span><span class="v">'+esc(o.fmt?o.fmt(r[1]):r[1])+'</span></div>').join('');};
/* SVG line/column chart: o={labels:[],series:[{name,data,color,type:'col'|'line'}],fmt,yfmt,h} */
const COLS=['var(--teal)','var(--brick)','#8a6d1f','#5b6bb5','#7a8a8e'];
window.chart=(el,o)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');el.classList.add('fig');if(o.h)el.style.minHeight=o.h+'px';el.appendChild(s);
 if(!el.nextElementSibling||!el.nextElementSibling.classList.contains('legend')){const lg=document.createElement('div');lg.className='legend';lg.innerHTML=o.series.map((r,i)=>'<span><i style="background:'+(r.color||COLS[i])+(r.type==='col'?';height:10px':'')+'"></i>'+esc(r.name)+'</span>').join('');el.after(lg);}
 const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const L=o.left||54,R=o.right||14,T=16,B=o.bottom||(o.cat&&(W-L-R)/o.labels.length<78?86:40);
  const all=o.series.flatMap(r=>r.data).filter(v=>v!=null);let mn=Math.min(0,...all),mx=Math.max(0,...all);if(o.min!=null)mn=o.min;if(mx===mn)mx=mn+1;
  const step=nice((mx-mn)/5);mn=Math.floor(mn/step)*step;mx=Math.ceil(mx/step)*step;
  const n=o.labels.length,pw=W-L-R,ph=H-T-B,x=i=>L+(n===1?pw/2:pw*(i+.5)/n),y=v=>T+ph*(1-(v-mn)/(mx-mn));
  let g='';for(let v=mn;v<=mx+1e-9;v+=step){g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="var(--rule)" '+(Math.abs(v)<1e-9?'stroke-width="1.6" stroke="var(--mute)"':'')+'/><text x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+esc((o.yfmt||o.fmt||(a=>a))(+v.toFixed(6)))+'</text>';}
  const short=!o.cat&&pw/n<72,lw=Math.max(...o.labels.map(l=>String(short?String(l).replace(/^20(\d\d)-(\d\d)/,'$1-$2').replace(' RE','').replace(' BE',''):l).length))*7+10,every=o.cat?1:Math.max(1,Math.ceil(lw/(pw/n))),rot=o.cat&&pw/n<78;
  const ix=o.labels.map((l,i)=>i).filter(i=>i%every===0);if(ix[ix.length-1]!==n-1){if(n-1-ix[ix.length-1]>=every*.8)ix.push(n-1);else ix[ix.length-1]=n-1}o.labels.forEach((l,i)=>{if(ix.includes(i))g+=rot?'<text transform="translate('+x(i)+','+(H-B+12)+') rotate(-35)" text-anchor="end">'+esc(l)+'</text>':'<text x="'+x(i)+'" y="'+(H-B+18)+'" text-anchor="middle">'+esc(short?String(l).replace(/^20(\d\d)-(\d\d)/,'$1-$2').replace(' RE','').replace(' BE',''):l)+'</text>'});
  const used=[];const cs=o.series.filter(r=>r.type==='col'),bw=pw/n*.7/Math.max(1,cs.length);
  o.series.forEach((r,si)=>{const c=r.color||COLS[si];
   if(r.type==='col'){const k=cs.indexOf(r);r.data.forEach((v,i)=>{if(v==null)return;const x0=x(i)-pw/n*.35+k*bw,y0=y(Math.max(0,v)),h=Math.abs(y(v)-y(0));g+='<rect x="'+x0+'" y="'+y0+'" width="'+Math.max(1,bw-1)+'" height="'+Math.max(.5,h)+'" fill="'+c+'"><title>'+esc(o.labels[i]+': '+(o.fmt?o.fmt(v):v))+'</title></rect>'})}
   else{let d='';r.data.forEach((v,i)=>{if(v==null)return;d+=(d?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)});g+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.4" '+(r.dash?'stroke-dasharray="5 4"':'')+'/>';
    r.data.forEach((v,i)=>{if(v!=null)g+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(n>20?2.2:3.5)+'" fill="'+c+'"><title>'+esc(o.labels[i]+': '+(o.fmt?o.fmt(v):v))+'</title></circle>'});
    if(o.endLabels!==false){const li=r.data.map((v,i)=>v==null?-1:i).filter(i=>i>=0).pop();const ly=li>=0?y(r.data[li])-9:0;if(li!=null&&li>=0&&(o.labelLast!==false)&&!used.some(u=>Math.abs(u-ly)<15)&&used.push(ly))g+='<text x="'+Math.min(x(li),W-R-4)+'" y="'+ly+'" text-anchor="end" style="fill:'+c+'">'+esc(o.fmt?o.fmt(r.data[li]):r.data[li])+'</text>'}}});
  s.innerHTML=g;};
 const ro=new ResizeObserver(draw);ro.observe(s);draw();};
function nice(r){const p=Math.pow(10,Math.floor(Math.log10(r||1)));const f=r/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
/* simple table from array */
window.table=(el,head,rows,o={})=>{el.innerHTML='<div class="scroll"><table class="'+(o.cls||'')+'">'+(o.cap?'<caption>'+esc(o.cap)+'</caption>':'')+'<thead><tr>'+head.map((h,i)=>'<th'+(i&&!o.textcols?.includes(i)?' class="n"':'')+'>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr'+(r.cls?' class="'+r.cls+'"':'')+'>'+r.map((c,i)=>'<td'+(i&&!o.textcols?.includes(i)?' class="n'+(typeof c==='number'&&c<0&&o.sign?' neg':'')+'"':'')+'>'+(typeof c==='number'?nf(c,o.dp?.[i]??o.d??0):esc(c==null?'–':c))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';};
}
