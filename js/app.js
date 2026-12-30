import {initializeApp,deleteApp,getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,
  getFirestore,doc,getDoc,getDocs,setDoc,updateDoc,deleteDoc,collection,query,where,serverTimestamp,onSnapshot,increment,writeBatch,firebaseConfig} from "./fb.js?v=1798630108";
import {T} from "./i18n.js?v=1798630108";
import {S3,RL} from "./shop3.js?v=1798630108";
import {DS3} from "./drops3.js?v=1798630108";
import {SK4,mountSkins} from "./skins4.js?v=1798630108";

/* draw 3D row skins whenever rows with a skin appear */
new MutationObserver(()=>{if(!window.__k4q){window.__k4q=1;requestAnimationFrame(()=>{window.__k4q=0;mountSkins(document)})}}).observe(document.documentElement,{childList:true,subtree:true});
const DOMAIN="zerdelisemeynis.kz",TEACHER="nurym",TEACHER_EMAIL=TEACHER+"@"+DOMAIN,GRACE=8,MAXEX=2,L="ABCDE";
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);

/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let lang=ls.get("zr_lang","kz");
const tr=k=>T[lang][k];
const pick=v=>v==null?"":typeof v==="object"?(v[lang]||v.kz||""):v;
const mmss=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return (h?h+":":"")+String(m).padStart(2,"0")+":"+String(r).padStart(2,"0")};
const FR=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const fmt=s=>esc(s)
  .replace(/\[\[f:([^\[\]|]*)\|([^\[\]]*?)\]\]/g,(m,a,b)=>FR(a,b))
  .replace(/\[\[sys:(.*?)\]\]/g,(m,x)=>`<span class="sys">${x.split(";;").map(l=>`<span>${l}</span>`).join("")}</span>`)
  .replace(/(\d+) (\d+)\/(\d+)/g,(m,w,a,b)=>w+FR(a,b))
  .replace(/(\d+|\b[a-zA-Z])\/(\d+|[a-zA-Z]\b)/g,(m,a,b)=>FR(a,b))
  .replace(/(\d) (см²|см|дм|м²|м|км|кг|г|ц|т|сағ|мин|ч|°|%)(?![\wа-яәғқңөұүһі])/gi,"$1&nbsp;$2");
const imgOk=s=>typeof s==="string"&&/^img\/[\w.-]+$/.test(s);
const VIEWS=["vPause","vLoad","vLogin","vHome","vTest","vRes","vTeach","vMis","vProf","vDay","vFarm","vGame","vIdea"];
const show=v=>{for(const id of VIEWS)$(id).hidden=id!==v;document.body.classList.toggle("testing",v==="vTest");window.scrollTo(0,0)};
const ms=ts=>ts&&typeof ts.toMillis==="function"?ts.toMillis():(typeof ts==="number"?ts:0);
const dstr=ts=>{const t=ms(ts);if(!t)return"";const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
const isQ=t=>t.sec==="quant";
const emailOf=login=>String(login).trim().toLowerCase()+"@"+DOMAIN;
const subId=(tid,uid,n)=>`${tid}__${uid}__${n}`;
const blank=a=>a==null||a===""||a==="-";
const normNum=s=>String(s??"").replace(/[−–—]/g,"-").replace(/\s+/g,"").replace(/^\+/,"").replace(",",".");
const eqAns=(a,k)=>!blank(a)&&(normNum(a)===normNum(k)||(normNum(a)!==""&&isFinite(+normNum(a))&&+normNum(a)===+normNum(k)));
const showNum=v=>String(v??"").replace(/^-/,"−");
const arr=a=>Array.isArray(a)?a:[...String(a||"")];
function grade(k,ans){ans=arr(ans);let s=0;for(let i=0;i<k.length;i++)if(eqAns(ans[i],k[i]))s++;return s}
const isNum=t=>t&&t.type==="num";
function errText(e){const c=e&&e.code||"";if(/network|unavailable/.test(c))return tr("netErr");return (c||"")+" "+(e&&e.message||"")}
async function shareText(txt){try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==="AbortError")return}window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank")}
async function copyText(txt,btn,label){try{await navigator.clipboard.writeText(txt);btn.textContent=tr("copied");setTimeout(()=>btn.textContent=tr(label),1800)}catch(e){}}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

/* ---------- avatars & points ---------- */
const COLORS=["#4e840e","#8a5a37","#2f7fb5","#c2410c","#7c3aed","#0f766e","#be185d","#a16207"];
const hashColor=s=>COLORS[[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const initials=n=>String(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]||"").join("").toUpperCase();
function avHtml(l,name,uid,cls){l=l||{};const ok=typeof l.avatar==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(l.avatar);
  return `<span class="av ${cls||""}" style="background:${esc(ok?"#fff":(l.color&&COLORS.includes(l.color)?l.color:hashColor(uid||name)))}">${ok?`<img src="${l.avatar}" alt="">`:esc(initials(name))}</span>`}
const ptsOf=(correct,bonus,dz,fm)=>Math.floor(((correct||0)+(fm||0))/20)*3+(bonus||0)+(dz||0);
const gradeRaw=n=>{const m=String(n||"").match(/\d/);return m?+m[0]:0};
const gradeOfName=n=>{const m=String(n||"").match(/\d/);return m?+m[0]:6};
const lp=l=>ptsOf(l&&l.correct,l&&l.bonus,l&&l.dz,l&&l.fm);

/* ---------- state ---------- */
let GG={},HWF=[],T_hwf=[],leaders={},T_lead={},TESTS=[],me=null,profile=null,isTeacher=false,groups={},cfg={},mySubs=[],myRet={},keys={},tab=ls.get("zr_tab","math"),cur=null,curRes=null,tick=null,saveT=null,unsub=[];
const T_by=id=>TESTS.find(t=>t.id===id);
const testsReady=fetch("data/tests.json",{cache:"no-cache"}).then(r=>r.json()).then(d=>{TESTS=d}).catch(()=>{TESTS=[]});

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang=lang==="kz"?"kk":"ru";
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang));
  document.querySelectorAll("[data-t]").forEach(e=>{const v=tr(e.dataset.t);if(typeof v==="string")e.textContent=v});
  document.querySelectorAll("[data-tp]").forEach(e=>{const v=tr(e.dataset.tp);if(typeof v==="string")e.placeholder=v});
  if(!$("vHome").hidden)renderHome();
  if(cur&&!$("vTest").hidden)renderQ();
  if(curRes&&!$("vRes").hidden)showRes(curRes);
  if(!$("vTeach").hidden)renderTeach();
  if(!$("vMis").hidden)renderMis();
  if(!$("vProf").hidden&&profile)renderDrawer();
  if(!$("drawer").hidden&&profile)renderDrawer();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b){lang=b.dataset.lang;ls.set("zr_lang",lang);applyLang()}});

/* ---------- auth ---------- */
$("loginForm").onsubmit=async e=>{
  e.preventDefault();$("lgErr").textContent="";
  const lg=$("lgLogin").value.trim().toLowerCase(),pw=$("lgPass").value;
  try{await signInWithEmailAndPassword(auth,emailOf(lg),pw)}
  catch(er){$("lgErr").textContent=/invalid|wrong|not-found|user-disabled/.test(er.code||"")?tr("badLogin"):errText(er)}
};
$("outBtn").onclick=async()=>{closeDrawer();stopAll();await signOut(auth)};
function stopAll(){unsub.forEach(f=>{try{f()}catch(e){}});unsub=[];clearInterval(tick);cur=null;curRes=null}

window.__st="app.js ok, auth…";
// 🔄 если на сайте вышла новая версия — открытые вкладки сами перезагружаются (не во время теста)
setInterval(async()=>{try{if(isTeacher||!me)return;if(!document.getElementById("vTest")?.hidden)return;const t=await (await fetch("index.html?ts="+Date.now(),{cache:"no-store"})).text();const v=(t.match(/app\.js\?v=(\d+)/)||[])[1],cur=(document.querySelector('script[src*="app.js?v="]')?.src.match(/v=(\d+)/)||[])[1];if(v&&cur&&v!==cur)location.reload()}catch(e){}},180000);
// ⏸ сайт на паузе для учеников (учитель работает как обычно). Снять паузу: PAUSE=false
const PAUSE=false;
if(PAUSE){const b=document.querySelector(".pzBan");if(b)b.hidden=false}
document.addEventListener("click",async e=>{if(e.target.closest("#pzOut")){stopAll();await signOut(auth)}});
onAuthStateChanged(auth,async u=>{
  window.__st="auth ok, tests.json…";await testsReady;window.__st="tests ok";stopAll();me=u;profile=null;isTeacher=false;
  $("menuBtn").hidden=!u;document.body.classList.toggle("authed",!!u);closeDrawer();$("dStu").hidden=true;$("mbAv").innerHTML="";
  if(!u){show("vLogin");return}
  show("vLoad");
  isTeacher=(u.email||"").toLowerCase()===TEACHER_EMAIL;
  if(isTeacher){startTeacher();return}
  if(PAUSE){$("menuBtn").hidden=true;show("vPause");return}
  try{
    const p=await getDoc(doc(db,"students",u.uid));
    if(!p.exists()){$("lgErr").textContent=tr("noProfile");await signOut(auth);return}
    profile=p.data();
    try{const gd=await getDoc(doc(db,"groups",profile.group));const g=gd.exists()?gd.data():{};const gp=gPauseOf(profile.group,g.name||"",0,g.closed===true);
      if((gp&&!gp.to)||g.closed===true){$("menuBtn").hidden=true;$("pzBox").hidden=true;$("pzGrp").hidden=false;show("vPause");return}}catch(e){}
    await loadStudent();
  }catch(er){$("vLoad").innerHTML=`<div class="empty">${esc(errText(er))}</div>`}
});

/* ---------- student ---------- */
async function loadStudent(){
  $("avMsg").textContent="";lbMine=true;$("dStu").hidden=false;
  const [c,g,s,r,hf]=await Promise.all([
    getDoc(doc(db,"config","tests")),
    getDoc(doc(db,"groups",profile.group)).catch(()=>null),
    getDocs(query(collection(db,"subs"),where("uid","==",me.uid))),
    getDocs(query(collection(db,"retakes"),where("uid","==",me.uid))),
    getDocs(query(collection(db,"hwfiles"),where("groups","array-contains",profile.group))).catch(()=>null)]);
  HWF=hf?hf.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(b.at)-ms(a.at)):[];
  if(!ls.get("zr_tab",null)&&HWF.length)tab="hw";
  cfg=c.exists()?(c.data().t||{}):{};
  groups={};if(g&&g.exists()){groups[profile.group]=g.data().name;GG[profile.group]=g.data().grade}
  mySubs=s.docs.map(d=>({id:d.id,...d.data()}));
  myRet={};r.docs.forEach(d=>{const x=d.data();myRet[x.tid]=x.upTo||1});
  await loadMyKeys();
  await loadMyDaily();
  await loadMyFarm();
  unsub.push(onSnapshot(collection(db,"leader"),s=>{const raw={};s.docs.forEach(d=>raw[d.id]=d.data());window.__rawLead=raw;leaders=raw;applyDropsToLeaders();DBG.lead++;if(!$("vHome").hidden&&!gPlay&&tab!=="games")renderHome();if(!$("vProf").hidden)renderDrawer()},()=>{}));
  myDuels={};DR={};startGames();startDrops();
  const open=mySubs.find(x=>!x.done);
  if(open&&T_by(open.tid)){resume(open);return}
  show("vHome");renderHome();
}
async function loadMyKeys(){
  const done=[...new Set(mySubs.filter(x=>x.done).map(x=>x.tid))].filter(id=>!keys[id]);
  await Promise.all(done.map(id=>getDoc(doc(db,"keys",id)).then(d=>{if(d.exists())keys[id]=d.data()}).catch(()=>{})));
}
function myCorrect(){const best={};for(const s of mySubs){if(!s.done)continue;const k=keys[s.tid];if(!k)continue;best[s.tid]=Math.max(best[s.tid]||0,grade(k.k,s.ans))}return Object.values(best).reduce((a,b)=>a+b,0)}
let lbMine=true;
const CR_TOTAL=1239456543,fmtN=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
function bankLeft(L,meLive){let t=0;for(const [u,l] of Object.entries(L||{})){if(!l||!l.name)continue;t+=(meLive&&u===meLive.uid)?meLive.p:lp(l)}if(meLive&&!(L||{})[meLive.uid])t+=meLive.p;return Math.max(0,CR_TOTAL-t)}
const CR_PTS="1 239 456 543",CR_BADGE=`<span class="ico istx"><span class="btx tCREATOR">👑 CREATOR</span></span>`;
const CR_AV=cls=>`<span class="av ${cls||""} crav"><img src="img/creator.jpg" alt=""></span>`;
const CREATOR_LI_F=()=>`<button class="crbar" data-pf="__creator" type="button">${CR_AV()}<span class="crn"><b>Нұрым аға</b><span class="crs">${esc(tr("crRole"))}</span></span><span class="btx tCREATOR crb">CREATOR</span></button>`;
let CREATOR_LI="";
const CREATOR_CARD_OLD=()=>`<div class="pcTop">${CR_AV("xl")}<div class="pcId"><div class="pname">Нұрым аға</div><div class="crline"><span class="btx tCREATOR">👑 CREATOR</span></div><div class="pgrp">${esc(tr("crRole"))}</div></div></div><p class="pstatus">${esc(tr("crStatus"))}</p><div class="pzp crz"><b>${CR_PTS}</b><span>ZetPoint</span></div>`;
const CREATOR_CARD=()=>{const left=bankLeft(leaders,{uid:me.uid,p:ptsOf(myCorrect(),(leaders[me.uid]||{}).bonus,myDz(),myFm())});
  return `<div class="pcTop">${CR_AV("xl")}<div class="pcId"><div class="pname">Нұрым аға</div><div class="crline"><span class="btx tCREATOR">👑 CREATOR</span></div><div class="pgrp">${esc(tr("crRole"))}</div></div></div><p class="pstatus">${esc(tr("crStatus"))}</p><div class="pzp crz"><b>${fmtN(left)}</b><span>${esc(tr("bankLeftL"))}</span></div><p class="pleft">${esc(tr("bankP"))}</p>`};
function renderBank(){if(!profile)return;const left=bankLeft(leaders,{uid:me.uid,p:ptsOf(myCorrect(),(leaders[me.uid]||{}).bonus,myDz(),myFm())});
  $("bankBox").innerHTML=`<button class="bank" data-pf="__creator" type="button">${CR_AV()}<span class="bk"><span class="bkl">${esc(tr("bankH"))}</span><b>${fmtN(left)}</b><span class="bks">${esc(tr("bankS"))}</span></span><span class="btx tCREATOR crb">CREATOR</span></button>`}
function renderLB(){
  $("rkMine").setAttribute("aria-pressed",lbMine);$("rkAll").setAttribute("aria-pressed",!lbMine);
  const rows=Object.entries(leaders).filter(([u,l])=>l.name&&(lbMine?l.group===profile.group:(()=>{if(l.group===profile.group)return true;const mg=gradeRaw(groups[profile.group]);if(!mg)return true;if(groups[l.group]==null)return false;const g=gradeRaw(groups[l.group]);return g===mg||g===0})())).map(([u,l])=>({u,l,p:u===me.uid?ptsOf(myCorrect(),l.bonus,myDz(),myFm()):lp(l)}));
  if(!rows.some(r=>r.u===me.uid))rows.push({u:me.uid,l:{...(leaders[me.uid]||{}),name:profile.name,group:profile.group},p:ptsOf(myCorrect(),(leaders[me.uid]||{}).bonus,myDz(),myFm())});
  rows.sort((a,b)=>b.p-a.p||String(a.l.name).localeCompare(String(b.l.name)));
  $("lbList").innerHTML=rows.map(r=>`<li class="${r.u===me.uid?"mine":""}${hwCls(r.l)}${rowCls(r.l)}"${wallAttr(r.l)}${setAttr(r.l)} data-pf="${esc(r.u)}" tabindex="0" role="button">${avK(r.l,avHtml(r.l,r.l.name,r.u))}<span class="nm"><b class="fn">${esc(r.l.name)}</b>${icoHtml(r.l)||nickOf(r.l)?`<span class="sub">${icoHtml(r.l)}${nickOf(r.l)?`<span class="nick">@${esc(nickOf(r.l))}</span>`:""}</span>`:""}${lbMine?"":`<span class="stat">${esc(groups[r.l.group]||"")}</span>`}</span>${fireHtml(fireOf(r.u,r.l))}<span class="pts">${r.p}</span>${rowHtml(r.l)}</li>`).join("");
}
$("rkMine").onclick=()=>{lbMine=true;renderLB()};$("rkAll").onclick=async()=>{lbMine=false;await loadAllGroups();renderLB()};
async function loadAllGroups(){try{const s=await getDocs(collection(db,"groups"));s.docs.forEach(d=>{groups[d.id]=d.data().name;GG[d.id]=d.data().grade})}catch(e){}}
document.addEventListener("click",e=>{if(e.target.closest("#myAv")||e.target.closest("#pAv"))openProf()});
async function saveAv(data){$("avMsg").textContent=tr("saving");try{await setDoc(doc(db,"leader",me.uid),data,{merge:true});$("avMsg").textContent=tr("avSaved")}catch(er){$("avMsg").textContent=errText(er)}}
$("avColors").onclick=e=>{const b=e.target.closest("[data-col]");if(b)saveAv({color:b.dataset.col})};
$("avRemove").onclick=()=>saveAv({avatar:""});
$("avFile").onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
  try{const bmp=await createImageBitmap(f);const S=160,c=document.createElement("canvas");c.width=S;c.height=S;const x=c.getContext("2d"),m=Math.min(bmp.width,bmp.height);
    x.drawImage(bmp,(bmp.width-m)/2,(bmp.height-m)/2,m,m,0,0,S,S);await saveAv({avatar:c.toDataURL("image/jpeg",.8)})}catch(er){$("avMsg").textContent=errText(er)}
  e.target.value=""};
/* ---------- homework files ---------- */
function myHwList(){return HWF}
function renderHwStudent(){
  if(!HWF.length){$("sHw").innerHTML=`<div class="empty">${esc(tr("noHw"))}</div>`;return}
  $("sHw").innerHTML=HWF.map(x=>`<article class="hwcard"><div class="hwhead"><h2>${esc(tr("hwTitle"))}</h2><span class="hwdate">${esc(x.date||"")}</span></div>
    <div class="hwbody hwrow2"><p class="hwsub">${esc(x.title||"")}</p><button class="btn" data-hwopen="${esc(x.id)}">${esc(tr("hwOpenB"))}</button></div></article>`).join("");
}
const fileCache={};
async function openHwFile(id,btn){
  const old=btn&&btn.textContent;if(btn){btn.disabled=true;btn.textContent=tr("loading")}
  const meta=HWF.find(x=>x.id===id)||T_hwf.find(x=>x.id===id)||{};let w=null;
  if(!/^image\//.test(meta.mime||"")){try{w=window.open("","_blank")}catch(e){w=null}}
  try{
    if(!fileCache[id]){const d=await getDoc(doc(db,"hwdata",id));if(!d.exists())throw new Error("not found");fileCache[id]=d.data()}
    const f=fileCache[id];
    if(/^image\//.test(f.mime||"")){openLbx(f.data);return}
    const bin=atob(f.data.split(",")[1]),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
    const url=URL.createObjectURL(new Blob([u8],{type:"application/pdf"}));
    if(w&&!w.closed){w.location.href=url}else{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}
  }catch(er){if(w)try{w.close()}catch(e){}alertErr(er)}
  finally{if(btn){btn.disabled=false;btn.textContent=old}}
}
function alertErr(er){const e=$("vTeach").hidden?$("homeErr"):$("tErr");e.textContent=errText(er)}
$("sHw").addEventListener("click",e=>{const b=e.target.closest("[data-hwopen]");if(b)openHwFile(b.dataset.hwopen,b)});
function openLbx(src){$("lbxImg").src=src;$("lbxImg").classList.remove("zoom");$("lbx").hidden=false}
$("lbxClose").onclick=()=>{$("lbx").hidden=true};$("lbxImg").onclick=()=>$("lbxImg").classList.toggle("zoom");
async function compress(file){
  const bmp=await createImageBitmap(file),M=1600,sc=Math.min(1,M/Math.max(bmp.width,bmp.height));
  const c=document.createElement("canvas");c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  for(const q of [.7,.6,.5,.4]){const u=c.toDataURL("image/jpeg",q);if(u.length<950000)return u}
  throw new Error(tr("fileBig"));
}
const readDataURL=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});

function myGrade(){const g=profile&&profile.group;return +GG[g]||gradeOfName(groups[g])}
function lastSub(tid){return mySubs.filter(x=>x.tid===tid).sort((a,b)=>b.n-a.n)[0]||null}
function renderHome(){
  $("hiName").textContent=tr("hi")((profile.name||"").split(" ")[0]||profile.name);
  $("hiIco").innerHTML=icoHtml(leaders[me.uid]);
  $("mbAv").innerHTML=avHtml(leaders[me.uid],profile.name,me.uid,"mini");
  const mt=profile.mt;$("myMt").hidden=!mtOk(mt);if(mtOk(mt)){{const t=mtTot(mt);$("myMtS").textContent=t.s+"/"+t.m}$("myMtL").textContent=tr("mtTiny")}
  $("hiGroup").textContent=groups[profile.group]?tr("grp")(groups[profile.group]):"";
  const mc=myCorrect(),ml=leaders[me.uid]||{};
  $("myAv").outerHTML=avHtml(ml,profile.name,me.uid,"big").replace('<span class="av big"','<button class="av big" id="myAv" aria-label="'+esc(tr("avatarB"))+'"').replace(/<\/span>$/,"</button>");
  renderDaily();
  $("myZp").textContent=ptsOf(mc,ml.bonus,myDz(),myFm());{const mf=mc+myFm();$("zpLeft").textContent=tr("nowN")(mf)+" "+tr("zpLeft")(20-mf%20)}
  $("avColors").innerHTML=COLORS.map(c=>`<button style="background:${c}" data-col="${c}" aria-pressed="${ml.color===c}" aria-label="${c}"></button>`).join("");
  $("avColWrap").hidden=!!ml.avatar;$("avRemove").hidden=!ml.avatar;
  if(!$("drawer").hidden)renderDrawer();
  const vis=t=>cfg[t.id]&&cfg[t.id].active&&(cfg[t.id].groups||[]).includes(profile.group);
  const g6=myGrade()>=6,has={hw:HWF.length>0,topic:TESTS.some(t=>t.sec==="topic"&&vis(t)),extra:TESTS.some(t=>t.sec==="extra"&&vis(t)),math:g6||TESTS.some(t=>t.sec==="math"&&vis(t)),quant:g6||TESTS.some(t=>t.sec==="quant"&&vis(t))};
  has.farm=FARM_ON&&TESTS.some(t=>{const c=cfg[t.id];return t.sec==="farm"&&c&&c.fk&&Array.isArray(c.fg)&&c.fg.includes(myGrade())});
  document.querySelectorAll("#sTabs [data-tab]").forEach(b=>{const k=b.dataset.tab;b.hidden=k in has&&!has[k]});
  if(tab in has&&!has[tab])tab=g6?"math":has.extra?"extra":has.topic?"topic":"rank";
  document.querySelectorAll("#sTabs [data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  $("sRank").hidden=tab!=="rank";$("sHw").hidden=tab!=="hw";$("sFarm").hidden=tab!=="farm";$("sShop").hidden=tab!=="shop";$("sGames").hidden=tab!=="games";$("sDrop").hidden=tab!=="drop";$("tests").hidden=tab==="rank"||tab==="hw"||tab==="farm"||tab==="shop"||tab==="games"||tab==="drop";
  if(tab==="drop"){if(!dropOpen)renderDrop();return}
  if(tab==="games"){if(!gPlay&&gView==="list")renderGames();return}
  if(tab==="shop"){renderDrawer();return}
  if(tab==="farm"){renderFarmCard();return}
  if(tab==="rank"){renderLB();return}
  if(tab==="hw"){renderHwStudent();return}
  const all=TESTS.filter(t=>t.sec===tab&&cfg[t.id]&&cfg[t.id].active&&(cfg[t.id].groups||[]).includes(profile.group));
  if(!all.length){$("tests").innerHTML=`<div class="empty">${esc(tr("emptyTab"))}</div>`;return}
  const isDone=t=>{const x=lastSub(t.id);return !!(x&&x.done)},nD=all.filter(isDone).length,nU=all.length-nD;
  const flt=`<div class="tflt" role="group"><button data-tf="all" aria-pressed="${tFlt==="all"}">${esc(tr("tfAll"))} <b>${all.length}</b></button><button data-tf="done" aria-pressed="${tFlt==="done"}">✅ ${esc(tr("tfDone"))} <b>${nD}</b></button><button data-tf="todo" aria-pressed="${tFlt==="todo"}">📝 ${esc(tr("tfTodo"))} <b>${nU}</b></button></div>`;
  const list=all.filter(t=>tFlt==="all"||(tFlt==="done")===isDone(t));
  $("tests").innerHTML=flt+(list.length?"":`<div class="empty">${esc(tr(tFlt==="done"?"tfNoDone":"tfNoTodo"))}</div>`)+list.map(t=>{
    const id=esc(t.id),c=cfg[t.id],last=lastSub(t.id),k=keys[t.id];
    const info=`${t.q.length} ${tr("qs")} · ${c.min?c.min+" "+tr("min"):tr("noLimit")}${isNum(t)?" · "+tr("autoCheck"):""}`;
    let st="",acts="";
    if(last&&!last.done){st=`<p class="run">${esc(tr("inRun"))}</p>`;acts=`<button class="btn" data-go="${id}">${tr("cont")}</button>`}
    else if(last){st=`<p class="done">${k?esc(tr("res")(grade(k.k,last.ans),t.q.length)):""}${last.n>1?" · "+esc(tr("attemptN")(last.n)):""}</p>`;
      const canRe=(myRet[t.id]||1)>=last.n+1,wa=$("mWa").hidden?"":$("mWa").getAttribute("href");
      acts=`<button class="btn" data-view="${id}">${tr("view")}</button>`+(canRe?`<button class="ghost" data-go="${id}">${tr("again")}</button>`:"")+(GAME_ON&&isQ(t)&&k?`<button class="gbtn" data-game="${id}">⚡ ${esc(tr("gName"))}</button>`:"");
      if(!canRe)st+=`<p class="rehint">${esc(tr("reHint"))}${wa?` <a href="${esc(wa)}" target="_blank" rel="noopener">${esc(tr("reWrite"))}</a>`:""}</p>`}
    else acts=`<button class="btn" data-go="${id}">${tr("start")}</button>`;
    const ic=t.sec==="quant"?`<div class="ic q">A?B</div>`:t.sec==="extra"?`<div class="ic t">+</div>`:t.sec==="topic"?`<div class="ic t">§</div>`:`<div class="ic">∑</div>`;
    return `<article class="tc">${ic}<div><h3>${esc(tName(t))}</h3><p>${esc(info)}</p>${st}</div><div class="acts">${acts}</div></article>`}).join("");
}
let tFlt=ls.get("zr_tf","all");
document.querySelector("#sTabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(b){if(gPlay)return;gView="list";tab=b.dataset.tab;ls.set("zr_tab",tab);renderHome()}};
$("tests").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.tf){tFlt=b.dataset.tf;ls.set("zr_tf",tFlt);renderHome();return}
  if(b.dataset.go)askStart(b.dataset.go);
  if(b.dataset.game){openGame(b.dataset.game);return}
  if(b.dataset.view){const s=lastSub(b.dataset.view);if(s)openResult(s)}};

let dlgYes=null;
function dialog(title,text,yesLabel,onYes){$("dlgT").textContent=title;$("dlgP").textContent=text;$("dlgYes").textContent=yesLabel;dlgYes=onYes;$("dlg").hidden=false;$("dlgNo").focus()}
$("dlgNo").onclick=()=>{$("dlg").hidden=true};
$("dlgYes").onclick=()=>{$("dlg").hidden=true;const f=dlgYes;dlgYes=null;f&&f()};

function askStart(tid){
  const t=T_by(tid),last=lastSub(tid);if(!t)return;
  if(last&&!last.done){resume(last);return}
  dialog(tr("startSure"),tr("startP")(cfg[tid].min,t.q.length),tr("start"),()=>startNew(t,last?last.n+1:1));
}
async function diagStart(t,n,data){const out=[];
  try{const c=await getDoc(doc(db,"config","tests"));const x=c.exists()&&(c.data().t||{})[t.id];
    if(!x)out.push("cfg:нет");else{if(x.active!==true)out.push("active:"+x.active);if(!(x.groups||[]).includes(profile.group))out.push("group:"+profile.group+"∉"+JSON.stringify(x.groups));if(x.min*60!==data.lim)out.push("lim:"+data.lim+"≠"+x.min*60+"("+typeof x.min+")")}}catch(e){out.push("cfgErr")}
  try{const st=await getDoc(doc(db,"students",me.uid));if(!st.exists())out.push("student:нет");else if(st.data().group!==profile.group)out.push("grp:"+st.data().group)}catch(e){out.push("stErr")}
  if(n>1){try{const r=await getDoc(doc(db,"retakes",t.id+"__"+me.uid));out.push("upTo:"+(r.exists()?r.data().upTo:"нет")+" n:"+n)}catch(e){out.push("retErr:"+e.code)}
    try{const p=await getDoc(doc(db,"subs",subId(t.id,me.uid,n-1)));if(!p.exists())out.push("prev:нет")}catch(e){out.push("prevErr")}
    try{const q=await getDoc(doc(db,"subs",id0(t.id,n)));if(q.exists())out.push("exists:"+n)}catch(e){out.push("cur:"+(e.code||""))}}
  return out.join(" ")}
