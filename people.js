/* Photos: same for everyone: photo, p4, p5. gf+bf: p1-p3, p6 (bf) / p7 (gf).
   Friends: f1-f4. Parents: fa1-fa4. Siblings: s1-s4. */
const FRIEND={p1:"f1",p2:"f2",p3:"f3",p6:"f4"};
const PARENT={p1:"fa1",p2:"fa2",p3:"fa3",p6:"fa4"};
const SIBLING={p1:"s1",p2:"s2",p3:"s3",p6:"s4"};
const PEOPLE={
 gf:{label:"Girlfriend",icon:"💗",group:"Love",base:"Love",swap:{p6:"p7"}},
 bf:{label:"Boyfriend",icon:"💙",group:"Love",base:"Love",male:true},
 ffriend:{label:"Female friend",icon:"🌸",group:"Friends",base:"Bestie",swap:FRIEND},
 mfriend:{label:"Male friend",icon:"😎",group:"Friends",base:"Bestie",swap:FRIEND,male:true},
 mother:{label:"Mother",icon:"🌷",group:"Family",base:"Family",swap:PARENT},
 father:{label:"Father",icon:"☕",group:"Family",base:"Family",swap:PARENT,male:true},
 sister:{label:"Sister",icon:"🎀",group:"Family",base:"Family",swap:SIBLING},
 brother:{label:"Brother",icon:"🎮",group:"Family",base:"Family",swap:SIBLING,male:true}
};

/* COLOURS: lavender by default, mint for male */
document.head.insertAdjacentHTML("beforeend",`<style>
:root{--ink:#352c52;--blue:#6f55b5;--pink:#ddd2f6;--lemon:#cdbdf1;--mint:#e8e0fa;--lilac:#f2eefb;--grid:#9580cc26}
:root[data-theme=mint]{--ink:#233a40;--blue:#3f7d6c;--pink:#c9e5da;--lemon:#add8c7;--mint:#dff1e9;--lilac:#edf6f2;--grid:#56908026}
body{background-image:linear-gradient(var(--grid) 1px,transparent 1px)}
body:before{background-image:linear-gradient(90deg,var(--grid) 1px,transparent 1px)}
.box,#ddlist{border:1.5px solid color-mix(in srgb,var(--blue) 30%,white);box-shadow:0 16px 40px color-mix(in srgb,var(--ink) 12%,transparent)}
input,textarea{border:1.5px solid color-mix(in srgb,var(--blue) 35%,white)}
button{border-width:1.5px;box-shadow:3px 3px 0 var(--ink)}
.pic{border:2px dashed var(--blue)}
.tapes{border-block-width:1.5px}
#letter{background:repeating-linear-gradient(#fff 0 33px,var(--grid) 33px 35px)}
body,body:before{background-size:34px 34px}
</style>`);

let CUR={}, curKey="";
/* rel is saved as the label. Old links saved Bestie / Love / Family */
function keyOf(rel){return Object.keys(PEOPLE).find(k=>PEOPLE[k].label===rel)||""}
function setPic(img,name,done){
 img.dataset.pic=name;
 const file=PEOPLE[curKey]?.swap?.[name]||name;
 const tries=["jpeg","jpg","png"].map(x=>`${file}.${x}`).concat(name+".jpeg");
 let i=0;img.onload=done||null;img.onerror=()=>{if(++i<tries.length)img.src=tries[i];else if(done)done()};img.src=tries[0];
}
function applyPerson(rel){
 curKey=keyOf(rel);
 CUR=PEOPLE[curKey]||{base:["Love","Family"].includes(rel)?rel:"Bestie"};
 document.documentElement.dataset.theme=CUR.male?"mint":"";
 document.querySelectorAll("img[data-pic]").forEach(m=>setPic(m,m.dataset.pic));
}