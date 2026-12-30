/* Hartmonitor, röntgenmodus, labotests, certificaten, ontslagbrief en intro. */
/* ===================== v2: hartmonitor, röntgen, labotests, certificaten ===================== */
const ecg=document.getElementById("ecg"), ex=ecg.getContext("2d");
const ecgBuf=new Array(150).fill(0); let beatPhase=0, ecgAcc=0;
function heartShape(ph){ // ph 0..1 binnen één slag
  if(ph<.10) return Math.sin(ph/.10*Math.PI)*.12;          // P
  if(ph<.16) return 0;
  if(ph<.18) return -.25;                                   // Q
  if(ph<.21) return 1;                                      // R
  if(ph<.24) return -.4;                                    // S
  if(ph<.38) return 0;
  if(ph<.52) return Math.sin((ph-.38)/.14*Math.PI)*.28;     // T
  return 0;
}
function drawECG(dt){
  const target = !st.playing ? 64 : st.held ? [80,115,150][st.danger] : (st.nose>0 ? 135 : 72);
  st.bpm += (target-st.bpm)*Math.min(1,dt*3);
  const prev=beatPhase; beatPhase=(beatPhase+dt*st.bpm/60)%1;
  if(beatPhase<prev && st.playing && st.held && st.danger>0) beep(st.danger>1?980:760,.05,"sine",.04);
  ecgAcc+=dt*90; while(ecgAcc>=1){ ecgAcc--; ecgBuf.shift(); ecgBuf.push(heartShape(beatPhase)); }
  const w=ecg.width,h=ecg.height; ex.clearRect(0,0,w,h);
  const col = st.bpm>130?"#ff5a5f":st.bpm>100?"#f5b546":"#3ecf8e";
  ex.strokeStyle="rgba(255,255,255,.06)"; ex.lineWidth=1;
  for(let x=0;x<w;x+=20){ex.beginPath();ex.moveTo(x,0);ex.lineTo(x,h);ex.stroke();}
  ex.strokeStyle=col; ex.lineWidth=2.5; ex.beginPath();
  ecgBuf.forEach((v,i)=>{ const x=i/(ecgBuf.length-1)*w, y=h*.62-v*h*.5; i?ex.lineTo(x,y):ex.moveTo(x,y); }); ex.stroke();
  const b=$("#bpm"); b.textContent=Math.round(st.bpm)+" bpm"; b.style.color=col;
}

/* ---------- röntgen ---------- */
function drawXray(t){
  ctx.fillStyle="rgba(40,120,200,.18)"; ctx.fillRect(150,24,700,660);
  EGGS.forEach((g,i)=>{
    const found=st.eggs.has(i), pulse=.5+.5*Math.sin(t*4+i);
    ctx.fillStyle=found?"rgba(62,207,142,.35)":`rgba(160,220,255,${.25+.35*pulse})`;
    ctx.beginPath(); ctx.arc(g.x,g.y,16+pulse*3,0,7); ctx.fill();
    ctx.fillStyle=found?"#3ecf8e":"#dff3ff"; ctx.font="600 16px JetBrains Mono, monospace"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(found?"✓":"?",g.x,g.y+1); ctx.textBaseline="alphabetic";
  });
  ctx.fillStyle="#bfe6ff"; ctx.font="600 13px JetBrains Mono, monospace"; ctx.textAlign="left";
  ctx.fillText(`RÖNTGEN · ${st.eggs.size}/${EGGS.length} gevonden`,170,50);
}
function openEgg(i){
  const g=EGGS[i]; st.eggs.add(i); beep(660,.08,"triangle",.1);
  if(st.eggs.size===EGGS.length) unlock('xray');
  updateScore();
  $("#pieceBody").innerHTML=`<div class="kicker">RÖNTGEN · EASTER EGG ${st.eggs.size}/${EGGS.length}</div><h2>${g.title}</h2><p>${g.body}</p><div class="row"><button class="btn" data-close>Verder</button></div>`;
  show("#ovPiece");
}
$("#xrBtn").onclick=()=>{ st.xray=!st.xray; $("#xrBtn").classList.toggle("on",st.xray); $("#xrBtn").setAttribute("aria-pressed",st.xray); beep(st.xray?300:200,.12,"sine",.08); };