const id0=(tid,n)=>subId(tid,me.uid,n);
async function startNew(t,n){
  $("homeErr").textContent="";
  const id=subId(t.id,me.uid,n),data={uid:me.uid,tid:t.id,n,nm:profile.name,group:profile.group,ans:isNum(t)?Array(t.q.length).fill(""):"-".repeat(t.q.length),i:0,exits:0,away:0,done:false,mode:"",unc:[],startedAt:serverTimestamp(),lim:(cfg[t.id].min||0)*60};
  try{await setDoc(doc(db,"subs",id),data);const d=await getDoc(doc(db,"subs",id));const s={id,...d.data()};mySubs.push(s);resume(s)}
  catch(er){$("homeErr").textContent=errText(er);if(/permission/.test(er.code||""))diagStart(t,n,data).then(m=>{if(m)$("homeErr").textContent=errText(er)+" · "+m})}
}
function resume(s){
  const t=T_by(s.tid);if(!t)return;
  const local=ls.get("zr2_run_"+s.id,null);
  const filled=a=>arr(a).filter(x=>!blank(x)).length;
  const run={...s,ans:(local&&local.ans&&local.ans.length===t.q.length&&filled(local.ans)>=filled(s.ans))?local.ans:s.ans,hidAt:local&&local.hidAt||null,blurs:Math.max(s.blurs||0,local&&local.blurs||0),exits:Math.max(s.exits||0,local&&local.exits||0),away:Math.max(s.away||0,local&&local.away||0),i:s.i||0};
  cur={t,run,over:false};show("vTest");setWm();$("tTitle").textContent=tName(t);$("warn").hidden=true;$("saveSt").textContent="";
  renderQ();clearInterval(tick);tick=setInterval(clock,1000);clock();
  if(run.hidAt)back();
}
const startMs=()=>ms(cur.run.startedAt)||Date.now();
function clock(){
  if(!cur)return;const r=cur.run;
  if(!r.lim){$("clock").textContent=mmss((Date.now()-startMs())/1000);return}
  const s=r.lim-(Date.now()-startMs())/1000;$("clock").textContent=mmss(s);$("clock").classList.toggle("low",s<300);
  if(s<=0){clearInterval(tick);finish("time")}
}
function saveLocal(){const r=cur.run;ls.set("zr2_run_"+r.id,{ans:r.ans,exits:r.exits,away:r.away,hidAt:r.hidAt,blurs:r.blurs||0})}
function queueSave(){saveLocal();clearTimeout(saveT);$("saveSt").textContent=tr("saving");saveT=setTimeout(pushSave,700)}
async function pushSave(){if(!cur||cur.over)return;const r=cur.run;
  try{await updateDoc(doc(db,"subs",r.id),{ans:r.ans,i:r.i,exits:r.exits,away:Math.round(r.away)});if(cur&&!cur.over)$("saveSt").textContent=tr("saved")}
  catch(er){if(cur&&!cur.over)$("saveSt").textContent=tr("saveErr")}
  pushBlurs(r)}
async function pushBlurs(r){if(!r.blurs||r.blurs===r.blursSent)return;try{await updateDoc(doc(db,"subs",r.id),{blurs:r.blurs});r.blursSent=r.blurs}catch(e){}}
function optText(t,i,l){if(isNum(t))return "";const j=L.indexOf(l);if(j<0)return"";return isQ(t)?tr("cmp")[j]:pick(t.q[i].o[j])}
// ===== Күн есебі / Задача дня =====
const DSTART=Date.UTC(2026,11,8),D_LIM=[0,600,40];
let DAILY6=[],DAILY5=[],myDaily={},dRun=null,dTick=null;
const getJ=(u,f)=>fetch(u,{cache:"no-cache"}).then(r=>r.json()).then(d=>f(Array.isArray(d)?d:[])).catch(()=>{});
const dailyReady=Promise.all([getJ("data/daily.json",d=>DAILY6=d),getJ("data/daily5.json",d=>DAILY5=d)]);
const almDate=(t=Date.now())=>new Date(t+5*3600e3).toISOString().slice(0,10);
function dailyQ(ds){const g=myGrade(),DAILY=g===5?DAILY5:g>=6?DAILY6:[];if(!DAILY.length)return null;const n=Math.round((Date.parse(ds)-DSTART)/864e5);return DAILY[((n%DAILY.length)+DAILY.length)%DAILY.length]}
async function hashA(id,l){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("zd:"+id+":"+l));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,20)}
function streakInfo(dates){const ds=[...new Set(dates)].sort(),runs=[];let len=0,prev=null;
  for(const d of ds){if(prev&&Date.parse(d)-Date.parse(prev)===864e5)len++;else{if(len)runs.push({len,end:prev});len=1}prev=d}
  if(len)runs.push({len,end:prev});
  const last=runs[runs.length-1],today=almDate(),yest=almDate(Date.now()-864e5);
  return {streak:last&&(last.end===today||last.end===yest)?last.len:0,bonus:runs.reduce((a,r)=>a+Math.floor(r.len/7)*5,0),len:last?last.len:0,end:last?last.end:""}}
// 🔥: +1 for every solved day, +1 extra for every 3 solved days in a row;
// one unsolved day (wrong or missed) costs nothing, every 2 unsolved days in a row cost −2; never below 0.
// st = value after day sd (last day with an answer), su = unsolved days in a row ending at sd.
// ⏸ дни, когда сайт был закрыт на обновление: серия 🔥 в эти дни не сгорает
const FREEZE=["2026-12-20","2026-12-21","2026-12-22","2026-12-23"];
// 🔒 сайт закрыт для отдельной группы: 6/1 А-2 (с 25.12). Открыть: поставить to:"ГГГГ-ММ-ДД" (день открытия) или удалить запись
const GPAUSE=[{grade:6,from:"2026-12-25",to:"2026-12-30",m:n=>/А2(?!\d)/.test(n)&&/6\/?1(?!\d)/.test(n)}];
const gNorm=n=>String(n||"").toUpperCase().replace(/A/g,"А").replace(/[\s\-–—−().,_|]+/g,"");
const gPauseOf=(gid,nm,gr,closed)=>{nm=nm??(groups[gid]||(typeof T_grpA!=="undefined"&&T_grpA[gid])||"");if(closed)return {from:"2026-12-25",to:""};return GPAUSE.find(p=>p.m(gNorm(nm)))||null};
const gFreeze=gid=>{const p=gid&&gPauseOf(gid);if(!p)return FREEZE;const out=[...FREEZE],end=p.to||almDate(Date.now());for(let t=Date.parse(p.from);almDate(t)<end;t+=864e5)out.push(almDate(t));return out};
function fireCalc(entries,skips=[],gid){const FZ=gFreeze(gid);const m={};for(const x of entries){if(x.ok===true)m[x.date]=true;else if(x.a1!==undefined&&!(x.date in m))m[x.date]=false}for(const d of skips)if(!(d in m))m[d]="s";
  if(Object.keys(m).length)for(const d of FZ)if(!(d in m))m[d]="s";
  const ds=Object.keys(m).sort();if(!ds.length)return {st:0,sd:"",su:0};
  let v=0,run=0,u=0;for(let t=Date.parse(ds[0]),e=Date.parse(ds[ds.length-1]);t<=e;t+=864e5){const d=new Date(t).toISOString().slice(0,10);
    if(m[d]===true){run++;u=0;v+=run%3===0?2:1}else if(m[d]==="s"){u=0}else{run=0;u++;if(u%2===0)v=Math.max(0,v-2)}}
  return {st:v,sd:ds[ds.length-1],su:u}}
function fireAlive(st,sd,su,gid){const FZ=gFreeze(gid);if(!st||!sd)return 0;su=su||0;const y=Date.parse(almDate(Date.now()-864e5)),miss=Math.max(0,Math.round((y-Date.parse(sd))/864e5)-FZ.filter(d=>d>sd&&Date.parse(d)<=y).length);
  return Math.max(0,st-2*(Math.floor((su+miss)/2)-Math.floor(su/2)))}
function fireOf(uid,l){if(me&&uid===me.uid&&Object.keys(myDaily).length){const f=fireCalc(Object.values(myDaily),dSkips(me.uid,DR[me.uid]),profile&&profile.group);return fireAlive(f.st,f.sd,f.su,profile&&profile.group)}
  if(!l)return 0;return fireAlive(l.st||0,l.sd||"",l.su||0,l.group)}
const fireHtml=n=>n?`<span class="lbf" title="🔥">🔥${n}</span>`:"";
function dzOf(docs,skips=[]){return docs.filter(x=>x.ok===true).length+streakInfo([...docs.map(x=>x.date),...skips]).bonus}
function myDz(){return dzOf(Object.values(myDaily),dSkips(me.uid,DR[me.uid]))+myDuelPts()+dPts(me.uid,DR)}
async function loadMyDaily(){await dailyReady;myDaily={};try{const s=await getDocs(query(collection(db,"daily"),where("uid","==",me.uid)));s.docs.forEach(d=>{const date=d.id.split("__")[0];myDaily[date]={id:d.id,date,...d.data()}})}catch(e){}}
function dStage(d){if(!d)return "new";if(d.ok===true)return "ok";if(!("a1" in d))return "run1";if(!d.t2)return "offer2";if(!("a2" in d))return "run2";return "fail"}
function renderDaily(){const c=$("dCard");if(!c)return;const ds=almDate(),q=dailyQ(ds);if(!q){c.hidden=true;return}c.hidden=false;
  const st=dStage(myDaily[ds]),streak=fireOf(me.uid,null);
  const msg={new:"dNew",ok:"dOk",run1:"dInProg",run2:"dInProg",offer2:"dSecond",fail:"dFail"}[st],btn={new:"dGo",run1:"dCont",run2:"dCont",offer2:"dTry2",fail:"dSee"}[st];
  c.className="sheet daily"+(st==="ok"?" done":"");
  c.innerHTML=`<div class="dfire${streak?"":" off"}"><span>🔥</span><b>${streak}</b><small>${esc(tr("dDays"))}</small></div><div class="dtx"><h2>${esc(tr("dTitle"))}</h2><p>${esc(tr(msg))}</p><p class="stat">${esc(tr("dRule"))}</p></div>${btn?`<button class="btn" id="dGo">${esc(tr(btn))}</button>`:""}`;
  const b=$("dGo");if(b)b.onclick=openDaily}
function dRender(n,locked){const {q,d}=dRun;$("dQt").innerHTML=fmt(pick(q));$("dNo").textContent=n===2?tr("dTry2"):"";
  const bad=n===2?d.a1:null;
  $("dOpts").innerHTML=q.o.map((o,j)=>{const l=L[j];return `<button class="opt" data-o="${l}" aria-pressed="${dRun.sel===l}"${locked||l===bad?" disabled":""}${l===bad?' data-bad="1"':""}><span class="bub">${l}</span><span>${fmt(pick(o))}</span></button>`}).join("")}
async function openDaily(){const ds=almDate(),q=dailyQ(ds);if(!q||!me)return;const id=ds+"__"+me.uid,ref=doc(db,"daily",id);
  show("vDay");clearInterval(dTick);$("dSolBox").hidden=true;$("dMsg").textContent=tr("loading");$("dOpts").innerHTML="";$("dQt").innerHTML="";$("dSend").hidden=true;$("dNext").hidden=true;$("dClock").textContent="";$("dClock").classList.remove("low");
  try{if(!myDaily[ds]){try{await setDoc(ref,{uid:me.uid,t1:serverTimestamp(),q:q.id})}catch(e){if(!/permission/.test(e.code||""))throw e;await setDoc(ref,{uid:me.uid,t1:serverTimestamp()})}}
    const snap=await getDoc(ref);const d={id,date:ds,...snap.data()};myDaily[ds]=d;dRun={q,ds,ref,d,sel:null,n:0};
    const st=dStage(d);
    if(st==="run1")dStart(1);else if(st==="run2")dStart(2);else if(st==="offer2")dOffer2(false);else dEnd()}
  catch(er){$("dMsg").textContent=errText(er)}}
function dLeft(n){const d=dRun.d,t=ms(n===1?d.t1:d.t2)||Date.now();return D_LIM[n]-(Date.now()-t)/1000}
function dStart(n){$("dSolBox").hidden=true;dRun.n=n;dRun.sel=null;dRender(n,false);$("dMsg").textContent="";$("dSend").hidden=false;$("dNext").hidden=true;
  const tickF=()=>{const s=dLeft(n);$("dClock").textContent=mmss(Math.max(0,s));$("dClock").classList.toggle("low",s<=15);if(s<=0){clearInterval(dTick);dSubmit(true)}};
  clearInterval(dTick);dTick=setInterval(tickF,250);tickF()}
async function dSubmit(timeUp){if(!dRun||!dRun.n)return;const n=dRun.n,l=timeUp?"":dRun.sel;
  if(!timeUp&&!l){$("dMsg").textContent=tr("dPick");return}
  clearInterval(dTick);dRun.n=0;$("dSend").hidden=true;dRender(n,true);
  const ok=!!l&&(await hashA(dRun.q.id,l))===dRun.q.h,upd={["a"+n]:l,ok};
  try{await updateDoc(dRun.ref,upd);Object.assign(dRun.d,upd)}catch(er){$("dMsg").textContent=errText(er);return}
  if(ok){$("dMsg").textContent=tr("dRight");dMark(l);dEndBtn();dSol();return}
  if(n===1)dOffer2(timeUp);else dEnd(timeUp)}
function dOffer2(timeUp){dRender(2,true);$("dMsg").textContent=(timeUp?tr("dTimeUp")+" ":"")+tr("dWrong");$("dSend").hidden=true;$("dClock").textContent=mmss(D_LIM[2]);$("dClock").classList.remove("low");
  const b=$("dNext");b.hidden=false;b.textContent=tr("dTry2");b.onclick=async()=>{b.hidden=true;$("dMsg").textContent=tr("loading");
    try{await updateDoc(dRun.ref,{t2:serverTimestamp()});const snap=await getDoc(dRun.ref);Object.assign(dRun.d,snap.data());myDaily[dRun.ds]=dRun.d;dStart(2)}catch(er){$("dMsg").textContent=errText(er)}}}
async function dEnd(timeUp){const d=dRun.d;dRender(d.t2?2:1,true);
  if(d.ok===true){$("dMsg").textContent=tr("dRight");dMark(d.a2||d.a1)}
  else{let right="";for(const l of L.slice(0,dRun.q.o.length))if((await hashA(dRun.q.id,l))===dRun.q.h)right=l;
    $("dMsg").textContent=(timeUp?tr("dTimeUp")+" ":"")+tr("dAns")(right);dMark(right)}
  $("dClock").textContent="";dEndBtn();dSol()}
const dsolCache={};
async function dSol(){const box=$("dSolBox");box.hidden=true;box.innerHTML="";if(!dRun)return;const id=dRun.q.id;
  try{if(!dsolCache[id]){const d=await getDoc(doc(db,"dsol",id));if(!d.exists())return;dsolCache[id]=d.data()}
    const s=dsolCache[id].s;if(!s)return;box.innerHTML=`<b>${esc(tr("solH"))}</b>${fmt(pick(s))}`;box.hidden=false}catch(e){}}
function dMark(l){const b=document.querySelector(`#dOpts [data-o="${l}"]`);if(b)b.classList.add("right")}
function dEndBtn(){const b=$("dNext");b.hidden=false;b.textContent=tr("dBack");b.onclick=()=>{show("vHome");renderHome()}}
$("dOpts").onclick=e=>{const b=e.target.closest("[data-o]");if(!b||b.disabled||!dRun||!dRun.n)return;dRun.sel=b.dataset.o;document.querySelectorAll("#dOpts .opt").forEach(x=>x.setAttribute("aria-pressed",x===b))};
$("dSend").onclick=()=>dSubmit(false);
$("dBackTop").onclick=()=>{clearInterval(dTick);show("vHome");renderHome()};

function setWm(){const w=$("wm");if(!w)return;const d=new Date(),txt=(profile&&profile.name||"")+" · "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");w.innerHTML=Array(40).fill(`<span>${esc(txt)}</span>`).join("")}
function renderQ(){
  const {t,run}=cur,q=t.q[run.i],n=t.q.length;
  $("qn").textContent=`${tr("q")} ${run.i+1} ${tr("of")} ${n}`;
  const txt=isNum(t)?pick(q.t):isQ(t)?pick(q.c):pick(q);$("qt").innerHTML=fmt(txt);$("qt").hidden=!txt;
  if(imgOk(q.img)){$("qimg").src=q.img;$("qimg").hidden=false}else{$("qimg").hidden=true;$("qimg").removeAttribute("src")}
  $("ab").hidden=!isQ(t);
  if(isQ(t))$("ab").innerHTML=`<div class="box"><small>${esc(tr("qa"))}</small>${fmt(pick(q.a))}</div><div class="box"><small>${esc(tr("qb"))}</small>${fmt(pick(q.b))}</div>`;
  $("tTask").hidden=!t.task;$("tTask").textContent=pick(t.task);
  $("numRow").hidden=!isNum(t);$("opts").hidden=isNum(t);
  if(isNum(t)){$("qn").textContent=`${tr("q")} ${run.i+1} ${tr("of")} ${n} · №${q.n||run.i+1}`;if(document.activeElement!==$("numIn"))$("numIn").value=showNum(run.ans[run.i]||"");}
  const opts=isNum(t)?[]:isQ(t)?tr("cmp"):q.o.map(pick),a=run.ans[run.i];
  $("opts").innerHTML=opts.map((o,j)=>`<button class="opt" data-o="${L[j]}" aria-pressed="${a===L[j]}"><span class="bub">${L[j]}</span><span>${fmt(o)}</span></button>`).join("");
  $("grid").innerHTML=arr(run.ans).map((x,j)=>`<button data-j="${j}" class="${!blank(x)?"a":""} ${j===run.i?"cur":""}" aria-label="${j+1}">${j+1}</button>`).join("");
  $("prev").disabled=run.i===0;$("next").hidden=run.i===n-1;
  $("prog").style.width=(arr(run.ans).filter(x=>!blank(x)).length/n*100)+"%";
}
function setAns(o){const r=cur.run,a2=[...r.ans];a2[r.i]=a2[r.i]===o?"-":o;r.ans=a2.join("");renderQ();queueSave()}
function setNum(v){const r=cur.run,a2=arr(r.ans).slice();a2[r.i]=normNum(v).slice(0,12);r.ans=a2;renderQ();queueSave()}
const cleanNum=v=>{v=String(v).replace(/[^0-9\-−]/g,"").replace(/-/g,"−");const neg=v.startsWith("−");v=v.replace(/−/g,"");return (neg?"−":"")+v.slice(0,10)};
$("numIn").addEventListener("input",e=>{const v=cleanNum(e.target.value);if(v!==e.target.value)e.target.value=v;setNum(v)});
$("numIn").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go(cur.run.i+1)}});
$("kpad").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b)return;const k=b.dataset.k;let v=$("numIn").value;
  if(k==="⌫")v=v.slice(0,-1);else if(k==="−"){if(v==="")v="−";else return;}else v=v+k;
  v=cleanNum(v);$("numIn").value=v;setNum(v)});
function go(i){cur.run.i=Math.max(0,Math.min(cur.t.q.length-1,i));renderQ();saveLocal();window.scrollTo({top:0})}
$("opts").onclick=e=>{const b=e.target.closest("[data-o]");if(b)setAns(b.dataset.o)};
$("grid").onclick=e=>{const b=e.target.closest("[data-j]");if(b)go(+b.dataset.j)};
$("prev").onclick=()=>go(cur.run.i-1);$("next").onclick=()=>go(cur.run.i+1);
$("finBtn").onclick=()=>{const n=arr(cur.run.ans).filter(x=>blank(x)).length;dialog(tr("sure"),n?tr("left")(n):tr("allDone"),tr("finish"),()=>finish(""))};
document.addEventListener("keydown",e=>{if(!$("dlg").hidden&&e.key==="Escape")$("dlg").hidden=true;
  if($("vTest").hidden||!cur||!$("dlg").hidden||e.target.matches("input,textarea,select"))return;
  if(e.key==="ArrowRight")go(cur.run.i+1);if(e.key==="ArrowLeft")go(cur.run.i-1);
  if(isNum(cur.t))return;const k=e.key.toUpperCase();if(k.length===1&&"ABCD".includes(k))setAns(k)});

function away(){if(!cur||cur.over||$("vTest").hidden)return;const r=cur.run;if(r.hidAt)return;
  r.hidAt=Date.now();r.exits=(r.exits||0)+1;saveLocal();if(r.lim&&r.exits>=MAXEX)finish("left")}
function back(){if(!cur||cur.over)return;const r=cur.run;if(!r.hidAt)return;
  const gap=(Date.now()-r.hidAt)/1000;r.away=(r.away||0)+gap;r.hidAt=null;saveLocal();
  if(!r.lim){queueSave();return}
  if(gap>GRACE||r.exits>=MAXEX){finish("left");return}
  $("warn").textContent=tr("warn");$("warn").hidden=false;queueSave()}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")away();else back()});
window.addEventListener("pagehide",away);
// другое окно / разделённый экран: страница видна, но фокус ушёл или окно сжалось
let blurOn=false,splitOn=false,maxArea=0;
function testOn(){return cur&&!cur.over&&!$("vTest").hidden}
function addBlur(){const r=cur.run;r.blurs=(r.blurs||0)+1;queueSave()}
window.addEventListener("blur",()=>{if(!testOn()||blurOn)return;setTimeout(()=>{if(!testOn()||document.visibilityState!=="visible"||document.hasFocus())return;blurOn=true;addBlur()},300)});
window.addEventListener("focus",()=>{blurOn=false});
function chkSplit(){if(!testOn()){maxArea=0;splitOn=false;return}const a=window.innerWidth*window.innerHeight;if(a>maxArea){maxArea=a;splitOn=false;return}
  const sm=a<maxArea*.65;if(sm&&!splitOn){splitOn=true;addBlur()}else if(!sm)splitOn=false}
window.addEventListener("resize",chkSplit);setInterval(chkSplit,1500);

async function finish(mode){
  if(!cur||cur.over)return;cur.over=true;clearInterval(tick);clearTimeout(saveT);
  const r=cur.run,ref=doc(db,"subs",r.id),base={done:true,finishedAt:serverTimestamp(),mode,exits:r.exits||0,away:Math.round(r.away||0)};
  show("vLoad");
  await pushBlurs(r);
  try{await updateDoc(ref,{...base,ans:r.ans,i:r.i})}
  catch(e){try{await updateDoc(ref,base)}catch(e2){}}
  ls.del("zr2_run_"+r.id);
  try{const d=await getDoc(ref);const s={id:r.id,...d.data()};const k=mySubs.findIndex(x=>x.id===r.id);if(k>=0)mySubs[k]=s;else mySubs.push(s);
    await loadMyKeys();cur=null;openResult(s)}
  catch(e){cur=null;show("vHome");renderHome()}
}
async function openResult(s){
  if(!keys[s.tid])await loadMyKeys();
  curRes=s;show("vRes");showRes(s);
}
function qText(t,i){const q=t.q[i];if(isNum(t))return pick(q.t);if(!isQ(t))return pick(q);const c=pick(q.c);return (c?c+"\n":"")+"A: "+pick(q.a)+"\nB: "+pick(q.b)}
function errCard(t,k,a,i,unc,withUnc){const q=t.q[i],sol=k.sol&&k.sol[i];return `<div class="er"><div class="qn">${esc(tr("q"))} ${isNum(t)?"№"+(q.n||i+1):i+1}</div><div class="qt">${fmt(qText(t,i))}</div>${imgOk(q.img)?`<img class="qimg" src="${esc(q.img)}" alt="">`:""}<div class="yo">${esc(tr("yourA"))}: ${!blank(a)?(isNum(t)?esc(showNum(a)):fmt(a+" — "+optText(t,i,a))):esc(tr("noA"))}</div><div class="ri">${esc(tr("rightA"))}: ${isNum(t)?esc(showNum(k.k[i])):fmt(k.k[i]+" — "+optText(t,i,k.k[i]))}</div>${sol?`<div class="sol"><b>${esc(tr("solH"))}</b>${fmt(pick(sol))}</div>`:""}${withUnc?`<button class="unc" data-unc="${i}" aria-pressed="${unc.has(i+1)}">${esc(tr(unc.has(i+1)?"uncOn":"uncB"))}</button>`:""}</div>`}
function showRes(s){
  const t=T_by(s.tid),k=keys[s.tid],n=t.q.length,ans=arr(s.ans);
  const secs=Math.max(0,(ms(s.finishedAt)-ms(s.startedAt))/1000);
  const head=s.mode==="time"?tr("timeUp")+" ":s.mode==="left"?tr("leftT")+" ":"";
  if(!k){$("rTitle").textContent=head||tr("resultSent");$("rSub").textContent=`${tName(t)} · ${tr("took")}: ${mmss(secs)}`;$("ring").innerHTML="";$("marks").innerHTML="";$("errs").innerHTML=`<p class="stat">${esc(tr("keyWait"))}</p>`;$("uncHint").hidden=true;return}
  const sc=grade(k.k,ans),p=n?sc/n:0,C=2*Math.PI*50;
  $("rTitle").textContent=head+tr("res")(sc,n);
  $("rSub").textContent=`${tName(t)}${s.n>1?" · "+tr("attemptN")(s.n):""} · ${tr("took")}: ${mmss(secs)} · ${tr("resultSent")}`;
  $("ring").innerHTML=`<circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="24" font-weight="700" fill="#fff">${Math.round(p*100)}%</text>`;
  $("marks").innerHTML=ans.map((a,i)=>{const ok=eqAns(a,k.k[i]);return `<button type="button" class="mk ${ok?"y":"n"}" data-mq="${i}"><b>${isNum(t)?(t.q[i].n||i+1):i+1}</b>${esc(blank(a)?"—":showNum(a))} ${ok?"✓":"✗"}${ok?"":`<small>→ ${esc(showNum(k.k[i]))}</small>`}</button>`}).join("");
  const unc=new Set(s.unc||[]),wrong=ans.map((a,i)=>[a,i]).filter(([a,i])=>!eqAns(a,k.k[i]));
  $("uncHint").hidden=!wrong.length;
  $("errs").innerHTML=!wrong.length?`<p style="margin:0;font-weight:600;color:var(--ok)">${esc(tr("allRight"))}</p>`:wrong.map(([a,i])=>errCard(t,k,a,i,unc,true)).join("");
}
$("errs").onclick=async e=>{const b=e.target.closest("[data-unc]");if(!b||!curRes)return;const q=+b.dataset.unc+1,u=new Set(curRes.unc||[]);u.has(q)?u.delete(q):u.add(q);
  curRes.unc=[...u].sort((a,b)=>a-b);b.setAttribute("aria-pressed",u.has(q));b.textContent=tr(u.has(q)?"uncOn":"uncB");
  try{await updateDoc(doc(db,"subs",curRes.id),{unc:curRes.unc})}catch(er){}};
function openQ(t,k,a,i){$("qBody").innerHTML=errCard(t,k,a,i,new Set(),false).replace('<div class="er">',`<div class="er${eqAns(a,k.k[i])?" ok":""}">`);$("qSheet").hidden=false;document.body.classList.add("dopen");$("qClose").focus()}
const closeQ=()=>{$("qSheet").hidden=true;if($("drawer").hidden)document.body.classList.remove("dopen")};
$("qClose").onclick=closeQ;$("qBack").onclick=closeQ;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("qSheet").hidden)closeQ()});
$("marks").onclick=e=>{const b=e.target.closest("[data-mq]");if(!b||!curRes)return;const t=T_by(curRes.tid),k=keys[curRes.tid];if(!t||!k)return;const i=+b.dataset.mq;openQ(t,k,arr(curRes.ans)[i],i)};
$("resHome").onclick=()=>{curRes=null;if(isTeacher){show("vTeach");renderTeach()}else{show("vHome");renderHome()}};
$("resHome2").onclick=()=>$("resHome").click();


