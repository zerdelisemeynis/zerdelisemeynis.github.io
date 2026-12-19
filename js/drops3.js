/* ZerDrop collection — 40 sets that only drop from ZerDrop. Same anatomy as shop sets:
   row (colors + inside effects), avatar decoration (never covers the face), name, avatar reaction. */
import {S3,svg,lg,rg,ring,hl,pt,star4,leaf,gem} from "./shop3.js";
Object.assign(S3.neon,{rx:"glitch"});Object.assign(S3.lava,{rx:"heat"});Object.assign(S3.ice,{rx:"frost"});Object.assign(S3.phoenix,{rx:"heat"});
Object.assign(S3.cosmos,{rx:"float"});Object.assign(S3.sky,{rx:"float"});Object.assign(S3.sakura,{rx:"sway"});Object.assign(S3.rgb,{rx:"hue"});
Object.assign(S3.holo,{rx:"hue"});Object.assign(S3.void,{rx:"pull"});

/* ---------- tiny shapes (local 0,0 centred, size ~10) ---------- */
const SH={
 dot:c=>`<circle cx="5" cy="5" r="3" fill="${c}"/>`,
 glow:c=>`<circle cx="5" cy="5" r="2.2" fill="#fff"/><circle cx="5" cy="5" r="4.6" fill="${c}" opacity=".45"/>`,
 bub:c=>`<circle cx="5" cy="5" r="4" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width=".8"/><path d="M3 3.6a2.4 2.4 0 0 1 2-1.3" stroke="#fff" stroke-width=".9" fill="none" stroke-linecap="round"/>`,
 petal:c=>`<path d="M5 1C8 3 8.6 7 5 9C1.4 7 2 3 5 1Z" fill="${c}"/><path d="M5 2.4V8" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>`,
 heart:c=>`<path d="M5 8.6C1.4 6.2 .6 4.4 1.4 2.9 2.2 1.5 4 1.6 5 3 6 1.6 7.8 1.5 8.6 2.9 9.4 4.4 8.6 6.2 5 8.6Z" fill="${c}"/><circle cx="3" cy="3.4" r=".7" fill="#fff" opacity=".7"/>`,
 note:c=>`<path d="M6.6 1v6.2a1.8 1.5 0 1 1-1-1.3V2.6L9 1.6V3Z" fill="${c}"/>`,
 snow:c=>`<g stroke="${c}" stroke-width=".8" stroke-linecap="round"><path d="M5 1v8M1.5 3l7 4M8.5 3l-7 4"/><path d="M4 1.8 5 2.6 6 1.8M4 8.2 5 7.4 6 8.2" fill="none"/></g>`,
 maple:c=>`<path d="M5 .6 6 3 8.4 2.4 7.4 4.6 9.4 5.4 7 6.2 7.4 8 5.4 7 5 9.4 4.6 7 2.6 8 3 6.2.6 5.4 2.6 4.6 1.6 2.4 4 3Z" fill="${c}"/>`,
 conf:c=>`<rect x="3" y="1.5" width="4" height="7" rx="1" fill="${c}"/>`,
 star:c=>`<path d="M5 .8 6.2 3.6 9.2 3.8 6.9 5.8 7.6 8.8 5 7.2 2.4 8.8 3.1 5.8.8 3.8 3.8 3.6Z" fill="${c}"/>`,
 coin:c=>`<circle cx="5" cy="5" r="4" fill="${c}" stroke="#a16207" stroke-width=".8"/><path d="M5 2.6v4.8M3.8 3.6h2.4" stroke="#a16207" stroke-width=".7"/>`,
 bolt:c=>`<path d="M6 .5 2 5.6h2.6L3.6 9.5 8 4H5.4Z" fill="${c}"/>`,
 feather:c=>`<path d="M5 9.5C2 7 2.4 2.6 6.6.6 8 3.8 7 7.2 5 9.5Z" fill="${c}"/><path d="M5 9.5 6.4 1.4" stroke="#cbd5e1" stroke-width=".4"/>`,
 pix:c=>`<rect x="3" y="3" width="4" height="4" fill="${c}"/>`,
 spr:c=>`<rect x="4" y="2" width="2" height="6" rx="1" fill="${c}"/>`,
 fly:c=>`<path d="M5 5C2.4 1.6.4 3.6 2 6 3 7.4 4.6 6.2 5 5ZM5 5C7.6 1.6 9.6 3.6 8 6 7 7.4 5.4 6.2 5 5Z" fill="${c}"/><path d="M5 3.4V7" stroke="#1f2937" stroke-width=".7" stroke-linecap="round"/>`,
 seed:c=>`<ellipse cx="5" cy="5" rx="1.6" ry="2.6" fill="${c}"/>`,
 steam:c=>`<path d="M5 9.5C3 7.6 7 6 5 4S5 1.4 6 .5" fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`,
 paw:c=>`<g fill="${c}"><ellipse cx="5" cy="6.6" rx="2.2" ry="1.8"/><circle cx="2.4" cy="4" r=".9"/><circle cx="4.1" cy="2.7" r=".9"/><circle cx="5.9" cy="2.7" r=".9"/><circle cx="7.6" cy="4" r=".9"/></g>`,
 clov:c=>`<g fill="${c}"><circle cx="3.4" cy="3.4" r="2"/><circle cx="6.6" cy="3.4" r="2"/><circle cx="3.4" cy="6.6" r="2"/><circle cx="6.6" cy="6.6" r="2"/></g>`,
 code:c=>`<text x="5" y="8" font-size="8" text-anchor="middle" font-family="monospace" font-weight="700" fill="${c}">1</text>`,
 ember:c=>`<circle cx="5" cy="5" r="1.4" fill="#fff7ae"/><circle cx="5" cy="5" r="3.4" fill="${c}" opacity=".5"/>`
};
const R=n=>{let x=Math.sin(n*99.7+3.1)*43758.5453;return x-Math.floor(x)};
/* particles inside the row. m: fall|rise|tw|drift */
function P(type,n,m,cols,{x0=34,x1=98,sz=[7,11],dur=[6,11],seed=1}={}){let o="";
 for(let i=0;i<n;i++){const r1=R(seed*31+i),r2=R(seed*17+i*7),r3=R(seed*7+i*13),c=cols[i%cols.length];
  const x=(x0+(x1-x0)*((i+r1*.8)/n)).toFixed(1),z=(sz[0]+(sz[1]-sz[0])*r2).toFixed(1),d=(dur[0]+(dur[1]-dur[0])*r3).toFixed(1),y=(10+r2*70).toFixed(0);
  o+=`<i class="pq m-${m}" style="left:${x}%;${m==="tw"||m==="drift"?`top:${y}%;`:""}--z:${z}px;--d:${d}s;--dl:-${(r1*d).toFixed(1)}s;--sx:${((r3-.5)*30).toFixed(0)}px"><svg viewBox="0 0 10 10">${SH[type](c)}</svg></i>`}
 return o}
