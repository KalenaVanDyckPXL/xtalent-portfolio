/* Spelmotor: canvas, pincet, botsingsdetectie, geluid, dossier. */
/* =========================================================================
   SPEL
   ========================================================================= */
const W=1000, H=700;
const cv=document.getElementById("cv"), ctx=cv.getContext("2d");
const $=s=>document.querySelector(s);
function resize(){ const dpr=Math.min(window.devicePixelRatio||1,2); const r=cv.getBoundingClientRect(); cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr); }
addEventListener("resize",resize);

PIECES.forEach(p=>{ p.done=false; p.x=p.cav[0]; p.y=p.cav[1];
  p.path=new Path2D(); p.ch.forEach(([x,y],i)=>i?p.path.lineTo(x,y):p.path.moveTo(x,y));
  p.exit=p.ch[p.ch.length-1]; });

const st={playing:false, held:null, ptr:{x:-99,y:-99,inside:false}, inc:0, t0:0, tElapsed:0, holdT:0, cool:0, nose:0, incIdx:0, sound:true, xray:false, eggs:new Set(), labs:new Set(), ach:new Set(), bpm:72, danger:0};

let ac=null;
function beep(freq,dur,type="square",vol=.12){ if(!st.sound) return; try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=freq; o.connect(g); g.connect(ac.destination); const t=ac.currentTime; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur); o.start(t); o.stop(t+dur);}catch(e){} }
const buzz=()=>{beep(110,.45,"sawtooth",.18); beep(116,.45,"square",.08);};
const ding=()=>{beep(880,.12,"sine",.15); setTimeout(()=>beep(1320,.2,"sine",.12),110);};

function toLogic(e){ const r=cv.getBoundingClientRect(); const off = e.pointerType==="touch" ? 48 : 0; return {x:(e.clientX-r.left)/r.width*W, y:(e.clientY-off-r.top)/r.height*H}; }
cv.addEventListener("pointerdown",e=>{
  if(!st.playing) return; cv.setPointerCapture(e.pointerId);
  const p=toLogic(e); Object.assign(st.ptr,p,{inside:true});
  if(st.xray){ const eg=EGGS.findIndex(g=>Math.hypot(g.x-p.x,g.y-p.y)<22); if(eg>-1){ openEgg(eg); return; } }
  const hit=PIECES.find(q=>!q.done && Math.hypot(q.x-p.x,q.y-p.y)<q.pr+10);
  if(hit){ st.held=hit; st.holdT=0; beep(520,.06,"sine",.08); $("#hint").style.opacity=0; }
});
cv.addEventListener("pointermove",e=>{ Object.assign(st.ptr,toLogic(e),{inside:true}); });
const release=()=>{ if(st.held){ const p=st.held; p.x=p.cav[0]; p.y=p.cav[1]; st.held=null; } };
cv.addEventListener("pointerup",release); cv.addEventListener("pointercancel",release);
cv.addEventListener("pointerleave",e=>{ st.ptr.inside=false; if(e.pointerType!=="touch") release(); });

function safe(p,x,y){
  if(Math.hypot(x-p.cav[0],y-p.cav[1])<=p.cav[2]) return true;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.lineWidth=p.w; ctx.lineCap="round"; ctx.lineJoin="round";
  const ok=ctx.isPointInStroke(p.path,x,y); ctx.restore(); return ok;
}
function pieceSafe(p,x,y,m=0){ const R=p.pr+m; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; if(!safe(p,x+Math.cos(a)*R,y+Math.sin(a)*R)) return false;} return true; }