/* ---------- Н-версия КолХар: swipe game ---------- */
const GAME_ON=false;
const GDIR={left:"A",right:"B",up:"C",down:"D"};
let G=null,gTick=null;
function openGame(tid){const t=T_by(tid),k=keys[tid];if(!t||!k)return;
  const order=t.q.map((q,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  G={t,k:arr(k.k),order,pos:0,ok:0,bad:0,skip:0,wrong:[],t0:Date.now(),lock:false};
  show("vGame");$("gTitle").textContent=tName(t);$("gEnd").hidden=true;$("gPlay").hidden=false;
  const c=tr("gDirs");$("gL").innerHTML=`<b>A</b><span>${esc(c[0])}</span>`;$("gR").innerHTML=`<b>B</b><span>${esc(c[1])}</span>`;$("gU").innerHTML=`<b>C</b><span>${esc(c[2])}</span>`;$("gD").innerHTML=`<b>D</b><span>${esc(c[3])}</span>`;
  clearInterval(gTick);gTick=setInterval(()=>{if(G&&!G.done)$("gClock").textContent=mmss((Date.now()-G.t0)/1000)},500);gRender()}
function gRender(){const {t,order,pos}=G;$("gProg").textContent=`${pos+1} / ${order.length}`;$("gScore").innerHTML=`<i class="y">✓ ${G.ok}</i><i class="n">✗ ${G.bad}</i>`;
  const q=t.q[order[pos]],c=pick(q.c);const card=$("gCard");card.className="gcard nosel";card.style.transform="";
  card.innerHTML=`${c?`<p class="gc">${fmt(c)}</p>`:""}<div class="gab"><div class="box"><small>A</small>${fmt(pick(q.a))}</div><div class="box"><small>B</small>${fmt(pick(q.b))}</div></div><p class="gfb" id="gFb"></p>`;G.lock=false}
function gAnswer(l){if(!G||G.lock||G.done)return;G.lock=true;const i=G.order[G.pos],right=G.k[i],card=$("gCard");
  if(l===null){G.skip++;card.classList.add("skip");setTimeout(gNext,250);return}
  const ok=l===right;if(ok)G.ok++;else{G.bad++;G.wrong.push([i,l])}
  card.classList.add(ok?"good":"bad");$("gFb").textContent=ok?"✓":`✗ ${tr("gRight")}: ${right} — ${tr("cmp")["ABCD".indexOf(right)]}`;
  $("gScore").innerHTML=`<i class="y">✓ ${G.ok}</i><i class="n">✗ ${G.bad}</i>`;setTimeout(gNext,ok?450:1500)}
function gNext(){if(!G)return;G.pos++;if(G.pos>=G.order.length){gEnd();return}gRender()}
function gEnd(){G.done=true;clearInterval(gTick);const sec=Math.round((Date.now()-G.t0)/1000),n=G.order.length,key="zr_g_"+G.t.id,best=ls.get(key,null);
  const better=!best||G.ok>best.ok||(G.ok===best.ok&&sec<best.sec);if(better)ls.set(key,{ok:G.ok,sec});
  $("gPlay").hidden=true;$("gEnd").hidden=false;$("gClock").textContent=mmss(sec);
  $("gSum").innerHTML=`<div class="gbig">${G.ok}<small>/${n}</small></div><p>${esc(tr("gSum")(G.ok,G.bad,G.skip,mmss(sec)))}</p><p class="stat">${better?"🏆 "+esc(tr("gBestNew")):esc(tr("gBest")(best.ok,mmss(best.sec)))}</p>`;
  const k={k:G.k,sol:(keys[G.t.id]||{}).sol};$("gWrong").innerHTML=G.wrong.map(([i,a])=>errCard(G.t,k,a,i,new Set(),false)).join("");$("gWrongH").hidden=!G.wrong.length;window.scrollTo(0,0)}
(()=>{const card=$("gCard");let x0=null,y0=0,pid=null;
  card.addEventListener("pointerdown",e=>{if(!G||G.lock)return;x0=e.clientX;y0=e.clientY;pid=e.pointerId;try{card.setPointerCapture(pid)}catch(er){}card.style.transition="none"});
  card.addEventListener("pointermove",e=>{if(x0===null||e.pointerId!==pid)return;const dx=e.clientX-x0,dy=e.clientY-y0;card.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/18}deg)`;
    const d=Math.abs(dx)>Math.abs(dy)?(dx<0?"left":"right"):(dy<0?"up":"down"),far=Math.max(Math.abs(dx),Math.abs(dy))>60;
    document.querySelectorAll(".ghint").forEach(h=>h.classList.toggle("on",far&&h.dataset.d===d))});
  const end=e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;card.style.transition="";document.querySelectorAll(".ghint").forEach(h=>h.classList.remove("on"));
    if(Math.max(Math.abs(dx),Math.abs(dy))<60){card.style.transform="";return}
    const d=Math.abs(dx)>Math.abs(dy)?(dx<0?"left":"right"):(dy<0?"up":"down");card.style.transform=`translate(${dx*2}px,${dy*2}px)`;gAnswer(GDIR[d])};
  card.addEventListener("pointerup",end);card.addEventListener("pointercancel",()=>{x0=null;card.style.transform=""});
  card.addEventListener("touchmove",e=>{if(x0!==null)e.preventDefault()},{passive:false})})();
document.querySelectorAll(".ghint").forEach(h=>h.onclick=()=>gAnswer(GDIR[h.dataset.d]));
$("gSkip").onclick=()=>gAnswer(null);
document.addEventListener("keydown",e=>{if($("vGame").hidden||!G||G.done)return;const m={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"}[e.key];if(m){e.preventDefault();gAnswer(GDIR[m])}});
$("gQuit").onclick=()=>{clearInterval(gTick);G=null;show("vHome");renderHome()};
$("gAgain").onclick=()=>{if(G)openGame(G.t.id)};
$("gBack").onclick=()=>$("gQuit").click();

/* ---------- farm (student) ---------- */
const FARM_ON=true,FARM_DAY=7200,FARM_Q=180,FGRACE=3,FFAST=5,FSTREAK=3,FCOOL=600;
const tsMs=v=>v?(typeof v.toMillis==="function"?v.toMillis():+new Date(v)):0;
const fCoolLeft=()=>Math.max(0,(tsMs(farmSt.cd)-Date.now())/1000);
let fCardTick=null;
let farmSt={},fAns={},fRun=null,fTick=null,fFlash="";
const fDocId=q=>me.uid+"__"+q;
const shh=x=>{let h=2166136261;for(const c of x)h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0};
function myFm(){let n=0;for(const k in fAns)if(fAns[k].ok===true)n++;return n}
const fBlocked=()=>farmSt.blk===almDate();
const fUsed=()=>farmSt.d===almDate()?(farmSt.sec||0):0;
const fUsedNow=()=>fRun?fRun.base+fRun.acc:fUsed();
function fTodayStat(){const d=almDate();let a=0,c=0;for(const k in fAns){const x=fAns[k];if(x.d===d){a++;if(x.ok===true)c++}}return {a,c}}
async function loadMyFarm(){farmSt={};fAns={};
  try{const d=await getDoc(doc(db,"farm",me.uid));if(d.exists())farmSt=d.data()}catch(e){}
  try{const s=await getDocs(query(collection(db,"fans"),where("uid","==",me.uid)));s.docs.forEach(d=>{const x=d.data();if(x.q)fAns[x.q]=x})}catch(e){}
  const c=farmSt.cur;
  if(c&&!fAns[c]){try{await fCommit(c,"")}catch(e){}
    if(farmSt.d===almDate()&&!fBlocked()){try{await fSetSt({blk:almDate()})}catch(e){}fFlash="fBlkNow"}}}
function farmPool(){const g=myGrade(),out=[];
  for(const t of TESTS){const c=cfg[t.id];if(t.sec!=="farm"||!c||!c.fk||!Array.isArray(c.fg)||!c.fg.includes(g))continue;
    if(mySubs.some(x=>x.tid===t.id))continue;
    t.q.forEach((q,i)=>{const id=t.id+"__"+i;if(!fAns[id])out.push(id)})}
  return out.sort((a,b)=>shh(me.uid+a)-shh(me.uid+b))}
async function fSetSt(o){await setDoc(doc(db,"farm",me.uid),{uid:me.uid,...o},{merge:true});Object.assign(farmSt,o)}
async function fCommit(id,a){await setDoc(doc(db,"fans",fDocId(id)),{uid:me.uid,q:id,tid:id.split("__")[0],a,d:almDate(),t:serverTimestamp()});fAns[id]={uid:me.uid,q:id,a,d:almDate()}}
function renderFarmCard(){const box=$("sFarm");const st=fTodayStat(),used=Math.round(fUsed()/60);
  let msg="",btn="";
  clearInterval(fCardTick);const cl=fCoolLeft();
  if(fBlocked())msg=tr(fFlash==="fBlkNow"?"fBlkNow":"fBlk");else if(fUsed()>=FARM_DAY)msg=tr("fTime");else if(cl>0){msg=tr("fCool")(mmss(cl));fCardTick=setInterval(()=>{if($("sFarm").hidden||$("vHome").hidden){clearInterval(fCardTick);return}if(fCoolLeft()<=0){renderFarmCard();return}const m=document.querySelector("#sFarm .fmsg");if(m)m.textContent=tr("fCool")(mmss(fCoolLeft()))},1000)}else if(fUsed()>=FARM_DAY)msg=tr("fTime");else if(!farmPool().length)msg=tr("fNone");else btn=st.a?"fCont":"fGo";
  box.innerHTML=`<section class="sheet fcard"><h2>⚡ ${esc(tr("fH"))}</h2><p class="stat">${esc(tr("fP"))}</p>
    <div class="fstats"><div><b>${myFm()}</b><span>${esc(tr("fmTotal"))}</span></div><div><b>${st.c}<small>/${st.a}</small></b><span>${esc(tr("fmToday"))}</span></div><div><b>${used}<small>/120</small></b><span>мин</span></div></div>
    ${msg?`<p class="fmsg${fBlocked()?" bad":""}">${esc(msg)}</p>`:""}${btn?`<button class="btn" id="fGo">${esc(tr(btn))}</button>`:""}</section>`;
  const b=$("fGo");if(b)b.onclick=openFarm}
function openFarm(){if(fBlocked()||fUsed()>=FARM_DAY||fCoolLeft()>0)return;fFlash="";
  fRun={base:fUsed(),acc:0,last:Date.now(),q:null,maxA:0,flushAt:Date.now()};
  show("vFarm");const w=$("fwm");{const d=new Date(),txt=(profile&&profile.name||"")+" · "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");w.innerHTML=Array(40).fill(`<span>${esc(txt)}</span>`).join("")}
  clearInterval(fTick);fTick=setInterval(fTickF,250);fNextQ()}
function fTickF(){if(!fRun)return;const now=Date.now();
  if(document.visibilityState==="visible"&&!$("vFarm").hidden)fRun.acc+=(now-fRun.last)/1000;fRun.last=now;
  $("fDay").textContent=tr("fLeftDay")(mmss(Math.max(0,FARM_DAY-fUsedNow())));
  const q=fRun.q;
  if(q&&!q.done&&!q.busy){$("fClock").textContent=mmss((now-q.at)/1000);$("fClock").classList.remove("low")}
  // split screen / small window = another app next to the test
  const a=window.innerWidth*window.innerHeight;if(a>fRun.maxA)fRun.maxA=a;else if(q&&!q.done&&a<fRun.maxA*.65)fBlockNow();
  if(now-fRun.flushAt>30000)fFlush()}
async function fFlush(){if(!fRun)return;fRun.flushAt=Date.now();const sec=Math.round(fUsedNow());try{await fSetSt({d:almDate(),sec})}catch(e){}}
async function fNextQ(){if(!fRun)return;const r=fRun;
  if(fBlocked()||fCoolLeft()>0)return fExit();if(fUsedNow()>=FARM_DAY)return fExit();
  const pool=farmPool();if(!pool.length)return fExit();
  const id=pool[0],[tid,si]=id.split("__"),t=T_by(tid),i=+si;if(!t)return fExit();
  $("fMsg").textContent=tr("loading");$("fMsg").className="dmsg";$("fSol").hidden=true;$("fNext").hidden=true;$("fSend").hidden=true;$("fOpts").innerHTML="";$("fQt").innerHTML="";$("fNumRow").hidden=true;$("fAb").hidden=true;$("fImg").hidden=true;$("fTask").hidden=true;
  try{const sec=Math.round(fUsedNow());r.base=sec;r.acc=0;await fSetSt({cur:id,st:serverTimestamp(),d:almDate(),sec})}catch(er){$("fMsg").textContent=errText(er);return}
  r.q={id,t,i,at:Date.now(),sel:null,done:false};$("fMsg").textContent="";fRenderQ()}
function fRenderQ(){const r=fRun.q,{t,i}=r,q=t.q[i],num=isNum(t);
  $("fTopic").textContent=tName(t)+(num&&q.n?" · №"+q.n:"");
  $("fTask").hidden=!t.task;$("fTask").textContent=pick(t.task);
  const txt=num?pick(q.t):isQ(t)?pick(q.c):pick(q);$("fQt").innerHTML=fmt(txt);$("fQt").hidden=!txt;
  if(imgOk(q.img)){$("fImg").src=q.img;$("fImg").hidden=false}else{$("fImg").hidden=true;$("fImg").removeAttribute("src")}
  $("fAb").hidden=!isQ(t);if(isQ(t))$("fAb").innerHTML=`<div class="box"><small>${esc(tr("qa"))}</small>${fmt(pick(q.a))}</div><div class="box"><small>${esc(tr("qb"))}</small>${fmt(pick(q.b))}</div>`;
  $("fNumRow").hidden=!num;$("fOpts").hidden=num;if(num){$("fNumIn").value="";$("fNumIn").disabled=false}
  fRenderOpts();$("fSend").hidden=false;$("fNext").hidden=true;$("fSol").hidden=true;window.scrollTo(0,0)}
function fRenderOpts(right,bad){const r=fRun.q,{t,i}=r;if(isNum(t))return;const opts=isQ(t)?tr("cmp"):t.q[i].o.map(pick);
  $("fOpts").innerHTML=opts.map((o,j)=>{const l=L[j];return `<button class="opt${l===right?" right":""}${l===bad?" bad":""}" data-o="${l}" aria-pressed="${r.sel===l}"${r.done?" disabled":""}><span class="bub">${l}</span><span>${fmt(o)}</span></button>`}).join("")}
$("fOpts").onclick=e=>{const b=e.target.closest("[data-o]");const r=fRun&&fRun.q;if(!b||!r||r.done)return;r.sel=b.dataset.o;fRenderOpts()};
$("fNumIn").addEventListener("input",e=>{const v=cleanNum(e.target.value);if(v!==e.target.value)e.target.value=v});
$("fNumIn").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();fSubmit(false)}});
$("fKpad").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");const r=fRun&&fRun.q;if(!b||!r||r.done)return;const k=b.dataset.k;let v=$("fNumIn").value;
  if(k==="⌫")v=v.slice(0,-1);else if(k==="−"){if(v==="")v="−";else return}else v=v+k;$("fNumIn").value=cleanNum(v)});
async function fSubmit(timeUp){const r=fRun&&fRun.q;if(!r||r.done||r.busy)return;const num=isNum(r.t);
  const a=timeUp?"":(num?normNum($("fNumIn").value).slice(0,12):(r.sel||""));
  if(!timeUp&&(blank(a)||a==="-")){$("fMsg").textContent=tr("fPick");return}
  const think=(Date.now()-r.at)/1000;
  r.busy=true;$("fSend").hidden=true;$("fMsg").textContent=tr("loading");
  try{await fCommit(r.id,a)}catch(er){r.busy=false;$("fSend").hidden=false;$("fMsg").textContent=errText(er);return}
  if(!timeUp){let fq=think<FFAST?(farmSt.fq||0)+1:0;
    if(fq>=FSTREAK){fq=0;r.cool=true;fRun.base+=FCOOL;try{await fSetSt({fq,cd:new Date(Date.now()+FCOOL*1000),d:almDate(),sec:Math.round(fUsedNow())})}catch(e){farmSt.cd=new Date(Date.now()+FCOOL*1000)}}
    else if(fq!==(farmSt.fq||0)){try{await fSetSt({fq})}catch(e){farmSt.fq=fq}}}
  r.done=true;r.busy=false;if(num)$("fNumIn").disabled=true;$("fClock").textContent="";$("fClock").classList.remove("low");
  let kd=null;try{const d=await getDoc(doc(db,"fkey",r.id));if(d.exists())kd=d.data()}catch(e){}
  if(!kd){$("fMsg").textContent="";fShowNext();return}
  const ok=!blank(a)&&eqAns(a,kd.k);fAns[r.id].ok=ok;updateDoc(doc(db,"fans",fDocId(r.id)),{ok}).catch(()=>{});
  const lab=num?showNum(kd.k):kd.k+" — "+optText(r.t,r.i,kd.k);
  if(!num)fRenderOpts(kd.k,!ok&&a?a:null);
  $("fMsg").className="dmsg "+(ok?"ok":"bad");$("fMsg").innerHTML=ok?esc(tr("fRight")):(timeUp?esc(tr("fTimeUp"))+" ":"")+esc(tr("fWrong")("")).replace(/\s*$/,"")+" "+fmt(lab);
  if(!ok&&kd.sol){$("fSol").innerHTML=`<b>${esc(tr("solH"))}</b>${fmt(pick(kd.sol))}`;$("fSol").hidden=false}
  fShowNext()}
function fShowNext(){const r=fRun&&fRun.q;if(r&&r.cool){$("fNext").hidden=false;$("fNext").textContent=tr("fCoolBtn");const m=document.createElement("p");m.className="dmsg bad";m.textContent=tr("fCoolNow");$("fSol").after(m);r.coolMsg=m}else{$("fNext").hidden=false;$("fNext").textContent=tr("fNext")}fFlush()}
$("fSend").onclick=()=>fSubmit(false);
$("fNext").onclick=()=>{const r=fRun&&fRun.q;if(r&&r.coolMsg)r.coolMsg.remove();fNextQ()};
$("fPauseB").onclick=()=>{const r=fRun&&fRun.q;if(r&&!r.done){dialog(tr("fPauseQ"),tr("fPauseP"),tr("fPause"),async()=>{try{await fCommit(r.id,"")}catch(e){}r.done=true;fExit()});return}fExit()};
async function fExit(){if(!fRun)return;clearInterval(fTick);await fFlush();fRun=null;show("vHome");tab="farm";renderHome()}
async function fBlockNow(){const r=fRun&&fRun.q;if(!r||r.done||r.blocking)return;r.blocking=true;r.done=true;
  try{await fCommit(r.id,"")}catch(e){}
  try{await fSetSt({blk:almDate(),sec:Math.round(fUsedNow())})}catch(e){farmSt.blk=almDate()}
  fFlash="fBlkNow";clearInterval(fTick);fRun=null;show("vHome");tab="farm";renderHome()}
document.addEventListener("visibilitychange",()=>{const r=fRun&&fRun.q;if(!r||r.done||$("vFarm").hidden)return;
  if(document.visibilityState==="hidden"){r.hidAt=Date.now();return}
  if(r.hidAt){const gap=(Date.now()-r.hidAt)/1000;r.hidAt=null;if(gap>FGRACE)fBlockNow();else{$("fMsg").className="dmsg bad";$("fMsg").textContent=tr("fWarn")}}});

/* ---------- menu, icons, emoji ---------- */
const ICONS=["👴🏿","🥷🏼","🧚🏻","🧝🏻‍♀️","🦁","🐼","🦊","🐨","🐝","🐳","🦦","🦥","🐉","🐦‍🔥","🦄","🌸"];
const PREM=[["☃️",100],["🐈‍⬛",120],["🗿",150],["🔥",200],["👻",220],["❤️‍🔥",250],["🌬️",300],["🚀",350],["AURA",400],["SIGMA",500],["⚡",600],["👑",650],["67",800],["🐲",900],["LEGEND",1000]];
const ALIAS={"🏵️":"☃️",MVP:"⚡",VIP:"🐲"},al=i=>ALIAS[i]||i;
const TXB={XOXO:["#ec4899","#a855f7","#fbcfe8","#500724"],TESTER:["#0ea5e9","#22d3ee","#e0f2fe","#082f49"],AURA:["#7c3aed","#22d3ee","#f0abfc","#3b0764"],SIGMA:["#1f2937","#64748b","#e5e7eb","#000"],MVP:["#f59e0b","#fde047","#b45309","#78350f"],"67":["#ffd84d","#ff7a3d","#e0287a","#7a1240"],VIP:["#111","#3a2f0b","#facc15","#000"],LEGEND:["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"]};
const SPEC=["XOXO","TESTER"];
const F3={"☃️":"snow","🐈‍⬛":"cat","🗿":"moai","🔥":"fire","👻":"ghost","❤️‍🔥":"heart","🚀":"rocket","⚡":"zap","👑":"crown","🐲":"dragon"};
// keyboard emoji (Apple on iPhone, Noto on Android), brought to life with CSS
const img3=i=>i==="☃️"?`<span class="b3w e5 snw"><i class="esh"></i><span class="b3d sbody">${i}</span><span class="b3d shead">${i}</span></span>`:`<span class="b3w e5"><i class="esh"></i><span class="b3d">${i}</span></span>`;
const CATWALK='<span class="wcat">🐈‍⬛</span>';
const EMB={"👻":"bghost","☃️":"bsnow","🐈‍⬛":"bcat","🗿":"bmoai","🚀":"brocket","⚡":"bzap","👑":"bcrown","🐲":"bdrag","🏵️":"bspin","🔥":"bfire","❤️‍🔥":"bheart","🌬️":"bwind"};
const WALL_PRICE=50;
const ROWC={"🚀":"bomby","❤️‍🔥":"hearty","☃️":"snowy",AURA:"auray",SIGMA:"sigmy",LEGEND:"legy","👻":"ghosty","🌬️":"windy","🔥":"fiery","🐈‍⬛":"catty","⚡":"zappy","👑":"royal","🐲":"draggy"};
const ACROWN='<i class="acrown">'+img3("👑")+'</i>';
const avK=(l,html)=>{const cr=l&&iconOk(l.icon)&&al(l.icon)==="👑",a=aeOf(l),S=setOf(l);if(S)return `<span class="aw3">${html}${SETF(S).dec()}${cr?ACROWN:""}</span>`;return cr||a?`<span class="avw${a?" ae ae-"+a:""}">${a?AEFX:""}${html}${cr?ACROWN:""}</span>`:html};
const NCOL=[["red",60],["blue",60],["purple",80],["gold",150],["ocean",200],["sunset",250],["fire",400],["ice",450],["rainbow",600],["galaxy",800],["diamond",1000]];
const AEFS=[["glow",80],["ring",150],["hearts",250],["snow",300],["sparkle",400],["fire",550],["bolt",700],["halo",900],["orbit",1100]];
const NCP={...Object.fromEntries(NCOL),chrome:1e9,plasma:1e9},AEP={...Object.fromEntries(AEFS),aurora:1e9,crystal:1e9};
const ncOf=l=>l&&typeof l.nc==="string"&&NCP[l.nc]?l.nc:"",aeOf=l=>l&&typeof l.ae==="string"&&AEP[l.ae]?l.ae:"";
const AEFX='<i class="aef">'+[1,2,3,4,5,6,7,8].map(k=>`<i class="a${k}"></i>`).join("")+'</i>';
const FRAMES=[["mint",70],["sky",100],["sunset",150],["neon",200],["candy",280],["ice",350],["lava",450],["emerald",550],["rgb",650],["gold",800],["diamond",1000],["cosmos",1200],["phoenix",1500]];
const FRP={...Object.fromEntries(FRAMES),holo:1e9,void:1e9,...Object.fromEntries(Object.keys(DS3).map(k=>[k,1e9]))};
/* v3 sets: the frame field holds a set (row + avatar decoration + name colour + avatar reaction) */
const SETK=k=>k==="candy"?"sakura":k,SETF=k=>k?S3[SETK(k)]||DS3[k]:null;
const NM3K={mint:"Жалбыз",sky:"Бұлттар",sunset:"Күн бату",neon:"Неон",candy:"Сакура",ice:"Мұз",lava:"Лава",emerald:"Зүмірет",rgb:"RGB",gold:"Алтын",diamond:"Гауһар",cosmos:"Ғарыш",phoenix:"Феникс",
 lime:"Лайм",gummy:"Мармелад",ocean:"Мұхит",lavender:"Лаванда",coffee:"Кофе",icecream:"Балмұздақ",melon:"Қарбыз",kitty:"Мысық",nightcl:"Түн",luck:"Сәттілік",thunder:"Найзағай",love:"Жүректер",music:"Музыка",snowfall:"Қар",autumn:"Күз",butterfly:"Көбелектер",soap:"Көпіршіктер",jungle:"Джунгли",party:"Мереке",pixel:"Пиксель",
 angel:"Періште",demon:"Жын",matrix:"Хакер",amethyst:"Аметист",deepsea:"Тереңдік",storm:"Дауыл",rainbowg:"Асыл тастар",jade:"Нефрит",shooting:"Жұлдыз жауу",aurora:"Аврора",royal:"Патшалық",plasma:"Плазма",galaxy:"Галактика",frostking:"Мұз патшасы",sun:"Күн",pearl:"Інжу",holo:"Голограмма",void:"Қара құрдым",cyber:"Кибер",nova:"Супернова"};
const setName=k=>{const f=SETF(k);return lang==="kz"?(NM3K[k]||(f&&f.n)||k):(k==="candy"?"Сакура":k==="sky"?"Облака":(f&&f.n)||k)};
const setOf=l=>{const f=frOf(l);return f&&SETF(f)?f:""};
const hwCls=l=>wallOf(l)?(setOf(l)?" w3":" hasw"):"";
const setAttr=l=>"";/* 3D row skins switched off (19.12): sets use the v3.1 look */const frOf=l=>l&&typeof l.frame==="string"&&FRP[l.frame]?l.frame:"";
const FRD='<i class="frd">'+["k1","k2","k3","k4","k5","k6","k7","p1","p2","p3","p4","p5","p6","p7","p8"].map(c=>`<i class="${c}"></i>`).join("")+'</i>';
const frHtml=l=>frOf(l)?'<i class="frm"></i>'+FRD:"";
const rowCls=l=>{const c=l&&iconOk(l.icon)&&ROWC[al(l.icon)],f=frOf(l),S=setOf(l);if(S){const F=SETF(S),k=SETK(S);return (c?" fx "+c:"")+" s3 lv s3-"+k+(F.rx?" rx-"+F.rx:"")}return (c?" fx "+c:"")+(f?" hasfr fr-"+f:"")+(ncOf(l)?" nc-"+ncOf(l):"")};
const DFIRE='<i class="ff" style="left:-3.0%;--s:25px;--d:0.41s;--o:0.20s"></i><i class="ff" style="left:0.4%;--s:15px;--d:0.29s;--o:0.03s"></i><i class="ff" style="left:5.2%;--s:13px;--d:0.24s;--o:0.21s"></i><i class="ff" style="left:9.2%;--s:28px;--d:0.23s;--o:0.28s"></i><i class="ff" style="left:15.6%;--s:13px;--d:0.34s;--o:0.20s"></i><i class="ff" style="left:22.0%;--s:13px;--d:0.33s;--o:0.07s"></i><i class="ff" style="left:26.6%;--s:15px;--d:0.33s;--o:0.28s"></i><i class="ff" style="left:32.0%;--s:15px;--d:0.34s;--o:0.32s"></i><i class="ff" style="left:36.4%;--s:15px;--d:0.33s;--o:0.31s"></i><i class="ff" style="left:41.3%;--s:28px;--d:0.38s;--o:0.23s"></i><i class="ff" style="left:47.5%;--s:25px;--d:0.28s;--o:0.40s"></i><i class="ff" style="left:53.0%;--s:19px;--d:0.24s;--o:0.15s"></i><i class="ff" style="left:57.9%;--s:25px;--d:0.37s;--o:0.14s"></i><i class="ff" style="left:64.3%;--s:15px;--d:0.32s;--o:0.08s"></i><i class="ff" style="left:68.6%;--s:31px;--d:0.30s;--o:0.48s"></i><i class="ff" style="left:72.1%;--s:25px;--d:0.29s;--o:0.18s"></i><i class="ff" style="left:76.9%;--s:31px;--d:0.23s;--o:0.05s"></i><i class="ff" style="left:81.0%;--s:15px;--d:0.23s;--o:0.35s"></i><i class="ff" style="left:86.3%;--s:31px;--d:0.28s;--o:0.19s"></i><i class="ff" style="left:91.8%;--s:13px;--d:0.41s;--o:0.18s"></i><i class="ff" style="left:97.0%;--s:31px;--d:0.23s;--o:0.38s"></i><i class="fsp" style="left:25.8%;--d:1.11s;--o:1.39s;--x:-12px;--z:4px"></i><i class="fsp" style="left:40.6%;--d:1.02s;--o:0.22s;--x:-2px;--z:3px"></i><i class="fsp" style="left:69.8%;--d:1.59s;--o:1.09s;--x:-3px;--z:3px"></i><i class="fsp" style="left:16.5%;--d:0.94s;--o:0.37s;--x:-7px;--z:4px"></i><i class="fsp" style="left:81.8%;--d:0.95s;--o:0.45s;--x:-10px;--z:3px"></i><i class="fsp" style="left:60.5%;--d:1.05s;--o:0.20s;--x:10px;--z:2px"></i><i class="fsp" style="left:45.8%;--d:1.50s;--o:1.52s;--x:5px;--z:4px"></i><i class="fsp" style="left:40.2%;--d:1.12s;--o:0.77s;--x:-3px;--z:3px"></i><i class="fsp" style="left:8.5%;--d:0.97s;--o:0.26s;--x:-4px;--z:2px"></i><i class="fsp" style="left:11.8%;--d:1.25s;--o:0.86s;--x:13px;--z:2px"></i><i class="fsp" style="left:8.8%;--d:0.97s;--o:0.60s;--x:4px;--z:3px"></i><i class="fsp" style="left:59.8%;--d:1.18s;--o:0.18s;--x:-0px;--z:4px"></i><i class="fsp" style="left:48.1%;--d:1.05s;--o:0.23s;--x:7px;--z:3px"></i><i class="fsp" style="left:47.9%;--d:1.35s;--o:0.83s;--x:-8px;--z:3px"></i><i class="fsp" style="left:16.1%;--d:1.23s;--o:0.04s;--x:1px;--z:2px"></i><i class="fsp" style="left:68.8%;--d:1.01s;--o:0.59s;--x:-9px;--z:3px"></i><i class="fsp" style="left:53.1%;--d:1.42s;--o:0.53s;--x:-8px;--z:3px"></i><i class="fsp" style="left:79.4%;--d:1.45s;--o:1.18s;--x:-8px;--z:4px"></i>',DSPK='<i class="dsp" style="--o:0.00s;--x:-13px;--y:-9px;--z:2px"></i><i class="dsp" style="--o:0.11s;--x:-7px;--y:1px;--z:2px"></i><i class="dsp" style="--o:0.22s;--x:-8px;--y:13px;--z:3px"></i><i class="dsp" style="--o:0.33s;--x:-7px;--y:7px;--z:3px"></i><i class="dsp" style="--o:0.44s;--x:-5px;--y:-1px;--z:2px"></i><i class="dsp" style="--o:0.55s;--x:-17px;--y:1px;--z:3px"></i><i class="dsp" style="--o:0.66s;--x:-15px;--y:5px;--z:4px"></i><i class="dsp" style="--o:0.77s;--x:-6px;--y:2px;--z:4px"></i>';
const rowHtml=l=>{const S=setOf(l);if(S){const F=SETF(S),k=SETK(S);return `<i class="bg3">${F.row||RL[k]||""}<i class="gl3"></i></i>`+rowHtml0(l)}return frHtml(l)+rowHtml0(l)};
const rowHtml0=l=>{const i=l&&iconOk(l.icon)?al(l.icon):"";return i==="🚀"?'<i class="bplane"><img src="img/fx/plane.webp" alt="" draggable="false"><i class="btrail"></i></i><i class="bbomb"><img src="img/fx/bomb.webp" alt="" draggable="false"></i><i class="bflash"></i><i class="bboom"><i class="bring"></i><i class="bring r2"></i><i class="bfire"></i><img src="img/fx/boom.webp" alt="" draggable="false">'+[1,2,3,4,5,6,7,8].map(k=>`<i class="bdeb d${k}"></i>`).join("")+[1,2,3,4].map(k=>`<i class="bsmk s${k}"></i>`).join("")+'</i><i class="bscorch"></i>':i==="🐈‍⬛"?'<i class="walker">'+CATWALK+'</i>':i==="🐲"?'<i class="dburn e5f">'+DFIRE+'</i><i class="drain"></i><i class="dsteam"></i><i class="dfly"><span class="dimg">🐉</span>'+DSPK+'<i class="dbr"></i></i>':i==="⚡"?'<i class="zflash"></i>':i==="👻"?'<i class="gsweat"><i class="sw1">💦</i><i class="sw2">💧</i><i class="sw3">💧</i><i class="sw4">💧</i></i>':""};
const wallOf=l=>l&&typeof l.wall==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(l.wall)&&l.wall.length<60000?l.wall:"";
const wallAttr=l=>{const w=wallOf(l);return w?` style="--wall:url(&quot;${w}&quot;)"`:""};
const premOf=i=>{i=al(i);const p=PREM.find(x=>x[0]===i);return p?p[1]:0};
const iconOk=i=>ICONS.includes(i)||!!premOf(i)||SPEC.includes(i);
const isN=v=>typeof v==="number"&&isFinite(v);
const mtParts=m=>m?[isN(m.s)&&m.m>0?{k:"math",s:m.s,m:m.m}:null,isN(m.q)&&m.qm>0?{k:"quant",s:m.q,m:m.qm}:null].filter(Boolean):[];
const mtOk=m=>!!m&&/^\d{4}-\d{2}$/.test(m.d||"")&&mtParts(m).length>0;
const mtTot=m=>{const p=mtParts(m);return {s:p.reduce((a,x)=>a+x.s,0),m:p.reduce((a,x)=>a+x.m,0)}};
const mtLbl=k=>tr(k==="math"?"mtMath":"mtQuant");
const monthName=d=>{const i=+String(d).slice(5,7)-1;return (tr("months")[i]||"")+" "+String(d).slice(0,4)};
function rankOf(uid){const l=leaders[uid]||{};const pts=u=>u===me.uid?ptsOf(myCorrect(),(leaders[u]||{}).bonus,myDz(),myFm()):lp(leaders[u]);
  const us=Object.keys(leaders).filter(u=>leaders[u].name&&leaders[u].group===l.group);const mine=pts(uid);return {pos:1+us.filter(u=>u!==uid&&pts(u)>mine).length,of:us.length}}
function myRank(){const ml=leaders[me.uid]||{};const pts=u=>u===me.uid?ptsOf(myCorrect(),ml.bonus,myDz(),myFm()):lp(leaders[u]);
  const us=Object.keys(leaders).filter(u=>leaders[u].name&&leaders[u].group===profile.group);if(!us.includes(me.uid))us.push(me.uid);
  const mine=pts(me.uid);return {pos:1+us.filter(u=>u!==me.uid&&pts(u)>mine).length,of:us.length}}
const FX={bfire:'<i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i><i class="sp s4"></i><i class="sp s5"></i><i class="sp s6"></i><i class="sp s7"></i><i class="sp s8"></i><i class="sp s9"></i><i class="sp s10"></i><i class="sp s11"></i><i class="sp s12"></i><i class="sp s13"></i><i class="sp s14"></i>',bcrown:'<i class="gs a1"></i><i class="gs a2"></i><i class="gs a3"></i><i class="gs a4"></i>',bzap:'<i class="zs z1"></i><i class="zs z2"></i><i class="zs z3"></i>',bmoai:'<i class="mboom"></i>',brocket:'<i class="rl r1"></i><i class="rl r2"></i><i class="rl r3"></i><i class="sm m1"></i><i class="sm m2"></i><i class="sm m3"></i>',bwind:'<i class="gu g1"></i><i class="gu g2"></i><i class="gu g3"></i><i class="gu g4"></i>'};
const badge=i=>(i=al(i),TXB[i])?`<span class="btx t${i}">${i}</span>`:EMB[i]?`<span class="bem ${EMB[i]}"><span class="bg${F3[i]?" hsv":""}">${F3[i]?img3(i):i}</span>${FX[EMB[i]]||""}</span>`:i;
const icoHtml=l=>l&&iconOk(l.icon)?`<span class="ico${premOf(l.icon)?" prem":""}${EMB[al(l.icon)]?" p"+EMB[al(l.icon)]:""}${TXB[al(l.icon)]?" istx":""}">${badge(l.icon)}</span>`:"";
const statusOf=l=>l&&typeof l.status==="string"?l.status.slice(0,60):"";
const nickOf=l=>l&&typeof l.nick==="string"&&NICK_RE.test(l.nick)?l.nick:"";
const dmy=v=>{const d=new Date(ms(v));return isNaN(d)||!ms(v)?"":String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+"."+String(d.getFullYear()).slice(2)};
function openDrawer(sec){if(!me)return;$("drawer").hidden=false;$("mWa").style.display=profile?"":"none";$("dStu").hidden=!profile;document.body.classList.add("dopen");
  document.querySelectorAll(".mp").forEach(p=>p.hidden=p.id!==sec);document.querySelectorAll(".mi[data-m]").forEach(b=>b.setAttribute("aria-expanded",b.dataset.m===sec));
  $("shMsg").textContent="";if(profile)renderDrawer();$("dClose").focus()}
function closeDrawer(){$("drawer").hidden=true;document.body.classList.remove("dopen")}
$("menuBtn").onclick=()=>openDrawer(null);
const openShop=()=>{closeDrawer();tab="shop";ls.set("zr_tab",tab);show("vHome");renderHome();setTimeout(()=>$("sTabs").scrollIntoView({behavior:"smooth",block:"start"}),60)};
$("goShop").onclick=openShop;
function openProf(){closeDrawer();$("avMsg").textContent="";$("nkMsg").textContent="";$("icMsg").textContent="";show("vProf");renderDrawer()}
$("miProf").onclick=openProf;$("profBack").onclick=()=>{show("vHome");renderHome()};$("dClose").onclick=closeDrawer;$("dBack").onclick=closeDrawer;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
document.querySelector(".mlist").addEventListener("click",e=>{const b=e.target.closest(".mi[data-m]");if(!b)return;const p=$(b.dataset.m),open=p.hidden;
  document.querySelectorAll(".mp").forEach(x=>x.hidden=true);document.querySelectorAll(".mi[data-m]").forEach(x=>x.setAttribute("aria-expanded","false"));
  p.hidden=!open;b.setAttribute("aria-expanded",open)});
function renderDrawer(){
  $("dStu").hidden=!profile;if(!profile)return;
  const ml=leaders[me.uid]||{},mc=myCorrect(),mf=mc+myFm(),left=20-mf%20;
  $("prAv").innerHTML=avHtml(ml,profile.name,me.uid,"xl");renderBank();
  $("pAv").outerHTML=avHtml(ml,profile.name,me.uid,"xl").replace('<span class="av xl"','<button class="av xl" id="pAv" aria-label="'+esc(tr("avatarB"))+'"').replace(/<\/span>$/,"</button>");
  $("pName").innerHTML=`<span class="pn">${esc(nickOf(ml)||profile.name)}</span>`+icoHtml(ml);const st=statusOf(ml);$("pStatus").textContent=st;$("pStatus").hidden=!st;
  $("pGrp").textContent=groups[profile.group]?tr("grp")(groups[profile.group]):"";
  $("pZp").textContent=ptsOf(mc,ml.bonus,myDz(),myFm());loadMyRx();$("pBar").style.width=((mf%20)/20*100)+"%";
  $("pLeft").textContent=tr("nowN")(mf)+" "+tr("zpLeft")(left);
  const rk=myRank(),mt=profile.mt;
  $("pStats").innerHTML=`<div><b>${mc}</b><span>${esc(tr("stCorrect"))}</span></div><div><b>${rk.pos}<small>/${rk.of}</small></b><span>${esc(tr("stRank"))}</span></div>`+(mtOk(mt)?(()=>{const t=mtTot(mt),pv=mtOk(profile.mtPrev)?mtTot(profile.mtPrev):null,d=pv?Math.round(t.s/t.m*100)-Math.round(pv.s/pv.m*100):0;
    return `<div class="wide mtw"><div class="mth"><span>${esc(tr("mtShort"))} · ${esc(monthName(mt.d))}</span>${pv?`<i class="${d>=0?"up":"dn"}">${d>=0?"▲":"▼"} ${Math.abs(d)}%</i>`:""}</div><div class="mtp">${mtParts(mt).map(p=>`<div><b>${p.s}<small>/${p.m}</small></b><span>${esc(mtLbl(p.k))}</span></div>`).join("")}</div></div>`})():"");
  $("mIcCur").innerHTML=iconOk(ml.icon)?badge(ml.icon):"";const myPts=ptsOf(mc,ml.bonus,myDz(),myFm());$("shopZp").textContent=myPts;
  {const ok=myPts>=WALL_PRICE,w=wallOf(ml);$("wallLock").hidden=ok;$("wallActs").hidden=!ok;$("wallRemove").hidden=!w;
   $("wallPrev").className="wallprev"+(w?" hasw":"");$("wallPrev").style.cssText=w?`--wall:url("${w}")`:"";$("wallPrev").innerHTML=`<span class="wpn">${esc(profile.name)}</span>${icoHtml(ml)}`}
  $("icList").innerHTML=`<button data-ic="" aria-pressed="${!iconOk(ml.icon)}" class="none">${esc(tr("iconNone"))}</button>`+ICONS.map(i=>`<button data-ic="${i}" aria-pressed="${ml.icon===i}">${i}</button>`).join("");
  const gifts=Array.isArray(ml.gifts)?ml.gifts:[];$("premList").innerHTML=PREM.map(([i,n])=>myPts>=n||gifts.includes(i)?`<button data-ic="${i}" class="prem${TXB[i]?" lim":""}${EMB[i]?" p"+EMB[i]:""}" aria-pressed="${al(ml.icon)===i}">${badge(i)}<small>${n}${n===1000?"+":""}</small></button>`:`<button class="prem locked${TXB[i]?" lim":""}" data-pv="${i}" aria-label="${esc(tr("premLock")(n))}"><span>${badge(i)}</span><small class="lk">🔒 ${n}${n===1000?"+":""} ZP</small></button>`).join("");
  pvRender(iconOk(ml.icon)?ml.icon:"");
  {const fg=Array.isArray(ml.gifts)?ml.gifts:[],cur=frOf(ml);$("frList").innerHTML=`<button data-fr="" class="frb none" aria-pressed="${!cur}">${esc(tr("frNone"))}</button>`+FRAMES.map(([f,n])=>{const ok=myPts>=n||fg.includes("fr:"+f);return `<button class="frb${ok?"":" locked"}" ${ok?`data-fr="${f}"`:`data-frpv="${f}"`} aria-pressed="${cur===f}"><span class="frs3 s3-${SETK(f)}"><span class="aw3"><span class="av" style="background:#7aa33a">😎</span>${SETF(f).dec()}</span><b class="fn">${esc(setName(f))}</b></span><small>${ok?n:"🔒 "+n+" ZP"}</small></button>`}).join("");
   pvRender(iconOk(ml.icon)?ml.icon:"",0,cur,"frPrev")}
  shopRender("nc",ml,myPts);shopRender("ae",ml,myPts);
  const gr=Array.isArray(ml.grants)?ml.grants.filter(g=>SPEC.includes(g)):[];$("specWrap").hidden=!gr.length;
  $("specList").innerHTML=gr.map(i=>`<button data-ic="${i}" class="prem lim" aria-pressed="${ml.icon===i}">${badge(i)}<small>${i==="TESTER"?"🧪":"💋"}</small></button>`).join("");
  if(document.activeElement!==$("nickIn"))$("nickIn").value=nickOf(ml);if(document.activeElement!==$("statusIn"))$("statusIn").value=statusOf(ml);$("mNkCur").textContent=nickOf(ml)?"@"+nickOf(ml):"";
  const done=mySubs.filter(x=>x.done&&T_by(x.tid)).sort((a,b)=>ms(b.finishedAt)-ms(a.finishedAt));
  $("rList").innerHTML=done.length?done.map(x=>{const t=T_by(x.tid),k=keys[x.tid],sc=k?grade(k.k,x.ans):null,n=t.q.length;
    return `<li><button data-vsub="${esc(x.id)}"><span class="rt">${esc(tName(t))}${x.n>1?" · "+esc(tr("attemptN")(x.n)):""}<br><span class="stat">${esc(dmy(x.finishedAt))}</span></span><b class="${sc!=null&&sc/n>=.7?"good":""}">${sc!=null?sc+"/"+n:"—"}</b></button></li>`}).join(""):`<li class="stat">${esc(tr("noRes"))}</li>`;
}
function pvRender(ic,lock,fr,tg){const ml=leaders[me.uid]||{},l={...ml,icon:ic,name:profile.name,group:profile.group},w=wallOf(ml);if(fr&&typeof fr==="object")Object.assign(l,fr);else if(fr!==undefined)l.frame=fr;tg=tg||"icPrev";
  const pts=ptsOf(myCorrect(),ml.bonus,myDz(),myFm());
  $(tg).innerHTML=`<ol class="lb pvlb"><li class="mine${w?(setOf(l)?" w3":" hasw"):""}${rowCls(l)}"${wallAttr(ml)}${setAttr(l)}>${avK(l,avHtml(ml,profile.name,me.uid))}<span class="nm"><b class="fn">${esc(profile.name)}</b>${icoHtml(l)||nickOf(ml)?`<span class="sub">${icoHtml(l)}${nickOf(ml)?`<span class="nick">@${esc(nickOf(ml))}</span>`:""}</span>`:""}</span><span class="pts">${pts}</span>${rowHtml(l)}</li></ol>`;
  $({icPrev:"icPvMsg",frPrev:"frPvMsg",ncPrev:"ncPvMsg",aePrev:"aePvMsg"}[tg]).textContent=lock?tr({icPrev:"pvLock",frPrev:"frLock"}[tg]||"shLock")(lock):""}
$("premList").onclick=e=>{const b=e.target.closest("[data-pv]");if(b){pvRender(b.dataset.pv,premOf(b.dataset.pv));$("icPrev").scrollIntoView({behavior:"smooth",block:"center"});return}$("icList").onclick(e)};$("specList").onclick=e=>$("icList").onclick(e);

const SHOPS={nc:{list:NCOL,cur:ncOf,smp:v=>`<span class="ncs nc-${v}"><b class="fn">${esc(tr("nc_"+v))}</b></span>`},ae:{list:AEFS,cur:aeOf,smp:v=>`<span class="aes"><span class="avw ae ae-${v}">${AEFX}<span class="av sm" style="background:#7aa33a">😎</span></span><b>${esc(tr("ae_"+v))}</b></span>`}};
function shopRender(k,ml,myPts){const S=SHOPS[k],fg=Array.isArray(ml.gifts)?ml.gifts:[],cur=S.cur(ml),ic=iconOk(ml.icon)?ml.icon:"";
  $(k+"List").innerHTML=`<button data-sv="" class="frb none" aria-pressed="${!cur}">${esc(tr("shNone"))}</button>`+S.list.map(([v,n])=>{const ok=myPts>=n||fg.includes(k+":"+v);return `<button class="frb shb${ok?"":" locked"}" ${ok?`data-sv="${v}"`:`data-spv="${v}"`} aria-pressed="${cur===v}">${S.smp(v)}<small>${ok?n:"🔒 "+n+" ZP"}</small></button>`}).join("");
  pvRender(ic,0,{[k]:cur},k+"Prev")}
for(const k of ["nc","ae"])$(k+"List").onclick=async e=>{const ml=leaders[me.uid]||{},S=SHOPS[k],P=Object.fromEntries(S.list);const pv=e.target.closest("[data-spv]");
  if(pv){const v=pv.dataset.spv;pvRender(iconOk(ml.icon)?ml.icon:"",P[v],{[k]:v},k+"Prev");$(k+"Prev").scrollIntoView({behavior:"smooth",block:"center"});return}
  const b=e.target.closest("[data-sv]");if(!b)return;$(k+"Msg").textContent=tr("saving");
  try{await setDoc(doc(db,"leader",me.uid),{[k]:b.dataset.sv},{merge:true});$(k+"Msg").textContent=tr("avSaved")}catch(er){$(k+"Msg").textContent=lagErr(er,P[b.dataset.sv]||0)}};
$("frList").onclick=async e=>{const ml=leaders[me.uid]||{};const pv=e.target.closest("[data-frpv]");if(pv){const f=pv.dataset.frpv;pvRender(iconOk(ml.icon)?ml.icon:"",FRP[f],f,"frPrev");$("frPrev").scrollIntoView({behavior:"smooth",block:"center"});return}
  const b=e.target.closest("[data-fr]");if(!b)return;$("frMsg").textContent=tr("saving");
  try{await setDoc(doc(db,"leader",me.uid),{frame:b.dataset.fr},{merge:true});$("frMsg").textContent=tr("avSaved")}catch(er){$("frMsg").textContent=lagErr(er,FRP[b.dataset.fr]||0)}};
$("icList").onclick=async e=>{const b=e.target.closest("[data-ic]");if(!b)return;$("icMsg").textContent=tr("saving");
  try{await setDoc(doc(db,"leader",me.uid),{icon:b.dataset.ic},{merge:true});$("icMsg").textContent=tr("avSaved")}catch(er){const pr=(PREM.find(([i])=>i===b.dataset.ic)||[0,0])[1];$("icMsg").textContent=lagErr(er,pr)}};
$("rList").onclick=e=>{const b=e.target.closest("[data-vsub]");if(!b)return;const s=mySubs.find(x=>x.id===b.dataset.vsub);if(s){closeDrawer();openResult(s)}};
$("miMis").onclick=async()=>{closeDrawer();show("vMis");$("misList").innerHTML=`<div class="empty">${esc(tr("loading"))}</div>`;await loadMyKeys();renderMis()};
$("miIdea").onclick=()=>{closeDrawer();$("ideaMsg").textContent="";show("vIdea")};
$("ideaBack").onclick=()=>{show("vHome");renderHome()};
$("ideaForm").onsubmit=async e=>{e.preventDefault();const txt=$("ideaIn").value.replace(/\s+\n/g,"\n").trim().slice(0,600);if(txt.length<3){$("ideaMsg").textContent=tr("ideaShort");return}
  if(msgBad(txt)){$("ideaMsg").textContent=tr("ideaBad");return}
  const last=ls.get("zr_idea_t",0);if(Date.now()-last<60000){$("ideaMsg").textContent=tr("ideaWait");return}
  $("ideaSend").disabled=true;$("ideaMsg").textContent=tr("saving");
  try{await setDoc(doc(db,"msgs",me.uid+"__"+Date.now()),{uid:me.uid,name:profile.name,group:profile.group,text:txt,at:serverTimestamp()});ls.set("zr_idea_t",Date.now());$("ideaIn").value="";$("ideaMsg").textContent=tr("ideaSent")}
  catch(er){$("ideaMsg").textContent=errText(er)}finally{$("ideaSend").disabled=false}};
$("misBack").onclick=()=>{show("vHome");renderHome()};
function renderMis(){
  const best={};for(const x of mySubs){if(!x.done||!T_by(x.tid)||!keys[x.tid])continue;if(!best[x.tid]||x.n>best[x.tid].n)best[x.tid]=x}
  const parts=Object.values(best).sort((a,b)=>ms(b.finishedAt)-ms(a.finishedAt)).map(x=>{const t=T_by(x.tid),k=keys[x.tid],ans=arr(x.ans);
    const w=t.q.map((q,i)=>i).filter(i=>!eqAns(ans[i],k.k[i]));if(!w.length)return "";
    return `<section class="sheet"><h2>${esc(tName(t))}</h2><p class="stat">${esc(tr("misN")(w.length,t.q.length))}</p><div class="grid1">${w.map(i=>errCard(t,k,ans[i],i,new Set(),false)).join("")}</div></section>`}).filter(Boolean);
  $("misList").innerHTML=parts.length?parts.join(""):`<div class="empty">${esc(tr(Object.keys(best).length?"noMis":"noRes"))}</div>`;
}
/* nickname */
const NICK_RE=/^[A-Za-z0-9_.А-Яа-яЁёӘәІіҢңҒғҮүҰұҚқӨөҺһ]{3,20}$/;
const BAD=["хуй","хуе","хуё","хуя","хуи","пизд","ебат","ебан","ебал","ебу","ёб","еблан","бля","сука","суки","сучк","мудак","мудил","пидор","пидар","педик","гандон","гондон","залуп","дроч","шлюх","жоп","говн","дерьм","срать","сран","дебил","идиот","долбо","чмо","лох","урод","тупица","секс","порн","нахуй","впизд",
  "қотақ","котак","сігей","сигей","сікт","сикт","жалап","жалаб","ақымақ","акымак","амың","амын","боқ","шешең",
  "fuck","shit","bitch","dick","pussy","asshole","cunt","whore","slut","porn","sex","nigg","hui","huy","xuy","xui","huj","pizd","blya","blyat","suka","ebat","ebal","yeb","mudak","pidor","pidar","gandon","zalup","droch","shluh","govn","chmo","debil","lox","loh","qotaq","kotak","sigey","sikt","zhalap","akymak","aqymaq"];
function nickBad(n){const low=n.toLowerCase(),lat=low.replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/@/g,"a").replace(/[_.]/g,"");
  const look=lat.replace(/x/g,"х").replace(/a/g,"а").replace(/e/g,"е").replace(/o/g,"о").replace(/p/g,"р").replace(/c/g,"с").replace(/y/g,"у").replace(/k/g,"к").replace(/m/g,"м").replace(/h/g,"н").replace(/b/g,"в").replace(/t/g,"т");
  const M={a:"а",b:"б",v:"в",g:"г",d:"д",e:"е",z:"з",i:"и",y:"й",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",f:"ф",h:"х",x:"х",c:"к",j:"й",q:"қ",w:"в"};
  const phon=lat.replace(/shch|sch/g,"щ").replace(/sh/g,"ш").replace(/ch/g,"ч").replace(/zh/g,"ж").replace(/kh/g,"х").replace(/ts/g,"ц").replace(/y[ao]|i[ao]|j[ao]/g,"я").replace(/yu|iu|ju/g,"ю").replace(/yo|jo/g,"ё").replace(/[a-z]/g,c=>M[c]||c);
  const phon2=phon.replace(/й/g,"ы"),tl=translit(lat).replace(/[^a-z]/g,"");
  const vs=[lat,look,phon,phon2,tl,low.replace(/[_.]/g,"").replace(/ё/g,"е")];
  return BAD.some(w=>vs.some(v=>v.includes(w.replace(/ё/g,"е"))||v.includes(w)))}
function msgBad(t){const roots=BAD.map(w=>w.replace(/ё/g,"е"));
  return t.toLowerCase().replace(/ё/g,"е").split(/[^a-zа-яәғқңөұүһі0-9]+/).filter(Boolean).some(w=>{const lat=w.replace(/0/g,"o").replace(/3/g,"e").replace(/@/g,"a");
    return roots.some(r=>r.length>=4?lat.includes(r):lat.startsWith(r)&&(r.length>=3||lat.length<=4))})}
$("mNkP").onsubmit=async e=>{e.preventDefault();const n=$("nickIn").value.trim().replace(/^@/,""),st=$("statusIn").value.replace(/\s+/g," ").trim().slice(0,60);
  if(n&&!NICK_RE.test(n)){$("nkMsg").textContent=tr("nickBadF");return}
  if(n&&nickBad(n)){$("nkMsg").textContent=tr("nickBadW");return}
  if(st&&(nickBad(st)||nickBad(st.replace(/\s/g,"")))){$("nkMsg").textContent=tr("statusBad");return}
  $("nkMsg").textContent=tr("saving");try{await setDoc(doc(db,"leader",me.uid),{nick:n,status:st},{merge:true});$("nkMsg").textContent=tr("avSaved")}catch(er){$("nkMsg").textContent=errText(er)}};
/* other student's profile */
function openProfile(uid){if(uid==="__creator"){$("pfCard").className="pcard";$("pfCard").style.cssText="";$("pfCard").innerHTML=CREATOR_CARD();$("pfSheet").hidden=false;document.body.classList.add("dopen");$("pfClose").focus();return}
  if(uid===me.uid){openDrawer(null);return}const l=leaders[uid];if(!l)return;
  const nk=nickOf(l),st=statusOf(l),rk=rankOf(uid),pts=lp(l),grp=groups[l.group]||"";
  $("pfCard").className=(wallOf(l)?"pcard hasw":"pcard")+(ncOf(l)?" nc-"+ncOf(l):"");$("pfCard").style.cssText=wallOf(l)?`--wall:url("${wallOf(l)}")`:"";
  $("pfCard").innerHTML=`<div class="pcTop">${avK({...l,frame:""},avHtml(l,l.name,uid,"xl"))}<div class="pcId"><div class="pname"><span class="fn">${esc(nk||l.name)}</span>${icoHtml(l)}</div>${nk?`<div class="pgrp">${esc(l.name)}</div>`:""}<div class="pgrp">${esc(grp?tr("grp")(grp):"")}</div></div></div>${st?`<p class="pstatus">${esc(st)}</p>`:""}
    <div class="pzp"><b>${pts}</b><span>ZetPoint</span></div><div class="pstats"><div><b>${l.correct||0}</b><span>${esc(tr("stCorrect"))}</span></div><div><b>${rk.pos}<small>/${rk.of}</small></b><span>${esc(tr("stRank"))}</span></div><div><b>🔥${fireOf(uid,l)}</b><span>${esc(tr("dDays"))}</span></div></div><div class="rx" id="rxBox" data-to="${esc(uid)}"></div><p class="rxmsg" id="rxMsg"></p>`;
  $("pfSheet").hidden=false;document.body.classList.add("dopen");$("pfClose").focus();loadRx(uid)}
/* reactions */
const RX=["🌬️","🔥","❤️"];
const rxCount=docs=>{const c={};RX.forEach(e=>c[e]=0);docs.forEach(x=>{if(x.e in c)c[x.e]++});return c};
async function rxFor(uid){const s=await getDocs(query(collection(db,"react"),where("to","==",uid)));return s.docs.map(d=>({id:d.id,...d.data()}))}
async function loadRx(uid){const box=$("rxBox");if(!box)return;box.innerHTML=RX.map(e=>`<button class="rxb" disabled><span>${e}</span><b>·</b></button>`).join("");
  let docs=[];try{docs=await rxFor(uid)}catch(e){}if($("rxBox")!==box||box.dataset.to!==uid)return;
  const c=rxCount(docs),mine=docs.find(x=>x.from===me.uid&&x.d===almDate());
  box.innerHTML=RX.map(e=>`<button class="rxb${mine&&mine.e===e?" on":""}" data-rx="${e}"${mine?" disabled":""}><span>${e}</span><b>${c[e]}</b></button>`).join("");
  $("rxMsg").textContent=mine?tr("rxDone"):tr("rxHint")}
$("pfCard").addEventListener("click",async e=>{const b=e.target.closest("[data-rx]");if(!b||b.disabled)return;const box=$("rxBox"),to=box.dataset.to;
  box.querySelectorAll("button").forEach(x=>x.disabled=true);
  try{await setDoc(doc(db,"react",me.uid+"__"+to+"__"+almDate()),{from:me.uid,to,e:b.dataset.rx,d:almDate(),t:serverTimestamp()});b.classList.add("on","pop")}catch(er){$("rxMsg").textContent=errText(er)}
  loadRx(to)});
async function loadMyRx(){const el=$("pRx");if(!el||!me)return;try{const c=rxCount(await rxFor(me.uid));el.innerHTML=RX.map(e=>`<span>${e} <b>${c[e]}</b></span>`).join("");el.hidden=false}catch(e){el.hidden=true}}
const closePf=()=>{$("pfSheet").hidden=true;if($("drawer").hidden)document.body.classList.remove("dopen")};
$("pfClose").onclick=closePf;$("pfBack").onclick=closePf;
$("lbList").addEventListener("click",e=>{const li=e.target.closest("[data-pf]");if(li)openProfile(li.dataset.pf)});
$("bankBox").addEventListener("click",e=>{if(e.target.closest("[data-pf]"))openProfile("__creator")});
$("lbList").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const li=e.target.closest("[data-pf]");if(li){e.preventDefault();openProfile(li.dataset.pf)}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePf()});
/* share card as image */
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function cardBlob(){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  try{await Promise.all(["800 120px Montserrat","700 60px Montserrat","600 40px Inter","italic 500 34px Inter"].map(f=>document.fonts.load(f)))}catch(e){}
  const F="Montserrat,Inter,sans-serif",ml=leaders[me.uid]||{},mc=myCorrect(),rk=myRank(),mt=profile.mt,zp=ptsOf(mc,ml.bonus,myDz(),myFm());
  // background
  let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0c2407");g.addColorStop(.55,"#1d4a0b");g.addColorStop(1,"#3d6d0c");x.fillStyle=g;x.fillRect(0,0,W,H);
  const glow=(X,Y,r,col)=>{const gg=x.createRadialGradient(X,Y,0,X,Y,r);gg.addColorStop(0,col);gg.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=gg;x.fillRect(0,0,W,H)};
  glow(W-80,80,620,"rgba(170,225,30,.45)");glow(60,H-60,520,"rgba(250,204,21,.18)");glow(W/2,390,330,"rgba(190,240,60,.22)");
  // math pattern
  x.save();x.fillStyle="rgba(255,255,255,.055)";x.textAlign="center";x.textBaseline="middle";const sy=["∑","π","√","∞","÷","×","Δ","∫","%","≈","x²","½"];
  for(let i=0;i<34;i++){const px=(i*263)%W,py=(i*397+120)%H,fs=40+(i*37)%70;x.font=`700 ${fs}px ${F}`;x.save();x.translate(px,py);x.rotate(((i*53)%60-30)*Math.PI/180);x.fillText(sy[i%sy.length],0,0);x.restore()}x.restore();
  // frame
  x.strokeStyle="rgba(250,204,21,.55)";x.lineWidth=3;rr(x,28,28,W-56,H-56,44);x.stroke();
  x.strokeStyle="rgba(255,255,255,.12)";x.lineWidth=1.5;rr(x,40,40,W-80,H-80,36);x.stroke();
  // header: logo + pill
  try{const lg=await loadImg("img/logo.png");const lh=62,lw=lg.width*lh/lg.height;x.fillStyle="#fff";rr(x,72,70,lw+40,lh+26,26);x.fill();x.drawImage(lg,92,83,lw,lh)}catch(e){}
  const pill=(t,X,Y,al)=>{x.font=`800 26px ${F}`;const tw=x.measureText(t).width+44;const X0=al==="r"?X-tw:X;x.fillStyle="rgba(255,255,255,.12)";rr(x,X0,Y,tw,52,26);x.fill();x.strokeStyle="rgba(250,204,21,.6)";x.lineWidth=2;x.stroke();x.fillStyle="#facc15";x.textAlign="center";x.textBaseline="middle";x.fillText(t,X0+tw/2,Y+27);return tw};
  pill("NIS PREP · ZETPOINT",W-72,84,"r");
  // avatar with gradient ring
  const cx=W/2,cy=330,R=135;
  x.save();x.shadowColor="rgba(190,240,60,.7)";x.shadowBlur=60;const rg=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);rg.addColorStop(0,"#d9f99d");rg.addColorStop(.5,"#facc15");rg.addColorStop(1,"#84cc16");
  x.fillStyle=rg;x.beginPath();x.arc(cx,cy,R+18,0,7);x.fill();x.restore();
  x.fillStyle="#0c2407";x.beginPath();x.arc(cx,cy,R+7,0,7);x.fill();
  x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
  const okA=typeof ml.avatar==="string"&&ml.avatar.startsWith("data:image/");
  if(okA){try{const im=await loadImg(ml.avatar);x.drawImage(im,cx-R,cy-R,2*R,2*R)}catch(e){}}
  else{x.fillStyle=ml.color&&COLORS.includes(ml.color)?ml.color:hashColor(me.uid);x.fillRect(cx-R,cy-R,2*R,2*R);x.fillStyle="#fff";x.font=`800 110px ${F}`;x.textAlign="center";x.textBaseline="middle";x.fillText(initials(profile.name),cx,cy+6)}
  x.restore();
  if(iconOk(ml.icon)){const bx=cx+R*.78,by=cy+R*.72;
    if(TXB[ml.icon]){const t=ml.icon,cs=TXB[t];x.font=`900 italic ${t.length>4?40:52}px ${F}`;const tw=x.measureText(t).width+44,th=78;
      x.save();x.translate(bx,by);x.rotate(-.1);const gg=x.createLinearGradient(-tw/2,-th/2,tw/2,th/2);const st=t==="LEGEND"?cs:cs.slice(0,3);st.forEach((c,i)=>gg.addColorStop(i/(st.length-1),c));
      x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=16;x.fillStyle=gg;rr(x,-tw/2,-th/2,tw,th,22);x.fill();x.shadowBlur=0;x.lineWidth=6;x.strokeStyle=t==="VIP"?"#facc15":"#fff";x.stroke();
      x.textAlign="center";x.textBaseline="middle";x.lineWidth=7;x.strokeStyle=cs[3]||"#000";x.strokeText(t,0,4);x.fillStyle=t==="VIP"?"#facc15":"#fff";x.fillText(t,0,4);x.restore()}
    else{x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=16;x.fillStyle=premOf(ml.icon)?"#fde68a":"#fff";x.beginPath();x.arc(bx,by,56,0,7);x.fill();x.restore();x.font="66px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(ml.icon,bx,by+4)}}
  // name
  let y=570;x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle="#fff";
  const ttl=nickOf(ml)||profile.name;let fs=84;x.font=`800 ${fs}px ${F}`;while(x.measureText(ttl).width>W-180&&fs>40){fs-=4;x.font=`800 ${fs}px ${F}`}
  x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=18;x.fillText(ttl,cx,y);x.restore();
  y+=56;const gname=groups[profile.group]?tr("grp")(groups[profile.group]):"";if(gname){x.font=`600 32px ${F}`;const tw=x.measureText(gname).width+48;x.fillStyle="rgba(255,255,255,.12)";rr(x,cx-tw/2,y-38,tw,52,26);x.fill();x.fillStyle="rgba(255,255,255,.9)";x.fillText(gname,cx,y-2)}
  const st=statusOf(ml);if(st){y+=40;x.font=`italic 500 34px Inter,${F}`;let t="“"+st+"”";while(x.measureText(t).width>W-220&&t.length>4)t=t.slice(0,-2)+"…”";const tw=x.measureText(t).width+60;
    x.fillStyle="rgba(0,0,0,.22)";rr(x,cx-tw/2,y,tw,72,22);x.fill();x.fillStyle="#f7fee7";x.fillText(t,cx,y+48);y+=72}
  // stats tiles
  y+=40;const tiles=[[fmtN(zp),"ZetPoint",true],[String(mc),tr("stCorrect")],["#"+rk.pos,tr("stRank")+" · "+rk.pos+"/"+rk.of]];
  const gap=22,tw=(W-144-2*gap)/3,th=170;
  tiles.forEach(([v,l,hi],i)=>{const X=72+i*(tw+gap);x.save();x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=24;
    if(hi){const gg=x.createLinearGradient(X,y,X+tw,y+th);gg.addColorStop(0,"#fde047");gg.addColorStop(1,"#f59e0b");x.fillStyle=gg}else x.fillStyle="rgba(255,255,255,.13)";
    rr(x,X,y,tw,th,30);x.fill();x.restore();if(!hi){x.strokeStyle="rgba(255,255,255,.18)";x.lineWidth=2;rr(x,X,y,tw,th,30);x.stroke()}
    x.fillStyle=hi?"#3b2a00":"#fff";let f2=72;x.font=`800 ${f2}px ${F}`;while(x.measureText(v).width>tw-30&&f2>36){f2-=4;x.font=`800 ${f2}px ${F}`}x.fillText(v,X+tw/2,y+96);
    x.font=`700 24px ${F}`;x.fillStyle=hi?"rgba(59,42,0,.8)":"rgba(255,255,255,.8)";x.fillText(l,X+tw/2,y+138)});
  y+=th+34;
  // monthly test
  if(mtOk(mt)&&y<H-260){const hh=150,parts=mtParts(mt),t=mtTot(mt);x.save();x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=24;x.fillStyle="#fff";rr(x,72,y,W-144,hh,30);x.fill();x.restore();
    const p=t.s/t.m,rx=72+90,ry=y+hh/2;x.lineWidth=14;x.strokeStyle="#e5f2d0";x.beginPath();x.arc(rx,ry,48,0,7);x.stroke();x.strokeStyle="#4e840e";x.lineCap="round";x.beginPath();x.arc(rx,ry,48,-Math.PI/2,-Math.PI/2+p*2*Math.PI);x.stroke();x.lineCap="butt";
    x.fillStyle="#3b6609";x.font=`800 30px ${F}`;x.textAlign="center";x.textBaseline="middle";x.fillText(Math.round(p*100)+"%",rx,ry+2);x.textBaseline="alphabetic";
    x.textAlign="left";x.fillStyle="#10291b";x.font=`800 28px ${F}`;x.fillText(tr("mtTiny"),rx+78,y+64);x.fillStyle="#557063";x.font=`600 22px ${F}`;x.fillText(monthName(mt.d),rx+78,y+100);
    const cw=parts.length>1?210:260;parts.forEach((pp,i)=>{const X=W-100-(parts.length-1-i)*cw;x.textAlign="right";x.fillStyle="#3b6609";x.font=`800 ${parts.length>1?44:62}px ${F}`;x.fillText(pp.s+"/"+pp.m,X,y+84);x.fillStyle="#557063";x.font=`700 22px ${F}`;x.fillText(tr(pp.k==="math"?"mtMathS":"mtQuantS"),X,y+118)});
    y+=hh+30}
  // footer
  x.strokeStyle="rgba(255,255,255,.15)";x.lineWidth=2;x.beginPath();x.moveTo(72,H-118);x.lineTo(W-72,H-118);x.stroke();
  x.textAlign="left";x.fillStyle="rgba(255,255,255,.85)";x.font=`700 28px ${F}`;x.fillText("zerdelisemeynis.github.io",72,H-72);
  x.textAlign="right";x.fillStyle="#facc15";x.font=`800 28px ${F}`;x.fillText("ZERDELI SEMEY",W-72,H-72);
  return await new Promise(r=>c.toBlob(r,"image/png"));
}
$("pShare").onclick=async()=>{$("pShare").disabled=true;$("shMsg").textContent=tr("shMaking");
  try{const b=await cardBlob(),f=new File([b],"zerdeli-card.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Zerdeli Semey"});$("shMsg").textContent=""}catch(e){$("shMsg").textContent=""}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="zerdeli-card.png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$("shMsg").textContent=tr("shSaved")}
  }catch(er){$("shMsg").textContent=errText(er)}finally{$("pShare").disabled=false}};

/* ---------- teacher ---------- */
let T_grpOk=false,T_loadErr="",T_subs=[],T_stu={},T_grp={},T_grpA={},T_grpG={},T_stuA={},TG=+ls.get("zr_tg",6)||6,T_cfg={},T_ret={},T_keys={},ttab="res";
function tName(t){if(!t)return "";const c=(isTeacher?T_cfg:cfg)[t.id];return (c&&typeof c.name==="string"&&c.name.trim())||pick(t.title)}
function startTeacher(){
  show("vTeach");renderTeach();
  const on=(q,f)=>unsub.push(onSnapshot(q,f,er=>{T_loadErr=errText(er);$("tErr").textContent=T_loadErr}));
  on(collection(db,"subs"),s=>{T_subs=s.docs.map(d=>({id:d.id,...d.data()}));renderTeach()});
  on(collection(db,"students"),s=>{T_stuA={};s.docs.forEach(d=>T_stuA[d.id]=d.data());applyTG();renderTeach()});
  on(collection(db,"groups"),s=>{T_grpA={};T_grpG={};s.docs.forEach(d=>{T_grpA[d.id]=d.data().name;T_grpG[d.id]=d.data().grade;const gp=GPAUSE.find(p=>p.m(gNorm(d.data().name)));if(gp){const want=!gp.to;if((d.data().closed===true)!==want)updateDoc(doc(db,"groups",d.id),{closed:want}).catch(()=>{})}});applyTG();T_grpOk=true;renderTeach()});
  on(collection(db,"retakes"),s=>{T_ret={};s.docs.forEach(d=>T_ret[d.id]=d.data());renderTeach()});
  on(doc(db,"config","tests"),d=>{T_cfg=d.exists()?(d.data().t||{}):{};renderTeach()});
  on(collection(db,"hwfiles"),s=>{T_hwf=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(b.at)-ms(a.at));renderTeach()});
  on(collection(db,"leader"),s=>{T_lead={};s.docs.forEach(d=>T_lead[d.id]=d.data());T_ready.lead=true;renderTeach();queueSync()});
  on(collection(db,"subs"),()=>{T_ready.subs=true;queueSync()});
  on(collection(db,"students"),()=>{T_ready.stu=true;queueSync()});
  unsub.push(onSnapshot(collection(db,"msgs"),s=>{T_msgs=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(b.at)-ms(a.at));const n=T_msgs.filter(m=>ms(m.at)>ls.get("zr_msg_seen",0)).length;$("msgBadge").textContent=n?" ("+n+")":"";if(ttab==="msg")renderTeach()},()=>{}));
  unsub.push(onSnapshot(collection(db,"fans"),s=>{T_fans=s.docs.map(d=>d.data());T_ready.fans=true;queueSync();if(ttab==="farm")renderTeach()},()=>{T_ready.fans=true;queueSync()}));
  unsub.push(onSnapshot(collection(db,"farm"),s=>{T_farm={};s.docs.forEach(d=>T_farm[d.id]=d.data());if(ttab==="farm")renderTeach()},()=>{}));
  unsub.push(onSnapshot(collection(db,"drops"),s=>{T_drops={};s.docs.forEach(d=>T_drops[d.id]=d.data());T_ready.drops=true;queueSync();if(ttab==="drop")renderTDrop()},()=>{T_ready.drops=true;queueSync()}));
  unsub.push(onSnapshot(collection(db,"pay"),s=>{T_pay={};s.docs.forEach(d=>T_pay[d.id]=d.data());if(ttab==="pay")renderPay()},()=>{}));
  unsub.push(onSnapshot(collection(db,"duels"),s=>{T_duels=s.docs.map(d=>({id:d.id,...d.data()}));T_ready.duels=true;queueSync()},()=>{T_ready.duels=true;queueSync()}));
  unsub.push(onSnapshot(collection(db,"daily"),s=>{T_daily=s.docs.map(d=>({id:d.id,date:d.id.split("__")[0],...d.data()}));T_ready.daily=true;queueSync()},()=>{T_ready.daily=true;queueSync()}));
  loadTeacherKeys();
}
const gOf=gid=>+T_grpG[gid]||gradeOfName(T_grpA[gid]);
function applyTG(){T_grp=Object.fromEntries(Object.entries(T_grpA).filter(([id])=>gOf(id)===TG));T_stu=Object.fromEntries(Object.entries(T_stuA).filter(([u,s])=>!s.group||!T_grpA[s.group]||gOf(s.group)===TG));
  document.querySelectorAll("#tgSw [data-tgr]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.tgr===TG))}
document.querySelector("#tgSw").onclick=e=>{const b=e.target.closest("[data-tgr]");if(!b)return;TG=+b.dataset.tgr;ls.set("zr_tg",TG);applyTG();renderTeach()};
const T_ready={};let syncT=null,T_daily=[],T_fans=[],T_farm={},T_msgs=[];
function renderMsgs(){ls.set("zr_msg_seen",Date.now());$("msgBadge").textContent="";
  $("msgList").innerHTML=T_msgs.filter(m=>T_grp[m.group]||!T_grpA[m.group]).map(m=>`<li class="msg"><div class="mh"><b>${esc(m.name||"?")}</b> <span class="stat">${esc(T_grpA[m.group]||"")} · ${esc(dstr(m.at))}</span><button class="danger" data-mdel="${esc(m.id)}">${esc(tr("delB"))}</button></div><p>${esc(m.text||"")}</p></li>`).join("")||`<li class="stat">${esc(tr("noData"))}</li>`}
$("msgList").onclick=e=>{const b=e.target.closest("[data-mdel]");if(!b)return;dialog(tr("delB")+"?","",tr("delB"),async()=>{try{await deleteDoc(doc(db,"msgs",b.dataset.mdel))}catch(er){$("tErr").textContent=errText(er)}})};
function queueSync(){clearTimeout(syncT);syncT=setTimeout(syncLeaders,1500)}
async function syncLeaders(){
  if(!(T_ready.lead&&T_ready.subs&&T_ready.stu&&T_ready.keys&&T_ready.daily&&T_ready.fans&&T_ready.duels))return;await gradeDuels();
  if(!T_ready.drops)return;const stats={};
  for(const [uid,s] of Object.entries(T_stuA)){const best={};for(const x of T_subs){if(x.uid!==uid||!x.done)continue;const k=T_keys[x.tid];if(!k)continue;best[x.tid]=Math.max(best[x.tid]||0,grade(k.k,x.ans))}
    stats[uid]={correct:Object.values(best).reduce((a,b)=>a+b,0),fm:fmOf(uid),dd:T_daily.filter(x=>x.uid===uid)}}
  const DV=await dropsValidate(stats);T_DV=DV;if(ttab==="drop")renderTDrop();
  for(const [uid,s] of Object.entries(T_stuA)){
    const {correct,fm,dd}=stats[uid],l=T_lead[uid]||{},sk=dSkips(uid,DV[uid]);
    const dz=dzOf(dd,sk)+duelPts(T_duels,uid,dShields(uid,DV[uid]))+dPts(uid,DV),{st,sd,su}=fireCalc(dd,sk,s.group);
    const d0=typeof l.d0==="number"&&Date.now()>=D7END?l.d0:(correct||0)+(fm||0)+dd.filter(x=>x.ok===true).length;
    if(l.d0!==d0||l.name!==s.name||l.group!==s.group||l.correct!==correct||(l.dz||0)!==dz||(l.fm||0)!==fm||(l.st||0)!==st||(l.sd||"")!==sd||(l.su||0)!==su){try{await setDoc(doc(db,"leader",uid),{name:s.name,group:s.group,correct,dz,fm,st,sd,su,d0},{merge:true})}catch(er){}}
  }
}
function fmOf(uid){let n=0;for(const x of T_fans){if(x.uid!==uid||!x.q)continue;const k=T_keys[x.tid],i=+x.q.split("__")[1];if(k&&k.k&&eqAns(x.a,arr(k.k)[i]))n++}return n}
async function loadTeacherKeys(){try{const s=await getDocs(collection(db,"keys"));T_keys={};s.docs.forEach(d=>T_keys[d.id]=d.data());T_ready.keys=true;queueSync();renderTeach()}catch(er){$("tErr").textContent=errText(er)}}
document.querySelector("#tTabs").onclick=e=>{const b=e.target.closest("[data-tt]");if(!b)return;ttab=b.dataset.tt;renderTeach()};
const grpOpts=(sel,withAll)=>(withAll?`<option value="">${esc(tr("all"))}</option>`:"")+Object.entries(T_grp).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,n])=>`<option value="${esc(id)}"${id===sel?" selected":""}>${esc(n)}</option>`).join("");
const gradesOf=()=>[...new Set(Object.keys(T_grp).map(gOf))].sort();
const gradeOpts=()=>gradesOf().map(g=>`<option value="__g${g}">${esc(tr("gradeAll")(g))}</option>`).join("");
const inG=(gid,fg)=>!fg||gid===fg||(fg.startsWith("__g")&&gOf(gid)===+fg.slice(3));
const tstOpts=(sel,extra)=>(extra||"")+TESTS.map(t=>`<option value="${esc(t.id)}"${t.id===sel?" selected":""}>${esc(tName(t))}</option>`).join("");
function keepSel(id,html){const v=$(id).value;$(id).innerHTML=html;if([...$(id).options].some(o=>o.value===v))$(id).value=v}
function renderTeach(){
  if($("vTeach").hidden)return;
  {let b=$("gpBan");if(!b){b=document.createElement("div");b.id="gpBan";b.className="pzBan";$("tgSw").before(b)}
   const cl=Object.entries(T_grpA||{}).filter(([id,n])=>gPauseOf(id,n)&&!gPauseOf(id,n).to).map(([,n])=>n);
   b.hidden=false;b.textContent=cl.length?"🔒 Сайт жабық / закрыт: "+cl.join(", "):"⚠️ Группа 6/1 А-2 не найдена — сайт для неё НЕ закрыт";}
  document.querySelectorAll("#tTabs [data-tt]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tt===ttab));
  for(const k of ["res","hw","rank","stu","grp","tst","farm","msg","pay","drop"])$("tt"+k[0].toUpperCase()+k.slice(1)).hidden=k!==ttab;if(ttab==="pay")renderPay();if(ttab==="drop")renderTDrop();
  if(ttab==="res")renderResults();if(ttab==="hw")renderHwTeach();if(ttab==="rank")renderRank();if(ttab==="stu")renderStudents();if(ttab==="grp")renderGroups();if(ttab==="tst")renderTests();if(ttab==="farm")renderFarmTeach();if(ttab==="msg")renderMsgs();
}
const nameOf=s=>(T_stuA[s.uid]&&T_stuA[s.uid].name)||s.nm||"?";
const groupOf=s=>(T_stuA[s.uid]&&T_stuA[s.uid].group)||s.group||"";
function scoreOf(s){const k=T_keys[s.tid];return k?grade(k.k,s.ans):null}
function renderResults(){
  keepSel("fTest",tstOpts("",`<option value="">${esc(tr("all"))}</option>`));keepSel("fGroup",grpOpts("",true));
  const ft=$("fTest").value,fg=$("fGroup").value;
  const rows=T_subs.filter(s=>(!ft||s.tid===ft)&&(!fg||groupOf(s)===fg)&&(T_grp[groupOf(s)]||!T_grpA[groupOf(s)])).sort((a,b)=>ms(b.startedAt)-ms(a.startedAt));
  $("resStat").textContent=tr("total")(rows.length);
  $("resBody").innerHTML=rows.map(s=>{const t=T_by(s.tid),n=t?t.q.length:arr(s.ans).length,sc=scoreOf(s),p=sc==null?0:sc/n,col=p>=.8?"var(--ok)":p>=.5?"var(--co)":"var(--coral)";
    const secs=s.done?(ms(s.finishedAt)-ms(s.startedAt))/1000:0,rk=s.tid+"__"+s.uid,up=(T_ret[rk]&&T_ret[rk].upTo)||1;
    const flags=s.mode==="left"?`<span class="pill red">${esc(tr("leftM"))}${s.away?" · "+Math.round(s.away)+tr("secS"):""}</span>`:s.exits?`<span class="pill red">${esc(tr("exM")(s.exits))}${s.away?" · "+Math.round(s.away)+tr("secS"):""}</span>`:"";
    const blr=s.blurs?` <span class="pill am">${esc(tr("blurM")(s.blurs))}</span>`:"";
    const unc=s.unc&&s.unc.length?` <span class="pill am">? ${s.unc.map(x=>"№"+x).join(", ")}</span>`:"";
    const latest=!T_subs.some(o=>o.tid===s.tid&&o.uid===s.uid&&o.n>s.n);
    const rbtn=s.done&&latest?(up>=s.n+1?`<span class="pill gr">${esc(tr("retakeOn")(s.n+1))}</span>`:`<button class="link" data-rt="${esc(s.id)}">${esc(tr("retakeB"))}</button>`):"";
    return `<tr><td><b>${esc(nameOf(s))}</b><div class="stat">${esc(T_grpA[groupOf(s)]||"")}</div></td><td>${esc(t?tName(t):s.tid)}${s.n>1?` <span class="pill gr">${esc(tr("attemptN")(s.n))}</span>`:""}</td><td class="n">${s.done?(sc==null?"—":`<span class="pill" style="color:${col}">${sc}/${n}</span> ${Math.round(p*100)}%`):`<span class="pill am">${esc(tr("inProg"))}</span>`}</td><td class="n">${s.done?mmss(secs):""} ${flags}${blr}</td><td class="n">${esc(dstr(s.startedAt))}${unc}</td><td>${rbtn}<button class="danger" data-del="${esc(s.id)}">${esc(tr("delB"))}</button></td></tr>`}).join("")||`<tr><td colspan="6" class="stat">${esc(tr("noData"))}</td></tr>`;
  // analysis
  const by={};for(const s of rows){if(!s.done)continue;const k=T_keys[s.tid];if(!k)continue;const g=by[s.tid]||(by[s.tid]={n:0,w:{},u:{}});g.n++;
    arr(s.ans).forEach((a,i)=>{if(!eqAns(a,k.k[i])){const qn=(T_by(s.tid)?.q[i]?.n)||i+1;g.w[qn]=(g.w[qn]||0)+1}});(s.unc||[]).forEach(q=>g.u[q]=(g.u[q]||0)+1)}
  const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,10);
  const gs=Object.entries(by);
  $("analysis").innerHTML=!gs.length?`<p class="stat">${esc(tr("anNone"))}</p>`:gs.map(([tid,g])=>{const t=T_by(tid),w=top(g.w),u=top(g.u);
    return `<div><b>${esc(t?tName(t):tid)}</b> <span class="stat">· ${esc(tr("total")(g.n))}</span>${u.length?`<p class="stat">${esc(tr("anUnc"))}</p><div class="acts">${u.map(([q,c])=>`<span class="pill am">№${esc(q)} · ${esc(tr("stu")(c))}</span>`).join("")}</div>`:""}${w.length?`<p class="stat">${esc(tr("anWrong"))}</p><div class="acts">${w.map(([q,c])=>`<span class="pill gr">№${esc(q)} · ${esc(tr("stu")(c))}</span>`).join("")}</div>`:""}</div>`}).join("");
}
$("fTest").onchange=renderResults;$("fGroup").onchange=renderResults;
$("resBody").onclick=async e=>{const b=e.target.closest("button");if(!b)return;$("tErr").textContent="";
  try{
    if(b.dataset.rt){const s=T_subs.find(x=>x.id===b.dataset.rt);if(!s)return;b.disabled=true;await setDoc(doc(db,"retakes",s.tid+"__"+s.uid),{uid:s.uid,tid:s.tid,upTo:s.n+1})}
    if(b.dataset.del){const s=T_subs.find(x=>x.id===b.dataset.del);if(!s)return;dialog(tr("delB")+"?",`${nameOf(s)} · ${tName(T_by(s.tid))}`,tr("delB"),async()=>{try{await deleteDoc(doc(db,"subs",s.id))}catch(er){$("tErr").textContent=errText(er)}})}
  }catch(er){$("tErr").textContent=errText(er)}};
function zpData(fg){return Object.entries(T_stu).filter(([u,s])=>inG(s.group,fg)).map(([u,s])=>({nm:s.name,g:T_grp[s.group]||"",p:lp(T_lead[u]),f:fireOf(u,T_lead[u])})).sort((a,b)=>b.p-a.p||a.nm.localeCompare(b.nm))}
function rankData(){
  const ft=$("rTest").value,fg=$("rGroup").value,res={};
  for(const s of T_subs){if(!s.done||s.n!==1)continue;if(!inG(groupOf(s),fg))continue;if(ft&&s.tid!==ft)continue;const k=T_keys[s.tid];if(!k)continue;
    const r=res[s.uid]||(res[s.uid]={nm:nameOf(s),g:T_grp[groupOf(s)]||"",sum:0,cnt:0,sc:0,n:0});const sc=grade(k.k,s.ans);r.sum+=sc/k.k.length;r.cnt++;r.sc=sc;r.n=k.k.length}
  return Object.values(res).map(r=>({...r,p:r.cnt?r.sum/r.cnt:0})).sort((a,b)=>b.p-a.p||a.nm.localeCompare(b.nm));
}
function renderRank(){$("tBank").innerHTML=`<b>${fmtN(bankLeft(T_lead))}</b> <span>${esc(tr("bankLeftL"))}</span><p class="stat">${esc(tr("bankT"))}</p>`;
  keepSel("rTest",tstOpts("",`<option value="__zp">${esc(tr("zpRank"))}</option><option value="">${esc(tr("allTests"))}</option>`));keepSel("rGroup",grpOpts("",true)+gradeOpts());
  if($("rTest").value==="__zp"){const fg=$("rGroup").value,d=zpData(fg);$("rankList").innerHTML=d.length?d.map(r=>`<li><span><b>${esc(r.nm)}</b> <span class="stat">${esc(r.g)}</span></span>${fireHtml(r.f)}<span class="n"><b>${r.p} ZP</b></span></li>`).join(""):`<li class="stat">${esc(tr("noData"))}</li>`;return}
  const ft=$("rTest").value,d=rankData();
  $("rankList").innerHTML=d.length?d.map(r=>`<li><span><b>${esc(r.nm)}</b> <span class="stat">${esc(r.g)}</span></span><span class="n"><b>${ft?`${r.sc}/${r.n} · `:""}${Math.round(r.p*100)}%</b>${ft?"":` <span class="stat">(${r.cnt})</span>`}</span></li>`).join(""):`<li class="stat">${esc(tr("noData"))}</li>`;
}
$("rTest").onchange=renderRank;$("rGroup").onchange=renderRank;
$("copyRank").onclick=()=>{const ft=$("rTest").value;if(ft==="__zp"){copyText(zpData($("rGroup").value).map((r,i)=>`${i+1}. ${r.nm}${r.g?" ("+r.g+")":""} — ${r.p} ZetPoint`).join("\n"),$("copyRank"),"copyRank");return}const d=rankData();copyText(d.map((r,i)=>`${i+1}. ${r.nm}${r.g?" ("+r.g+")":""} — ${ft?r.sc+"/"+r.n+", ":""}${Math.round(r.p*100)}%`).join("\n"),$("copyRank"),"copyRank")};

function renderMt(){
  keepSel("mtGroup",grpOpts("",false));if(!$("mtMonth").value){const d=new Date();$("mtMonth").value=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")}
  const g=$("mtGroup").value,d=$("mtMonth").value,rows=Object.entries(T_stu).filter(([u,s])=>s.group===g).sort((a,b)=>(a[1].name||"").localeCompare(b[1].name||""));
  const keep={};document.querySelectorAll("#mtRows input").forEach(i=>keep[i.dataset.mt+"|"+i.dataset.k]=i.value);
  const val=(u,s,k)=>(u+"|"+k) in keep?keep[u+"|"+k]:(s.mt&&s.mt.d===d&&isN(s.mt[k])?s.mt[k]:"");
  $("mtRows").innerHTML=rows.length?`<div class="mtrow mthd"><span></span><em>${esc(tr("mtMathS"))}</em><em>${esc(tr("mtQuantS"))}</em></div>`+rows.map(([u,s])=>`<div class="mtrow"><span>${esc(s.name)}</span><input type="number" inputmode="numeric" min="0" max="1000" data-mt="${esc(u)}" data-k="s" value="${esc(val(u,s,"s"))}" aria-label="${esc(tr("mtMath"))}"><input type="number" inputmode="numeric" min="0" max="1000" data-mt="${esc(u)}" data-k="q" value="${esc(val(u,s,"q"))}" aria-label="${esc(tr("mtQuant"))}"></div>`).join(""):`<p class="stat">${esc(tr("noData"))}</p>`;
}
$("mtGroup").onchange=()=>{$("mtRows").innerHTML="";renderMt()};$("mtMonth").onchange=()=>{$("mtRows").innerHTML="";renderMt()};
$("mtForm").onsubmit=async e=>{e.preventDefault();const d=$("mtMonth").value,m=+$("mtMax").value,qm=+$("mtMaxQ").value;if(!/^\d{4}-\d{2}$/.test(d)||!(m>0)||!(qm>0))return;
  $("mtSave").disabled=true;$("mtMsg").textContent=tr("saving");let n=0;const by={};
  document.querySelectorAll("#mtRows input[data-mt]").forEach(i=>{if(i.value==="")return;(by[i.dataset.mt]=by[i.dataset.mt]||{})[i.dataset.k]=+i.value});
  try{for(const [u,v] of Object.entries(by)){const st=T_stu[u]||{},mt={d,m,qm};
      if(isN(v.s))mt.s=Math.max(0,Math.min(m,Math.round(v.s)));if(isN(v.q))mt.q=Math.max(0,Math.min(qm,Math.round(v.q)));
      const upd={mt};if(st.mt&&st.mt.d!==d)upd.mtPrev=st.mt;await updateDoc(doc(db,"students",u),upd);n++}
    $("mtMsg").textContent=tr("mtSaved")(n)}catch(er){$("mtMsg").textContent=errText(er)}finally{$("mtSave").disabled=false}};
let edU=null;
function openEd(u){edU=u;const s=T_stu[u]||{},l=T_lead[u]||{};$("edTitle").textContent=s.name||"";$("edName").value=s.name||"";$("edNick").value=l.nick||"";$("edStatus").value=l.status||"";
  $("edAv").innerHTML=avHtml(l,s.name,u,"big");$("edAvDel").hidden=!l.avatar;$("edIcDel").hidden=!l.icon;$("edIcCur").innerHTML=l.icon&&iconOk(l.icon)?badge(l.icon):"";$("edMsg").textContent="";for(const k of ["nc","ae"])$("edGift_"+k).innerHTML=SHOPS[k].list.map(([v])=>`<button type="button" class="frb shb" data-gk="${k}" data-gv="${v}" aria-pressed="${SHOPS[k].cur(l)===v}">${SHOPS[k].smp(v)}</button>`).join("");$("edGiftFr").innerHTML=FRAMES.map(([f])=>`<button type="button" class="frb" data-gfr="${f}" aria-pressed="${frOf(l)===f}"><span class="frs hasfr fr-${f}"><i class="frm"></i>${FRD}<b>${esc(tr("fr_"+f))}</b></span></button>`).join("");$("edGift").innerHTML=PREM.map(([i])=>`<button type="button" class="prem${TXB[i]?" lim":""}${EMB[i]?" p"+EMB[i]:""}" data-gift="${i}" aria-pressed="${al(l.icon||"")===i}">${badge(i)}</button>`).join("");$("edSheet").hidden=false}
$("edGift").onclick=async e=>{const b=e.target.closest("[data-gift]");if(!b||!edU)return;const i=b.dataset.gift;const g=[...new Set([...((T_lead[edU]||{}).gifts||[]),i])];await edSet({icon:i,gifts:g},tr("edGiftOk"));if(T_lead[edU])Object.assign(T_lead[edU],{icon:i,gifts:g});$("edIcDel").hidden=false;$("edIcCur").innerHTML=badge(i);$("edGift").querySelectorAll("[data-gift]").forEach(x=>x.setAttribute("aria-pressed",x===b))};
for(const k of ["nc","ae"])$("edGift_"+k).onclick=async e=>{const b=e.target.closest("[data-gv]");if(!b||!edU)return;const v=b.dataset.gv,g=[...new Set([...((T_lead[edU]||{}).gifts||[]),k+":"+v])];await edSet({[k]:v,gifts:g},tr("edGiftOk"));if(T_lead[edU])Object.assign(T_lead[edU],{[k]:v,gifts:g});$("edGift_"+k).querySelectorAll("[data-gv]").forEach(x=>x.setAttribute("aria-pressed",x===b))};
$("edGiftFr").onclick=async e=>{const b=e.target.closest("[data-gfr]");if(!b||!edU)return;const f=b.dataset.gfr,g=[...new Set([...((T_lead[edU]||{}).gifts||[]),"fr:"+f])];await edSet({frame:f,gifts:g},tr("edGiftOk"));if(T_lead[edU])Object.assign(T_lead[edU],{frame:f,gifts:g});$("edGiftFr").querySelectorAll("[data-gfr]").forEach(x=>x.setAttribute("aria-pressed",x===b))};
const closeEd=()=>{$("edSheet").hidden=true;edU=null};
$("edClose").onclick=closeEd;$("edBack").onclick=closeEd;
const edSet=async(data,msg)=>{$("edMsg").textContent=tr("saving");try{await setDoc(doc(db,"leader",edU),data,{merge:true});$("edMsg").textContent=msg||tr("avSaved")}catch(er){$("edMsg").textContent=errText(er)}};
$("edAvDel").onclick=async()=>{await edSet({avatar:""});$("edAvDel").hidden=true;$("edAv").innerHTML=avHtml({...(T_lead[edU]||{}),avatar:""},(T_stu[edU]||{}).name,edU,"big")};
$("edIcDel").onclick=async()=>{await edSet({icon:""});$("edIcDel").hidden=true;$("edIcCur").innerHTML=""};
$("edForm").onsubmit=async e=>{e.preventDefault();const u=edU;if(!u)return;const name=$("edName").value.trim().replace(/\s+/g," "),nick=$("edNick").value.trim().replace(/^@/,""),st=$("edStatus").value.replace(/\s+/g," ").trim().slice(0,60);
  if(name.length<2){$("edMsg").textContent=tr("edNameBad");return}
  if(nick&&!NICK_RE.test(nick)){$("edMsg").textContent=tr("nickBadF");return}
  $("edMsg").textContent=tr("saving");
  try{if(name!==(T_stu[u]||{}).name)await updateDoc(doc(db,"students",u),{name});
    await setDoc(doc(db,"leader",u),{name,nick,status:st},{merge:true});$("edMsg").textContent=tr("avSaved");$("edTitle").textContent=name}catch(er){$("edMsg").textContent=errText(er)}};
function renderStudents(){
  renderMt();
  keepSel("sGroup",grpOpts("",false));keepSel("sFilter",grpOpts("",true));keepSel("mvTo",Object.entries(T_grpA).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,n])=>`<option value="${esc(id)}">${esc(n)}</option>`).join(""));
  $("stuAdd").disabled=!Object.keys(T_grp).length;if(!Object.keys(T_grp).length)$("tErr").textContent=T_loadErr||(T_grpOk?tr("noGroups"):"…");else if([tr("noGroups"),"…"].includes($("tErr").textContent))$("tErr").textContent="";
  {const all=Object.values(T_stu),by={};all.forEach(x=>by[x.group]=(by[x.group]||0)+1);const fgv=$("sFilter").value;
   $("stuCount").innerHTML=`<b>${esc(tr("stuTotal")(fgv?(by[fgv]||0):all.length))}</b>`+(fgv?"":`<div class="gcount">${Object.entries(by).sort((a,b)=>String(T_grp[a[0]]||"").localeCompare(String(T_grp[b[0]]||""))).map(([g,n])=>`<span>${esc(T_grp[g]||"?")}: <b>${n}</b></span>`).join("")}</div>`)}
  const fg=$("sFilter").value,rows=Object.entries(T_stu).filter(([u,s])=>!fg||s.group===fg).sort((a,b)=>(a[1].name||"").localeCompare(b[1].name||""));
  $("stuBody").innerHTML=rows.map(([u,s])=>`<tr><td><label class="acts"><input type="checkbox" data-sel="${esc(u)}" style="width:20px;height:20px;accent-color:var(--co)"> <b>${esc(s.name)}</b></label>${(T_lead[u]||{}).nick||(T_lead[u]||{}).status?`<div class="nick">${T_lead[u].nick?"@"+esc(T_lead[u].nick):""}${T_lead[u].status?` «${esc(T_lead[u].status)}»`:""} <button class="link" data-nkclr="${esc(u)}">${esc(tr("nickClr"))}</button></div>`:""}</td><td><select class="ci" data-mv="${esc(u)}">${grpOpts(s.group,false)}</select></td><td>${esc(s.login)}</td><td>${esc(s.pw||"")}</td><td><div class="zpbtns"><b>${lp(T_lead[u])}</b><button class="ghost" data-zp="${esc(u)}" data-n="1">+1</button><button class="ghost" data-zp="${esc(u)}" data-n="3">+3</button><button class="ghost" data-zp="${esc(u)}" data-n="-1">−1</button><button class="ghost${((T_lead[u]||{}).grants||[]).length?" on":""}" data-tester="${esc(u)}" title="${esc(tr("testerB"))}">🧪</button></div></td><td><button class="link" data-cp="${esc(u)}">${esc(tr("copy"))}</button><button class="link" data-sh="${esc(u)}">📤 ${esc(tr("shareB"))}</button><button class="link" data-ed="${esc(u)}">${esc(tr("editB"))}</button><button class="danger" data-rm="${esc(u)}">${esc(tr("delB"))}</button></td></tr>`).join("")||`<tr><td colspan="6" class="stat">${esc(tr("noData"))}</td></tr>`;
}
$("sFilter").onchange=renderStudents;
function stuRows(){const fg=$("sFilter").value;return Object.values(T_stu).filter(s=>!fg||s.group===fg).sort((a,b)=>String(T_grp[a.group]||"").localeCompare(String(T_grp[b.group]||""))||(a.name||"").localeCompare(b.name||""))}
$("stuCopyAll").onclick=()=>{const r=stuRows();if(!r.length)return;const fg=$("sFilter").value;let last=null,out=[];
  for(const s of r){if(!fg&&s.group!==last){out.push("— "+(T_grp[s.group]||"?")+" —");last=s.group}out.push(tr("stuMsg")(s.name,s.login,s.pw||""))}
  copyText(out.join("\n\n"),$("stuCopyAll"),"stuCopyAll")};
function stuAllText(){const r=stuRows();if(!r.length)return"";const fg=$("sFilter").value;let last=null,out=[];
  for(const s of r){if(!fg&&s.group!==last){out.push("— "+(T_grp[s.group]||"?")+" —");last=s.group}out.push(tr("stuMsg")(s.name,s.login,s.pw||""))}return out.join("\n\n")}
$("stuShareAll").onclick=()=>{const t=stuAllText();if(t)shareText(t)};
$("stuCopyShort").onclick=()=>{const r=stuRows();if(!r.length)return;const fg=$("sFilter").value;let last=null,out=["zerdelisemeynis.github.io"];
  for(const s of r){if(!fg&&s.group!==last){out.push("","— "+(T_grp[s.group]||"?")+" —");last=s.group}out.push(`${s.name} — ${s.login} / ${s.pw||""}`)}
  copyText(out.join("\n"),$("stuCopyShort"),"stuCopyShort")};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-nkclr]");if(!b||!isTeacher)return;try{await setDoc(doc(db,"leader",b.dataset.nkclr),{nick:"",status:""},{merge:true})}catch(er){$("tErr").textContent=errText(er)}});
$("sName").addEventListener("input",()=>{if($("sLogin").dataset.touched)return;$("sLogin").value=translit($("sName").value)});
$("sLogin").addEventListener("input",()=>{$("sLogin").dataset.touched="1"});
function translit(s){const m={а:"a",ә:"a",б:"b",в:"v",г:"g",ғ:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"i",і:"i",к:"k",қ:"q",л:"l",м:"m",н:"n",ң:"n",о:"o",ө:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ұ:"u",ү:"u",ф:"f",х:"h",һ:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya"};
  const w=s.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!w.length)return"";const r=x=>[...x].map(c=>m[c]??c).join("").replace(/[^a-z0-9]/g,"");
  return (r(w[0])+(w[1]?"."+r(w[1]).slice(0,1):"")+String(Math.floor(10+Math.random()*90))).slice(0,30)}
const newPw=()=>String(Math.floor(100000+Math.random()*900000));
$("sPass").value=newPw();
$("stuForm").onsubmit=async e=>{
  e.preventDefault();$("tErr").textContent="";
  const name=$("sName").value.trim(),login=$("sLogin").value.trim().toLowerCase(),pw=$("sPass").value.trim(),group=$("sGroup").value;
  if(!/^[a-z0-9._-]{3,30}$/.test(login)||login===TEACHER){$("tErr").textContent=tr("badLoginF");return}
  $("stuAdd").disabled=true;
  const sec=initializeApp(firebaseConfig,"sec"+Date.now());
  try{
    const cred=await createUserWithEmailAndPassword(getAuth(sec),emailOf(login),pw);
    await setDoc(doc(db,"students",cred.user.uid),{name,login,group,pw});
    await signOut(getAuth(sec)).catch(()=>{});
    $("stuOut").textContent=tr("stuMsg")(name,login,pw);$("stuOut").hidden=false;$("stuCopy").hidden=false;
    $("sName").value="";$("sLogin").value="";delete $("sLogin").dataset.touched;$("sPass").value=newPw();$("sName").focus();
  }catch(er){$("tErr").textContent=/email-already-in-use/.test(er.code||"")?tr("loginTaken"):errText(er)}
  finally{deleteApp(sec).catch(()=>{});$("stuAdd").disabled=false}
};
function parseBulk(txt){const out=[];let cur="";
  for(let line of txt.split(/\r?\n/)){line=line.replace(/^\s*\d+[.)]\s*/,"").trim();if(!line)continue;
    const m=line.match(/^(.+?)\s*[;\t|—–]\s*(.+)$/)||line.match(/^(.+?)\s+-\s+(.+)$/);
    if(/:$/.test(line)){cur=line.slice(0,-1).trim();continue}
    if(m)out.push({name:m[1].trim(),group:m[2].trim()});else if(cur)out.push({name:line,group:cur});else out.push({name:line,group:""})}
  return out}
let bulkRes=[];
$("bulkForm").onsubmit=async e=>{e.preventDefault();$("tErr").textContent="";const list=parseBulk($("bulkIn").value).filter(x=>x.name.length>1);
  if(!list.length){$("bulkMsg").textContent=tr("bulkEmpty");return}
  if(list.some(x=>!x.group)){$("bulkMsg").textContent=tr("bulkNoGrp");return}
  $("bulkGo").disabled=true;bulkRes=[];const gid={};for(const [id,n] of Object.entries(T_grpA))gid[String(n).trim().toLowerCase()]=id;
  const used=new Set(Object.values(T_stuA).map(s=>s.login));let done=0,skip=0,fail=0;
  try{for(const x of list){
    const gk=x.group.toLowerCase();if(!gid[gk]){const id="g"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const gr=/\d/.test(x.group)?gradeOfName(x.group):TG;await setDoc(doc(db,"groups",id),{name:x.group,grade:gr});gid[gk]=id;T_grpA[id]=x.group;T_grpG[id]=gr;if(gr===TG)T_grp[id]=x.group}
    const g=gid[gk];if(Object.values(T_stuA).some(s=>s.group===g&&String(s.name).trim().toLowerCase()===x.name.toLowerCase())){skip++;continue}
    let ok=false;for(let tries=0;tries<4&&!ok;tries++){let login=translit(x.name)||("st"+Math.floor(1000+Math.random()*9000));if(used.has(login))continue;const pw=newPw();
      const sec=initializeApp(firebaseConfig,"sec"+Date.now()+tries);
      try{const cred=await createUserWithEmailAndPassword(getAuth(sec),emailOf(login),pw);await setDoc(doc(db,"students",cred.user.uid),{name:x.name,login,group:g,pw});await signOut(getAuth(sec)).catch(()=>{});
        used.add(login);bulkRes.push({...x,login,pw});ok=true;done++}
      catch(er){if(!/email-already-in-use/.test(er.code||"")){$("tErr").textContent=x.name+": "+errText(er);break}used.add(login)}
      finally{deleteApp(sec).catch(()=>{})}}
    if(!ok)fail++;
    $("bulkMsg").textContent=tr("bulkProg")(done,list.length)}
  }catch(er){$("tErr").textContent=errText(er)}
  finally{$("bulkGo").disabled=false;$("bulkMsg").textContent=tr("bulkDone")(done,skip,fail);
    $("bulkBody").innerHTML=bulkRes.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.group)}</td><td>${esc(r.login)}</td><td>${esc(r.pw)}</td></tr>`).join("");$("bulkOut").hidden=!bulkRes.length;if(done&&!fail)$("bulkIn").value=""}};
$("bulkCopy").onclick=()=>copyText(bulkRes.map(r=>`${r.name} (${r.group}) — ${tr("login")}: ${r.login} · ${tr("pass")}: ${r.pw}`).join("\n"),$("bulkCopy"),"bulkCopy");
$("stuCopy").onclick=()=>copyText($("stuOut").textContent,$("stuCopy"),"copy");
$("stuBody").onchange=async e=>{const s=e.target.closest("[data-mv]");if(!s)return;try{await updateDoc(doc(db,"students",s.dataset.mv),{group:s.value})}catch(er){$("tErr").textContent=errText(er)}};
$("stuBody").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.tester){const l=T_lead[b.dataset.tester]||{},on=(l.grants||[]).length>0,upd={grants:on?[]:SPEC};if(on&&SPEC.includes(l.icon))upd.icon="";setDoc(doc(db,"leader",b.dataset.tester),upd,{merge:true}).catch(er=>{$("tErr").textContent=errText(er)});return}
  if(b.dataset.zp){setDoc(doc(db,"leader",b.dataset.zp),{bonus:increment(+b.dataset.n)},{merge:true}).catch(er=>{$("tErr").textContent=errText(er)});return}
  if(b.dataset.ed){openEd(b.dataset.ed);return}
  if(b.dataset.cp){const s=T_stu[b.dataset.cp];copyText(tr("stuMsg")(s.name,s.login,s.pw||""),b,"copy")}
  if(b.dataset.sh){const s=T_stu[b.dataset.sh];shareText(tr("stuMsg")(s.name,s.login,s.pw||""))}
  if(b.dataset.rm){const s=T_stu[b.dataset.rm];dialog(tr("delStuSure"),s.name,tr("delB"),async()=>{try{await deleteDoc(doc(db,"students",b.dataset.rm));await deleteDoc(doc(db,"leader",b.dataset.rm)).catch(()=>{})}catch(er){$("tErr").textContent=errText(er)}})}};