/* ---------- certificaten ---------- */
function unlock(k){
  if(st.ach.has(k)||!ACH[k]) return; st.ach.add(k);
  $("#trN").textContent=st.ach.size;
  const el=$("#achToast"); el.innerHTML=`<small>🎓 CERTIFICAAT BEHAALD</small><b>${ACH[k].t}</b><div style="color:var(--fg2);font-size:13px">${ACH[k].d}</div>`;
  el.classList.add("on"); clearTimeout(unlock.tm); unlock.tm=setTimeout(()=>el.classList.remove("on"),2600);
  setTimeout(()=>{beep(784,.1,"sine",.1); setTimeout(()=>beep(1046,.18,"sine",.1),100);},120);
}
function renderTrophies(){ $("#trList").innerHTML=Object.entries(ACH).map(([k,a])=>`<div class="${st.ach.has(k)?"got":""}"><b>${st.ach.has(k)?"🎓":"🔒"} ${a.t}</b>${a.d}</div>`).join(""); }
$("#trBtn").onclick=()=>{ renderTrophies(); show("#ovTroph"); };

/* ---------- score ---------- */
function calcScore(){ return Math.max(0, 1000 - st.inc*40 - Math.round(st.tElapsed) + st.labs.size*100 + st.eggs.size*50); }
function updateScore(){ $("#sc").textContent=calcScore(); }

