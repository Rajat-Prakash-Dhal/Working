import React,{useEffect,useRef,useState} from 'react';import{createRoot}from'react-dom/client';import{createPortal}from'react-dom';import{projects,tags,sections,contact,Project}from'./data';import './style.css';
let audio:AudioContext|null=null, soundEnabled=false;
function mechanical(kind='click',force=false){if(!soundEnabled&&!force)return;try{audio??=new AudioContext();if(audio.state==='suspended')void audio.resume();const a=audio,t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=kind==='land'?'sine':'triangle';o.frequency.setValueAtTime(kind==='land'?100:kind==='crane'?340:kind==='gate'?210:520,t);o.frequency.exponentialRampToValueAtTime(kind==='land'?45:100,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(kind==='land'?.09:.045,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.14);o.onended=()=>{o.disconnect();g.disconnect()}}catch{}}
const clamp=(x:number)=>Math.max(0,Math.min(1,x));const ease=(x:number)=>{x=clamp(x);return x*x*(3-2*x)};
function Art({p}:{p:Project}){return p.image?<img src={p.image} alt={p.title}/>:<div className="art" style={{"--project-color":p.color} as React.CSSProperties}><span>FIG. {String(p.id).padStart(2,'0')}</span><strong>{p.title}</strong><i>◉</i></div>}
function Card({p,onClick}:{p:Project,onClick?:()=>void}){return <article className="card" onClick={onClick}><Art p={p}/><div className="synopsis">{p.description}</div><div className="links">{p.github?<a href={p.github} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>GitHub ↗</a>:<span>GitHub —</span>}{p.live?<a href={p.live} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>Live ↗</a>:<span>Live —</span>}</div></article>}
function DesktopIntro({t}:{t:number}){
 const sec=t*7, fade=1-ease((sec-5.9)/.4);
 const chars=[...'RAJAT PRAKASH DHAL'].map((ch,i)=>({ch,i,x:292+i*48})).filter(v=>v.ch!==' ');
 const gear=(x:number,y:number,r:number,angle:number)=>{const n=Math.max(8,Math.round(r/2.5));return <g transform={`translate(${x} ${y}) rotate(${angle})`} fill="var(--bg)"><polygon points={Array.from({length:n*4},(_,j)=>{const a=j*Math.PI*2/(n*4),q=r*(j%4===0||j%4===3?.86:1);return `${q*Math.cos(a)},${q*Math.sin(a)}`}).join(' ')}/><circle r={r*.69}/><circle r={r*.22}/>{Array.from({length:6},(_,j)=><rect key={j} x={r*.32} y={-r*.075} width={r*.28} height={r*.15} rx="2" transform={`rotate(${j*60})`}/>)}</g>};
 // Local gear clusters and fixed rope guides, distributed in both halves.
 const units=chars.map(({ch,i,x},j)=>{const top=j%2===0, s=top?-1:1, lane=Math.floor(j/2), gx=x+[-65,45,-30,62,-48,32,-60,45][lane],gy=350+s*[230,145,270,190,250,155,275,205][lane],r=[32,43,25,36,29,40,24,34][lane], py=350+s*(75+(lane%3)*22), sx=x+((lane%2)?-1:1)*[65,55,70,55,65,55,65,55][lane],sy=py+s*45, push=j%4===3;
 const start=.25+(j*5%16)*.085, a=ease((sec-start)/1.15), b=ease((sec-start-1.15)/1.15), c=ease((sec-start-2.3)/1.35), release=ease((sec-start-3.65)/.55);
 const cx=sx+(x-sx)*b,cy=sy+(py-sy)*a+(350-py)*c;
 return {ch,i,x,gx,gy,r,py,sx,sy,cx,cy,s,push,a,b,c,release};});
 // Decorative gears: stable irregular layout, independently varied sizes and speeds.
 const decorative=[[856,75,25],[582,379,85],[1249,362,18],[338,167,24],[46,384,69],[439,542,35],[152,149,17],[1099,45,53],[889,650,89],[1372,188,30],[349,273,19],[729,547,31],[1248,22,58],[1376,646,66],[615,460,41],[660,281,32],[254,422,84],[26,545,92],[378,62,68],[1156,688,36],[1021,177,51],[440,240,23],[1127,502,64],[678,184,16],[448,163,76],[1321,287,42],[966,239,99],[910,181,29],[918,383,91],[1175,314,34],[685,623,20],[964,567,37],[215,623,21],[1348,565,61],[39,644,78],[108,305,54],[722,80,47],[386,556,26],[507,72,77],[525,691,75],[1096,374,59],[151,79,49]];
 return <svg viewBox="0 0 1400 700" style={{width:'100%',height:'100%',position:'absolute',inset:0}}><g aria-hidden="true" stroke="currentColor" strokeWidth="1.05" opacity={fade*.42} pointerEvents="none">{decorative.map(([x,y,r],i)=><g key={i}>{gear(x,y,r,i*37+sec*(i%2?-1:1)*(28+((i*19)%31))*35/r)}</g>)}</g><g stroke="currentColor" fill="none" strokeWidth="1.4" opacity={fade}>{units.map(u=>{const {gx,gy,r,s,x,py,sx,sy,cx,cy,a,b,c,release,push}=u;const angle=(a*45+b*Math.abs(x-sx)+c*Math.abs(350-py))*180/(Math.PI*10), rr=r*.57, dx=(u.i%3===0?-1:1)*(r+rr-4), dy=s*12, d=Math.hypot(dx,dy), nx=gx+dx*(r+rr-4)/d,ny=gy+dy*(r+rr-4)/d;const hookY=cy+s*21, endY=hookY+(py-hookY)*release, guideY=py+s*22;return <g key={u.i}>{gear(nx,ny,rr,-angle*r/rr)}{gear(gx,gy,r,angle)}<circle cx={gx} cy={gy} r="10" fill="var(--bg)"/><path d={`M${gx-7} ${gy-7}l14 14 M${gx+7} ${gy-7}l-14 14`} transform={`rotate(${angle} ${gx} ${gy})`}/><path d={`M${gx} ${gy} L${gx} ${guideY} H${sx} M${sx} ${guideY} H${x}`} strokeWidth="1.1"/><circle cx={gx} cy={guideY} r="6" fill="var(--bg)"/><circle cx={sx} cy={guideY} r="6" fill="var(--bg)"/><circle cx={x} cy={guideY} r="6" fill="var(--bg)"/>{!push||b<1?<g><path d={`M${sx} ${guideY} H${cx} V${endY}`} strokeWidth="1.7"/><circle cx={cx} cy={guideY} r="5" fill="var(--bg)"/><path d={`M${cx-5} ${endY} h10`} strokeWidth="2" opacity={1-release}/></g>:<g opacity={1-release}><path d={`M${x} ${guideY} V${py+s*65}`} /><rect x={x-6} y={Math.min(py+s*65,py+s*38)} width="12" height="27" rx="2" fill="var(--bg)"/><path d={`M${x} ${py+s*38} V${hookY} m-7 0 h14`} strokeWidth="3"/></g>}</g>})}<path d="M270 374H1130 M270 380H1130" strokeWidth="2"/></g>{units.map(u=><g key={u.i}><rect x={u.cx-21} y={u.cy-21} width="42" height="42" rx="4" fill="var(--fg)"/><text x={u.cx} y={u.cy+9} textAnchor="middle" fontSize="27" fontWeight="bold" fill="var(--bg)">{u.ch}</text></g>)}</svg>
}
function Intro({mobile,dark,done}:{mobile:boolean,dark:boolean,done:()=>void}){const [t,setT]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){done();return}let id=0;const start=performance.now(),duration=mobile?3000:7000;const frame=(n:number)=>{let v=(n-start)/duration;setT(clamp(v));if(v<1)id=requestAnimationFrame(frame);else done()};id=requestAnimationFrame(frame);return()=>cancelAnimationFrame(id)},[]);let reveal=mobile?ease((t-.72)/.28):ease((t*7-6.3)/.7);return <div className="intro" style={{background:dark?'#101014':'#f2f5f8',clipPath:mobile?`circle(${150*(1-reveal)}% at 50% 50%)`:`inset(${reveal*50}% 0)`}}>{mobile?<svg viewBox="0 0 320 320" style={{width:'min(92vw,340px)',transform:`scale(${1+reveal*3})`}}><defs><radialGradient id="glass"><stop stopColor={dark?'#71898d':'#e6f8ff'}/><stop offset="1" stopColor={dark?'#080b0e':'#397da9'}/></radialGradient><linearGradient id="blade"><stop stopColor="#111214"/><stop offset=".5" stopColor="#505154"/><stop offset="1" stopColor="#17181a"/></linearGradient><clipPath id="iris"><circle cx="160" cy="160" r="112"/></clipPath><path id="toptext" d="M 25,160 A 135,135 0 0 1 295,160"/><path id="bottomtext" d="M 25,160 A 135,135 0 0 0 295,160"/></defs><circle cx="160" cy="160" r="151" fill="#353639" stroke="#777" strokeWidth="3"/><circle cx="160" cy="160" r="143" fill="#222325" stroke="#111" strokeWidth="3"/><circle cx="160" cy="160" r="117" fill="#111" stroke="#666" strokeWidth="3"/><circle cx="160" cy="160" r="112" fill="url(#glass)"/><g clipPath="url(#iris)">{Array.from({length:9},(_,i)=>{let p=ease((t*3-.2-i*.15)/.65),r=112*(.015+1.02*p),a=i*2*Math.PI/9+p*.27,d=2*Math.PI/9+.025,tw=.95*(1-p);const pt=(r:number,a:number)=>`${160+r*Math.cos(a)},${160+r*Math.sin(a)}`;return <path key={i} d={`M${pt(r,a)} C${pt(r+(121-r)*.28,a+tw*.25)} ${pt(r+(121-r)*.72,a+tw*.85)} ${pt(121,a+tw)} A121 121 0 0 1 ${pt(121,a+tw+d)} C${pt(r+(121-r)*.72,a+tw*.85+d)} ${pt(r+(121-r)*.28,a+tw*.25+d)} ${pt(r,a+d)} A${r} ${r} 0 0 0 ${pt(r,a)} Z`} fill="url(#blade)" stroke="#151618"/>})}</g><text fill="white" fontSize="13" fontWeight="bold" letterSpacing="1"><textPath href="#toptext" startOffset="50%" textAnchor="middle">RAJAT PRAKASH DHAL</textPath></text><text fill="white" fontSize="13" fontWeight="bold" letterSpacing="3"><textPath href="#bottomtext" startOffset="50%" textAnchor="middle">PORTFOLIO</textPath></text></svg>:<DesktopIntro t={t}/>}</div>}
function Belt({upper=false,edge=0,travel,width}:{upper?:boolean,edge?:number,travel:number,width:number}){const w=Math.max(20,width),r=5,angle=travel/r*180/Math.PI;return <div className={'rail mechanical-belt '+(upper?'upper':'lower')} style={{left:edge}} aria-hidden="true"><svg width="100%" height="12" viewBox={`0 0 ${w} 12`} preserveAspectRatio="none"><rect x=".5" y=".5" width={w-1} height="11" rx="5.5" fill="var(--muted)" stroke="currentColor" strokeWidth=".7"/>{Array.from({length:Math.ceil(w/10)+2},(_,i)=>{const x= i*10+((travel%10)+10)%10-10;return <path key={i} d={`M${x} 1V11`} stroke="currentColor" opacity=".42" strokeWidth=".7"/>})}{[6,w-6].map((x,i)=><g key={i} transform={`translate(${x} 6) rotate(${angle})`} stroke="currentColor" fill="var(--bg)" strokeWidth=".8"><circle r={r}/><path d="M-4 0H4M0 -4V4"/><circle r="1.2"/></g>)}</svg></div>}
function ControlIcon({kind}:{kind:string}){return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind==='sun'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:kind==='moon'?<path d="M20 15a8.5 8.5 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z"/>:<><path d="M3 9h4l5-4v14l-5-4H3z"/>{kind==='volume'?<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>:<path d="m16 9 5 6m0-6-5 6"/>}</>}</svg>}
function Desktop({list,active}:{list:Project[],active:boolean}){
 const root=useRef<HTMLDivElement>(null),[size,setSize]=useState({w:900,h:600}),[,render]=useState(0),[reading,setReading]=useState(false);
 type Thumb={p:Project,x:number}; type Lift={p:Project,x:number,y:number,start:number,restore:boolean,w:number,h:number};
 const sim=useRef({time:0,upperTravel:0,lowerTravel:0,last:0,restoreAt:0,rate:1,initialized:false,queue:[] as Thumb[],landed:[] as Thumb[],fall:null as null|{p:Project,start:number,x:number,y:number,viaGate:boolean},jobs:[] as {p:Project,x:number,y:number,start:number}[],lifts:[] as Lift[],stored:[] as Project[]});const s=sim.current;
 const {w:width,h:height}=size,sw=54,sh=76,edge=162,upper=110,cw=Math.min(340,width*.34,Math.max(36,(height-upper-52)/1.4)),ch=cw*1.4,speed=cw/2.2,T=1.65;
 const ids=new Set(list.map(p=>p.id));
 useEffect(()=>{const el=root.current;if(!el)return;const ro=new ResizeObserver(()=>setSize({w:el.clientWidth,h:el.clientHeight}));ro.observe(el);return()=>ro.disconnect()},[]);
 // Share the rendered trajectory with the clearance calculation.
 function fallPose(p:number,x:number,y:number){
 const slide=clamp(p/.18),descent=clamp((p-.18)/.27),grow=clamp((p-.45)/.55);
 const angle=p<.18?0:p<.45?-6*descent:-6*(1-grow);
 const fw=sw+(cw-sw)*grow,fh=sh+(ch-sh)*grow;
 const rad=Math.abs(angle)*Math.PI/180,ex=(fw*Math.cos(rad)+fh*Math.sin(rad)-fw)/2,ey=(fh*Math.cos(rad)+fw*Math.sin(rad)-fh)/2;
 const clearTop=upper+16;
 const fy=(p<.18?y:p<.45?y+(clearTop-y)*descent:clearTop+(height-24-ch-clearTop)*grow)+ey;
 const fx=p<.18?x*(1-slide):ex;
 return {fw,fh,fx,fy,angle,ex,ey};
 }
 function releaseClearance(x:number,y:number){
 let need=0;
 for(let i=0;i<=400;i++){
 const p=i/400,b=fallPose(p,x,y);
 if(b.fy+b.fh+b.ey>=height-24-ch && b.fy-b.ey<=height-24){
 need=Math.max(need,b.fx+b.fw+b.ex-speed*T*p);
 }
 }
 // Small numerical safety margin, not a fixed visual gap.
 return Math.max(0,need+0.5);
 }
 function tail(){return Math.max(edge,width-sw,...s.queue.map(b=>b.x+sw),...s.lifts.filter(b=>b.restore).map(b=>b.x+sw))}
 function store(p:Project){if(!s.stored.includes(p))s.stored.push(p)}
 useEffect(()=>{if(!s.initialized){s.initialized=true;s.landed=list.slice(0,Math.ceil(width/cw)).map((p,i)=>({p,x:i*cw}));s.queue=list.filter(p=>!s.landed.some(b=>b.p===p)).map((p,i)=>({p,x:edge+i*sw}));projects.filter(p=>!ids.has(p.id)).forEach(store);return}
 const lift=(p:Project,x:number,y:number,w:number,h:number)=>s.lifts.push({p,x,y,w,h,start:s.time,restore:false});
 s.queue=s.queue.filter(b=>{if(ids.has(b.p.id))return true;lift(b.p,b.x,upper-sh,sw,sh);return false});
 s.landed=s.landed.filter(b=>{if(ids.has(b.p.id))return true;lift(b.p,b.x,height-24-ch,cw,ch);return false});
 for(const b of s.lifts){if(b.restore&&!ids.has(b.p.id)){const a=ease((s.time-b.start)/.85);b.y=-b.h+(b.y+b.h)*a;b.start=s.time;b.restore=false;}}
 s.jobs=s.jobs.filter(b=>{if(ids.has(b.p.id))return true;lift(b.p,b.x,b.y,sw,sh);return false});
 },[list]);
 useEffect(()=>{let id=0;const frame=(n:number)=>{let dt=Math.min(.04,(n-(s.last||n))/1000);s.last=n;s.rate+=((reading?.1:1)-s.rate)*Math.min(1,dt*6);if(active){dt*=s.rate;s.time+=dt;s.lowerTravel+=speed*dt;
 s.landed.sort((a,b)=>a.x-b.x);for(let i=0;i<s.landed.length;i++){const b=s.landed[i];b.x=Math.max(b.x+speed*dt,i?s.landed[i-1].x+cw:0)}
 s.landed=s.landed.filter(b=>{if(b.x<=width)return true;if(ids.has(b.p.id))s.queue.push({p:b.p,x:tail()});else store(b.p);return false});
 // Treat descending cards as moving reserved slots until they touch the belt.
 const slots=[...s.queue,...s.lifts.filter(b=>b.restore)].sort((a,b)=>a.x-b.x);
 let front=edge;
 const beltVelocity=40+Math.min(140,Math.max(0,(slots[0]?.x??edge)-edge)*2.2);s.upperTravel-=beltVelocity*dt;
 for(const b of slots){const gap=Math.max(0,b.x-front);const velocity=40+Math.min(140,gap*2.2);b.x=Math.max(front,b.x-velocity*dt);front=b.x+sw;}
 s.lifts=s.lifts.filter(b=>{if(s.time-b.start<.85)return true;if(b.restore&&ids.has(b.p.id))s.queue.push({p:b.p,x:b.x});else store(b.p);return false});
 // Launch a new crane every 0.2 seconds, if a safe visible slot exists.
 const candidate=s.stored.find(p=>ids.has(p.id));
 if(candidate&&s.time>=s.restoreAt){
 const occupied=[...s.queue,...s.lifts.filter(b=>b.restore)].sort((a,b)=>a.x-b.x);
 let left=edge,slot:number|null=null;
 for(const b of occupied){if(b.x-left>=sw+2&&left+sw<=width){slot=left;break}left=Math.max(left,b.x+sw);}
 if(slot===null&&left+sw<=width)slot=left;
 if(slot!==null){s.stored=s.stored.filter(p=>p!==candidate);s.lifts.push({p:candidate,x:slot,y:upper-sh,w:sw,h:sh,start:s.time,restore:true});s.restoreAt=s.time+.2;mechanical('crane');}
 }
 s.queue.sort((a,b)=>a.x-b.x);
 if(s.fall&&s.time-s.fall.start>=T){mechanical('land');const p=s.fall.p;if(ids.has(p.id))s.landed.push({p,x:0});else s.lifts.push({p,x:0,y:height-24-ch,w:cw,h:ch,start:s.time,restore:false});s.fall=null}
 // Keep actual crane coordinates across queue changes; never derive position from the current index.
 const approach=(v:number,target:number,step:number)=>v+Math.sign(target-v)*Math.min(Math.abs(target-v),step);
 for(let i=0;i<s.jobs.length;i++){
 const j=s.jobs[i],target=i*sw;
 j.y=approach(j.y,10,100*dt);
 if(j.y===10){
 const safe=i?Math.max(target,s.jobs[i-1].x+sw):target;
 j.x=approach(j.x,safe,Math.min(900,Math.max(110,Math.abs(j.x-safe)*4))*dt);
 }
 }
 const nearest=Math.min(...s.landed.map(b=>b.x),Infinity);if(!s.fall&&nearest>=releaseClearance(s.jobs.length>0?0:edge,s.jobs.length>0?10:upper-sh)){const j=s.jobs[0];if(j&&j.x===0&&j.y===10){s.jobs.shift();mechanical('crane');s.fall={p:j.p,start:s.time,x:j.x,y:j.y,viaGate:false}}else if(!j&&s.queue[0]?.x<=edge+.5&&!s.lifts.some(b=>b.restore&&b.x<s.queue[0].x)){const b=s.queue.shift()!;mechanical('gate');s.fall={p:b.p,start:s.time,x:b.x,y:upper-sh,viaGate:true}}}
 }render(n);id=requestAnimationFrame(frame)};id=requestAnimationFrame(frame);return()=>cancelAnimationFrame(id)},[width,height,reading,active,list]);
 const f=s.fall,p=f?clamp((s.time-f.start)/T):0;
 const {fw,fh,fx,fy,angle}=fallPose(p,f?.x??0,f?.y??0);
 return <div className="desktop-machine" ref={root} onClick={e=>{if(e.target===e.currentTarget)setReading(false)}}><Belt upper edge={edge} travel={s.upperTravel} width={width-edge}/><div className="crane-lines" aria-hidden="true">{s.jobs.map(j=><div key={j.p.id} className="machine-rope" style={{left:j.x+sw/2,height:j.y+110}}/>)}{s.lifts.map(b=>{const a=ease((s.time-b.start)/.85),y=b.restore?-b.h+(b.y+b.h)*a:b.y-(b.y+b.h)*a;return <div key={b.p.id} className="machine-rope" style={{left:b.x+b.w/2,height:Math.max(0,y+110)}}/>})}</div><div className="gate" style={{left:edge-7,height:f?.viaGate&&p<.2?0:sh/2}}/>{s.queue.map(b=><button className="thumb" key={b.p.id} style={{left:b.x,width:sw}} onClick={e=>{e.stopPropagation();if(s.jobs.length>=3)return;s.queue=s.queue.filter(q=>q!==b);s.jobs.push({p:b.p,x:b.x,y:upper-sh,start:s.time})}}><Art p={b.p}/></button>)}{s.jobs.map(j=>{const x=j.x;return <div className="crane" key={j.p.id} style={{left:x,top:0,width:sw}}><div style={{height:j.y}}/><div className="mini" style={{width:sw}}><Art p={j.p}/></div></div>})}{s.lifts.map(b=>{const a=ease((s.time-b.start)/.85),y=b.restore?-b.h+(b.y+b.h)*a:b.y-(b.y+b.h)*a;return <div className="filter-lift" key={b.p.id} style={{left:b.x,top:y,width:b.w,height:b.h}}>{b.w===sw?<Art p={b.p}/>:<Card p={b.p}/>}</div>})}{f&&<div className="fall" style={{width:fw,height:fh,left:fx,top:fy,bottom:'auto',transform:`rotate(${angle}deg)`}}><div style={{width:cw,height:ch,transformOrigin:"top left",transform:`scale(${fw/cw},${fh/ch})`}}><Card p={f.p}/></div></div>}{s.landed.map(b=><div className="landed" key={b.p.id} style={{left:b.x,width:cw,height:ch}}><Card p={b.p} onClick={()=>setReading(!reading)}/></div>)}<Belt travel={s.lowerTravel} width={width}/><div className="speed">{reading?'10% · READING':'100%'}</div></div>
}
function MobileCrane({p,index,origin}:{p:Project,index:number,origin?:{x:number,y:number,side:number}}){const ref=useRef<HTMLDivElement>(null),[moving,setMoving]=useState(true);useEffect(()=>{const el=ref.current;if(!el||!origin){setMoving(false);return}const x=origin.x,y=origin.y;const handle=el.querySelector<HTMLElement>('.mobile-crane-handle')!;const reach=handle.animate([{transform:`translateX(${origin.side<0?-x-50:innerWidth-x+50}px)`},{transform:'translateX(0)'}],{duration:260,fill:'both'});let travel:Animation|undefined;reach.onfinish=()=>{travel=el.animate([{transform:`translate(${x-5}px,${y-4-index*12}px)`},{transform:'translate(0,0)'}],{duration:620,easing:'cubic-bezier(.35,0,.2,1)',fill:'both'});travel.onfinish=()=>setMoving(false)};el.style.transform=`translate(${x-5}px,${y-4-index*12}px)`;return()=>{reach.cancel();travel?.cancel()}},[]);return <div ref={ref} className="mobile-crane-card" data-moving={moving} style={{top:index*12,left:5}}><span className="mobile-crane-handle" style={{[origin?.side===1?'left':'right']:'100%'}}/><Art p={p}/></div>}
function MobileStrip({list,onPick}:{list:Project[],onPick:(p:Project,e:React.MouseEvent<HTMLButtonElement>)=>void}){
 const strip=useRef<HTMLDivElement>(null),positions=useRef(new Map<Project['id'],number>()),nodes=useRef(new Map<Project['id'],HTMLButtonElement>()),latest=useRef(list);latest.current=list;
 useEffect(()=>{let frame=0,last=performance.now();const tick=(now:number)=>{const dt=Math.min(.05,(now-last)/1000);last=now;const items=latest.current, map=positions.current, ids=new Set(items.map(p=>p.id));for(const id of map.keys())if(!ids.has(id))map.delete(id);let front=0;for(const p of items){let x=map.get(p.id);if(x===undefined)x=map.size?Math.max(front,strip.current?.clientWidth||0):front;const gap=Math.max(0,x-front);x=Math.max(front,x-Math.min(gap,(38+gap*2.5)*dt));map.set(p.id,x);const el=nodes.current.get(p.id);if(el)el.style.transform=`translateX(${x}px)`;front=x+35;}frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[]);
 return <div className="mobile-strip" ref={strip}>{list.map(p=><button key={p.id} ref={el=>{if(el)nodes.current.set(p.id,el);else nodes.current.delete(p.id)}} style={{transform:`translateX(${positions.current.get(p.id)??Math.max(0,strip.current?.clientWidth||0)}px)`}} onClick={e=>onPick(p,e)}><Art p={p}/></button>)}</div>
}
function Mobile({list,active,navTarget}:{list:Project[],active:boolean,navTarget:HTMLSpanElement|null}){
 const [current,setCurrent]=useState<Project>(list[0]),[queue,setQueue]=useState<Project[]>([]),[belt,setBelt]=useState<Project[]>(()=>list.slice(1)),[phase,setPhase]=useState(0),[drop,setDrop]=useState(false),[entering,setEntering]=useState(false);
 const root=useRef<HTMLDivElement>(null),[origins,setOrigins]=useState<Record<string,{x:number,y:number,side:number}>>({});const history=useRef<Project[]>([]),busy=useRef(false);
 const next=(previous=false)=>{
  if(busy.current||drop||!list.length||root.current?.querySelector('.mobile-crane-card[data-moving=true]'))return;
  const prior=previous?history.current.pop():undefined;if(previous&&!prior)return;
  const target=prior||queue[0]||belt[0];if(!target||target===current)return;
  busy.current=true;if(!previous&&current)history.current.push(current);
  const waiting=queue.filter(p=>p!==target&&p!==current);
  if(previous&&current&&list.includes(current))waiting.unshift(current);
  const overflow=waiting.splice(3);
  const remaining=belt.filter(p=>p!==target&&p!==current&&!waiting.includes(p)&&!overflow.includes(p));
  for(const p of [...overflow,...(!previous&&current&&list.includes(current)?[current]:[])])if(!remaining.includes(p))remaining.push(p);
  setDrop(true);mechanical('gate');setTimeout(()=>{setCurrent(target);setQueue(waiting);setBelt(remaining);if(current)setOrigins(o=>{const n={...o};delete n[current.id];return n});setPhase(0);setDrop(false);setEntering(true);setTimeout(()=>{setEntering(false);busy.current=false;mechanical('land')},480)},520);
 };
 useEffect(()=>{history.current=history.current.filter(p=>list.includes(p));const waiting=queue.filter(p=>list.includes(p));setQueue(waiting);const target=list.includes(current)?current:list[0];setBelt(b=>{const kept=b.filter(p=>list.includes(p)&&p!==target&&!waiting.includes(p));return [...kept,...list.filter(p=>p!==target&&!waiting.includes(p)&&!kept.includes(p))]});if(!list.includes(current)){setDrop(true);const id=setTimeout(()=>{setCurrent(target);setPhase(0);setDrop(false);mechanical('land')},430);return()=>clearTimeout(id)}},[list]);
 useEffect(()=>{if(!active||drop)return;const id=setInterval(()=>setPhase(p=>Math.min(1,p+.01)),60);return()=>clearInterval(id)},[active,drop]);
 useEffect(()=>{if(active&&phase>=1&&!drop){const id=setInterval(()=>next(),100);return()=>clearInterval(id)}},[active,phase,drop,queue,belt,list,current]);
 return <div className="mobile-machine" ref={root}><MobileStrip list={belt} onPick={(p,e)=>{if(queue.length>=3||queue.includes(p)||p===current||drop||busy.current)return;const r=root.current!.getBoundingClientRect(),b=e.currentTarget.getBoundingClientRect();setOrigins(o=>({...o,[p.id]:{x:b.left-r.left,y:b.top-r.top,side:b.left-r.left<r.width/2?-1:1}}));setBelt(b=>b.filter(v=>v!==p));setQueue(q=>[...q,p]);mechanical('crane')}}/><div className="mobile-queue">{queue.map((p,i)=><MobileCrane key={p.id} p={p} index={i} origin={origins[p.id]}/>)}</div>{navTarget&&createPortal(<button aria-label="Previous card" title="Previous card" disabled={drop||!history.current.length} onClick={()=>next(true)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button>,navTarget)}<div className={'mobile-card '+(drop?'dropping':entering?'entering':'')} onClick={()=>next()}>{current&&<Card p={current}/>}</div><div className={'lever '+(drop?'open':'')}><span className="lever-panel left"><i style={{width:`${phase*100}%`}}/></span><span className="lever-panel right"><i style={{width:`${phase*100}%`}}/></span></div></div>
}
// Common tooth pitch, unequal wheel sizes and asymmetric connected trains.
type Wheel={x:number,y:number,teeth:number,reverse:boolean,phase:number};
const pitch=1.65;
const gearPositions:Wheel[][]=[
 [{x:0,y:0,teeth:24,reverse:false,phase:0}],
 [{x:-30,y:8,teeth:20,reverse:false,phase:0}],
 [{x:0,y:-8,teeth:22,reverse:false,phase:0}]
];
function addWheel(n:number,parent:number,teeth:number,deg:number){
 const list=gearPositions[n],p=list[parent],a=deg*Math.PI/180,d=(p.teeth+teeth)*pitch;
 const phase=deg+180-(180-(deg-p.phase)*p.teeth)/teeth;
 list.push({x:p.x+d*Math.cos(a),y:p.y+d*Math.sin(a),teeth,reverse:!p.reverse,phase});
}
addWheel(0,0,12,-105);addWheel(0,0,16,153);addWheel(0,0,10,25);addWheel(0,3,8,-65);
addWheel(1,0,12,12);addWheel(1,1,18,-24);addWheel(1,0,9,195);
addWheel(2,0,10,-145);addWheel(2,0,15,42);addWheel(2,2,9,5);addWheel(2,0,8,135);addWheel(2,1,8,-35);
const gearOutline=(teeth:number)=>Array.from({length:teeth},(_,i)=>[[-.5,-3],[-.32,-3],[-.25,3],[.25,3],[.32,-3],[.5,-3]].map(([f,offset])=>{const a=(i+f)*2*Math.PI/teeth,r=teeth*pitch+offset;return `${Math.cos(a)*r},${Math.sin(a)*r}`})).flat().join(' ');
const cableLayouts=Array.from({length:5},()=>Array.from({length:3},(_,n)=>[false,true].map(bottom=>{
 const count=2+Math.floor(Math.random()*6), weights=Array.from({length:count+1},()=>.35+Math.random()*1.8),total=weights.reduce((a,b)=>a+b,0);let sum=0;
 return Array.from({length:count},(_,k)=>{sum+=weights[k];const x=18+324*sum/total,edge=bottom?300:0;
 const wheels=gearPositions[n].map(w=>({x:180+w.x*1.764,y:150+w.y*1.764,r:w.teeth*pitch*1.764}));
 const wheel=wheels.reduce((a,b)=>Math.hypot(a.x-x,(a.y-edge)*.65)<Math.hypot(b.x-x,(b.y-edge)*.65)?a:b);
 const r=wheel.r*.72+(k%3)*1.1,side=x<wheel.x?-1:1,dir=bottom?-1:1;
 const startAngle=Math.atan2(edge-wheel.y,x-wheel.x),dist=Math.hypot(x-wheel.x,edge-wheel.y),angle=startAngle+side*dir*Math.acos(Math.min(.99,r/dist));
 const sweep=side*dir>0?0:1,endAngle=angle+(sweep?1:-1)*(1.5+Math.random()*1.1);
 const point=(a:number)=>[wheel.x+r*Math.cos(a),wheel.y+r*Math.sin(a)];const [tx,ty]=point(angle),[ex,ey]=point(endAngle);
 return {x,edge,path:`M${x} ${edge} L${tx} ${ty} A${r} ${r} 0 0 ${sweep} ${ex} ${ey}`};
 });
})));
function GearConnector({index}:{index:number}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=ref.current!;let frame=0,angle=0,last=performance.now(),previousScroll=window.scrollY;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const update=(now:number)=>{const dt=Math.min(.05,(now-last)/1000);last=now;const scroll=window.scrollY;const delta=scroll-previousScroll;previousScroll=scroll;const rect=el.getBoundingClientRect();if(!reduced.matches&&rect.bottom>=0&&rect.top<=innerHeight){angle=angle+dt*8+delta*.65;el.style.setProperty('--gear-angle',`${angle}deg`);el.style.setProperty('--reverse-angle',`${-angle+11.25}deg`)}frame=requestAnimationFrame(update)};
  frame=requestAnimationFrame(update);return()=>cancelAnimationFrame(frame);
 },[]);
 return <div ref={ref} className={`gear-connector ${index===0?'gear-top':''}`} aria-hidden="true">{[0,1,2].map(n=><div className="gear-station" key={n}><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
 <g strokeWidth="1.15">{cableLayouts[index][n].map((routes,side)=>routes.map(({x,edge,path},k)=><g key={`${side}-${k}`}><path d={path}/>{index===0&&edge===0?<path d={`M${x} -500 V0`}/>:<path d={`M${x-4} ${edge===0?1:299} h8`} strokeWidth="1.8"/>}</g>))}</g>
 <g transform="translate(180 150) scale(1.764)">
 {gearPositions[n].map((w,i)=>{const r=w.teeth*pitch,outline=gearOutline(w.teeth),ratio=(w.reverse?-1:1)*20/w.teeth;return <g key={i} transform={`translate(${w.x} ${w.y})`}><g style={{transform:`rotate(calc(var(--gear-angle) * ${ratio} + ${w.phase}deg))`,transformOrigin:'0 0'}}><polygon points={outline} strokeWidth="1.15"/><polygon points={outline} transform="scale(.96) rotate(.7)" strokeWidth=".45" opacity=".55"/><circle r={r*.72} strokeWidth=".9"/><circle r={r*.66} strokeWidth=".45"/>{[0,120,240].map(a=><g key={a} transform={`rotate(${a})`}><circle cx={r*.48} r={r*.1} strokeWidth=".85"/></g>)}<circle r={r*.28} strokeWidth="1.1"/><circle r={r*.19} strokeWidth=".7"/><path d={`M${-r*.11} ${-r*.11} L${r*.11} ${r*.11} M${-r*.11} ${r*.11} L${r*.11} ${-r*.11}`} strokeWidth=".8"/></g></g>})}

 </g></svg></div>)}</div>;
}

function InfoSections(){
 const [active,setActive]=useState(0);
 const navigate=useRef<(i:number)=>void>(()=>{});
 useEffect(()=>{
  const root=document.documentElement;
  const nav=document.querySelector<HTMLElement>('.info .section-nav')!;
  const info=nav.closest<HTMLElement>('.info')!;
  const measure=()=>{if(innerWidth<700)info.style.setProperty('--mobile-info-top',`${Math.ceil(nav.getBoundingClientRect().bottom)+5}px`);else info.style.removeProperty('--mobile-info-top')};
  measure();const observer=new ResizeObserver(measure);observer.observe(nav);window.addEventListener('resize',measure);
  root.classList.add('info-snap');
  let frame=0,locked=false,lastWheel=0,started=0,unlock=0;
  const panels=()=>sections.map((_,i)=>document.getElementById(`section${i}`)!);
  const offset=()=>parseFloat(getComputedStyle(panels()[0]).scrollMarginTop)||0;
  const position=(el:HTMLElement)=>el.getBoundingClientRect().top+window.scrollY-offset();
  const nearest=()=>panels().reduce((best,el,i,all)=>Math.abs(position(el)-window.scrollY)<Math.abs(position(all[best])-window.scrollY)?i:best,0);
  const update=()=>{frame=0;setActive(nearest())};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const release=()=>{clearTimeout(unlock);unlock=window.setTimeout(()=>{if(performance.now()-lastWheel<180||performance.now()-started<700){release();return}locked=false},180)};
  const go=(i:number)=>{const el=panels()[i];if(!el)return;locked=true;started=performance.now();setActive(i);el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant' as ScrollBehavior:'smooth',block:'start'});release()};
  navigate.current=go;
  const wheel=(e:WheelEvent)=>{
   if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
   lastWheel=performance.now();
   if(locked){e.preventDefault();release();return}
   const i=nearest(),el=panels()[i],direction=e.deltaY>0?1:-1;
   const top=position(el),bottom=el.getBoundingClientRect().bottom+window.scrollY-window.innerHeight;
   // Allow reading inside a panel taller than the viewport.
   if(bottom>top+4&&((direction>0&&window.scrollY<bottom-4)||(direction<0&&window.scrollY>top+4)))return;
   e.preventDefault();go(Math.max(0,Math.min(sections.length-1,i+direction)));
  };
  update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('wheel',wheel,{passive:false});
  return()=>{observer.disconnect();window.removeEventListener('resize',measure);root.classList.remove('info-snap');window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('wheel',wheel);cancelAnimationFrame(frame);clearTimeout(unlock);navigate.current=()=>{}};
 },[]);
 const go=(i:number)=>{navigate.current(i);mechanical()};
 return <><nav className="section-nav" aria-label="Info sections">{sections.map((s,i)=><a href={`#section${i}`} key={s.title} className={active===i?'active':''} aria-current={active===i?'location':undefined} onClick={e=>{e.preventDefault();go(i)}}><em>0{i+1}</em> {s.title}</a>)}</nav><div className="info-portrait-overlay"><figure className="about-portrait"><img src={`${import.meta.env.BASE_URL}pixel-turntable.webp`} alt="Animated pixel-art avatar of Rajat Prakash Dhal"/><div className="about-platform" aria-hidden="true"><div className="podium-gears">{[0,1,2].map(i=><svg key={i} viewBox="0 0 40 40" className="podium-gear"><g fill="var(--bg)" stroke="var(--fg)" strokeWidth="1.5">{Array.from({length:10},(_,j)=><rect key={j} x="17" y="1" width="6" height="7" transform={`rotate(${j*36} 20 20)`}/>)}<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="5"/></g></svg>)}</div></div></figure></div>{sections.map((s,i)=><React.Fragment key={s.title}>{i>0&&<GearConnector index={i}/>}<section id={`section${i}`}>{i===0&&<GearConnector index={0}/>}<div className="section-label">0{i+1} — {s.title}</div>{i===0?<div className="about-layout"><div className="about-copy"><div className="about-eyebrow">HELLO, I’M</div><h1>Rajat Prakash Dhal.</h1><p className="about-lead">Computer science graduate. Curious builder. Continuous learner.</p><p>I enjoy exploring how technology works and turning ideas into practical digital experiences. My interests span software development, design, testing and automation.</p><p>Through my Android development internship and independent projects, I’ve gained hands-on experience building applications and solving real problems. I’m currently looking for opportunities to learn, contribute and grow in technology.</p><div className="about-meta">BENGALURU, INDIA <span>·</span> OPEN TO OPPORTUNITIES</div></div></div>:<div className="info-copy">{s.title==='SKILLS'?<><h1>My toolkit.</h1><div className="skill-grid">{["React","TypeScript","JavaScript","Next.js","Node.js","Express","PostgreSQL","MongoDB","Firebase","Kotlin","Python","Docker","Git","n8n"].map(skill=><div key={skill}>{skill}</div>)}</div></>:s.title==='EXPERIENCE'?<><h1>Experience.</h1><div className="experience-entry"><span className="company-icon">M</span><div><strong>MindMatrix.io</strong><p>Android Development Intern · Mar–May 2026</p><p>Built Android applications using Kotlin, Jetpack Compose, MVVM and Room, including dictionary and agricultural advisory applications.</p></div></div></>:<><h1>{s.headline}</h1><p>{s.body}</p></>}</div>}</section></React.Fragment>)}</>;
}
function App(){const [navTarget,setNavTarget]=useState<HTMLSpanElement|null>(null);const [mobile,setMobile]=useState(innerWidth<700),[dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark'),[sound,setSound]=useState(false),[intro,setIntro]=useState(true),[page,setPage]=useState('WORK'),[expanded,setExpanded]=useState(false),[selected,setSelected]=useState<string[]>([]);useEffect(()=>{const fn=()=>setMobile(innerWidth<700);addEventListener('resize',fn);return()=>removeEventListener('resize',fn)},[]);useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark]);const list=React.useMemo(()=>projects.filter(p=>!selected.length||p.tags.some(t=>selected.includes(t))),[selected]);const toggle=(tag:string)=>setSelected(s=>tag==='ALL'?[]:s.includes(tag)?s.filter(t=>t!==tag):[...s,tag]);const beep=()=>mechanical();const filters=<div className="filters">{['ALL',...tags].map(t=><button key={t} className={(t==='ALL'?!selected.length:selected.includes(t))?'selected':''} onClick={()=>{toggle(t);beep()}}>{t} <em>{String(t==='ALL'?projects.length:projects.filter(p=>p.tags.includes(t)).length).padStart(2,'0')}</em></button>)}</div>;const extras=<div className="extras">{[['LINKEDIN',contact.linkedin],['GITHUB',contact.github],['LEETCODE',contact.leetcode]].map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer" onClick={beep}>{name}</a>)}</div>;const controls=<div className="utility-controls"><span className="utility-name">RAJAT PRAKASH DHAL</span><span className="utility-avatar"><img className={page==='WORK'?'visible':''} src={`${import.meta.env.BASE_URL}profile-real.webp`} alt={page==='WORK'?'Rajat Prakash Dhal':''}/><img className={page==='INFO'?'visible pixel':'pixel'} src={`${import.meta.env.BASE_URL}profile-pixel.webp`} alt={page==='INFO'?'Pixel-art portrait of Rajat':''}/></span><button aria-label={dark?'Switch to light theme':'Switch to dark theme'} title={dark?'Day':'Night'} onClick={()=>{setDark(!dark);beep()}}><ControlIcon kind={dark?'sun':'moon'}/></button><button aria-label={sound?'Mute sound':'Enable sound'} aria-pressed={sound} title={sound?'Sound on':'Sound off'} onClick={()=>{soundEnabled=!sound;setSound(!sound);if(!sound)mechanical('click',true)}}><ControlIcon kind={sound?'volume':'mute'}/></button></div>;return <><header className="nav"><button className={expanded?'active':''} onClick={()=>{setExpanded(!expanded);beep()}}>{expanded?'−':'+'}</button>{mobile&&<span className="mobile-previous-slot" ref={setNavTarget}/>} {['WORK','INFO'].map(p=><button key={p} className={page===p?'active':''} onClick={()=>{setPage(p);window.scrollTo(0,0);beep()}}>{p}</button>)}{expanded&&!mobile&&extras}{mobile&&controls}</header>{!mobile&&controls}{!mobile&&page==='WORK'&&filters}{mobile&&expanded&&<div className="popover">{page==='WORK'&&filters}{extras}</div>}<main className={page==='WORK'?'work':'info'}>{page==='WORK'?(mobile?<Mobile list={list} active={!intro} navTarget={navTarget}/>:<Desktop list={list} active={!intro}/>):<InfoSections/>}</main>{intro&&<Intro mobile={mobile} dark={dark} done={()=>setIntro(false)}/>}</>};createRoot(document.getElementById('root')!).render(<App/>);