/* ---------- homework files: teacher ---------- */
const todayStr=()=>{const d=new Date();return String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+"."+String(d.getFullYear()).slice(2)};
function renderHwTeach(){
  if(!$("hwDate").value)$("hwDate").value=todayStr();
  const sel=new Set([...document.querySelectorAll("#hwGroups input:checked")].map(x=>x.value));
  $("hwGroups").innerHTML=Object.entries(T_grp).sort((a,b)=>a[1].localeCompare(b[1])).map(([g,n])=>`<label><input type="checkbox" value="${esc(g)}"${sel.has(g)?" checked":""}> ${esc(n)}</label>`).join("")||`<span class="stat">${esc(tr("noGroups"))}</span>`;
  $("hwFiles").innerHTML=T_hwf.filter(x=>!(x.groups||[]).length||(x.groups||[]).some(g=>T_grp[g]||!T_grpA[g])).map(x=>`<li><span><b>${esc(x.date||"")}</b> · ${esc(x.title||"")}<br><span class="stat">${esc((x.groups||[]).map(g=>T_grpA[g]||"?").join(", "))}</span></span><span class="acts"><button class="link" data-hwopen="${esc(x.id)}">${esc(tr("hwOpenB"))}</button><button class="danger" data-hwdel="${esc(x.id)}">${esc(tr("delB"))}</button></span></li>`).join("")||`<li class="stat">${esc(tr("noHw"))}</li>`;
}
$("hwForm").onsubmit=async e=>{
  e.preventDefault();$("tErr").textContent="";
  const f=$("hwFileIn").files[0],groups=[...document.querySelectorAll("#hwGroups input:checked")].map(x=>x.value);
  if(!groups.length){$("hwUpMsg").textContent=tr("hwNeedG");return}
  if(!f)return;$("hwUp").disabled=true;$("hwUpMsg").textContent=tr("loading");
  try{
    let data,mime;
    if(/^image\//.test(f.type)){data=await compress(f);mime="image/jpeg"}
    else{if(f.size>720000)throw new Error(tr("fileBig"));data=await readDataURL(f);mime="application/pdf"}
    const id="h"+Date.now().toString(36);
    await setDoc(doc(db,"hwdata",id),{data,mime});
    await setDoc(doc(db,"hwfiles",id),{title:$("hwTitle").value.trim(),date:$("hwDate").value.trim(),groups,mime,at:serverTimestamp()});
    $("hwUpMsg").textContent=tr("uploaded");$("hwTitle").value="";$("hwFileIn").value="";$("hwDate").value=todayStr();
  }catch(er){$("hwUpMsg").textContent=er.message&&!er.code?er.message:errText(er)}
  $("hwUp").disabled=false;
};
$("hwFiles").onclick=e=>{const o=e.target.closest("[data-hwopen]");if(o){openHwFile(o.dataset.hwopen,o);return}
  const d=e.target.closest("[data-hwdel]");if(!d)return;const x=T_hwf.find(y=>y.id===d.dataset.hwdel);
  dialog(tr("hwDelSure"),x?`${x.date} · ${x.title}`:"",tr("delB"),async()=>{try{await deleteDoc(doc(db,"hwfiles",x.id));await deleteDoc(doc(db,"hwdata",x.id)).catch(()=>{})}catch(er){$("tErr").textContent=errText(er)}})};
$("mvGo").onclick=async()=>{const to=$("mvTo").value,sel=[...document.querySelectorAll("[data-sel]:checked")].map(x=>x.dataset.sel);if(!sel.length){$("tErr").textContent=tr("selNone");return}
  $("mvGo").disabled=true;try{for(const u of sel)await updateDoc(doc(db,"students",u),{group:to});$("tErr").textContent="";$("tErr").className="err okmsg";$("tErr").textContent=tr("moved")(sel.length);setTimeout(()=>{$("tErr").className="err";$("tErr").textContent=""},3000)}catch(er){$("tErr").textContent=errText(er)}$("mvGo").disabled=false};

function renderGroups(){
  const cnt={};Object.values(T_stu).forEach(s=>cnt[s.group]=(cnt[s.group]||0)+1);
  $("grpList").innerHTML=Object.entries(T_grp).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,n])=>`<li><span><b>${esc(n)}</b> <span class="stat">${esc(tr("stuCount")(cnt[id]||0))}</span></span><button class="danger" data-gd="${esc(id)}">${esc(tr("delB"))}</button></li>`).join("")||`<li class="stat">${esc(tr("noData"))}</li>`;
}
$("grpForm").onsubmit=async e=>{e.preventDefault();const n=$("gName").value.trim();if(!n)return;
  const id="g"+Date.now().toString(36);try{await setDoc(doc(db,"groups",id),{name:n,grade:TG});$("gName").value=""}catch(er){$("tErr").textContent=errText(er)}};