function incident(){
  st.inc++; st.cool=.7; st.nose=1; $("#inc").textContent=st.inc; buzz();
  const b=$("#board"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
  const f=$("#flash"); f.classList.add("on"); setTimeout(()=>f.classList.remove("on"),60);
  const [t,m]=INCIDENTS[st.incIdx++%INCIDENTS.length]; const to=$("#toast"); to.innerHTML=`<b>⚠ ${t}</b>${m}`; to.classList.add("on");
  clearTimeout(incident.tm); incident.tm=setTimeout(()=>to.classList.remove("on"),2600);
  release();
}
function extracted(p){ p.done=true; st.held=null; ding(); updateHP(); unlock('first'); openPiece(p,true); }
function updateHP(){ const n=PIECES.filter(p=>p.done).length; $("#hp").style.width=(n/PIECES.length*100)+"%"; $("#hp").style.backgroundPosition=`${100-n/PIECES.length*100}% 0`; renderDossier(); }

function rr(x,y,w,h,r){ ctx.beginPath(); ctx.roundRect(x,y,w,h,r); }
function drawPatient(t){
  ctx.fillStyle="#13213a"; rr(150,24,700,660,40); ctx.fill();
  ctx.strokeStyle="#1e2f4f"; ctx.lineWidth=2; ctx.stroke();
  const metal="#6f7f99", metalD="#4b5a73", panel="#8a99b3";
  ctx.strokeStyle="#2e3d58"; ctx.lineWidth=14; ctx.lineCap="round";
  [[330,230,300,220],[670,230,700,220],[430,470,425,490],[570,470,575,490]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();});
  ctx.fillStyle=metalD; rr(232,205,86,250,22); ctx.fill(); rr(682,205,86,250,22); ctx.fill();
  rr(380,485,92,190,20); ctx.fill(); rr(528,485,92,190,20); ctx.fill();
  ctx.fillStyle=metal; rr(330,188,340,290,18); ctx.fill();
  ctx.strokeStyle="#5d6c86"; ctx.lineWidth=2;
  for(let y=214;y<470;y+=26){ ctx.beginPath(); ctx.moveTo(346,y); ctx.lineTo(654,y); ctx.stroke(); }
  for(let i=0;i<9;i++){ const y=201+i*26; ctx.fillStyle = (i+Math.floor(t*2))%4===0 ? "#3ecf8e" : "#2a3b55"; ctx.beginPath(); ctx.arc(648,y,3.5,0,7); ctx.fill(); }
  ctx.fillStyle=metalD; rr(476,168,48,26,6); ctx.fill();
  ctx.fillStyle=panel; rr(392,36,216,138,22); ctx.fill();
  ctx.fillStyle="#1b2a44"; rr(406,50,188,110,14); ctx.fill();
  ctx.strokeStyle=metalD; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(560,36); ctx.lineTo(578,12); ctx.stroke();
  ctx.fillStyle="#f5b546"; ctx.beginPath(); ctx.arc(578,12,6,0,7); ctx.fill();
  const sick = PIECES.filter(p=>p.done).length < PIECES.length;
  ctx.fillStyle = sick ? "#ff8a8f" : "#3ecf8e";
  if(sick){ ctx.font="600 26px JetBrains Mono, monospace"; ctx.textAlign="center"; ctx.fillText("x",546,88); ctx.fillText("x",584,88); }
  else { ctx.beginPath(); ctx.arc(546,80,7,0,7); ctx.arc(584,80,7,0,7); ctx.fill(); }
  const n=st.nose; ctx.fillStyle = n>0 ? `rgba(255,${80-60*n},${90-70*n},1)` : "#5a2730";
  ctx.beginPath(); ctx.arc(565,108,9,0,7); ctx.fill();
  if(n>0){ ctx.fillStyle=`rgba(255,60,70,${.35*n})`; ctx.beginPath(); ctx.arc(565,108,26,0,7); ctx.fill(); }
  ctx.strokeStyle = sick ? "#ff8a8f" : "#3ecf8e"; ctx.lineWidth=3; ctx.beginPath();
  if(sick){ ctx.moveTo(548,140); ctx.quadraticCurveTo(565,130,582,140); } else { ctx.moveTo(548,134); ctx.quadraticCurveTo(565,148,582,134); }
  ctx.stroke();
  ctx.fillStyle="#c9d3e3"; ctx.font="600 13px JetBrains Mono, monospace"; ctx.textAlign="center";
  ctx.fillText("PATIENT-0 · kvd-srv-01", 500, 688);
}
function drawCavity(p){
  ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.strokeStyle="#c47a3a"; ctx.lineWidth=p.w+8; ctx.stroke(p.path);
  ctx.fillStyle="#c47a3a"; ctx.beginPath(); ctx.arc(p.cav[0],p.cav[1],p.cav[2]+4,0,7); ctx.fill();
  ctx.strokeStyle="#0a1120"; ctx.lineWidth=p.w; ctx.stroke(p.path);
  ctx.fillStyle="#0a1120"; ctx.beginPath(); ctx.arc(p.cav[0],p.cav[1],p.cav[2],0,7); ctx.fill();
  const [ex,ey]=p.exit; ctx.strokeStyle = p.done ? "#2a3b55" : "#3ecf8e"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(ex,ey,p.w/2-6,0,7); ctx.stroke(); ctx.beginPath(); ctx.arc(ex,ey,3,0,7); ctx.fillStyle=ctx.strokeStyle; ctx.fill();
}
function icon(shape,x,y,r,col){
  ctx.save(); ctx.translate(x,y); ctx.fillStyle=col; ctx.strokeStyle=col; ctx.lineWidth=3; ctx.lineCap="round";
  const s=r/16; ctx.scale(s,s);
  switch(shape){
    case "cloud": ctx.beginPath(); ctx.arc(-6,3,7,0,7); ctx.arc(2,-3,9,0,7); ctx.arc(9,4,6,0,7); ctx.fill(); ctx.fillRect(-6,3,15,7); break;
    case "heart": ctx.beginPath(); ctx.moveTo(0,12); ctx.bezierCurveTo(-18,-1,-9,-15,0,-5); ctx.bezierCurveTo(9,-15,18,-1,0,12); ctx.fill(); break;
    case "flag": ctx.fillRect(-9,-12,3,25); ctx.beginPath(); ctx.moveTo(-6,-12); ctx.lineTo(12,-6); ctx.lineTo(-6,1); ctx.fill(); break;
    case "globe": ctx.beginPath(); ctx.arc(0,0,12,0,7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0,0,5,12,0,0,7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-12,0); ctx.lineTo(12,0); ctx.stroke(); break;
    case "shield": ctx.beginPath(); ctx.moveTo(0,-13); ctx.lineTo(11,-8); ctx.lineTo(10,3); ctx.quadraticCurveTo(7,10,0,13); ctx.quadraticCurveTo(-7,10,-10,3); ctx.lineTo(-11,-8); ctx.closePath(); ctx.fill(); ctx.strokeStyle="#0b1220"; ctx.beginPath(); ctx.moveTo(-5,0); ctx.lineTo(-1,4); ctx.lineTo(6,-4); ctx.stroke(); break;
    case "trophy": ctx.beginPath(); ctx.moveTo(-9,-12); ctx.lineTo(9,-12); ctx.lineTo(7,-1); ctx.quadraticCurveTo(0,5,-7,-1); ctx.closePath(); ctx.fill(); ctx.fillRect(-2,2,4,6); ctx.fillRect(-7,8,14,4); ctx.beginPath(); ctx.arc(-10,-7,4,Math.PI*.5,Math.PI*1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(10,-7,4,-Math.PI*.5,Math.PI*.5); ctx.stroke(); break;
    case "bones": for(const yy of [-8,0,8]){ ctx.fillRect(-7,yy-2,14,4); ctx.beginPath(); ctx.arc(-8,yy,3,0,7); ctx.arc(8,yy,3,0,7); ctx.fill(); } break;
    case "mirror": ctx.beginPath(); ctx.ellipse(0,-3,9,11,0,0,7); ctx.stroke(); ctx.fillRect(-1.5,8,3,6); break;
    case "gear": ctx.beginPath(); ctx.arc(0,0,7,0,7); ctx.stroke(); for(let i=0;i<8;i++){ ctx.save(); ctx.rotate(i*Math.PI/4); ctx.fillRect(-2,-13,4,5); ctx.restore(); } break;
  }
  ctx.restore();
}
function drawPiece(p,t,held){
  if(p.done) return;
  const glow = held ? 1 : .55+.45*Math.sin(t*3+p.cav[0]);
  ctx.fillStyle=`rgba(54,197,192,${.18*glow})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.pr+8,0,7); ctx.fill();
  ctx.fillStyle="#e9eef7"; ctx.beginPath(); ctx.arc(p.x,p.y,p.pr,0,7); ctx.fill();
  ctx.strokeStyle=p.color; ctx.lineWidth=3; ctx.stroke();
  icon(p.shape,p.x,p.y,p.pr*.62,p.color);
}
function drawTweezers(){
  if(!st.ptr.inside || !st.playing) return;
  const {x,y}=st.held?{x:st.held.x,y:st.held.y}:st.ptr;
  const open = st.held ? 4 : 12;
  ctx.save(); ctx.translate(x,y); ctx.rotate(-.65);
  ctx.strokeStyle="#d7dee9"; ctx.lineWidth=5; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(-open/2,-4); ctx.lineTo(-7,-120); ctx.moveTo(open/2,-4); ctx.lineTo(7,-120); ctx.stroke();
  ctx.strokeStyle="#8794aa"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(-7,-120); ctx.lineTo(7,-120); ctx.stroke();
  ctx.restore();
  if(!st.held){ ctx.fillStyle="#36c5c0"; ctx.beginPath(); ctx.arc(x,y,3,0,7); ctx.fill(); }
}

let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000); last=now; const t=now/1000;
  if(st.playing){ st.tElapsed=(now-st.t0)/1000; const s=Math.floor(st.tElapsed); $("#tm").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }
  st.cool=Math.max(0,st.cool-dt); st.nose=Math.max(0,st.nose-dt*1.4);
  if(st.held){
    st.holdT+=dt; const p=st.held; const amp=Math.min(2.6,.8+st.holdT*.35);
    p.x=st.ptr.x+Math.sin(t*17)*amp+Math.sin(t*29+1)*amp*.5;
    p.y=st.ptr.y+Math.cos(t*13)*amp+Math.sin(t*23)*amp*.5;
    st.danger = pieceSafe(p,p.x,p.y,6) ? 0 : pieceSafe(p,p.x,p.y,3) ? 1 : 2;
    if(st.cool<=0 && !pieceSafe(p,p.x,p.y)) incident();
    else if(Math.hypot(p.x-p.exit[0],p.y-p.exit[1])<11) extracted(p);
  }
  ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  ctx.clearRect(0,0,W,H);
  drawPatient(t);
  PIECES.forEach(drawCavity);
  PIECES.forEach(p=>{ if(p!==st.held) drawPiece(p,t,false); });
  if(st.held) drawPiece(st.held,t,true);
  if(st.xray) drawXray(t);
  drawTweezers();
  drawECG(dt);
  requestAnimationFrame(frame);
}

const show=id=>$(id).classList.add("on"), hide=id=>$(id).classList.remove("on");
document.addEventListener("click",e=>{ if(e.target.matches("[data-close]")) e.target.closest(".ov").classList.remove("on"); if(e.target.classList.contains("ov") && e.target.id!=="ovStart" && e.target.id!=="ovEnd") e.target.classList.remove("on"); });
function openPieceOld(p,fresh){
  const n=PIECES.filter(q=>q.done).length;
  $("#pieceBody").innerHTML = `
    <div class="kicker">${fresh?`✔ ONDERDEEL VEILIG VERWIJDERD · ${n}/${PIECES.length}`:"DOSSIER"}${p.selected?" · UITGEBREID BESPROKEN IN MIJN PORTFOLIO":""}</div>
    <h2>${p.title}</h2><div class="meta">${p.meta}</div>${p.body}
    <div>${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <div class="row"><button class="btn" id="pieceNext">${fresh ? (n===PIECES.length?"Bekijk resultaat":"Verder opereren") : "Sluiten"}</button></div>`;
  show("#ovPiece");
  $("#pieceNext").onclick=()=>{ hide("#ovPiece"); if(fresh && n===PIECES.length) finish(); };
}
function renderDossier(){
  $("#dosList").innerHTML = PIECES.map((p,i)=>`<button data-i="${i}"><i style="background:${p.color}"></i>${p.title}${p.done?'<span class="done">✔ gered</span>':""}</button>`).join("");
}
$("#dosList").onclick=e=>{ const b=e.target.closest("button[data-i]"); if(!b) return; hide("#ovDossier"); openPiece(PIECES[+b.dataset.i],false); };
$("#dosBtn").onclick=()=>{ renderDossier(); show("#ovDossier"); };
$("#skipBtn").onclick=()=>{ hide("#ovStart"); renderDossier(); show("#ovDossier"); };
$("#sndBtn").onclick=()=>{ st.sound=!st.sound; $("#sndBtn").textContent=st.sound?"🔊 Geluid":"🔇 Stil"; $("#sndBtn").setAttribute("aria-pressed",st.sound); };
function rank(inc){ return inc===0?"Chief Security Surgeon":inc<=3?"Senior Cloud Surgeon":inc<=8?"Junior Security Surgeon":"Stagiair op de spoed"; }
function getBest(){ try{ return JSON.parse(localStorage.getItem("kvd-best")||"null"); }catch(e){ return null; } }
function finishOld(){
  st.playing=false; const secs=Math.round(st.tElapsed);
  const score=Math.max(0, 1000 - st.inc*60 - secs*2);
  let best=getBest(); const isBest=!best||score>best.score;
  if(isBest){ try{ localStorage.setItem("kvd-best",JSON.stringify({score,inc:st.inc,secs})); }catch(e){} best={score}; }
  $("#endBody").innerHTML = `
    <div class="kicker">SYSTEM RESTORED · 100% COMPLIANT</div>
    <h2>Patiënt Zero is gered! 🎉</h2>
    <p>Alle onderdelen van mijn traject zijn veilig verwijderd, met <b>${st.inc}</b> incident(en) in <b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}</b>.</p>
    <div class="big">${score}</div><p style="color:var(--fg2);margin-top:0">${rank(st.inc)}${isBest?" · nieuw record op dit toestel!":` · record: ${best.score}`}</p>
    <h3 style="margin:18px 0 6px">Eindreflectie</h3>${ENDING}
    <div class="row"><button class="btn" id="again">↻ Opnieuw opereren</button><button class="btn ghost" id="toDos">Dossier bekijken</button></div>`;
  show("#ovEnd");
  $("#again").onclick=()=>{ hide("#ovEnd"); start(); };
  $("#toDos").onclick=()=>{ hide("#ovEnd"); renderDossier(); show("#ovDossier"); };
}
function startOld(){
  PIECES.forEach(p=>{p.done=false;p.x=p.cav[0];p.y=p.cav[1];});
  Object.assign(st,{playing:true,held:null,inc:0,t0:performance.now(),tElapsed:0,cool:0,nose:0,incIdx:0});
  $("#inc").textContent=0; updateHP(); $("#hint").style.opacity=1; hide("#ovStart");
  try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); }catch(e){}
}