/* ornaments on the 64x64 avatar box */
const O={
 ears:(c,inn)=>[235,305].map(a=>{const [x,y]=pt(a,25);return `<g transform="translate(${x} ${y}) rotate(${a+90})"><path d="M-6 2 0-8 6 2Z" fill="${c}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 .8 0-4.6 3 .8Z" fill="${inn}"/></g>`}).join(""),
 horns:c=>[[232,-1],[308,1]].map(([a,m])=>{const [x,y]=pt(a,24.5);return `<g transform="translate(${x} ${y}) rotate(${a+90}) scale(${m} 1)"><path d="M-3.4 1.5C-3.6-4-1-8 4-10.5 1.4-7 1-3.6 3.4 1.5Z" fill="url(#hn)"/><path d="M-1.6.6C-1.6-3 0-6 2.8-8.6" stroke="#fff" stroke-opacity=".35" stroke-width=".6" fill="none"/></g>`}).join(""),
 halo:()=>`<ellipse class="hb" cx="32" cy="4.6" rx="13" ry="3.2" fill="none" stroke="#fde68a" stroke-width="4" opacity=".35" filter="url(#bl1)"/><ellipse class="hb" cx="32" cy="4.6" rx="13" ry="3.2" fill="none" stroke="url(#hal)" stroke-width="1.8"/>`,
 wings:c=>[-1,1].map(m=>`<g transform="translate(32 34) scale(${m} 1) translate(-32 -34)"><g class="wg" style="transform-origin:7px 32px"><path d="M7 32C1 30-2 24-1 17 2 21 4 22 6 22 3 19 3 16 4 13 6 17 8 19 10 20Z" fill="url(#wgg)" stroke="#94a3b8" stroke-width=".5"/><path d="M6 28C3 27 1 24 .5 21M7 25C5 23 4.5 20 4.6 17" stroke="#94a3b8" stroke-width=".45" fill="none"/></g></g>`).join(""),
 crown:()=>`<g transform="translate(32 6.5)"><path d="M-10 4-11.5-5-5.5 0 0-7.5 5.5 0 11.5-5 10 4Z" fill="url(#cg)" stroke="#92400e" stroke-width=".6" stroke-linejoin="round"/><rect x="-10" y="3" width="20" height="2.6" rx="1" fill="url(#cg)" stroke="#92400e" stroke-width=".5"/><circle cx="0" cy="-7.5" r="1.4" fill="#fde68a"/><circle cx="-11.5" cy="-5" r="1.1" fill="#fde68a"/><circle cx="11.5" cy="-5" r="1.1" fill="#fde68a"/><circle cx="0" cy="1" r="1.7" fill="#e11d48" stroke="#fde68a" stroke-width=".4"/><circle cx="-6" cy="4.3" r=".9" fill="#2563eb"/><circle cx="6" cy="4.3" r=".9" fill="#059669"/></g>`,
 gems:(n,ids,a0=0,s=2.4)=>[...Array(n)].map((_,i)=>gem(...pt(a0+i*360/n,25.2),s,ids[i%ids.length])).join(""),
 bubbles:c=>[[300,2.6],[322,1.6],[338,2.1],[120,1.8],[140,2.8]].map(([a,r])=>{const [x,y]=pt(a,25.4);return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width=".6"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff"/>`}).join(""),
 bolts:c=>[[215,0],[325,1],[95,2]].map(([a,i])=>{const [x,y]=pt(a,26);return `<g class="zap" style="animation-delay:-${i*.7}s" transform="translate(${x-4} ${y-5})"><path d="M5 0 1 5.6h3L2.6 10.5 8 3.8H5Z" fill="${c}" stroke="#fff" stroke-width=".4"/></g>`}).join(""),
 hearts:c=>[[220,3],[320,2.3],[60,1.8]].map(([a,s],i)=>{const [x,y]=pt(a,25.6);return `<g class="hbt" style="animation-delay:-${i*.3}s;transform-origin:${x}px ${y}px"><path transform="translate(${x-s} ${y-s}) scale(${s/5})" d="M5 8.6C1.4 6.2 .6 4.4 1.4 2.9 2.2 1.5 4 1.6 5 3 6 1.6 7.8 1.5 8.6 2.9 9.4 4.4 8.6 6.2 5 8.6Z" fill="${c}" stroke="#fff" stroke-width=".5"/></g>`}).join(""),
 notes:c=>[[230,0],[310,1]].map(([a,i])=>{const [x,y]=pt(a,26.5);return `<g class="nb" style="animation-delay:-${i*.5}s"><path transform="translate(${x-4} ${y-5}) scale(.9)" d="M6.6 1v6.2a1.8 1.5 0 1 1-1-1.3V2.6L9 1.6V3Z" fill="${c}" stroke="#fff" stroke-width=".3"/></g>`}).join(""),
 flowers:(cp,cc,list)=>list.map(([a,s,r])=>{const [x,y]=pt(a,25.3);let p="";for(let i=0;i<5;i++)p+=`<ellipse cx="0" cy="${-s*.55}" rx="${s*.38}" ry="${s*.56}" transform="rotate(${i*72})" fill="${cp}" stroke="#fff" stroke-opacity=".5" stroke-width=".3"/>`;return `<g transform="translate(${x} ${y}) rotate(${r||0})">${p}<circle r="${s*.24}" fill="${cc}"/></g>`}).join(""),
 maples:(cs)=>[[205,0],[150,1],[330,2]].map(([a,i])=>{const [x,y]=pt(a,25.5);return `<g transform="translate(${x-5} ${y-5}) rotate(${a} 5 5)">${SH.maple(cs[i%cs.length])}</g>`}).join(""),
 flies:cs=>[[0,1],[1,2]].map(([i])=>`<g class="bf${i}"><g transform="translate(${i?4:50} ${i?40:12})"><g class="flap" transform="scale(1.35)">${SH.fly(cs[i%cs.length])}</g></g></g>`).join(""),
 crystals:(id,list)=>`<g>${list.map(([a,h,w])=>{const [x,y]=pt(a,25);return `<g transform="translate(${x} ${y}) rotate(${a+90})"><path d="M0 0 ${-w} ${-h*.5} 0 ${-h} ${w} ${-h*.5}Z" fill="url(#${id})"/><path d="M0 0 0 ${-h} ${w} ${-h*.5}Z" fill="#fff" fill-opacity=".3"/></g>`}).join("")}</g>`,
 pixels:(cs)=>{let o="";for(let i=0;i<24;i++){const [x,y]=pt(i*15,25.5);o+=`<rect x="${(x-1.6).toFixed(1)}" y="${(y-1.6).toFixed(1)}" width="3.2" height="3.2" fill="${cs[i%cs.length]}"/>`}return `<g class="pxr">${o}</g>`},
 rays:(c)=>{let o="";for(let i=0;i<16;i++){const [x1,y1]=pt(i*22.5,27),[x2,y2]=pt(i*22.5,i%2?30:31.6);o+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${i%2?1.2:2}" stroke-linecap="round"/>`}return `<g class="ray">${o}</g>`},
 pearls:()=>{let o="";for(let i=0;i<18;i++){const [x,y]=pt(i*20,25.4);o+=`<circle cx="${x}" cy="${y+.5}" r="2.5" fill="#94a3b8" opacity=".35"/><circle cx="${x}" cy="${y}" r="2.5" fill="url(#prl)" stroke="#cbd5e1" stroke-width=".3"/><circle cx="${x-.8}" cy="${y-.8}" r=".7" fill="#fff"/>`}return o},
 moon:(x,y,r,c)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><circle cx="${r*.45}" cy="${-r*.25}" r="${r*.85}" fill="var(--mc,#1e1b4b)"/></g>`,
 clover:(x,y,s,c)=>`<g transform="translate(${x} ${y}) rotate(-20) scale(${s})">${[0,90,180,270].map(r=>`<path transform="rotate(${r})" d="M0 0C-3-1-4.2-4.4-2.2-5.6-.8-6.4 0-5 0-4 0-5 .8-6.4 2.2-5.6 4.2-4.4 3-1 0 0Z" fill="${c}"/>`).join("")}<path d="M0 0 2 6" stroke="${c}" stroke-width="1"/></g>`,
 plasma:(c1,c2)=>`<circle class="pl1" cx="32" cy="32" r="25.4" fill="none" stroke="${c1}" stroke-width="1.6" stroke-dasharray="8 3 2 5" filter="url(#gw)"/><circle class="pl2" cx="32" cy="32" r="25.4" fill="none" stroke="${c2}" stroke-width="1" stroke-dasharray="3 7 10 4" filter="url(#gw)"/>`,
 hud:c=>`<g class="hud1"><circle cx="32" cy="32" r="28.6" fill="none" stroke="${c}" stroke-width=".9" stroke-dasharray="12 4 2 4"/></g><g class="hud2"><circle cx="32" cy="32" r="26.4" fill="none" stroke="${c}" stroke-opacity=".6" stroke-width="1.6" stroke-dasharray="1 3"/></g>`,
 nova:()=>`<circle class="nv1" cx="32" cy="32" r="24" fill="none" stroke="#fff" stroke-width="1.4"/><circle class="nv2" cx="32" cy="32" r="24" fill="none" stroke="#a5f3fc" stroke-width="1"/>`
};
const DEF=`${lg("hn",[[0,"#7f1d1d"],[.6,"#dc2626"],[1,"#fca5a5"]],0,1,1,0)}${lg("hal",[[0,"#fef3c7"],[.5,"#facc15"],[1,"#fef3c7"]],0,0,1,0)}${lg("cg",[[0,"#fef08a"],[.5,"#eab308"],[1,"#a16207"]])}
${rg("prl",[[0,"#fff"],[.5,"#fdf2f8"],[.85,"#e2e8f0"],[1,"#a5b4fc"]],.35,.35,.75)}<filter id="bl1"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="gw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
${["e","r","s","a","t","o"].map((k,i)=>lg("g"+k,[[0,["#6ee7b7","#fda4af","#93c5fd","#d8b4fe","#fde68a","#fdba74"][i]],[.5,["#059669","#e11d48","#2563eb","#9333ea","#ca8a04","#ea580c"][i]],[1,["#064e3b","#881337","#1e3a8a","#581c87","#713f12","#7c2d12"][i]]],0,0,1,1)).join("")}
${lg("wgg",[[0,"#fff"],[1,"#cbd5e1"]],1,0,0,1)}${lg("cam",[[0,"#f5f3ff"],[.5,"#c084fc"],[1,"#6b21a8"]],0,1,0,0)}${lg("cic",[[0,"#ecfeff"],[.5,"#67e8f9"],[1,"#0e7490"]],0,1,0,0)}`;
let defsOnce=false;
const D=(body,defs="")=>svg("d",body,(defsOnce?"":DEF)+defs);
/* ring as gradient */
const RG=(id,stops,w=2.6)=>[lg(id,stops,0,0,1,1),ring(`url(#${id})`,w)+hl()];
const mk=(id,stops,body,w,extra="")=>{const [d,r]=RG(id,stops,w);return D(r+body,d+extra)};
const conic=(cols,cls="")=>`<i class="cr3 ${cls}" style="--cc:conic-gradient(from var(--a3,0deg),${cols})"></i>`;

/* t: tier r|s|e|m|l ; v: css vars light ; k: css vars dark ; row ; dec ; rx */
const L=(b,e,t1,t2,t3,tp,tr,ng,wt,s3)=>({"--b3":b,"--e3":e,"--t1":t1,"--t2":t2,"--t3":t3,"--tp":tp,"--tr":tr,"--ng":ng,"--wt":wt,"--s3":s3});
const LIGHT=(c0,c1,c2,bd,dk,mid,wt)=>L(`linear-gradient(100deg,${c0},${c1} 60%,${c2})`,bd,dk,mid,"#64748b",dk,mid,`linear-gradient(90deg,${dk},${mid})`,wt,`0 4px 14px ${mid}33`);
const DARK=(c0,c1,c2,bd,lt,mid,wt,glow)=>L(`linear-gradient(100deg,${c0},${c1} 60%,${c2})`,bd,lt,mid,"#cbd5e1",lt,mid,`linear-gradient(90deg,${lt},${mid})`,wt,`0 4px 18px ${glow||mid}55`);

export const DS3={
/* ---------------- RARE ---------------- */
lime:{t:"r",n:"Лайм",d:"Свежий лаймовый, со дна строки поднимаются пузырьки газировки.",
 v:LIGHT("#f7fee7","#ecfccb","#d9f99d","linear-gradient(90deg,#a3e635,#ecfccb,#65a30d)","#3f6212","#65a30d","236,252,203"),
 row:P("bub",7,"rise",["#84cc16","#a3e635"],{seed:1}),dec:()=>mk("l1",[[0,"#d9f99d"],[.5,"#84cc16"],[1,"#ecfccb"]],star4(52,12,2)+star4(12,50,1.4,"tw2"))},
gummy:{t:"r",n:"Мармелад",d:"Мармеладное кольцо: ава мягко пружинит, как желе, по строке сахарные искорки.",rx:"jelly",
 v:LIGHT("#fff1f2","#ffe4e6","#fed7aa","linear-gradient(90deg,#fb7185,#fdba74,#f472b6)","#9f1239","#f97316","255,228,230"),
 row:P("star",6,"tw",["#fb7185","#fdba74","#fff"],{seed:2,sz:[5,8]}),dec:()=>mk("l2",[[0,"#fda4af"],[.5,"#fb923c"],[1,"#f472b6"]],"",3.4)},
ocean:{t:"r",n:"Океан",d:"Бирюзовая волна, на кольце пузырьки воздуха, ава плавно покачивается на воде.",rx:"float",
 v:LIGHT("#ecfeff","#cffafe","#a5f3fc","linear-gradient(90deg,#22d3ee,#a5f3fc,#0891b2)","#155e75","#0891b2","207,250,254"),
 row:P("bub",8,"rise",["#06b6d4","#67e8f9"],{seed:3}),dec:()=>mk("l3",[[0,"#67e8f9"],[.5,"#0891b2"],[1,"#cffafe"]],O.bubbles("#0891b2"))},
lavender:{t:"r",n:"Лаванда",d:"Лавандовое поле: на кольце цветочки, по строке летят сиреневые лепестки.",rx:"sway",
 v:LIGHT("#faf5ff","#f3e8ff","#e9d5ff","linear-gradient(90deg,#c084fc,#f3e8ff,#a855f7)","#6b21a8","#a855f7","243,232,255"),
 row:P("petal",6,"fall",["#c084fc","#e9d5ff"],{seed:4}),dec:()=>mk("l4",[[0,"#e9d5ff"],[.5,"#a855f7"],[1,"#f3e8ff"]],O.flowers("#d8b4fe","#facc15",[[215,4.2,10],[238,3.2,40]]))},
coffee:{t:"r",n:"Кофе",d:"Уютный кофейный: кольцо цвета капучино, над строкой поднимается пар.",
 v:LIGHT("#fdf8f3","#f5ebe0","#e7d5c0","linear-gradient(90deg,#a16207,#f5ebe0,#78350f)","#78350f","#a16207","245,235,224"),
 row:P("steam",5,"rise",["#a8a29e","#d6d3d1"],{seed:5,sz:[10,14],dur:[4,6]}),dec:()=>mk("l5",[[0,"#e7d5c0"],[.5,"#92400e"],[1,"#d6bfa3"]],`<g transform="translate(46 47) rotate(-30)"><ellipse rx="4" ry="2.8" fill="#78350f"/><path d="M-3.4 .2C-1 -.8 1 1 3.4-.2" stroke="#d6bfa3" stroke-width=".7" fill="none"/></g>`,3)},
icecream:{t:"r",n:"Мороженое",d:"Пломбир с посыпкой: на кольце цветная посыпка, по строке падает ещё.",rx:"jelly",
 v:LIGHT("#fdf2f8","#fefce8","#e0f2fe","linear-gradient(90deg,#f9a8d4,#fef08a,#7dd3fc)","#9d174d","#ec4899","253,242,248"),
 row:P("spr",9,"fall",["#f472b6","#facc15","#38bdf8","#4ade80"],{seed:6,sz:[6,9]}),dec:()=>{let o="";for(let i=0;i<14;i++){const [x,y]=pt(i*25.7+8,25.2);o+=`<rect x="${x-.6}" y="${y-1.8}" width="1.2" height="3.6" rx=".6" fill="${["#f472b6","#facc15","#38bdf8","#4ade80","#fff"][i%5]}" transform="rotate(${i*47} ${x} ${y})"/>`}
 return D(ring("url(#l6)",3.6)+o,lg("l6",[[0,"#fbcfe8"],[.5,"#fef9c3"],[1,"#bae6fd"]],0,0,1,1))}},
melon:{t:"r",n:"Арбуз",d:"Летний арбуз: зелёная корка, красная мякоть и косточки.",
 v:LIGHT("#f0fdf4","#fff1f2","#ffe4e6","linear-gradient(90deg,#16a34a,#86efac,#15803d)","#9f1239","#16a34a","240,253,244"),
 row:P("seed",7,"fall",["#1c1917"],{seed:7,sz:[5,7]}),dec:()=>{let s="";for(let i=0;i<9;i++){const [x,y]=pt(i*40+10,24);s+=`<ellipse cx="${x}" cy="${y}" rx=".7" ry="1.1" fill="#1c1917" transform="rotate(${i*40+100} ${x} ${y})"/>`}
 return D(`<circle cx="32" cy="32" r="26.3" fill="none" stroke="#15803d" stroke-width="2"/><circle cx="32" cy="32" r="24.8" fill="none" stroke="#bbf7d0" stroke-width="1"/><circle cx="32" cy="32" r="23.6" fill="none" stroke="#f43f5e" stroke-width="1.8"/>${s}`)}},
kitty:{t:"r",n:"Котик",d:"Кошачьи ушки на кольце, а по строке бегут следы лапок. Ава иногда наклоняет голову.",rx:"tilt",
 v:LIGHT("#fff7ed","#ffedd5","#fed7aa","linear-gradient(90deg,#fb923c,#fed7aa,#ea580c)","#7c2d12","#ea580c","255,237,213"),
 row:P("paw",5,"tw",["#fdba74"],{seed:8,sz:[8,11],dur:[3,5]}),dec:()=>mk("l8",[[0,"#fdba74"],[.5,"#ea580c"],[1,"#fed7aa"]],O.ears("#ea580c","#fecdd3"),2.8)},
nightcl:{t:"r",n:"Ночь",d:"Тихая ночь: месяц на кольце и мерцающие звёзды по строке.",
 v:DARK("#0f172a","#1e293b","#312e81","linear-gradient(90deg,#334155,#a5b4fc,#334155)","#e0e7ff","#a5b4fc","15,23,42"),
 row:P("star",8,"tw",["#fff","#c7d2fe"],{seed:9,sz:[4,7],x0:30}),dec:()=>mk("l9",[[0,"#c7d2fe"],[.5,"#6366f1"],[1,"#e0e7ff"]],`<g style="--mc:#1e293b">${O.moon(50,12,4.6,"#fde68a")}</g>${star4(13,14,1.6)}`)},
luck:{t:"r",n:"Удача",d:"Четырёхлистный клевер на кольце, по строке падают золотые монетки.",
 v:LIGHT("#f0fdf4","#dcfce7","#fef9c3","linear-gradient(90deg,#22c55e,#fde68a,#15803d)","#14532d","#16a34a","220,252,231"),
 row:P("coin",6,"fall",["#facc15"],{seed:10,sz:[7,10]}),dec:()=>mk("l10",[[0,"#86efac"],[.5,"#16a34a"],[1,"#fde68a"]],O.clover(13,50,.95,"#16a34a")+star4(52,12,1.8))},
/* ---------------- SUPER RARE ---------------- */
thunder:{t:"s",n:"Молния",d:"Электрический: молнии на кольце вспыхивают, ава дёргается от разряда.",rx:"shock",
 v:DARK("#0c0a09","#1c1917","#422006","linear-gradient(90deg,#facc15,#fef9c3,#eab308)","#fef9c3","#facc15","12,10,9","#facc15"),
 row:P("bolt",5,"tw",["#facc15","#fde047"],{seed:11,sz:[9,13],dur:[1.6,2.6]}),dec:()=>D(ring("#facc15",2)+`<circle cx="32" cy="32" r="25.2" fill="none" stroke="#fef08a" stroke-width="3.4" opacity=".35" filter="url(#bl1)"/>`+O.bolts("#fde047"))},
love:{t:"s",n:"Сердечки",d:"Сердечки бьются на кольце, ава стучит как сердце, по строке поднимаются сердечки.",rx:"beat",
 v:LIGHT("#fff1f2","#ffe4e6","#fecdd3","linear-gradient(90deg,#fb7185,#fecdd3,#e11d48)","#9f1239","#e11d48","255,228,230"),
 row:P("heart",7,"rise",["#fb7185","#f43f5e","#fda4af"],{seed:12}),dec:()=>mk("s2",[[0,"#fda4af"],[.5,"#e11d48"],[1,"#fecdd3"]],O.hearts("#f43f5e"))},
music:{t:"s",n:"Музыка",d:"Ноты прыгают на кольце, ава качается в ритм, по строке плывут ноты.",rx:"bounce",
 v:DARK("#1e1b4b","#312e81","#581c87","linear-gradient(90deg,#818cf8,#f0abfc,#818cf8)","#ede9fe","#c4b5fd","30,27,75"),
 row:P("note",6,"drift",["#c4b5fd","#f0abfc"],{seed:13,dur:[5,8]}),dec:()=>mk("s3",[[0,"#a5b4fc"],[.5,"#a855f7"],[1,"#f0abfc"]],O.notes("#f0abfc"))},
snowfall:{t:"s",n:"Снегопад",d:"Падает снег, на кольце снежинки, а ава иногда покрывается инеем.",rx:"frost",
 v:LIGHT("#f8fafc","#e0f2fe","#dbeafe","linear-gradient(90deg,#93c5fd,#fff,#60a5fa)","#1e3a8a","#3b82f6","224,242,254"),
 row:P("snow",9,"fall",["#93c5fd","#bfdbfe","#fff"],{seed:14}),dec:()=>mk("s4",[[0,"#dbeafe"],[.5,"#60a5fa"],[1,"#eff6ff"]],[200,250,320,40].map((a,i)=>{const [x,y]=pt(a,25.5);return `<g transform="translate(${x-4} ${y-4}) scale(.8)" class="spn" style="transform-origin:${x}px ${y}px">${SH.snow("#fff")}</g>`}).join(""))},
autumn:{t:"s",n:"Осень",d:"Кленовые листья на кольце, по строке кружатся и падают листья.",rx:"sway",
 v:LIGHT("#fffbeb","#ffedd5","#fed7aa","linear-gradient(90deg,#ea580c,#fde68a,#b91c1c)","#7c2d12","#ea580c","255,237,213"),
 row:P("maple",6,"fall",["#ea580c","#f59e0b","#b91c1c"],{seed:15,sz:[8,12]}),dec:()=>mk("s5",[[0,"#fdba74"],[.5,"#c2410c"],[1,"#fde68a"]],O.maples(["#ea580c","#f59e0b","#dc2626"]))},
butterfly:{t:"s",n:"Бабочки",d:"Вокруг авы порхают две бабочки, на кольце цветы.",
 v:LIGHT("#f0fdfa","#ecfdf5","#fdf4ff","linear-gradient(90deg,#5eead4,#f5d0fe,#2dd4bf)","#115e59","#14b8a6","236,253,245"),
 row:P("petal",4,"fall",["#f5d0fe","#99f6e4"],{seed:16}),dec:()=>mk("s6",[[0,"#99f6e4"],[.5,"#14b8a6"],[1,"#f5d0fe"]],O.flowers("#f5d0fe","#fde047",[[140,3.6,0]])+O.flies(["#a855f7","#0ea5e9"]))},
soap:{t:"s",n:"Мыльные пузыри",d:"Переливающиеся мыльные пузыри поднимаются, ава парит.",rx:"float",
 v:LIGHT("#f0f9ff","#fdf4ff","#f0fdf4","linear-gradient(90deg,#a5f3fc,#f5d0fe,#bbf7d0,#a5f3fc)","#0e7490","#a855f7","240,249,255"),
 row:P("bub",8,"rise",["#38bdf8","#c084fc","#4ade80"],{seed:17,sz:[9,15]}),dec:()=>D(conic("#a5f3fc,#f5d0fe,#bbf7d0,#fde68a,#a5f3fc").replace(/^/,"")+O.bubbles("#a855f7"))},
jungle:{t:"s",n:"Джунгли",d:"Большие тропические листья обнимают аву, в строке светятся светлячки.",
 v:DARK("#052e16","#14532d","#064e3b","linear-gradient(90deg,#15803d,#bef264,#15803d)","#ecfccb","#a3e635","5,46,22"),
 row:P("glow",7,"tw",["#bef264","#fde047"],{seed:18,sz:[6,9],dur:[2,4]}),dec:()=>mk("s8",[[0,"#4ade80"],[.5,"#166534"],[1,"#a3e635"]],`<g class="sway" style="transform-origin:12px 52px">${leaf(16,6,"url(#lf)",-55,12,52)}${leaf(13,5,"url(#lf)",-15,10,50)}</g><g class="sway2" style="transform-origin:54px 52px">${leaf(14,5.5,"url(#lf)",55,54,52)}</g>`,2.4,lg("lf",[[0,"#86efac"],[1,"#14532d"]],0,0,1,1))},
party:{t:"s",n:"Праздник",d:"Конфетти сыплется на строку, ава подпрыгивает от радости.",rx:"bounce",
 v:LIGHT("#fefce8","#fdf4ff","#eff6ff","linear-gradient(90deg,#f472b6,#facc15,#38bdf8,#4ade80,#f472b6)","#86198f","#db2777","254,252,232"),
 row:P("conf",12,"fall",["#f472b6","#facc15","#38bdf8","#4ade80","#a855f7"],{seed:19,sz:[5,8],x0:20}),dec:()=>D(conic("#f472b6,#facc15,#38bdf8,#4ade80,#a855f7,#f472b6","st"))},
pixel:{t:"s",n:"Пиксель",d:"Ретро-игра: пиксельное кольцо, пиксельные звёзды, ава иногда глючит как в старой приставке.",rx:"glitch",
 v:DARK("#111827","#1f2937","#312e81","linear-gradient(90deg,#22c55e,#facc15,#ef4444,#3b82f6)","#bbf7d0","#4ade80","17,24,39"),
 row:P("pix",9,"tw",["#4ade80","#facc15","#f472b6","#60a5fa"],{seed:20,sz:[5,8],dur:[1,2.5]}),dec:()=>D(O.pixels(["#4ade80","#22c55e","#facc15","#f472b6","#60a5fa"]))},
/* ---------------- EPIC ---------------- */
angel:{t:"e",n:"Ангел",d:"Золотой нимб над авой и белые крылья по бокам, падают пёрышки, ава светится.",rx:"holy",
 v:LIGHT("#ffffff","#f8fafc","#fef9c3","linear-gradient(90deg,#fde68a,#fff,#fde68a)","#713f12","#ca8a04","255,255,255"),
 row:P("feather",5,"fall",["#fff","#f1f5f9"],{seed:21,sz:[9,13],dur:[8,12]}),dec:()=>D(O.wings("#fff")+ring("#fde68a",1.6)+O.halo())},
demon:{t:"e",n:"Демон",d:"Тёмно-красный: рога на кольце, летят угли, ава краснеет и пылает жаром.",rx:"hell",
 v:DARK("#1c0505","#450a0a","#7f1d1d","linear-gradient(90deg,#7f1d1d,#ef4444,#7f1d1d)","#fecaca","#f87171","28,5,5","#dc2626"),
 row:P("ember",8,"rise",["#ef4444","#f97316"],{seed:22,sz:[6,9],dur:[3,5]}),dec:()=>D(ring("#991b1b",2.4)+`<circle cx="32" cy="32" r="25.2" fill="none" stroke="#ef4444" stroke-width="3" opacity=".4" filter="url(#bl1)"/>`+O.horns())},
matrix:{t:"e",n:"Хакер",d:"Зелёный код бежит по строке как в «Матрице», ава глючит и мерцает.",rx:"glitch",
 v:DARK("#000","#022c22","#052e16","linear-gradient(90deg,#14532d,#4ade80,#14532d)","#bbf7d0","#4ade80","0,0,0","#22c55e"),
 row:P("code",14,"fall",["#4ade80","#22c55e","#86efac"],{seed:23,sz:[8,11],dur:[2,4],x0:5}),dec:()=>D(O.hud("#4ade80"))},
amethyst:{t:"e",n:"Аметист",d:"Фиолетовые кристаллы растут вокруг авы и искрятся, ава переливается.",rx:"shine",
 v:DARK("#2e1065","#4c1d95","#581c87","linear-gradient(90deg,#7e22ce,#e9d5ff,#7e22ce)","#f3e8ff","#d8b4fe","46,16,101"),
 row:P("star",6,"tw",["#e9d5ff","#fff"],{seed:24,sz:[5,8]}),dec:()=>D(ring("#c084fc",1.8)+O.crystals("cam",[[105,6,1.8],[120,9,2.3],[135,6.5,1.9],[60,8,2.2],[75,5.5,1.7],[250,5,1.6],[290,6,1.8]])+star4(16,20,1.6))},
deepsea:{t:"e",n:"Глубина",d:"Тёмная морская глубина, светятся планктон и пузырьки, ава медленно парит.",rx:"float",
 v:DARK("#042f2e","#083344","#0c4a6e","linear-gradient(90deg,#0e7490,#5eead4,#0e7490)","#ccfbf1","#5eead4","4,47,46"),
 row:P("glow",8,"drift",["#5eead4","#67e8f9"],{seed:25,sz:[5,8],dur:[7,12]})+P("bub",4,"rise",["#5eead4"],{seed:26}),dec:()=>D(ring("#2dd4bf",1.6)+`<circle cx="32" cy="32" r="25.2" fill="none" stroke="#5eead4" stroke-width="3" opacity=".3" filter="url(#bl1)"/>`+O.bubbles("#5eead4"))},
storm:{t:"e",n:"Гроза",d:"Грозовая строка: иногда сверкает молния и всё вспыхивает, ава вздрагивает от грома.",rx:"thund",
 v:DARK("#0f172a","#1e293b","#334155","linear-gradient(90deg,#475569,#e0f2fe,#475569)","#f1f5f9","#93c5fd","15,23,42"),
 row:`<i class="flash3"></i>`+P("seed",12,"rain",["#93c5fd"],{seed:27,sz:[4,6],dur:[.7,1.1],x0:2}),dec:()=>D(ring("#64748b",2.4)+O.bolts("#e0f2fe"))},
rainbowg:{t:"e",n:"Самоцветы",d:"Шесть огранённых камней всех цветов радуги в серебряной оправе, бегут блики.",
 v:LIGHT("#f8fafc","#f1f5f9","#ede9fe","linear-gradient(90deg,#f87171,#fbbf24,#34d399,#60a5fa,#a78bfa)","#334155","#6366f1","248,250,252"),
 row:P("star",5,"tw",["#a78bfa","#f472b6","#60a5fa"],{seed:28,sz:[5,8]}),dec:()=>mk("e8",[[0,"#f1f5f9"],[.5,"#94a3b8"],[1,"#e2e8f0"]],O.gems(6,["gr","gt","ge","gs","ga","go"],-90,3),3)},
jade:{t:"e",n:"Нефрит",d:"Нефритовое кольцо с золотыми облаками, как на старинной восточной шкатулке.",
 v:DARK("#022c22","#064e3b","#14532d","linear-gradient(90deg,#a16207,#fde68a,#a16207)","#d1fae5","#fde68a","2,44,34"),
 row:P("glow",5,"tw",["#fde68a"],{seed:29,sz:[5,8]}),dec:()=>mk("e9",[[0,"#6ee7b7"],[.5,"#047857"],[1,"#a7f3d0"]],[[220,1],[320,-1],[90,1]].map(([a,m])=>{const [x,y]=pt(a,26);return `<g transform="translate(${x} ${y}) scale(${m*.9} .9)"><path d="M-6 1C-6-2-3-3-1.5-1.5-1-4 3-4 3.5-1 6-1.5 7 1.4 5 2.6H-4.6C-6 2.6-6 1.6-6 1Z" fill="url(#cg)" stroke="#92400e" stroke-width=".4"/><path d="M-3 1C-2 0-.5.4 0 1.2" stroke="#92400e" stroke-width=".4" fill="none"/></g>`}).join(""),3.2)},
shooting:{t:"e",n:"Звездопад",d:"По строке пролетают падающие звёзды с хвостами, вокруг авы мерцают звёзды, ава светится от желаний.",rx:"shine",
 v:DARK("#0b1026","#1e1b4b","#172554","linear-gradient(90deg,#1e3a8a,#fde68a,#1e3a8a)","#fef9c3","#fde68a","11,16,38"),
 row:`<i class="sh3 a"></i><i class="sh3 b"></i><i class="sh3 c"></i>`+P("star",7,"tw",["#fff","#fde68a"],{seed:41,sz:[3,6]}),dec:()=>D(ring("#fde68a",1.4)+[20,80,140,200,260,320].map((a,i)=>`<g transform="translate(${pt(a,28.4).map(v=>v-3).join(" ")}) scale(.6)">${SH.star(i%2?"#fde68a":"#fff")}</g>`).join(""))},
/* ---------------- MYTHIC ---------------- */
aurora:{t:"m",n:"Аврора",d:"Северное сияние волнами течёт по строке, кольцо сияния вращается, ава меняет оттенки.",rx:"hue",
 v:DARK("#020617","#0f172a","#082f49","linear-gradient(90deg,#22c55e,#06b6d4,#a855f7,#22c55e)","#ecfeff","#5eead4","2,6,23"),
 row:`<i class="aur3"></i>`+P("star",6,"tw",["#fff"],{seed:30,sz:[3,6]}),dec:()=>conic("#4ade80,#22d3ee,#a855f7,#4ade80","bl")+conic("#4ade80,#22d3ee,#a855f7,#4ade80")},
royal:{t:"m",n:"Королевский",d:"Бархат и золото: корона над авой, сыплется золотая пыль, ава сияет как у короля.",rx:"holy",
 v:DARK("#2e1065","#4c1d95","#3b0764","linear-gradient(90deg,#a16207,#fef08a,#ca8a04,#fef08a,#a16207)","#fef9c3","#facc15","46,16,101","#facc15"),
 row:P("star",8,"fall",["#facc15","#fde68a"],{seed:31,sz:[4,7]}),dec:()=>D(ring("url(#cg)",3)+`<circle cx="32" cy="32" r="23.4" fill="none" stroke="#fef3c7" stroke-width=".5"/>`+O.gems(4,["gs","gr"],45,2.2)+O.crown())},
plasma:{t:"m",n:"Плазма",d:"Кольцо из бегущей плазмы, по строке пробегают искры, ава потрескивает от энергии.",rx:"shock",
 v:DARK("#0c0a1d","#1e1b4b","#2e1065","linear-gradient(90deg,#6366f1,#e879f9,#22d3ee,#6366f1)","#f5d0fe","#e879f9","12,10,29","#a855f7"),
 row:P("glow",7,"drift",["#e879f9","#22d3ee"],{seed:32,sz:[5,8],dur:[2,4]}),dec:()=>D(O.plasma("#e879f9","#22d3ee"))},
galaxy:{t:"m",n:"Галактика",d:"В строке медленно вращается спиральная галактика, звёзды вокруг авы.",rx:"float",
 v:DARK("#030014","#1e1b4b","#2e1065","linear-gradient(90deg,#4c1d95,#f0abfc,#4c1d95)","#f5f3ff","#f0abfc","3,0,20"),
 row:`<i class="gal3"></i>`+P("star",8,"tw",["#fff","#f0abfc"],{seed:33,sz:[3,6]}),dec:()=>D(ring("#a78bfa",1.4)+[0,60,120,180,240,300].map((a,i)=>star4(...pt(a+15,28),i%2?1.2:1.8,["tw","tw2","tw3"][i%3])).join(""))},
frostking:{t:"m",n:"Ледяной король",d:"Корона из ледяных кристаллов, вокруг вьётся метель, ава замерзает и оттаивает.",rx:"frost",
 v:DARK("#082f49","#0c4a6e","#164e63","linear-gradient(90deg,#67e8f9,#fff,#67e8f9)","#ecfeff","#a5f3fc","8,47,73","#22d3ee"),
 row:P("snow",10,"drift",["#fff","#a5f3fc"],{seed:34,dur:[3,5]}),dec:()=>D(ring("#a5f3fc",1.8)+O.crystals("cic",[[235,5,1.6],[250,7.5,2],[270,9,2.3],[290,7.5,2],[305,5,1.6],[100,5,1.6],[80,5,1.6]]))},
sun:{t:"m",n:"Солнце",d:"Вокруг авы вращается солнечная корона из лучей, строка залита тёплым светом.",rx:"holy",
 v:LIGHT("#fffbeb","#fef3c7","#fed7aa","linear-gradient(90deg,#f59e0b,#fef08a,#ea580c)","#7c2d12","#ea580c","254,243,199"),
 row:`<i class="sunr3"></i>`,dec:()=>D(`<circle cx="32" cy="32" r="25.6" fill="none" stroke="#fbbf24" stroke-width="4" opacity=".5" filter="url(#bl1)"/>`+ring("#f59e0b",2)+O.rays("#f59e0b"))},
pearl:{t:"m",n:"Жемчуг",d:"Ожерелье из настоящих жемчужин вокруг авы, по строке морская пена и блики.",rx:"shine",
 v:LIGHT("#fdf2f8","#f8fafc","#ecfeff","linear-gradient(90deg,#e2e8f0,#fff,#fbcfe8,#fff,#e2e8f0)","#475569","#db2777","248,250,252"),
 row:P("bub",6,"rise",["#e2e8f0","#fbcfe8"],{seed:36}),dec:()=>D(O.pearls())},
/* ---------------- LEGENDARY ---------------- */
holo:{t:"l",n:"Голограмма",ref:"holo"},
void:{t:"l",n:"Чёрная дыра",ref:"void"},
cyber:{t:"l",n:"Кибер",d:"Киберпанк: вокруг авы вращаются HUD-кольца прицела, по строке бегут неоновые линии, ава глючит.",rx:"glitch",
 v:DARK("#09090b","#1e1b4b","#4a044e","linear-gradient(90deg,#22d3ee,#f0abfc,#facc15,#22d3ee)","#ecfeff","#22d3ee","9,9,11","#22d3ee"),
 row:`<i class="cyb3"></i><i class="cyb3 b"></i>`+P("pix",6,"drift",["#22d3ee","#f0abfc"],{seed:39,sz:[4,6],dur:[1.5,3]}),dec:()=>D(O.hud("#22d3ee")+ring("#f0abfc",1.2,23.8))},
nova:{t:"l",n:"Сверхновая",d:"Звезда взрывается: от авы расходятся световые волны, строка вспыхивает, ава сияет.",rx:"nova",
 v:DARK("#020617","#172554","#312e81","linear-gradient(90deg,#60a5fa,#fff,#c084fc,#fff,#60a5fa)","#fff","#a5f3fc","2,6,23","#60a5fa"),
 row:`<i class="nova3"></i>`+P("star",8,"tw",["#fff","#bfdbfe"],{seed:40,sz:[3,6]}),dec:()=>D(ring("#e0f2fe",1.4)+O.nova())}
};
for(const k in DS3){const f=DS3[k];if(f.ref){Object.assign(f,S3[f.ref],{t:"l",ex:1});f.css=k===f.ref}}
globalThis.DS3=DS3;
/* generate per-set CSS from data */
const css=[];for(const k in DS3){const f=DS3[k];if(!f.v)continue;
 css.push(`.s3-${k}{${Object.entries(f.v).map(([a,b])=>`${a}:${b}`).join(";")}}`)}
const st=document.createElement("style");st.textContent=css.join("\n");document.head.appendChild(st);
export const TIER={r:["Rare","#22c55e"],s:["Super Rare","#3b82f6"],e:["Epic","#a855f7"],m:["Mythic","#ef4444"],l:["Legendary","#f59e0b"]};