$("waForm").onsubmit=async e=>{e.preventDefault();const w=$("waNum").value.replace(/\D/g,"");try{await setDoc(doc(db,"config","site"),{wa:w},{merge:true});$("waMsg").textContent=tr("waSaved");if(w){$("waBtn").href="https://wa.me/"+w;$("waBtn").hidden=false}else $("waBtn").hidden=true}catch(er){$("waMsg").textContent=errText(er)}};
$("grpList").onclick=e=>{const b=e.target.closest("[data-gd]");if(!b)return;dialog(tr("delGrpSure"),T_grp[b.dataset.gd],tr("delB"),async()=>{try{await deleteDoc(doc(db,"groups",b.dataset.gd))}catch(er){$("tErr").textContent=errText(er)}})};

function renderFarmTeach(){keepSel("fmGroup",grpOpts("",true)+gradeOpts());const fg=$("fmGroup").value,d=almDate();
  const st={};for(const x of T_fans){const o=st[x.uid]||(st[x.uid]={a:0,c:0,tot:0});const k=T_keys[x.tid],ok=!!(k&&k.k&&eqAns(x.a,arr(k.k)[+String(x.q).split("__")[1]]));if(ok)o.tot++;if(x.d===d){o.a++;if(ok)o.c++}}
  const rows=Object.entries(T_stu).filter(([u,s])=>inG(s.group,fg)).sort((a,b)=>(a[1].name||"").localeCompare(b[1].name||""));
  $("fmBody").innerHTML=rows.map(([u,s])=>{const o=st[u]||{a:0,c:0,tot:0},f=T_farm[u]||{},blk=f.blk===d,min=f.d===d?Math.round((f.sec||0)/60):0;
    return `<tr><td><b>${esc(s.name)}</b><div class="stat">${esc(T_grp[s.group]||"")}</div></td><td>${esc(tr("fmRow")(o.a,o.c,min))}</td><td class="n"><b>${o.tot}</b></td><td>${blk?`<span class="pill red">${esc(tr("fmBlk"))}</span> <button class="link" data-fmok="${esc(u)}">${esc(tr("fmAllow"))}</button>`:`<span class="pill gr">${esc(tr("fmOkS"))}</span>`}</td></tr>`}).join("")||`<tr><td colspan="4" class="stat">${esc(tr("noData"))}</td></tr>`}
