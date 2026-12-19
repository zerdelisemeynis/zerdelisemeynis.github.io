/* Shop v3 — sets: row + avatar decoration + name, designed together.
   Rules: nothing leaves the row, nothing covers the avatar face, name or points. */
const svg=(k,body,defs="")=>`<svg class="dc3" viewBox="0 0 64 64" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
const lg=(id,stops,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</linearGradient>`;
const rg=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</radialGradient>`;
const ring=(st,w=2.6,r=25.2)=>`<circle cx="32" cy="32" r="${r}" fill="none" stroke="${st}" stroke-width="${w}"/>`;
const hl=(r=23.4)=>`<circle cx="32" cy="32" r="${r}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>`;
const pt=(a,r)=>[32+r*Math.cos(a*Math.PI/180),32+r*Math.sin(a*Math.PI/180)].map(v=>+v.toFixed(2));
const star4=(x,y,s,cls="tw",c="#fff")=>`<path class="${cls}" style="transform-origin:${x}px ${y}px" d="M${x} ${y-s}Q${x+s*.18} ${y-s*.18} ${x+s} ${y}Q${x+s*.18} ${y+s*.18} ${x} ${y+s}Q${x-s*.18} ${y+s*.18} ${x-s} ${y}Q${x-s*.18} ${y-s*.18} ${x} ${y-s}Z" fill="${c}"/>`;
/* leaf with midrib, base at (0,0) pointing up, length L */
const leaf=(L,w,fill,rot,x,y)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${w} ${-L*.3} ${w*.8} ${-L*.8} 0 ${-L}C${-w*.8} ${-L*.8} ${-w} ${-L*.3} 0 0Z" fill="${fill}"/><path d="M0 -.5L0 ${-L*.9}" stroke="#fff" stroke-opacity=".45" stroke-width=".5"/></g>`;
const flower=(x,y,s,rot=0)=>{let p="";for(let i=0;i<5;i++)p+=`<ellipse cx="0" cy="${-s*.55}" rx="${s*.36}" ry="${s*.55}" transform="rotate(${i*72})" fill="url(#k5p)"/>`;
 return `<g transform="translate(${x} ${y}) rotate(${rot})">${p}<circle r="${s*.22}" fill="#fde68a"/><circle r="${s*.1}" fill="#f59e0b"/></g>`};
const gem=(x,y,s,id)=>`<g transform="translate(${x} ${y})"><path d="M${-s} 0L${-s*.5} ${-s*.87}L${s*.5} ${-s*.87}L${s} 0L${s*.5} ${s*.87}L${-s*.5} ${s*.87}Z" fill="url(#${id})" stroke="#b7791f" stroke-width="${s*.28}"/><path d="M${-s*.45} 0L${-s*.22} ${-s*.4}L${s*.22} ${-s*.4}L${s*.45} 0L${s*.22} ${s*.4}L${-s*.22} ${s*.4}Z" fill="#fff" fill-opacity=".18"/><path d="M${-s*.5} ${-s*.87}L${-s*.22} ${-s*.4}M${s*.5} ${-s*.87}L${s*.22} ${-s*.4}M${s} 0L${s*.45} 0M${-s} 0L${-s*.45} 0" stroke="#fff" stroke-opacity=".35" stroke-width=".35"/><path d="M${-s*.55} ${-s*.55}L${-s*.2} ${-s*.75}" stroke="#fff" stroke-width="${s*.18}" stroke-linecap="round" stroke-opacity=".85"/></g>`;
const shard=(x,h,w,rot)=>`<g transform="translate(${x} 0) rotate(${rot} 0 58)"><path d="M0 58L${-w} ${58-h*.55}L0 ${58-h}L${w} ${58-h*.55}Z" fill="url(#k6s)"/><path d="M0 58L0 ${58-h}L${w} ${58-h*.55}Z" fill="#fff" fill-opacity=".35"/><path d="M0 ${58-h}L${-w} ${58-h*.55}" stroke="#fff" stroke-width=".5" stroke-opacity=".9"/></g>`;
const flame=(a,h,i)=>{const [x,y]=pt(a,23.6),f=i%2?-1:1;return `<g transform="translate(${x} ${y}) rotate(${a+90}) scale(${f} 1)"><path class="fl" style="animation-delay:-${(i*.19).toFixed(2)}s" d="M-4.2 1.2C-5.2 -2.6 -2.4 -${(h*.45).toFixed(1)} -.4 -${h}C-.9 -${(h*.62).toFixed(1)} 1.6 -${(h*.55).toFixed(1)} 2.2 -${(h*.3).toFixed(1)}C2.8 -${(h*.42).toFixed(1)} 4.6 -${(h*.2).toFixed(1)} 4.2 1.2Z" fill="url(#k13f)"/><path class="fl" style="animation-delay:-${(i*.19+.15).toFixed(2)}s" d="M-2 1C-2.4 -1.2 -1 -${(h*.32).toFixed(1)} 0 -${(h*.55).toFixed(1)}C.5 -${(h*.32).toFixed(1)} 2.3 -1.2 2 1Z" fill="url(#k13i)"/></g>`};
const laurel=m=>{let s="";const A=[...Array(7)].map((_,i)=>m<0?106+i*20:74-i*20);
 A.forEach((a,i)=>{const L=8-i*.45,t=m<0?a+180:a;[[1.6,-1],[-1.4,1]].forEach(([dr,o])=>{const [x,y]=pt(a,26.6+dr*.4);s+=leaf(L,2.9,o>0?"url(#k10l)":"url(#k10m)",t+o*m*34,x,y)})});
 const [x1,y1]=pt(A[0],26.6),[x2,y2]=pt(A[6]+(m<0?14:-14),26.6);return `<path d="M${x1} ${y1}A26.6 26.6 0 0 ${m<0?1:0} ${x2} ${y2}" fill="none" stroke="#92400e" stroke-width="1.1" stroke-linecap="round"/>${s}`};