/* ---------- labotests ---------- */
function labHTML(key){
  const L=LABS[key]; if(!L) return "";
  const done=st.labs.has(key);
  let body="";
  if(L.type==="choice") body=`<div class="opts">${L.options.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}</div>`;
  if(L.type==="text") body=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><input type="text" id="labIn" maxlength="12" placeholder="antwoord" aria-label="Antwoord"><button class="btn" id="labGo">Controleer</button><button class="btn ghost" id="labHint">Hint</button></div>`;
  if(L.type==="multi") body=`<div class="opts">${L.items.map((o,i)=>`<button class="opt" data-i="${i}">☐ <code>${o.q}</code></button>`).join("")}</div><div class="row" style="margin-top:10px"><button class="btn" id="labGo">Controleer</button></div>`;
  if(L.type==="passfail") body=L.items.map((o,i)=>`<div class="pf"><div class="q">${o.q}</div><div class="btns">${L.labels.map((lb,j)=>`<button class="opt" data-i="${i}" data-j="${j}" style="padding:6px 10px">${lb}</button>`).join("")}</div></div>`).join("")+`<div class="row" style="margin-top:10px"><button class="btn" id="labGo">Controleer</button></div>`;
  if(L.type==="order"){ const sh=L.items.map((t,i)=>[t,i]).sort((a,b)=>((a[1]*7+3)%L.items.length)-((b[1]*7+3)%L.items.length)); body=`<div class="order">${sh.map(([t,i])=>`<button class="opt" data-i="${i}">${t}</button>`).join("")}</div><div class="seq" id="labSeq">Volgorde: –</div><div class="row" style="margin-top:8px"><button class="btn ghost" id="labReset">Opnieuw</button></div>`; }
  return `<div class="lab" id="lab"><div class="kicker" style="color:var(--accent)">🔬 LABOTEST · +100 PUNTEN</div><h3>${L.title}</h3><div style="font-size:14px">${L.intro}</div>${done?`<div class="msg ok">✔ Al geslaagd. ${L.ok}</div>`:body}<div class="msg" id="labMsg"></div></div>`;
}
function bindLab(key){
  const L=LABS[key]; const box=$("#lab"); if(!L||!box||st.labs.has(key)) return;
  const msg=(t,ok)=>{ const m=$("#labMsg"); m.className="msg "+(ok?"ok":"err"); m.innerHTML=t; };
  const pass=()=>{ st.labs.add(key); msg("✔ "+L.ok,true); unlock(L.ach); if(Object.keys(LABS).every(k=>st.labs.has(k))) unlock('labs'); updateScore(); ding();
    box.querySelectorAll("button:not(.btn)").forEach(b=>b.disabled=true); const g=$("#labGo"); if(g) g.disabled=true; };
  const fail=t=>{ msg("✘ "+t,false); beep(150,.18,"square",.06); };
  if(L.type==="choice") box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i;
      if(i===L.answer){ b.classList.add("good"); pass(); } else { b.classList.add("bad"); fail("Niet helemaal. Probeer opnieuw."); } });
  if(L.type==="text"){ const go=()=>{ const v=($("#labIn").value||"").trim().toUpperCase(); if(!v) return fail("Vul eerst een antwoord in.");
      v===L.answer?pass():fail("Nog niet juist. Tip: gebruik de hint."); };
    $("#labGo").onclick=go; $("#labIn").onkeydown=e=>{ if(e.key==="Enter") go(); }; $("#labIn").oninput=()=>{$("#labMsg").textContent="";}; $("#labHint").onclick=()=>msg("💡 "+L.hint,true); }
  if(L.type==="multi"){ const sel=new Set();
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; sel.has(i)?sel.delete(i):sel.add(i); b.classList.toggle("sel"); b.innerHTML=(sel.has(i)?"☑ ":"☐ ")+`<code>${L.items[i].q}</code>`; });
    $("#labGo").onclick=()=>{ if(!sel.size) return fail("Duid eerst rechten aan.");
      const ok=L.items.every((o,i)=>o.a===sel.has(i)); ok?pass():fail("Niet least privilege: er is nog iets te veel of te weinig aangeduid."); }; }
  if(L.type==="passfail"){ const ans={};
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i,j=+b.dataset.j; ans[i]=j;
      box.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x=>x.classList.toggle("sel",x===b)); $("#labMsg").textContent=""; });
    $("#labGo").onclick=()=>{ if(Object.keys(ans).length<L.items.length) return fail("Beoordeel eerst alle items.");
      const wrong=L.items.map((o,i)=>o.a===ans[i]?null:i).filter(x=>x!==null);
      if(!wrong.length) pass(); else fail("Nog "+wrong.length+" fout: "+wrong.map(i=>`<i>${L.items[i].q}</i> (${L.items[i].why})`).join(" · ")); }; }
  if(L.type==="order"){ let seq=[];
    const upd=()=>{$("#labSeq").textContent="Volgorde: "+(seq.length?seq.map(i=>i+1).join(" → "):"–");};
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(seq.includes(i)) return;
      if(i!==seq.length){ b.classList.add("bad"); setTimeout(()=>b.classList.remove("bad"),500); return fail("Dat is niet de volgende stap."); }
      seq.push(i); b.classList.add("good"); b.textContent=(i+1)+". "+b.textContent; upd(); $("#labMsg").textContent="";
      if(seq.length===L.items.length) pass(); });
    $("#labReset").onclick=()=>{ $("#pieceBody .lab").outerHTML=labHTML(key); bindLab(key); }; }
}
ACH.labs={t:"Labo-expert", d:"Alle labotests geslaagd."};

/* ---------- onderdeel openen (vervangt de oude versie) ---------- */
function openPiece(p,fresh){
  const n=PIECES.filter(q=>q.done).length;
  $("#pieceBody").innerHTML = `
    <div class="kicker">${fresh?`✔ ONDERDEEL VEILIG VERWIJDERD · ${n}/${PIECES.length}`:"DOSSIER"}${p.selected?" · UITGEBREID BESPROKEN IN MIJN PORTFOLIO":""}</div>
    <h2>${p.title}</h2><div class="meta">${p.meta}</div>${p.body}
    <div>${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    ${labHTML(p.key)}
    <div class="row"><button class="btn" id="pieceNext">${fresh ? (n===PIECES.length?"Naar het ontslag":"Verder opereren") : "Sluiten"}</button></div>`;
  show("#ovPiece"); bindLab(p.key);
  $("#pieceNext").onclick=()=>{ hide("#ovPiece"); if(fresh && n===PIECES.length) finish(); };
}

/* ---------- einde: ontslagbrief ---------- */
function finish(){
  st.playing=false; st.ended=true; const secs=Math.round(st.tElapsed);
  if(st.inc===0) unlock('steady'); if(secs<180) unlock('speed'); if(st.inc>=5) unlock('comeback');
  const score=calcScore(); let best=getBest(); const isBest=!best||score>best.score;
  if(isBest){ try{ localStorage.setItem("kvd-best",JSON.stringify({score,inc:st.inc,secs})); }catch(e){} best={score}; }
  const d=new Date().toLocaleDateString("nl-BE",{day:"numeric",month:"long",year:"numeric"});
  $("#endBody").innerHTML = `
    <div class="kicker">SYSTEM RESTORED · 100% COMPLIANT</div>
    <h2>Patiënt Zero mag naar huis 🎉</h2>
    <div class="letter">
      <h3>Ontslagbrief</h3>
      <div style="font-size:13px;color:#59606e">Afdeling Security & Cloud · ${d}</div>
      <div class="row2">
        <div><b>Patiënt:</b> kvd-srv-01 (Kalena Van Dyck)</div><div><b>Chirurg:</b> jij</div>
        <div><b>Duur operatie:</b> ${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}</div><div><b>Incidenten:</b> ${st.inc}</div>
        <div><b>Labotests:</b> ${st.labs.size}/${Object.keys(LABS).length}</div><div><b>Easter eggs:</b> ${st.eggs.size}/${EGGS.length}</div>
      </div>
      <b>Diagnose en verder verloop</b>${ENDING}
      <div class="stamp">ONTSLAGEN · ${score} PUNTEN</div>
    </div>
    <p style="color:var(--fg2);margin:12px 0 0">${rank(st.inc)} · ${st.ach.size}/${Object.keys(ACH).length} certificaten${isBest?" · nieuw record op dit toestel!":` · record: ${best.score}`}</p>
    <div class="row"><button class="btn" id="again">↻ Nieuwe operatie</button><button class="btn ghost" id="toTr">🎓 Certificaten</button><button class="btn ghost" id="toDos">Dossier</button></div>`;
  show("#ovEnd");
  $("#again").onclick=()=>{ hide("#ovEnd"); start(); };
  $("#toTr").onclick=()=>{ hide("#ovEnd"); renderTrophies(); show("#ovTroph"); };
  $("#toDos").onclick=()=>{ hide("#ovEnd"); renderDossier(); show("#ovDossier"); };
}
function start(){
  PIECES.forEach(p=>{p.done=false;p.x=p.cav[0];p.y=p.cav[1];});
  Object.assign(st,{playing:true,ended:false,held:null,inc:0,t0:performance.now(),tElapsed:0,cool:0,nose:0,incIdx:0,xray:false,eggs:new Set(),labs:new Set(),ach:new Set()});
  $("#xrBtn").classList.remove("on"); $("#trN").textContent=0;
  $("#inc").textContent=0; updateHP(); updateScore(); $("#hint").style.opacity=1; hide("#ovStart");
  try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); }catch(e){}
}
$("#startBtn").onclick=start;
setInterval(()=>{ if(st.playing) updateScore(); },1000);

/* ---------- briefing typen ---------- */
(function(){
  const lines=["> 03:12  Afwijkend verkeer op kvd-srv-01","> 03:13  Patiënt reageert niet meer","> 03:14  <b>9 onderdelen</b> van haar X-Talent-traject zitten vast in de server","> 03:15  Chirurg gezocht. Dat ben jij."];
  const el=$("#brief"); const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){ el.innerHTML=lines.join("\n"); return; }
  let i=0,j=0,out="";
  (function tick(){ if(i>=lines.length) return; const L=lines[i];
    if(L[j]==="<"){ const k=L.indexOf(">",j); out+=L.slice(j,k+1); j=k+1; } else { out+=L[j++]; }
    if(j>=L.length){ out+="\n"; i++; j=0; } el.innerHTML=out+'<span style="color:var(--accent)">▌</span>'; setTimeout(tick, j===0?260:22); })();
})();
const b0=getBest(); if(b0) $("#best").textContent=`Record op dit toestel: ${b0.score} punten (${b0.inc} incidents).`;
/* ---------- geen leeg scherm meer: sluit je het laatste venster buiten een operatie, dan komt het eind- of startscherm terug ---------- */
const allOv=[...document.querySelectorAll(".ov")];
const keepScreen=new MutationObserver(()=>{
  if(st.playing || allOv.some(o=>o.classList.contains("on"))) return;
  show(st.ended ? "#ovEnd" : "#ovStart");
});
allOv.forEach(o=>keepScreen.observe(o,{attributes:true,attributeFilter:["class"]}));

resize(); renderDossier(); requestAnimationFrame(frame);