$("fmGroup").onchange=renderFarmTeach;
$("fmBody").onclick=async e=>{const b=e.target.closest("[data-fmok]");if(!b)return;b.disabled=true;try{await setDoc(doc(db,"farm",b.dataset.fmok),{blk:""},{merge:true})}catch(er){$("tErr").textContent=errText(er)}};
let tOpen=new Set();
const tGrade=t=>t.grade||6;
function tsFill(){keepSel("tsGroup",`<option value="">${esc(tr("all"))}</option>`+Object.entries(T_grp).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,n])=>`<option value="${esc(id)}">${esc(n)}</option>`).join(""));
  const gr=[...new Set(TESTS.map(tGrade))].sort();keepSel("tsGr",`<option value="">${esc(tr("gradeS")(TG))}</option><option value="*">${esc(tr("tsAllGr"))}</option>`+gr.filter(g=>g!==TG).map(g=>`<option value="${g}">${esc(tr("gradeS")(g))}</option>`).join(""));
  keepSel("tsSec",`<option value="">${esc(tr("tsAllSec"))}</option>`+["math","quant","topic","extra"].map(k=>`<option value="${k}">${esc(tr("tsSecN")[k])}</option>`).join(""));
  keepSel("tsSt",`<option value="">${esc(tr("tsAllSt"))}</option><option value="on">${esc(tr("tsOn"))}</option><option value="off">${esc(tr("tsOff"))}</option>`)}
function tsList(){const q=$("tsQ").value.trim().toLowerCase(),sec=$("tsSec").value,gr=$("tsGr").value,st=$("tsSt").value,grp=$("tsGroup").value;
  return TESTS.filter(t=>t.sec!=="farm").filter(t=>{const c=T_cfg[t.id]||{};
    if(sec&&t.sec!==sec)return false;if(gr!=="*"&&tGrade(t)!==(gr?+gr:TG))return false;
    const on=!!c.active&&(!grp||(c.groups||[]).includes(grp));if(st==="on"&&!on)return false;if(st==="off"&&on)return false;
    if(q){const hay=[tName(t),t.title&&t.title.kz,t.title&&t.title.ru].join(" ").toLowerCase().replace(/ё/g,"е").replace(/й/g,"и").replace(/ә/g,"а");
      if(!q.replace(/ё/g,"е").replace(/й/g,"и").replace(/ә/g,"а").replace(/№/g," ").split(/\s+/).filter(Boolean).every(w=>/^\d+$/.test(w)?new RegExp("(^|\\D)"+w+"(\\D|$)").test(hay):hay.includes(w)))return false}
    return true})}
