function appendClinicalVisuals8(section,topic,outline){
 const visuals=clinicalVisuals8.filter(v=>v.topic===topic&&v.outline===outline);if(!visuals.length)return;
 if(!document.getElementById('atlasClinicalVisualStyle')){
  const s=readerNode8('style');s.id='atlasClinicalVisualStyle';s.textContent=`
.reader8 .clinicalVisual8{margin:20px 0 24px!important;padding:14px!important;border:1px solid var(--line);border-radius:10px;background:var(--paper)!important;min-width:0}
.reader8 .clinicalVisual8 h4{font:650 16px/1.4 system-ui;margin:0 0 12px!important;color:var(--accent)}
.reader8 .clinicalVisual8 figcaption{font:13px/1.6 system-ui!important;color:var(--muted);margin:12px 0 6px;overflow-wrap:anywhere}
.reader8 .visualSteps8{padding:0;margin:0;list-style:none;display:grid;gap:8px}
.reader8 .visualSteps8.map8{grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr))}
.reader8 .visualSteps8 li{display:block;margin:0!important;padding:10px 13px;background:var(--soft);border-radius:7px;border:1px solid var(--line);text-align:left;font:14px/1.5 system-ui}
.reader8 .visualSteps8 strong{display:block;margin:0 0 3px;color:var(--accent)}
.reader8 .visualSteps8.flow8 li:not(:last-child){position:relative;margin-bottom:19px!important}
.reader8 .visualSteps8.flow8 li:not(:last-child)::after{content:'↓';position:absolute;left:50%;bottom:-26px;transform:translateX(-50%);font:700 19px/25px system-ui;color:var(--accent)}
.reader8 .visualEcg8{display:block;width:100%;height:auto;max-width:100%;background:var(--soft);border:1px solid var(--line);border-radius:7px;color:var(--accent)}
.reader8 .visualEcg8 .ecgGrid8{stroke:var(--line);stroke-width:.8}.reader8 .visualEcg8 .ecgTrace8{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.reader8 .visualCredit8{font:12px/1.5 system-ui;margin:10px 0 0;color:var(--muted)}.reader8 .visualMediaLink8{display:inline-block;padding:7px 0;font-weight:650;overflow-wrap:anywhere}
`;document.head.append(s)
 }
 for(const v of visuals){
  const f=readerNode8('figure',undefined,'clinicalVisual8');f.dataset.visual=v.id;const heading=readerNode8('h4',v.title);heading.id='visual-title-'+v.id;f.setAttribute('aria-labelledby',heading.id);f.append(heading)
  if(v.kind==='flow'||v.kind==='map'){
   const steps=readerNode8(v.kind==='flow'?'ol':'ul',undefined,'visualSteps8 '+v.kind+'8');for(const node of v.steps){const li=readerNode8('li');li.append(readerNode8('strong',node.label),readerNode8('span',node.detail));steps.append(li)}f.append(steps)
  }else if(v.kind==='ecg'){
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 600 150');svg.setAttribute('class','visualEcg8');svg.setAttribute('role','img');svg.setAttribute('aria-label',v.title+'. '+v.caption)
   const line=(x1,y1,x2,y2)=>{const e=document.createElementNS(ns,'line');for(const [k,val] of Object.entries({x1,y1,x2,y2,class:'ecgGrid8'}))e.setAttribute(k,val);svg.append(e)}
   for(let x=0;x<=600;x+=15)line(x,0,x,150);for(let y=0;y<=150;y+=15)line(0,y,600,y)
   let points=[]
   if(v.trace==='vf'){
    // Non-calibrated irregular illustrative electrical activity, not a digitised patient tracing.
    let seed=57;const rng=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};let x=0;let polarity=1;
    while(x<=600){const amp=9+47*rng();points.push([x,75+polarity*amp]);x+=3+13*rng();polarity*=-1}
   }else if(v.trace==='hyperk-peaked'){
    // Original uncalibrated teaching shape: narrow QRS with pointed, symmetric tall T wave.
    // The synthetic amplitudes, timing and grid have no diagnostic or concentration meaning.
    points=[[0,90]];
    for(let base=10;base<590;base+=190){
     for(const [x,y] of [[0,90],[15,90],[25,81],[35,90],[49,90],[53,96],[58,35],[63,110],[69,90],[84,90],[99,81],[113,18],[127,81],[142,90],[178,90]]){
      if(base+x<=600)points.push([base+x,y])
     }
    }
    points.push([600,90])
   }else if(v.trace==='sinus-brady'||v.trace==='st-elevation'||v.trace==='vt-wide'){
    // Original illustrative shapes, not adapted from clinical recordings or calibrated to time/amplitude.
    const morphology=v.trace==='sinus-brady'?[[0,85],[22,85],[32,75],[42,85],[65,85],[70,91],[75,28],[81,108],[87,85],[116,85],[132,65],[148,85],[180,85]]
     :v.trace==='st-elevation'?[[0,85],[11,85],[20,76],[28,85],[43,85],[48,94],[53,25],[59,107],[65,54],[80,51],[96,49],[113,43],[128,85],[145,85]]
     :[[0,85],[8,85],[20,101],[31,28],[48,51],[63,108],[76,85],[88,85]]
    const interval=v.trace==='sinus-brady'?200:v.trace==='st-elevation'?150:92
    for(let base=0;base<600;base+=interval)for(const [x,y] of morphology)if(base+x<=600)points.push([base+x,y])
   }else{
    // Stable independent schematic atrial and ventricular rhythms (not a calibrated strip).
    for(let x=0;x<=600;x+=2){let y=83;for(let p=31;p<615;p+=77){const d=x-p;if(Math.abs(d)<12)y-=9*Math.cos(d/12*Math.PI/2)}for(let q=86;q<620;q+=218){const d=x-q;if(d>-12&&d<-5)y+=7;else if(d>=-5&&d<0)y-=44*(d+5)/5;else if(d>=0&&d<6)y-=44-(64*d/6);else if(d>=6&&d<15)y+=20*(15-d)/9;const t=d-42;if(Math.abs(t)<19)y-=12*Math.cos(t/19*Math.PI/2)}points.push([x,y])}
   }
   const p=document.createElementNS(ns,'polyline');p.setAttribute('class','ecgTrace8');p.setAttribute('points',points.map(([x,y])=>x.toFixed(1)+','+y.toFixed(1)).join(' '));svg.append(p);f.append(svg)
  }else if(v.kind==='media'){
   const m=v.media,a=readerLink8('Open licensed teaching image (internet)',m.page);a.className='visualMediaLink8';f.append(a)
   const credit=readerNode8('p',undefined,'visualCredit8');credit.append(document.createTextNode(m.title+' — '+m.creator+' · '),readerLink8(m.license,m.licenseUrl),document.createTextNode(' · External original, not modified or stored locally.'));f.append(credit)
  }
  f.append(readerNode8('figcaption',v.caption));const sources=readerNode8('ul');for(const [name,url] of v.sourceLinks){const li=readerNode8('li');li.append(readerLink8(name,url));sources.append(li)}f.append(readerDetails8('Visual sources ('+v.sourceLinks.length+')',[sources],'sources8'));section.append(f)
 }
}