export const S3={
 mint:{p:70,n:"Мята",d:"Нежная мятная строка. Вокруг авы тонкое двойное кольцо, снизу веточка с тремя листиками качается, на листе блестит капля.",
  dec:()=>svg("mint",`${ring("url(#k1r)",2.4)}${hl()}<g class="sway" style="transform-origin:15px 50px">
  <path d="M15 50C12 44 11 38 12 31" fill="none" stroke="#15803d" stroke-width="1.1" stroke-linecap="round"/>
  ${leaf(11,4.2,"url(#k1l)",-48,13.6,44)}${leaf(10,3.8,"url(#k1l)",40,12.3,37)}${leaf(8.5,3.2,"url(#k1l)",-30,12,31)}
  <circle cx="6.4" cy="38.4" r="1.3" fill="url(#k1d)"/><circle class="tw" style="transform-origin:6px 38px" cx="6" cy="38" r=".4" fill="#fff"/></g>
  ${star4(52,14,2.2)}`,lg("k1r",[[0,"#6ee7b7"],[.5,"#34d399"],[1,"#a7f3d0"]],0,0,1,1)+lg("k1l",[[0,"#4ade80"],[1,"#15803d"]],0,0,1,1)+rg("k1d",[[0,"#fff"],[.6,"#d1fae5"],[1,"#6ee7b7"]],.35,.35,.7))},
 sky:{p:100,n:"Небо",d:"Голубая строка, внутри медленно плывут облака. Кольцо цвета неба, на нём сидит пушистое облачко.",
  dec:()=>svg("sky",`${ring("url(#k2r)",2.6)}${hl()}<g class="bob"><g transform="translate(44 49)" filter="url(#k2sh)">
  <circle cx="0" cy="0" r="5" fill="url(#k2c)"/><circle cx="6" cy="1.5" r="4" fill="url(#k2c)"/><circle cx="-5.5" cy="2" r="3.4" fill="url(#k2c)"/><rect x="-8.8" y="1.5" width="18.6" height="4.2" rx="2.1" fill="url(#k2c)"/></g></g>
  ${star4(13,13,2,"tw","#fff")}`,lg("k2r",[[0,"#7dd3fc"],[.55,"#38bdf8"],[1,"#e0f2fe"]],0,0,1,1)+lg("k2c",[[0,"#fff"],[1,"#dbeafe"]])+`<filter id="k2sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy=".8" stdDeviation=".8" flood-color="#0369a1" flood-opacity=".35"/></filter>`)},
 sunset:{p:150,n:"Закат",d:"Строка в цветах заката: справа садится солнце и светит тёплым светом. Кольцо переливается от золотого к розовому, мягко дышит свечением.",
  dec:()=>svg("sunset",`<circle class="glo" cx="32" cy="32" r="25.5" fill="none" stroke="#fb923c" stroke-width="4" stroke-opacity=".35" filter="url(#k3b)"/>${ring("url(#k3r)",2.8)}${hl()}${star4(51,12,1.8)}`,
  lg("k3r",[[0,"#fde047"],[.4,"#fb923c"],[.75,"#f43f5e"],[1,"#a855f7"]],0,0,1,1)+`<filter id="k3b"><feGaussianBlur stdDeviation="1.6"/></filter>`)},
 neon:{p:200,n:"Неон",d:"Тёмная строка с неоновой подсветкой по краю и сеткой как в ретро-игре. Вокруг авы две неоновые трубки, голубая и розовая, иногда мигают.",
  dec:()=>svg("neon",`<circle cx="32" cy="32" r="26.2" fill="none" stroke="#22d3ee" stroke-width="1.6" class="nf1" filter="url(#k4g)"/><circle cx="32" cy="32" r="23.6" fill="none" stroke="#f0abfc" stroke-width="1.1" class="nf2" filter="url(#k4g)"/>
  <circle cx="32" cy="32" r="26.2" fill="none" stroke="#ecfeff" stroke-width=".5"/>`,`<filter id="k4g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`)},
 sakura:{p:250,n:"Сакура",d:"Розовая строка, по ней тихо падают лепестки. Сверху на кольце ветка цветущей сакуры с бутоном.",
  dec:()=>svg("sakura",`${ring("url(#k5r)",2.4)}${hl()}<path d="M6 22C12 14 20 9 30 6.5" fill="none" stroke="#7c2d12" stroke-width="1.3" stroke-linecap="round"/><path d="M14 13.5l-2.5-4" stroke="#7c2d12" stroke-width=".9" stroke-linecap="round"/>
  <g class="sway2" style="transform-origin:12px 18px">${flower(9.5,19,4.6,10)}${flower(21,10,4,40)}</g><ellipse cx="11" cy="8.5" rx="1.6" ry="2.2" fill="#f9a8d4" transform="rotate(-30 11 8.5)"/>
  <ellipse class="pt3" cx="50" cy="12" rx="1.4" ry="2" fill="#fbcfe8"/>`,lg("k5r",[[0,"#fbcfe8"],[.5,"#f472b6"],[1,"#fce7f3"]],0,0,1,1)+rg("k5p",[[0,"#fff"],[.6,"#fbcfe8"],[1,"#f472b6"]],.5,.9,.9))},
 ice:{p:350,n:"Лёд",d:"Морозная строка с инеем, по ней проходит холодный блик. Снизу у авы растут ледяные кристаллы, искрятся.",
  dec:()=>svg("ice",`${ring("url(#k6r)",2.4)}${hl()}<g>${shard(20,9,2.4,-34)}${shard(25.5,14,2.9,-16)}${shard(32,11,2.6,0)}${shard(38,16,3,15)}${shard(44,9,2.3,32)}</g>
  ${star4(37,45,1.8)}${star4(50,13,2.2)}`,lg("k6r",[[0,"#e0f2fe"],[.5,"#7dd3fc"],[1,"#f0f9ff"]],0,0,1,1)+lg("k6s",[[0,"#e0f2fe"],[.5,"#7dd3fc"],[1,"#0ea5e9"]],0,1,0,0))},
 lava:{p:450,n:"Лава",d:"Тёмная каменная строка, снизу светится раскалённая лава и летят угольки. Кольцо из чёрного камня с трещинами, по которым течёт огонь.",
  dec:()=>svg("lava",`<circle cx="32" cy="32" r="25.4" fill="none" stroke="url(#k7r)" stroke-width="3.6"/>
  <circle class="crk" cx="32" cy="32" r="25.4" fill="none" stroke="#fb923c" stroke-width="1" stroke-dasharray="7 4 2 9 5 6" filter="url(#k7g)"/>
  <circle cx="32" cy="32" r="23.5" fill="none" stroke="#fde68a" stroke-opacity=".35" stroke-width=".5"/>
  <path class="drip" d="M32 57.2c-.9 1.4-1.2 2.4-.4 3.1.6.5 1.4.1 1.2-.9-.1-.6-.4-1.2-.8-2.2Z" fill="#f97316"/>`,lg("k7r",[[0,"#57534e"],[.5,"#1c1917"],[1,"#44403c"]],0,0,1,1)+`<filter id="k7g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`)},
 emerald:{p:550,n:"Изумруд",d:"Глубокая зелёная строка с тонкой золотой окантовкой. Вокруг авы золотая оправа с тремя огранёнными изумрудами, по ним бегут блики.",
  dec:()=>svg("emerald",`${ring("url(#k8g)",3.2)}<circle cx="32" cy="32" r="23.3" fill="none" stroke="#fef3c7" stroke-opacity=".7" stroke-width=".5"/><circle cx="32" cy="32" r="26.9" fill="none" stroke="#78350f" stroke-opacity=".5" stroke-width=".4"/>
  ${gem(...pt(140,25.2),3.3,"k8e")}${gem(...pt(40,25.2),3.3,"k8e")}${gem(32,6.8,4.6,"k8e")}${star4(37,3.6,1.8)}`,
  lg("k8g",[[0,"#fef08a"],[.3,"#eab308"],[.55,"#a16207"],[.8,"#facc15"],[1,"#fef9c3"]],0,0,1,1)+lg("k8e",[[0,"#6ee7b7"],[.45,"#059669"],[1,"#064e3b"]],0,0,1,1))},
 rgb:{p:650,n:"RGB",d:"Тёмная игровая строка, по её краю бежит RGB-подсветка. Вокруг авы вращается RGB-кольцо со свечением, как у игровой клавиатуры.",dec:()=>`<i class="rgbr"></i><i class="rgbr b"></i>`},
 gold:{p:800,n:"Золото",d:"Строка цвета шампанского с золотой каймой, по ней проходит блеск. Вокруг авы золотой лавровый венок с рубином снизу, как у чемпиона.",
  dec:()=>svg("gold",`<g class="shn">${laurel(-1)}${laurel(1)}</g>${gem(32,58.6,2.6,"k10r")}`,lg("k10l",[[0,"#fef9c3"],[.4,"#facc15"],[1,"#a16207"]],0,0,1,1)+lg("k10m",[[0,"#fde68a"],[.5,"#d97706"],[1,"#78350f"]],0,0,1,1)+lg("k10r",[[0,"#fda4af"],[.5,"#e11d48"],[1,"#881337"]],0,0,1,1))},
 diamond:{p:1000,n:"Бриллиант",d:"Серебристо-белая строка, по ней скользят радужные блики. Платиновое кольцо, сверху бриллиант настоящей огранки разбрасывает искры.",
  dec:()=>svg("diamond",`${ring("url(#k11r)",2.8)}${hl()}<g transform="translate(32 7)"><path d="M-6 -1.6L-3.6 -4.6L3.6 -4.6L6 -1.6L0 5.6Z" fill="url(#k11d)" stroke="#e2e8f0" stroke-width=".35"/>
  <path d="M-6 -1.6H6M-3.6 -4.6L-1.8 -1.6L0 -4.6L1.8 -1.6L3.6 -4.6M-1.8 -1.6L0 5.6L1.8 -1.6M-6 -1.6L0 5.6L6 -1.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".3"/>
  <path d="M-3.6 -4.6L-1.8 -1.6L-6 -1.6Z" fill="#fff" fill-opacity=".55"/><path d="M1.8 -1.6L0 5.6L6 -1.6Z" fill="#a5b4fc" fill-opacity=".45"/></g>
  ${star4(41,4,1.8,"tw")}${star4(23,5,1.3,"tw2")}${star4(54,20,1.5,"tw3")}`,lg("k11r",[[0,"#f8fafc"],[.35,"#cbd5e1"],[.6,"#f1f5f9"],[1,"#94a3b8"]],0,0,1,1)+lg("k11d",[[0,"#f0f9ff"],[.4,"#bae6fd"],[.7,"#e9d5ff"],[1,"#c7d2fe"]],0,0,1,1))},
 cosmos:{p:1200,n:"Космос",d:"Строка-туманность с мерцающими звёздами. Вокруг авы наклонная орбита, по ней летает маленькая планета и уходит за аву.",
  dec:()=>`${svg("cosmosb",`<circle cx="32" cy="32" r="23.6" fill="none" stroke="#a78bfa" stroke-opacity=".7" stroke-width="1.2"/><ellipse cx="32" cy="32" rx="30" ry="9" transform="rotate(-18 32 32)" fill="none" stroke="#c4b5fd" stroke-opacity=".75" stroke-width=".7" stroke-dasharray="1.5 1.5"/>`)}<i class="plan"></i>${svg("cosmosf",`<path d="M60.53 22.73A30 9 -18 0 1 3.47 41.27" fill="none" stroke="#c4b5fd" stroke-opacity=".9" stroke-width=".8" stroke-dasharray="1.5 1.5"/>${star4(8,12,1.6)}${star4(56,50,1.3,"tw2")}`)}`},
 phoenix:{p:1500,n:"Феникс",d:"Тёмная строка, снизу поднимается огонь и летят искры. Вокруг авы корона из живого пламени, языки огня колышутся каждый по-своему.",
  dec:()=>svg("phoenix",`<circle cx="32" cy="32" r="25" fill="none" stroke="#f97316" stroke-width="3" stroke-opacity=".45" filter="url(#k13b)"/>${ring("url(#k13r)",2)}
  ${[192,210,228,246,264,282,300,318,336,354].map((a,i)=>flame(a,[5,6.5,8.5,10,11.5,12,10.5,8.5,6.5,5][i],i)).join("")}`,
  lg("k13f",[[0,"#b91c1c"],[.35,"#ea580c"],[.75,"#f59e0b"],[1,"#fde047",.9]],0,1,0,0)+lg("k13i",[[0,"#fde047"],[1,"#fffbeb",.9]],0,1,0,0)+lg("k13r",[[0,"#fde047"],[.5,"#ea580c"],[1,"#b91c1c"]],0,0,1,1)+`<filter id="k13b"><feGaussianBlur stdDeviation="1.5"/></filter>`)},
 holo:{ex:1,n:"Голограмма",d:"Строка из голографической фольги: переливается всеми цветами, как наклейка на карте. Кольцо-голограмма медленно вращается, по нему пробегает блик.",dec:()=>`<i class="holr"></i>`},
 void:{ex:1,n:"Чёрная дыра",d:"Почти чёрная строка, свет и звёзды медленно стягиваются к центру. За авой светится раскалённый диск чёрной дыры, а над ней изогнутый свет.",
  dec:()=>svg("void",`<g class="vdisk"><ellipse cx="32" cy="32" rx="31" ry="6.5" fill="none" stroke="url(#k15d)" stroke-width="4" filter="url(#k15b)"/><ellipse cx="32" cy="32" rx="31" ry="6.5" fill="none" stroke="#fff7ed" stroke-opacity=".8" stroke-width=".8"/></g><path d="M7 31A25 23 0 0 1 57 31" fill="none" stroke="url(#k15a)" stroke-width="2.4" filter="url(#k15b)"/>
  <circle cx="32" cy="32" r="23.3" fill="none" stroke="#fde68a" stroke-width=".9" stroke-opacity=".9" filter="url(#k15b)"/>`,
  lg("k15d",[[0,"#fb923c",0],[.15,"#fdba74"],[.5,"#fff7ed"],[.85,"#f97316"],[1,"#c2410c",0]],0,0,1,0)+lg("k15a",[[0,"#fdba74",0],[.5,"#fff7ed"],[1,"#fdba74",0]],0,0,1,0)+`<filter id="k15b"><feGaussianBlur stdDeviation=".5"/></filter>`)}
};
/* row background layers (contained inside the row, behind text) */
const RL={sky:`<i class="cl a"></i><i class="cl b"></i>`,sunset:`<i class="sun"></i>`,neon:`<i class="grid"></i>`,
 sakura:[0,1,2,3,4,5].map(i=>`<i class="pe p${i}"></i>`).join(""),ice:`<i class="frost"></i>`,
 lava:`<i class="mag"></i>`+[0,1,2,3,4,5].map(i=>`<i class="em e${i}"></i>`).join(""),
 cosmos:`<i class="neb"></i><i class="stars"></i>`,phoenix:`<i class="fire"></i>`+[0,1,2,3,4,5].map(i=>`<i class="em e${i}"></i>`).join(""),
 void:`<i class="swirl"></i>`};
export function rowHtml3(k,{rank=1,av,name,nick,stat,pts,wall}){
 return `<li class="s3 s3-${k}${wall?" w3":""}"${wall?` style="--wall:url(${wall})"`:""}><i class="bg3">${RL[k]||""}<i class="gl3"></i></i><span class="rk3">${rank}</span><span class="aw3">${av}${S3[k].dec()}</span><span class="nm"><b class="fn">${name}</b><span class="sub"><span class="nick">${nick}</span></span><span class="stat">${stat}</span></span><span class="pts">${pts}</span></li>`}