function renderTests(){tsFill();const list=tsList(),grp=$("tsGroup").value;
  $("tsCnt").textContent=tr("tsCnt")(list.length,TESTS.filter(t=>t.sec!=="farm").length);
  $("tsBulk").hidden=!grp;if(grp)$("tsBulkL").textContent=tr("tsBulkL")(T_grp[grp]||"",list.length);
  const gname=g=>T_grp[g]||"?";
  $("tstList").innerHTML=list.map(t=>{const c=T_cfg[t.id],k=T_keys[t.id],id=esc(t.id);
    if(!c||!k)return `<div class="trow off"><div class="thd"><span class="tnm2"><b>${esc(tName(t))}</b><span class="stat">${esc(tr("noKey"))}</span></span></div></div>`;
    const gs=c.groups||[],open=tOpen.has(t.id),on=!!c.active&&gs.length>0;
    const meta=`${esc(tr("tsSecN")[t.sec]||t.sec)} · ${t.q.length} ${esc(tr("qs"))} · ${c.min?c.min+" "+esc(tr("min")):esc(tr("noLimit"))}`;
    const gl=gs.length?(gs.length===Object.keys(T_grp).length?esc(tr("allGroups")):gs.map(g=>esc(gname(g))).sort().join(", ")):"—";
    return `<div class="trow${on?" on":""}${open?" open":""}" data-row="${id}"><div class="thd">
      <label class="sw" title="${esc(tr("active"))}"><input type="checkbox" data-act="${id}"${c.active?" checked":""}><i></i></label>
      <button class="tnm2" type="button" data-tog="${id}"><b>${esc(tName(t))}</b><span class="stat">${meta}</span><span class="stat tgl">${esc(tr("groupsFor"))}: ${gl}</span></button>
      <button class="tchev" type="button" data-tog="${id}" aria-label="⚙">${open?"▴":"⚙"}</button></div>
      ${open?`<div class="tbody">
      <div class="filters"><label class="f"><span>${esc(tr("tNameL"))}</span><input data-tn="${id}" maxlength="80" value="${esc(c.name||"")}" placeholder="${esc(pick(t.title))}"></label>
      <label class="f"><span>${esc(tr("tsMin"))}</span><input data-tmin="${id}" type="number" inputmode="numeric" min="0" max="300" value="${c.min||0}"></label></div>
      <p class="stat">${esc(tr("groupsFor"))}</p>
      <div class="chk">${Object.keys(T_grp).length?`<label class="all"><input type="checkbox" data-tga="${id}"${Object.keys(T_grp).every(g=>gs.includes(g))?" checked":""}> <b>${esc(tr("allGroups"))}</b></label>`:""}${Object.entries(T_grp).sort((a,b)=>a[1].localeCompare(b[1])).map(([g,n])=>`<label><input type="checkbox" data-tg="${id}" value="${esc(g)}"${gs.includes(g)?" checked":""}> ${esc(n)}</label>`).join("")||`<span class="stat">${esc(tr("noGroups"))}</span>`}</div>
      ${t.src?`<p class="stat">${esc(tr("src"))}: ${esc(t.src)}</p>`:""}
      ${k.fixes&&k.fixes.length?`<details><summary class="stat">${esc(tr("fixT"))} (${k.fixes.length})</summary><ul class="fixes">${k.fixes.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></details>`:""}</div>`:""}</div>`}).join("")||`<div class="empty">${esc(tr("noData"))}</div>`}
$("tsQ").addEventListener("input",renderTests);["tsSec","tsGr","tsSt","tsGroup"].forEach(x=>$(x).onchange=renderTests);
$("tstList").addEventListener("click",e=>{const b=e.target.closest("[data-tog]");if(!b)return;const id=b.dataset.tog;tOpen.has(id)?tOpen.delete(id):tOpen.add(id);renderTests()});
async function tsBulk(open){const grp=$("tsGroup").value;if(!grp)return;const list=tsList().filter(t=>T_cfg[t.id]&&T_keys[t.id]);if(!list.length)return;
  dialog(tr(open?"tsOpenB":"tsCloseB")+"?",tr("tsBulkL")(T_grp[grp]||"",list.length),tr(open?"tsOpenB":"tsCloseB"),async()=>{const t={};
    for(const x of list){const c=T_cfg[x.id]||{},gs=new Set(c.groups||[]);open?gs.add(grp):gs.delete(grp);t[x.id]={groups:[...gs],...(open?{active:true}:{})}}
    try{await setDoc(doc(db,"config","tests"),{t},{merge:true})}catch(er){$("tErr").textContent=errText(er)}})}
$("tsOpen").onclick=()=>tsBulk(true);$("tsClose").onclick=()=>tsBulk(false);
$("tstList").onchange=async e=>{const i=e.target;$("tErr").textContent="";
  try{
    if(i.dataset.fg){const tid=i.dataset.fg,fg=[...document.querySelectorAll(`[data-fg="${CSS.escape(tid)}"]:checked`)].map(x=>+x.value);
      const c=T_cfg[tid]||{};if(fg.length&&!c.fk){$("tErr").className="err okmsg";$("tErr").textContent=tr("fgWriting");await writeFkeys(tid);$("tErr").className="err";$("tErr").textContent=""}
      await setDoc(doc(db,"config","tests"),{t:{[tid]:{fg,...(fg.length?{fk:true}:{})}}},{merge:true});return}
    if(i.dataset.tmin){const v=Math.max(0,Math.min(300,parseInt(i.value)||0));i.value=v;await setDoc(doc(db,"config","tests"),{t:{[i.dataset.tmin]:{min:v,minEd:true}}},{merge:true});return}
    if(i.dataset.tn){const v=i.value.trim().slice(0,80);await setDoc(doc(db,"config","tests"),{t:{[i.dataset.tn]:{name:v}}},{merge:true});i.blur();return}
    if(i.dataset.act)await setDoc(doc(db,"config","tests"),{t:{[i.dataset.act]:{active:i.checked}}},{merge:true});
    if(i.dataset.tga){const tid=i.dataset.tga;document.querySelectorAll(`[data-tg="${CSS.escape(tid)}"]`).forEach(x=>x.checked=i.checked);const oth=((T_cfg[tid]||{}).groups||[]).filter(g=>!T_grp[g]);await setDoc(doc(db,"config","tests"),{t:{[tid]:{groups:i.checked?[...oth,...Object.keys(T_grp)]:oth}}},{merge:true});return}
    if(i.dataset.tg){const tid=i.dataset.tg,gs=[...document.querySelectorAll(`[data-tg="${CSS.escape(tid)}"]:checked`)].map(x=>x.value);const all=document.querySelector(`[data-tga="${CSS.escape(tid)}"]`);if(all)all.checked=gs.length===Object.keys(T_grp).length;const oth=((T_cfg[tid]||{}).groups||[]).filter(g=>!T_grp[g]);await setDoc(doc(db,"config","tests"),{t:{[tid]:{groups:[...oth,...gs]}}},{merge:true})}
  }catch(er){$("tErr").textContent=errText(er)}};
async function writeFkeys(tid){const k=T_keys[tid];if(!k||!k.k)return;const ks=arr(k.k),sol=k.sol||[];
  for(let a=0;a<ks.length;a+=400){const b=writeBatch(db);for(let i=a;i<Math.min(ks.length,a+400);i++)b.set(doc(db,"fkey",tid+"__"+i),{k:String(ks[i]),sol:sol[i]||null});await b.commit()}}
async function writeDsol(m){const e=Object.entries(m);for(let a=0;a<e.length;a+=400){const b=writeBatch(db);e.slice(a,a+400).forEach(([id,s])=>b.set(doc(db,"dsol",id),{s}));await b.commit()}}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function decryptKeys(pass){
  const enc=await (await fetch("data/keys.enc.json",{cache:"no-cache"})).json();
  const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
  const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(enc.salt),iterations:200000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);
  const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64(enc.iv)},key,b64(enc.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}
$("impGo").onclick=async()=>{
  $("impMsg").textContent=tr("loading");$("impGo").disabled=true;
  let data;try{data=await decryptKeys($("impKey").value.trim())}catch(e){$("impMsg").textContent=tr("impBad");$("impGo").disabled=false;return}
  try{
    const t={};let n=0;
    const refk=[];
    for(const [id,v] of Object.entries(data)){if(v.dsol){await writeDsol(v.dsol);continue}
      if(v.hwAns){await setDoc(doc(db,"keys",id),{hwAns:v.hwAns});n++;continue}
      const test=T_by(id);if(!test)continue;
      await setDoc(doc(db,"keys",id),{k:v.k,sol:v.sol||[],fixes:v.fixes||[]});if((T_cfg[id]||{}).fk)refk.push(id);
      if(test.sec==="farm"){t[id]={fg:[test.grade||5],fk:true,min:0};refk.push(id);n++;continue}
      const c=T_cfg[id]||{},fresh=!T_cfg[id]&&test.grade;t[id]={min:c.minEd?c.min:(test.min||0),active:fresh?true:(c.active??false),groups:fresh?Object.keys(T_grpA).filter(g=>gOf(g)===test.grade):(c.groups||[])};n++}
    await setDoc(doc(db,"config","tests"),{t},{merge:true});
    $("impMsg").textContent=tr("impOk")(n);$("impKey").value="";await loadTeacherKeys();for(const id of refk)await writeFkeys(id);
  }catch(er){$("impMsg").textContent=errText(er)}
  $("impGo").disabled=false;
};

applyLang();
getDoc(doc(db,"config","site")).then(d=>{const w=d.exists()&&String(d.data().wa||"").replace(/\D/g,"");if(w){$("waBtn").href="https://wa.me/"+w;$("waBtn").hidden=false;$("mWa").href="https://wa.me/"+w;$("mWa").hidden=false;if(profile&&!$("vHome").hidden)renderHome();$("waNum").value=w}}).catch(()=>{});

// night mode
(()=>{const b=document.getElementById("thmBtn");if(!b)return;const set=d=>{document.documentElement.dataset.theme=d?"dark":"";b.textContent=d?"☀️":"🌙"};
set(document.documentElement.dataset.theme==="dark");
b.onclick=()=>{const d=document.documentElement.dataset.theme!=="dark";set(d);try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}}})();

/* wallpaper */
const lagErr=(er,need)=>er&&er.code==="permission-denied"&&lp(leaders[me.uid]||{})<need?tr("ptsLag"):errText(er);
async function saveWall(v){$("wallMsg").textContent=tr("saving");try{await setDoc(doc(db,"leader",me.uid),{wall:v},{merge:true});$("wallMsg").textContent=tr("avSaved")}catch(er){$("wallMsg").textContent=lagErr(er,WALL_PRICE)}}
$("wallFile").onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
  try{const bmp=await createImageBitmap(f);const W=600,H=250,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
    const r=Math.max(W/bmp.width,H/bmp.height),sw=W/r,sh=H/r;x.drawImage(bmp,(bmp.width-sw)/2,(bmp.height-sh)/2,sw,sh,0,0,W,H);
    let u="";for(const q of [.72,.62,.52,.42,.34]){u=c.toDataURL("image/jpeg",q);if(u.length<48000)break}
    if(u.length>=48000){$("wallMsg").textContent=tr("wallBig");return}
    await saveWall(u)}catch(er){$("wallMsg").textContent=errText(er)}
  e.target.value=""};
$("wallRemove").onclick=()=>saveWall("");


/* ===================== ⚔️ DUEL (questions from the real test collections, graded by the teacher's sync) ===================== */
const DUEL_N=5,DUEL_Q=180,DUEL_MAX=DUEL_N*DUEL_Q+60,DUEL_PTS=3,DUEL_PAIR=3;
const dDay=ts=>almDate(ms(ts));
const duelPool=g=>{const out=[];for(const t of TESTS){if(t.sec==="farm"||isNum(t)||tGrade(t)!==g)continue;t.q.forEach((q,i)=>{if(isQ(t)||(Array.isArray(q.o)&&q.o.length>=2))out.push(t.id+"|"+i)})}return out};
const duelQOf=s=>{const[tid,i]=String(s).split("|"),t=T_by(tid);return t&&t.q[+i]?{t,q:t.q[+i],i:+i}:null};
function duelScore(list,ans){let n=0;(list||[]).forEach((s,j)=>{const[tid,i]=String(s).split("|"),k=T_keys[tid];if(k&&k.k&&!blank((ans||[])[j])&&eqAns(ans[j],arr(k.k)[+i]))n++});return n}
const duelPair=d=>[d.a,d.b].sort().join("~")+"@"+dDay(d.at);
function duelPts(list,uid,sh=[]){let si=0;const seen={},sorted=list.filter(d=>d.a===uid||d.b===uid).sort((x,y)=>ms(x.at)-ms(y.at)||String(x.id).localeCompare(String(y.id)));let s=0;
  for(const d of sorted){const k=duelPair(d);seen[k]=(seen[k]||0)+1;if(seen[k]>DUEL_PAIR)continue;const r=d.res;if(!r||!r.w||r.w===3)continue;if(r.w===(d.a===uid?1:2))s+=DUEL_PTS;else if(si<sh.length&&sh[si]<ms(d.at))si++;else s-=DUEL_PTS}return s}
/* teacher side: grade finished duels */
async function gradeDuels(){const now=Date.now();
  for(const d of T_duels){if(d.res||!Array.isArray(d.qs))continue;
    const aDone=!!d.aT1||now>ms(d.aT0)+DUEL_MAX*1e3+3e4,bStarted=!!d.bT0,bDone=!!d.bT1||(bStarted&&now>ms(d.bT0)+DUEL_MAX*1e3+3e4),bExp=!bStarted&&now>ms(d.at)+2*864e5;
    let res=null;
    if(bExp)res={w:0,sa:duelScore(d.qs,d.aA),sb:0,x:1,day:dDay(d.aT1||d.aT0)};
    else if(aDone&&bDone){const sa=duelScore(d.qs,d.aA),sb=duelScore(d.qs,d.bA);res={sa,sb,w:sa>sb?1:sb>sa?2:3,day:almDate(Math.max(ms(d.aT1||d.aT0),ms(d.bT1||d.bT0)))}}
    if(res){d.res=res;try{await setDoc(doc(db,"duels",d.id),{res},{merge:true})}catch(er){}}}}
let myDuels={},T_duels=[];
const myDuelPts=()=>me?duelPts(Object.values(myDuels),me.uid,dShields(me.uid,DR[me.uid])):0;
/* student side */
let gRaf=0;const gSoon=()=>{if(gRaf)return;gRaf=requestAnimationFrame(()=>{gRaf=0;if(tab==="games"&&!$("vHome").hidden&&!gPlay&&gView==="list")renderGames();gBadge()})};
function startGames(){const up=s=>{s.docs.forEach(d=>{const x=d.data({serverTimestamps:"estimate"});if(Array.isArray(x.qs))myDuels[d.id]={id:d.id,...x}});duelCleanup();gSoon()};
  unsub.push(onSnapshot(query(collection(db,"duels"),where("a","==",me.uid)),up,()=>{}));
  unsub.push(onSnapshot(query(collection(db,"duels"),where("b","==",me.uid)),up,()=>{}))}
/* a duel I started but did not finish (page closed / reloaded) is closed as "left" */
const dPend=new Set(),dCleaned=new Set();
function duelCleanup(){for(const d of Object.values(myDuels)){if(dPend.has(d.id)||(gPlay&&gPlay.d.id===d.id))continue;const k=d.a===me.uid?"a":d.b===me.uid?"b":"";if(!k||!d[k+"T0"]||d[k+"T1"]||dCleaned.has(d.id+k))continue;dCleaned.add(d.id+k);
  if(Date.now()<ms(d[k+"T0"])+DUEL_MAX*1e3){setDoc(doc(db,"duels",d.id),{[k+"A"]:["","","","",""],[k+"T1"]:serverTimestamp(),[k+"L"]:true},{merge:true}).catch(()=>{})}}}
function gBadge(){DBG.snap++;const n=Object.values(myDuels).filter(d=>d.b===me.uid&&!d.bT0&&!d.res&&Date.now()<ms(d.at)+2*864e5).length;const b=document.querySelector('#sTabs [data-tab="games"]');if(b&&b.dataset.n!==String(n||""))b.dataset.n=n||""}
let gPlay=null,duTick=null,gView="list";
function duelState(d){const k=d.a===me.uid?"a":"b",o=k==="a"?"b":"a",r=d.res;
  if(r){if(!r.w)return{cls:"",txt:tr("u_dExp")};const my=k==="a"?r.sa:r.sb,th=k==="a"?r.sb:r.sa,win=r.w===(k==="a"?1:2),draw=r.w===3;
    return{cls:win?"gr":draw?"am":"red",txt:win?"🏆 "+tr("u_dWin")+" +"+DUEL_PTS+" ZP":draw?"🤝 "+tr("u_dDraw"):"💸 "+tr("u_dLose")+" −"+DUEL_PTS+" ZP",score:my+":"+th}}
  if(!d[k+"T1"])return{cls:"am",txt:tr("u_dGoing")};
  if(!d[o+"T1"])return{cls:"am",txt:"⏳ "+tr("u_dWaitOp")};return{cls:"am",txt:"⏳ "+tr("u_dCheck")}}
function renderGames(){if(gPlay)return;gView="list";DBG.rg++;const el=$("sGames"),L=Object.values(myDuels).sort((a,b)=>ms(b.at)-ms(a.at)),now=Date.now();
  const inc=L.filter(d=>d.b===me.uid&&!d.bT0&&!d.res&&now<ms(d.at)+2*864e5),act=L.filter(d=>!d.res&&!inc.includes(d)&&!(d.b===me.uid&&!d.bT0)),fin=L.filter(d=>d.res).slice(0,20);
  const today=almDate(),earned=duelPts(L.filter(d=>d.res&&d.res.day===today),me.uid);
  const row=d=>{const st=duelState(d),op=d.a===me.uid?d.bn:d.an;return`<li><span><b>${esc(op||"?")}</b>${st.score?`<span class="dsc">${st.score}</span>`:""}</span><span class="pill ${st.cls}">${esc(st.txt)}</span></li>`};
  const html=`<section class="sheet dcard duelhero"><h2>⚔️ ${esc(tr("u_gDuel"))}</h2><p class="stat">${esc(tr("u_dP"))}</p><p class="stat"><b>${esc(tr("u_dToday")(earned))}</b></p><button class="btn" id="dNew">⚔️ ${esc(tr("u_dNew"))}</button></section>
   ${inc.length?`<section class="sheet dcard"><h3>🔥 ${esc(tr("u_dInc"))}</h3><ul class="dl">${inc.map(d=>`<li><span><b>${esc(d.an)}</b> <span class="stat">${esc(tr("u_dCalls"))}</span></span><button class="btn sm" data-dplay="${esc(d.id)}">${esc(tr("u_dAccept"))}</button></li>`).join("")}</ul></section>`:""}
   ${act.length?`<section class="sheet dcard"><h3>${esc(tr("u_dAct"))}</h3><ul class="dl">${act.map(row).join("")}</ul><p class="stat">${esc(tr("u_dCheckN"))}</p></section>`:""}
   ${fin.length?`<section class="sheet dcard"><h3>${esc(tr("u_dFin"))}</h3><ul class="dl">${fin.map(row).join("")}</ul></section>`:""}`;
  if(html===el._h&&$("dNew"))return;el._h=html;DBG.dom++;el.innerHTML=html;$("dNew").onclick=duelPickOpp}
function duelPickOpp(){gView="pick";$("sGames")._h="";const g=myGrade(),PPL=()=>Object.entries(leaders).filter(([u,l])=>u!==me.uid&&l&&l.name&&l.group&&(+GG[l.group]||gradeOfName(groups[l.group]))===g).sort((a,b)=>(a[1].group===profile.group?0:1)-(b[1].group===profile.group?0:1)||String(a[1].name).localeCompare(b[1].name));
  $("sGames").innerHTML=`<section class="sheet dcard"><h3>${esc(tr("u_dPick"))}</h3><input class="ci" id="dQ" placeholder="🔎 ${esc(tr("u_dSearch"))}"><ul class="dl dpick" id="dPL"></ul><button class="link" id="dBack">← ${esc(tr("u_back"))}</button></section>`;
  const draw=()=>{const q=$("dQ").value.trim().toLowerCase();$("dPL").innerHTML=PPL().filter(([u,l])=>!q||String(l.name).toLowerCase().includes(q)||String(l.nick||"").toLowerCase().includes(q)).slice(0,80).map(([u,l])=>`<li><span>${avHtml(l,l.name,u)}<b>${esc(l.name)}</b> <span class="stat">${esc(groups[l.group]||"")}</span></span><button class="btn sm" data-dvs="${esc(u)}">⚔️</button></li>`).join("")||`<li class="stat">${esc(tr("noData"))}</li>`};
  if(Object.keys(groups).length<2)loadAllGroups().then(draw);draw();$("dQ").oninput=draw;$("dBack").onclick=renderGames;
  $("dPL").onclick=e=>{const b=e.target.closest("[data-dvs]");if(!b)return;const u=b.dataset.dvs,td=almDate();
    if(Object.values(myDuels).filter(d=>((d.a===me.uid&&d.b===u)||(d.b===me.uid&&d.a===u))&&dDay(d.at)===td).length>=DUEL_PAIR){alert(tr("u_dPairMax"));return}
    duelRules(async()=>{const pool=duelPool(g);if(pool.length<DUEL_N)throw new Error(tr("noData"));
    const qs=[];while(qs.length<DUEL_N){const x=pool[Math.floor(Math.random()*pool.length)];if(!qs.includes(x))qs.push(x)}
    const id="d"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),d={a:me.uid,b:u,an:String(profile.name).slice(0,59),bn:String(leaders[u].name).slice(0,59),g,qs,at:serverTimestamp(),aT0:serverTimestamp()};
    dPend.add(id);await setDoc(doc(db,"duels",id),d);await duelPlay({id,...d,at:Date.now(),aT0:Date.now()},"a")})}}
const duelCanPlay=()=>{const ml=leaders[me.uid]||{};if(ptsOf(myCorrect(),ml.bonus,myDz(),myFm())<DUEL_PTS){alert(tr("u_dNeed"));return false}return true};
function duelRules(go){if(!duelCanPlay())return;gView="rules";$("sGames")._h="";$("sGames").innerHTML=`<section class="sheet dcard drules"><h2>⚔️ ${esc(tr("u_gDuel"))}</h2><ul>${tr("u_dRules").map(x=>`<li>${esc(x)}</li>`).join("")}</ul><button class="btn" id="dGo" type="button">${esc(tr("u_dStart"))}</button><p class="stat dmsg" id="dMsg" role="status"></p><button class="link" id="dBack2" type="button">← ${esc(tr("u_back"))}</button></section>`;
  $("dGo").onclick=async()=>{const b=$("dGo");if(b.disabled)return;b.disabled=true;$("dMsg").textContent="⏳ "+tr("saving");
    const to=setTimeout(()=>{if($("dMsg"))$("dMsg").textContent="⏳ "+tr("u_dSlow")},9000);
    try{await go()}catch(er){console.error(er);if($("dMsg"))$("dMsg").textContent="⚠️ "+(er&&er.code?errText(er):String(er&&er.message||er));if($("dGo"))$("dGo").disabled=false}finally{clearTimeout(to)}};$("dBack2").onclick=renderGames}
async function duelPlay(d,side){dPend.add(d.id);$("sGames")._h="";if(side==="b")await setDoc(doc(db,"duels",d.id),{bT0:serverTimestamp()},{merge:true});
  gPlay={d,side,i:0,ans:[],qs:d.qs.map(duelQOf),qT0:Date.now(),away:0,exits:0,hidAt:0};document.body.classList.add("duelon");
  clearInterval(duTick);duTick=setInterval(()=>{if(!gPlay)return;const left=DUEL_Q-Math.floor((Date.now()-gPlay.qT0)/1000),t=$("dClock");if(t){t.textContent=mmss(Math.max(0,left));t.parentNode.classList.toggle("hot",left<=30)}if(left<=0)duelAnswer("")},300);duelQView()}
function duelQView(){const p=gPlay,x=p.qs[p.i],op=p.side==="a"?p.d.bn:p.d.an;p.qT0=Date.now();
  if(!x){duelAnswer("");return}
  const{t,q}=x,txt=isQ(t)?pick(q.c):pick(q),opts=isQ(t)?tr("cmp"):q.o.map(pick);
  $("sGames").innerHTML=`<section class="sheet dcard dplay"><div class="dtop"><span>⚔️ <b>${esc(op)}</b></span><span class="dclock">⏱ <b id="dClock">${mmss(DUEL_Q)}</b></span></div>
   <div class="dprog">${p.qs.map((_,i)=>`<i class="${i<p.i?"done":i===p.i?"cur":""}"></i>`).join("")}</div><p class="dqn">${p.i+1} / ${DUEL_N}</p>
   ${txt?`<div class="dqt">${fmt(txt)}</div>`:""}${imgOk(q.img)?`<img class="qimg" src="${esc(q.img)}" alt="">`:""}
   ${isQ(t)?`<div class="ab"><div class="box"><small>${esc(tr("qa"))}</small>${fmt(pick(q.a))}</div><div class="box"><small>${esc(tr("qb"))}</small>${fmt(pick(q.b))}</div></div>`:""}
   <div class="dopts2">${opts.map((o,j)=>`<button class="opt" data-da="${L[j]}"><span class="bub">${L[j]}</span><span>${fmt(o)}</span></button>`).join("")}</div>
   <p class="stat dwarn">🚫 ${esc(tr("u_dNoExit"))}</p></section>`;
  document.querySelector(".dopts2").onclick=e=>{const b=e.target.closest("[data-da]");if(b)duelAnswer(b.dataset.da)}}
function duelAnswer(a){const p=gPlay;if(!p||p.fin)return;p.ans.push(a);p.i++;if(p.i>=DUEL_N)duelFinish(false);else duelQView()}
async function duelFinish(left){const p=gPlay;if(!p||p.fin)return;p.fin=true;clearInterval(duTick);document.body.classList.remove("duelon");while(p.ans.length<DUEL_N)p.ans.push("");const k=p.side;
  $("sGames").innerHTML=`<section class="sheet dcard"><p class="stat">${esc(tr("saving"))}</p></section>`;
  try{await setDoc(doc(db,"duels",p.d.id),{[k+"A"]:p.ans,[k+"T1"]:serverTimestamp(),...(left?{[k+"L"]:true}:{})},{merge:true})}catch(er){}
  const done=p.ans.filter(x=>x).length;gPlay=null;
  $("sGames").innerHTML=`<section class="sheet dcard dres"><div class="dbig">${left?"🚫":"✅"}</div><p><b>${esc(left?tr("u_dLeft"):tr("u_dDone")(done))}</b></p><p class="stat">${esc(tr(k==="a"?"u_dSentWait":"u_dCheckN"))}</p><button class="btn" id="dDone">OK</button></section>`;
  $("dDone").onclick=renderGames}
document.addEventListener("visibilitychange",()=>{const p=gPlay;if(!p||p.fin)return;
  if(document.hidden){p.hidAt=Date.now();p.exits++;if(p.exits>1)duelFinish(true)}
  else if(p.hidAt){const away=(Date.now()-p.hidAt)/1000;p.hidAt=0;if(away>GRACE)duelFinish(true);else{const w=document.querySelector(".dwarn");if(w){w.classList.add("flash");w.textContent="⚠️ "+tr("u_dWarn")}}}});
window.addEventListener("beforeunload",e=>{if(gPlay&&!gPlay.fin){e.preventDefault();e.returnValue=""}});
$("sGames").onclick=e=>{const p=e.target.closest("[data-dplay]");if(p){const d=myDuels[p.dataset.dplay];if(d)duelRules(()=>duelPlay(d,"b"))}};


/* ===================== 🎁 ZerDrop ===================== */
const DT=["Rare","Super Rare","Epic","Mythic","Legendary"],DTC=["#22c55e","#3b82f6","#a855f7","#ef4444","#f59e0b"];
const zh=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return h>>>0};
const EXCL=[["frame","holo"],["frame","void"],["nc","chrome"],["nc","plasma"],["ae","aurora"],["ae","crystal"]];
const SHOPI=()=>[...PREM.map(([v,p])=>["icon",v,p]),...FRAMES.map(([v,p])=>["frame",v,p]),...NCOL.map(([v,p])=>["nc",v,p]),...AEFS.map(([v,p])=>["ae",v,p])];
const dBand=(lo,hi,cats)=>SHOPI().filter(([c,v,p])=>p>=lo&&p<=hi&&(!cats||cats.includes(c)));
/* the reward of a drop is fixed by the student and the drop id: reloading cannot re-roll it, and the teacher's site can check it */
const DCUT=Date.UTC(2026,11,19,16,44);
const dOpTs=(uid,id)=>{const d=(typeof DR!=="undefined"&&DR[uid])||(typeof T_drops!=="undefined"&&T_drops[uid])||null;return d&&d.op?d.op[id]:undefined};
const DCUT3=Date.UTC(2026,11,19,17,12);
function dRew(uid,id){const t=dOpTs(uid,id),m=t&&ms(t);return m&&m<DCUT?dRew1(uid,id):dRew2(uid,id,m&&m<DCUT3?[5000,7800,9300,9800]:[5000,7800,9790,9990])}
const DSK=t=>Object.keys(DS3).filter(k=>DS3[k].t===t);
const SHOP2=()=>[...PREM.map(([v,p])=>["icon",v,p]),...FRAMES.map(([v,p])=>["frame",v,p])];
const dBand2=(lo,hi,cats)=>SHOP2().filter(([c,v,p])=>p>=lo&&p<=hi&&(!cats||cats.includes(c)));
/* v2 table (after the 3D sets): every tier can also give a set from the ZerDrop collection forever */
function dRew2(uid,id,T=[5000,7800,9790,9990]){const r1=zh(uid+"|"+id+"|r")%10000,r2=zh(uid+"|"+id+"|w")%100,r3=zh(uid+"|"+id+"|x");
  const t=r1<T[0]?0:r1<T[1]?1:r1<T[2]?2:r1<T[3]?3:4,pk=a=>a[r3%a.length],d12=1+((r3>>>8)%2);
  const it=(a,days)=>{const[c,v]=pk(a);return days?{k:"trial",cat:c,v,days}:{k:"perm",cat:c,v}};
  const set=(tt,ex)=>{const a=DSK(tt);return{k:"perm",cat:"frame",v:a[(r3>>>12)%a.length],col:1,ex}};
  if(t===0){if(r2<35)return{t,k:"zp",n:1};if(r2<60)return{t,k:"zp",n:2};if(r2<75)return{t,...it(dBand2(0,100),d12)};if(r2<85)return{t,k:"skip"};return{t,...set("r")}}
  if(t===1){if(r2<28)return{t,k:"zp",n:3};if(r2<48)return{t,k:"zp",n:5};if(r2<66)return{t,k:"shield"};if(r2<82)return{t,...it(dBand2(200,350),d12)};return{t,...set("s")}}
  if(t===2){if(r2<24)return{t,k:"zp",n:8};if(r2<44)return{t,k:"zp",n:10};if(r2<56)return{t,k:"gift",n:20};if(r2<68)return{t,...it(dBand2(0,1e9,["frame"]),7)};if(r2<80)return{t,...it(dBand2(100,200,["icon"]))};return{t,...set("e")}}
  if(t===3){if(r2<20)return{t,k:"zp",n:15};if(r2<38)return{t,k:"zp",n:20};if(r2<56)return{t,...it(dBand2(500,800,["frame","icon"]),7)};if(r2<68){const a=DSK("l");return{t,k:"trial",cat:"frame",v:a[(r3>>>12)%a.length],days:7,ex:1}}return{t,...set("m")}}
  if(r2<35)return{t,k:"zp",n:[30,40,50][r3%3]};return{t,...set("l",1)}}
