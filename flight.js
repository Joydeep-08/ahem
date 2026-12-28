(()=>{
const css=document.createElement("style");css.textContent=`
.pg{text-align:center;margin:44px 0 110px}
.route{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:28px;margin:12px 0}
.bars{height:36px;margin-top:12px;background:repeating-linear-gradient(90deg,var(--ink) 0 3px,#0000 3px 6px,var(--ink) 6px 11px,#0000 11px 14px)}
.flaps{background:var(--ink);border-radius:18px;padding:16px;box-shadow:7px 7px 0 var(--blue);width:min(100%,400px)}
.row{display:flex;justify-content:center;gap:4px;margin:8px 0}
.row b{width:30px;height:44px;display:grid;place-items:center;font-size:26px;color:var(--lemon);background:linear-gradient(#2b2540 49%,var(--ink) 49% 52%,#2b2540 52%);border-radius:5px}
.row b.f{animation:flap .12s}@keyframes flap{from{scale:1 .1}}
.bag{display:block;width:100%;margin:14px 0;background:var(--white);touch-action:pan-y}
.bag:nth-child(even){background:var(--pink)}
.win{width:min(78vw,300px);aspect-ratio:3/4;margin:10px auto;border:14px solid var(--white);outline:3px solid var(--ink);border-radius:48%/36%;overflow:hidden;position:relative;background:linear-gradient(var(--blue),var(--lilac));box-shadow:8px 8px 0 3px var(--ink);cursor:pointer}
.win img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:drift 3.2s both}
@keyframes drift{from{translate:100% 0;scale:1.2}25%{translate:0 0}to{scale:1}}
.win i{position:absolute;z-index:1;font-style:normal;font-size:54px;left:100%;animation:cloud 5s linear infinite;pointer-events:none}
@keyframes cloud{to{left:-30%}}
.mail{display:block;width:100%;height:200px;margin-top:20px;border-radius:14px;font-size:64px;border:12px solid transparent;background:linear-gradient(var(--white),var(--white)) padding-box,repeating-linear-gradient(45deg,var(--pink) 0 14px,var(--white) 14px 24px,var(--blue) 24px 38px,var(--white) 38px 48px) border-box;outline:3px solid var(--ink)}
.rise{animation:rise .9s cubic-bezier(.2,1.3,.4,1) both}@keyframes rise{from{opacity:0;translate:0 120px;scale:1 .2}}
.pass{min-height:250px;display:grid;place-items:center;background:var(--lemon)}
.big{font-size:40px}.pass #stamp{margin:0;background:var(--white);animation:slam .6s both}
.plane{position:fixed;font-size:90px;left:-120px;top:70%;z-index:30;pointer-events:none}
`;document.head.append(css);

const stk={};all("#story .stk.big").forEach(e=>stk[e.dataset.a]=e);
const tape=document.querySelector("#story .tapes"),btns=["again","gen","edit"].map($);
const wrap=document.querySelector("#story .wrap");wrap.replaceChildren();pages.length=0;
function sec(title,art,html){const s=el("section","pg");s.append(el("h2","",title));if(stk[art])s.append(stk[art]);s.insertAdjacentHTML("beforeend",html);wrap.append(s);pages.push(s);return s}

sec("Luggage check",'wrapped',`<p class="hand"><b id="hname"></b>, none of this flies to 2027. Tap or swipe it off.</p><div id="bags"></div><p class="hand" id="left"></p>`);
const p2=sec("Your window seat",null,`<div class="win" id="win"></div><p class="hand" id="cap"></p>`);p2.append(tape);
sec("In-flight mail",'letter',`<button class="mail" id="mail" aria-label="Open your letter">💌</button><div class="box hand hide" id="letter"></div>`);
const last=sec("Now landing",'seal',`<div class="box pass" id="pass"><button id="land">Stamp my passport</button></div><p class="hand">love, <span id="from"></span></p><p class="hand" id="clock"></p>`);
const row=el("p");row.append(...btns);last.append(row);

/* luggage */
const BAGS=["overthinking at 2 a.m.","“I’ll start Monday”","replying three days late","doubting yourself"];
let count;
function bags(){count=BAGS.length;$("left").textContent=`${count} bags to drop`;$("bags").replaceChildren(...BAGS.map(t=>{const b=el("button","bag","🧳 "+t);let x,gone;
 const toss=dir=>{if(gone)return;gone=true;b.animate({translate:`${dir*120}vw 0`,rotate:`${dir*30}deg`},{duration:500,easing:"ease-in",fill:"forwards"}).onfinish=()=>{b.style.visibility="hidden";$("left").textContent=--count?`${count} to go`:"all clear. you’re travelling light ✨";if(!count)boom(innerWidth/2,innerHeight/2)}};
 b.onpointerdown=e=>x=e.clientX;b.onpointerup=e=>{if(Math.abs(e.clientX-x)>40)toss(Math.sign(e.clientX-x))};b.onclick=()=>toss(1);return b}))}

/* window */
const CAP=["somewhere over march","my favourite turbulence","would fly this again"];
let n=0,loop;
function view(){if(!D)return;const i=n++%3,m=new Image();m.src=D.photos[i];m.alt=CAP[i];$("win").replaceChildren(m,...[12,68].map((top,k)=>{const c=el("i","","☁️");c.style.top=top+"%";c.style.animationDelay=k*2+"s";return c}));$("cap").textContent=CAP[i]}
function roll(on){clearInterval(loop);if(on){view();loop=setInterval(view,3200)}}
$("win").onclick=()=>roll(true);

/* letter + stamp */
$("mail").onclick=()=>{$("mail").classList.add("hide");$("letter").classList.remove("hide");$("letter").classList.add("rise");const c=Array.from(D.message);let i=0;clearInterval(typer);typer=setInterval(()=>{$("letter").textContent+=c[i++]||"";if(i>=c.length)clearInterval(typer)},40)};
const land=$("land");
land.onclick=()=>{const s=el("div","","ARRIVED 2027");s.id="stamp";$("pass").replaceChildren(s);$("pass").animate({translate:["0","-10px 6px","8px -4px","0"]},{duration:300,delay:350});setTimeout(()=>boom(innerWidth/2,innerHeight/2,80),350)};

/* boarding pass */
const top=document.querySelector("#ticket .top");
top.insertAdjacentHTML("beforeend",`<div class="route"><span>2026</span><span>✈️</span><span>2027</span></div><p>Seat 1A, <b id="seat"></b> class</p><div class="bars"></div>`);
top.querySelector("h1").textContent="Boarding pass";top.querySelector("h1").style.fontSize="34px";

/* departure board */
const board=el("div","flaps"),skip=el("button","full","Skip");skip.style.maxWidth="160px";
const rows=[0,1,2].map(()=>board.appendChild(el("div","row")));
$("count").replaceChildren(el("h2","","Departures"),board,skip);
let timers=[],busy=false;
function flip(r,text){r.replaceChildren(...[...text].map((ch,i)=>{const b=el("b","",ch);let k=0;const t=setInterval(()=>{b.classList.remove("f");void b.offsetWidth;b.classList.add("f");if(++k>3+i){clearInterval(t);b.textContent=ch}else b.textContent="ABCDEFGHJKLMNPRSTUVXYZ"[Math.random()*22|0]},90);timers.push(t);return b}))}
function stopBoard(){timers.forEach(t=>{clearInterval(t);clearTimeout(t)});timers=[]}
function arrive(){stopBoard();busy=false;go("story");page(0)}
function takeoff(){const p=el("div","plane","✈️");document.body.append(p);p.animate({translate:["0 0","140vw -80vh"]},{duration:1400,easing:"ease-in"}).onfinish=()=>p.remove()}
function depart(){go("count");flip(rows[0],"NY 2027");flip(rows[1],"BOARDING");
 [5,4,3,2,1].forEach((v,i)=>timers.push(setTimeout(()=>flip(rows[2],"IN "+v),i*900)));
 timers.push(setTimeout(()=>{flip(rows[1],"DEPARTED");flip(rows[2],"BYE 26");takeoff()},4600),setTimeout(arrive,6400))}
skip.onclick=arrive;
$("tear").onclick=()=>{if(busy)return;busy=true;play();$("ticket").classList.add("torn");timers.push(setTimeout(depart,800))};

reset=()=>{stopBoard();busy=false;clearInterval(typer);roll(false);n=0;bags();$("letter").textContent="";$("letter").classList.add("hide");$("mail").classList.remove("hide");$("pass").replaceChildren(land);$("ticket").classList.remove("torn");all(".maker").forEach(b=>b.classList.toggle("hide",!!viewId))};
render=d=>{D=d;$("gname").textContent=$("hname").textContent=d.receiver;$("from").textContent=d.sender;$("seat").textContent=d.rel;reset()};

const NEXT=["Find my seat","Check the mail","Prepare for landing",""];
page=(i,push=true)=>{cur=Math.max(0,Math.min(i,pages.length-1));pages.forEach((x,k)=>{x.classList.toggle("hide",k!==cur);x.classList.toggle("rv",k===cur);x.classList.toggle("in",k===cur)});
 $("back").style.visibility=cur?"visible":"hidden";$("next").style.visibility=NEXT[cur]?"visible":"hidden";$("next").textContent=NEXT[cur];$("pno").textContent=`${cur+1} / ${pages.length}`;
 roll(cur===1);if(push)history.pushState({p:cur},"",location.search+"#"+(cur+1));scrollTo(0,0)};

if(D){const inStory=!$("story").classList.contains("hide");render(D);if(inStory)page(pages.length-1,false)}
})();