function dRew1(uid,id){const r1=zh(uid+"|"+id+"|r")%10000,r2=zh(uid+"|"+id+"|w")%100,r3=zh(uid+"|"+id+"|x");
  const t=r1<5000?0:r1<7800?1:r1<9300?2:r1<9800?3:4,pick=a=>a[r3%a.length],d12=1+((r3>>>8)%2);
  const it=(a,days)=>{const[c,v]=pick(a);return days?{k:"trial",cat:c,v,days}:{k:"perm",cat:c,v}};
  if(t===0){if(r2<35)return{t,k:"zp",n:1};if(r2<60)return{t,k:"zp",n:2};if(r2<85)return{t,...it(dBand(0,100),d12)};return{t,k:"skip"}}
  if(t===1){if(r2<30)return{t,k:"zp",n:3};if(r2<50)return{t,k:"zp",n:5};if(r2<75)return{t,k:"shield"};return{t,...it(dBand(200,300),d12)}}
  if(t===2){if(r2<27)return{t,k:"zp",n:8};if(r2<50)return{t,k:"zp",n:10};if(r2<63)return{t,k:"gift",n:20};if(r2<85)return{t,...it(dBand(0,1e9,["ae","nc"]),7)};return{t,...it(dBand(100,200,["icon"]))}}
  if(t===3){if(r2<25)return{t,k:"zp",n:15};if(r2<45)return{t,k:"zp",n:20};if(r2<80)return{t,...it(dBand(500,700,["frame","icon"]),7)};const[c,v]=pick(EXCL);return{t,k:"trial",cat:c,v,days:7,ex:1}}
  if(r2<40)return{t,k:"zp",n:[30,40,50][r3%3]};const[c,v]=pick(EXCL);return{t,k:"perm",cat:c,v,ex:1}}
/* which drops a student has earned: every 20 correct answers (tests + ФармПоинт + daily task), every answered daily task, every counted duel win */
function duelWins(list,uid){const seen={},out=[];for(const d of list.filter(d=>d.a===uid||d.b===uid).sort((x,y)=>ms(x.at)-ms(y.at)||String(x.id).localeCompare(String(y.id)))){const k=duelPair(d);seen[k]=(seen[k]||0)+1;if(seen[k]>DUEL_PAIR)continue;const r=d.res;if(r&&r.w&&r.w!==3&&r.w===(d.a===uid?1:2))out.push(d)}return out}
/* restart (19.12.2026): everyone gets exactly 7 starter drops; everything opened before the restart is void.
   New drops count from 20.12 (00:00 Almaty). d0 = total correct answers at the start of 20.12 (the teacher's sync keeps it current until then). */
const D7END=Date.UTC(2026,11,19,19,0),D7=Date.UTC(2026,11,19,16,52),D7DAY="2026-12-19",D7N=7;
function dropEarned(uid,correct,fm,daily,duels,d0,op){const ids=[],dc=daily.filter(x=>x.ok===true).length,all=(correct||0)+(fm||0)+dc,tot=Date.now()<D7END?0:Math.max(0,all-(typeof d0==="number"?d0:all));
  for(let n=1;n<=Math.floor(tot/20);n++)ids.push("k"+n);
  for(const x of daily)if((x.ok!==undefined||x.a1!==undefined)&&x.date>D7DAY)ids.push("d"+x.date);
  for(const d of duelWins(duels,uid))if(ms(d.at)>=D7END)ids.push("w"+d.id);
  for(let i=1;i<=D7N;i++)ids.push("s"+i);return{ids,tot}}
function dGrants(uid,dd,now=Date.now()){const out=[];for(const[id,t]of Object.entries((dd&&dd.op)||{})){const r=dRew(uid,id);
  if(r.k==="trial"){const until=ms(t)+r.days*864e5;if(until>now)out.push({cat:r.cat,v:r.v,until,ex:r.ex,id})}else if(r.k==="perm")out.push({cat:r.cat,v:r.v,until:Infinity,ex:r.ex,id})}return out}
function dEff(uid,l,dd){if(!dd||!dd.eq||!l)return l;const g=dGrants(uid,dd);let o=l;for(const cat of["icon","frame","nc","ae"]){const v=dd.eq[cat];if(v&&g.some(x=>x.cat===cat&&x.v===v)){if(o===l)o={...l};o[cat]=v}}return o}
const giftOk=(u,dd,id,g)=>g&&g.to&&g.to!==u&&dd.op&&dd.op[id]&&dRew(u,id).k==="gift";
const giftN=g=>Math.min(20,Math.max(0,Math.floor(+g.n||0)));
function dPts(uid,docs){let s=0;const own=docs[uid];
  if(own){for(const id of Object.keys(own.op||{})){const r=dRew(uid,id);if(r.k==="zp")s+=r.n}for(const[id,g]of Object.entries(own.gv||{}))if(giftOk(uid,own,id,g))s-=giftN(g)}
  for(const[u,dd]of Object.entries(docs)){if(u===uid||!dd||!dd.gv)continue;for(const[id,g]of Object.entries(dd.gv))if(g&&g.to===uid&&giftOk(u,dd,id,g))s+=giftN(g)}return s}
const dShields=(uid,dd)=>Object.entries((dd&&dd.op)||{}).filter(([id])=>dRew(uid,id).k==="shield").map(([,t])=>ms(t)).sort((a,b)=>a-b);
function dSkips(uid,dd){const used=new Set(),out=[];for(const[date,id]of Object.entries((dd&&dd.sk)||{}).sort()){if(used.has(id)||!dd.op||!dd.op[id]||dRew(uid,id).k!=="skip")continue;used.add(id);out.push(date)}return out}
/* ---- student state ---- */
let DR={},dropOpen=null,dropBusy=false;
const myDD=()=>DR[me&&me.uid]||{};
function myDropStat(){const daily=Object.values(myDaily),op=myDD().op||{},rl=(window.__rawLead||leaders)[me.uid]||{};const e=dropEarned(me.uid,myCorrect(),myFm(),daily,Object.values(myDuels),rl.d0,op);return{...e,todo:e.ids.filter(i=>!(i in op))}}
function applyDropsToLeaders(){if(!window.__rawLead)return;const o={};for(const[u,l]of Object.entries(window.__rawLead))o[u]=dEff(u,l,DR[u]);leaders=o}
function startDrops(){unsub.push(onSnapshot(collection(db,"drops"),s=>{DR={};s.docs.forEach(d=>DR[d.id]=d.data({serverTimestamps:"estimate"}));applyDropsToLeaders();dBadge();
  if(tab==="drop"&&!$("vHome").hidden&&!dropOpen)renderDrop()},()=>{}))}
function dBadge(){if(!me)return;let n=0;try{n=myDropStat().todo.length}catch(e){}const b=document.querySelector('#sTabs [data-tab="drop"]');if(b&&b.dataset.n!==String(n||""))b.dataset.n=n||""}
const dRewTxt=r=>{const nm=(c,v)=>c==="icon"?(TXB[v]?v:v):c==="frame"?setName(v):tr(({frame:"fr_",nc:"nc_",ae:"ae_"})[c]+v);const cat=c=>tr("zd_c_"+c);
  if(r.k==="zp")return"+"+r.n+" ZetPoint";if(r.k==="skip")return tr("zd_skip");if(r.k==="shield")return tr("zd_shield");if(r.k==="gift")return tr("zd_gift")(r.n);
  if(r.k==="trial")return(r.ex?"✨ "+tr("zd_ex")+" · ":"")+cat(r.cat)+": "+nm(r.cat,r.v)+" · "+tr("zd_days")(r.days);return(r.ex?"✨ "+tr("zd_ex")+" · ":"")+cat(r.cat)+": "+nm(r.cat,r.v)+" · "+tr("zd_forever")};
const dRewIco=r=>r.k==="zp"?"💰":r.k==="skip"?"⏭️":r.k==="shield"?"🛡️":r.k==="gift"?"🎁":r.cat==="icon"?badge(r.v):r.cat==="frame"?"🖼️":r.cat==="nc"?"🎨":"✨";
function dPath(uid,id,T){const h=zh(uid+"|"+id+"|p");const c=[h%(T+1),(h>>>4)%(T+1),(h>>>8)%(T+1)].sort((a,b)=>a-b);return[...c,T]}
function renderDrop(){if(!me||dropOpen)return;const el=$("sDrop"),st=myDropStat(),dd=myDD(),now=Date.now(),g=dGrants(me.uid,dd),eq=dd.eq||{};
  const left=20-(st.tot%20),todayDone=!!myDaily[almDate()],toks=Object.entries(dd.op||{}).map(([id,t])=>({id,t:ms(t),r:dRew(me.uid,id)}));
  const skips=toks.filter(x=>x.r.k==="skip"),usedSk=new Set(Object.values(dd.sk||{})),freeSk=skips.filter(x=>!usedSk.has(x.id));
  const gifts=toks.filter(x=>x.r.k==="gift"),freeGf=gifts.filter(x=>!(dd.gv||{})[x.id]);
  const shields=dShields(me.uid,dd).length,usedSh=shieldsUsed();
  const hist=toks.sort((a,b)=>b.t-a.t).slice(0,25);
  el.innerHTML=`<section class="sheet zdhero"><h2>🎁 ZerDrop</h2>
   <div class="zdorb" style="--c:${DTC[0]}"><div class="zdcore"><b>${st.todo.length}</b><small>${st.todo.length===1?"drop":"drops"}</small></div></div>
   ${st.todo.length?`<button class="btn zdgo" id="zdOpen">${esc(tr("zd_open"))}</button>`:`<p class="stat"><b>${esc(tr("zd_none"))}</b></p>`}
   <div class="zdhow"><div><span>🎯</span><b>${st.tot%20}/20</b><small>${esc(tr("zd_h1")(left))}</small><i class="zdbar"><i style="width:${(st.tot%20)*5}%"></i></i></div>
   <div><span>📅</span><b>${todayDone?"✅":"—"}</b><small>${esc(tr("zd_h2"))}</small></div><div><span>⚔️</span><b>+1</b><small>${esc(tr("zd_h3"))}</small></div></div>
   <p class="stat zdodds">${DT.map((n,i)=>`<span style="color:${DTC[i]}">● ${n} ${[50,28,19.9,2,.1][i]}%</span>`).join(" ")}</p></section>
  ${g.length||freeSk.length||freeGf.length||shields?`<section class="sheet"><h3>🎒 ${esc(tr("zd_inv"))}</h3><ul class="dl zdinv">
   ${g.map(x=>`<li><span>${dRewIco({cat:x.cat,v:x.v})} <b>${esc(dRewTxt({k:x.until===Infinity?"perm":"trial",cat:x.cat,v:x.v,days:Math.ceil((x.until-now)/864e5),ex:x.ex}))}</b>${x.until!==Infinity?`<span class="stat"> · ${esc(tr("zd_left")(Math.ceil((x.until-now)/36e5)))}</span>`:""}</span>
     ${eq[x.cat]===x.v?`<button class="btn sm ghost" data-zuneq="${x.cat}">${esc(tr("zd_uneq"))}</button>`:`<button class="btn sm" data-zeq="${x.cat}" data-v="${esc(x.v)}">${esc(tr("zd_eq"))}</button>`}</li>`).join("")}
   ${freeSk.length?`<li><span>⏭️ <b>${esc(tr("zd_skip"))} ×${freeSk.length}</b></span>${!todayDone&&!(dd.sk||{})[almDate()]?`<button class="btn sm" id="zdSkip">${esc(tr("zd_useSkip"))}</button>`:`<span class="stat">${esc(tr((dd.sk||{})[almDate()]?"zd_skipUsed":"zd_skipLater"))}</span>`}</li>`:""}
   ${shields>usedSh?`<li><span>🛡️ <b>${esc(tr("zd_shield"))} ×${shields-usedSh}</b></span><span class="stat">${esc(tr("zd_auto"))}</span></li>`:""}
   ${freeGf.length?`<li><span>🎁 <b>${esc(tr("zd_gift")(20))} ×${freeGf.length}</b></span><button class="btn sm" id="zdGift">${esc(tr("zd_giveBtn"))}</button></li>`:""}
   </ul><p class="stat" id="zdMsg" role="status"></p></section>`:""}
  ${hist.length?`<section class="sheet"><h3>📜 ${esc(tr("zd_hist"))}</h3><ul class="dl zdhist">${hist.map(x=>`<li><span><b class="zdt" style="--c:${DTC[x.r.t]}">${DT[x.r.t]}</b> ${dRewIco(x.r)} ${esc(dRewTxt(x.r))}</span><span class="stat">${esc(dstr(x.t))}</span></li>`).join("")}</ul></section>`:""}`;
  const o=$("zdOpen");if(o)o.onclick=()=>dropStart(st.todo[0]);
  const sk=$("zdSkip");if(sk)sk.onclick=async()=>{sk.disabled=true;try{await setDoc(doc(db,"drops",me.uid),{sk:{[almDate()]:freeSk[0].id}},{merge:true});$("zdMsg").textContent="✅"}catch(er){$("zdMsg").textContent=errText(er);sk.disabled=false}};
  const gf=$("zdGift");if(gf)gf.onclick=()=>dropGift(freeGf[0].id);}
function shieldsUsed(){const sh=dShields(me.uid,myDD());const L=Object.values(myDuels).filter(d=>d.res&&d.res.w&&d.res.w!==3&&d.res.w!==(d.a===me.uid?1:2)).sort((a,b)=>ms(a.at)-ms(b.at));let i=0;for(const d of L)if(i<sh.length&&sh[i]<ms(d.at))i++;return i}
function dropStart(id){if(!id||dropBusy)return;const r=dRew(me.uid,id),path=dPath(me.uid,id,r.t);dropOpen={id,r,path,tap:0};const el=$("sDrop");
  el.innerHTML=`<section class="sheet zdopen"><p class="stat">${esc(tr("zd_tapHint"))}</p><div class="zdstage"><div class="zdcap" id="zdCap" style="--c:${DTC[0]}"><i class="zdray"></i><i class="zdshine"></i><span class="zdstar">★</span></div></div>
   <p class="zdtier" id="zdTier" style="--c:${DTC[0]}">${DT[0]}</p><div class="zdtaps">${[0,1,2,3].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div id="zdRes"></div></section>`;
  $("zdCap").onclick=dropTap;window.scrollTo({top:$("sDrop").offsetTop-60,behavior:"smooth"})}
function dropTap(){const p=dropOpen;if(!p||p.tap>=4)return;const before=p.tap?p.path[p.tap-1]:0,now=p.path[p.tap];p.tap++;
  const cap=$("zdCap"),tier=$("zdTier");cap.classList.remove("hit","up");void cap.offsetWidth;cap.classList.add(now>before?"up":"hit");
  cap.style.setProperty("--c",DTC[now]);tier.style.setProperty("--c",DTC[now]);tier.textContent=DT[now];if(now>before){tier.classList.remove("pop");void tier.offsetWidth;tier.classList.add("pop")}
  document.querySelectorAll(".zdtaps i")[p.tap-1].classList.add("on");if(navigator.vibrate)try{navigator.vibrate(now>before?[20,30,40]:15)}catch(e){}
  if(p.tap===4)setTimeout(dropReveal,650)}
async function dropReveal(){const p=dropOpen;dropBusy=true;const cap=$("zdCap");cap.classList.add("burst");
  $("zdRes").innerHTML=`<div class="zdcard" style="--c:${DTC[p.r.t]}"><small>${DT[p.r.t]} ZerDrop</small><div class="zdico">${dRewIco(p.r)}</div><b>${esc(dRewTxt(p.r))}</b>
   ${p.r.cat&&p.r.cat!=="icon"?`<p class="stat">${esc(tr("zd_eqHint"))}</p>`:""}<button class="btn" id="zdOk">OK</button></div>`;
  try{await setDoc(doc(db,"drops",me.uid),{op:{[p.id]:serverTimestamp()}},{merge:true})}catch(er){$("zdRes").insertAdjacentHTML("beforeend",`<p class="err">${esc(errText(er))}</p>`)}
  dropBusy=false;$("zdOk").onclick=()=>{dropOpen=null;renderDrop();if(tab==="drop")renderHome()}}
function dropGift(id){const g=myGrade(),ml=leaders[me.uid]||{},bal=Math.floor(ptsOf(myCorrect(),ml.bonus,myDz(),myFm()));
  const ppl=Object.entries(window.__rawLead||leaders).filter(([u,l])=>u!==me.uid&&l&&l.name&&l.group&&(+GG[l.group]||gradeOfName(groups[l.group]))===g).sort((a,b)=>String(a[1].name).localeCompare(b[1].name));
  $("sDrop").innerHTML=`<section class="sheet"><h3>🎁 ${esc(tr("zd_giveH"))}</h3><p class="stat">${esc(tr("zd_giveP")(Math.min(20,bal)))}</p>
   <label class="stat">ZetPoint: <input class="ci" id="zgN" type="number" min="1" max="${Math.min(20,bal)}" value="${Math.min(5,Math.max(1,Math.min(20,bal)))}" style="width:90px"></label>
   <input class="ci" id="zgQ" placeholder="🔎 ${esc(tr("u_dSearch"))}"><ul class="dl dpick" id="zgL"></ul><p class="stat" id="zgMsg"></p><button class="link" id="zgBack">← ${esc(tr("u_back"))}</button></section>`;
  const draw=()=>{const q=$("zgQ").value.trim().toLowerCase();$("zgL").innerHTML=ppl.filter(([u,l])=>!q||String(l.name).toLowerCase().includes(q)).slice(0,60).map(([u,l])=>`<li><span>${avHtml(l,l.name,u)}<b>${esc(l.name)}</b> <span class="stat">${esc(groups[l.group]||"")}</span></span><button class="btn sm" data-zg="${esc(u)}">🎁</button></li>`).join("")};
  if(Object.keys(groups).length<2)loadAllGroups().then(draw);draw();$("zgQ").oninput=draw;$("zgBack").onclick=renderDrop;
  $("zgL").onclick=async e=>{const b=e.target.closest("[data-zg]");if(!b)return;const n=Math.floor(+$("zgN").value||0);if(n<1||n>Math.min(20,bal)){$("zgMsg").textContent=tr("zd_giveBad")(Math.min(20,bal));return}
    if(!confirm(tr("zd_giveOk")(n,(leaders[b.dataset.zg]||{}).name||"")))return;b.disabled=true;
    try{await setDoc(doc(db,"drops",me.uid),{gv:{[id]:{to:b.dataset.zg,n}}},{merge:true});renderDrop()}catch(er){$("zgMsg").textContent=errText(er);b.disabled=false}}}
$("sDrop").onclick=async e=>{const q=e.target.closest("[data-zeq]"),u=e.target.closest("[data-zuneq]");if(!q&&!u)return;const cat=(q||u).dataset[q?"zeq":"zuneq"];
  try{await setDoc(doc(db,"drops",me.uid),{eq:{[cat]:q?q.dataset.v:""}},{merge:true})}catch(er){const m=$("zdMsg");if(m)m.textContent=errText(er)}};
/* ---- teacher side: drops collection + validation in the sync ---- */
let T_drops={},T_DV=null;
/* teacher: where each student's things come from (valid drops only, after the sync's check) */
function renderTDrop(){const el=$("ttDrop");if(!el)return;const src=T_DV||T_drops,now=Date.now(),ru=lang==="ru";
  const rows=Object.entries(T_stu).map(([u,s])=>{const dd=src[u]||{},ops=Object.entries(dd.op||{}).map(([id,t])=>({id,t:ms(t),r:dRew(u,id)})).sort((a,b)=>a.t-b.t),g=dGrants(u,dd,now),eq=dd.eq||{};return{u,s,ops,g,eq}}).filter(r=>r.ops.length).sort((a,b)=>b.ops.length-a.ops.length);
  const gq=$("tdG")?$("tdG").value:"",gs=[...new Set(Object.values(T_stu).map(s=>s.group))];
  const until=x=>x.until===Infinity?(ru?"навсегда":"мәңгі"):(ru?"до ":"")+dmy(x.until)+(ru?"":" дейін");
  el.innerHTML=`<section class="sheet"><h2>🎁 ZerDrop — ${ru?"откуда у учеников вещи":"оқушылардағы заттар қайдан"}</h2>
   <p class="stat">${ru?"Здесь только дропы, которые прошли проверку. Каждому дано 7 стартовых дропов (19.12), новые копятся с 20.12. «Надето» — то, что сейчас стоит у ученика из дропа.":"Мұнда тексерістен өткен дроптар ғана. Әркімге 7 бастапқы дроп берілді (19.12), жаңалары 20.12-ден жиналады. «Тағылған» — оқушыда қазір дроптан тұрғаны."}</p>
   <select class="ci" id="tdG"><option value="">${esc(tr("allGroups"))}</option>${gs.map(g=>`<option value="${esc(g)}"${gq===g?" selected":""}>${esc(T_grp[g]||g)}</option>`).join("")}</select>
   <ul class="dl tdl">${rows.filter(r=>!gq||r.s.group===gq).map(r=>{const on=Object.entries(r.eq).filter(([c,v])=>v&&r.g.some(x=>x.cat===c&&x.v===v)).map(([c,v])=>{const x=r.g.find(x=>x.cat===c&&x.v===v);return `<span class="tdon">${c==="icon"?badge(v):"🖼️ "+esc(setName(v))} · ${esc(until(x))}</span>`}).join("");
     return `<li><div><b>${esc(r.s.name)}</b> <span class="stat">${esc(T_grp[r.s.group]||"")}</span> · ${ru?"открыто":"ашылды"}: <b>${r.ops.length}</b>${on?`<div class="tdonw">${ru?"Надето":"Тағылған"}: ${on}</div>`:""}</div>
      <div class="tdch">${r.ops.map(o=>`<span class="tdc" style="--c:${DTC[o.r.t]}"><i>${DT[o.r.t]}</i> ${esc(dRewTxt(o.r))}</span>`).join("")}</div></li>`}).join("")||`<li class="stat">—</li>`}</ul></section>`;
  $("tdG").onchange=renderTDrop}
async function dropsValidate(stats){const DV={};for(const[uid,dd]of Object.entries(T_drops)){const s=stats[uid];if(!s){DV[uid]=dd;continue}
  const e=new Set(dropEarned(uid,s.correct,s.fm,s.dd,T_duels,(T_lead[uid]||{}).d0,dd.op).ids),op={};let bad=0;for(const[id,t]of Object.entries(dd.op||{})){if(e.has(id))op[id]=t;else bad++}
  DV[uid]={...dd,op};if(bad){try{await updateDoc(doc(db,"drops",uid),{op})}catch(er){}}}return DV}
/* ---- teacher: hand-out ledger (ZetPoint given in real life) ---- */
let T_pay={};
function renderPay(){const el=$("ttPay");if(!el)return;const rows=Object.entries(T_stu).map(([u,s])=>{const l=T_lead[u]||{},now=Math.floor(lp(l)),h=(T_pay[u]&&T_pay[u].h)||[],last=h[h.length-1],base=last?last.p:0,owe=Math.max(0,now-base),tot=h.reduce((a,x)=>a+(+x.n||0),0);return{u,s,now,owe,tot,last}}).sort((a,b)=>String(a.s.name).localeCompare(b.s.name));
  const sum=rows.reduce((a,r)=>a+r.owe,0),gs=[...new Set(rows.map(r=>r.s.group))];
  el.innerHTML=`<section class="sheet"><h2>💵 ${esc(tr("pay_h"))}</h2><p class="stat">${esc(tr("pay_p"))}</p>
   <div class="paysum"><div><small>${esc(tr("pay_owe"))}</small><b>${sum}</b></div><div><small>${esc(tr("pay_given"))}</small><b>${rows.reduce((a,r)=>a+r.tot,0)}</b></div></div>
   <div class="row"><select class="ci" id="payG"><option value="">${esc(tr("allGroups"))}</option>${gs.map(g=>`<option value="${esc(g)}"${$("payG")&&$("payG").value===g?" selected":""}>${esc(T_grp[g]||g)}</option>`).join("")}</select>
   <button class="btn" id="payAll">✅ ${esc(tr("pay_all"))}</button></div>
   <div class="tblw"><table class="paytb"><thead><tr><th>${esc(tr("pay_name"))}</th><th>ZP</th><th>${esc(tr("pay_owe"))}</th><th>${esc(tr("pay_given"))}</th><th></th></tr></thead><tbody>
   ${rows.filter(r=>!$("payG")||!$("payG").value||r.s.group===$("payG").value).map(r=>`<tr><td><b>${esc(r.s.name)}</b><div class="stat">${esc(T_grp[r.s.group]||"")}${r.last?" · "+esc(tr("pay_last"))+" "+esc(dstr(r.last.at)):""}</div></td><td>${r.now}</td>
     <td><input class="ci payn" type="number" min="0" value="${r.owe}" data-pn="${esc(r.u)}" style="width:80px"></td><td>${r.tot}</td><td><button class="btn sm" data-pay="${esc(r.u)}">${esc(tr("pay_btn"))}</button></td></tr>`).join("")}
   </tbody></table></div><p class="stat" id="payMsg"></p></section>`;
  $("payG").onchange=renderPay;
  const give=async(u,n)=>{const l=T_lead[u]||{},h=[...((T_pay[u]&&T_pay[u].h)||[]),{at:Date.now(),n,p:Math.floor(lp(l))}];await setDoc(doc(db,"pay",u),{h},{merge:true});T_pay[u]={h}};
  el.querySelector(".paytb").onclick=async e=>{const b=e.target.closest("[data-pay]");if(!b)return;const u=b.dataset.pay,n=Math.max(0,Math.floor(+document.querySelector(`[data-pn="${CSS.escape(u)}"]`).value||0));
    if(!confirm(tr("pay_conf")(n,T_stu[u].name)))return;b.disabled=true;try{await give(u,n);renderPay()}catch(er){$("payMsg").textContent=errText(er);b.disabled=false}};
  $("payAll").onclick=async()=>{const vis=rows.filter(r=>(!$("payG").value||r.s.group===$("payG").value)&&r.owe>0);if(!vis.length)return;if(!confirm(tr("pay_confAll")(vis.length,vis.reduce((a,r)=>a+r.owe,0))))return;
    $("payAll").disabled=true;for(const r of vis){try{await give(r.u,r.owe)}catch(er){$("payMsg").textContent=errText(er)}}renderPay()}}

/* show any unexpected error on screen instead of silently freezing */
const errToast=m=>{let t=document.getElementById("errToast");if(!t){t=document.createElement("div");t.id="errToast";t.className="errtoast";t.onclick=()=>t.remove();document.body.appendChild(t)}t.textContent="⚠️ "+m;clearTimeout(t._h);t._h=setTimeout(()=>t.remove(),12000)};
window.addEventListener("error",e=>errToast((e.message||"error")+(e.lineno?" ("+e.lineno+")":"")));
window.addEventListener("unhandledrejection",e=>{const r=e.reason;errToast(r&&r.code?errText(r):String(r&&r.message||r))});

/* diagnostics: open the site with ?debug to see live counters */
const DBG={lead:0,snap:0,rg:0,dom:0,lt:0,w:0,lag:0,slow:"",slowMs:0};
const dbgT=(name,fn)=>function(...a){const t=performance.now();try{return fn.apply(this,a)}finally{const d=performance.now()-t;if(d>DBG.slowMs){DBG.slowMs=d;DBG.slow=name}}};
if(/[?&]debug/.test(location.search)){const box=document.createElement("div");box.className="dbgbox";document.body.appendChild(box);
  try{new PerformanceObserver(l=>{for(const e of l.getEntries())DBG.lt+=e.duration}).observe({type:"longtask",buffered:true})}catch(e){}
  let hb=performance.now();setInterval(()=>{const n=performance.now(),g=n-hb-250;if(g>DBG.lag)DBG.lag=g;hb=n},250);
  let last={...DBG};setInterval(()=>{const r=k=>DBG[k]-last[k];box.textContent=`v2 · lead ${DBG.lead}(+${r("lead")}) · snap ${DBG.snap}(+${r("snap")}) · render ${DBG.rg}(+${r("rg")}) · dom ${DBG.dom}(+${r("dom")}) · duels ${Object.keys(myDuels).length} · ЗАВИСАНИЕ max ${Math.round(DBG.lag)}ms · дольше всех: ${DBG.slow||"-"} ${Math.round(DBG.slowMs)}ms · els ${document.getElementsByTagName("*").length}`;last={...DBG}},1000)}

renderHome=dbgT("renderHome",renderHome);renderGames=dbgT("renderGames",renderGames);duelPickOpp=dbgT("duelPickOpp",duelPickOpp);duelCleanup=dbgT("duelCleanup",duelCleanup);
